// Liefert Lumi-Dateien per Playwright-route (kein echter Server). opts.mock: Supabase-Attrappe statt echter Bibliothek.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { mjs: 'text/javascript',  html: 'text/html', js: 'text/javascript', json: 'application/json', png: 'image/png', wasm: 'application/wasm', woff2: 'font/woff2' };
const DB = { users: {}, rows: [], t: 0, fail: 0, offline: 0 };
function tick() { DB.t = Math.max(DB.t + 1, Date.now()); return new Date(DB.t).toISOString(); }
// Gemeinsame Einkaufsliste wie supabase/einkauf.sql (vereinfacht)
function listRpc(uid, n, a) {
  if (DB.noList) return { data: null, error: { message: 'Could not find the function public.' + n + ' in the schema cache' } };
  const L = DB.L = DB.L || { lists: {}, mem: {}, tries: {} };
  const me = () => L.mem[uid] && L.mem[uid].l;
  const info = nm => { const l = me(); if (!l) return null; if (nm) L.mem[uid].name = nm; return { code: L.lists[l].code, members: Object.entries(L.mem).filter(([, m]) => m.l === l).sort((x, y) => x[1].t - y[1].t).map(([u, m]) => ({ name: m.name, me: u === uid })) }; };
  const leave = () => { const l = me(); if (!l) return; delete L.mem[uid]; if (!Object.values(L.mem).some(m => m.l === l)) delete L.lists[l]; };
  if (n === 'lumi_list_info') return { data: info(a.p_name), error: null };
  if (n === 'lumi_list_create') { if (!me()) { const id = 'l' + Object.keys(L.lists).length + Date.now(); const code = 'AB' + Math.random().toString(36).slice(2, 8).toUpperCase().replace(/[01OI]/g, 'K'); L.lists[id] = { code, items: {} }; L.mem[uid] = { l: id, name: a.p_name || '', t: tick() }; } return { data: info(a.p_name), error: null }; }
  if (n === 'lumi_list_join') {
    const c = String(a.p_code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); L.tries[uid] = (L.tries[uid] || 0) + 1;
    if (L.tries[uid] > 10) return { data: { err: 'limit' }, error: null };
    const id = Object.keys(L.lists).find(k => L.lists[k].code === c); if (!id) return { data: { err: 'code' }, error: null };
    if (me() === id) return { data: info(a.p_name), error: null };
    if (Object.values(L.mem).filter(m => m.l === id).length >= 6) return { data: { err: 'full' }, error: null };
    leave(); L.mem[uid] = { l: id, name: a.p_name || '', t: tick() }; return { data: info(a.p_name), error: null };
  }
  if (n === 'lumi_list_leave') { leave(); return { data: null, error: null }; }
  const l = me(); if (!l) return { data: null, error: { message: 'keine Liste' } };
  const I = L.lists[l].items;
  if (n === 'lumi_list_pull') { const now = tick(); return { data: { now, rows: Object.entries(I).filter(([, r]) => !a.p_since || r.updated_at > a.p_since).sort((x, y) => x[1].updated_at < y[1].updated_at ? -1 : 1).map(([id, r]) => ({ id, ...r })) }, error: null }; }
  if (n === 'lumi_list_push') { for (const r of a.p_rows) I[r.id] = { data: r.deleted ? null : r.data, deleted: !!r.deleted, updated_at: tick() }; DB.pushes = (DB.pushes || 0) + 1; return { data: { now: tick() }, error: null }; }
  return { data: null, error: { message: 'unbekannt' } };
}
async function serve(ctx, opts = {}) {
  // Einstellungen: in den älteren Tests alle Bereiche aufgeklappt (eigener Test e2e/set.js prüft das Aufklappen)
  if (!opts.secReal) await ctx.addInitScript(() => { window.__secAll = 1; });
  await ctx.route('http://mock.test/**', async r => {
    const p = new URL(r.request().url()).pathname.slice(1), b = JSON.parse(r.request().postData() || '{}');
    const j = o => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
    if (DB.offline) return r.abort();
    if (p === 'signup') { if (DB.users[b.email]) return j({ error: { message: 'User already registered' } }); DB.users[b.email] = { pw: b.password, id: 'u-' + Object.keys(DB.users).length, ok: 1 }; return j({}); }
    if (p === 'login') { const u = DB.users[b.email]; if (!u || u.pw !== b.password) return j({ error: { message: 'Invalid login credentials' } }); return j({ session: { user: { id: u.id, email: b.email } } }); }
    if (p === 'pw') { const u = Object.values(DB.users).find(x => x.id === b.uid); if (!u) return j({ error: { message: 'no' } }); u.pw = b.pw; return j({ error: null }); }
    if (!b.uid) return j({ data: null, error: { message: 'JWT' } });
    if (DB.fail) return j({ data: null, error: { message: 'permission denied' } });
    if (p === 'select' && b.t === 'records') { if (DB.noArm) return j({ data: null, error: { message: 'relation "public.records" does not exist' } }); const rs = (DB.arm || []).filter(x => x.user_id === b.uid && Object.entries(b.eq || {}).every(([c, v]) => x[c] === v)).slice(0, b.b + 1); return j({ data: rs.map(({ user_id, ...x }) => x), error: null }); }
    if (p === 'select') { const rs = DB.rows.filter(x => x.user_id === b.uid && (!b.gt || x.updated_at > b.gt)).sort((a, c) => a.updated_at < c.updated_at ? -1 : 1).slice(b.a, b.b + 1); return j({ data: rs.map(({ user_id, ...x }) => x), error: null }); }
    if (p === 'rpc' && b.name === 'health_token_new') { const t = 'tok' + Math.random().toString(36).slice(2); DB.tokens = DB.tokens || {}; for (const k in DB.tokens) if (DB.tokens[k] === b.uid) delete DB.tokens[k]; DB.tokens[t] = b.uid; return j({ data: t, error: null }); }
    if (p === 'rpc' && /^lumi_list_/.test(b.name)) return j(listRpc(b.uid, b.name, b.args || {}));
    if (p === 'rpc') return j({ data: null, error: { message: 'Could not find the function in the schema cache' } });
    if (p === 'upsert') { const out = []; for (const row of b.rows) { let x = DB.rows.find(y => y.user_id === b.uid && y.k === row.k); if (!x) DB.rows.push(x = { user_id: b.uid, k: row.k }); Object.assign(x, row, { updated_at: tick() }); out.push({ k: x.k, updated_at: x.updated_at }); } return j({ data: out, error: null }); }
    j({});
  });
  await ctx.route('http://lumi.test/**', r => {
    const p = new URL(r.request().url()).pathname.replace(/^\/+/, '') || 'index.html';
    if (opts.mock && p === 'config.js') return r.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.LUMI_CONFIG={supabaseUrl:"http://mock.test",supabaseKey:"x"};' });
    if (opts.mock && p === 'vendor/supabase.js') return r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(path.join(__dirname, 'mock-supabase.js')) });
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[p.split('.').pop()] || 'application/octet-stream' });
  });
}
// wie die Server-Funktion health_push: schreibt einen Tag als Text-Werte
function healthPush(tok, d, vals) { const uid = DB.tokens && DB.tokens[tok]; if (!uid) return false; let x = DB.rows.find(y => y.user_id === uid && y.k === 'h/' + d); if (!x) DB.rows.push(x = { user_id: uid, k: 'h/' + d, data: {} }); x.data = Object.assign({}, x.deleted ? {} : x.data, vals, { t: Date.now(), src: 'auto' }); x.deleted = false; x.updated_at = tick(); return true; }
module.exports = { serve, healthPush, DB, URL: 'http://lumi.test/' };
