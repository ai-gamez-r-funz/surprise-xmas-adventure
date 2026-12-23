// Particles, shockwaves, beams, snow, camera shake & hit-stop.
import * as THREE from 'three';
import { rand, TAU, clamp, glow, starTex, glowTex, V3 } from './gfx.js';
const N = 1800;
export class FX {
  constructor(scene) {
    this.scene = scene; this.p = []; this.shake = 0; this.stop = 0; this.slow = 0; this.timed = [];
    this.pos = new Float32Array(N * 3); this.col = new Float32Array(N * 4); this.dat = new Float32Array(N * 3); this.i = 0; for (let i = 0; i < N; i++) this.p.push({ life: 0 });
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.col, 4)); g.setAttribute('dat', new THREE.BufferAttribute(this.dat, 3));
    // dat: size, kind (0 puff,1 star,2 spark,3 shard), rotation
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 800 } }, vertexShader: `attribute vec4 color; attribute vec3 dat; varying vec4 vC; varying vec2 vK; uniform float h; void main(){ vC=color; vK=dat.yz; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize = dat.x<=0. ? 0. : clamp(dat.x*h*projectionMatrix[1][1]*.5/(projectionMatrix[3][3]==1. ? 1. : -mv.z),1.,400.); }`,
      fragmentShader: `varying vec4 vC; varying vec2 vK; void main(){ vec2 p=gl_PointCoord*2.-1.; float c=cos(vK.y),s=sin(vK.y); vec2 q=mat2(c,-s,s,c)*p; float r=length(p); vec3 col=vC.rgb; float a=vC.a;
        if(vK.x<.5){ if(r>1.) discard; float rim=smoothstep(.8,.86,r); float l=dot(p,vec2(-.5,-.6)); col=mix(col*.78,col,smoothstep(-.25,-.2,l)); col=mix(col,col*.45,rim); }
        else if(vK.x<1.5){ float an=atan(q.y,q.x); float k=abs(fract(an/6.28318*5.+.5)-.5)*2.; float edge=mix(.42,1.,pow(1.-k,1.4)); if(r>edge) discard; if(r>edge-.16) col*=.4; else if(r<edge*.45) col=mix(col,vec3(1.),.6); }
        else if(vK.x<2.5){ float g=max(0.,1.-r); a*=g*g; col=mix(col,vec3(1.),smoothstep(.45,.9,g)); }
        else { if(abs(q.x)+abs(q.y)*.8>.8) discard; if(abs(q.x)+abs(q.y)*.8>.62) col*=.4; else if(q.x>.05) col*=.75; }
        gl_FragColor=vec4(col,a);
 #include <colorspace_fragment>
      }` });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 5; scene.add(this.points); this.c = new THREE.Color();
    // snow
    const sn = 1300, sp = new Float32Array(sn * 3), ss = new Float32Array(sn); for (let i = 0; i < sn; i++) { sp[i * 3] = rand(60); sp[i * 3 + 1] = rand(34); sp[i * 3 + 2] = rand(60); ss[i] = rand(.5, 1.4); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('s', new THREE.BufferAttribute(ss, 1));
    this.snowMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, c: { value: new V3() }, h: this.mat.uniforms.h, w: { value: 1 }, amt: { value: .8 } }, vertexShader: `attribute float s; uniform float t,h,w; uniform vec3 c; varying float a; void main(){ vec3 p=position; p.y-=t*(1.6+s*1.2)*w; p.x+=sin(t*.7+s*20.)*1.2+t*w*(w-1.)*6.; p.z+=cos(t*.5+s*30.); p=mod(p-c+vec3(30.,6.,30.),vec3(60.,34.,60.))+c-vec3(30.,6.,30.); vec4 mv=viewMatrix*vec4(p,1.); a=smoothstep(34.,18.,-mv.z)*smoothstep(1.2,4.,-mv.z); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(s*.13*h/-mv.z,1.,16.); }`, fragmentShader: `uniform float amt; varying float a; void main(){ float r=length(gl_PointCoord*2.-1.); if(r>1.) discard; gl_FragColor=vec4(1.,1.,1.,a*amt*(r>.75?.5:1.)); }` });
    this.snow = new THREE.Points(sg, this.snowMat); this.snow.frustumCulled = false; scene.add(this.snow);
    this.rings = []; this.ringGeo = new THREE.RingGeometry(.78, 1, 40); this.ringGeo.rotateX(-Math.PI / 2);
  }
  spawn(o) { const q = this.p[this.i]; this.i = (this.i + 1) % N; Object.assign(q, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, s0: .5, s1: 0, life: .5, kind: 0, rot: rand(TAU), vr: 0, a: 1, color: 0xffffff }, o); q.max = q.life; this.c.set(q.color); q.r = this.c.r; q.gg = this.c.g; q.b = this.c.b; }
  burst(pos, { n = 10, speed = 5, colors = [0xffffff], size = .4, life = .5, kind = 0, g = 0, up = 0, drag = 2, flat = false, spread = 0, s1 = 0 } = {}) { for (let i = 0; i < n; i++) { const a = rand(TAU), e = flat ? rand(-.1, .25) : Math.asin(rand(-1, 1)), v = speed * rand(.4, 1); this.spawn({ x: pos.x + rand(-spread, spread), y: pos.y + rand(-spread, spread) * (flat ? .1 : 1), z: pos.z + rand(-spread, spread), vx: Math.cos(a) * Math.cos(e) * v, vy: Math.sin(e) * v + up * rand(.5, 1), vz: Math.sin(a) * Math.cos(e) * v, g, drag, s0: size * rand(.6, 1.3), s1, life: life * rand(.6, 1.2), kind, vr: rand(-6, 6), color: colors[Math.random() * colors.length | 0] }); } }
  puff(pos, n = 6, size = .5, color = 0xffffff, speed = 3) { this.burst(pos, { n, speed, size, colors: [color, 0xdcebff], life: .55, flat: true, up: 1.4, drag: 3 }); }
  hit(pos, s = 1, color = 0xffd93b) { this.burst(pos, { n: 7, speed: 9 * s, colors: [color, 0xffffff, 0xff7a2e], size: .75 * s, kind: 1, life: .4, drag: 3 }); this.burst(pos, { n: 12, speed: 16 * s, colors: [0xffffff, color], size: .5 * s, kind: 2, life: .3, drag: 4 }); const st = glow(color, 5.5 * s, starTex()); st.position.copy(pos); st.material.rotation = rand(TAU); st.material.depthTest = false; this.scene.add(st); if (s > 2) { const w = glow(0xff5a1f, 3 * s, starTex()); w.position.copy(pos); w.material.depthTest = false; w.renderOrder = 9; this.scene.add(w); this.time(.28, t => { w.scale.setScalar(3 * s * (1 + t * .5)); w.material.opacity = 1 - t * t; }, () => { this.scene.remove(w); w.material.dispose(); }); } this.time(s > 2 ? .24 : .16, t => { st.scale.setScalar(5.5 * s * (1 + t)); st.material.opacity = 1 - t; }, () => { this.scene.remove(st); st.material.dispose(); }); }
  sparkle(pos, colors = [0xffe45c, 0xffffff, 0xff8bd0], n = 14, s = 1) { this.burst(pos, { n, speed: 5 * s, colors, size: .42 * s, kind: 1, life: .8, up: 3 * s, g: 7 * s, drag: 1 }); }
  ring(pos, r = 5, color = 0xffffff, t = .45, y = .15) { const m = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.copy(pos); m.position.y += y; this.scene.add(m); this.time(t, k => { const e = 1 - (1 - k) ** 3; m.scale.setScalar(.2 + r * e); m.material.opacity = 1 - k * k; }, () => { this.scene.remove(m); m.material.dispose(); }); }
  time(d, fn, end) { this.timed.push({ t: 0, d, fn, end }); }
  addShake(v) { this.shake = Math.min(1.6, Math.max(this.shake, v)); }
  hitstop(t) { this.stop = Math.max(this.stop, t); }
  update(dt, cam, h) {
    this.mat.uniforms.h.value = h; this.snowMat.uniforms.t.value += dt; this.snowMat.uniforms.c.value.copy(cam);
    for (let i = this.timed.length - 1; i >= 0; i--) { const t = this.timed[i]; t.t += dt; if (t.t >= t.d) { t.fn?.(1); this.timed.splice(i, 1); t.end?.(); } else t.fn?.(t.t / t.d); }
    for (let i = 0; i < N; i++) { const q = this.p[i]; if (q.life <= 0) { this.dat[i * 3] = 0; continue; } q.life -= dt; const k = 1 - clamp(q.life / q.max), d = Math.exp(-q.drag * dt); q.vx *= d; q.vy = q.vy * d - q.g * dt; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .05 && q.g > 0) { q.y = .05; q.vy *= -.4; } q.rot += q.vr * dt; this.pos[i * 3] = q.x; this.pos[i * 3 + 1] = q.y; this.pos[i * 3 + 2] = q.z; const grow = q.kind === 0 ? Math.min(1, .5 + k * 4) : 1; this.dat[i * 3] = q.life <= 0 ? 0 : (q.s0 + (q.s1 - q.s0) * k * k) * grow; this.dat[i * 3 + 1] = q.kind; this.dat[i * 3 + 2] = q.rot; this.col[i * 4] = q.r; this.col[i * 4 + 1] = q.gg; this.col[i * 4 + 2] = q.b; this.col[i * 4 + 3] = q.a; }
    for (const n of ['position', 'color', 'dat']) this.geo.attributes[n].needsUpdate = true; this.shake = Math.max(0, this.shake - dt * 2.6);
  }
}
