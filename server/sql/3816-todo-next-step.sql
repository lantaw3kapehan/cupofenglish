-- 3816 (Misty 26 Dec 2026 10:42, 10:43): the lines carry what their button needs, and a line that finishes by itself is kept for Done Today.
create table if not exists public.coe_desk_gone (k text not null, day date not null, title text not null, w text not null, at timestamptz not null default now(), primary key (day, k));
alter table public.coe_desk_gone enable row level security;
revoke all on public.coe_desk_gone from anon, authenticated;

do $mig$
declare d text; procedure_ok boolean;
begin
  d := pg_get_functiondef('public.coe_desk_list()'::regprocedure);
  -- each replacement must be found exactly once
  create temp table z3816(n int, a text, b text) on commit drop;
  insert into z3816 values
  (1, $a$'t', regexp_replace(it->>'title', ' · ', ': ', 'g'), 'u', regexp_replace(it->>'sub', ' · ', ', ', 'g'), 'd', '[]'::jsonb,$a$,
      $b$'t', case split_part(it->>'ref', ':', 1) when 'tin' then regexp_replace(it->>'title', '^.* · ', '') when 'trep' then regexp_replace(it->>'title', '^.* · ', '') when 'tw' then 'Teacher ' || (it->>'who') else regexp_replace(it->>'title', ' · ', ': ', 'g') end, 'u', case split_part(it->>'ref', ':', 1) when 'tin' then 'Not timed in. ' || regexp_replace(regexp_replace(it->>'sub', ' · message or call.*$', ''), ' · ', ', ', 'g') || '.' when 'trep' then 'The trial report is not written. ' || regexp_replace(it->>'sub', ' · ', ', ', 'g') || '.' when 'tw' then 'Waiting for an answer: ' || regexp_replace(it->>'sub', ' · ', ', ', 'g') else regexp_replace(it->>'sub', ' · ', ', ', 'g') end, 'd', '[]'::jsonb,$b$),
  (2, $a$when 'tw' then it->>'who' end), 'o', (it->>'tier')::int * 10)$a$,
      $b$when 'tw' then it->>'who' end) || case split_part(it->>'ref', ':', 1) when 'tw' then jsonb_build_object('teacher', it->>'who', 'th', (select coalesce(nullif(m.parent, ''), m.id) from coe_msgs m where m.id = substr(it->>'ref', 4))) when 'tin' then jsonb_build_object('stu', substring(it->>'sub' from '^(?:Trial|Class) with (.+?) at \d\d:\d\d'), 'at', substring(it->>'sub' from ' at (\d\d:\d\d)')) else '{}'::jsonb end, 'o', (it->>'tier')::int * 10)$b$),
  (3, $a$'x', jsonb_build_object('go', 'monitor'), 'o', 190)$a$,
      $b$'x', jsonb_build_object('go', 'monitor', 'teacher', it->>'teacher', 'stu', it->'next'->>'student', 's', (extract(epoch from (it->'next'->>'start')::timestamptz) * 1000)::bigint, 'e', (extract(epoch from (it->'next'->>'end')::timestamptz) * 1000)::bigint, 'cls', (select c.id from classes c where c.day = t and not c.cancelled and c.id !~~ 'pend-%' and lower(btrim(c.teachers->>0)) = lower(btrim(it->>'teacher')) and c.starts_at = (it->'next'->>'start')::timestamptz limit 1)), 'o', 190)$b$),
  (4, $a$'x', jsonb_build_object('go', 'team'), 'o', 90)$a$,
      $b$'x', jsonb_build_object('go', 'team', 'kind', it->>'kind', 'proof', it->>'proof', 'net', it->>'net'), 'o', 90)$b$),
  (5, $a$'x', jsonb_build_object('fn', 'ctAdmin'), 'o', 7)$a$,
      $b$'x', jsonb_build_object('fn', 'ctAdmin', 'teacher', it->>'teacher'), 'o', 7)$b$),
  (6, $a$'x', jsonb_build_object('go', 'actions', 'ref', it->>'ref'), 'o', 105)$a$,
      $b$'x', jsonb_build_object('go', 'actions', 'ref', it->>'ref', 'teacher', it->>'teacher'), 'o', 105)$b$);
  declare r record; begin
    for r in select * from z3816 order by n loop
      if (length(d) - length(replace(d, r.a, ''))) <> length(r.a) then raise exception '3816 list: part % not found once', r.n; end if;
      d := replace(d, r.a, r.b);
    end loop;
  end;
  execute d;

  -- a line that was to be done and is not on the new list any more: finished by itself. Not when a tap already says so, when the same matter only changed its line, or when a teacher's 10 minutes passed without a time-in
  d := pg_get_functiondef('public.coe_desk_build()'::regprocedure);
  if d !~ 'insert into docs \(key, scope, data, updated_at\) values \(''sys:desk''' then raise exception '3816 build'; end if;
  execute replace(d, $a$  insert into docs (key, scope, data, updated_at) values ('sys:desk'$a$, $b$  begin perform coe_desk_gone_note(o->'items', t); exception when others then raise warning '3816: %', sqlerrm; end;   -- 3816: never stops the list
  insert into docs (key, scope, data, updated_at) values ('sys:desk'$b$);

  d := pg_get_functiondef('public.coe_desk_read(boolean)'::regprocedure);
  if (length(d) - length(replace(d, $a$from (select * from m where at > $a$, ''))) <> length($a$from (select * from m where at > $a$) then raise exception '3816 read'; end if;
  execute replace(replace(d, $a$from (select * from m where at > $a$, $a$from (select k, title, label, by_name, at, back_at from m where at > $a$),
    $a$and (p_pres or act !~ '^(ops|vdec)') order by at desc limit 60) z)$a$,
    $b$and (p_pres or act !~ '^(ops|vdec)')
    union all select g.k, g.title, 'Finished.', 'By itself', g.at, null::timestamptz from coe_desk_gone g where g.day = (now() at time zone 'Asia/Manila')::date and (p_pres or g.w <> 'You')
      and not exists (select 1 from i where i.x->>'k' = g.k) and not exists (select 1 from m where m.k = g.k and m.at > ((now() at time zone 'Asia/Manila')::date::timestamp at time zone 'Asia/Manila'))   -- 3816
    order by at desc limit 60) z)$b$);
end $mig$;

create or replace function public.coe_desk_gone_note(p_new jsonb, p_day date) returns void language plpgsql security definer set search_path to 'public' as $f$
/* 3816: compares the list before with the list now. The subject of a line is its key without the part that changes (day, count, stage). */
declare old jsonb;
begin
  delete from coe_desk_gone where day < p_day - 7;
  select data into old from docs where key = 'sys:desk';
  if old is null or old->>'day' is distinct from p_day::text or jsonb_typeof(old->'items') <> 'array' then return; end if;
  insert into coe_desk_gone (k, day, title, w)
  select x->>'k', p_day, left(x->>'t', 120), x->>'w' from jsonb_array_elements(old->'items') x
  where x->>'g' <> 'Waiting'
    and not exists (select 1 from jsonb_array_elements(p_new) y where y->>'k' = x->>'k' or coe_desk_subject(y->>'k') = coe_desk_subject(x->>'k'))
    and not (x->>'k' ~ '^tin:' and not exists (select 1 from log_rows l where l.tab = 'T-TIMEIN' and left(l.data->>0, 10) = p_day::text and lower(btrim(l.data->>1)) = split_part(x->>'k', ':', 2) and coalesce(l.data->>6, '') <> ''))
    and not (x->>'k' ~ '^visits:' and (select count(distinct lower(btrim(v.data->>5))) from coe_visit_rows() v where left(coalesce(v.data->>1, ''), 10) = p_day::text and btrim(coalesce(v.data->>5, '')) <> '') < 5)
  on conflict (day, k) do update set at = now(), title = excluded.title;
end $f$;

create or replace function public.coe_desk_subject(p text) returns text language sql immutable set search_path to 'public' as $f$
  select case when p ~ '^vid:' then split_part(p, ':', 1) || ':' || split_part(p, ':', 2) when p ~ '^iv:' then 'iv:' || split_part(p, ':', 2) when p ~ '^(contract:|enq:|vdec:|fix:wifi:)' then regexp_replace(p, ':[^:]*$', '') when p ~ '^(who|tnotes|pay|pic):' then split_part(p, ':', 1) else p end $f$;
revoke all on function public.coe_desk_gone_note(jsonb, date), public.coe_desk_subject(text) from public, anon, authenticated;
