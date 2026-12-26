// coe-myfeedback v1 (3823, 26 Dec 2026, Misty 19:00: "the comments and feedback from interview, to trainings she should also see on her record").
// A signed-in teacher reads her own feedback (coe_my_feedback). The name comes from the sign-in, never from the request. Read only.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const O = "https://app.cupofenglishatph.com", H = { "Access-Control-Allow-Origin": O, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let token = ""; try { token = String((JSON.parse(await req.text()) || {}).token || "").slice(0, 200); } catch { return out({ ok: false, error: "bad request" }, 400); }
  if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || !s.name || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const { data, error } = await db.rpc("coe_my_feedback", { p_name: s.name });
  return error ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out({ ok: true, list: data || [] });
});
