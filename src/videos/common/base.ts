// Shared stage for the shorts: sky, clouds, sun with per-shot direction, two-tone uniforms, and the card actors.
// A short's World extends this, fills `sets`, and implements pose(id, f, cam) and stage(id, f, cam, light).
import * as THREE from "three";
import { V } from "../bridge/build";
import { cloudHD } from "../bridge/paint";
import { LIGHTS, LOOK } from "../bridge/lights";
import { CHAR, TONE, untone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { Actor, Fx, Pool } from "../bridge/cast";
import type { V3 } from "../bridge/story";
import type { Stage } from "./cast";

export type CamS = { pos: V3; look: V3; fov?: number; roll?: number };
export type Shot = { a: number; b: number; set: string; az?: number; el?: number; cam: (f: number) => CamS; blur?: number; /** 0 = day (default) .. 1 = blue hour before sunrise */ dawn?: number; /** colours that `dawn` blends toward, instead of the blue hour */ mood?: Mood; focus?: V3 | ((f: number) => V3) };
export type Mood = { sky: string[]; lit: number[]; shade: number[]; lift: number[]; char: number[]; fog: string; cloud: number[] };
const DAWN: Mood = { sky: ["#ffc9a0", "#e5a9b4", "#9c94cc", "#6277bd", "#40539c"], lit: [0.86, 0.84, 1.12], shade: [0.27, 0.3, 0.55], lift: [0.03, 0.05, 0.15], char: [0.8, 0.8, 1.02], fog: "#c3a6c4", cloud: [1.0, 0.8, 0.95] };
const mix3 = (a: readonly number[], b: readonly number[], k: number) => a.map((v, i) => v + (b[i] - v) * k) as [number, number, number], mixCol = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), k);
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = false) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
/** horizontal rectangle, facing up; uv in metres / tile */
export const flat = (x0: number, x1: number, z0: number, z1: number, y: number, tile = 1) => {
  const g = new THREE.BufferGeometry(), u0 = x0 / tile, u1 = x1 / tile, v0 = -z1 / tile, v1 = -z0 / tile;
  g.setAttribute("position", new THREE.Float32BufferAttribute([x0, y, z1, x1, y, z1, x1, y, z0, x0, y, z1, x1, y, z0, x0, y, z0], 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1], 2));
  return g;
};
export const repeat = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; };

export abstract class BaseWorld {
  root = new THREE.Group();
  protected sets: Record<string, THREE.Group> = {};
  private pool = new Pool(); private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#fff0d6", 2.6); private sky: THREE.Mesh; private skyK = 0; private skyM: Mood = DAWN; private clouds: THREE.Mesh[] = [];
  private fog = new THREE.Fog("#bccbec", 25, 300); private sunCache = new Map<number, THREE.Vector3>();
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();
  protected abstract pose(id: number, f: number, cam: THREE.PerspectiveCamera): void;
  protected abstract stage(id: number, f: number, cam: THREE.Vector3, light: number): Stage;

  constructor(private shots: Shot[], setNames: string[]) {
    for (const n of setNames) { this.sets[n] = new THREE.Group(); this.root.add(this.sets[n]); }
    const m = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0)); vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el)); c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    LOOK.day.sky.c.forEach((h, i) => untone(h, m.uniforms["c" + i].value));
    const e = LOOK.day.sky.e.map((d) => THREE.MathUtils.degToRad(d)); m.uniforms.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), m); this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); this.root.add(this.sky);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2, d = 620 + (i % 3) * 60, w = 130 + (i % 4) * 34;
      const c = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudHD(i % 4, LOOK.day.cloud), color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      c.position.set(Math.cos(a) * d, 100 + (i % 4) * 42, Math.sin(a) * d); c.scale.set(w, w / 2, 1); c.layers.set(NOINK); this.clouds.push(c); this.root.add(c);
    }
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); this.root.add(this.sun, this.sun.target);
  }
  private shotSun(id: number) {
    let v = this.sunCache.get(id); if (v) return v;
    const s = this.shots[id - 1], c = s.cam(s.a + 2), L = LIGHTS.day; let fx = c.look[0] - c.pos[0], fz = c.look[2] - c.pos[2]; const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
    const az = THREE.MathUtils.degToRad(s.az ?? 135), el = THREE.MathUtils.degToRad(s.el ?? L.el);
    v = V((fx * Math.cos(az) - fz * Math.sin(az)) * Math.cos(el), Math.sin(el), (fz * Math.cos(az) + fx * Math.sin(az)) * Math.cos(el)).normalize();
    this.sunCache.set(id, v); return v;
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene, c: CamS) {
    const s = this.shots[id - 1], L = LIGHTS.day;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll ?? 0);
    cam.fov = c.fov ?? 40; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const focus = V(...c.look), dist = cam.position.distanceTo(focus), sun = this.shotSun(id);
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI; this.sun.position.copy(focus).addScaledVector(sun, 220); this.sun.target.position.copy(focus);
    const R = THREE.MathUtils.clamp(dist * 1.6 + 4, 7, 95), sc = this.sun.shadow.camera;
    sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (R / 12);
    const dk = s.dawn ?? 0, M = s.mood ?? DAWN;
    if (dk !== this.skyK || M !== this.skyM) { this.skyK = dk; this.skyM = M; const u = (this.sky.material as THREE.ShaderMaterial).uniforms; LOOK.day.sky.c.forEach((h, i) => untone(mixCol(h, M.sky[i], dk), u["c" + i].value)); for (const m of this.clouds) (m.material as THREE.MeshBasicMaterial).color.setRGB(...mix3([1.1, 1.1, 1.1], M.cloud, dk)), m.visible = M.cloud[0] >= 0; }
    TONE.uLitCol.value.set(...mix3(L.lit, M.lit, dk)); TONE.uShadeCol.value.set(...mix3(L.shade, M.shade, dk)); TONE.uShadeLift.value.set(...mix3(L.lift, M.lift, dk)); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = LOOK.day.sat;
    CHAR.uCharTint.value.set(...mix3(L.charTint, M.char, dk)); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    this.sky.position.copy(cam.position); untone(mixCol(L.fog, M.fog, dk), this.fog.color); this.fog.near = L.fogNear; this.fog.far = L.fogFar; scene.fog = this.fog; scene.background = null;
    for (const m of this.clouds) m.lookAt(cam.position.x, m.position.y, cam.position.z);
    for (const [k, g] of Object.entries(this.sets)) g.visible = k === s.set;
    this.pose(id, f, cam);
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0), l2 = Math.round(Math.atan2(-sun.y, sun.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    const st = this.stage(id, f, cam.position, l2);
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const A: Actor[] = [], E: Fx[] = [];
    for (const p of st.places) {
      const k = p.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1.1 * k, p.z), 2.5 * k))) continue;
      while (this.actors.length <= A.length) this.actors.push(new Actor(this.root));
      const a = this.actors[A.length], [w, h, z] = p.size!;
      a.r = this.pool.req(p.key, w, h, z, p.draw); a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), p.roll ?? 0); a.mesh.scale.set(p.mirror ? -k : k, k, k); a.mesh.castShadow = false; A.push(a);
    }
    for (let i = A.length; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    for (const p of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      while (this.fxs.length <= E.length) this.fxs.push(new Fx(this.root));
      const o = this.fxs[E.length]; o.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); o.use(!!p.soft); o.mesh.visible = true; o.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) o.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0); else { o.mesh.quaternion.copy(cam.quaternion); o.mesh.rotateZ(p.rot ?? 0); }
      o.mesh.scale.set(p.w, p.h, 1); E.push(o);
    }
    for (let i = E.length; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush(); for (const a of A) a.bind(); for (const o of E) o.bind();
    return focus;
  }
}
