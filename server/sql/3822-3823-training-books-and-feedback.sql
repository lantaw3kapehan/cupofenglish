-- 3822: books of a training for the trainer and the trainee. 3823: a teacher's own feedback (read only). Live since 26 Dec 2026.
-- Way back for 3822: coe_teacher_books without the "t" part. For 3823: drop function coe_my_feedback(text) and the edge function coe-myfeedback.
CREATE OR REPLACE FUNCTION public.coe_training_books(p_id text) RETURNS text[] LANGUAGE sql IMMUTABLE SET search_path TO 'public' AS $function$
  -- each C with the books it is taught with (Misty 24 Dec 23:31); the other trainings open their own book
  select case p_id
    when 'cw-alphabet' then array['thealphabet'] when 'cw-shortvowels' then array['shortvowels'] when 'cw-longvowels' then array['longvowels'] when 'cw-blends' then array['consonantblends'] when 'cw-lettercomb' then array['letterblends']
    when 'cw-phonics' then array['thealphabet','shortvowels','longvowels','consonantblends','letterblends']
    when 'creat' then array['thealphabet','shortvowels'] when 'comm' then array['od1','od2'] when 'collab' then array['od1','od2'] when 'ct' then array['ref']
    when 'cw-od1' then array['od1'] when 'cw-od2' then array['od2'] when 'cw-re' then array['ref'] when 'cw-odf' then array['odf1']
    when 'cw-raz' then array['razaa','raza','razb'] when 'cw-wonders' then array['wondersgk','wondersg1'] when 'cw-pathways' then array['pathwaysfoundation','pathways1'] when 'cw-dk' then array['dkenglishlevel1','dkenglishlevel2'] when 'cw-business' then array['businesspartnera2','businesspartnerb1']
    when 'integ' then array['thealphabet','shortvowels','od1','od2','ref'] when 'demo' then array['thealphabet','shortvowels','od1','od2','ref']
    else '{}'::text[] end $function$;
CREATE OR REPLACE FUNCTION public.coe_teacher_books(p_name text) RETURNS jsonb LANGUAGE sql STABLE SET search_path TO 'public', 'extensions', 'pg_temp' AS $function$
  -- the books a teacher may open: the books of the students in their classes (45 days back to 45 days ahead, substitutes too) → [{code, students[]}]
  -- 3822: and the books of a training she gives or attends, from the booking until 45 days after it
  with c as (select distinct coalesce(nullif(student,''), code) stu, coe_book_norm(trim(p)) k
      from classes, regexp_split_to_table(coalesce(data->>'book',''), '\s*[,;/]\s*') p
     where not cancelled and starts_at > now() - interval '45 days' and starts_at < now() + interval '45 days'
       and exists (select 1 from jsonb_array_elements_text(teachers) t where lower(trim(t)) = lower(trim(p_name)))),
  t as (select distinct 'Training' stu, k from coe_training_sessions s, unnest(coe_training_books(s.training_id)) k
     where s.status <> 'cancelled' and s.starts_at > now() - interval '45 days'
       and (lower(trim(coalesce(s.facilitator, ''))) = lower(trim(p_name)) or exists (select 1 from unnest(s.invited) i where lower(trim(i)) = lower(trim(p_name))))),
  a as (select k, stu from (select k, stu from c union select k, stu from t) z where k <> '' and exists (select 1 from coe_book_map m where m.code = z.k))
  select coalesce(jsonb_agg(jsonb_build_object('code', k, 'students', s) order by k), '[]'::jsonb)
  from (select k, jsonb_agg(distinct stu) s from a group by k) x
$function$;
-- the hire recommendation, the decision and its note are never returned; training feedback is read from coe_training_sessions.feedback as soon as that column exists
CREATE OR REPLACE FUNCTION public.coe_my_feedback(p_name text) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $function$
  select coalesce(jsonb_agg(x order by x->>'at' desc), '[]'::jsonb) from (
    select jsonb_build_object('k', 'i' || i.id, 'kind', case when i.stage is null then 'interview' else 'training' end, 'title', case when i.stage is null then 'Interview' else coalesce(t.title, i.stage) end, 'at', to_char(i.starts_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), 'by', i.teacher,
      'form', (coalesce(i.form, '{}'::jsonb) - 'advice' - 'next'),
      'next', (select coalesce(jsonb_agg(coalesce(ct.title, n.v) order by n.o), '[]'::jsonb) from jsonb_array_elements_text(case when jsonb_typeof(i.form->'next') = 'array' then i.form->'next' else '[]'::jsonb end) with ordinality n(v, o) left join coe_trainings ct on ct.id = n.v)) x
      from coe_interviews i left join coe_trainings t on t.id = i.stage
     where i.status = 'done' and i.decision in ('hired', 'second') and lower(coe_applicant_teacher(i.applicant)) = lower(btrim(p_name))
    union all
    select jsonb_build_object('k', 't' || s.id, 'kind', 'training', 'title', coalesce(t.title, s.training_id), 'at', to_char(s.starts_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), 'by', s.facilitator, 'form', (f.value - 'advice' - 'next'), 'next', '[]'::jsonb)
      from coe_training_sessions s left join coe_trainings t on t.id = s.training_id
      cross join lateral jsonb_each(case when jsonb_typeof(to_jsonb(s)->'feedback') = 'object' then to_jsonb(s)->'feedback' else '{}'::jsonb end) f
     where s.status <> 'cancelled' and jsonb_typeof(f.value) = 'object' and lower(f.key) = lower(btrim(p_name))) q $function$;
revoke all on function public.coe_my_feedback(text) from public, anon, authenticated;
grant execute on function public.coe_my_feedback(text) to service_role;
