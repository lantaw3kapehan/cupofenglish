# 3632 · coe_pkg_calc: a helper row counts against one package only (Grace ST-2024-050) · 16 Dec 2026

Applied as migration `coe_pkg_calc_member_to_one_owner_3632` (a DO block that edits the live view text):
- new CTE `mem`: each row without ENROLLED gets `oid` = the one package of the same key that started the same day, only when the key has more than one package and exactly one starts that day; otherwise null (old behaviour: counts against every package of the key).
- `shr` grouped by (pkg, oid); the final join is `LEFT JOIN LATERAL (… WHERE s.pkg = x.pkg AND (s.oid IS NULL OR s.oid = x.id)) shr ON true`.
- Before/after on every package: only Grace's YLE (Ara) changed, 3 → 11.
- Old view text: docs `pres:backup:pkgcalc-3632` (data.view). Undo: `create or replace view coe_pkg_calc as <that text>`.

Data: Celine's four trial month corrections of 15 Dec on Grace (coe_pkg_lf_t: Pam Sep +3, Nov −1, Dec −2; Dezza Oct +3) removed, kept in coe_pkg_log ("month correction removed (3632)").
Result = Celine's count: YLE 41 − 30 = 11 left; IELTS 16 − 10.5 (Pam 5.5 + Dezza 5) = 5.5 left.
App: the Lesson Summary "numbers agree" check (pkgOf, b2523 area) uses the same rule (elsewhere3632).
