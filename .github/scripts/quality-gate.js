#!/usr/bin/env node

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const localeRoutes = require('../../partials/site-locales');
const IGNORE_DIRS = new Set([
  '.agent',
  '.claude',
  '.git',
  '.github',
  'functions',
  'node_modules',
  'partials',
  'project-control',
  'Seranking',
  'temp_docs',
  'tmp',
  'Test html',
  'wix',
]);

const PUBLIC_HTML = [];
const failures = [];
const LEGACY_EXCLUDED_HTML = new Set([
  // Legacy dynamic shell kept in git history but explicitly excluded from Hosting publish.
  'ru/services/service.html',
]);
const PRIORITY_SEO_LIMITS = new Map([
  ['index.html', { maxTitle: 65, maxDescription: 158 }],
  ['ru/index.html', { maxTitle: 65, maxDescription: 158 }],
  ['en/index.html', { maxTitle: 65, maxDescription: 158 }],
  ['hinnad.html', { maxTitle: 65, maxDescription: 158 }],
  ['ru/tseny.html', { maxTitle: 65, maxDescription: 158 }],
  ['en/prices.html', { maxTitle: 65, maxDescription: 158 }],
  ['services/kaigukastiremont.html', { maxTitle: 65, maxDescription: 158 }],
  ['ru/services/remont-kpp.html', { maxTitle: 65, maxDescription: 158 }],
  ['en/services/transmission-repair.html', { maxTitle: 65, maxDescription: 158 }],
  ['services/automaatkasti-remont.html', { maxTitle: 65, maxDescription: 158 }],
  ['ru/services/remont-akpp.html', { maxTitle: 65, maxDescription: 158 }],
  ['en/services/automatic-transmission-repair.html', { maxTitle: 65, maxDescription: 158 }],
  ['services/kasikasti-remont.html', { maxTitle: 65, maxDescription: 158 }],
  ['ru/services/remont-mkpp.html', { maxTitle: 65, maxDescription: 158 }],
  ['en/services/manual-transmission-repair.html', { maxTitle: 65, maxDescription: 158 }],
]);
const REQUIRED_INTERNAL_LINKS = new Map([
  ['fi/palvelut/webasto-korjaus.html', ['/fi/palvelut/webasto-oireet-ja-vikakoodit']],
  ['fi/palvelut.html', ['/fi/palvelut/webasto-oireet-ja-vikakoodit']],
  ['services/webasto-diagnostika.html', ['/services/webasto-sumptomid']],
  ['ru/services/webasto.html', ['/ru/services/webasto-simptomy']],
  ['en/services/webasto-repair.html', ['/en/services/webasto-symptoms']],
  ['teenused.html', ['/services/webasto-sumptomid']],
  ['ru/uslugi.html', ['/ru/services/webasto-simptomy']],
  ['en/services.html', ['/en/services/webasto-symptoms']],
]);

for (const page of localeRoutes.pages) {
  PRIORITY_SEO_LIMITS.set(page.files.fi, { maxTitle: 65, maxDescription: 158 });
}

const serviceMaps = {
  et: loadServiceSlugs(path.join(ROOT, 'services')),
  ru: loadServiceSlugs(path.join(ROOT, 'ru', 'services')),
  en: loadServiceSlugs(path.join(ROOT, 'en', 'services')),
  fi: loadServiceSlugs(path.join(ROOT, 'fi', 'palvelut')),
};

walk(ROOT);

for (const filePath of PUBLIC_HTML) {
  const relPath = toPosix(path.relative(ROOT, filePath));
  const content = fs.readFileSync(filePath, 'utf8');

  checkPlaceholderSocials(relPath, content);
  checkServiceFormLeadWiring(relPath, content);
  checkServiceLinks(relPath, content);
  checkInternalNofollow(relPath, content);
  checkRequiredInternalLinks(relPath, content);
  checkWebastoMainContent(relPath, content);
  checkCanonicalAndHreflang(relPath, content);
  checkSocialMeta(relPath, content);
  checkBrokenEncoding(relPath, content);
  checkPrioritySeoMeta(relPath, content);
}

checkSitemap();
checkLocaleCoverage();

if (failures.length) {
  console.error('Quality gate failed:\n');
  for (const failure of failures) {
    console.error(`- [${failure.type}] ${failure.file}: ${failure.message}`);
  }
  process.exit(1);
}

console.log(`Quality gate passed (${PUBLIC_HTML.length} HTML files checked).`);

function walk(dirPath) {
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) {
        walk(path.join(dirPath, entry.name));
      }
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    if (entry.name.endsWith('.template.html')) continue;
    if (entry.name.startsWith('_')) continue;
    if (entry.name.startsWith('temp_')) continue;

    const filePath = path.join(dirPath, entry.name);
    const relPath = toPosix(path.relative(ROOT, filePath));
    if (LEGACY_EXCLUDED_HTML.has(relPath)) continue;

    PUBLIC_HTML.push(filePath);
  }
}

function loadServiceSlugs(dirPath) {
  if (!fs.existsSync(dirPath)) return new Set();

  return new Set(
    fs.readdirSync(dirPath)
      .filter((name) => name.endsWith('.html'))
      .filter((name) => !name.endsWith('.template.html'))
      .filter((name) => !name.startsWith('_'))
      .map((name) => name.replace(/\.html$/i, ''))
  );
}

function checkPlaceholderSocials(relPath, content) {
  const placeholderPatterns = [
    /https?:\/\/(?:www\.)?facebook\.com\/(?=["'#? ]|$)/gi,
    /https?:\/\/(?:www\.)?instagram\.com\/(?=["'#? ]|$)/gi,
  ];

  for (const pattern of placeholderPatterns) {
    const matches = content.match(pattern);
    if (matches && matches.length) {
      failures.push({
        type: 'placeholder-social',
        file: relPath,
        message: `contains placeholder social URL(s): ${matches.join(', ')}`,
      });
    }
  }
}

function checkServiceFormLeadWiring(relPath, content) {
  if (!isServicePage(relPath)) return;

  const hasServiceForm = /id=["']serviceForm["']/i.test(content);
  const hasContactForm = /id=["']contactForm["']/i.test(content);
  if (!hasServiceForm && !hasContactForm) return;

  if (!/\/api\/lead/.test(content)) {
    failures.push({
      type: 'service-form',
      file: relPath,
      message: 'service page form exists but no /api/lead wiring was found',
    });
  }
}

function checkServiceLinks(relPath, content) {
  const hrefRegex = /href=["'](\/(?:(?:ru\/|en\/)?services|fi\/palvelut)\/[^"'#?]+(?:\.html)?)(?:[#?][^"']*)?["']/gi;
  let match;

  while ((match = hrefRegex.exec(content)) !== null) {
    const href = match[1];
    if (href.endsWith('.css') || href.endsWith('.js')) continue;
    const normalized = href.replace(/\.html$/i, '').replace(/\/+$/, '');
    const parts = normalized.split('/').filter(Boolean);

    if (parts.length < 2) continue;

    let lang = 'et';
    let slug = parts[1];

    if (parts[0] === 'ru' || parts[0] === 'en' || parts[0] === 'fi') {
      if (parts.length < 3) continue;
      lang = parts[0];
      slug = parts[2];
    }

    if (!serviceMaps[lang].has(slug)) {
      failures.push({
        type: 'service-link',
        file: relPath,
        message: `points to missing service page: ${href}`,
      });
    }
  }
}

function checkInternalNofollow(relPath, content) {
  const anchorRegex = /<a\b[^>]*>/gi;
  let match;

  while ((match = anchorRegex.exec(content)) !== null) {
    const tag = match[0];
    const hrefMatch = tag.match(/\shref=["']([^"']+)["']/i);
    if (!hrefMatch) continue;

    const href = hrefMatch[1].trim();
    if (!isInternalHref(href)) continue;

    const relMatch = tag.match(/\srel=["']([^"']+)["']/i);
    if (!relMatch) continue;

    const relValues = relMatch[1].toLowerCase().split(/\s+/).filter(Boolean);
    if (!relValues.includes('nofollow')) continue;

    failures.push({
      type: 'internal-nofollow',
      file: relPath,
      message: `internal link must not use nofollow: ${href}`,
    });
  }
}

function checkRequiredInternalLinks(relPath, content) {
  const requiredLinks = REQUIRED_INTERNAL_LINKS.get(relPath);
  if (!requiredLinks) return;

  for (const href of requiredLinks) {
    const pattern = new RegExp(`<a\\b[^>]*href=["']${escapeForRegex(href)}["']`, 'i');
    if (!pattern.test(content)) {
      failures.push({
        type: 'required-internal-link',
        file: relPath,
        message: `missing required internal link: ${href}`,
      });
    }
  }
}

function checkWebastoMainContent(relPath, content) {
  if (!['services/webasto-diagnostika.html', 'fi/palvelut/webasto-korjaus.html'].includes(relPath)) return;
  for (const [className, minimum] of [['wb-step', 5], ['wb-check-item', 8], ['wb-benefit', 4], ['wb-faq__item', 6]]) {
    const count = content.split(`class="${className}"`).length - 1;
    if (count < minimum) failures.push({ type: 'webasto-content', file: relPath, message: `expected at least ${minimum} ${className} items, found ${count}` });
  }
  const faq = content.indexOf('class="wb-faq"');
  const booking = content.indexOf('id="request"');
  if (faq < 0 || booking < 0 || faq > booking) {
    failures.push({ type: 'webasto-content', file: relPath, message: 'main Webasto information and FAQ must appear before the booking form' });
  }
}

function isServicePage(relPath) {
  return (
    relPath.startsWith('services/') ||
    relPath.startsWith('ru/services/') ||
    relPath.startsWith('en/services/') ||
    relPath.startsWith('fi/palvelut/')
  );
}

function checkLocaleCoverage() {
  const origin = 'https://www.mrcar.ee';
  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const page of localeRoutes.pages) {
    for (const [lang, route] of Object.entries(page.paths)) {
      if (!route) continue;
      const relFile = page.files[lang];
      const full = path.join(ROOT, relFile);
      const fail = message => failures.push({ type: 'locale-coverage', file: relFile, message });
      if (!fs.existsSync(full)) { fail(`missing ${lang} equivalent for ${page.pageId}`); continue; }
      const html = fs.readFileSync(full, 'utf8');
      if (!new RegExp(`<html\\b[^>]*lang=["']${lang}["']`, 'i').test(html)) fail(`expected html lang=${lang}`);
      if (extractCanonicalHref(html) !== origin + route) fail('canonical does not match route registry');
      const expectedRoutes = Object.values(page.paths).filter(Boolean);
      for (const className of ['lang-link', 'mobile-lang-link']) {
        const hrefs = [...html.matchAll(/<a\b[^>]*>/gi)].map(match => match[0])
          .filter(tag => extractAttr(tag, 'class').split(/\s+/).includes(className))
          .map(tag => extractAttr(tag, 'href'));
        if (hrefs.length !== expectedRoutes.length || expectedRoutes.some(path => !hrefs.includes(path))) fail(`incomplete/wrong ${className} equivalents`);
      }
      for (const [otherLang, otherRoute] of Object.entries(page.paths)) {
        const tag = new RegExp(`<link\\b(?=[^>]*hreflang=["']${otherLang}["'])[^>]*>`, 'i').exec(html)?.[0];
        if (otherRoute && (!tag || extractAttr(tag, 'href') !== origin + otherRoute)) fail(`missing/wrong reciprocal hreflang ${otherLang}`);
        if (!otherRoute && tag) fail(`hreflang points to absent ${otherLang} page`);
      }
      if (lang !== 'fi') continue;
      if (!sitemap.includes(`<loc>${origin + route}</loc>`)) fail('Finnish page absent from sitemap');
      if (extractMetaContent(html, 'property', 'og:locale') !== 'fi_FI') fail('missing Finnish OG locale');
      if (html.includes('/api/lead') && !/name=["']lang["'][^>]*value=["']fi["']/.test(html) && !/value=["']fi["'][^>]*name=["']lang["']/.test(html)) fail('Finnish lead form language missing');
      const ld = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
      let match;
      while ((match = ld.exec(html))) { try { JSON.parse(match[1]); } catch { fail('invalid Finnish JSON-LD'); } }
      if (/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) fail('Finnish page unexpectedly noindex');
    }
  }
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function isInternalHref(href) {
  return (
    href.startsWith('/') ||
    href.startsWith('https://www.mrcar.ee/') ||
    href.startsWith('https://mrcar.ee/')
  );
}

function escapeForRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isSeoTechnicalPage(relPath) {
  return relPath === '404.html' || /^google.*\.html$/i.test(relPath);
}

function isRedirectedLegacyPage(relPath) {
  return relPath === 'homepage.html';
}

function extractTitle(content) {
  const match = content.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : '';
}

function extractAttr(tag, attrName) {
  const match = tag.match(new RegExp(`\\s${attrName}=["']([^"']*)["']`, 'i'));
  return match ? match[1].replace(/\s+/g, ' ').trim() : '';
}

function extractMetaContent(content, attrName, attrValue) {
  const escapedValue = escapeForRegex(attrValue);
  const patterns = [
    new RegExp(`<meta[^>]*${attrName}=["']${escapedValue}["'][^>]*content=["']([^"']*)["'][^>]*>`, 'i'),
    new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${escapedValue}["'][^>]*>`, 'i'),
  ];

  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) return match[1].replace(/\s+/g, ' ').trim();
  }

  return '';
}

function extractMetaDescription(content) {
  return extractMetaContent(content, 'name', 'description');
}

function extractCanonicalHref(content) {
  const canonicalTagMatch = content.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  return canonicalTagMatch ? extractAttr(canonicalTagMatch[0], 'href') : '';
}

function checkPrioritySeoMeta(relPath, content) {
  const limits = PRIORITY_SEO_LIMITS.get(relPath);
  if (!limits) return;

  const title = extractTitle(content);
  const description = extractMetaDescription(content);

  if (!title) {
    failures.push({
      type: 'seo-title-missing',
      file: relPath,
      message: 'priority page is missing a title',
    });
  } else if (title.length > limits.maxTitle) {
    failures.push({
      type: 'seo-title-length',
      file: relPath,
      message: `priority page title too long (${title.length} > ${limits.maxTitle})`,
    });
  }

  if (!description) {
    failures.push({
      type: 'seo-description-missing',
      file: relPath,
      message: 'priority page is missing a meta description',
    });
  } else if (description.length > limits.maxDescription) {
    failures.push({
      type: 'seo-description-length',
      file: relPath,
      message: `priority page description too long (${description.length} > ${limits.maxDescription})`,
    });
  }
}

function checkCanonicalAndHreflang(relPath, content) {
  if (isSeoTechnicalPage(relPath)) return;

  // Improved check for canonical: match the whole tag then extract href
  const canonicalTagMatch = content.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  if (!canonicalTagMatch) {
    failures.push({
      type: 'canonical-missing',
      file: relPath,
      message: 'missing canonical link tag',
    });
  } else {
    const tag = canonicalTagMatch[0];
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (hrefMatch) {
      const canonicalHref = hrefMatch[1];
      if (canonicalHref.endsWith('.html')) {
        failures.push({
          type: 'canonical-format',
          file: relPath,
          message: `canonical href ends with .html: ${canonicalHref}`,
        });
      }
      if (canonicalHref.startsWith('https://mrcar.ee/')) {
        failures.push({
          type: 'canonical-host',
          file: relPath,
          message: `canonical href uses bare domain instead of www: ${canonicalHref}`,
        });
      }
    }
  }

  // Improved check for hreflang: find all alternate cards and check hrefs
  const alternateRegex = /<link[^>]+rel=["']alternate["'][^>]*>/gi;
  let altMatch;
  while ((altMatch = alternateRegex.exec(content)) !== null) {
    const tag = altMatch[0];
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (hrefMatch) {
      const href = hrefMatch[1];
      if (href.endsWith('.html')) {
        failures.push({
          type: 'hreflang-format',
          file: relPath,
          message: `hreflang href ends with .html: ${href}`,
        });
      }
    }
  }
}

function checkBrokenEncoding(relPath, content) {
  if (content.includes('\uFFFD')) {
    failures.push({
      type: 'encoding',
      file: relPath,
      message: 'contains Unicode replacement character (U+FFFD)',
    });
  }
}

function checkSocialMeta(relPath, content) {
  if (isSeoTechnicalPage(relPath) || isRedirectedLegacyPage(relPath)) return;

  const canonicalHref = extractCanonicalHref(content);
  const fields = [
    ['property', 'og:type'],
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:url'],
    ['property', 'og:image'],
    ['name', 'twitter:card'],
    ['name', 'twitter:title'],
    ['name', 'twitter:description'],
    ['name', 'twitter:image'],
  ];

  for (const [attrName, attrValue] of fields) {
    if (!extractMetaContent(content, attrName, attrValue)) {
      failures.push({
        type: 'social-meta-missing',
        file: relPath,
        message: `missing ${attrValue}`,
      });
    }
  }

  const ogUrl = extractMetaContent(content, 'property', 'og:url');
  if (ogUrl) {
    if (ogUrl.endsWith('.html')) {
      failures.push({
        type: 'og-url-format',
        file: relPath,
        message: `og:url ends with .html: ${ogUrl}`,
      });
    }

    if (canonicalHref && ogUrl !== canonicalHref) {
      failures.push({
        type: 'og-url-canonical',
        file: relPath,
        message: `og:url differs from canonical: ${ogUrl} !== ${canonicalHref}`,
      });
    }
  }

  checkLocalAssetExists(relPath, 'og:image', extractMetaContent(content, 'property', 'og:image'));
  checkLocalAssetExists(relPath, 'twitter:image', extractMetaContent(content, 'name', 'twitter:image'));
}

function checkLocalAssetExists(relPath, fieldName, value) {
  if (!value) return;

  let parsed;
  try {
    parsed = new URL(value);
  } catch (error) {
    return;
  }

  if (parsed.hostname !== 'www.mrcar.ee') return;

  const localPath = decodeURIComponent(parsed.pathname.replace(/^\/+/, ''));
  if (!localPath) return;

  if (!fs.existsSync(path.join(ROOT, localPath))) {
    failures.push({
      type: 'social-image-missing',
      file: relPath,
      message: `${fieldName} points to missing local asset: ${value}`,
    });
  }
}

function checkSitemap() {
  const sitemapPath = path.join(ROOT, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    failures.push({
      type: 'sitemap',
      file: 'sitemap.xml',
      message: 'sitemap.xml not found',
    });
    return;
  }
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  const locRegex = /<loc>(.+?)<\/loc>/g;
  let match;
  while ((match = locRegex.exec(sitemapContent)) !== null) {
    const loc = match[1];
    if (loc.endsWith('.html')) {
      failures.push({
        type: 'sitemap-format',
        file: 'sitemap.xml',
        message: `URL in sitemap ends with .html: ${loc}`,
      });
    }

    let parsed;
    try {
      parsed = new URL(loc);
    } catch (error) {
      failures.push({
        type: 'sitemap-url',
        file: 'sitemap.xml',
        message: `URL in sitemap is invalid: ${loc}`,
      });
      continue;
    }

    if (parsed.hostname !== 'www.mrcar.ee') {
      failures.push({
        type: 'sitemap-host',
        file: 'sitemap.xml',
        message: `URL in sitemap must use www host: ${loc}`,
      });
    }

    const forbiddenPaths = new Set([
      '/404',
      '/prices',
      '/ru/prices',
      '/privaatsus/index',
      '/ru/privaatsus/index',
    ]);

    if (
      forbiddenPaths.has(parsed.pathname) ||
      parsed.pathname.startsWith('/google') ||
      parsed.pathname.startsWith('/temp_')
    ) {
      failures.push({
        type: 'sitemap-forbidden',
        file: 'sitemap.xml',
        message: `URL in sitemap must not be published: ${loc}`,
      });
    }
  }
}
