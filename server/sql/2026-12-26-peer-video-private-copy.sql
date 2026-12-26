-- 26 Dec 2026 (Misty 13:12): the video of a peer review opens from a private copy, never from Google Drive. Function: server/coe-peervid
insert into storage.buckets (id, name, public, file_size_limit) values ('peer-video', 'peer-video', false, 524288000) on conflict (id) do nothing;
create or replace function public.coe_peer_video_copy() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  begin
    perform net.http_post(url := 'https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-peervid', body := '{"op":"copy"}'::jsonb,
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-coe-srv', (select k from coe_srv_key limit 1)), timeout_milliseconds := 150000);
  exception when others then raise warning 'peer video: %', sqlerrm; end;
  return null;
end $f$;
revoke all on function public.coe_peer_video_copy() from public, anon, authenticated;
drop trigger if exists zz_peer_video on public.coe_peer;
create trigger zz_peer_video after insert on public.coe_peer for each statement execute function public.coe_peer_video_copy();
