-- 3852 (2 Jan 2027, Celine's red bar "1 save not finished (Julia · saveNote)"): a class note waited 8 s behind a background job, gave up inside the trigger and stayed 'new';
-- the app had already said Saved. Every minute this finishes such saves: an older save of the same class is closed when a newer one is in, anything else is saved again.
-- Only notes, homework and note tags (each keyed by its class, so saving twice cannot make two). Undo: select cron.unschedule('coe-saves-finish'); drop function coe_saves_finish();
create or replace function public.coe_saves_finish() returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare w writes; a jsonb; n bigint; nid bigint; st text; rs jsonb; e text; closed int := 0; again int := 0; failed int := 0; hw text;
begin
  for w in select * from writes where status = 'new' and fn in ('saveNote', 'markHomework', 'tNoteTag') and created_at < now() - interval '25 seconds' and created_at > now() - interval '3 days' and tries < 30
           order by id limit 20 for update skip locked loop
    a := coalesce(w.args->1, '{}'::jsonb); n := null; nid := null; e := null;
    if w.fn = 'markHomework' then
      select x.id into n from writes x where x.id > w.id and x.status = 'done' and lower(btrim(x.who)) = lower(btrim(w.who)) and x.created_at > w.created_at - interval '1 minute'
        and ((x.fn = 'markHomework' and x.args->1->>'id' = a->>'id') or (x.fn = 'saveNote' and x.args->1->>'eventId' = a->>'id')) and coalesce(x.args->1->>'day', x.args->1->>'date', '') = coalesce(a->>'day', '') order by x.id desc limit 1;
    else
      select x.id into n from writes x where x.id > w.id and x.fn = w.fn and x.status = 'done' and lower(btrim(x.who)) = lower(btrim(w.who)) and x.created_at > w.created_at - interval '1 minute'
        and upper(x.args->1->>'code') = upper(a->>'code') and coalesce(x.args->1->>'date', '') = coalesce(a->>'date', '') and coalesce(x.args->1->>'eventId', '') = coalesce(a->>'eventId', '') order by x.id desc limit 1;
    end if;
    if n is not null then
      update writes set status = 'done', done_at = now(), result = jsonb_build_object('ok', true, 'db', true, 'dup', n, 'msg', 'A newer save of the same class is in') where id = w.id;
      closed := closed + 1; continue;
    end if;
    begin
      if w.fn = 'saveNote' then   -- homework changed on its own after this note: keep that
        select x.args->1->>'text' into hw from writes x where x.id > w.id and x.fn = 'markHomework' and x.status = 'done' and lower(btrim(x.who)) = lower(btrim(w.who)) and x.args->1->>'id' = a->>'eventId' and coalesce(x.args->1->>'day', '') = coalesce(a->>'date', '') order by x.id desc limit 1;
        if found then w.args := jsonb_set(w.args, '{1,homework}', to_jsonb(coalesce(hw, ''))); end if;
      end if;
      insert into writes (rid, fn, args, who, mode, dev) values (w.rid || ':again' || w.tries, w.fn, w.args, w.who, w.mode, w.dev) returning id into nid;
      select status, result into st, rs from writes where id = nid;
      if st is distinct from 'done' then raise exception 'not finished (%)', st; end if;
    exception when others then e := sqlerrm; end;
    if e is null then update writes set status = 'done', done_at = now(), result = coalesce(rs, '{}'::jsonb) || jsonb_build_object('again', nid) where id = w.id; again := again + 1;
    else update writes set tries = w.tries + 1, error = left('Retry: ' || e, 300) where id = w.id; failed := failed + 1; end if;
  end loop;
  return jsonb_build_object('closed', closed, 'again', again, 'failed', failed);
end $f$;
revoke execute on function public.coe_saves_finish() from public, anon, authenticated;
select cron.schedule('coe-saves-finish', '* * * * *', $$select coe_saves_finish() where exists (select 1 from writes where status = 'new' and created_at < now() - interval '25 seconds')$$);
-- the hourly health check (coe-fix-guard, job 73) held the shared "last updated" line for 18 s at 17:13: no longer run 16:00–22:59 Manila. Back: select cron.alter_job(73, schedule := '13 * * * *');
select cron.alter_job(73, schedule := '13 0-7,15-23 * * *');
