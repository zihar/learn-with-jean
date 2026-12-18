/* Learn With Sora API: parent accounts (Google Sign-In) and paid periods of Premium.
   Served behind nginx at https://learn.sekolain.com/api/ (same origin as the app, so the session
   cookie is first-party). Plain node:http on purpose: the box is short of memory.

   Env: DATABASE_URL, GOOGLE_CLIENT_ID, PUBLIC_URL (https://learn.sekolain.com), PORT (3600),
        PAYMENT_PROVIDER (none|mock). */
import http from 'node:http';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { createRemoteJWKSet, createLocalJWKSet, jwtVerify } from 'jose';
import { PLANS, pickProvider } from './payments.js';

const env = process.env;
const PORT = +env.PORT || 3600;
const PUBLIC_URL = (env.PUBLIC_URL || 'https://learn.sekolain.com').replace(/\/$/, '');
const GOOGLE_CLIENT_ID = env.GOOGLE_CLIENT_ID || '';
const TEST = env.NODE_ENV === 'test';
const SESSION_DAYS = 180;
const COOKIE = 'lwj_s';

const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 4 });
const provider = pickProvider(env.PAYMENT_PROVIDER, PUBLIC_URL);
// Tests sign their own ID tokens; everywhere else only Google's keys are trusted.
const jwks = TEST && env.TEST_JWKS ? createLocalJWKSet(JSON.parse(env.TEST_JWKS))
  : createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));

/* ---------- helpers ---------- */
function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers });
  res.end(JSON.stringify(body));
}
const fail = (status, error) => Object.assign(new Error(error), { status });

async function readBody(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > 16384) throw fail(413, 'too_large'); chunks.push(c); }
  return Buffer.concat(chunks).toString('utf8');
}
async function readJson(req) {
  if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw fail(415, 'json_required');
  const body = await readBody(req);
  try { return JSON.parse(body || '{}'); } catch { throw fail(400, 'bad_json'); }
}

const sha256 = s => crypto.createHash('sha256').update(s).digest();
function cookieToken(req) {
  const m = /(?:^|;\s*)lwj_s=([A-Za-z0-9_-]{43})(?:;|$)/.exec(req.headers.cookie || '');
  return m ? m[1] : null;
}
const sessionCookie = (token, maxAge) =>
  `${COOKIE}=${token}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

async function currentParent(req) {
  const t = cookieToken(req);
  if (!t) return null;
  const { rows } = await pool.query(
    `select p.* from sessions s join parents p on p.id = s.parent_id
      where s.token_hash = $1 and s.expires_at > now()`, [sha256(t)]);
  return rows[0] || null;
}
async function requireParent(req) {
  const p = await currentParent(req);
  if (!p) throw fail(401, 'signed_out');
  return p;
}
// State-changing requests must come from the app itself (the cookie is also SameSite=Lax).
function checkOrigin(req) {
  if (req.headers.origin !== PUBLIC_URL) throw fail(403, 'bad_origin');
}

const me = p => ({
  email: p.email,
  name: p.name,
  premiumUntil: p.premium_until ? new Date(p.premium_until).getTime() : null,
});

/* Extends Premium by the order's days, counting from now or from the current end if still running.
   Safe to call twice for the same order: only a pending order is ever applied. */
async function markPaid(orderId) {
  const c = await pool.connect();
  try {
    await c.query('begin');
    const { rows } = await c.query(
      `update orders set status = 'paid', paid_at = now() where id = $1 and status = 'pending'
        returning parent_id, days`, [orderId]);
    if (rows[0]) {
      await c.query(
        `update parents set premium_until = greatest(coalesce(premium_until, now()), now()) + make_interval(days => $2)
          where id = $1`, [rows[0].parent_id, rows[0].days]);
    }
    await c.query('commit');
    return !!rows[0];
  } catch (e) { await c.query('rollback'); throw e; } finally { c.release(); }
}
async function markFailed(orderId, status) {
  await pool.query(`update orders set status = $2 where id = $1 and status = 'pending'`, [orderId, status]);
}
async function orderFor(req, id) {
  const p = await currentParent(req);
  if (!p) return null;
  const { rows } = await pool.query('select * from orders where id = $1 and parent_id = $2', [id, p.id]);
  return rows[0] || null;
}
async function getOrder(id) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) return null;
  const { rows } = await pool.query('select * from orders where id = $1', [id]);
  return rows[0] || null;
}
const payCtx = { send, readBody, markPaid, markFailed, orderFor, getOrder };

/* ---------- routes ---------- */
async function route(req, res) {
  const url = new URL(req.url, PUBLIC_URL);
  const path = url.pathname, method = req.method;

  if (path === '/api/health') return send(res, 200, { ok: true });

  if (path === '/api/config' && method === 'GET') {
    return send(res, 200, {
      google: GOOGLE_CLIENT_ID || null,
      payments: provider.name !== 'none',
      plans: Object.entries(PLANS).map(([k, v]) => ({ k, ...v })),
    });
  }

  if (path === '/api/auth/google' && method === 'POST') {
    checkOrigin(req);
    if (!GOOGLE_CLIENT_ID) throw fail(503, 'login_unavailable');
    const { credential } = await readJson(req);
    if (typeof credential !== 'string' || credential.length > 4096) throw fail(400, 'bad_credential');
    let claims;
    try {
      ({ payload: claims } = await jwtVerify(credential, jwks, {
        issuer: ['https://accounts.google.com', 'accounts.google.com'],
        audience: GOOGLE_CLIENT_ID,
      }));
    } catch { throw fail(401, 'bad_credential'); }
    if (!claims.sub || !claims.email || claims.email_verified !== true) throw fail(401, 'email_not_verified');
    const { rows } = await pool.query(
      `insert into parents (google_sub, email, name, last_login_at) values ($1, $2, $3, now())
       on conflict (google_sub) do update set email = excluded.email, name = excluded.name, last_login_at = now()
       returning *`, [claims.sub, String(claims.email).toLowerCase(), claims.name || null]);
    const token = crypto.randomBytes(32).toString('base64url');
    await pool.query(
      `insert into sessions (token_hash, parent_id, expires_at) values ($1, $2, now() + make_interval(days => $3))`,
      [sha256(token), rows[0].id, SESSION_DAYS]);
    return send(res, 200, me(rows[0]), { 'set-cookie': sessionCookie(token, SESSION_DAYS * 86400) });
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    checkOrigin(req);
    const t = cookieToken(req);
    if (t) await pool.query('delete from sessions where token_hash = $1', [sha256(t)]);
    return send(res, 200, { ok: true }, { 'set-cookie': sessionCookie('', 0) });
  }

  if (path === '/api/me' && method === 'GET') {
    return send(res, 200, me(await requireParent(req)));
  }

  if (path === '/api/checkout' && method === 'POST') {
    checkOrigin(req);
    const parent = await requireParent(req);
    const { plan } = await readJson(req);
    const p = Object.hasOwn(PLANS, plan) ? PLANS[plan] : null;
    if (!p) throw fail(400, 'bad_plan');
    if (provider.name === 'none') throw fail(503, 'payments_unavailable');
    const id = crypto.randomUUID();
    await pool.query(
      `insert into orders (id, parent_id, plan, amount, days, provider) values ($1, $2, $3, $4, $5, $6)`,
      [id, parent.id, plan, p.amount, p.days, provider.name]);
    const { redirectUrl, ref } = await provider.create({ id, plan, amount: p.amount, days: p.days }, parent);
    await pool.query('update orders set provider_ref = $2 where id = $1', [id, ref || null]);
    return send(res, 200, { order: id, redirectUrl });
  }

  const pay = /^\/api\/pay\/([a-z]+)\/(.+)$/.exec(path);
  if (pay && pay[1] === provider.name && provider.routes) {
    if (method === 'POST' && provider.name === 'mock') checkOrigin(req);
    return provider.routes(payCtx, req, res, pay[2]);
  }

  return send(res, 404, { error: 'not_found' });
}

/* ---------- start ---------- */
export async function start() {
  await pool.query(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  const server = http.createServer((req, res) => {
    route(req, res).catch(e => {
      if (!e.status) console.error(e);
      if (!res.headersSent) send(res, e.status || 500, { error: e.status ? e.message : 'server_error' });
      else res.end();
    });
  });
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  // Expired sessions and checkouts left unpaid for a day are tidied once an hour.
  const tidy = () => pool.query(`delete from sessions where expires_at < now();
    update orders set status = 'expired' where status = 'pending' and created_at < now() - interval '1 day'`)
    .catch(e => console.error('tidy', e));
  const timer = setInterval(tidy, 3600e3); timer.unref();
  console.log(`learn-api on 127.0.0.1:${PORT}, payments: ${provider.name}, google: ${GOOGLE_CLIENT_ID ? 'on' : 'off'}`);
  return { server, pool };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  start().catch(e => { console.error(e); process.exit(1); });
  const stop = () => process.exit(0);
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
}
