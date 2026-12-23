CREATE OR REPLACE FUNCTION public.coe_trial_search(p_q text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
/* 3771: trial reports of any age by name, Chinese name, code or teacher (was Google's mgmtTrialSearch, dead since the switch-off). Newest 40. Same fields as the trial list. */
with q as (select lower(btrim(coalesce(p_q,''))) s),
h as (select t.*, coalesce(t.row->>44,'') pics from coe_trials t, q where t.removed_at is null and jsonb_typeof(t.row) = 'array' and length(q.s) >= 2
  and (position(q.s in lower(coalesce(t.student,''))) > 0 or position(q.s in lower(coalesce(t.student_code,''))) > 0 or position(q.s in lower(coalesce(t.teacher,''))) > 0 or position(q.s in lower(coalesce(t.row->>34,''))) > 0)
  order by t.trial_date desc, t.id desc limit 40)
select coalesce(jsonb_agg(jsonb_build_object('label',label,'date',substr(trial_date,1,10),'time',case when row->>3 ~ 'T\d\d:\d\d' then substr(row->>3,12,5) else '' end,'teacher',coalesce(teacher,''),'student',coalesce(student,''),'code',coalesce(student_code,''),'cn',coalesce(row->>34,''),
  's',coalesce(row->15,'""'),'l',coalesce(row->16,'""'),'rd',coalesce(row->17,'""'),'total',coalesce(row->18,'""'),'cefr',coalesce(row->>23,''),'check',coalesce(row->>24,''),'comm',coalesce(row->>25,''),'next',coalesce(row->>26,''),'commZh',coalesce(row->>27,''),'nextZh',coalesce(row->>28,''),
  'pdf',coalesce(row->>30,''),'group',coalesce(row->>32,''),'enrolled',coalesce(row->>38,''),'sub',replace(substr(coalesce(row->>1,''),1,16),'T',' '),'pics',pics,'sent',case when jsonb_typeof(sent) = 'object' then sent end,'status','Sent') order by trial_date desc, id desc), '[]'::jsonb) from h $function$
;
