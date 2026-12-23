CREATE OR REPLACE FUNCTION public.coe_trial_results()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
/* 3771: every trial once, from the students' table and the trial reports (same student within 5 days = the same trial; the report's teacher and level win).
   Enrolled = a first class on or after the trial in the students' table, or a real class (not a trial, not cancelled) up to 90 days after it when the student was not already in classes. */
with s as (select upper(btrim(code)) code, lower(btrim(coalesce(data->>2,''))) nm, substr(data->>10,1,10) d, substr(coalesce(data->>16,''),1,10) fc, btrim(coalesce(data->>14,'')) t, btrim(coalesce(data->>13,'')) c, btrim(coalesce(data->>22,'')) s
    from coe_students where removed_at is null and data->>10 ~ '^\d{4}-\d{2}-\d{2}'),
r0 as (select upper(btrim(coalesce(student_code,''))) code, lower(btrim(coalesce(student,''))) nm, trial_date d, btrim(coalesce(teacher,'')) t, btrim(coalesce(nullif(cefr_override,''),nullif(cefr_on_report,''),cefr_teacher,'')) c, (trial_date||coalesce(row->>3,'')||lpad(id::text,12,'0')) id
    from coe_trials where removed_at is null and trial_date ~ '^\d{4}-\d{2}-\d{2}$'),
r1 as (select case when code <> '' then code else coalesce((select s.code from s where s.nm = r0.nm and abs(s.d::date - r0.d::date) <= 5 limit 1), '') end code, nm, d, t, c, id from r0),
r as (select * from r1 a where a.code <> '' and not exists (select 1 from r1 b where b.code = a.code and b.id > a.id and abs(b.d::date - a.d::date) <= 5)),
u as (select r.code, r.d, coalesce(nullif(r.t,''),x.t,'') t, coalesce(nullif(r.c,''),x.c,'') c, coalesce(x.s,(select s.s from s where s.code = r.code and s.s <> '' limit 1),'') s from r left join lateral (select * from s where s.code = r.code and abs(s.d::date - r.d::date) <= 5 limit 1) x on true
    union all select s.code, s.d, s.t, s.c, s.s from s where not exists (select 1 from r where r.code = s.code and abs(r.d::date - s.d::date) <= 5)),
k as (select upper(code) code, day::date d from classes where coalesce(code,'') <> '' and coalesce(data->>'title','') !~* '-TC(\s+X)?\s*$' and coalesce(data->>'cancelled','') not in ('true','1') and coalesce(data->>'title','') !~* '\sX\s*$')
select coalesce(jsonb_agg(jsonb_build_object('code',u.code,'d',u.d,'m',substr(u.d,1,7),'t',u.t,'c',u.c,'s',u.s,'e',
  case when exists (select 1 from s where s.code = u.code and s.fc <> '' and s.fc >= u.d and s.d <= s.fc and abs(s.d::date - u.d::date) <= 5) then 1
       when exists (select 1 from k where k.code = u.code and k.d between u.d::date and least(u.d::date + 90, (now() at time zone 'Asia/Manila')::date)) and not exists (select 1 from k where k.code = u.code and k.d between u.d::date - 45 and u.d::date - 1) then 1 else 0 end) order by u.d), '[]'::jsonb) from u $function$
;
