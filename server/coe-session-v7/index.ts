// 3832 (v7, Misty 27 Dec 08:03 "in case the trainer forgot to record, a proof is also okay"): upload_url takes a picture too.
// 3825 (v6, Misty 26 Dec 17:23 "feedback for the trainer so the next one or management can see it, too .. or even the trainee"): feedback { id, fb: { name: text } } by the one who leads the training, or management. coe_sessions_list gives each one who attended only her own. A teacher's list reaches back 400 days, so feedback stays readable.
// 3811 (v5, Misty 25 Dec 20:24): a next step of an applicant is called a training in the messages.
// 3797 (v4, Misty 25 Dec 01:22 "The MEETING ID, the trainer adds it on their schedule"): meet { k, meet } by the one who leads the session.
// 3796 (v3, Misty 24 Dec 22:49): the report endorses next steps (ids of coe_trainings, form.next); a booking can be one of these steps (stage).
// CupOfEnglish · coe-session v3 (3794, 24 Dec 2026, Misty: "schedule an interview for a new applicant with teacher Pam … it reflects to her Pay too … on SCHEDULE … she should also see on her TODAY"; "TRAINING, COACHING … centralized").
// Everything in Schedule that is not a student's class. Interviews: table coe_interviews (pay by trigger coe_interview_pay when the report is sent, 200 pesos an hour). Trainings and coachings: coe_training_sessions, as before.
// Management: meta · list { from, to } · clash { names, start, mins, skip } · set { s, force } · cancel { k } · decide { id, decision, note }
// Teacher (the interviewer) or management: mine · save { id, form, send, video } · upload_url { id, name } · watch { id }
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
// the 4Cs of a training (Misty 26 Dec 17:55) beside the four ratings of the interview report
const RATE = ["speaking", "grammar", "teaching", "manner", "creativity", "energy", "communication", "collaboration", "critical", "warmup"];
const ORIGINS = ["https://app.cupofenglishatph.com"], BUCKET = "trainings";
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n = 200) => String(x == null ? "" : x).trim().slice(0, n);
const link = (v: unknown) => { const m0 = str(v, 300), dg = m0.replace(/\D/g, ""); return /^https?:/i.test(m0) ? m0 : dg.length >= 9 ? "https://voovmeeting.com/p/" + dg : null; };
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Manila", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  // deno-lint-ignore no-explicit-any
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = str(b.token, 200); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const me = str(s.name, 60), mgmt = s.mode === "mgmt", op = str(b.op, 20), now = new Date().toISOString();
  const tell = (names: string[], title: string, body: string, tag: string) => { const L = [...new Set(names.map((n) => str(n, 60)).filter((n) => n && n.toLowerCase() !== me.toLowerCase()))]; return L.length ? db.from("chat_outbox").insert(L.map((n) => ({ to_name: n, title: title.slice(0, 80), body: body.slice(0, 160), tag, release_at: now }))) : null; };
  const bosses = async () => { const { data: c } = await db.from("docs").select("data").eq("key", "sys:chat").maybeSingle(); return ((c && c.data && c.data.mgmt) || ["CupOfEnglish", "Celine"]) as string[]; };
  const iv = async (id: number) => (await db.from("coe_interviews").select("*").eq("id", id || 0).maybeSingle()).data;
  if (op === "mine" || op === "list") {
    if (op === "list" && !mgmt) return out({ ok: false, error: "Management only" }, 403);
    const from = op === "list" && !isNaN(Date.parse(b.from)) ? new Date(b.from) : new Date(Date.now() - 400 * 864e5), to = op === "list" && !isNaN(Date.parse(b.to)) ? new Date(b.to) : new Date(Date.now() + 30 * 864e5);
    const { data, error } = await db.rpc("coe_sessions_list", { p_from: from.toISOString(), p_to: to.toISOString(), p_teacher: op === "mine" ? me : null });
    return error ? out({ ok: false, error: "Not loaded. Try again." }, 500) : out({ ok: true, list: data || [] });
  }
  // the interviewer's own report
  if (op === "save" || op === "upload_url" || op === "watch") {
    const x = await iv(+b.id); if (!x || x.status === "cancelled") return out({ ok: false, error: "This interview is no longer booked." }, 404);
    if (!mgmt && String(x.teacher).toLowerCase() !== me.toLowerCase()) return out({ ok: false, error: "Only the interviewer can open this." }, 403);
    if (op === "watch") { if (!x.video) return out({ ok: false, error: "No video yet." }, 404); if (/^https?:/.test(x.video)) return out({ ok: true, url: x.video, link: true }); const { data, error } = await db.storage.from(BUCKET).createSignedUrl(x.video, 7200); return out({ ok: !error, error: error && error.message, url: data && data.signedUrl }); }
    if (op === "upload_url") { const ext = (str(b.name, 100).match(/\.(mp4|webm|mov|m4v|jpe?g|png|webp)$/i) || [".mp4"])[0].toLowerCase(), path = "interviews/" + x.id + "/" + Date.now() + ext; const { data, error } = await db.storage.from(BUCKET).createSignedUploadUrl(path); return error ? out({ ok: false, error: error.message }) : out({ ok: true, path, url: data.signedUrl }); }
    if (x.decision && !mgmt) return out({ ok: false, error: "Management has decided already. The report can not be changed." }, 409);
    // deno-lint-ignore no-explicit-any
    const row: any = { updated_at: now }, f = b.form;
    if (f && typeof f === "object") { const F: Record<string, unknown> = {}; RATE.forEach((k) => { const v = Math.round(+f[k] || 0); if (v >= 1 && v <= 5) F[k] = v; }); F.obs = str(f.obs, 4000); F.rec = str(f.rec, 2000); F.advice = ["hire", "second", "no"].includes(f.advice) ? f.advice : ""; F.next = F.advice === "no" || !Array.isArray(f.next) ? [] : [...new Set(f.next.map((x: unknown) => str(x, 20)).filter((x: string) => /^[a-z][a-z0-9-]{1,19}$/.test(x)))].slice(0, 14); row.form = F; }
    const v = str(b.video, 500); if (v.startsWith("interviews/" + x.id + "/") || /^https:\/\//.test(v)) row.video = v;
    if (b.send && x.status === "scheduled") {
      const F = row.form || x.form || {}; if (new Date(x.starts_at).getTime() > Date.now()) return out({ ok: false, error: (x.stage ? "The training" : "The interview") + " has not started yet." }, 400);
      if (String(F.obs || "").length < 10 || !F.advice) return out({ ok: false, error: "Write your observations and choose a recommendation." }, 400); row.status = "done"; row.sent_at = now;
    }
    const { error } = await db.from("coe_interviews").update(row).eq("id", x.id); if (error) return out({ ok: false, error: "Not saved. Try again." }, 500);
    if (row.status === "done") await tell(await bosses(), (x.stage ? "Training report: " : "Interview report: ") + x.applicant, "Teacher " + x.teacher + " sent the report. Please decide in To Do.", "m-msg");
    return out({ ok: true, sent: row.status === "done" });
  }
  // a training: feedback for each one who attended
  if (op === "feedback") {
    const { data: x } = await db.from("coe_training_sessions").select("*").eq("id", Math.round(+b.id) || 0).maybeSingle(); if (!x || x.status === "cancelled" || x.training_id === "coach") return out({ ok: false, error: "This training is no longer booked." }, 404);
    if (!mgmt && String(x.facilitator || "").toLowerCase() !== me.toLowerCase()) return out({ ok: false, error: "Only the trainer can write the feedback." }, 403);
    if (new Date(x.starts_at).getTime() > Date.now()) return out({ ok: false, error: "The training has not started yet." }, 400);
    const old = (x.feedback || {}) as Record<string, unknown>, fb = { ...old }, first: string[] = []; let n = 0;
    for (const [k, v] of Object.entries(b.fb && typeof b.fb === "object" ? b.fb : {}).slice(0, 60)) { const who = (x.invited || []).find((q: string) => String(q).toLowerCase() === str(k, 60).toLowerCase()); if (!who) continue; if (!v || typeof v !== "object") continue; const f = v as Record<string, unknown>, F: Record<string, unknown> = {}; RATE.forEach((q) => { const p = Math.round(+(f[q] as number) || 0); if (p >= 1 && p <= 5) F[q] = p; }); F.well = str(f.well, 1700); F.work = str(f.work, 1700); F.advice = ["ready", "more"].includes(String(f.advice)) ? f.advice : ""; if (!F.well || !F.work || !F.advice) return out({ ok: false, error: "Write what went well, what to practise next, and choose a recommendation." }, 400); n++; if (!fb[who]) first.push(who); fb[who] = F; }
    if (!n) return out({ ok: false, error: "Write your feedback first." }, 400);
    const { error } = await db.from("coe_training_sessions").update({ feedback: fb, trainer_notes_at: now, trainer_notes_by: me }).eq("id", x.id); if (error) return out({ ok: false, error: "Not saved. Try again." }, 500);
    const { data: t } = await db.from("coe_trainings").select("title").eq("id", x.training_id).maybeSingle(); await tell(first, "Feedback on your training", ((t && t.title) || "Training") + ", from " + (mgmt ? "management" : "Teacher " + me) + ". Read it in Trainings.", "sess-f" + x.id);
    return out({ ok: true });
  }
  // the meeting ID: the one who leads the session adds it
  if (op === "meet") {
    const k = str(b.k, 20), id = +k.slice(1) || 0, v = str(b.meet, 20).replace(/\D/g, ""); if (!/^[it]\d+$/.test(k)) return out({ ok: false, error: "Not found." }, 404); if (v.length < 9 || v.length > 12) return out({ ok: false, error: "A meeting ID has 9 to 12 digits." }, 400);
    const I = k[0] === "i", t = I ? "coe_interviews" : "coe_training_sessions", { data: x } = await db.from(t).select("*").eq("id", id).maybeSingle(); if (!x || x.status !== "scheduled") return out({ ok: false, error: "This one is no longer booked." }, 404);
    if (!mgmt && String((I ? x.teacher : x.facilitator) || "").toLowerCase() !== me.toLowerCase()) return out({ ok: false, error: "Only the one who leads it can add the ID." }, 403);
    const { error } = await db.from(t).update(I ? { meet: link(v), updated_at: now } : { meet_url: link(v) }).eq("id", id); return error ? out({ ok: false, error: "Not saved. Try again." }, 500) : out({ ok: true, meet: link(v) });
  }
  if (!mgmt) return out({ ok: false, error: "Management only" }, 403);
  if (op === "meta") {   // the lists of the booking form
    const [T, S] = await Promise.all([db.from("coe_trainings").select("id,title,kind").eq("active", true).neq("kind", "selfstudy").neq("id", "coach").order("sort"), db.from("staff").select("name").in("role", ["teacher", "admin"]).ilike("status", "active%").order("name")]);
    return out({ ok: !T.error && !S.error, trainings: T.data || [], teachers: (S.data || []).map((x: { name: string }) => x.name) });
  }
  if (op === "clash") { if (isNaN(Date.parse(b.start))) return out({ ok: true, clash: [] }); const { data, error } = await db.rpc("coe_sessions_clash", { p_names: Array.isArray(b.names) ? b.names.slice(0, 40) : [], p_start: new Date(b.start).toISOString(), p_mins: Math.max(10, Math.min(480, +b.mins || 60)), p_skip: str(b.skip, 20) || null }); return error ? out({ ok: false, error: "Not checked." }, 500) : out({ ok: true, clash: data || [] }); }
  if (op === "set") {
    const x = b.s || {}, kind = str(x.kind, 20), k = str(x.k, 20), start = isNaN(Date.parse(x.start)) ? "" : new Date(x.start).toISOString(), mins = Math.max(10, Math.min(480, Math.round(+x.mins || 60))), teacher = str(x.teacher, 60), who = (Array.isArray(x.who) ? x.who : []).map((n: unknown) => str(n, 60)).filter(Boolean).slice(0, 60) as string[];
    if (!["interview", "training", "coaching"].includes(kind) || !start || !teacher) return out({ ok: false, error: "Choose the teacher, the date and the time." }, 400);
    if (kind === "interview" && !str(x.applicant, 80)) return out({ ok: false, error: "Write the applicant's name." }, 400); if (kind !== "interview" && !who.length) return out({ ok: false, error: "Choose who attends." }, 400);
    const names = kind === "interview" ? [teacher] : [teacher, ...who]; const { data: c } = await db.rpc("coe_sessions_clash", { p_names: names, p_start: start, p_mins: mins, p_skip: k || null });
    if ((c || []).length && !b.force) return out({ ok: false, clash: c, error: "Not booked: the time is taken." });
    const meet = link(x.meet); let id = 0, title = "", label = "";
    if (kind === "interview") { title = str(x.applicant, 80); const stage: string | null = str(x.stage, 20) || null; let step = "Interview"; if (stage) { const { data: t } = await db.from("coe_trainings").select("title").eq("id", stage).maybeSingle(); if (!t) return out({ ok: false, error: "Choose the step." }, 400); step = t.title; } label = step;
      const row = { applicant: title, teacher, stage, starts_at: start, mins, meet, book: str(x.book, 80) || null, note: str(x.note, 500) || null, updated_at: now };
      const q = k ? db.from("coe_interviews").update(row).eq("id", +k.slice(1)).neq("status", "cancelled").select("id").maybeSingle() : db.from("coe_interviews").insert({ ...row, created_by: me }).select("id").single(); const { data, error } = await q; if (error || !data) return out({ ok: false, error: "Not saved. Try again." }, 500); id = data.id; }
    else { const tid = kind === "coaching" ? "coach" : str(x.tid, 40); const { data: t } = await db.from("coe_trainings").select("title").eq("id", tid).maybeSingle(); if (!t) return out({ ok: false, error: "Choose the training." }, 400); title = kind === "coaching" ? str(x.note, 200) || "Coaching" : t.title;
      const row = { training_id: tid, starts_at: start, mins, facilitator: teacher, invited: who, meet_url: meet, note: str(x.note, 1000) || null };
      const q = k ? db.from("coe_training_sessions").update(row).eq("id", +k.slice(1)).select("id").maybeSingle() : db.from("coe_training_sessions").insert({ ...row, created_by: me }).select("id").single(); const { data, error } = await q; if (error || !data) return out({ ok: false, error: "Not saved. Try again." }, 500); id = data.id; }
    await tell(names, (kind === "interview" ? (label === "Interview" ? "Interview: " : "Training, " + label + ": ") : kind === "coaching" ? "Coaching: " : "Training: ") + title, (k ? "Changed. " : "") + when(start) + ", " + mins + " minutes. It is on your Today and Schedule.", "sess-" + kind[0] + id);
    return out({ ok: true, k: (kind === "interview" ? "i" : "t") + id });
  }
  if (op === "cancel") {
    const k = str(b.k, 20), id = +k.slice(1), t = k[0] === "i" ? "coe_interviews" : "coe_training_sessions"; const { data: x } = await db.from(t).select("*").eq("id", id || 0).maybeSingle(); if (!x) return out({ ok: false, error: "Not found." }, 404); if (x.status === "done") return out({ ok: false, error: "This one is finished and paid. It can not be cancelled." }, 409);
    const { error } = await db.from(t).update({ status: "cancelled" }).eq("id", id); if (error) return out({ ok: false, error: "Not saved. Try again." }, 500);
    await tell(k[0] === "i" ? [x.teacher] : [x.facilitator, ...(x.invited || [])], k[0] === "i" ? (x.stage ? "Training cancelled: " : "Interview cancelled: ") + x.applicant : "Session cancelled", when(x.starts_at), "sess-c" + id); return out({ ok: true });
  }
  if (op === "decide") {
    const d = str(b.decision, 10); if (!["hired", "second", "no"].includes(d)) return out({ ok: false, error: "Choose the decision." }, 400); const x = await iv(+b.id); if (!x || x.status !== "done") return out({ ok: false, error: "The report is not sent yet." }, 409);
    const { error } = await db.from("coe_interviews").update({ decision: d, decision_note: str(b.note, 500) || null, decided_by: me, decided_at: now, updated_at: now }).eq("id", x.id); return out({ ok: !error, error: error && "Not saved. Try again." });
  }
  return out({ ok: false, error: "unknown op" }, 400);
});
