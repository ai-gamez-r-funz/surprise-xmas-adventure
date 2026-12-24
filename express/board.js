// The rules, with no graphics: a grid of cracker halves and humbugs. y = 0 is the bottom row.
export const W = 8, H = 13, WILD = 99, OFF = [[1, 0], [0, 1], [-1, 0], [0, -1]];
let uid = 1;
export class Board {
  constructor(need = 4, r = Math.random) { this.need = need; this.r = r; this.g = Array.from({ length: W * H }, () => null); }
  at(x, y) { return x < 0 || x >= W || y < 0 || y >= H ? undefined : this.g[y * W + x]; }
  set(x, y, c) { this.g[y * W + x] = c; }
  each(f) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = this.g[y * W + x]; if (c) f(c, x, y); } }
  humbugs() { let n = 0; this.each(c => { n += c.hum ? 1 : 0; }); return n; }
  // humbugs never start next to two of their own colour in a line, so nothing is solved before you arrive
  fill(n, colours, rows) { let k = 0; for (let t = 0; t < 6000 && k < n; t++) { const x = this.r() * W | 0, y = this.r() * rows | 0; if (this.at(x, y)) continue; const c = colours[k % colours.length], same = (dx, dy) => this.at(x + dx, y + dy)?.c === c; if ([[1, 0], [0, 1]].some(([a, b]) => same(a, b) && same(-a, -b) || same(a, b) && same(2 * a, 2 * b) || same(-a, -b) && same(-2 * a, -2 * b))) continue; if (this.need === 3 && OFF.some(([a, b]) => same(a, b))) continue; this.set(x, y, { id: uid++, c, hum: true }); k++; } return k; }
  piece(a, b) { return { x: 3, y: H - 1, r: 0, a: { id: uid++, ...a }, b: { id: uid++, ...b } }; }
  cells(p) { const [dx, dy] = OFF[p.r]; return [[p.x, p.y, p.a], [p.x + dx, p.y + dy, p.b]]; }
  fits(p) { return this.cells(p).every(([x, y]) => x >= 0 && x < W && y >= 0 && (y >= H || !this.at(x, y))); }
  move(p, dx, dy) { const q = { ...p, x: p.x + dx, y: p.y + dy }; if (!this.fits(q)) return false; p.x = q.x; p.y = q.y; return true; }
  rotate(p, d = 1) { const r = (p.r + d + 4) % 4; for (const [kx, ky] of [[0, 0], [-1, 0], [1, 0], [0, 1]]) { const q = { ...p, r, x: p.x + kx, y: p.y + ky }; if (this.fits(q)) { Object.assign(p, q); return true; } } return false; }
  floor(p) { const q = { ...p }; while (this.move(q, 0, -1)); return q; }
  // returns false when part of the cracker is sticking out of the top
  place(p) { let ok = true; const [A, B] = this.cells(p); p.a.link = p.b.id; p.b.link = p.a.id; for (const [x, y, c] of [A, B]) if (y < H) this.set(x, y, c); else { ok = false; (c === p.a ? p.b : p.a).link = 0; } return ok; }
  matches() { const hit = new Set(), runs = []; const scan = (cells) => { for (let i = 0; i < cells.length; i++) { const first = cells[i]; if (!first[2]) continue; let col = WILD, j = i; while (j < cells.length && cells[j][2] && (cells[j][2].c === WILD || col === WILD || cells[j][2].c === col)) { if (cells[j][2].c !== WILD) col = cells[j][2].c; j++; } if (j - i >= this.need) { runs.push({ c: col, n: j - i }); for (let k = i; k < j; k++) hit.add(cells[k][1] * W + cells[k][0]); while (i + 1 < j && cells[i + 1][2].c === col) i++; } } };
    for (let y = 0; y < H; y++) scan(Array.from({ length: W }, (_, x) => [x, y, this.at(x, y)])); for (let x = 0; x < W; x++) scan(Array.from({ length: H }, (_, y) => [x, y, this.at(x, y)])); return { hit: [...hit].map(i => [i % W, i / W | 0, this.g[i]]), runs }; }
  remove(list) { const gone = new Set(list.map(q => q[2].id)); for (const [x, y] of list) this.set(x, y, null); this.each(c => { if (c.link && gone.has(c.link)) c.link = 0; }); }
  // everything loose drops one row; linked halves only drop together. True while anything moved.
  fall() { let any = false; const pos = {}; this.each((c, x, y) => { pos[c.id] = [x, y]; }); const done = new Set(); for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) { const c = this.at(x, y); if (!c || c.hum || done.has(c.id)) continue; const o = c.link && pos[c.link]; if (o && o[1] === y) { const a = this.at(x, y - 1), b = this.at(o[0], y - 1); if (a || b) continue; const d = this.at(o[0], o[1]); this.set(x, y, null); this.set(o[0], y, null); this.set(x, y - 1, c); this.set(o[0], y - 1, d); done.add(c.id).add(d.id); any = true; } else if (!this.at(x, y - 1)) { this.set(x, y, null); this.set(x, y - 1, c); done.add(c.id); any = true; } } return any; }
  settle() { while (this.fall()); }
  clone() { const b = new Board(this.need, this.r); b.g = this.g.map(c => c && { ...c }); return b; }
}
// colours: 0 red (Ember) 1 green (Becky and the elves) 2 blue (Starry) 3 gold (the robots) 4 silver (the mechs) 5 purple (The Queen)
// shakes: how many times a stuffed box can be shaken down before the stop has to be tried again
export const MODES = {
  cosy: { name: 'COSY', need: 3, fall: 1.5, quick: .8, hum: [6, 8, 10, 11, 12, 14], rows: [4, 5, 6, 6, 7, 7], wild: [0, .06, .1, .13, .16, .18], kind: .8, charge: 14, shakes: 99, mult: 1 },
  jolly: { name: 'JOLLY', need: 3, fall: .85, quick: .45, hum: [8, 10, 12, 14, 16, 18], rows: [5, 6, 7, 7, 8, 8], wild: [0, .04, .07, .1, .13, .15], kind: .65, charge: 16, shakes: 3, mult: 2 },
  blizzard: { name: 'BLIZZARD', need: 4, fall: .55, quick: .24, hum: [14, 16, 18, 20, 23, 26], rows: [6, 7, 7, 8, 8, 8], wild: [.03, .06, .08, .1, .12, .14], kind: .5, charge: 20, shakes: 2, mult: 4 },
};
// the newcomer's colour is always in play; Blizzard rotates the older ones out, because four in a row is quite enough
export const coloursFor = (mode, stop) => { const all = [0, 1, 2, 3, 4, 5].slice(0, Math.min(6, stop + 2)); return mode === 'blizzard' && all.length > 3 ? (stop === 5 ? [0, 1, 2, 5] : [stop % 2, ...all.slice(-2)]) : all; };
// what the elves hand you: mostly colours you still need, never one whose humbugs have all gone, sometimes a wild half or a bell (double points)
export function deal(b, colours, M, stop, r = Math.random) { const left = []; b.each(c => { if (c.hum) left.push(c.c); }); const live = colours.filter(c => left.includes(c)), any = live.length ? live : colours, one = () => { if (r() < M.wild[stop]) return { c: WILD }; const c = left.length && r() < M.kind ? left[r() * left.length | 0] : any[r() * any.length | 0]; return r() < .07 ? { c, bell: true } : { c }; }; return [one(), one()]; }
// passengers who have been cheered up lend a hand: each returns the cells it clears
export const HELP = {
  rudy: () => null, // next cracker is wild, handled by the game
  dragon: b => { const o = []; let rows = 0; for (let y = 0; y < H && rows < 2; y++) { const row = []; for (let x = 0; x < W; x++) if (b.at(x, y)) row.push([x, y, b.at(x, y)]); if (row.length) { o.push(...row); rows++; } } return o; },
  starry: b => { const o = []; b.each((c, x, y) => { if (c.hum) o.push([x, y, c, b.r()]); }); return o.sort((p, q) => p[3] - q[3]).slice(0, 4); },
  boogie: b => { const n = {}; b.each(c => { if (c.c !== WILD) n[c.c] = (n[c.c] || 0) + 1; }); const k = Object.keys(n).sort((p, q) => n[q] - n[p])[0], o = []; b.each((c, x, y) => { if (String(c.c) === k) o.push([x, y, c]); }); return o; },
  prime: b => { const h = Array.from({ length: W }, (_, x) => { let t = 0; for (let y = 0; y < H; y++) if (b.at(x, y)) t = y + 1; return [t, x]; }).sort((p, q) => q[0] - p[0]).slice(0, 2).map(q => q[1]), o = []; b.each((c, x, y) => { if (h.includes(x)) o.push([x, y, c]); }); return o; },
  xeno: b => { const o = []; b.each((c, x, y) => { if (!c.hum) o.push([x, y, c]); }); return o; },
};
export const ORDER = ['dragon', 'starry', 'boogie', 'prime', 'xeno']; // one new friend per stop
// a good shake: every loose cracker falls out of the top half
export const shaken = b => { const o = []; b.each((c, x, y) => { if (!c.hum && y >= 3) o.push([x, y, c]); }); return o; };
