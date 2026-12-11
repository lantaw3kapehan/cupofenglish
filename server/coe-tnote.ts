// CupOfEnglish · coe-tnote (3562, 11 Dec 2026 · Misty): "For the teacher" notes per student.
// Two kinds: parent (Parent asks: tags + the parent's words in English) · mgmt (From management). One place to set them: the student page.
// Teachers tap "Got it" once per new or changed note (ver); a check-again date (default 3 months) shows in To do; teachers can suggest a note.
// POST { token, op, ... }
//   teacher: mine → { notes } (her students: classes from 2 days ago to 21 days ahead) · got { id, ver } · suggest { code, body }
//   mgmt:    all  → { notes (with got / need teachers), sugg (new), due (check_on reached) } · save { id?, code, kind, tags, body, check_on? }
//            remove { id } · keep { id } (still true → check again in 3 months) · sugg { id, action: add | dismiss }
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n = 200) => String(x == null ? "" : x).trim().slice(0, n);
const TAGS = ["nohw", "speak", "read", "gram", "slow", "cn", "nocn", "exam"];
const CODE = /^ST-\d{4}-\d{3}$/;
const today = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const plus3m = () => { const d = new Date(Date.now() + 8 * 3600e3); d.setUTCMonth(d.getUTCMonth() + 3); return d.toISOString().slice(0, 10); };

async function teachersOf(codes: string[]) {   // who teaches each student now: classes from 2 days ago to 21 days ahead
  const out: Record<string, string[]> = {}; if (!codes.length) return out;
  const { data } = await db.from("classes").select("code,teachers").in("code", codes).eq("cancelled", false)
    .gte("starts_at", new Date(Date.now() - 2 * 864e5).toISOString()).lte("starts_at", new Date(Date.now() + 21 * 864e5).toISOString()).limit(5000);
  for (const r of data || []) { const c = String(r.code || "").toUpperCase(); for (const t of (r.teachers || [])) { const k = String(t).toLowerCase(); (out[c] = out[c] || []); if (out[c].indexOf(k) < 0) out[c].push(k); } }
  return out;
}

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const me = str(s.name, 60), lc = me.toLowerCase().replace(/^teacher\s+/, ""), op = str(b.op, 20), mgmt = s.mode === "mgmt";

  if (!mgmt) {   // a teacher
    const { data: cl } = await db.from("classes").select("code").contains("teachers", JSON.stringify([lc])).eq("cancelled", false)
      .gte("starts_at", new Date(Date.now() - 2 * 864e5).toISOString()).lte("starts_at", new Date(Date.now() + 21 * 864e5).toISOString()).limit(3000);
    const mine = [...new Set((cl || []).map((r: any) => String(r.code || "").toUpperCase()).filter((c: string) => CODE.test(c)))];
    if (op === "mine") {
      if (!mine.length) return out({ ok: true, notes: [] });
      const { data: N } = await db.from("coe_tnotes").select("id,code,kind,tags,body,ver,by_name,updated_at").in("code", mine).is("removed_at", null);
      const ids = (N || []).map((n: any) => n.id), got = new Set<string>();
      if (ids.length) { const { data: A } = await db.from("coe_tnote_ack").select("note_id,ver").in("note_id", ids).eq("teacher", lc); for (const a of A || []) got.add(a.note_id + ":" + a.ver); }
      return out({ ok: true, notes: (N || []).map((n: any) => ({ id: n.id, code: n.code, kind: n.kind, tags: n.tags, body: n.body, ver: n.ver, by: n.kind === "mgmt" ? n.by_name : "", at: n.updated_at, got: got.has(n.id + ":" + n.ver) })) });
    }
    if (op === "got") {
      const id = Number(b.id), ver = Number(b.ver);
      const { data: n } = await db.from("coe_tnotes").select("id,code,ver").eq("id", id).is("removed_at", null).maybeSingle();
      if (!n || mine.indexOf(String(n.code).toUpperCase()) < 0) return out({ ok: false, error: "This note is not for your students." });
      await db.from("coe_tnote_ack").upsert({ note_id: id, ver: ver || n.ver, teacher: lc }, { onConflict: "note_id,ver,teacher", ignoreDuplicates: true });
      return out({ ok: true });
    }
    if (op === "suggest") {
      const code = str(b.code, 20).toUpperCase(), body = str(b.body, 500);
      if (mine.indexOf(code) < 0) return out({ ok: false, error: "Choose one of your students." });
      if (body.length < 3) return out({ ok: false, error: "Write what the parent asked." });
      const { error } = await db.from("coe_tnote_sugg").insert({ code, teacher: lc, body });
      return out(error ? { ok: false, error: "Not sent · try again" } : { ok: true });
    }
    return out({ ok: false, error: "unknown op" }, 400);
  }

  // management
  if (op === "all") {
    const [{ data: N }, { data: S }] = await Promise.all([
      db.from("coe_tnotes").select("*").is("removed_at", null).order("updated_at", { ascending: false }).limit(2000),
      db.from("coe_tnote_sugg").select("*").eq("status", "new").order("at", { ascending: true }).limit(200)]);
    const notes = N || [], codes = [...new Set(notes.map((n: any) => String(n.code).toUpperCase()))];
    const T = await teachersOf(codes), ids = notes.map((n: any) => n.id), A: Record<string, string[]> = {};
    if (ids.length) { const { data: AA } = await db.from("coe_tnote_ack").select("note_id,ver,teacher,at").in("note_id", ids); for (const a of AA || []) (A[a.note_id + ":" + a.ver] = A[a.note_id + ":" + a.ver] || []).push(a.teacher); }
    const t0 = today();
    return out({ ok: true, today: t0,
      notes: notes.map((n: any) => { const need = T[String(n.code).toUpperCase()] || [], got = A[n.id + ":" + n.ver] || [];
        return { id: n.id, code: n.code, kind: n.kind, tags: n.tags, body: n.body, ver: n.ver, by: n.by_name, at: n.updated_at, check_on: n.check_on, got, need, due: !!(n.check_on && n.check_on <= t0) }; }),
      sugg: (S || []).map((x: any) => ({ id: x.id, code: x.code, teacher: x.teacher, body: x.body, at: x.at })) });
  }
  if (op === "save") {
    const id = Number(b.id) || 0, code = str(b.code, 20).toUpperCase(), kind = b.kind === "mgmt" ? "mgmt" : "parent";
    const tags = kind === "parent" ? [...new Set((Array.isArray(b.tags) ? b.tags : []).map(String).filter((t: string) => TAGS.indexOf(t) > -1))] : [];
    const body = str(b.body, 500), check_on = /^\d{4}-\d{2}-\d{2}$/.test(String(b.check_on || "")) ? String(b.check_on) : plus3m();
    if (!CODE.test(code)) return out({ ok: false, error: "Choose a student." });
    if (!tags.length && body.length < 3) return out({ ok: false, error: kind === "parent" ? "Tap what the parent asked, or write it." : "Write the note." });
    if (id) {
      const { data: old } = await db.from("coe_tnotes").select("*").eq("id", id).is("removed_at", null).maybeSingle();
      if (!old) return out({ ok: false, error: "This note was removed · open the student again." });
      const changed = old.body !== body || JSON.stringify([...(old.tags || [])].sort()) !== JSON.stringify([...tags].sort()) || old.kind !== kind;
      const { data: n, error } = await db.from("coe_tnotes").update({ kind, tags, body, check_on, by_name: me, ver: changed ? old.ver + 1 : old.ver, updated_at: new Date().toISOString() }).eq("id", id).select("id,ver").single();
      return out(error ? { ok: false, error: "Not saved · try again" } : { ok: true, id: n.id, ver: n.ver, changed });
    }
    const { data: n, error } = await db.from("coe_tnotes").insert({ code, kind, tags, body, check_on, by_name: me }).select("id,ver").single();
    return out(error ? { ok: false, error: "Not saved · try again" } : { ok: true, id: n.id, ver: n.ver, changed: true });
  }
  if (op === "remove") { const { error } = await db.from("coe_tnotes").update({ removed_at: new Date().toISOString(), removed_by: me }).eq("id", Number(b.id)).is("removed_at", null); return out(error ? { ok: false, error: "Not removed · try again" } : { ok: true }); }
  if (op === "keep") { const { error } = await db.from("coe_tnotes").update({ check_on: plus3m() }).eq("id", Number(b.id)).is("removed_at", null); return out(error ? { ok: false, error: "Not saved · try again" } : { ok: true, check_on: plus3m() }); }
  if (op === "sugg") {
    const { data: x } = await db.from("coe_tnote_sugg").select("*").eq("id", Number(b.id)).eq("status", "new").maybeSingle();
    if (!x) return out({ ok: false, error: "Already handled." });
    let note_id: number | null = null;
    if (b.action === "add") { const { data: n } = await db.from("coe_tnotes").insert({ code: x.code, kind: "parent", tags: [], body: x.body, check_on: plus3m(), by_name: me }).select("id").single(); note_id = n ? n.id : null; }
    await db.from("coe_tnote_sugg").update({ status: b.action === "add" ? "added" : "dismissed", decided_by: me, decided_at: new Date().toISOString(), note_id }).eq("id", x.id);
    return out({ ok: true, note_id });
  }
  return out({ ok: false, error: "unknown op" }, 400);
});
