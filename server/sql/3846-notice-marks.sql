-- 3846 (30 Dec 2026): coe_notice_facts also gives the lines put aside on Notices ('marks'): coe_desk_mark, keys ntc:… (saved and undone by coe-desk op mark / undo).
do $do$
declare s text; a text := 'select jsonb_build_object(''ok'', true,'; n int;
begin
  s := pg_get_functiondef('public.coe_notice_facts'::regproc);
  if position('ntc:' in s) > 0 then return; end if;
  n := (length(s) - length(replace(s, a, ''))) / length(a);
  if n <> 1 then raise exception 'anchor %', n; end if;
  s := replace(s, a, a || E'\n /* 3846: lines put aside on Notices (remind me later, not needed, solved): coe_desk_mark, key ntc:… */\n ''marks'', coalesce((select jsonb_object_agg(k, jsonb_build_object(''act'', act, ''sig'', sig, ''back'', back_at, ''by'', by_name, ''at'', at)) from coe_desk_mark where k like ''ntc:%'' and (back_at is null or back_at > now()) and at > now() - interval ''400 days''), ''{}''::jsonb),');
  execute s;
end $do$;
