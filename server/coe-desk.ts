// CupOfEnglish · coe-desk v4 (3777, 24 Dec 2026: op mock, IELTS mock classes · v3 3774, 23 Dec 2026: op notice for Notices · v2 3764, 23 Dec 2026: op dl for Deadlines · v1 3762, Misty: "fix the root"): the one list for Overview and To Do. Management only.
// POST { token, op: "get", fresh? }                          → { ok, at, day, num, items, done }   fresh = work it out again now (Refresh)
// POST { token, op: "mark", k, act, label, title, sig, back? } → the same; the line stays away until back (ISO) or until it changes
// POST { token, op: "undo", k }                               → the same
// POST { token, op: "dl" }                                    → { ok, marks, pay, th }   Deadlines: what is done (no amounts)
// POST { token, op: "notice" }                                → { ok, miss, pc, last }   Notices: Meeting IDs still missing, last progress checks, last app use per teacher
// POST { token, op: "mock", code?, starts?: [ISO], on? }     → with starts: these classes become a MOCK CLASS (or a lesson again); always → { ok, by: { code: { of, used, booked, next, u } }, n }
// The President's lines are not sent to Operations. Rules: SQL coe_desk_list / coe_desk_read / coe_desk_dl. Source: server/coe-desk.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n: number) => String(x == null ? "" : x).trim().slice(0, n);
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = str(b.token, 200); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,role,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (s.mode !== "mgmt") return out({ ok: false, error: "Management only" }, 403);
  const me = str(s.name, 60), pres = /pres/i.test(String(s.role || "")), op = str(b.op, 10) || "get";
  const read = async () => { const { data, error } = await db.rpc("coe_desk_read", { p_pres: pres }); return error || !data ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out({ ...data, me }); };
  const build = async () => { const { error } = await db.rpc("coe_desk_build"); return error; };
  if (op === "get") {
    if (b.fresh) { const e = await build(); if (e) return out({ ok: false, error: "Not refreshed. Try again." }, 500); }
    return await read();
  }
  if (op === "dl") { const { data, error } = await db.rpc("coe_desk_dl"); return error || !data ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out(data); }
  if (op === "notice") { const { data, error } = await db.rpc("coe_notice_facts"); return error || !data ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out(data); }
  if (op === "mock") {
    let n = 0; const st = (Array.isArray(b.starts) ? b.starts : []).slice(0, 10).map((x: unknown) => str(x, 40)).filter((x: string) => !isNaN(Date.parse(x)));
    if (st.length) { const { data, error } = await db.rpc("coe_mock_set", { p_code: str(b.code, 20), p_starts: st, p_on: b.on !== false, p_who: me }); if (error || !data) return out({ ok: false, error: "Not saved. Try again." }, 500); if (!data.ok) return out(data); n = data.n; }
    const { data, error } = await db.rpc("coe_mock_facts"); return error || !data ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out({ ...data, n });
  }
  if (op === "mark") {
    const k = str(b.k, 200), act = str(b.act, 60); if (!k || !act) return out({ ok: false, error: "Nothing to save" }, 400);
    const back = b.back && !isNaN(Date.parse(b.back)) ? new Date(b.back).toISOString() : null, title = str(b.title, 160), label = str(b.label, 160);
    const { error } = await db.from("coe_desk_mark").upsert({ k, act, label, title, sig: str(b.sig, 80), by_name: me, at: new Date().toISOString(), back_at: back }, { onConflict: "k" });
    if (error) return out({ ok: false, error: "Not saved. Try again." }, 500);
    await db.from("coe_desk_log").insert({ who: me, k, act, title });
    // deno-lint-ignore no-explicit-any
    (globalThis as any).EdgeRuntime?.waitUntil?.(new Promise((r) => setTimeout(r, 4000)).then(build));   // the record it changed is read again
    return await read();
  }
  if (op === "undo") {
    const k = str(b.k, 200); const { error } = await db.from("coe_desk_mark").delete().eq("k", k); if (error) return out({ ok: false, error: "Not saved. Try again." }, 500);
    await db.from("coe_desk_log").insert({ who: me, k, act: "undo", undo: true });
    return await read();
  }
  return out({ ok: false, error: "unknown op" }, 400);
});

