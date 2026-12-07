// Galeriyi ekran genişliğine göre 1/2/3 sütuna dağıtır (orijinal sitedeki gibi).
// Yakınlaştırma butonları sütun sayısını değiştirir.
(function () {
  var cols = document.querySelectorAll('div.flex.gap-4.items-start > div.flex-1');
  if (cols.length < 2) return;
  var wrap = cols[0].parentElement;
  var colClass = cols[0].className;

  // Orijinal sıra: dosya numarasına göre; numarasız öğeler (reklamlar) öncekinin hemen ardından
  var items = [];
  cols.forEach(function (c) {
    var last = 0;
    Array.prototype.forEach.call(c.children, function (el) {
      var m = (el.querySelector('img,video,source') || el).outerHTML.match(/keep-going\/(\d+(?:\.\d+)?)[.-]/); // "33.5-ad.webp" gibi ara numaralar da olur
      var key = m ? +m[1] : last + 0.5;
      if (m) last = key;
      items.push({ el: el, key: key });
    });
  });
  items.sort(function (a, b) { return a.key - b.key; });

  function ratio(el) {
    var m = el.tagName === 'IMG' || el.tagName === 'VIDEO' ? el : el.querySelector('img,video');
    var w = m && +m.getAttribute('width'), h = m && +m.getAttribute('height');
    return w && h ? h / w : 1;
  }

  function autoCount() {
    var w = window.innerWidth;
    return w < 640 ? 1 : w < 1024 ? 2 : 3;
  }

  var MIN = 1, MAX = 5, offset = 0, current = 0;
  var btnOut = document.querySelector('button[aria-label="Zoom out"]');
  var btnIn = document.querySelector('button[aria-label="Zoom in"]');

  function count() { return Math.max(MIN, Math.min(MAX, autoCount() + offset)); }

  function layout() {
    var n = count();
    if (btnOut) btnOut.disabled = n >= MAX;
    if (btnIn) btnIn.disabled = n <= MIN;
    if (n === current) return;
    current = n;
    var newCols = [], heights = [];
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      d.className = colClass;
      newCols.push(d);
      heights.push(0);
    }
    items.forEach(function (it) {
      var k = heights.indexOf(Math.min.apply(null, heights)); // en kısa sütuna koy
      newCols[k].appendChild(it.el);
      heights[k] += ratio(it.el) + 0.05;
    });
    wrap.replaceChildren.apply(wrap, newCols);
  }

  if (btnOut) btnOut.addEventListener('click', function () { if (count() < MAX) { offset++; layout(); } });
  if (btnIn) btnIn.addEventListener('click', function () { if (count() > MIN) { offset--; layout(); } });
  window.addEventListener('resize', layout);
  layout();
})();
