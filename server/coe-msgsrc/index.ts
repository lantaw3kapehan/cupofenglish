// 2801 · which messages were sent automatically by the app (src = 'auto'), so each message can show who it is from.
// Input: { ids: [message ids the app already has] }. Output: only the ids that are automatic. No message text, names or other data leave the database.
import { createClient } from "jsr:@supabase/supabase-js@2";
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  try {
    const b = await req.json().catch(() => ({}));
    const ids = (Array.isArray(b.ids) ? b.ids : []).filter((s: unknown) => typeof s === "string" && s.length > 0 && s.length < 80).slice(0, 600);
    if (!ids.length) return new Response(JSON.stringify({ ok: true, auto: [], seen: [] }), { headers: H });
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data, error } = await db.from("coe_msgs").select("id,src").in("id", ids);
    if (error) return new Response(JSON.stringify({ ok: false }), { headers: H, status: 500 });
    const rows = data || [];
    return new Response(JSON.stringify({ ok: true, auto: rows.filter((r: any) => r.src === "auto").map((r: any) => r.id), seen: rows.map((r: any) => r.id) }), { headers: H });
  } catch (_e) { return new Response(JSON.stringify({ ok: false }), { headers: H, status: 500 }); }
});
