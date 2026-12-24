/* Hero «Гараж»: ворота открываются, Tahoe заводится.
   0–10 с — сюжет, 10–14 с — бесшовный цикл с работающим мотором (без звука). */
(function () {
    'use strict';
    var LOOP_START = 10;
    var T = {
        et: { on: 'Käivita heliga', off: 'Vaigista' },
        ru: { on: 'Завести со звуком', off: 'Выключить звук' },
        en: { on: 'Start with sound', off: 'Mute' },
        fi: { on: 'Käynnistä äänellä', off: 'Mykistä' }
    };

    function init() {
        var v = document.getElementById('heroVideo');
        var btn = document.getElementById('heroSound');
        if (!v || !btn) return;

        var t = T[(document.documentElement.lang || 'et').slice(0, 2)] || T.et;
        var label = btn.querySelector('.hero-sound__text');
        var small = window.matchMedia('(max-width: 767px)').matches;
        var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            (navigator.connection && navigator.connection.saveData);
        var loaded = false, visible = true, started = false;

        function paint() {
            var sound = started && !v.muted;
            label.textContent = sound ? t.off : t.on;
            btn.setAttribute('data-sound', sound ? 'on' : 'off');
        }
        function load() {
            if (loaded) return;
            loaded = true;
            v.src = small ? '/video/hero-garage-mobile.mp4' : '/video/hero-garage-desktop.mp4';
            v.load();
        }
        function playMuted() {
            v.muted = true;
            var p = v.play();
            if (p) p.catch(function () { });
            paint();
        }
        function playWithSound(fallback) {
            v.muted = false;
            v.volume = 0.75;
            var p = v.play();
            paint();
            if (p) p.catch(function () { if (fallback) fallback(); });
        }

        // Сюжет закончился: звук выключаем, крутим спокойный цикл
        v.addEventListener('ended', function () {
            v.muted = true;
            v.currentTime = LOOP_START;
            var p = v.play();
            if (p) p.catch(function () { });
            paint();
        });
        v.addEventListener('volumechange', paint);

        btn.addEventListener('click', function () {
            if (started && !v.muted) { v.muted = true; return; }
            load();
            started = true;
            v.currentTime = 0;
            playWithSound(playMuted);
        });

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (e) {
                visible = e[e.length - 1].isIntersecting;
                if (!started) return;
                if (visible) { var p = v.play(); if (p) p.catch(function () { }); }
                else v.pause();
            }, { threshold: 0.1 }).observe(v);
        }

        btn.hidden = false;
        paint();
        if (calm) return; // экономия трафика или «меньше движения»: остаётся кадр с воротами

        function start() {
            load();
            started = true;
            // Со звуком пробуем один раз за визит. Если браузер запрещает — играем без звука.
            var first = true;
            try { first = !sessionStorage.getItem('heroGarage'); sessionStorage.setItem('heroGarage', '1'); } catch (e) { }
            if (first) playWithSound(playMuted); else playMuted();
        }
        if (document.readyState === 'complete') start();
        else window.addEventListener('load', start);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
