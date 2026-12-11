// CupOfEnglish · coe-mail (3560, 11 Dec 2026 · Misty chose "Our Gmail"): payment confirmations by email, sent from the Gmail account
// works@cupofenglishatph.com over Gmail's secure port 465 (Supabase blocks 25 and 587). Replaces Google Apps Script mailInvoice (Google is off).
// Secrets (added by Misty in Supabase › Edge Functions › Secrets, never in chat): GMAIL_APP_PASSWORD (required), GMAIL_USER (optional, default works@…).
// POST { token, action, ... } — management only.
//   status                         → { ok, ready, from }            (is the password added?)
//   test                           → { ok, to }                      (President only: one email to the sender address itself)
//   invoice { no, to, subject, html, text, file: { name, b64 } } → { ok }   (the confirmation must exist and not be void)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import nodemailer from "npm:nodemailer@6.9.15";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const str = (x: unknown, n = 200) => String(x == null ? "" : x).trim().slice(0, n);
const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
const FROM = () => str(Deno.env.get("GMAIL_USER") || "works@cupofenglishatph.com", 120);

async function send(m: { to: string; subject: string; html: string; text: string; attachments?: any[] }) {
  const pass = Deno.env.get("GMAIL_APP_PASSWORD") || "";
  if (!pass) throw new Error("Email is not switched on yet: the Gmail app password has not been added in Supabase.");
  const t = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: FROM(), pass: pass.replace(/\s+/g, "") }, connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000 });
  const info = await t.sendMail({ from: { name: "CupOfEnglish", address: FROM() }, to: m.to, subject: m.subject, html: m.html, text: m.text, attachments: m.attachments });
  return String((info && info.messageId) || "");
}

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  const token = String(b.token || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (s.mode !== "mgmt") return out({ ok: false, error: "Management only." }, 403);
  const me = str(s.name, 60), pres = /pres/i.test(String(s.role || "")), a = str(b.action, 20);
  const log = (row: Record<string, unknown>) => db.from("coe_mail_log").insert({ by_name: me, ...row }).then(() => {}, () => {});

  if (a === "status") return out({ ok: true, ready: !!Deno.env.get("GMAIL_APP_PASSWORD"), from: FROM() });

  if (a === "test") {
    if (!pres) return out({ ok: false, error: "Only the President can send the test email." }, 403);
    const to = FROM();
    try {
      const id = await send({ to, subject: "CupOfEnglish · test email from the app", text: "This is the test email from the CupOfEnglish app. If you can read this, payment confirmations can be emailed from the app.", html: "<p>This is the test email from the CupOfEnglish app.</p><p>If you can read this, payment confirmations can be emailed from the app.</p>" });
      await log({ kind: "test", to_addr: to, ok: true, message_id: id });
      return out({ ok: true, to });
    } catch (e) { await log({ kind: "test", to_addr: to, ok: false, error: str((e as Error).message, 300) }); return out({ ok: false, error: str((e as Error).message, 300) }); }
  }

  if (a === "invoice") {
    const no = +b.no, to = str(b.to, 120), f = b.file || {};
    if (!(no > 0)) return out({ ok: false, error: "No payment confirmation number." });
    if (!EMAIL.test(to)) return out({ ok: false, error: "The email address looks wrong." });
    const { data: inv } = await db.from("coe_invoices").select("no,status").eq("no", no).maybeSingle();
    if (!inv) return out({ ok: false, error: "This payment confirmation was not found." });
    if (/void/i.test(String(inv.status || ""))) return out({ ok: false, error: "This payment confirmation is void." });
    const b64 = String(f.b64 || "").replace(/^data:[^,]*,/, "");
    if (!b64 || b64.length > 12_000_000) return out({ ok: false, error: "The PDF is missing or too large." });
    try {
      const id = await send({ to, subject: str(b.subject, 200), html: String(b.html || "").slice(0, 50000), text: String(b.text || "").slice(0, 20000),
        attachments: [{ filename: str(f.name || ("Payment confirmation " + no + ".pdf"), 160), content: b64, encoding: "base64", contentType: "application/pdf" }] });
      await log({ kind: "invoice", inv_no: no, to_addr: to, ok: true, message_id: id });
      await db.from("coe_invoices").update({ emailed_at: new Date().toISOString() }).eq("no", no);
      return out({ ok: true });
    } catch (e) { await log({ kind: "invoice", inv_no: no, to_addr: to, ok: false, error: str((e as Error).message, 300) }); return out({ ok: false, error: str((e as Error).message, 300) }); }
  }
  return out({ ok: false, error: "unknown action" }, 400);
});
