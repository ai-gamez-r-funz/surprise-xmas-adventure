// Cel-shaded rendering toolkit: texture-array materials, inverted-hull outlines
// and a small geometry builder that merges coloured primitives into one mesh.
import * as THREE from 'three';

export const V3 = THREE.Vector3;
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const dampAng = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.floor(Math.random() * a.length)];

export const LAYER = { plain: 0, planks: 1, logs: 2, shingle: 3, stone: 4, snow: 5, fur: 6, candy: 7, stars: 8, scales: 9, window: 10, gift: 11, knit: 12, ice: 13, ribs: 14, brick: 15, bark: 16, needles: 17, roofsnow: 18, stripes: 19, grain: 20 };

export function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }

function layerPainters(r) {
  const g = v => `rgb(${v},${v},${v})`;
  const fill = (x, c) => { x.fillStyle = c; x.fillRect(0, 0, 256, 256); };
  // draw something wrapped at the tile edges so every layer repeats cleanly
  const wrap = (x, px, py, s, fn) => { for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { if (px + ox < -s || px + ox > 256 + s || py + oy < -s || py + oy > 256 + s) continue; x.save(); x.translate(px + ox, py + oy); fn(); x.restore(); } };
  return [
    x => fill(x, '#fff'),
    x => { // planks
      fill(x, g(235)); for (let i = 0; i < 4; i++) { const v = 205 + r() * 50; x.fillStyle = g(v | 0); x.fillRect(i * 64, 0, 64, 256); x.strokeStyle = 'rgba(70,40,30,.28)'; x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); const a = i * 64 + 8 + r() * 46; x.moveTo(a, 0); x.bezierCurveTo(a + 8, 80, a - 8, 170, a, 256); x.stroke(); } x.fillStyle = 'rgba(40,20,30,.75)'; x.fillRect(i * 64, 0, 5, 256); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(i * 64 + 5, 0, 4, 256); x.fillStyle = 'rgba(40,20,30,.7)'; const y = r() * 200; x.fillRect(i * 64, y, 64, 5); x.beginPath(); x.arc(i * 64 + 32, y + 16, 3, 0, TAU); x.arc(i * 64 + 32, y - 10, 3, 0, TAU); x.fill(); } },
    x => { for (let i = 0; i < 4; i++) { const gr = x.createLinearGradient(0, i * 64, 0, i * 64 + 64); gr.addColorStop(0, '#5a4038'); gr.addColorStop(.12, '#fff'); gr.addColorStop(.55, '#e2d2c4'); gr.addColorStop(.92, '#8d6d60'); gr.addColorStop(1, '#3c2622'); x.fillStyle = gr; x.fillRect(0, i * 64, 256, 64); x.strokeStyle = 'rgba(70,35,25,.35)'; x.lineWidth = 2.5; for (let k = 0; k < 5; k++) { const a = r() * 256, y = i * 64 + 16 + r() * 36; x.beginPath(); x.moveTo(a, y); x.lineTo(a + 30 + r() * 60, y + 2); x.stroke(); } } },
    x => { fill(x, '#6a4a55'); for (let j = 0; j < 5; j++) for (let i = -1; i < 5; i++) { const ox = i * 64 + (j % 2) * 32, y = 256 - (j + 1) * 51.2, v = 200 + r() * 55; x.fillStyle = g(v | 0); x.beginPath(); x.moveTo(ox + 2, y - 10); x.lineTo(ox + 62, y - 10); x.lineTo(ox + 62, y + 28); x.quadraticCurveTo(ox + 60, y + 49, ox + 32, y + 49); x.quadraticCurveTo(ox + 4, y + 49, ox + 2, y + 28); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(ox + 8, y + 2, 5, 26); x.fillStyle = 'rgba(60,20,50,.35)'; x.fillRect(ox + 2, y - 10, 60, 12); } },
    x => { fill(x, '#5b5a72'); for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const w = 80, ox = i * 85.33 + (j % 2) * 42, y = j * 64; for (const o of [0]) { const v = 190 + r() * 60; x.fillStyle = `rgb(${v | 0},${v | 0},${(v + 6) | 0})`; x.beginPath(); x.roundRect(ox + 4 + o, y + 4, w, 56, 14); x.fill(); x.fillStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.roundRect(ox + 12, y + 9, w - 22, 7, 4); x.fill(); x.fillStyle = 'rgba(60,50,90,.22)'; x.beginPath(); x.roundRect(ox + 8, y + 46, w - 8, 12, 6); x.fill(); } } },
    x => { fill(x, '#fbfdff'); for (let i = 0; i < 26; i++) { const px = r() * 256, py = r() * 256; wrap(x, px, py, 50, () => { x.fillStyle = 'rgba(170,205,245,.20)'; x.beginPath(); x.ellipse(0, 0, 22 + r() * 5, 7, .3, 0, TAU); x.fill(); }); } x.fillStyle = '#fff'; for (let i = 0; i < 50; i++) x.fillRect(r() * 256, r() * 256, 3, 3); },
    x => { fill(x, g(240)); for (let i = 0; i < 170; i++) { const px = r() * 256, py = r() * 256, d = r() < .5; wrap(x, px, py, 30, () => { x.strokeStyle = d ? 'rgba(60,30,70,.22)' : 'rgba(255,255,255,.8)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-5, -9); x.lineTo(0, 9); x.lineTo(5, -9); x.stroke(); }); } },
    x => { fill(x, '#fff'); x.fillStyle = '#ff1f44'; for (let i = -2; i < 4; i++) { x.beginPath(); x.moveTo(i * 128, 256); x.lineTo(i * 128 + 64, 256); x.lineTo(i * 128 + 320, 0); x.lineTo(i * 128 + 256, 0); x.fill(); } },
    x => { fill(x, '#fff'); for (let i = 0; i < 9; i++) { const px = (i % 3) * 85 + 42 + (r() - .5) * 26, py = ((i / 3) | 0) * 85 + 42 + (r() - .5) * 26, s = 13 + r() * 15, a0 = r() * 2; wrap(x, px, py, 40, () => { x.rotate(a0); x.fillStyle = '#ffe45c'; x.strokeStyle = 'rgba(255,140,40,.9)'; x.lineWidth = 4; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k * TAU / 10, q = k % 2 ? s * .45 : s; x[k ? 'lineTo' : 'moveTo'](Math.sin(a) * q, -Math.cos(a) * q); } x.closePath(); x.stroke(); x.fill(); }); } },
    x => { fill(x, '#7a4a50'); for (let j = 0; j < 9; j++) for (let i = -1; i < 5; i++) { const ox = i * 64 + (j % 2) * 32 + 32, y = 256 - j * 32, v = 205 + r() * 50; x.fillStyle = g(v | 0); x.beginPath(); x.moveTo(ox - 30, y - 34); x.lineTo(ox + 30, y - 34); x.quadraticCurveTo(ox + 30, y - 6, ox, y + 8); x.quadraticCurveTo(ox - 30, y - 6, ox - 30, y - 34); x.fill(); x.strokeStyle = 'rgba(60,10,40,.5)'; x.lineWidth = 3; x.stroke(); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(ox - 12, y - 22, 6, 14); } },
    x => { // window: warm panes in a white frame
      fill(x, '#fff'); const gr = x.createLinearGradient(0, 0, 60, 256); gr.addColorStop(0, '#ffe98a'); gr.addColorStop(.6, '#ffbe3d'); gr.addColorStop(1, '#ff8b2e'); x.fillStyle = gr; for (const a of [22, 136]) for (const b of [22, 136]) x.fillRect(a, b, 98, 98); x.fillStyle = 'rgba(255,255,255,.75)'; for (const a of [22, 136]) for (const b of [22, 136]) { x.beginPath(); x.moveTo(a + 10, b + 66); x.lineTo(a + 66, b + 10); x.lineTo(a + 84, b + 10); x.lineTo(a + 10, b + 84); x.fill(); } x.strokeStyle = 'rgba(120,50,40,.7)'; x.lineWidth = 5; for (const a of [22, 136]) for (const b of [22, 136]) x.strokeRect(a, b, 98, 98); },
    x => { fill(x, '#fff'); x.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 64 + 32, j * 64 + 32, 12, 0, TAU); x.fill(); } },
    x => { fill(x, g(225)); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(i * 32 + 6, j * 32 + 4); x.lineTo(i * 32 + 16, j * 32 + 20); x.lineTo(i * 32 + 26, j * 32 + 4); x.stroke(); x.strokeStyle = 'rgba(60,20,70,.25)'; x.lineWidth = 3; x.beginPath(); x.moveTo(i * 32 + 6, j * 32 + 12); x.lineTo(i * 32 + 16, j * 32 + 28); x.lineTo(i * 32 + 26, j * 32 + 12); x.stroke(); } },
    x => { fill(x, '#dff6ff'); for (let i = 0; i < 9; i++) { const px = r() * 256, py = r() * 256, l = 40 + r() * 70; wrap(x, px, py, 130, () => { x.rotate(-.7); x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(-l, -5, l * 2, 10); x.fillRect(-l * .7, 11, l, 4); }); } x.strokeStyle = 'rgba(70,150,220,.5)'; x.lineWidth = 3; for (let i = 0; i < 5; i++) { let a = 40 + r() * 170, b = 40 + r() * 170; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 4; k++) { a += (r() - .5) * 60; b += (r() - .5) * 60; x.lineTo(a, b); } x.stroke(); } },
    x => { for (let i = 0; i < 6; i++) { const y = i * 42.67, gr = x.createLinearGradient(0, y, 0, y + 42.67); gr.addColorStop(0, '#fff'); gr.addColorStop(.45, '#b9aacb'); gr.addColorStop(.8, '#4d3b66'); gr.addColorStop(1, '#2a1d3c'); x.fillStyle = gr; x.fillRect(0, y, 256, 43); } },
    x => { fill(x, '#d9c5c0'); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = 195 + r() * 60; x.fillStyle = g(v | 0); x.fillRect(i * 64 + (j % 2) * 32 + 3, j * 32 + 3, 58, 26); x.fillStyle = 'rgba(80,20,40,.25)'; x.fillRect(i * 64 + (j % 2) * 32 + 3, j * 32 + 23, 58, 6); } },
    x => { fill(x, g(190)); for (let i = 0; i < 40; i++) { x.strokeStyle = r() < .5 ? 'rgba(50,20,20,.5)' : 'rgba(255,255,255,.5)'; x.lineWidth = 5; const a = r() * 256, b = r() * 256; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 4, b + 40 + r() * 50); x.stroke(); } },
    x => { fill(x, g(200)); for (let i = 0; i < 220; i++) { const px = r() * 256, py = r() * 256, v = r(); wrap(x, px, py, 30, () => { x.strokeStyle = v < .45 ? 'rgba(10,40,60,.4)' : 'rgba(255,255,255,.55)'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, -10); x.lineTo((v - .5) * 14, 12); x.stroke(); }); } },
    x => { fill(x, '#fff'); x.fillStyle = 'rgba(150,195,245,.4)'; for (let i = 0; i < 12; i++) { const px = r() * 256, py = r() * 256; wrap(x, px, py, 40, () => { x.beginPath(); x.ellipse(0, 0, 26, 8, 0, 0, TAU); x.fill(); }); } },
    x => { fill(x, '#fff'); x.fillStyle = '#ff2f52'; for (let i = 0; i < 4; i++) x.fillRect(0, i * 64, 256, 32); },
    x => { fill(x, g(245)); for (let i = 0; i < 46; i++) { const px = r() * 256, py = r() * 256, l = 26 + r() * 60, d = r() < .62; wrap(x, px, py, 90, () => { x.strokeStyle = d ? 'rgba(80,35,25,.3)' : 'rgba(255,255,255,.7)'; x.lineWidth = 2 + r() * 2; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(0, 5, l, 0); x.stroke(); }); } for (let i = 0; i < 4; i++) { const px = r() * 256, py = r() * 256; wrap(x, px, py, 20, () => { x.strokeStyle = 'rgba(80,35,25,.55)'; x.lineWidth = 3; x.beginPath(); x.ellipse(0, 0, 9, 5, 0, 0, TAU); x.stroke(); x.fillStyle = 'rgba(80,35,25,.5)'; x.beginPath(); x.ellipse(0, 0, 4, 2.5, 0, 0, TAU); x.fill(); }); } },
  ];
}

let layersTex, gradTex;
export const U = { uLayers: { value: null }, uGlow: { value: .25 }, uRim: { value: new THREE.Color(0x9fd4ff) }, uRimAmt: { value: .55 }, uTime: { value: 0 } };

export function initGfx() {
  const ps = layerPainters(rng(77)), n = ps.length, data = new Uint8Array(256 * 256 * 4 * n);
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d', { willReadFrequently: true });
  ps.forEach((p, i) => { x.setTransform(1, 0, 0, 1, 0, 0); x.lineCap = 'butt'; p(x); data.set(x.getImageData(0, 0, 256, 256).data, i * 256 * 256 * 4); });
  // canvas rows are top-down; flip each layer so +v is up
  const row = 1024, tmp = new Uint8Array(row);
  for (let i = 0; i < n; i++) for (let y = 0; y < 128; y++) { const a = i * 256 * row + y * row, b = i * 256 * row + (255 - y) * row; tmp.set(data.subarray(a, a + row)); data.copyWithin(a, b, b + row); data.set(tmp, b); }
  layersTex = new THREE.DataArrayTexture(data, 256, 256, n);
  Object.assign(layersTex, { format: THREE.RGBAFormat, colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  U.uLayers.value = layersTex;
  const steps = [95, 95, 95, 150, 215, 255, 255, 255];
  gradTex = new THREE.DataTexture(new Uint8Array(steps.flatMap(v => [v, v, v, 255])), steps.length, 1, THREE.RGBAFormat);
  gradTex.minFilter = gradTex.magFilter = THREE.LinearFilter; gradTex.needsUpdate = true;
}

const RIM = `
  { float rimD = 1.0 - clamp(dot(normalize(normal), isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition)), 0.0, 1.0);
    float rimU = clamp((normalize(normal)).y * .6 + .55, 0.0, 1.0);
    outgoingLight += uRim * uRimAmt * smoothstep(.62, .78, rimD) * rimU * (diffuseColor.rgb * .6 + .4);
    outgoingLight = mix(outgoingLight, uFlashC, uFlash); }
  #include <opaque_fragment>`;

export function patchToon(mat, layered) {
  mat.userData.flash = { value: 0 }; mat.userData.flashC = { value: new THREE.Color(1, 1, 1) };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uRim: U.uRim, uRimAmt: U.uRimAmt, uFlash: mat.userData.flash, uFlashC: mat.userData.flashC });
    s.fragmentShader = 'uniform vec3 uRim; uniform float uRimAmt; uniform float uFlash; uniform vec3 uFlashC;\n' + s.fragmentShader.replace('#include <opaque_fragment>', RIM);
    if (layered) {
      Object.assign(s.uniforms, { uLayers: U.uLayers, uGlow: U.uGlow });
      s.vertexShader = 'attribute vec2 aux; attribute vec2 tuv; varying vec2 vAux; flat out float vLay; varying vec2 vTuv;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vAux = aux; vLay = aux.x; vTuv = tuv;');
      s.fragmentShader = 'uniform sampler2DArray uLayers; uniform float uGlow; varying vec2 vAux; flat in float vLay; varying vec2 vTuv;\n' + s.fragmentShader
        .replace('#include <map_fragment>', 'diffuseColor.rgb *= texture(uLayers, vec3(vTuv, floor(vLay + .5))).rgb;')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * (vAux.y > 1.0 ? vAux.y - 1.0 : vAux.y * uGlow);');
    }
  };
  mat.customProgramCacheKey = () => 'toon' + (layered ? 'L' : '');
  return mat;
}
export const layerMat = o => patchToon(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: gradTex, ...o }), true);
export const plainToon = o => patchToon(new THREE.MeshToonMaterial({ gradientMap: gradTex, ...o }), false);

export function outlineMat(width = 1, color = 0x1b1030) {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = s => {
    s.uniforms.uW = { value: width };
    s.vertexShader = 'attribute vec3 onorm; uniform float uW;\n' + s.vertexShader
      .replace('#include <begin_vertex>', 'vec3 transformed = position; vec3 oN = onorm;')
      .replace('#include <skinning_vertex>', `#ifdef USE_SKINNING
        mat4 skM = skinWeight.x*boneMatX + skinWeight.y*boneMatY + skinWeight.z*boneMatZ + skinWeight.w*boneMatW;
        oN = (bindMatrixInverse * (skM * (bindMatrix * vec4(oN, 0.0)))).xyz;
        #endif
        #include <skinning_vertex>`)
      .replace('#include <project_vertex>', `vec4 onI = vec4(oN, 0.0);
        #ifdef USE_INSTANCING
          onI = instanceMatrix * onI;
        #endif
        #include <project_vertex>
        vec3 onV = normalize((modelViewMatrix * onI).xyz + vec3(1e-6));
        float od = isOrthographic ? 15.0 : clamp(-mvPosition.z, 1.0, 90.0);
        mvPosition.xyz += onV * uW * (.0052 + .0021 * od);
        gl_Position = projectionMatrix * mvPosition;`);
  };
  m.customProgramCacheKey = () => 'outline';
  return m;
}

export function smoothNormals(geo) {
  const p = geo.attributes.position, n = geo.attributes.normal, map = new Map(), out = new Float32Array(p.count * 3), keys = new Array(p.count);
  for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 800)},${Math.round(p.getY(i) * 800)},${Math.round(p.getZ(i) * 800)}`; keys[i] = k; let a = map.get(k); if (!a) map.set(k, a = [0, 0, 0]); a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); }
  for (let i = 0; i < p.count; i++) { let [x, y, z] = map.get(keys[i]); const l = Math.hypot(x, y, z); if (l < 1e-4) { x = n.getX(i); y = n.getY(i); z = n.getZ(i); } else { x /= l; y /= l; z /= l; } out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z; }
  geo.setAttribute('onorm', new THREE.BufferAttribute(out, 3));
  return geo;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new V3(), _s = new V3(), _n = new V3(), _c = new THREE.Color(), _c2 = new THREE.Color(), _nm = new THREE.Matrix3();

export class Geo {
  constructor() { this.pos = []; this.nor = []; this.col = []; this.tuv = []; this.aux = []; this.idx = []; this.si = []; this.sw = []; this.stack = [new THREE.Matrix4()]; this.boneIdx = 0; }
  get M() { return this.stack[this.stack.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) { const m = new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(s, s, s)); this.stack.push(this.M.clone().multiply(m)); return this; }
  pop() { this.stack.pop(); return this; }
  // o: at:[x,y,z], rot:[x,y,z], scale:[x,y,z], color, color2 (vertical gradient), layer, glow, uv
  add(g, o = {}) {
    const [x, y, z] = o.at || [0, 0, 0], [rx, ry, rz] = o.rot || [0, 0, 0], sc = o.scale || [1, 1, 1], uv = o.uv || .5;
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(...sc)); _m.premultiply(this.M); _nm.getNormalMatrix(_m);
    const P = g.attributes.position, N = g.attributes.normal, UVA = g.attributes.uv, base = this.pos.length / 3;
    _c.set(o.color ?? 0xffffff); if (o.color2 !== undefined) _c2.set(o.color2);
    let y0 = 1e9, y1 = -1e9; if (o.color2 !== undefined || o.fit) for (let i = 0; i < P.count; i++) { y0 = Math.min(y0, P.getY(i)); y1 = Math.max(y1, P.getY(i)); }
    const layer = typeof o.layer === 'string' ? LAYER[o.layer] : (o.layer || 0);
    for (let i = 0; i < P.count; i++) {
      const px = P.getX(i), py = P.getY(i), pz = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i);
      _p.set(px, py, pz).applyMatrix4(_m); _n.set(nx, ny, nz).applyMatrix3(_nm).normalize();
      this.pos.push(_p.x, _p.y, _p.z); this.nor.push(_n.x, _n.y, _n.z);
      if (o.uvFit && UVA) this.tuv.push(UVA.getX(i) * (o.uvFit[0] ?? 1), UVA.getY(i) * (o.uvFit[1] ?? 1));
      else { const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz), X = px * sc[0], Y = py * sc[1], Z = pz * sc[2]; if (ay > ax && ay > az) this.tuv.push(X * uv, Z * uv); else if (ax > az) this.tuv.push(Z * uv, Y * uv); else this.tuv.push(X * uv, Y * uv); }
      let r = _c.r, gg = _c.g, b = _c.b; if (o.color2 !== undefined) { const t = (py - y0) / (y1 - y0 || 1); r = lerp(r, _c2.r, t); gg = lerp(gg, _c2.g, t); b = lerp(b, _c2.b, t); }
      this.col.push(r, gg, b); this.aux.push(layer, o.glow || 0); this.si.push(this.boneIdx, 0, 0, 0); this.sw.push(1, 0, 0, 0);
    }
    const flip = _m.determinant() < 0;
    if (g.index) for (let i = 0; i < g.index.count; i += 3) { const a = g.index.getX(i), b = g.index.getX(i + 1), c = g.index.getX(i + 2); flip ? this.idx.push(base + a, base + c, base + b) : this.idx.push(base + a, base + b, base + c); }
    else for (let i = 0; i < P.count; i += 3) flip ? this.idx.push(base + i, base + i + 2, base + i + 1) : this.idx.push(base + i, base + i + 1, base + i + 2);
    return this;
  }
  box(w, h, d, x, y, z, color, o = {}) { return this.add(new THREE.BoxGeometry(w, h, d), { at: [x, y, z], color, ...o }); }
  // chamfered box: softer cel-shaded silhouette than a raw cube
  rbox(w, h, d, x, y, z, color, o = {}) { const b = Math.min(o.bevel ?? .08, w / 2.01, h / 2.01, d / 2.01), s = new THREE.Shape(), a = w / 2 - b, c = h / 2 - b; s.moveTo(-a, -c - b); s.lineTo(a, -c - b); s.lineTo(a + b, -c); s.lineTo(a + b, c); s.lineTo(a, c + b); s.lineTo(-a, c + b); s.lineTo(-a - b, c); s.lineTo(-a - b, -c); const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.001, d - b * 2), bevelEnabled: true, bevelThickness: b, bevelSize: b * .001, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, -(d - b * 2) / 2); return this.add(g, { at: [x, y, z], color, ...o }); }
  cyl(rt, rb, h, x, y, z, color, o = {}) { return this.add(new THREE.CylinderGeometry(rt, rb, h, o.seg || 12, o.hs || 1, !!o.open), { at: [x, y, z], color, ...o }); }
  sph(r, x, y, z, color, o = {}) { return this.add(new THREE.SphereGeometry(r, o.seg || 14, o.hs || 10, 0, TAU, o.t0 || 0, o.t1 || Math.PI), { at: [x, y, z], color, ...o }); }
  tor(r, t, x, y, z, color, o = {}) { return this.add(new THREE.TorusGeometry(r, t, o.ts || 6, o.seg || 16, o.arc || TAU), { at: [x, y, z], color, ...o }); }
  // gabled prism: ridge along z
  prism(w, h, d, x, y, z, color, o = {}) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return this.add(g, { at: [x, y, z], color, ...o }); }
  // swept tube through rings [{p,r:[rx,rz]|n,color,b:[boneA,boneB,weightB]}]
  tube(rings, o = {}) {
    const seg = o.seg || 10, base = this.pos.length / 3, layer = LAYER[o.layer] || 0, pts = rings.map(r => new V3(...r.p)); let len = 0;
    const T = pts.map((p, i) => new V3().subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize());
    rings.forEach((r, i) => {
      const t = T[i], up = Math.abs(t.z) > .9 ? new V3(1, 0, 0) : new V3(0, 0, 1), sx = new V3().crossVectors(t, up).normalize(), sz = new V3().crossVectors(sx, t).normalize(), [rx, rz] = Array.isArray(r.r) ? r.r : [r.r, r.r]; if (i) len += pts[i].distanceTo(pts[i - 1]);
      const prev = rings[Math.max(0, i - 1)], next = rings[Math.min(rings.length - 1, i + 1)], R = q => Array.isArray(q.r) ? (q.r[0] + q.r[1]) / 2 : q.r, slope = (R(next) - R(prev)) / Math.max(.001, new V3(...next.p).distanceTo(new V3(...prev.p)));
      _c.set(r.color ?? o.color ?? 0xffffff); const lay = r.layer !== undefined ? LAYER[r.layer] : layer;
      for (let k = 0; k <= seg; k++) {
        const a = k / seg * TAU, ca = Math.cos(a), sa = Math.sin(a);
        _p.copy(pts[i]).addScaledVector(sx, ca * rx).addScaledVector(sz, sa * rz).applyMatrix4(this.M);
        _n.set(0, 0, 0).addScaledVector(sx, ca / Math.max(rx, .001)).addScaledVector(sz, sa / Math.max(rz, .001)).normalize().addScaledVector(t, -slope).normalize().transformDirection(this.M);
        this.pos.push(_p.x, _p.y, _p.z); this.nor.push(_n.x, _n.y, _n.z); this.col.push(_c.r, _c.g, _c.b); this.tuv.push(k / seg * (o.uvx || 2), len * (o.uvy || 2)); this.aux.push(lay, r.glow ?? o.glow ?? 0);
        const b = r.b || [this.boneIdx, 0, 0]; this.si.push(b[0], b[1] || 0, 0, 0); this.sw.push(1 - (b[2] || 0), b[2] || 0, 0, 0);
      }
    });
    const W = seg + 1; for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) { const a = base + i * W + k, b = a + 1, c = a + W, d = c + 1; this.idx.push(a, c, b, b, c, d); }
    return this;
  }
  geometry(skin) {
    const g = new THREE.BufferGeometry(), f = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s));
    f('position', this.pos, 3); f('normal', this.nor, 3); f('color', this.col, 3); f('tuv', this.tuv, 2); f('aux', this.aux, 2);
    if (skin) { g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(this.si), 4)); f('skinWeight', this.sw, 4); }
    g.setIndex(this.idx); smoothNormals(g); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
}

let _wm, _om, _omThin;
export const worldMat = () => _wm || (_wm = layerMat({}));
export const worldOutline = () => _om || (_om = outlineMat(1));
export function meshOf(geo, { outline = true, cast = true, receive = true, mat } = {}) {
  const g = geo.isBufferGeometry ? geo : geo.geometry(), m = new THREE.Mesh(g, mat || worldMat()); m.castShadow = cast; m.receiveShadow = receive;
  if (outline) { const o = new THREE.Mesh(g, worldOutline()); o.userData.outline = true; m.add(o); }
  return m;
}
export function instanced(geo, n, { outline = true, cast = true } = {}) {
  const g = geo.isBufferGeometry ? geo : geo.geometry(), grp = new THREE.Group(), a = new THREE.InstancedMesh(g, worldMat(), n); a.castShadow = cast; a.receiveShadow = true; a.frustumCulled = false; grp.add(a); grp.main = a;
  if (outline) { const b = new THREE.InstancedMesh(g, worldOutline(), n); b.frustumCulled = false; b.instanceMatrix = a.instanceMatrix; grp.add(b); }
  return grp;
}

// soft round / star sprites for glows
let glowT, starT;
export const glowTex = () => glowT || (glowT = new THREE.CanvasTexture(canvas(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); })));
export const starTex = () => starT || (starT = new THREE.CanvasTexture(canvas(128, 128, x => { x.translate(64, 64); const g = x.createRadialGradient(0, 0, 0, 0, 0, 60); g.addColorStop(0, '#fff'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 40, 0, TAU); x.fill(); x.fillStyle = '#fff'; for (const s of [1, .55]) { x.beginPath(); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + (s < 1 ? TAU / 8 : 0), q = k % 2 ? 6 : 62 * s; x[k ? 'lineTo' : 'moveTo'](Math.sin(a) * q, Math.cos(a) * q); } x.fill(); } })));
export function glow(color, size, tex = glowTex(), opacity = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity })); s.scale.setScalar(size); return s; }
