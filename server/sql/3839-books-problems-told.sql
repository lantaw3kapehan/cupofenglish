-- 3839 (Misty 30 Dec 11:37, "it takes time to open issues like this … we cannot make it run independently"): Teacher Jen's five book problems of 28 Dec were
-- recorded at 08:07 but nobody was told. Now: the same hour → one App health message to Operations (once per teacher a day); next morning → the Morning check names
-- the teacher and the likely cause, and any screen error that several people met. Reads coe_book_fail and coe_speed ('err:…', app 3178).
create or replace function public.coe_book_trouble(p_from timestamptz, p_to timestamptz)
returns table(who text, failed int, slow int, txt text) language sql stable security definer set search_path to 'public' as $f$
  with g as (select f.who, count(*) filter (where outcome = 'failed')::int f_all, count(*) filter (where outcome = 'failed' and step is distinct from 'window')::int f_book, count(*) filter (where step = 'window')::int f_win, count(*) filter (where outcome <> 'failed')::int s,
      max(secs) filter (where outcome <> 'failed')::int mx, string_agg(distinct lower(f.book), ', ') filter (where step = 'window') wins, min(substring(net from '([0-9.]+) Mbps')::numeric) mbps, bool_or(coalesce(net, '') ~ '(2g|3g|offline)') weak,
      (array_agg(concat_ws(', ', nullif(f.book, ''), nullif(f.title, '')) order by at desc))[1] last_book
    from coe_book_fail f where at >= p_from and at < p_to and coalesce(f.who, '') not in ('', 'CupOfEnglish') and coalesce(f.mode, '') = 'teacher' group by f.who)
  select g.who, f_all, s, 'Teacher ' || g.who || ': '
    || concat_ws(' and ', case when f_book > 0 then f_book || case when f_book = 1 then ' book' else ' books' end || ' did not open' end,
         case when f_win > 0 then f_win || case when f_win = 1 then ' window' else ' windows' end || ' did not open (' || coalesce(wins, '') || ')' end,
         case when s > 0 then s || case when s = 1 then ' book' else ' books' end || ' opened slowly (up to ' || mx || ' seconds)' end)
    || '. ' || case when f_win > 0 then 'The device held the window back. Ask the teacher to tap Open Here, and to allow pop-up windows for the app.'
         when mbps < 3 or weak then 'Cause: slow internet on the teacher''s side (' || coalesce(mbps::text || ' Mbps', 'weak signal') || ').'
         else 'The internet looked fine, so the book itself needs a check: ' || coalesce(last_book, '') || '.' end from g $f$;
revoke all on function public.coe_book_trouble(timestamptz, timestamptz) from public, anon, authenticated;

create or replace function public.coe_book_fail_tell() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare r record; v_id text; begin
  begin
    select * into r from coe_book_trouble(now() - interval '60 minutes', now() + interval '1 minute') t where t.who = new.who;
    if found and (r.failed >= 2 or r.failed + r.slow >= 3) then
      v_id := 'BOOK-' || to_char(now() at time zone 'Asia/Manila', 'YYYYMMDD') || '-' || upper(regexp_replace(new.who, '[^A-Za-z]', '', 'g'));
      insert into coe_msgs (id, at, from_name, to_name, body, parent, role, src, need) values (v_id, now(), 'App health', 'Celine', 'Books or tools are not opening well.' || E'\n\n' || r.txt, '', 'mgmt', 'db', false) on conflict (id) do nothing;
    end if;
  exception when others then null; end;   -- telling never stops the record itself
  return null; end $f$;
revoke all on function public.coe_book_fail_tell() from public, anon, authenticated;
drop trigger if exists zz_coe_book_fail_tell on coe_book_fail;
create trigger zz_coe_book_fail_tell after insert on coe_book_fail for each row execute function coe_book_fail_tell();

do $do$ declare src text; a text := E'  -- for information: how fast the app opened yesterday\n'; n int; begin
  select pg_get_functiondef('public.coe_morning_check(boolean)'::regprocedure) into src;
  insert into docs (key, scope, data, updated_at) values ('sys:backup:morningcheck3839', 'sys', to_jsonb(src), now()) on conflict (key) do nothing;
  n := (length(src) - length(replace(src, a, ''))) / length(a); if n <> 1 then raise exception 'anchor %', n; end if;
  execute replace(src, a, $x$  begin -- 6 · 3839: books and tools that did not open for a teacher, and errors several people met, yesterday
    for r in select * from coe_book_trouble((d - 1)::timestamp at time zone 'Asia/Manila', d::timestamp at time zone 'Asia/Manila') t where t.failed > 0 or t.slow >= 3 order by t.failed desc, t.slow desc loop
      it := it || jsonb_build_object('area', 'Books and tools', 'text', r.txt); end loop;
    for r in select substr(fn, 5) m, max(view) v, count(distinct who) p, count(*) n, count(*) filter (where dev like '%app') ia from coe_speed where fn like 'err:%' and at >= ((d - 1)::timestamp at time zone 'Asia/Manila') and at < (d::timestamp at time zone 'Asia/Manila') group by 1 having count(distinct who) >= 2 or count(*) >= 5 order by 3 desc, 4 desc limit 5 loop
      it := it || jsonb_build_object('area', 'App', 'text', 'A screen error for ' || r.p || ' person(s), ' || r.n || ' time(s), on ' || coalesce(nullif(r.v, ''), 'the app') || case when r.ia = r.n then ', only in the installed app' else '' end || ': ' || r.m || '.'); end loop;
  exception when others then get stacked diagnostics e = message_text; it := it || jsonb_build_object('area', 'Books and tools', 'text', 'This check could not run: ' || left(e, 120)); end;
$x$ || a); end $do$;
