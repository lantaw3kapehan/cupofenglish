// 2264/2268/2277 · Course-book audio, video and PDF for the teacher app. GET ?id=<Drive file id> → the file, streamed from Google Drive (Range supported).
// Only files listed in coe_book_files with an audio/*, video/* or PDF type are served (no open proxy). It is the fallback when our own
// Storage copy (bucket book-media) is not there yet.
import { createClient } from 'npm:@supabase/supabase-js@2';
const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'range', 'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges' };
const OK = new Map<string, { mime: string; t: number }>();
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  const id = new URL(req.url).searchParams.get('id') || '';
  if (!/^[A-Za-z0-9_-]{10,80}$/.test(id)) return new Response('bad id', { status: 400, headers: CORS });
  let hit = OK.get(id);
  if (!hit || Date.now() - hit.t > 6 * 3600e3) {
    const { data } = await sb.from('coe_book_files').select('mime').eq('id', id).is('gone_at', null).maybeSingle();
    if (!data || !/^(audio\/|video\/|application\/pdf$)/.test(data.mime || '')) return new Response('not found', { status: 404, headers: CORS });
    hit = { mime: data.mime, t: Date.now() }; OK.set(id, hit);
  }
  const h: Record<string, string> = {}; const rg = req.headers.get('range'); if (rg) h['Range'] = rg;
  const r = await fetch('https://drive.usercontent.google.com/download?id=' + encodeURIComponent(id) + '&export=download&confirm=t', { headers: h, redirect: 'follow' });
  if (!r.ok && r.status !== 206) return new Response('drive ' + r.status, { status: 502, headers: CORS });
  const ct = r.headers.get('content-type') || '';
  if (/text\/html/.test(ct)) return new Response('drive page', { status: 502, headers: CORS });
  const out: Record<string, string> = { ...CORS, 'Content-Type': hit.mime || 'application/octet-stream', 'Cache-Control': 'public, max-age=86400', 'Accept-Ranges': 'bytes' };
  for (const k of ['content-length', 'content-range']) { const v = r.headers.get(k); if (v) out[k] = v; }
  return new Response(r.body, { status: r.status, headers: out });
});
