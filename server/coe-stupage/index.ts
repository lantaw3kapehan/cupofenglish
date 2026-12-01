// CupOfEnglish · Student page (tStudent / mgmtStudent) worked out from the database (5 Nov 2026).
// A port of the Apps Script mgmtStudent_ (+ the 13 Oct wrapper that adds "monthly" from S-MONTHLY) and tStudent / teacherHas_ / T_KEEP_.
// Sources (one SQL call, coe_stupage_src):
//   checks   – PR-DATA copy (sheet_rows), pr label = PR-DATA column A (the PR-REPORT picker list)
//   notes    – S-NOTES copy (rows 2..6001, newest SAVED AT first, 60 at most)
//   trial    – TR-DATA copy (the last matching row, as Google)
//   feedback – docs 'sys:fb' (Google's copy of the FEEDBACK DATA spreadsheet, per code)
//   profile  – DATABASE copy with the app's corrections (coe_stu_rows); the sheet shows display text, and date cells carry their own
//              formats, which the copy does not keep: each date cell takes the format of the same cell in Google's last saved answer,
//              else the column's usual format.
//   monthly  – S-MONTHLY copy
// Ownership (teacher view) – coe_stupage_owns: own classes (30 days back / 21 ahead), ACTIVE teacher column, this month's TC&SUB,
//   or Google allowed this teacher this student in the last 30 days.
// op 'student' {token, code} → { ok:true, data:<Google's answer>, ms, _src }   · teacher not owning → { ok:false, msg:'Only your own students.' }
// op 'check'   {key}         → compares with every saved Google answer (docs 'sys:stupagecheck' holds the one-time key)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MO3 = MON.map((m) => m.slice(0, 3));
const T_KEEP = /^(STUDENT ID|CHINESE NAME|ENGLISH NAME|STUDENT TYPE|AGE|GENDER|SCHOOL GRADE|TRIAL CLASS · (DATE|BOOK|CEFR|TEACHER)|ENROLLMENT · (LENGTH|CEFR & BOOKS|ENDED CLASS))$/i;

const isD = (x: any) => typeof x === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(x);
const isDY = (x: any) => typeof x === "string" && /^\d{4,6}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(x);   // a cell date, also a typo year like 20221
const ms = (s: string) => Date.parse(s + "+08:00");
const num = (v: any) => { const n = Number(v); return isFinite(n) ? n : 0; };
const cell = (v: any[], j: number) => (Array.isArray(v) && j < v.length && v[j] !== null && v[j] !== undefined ? v[j] : "");
const raw = (v: any) => (isD(v) ? new Date(ms(v)).toISOString() : v);   // a Date in Google's answer arrives as its ISO (UTC) text
const S = (v: any) => (v === null || v === undefined ? "" : String(v));
const truthy = (v: any) => !!v;

// ── display text of a DATABASE cell (getDisplayValues) ──
function learn(g: any): string | null {
  const s = S(g); let m;
  if ((m = s.match(/^(\d{1,2})-([A-Za-z]+)-(\d{4})$/))) return (m[1].length === 2 && m[1][0] === "0" ? "dd" : "d") + "-" + (m[2].length === 3 ? "MMM" : "MMMM") + "-yyyy";
  if ((m = s.match(/^(\d{4,6})-(\d{1,2})-(\d{1,2})$/))) return m[2].length === 1 || m[3].length === 1 ? "yyyy-M-d" : "yyyy-MM-dd";
  if ((m = s.match(/^([A-Za-z]+)\/\/(\d{4})$/))) return (m[1].length === 3 ? "MMM" : "MMMM") + "//yyyy";
  if ((m = s.match(/^(\d{1,2}):(\d{2})$/))) return m[1].length === 2 && m[1][0] === "0" ? "HH:mm" : "H:mm";
  return null;
}
function fmtD(s: string, f: string) {
  const q = s.match(/^(\d+)-(\d\d)-(\d\d)T(\d\d):(\d\d)/)!, y = q[1], mo = +q[2], d = +q[3], H = +q[4], M = q[5], p2 = (n: number) => ("0" + n).slice(-2);
  switch (f) {
    case "d-MMM-yyyy": return d + "-" + MO3[mo - 1] + "-" + y;
    case "dd-MMM-yyyy": return p2(d) + "-" + MO3[mo - 1] + "-" + y;
    case "d-MMMM-yyyy": return d + "-" + MON[mo - 1] + "-" + y;
    case "dd-MMMM-yyyy": return p2(d) + "-" + MON[mo - 1] + "-" + y;
    case "yyyy-MM-dd": return y + "-" + p2(mo) + "-" + p2(d);
    case "yyyy-M-d": return y + "-" + mo + "-" + d;
    case "MMMM//yyyy": return MON[mo - 1] + "//" + y;
    case "MMM//yyyy": return MO3[mo - 1] + "//" + y;
    case "HH:mm": return p2(H) + ":" + M;
    case "H:mm": return H + ":" + M;
  }
  return s;
}
const defFmt = (j: number, v: string) => (j === 11 || v.startsWith("1899-12-30") ? "H:mm" : j === 10 || j === 16 ? "yyyy-MM-dd" : "d-MMM-yyyy");
function disp(v: any, j: number, g?: any) {
  if (v === true) return "TRUE"; if (v === false) return "FALSE";
  if (typeof v === "number") return String(v);
  if (isDY(v)) { const lf = learn(g), timeOnly = v.startsWith("1899-12-30"); const f = lf && (timeOnly === /:/.test(lf)) ? lf : defFmt(j, v); return fmtD(v, f); }
  return S(v);
}

async function src(code: string) {
  const { data, error } = await db.rpc("coe_stupage_src", { p_code: code });
  if (error) throw new Error("src: " + error.message);
  return data || {};
}

// mgmtStudent_(code) (with the 13 Oct "monthly" wrapper)
function build(code: string, X: any, asof?: number) {
  const before = (r: any[], j: number) => !asof || !isD(cell(r, j)) || ms(cell(r, j)) <= asof;   // check only: rows saved by the time of Google's answer
  const checks = (X.pr || []).filter((r: any[]) => cell(r, 4) === code && isD(cell(r, 2)) && before(r, 1)).map((r: any[]) => ({
    date: String(cell(r, 2)).slice(0, 10), teacher: raw(cell(r, 3)), cefr: raw(cell(r, 22) || cell(r, 20)), total: num(cell(r, 19)), speaking: num(cell(r, 16)), listening: num(cell(r, 17)),
    reading: num(cell(r, 18)), book: raw(cell(r, 23)), progress: S(cell(r, 24) || ""), next: S(cell(r, 25) || ""), lessons: raw(cell(r, 35)), trialTotal: num(cell(r, 32)), trialCefr: raw(cell(r, 33)), pdf: raw(cell(r, 39)),
  } as any));
  checks.sort((a: any, b: any) => b.date.localeCompare(a.date));
  // notes: the sheet sorted by SAVED AT (newest first, stable; rows without a date last), then this student's rows
  const NR = (X.notes || []).map((r: any[], i: number) => ({ r, i, t: isD(cell(r, 0)) ? ms(cell(r, 0)) : 0 }));
  NR.sort((a: any, b: any) => (b.t - a.t) || (a.i - b.i));
  const notes = NR.filter((x: any) => cell(x.r, 3) === code && before(x.r, 0)).map(({ r }: any) => ({
    date: isD(cell(r, 1)) ? String(cell(r, 1)).slice(0, 10) : S(cell(r, 1)), teacher: raw(cell(r, 2)), ended: raw(cell(r, 5)), next: raw(cell(r, 6)), homework: raw(cell(r, 7)),
    obs: S(cell(r, 9) || ""), skills: S(cell(r, 10) || ""),
  }));
  let trial: any = null;
  (X.tr || []).forEach((r: any[]) => { if (cell(r, 33) === code && isD(cell(r, 2)) && before(r, 1))
    trial = { date: String(cell(r, 2)).slice(0, 10), teacher: raw(cell(r, 4)), cefr: raw(cell(r, 23)), total: num(cell(r, 18)), comments: S(cell(r, 25) || ""), next: S(cell(r, 26) || "") }; });
  let feedback: any[] = Array.isArray(X.fb) ? X.fb.slice() : [];
  feedback = feedback.filter((x: any) => x && (x.month || x.total)).sort((a: any, b: any) => S(b.month).localeCompare(S(a.month)) || S(b.submitted).localeCompare(S(a.submitted)));
  // profile: mgmtDatabase_ head (row 1 groups + row 2 sub-labels) and this code's first row
  let profile: any = null;
  try {
    const W = num(X.dbw), h1r = (X.dbh || [])[0] || [], h2r = (X.dbh || [])[1] || [];
    const h1 = Array.from({ length: W }, (_, i) => disp(cell(h1r, i), i)), h3 = Array.from({ length: W }, (_, i) => disp(cell(h2r, i), i)).map((x) => (/^[A-Z][A-Z &\/.-]{1,30}$/.test(x) ? x : ""));
    let grp = ""; const head = h1.map((x, i) => { if (x) grp = x; const sub = h3[i]; return sub && sub !== x ? (grp && grp !== sub ? grp + " · " + sub : sub) : (x || grp); });
    const rows = (X.db || []).filter((r: any[]) => disp(cell(r, 0), 0) === code);
    if (rows.length) {
      const g = (X.g && Array.isArray(X.g.row) ? X.g.row : X.gt && Array.isArray(X.gt.row) ? X.gt.row : []) as any[];
      profile = { head, row: Array.from({ length: W }, (_, j) => disp(cell(rows[0], j), j, g[j])), packages: rows.length };
    }
  } catch (_e) { profile = null; }
  // the progress-check label picked in PR-REPORT (PR-DATA column A)
  try {
    const L = (X.prl || []).map((x: any) => disp(x, 0)).filter(truthy), nm = profile ? S(profile.row[2] || "").toLowerCase() : "";
    checks.forEach((c: any) => {
      const tail = " · " + c.teacher, m = L.filter((x: string) => x.indexOf(c.date + " · ") === 0 && x.slice(-tail.length) === tail);
      c.pr = m.length > 1 ? (m.find((x: string) => x.toLowerCase().indexOf(nm) >= 0) || m[0]) : (m[0] || "");
    });
  } catch (_e) { /* as Google */ }
  // smMonthly_
  const monthly: any[] = [];
  (X.sm || []).forEach((r: any[]) => {
    if (S(cell(r, 1)).trim().toUpperCase() !== code) return;
    if (asof && isD(cell(r, 8)) && ms(cell(r, 8)) > asof) return;   // check only: synced after Google's answer
    let m = "";
    if (isD(cell(r, 0))) m = String(cell(r, 0)).slice(0, 7);
    else { const x = S(cell(r, 0)).trim().match(/^([A-Za-z]+)\.?\s+(\d{4})$/); const mi = x ? MON.findIndex((n) => n.toLowerCase().startsWith(x[1].toLowerCase().slice(0, 3))) : -1; if (mi < 0) return; m = x![2] + "-" + ("0" + (mi + 1)).slice(-2); }
    monthly.push({ m, t: S(cell(r, 3) || ""), c: S(cell(r, 4) || ""), n: num(cell(r, 5)), u: num(cell(r, 6)) });
  });
  return { code, checks, notes: notes.slice(0, 60), trial, feedback, profile, monthly };
}

// tStudent: teachers see only the teaching columns
function teacherView(r: any) {
  r = JSON.parse(JSON.stringify(r));
  if (r.profile) { const keep = r.profile.head.map((h: any) => T_KEEP.test(S(h).trim())); r.profile.row = r.profile.row.map((v: any, j: number) => (keep[j] ? v : "")); delete r.profile.packages; }
  r.ok = true; return r;
}

// feedback 'submitted' is 'dd-MMM-yyyy HH:mm' (Manila)
function fbTs(s: any) { const m = S(s).match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})\s+(\d{1,2}):(\d{2})/); const mi = m ? MO3.indexOf(m[2]) : -1; if (!m || mi < 0) return 0;
  return Date.parse(m[3] + "-" + ("0" + (mi + 1)).slice(-2) + "-" + ("0" + m[1]).slice(-2) + "T" + ("0" + m[4]).slice(-2) + ":" + m[5] + ":00+08:00"); }
function diff(a: any, b: any, path: string, out: string[]) {
  if (out.length > 40) return;
  if (a === b) return;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") { out.push(path + ": db " + JSON.stringify(a)?.slice(0, 90) + " · google " + JSON.stringify(b)?.slice(0, 90)); return; }
  if (Array.isArray(a) !== Array.isArray(b)) { out.push(path + ": shape"); return; }
  if (Array.isArray(a)) { if (a.length !== b.length) out.push(path + ": length db " + a.length + " · google " + b.length); for (let i = 0; i < Math.min(a.length, b.length); i++) diff(a[i], b[i], path + "[" + i + "]", out); return; }
  const ks = new Set([...Object.keys(a), ...Object.keys(b)]); ks.forEach((k) => diff(a[k], b[k], path + "." + k, out));
}

async function check(only?: string[]) {
  const t0 = Date.now();
  const keys: any[] = [];
  for (const pat of ["mgmt:mgmtStudent|%", "%:tStudent|%"]) for (let from = 0; ; from += 1000) {
    const { data } = await db.from("docs").select("key,updated_at").like("key", pat).range(from, from + 999);
    (data || []).forEach((x: any) => keys.push(x)); if (!data || data.length < 1000) break;
  }
  const codes = [...new Set(keys.map((k) => (String(k.key).match(/\["(ST-[^"]+)"\]/) || [])[1]).filter(Boolean))].filter((c) => !only || only.includes(c)) as string[];
  const built: Record<string, any> = {}, srcs: Record<string, any> = {}, times: number[] = [];
  let i = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { while (i < codes.length) { const c = codes[i++]; const s0 = Date.now(); try { const X = await src(c); srcs[c] = X; built[c] = build(c, X); } catch (e) { built[c] = { _err: String(e) }; } times.push(Date.now() - s0); } }));
  const res: any[] = [];
  for (let k = 0; k < keys.length; k += 50) {
    const part = keys.slice(k, k + 50).filter((x) => built[(String(x.key).match(/\["(ST-[^"]+)"\]/) || [])[1]]);
    if (!part.length) continue;
    const { data } = await db.from("docs").select("key,data,updated_at").in("key", part.map((x) => x.key));
    (data || []).forEach((d: any) => {
      const code = (String(d.key).match(/\["(ST-[^"]+)"\]/) || [])[1], who = String(d.key).split(":")[0];
      if (!d.data || d.data.seed1617) return;
      const mine = who === "mgmt" ? built[code] : teacherView(built[code]), out: string[] = [];
      if (d.data.ok === false) { res.push({ key: d.key, at: d.updated_at, google_refused: d.data.msg || true }); return; }
      diff(mine, d.data, "", out);
      // residual: the same comparison with only the rows saved before Google's answer, the day-counting formula columns
      // (BIRTHDAY STATUS, AGE, ENROLLMENT · LENGTH) and S-MONTHLY rows synced later left out on both sides
      let rest: string[] = [];
      if (out.length && srcs[code]) {
        const at = Date.parse(d.updated_at), a = build(code, srcs[code], at), g = JSON.parse(JSON.stringify(d.data)), A = who === "mgmt" ? a : teacherView(a);
        const late = new Set((srcs[code].sm || []).filter((r: any[]) => isD(cell(r, 8)) && ms(cell(r, 8)) > at).map((r: any[]) => (isD(cell(r, 0)) ? String(cell(r, 0)).slice(0, 7) : "") + "|" + S(cell(r, 3)) + "|" + S(cell(r, 4))));
        if (Array.isArray(g.monthly)) g.monthly = g.monthly.filter((x: any) => !late.has(x.m + "|" + x.t + "|" + x.c));
        A.feedback = (A.feedback || []).filter((x: any) => { const t = fbTs(x.submitted); return !t || t <= at; });
        for (const x of [A, g]) if (x.profile && Array.isArray(x.profile.row)) [4, 6, 15].forEach((j) => { if (j < x.profile.row.length) x.profile.row[j] = ""; });
        diff(A, g, "", rest);
      }
      res.push({ key: d.key, at: d.updated_at, diffs: out, rest });
    });
  }
  times.sort((a, b) => a - b);
  return { ok: true, copies: res.length, same: res.filter((x) => x.diffs && !x.diffs.length).length, sameAsOf: res.filter((x) => x.diffs && (!x.diffs.length || !x.rest.length)).length, students: codes.length,
    ms: { median: times[Math.floor(times.length / 2)] || 0, p90: times[Math.floor(times.length * 0.9)] || 0, max: times[times.length - 1] || 0, total: Date.now() - t0 }, res };
}

const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(x: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)); return Array.from(new Uint8Array(b)).map((c) => c.toString(16).padStart(2, "0")).join(""); }

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  try {
    if (b.op === "check" && b.key) {
      const { data: kk } = await db.from("docs").select("data").eq("key", "sys:stupagecheck").maybeSingle();
      if (!kk || !kk.data || !kk.data.key || String(kk.data.key).length < 16 || kk.data.key !== String(b.key)) return out({ ok: false, error: "AUTH" }, 401);
      return out(await check(Array.isArray(b.codes) ? b.codes.map((x: any) => String(x).toUpperCase()) : undefined));
    }
    const token = String(b.token || "");
    if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
    const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
    if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
    if (b.op !== "student") return out({ ok: false, error: "unknown op" }, 400);
    const t0 = Date.now(), code = String(b.code || "").trim().toUpperCase();
    if (s.mode === "mgmt") {
      if (!/^ST-/.test(code)) return out({ ok: false, error: "code" }, 400);
      const r = build(code, await src(code));
      return out({ ok: true, data: r, ms: Date.now() - t0, _src: { db: true, view: "mgmt", at: new Date().toISOString() } });
    }
    const { data: own, error } = await db.rpc("coe_stupage_owns", { p_teacher: String(s.name || ""), p_code: code });
    if (error) throw new Error("owns: " + error.message);
    if (!own) return out({ ok: false, msg: "Only your own students." }, 403);
    const r = teacherView(build(code, await src(code)));
    return out({ ok: true, data: r, ms: Date.now() - t0, _src: { db: true, view: "teacher", at: new Date().toISOString() } });
  } catch (e) { return out({ ok: false, error: "db", why: String((e as Error).message || e) }, 500); }
});
