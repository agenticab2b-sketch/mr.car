# Finnish authoring

Finnish is a static locale, using `fi` for HTML/hreflang and `fi-FI` for formatting. Services remain in Tallinn, Estonia. There is no runtime translation or LLM API dependency.

## Content sources and workflow

- `../page-map.json`: active route/equivalence registry, including standalone page boundaries.
- `source-services.json`: frozen full Russian service-data source; static/standalone pages use the full RU/ET files listed in `source-pages.json`.
- `messages.json`: explicit source/target translation memory with message IDs and contexts. Whole semantic HTML blocks preserve emphasis and links.
- `locale.json`: shared UI, form, navigation and footer copy.
- `editorial-profile.json`: Finnish editorial rules and terminology. Inflected forms are allowed.
- `google-reviews.template.js`: Finnish labels, API-provided review language/translation attribution and escaped review text.
- `model-evaluation.json`: 30 reusable authoring samples and 12 post-publication search questions. These are evaluation inputs, not evidence that a separate model or search engine has been tested.

Local workflow:

```text
python -X utf8 scripts/localize-fi.py inventory
# Translate/review new null targets in messages.json; never copy source as a fallback.
python -X utf8 scripts/localize-fi.py render
node build.js
node .github/scripts/quality-gate.js
```

Python requires `beautifulsoup4`. The authoring files are excluded from Firebase Hosting by its existing `partials/**` rule. Final Finnish HTML and service data are kept in the source tree. Normal `node build.js` preserves standalone Finnish pages; explicitly running the authoring renderer recreates them from the catalog. Review source changes before rerendering.

Translation and review were performed by Codex in one context. No independent/native-speaker approval, paid model comparison or Voikko spellcheck is claimed. Kotus/Kielitoimiston guidance and Voikko are optional editorial aids referenced in the original implementation plan; they are not required runtime services. The task report records source discrepancies, local checks and publication limits.

## Reusable model instruction

Translate the supplied complete block into Finnish (`targetLanguage=fi`, `locale=fi-FI`) for customers of Mr.Car, an auto repair shop at Kopli 82a in Tallinn. Follow `editorial-profile.json`. Return the same structured keys, preserving IDs, HTML markup, placeholders, links, numbers, technical specifications, price scope and legal conditions. Translate only human-facing text. Do not invent claims about services, warranty, staff languages, booking confirmation or response time. Flag a source conflict for review rather than silently resolving it. Compare the edited Finnish block with the source for omissions and changed facts before saving it. A model's own score is not independent review.
