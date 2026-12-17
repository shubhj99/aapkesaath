/* Saath on Cloudflare Workers + Durable Objects.
   - One Durable Object per workshop holds ONLY aggregate theme counts, a check-in total and hashed
     submission ids (retry de-duplication). It runs one request at a time, so counts never race.
   - A Registry Durable Object keeps the list of workshops so the admin page can show their links.
   - The same phone/projector/poster pages as the Node server are served from assets.js. */
import S from './themes.js';
import QRCode from './QRCode.js';
import QRErrorCorrectLevel from './QRErrorCorrectLevel.js';
import { APP_HTML, THEMES_JS, WHEEL_HTML } from './assets.js';

const MAX_BODY = 4096;
const TOKEN_RE = /^[\w-]{20,40}$/;
const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src 'self' data:; connect-src 'self'"
};
const respond = (body, status = 200, type = 'text/plain; charset=utf-8', extra = {}) =>
  new Response(body, { status, headers: { 'Content-Type': type, ...SEC, ...extra } });
const json = (obj, status = 200) => respond(JSON.stringify(obj), status, 'application/json; charset=utf-8');

function newToken() {
  const b = crypto.getRandomValues(new Uint8Array(18));     // 144 bits
  let s = ''; for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function sha256b64url(text) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  let s = ''; for (const x of d) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function sameSecret(a, b) {                           // compares hashes so length/timing leak nothing useful
  const [x, y] = await Promise.all([sha256b64url('k:' + a), sha256b64url('k:' + b)]);
  let diff = 0; for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0 && x.length === y.length;
}
function qrSvg(text) {
  const q = new QRCode(-1, QRErrorCorrectLevel.M); q.addData(text); q.make();
  const n = q.getModuleCount(), m = 4, size = n + m * 2; let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#1c1838"/></svg>`;
}
function page(view, token, meta, base) {
  const joinUrl = `${base}/w/${token}`;
  const cfg = { view, mode: 'server', token, demoSession: !!meta.demo, joinUrl, qrSvg: view === 'participant' ? '' : qrSvg(joinUrl) };
  const inject = `<script>${THEMES_JS}</script>\n<script>window.SAATH_CONFIG=${JSON.stringify(cfg).replace(/</g, '\\u003c')};</script>`;
  return APP_HTML.replace('<!--INJECT-->', () => inject);
}

/* ============================ Durable Object: one workshop ============================ */
export class Workshop {
  constructor(ctx) { this.ctx = ctx; }
  async fetch(request) {
    const st = this.ctx.storage;
    const path = new URL(request.url).pathname;
    const meta = await st.get('meta');

    if (path === '/init' && request.method === 'POST') {
      if (!meta) { const m = await request.json(); await st.put('meta', { name: String(m.name || 'Workshop').slice(0, 80), demo: !!m.demo, createdAt: new Date().toISOString().slice(0, 10) }); }
      return json({ ok: true });
    }
    if (!meta) return json({ ok: false }, 404);
    if (path === '/meta') return json(meta);

    if (path === '/cloud') {
      const state = (await st.get('state')) || { total: 0, counts: {} };
      return json(Object.assign(S.aggregate(state.counts, state.total, S.MIN_TOTAL, S.MIN_PER_THEME), { entries: (state.entries || []).slice(-S.SHOW_ENTRIES).reverse() }));
    }
    if (path === '/submit' && request.method === 'POST') {
      const raw = await request.text();
      if (raw.length > MAX_BODY) return json({ ok: false, error: 'too large' }, 413);
      let body; try { body = JSON.parse(raw); } catch (e) { return json({ ok: false, error: 'bad json' }, 400); }
      const id = typeof body.submissionId === 'string' ? body.submissionId : '';
      if (id.length < 16 || id.length > 64 || !/^[\w-]+$/.test(id)) return json({ ok: false, error: 'bad id' }, 400);
      if (!Array.isArray(body.themes)) return json({ ok: false, error: 'bad themes' }, 400);
      const themes = [...new Set(body.themes)];                       // an empty list is a valid check-in: choosing is optional
      if (themes.length > S.MAX_CHOICES || !themes.every(t => S.THEME_IDS.includes(t))) return json({ ok: false, error: 'bad themes' }, 400);
      const key = 'seen:' + (await sha256b64url(id)).slice(0, 22);   // hash only; the raw id is never stored
      if (await st.get(key)) return json({ ok: true, duplicate: true });
      const state = (await st.get('state')) || { total: 0, counts: {} };
      state.total += 1;
      for (const t of themes) state.counts[t] = (state.counts[t] || 0) + 1;
      const n = S.cleanText(body.nickname, S.MAX_NICK), tx = S.cleanText(body.text, S.MAX_TEXT);
      if (tx || themes.length) { state.entries = state.entries || []; state.entries.push({ n: n || 'Someone', t: tx, th: themes }); if (state.entries.length > S.MAX_ENTRIES) state.entries.shift(); }
      await st.put({ [key]: 1, state });                              // one atomic write
      return json({ ok: true, duplicate: false });
    }
    if (path === '/game') {
      const g = (await st.get('game')) || S.newGame(), state = (await st.get('state')) || { total: 0 };
      const pid = new URL(request.url).searchParams.get('pid') || '';
      return json(S.gameView(g, Date.now(), /^[\w-]{8,40}$/.test(pid) ? pid : '', state.total || 0));
    }
    if (path === '/play' && request.method === 'POST') {
      const raw = await request.text();
      if (raw.length > 1024) return json({ ok: false }, 413);
      let b; try { b = JSON.parse(raw); } catch (e) { return json({ ok: false }, 400); }
      const g = (await st.get('game')) || S.newGame();
      const r = S.gameAct(g, String(b.a || ''), b, Date.now());
      if (r.ok) await st.put('game', g);
      return json(r, r.ok ? 200 : 400);
    }
    if (path === '/reset' && request.method === 'POST') {
      if (!meta.demo) return json({ ok: false, error: 'only demo workshops can be reset' }, 403);
      await st.deleteAll(); await st.put('meta', meta);
      return json({ ok: true });
    }
    return json({ ok: false }, 404);
  }
}

/* ============================ Durable Object: list of workshops ============================ */
export class Registry {
  constructor(ctx) { this.ctx = ctx; }
  async fetch(request) {
    const st = this.ctx.storage, path = new URL(request.url).pathname;
    const list = (await st.get('list')) || [];
    if (path === '/list') return json(list);
    if (path === '/add' && request.method === 'POST') {
      const w = await request.json();
      list.push({ token: w.token, name: w.name, demo: !!w.demo, createdAt: new Date().toISOString().slice(0, 10) });
      await st.put('list', list); return json({ ok: true });
    }
    return json({ ok: false }, 404);
  }
}

/* ============================ Worker ============================ */
const workshop = (env, token) => env.WORKSHOP.get(env.WORKSHOP.idFromName(token));
const registry = env => env.REGISTRY.get(env.REGISTRY.idFromName('registry'));
const post = (stub, p, body) => stub.fetch(new Request('https://do' + p, { method: 'POST', body: body === undefined ? undefined : JSON.stringify(body) }));
const get = (stub, p) => stub.fetch(new Request('https://do' + p));

const ADMIN_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Saath admin</title>
<style>body{font:17px/1.5 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:16px;color:#1c1838}h1{color:#2f2378}input,button{font:inherit;min-height:44px;padding:0 12px;border-radius:10px;border:2px solid #2f2378}button{background:#2f2378;color:#fff;font-weight:700;cursor:pointer}button.l{background:#fff;color:#2f2378}
.w{border:2px solid #d9d5ea;border-radius:14px;padding:12px 14px;margin:12px 0;word-break:break-all}.demo{border-color:#f5a524}.tag{background:#f5a524;color:#3a2600;font-weight:700;border-radius:6px;padding:1px 8px;font-size:14px}a{color:#2f2378}.row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#err{color:#b00020}</style></head><body>
<h1>Saath admin</h1><div class="row"><input id="key" type="password" placeholder="Admin key" autocomplete="off"><button id="go">Open</button></div><p id="err" role="alert"></p>
<div id="tools" hidden><div class="row"><input id="nm" placeholder="Workshop name" maxlength="80"><button id="nl">Create live workshop</button><button class="l" id="nd">Create demo workshop</button></div><div id="list"></div></div>
<script>{
const $=s=>document.querySelector(s);let KEY='';
const api=async(p,body)=>{const r=await fetch(p,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});if(!r.ok)throw new Error(r.status);return r.json()};
function line(label,url){const d=document.createElement('div');d.append(label+': ');const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=url;d.append(a);return d}
async function load(){const list=await api('/admin/api/list');const el=$('#list');el.textContent='';
if(!list.length){el.textContent='No workshops yet. Create one above.';return}
for(const w of list.slice().reverse()){const b=document.createElement('div');b.className='w'+(w.demo?' demo':'');
const h=document.createElement('b');h.textContent=w.name+' ';b.append(h);if(w.demo){const t=document.createElement('span');t.className='tag';t.textContent='DEMO';b.append(t)}
b.append(line('Participant',w.links.participant),line('Projector',w.links.projector),line('QR poster',w.links.poster));
if(w.demo){const r=document.createElement('button');r.className='l';r.textContent='Reset demo counts';r.onclick=async()=>{await api('/admin/api/reset',{token:w.token});r.textContent='Cleared'};b.append(r)}
el.append(b)}}
$('#go').onclick=async()=>{KEY=$('#key').value.trim();$('#err').textContent='';try{await load();$('#tools').hidden=false}catch(e){$('#err').textContent='That key was not accepted.'}};
const mk=demo=>async()=>{const name=$('#nm').value.trim()||(demo?'Demo session':'Live workshop');await api('/admin/api/new',{name,demo});$('#nm').value='';load()};
$('#nl').onclick=mk(false);$('#nd').onclick=mk(true);
}</script></body></html>`;

async function admin(request, env, url, base) {
  if (url.pathname === '/admin') return respond(ADMIN_HTML, 200, 'text/html; charset=utf-8');
  const auth = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.ADMIN_KEY || !(await sameSecret(auth, env.ADMIN_KEY))) return json({ ok: false }, 401);
  const links = t => ({ participant: `${base}/w/${t}`, projector: `${base}/w/${t}/projector`, poster: `${base}/w/${t}/poster` });
  if (url.pathname === '/admin/api/list' && request.method === 'GET') {
    const list = await (await get(registry(env), '/list')).json();
    return json(list.map(w => ({ ...w, links: links(w.token) })));
  }
  if (url.pathname === '/admin/api/new' && request.method === 'POST') {
    let b; try { b = await request.json(); } catch (e) { return json({ ok: false }, 400); }
    const token = newToken(), name = String(b.name || 'Workshop').slice(0, 80), demo = !!b.demo;
    await post(workshop(env, token), '/init', { name, demo });
    await post(registry(env), '/add', { token, name, demo });
    return json({ ok: true, token, links: links(token) });
  }
  if (url.pathname === '/admin/api/reset' && request.method === 'POST') {
    let b; try { b = await request.json(); } catch (e) { return json({ ok: false }, 400); }
    if (!TOKEN_RE.test(String(b.token))) return json({ ok: false }, 400);
    const r = await post(workshop(env, b.token), '/reset');
    return json(await r.json(), r.status);
  }
  return json({ ok: false }, 404);
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const base = (env.BASE_URL || url.origin).replace(/\/$/, '');
      const p = url.pathname;
      let m;
      if (p === '/') return respond('Saath is running. Use the workshop link you were given.');
      if (p === '/healthz') return respond('ok');
      if (p === '/admin' || p.startsWith('/admin/api/')) return admin(request, env, url, base);
      if (p === '/wheel/Saath_Emotion_Wheel.html') {
        return respond(WHEEL_HTML, 200, 'text/html; charset=utf-8', { 'Content-Disposition': 'attachment; filename="Saath_Emotion_Wheel.html"', 'Cache-Control': 'public, max-age=3600' });
      }
      if ((m = p.match(/^\/w\/([\w-]{20,40})(\/projector|\/poster)?\/?$/)) && request.method === 'GET') {
        const mr = await get(workshop(env, m[1]), '/meta');
        if (!mr.ok) return respond('Workshop not found.', 404);
        const view = m[2] === '/projector' ? 'projector' : m[2] === '/poster' ? 'poster' : 'participant';
        return respond(page(view, m[1], await mr.json(), base), 200, 'text/html; charset=utf-8');
      }
      if ((m = p.match(/^\/api\/w\/([\w-]{20,40})\/(cloud|submit|game|play)$/))) {
        const stub = workshop(env, m[1]);
        if (m[2] === 'game' && request.method === 'GET') { const r = await stub.fetch(new Request('https://do/game' + url.search)); return respond(await r.text(), r.status, 'application/json; charset=utf-8'); }
        if (m[2] === 'play' && request.method === 'POST') {
          const raw = await request.text();
          if (raw.length > 1024) return json({ ok: false }, 413);
          const r = await stub.fetch(new Request('https://do/play', { method: 'POST', body: raw }));
          return respond(await r.text(), r.status, 'application/json; charset=utf-8');
        }
        if (m[2] === 'cloud' && request.method === 'GET') { const r = await get(stub, '/cloud'); return respond(await r.text(), r.status, 'application/json; charset=utf-8'); }
        if (m[2] === 'submit' && request.method === 'POST') {
          const raw = await request.text();
          if (raw.length > MAX_BODY) return json({ ok: false }, 413);
          const r = await stub.fetch(new Request('https://do/submit', { method: 'POST', body: raw }));
          return respond(await r.text(), r.status, 'application/json; charset=utf-8');
        }
        return json({ ok: false }, 405);
      }
      return respond('Not found', 404);
    } catch (e) {
      return respond('Bad request', 400);
    }
  }
};
