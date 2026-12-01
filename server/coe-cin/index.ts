// CupOfEnglish · coe-cin (26 Oct 2026) · teachers' "I'm in" (classIn) and first-class time-in (timeIn) of one day, straight from the database
// (read-only). The Schedule's check-ins otherwise come from Google's last schedule copy, which can lag; this shows a tap at once.
// POST { token, day: 'yyyy-mm-dd', detail? } → { ok, list: [{ kind: 'ci'|'ti', id, start, who, at, time, status, mins }] }  (time/status from Google's answer when done)
// v3 (7 Nov 2026, release 1865): teachers may read their OWN day (the "I'm in" timeline); detail:1 adds the timeline facts per entry:
//   tapAt (the tap, 1864), sentAt (the screen share finished and the app sent it), doneAt (saved, screen proof uploaded), proof, device,
//   speed, place / location note, student, end. Management sees everyone; a teacher only herself.
// v4 (7 Nov 2026, release 1866): warnings (flag) go to management only.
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
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const mgr = s.mode === "mgmt", me = String(s.name || "").trim().toLowerCase();
  if (!mgr && !me) return out({ ok: false, error: "AUTH" }, 401);
  const day = /^\d{4}-\d{2}-\d{2}$/.test(String(b.day || "")) ? String(b.day) : new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  const lo = new Date(Date.parse(day + "T00:00:00+08:00") - 3 * 3600e3).toISOString(), hi = new Date(Date.parse(day + "T00:00:00+08:00") + 27 * 3600e3).toISOString();
  let q = db.from("writes").select("fn,who,args,status,result,created_at,done_at").in("fn", ["classIn", "timeIn"]).gte("created_at", lo).lt("created_at", hi);
  if (!mgr) q = q.ilike("who", me);
  const { data: W, error } = await q.order("id").limit(2000);
  if (error) return out({ ok: false, error: "db" }, 500);
  const det = !!b.detail;
  const list = (W || []).filter((w: any) => w.status !== "error" && w.status !== "test").map((w: any) => {
    const ci = w.fn === "classIn", e = ci ? ((w.args || [])[1] || {}) : {}, dv = (w.args || [])[ci ? 2 : 1] || {}, r = (w.result && (ci ? w.result.classIn : w.result.timeIn)) || {};
    const o: any = { kind: ci ? "ci" : "ti", id: String(e.id || ""), start: String(e.start || ""), who: w.who, at: w.created_at, time: r.time || "", status: r.status || "", mins: r.mins ?? null };
    if (det) Object.assign(o, { end: String(e.end || ""), student: String(e.student || ""), code: String(e.code || ""), tapAt: r.tapAt || null, sentAt: w.created_at, doneAt: w.done_at, saved: w.status,
      proof: r.proof || "", flag: mgr ? (r.flag || "") : "", device: typeof dv.device === "string" ? dv.device : "", speed: r.speed || (typeof dv.speed === "string" ? dv.speed : ""),
      place: r.place || "", locNote: typeof dv.locErr === "string" ? dv.locErr : "", shotNote: typeof dv.shotErr === "string" ? dv.shotErr : "" });
    return o;
  }).filter((x: any) => x.kind === "ti" || x.id);
  return out({ ok: true, day, list });
});
