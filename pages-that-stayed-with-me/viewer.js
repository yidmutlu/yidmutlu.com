// Bir sayfaya dokununca tam ekran açar. Oklar / kaydırma ile önceki-sonraki,
// görsele dokununca büyütür (uzun yazıyı okumak için), Esc / × ile kapanır.
(function () {
  var pages = window.pgPages || Array.prototype.slice.call(document.querySelectorAll('.pg'));   // asıl sıra (sütunlara dağıtılmadan önceki)
  var v = document.getElementById('viewer');
  if (!pages.length || !v) return;
  var stage = v.querySelector('.v-stage'), img = stage.querySelector('img'), count = v.querySelector('.v-count');
  var cur = 0, lastFocus = null;

  // sütun düzeni index.html'de, grid'in hemen altındaki küçük betikte (window.pgLayout); burada sadece boyut değişince tekrar kurulur
  var layout = window.pgLayout || function () {};
  window.addEventListener('resize', layout);
  if (window.ResizeObserver) new ResizeObserver(layout).observe(document.documentElement);

  function show(i) {
    cur = (i + pages.length) % pages.length;
    var src = pages[cur].querySelector('img');
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    stage.classList.remove('zoom');
    stage.scrollTop = 0;
    count.textContent = (cur + 1) + ' / ' + pages.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    v.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    v.querySelector('.v-close').focus();
  }
  function close() {
    v.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  pages.forEach(function (p, i) { p.addEventListener('click', function () { open(i); }); });
  v.querySelector('.v-close').addEventListener('click', close);
  v.querySelector('.v-prev').addEventListener('click', function () { show(cur - 1); });
  v.querySelector('.v-next').addEventListener('click', function () { show(cur + 1); });
  img.addEventListener('click', function (e) { e.stopPropagation(); stage.classList.toggle('zoom'); });
  stage.addEventListener('click', function (e) { if (e.target === stage) close(); });
  document.addEventListener('keydown', function (e) {
    if (v.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
  });

  // telefonda yana kaydırma (büyütülmemişken)
  var x0 = null, y0 = null;
  stage.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null || stage.classList.contains('zoom')) { x0 = null; return; }
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
