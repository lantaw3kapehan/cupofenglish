-- 3630 (16 Dec 2026, Jimmy ST-2026-112): set-aside classes come back only on the student's CURRENT schedule.
-- Jimmy's extra Mon/Tue 21:30 classes (old Google series) were set aside on 12 Nov (coe_cls_trim). Celine moved his Tuesdays to
-- Wednesday 21:00 on 15 Dec. The renewal on 16 Dec 10:57 added lessons, and this job brought the old Mon/Tue classes back at 11:03.
-- New rule: if any waiting set-aside class of a student+teacher is on a weekday/time that is not in that student's next 8 booked classes
-- with that teacher, the whole group stays set aside (skip = 'schedule changed', kept for good). Management books the rest with
-- "Book the rest" on the renewal steps, which copies the current schedule. A student with fewer than 2 booked classes keeps the old rule.
create or replace function public.coe_cls_trim_restore() returns jsonb
language plpgsql security definer set search_path = public as $fn$
declare r record; room numeric; used numeric; back int := 0; skipped int := 0; why text; nchg int;
begin
  if not exists (select 1 from coe_classes_trim where restored_at is null and starts_at > now() and coalesce(skip, '') <> 'schedule changed') then return jsonb_build_object('back', 0); end if;
  for r in
    with grp as materialized (select * from coe_cls_groups() where avail is not null),
    pend as (select distinct x.pkg, x.t from coe_classes_trim x where x.restored_at is null and x.starts_at > now() and coalesce(x.skip, '') <> 'schedule changed'),
    fut as (select lower(trim(c.teachers->>0)) t, upper(c.code) code, sum(round(extract(epoch from (c.ends_at - c.starts_at)) / 60.0 / 50.0 * 2) / 2) u from classes c
         where c.ends_at > now() and not c.cancelled and c.code like 'ST-%'
           and regexp_replace(coalesce(c.data->>'title',''), '\s+X$', '', 'i') !~* '-(TC|SC)$' group by 1, 2),
    bk as (select g2.pkg, g2.t, sum(f.u) booked from (select distinct pkg, t, code from grp) g2 join fut f on f.t = g2.t and f.code = g2.code group by 1, 2)
    select p.pkg, p.t, max(gg.avail) avail, coalesce(max(bk.booked), 0) booked
    from pend p join grp gg on gg.pkg = p.pkg and gg.t = p.t left join bk on bk.pkg = p.pkg and bk.t = p.t group by p.pkg, p.t
  loop
    -- 3630: the schedule changed since these were set aside → keep the whole group set aside
    with w as (select x.id, upper(x.code) code, to_char(x.starts_at at time zone 'Asia/Manila', 'Dy HH24:MI') slot from coe_classes_trim x
               where x.pkg = r.pkg and x.t = r.t and x.restored_at is null and x.starts_at > now() and coalesce(x.skip, '') <> 'schedule changed'),
    nx as (select upper(c.code) code, to_char(c.starts_at at time zone 'Asia/Manila', 'Dy HH24:MI') slot,
                  row_number() over (partition by upper(c.code) order by c.starts_at) rn
           from classes c where c.starts_at > now() and not c.cancelled and lower(trim(c.teachers->>0)) = r.t
             and upper(c.code) in (select distinct code from w)
             and regexp_replace(coalesce(c.data->>'title',''), '\s+X$', '', 'i') !~* '-(TC|SC)$'),
    pat as (select code, array_agg(distinct slot) slots, count(*) n from nx where rn <= 8 group by code)
    select count(*) into nchg from w join pat on pat.code = w.code where pat.n >= 2 and not (w.slot = any(pat.slots));
    if nchg > 0 then
      update coe_classes_trim set skip = 'schedule changed' where pkg = r.pkg and t = r.t and restored_at is null and starts_at > now();
      get diagnostics nchg = row_count; skipped := skipped + nchg; continue;
    end if;
    room := r.avail - r.booked; used := 0;
    if room <= 0 then continue; end if;
    declare x record; u numeric;
    begin
      for x in select * from coe_classes_trim where pkg = r.pkg and t = r.t and restored_at is null and starts_at > now() and coalesce(skip, '') <> 'schedule changed' order by starts_at, id loop
        exit when used >= room;
        u := round(extract(epoch from (x.ends_at - x.starts_at)) / 60.0 / 50.0 * 2) / 2;
        why := null;
        if exists (select 1 from classes c where not c.cancelled and c.starts_at < x.ends_at and c.ends_at > x.starts_at
                     and (lower(trim(c.teachers->>0)) = x.t or upper(c.code) = upper(x.code))) then why := 'time taken';
        elsif (select count(*) from classes c where not c.cancelled and upper(c.code) = upper(x.code) and lower(trim(c.teachers->>0)) = x.t
                     and (c.id like 'app-%' or c.id like 'pend-%') and c.starts_at > x.starts_at
                     and regexp_replace(coalesce(c.data->>'title',''), '\s+X$', '', 'i') !~* '-(TC|SC)$') >= 3 then why := 'new schedule booked';
        elsif exists (select 1 from coe_class_trash d where d.restored_at is null and d.made_at > x.trimmed_at
                     and upper(coalesce(d.title, '')) like upper(x.code) || '%'
                     and to_char(d.starts_at at time zone 'Asia/Shanghai', 'Dy HH24:MI') = to_char(x.starts_at at time zone 'Asia/Shanghai', 'Dy HH24:MI')) then why := 'slot deleted';
        end if;
        if why is not null then update coe_classes_trim set skip = why where id = x.id; skipped := skipped + 1; continue; end if;
        insert into classes (id, day, starts_at, ends_at, code, student, teachers, cancelled, data, updated_at)
          values (x.id, x.day, x.starts_at, x.ends_at, x.code, x.student, x.teachers, x.cancelled, x.data, now()) on conflict (id) do nothing;
        update coe_classes_trim set restored_at = now(), skip = null where id = x.id;
        used := used + u; back := back + 1;
      end loop;
    end;
  end loop;
  return jsonb_build_object('back', back, 'skipped', skipped);
end $fn$;
