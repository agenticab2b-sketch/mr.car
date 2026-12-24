// Ставит Hero «Гараж» на главные страницы. Запуск из корня сайта: node update-hero-garage.js
// Повторный запуск безопасен. Меняет только блок Hero, остальное на страницах не трогает.
const fs = require('fs');
const PAGES = {
    'index.html': { alt: 'Mr.Car autoteeninduse väravad Tallinnas õhtul', title: 'Mr.Car töökoja väravad avanevad ja Chevrolet Tahoe käivitub' },
    'ru/index.html': { alt: 'Ворота автосервиса Mr.Car в Таллине вечером', title: 'Ворота автосервиса Mr.Car открываются, Chevrolet Tahoe заводится' },
    'en/index.html': { alt: 'Mr.Car workshop gate in Tallinn at night', title: 'The Mr.Car workshop gate opens and a Chevrolet Tahoe starts up' },
    'fi/index.html': { alt: 'Mr.Car-autokorjaamon ovi Tallinnassa illalla', title: 'Mr.Car-korjaamon ovi avautuu ja Chevrolet Tahoe käynnistyy' }
};
const CSS = `    <style id="hero-garage-css">
        .hero__image img { animation: none; opacity: 1; object-position: 50% 50%; }
        .hero__image video { object-position: 50% 50%; }
        .hero__image picture { display: block; height: 100%; }
        .hero-sound {
            position: absolute; left: 24px; bottom: 24px; z-index: 2;
            display: inline-flex; align-items: center; gap: 12px;
            min-height: 48px; padding: 0 18px;
            font: 700 0.75rem/1 var(--font-mono, monospace); letter-spacing: 0.08em; text-transform: uppercase;
            color: #fff; background: rgba(17, 22, 37, 0.82); border: 1px solid #FFB000; border-radius: 0;
            cursor: pointer; transition: background-color 0.2s, color 0.2s;
        }
        .hero-sound[hidden] { display: none; }
        .hero-sound:hover, .hero-sound:focus-visible { background: #FFB000; color: #111625; }
        .hero-sound:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .hero-sound__bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 14px; }
        .hero-sound__bars i { width: 3px; height: 4px; background: #FFB000; }
        .hero-sound:hover i, .hero-sound:focus-visible i { background: #111625; }
        .hero-sound[data-sound="on"] i { height: 14px; transform-origin: bottom; animation: hero-bars 0.7s ease-in-out infinite alternate; }
        .hero-sound[data-sound="on"] i:nth-child(2) { animation-delay: -0.35s; }
        .hero-sound[data-sound="on"] i:nth-child(3) { animation-delay: -0.55s; }
        @keyframes hero-bars { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
        @media (max-width: 1024px) {
            .hero .hero__image { height: auto; max-height: none; aspect-ratio: 1 / 1; }
            .hero-sound { left: 16px; bottom: 16px; }
        }
        @media (min-width: 600px) and (max-width: 1024px) {
            .hero .hero__image { aspect-ratio: 4 / 3; }
            .hero__image img, .hero__image video { object-position: 50% 62%; }
        }
        @media (prefers-reduced-motion: reduce) { .hero-sound[data-sound="on"] i { animation: none; } }
    </style>
`;
const BTN = `<button type="button" class="hero-sound" id="heroSound" data-sound="off" hidden><span class="hero-sound__bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="hero-sound__text"></span></button>`;
let bad = 0;
for (const [file, m] of Object.entries(PAGES)) {
    if (!fs.existsSync(file)) { console.log('нет файла, пропуск:', file); continue; }
    let h = fs.readFileSync(file, 'utf8');
    if (h.includes('hero-garage-css')) { console.log('уже стоит:', file); continue; }
    const nl = h.includes('\r\n') ? '\r\n' : '\n';
    h = h.replace(/\r\n/g, '\n');
    const step = (name, re, to) => { if (!re.test(h)) throw new Error(name); h = h.replace(re, to); };
    try {
        step('hero-mobile', /\/pics\/hero-mobile\.webp/, x => x);
        h = h.replace(/\/pics\/hero-(mobile|desktop)\.webp/g, '/pics/hero-garage-$1.webp');
        step('img', /<img\b[^>]*hero-garage-mobile\.webp[^>]*>/, s => s.replace(/alt="[^"]*"/, `alt="${m.alt}"`).replace(/width="\d+"/, 'width="720"').replace(/height="\d+"/, 'height="720"'));
        step('video', /<video\b[^>]*id="heroVideo"[^>]*>[\s\S]*?<\/video>/,
            () => `<video id="heroVideo" muted playsinline preload="none" poster="/pics/hero-garage-mobile.webp"\n                    aria-label="${m.title}" oncanplay="this.style.opacity=1"></video>\n                ${BTN}`);
        step('script', /[ \t]*(<!--[^>]*hero video[^>]*-->\s*)?<script>\s*document\.addEventListener\("DOMContentLoaded", function \(\) \{\s*var v = document\.getElementById\("heroVideo"\);[\s\S]*?<\/script>/i,
            () => '    <script src="/scripts/hero-garage.js?v=1" defer></script>');
        step('head', /<\/head>/i, () => CSS + '</head>');
        fs.writeFileSync(file, h.replace(/\n/g, nl));
        console.log('готово:', file);
    } catch (e) { bad = 1; console.error('НЕ изменён', file, '— не нашёл блок:', e.message); }
}
process.exit(bad);
