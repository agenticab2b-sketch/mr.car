(function () {
  'use strict';
  const language = (document.documentElement.lang || 'et').split('-')[0];
  const serviceId = document.querySelector('meta[name="service_id"]')?.content;
  const context = { page_language: language, ...(serviceId ? { service_id: serviceId } : {}) };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(context);
  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:')) window.dataLayer.push({ event: 'contact_phone_click', ...context });
    else if (/^https?:\/\/(?:maps\.google|www\.google\.[^/]+\/maps)/.test(href)) window.dataLayer.push({ event: 'contact_map_click', ...context });
  });
})();
