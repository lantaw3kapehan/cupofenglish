-- 3789 (Misty 24 Dec 17:08, Emma ST-2023-016). "Not renewing" about a used-up package also closed the package she had just bought, wrote the status on it and marked her as ended.
-- coe_renewal_apply: with two packages it is about the used-up one (5 lessons or fewer); a running package stays active and the student is not ended.
-- coe_renewals_map: the "Not renewing" of a closed package does not speak for the running one.
do $m$ declare f text; g text; m text; m2 text; begin
insert into docs(key, scope, data) select 'sys:backup:renewal3789', 'sys', jsonb_build_object('at', now(), 'apply', pg_get_functiondef((select oid from pg_proc where proname='coe_renewal_apply')), 'map', pg_get_functiondef((select oid from pg_proc where proname='coe_renewals_map')), 'undo', (select data from docs where key='ren:undo:ST-2023-016'));
f := pg_get_functiondef((select oid from pg_proc where proname='coe_renewal_apply'));
g := replace(f, 'n int := 0; extra text := '''';', 'n int := 0; extra text := ''''; keep uuid[] := ''{}'';');
g := replace(g, '  update coe_packages set renewal_status = nullif(txt, ''''), updated_at = now(), app_at = now()
   where code = p_code and removed_at is null and (not p_backfill or created_at <= p_at);', '  if p_st = ''Not renewing'' then   /* 3789 (Emma, 24 Dec): with two packages it is about the one that is used up (5 lessons or fewer); a running package stays active and the student is not ended */
    with o as (select p.id, p.buy, p.active, c.avail from coe_packages p join coe_pkg_calc c on c.id = p.id where p.code = p_code and p.removed_at is null and p.enrolled is not null),
         k as (select o.id, o.buy from o where o.active and o.avail > 5 and exists (select 1 from o z where z.id <> o.id and coalesce(z.avail, 0) <= 5))
    select coalesce(array_agg(q.id), ''{}'') into keep from coe_packages q where q.code = p_code and q.removed_at is null
      and (q.id in (select id from k) or (q.enrolled is null and q.buy in (select buy from k) and q.buy not in (select o.buy from o where o.id not in (select id from k))));
  end if;
  update coe_packages set renewal_status = nullif(txt, ''''), updated_at = now(), app_at = now()
   where code = p_code and removed_at is null and (not p_backfill or created_at <= p_at) and not (id = any(keep));');
g := replace(g, 'if p_st = ''Not renewing'' and u is null then', 'if p_st = ''Not renewing'' and (u is null or exists (select 1 from coe_packages where code = p_code and removed_at is null and active and not (id = any(keep)))) then');
g := replace(g, 'and active and (not p_backfill or created_at <= p_at);', 'and active and (not p_backfill or created_at <= p_at) and not (id = any(keep));');
g := replace(g, 'coalesce(data->>20, '''') = '''';', 'coalesce(data->>20, '''') = '''' and cardinality(keep) = 0;');
g := replace(g, '    insert into docs (key, scope, data, updated_at) values (''ren:undo:''', '    if ended or jsonb_array_length(ticks) > 0 then insert into docs (key, scope, data, updated_at) values (''ren:undo:''');
g := replace(g, 'on conflict (key) do update set data = excluded.data, updated_at = now();', 'on conflict (key) do update set data = excluded.data, updated_at = now(); end if;');
if (select count(*) from regexp_matches(g, 'keep', 'g')) <> 7 then raise exception 'count'; end if;
execute g;
m := pg_get_functiondef((select oid from pg_proc where proname='coe_renewals_map'));
m2 := replace(m, 'btrim(coalesce(renewal_status, '''')) <> '''' order by', 'btrim(coalesce(renewal_status, '''')) <> ''''
      and not (renewal_status ~ ''^Not renewing'' and not active and exists (select 1 from coe_packages z where z.code = coe_packages.code and z.removed_at is null and z.active and z.enrolled is not null)) /* 3789: a closed package does not speak for the running one */ order by');
if m2 = m then raise exception 'map'; end if;
execute m2;
-- Emma put right: the undo of the app itself, then the note back on the old package only
perform coe_renewal_apply('ST-2023-016', '', '', '', 'CupOfEnglish', now(), false);
update coe_packages set renewal_status = 'Not renewing · Dec 20, 2026 · Celine · She discontinued with Tr. Julia.' where id = 'b6c30657-f4db-4458-9a12-6bc893da026d';
update coe_students set data = jsonb_set(data, '{20}', '"2026-12-20T00:00:00"') where upper(code) = 'ST-2023-016' and removed_at is null and data->>14 = 'Julia';
update sheet_rows set data = jsonb_set(data, '{20}', '"2026-12-20T00:00:00"') where tab = 'DATABASE' and r = 181 and upper(trim(data->>0)) = 'ST-2023-016';
insert into coe_pkg_log(at, pkg, code, what, detail) values (now(), '1171c69e-18e9-4ad4-80d5-d1a7882a29b9', 'ST-2023-016', 'active again (3789)', '{"why":"Not renewing was about the Teacher Julia package only; Misty 24 Dec 17:08"}');
end $m$;
