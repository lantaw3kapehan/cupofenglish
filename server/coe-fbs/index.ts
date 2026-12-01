// CupOfEnglish · coe-fbs (8 Nov 2026, 1916): the signed-in teacher's monthly feedback status from the database (docs sys:fbs).
// The app lays this over Google's tFbStatus list, so feedback saved straight to the database (since 1853) shows as done at once.
// POST { token } → { ok, month, done: { CODE: {at,total,via,ts} }, fix: { CODE: ... } }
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
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const lc = String(s.name || "").trim().toLowerCase();
  const { data: d } = await db.from("docs").select("data,updated_at").eq("key", "sys:fbs").maybeSingle();
  const F: any = (d && d.data) || {};
  return out({ ok: true, month: (F.mo && F.mo.key) || "", done: (F.done || {})[lc] || {}, fix: (F.fix || {})[lc] || {}, at: d && d.updated_at });
});
