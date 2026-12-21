# Turnstile protection for all website enquiry forms

## Status

release_in_progress — owner explicitly approved creation of the production widget and deployment to mrcar.ee in this conversation. CI is not requested; deployment uses the Firebase CLI from reviewed local main.

## Owner

Codex — branch `codex/turnstile-form-protection`.

## Reviewer

Review required before merge for the form flow and Firebase routing.

## Goal

Owner instruction of 21 December 2026: implement the recommended Cloudflare Turnstile protection after Zone raised the possibility of form abuse. The earlier SMTP errors do not establish the full cause of the mailbox restriction.

## Scope and behavior

- One shared client protects `contactForm` and `serviceForm` in ET, RU, EN and FI, including forms on Firebase preview channels.
- `/api/lead-config` exposes only the public `TURNSTILE_SITE_KEY`.
- The widget uses the `lead` action. Both submission endpoints require successful Siteverify validation with the exact request hostname and action before creating any SMTP transport.
- Missing/invalid/expired tokens, missing configuration, hostname/action mismatches and verification service failures block mail. Official Cloudflare test keys are rejected outside the Firebase emulator.
- A failed submission preserves form text and attachments, refreshes the challenge, and displays a localized message with the existing service phone number. Concurrent browser submissions are suppressed.
- Existing staff notifications, customer confirmations, attachment limits, honeypot and timing checks are retained. This task does not change mailbox passwords or lift Zone's restriction.

## Configuration required before a separately authorized deployment

1. In the owner's Cloudflare account create a **Managed** Turnstile widget for `mrcar.ee` and `www.mrcar.ee`. Add only the actual additional hostnames used for acceptance/preview. A preview hostname must be registered before testing it with real keys. No DNS migration is needed.
2. Set the public `TURNSTILE_SITE_KEY` in the ignored `functions/.env.mrcar-473416` (see `functions/.env.example`).
3. Store the corresponding secret as `TURNSTILE_SECRET_KEY` in Firebase Secret Manager for project `mrcar-473416`. The `lead` and `leadPreview` functions declare this secret. Do not commit the secret or put it in static HTML, browser JavaScript or the public config endpoint.
4. Review the diff. Deploy Functions (`leadConfig`, `lead`, `leadPreview`) and Hosting together only after the owner's explicit deployment instruction. Deploying only the new backend would reject old clients; deploying only the new frontend would leave the old backend unprotected.
5. After that deployment, perform an authorized live acceptance check and coordinate unblocking with Zone separately. The live mailbox is currently restricted; local tests mock SMTP and do not send mail.

## Local verification

- `npm test --prefix functions`: **18 tests passed**, plus the existing Finnish/attachment regressions. These automated tests mock SMTP and Cloudflare responses.
- `node --check scripts/lead-form-upload.js` and `node --check functions/index.js`: passed.
- `npm run quality-gate`: **121 HTML files checked**, passed locally, without triggering CI.
- Public form coverage audit: **100 HTML files** with `contactForm`/`serviceForm` include the current content-hashed client. The only other HTML edits refresh that script version in the shared partial. Ignored historical test pages are excluded from public coverage.
- `git diff --check`: passed.
- A real HTTPS call to Cloudflare Siteverify with the documented dummy token/key pair passed through `verifyTurnstile` in emulator mode (`status: 200`); no production credentials or customer data were used.
- Chrome on a loopback-only local HTTP fixture with Cloudflare's official public test widget: rendered success, rejected submission preserved text, successful simulated submission cleared the form. SMTP was never called; backend responses in this browser fixture were simulated.
- At 360 px viewport width, a narrow form renders the compact widget to avoid clipping. The normal viewport was restored and the temporary browser tabs closed.

## Activation state

The owner explicitly approved creation of the production widget and deployment. Created Managed widget `Mr.Car website enquiry forms` for `mrcar.ee` and `www.mrcar.ee` (pre-clearance disabled). Its secret was transferred directly into Google Secret Manager for project `mrcar-473416`, secret `TURNSTILE_SECRET_KEY`, enabled version 1. The secret was not printed, committed or saved to a local plaintext file. The public site key is configured in the ignored `functions/.env.mrcar-473416`. Deployment and live acceptance are in progress. Mailbox credentials and restrictions are unchanged.

## Official references

- Zone: https://www.zone.ee/help/kb/vormide-kaitsmine-veebilehel/
- Cloudflare server verification: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Cloudflare widget rendering: https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
- Official test keys: https://developers.cloudflare.com/turnstile/troubleshooting/testing/

The official dummy key pair may be used only with `FUNCTIONS_EMULATOR=true`. Cloudflare's dummy response has hostname `example.com` and no action; the narrowly scoped emulator exception never applies with production keys. Real keys must use the exact hostname and `lead` action in every environment.
