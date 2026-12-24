// The railway: six little stations, the train itself, and the countryside in between.
import * as THREE from 'three';
import { Geo, TAU, rng, meshOf, V3 } from '../src/gfx.js';
import { K, PAL, BUILDINGS, bulbs, candyCane, gift, grandTree, lampPost, pine, wreath } from '../src/props.js';

export const KIT_EXTRA = ['train-wagon-flat'], TRACK = -4.6, GAP = 4.7;
const mesh = (grp, fn, o) => { const g = new Geo(); fn(g); const m = meshOf(g, o); grp.add(m); return m; };
const house = (g, n, x, z, ry, s, q) => { g.push(x, 0, z, ry, s); BUILDINGS[n].make(g, rng(q)); g.pop(); };
const rails = (g, a, b) => { g.box(b - a, .16, 2.9, (a + b) / 2, .02, TRACK, 0xb9c6ee, { layer: 'snow' }); for (let x = a; x < b; x += 1.1) g.box(.42, .14, 2.3, x, .14, TRACK, 0x7a4a34, { layer: 'planks', uv: .6 }); for (const s of [-.75, .75]) g.box(b - a, .16, .16, (a + b) / 2, .28, TRACK + s, 0x8a93bd); };
const platform = (g, c) => { g.rbox(26, .5, 7.2, 0, -.26, .6, c, { layer: 'planks', uv: .35, bevel: .06 }); g.box(26, .06, .5, 0, .01, -2.6, PAL.gold); for (let i = 0; i < 14; i++) g.sph(.6 + (i * 7 % 5) * .12, -13 + i * 2, -.1, 4.7, 0xffffff, { layer: 'snow', seg: 9, hs: 5, scale: [1.5, .5, .8] }); };
const DECOR = [
  g => { for (const [x, z, s] of [[-9, -9, 1.1], [-5.5, -11, 1.3], [-1.6, -9.5, .9], [2.4, -11.5, 1.35], [6.4, -9, 1], [10, -10.5, 1.2]]) { g.push(x, 0, z); pine(g, s); g.pop(); } house(g, 'cabin', 13.5, -11, -.3, .8, 2); house(g, 'cabin', -14, -12, .4, .8, 5); },
  g => { const r = rng(4); for (let i = 0; i < 17; i++) { const x = -18 + i * 2.2, h = 3 + r() * 5; g.cyl(.2, 1.4 + r() * .7, h, x, h / 2 - .1, -9.5 - r() * 3, i % 3 ? 0x7e96e8 : 0x9ab4ff, { seg: 6, layer: 'ice', uv: .3 }); g.cyl(.08, .5, h * .3, x, h * .88, -9.4, 0xffffff, { seg: 6 }); } },
  g => { house(g, 'candy', -8, -10.5, .25, .85, 3); house(g, 'wheel', 7.5, -11.5, -.2, .8, 4); for (let i = 0; i < 40; i++) g.box(.9, .04, .9, -4.5 + (i % 10) * .95, .03, -.9 + (i / 10 | 0) * .95, [0xff5fa8, 0x3fc8ff, 0xffd84a, 0x8b5cf0][(i + (i / 10 | 0)) % 4], { glow: .45 }); },
  g => { house(g, 'workshop', -7.5, -11, .2, .9, 6); house(g, 'hall', 7.5, -11.5, -.2, .8, 7); const C = [PAL.red, PAL.teal, PAL.purple, PAL.pink, PAL.green]; for (let i = 0; i < 9; i++) gift(g, 7.6 + (i % 3) * 1.15, (i / 3 | 0) * .85, -1.4, 1.05, .85, 1, C[i % 5], PAL.gold, i * .1); },
  g => { for (const [x, h] of [[-7, 7], [-3.5, 9], [0, 12], [3.5, 9], [7, 7]]) { g.cyl(1.5, 1.7, h, x, h / 2, -11.5, 0x8a7fd8, { seg: 10, layer: 'stone', uv: .5 }); g.cyl(.05, 2.1, h * .36, x, h * 1.18, -11.5, 0x6a3fc0, { seg: 10, layer: 'roofsnow' }); g.box(.7, 1.1, .2, x, h * .66, -9.95, 0xffe27a, { glow: 1.3 }); } g.rbox(17, 4.4, 1.6, 0, 2.2, -11.2, 0x9a90e0, { layer: 'stone', uv: .5 }); wreath(g, 0, 3.4, -10.3, 1.6); },
  g => { house(g, 'bell', -12.5, -11, .35, .8, 8); house(g, 'ginger', 12.5, -11, -.35, .85, 9); const C = [PAL.red, PAL.teal, PAL.purple, PAL.pink, PAL.green, PAL.blue]; for (let i = 0; i < 20; i++) { const a = Math.PI * (i / 19), r = 5.4 + (i % 3) * .8; gift(g, Math.cos(a) * r, 0, -9.6 + Math.sin(a) * 1.8, 1 + (i % 3) * .25, .8 + (i % 4) * .2, 1, C[i % 6], i % 2 ? PAL.gold : 0xffffff, i); } },
];
const SKY = [['#5f8dff', '#ffd9c4'], ['#4a78f0', '#d4ecff'], ['#5a3fc0', '#ff9ccf'], ['#4b63d8', '#ffc98f'], ['#3b2a96', '#c98cff'], ['#1f2a7a', '#ff9a9a']];
export function sky(i) { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, SKY[i][0]); g.addColorStop(.72, SKY[i][1]); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function station(i) {
  const G = new THREE.Group(); mesh(G, g => { g.box(160, .4, 90, 0, -.42, -20, 0xffffff, { layer: 'snow', uv: .12 }); rails(g, -34, 34); platform(g, [0xc98a5a, 0x9fb8f0, 0xb07ad8, 0xa8adc8, 0x9a88e0, 0xd98a5a][i]); DECOR[i](g); const r = rng(i + 20); for (let k = 0; k < 26; k++) { const x = -34 + k * 2.7, z = -15 - r() * 8; g.push(x, 0, z); pine(g, .9 + r() * .7); g.pop(); } for (const s of [-1, 1]) { lampPost(g, s * 9.4, 0, -1.9, s > 0 ? Math.PI : 0); candyCane(g, s * 11, 0, 1.6, 2.4, s > 0 ? Math.PI : 0, .16); } for (const s of [-1, 0, 1]) bulbs(g, [s * 7 - 3.5, 4.6, -3], [s * 7 + 3.5, 4.6, -3], 10, .7, .13); });
  if (i === 5) { const src = grandTree(), geo = src.geometry(), T = lit => { const g = new Geo(); g.push(0, 0, -11, 0, .8); g.add(geo, {}); g.pop(); g.aux = []; for (let k = 0; k < src.aux.length; k += 2) g.aux.push(src.aux[k], lit ? src.aux[k + 1] : 0); g.col = src.col.map((v, k) => { if (lit) return v; const q = k - k % 3; return (v * .4 + (src.col[q] + src.col[q + 1] + src.col[q + 2]) / 3 * .6) * .7; }); g.tuv = src.tuv; const m = meshOf(g); G.add(m); return m; }; G.userData = { dark: T(false), lit: T(true) }; G.userData.lit.visible = false; } return G;
}
// engine, tender and one flat wagon per friend, nose pointing along +x
export class Train {
  constructor(scene) { this.g = new THREE.Group(); scene.add(this.g); this.g.position.z = TRACK; const car = n => { const q = new Geo(); K(q, n, 0, .3, 0, 0, 8, { plain: true, glow: 1.4 }); const m = meshOf(q); this.g.add(m); return m; }; this.cars = [car('train-locomotive'), car('train-tender'), ...[0, 1, 2, 3, 4].map(() => car('train-wagon-flat'))]; this.cars.forEach((m, i) => { m.position.x = -i * GAP; m.geometry.computeBoundingBox(); }); this.deck = this.cars[2].geometry.boundingBox.max.y; this.show(0); this.t = 0; }
  show(n) { this.n = n; this.cars.forEach((m, i) => { m.visible = i < 2 + n; }); }
  seat(i, k = 0, of = 1, out = new V3()) { return out.set(this.g.position.x - (i + 2) * GAP + (of > 1 ? (k - .5) * 1.9 : 0), this.deck + this.cars[i + 2].position.y - .05, TRACK); }
  cab(k, out = new V3()) { return out.set(this.g.position.x - GAP + (k ? -.75 : .65), 2.02 + this.cars[1].position.y, TRACK); }
  update(dt, v) { this.t += dt * v; this.cars.forEach((m, i) => { m.position.y = Math.abs(Math.sin(this.t * 1.3 + i * 1.1)) * .05 * Math.min(1, v / 5); }); }
}
// scenery that scrolls past in layers, each one a repeating strip
export function countryside() {
  const G = new THREE.Group(), L = [], strip = (P, k, fn, o) => { const g = new Geo(); fn(g, P); const m = meshOf(g, o), q = new THREE.Group(); for (const s of [-1, 0, 1]) { const c = m.clone(); c.position.x = s * P; q.add(c); } G.add(q); L.push({ q, P, k }); }; mesh(G, g => g.box(200, .4, 120, 0, -.42, -30, 0xf2f6ff, { layer: 'snow', uv: .12 }), { outline: false }); const r = rng(12);
  strip(44, 1, (g, P) => rails(g, -P / 2, P / 2 - .01)); strip(66, 1, (g, P) => { for (let i = 0; i < 9; i++) { const x = -P / 2 + i * P / 9; g.sph(1 + r() * .8, x + r() * 3, -.2, .5 + r() * 2.5, 0xffffff, { layer: 'snow', seg: 10, hs: 6, scale: [1.7, .6, 1] }); } for (let i = 0; i < 3; i++) lampPost(g, -P / 2 + 8 + i * 22, 0, -1.8, 0); K(g, 'snowman-hat', 4, 0, 1.6, .3, 2.2); candyCane(g, 25, 0, 1.4, 2, 0); });
  strip(66, .72, (g, P) => { for (let i = 0; i < 17; i++) { g.push(-P / 2 + i * P / 17 + r() * 2, 0, -11 - r() * 5); pine(g, .9 + r() * .6); g.pop(); } }); strip(88, .5, (g, P) => { ['cabin', 'townhouse', 'ginger', 'hall', 'candy'].forEach((n, i) => house(g, n, -P / 2 + 9 + i * 17, -21 - (i % 2) * 3, (r() - .5) * .6, .95, i + 2)); }); strip(120, .22, (g, P) => { for (let i = 0; i < 10; i++) { const h = 9 + r() * 11; g.cyl(.1, 9 + r() * 4, h, -P / 2 + i * P / 10, h / 2 - .4, -46, 0x8ea6f0, { seg: 7 }); g.cyl(.1, 3.6, h * .34, -P / 2 + i * P / 10, h * .84 - .3, -45, 0xffffff, { seg: 7 }); } }, { outline: false });
  return { G, move(d) { for (const { q, P, k } of L) q.position.x = -((d * k) % P); } };
}
