-- 3840 (Misty 30 Dec 13:35 "okay go ahead"): the four open lines of the App health check.
-- 1 · Mandy "missing from julia": false alarm. The check read the teachers' saved lists, still December's; the app and the pay check use the live list
--     (coe_fbs_owed), where Mandy is Julia's for January. The check now reads the live list; a saved list counts only when it is this month's.
-- 2 · ST-2024-038 (Roye) "returned lesson missing": false alarm. Her package was renewed on 29 Dec and the 0.5 lesson is inside the 0.5 carried over.
--     Entries given before a renewal no longer count against the new package.
-- 3 · Two functions could be called from outside; closed, and new functions are closed by themselves from now on.
-- 4 · Background jobs: five jobs repeat the same work although nothing changed. They now run only when their data changed (and once an hour in any case).
do $$ declare r record; begin for r in select p.oid::regprocedure f from pg_proc p where p.proname in ('coe_interview_pay', 'coe_training_fb_done') and p.pronamespace = 'public'::regnamespace loop
  execute format('revoke execute on function %s from public, anon, authenticated', r.f); execute format('grant execute on function %s to service_role', r.f); end loop; end $$;
alter default privileges for role postgres revoke execute on functions from public;

create index if not exists log_rows_missed_cls on log_rows ((split_part(coalesce(data->>14, ''), ' · ', 2))) where tab = 'T-TIMEIN' and data->>6 = 'Missed lesson';

create or replace function public.coe_same(p_job text, p_fp text, p_max interval) returns boolean language plpgsql security definer set search_path to 'public' as $f$
begin
  if exists (select 1 from coe_perf_state where job = p_job and fp = p_fp and built_at > now() - p_max) then return true; end if;
  insert into coe_perf_state (job, fp, built_at) values (p_job, p_fp, now()) on conflict (job) do update set fp = excluded.fp, built_at = excluded.built_at; return false; end $f$;
create or replace function public.coe_fp(p_what text) returns text language plpgsql stable security definer set search_path to 'public' as $f$
declare a text := ''; begin
  if p_what in ('classes', 'trim', 'daily') then select a || count(*) || '/' || count(*) filter (where cancelled) || '/' || coalesce(max(updated_at)::text, '') into a from classes; end if;
  if p_what = 'daily' then a := a || '/' || (now() at time zone 'Asia/Manila')::date; end if;
  if p_what = 'trim' then
    select a || '|' || count(*) || '/' || coalesce(max(updated_at)::text, '') into a from coe_packages;
    select a || '|' || count(*) || '/' || count(restored_at) || '/' || count(skip) || '/' || coalesce(max(trimmed_at)::text, '') into a from coe_classes_trim;
    select a || '|' || coalesce(max(id), 0) into a from writes where fn = 'editClass' and status = 'done' and created_at > now() - interval '40 days'; end if;
  if p_what = 'money' then
    select a || md5(coalesce(string_agg(s::text, '|' order by s.ctid), '')) into a from coe_sales s;
    select a || md5(coalesce(string_agg(s::text, '|' order by s.ctid), '')) into a from coe_expenses s; end if;
  if p_what = 'rf' then
    select a || count(*) || '/' || coalesce(max(updated_at)::text, '') into a from sheet_rows where tab = 'FB:FEEDBACK DATA';
    select a || '|' || count(*) || '/' || count(*) filter (where status = 'Returned') into a from coe_report_files;
    a := a || '|' || coalesce((select data->'mo'->>'key' from docs where key = 'sys:fbs'), ''); end if;
  return a; end $f$;
revoke all on function public.coe_same(text, text, interval) from public, anon, authenticated;
revoke all on function public.coe_fp(text) from public, anon, authenticated;

do $do$ declare src text; a text; b text; n int; begin
  select pg_get_functiondef('public.coe_fix_guard()'::regprocedure) into src;
  insert into docs (key, scope, data, updated_at) values ('sys:backup:fixguard3840', 'sys', to_jsonb(src), now()) on conflict (key) do nothing;
  insert into docs (key, scope, data, updated_at) select 'sys:backup:cron3840', 'sys', jsonb_object_agg(jobname, jsonb_build_array(schedule, command)), now() from cron.job on conflict (key) do nothing;
  a := $x$if not exists (select 1 from docs d, jsonb_array_elements(d.data->'students') s where d.key like lower(v->>'t') || ':tFbStatus|%' and s->>'code' = k) then$x$;
  b := $x$if coalesce((coe_fbs_owed(mo)->lower(v->>'t')) ? k, false) is not true then   /* 3840: the live list, the one the app and the pay check use */$x$;
  n := (length(src) - length(replace(src, a, ''))) / length(a); if n <> 1 then raise exception 'anchor 1: %', n; end if; src := replace(src, a, b);
  a := $x$where d.key like '%:tFbStatus|%' and split_part(d.key, ':', 1) <> lower(v->>'t') and s->>'code' = k;$x$;
  b := $x$where d.key like '%:tFbStatus|%' and d.data->>'month' = mo and split_part(d.key, ':', 1) <> lower(v->>'t') and s->>'code' = k;$x$;
  n := (length(src) - length(replace(src, a, ''))) / length(a); if n <> 1 then raise exception 'anchor 2: %', n; end if; src := replace(src, a, b);
  a := $x$from (select pkg_id, sum(units) u from coe_pkg_returned_log group by pkg_id) l join$x$;
  b := $x$from (select g.pkg_id, sum(g.units) u from coe_pkg_returned_log g where g.at > coalesce((select max(z.at) from coe_pkg_log z where z.pkg = g.pkg_id and z.what = 'renewed in the database'), '-infinity') /* 3840: given before a renewal = already in the lessons carried over */ group by g.pkg_id) l join$x$;
  n := (length(src) - length(replace(src, a, ''))) / length(a); if n <> 1 then raise exception 'anchor 3: %', n; end if; src := replace(src, a, b);
  execute src;
end $do$;

do $do$ declare r record; id bigint; begin
  for r in select * from (values
    ('coe-trim-restore', null, $c$select case when coe_same('trim', coe_fp('trim'), '55 minutes') then null else public.coe_cls_trim_restore() end$c$),
    ('coe-rf-fill-1843', null, $c$select case when coe_same('rf', coe_fp('rf'), '55 minutes') then null else public.coe_rf_fill_1843() end$c$),
    ('coe-money-mirror', null, $c$select case when coe_same('money', coe_fp('money'), '55 minutes') then null else coe_money_mirror() end$c$),
    ('coe-daily-mirror', null, $c$select case when coe_same('daily', coe_fp('daily'), '20 minutes') then null else coe_daily_mirror_run() end$c$),
    ('coe-health', '4-59/15 0-14,22-23 * * *', null),
    ('coe-media-priority', '23 */3 * * *', null)) v(j, s, c) loop
    select jobid into id from cron.job where jobname = r.j; if id is null then raise exception 'no job %', r.j; end if;
    perform cron.alter_job(id, schedule := r.s, command := r.c);
  end loop; end $do$;
