// CupOfEnglish · coe-quiz (30 Nov 2026 · 3213 · Misty: "those points they earn in quizzes can also be saved on their profile")
// After-Class Quiz results: one row per quiz in coe_quiz_points. Rewards (badges, certificates, gifts) read the totals later.
// POST { token, action: "save", row: { code, student, book, unit, lesson, mode, right, total, points, skills, review, speak } }
// POST { token, action: "list", code?, student? }  →  { rows (latest 50), points (all-time total), quizzes }
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const s30 = (v: unknown, n = 60) => String(v ?? "").trim().slice(0, n);
const int = (v: unknown, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  try {
    if (b.action === "save") {
      const r = b.row || {}; const student = s30(r.student); if (!student) return out({ ok: false, error: "student" }, 400);
      const skills = r.skills && typeof r.skills === "object" ? r.skills : {}; const review = Array.isArray(r.review) ? r.review.slice(0, 20) : [];
      if (JSON.stringify({ skills, review, speak: r.speak || null }).length > 8000) return out({ ok: false, error: "too big" }, 400);
      const row = { code: s30(r.code, 30), student, teacher: s30(s.name), book: s30(r.book, 30), unit: s30(r.unit, 30), lesson: s30(r.lesson, 30), mode: s30(r.mode, 10),
        right_n: int(r.right, 50), total_n: int(r.total, 50), points: int(r.points, 2000), skills, review, speak: r.speak && typeof r.speak === "object" ? r.speak : null };
      const { data, error } = await db.from("coe_quiz_points").insert(row).select("id").single();
      if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, id: data.id, ...(await totals(row.code, row.student)) });
    }
    if (b.action === "list") {
      const code = s30(b.code, 30), student = s30(b.student); if (!code && !student) return out({ ok: false, error: "who" }, 400);
      let q = db.from("coe_quiz_points").select("id,at,student,teacher,book,unit,lesson,mode,right_n,total_n,points,skills,review").order("at", { ascending: false }).limit(50);
      q = code ? q.eq("code", code) : q.ilike("student", student);
      const { data, error } = await q; if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, rows: data || [], ...(await totals(code, student)) });
    }
    return out({ ok: false, error: "Unknown action" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as Error).message || e) }, 500); }
});
async function totals(code: string, student: string) {
  let q = db.from("coe_quiz_points").select("points"); q = code ? q.eq("code", code) : q.ilike("student", student);
  const { data } = await q; const L = data || [];
  return { points: L.reduce((a: number, x: any) => a + (x.points || 0), 0), quizzes: L.length };
}
