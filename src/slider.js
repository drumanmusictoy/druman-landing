// Druman slider v1.1 — Semana 1
// Antes: setInterval(3000) con clon de diapositiva; en la práctica se observó
// ~14 s por diapositiva y transiciones a mitad de camino.
// Ahora: índice simple con módulo (sin clon), 5 s reales, pausa al pasar el
// ratón / enfocar, botones anterior/siguiente, puntos y botón de pausa.
// Respeta prefers-reduced-motion: sin autoplay en ese caso.
document.addEventListener('DOMContentLoaded', function () {
    var container = document.querySelector('.slider-container');
    if (!container) return;
    var track = container.querySelector('.slider-track');
    var slides = Array.from(track.children);
    if (slides.length < 2) return;

    var currentIndex = 0;
    var INTERVAL_MS = 5000;
    var timer = null;
    var paused = false;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var dotsWrap = container.querySelector('.slider-dots');
    var prevBtn = container.querySelector('[data-slider-prev]');
    var nextBtn = container.querySelector('[data-slider-next]');
    var pauseBtn = container.querySelector('[data-slider-pause]');

    function renderDots() {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = '';
        slides.forEach(function (_, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'slider-dot' + (i === currentIndex ? ' is-active' : '');
            b.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1) + ' de ' + slides.length);
            b.addEventListener('click', function () { goToSlide(i); restart(); });
            dotsWrap.appendChild(b);
        });
    }

    function goToSlide(index) {
        currentIndex = ((index % slides.length) + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';
        slides.forEach(function (s, i) { s.setAttribute('aria-hidden', i === currentIndex ? 'false' : 'true'); });
        renderDots();
    }

    function start() {
        if (reduceMotion || paused || timer) return;
        timer = setInterval(function () { goToSlide(currentIndex + 1); }, INTERVAL_MS);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function restart() { stop(); start(); }

    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(currentIndex - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(currentIndex + 1); restart(); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
        paused = !paused;
        pauseBtn.textContent = paused ? 'Reproducir' : 'Pausar';
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
        if (paused) stop(); else start();
    });

    container.addEventListener('mouseenter', stop);
    container.addEventListener('mouseleave', start);
    container.addEventListener('focusin', stop);
    container.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else start();
    });

    goToSlide(0);
    start();
});
