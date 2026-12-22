// Keyboard + mouse, gamepad and touch, merged into one set of actions.
import { clamp } from './gfx.js';
const KEYS = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'jump', KeyJ: 'attack', KeyK: 'heavy', KeyE: 'use', Enter: 'use', ShiftLeft: 'dash', ShiftRight: 'dash', KeyL: 'super', KeyQ: 'super', Escape: 'pause', KeyP: 'pause' };
const PAD = { 0: 'jump', 2: 'attack', 3: 'heavy', 1: 'use', 5: 'dash', 7: 'dash', 4: 'super', 6: 'super', 9: 'pause', 12: 'up', 13: 'down', 14: 'left', 15: 'right' };
export class Input {
  constructor(el) {
    this.down = {}; this.hit = {}; this.pend = {}; this.padPrev = {}; this.x = 0; this.y = 0; this.lookX = 0; this.lookY = 0; this.zoom = 0; this.device = 'key'; this.stick = { x: 0, y: 0 }; this.any = false;
    addEventListener('keydown', e => { const a = KEYS[e.code]; if (a) { if (!e.repeat) { this.pend[a] = true; this.any = true; } this.down[a] = true; this.setDevice('key'); if (e.target === document.body || e.code !== 'Enter') e.preventDefault(); } });
    addEventListener('keyup', e => { const a = KEYS[e.code]; if (a) this.down[a] = false; }); addEventListener('blur', () => { this.down = {}; });
    let drag = null; el.addEventListener('mousedown', e => { if (e.button === 0) { this.pend.attack = true; this.any = true; } if (e.button === 2) this.pend.heavy = true; drag = [e.clientX, e.clientY]; this.setDevice('key'); });
    addEventListener('mousemove', e => { if (document.pointerLockElement === el) { this.lookX += e.movementX * .0026; this.lookY += e.movementY * .0022; } else if (drag) { this.lookX += (e.clientX - drag[0]) * .006; this.lookY += (e.clientY - drag[1]) * .004; drag = [e.clientX, e.clientY]; } });
    addEventListener('mouseup', () => { drag = null; }); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('wheel', e => { this.zoom += Math.sign(e.deltaY); }, { passive: true });
    this.touch(el);
  }
  setDevice(d) { if (this.device !== d) { this.device = d; document.body.dataset.device = d; this.onDevice?.(d); } }
  touch(el) {
    const st = document.getElementById('stick'), nub = document.getElementById('nub'); let sid = null, lid = null, o, l;
    el.addEventListener('touchstart', e => { this.setDevice('touch'); this.any = true; for (const t of e.changedTouches) { if (t.clientX < innerWidth * .45 && sid === null) { sid = t.identifier; o = [t.clientX, t.clientY]; st.style.cssText = `display:block;left:${o[0]}px;top:${o[1]}px`; } else if (lid === null) { lid = t.identifier; l = [t.clientX, t.clientY]; } } e.preventDefault(); }, { passive: false });
    el.addEventListener('touchmove', e => { for (const t of e.changedTouches) { if (t.identifier === sid) { let x = (t.clientX - o[0]) / 48, y = (t.clientY - o[1]) / 48; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } this.stick = { x, y: -y }; nub.style.transform = `translate(${x * 40}px,${y * 40}px)`; } else if (t.identifier === lid) { this.lookX += (t.clientX - l[0]) * .008; this.lookY += (t.clientY - l[1]) * .005; l = [t.clientX, t.clientY]; } } e.preventDefault(); }, { passive: false });
    const end = e => { for (const t of e.changedTouches) { if (t.identifier === sid) { sid = null; this.stick = { x: 0, y: 0 }; st.style.display = 'none'; nub.style.transform = ''; } if (t.identifier === lid) lid = null; } }; el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    for (const b of document.querySelectorAll('[data-act]')) { b.addEventListener('touchstart', e => { this.setDevice('touch'); this.pend[b.dataset.act] = true; this.down[b.dataset.act] = true; e.preventDefault(); }, { passive: false }); b.addEventListener('touchend', e => { this.down[b.dataset.act] = false; e.preventDefault(); }, { passive: false }); }
  }
  poll(dt) {
    this.hit = this.pend; this.pend = {}; const d = this.down; let x = (d.right ? 1 : 0) - (d.left ? 1 : 0), y = (d.up ? 1 : 0) - (d.down ? 1 : 0); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } if (this.stick.x || this.stick.y) { x = this.stick.x; y = this.stick.y; }
    this.padHeld = {}; for (const p of navigator.getGamepads?.() || []) { if (!p) continue; const ax = i => Math.abs(p.axes[i] || 0) > .18 ? p.axes[i] : 0; if (ax(0) || ax(1)) { x = ax(0); y = -ax(1); this.setDevice('pad'); } this.lookX += ax(2) * dt * 3; this.lookY += ax(3) * dt * 2; p.buttons.forEach((b, i) => { const a = PAD[i], k = p.index + ':' + i; if (!a) return; if (b.pressed) { this.padHeld[a] = true; if (!this.padPrev[k]) { this.hit[a] = true; this.any = true; this.setDevice('pad'); } } this.padPrev[k] = b.pressed; }); if (this.padHeld.up || this.padHeld.down || this.padHeld.left || this.padHeld.right) { x = (this.padHeld.right ? 1 : 0) - (this.padHeld.left ? 1 : 0); y = (this.padHeld.up ? 1 : 0) - (this.padHeld.down ? 1 : 0); } }
    this.x = clamp(x, -1, 1); this.y = clamp(y, -1, 1);
  }
  held(a) { return !!(this.down[a] || this.padHeld?.[a]); }
  take(a) { const h = this.hit[a]; this.hit[a] = false; return !!h; }
  clear() { this.hit = {}; this.pend = {}; this.lookX = this.lookY = this.zoom = 0; }
  label(a) { return { key: { use: 'E', attack: 'J', heavy: 'K', jump: 'SPACE', dash: 'SHIFT', super: 'L' }, pad: { use: 'B', attack: 'X', heavy: 'Y', jump: 'A', dash: 'RB', super: 'LB' }, touch: { use: '★', attack: '👊', heavy: '💥', jump: '⤴', dash: '»', super: '✦' } }[this.device][a]; }
}
