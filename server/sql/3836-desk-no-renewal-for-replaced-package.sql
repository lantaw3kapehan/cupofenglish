-- 3836 (Misty 30 Dec 10:20: "Emma has already a new lesson package, so the options here do not apply to her") · LIVE in coe_desk_list since 30 Dec 10:33 Manila
-- Emma ST-2023-016: her finished Winter Reading package (Julia, not active) was still chased for renewal beside her new 68 lessons. One rule after
--   if s !~ '^ST-' or done ? s then continue; end if;
-- in the renewals part: no line when none of the line's teachers has an active package of the student and she has a running package with more than 5 left.
-- Checked before / after on the whole list: only Emma's line went. Way back: docs sys:backup:desklist3836.
      if not exists (select 1 from coe_packages p where p.removed_at is null and p.code = s and p.active and lower(btrim(p.teacher)) = any (regexp_split_to_array(lower(btrim(coalesce(r->>2, ''))), '\s*·\s*')))
         and exists (select 1 from coe_packages p join coe_pkg_calc c on c.id = p.id where p.removed_at is null and p.code = s and p.active and p.enrolled is not null and c.avail > 5) then continue; end if;
