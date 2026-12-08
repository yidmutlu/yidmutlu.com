/*
  "cozy mode" (keep going, isteğe bağlı; 2026-12-09, 2. sürüm). Sol altta şino'lu küçük düğme: dokununca çok yumuşak
  yağmur + şömine sesi yavaşça açılır, tekrar dokununca yavaşça kapanır. Her girişte kapalı başlar.
  Ses DOSYA DEĞİL, tarayıcıda üretilir (Web Audio): indirme yok, telif yok, sayfayı yavaşlatmaz.
  1-2. sürüm "çok tok, çok yüksek" bulundu. 3. sürüm (kullanıcı tarifi): ÖNDE çıtırdayan yağmur (sık, minik damlalar),
  ARKADA kısık şömine, ara sıra uzaktan çok yumuşak gök gürültüsü. Genel ses düşük (master 0.45), tizler ve baslar yumuşatılmış.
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

  var ac, master, running = false, tFire, tDrop;
  function noise(seconds, pink) {
    var n = Math.floor(ac.sampleRate * seconds), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.random() * 2 - 1;
      if (pink) { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; d[i] = (b0 + b1 + b2 + w * 0.05) * 2.2; }
      else d[i] = w;
    }
    return b;
  }
  function loop(buf) { var s = ac.createBufferSource(); s.buffer = buf; s.loop = true; return s; }
  function chain(src, type, freq, q) { var f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (q) f.Q.value = q; src.connect(f); return f; }

  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0;
    var soft = ac.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 6500;   // genel yumuşatma, sert tiz yok
    master.connect(soft); soft.connect(ac.destination);
    // 4. sürüm: sürekli uğultu/hışırtı YOK (kullanıcı "uçak boşluğu sesi gibi" dedi). Yağmur = tek tek düşen damlalar (dropLoop).
    // altta sadece duyulur duyulmaz, tiz bir ıslaklık (damlalar birbirine bağlansın diye)
    var wet = loop(noise(4)), w = chain(chain(wet, 'highpass', 3500), 'lowpass', 7000), wg = ac.createGain(); wg.gain.value = 0.0035;
    w.connect(wg); wg.connect(master); wet.start();
  }
  var pop;
  // şömine çıtırtısı: kısa, yumuşak, rastgele; bazen art arda küçük çıtırtılar
  function crackle(v) {
    if (!pop) pop = noise(0.04);
    var t = ac.currentTime, s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = pop; bp.type = 'bandpass'; bp.frequency.value = 1400 + Math.random() * 2600; bp.Q.value = 2.5;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012 + Math.random() * 0.03);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + 0.06);
  }
  function fireLoop() {
    if (!running) return;
    var v = 0.006 + Math.random() * 0.018, k = Math.random() < 0.25 ? 2 + Math.floor(Math.random() * 3) : 1;
    for (var i = 0; i < k; i++) setTimeout(function () { if (running) crackle(v * (0.5 + Math.random() * 0.5)); }, i * (20 + Math.random() * 60));
    tFire = setTimeout(fireLoop, 200 + Math.random() * 900);
  }
  // yağmur damlaları: her biri minik bir su damlası "tıp" sesi (yukarı kayan kısa sinüs) ya da cama vuran minik çıtırtı
  function dropLoop() {
    if (!running) return;
    var t = ac.currentTime, g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    if (Math.random() < 0.45) {
      var o = ac.createOscillator(), f0 = 1400 + Math.random() * 2400;
      o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 1.6, t + 0.02);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.004 + Math.random() * 0.01, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025 + Math.random() * 0.02);
      o.connect(g); o.start(t); o.stop(t + 0.06);
    } else {
      var sb = ac.createBufferSource(), bp = ac.createBiquadFilter();
      sb.buffer = pop || (pop = noise(0.04)); bp.type = 'bandpass'; bp.frequency.value = 2500 + Math.random() * 3000; bp.Q.value = 3;
      g.gain.setValueAtTime(0.002 + Math.random() * 0.008, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.008 + Math.random() * 0.012);
      sb.connect(bp); bp.connect(g); sb.start(t); sb.stop(t + 0.05);
    }
    if (p) { p.pan.value = Math.random() * 1.6 - 0.8; g.connect(p); p.connect(master); } else g.connect(master);
    tDrop = setTimeout(dropLoop, 8 + Math.random() * 38);
  }
  var thunderBuf, tThunder;
  function thunder() {
    if (!running) return;
    if (!thunderBuf) thunderBuf = noise(7, true);
    var t = ac.currentTime, s = ac.createBufferSource(), lp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = thunderBuf; lp.type = 'lowpass'; lp.frequency.value = 260 + Math.random() * 140; hp.type = 'highpass'; hp.frequency.value = 45;
    var peak = 0.015 + Math.random() * 0.015;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 1.2 + Math.random());
    g.gain.exponentialRampToValueAtTime(peak * 0.4, t + 3); g.gain.exponentialRampToValueAtTime(0.0001, t + 6.5);
    s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); s.start(t); s.stop(t + 7);
    tThunder = setTimeout(thunder, 25000 + Math.random() * 45000);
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
    fade(running ? 0.3 : 0, running ? 3 : 1.5);
    clearTimeout(tFire); clearTimeout(tDrop); clearTimeout(tThunder);
    if (running) { fireLoop(); dropLoop(); tThunder = setTimeout(thunder, 9000 + Math.random() * 12000); }
    else setTimeout(function () { if (!running && ac) ac.suspend(); }, 1700);   // kapalıyken işlemciyi hiç yormasın
  });
})();
