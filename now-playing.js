/* spotify'da en son dinlenen şarkı (pages sayfasında, "currently reading" altında).
   veri: last.fm (spotify hesabı last.fm'e bağlı, dinlenen her şarkıyı kaydeder).
   hafif: sayfa açılınca TEK istek; "N min ago" yazısı dakikada bir yerel saatle güncellenir;
   sekmeye 3 dk'dan uzun süre sonra dönülürse bir kez daha sorar. animasyon yok.
   veri gelmezse (anahtar yok, hata, hiç şarkı yok) satır hiç görünmez. */
(function () {
  var USER = '';   // last.fm kullanıcı adı
  var KEY = '';    // last.fm api anahtarı (herkese açık okuma anahtarı, gizli değil)

  var box = document.getElementById('np'); if (!box) return;
  var $ = function (id) { return document.getElementById(id); };
  var last = 0, uts = 0, playing = false;

  function ago() {
    if (playing) return 'listening on spotify · now';
    var m = Math.max(0, Math.round((Date.now() / 1000 - uts) / 60));
    var t = m < 1 ? 'just now' : m < 60 ? m + ' min ago'
      : m < 1440 ? Math.round(m / 60) + (Math.round(m / 60) === 1 ? ' hour ago' : ' hours ago')
      : Math.round(m / 1440) + (Math.round(m / 1440) === 1 ? ' day ago' : ' days ago');
    return 'last played on spotify · ' + t;
  }

  function show(t) {
    var name = t.name, artist = t.artist && (t.artist['#text'] || t.artist.name) || '';
    if (!name) return;
    playing = !!(t['@attr'] && t['@attr'].nowplaying);
    uts = t.date ? +t.date.uts : Date.now() / 1000;
    $('np-t').textContent = name.toLowerCase();
    $('np-r').textContent = artist.toLowerCase();
    $('np-l').textContent = ago();
    $('np-a').href = 'https://open.spotify.com/search/' + encodeURIComponent(name + ' ' + artist);
    $('np-a').setAttribute('aria-label', (playing ? 'listening now on spotify: ' : 'last played on spotify: ') + name + ' by ' + artist);
    var img = '', imgs = t.image || [];
    for (var i = 0; i < imgs.length; i++) if (imgs[i].size === 'medium' || imgs[i].size === 'large') { img = imgs[i]['#text']; if (imgs[i].size === 'medium') break; }
    if (img && img.indexOf('2a96cbd8b46e442fc41c2b86b821562f') < 0) {   // last.fm'in boş yıldız resmi değilse
      var el = $('np-img'); el.onload = function () { el.hidden = false; el.parentNode.classList.add('has-img'); };
      el.src = img;
    }
    box.hidden = false;
  }

  function load() {
    last = Date.now();
    if (/[?&]np-demo/.test(location.search)) {   // sadece önizleme için örnek
      return show({ name: 'Bu Akşam', artist: { '#text': 'Duman' }, date: { uts: Math.floor(Date.now() / 1000) - 12 * 60 }, image: [] });
    }
    if (!USER || !KEY) return;
    fetch('https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&limit=1&format=json&user='
      + encodeURIComponent(USER) + '&api_key=' + KEY)
      .then(function (r) { return r.json(); })
      .then(function (d) { var t = d && d.recenttracks && d.recenttracks.track; t = t && (t[0] || t); if (t) show(t); })
      .catch(function () {});
  }

  load();
  setInterval(function () { if (!box.hidden && !document.hidden) $('np-l').textContent = ago(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - last > 180000) load(); });
})();
