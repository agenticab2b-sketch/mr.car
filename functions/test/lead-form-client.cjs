const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../../scripts/lead-form-upload.js'), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

async function browser(options = {}) {
  class Element {
    constructor() { this.children = []; this.textContent = ''; this.style = {}; this.classList = { remove() {}, toggle() {} }; }
    appendChild(child) { this.children.push(child); }
    insertBefore(child) { this.children.push(child); }
    setAttribute() {}
  }
  const lang = options.lang || 'ru';
  const button = new Element(); Object.assign(button, { tagName: 'BUTTON', innerHTML: 'Send', parentNode: new Element() });
  const fields = Object.fromEntries(Object.entries({ name: 'Test', carNumber: '123 ABC', email: 'test@example.com',
    message: 'Keep my request', lang, tsStart: Date.now() - 5000 }).map(([name, value]) => [name, Object.assign(new Element(), { value, name })]));
  const attachment = { name: 'document.pdf', size: 12, type: 'application/pdf' };
  const input = { files: options.attachment ? [attachment] : [] };
  const fileList = new Element();
  const form = {
    dataset: {}, resets: 0, events: {}, clientWidth: options.width || 600,
    querySelector(selector) {
      if (selector === 'input[data-lead-attachments]') return input;
      if (selector === '[data-lead-attachment-list]') return fileList;
      if (selector.includes('button[type="submit"]')) return button;
      const name = selector.match(/\[name="([^"]+)"\]/)?.[1];
      return name ? fields[name] || null : null;
    },
    querySelectorAll: () => [fields.name, fields.carNumber, fields.email, fields.message],
    addEventListener(event, callback) { this.events[event] = callback; },
    checkValidity: () => true,
    reset() { this.resets++; fields.message.value = ''; input.files = []; }
  };
  const calls = [], notices = [], widgets = [];
  let resets = 0;
  const window = { setTimeout, clearTimeout, location: { hostname: 'www.mrcar.ee', href: 'https://www.mrcar.ee/ru/kontakt' },
    showSnackbar: text => notices.push(text),
    turnstile: { render(slot, config) { widgets.push(config); return 'widget'; }, reset() { resets++; } } };
  const document = { readyState: 'complete', documentElement: { lang },
    createElement: () => new Element(), getElementById: () => null, querySelector: () => null,
    querySelectorAll: () => [form] };
  const fetch = async (url, init) => {
    calls.push({ url, init });
    if (url === '/api/lead-config') return { ok: !options.configFailure, json: async () => ({ siteKey: '0x4AAAAAAA_site_key_for_unit_tests' }) };
    if (options.submit) return options.submit();
    return { ok: true, json: async () => ({ success: true, attachmentsAccepted: input.files.length }) };
  };
  class FormData { entries() { return Object.entries(fields).map(([name, field]) => [name, String(field.value)]); } }
  class FileReader { readAsDataURL() { this.result = 'data:application/pdf;base64,JVBERi0xLjQ='; this.onload(); } }
  vm.runInNewContext(source, { window, document, fetch, FormData, FileReader, AbortController, console });
  await tick();
  return { calls, widgets, fields, input, notices, form, button, window, attachment,
    resets: () => resets,
    submit: () => form.events.submit({ preventDefault() {}, stopImmediatePropagation() {} }) };
}

test('all four locales render the widget and attach its token to a successful submission', async () => {
  for (const lang of ['et', 'ru', 'en', 'fi']) {
    const app = await browser({ lang });
    assert.equal(app.widgets[0].action, 'lead');
    assert.equal(app.widgets[0].language, lang);
    app.widgets[0].callback('fresh-token');
    await app.submit();
    const posts = app.calls.filter(call => call.url === '/api/lead');
    assert.equal(posts.length, 1);
    assert.equal(JSON.parse(posts[0].init.body)['cf-turnstile-response'], 'fresh-token');
    assert.equal(app.form.resets, 1);
    assert.equal(app.resets(), 1);
    assert.equal(app.button.disabled, false);
  }
});

test('missing, expired and failed challenges never submit the form', async () => {
  const app = await browser();
  await app.submit();
  app.widgets[0].callback('expired-token'); app.widgets[0]['expired-callback']();
  await app.submit();
  app.widgets[0].callback('failed-token'); app.widgets[0]['error-callback']();
  await app.submit();
  assert.equal(app.calls.filter(call => call.url === '/api/lead').length, 0);
  assert.equal(app.fields.message.value, 'Keep my request');
});

test('narrow mobile forms use the compact widget to avoid clipping', async () => {
  const narrow = await browser({ width: 260 });
  assert.equal(narrow.widgets[0].size, 'compact');
  const wide = await browser({ width: 600 });
  assert.equal(wide.widgets[0].size, 'flexible');
});

test('configuration failure blocks submission and preserves form data', async () => {
  const app = await browser({ configFailure: true });
  await app.submit();
  assert.equal(app.widgets.length, 0);
  assert.equal(app.calls.filter(call => call.url === '/api/lead').length, 0);
  assert.equal(app.fields.message.value, 'Keep my request');
  assert.match(app.notices.at(-1), /Не удалось загрузить проверку/);
  assert.equal(app.button.disabled, false);
});

test('server security error preserves text and attachments and requires a fresh token', async () => {
  const app = await browser({ attachment: true, submit: async () => ({ ok: false, json: async () => ({ success: false, type: 'security', code: 'turnstile-invalid' }) }) });
  app.widgets[0].callback('used-token');
  await app.submit();
  assert.match(app.notices.at(-1), /Пройдите проверку безопасности/);
  assert.equal(app.form.resets, 0);
  assert.equal(app.fields.message.value, 'Keep my request');
  assert.equal(app.input.files[0], app.attachment);
  assert.equal(app.resets(), 1);
  await app.submit();
  assert.equal(app.calls.filter(call => call.url === '/api/lead').length, 1);
});

test('only one POST is made for concurrent submit events', async () => {
  let release;
  const app = await browser({ submit: () => new Promise(resolve => { release = resolve; }) });
  app.widgets[0].callback('one-token');
  const first = app.submit();
  await tick();
  await app.submit();
  assert.equal(app.calls.filter(call => call.url === '/api/lead').length, 1);
  release({ ok: true, json: async () => ({ success: true }) });
  await first;
  assert.equal(app.button.disabled, false);
});
