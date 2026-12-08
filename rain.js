/*
  "cozy mode" (keep going, isteğe bağlı). Sol altta şino'lu küçük düğme: dokununca yumuşak ses yavaşça açılır, tekrar dokununca kapanır.
  Her girişte kapalı başlar. Ses DOSYA DEĞİL, tarayıcıda üretilir (Web Audio): indirme yok, telif yok.

  5. sürüm (2026-12-09), kullanıcının tarifi: "bir kulübedeyiz, dışarıda şimşekli yağmur yağıyor, güvendeyiz, şömine çıtırdıyor".
  Önceki denemeler: düz hışırtı = "uçak boşluğu", tek tek damlalar = "su damlası". Bu sürümde yağmur GERÇEK yağmur dokusu gibi
  üretilir: binlerce minik "tanecik" (her biri çok kısa, kendiliğinden sönen hışırtı) üst üste bir kez hesaplanıp döngüye alınır;
  duvarın/camın arkasından duyulur gibi tizleri kısılır (kulübe içi). Altında hafif, sıcak şömine yanması + çıtırtıları,
  ara sıra uzaktan yuvarlanan gök gürültüsü. Hepsi kısık.
*/
(function () {
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'cozy-btn'; btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = '<img src="/images/cat-mark.png" alt="" width="18" height="18"><span>cozy mode</span>';
  var css = document.createElement('style');
  css.textContent = '.cozy-btn{position:fixed;left:16px;bottom:16px;z-index:45;display:flex;align-items:center;gap:7px;padding:7px 13px 7px 8px;' +
    'border-radius:999px;border:1px solid #2e2e2e;background:rgba(26,26,26,.88);color:#8b929c;font:12.5px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;' +
    'cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .3s,border-color .3s,background .3s}' +
    '.cozy-btn img{width:18px;height:18px;filter:grayscale(1) brightness(.8);transition:filter .3s}' +
    '.cozy-btn:hover{color:#d1d5db}' +
    '.cozy-btn.on{color:#f4efe6;border-color:#4a4038;background:rgba(40,32,26,.9)}.cozy-btn.on img{filter:none}' +
    '.cozy-btn.on span::after{content:" · on"}' +
    '@media (max-width:640px){.cozy-btn{left:12px;bottom:max(14px,env(safe-area-inset-bottom))}}';
  document.head.appendChild(css);
  document.body.appendChild(btn);

  var ac, master, running = false, tFire, tThunder;

  // yağmur dokusu: çok sayıda kısa, sönümlenen gürültü tanesi (yağmurun "taneli" hışırtısı). Bir kez hesaplanır (~6 sn).
  function rainTexture(sec) {
    var sr = ac.sampleRate, n = Math.floor(sr * sec), buf = ac.createBuffer(1, n, sr);   // tek kanal: telefonda hesaplama yarıya iner
    for (var ch = 0; ch < 1; ch++) {
      var d = buf.getChannelData(ch), grains = Math.floor(sec * 2200);
      for (var k = 0; k < grains; k++) {
        var start = Math.floor(Math.random() * n), len = Math.floor(sr * (0.002 + Math.random() * 0.012));
        var amp = Math.pow(Math.random(), 3) * 0.9 + 0.03, lp = 0, a = 0.25 + Math.random() * 0.6;   // her tanenin tınısı biraz farklı
        for (var i = 0; i < len; i++) {
          lp += a * ((Math.random() * 2 - 1) - lp);
          d[(start + i) % n] += lp * amp * Math.exp(-6 * i / len);
        }
      }
      // altta yağmurun genel, yumuşak "şşş"ı (tanecikleri birbirine bağlar)
      var b = 0;
      for (var m = 0; m < n; m++) { b = 0.96 * b + 0.04 * (Math.random() * 2 - 1); d[m] = d[m] * 0.5 + b * 0.9; }
    }
    return buf;
  }
  function noise(sec, smooth) {
    var n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), l = 0;
    for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; if (smooth) { l += smooth * (w - l); d[i] = l * 3; } else d[i] = w; }
    return b;
  }
  function filt(type, f, q) { var x = ac.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q) x.Q.value = q; return x; }

  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);

    // 1) yağmur (kulübenin içinden: tizler kısık, bas yok)
    var rain = ac.createBufferSource(); rain.buffer = rainTexture(6); rain.loop = true;
    var hp = filt('highpass', 220), lp = filt('lowpass', 2400, 0.5), rg = ac.createGain(); rg.gain.value = 0.55;
    rain.connect(hp); hp.connect(lp); lp.connect(rg); rg.connect(master); rain.start();
    // yağmur kendiliğinden biraz artıp azalsın (rüzgârla gelen sağanak gibi)
    var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.045; lg.gain.value = 0.12;
    lfo.connect(lg); lg.connect(rg.gain); lfo.start();

    // 2) şömine: ateşin sıcak, alçak yanma sesi (çok kısık)
    var fire = ac.createBufferSource(); fire.buffer = noise(5, 0.08); fire.loop = true;
    var fb = filt('bandpass', 380, 0.8), fg = ac.createGain(); fg.gain.value = 0.05;
    fire.connect(fb); fb.connect(fg); fg.connect(master); fire.start();
  }

  // şömine çıtırtıları: kısa, sıcak, rastgele; bazen art arda
  var pop;
  function crackle(v) {
    if (!pop) pop = noise(0.05);
    var t = ac.currentTime, s = ac.createBufferSource(), bp = filt('bandpass', 900 + Math.random() * 1800, 1.8), g = ac.createGain();
    s.buffer = pop;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.015 + Math.random() * 0.04);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + 0.08);
  }
  function fireLoop() {
    if (!running) return;
    var v = 0.03 + Math.random() * 0.07, k = Math.random() < 0.3 ? 2 + Math.floor(Math.random() * 4) : 1;
    for (var i = 0; i < k; i++) setTimeout(function () { if (running) crackle(v * (0.4 + Math.random() * 0.6)); }, i * (25 + Math.random() * 70));
    tFire = setTimeout(fireLoop, 150 + Math.random() * 900);
  }

  // uzaktan gök gürültüsü: yavaş gelen, yuvarlanan, kısık (ani patlama yok)
  var thunderBuf;
  function thunder() {
    if (!running) return;
    if (!thunderBuf) thunderBuf = noise(8, 0.02);
    var t = ac.currentTime, s = ac.createBufferSource(), lp = filt('lowpass', 180 + Math.random() * 120), hp = filt('highpass', 35), g = ac.createGain();
    s.buffer = thunderBuf;
    var peak = 0.18 + Math.random() * 0.14;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak * 0.5, t + 0.8);
    g.gain.exponentialRampToValueAtTime(peak, t + 1.6 + Math.random() * 0.8);
    g.gain.exponentialRampToValueAtTime(peak * 0.35, t + 3.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 7.5);
    s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); s.start(t); s.stop(t + 8);
    tThunder = setTimeout(thunder, 22000 + Math.random() * 40000);
  }

  function fade(to, sec) {
    var t = ac.currentTime; master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(to, t + sec);
  }
  btn.addEventListener('click', function () {
    if (!ac) build();
    if (ac.state === 'suspended') ac.resume();
    running = !running;
    btn.classList.toggle('on', running); btn.setAttribute('aria-pressed', running ? 'true' : 'false');
    fade(running ? 0.05 : 0, running ? 3 : 1.5);   // genel ses: çok kısık (kullanıcı ayarı: 0.22 → 0.12 → 0.04 → 0.05 "çok çok hafif yükselt")
    clearTimeout(tFire); clearTimeout(tThunder);
    if (running) { fireLoop(); tThunder = setTimeout(thunder, 8000 + Math.random() * 10000); }
    else setTimeout(function () { if (!running && ac) ac.suspend(); }, 1700);   // kapalıyken işlemciyi hiç yormasın
  });
})();
