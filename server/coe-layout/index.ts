// CupOfEnglish · coe-layout v1 (7 Dec 2026 · 3408): the live layout checker (ui/layoutcheck.js) reports problems it finds on a screen.
// POST { token, items: [{ page, screen, kind, where, px }], vw, vh, ua, ver } → { ok, n }. No screen text is sent or kept.
// Only for a signed-in person (app_sessions); at most 20 items a call; same problem on the same screen is counted (seen) not repeated.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const KINDS = new Set(["text-out", "own-scroll", "past-edge", "overlap", "covered"]);
Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response(null, { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,role,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const items = (Array.isArray(b.items) ? b.items : []).filter((x: any) => x && KINDS.has(String(x.kind)) && x.page && x.where).slice(0, 20)
    .map((x: any) => ({ page: String(x.page).slice(0, 80), screen: String(x.screen || "").slice(0, 80), kind: String(x.kind), where: String(x.where).slice(0, 160), px: Math.max(0, Math.min(5000, Math.round(+x.px || 0))) }));
  if (!items.length) return out({ ok: true, n: 0 });
  const { data, error } = await db.rpc("coe_layout_note", { p_who: String(s.name || ""), p_role: String(s.role || ""), p_items: items, p_vw: Math.round(+b.vw || 0), p_vh: Math.round(+b.vh || 0), p_ua: String(b.ua || "").slice(0, 160), p_ver: String(b.ver || "").slice(0, 20) });
  if (error) return out({ ok: false, error: "save failed" }, 500);
  return out({ ok: true, n: data });
});
