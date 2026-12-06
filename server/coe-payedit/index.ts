// CupOfEnglish · coe-payedit (4 Nov 2026) · Payroll from the database, and corrections (Misty: "ensure payroll can also be easily edited").
// POST { token, op, ... } · management can read and correct (v2, 4 Nov 16:10); only the President corrects their own pay.
//   op "myslip" { month } (v4, any signed-in person) → their own payslip from the database, without internal notes.
//   op "month" { month: "yyyy-mm" } → { ok, month, rows: coe_pay_calc + the PAYROLL tab's numbers side by side, people }
//   op "edit"  { month, teacher, field, how: "set"|"add", value, reason } → saves a correction (coe_pay_edits)
//   op "unedit" { id } → removes a correction (kept, marked removed, who and when)
//   op "gov" → government payments by month (coe_gov) · op "govset" { month, paid_on, sss, pagibig, philhealth, bir, sec, charges, status, note } (v7)
//   op "checks" { month? } → teachers' pay checks (database, v8) · op "pcnudge" { month, names } → "asked to check" record
//   op "staffdays" { name, month } · op "staffday" { name, day, tin, tout, status, holiday, base, note, fixed?, pay?, remove? } (v9, staff hours)
//   op "mypay" (v10, any signed-in person) → their own Pay screen: history + the month to check (coe_tpay) · op month rows carry paid / paid_on
//   op "person" { teacher, gov_in_deduct?, course_rates?, sss?, pagibig?, philhealth?, bir? } → per-person setup (coe_pay_people) · v6: standing contributions
//   v12: slip / myslip carry `rates` (lessons grouped by the rate paid: old rank rate, then the new one)
//   op "tpay" { teacher } (v13, management) → that teacher's Pay history and rank (coe_tpay)
//   op "rankwait" (v11, management) → rank-ups waiting for trainings (coe_rank_cur.blocked) and rank-ups in the last 30 days
//   v17 (8 Nov 2026, release 1887): slip / myslip list office staff late arrivals per contract (coe_staff_lates) as deduction lines
//   v16: no `days` when the month has a fixed amount (coe_staff_day.fixed)
//   v15 (7 Nov 2026, release 1876): slip / myslip carry `days` (days worked behind the base pay)
//   v14 (7 Nov 2026, release 1870): payslip tools without Google · op "mgmtmypay" (management's own My pay, coe_mgmt_mypay; was Google's mgmtMyPay)
//     · op "people" (the Payslip teacher list [{name, code}]; was Google's mgmtSlipPeople: MASTER active people with a code, A–Z)
//     · op "pcnudge" { names } is now the save itself (was also Google's mgmtPayVerNudge): the database's pay month, teachers who already
//       verified are skipped, answers { ok, n, names, month, note } with Google's texts
//   v21 (6 Dec 2026, 3389): mypay month rows and slip / myslip carry `sun` (Sunday class incentive: classes, amount, days)
//   v20 (1 Dec 2026, 3259): pcnudge skips a verified teacher only when the verified amount is still the pay now (coe_pay_calc net);
//       when the pay changed after she verified ("Changed"), she is asked again
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const FIELDS = ["base", "reg", "sub", "trial", "rate", "bonus", "deduct", "sss", "pagibig", "philhealth", "bir", "extra", "less"];   // v3: extra / less = a payslip line with its own label
const s = (x: unknown, n = 200) => String(x ?? "").trim().slice(0, n);
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = s(b.token, 400); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: se } = await db.from("app_sessions").select("name,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!se || new Date(se.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  const mine = s(b.op, 20) === "myslip" || s(b.op, 20) === "mypay";   // v10: mypay = the signed-in person's own Pay screen   // v4: a teacher's own payslip (any signed-in person, only their own name)
  if (se.mode !== "mgmt" && !mine) return out({ ok: false, error: "AUTH" }, 401);
  const { data: au } = await db.from("auth_users").select("role").ilike("name", se.name || "-").limit(1).maybeSingle();
  const pres = !!(au && /president/i.test(String(au.role || "")));
  const op = s(b.op, 20);
  const monthOf = (x: unknown) => { const m = s(x, 10).match(/^(\d{4})-(\d{2})/); return m ? `${m[1]}-${m[2]}-01` : ""; };
  if (op === "month") {
    const mo = monthOf(b.month); if (!mo) return out({ ok: false, error: "Choose the month." });
    const [{ data: rows, error: e1 }, { data: sh }, { data: pp }] = await Promise.all([
      db.rpc("coe_pay_calc", { p_month: mo }),
      db.from("sheet_rows").select("data").eq("tab", "PAYROLL").gte("r", 3),
      db.from("coe_pay_people").select("*")]);
    if (e1) return out({ ok: false, error: "db" }, 500);
    const sheet: Record<string, any> = {};
    (sh || []).forEach((x: any) => { const d = x.data || []; if (!String(d[2] || "").startsWith(mo)) return; const t = s(d[1]).toLowerCase(); if (!t) return;
      const n = (v: unknown) => Number(v) || 0, o = sheet[t] = sheet[t] || { reg: 0, pay: 0, bonus: 0, deduct: 0, net: 0, paid: false };
      o.reg += n(d[4]); o.pay += n(d[8]); o.bonus += n(d[9]); o.deduct += n(d[10]); o.net += n(d[16]); if (String(d[0] || "")) o.paid = true; });
    const { data: pdl } = await db.from("coe_pay_paid").select("teacher,paid,paid_on").eq("month", mo);   // v10: ✔ Paid from the database
    const paidBy: Record<string, any> = {}; (pdl || []).forEach((x: any) => { paidBy[String(x.teacher).toLowerCase()] = x; });
    return out({ ok: true, month: mo.slice(0, 7), pres: true, president: pres, me: se.name, rows: (rows || []).map((r: any) => { const pd = paidBy[String(r.teacher).toLowerCase()]; return { ...r, sheet: sheet[String(r.teacher).toLowerCase()] || null, paid: pd ? !!pd.paid : false, paid_on: pd ? pd.paid_on : null }; }), people: pp || [] });
  }
  if (op === "rankwait") {   // v11 (4 Nov 20:55): management notice · units reached but the rank's trainings are not done, and rank-ups in the last 30 days
    const { data, error } = await db.from("coe_rank_cur").select("teacher,rank,rate,lifetime,rank_date,prev_rank,blocked,fixed");
    if (error) return out({ ok: false, error: "db" }, 500);
    const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const all = (data || []).filter((x: any) => !x.fixed);
    return out({ ok: true, waiting: all.filter((x: any) => x.blocked).map((x: any) => ({ teacher: x.teacher, rank: x.rank, rate: Number(x.rate), lifetime: Number(x.lifetime), blocked: x.blocked })),
      ups: all.filter((x: any) => /^\d{4}-\d{2}-\d{2}$/.test(String(x.rank_date || "")) && String(x.rank_date) >= since).map((x: any) => ({ teacher: x.teacher, rank: x.rank, rate: Number(x.rate), from: x.prev_rank, on: x.rank_date })) });
  }
  if (op === "tpay") {   // v13 (4 Nov 21:30): management · a teacher's Pay history + rank from the database (teacher profile; was Google's mgmtTeacher)
    const { data, error } = await db.rpc("coe_tpay", { p_name: s(b.teacher, 60) });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, ...data });
  }
  if (op === "mypay") {   // v10 (4 Nov 19:40): a teacher's Pay screen from the database (history + the month to check), only their own
    const { data, error } = await db.rpc("coe_tpay", { p_name: s(se.name, 60) });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    // v21 (6 Dec 2026, 3389 · Misty: "better for transparency"): each month from December 2026 carries `sun`, the Sunday class incentive
    // inside its bonus (classes, amount, day by day), from coe_sun_bonus, the same function coe_pay_calc adds to the bonus
    try { const P: any[] = Array.isArray((data as any).pay) ? (data as any).pay : [], me = s(se.name, 60).toLowerCase();
      const ms = [...new Set(P.map((r: any) => String(r && r.m || "")).filter((m) => /^\d{4}-\d{2}$/.test(m) && m >= "2026-12"))];
      for (const m of ms) { const { data: sb } = await db.rpc("coe_sun_bonus", { p_month: m + "-01" }); const x = (sb || []).find((r: any) => String(r.teacher).toLowerCase() === me);
        if (x) P.filter((r: any) => r && r.m === m).forEach((r: any) => { r.sun = { n: Number(x.n) || 0, amount: Number(x.amount) || 0, days: x.days || {} }; }); } } catch (_e) { /* no Sunday line */ }
    return out({ ok: true, ...data });
  }
  if (op === "slip" || op === "myslip") {   // v3: everything a payslip needs, from the database · v4 myslip: the signed-in person's own
    const mo = monthOf(b.month), t = op === "myslip" ? s(se.name, 60) : s(b.teacher, 60); if (!mo || !t) return out({ ok: false, error: "Choose the month and the person." });
    const m1 = new Date(Date.UTC(+mo.slice(0, 4), +mo.slice(5, 7), 1)).toISOString().slice(0, 10);
    const [{ data: rows }, { data: st }, { data: au }, { data: ac }, { data: sl }, { data: pp }] = await Promise.all([
      db.rpc("coe_pay_calc", { p_month: mo }),
      db.from("staff").select("name,first_name,last_name,position,employment,start_date,sss,philhealth,pagibig,tin,ml").ilike("name", t).limit(1).maybeSingle(),
      db.from("auth_users").select("code").ilike("name", t).limit(1).maybeSingle(),
      db.rpc("coe_rec_rows", { p_tab: "ACTIONS" }),   // v4: the database's cases (with corrections)
      db.from("coe_pay_slip").select("*").eq("month", mo).ilike("teacher", t).maybeSingle(),
      db.from("coe_pay_people").select("*").ilike("teacher", t).maybeSingle()]);
    // v5: the lessons behind the units, student by student (same list as Lessons counted: classes held from October, DAILY before)
    const { data: tu } = await db.from("docs").select("data").eq("key", "mgmt:tunits:" + mo.slice(0, 7)).maybeSingle();
    const tl = tu && tu.data && tu.data.teachers ? tu.data.teachers[t.toLowerCase()] : null;
    const lessons = tl ? { students: (tl.students || []).map((x: any) => ({ code: x.code, name: x.name, book: x.book, units: x.units, days: (x.days || []).map((d: any) => ({ d: d.d, u: d.u })) })),
      trials: (tl.trials || []).map((x: any) => ({ code: x.code, name: x.name, d: x.d, t: x.t, u: x.u })), subs: (tl.subs || []).map((x: any) => ({ code: x.code, name: x.name, d: x.d, t: x.t, u: x.u })), reg: tl.reg, trial: tl.trial, sub: tl.sub } : null;
    const row = (rows || []).find((r: any) => String(r.teacher).toLowerCase() === t.toLowerCase()); if (!row) return out({ ok: false, error: t + " has no pay for this month." });
    // v12 (4 Nov 20:47, Misty: "show in the payslip the counting of old rank rate, and then the new one"): lessons grouped by the rate they were paid at
    const { data: tlr } = await db.from("coe_rank_tl").select("rate,kind,u,at").eq("t", t.toLowerCase()).eq("m", mo).in("kind", ["reg", "trial", "sub"]);
    const rg: Record<string, any> = {};
    (tlr || []).forEach((x: any) => { const k = Number(x.rate) + "|" + x.kind, d = new Date(new Date(x.at).getTime() + 8 * 3600e3).toISOString().slice(0, 10);
      const o = rg[k] = rg[k] || { rate: Number(x.rate), kind: x.kind, units: 0, from: d, to: d }; o.units += Number(x.u) || 0; if (d < o.from) o.from = d; if (d > o.to) o.to = d; });
    const RN: Record<number, string> = { 150: "Newly Hired", 155: "Starting Teacher", 160: "Newly Qualified", 170: "Junior Teacher", 180: "Senior Teacher", 200: "Master Teacher" };
    const rates = Object.values(rg).map((o: any) => ({ ...o, units: Math.round(o.units * 100) / 100, pay: Math.round(o.units * o.rate * 100) / 100, rank: RN[o.rate] || "" })).sort((x: any, y: any) => x.rate - y.rate || x.kind.localeCompare(y.kind));
    const { data: rkc } = await db.from("coe_rank_cur").select("rank,rank_date,prev_rank").ilike("teacher", t).maybeSingle();
    const cases = (ac || []).map((x: any) => x.data || []).filter((d: any[]) => String(d[7] || "").trim().toLowerCase() === t.toLowerCase() && String(d[3] || "").slice(0, 10) >= mo && String(d[3] || "").slice(0, 10) < m1 && (Number(d[15]) || Number(d[16])))
      .map((d: any[]) => ({ id: s(d[0], 30), subject: s(d[1], 80), type: s(d[6], 40), student: s(d[8], 60), day: s(d[3], 10), incentive: Number(d[15]) || 0, deduction: Number(d[16]) || 0, note: s(d[17], 120) }));
    // v17 (8 Nov, 1887 · Misty: Celine's lates per her contract): office staff late arrival (coe_staff_lates, ₱50 per started hour) → one deduction line per late
    try { const { data: slt } = await db.rpc("coe_staff_lates", { p_month: mo });
      (slt || []).filter((x: any) => String(x.name || "").toLowerCase() === t.toLowerCase() && Number(x.amount) > 0).forEach((x: any) => cases.push({ id: "", subject: "Late arrival (contract)", type: "Attendance", student: "",
        day: String(x.day).slice(0, 10), incentive: 0, deduction: Number(x.amount), note: "Time-in " + String(x.tin).slice(11, 16) + " · shift start " + String(x.due).slice(11, 16) + " · " + x.mins + " min late · ₱50 per started hour (contract, Annex A)" })); } catch (_e) { /* no line */ }
    // v15 (7 Nov 20:05, Misty: "the count of days she worked should also be shown"): days worked behind the base pay (coe_staff_day, same rows coe_pay_calc sums)
    const { data: sd } = await db.from("coe_staff_day").select("pay,holiday,base,hours,fixed").ilike("name", t).gte("day", mo).lt("day", m1).is("removed_at", null);
    const wd = (sd || []).filter((x: any) => Number(x.pay) > 0), rate = wd.reduce((a: number, x: any) => Math.max(a, Number(x.base) || 0), 0);
    const fx = wd.some((x: any) => x.fixed);   // v16: a fixed amount (not daily time-ins) is not shown as days
    const days = wd.length && !fx ? { n: wd.length, full: wd.filter((x: any) => rate && Number(x.pay) >= rate - 0.005).length, rate, hol: (sd || []).filter((x: any) => Number(x.holiday) > 0).length, holPay: (sd || []).reduce((a: number, x: any) => a + (Number(x.holiday) || 0), 0) } : null;
    const ml = Array.isArray(st && st.ml) ? st.ml : [];
    const has = (v: unknown) => !!String(v || "").trim();
    if (op === "myslip") {   // the teacher's copy: no internal notes (who entered it, correction reasons)
      const clean = (x: string) => s(x, 200).replace(/\s*·?\s*via app by [^·]*/gi, "").replace(/\s*·\s*$/, "");
      cases.forEach((c: any) => { c.note = clean(c.note); });
      row.edited = (row.edited || []).filter((e: any) => e.field === "extra" || e.field === "less").map((e: any) => ({ field: e.field, value: e.value, label: e.label }));
    }
    // v21 (3389): the Sunday class incentive inside the bonus, as its own payslip line (classes, amount, day by day)
    let sun: any = null; try { const { data: sb } = await db.rpc("coe_sun_bonus", { p_month: mo }); const x = (sb || []).find((r: any) => String(r.teacher).toLowerCase() === t.toLowerCase());
      if (x && Number(x.amount) > 0) sun = { n: Number(x.n) || 0, amount: Number(x.amount) || 0, days: x.days || {} }; } catch (_e) { /* no line */ }
    return out({ ok: true, month: mo.slice(0, 7), row, cases, lessons, rates, days, sun, rankNow: rkc || null, slip: sl || null, people: pp || null,
      person: { name: t, full: st ? [st.first_name, st.last_name].filter(Boolean).join(" ") : t, title: s(ml[3], 10), code: (au && au.code) || s(ml[0], 20), position: st ? st.position : "", employment: st ? st.employment : "", start: st ? st.start_date : null,
        ids: { sss: st && has(st.sss), philhealth: st && has(st.philhealth), pagibig: st && has(st.pagibig), tin: st && has(st.tin) } } });
  }
  // v7 (4 Nov 18:15, Misty: GOV "should be in supabase database"): government payments by month (coe_gov), management
  if (op === "gov") {
    const { data, error } = await db.from("coe_gov").select("*").order("month", { ascending: false });
    if (error) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, rows: data || [] });
  }
  if (op === "govset") {
    const mo = monthOf(b.month); if (!mo) return out({ ok: false, error: "Choose the month." });
    const pd = s(b.paid_on, 10); if (pd && !/^\d{4}-\d{2}-\d{2}$/.test(pd)) return out({ ok: false, error: "Date of payment like 2026-11-15." });
    const row: any = { month: mo, paid_on: pd || null, status: s(b.status, 20), note: s(b.note, 300), updated_by: se.name, updated_at: new Date().toISOString() };
    for (const k of ["sss", "pagibig", "philhealth", "bir", "sec", "charges"]) { const v = Number(b[k] ?? 0); if (!isFinite(v) || v < 0 || v > 1e7) return out({ ok: false, error: "Check the " + k.toUpperCase() + " amount." }); row[k] = Math.round(v * 100) / 100; }
    const { data: old } = await db.from("coe_gov").select("*").eq("month", mo).maybeSingle();
    const { error } = await db.from("coe_gov").upsert(row, { onConflict: "month" });
    if (error) return out({ ok: false, error: "not saved" }, 500);
    await db.from("coe_gov_log").insert({ month: mo, before: old || null, after: row, by_name: se.name });
    return out({ ok: true });
  }
  // v8 (4 Nov 18:40, Misty: "it should be supabase database now not reading on google"): teachers' pay checks from the database
  if (op === "checks") {
    const { data, error } = await db.rpc("coe_pay_checks", { p_month: s(b.month, 30) || null });
    if (error) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, ...(data || {}) });
  }
  if (op === "pcnudge") {   // "Ask … to check this pay" · v14: the save itself (Google's mgmtPayVerNudge): the teacher sees it on Pay and Today
    const names = Array.isArray(b.names) ? b.names.map((x: unknown) => s(x, 60)).filter(Boolean).slice(0, 40) : [];
    const { data: pm, error: e0 } = await db.rpc("coe_pay_month");
    if (e0 || !pm) return out({ ok: false, error: "db" }, 500);
    const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const ml = MONL[+String(pm).slice(5, 7) - 1] + " " + String(pm).slice(0, 4);   // as coe_tpay / coe_pay_checks: "October 2026"
    const [{ data: ck, error: e1 }, { data: pc }] = await Promise.all([db.rpc("coe_pay_checks", { p_month: ml }), db.rpc("coe_pay_calc", { p_month: String(pm).slice(0, 10) })]);
    if (e1) return out({ ok: false, error: "db" }, 500);
    // v20: the pay now, to tell "verified this amount" from "verified, but the pay changed after"
    const now: Record<string, number> = {}; (pc || []).forEach((r: any) => { now[String(r.teacher).toLowerCase()] = Number(r.net); });
    const still = (n: string) => { const c = checks[n.toLowerCase()]; if (!(c && c.status === "Verified")) return false; const v = Number(c.net), p = now[n.toLowerCase()];
      return !(isFinite(v) && v && p != null && isFinite(p) && Math.abs(v - p) >= 0.5); };
    const checks = (ck && ck.checks) || {}, sent = names.filter((n: string) => !still(n));
    if (sent.length) {
      const { error } = await db.from("coe_pay_check_ev").insert(sent.map((t: string) => ({ month_label: ml, teacher: t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(), kind: "nudge", by_name: se.name, src: "app" })));
      if (error) return out({ ok: false, error: "not saved", msg: "Not sent. Try again." });
    }
    return out({ ok: true, n: sent.length, names: sent, month: ml, note: sent.length ? "Asked " + (sent.length === 1 ? "Teacher " + sent[0] : sent.length + " teachers") + " to check their pay" : "Everyone has verified" });
  }
  if (op === "mgmtmypay") {   // v14: management's own My pay (Google's mgmtMyPay shape), the signed-in person only
    const { data, error } = await db.rpc("coe_mgmt_mypay", { p_name: s(se.name, 60) });
    if (error || !data) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, data });
  }
  if (op === "people") {   // v14: the Payslip teacher list (Google's mgmtSlipPeople: MASTER rows with a code, a name and an Active status, A–Z)
    const { data, error } = await db.from("staff").select("name,status,ml");
    if (error) return out({ ok: false, error: "db" }, 500);
    const seen: Record<string, number> = {}, list: { name: string; code: string }[] = [];
    (data || []).forEach((x: any) => { const ml = Array.isArray(x.ml) ? x.ml : [], n = s(ml[4], 60), c = s(ml[0], 30);
      if (!n || !c || seen[c] || !/^active$/i.test(s(x.status, 20)) || !/active/i.test(s(ml[10], 40))) return; seen[c] = 1; list.push({ name: n, code: c }); });
    list.sort((a, b2) => a.name.localeCompare(b2.name));
    return out({ ok: true, data: list });
  }
  // v2 (4 Nov 16:10, Misty: "Celine can edit payroll"): all management may correct; nobody but the President corrects their own pay
  const own = (t: unknown) => String(t || "").trim().toLowerCase() === String(se.name || "").trim().toLowerCase();
  if (!pres && (((op === "edit" || op === "person" || op === "slipset") && own(b.teacher)) || (op === "staffday" && own(b.name)))) return out({ ok: false, error: "Your own pay is corrected by the President." }, 403);
  if (!pres && op === "unedit") { const { data: e0 } = await db.from("coe_pay_edits").select("teacher").eq("id", Number(b.id) || 0).maybeSingle(); if (e0 && own(e0.teacher)) return out({ ok: false, error: "Your own pay is corrected by the President." }, 403); }
  // v9 (4 Nov 19:20): staff hours behind base pay (coe_staff_day, was the TIME-IN tab) · read and correct a day
  if (op === "staffdays") {
    const mo = monthOf(b.month), t = s(b.name, 60); if (!mo || !t) return out({ ok: false, error: "Choose the month and the person." });
    const m1 = new Date(Date.UTC(+mo.slice(0, 4), +mo.slice(5, 7), 1)).toISOString().slice(0, 10);
    const [{ data: rows, error }, { data: lb }] = await Promise.all([
      db.from("coe_staff_day").select("*").ilike("name", t).gte("day", mo).lt("day", m1).is("removed_at", null).order("day", { ascending: false }),
      db.from("coe_staff_day").select("base").ilike("name", t).gt("base", 0).order("day", { ascending: false }).limit(1).maybeSingle()]);
    if (error) return out({ ok: false, error: "db" }, 500);
    return out({ ok: true, rows: rows || [], base: lb ? lb.base : 0 });
  }
  if (op === "staffday") {
    const t = s(b.name, 60), d = s(b.day, 10); if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return out({ ok: false, error: "Choose the person and the day." });
    const st = s(b.status, 20).toUpperCase(), hm = (x: unknown) => { const v = s(x, 5); return /^\d{1,2}:\d{2}$/.test(v) ? v.padStart(5, "0") : ""; };
    if (st && st !== "DAYOFF" && st !== "ON LEAVE") return out({ ok: false, error: "Status is worked, day off or on leave." });
    const nb = (x: unknown) => { const v = Number(x ?? 0); return isFinite(v) && v >= 0 && v <= 1e6 ? Math.round(v * 100) / 100 : NaN; };
    const base = nb(b.base), hol = nb(b.holiday); if (isNaN(base) || isNaN(hol)) return out({ ok: false, error: "Check the amounts." });
    const { data: old } = await db.from("coe_staff_day").select("*").eq("day", d).ilike("name", t).maybeSingle();
    const row: any = { day: d, name: old ? old.name : t, tin: st || hm(b.tin), tout: st ? "" : hm(b.tout), base, holiday: hol, note: s(b.note, 300), src: "app", updated_by: se.name, updated_at: new Date().toISOString(), removed_at: b.remove ? new Date().toISOString() : null };
    if (b.fixed === true) { const pv = nb(b.pay); if (isNaN(pv)) return out({ ok: false, error: "Check the amount." }); row.fixed = true; row.pay = pv; row.hours = Number(b.hours) || 0; } else row.fixed = false;
    const { data: saved, error } = await db.from("coe_staff_day").upsert(row, { onConflict: "day,name" }).select("*").single();
    if (error) return out({ ok: false, error: "not saved" }, 500);
    await db.from("coe_staff_day_log").insert({ day: d, name: row.name, before: old || null, after: saved, by_name: se.name });
    return out({ ok: true, row: saved });
  }
  if (op === "edit") {
    const mo = monthOf(b.month), t = s(b.teacher, 60), f = s(b.field, 20), how = b.how === "add" ? "add" : "set", v = Number(b.value), reason = s(b.reason, 300);
    const label = s(b.label, 80);
    if ((f === "extra" || f === "less") && label.length < 2) return out({ ok: false, error: "Write what the line is (e.g. Allowance, Cash advance)." });
    if (!mo || !t || !FIELDS.includes(f) || !isFinite(v)) return out({ ok: false, error: "Choose the month, teacher, what to change and the amount." });
    if (reason.length < 3) return out({ ok: false, error: "Write the reason (it shows on the payslip check)." });
    if (Math.abs(v) > 1e6) return out({ ok: false, error: "That amount looks too big." });
    const { data, error } = await db.from("coe_pay_edits").insert({ month: mo, teacher: t, field: f, how: (f === "extra" || f === "less") ? "add" : how, value: (f === "extra" || f === "less") ? Math.abs(v) : v, reason, label, by_name: se.name }).select("id").single();
    if (error) return /Units are lessons/.test(String(error.message || "")) ? out({ ok: false, error: String(error.message) }) : out({ ok: false, error: "not saved" }, 500);   // v15: the units guard (coe_pay_edit_guard) explains itself
    return out({ ok: true, id: data.id });
  }
  if (op === "unedit") {
    const id = Number(b.id); if (!id) return out({ ok: false, error: "bad id" });
    const { error } = await db.from("coe_pay_edits").update({ removed_at: new Date().toISOString(), removed_by: se.name }).eq("id", id).is("removed_at", null);
    return out(error ? { ok: false, error: "not saved" } : { ok: true });
  }
  if (op === "person") {
    const t = s(b.teacher, 60); if (!t) return out({ ok: false, error: "Choose the teacher." });
    const row: any = { teacher: t, updated_by: se.name, updated_at: new Date().toISOString() };
    if (typeof b.gov_in_deduct === "boolean") row.gov_in_deduct = b.gov_in_deduct;
    for (const k of ["sss", "pagibig", "philhealth", "bir"]) if (b[k] !== undefined && b[k] !== null && b[k] !== "") {   // v6: standing monthly contributions (from October)
      const v = Number(b[k]); if (!isFinite(v) || v < 0 || v > 1e5) return out({ ok: false, error: "Check the " + k.toUpperCase() + " amount." }); row[k] = Math.round(v * 100) / 100; }
    if (b.course_rates && typeof b.course_rates === "object") { const cr: Record<string, number> = {};
      for (const [k, v] of Object.entries(b.course_rates)) { const kk = s(k, 40), vv = Number(v); if (kk && isFinite(vv) && vv > 0) cr[kk] = vv; } row.course_rates = cr; }
    const { error } = await db.from("coe_pay_people").upsert(row, { onConflict: "teacher" });
    return out(error ? { ok: false, error: "not saved" } : { ok: true });
  }
  if (op === "slipset") {   // payslip details for the month: payout date, payment method, note
    const mo = monthOf(b.month), t = s(b.teacher, 60); if (!mo || !t) return out({ ok: false, error: "Choose the month and the person." });
    const pd = s(b.payout_date, 10); if (pd && !/^\d{4}-\d{2}-\d{2}$/.test(pd)) return out({ ok: false, error: "Payout date like 2026-11-10." });
    const { error } = await db.from("coe_pay_slip").upsert({ month: mo, teacher: t, payout_date: pd || null, method: s(b.method, 80), note: s(b.note, 500), updated_by: se.name, updated_at: new Date().toISOString() }, { onConflict: "month,teacher" });
    return out(error ? { ok: false, error: "not saved" } : { ok: true });
  }
  return out({ ok: false, error: "unknown op" }, 400);
});
