# Mr.Car Website

Mr.Car is a static multilingual auto service website built with HTML, CSS, and JavaScript.

Production hosting runs through Firebase Hosting, and selected backend routes are handled by Firebase Functions.
Vercel is not part of this project's deploy path and this repo should not be linked to Vercel.

## Current site model

- ET is the default language at `/`
- RU lives under `/ru/`
- EN lives under `/en/`
- FI lives under `/fi/` (29 pages)
- service pages live under:
  - `/services/`
  - `/ru/services/`
  - `/en/services/`
  - `/fi/palvelut/`

This repository is the active source tree for the current static site. It is not a single-page app and it is not currently a Next.js app.

## Source of truth

Use these files as the working truth:

- site structure and working rules:
  - [project-control/README.md](./project-control/README.md)
  - [project-control/STRUCTURE.md](./project-control/STRUCTURE.md)
  - [project-control/DECISIONS.md](./project-control/DECISIONS.md)
- hosting and public routing:
  - [firebase.json](./firebase.json)
- backend and lead flow:
  - [functions/index.js](./functions/index.js)
- CI/deploy behavior:
  - [.github/workflows/firebase-hosting-pull-request.yml](./.github/workflows/firebase-hosting-pull-request.yml)
  - [.github/workflows/firebase-hosting-merge.yml](./.github/workflows/firebase-hosting-merge.yml)

If a document conflicts with the actual shipped site code or Firebase configuration, the code and config win until the docs are updated.

## Enquiry form protection

Enquiry form bot protection and its required configuration are documented in
[`project-control/tasks/2026-12-21-turnstile-protection.md`](./project-control/tasks/2026-12-21-turnstile-protection.md).
The public Turnstile key is configured through `functions/.env.mrcar-473416`;
the secret is kept in Firebase Secret Manager. Both mail endpoints fail closed
unless Cloudflare verifies the token, hostname and action.

## Important folders

- `/` — default ET pages
- `/ru/` — RU pages
- `/en/` — EN pages
- `/fi/` — FI pages
- `/services/`, `/ru/services/`, `/en/services/`, `/fi/palvelut/` — service pages
- `/functions/` — Firebase Functions
- `/scripts/` — utility scripts
- `/partials/` — source fragments for generation/build work, not public runtime surface
- `/project-control/` — lightweight operating docs for the team

## Script ownership

### Public runtime assets

These files are part of the live site surface and may be referenced directly by public pages:

- `style.css`
- `gallery.css`
- `gallery.js`
- `services-listing.css`
- `gallery-data.json`
- `ee/services-data.js`
- `ru/services/services-data.js`
- `en/services/services-data.js`
- `fi/palvelut/services-data.js`
- `scripts/services-filter.js`
- `scripts/lead-form-upload.js`
- `scripts/site-language.js`

### Maintained tooling

These scripts are retained intentionally and should be run only when a task explicitly calls for them:

- `.github/scripts/quality-gate.js`
- `build.js`
- `update-headers.js`
- `scripts/localize-fi.py` — explicit Finnish translation authoring; see `partials/fi/README.md`

`partials/page-map.json` is the route registry for equivalent pages, language switches and reciprocal hreflang. Finnish static pages and service data are authored with `python -X utf8 scripts/localize-fi.py render`, then `node build.js` generates service pages and synchronizes shared content. Run `node .github/scripts/quality-gate.js` locally after changes. Translation sources must be reviewed when source copy changes; a missing Finnish message fails rendering.

Do not treat every retained script as part of the everyday workflow.

### Legacy or one-off maintenance scripts

The repository root also contains many historical scripts such as:

- `fix_*`
- `update_*`
- `check_*`
- `generate_*`
- `clean_*`
- `extract_*`

These are not the default workflow and should not be run casually. Treat them as legacy maintenance tooling unless a task explicitly calls for them and the scope is reviewed first.

## Deploy path

Run CI or deploy only when the owner explicitly requests that specific action. Development and testing stay local until then.

1. Work in a feature branch.
2. Review before merge for routing, SEO-global, forms, Firebase, and deploy-related changes.
3. Merge to `main`.
4. Deploy only from reviewed `main`.
