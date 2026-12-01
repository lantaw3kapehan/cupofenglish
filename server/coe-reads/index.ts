// CupOfEnglish · coe-reads (5 Nov 2026, release 1785): the screens whose saves are already database-first (coe_dbf_* triggers)
// now also READ from those tables instead of Google / the sheet copies. Each op answers the SAME JSON as the Google function.
//   agreemap (mgmtAgreeMap) · agree {q} (mgmtAgree)            ← coe_agree (+ coe_students, ACTIVE via coe_lists_active)
//   profiles (mgmtProfiles)                                    ← coe_tprofile (photo id / QR from Google's last copy while a new photo is in Drive)
//   enqlist (mgmtEnqList)                                      ← coe_enquiries
//   availall {names} · avail {teacher, days} · tavail {days}   ← coe_avail + the class table
//   notecomments {code} (tNoteComments) · mycomments (tMyComments) ← coe_note_comments
//   fixignored (mgmtFixIgnored)                                ← coe_fix_flags ∪ Google's last copy (flags set before 4 Nov live only in Google)
//   qalast {teacher} (mgmtQaLast, President)                   ← coe_qa
//   trials (mgmtTrials) · payready (mgmtPayReady) · tpayready {as?} (tPayReady) · paynudge {names} (mgmtPayNudge): coe-lists' answer with the
//     parts it still took from Google's last answers worked out here: "Redo asked" / "Sending" (sys:trstate = Google's trredo:/trp: properties,
//     pushed on every trial-report / redo save, + redo saves queued since), the Operations items fol / ren / late / fix (sys:todaydb,
//     trial follow-ups, ACTIVE RENEWAL STATUS, T-TIMEIN + queued decideLate) and the pay reminder (docs sys:pnudge).
//     Still from Google's last list: the class videos without a link in last month's DAILY tab (HYPERLINK / rich-text links are not copied).
// The tables are read through coe_reads_rows() (SECURITY DEFINER, read-only, service role only). { ok:false, fallback:true } → the app asks Google as before. Read-only, except op paynudge (docs sys:pnudge).
// op check {key}: compares every op with Google's saved answers (docs '<scope>:<fn>|<args>'); one-time key in docs 'sys:readscheck'.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const QA_DOMAINS = ["Instructional Effectiveness & Critical Thinking", "Communication", "Learner Engagement & Collaboration", "Adaptability & Creativity", "Professional Practice"];
const QA_STD = ["", "Does Not Meet Standard", "Needs Improvement", "Developing", "Meets Standard", "Exceeds Standard"];
const s = (x: any) => x === null || x === undefined ? "" : String(x);
const num = (x: any) => { const n = Number(x); return isFinite(n) ? n : 0; };
const loc = (t: number) => new Date(t + 8 * 3600e3).toISOString().slice(0, 19);            // Manila local yyyy-MM-ddTHH:mm:ss
const manila = () => loc(Date.now());
const tsOf = (x: any) => { const t = Date.parse(s(x)); return isFinite(t) ? t : NaN; };
const ymdHm = (x: any) => { const t = tsOf(x); return isNaN(t) ? s(x) : loc(t).slice(0, 16).replace("T", " "); };   // fmt_(d,'yyyy-MM-dd HH:mm')
const isD = (x: any) => typeof x === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(x);   // a sheet date cell (Manila)
const ms = (x: string) => Date.parse(x + "+08:00");

async function all(table: string, cols: string, f?: (q: any) => any) {
  const out: any[] = [];
  for (let from = 0; from < 50000; from += 1000) {
    let q = db.from(table).select(cols); if (f) q = f(q);
    const { data, error } = await q.range(from, from + 999); if (error) throw new Error(table + ": " + error.message);
    out.push(...(data || [])); if (!data || data.length < 1000) break;
  }
  return out;
}
async function tbl(table: string) {   // the database-first tables are closed: read through coe_reads_rows() (read-only, service role only)
  const { data, error } = await db.rpc("coe_reads_rows", { p_table: table }); if (error) throw new Error(table + ": " + error.message); return Array.isArray(data) ? data : [];
}
async function doc(key: string) { const { data } = await db.from("docs").select("data,updated_at").eq("key", key).maybeSingle(); return data ? { data: data.data, at: String(data.updated_at) } : null; }
async function gDoc(fn: string, args: any[]) {   // Google's last saved answer (management or President copy, the newer)
  const a = JSON.stringify(args), [m, p] = await Promise.all([doc("mgmt:" + fn + "|" + a), doc("pres:" + fn + "|" + a)]);
  return m && p ? (Date.parse(m.at) >= Date.parse(p.at) ? m : p) : (m || p);
}
const bySheet = (a: any, b: any) => ((a.sheet_r ?? 1e9) - (b.sheet_r ?? 1e9)) || (Number(a.id) - Number(b.id));   // sheet order; app rows appended at the end

// ── agrAll_ (S-AGREE → coe_agree) ──
async function agrAll() {
  const R = (await tbl("coe_agree")).sort(bySheet);
  return R.filter((r) => s(r.how)).map((r) => ({ at: ymdHm(r.at), code: s(r.code).trim().toUpperCase(), name: s(r.name), how: s(r.how), by: s(r.by_name), note: s(r.note), file: s(r.file), key: s(r.trial_key) }));
}
async function agreeMap() {
  const A = await agrAll(), codes: any = {}, keys: any = {}, names: any = {};
  A.forEach((x) => { if (x.code) codes[x.code] = x; if (x.key) keys[x.key] = x; if (x.name) names[x.name.trim().toLowerCase()] = x; });
  return { ok: true, codes, keys, names };
}
async function agree(q: any) {
  q = q || {}; const code = s(q.code).trim().toUpperCase(), key = s(q.key), out: any = { ok: true, code, name: s(q.name), cn: "", pkg: 0 };
  if (/^ST-\d{4}-\d{3}$/.test(code)) {
    const { data: st } = await db.from("coe_students").select("data,app,sheet_r").eq("code", code).is("removed_at", null).order("sheet_r", { ascending: true }).limit(1);
    const x = st && st[0];
    if (x && Array.isArray(x.data)) { const r = x.data.slice(), app = x.app || {}; if (app["1"] !== undefined) r[1] = app["1"];
      out.name = s(r[2] || out.name).trim(); out.cn = s(r[1]).trim(); out.pkg = num(r[17]); out.city = s(r[9]).trim(); }
    try { const { data: a } = await db.rpc("coe_lists_active"); const C: any = {}; (a.cols || []).forEach((c: string, i: number) => C[c] = i);
      const rows = (a.rows || []).filter((r: any[]) => s(r[C.code]).toUpperCase() === code && r[C.enrolled] !== "" && r[C.enrolled] != null).sort((x: any[], y: any[]) => s(y[C.start]).localeCompare(s(x[C.start])));
      if (rows.length) out.pkg = num(rows[0][C.enrolled]) || out.pkg; } catch (_e) { /* as Google: keep the DATABASE number */ }
  }
  out.list = (await agrAll()).filter((x) => (code && x.code === code) || (key && x.key === key)).reverse();
  return out;
}

// ── mgmtProfiles (T-PROFILE → coe_tprofile) ──
async function profiles() {
  const [R, G] = await Promise.all([tbl("coe_tprofile"), gDoc("mgmtProfiles", [])]);
  const gp = (G && G.data && G.data.profiles) || {}, out: any = {};
  R.sort((a, b) => Number(a.id) - Number(b.id)).forEach((r) => { const t = s(r.teacher).trim(); if (!t) return; const lc = t.toLowerCase();
    const photo = s(r.photo) || (r.photo_pending && gp[lc] ? s(gp[lc].photo) : "");   // a new photo: Google keeps it in Drive and its id arrives with Google's copy
    out[lc] = { teacher: t, sub: s(r.subtitle), creds: s(r.credentials), skills: s(r.specialties), mix: s(r.teaching_mix), style: s(r.classroom_style), photo, at: r.updated ? ymdHm(r.updated) : "", by: s(r.by_name) }; });
  return { data: { ok: true, profiles: out, qr: s(G && G.data && G.data.qr) }, src: { profiles: "coe_tprofile", qr: "Google's last copy (script property)" } };
}

// ── mgmtEnqList (S-ENQUIRIES → coe_enquiries): newest first like the sheet (a new enquiry is inserted at row 2) ──
async function enqList() {
  const R = await tbl("coe_enquiries");
  const fresh = R.filter((r) => r.sheet_r == null).sort((a, b) => (tsOf(b.logged_at) - tsOf(a.logged_at)) || (Number(b.id) - Number(a.id)));
  const rows = fresh.concat(R.filter((r) => r.sheet_r != null).sort(bySheet)).slice(0, 600).filter((r) => s(r.enq_id))
    .map((r) => ({ id: s(r.enq_id), at: r.logged_at ? ymdHm(r.logged_at) : "", by: s(r.by_name), name: s(r.name), wechat: s(r.wechat), age: s(r.age), prog: s(r.program), level: s(r.level_goal),
      src: s(r.source), st: s(r.status) || "New", note: s(r.note), sent: s(r.sent), up: r.updated ? ymdHm(r.updated) : "", trial: s(r.trial), details: s(r.details) }));
  return { ok: true, rows };
}

// ── open times (T-AVAIL → coe_avail) + classes of the next days (class table) ──
async function avAll() {
  const R = (await tbl("coe_avail")).sort(bySheet), out: any = {};
  R.forEach((r) => { const t = s(r.teacher).trim(); if (!t) return; const u = tsOf(r.updated), L = isNaN(u) ? "" : loc(u);
    out[t.toLowerCase()] = { days: [r.mon, r.tue, r.wed, r.thu, r.fri, r.sat, r.sun].map((x) => s(x).replace(/\s+/g, "")),
      at: L ? (+L.slice(5, 7)) + "/" + (+L.slice(8, 10)) + "/" + L.slice(0, 4) : "", ms: isNaN(u) ? null : u, by: s(r.by_name) }; });   // the sheet shows UPDATED as M/d/yyyy
  return out;
}
async function classDays(days: number) {
  const today = manila().slice(0, 10), last = new Date(Date.parse(today + "T00:00:00Z") + (days - 1) * 864e5).toISOString().slice(0, 10);
  const rows = await all("classes", "day,starts_at,id,data", (q) => q.gte("day", today).lte("day", last).order("day").order("starts_at").order("id"));
  return { from: today, rows };
}
const busyOf = (rows: any[], lc: string) => { const b: any[] = []; rows.forEach((x: any) => { const e = x.data || {}; if (!e.cancelled && (e.teachers || []).indexOf(lc) >= 0) b.push({ s: e.start, e: e.end, who: e.student || e.title }); }); return b; };
async function avail(teacher: string, days: any) {
  teacher = s(teacher).trim(); const lc = teacher.toLowerCase(), n = Math.max(1, Math.min(21, Number(days) || 21));
  const [A, C] = await Promise.all([avAll(), classDays(n)]), av = A[lc] || null;
  return { ok: true, teacher, days: av ? av.days : null, sug: null, at: av ? av.at : "", by: av ? av.by : "", from: C.from, busy: busyOf(C.rows, lc) };
}
async function availAll(names: any) {
  const [A, C] = await Promise.all([avAll(), classDays(21)]);
  const list = (Array.isArray(names) ? names : []).map((n: any) => s(n).replace(/^teacher\s+/i, "").trim()).filter((n: string, i: number, a: string[]) => n && a.indexOf(n) === i).slice(0, 40);
  return { ok: true, from: C.from, teachers: list.map((n: string) => { const lc = n.toLowerCase(), a = A[lc]; return { name: n, days: a ? a.days : null, at: a ? a.ms : null, busy: busyOf(C.rows, lc) }; }) };
}

// ── class-note comments (S-NOTE-COMMENTS → coe_note_comments) ──
const dMH = (t: number) => { const L = loc(t); return (+L.slice(8, 10)) + " " + MON[+L.slice(5, 7) - 1] + " " + L.slice(11, 16); };
async function ncRows() { return (await tbl("coe_note_comments")).sort(bySheet); }
const dayOf = (x: any) => { const v = s(x); return /^\d{4}-\d\d-\d\d/.test(v) ? v.slice(0, 10) : v; };
async function noteComments(code: string) {
  const since = loc(Date.now() - 75 * 864e5).slice(0, 10), out: any[] = [];
  (await ncRows()).slice(0, 2000).forEach((r) => { const d = dayOf(r.class_date); const t = tsOf(r.saved_at);
    if (s(r.student_code) === code && d >= since) out.push({ date: d, teacher: s(r.teacher), eventId: s(r.event_id), text: s(r.comment), by: s(r.by_name), at: isNaN(t) ? "" : dMH(t) }); });
  return { ok: true, comments: out };
}
async function myComments(name: string) {
  const since = loc(Date.now() - 14 * 864e5).slice(0, 10), out: any[] = [];
  (await ncRows()).slice(0, 600).forEach((r) => { const day = dayOf(r.class_date); if (s(r.teacher) !== name || day < since) return; const t = tsOf(r.saved_at), L = isNaN(t) ? "" : loc(t);
    out.push({ id: (isNaN(t) ? s(r.saved_at) : String(t)) + "|" + s(r.student_code), at: L ? L.slice(5, 7) + "/" + L.slice(8, 10) + " " + L.slice(11, 16) : "", date: day, code: s(r.student_code), student: s(r.student),
      eventId: s(r.event_id), text: s(r.comment), by: s(r.by_name) }); });
  return { ok: true, comments: out };
}
async function ownStudent(name: string, code: string) {   // a teacher sees comments of her own students only (as coe)
  const t = name.trim().toLowerCase(), c = code.trim().toUpperCase(); if (!t || !/^ST-\d{4}-\d{3}$/.test(c)) return false;
  const since = loc(Date.now() - 365 * 864e5).slice(0, 10);
  const { data, error } = await db.from("classes").select("id").eq("code", c).gte("day", since).contains("teachers", JSON.stringify([t])).limit(1);
  return !error && !!(data && data.length);
}

// ── mgmtFixIgnored (script properties fixign: / fixdone: → coe_fix_flags since the database-first saves) ──
async function fixIgnored() {
  const [F, G] = await Promise.all([tbl("coe_fix_flags"), gDoc("mgmtFixIgnored", [])]);
  const out: any = {}, now = Date.now(), g = (G && G.data) || {};
  Object.keys(g).forEach((k) => { if (k.indexOf("done:") === 0) { const d = g[k]; if (d && now - num(d.t) < 3 * 36e5) out[k] = d; } else out[k] = 1; });   // flags set before the database-first saves
  F.filter((x) => !x.removed_at).forEach((x) => { const k = s(x.flag_key);
    if (k.indexOf("fixign:") === 0) out[k.slice(7)] = 1;
    else if (k.indexOf("fixdone:") === 0) { const d = x.data || {}; if (now - num(d.t) < 3 * 36e5) out["done:" + k.slice(8)] = d; } });
  return { data: out, src: { flags: "coe_fix_flags + Google's last copy " + (G ? G.at : "none") } };
}

// ── mgmtQaLast (QA-DATA → coe_qa) ──
async function qaAll() {
  const R = await tbl("coe_qa"), t = (x: any) => s(x).trim();
  return R.map((x) => { const r = Array.isArray(x.row) ? x.row.slice() : []; while (r.length < 27) r.push(""); return r; }).filter((r) => t(r[2])).map((r) => {
    const sc = [7, 9, 11, 13, 15].map((j) => num(r[j]));
    const doms = QA_DOMAINS.map((n, i) => ({ name: n, score: sc[i], std: QA_STD[sc[i]] || "", comment: t(r[8 + i * 2]) }));
    const ok = sc.filter((x) => x > 0), avg = ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : 0;
    const per = isD(r[1]) ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][+r[1].slice(5, 7) - 1] + " " + r[1].slice(0, 4) : t(r[1]);
    return { ts: isD(r[0]) ? ms(r[0]) : 0, period: per, teacher: t(r[2]), date: isD(r[3]) ? r[3].slice(0, 10) : t(r[3]), obsDate: isD(r[4]) ? r[4].slice(0, 10) : t(r[4]), observed: t(r[5]), evaluator: t(r[6]),
      domains: doms, avg: Math.round(avg * 10) / 10, pct: Math.round(avg / 5 * 100), decision: t(r[17]).split(" — ")[0], decisionFull: t(r[17]),
      cont: t(r[18]), dev: t(r[19]), next: t(r[20]), evidence: t(r[21]), progress: t(r[22]), progressEv: t(r[23]), rec: t(r[24]), direction: t(r[25]), final: t(r[26]) };
  }).sort((a, b) => b.ts - a.ts);
}
async function qaLast(teacher: any) { const t = s(teacher).trim().toLowerCase(); return { ok: true, teacher, last: t ? ((await qaAll()).find((e) => e.teacher.toLowerCase() === t) || null) : null }; }

// ═════ trials / pay readiness: coe-lists' answer + the parts it took from Google's last answers ═════
const SB = Deno.env.get("SUPABASE_URL")!;
async function lists(token: string, body: any) {
  const r = await fetch(SB + "/functions/v1/coe-lists", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(Object.assign({ token }, body)) });
  const j = await r.json().catch(() => null); if (!j || !j.ok || j.data == null) throw new Error("coe-lists " + s(body.op) + ": " + s(j && (j.why || j.error))); return j;
}
const mf = (x: any) => { const t = tsOf(x); return isNaN(t) ? "" : loc(t).slice(0, 16).replace("T", " "); };
const cellv = (r: any[], j: number) => r && r[j] !== undefined && r[j] !== null ? r[j] : "";
async function loadTab(tab: string, lo = 1, hi = 1e9) {
  const v: any[][] = [];
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await db.from("sheet_rows").select("r,data").eq("tab", tab).gte("r", lo).lte("r", hi).order("r", { ascending: true }).range(from, from + 999);
    if (error) throw new Error("db " + tab); for (const x of data || []) v[x.r - 1] = Array.isArray(x.data) ? x.data : []; if (!data || data.length < 1000) break;
  }
  for (let i = 0; i < v.length; i++) if (!v[i]) v[i] = [];
  return v;
}
const tkey = (x: any) => x.date + "|" + s(x.student).trim().toLowerCase();
const baseStatus = (x: any) => x.sent ? "Sent" : x.pdf ? "Ready" : ((x.comm && !x.commZh) || (x.next && !x.nextZh)) ? "Translating" : "Making PDF";
async function trialsFix(D: any) {
  const since = loc(Date.now() - 45 * 864e5).slice(0, 10);
  const [ST, RW] = await Promise.all([doc("sys:trstate"), db.from("writes").select("args,who,status,created_at").eq("fn", "mgmtTrialReturn").neq("status", "error")
    .gte("created_at", new Date(Date.now() - 45 * 864e5).toISOString()).order("id", { ascending: true }).limit(500)]);
  const TS = ST && ST.data && ST.data.trp && ST.data.trredo ? ST.data : null; if (!TS) return { data: D, src: "coe-lists (no sys:trstate)" };
  const rows = (D.rows || []).filter((x: any) => !(x.status === "Sending" && !x.label)).map((x: any) => { const y = Object.assign({}, x); if (y.redo) { delete y.redo; y.status = baseStatus(y); } return y; });
  const have: Record<string, number> = {}; rows.forEach((x: any) => have[tkey(x)] = 1);
  const redo: Record<string, any> = Object.assign({}, TS.trredo), trp: Record<string, any> = Object.assign({}, TS.trp), stAt = Date.parse(ST!.at);
  if (!RW.error) (RW.data || []).forEach((w: any) => { if (Date.parse(w.created_at) <= stAt - 5 * 6e4) return;   // queued after Google's last push: Google sets trredo: and drops trp:
    const a = Array.isArray(w.args) ? w.args : [], x = rows.find((r: any) => r.label && r.label === s(a[1])), note = s(a[2]).trim().slice(0, 500); if (!x || note.length < 5) return;
    const k = tkey(x), R = { at: mf(w.created_at), by: s(w.who), note }; if (!redo[k] || s(redo[k].at) < R.at) { redo[k] = R; delete trp[k]; } });
  rows.forEach((x: any) => { const R = redo[tkey(x)]; if (!R || s(x.sub) > s(R.at)) return; x.redo = R; x.status = R.doneAt ? "Redone · updating" : "Redo asked"; });
  Object.keys(trp).forEach((k) => { const m = k.match(/^(\d{4}-\d{2}-\d{2})\|(.+)$/); if (!m || have[k] || m[1] < since) return; const x = trp[k] || {};
    rows.push({ label: "", date: m[1], time: x.time || "", teacher: x.by, student: x.student || m[2], code: x.code || "", total: x.total, cefr: x.cefr, sub: x.at, status: "Sending" }); });
  const wait = (D.wait || []).filter((x: any) => !trp[x.date + "|" + s(x.student).trim().toLowerCase()]);
  rows.sort((a: any, b: any) => (b.date + b.time).localeCompare(a.date + a.time));
  return { data: Object.assign({}, D, { rows, wait }), src: "coe-lists + sys:trstate " + ST!.at };
}
// tfuMap_ (as coe-lists trialfus): TR-DATA PICS column + queued mgmtTrialFu saves
const TFU_RE = /Follow-up(?:: (said yes, enrolling|Following up|Thinking it over|Unreachable|Not now)(?: \((.*?)\))?| cleared) (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) by (.+?)(?= · |$)/g;
async function tfuMap() {
  const [TR, W] = await Promise.all([tbl("coe_trials"), db.from("writes").select("args,who,status,created_at").eq("fn", "mgmtTrialFu").neq("status", "error").order("id", { ascending: true }).limit(5000)]);
  if (W.error) throw new Error("db writes");
  const ev: Record<string, any> = {}, put = (k: string, e: any) => { const o = ev[k]; if (!o || e.at > o.at || (e.at === o.at && e.src >= o.src)) ev[k] = e; };
  TR.map((x: any) => Array.isArray(x.row) ? x.row : []).forEach((r: any[]) => { if (!isD(r[2])) return; const k = String(r[2]).slice(0, 10) + "|" + s(r[5]).trim().split(/\s+/)[0].toLowerCase(), pics = s(cellv(r, 44));
    let m; TFU_RE.lastIndex = 0; while ((m = TFU_RE.exec(pics))) put(k, { at: m[3], st: m[1] ? (m[1] === "said yes, enrolling" ? "Enrolling" : m[1]) : "", src: 1 }); });
  (W.data || []).forEach((w: any) => { const a = Array.isArray(w.args) ? w.args : [], k = s(a[1]).trim().toLowerCase(); if (!/^\d{4}-\d{2}-\d{2}\|.{1,60}$/.test(k)) return; put(k, { at: mf(w.created_at), st: s(a[2]), src: 0 }); });
  const old = loc(Date.now() - 120 * 864e5).slice(0, 10), out: Record<string, number> = {};
  Object.keys(ev).forEach((k) => { if (ev[k].st && k.slice(0, 10) >= old) out[k] = 1; });
  return out;
}
// payReady_ Operations items: todaySecs_ (database TODAY, coe-today) · tfuMap_ · renewMap_ (ACTIVE RENEWAL STATUS) · lateQueue_ (T-TIMEIN + queued decisions)
async function opsItems(pk: string) {
  const d = await doc("sys:todaydb"); if (!d || !d.data || !Array.isArray(d.data.rows) || Date.now() - Date.parse(d.at) > 30 * 6e4) return null;
  const rows = d.data.rows.map((r: any[]) => (r || []).map((x: any) => s(x).trim())), S: Record<string, any> = {}; let cur: any = null;
  const T: [string, RegExp][] = [["renew", /^RENEWALS DUE/i], ["follow", /^FOLLOW-UP/i], ["fix", /^DATA TO FIX/i], ["other", /^(For reference|REPORTS NOT SENT|TRIALS & ENROLMENT|MONTHLY TREND|BY TEACHER|PLANS CHOSEN)/i]];
  rows.forEach((r: string[]) => { const f = r.filter(Boolean); if (!f.length) return; const k = f.length <= 2 && T.find((t) => t[1].test(r[0]));
    if (k) { cur = S[k[0]] = { head: null, rows: [] }; return; } if (!cur) return;
    if (!cur.head) { cur.head = r.map((x) => x.toUpperCase()); return; } if (f.length === 1 && r[0].length > 30) return; cur.rows.push(r); });
  const col = (x: any, re: RegExp, dflt: number) => { const i = x && x.head ? x.head.findIndex((h: string) => re.test(h)) : -1; return i > -1 ? i : dflt; };
  const end = new Date(Date.UTC(+pk.slice(0, 4), +pk.slice(5, 7), 0)).toISOString().slice(0, 10);
  const [TF, A, TI, W] = await Promise.all([tfuMap(), loadTab("ACTIVE"), loadTab("T-TIMEIN", 1, 401),
    db.from("writes").select("args").eq("fn", "decideLate").neq("status", "error").gte("created_at", new Date(Date.now() - 40 * 864e5).toISOString()).limit(2000)]);
  if (W.error) throw new Error("db writes");
  const tk = (r: string[]) => String(r[0]).slice(0, 10) + "|" + s(r[1]).trim().split(/\s+/)[0].toLowerCase();
  const F = S.follow, fol = F ? F.rows.filter((r: string[]) => String(r[0]).slice(0, 7) === pk && !TF[tk(r)] && (!r[col(F, /FOLLOW/, 7)] || /not set/i.test(r[col(F, /FOLLOW/, 7)]))).map((r: string[]) => r[1] + " · trial " + String(r[0]).slice(5, 10)) : [];
  const h = (A[0] || []).map((x: any) => s(x).trim().toUpperCase()), ci = h.indexOf("RENEWAL STATUS"), rm: Record<string, string> = {};
  if (ci > -1) A.forEach((r, i) => { const k = s(cellv(r, 0)).trim().toUpperCase(), v = s(cellv(r, ci)).trim(); if (/^ST-/.test(k) && v && i > 1) rm[k] = v; });
  const RN = S.renew, ren = RN ? RN.rows.filter((r: string[]) => { const left = parseFloat(r[col(RN, /LESSON|LEFT/, 3)]), e = s(r[col(RN, /EXPECTED|END/, 5)]).slice(0, 10);
    return /^ST-/.test(s(r[1])) && (!(left > 0) || (e && e <= end)) && !rm[s(r[1]).toUpperCase()]; }).map((r: string[]) => r[0] + " (" + r[1] + ")") : [];
  const dec: Record<string, number> = {}; (W.data || []).forEach((w: any) => { const a = Array.isArray(w.args) ? w.args : []; if (a[1] != null) dec[s(a[1])] = 1; });
  const since = Date.now() - 31 * 864e5, lq: any[] = [];
  TI.slice(1, 401).forEach((r) => { const st = cellv(r, 6); if ((st !== "Late" && st !== "Late to class") || /^(Waived|Excused|Unexcused)\b/.test(s(cellv(r, 8)).trim())) return;
    if (!isD(r[3])) return; const t = ms(String(r[3])); if (t < since || dec[String(t)]) return;
    lq.push({ date: String(r[3]).slice(0, 10), teacher: s(cellv(r, 1)), kind: st === "Late" ? "Late time-in" : "Late to class" }); });
  lq.reverse();
  const late = lq.filter((x) => x.date.slice(0, 7) === pk).map((x) => "Teacher " + x.teacher + " · " + x.date.slice(5) + " · " + x.kind);
  return { fol, ren, late, fix: S.fix ? S.fix.rows.length : 0 };
}
async function payReadyFix(D: any, TR: any) {
  const n = manila(), pk = new Date(Date.UTC(+n.slice(0, 4), +n.slice(5, 7) - 2, 15)).toISOString().slice(0, 7), t = D.t || {};
  const opsKeys = Object.keys(t).filter((k) => t[k] && t[k].ops); if (!opsKeys.length) return { data: D, src: "coe-lists" };
  const OP = await opsItems(pk), tr = ((TR && TR.rows) || []).filter((x: any) => s(x.date).slice(0, 7) === pk && x.status !== "Sent");
  const out = Object.assign({}, D, { t: Object.assign({}, t) });
  opsKeys.forEach((k) => { const x = Object.assign({}, t[k]); x.trl = tr.map((y: any) => y.student + " · trial " + s(y.date).slice(5)); x.trlIds = tr.map((y: any) => y.label).filter(Boolean);
    if (OP) { x.fol = OP.fol; x.ren = OP.ren; x.late = OP.late; x.info = Object.assign({}, x.info || {}, { fix: OP.fix }); } out.t[k] = x; });
  return { data: out, src: "coe-lists + trials (sys:trstate) + Operations items " + (OP ? "from the database" : "from Google's last list (database TODAY not fresh)") };
}
async function payReadyAll(token: string) {
  const [P, T] = await Promise.all([lists(token, { op: "payready" }), lists(token, { op: "trials" })]);
  const TF = await trialsFix(T.data); return payReadyFix(P.data, TF.data);
}
const left = (x: any) => x ? ["fb", "peer", "vid", "rep", "trl", "set", "fol", "ren", "late"].reduce((a, k) => a + ((x[k] || []).length), 0) : 0;
async function pickNudge(lc: string, month: string, google: any) {
  const pn = await doc("sys:pnudge"), dn = pn && pn.data && pn.data[lc], g = google && google.month === month ? google : null;
  return dn && dn.month === month && (!g || s(dn.at) >= s(g.at)) ? dn : g;
}
async function tPayReadyAll(token: string, se: any, as: string) {
  const lc = (as || s(se.name)).trim().toLowerCase();
  if (se.mode === "mgmt") {   // management (Operations has its own list): the whole answer with the database's parts
    const [R, G] = await Promise.all([payReadyAll(token), doc(lc + ":tPayReady|[]")]), r = R.data;
    return { month: r.month, at: r.at, me: r.t[lc] || { fb: [], peer: [], vid: [] }, nudge: await pickNudge(lc, r.month, G && G.data && G.data.nudge) };
  }
  const T = await lists(token, { op: "tpayready" }), d = T.data;
  return Object.assign({}, d, { nudge: await pickNudge(lc, d.month, d.nudge) });
}
async function payNudge(token: string, by: string, names: any) {
  const r = (await payReadyAll(token)).data, at = manila().slice(0, 16).replace("T", " "), sent: string[] = [], d = await doc("sys:pnudge"), P: any = (d && d.data) || {};
  ([] as any[]).concat(names || []).map((x) => s(x).trim()).filter(Boolean).forEach((nm) => { const lc = nm.toLowerCase(), l = left(r.t[lc]); if (!l) return; P[lc] = { month: r.month, at, by, left: l }; sent.push(nm); });
  if (sent.length) { const { error } = await db.from("docs").upsert({ key: "sys:pnudge", scope: "mgmt", data: P, updated_at: new Date().toISOString() }); if (error) throw new Error("db pnudge"); }
  return { ok: true, n: sent.length, names: sent, month: r.month, note: sent.length ? "Reminded " + (sent.length === 1 ? "Teacher " + sent[0] : sent.length + " teachers") : "Nobody has anything left to finish" };
}

// ── comparison with Google's saved answers ──
function diffs(a: any, b: any, p: string, out: any[]) {
  if (out.length > 40) return; if (a === b) return;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") { out.push({ path: p, db: a, google: b }); return; }
  if (Array.isArray(a) !== Array.isArray(b)) { out.push({ path: p, db: "shape", google: "shape" }); return; }
  if (Array.isArray(a)) { if (a.length !== b.length) out.push({ path: p + ".length", db: a.length, google: b.length }); for (let i = 0; i < Math.min(a.length, b.length); i++) diffs(a[i], b[i], p + "[" + i + "]", out); return; }
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => diffs(a[k], b[k], p + "." + k, out));
}
async function check() {
  const res: any[] = [], one = async (key: string, mk: (args: any[]) => Promise<any>, prep?: (x: any) => any) => {
    const m = key.match(/^([^:]+):(\w+)\|(.*)$/); if (!m) return; const args = JSON.parse(m[3]), g = await doc(key); if (!g) return;
    let a = await mk(args); if (a && a.data !== undefined && a.src) a = a.data;
    const A = prep ? prep(JSON.parse(JSON.stringify(a))) : a, B = prep ? prep(JSON.parse(JSON.stringify(g.data))) : g.data, D: any[] = []; diffs(A, B, "", D);
    res.push({ key, googleAt: g.at, same: !D.length, diffs: D.slice(0, 12) }); };
  const keys = async (fn: string) => ((await db.from("docs").select("key").like("key", "%:" + fn + "|%").order("updated_at", { ascending: false }).limit(40)).data || []).map((x: any) => String(x.key));
  for (const k of await keys("mgmtAgreeMap")) await one(k, () => agreeMap());
  for (const k of (await keys("mgmtAgree")).slice(0, 25)) await one(k, (a) => agree(a[0]));
  for (const k of await keys("mgmtProfiles")) await one(k, () => profiles());
  for (const k of await keys("mgmtEnqList")) await one(k, () => enqList());
  for (const k of await keys("mgmtAvailAll")) await one(k, (a) => availAll(a[0]), (x) => { (x.teachers || []).forEach((t: any) => delete t.busy); delete x.from; return x; });   // busy/from: the classes of that day
  for (const k of await keys("mgmtAvail")) await one(k, (a) => avail(a[0], a[1]), (x) => { delete x.busy; delete x.from; return x; });
  for (const k of await keys("tNoteComments")) await one(k, (a) => noteComments(s(a[0]).trim().toUpperCase()));
  for (const k of await keys("tMyComments")) { const nm = k.split(":")[0]; const { data: u } = await db.from("app_sessions").select("name").ilike("name", nm).limit(1); await one(k, () => myComments(u && u[0] ? s(u[0].name) : nm)); }
  for (const k of await keys("mgmtFixIgnored")) await one(k, () => fixIgnored());
  for (const k of await keys("mgmtQaLast")) await one(k, (a) => qaLast(a[0]));
  return { at: new Date().toISOString(), of: res.length, same: res.filter((x) => x.same).length, res };
}

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const t0 = Date.now();
  if (b.op === "check") {
    const k = await doc("sys:readscheck"); if (!k || !k.data || !k.data.key || String(k.data.key).length < 16 || k.data.key !== s(b.key)) return out({ ok: false, error: "AUTH" }, 401);
    try { return out({ ok: true, r: await check() }); } catch (e) { return out({ ok: false, error: "db", why: String((e as Error).message || e) }, 500); }
  }
  const token = s(b.token); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: se, error: sErr } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (sErr) return out({ ok: false, error: "db", fallback: true }, 500);
  if (!se || new Date(se.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const mgmt = se.mode === "mgmt", pres = mgmt && /president/i.test(s(se.role)), NO = () => out({ ok: false, error: "AUTH" }, 403);
  const ans = (d: any, src?: any) => d != null ? out({ ok: true, data: d, src, ms: Date.now() - t0 }) : out({ ok: false, fallback: true, ms: Date.now() - t0 });
  try {
    const op = s(b.op);
    if (op === "agreemap") { if (!mgmt) return NO(); return ans(await agreeMap(), "coe_agree"); }
    if (op === "agree") { if (!mgmt) return NO(); return ans(await agree(b.q), "coe_agree + coe_students + ACTIVE"); }
    if (op === "profiles") { if (!mgmt) return NO(); const r = await profiles(); return ans(r.data, r.src); }
    if (op === "enqlist") { if (!mgmt) return NO(); return ans(await enqList(), "coe_enquiries"); }
    if (op === "availall") { if (!mgmt) return NO(); return ans(await availAll(b.names), "coe_avail + classes"); }
    if (op === "avail") { if (!mgmt) return NO(); return ans(await avail(s(b.teacher), b.days), "coe_avail + classes"); }
    if (op === "tavail") { const nm = s(se.name).replace(/^teacher\s+/i, "").trim(); if (!nm) return NO(); return ans(await avail(nm, b.days), "coe_avail + classes"); }
    if (op === "notecomments") { const code = s(b.code).trim().toUpperCase(); if (!mgmt && !(await ownStudent(s(se.name), code))) return ans(null);   // not hers: Google answers as before
      return ans(await noteComments(code), "coe_note_comments"); }
    if (op === "mycomments") { if (mgmt) return ans(null); return ans(await myComments(s(se.name)), "coe_note_comments"); }
    if (op === "fixignored") { if (!mgmt) return NO(); const r = await fixIgnored(); return ans(r.data, r.src); }
    if (op === "trials") { if (!mgmt) return NO(); const T = await lists(token, { op: "trials" }), r = await trialsFix(T.data); return ans(r.data, r.src); }
    if (op === "payready") { if (!mgmt) return NO(); const r = await payReadyAll(token); return ans(r.data, r.src); }
    if (op === "tpayready") { const as = mgmt && b.as ? s(b.as).trim().slice(0, 40) : ""; return ans(await tPayReadyAll(token, se, as), "coe-lists + database nudge"); }
    if (op === "paynudge") { if (!mgmt) return NO(); return ans(await payNudge(token, s(se.name), b.names), "docs sys:pnudge"); }
    if (op === "qalast") { if (!pres) return NO(); return ans(await qaLast(b.teacher), "coe_qa"); }
    return out({ ok: false, error: "unknown op" }, 400);
  } catch (e) { return out({ ok: false, error: "db", fallback: true, why: String((e as Error).message || e) }, 500); }
});
