-- 3822 (Misty 26 Dec 2026, 17:23): the trainer's feedback for each one who attended a training.
-- feedback = { name: { speaking, grammar, teaching, manner (1-5, as in the interview report), the 4Cs of that training (creativity, energy, communication, collaboration, critical, warmup), well, work, advice: ready | more } }
-- Read by: the trainer, management, the one it is for (only her own), and the next trainer of that teacher (prev).
alter table public.coe_training_sessions add column if not exists feedback jsonb not null default '{}'::jsonb;
do $do$ declare d text; a text; begin
  d := pg_get_functiondef('public.coe_sessions_list(timestamptz,timestamptz,text)'::regprocedure);
  a := $a$'status', s.status, 'video', s.recording_path is not null)$a$;
  if position('s.feedback' in d) > 0 then return; end if;
  if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'coe_sessions_list changed: check it first'; end if;
  insert into docs(key, scope, data) values ('sys:backup:sesslist3822', 'sys', jsonb_build_object('def', d)) on conflict (key) do nothing;
  d := replace(d, a, $b$'status', s.status, 'video', s.recording_path is not null,
      'fb', case when p_teacher is null or lower(coalesce(s.facilitator, '')) = lower(p_teacher) then s.feedback else (select coalesce(jsonb_object_agg(f.key, f.value), '{}'::jsonb) from jsonb_each(s.feedback) f where lower(f.key) = lower(p_teacher)) end,
      'prev', case when p_teacher is null or lower(coalesce(s.facilitator, '')) = lower(p_teacher) then (select coalesce(jsonb_agg(jsonb_build_object('title', coalesce(pt.title, p.training_id), 'at', p.starts_at, 'teacher', p.facilitator, 'who', f.key, 'form', f.value) order by p.starts_at desc), '[]'::jsonb) from coe_training_sessions p cross join lateral jsonb_each(p.feedback) f left join coe_trainings pt on pt.id = p.training_id where p.id <> s.id and p.status <> 'cancelled' and p.starts_at < s.starts_at and exists (select 1 from jsonb_array_elements_text(coalesce(to_jsonb(s.invited), '[]'::jsonb)) n where lower(n) = lower(f.key))) else '[]'::jsonb end)$b$);
  execute d;
end $do$;
-- Class Activities (Misty 26 Dec 17:55 and 18:41): Talk of the Day, Class Games and Story Time can be booked. kind coaching: counted in no rank and no list of books.
insert into public.coe_trainings(id, title, kind, sort, descr, units, active) values
 ('talk', 'Talk of the Day', 'coaching', 91, 'Effective warm-up', 0, true),
 ('games', 'Class Games', 'coaching', 92, 'Games that practise the lesson', 0, true),
 ('story', 'Story Time', 'coaching', 93, 'Telling a story so the student joins in', 0, true) on conflict (id) do nothing;
