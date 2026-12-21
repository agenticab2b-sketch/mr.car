"use strict";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const ACTION = "lead";
const TEST_SITE_KEYS = new Set([
  "1x00000000000000000000AA", "2x00000000000000000000AB",
  "1x00000000000000000000BB", "2x00000000000000000000BB",
  "3x00000000000000000000FF"
]);
const TEST_SECRET_KEYS = new Set([
  "1x0000000000000000000000000000000AA",
  "2x0000000000000000000000000000000AA",
  "3x0000000000000000000000000000000AA"
]);

function getTurnstileSiteKey(env) {
  const key = String(env.TURNSTILE_SITE_KEY || "").trim();
  if (!/^[a-zA-Z0-9_-]{20,100}$/.test(key)) return "";
  if (TEST_SITE_KEYS.has(key) && env.FUNCTIONS_EMULATOR !== "true") return "";
  return key;
}

async function verifyTurnstile({ token, hostname, env, http }) {
  const siteKey = getTurnstileSiteKey(env);
  const secretKey = String(env.TURNSTILE_SECRET_KEY || "").trim();
  const emulator = env.FUNCTIONS_EMULATOR === "true";
  if (!siteKey || !secretKey || (!emulator && TEST_SECRET_KEYS.has(secretKey))) {
    return { status: 503, code: "turnstile-unavailable" };
  }
  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return { status: 403, code: "turnstile-required" };
  }

  try {
    const response = await http.post(VERIFY_URL, {
      secret: secretKey,
      response: token
    }, { timeout: 8000, maxContentLength: 8192 });
    const result = response.data;
    if (!result || result.success !== true) {
      return { status: 403, code: "turnstile-invalid" };
    }
    // Cloudflare's documented dummy keys return example.com and no action.
    // This exception is limited to the Firebase emulator with BOTH test keys.
    const dummyTest = emulator && TEST_SITE_KEYS.has(siteKey) && TEST_SECRET_KEYS.has(secretKey);
    if (dummyTest ? result.hostname !== "example.com" :
        (result.hostname !== hostname || result.action !== ACTION)) {
      return { status: 403, code: "turnstile-invalid" };
    }
    return { status: 200 };
  } catch (_) {
    // Never log Axios errors: their request config contains the secret/token.
    return { status: 503, code: "turnstile-unavailable" };
  }
}

module.exports = { getTurnstileSiteKey, verifyTurnstile };
