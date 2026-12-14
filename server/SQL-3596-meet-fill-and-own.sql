-- 3596 (Misty 14 Dec, teachers: "cannot update sometimes, and there's a filled meeting ID already even it's not theirs")
-- Two gaps in coe_meet_follows_teacher (3541):
--   1. A class added AFTER the teacher saved her ID came in blank (the trigger stopped when the new class had no ID),
--      so she saw "+ Meeting ID" again and thought her save did not stick (Resa · Annie, 12 Dec: saved 17:12, the 20 Dec class added 21:55 blank).
--   2. When a student moved to a new teacher, the old teacher's ID stayed if no other class still carried it
--      (April · Ruyi 15 Dec shows the ID Teacher Rose saved on 7 Dec).
-- Now: her own ID (last one she saved, else one only she uses) is written on every class of hers, blank or not;
-- with none, an ID another teacher saved or uses for this student is cleared, so the 14:00 reminder asks her for hers.
create or replace function public.coe_meet_follows_teacher()
 returns trigger language plpgsql security definer set search_path to 'public'
as $function$
declare nt text := lower(trim(coalesce(new.teachers->>0, ''))); m text := regexp_replace(coalesce(new.data->>'meet', ''), '\D', '', 'g'); own text;
begin
  if nt = '' or coalesce(new.code, '') = '' then return new; end if;
  if tg_op = 'UPDATE' and lower(trim(coalesce(old.teachers->>0, ''))) = nt
     and regexp_replace(coalesce(old.data->>'meet', ''), '\D', '', 'g') = m and m <> '' then return new; end if;
  select regexp_replace(w.args->>2, '\D', '', 'g') into own from writes w where w.fn = 'tSetMeet' and upper(w.args->>1) = new.code
     and lower(trim(w.who)) = nt and coalesce(w.result->>'ok', 'true') <> 'false' order by w.created_at desc limit 1;
  if own is null then
    select regexp_replace(c.data->>'meet', '\D', '', 'g') into own from classes c where c.code = new.code and c.id <> new.id and lower(trim(c.teachers->>0)) = nt
       and coalesce(c.data->>'meet', '') <> ''
       and not exists (select 1 from classes o where o.code = c.code and lower(trim(o.teachers->>0)) <> nt
                       and regexp_replace(coalesce(o.data->>'meet', ''), '\D', '', 'g') = regexp_replace(c.data->>'meet', '\D', '', 'g'))
       and not exists (select 1 from writes w2 where w2.fn = 'tSetMeet' and upper(w2.args->>1) = c.code and lower(trim(w2.who)) <> nt
                       and lower(trim(w2.who)) not in ('misty', 'celine', 'operations')
                       and regexp_replace(w2.args->>2, '\D', '', 'g') = regexp_replace(c.data->>'meet', '\D', '', 'g'))
     order by (c.starts_at >= now()) desc, abs(extract(epoch from c.starts_at - now())) limit 1;
  end if;
  if own is not null and own <> '' then
    if own <> m then new.data := jsonb_set(coalesce(new.data, '{}'::jsonb), '{meet}', to_jsonb(case when length(own) = 9 then substr(own,1,3)||' '||substr(own,4,3)||' '||substr(own,7,3) else own end)); end if;
    return new;
  end if;
  if m <> '' and (exists (select 1 from classes c where c.code = new.code and c.id <> new.id and lower(trim(c.teachers->>0)) <> nt
                          and regexp_replace(coalesce(c.data->>'meet', ''), '\D', '', 'g') = m)
              or exists (select 1 from writes w where w.fn = 'tSetMeet' and upper(w.args->>1) = new.code and lower(trim(w.who)) <> nt
                          and lower(trim(w.who)) not in ('misty', 'celine', 'operations') and regexp_replace(w.args->>2, '\D', '', 'g') = m)) then
    new.data := jsonb_set(new.data, '{meet}', '""');
  end if;
  return new;
exception when others then
  begin insert into coe_trigger_errors (fn, err, at) values ('coe_meet_follows_teacher', sqlerrm, now()); exception when others then null; end;
  return new;
end $function$;
