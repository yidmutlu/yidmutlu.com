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
    // keep going'de üst ikonlar yok (2026-12-17): o zaman kapsül adres satırının sonuna eklenir
    var follow = document.querySelector('.has-follow .follow');
    var row = follow ? follow.parentNode : document.querySelector('.has-follow');
    if (!row) return;
    var kfg = location.pathname.indexOf('/keep-fucking-going/') === 0;
    var a = document.createElement('a');
    a.className = 'sn-chip';
    a.href = document.getElementById('sino-notes') ? '#sino-notes' : (kfg ? '/keep-fucking-going/failed/' : '/how-many-times-ive-failed-so-far/') + '#sino-notes';
    // "şino konuşuyor" tasarımı (kullanıcı 3 seçenekten seçti, 2026-12-09): solda şino, yanında küçük krem konuşma balonu
    a.setAttribute('aria-label', 'leave şino a note');
    a.innerHTML = '<img src="/images/cat-mark.png" alt="" width="30" height="30"><span class="sn-bub">leave me a note<small>i&#39;ll carry it</small></span>';
    if (follow) row.insertBefore(a, follow); else row.appendChild(a);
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

  // Kar (kullanıcı isteği, 2026-12-08; 4. deneme, kullanıcı "sana bıraktım" dedi): about (ana sayfa) HARİÇ her sayfada.
  // 5. sürüm (kullanıcı: "herkesin bildiği kar ikonu olsun"): yuvarlak tanelerin arasında ~%28 ikonik ❄ tane, yavaşça döner.
  // Gerçek kış karı: yuvarlak, yumuşak taneler, üç derinlik katmanı (uzakta çok sayıda küçük ve yavaş, önde az sayıda
  // iri ve bulanık), hafif değişen rüzgâr; tanelerin bir kısmı ışığı yakalayıp hafifçe parlar. Tıklamaları engellemez.
  // Kapatmak için bu bloğu sil (ve html'lerde site.js?v=N'yi artır).
  (function () {
    var p = location.pathname.replace(/index\.html$/, '');
    if (p === '/' || p.indexOf('/play/') !== -1) return;   // oyunda kar yok (kullanıcı 2026-12-17)
    // Telefonu yormasın: sayfa yüklendikten (ve giriş ekranı bittikten) SONRA başlar; telefonda 1x çözünürlük,
    // saniyede 30 kare, en fazla 70 tane; her tane önceden çizilmiş tek bir resmin kopyası (çok ucuz).
    var mobile = matchMedia('(max-width: 820px), (pointer: coarse)').matches;
    var weak = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.connection && navigator.connection.saveData);
    function sprite(soft) {
      var s = document.createElement('canvas'), N = 64; s.width = s.height = N;
      var g = s.getContext('2d'), gr = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
      if (soft) { // önde, odak dışı iri tane
        gr.addColorStop(0, 'rgba(240,246,255,.75)'); gr.addColorStop(.5, 'rgba(240,246,255,.35)'); gr.addColorStop(1, 'rgba(240,246,255,0)');
      } else {    // net tane: dolu çekirdek + ince ışıltı
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.38, 'rgba(255,255,255,.95)');
        gr.addColorStop(.55, 'rgba(235,243,255,.35)'); gr.addColorStop(1, 'rgba(235,243,255,0)');
      }
      g.fillStyle = gr; g.fillRect(0, 0, N, N); return s;
    }
    function icon() {
      // herkesin bildiği ❄ ikonu: 6 kol, her kolda iki çift V dal, uçta küçük çatal; bir kez çizilir, sonra kopyalanır
      var s = document.createElement('canvas'), N = 96; s.width = s.height = N;
      var g = s.getContext('2d'); g.translate(N / 2, N / 2);
      g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 4.2;
      g.shadowColor = 'rgba(200,225,255,.9)'; g.shadowBlur = 6;
      for (var k = 0; k < 6; k++) {
        g.save(); g.rotate(k * Math.PI / 3); g.beginPath();
        g.moveTo(0, 0); g.lineTo(0, -38);
        g.moveTo(-10, -24); g.lineTo(0, -15); g.lineTo(10, -24);
        g.moveTo(-8, -35); g.lineTo(0, -27); g.lineTo(8, -35);
        g.stroke(); g.restore();
      }
      return s;
    }
    function start() {
      var c = document.createElement('canvas');
      c.setAttribute('aria-hidden', 'true');
      c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;pointer-events:none;z-index:40;opacity:0;transition:opacity 2s';
      document.body.appendChild(c);
      var x = c.getContext('2d'), W = 0, H = 0, D = mobile ? 1 : Math.min(devicePixelRatio || 1, 2), flakes = [];
      var SHARP = sprite(false), SOFT = sprite(true), ICON = icon();
      function flake(top) {
        var L = Math.random(), f;
        if (L < .42)      f = { z: .2, size: 2.5 + Math.random() * 2.5, v: 16 + Math.random() * 10, a: .45 + Math.random() * .25, img: SHARP }; // uzak
        else if (L < .66) f = { z: .6, size: 5 + Math.random() * 4,     v: 34 + Math.random() * 16, a: .75 + Math.random() * .2,  img: SHARP }; // orta
        else if (L < .94) f = { z: .7, size: (mobile ? 10 : 12) + Math.random() * (mobile ? 6 : 8), v: 30 + Math.random() * 22,
                                a: .8 + Math.random() * .2, img: ICON, rot: Math.random() * 6.28, spin: (Math.random() - .5) * .8 }; // ❄ ikon
        else              f = { z: 1,  size: 16 + Math.random() * (mobile ? 10 : 16), v: 60 + Math.random() * 25, a: .35 + Math.random() * .2, img: SOFT }; // önde, bulanık
        f.x = Math.random() * (W + 60) - 30; f.y = top ? -f.size : Math.random() * H;
        f.s = Math.random() * 6.28; f.sw = .4 + Math.random() * .9; f.amp = (6 + Math.random() * 16) * (.5 + f.z);
        f.tw = Math.random() < .15 ? 1.5 + Math.random() * 2 : 0; f.ph = Math.random() * 6.28;   // ışığı yakalayıp parlayanlar
        return f;
      }
      function size() {
        // telefonda adres çubuğu kayınca yükseklik değişir; tuvali yalnızca genişlik değişince ya da büyüyünce yeniden kur
        var w = innerWidth, h = Math.max(innerHeight, mobile ? screen.height || 0 : 0);
        if (w === W && h <= H) return;
        W = w; H = h; c.width = W * D; c.height = H * D; c.style.height = H + 'px'; x.setTransform(D, 0, 0, D, 0, 0);
        var n = Math.round(W * H / (mobile ? 5500 : 8000));
        n = Math.min(n, mobile ? (weak ? 35 : 55) : 140);
        while (flakes.length < n) flakes.push(flake(false));
        flakes.length = n;
      }
      size(); addEventListener('resize', size);
      var last = 0, step = mobile ? 1000 / 30 : 0, time = 0;
      function tick(t) {
        requestAnimationFrame(tick);
        if (t - last < step - 2) return;
        var dt = Math.min((t - last) / 1000, .1); last = t; time += dt;
        var wind = 6 + Math.sin(time * .11) * 14 + Math.sin(time * .37) * 6;   // yavaşça değişen rüzgâr
        x.clearRect(0, 0, W, H);
        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.y += f.v * dt; f.s += dt * f.sw; f.x += wind * (.3 + f.z) * dt;
          if (f.y > H + f.size) { flakes[i] = flake(true); continue; }
          if (f.x > W + 30) f.x = -30; else if (f.x < -30) f.x = W + 30;
          x.globalAlpha = f.tw ? Math.min(1, f.a + .35 * Math.max(0, Math.sin(time * f.tw + f.ph))) : f.a;
          var h2 = f.size / 2;
          var fx = f.x + Math.sin(f.s) * f.amp;
          if (f.img === ICON) {
            f.rot += f.spin * dt;
            x.setTransform(D, 0, 0, D, fx * D, f.y * D); x.rotate(f.rot);
            x.drawImage(ICON, -h2, -h2, f.size, f.size);
            x.setTransform(D, 0, 0, D, 0, 0);
          } else x.drawImage(f.img, fx - h2, f.y - h2, f.size, f.size);
        }
      }
      requestAnimationFrame(function (t) { last = t; c.style.opacity = 1; tick(t); });
    }
    function later() {
      var wait = document.documentElement.classList.contains('intro') ? 1500 : 300;
      setTimeout(function () { (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 }); }, wait);
    }
    if (document.readyState === 'complete') later(); else addEventListener('load', later);
  })();

  // telefonda alt sekme çubuğu: üstteki menünün linklerinden kurulur (stil nav.css ".tabbar")
  (function () {
    var tabs = document.querySelectorAll('.topnav .tabs a'); if (!tabs.length) return;
    var bar = document.createElement('nav'); bar.className = 'tabbar'; bar.setAttribute('aria-label', 'pages');
    var SHORT = { 'about me': 'about', 'my essays': 'essays' };
    Array.prototype.forEach.call(tabs, function (t) {
      var a = document.createElement('a'); a.href = t.getAttribute('href');
      var txt = t.textContent.trim(); a.textContent = SHORT[txt] || txt;
      if (t.classList.contains('on')) { a.className = 'on'; a.setAttribute('aria-current', 'page'); }
      bar.appendChild(a);
    });
    // bilgisayarda çubuğun sonunda "↑ top" (ayrı "back to the top" kapsülü çubuk görünürken gizlenir)
    var up = document.createElement('button'); up.type = 'button'; up.className = 'tb-top'; up.setAttribute('aria-label', 'back to the top');
    up.textContent = '↑ top';
    up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    bar.appendChild(up);
    document.body.appendChild(bar);
    var root = document.documentElement; root.classList.add('has-tabbar');
    // bilgisayarda: üstteki menü görünürken alttaki çubuk gizli; menü yukarıda kaybolunca alttan belirir (ikisi aynı anda görünmez)
    var nav = document.querySelector('.topnav');
    if (nav && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { root.classList.toggle('tb-show', !en[0].isIntersecting); }).observe(nav);
    }
  })();
})();
