/* Midtrans provider against a fake Midtrans (Snap + status API) on localhost.
   Run with the other tests: TEST_DATABASE_URL=postgresql://... npm test */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { generateKeyPair, exportJWK, SignJWT } from 'jose';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
if (!DB) throw new Error('Set TEST_DATABASE_URL (a throwaway database)');
const PORT = 3698, FAKE = 3697, BASE = `http://127.0.0.1:${PORT}`, ORIGIN = 'https://learn.test';
const CLIENT = 'test-client.apps.googleusercontent.com', KEY = 'SB-Mid-server-TESTKEY', SIGKEY = 'Mid-server-SIGNATURE-TEST';
let child, key, pool, fake;
const snapCalls = [];
let snapFail = false;
const status = new Map(); // order id -> status API answer

before(async () => {
  pool = new pg.Pool({ connectionString: DB });
  await pool.query('drop table if exists progress, orders, sessions, parents cascade');
  fake = http.createServer(async (req, res) => {
    let b = ''; for await (const c of req) b += c;
    const authOk = req.headers.authorization === 'Basic ' + Buffer.from(KEY + ':').toString('base64');
    res.setHeader('content-type', 'application/json');
    if (!authOk) { res.writeHead(401); return res.end('{}'); }
    if (req.method === 'POST' && req.url === '/snap/v1/transactions') {
      const j = JSON.parse(b); snapCalls.push(j);
      if (snapFail) { res.writeHead(500); return res.end('{}'); }
      res.writeHead(201); return res.end(JSON.stringify({ token: 'tok-' + j.transaction_details.order_id, redirect_url: 'https://pay.example/' + j.transaction_details.order_id }));
    }
    const m = /^\/v2\/([^/]+)\/status$/.exec(req.url);
    if (m && status.has(m[1])) { res.writeHead(200); return res.end(JSON.stringify(status.get(m[1]))); }
    res.writeHead(404); res.end(JSON.stringify({ status_code: '404' }));
  });
  await new Promise(r => fake.listen(FAKE, '127.0.0.1', r));
  const kp = await generateKeyPair('RS256'); key = kp.privateKey;
  const jwk = { ...(await exportJWK(kp.publicKey)), kid: 't1', alg: 'RS256' };
  child = spawn(process.execPath, ['index.js'], {
    cwd: new URL('..', import.meta.url).pathname,
    env: { ...process.env, NODE_ENV: 'test', TEST_JWKS: JSON.stringify({ keys: [jwk] }), DATABASE_URL: DB,
      PORT: String(PORT), PUBLIC_URL: ORIGIN, GOOGLE_CLIENT_ID: CLIENT, PAYMENT_PROVIDER: 'midtrans',
      MIDTRANS_SERVER_KEY: KEY, MIDTRANS_SIGNATURE_KEY: SIGKEY, MIDTRANS_SNAP_BASE: `http://127.0.0.1:${FAKE}`, MIDTRANS_API_BASE: `http://127.0.0.1:${FAKE}` },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stderr.on('data', () => {}); // expected error logs (bad gateway, refunds) stay quiet
  await new Promise((ok, no) => {
    child.stdout.on('data', d => { if (/learn-api on/.test(d)) ok(); });
    child.on('exit', c => no(new Error(`server exited ${c}`)));
  });
});
after(async () => { child?.kill(); fake?.close(); await pool?.end(); });

const idToken = claims => new SignJWT({ email_verified: true, ...claims }).setProtectedHeader({ alg: 'RS256', kid: 't1' })
  .setIssuer('https://accounts.google.com').setAudience(CLIENT).setIssuedAt().setExpirationTime('1h').sign(key);
const post = (path, body, cookie, origin = ORIGIN) => fetch(BASE + path, { method: 'POST', body: JSON.stringify(body),
  headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}), ...(origin ? { origin } : {}) } });
async function login(sub, email) {
  const r = await post('/api/auth/google', { credential: await idToken({ sub, email, name: 'Bunda' }) });
  return (r.headers.get('set-cookie') || '').split(';')[0];
}
const me = async cookie => (await (await fetch(BASE + '/api/me', { headers: { cookie } })).json()).premiumUntil;
const sign = (id, code, gross, k = SIGKEY) => crypto.createHash('sha512').update(id + code + gross + k).digest('hex');
// what Midtrans posts: no Origin header, and only the signature to vouch for it
const notify = (id, ts, { code = '200', gross = '29000.00', sig } = {}) => post('/api/pay/midtrans/webhook',
  { order_id: id, status_code: code, gross_amount: gross, transaction_status: ts, signature_key: sig ?? sign(id, code, gross) }, null, null);
async function buy(cookie, plan = 'month') {
  const r = await post('/api/checkout', { plan }, cookie);
  assert.equal(r.status, 200);
  return r.json();
}

test('checkout creates a Snap transaction with server prices, plan methods and the finish URL', async () => {
  const c = await login('m-1', 'm1@x.y');
  const { order, redirectUrl } = await buy(c, 'month');
  assert.equal(redirectUrl, 'https://pay.example/' + order);
  const j = snapCalls.at(-1);
  assert.deepEqual(j.transaction_details, { order_id: order, gross_amount: 29000 });
  assert.deepEqual(j.enabled_payments, ['other_qris', 'gopay', 'shopeepay']);
  assert.equal(j.callbacks.finish, `${ORIGIN}/?paid=1`);
  assert.equal(j.customer_details.email, 'm1@x.y');
  const y = await buy(c, 'year');
  assert.ok(snapCalls.at(-1).enabled_payments.includes('bca_va'), 'yearly offers virtual accounts');
  const { rows } = await pool.query('select provider, provider_ref from orders where id = $1', [y.order]);
  assert.deepEqual(rows[0], { provider: 'midtrans', provider_ref: 'tok-' + y.order });
});

test('a settled notification, confirmed by the status API, turns Premium on once', async () => {
  const c = await login('m-2', 'm2@x.y');
  const { order } = await buy(c);
  status.set(order, { order_id: order, transaction_status: 'settlement', gross_amount: '29000.00', status_code: '200' });
  assert.equal((await notify(order, 'settlement')).status, 200);
  const t = await me(c);
  assert.ok(Math.abs(t - (Date.now() + 30 * 864e5)) < 60e3);
  assert.equal((await notify(order, 'settlement')).status, 200, 'Midtrans retries are fine');
  assert.equal(await me(c), t, 'counted once');
});

test('card capture counts only when fraud_status is accept', async () => {
  const c = await login('m-3', 'm3@x.y');
  const { order } = await buy(c);
  status.set(order, { order_id: order, transaction_status: 'capture', fraud_status: 'challenge', gross_amount: '29000.00' });
  await notify(order, 'capture');
  assert.equal(await me(c), null);
  status.set(order, { order_id: order, transaction_status: 'capture', fraud_status: 'accept', gross_amount: '29000.00' });
  await notify(order, 'capture');
  assert.ok(await me(c) > Date.now());
});

test('forged or tampered notifications change nothing', async () => {
  const c = await login('m-4', 'm4@x.y');
  const { order } = await buy(c);
  status.set(order, { order_id: order, transaction_status: 'pending', gross_amount: '29000.00' });
  assert.equal((await notify(order, 'settlement', { sig: 'a'.repeat(128) })).status, 403);
  assert.equal((await notify(order, 'settlement', { sig: sign(order, '200', '29000.00', 'SB-wrong-key') })).status, 403);
  // signed with the server key (accounts whose two keys are still the same): accepted, then checked as usual
  assert.equal((await notify(order, 'settlement', { sig: sign(order, '200', '29000.00', KEY) })).status, 200);
  assert.equal((await notify(order, 'settlement', { gross: '1.00', sig: sign(order, '200', '29000.00') })).status, 403, 'amount swapped after signing');
  // a valid signature but the status API says still pending (e.g. a replayed or early message)
  assert.equal((await notify(order, 'settlement')).status, 200);
  assert.equal(await me(c), null);
});

test('settled for the wrong amount does not grant Premium', async () => {
  const c = await login('m-5', 'm5@x.y');
  const { order } = await buy(c);
  status.set(order, { order_id: order, transaction_status: 'settlement', gross_amount: '1000.00' });
  assert.equal((await notify(order, 'settlement')).status, 200);
  assert.equal(await me(c), null);
});

test('expire / deny close the order; unknown orders are acknowledged; status API down means retry', async () => {
  const c = await login('m-6', 'm6@x.y');
  const a = await buy(c), b = await buy(c), d = await buy(c);
  status.set(a.order, { order_id: a.order, transaction_status: 'expire', gross_amount: '29000.00' });
  status.set(b.order, { order_id: b.order, transaction_status: 'deny', gross_amount: '29000.00' });
  await notify(a.order, 'expire'); await notify(b.order, 'deny');
  const { rows } = await pool.query('select id, status from orders where id = any($1)', [[a.order, b.order]]);
  assert.deepEqual(Object.fromEntries(rows.map(r => [r.id, r.status])), { [a.order]: 'expired', [b.order]: 'failed' });
  const r = await notify('payment_notif_test_G123', 'settlement');
  assert.deepEqual([r.status, await r.json()], [200, { ignored: true }]);
  assert.equal((await notify(d.order, 'settlement')).status, 502, 'no status answer yet: ask Midtrans to retry');
});

test('the webhook does not need the app origin, but the mock-only routes are gone', async () => {
  const c = await login('m-7', 'm7@x.y');
  const { order } = await buy(c);
  const r = await fetch(`${BASE}/api/pay/mock/${order}/confirm`, { method: 'POST', headers: { cookie: c, origin: ORIGIN } });
  assert.equal(r.status, 404);
  assert.equal((await fetch(`${BASE}/api/pay/midtrans/webhook`)).status, 404, 'GET is not a notification');
});

test('a gateway error is reported as 502 and grants nothing', async () => {
  const c = await login('m-8', 'm8@x.y');
  snapFail = true;
  try {
    const r = await post('/api/checkout', { plan: 'month' }, c);
    assert.deepEqual([r.status, await r.json()], [502, { error: 'payment_gateway_error' }]);
  } finally { snapFail = false; }
  assert.equal(await me(c), null);
});
