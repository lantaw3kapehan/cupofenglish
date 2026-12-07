// CupOfEnglish · To do (the TODAY tab) worked out by the database (16 Oct 2026). Separate from the main function.
// POST { op: "todaycron" } → builds To do into docs sys:todaydb and checks it against Google's TODAY (sys:todaycheck); answers only built / same
// POST { token, op: "today", now? } → the database's To do rows (management) · { token, op: "todaycheck" } → the check (management)
// 5 Nov 2026 (v2): renewals no longer skip the shared package's holder row (see todayRenewals).
// 7 Dec 2026 (v6, 3425 · Misty 18:47 "students about to finish their package but not showing on TO DO"): a package with 5 or fewer left is listed
//   when the student has classes booked ahead, even with no class in the last three full months (back after a break); an over-used package
//   (lessons left below 0) is listed too, as finished. Source kept in the repo from this version on (server/coe-today.ts).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/;
const isD = (x: unknown): x is string => typeof x === "string" && ISO.test(x);
const manila = (d = new Date()) => new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 19);
const cell = (r: any[], j: number) => r[j] === undefined || r[j] === null ? "" : r[j];
async function loadTab(db: any, tab: string) {
  const v: any[][] = [];
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await db.from("sheet_rows").select("r,data").eq("tab", tab).order("r", { ascending: true }).range(from, from + 999);
    if (error) throw new Error("db");
    for (const x of data || []) v[x.r - 1] = x.data || [];
    if (!data || data.length < 1000) break;
  }
  for (let i = 0; i < v.length; i++) if (!v[i]) v[i] = [];
  return v;
}
const TABS: Record<string, Promise<any[][]>> = {};
const tab = (db: any, t: string) => TABS[t] || (TABS[t] = loadTab(db, t));
// 3425: the database's one lessons-left calculation (also used by the Students list, Packages and the student page)
async function pkgNums(db: any): Promise<Record<string, any[]>> { try { const { data, error } = await db.rpc("coe_pkg_nums"); if (error) return {}; return (data || {}) as Record<string, any[]>; } catch (_e) { return {}; } }
// 3425: student codes with a class booked in the next 30 days (not cancelled)
async function bookedAhead(db: any): Promise<Set<string>> {
  const s = new Set<string>();
  try { const now = new Date(), to = new Date(now.getTime() + 30 * 864e5);
    const { data } = await db.from("classes").select("code").eq("cancelled", false).gte("starts_at", now.toISOString()).lt("starts_at", to.toISOString()).limit(5000);
    (data || []).forEach((x: any) => { const c = String(x.code || "").trim().toUpperCase(); if (/^ST-\d{4}-\d{3}$/.test(c)) s.add(c); }); } catch (_e) { /* the rule falls back to the last three months only */ }
  return s;
}
// ── 16 Oct · To do (the TODAY tab) worked out by the database: a line-by-line port of Excel Daily's trBuildConversion_,
//    trRenewals_, trEnrolRow_, prByCode_ and trDbIndex_/trDbSuggest_, from the database copies of TR-DATA, DATABASE,
//    PR-DATA and the database's own ACTIVE (made from the package records). Cells come out as the sheet shows them.
const TDc = { LABEL: 1, DATE: 3, TEACHER: 5, STUDENT: 6, FINAL: 24, CHECK: 25, PDF: 31, GROUP: 33, CODE: 34, ZHNAME: 35, ENROLLED: 39, FIRST: 40, PKG: 41, SUGG: 42, VS: 43, FOLLOW: 44, NOTES: 45 };
const TR_PLANS = ["15 lessons", "30 + 3 lessons", "60 + 8 lessons"], T_DAY = 864e5;
type Dt = { dt: number };
const wms = (iso: string) => Date.parse(String(iso).slice(0, 19) + "Z");                 // a Manila wall-clock time as a number
const wiso = (ms: number) => new Date(ms).toISOString().slice(0, 19);
const tYmd = (ms: number) => wiso(ms).slice(0, 10);
const tMd = (ms: number) => { const s = wiso(ms); return MON[+s.slice(5, 7) - 1] + " " + (+s.slice(8, 10)); };          // 'MMM d'
const tZmd = (ms: number) => { const s = wiso(ms); return (+s.slice(5, 7)) + "月" + (+s.slice(8, 10)) + "日"; };        // 'M月d日'
const isDt = (x: any): x is Dt => !!x && typeof x === "object" && typeof x.dt === "number";
const trNorm = (s: any) => String(s || "").toLowerCase().replace(/[^a-z一-鿿]/g, "");
const trStrip = (s: any) => String(s || "").trim().replace(/^(ms|mr|mrs|miss|dr|teacher|tr)\.?\s+/i, "");
const genNum = (n: number) => String(Number(n.toPrecision(10)));
function tCell(v: any, kinds: Set<string>, c: number): string {   // c: 1-based column
  if (v === "" || v === null || v === undefined) return "";
  const dateCol = ((kinds.has("ren") || kinds.has("renlate") || kinds.has("quiet")) && (c === 6 || c === 7)) || ((kinds.has("todo") || kinds.has("late") || kinds.has("fix")) && c === 1);
  const pctCol = (kinds.has("pct4") && c === 4) || (kinds.has("pct48") && (c === 4 || c === 8)) || (kinds.has("strip") && c === 6);
  if (kinds.has("bar") && c === 5) return "";
  if (isDt(v)) { if (kinds.has("month") && c === 1) { const s = wiso(v.dt); return MON[+s.slice(5, 7) - 1] + " " + s.slice(0, 4); } return tYmd(v.dt); }
  if (typeof v === "number") { if (pctCol) return Math.round(v * 100) + "%"; return genNum(v); }
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  void dateCol; return String(v);
}
async function todayBuild(db: any, nowIso: string) {
  const [TR, DBT, PRD, AV, BK, NUM] = await Promise.all([tab(db, "TR-DATA"), tab(db, "DATABASE"), tab(db, "PR-DATA"), tab(db, "ACTIVE"), bookedAhead(db), pkgNums(db)]);
  if (!TR.length || !DBT.length || !AV.length) return null;
  const N = wms(nowIso), g = (r: any[], k: number) => cell(r || [], k - 1);
  void g;
  const dms = (x: any) => isD(x) ? wms(x) : null;
  // trEnrolIndex_ + trEnrolRow_ (enrolment worked out again from DATABASE; the ★ suggestion is the one in TR-DATA)
  const enIx: Record<string, { first: number; lessons: any }[]> = {};
  DBT.slice(2).forEach((r) => { const code = String(cell(r, 0)).trim(), f = cell(r, 16); let fm: number | null = null;
    if (isD(f)) fm = wms(f); else { const p = String(f || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); fm = p ? Date.UTC(+p[1], +p[2] - 1, +p[3]) : null; }
    if (!/^ST-/i.test(code) || fm === null || isNaN(fm)) return; (enIx[code] = enIx[code] || []).push({ first: fm, lessons: Number(cell(r, 17)) || "" }); });
  const rows = TR.slice(1).filter((r) => r && r.length).map((r0) => { const r = r0.slice(); while (r.length < 45) r.push("");
    const code = String(r[TDc.CODE - 1] || "").trim(), td = dms(r[TDc.DATE - 1]), list = enIx[code];
    let e: any = null; if (list) { const from = td !== null ? td - T_DAY : 0; list.forEach((x) => { if (x.first >= from && (!e || x.first < e.first)) e = x; }); }
    const sug = TR_PLANS.indexOf(String(r[TDc.SUGG - 1])) + 1, got = e ? (e.lessons === 15 ? 1 : e.lessons === 33 ? 2 : e.lessons === 68 ? 3 : 0) : 0;
    r[TDc.ENROLLED - 1] = e ? "Enrolled" : (r[TDc.CODE - 1] ? "Not yet" : "Not yet (no student code)");
    r[TDc.FIRST - 1] = e ? e.first : ""; r[TDc.PKG - 1] = e ? (got ? TR_PLANS[got - 1] : (e.lessons ? e.lessons + " lessons" : "Enrolled")) : "";
    r[TDc.VS - 1] = e && sug && got ? (got === sug ? "As suggested" : got > sug ? "Bigger plan" : "Smaller plan") : "";
    (r as any)._d = td; return r; });
  const ok = rows.filter((r: any) => r._d !== null), D_ = (r: any) => r._d as number, isEn = (r: any[]) => r[TDc.ENROLLED - 1] === "Enrolled";
  const pct = (a: number, b: number) => b ? a / b : "";
  const out: any[][] = [], kinds: Record<number, Set<string>> = {};
  const fmt = (row: number, k: string) => { (kinds[row] = kinds[row] || new Set()).add(k); };
  const put = (r: any[]) => { r = r.slice(0, 9); while (r.length < 9) r.push(""); out.push(r); return out.length; };
  const blank = () => put(["", "", "", "", "", "", "", "", ""]);
  const Y = +nowIso.slice(0, 4), M0 = +nowIso.slice(5, 7) - 1, mStart = (k: number) => Date.UTC(Y, M0 + k, 1);
  put(["CUPOFENGLISH"]); put(["TODAY  ·  actions first, numbers below"]);
  put(["Updated " + MON[M0] + " " + (+nowIso.slice(8, 10)) + ", " + Y + "  ·  " + nowIso.slice(11, 16) + "H  ·  Worked out by the database  ·  Enrolled = a DATABASE package for the same student code whose first class is on or after the trial date.  ·  Coral box = act now  ·  coral text = watch"]);
  const inM = (k: number) => { const a = mStart(k), b = mStart(k + 1); return ok.filter((r) => D_(r) >= a && D_(r) < b); };
  const tm = inM(0), lm = inM(-1), tmE = tm.filter(isEn).length, lmE = lm.filter(isEn).length;
  const arrow = (a: any, b: any, isPct?: boolean) => { if (a === "" || b === "") return ""; const dl = a - b; if (!dl) return "="; return (dl > 0 ? "▲ " : "▼ ") + (isPct ? Math.round(Math.abs(dl) * 100) + " pts" : Math.abs(dl)); };
  const tc = pct(tmE, tm.length), lc = pct(lmE, lm.length), lmN = "vs " + MON[new Date(mStart(-1)).getUTCMonth()].toUpperCase();
  fmt(put(["", "TRIALS", lmN, "ENROLLED", lmN, "CONVERSION", lmN, "", ""]), "head");
  fmt(put([MON[new Date(mStart(0)).getUTCMonth()] + " so far", tm.length, arrow(tm.length, lm.length), tmE, arrow(tmE, lmE), tc, arrow(tc, lc, true)]), "strip");
  blank();
  // renewals due (trRenewals_ on the database's ACTIVE)
  const ren = todayRenewals(AV, DBT, N, BK, NUM);
  const prog: Record<string, any> = {};
  PRD.slice(1).forEach((r) => { const c = String(cell(r, 4) || "").trim(), dt = dms(cell(r, 2)); if (!c || dt === null) return;
    if (!prog[c] || dt > prog[c].date) prog[c] = { date: dt, level: cell(r, 22), pdf: cell(r, 39), label: cell(r, 0) }; });
  const progOf = (x: any) => { const p = prog[x.code]; return p && N - p.date <= 75 * T_DAY ? p : null; };
  const remind0 = (x: any) => { const en = x.en || x.zh, zh = x.zh || x.en, n = x.left, ls = n === 1 ? " lesson" : " lessons";
    if (!(n > 0)) return "Hello! Hope all is well. " + en + " has now completed all lessons in the current package — thank you for your support along the way. May we ask about your plans for the next stage? We are happy to arrange whatever suits your family. ／ 家长您好！" +
      zh + "目前课包的课程已经全部上完，感谢您一直以来的支持与配合。想了解一下您对孩子后续学习的安排，我们会根据您家的时间来配合。辛苦您了，谢谢！";
    return "Hello! Hope all is well. A gentle update on " + en + "’s lessons: " + n + ls + (n === 1 ? " remains" : " remain") + " in the current package" +
      (x.end ? ", and at the current schedule the last one should be around " + tMd(x.end) : "") +
      ". So that " + en + "’s learning continues smoothly without a break, may we ask about your plans for the next stage? We are happy to arrange whatever suits your family. Thank you! ／ 家长您好！跟您同步一下" +
      zh + "的课程情况：目前课包还剩" + n + "节课" + (x.end ? "，按现在的上课节奏，预计" + tZmd(x.end) + "左右上完" : "") +
      "。为了让孩子的学习保持连贯、不中断，想提前了解一下您后续的安排，我们会根据您家的时间来配合。辛苦您了，谢谢！"; };
  const remind = (x: any) => { const m = remind0(x), p = progOf(x); if (!p || !p.pdf) return m; const parts = m.split(" ／ ");
    return parts[0] + " We have also attached " + (x.en || x.zh) + "’s progress report for your reference." + " ／ " + parts[1] + "随信附上孩子的学习进展报告，供您参考。"; };
  fmt(put(["RENEWALS DUE  ·  5 or fewer lessons left (ACTIVE)  ·  EXPECTED END = lessons left ÷ their usual lessons per month  ·  click REMINDER to copy"]), "title");
  fmt(put(["STUDENT", "CODE", "TEACHER", "LESSONS LEFT", "PER MONTH", "EXPECTED END", "DEADLINE", "PROGRESS CHECK", "REMINDER (EN + 中文)"]), "head");
  if (!ren.due.length) put(["No renewals due."]);
  ren.due.forEach((x: any) => { const p = progOf(x), pTxt = p ? "✓ " + tMd(p.date) + (p.level ? " · " + p.level : "") + (p.pdf ? " · PDF" : " · save PDF") : "Needed · ask " + String(x.teacher).split(" ·")[0];
    const rr = put([x.name, x.code, x.teacher, x.left, x.pace || "—", x.end ? { dt: x.end } : (x.left > 0 ? "—" : "Finished"), x.deadline ? { dt: x.deadline } : "—", pTxt, remind(x)]);
    fmt(rr, x.left <= 2 ? "renlate" : "ren"); });
  blank();
  if (ren.exp.length) {
    fmt(put(["For reference  ·  package deadline within 30 days, more than 5 lessons left  ·  no action needed (deadlines are flexible)"]), "note");
    fmt(put(["STUDENT", "CODE", "TEACHER", "LESSONS LEFT", "PER MONTH", "EXPECTED END", "DEADLINE", "DAYS LEFT", ""]), "qhead");
    ren.exp.forEach((x: any) => fmt(put([x.name, x.code, x.teacher, x.left, x.pace || "—", x.end ? { dt: x.end } : "—", { dt: x.deadline }, x.days, ""]), "quiet"));
    blank();
  }
  // follow-up to-do
  fmt(put(["FOLLOW-UP TO-DO  ·  trials in the last 30 days, not enrolled yet, oldest first"]), "title");
  fmt(put(["TRIAL DATE", "STUDENT", "CODE", "TEACHER", "CEFR", "DAYS", "★ SUGGESTED", "FOLLOW-UP", "NOTES"]), "head");
  const todo = ok.filter((r) => !isEn(r) && N - D_(r) <= 30 * T_DAY && r[TDc.FOLLOW - 1] !== "Not now").sort((a, b) => D_(a) - D_(b));
  if (!todo.length) put(["Nothing to follow up — all recent trials are enrolled or closed."]);
  todo.forEach((r) => { const d = Math.floor((N - D_(r)) / T_DAY);
    fmt(put([{ dt: D_(r) }, r[TDc.STUDENT - 1] + (r[TDc.ZHNAME - 1] ? " " + r[TDc.ZHNAME - 1] : ""), r[TDc.CODE - 1] || "—", r[TDc.TEACHER - 1], r[TDc.FINAL - 1],
      d, r[TDc.SUGG - 1], r[TDc.FOLLOW - 1] || "(not set)", r[TDc.NOTES - 1] || ""]), d >= 7 ? "late" : "todo"); });
  blank();
  // reports not sent yet
  fmt(put(["REPORTS NOT SENT YET  ·  trials in the last 14 days with no PDF saved"]), "title");
  fmt(put(["TRIAL DATE", "STUDENT", "CODE", "TEACHER", "CEFR", "DAYS", "", "", ""]), "head");
  const unsent = ok.filter((r) => !r[TDc.PDF - 1] && N - D_(r) <= 14 * T_DAY).sort((a, b) => D_(a) - D_(b));
  if (!unsent.length) put(["All recent reports are saved."]);
  unsent.forEach((r) => { const d = Math.floor((N - D_(r)) / T_DAY);
    fmt(put([{ dt: D_(r) }, r[TDc.STUDENT - 1] + (r[TDc.ZHNAME - 1] ? " " + r[TDc.ZHNAME - 1] : ""), r[TDc.CODE - 1] || "—", r[TDc.TEACHER - 1], r[TDc.FINAL - 1], d]), d >= 2 ? "late" : "todo"); });
  blank();
  // data to fix
  const dbIx = todayDbIndex(DBT);
  const fix = ok.filter((r) => !r[TDc.CODE - 1] || N - D_(r) <= 90 * T_DAY).map((r) => { const p: string[] = [];
    if (!r[TDc.CODE - 1]) { const sg = todayDbSuggest(dbIx, r[TDc.STUDENT - 1], D_(r)); p.push(sg ? "Code? Likely " + sg + " → type it in TR-DATA" : "Not in DATABASE → add the student, or type the code in TR-DATA"); }
    else { if (!r[TDc.ZHNAME - 1]) p.push("Chinese name missing in DATABASE (col B)"); if (!r[TDc.GROUP - 1]) p.push("Age missing in DATABASE (col G) — or pick a learner group in TR-DATA"); }
    if (r[TDc.CHECK - 1] && N - D_(r) <= 90 * T_DAY) p.push(r[TDc.CHECK - 1]);
    return [r, p.join("  ·  ")] as [any[], string]; }).filter((x) => x[1]).sort((a, b) => ((+!!a[0][TDc.CODE - 1]) - (+!!b[0][TDc.CODE - 1])) || D_(b[0]) - D_(a[0]));
  fmt(put(["DATA TO FIX  ·  missing codes first, then last 90 days  ·  full clean-up list: FIX tab"]), "title");
  fmt(put(["TRIAL DATE", "STUDENT", "TEACHER", "ISSUE", "", "", "", "", ""]), "head");
  if (!fix.length) put(["Nothing to fix."]);
  fix.forEach((x) => { const r = x[0]; fmt(put([{ dt: D_(r) }, r[TDc.STUDENT - 1], r[TDc.TEACHER - 1], x[1]]), "fix"); });
  PRD.slice(1).forEach((r) => { const ck = String(cell(r, 40)), dt = dms(cell(r, 2));
    if (/not in DATABASE/.test(ck) && dt !== null && N - dt <= 90 * T_DAY) fmt(put([{ dt }, "Progress check", cell(r, 3), cell(r, 40) + " (PR-DATA, hidden tab)"]), "fix"); });
  blank();
  // trials & enrolment
  fmt(put(["TRIALS & ENROLMENT"]), "section");
  fmt(put(["PERIOD", "TRIALS", "ENROLLED", "CONVERSION", "DAYS TO 1ST CLASS"]), "head");
  ([["Last 30 days", 30], ["Last 90 days", 90], ["Last 12 months", 365]] as [string, number][]).forEach((p) => {
    const set = ok.filter((r) => N - D_(r) <= p[1] * T_DAY), en = set.filter(isEn);
    const days = en.map((r) => Math.max(0, Math.round((Number(r[TDc.FIRST - 1]) - D_(r)) / T_DAY)));
    const avg = days.length ? Math.round(days.reduce((a, b) => a + b, 0) / days.length) : "";
    fmt(put([p[0], set.length, en.length, pct(en.length, set.length), avg, "", "", "", ""]), "pct4"); });
  blank();
  fmt(put(["MONTHLY TREND  ·  last 12 months"]), "title");
  fmt(put(["MONTH", "TRIALS", "ENROLLED", "CONVERSION", "ENROLLED / TRIALS"]), "head");
  for (let i = 0; i <= 11; i++) { const m0 = mStart(-i), m1 = mStart(-i + 1);
    const set = ok.filter((r) => D_(r) >= m0 && D_(r) < m1), en = set.filter(isEn);
    const rr = put([{ dt: m0 }, set.length, en.length, pct(en.length, set.length), "", "", "", "", ""]); fmt(rr, "pct4"); fmt(rr, "bar"); fmt(rr, "month"); }
  blank();
  fmt(put(["BY TEACHER  ·  last 12 months"]), "title");
  fmt(put(["TEACHER", "TRIALS", "ENROLLED", "CONVERSION", "15", "30 + 3", "60 + 8", "AS ★ SUGGESTED"]), "head");
  const byT: Record<string, any> = {};
  ok.filter((r) => N - D_(r) <= 365 * T_DAY).forEach((r) => { const t = r[TDc.TEACHER - 1] || "?", o = byT[t] = byT[t] || { n: 0, e: 0, p: [0, 0, 0, 0], s: 0 };
    o.n++; if (isEn(r)) { o.e++; o.p[TR_PLANS.indexOf(r[TDc.PKG - 1]) + 1]++; if (r[TDc.VS - 1] === "As suggested") o.s++; } });
  Object.keys(byT).sort((a, b) => byT[b].n - byT[a].n).forEach((t) => { const o = byT[t]; fmt(put([t, o.n, o.e, pct(o.e, o.n), o.p[1], o.p[2], o.p[3], pct(o.s, o.e), ""]), "pct48"); });
  blank();
  fmt(put(["PLANS CHOSEN vs ★ SUGGESTED  ·  enrolled in the last 12 months"]), "title");
  fmt(put(["★ SUGGESTED ↓   CHOSEN →", "15", "30 + 3", "60 + 8", "OTHER", "TOTAL"]), "head");
  const grid: Record<string, number[]> = {};
  ok.filter((r) => isEn(r) && N - D_(r) <= 365 * T_DAY).forEach((r) => { const s = r[TDc.SUGG - 1] || "—", c = TR_PLANS.indexOf(r[TDc.PKG - 1]); const gg = grid[s] = grid[s] || [0, 0, 0, 0]; gg[c >= 0 ? c : 3]++; });
  TR_PLANS.concat(["—"]).forEach((s) => { const gg = grid[s] || [0, 0, 0, 0]; if (s === "—" && !gg.some(Number)) return;
    fmt(put([s === "—" ? "No suggestion" : "★ " + s, gg[0], gg[1], gg[2], gg[3], gg[0] + gg[1] + gg[2] + gg[3], "", "", ""]), "grid"); });
  const allEn = ok.filter((r) => isEn(r) && N - D_(r) <= 365 * T_DAY && r[TDc.VS - 1]);
  const asS = allEn.filter((r) => r[TDc.VS - 1] === "As suggested").length, big = allEn.filter((r) => r[TDc.VS - 1] === "Bigger plan").length;
  fmt(put(["Followed the ★ suggestion: " + asS + " of " + allEn.length + (allEn.length ? " (" + Math.round(asS / allEn.length * 100) + "%)" : "") + "  ·  chose a bigger plan: " + big, "", "", "", "", "", "", "", ""]), "note");
  blank();
  // as the app reads it (tabRead_ from row 2, display text)
  const shown = out.map((r, i) => r.map((v, j) => tCell(v, kinds[i + 1] || new Set(), j + 1))).slice(1);
  while (shown.length && shown[shown.length - 1].every((x) => x === "")) shown.pop();
  return shown;
}
function todayRenewals(AV: any[][], DBT: any[][], N: number, BK: Set<string> = new Set(), NUM: Record<string, any[]> = {}) {
  const res: any = { due: [], exp: [] };
  const h1 = AV[0] || [], h2 = AV[1] || [], w = Math.max(h1.length, h2.length, ...AV.map((r) => (r || []).length));
  const up = (x: any) => isD(x) ? "" : String(x ?? "").toUpperCase().trim();
  const col = (re: RegExp) => { for (let c = 0; c < w; c++) if (re.test(up(cell(h1, c))) || re.test(up(cell(h2, c)))) return c; return -1; };
  const cCourse = col(/^COURSE$/);
  const C = { avail: col(/^TOTAL AVAILABLE$/), notes: col(/^NOTES$/), dl: col(/^DEADLINE DATE$/), shared: col(/^SHARED PACKAGE CODE$/), resolved: col(/^RESOLVED PACKAGE CODE$/), enr: col(/^ENROLLED LESSONS$/) };
  if (C.avail < 0) return res;
  const months: Record<string, number> = {}; for (let c = 0; c < w; c++) { const x = cell(h2, c); if (isD(x)) months[+x.slice(0, 4) + "-" + (+x.slice(5, 7))] = c; else { const m = String(x).match(/^(\d{1,2})\/\/(\d{4})$/); if (m) months[m[2] + "-" + (+m[1])] = c; } }
  const nowS = wiso(N), key = (k: number) => { const d = new Date(Date.UTC(+nowS.slice(0, 4), +nowS.slice(5, 7) - 1 + k, 1)); return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1); };
  const prev3 = [key(-1), key(-2), key(-3)].map((k) => months[k]).filter((c) => c !== undefined);
  const lvl: Record<string, any> = {};
  DBT.slice(2).forEach((r) => { const code = String(cell(r, 0)).trim(), f = isD(cell(r, 16)) ? wms(cell(r, 16)) : 0;
    if (/^ST-/i.test(code) && (!lvl[code] || f >= lvl[code].f)) lvl[code] = { f, t: String(cell(r, 19) || "").trim(), pkg: Number(cell(r, 17)) || "" }; });
  const v = AV.slice(4).map((r) => r || []), use: Record<string, number> = {}, tch: Record<string, string[]> = {};
  const pkgOf = (r: any[]) => { const c = String(cell(r, 0)).trim(); return C.resolved >= 0 && String(cell(r, C.resolved) || "").trim() ? String(cell(r, C.resolved)).trim() : c; };
  const numC = (x: any) => typeof x === "number" ? x : (x === "" || x === true || x === false || isD(x) ? (x === true ? 1 : 0) : Number(x) || 0);
  v.forEach((r) => {
    if (!/^ST-/i.test(String(cell(r, 0)).trim()) || (C.enr >= 0 && String(cell(r, C.enr)).trim() !== "")) return;
    const k = pkgOf(r), s = prev3.reduce((x, c) => x + numC(cell(r, c)), 0);
    use[k] = (use[k] || 0) + s;
    if (s && cell(r, 3)) { tch[k] = tch[k] || []; if (tch[k].indexOf(String(cell(r, 3))) < 0) tch[k].push(String(cell(r, 3))); } });
  // 3425 (Misty 7 Dec 18:54 "one engine"): lessons left comes from the database's one calculation (coe_pkg_nums), the same as the Students
  //   list, Packages and the student page; the ACTIVE cell is used only when that calculation has no entry for the row.
  const leftOf = (r: any[]) => { const k0 = String(cell(r, 0)).trim().toUpperCase() + "|" + String(cell(r, 3) || "").trim().toLowerCase() + "|" + String(cell(r, 48) || "").slice(0, 10),
    x = (cCourse > -1 ? NUM[k0 + "|" + String(cell(r, cCourse) || "").trim().toLowerCase()] : null) || NUM[k0]; return x && x[1] != null ? Number(x[1]) : cell(r, C.avail); };
  // 3425: a shared package is booked when any child on it has a class ahead
  const bookedPkg: Record<string, number> = {}; v.forEach((r) => { const c = String(cell(r, 0)).trim().toUpperCase(); if (/^ST-/.test(c) && BK.has(c)) bookedPkg[pkgOf(r).toUpperCase()] = 1; });
  v.forEach((r) => {
    const code = String(cell(r, 0)).trim(), left = leftOf(r), note = C.notes >= 0 ? String(cell(r, C.notes) || "") : "";
    if (!/^ST-/i.test(code) || typeof left !== "number") return;   // 3425: an over-used package (below 0) is listed too
    if (/transfer|stop|quit|withdr|pause|ended|unenrol/i.test(note)) return;
    // 5 Nov 2026: the row that holds the package's lessons left IS the package, even when its Shared Package Code names the family package
    //   (the database's ACTIVE fills that code on the holder row too, e.g. Jim & Keke, Chenchen). The other children's rows have no number
    //   in TOTAL AVAILABLE and are already skipped above, so each shared package is listed once. (Was: skip any row whose shared code ≠ its own code.)
    const k = pkgOf(r), own = prev3.reduce((x, c) => x + numC(cell(r, c)), 0), sum = own + (use[k] || 0);
    const tl: string[] = (own || !tch[k]) && cell(r, 3) ? [String(cell(r, 3))] : []; (tch[k] || []).forEach((t) => { if (tl.indexOf(t) < 0) tl.push(t); });
    const booked = BK.has(code.toUpperCase()) || !!bookedPkg[k.toUpperCase()];
    if (!sum && !booked) return;   // 3425: no class in the last three full months AND nothing booked → not studying now; back after a break with classes booked → listed
    if (left < 0 && !sum && !booked) return;
    const dl = C.dl >= 0 && isD(cell(r, C.dl)) ? wms(cell(r, C.dl)) : null, days = dl !== null ? Math.ceil((dl - N) / T_DAY) : null;
    const pm = prev3.length ? sum / prev3.length : 0, end = pm && left > 0 ? N + left / pm * 30.44 * T_DAY : null;
    const x = { code, en: String(cell(r, 1) || "").trim(), zh: String(cell(r, 2) || "").trim(), name: String(cell(r, 1) || "") + (cell(r, 2) ? " " + cell(r, 2) : ""),
      teacher: tl.length > 2 ? tl[0] + " · " + tl[1] + " +" + (tl.length - 2) : tl.join(" · "), left, end, pace: pm ? Math.round(pm * 10) / 10 : "", deadline: dl, days };
    if (left <= 5) res.due.push(x); else if (dl !== null && days !== null && days >= 0 && days <= 30) res.exp.push(x); });
  res.due.sort((x: any, y: any) => x.left - y.left || (x.deadline || 9e15) - (y.deadline || 9e15));
  res.exp.sort((x: any, y: any) => x.days - y.days);
  return res;
}
function todayDbIndex(DBT: any[][]) {
  const ix: any = { byName: {}, byCode: {} };
  const h1 = (DBT[0] || []).map((x) => String(x ?? "").toUpperCase().trim());
  const find = (row: string[], re: RegExp, d: number) => { for (let c = 0; c < row.length; c++) if (re.test(row[c])) return c; return d; };
  const C = { code: 0, zh: find(h1, /CHINESE/, 1), en: find(h1, /ENGLISH NAME/, 2), age: 6, date: 10 };
  DBT.forEach((r) => { r = r || []; const code = String(cell(r, C.code)).trim(); if (!/^ST-/i.test(code)) return;
    const dv = cell(r, C.date), dt = isD(dv) ? wms(dv) : 0;
    const e = { code, zh: String(cell(r, C.zh) || "").trim(), age: Number(cell(r, C.age)) || "", en: String(cell(r, C.en) || "").trim(), ms: dt };
    const bc = ix.byCode[code]; if (!bc) ix.byCode[code] = { code, zh: e.zh, age: e.age, en: e.en, n: 1 }; else { bc.n++; if (!bc.zh) bc.zh = e.zh; if (!bc.age) bc.age = e.age; if (!bc.en) bc.en = e.en; }
    const en = trStrip(e.en), toks = en.split(/\s+/);
    ([["full:", en], ["first:", toks[0]]] as [string, string][]).concat(toks.map((t) => ["tok:", t] as [string, string])).forEach((kv) => {
      const k = trNorm(kv[1]); if (!k || (kv[0] === "tok:" && k.length < 2)) return; (ix.byName[kv[0] + k] = ix.byName[kv[0] + k] || []).push(e); }); });
  return ix;
}
function todayDbSuggest(ix: any, student: any, ms: number) {
  const s0 = trStrip(student), k = trNorm(s0); if (!k) return "";
  const seen: Record<string, number> = {};
  let list = ([] as any[]).concat(ix.byName["full:" + k] || [], ix.byName["first:" + k] || [], ix.byName["tok:" + k] || [], ix.byName["first:" + trNorm(s0.split(/\s+/)[0])] || [])
    .filter((x) => { if (seen[x.code]) return false; seen[x.code] = 1; return true; });
  list = list.filter((x) => x.ms && ms && Math.abs(x.ms - ms) <= 60 * T_DAY).sort((a, b) => Math.abs(a.ms - ms) - Math.abs(b.ms - ms));
  return list.slice(0, 2).map((x) => x.code + " " + x.en + (x.zh ? " " + x.zh : "") + " (trial " + tMd(x.ms) + ")").join("  or  ");
}
// Google's TODAY (as the app reads it) against the database's, at the time Google built it
async function todayCheck(db: any) {
  const { data: d } = await db.from("docs").select("data,updated_at").eq("key", "pres:mgmtTab|[\"TODAY\"]").maybeSingle();
  const g = d && d.data && Array.isArray(d.data.rows) ? d.data.rows : null; if (!g) return { ok: false, why: "no Google copy" };
  const m = String((g[1] || [])[0] || "").match(/^Updated (\w{3}) (\d{1,2}), (\d{4})\s+·\s+(\d{2}):(\d{2})H/); if (!m) return { ok: false, why: "no time" };
  const now = m[3] + "-" + String(MON.indexOf(m[1]) + 1).padStart(2, "0") + "-" + m[2].padStart(2, "0") + "T" + m[4] + ":" + m[5] + ":00";
  const mine = await todayBuild(db, now); if (!mine) return { ok: false, why: "copies missing" };
  const diffs: any[] = [], n = Math.max(g.length, mine.length);
  for (let i = 0; i < n; i++) { if (i === 1) continue; for (let j = 0; j < 9; j++) { const a = String(((g[i] || [])[j]) ?? ""), b = String(((mine[i] || [])[j]) ?? ""); if (a !== b && diffs.length < 60) diffs.push({ row: i + 2, col: j + 1, google: a.slice(0, 160), db: b.slice(0, 160) }); } }
  const { data: T } = await db.from("sheet_tabs").select("tab,synced_at").in("tab", ["TR-DATA", "DATABASE", "PR-DATA", "ACTIVE"]);
  const copies: Record<string, string> = {}; (T || []).forEach((x: any) => copies[x.tab] = x.synced_at);
  return { ok: true, built: now, rows: [g.length, mine.length], same: diffs.length === 0, diffs, copies, at: new Date().toISOString() };
}
async function keepToday() {   // every few minutes: the database's To do (sys:todaydb), and the check against Google's (sys:todaycheck)
  const now = manila(), rows = await todayBuild(db, now);
  if (rows) await db.from("docs").upsert({ key: "sys:todaydb", scope: "mgmt", data: { rows, now }, updated_at: new Date().toISOString() });
  const r: any = await todayCheck(db);
  if (r.ok) { const { data: old } = await db.from("docs").select("data").eq("key", "sys:todaycheck").maybeSingle();
    const hist = ((old && old.data && old.data.hist) || []).filter((x: any) => x.built !== r.built).slice(-199);
    hist.push({ built: r.built, same: r.same, n: r.diffs.length, at: r.at });
    await db.from("docs").upsert({ key: "sys:todaycheck", scope: "pres", data: { last: r, hist }, updated_at: new Date().toISOString() }); }
  return { built: !!rows, n: rows ? rows.length : 0, check: r.ok ? { same: r.same, n: r.diffs.length } : r };
}

Deno.serve(async (req: Request) => {
  for (const k of Object.keys(TABS)) delete TABS[k];
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  if (b.op === "todaycron") {
    try { return out(await keepToday()); } catch (e) { return out({ ok: false, why: String((e as Error).message || e).slice(0, 200) }, 500); }
  }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s, error: se } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (se) return out({ ok: false, error: "db" }, 500);
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 403);
  try {
    if (b.op === "today") { const now = ISO.test(String(b.now || "")) ? String(b.now) : manila(); return out({ ok: true, now, rows: await todayBuild(db, now) }); }
    if (b.op === "todaycheck") return out(await todayCheck(db));
  } catch (e) { return out({ ok: false, error: "db", why: String((e as Error).message || e) }, 500); }
  return out({ ok: false, error: "unknown op" }, 400);
});
