-- 3708 (Misty 19 Dec: "ensure that similar issue with IAN won't happen again"): classes taken off because the package ran low
-- (coe_classes_trim, not put back) in the next 7 days, one row per student and teacher, for the To do card "Classes on hold".
-- Read only. Lessons left from coe_cls_groups (the same figure the trim uses); "taken" = that time now has another class of the teacher.
create or replace function public.coe_held_list(p_days int default 7)
 returns jsonb language sql stable security definer set search_path to 'public' as $$
  with h as (
    select t.id, upper(t.code) code, coalesce(nullif(t.student, ''), upper(t.code)) student, t.t, t.pkg, t.starts_at, t.ends_at, coalesce(t.skip, '') skip,
           exists (select 1 from classes c where not coalesce(c.cancelled, false) and lower(trim(c.teachers->>0)) = t.t and c.starts_at < t.ends_at and c.ends_at > t.starts_at
                     and upper(coalesce(c.code, '')) <> upper(t.code)) taken
    from coe_classes_trim t
    where t.restored_at is null and t.starts_at > now() and t.starts_at < now() + make_interval(days => greatest(1, least(p_days, 31)))
      and coalesce(t.skip, '') !~* 'kept out'          -- a hold management already decided to keep (e.g. Yoyo's old series)
      and not exists (select 1 from classes c where not coalesce(c.cancelled, false) and upper(c.code) = upper(t.code) and c.starts_at = t.starts_at)),
  g as (select h.code, h.student, h.t,
               (select max(x.avail) from coe_cls_groups() x where x.code = h.code and x.t = h.t) avail,
               jsonb_agg(jsonb_build_object('start', to_char(h.starts_at at time zone 'Asia/Manila', 'YYYY-MM-DD"T"HH24:MI'), 'end', to_char(h.ends_at at time zone 'Asia/Manila', 'HH24:MI'),
                                            'taken', h.taken) order by h.starts_at) slots,
               min(h.starts_at) first_at, bool_or(h.taken) any_taken, max(h.skip) skip
        from h group by 1, 2, 3)
  select jsonb_build_object('ok', true, 'days', p_days, 'at', to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD HH24:MI'),
    'rows', coalesce(jsonb_agg(jsonb_build_object('code', g.code, 'student', g.student, 'teacher', initcap(g.t), 'avail', g.avail, 'slots', g.slots,
      'first', to_char(g.first_at at time zone 'Asia/Manila', 'YYYY-MM-DD"T"HH24:MI'), 'taken', g.any_taken, 'why', g.skip) order by g.first_at), '[]'::jsonb))
  from g $$;
revoke execute on function public.coe_held_list(int) from public, anon, authenticated;
