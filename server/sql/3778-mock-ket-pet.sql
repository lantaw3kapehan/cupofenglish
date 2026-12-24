-- 3778 (Misty 24 Dec 09:49 "include KET and PET mock"). RUN with release 3143, 24 Dec 2026.
-- One rule for every exam, from the price lists: IELTS 30 → 2, 60 → 5; KET 30 → 3, 60 → 7; PET 60 → 1 (payment confirmation PET-M60).
-- Packages bought before December 2026: their mock tests are done (Misty 24 Dec 09:49, dates not known), so none is left.
create or replace function coe_mock_exam(p text) returns text language sql immutable set search_path to 'public' as $f$
  select case when p ~* 'ielts' then 'IELTS' when p ~* '(^|[^a-z])(cambridge)?\s*ket([^a-z]|writing|speaking|reading|listening|$)' then 'KET' when p ~* '(^|[^a-z])(cambridge)?\s*pet([^a-z]|writing|speaking|reading|listening|$)' then 'PET' end $f$;
create or replace function coe_mock_of(p_exam text, p_n numeric, p_buy date) returns int language sql immutable set search_path to 'public' as $f$
  select case when p_buy < '2026-12-01' then 0 else case p_exam || p_n::int when 'IELTS30' then 2 when 'IELTS60' then 5 when 'KET30' then 3 when 'KET60' then 7 when 'PET60' then 1 else 0 end end $f$;

create or replace function coe_mock_rows() returns table(id text, code text, pkg_id uuid, inc int, starts_at timestamptz, ends_at timestamptz, u numeric, held boolean, rn int)
language sql stable security definer set search_path to 'public' as $f$
  with m as (select c.id, upper(c.code) code, c.day, c.starts_at, c.ends_at, lower(trim(c.teachers->>0)) t, coe_mock_exam(coe_title_parts(c.data->>'title')->>'book') ex from classes c
              where (c.data->>'type') = 'MOCK CLASS' and not c.cancelled and c.id not like 'pend-%' and c.code like 'ST-%' and c.day >= '2026-10-01'),
  j as (select m.*, k.id pkg, coalesce(coe_mock_of(m.ex, k.enrolled, k.buy), 0) inc from m
        left join lateral (select p.id, p.enrolled, p.buy from coe_packages p where p.removed_at is null and p.enrolled is not null and upper(p.code) = m.code and (p.buy is null or p.buy <= m.day)
          and (coe_mock_exam(p.course) = m.ex or (coalesce(trim(p.course), '') = '' and lower(trim(p.teacher)) = m.t)) order by p.buy desc nulls last limit 1) k on true)
  select j.id, j.code, j.pkg, j.inc, j.starts_at, j.ends_at, round(extract(epoch from (j.ends_at - j.starts_at)) / 60.0 / 50.0 * 2) / 2, j.ends_at <= now(),
         (row_number() over (partition by j.code, j.pkg order by j.starts_at, j.id))::int from j $f$;

create or replace function coe_mock_facts() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  with r as (select * from coe_mock_rows()),
  k as (select distinct on (upper(p.code)) upper(p.code) code, p.id, coalesce(coe_mock_of(coe_mock_exam(p.course), p.enrolled, p.buy), 0) inc from coe_packages p
              where p.removed_at is null and p.enrolled is not null and (coe_mock_exam(p.course) is not null or p.id in (select r.pkg_id from r)) order by upper(p.code), p.buy desc nulls last)
  select jsonb_build_object('ok', true, 'by', coalesce((select jsonb_object_agg(k.code, jsonb_build_object('of', k.inc, 'pkg', k.id,
      'used', (select count(*) from r where r.pkg_id = k.id and r.held), 'booked', (select count(*) from r where r.pkg_id = k.id and not r.held),
      'next', (select min(r.starts_at) from r where r.pkg_id = k.id and not r.held), 'u', coalesce((select sum(r.u) from r where r.pkg_id = k.id and r.held and r.rn <= r.inc), 0)))
    from k where k.inc > 0 or exists (select 1 from r where r.pkg_id = k.id)), '{}'::jsonb)) $f$;

do $d$ declare d text := pg_get_functiondef('public.coe_mock_set'::regproc); a text := $q$coalesce(c.data->>'title', '') !~* 'ielts') then$q$; b text := $q$'Only an IELTS class can be a mock test.'$q$; begin
  if strpos(d, a) = 0 or strpos(d, b) = 0 then raise exception '3778: coe_mock_set'; end if;
  execute replace(replace(d, a, $q$coe_mock_exam(coe_title_parts(c.data->>'title')->>'book') is null) then$q$), b, $q$'Only an IELTS, KET or PET class can be a mock test.'$q$); end $d$;
revoke all on function coe_mock_exam(text), coe_mock_of(text, numeric, date) from public, anon, authenticated; grant execute on function coe_mock_exam(text), coe_mock_of(text, numeric, date) to service_role;
