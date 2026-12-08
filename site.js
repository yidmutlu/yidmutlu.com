// Bütün sayfalarda ortak küçük davranışlar:
// 1) Tarayıcının kendi sayfa geçişi yoksa: linke tıklayınca sayfa hafifçe söner (nav.css: html.no-vt).
// 2) Telefonda aşağı kaydırınca sağ altta ☰ menü butonu belirir (alttan açılan panel).
(function () {
  var html = document.documentElement;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (html.classList.contains('no-vt') && !reduced) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) return; // aynı sayfa / #bölüm
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(function () { location.href = a.href; }, 170);
    });
    addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving'); });
  }

  // Telefon menüsü: aşağı kaydırınca sağ altta ☰ belirir; dokununca alttan panel açılır
  // (sayfalar + "back to the top"). Bilgisayarda görünmez (nav.css, 760px).
  // linkler sayfanın kendi üst menüsünden alınır (Discord sürümünde de doğru linkler çıksın diye)
  var tabs = document.querySelectorAll('.topnav .tabs a');
  if (!tabs.length) return;
  var items = Array.prototype.map.call(tabs, function (t) {
    return '<a href="' + t.href + '"' + (t.classList.contains('on') ? ' class="on"' : '') + '>' + t.textContent + '</a>';
  }).join('');
  var wrap = document.createElement('div');
  wrap.className = 'mmenu';
  wrap.innerHTML = '<button class="mbtn" type="button" aria-label="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<div class="mback"></div><nav class="msheet" aria-label="menu"><div class="grab"></div>' +
    items +
    '<hr><a href="#" class="top">↑ back to the top</a></nav>';
  document.body.appendChild(wrap);
  var btn = wrap.querySelector('.mbtn');
  function close() { html.classList.remove('mopen'); }
  var ticking = false;
  function update() { ticking = false; btn.classList.toggle('show', window.scrollY > window.innerHeight * 0.6); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  btn.addEventListener('click', function () { html.classList.add('mopen'); });
  wrap.querySelector('.mback').addEventListener('click', close);
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  addEventListener('pageshow', close);
  wrap.querySelector('.top').addEventListener('click', function (e) {
    e.preventDefault(); close(); window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
})();
