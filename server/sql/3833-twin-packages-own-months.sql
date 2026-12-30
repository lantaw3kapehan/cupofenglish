-- 3833 (30 Dec 2026 · Celine's report 1172, Nico ST-2025-127) · LIVE since 30 Dec 09:31 Manila
-- Two packages bought on the same day with the same teacher shared one key in coe_lists_active, so each row showed the months of BOTH
-- packages. "Correct a month" (b2456) adds up every row of the student: it saw 14 for a summary of 7 and added the difference (7) to the
-- number typed, so September went 11, 15, 19. Such packages now use their own row number as the key. One line is added after `own` is built.
-- Checked before / after on 367 rows: only Nico (4) and Damon ST-2025-078 (2) change, and only their months.
-- Way back: execute (select data->>'def' from docs where key = 'sys:backup:listsactive3833').
do $t$
declare src text; anchor text := E'from jsonb_array_elements(b->''rows'') e) z;\n';
begin
 src := pg_get_functiondef('coe_lists_active()'::regprocedure);
 if src like '%3833%' then return; end if;
 if (length(src)-length(replace(src,anchor,'')))/length(anchor) <> 1 then raise exception 'anchor count'; end if;
 execute replace(src, anchor, anchor || $x$  own := own - coalesce((select array_agg(z.k) from (select upper(p.code) || '|' || lower(trim(p.teacher)) || '|' || coalesce(p.buy::text, '') k from coe_packages p where p.removed_at is null group by 1 having count(*) > 1 and count(distinct p.sheet_r) = count(*)) z), '{}'::text[]);   -- 3833: two packages bought on the same day with the same teacher (Nico ST-2025-127) keep their own months, not both packages' months twice
$x$);
end $t$;
