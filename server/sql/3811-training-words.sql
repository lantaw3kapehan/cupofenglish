-- 3811 (Misty 25 Dec 2026 20:24): a next step of an applicant is a training, so To Do says training, not interview. Only words change.
do $do$ declare d text := pg_get_functiondef('public.coe_desk_list'::regproc); n text; begin
  n := replace(d, ' sent the interview report. ', ' sent the '' || case when rx.stage is null then ''interview'' else ''training'' end || '' report. ');
  n := replace(n, 'else ''Interviewed by '' || coe_desk_t(rx.teacher)', 'else case when rx.stage is null then ''Interviewed by '' else ''Trained by '' end || coe_desk_t(rx.teacher)');
  n := replace(n, 'jsonb_build_array(''Interview'', to_char(rx.starts_at', 'jsonb_build_array(case when rx.stage is null then ''Interview'' else ''Training'' end, to_char(rx.starts_at');
  n := replace(n, '''st'', rx.status, ''teacher'', rx.teacher)', '''st'', rx.status, ''teacher'', rx.teacher, ''step'', rx.stage)');
  if (length(n) - length(replace(n, 'rx.stage', ''))) / 8 <> 4 then raise exception '3811: words not found'; end if;
  execute n; end $do$;
