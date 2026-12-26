// CupOfEnglish · coe-peervid (26 Dec 2026, Misty 13:12: "the peer video on teacher directs to google drive and asking for access"):
// the class video of a peer review, played from our own private copy. Nobody needs a Google account, and nobody shares a file by hand.
// GET ?r=<peer_id>&k=<key>  → 302 to a link to the private copy (bucket peer-video) that ends after 6 hours. The key is made by coe-peer for that one review.
//                             No copy yet: it is made first (about 10 to 20 seconds).
// POST { op: "check", r } with x-coe-srv → follows the link of that review as a teacher does, and says whether the video plays
// POST { op: "copy" } with x-coe-srv → copies the videos of open reviews, and removes copies no open review needs (trigger on coe_peer, after an assignment)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const URL0 = Deno.env.get("SUPABASE_URL")!, KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, B = "peer-video";
const db = createClient(URL0, KEY, { auth: { persistSession: false } });
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (t: string) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
export async function peerKey(id: string) { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("peervid:" + id))).slice(0, 40); }
export const driveId = (u: unknown) => (String(u || "").match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]{10,80})/) || [])[1] || "";
const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
const say = (t: string, s = 200) => new Response(t, { status: s, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

// Google token for works@ (the owner of the class videos), read only
const b64u = (u: Uint8Array | string) => { const s = typeof u === "string" ? btoa(unescape(encodeURIComponent(u))) : btoa(String.fromCharCode(...u)); return s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
async function gToken() {
  const k = JSON.parse(Deno.env.get("GOOGLE_SA_JSON")!), now = Math.floor(Date.now() / 1000), head = b64u(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64u(JSON.stringify({ iss: k.client_email, sub: "works@cupofenglishatph.com", scope: "https://www.googleapis.com/auth/drive", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const der = Uint8Array.from(atob(String(k.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + body)));
  const j = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: head + "." + body + "." + b64u(sig) }) })).json();
  if (!j.access_token) throw new Error("Google sign-in failed"); return String(j.access_token);
}
const link = async (id: string) => { const { data } = await db.storage.from(B).createSignedUrl(id, 6 * 3600); return data ? data.signedUrl : ""; };   // empty when there is no copy
async function copy(id: string) {
  const a = { headers: { Authorization: "Bearer " + await gToken() } }, base = "https://www.googleapis.com/drive/v3/files/" + id + "?supportsAllDrives=true";
  const m = await (await fetch(base + "&fields=mimeType,size,trashed", a)).json();
  if (!/^video\//.test(m.mimeType || "") || m.trashed) throw new Error("not a video in the school Drive");
  const r = await fetch(base + "&alt=media", a); if (!r.ok || !r.body) throw new Error("drive " + r.status);
  const up = await fetch(URL0 + "/storage/v1/object/" + B + "/" + id, { method: "POST", body: r.body, duplex: "half",
    headers: { Authorization: "Bearer " + KEY, apikey: KEY, "x-upsert": "true", "Content-Type": m.mimeType === "video/quicktime" ? "video/mp4" : m.mimeType, "Content-Length": String(m.size), "Cache-Control": "max-age=3600" } } as any);
  if (!up.ok) throw new Error("storage " + up.status + " " + (await up.text()).slice(0, 120));
}
Deno.serve(async (req: Request) => {
  if (req.method === "GET") {
    const q = new URL(req.url).searchParams, r = String(q.get("r") || "").slice(0, 80), k = String(q.get("k") || "");
    if (!r || k !== await peerKey(r)) return say("This link is not complete. Open the review in the CupOfEnglish app and tap Watch the class.", 403);
    const { data: p } = await db.from("coe_peer").select("video,status,assigned_at").eq("peer_id", r).is("removed_at", null).maybeSingle();
    if (!p || !/^(Assigned|Submitted)$/.test(p.status || "") || Date.now() - Date.parse(p.assigned_at) > 100 * 864e5) return say("This review is closed, so its video is no longer here.", 410);
    const id = driveId(p.video); if (!id) return say("This review has no class video yet. Please ask Operations.", 404);
    let u = await link(id);
    if (!u) try { await copy(id); u = await link(id); } catch (e) { console.warn("peervid", r, String((e as Error).message || e)); }
    return u ? new Response(null, { status: 302, headers: { Location: u, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } }) : say("The video could not be opened. Please try again in a minute, or tell Operations.", 502);
  }
  if (req.method !== "POST") return out({ ok: false }, 405);
  const sk = req.headers.get("x-coe-srv") || ""; if (sk.length < 32) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("coe_srv_key").select("k").eq("k_hash", await sha(sk)).maybeSingle(); if (!s) return out({ ok: false, error: "AUTH" }, 401);
  let b: any = {}; try { b = await req.json(); } catch { /* empty */ }
  if (b.op === "check") {   // follows the teacher's own link for one review, the first and a middle piece only
    const r = String(b.r || ""), a = await fetch(URL0 + "/functions/v1/coe-peervid?r=" + encodeURIComponent(r) + "&k=" + await peerKey(r), { redirect: "manual" }), to = a.headers.get("location") || ""; if (a.status !== 302) return out({ ok: false, status: a.status, says: (await a.text()).slice(0, 200) });
    const p1 = await fetch(to, { headers: { Range: "bytes=0-65535" } }), x = new TextDecoder("latin1").decode(await p1.arrayBuffer()), p2 = await fetch(to, { headers: { Range: "bytes=5000000-5000999" } }); await p2.arrayBuffer();
    return out({ ok: p1.status === 206 && p2.status === 206, link: a.status, first: p1.status, middle: p2.status, type: p1.headers.get("content-type"), range: p2.headers.get("content-range"), mp4: x.slice(4, 8) === "ftyp", quickStart: x.includes("moov") });
  }
  const { data: L, error } = await db.from("coe_peer").select("video").eq("status", "Assigned").is("removed_at", null).gte("assigned_at", new Date(Date.now() - 60 * 864e5).toISOString());
  if (error) return out({ ok: false, error: error.message }, 500);
  const want = [...new Set((L || []).map((x: any) => driveId(x.video)).filter(Boolean))], { data: O } = await db.storage.from(B).list("", { limit: 1000 }), have = new Set((O || []).map((o: any) => o.name)), done: string[] = [], bad: string[] = [];
  for (const id of want) if (!have.has(id)) try { await copy(id); done.push(id); } catch (e) { bad.push(id + ": " + String((e as Error).message || e)); }
  const old = [...have].filter((n) => !want.includes(n)); if (old.length) await db.storage.from(B).remove(old);
  return out({ ok: !bad.length, copied: done.length, had: want.length - done.length - bad.length, removed: old.length, bad });
});
