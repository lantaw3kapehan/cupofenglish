-- 3631: Gift lessons. The server role cannot write coe_packages; this function changes only the gift lessons of one package and logs it.
-- Called by edge function coe-gift v2 (rpc coe_gift_set). Applied 16 Dec 2026 12:3x.
create or replace function public.coe_gift_set(p_pkg uuid, p_delta numeric, p_why text, p_by text, p_what text default 'gift')
returns jsonb language plpgsql security definer set search_path = public as $$
declare b numeric; a numeric; c text;
begin
  if p_delta is null or p_delta = 0 or abs(p_delta) > 10 or (p_delta * 2) <> round(p_delta * 2) then raise exception 'bad amount'; end if;
  if p_what not in ('gift', 'gift removed') then raise exception 'bad kind'; end if;
  select coalesce(gift, 0), code into b, c from coe_packages where id = p_pkg and removed_at is null for update;
  if not found then raise exception 'no package'; end if;
  a := round(greatest(0, b + p_delta), 1);
  update coe_packages set gift = nullif(a, 0), updated_at = now() where id = p_pkg;
  insert into coe_pkg_log (pkg, code, what, detail) values (p_pkg, c, p_what, jsonb_build_object('n', abs(p_delta), 'why', left(coalesce(p_why, ''), 140), 'by', left(coalesce(p_by, ''), 60), 'before', b, 'after', a));
  return jsonb_build_object('before', b, 'after', a);
end $$;
revoke all on function public.coe_gift_set(uuid, numeric, text, text, text) from public, anon, authenticated;
grant execute on function public.coe_gift_set(uuid, numeric, text, text, text) to service_role;
