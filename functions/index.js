const { onRequest } = require("firebase-functions/v2/https");
const axios = require("axios");
const nodemailer = require("nodemailer");
const { getTurnstileSiteKey, verifyTurnstile } = require("./lead-protection");

// ─── Google Rating ────────────────────────────────────────────────────────────

exports.getGoogleRating = onRequest({
  cors: false,
  region: "europe-west4",
  maxInstances: 10,
  secrets: ["GOOGLE_MAPS_API_KEY"]
}, async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).send("Method Not Allowed");
  }

  const host = String(req.headers.host || "").toLowerCase().replace(/:\d+$/, "");
  if (!isAllowedHostname(host)) {
    return res.status(403).json({ error: "Forbidden host" });
  }

  const placeId = "ChIJdfSH80STkkYRqucRClE5ook";
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const requestedLang = String(req.query.lang || "").toLowerCase();
  const lang = ["et", "ru", "en", "fi"].includes(requestedLang) ? requestedLang : "et";

  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews&language=${lang}&key=${apiKey}`
    );

    if (response.data.status !== "OK") {
      return res.status(400).json({
        status: response.data.status,
        message: response.data.error_message || "No message"
      });
    }

    res.json({
      rating: response.data.result.rating || 5.0,
      reviewsCount: response.data.result.user_ratings_total || 0,
      reviews: response.data.result.reviews || []
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// ─── Ping ─────────────────────────────────────────────────────────────────────

exports.ping = onRequest({ 
  cors: true,
  region: "europe-west4",
  maxInstances: 10
}, (req, res) => {
  res.status(200).send("pong");
});

// ─── Robots.txt (Anti-indexing technical domains) ───────────────────────────

exports.robots = onRequest({ 
  cors: true,
  region: "europe-west4",
  maxInstances: 10 
}, (req, res) => {
  const host = req.headers.host || "";
  if (host.includes("web.app") || host.includes("firebaseapp.com")) {
    res.type("text/plain").send("User-agent: *\nDisallow: /");
  } else {
    res.type("text/plain").send("User-agent: *\nDisallow:\nSitemap: https://www.mrcar.ee/sitemap.xml");
  }
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ALLOWED_EXACT_HOSTS = new Set(["mrcar.ee", "www.mrcar.ee", "localhost", "127.0.0.1"]);
const FIREBASE_HOST_RE = /^mrcar-473416(?:--[a-z0-9-]+)?\.(web\.app|firebaseapp\.com)$/i;
const FIREBASE_PREVIEW_HOST_RE = /^mrcar-473416--[a-z0-9-]+\.(web\.app|firebaseapp\.com)$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\-\s]{5,40}$/;
const MAX_ATTACHMENTS = 3;
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const MAX_ATTACHMENTS_TOTAL_BYTES = 10 * 1024 * 1024;
const ATTACHMENT_TYPES = {
  '.jpg': { type: 'image/jpeg', claimed: new Set(['', 'image/jpeg', 'image/jpg', 'application/octet-stream']) },
  '.jpeg': { type: 'image/jpeg', claimed: new Set(['', 'image/jpeg', 'image/jpg', 'application/octet-stream']) },
  '.png': { type: 'image/png', claimed: new Set(['', 'image/png', 'application/octet-stream']) },
  '.heic': { type: 'image/heic', claimed: new Set(['', 'image/heic', 'image/heif', 'application/octet-stream']) },
  '.heif': { type: 'image/heif', claimed: new Set(['', 'image/heic', 'image/heif', 'application/octet-stream']) },
  '.pdf': { type: 'application/pdf', claimed: new Set(['', 'application/pdf', 'application/octet-stream']) }
};

function getHostnameFromUrl(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  try {
    return new URL(value).hostname.toLowerCase();
  } catch (error) {
    return "";
  }
}

function normaliseHostname(value) {
  const firstValue = Array.isArray(value) ? value[0] : value;
  return String(firstValue || "")
    .split(",", 1)[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");
}

function getRequestHostname(req) {
  // Firebase Hosting rewrites preserve the public hostname in
  // X-Forwarded-Host while the function-facing Host can be the Cloud Run
  // service hostname. Prefer the public hostname so the same origin checks
  // work on live Hosting and PR preview channels.
  return normaliseHostname(req.headers["x-forwarded-host"] || req.headers.host);
}

function isAllowedHostname(hostname) {
  const normalized = String(hostname || "").toLowerCase().replace(/:\d+$/, "");
  if (!normalized) {
    return false;
  }

  return (process.env.FUNCTIONS_EMULATOR === "true" && ["localhost", "127.0.0.1"].includes(normalized)) ||
    ALLOWED_EXACT_HOSTS.has(normalized) ||
    normalized.endsWith(".mrcar.ee") ||
    FIREBASE_HOST_RE.test(normalized);
}

function normaliseSingleLine(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/\u0000/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function normaliseMultiline(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function normalisePageUrl(value) {
  if (typeof value !== "string" || value.trim() === "") {
    return "";
  }

  try {
    const url = new URL(value);
    if (!isAllowedHostname(url.hostname)) {
      return "";
    }
    return url.toString().slice(0, 300);
  } catch (error) {
    return "";
  }
}

function isValidEmail(email) {
  return EMAIL_RE.test(email) && email.length <= 160;
}

function isValidPhone(phone) {
  return PHONE_RE.test(phone);
}

function getAttachmentExtension(fileName) {
  const match = String(fileName || '').toLowerCase().match(/\.([a-z0-9]+)$/);
  return match ? '.' + match[1] : '';
}

function hasValidAttachmentSignature(content, extension) {
  if (!Buffer.isBuffer(content) || content.length < 5) return false;

  if (extension === '.jpg' || extension === '.jpeg') {
    return content.length >= 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff;
  }

  if (extension === '.png') {
    const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    return content.length >= 8 && content.subarray(0, 8).equals(pngSignature);
  }

  if (extension === '.pdf') {
    return content.subarray(0, 5).toString('ascii') === '%PDF-';
  }

  if (extension === '.heic' || extension === '.heif') {
    if (content.length < 12 || content.subarray(4, 8).toString('ascii') !== 'ftyp') return false;
    const brand = content.subarray(8, 12).toString('ascii').toLowerCase();
    return new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1']).has(brand);
  }

  return false;
}

function normaliseAttachments(value) {
  if (value === undefined || value === null || value === '') {
    return { valid: true, files: [] };
  }

  let rawFiles = value;
  if (typeof rawFiles === 'string') {
    try {
      rawFiles = JSON.parse(rawFiles);
    } catch (error) {
      return { valid: false, files: [] };
    }
  }

  if (!Array.isArray(rawFiles) || rawFiles.length > MAX_ATTACHMENTS) {
    return { valid: false, files: [] };
  }

  const files = [];
  let totalBytes = 0;

  for (const rawFile of rawFiles) {
    if (!rawFile || typeof rawFile !== 'object' || Array.isArray(rawFile)) {
      return { valid: false, files: [] };
    }

    const rawName = normaliseSingleLine(rawFile.name, 120);
    const name = rawName.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_');
    const extension = getAttachmentExtension(name);
    const allowed = ATTACHMENT_TYPES[extension];
    const claimedType = normaliseSingleLine(rawFile.type, 80).toLowerCase();
    const data = typeof rawFile.data === 'string' ? rawFile.data.replace(/\s/g, '') : '';

    if (!name || !allowed || !allowed.claimed.has(claimedType)) {
      return { valid: false, files: [] };
    }

    const maxBase64Length = Math.ceil(MAX_ATTACHMENT_BYTES / 3) * 4 + 4;
    if (!data || data.length > maxBase64Length || !/^[A-Za-z0-9+/]*={0,2}$/.test(data)) {
      return { valid: false, files: [] };
    }

    const fileContent = Buffer.from(data, 'base64');
    if (!fileContent.length || fileContent.length > MAX_ATTACHMENT_BYTES || !hasValidAttachmentSignature(fileContent, extension)) {
      return { valid: false, files: [] };
    }

    totalBytes += fileContent.length;
    if (totalBytes > MAX_ATTACHMENTS_TOTAL_BYTES) {
      return { valid: false, files: [] };
    }

    files.push({
      name,
      type: allowed.type,
      content: fileContent
    });
  }

  return { valid: true, files };
}

// ─── Customer auto-reply email builder ───────────────────────────────────────
//
// New format (approved by client):
//
//   Tere, {name}!   ← no name → just "Tere!"
//
//   Aitäh, et kirjutasite meile. Teie päring jõudis kenasti kohale
//   ning võtame selle peagi ette.
//
//   [Details block: Autonumber / Sõnum / e-mail / Telefon]
//
//   Anname endast märku hiljemalt 24 tunni jooksul ...
//
//   Kui soovite midagi täpsustada ...
//
//   +372 5646 1210
//
//   Heade soovidega
//   Mr.Car Autoteenindus

function buildCustomerEmail(lang, name, carNumber, email, phone, message) {

  // Subjects — language-specific
  const subjects = {
    et: "Täname! Oleme teie päringu kätte saanud",
    ru: "Спасибо! Мы получили вашу заявку",
    en: "Thank you! We've received your request",
    fi: "Kiitos! Olemme vastaanottaneet pyyntösi"
  };

  // Greeting: "Tere, Name!" or just "Tere!" if no name
  const nameGreeting = name && name.trim() ? `, ${name.trim()}` : "";

  // Full localised templates — new layout
  const templates = {
    et: {
      greeting: `Tere${nameGreeting}!`,
      para1: `Aitäh, et kirjutasite meile. Teie päring jõudis kenasti kohale ning võtame selle peagi ette.`,
      labels: { car: "Autonumber", msg: "Sõnum", email: "E-mail", phone: "Telefon" },
      para2: `Anname endast märku hiljemalt 24 tunni jooksul — kas e-posti või telefoni teel, sõltuvalt sellest, millised kontaktid te vormis jagasite.`,
      callLabel: `Kui soovite midagi täpsustada või infot juurde anda, võite alati julgelt helistada:`,
      closing: `Heade soovidega`
    },
    ru: {
      greeting: `Здравствуйте${nameGreeting}!`,
      para1: `Спасибо, что написали нам. Ваша заявка успешно получена, и мы уже берём её в работу.`,
      labels: { car: "Госномер", msg: "Сообщение", email: "E-mail", phone: "Телефон" },
      para2: `Мы свяжемся с вами в течение 24 часов — по e-mail или телефону, в зависимости от того, какие контакты вы указали.`,
      callLabel: `Если хотите что-то уточнить или добавить, звоните:`,
      closing: `С уважением`
    },
    en: {
      greeting: `Hello${nameGreeting}!`,
      para1: `Thank you for reaching out. Your request has been received and we'll be taking a look at it shortly.`,
      labels: { car: "Car plate", msg: "Message", email: "E-mail", phone: "Phone" },
      para2: `We'll get back to you within 24 hours — via email or phone, depending on the contact details you provided.`,
      callLabel: `If you'd like to add anything or have questions, feel free to call:`,
      closing: `Kind regards`
    },
    fi: {
      greeting: `Hei${nameGreeting}!`,
      para1: `Kiitos yhteydenotostasi. Pyyntösi on vastaanotettu ja käsittelemme sen pian.`,
      labels: { car: "Rekisteritunnus", msg: "Viesti", email: "Sähköposti", phone: "Puhelinnumero" },
      para2: `Otamme sinuun yhteyttä sähköpostitse tai puhelimitse antamiesi yhteystietojen perusteella.`,
      callLabel: `Jos haluat täydentää tietoja tai sinulla on kysyttävää, soita meille:`,
      closing: `Ystävällisin terveisin`
    }
  };

  const t = templates[lang] || templates.et;
  const lbl = t.labels;
  const subject = subjects[lang] || subjects.et;

  // ── HTML ──────────────────────────────────────────────────────────────────
  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${escHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:40px 16px;">
    <tr>
      <td align="center">
        <!-- Card -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0"
               style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;border:1px solid #e8e8e8;box-shadow:0 4px 16px rgba(0,0,0,0.06);">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding:36px 40px 28px 40px;">
              <img src="https://mrcar-473416.web.app/homepage_pics/logo_black.PNG"
                   alt="Mr.Car Autoteenindus"
                   width="180" height="auto"
                   style="display:block;max-width:180px;height:auto;border:0;line-height:1;">
            </td>
          </tr>

          <!-- Top divider -->
          <tr>
            <td style="padding:0 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="border-top:1px solid #eeeeee;font-size:0;line-height:0;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:32px 40px 8px 40px;font-size:20px;font-weight:700;color:#111111;line-height:1.3;">
              ${escHtml(t.greeting)}
            </td>
          </tr>

          <!-- Para 1 -->
          <tr>
            <td style="padding:14px 40px 0 40px;font-size:15px;color:#444444;line-height:1.7;">
              ${escHtml(t.para1)}
            </td>
          </tr>

          <!-- Details block -->
          <tr>
            <td style="padding:24px 40px 0 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                     style="background-color:#f8f8f8;border-radius:8px;border:1px solid #efefef;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="4">
                      <tr>
                        <td style="font-size:14px;color:#888888;white-space:nowrap;padding:5px 16px 5px 0;vertical-align:top;width:110px;">${escHtml(lbl.car)}:</td>
                        <td style="font-size:14px;color:#111111;font-weight:600;padding:5px 0;vertical-align:top;">${escHtml(carNumber)}</td>
                      </tr>
                      <tr>
                        <td style="font-size:14px;color:#888888;padding:5px 16px 5px 0;vertical-align:top;">${escHtml(lbl.msg)}:</td>
                        <td style="font-size:14px;color:#111111;padding:5px 0;vertical-align:top;">${escHtml(message)}</td>
                      </tr>
                      <tr>
                        <td style="font-size:14px;color:#888888;padding:5px 16px 5px 0;vertical-align:top;">${escHtml(lbl.email)}:</td>
                        <td style="font-size:14px;color:#111111;padding:5px 0;vertical-align:top;">${escHtml(email)}</td>
                      </tr>
                      ${phone ? `<tr>
                        <td style="font-size:14px;color:#888888;padding:5px 16px 5px 0;vertical-align:top;">${escHtml(lbl.phone)}:</td>
                        <td style="font-size:14px;color:#111111;padding:5px 0;vertical-align:top;">${escHtml(phone)}</td>
                      </tr>` : ""}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Para 2 -->
          <tr>
            <td style="padding:24px 40px 0 40px;font-size:15px;color:#444444;line-height:1.7;">
              ${escHtml(t.para2)}
            </td>
          </tr>

          <!-- Call label -->
          <tr>
            <td style="padding:20px 40px 4px 40px;font-size:15px;color:#444444;line-height:1.7;">
              ${escHtml(t.callLabel)}
            </td>
          </tr>

          <!-- Phone number (prominent) -->
          <tr>
            <td style="padding:0 40px 28px 40px;font-size:22px;font-weight:700;color:#111111;letter-spacing:-0.01em;">
              +372 5646 1210
            </td>
          </tr>

          <!-- Footer signature -->
          <tr>
            <td style="padding:24px 40px 36px 40px;border-top:1px solid #eeeeee;">
              <p style="margin:0 0 2px 0;font-size:14px;color:#888888;">${escHtml(t.closing)}</p>
              <p style="margin:0;font-size:15px;font-weight:700;color:#111111;">Mr.Car Autoteenindus</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  // ── Plain-text fallback ───────────────────────────────────────────────────
  const text = [
    t.greeting,
    "",
    t.para1,
    "",
    `${lbl.car}: ${carNumber}`,
    `${lbl.msg}: ${message}`,
    `${lbl.email}: ${email}`,
    phone ? `${lbl.phone}: ${phone}` : null,
    "",
    t.para2,
    "",
    t.callLabel,
    "+372 5646 1210",
    "",
    t.closing,
    "Mr.Car Autoteenindus"
  ].filter(line => line !== null).join("\n");

  return { subject, html, text };
}

// ─── Lead function ────────────────────────────────────────────────────────────

// Only the public site key is exposed. The verification secret stays in Secret Manager.
exports.leadConfig = onRequest({
  cors: false,
  region: "us-central1",
  maxInstances: 2
}, (req, res) => {
  res.set("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).send("Method Not Allowed");
  if (!isAllowedHostname(getRequestHostname(req))) return res.status(403).json({ success: false });
  const siteKey = getTurnstileSiteKey(process.env);
  if (!siteKey) return res.status(503).json({ success: false, code: "turnstile-unavailable" });
  return res.json({ siteKey });
});

exports.lead = onRequest({
  cors: false,
  // Keep the existing production function in place. Region migration is a
  // separate rollout from the attachment feature.
  region: "us-central1",
  maxInstances: 10,
  secrets: ["SMTP_PASS", "TURNSTILE_SECRET_KEY"]
}, async (req, res) => {

  const fi = String(req.body?.lang || "").trim().toLowerCase() === "fi";
  const replyCopy = fi ? {
    format: "Virheellinen pyyntömuoto.",
    validation: "Täytä merkityt kentät.",
    error: "Pyynnön lähettäminen epäonnistui. Yritä uudelleen.",
    success: "Kiitos! Pyyntösi on lähetetty."
  } : {
    format: "Неверный формат запроса.",
    validation: "Необходимо заполнить выделенные поля",
    error: "Не удалось отправить заявку. Попробуйте ещё раз.",
    success: "Спасибо! Заявка отправлена."
  };

  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  if (!req.is("application/json")) {
    return res.status(415).json({
      success: false,
      type: "validation",
      message: replyCopy.format
    });
  }

  const host = getRequestHostname(req);
  const originHost = getHostnameFromUrl(req.headers.origin);
  const refererHost = getHostnameFromUrl(req.headers.referer);

  if (!isAllowedHostname(host) ||
      (originHost && (!isAllowedHostname(originHost) || originHost !== host)) ||
      (refererHost && (!isAllowedHostname(refererHost) || refererHost !== host))) {
    return res.status(403).json({
      success: false,
      type: "validation",
      message: "Forbidden origin."
    });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const cleanName = normaliseSingleLine(body.name, 80);
  const cleanCarNumber = normaliseSingleLine(body.carNumber, 32);
  const cleanEmail = normaliseSingleLine(body.email, 160).toLowerCase();
  const cleanPhone = normaliseSingleLine(body.phone, 40);
  const cleanMessage = normaliseMultiline(body.message, 2000);
  const rawLang = normaliseSingleLine(body.lang, 8).toLowerCase();
  const hp = normaliseSingleLine(body.hp, 200);
  const tsStart = Number.parseInt(body.tsStart, 10);
  const cleanPageUrl = normalisePageUrl(body.pageUrl);
  const attachmentResult = normaliseAttachments(body.attachments);
  const cleanAttachments = attachmentResult.files;

  // ── Anti-spam ─────────────────────────────────────────────────────────────

  if (hp) {
    console.log("Honeypot filled — silent drop");
    return res.status(200).json({ success: true });
  }

  const now = Date.now();
  if (!Number.isFinite(tsStart) || now - tsStart < 2000 || now - tsStart > 86400000) {
    console.log("Timing check failed — silent drop");
    return res.status(200).json({ success: true });
  }

  // ── Validation ────────────────────────────────────────────────────────────

  const invalidFields = [];
  if (!cleanName) {
    invalidFields.push("name");
  }
  if (cleanCarNumber.length < 2) {
    invalidFields.push("carNumber");
  }
  if (!isValidEmail(cleanEmail)) {
    invalidFields.push("email");
  }
  if (cleanMessage.length < 5) {
    invalidFields.push("message");
  }
  if (cleanPhone && !isValidPhone(cleanPhone)) {
    invalidFields.push("phone");
  }
  if (!attachmentResult.valid) {
    invalidFields.push("attachments");
  }

  if (invalidFields.length > 0) {
    return res.status(400).json({
      success: false,
      type: "validation",
      message: replyCopy.validation,
      fields: invalidFields
    });
  }

  // Authorize every accepted submission before creating an SMTP connection.
  // Origin checks, hidden fields and browser validation do not replace Siteverify.
  const verification = await verifyTurnstile({
    token: body["cf-turnstile-response"],
    hostname: host,
    env: process.env,
    http: axios
  });
  if (verification.status !== 200) {
    console.log("Lead rejected:", verification.code);
    return res.status(verification.status).json({
      success: false,
      type: "security",
      code: verification.code
    });
  }

  // ── Normalise lang ────────────────────────────────────────────────────────

  const validLangs = ["et", "ru", "en", "fi"];
  const lang = validLangs.includes(rawLang) ? rawLang : "et";

  // ── SMTP transport ────────────────────────────────────────────────────────

  const FROM = "\"Mr.Car Autoteenindus\" <info@mrcar.ee>";

  let transporter;
  try {
    transporter = nodemailer.createTransport({
      host: "smtp.zone.eu",
      port: 465,
      secure: true,
      auth: {
        user: "info@mrcar.ee",
        pass: process.env.SMTP_PASS
      }
    });
  } catch (err) {
    console.error("Transporter creation error:", err);
    return res.status(500).json({
      success: false,
      type: "server",
      message: replyCopy.error
    });
  }

  // ── Admin email — ALWAYS in Estonian ─────────────────────────────────────

  const timestamp = new Date().toLocaleString("et-EE", { timeZone: "Europe/Tallinn" });

  const adminEmailOptions = {
    from: FROM,
    to: "info@mrcar.ee",
    replyTo: cleanName ? { name: cleanName, address: cleanEmail } : cleanEmail,
    subject: `Uus päring MrCar veebilehelt — ${cleanCarNumber}`,
    text: [
      "Uus päring MrCar veebilehelt",
      "",
      `Nimi:          ${cleanName || "—"}`,
      `Autonumber:    ${cleanCarNumber}`,
      `Email:         ${cleanEmail}`,
      `Telefon:       ${cleanPhone || "—"}`,
      `Sõnum:         ${cleanMessage}`,
      `Kliendi keel:  ${lang}`,
      `Lehe URL:      ${cleanPageUrl || "—"}`,
      `Manused:       ${cleanAttachments.length ? cleanAttachments.map(file => file.name).join(", ") : "—"}`,
      `Aeg:           ${timestamp}`
    ].join("\n"),
    attachments: cleanAttachments.map(file => ({
      filename: file.name,
      content: file.content,
      contentType: file.type
    }))
  };

  // ── Customer auto-reply ───────────────────────────────────────────────────

  const { subject, html, text } = buildCustomerEmail(
    lang,
    cleanName,
    cleanCarNumber,
    cleanEmail,
    cleanPhone,
    cleanMessage
  );

  const customerEmailOptions = {
    from: FROM,
    to: cleanEmail,
    subject,
    html,
    text
  };

  // ── Send ──────────────────────────────────────────────────────────────────

  try {
    await Promise.all([
      transporter.sendMail(adminEmailOptions),
      transporter.sendMail(customerEmailOptions)
    ]);

    return res.status(200).json({
      success: true,
      message: replyCopy.success,
      attachmentsAccepted: cleanAttachments.length
    });

  } catch (error) {
    console.error("SMTP send error:", error);
    return res.status(500).json({
      success: false,
      type: "server",
      message: replyCopy.error
    });
  }
});

// ─── Preview lead function ────────────────────────────────────────────────────
// Used only by Firebase Hosting preview channels so attachment delivery can be
// tested end-to-end without changing the production lead function.
exports.leadPreview = onRequest({
  cors: false,
  region: "europe-west4",
  maxInstances: 2,
  secrets: ["SMTP_PASS", "TURNSTILE_SECRET_KEY"]
}, async (req, res) => {
  const host = getRequestHostname(req);
  const originHost = getHostnameFromUrl(req.headers.origin);
  if (!FIREBASE_PREVIEW_HOST_RE.test(host) ||
      (req.method === "POST" && originHost !== host)) {
    return res.status(403).json({ success: false, type: "validation", message: "Preview only." });
  }

  return exports.lead(req, res);
});
