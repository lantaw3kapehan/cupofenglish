-- 3780 (Misty 24 Dec 09:58: Sunny's birthday had passed and was still in To Do; "where would the milestones show? is it also in TO DO?"). RUN with release 3143, 24 Dec 2026.
-- 1. A birthday leaves the list when its date has passed. 2. Level ups, lessons, new books and time with us are lines in To Do too (worked out by the app, kept in coe_cel_due).
-- Rollback: docs sys:backup:desk3780.
create table if not exists coe_cel_due (k text primary key, kind text not null, code text not null, name text not null, detail text not null, badge text not null default '', book text not null default '', at timestamptz not null default now());
alter table coe_cel_due enable row level security;
revoke all on coe_cel_due from anon, authenticated;
create or replace function coe_cel_due_set(items jsonb) returns int language plpgsql security definer set search_path = public as $f$
declare n int;
begin
  delete from coe_cel_due where true;
  insert into coe_cel_due(k, kind, code, name, detail, badge, book)
    select distinct on (left(x->>'k', 120)) left(x->>'k', 120), x->>'kind', upper(left(x->>'code', 40)), left(x->>'name', 80), left(x->>'detail', 160), left(coalesce(x->>'badge', ''), 6), left(coalesce(x->>'book', ''), 40)
    from jsonb_array_elements(items) x where x->>'kind' in ('level', 'book', 'miles', 'tier') and x->>'code' ~* '^ST-' and coalesce(x->>'k', '') <> '' and coalesce(x->>'name', '') <> '' and coalesce(x->>'detail', '') <> '' limit 100;
  get diagnostics n = row_count;
  insert into docs(key, scope, data) values ('sys:celdue', 'sys', jsonb_build_object('at', now(), 'n', n)) on conflict (key) do update set data = excluded.data; return n;
end $f$;
revoke all on function coe_cel_due_set(jsonb) from public, anon, authenticated; grant execute on function coe_cel_due_set(jsonb) to service_role;
do $mig$
declare d text; n int; a text; b text;
begin
  d := pg_get_functiondef('public.coe_desk_list'::regproc);
  insert into docs(key, scope, data) values ('sys:backup:desk3780', 'sys', jsonb_build_object('at', now(), 'desk', d)) on conflict (key) do nothing;
  a := '-- birthdays, two days back to seven ahead'; b := '-- birthdays, today to seven days ahead (3780)'; n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'c %', n; end if; d := replace(d, a, b);
  a := 'where y >= t - 2)'; b := 'where y >= t)'; n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'y %', n; end if; d := replace(d, a, b);
  a := 'where z.dday between t - 2 and t + 7'; b := 'where z.dday between t and t + 7'; n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'z %', n; end if; d := replace(d, a, b);
  a := '  -- lates and missed lessons to decide'; b := $q$  -- milestones to celebrate (3780)
  for rx in select m.* from coe_cel_due m where m.at > now() - interval '4 days' and not exists (select 1 from coe_celebrate c where c.k = m.k) order by m.kind, m.name loop
    q := q || jsonb_build_object('k', 'cel:' || rx.k, 'kind', 'open', 'act', 'cel', 'w', 'Celine', 'g', 'This Week', 'c', 'green', 'b', rx.badge, 'bs', '', 't', rx.name, 'code', rx.code, 'u', rx.detail, 'd', '[]'::jsonb, 'x', jsonb_build_object('kind', rx.kind, 'book', rx.book, 'list', 'td-celebrate'), 'o', 365); end loop;

$q$ || a; n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'l %', n; end if; d := replace(d, a, b);
  execute d;
end $mig$;
