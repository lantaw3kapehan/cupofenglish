// CupOfEnglish · phone notifications (19 Oct 2026). Free web push: Apple/Google deliver it, no phone numbers.
// POST { op: "key" } → the app's public sending key (made here once, kept in coe_push_keys; nobody types it).
// POST { op: "sub", token, sub } → this phone gets this teacher's reminders (sub = the browser's PushSubscription JSON).
// POST { op: "unsub", endpoint } → stop on this phone.
// POST { op: "test", token } → a test notification to her own phones.
// POST { op: "status", token } → how many phones are on for her.
// POST { op: "prefs", token, kinds? } → management: which phone alerts (late, msg, leave, trial, qa, setup).
// POST { op: "who", token } → management: which teachers have phone reminders on.
// POST { op: "drain" } → send what coe_push() queued (called by the database: coe-push-drain every minute, and at once by coe_push()).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
let KEYS: { pub: string; priv: string } | null = null;
async function keys() {
  if (KEYS) return KEYS;
  let { data } = await db.from("coe_push_keys").select("pub,priv").eq("id", 1).maybeSingle();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await db.from("coe_push_keys").upsert({ id: 1, pub: k.publicKey, priv: k.privateKey }, { onConflict: "id", ignoreDuplicates: true });
    ({ data } = await db.from("coe_push_keys").select("pub,priv").eq("id", 1).maybeSingle());
  }
  KEYS = data!; webpush.setVapidDetails("mailto:operations@cupofenglishatph.com", KEYS.pub, KEYS.priv); return KEYS;
}
async function who(token: string) {
  if (token.length < 16) return null;
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  return s && new Date(s.exp).getTime() > Date.now() && s.name ? s : null;
}
async function drain() {
  await keys();
  const stale = new Date(Date.now() - 2 * 60e3).toISOString(), since = new Date(Date.now() - 864e5).toISOString();
  const { data: open } = await db.from("coe_push_queue").select("id").is("sent_at", null).lt("tries", 5).gt("created_at", since).order("id").limit(50);
  let sent = 0;
  for (const o of open || []) {
    const { data: rows } = await db.from("coe_push_queue").update({ claimed_at: new Date().toISOString() }).eq("id", o.id).is("sent_at", null)
      .or(`claimed_at.is.null,claimed_at.lt.${stale}`).select("id,to_name,title,body,url,tag,tries");
    const q = rows && rows[0]; if (!q) continue;   // another drain has it
    const { data: subs } = await db.from("coe_push_subs").select("endpoint,keys").eq("name", q.to_name);
    if (!subs || !subs.length) { await db.from("coe_push_queue").update({ sent_at: new Date().toISOString(), result: "no phone" }).eq("id", q.id); continue; }
    const msg = JSON.stringify({ title: q.title, body: q.body || "", url: q.url || "./", tag: q.tag || "coe" });
    let ok = 0, err = "";
    for (const s of subs) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, msg, { TTL: 3 * 3600, urgency: "high" });
        ok++; await db.from("coe_push_subs").update({ last_ok: new Date().toISOString(), fails: 0 }).eq("endpoint", s.endpoint);
      } catch (e: any) {
        const c = e && e.statusCode; err = String(c || (e && e.message) || e).slice(0, 120);
        if (c === 404 || c === 410) await db.from("coe_push_subs").delete().eq("endpoint", s.endpoint);   // the phone turned it off / uninstalled
      }
    }
    if (ok) { sent++; await db.from("coe_push_queue").update({ sent_at: new Date().toISOString(), result: ok + " phone" + (ok > 1 ? "s" : "") }).eq("id", q.id); }
    else await db.from("coe_push_queue").update({ tries: (q.tries || 0) + 1, claimed_at: null, result: err, sent_at: (q.tries || 0) >= 4 ? new Date().toISOString() : null }).eq("id", q.id);
  }
  return sent;
}
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  try {
    if (b.op === "key") return out({ ok: true, key: (await keys()).pub });
    if (b.op === "drain") return out({ ok: true, sent: await drain() });
    if (b.op === "unsub") { if (b.endpoint) await db.from("coe_push_subs").delete().eq("endpoint", String(b.endpoint)); return out({ ok: true }); }
    const s = await who(String(b.token || "")); if (!s) return out({ ok: false, error: "AUTH" }, 401);
    const name = String(s.name).trim().toLowerCase();
    if (b.op === "sub") {
      const sub = b.sub || {}; if (!/^https:\/\//.test(String(sub.endpoint || "")) || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) return out({ ok: false, error: "bad subscription" }, 400);
      const { error } = await db.from("coe_push_subs").upsert({ endpoint: sub.endpoint, name, mode: s.mode, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth }, ua: String(req.headers.get("user-agent") || "").slice(0, 160), fails: 0 }, { onConflict: "endpoint" });
      return error ? out({ ok: false, error: "db" }, 500) : out({ ok: true });
    }
    if (b.op === "test") {
      await db.from("coe_push_queue").insert({ to_name: name, title: "🔔 Notifications are on", body: s.mode === "mgmt" ? "You'll get the phone alerts you pick in the app." : "You'll get:\n• Your first class, 2 hours before\n• After your last class, only if a video, homework or class note is missing", url: "./?go=today", tag: "test" });
      return out({ ok: true, sent: await drain() });
    }
    if (b.op === "prefs") {   // management: which phone alerts this person wants
      if (s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 401);
      const OK = ["late", "msg", "leave", "trial", "qa", "setup"];
      if (Array.isArray(b.kinds)) {
        const kinds = b.kinds.map(String).filter((k: string) => OK.includes(k));
        const { error } = await db.from("coe_push_prefs").upsert({ name, kinds, updated_at: new Date().toISOString() }, { onConflict: "name" });
        if (error) return out({ ok: false, error: "db" }, 500);
      }
      const { data } = await db.from("coe_push_prefs").select("kinds").eq("name", name).maybeSingle();
      const { count } = await db.from("coe_push_subs").select("endpoint", { count: "exact", head: true }).eq("name", name);
      return out({ ok: true, kinds: (data && data.kinds) || [], phones: count || 0 });
    }
    if (b.op === "who") {   // management: which teachers have phone reminders on
      if (s.mode !== "mgmt") return out({ ok: false, error: "AUTH" }, 401);
      const { data: T } = await db.rpc("coe_teachers_active");
      const { data: S } = await db.from("coe_push_subs").select("name,ua,created_at,last_ok");
      const by: Record<string, any[]> = {}; (S || []).forEach((x: any) => (by[x.name] = by[x.name] || []).push(x));
      const dev = (ua: string) => /iPhone|iPad/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "phone";
      const list = (T || []).map((t: any) => { const L = by[String(t.name).toLowerCase()] || [];
        return { name: t.name, phones: L.length, devices: [...new Set(L.map((x: any) => dev(String(x.ua || ""))))], since: L.map((x: any) => x.created_at).sort()[0] || null, last: L.map((x: any) => x.last_ok).filter(Boolean).sort().pop() || null }; });
      return out({ ok: true, list });
    }
    if (b.op === "status") { const { count } = await db.from("coe_push_subs").select("endpoint", { count: "exact", head: true }).eq("name", name); return out({ ok: true, phones: count || 0 }); }
    return out({ ok: false, error: "unknown op" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as any)?.message || e).slice(0, 200) }, 500); }
});
