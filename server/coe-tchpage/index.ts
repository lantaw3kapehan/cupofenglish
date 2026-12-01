// CupOfEnglish · management teacher profile (Google mgmtTeacher(token, name)) worked out from the database (5 Nov 2026).
// A line-by-line port of Apps Script mgmtTeacher → mgmtTeacherX_ → buildTeacher_ + logsAll_, with its helpers
// (teachingNow_, teachMap_, liveGap_ + smonthlySync_, bookMap_, sameCourse_, owner_, fbTurn_ + fbMonth_, dayEvents_, mergePay_, peerRows_ + peerYm_, lgaT_).
// Inputs come in one read-only call, coe_tchpage_src(name):
//   ACTIVE (sheet copy) · <MONTH>-DAILY (sheet copy) · calendar classes (classes table; the teach map is coe_tchpage_tmap = coe_teach_map, set-based)
//   S-MONTHLY last-synced (sheet copy) · S-NOTES and T-TIMEIN (log_rows, the database log) · PR-DATA, TR-DATA, T-PEER (sheet copies)
//   TC&SUB, T-DASH, ACTIONS (coe_rec_rows: sheet copy with database corrections) · trial-report notes (docs sys:trstate = Google's trp:/trredo: properties)
//   monthly feedback history (docs sys:fb = Google's FEEDBACK DATA copy, used by fbTurn_)
// Database truth instead of Google's T-DASH / PAYROLL reading (me.nowReg/nowTrial/nowSub/nowPay ← coe_pay_calc(this month); code, activeStudents stay T-DASH):
//   me.rank, me.rate, me.lifetime, me.rankDate  ← coe_rank_cur      pay[] ← coe_tpay(name).pay (shaped like Google: "Nov 2026", merged months)
// op 'teacher' {token, name} → management only: { ok, data, ms }
// op 'check'   {key}         → one-time key in docs 'sys:tchpagecheck': compare with every saved Google answer (docs 'mgmt:mgmtTeacher|["Name"]')
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MO3 = MON.map((m) => m.slice(0, 3));
const CFG = { CANCEL_WORDS: ["CANCELLED", "CANCELED", "CXL", "取消"], TRIAL_WORDS: ["TRIAL", "试听"], SUB_WORDS: ["SUB", "SC"], FEEDBACK_DAYS: 30, SCHEDULE_DAYS: 7 };
const FB_ROLLOVER_DAY = 15, PEER_PICK_SINCE = "261009170000";

// ── Manila time helpers (the sheet copy writes dates as Manila local 'yyyy-MM-ddTHH:mm:ss') ──
const isD = (x: any) => typeof x === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(x);
const ms = (s: string) => Date.parse(s + "+08:00");
const loc = (t: number) => new Date(t + 8 * 3600e3).toISOString().slice(0, 19);
const p2 = (n: number) => ("0" + n).slice(-2);
const parts = (s: string) => ({ y: +s.slice(0, 4), m: +s.slice(5, 7), d: +s.slice(8, 10) });
const num = (v: any) => { const n = Number(v); return isFinite(n) ? n : 0; };
const S = (x: any) => String(x == null ? "" : x);
const cell = (v: any[], j: number) => (Array.isArray(v) && j < v.length && v[j] != null ? v[j] : "");
const dOf = (v: any) => (isD(v) ? String(v).slice(0, 10) : null);            // d_
const hmOf = (v: any) => (isD(v) ? String(v).slice(11, 16) : "");             // fmt_(v, 'HH:mm')
const tv = (v: any) => (isD(v) ? ms(v) : 0);                                    // (x instanceof Date ? x : 0) in a sort
const nameIn = (c: any, lc: string) => String(c || "").toLowerCase().split(/[,/&+]| and /).some((x) => x.trim() === lc);
const hasWord = (text: any, words: string[]) => { const tt = String(text).toUpperCase(); return words.some((w) => new RegExp("(^|[^A-Z])" + w.toUpperCase() + "([^A-Z]|$)").test(tt)); };
const isTrialTitle = (x: any) => { const tt = String(x || ""); return /trial|试听/i.test(tt) || /(^|-)\s*TC\s*(\s+X)?\s*$/i.test(tt); };
const r1 = (x: number) => Math.round(x * 10) / 10;

// smonthlySync_: the newest "Last Synced" of this month's S-MONTHLY rows (not in the future), else today 00:00
function smSync(SM: any[], now: number) {
  const n = parts(loc(now)), mon = MON[n.m - 1] + " " + n.y; let sync = 0;
  SM.forEach((r: any[]) => {
    const mm = isD(cell(r, 0)) ? MON[parts(cell(r, 0)).m - 1] + " " + parts(cell(r, 0)).y : S(cell(r, 0)).trim(); if (mm !== mon) return;
    let d = 0; const s = cell(r, 1);
    if (isD(s)) d = ms(s);
    else { const x = String(s).match(/(\d{1,2})-([A-Za-z]{3})-(\d{4})\s+(\d{1,2}):(\d{2})/); const mi = x ? MO3.indexOf(x[2]) : -1; if (x && mi > -1) d = Date.parse(x[3] + "-" + p2(mi + 1) + "-" + p2(+x[1]) + "T" + p2(+x[4]) + ":" + x[5] + ":00+08:00"); }
    if (d && d <= now && (!sync || d > sync)) sync = d;
  });
  if (!sync) sync = ms(loc(now).slice(0, 10) + "T00:00:00");
  return sync;
}

// teachMap_ entries in a stable teacher order (first class seen), without the helper field
function tmapOf(raw: any) {
  const out: Record<string, any> = {};
  Object.keys(raw || {}).forEach((c) => {
    const m = raw[c] || {}, ks = Object.keys(m).sort((a, b) => num(m[a]._o) - num(m[b]._o) || a.localeCompare(b)), o: Record<string, any> = {};
    ks.forEach((k) => { const x = Object.assign({}, m[k]); delete x._o; o[k] = x; });
    out[c] = o;
  });
  return out;
}
function sameCourse(m: any, lc: string) {
  const me = m && m[lc]; if (!me || !me.next) return m;
  const mine = Object.keys(me.books || {}); if (!mine.length) return m;
  const out: Record<string, any> = {}; Object.keys(m).forEach((k) => {
    const b = Object.keys(m[k].books || {});
    if (k === lc || !m[k].next || !b.length || b.some((x) => mine.indexOf(x) > -1)) out[k] = m[k];
  });
  return out;
}
function owner(m: any, lc: string) {
  const ks = Object.keys(m || {}); if (!ks.length) return { mine: true } as any;
  const main = ks.slice().sort((a, b) => (m[b].past - m[a].past) || String(m[b].last).localeCompare(String(m[a].last)) || String(m[a].next || "9").localeCompare(String(m[b].next || "9")))[0];
  const me = m[lc], gone = main !== lc && !(me && me.next);
  return { mine: main === lc, gone, by: m[main].name, lastMine: me ? me.last : "" };
}
function fbMonthKey(now: number) {
  const n = parts(loc(now)), d = new Date(Date.UTC(n.y, n.m - 1 + (n.d >= FB_ROLLOVER_DAY ? 1 : 0), 1, 12));
  return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1);
}
function fbTurn(H: any[] | null, m: any, lc: string, o: any, inActive: any, now: number) {
  const dflt = o.mine ? "" : o.by;
  const act = Object.keys(m || {}).filter((k) => (m[k].next || m[k].past > 0) && inActive[k]);
  if (act.length < 2 || act.indexOf(lc) < 0) return dflt;
  if (!H) return dflt;
  const mo = fbMonthKey(now), first = (s: any) => String(s || "").trim().split(/\s+/)[0].toLowerCase();
  const cur = H.find((x) => String(x.month) === mo && x.teacher);
  if (cur) { const tt = first(cur.teacher); return act.indexOf(tt) > -1 ? m[tt].name : dflt; }
  const last = H.find((x) => String(x.month) < mo && x.teacher); if (!last) return dflt;
  const lt = first(last.teacher), others = act.filter((k) => k !== lt);
  if (act.indexOf(lt) < 0 || !others.length) return dflt;
  others.sort((a, b) => m[b].past - m[a].past);
  return m[others[0]].name;
}
function peerYm(r: any) {
  const raw = String(r && r.month0 != null ? r.month0 : r && r.month || ""), d = String(r && r.at || "").slice(0, 10), gid = (String(r && r.id || "").match(/^PR-(\d{12})/) || [])[1] || "";
  if (/^\d{4}-\d{2}$/.test(raw) && (gid >= PEER_PICK_SINCE || raw !== d.slice(0, 7))) return raw;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return raw;
  const y = +d.slice(0, 4), m = +d.slice(5, 7);
  if (+d.slice(8, 10) < 15) { const q = new Date(Date.UTC(y, m - 2, 15, 12)); return q.getUTCFullYear() + "-" + p2(q.getUTCMonth() + 1); }
  return d.slice(0, 7);
}
const lgaT = (r: any[]) => ({
  date: isD(cell(r, 0)) ? String(cell(r, 0)).slice(0, 10) : String(cell(r, 0)), time: hmOf(cell(r, 3)),
  status: cell(r, 6), mins: cell(r, 5), proof: cell(r, 7), note: cell(r, 8), device: cell(r, 9), ip: cell(r, 10), net: cell(r, 11), speed: cell(r, 12),
  type: cell(r, 13) || "Day", cls: String(cell(r, 14) || "").split(" · ")[0], place: cell(r, 15) || "", map: cell(r, 16) || "",
});
// mergePay_ (one line per month; parts when a month has two rates)
function mergePay(pay: any[]) {
  const by: Record<string, any> = {}, out: any[] = [];
  pay.forEach((p) => {
    const q = by[p.m];
    if (!q) { by[p.m] = Object.assign({}, p, { parts: p._parts || [{ units: p.units, rate: p.rate }], allPaid: p.status === "Paid" }); out.push(by[p.m]); return; }
    ["units", "lessonPay", "bonus", "deduct", "gov", "base", "net"].forEach((k) => q[k] = Math.round((q[k] + p[k]) * 100) / 100);
    q.parts = q.parts.concat(p._parts || [{ units: p.units, rate: p.rate }]); q.allPaid = q.allPaid && p.status === "Paid";
    if (p.paidOn && (!q.paidOn || p.paidOn > q.paidOn)) q.paidOn = p.paidOn;
  });
  out.forEach((q) => { if (!q.allPaid) { q.paidOn = null; q.status = "Pending"; } else q.status = "Paid"; if (q.parts.length < 2) delete q.parts; delete q.allPaid; delete q._parts; });
  return out;
}

async function build(name: string) {
  const t0 = Date.now(), nm = String(name).trim(), lc = String(name).toLowerCase().trim();
  const m1 = loc(Date.now()).slice(0, 8) + "01";   // this calendar month (Manila), as T-DASH's CURRENT columns
  const [SR, TP, PCR] = await Promise.all([db.rpc("coe_tchpage_src", { p_name: nm }), db.rpc("coe_tpay", { p_name: nm }), db.rpc("coe_pay_calc", { p_month: m1 })]);
  if (SR.error) throw new Error("src: " + SR.error.message);
  const X = SR.data || {}, now = Date.now();
  const todayS: string = X.today || loc(now).slice(0, 10), today = ms(todayS + "T00:00:00"), monthStart = ms(todayS.slice(0, 8) + "01T00:00:00");

  // ── ACTIVE ──
  const head = (X.active_head || []).map((x: any) => S(x).trim());
  const A = (label: string, fb: number) => { const i = head.indexOf(label); return i > -1 ? i : fb; };
  const iCode = A("STUDENTS CODE", 0), iName = A("NAME", 1), iCn = A("CHINESE NAME", 2), iT = A("TEACHER", 3), iLeft = A("TOTAL AVAILABLE", 46), iDone = A("TOTAL FINISHED LESSONS", 45);
  const K = (() => { const i = head.map((x: string) => x.toUpperCase()).indexOf("SUB CLASS"); return i >= 44 ? i - 44 : 0; })();   // aK_()
  const act: any[][] = X.active || [];
  const leftByCode: Record<string, any> = {};
  act.forEach((r) => { if (/^ST-/.test(S(cell(r, iCode))) && cell(r, iLeft) !== "") leftByCode[S(cell(r, iCode))] = cell(r, iLeft); });

  const TM = tmapOf(X.tmap);
  // teachingNow_: today's DAILY tab (code, teachers) + the calendar map
  const TN: Record<string, any> = {}, addTN = (c: string, x: any) => { x = String(x || "").trim().toLowerCase(); if (c && x) (TN[c] = TN[c] || {})[x] = 1; };
  (X.daily || []).forEach((r: any[]) => { const c = S(cell(r, 0)).trim(); if (/^ST-/.test(c)) String(cell(r, 1) || "").split(/[,/&+]| and /).forEach((x) => addTN(c, x)); });
  Object.keys(TM).forEach((c) => Object.keys(TM[c]).forEach((x) => addTN(c, x)));

  // liveGap_: classes that ended since S-MONTHLY's last update (first teacher; trials and cancelled never count)
  const sync = smSync(X.sm || [], now), gap: Record<string, number> = {};
  let GE: any[] = X.gap || [];
  const d0 = ms(loc(sync).slice(0, 10) + "T00:00:00");
  if (d0 < today - 7 * 864e5) {   // an old sync: read those days too
    const { data } = await db.from("classes").select("data,day").gte("day", loc(d0).slice(0, 10)).lte("day", loc(d0 + 3 * 864e5).slice(0, 10)).order("starts_at");
    GE = (data || []).filter((x: any) => S((x.data.teachers || [])[0]).toLowerCase() === lc).map((x: any) => Object.assign({}, x.data, { day: x.day }));
  }
  for (let d = d0, k = 0; d <= now && k < 4; d += 864e5, k++) {
    const ds = loc(d).slice(0, 10);
    GE.filter((e) => e.day === ds).forEach((e) => {
      if (e.cancelled || !e.code || isTrialTitle(e.title)) return;
      const en = Date.parse(e.end); if (en <= sync || en > now) return;
      const u = (en - Date.parse(e.start)) / 6e4 <= 30 ? 0.5 : 1, c = String(e.code).toUpperCase(), tt = String((e.teachers || [])[0] || "").toLowerCase();
      gap[c + "|" + tt] = (gap[c + "|" + tt] || 0) + u;
    });
  }

  const students: any[] = [], seen: Record<string, number> = {};
  act.forEach((r) => {
    const code = S(cell(r, iCode)), cal = TM[code] && TM[code][lc];
    if (!/^ST-/.test(code) || !(nameIn(cell(r, iT), lc) || (cal && cal.next))) return;
    const shared = cell(r, 50 + K) || "";
    let left = cell(r, iLeft);
    if (left === "" && shared) left = leftByCode[shared] !== undefined ? leftByCode[shared] : "";
    if (left !== "" && Number(left) <= 0) return;
    if (cell(r, 47 + K) !== true && !(TN[code] && TN[code][lc])) return;
    if (seen[code]) return; seen[code] = 1;
    const gp = shared ? 0 : (gap[code.toUpperCase() + "|" + lc] || 0);
    const lv = left === "" ? null : Math.max(0, Math.round((Number(left) - gp) * 10) / 10);
    students.push({
      code, name: S(cell(r, iName)), cn: String(cell(r, iCn) || ""), left: lv === null || isNaN(lv) ? null : lv,
      shared: !!shared, done: Math.round(((Number(cell(r, iDone)) || 0) + gp) * 10) / 10, start: dOf(cell(r, 48 + K)), deadline: dOf(cell(r, 49 + K)), today: gp,
    });
  });

  const books: Record<string, string> = {};   // bookMap_
  (X.daily || []).forEach((r: any[]) => { if (/^ST-/.test(S(cell(r, 0))) && cell(r, 2)) books[S(cell(r, 0))] = String(cell(r, 2)); });
  students.forEach((s) => { if (books[s.code]) s.book = books[s.code]; });

  const LN = X.lastnote || {};
  students.forEach((s) => {
    const r = LN[s.code];
    s.note = r ? { by: cell(r, 2), date: dOf(cell(r, 1)) || String(cell(r, 1)), ended: cell(r, 5), next: cell(r, 6), homework: cell(r, 7), eventId: String(cell(r, 8) || ""), obs: String(cell(r, 9) || ""), skills: String(cell(r, 10) || ""), at: hmOf(cell(r, 0)) } : null;
  });

  const lastCheck: Record<string, string> = {};
  (X.pr || []).forEach((r: any[]) => { const c = cell(r, 1), dt = isD(cell(r, 0)) ? String(cell(r, 0)) : null; if (c && dt && (!lastCheck[c] || ms(dt) > ms(lastCheck[c]))) lastCheck[c] = dt; });
  students.forEach((s) => {
    const lc2 = lastCheck[s.code];
    s.lastCheck = lc2 ? lc2.slice(0, 10) : null;
    const startD = s.start ? Date.parse(s.start) : null, since = lc2 ? ms(lc2) : startD;
    s.feedbackDue = !!since && (today - since) / 864e5 >= CFG.FEEDBACK_DAYS;
  });
  students.sort((a, b) => a.name.localeCompare(b.name));

  const moved: any[] = [], actT: Record<string, any> = {}, FB = X.fb || {};
  act.forEach((r) => { const c = S(cell(r, iCode)); if (!/^ST-/.test(c)) return; String(cell(r, iT) || "").toLowerCase().split(/[,/&+]| and /).forEach((x) => { x = x.trim(); if (x) (actT[c] = actT[c] || {})[x] = 1; }); });
  const hist = (code: string) => { const L = FB[code]; if (!Array.isArray(L)) return null;
    return L.filter((x: any) => x.month || x.total).sort((a: any, b: any) => String(b.month).localeCompare(String(a.month)) || String(b.submitted).localeCompare(String(a.submitted))); };
  for (let i = students.length - 1; i >= 0; i--) {
    const s = students[i], mm = sameCourse(TM[s.code], lc), o = owner(mm, lc);
    if (o.gone) { s.nowWith = o.by; s.lastMine = o.lastMine; moved.unshift(s); students.splice(i, 1); }
    else { const g = fbTurn(hist(s.code), mm, lc, o, actT[s.code] || {}, now); if (g && g.toLowerCase() !== lc) s.fbBy = g; }
  }

  // ── TC&SUB special classes this month + "trial report missing" ──
  const tc: any[][] = X.tc || [], tr: any[][] = X.tr || [];
  const reported: Record<string, number> = {};
  tr.forEach((r) => { if (isD(cell(r, 0))) reported[String(cell(r, 0)).slice(0, 10) + "|" + S(cell(r, 1)).trim().toLowerCase()] = 1; });
  (X.trp || []).forEach((k: string) => { reported[k] = 1; });
  Object.keys(X.trredo || {}).forEach((k) => { let R: any = X.trredo[k]; if (typeof R === "string") { try { R = JSON.parse(R); } catch (_e) { R = {}; } } if (!R || !R.doneAt) delete reported[k]; });
  const REP17: Record<string, number[]> = {};
  tr.forEach((r) => { if (!isD(cell(r, 0))) return; const cd = cell(r, 2); if (cd) (REP17[String(cd).trim().toUpperCase()] = REP17[String(cd).trim().toUpperCase()] || []).push(ms(cell(r, 0))); });
  const trNear17 = (r: any[]) => (REP17[String(cell(r, 3) || "").trim().toUpperCase()] || []).some((x) => Math.abs(x - ms(cell(r, 0))) < 10 * 864e5);
  const special: any[] = [], typeByEvent: Record<string, any> = {};
  tc.forEach((r) => {
    if (cell(r, 12)) typeByEvent[S(cell(r, 12))] = cell(r, 2);
    if (!isD(cell(r, 0)) || !nameIn(cell(r, 5), lc) || ms(cell(r, 0)) < monthStart) return;
    const day = String(cell(r, 0)).slice(0, 10);
    special.push({
      date: day, time: hmOf(cell(r, 0)), type: cell(r, 2), code: cell(r, 3), student: cell(r, 4), book: cell(r, 6), cefr: cell(r, 7), units: cell(r, 8), status: cell(r, 9),
      reportMissing: cell(r, 2) === "Trial" && day <= todayS && !trNear17(r) && !/cancel/i.test(String(cell(r, 9))) && !reported[day + "|" + S(cell(r, 4)).trim().toLowerCase()],
    });
  });
  special.sort((a, b) => b.date.localeCompare(a.date));

  // ── schedule (7 days) ──
  const nameByCode: Record<string, string> = {}; students.forEach((s) => nameByCode[s.code] = s.name);
  const teacherByCode: Record<string, string> = {};
  act.forEach((r) => { const c = S(cell(r, iCode)); if (!/^ST-/.test(c)) return; if (!nameByCode[c]) nameByCode[c] = S(cell(r, iName)); teacherByCode[c] = (teacherByCode[c] ? teacherByCode[c] + "," : "") + String(cell(r, iT) || ""); });
  const schedule: any[] = [];
  for (let k = 0; k < CFG.SCHEDULE_DAYS; k++) {
    const ds = loc(today + k * 864e5).slice(0, 10);
    (X.sched || []).filter((e: any) => e.day === ds).forEach((e: any) => {
      if (!(e.teachers || []).includes(lc)) return;
      const title = S(e.title), code = e.code || (title.match(/ST-\d{4}-\d{3}/) || [""])[0];
      let type = typeByEvent[e.id] || (hasWord(title, CFG.TRIAL_WORDS) || isTrialTitle(title) ? "Trial" : hasWord(title, CFG.SUB_WORDS) ? "Sub" : "");
      if (!type) type = (teacherByCode[code] && !nameIn(teacherByCode[code], lc)) ? "Sub" : (!teacherByCode[code] && code) ? "Trial" : "Regular";
      schedule.push({ id: e.id, day: ds, start: e.start, end: e.end, title, code, student: e.student || nameByCode[code] || "", book: e.book, meet: e.meet, type, cancelled: !!e.cancelled, why: e.why || "", mv: e.mv || null });
    });
  }

  // ── me: T-DASH (code, active students, this month's units and pay) + the database rank ──
  const me: any = { name };
  (X.tdash || []).forEach((r: any[]) => {
    if (S(cell(r, 1)).trim().toLowerCase() === lc) Object.assign(me, {
      code: cell(r, 0), lifetime: num(cell(r, 2)), activeStudents: num(cell(r, 4)), rank: cell(r, 6), rate: num(cell(r, 7)), rankDate: dOf(cell(r, 8)),
      nowReg: num(cell(r, 18)), nowTrial: num(cell(r, 19)), nowSub: num(cell(r, 20)), nowPay: num(cell(r, 22)),
    });
  });
  const RC = X.rank;
  if (RC) {
    if (S(RC.rank).trim() || !me.rank) me.rank = S(RC.rank).trim();
    me.rate = num(RC.rate); me.lifetime = r1(num(RC.lifetime));
    me.rankDate = /^\d{4}-\d\d-\d\d$/.test(S(RC.rank_date)) ? S(RC.rank_date) : null;
  }
  // this month's units and pay from the database pay calculation (coe_pay_calc, the same numbers as Payroll and the teacher's Pay screen).
  // Google's nowPay (T-DASH MONTHLY PAY) is regular units x rate; the app adds nowTrial x rate (nowPayOf), so nowPay = lesson pay - trial x rate
  // makes the screen's "pay so far" = lesson pay (regular + trial + substitute, at the rates counted) + this month's bonus - deductions.
  let nowSrc = "T-DASH";
  if (PCR && !PCR.error && Array.isArray(PCR.data)) {
    const PC = PCR.data.find((x: any) => S(x.teacher).trim().toLowerCase() === lc);
    me.nowReg = PC ? r1(num(PC.reg)) : 0; me.nowTrial = PC ? r1(num(PC.trial)) : 0; me.nowSub = PC ? r1(num(PC.sub)) : 0;
    me.nowPay = PC ? Math.round((num(PC.lesson_pay) - me.nowTrial * num(me.rate)) * 100) / 100 : 0;
    nowSrc = PC ? "database (coe_pay_calc " + m1.slice(0, 7) + ", lesson pay " + num(PC.lesson_pay) + ")" : "database (no pay line this month)";
  }

  // ── pay: the database (coe_tpay), in Google's shape ──
  const TPd = TP && !TP.error ? TP.data : null, curM = todayS.slice(0, 7);
  let pay = ((TPd && TPd.pay) || []).filter((p: any) => S(p.m) <= curM).map((p: any) => ({
    month: MO3[+S(p.m).slice(5, 7) - 1] + " " + S(p.m).slice(0, 4), m: p.m, units: num(p.units), rate: num(p.rate), lessonPay: num(p.lessonPay), bonus: num(p.bonus), deduct: num(p.deduct),
    gov: num(p.gov), base: num(p.base), net: num(p.net), status: p.status === "Paid" ? "Paid" : "Pending", paidOn: p.paidOn || null,
    _parts: Array.isArray(p.parts) && p.parts.length > 1 ? p.parts.map((x: any) => ({ units: num(x.units), rate: num(x.rate) })) : null,
  }));
  pay.sort((a: any, b: any) => b.m.localeCompare(a.m) || b.rate - a.rate); pay = mergePay(pay);   // a month with two pay rows: the higher rate first (deterministic)

  // ── adj: ACTIONS of the last 90 days ──
  const adj: any[] = [], since90 = today - 90 * 864e5;
  let monthBonus = 0, monthDeduct = 0;
  (X.actions || []).forEach((r: any[]) => {
    const dt = isD(cell(r, 3)) ? ms(cell(r, 3)) : null;
    if (!dt || dt < since90 || S(cell(r, 7)).trim().toLowerCase() !== lc) return;
    const plus = num(cell(r, 15)), minus = num(cell(r, 16));
    if (dt >= monthStart) { monthBonus += plus; monthDeduct += minus; }
    const by = (String(cell(r, 17) || "").match(/via app by (.+)$/) || [])[1] || "";
    adj.push({
      date: String(cell(r, 3)).slice(0, 10), type: cell(r, 6), subject: cell(r, 1), student: S(cell(r, 8)).replace(/\n/g, " · "),
      plus, minus, points: num(cell(r, 14)), cond: String(cell(r, 9) || ""), by, detail: String(cell(r, 17) || "").replace(/ · (PEN|INC)-\d+.*$/, ""), id: cell(r, 0),
    });
  });
  adj.sort((a, b) => b.date.localeCompare(a.date));
  me.monthBonus = monthBonus; me.monthDeduct = monthDeduct;

  // ── peer reviews assigned to this teacher (T-PEER) ──
  const peer = (X.peer || []).filter((r: any[]) => cell(r, 0)).map((r: any[], i: number) => ({
    id: S(cell(r, 0)), row: i + 2, at: isD(cell(r, 1)) ? String(cell(r, 1)).slice(0, 10) + " " + hmOf(cell(r, 1)) : S(cell(r, 1)),
    month0: isD(cell(r, 2)) ? String(cell(r, 2)).slice(0, 7) : S(cell(r, 2)),
    evaluator: S(cell(r, 3)), teacher: S(cell(r, 4)), student: S(cell(r, 5)), code: S(cell(r, 6)),
    date: isD(cell(r, 7)) ? String(cell(r, 7)).slice(0, 10) : String(cell(r, 7) || "").slice(0, 10), time: isD(cell(r, 8)) ? hmOf(cell(r, 8)) : String(cell(r, 8) || ""),
    duration: S(cell(r, 9)), video: S(cell(r, 10)), status: S(cell(r, 11)), by: S(cell(r, 12)),
    sub: isD(cell(r, 13)) ? String(cell(r, 13)).slice(0, 10) + " " + hmOf(cell(r, 13)) : String(cell(r, 13) || ""), total: cell(r, 14), pct: cell(r, 15), note: String(cell(r, 16) || ""),
  })).map((x: any) => (x.month = peerYm(x), x)).filter((x: any) => x.status === "Assigned" && x.evaluator.toLowerCase() === lc);

  // ── logsAll_: time-ins (newest 400 rows, 30 per teacher) and class notes (newest 600 rows, 40 per teacher) ──
  const timeIns = (X.timeins || []).slice().sort((a: any[], b: any[]) => tv(cell(b, 3)) - tv(cell(a, 3))).slice(0, 30).map(lgaT);
  const notes = (X.notes || []).slice().sort((a: any[], b: any[]) => tv(cell(b, 0)) - tv(cell(a, 0))).slice(0, 40)
    .map((r: any[]) => ({ date: dOf(cell(r, 1)) || String(cell(r, 1)), code: cell(r, 3), student: cell(r, 4), ended: cell(r, 5), next: cell(r, 6), homework: cell(r, 7) }));

  return {
    me, students, moved, peer, special: special.slice(0, 40), schedule, pay: pay.slice(0, 12), adj: adj.slice(0, 30),
    built: new Date().toISOString(), today: todayS, timeIns, notes,
    _src: { db: true, at: new Date().toISOString(), ms: Date.now() - t0, rank: RC ? "database (coe_rank_cur)" : "T-DASH", pay: TPd ? "database (coe_tpay)" : "none",
      now: nowSrc, rankDateText: RC ? S(RC.rank_date) : null, waiting: RC ? RC.blocked || null : null, sync: loc(sync), daily: X.daily_tab || null },
  };
}

// ── comparison with Google's saved answers: keyed list diffs ──
const KEYS: Record<string, (x: any) => string> = {
  students: (x) => x.code, moved: (x) => x.code, schedule: (x) => x.id + "|" + x.start, special: (x) => x.date + " " + x.time + " " + x.code + " " + x.type,
  adj: (x) => S(x.id), pay: (x) => x.m, peer: (x) => x.id, timeIns: (x) => x.date + " " + x.time + " " + x.type, notes: (x) => x.date + " " + x.code,
};
function diffVal(a: any, b: any, path: string, out: string[]) {
  if (out.length > 400) return;
  if (JSON.stringify(a) === JSON.stringify(b)) return;
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => diffVal(a[k], b[k], path + "." + k, out)); return;
  }
  out.push(path + ": db " + (JSON.stringify(a) ?? "undefined").slice(0, 140) + " · google " + (JSON.stringify(b) ?? "undefined").slice(0, 140));
}
function compare(a: any, g: any) {
  const out: string[] = [];
  new Set([...Object.keys(a), ...Object.keys(g)]).forEach((k) => {
    if (k === "_src" || k === "built") return;
    const fk = KEYS[k];
    if (fk && Array.isArray(a[k]) && Array.isArray(g[k])) {
      const A = new Map(a[k].map((x: any) => [fk(x), x])), G = new Map(g[k].map((x: any) => [fk(x), x]));
      A.forEach((x, key) => { if (!G.has(key)) out.push(k + "[" + key + "]: only in db"); else diffVal(x, G.get(key), k + "[" + key + "]", out); });
      G.forEach((_x, key) => { if (!A.has(key)) out.push(k + "[" + key + "]: only in google"); });
      const oa = a[k].map(fk).filter((x: string) => G.has(x)).join("~"), og = g[k].map(fk).filter((x: string) => A.has(x)).join("~");
      if (oa !== og) out.push(k + ": order differs");
    } else diffVal(a[k], g[k], k, out);
  });
  return out;
}
async function check() {
  const { data: ks } = await db.from("docs").select("key,data,updated_at").like("key", "mgmt:mgmtTeacher|%");
  const res: any[] = [];
  for (const r of ks || []) {
    let nm = ""; try { nm = JSON.parse(String(r.key).slice("mgmt:mgmtTeacher|".length))[0]; } catch (_e) { continue; }
    const t0 = Date.now(), a = await build(nm), d = compare(a, r.data || {});
    res.push({ teacher: nm, google_at: r.updated_at, ms: Date.now() - t0, n: d.length, diffs: d });
  }
  return { ok: true, at: new Date().toISOString(), teachers: res.length, same: res.filter((x) => !x.n).length, res };
}

const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(x: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)); return Array.from(new Uint8Array(b)).map((c) => c.toString(16).padStart(2, "0")).join(""); }

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  try {
    if (b.op === "check" && b.key) {   // the release check: a one-time key kept in docs 'sys:tchpagecheck'
      const { data: kk } = await db.from("docs").select("data").eq("key", "sys:tchpagecheck").maybeSingle();
      if (!kk || !kk.data || !kk.data.key || kk.data.key !== String(b.key)) return out({ ok: false, error: "AUTH" }, 401);
      if (b.name) { const t0 = Date.now(), a = await build(String(b.name)); return out({ ok: true, data: a, ms: Date.now() - t0 }); }
      return out(await check());
    }
    const token = String(b.token || "");
    if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
    const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
    if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
    if (s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 403);
    if (b.op === "teacher") {
      const name = String(b.name || "").trim();
      if (!name) return out({ ok: false, error: "name" }, 400);
      const t0 = Date.now(), a = await build(name);
      return out({ ok: true, data: a, ms: Date.now() - t0 });
    }
    if (b.op === "check") return out(await check());
    return out({ ok: false, error: "unknown op" }, 400);
  } catch (e) { return out({ ok: false, error: "db", why: String((e as Error).message || e) }, 500); }
});
