-- 3660 (17 Dec 2026, Misty's red banner "1 save(s) waiting for Google since 16:26 · tell Claude"): Teacher Pam's class note was sent
-- twice 0.2 s apart with identical content (writes 38983 done, 38984 left 'new'). coe_notes_takeover only finishes a save whose own id
-- wrote the note row; the twin found the row already written by 38983 and was left "for Google", which no longer runs.
-- (a) the twin of a save finished in the last 2 minutes (same person, same function, same content) is finished as a duplicate;
-- (b) the warning says what is waiting in plain words, without Google. Applied 17 Dec 2026 17:2x with Misty's approval (migration p3660_twin_save_and_watch_words). Verified first on made-up saves in rolled-back transactions: old version left the twin 'new', new version marks it done as dup; a different class is unaffected.
-- Rollback: archive.fn_backup_3660 holds both old definitions.

create table if not exists archive.fn_backup_3660 as select p.proname, pg_get_functiondef(p.oid) def, now() at
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in ('coe_notes_takeover', 'coe_watch');

create or replace function public.coe_twin_3660(w writes) returns boolean language plpgsql security definer set search_path to 'public' as $$
declare t bigint;
begin
  select x.id into t from writes x where x.id < w.id and x.fn = w.fn and lower(trim(x.who)) = lower(trim(w.who)) and x.status = 'done'
    and x.args = w.args and x.created_at > w.created_at - interval '2 minutes' order by x.id desc limit 1;
  if t is null then return false; end if;
  update writes set status = 'done', done_at = now(), result = jsonb_build_object('ok', true, 'db', true, 'dup', t, 'msg', 'Same save sent twice; already saved')
    || coalesce((select x.result - 'msg' - 'dup' from writes x where x.id = t), '{}'::jsonb) where id = w.id and status = 'new';
  return true;
end $$;
revoke execute on function public.coe_twin_3660(writes) from public, anon, authenticated;

-- coe_notes_takeover: unchanged except the two "leave it to Google" exits, which now first finish a twin of a save already done
create or replace function public.coe_notes_takeover() returns trigger language plpgsql security definer set search_path to 'public' as $function$
#variable_conflict use_variable
-- 2066: the note / homework rows are written by writes_provisional (same ids Google used). This finishes the save in the database:
-- status done + the answer Google used to give, so Google never replays it. A "no homework" mark (empty text) gets its row here,
-- as Google did. If anything is missing, the save stays 'new' and Google finishes it as before.
-- 3660: a twin of a save finished in the last 2 minutes is finished as a duplicate instead of waiting.
declare a jsonb := coalesce(new.args->1, '{}'::jsonb); v_who text := trim(coalesce(new.who, '')); st text; v_code text; dy text; ev text; hw text;
  stamp text; tm text; ordv bigint; upd boolean; sk text; idn text;
begin
  if new.fn not in ('saveNote', 'markHomework') then return new; end if;
  if coalesce((select (data->>'notesGoogle')::boolean from docs where key = 'sys:live'), false) or not coe_logs_on() then return new; end if;
  select status into st from writes where id = new.id; if coalesce(st, '') <> 'new' then return new; end if;
  stamp := to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD"T"HH24:MI:SS'); tm := substr(stamp, 12, 5); ordv := (extract(epoch from now()) * 1000)::bigint;
  v_code := upper(trim(coalesce(a->>'code', '')));
  if v_who = '' or v_code !~ '^ST-\d{4}-\d{3}$' then
    update writes set status = 'error', done_at = now(), error = 'Student code missing. Please open the class again.', result = jsonb_build_object('ok', false, 'db', true, 'msg', 'Student code missing. Please open the class again.') where id = new.id and status = 'new';
    return new; end if;
  if new.fn = 'saveNote' then
    dy := case when coalesce(a->>'date', '') ~ '^\d{4}-\d{2}-\d{2}$' then a->>'date' else left(stamp, 10) end;
    ev := coalesce(a->>'eventId', ''); hw := coalesce(a->>'homework', '');
    idn := lower(coe_trim(v_who)) || '|' || v_code || '|' || dy || '|' || coe_trim(ev);
    if not exists (select 1 from log_rows where tab = 'S-NOTES' and id = idn and wid = new.id) then perform coe_twin_3660(new); return new; end if;   -- not written by this save: a twin is finished, anything else waits
    upd := exists (select 1 from writes w where w.fn = 'saveNote' and w.id < new.id and lower(w.who) = lower(v_who) and w.status = 'done'
      and upper(w.args->1->>'code') = v_code and w.args->1->>'date' = dy and coalesce(w.args->1->>'eventId', '') = ev and w.created_at > now() - interval '60 days');
    sk := case when jsonb_typeof(a->'skills') = 'array' then coalesce((select string_agg(x, ', ') from jsonb_array_elements_text(a->'skills') x), '') else '' end;
    update writes set status = 'done', done_at = now(), result = jsonb_build_object('ok', true, 'db', true,
        'hw', jsonb_build_object('text', hw, 'time', tm),
        'note', jsonb_build_object('at', tm, 'by', v_who, 'obs', coalesce(a->>'obs', ''), 'upd', upd, 'date', dy, 'next', coalesce(a->>'next', ''), 'ended', coalesce(a->>'ended', ''), 'skills', sk, 'eventId', ev, 'homework', hw))
      where id = new.id and status = 'new';
  else
    dy := case when coalesce(a->>'day', '') ~ '^\d{4}-\d{2}-\d{2}$' then a->>'day' else left(stamp, 10) end;
    ev := coalesce(a->>'id', ''); hw := coalesce(a->>'text', '');
    if ev = '' then return new; end if;
    if coe_trim(hw) = '' then   -- "no homework" mark: Google kept a row with empty text
      perform log_put('S-HOMEWORK', jsonb_build_array(jsonb_build_object('id', log_key('S-HOMEWORK', jsonb_build_array(stamp, dy || 'T00:00:00', v_who, v_code, '', '', ev)),
        'ord', ordv, 'data', coe_popend(jsonb_build_array(stamp, dy || 'T00:00:00', v_who, v_code, coe_cell(a->>'student'), '', ev)), 'src', 'app', 'wid', new.id)));
    end if;
    if not exists (select 1 from log_rows where tab = 'S-HOMEWORK' and wid = new.id) then perform coe_twin_3660(new); return new; end if;
    update writes set status = 'done', done_at = now(), result = jsonb_build_object('ok', true, 'db', true, 'hw', jsonb_build_object('text', hw, 'time', tm))
      where id = new.id and status = 'new';
  end if;
  return new;
exception when others then
  begin insert into coe_trigger_errors (fn, err, at) values ('coe_notes_takeover', sqlerrm, now()); exception when others then null; end;
  return new;
end $function$;

-- coe_watch: the waiting line names what is waiting and whose it is, in plain words
create or replace function public.coe_watch() returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare h int := extract(hour from now() at time zone 'Asia/Manila'); last_docs timestamptz; last_w timestamptz; waiting int; db_at timestamptz; res jsonb; probs jsonb := '[]'::jsonb; w1 record;
begin
  select max(updated_at) into last_docs from docs where key not like 'sys:%';
  select min(created_at), count(*) into last_w, waiting from writes where status = 'new';
  select synced_at into db_at from sheet_tabs where tab = 'DATABASE~';
  if h >= 7 and h < 23 and last_docs < now() - interval '20 minutes' then
    probs := probs || jsonb_build_object('what', 'Background copy has stopped', 'since', last_docs); end if;
  if last_w < now() - interval '10 minutes' then
    select fn, who into w1 from writes where status = 'new' order by created_at limit 1;
    probs := probs || jsonb_build_object('what', waiting || case when waiting = 1 then ' save not finished' else ' saves not finished' end
      || ' (' || coalesce(nullif(w1.who, ''), 'someone') || ' · ' || coalesce(w1.fn, '') || ')', 'since', last_w); end if;
  res := jsonb_build_object('ok', jsonb_array_length(probs) = 0, 'problems', probs, 'at', now());
  insert into docs (key, scope, data, updated_at) values ('sys:watch', 'mgmt', res, now())
  on conflict (key) do update set data = excluded.data, updated_at = now();
  return res;
end $function$;
