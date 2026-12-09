/*
  Şino'nun taşıdığı notlar. Herkese açık, isimsiz.
  Kurallar Supabase'de (tools/supabase-notlar.sql): türkçe küfür, link, 2-200 karakter dışı ve hız sınırı aşan notlar REDDEDİLİR.
  Notlar her zaman textContent ile basılır (html olarak değil).
  Yiğit bir notu kaldırmak isterse: Supabase > Table Editor > notes > hidden = true ya da sil.

  Üç parça:
  1) #sino-notes bölümü (keep going'in en altı + failures): yazma kutusu + not listesi.
  2) keep going galerisi (columns.js'in window.kgGallery'si varsa): notlar görsellerin ARASINA krem mektup kartları olarak girer,
     arada "your turn" kartları var. Kimsenin en alta inmesine gerek kalmasın diye (kullanıcı isteği).
  3) Yerinde açılan yazma penceresi (sadece galerili sayfada): "your turn" kartı ve üstteki "leave şino a note" kapsülü açar.
*/
(function () {
  var URL_ = 'https://woimoagfimtsfguiqtyp.supabase.co/rest/v1';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvaW1vYWdmaW10c2ZndWlxdHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2Nzg4MjgsImV4cCI6MjExMjI1NDgyOH0.Nc0BhOh-bMpAJ0qLhe7Bbhcjrw43CfxqdTW5w9efUhM';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };
  var box = document.getElementById('sino-notes');
  var gallery = window.kgGallery;
  if (!box && !gallery) return;

  // ---------- ortak ----------
  function ago(iso) {
    var m = Math.max(0, (Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return Math.floor(m) + 'm ago';
    var h = m / 60; if (h < 24) return Math.floor(h) + 'h ago';
    var d = Math.floor(h / 24); if (d < 30) return d === 1 ? '1 day ago' : d + ' days ago';
    var mo = Math.floor(d / 30); return mo < 12 ? (mo === 1 ? '1 month ago' : mo + ' months ago') : Math.floor(mo / 12) + 'y ago';
  }
  // her nota temaya uygun bir takma ad: yazısından türetilir, hep aynı kalır (kimlik bilgisi değil)
  var ADJ = ['stubborn', 'sleepy', 'quiet', 'brave', 'tired', 'hopeful', 'restless', 'gentle', 'curious', 'patient', 'soft-spoken',
    'half-awake', 'unbothered', 'slow but steady', 'still-trying', 'rainy-day', 'midnight', 'second-chance', 'late-blooming', 'clumsy'];
  var NOUN = ['sunflower', 'climber', 'night owl', 'wanderer', 'beginner', 'dreamer', 'indoor cat', 'paper plane', 'lighthouse',
    'early riser', 'tea drinker', 'bookworm', 'runner', 'stargazer', 'small step', 'comeback kid', 'kite', 'snail', 'astronaut', 'pigeon'];
  function nick(t) {
    var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
    h = h >>> 0;
    var a = ADJ[h % ADJ.length], n = NOUN[Math.floor(h / ADJ.length) % NOUN.length];
    return (/^[aeiou]/.test(a) ? 'an ' : 'a ') + a + ' ' + n;
  }
  // takma adın numarası (0-399): oyunun skor tablosu aynı listelerle aynı adı üretir (play/index.html, listeler orada da var)
  function nid(t) {
    var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
    h = h >>> 0; return (h % ADJ.length) * NOUN.length + Math.floor(h / ADJ.length) % NOUN.length;
  }
  // notlar her zaman küçük harf görünür (kullanıcı isteği: 'Meow' → 'meow'); türkçe İ ve I düzgün çevrilir
  function low(t) { t = String(t); var tr = /[çğıöşüÇĞÖŞÜİ]/.test(t); return t.replace(/İ/g, 'i').replace(/I/g, tr ? 'ı' : 'i').toLowerCase(); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function byLine(n) {
    var by = el('div', 'sn-by' + (n.from ? ' pinned' : ''));
    var i = el('img'); i.src = '/images/cat-mark.png'; i.alt = ''; i.width = 14; i.height = 14;
    if (n.from === 'yiğit') { // yiğit'in notlarında şino yerine onun küçük fotoğrafı
      i.src = '/images/yigit-icon-48.png'; i.width = i.height = 18;
      i.style.cssText = 'border-radius:50%;object-fit:cover;width:18px;height:18px';
    }
    if (n.from) { by.appendChild(i); by.appendChild(el('b', null, 'from ' + n.from)); by.appendChild(document.createTextNode(' · pinned')); return by; }
    // ziyaretçi: başta takma adındaki ismin baş harfi ("a stubborn kite" → k). şino'nun kafası sadece "delivered by şino"nun yanında,
    // böylece şino'nun kendi notuyla karışmaz (kullanıcı isteği 2026-12-09)
    var name = nick(n.body), ini = el('span', 'sn-ini', name.split(' ').pop().charAt(0));
    ini.setAttribute('aria-hidden', 'true');
    by.appendChild(ini);
    by.appendChild(el('b', null, 'from ' + name));
    by.appendChild(document.createTextNode('·'));
    var d = el('span', 'sn-dl', 'delivered by'); i.width = i.height = 13; d.appendChild(i); d.appendChild(document.createTextNode('şino'));
    by.appendChild(d);
    by.appendChild(document.createTextNode(' · ' + ago(n.created_at)));
    return by;
  }
  var CAP = '<svg class="sn-cap" viewBox="0 0 60 36"><path d="M9 25C9 10 20 3 31 3c12 0 21 8 21 21z" fill="#2c3b57"/><path d="M14 14c4-6 10-9 17-9" stroke="#3d5075" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 25.5Q30 19 58 27q-1.5 6-27 4.5Q8 31 3 25.5z" fill="#1c2638"/><rect x="24.5" y="10" width="13" height="9.5" rx="1.6" fill="#f1ede4"/><path d="M24.8 10.6l6.2 4.8 6.2-4.8" stroke="#2c3b57" stroke-width="1.3" fill="none" stroke-linejoin="round"/></svg>';
  function avatar() { var a = el('div', 'sn-av'); a.setAttribute('aria-hidden', 'true'); a.innerHTML = '<img src="/images/cat-splash.webp" alt="" width="72" height="67">' + CAP; return a; }

  var SAY = {
    not_kufur: "şino won't carry that one. try kinder words.",
    not_link: "şino doesn't carry links. just words.",
    not_uzunluk: 'a little longer, please. (2-200 characters)',
    not_hiz: 'şino is out delivering. try again in a minute.'
  };
  // not gönder: başarılıysa null, değilse kullanıcıya gösterilecek cümle
  function send(t) {
    if (t.length < 2) return Promise.resolve(SAY.not_uzunluk);
    return fetch(URL_ + '/notes', { method: 'POST', headers: Object.assign({ Prefer: 'return=minimal' }, H), body: JSON.stringify({ body: t }) })
      .then(function (r) {
        if (r.ok) return null;
        return r.json().then(function (j) { return SAY[j && j.message] || 'şino tripped. try again in a moment.'; },
                            function () { return 'şino tripped. try again in a moment.'; });
      }, function () { return 'şino tripped. try again in a moment.'; });
  }
  function wire(form, msg, onDone) {
    var ta = form.querySelector('textarea'), btn = form.querySelector('button');
    function say(t, cls) { msg.textContent = t; msg.className = 'sn-msg' + (cls ? ' ' + cls : ''); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = low(ta.value).replace(/\s+/g, ' ').trim();
      btn.disabled = true; say('şino is reading it…');
      send(t).then(function (err) {
        btn.disabled = false;
        if (err) { say(err, 'no'); return; }
        say('got it. şino is on the way. 🐾', 'ok');
        ta.value = ''; ta.blur();
        var n = { body: t, created_at: new Date().toISOString(), fresh: true };
        try { localStorage.setItem('sn-nid', nid(t)); } catch (x) {}   // oyunun skor tablosunda aynı takma ad
        notes.unshift(n);
        added(n);
        if (onDone) onDone();
      });
    });
  }

  // Sabit notlar: ziyaretçi notu DEĞİL, açıkça yiğit'ten ve şino'dan (sahte ziyaretçi notu uydurulmaz).
  // Gerçek notların arkasında durur, sayfalar boş kalmasın diye. Discord sürümünde isim yerine "the one who collected these".
  var KFG = location.pathname.indexOf('/keep-fucking-going/') === 0;
  // yiğit'in notları (kullanıcı 2026-12-09, "2am" ve "still trying" notlarının yerine): her alanda TEK yiğit notu,
  // ikisi aynı anda görünmez. galeride (kaydırırken) YIGIT_G, alttaki not bölümünde (keep going en altı + failures) YIGIT_B.
  var FROM_Y = KFG ? 'the one who collected these' : 'yiğit';
  var SINO = { body: 'i sleep sixteen hours a day and still get things done. you will be fine.', from: 'şino' };
  var YIGIT_G = { body: 'everyone you admire has a failures page. mine is just public.', from: FROM_Y };
  var YIGIT_B = { body: "most of what's on this site was collected on bad days.", from: FROM_Y };
  // sabit notlar hep aynı sırada durur, gerçek notlar etraflarında en yeniden eskiye akar.
  // alttaki bölüm: 4. şino, 5. yiğit (ilk açılışta 5 not görünür). galeri: 1. mektup şino, 2. yiğit, sonra ziyaretçiler (kullanıcı isteği).
  function ordered(fixed) {
    var o = notes.slice();
    fixed.forEach(function (p) { o.splice(Math.min(p[0], o.length), 0, p[1]); });
    return o;
  }
  var BOTTOM = [[3, SINO], [4, YIGIT_B]], GALLERY = [[0, SINO], [1, YIGIT_G]];
  var notes = [];
  var listeners = [];
  function added(n) { listeners.forEach(function (f) { f(n); }); }

  // ---------- 1) alttaki bölüm ----------
  if (box) (function () {
    var list = box.querySelector('.sn-list'), more = box.querySelector('.sn-more'), count = box.querySelector('.sn-count'),
        head = box.querySelector('.sn-head'), shown = 5;
    function card(n) { var c = el('div', 'sn-card' + (n.fresh ? ' fresh' : '')); c.appendChild(el('p', null, low(n.body))); c.appendChild(byLine(n)); return c; }
    function render() {
      list.textContent = '';
      var all = ordered(BOTTOM);
      all.slice(0, shown).forEach(function (n) { list.appendChild(card(n)); });
      head.hidden = false;
      count.textContent = notes.length ? (notes.length >= 50 ? '' : '· ' + notes.length) : '';
      more.hidden = shown >= all.length;
    }
    more.addEventListener('click', function () { shown += 10; render(); });
    listeners.push(function () { shown = Math.max(shown, 5); render(); });
    box._render = render;
    wire(box.querySelector('form'), box.querySelector('.sn-msg'));
  })();

  // ---------- 2) galerideki kartlar + 3) yazma penceresi ----------
  var WRITE_AT = [3, 34];                                 // "your turn" kartları: 3. ve 34. görselden sonra
  var NOTE_AT = [8, 14, 20, 26, 40, 46, 52, 58];          // mektuplar: bu görsellerden sonra (en yeni önce)
  var sheet;

  function letter(n) {
    var c = el('div', 'kg-card kg-letter' + (n.fresh ? ' fresh' : ''));
    c.appendChild(el('p', 'kg-l-text', low(n.body)));
    c.appendChild(byLine(n));
    return c;
  }
  function writeCard() {
    var c = el('div', 'kg-card kg-write');
    var top = el('div', 'kg-w-top'); top.appendChild(avatar());
    var t = el('div', 'kg-w-t');
    t.appendChild(el('p', 'kg-w1', 'your turn.'));
    t.appendChild(el('p', 'kg-w2', "leave a note for someone who's still trying. şino will carry it."));
    top.appendChild(t); c.appendChild(top);
    var b = el('button', 'kg-w-btn', 'write to şino'); b.type = 'button';
    b.addEventListener('click', openSheet);
    c.appendChild(b);
    return c;
  }
  function estRatio(text) { return 0.34 + Math.min(text.length, 200) / 330; }

  function buildSheet() {
    var wrap = el('div', 'sn-sheet-wrap'); wrap.hidden = true;
    wrap.innerHTML = '<div class="sn-back"></div><div class="sn-sheet" role="dialog" aria-modal="true" aria-label="leave şino a note">' +
      '<button class="sn-x" type="button" aria-label="close">×</button>' +
      '<div class="sn-sino"></div>' +
      '<form class="sn-write"><textarea maxlength="200" rows="3" placeholder="write something kind…" aria-label="your note" required></textarea>' +
      '<button type="submit">give it to şino</button></form>' +
      '<p class="sn-fine">anonymous · everyone can read it · swearing doesn\'t get past şino · no links</p>' +
      '<p class="sn-msg" aria-live="polite"></p></div>';
    var sino = wrap.querySelector('.sn-sino');
    sino.appendChild(avatar());
    var bub = el('div', 'sn-bubble'); bub.innerHTML = '<b><img src="/images/cat-mark.png" alt="" width="16" height="16">şino <span>· mail cat</span></b>';
    bub.appendChild(document.createTextNode("leave me a note. i'll carry it to someone who's still trying."));
    sino.appendChild(bub);
    document.body.appendChild(wrap);
    function close() { wrap.hidden = true; document.documentElement.classList.remove('sn-open'); }
    wrap.querySelector('.sn-back').addEventListener('click', close);
    wrap.querySelector('.sn-x').addEventListener('click', close);
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !wrap.hidden) close(); });
    wire(wrap.querySelector('form'), wrap.querySelector('.sn-msg'), function () { setTimeout(close, 1400); });
    wrap._open = function () {
      wrap.hidden = false; wrap.querySelector('.sn-msg').textContent = '';
      document.documentElement.classList.add('sn-open');
      setTimeout(function () { wrap.querySelector('textarea').focus(); }, 60);
    };
    return wrap;
  }
  function openSheet(e) { if (e) e.preventDefault(); if (!sheet) sheet = buildSheet(); sheet._open(); }

  if (gallery) {
    // üstteki "leave şino a note" kapsülü bu sayfada en alta atlatmasın, pencereyi açsın
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.sn-chip');
      if (a) openSheet(e);
    });
    WRITE_AT.forEach(function (k) { if (k <= gallery.count) gallery.insertAfter(k, writeCard(), 0.62); });
    listeners.push(function (n) { gallery.insertAfter(WRITE_AT[0], letter(n), estRatio(n.body)); });
  }

  fetch(URL_ + '/notes?select=id,body,created_at&order=created_at.desc&limit=50', { headers: H })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) {
      notes = Array.isArray(d) ? d : [];
      if (box && box._render) box._render();
      if (gallery) ordered(GALLERY).slice(0, NOTE_AT.length).forEach(function (n, i) {
        if (NOTE_AT[i] <= gallery.count) gallery.insertAfter(NOTE_AT[i], letter(n), estRatio(n.body));
      });
    })
    .catch(function () {});
})();
