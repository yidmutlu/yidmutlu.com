/*
  Şino'nun taşıdığı notlar (keep going sayfasının en altı). Herkese açık, isimsiz.
  Kurallar Supabase'de (tools/supabase-notlar.sql): türkçe küfür, link, 2-200 karakter dışı ve hız sınırı aşan notlar REDDEDİLİR.
  Notlar her zaman textContent ile basılır (html olarak değil).
  Yiğit bir notu kaldırmak isterse: Supabase > Table Editor > notes > hidden = true ya da sil.
*/
(function () {
  var box = document.getElementById('sino-notes');
  if (!box) return;
  var URL_ = 'https://woimoagfimtsfguiqtyp.supabase.co/rest/v1';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvaW1vYWdmaW10c2ZndWlxdHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2Nzg4MjgsImV4cCI6MjExMjI1NDgyOH0.Nc0BhOh-bMpAJ0qLhe7Bbhcjrw43CfxqdTW5w9efUhM';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };

  var list = box.querySelector('.sn-list'), more = box.querySelector('.sn-more'), count = box.querySelector('.sn-count'),
      head = box.querySelector('.sn-head'), form = box.querySelector('form'), ta = form.querySelector('textarea'),
      btn = form.querySelector('button'), msg = box.querySelector('.sn-msg');
  var notes = [], shown = 4;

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
  function card(n, fresh) {
    var c = document.createElement('div'); c.className = 'sn-card' + (fresh ? ' fresh' : '');
    var p = document.createElement('p'); p.textContent = n.body; c.appendChild(p);
    var by = document.createElement('div'); by.className = 'sn-by';
    var i = document.createElement('img'); i.src = '/images/cat-mark.png'; i.alt = ''; i.width = 14; i.height = 14; by.appendChild(i);
    var who = document.createElement('b'); who.textContent = 'from ' + nick(n.body); by.appendChild(who);
    by.appendChild(document.createTextNode(' · delivered by şino · ' + ago(n.created_at)));
    c.appendChild(by); return c;
  }
  function render() {
    list.textContent = '';
    notes.slice(0, shown).forEach(function (n, k) { list.appendChild(card(n, n.fresh)); });
    head.hidden = notes.length === 0;
    count.textContent = notes.length >= 50 ? '' : '· ' + notes.length;
    more.hidden = shown >= notes.length;
  }
  more.addEventListener('click', function () { shown += 10; render(); });

  fetch(URL_ + '/notes?select=id,body,created_at&order=created_at.desc&limit=50', { headers: H })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) { notes = Array.isArray(d) ? d : []; render(); })
    .catch(function () {});

  var SAY = {
    not_kufur: "şino won't carry that one. try kinder words.",
    not_link: "şino doesn't carry links. just words.",
    not_uzunluk: 'a little longer, please. (2-200 characters)',
    not_hiz: 'şino is out delivering. try again in a minute.'
  };
  function say(t, cls) { msg.textContent = t; msg.className = 'sn-msg' + (cls ? ' ' + cls : ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = ta.value.replace(/\s+/g, ' ').trim();
    if (t.length < 2) { say(SAY.not_uzunluk, 'no'); return; }
    btn.disabled = true; say('şino is reading it…');
    fetch(URL_ + '/notes', { method: 'POST', headers: Object.assign({ Prefer: 'return=minimal' }, H), body: JSON.stringify({ body: t }) })
      .then(function (r) {
        if (r.ok) return null;
        return r.json().then(function (j) { return (j && j.message) || 'x'; }, function () { return 'x'; });
      })
      .then(function (err) {
        btn.disabled = false;
        if (err) { say(SAY[err] || 'şino tripped. try again in a moment.', 'no'); return; }
        say('got it. şino is on the way. 🐾', 'ok');
        ta.value = ''; ta.blur();
        notes.unshift({ body: t, created_at: new Date().toISOString(), fresh: true });
        shown = Math.max(shown, 4); render();
      })
      .catch(function () { btn.disabled = false; say('şino tripped. try again in a moment.', 'no'); });
  });
})();
