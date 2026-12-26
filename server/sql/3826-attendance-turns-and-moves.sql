-- 3826 (Misty 26 Dec 22:41, Julia's Perfect Attendance: "if they share student, the rule they take turns").
-- 1 · a moved class counts against the teacher who had it before the move, not the one who covers it (Gaby 29 Dec: Cy asked for leave, Julia covers).
-- 2 · feedback: every student has exactly one teacher whose turn it is (no history, or the last writer no longer teaches the student: the one with the most classes).
-- 3 · the 10 Dec snapshot was taken before the turn rule (3545, 11 Dec): students who were another teacher's turn, or whom the teacher's own list never asked for, are taken out.
-- 4 · the reason shows names, not codes. Way back: docs sys:backup:attend3826.
set local lock_timeout = '3s';
alter table public.coe_class_who add column if not exists teacher text;
do $do$ declare d text; o text; bk jsonb := '{}';
begin
  -- who had the class before the move
  o := pg_get_functiondef('public.coe_class_who_asked'::regproc); bk := bk || jsonb_build_object('who', o); d := o;
  d := replace(d, 'insert into coe_class_who (id, field, who, at) values (i, fld, who, now()) on conflict (id, field) do update set who = excluded.who, at = now();',
    'insert into coe_class_who (id, field, who, at, teacher) values (i, fld, who, now(), lower(btrim(m->''before''->''teachers''->>0))) on conflict (id, field) do update set who = excluded.who, at = now(), teacher = excluded.teacher;');
  if d = o then raise exception 'who_asked changed'; end if; execute d;
  -- the check
  o := pg_get_functiondef('public.coe_attend_check(date)'::regprocedure); bk := bk || jsonb_build_object('check', o); d := o;
  d := replace(d, 'from classes c where c.day between m0 and m1 and lower(c.teachers->>0) = t.lc and coalesce(c.data->>''mvBy'', '''') = ''teacher''), ''[]'');',
    'from classes c left join coe_class_who w on w.id = c.id and w.field = ''mvBy'' where c.day between m0 and m1 and coalesce(c.data->>''mvBy'', '''') = ''teacher'' and coalesce(nullif(w.teacher, ''''), lower(c.teachers->>0)) = t.lc
              and (not c.cancelled or lower(c.teachers->>0) = t.lc)), ''[]'');   -- 3826: the teacher who asked is the one who had the class before the move');
  if d = o then raise exception 'check move changed'; end if; o := d;
  d := replace(d, ' || '' · '' || jsonb_array_length(fb.missing) || '' student(s): '' || (select string_agg(x, '', '') from jsonb_array_elements_text(fb.missing) x)',
    ' || '': '' || (select string_agg(coalesce((select nullif(btrim(s.data->>2), '''') from coe_students s where s.removed_at is null and upper(s.code) = x limit 1), x), '', '') from jsonb_array_elements_text(fb.missing) x)');
  if d = o then raise exception 'check names changed'; end if; o := d;
  d := replace(d, '(select string_agg(x, '', '') from jsonb_array_elements_text(fb.late) x)',
    '(select string_agg(coalesce((select nullif(btrim(s.data->>2), '''') from coe_students s where s.removed_at is null and upper(s.code) = split_part(x, '' · '', 1) limit 1), split_part(x, '' · '', 1)) || coalesce('' on '' || nullif(split_part(x, '' · '', 2), ''''), ''''), '', '') from jsonb_array_elements_text(fb.late) x)');
  if d = o then raise exception 'check late names changed'; end if; execute d;
  -- one teacher per student
  o := pg_get_functiondef('public.coe_fbs_owed(text)'::regprocedure); bk := bk || jsonb_build_object('owed', o); d := o;
  d := replace(d, 'if lastw is not null and lastw = any(ts) then', 'if true then   -- 3826: no history, or the last writer no longer teaches the student: the one with the most classes');
  d := replace(d, 'array_agg(x order by n desc)', 'array_agg(x order by n desc, x)');
  d := replace(d, 'where x <> lastw) z', 'where x is distinct from lastw) z');
  if d = o then raise exception 'owed changed'; end if; execute d;
  bk := bk || jsonb_build_object('snap', (select jsonb_agg(to_jsonb(a)) from coe_attend_fb a where month = '2026-12'));
  insert into docs(key, scope, data) values ('sys:backup:attend3826', 'sys', bk) on conflict (key) do nothing;
end $do$;
-- the moves already made: who had the class
update coe_class_who w set teacher = z.t from (select distinct on (x.args->3->>'newid') x.args->3->>'newid' id, lower(btrim(x.args->3->'before'->'teachers'->>0)) t from writes x
  where x.fn = 'editClass' and x.args->2->>'action' = 'move' and x.status <> 'error' and x.args->3->>'newid' is not null order by x.args->3->>'newid', x.created_at desc) z where w.id = z.id and w.field = 'mvBy' and w.teacher is null and z.t <> '';
-- December's snapshot: Mandy, Ollie (Julia), Freya (Kat), Jun (Pam): their own list never asked; Nini was Cy's turn (Mayi); Daisy was on Misty's list (Virgo)
update coe_attend_fb a set missing = (select coalesce(jsonb_agg(c), '[]') from jsonb_array_elements_text(a.missing) c where not (a.teacher || ' ' || c = any(array['julia ST-2026-048','julia ST-2026-083','kat ST-2026-069','pam ST-2025-106','mayi ST-2023-065','virgo ST-2021-002'])))
 where month = '2026-12' and teacher in ('julia','kat','pam','mayi','virgo');
