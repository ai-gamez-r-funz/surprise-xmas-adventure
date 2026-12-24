// Shared by the two tablet games: read-aloud dialogue, toasts, portraits and animations borrowed between characters.
import * as THREE from 'three';
import { V3, rand } from './gfx.js';
import { UI } from './ui.js';
import { models, share } from './characters.js';
const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), BIG = ['dragon', 'xeno', 'starry'], BOTS = ['prime', 'convoy', 'robo', 'boogie'];
export const NAME = { becky: 'Becky', rudy: 'Rudy', julio: 'Julio', beets: 'Beets', pouch: 'Pouch', mei: 'Mei', harry: 'Harry', dragon: 'Ember', starry: 'Starry', xeno: 'The Queen', prime: 'Mecha Prime', convoy: 'Cyber Convoy', robo: 'RoboFriend', boogie: 'Boogie' };
const MOVES = [...['pouch', 'harry', 'beets', 'mei', ...BOTS].map(n => ['julio', n, ['idle', 'talk', 'shrug']]), ...['julio', 'pouch', 'harry', 'beets', 'mei', ...BOTS, ...BIG].map(n => ['becky', n, ['cheer', 'wave']]), ...['julio', 'harry', 'beets', 'mei'].map(n => ['pouch', n, ['sleep', 'flop']]), ...['harry', 'boogie', 'robo', 'becky'].map(n => ['beets', n, ['pep', 'hello']])];
// give every pair that has loaded so far the clips it is missing
export async function lend() { for (const m of MOVES) if (!m.done && models[m[0]] && models[m[1]]) { m.done = 1; for (const c of m[2]) { share(m[0], m[1], [c]); await wait(8); } } }

export class CosyUI extends UI {
  // dialogue can be read aloud, for anybody who is still learning to read (or is just very cosy)
  async say(who, text, o = {}) { this.speak(who, text); await super.say(who, text, { ...o, name: NAME[who] }); if (this.g.voice) speechSynthesis.cancel(); }
  speak(who, text) { if (!this.g.voice || !window.speechSynthesis) return; speechSynthesis.cancel(); const caps = text === text.toUpperCase(), u = new SpeechSynthesisUtterance((caps ? text.toLowerCase() : text.replace(/[A-Z]{2,}/g, m => m.toLowerCase())).replace(/\*/g, '')); u.lang = 'en-GB'; u.rate = { pouch: .8, beets: 1.2, boogie: 1.15 }[who] || 1; u.pitch = { xeno: .3, prime: .4, convoy: .5, rudy: .6, dragon: .6, starry: .7, becky: 1.1, beets: 1.7, robo: 1.6, boogie: 1.7, mei: 1.5, harry: 1.5, julio: 1.4 }[who] || 1; speechSynthesis.speak(u); }
  toast(t) { const e = $('#toast'); e.textContent = t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(this.tT); this.tT = setTimeout(() => e.classList.remove('on'), 2200 + t.length * 45); }
  emote(p, t, c, s = 1) { const el = document.createElement('div'); el.className = 'pop'; el.textContent = t; el.style.color = c; $('#labels').append(el); const q0 = p.clone(), r = rand(9); this.g.fx.time(1.6, k => { const q = this.project(q0); el.style.transform = `translate(${q.x + Math.sin(r + k * 5) * 10}px,${q.y - k * 46}px) translate(-50%,-50%) scale(${s * Math.min(1, k * 6)})`; el.style.opacity = 1 - Math.max(0, k - .6) / .4; }, () => el.remove()); }
}

export function studio() { const sc = new THREE.Scene(), l = new THREE.DirectionalLight(0xfff3e0, 2.6); l.position.set(2, 3, 4); sc.add(l, new THREE.HemisphereLight(0xffffff, 0xa890d0, 1.9)); return sc; }
// a head-and-shoulders picture; shoot(w, h, camera, scene) renders it to a canvas
export function portrait(n, sc, shoot) { const b = { becky: [.885, .27, .28], julio: [.86, .4, .3], rudy: [.66, .72, .5], xeno: [.88, .42, .8], dragon: [.84, .42, .7], starry: [.8, .5, .4], beets: [.8, .42, .25], pouch: [.8, .42, .25], mei: [.84, .42, .25], harry: [.82, .42, .25], prime: [.86, .42, .3], convoy: [.86, .42, .3], robo: [.8, .5, .25], boogie: [.85, .45, .25] }[n], m = models[n], par = m.group.parent, cam = new THREE.PerspectiveCamera(24, 1, .01, 100), H = m.cfg.height, mix = new THREE.AnimationMixer(m.group); mix.clipAction(m.clips.idle).play(); mix.setTime(.05); sc.add(m.group); m.group.updateMatrixWorld(true); const hd = (m.bones.Head || m.bones.head || m.bones.Neck).getWorldPosition(new V3()), d = b[1] * H / Math.tan(12 * Math.PI / 180) * .62; cam.position.set(hd.x + Math.sin(b[2]) * d, H * b[0] + d * .05, hd.z + Math.cos(b[2]) * d); cam.lookAt(hd.x, H * b[0], hd.z); const k = shoot(256, 256, cam, sc); mix.stopAllAction(); mix.uncacheRoot(m.group); par.add(m.group); return k; }
