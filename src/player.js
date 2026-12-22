// Becky on foot (and on Rudy), plus the chase camera.
import * as THREE from 'three';
import { V3, clamp, damp, dampAng, angDiff, lerp, rand, pick, TAU } from './gfx.js';
import { SPOTS, BED } from './story.js';
import { Actor } from './characters.js';

export class Cam {
  constructor(g) { this.g = g; this.yaw = .5; this.pitch = .3; this.dist = 7.5; this.look = new V3(0, 1, 0); this.pos = new V3(0, 5, 12); this.cine = null; this.fov = 50; }
  // cinematic shot: from/to positions & look targets, eased over t seconds
  shot(p0, l0, p1 = p0, l1 = l0, t = 3, fov = 45) { this.cine = { p0: p0.clone(), l0: l0.clone(), p1: p1.clone(), l1: l1.clone(), t: 0, d: t, fov }; }
  end(snap) { this.cine = null; if (snap) this.snap = true; }
  update(dt, tgt, h, o = {}) {
    const inp = this.g.input, c = this.g.camera; let P, L, fov = 50;
    if (this.cine) { const k = this.cine; k.t += dt; const e = clamp(k.t / k.d), s = e * e * (3 - 2 * e); P = new V3().lerpVectors(k.p0, k.p1, s); L = new V3().lerpVectors(k.l0, k.l1, s); this.look.copy(L); this.pos.copy(P); fov = k.fov; this.fov = fov; }
    else if (o.pos) { const k = this.snap ? 1 : 1 - Math.exp(-5 * dt); this.pos.lerp(o.pos, k); this.look.lerp(o.look, k); fov = o.fov || 48; }
    else {
      this.yaw -= inp.lookX; this.pitch = clamp(this.pitch + inp.lookY, .06, 1.15); this.dist = clamp(this.dist + inp.zoom * .7, 4, 14); if (Math.abs(inp.lookX) > .001) this.manual = 1.6; this.manual = Math.max(0, (this.manual || 0) - dt);
      if (!this.manual && o.moving) this.yaw = dampAng(this.yaw, o.face + Math.PI, (o.ride ? 1.9 : .75) * (Math.abs(angDiff(this.yaw, o.face + Math.PI)) > 2.6 ? 0 : 1), dt);
      const d = this.dist * (o.ride ? 1.3 : 1); L = new V3(tgt.x, tgt.y + h, tgt.z); P = new V3(L.x + Math.sin(this.yaw) * Math.cos(this.pitch) * d, L.y + .2 + Math.sin(this.pitch) * d, L.z + Math.cos(this.yaw) * Math.cos(this.pitch) * d);
      // pull in when a building blocks the view
      let k = 1; for (const b of this.g.world.buildings) { const cc = b.col; for (let t = .3; t <= 1; t += .1) { const x = lerp(L.x, P.x, t), y = lerp(L.y, P.y, t), z = lerp(L.z, P.z, t), dx = x - cc.x, dz = z - cc.z; if (dx * dx + dz * dz > cc.r * cc.r) continue; const lx = dx * cc.c - dz * cc.s, lz = dx * cc.s + dz * cc.c; if (Math.abs(lx) < cc.hw + .4 && Math.abs(lz) < cc.hd + .4 && y < this.g.world.heightAt(cc, x, z) + .5) { k = Math.min(k, t - .1); break; } } } this.kk = damp(this.kk ?? 1, k, k < (this.kk ?? 1) ? 14 : 3, dt); P.lerpVectors(L, P, this.kk);
      if (this.snap) { this.look.copy(L); this.pos.copy(P); } else { this.look.x = damp(this.look.x, L.x, 14, dt); this.look.z = damp(this.look.z, L.z, 14, dt); this.look.y = damp(this.look.y, L.y, 7, dt); this.pos.lerp(P, 1 - Math.exp(-12 * dt)); } fov = 50 + (o.ride ? 6 : 0);
    }
    this.snap = false; inp.lookX = inp.lookY = inp.zoom = 0; const s = this.g.fx.shake ** 2 * .9, t = performance.now() * .05; c.position.copy(this.pos); c.position.x += Math.sin(t * 1.7) * s; c.position.y += Math.sin(t * 2.3) * s; c.position.y = Math.max(.4, c.position.y); c.lookAt(this.look); c.rotation.z += Math.sin(t * 1.3) * s * .03; this.fov = this.cine ? fov : damp(this.fov, fov, 5, dt); const asp = c.aspect < 1 ? 1.35 : 1; if (Math.abs(c.fov - this.fov * asp) > .01) { c.fov = this.fov * asp; c.updateProjectionMatrix(); }
  }
}

export class Player {
  constructor(g) { this.g = g; this.a = new Actor('becky'); g.scene.add(this.a.root); this.p = new V3(2, 0, 13); this.v = new V3(); this.y = 0; this.vy = 0; this.face = Math.PI; this.ground = true; this.jumps = 0; this.lock = 0; this.combo = 0; this.free = false; this.ride = false; this.inv = 0; this.stepT = 0; this.dashT = 0; this.coyote = 0; }
  get pos() { return this._pos ||= new V3(), this._pos.set(this.p.x, this.y, this.p.z); }
  put(x, z, face) { this.p.set(x, 0, z); this.y = 0; this.v.set(0, 0, 0); if (face !== undefined) this.face = face; this.sync(); }
  sync() { this.a.root.position.set(this.p.x, this.y, this.p.z); this.a.root.rotation.y = this.face; }
  mount(on) { this.ride = on; const g = this.g; if (on) { g.audio.s('jump'); g.fx.puff(this.pos, 6); this.p.copy(g.rudy.p); } else { this.vy = 8; this.ground = false; g.rudy.p.copy(this.p); } g.rudy.ridden = on; }
  hurt(from, n = 3) { if (this.inv > 0 || this.ride || !this.g.playing) return; this.inv = 1.4; const g = this.g, d = Math.atan2(this.p.x - from.x, this.p.z - from.z); this.v.set(Math.sin(d) * 9, 0, Math.cos(d) * 9); this.vy = 5; this.ground = false; this.lock = .4; this.a.flash(0xff3048, .3); this.a.play('dizzy', { from: .4, speed: 1.4, restart: true }); g.fx.hit(this.pos.clone().setY(this.y + 1), .5, 0xff5f5f); g.audio.s('hit'); g.fx.addShake(.35); const lost = Math.min(n, g.spirit | 0); g.spirit -= lost; for (let i = 0; i < lost; i++) g.spark(this.p.x, this.p.z, true); }
  update(dt) {
    const g = this.g, w = g.world, inp = g.input, a = this.a, on = this.free && !g.cam.cine; this.lock = Math.max(0, this.lock - dt); this.inv = Math.max(0, this.inv - dt); this.dashT = Math.max(0, this.dashT - dt);
    let mx = 0, mz = 0; if (on && !(this.lock > 0 && this.ground && !this.ride)) { const y = g.cam.yaw; mx = -Math.sin(y) * inp.y + Math.cos(y) * inp.x; mz = -Math.cos(y) * inp.y - Math.sin(y) * inp.x; } if (this.auto) { const dx = this.auto.x - this.p.x, dz = this.auto.z - this.p.z, d = Math.hypot(dx, dz); if (d < .25) this.auto = null; else { mx = dx / d * .5; mz = dz / d * .5; } }
    const m = Math.min(1, Math.hypot(mx, mz)), ice = w.onIce(this.p) && this.y < .3, top = this.ride ? 17 : 8.6, acc = ice ? 1.6 : this.ride ? 3.2 : this.ground ? 12 : 5;
    if (m > .05) { const f = Math.atan2(mx, mz); this.face = dampAng(this.face, f, this.ride ? 5 : 14, dt); if (this.ride) { mx = Math.sin(this.face) * m; mz = Math.cos(this.face) * m; } }
    if (this.dashT <= 0) { this.v.x = damp(this.v.x, mx * top, acc, dt); this.v.z = damp(this.v.z, mz * top, acc, dt); }
    this.coyote = this.ground ? .12 : this.coyote - dt; if (on && inp.take('jump') && (this.coyote > 0 || this.jumps < 2) && this.lock <= .15) { if (this.coyote <= 0) { this.jumps = 2; g.fx.ring(this.pos, 1.4, 0xffe45c, .3, 0); g.fx.sparkle(this.pos, undefined, 6, .6); } else this.jumps = 1; this.vy = this.ride ? 12.5 : this.jumps === 2 ? 11 : 11.8; this.ground = false; this.coyote = 0; g.audio.s('jump', { p: this.jumps === 2 ? 1.3 : 1 }); a.squash(3.5); if (!this.ride) a.play('jump', { loop: false, from: .12, speed: .95, fade: .06, restart: true }); }
    if (on && inp.take('dash') && !this.ride && this.dashT <= 0 && this.lock <= 0) { this.dashT = .26; this.inv = Math.max(this.inv, .3); this.v.set(Math.sin(this.face) * 20, 0, Math.cos(this.face) * 20); g.audio.s('dash'); g.fx.puff(this.pos, 7, .5); a.squash(-3); }
    if (on && !this.ride) { if (inp.take('attack')) this.attack(false); else if (inp.take('heavy')) this.attack(true); }
    this.vy -= (this.vy < 0 ? 34 : 27) * dt; this.y += this.vy * dt; this.p.x += this.v.x * dt; this.p.z += this.v.z * dt; w.resolve(this.p, this.ride ? .9 : .42, this.y);
    const fl = w.floor(this.p, this.y + Math.max(0, -this.vy * dt)), was = this.ground; if (this.y <= fl + .001 || (was && this.vy <= 0 && this.y - fl < .5)) { this.y = was && this.y > fl ? Math.max(fl, this.y - 9 * dt) : fl; if (!was) { if (this.vy < -7) { g.fx.puff(this.pos, this.ride ? 9 : 5, .4); g.audio.s('land'); a.squash(-4); } this.jumps = 0; } this.vy = 0; this.ground = true; } else this.ground = false;
    for (const t of w.train) if (this.ground && this.y > 1.5 && Math.hypot(t.c.x - this.p.x, t.c.z - this.p.z) < t.c.r + .3) { this.p.x += t.c.vx * dt; this.p.z += t.c.vz * dt; }
    const sp = Math.hypot(this.v.x, this.v.z);
    if (this.ride) { const r = g.rudy; r.p.copy(this.p); r.face = this.face; r.y = this.y; r.a.play(!this.ground ? 'run' : sp > 9 ? 'sprint' : sp > 1 ? 'walk' : 'idle', { speed: sp > 9 ? 1.25 : sp > 1 ? 1.6 : 1, fade: .15 }); a.play('sit', { loop: false, from: 1.95, speed: .0001, fade: .1 }); a.root.position.set(this.p.x - Math.sin(this.face) * .12, this.y + .42 + Math.abs(Math.sin(g.time * 9)) * .09 * clamp(sp / 9), this.p.z - Math.cos(this.face) * .12); a.root.rotation.y = this.face; if (this.ground && sp > 9 && Math.random() < dt * 22) g.fx.puff(this.pos, 1, .55); }
    else { if (this.ground && this.lock <= 0 && !this.anim) { if (this.dashT > 0) a.play('sprint', { speed: 1.4, fade: .05 }); else if (sp > 4.2) a.play('run', { speed: sp / 6.4, fade: .12 }); else if (sp > .5) a.play('walk', { speed: Math.max(.8, sp / 1.9), fade: .15 }); else a.play(this.idle || 'idle', { fade: .22 }); if (sp > 5 && (this.stepT -= dt) < 0) { this.stepT = .27; g.audio.s('step'); g.fx.puff(this.pos, 1, .28, 0xffffff, 1); } } this.sync(); }
    a.root.visible = !(this.inv > 0 && this.dashT <= 0 && this.lock <= 0 && Math.sin(g.time * 45) > .3) || !on; a.update(dt);
  }
  attack(heavy) { if (this.lock > .12) return; const g = this.g, M = heavy ? { c: 'spin', from: .55, sp: 1.9, hit: .3, d: .75, r: 2.9, dmg: 3 } : [{ c: 'slash', from: .42, sp: 2.4, hit: .1, d: .27, r: 2.2, dmg: 1 }, { c: 'push', from: .5, sp: 2.6, hit: .08, d: .27, r: 2.2, dmg: 1 }, { c: 'kick', from: .34, sp: 1.9, hit: .14, d: .45, r: 2.5, dmg: 2 }][this.combo % 3]; if (g.time - (this.last || 0) > .9) { this.combo = 0; if (!heavy) return this.last = g.time, this.attack(false); } this.last = g.time; this.combo++; this.lock = M.d; this.a.play(M.c, { loop: false, from: M.from, speed: M.sp, fade: .05, restart: true }); g.audio.s('swing', {}); const f = this.face; if (this.ground) { this.v.x += Math.sin(f) * 4; this.v.z += Math.cos(f) * 4; }
    g.fx.time(M.hit, null, () => { const c = this.pos.clone(); c.y += 1; c.x += Math.sin(this.face) * .9; c.z += Math.cos(this.face) * .9; g.fx.burst(c, { n: 4, speed: 5, colors: [0xffffff, 0xff8bd0], kind: 2, size: .5, life: .2 }); g.onBeckyHit?.(c, M.r * (heavy ? 1.25 : 1), M.dmg, this.face); }); }
}

export class Rudy {
  constructor(g) { this.g = g; this.a = new Actor('rudy'); g.scene.add(this.a.root); this.p = new V3(6, 0, 11); this.y = 0; this.face = -2; this.t = 0; this.tgt = null; }
  update(dt) { const g = this.g, a = this.a; if (!this.ridden) { this.y = 0; this.t -= dt; const q = this.follow || null; if (q) { const d = Math.hypot(q.x - this.p.x, q.z - this.p.z); if (d > 3.4) this.tgt = q; else if (d < 2.6) this.tgt = null; } if (this.tgt) { const dx = this.tgt.x - this.p.x, dz = this.tgt.z - this.p.z, d = Math.hypot(dx, dz), sp = d > 9 ? 9 : d > 4 ? 5.5 : 2.3; if (d < .5) this.tgt = null; else { this.face = dampAng(this.face, Math.atan2(dx, dz), 6, dt); this.p.x += Math.sin(this.face) * sp * dt; this.p.z += Math.cos(this.face) * sp * dt; g.world.resolve(this.p, .8); a.play(sp > 4 ? 'sprint' : 'walk', { speed: sp > 4 ? 1 : 1.2 }); } } else a.play(this.t % 14 > 7 ? 'idle2' : 'idle'); } a.root.position.set(this.p.x, this.y, this.p.z); a.root.rotation.y = this.face; a.update(dt); }
}
export class Npc {
  constructor(g, name, x, z, face) { this.g = g; this.a = new Actor(name); g.scene.add(this.a.root); this.p = new V3(x, 0, z); this.face = face; this.clip = 'idle'; this.cT = 0; this.home = [x, z]; }
  do(c, o = {}) { this.clip = c; this.opt = o; this.a.play(c, { ...o, restart: true }); this.cT = o.t ?? (o.loop === false ? this.a.dur(c) / (o.speed || 1) : 1e9); }
  update(dt) { const g = this.g; if (this.cT > 0 && (this.cT -= dt) <= 0) { this.clip = 'idle'; } if (this.clip === 'idle') this.a.play('idle', { fade: .25 }); if (this.lookAt) this.face = dampAng(this.face, Math.atan2(this.lookAt.x - this.p.x, this.lookAt.z - this.p.z), 5, dt); this.a.root.position.copy(this.p); this.a.root.rotation.y = this.face; this.a.update(dt); }
}

// Beets, Pouch and Mei: an Npc with something to do while they wait.
export class Elf extends Npc {
  constructor(g, name) { const [x, z, f] = SPOTS[name]; super(g, name, x, z, f); this.name = name; this.y = 0; this.on = false; this.asleep = false; this.et = rand(1); this.a.root.visible = false; }
  spot() { const [x, z, f] = SPOTS[this.name]; this.p.set(x, 0, z); this.y = this.name === 'mei' ? .35 : 0; this.face = f; this.lookAt = null; this.clip = 'idle'; this.cT = 0; this.asleep = false; }
  bed(on) { if (!on) return this.spot(); this.asleep = true; this.clip = 'idle'; this.lookAt = null; this.p.set(BED.x, 0, BED.z); this.y = .74; this.face = BED.ry; }
  act() { const [c, o] = this.name === 'beets' ? pick([['pep', { speed: 1.3, t: 4 }], ['cheer', { speed: 1.4, t: 3 }], ['hello', { speed: 1.4, t: 3 }], ['jump', { speed: 1, t: 1.7 }]]) : this.name === 'mei' ? pick([['sing', { t: 3.9 }], ['sing2', { t: 4.6 }], ['talk2', { t: 5 }], ['listen', { t: 4 }]]) : pick([['idle', { t: 3 }], ['dizzy', { t: 5, speed: .5 }]]); this.a.play(c, { speed: o.speed || 1, fade: .3, restart: true }); this.at = o.t; }
  update(dt) {
    this.a.root.visible = this.on && !this.g.inBattle; if (!this.on) return; if (this.cT > 0 && (this.cT -= dt) <= 0) this.clip = 'idle'; const free = this.clip === 'idle';
    if (free && this.asleep) this.a.play('sleep', { fade: .3 }); else if (free) { if ((this.at = (this.at || 0) - dt) <= 0) this.act(); } else this.at = 0;
    if (this.lookAt && !this.asleep) this.face = dampAng(this.face, Math.atan2(this.lookAt.x - this.p.x, this.lookAt.z - this.p.z), 5, dt);
    if ((this.et -= dt) < 0 && this.a.root.visible && this.g.hudShown) { this.et = this.name === 'beets' ? 2.2 : 1.5; const h = this.p.clone().setY(this.y + (this.asleep ? .9 : this.a.height + .35)); h.x += rand(-.4, .4); if (this.name === 'pouch' && (this.asleep || !this.g.rested)) this.g.ui.emote(h, 'z', '#c9bcff', 1.1); else if (this.name === 'mei') this.g.ui.emote(h, pick(['♪', '♫']), pick(['#7fe3ff', '#ff8bd0', '#ffe45c'])); else if (this.name === 'beets') this.g.ui.emote(h, '!', '#ff6a5b'); }
    this.a.root.position.set(this.p.x, this.y, this.p.z); this.a.root.rotation.y = this.face; this.a.update(dt);
  }
}
