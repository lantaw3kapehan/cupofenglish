-- 3774 (23 Dec 2026): what a request to a teacher asked for, checked in the records. Used by coe-desk op notice. Live since 23 Dec (new function only).
create or replace function public.coe_notice_facts() returns jsonb language sql stable security definer set search_path = public as $$
select jsonb_build_object('ok', true,
 'miss', coalesce((select jsonb_agg(distinct upper(c.code)||'|'||lower(t.t)) from classes c cross join lateral jsonb_array_elements_text(case when jsonb_typeof(c.data->'teachers') = 'array' then c.data->'teachers' else '[]'::jsonb end) t(t)
   where c.starts_at > now() and c.starts_at < now() + interval '14 days' and coalesce(c.cancelled,false) = false and coalesce(c.code,'') <> '' and coalesce(btrim(c.data->>'meet'),'') = ''), '[]'::jsonb),
 'pc', coalesce((select jsonb_object_agg(code, d) from (select upper(code) code, max(check_day)::text d from coe_progress_checks where coalesce(code,'') <> '' group by 1) z), '{}'::jsonb),
 'last', coalesce((select jsonb_object_agg(n, l) from (select lower(n) n, max(l) l from (select who n, at l from coe_speed where mode = 'teacher' union all select name, updated_at from app_sessions where mode = 'teacher') q where coalesce(n,'') <> '' group by 1) z), '{}'::jsonb)) $$;
revoke all on function public.coe_notice_facts() from public, anon, authenticated; grant execute on function public.coe_notice_facts() to service_role;
