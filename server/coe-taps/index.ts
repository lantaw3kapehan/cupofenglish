// CupOfEnglish · coe-taps (5 Nov 2026, release 1788): management taps that still waited on Google, answered by the database.
// POST { token, op: 'report', key }  → mgmtReport (parent report sheet): { ok, data: { fb, ok: true, report } }
//    report = the REPORT FILES row (coe_report_files, the same row the Reports list shows · coe-lists rfOut)
//    fb     = that month's feedback (docs sys:fb, Google's feedback_ push), checked against the FB:FEEDBACK DATA copy
//    Anything missing or not agreeing → { ok:false, fallback:true } and the app asks Google as before.
// POST { token, op: 'health' }       → mgmtHealth: Google's last answer as Google saved it (docs mgmt:mgmtHealth|[]), with its time.
//    (mail quota, Apps Script run time, warm-up and Google's slow list exist only on Google; the app refreshes them behind.)
// Management only (app_sessions, mode 'mgmt'). Read-only.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
// exactly coe-lists rfOut (the Reports list rows)
const rfOut = (x: any) => ({ key: String(x.rf_key), code: String(x.code ?? ""), teacher: String(x.teacher ?? ""), student: String(x.student ?? ""), month: String(x.month ?? ""), submitted: String(x.submitted ?? ""),
  total: x.total === null || x.total === "" || x.total === undefined ? null : Number(x.total), file: !!x.has_file, status: String(x.status || "Ready"), by: String(x.by_name || ""), at: String(x.at_text || ""), note: String(x.note || "") });
async function isMgmt(token: string) {
  const { data: s } = await db.from("app_sessions").select("mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  return !!(s && new Date(s.exp).getTime() > Date.now() && s.mode === "mgmt");
}
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  if (!(await isMgmt(token))) return out({ ok: false, error: "AUTH" }, 401);
  const op = String(b.op || "");
  try {
    if (op === "report") {
      const key = String(b.key || ""); const m = key.match(/^(ST-[\w-]+)\|\|([^|]+)\|\|(\d{4}-\d{2})$/);
      if (!m) return out({ ok: false, fallback: true, why: "key" });
      const { data: R, error } = await db.rpc("coe_taps_report", { p_key: key }); if (error || !R) return out({ ok: false, fallback: true, why: "db" });
      const rf = Array.isArray(R.rf) ? R.rf : []; if (rf.length !== 1) return out({ ok: false, fallback: true, why: "report row " + rf.length });
      // a Sent / Returned save newer than the row (the row learns "Sent" from Google's list copy): Google has the newer state
      const x0 = rf[0], seen = Math.max(Date.parse(x0.synced_at_doc || "") || 0, Date.parse(x0.db_at || "") || 0);
      // 3475 (Celine 8 Dec 20:44: Eric, Jasper, Weiwei would not open): after Return → resubmit the row's wid is the resubmission and its db_at is the
      // Return itself, so the Return save looked "newer" (the old 2-minute margin was for Google's copy, and Google is off for management).
      // Only a save that came after the row's last database update counts as newer.
      if ((Array.isArray(R.w) ? R.w : []).some((w: any) => Number(w.id) !== Number(x0.wid || 0) && Date.parse(w.at) > seen + 2e3)) return out({ ok: false, fallback: true, why: "newer save" });
      const report = rfOut(x0), T = m[2].trim().toUpperCase(), mo = m[3];
      const L = (Array.isArray(R.fb) ? R.fb : []).filter((e: any) => e && String(e.month) === mo && String(e.teacher || "").trim().toUpperCase() === T);
      if (L.length !== 1) return out({ ok: false, fallback: true, why: "feedback " + L.length });
      const fb = L[0], fd = Array.isArray(R.fd) ? R.fd : [];
      // the sheet copy of FEEDBACK DATA must say the same (same submission time and total), else Google's push may be behind
      if (fd.length && !fd.some((x: any) => String(x[0] ?? "") === String(fb.submitted ?? "") && Number(x[1]) === Number(fb.total))) return out({ ok: false, fallback: true, why: "feedback copy differs" });
      return out({ ok: true, data: { fb, ok: true, report }, src: { report: "coe_report_files", fb: "sys:fb " + R.fbat } });
    }
    if (op === "health") {
      const { data: H, error } = await db.rpc("coe_taps_health"); if (error || !H || H.data == null) return out({ ok: false, fallback: true });
      return out({ ok: true, data: H.data, at: H.at });
    }
    return out({ ok: false, error: "unknown op" }, 400);
  } catch (_e) { return out({ ok: false, fallback: true, why: "error" }); }
});
