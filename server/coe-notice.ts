// CupOfEnglish · coe-notice (22 Oct 2026): notice of breach with Explain (Addendum No. 1, Clause 5.1).
// Management sends a notice (usually from a case); the teacher reads it in the app, explains within 5 calendar days with proof and may
// ask for a call; management decides in writing (upheld or waived). Phone alerts come from the coe_notice_notify trigger.
// POST { token, action, ... }
//   list    { teacher?, all? }      → { ok, notices }   (teacher: own; management: all, or one teacher)
//   open    { id }                  → { ok, notice }    (teacher: first opening)
//   explain { id, text, conf, files:[{name,type,b64}] } → { ok, notice }   (teacher, before the decision)
//   file    { id, i }               → { ok, url }       (proof, 10 minutes)
//   new     { n:{teacher,case_id,subject,happened,rule,record,consequence,amount,points,final_notice} } → { ok, notice }  (management)
//   decide  { id, decision: upheld|waived, text } → { ok, notice }   (management)
//   void    { id, reason }          → { ok }            (management: sent by mistake)
//   cel_list / cel_mark { k, kind, code, name, detail, skip, book, undo } / cel_seed { map } / cel_base { map } → Celebrate (management)
//   speed { rows:[{fn,ms,ui,view,v,dev,at}] } → { ok, n }   (anyone signed in: waits measured in the app)
//   book_buy_list (anyone signed in) / book_buy_set { code, f } / book_cover_put { code, side: sb|wb, type, b64 } → Books to buy (23 Oct)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n = 200) => String(x == null ? "" : x).trim().slice(0, n);

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const mgmt = s.mode === "mgmt", me = String(s.name || ""), a = String(b.action || ""), now = new Date().toISOString();
  const get = async (id: number) => { const { data } = await db.from("coe_notices").select("*").eq("id", id).is("void_at", null).maybeSingle(); return data; };
  try {
    if (a === "speed") {   // 22 Oct · how long each person waited for each screen/button (any signed-in user; batched by the app once a minute)
      const R = Array.isArray(b.rows) ? b.rows.slice(0, 300) : [];
      const rows = R.map((x: any) => ({ who: me, mode: String(s.mode || ""), fn: str(x.fn, 40), ms: Math.max(0, Math.min(600000, Math.round(+x.ms || 0))), ui: !!x.ui, view: str(x.view, 30) || null, v: +x.v || null, dev: str(x.dev, 10) || null,
        at: x.at && !isNaN(Date.parse(x.at)) && Math.abs(Date.now() - Date.parse(x.at)) < 7 * 864e5 ? new Date(x.at).toISOString() : now })).filter((r: any) => r.fn);
      if (rows.length) { const { error } = await db.from("coe_speed").insert(rows); if (error) return out({ ok: false, error: error.message }); }
      return out({ ok: true, n: rows.length });
    }
    if (a === "list") {
      let q = db.from("coe_notices").select("*").is("void_at", null).order("sent_at", { ascending: false }).limit(300);
      if (!mgmt) q = q.eq("teacher", me); else if (b.teacher) q = q.eq("teacher", str(b.teacher, 60));
      const { data, error } = await q; if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, notices: data || [] });
    }
    if (a === "open") {
      const n = await get(+b.id); if (!n || (!mgmt && n.teacher !== me)) return out({ ok: false, error: "Not found" }, 404);
      if (!mgmt && !n.opened_at) await db.from("coe_notices").update({ opened_at: now }).eq("id", n.id);
      return out({ ok: true, notice: await get(n.id) });
    }
    if (a === "explain") {
      if (mgmt) return out({ ok: false, error: "The teacher explains from their own account." }, 403);
      const n = await get(+b.id); if (!n || n.teacher !== me) return out({ ok: false, error: "Not found" }, 404);
      if (n.decided_at) return out({ ok: false, error: "A decision has already been made." });
      const text = str(b.text, 4000); if (text.length < 5) return out({ ok: false, error: "Write your explanation." });
      const files: any[] = Array.isArray(n.files) ? n.files.slice() : [];
      for (const f of (Array.isArray(b.files) ? b.files.slice(0, 5) : [])) {
        const type = str(f.type, 60); if (!/^(application\/pdf|image\/(png|jpeg|webp|heic))$/.test(type)) continue;
        const bin = Uint8Array.from(atob(String(f.b64 || "")), (c) => c.charCodeAt(0)); if (bin.length < 200 || bin.length > 8e6) continue;
        const path = "notices/" + n.id + "/" + Date.now() + "-" + files.length + "." + (type === "application/pdf" ? "pdf" : type.split("/")[1].replace("jpeg", "jpg"));
        const up = await db.storage.from("contracts").upload(path, bin, { contentType: type, upsert: false }); if (!up.error) files.push({ path, name: str(f.name, 120) || path, at: now });
      }
      await db.from("coe_notices").update({ explain: text, explain_at: now, conf_req: !!b.conf, files, opened_at: n.opened_at || now }).eq("id", n.id);
      return out({ ok: true, notice: await get(n.id) });
    }
    if (a === "file") {
      const n = await get(+b.id); if (!n || (!mgmt && n.teacher !== me)) return out({ ok: false, error: "Not found" }, 404);
      const f = (n.files || [])[+b.i]; if (!f) return out({ ok: false, error: "No file" });
      const { data, error } = await db.storage.from("contracts").createSignedUrl(f.path, 600); if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, url: data.signedUrl });
    }
    if (a === "book_buy_list") {   // 23 Oct · Books to buy: covers + Taobao search words per course book (anyone signed in)
      const { data, error } = await db.from("coe_book_buy").select("code,title,search_cn,isbn_sb,isbn_wb,sb_cover,wb_cover,note,hidden,updated_at").limit(500);
      if (error) return out({ ok: false, error: error.message }); return out({ ok: true, list: data || [] });
    }
    if (!mgmt) return out({ ok: false, error: "Management only." }, 403);
    if (a === "book_buy_set") {   // management edits the title, search words, ISBNs, note, hidden
      const code = str(b.code, 40).toLowerCase(); if (!code) return out({ ok: false, error: "No book" });
      const f = b.f || {}, row: any = { code, updated_by: me, updated_at: now };
      for (const k of ["title", "search_cn", "isbn_sb", "isbn_wb", "note"]) if (k in f) row[k] = str(f[k], k === "note" ? 400 : 200) || null;
      if ("hidden" in f) row.hidden = !!f.hidden;
      const { error } = await db.from("coe_book_buy").upsert(row, { onConflict: "code" }); if (error) return out({ ok: false, error: error.message });
      const { data } = await db.from("coe_book_buy").select("*").eq("code", code).maybeSingle(); return out({ ok: true, item: data });
    }
    if (a === "book_cover_put") {   // management replaces a cover with their own picture (screenshot / photo)
      const code = str(b.code, 40).toLowerCase(), side = b.side === "wb" ? "wb" : "sb", type = str(b.type, 30);
      if (!code || !/^image\/(png|jpeg|webp)$/.test(type)) return out({ ok: false, error: "Choose a PNG or JPG picture." });
      const bin = Uint8Array.from(atob(String(b.b64 || "")), (c) => c.charCodeAt(0)); if (bin.length < 2000 || bin.length > 5e6) return out({ ok: false, error: "The picture must be under 5 MB." });
      const path = code + "-" + side + "-own." + type.split("/")[1].replace("jpeg", "jpg");
      const up = await db.storage.from("covers").upload(path, bin, { contentType: type, upsert: true }); if (up.error) return out({ ok: false, error: up.error.message });
      const url = db.storage.from("covers").getPublicUrl(path).data.publicUrl + "?v=" + Date.now();
      const row: any = { code, updated_by: me, updated_at: now }; row[side + "_cover"] = url; row[side + "_file"] = "own";
      const { data: h0 } = await db.from("coe_book_buy").select("title,search_cn").eq("code", code).maybeSingle();   // 3751: a new book gets its name at once, so the parents' picture never has an empty title or search line
      if (!h0 || !h0.title) { const { data: T0 } = await db.from("coe_book_titles").select("code,title").limit(1000); const t0 = (T0 || []).find((x: any) => String(x.code || "").toLowerCase().replace(/[^a-z0-9]/g, "") === code);
        if (t0 && t0.title) { row.title = t0.title; if (!(h0 && h0.search_cn) && /^Business Partner /.test(t0.title)) row.search_cn = "培生 " + t0.title + " 商务英语 学生书 练习册"; } }
      const { error } = await db.from("coe_book_buy").upsert(row, { onConflict: "code" }); if (error) return out({ ok: false, error: error.message });
      const { data } = await db.from("coe_book_buy").select("*").eq("code", code).maybeSingle(); return out({ ok: true, item: data });
    }
    // ── 22 Oct · Celebrate (birthdays, new books, lesson milestones): what was sent or skipped, and each student's books so far ──
    if (a === "cel_list") {
      const since = new Date(Date.now() - 400 * 864e5).toISOString();
      const [m, k] = await Promise.all([db.from("coe_celebrate").select("k,kind,code,skipped,at,by").gte("at", since).limit(5000), db.from("coe_cel_books").select("code,books").limit(5000)]);
      if (m.error || k.error) return out({ ok: false, error: (m.error || k.error)!.message });
      const books: Record<string, string[]> = {}; (k.data || []).forEach((r: any) => books[r.code] = r.books || []);
      // 24 Oct · each student's book on their next class (a Change book shows here at once; the student row can lag behind)
      const { data: C } = await db.from("classes").select("code,starts_at,cancelled,data").gte("starts_at", new Date(Date.now() - 3 * 3600e3).toISOString()).lte("starts_at", new Date(Date.now() + 21 * 864e5).toISOString()).eq("cancelled", false).order("starts_at").limit(5000);
      const next: Record<string, string> = {}; (C || []).forEach((c: any) => { const code = String(c.code || "").toUpperCase(), bk = String((c.data && c.data.book) || "").trim(), t = String((c.data && c.data.title) || "");
        if (!/^ST-/.test(code) || !bk || next[code] || /-TC(\s+X)?$|trial|试听/i.test(t)) return; next[code] = bk; });
      return out({ ok: true, marks: m.data || [], books, next });
    }
    if (a === "cel_mark") {
      const k = str(b.k, 120), kind = str(b.kind, 20); if (!k || !kind) return out({ ok: false, error: "bad request" }, 400);
      if (b.undo) { await db.from("coe_celebrate").delete().eq("k", k); return out({ ok: true }); }
      const row = { k, kind, code: str(b.code, 40).toUpperCase(), name: str(b.name, 80), detail: str(b.detail, 120), skipped: !!b.skip, at: now, by: me };
      const { error } = await db.from("coe_celebrate").upsert(row); if (error) return out({ ok: false, error: error.message });
      if ((kind === "book" || kind === "level") && row.code && b.book) { const bk = str(b.book, 40).toUpperCase(); const { data: cur } = await db.from("coe_cel_books").select("books").eq("code", row.code).maybeSingle();
        const L = Array.from(new Set([...((cur && cur.books) || []), bk])); await db.from("coe_cel_books").upsert({ code: row.code, books: L, at: now }); }
      return out({ ok: true, mark: row });
    }
    if (a === "cel_due") {   // 3780: the milestones waiting to be celebrated, worked out by the app, are lines in To Do
      if (!Array.isArray(b.items)) { const { data } = await db.from("docs").select("data").eq("key", "sys:celdue").maybeSingle(); return out({ ok: true, at: (data && (data as any).data && (data as any).data.at) || null }); }
      const { data, error } = await db.rpc("coe_cel_due_set", { items: b.items.slice(0, 100) }); if (error) return out({ ok: false, error: error.message }); return out({ ok: true, n: data });
    }
    if (a === "cel_seed") {   // first sight of a student: remember the books they already have (no celebration for those)
      const m = b.map && typeof b.map === "object" ? b.map : {}; const rows = Object.keys(m).slice(0, 2000).map((c) => ({ code: str(c, 40).toUpperCase(), books: (Array.isArray(m[c]) ? m[c] : []).map((x: unknown) => str(x, 40).toUpperCase()).filter(Boolean).slice(0, 20), at: now })).filter((r) => r.code);
      if (rows.length) { const { error } = await db.from("coe_cel_books").upsert(rows, { onConflict: "code", ignoreDuplicates: true }); if (error) return out({ ok: false, error: error.message }); }
      return out({ ok: true, n: rows.length });
    }
    if (a === "cel_base") {   // add items (e.g. "CEFR:A1", the level today) to students already seen, without a celebration
      const m = b.map && typeof b.map === "object" ? b.map : {}; const codes = Object.keys(m).slice(0, 2000).map((c) => str(c, 40).toUpperCase()).filter(Boolean);
      if (!codes.length) return out({ ok: true, n: 0 });
      const { data: cur } = await db.from("coe_cel_books").select("code,books").in("code", codes); const have: Record<string, string[]> = {}; (cur || []).forEach((r: any) => have[r.code] = r.books || []);
      const rows = codes.map((c) => ({ code: c, books: Array.from(new Set([...(have[c] || []), ...(Array.isArray(m[c]) ? m[c] : Array.isArray(m[c.toLowerCase()]) ? m[c.toLowerCase()] : []).map((x: unknown) => str(x, 40).toUpperCase()).filter(Boolean)])).slice(0, 40), at: now }));
      const { error } = await db.from("coe_cel_books").upsert(rows); if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, n: rows.length });
    }
    if (a === "new") {
      const p = b.n || {}; const teacher = str(p.teacher, 60), subject = str(p.subject, 120);
      if (!teacher || !subject) return out({ ok: false, error: "Choose the teacher and subject." });
      if (p.case_id) { const { data: dup } = await db.from("coe_notices").select("id").eq("case_id", str(p.case_id, 40)).is("void_at", null).limit(1); if (dup && dup.length) return out({ ok: false, error: "A notice was already sent for this case." }); }
      const row = { teacher, case_id: str(p.case_id, 40) || null, subject, happened: str(p.happened, 400), rule: str(p.rule, 1200), record: str(p.record, 2000), consequence: str(p.consequence, 1200),
        amount: +p.amount || 0, points: +p.points || 0, final_notice: !!p.final_notice, sent_by: me, sent_at: now, due_at: new Date(Date.now() + 5 * 864e5).toISOString() };
      const { data, error } = await db.from("coe_notices").insert(row).select("*").single(); if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, notice: data });
    }
    if (a === "decide") {
      const n = await get(+b.id); if (!n) return out({ ok: false, error: "Not found" });
      if (n.decided_at) return out({ ok: false, error: "Already decided." });
      const decision = b.decision === "waived" ? "waived" : "upheld", text = str(b.text, 3000);
      if (text.length < 5) return out({ ok: false, error: "Write the reasons for the decision." });
      if (decision === "upheld" && !n.explain_at && Date.now() < new Date(n.due_at).getTime()) return out({ ok: false, error: "The 5 days to explain have not ended and no explanation was received yet." });
      await db.from("coe_notices").update({ decision, decision_text: text, decided_at: now, decided_by: me }).eq("id", n.id);
      return out({ ok: true, notice: await get(n.id) });
    }
    if (a === "void") {
      const reason = str(b.reason, 300); if (!reason) return out({ ok: false, error: "Give a reason." });
      await db.from("coe_notices").update({ void_at: now, void_by: me, void_reason: reason }).eq("id", +b.id);
      return out({ ok: true });
    }
    return out({ ok: false, error: "unknown action" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as Error)?.message || e) }, 500); }
});
