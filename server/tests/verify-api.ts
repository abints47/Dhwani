import assert from 'assert';
import crypto from 'crypto';
import http from 'http';
import { createApp } from '../index';
import { verifyRazorpaySignature } from '../routes/orders';
import { CATALOG_SEED } from '../data/catalog';

async function runTests(): Promise<void> {
  // 1. Verify catalog seed integrity
  assert.strictEqual(CATALOG_SEED.length, 34, 'Expected 34 catalog seed items');
  const legacyIds = new Set(CATALOG_SEED.map((p) => p.legacyId));
  assert.strictEqual(legacyIds.size, 34, 'Expected unique legacyId for every product');

  // 2. Verify HMAC-SHA256 Razorpay signature verification helper
  const secret = 'test_razorpay_secret_key';
  const rzpOrderId = 'order_Test12345';
  const rzpPaymentId = 'pay_Test67890';
  const validSig = crypto
    .createHmac('sha256', secret)
    .update(`${rzpOrderId}|${rzpPaymentId}`)
    .digest('hex');

  assert.strictEqual(
    verifyRazorpaySignature(rzpOrderId, rzpPaymentId, validSig, secret),
    true,
    'Valid Razorpay signature must verify'
  );
  assert.strictEqual(
    verifyRazorpaySignature(rzpOrderId, rzpPaymentId, '0'.repeat(validSig.length), secret),
    false,
    'Tampered Razorpay signature must fail'
  );
  assert.strictEqual(
    verifyRazorpaySignature(rzpOrderId, rzpPaymentId, 'short', secret),
    false,
    'Wrong-length Razorpay signature must fail'
  );

  // 3. Spin up Express app on ephemeral port for HTTP integration checks
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'unit_test_jwt_secret_value_for_local_checks';
  const app = createApp();
  const server = await new Promise<http.Server>((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  try {
    const addr = server.address();
    if (!addr || typeof addr === 'string') throw new Error('Failed to bind ephemeral port');
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    // Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(healthRes.status, 200);
    const healthJson = (await healthRes.json()) as { ok: boolean };
    assert.strictEqual(healthJson.ok, true);

    // Public pages served cleanly
    for (const page of ['/', '/pages/shop.html', '/pages/cart.html', '/pages/checkout.html', '/pages/orders.html', '/pages/login.html', '/pages/signup.html']) {
      const res = await fetch(`${baseUrl}${page}`);
      assert.strictEqual(res.status, 200, `Expected 200 for ${page}`);
    }

    // Sensitive files must NOT be served statically
    for (const secretPath of ['/.env', '/.env.example', '/package.json', '/server/index.ts']) {
      const res = await fetch(`${baseUrl}${secretPath}`);
      assert.strictEqual(res.status, 404, `Sensitive path ${secretPath} must return 404`);
    }

    // Protected routes must reject unauthenticated requests
    for (const protectedPath of ['/api/auth/me', '/api/cart', '/api/wishlist', '/api/orders']) {
      const res = await fetch(`${baseUrl}${protectedPath}`);
      assert.strictEqual(res.status, 401, `Protected route ${protectedPath} must return 401 without cookie`);
    }

    const sandboxAuthRes = await fetch(`${baseUrl}/api/orders/sandbox-authorize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: 'test', method: 'upi', upiId: 'success@dhwani' })
    });
    assert.strictEqual(sandboxAuthRes.status, 401, 'Sandbox authorize must require authentication');

    // Validation on signup rejects weak password with 400
    const badSignup = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email: 'test@example.com', password: '123' })
    });
    assert.strictEqual(badSignup.status, 400, 'Weak password signup must return 400');

    console.log('All verification checks passed!');
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
}

runTests().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
