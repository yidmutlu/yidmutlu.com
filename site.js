// Bütün sayfalarda ortak küçük davranışlar:
// 1) Tarayıcının kendi sayfa geçişi yoksa: linke tıklayınca sayfa hafifçe söner (nav.css: html.no-vt).
// 2) Telefonda ve bilgisayarda aşağı kaydırınca sağ altta "yukarı çık" butonu belirir (kullanıcı ☰ menüyü istemedi, sadece bu).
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

  var b = document.createElement('button');
  b.className = 'to-top';
  b.type = 'button';
  b.setAttribute('aria-label', 'back to the top');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span hidden>back to the top</span>';
  document.body.appendChild(b);
  var ticking = false;
  function update() { ticking = false; b.classList.toggle('show', window.scrollY > window.innerHeight * 0.9); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

  // En üst satırda (adres + sayaç + ikonlar) "leave şino a note" kapsülü: notlar sayfanın altında, buradan tek dokunuşla gidilir.
  (function () {
    var follow = document.querySelector('.has-follow .follow');
    if (!follow) return;
    var kfg = location.pathname.indexOf('/keep-fucking-going/') === 0;
    var a = document.createElement('a');
    a.className = 'sn-chip';
    a.href = document.getElementById('sino-notes') ? '#sino-notes' : (kfg ? '/keep-fucking-going/failed/' : '/how-many-times-ive-failed-so-far/') + '#sino-notes';
    a.innerHTML = '<img src="/images/cat-mark.png" alt="" width="18" height="18">leave şino a note';
    follow.parentNode.insertBefore(a, follow);
  })();

  // Şino davet satırı: notların olmadığı her sayfanın altında (imzanın üstünde) küçük bir satır, failures'daki notlara götürür.
  // Discord sürümünde (/keep-fucking-going/) kendi failed sayfasına gider. 404'te çıkmaz.
  (function () {
    if (document.getElementById('sino-notes') || document.querySelector('.nf, .notfound') || /404/.test(document.title)) return;
    var kfg = location.pathname.indexOf('/keep-fucking-going/') === 0;
    var p = document.createElement('p');
    p.className = 'sino-invite';
    p.innerHTML = '<img src="/images/cat-mark.png" alt="" width="16" height="16"><span>şino carries notes from visitors. <a href="' +
      (kfg ? '/keep-fucking-going/failed/' : '/how-many-times-ive-failed-so-far/') + '#sino-notes">leave one</a></span>';
    var foot = document.querySelector('.sitefoot');
    if (foot) foot.parentNode.insertBefore(p, foot);
    else { var m = document.querySelector('main'); if (m) m.appendChild(p); }
  })();
})();
