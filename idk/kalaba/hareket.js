// kasabadaki emote ve kanat hareketleri (idk/index.html), aynen: üreten _arsiv/kalaba/karakter-yap.js
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tone, burst } from './ses.js?v=1';
const AX = Math.abs, sm = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, v3 = new THREE.Vector3();
export function hareketler(M, boy) {
const KRENK = ['#c8443a', '#3f73ad', '#e8b83a', '#3f8a5a', '#7a4a8a', '#e8702a', '#2f9aa8', '#c85a8a'];
// kanat: ahşap çıta, keten bez, uçlara doğru açılan tüyler. iki boğumlu, çırpınca bükülür
function kanat(f) { const u = f.userData; if (u.kn) return u.kn; let h = 0; for (const c of String(u.ad || f.id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; const renk = KRENK[h % KRENK.length], kok = new THREE.Group(), K = { kok, ic: [], dis: [], ph: Math.random() * 6 };
  const parca = (g, L) => { const B = {}; for (const [w, hh, d, c, x, y, z, r = 0] of L) (B[c] || (B[c] = [])).push(new THREE.BoxGeometry(w, hh, d).translate(0, -hh / 2, 0).applyMatrix4(new THREE.Matrix4().makeRotationZ(r)).translate(x, y, z)); for (const c in B) { const m = new THREE.Mesh(mergeGeometries(B[c]), M(c)); m.castShadow = true; g.add(m); } };
  for (const s2 of [-1, 1]) { const a = new THREE.Group(), b = new THREE.Group(), I = [[1.6, .11, .12, '#8a6340', s2 * .8, .48, -.03], [1.6, .8, .05, '#efe4c8', s2 * .8, .4, 0], [.07, .85, .08, '#8a6340', s2 * .55, .42, -.03], [.07, .85, .08, '#8a6340', s2 * 1.15, .42, -.03]], D = [[1.7, .1, .11, '#8a6340', s2 * .8, .46, -.03], [1.15, .62, .05, '#efe4c8', s2 * .56, .4, 0]];
    for (let i = 0; i < 6; i++) I.push([.27, .62 + i * .03, .04, i % 2 ? renk : '#f6efdc', s2 * (.14 + i * .27), -.3, .01]); for (let i = 0; i < 8; i++) D.push([.25, .85 + i * .07, .04, i % 2 ? '#f6efdc' : renk, s2 * (.12 + i * .205), .2 - (i < 5 ? .35 : (8 - i) * .1), .01 + (i % 2) * .02, s2 * i * .115]);
    parca(a, I); parca(b, D); a.position.set(s2 * .2, 1.38, -.34); b.position.x = s2 * 1.6; a.add(b); kok.add(a); K.ic.push(a); K.dis.push(b); }
  parca(kok, [[.9, .13, .6, '#6b4a30', 0, 1.72, 0], [.9, .13, .6, '#6b4a30', 0, 1.2, 0], [.5, .8, .1, '#6b4a30', 0, 1.8, -.3]]); f.add(kok); u.kn = K; return K; }
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _ea = new THREE.Euler(0, 0, 0, 'YXZ'), YAT = 1.22, GOG = boy * 1.4;
// karakterin havadaki duruşu: gövde öne yatar, kollar kanatların altında açık. çır: 0 süzülme, 1 çırpma
function kanatPoz(f, x, y, z, a, p, b, cir, dt, t) { const K = kanat(f), u = f.userData; K.kok.visible = true; _ea.set(-p, a, b); _qa.setFromEuler(_ea); _qb.setFromAxisAngle(v3.set(1, 0, 0), YAT); f.quaternion.copy(_qa).multiply(_qb); f.position.set(x, y, z).sub(v3.set(0, GOG, 0).applyQuaternion(f.quaternion));
  K.c = (K.c || 0) + (cir - (K.c || 0)) * Math.min(1, dt * 5); const e = K.ph; K.ph += dt * (2.2 + K.c * 9.5); const w = Math.sin(K.ph) * (.05 + K.c * .62) + .14, w2 = Math.sin(K.ph - .9) * (.05 + K.c * .5) + .06; K.ic[0].rotation.y = -w; K.ic[1].rotation.y = w; K.dis[0].rotation.y = -w2; K.dis[1].rotation.y = w2; const g = .12 * (1 - K.c); K.ic[0].rotation.z = g; K.ic[1].rotation.z = -g;
  u.aL.rotation.set(0, 0, -1.35); u.aR.rotation.set(0, 0, 1.35); u.lL.rotation.x = .12 + Math.sin(t * 3.1) * .09; u.lR.rotation.x = .12 - Math.sin(t * 3.1) * .09; return K.c > .3 && Math.floor((e - 1.6) / 6.283) !== Math.floor((K.ph - 1.6) / 6.283); }
function kanatKapat(f, a) { const u = f.userData; if (u.kn) u.kn.kok.visible = false; f.rotation.set(0, a, 0); for (const k of [u.aL, u.aR, u.lL, u.lR]) k.rotation.set(0, 0, 0); }
const EMO = [
  ['el', 'selam', 'M16 13L10 18L9 23M16 13L23 11L25 4M16 21L12 29M16 21L20 29', 'M28.500 3.500V7M21.500 2.500V5.500'],
  ['zeybek', 'zeybek', 'M16 13L8 12L3 8M16 13L24 12L29 8M16 21L10 21L10 27M16 21L18 29', 'M3 4.500V6M29 4.500V6'],
  ['halay', 'halay', 'M16 13L10 17L5 20M16 13L23 9L25 4M16 21L10 24L6 22M16 21L18 29', 'M25 4Q30 2 29 7Q27 8 30 11'],
  ['horon', 'horon', 'M16 13L9 9L8 3M16 13L23 9L24 3M16 21L11 24L13 29M16 21L21 24L19 29', 'M4 13Q3 16 4 19M28 13Q29 16 28 19'],
  ['misket', 'misket', 'M16 13L9 11L10 5M16 13L23 14L26 10M16 21L12 29M16 21L21 25L25 23', 'M8 3L12 3M24.500 8L28.500 8'],
  ['kolbasti', 'kolbastı', 'M16 13L10 10L6 13M16 13L21 17L26 15M16 21L10 25L12 30M16 21L22 23L25 28', 'M3 20L6 22M29 19L26 21M28 6L25 8'],
  ['roman', 'roman', 'M16 13L10 15L8 9M16 13L22 15L24 9M16 21L20 24L17 29M16 21L22 23L23 29', 'M5 22Q8 20 10 22M22 19Q25 17 28 19'],
  ['robot', 'robot', 'M16 13H9V6M16 13H23V20M16 21H12V29M16 21H20V29', 'M13 2H19M16 2V4', 1],
  ['heli', 'fırıldak', 'M16 13L4 13M16 13L28 13M16 21L14 29M16 21L18 29', 'M5 22Q16 28 27 22M27 22L26.500 18.500M27 22L23.500 23'],
  ['kay', 'geri kay', 'M17 13L12 17L12 22M17 13L22 17L23 21M15 21L13 25L10 29M15 21L20 25L20 30', 'M8 25H2M2 25L4.500 22.500M2 25L4.500 27.500'],
  ['alkis', 'alkış', 'M16 14L11 16L15 11M16 14L21 16L17 11M16 21L12 29M16 21L20 29', 'M11 8L8 6M21 8L24 6M8 12H5M24 12H27'],
  ['zafer', 'zafer', 'M16 13L10 17L8 21M16 13L22 9L21 2M16 21L12 29M16 21L20 29', 'M26 3L28 1M26 7H29M26 11L28 13'],
  ['kalp', 'kalp', 'M16 14L9 10L13 4.500M16 14L23 10L19 4.500M16 21L12 29M16 21L20 29', 'M27 17C24 14 21.500 18 27 22C32.500 18 30 14 27 17Z'],
  ['omuz', 'bilmem', 'M16 13L10 16L6 12M16 13L22 16L26 12M16 21L12 29M16 21L20 29', 'M25 4Q26 1.500 28 3Q29.500 5 27 6.500V8M27 10.200V10.400'],
  ['kahkaha', 'kahkaha', 'M14 14L13 19L18 19M14 14L20 16L18 19M16 21L11 25L13 30M16 21L20 25L19 30', 'M22 5L25 3M23 9H27M22 12L25 14'],
  ['kus', 'küstüm', 'M16 13L11 16L20 16M16 13L21 15L12 17.500M16 21L13 29M16 21L19 29', 'M25 4Q28 5 26 7Q24 9 27.500 10'],
  ['asker', 'emret', 'M16 13L11 18L11 23M16 13L23 10L19 6M16 21L14 29M16 21L18 29', 'M12 3H20'],
  ['takla', 'takla', 'M16 19L10 23L8 27M16 19L22 23L24 27M16 11L11 6L12 2M16 11L21 6L20 2', 'M26 17Q29 10 25 6M25 6L24.700 9.500M25 6L28.500 6.500', 0, [16, 24], 'M16 20V11'],
  ['sinav', 'şınav', 'M11 17L11 25M11 17L13 25M22 20L29 25', 'M7 8V13M7 8L5 10M7 8L9 10', 0, [6.500, 17], 'M10 17L22 20'],
  ['uyku', 'uyku', 'M12 24L15 20M24 24H30', 'M17 6H22L17 11H22M25 2H28L25 5H28', 0, [6, 22], 'M10 24H24']];
const ikon = ([, , uzuv, sus, kare, b = [16, 7.500], gov = 'M16 12V21']) => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (kare ? '<rect x="12.500" y="4.500" width="7" height="6" rx="1"/>' : '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.300" fill="currentColor" stroke="none"/>') + '<path d="' + gov + '"/><path d="' + uzuv + '"/><path d="' + sus + '" stroke="#ffd35a" stroke-width="2"/></svg>';
const DANS = { zeybek: [.36, 'D..t..D.t'], halay: [.2, 'D.tD.tt.'], kolbasti: [.14, 'D.ttD.t.'], robot: [.23, 'D.t.D.tt'], horon: [.12, 'D.tD.tt'], misket: [.17, 'D.ttD.ttDt'], roman: [.15, 'D..tDt.tD'], heli: [.18, 'D.t.D.t.'], kay: [.24, 'D.t.D.t.'] };
function emotPoz(f, k, t, a) { const u = f.userData, S2 = Math.sin, s2 = f.scale.y, y0 = f.position.y, L = (o, x = 0, z = 0) => o.rotation.set(x, 0, z); let y = 0, dy = 0, egim = 0, g = [0, 0], c = [0, 0], b = [0, 0], d = [0, 0];
  if (k === 'el') { d = [0, 2.65 + S2(t * 10) * .38]; y = AX(S2(t * 5)) * .06; }
  else if (k === 'alkis') { const q = AX(S2(t * 9)); c = [-1.35, .12 + q * .42]; d = [-1.35, -.12 - q * .42]; y = AX(S2(t * 4.5)) * .12; }
  else if (k === 'zeybek') { const T = t * 1.35, q = Math.max(0, S2(T)), w = Math.max(0, -S2(T)), n = Math.max(0, S2(T * .5) - .72) * 3; c = [-.15, -1.95 - S2(T) * .16]; d = [-.15, 1.95 - S2(T) * .16]; g = [-q * 1.05, 0]; b = [-w * 1.05, 0]; y = (q + w) * .1 - n * .55; if (n) { g = [-1.5 * Math.min(1, n * 1.4), 0]; b = [1 * Math.min(1, n * 1.4), 0]; } dy = t * .55; }
  else if (k === 'halay') { const T = t * 5.2, h = Math.floor(T / Math.PI) % 4; c = [0, -.42]; d = [0, 2.5 + S2(t * 8) * .4]; y = AX(S2(T)) * .24; g = [h === 1 ? -AX(S2(T)) * .95 : S2(T) * .22, 0]; b = [h === 3 ? -AX(S2(T)) * .95 : -S2(T) * .22, 0]; dy = S2(t * 1.3) * .35; }
  else if (k === 'kolbasti') { const T = t * 10.5; c = [-1.1 + S2(T) * .75, -.35 - AX(S2(T * .5)) * .5]; d = [-1.1 - S2(T) * .75, .35 + AX(S2(T * .5)) * .5]; g = [-Math.max(0, S2(T)) * .9, -.12]; b = [-Math.max(0, -S2(T)) * .9, .12]; y = AX(S2(T)) * .16 - .06; dy = S2(t * 2.2) * .7; }
  else if (k === 'robot') { const h = Math.floor(t * 2.2), q = Math.min(1, (t * 2.2 - h) * 5), p = [-1.55, 0, -2.6, -.8, 0, -1.55], z = (i) => p[((i % 6) + 6) % 6]; c = [z(h - 1) + (z(h) - z(h - 1)) * q, 0]; d = [z(h + 1) + (z(h + 2) - z(h + 1)) * q, 0]; dy = [0, .5, .5, -.5, -.5, 0][h % 6]; g = [h % 2 ? -.35 * q : 0, 0]; }
  else if (k === 'takla') { const T = t % 1.75, q = Math.min(1, T / .95); if (T < .95) { y = 4 * q * (1 - q) * 2.3; egim = -Math.PI * 2 * sm(q); g = b = [-1.1 * S2(q * Math.PI), 0]; c = d = [-2.2 * S2(q * Math.PI), 0]; } else { const w = S2((T - .95) / .8 * Math.PI); c = [0, -2.4 * w]; d = [0, 2.4 * w]; } }
  else if (k === 'asker') { const q = Math.min(1, t * 5); d = [-2.35 * q, -.62 * q]; c = [0, 0]; y = 0; }
  else if (k === 'kalp') { const q = Math.min(1, t * 4); c = [0, -3.5 * q]; d = [0, 3.5 * q]; y = AX(S2(t * 3.4)) * .14; dy = S2(t * 1.7) * .2; }
  else if (k === 'uyku') { const q = sm(t * 1.8); egim = -Math.PI / 2 * q; y = q * (.28 + S2(t * 1.7) * .03); c = [-.2 * q, -.35 * q]; d = [-.2 * q, .35 * q]; }
  else if (k === 'horon') { const T = t * 13, cok = Math.max(0, S2(t * 1.1) - .3) * .34; c = [0, -2.65 + S2(T) * .22]; d = [0, 2.65 - S2(T) * .22]; y = AX(S2(T)) * .15 - cok; g = [-Math.max(0, S2(T)) * .55 - cok * 1.6, 0]; b = [-Math.max(0, -S2(T)) * .55 - cok * 1.6, 0]; dy = S2(t * 1.1) * .18; }
  else if (k === 'misket') { const T = t * 6.2; c = [-.35, -1.75 - S2(T) * .5]; d = [-.35, 1.75 - S2(T) * .5]; g = [-Math.max(0, S2(T)) * .8, -Math.max(0, S2(T)) * .25]; b = [-Math.max(0, -S2(T)) * .8, Math.max(0, -S2(T)) * .25]; y = AX(S2(T)) * .15; dy = S2(t * .9) * .9; }
  else if (k === 'roman') { const T = t * 9; c = [-1.2 + S2(T) * .3, -.95 + S2(T * .5) * .3]; d = [-1.2 - S2(T) * .3, .95 + S2(T * .5) * .3]; g = [-.18 + S2(T) * .16, -.1 + S2(T) * .12]; b = [-.18 - S2(T) * .16, .1 + S2(T) * .12]; y = AX(S2(T)) * .08 - .05; dy = S2(T) * .32 + S2(t * .8) * .6; }
  else if (k === 'heli') { const q = Math.min(1, t * 1.5); c = [0, -1.57 * q]; d = [0, 1.57 * q]; dy = q * t * 9; y = q * (.12 + S2(t * 3) * .1); g = [.18 * q, -.1]; b = [-.18 * q, .1]; }
  else if (k === 'kay') { const T = t * 5, q = S2(T); g = [q * .5, 0]; b = [-q * .5, 0]; c = [-q * .55, -.12]; d = [q * .55, .12]; dy = Math.PI / 2; const m = S2(t * .75) * 2.2; f.position.x += Math.cos(a) * m * s2 * .7; f.position.z -= Math.sin(a) * m * s2 * .7; if (Math.cos(t * .75) > 0) dy = -Math.PI / 2; }
  else if (k === 'zafer') { const T = t * 6.5, z = AX(S2(T)); d = [-.2, 2.75 + z * .3]; c = [-.5, -.5]; y = z * .42; g = [-z * .35, 0]; b = [z * .2, 0]; }
  else if (k === 'omuz') { const q = Math.max(0, S2(t * 2.4)); c = [-.75 * q, -.75 * q]; d = [-.75 * q, .75 * q]; y = q * .05; dy = S2(t * 1.2) * .25; }
  else if (k === 'kahkaha') { const T = t * 15; c = [-1, .42 + S2(T) * .05]; d = [-1, -.42 - S2(T) * .05]; egim = .24 + S2(T) * .06 + S2(t * 1.6) * .12; y = AX(S2(T)) * .05; g = [.1, 0]; b = [-.1, 0]; }
  else if (k === 'kus') { const q = Math.min(1, t * 4); c = [-1.25 * q, .62 * q]; d = [-1.05 * q, -.62 * q]; dy = Math.PI * .8 * q; g = [t % 1.2 < .18 ? -.35 : 0, 0]; }
  else if (k === 'sinav') { const q = Math.min(1, t * 2.5), z = .5 + .5 * S2(t * 3.6); egim = 1.36 * q; y = q * (.12 + z * .4); c = [-1.36 * q - (1 - z) * .55 * q, -.25]; d = [-1.36 * q - (1 - z) * .55 * q, .25]; }
  L(u.lL, ...g); L(u.lR, ...b); L(u.aL, ...c); L(u.aR, ...d); if (egim) { _ea.set(egim, a, 0); f.quaternion.setFromEuler(_ea); const m = k === 'takla' ? 1.25 * s2 : 0; f.position.y = y0 + y * s2 + m * (1 - Math.cos(egim)); const e = -m * Math.sin(egim); f.position.x += Math.sin(a) * e; f.position.z += Math.cos(a) * e; } else { f.rotation.set(0, a + dy, 0); f.position.y = y0 + y * s2; } }
function emotSil(f, a) { const u = f.userData; for (const o of [u.lL, u.lR, u.aL, u.aR]) o.rotation.set(0, 0, 0); f.rotation.set(0, a, 0); }
function davul(c, v) { if (c === 'D') { tone('sine', 0, .22, .11 * v, (f, t) => { f.setValueAtTime(105, t); f.exponentialRampToValueAtTime(52, t + .16); }); burst(.03, .03 * v, 'lowpass', 900, .8); } else if (c === 't') burst(.045, .045 * v, 'bandpass', 2400, 1.4); }
function ritim(o, k, dt, v) { const D = DANS[k]; if (!D || (o.st = (o.st || 0) - dt) > 0) return; o.st = Math.max(.02, D[0] + o.st); const c = D[1][(o.si = ((o.si || 0) + 1)) % D[1].length]; davul(c, v); if (k !== 'robot' && c !== '.') { const g = [0, 1, 4, 5, 7, 8, 11, 12]; o.n = Math.max(0, Math.min(7, (o.n ?? 3) + [-1, 1, -2, 1, 2, -1][Math.floor(Math.random() * 6)])); const h = 440 * 2 ** (g[o.n] / 12); tone('triangle', 0, D[0] * 1.5, .022 * v, (f, t) => f.setValueAtTime(h, t), ['lowpass', 2600]); } }
return { EMO, ikon, DANS, emotPoz, emotSil, ritim, kanat, kanatPoz, kanatKapat };
}
