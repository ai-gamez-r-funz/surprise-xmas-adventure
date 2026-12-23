// The three puzzles: push the presents, match the pairs, tilt the maze. All of them are one-finger games.
import * as THREE from 'three';
import { Geo, V3, TAU, rng, meshOf, clamp, damp, dampAng, rand } from '../src/gfx.js';
import { gift, PAL } from '../src/props.js';

const $ = s => document.querySelector(s);
// # wall, . target, $ present, @ Becky, * present already on a target
export const LEVELS = [
  ['#######', '#     #', '# $ . #', '#  @  #', '# $ . #', '#     #', '#######'],
  ['########', '#   #  #', '# $  . #', '#  # $ #', '# @  . #', '########'],
  ['#########', '#   #   #', '# $   . #', '#  $#   #', '# @   . #', '#   #   #', '#########'],
];
export const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export function parse(L) { const s = { w: L[0].length, h: L.length, walls: new Set(), goals: new Set(), boxes: [], p: null }; L.forEach((r, y) => [...r].forEach((c, x) => { const k = x + ',' + y; if (c === '#') s.walls.add(k); if (c === '.' || c === '*') s.goals.add(k); if (c === '$' || c === '*') s.boxes.push(k); if (c === '@') s.p = k; })); return s; }
const at = k => k.split(',').map(Number);
// shortest solution as a list of steps, used by Rudy when somebody asks for help (and by the tests)
export function solve(s) {
  const key = (p, b) => p + '|' + [...b].sort().join(';'), q = [[s.p, s.boxes, null, null]], seen = new Set([key(s.p, s.boxes)]); for (let i = 0; i < q.length && i < 200000; i++) { const [p, b] = q[i]; if (b.every(k => s.goals.has(k))) { const out = []; let n = q[i]; while (n[2]) { out.unshift(n[3]); n = n[2]; } return out; }
    const [x, y] = at(p); for (const d of DIRS) { const n = (x + d[0]) + ',' + (y + d[1]), m = (x + 2 * d[0]) + ',' + (y + 2 * d[1]); if (s.walls.has(n)) continue; let nb = b; if (b.includes(n)) { if (s.walls.has(m) || b.includes(m)) continue; nb = b.map(k => k === n ? m : k); } const kk = key(n, nb); if (!seen.has(kk)) { seen.add(kk); q.push([n, nb, q[i], d]); } } } return null;
}
// A maze that always has a way through; snow holes only ever sit in dead ends.
export function maze(W, H, seed) {
  const r = rng(seed), open = new Set(), id = (x, y) => y * W + x, seen = new Set([0]), st = [[0, 0]], link = (a, b) => { open.add(a + '-' + b); open.add(b + '-' + a); };
  while (st.length) { const [x, y] = st[st.length - 1], n = DIRS.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < W && b < H && !seen.has(id(a, b))); if (!n.length) { st.pop(); continue; } const c = n[r() * n.length | 0]; seen.add(id(...c)); link(id(x, y), id(...c)); st.push(c); }
  const goal = W * H - 1, prev = { 0: null }, q = [0]; while (q.length) { const c = q.shift(), x = c % W, y = c / W | 0; for (const [a, b] of DIRS) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const n = id(X, Y); if (open.has(c + '-' + n) && !(n in prev)) { prev[n] = c; q.push(n); } } } const path = [goal]; while (prev[path[0]] !== null) path.unshift(prev[path[0]]);
  const holes = []; for (let c = 0; c < W * H; c++) { const x = c % W, y = c / W | 0, deg = DIRS.filter(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < W && y + b < H && open.has(c + '-' + id(x + a, y + b))).length; if (deg === 1 && !path.includes(c)) holes.push(c); } return { W, H, open, path, holes: holes.slice(0, 3), goal };
}

// a chunky flat star to aim for
const star = (g, x, y, z, r) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, q = i % 2 ? r * .5 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); g.add(new THREE.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }), { at: [x, y, z], rot: [-Math.PI / 2, 0, 0], color: PAL.gold, glow: .7 }); };

// a little stage of its own: scene, lights and a tidy orthographic camera
function stage(g, w, h, tilt) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2f4fb8); const sun = new THREE.DirectionalLight(0xfff0dc, 2.3); sun.position.set(-5, 12, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.001; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); scene.add(sun, new THREE.HemisphereLight(0xffffff, 0x8fa8ff, 1.7));
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -60, 90); const fit = () => { const a = innerWidth / innerHeight, H = Math.max(h / 2, w / 2 / a); cam.left = -H * a; cam.right = H * a; cam.top = H; cam.bottom = -H; cam.position.set(0, Math.sin(tilt) * 12, Math.cos(tilt) * 12); cam.lookAt(0, 0, 0); cam.top += H * .04; cam.bottom += H * .04; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }; fit();
  const G = new Geo(); G.box(60, .2, 60, 0, -.75, 0, 0x9cc4ff, { layer: 'snow', uv: .2 }); scene.add(meshOf(G, { outline: false })); const ray = new THREE.Raycaster(), pl = new THREE.Plane(new V3(0, 1, 0), 0);
  return { scene, cam, fit, ground: (x, y) => { ray.setFromCamera({ x: x / innerWidth * 2 - 1, y: 1 - y / innerHeight * 2 }, cam); return ray.ray.intersectPlane(pl, new V3()); }, dispose() { scene.traverse(o => { if (o.userData.keep) return; o.geometry?.dispose?.(); }); } };
}
// shared buttons; resolves true (solved) or false (left early)
function frame(g, title, text, btns, helpAfter = 40) { const M = $('#mini'); M.querySelector('h2').textContent = title; M.querySelector('p').textContent = text; M.classList.add('on'); const st = { t: 0, act: null }; for (const b of M.querySelectorAll('button')) { b.style.display = btns.includes(b.dataset.k) ? '' : 'none'; b.onclick = () => { st.act = b.dataset.k; g.audio.s('select'); }; } const H = M.querySelector('[data-k=help]'); H.style.display = 'none'; st.tick = dt => { st.t += dt; if (st.t > helpAfter && btns.includes('help')) H.style.display = ''; const a = st.act; st.act = null; return a; }; st.end = () => { M.classList.remove('on'); g.mini = null; }; return st; }

export async function sokoban(g) {
  const F = frame(g, 'PUSH THE PRESENTS', 'Tap where to walk. Tap a present beside you to push it onto a star.', ['undo', 'reset', 'leave', 'help'], 45); const B = g.becky.a; let done = 0;
  for (let li = 0; li < LEVELS.length; li++) {
    const s = parse(LEVELS[li]), X = x => x - (s.w - 1) / 2, Z = y => y - (s.h - 1) / 2, S = stage(g, s.w + 1, s.h + 2.4, 1.02), G = new Geo(), r = rng(li + 3); F.t = 0;
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const k = x + ',' + y; if (s.walls.has(k)) { G.rbox(1, .8, 1, X(x), .1, Z(y), 0x6d7fd8, { bevel: .1 }); G.rbox(.96, .22, .96, X(x), .56, Z(y), 0xffffff, { bevel: .1, layer: 'snow' }); } else G.rbox(.96, .3, .96, X(x), -.16, Z(y), (x + y) % 2 ? 0xffe9c4 : 0xffd9a0, { bevel: .05 }); if (s.goals.has(k)) { star(G, X(x), -.02, Z(y), .34); G.tor(.4, .04, X(x), .01, Z(y), PAL.gold, { rot: [Math.PI / 2, 0, 0], glow: .6 }); } }
    S.scene.add(meshOf(G)); const C = [PAL.red, PAL.teal, PAL.purple, PAL.pink], boxes = s.boxes.map((k, i) => { const q = new Geo(); gift(q, 0, 0, 0, .74, .62, .74, C[(i + li) % 4], PAL.gold); const m = meshOf(q); const [x, y] = at(k); m.position.set(X(x), 0, Z(y)); S.scene.add(m); return { k, m }; });
    let p = s.p, face = 0, path = [], hist = [], moving = 0, auto = null, won = 0, pt = null; const root = B.root, home = root.parent; S.scene.add(root); root.scale.setScalar(.8); const pos = new V3(X(at(p)[0]), 0, Z(at(p)[1])); g.mini = { scene: S.scene, cam: S.cam, fit: S.fit };
    const box = k => boxes.find(b => b.k === k), step = d => { const [x, y] = at(p), n = (x + d[0]) + ',' + (y + d[1]), m = (x + 2 * d[0]) + ',' + (y + 2 * d[1]); face = Math.atan2(d[0], d[1]); if (s.walls.has(n)) return false; const b = box(n); if (b) { if (s.walls.has(m) || box(m)) { g.audio.s('deny'); return false; } } hist.push([p, boxes.map(q => q.k)]); if (b) { b.k = m; g.audio.s('land'); if (s.goals.has(m)) g.audio.s('gem'); } else g.audio.s('step'); p = n; moving = .17; return true; };
    const walk = t => { const prev = { [p]: null }, q = [p]; while (q.length) { const c = q.shift(); if (c === t) break; const [x, y] = at(c); for (const d of DIRS) { const n = (x + d[0]) + ',' + (y + d[1]); if (!(n in prev) && !s.walls.has(n) && !box(n)) { prev[n] = [c, d]; q.push(n); } } } if (!(t in prev)) return null; const o = []; while (prev[t]) { o.unshift(prev[t][1]); t = prev[t][0]; } return o; };
    g.mini.down = (x, y) => { pt = [x, y]; }; g.mini.cancel = () => { pt = null; }; g.mini.up = (x, y) => { if (!pt || auto) return; const dx = x - pt[0], dy = y - pt[1]; pt = null; if (Math.hypot(dx, dy) > 34) { path = [Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]]; return; } const q = S.ground(x, y); const cx = Math.round(q.x + (s.w - 1) / 2), cy = Math.round(q.z + (s.h - 1) / 2), k = cx + ',' + cy; const [px, py] = at(p); if (box(k)) { if (Math.abs(cx - px) + Math.abs(cy - py) === 1) path = [[cx - px, cy - py]]; else { const o = DIRS.map(d => walk((cx + d[0]) + ',' + (cy + d[1]))).filter(Boolean).sort((a, b) => a.length - b.length)[0]; if (o) path = o; } } else path = walk(k) || path; };
    g.mini.key = d => { path = [d]; }; let ok = null; $('#mini h2').textContent = `PUSH THE PRESENTS ${li + 1}/${LEVELS.length}`;
    while (ok === null) {
      const dt = await g.frame(), a = F.tick(dt); if (a === 'leave') ok = false; if (a === 'undo' && hist.length && !auto) { const [q, b] = hist.pop(); p = q; boxes.forEach((x, i) => { x.k = b[i]; }); path = []; } if (a === 'reset' && !auto) { p = s.p; boxes.forEach((x, i) => { x.k = s.boxes[i]; }); hist = []; path = []; } if (a === 'help' && !auto) { p = s.p; boxes.forEach((x, i) => { x.k = s.boxes[i]; }); auto = solve(s); path = []; g.ui.toast('HRONK! Rudy is telling you the way!'); }
      if ((moving -= dt) <= 0 && !won) { if (auto) { if (auto.length) step(auto.shift()); } else if (path.length) { if (!step(path.shift())) path = []; } }
      const [x, y] = at(p); const tx = X(x), tz = Z(y), go = Math.hypot(tx - pos.x, tz - pos.z); const v = Math.min(go, 6.2 * dt); if (go > .001) { pos.x += (tx - pos.x) / go * v; pos.z += (tz - pos.z) / go * v; } root.position.copy(pos); root.rotation.y = dampAng(root.rotation.y, face, 16, dt); if (won) B.play('cheer'); else B.play(go > .02 ? 'walk' : 'idle', { speed: go > .02 ? 1.7 : 1 }); B.update(dt); for (const b of boxes) { const [bx, by] = at(b.k); b.m.position.x = damp(b.m.position.x, X(bx), 18, dt); b.m.position.z = damp(b.m.position.z, Z(by), 18, dt); const on = s.goals.has(b.k); b.m.position.y = damp(b.m.position.y, on ? .08 + Math.sin(g.time * 5) * .03 : 0, 9, dt); }
      if (!won && boxes.every(b => s.goals.has(b.k)) && moving <= 0) { won = .001; face = 0; g.audio.s('win'); g.ui.toast(li < LEVELS.length - 1 ? 'Lovely stacking!' : 'All loaded!'); } if (won && (won += dt) > 1.5) ok = true;
    }
    home.add(root); root.scale.setScalar(1); S.scene.remove(root); g.mini = null; S.dispose(); if (!ok) { F.end(); return false; } done++;
  } F.end(); return true;
}

export async function marble(g) {
  const W = 7, H = 5, m = maze(W, H, 4), F = frame(g, 'THE ICE MAZE', 'Put a finger down and drag to tilt the ice. Roll the bauble to the star. Mind the snow holes!', ['reset', 'leave', 'help'], 50), S = stage(g, W + 1.6, H + 2.4, 1.1), board = new THREE.Group(), G = new Geo(); S.scene.add(board);
  const X = c => c % W - (W - 1) / 2, Z = c => (c / W | 0) - (H - 1) / 2, segs = []; G.rbox(W + .5, .4, H + .5, 0, -.3, 0, PAL.wood, { layer: 'planks', uv: .5 }); G.box(W + .08, .06, H + .08, 0, -.08, 0, 0xbfeaff, { layer: 'ice', uv: .3 });
  const wall = (x, z, w, d) => { segs.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2]); G.rbox(w, .42, d, x, .12, z, 0xff5a6a, { bevel: .05 }); G.rbox(w + .03, .12, d + .03, x, .36, z, 0xffffff, { bevel: .05 }); }; const t = .13; wall(0, -H / 2, W + t, t); wall(0, H / 2, W + t, t); wall(-W / 2, 0, t, H + t); wall(W / 2, 0, t, H + t);
  for (let c = 0; c < W * H; c++) { const x = c % W; if (x < W - 1 && !m.open.has(c + '-' + (c + 1))) wall(X(c) + .5, Z(c), t, 1 + t); if (c + W < W * H && !m.open.has(c + '-' + (c + W))) wall(X(c), Z(c) + .5, 1 + t, t); }
  for (const h of m.holes) { G.cyl(.3, .3, .04, X(h), -.04, Z(h), 0x2a3f8f, { seg: 18 }); G.tor(.32, .05, X(h), -.03, Z(h), 0xffffff, { rot: [Math.PI / 2, 0, 0], seg: 18 }); } star(G, X(m.goal), -.05, Z(m.goal), .36); board.add(meshOf(G));
  const Bg = new Geo(), R = .21; Bg.sph(R, 0, 0, 0, 0xff4fa0, { seg: 18, hs: 12 }); Bg.tor(R * .98, .025, 0, 0, 0, PAL.gold, { rot: [Math.PI / 2, 0, 0], seg: 20 }); Bg.cyl(.05, .05, .07, 0, R, 0, PAL.gold, { seg: 8 }); const ball = meshOf(Bg); board.add(ball); const p = { x: X(0), z: Z(0), vx: 0, vz: 0 }; let tx = 0, tz = 0, gx = 0, gz = 0, pt = null, ok = null, won = 0, fall = 0, auto = null; const axis = new V3(), home = () => { Object.assign(p, { x: X(0), z: Z(0), vx: 0, vz: 0 }); ball.scale.setScalar(1); };
  g.mini = { scene: S.scene, cam: S.cam, fit: S.fit, down(x, y) { pt = [x, y]; }, move(x, y) { if (pt) { gx = clamp((x - pt[0]) / 90, -1, 1); gz = clamp((y - pt[1]) / 90, -1, 1); } }, up() { pt = null; gx = gz = 0; }, key(d, on) { if (d[0]) gx = on ? d[0] * .7 : 0; else gz = on ? d[1] * .7 : 0; }, ball: p, m, X, Z };
  while (ok === null) {
    const dt = await g.frame(), a = F.tick(dt); if (a === 'leave') ok = false; if (a === 'reset' && !auto) home(); if (a === 'help' && !auto) { home(); auto = [...m.path]; g.ui.toast('HRONK! Rudy is blowing on the bauble!'); } tx = damp(tx, gx, 9, dt); tz = damp(tz, gz, 9, dt); board.rotation.set(tz * .2, 0, -tx * .2);
    if (won) { won += dt; ball.position.y = .16 + Math.sin(won * 5) * .15 + won * .3; ball.rotation.y += dt * 9; if (won > 1.5) ok = true; } else if (fall > 0) { fall -= dt; ball.scale.setScalar(Math.max(.01, fall / .5)); if (fall <= 0) { home(); g.ui.toast('Whoops! Try again!'); } }
    else if (auto) { const c = auto[0], dx = X(c) - p.x, dz = Z(c) - p.z, d = Math.hypot(dx, dz), v = Math.min(d, dt * 3.2); if (d < .02) auto.shift(); else { p.x += dx / d * v; p.z += dz / d * v; } }
    else for (let i = 0; i < 4; i++) { const h = dt / 4; p.vx += tx * 7.5 * h; p.vz += tz * 7.5 * h; const f = Math.exp(-.9 * h); p.vx *= f; p.vz *= f; p.x += p.vx * h; p.z += p.vz * h; for (const [x0, x1, z0, z1] of segs) { const qx = clamp(p.x, x0, x1), qz = clamp(p.z, z0, z1), nx = p.x - qx, nz = p.z - qz, d = Math.hypot(nx, nz); if (d < R && d > 1e-6) { const ux = nx / d, uz = nz / d, vn = p.vx * ux + p.vz * uz; p.x = qx + ux * R; p.z = qz + uz * R; if (vn < 0) { if (vn < -1.2) g.audio.s('tick'); p.vx -= 1.3 * vn * ux; p.vz -= 1.3 * vn * uz; } } } }
    if (!won) { if (!(fall > 0)) { for (const h of m.holes) if (!auto && Math.hypot(p.x - X(h), p.z - Z(h)) < .27) { fall = .5; p.x = X(h); p.z = Z(h); p.vx = p.vz = 0; g.audio.s('jump'); } if (Math.hypot(p.x - X(m.goal), p.z - Z(m.goal)) < .3) { won = .001; g.audio.s('win'); g.ui.toast('Got it!'); } } ball.position.set(p.x, R - .05, p.z); const sp = Math.hypot(p.vx, p.vz); if (sp > .02) ball.rotateOnWorldAxis(axis.set(p.vz / sp, 0, -p.vx / sp), sp * dt / R); }
  } F.end(); S.dispose(); return ok;
}

export async function cards(g) {
  const F = frame(g, 'MATCH THE PAIRS', 'Tap two cards. Find all six pairs to fix the cocoa machine.', ['leave', 'help'], 70), T = $('#cards'), who = ['rudy', 'xeno', 'dragon', 'starry', 'boogie', 'prime'].map(n => g.ui.portraits[n] ? n : 'becky'), deck = [...who, ...who].map((n, i) => ({ n, i, o: Math.random() })).sort((a, b) => a.o - b.o); let open = [], left = 6, lock = 0, tap = [], ok = null, peek = 0;
  T.replaceChildren(...deck.map((c, i) => { const b = document.createElement('button'); b.innerHTML = '<i><s>❄</s><canvas width="256" height="256"></canvas></i>'; b.querySelector('canvas').getContext('2d').drawImage(g.ui.portraits[c.n], 0, 0); b.onclick = () => { if (tap.length < 2) tap.push(i); }; b.dataset.n = c.n; c.el = b; return b; })); T.classList.add('on'); g.mini = { cards: deck };
  while (ok === null) { const dt = await g.frame(), a = F.tick(dt); if (a === 'leave') ok = false; if (a === 'help') { peek = 2.2; g.ui.toast('HRONK! Quick, have a peek!'); } if (peek > 0) { peek -= dt; deck.forEach(c => c.el.classList.toggle('up', peek > 0 || c.done || open.includes(c))); }
    if (lock > 0 && (lock -= dt) <= 0) { const [x, y] = open; if (x.n === y.n) { x.done = y.done = 1; left--; g.audio.s('gem'); for (const c of open) c.el.classList.add('done'); if (!left) { g.audio.s('win'); g.ui.toast('Memory restored!'); await g.wait(1.3); ok = true; tap = []; } } else { for (const c of open) c.el.classList.remove('up'); } open = []; }
    if (tap.length && lock <= 0 && peek <= 0) { const c = deck[tap.shift()]; if (!c.done && !open.includes(c)) { c.el.classList.add('up'); g.audio.s('swing'); open.push(c); if (open.length === 2) lock = open[0].n === open[1].n ? .45 : .95; } } }
  T.classList.remove('on'); F.end(); return ok;
}
