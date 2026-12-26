// makam araçlarının motor sesi: gerçek kayıttan beş devirlik döngü, gaza ve vitese göre karışır. öbür araçlar index.html'deki eski sesi (ENG) kullanır.
// kayıtlar CC0: audi freesound.org/s/457560 (florianreichelt), bmw freesound.org/s/205503 (VacekH). üreten: _arsiv/motor-ses/yap.py, KAT'ı ekrana basar
const KAT = { audi: [[106.4, 0.15, 1.57624], [143.5, 1.87624, 3.34109], [185.3, 3.64109, 4.96143], [232.1, 5.26143, 6.81125], [297.7, 7.11125, 8.67973]], bmw: [[73.7, 0.15, 1.81093], [96.8, 2.11093, 3.69812], [114.7, 3.99812, 5.76751], [166.6, 6.06751, 7.43776], [219.6, 7.73776, 9.07705]] };   // [ateşleme hz, döngü başı, döngü sonu]; AYAR'da v: her vitesin son hızı, km/s
const AYAR = { audi: { f: 'motor-audi.m4a?v=1', bos: 62, son: 318, g: .48, v: [75, 135, 200, 275, 370] }, bmw: { f: 'motor-bmw.m4a?v=1', bos: 52, son: 232, g: 1, v: [62, 105, 150, 200, 250] } };
const TAMPON = {}, BEKLE = {}, kis = (v, a, b) => Math.max(a, Math.min(b, v));
export function motorSesi(SND) {
  let m = null, istek = null;
  function yukle(id) { return BEKLE[id] || (BEKLE[id] = fetch(AYAR[id].f).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => SND.ctx.decodeAudioData(b)).then((b) => { TAMPON[id] = b; }).catch((e) => { console.warn('motor sesi açılamadı', e); })); }
  function kur(id) {
    const c = SND.ctx, cik = c.createGain(), lp = c.createBiquadFilter(), tiz = c.createBiquadFilter(); cik.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .5; tiz.type = 'highshelf'; tiz.frequency.value = 900; tiz.gain.value = 0; lp.connect(tiz); tiz.connect(cik); cik.connect(SND.master);
    const L = KAT[id].map(([hz, a, b]) => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = TAMPON[id]; s.loop = true; s.loopStart = a; s.loopEnd = b; g.gain.value = 0; s.connect(g); g.connect(lp); s.start(0, a); return { hz, s, g }; });
    m = { id, cik, lp, tiz, L, v: 0, dev: 0, kes: 0, bek: 0 };
  }
  function kapat() { istek = null; if (!m) return; const q = m, t = SND.ctx.currentTime; m = null; q.cik.gain.cancelScheduledValues(t); q.cik.gain.setTargetAtTime(0, t, .12); for (const k of q.L) k.s.stop(t + .8); setTimeout(() => q.cik.disconnect(), 1000); }
  // id: 'audi' ya da 'bmw'. true dönerse motor sesi burada çalıyor, eski ses susar
  function tick(id, dt, kmh, gaz, geri, turbo) {
    if (!SND.ctx || !AYAR[id]) return false; if (m && m.id !== id) kapat();
    if (!m) { if (!TAMPON[id]) { if (istek !== id) { istek = id; yukle(id); } return false; } kur(id); }
    const A = AYAR[id], VITES = A.v, t = SND.ctx.currentTime, yuk = kis(gaz, 0, 1); m.bek -= dt; m.kes -= dt;
    if (geri) m.v = 0; else if (m.bek <= 0) { if (kmh > VITES[m.v] * .96 && m.v < 4) { m.v++; m.kes = .11; m.bek = .3; } else if (m.v && kmh < VITES[m.v - 1] * .72) { m.v--; m.bek = .15; } }
    const hedef = kis(Math.max(kmh / VITES[m.v], yuk * .22 * (kmh < 12 ? 1 : 0)), 0, 1); m.dev += (hedef - m.dev) * (1 - Math.exp(-dt * (m.kes > 0 ? 22 : 12)));
    const hz = (A.bos + (A.son - A.bos) * m.dev) * (turbo ? 1.05 : 1), K = m.L, x = Math.log(hz); let i = 0; while (i < K.length - 2 && hz > K[i + 1].hz) i++;
    const k = kis((x - Math.log(K[i].hz)) / (Math.log(K[i + 1].hz) - Math.log(K[i].hz)), 0, 1);
    K.forEach((q, j) => { q.s.playbackRate.setTargetAtTime(hz / q.hz, t, .02); q.g.gain.setTargetAtTime(j === i ? Math.cos(k * Math.PI / 2) : j === i + 1 ? Math.sin(k * Math.PI / 2) : 0, t, .03); });
    m.lp.frequency.setTargetAtTime(700 + m.dev * 2200 + yuk * (2600 + m.dev * 5000), t, .06); m.tiz.gain.setTargetAtTime(turbo ? 7 : 0, t, .1);
    m.cik.gain.setTargetAtTime(A.g * .9 * (.26 + .2 * m.dev + yuk * (.24 + .3 * m.dev)) * (m.kes > 0 ? .45 : 1) * (turbo ? 1.15 : 1), t, m.kes > 0 ? .02 : .07); return true;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && m) m.cik.gain.setTargetAtTime(0, SND.ctx.currentTime, .05); });   // sekme arkadayken motor susar
  return { tick, kapat, get durum() { return m && { id: m.id, vites: m.v + 1, dev: m.dev }; }, get cikis() { return m && m.cik; } };
}
