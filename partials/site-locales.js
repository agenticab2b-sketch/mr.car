'use strict';

// Author-time route registry, shared by generation, header sync and validation.
const pages = require('./page-map.json');
const languages = [
  { code: 'et', href: '/', flag: 'circle-flags:ee', title: 'Eesti keel', locale: 'et_EE' },
  { code: 'ru', href: '/ru', flag: 'circle-flags:ru', title: 'Русский', locale: 'ru_EE' },
  { code: 'en', href: '/en', flag: 'circle-flags:en', title: 'English', locale: 'en_EE' },
  { code: 'fi', href: '/fi', flag: 'circle-flags:fi', title: 'Suomi', locale: 'fi_FI' },
];

function normalizePath(value) {
  let pathname;
  try { pathname = new URL(value, 'https://www.mrcar.ee').pathname; } catch { return ''; }
  return pathname.replace(/\.html$/i, '').replace(/\/index$/i, '').replace(/\/+$/, '') || '/';
}

function pageForPath(value) {
  const pathname = normalizePath(value);
  return pages.find(page => Object.values(page.paths).some(route => route && normalizePath(route) === pathname));
}

function languageLinks(value) {
  const page = pageForPath(value);
  return languages.filter(lang => !page || page.paths[lang.code]).map(lang => ({ ...lang, href: page ? page.paths[lang.code] : lang.href }));
}

function hreflangHtml(value, origin = 'https://www.mrcar.ee') {
  const page = pageForPath(value);
  if (!page) return '';
  const tags = languages.filter(lang => page.paths[lang.code]).map(lang =>
    `<link rel="alternate" hreflang="${lang.code}" href="${origin}${page.paths[lang.code]}">`);
  if (page.paths.et) tags.push(`<link rel="alternate" hreflang="x-default" href="${origin}${page.paths.et}">`);
  return tags.join('\n  ');
}

module.exports = { pages, languages, normalizePath, pageForPath, languageLinks, hreflangHtml };
