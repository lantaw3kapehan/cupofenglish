// CupOfEnglish · coe-pay · Enrolled · paid / Renewed · paid WITH a payment file (invoice / payment confirmation), saved in the database
// queue at once; Google's minute job (sbDrain) does the save with the file (SALES row, Drive upload, ACTIVE, DATABASE).
// 4 Nov 15:55: rebuilt (the 20 Oct version was overwritten by mistake at 15:48; between 15:48 and the rebuild the app fell back to
// Google directly for these saves, as it does when this function refuses). Same contract as coe-mgmt's write op:
// POST { op: "write", fn, args: [token, f], rid } → { ok, queued, id } · management only · only with a file · not a dry check or transfer.
// A file larger than ~2.5 MB (base64 3.5 M characters) is refused here, so the app sends it to Google directly (as before).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ORIGINS = ["https://app.cupofenglishatph.com"];
const cors = (o: string) => ({ "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
async function sha(t: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
const FNS = new Set(["mgmtRenewPaid", "mgmtEnrolPaid"]);
Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin") || "");
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return out({ ok: false, error: "POST only" }, 405);
  let b: any; try { b = JSON.parse(await req.text()); } catch { return out({ ok: false, error: "bad request" }, 400); }
  if (b.op !== "write") return out({ ok: false, error: "unknown op" }, 400);
  const fn = String(b.fn || ""), args = b.args;
  if (!FNS.has(fn) || !Array.isArray(args) || args.length !== 2 || !args[1] || typeof args[1] !== "object") return out({ ok: false, error: "not allowed" }, 400);
  const f = args[1];
  if (f.dry || f.transfer || !/^ST-\d{4}-\d{3}$/.test(String(f.code || ""))) return out({ ok: false, error: "not allowed" }, 400);
  if (!f.file || typeof f.file !== "object" || !f.file.b64) return out({ ok: false, error: "not allowed" }, 400);   // without a file: coe-mgmt
  if (String(f.file.b64).length > 3.5e6) return out({ ok: false, error: "too big" }, 413);
  const token = String(args[0] || ""); if (token.length < 16) return out({ ok: false, error: "AUTH" }, 401);
  const { data: s, error: se } = await db.from("app_sessions").select("name,role,mode,exp").eq("token_hash", await sha(token)).maybeSingle();
  if (se) return out({ ok: false, error: "db" }, 500);
  if (!s || new Date(s.exp).getTime() < Date.now()) return out({ ok: false, error: "AUTH" }, 401);
  if (s.mode !== "mgmt") return out({ ok: false, error: "not allowed" }, 403);
  const rid = b.rid ? String(b.rid).slice(0, 80) : null;
  if (rid) { const { data: old } = await db.from("writes").select("id").eq("rid", rid).maybeSingle(); if (old) return out({ ok: true, queued: true, id: old.id, dup: true }); }
  const { data: w, error: we } = await db.from("writes").insert({ rid, fn, args, who: s.name, mode: s.mode }).select("id").single();
  if (we) { if (rid && /duplicate/i.test(we.message)) return out({ ok: true, queued: true, dup: true }); return out({ ok: false, error: "not saved" }, 500); }
  return out({ ok: true, queued: true, id: w.id });
});
