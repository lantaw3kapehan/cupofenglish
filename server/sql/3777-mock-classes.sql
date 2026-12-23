-- 3777 (Misty 23 Dec 23:56 "YES ADD MOCK, also on schedule indicate it's a MOCK CLASS"). RUN 24 Dec 2026 at the release of 3140 (migration mock_classes_3777).
-- A class carries data.type = 'MOCK CLASS'. Title and book stay as they are, so pay, videos, meeting IDs and the book history work as for any class.
-- A mock test that is part of the package (IELTS 30 → 2, 60 → 5) does not use a lesson: the engine counts the class and adds its units back (coe_inc_db),
-- so Lessons Left stays the same on every screen. A mock test beyond the number in the package uses a lesson, as any class.
create index if not exists classes_mock_3777 on classes (code) where (data->>'type') = 'MOCK CLASS';

create or replace function coe_mock_rows() returns table(id text, code text, pkg_id uuid, inc int, starts_at timestamptz, ends_at timestamptz, u numeric, held boolean, rn int)
language sql stable security definer set search_path to 'public' as $f$
  with m as (select c.id, upper(c.code) code, c.day, c.starts_at, c.ends_at, lower(trim(c.teachers->>0)) t from classes c
              where (c.data->>'type') = 'MOCK CLASS' and not c.cancelled and c.id not like 'pend-%' and c.code like 'ST-%' and c.day >= '2026-10-01'),
  j as (select m.*, k.id pkg, case k.enrolled when 30 then 2 when 60 then 5 else 0 end inc from m
        left join lateral (select p.id, p.enrolled from coe_packages p where p.removed_at is null and p.enrolled is not null and upper(p.code) = m.code and (p.buy is null or p.buy <= m.day)
          and (p.course ~* 'ielts' or (coalesce(trim(p.course), '') = '' and lower(trim(p.teacher)) = m.t)) order by p.buy desc nulls last limit 1) k on true)
  select j.id, j.code, j.pkg, j.inc, j.starts_at, j.ends_at, round(extract(epoch from (j.ends_at - j.starts_at)) / 60.0 / 50.0 * 2) / 2, j.ends_at <= now(),
         (row_number() over (partition by j.code, j.pkg order by j.starts_at, j.id))::int from j $f$;

-- shown for packages from December 2026, and for an earlier one only once a mock test is recorded (earlier mock tests were not recorded)
create or replace function coe_mock_facts() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  with k as (select distinct on (upper(p.code)) upper(p.code) code, p.id, p.buy, case p.enrolled when 30 then 2 when 60 then 5 else 0 end inc from coe_packages p
              where p.removed_at is null and p.enrolled is not null and (p.course ~* 'ielts' or p.id in (select r.pkg_id from coe_mock_rows() r)) order by upper(p.code), p.buy desc nulls last),
  r as (select * from coe_mock_rows())
  select jsonb_build_object('ok', true, 'by', coalesce((select jsonb_object_agg(k.code, jsonb_build_object('of', k.inc, 'pkg', k.id,
      'used', (select count(*) from r where r.pkg_id = k.id and r.held), 'booked', (select count(*) from r where r.pkg_id = k.id and not r.held),
      'next', (select min(r.starts_at) from r where r.pkg_id = k.id and not r.held), 'u', coalesce((select sum(r.u) from r where r.pkg_id = k.id and r.held and r.rn <= r.inc), 0)))
    from k where (k.inc > 0 and k.buy >= '2026-12-01') or exists (select 1 from r where r.pkg_id = k.id)), '{}'::jsonb)) $f$;

create or replace function coe_mock_set(p_code text, p_starts text[], p_on boolean, p_who text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare v text := upper(trim(p_code)); n int;
begin
  if p_on and exists (select 1 from classes c where upper(c.code) = v and c.starts_at = any(p_starts::timestamptz[]) and not c.cancelled and coalesce(c.data->>'title', '') !~* 'ielts') then
    return jsonb_build_object('ok', false, 'error', 'Only an IELTS class can be a mock test.'); end if;
  update classes c set updated_at = now(), data = jsonb_set(c.data, '{type}', to_jsonb(case when p_on then 'MOCK CLASS' else '' end))
   where upper(c.code) = v and c.starts_at = any(p_starts::timestamptz[]) and not c.cancelled and coalesce(c.data->>'title', '') !~* '-(TC|SC)$' and coalesce(c.data->>'type', '') in ('', 'MOCK CLASS');
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'error', 'The class was not found. Refresh and try again.'); end if;
  insert into coe_desk_log (who, k, act, title) values (p_who, 'mock:' || v, case when p_on then 'mock' else 'lesson' end, array_to_string(p_starts, ', '));
  update docs set updated_at = now() - interval '3 hours' where key ~ '^(mgmt|pres):(mgmtActive|mgmtStudents)\|';
  return jsonb_build_object('ok', true, 'n', n);
end $f$;
revoke all on function coe_mock_rows(), coe_mock_facts(), coe_mock_set(text, text[], boolean, text) from public, anon, authenticated;
grant execute on function coe_mock_rows(), coe_mock_facts(), coe_mock_set(text, text[], boolean, text) to service_role;

-- three small changes to functions that stay otherwise the same; each stops if the text is not found exactly once
do $d$
declare r record; d text;
begin
  for r in select * from (values
    ('coe_inc_db', $q$left join nw on nw.code = upper(k.code)$q$, $q$left join nw on nw.code = upper(k.code) left join (select z.pkg_id, sum(z.u) u, count(*) n from coe_mock_rows() z where z.held and z.rn <= z.inc group by z.pkg_id) mk on mk.pkg_id = k.id$q$),
    ('coe_inc_db', $q$select k.id, coalesce(b.n, 0) + coalesce(case when t.id = k.id then nw.n end, 0),$q$, $q$select k.id, coalesce(b.n, 0) + coalesce(case when t.id = k.id then nw.n end, 0) + coalesce(mk.u, 0),   -- 3777: mock tests of the package use no lesson$q$),
    ('coe_inc_db', $q$ || nw.kids end)$q$, $q$ || nw.kids end, case when mk.n > 0 then mk.n || ' mock test(s)' end)$q$),
    ('coe_week_sum', $q$~* 'trial' then 'Trial' else '' end$q$, $q$~* 'trial' then 'Trial' when c.data->>'type' = 'MOCK CLASS' then 'MOCK CLASS' else '' end$q$),
    ('coe_desk_list', $q$|| ', ' || (it->>'from') || case when coalesce(it->>'to', '') not in ('', it->>'from') then ' to ' || (it->>'to') else '' end$q$,
      $q$|| ', ' || to_char(left(it->>'from', 10)::date, 'FMDD Mon') || case when coalesce(it->>'to', '') not in ('', it->>'from') then ' to ' || to_char(left(it->>'to', 10)::date, 'FMDD Mon') else '' end$q$)
  ) v(f, a, b) loop
    d := pg_get_functiondef(('public.' || r.f)::regproc);
    if (length(d) - length(replace(d, r.a, ''))) / length(r.a) <> 1 then raise exception '3777: % not found once: %', r.f, r.a; end if;
    execute replace(d, r.a, r.b);
  end loop;
end $d$;
