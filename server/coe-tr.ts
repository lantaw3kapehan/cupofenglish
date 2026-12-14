// CupOfEnglish · coe-tr v13 (14 Dec 2026 · 3597 Check my English: fixEn) · v12 (9 Dec 2026 · 3474 pics: Pixabay SafeSearch) · v11 (3473 Say it simply, help log, left-the-class-screen) · was v8 (18 Nov 2026 · 2391 Chinese only, no English lines from the translator) · was v1 (11 Nov 2026, 2082 · Misty: "CANCELLING A LESSON DOES NOT FEEL INSTANT" · "CAN YOU DO IT NOW INSTEAD?").
// The translate buttons (trEn: Chinese → English, trZh: English → Chinese) took 4–5 s through the Google Apps Script. This answers the
// same question in well under a second with the same translation engine, called directly (no Apps Script, no sheets).
// POST { token, fn: "trEn" | "trZh", text } → { ok: true, en } / { ok: true, zh }. Anyone signed in to the app; text up to 2000 characters.
// If the translator does not answer in 6 s, { ok: false } and the app asks the Apps Script as before.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
// ── 3473 · Say it simply / Show a picture / left the class screen ───────────────────────────────────────────────
// simplify { text, level } → { ok, say, then, words[], strategies[{k,title,line}] }  (the teacher's sentence is not stored)
// help { kind, page } → logs a tap (kind: simplify | picture | video | strategy:<k> | translate:long)
// away { secs, page, video } → logs time away from the class screen; in_class says whether she had a class running (±5 min)
// helpList { days } → management only: per-teacher rows for Monitor
// 3474d · words a class picture must never be about (search refused; a photo whose title or tags have one is left out)
const BAD = /[^a-z](sex\w*|sexy|nud\w*|naked|nsfw|porn\w*|erotic\w*|lingerie|bikini|underwear|bra|topless|kiss\w*|boobs?|breasts?|butt|hot girls?|playboy|fetish\w*|bdsm|strip\w*|horror|creepy|scary|zombie\w*|gore|gothic|goth|blood\w*|bloody|dead|death|corpse|skull\w*|skeleton\w*|demon\w*|devil\w*|satan\w*|occult|witch\w*|vampire\w*|ghost\w*|haunted|monster\w*|evil|killer|kill\w*|murder\w*|gun\w*|rifle\w*|pistol\w*|weapon\w*|knife|knives|sword\w*|bomb\w*|war|military|soldier\w*|army|violence|violent|fight\w*|wound\w*|injur\w*|accident\w*|drug\w*|cocaine|marijuana|weed|cannabis|smok\w*|cigar\w*|tobacco|vape\w*|beer\w*|wine\w*|vodka|whisk(e)?y|alcohol\w*|drunk|casino|gambl\w*|tattoo\w*|halloween|cosplay|protest\w*|riot\w*|nazi\w*|hate|swastika|whore\w*|kinder\w*|exposed|exposure|crossdress\w*|tranny|sissy|wet|cursed|midjourney|glamour|lust\w*|seduc\w*|massage)[^a-z]/;
const LEVELS: Record<string, string> = { ey: "Early Years (ages 2-6, pre-A1, very first words)", starters: "Cambridge YLE Starters (pre-A1)", movers: "Cambridge YLE Movers (A1)", flyers: "Cambridge YLE Flyers (A2)", teens: "Teens (B1)", adults: "Adults (B1-B2)" };
const KINDS = ["board", "act", "model", "picture", "check", "example"];
async function inClass(name: string) {
  const lc = String(name || "").trim().toLowerCase(), now = Date.now();
  const { data } = await db.from("classes").select("id,starts_at,ends_at,code").contains("teachers", JSON.stringify([lc])).eq("cancelled", false)
    .lte("starts_at", new Date(now + 5 * 6e4).toISOString()).gte("ends_at", new Date(now - 5 * 6e4).toISOString()).limit(1);
  return (data || [])[0] || null;
}
async function help3473(fn: string, b: any, s: any, text: string) {
  const who = String(s.name || "").trim();
  if (fn === "helpList") {
    if (s.mode !== "mgmt") return { ok: false, error: "AUTH" };
    const days = Math.max(1, Math.min(31, Number(b.days) || 7));
    const { data, error } = await db.from("coe_class_help").select("at,teacher,kind,page,secs,in_class,class_code").gte("at", new Date(Date.now() - days * 864e5).toISOString()).order("at", { ascending: false }).limit(2000);
    if (error) return { ok: false, error: "db" };
    return { ok: true, rows: data || [] };
  }
  // 3474 (Misty 9 Dec 11:31–11:33): pictures like Google Images, fast, and safe for young learners · Pixabay with SafeSearch, photos only,
  // kept 20 h in coe_pic_cache (Pixabay's picture links last 24 h) so a word searched before comes back at once
  if (fn === "pics") {
    // 3474b (Misty 11:34): a Chinese word from the student is turned into English first, then searched in English (more accurate), and the English is shown
    let raw = String(b.q || "").trim().slice(0, 60), en = "";
    if (/[\u3400-\u9fff]/.test(raw)) {
      try { const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 4000);
        const x = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=zh-CN&tl=en&q=" + encodeURIComponent(raw), { signal: ac.signal, headers: { "User-Agent": "Mozilla/5.0 (CupOfEnglish app)" } }).finally(() => clearTimeout(tid));
        const r0: any = await x.json().catch(() => null); en = (Array.isArray(r0) && Array.isArray(r0[0]) ? r0[0] : []).map((p: any) => (Array.isArray(p) ? String(p[0] || "") : "")).join("").trim().toLowerCase().replace(/[.!?]+$/, "");
      } catch (_e) { /* none */ }
      if (!en) { const KEY2 = Deno.env.get("ANTHROPIC_API_KEY") || ""; if (KEY2) try {   // Google did not answer: a one-word English name from Claude
        const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 6000);
        const x = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac.signal, headers: { "x-api-key": KEY2, "anthropic-version": "2023-06-01", "content-type": "application/json" },
          body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 20, system: "Give the common English name for the thing in the Chinese word, in 1-3 lower-case English words, nothing else.", messages: [{ role: "user", content: raw }] }) }).finally(() => clearTimeout(tid));
        const j: any = await x.json().catch(() => null); en = String((j && j.content || []).map((c: any) => c.text || "").join("")).toLowerCase().replace(/[^a-z '\-]/g, "").trim().slice(0, 40);
      } catch (_e) { /* none */ } }
      if (!en) return { ok: true, hits: [], en: "" };
      raw = en;
    }
    const q = raw.toLowerCase().replace(/[^a-z0-9 '\-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    if (q.length < 2) return { ok: true, hits: [], en };
    const { data: c } = await db.from("coe_pic_cache").select("hits,at").eq("q", "px3:" + q).maybeSingle();   // 3495: new key, older lists not used
    if (c && Date.now() - new Date(c.at).getTime() < 20 * 3600e3) return { ok: true, hits: c.hits, cached: true, en };
    // 3474d (Misty 11:55 "old one but I hope it's safe search"): no Pixabay key yet → Openverse, with our own safety layer for young learners:
    // unsafe searches refused, mature off, and any photo whose title or tags name something unsuitable is left out
    if (BAD.test(" " + q + " ")) return { ok: true, hits: [], en, blocked: true };
    const KEY = Deno.env.get("PIXABAY_KEY") || "";
    if (!KEY) {
      // 3474f: Flickr and Wikimedia left out (adults' uploads); the older cache is not used
      // 3492 (Misty 10 Dec 10:04: "squash sport" gave 2 photos): Openverse matches every word, so two words find few. When a search finds
      // fewer than 8, the photos for each word are added after the phrase's own (phrase first, then the first word …), 12 at most, all together.
      const ov = async (qq: string): Promise<any[] | null> => {
        const ck = "ov2:" + qq; const { data: c2 } = await db.from("coe_pic_cache").select("hits,at").eq("q", ck).maybeSingle();
        if (c2 && Date.now() - new Date(c2.at).getTime() < 7 * 864e5) return c2.hits || [];
        try {
          const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 6000);
          const r = await fetch("https://api.openverse.org/v1/images/?q=" + encodeURIComponent(qq) + "&page_size=20&mature=false&category=photograph&excluded_source=flickr,wikimedia", { signal: ac.signal, headers: { "User-Agent": "CupOfEnglish class app (operations@cupofenglishatph.com)" } }).finally(() => clearTimeout(tid));
          const j: any = await r.json().catch(() => null); if (!r.ok || !j) return null;
          const hits = (j.results || []).filter((x: any) => !x.mature && (x.thumbnail || x.url) && !BAD.test(" " + [x.title, (x.tags || []).map((t: any) => t && t.name).join(" ")].join(" ").toLowerCase() + " "))
            .slice(0, 12).map((x: any) => ({ t: x.thumbnail || x.url, u: x.url || x.thumbnail, by: String(x.creator || "").slice(0, 40) }));
          await db.from("coe_pic_cache").upsert({ q: ck, hits, at: new Date().toISOString() });
          return hits;
        } catch (_e) { return null; }
      };
      const words = q.split(" ").filter((w) => w.length >= 3 && !/^(the|and|for|with|its|his|her|our|your|some|very)$/.test(w));
      const [first, ...each] = await Promise.all([ov(q)].concat(words.length > 1 ? words.slice(0, 3).map((w) => ov(w)) : []));
      if (first === null && !each.some((x) => x && x.length)) return { ok: false, error: "no answer", hits: [], en };
      let hits: any[] = (first || []).slice(); const seen = new Set(hits.map((h: any) => h.t));
      if (hits.length < 8) each.forEach((L) => (L || []).forEach((h: any) => { if (hits.length < 12 && !seen.has(h.t)) { seen.add(h.t); hits.push(h); } }));
      // 3492: Openverse's own thumbnails are made on request (slow, 1–3 s each); photos already sized by a fast photo site are shown directly
      const FAST = /^https:\/\/(cdn\.stocksnap\.io|images\.rawpixel\.com|images\.pexels\.com|images\.unsplash\.com|cdn\.pixabay\.com|pixabay\.com)\//;
      hits = hits.map((h: any) => (h.u && FAST.test(h.u) ? { ...h, t: h.u } : h));
      return { ok: true, hits, en, src: "openverse" };
    }
    try {
      const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 6000);
      const r = await fetch("https://pixabay.com/api/?key=" + encodeURIComponent(KEY) + "&q=" + encodeURIComponent(q) + "&image_type=photo&safesearch=true&per_page=80&lang=en", { signal: ac.signal }).finally(() => clearTimeout(tid));
      const j: any = await r.json().catch(() => null); if (!r.ok || !j) return { ok: false, error: "no answer", hits: [] };
      // 3495 (Misty 10:23 "police officer": toy figures, a clown, riot police): photos for a class of children — our safety list on Pixabay's
      // tags too, toy figures, Lego, clowns, riot and arrest scenes left out unless the search asks for them, and photos whose tags name the
      // searched words first (all words, then most), Pixabay's own order after that
      const KIDS = /[^a-z](figur\w*|toys?|lego|playmobil|miniature\w*|doll\w*|clown\w*|joker|mask\w*|riot\w*|swat|special forces|handcuff\w*|arrest\w*|crime\w*|criminal\w*|prison\w*|jail\w*|protest\w*|demonstration\w*|police violence|crash\w*|halloween|caricature\w*|cartoon\w*|illustration\w*|3d|render\w*)(?=[^a-z])/;
      const qw = q.split(" ").filter((w) => w.length >= 3 && !/^(the|and|for|with|its|his|her|our|your|some|very)$/.test(w)), stem = (w: string) => w.replace(/(es|s)$/, "");
      const askK = KIDS.test(" " + q + " ");
      const sc = (h: any) => { const tg = " " + String(h.tags || "").toLowerCase().replace(/[^a-z ]/g, " ") + " "; return qw.filter((w) => tg.includes(" " + stem(w))).length; };
      const L0 = (j.hits || []).filter((h: any) => { const tg = " " + String(h.tags || "").toLowerCase().replace(/,/g, " ") + " "; return !BAD.test(tg) && (askK || !KIDS.test(tg)); })
        .map((h: any, i: number) => ({ h, i, s: sc(h) })).sort((a: any, b2: any) => (b2.s - a.s) || (a.i - b2.i));
      // 3497 (Misty 10:26: "police station" all broken): Pixabay's pixabay.com/get/… links stop working soon after; their cdn.pixabay.com
      // photo addresses stay. The 640 px size is the preview address with _640 (the 150 px preview is kept as the fallback).
      const cdn = (h: any, sz: string) => /^https:\/\/cdn\.pixabay\.com\/.+_150\.(jpe?g|png)$/.test(String(h.previewURL || "")) ? String(h.previewURL).replace(/_150\.(jpe?g|png)$/, "_" + sz + ".$1") : "";
      const hits = L0.slice(0, 12).map(({ h }: any) => ({ t: cdn(h, "640") || h.webformatURL || h.previewURL, u: cdn(h, "1280") || cdn(h, "640") || h.largeImageURL, p: h.previewURL || "", by: String(h.user || "").slice(0, 40) })).filter((h: any) => h.t);
      await db.from("coe_pic_cache").upsert({ q: "px3:" + q, hits, at: new Date().toISOString() });
      return { ok: true, hits, en };
    } catch (_e) { return { ok: false, error: "no answer", hits: [], en }; }
  }
  const page = String(b.page || "").slice(0, 40);
  if (fn === "help") {
    const kind = String(b.kind || "").slice(0, 40);
    if (!/^(simplify|picture|video|translate:long|strategy:(board|act|model|picture|check|example)|star|pick|wrap:(pic|hw|note|shown|open|later))$/.test(kind)) return { ok: false, error: "kind" };
    const c = await inClass(who);
    await db.from("coe_class_help").insert({ teacher: who, kind, page, in_class: !!c, class_code: c ? c.code : null });
    return { ok: true };
  }
  // 3514 (Misty 10 Dec 11:40): the class clock on the class bar · this teacher's class now (start, end, student), nothing else
  if (fn === "classNow") {
    const lc = who.toLowerCase(), now = Date.now();
    const { data } = await db.from("classes").select("starts_at,ends_at,code,student").contains("teachers", JSON.stringify([lc])).eq("cancelled", false)
      .lte("starts_at", new Date(now + 10 * 6e4).toISOString()).gte("ends_at", new Date(now).toISOString()).order("starts_at").limit(1);
    const c = (data || [])[0];
    return c ? { ok: true, start: c.starts_at, end: c.ends_at, code: c.code, student: String(c.student || "").slice(0, 60) } : { ok: true, none: true };
  }
  // 3522 (Misty 10 Dec 13:03): the class's stars kept in the database, so the count follows the teacher on any device · get, or set the total
  if (fn === "stars") {
    const lc = who.toLowerCase(), now = Date.now();
    const { data } = await db.from("classes").select("starts_at,ends_at,code,student").contains("teachers", JSON.stringify([lc])).eq("cancelled", false)
      .lte("starts_at", new Date(now + 10 * 6e4).toISOString()).gte("ends_at", new Date(now - 30 * 6e4).toISOString()).order("starts_at").limit(1);
    const c = (data || [])[0]; if (!c || !c.code) return { ok: true, none: true };
    const key = c.code + "|" + c.starts_at;
    if (b.set != null) {
      const n = Math.max(0, Math.min(999, Math.round(Number(b.set) || 0)));
      const { error } = await db.from("coe_class_stars").upsert({ class_key: key, code: c.code, student: String(c.student || "").slice(0, 60), teacher: who, starts_at: c.starts_at, n, updated_at: new Date().toISOString() });
      if (error) return { ok: false, error: "db" };
    }
    // 3525: the one sticker book (coe-hw "stickers": homework stickers + class stars) gives the total; this class's stars from coe_class_stars
    const { data: here } = await db.from("coe_class_stars").select("n").eq("class_key", key).maybeSingle();
    let total: number | null = null, band = "", picks: any[] = [];
    try { const r = await fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/coe-hw", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ op: "stickers", token: String(b.token || ""), code: c.code }) });
      const j: any = await r.json().catch(() => null); if (j && j.ok && typeof j.n === "number") { total = j.n; band = String(j.band || ""); picks = Array.isArray(j.picks) ? j.picks : []; } } catch (_e) { /* no total: the picture shows the stars only */ }
    return { ok: true, n: here ? here.n : 0, key, total, band, picks, code: c.code, student: String(c.student || "").slice(0, 60) };
  }
  if (fn === "away") {
    const secs = Math.max(0, Math.min(6 * 3600, Math.round(Number(b.secs) || 0)));
    // 3513: time on other app pages (Talk of the Day, Games, the app) is logged as away:app, never flagged; only time outside the app counts
    const app = Math.max(0, Math.min(6 * 3600, Math.round(Number(b.app) || 0)));
    if (secs < 10) { if (app >= 10) { const c0 = await inClass(who); if (c0) await db.from("coe_class_help").insert({ teacher: who, kind: "away:app", page, secs: app, in_class: true, class_code: c0.code }); } return { ok: true, counted: false }; }
    const c = await inClass(who), kind = b.video ? "away:video" : "away";
    if (c) await db.from("coe_class_help").insert({ teacher: who, kind, page, secs, in_class: true, class_code: c.code });
    return { ok: true, counted: !!c && !b.video, inClass: !!c };
  }
  // simplify
  if (!text || text.length > 600) return { ok: false, error: "text" };
  const lv = LEVELS[String(b.level || "")] || LEVELS.movers;
  const KEY = Deno.env.get("ANTHROPIC_API_KEY") || ""; if (!KEY) return { ok: false, error: "no answer" };
  try {
    const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 12000);
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac.signal,
      headers: { "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: Deno.env.get("COE_TR_MODEL") || "claude-haiku-5-5", max_tokens: 700,
        system: "You coach an online ESL teacher during a live one-to-one class with a Chinese child or teen. The teacher typed what she wants to say. Help her say it so the student understands IN ENGLISH, without translating into Chinese. " +
          "Student level: " + lv + ". Reply with JSON only, no other text: {\"say\": a short sentence she can say instead (max 10 words, only words a student at this level knows, same meaning, a question stays a question), " +
          "\"then\": an optional short follow-up sentence or empty string, \"words\": the 1 to 3 key English words the student most needs (single concrete words, base form, lower case), " +
          "\"strategies\": exactly 2 teaching strategies that fit THIS sentence, each {\"k\": one of board|act|model|picture|check|example, \"title\": 2-5 words, \"line\": one short concrete instruction or the exact words to say, max 12 words}}. " +
          "board = draw or write it on the whiteboard; act = mime or gesture; model = say an example answer about herself first; picture = show a photo of a key word; check = a yes/no or either/or question to check understanding; example = give a simple example. Never output Chinese.",
        messages: [{ role: "user", content: "<said>\n" + text + "\n</said>" }] }) }).finally(() => clearTimeout(tid));
    const j = await r.json(); const t = String((j.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text || "").join(""));
    const m = t.match(/\{[\s\S]*\}/); if (!r.ok || !m) return { ok: false, error: "no answer" };
    const o = JSON.parse(m[0]); const clean = (x: any, n: number) => String(x || "").replace(/[\u3400-\u9fff]/g, "").trim().slice(0, n);
    const words = (Array.isArray(o.words) ? o.words : []).map((w: any) => clean(w, 24).toLowerCase()).filter((w: string) => /^[a-z][a-z' -]*$/.test(w)).slice(0, 3);
    const strategies = (Array.isArray(o.strategies) ? o.strategies : []).filter((x: any) => x && KINDS.includes(String(x.k))).slice(0, 2).map((x: any) => ({ k: String(x.k), title: clean(x.title, 40), line: clean(x.line, 120) }));
    const c = await inClass(who);
    await db.from("coe_class_help").insert({ teacher: who, kind: "simplify", page, in_class: !!c, class_code: c ? c.code : null });
    return { ok: true, say: clean(o.say, 120), then: clean(o.then, 120), words, strategies };
  } catch (_e) { return { ok: false, error: "no answer" }; }
}
const TRC = new Map<string, { v: string; at: number }>();   // 3604: recent translations, per server copy
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const fn = String(b.fn || ""), text = String(b.text || "").trim(), token = String(b.token || "");
  const HELP = /^(simplify|help|away|helpList|pics|classNow|stars)$/.test(fn);   // 3473 (Misty 9 Dec): Say it simply, Show a picture, left-the-class-screen flag
  const FIX = fn === "fixEn" && text.length > 0 && text.length <= 4000;   // 3597 Check my English
  if (!HELP && !FIX && (!/^tr(En|Zh|ZhParent)$/.test(fn) || !text || text.length > 2000)) return out({ ok: false, error: "not allowed" }, 400);
  if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,exp,mode").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (HELP) return out(await help3473(fn, b, s, text), 200);
  // 3597 (Misty 14 Dec: "Check my English" instead of Grammarly, whose developer kit closed in Jan 2024): a teacher's monthly report text comes back
  // with spelling, grammar and punctuation fixed, her words and meaning kept. The app shows each change; nothing is sent to parents from here.
  // POST { token, fn: "fixEn", text } → { ok, fixed }. Text up to 4000 characters, not stored. Logged in coe_class_help as kind "fixEn".
  if (FIX) {
    const KEY = Deno.env.get("ANTHROPIC_API_KEY") || ""; if (!KEY) return out({ ok: false, error: "no key" }, 200);
    try {
      const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 20000);
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac.signal,
        headers: { "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: Deno.env.get("COE_FIX_MODEL") || "claude-haiku-5-5", max_tokens: 2000,
          system: "You proofread short reports that English teachers write about their students for parents. Fix only spelling, grammar, punctuation and capital letters, and a word that is clearly wrong. " +
            "Keep the teacher's own words, sentence order, meaning, tone and line breaks; do not rewrite for style, do not add or remove information, praise or advice. Keep names, book titles, page and unit numbers, and any Chinese text exactly as written. " +
            "If the text is already correct, return it unchanged. The text comes inside <text> tags. Reply with the corrected text only, inside <fixed> tags, with no notes.",
          messages: [{ role: "user", content: "<text>\n" + text + "\n</text>" }] }) }).finally(() => clearTimeout(tid));
      const j: any = await r.json().catch(() => null);
      const raw = r.ok && j ? String((j.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text || "").join("")) : "";
      const m = /<fixed>([\s\S]*?)<\/fixed>/.exec(raw); const fixed = m ? m[1].replace(/^\n/, "").replace(/\n$/, "") : "";
      if (!fixed) return out({ ok: false, error: "no answer" }, 200);
      try { await db.from("coe_class_help").insert({ teacher: String(s.name || ""), kind: "fixEn", page: "monthly report" }); } catch (_e) { /* the log is optional */ }
      return out({ ok: true, fixed }, 200);
    } catch (_e) { return out({ ok: false, error: "timeout" }, 200); }
  }
  // 2328 (Misty 17 Nov: "keep the Chinese, just ensure it is accurate and native"): homework and notes for Chinese parents are translated
  // by Claude with an education-centre brief (natural Simplified Chinese a native teacher would write); Google is the fallback.
  // 18 Nov (Misty: "keep their student's name as exactly it is"): names given by the caller are kept letter for letter (Lucy stays Lucy, never 露西)
  const NAMES: string[] = (Array.isArray(b.names) ? b.names : []).map((x: unknown) => String(x || "").trim()).filter((x: string) => x.length > 1 && x.length < 40).slice(0, 8);
  const lock = (t: string) => { let o = t; NAMES.forEach((n, i) => { o = o.replace(new RegExp("\\b" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), "ZQX" + i + "Q"); }); return o; };
  const unlock = (t: string) => t.replace(/ZQX\s*(\d)\s*Q/gi, (_m, i) => NAMES[+i] || _m);
  if (fn === "trZhParent") {
    const KEY = Deno.env.get("ANTHROPIC_API_KEY") || "";
    if (KEY) try {
      const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 12000);
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac.signal,
        headers: { "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: Deno.env.get("COE_TR_MODEL") || "claude-haiku-5-5", max_tokens: 1200,
          system: "You translate messages from CupOfEnglish, an online English school, into Simplified Chinese for Chinese parents (and students): homework instructions, teachers' notes, and reasons a class was cancelled or moved. Translate only what is written; never add or guess a reason. " +
            "Write natural, warm, professional Chinese exactly as an experienced native Chinese teacher at a language centre would write to parents: clear, polite, never stiff or word-for-word. " +
            "Keep the exact meaning, numbers, word counts, dates, page and unit numbers. Keep personal names, book titles and English words or sentences the student must use in English (e.g. target words, example sentences in quotes). " +
            "In class-change reasons, he / she / they means the student or the family, never things (use 孩子 or 家长 as fits, never 它们), and say it the way a centre tells a parent, e.g. They will start next week. → 孩子下周开始上课。 The student is sick. → 孩子身体不适。 " +
            "Never translate or transliterate a person's name: keep every name exactly as written in English letters (e.g. Well done, Lucy! → 干得好，Lucy！, never 露西)." + (NAMES.length ? " These names must stay exactly as written: " + NAMES.join(", ") + "." : "") + " " +
            "Use 你 for the student in homework and notes. Use common Chinese terms for school tasks (e.g. 作文, 造句, 形容词, 逗号, 大写字母). The text to translate comes inside <text> tags. Reply with the Chinese translation only, inside <zh> tags: no English version, no notes, no corrections or comments about your answer.",
          messages: [{ role: "user", content: "<text>\n" + text + "\n</text>" } ] }) }).finally(() => clearTimeout(tid));
      const j = await r.json();
      const zh0 = r.ok ? String((j.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text || "").join("")).replace(/^[\s\S]*?<zh>/, "").replace(/<\/zh>[\s\S]*$/, "").trim() : "";
      // 2391 (Misty 18 Nov 21:55, Penny's homework showed the English twice): a line with no Chinese in it is kept only when it is in the
      // teacher's own text (a target word or example sentence); an English rewording or a remark from the translator is dropped
      const CJK = /[\u3400-\u9fff]/, flat = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), src = flat(text);
      const zh = CJK.test(zh0) ? zh0.split("\n").filter((ln) => !ln.trim() || CJK.test(ln) || (flat(ln) && src.includes(flat(ln)))).join("\n").replace(/\n{3,}/g, "\n\n").trim() : "";
      if (zh) return out({ ok: true, zh, by: "claude" });
    } catch (_e) { /* no answer */ }
    return out({ ok: false, error: "no answer" });   // Misty 17 Nov: no Google for parent Chinese
  }
  const [sl, tl] = fn === "trEn" ? ["zh-CN", "en"] : ["en", "zh-CN"];
  // 3604 (backlog: Google answered 429 "too many requests" on busy evenings, so Translate failed and the app fell back slowly): the same
  // text asked again within 6 h is answered from memory, and when Google refuses or does not answer, Claude translates instead.
  const ck = fn + "\u0001" + text, hit = TRC.get(ck); if (hit && Date.now() - hit.at < 6 * 36e5) return out(fn === "trEn" ? { ok: true, en: hit.v, by: "memo" } : { ok: true, zh: hit.v, by: "memo" });
  const keep = (v: string) => { TRC.set(ck, { v, at: Date.now() }); if (TRC.size > 800) { const k0 = TRC.keys().next().value; if (k0 !== undefined) TRC.delete(k0); } };
  const viaClaude = async (why: string) => { const KEY3 = Deno.env.get("ANTHROPIC_API_KEY") || ""; if (!KEY3) return out({ ok: false, error: "no answer", why });
    try { const ac2 = new AbortController(), t2 = setTimeout(() => ac2.abort(), 9000);
      const r2 = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac2.signal, headers: { "x-api-key": KEY3, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: Deno.env.get("COE_TR_MODEL") || "claude-haiku-5-5", max_tokens: 1200,
          system: fn === "trEn" ? "Translate the user's Chinese text into natural English. Keep names, numbers and line breaks. Reply with the translation only." : "Translate the user's English text into natural Simplified Chinese. Keep people's names in English, keep numbers and line breaks. Reply with the translation only.",
          messages: [{ role: "user", content: text }] }) }).finally(() => clearTimeout(t2));
      const j2 = await r2.json(); const v = String((j2.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text || "").join("")).trim();
      if (!r2.ok || !v) return out({ ok: false, error: "no answer", why });
      keep(v); return out(fn === "trEn" ? { ok: true, en: v, by: "claude" } : { ok: true, zh: v, by: "claude" });
    } catch (_e) { return out({ ok: false, error: "no answer", why }); } };
  try {
    const ac = new AbortController(), tid = setTimeout(() => ac.abort(), 6000);
    const u = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=" + sl + "&tl=" + tl + "&q=" + encodeURIComponent(lock(text));   // names locked, put back below
    const x = await fetch(u, { signal: ac.signal, headers: { "User-Agent": "Mozilla/5.0 (CupOfEnglish app)" } }).finally(() => clearTimeout(tid));
    const raw = await x.text(); let r: any = null; try { r = JSON.parse(raw); } catch (_e) { /* not JSON */ }
    const res = unlock((Array.isArray(r) && Array.isArray(r[0]) ? r[0] : []).map((p: any) => (Array.isArray(p) ? String(p[0] || "") : "")).join("").trim());
    if (!res) return await viaClaude(x.status + " " + raw.slice(0, 120));
    keep(res); return out(fn === "trEn" ? { ok: true, en: res } : { ok: true, zh: res });
  } catch (e) { return await viaClaude(String((e as Error).message || e).slice(0, 160)); }
});
