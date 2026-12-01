// CupOfEnglish · coe-pkgcheck (5 Nov 2026, 1786) · "Lessons to confirm" — lessons taught before a package's recorded purchase date
// that the package does not count, waiting for management (Misty: "have a row for Celine to confirm before we send to parents").
// POST { token, op: 'list' }                      → { ok, at, rows: [...] }  (open checks with lessons left now / if counted)
// POST { token, op: 'decide', id, choice, note? } → { ok, left_before, left_after }  choice: 'count' | 'older_balance'
// Management only. The database does the work (coe_pkg_checks_list / coe_pkg_check_decide, logged in coe_pkg_log).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
let LIST: { at: number; rows: any } | null = null;   // 5 Nov 20:15: the list takes ~7 s to work out; every To do open shared one answer for 60 s
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now() || s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 401);
  const op = String(b.op || "list");
  if (op === "list") {
    if (LIST && Date.now() - LIST.at < 60e3 && !b.fresh) return out({ ok: true, at: LIST.at, rows: LIST.rows });
    const { data, error } = await db.rpc("coe_pkg_checks_list");
    if (error) return out({ ok: false, error: "db" }, 500);
    LIST = { at: Date.now(), rows: data || [] };
    return out({ ok: true, at: LIST.at, rows: LIST.rows });
  }
  if (op === "decide") {
    const id = Number(b.id), choice = String(b.choice || ""), note = b.note == null ? null : String(b.note).slice(0, 300);
    if (!(id > 0) || !["count", "older_balance"].includes(choice)) return out({ ok: false, error: "bad request" }, 400);
    const n0 = String(s.name || "").trim(), who = n0 === "CupOfEnglish" ? "Misty" : n0; if (!who) return out({ ok: false, error: "AUTH" }, 401);
    const { data, error } = await db.rpc("coe_pkg_check_decide", { p_id: id, p_choice: choice, p_who: who, p_note: note }); LIST = null;
    if (error) return out({ ok: false, error: "db" }, 500);
    return out(data && typeof data === "object" ? data : { ok: false, error: "db" });
  }
  return out({ ok: false, error: "unknown op" }, 400);
});
