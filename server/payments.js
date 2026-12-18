/* Payment providers, kept behind one small interface so the gateway can be chosen later
   (Midtrans, Xendit, ...) without touching accounts or subscriptions.

   A provider is { name, create(order, parent), routes? }:
   - create() starts a payment and returns { redirectUrl, ref }: the page the parent pays on,
     and the gateway's own id for it (stored in orders.provider_ref).
   - routes(ctx) handles the gateway's callbacks under /api/pay/<name>/...; once it has verified a
     payment it calls ctx.markPaid(orderId) (idempotent), or ctx.markFailed(orderId, 'failed'|'expired').

   PAYMENT_PROVIDER picks one: 'none' (default: checkout answers "not available yet") or 'mock'.
   'mock' lets any signed-in parent mark their own order paid: never enable it on the live site. */

export const PLANS = {
  // Placeholders until prices are decided. Keep in step with PLANS in index.html (that one is display only;
  // the amount charged always comes from here).
  month: { amount: 29000, days: 30 },
  year: { amount: 199000, days: 365 },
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

export function pickProvider(name, publicUrl) {
  if (!name || name === 'none') return none;
  if (name === 'mock') return mock(publicUrl);
  throw new Error(`Unknown PAYMENT_PROVIDER: ${name}`);
}
