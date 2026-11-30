// CupOfEnglish · coe-quiz (30 Nov 2026 · 3213, 3227 · Misty: "those points they earn in quizzes can also be saved on their profile")
// After-Class Quiz results: one row per quiz in coe_quiz_points. 3227: names resolve to the student record (no split totals),
// rewards (badges, certificates, gifts) from the points, and a board for management.
// POST { token, action: "save", row: { code, student, book, unit, lesson, mode, right, total, points, skills, review, speak } }
// POST { token, action: "list", code?, student? }   →  { rows (latest 50), points, quizzes, reward }
// POST { token, action: "board" }                   →  management only: every student's totals, badge and gift state
// POST { token, action: "gift", code, given }       →  management only: mark a student's gift as given (or not)
// POST { token, action: "recent" }  →  3242: own quizzes of the last 14 days with the whole quiz, to reopen and copy
// POST { token, action: "sig" } / { token, action: "sigset", png }  →  3230: the signed-in teacher's own Quiz Award signature (docs "quizsig:<name>"), drawn once in the quiz; never the contract signature
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const s30 = (v: unknown, n = 60) => String(v ?? "").trim().slice(0, n);
const int = (v: unknown, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
const norm = (t: string) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ");

/* Rewards (Misty 15:04 "maybe all, since we haven't decided"): one setting in docs "sys:quizrewards" can change them; these are the defaults. */
const DEF = { badges: [[100, "Bronze Star"], [300, "Silver Star"], [600, "Gold Star"], [1000, "Diamond Star"], [2000, "Champion"]], certEvery: 500, giftAt: 1000 };
async function rules() { try { const { data } = await db.from("docs").select("data").eq("key", "sys:quizrewards").maybeSingle(); const d = (data && data.data) || {}; return { badges: Array.isArray(d.badges) && d.badges.length ? d.badges : DEF.badges, certEvery: +d.certEvery || DEF.certEvery, giftAt: +d.giftAt || DEF.giftAt }; } catch { return DEF; } }
function reward(points: number, R: any, before = 0) {
  const B = [...R.badges].sort((a: any, b: any) => a[0] - b[0]); let badge = null, next = null;
  for (const b of B) { if (points >= b[0]) badge = { name: b[1], at: b[0] }; else { next = { name: b[1], at: b[0], need: b[0] - points }; break; } }
  const was = B.filter((b: any) => before >= b[0]).length, now = B.filter((b: any) => points >= b[0]).length;
  return { badge, next, newBadge: now > was ? badge : null, certs: Math.floor(points / R.certEvery), newCert: Math.floor(points / R.certEvery) > Math.floor(before / R.certEvery) ? Math.floor(points / R.certEvery) * R.certEvery : 0,
    giftDue: points >= R.giftAt, newGift: points >= R.giftAt && before < R.giftAt, giftAt: R.giftAt, certEvery: R.certEvery }; }

/* the student record for a typed or picked name: one active student with that English or Chinese name */
async function resolve(name: string) {
  const n = norm(name); if (!n) return { code: "", name: "", many: 0 };
  const { data } = await db.from("coe_students").select("code,data").is("removed_at", null).limit(5000);
  const hit = (data || []).filter((r: any) => Array.isArray(r.data) && (norm(r.data[2]) === n || norm(r.data[1]) === n || norm(r.code) === n));
  return hit.length === 1 ? { code: hit[0].code, name: String(hit[0].data[2] || name).trim(), many: 1 } : { code: "", name: "", many: hit.length };
}
async function totals(code: string, student: string) {
  let q = db.from("coe_quiz_points").select("points"); q = code ? q.eq("code", code) : q.ilike("student", student);
  const { data } = await q; const L = data || []; return { points: L.reduce((a: number, x: any) => a + (x.points || 0), 0), quizzes: L.length };
}

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const mgr = s.mode === "mgmt";
  try {
    if (b.action === "save") {
      const r = b.row || {}; let student = s30(r.student), code = s30(r.code, 30); if (!student) return out({ ok: false, error: "student" }, 400);
      if (!code) { const m = await resolve(student); if (m.code) { code = m.code; student = m.name || student; } }
      const skills = r.skills && typeof r.skills === "object" ? r.skills : {}; const review = Array.isArray(r.review) ? r.review.slice(0, 20) : [];
      if (JSON.stringify({ skills, review, speak: r.speak || null }).length > 8000) return out({ ok: false, error: "too big" }, 400);
      const before = (await totals(code, student)).points;
      const row = { code, student, teacher: s30(s.name), book: s30(r.book, 30), unit: s30(r.unit, 30), lesson: s30(r.lesson, 30), mode: s30(r.mode, 10),
        right_n: int(r.right, 50), total_n: int(r.total, 50), points: int(r.points, 2000), skills, review, speak: r.speak && typeof r.speak === "object" ? r.speak : null,
        whole: r.whole && typeof r.whole === "object" && JSON.stringify(r.whole).length < 60000 ? r.whole : null };   // 3242: reopen after class to copy
      const { data, error } = await db.from("coe_quiz_points").insert(row).select("id").single();
      if (error) return out({ ok: false, error: error.message });
      const t = await totals(code, student);
      return out({ ok: true, id: data.id, code, student, linked: !!code, ...t, reward: reward(t.points, await rules(), before) });
    }
    // 3242: the teacher's own quizzes of the last 14 days (management: everyone's), to reopen and copy after class
    if (b.action === "recent") {
      let q = db.from("coe_quiz_points").select("id,at,student,teacher,book,unit,lesson,right_n,total_n,points,whole").not("whole", "is", null)
        .gte("at", new Date(Date.now() - 14 * 864e5).toISOString()).order("at", { ascending: false }).limit(60);
      if (s.mode !== "mgmt") q = q.ilike("teacher", s.name);
      const { data, error } = await q; if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, rows: data || [] });
    }
    if (b.action === "list") {
      let code = s30(b.code, 30), student = s30(b.student); if (!code && !student) return out({ ok: false, error: "who" }, 400);
      if (!code) { const m = await resolve(student); if (m.code) code = m.code; }
      let q = db.from("coe_quiz_points").select("id,at,student,teacher,book,unit,lesson,mode,right_n,total_n,points,skills,review").order("at", { ascending: false }).limit(50);
      q = code ? q.eq("code", code) : q.ilike("student", student);
      const { data, error } = await q; if (error) return out({ ok: false, error: error.message });
      const t = await totals(code, student);
      return out({ ok: true, code, rows: data || [], ...t, reward: reward(t.points, await rules()) });
    }
    if (b.action === "board") {
      if (!mgr) return out({ ok: false, error: "Management only" }, 403);
      const { data } = await db.from("coe_quiz_points").select("code,student,teacher,book,points,at").order("at", { ascending: true }).limit(20000);
      const R = await rules(), M: Record<string, any> = {};
      for (const x of data || []) { const k = x.code || "name:" + norm(x.student); const m = M[k] || (M[k] = { code: x.code, student: x.student, points: 0, quizzes: 0, books: {}, teachers: {}, last: x.at });
        m.points += x.points || 0; m.quizzes++; m.books[x.book] = 1; m.teachers[x.teacher] = 1; m.last = x.at; m.student = x.student || m.student; }
      const codes = Object.values(M).map((m: any) => m.code).filter(Boolean);
      const { data: G } = codes.length ? await db.from("docs").select("key,data").in("key", codes.map((c) => "quizgift:" + c)) : { data: [] as any[] };
      const given: Record<string, any> = {}; for (const g of G || []) given[String(g.key).slice(9)] = g.data;
      const L = Object.values(M).map((m: any) => ({ code: m.code, student: m.student, points: m.points, quizzes: m.quizzes, last: m.last, books: Object.keys(m.books), teachers: Object.keys(m.teachers).filter(Boolean),
        reward: reward(m.points, R), gift: m.code && given[m.code] ? given[m.code] : null, linked: !!m.code })).sort((a, b) => b.points - a.points);
      return out({ ok: true, rows: L, rules: R });
    }
    if (b.action === "gift") {
      if (!mgr) return out({ ok: false, error: "Management only" }, 403);
      const code = s30(b.code, 30); if (!code) return out({ ok: false, error: "code" }, 400);
      if (b.given) { const { error } = await db.from("docs").upsert({ key: "quizgift:" + code, scope: "pres", data: { by: s.name, at: new Date().toISOString(), note: s30(b.note, 120) }, updated_at: new Date().toISOString() }, { onConflict: "key" }); if (error) return out({ ok: false, error: error.message }); }
      else { await db.from("docs").delete().eq("key", "quizgift:" + code); }
      return out({ ok: true });
    }
    if (b.action === "sig") {
      const { data } = await db.from("docs").select("data").eq("key", "quizsig:" + norm(s.name)).maybeSingle();
      return out({ ok: true, png: (data && data.data && data.data.png) || null });
    }
    if (b.action === "sigset") {
      const png = String(b.png || "");
      if (!png) { await db.from("docs").delete().eq("key", "quizsig:" + norm(s.name)); return out({ ok: true }); }
      if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(png) || png.length > 300000) return out({ ok: false, error: "bad picture" }, 400);
      const { error } = await db.from("docs").upsert({ key: "quizsig:" + norm(s.name), scope: "pres", data: { png, name: s.name, at: new Date().toISOString() }, updated_at: new Date().toISOString() }, { onConflict: "key" });
      if (error) return out({ ok: false, error: error.message });
      return out({ ok: true });
    }
    return out({ ok: false, error: "Unknown action" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as Error).message || e) }, 500); }
});
