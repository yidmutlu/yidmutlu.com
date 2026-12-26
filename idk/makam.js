// makam audi'si: dönen ve direksiyonla kıvrılan tekerlek, sinyal (arkada akan), dörtlü, fren ve geri lambası, açılan bagaj. gövdesi index.html'de.
// araba +x'e bakar; s = -1 sol, 1 sağ. durum kodu: 1 sol, 2 sağ, 3 dörtlü, +4 bagaj açık; 'car' mesajında l olarak öbür oyunculara gider
export function makamKur(K) {
  const { THREE, A, M, bake, burst, sfx, silver, chrome } = K, S = { isik: 0, bagaj: false, kaput: false, kac: 0, aci: 0, faz: 0, son: 0, don: false, sen: false, hiz: 0, tek: 0, x: 0, z: 0, ry: 0, st: 0, fren: 0 };
  const kut = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? M(m) : m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; }, isik = (c) => new THREE.MeshBasicMaterial({ color: c });
  const kalip = (g, pts, depth, c, z = 0) => { const sh = new THREE.Shape(); pts.forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]))); sh.closePath(); const q = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); q.translate(0, 0, z - depth / 2); const o = new THREE.Mesh(q, M(c)); o.castShadow = o.receiveShadow = true; g.add(o); };

  // tekerlekler
  const TEK = []; for (const x of [2.05, -2.05]) for (const s of [-1, 1]) { const g = new THREE.Group(), sil = (r, h, c, z, n) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), M(c)); o.rotation.x = Math.PI / 2; o.position.z = z * s; o.castShadow = true; g.add(o); }; sil(.54, .34, '#1b1b1e', 0, 14); sil(.39, .05, '#c9ccd1', .18, 14); for (let k = 0; k < 5; k++) kut(g, .06, .66, .03, '#7d838a', 0, 0, s * .21).rotation.z = k * Math.PI / 5; sil(.08, .07, '#3a3d44', .22, 8); g.position.set(x, .54, s * 1.12); g.rotation.order = 'YXZ'; bake(g); A.add(g); TEK.push({ g, on: x > 0 }); }

  // bagaj: gövdenin arkası oyuk, yanlar ve stop köşeleri gövdede kalır, kapak menteşeden açılır
  for (const s of [-1, 1]) { kalip(A, [[-2.1, .5], [-2.1, 1.3], [-2.65, 1.24], [-3.26, 1.08], [-3.32, .7], [-3.3, .5]], .15, silver, s * 1.175); kut(A, .16, .3, .5, silver, -3.2, .92, s * .87); }
  kut(A, 1.12, .04, 2.18, '#26272c', -2.65, .62, 0); kut(A, .04, .66, 2.18, '#1f2025', -2.12, .95, 0);
  const ic = new THREE.Group(); kut(ic, .62, .42, .95, '#7a4a2e', -2.62, .85, -.42); kut(ic, .64, .06, .97, '#5a3420', -2.62, .87, -.42); kut(ic, .1, .06, .26, '#c9a26a', -2.62, 1.08, -.42); kut(ic, .4, .3, .4, '#c4262e', -2.6, .79, .5); kut(ic, .3, .06, .06, '#f2f2f0', -2.6, .96, .5); bake(ic); A.add(ic);   // valiz ve ilk yardım çantası
  const KP = new THREE.Group(); KP.position.set(-2.1, 1.3, 0); { const q = new THREE.Group(); q.position.set(2.1, -1.3, 0); kalip(q, [[-2.1, 1.31], [-2.65, 1.25], [-3.27, 1.09], [-3.27, 1.02], [-2.65, 1.18], [-2.1, 1.24]], 2.18, silver); kut(q, .07, .32, 1.22, silver, -3.27, .94, 0); for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.06, .014, 5, 12), M(chrome)); r.rotation.y = Math.PI / 2; r.position.set(-3.32, .92, -.17 + i * .11); q.add(r); } bake(q); KP.add(q); }
  const tl = isik('#8a1f22'); kut(KP.children[0], .06, .07, 1.22, tl, -3.3, 1.04, 0); A.add(KP);
  const lamba = isik('#fff2cf'); const il = kut(A, .04, .06, .34, lamba, -2.16, 1.14, 0); il.castShadow = false;

  const MO = K.arac.kaput(null, { U: [[3.3, .32], [3.32, .62], [3.28, .98], [2.9, 1.1], [1.6, 1.3], [-2.1, 1.3]], W: 2.5, col: silver, xk: 1.64, fs: 1.04, dip: .56, et: .2 }); bake(MO.sab); bake(MO.ic); A.add(MO.sab, MO.ic, MO.g);   // motor kaputu

  // lambalar
  for (const s of [-1, 1]) kut(A, .08, .17, .52, tl, -3.29, 1, s * .88);
  const geriM = isik('#8f949a'); for (const s of [-1, 1]) kut(A, .07, .08, .24, geriM, -3.32, .83, s * .82);
  const hc = document.createElement('canvas'); hc.width = hc.height = 32; { const c = hc.getContext('2d'), g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,170,40,.95)'); g.addColorStop(.35, 'rgba(255,140,20,.4)'); g.addColorStop(1, 'rgba(255,120,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 32, 32); }
  const hm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false });
  const YAN = [-1, 1].map((s) => { const on = isik('#e6ebf2'), ay = isik('#c4c8cd'), ar = [0, 1, 2].map((i) => { const m = isik('#5a1518'); kut(A, .06, .13, .19, m, -3.335, .95, s * (.7 + i * .19)); return m; }); kut(A, .08, .07, .5, on, 3.31, .9, s * .9); kut(A, .08, .08, .2, ay, 1.62, 1.38, s * 1.4); const h = [[3.45, .92, .95], [-3.5, .97, .9]].map(([x, y, z]) => { const q = new THREE.Sprite(hm); q.position.set(x, y, s * z); q.scale.setScalar(1.3); q.visible = false; A.add(q); return q; }); return { on, ay, ar, h }; });
  A.traverse((o) => { if (o.isMesh && o.material.isMeshBasicMaterial) o.castShadow = false; });

  const kod = () => S.isik + (S.bagaj ? 4 : 0) + (S.kaput ? 8 : 0), AMB = '#ffa51e', renk = new THREE.Color(), kir = new THREE.Color('#ff3a3a');
  const api = { S, kod, hm, kaput() { S.kaput = !S.kaput; K.arac.kapakSes(S.kaput); K.gonder(); }, sinyal(n) { S.isik = S.isik === n ? 0 : n; S.faz = 0; S.don = false; K.gonder(); }, bagaj() { S.bagaj = !S.bagaj; S.bagaj ? (burst(.05, .05, 'bandpass', 900, 1.2), burst(.3, .02, 'lowpass', 500, .7, .06, .1)) : setTimeout(() => { burst(.09, .11, 'lowpass', 260, 1); sfx.door(); }, 330); K.gonder(); },
    al(q) { if (!Number.isInteger(q) || q < 0 || q > 15) return; if ((q & 3) !== S.isik) { S.isik = q & 3; S.faz = 0; } S.bagaj = !!(q & 4); S.kaput = !!(q & 8); },
    // sur: sen mi sürüyorsun, st: direksiyon, gaz: -1..1, gece: 0..1, yakin: sesi duyacak kadar yakın mı
    tick(dt, sur, st, gaz, gece, yakin) {
      const p = A.position, dx = p.x - S.x, dz = p.z - S.z, ry = A.rotation.y, yol = Math.hypot(dx, dz) < 30 ? dx * Math.cos(ry) - dz * Math.sin(ry) : 0, v = yol / Math.max(dt, .001), iv = (v - S.hiz) / Math.max(dt, .001); let dr = Math.atan2(Math.sin(ry - S.ry), Math.cos(ry - S.ry)); S.x = p.x; S.z = p.z; S.ry = ry; S.hiz += (v - S.hiz) * Math.min(1, dt * 12);
      S.st += ((sur ? st : Math.max(-1, Math.min(1, Math.abs(v) > 2 ? -dr / Math.max(dt, .001) * .5 : 0))) - S.st) * Math.min(1, dt * 14); S.tek = (S.tek - yol / .65) % (Math.PI * 2); for (const q of TEK) { q.g.rotation.z = S.tek; if (q.on) q.g.rotation.y = -S.st * .42 / (1 + Math.abs(S.hiz) * .03); }
      S.fren = sur ? (gaz < -.1 && S.hiz > .5 ? 1 : 0) : Math.max(0, S.fren - dt * 3 + (iv * Math.sign(v) < -14 ? dt * 12 : 0)); tl.color.copy(renk.set('#8a1f22').lerp(kir, gece * .55)); if (S.fren > .4) tl.color.set('#ff1c1c'); geriM.color.set(S.hiz < -.5 ? '#ffffff' : '#8f949a');
      if (sur && S.bagaj && Math.abs(S.hiz) > 12) api.bagaj();   // yola çıkınca kapak kapanır, görüşü kapatmaz
      if (sur && S.kaput && Math.abs(S.hiz) > 12) api.kaput(); S.kac += ((S.kaput ? 1 : 0) - S.kac) * (1 - Math.exp(-dt * (S.kaput ? 5 : 9))); MO.g.rotation.z = S.kac; MO.ic.visible = S.kac > .03;
      S.aci += ((S.bagaj ? 1.12 : 0) - S.aci) * (1 - Math.exp(-dt * (S.bagaj ? 5 : 9))); KP.rotation.z = -S.aci; il.visible = ic.visible = S.aci > .04;
      // dönüş bitince sinyal kendi kapanır; arabadan inince sinyal söner, dörtlü ve bagaj kalır
      if (sur && S.isik && S.isik < 3) { const y = S.isik === 1 ? -st : st; if (y > .5) S.don = true; else if (S.don && y < .12) { S.isik = 0; S.don = false; K.gonder(); } } if (S.sen && !sur && S.isik && S.isik < 3) { S.isik = 0; K.gonder(); } S.sen = sur;
      S.faz = S.isik ? S.faz + dt * 1.45 : 0; const f = S.faz % 1, yan = S.isik > 0 && f < .56; if (yan !== S.son) { S.son = yan; if (yakin && (S.isik || !yan)) burst(.014, yan ? .05 : .035, 'bandpass', yan ? 2600 : 1900, 2.5); }
      YAN.forEach((q, j) => { const a = yan && (S.isik === 3 || S.isik === j + 1); q.on.color.set(a ? AMB : '#e6ebf2'); q.ay.color.set(a ? AMB : '#c4c8cd'); q.ar.forEach((m, i) => m.color.set(a && f > i * .09 ? AMB : S.fren > .4 ? '#ff1c1c' : '#5a1518')); for (const h of q.h) h.visible = a; }); return yan; } };
  return api;
}

// eskort: trafik polisi ve iki siyah araç, aralıklı ve çapraz. audi'nin geçtiği yolu tutar, her araç bu yolun üstünde kendi aralığında durur; bu yüzden her hızda yetişir.
// KR: { v: araç, b, l: geniş yolda geride ve yanda kaç birim, tek: dar yolda kaç birim geride, ev: [x, z, ry], yol: evden çıkış noktaları }
export function eskortKur(K) {
  const { audi, KR, H, iskele, dolu, genis, yaya, yer } = K, T = [], S = { spd: 0, x: audi.position.x, z: audi.position.z }, top = (o, a) => Math.atan2(Math.sin(a - o), Math.cos(a - o)), AX = Math.abs;
  for (const k of KR) Object.assign(k, { on: false, e: null, adim: -1, ara: 0, don: null, w: 0 });
  // yolun üstünde, audi'den b birim geride: [x, z, yön x, yön z]
  function ornek(b) { let a = [audi.position.x, audi.position.z]; for (let i = T.length - 1; i >= 0; i--) { const q = T[i], d = Math.hypot(a[0] - q[0], a[1] - q[1]); if (d > 1e-4) { if (b <= d) { const m = b / d; return [a[0] + (q[0] - a[0]) * m, a[1] + (q[1] - a[1]) * m, (a[0] - q[0]) / d, (a[1] - q[1]) / d]; } b -= d; } a = q; } return null; }
  function oturt(k, dt, ry, hiz) { const g = k.v.g, P = g.position, y = (x, z) => Math.max(0, H(x, z)) + (iskele(x, z) ? .4 : 0); g.rotation.y += top(g.rotation.y, ry) * Math.min(1, dt * hiz); const c = Math.cos(g.rotation.y), s = -Math.sin(g.rotation.y), f = y(P.x + c * 2.4, P.z + s * 2.4), r = y(P.x - c * 2.4, P.z - s * 2.4); P.y = Math.max(y(P.x, P.z), (f + r) / 2); g.rotation.x = 0; g.rotation.z = Math.atan2(f - r, 4.8); }
  // öndeki sıradaki araca çok yaklaşacaksa bekler (en çok 2,5 sn), birbirlerine girmezler
  function yakin(k, dt, nx, nz) { const P = k.v.g.position; for (const o of KR) { if (o === k) break; if (!o.on || dolu(o.v)) continue; const q = o.v.g.position, d = Math.hypot(nx - q.x, nz - q.z); if (d < 9.5 && d < Math.hypot(P.x - q.x, P.z - q.z) - 1e-4 && (k.dur = (k.dur || 0) + dt) < 2.5) return true; } k.dur = Math.max(0, (k.dur || 0) - dt * .5); return false; }
  function git(k, dt, x, z, hiz, yon) { const P = k.v.g.position, dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz), m = Math.min(d, hiz * dt); if (d > .01) { if (yakin(k, dt, P.x + dx / d * m, P.z + dz / d * m)) return false; P.x += dx / d * m; P.z += dz / d * m; oturt(k, dt, yon !== undefined ? yon : d > .6 ? Math.atan2(-dz, dx) : k.v.g.rotation.y, 9); } return d - m < .4; }
  return { T, S, KR,
    // araba çağrılınca: sığan araç arkada bekler, sığmayan yola çıkınca yetişir
    cagir(bos) { T.length = 0; S.x = audi.position.x; S.z = audi.position.z; const ry = audi.rotation.y, c = Math.cos(ry), s = -Math.sin(ry); for (const k of KR) { if (dolu(k.v)) continue; k.on = true; k.e = null; k.adim = -1; k.don = null; for (const [b, l] of [[k.tek, 0], [k.b, k.l], [k.b, -k.l]]) { const x = S.x - c * b - s * l, z = S.z - s * b + c * l; if (bos(k.v, x, z, ry)) { k.v.g.position.set(x, 0, z); k.v.g.rotation.y = ry; k.v.target = null; oturt(k, 1, ry, 1); break; } } } },
    tick(dt) {
      const A = audi.position, dx = A.x - S.x, dz = A.z - S.z, mv = Math.hypot(dx, dz), ry = audi.rotation.y, fx = Math.cos(ry), fz = -Math.sin(ry); S.x = A.x; S.z = A.z; S.spd += (Math.min(160, mv / Math.max(dt, .001)) - S.spd) * Math.min(1, dt * 6); if (mv > 45) { T.length = 0; S.spd = 0; }
      const park = yer(A.x, A.z); if (park) T.length = 0; else { if (dx * fx + dz * fz < -1e-4) while (T.length > 1 && (T[T.length - 1][0] - A.x) * fx + (T[T.length - 1][1] - A.z) * fz > 0) T.pop(); const L = T[T.length - 1]; if (!L || Math.hypot(A.x - L[0], A.z - L[1]) > .6) T.push([A.x, A.z]); if (T.length > 170) T.shift(); }
      const gen = genis(A.x, A.z);
      for (const k of KR) { const v = k.v, P = v.g.position; if (dolu(v)) { k.e = null; k.adim = -1; k.don = null; k.on = true; continue; }
        if (park) { k.e = null; k.adim = -1; if (!k.on) continue; v.target = null; if (!k.don) { k.bek = KR.indexOf(k) * 1.4; k.don = [...(P.z > -8 && k.yol ? [...k.yol].reverse() : []), k.ev]; } if (k.bek > 0) { k.bek -= dt; continue; } const h = k.don[0]; if (k.don.length > 1 ? git(k, dt, h[0], h[1], 24) : git(k, dt, h[0], h[1], 9, k.ev[2])) {   // yerine geri geri girer
          if (k.don.length > 1) k.don.shift(); else { v.g.rotation.y += top(v.g.rotation.y, k.ev[2]) * Math.min(1, dt * 4); if (AX(top(v.g.rotation.y, k.ev[2])) < .01) { k.on = false; k.don = null; } } } continue; }
        k.don = null; k.ara += (Math.min(2.5, S.spd * .03) - k.ara) * Math.min(1, dt * 1.8);   // hızlanınca aralık açılır, yavaşlayınca kapanır
        const n0 = ornek(k.tek + k.ara), duz = gen && n0 && genis(n0[0], n0[1]) && AX(n0[2]) > .97 && AX(fx) > .97 && n0[2] * fx > 0; k.w += ((duz ? 1 : 0) - k.w) * Math.min(1, dt * (duz ? 1.2 : 5));   // yalnız düz ve geniş yolda çapraz, dönüşte tek sıra
        const w = k.w, n = ornek(k.tek + (k.b - k.tek) * w + k.ara); if (!n) { k.e = null; continue; }   // audi daha yeni kalktı: bekler
        v.target = null;
        if (!k.on) { k.on = true; k.adim = k.yol && Math.hypot(P.x - k.ev[0], P.z - k.ev[1]) < 12 ? 0 : -1; k.bek = KR.indexOf(k) * .7; }
        if (k.bek > 0) { k.bek -= dt; k.e = null; continue; }   // sırayla çıkarlar
        if (k.adim >= 0) { const h = k.yol[k.adim]; if (git(k, dt, h[0], h[1], 34 + S.spd * .3) && ++k.adim >= k.yol.length) k.adim = -1; k.e = null; continue; }
        let x = n[0] - n[3] * k.l * w, z = n[1] + n[2] * k.l * w; if (gen) z += ((n[1] < 30.5 ? Math.min(27.8, Math.max(14.2, z)) : Math.max(33.2, Math.min(46.8, z))) - z) * w;
        if (!k.e) k.e = [P.x - x, P.z - z]; let u = Math.hypot(k.e[0], k.e[1]); if (u > 190) { k.e = [T[0][0] - x, T[0][1] - z]; u = Math.hypot(k.e[0], k.e[1]); }
        if (u > 2 && S.spd < 9 && yaya(P.x + Math.cos(v.g.rotation.y) * 4, P.z - Math.sin(v.g.rotation.y) * 4)) { k.e = null; continue; }   // yolda biri varsa bekler
        if (u > .01) { const m = Math.max(0, u - (20 + u * .9) * dt) / u, ex = k.e[0] * m, ez = k.e[1] * m; if (u > 1.5 && yakin(k, dt, x + ex, z + ez)) { k.e = null; continue; } k.e = [ex, ez]; } const ox = P.x, oz = P.z; P.x = x + k.e[0]; P.z = z + k.e[1]; const gx = P.x - ox, gz = P.z - oz; oturt(k, dt, u > 3 && Math.hypot(gx, gz) > dt * 2 ? Math.atan2(-gz, gx) : Math.atan2(-n[3], n[2]), 10); }
      for (const k of KR) if (k.cakar) k.cakar.visible = k.on; } };
}
