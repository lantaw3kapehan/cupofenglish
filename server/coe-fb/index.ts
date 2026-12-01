// CupOfEnglish · 20 Oct 2026 · a student's monthly feedback for the parent report made in the app (management only).
// POST { token, code, op: "contact", set? } → v2: the parent's / student's email (get, or save with set: { parent, student }).
// POST { token, code } → { ok, stu: { en, cn }, hist: [...months from FEEDBACK DATA (sys:fb copy, every 30 min): l s r w total items[4][5] strengths areas next cn{…} course teacher month submitted],
//   sub: [ feedback sent in the app (writes tFbSubmit, last 45 days) that may not be in FEEDBACK DATA yet: { who, at, scores, texts } ] }
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now() || s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 401);
  const code = String(b.code || "").trim().toUpperCase(); if (!/^ST-\d{4}-\d{3}$/.test(code)) return out({ ok: false, error: "bad request" }, 400);
  if (b.op === "contact") {   // 20 Oct v2 · the parent's and the student's email (no column in DATABASE): kept in docs "contact:<code>", management only
    const key = "contact:" + code, em = (x: unknown) => String(x || "").trim().toLowerCase().slice(0, 120);
    if (b.set && typeof b.set === "object") {
      const v = { parent: em(b.set.parent), student: em(b.set.student), by: s.name, at: new Date().toISOString() };
      if ([v.parent, v.student].some((x) => x && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))) return out({ ok: true, data: { ok: false, msg: "Check the email address" } });
      const { error } = await db.from("docs").upsert({ key, scope: "mgmt", data: v, updated_at: new Date().toISOString() }, { onConflict: "key" });
      return error ? out({ ok: false, error: "db" }, 500) : out({ ok: true, data: { ok: true, contact: v } });
    }
    const { data: c } = await db.from("docs").select("data").eq("key", key).maybeSingle();
    return out({ ok: true, data: { ok: true, contact: c ? c.data : null } });
  }
  const [{ data: F }, { data: W }, { data: S }] = await Promise.all([
    db.rpc("student_parts", { p_code: code }),
    db.from("writes").select("who,created_at,args,status").eq("fn", "tFbSubmit").gte("created_at", new Date(Date.now() - 45 * 864e5).toISOString()).order("id", { ascending: false }).limit(400),
    db.from("coe_students").select("data").eq("code", code).is("removed_at", null).limit(1)]);
  const fb = F && F.fb && Array.isArray(F.fb.data) ? F.fb.data : [];
  const sub = (W || []).filter((w: any) => String((w.args || [])[1] || "").toUpperCase() === code && w.status !== "test")
    .map((w: any) => ({ who: w.who, at: w.created_at, scores: ((w.args || [])[2] || {}).scores || null, texts: ((w.args || [])[2] || {}).texts || null, month: ((w.args || [])[2] || {}).month || "" }));
  const d = S && S[0] && Array.isArray(S[0].data) ? S[0].data : [];
  return out({ ok: true, stu: { en: String(d[2] || ""), cn: String(d[1] || "") }, hist: fb, sub });
});
