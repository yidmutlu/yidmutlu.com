/* spotify'da en son dinlenen şarkı (pages sayfasında, "currently reading" altında).
   veri: listenbrainz (ücretsiz, anahtarsız; spotify hesabı listenbrainz'e bağlı). kapak: spotify oembed 64px (yoksa cover art archive, o da yoksa gri spotify işareti).
   hafif: sayfa açılınca iki küçük istek (çalan + son şarkı); "N min ago" yazısı dakikada bir yerel saatle güncellenir;
   sekmeye 3 dk'dan uzun süre sonra dönülürse bir kez daha sorar. animasyon yok.
   veri gelmezse (anahtar yok, hata, hiç şarkı yok) satır hiç görünmez. */
(function () {
  var USER = 'yid_m';   // listenbrainz kullanıcı adı (listenbrainz.org/user/yid_m)
  var API = 'https://api.listenbrainz.org/1/user/';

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

  function show(l, now) {
    var m = l.track_metadata || {}, mm = m.mbid_mapping || {}, ai = m.additional_info || {};
    var name = m.track_name || mm.recording_name, artist = m.artist_name || '';
    if (!name) return;
    playing = !!now;
    uts = l.listened_at || Date.now() / 1000;
    $('np-t').textContent = name.toLowerCase();
    $('np-r').textContent = artist.toLowerCase();
    $('np-l').textContent = ago();
    var sp = ai.origin_url && ai.origin_url.indexOf('open.spotify.com') > 0 ? ai.origin_url
      : ai.spotify_id ? ai.spotify_id
      : 'https://open.spotify.com/search/' + encodeURIComponent(name + ' ' + artist);
    (mm.url_rels || []).forEach(function (u) { if (!ai.origin_url && !ai.spotify_id && u.url.indexOf('open.spotify.com/track/') >= 0) sp = u.url; });
    $('np-a').href = sp;
    $('np-a').setAttribute('aria-label', (playing ? 'listening now on spotify: ' : 'last played on spotify: ') + name + ' by ' + artist);
    var rel = mm.caa_release_mbid, el = $('np-img');
    el.hidden = true; el.parentNode.classList.remove('has-img');
    el.onload = function () { el.hidden = false; el.parentNode.classList.add('has-img'); };
    if (sp.indexOf('open.spotify.com/track/') >= 0) {   // kapak spotify'ın kendi oembed'inden, 64px küçük sürüm (ab67616d00004851)
      fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(sp)).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var th = d && d.thumbnail_url;
          if (th) el.src = th.replace('ab67616d00001e02', 'ab67616d00004851');
          else if (rel) el.src = 'https://coverartarchive.org/release/' + rel + '/front-250';
        }).catch(function () {});
    } else if (rel) el.src = 'https://coverartarchive.org/release/' + rel + '/front-250';
    box.hidden = false;
  }

  function load() {
    last = Date.now();
    if (/[?&]np-demo/.test(location.search)) {   // sadece önizleme için örnek
      return show({ listened_at: Math.floor(Date.now() / 1000) - 12 * 60, track_metadata: { track_name: 'Bu Akşam', artist_name: 'Duman' } });
    }
    var u = /[?&]np-user=([^&]+)/.exec(location.search); u = u ? decodeURIComponent(u[1]) : USER;   // ?np-user= sadece deneme için
    if (!u) return;
    var get = function (p) { return fetch(API + encodeURIComponent(u) + p).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
    Promise.all([get('/playing-now'), get('/listens?count=1')]).then(function (r) {
      var now = r[0] && r[0].payload && r[0].payload.listens && r[0].payload.listens[0];
      var lst = r[1] && r[1].payload && r[1].payload.listens && r[1].payload.listens[0];
      if (now) {   // çalan şarkıda kapak bilgisi olmayabilir: son kayıt aynı şarkıysa onun bilgisini kullan
        var lm = lst && lst.track_metadata;
        if (lm && lm.track_name === now.track_metadata.track_name && lm.mbid_mapping) now.track_metadata.mbid_mapping = lm.mbid_mapping;
        show(now, true);
      } else if (lst) show(lst, false);
    });
  }

  load();
  setInterval(function () { if (!box.hidden && !document.hidden) $('np-l').textContent = ago(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - last > 180000) load(); });
})();
