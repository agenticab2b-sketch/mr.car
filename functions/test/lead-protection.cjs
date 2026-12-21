const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getTurnstileSiteKey, verifyTurnstile } = require('../lead-protection');

const configured = { TURNSTILE_SITE_KEY: '0x4AAAAAAA_site_key_for_unit_tests', TURNSTILE_SECRET_KEY: 'unit-test-secret' };
const valid = { success: true, hostname: 'www.mrcar.ee', action: 'lead' };
function verify(options = {}) {
  return verifyTurnstile({ token: 'unit-test-token', hostname: 'www.mrcar.ee', env: configured,
    http: { post: async () => ({ data: valid }) }, ...options });
}

test('valid token is checked with Siteverify and bounded network limits', async () => {
  let call;
  const result = await verify({ http: { post: async (...args) => { call = args; return { data: valid }; } } });
  assert.equal(result.status, 200);
  assert.equal(call[0], 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
  assert.deepEqual(call[1], { secret: configured.TURNSTILE_SECRET_KEY, response: 'unit-test-token' });
  assert.equal(call[2].timeout, 8000);
  assert.equal(call[2].maxContentLength, 8192);
});

test('missing, malformed and oversized tokens are rejected without an API call', async () => {
  for (const token of [undefined, null, '', '  ', 123, {}, 'x'.repeat(2049)]) {
    const result = await verify({ token, http: { post() { assert.fail('API must not be called'); } } });
    assert.equal(result.status, 403);
  }
});

test('invalid, expired, reused and malformed responses cannot authorize mail', async () => {
  for (const data of [null, {}, { success: 'true' }, { success: false },
    { success: false, 'error-codes': ['timeout-or-duplicate'] }]) {
    assert.equal((await verify({ http: { post: async () => ({ data }) } })).status, 403);
  }
});

test('a valid token for another hostname or action is rejected', async () => {
  for (const changes of [{ hostname: 'invalid.example' }, { hostname: 'mrcar.ee' }, { hostname: null },
    { action: 'login' }, { action: undefined }]) {
    assert.equal((await verify({ http: { post: async () => ({ data: { ...valid, ...changes } }) } })).status, 403);
  }
});

test('missing configuration and Cloudflare outage fail closed', async () => {
  for (const env of [{}, { TURNSTILE_SITE_KEY: configured.TURNSTILE_SITE_KEY },
    { TURNSTILE_SECRET_KEY: configured.TURNSTILE_SECRET_KEY }]) {
    assert.equal((await verify({ env })).status, 503);
  }
  const outage = await verify({ http: { post: async () => { throw new Error('timeout'); } } });
  assert.deepEqual(outage, { status: 503, code: 'turnstile-unavailable' });
});

test('official test keys cannot be used in production', async () => {
  const siteKey = '1x00000000000000000000AA';
  const secretKey = '1x0000000000000000000000000000000AA';
  assert.equal(getTurnstileSiteKey({ TURNSTILE_SITE_KEY: siteKey }), '');
  assert.equal((await verify({ env: { ...configured, TURNSTILE_SECRET_KEY: secretKey } })).status, 503);
  const env = { FUNCTIONS_EMULATOR: 'true', TURNSTILE_SITE_KEY: siteKey, TURNSTILE_SECRET_KEY: secretKey };
  assert.equal(getTurnstileSiteKey(env), siteKey);
  assert.equal((await verify({ env, http: { post: async () => ({ data: { success: true, hostname: 'example.com' } }) } })).status, 200);
  assert.equal((await verify({ env, http: { post: async () => ({ data: valid }) } })).status, 403);
  // Emulator mode with real keys still requires the correct hostname and action.
  assert.equal((await verify({ env: { ...configured, FUNCTIONS_EMULATOR: 'true' }, http: { post: async () => ({ data: { success: true, hostname: 'example.com' } }) } })).status, 403);
});
