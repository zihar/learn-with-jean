/* Payment providers, kept behind one small interface so the gateway can be chosen later
   (Midtrans, Xendit, ...) without touching accounts or subscriptions.

   A provider is { name, create(order, parent), routes? }:
   - create() starts a payment and returns { redirectUrl, ref }: the page the parent pays on,
     and the gateway's own id for it (stored in orders.provider_ref).
   - routes(ctx) handles the gateway's callbacks under /api/pay/<name>/...; once it has verified a
     payment it calls ctx.markPaid(orderId) (idempotent), or ctx.markFailed(orderId, 'failed'|'expired').

   PAYMENT_PROVIDER picks one: 'none' (default: checkout answers "not available yet"), 'midtrans', or 'mock'.
   'mock' lets any signed-in parent mark their own order paid: never enable it on the live site. */
import crypto from 'node:crypto';

export const PLANS = {
  // Placeholders until prices are decided. Keep in step with PLANS in index.html (that one is display only;
  // the amount charged always comes from here).
  // `pay` = Midtrans payment methods offered. A virtual account costs a flat ~Rp 4.000, too much for
  // the monthly price, so monthly is QRIS and e-wallets only.
  month: { amount: 29000, days: 30, name: 'Learn With Sora Premium 1 bulan',
    pay: ['other_qris', 'gopay', 'shopeepay'] },
  year: { amount: 199000, days: 365, name: 'Learn With Sora Premium 1 tahun',
    pay: ['other_qris', 'gopay', 'shopeepay', 'bca_va', 'bni_va', 'bri_va', 'permata_va', 'echannel', 'cimb_va', 'credit_card'] },
};

const none = {
  name: 'none',
  create() { throw Object.assign(new Error('payments_unavailable'), { status: 503 }); },
};

function mock(publicUrl) {
  return {
    name: 'mock',
    async create(order) {
      return { redirectUrl: `${publicUrl}/api/pay/mock/${order.id}`, ref: `mock-${order.id}` };
    },
    // GET  /api/pay/mock/:id         a fake gateway page
    // POST /api/pay/mock/:id/confirm  "pay" and go back to the app
    async routes(ctx, req, res, rest) {
      const m = /^([0-9a-f-]{36})(\/confirm)?$/.exec(rest);
      if (!m) return ctx.send(res, 404, { error: 'not_found' });
      const order = await ctx.orderFor(req, m[1]);
      if (!order) return ctx.send(res, 404, { error: 'not_found' });
      if (req.method === 'GET' && !m[2]) {
        res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
        return res.end(`<!DOCTYPE html><meta name="viewport" content="width=device-width"><title>Mock payment</title>
<body style="font:18px system-ui;max-width:420px;margin:40px auto;text-align:center">
<h1>Simulasi pembayaran</h1><p>Paket <b>${order.plan}</b> · Rp ${order.amount.toLocaleString('id-ID')}</p>
<form method="post" action="/api/pay/mock/${order.id}/confirm"><button style="font-size:20px;padding:12px 24px">Bayar (simulasi)</button></form>`);
      }
      if (req.method === 'POST' && m[2]) {
        await ctx.markPaid(order.id);
        res.writeHead(303, { location: `${publicUrl}/?paid=1` });
        return res.end();
      }
      return ctx.send(res, 405, { error: 'method_not_allowed' });
    },
  };
}

/* Midtrans Snap, redirect flow (no snap.js popup: plain redirect works best in iPad Safari).
   https://docs.midtrans.com/reference/snap-api  ·  notifications: https://docs.midtrans.com/docs/https-notification-webhooks
   Env: MIDTRANS_SERVER_KEY (sandbox keys start with SB-), MIDTRANS_PRODUCTION=true for real money,
        MIDTRANS_SIGNATURE_KEY: the dashboard's "Signature Secret Key". Since Midtrans split the keys, notices are
        signed with it, not with the server key (https://docs.midtrans.com/docs/access-keys). Accounts whose
        two keys are still the same can leave it unset; the server key is accepted too, as Midtrans advises.
   Notification URL to set in the Midtrans dashboard: <PUBLIC_URL>/api/pay/midtrans/webhook

   A notification is trusted only after (1) its signature_key matches and (2) the status API, asked by us,
   says the same order is settled for the full amount. Refunds and chargebacks are not undone automatically:
   they are logged for a person to handle in the dashboard. */
function midtrans(publicUrl, env) {
  const key = env.MIDTRANS_SERVER_KEY;
  if (!key) throw new Error('PAYMENT_PROVIDER=midtrans needs MIDTRANS_SERVER_KEY');
  const prod = env.MIDTRANS_PRODUCTION === 'true';
  if (prod === key.startsWith('SB-')) throw new Error('MIDTRANS_PRODUCTION does not match the kind of MIDTRANS_SERVER_KEY');
  const test = env.NODE_ENV === 'test';
  const snapBase = (test && env.MIDTRANS_SNAP_BASE) || (prod ? 'https://app.midtrans.com' : 'https://app.sandbox.midtrans.com');
  const apiBase = (test && env.MIDTRANS_API_BASE) || (prod ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com');
  const auth = 'Basic ' + Buffer.from(key + ':').toString('base64');
  const headers = { authorization: auth, accept: 'application/json', 'content-type': 'application/json' };
  const sigKeys = [...new Set([env.MIDTRANS_SIGNATURE_KEY, key].filter(Boolean))];
  const sha512 = s => crypto.createHash('sha512').update(s).digest('hex');
  const safeEq = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

  return {
    name: 'midtrans',
    async create(order, parent) {
      const plan = PLANS[order.plan];
      const r = await fetch(`${snapBase}/snap/v1/transactions`, {
        method: 'POST', headers, signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          transaction_details: { order_id: order.id, gross_amount: order.amount },
          item_details: [{ id: order.plan, price: order.amount, quantity: 1, name: plan.name }],
          customer_details: { first_name: (parent.name || '').slice(0, 50) || undefined, email: parent.email },
          enabled_payments: plan.pay,
          callbacks: { finish: `${publicUrl}/?paid=1` },
          expiry: { unit: 'hours', duration: 24 },
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.redirect_url) {
        console.error('midtrans create', r.status, JSON.stringify(j).slice(0, 300));
        throw Object.assign(new Error('payment_gateway_error'), { status: 502 });
      }
      return { redirectUrl: j.redirect_url, ref: j.token };
    },
    async routes(ctx, req, res, rest) {
      if (rest !== 'webhook' || req.method !== 'POST') return ctx.send(res, 404, { error: 'not_found' });
      let n;
      try { n = JSON.parse(await ctx.readBody(req)); } catch { return ctx.send(res, 400, { error: 'bad_json' }); }
      const { order_id: id, status_code: code, gross_amount: gross, signature_key: sig } = n || {};
      if (![id, code, gross, sig].every(v => typeof v === 'string') ||
          !sigKeys.some(k => safeEq(sha512(id + code + gross + k), sig.toLowerCase()))) {
        return ctx.send(res, 403, { error: 'bad_signature' });
      }
      const order = await ctx.getOrder(id);
      // Midtrans' dashboard "test notification" uses made-up order ids: acknowledge so it stops retrying.
      if (!order || order.provider !== 'midtrans') return ctx.send(res, 200, { ignored: true });

      const r = await fetch(`${apiBase}/v2/${encodeURIComponent(id)}/status`, { headers, signal: AbortSignal.timeout(15000) });
      const st = await r.json().catch(() => ({}));
      if (!r.ok || st.order_id !== id) {
        console.error('midtrans status', id, r.status, JSON.stringify(st).slice(0, 300));
        return ctx.send(res, 502, { error: 'status_unavailable' }); // non-2xx: Midtrans retries later
      }
      const ts = st.transaction_status, paid = ts === 'settlement' || (ts === 'capture' && st.fraud_status === 'accept');
      if (paid) {
        if (Math.round(parseFloat(st.gross_amount)) !== order.amount) {
          console.error('midtrans amount mismatch', id, st.gross_amount, order.amount);
          return ctx.send(res, 200, { ignored: 'amount_mismatch' });
        }
        await ctx.markPaid(id);
      } else if (ts === 'expire') await ctx.markFailed(id, 'expired');
      else if (['deny', 'cancel', 'failure'].includes(ts)) await ctx.markFailed(id, 'failed');
      else if (['refund', 'partial_refund', 'chargeback', 'partial_chargeback'].includes(ts)) {
        console.error('midtrans refund/chargeback: handle by hand', id, ts);
      }
      return ctx.send(res, 200, { ok: true });
    },
  };
}

export function pickProvider(name, publicUrl, env = process.env) {
  if (!name || name === 'none') return none;
  if (name === 'mock') return mock(publicUrl);
  if (name === 'midtrans') return midtrans(publicUrl, env);
  throw new Error(`Unknown PAYMENT_PROVIDER: ${name}`);
}
