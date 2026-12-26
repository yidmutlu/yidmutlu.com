// makam audi'si: dönen ve direksiyonla kıvrılan tekerlek, sinyal (arkada akan), dörtlü, fren ve geri lambası, açılan bagaj. gövdesi index.html'de.
// araba +x'e bakar; s = -1 sol, 1 sağ. durum kodu: 1 sol, 2 sağ, 3 dörtlü, +4 bagaj açık; 'car' mesajında l olarak öbür oyunculara gider
export function makamKur(K) {
  const { THREE, A, M, bake, burst, sfx, silver, chrome } = K, S = { isik: 0, bagaj: false, aci: 0, faz: 0, son: 0, don: false, sen: false, hiz: 0, tek: 0, x: 0, z: 0, ry: 0, st: 0, fren: 0 };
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

  // lambalar
  for (const s of [-1, 1]) kut(A, .08, .17, .52, tl, -3.29, 1, s * .88);
  const geriM = isik('#8f949a'); for (const s of [-1, 1]) kut(A, .07, .08, .24, geriM, -3.32, .83, s * .82);
  const hc = document.createElement('canvas'); hc.width = hc.height = 32; { const c = hc.getContext('2d'), g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,170,40,.95)'); g.addColorStop(.35, 'rgba(255,140,20,.4)'); g.addColorStop(1, 'rgba(255,120,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 32, 32); }
  const hm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false });
  const YAN = [-1, 1].map((s) => { const on = isik('#e6ebf2'), ay = isik('#c4c8cd'), ar = [0, 1, 2].map((i) => { const m = isik('#5a1518'); kut(A, .06, .13, .19, m, -3.335, .95, s * (.7 + i * .19)); return m; }); kut(A, .08, .07, .5, on, 3.31, .9, s * .9); kut(A, .08, .08, .2, ay, 1.62, 1.38, s * 1.4); const h = [[3.45, .92, .95], [-3.5, .97, .9]].map(([x, y, z]) => { const q = new THREE.Sprite(hm); q.position.set(x, y, s * z); q.scale.setScalar(1.3); q.visible = false; A.add(q); return q; }); return { on, ay, ar, h }; });
  A.traverse((o) => { if (o.isMesh && o.material.isMeshBasicMaterial) o.castShadow = false; });

  const kod = () => S.isik + (S.bagaj ? 4 : 0), AMB = '#ffa51e', renk = new THREE.Color(), kir = new THREE.Color('#ff3a3a');
  const api = { S, kod, sinyal(n) { S.isik = S.isik === n ? 0 : n; S.faz = 0; S.don = false; K.gonder(); }, bagaj() { S.bagaj = !S.bagaj; S.bagaj ? (burst(.05, .05, 'bandpass', 900, 1.2), burst(.3, .02, 'lowpass', 500, .7, .06, .1)) : setTimeout(() => { burst(.09, .11, 'lowpass', 260, 1); sfx.door(); }, 330); K.gonder(); },
    al(q) { if (!Number.isInteger(q) || q < 0 || q > 7) return; if ((q & 3) !== S.isik) { S.isik = q & 3; S.faz = 0; } S.bagaj = q > 3; },
    // sur: sen mi sürüyorsun, st: direksiyon, gaz: -1..1, gece: 0..1, yakin: sesi duyacak kadar yakın mı
    tick(dt, sur, st, gaz, gece, yakin) {
      const p = A.position, dx = p.x - S.x, dz = p.z - S.z, ry = A.rotation.y, yol = Math.hypot(dx, dz) < 30 ? dx * Math.cos(ry) - dz * Math.sin(ry) : 0, v = yol / Math.max(dt, .001), iv = (v - S.hiz) / Math.max(dt, .001); let dr = Math.atan2(Math.sin(ry - S.ry), Math.cos(ry - S.ry)); S.x = p.x; S.z = p.z; S.ry = ry; S.hiz += (v - S.hiz) * Math.min(1, dt * 12);
      S.st += ((sur ? st : Math.max(-1, Math.min(1, Math.abs(v) > 2 ? -dr / Math.max(dt, .001) * .5 : 0))) - S.st) * Math.min(1, dt * 14); S.tek = (S.tek - yol / .65) % (Math.PI * 2); for (const q of TEK) { q.g.rotation.z = S.tek; if (q.on) q.g.rotation.y = -S.st * .42 / (1 + Math.abs(S.hiz) * .03); }
      S.fren = sur ? (gaz < -.1 && S.hiz > .5 ? 1 : 0) : Math.max(0, S.fren - dt * 3 + (iv * Math.sign(v) < -14 ? dt * 12 : 0)); tl.color.copy(renk.set('#8a1f22').lerp(kir, gece * .55)); if (S.fren > .4) tl.color.set('#ff1c1c'); geriM.color.set(S.hiz < -.5 ? '#ffffff' : '#8f949a');
      if (sur && S.bagaj && Math.abs(S.hiz) > 12) api.bagaj();   // yola çıkınca kapak kapanır, görüşü kapatmaz
      S.aci += ((S.bagaj ? 1.12 : 0) - S.aci) * (1 - Math.exp(-dt * (S.bagaj ? 5 : 9))); KP.rotation.z = -S.aci; il.visible = ic.visible = S.aci > .04;
      // dönüş bitince sinyal kendi kapanır; arabadan inince sinyal söner, dörtlü ve bagaj kalır
      if (sur && S.isik && S.isik < 3) { const y = S.isik === 1 ? -st : st; if (y > .5) S.don = true; else if (S.don && y < .12) { S.isik = 0; S.don = false; K.gonder(); } } if (S.sen && !sur && S.isik && S.isik < 3) { S.isik = 0; K.gonder(); } S.sen = sur;
      S.faz = S.isik ? S.faz + dt * 1.45 : 0; const f = S.faz % 1, yan = S.isik > 0 && f < .56; if (yan !== S.son) { S.son = yan; if (yakin && (S.isik || !yan)) burst(.014, yan ? .05 : .035, 'bandpass', yan ? 2600 : 1900, 2.5); }
      YAN.forEach((q, j) => { const a = yan && (S.isik === 3 || S.isik === j + 1); q.on.color.set(a ? AMB : '#e6ebf2'); q.ay.color.set(a ? AMB : '#c4c8cd'); q.ar.forEach((m, i) => m.color.set(a && f > i * .09 ? AMB : S.fren > .4 ? '#ff1c1c' : '#5a1518')); for (const h of q.h) h.visible = a; }); return yan; } };
  return api;
}
