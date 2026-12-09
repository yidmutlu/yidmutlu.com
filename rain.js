/*
  "cozy mode" (keep going, isteğe bağlı). Sol altta şino'lu küçük düğme: dokununca kulübede yağmur + şömine + uzaktan gök gürültüsü
  yavaşça açılır, tekrar dokununca kapanır. Her girişte kapalı başlar.

  6. sürüm (2026-12-09): ses artık bir DOSYA (sounds/cozy.m4a, 72 sn döngü) ve <audio> ile çalar. Sebep: kullanıcı
  "telefon kilitlenince / ekran kapanınca da çalsın" dedi; tarayıcının ürettiği Web Audio sesi kilit ekranında durur, dosya durmaz.
  Dosya tools/cozy-render.js ile üretilir; ton kullanıcının beğendiği 5. sürümle AYNI (taneli yağmur, şömine, gök gürültüsü),
  ses düzeyi dosyaya gömülü (MASTER 0.05). Sesi değiştirmek için oradaki MASTER'ı değiştir, scripti çalıştır, ?v=N artır.
  Kilit ekranında "cozy mode · şino's cabin" olarak görünür (Media Session), oradan durdurulup başlatılabilir.
*/
(function () {
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'cozy-btn'; btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', 'cozy mode: rain and fireplace sounds');
  btn.innerHTML = '<img src="/images/cat-mark.png" alt="" width="18" height="18"><span>cozy mode</span>';
  var css = document.createElement('style');
  css.textContent = '.cozy-btn{position:fixed;left:16px;bottom:16px;z-index:45;display:flex;align-items:center;gap:7px;padding:7px 13px 7px 8px;' +
    'border-radius:999px;border:1px solid #2e2e2e;background:rgba(26,26,26,.88);color:#8b929c;font:12.5px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;' +
    'cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .3s,border-color .3s,background .3s,opacity .3s}' +
    '.cozy-btn img{width:18px;height:18px;filter:grayscale(1) brightness(.8);transition:filter .3s}' +
    '.cozy-btn:hover{color:#d1d5db}' +
    '.cozy-btn.on{color:#f4efe6;border-color:#4a4038;background:rgba(40,32,26,.9)}.cozy-btn.on img{filter:none}' +
    '.cozy-btn.on span::after{content:" · on"}' +
    // telefonda sade: yazı yok, sadece küçük yuvarlak içinde soluk şino; açıkken şino renklenir, etrafında ince sıcak halka
    '@media (max-width:640px){.cozy-btn{left:12px;bottom:max(14px,env(safe-area-inset-bottom));padding:0;width:36px;height:36px;justify-content:center;' +
    'border-color:#2a2a2a;background:rgba(22,22,22,.8);opacity:.75}.cozy-btn span{display:none}.cozy-btn img{width:17px;height:17px}' +
    '.cozy-btn.on{opacity:1;box-shadow:0 0 0 3px rgba(241,237,228,.08)}}';
  document.head.appendChild(css);
  document.body.appendChild(btn);

  var audio = null, on = false, fadeT = null;
  function mark(v) { on = v; btn.classList.toggle('on', v); btn.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  function make() {
    audio = new Audio('/sounds/cozy.m4a?v=1');
    audio.loop = true; audio.preload = 'auto'; audio.setAttribute('playsinline', ''); audio.volume = 0;
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: 'cozy mode', artist: "şino's cabin · rain & fireplace", album: 'yidmutlu.com',
          artwork: [{ src: '/images/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] });
        navigator.mediaSession.setActionHandler('play', function () { set(true); });
        navigator.mediaSession.setActionHandler('pause', function () { set(false); });
        navigator.mediaSession.setActionHandler('stop', function () { set(false); });
      } catch (e) {}
    }
    // kilit ekranından / kulaklıktan durdurulursa düğme de güncellensin
    audio.addEventListener('pause', function () { if (on && !fadeT) mark(false); });
    audio.addEventListener('play', function () { if (!on) mark(true); });
  }
  function fade(to, ms, done) {   // masaüstü/android'de yumuşak açılıp kapanma (iphone sayfa ses düzeyini yok sayar, orada anında)
    clearInterval(fadeT); var from = audio.volume, t0 = Date.now();
    fadeT = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / ms); audio.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k >= 1) { clearInterval(fadeT); fadeT = null; if (done) done(); }
    }, 50);
  }
  function set(v) {
    if (!audio) make();
    mark(v);
    if (v) { var p = audio.play(); if (p && p.catch) p.catch(function () { mark(false); }); fade(1, 2500); }
    else fade(0, 1200, function () { if (!on) audio.pause(); });
  }
  btn.addEventListener('click', function () { set(!on); });
})();
