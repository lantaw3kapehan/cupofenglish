-- 3841 (Misty 30 Dec 13:44 "ensure that what we built wont be affected"): the "did anything change?" test of 3840 looks at every row's content, not only at
-- the newest time stamp. Tested: cancel, move, teacher change, delete, package change, sale, expense, report and feedback rows each wake their job; full runs of the
-- four jobs give the same sheets, row for row. Also: the rent line of 15 Dec is no longer flagged (removed in the app; it is "Monthly Rent" of 14 Dec, 35,500).
create or replace function public.coe_fp(p_what text) returns text language plpgsql stable security definer set search_path to 'public' as $f$
declare a text := ''; b text; begin
  if p_what in ('trim', 'daily') then select count(*) || '/' || coalesce(sum(hashtextextended(concat_ws('|', id, updated_at, cancelled, starts_at, ends_at, code, student, teachers::text, data->>'title', data->>'book', data->>'student'), 0)::numeric), 0) into a from classes; end if;
  if p_what = 'daily' then a := a || '/' || (now() at time zone 'Asia/Manila')::date; end if;
  if p_what = 'trim' then
    select a || '|' || count(*) || '/' || coalesce(sum(hashtextextended(p::text, 0)::numeric), 0) into b from coe_packages p; a := b;
    select a || '|' || count(*) || '/' || coalesce(sum(hashtextextended(concat_ws('|', id, restored_at, trimmed_at, starts_at, t, pkg), 0)::numeric), 0) into b from coe_classes_trim; a := b;
    select a || '|' || coalesce(max(id), 0) || '/' || count(*) into b from writes where fn = 'editClass' and status = 'done' and created_at > now() - interval '40 days'; a := b; end if;
  if p_what = 'money' then
    select md5(coalesce(string_agg(s::text, '|' order by s.ctid), '')) into a from coe_sales s;
    select a || md5(coalesce(string_agg(s::text, '|' order by s.ctid), '')) into b from coe_expenses s; a := b; end if;
  if p_what = 'rf' then
    select count(*) || '/' || coalesce(sum(hashtextextended(r || '|' || updated_at, 0)::numeric), 0) into a from sheet_rows where tab = 'FB:FEEDBACK DATA';
    select a || '|' || count(*) || '/' || count(*) filter (where status = 'Returned') || '/' || coalesce(max(updated_at)::text, '') into b from coe_report_files;
    a := b || '|' || coalesce((select data->'mo'->>'key' from docs where key = 'sys:fbs'), ''); end if;
  return a; end $f$;
do $do$ declare src text; a text; b text; n int; begin
  select pg_get_functiondef('public.coe_fix_guard()'::regprocedure) into src;
  a := $x$from (select * from g except all select * from t) z;$x$;
  b := $x$from (select * from g except all select * from t) z where not exists (select 1 from coe_expenses e where to_char(e.day, 'YYYY-MM-DD') = z.dy and e.description = 'REMOVED · ' || z.d);   /* 3841 */$x$;
  n := (length(src) - length(replace(src, a, ''))) / length(a); if n <> 1 then raise exception 'anchor: %', n; end if;
  execute replace(src, a, b); end $do$;
