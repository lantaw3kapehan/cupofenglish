-- 3775 (23 Dec 2026): RUN 24 Dec 2026 00:00 with release 3139 (backup: docs sys:backup:pcdate3775).
-- 1. A progress check sent in the app saved its date as 2026-12-16, older ones as 2026-10-17T00:00:00, and the renewal reader (coe-today) knows only the second: Jane, Andy, Jared and Leo showed "Needed, ask …" although sent. One format, where it is saved.
-- 2. To Do words: leave dates as "25 Dec", no stray space, no ").,".
-- Rollback: docs sys:backup:pcdate3775 (both functions and the 4 rows).
do $mig$
declare d text; n int; a text; b text;
begin
  insert into docs(key, scope, data) values ('sys:backup:pcdate3775', 'sys', jsonb_build_object('at', now(), 'fn', pg_get_functiondef('public.coe_pc_from_write'::regproc), 'desk', pg_get_functiondef('public.coe_desk_list'::regproc),
    'rows', (select jsonb_agg(jsonb_build_object('id', id, 'data', data)) from coe_progress_checks where data->>2 ~ '^\d{4}-\d{2}-\d{2}$'))) on conflict (key) do update set data = excluded.data;
  d := pg_get_functiondef('public.coe_pc_from_write'::regproc); a := $q$'YYYY-MM-DD HH24:MI'), day, who, cd, nm, '')$q$; b := $q$'YYYY-MM-DD HH24:MI'), day || 'T00:00:00', who, cd, nm, '')$q$;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'pc %', n; end if; execute replace(d, a, b);
  update coe_progress_checks set data = jsonb_set(data, '{2}', to_jsonb((data->>2) || 'T00:00:00')) where data->>2 ~ '^\d{4}-\d{2}-\d{2}$';
  update sheet_rows set data = jsonb_set(data, '{2}', to_jsonb((data->>2) || 'T00:00:00')) where tab = 'PR-DATA' and data->>2 ~ '^\d{4}-\d{2}-\d{2}$';
  d := pg_get_functiondef('public.coe_desk_list'::regproc);
  a := $q$rx.type || ', ' || rx.from_d || case when coalesce(rx.to_d, '') not in ('', rx.from_d) then ' to ' || rx.to_d else '' end$q$;
  b := $q$rx.type || ', ' || to_char(left(rx.from_d, 10)::date, 'FMDD Mon') || case when coalesce(rx.to_d, '') not in ('', rx.from_d) then ' to ' || to_char(left(rx.to_d, 10)::date, 'FMDD Mon') else '' end$q$;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n < 1 then raise exception 'leave %', n; end if; d := replace(d, a, b);
  a := $q$'u', regexp_replace(regexp_replace(it->>'text', '^[^·]+· ', ''), ' · ', ', ', 'g')$q$; b := $q$'u', regexp_replace(regexp_replace(regexp_replace(it->>'text', '^[^·]+· ', ''), ' · ', ', ', 'g'), '\.,', '.', 'g')$q$;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'chk %', n; end if; d := replace(d, a, b);
  a := $q$'u', (select string_agg(upper(left(w, 1)) || substr(w, 2) || '.', ' ')$q$; b := $q$'u', (select btrim(string_agg(upper(left(btrim(w), 1)) || substr(btrim(w), 2) || '.', ' '))$q$;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'risk %', n; end if; d := replace(d, a, b);
  -- 3. a returning student who already has the new package (Michael: IELTS from 3 Jan, trial 18 Dec) is enrolled: no trial follow-up line
  a := $q$if st ~ '^(Enrolling|Not enrolling|Not now)' or coalesce(r->>7, '') ~ '^Not now' then continue; end if;$q$;
  b := a || $q$
      if exists (select 1 from coe_packages p where p.removed_at is null and coalesce(p.active, true) and upper(p.code) = upper(r->>2) and coalesce(p.enrolled, 0) > 0 and p.buy >= left(r->>0, 10)::date and (coalesce(r->>4, '') !~* 'IELTS' or coalesce(p.course, '') ~* 'IELTS')) then continue; end if;$q$;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'trial %', n; end if; d := replace(d, a, b);
  execute d;
end $mig$;
