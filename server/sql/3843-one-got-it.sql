-- 3843 (Misty 30 Dec 15:33, teacher access: "I already clicked got it, but that one still shows"): the same request is sent again each day until it is done, and every copy
-- asked for its own Got It (Teacher Martin had 40 open). Now: 1 · one Got It answers every earlier or equal copy of that request; 2 · a request that is done in the
-- records (Meeting ID in the class, class video uploaded, progress check done) no longer asks for an answer. Memos, tasks and messages with a reply are never touched.
create or replace function public.coe_msg_key(p_body text) returns text[] language sql immutable set search_path to 'public' as $f$
  select case
    when p_body ~* 'add the (Tencent )?Meeting ID' then (select array_agg(distinct 'meet:' || lower(btrim(n))) from (
        select m[1] n from regexp_matches(p_body, '(?:•|for)\s*([^•\n()]+?)\s*\(ST-\d{4}-\d{3}\)', 'g') m
        union all select x from regexp_matches(p_body, 'add the Meeting ID for ([^\n]+?)\. In your app') m, regexp_split_to_table(m[1], ',\s*') x) z where btrim(n) <> '')
    when p_body ~* 'upload the class video for:' then (select array_agg(distinct 'vid:' || lower(btrim(x, ' .'))) from regexp_split_to_table(regexp_replace(split_part(substring(p_body from '(?i)upload the class video for:(.*)$'), E'\n', 1), '(?i)thank you.*$', ''), ';') x where btrim(x, ' .') <> '')
    when p_body ~* 'progress check\s*\(ST-' then (select array_agg(distinct 'pc:' || lower(m[1])) from regexp_matches(p_body, '\((ST-\d{4}-\d{3})\)', 'gi') m) end $f$;

create or replace function public.coe_msg_tidy(p_to text default null) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare a int; b int; begin
  perform set_config('coe.msg_tidy', '1', true);   -- the clean-up's own updates never start it again
  create temp table if not exists mt_open (id text primary key, to_l text, at timestamptz, body text, k text[]) on commit drop; delete from mt_open where true;
  insert into mt_open select m.id, lower(m.to_name), m.at, m.body, coe_msg_key(m.body) from coe_msgs m
    where m.need and m.ack is null and not coalesce(m.gone, false) and m.role = 'mgmt' and coalesce(m.kind, '') = '' and coalesce(m.parent, '') = '' and m.at > now() - interval '60 days'
      and (p_to is null or lower(m.to_name) = lower(p_to)) and coe_msg_key(m.body) is not null and not exists (select 1 from coe_msgs r where r.parent = m.id and r.role <> 'mgmt');
  -- 1 · answered on another copy of the same request, after this one was sent
  with g as (select distinct on (o.id) o.id, n.ack, n.react from mt_open o join coe_msgs n on lower(n.to_name) = o.to_l and n.id <> o.id and n.role = 'mgmt' and coalesce(n.kind, '') = '' and n.ack is not null and n.ack >= o.at and n.at > now() - interval '60 days'
      and coalesce(n.react, '') !~ '^🙋' where o.k <@ coalesce(coe_msg_key(n.body), '{}') order by o.id, n.ack)
  update coe_msgs m set ack = g.ack, react = g.react, seen = coalesce(m.seen, g.ack), updated_at = now() from g where g.id = m.id; get diagnostics a = row_count;
  -- 2 · done in the records
  with miss as (select distinct lower(t.t) t, lower(btrim(coalesce(nullif(c.data->>'student', ''), c.student, ''))) n from classes c cross join lateral jsonb_array_elements_text(case when jsonb_typeof(c.data->'teachers') = 'array' then c.data->'teachers' else coalesce(c.teachers, '[]'::jsonb) end) t(t)
      where c.starts_at > now() and c.starts_at < now() + interval '14 days' and not c.cancelled and coalesce(c.code, '') <> '' and coalesce(btrim(c.data->>'meet'), '') = ''),
  d as (select o.id from mt_open o where not exists (select 1 from unnest(o.k) x(k) where not case split_part(x.k, ':', 1)
        when 'meet' then not exists (select 1 from miss where miss.t = o.to_l and miss.n = substr(x.k, 6))
        when 'vid' then exists (select 1 from coe_class_videos v where lower(v.teacher) = o.to_l and lower(btrim(v.student)) || ', ' || lower(to_char(v.day, 'Mon FMDD')) = substr(x.k, 5) and v.day between o.at::date - 60 and o.at::date + 1)
        when 'pc' then exists (select 1 from coe_progress_checks p where lower(p.code) = substr(x.k, 4) and left(p.check_day::text, 10) >= to_char(o.at at time zone 'Asia/Manila', 'YYYY-MM-DD')) else false end))
  update coe_msgs m set need = false, updated_at = now() from d where d.id = m.id and m.ack is null; get diagnostics b = row_count;
  perform set_config('coe.msg_tidy', '', true); return jsonb_build_object('answered', a, 'done', b); end $f$;
create or replace function public.coe_msg_tidy_trg() returns trigger language plpgsql security definer set search_path to 'public' as $f$ begin
  if coalesce(current_setting('coe.msg_tidy', true), '') = '1' then return null; end if; begin if coe_msg_key(new.body) is not null then perform coe_msg_tidy(new.to_name); end if; exception when others then null; end; return null; end $f$;
revoke all on function public.coe_msg_key(text), public.coe_msg_tidy(text), public.coe_msg_tidy_trg() from public, anon, authenticated;
-- ==== PART 2 · THE SWITCH. The functions above are live since 30 Dec 16:42; this part is NOT (approval not answered 30 Dec 16:43). Tested, rolled back: 134 open → 13. ====
insert into docs (key, scope, data, updated_at) select 'sys:backup:msgs3843', 'sys', jsonb_agg(jsonb_build_object('id', id, 'need', need, 'seen', seen, 'react', react)), now() from coe_msgs
  where need and ack is null and not coalesce(gone, false) and role = 'mgmt' and at > now() - interval '60 days' on conflict (key) do nothing;
drop trigger if exists zz_coe_msg_tidy on coe_msgs;
create trigger zz_coe_msg_tidy after update of ack on coe_msgs for each row when (new.ack is not null and old.ack is null and new.role = 'mgmt') execute function coe_msg_tidy_trg();
select cron.schedule('coe-msg-tidy', '2-59/5 0-15,23 * * *', 'select public.coe_msg_tidy()');
select public.coe_msg_tidy();
