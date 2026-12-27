// Lumi-Kalender: liefert die Skincare-Updates als Kalender-Abo (.ics).
// Aufruf: /functions/v1/lumi-kalender?t=<geheimer Schlüssel>. "Verify JWT" muss AUS sein,
// weil Kalender-Apps keinen Login mitschicken; geschützt wird über den geheimen Schlüssel.
// SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY stellt Supabase in Edge Functions selbst bereit.
import { createClient } from 'npm:@supabase/supabase-js@2';

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const esc = (s: unknown) => String(s ?? '').replace(/[\\,;]/g, m => '\\' + m).replace(/\r?\n/g, '\\n').slice(0, 500);
const fold = (l: string) => { const o: string[] = []; let s = l; while (s.length > 74) { o.push(s.slice(0, 74)); s = ' ' + s.slice(74); } o.push(s); return o.join('\r\n'); };

Deno.serve(async (req) => {
  const t = new URL(req.url).searchParams.get('t') || '';
  if (!/^[a-f0-9]{36}$/.test(t)) return new Response('Nicht gefunden', { status: 404 });
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const h = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
  const { data: tk } = await sb.from('lumi_cal_tokens').select('user_id').eq('token_hash', h).maybeSingle();
  if (!tk) return new Response('Nicht gefunden', { status: 404 });
  const { data: rec } = await sb.from('lumi_records').select('data,deleted').eq('user_id', tk.user_id).eq('k', 'sk').maybeSingle();
  const ev = (!rec || rec.deleted) ? [] : ((rec.data && rec.data.rt && rec.data.rt.ev) || []);
  const st = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lumi//Haut//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Lumi', 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H'];
  for (const e of ev.slice(0, 20)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.at || '') || !/^\d{2}:\d{2}$/.test(e.t || '20:00')) continue;
    L.push('BEGIN:VEVENT', 'UID:' + esc(e.id) + '@lumi', 'DTSTAMP:' + st, 'DTSTART:' + e.at.replace(/-/g, '') + 'T' + (e.t || '20:00').replace(':', '') + '00', 'DURATION:PT10M',
      'SUMMARY:' + esc(e.s || 'Skincare Routine Update'), 'DESCRIPTION:' + esc(e.d), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(e.s || 'Skincare Routine Update'), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return new Response(L.map(fold).join('\r\n') + '\r\n', { headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'no-store' } });
});
