-- LIVE since 27 Dec 2026 07:48 (migration feedback_turn_not_for_one_class_3829). Way back: docs key sys:backup:owed3829.
set local lock_timeout='3s';
do $t$ declare o text; d text; a text := 'select lower(split_part(trim(teacher), '' '', 1)) into lastw from coe_fb_reports'; begin
 o := pg_get_functiondef('public.coe_fbs_owed(text)'::regprocedure); if position('3829' in o) > 0 then return; end if;
 if (length(o)-length(replace(o,a,'')))/length(a) <> 1 then raise exception 'anchor'; end if;
 insert into docs(key, scope, data) values ('sys:backup:owed3829', 'sys', jsonb_build_object('def', o)) on conflict (key) do nothing;
 d := replace(o, a, $x$-- 3829 (Misty 27 Dec 07:47): a teacher who taught the student only once that month never takes the turn, when another taught more
        select array_agg(x) into many from unnest(ts) x where (select count(*) from classes k, jsonb_array_elements_text(k.teachers) tt where k.code = c and not k.cancelled and lower(trim(tt)) = x
          and coalesce(k.data->>'title', '') !~* '-(TC|SC)( X)?$' and to_char(k.starts_at at time zone 'Asia/Manila', 'YYYY-MM') = cm) > 1;
        ts := coalesce(many, ts); if array_length(ts, 1) = 1 then keep := ts; else
        $x$ || a);
 d := replace(d, 'keep := keep[1:1];', 'keep := keep[1:1]; end if;');
 d := replace(d, 'declare a jsonb := coe_fbs_owed_all(p_key);', 'declare many text[]; a jsonb := coe_fbs_owed_all(p_key);');
 execute d;
end $t$;
