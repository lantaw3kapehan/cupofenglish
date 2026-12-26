// CupOfEnglish · coe-peer (7 Nov 2026, releases 1850–1852): peer reviews and "QA evaluation opened" from the database.
// POST { token, action, ... }
//   form   { id }    → the review assigned to me (coe_peer) + the form (docs sys:peerform)   — same shape as Google's tPeerForm
//   mine   {}        → my reviews still to do (coe_peer, status Assigned) — the list on Today
//   given  { name? } → the peer reviews a teacher has received (coe_peer_answers) — the Growth page list (teacher: own; management: any)
//   qaseen { ts? }   → remember / read the newest QA evaluation I opened (docs qaseen:<name>), so it clears on every device
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
async function peerKey(id: string) { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), b = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("peervid:" + id)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 40); }   // the same as in coe-peervid

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const me = String(s.name || "").trim(), lc = me.toLowerCase(), a = String(b.action || ""), mgmt = s.mode === "mgmt";
  try {
    if (a === "form") {
      const id = String(b.id || "").slice(0, 80); if (!id) return out({ ok: false, msg: "Review not found." });
      const { data, error } = await db.rpc("coe_peer_form", { p_name: me, p_id: id });
      if (error) return out({ ok: false, fallback: true, error: error.message });
      // 26 Dec 2026: the video opens from our private copy (coe-peervid), never from Google Drive, so no access request can come
      const v = data && data.ok && data.a ? String(data.a.video || "") : "";
      if (/^https:\/\/drive\.google\.com\/(file\/d\/|open\?id=)[A-Za-z0-9_-]{10,80}/.test(v)) data.a.video = Deno.env.get("SUPABASE_URL") + "/functions/v1/coe-peervid?r=" + encodeURIComponent(data.a.id) + "&k=" + await peerKey(String(data.a.id));
      return out(data || { ok: false, fallback: true });
    }
    if (a === "mine") {
      const { data, error } = await db.from("coe_peer").select("peer_id,month,teacher,student,st_code,class_date,class_time,status,evaluator")
        .ilike("evaluator", me).eq("status", "Assigned").is("removed_at", null).order("assigned_at", { ascending: false }).limit(20);
      if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, peer: (data || []).filter((x: any) => String(x.evaluator || "").toLowerCase() === lc).map((x: any) => ({ id: x.peer_id, month: x.month, evaluator: x.evaluator, teacher: x.teacher,
        student: x.student || "", code: x.st_code || "", date: String(x.class_date || "").slice(0, 10), time: x.class_time || "", status: x.status })) });
    }
    if (a === "given") {
      const who = mgmt && b.name ? String(b.name).trim().slice(0, 60) : me; if (!who) return out({ ok: false });
      const { data, error } = await db.rpc("coe_peer_given_to", { p_teacher: who });
      if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, name: who, list: data || [] });
    }
    if (a === "qaseen") {
      const key = "qaseen:" + lc, { data: d0 } = await db.from("docs").select("data").eq("key", key).maybeSingle();
      let ts = Number(d0 && d0.data && d0.data.ts) || 0; const nts = Number(b.ts) || 0;
      if (nts > ts && nts < Date.now() + 864e5) {
        ts = nts; const { error } = await db.from("docs").upsert({ key, scope: "pres", data: { ts, at: new Date().toISOString() }, updated_at: new Date().toISOString() });
        if (error) return out({ ok: false, error: error.message });
      }
      return out({ ok: true, ts });
    }
    return out({ ok: false, error: "Unknown action" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as Error).message || e) }, 500); }
});
