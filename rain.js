/*
  Yağmur sesi (keep going, isteğe bağlı; 2026-12-09). Sol altta küçük "rain" düğmesi: dokununca yavaşça açılır/kapanır.
  Ses DOSYA DEĞİL: tarayıcıda üretilir (Web Audio). Pencereye vuran yumuşak yağmur: filtrelenmiş hışırtı + arada camda damla tıkırtısı
  + çok hafif uğultu. İndirilecek bir şey yok, telif yok, sayfayı yavaşlatmaz. Seçim telefonda hatırlanmaz (her girişte kapalı başlar).
*/
(function () {
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'rain-btn'; btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 15.5a4.5 4.5 0 0 1-.4-9 6 6 0 0 1 11.3 1.6A3.8 3.8 0 0 1 17.5 15.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 18.5l-1 2M12 18.5l-1 2M16 18.5l-1 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>rain</span>';
  var css = document.createElement('style');
  css.textContent = '.rain-btn{position:fixed;left:16px;bottom:16px;z-index:45;display:flex;align-items:center;gap:7px;padding:9px 14px;' +
    'border-radius:999px;border:1px solid #333;background:rgba(26,26,26,.86);color:#9ca3af;font:12.5px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;' +
    'cursor:pointer;-webkit-tap-highlight-color:transparent;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:color .2s,border-color .2s}' +
    '.rain-btn:hover{color:#e5e7eb}.rain-btn.on{color:#f4efe6;border-color:#5b6470}' +
    '.rain-btn.on span::after{content:" · on"}' +
    '@media (max-width:640px){.rain-btn{left:12px;bottom:max(14px,env(safe-area-inset-bottom))}}';
  document.head.appendChild(css);
  document.body.appendChild(btn);

  var ac, master, running = false, dropTimer;
  function noise(seconds, brown) {
    var n = ac.sampleRate * seconds, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }
  function loop(buf) { var s = ac.createBufferSource(); s.buffer = buf; s.loop = true; return s; }
  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    // 1) yağmurun kendisi: yumuşak hışırtı (pencere arkasından duyulur gibi, tizler kısık)
    var hiss = loop(noise(4)), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), hg = ac.createGain();
    hp.type = 'highpass'; hp.frequency.value = 400; lp.type = 'lowpass'; lp.frequency.value = 2600; hg.gain.value = 0.11;
    hiss.connect(hp); hp.connect(lp); lp.connect(hg); hg.connect(master); hiss.start();
    // yağmur hafifçe artıp azalsın
    var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 0.03;
    lfo.connect(lg); lg.connect(hg.gain); lfo.start();
    // 2) çok hafif uğultu (uzaktan şehir/yağmur)
    var rum = loop(noise(4, true)), rl = ac.createBiquadFilter(), rg = ac.createGain();
    rl.type = 'lowpass'; rl.frequency.value = 320; rg.gain.value = 0.18;
    rum.connect(rl); rl.connect(rg); rg.connect(master); rum.start();
  }
  // 3) cama vuran tek tük damlalar: kısa, yumuşak tıkırtılar
  var dropBuf;
  function drop() {
    if (!dropBuf) dropBuf = noise(0.05);
    var t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    s.buffer = dropBuf; f.type = 'bandpass'; f.frequency.value = 2200 + Math.random() * 3000; f.Q.value = 6;
    var v = 0.05 + Math.random() * 0.12;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03 + Math.random() * 0.05);
    s.connect(f); f.connect(g);
    if (p) { p.pan.value = Math.random() * 1.6 - 0.8; g.connect(p); p.connect(master); } else g.connect(master);
    s.start(t); s.stop(t + 0.1);
  }
  function drops() {
    clearTimeout(dropTimer);
    if (!running) return;
    dropTimer = setTimeout(function () { if (running) { drop(); drops(); } }, 40 + Math.random() * 260);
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
    fade(running ? 0.9 : 0, running ? 2.5 : 1.2);
    if (running) drops();
    if (!running) setTimeout(function () { if (!running && ac) ac.suspend(); }, 1400);   // kapalıyken işlemciyi hiç yormasın
  });
})();
