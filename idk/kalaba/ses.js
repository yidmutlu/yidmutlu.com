// kasabanın sesleri (idk/index.html), dosyasız: üreten _arsiv/kalaba/karakter-yap.js
export const SND = { ctx: null, on: localStorage.getItem('kt-snd') !== 'off', vol: +(localStorage.getItem('kt-vol') || 60) };
export function setMaster() { if (SND.ctx) SND.master.gain.setTargetAtTime(SND.on ? SND.vol / 100 * .8 : 0, SND.ctx.currentTime, .1); }
export function toggleSound() { SND.on = !SND.on; localStorage.setItem('kt-snd', SND.on ? 'on' : 'off'); audioInit(); setMaster(); return SND.on; }
export function audioInit() {
  if (SND.ctx) { if (SND.ctx.state === 'suspended') SND.ctx.resume(); return; }
  let ctx; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  SND.ctx = ctx; const master = SND.master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  SND.noise = buf; setMaster();
}
function env(g, t0, a, peak, dur) { g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); }
export function tone(type, f, dur, peak, shape, filt, delay = 0) { const c = SND.ctx; if (!c || !SND.on) return; const t0 = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type;
  shape(o.frequency, t0); env(g, t0, Math.min(.05, dur / 4), peak, dur); let n = o; if (filt) { const f2 = c.createBiquadFilter(); f2.type = filt[0]; f2.frequency.value = filt[1]; f2.Q.value = filt[2] || 1; o.connect(f2); n = f2; }
  n.connect(g); g.connect(SND.master); o.start(t0); o.stop(t0 + dur + .05); }
export function burst(dur, peak, ftype, freq, q = 1, delay = 0, attack = .004) { const c = SND.ctx; if (!c || !SND.on) return; const t0 = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = SND.noise; f.type = ftype; f.frequency.value = freq; f.Q.value = q; env(g, t0, attack, peak, dur); s.connect(f); f.connect(g); g.connect(SND.master); s.start(t0, Math.random() * .8); s.stop(t0 + dur + .05); }
export const sfx = {
  step(surf) { const v = .3, p = .85 + Math.random() * .3;   // 2026-12-17: daha yumuşak, alçak, her adım biraz farklı
    if (surf === 'wood') { tone('sine', 0, .07, .1 * v, (f, t) => { f.setValueAtTime(125 * p, t); f.exponentialRampToValueAtTime(80 * p, t + .06); }); burst(.04, .03 * v, 'lowpass', 700 * p, .8); }
    else if (surf === 'kar') { burst(.11, .05 * v, 'bandpass', 2300 * p, 1.1, 0, .02); burst(.06, .03 * v, 'highpass', 3600 * p, .7, .05, .01); }
    else if (surf === 'sand') burst(.08, .045 * v, 'bandpass', 1500 * p, .6, 0, .015);
    else if (surf === 'grass') burst(.07, .035 * v, 'lowpass', 900 * p, .7, 0, .012);
    else if (surf === 'room') burst(.05, .03 * v, 'lowpass', 600 * p, .7, 0, .006);
    else if (surf === 'asphalt') burst(.045, .05 * v, 'lowpass', 1200 * p, .8, 0, .004);
    else burst(.04, .055 * v, 'lowpass', 1500 * p, .9, 0, .003); },                                   // taş / kaldırım
  wave(v) { burst(3.2, .05 * v, 'lowpass', 520, .7, 0, 1.3); burst(2.2, .025 * v, 'bandpass', 1500, .6, .9, .9); },   // tek dalga: gelir, köpürür, çekilir
  meow(v = 1) { tone('sawtooth', 0, .75, .14 * v, (f, t) => { f.setValueAtTime(480, t); f.linearRampToValueAtTime(740, t + .2); f.linearRampToValueAtTime(560, t + .45); f.linearRampToValueAtTime(420, t + .72); }, ['bandpass', 1100, 1.6]); },
  chirp(v = 1) { for (let i = 0; i < 3; i++) tone('sine', 0, .09, .08 * v, (f, t) => { f.setValueAtTime(3300, t); f.exponentialRampToValueAtTime(4600, t + .07); }, null, i * .12); },
  gull(v = 1) { tone('sine', 0, .5, .045 * v, (f, t) => { f.setValueAtTime(1550, t); f.exponentialRampToValueAtTime(900, t + .45); }); },
  moo(v = 1) { tone('sawtooth', 0, 1.5, .13 * v, (f, t) => { f.setValueAtTime(140, t); f.linearRampToValueAtTime(118, t + .5); f.linearRampToValueAtTime(96, t + 1.4); }, ['lowpass', 520, .8]); },
  cluck(v = 1) { for (let i = 0; i < 3; i++) tone('square', 0, .07, .045 * v, (f, t) => { f.setValueAtTime(760, t); f.exponentialRampToValueAtTime(480, t + .06); }, ['bandpass', 1300, 2], i * .14 + Math.random() * .06); },
  cricket(v = 1) { const f0 = 4200 + Math.random() * 600; for (let i = 0; i < 3; i++) tone('sine', 0, .035, .025 * v, (f, t) => f.setValueAtTime(f0, t), null, i * .055); },
  trill(v = 1) { const base = 2400 + Math.random() * 1800, n = 4 + Math.floor(Math.random() * 6), up = Math.random() < .5;
    for (let i = 0; i < n; i++) { const f0 = base * (1 + (up ? i : n - i) * .045) * (1 + (Math.random() - .5) * .08); tone('sine', 0, .07, .045 * v, (f, t) => { f.setValueAtTime(f0, t); f.exponentialRampToValueAtTime(f0 * 1.18, t + .06); }, null, i * (.07 + Math.random() * .03)); } },
  sparrow(v = 1) { for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) tone('triangle', 0, .05, .035 * v, (f, t) => { f.setValueAtTime(5200, t); f.exponentialRampToValueAtTime(3600, t + .045); }, null, i * .11 + Math.random() * .05); },
  rooster(v = 1) { const seg = [[520, .14], [640, .18], [700, .5], [560, .35]]; let d = 0; for (const [f0, dur] of seg) { tone('sawtooth', 0, dur, .06 * v, (f, t) => { f.setValueAtTime(f0, t); f.linearRampToValueAtTime(f0 * 1.06, t + dur * .6); f.linearRampToValueAtTime(f0 * .92, t + dur); }, ['bandpass', 1400, 1.4], d); d += dur * .9; } },
  bark(v = 1) { for (let i = 0; i < 2; i++) { tone('sawtooth', 0, .12, .05 * v, (f, t) => { f.setValueAtTime(380, t); f.exponentialRampToValueAtTime(220, t + .1); }, ['lowpass', 900, 1.2], i * .22); burst(.08, .03 * v, 'bandpass', 900, 1, i * .22); } },
  chime(v = 1) { const notes = [1318, 1568, 1760, 2093, 2349]; for (let i = 0; i < 3; i++) { const f0 = notes[Math.floor(Math.random() * notes.length)]; tone('sine', 0, 1.4, .02 * v, (f, t) => f.setValueAtTime(f0, t), null, i * (.25 + Math.random() * .3)); } },
  ding() { tone('sine', 0, .6, .06, (f, t) => f.setValueAtTime(1320, t)); tone('sine', 0, .5, .03, (f, t) => f.setValueAtTime(1980, t), null, .02); },
  clink() { tone('sine', 0, .25, .05, (f, t) => f.setValueAtTime(2900, t)); tone('sine', 0, .2, .03, (f, t) => f.setValueAtTime(4100, t), null, .05); },
  purr() { for (let i = 0; i < 8; i++) burst(.07, .05, 'lowpass', 180, 1, i * .09, .02); },
  plop(v = 1) { tone('sine', 0, .12, .07 * v, (f, t) => { f.setValueAtTime(900, t); f.exponentialRampToValueAtTime(300, t + .1); }); burst(.08, .03 * v, 'bandpass', 2000, 1); },
  bell() { for (let i = 0; i < 2; i++) { tone('sine', 0, .5, .05, (f, t) => f.setValueAtTime(2100, t), null, i * .16); tone('sine', 0, .4, .025, (f, t) => f.setValueAtTime(3150, t), null, i * .16); } },
  door() { burst(.06, .04, 'bandpass', 700, 1.2); tone('sine', 0, .08, .03, (f, t) => { f.setValueAtTime(160, t); f.exponentialRampToValueAtTime(90, t + .07); }, null, .02); },
  horn() { tone('triangle', 0, .32, .022, (f, t) => f.setValueAtTime(415, t), ['lowpass', 1200, 1]); tone('triangle', 0, .32, .018, (f, t) => f.setValueAtTime(523, t), ['lowpass', 1200, 1]); },
  owl(v = 1) { tone('sine', 0, .4, .05 * v, (f, t) => { f.setValueAtTime(390, t); f.linearRampToValueAtTime(350, t + .35); }); tone('sine', 0, .6, .05 * v, (f, t) => { f.setValueAtTime(380, t); f.linearRampToValueAtTime(330, t + .5); }, null, .55); }
};
