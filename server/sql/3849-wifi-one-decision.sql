-- 3849 (30 Dec 2026): coe_ops_check. A Wi-Fi picture read before the "I'm in" lock was decided counts as decided with it, so it is not listed again. Backup: docs sys:backup:opscheck3849.
do $do$ declare s text; n int; a text := $a$and w.status in ('warned', 'asked', 'recheck', 'confirmed'))
           order by s.read_at loop$a$;
begin
 s := pg_get_functiondef('public.coe_ops_check'::regproc); if position('3849' in s) > 0 then return; end if;
 n := (length(s)-length(replace(s,a,'')))/length(a); if n<>1 then raise exception 'anchor %',n; end if;
 execute replace(s,a,$b$and (w.status in ('warned', 'asked', 'recheck', 'confirmed') or (w.status = 'cleared' and w.closed_at >= s.read_at)))   -- 3849: a picture read before the lock was decided was decided with it
           order by s.read_at loop$b$);
end $do$;
