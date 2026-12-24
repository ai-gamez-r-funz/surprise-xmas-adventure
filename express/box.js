// The big present you fill: draws the board, owns the falling cracker and turns touches into moves.
import * as THREE from 'three';
import { Geo, V3, TAU, meshOf, clamp, damp, rand, pick } from '../src/gfx.js';
import { FX } from '../src/fx.js';
import { Board, W, H, WILD, MODES, HELP, coloursFor, deal, shaken } from './board.js';
import { NAME } from '../src/cosy.js';

const $ = s => document.querySelector(s);
export const COL = [0xf0304a, 0x1fb558, 0x2f7dff, 0xffc21f, 0xe6eefc, 0xa04dff], INK = 0x20162e;
const RAIN = [0xff4a5e, 0xffc928, 0x35d07c, 0x3f9dff, 0xb060ff], colour = c => c === WILD ? 0xffffff : COL[c];
// every colour has its own shape too, so nobody has to tell red from green to play
function mark(g, c, x, y, z, s) {
  const w = c === 4 ? 0x33407a : 0xffffff, sh = (n, off, k) => { const q = new THREE.Shape(); for (let i = 0; i < n; i++) { const a = i / n * TAU + off, r = s * (k && i % 2 ? k : 1); q[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); g.add(new THREE.ExtrudeGeometry(q, { depth: .05, bevelEnabled: false }), { at: [x, y, z], color: w, glow: .25 }); };
  if (c === 0) sh(16, 0); else if (c === 1) sh(3, Math.PI / 2); else if (c === 2) sh(4, 0); else if (c === 3 || c === WILD) sh(10, Math.PI / 2, .48); else if (c === 4) sh(4, Math.PI / 4); else g.tor(s * .72, s * .28, x, y, z + .03, w, { seg: 16, glow: .25 });
}
const ROT = { rot: [0, 0, Math.PI / 2] };
const SHAPES = {
  half(g, c) { const k = colour(c); if (c === WILD) RAIN.forEach((q, i) => g.cyl(.41, .41, .165, -.2 + i * .16, 0, 0, q, { ...ROT, seg: 16 })); else g.cyl(.41, .41, .78, .11, 0, 0, k, { ...ROT, seg: 16 }); g.cyl(.24, .24, .12, -.3, 0, 0, PALE, { ...ROT, seg: 12 }); g.cyl(.24, .4, .14, -.42, 0, 0, c === WILD ? RAIN[4] : k, { ...ROT, seg: 12 }); g.cyl(.425, .425, .09, .42, 0, 0, 0xffffff, { ...ROT, seg: 16 }); },
  one(g, c) { if (c === WILD) RAIN.forEach((q, i) => g.sph(.42 - i * .03, 0, 0, i * .055 - .06, q, { seg: 18, hs: 10 })); else g.sph(.42, 0, 0, 0, colour(c), { seg: 18, hs: 12 }); g.tor(.41, .05, 0, 0, 0, 0xffffff, { seg: 20 }); },
  hum(g, c) { g.sph(.43, 0, 0, 0, colour(c), { seg: 18, hs: 12, scale: [1, .94, .8] }); for (const s of [-1, 1]) g.cyl(.05, .17, .16, s * .44, 0, 0, c === 4 ? 0xaebbe0 : colour(c), { rot: [0, 0, s * Math.PI / 2], seg: 7 }); for (const s of [-1, 1]) { g.tor(.43, .035, 0, 0, 0, INK, { rot: [0, s * .95, 0], seg: 20 }); g.sph(.125, s * .15, .13, .31, 0xffffff, { seg: 10, hs: 8 }); g.sph(.06, s * .12, .11, .42, INK, { seg: 8, hs: 6 }); g.box(.24, .07, .07, s * .16, .265, .38, INK, { rot: [0, 0, s * .42] }); } },
  mark(g, c) { mark(g, c, 0, 0, 0, .24); },
  bell(g) { g.sph(.15, .24, -.24, .46, 0xffd23a, { seg: 10, hs: 8 }); g.box(.2, .05, .05, .24, -.28, .6, 0x5a3a10); },
};
const PALE = 0xfff3d6;
const WORDS = ['', '', 'JINGLE!', 'DOUBLE JINGLE!', 'TRIPLE TINSEL!', 'SLEIGH BELLS!', 'CHRISTMAS MIRACLE!'];
const CX = (W - 1) / 2;

export class Box {
  constructor(g) {
    this.g = g; const s = this.scene = new THREE.Scene(), l = new THREE.DirectionalLight(0xfff3e0, 2.1); l.position.set(-3, 6, 9); s.add(l, new THREE.HemisphereLight(0xffffff, 0xb4a8e8, 1.8)); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -30, 60); this.cam.position.z = 20; this.fx = new FX(s); this.fx.snow.visible = false; this.proto = {}; this.cells = new Map(); this.rig = new THREE.Group(); s.add(this.rig); this.frame(); this.ghost = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.86, .86), new THREE.MeshBasicMaterial({ transparent: true, opacity: .42, depthWrite: false })); m.position.z = -.35; this.rig.add(m); return m; });
  }
  frame() {
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W + .1, H + .1), new THREE.MeshBasicMaterial({ color: 0x1a1550, transparent: true, opacity: .9 })); back.position.set(CX, (H - 1) / 2, -.8); this.rig.add(back); const q = new Geo(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x + y) % 2) q.box(1, 1, .01, x, y, -.74, 0x2a2470); this.rig.add(meshOf(q, { outline: false }));
    const g = new Geo(), R = 0xe22f4c, G = 0xffd23a; for (const s of [-1, 1]) { g.rbox(.42, H + .5, 1, CX + s * (W / 2 + .22), (H - 1) / 2 - .1, 0, R, { layer: 'gift', uv: .6, bevel: .08 }); g.box(.46, .5, 1.04, CX + s * (W / 2 + .22), H * .5, 0, G); g.rbox(2.45, .36, 1.1, CX + s * (W / 2 - .78), H - .32, 0, R, { bevel: .08 }); } g.rbox(W + .86, .46, 1, CX, -.74, 0, R, { layer: 'gift', uv: .6, bevel: .08 }); g.box(.8, .5, 1.05, CX, -.74, 0, G); this.body = meshOf(g); this.rig.add(this.body);
    const L = new Geo(); L.rbox(W + 1.3, .8, 1.5, CX, H - .1, .5, R, { layer: 'gift', uv: .6, bevel: .1 }); L.box(.9, .86, 1.56, CX, H - .1, .5, G); for (const s of [-1, 1]) L.tor(.62, .2, CX + s * .62, H + .85, .5, G, { seg: 16, rot: [0, 0, s * .4], scale: [1.15, .8, 1] }); L.sph(.3, CX, H + .6, .6, G); this.lid = meshOf(L); this.lid.visible = false; this.rig.add(this.lid);
  }
  mesh(k, c) { const id = k + c; if (!this.proto[id]) { const g = new Geo(); SHAPES[k](g, c); this.proto[id] = meshOf(g, { cast: false, receive: false, outline: k !== 'mark' }); } return this.proto[id].clone(); }
  // fit the present into whatever room the buttons leave
  fit() {
    const w = innerWidth, h = innerHeight, land = w / h > 1.05, top = land ? 6 : $('#top').getBoundingClientRect().bottom + 4, bot = land ? h - 6 : $('#dock').getBoundingClientRect().top - 4, u = this.unit = Math.max(8, Math.min((bot - top) / (H + 2.5), (land ? w * .5 : w - 8) / (W + 1))), cx = w / 2, cy = (top + bot) / 2, mx = CX, my = (H + 2.5) / 2 - 1.05; Object.assign(this.cam, { left: mx - cx / u, right: mx + (w - cx) / u, top: my + cy / u, bottom: my - (h - cy) / u }); this.cam.updateProjectionMatrix(); this.org = [cx - mx * u, cy + my * u];
  }
  px(x, y) { return [this.org[0] + x * this.unit, this.org[1] - y * this.unit]; }
  // match meshes to cells; anything new pops in, anything gone is removed
  sync(snap) {
    const live = new Set(), b = this.b, pos = {}, put = (c, x, y, z = 0) => { live.add(c.id); pos[c.id] = [x, y]; let v = this.cells.get(c.id); const kind = c.hum ? 'hum' : c.link ? 'half' : 'one'; if (!v || v.kind !== kind) { const old = v; v = { kind, m: this.mesh(kind, c.c), x, y, s: old ? 1 : c.hum ? 0 : .5 }; v.sym = this.mesh('mark', c.c); v.sym.position.set(...(c.hum ? [0, -.19, .3] : [kind === 'half' ? .08 : 0, 0, .39])); if (c.hum) v.sym.scale.setScalar(.6); v.m.add(v.sym); if (c.bell) v.m.add(this.mesh('bell', 0)); if (old) { v.x = old.x; v.y = old.y; this.rig.remove(old.m); } this.cells.set(c.id, v); this.rig.add(v.m); } v.tx = x; v.ty = y; v.z = z; v.hum = c.hum; v.c = c; if (snap) { v.x = x; v.y = y; } };
    b?.each((c, x, y) => put(c, x, y)); for (const [p, z] of [[this.p, .15], [this.next, 0]]) if (p) for (const [x, y, c] of b.cells(p)) { c.link = c === p.a ? p.b.id : p.a.id; put(c, x, y, z); } for (const [id, v] of this.cells) { if (!live.has(id)) { if (!v.pop) { this.rig.remove(v.m); this.cells.delete(id); } continue; } const o = v.c.link && pos[v.c.link]; if (o) v.m.rotation.z = Math.atan2(o[1] - pos[id][1], o[0] - pos[id][0]); else if (!v.hum) v.m.rotation.z = 0; if (!v.hum) v.sym.rotation.z = -v.m.rotation.z; v.big = this.next && (v.c === this.next.a || v.c === this.next.b) ? .8 : 1; }
    const f = this.p && b.floor(this.p); this.ghost.forEach((m, i) => { m.visible = !!f && f.y !== this.p.y; if (m.visible) { const [x, y, c] = b.cells(f)[i]; m.position.x = x; m.position.y = y; m.visible = y < H; m.material.color.set(colour(c.c)); } });
  }
  update(dt) {
    const t = this.g.time; for (const [id, v] of this.cells) { if (v.pop) { v.pop -= dt; const k = 1 - v.pop / .26; v.m.scale.setScalar(Math.max(.01, k < .4 ? 1 + k : 1.4 * (1 - (k - .4) / .6))); if (v.pop <= 0) { this.rig.remove(v.m); this.cells.delete(id); } continue; } v.x = damp(v.x, v.tx, 30, dt); v.y = damp(v.y, v.ty, 26, dt); v.s = damp(v.s, v.big || 1, 11, dt); v.m.position.set(v.x, v.y, v.z); v.m.scale.setScalar(v.s); if (v.hum) { v.m.rotation.z = Math.sin(t * 3 + v.tx * 1.7 + v.ty) * .13; v.m.scale.y *= 1 + Math.sin(t * 5 + v.tx) * .03; } }
    this.jolt = Math.max(0, (this.jolt || 0) - dt); this.rig.rotation.z = Math.sin(t * 42) * this.jolt * .06; this.rig.position.x = Math.sin(t * 55) * this.jolt * .4; this.fx.update(dt, this.cam.position, this.g.renderer.domElement.height);
  }
  pops(list) { for (const [x, y, c] of list) { const v = this.cells.get(c.id); if (v) v.pop = .26; this.fx.burst(new V3(x, y, 1), { n: c.hum ? 9 : 5, speed: 5, size: c.hum ? .5 : .36, kind: c.hum ? 3 : 1, life: .55, colors: [colour(c.c), 0xffffff], drag: 2 }); } }
  text(x, y, t, col = '#ffe45c', s = 1) { const el = document.createElement('div'), [a, b] = this.px(x, y); el.className = 'pop'; el.textContent = t; el.style.color = col; $('#labels').append(el); const X = clamp(a, 90, innerWidth - 90); this.g.fx.time(1.1, k => { el.style.transform = `translate(${X}px,${b - k * 50}px) translate(-50%,-50%) scale(${s * (k < .12 ? 1.7 - k * 5.8 : 1)})`; el.style.opacity = 1 - Math.max(0, k - .7) / .3; }, () => el.remove()); }

  // ---- one present. Resolves true (every humbug gone), false (stuffed), or null (left)
  async play({ stop, mode, friends, extra = 0 }) {
    const g = this.g, M = this.M = MODES[mode], b = this.b = new Board(M.need), C = this.colours = coloursFor(mode, stop); for (const v of this.cells.values()) this.rig.remove(v.m); this.cells.clear(); this.lid.visible = false; this.p = this.next = null; this.friends = friends; this.start = b.fill(M.hum[stop], C, M.rows[stop]); this.shakes = M.shakes + extra; this.used = 0; this.meter = extra ? M.charge : 0; this.streak = 0; this.score = 0; this.out = undefined; this.wish = null; this.rainbow = 0; this.pieces = 0; this.rate = 1;
    this.hud(); this.fit(); this.sync(true); this.active = true; await g.wait(.7); const lets = $('#go'); lets.innerHTML = `<b>MATCH ${M.need}</b>`; lets.classList.add('on'); g.audio.s('ready'); await g.wait(1.15); lets.classList.remove('on'); this.deal();
    while (this.out === undefined) {
      if (!(await this.turn())) { if (this.out !== undefined) break; if (!(await this.stuffed())) { this.out = false; break; } }
      if (this.out === undefined && !b.humbugs()) { await this.finish(); this.out = true; }
    } this.active = false; this.drag = null; this.p = null; this.sync(); return this.out;
  }
  deal() { const mk = () => { let [a, c] = deal(this.b, this.colours, this.M, this.g.stop); if (this.rainbow > 0) { this.rainbow--; a = { c: WILD }; c = { c: WILD }; } const p = this.b.piece(a, c); p.y = H + .25; return p; }; if (!this.next) this.next = mk(); this.p = this.next; this.p.y = H - 1; this.next = mk(); this.drag = null; this.g.toss?.(); }
  // a cracker's whole life, from the top of the box to the last chain
  async turn() {
    const g = this.g, b = this.b, M = this.M; if (!b.fits(this.p)) return false; this.sync(); let t = 0, rest = 0, held = 0, hard = false; this.todo = [];
    while (true) {
      const dt = await g.frame(); if (this.out !== undefined) return false; if (g.paused) continue; let moved = false;
      if (this.wish) { const w = this.wish; this.wish = null; await this.help(w); if (this.out !== undefined || !b.humbugs()) { this.p = null; return true; } if (!b.fits(this.p)) return false; this.sync(); continue; }
      for (const a of this.todo.splice(0)) { if (a === 'rot' || a === 'rol') { if (b.rotate(this.p, a === 'rot' ? 1 : -1)) { moved = true; g.audio.s('tick'); } else g.audio.s('deny'); } else if (a === 'drop') { const f = b.floor(this.p); hard = true; Object.assign(this.p, f); moved = true; break; } else if (a === 'down') { if (b.move(this.p, 0, -1)) { t = 0; moved = true; } } else { const d = Math.sign(a); for (let i = 0; i < Math.abs(a); i++) { if (!b.move(this.p, d, 0)) break; moved = true; } if (moved) g.audio.s('step'); } }
      const grounded = !b.move({ ...this.p }, 0, -1); if (hard) break; if (grounded) { rest += dt; held += dt; if (moved) rest = 0; if (rest > (M.need === 3 ? .55 : .4) || held > 2.5) break; } else { rest = 0; if ((t += dt) > M.fall * this.rate) { t = 0; b.move(this.p, 0, -1); moved = true; } } if (moved) this.sync();
    }
    const p = this.p; this.p = null; this.drag = null; this.pieces++; if (M.need === 4 || M.mult === 2) this.rate = Math.max(.6, 1 - this.pieces * .005); const ok = b.place(p); if (hard) { const [x, y] = b.cells(p)[0]; this.fx.burst(new V3(x, Math.max(0, y - .4), .5), { n: 8, speed: 5, size: .4, colors: [0xffffff], life: .35, drag: 4 }); } g.audio.s('land'); this.sync(); const n = await this.chain(); if (n) { this.streak = Math.min(5, this.streak + 1); if (this.streak === 3) g.audio.s('ready'); } else this.streak = Math.max(0, this.streak - 1); this.hud(); if (!ok && !n) return false; if (b.humbugs()) this.deal(); return true;
  }
  async chain() {
    const g = this.g, b = this.b; let n = 0; while (true) {
      while (b.fall()) { this.sync(); await g.wait(.055); } const m = b.matches(); if (!m.hit.length) break; n++; const hums = m.hit.filter(q => q[2].hum).length, bell = m.hit.some(q => q[2].bell), mult = n * Math.max(1, this.streak) * (bell ? 2 : 1), pts = (m.hit.length * 10 + hums * 90) * mult * this.M.mult; this.score += pts; this.meter = Math.min(this.M.charge, this.meter + m.hit.length); const mx = m.hit.reduce((a, q) => a + q[0], 0) / m.hit.length, my = m.hit.reduce((a, q) => a + q[1], 0) / m.hit.length;
      this.pops(m.hit); this.text(mx, my, '+' + pts, '#ffffff', .6); if (n > 1) { this.text(CX, H * .72, WORDS[Math.min(6, n)], '#ffe45c', 1.05); this.jolt = .25; } if (bell) { this.text(mx, my + 1.4, '🔔 x2', '#ffe45c', .8); g.audio.s('ready'); } g.audio.s(hums ? 'collect' : 'gem', { p: 1 + n * .12 }); g.cheerUp?.(hums, n); b.remove(m.hit); this.sync(); this.hud(); await g.wait(.27);
    } return n;
  }
  async help(who) {
    const g = this.g; this.meter = 0; this.hud(); const r = this.rig, F = $('#cut'); F.innerHTML = ''; const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(g.ui.portraits[who], 0, 0); F.append(c); F.insertAdjacentHTML('beforeend', `<b>${HELPERS[who].shout}</b>`); F.classList.remove('on'); void F.offsetWidth; F.classList.add('on'); g.audio.s(HELPERS[who].s); await g.wait(.75);
    if (who === 'rudy') { this.rainbow = 1; const q = this.p; for (const c2 of [q.a, q.b]) { c2.c = WILD; c2.bell = false; const v = this.cells.get(c2.id); if (v) { r.remove(v.m); this.cells.delete(c2.id); } } this.fx.sparkle(new V3(q.x, q.y, 1)); this.sync(); g.audio.s('spark'); }
    else { const hit = HELP[who](this.b); this.jolt = .5; this.score += hit.length * 20 * this.M.mult; for (const q of hit) { this.pops([q]); if (hit.length < 24) { g.audio.s('gem', { p: 1 + Math.random() * .4 }); await g.wait(.03); } } this.b.remove(hit); await g.wait(.25); this.sync(); await this.chain(); } await g.wait(.25); F.classList.remove('on'); this.hud();
  }
  async stuffed() { const g = this.g; if (this.shakes <= 0) return false; if (this.shakes < 90) this.shakes--; this.used++; this.streak = 0; g.audio.s('train'); g.ui.toast(this.shakes < 90 ? `Too full! Shake it! (${this.shakes} ${this.shakes === 1 ? 'shake' : 'shakes'} left)` : 'Too full! Shake it all about!'); this.p = null; this.sync(); this.jolt = 1.1; await g.wait(.6); const l = shaken(this.b); this.pops(l); this.b.remove(l); this.jolt = .8; g.audio.s('crumble'); await g.wait(.5); this.sync(); await this.chain(); this.hud(); if (this.b.humbugs()) this.deal(); return true; }
  async finish() { const g = this.g; this.p = this.next = null; const rest = []; this.b.each((c, x, y) => rest.push([x, y, c])); this.sync(); for (const q of rest) { this.pops([q]); this.score += 10 * this.M.mult; g.audio.s('tick', { p: 1 + q[1] * .08 }); await g.wait(.025); } this.b.remove(rest); await g.wait(.3); this.sync(); this.hud(); this.lid.visible = true; g.audio.s('build'); let t = 0; while (t < .45) { t += await g.frame(); this.lid.position.y = (1 - clamp(t / .45)) ** 2 * 7; } this.jolt = .4; g.audio.s('win'); this.fx.burst(new V3(CX, H, 1), { n: 80, speed: 14, size: .6, kind: 1, life: 1.3, g: 7, up: 5, colors: [...COL, 0xffffff] }); this.text(CX, H * .5, 'ALL WRAPPED UP!', '#ffe45c', 1.1); await g.wait(1.5); }

  // ---- touch: slide to move, tap to turn, flick down to drop
  down(x, y) { if (!this.p) return; this.drag = { x, y, t: performance.now(), col: this.p.x, mode: null, row: 0, x0: this.p.x }; }
  move(x, y) { const d = this.drag; if (!d || !this.p || this.g.paused) return; const dx = x - d.x, dy = y - d.y, u = this.unit; if (!d.mode) { if (Math.abs(dx) > Math.max(12, u * .45) && Math.abs(dx) > Math.abs(dy)) d.mode = 'x'; else if (dy > Math.max(16, u * .7) && dy > Math.abs(dx) * 1.2) d.mode = 'y'; } if (d.mode === 'x') { const want = clamp(d.x0 + Math.round(dx / u), 0, W - 1); if (want !== d.col) { this.todo.push(want - d.col); d.col = want; } } else if (d.mode === 'y' && performance.now() - d.t > 190) { const r = Math.floor(dy / u); while (d.row < r) { d.row++; this.todo.push('down'); } } }
  up(x, y) { const d = this.drag; this.drag = null; if (!d || !this.p || this.g.paused) return; const dx = x - d.x, dy = y - d.y, ms = performance.now() - d.t; if (d.mode === 'y' && dy > 46 && ms < 320) this.todo.push('drop'); else if (!d.mode && Math.hypot(dx, dy) < Math.max(18, this.unit * .5) && ms < 450) this.todo.push('rot'); }
  act(a) { if (this.p && this.todo && !this.g.paused) this.todo.push(a); }

  hud() {
    const g = this.g, left = this.b.humbugs(), M = this.M; $('#left').textContent = left; $('#fill u').style.width = (1 - left / this.start) * 100 + '%'; $('#score b').textContent = (g.total + this.score).toLocaleString(); const s = $('#streak'); s.textContent = 'x' + Math.max(1, this.streak); s.className = 's' + this.streak; const ready = this.meter >= M.charge; $('#shk').textContent = M.shakes < 90 ? '🫨 ' + this.shakes : ''; $('#help').classList.toggle('ready', ready); $('#help').style.setProperty('--m', this.meter / M.charge * 100 + '%'); if (ready && !this.was) { g.audio.s('ready'); if (!g.f.helped) { g.f.helped = 1; g.ui.toast('Your friends are ready! Tap one for a helping hand!'); } } this.was = ready;
    const H2 = $('#help'), key = this.friends.join(); if (H2.dataset.k !== key) { H2.dataset.k = key; H2.replaceChildren(...this.friends.map(n => { const e = document.createElement('button'), c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(g.ui.portraits[n], 0, 0, 128, 128); e.append(c); e.dataset.n = n; e.setAttribute('aria-label', NAME[n] + ': ' + HELPERS[n].what); e.insertAdjacentHTML('beforeend', `<span>${HELPERS[n].tag}</span>`); e.onclick = () => { if (this.meter >= M.charge && this.active && this.p && !g.paused) { this.wish = n; } else g.ui.toast(`${NAME[n]}: ${HELPERS[n].what} Pop more crackers to charge up!`); }; return e; })); }
  }
}
export const HELPERS = {
  rudy: { tag: 'Rainbow', what: 'turns this cracker rainbow, so it matches anything.', shout: 'HRONK!', s: 'hey' }, dragon: { tag: 'Toasty', what: 'toasts the bottom two rows.', shout: 'TOASTY!', s: 'fire' }, starry: { tag: 'Sparkle', what: 'pops up to four humbugs.', shout: 'SHINY!', s: 'magic' },
  boogie: { tag: 'Disco', what: 'clears every bit of the most common colour.', shout: 'DISCO!', s: 'beam' }, prime: { tag: 'Plough', what: 'clears the two tallest columns.', shout: 'COMING THROUGH!', s: 'stomp' }, xeno: { tag: 'Tidy Up', what: 'gobbles every loose cracker.', shout: 'I SHALL TIDY.', s: 'roar' },
};
