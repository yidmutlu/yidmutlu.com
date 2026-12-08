/*
  "currently reading" okuyucusu (pages sayfası).
  - Kitabın PDF'i SİTEYE YÜKLENMEZ (telifli kitap, site herkese açık). Her cihazda bir kez "open my copy" ile seçilir,
    o cihazın tarayıcısında (IndexedDB) saklanır; sonra tek dokunuşla açılır. Hiçbir yere gönderilmez.
  - Renkler ters: sayfalar siyah, yazılar açık (göz yormasın).
  - Hafif: pdf.js sadece okuyucu açılınca yüklenir; yalnız ekrana yakın sayfalar çizilir, uzaktakiler bellekten atılır.
  - Kaldığı sayfayı hatırlar (localStorage).
  Kitap değişince: index.html'deki .reading kartında başlığı/yazarı ve aşağıdaki BOOK_ID'yi değiştir.
*/
(function () {
  var BOOK_ID = 'sessiz-hasta';
  var PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
  var card = document.querySelector('.reading');
  if (!card) return;

  // ---- küçük IndexedDB yardımcıları ----
  function db() {
    return new Promise(function (ok, no) {
      var r = indexedDB.open('yidmutlu-reader', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('books'); };
      r.onsuccess = function () { ok(r.result); };
      r.onerror = function () { no(r.error); };
    });
  }
  function idb(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (ok, no) {
        var tx = d.transaction('books', mode), st = tx.objectStore('books'), req = fn(st);
        tx.oncomplete = function () { ok(req && req.result); };
        tx.onerror = function () { no(tx.error); };
      });
    });
  }
  var getBook = function () { return idb('readonly', function (s) { return s.get(BOOK_ID); }); };
  var putBook = function (blob) { return idb('readwrite', function (s) { return s.put(blob, BOOK_ID); }); };

  // ---- pdf.js'i sadece gerektiğinde yükle ----
  var libP;
  function lib() {
    if (!libP) libP = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = PDFJS + 'pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = no;
      document.head.appendChild(s);
    });
    return libP;
  }

  // ---- okuyucu ekranı ----
  var ov = document.createElement('div');
  ov.className = 'rd';
  ov.hidden = true;
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-label', 'book reader');
  ov.innerHTML =
    '<div class="rd-bar">' +
      '<button class="rd-x" type="button" aria-label="close">×</button>' +
      '<div class="rd-t"></div>' +
      '<div class="rd-n" aria-live="polite"></div>' +
      '<button class="rd-z" type="button" data-z="-1" aria-label="smaller">a−</button>' +
      '<button class="rd-z" type="button" data-z="1" aria-label="bigger">a+</button>' +
    '</div>' +
    '<div class="rd-pages"></div>' +
    '<div class="rd-empty" hidden>' +
      '<p class="rd-e1">this book isn\'t uploaded to the site.</p>' +
      '<p class="rd-e2">it opens from a copy on this device. choose the pdf once, and it\'ll open here every time after that. nothing gets sent anywhere.</p>' +
      '<label class="rd-pick">open my copy<input type="file" accept="application/pdf,.pdf" hidden></label>' +
    '</div>' +
    '<div class="rd-load" hidden>opening…</div>';
  document.body.appendChild(ov);
  var pagesEl = ov.querySelector('.rd-pages'), nEl = ov.querySelector('.rd-n'), empty = ov.querySelector('.rd-empty'),
      loadEl = ov.querySelector('.rd-load'), input = ov.querySelector('input[type=file]');
  ov.querySelector('.rd-t').textContent = card.querySelector('.rd-title').textContent;

  var doc = null, slots = [], io = null, zoom = +(localStorage.getItem('rd-zoom') || 0), lastKey = 'rd-page-' + BOOK_ID, saveT;

  function open() {
    ov.hidden = false;
    document.documentElement.classList.add('rd-open');
    history.pushState({ rd: 1 }, '');
    if (doc) { return; }
    getBook().then(function (blob) {
      if (blob) show(blob); else { empty.hidden = false; }
    }, function () { empty.hidden = false; });
  }
  function close() {
    if (ov.hidden) return;
    ov.hidden = true;
    document.documentElement.classList.remove('rd-open');
  }
  addEventListener('popstate', close);
  ov.querySelector('.rd-x').addEventListener('click', function () { history.state && history.state.rd ? history.back() : close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) ov.querySelector('.rd-x').click(); });
  card.querySelector('.rd-open-btn').addEventListener('click', open);

  input.addEventListener('change', function () {
    var f = input.files && input.files[0];
    if (!f) return;
    putBook(f).catch(function () {}).then(function () { show(f); });
  });

  function show(blob) {
    empty.hidden = true; loadEl.hidden = false;
    Promise.all([lib(), blob.arrayBuffer()]).then(function (r) {
      return r[0].getDocument({ data: new Uint8Array(r[1]) }).promise;
    }).then(function (d) {
      doc = d; loadEl.hidden = true;
      return d.getPage(1);
    }).then(function (p1) {
      var vp = p1.getViewport({ scale: 1 }), ratio = vp.height / vp.width;
      pagesEl.style.setProperty('--ratio', ratio);
      applyZoom();
      for (var i = 1; i <= doc.numPages; i++) {
        var s = document.createElement('div');
        s.className = 'rd-pg'; s.dataset.n = i;
        pagesEl.appendChild(s); slots.push(s);
      }
      io = new IntersectionObserver(onSee, { root: ov, rootMargin: '150% 0px' });
      slots.forEach(function (s) { io.observe(s); });
      var last = +(localStorage.getItem(lastKey) || 1);
      if (last > 1 && slots[last - 1]) slots[last - 1].scrollIntoView();
      count();
    }).catch(function () {
      loadEl.hidden = true; empty.hidden = false;
      ov.querySelector('.rd-e1').textContent = "couldn't open that file.";
    });
  }

  // ekrana yaklaşan sayfayı çiz, uzaklaşanı bellekten at
  function onSee(entries) {
    entries.forEach(function (en) {
      var s = en.target;
      if (en.isIntersecting) draw(s); else drop(s);
    });
  }
  function draw(s) {
    if (s.dataset.state) return;
    s.dataset.state = 'busy';
    doc.getPage(+s.dataset.n).then(function (pg) {
      var w = s.clientWidth || pagesEl.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var vp = pg.getViewport({ scale: (w * dpr) / pg.getViewport({ scale: 1 }).width });
      var c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      var task = pg.render({ canvasContext: c.getContext('2d', { alpha: false }), viewport: vp });
      s._task = task;
      return task.promise.then(function () {
        if (s.dataset.state !== 'busy') return;
        s.textContent = ''; s.appendChild(c); s.dataset.state = 'done';
      });
    }).catch(function () { delete s.dataset.state; });
  }
  function drop(s) {
    if (!s.dataset.state) return;
    if (s._task) { try { s._task.cancel(); } catch (e) {} }
    var c = s.querySelector('canvas'); if (c) { c.width = c.height = 0; }
    s.textContent = ''; delete s.dataset.state;
  }

  function count() {
    if (!doc) return;
    var mid = ov.scrollTop + ov.clientHeight / 3, cur = 1;
    for (var i = 0; i < slots.length; i++) { if (slots[i].offsetTop <= mid) cur = i + 1; else break; }
    nEl.textContent = cur + ' / ' + doc.numPages;
    clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem(lastKey, cur); } catch (e) {} }, 400);
  }
  ov.addEventListener('scroll', count, { passive: true });

  // yazı boyutu: sayfa genişliği (telefonda yana kaydırmadan büyütmek için 3 kademe)
  function applyZoom() { pagesEl.dataset.z = zoom; }
  ov.querySelectorAll('.rd-z').forEach(function (b) {
    b.addEventListener('click', function () {
      var cur = slots[0] ? +(nEl.textContent.split(' / ')[0] || 1) : 1;
      zoom = Math.max(-1, Math.min(1, zoom + +b.dataset.z));
      try { localStorage.setItem('rd-zoom', zoom); } catch (e) {}
      applyZoom();
      slots.forEach(drop);
      if (slots[cur - 1]) slots[cur - 1].scrollIntoView();
      if (io) slots.forEach(function (s) { io.unobserve(s); io.observe(s); });
    });
  });
})();
