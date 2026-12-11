-- 3561 (Misty 11 Dec: classes every 2 weeks / 3 weeks / monthly · "Longer for fortnightly" · 24-month cap · no agreement change)
-- One validity rule for every place that works out "valid until": coe_valid_months(lessons, pace).
-- pace_weeks on the package: 1 every week (default) · 2 every 2 weeks · 3 every 3 weeks · 4 monthly (every 4 weeks).
-- months = (under 30 → 4 · under 60 → 8 · else 12) × pace, at most 24. Every package is weekly now, so nothing changes until a pace is set.
alter table public.coe_packages add column if not exists pace_weeks smallint not null default 1;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'coe_packages_pace_weeks_chk') then
    alter table public.coe_packages add constraint coe_packages_pace_weeks_chk check (pace_weeks between 1 and 4);
  end if; end $$;

create or replace function public.coe_valid_months(p_lessons numeric, p_pace int default 1) returns int
language sql immutable set search_path to 'public' as $$
  select least(24, (case when coalesce(p_lessons, 0) < 30 then 4 when coalesce(p_lessons, 0) < 60 then 8 else 12 end) * greatest(1, least(4, coalesce(p_pace, 1))))
$$;

create temp table _dl3561 on commit drop as select id, deadline from public.coe_pkg_calc;

do $$ declare d text; n int; begin
  -- 1 · the package's own date (coe_pkg_calc)
  d := pg_get_viewdef('public.coe_pkg_calc'::regclass);
  n := length(d);
  d := regexp_replace(d, 'CASE\s+WHEN \(x\.enrolled < \(30\)::numeric\) THEN ''4 mons''::interval\s+WHEN \(x\.enrolled < \(60\)::numeric\) THEN ''8 mons''::interval\s+ELSE ''1 year''::interval\s+END',
    'make_interval(months => coe_valid_months(x.enrolled, (SELECT pk.pace_weeks FROM coe_packages pk WHERE pk.id = x.id)::integer))');
  if position('coe_valid_months(x.enrolled' in d) = 0 then raise exception '3561: coe_pkg_calc anchor not found'; end if;
  execute 'create or replace view public.coe_pkg_calc as ' || d;

  -- 2 · renewal preview (and its output carries the pace)
  d := pg_get_functiondef('public.coe_renew_preview'::regproc); n := length(d);
  d := replace(d, 'make_interval(months => case when tot < 30 then 4 when tot < 60 then 8 else 12 end)', 'make_interval(months => coe_valid_months(tot, p.pace_weeks))');
  d := replace(d, 'make_interval(months => case when tot + lft < 30 then 4 when tot + lft < 60 then 8 else 12 end)', 'make_interval(months => coe_valid_months(tot + lft, p.pace_weeks))');
  d := replace(d, '''shared_other'', other,', '''shared_other'', other, ''pace'', p.pace_weeks,');
  if length(d) = n or position('coe_valid_months(tot + lft' in d) = 0 or position('''pace''' in d) = 0 then raise exception '3561: coe_renew_preview anchors'; end if;
  execute d;

  -- 3 · renewal save (shared package branch)
  d := pg_get_functiondef('public.coe_renew_db'::regproc); n := length(d);
  d := replace(d, 'make_interval(months => case when (pv->>''total'')::numeric < 30 then 4 when (pv->>''total'')::numeric < 60 then 8 else 12 end)', 'make_interval(months => coe_valid_months((pv->>''total'')::numeric, coalesce((pv->>''pace'')::int, 1)))');
  if length(d) = n then raise exception '3561: coe_renew_db anchor'; end if;
  execute d;

  -- 4 · renewal apply
  d := pg_get_functiondef('public.coe_renew_apply'::regproc); n := length(d);
  d := regexp_replace(d, 'make_interval\(months\s*=>\s*case\s*when\s*coalesce\(enrolled,\s*0\)\s*\+\s*coalesce\(carry,\s*0\)\s*<\s*30\s*then\s*4\s*when\s*coalesce\(enrolled,\s*0\)\s*\+\s*coalesce\(carry,\s*0\)\s*<\s*60\s*then\s*8\s*else\s*12\s*end\)', 'make_interval(months => coe_valid_months(coalesce(enrolled, 0) + coalesce(carry, 0), pace_weeks))');
  if position('coe_valid_months(coalesce(enrolled, 0) + coalesce(carry, 0), pace_weeks)' in d) = 0 then raise exception '3561: coe_renew_apply anchor'; end if;
  execute d;

  -- 5 · renewal check
  d := pg_get_functiondef('public.coe_renew_check'::regproc); n := length(d);
  d := replace(d, 'pk.enrolled new_l,', 'pk.enrolled new_l, (select kp.pace_weeks from coe_packages kp where kp.id = pk.id) pace,');
  d := replace(d, 'case when x.new_l < 30 then interval ''4 months'' when x.new_l < 60 then interval ''8 months'' else interval ''12 months'' end', 'make_interval(months => coe_valid_months(x.new_l, x.pace))');
  if position('coe_valid_months(x.new_l, x.pace)' in d) = 0 or position(') pace,' in d) = 0 then raise exception '3561: coe_renew_check anchors'; end if;
  execute d;

  -- 6 · shadow check of a new enrolment (a new package starts weekly)
  d := pg_get_functiondef('public.coe_shadow_take'::regproc); n := length(d);
  d := replace(d, 'months := case when tot < 30 then 4 when tot < 60 then 8 else 12 end;', 'months := coe_valid_months(tot, 1);');
  if length(d) = n then raise exception '3561: coe_shadow_take anchor'; end if;
  execute d;
end $$;

-- proof: no package's date changed
do $$ declare n int; begin
  select count(*) into n from _dl3561 a join public.coe_pkg_calc b using (id) where a.deadline is distinct from b.deadline;
  if n > 0 then raise exception '3561: % package dates changed — undone', n; end if;
end $$;

revoke execute on function public.coe_valid_months(numeric, int) from public, anon, authenticated;
