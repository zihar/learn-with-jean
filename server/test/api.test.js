/* End-to-end tests against a real Postgres database.
   Run: TEST_DATABASE_URL=postgresql://... npm test   (the database is wiped: never point it at the live one) */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { generateKeyPair, exportJWK, SignJWT } from 'jose';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
if (!DB) throw new Error('Set TEST_DATABASE_URL (a throwaway database)');
const PORT = 3699, BASE = `http://127.0.0.1:${PORT}`, ORIGIN = 'https://learn.test';
const CLIENT = 'test-client.apps.googleusercontent.com';
let child, key, pool;

before(async () => {
  pool = new pg.Pool({ connectionString: DB });
  await pool.query('drop table if exists progress, orders, sessions, parents cascade');
  const kp = await generateKeyPair('RS256');
  key = kp.privateKey;
  const jwk = { ...(await exportJWK(kp.publicKey)), kid: 't1', alg: 'RS256' };
  child = spawn(process.execPath, ['index.js'], {
    cwd: new URL('..', import.meta.url).pathname,
    env: { ...process.env, NODE_ENV: 'test', TEST_JWKS: JSON.stringify({ keys: [jwk] }), DATABASE_URL: DB,
      PORT: String(PORT), PUBLIC_URL: ORIGIN, GOOGLE_CLIENT_ID: CLIENT, PAYMENT_PROVIDER: 'mock' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await new Promise((ok, no) => {
    child.stdout.on('data', d => { if (/learn-api on/.test(d)) ok(); });
    child.on('exit', c => no(new Error(`server exited ${c}`)));
  });
});
after(async () => { child?.kill(); await pool?.end(); });

const idToken = (claims, opts = {}) => new SignJWT({ email_verified: true, ...claims })
  .setProtectedHeader({ alg: 'RS256', kid: 't1' }).setIssuer(opts.iss || 'https://accounts.google.com')
  .setAudience(opts.aud || CLIENT).setIssuedAt().setExpirationTime(opts.exp || '1h').sign(key);

function call(path, { method = 'GET', body, cookie, origin = ORIGIN, type = 'application/json' } = {}) {
  const headers = {};
  if (body !== undefined) headers['content-type'] = type;
  if (cookie) headers.cookie = cookie;
  if (origin) headers.origin = origin;
  return fetch(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
}
const cookieOf = r => (r.headers.get('set-cookie') || '').split(';')[0];
async function login(sub = 'g-1', email = 'Parent@Example.com') {
  const r = await call('/api/auth/google', { method: 'POST', body: { credential: await idToken({ sub, email, name: 'Ayah' }) } });
  assert.equal(r.status, 200);
  return { cookie: cookieOf(r), body: await r.json(), raw: r.headers.get('set-cookie') };
}

test('health and config', async () => {
  assert.equal((await call('/api/health')).status, 200);
  const c = await (await call('/api/config')).json();
  assert.equal(c.google, CLIENT);
  assert.equal(c.payments, true);
  assert.deepEqual(c.plans.map(p => p.k), ['month', 'year']);
});

test('signed out: /me is 401, checkout is 401', async () => {
  assert.equal((await call('/api/me')).status, 401);
  assert.equal((await call('/api/checkout', { method: 'POST', body: { plan: 'month' } })).status, 401);
});

test('Google login creates the parent and a secure session cookie', async () => {
  const { cookie, body, raw } = await login();
  assert.equal(body.email, 'parent@example.com');
  assert.equal(body.premiumUntil, null);
  assert.match(raw, /HttpOnly/); assert.match(raw, /Secure/); assert.match(raw, /SameSite=Lax/); assert.match(raw, /Path=\/api/);
  const me = await (await call('/api/me', { cookie })).json();
  assert.equal(me.email, 'parent@example.com');
  const { rows } = await pool.query('select token_hash from sessions');
  assert.ok(rows.every(r => !cookie.includes(Buffer.from(r.token_hash).toString('base64url'))), 'raw token not stored');
});

test('rejects bad tokens: wrong audience, wrong issuer, expired, unverified email, forged key', async () => {
  const bad = [
    await idToken({ sub: 'x', email: 'a@b.c' }, { aud: 'someone-else' }),
    await idToken({ sub: 'x', email: 'a@b.c' }, { iss: 'https://evil.example' }),
    await idToken({ sub: 'x', email: 'a@b.c' }, { exp: Math.floor(Date.now() / 1000) - 60 }),
    await idToken({ sub: 'x', email: 'a@b.c', email_verified: false }),
    await new SignJWT({ sub: 'x', email: 'a@b.c', email_verified: true }).setProtectedHeader({ alg: 'RS256', kid: 't1' })
      .setIssuer('https://accounts.google.com').setAudience(CLIENT).setExpirationTime('1h')
      .sign((await generateKeyPair('RS256')).privateKey),
    'not-a-jwt',
  ];
  for (const credential of bad) {
    const r = await call('/api/auth/google', { method: 'POST', body: { credential } });
    assert.equal(r.status, 401, credential.slice(0, 20));
  }
});

test('state-changing calls need the app origin and JSON', async () => {
  const cred = await idToken({ sub: 'g-2', email: 'x@y.z' });
  assert.equal((await call('/api/auth/google', { method: 'POST', body: { credential: cred }, origin: 'https://evil.example' })).status, 403);
  assert.equal((await call('/api/auth/google', { method: 'POST', body: { credential: cred }, origin: null })).status, 403);
  assert.equal((await call('/api/auth/google', { method: 'POST', body: { credential: cred }, type: 'text/plain' })).status, 415);
  const { cookie } = await login('g-2', 'x@y.z');
  assert.equal((await call('/api/checkout', { method: 'POST', body: { plan: 'month' }, cookie, origin: 'https://evil.example' })).status, 403);
});

test('checkout validates the plan and the amount comes from the server', async () => {
  const { cookie } = await login('g-3', 'p3@x.y');
  for (const plan of ['week', '__proto__', 'constructor', undefined]) {
    assert.equal((await call('/api/checkout', { method: 'POST', body: { plan }, cookie })).status, 400, String(plan));
  }
  const r = await call('/api/checkout', { method: 'POST', body: { plan: 'month', amount: 1 }, cookie });
  assert.equal(r.status, 200);
  const { order } = await r.json();
  const { rows } = await pool.query('select amount, days, status from orders where id = $1', [order]);
  assert.deepEqual(rows[0], { amount: 29000, days: 30, status: 'pending' });
});

test('paying extends Premium; paying twice for one order counts once; a second order stacks', async () => {
  const { cookie } = await login('g-4', 'p4@x.y');
  const buy = async plan => (await (await call('/api/checkout', { method: 'POST', body: { plan }, cookie })).json()).order;
  const pay = id => call(`/api/pay/mock/${id}/confirm`, { method: 'POST', cookie });

  const o1 = await buy('month');
  const r = await pay(o1);
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('location'), `${ORIGIN}/?paid=1`);
  const t1 = (await (await call('/api/me', { cookie })).json()).premiumUntil;
  assert.ok(Math.abs(t1 - (Date.now() + 30 * 864e5)) < 60e3);

  await pay(o1);
  assert.equal((await (await call('/api/me', { cookie })).json()).premiumUntil, t1, 'same order not applied twice');

  await pay(await buy('year'));
  const t2 = (await (await call('/api/me', { cookie })).json()).premiumUntil;
  assert.ok(Math.abs(t2 - (t1 + 365 * 864e5)) < 1000, 'year added on top of the running month');
});

test("a parent cannot see or pay another parent's order", async () => {
  const a = await login('g-5', 'a@x.y'), b = await login('g-6', 'b@x.y');
  const { order } = await (await call('/api/checkout', { method: 'POST', body: { plan: 'month' }, cookie: a.cookie })).json();
  assert.equal((await call(`/api/pay/mock/${order}`, { cookie: b.cookie })).status, 404);
  assert.equal((await call(`/api/pay/mock/${order}/confirm`, { method: 'POST', cookie: b.cookie })).status, 404);
  assert.equal((await (await call('/api/me', { cookie: b.cookie })).json()).premiumUntil, null);
});

test('logout ends the session', async () => {
  const { cookie } = await login('g-7', 'p7@x.y');
  const r = await call('/api/auth/logout', { method: 'POST', body: {}, cookie });
  assert.equal(r.status, 200);
  assert.match(r.headers.get('set-cookie'), /Max-Age=0/);
  assert.equal((await call('/api/me', { cookie })).status, 401);
});

test('unknown paths are 404 and oversized bodies are refused', async () => {
  assert.equal((await call('/api/nope')).status, 404);
  const big = await call('/api/auth/google', { method: 'POST', body: { credential: 'x'.repeat(20000) } });
  assert.equal(big.status, 413);
});

test('progress: signed out is 401; empty until saved; rev guards against stale writes', async () => {
  assert.equal((await call('/api/progress')).status, 401);
  assert.equal((await call('/api/progress', { method: 'POST', body: { rev: 0, data: {} } })).status, 401);
  const { cookie } = await login('g-prog', 'prog@example.com');
  assert.deepEqual(await (await call('/api/progress', { cookie })).json(), { data: null, rev: 0 });
  const save = (rev, data, o = {}) => call('/api/progress', { method: 'POST', body: { rev, data }, cookie, ...o });
  let r = await save(0, { stars: { tambah: 3 } });
  assert.equal(r.status, 200); assert.deepEqual(await r.json(), { rev: 1 });
  assert.equal((await save(0, { stars: { tambah: 9 } })).status, 409, 'a second first write conflicts');
  r = await save(1, { stars: { tambah: 5 }, prof: { name: 'Jean', av: 'sora' } });
  assert.deepEqual(await r.json(), { rev: 2 });
  assert.equal((await save(1, { stars: { tambah: 1 } })).status, 409, 'stale rev conflicts');
  assert.deepEqual(await (await call('/api/progress', { cookie })).json(),
    { data: { stars: { tambah: 5 }, prof: { name: 'Jean', av: 'sora' } }, rev: 2 });
  // checks: origin, shape, size (larger than the 16 KB default, below the limit, is fine)
  assert.equal((await save(2, {}, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await save(2, [1, 2])).status, 400);
  assert.equal((await save(-1, {})).status, 400);
  assert.equal((await save(2, { pad: 'x'.repeat(300 * 1024) })).status, 413);
  r = await save(2, { pad: 'x'.repeat(60 * 1024) });
  assert.deepEqual(await r.json(), { rev: 3 });
});

test("progress: a parent sees only their own; DELETE removes it", async () => {
  const a = await login('g-pa', 'pa@example.com'), b = await login('g-pb', 'pb@example.com');
  await call('/api/progress', { method: 'POST', body: { rev: 0, data: { stars: { jam: 7 } } }, cookie: a.cookie });
  assert.deepEqual(await (await call('/api/progress', { cookie: b.cookie })).json(), { data: null, rev: 0 });
  assert.equal((await call('/api/progress', { method: 'DELETE', cookie: a.cookie, origin: 'https://evil.example' })).status, 403);
  assert.equal((await call('/api/progress', { method: 'DELETE', cookie: a.cookie })).status, 200);
  assert.deepEqual(await (await call('/api/progress', { cookie: a.cookie })).json(), { data: null, rev: 0 });
});
