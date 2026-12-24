-- 3796 (Misty 24 Dec 22:49): the interviewer endorses the next steps (our own trainings); the next trainer gets the last report
alter table coe_interviews add column if not exists stage text;
insert into docs(key, scope, data) select 'sys:backup:desk3796', scope, jsonb_build_object('list', pg_get_functiondef('coe_sessions_list'::regproc), 'desk', pg_get_functiondef('coe_desk_list'::regproc), 'pay', pg_get_functiondef('coe_interview_pay'::regproc)) from docs where key = 'sys:backup:desk3793' on conflict (key) do nothing;
do $m$ declare s text; a text; begin
  if not exists (select 1 from docs where key = 'sys:backup:desk3796') then raise exception 'no backup'; end if;
  s := pg_get_functiondef('coe_sessions_list'::regproc);
  a := $q$'locked', i.decision is not null) x$q$;
  if position(a in s) = 0 then raise exception 'list anchor'; end if;
  s := replace(s, a, $q$'locked', i.decision is not null, 'stage', i.stage,
      'prev', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'at', p.starts_at, 'teacher', p.teacher, 'stage', p.stage, 'form', p.form) order by p.starts_at desc), '[]'::jsonb) from coe_interviews p where p.status = 'done' and p.id <> i.id and p.starts_at < i.starts_at and lower(btrim(p.applicant)) = lower(btrim(i.applicant)))) x$q$);
  execute s;
  s := pg_get_functiondef('coe_interview_pay'::regproc);
  a := $q$'Interview · ' || new.applicant$q$;
  if position(a in s) = 0 then raise exception 'pay anchor'; end if;
  s := replace(s, a, $q$coalesce((select t.title from coe_trainings t where t.id = new.stage), 'Interview') || ' · ' || new.applicant$q$);
  execute s;
  s := pg_get_functiondef('coe_desk_list'::regproc);
  if position('Advice: second interview.' in s) = 0 then raise exception 'desk anchor'; end if;
  s := replace(s, 'Advice: second interview.', 'Advice: continue.');
  a := '  -- enquiries with nothing new for 2 days and no trial booked (3771)';
  if position(a in s) = 0 then raise exception 'desk anchor 2'; end if;
  s := replace(s, a, $q$  -- 3796: the applicant continues, and an endorsed next step is not booked yet (the CupOfEnglish Way is done in the app after hiring)
  for rx in select i.*, z.title step, z.id step_id from coe_interviews i cross join lateral (select tr.id, tr.title from jsonb_array_elements_text(case when jsonb_typeof(i.form->'next') = 'array' then i.form->'next' else '[]'::jsonb end) with ordinality e(v, o) join coe_trainings tr on tr.id = e.v
      where e.v <> 'way' and not exists (select 1 from coe_interviews b where b.status <> 'cancelled' and b.id <> i.id and b.stage = e.v and lower(btrim(b.applicant)) = lower(btrim(i.applicant))) order by e.o limit 1) z
    where i.status = 'done' and i.decision in ('hired', 'second') and not exists (select 1 from coe_interviews l where l.status <> 'cancelled' and l.id <> i.id and l.starts_at > i.starts_at and lower(btrim(l.applicant)) = lower(btrim(i.applicant)) and (l.status = 'scheduled' or l.decision is null or l.decision = 'no' or jsonb_array_length(case when jsonb_typeof(l.form->'next') = 'array' then l.form->'next' else '[]'::jsonb end) > 0)) order by i.starts_at loop
    q := q || jsonb_build_object('k', 'iv:' || rx.id || ':next:' || rx.step_id, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'This Week', 'c', 'violet', 'b', 'Hire', 'bs', '', 't', rx.applicant, 'u', 'Next step: ' || rx.step || '. Not booked yet.',
      'd', jsonb_build_array(jsonb_build_array('Last report', coe_desk_t(rx.teacher))), 'x', jsonb_build_object('go', 'schedule', 'iv', rx.id, 'st', 'next', 'stage', rx.step_id, 'teacher', rx.teacher), 'o', 135); end loop;

$q$ || a);
  execute s;
end $m$;
