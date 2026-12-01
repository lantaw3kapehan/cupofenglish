// CupOfEnglish · coe-stuvid (7 Nov 2026, releases 1878 + 1880 + 1882 + 1883) · v6 (20 Nov 2026 · 2521: a student's lessons also carry management's month corrections from docs 'sys:lessonfix')
// POST { token, code } → a student's lessons with their class videos (coe_stu_videos) + fixes [{ ym, v, was, note, by, at }].
// POST { token, month: 'YYYY-MM', teacher? } → a teacher's lessons that month with their videos (coe_teacher_videos) for the payslip's Lessons by student.
// POST { token, vidsum: true } → management: yesterday's missing / late class videos by teacher and this month so far (coe_vid_follow 'mgmt', read only).
// POST { token, release: 'YYYY-MM' } → management: release-day pay check, one row per person (coe_pay_release).
// Management: any student / any teacher. A teacher: only her own lessons.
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
  const mgmt = s.mode === "mgmt";
  if (b.release) {
    if (!mgmt) return out({ ok: false, error: "management only" }, 403);
    const month = String(b.release); if (!/^\d{4}-\d{2}$/.test(month)) return out({ ok: false, error: "month" }, 400);
    const { data, error } = await db.rpc("coe_pay_release", { p_month: month + "-01" });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, ...data });
  }
  if (b.vidsum) {
    if (!mgmt) return out({ ok: false, error: "management only" }, 403);
    const { data, error } = await db.rpc("coe_vid_follow", { p_kind: "mgmt", p_dry: true });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, ...data });
  }
  if (b.month) {
    const month = String(b.month); if (!/^\d{4}-\d{2}$/.test(month)) return out({ ok: false, error: "month" }, 400);
    const teacher = mgmt && b.teacher ? String(b.teacher).trim() : String(s.name || "-");
    const { data, error } = await db.rpc("coe_teacher_videos", { p_teacher: teacher, p_month: month });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, teacher, ...data });
  }
  const code = String(b.code || "").trim().toUpperCase(); if (!/^ST-\d{4}-\d{3}$/.test(code)) return out({ ok: false, error: "code" }, 400);
  const { data, error } = await db.rpc("coe_stu_videos", { p_code: code, p_teacher: mgmt ? null : String(s.name || "-") });
  if (error || !data) return out({ ok: false, error: "db" }, 500);
  let fixes: any[] = [];
  try { const { data: d } = await db.from("docs").select("data").eq("key", "sys:lessonfix").maybeSingle(); const F = (d && d.data && d.data.fix) || {};
    fixes = Object.keys(F).filter((k) => k.indexOf(code + "|") === 0 && F[k] && typeof F[k].v === "number").map((k) => ({ ym: k.split("|")[1], v: F[k].v, was: F[k].was, note: F[k].note || "", by: F[k].by || "", at: F[k].at || "" })); } catch (_e) { fixes = []; }
  return out({ ok: true, ...data, fixes });
});
