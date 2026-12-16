// CupOfEnglish · coe-gift v1 (3631, 16 Dec 2026): complimentary (gift) lessons on a student's current package.
// Management only. POST { token, op: 'give', code, n, why } · { token, op: 'undo', code, at } · { token, op: 'list', code }
// The lessons go in coe_packages.gift (already counted in coe_pkg_calc.avail; the end date does not change).
// Every gift is kept in docs 'sys:gifts' (scope mgmt) so the Lesson Summary and Lessons Left pictures can show it as its own line.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const r1 = (x: number) => Math.round(x * 10) / 10;

async function docGet() { const { data } = await db.from("docs").select("data").eq("key", "sys:gifts").maybeSingle(); return (data && data.data && data.data.by) ? data.data : { by: {} }; }
async function docPut(d: any) { await db.from("docs").upsert({ key: "sys:gifts", scope: "mgmt", data: d, updated_at: new Date().toISOString() }, { onConflict: "key" }); }
async function pkgOf(code: string) {
  const { data } = await db.from("coe_packages").select("id,code,gift,buy,shared,enrolled").is("removed_at", null).eq("code", code).not("enrolled", "is", null)
    .order("active", { ascending: false, nullsFirst: false }).order("buy", { ascending: false, nullsFirst: false }).limit(1).maybeSingle();
  return data;
}
async function left(id: string) { const { data } = await db.from("coe_pkg_calc").select("avail,deadline").eq("id", id).maybeSingle(); return data || {}; }

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("mode,exp,name").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (s.mode !== "mgmt") return out({ ok: false, error: "Management only." }, 403);
  const code = String(b.code || "").trim().toUpperCase();
  if (!/^ST-\d{4}-\d{3}$/.test(code)) return out({ ok: false, error: "Choose a student." }, 400);
  const op = String(b.op || "list");

  if (op === "list") { const d = await docGet(); return out({ ok: true, gifts: d.by[code] || [] }); }

  const pk = await pkgOf(code);
  if (!pk) return out({ ok: false, error: "No current package to add lessons to." }, 400);
  const before = Number(pk.gift) || 0;

  if (op === "give") {
    const n = r1(Number(b.n) || 0), why = String(b.why || "").replace(/\s+/g, " ").trim().slice(0, 140);
    if (!(n >= 0.5 && n <= 10) || Math.round(n * 2) !== n * 2) return out({ ok: false, error: "Choose 0.5 to 10 lessons." }, 400);
    if (!why) return out({ ok: false, error: "Add the reason." }, 400);
    const after = r1(before + n);
    const { error } = await db.from("coe_packages").update({ gift: after, updated_at: new Date().toISOString() }).eq("id", pk.id);
    if (error) return out({ ok: false, error: error.message }, 500);
    const at = new Date().toISOString(), by = String(s.name || "Management");
    await db.from("coe_pkg_log").insert({ pkg: pk.id, code, what: "gift", detail: { n, why, by, before, after } });
    const d = await docGet(); (d.by[code] = d.by[code] || []).push({ n, why, by, at, pkg: pk.id, d: at.slice(0, 10) }); await docPut(d);
    const L = await left(pk.id);
    return out({ ok: true, n, why, at, gift: after, avail: L.avail ?? null, deadline: L.deadline ?? null });
  }

  if (op === "undo") {
    const d = await docGet(), list: any[] = d.by[code] || [], i = list.findIndex((x: any) => x.at === String(b.at || ""));
    if (i < 0) return out({ ok: false, error: "That gift is not on record." }, 404);
    const g = list[i]; if (g.pkg && g.pkg !== pk.id) return out({ ok: false, error: "That gift belongs to an earlier package." }, 400);
    const after = r1(Math.max(0, before - (Number(g.n) || 0)));
    const { error } = await db.from("coe_packages").update({ gift: after || null, updated_at: new Date().toISOString() }).eq("id", pk.id);
    if (error) return out({ ok: false, error: error.message }, 500);
    await db.from("coe_pkg_log").insert({ pkg: pk.id, code, what: "gift removed", detail: { n: g.n, why: g.why, by: String(s.name || ""), before, after } });
    list.splice(i, 1); if (list.length) d.by[code] = list; else delete d.by[code]; await docPut(d);
    const L = await left(pk.id);
    return out({ ok: true, gift: after, avail: L.avail ?? null });
  }
  return out({ ok: false, error: "bad op" }, 400);
});
