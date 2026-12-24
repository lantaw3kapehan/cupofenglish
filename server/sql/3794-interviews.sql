-- 3794 (24 Dec 2026): table coe_interviews, pay trigger, coe_sessions_list, coe_sessions_clash; coe_avail and coe_avail_all with sessions. Backup in docs: sys:backup:avail3794
{"-- 3794 (Misty 24 Dec 20:05, 20:13): interviews of applicants, booked in Schedule; the teacher writes the report, the pay (200 pesos an hour, same rule as trainings) is added when it is sent
create table if not exists coe_interviews (
  id bigint generated always as identity primary key, applicant text not null, teacher text not null, starts_at timestamptz not null, mins int not null default 60 check (mins between 10 and 480),
  meet text, book text, note text, status text not null default 'scheduled' check (status in ('scheduled', 'done', 'cancelled')), form jsonb not null default '{}'::jsonb, video text, sent_at timestamptz,
  decision text check (decision in ('hired', 'second', 'no')), decision_note text, decided_by text, decided_at timestamptz, created_by text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table coe_interviews enable row level security;
create index if not exists coe_interviews_at on coe_interviews (starts_at);
create or replace function coe_interview_pay() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  perform coe_trainpay_put('auto:trainpay:i' || new.id, new.teacher, new.starts_at, new.mins, coe_trainpay_lab('Interview · ' || new.applicant, new.starts_at, new.mins), new.status = 'done');
  return new;
end $f$;
drop trigger if exists coe_interview_pay on coe_interviews;
create trigger coe_interview_pay after insert or update on coe_interviews for each row execute function coe_interview_pay();
-- one list of everything that is not a student's class: interviews, trainings, coachings
create or replace function coe_sessions_list(p_from timestamptz, p_to timestamptz, p_teacher text default null) returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select coalesce(jsonb_agg(x order by x->>'start', x->>'k'), '[]'::jsonb) from (
    select jsonb_build_object('k', 'i' || i.id, 'id', i.id, 'kind', 'interview', 'title', i.applicant, 'teacher', i.teacher, 'who', '[]'::jsonb, 'start', to_char(i.starts_at at time zone 'UTC', 'YYYY-MM-DD\"T\"HH24:MI:SS\".000Z\"'), 'mins', i.mins, 'meet', i.meet, 'book', i.book, 'note', i.note, 'status', i.status, 'form', i.form, 'video', i.video is not null, 'sent', i.sent_at,
      'decision', case when p_teacher is null then i.decision end, 'decisionNote', case when p_teacher is null then i.decision_note end, 'decidedBy', case when p_teacher is null then i.decided_by end, 'locked', i.decision is not null) x
    from coe_interviews i where i.status <> 'cancelled' and i.starts_at >= p_from and i.starts_at < p_to and (p_teacher is null or lower(i.teacher) = lower(p_teacher))
    union all
    select jsonb_build_object('k', 't' || s.id, 'id', s.id, 'kind', case when s.training_id = 'coach' then 'coaching' else 'training' end, 'tid', s.training_id, 'title', case when s.training_id = 'coach' then coalesce(nullif(s.note, ''), 'Coaching') else coalesce(t.title, s.training_id) end, 'teacher', s.facilitator, 'who', coalesce(to_jsonb(s.invited), '[]'::jsonb), 'start', to_char(s.starts_at at time zone 'UTC', 'YYYY-MM-DD\"T\"HH24:MI:SS\".000Z\"'), 'mins', s.mins, 'meet', s.meet_url, 'note', s.note, 'status', s.status, 'video', s.recording_path is not null)
    from coe_training_sessions s left join coe_trainings t on t.id = s.training_id where s.status <> 'cancelled' and s.starts_at >= p_from and s.starts_at < p_to
      and (p_teacher is null or lower(coalesce(s.facilitator, '')) = lower(p_teacher) or exists (select 1 from jsonb_array_elements_text(coalesce(to_jsonb(s.invited), '[]'::jsonb)) n where lower(n) = lower(p_teacher)))) z $f$;
-- what these people already have at this time
create or replace function coe_sessions_clash(p_names jsonb, p_start timestamptz, p_mins int, p_skip text default null) returns jsonb language sql stable security definer set search_path to 'public' as $f$
  with n as (select distinct lower(trim(x)) t from jsonb_array_elements_text(p_names) x where trim(x) <> ''), w as (select p_start a, p_start + make_interval(mins => p_mins) b)
  select coalesce(jsonb_agg(z.o order by z.o->>'at'), '[]'::jsonb) from (
    select jsonb_build_object('t', initcap(n.t), 'at', to_char(c.starts_at at time zone 'Asia/Manila', 'HH24:MI'), 'what', 'a class with ' || coalesce(nullif(c.student, ''), c.code, 'a student')) o from n, w, classes c where c.day between (w.a at time zone 'Asia/Manila')::date - 1 and (w.b at time zone 'Asia/Manila')::date and not c.cancelled and c.teachers ? n.t and c.starts_at < w.b and c.ends_at > w.a
    union all select jsonb_build_object('t', initcap(n.t), 'at', to_char((s->>'start')::timestamptz at time zone 'Asia/Manila', 'HH24:MI'), 'what', case s->>'kind' when 'interview' then 'an interview' when 'coaching' then 'a coaching' else 'a training' end)
      from n, w, jsonb_array_elements(coe_sessions_list(w.a - interval '8 hours', w.b)) s where s->>'k' <> coalesce(p_skip, '') and s->>'status' = 'scheduled' and (lower(s->>'teacher') = n.t or exists (select 1 from jsonb_array_elements_text(s->'who') q where lower(q) = n.t)) and (s->>'start')::timestamptz < w.b and (s->>'start')::timestamptz + make_interval(mins => (s->>'mins')::int) > w.a
    union all select jsonb_build_object('t', initcap(n.t), 'at', '', 'what', 'leave on this day') from n, w, coe_leave l where l.removed_at is null and l.status in ('Approved', 'Pending') and lower(l.teacher) = n.t and coalesce(l.part, '') !~* 'some' and (w.a at time zone 'Asia/Manila')::date between left(l.from_d::text, 10)::date and left(coalesce(nullif(l.to_d::text, ''), l.from_d::text), 10)::date) z $f$;
revoke all on function coe_sessions_list(timestamptz, timestamptz, text), coe_sessions_clash(jsonb, timestamptz, int, text) from public, anon, authenticated;
revoke all on table coe_interviews from anon, authenticated;"}
CREATE OR REPLACE FUNCTION public.coe_avail(p_teacher text, p_days integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'public', 'extensions', 'pg_temp'
AS $function$
declare v_t text := coe_trim(p_teacher); v_lc text := lower(coe_trim(p_teacher)); v_n int := greatest(1, least(21, coalesce(nullif(p_days,0),21)));
  v_from date := (now() at time zone 'Asia/Manila')::date; av jsonb; v_busy jsonb;
begin
  select data into av from sheet_rows where tab='T-AVAIL' and r >= 2 and lower(coe_trim(data->>0)) = v_lc order by r desc limit 1;
  select coalesce(jsonb_agg(jsonb_build_object('s', data->>'start', 'e', data->>'end', 'who', coalesce(nullif(student,''), data->>'title')) order by day, starts_at, id), '[]'::jsonb) into v_busy
    from classes where day >= v_from and day < v_from + v_n and not cancelled and teachers ? v_lc;
  v_busy := v_busy || coalesce((select jsonb_agg(jsonb_build_object('s', x->>'start', 'e', to_char(((x->>'start')::timestamptz + make_interval(mins => (x->>'mins')::int)) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS".000Z"'), 'who', initcap(x->>'kind'))) from jsonb_array_elements(coe_sessions_list(v_from::timestamp at time zone 'Asia/Manila', (v_from + v_n)::timestamp at time zone 'Asia/Manila', v_lc)) x where x->>'status' = 'scheduled'), '[]'::jsonb);   -- 3794: interviews, trainings and coachings take the time too
  return jsonb_build_object('ok', true, 'teacher', v_t,
    'days', case when av is null then 'null'::jsonb else (select jsonb_agg(regexp_replace(coalesce(av->>i,''), '\s+', '', 'g') order by i) from generate_series(1,7) i) end,
    'sug', null, 'at', case when av is null then '' when av->>8 ~ '^\d{4}-\d{2}-\d{2}' then to_char(substr(av->>8,1,10)::date, 'FMMM/FMDD/YYYY') else coalesce(av->>8,'') end,
    'by', case when av is null then '' else coalesce(av->>9,'') end, 'from', v_from::text, 'busy', v_busy);
end $function$
;
CREATE OR REPLACE FUNCTION public.coe_avail_all(p_names jsonb)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public', 'extensions', 'pg_temp'
AS $function$
  with f as (select (now() at time zone 'Asia/Manila')::date d),
  l as (select n, min(o) o from (select regexp_replace(coe_trim(x), '^teacher\s+', '', 'i') n, o from jsonb_array_elements_text(case when jsonb_typeof(p_names)='array' then p_names else '[]' end) with ordinality q(x,o)) z where n <> '' group by n order by min(o) limit 40),
  av as (select distinct on (lower(coe_trim(data->>0))) lower(coe_trim(data->>0)) k, data from sheet_rows where tab='T-AVAIL' and r >= 2 and coe_trim(data->>0) <> '' order by lower(coe_trim(data->>0)), r desc)
  select jsonb_build_object('ok', true, 'from', (select d from f)::text, 'teachers', coalesce(jsonb_agg(jsonb_build_object('name', l.n,
     'days', case when av.data is null then 'null'::jsonb else (select jsonb_agg(regexp_replace(coalesce(av.data->>i,''), '\s+', '', 'g') order by i) from generate_series(1,7) i) end,
     'at', case when av.data->>8 ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}' then to_jsonb((extract(epoch from (substr(av.data->>8,1,19)::timestamp at time zone 'Asia/Manila'))*1000)::bigint) else 'null'::jsonb end,
     'busy', (select coalesce(jsonb_agg(jsonb_build_object('s', c.data->>'start', 'e', c.data->>'end', 'who', coalesce(nullif(c.student,''), c.data->>'title')) order by c.day, c.starts_at, c.id), '[]'::jsonb)
              from classes c, f where c.day >= f.d and c.day < f.d + 21 and not c.cancelled and c.teachers ? lower(l.n))
              || coalesce((select jsonb_agg(jsonb_build_object('s', x->>'start', 'e', to_char(((x->>'start')::timestamptz + make_interval(mins => (x->>'mins')::int)) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS".000Z"'), 'who', initcap(x->>'kind'))) from f, jsonb_array_elements(coe_sessions_list(f.d::timestamp at time zone 'Asia/Manila', (f.d + 21)::timestamp at time zone 'Asia/Manila', l.n)) x where x->>'status' = 'scheduled'), '[]'::jsonb)) order by l.o), '[]'::jsonb))
  from l left join av on av.k = lower(l.n) $function$
;
