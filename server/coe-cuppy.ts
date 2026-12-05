// CupOfEnglish · coe-cuppy (5 Dec 2026 · 3359 · Misty: "Can we use Cuppy for teachers too?") · Teacher Cuppy's daily tip.
// Tips live in coe_cuppy_tips (management edits them in the app). Each teacher's own state is in docs "cuppy:<name>":
//   { on, hop, saved:[id], seen:{id:"YYYY-MM-DD"}, day:{date,id,why}, notnow:"YYYY-MM-DD" }
// Rules: one tip a day (the same all day on every device) · about half from the teacher's QA growth area (lowest score in her
// latest QA evaluation, coe_qa) · no tip again within 30 days · "Not now" hides it until tomorrow · Cuppy can be switched off.
// POST { token, action, ... }
//   teacher: get · another · notnow · save {id} · unsave {id} · set {hop?}
//   management: tips (all tips + how many teachers saw / saved each in 30 days) · upsert {id?, area, title, body, is_on?} · toggle {id, is_on}
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const AREAS = ["ins", "com", "eng", "ada", "pro"];
const AREA_NAME: Record<string, string> = { ins: "Instruction", com: "Communication", eng: "Engagement", ada: "Adaptability", pro: "Professional Practice" };
const manila = (t = Date.now()) => new Date(t + 8 * 36e5).toISOString().slice(0, 10);
const daysAgo = (d: string, today: string) => Math.round((Date.parse(today) - Date.parse(d)) / 864e5);
const hash = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };

async function growthArea(lc: string): Promise<string> {   /* the lowest-scored QA domain in the teacher's latest evaluation */
  try { const { data } = await db.from("coe_qa").select("row").limit(2000); let best: any[] | null = null, bt = -1;
    for (const x of data || []) { const r = Array.isArray(x.row) ? x.row : []; if (String(r[2] || "").trim().toLowerCase() !== lc) continue; const t = Date.parse(String(r[0] || "")) || 0; if (t > bt){ bt = t; best = r; } }
    if (!best) return ""; const sc = [7, 9, 11, 13, 15].map((j) => Number(best![j]) || 0); let lo = 99, k = -1; sc.forEach((v, i) => { if (v > 0 && v < lo){ lo = v; k = i; } }); return k >= 0 ? AREAS[k] : ""; }
  catch (_e) { return ""; } }

function pick(tips: any[], st: any, today: string, area: string, seed: string, not?: number) {
  const fresh = (t: any) => { const d = st.seen && st.seen[t.id]; return !d || daysAgo(d, today) >= 30; };
  let pool = tips.filter((t) => t.id !== not && fresh(t));
  if (!pool.length) pool = tips.filter((t) => t.id !== not).sort((a, b) => String((st.seen || {})[a.id] || "").localeCompare(String((st.seen || {})[b.id] || "")));   /* all seen lately: the longest ago */
  if (!pool.length) return null;
  const mine = area ? pool.filter((t) => t.area === area) : [];
  const useMine = mine.length && hash(seed) % 2 === 0;   /* about half the days: the growth area */
  const P = useMine ? mine : (pool.filter((t) => t.area !== area).length ? pool.filter((t) => t.area !== area) : pool);
  const t = P[hash(seed + ":t") % P.length]; return { tip: t, why: useMine };
}
const pub = (t: any, why = false) => t ? { id: t.id, title: t.title, body: t.body, area: t.area, areaName: AREA_NAME[t.area] || "", why: why ? "Picked for your growth area from your latest QA feedback." : "" } : null;

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const name = String(s.name || "").trim(), lc = name.toLowerCase(), key = "cuppy:" + lc, today = manila(), mgmt = s.mode === "mgmt";
  try {
    const a = String(b.action || "");
    /* ── management: the tips list ── */
    if (a === "tips" || a === "upsert" || a === "toggle") {
      if (!mgmt) return out({ ok: false, error: "Management only" }, 403);
      if (a === "upsert") { const area = String(b.area || ""), title = String(b.title || "").trim(), body = String(b.body || "").trim();
        if (!AREAS.includes(area) || title.length < 2 || title.length > 80 || body.length < 5 || body.length > 300) return out({ ok: false, error: "Please give a QA area, a title (up to 80 characters) and the tip (up to 300 characters)." }, 400);
        const row: any = { area, title, body, updated_at: new Date().toISOString(), updated_by: name }; if (typeof b.is_on === "boolean") row.is_on = b.is_on;
        if (b.id){ const { error } = await db.from("coe_cuppy_tips").update(row).eq("id", +b.id); if (error) return out({ ok: false, error: error.message }); }
        else { const { data: mx } = await db.from("coe_cuppy_tips").select("n").order("n", { ascending: false }).limit(1); row.n = ((mx && mx[0] && mx[0].n) || 0) + 1; const { error } = await db.from("coe_cuppy_tips").insert(row); if (error) return out({ ok: false, error: error.message }); } }
      if (a === "toggle"){ const { error } = await db.from("coe_cuppy_tips").update({ is_on: !!b.is_on, updated_at: new Date().toISOString(), updated_by: name }).eq("id", +b.id); if (error) return out({ ok: false, error: error.message }); }
      const { data: tips } = await db.from("coe_cuppy_tips").select("*").order("n"); const { data: st } = await db.from("docs").select("data").like("key", "cuppy:%").limit(500);
      const shown: Record<number, number> = {}, saved: Record<number, number> = {};
      for (const x of st || []) { const d = x.data || {}; for (const [id, day] of Object.entries(d.seen || {})) if (daysAgo(String(day), today) < 30) shown[+id] = (shown[+id] || 0) + 1; for (const id of d.saved || []) saved[+id] = (saved[+id] || 0) + 1; }
      return out({ ok: true, tips: (tips || []).map((t: any) => Object.assign(pub(t)!, { is_on: t.is_on, n: t.n, shown: shown[t.id] || 0, saved: saved[t.id] || 0, updated_by: t.updated_by, updated_at: t.updated_at })) });
    }
    /* ── teacher ── */
    const { data: doc } = await db.from("docs").select("data").eq("key", key).maybeSingle(); const st: any = Object.assign({ on: true, hop: true, saved: [], seen: {} }, (doc && doc.data) || {});
    const save = async () => { const { error } = await db.from("docs").upsert({ key, scope: "pres", data: st, updated_at: new Date().toISOString() }, { onConflict: "key" }); if (error) throw new Error(error.message); };
    const { data: tipsAll } = await db.from("coe_cuppy_tips").select("id,area,title,body,n").eq("is_on", true).order("n"); const tips = tipsAll || [];
    if (a === "set"){ if (typeof b.hop === "boolean") st.hop = b.hop; await save(); }   // 3362 (Misty): Cuppy is always on, only the hop can be switched
    if (a === "notnow"){ st.notnow = today; await save(); }
    if (a === "save" || a === "unsave"){ const id = +b.id; st.saved = (st.saved || []).filter((x: number) => x !== id); if (a === "save" && tips.some((t: any) => t.id === id)) st.saved.unshift(id); st.saved = st.saved.slice(0, 60); await save(); }
    let day = st.day && st.day.date === today && tips.find((t: any) => t.id === st.day.id) ? st.day : null;
    if (!day || a === "another"){ const area = await growthArea(lc); const p = pick(tips, st, today, area, lc + ":" + today + ":" + (a === "another" ? Object.keys(st.seen || {}).length : 0), a === "another" && day ? day.id : undefined);
      if (p){ day = { date: today, id: p.tip.id, why: !!p.why }; st.day = day; st.seen = st.seen || {}; st.seen[p.tip.id] = today; if (a === "another") st.notnow = ""; await save(); } }
    const cur = day ? tips.find((t: any) => t.id === day.id) : null;
    // 3368 (Misty 16:55): Growth shows the teacher's growth area every day, with a daily idea from that area's tips (not counted as seen)
    const ga = await growthArea(lc), AT = ga ? tips.filter((t: any) => t.area === ga && (!cur || t.id !== cur.id)) : [];
    const idea = AT.length ? AT[hash(lc + ":" + today + ":idea") % AT.length] : null;
    return out({ ok: true, on: true, hop: st.hop !== false, notnow: false /* 3363: the card always stays */, growth: { area: ga, areaName: AREA_NAME[ga] || "", idea: pub(idea) }, tip: pub(cur, !!(day && day.why)), saved: (st.saved || []).map((id: number) => pub(tips.find((t: any) => t.id === id))).filter(Boolean) });
  } catch (e) { return out({ ok: false, error: String((e as Error).message || e) }, 500); }
});
