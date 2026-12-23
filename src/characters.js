// Loads the Meshy GLBs, converts them to cel shading + ink outlines, strips root motion,
// and shares animation clips between rigs (all humanoids use Mixamo bone names).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { clone as skClone } from 'three/addons/utils/SkeletonUtils.js';
import { plainToon, outlineMat, smoothNormals, clamp } from './gfx.js';

const ROOT = new URL('../Models/', import.meta.url).href;
export const CAST = {
  becky: { file: 'Meshy_AI_Neon_Daydream_20261221_animate_compressed.glb', lift: 1.55, height: 1.75, outline: .8 },
  julio: { file: 'Meshy_AI_rigged_julio_elf_20261212_animate_compressed.glb', lift: 1.45, height: 1.35, outline: .8 },
  pouch: { file: 'Meshy_AI_floor4_tired_elf_3d_20261222_animate_compressed.glb', lift: 1.4, height: 1.4, outline: .8 },
  beets: { file: 'Meshy_AI_floor3_excited_elf_3d_20261222_animate_compressed.glb', lift: 1.4, height: 1.25, outline: .8 },
  mei: { file: 'Meshy_AI_floor5_joyful_elf_3d_20261222_animate_compressed.glb', lift: 1.4, height: 1.4, outline: .8 },
  rudy: { file: 'Meshy_AI_Jolly_Little_Reindeer_20261222_animate_compressed.glb', lift: 1.1, height: 1.75, outline: .8 },
  starry: { file: 'Meshy_AI_Starry_Stripe_Monster_20261222_animate_compressed.glb', lift: 1.15, height: 8.6, outline: 1.5 },
  dragon: { file: 'Meshy_AI_Embercrest_Dragon_20261222_animate_compressed.glb', lift: 1.3, height: 9.4, outline: 1.5 },
  // guests on the space station (station/)
  harry: { file: 'Meshy_AI_floor1_happy_elf_3d_20261222_animate_compressed.glb', lift: 1.35, height: 1.4, outline: .8 },
  prime: { file: 'Meshy_AI_Mecha_Prime_20261222_animate_compressed.glb', lift: 1.5, height: 3.3, outline: 1 },
  convoy: { file: 'Meshy_AI_Cyber_Convoy_20261222_animate_compressed.glb', lift: 1.5, height: 3.3, outline: 1 },
  robo: { file: 'Meshy_AI_RoboFriend_20261222_animate_compressed.glb', lift: 1.35, height: 1.5, outline: .8 },
  boogie: { file: 'Meshy_AI_Robot_Dance_20261222_animate_compressed.glb', lift: 1.35, height: 1.6, outline: .8 },
  xeno: { file: 'Meshy_AI_Shadow_Xenomorph_20261222_animate_compressed.glb', lift: 1.55, height: 9, outline: 1.5 },
};
export const ELVES = ['pouch', 'beets', 'mei'];
export function makeLoader(manager) {
  const l = new GLTFLoader(manager), d = new DRACOLoader(manager); d.setDecoderPath(new URL('../vendor/three/jsm/libs/draco/gltf/', import.meta.url).href);
  l.setDRACOLoader(d); l.setMeshoptDecoder(MeshoptDecoder); return l;
}
// friendly clip names -> clip name in the file
const ALIAS = {
  walk: ['Walking', 'deer_walk'], run: ['Running', 'fawn_run02'], sprint: ['run_fast_2_inplace', 'horse_Canter'], idle: ['Idle', 'Idle_6', 'Idle_7', 'deer_idle'], idle2: ['Idle_8', 'Idle_5', 'deer_idle01'],
  stomp: ['Angry_Ground_Stomp_2'], arise: ['Arise'], spin: ['Axe_Spin_Attack'], slash: ['Right_Hand_Sword_Slash'], push: ['Shield_Push_Left'], kick: ['Spartan_Kick'], fall: ['falling_down'], cast: ['mage_soell_cast_1'], dizzy: ['Look_Around_Dumbfounded'],
  jump: ['Jump_Over_Obstacle_2'], cheer: ['Cheer_with_Both_Hands_Up', 'Cheer_with_Both_Hands'], wave: ['Wave_One_Hand'], talk: ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Right_Hand_Open'], talk2: ['Talk_Passionately'], shrug: ['Shrug'], sit: ['Look_Back_and_Sit'], climb: ['Ladder_Climb_Loop'], drink: ['Stand_and_Drink'],
  sleep: ['Sleep_Normally'], flop: ['Lie_Down_Hands_Spread'], hello: ['Big_Wave_Hello'], pep: ['Motivational_Cheer'], nod: ['Agree_Gesture'], sing: ['Talk_with_Hands_Open'], sing2: ['Talk_with_Left_Hand_Raised'], listen: ['Listening_Gesture'], alert: ['Alert'],
};
const BONE = n => n.replace(/^mixamorig:?/, '');
export const models = {};

const MB = { becky: 9.1, julio: 5.4, rudy: 3.1, starry: 5.3, dragon: 2.6, xeno: 3.4 };
export const share = (from, to, list) => list.forEach(c => { if (!models[to].clips[c] && models[from].clips[c]) models[to].clips[c] = retarget(models[from], models[to], models[from].clips[c]); });
export async function loadCast(onProgress) {
  const l = makeLoader(), names = Object.keys(MB), prog = {}, total = MB, sum = Object.values(total).reduce((a, b) => a + b, 0);
  await Promise.all(names.map(async n => {
    const gltf = await l.loadAsync(ROOT + CAST[n].file, e => { prog[n] = Math.min(e.loaded / 1048576, total[n]); onProgress?.(Object.values(prog).reduce((a, b) => a + b, 0) / sum); });
    models[n] = prepare(n, gltf);
  }));
  // share clips between humanoids
  share('starry', 'becky', ['slash', 'kick', 'spin', 'push', 'cast', 'stomp', 'fall', 'arise', 'dizzy', 'sprint']);
  share('starry', 'julio', ['cast', 'spin', 'dizzy', 'fall', 'arise', 'push', 'stomp']);
  share('becky', 'julio', ['cheer', 'wave', 'talk2', 'sit', 'climb']);
  for (const k of ['starry', 'dragon', 'xeno']) { share('becky', k, ['cheer', 'jump', 'wave']); share('julio', k, ['shrug']); }
  return models;
}

// The three waiting elves stream in behind the title screen (they are not needed until day 2),
// one clip at a time so the animation sharing never causes a visible hitch.
export async function loadElves() {
  const l = makeLoader(), rest = () => new Promise(r => setTimeout(r, 12)); await Promise.all(ELVES.map(async n => { if (!models[n]) models[n] = prepare(n, await l.loadAsync(ROOT + CAST[n].file)); }));
  // They only ship with their signature moves: borrow everyday ones, and lend theirs back.
  const jobs = []; const s = (from, to, list) => list.forEach(c => jobs.push([from, to, [c]]));
  for (const k of ELVES) { s('julio', k, ['idle', 'talk', 'shrug', 'jump']); s('becky', k, ['cheer', 'wave', 'talk2']); s('starry', k, ['dizzy', 'push', 'stomp', 'slash']); }
  s('mei', 'pouch', ['listen']); s('beets', 'julio', ['pep']); s('beets', 'mei', ['nod']); s('beets', 'pouch', ['nod']);
  for (const j of jobs) { share(...j); await rest(); }
}

// Harry and the robots only ship with walk and run, so everybody lends them a few moves.
export async function loadGuests(onProgress) {
  const l = makeLoader(), G = ['harry', 'prime', 'convoy', 'robo', 'boogie']; let k = 0; await Promise.all(G.map(async n => { models[n] = prepare(n, await l.loadAsync(ROOT + CAST[n].file)); onProgress?.(++k / G.length); }));
  for (const n of G) { share('julio', n, ['idle', 'talk', 'shrug']); share('becky', n, ['cheer', 'talk2']); share('beets', n, ['hello', 'pep', 'nod']); share('starry', n, ['dizzy']); await new Promise(r => setTimeout(r, 0)); }
}

// One model at a time, without the maps cel shading barely uses: kinder to a tablet's memory (quest/).
export async function loadModel(n) {
  if (models[n]) return models[n]; const m = prepare(n, await makeLoader().loadAsync(ROOT + CAST[n].file)); m.group.traverse(o => { const t = o.material; if (!o.isSkinnedMesh || o.userData.outline) return; if (t.normalMap) { t.normalMap.source.data?.close?.(); t.normalMap = null; } const i = t.map?.image; if (i && i.width > 1024) { const c = document.createElement('canvas'); c.width = c.height = 1024; c.getContext('2d').drawImage(i, 0, 0, 1024, 1024); const x = new THREE.CanvasTexture(c); x.flipY = t.map.flipY; x.colorSpace = t.map.colorSpace; x.wrapS = t.map.wrapS; x.wrapT = t.map.wrapT; t.map = x; i.close?.(); } });
  return models[n] = m;
}

function prepare(name, gltf) {
  const cfg = CAST[name], scene = gltf.scene, group = new THREE.Group(); let skinned;
  scene.traverse(o => { if (o.isSkinnedMesh) skinned = o; });
  scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(scene, true), s = cfg.height / (box.max.y - box.min.y);
  const src = skinned.material, map = src.map; if (map) map.anisotropy = 4;
  const mat = plainToon({ map, normalMap: src.normalMap, normalScale: new THREE.Vector2(.45, .45), side: THREE.FrontSide }); mat.color.setScalar(cfg.lift); mat.name = name;
  skinned.material = mat; skinned.castShadow = true; skinned.receiveShadow = true; skinned.frustumCulled = false; smoothNormals(skinned.geometry);
  const ol = new THREE.SkinnedMesh(skinned.geometry, outlineMat(cfg.outline)); ol.bind(skinned.skeleton, skinned.bindMatrix); ol.frustumCulled = false; ol.userData.outline = true; ol.name = 'outline'; skinned.parent.add(ol); ol.position.copy(skinned.position); ol.quaternion.copy(skinned.quaternion); ol.scale.copy(skinned.scale);
  group.add(scene); scene.scale.multiplyScalar(s); scene.position.y = -box.min.y * s;
  const bones = {}; scene.traverse(o => { if (o.isBone) bones[BONE(o.name)] = o; });
  const rest = new Map(); scene.traverse(o => rest.set(o, { q: o.quaternion.clone(), p: o.position.clone() }));
  const m = { name, cfg, group, bones, rest, clips: {}, scale: s, scene, raw: gltf.animations };
  const hips = bones.Hips || bones.root || bones.hips;
  for (const [alias, opts] of Object.entries(ALIAS)) { const c = opts.map(o => gltf.animations.find(a => a.name === o)).find(Boolean); if (c) m.clips[alias] = inPlace(c, [hips.name, bones.root?.name, bones.hips?.name], m); }
  return m;
}

// Remove horizontal root travel so gameplay code owns movement; vertical bob is kept.
function inPlace(clip, hipNames, m) {
  const c = clip.clone();
  for (const t of c.tracks) {
    const [node, prop] = [t.name.slice(0, t.name.lastIndexOf('.')), t.name.slice(t.name.lastIndexOf('.') + 1)];
    if (prop !== 'position' || !hipNames.includes(node)) continue;
    const bone = m.scene.getObjectByName(node), pq = new THREE.Quaternion(); bone.parent.getWorldQuaternion(pq); const inv = pq.clone().invert(), v = new THREE.Vector3(), n = t.times.length, r = m.rest.get(bone).p.clone().applyQuaternion(pq);
    const first = new THREE.Vector3().fromArray(t.values, 0).applyQuaternion(pq), last = new THREE.Vector3().fromArray(t.values, (n - 1) * 3).applyQuaternion(pq);
    c.travel = Math.hypot(last.x - first.x, last.z - first.z);
    for (let i = 0; i < n; i++) { v.fromArray(t.values, i * 3).applyQuaternion(pq); v.x = r.x; v.z = r.z; v.applyQuaternion(inv).toArray(t.values, i * 3); }
  }
  return c;
}

// World-space delta retargeting: works even though each rig has its own bone rolls and proportions.
function retarget(src, dst, clip) {
  const live = [src, dst].map(m => [m.group, m.group.parent, m.group.scale.clone()]); for (const [g] of live) { g.removeFromParent(); g.scale.set(1, 1, 1); }
  const mapBones = Object.keys(src.bones).filter(b => dst.bones[b] && !b.startsWith('Bone_'));
  const fps = 24, n = Math.max(2, Math.ceil(clip.duration * fps)), times = new Float32Array(n), vals = {}; mapBones.forEach(b => vals[b] = new Float32Array(n * 4)); const hipP = new Float32Array(n * 3);
  const reset = m => m.rest.forEach((r, o) => { o.quaternion.copy(r.q); o.position.copy(r.p); });
  const depth = o => { let d = 0; while (o = o.parent) d++; return d; }; mapBones.sort((a, b) => depth(dst.bones[a]) - depth(dst.bones[b]));
  reset(src); reset(dst); src.group.updateMatrixWorld(true); dst.group.updateMatrixWorld(true);
  const wq = o => o.getWorldQuaternion(new THREE.Quaternion()), rs = {}, rd = {}; for (const b of mapBones) { rs[b] = wq(src.bones[b]).invert(); rd[b] = wq(dst.bones[b]); }
  // align rest limb directions (T-pose vs A-pose differences)
  const CH = { LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightArm: 'RightForeArm', RightForeArm: 'RightHand', LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot' }, dir = (m, a, b) => m.bones[b].getWorldPosition(new THREE.Vector3()).sub(m.bones[a].getWorldPosition(new THREE.Vector3())).normalize();
  for (const [a, b] of Object.entries(CH)) if (rd[a] && dst.bones[b] && src.bones[b]) rd[a].premultiply(new THREE.Quaternion().setFromUnitVectors(dir(dst, a, b), dir(src, a, b)));
  const hs = src.bones.Hips, hd = dst.bones.Hips, h0s = hs.getWorldPosition(new THREE.Vector3()), h0d = hd.getWorldPosition(new THREE.Vector3()), ratio = h0d.y / h0s.y;
  const mixer = new THREE.AnimationMixer(src.group), act = mixer.clipAction(clip); act.play(); act.setLoop(THREE.LoopOnce); act.clampWhenFinished = true;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) * clip.duration; times[i] = t; mixer.setTime(Math.min(t, clip.duration - 1e-4)); src.group.updateMatrixWorld(true);
    const hp = hs.getWorldPosition(new THREE.Vector3()).sub(h0s).multiplyScalar(ratio).add(h0d); hd.parent.worldToLocal(hp).toArray(hipP, i * 3); hd.position.fromArray(hipP, i * 3);
    for (const b of mapBones) { const target = wq(src.bones[b]).multiply(rs[b]).multiply(rd[b]), bone = dst.bones[b], pq = wq(bone.parent); bone.quaternion.copy(pq.invert().multiply(target)); bone.updateMatrixWorld(true); bone.quaternion.toArray(vals[b], i * 4); }
  }
  mixer.stopAllAction(); mixer.uncacheRoot(src.group); reset(src); reset(dst); src.group.updateMatrixWorld(true); dst.group.updateMatrixWorld(true);
  const tracks = mapBones.map(b => new THREE.QuaternionKeyframeTrack(dst.bones[b].name + '.quaternion', times, vals[b])); tracks.push(new THREE.VectorKeyframeTrack(hd.name + '.position', times, hipP));
  for (const [g, p, q] of live) { p?.add(g); g.scale.copy(q); }
  return new THREE.AnimationClip(clip.name, clip.duration, tracks);
}

export class Actor {
  constructor(name, { fresh = false } = {}) {
    this.m = models[name]; this.name = name; this.height = this.m.cfg.height;
    this.root = new THREE.Group(); this.body = fresh ? skClone(this.m.group) : this.m.group; this.root.add(this.body);
    this.bones = {}; this.body.traverse(o => { if (o.isBone) this.bones[BONE(o.name)] = o; if (o.isSkinnedMesh && !o.userData.outline) { if (fresh) { const s = o.material; o.material = plainToon({ map: s.map, normalMap: s.normalMap, normalScale: s.normalScale, color: s.color }); } this.mat = o.material; } });
    this.mixer = new THREE.AnimationMixer(this.body); this.actions = {}; this.cur = null; this.flashT = 0; this.sq = 0; this.sqv = 0;
  }
  has(n) { return !!this.m.clips[n]; }
  dur(n) { return this.m.clips[n]?.duration || 1; }
  // play(name,{loop,speed,fade,from}) — restart=true replays one-shots
  play(n, { loop = true, speed = 1, fade = .15, from = 0, to, restart = false } = {}) {
    if (!this.m.clips[n]) n = 'idle';
    const a = this.actions[n] || (this.actions[n] = this.mixer.clipAction(this.m.clips[n]));
    if (this.cur === a && !restart) { a.timeScale = speed; return a; }
    if (this.cur && this.cur !== a) this.cur.fadeOut(fade);
    a.reset(); a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity); a.clampWhenFinished = true; a.timeScale = speed; a.time = from; a.enabled = true; if (this.cur && this.cur !== a) a.fadeIn(fade); else a.setEffectiveWeight(1); a.play(); this.cur = a; this.curName = n; return a;
  }
  flash(c = 0xffffff, t = .12) { this.mat.userData.flashC.value.set(c); this.flashT = this.flashMax = t; }
  squash(v) { this.sqv += v; }
  update(dt) {
    this.mixer.update(dt);
    if (this.flashT > 0) this.flashT -= dt; this.mat.userData.flash.value = clamp(this.flashT / (this.flashMax || 1)) * .85;
    this.sqv += (-this.sq * 260 - this.sqv * 16) * Math.min(dt, .033); this.sq += this.sqv * Math.min(dt, .033); const s = clamp(this.sq, -.4, .4); this.body.scale.set(1 - s * .5, 1 + s, 1 - s * .5);
  }
  bonePos(b, out = new THREE.Vector3()) { const o = this.bones[b]; if (!o) return out.copy(this.root.position).setY(this.root.position.y + this.height * .6); return o.getWorldPosition(out); }
}
