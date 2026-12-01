// CupOfEnglish · coe-edit (4 Nov 2026, Misty: "edit everything in the app, straight to the database, no waiting for Google")
// Management fixes a record in the app; the change is saved in the database (coe_fixes), applied at once to the copies every screen reads
// (sheet_rows, kept even when Google sends an older copy) and written into the Google sheet by the Teacher App script a minute later.
// POST { token, op, ... } — management sessions only. Every change keeps who / when / why / old value and can be undone.
//   rec    { kind, key }                         → { ok, kind, key, label, fields:[{f,label,type,value,opts?}], history }
//   save   { kind, key, changes:{f:value}, reason } → { ok, id, changed }
//   undo   { id }                                → { ok }
//   recent { limit? }                            → { ok, history }   (all edits, newest first)
//   remove { kind: sale|expense, key, reason }   → { ok, id }  v6 4 Nov: the line is marked "REMOVED · …" and its lessons / amounts set
//          to 0, so it drops out of every total and list; Undo brings it back exactly (nothing is erased, the sheet keeps the line)
// v7 (4 Nov): list › sales from coe_sales (database table) instead of the SALES copy.
// kinds: student (DATABASE, key = code) · package (ACTIVE, key = code|teacher) · sale (SALES, key = yyyy-mm-dd|invoice)
//        · expense (EXPENSES, key = yyyy-mm-dd|amount|description) · v5 4 Nov: expense lines + sale RMB / PHP (Finance › Transactions)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n = 200) => String(x == null ? "" : x).trim().slice(0, n);
const up = (x: unknown) => str(x).toUpperCase();
const ymd = (x: unknown) => { const m = String(x || "").match(/^(\d{4}-\d{2}-\d{2})/); return m ? m[1] : ""; };

type F = { f: string; c: number | string; label: string; type: "text" | "date" | "time" | "num" };
// DATABASE (student record) · columns as in the sheet (A = 0)
const STU: F[] = [
  { f: "en", c: 2, label: "English name", type: "text" }, { f: "cn", c: 1, label: "Chinese name", type: "text" },
  { f: "gender", c: 7, label: "Gender", type: "text" }, { f: "grade", c: 8, label: "Grade", type: "text" }, { f: "birth", c: 5, label: "Birthday", type: "date" },
  { f: "city", c: 9, label: "City", type: "text" }, { f: "source", c: 22, label: "Source / referred by", type: "text" },
  { f: "trialDate", c: 10, label: "Trial date", type: "date" }, { f: "trialTime", c: 11, label: "Trial time", type: "time" }, { f: "trialTeacher", c: 14, label: "Trial teacher", type: "text" },
  { f: "trialBook", c: 12, label: "Trial book", type: "text" }, { f: "trialCefr", c: 13, label: "Trial CEFR", type: "text" },
  { f: "firstClass", c: 16, label: "First class", type: "date" }, { f: "lessons", c: 17, label: "Lessons (first package)", type: "num" }, { f: "cefrBooks", c: 19, label: "CEFR & books", type: "text" },
  { f: "recommended", c: 21, label: "Date recommended (referral)", type: "date" }, { f: "free", c: 23, label: "Free lesson for the referrer", type: "num" }, { f: "ended", c: 20, label: "Ended class", type: "date" },
];
// ACTIVE (package) · found by heading, because a month column is added every month
const PKG: F[] = [
  { f: "teacher", c: "TEACHER", label: "Teacher", type: "text" }, { f: "course", c: "COURSE", label: "Course (calendar book code · blank = all)", type: "text" },
  { f: "carry", c: "CARRY OVER", label: "Carry over", type: "num" }, { f: "gift", c: "BIRTHDAY GIFT", label: "Birthday gift", type: "num" },
  { f: "returned", c: "RETURNED", label: "Returned", type: "num" }, { f: "transferOut", c: "TRANSFER OUT", label: "Transfer out", type: "num" },
  { f: "code", c: "STUDENTS CODE", label: "Student code (move this package to another student)", type: "text" },
];
// SALES
const SAL: F[] = [
  { f: "date", c: 0, label: "Date", type: "date" }, { f: "invoice", c: 1, label: "Invoice / confirmation name", type: "text" },
  { f: "pkg", c: 2, label: "Lessons paid", type: "num" }, { f: "free", c: 3, label: "Free lessons", type: "num" },
  { f: "partner", c: 4, label: "Partner (sets the price)", type: "text" }, { f: "method", c: 5, label: "Payment method", type: "text" },
  { f: "rmb", c: 6, label: "RMB received", type: "num" }, { f: "php", c: 7, label: "PHP amount", type: "num" },
];
// EXPENSES
const EXP: F[] = [
  { f: "date", c: 0, label: "Date", type: "date" }, { f: "desc", c: 1, label: "Description", type: "text" },
  { f: "cat", c: 2, label: "Category", type: "text" }, { f: "amount", c: 3, label: "Amount (PHP)", type: "num" },
];
const TAB: Record<string, string> = { student: "DATABASE", package: "ACTIVE", sale: "SALES", expense: "EXPENSES" };

async function rows(tab: string) { const all: any[] = []; for (let i = 0; i < 5; i++) { const { data, error } = await db.from("sheet_rows").select("r,data").eq("tab", tab).order("r").range(i * 1000, i * 1000 + 999); if (error) throw error; all.push(...(data || [])); if (!data || data.length < 1000) break; } return all; }
const cell = (d: any[], c: number) => (d && d[c] != null ? d[c] : "");
const toCopy = (t: string, v: unknown) => { const s = str(v, 300); if (t === "num") return s === "" ? "" : (isFinite(+s) ? +s : s); if (t === "date") { const d = ymd(s); return d ? d + "T00:00:00" : ""; } if (t === "time") { const m = s.match(/^(\d{1,2}):(\d{2})/); return m ? "1899-12-30T" + m[1].padStart(2, "0") + ":" + m[2] + ":00" : ""; } return s; };
const show = (t: string, v: unknown) => { const s = v == null ? "" : String(v); if (t === "date") return ymd(s); if (t === "time") { const m = s.match(/T(\d{2}:\d{2})/); return m ? m[1] : s; } return s; };

async function find(kind: string, key: string) {
  const tab = TAB[kind]; if (!tab) throw new Error("Unknown record type.");
  const R = await rows(tab);
  if (kind === "student") {
    const code = up(key); if (!/^ST-\d{4}-\d{3}$/.test(code)) throw new Error("No student code.");
    const hit = R.filter((x) => up(cell(x.data, 0)) === code).pop(); if (!hit) throw new Error("Student not found.");
    const map: Record<string, number> = {}; STU.forEach((f) => { map[f.f] = f.c as number; });
    return { tab, R, hit, fields: STU, map, match: { "0": [str(cell(hit.data, 0))] }, locate: { by: { "0": str(cell(hit.data, 0)) } }, label: (str(cell(hit.data, 2)) || code) + " · " + code };
  }
  if (kind === "package") {
    const [code, teacher] = String(key).split("|"); const hdr = (R.find((x) => x.r === 1) || { data: [] }).data.map((h: any) => up(h));
    const map: Record<string, number> = {}; PKG.forEach((f) => { const i = hdr.indexOf(String(f.c)); if (i >= 0) map[f.f] = i; });
    if (map.teacher == null || map.code == null) throw new Error("ACTIVE headings not found.");
    const hits = R.filter((x) => x.r >= 4 && up(cell(x.data, 0)) === up(code) && str(cell(x.data, map.teacher)).toLowerCase() === str(teacher).toLowerCase());
    if (!hits.length) throw new Error("Package not found."); const hit = hits[0];
    return { tab, R, hit, fields: PKG.filter((f) => map[f.f] != null), map, match: { "0": [str(cell(hit.data, 0))], [String(map.teacher)]: [str(cell(hit.data, map.teacher))] },
      locate: { by: { "0": str(cell(hit.data, 0)), [String(map.teacher)]: str(cell(hit.data, map.teacher)) }, head: true }, label: str(cell(hit.data, 1)) + " · " + up(code) + " · " + str(teacher) };
  }
  if (kind === "expense") {
    const m = String(key).match(/^(\d{4}-\d{2}-\d{2})\|([^|]*)\|(.*)$/s); if (!m) throw new Error("Which expense?");
    const same = R.filter((x) => x.r >= 2 && ymd(cell(x.data, 0)) === m[1] && +cell(x.data, 3) === +m[2] && str(cell(x.data, 1), 300) === str(m[3], 300));
    if (!same.length) throw new Error("Expense not found. Refresh and try again."); const hit = same[0];
    const map: Record<string, number> = {}; EXP.forEach((f) => { map[f.f] = f.c as number; });
    return { tab, R, hit, fields: EXP, map, match: { "0": [String(cell(hit.data, 0))], "1": [str(cell(hit.data, 1), 300)], "3": [String(cell(hit.data, 3))] },
      locate: { by: { "0": ymd(cell(hit.data, 0)), "1": str(cell(hit.data, 1), 300), "3": String(cell(hit.data, 3)) } }, label: str(cell(hit.data, 1)) + " · " + ymd(cell(hit.data, 0)) + (same.length > 1 ? " · " + same.length + " identical lines" : ""), same: same.length };
  }
  const [d, inv] = String(key).split(/\|(.*)/s);
  const hit = R.filter((x) => x.r >= 3 && ymd(cell(x.data, 0)) === ymd(d) && str(cell(x.data, 1)) === str(inv, 300)).pop(); if (!hit) throw new Error("Sale not found.");
  const map: Record<string, number> = {}; SAL.forEach((f) => { map[f.f] = f.c as number; });
  return { tab, R, hit, fields: SAL, map, match: { "0": [String(cell(hit.data, 0))], "1": [str(cell(hit.data, 1))] }, locate: { by: { "0": ymd(cell(hit.data, 0)), "1": str(cell(hit.data, 1)) } }, label: str(cell(hit.data, 1)) + " · " + ymd(cell(hit.data, 0)) };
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
  if (s.mode !== "mgmt") return out({ ok: false, error: "Management only." }, 403);
  const who = String(s.name || "Management"), op = String(b.op || "");
  try {
    if (op === "recent") {
      const { data } = await db.from("coe_fixes").select("id,kind,rec_key,label,set_vals,old_vals,reason,made_by,made_at,undone_at,undone_by,sheet_done_at,sheet_err").not("kind", "is", null).order("id", { ascending: false }).limit(Math.min(200, +b.limit || 60));
      return out({ ok: true, history: data || [] });
    }
    if (op === "undo") {
      const id = +b.id; if (!(id > 0)) return out({ ok: false, error: "Which change?" });
      const { data, error } = await db.rpc("coe_edit_undo", { p_id: id, p_who: who }); if (error) return out({ ok: false, error: error.message });
      return out({ ok: true, ...(data as any) });
    }
    if (op === "list") {   // the student's record, packages and sales, for the Fix sheet on the student card
      const code = up(b.code); if (!/^ST-\d{4}-\d{3}$/.test(code)) return out({ ok: false, error: "No student code." });
      const since0 = new Date(Date.now() - 730 * 864e5).toISOString().slice(0, 10);
      try { await db.rpc("coe_money_sync"); } catch (_) {}   // v7 (4 Nov): the student's sales come from the database table coe_sales
      const [A, SQ, D] = await Promise.all([rows("ACTIVE"), db.from("coe_sales").select("day,invoice,pkg,free,partner").is("removed_at", null).gte("day", since0).order("day"), rows("DATABASE")]);
      const S = ((SQ as any).data || []).map((x: any) => ({ r: 3, data: [String(x.day) + "T00:00:00", x.invoice, x.pkg == null ? "" : x.pkg, x.free == null ? "" : x.free, x.partner || ""] }));
      const hdr = (A.find((x) => x.r === 1) || { data: [] }).data.map((h: any) => up(h)), ti = hdr.indexOf("TEACHER"), ei = hdr.indexOf("ENROLLED LESSONS"), ai = hdr.indexOf("TOTAL AVAILABLE");
      const d = D.filter((x) => up(cell(x.data, 0)) === code).pop(), en = d ? str(cell(d.data, 2)).toLowerCase() : "", cn = d ? str(cell(d.data, 1)) : "";
      const pk = A.filter((x) => x.r >= 4 && up(cell(x.data, 0)) === code).map((x) => ({ key: code + "|" + str(cell(x.data, ti)), teacher: str(cell(x.data, ti)), enrolled: cell(x.data, ei), left: cell(x.data, ai) }));
      const nameIn = (inv: string) => { const t = inv.replace(/\.(pdf|png|jpe?g)$/i, "").replace(/^.*_/, "").toLowerCase(); return !!en && t.split(/[\s,&+、]+/).includes(en) || (!!cn && inv.includes(cn)); };
      const since = new Date(Date.now() - 730 * 864e5).toISOString().slice(0, 10);
      const sa = S.filter((x) => x.r >= 3 && ymd(cell(x.data, 0)) >= since && nameIn(str(cell(x.data, 1)))).map((x) => ({ key: ymd(cell(x.data, 0)) + "|" + str(cell(x.data, 1)), date: ymd(cell(x.data, 0)), invoice: str(cell(x.data, 1)), pkg: cell(x.data, 2), free: cell(x.data, 3), partner: str(cell(x.data, 4)) })).reverse().slice(0, 12);
      const { data: H } = await db.from("coe_fixes").select("id,kind,rec_key,label,reason,made_by,made_at,undone_at,undone_by,sheet_done_at,sheet_err").not("kind", "is", null).or("rec_key.eq." + code + ",rec_key.like." + code + "|*").order("id", { ascending: false }).limit(30);
      // referral incentive: students whose SOURCE names this student; the sheet counts one when "free lesson" > 0 and the date recommended
      //   is on or after the start of this student's current package (ACTIVE › Purchase Date/1st Class)
      const h2 = (A.find((x) => x.r === 2) || { data: [] }).data.map((h: any) => str(h).toLowerCase()), si = h2.indexOf("purchase date/1st class"), ii = hdr.indexOf("INCENTIVE");
      const mine = A.filter((x) => x.r >= 4 && up(cell(x.data, 0)) === code), starts = mine.map((x) => ymd(cell(x.data, si))).filter(Boolean).sort(), start = starts.length ? starts[starts.length - 1] : "";
      const incNow = Math.max(0, ...mine.map((x) => +cell(x.data, ii) || 0));
      const refs = D.filter((x) => x.r >= 3 && up(str(cell(x.data, 22)).slice(0, 11)) === code && up(cell(x.data, 0)) !== code).map((x) => { const rec = ymd(cell(x.data, 21)), fr = +cell(x.data, 23) || 0;
        return { code: up(cell(x.data, 0)), name: str(cell(x.data, 2)), cn: str(cell(x.data, 1)), first: ymd(cell(x.data, 16)), recommended: rec, free: fr, counted: fr > 0 && !!rec && (!start || rec >= start) }; }).filter((x, i, L) => L.map((y) => y.code).lastIndexOf(x.code) === i);
      const me = d ? code + " – " + str(cell(d.data, 2)) + (cn ? " (" + cn + ")" : "") : code;
      return out({ ok: true, code, name: d ? str(cell(d.data, 2)) : "", cn, packages: pk, sales: sa, history: H || [], incentive: { now: incNow, start, refs, me } });
    }
    const kind = str(b.kind, 20), key = str(b.key, 400);
    const X = await find(kind, key);
    const fieldOf = (f: string) => X.fields.find((x) => x.f === f);
    if (op === "rec") {
      const { data: H } = await db.from("coe_fixes").select("id,label,set_vals,old_vals,reason,made_by,made_at,undone_at,undone_by,sheet_done_at,sheet_err").eq("kind", kind).eq("rec_key", key).order("id", { ascending: false }).limit(30);
      const names: Record<string, string> = {}; X.fields.forEach((f) => { names[String(X.map[f.f])] = f.label; });
      return out({ ok: true, kind, key, label: X.label, same: (X as any).same || 1, fields: X.fields.map((f) => ({ f: f.f, label: f.label, type: f.type, value: show(f.type, cell(X.hit.data, X.map[f.f])) })), names, history: H || [] });
    }
    if (op === "save" || op === "remove") {
      const reason = str(b.reason, 300); if (!reason) return out({ ok: false, error: "Write why (one line)." });
      let ch = b.changes && typeof b.changes === "object" ? b.changes : {}; const set: Record<string, unknown> = {}; const said: string[] = [];
      if (op === "remove") {
        if (kind !== "sale" && kind !== "expense") return out({ ok: false, error: "Only sales and expense lines can be removed here." });
        const tc = kind === "sale" ? 1 : 1, cur = str(cell(X.hit.data, tc), 300);
        if (/^REMOVED · /.test(cur)) return out({ ok: false, error: "Already removed." });
        ch = kind === "sale" ? { invoice: "REMOVED · " + cur, pkg: 0, free: 0, rmb: 0, php: 0 } : { desc: "REMOVED · " + cur, amount: 0 };
      }
      for (const f of Object.keys(ch)) { const F = fieldOf(f); if (!F) return out({ ok: false, error: "This field can't be changed here: " + f });
        const v = toCopy(F.type, ch[f]), c = X.map[f]; if (String(v) === String(cell(X.hit.data, c))) continue; set[String(c)] = v; said.push(F.label + " → " + (show(F.type, v) || "(blank)")); }
      if (!Object.keys(set).length) return out({ ok: true, changed: 0 });
      // moving a package: name, Chinese name and source follow the new student's record
      if (kind === "package" && set[String(X.map.code)] != null) { const nc = up(set[String(X.map.code)]); if (!/^ST-\d{4}-\d{3}$/.test(nc)) return out({ ok: false, error: "Type a student code like ST-2026-135." }); set[String(X.map.code)] = nc;
        const D = (await rows("DATABASE")).filter((x) => up(cell(x.data, 0)) === nc).pop(); if (!D) return out({ ok: false, error: nc + " is not in DATABASE." });
        set["1"] = str(cell(D.data, 2)); set["2"] = str(cell(D.data, 1)); const hdr = (X.R.find((x) => x.r === 1) || { data: [] }).data.map((h: any) => up(h)); const si = hdr.indexOf("SOURCE"); if (si >= 0) set[String(si)] = str(cell(D.data, 22)); }
      // a changed identity column stays recognisable (old and new value both match), so Undo and Google's older copies still find the row
      const match: Record<string, unknown[]> = JSON.parse(JSON.stringify(X.match)); Object.keys(match).forEach((k) => { if (set[k] != null && !match[k].includes(String(set[k]))) match[k].push(String(set[k])); });
      const types: Record<string, string> = {}; X.fields.forEach((f) => { types[String(X.map[f.f])] = f.type; });
      if (op === "remove") { said.length = 0; said.push("Removed"); }
      const { data, error } = await db.rpc("coe_edit_save", { p_tab: X.tab, p_kind: kind, p_key: key, p_label: X.label + " · " + said.join(" · "), p_match: match, p_set: set, p_locate: { ...X.locate, types }, p_reason: reason, p_who: who });
      if (error) return out({ ok: false, error: error.message });
      // derived tables pick the change up now instead of in up to 5 minutes
      try { (globalThis as any).EdgeRuntime?.waitUntil?.((async () => { try { if (kind === "package") await db.rpc("coe_pkg_sync"); if (kind === "student") { await db.rpc("coe_ref_auto"); await db.rpc("coe_stu_sync"); } } catch (_) {} })()); } catch (_) {}
      return out({ ok: true, changed: Object.keys(set).length, said, ...(data as any) });
    }
    return out({ ok: false, error: "unknown op" }, 400);
  } catch (e) { return out({ ok: false, error: String((e as any)?.message || e) }); }
});
