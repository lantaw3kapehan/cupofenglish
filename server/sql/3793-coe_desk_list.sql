CREATE OR REPLACE FUNCTION public.coe_desk_list()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
/* 3762 (Misty 23 Dec 2026 "fix the root"): THE one list for Overview and To Do, President and Operations.
   One line per student or matter. Reads records only. Marks (taps) are applied at the end. A renewal reminder comes back after 7 days (her decision, 13:52). */
declare
  t date := (now() at time zone 'Asia/Manila')::date; rows jsonb; sec text := ''; head boolean := false; r jsonb; c0 text; rx record; q jsonb := '[]'; it jsonb; x jsonb;
  ren jsonb; tfu jsonb; ign jsonb; risk jsonb := '{}'; held jsonb := '{}'; done jsonb := '{}'; ck jsonb; pd jsonb; e jsonb; eok jsonb; n int; s text;
  st text; sd date; lft numeric; ed date; lv text; g text; col text; act text; why text[]; dt jsonb; d int; l int; k text; nx record; tl text; fk text; back date; out jsonb; hall jsonb; hs jsonb;
begin
  select data->'rows' into rows from docs where key = 'sys:todaydb';
  ren := coe_renewals_map(); select coalesce(data->'items', '{}') into hall from docs where key = 'sys:trial_next'; hall := coalesce(hall, '{}');
  select coalesce(data, '{}') into tfu from docs where key = 'mgmt:mgmtTrialFus|[]'; tfu := coalesce(tfu, '{}');
  select coalesce(data, '{}') into ign from docs where key = 'mgmt:mgmtFixIgnored|[]'; ign := coalesce(ign, '{}');
  ck := coe_ops_check(); perform set_config('coe.ck3762', ck::text, true);
  for it in select * from jsonb_array_elements(coalesce(ck->'items', '[]')) loop
    if it->>'kind' = 'risk' then risk := risk || jsonb_build_object(upper(it->>'code'), it); end if; end loop;
  for it in select * from jsonb_array_elements(coalesce(coe_held_list(7)->'rows', '[]')) loop held := held || jsonb_build_object(upper(it->>'code'), it); end loop;

  -- the sections worked out by the database every 3 minutes (sys:todaydb)
  for r in select value from jsonb_array_elements(coalesce(rows, '[]')) loop
    c0 := coalesce(r->>0, '');
    if c0 ~* '^(RENEWALS DUE|For reference|FOLLOW-UP|REPORTS NOT SENT|DATA TO FIX|TRIALS & ENROLMENT|MONTHLY TREND|BY TEACHER|PLANS CHOSEN)' and coalesce(r->>1, '') = '' then
      sec := case when c0 ~* '^RENEWALS' then 'ren' when c0 ~* '^FOLLOW' then 'fol' when c0 ~* '^REPORTS' then 'rep' when c0 ~* '^DATA' then 'fix' else '' end; head := true; continue; end if;
    if head then head := false; continue; end if;
    if sec = '' or coalesce(r->>1, '') = '' then continue; end if;

    if sec = 'ren' then
      s := upper(r->>1); if s !~ '^ST-' or done ? s then continue; end if;
      st := coalesce(ren->>s, ''); lft := case when r->>3 ~ '^-?[0-9.]+$' then (r->>3)::numeric else 0 end;
      ed := case when r->>5 ~ '^\d{4}-\d{2}-\d{2}' then left(r->>5, 10)::date end;
      begin sd := to_date(substring(st from '· ([A-Z][a-z]{2} [0-9]{1,2}, [0-9]{4})'), 'Mon DD, YYYY'); exception when others then sd := null; end;
      if st ~* '^not renewing' then continue; end if;
      if st ~* '^renewed' and sd > t - 30 then continue; end if;
      back := case when st ~ '^Paused until \d{4}-\d{2}-\d{2}' then substring(st from 'until (\d{4}-\d{2}-\d{2})')::date end;
      if st ~* '^paused' and (back is null or back > t) then continue; end if;
      lv := case when lft <= 1 or ed <= t + 7 then 'now' when lft <= 3 or ed <= t + 21 then 'soon' else 'later' end;
      why := '{}'; act := 'remind'; col := case lv when 'now' then 'red' when 'soon' then 'amber' else 'grey' end; back := null;
      if st ~* '^paused' then g := 'Today'; why := why || 'The break has ended.'::text; act := 'break_over'; col := 'amber';
      elsif st ~* '^renewing' then g := 'Waiting'; why := why || ('The parent said yes' || coalesce(' on ' || to_char(sd, 'FMDD Mon'), '') || '. Waiting for the payment.')::text; act := 'paid'; col := 'green';
      elsif st ~* '^reminder' and sd is not null then
        if t - sd >= 7 then g := 'Today'; why := why || ('Reminded ' || (t - sd) || ' days ago, no reply.')::text; act := 'remind_again';
        else g := 'Waiting'; back := sd + 7; why := why || ('Reminded on ' || to_char(sd, 'FMDD Mon') || '. Comes back on ' || to_char(back, 'FMDD Mon') || ' if there is no reply.')::text; col := 'grey'; end if;
      elsif lv = 'now' then g := 'Today'; why := why || 'No reminder sent yet.'::text;
      elsif lv = 'soon' then g := 'This Week'; why := why || 'No reminder sent yet.'::text;
      else g := 'Waiting'; why := why || 'Coming up. No reminder needed yet.'::text; end if;
      if risk ? s then why := why || (coalesce((select string_agg(upper(left(w, 1)) || substr(w, 2) || '.', ' ') from unnest(string_to_array(regexp_replace(regexp_replace(risk->s->>'text', '^At risk · .*?\)\s*·\s*', ''), '\.?\s*Message the parent in WeChat this week\.$', ''), ' · ')) w where w !~* '^renewal reminder'), ''))::text; end if;
      if held ? s then why := why || (jsonb_array_length(held->s->'slots') || case when jsonb_array_length(held->s->'slots') = 1 then ' class is' else ' classes are' end || ' on hold.')::text; if g <> 'Waiting' or act = 'paid' then g := 'Today'; end if; end if;
      dt := jsonb_build_array(jsonb_build_array('Teacher', coe_desk_t(r->>2)), jsonb_build_array('Last lesson', case when lft <= 0 then 'Finished' when ed is null then 'Not known' else 'About ' || to_char(ed, 'FMDD Mon YYYY') end),
        jsonb_build_array('Valid until', case when r->>6 ~ '^\d{4}-\d{2}-\d{2}' then to_char(left(r->>6, 10)::date, 'FMDD Mon YYYY') || case when left(r->>6, 10)::date < t then ', ended' else '' end else 'No date' end),
        jsonb_build_array('Renewal', case when st = '' then 'No status yet' else regexp_replace(st, ' · ', ', ', 'g') end),
        jsonb_build_array('Progress check', coalesce(nullif(regexp_replace(regexp_replace(r->>7, '^[✓!]\s*', ''), '\s*·\s*', ', ', 'g'), ''), 'None')));
      if held ? s then dt := dt || jsonb_build_array(jsonb_build_array('On hold', (select string_agg(to_char((y->>'start')::timestamp, 'Dy FMDD Mon HH24:MI') || case when (y->>'taken')::boolean then ' (time now taken)' else '' end, ', ') from jsonb_array_elements(held->s->'slots') y))); end if;
      q := q || jsonb_build_object('k', 'stu:' || s, 'kind', 'renewal', 'act', act, 'w', 'Celine', 'g', g, 'c', col, 'b', regexp_replace(to_char(greatest(lft, 0), 'FM990.0'), '\.0$', ''), 'bs', 'left',
        't', btrim(r->>0), 'u', btrim(regexp_replace(array_to_string(array_remove(why, ''), ' '), '\s+', ' ', 'g')), 'code', s, 'd', dt, 'x', jsonb_build_object('rem', r->>8, 'teacher', r->>2, 'pc', r->>7, 'held', held ? s, 'risk', risk ? s, 'dl', r->>6),
        'o', case g when 'Today' then 100 when 'This Week' then 300 else 500 end + lft * 5 + case when act = 'paid' then -40 else 0 end);
      done := done || jsonb_build_object(s, 1);

    elsif sec = 'fol' then
      fk := left(r->>0, 10) || '|' || lower(split_part(btrim(r->>1), ' ', 1)); e := tfu->fk;
      if r->>8 ~ 'Follow-up: ' then e := jsonb_build_object('st', r->>7, 'at', (select m[1] from regexp_matches(r->>8, 'Follow-up: [^·]*?(\d{4}-\d{2}-\d{2} \d{2}:\d{2})', 'g') with ordinality z(m, o) order by o desc limit 1), 'note', substring(r->>8 from '.*Follow-up: [^(·]*\(([^)]*)\)')); end if;
      select jsonb_build_object('st', w.args->>2, 'at', to_char(w.created_at at time zone 'Asia/Manila', 'YYYY-MM-DD HH24:MI'), 'note', w.args->>3) into x from writes w where w.fn = 'mgmtTrialFu' and coalesce(w.status, '') not in ('error', 'test') and lower(btrim(w.args->>1)) = fk order by w.id desc limit 1;
      if x is not null and (e is null or coalesce(e->>'at', '') <= x->>'at') then e := x; end if; x := null;
      st := coalesce(e->>'st', '');
      if st ~ '^(Enrolling|Not enrolling|Not now)' or coalesce(r->>7, '') ~ '^Not now' then continue; end if;
      if exists (select 1 from coe_packages p where p.removed_at is null and coalesce(p.active, true) and upper(p.code) = upper(r->>2) and coalesce(p.enrolled, 0) > 0 and p.buy >= left(r->>0, 10)::date and (coalesce(r->>4, '') !~* 'IELTS' or coalesce(p.course, '') ~* 'IELTS')) then continue; end if;
      if done ? ('f:' || fk) then continue; end if; done := done || jsonb_build_object('f:' || fk, 1);
      d := t - left(r->>0, 10)::date; l := -1;
      if st ~ '^(Following up|Thinking it over|Unreachable)' and e->>'at' ~ '^\d{4}-\d{2}-\d{2}' then l := d - (t - left(e->>'at', 10)::date); end if;
      select tr.id, tr.label, tr.sent into nx from coe_trials tr where tr.removed_at is null and tr.trial_date::text = left(r->>0, 10) and (upper(coalesce(tr.student_code, '')) = upper(r->>2) or lower(btrim(tr.student)) = lower(btrim(r->>1))) order by (coalesce(tr.sent::text, '') <> '') desc limit 1;
      hs := coalesce(hall->('r:' || coalesce(nx.label, '')), hall->('w:' || fk));
      if coalesce(nx.sent::text, '') in ('', 'false') and coalesce(r->>8, '') !~* 'report sent' then k := 'report'; n := 0;
      elsif coalesce(hs->>'what', '') || coalesce(hs->>'due', '') <> '' then k := 'open'; n := coalesce(nullif(hs->>'due', '')::date, t) - left(r->>0, 10)::date;
      else select z.dd, z.kk into n, k from (values (3, 'd3'), (7, 'd7'), (14, 'd14'), (21, 'close')) z(dd, kk) where z.dd <= d and z.dd > l order by z.dd desc limit 1;
        if k is null or not found then select z.dd, z.kk into n, k from (values (3, 'd3'), (7, 'd7'), (14, 'd14'), (21, 'close')) z(dd, kk) where z.dd > greatest(l, d) order by z.dd limit 1; if not found then k := null; continue; end if; end if; end if;
      back := left(r->>0, 10)::date + n;
      g := case when k = 'report' or back <= t then 'Today' else 'Waiting' end;
      q := q || jsonb_build_object('k', 'trial:' || fk, 'kind', 'trial', 'act', k, 'w', 'Celine', 'g', g, 'c', case when g = 'Today' then 'amber' else 'grey' end, 'b', d, 'bs', case when d = 1 then 'day' else 'days' end,
        't', btrim(r->>1), 'u', case k when 'open' then 'Trial: ' || lower(left(coalesce(nullif(hs->>'what', ''), 'next step'), 1)) || substr(coalesce(nullif(hs->>'what', ''), 'next step'), 2) when 'report' then 'Send the trial report first.' when 'd3' then 'Trial: first check-in' when 'd7' then 'Trial: send open class times' when 'd14' then 'Trial: last friendly note' else 'Trial: no reply after 3 messages. Close it?' end || case when k in ('report', 'close') then '' when g = 'Today' then '.' else ' on ' || to_char(back, 'FMDD Mon') || '.' end,
        'code', r->>2, 'd', jsonb_build_array(jsonb_build_array('Trial', to_char(left(r->>0, 10)::date, 'FMDD Mon YYYY')), jsonb_build_array('Teacher', coe_desk_t(r->>3)), jsonb_build_array('Level', coalesce(nullif(r->>4, ''), 'Not set')), jsonb_build_array('Follow-up', case when st = '' then 'Not started' else st || coalesce(', ' || to_char(left(e->>'at', 10)::date, 'FMDD Mon'), '') || coalesce(', ' || nullif(e->>'note', ''), '') end)),
        'x', jsonb_build_object('date', left(r->>0, 10), 'name', r->>1, 't', r->>3, 'cefr', r->>4, 'sug', r->>6, 'fk', fk, 'label', nx.label) || case when k = 'open' then jsonb_build_object('go', 'trials', 'find', btrim(r->>1), 'step', hs) else '{}'::jsonb end, 'o', case when g = 'Today' then 160 else 520 end - d);

    elsif sec = 'rep' then
      select tr.sent, tr.label into nx from coe_trials tr where tr.removed_at is null and tr.trial_date::text = left(r->>0, 10) and (upper(coalesce(tr.student_code, '')) = upper(r->>2) or lower(btrim(tr.student)) = lower(btrim(r->>1))) order by (coalesce(tr.sent::text, '') <> '') desc limit 1;
      if coalesce(nx.sent::text, '') not in ('', 'false') then continue; end if;
      if c0 ~* '(are )?saved|all recent' or c0 !~ '^\d{4}-' or q @> jsonb_build_array(jsonb_build_object('k', 'trial:' || left(r->>0, 10) || '|' || lower(split_part(btrim(r->>1), ' ', 1)), 'act', 'report')) then continue; end if;
      d := t - left(r->>0, 10)::date;
      q := q || jsonb_build_object('k', 'rep:' || left(r->>0, 10) || '|' || lower(btrim(r->>1)), 'kind', 'trial_report', 'act', 'report', 'w', 'Celine', 'g', 'Today', 'c', 'amber', 'b', d, 'bs', case when d = 1 then 'day' else 'days' end, 't', btrim(r->>1), 'u', 'The trial report has not been sent to the parent.', 'code', r->>2,
        'd', jsonb_build_array(jsonb_build_array('Trial', to_char(left(r->>0, 10)::date, 'FMDD Mon YYYY')), jsonb_build_array('Teacher', coe_desk_t(r->>3)), jsonb_build_array('Level', coalesce(nullif(r->>4, ''), 'Not set'))), 'x', jsonb_build_object('label', nx.label), 'o', 140);

    elsif sec = 'fix' then
      fk := left(r->>0, 10) || '|' || lower(split_part(btrim(r->>1), ' ', 1)); if ign ? (left(r->>0, 10) || '|' || lower(btrim(r->>1))) or ign ? fk or ign ? ('done:' || fk) or coalesce(r->>3, '') ~* '^IELTS assessment$' or c0 !~ '^\d{4}-' then continue; end if;
      q := q || jsonb_build_object('k', 'fix:' || fk, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', 'Fix', 'bs', '', 't', btrim(r->>1), 'u', 'Trial record: ' || (r->>3), 'd', jsonb_build_array(jsonb_build_array('Trial', to_char(left(r->>0, 10)::date, 'FMDD Mon YYYY')), jsonb_build_array('Teacher', coe_desk_t(r->>2)), jsonb_build_array('To fix', r->>3)), 'x', jsonb_build_object('list', 'td-fix'), 'o', 340);
    end if;
  end loop;

  -- students at risk, or with classes on hold, who are not in the renewals above
  -- 3793: also when the renewal line of this student is only waiting (Nico, 24 Dec): the message to the parent is its own line
  for s, it in select key, value from jsonb_each(risk) loop if done ? s and not exists (select 1 from jsonb_array_elements(q) z where z->>'k' = 'stu:' || s and z->>'g' = 'Waiting') then continue; end if;
    q := q || jsonb_build_object('k', case when done ? s then 'care:' else 'stu:' end || s, 'kind', 'risk', 'act', 'message', 'w', 'Celine', 'g', 'This Week', 'c', 'amber', 'b', 'Care', 'bs', '', 't', coalesce(substring(it->>'text' from '^At risk · (.+?) \(ST-'), s), 'code', s,
      'u', (select btrim(string_agg(upper(left(btrim(w), 1)) || substr(btrim(w), 2) || '.', ' ')) from unnest(string_to_array(regexp_replace(regexp_replace(it->>'text', '^At risk · .*?\)\s*·\s*', ''), '\.?\s*Message the parent in WeChat this week\.$', ''), ' · ')) w),
      'd', jsonb_build_array(jsonb_build_array('Teacher', coe_desk_t(it->>'teacher')), jsonb_build_array('What to do', 'Send the parent a friendly WeChat message')), 'x', jsonb_build_object('ref', it->>'ref', 'text', it->>'text', 'held', held ? s), 'o', 320); done := done || jsonb_build_object(s, 1); end loop;
  for s, it in select key, value from jsonb_each(held) loop if done ? s or coalesce(ren->>s, '') ~* '^(not renewing|paused)' then continue; end if;
    q := q || jsonb_build_object('k', 'stu:' || s, 'kind', 'held', 'act', 'held', 'w', 'Celine', 'g', 'Today', 'c', 'red', 'b', jsonb_array_length(it->'slots'), 'bs', 'held', 't', it->>'student', 'code', s, 'u', case when coalesce((it->>'avail')::numeric, 0) > 1 then regexp_replace(to_char((it->>'avail')::numeric, 'FM990.0'), '\.0$', '') || ' lessons left, but a class is not on the schedule.' else 'Classes are on hold because the package ran low.' end,
      'd', jsonb_build_array(jsonb_build_array('Teacher', coe_desk_t(it->>'teacher')), jsonb_build_array('Lessons left', regexp_replace(to_char((it->>'avail')::numeric, 'FM990.0'), '\.0$', '')), jsonb_build_array('On hold', (select string_agg(to_char((y->>'start')::timestamp, 'Dy FMDD Mon HH24:MI') || case when (y->>'taken')::boolean then ' (time now taken)' else '' end, ', ') from jsonb_array_elements(it->'slots') y))), 'x', '{}'::jsonb, 'o', 110); end loop;

  -- the daily check: Meeting IDs (one line per class and student), breaks, other checks
  for it in select * from jsonb_array_elements(coalesce(ck->'items', '[]')) loop
    if it->>'kind' = 'meet' then
      for x in select * from jsonb_array_elements(it->'list') loop
        q := q || jsonb_build_object('k', 'meet:' || (x->>'code') || ':' || (x->>'d'), 'kind', 'meet', 'act', 'meet', 'w', 'Celine', 'g', case when (x->>'d')::date <= t + 2 then 'Today' else 'This Week' end, 'c', 'blue', 'b', 'ID', 'bs', '', 't', x->>'s', 'code', x->>'code',
          'u', to_char((x->>'d')::date, 'FMDay') || '''s class has no Meeting ID.', 'd', jsonb_build_array(jsonb_build_array('Class', to_char((x->>'d')::date, 'Dy FMDD Mon')), jsonb_build_array('Teacher', coe_desk_t(x->>'t'))), 'x', jsonb_build_object('teacher', x->>'t', 'day', x->>'d', 'n', x->'n'), 'o', case when (x->>'d')::date <= t + 2 then 120 else 330 end); end loop;
    elsif it->>'kind' = 'riskp' then
      q := q || jsonb_build_object('k', it->>'ref', 'kind', 'break', 'act', 'break', 'w', 'Celine', 'g', 'Waiting', 'c', 'grey', 'b', 'Break', 'bs', '', 't', coalesce(substring(it->>'text' from '^On a break · (.+?) \(ST-'), it->>'code'), 'code', it->>'code',
        'u', case when it->>'until' >= '9000' then 'On a break until further notice.' else 'On a break until ' || to_char((it->>'until')::date, 'FMDD Mon YYYY') || '.' end, 'd', jsonb_build_array(jsonb_build_array('Saved by', coalesce(substring(it->>'text' from 'saved by ([^)]+)\)'), ''))), 'x', jsonb_build_object('ref', it->>'ref'), 'o', 560);
    elsif it->>'kind' in ('risk', 'tfu') or (it->>'kind' = 'renew' and done ? upper(coalesce(substring(it->>'text' from 'ST-\d{4}-\d{3}'), '-'))) then null;
    elsif it->>'kind' in ('wifi', 'wifi5', 'shot', 'vidapp') then   -- 3793 (Misty 24 Dec 18:38): these need a decision with their own buttons (Unlock, open a case), "It Is Correct" never closed them
      q := q || jsonb_build_object('k', 'fix:' || (it->>'ref') || case when it->>'kind' = 'wifi' then ':' || coalesce((select to_char(w.flagged_at at time zone 'Asia/Manila', 'HH24MI') from coe_wifi w where w.id = (it->>'id')::bigint), '') else '' end,
        'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', case when it->>'kind' = 'wifi' then 'red' else 'amber' end, 'b', case it->>'kind' when 'wifi' then 'Lock' when 'vidapp' then 'Video' else 'Wi-Fi' end, 'bs', '', 't', 'Teacher ' || coalesce(it->>'teacher', ''),
        'u', case it->>'kind' when 'wifi' then case it->>'status' when 'recheck' then 'Cannot tap I''m in. A new picture was sent: check it and unlock.' when 'asked' then 'Cannot tap I''m in. Asks to teach without the LAN cable today: decide.' else 'Cannot tap I''m in: Wi-Fi seen in the time-in picture. Check and unlock.' end
          when 'wifi5' then 'The 5 days to explain the Wi-Fi case are up. Write the decision.' when 'shot' then 'Wi-Fi seen in the time-in picture. Look and decide.' else 'Says the app stopped the class video upload. Check the late case.' end,
        'd', jsonb_build_array(jsonb_build_array('What happened', regexp_replace(regexp_replace(regexp_replace(it->>'text', '^[^·]+· ', ''), ' · ', ', ', 'g'), '\.,', '.', 'g'))),
        'x', jsonb_build_object('go', 'mtoday', 'list', 'td-fix', 'fix', it->>'kind', 'id', it->'id', 'ref', it->>'ref', 'teacher', it->>'teacher', 'status', it->>'status', 'proof', it->>'proof', 'img', it->>'img'), 'o', case when it->>'kind' = 'wifi' then 5 else 100 end);
    elsif it->>'kind' = 'tagain' and (select substring(z.data->>44 from '.*Follow-up: Not now \(([^)]*)\)') from coe_trdata_rows() z where left(z.data->>2, 10) = substring(it->>'ref' from '\d{4}-\d{2}-\d{2}') and lower(btrim(z.data->>5)) = lower(btrim(it->>'student')) limit 1) ~* 'new year' and (extract(month from t) = 12 or t < date_trunc('year', t)::date + 4) then null;   -- 3793b: the family said "after New Year" (Anya, 24 Dec): the line comes on 5 January
    elsif it->>'kind' = 'tagain' then   -- 3793: a trial that said "Not now" a month ago: one friendly message
      q := q || jsonb_build_object('k', it->>'ref', 'kind', 'again', 'act', 'again', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', 'Again', 'bs', '', 't', it->>'student', 'u', 'Said "Not now" to classes a month ago. ' || coalesce((select 'They said: ' || substring(z.data->>44 from '.*Follow-up: Not now \(([^)]*)\)') from coe_trdata_rows() z where left(z.data->>2, 10) = substring(it->>'ref' from '\d{4}-\d{2}-\d{2}') and lower(btrim(z.data->>5)) = lower(btrim(it->>'student')) limit 1), 'Send one friendly message.'),
        'd', jsonb_build_array(jsonb_build_array('Trial', to_char(substring(it->>'ref' from '\d{4}-\d{2}-\d{2}')::date, 'FMDD Mon YYYY')), jsonb_build_array('Teacher', coe_desk_t(it->>'teacher'))), 'x', jsonb_build_object('go', 'trials', 'find', it->>'student', 'ref', it->>'ref', 'teacher', it->>'teacher'), 'o', 325);
    elsif it->>'kind' = 'rebook' then
      q := q || jsonb_build_object('k', it->>'ref', 'kind', 'rebook', 'act', 'rebook', 'w', 'Celine', 'g', case when it->>'ref' ~ ':none$' or substring(it->>'ref' from '(\d{4}-\d{2}-\d{2})$')::date <= t + 2 then 'Today' else 'This Week' end, 'c', 'blue', 'b', 'Book', 'bs', '', 't', coalesce(substring(it->>'text' from '· (.+?) \(ST-'), it->>'code'), 'code', it->>'code', 'u', 'Renewed, but the next classes are not booked yet.',
        'd', jsonb_build_array(jsonb_build_array('What happened', regexp_replace(regexp_replace(it->>'text', '^.*?\)\s*·\s*', ''), '\. Open the student.*$', '.'))), 'x', jsonb_build_object('go', 'astudents', 'ref', it->>'ref'), 'o', 330);
    elsif it->>'kind' = 'bills' then
      q := q || jsonb_build_object('k', it->>'ref', 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', 'amber', 'b', '₱', 'bs', '', 't', it->>'teacher', 'u', 'Monthly bills are not entered yet, so the pay is on hold.',
        'd', jsonb_build_array(jsonb_build_array('What to do', regexp_replace(it->>'text', ' · ', ': ', 'g'))), 'x', jsonb_build_object('go', 'actions', 'ref', it->>'ref', 'teacher', it->>'teacher'), 'o', 105);
    else q := q || jsonb_build_object('k', it->>'ref', 'kind', 'check', 'act', 'check', 'w', 'Celine', 'g', case when it->>'kind' ~ '^class-' and (substring(it->>'ref' from '\d{4}-\d{2}-\d{2} .*$')::timestamptz at time zone 'Asia/Manila')::date <= t + 2 then 'Today' else 'This Week' end, 'c', 'blue', 'b', 'Fix', 'bs', '', 't', split_part(it->>'text', ' · ', 1), 'code', it->>'code', 'u', regexp_replace(regexp_replace(regexp_replace(it->>'text', '^[^·]+· ', ''), ' · ', ', ', 'g'), '\.,', '.', 'g'), 'd', '[]'::jsonb, 'x', jsonb_build_object('ref', it->>'ref', 'go', it->>'go', 'key', it->>'key', 'day', case when it->>'kind' ~ '^class-' then (substring(it->>'ref' from '\d{4}-\d{2}-\d{2} .*$')::timestamptz at time zone 'Asia/Manila')::date end), 'o', 335); end if;
  end loop;

  -- package numbers (hourly check)
  select coalesce(data->'items', '[]') into e from docs where key = 'mgmt:enginecheck'; select coalesce(data->'ok', '{}') into eok from docs where key = 'sys:engineok';
  for it in select * from jsonb_array_elements(coalesce(e, '[]')) loop
    if eok ? (it->>'k') and (coalesce(eok->(it->>'k')->>'until', '') = '' or (eok->(it->>'k')->>'until')::timestamptz > now()) then continue; end if;
    q := q || jsonb_build_object('k', 'eng:' || (it->>'k'), 'kind', 'engine', 'act', it->>'kind', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', case when it->>'kind' = 'compensation_missing' then '+' || coalesce(it->'x'->>'units', '?') when it->>'kind' = 'referral_missing' then '+' || coalesce(it->'x'->>'add', '?') when it->>'kind' ~ 'pay' then '₱' else 'Check' end, 'bs', case when it->>'kind' ~ '^(compensation|referral)_missing$' then 'due' else '' end, 't', coalesce(nullif(it->>'name', ''), it->>'code'), 'code', it->>'code',
      'u', it->>'why', 'd', jsonb_build_array(jsonb_build_array('Teacher', coalesce(coe_desk_t(it->>'teacher'), '')), jsonb_build_array('What happened', it->>'why')), 'x', it, 'o', 345); end loop;

  -- teachers: not timed in, trial report not written, waiting for an answer, pictures to look at
  for it in select value from jsonb_array_elements(coe_ops_queue()) where value->>'ref' ~ '^(tin|trep|tw|pic):' loop
    q := q || jsonb_build_object('k', it->>'ref', 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', case when (it->>'tier')::int = 1 then 'red' when (it->>'tier')::int = 2 then 'amber' else 'blue' end, 'b', case split_part(it->>'ref', ':', 1) when 'tin' then 'In' when 'trep' then 'Trial' when 'tw' then 'Reply' else 'Look' end, 'bs', '',
      't', case split_part(it->>'ref', ':', 1) when 'tin' then regexp_replace(it->>'title', '^.* · ', '') when 'trep' then regexp_replace(it->>'title', '^.* · ', '') when 'tw' then 'Teacher ' || (it->>'who') else regexp_replace(it->>'title', ' · ', ': ', 'g') end, 'u', case split_part(it->>'ref', ':', 1) when 'tin' then 'Not timed in. ' || regexp_replace(regexp_replace(it->>'sub', ' · message or call.*$', ''), ' · ', ', ', 'g') || '.' when 'trep' then 'The trial report is not written. ' || regexp_replace(it->>'sub', ' · ', ', ', 'g') || '.' when 'tw' then 'Waiting for an answer: ' || regexp_replace(it->>'sub', ' · ', ', ', 'g') else regexp_replace(it->>'sub', ' · ', ', ', 'g') end, 'd', '[]'::jsonb, 'x', jsonb_build_object('go', it->>'go', 'list', case when it->>'ref' ~ '^pic' then 'sr2320' end, 'find', case split_part(it->>'ref', ':', 1) when 'trep' then regexp_replace(it->>'title', '^.* · ', '') when 'tw' then it->>'who' end) || case split_part(it->>'ref', ':', 1) when 'tw' then jsonb_build_object('teacher', it->>'who', 'th', (select coalesce(nullif(m.parent, ''), m.id) from coe_msgs m where m.id = substr(it->>'ref', 4))) when 'tin' then jsonb_build_object('stu', substring(it->>'sub' from '^(?:Trial|Class) with (.+?) at \d\d:\d\d'), 'at', substring(it->>'sub' from ' at (\d\d:\d\d)')) else '{}'::jsonb end, 'o', (it->>'tier')::int * 10); end loop;

  -- cancelled classes with no "who asked" (one line)
  e := coe_cls_by_missing(); n := jsonb_array_length(e);
  if n > 0 then q := q || jsonb_build_object('k', 'who:' || md5(e::text), 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', n, 'bs', case when n = 1 then 'class' else 'classes' end, 't', 'Who Asked to Cancel?', 'u', (select string_agg(y->>'student', ', ') from (select y from jsonb_array_elements(e) y limit 6) z(y)), 'd', '[]'::jsonb, 'x', jsonb_build_object('list', 'wa2609'), 'o', 350); end if;

  -- class visits today (5 a day)
  select count(distinct lower(btrim(v.data->>5))) into n from coe_visit_rows() v where left(coalesce(v.data->>1, ''), 10) = t::text and btrim(coalesce(v.data->>5, '')) <> '';
  if n < 5 then select value into it from jsonb_array_elements(coe_visit_coverage()->'list') limit 1; if it is not null then
    q := q || jsonb_build_object('k', 'visits:' || t, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', 'blue', 'b', n || '/5', 'bs', '', 't', 'Class Visits', 'u', 'Next: ' || coe_desk_t(it->>'teacher') || coalesce(' at ' || to_char((it->'next'->>'start')::timestamptz at time zone 'Asia/Manila', 'HH24:MI') || ' with ' || (it->'next'->>'student'), '') || '.',
      'd', jsonb_build_array(jsonb_build_array('Today', n || ' of 5 visits'), jsonb_build_array('Next', coe_desk_t(it->>'teacher')), jsonb_build_array('Last visit', coalesce((it->>'days') || ' days ago', 'No visit yet'))), 'x', jsonb_build_object('go', 'monitor', 'teacher', it->>'teacher', 'stu', it->'next'->>'student', 's', (extract(epoch from (it->'next'->>'start')::timestamptz) * 1000)::bigint, 'e', (extract(epoch from (it->'next'->>'end')::timestamptz) * 1000)::bigint, 'cls', (select c.id from classes c where c.day = t and not c.cancelled and c.id !~~ 'pend-%' and lower(btrim(c.teachers->>0)) = lower(btrim(it->>'teacher')) and c.starts_at = (it->'next'->>'start')::timestamptz limit 1)), 'o', 190); end if; end if;

  -- validity ended with lessons left, no review yet (one line per package)
  for rx in select distinct on (p.code, c.deadline) p.code, btrim(p.name) nm, c.deadline dl, c.avail, p.teacher from coe_pkg_calc c join coe_packages p on p.id = c.id
      where p.removed_at is null and coalesce(p.active, true) and p.code ~ '^ST-' and c.deadline is not null and c.deadline < t and c.avail > 0
        and not exists (select 1 from coe_validity_review v where upper(v.code) = upper(p.code) and v.dl = c.deadline) order by p.code, c.deadline loop
    q := q || jsonb_build_object('k', 'val:' || rx.code || '@' || rx.dl, 'kind', 'validity', 'act', 'validity', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', regexp_replace(to_char(rx.avail, 'FM990.0'), '\.0$', ''), 'bs', 'left', 't', rx.nm, 'code', rx.code, 'u', 'The package''s validity ended on ' || to_char(rx.dl, 'FMDD Mon YYYY') || '.',
      'd', jsonb_build_array(jsonb_build_array('Teacher', coe_desk_t(rx.teacher)), jsonb_build_array('Ended', to_char(rx.dl, 'FMDD Mon YYYY'))), 'x', jsonb_build_object('dl', rx.dl), 'o', 355); end loop;

  -- notes for the teacher: still true? · asked by a teacher
  select count(*) into n from (select id from coe_tnotes where removed_at is null and check_on <= t union all select id from coe_tnote_sugg where status = 'new' or status is null) z;
  if n > 0 then q := q || jsonb_build_object('k', 'tnotes:' || t || ':' || n, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'This Week', 'c', 'blue', 'b', n, 'bs', case when n = 1 then 'note' else 'notes' end, 't', 'Notes for Teachers', 'u', 'Check whether they are still true.', 'd', '[]'::jsonb, 'x', jsonb_build_object('list', 'tn3562'), 'o', 360); end if;

  -- 3794: interviews of applicants: the report is here (decide), or it is still missing 3 hours after the interview
  for rx in select i.* from coe_interviews i where i.status = 'done' and i.decision is null or i.status = 'scheduled' and i.starts_at + make_interval(mins => i.mins) < now() - interval '3 hours' order by i.starts_at loop
    q := q || jsonb_build_object('k', 'iv:' || rx.id || ':' || rx.status, 'kind', 'open', 'act', 'open', 'w', case when rx.status = 'done' then 'You' else 'Celine' end, 'g', 'Today', 'c', case when rx.status = 'done' then 'violet' else 'amber' end, 'b', 'Hire', 'bs', '', 't', rx.applicant,
      'u', case when rx.status = 'done' then coe_desk_t(rx.teacher) || ' sent the ' || case when rx.stage is null then 'interview' else 'training' end || ' report. ' || case rx.form->>'advice' when 'hire' then 'Advice: hire.' when 'second' then 'Advice: continue.' when 'no' then 'Advice: not suitable.' else '' end || ' Please decide.' else case when rx.stage is null then 'Interviewed by ' else 'Trained by ' end || coe_desk_t(rx.teacher) || '. The report is not sent yet.' end,
      'd', jsonb_build_array(jsonb_build_array(case when rx.stage is null then 'Interview' else 'Training' end, to_char(rx.starts_at at time zone 'Asia/Manila', 'Dy FMDD Mon, HH24:MI')), jsonb_build_array('Teacher', coe_desk_t(rx.teacher))), 'x', jsonb_build_object('go', 'schedule', 'iv', rx.id, 'st', rx.status, 'teacher', rx.teacher, 'step', rx.stage), 'o', case when rx.status = 'done' then 8 else 130 end); end loop;

  -- 3796: the applicant continues, and an endorsed next step is not booked yet (the CupOfEnglish Way is done in the app after hiring)
  for rx in select i.*, z.title step, z.id step_id from coe_interviews i cross join lateral (select tr.id, tr.title from jsonb_array_elements_text(case when jsonb_typeof(i.form->'next') = 'array' then i.form->'next' else '[]'::jsonb end) with ordinality e(v, o) join coe_trainings tr on tr.id = e.v
      where e.v <> 'way' and not exists (select 1 from coe_interviews b where b.status <> 'cancelled' and b.id <> i.id and b.stage = e.v and lower(btrim(b.applicant)) = lower(btrim(i.applicant))) and not exists (select 1 from coe_training_sessions b where b.status <> 'cancelled' and b.training_id = e.v and lower(coe_applicant_teacher(i.applicant)) = any (select lower(w) from unnest(b.invited) w)) order by e.o limit 1) z
    where i.status = 'done' and i.decision in ('hired', 'second') and not exists (select 1 from coe_training_sessions b where b.status = 'scheduled' and b.starts_at > i.starts_at and i.form->'next' ? b.training_id and lower(coe_applicant_teacher(i.applicant)) = any (select lower(w) from unnest(b.invited) w)) and not exists (select 1 from coe_interviews l where l.status <> 'cancelled' and l.id <> i.id and l.starts_at > i.starts_at and lower(btrim(l.applicant)) = lower(btrim(i.applicant)) and (l.status = 'scheduled' or l.decision is null or l.decision = 'no' or jsonb_array_length(case when jsonb_typeof(l.form->'next') = 'array' then l.form->'next' else '[]'::jsonb end) > 0)) order by i.starts_at loop
    q := q || jsonb_build_object('k', 'iv:' || rx.id || ':next:' || rx.step_id, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'This Week', 'c', 'violet', 'b', 'Hire', 'bs', '', 't', rx.applicant, 'u', 'Next step: ' || rx.step || '. Not booked yet.',
      'd', jsonb_build_array(jsonb_build_array('Last report', coe_desk_t(rx.teacher))), 'x', jsonb_build_object('go', 'schedule', 'iv', rx.id, 'st', 'next', 'stage', rx.step_id, 'teacher', rx.teacher), 'o', 135); end loop;

  -- enquiries with nothing new for 2 days and no trial booked (3771)
  for rx in select q0.enq_id, q0.name, q0.program, q0.source, q0.age, coalesce(nullif(q0.updated::text, ''), q0.logged_at::text) up, q0.sent, q0.by_name from coe_enquiries q0 where q0.removed_at is null and coalesce(nullif(q0.status, ''), 'New') = 'New' and left(coalesce(nullif(q0.updated::text, ''), q0.logged_at::text), 10) ~ '^\d{4}-\d\d-\d\d$' and left(coalesce(nullif(q0.updated::text, ''), q0.logged_at::text), 10)::date <= t - 2 loop
    d := t - left(rx.up, 10)::date; q := q || jsonb_build_object('k', 'enq:' || rx.enq_id || ':' || left(rx.up, 10), 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', 'blue', 'b', d, 'bs', 'days', 't', left(btrim(rx.name), 60), 'u', 'Enquiry: nothing new for ' || d || ' days. Invite them to a trial.',
      'd', jsonb_build_array(jsonb_build_array('Asked about', coalesce(rx.program, '')), jsonb_build_array('Found us through', coalesce(rx.source, '')), jsonb_build_array('Sent so far', coalesce(nullif(regexp_replace(rx.sent, ' · ', ', ', 'g'), ''), 'Nothing yet'))), 'x', jsonb_build_object('go', 'enquiry', 'enq', rx.enq_id, 'find', btrim(rx.name)), 'o', 170); end loop;

  -- birthdays, today to seven days ahead (3780)
  for rx in select z.code, z.nm, z.bd, z.dday from (select upper(cs.code) code, btrim(coalesce(nullif(cs.data->>2, ''), cs.data->>1)) nm, left(cs.data->>5, 10)::date bd,
        (select min(y) from (values ((left(cs.data->>5, 10)::date + make_interval(years => extract(year from t)::int - extract(year from left(cs.data->>5, 10)::date)::int))::date), ((left(cs.data->>5, 10)::date + make_interval(years => extract(year from t)::int + 1 - extract(year from left(cs.data->>5, 10)::date)::int))::date)) w(y) where y >= t) dday
        from coe_students cs where cs.removed_at is null and cs.data->>5 ~ '^\d{4}-\d{2}-\d{2}' and exists (select 1 from coe_packages p where p.removed_at is null and p.active and upper(p.code) = upper(cs.code))) z
      where z.dday between t and t + 7 and not exists (select 1 from coe_celebrate c where c.k = 'B|' || z.code || '|' || extract(year from z.dday)::int) loop
    q := q || jsonb_build_object('k', 'bday:' || rx.code || ':' || extract(year from rx.dday)::int, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', case when rx.dday <= t then 'Today' when rx.dday <= t + 2 then 'This Week' else 'Waiting' end, 'c', 'violet', 'b', to_char(rx.dday, 'FMDD'), 'bs', to_char(rx.dday, 'Mon'), 't', rx.nm, 'code', rx.code,
      'u', 'Birthday' || case when rx.dday = t then ' today' when rx.dday = t + 1 then ' tomorrow' when rx.dday < t then ' on ' || to_char(rx.dday, 'FMDD Mon') || ', not sent yet' else ' on ' || to_char(rx.dday, 'FMDD Mon') end || '. Turns ' || (extract(year from rx.dday)::int - extract(year from rx.bd)::int) || '.', 'd', '[]'::jsonb, 'x', jsonb_build_object('list', 'td-celebrate'), 'o', case when rx.dday <= t then 180 else 370 + (rx.dday - t) end); end loop;

  -- milestones to celebrate (3780)
  for rx in select m.* from coe_cel_due m where m.at > now() - interval '4 days' and not exists (select 1 from coe_celebrate c where c.k = m.k) order by m.kind, m.name loop
    q := q || jsonb_build_object('k', 'cel:' || rx.k, 'kind', 'open', 'act', 'cel', 'w', 'Celine', 'g', 'This Week', 'c', 'green', 'b', rx.badge, 'bs', '', 't', rx.name, 'code', rx.code, 'u', rx.detail, 'd', '[]'::jsonb, 'x', jsonb_build_object('kind', rx.kind, 'book', rx.book, 'list', 'td-celebrate'), 'o', 365); end loop;

  -- lates and missed lessons to decide
  for it in select * from jsonb_array_elements(coe_late_open()) loop
    q := q || jsonb_build_object('k', 'late:' || (it->>'row'), 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', 'red', 'b', 'Late', 'bs', '', 't', coe_desk_t(it->>'teacher'), 'u', (it->>'kind') || ' on ' || to_char((it->>'date')::date, 'FMDD Mon') || ' at ' || (it->>'time') || '. Excuse, waive or keep it.', 'd', jsonb_build_array(jsonb_build_array('First class', coalesce(it->>'first', '')), jsonb_build_array('Class', coalesce(it->>'cls', ''))), 'x', jsonb_build_object('go', 'team', 'kind', it->>'kind', 'proof', it->>'proof', 'net', it->>'net'), 'o', 90); end loop;

  -- class videos missing this month, one line per teacher
  for rx in select z.nm, z.j from (select initcap(lower(st.name)) nm, coe_ready_vid_db(to_char(t, 'YYYY-MM'), st.name) j from staff st where st.status = 'active' and st.role = 'teacher') z where jsonb_array_length(z.j) > 0 loop
    q := q || jsonb_build_object('k', 'vid:' || lower(rx.nm) || ':' || to_char(t, 'YYYY-MM') || ':' || lpad(coalesce(substring(rx.j->>-1 from '(\d{1,2})$'), '0'), 2, '0') || case when rx.j->>-1 !~ (' · ' || to_char(t, 'Mon FMDD') || '$') then ':late' else '' end, 'kind', 'video', 'act', 'video', 'w', 'Teachers', 'g', 'Today', 'c', case when exists (select 1 from jsonb_array_elements_text(rx.j) y where y !~ (' · ' || to_char(t, 'Mon FMDD') || '$')) then 'red' else 'amber' end, 'b', jsonb_array_length(rx.j), 'bs', case when jsonb_array_length(rx.j) = 1 then 'video' else 'videos' end, 't', coe_desk_t(rx.nm), 'u', concat_ws(' ', (select 'Class video late: ' || string_agg(regexp_replace(y, ' · ', ', ', 'g'), '; ') || '.' from jsonb_array_elements_text(rx.j) y where y !~ (' · ' || to_char(t, 'Mon FMDD') || '$')), (select 'Class video due by 23:59 today: ' || string_agg(regexp_replace(y, ' · [^·]*$', ''), ', ') || '.' from jsonb_array_elements_text(rx.j) y where y ~ (' · ' || to_char(t, 'Mon FMDD') || '$'))),
      'd', '[]'::jsonb, 'x', jsonb_build_object('teacher', rx.nm, 'ym', to_char(t, 'YYYY-MM'), 'list', rx.j), 'o', 195); end loop;
  -- a late class video with a penalty: keep it or waive it
  for it in select data from sheet_rows where tab = 'ACTIONS' and data->>0 ~ '^OAR-' and data->>1 ~* 'Late Class Video' and left(data->>3, 7) = to_char(t, 'YYYY-MM') and coalesce(data->>16, '') ~ '^[0-9.]+$' and (data->>16)::numeric > 0
      and coalesce(data->>13, '') !~* '^Waived' and coalesce(data->>17, '') !~* 'waived ' and not exists (select 1 from coe_ops_ok o where o.ref = 'vidkeep:' || (data->>0)) loop
    q := q || jsonb_build_object('k', 'latevid:' || (it->>0), 'kind', 'latevid', 'act', 'latevid', 'w', 'Celine', 'g', 'This Week', 'c', 'amber', 'b', '₱' || (it->>16), 'bs', '', 't', coe_desk_t(it->>7), 'u', 'Late class video for ' || btrim(regexp_replace(it->>8, '^ST-\d{4}-\d{3}\s*', '')) || '. Keep the penalty or waive it.',
      'd', jsonb_build_array(jsonb_build_array('Case', it->>0), jsonb_build_array('Class', to_char(left(it->>3, 10)::date, 'FMDD Mon YYYY')), jsonb_build_array('What happened', regexp_replace(split_part(split_part(it->>17, ' · automatic', 1), '· due ', 2), ' · ', ', ', 'g'))), 'x', jsonb_build_object('id', it->>0), 'o', 380); end loop;
  -- tasks sent to Operations or the President
  for rx in select m.id, m.from_name, m.to_name, m.body, m.at from coe_msgs m where m.body ~ '^📌\s*Task' and m.parent = '' and not m.gone and coalesce(m.react, '') !~ '^✅' and lower(m.to_name) in ('celine', 'cupofenglish') loop
    q := q || jsonb_build_object('k', 'task:' || rx.id, 'kind', 'task', 'act', 'task', 'w', case when lower(rx.to_name) = 'celine' then 'Celine' else 'You' end, 'g', 'Today', 'c', 'red', 'b', 'Task', 'bs', '', 't', left(btrim(regexp_replace(rx.body, '^📌\s*Task\s*[·:]?\s*', '')), 90), 'u', 'From ' || rx.from_name || ', ' || to_char(rx.at at time zone 'Asia/Manila', 'FMDD Mon') || '.',
      'd', jsonb_build_array(jsonb_build_array('Task', btrim(regexp_replace(rx.body, '^📌\s*Task\s*[·:]?\s*', '')))), 'x', jsonb_build_object('id', rx.id), 'o', 20); end loop;
  -- leave waiting for Operations' check
  for rx in select l.id, l.teacher, l.type, l.from_d, l.to_d from coe_leave l where l.status = 'Pending' and l.removed_at is null and coalesce(l.ops_check::text, '') in ('', 'null', '{}') loop
    q := q || jsonb_build_object('k', 'lvchk:' || rx.id, 'kind', 'open', 'act', 'open', 'w', 'Celine', 'g', 'Today', 'c', 'red', 'b', 'Leave', 'bs', '', 't', coe_desk_t(rx.teacher), 'u', rx.type || ', ' || to_char(left(rx.from_d, 10)::date, 'FMDD Mon') || case when coalesce(rx.to_d, '') not in ('', rx.from_d) then ' to ' || to_char(left(rx.to_d, 10)::date, 'FMDD Mon') else '' end || '. Check the classes.', 'd', '[]'::jsonb, 'x', jsonb_build_object('go', 'leave', 'lv', rx.id), 'o', 80); end loop;
  -- pay of the open month not released yet
  e := coalesce(nullif(current_setting('coe.ov3762', true), '')::jsonb, coe_overview_core_c()); select count(*), string_agg(coe_desk_t(y->>'name'), ', ') into n, s from jsonb_array_elements(e->'payroll') y where not coalesce((y->>'paid')::boolean, false) and coalesce((y->>'net')::numeric, 0) > 0;
  if n > 0 then q := q || jsonb_build_object('k', 'pay:' || (e->>'payMonth') || ':' || n, 'kind', 'open', 'act', 'open', 'w', 'You', 'g', 'This Week', 'c', 'violet', 'b', n, 'bs', 'to pay', 't', (e->>'payMonth') || ' Pay', 'u', 'Not released yet: ' || s || '.', 'd', '[]'::jsonb, 'x', jsonb_build_object('go', 'payroll'), 'o', 210); end if;

  -- only the President decides
  pd := coe_pres_decisions();
  for it in select * from jsonb_array_elements(pd->'ops') loop
    q := q || jsonb_build_object('k', 'ops:' || (it->>'id'), 'kind', 'ops', 'act', 'ops', 'w', 'You', 'g', 'Today', 'c', 'violet', 'b', 'Ask', 'bs', '', 't', regexp_replace(it->>'title', ' · ', ', ', 'g'), 'u', coalesce(it->>'note', ''), 'd', jsonb_build_array(jsonb_build_array('From', it->>'who'), jsonb_build_array('Sent', to_char((it->>'at')::timestamptz at time zone 'Asia/Manila', 'FMDD Mon HH24:MI')), jsonb_build_array('Kind', initcap(it->>'type'))), 'x', it, 'o', case when (it->>'urgent')::boolean then 0 else 5 end); end loop;
  for it in select * from jsonb_array_elements(pd->'leave') loop
    q := q || jsonb_build_object('k', 'leave:' || (it->>'id'), 'kind', 'open', 'act', 'open', 'w', 'You', 'g', 'Today', 'c', 'violet', 'b', 'Leave', 'bs', '', 't', coe_desk_t(it->>'teacher'), 'u', (it->>'type') || ', ' || to_char(left(it->>'from', 10)::date, 'FMDD Mon') || case when coalesce(it->>'to', '') not in ('', it->>'from') then ' to ' || to_char(left(it->>'to', 10)::date, 'FMDD Mon') else '' end || '.', 'd', '[]'::jsonb, 'x', jsonb_build_object('go', 'leave', 'lv', it->>'id'), 'o', 6); end loop;
  for it in select * from jsonb_array_elements(pd->'contracts') loop
    q := q || jsonb_build_object('k', 'contract:' || (it->>'id') || ':' || (it->>'status'), 'kind', 'open', 'act', 'open', 'w', 'You', 'g', 'Today', 'c', 'violet', 'b', 'Sign', 'bs', '', 't', coe_desk_t(it->>'teacher'), 'u', case it->>'status' when 'declined' then 'Declined the contract. Please answer.' when 'signed' then 'Signed the contract. Please countersign.' else 'The contract signature is overdue.' end, 'd', '[]'::jsonb, 'x', jsonb_build_object('fn', 'ctAdmin', 'teacher', it->>'teacher'), 'o', 7); end loop;
  for it in select * from jsonb_array_elements(pd->'validity') loop
    q := q || jsonb_build_object('k', 'vdec:' || (it->>'code') || '@' || (it->>'dl') || ':' || md5(coalesce(it->>'at', '')), 'kind', 'validity', 'act', 'vdec', 'w', 'You', 'g', 'Today', 'c', 'violet', 'b', 'Valid', 'bs', '', 't', coalesce((select btrim(p.name) from coe_packages p where upper(p.code) = upper(it->>'code') and p.removed_at is null order by p.buy desc nulls last limit 1), it->>'code'), 'code', it->>'code', 'u', coalesce(nullif(it->>'note', ''), 'Validity review from Operations.'),
      'd', jsonb_build_array(jsonb_build_array('Validity ended', to_char((it->>'dl')::date, 'FMDD Mon YYYY')), jsonb_build_array('Reviewed by', coalesce(it->>'by', 'Operations'))), 'x', jsonb_build_object('dl', it->>'dl'), 'o', 8); end loop;

  -- what was tapped: the line stays away until its date; one line, one key
  select coalesce(jsonb_agg(y order by (y->>'o')::numeric, y->>'t'), '[]') into out from (select distinct on (z->>'k') z y from jsonb_array_elements(q) z
    ) w;
  return out;
end $function$;
