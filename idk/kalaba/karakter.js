// kasabadan (idk/index.html) aynen alınan figürler: üreten _arsiv/kalaba/karakter-yap.js
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export function karakterler(scene, M, GLOW, pick, canvasTex) {
const player = { name: '', female: false, look: 0, acc: '', kaymakam: false };
const bayrak = canvasTex(120, 80, (g) => { g.fillStyle = '#d0202a'; g.fillRect(0, 0, 120, 80); g.fillStyle = '#fff'; g.beginPath(); g.arc(44, 40, 20, 0, 7); g.fill(); g.fillStyle = '#d0202a'; g.beginPath(); g.arc(49, 40, 16, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4 : 10, a = i * Math.PI / 5 + Math.PI; g.lineTo(72 + Math.cos(a) * r, 40 + Math.sin(a) * r); } g.fill(); });
function figure(body, legs, skin = '#d9a882', hair = '#2b2321', detail, x = {}, parent = scene) {
  const g = new THREE.Group(), add = (w, h, d, c, px, py, pz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(px, py + h / 2, pz); m.castShadow = true; g.add(m); return m; };
  const pivot = (m) => { const hh = m.geometry.parameters.height; m.geometry.translate(0, -hh / 2, 0); m.position.y += hh / 2; return m; };
  const lL = pivot(add(.32, .92, .32, legs, -.19, 0, 0)), lR = pivot(add(.32, .92, .32, legs, .19, 0, 0));
  add(x.female ? .78 : .84, 1.02, .5, body, 0, .9, 0);
  if (x.female && !x.suit) add(.9, .5, .56, legs, 0, .72, 0);                                     // etek
  const aL = pivot(add(.22, .88, .24, body, -.54, .98, 0)), aR = pivot(add(.22, .88, .24, body, .54, .98, 0));
  add(.58, .58, .54, skin, 0, 1.92, 0);
  if (x.acc === 'scarf') { add(.66, .7, .6, hair, 0, 1.86, -.06); add(.66, .18, .08, hair, 0, 2.32, .27);                    // başörtüsü (yüz önde kalır, çakışma yok)
    if (x.scarf2) { add(.67, .05, .61, x.scarf2, 0, 2.2, -.06); add(.3, .3, .04, x.scarf2, 0, 1.6, -.38); } }                   // yemeni deseni / bağ
  else {
    add(.64, .2, .56, hair, 0, 2.4, -.03); add(.6, x.female ? .95 : .45, .16, hair, 0, x.female ? 1.5 : 1.98, -.27);
    if (x.female) { add(.1, .7, .4, hair, -.335, 1.6, -.08); add(.1, .7, .4, hair, .335, 1.6, -.08); }
    if (x.fringe) add(.5, .12, .06, hair, 0, 2.36, .27);                                                                       // perçem
    if (!x.female) for (const sd of [-1, 1]) add(.07, .34, .44, hair, sd * .32, 2.1, -.06);                                   // kısa yan saç
    if (x.curly) for (let i = 0; i < 12; i++) { const a = -.24 + (i % 4) * .16, b = -.24 + Math.floor(i / 4) * .2; add(.19, .16, .19, hair, a, 2.55 + (i % 3) * .03, b); }
    if (x.bun) add(.3, .28, .26, hair, 0, 2.32, -.4);                                                                          // topuz
    if (x.halfup) { add(.5, .14, .2, hair, 0, 2.3, -.36); add(.6, .9, .14, hair, 0, 1.25, -.3); }                                // yarım toplu uzun saç
  }
  if (x.stubble) add(.5, .16, .04, x.stubble, 0, 1.92, .27);                                                                   // sakal gölgesi
  if (x.beard) { add(.56, .26, .06, x.beard, 0, 1.9, .26); add(.07, .3, .5, x.beard, -.29, 1.92, 0); add(.07, .3, .5, x.beard, .29, 1.92, 0); }
  if (x.mustache) add(.3, .07, .04, x.mustache, 0, 2.02, .28);
  if (x.earring) add(.05, .08, .05, '#e8e4dc', .31, 1.98, .05);
  if (x.necklace) add(.3, .03, .04, x.necklace, 0, 1.82, .27);
  if (x.kasket) { add(.66, .18, .62, x.kasket, 0, 2.42, -.02); add(.6, .05, .3, x.kasket, 0, 2.44, .4); }                        // kasket
  if (x.vest) { add(x.female ? .82 : .88, .82, .2, x.vest, 0, 1.08, .2); add(x.female ? .82 : .88, .82, .2, x.vest, 0, 1.08, -.2); }   // yelek / hırka
  if (x.pattern) for (let i = 0; i < 6; i++) add(.1, .1, .03, x.pattern, -.3 + (i % 3) * .3, 1.2 + Math.floor(i / 3) * .4, .29);  // hırka deseni
  if (x.stripes) for (const s of [-1, 1]) add(.06, .5, .26, x.stripes, s * .55, 1.38, 0);                                     // forma omuz şeritleri
  if (x.bag) { add(.06, .9, .04, x.bag, .2, 1.1, .27); add(.3, .34, .14, x.bag, .46, .95, .1); }                              // omuz çantası
  if (detail) { add(.09, .09, .04, '#1d1820', -.13, 2.12, .28); add(.09, .09, .04, '#1d1820', .13, 2.12, .28); add(.3, .1, .4, '#1d1820', -.19, 0, .05); add(.3, .1, .4, '#1d1820', .19, 0, .05); }
  if (x.elci) { add(.62, .3, .3, hair, 0, 2.36, -.38); add(.56, .06, .05, '#f1ece2', 0, 1.82, .27); add(.3, .5, .05, '#f4f1ea', 0, 1.35, .26); add(.12, .12, .07, '#c8a03a', .24, 1.7, .27); add(.1, .07, .07, '#c8443a', -.24, 1.72, .27); }   // bluz, altın broş, bayrak rozeti
  if (x.suit) { add(.28, .66, .05, '#f4f1ea', 0, 1.3, .26); add(.1, .52, .06, '#9e2a2a', 0, 1.36, .29); add(.22, .14, .06, '#f4f1ea', 0, 1.82, .27); }
  if (x.suit) { const k = '#121115', k2 = '#25232a'; add(.74, .2, .68, k, 0, 1.76, 0); add(.68, .08, .72, k2, 0, 1.83, .01); add(.6, .1, .2, k, 0, 1.94, -.28);   // kaymakamın siyah kaşmir atkısı: boyna dolanır, iki ucu önden sarkar
    for (const [s, y] of [[-1, .98], [1, 1.1]]) { add(.2, 1.8 - y, .07, k, s * .27, y, .3); add(.04, 1.76 - y, .02, k2, s * .27, y, .34); for (const q of [-.07, 0, .07]) add(.035, .1, .04, k2, s * .27 + q, y - .1, .3); } }
  if (x.acc === 'cap') { add(.66, .24, .62, '#c8443a', 0, 2.42, -.02); add(.6, .06, .34, '#c8443a', 0, 2.42, .42); }
  if (x.acc === 'beanie') add(.68, .34, .64, '#3f6a4a', 0, 2.36, -.02);
  if (x.acc === 'glasses') { const fc = x.frames || '#1d1820';
    if (x.frames) { for (const sx of [-.14, .14]) { add(.2, .025, .03, fc, sx, 2.2, .295); add(.2, .025, .03, fc, sx, 2.07, .295); add(.025, .13, .03, fc, sx - .1, 2.07, .295); add(.025, .13, .03, fc, sx + .1, 2.07, .295); } add(.08, .025, .03, fc, 0, 2.17, .295); }   // ince, normal gözlük
    else { add(.62, .04, .04, fc, 0, 2.16, .295); add(.22, .16, .03, fc, -.14, 2.05, .295); add(.22, .16, .03, fc, .14, 2.05, .295); } }
  if (x.acc === 'phones') { add(.7, .1, .14, '#2b2a3a', 0, 2.5, 0); add(.12, .3, .26, '#e8c25a', -.34, 1.9, 0); add(.12, .3, .26, '#e8c25a', .34, 1.9, 0); }
  g.userData = { lL, lR, aL, aR }; parent.add(g); return g;
}
function swing(f, s) { const u = f.userData; u.lL.rotation.x = s; u.lR.rotation.x = -s; u.aL.rotation.x = -s * .8; u.aR.rotation.x = s * .8; }
const LOOKS = [
  { body: '#2c3a5c', legs: '#c9b58f', skin: '#e2b48e', hair: '#2b2321' }, { body: '#d9a43a', legs: '#3a3346', skin: '#a8764e', hair: '#1d1820' },
  { body: '#8a2e35', legs: '#2f3b55', skin: '#d9a882', hair: '#1d1820' }, { body: '#4a7a4a', legs: '#5b4a3a', skin: '#e5b996', hair: '#7a4a2a' }];

try { Object.assign(player, JSON.parse(localStorage.getItem('kt-player') || '{}')); } catch (e) {}
const isKaymakam = (n) => n.trim().toLocaleLowerCase('tr') === 'yid';
const isElci = (n) => n.trim().toLocaleLowerCase('tr') === 'muhabbet';
const isFriend = (n) => { const k = n.trim().toLocaleLowerCase('tr'); return ['emre', 'deniz', 'demir', 'doruk'].includes(k) ? k : ''; };   // demir, deniz, emre: beşiktaşlı arkadaşlar
const isDelal = (n) => n.trim().toLocaleLowerCase('tr') === 'delal';   // köyün ingilizce öğretmeni   // dışişleri bakanlığında çalışan, gözlüklü kadın büyükelçi
const FUNNY = ['çulsuz', 'sahipsiz', 'aylak', 'boşta gezen', 'çaykolik', 'simitçi', 'kaçak çaycı', 'uykucu', 'meraklı', 'dedikoducu', 'işsiz güçsüz', 'pinti',
  'gezgin', 'kuru fasulye', 'avare', 'mahalle muhtarı', 'tembel kedi', 'boş beleş', 'sırt çantalı', 'yorgun argın', 'ağır abi', 'şipşak', 'gevezelik ustası', 'yan yatan',
  'acemi balıkçı', 'pazarcı', 'kahveci', 'lodos', 'çekirdekçi', 'misket', 'leblebi', 'fındık', 'kayıp turist', 'hayırsız', 'kılıksız', 'dalgacı', 'kumda uyuyan', 'gözlüklü'];
const funnyName = (seed) => { if (seed == null) return pick(FUNNY); let h = 0; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return FUNNY[h % FUNNY.length]; };
// gerçek kişiler (kullanıcının yakınları): sadece benzetme, düşük çözünürlüklü figür
function delalFig(parent) { return figure('#f0e6e2', '#2b2a3a', '#e6b99a', '#3a2620', true, { female: true, acc: 'glasses', frames: '#2b2321', halfup: true, bag: '#8a5a3a', necklace: '#d8b45a' }, parent); }
function denizFig(parent) { return bjkAtki(figure('#1d1d22', '#2b2b33', '#d9a882', '#2b2018', true, { vest: '#f2f0ea', stripes: '#1d1d22' }, parent)); }
function gsAtki(f) { for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .16, .62), M(i % 2 ? '#a8102a' : '#f2b705')); m.position.set(-.3 + i * .12, 1.86, 0); f.add(m); }   // galatasaray atkısı (sarı-kırmızı)
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.16, .14, .06), M(i % 2 ? '#a8102a' : '#f2b705')); m.position.set(.18, 1.7 - i * .14, .3); f.add(m); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(.16, .16, .04), M('#a8102a')); b.position.set(-.2, 1.45, .3); f.add(b); const b2 = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, .05), M('#f2b705')); b2.position.set(-.2, 1.45, .31); f.add(b2); return f; }
function emreFig(parent) { return gsAtki(emreFig0(parent)); }
function bjkAtki(f) { for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .16, .62), M(i % 2 ? '#f4f2ee' : '#141416')); m.position.set(-.3 + i * .12, 1.86, 0); f.add(m); }   // beşiktaş atkısı (siyah-beyaz)
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.16, .14, .06), M(i % 2 ? '#f4f2ee' : '#141416')); m.position.set(-.18, 1.7 - i * .14, .3); f.add(m); } return f; }
function dorukFig(parent) { return gsAtki(figure('#3a4636', '#1d1d22', '#d8aa86', '#2b2018', true, { acc: 'beanie', stubble: '#5a4038' }, parent)); }   // doruk da galatasaraylı
function emreFig0(parent) { const f = figure('#8a8e96', '#3e4234', '#dcae8a', '#1d1820', true, { earring: true, necklace: '#d8d4cc', vest: '#7a7e86' }, parent); for (const sd of [-1, 1]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(.34, .14, .46), M('#f4f2ee')); sh.position.set(sd * .19, .05, .06); f.add(sh); } const add = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); f.add(m); }; add(.05, .08, .05, '#e8e4dc', -.31, 2.02, .05); add(.04, .04, .04, '#e8e4dc', .08, 2.0, .29); add(.04, .04, .04, '#e8e4dc', -.17, 2.24, .29); return f; }   // emre: piercingli (iki kulak, burun, kaş)
function demirFig(parent) { return bjkAtki(figure('#f4f2ee', '#1d1d22', '#d9a882', '#1d1820', true, { stripes: '#1d1d22', curly: true }, parent)); }
const bakedMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
function bake(g, keep = []) { const skip = new Set(keep), parts = [];
  for (const c of [...g.children]) { if (!c.isMesh || skip.has(c) || c.children.length || !c.material || !c.material.isMeshLambertMaterial || c.material.map || c.material.vertexColors || c.material.transparent) continue;
    c.updateMatrix(); let geo = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); geo.applyMatrix4(c.matrix);
    for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
    const col = c.material.color, n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); parts.push(geo); g.remove(c); }
  if (parts.length) { const m = new THREE.Mesh(mergeGeometries(parts), bakedMat); m.castShadow = true; m.receiveShadow = true; g.add(m); } return g; }
const bakeFig = (f) => bake(f, Object.values(f.userData || {}).filter((o) => o && o.isObject3D));
function makePerson(p, parent) { return bakeFig(makePerson0(p, parent)); }
function makePerson0(p, parent) {
  const L = LOOKS[p.look] || LOOKS[0];
  if (p.delal) return delalFig(parent);
  if (p.friend === 'emre') return emreFig(parent); if (p.friend === 'deniz') return denizFig(parent); if (p.friend === 'demir') return demirFig(parent); if (p.friend === 'doruk') return dorukFig(parent);
  if (p.elci) return figure('#2e3558', '#7d7488', L.skin, '#6a4630', true, { female: true, acc: 'glasses', elci: true }, parent);
  return p.kaymakam ? figure('#26324f', '#26324f', L.skin, L.hair, true, { female: p.female, acc: p.acc, suit: true }, parent)
                    : figure(L.body, L.legs, L.skin, L.hair, true, { female: p.female, acc: p.acc }, parent);
}
const sino = new THREE.Group(); scene.add(sino);
{ const add = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; sino.add(m); return m; };
  add(.46, .42, .92, '#f6f1e8', 0, .22, 0); add(.47, .2, .44, '#d98a3d', 0, .54, -.14); add(.47, .12, .3, '#d98a3d', 0, .5, .2);
  add(.5, .46, .46, '#f6f1e8', 0, .54, .55); add(.51, .2, .3, '#d98a3d', 0, .84, .5); add(.24, .12, .06, '#f6f1e8', 0, .6, .79);
  add(.08, .08, .03, '#2a3a24', -.12, .74, .785); add(.08, .08, .03, '#2a3a24', .12, .74, .785); add(.07, .05, .03, '#e48a8a', 0, .64, .82);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.11, .24, 4), M('#d98a3d')); e.position.set(s * .15, 1.12, .52); sino.add(e); }
  for (const [x, z] of [[-.14, .32], [.14, .32], [-.14, -.32], [.14, -.32]]) add(.13, .24, .13, '#f6f1e8', x, 0, z);
  const tl = add(.1, .78, .1, '#d98a3d', 0, .36, -.5); tl.geometry.translate(0, -.39, 0); tl.position.y += .39; sino.userData.tail = tl; }
sino.scale.setScalar(1.7); sino.position.set(-2, 0, 12);
// hint bülbülü (beyaz, turuncu-kırmızı gaga ve ayaklar): şino'nun sırtında oturur, ara ara kalkıp etrafımızda uçar, geri konar
const bird = new THREE.Group(); scene.add(bird);
const wingL = new THREE.Group(), wingR = new THREE.Group();
{ const add = (w, h, d, c, x, y, z, p = bird) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = true; p.add(m); return m; };
  add(.3, .28, .46, '#f7f5f0', 0, .2, 0); add(.26, .24, .26, '#f7f5f0', 0, .38, .2);                 // gövde, baş
  add(.12, .1, .16, '#ef6a2a', 0, .36, .38); add(.04, .05, .04, '#1d1820', -.13, .42, .26); add(.04, .05, .04, '#1d1820', .13, .42, .26);   // gaga, gözler
  add(.03, .12, .03, '#1d1820', -.135, .35, .25); add(.03, .12, .03, '#1d1820', .135, .35, .25);        // göz altı çizgisi
  add(.18, .06, .34, '#e9e4da', 0, .22, -.36);                                                         // kuyruk
  for (const s of [-1, 1]) add(.04, .12, .04, '#ef7a3a', s * .07, .02, .02);                           // ayaklar
  for (const [wg, s] of [[wingL, -1], [wingR, 1]]) { wg.position.set(s * .15, .28, 0); bird.add(wg); add(.36, .04, .3, '#ece8e0', s * .18, 0, 0, wg); }
}
bird.scale.setScalar(1.5);
const NIGHT_ON = [], NIGHT_TAIL = [];                                                  // gece yanacak farlar / stoplar
const audi = new THREE.Group(); scene.add(audi);
const cakR = new THREE.MeshBasicMaterial({ color: '#3a1010' }), cakB = new THREE.MeshBasicMaterial({ color: '#101a3a' });
{ const A = audi, silver = '#c4c8cd', glass = '#273040', black = '#18191d', chrome = '#e9ebee';
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, typeof m === 'string' ? M(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; A.add(o); return o; };
  const ex = (pts, depth, col, z0 = 0) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => sh.lineTo(p[0], p[1])); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2 + z0); return add(g, col, 0, 0, 0); };
  // gövde (bel çizgisine kadar): yandan profil, uzunluk 6.6
  ex([[-3.3, .32], [3.3, .32], [3.32, .62], [3.28, .98], [2.9, 1.1], [1.6, 1.3], [-2.1, 1.3], [-2.65, 1.24], [-3.26, 1.08], [-3.32, .7]], 2.5, silver);
  // kabin: koyu cam (biraz dar), üstte gümüş tavan, yanlarda gümüş direkler
  ex([[-2.12, 1.28], [-1.02, 1.86], [.55, 1.9], [1.55, 1.32]], 2.28, glass);
  ex([[-1.0, 1.86], [.53, 1.9], [.5, 1.96], [-.98, 1.92]], 2.2, silver);
  for (const s of [-1, 1]) { add(new THREE.BoxGeometry(.18, .55, .06), silver, -.2, 1.58, s * 1.13); add(new THREE.BoxGeometry(5.9, .04, .04), chrome, -.3, 1.31, s * 1.26); }   // b direği, krom bel çizgisi
  add(new THREE.BoxGeometry(6.4, .2, 2.46), '#9da2a8', 0, .42, 0);                    // etek / koyu alt
  for (const s of [-1, 1]) for (const x of [-.3, 1.25]) add(new THREE.BoxGeometry(.03, .7, .03), '#8f949a', x, .95, s * 1.255);   // kapı çizgileri
  for (const s of [-1, 1]) for (const x of [.15, 1.65]) add(new THREE.BoxGeometry(.3, .05, .04), chrome, x, 1.12, s * 1.27);      // kapı kolları
  for (const s of [-1, 1]) { add(new THREE.BoxGeometry(.32, .18, .22), silver, 1.45, 1.38, s * 1.38); add(new THREE.BoxGeometry(.1, .1, .1), black, 1.5, 1.3, s * 1.28); }   // aynalar
  add(new THREE.BoxGeometry(.28, .12, .08), black, -.85, 1.98, 0);                    // köpekbalığı anten
  // ön: sekizgen singleframe ızgara (siyah petek), 4 halka, ince led farlar + gündüz ışığı
  const oct = new THREE.Shape(); [[-.62, -.38], [.62, -.38], [.74, -.2], [.74, .2], [.62, .36], [-.62, .36], [-.74, .2], [-.74, -.2]].forEach((p, i) => i ? oct.lineTo(p[0], p[1]) : oct.moveTo(p[0], p[1])); oct.closePath();
  const og = new THREE.ExtrudeGeometry(oct, { depth: .06, bevelEnabled: false }); og.rotateY(Math.PI / 2); add(og, black, 3.3, .7, 0);
  for (let i = -2; i <= 2; i++) add(new THREE.BoxGeometry(.03, .5, .02), '#3a3d44', 3.36, .7, i * .22);
  for (let i = 0; i < 4; i++) { const r = add(new THREE.TorusGeometry(.085, .018, 5, 12), chrome, 3.37, .98, -.24 + i * .16); r.rotation.y = Math.PI / 2; }
  const hl = new THREE.MeshBasicMaterial({ color: '#dfe6ee' }), tl = new THREE.MeshBasicMaterial({ color: '#8a1f22' });
  for (const s of [-1, 1]) { const h = add(new THREE.BoxGeometry(.1, .13, .62), hl, 3.24, 1.0, s * .9); h.rotation.x = s * -.18; add(new THREE.BoxGeometry(.06, .04, .5), hl, 3.27, .9, s * .9);
    add(new THREE.BoxGeometry(.08, .22, .3), black, 3.3, .5, s * .95); }                // sis farı yuvası
  NIGHT_ON.push(hl);
  // arka: boydan boya led stop bandı + iki stop, egzoz çıkışları
  add(new THREE.BoxGeometry(.06, .07, 2.2), tl, -3.29, 1.02, 0); for (const s of [-1, 1]) { add(new THREE.BoxGeometry(.08, .17, .52), tl, -3.27, 1.0, s * .88); add(new THREE.BoxGeometry(.06, .12, .4), chrome, -3.3, .45, s * .75); }
  NIGHT_TAIL.push(tl);
  for (let i = 0; i < 4; i++) { const r = add(new THREE.TorusGeometry(.06, .014, 5, 12), chrome, -3.31, 1.16, -.17 + i * .11); r.rotation.y = Math.PI / 2; }
  // plakalar: 06 YID 021 (türk plakası: beyaz zemin, solda mavi TR şeridi)
  const plate = canvasTex(256, 56, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#123c9c'; g.fillRect(0, 0, 30, h); g.fillStyle = '#fff'; g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.fillText('TR', 15, 44);
    g.strokeStyle = '#111'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); g.fillStyle = '#111'; g.font = 'bold 38px Arial'; g.fillText('06 YID 021', 145, 42); });
  // plaka görseli kaldırıldı (kullanıcı: kötü duruyor); plaka 06 YID 021
  // jantlar: 19" çok kollu gümüş, lastik, çamurluk boşluğu
  for (const x of [-2.05, 2.05]) for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(1.3, .55, .1), '#2a2b30', x, .62, s * 1.24);
    const t = add(new THREE.CylinderGeometry(.54, .54, .34, 14), '#1b1b1e', x, .54, s * 1.12); t.rotation.x = Math.PI / 2;
    const rim = add(new THREE.CylinderGeometry(.39, .39, .05, 14), '#c9ccd1', x, .54, s * 1.3); rim.rotation.x = Math.PI / 2;
    for (let k = 0; k < 5; k++) { const sp = add(new THREE.BoxGeometry(.06, .66, .03), '#7d838a', x, .54, s * 1.33); sp.rotation.z = k * Math.PI / 5; }
    const hub = add(new THREE.CylinderGeometry(.08, .08, .07, 8), '#3a3d44', x, .54, s * 1.34); hub.rotation.x = Math.PI / 2;
  }
  for (const [z, m] of [[-.38, cakR], [.38, cakB]]) add(new THREE.BoxGeometry(.06, .14, .3), m, 3.38, .62, z);                 // ızgarada çakar
  for (const [z, m] of [[-.88, cakB], [.88, cakR]]) add(new THREE.BoxGeometry(.06, .09, .34), m, -3.33, 1.06, z);                 // arka stop yerinde çakar
  add(new THREE.BoxGeometry(.04, .62, .04), chrome, 2.75, 1.32, 1.08);                                                              // bayrak direği (sağ ön çamurluk)
  add(new THREE.BoxGeometry(.04, .62, .04), chrome, 2.75, 1.32, -1.08);                                                            // sol ön çamurlukta ikinci direk
  A.userData.flags = []; for (const zz of [1.08, -1.08]) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(.5, .33), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: bayrak })); fl.position.set(2.5, 1.78, zz); A.add(fl); A.userData.flags.push(fl); }
  for (const [x, ry, y] of [[3.33, Math.PI / 2, .48], [-3.33, -Math.PI / 2, .7]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.95, .21), new THREE.MeshBasicMaterial({ map: plate })); p.position.set(x, y, 0); p.rotation.y = ry; A.add(p); }   // plaka 06 YID 021
  A.position.set(-7.6, 0, 5.6); A.rotation.y = -Math.PI / 2;
}
function critter(parts, scale) { const g = new THREE.Group(); const o = {};
  for (const [k, w, h, d, c, x, y, z] of parts) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = true; g.add(m); if (k) o[k] = m; }
  g.scale.setScalar(scale); g.userData.p = o; scene.add(g); return g; }
function cat(col, patch, lying) { const c = critter([[0, .46, .42, .9, col, 0, .43, 0], [0, .47, .2, .4, patch, 0, .7, -.1], ['head', .5, .46, .46, col, 0, .76, .54], [0, .1, .2, .1, col, -.15, 1.08, .52], [0, .1, .2, .1, col, .15, 1.08, .52],
    [0, .08, .08, .03, '#2a3a24', -.12, .82, .78], [0, .08, .08, .03, '#2a3a24', .12, .82, .78], ['tail', .1, .1, .75, patch, 0, .6, -.78],
    [0, .13, .24, .13, col, -.14, .12, .32], [0, .13, .24, .13, col, .14, .12, .32], [0, .13, .24, .13, col, -.14, .12, -.32], [0, .13, .24, .13, col, .14, .12, -.32]], 1.45);
  if (lying) { c.scale.y = .8; } return c; }
return { figure, swing, makePerson, bakeFig, LOOKS, FUNNY, funnyName, player, isKaymakam, isElci, isFriend, isDelal, sino, bird, wingL, wingR, audi, NIGHT_ON, NIGHT_TAIL, cat };
}
