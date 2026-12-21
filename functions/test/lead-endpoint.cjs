const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8');

function setup(options = {}) {
  const mails = [];
  const transportCalls = [];
  const apiCalls = [];
  const logs = [];
  const env = { SMTP_PASS: 'unit-test-smtp-secret', TURNSTILE_SITE_KEY: '0x4AAAAAAA_site_key_for_unit_tests', TURNSTILE_SECRET_KEY: 'unit-test-secret', ...options.env };
  const sandbox = { exports: {}, Buffer, URL, Date, process: { env },
    console: { log: (...args) => logs.push(args), error: (...args) => logs.push(args) },
    require(name) {
      if (name === 'firebase-functions/v2/https') return { onRequest: (_, handler) => handler };
      if (name === './lead-protection') return require('../lead-protection');
      if (name === 'nodemailer') return { createTransport: config => { transportCalls.push(config); return { sendMail: async mail => mails.push(mail) }; } };
      if (name === 'axios') return { post: async (...args) => {
        apiCalls.push(args);
        if (options.outage) throw new Error('timeout');
        return { data: options.verification || { success: true, hostname: 'www.mrcar.ee', action: 'lead' } };
      } };
      throw new Error('Unexpected dependency: ' + name);
    }
  };
  vm.runInNewContext(source, sandbox);
  return { api: sandbox.exports, mails, transportCalls, apiCalls, logs };
}
function request(extra = {}) {
  return { method: 'POST', headers: { host: 'www.mrcar.ee', origin: 'https://www.mrcar.ee' },
    is: type => type === 'application/json',
    body: { name: 'Test', carNumber: '123 ABC', email: 'test@example.com', message: 'Test request',
      hp: '', tsStart: Date.now() - 5000, 'cf-turnstile-response': 'unit-test-token' }, ...extra };
}
function response() {
  return { code: 200, headers: {}, status(code) { this.code = code; return this; },
    set(key, value) { this.headers[key] = value; return this; },
    json(body) { this.body = body; return this; }, send(body) { this.body = body; return this; } };
}

test('all rejected security checks stop before SMTP transport creation', async () => {
  for (const options of [{ verification: { success: false } }, { verification: { success: true, hostname: 'invalid.example', action: 'lead' } },
    { verification: { success: true, hostname: 'www.mrcar.ee', action: 'login' } }, { outage: true },
    { env: { TURNSTILE_SECRET_KEY: '' } }]) {
    const app = setup(options), res = response();
    await app.api.lead(request(), res);
    assert.ok([403, 503].includes(res.code));
    assert.equal(app.transportCalls.length, 0);
    assert.equal(app.mails.length, 0);
    assert.doesNotMatch(JSON.stringify(app.logs), /unit-test-secret|unit-test-token|unit-test-smtp-secret/);
  }
});

test('direct API call without a token sends no mail', async () => {
  const app = setup(), req = request(), res = response();
  delete req.body['cf-turnstile-response'];
  await app.api.lead(req, res);
  assert.equal(res.code, 403);
  assert.equal(app.apiCalls.length, 0);
  assert.equal(app.transportCalls.length, 0);
});

test('valid verification preserves two localized emails and attachments', async () => {
  const app = setup(), req = request(), res = response();
  req.body.attachments = [{ name: 'document.pdf', type: 'application/pdf', data: Buffer.from('%PDF-1.4\n%%EOF').toString('base64') }];
  await app.api.lead(req, res);
  assert.equal(res.code, 200);
  assert.equal(app.apiCalls.length, 1);
  assert.equal(app.mails.length, 2);
  assert.equal(app.mails[0].to, 'info@mrcar.ee');
  assert.equal(app.mails[0].attachments[0].filename, 'document.pdf');
  assert.equal(app.mails[1].to, 'test@example.com');
  assert.equal(res.body.attachmentsAccepted, 1);
});

test('preview endpoint uses exactly the same server-side protection', async () => {
  const app = setup(), req = request(), res = response();
  req.headers = { host: 'mrcar-473416--test.web.app', origin: 'https://mrcar-473416--test.web.app' };
  delete req.body['cf-turnstile-response'];
  await app.api.leadPreview(req, res);
  assert.equal(res.code, 403);
  assert.equal(app.transportCalls.length, 0);
});

test('public configuration exposes only site key with no caching', () => {
  const app = setup(), res = response();
  app.api.leadConfig(request({ method: 'GET' }), res);
  assert.equal(res.code, 200);
  assert.deepEqual(Object.keys(res.body), ['siteKey']);
  assert.equal(res.headers['Cache-Control'], 'no-store');
  assert.doesNotMatch(JSON.stringify(res.body), /unit-test-secret|unit-test-smtp-secret/);
  const wrongMethod = response(); app.api.leadConfig(request(), wrongMethod); assert.equal(wrongMethod.code, 405);
  const wrongHost = response(); app.api.leadConfig(request({ method: 'GET', headers: { host: 'invalid.example' } }), wrongHost); assert.equal(wrongHost.code, 403);
});

test('missing configuration and production test keys are unavailable', () => {
  for (const key of ['', '1x00000000000000000000AA']) {
    const app = setup({ env: { TURNSTILE_SITE_KEY: key } }), res = response();
    app.api.leadConfig(request({ method: 'GET' }), res);
    assert.equal(res.code, 503);
  }
});
