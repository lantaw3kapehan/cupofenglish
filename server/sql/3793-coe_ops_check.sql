-- 3793 (24 Dec 2026): live definition. Backups in docs: sys:backup:desk3793, sys:backup:opscheck3793
CREATE OR REPLACE FUNCTION public.coe_ops_check()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare today date := (now() at time zone 'Asia/Manila')::date; out jsonb := '[]'::jsonb; r record; ag text; mlist jsonb;
begin
  for r in
    with s as (select id, day, invoice, coalesce(partner, '') partner, php,
                      substring(invoice from '(\d{3,5})') num,
                      lower(trim(regexp_replace(regexp_replace(split_part(invoice, '_', 2), '\.pdf$', '', 'i'), '[^A-Za-z ]', '', 'g'))) nm
               from coe_sales where removed_at is null and day >= today - 60 and coalesce(pkg, 0) >= 5 and php < 50000
                 and invoice ~ '_' and split_part(invoice, '_', 2) !~* '(&|\+|,|\mand\M)')
    select s.*,
           (select count(distinct upper(p.code)) from coe_packages p where p.removed_at is null and lower(trim(p.name)) = s.nm) nk,
           (select p from coe_packages p where p.removed_at is null and lower(trim(p.name)) = s.nm order by abs(p.buy - s.day) limit 1) pk
    from s where s.nm <> '' and not exists (select 1 from coe_ops_ok o where o.ref = 'sale:' || s.id)
  loop
    if r.nk = 0 then
      out := out || jsonb_build_object('kind', 'sale-unlinked', 'ref', 'sale:' || r.id,
        'text', 'Payment ' || coalesce(r.num || ' ', '') || 'for ' || initcap(r.nm) || ' (' || to_char(r.day, 'FMDD Mon') || ', ₱' || to_char(r.php, 'FM999,999') || ') has no student package with that name. Find the student and save Enrolled · paid, or fix the name on the payment.', 'go', 'astudents');
    elsif r.nk = 1 then
      ag := substring((r.pk).source from '(?i)(?:Mr|Ms|Mrs|Dr)\.\s*([A-Za-z]+)');
      if (ag is not null and r.partner !~* ('\m' || ag || '\M')) or (ag is null and r.partner ~* '(Mr|Ms|Mrs|Dr)\.') then
        out := out || jsonb_build_object('kind', 'sale-partner', 'ref', 'sale:' || r.id,
          'text', 'Payment ' || coalesce(r.num || ' ', '') || 'for ' || (r.pk).name || ' (' || to_char(r.day, 'FMDD Mon') || ') is under partner "' || coalesce(nullif(r.partner, ''), 'none') || '", but ' || (r.pk).name || ' (' || (r.pk).code || ') came through ' || coalesce(nullif((r.pk).source, ''), 'no partner') || '.', 'go', 'money', 'key', r.day::text || '|' || r.invoice);   -- 2118: Open goes straight to this payment
      end if;
    end if;
  end loop;
  for r in select code, min(student) student, starts_at, count(*) n,
                  string_agg(distinct 'Teacher ' || initcap(coalesce(teachers->>0, '?')), ' and ') who from classes
           where not cancelled and starts_at >= now() and starts_at < now() + interval '30 days' and upper(coalesce(code, '')) ~ '^ST-\d{4}-\d{3}$'
           group by code, starts_at having count(*) > 1 order by starts_at limit 10 loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'dbl:' || r.code || ':' || r.starts_at);
    out := out || jsonb_build_object('kind', 'class-double', 'ref', 'dbl:' || r.code || ':' || r.starts_at,
      'text', coalesce(r.student, r.code) || ' (' || r.code || ') is booked ' || r.n || ' times on ' || to_char(r.starts_at at time zone 'Asia/Manila', 'FMDy DD Mon HH24:MI') || ' (' || r.who || '). If only one is right, cancel the other.', 'go', 'schedule');
  end loop;
  for r in select code, student, starts_at from classes
           where not cancelled and starts_at >= now() and starts_at < now() + interval '14 days' and (teachers is null or jsonb_array_length(teachers) = 0)
           order by starts_at limit 10 loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'nt:' || coalesce(r.code, '') || ':' || r.starts_at);
    out := out || jsonb_build_object('kind', 'class-noteacher', 'ref', 'nt:' || coalesce(r.code, '') || ':' || r.starts_at,
      'text', coalesce(r.student, r.code, 'A class') || ' on ' || to_char(r.starts_at at time zone 'Asia/Manila', 'FMDy DD Mon HH24:MI') || ' has no teacher.', 'go', 'schedule');
  end loop;
  -- 2135: Wi-Fi at time-in (today, still open)
  for r in select id, teacher, status, src, answer, contract, flagged_at, explain, explain_at, explain_img, proof from coe_wifi where day = (now() at time zone 'Asia/Manila')::date and status in ('warned', 'asked', 'recheck') order by flagged_at loop
    out := out || jsonb_build_object('kind', 'wifi', 'ref', 'wifi:' || r.id, 'id', r.id, 'teacher', r.teacher, 'status', r.status,
      'text', 'Teacher ' || r.teacher || ' · Wi-Fi at time-in (' || case when r.src = 'browser' then 'the browser says Wi-Fi' else 'seen in the time-in / I''m in picture' end || ', ' || to_char(r.flagged_at at time zone 'Asia/Manila', 'HH24:MI') || '). '
        || case r.status when 'warned' then 'Contract warning sent · I''m in is locked until you unlock it (after the teacher explains).'
                         when 'recheck' then 'The teacher says the cable is connected and sent a new time-in picture · check it, then unlock.'
                         else case r.answer when 'down' then 'Asks to teach on backup: cable internet is down (Clause 3.2A).' else 'Says they have written approval for Wi-Fi today.' end || ' I''m in stays locked until you allow it.' end
        || coalesce(' · Explanation (' || to_char(r.explain_at at time zone 'Asia/Manila', 'HH24:MI') || '): "' || left(r.explain, 240) || '"' || case when r.explain_img is not null then ' · with a photo' else '' end, ' · No explanation yet.'),
        'go', 'wifi', 'proof', r.proof, 'img', r.explain_img);
  end loop;
  -- 2161: renewals to chase today
  for r in select * from (
      select k.id, k.name, k.code, k.teacher, c.avail, coalesce(nullif(btrim((select dm.data->>upper(k.code) from docs dm where dm.key = 'mgmt:mgmtRenewals|[]')), ''), k.renewal_status, '') st,
        to_date(substring(coalesce(nullif(btrim((select dm.data->>upper(k.code) from docs dm where dm.key = 'mgmt:mgmtRenewals|[]')), ''), k.renewal_status, '') from '· ([A-Z][a-z]{2} [0-9]{1,2}, [0-9]{4})'), 'Mon DD, YYYY') sd
      from coe_pkg_calc c join coe_packages k on k.id = c.id
      where k.removed_at is null and coalesce(k.active, true) and k.enrolled is not null and c.avail is not null and c.avail <= 5
        and coalesce(nullif(btrim((select dm.data->>upper(k.code) from docs dm where dm.key = 'mgmt:mgmtRenewals|[]')), ''), k.renewal_status, '') !~* '^(not renewing|renewed)'
        and not exists (select 1 from coe_packages n2 where n2.removed_at is null and upper(n2.code) = upper(k.code) and lower(n2.teacher) = lower(k.teacher) and n2.buy > k.buy)) q
    where st = '' or (st ~* '^reminder' and sd <= (now() at time zone 'Asia/Manila')::date - 3) or (st ~* '^renewing' and sd <= (now() at time zone 'Asia/Manila')::date - 3)
    order by avail, name limit 10 loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'renew:' || r.id || ':' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD'));   -- Done today
    continue;   -- 2178 (Misty 19:49 "remove redundancy"): renewals live only in To do › Renewals due (Copy reminder / Mark as sent)
    out := out || jsonb_build_object('kind', 'renew', 'ref', 'renew:' || r.id || ':' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD'), 'id', r.id, 'teacher', r.teacher,
      'text', 'Renewal · ' || r.name || ' (' || r.code || ', Teacher ' || initcap(coalesce(r.teacher, '')) || ') · ' || regexp_replace(to_char(r.avail, 'FM990.0'), '\.0$', '') || ' lesson' || case when r.avail = 1 then '' else 's' end || ' left. '
        || case when r.st = '' then case when r.avail <= 2 then 'Send the renewal reminder today.' else 'Send the renewal reminder.' end
                when r.st ~* '^reminder' then 'Reminded on ' || to_char(r.sd, 'Mon DD') || ' · no answer yet: follow up.'
                else 'Said "renewing" on ' || to_char(r.sd, 'Mon DD') || ' · not paid yet: ask for the payment.' end, 'go', 'renewals');
  end loop;
  -- 2165 (13 Nov, Misty "4"): students at risk of stopping · one item a week each (Called ✓ hides it until next week)
  for r in select x from jsonb_array_elements(coalesce((select data->'list' from docs where key = 'sys:atrisk'), '[]'::jsonb)) x loop   -- built hourly (coe-atrisk-build)
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'risk:' || (r.x->>'code') || ':' || to_char(now() at time zone 'Asia/Manila', 'IYYY-IW'));
    -- 2214 (14 Nov · Misty): the parent asked for a long break (e.g. Iris, Daisy) → left out until the date Operations set
    continue when coalesce((select substring(o.ref from ':pause:(\d{4}-\d{2}-\d{2})$')::date from coe_ops_ok o where o.ref like 'risk:' || (r.x->>'code') || ':pause:%' order by o.at desc limit 1), today - 1) >= today;
    out := out || jsonb_build_object('kind', 'risk', 'ref', 'risk:' || (r.x->>'code') || ':' || to_char(now() at time zone 'Asia/Manila', 'IYYY-IW'), 'code', r.x->>'code', 'teacher', r.x->>'teacher',
      'text', 'At risk · ' || (r.x->>'name') || ' (' || (r.x->>'code') || ', Teacher ' || (r.x->>'teacher') || ') · '
        || (select string_agg(w, ' · ') from jsonb_array_elements_text(r.x->'why') w) || '. Message the parent in WeChat this week.', 'go', 'student');
  end loop;
  -- 2214: students on a break the parent asked for (shown under Students at risk; "End the break" saves a pause that ended yesterday)
  for r in select q.code, q.until, q.by_name, (select k.name from coe_packages k where k.removed_at is null and upper(k.code) = q.code order by k.buy desc limit 1) nm,
                  (select initcap(k.teacher) from coe_packages k where k.removed_at is null and upper(k.code) = q.code order by k.buy desc limit 1) tc
           from (select distinct on (upper(split_part(o.ref, ':', 2))) upper(split_part(o.ref, ':', 2)) code, substring(o.ref from ':pause:(\d{4}-\d{2}-\d{2})$')::date until, o.by_name
                 from coe_ops_ok o where o.ref ~ '^risk:[^:]+:pause:\d{4}-\d{2}-\d{2}$' order by upper(split_part(o.ref, ':', 2)), o.at desc) q
           where q.until >= today order by q.until loop
    out := out || jsonb_build_object('kind', 'riskp', 'ref', 'risk:' || r.code || ':pause:' || to_char(today - 1, 'YYYY-MM-DD'), 'code', r.code, 'until', r.until,
      'text', 'On a break · ' || coalesce(r.nm, r.code) || ' (' || r.code || ', Teacher ' || coalesce(r.tc, '?') || ') · until ' || to_char(r.until, 'FMDy DD Mon YYYY') || ', the parent asked (saved by ' || coalesce(nullif(r.by_name, ''), 'Operations') || '). Not counted as at risk until then.');
  end loop;
  -- 2230 (14 Nov · Misty: students keep their schedule after renewal): renewed in the last 45 days, lessons left, but the booked classes run out within 2 weeks
  for r in select k.code, k.name, initcap(k.teacher) tc, c.avail, b.units, b.last from coe_packages k join coe_pkg_calc c on c.id = k.id
             left join lateral (select sum(extract(epoch from x.ends_at - x.starts_at) / 3000.0) units, max((x.starts_at at time zone 'Asia/Manila')::date) last from classes x
                                where upper(x.code) = upper(k.code) and not x.cancelled and x.starts_at > now() and coalesce(x.data->>'title', '') !~* '-(TC|SC)( X)?$') b on true
           where k.removed_at is null and coalesce(k.active, true) and k.enrolled is not null and k.buy >= today - 45 and c.avail >= 2
             and exists (select 1 from coe_packages o where o.removed_at is null and upper(o.code) = upper(k.code) and o.buy < k.buy)
             and not exists (select 1 from coe_packages n2 where n2.removed_at is null and upper(n2.code) = upper(k.code) and n2.buy > k.buy)
             and coalesce(b.units, 0) < c.avail - 1 and coalesce(b.last, today) < today + 14
           order by b.last nulls first limit 10 loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'renew:rebook:' || upper(r.code) || ':' || coalesce(r.last::text, 'none'));
    continue when coalesce((select dm.data->>upper(r.code) from docs dm where dm.key = 'mgmt:mgmtRenewals|[]'), '') ~* '^(paused|not renewing)';   -- paused / stopped: nothing to book
    out := out || jsonb_build_object('kind', 'rebook', 'ref', 'renew:rebook:' || upper(r.code) || ':' || coalesce(r.last::text, 'none'), 'code', upper(r.code), 'go', 'student',
      'text', 'Book the next classes · ' || r.name || ' (' || upper(r.code) || ', Teacher ' || coalesce(r.tc, '?') || ') · renewed, ' || regexp_replace(to_char(r.avail, 'FM990.0'), '\.0$', '') || ' lessons left, '
        || case when r.last is null then 'no classes booked' else 'classes booked only to ' || to_char(r.last, 'FMDy DD Mon') end || '. Open the student › Book the rest (same days and times), or note the new schedule.');
  end loop;
  -- 2168 (13 Nov, Misty "7"): trial follow-up gaps · (a) an open trial with no contact for 7+ days · (b) "Not now" 30–60 days ago: one friendly try again
  for r in select x, k from (select x, 'tfu' k from jsonb_array_elements(coe_trial_gaps()->'overdue') x union all select x, 'tagain' from jsonb_array_elements(coe_trial_gaps()->'again') x) z loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = r.k || ':' || (r.x->>'d') || '|' || lower(r.x->>'student') || case when r.k = 'tfu' then ':' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD') else '' end);
    -- 3099 (Misty 27 Nov 18:33 "it keeps coming back"): Done on a trial follow-up means the parent was contacted, so it rests for 7 days, not only today
    continue when r.k = 'tfu' and exists (select 1 from coe_ops_ok o where o.ref like 'tfu:' || (r.x->>'d') || '|' || lower(r.x->>'student') || ':%' and o.at > now() - interval '7 days');
    out := out || jsonb_build_object('kind', r.k, 'ref', r.k || ':' || (r.x->>'d') || '|' || lower(r.x->>'student') || case when r.k = 'tfu' then ':' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD') else '' end,
      'student', r.x->>'student', 'teacher', r.x->>'teacher', 'go', 'trials',
      'text', case when r.k = 'tfu' then 'Trial follow-up overdue · ' || (r.x->>'student') || ' (trial ' || to_char((r.x->>'d')::date, 'Mon DD') || ', Teacher ' || (r.x->>'teacher') || ') · no contact for ' || (r.x->>'days') || ' days. Send the next message, or close it in Trials.'
        else 'Try again · ' || (r.x->>'student') || ' (trial ' || to_char((r.x->>'d')::date, 'Mon DD') || ', Teacher ' || (r.x->>'teacher') || ') said "Not now" ' || (r.x->>'days') || ' days ago. One friendly message: copy it, send in WeChat, then Sent ✓.' end);
  end loop;
  -- 2159: Wi-Fi case: the 5 days to explain are up → management writes the decision
  for r in select w.id, w.teacher, w.day, w.closed_at, w.explain, (select count(*) from coe_wifi w2 where w2.teacher = w.teacher and w2.status = 'confirmed' and (w2.day < w.day or (w2.day = w.day and w2.id <= w.id))) as nth from coe_wifi w where w.status = 'confirmed' and w.decided_at is null and w.closed_at < now() - interval '5 days' order by w.closed_at loop
    out := out || jsonb_build_object('kind', 'wifi5', 'ref', 'wifi5:' || r.id, 'id', r.id, 'teacher', r.teacher,
      'text', 'Teacher ' || r.teacher || ', Wi-Fi case of ' || to_char(r.day, 'Dy DD Mon') || case when r.nth > 1 then ' (' || r.nth || case r.nth when 2 then 'nd' when 3 then 'rd' else 'th' end || ' case)' else '' end || ' · The 5 days to explain (Clause 5.1) are up. '
        || coalesce('Explanation: "' || left(r.explain, 200) || '". ', 'No explanation was sent. ') || 'Write the decision in the case (Actions › Cases).', 'go', 'wifi');
  end loop;
  -- 2142: the picture check (coe-shot-read) sees Wi-Fi → Operations looks at the picture and decides (Wi-Fi · warn, or It's the LAN cable)
  for r in select s.log_id, s.teacher, s.url, s.kind, s.read_at, s.why from coe_shot_read s
           where s.day = (now() at time zone 'Asia/Manila')::date and s.net = 'wifi'
             and not exists (select 1 from coe_wifi w where lower(w.teacher) = lower(s.teacher) and w.day = s.day and w.status in ('warned', 'asked', 'recheck', 'confirmed'))
           order by s.read_at loop
    continue when exists (select 1 from coe_ops_ok o where o.ref = 'shot:' || r.log_id);
    out := out || jsonb_build_object('kind', 'shot', 'ref', 'shot:' || r.log_id, 'teacher', r.teacher, 'proof', r.url,
      'text', 'Teacher ' || r.teacher || ' · the picture check sees a Wi-Fi icon in the ' || case when r.kind = 'Day' then 'time-in' else 'I''m in' end || ' picture (' || to_char(r.read_at at time zone 'Asia/Manila', 'HH24:MI') || '). Look at the picture and decide.');
  end loop;
  -- 2211 (14 Nov · Misty: yes): students with classes in the next 7 days and no meeting ID on the class (the evening schedule email shows a blank).
  -- One item listing them; it clears by itself once the meeting IDs are on the classes.
  select string_agg(x.t, '; ' order by x.first, x.t), jsonb_agg(jsonb_build_object('s', x.s, 'code', x.code, 't', x.tc, 'd', x.first, 'n', x.n) order by x.first, x.t) into ag, mlist from (
    select coalesce(c.student, '') || coalesce(' (' || nullif(c.code, '') || ')', '') || ', Teacher ' || initcap(coalesce(c.teachers->>0, '')) || ', from ' || to_char(min(c.day), 'Dy DD Mon') as t, min(c.day) as first,
           coalesce(c.student, '') s, coalesce(c.code, '') code, initcap(coalesce(c.teachers->>0, '')) tc, count(*) n
    from classes c where c.day between today and today + 7 and not coalesce(c.cancelled, false) and c.id not like 'pend-%' and coalesce(nullif(trim(c.data->>'meet'), ''), '') = ''
    group by c.student, c.code, c.teachers->>0) x;
  if ag is not null then
    out := out || jsonb_build_object('kind', 'meet', 'ref', 'meet:week', 'go', 'schedule', 'list', mlist,
      'text', 'Meeting ID missing · ' || jsonb_array_length(mlist) || ' student' || case when jsonb_array_length(mlist) = 1 then '' else 's' end || ' with classes in the next 7 days · Open the class in Schedule and add the Tencent Meeting ID (the teachers'' evening email shows a blank).');
  end if;
  -- 3379 (Misty 5 Dec): a teacher says the app would not let them upload the class video on time → Operations checks it; the late case stands until then
  for r in select v.event_id, v.day, v.teacher, v.student, v.code, v.case_id, v.note from coe_class_video_days v
           where v.why = 'App problem' and v.day >= today - 21
             and not exists (select 1 from coe_rec x where x.tab = 'ACTIONS' and x.key = v.case_id || '#1' and coalesce(coe_rec_patch(x.data, x.app)->>17, '') ~ '^Waived')
           order by v.uploaded_at loop
    continue when exists (select 1 from coe_ops_ok o where o.ref in ('vidapp:' || r.event_id || '|' || r.day, 'vidkeep:vidapp:' || r.event_id || '|' || r.day));   -- 3793: coe-ops saves only known kinds; "vidkeep:" is one of them
    out := out || jsonb_build_object('kind', 'vidapp', 'ref', 'vidapp:' || r.event_id || '|' || r.day, 'teacher', r.teacher,
      'text', 'Teacher ' || r.teacher || ' says the app would not let them upload the class video for ' || coalesce(nullif(r.student, ''), r.code, 'a class') || ' (' || to_char(r.day, 'Dy DD Mon') || ') on time'
        || coalesce(': "' || left(nullif(trim(r.note), ''), 200) || '"', '') || '. The late case ' || coalesce(r.case_id, '') || ' stands until you check. If it was the app, use Excuse a system issue.');
  end loop;
  -- 3380: monthly bills still to enter for last month's pay (from the 1st; gone once both are entered or the pay is released)
  for r in select q.teacher, coe_pay_recur_missing(q.teacher, (date_trunc('month', today) - interval '1 month')::date) miss
             from (select distinct teacher from coe_pay_recurring where active and amount is null) q loop
    continue when r.miss is null;
    continue when exists (select 1 from coe_pay_paid pp where pp.paid and lower(pp.teacher) = lower(r.teacher) and pp.month = (date_trunc('month', today) - interval '1 month')::date);
    out := out || jsonb_build_object('kind', 'bills', 'ref', 'bills:' || lower(r.teacher) || ':' || to_char(today - interval '1 month', 'YYYY-MM'), 'teacher', r.teacher,
      'text', r.teacher || '''s ' || to_char(today - interval '1 month', 'FMMonth') || ' pay · enter the ' || r.miss || ' in Cases (Deductions) before releasing it. Her pay stays on hold until then.');
  end loop;
  return jsonb_build_object('at', now(), 'items', out, 'n', jsonb_array_length(out));
end $function$
;
