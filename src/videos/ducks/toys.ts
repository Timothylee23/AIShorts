// The four bath toys: a high-detail hero (own eyes, can bleach) and an instanced crowd. Nose +x, waterline y = 0, about 1 m long.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../bridge/shade";
import { col } from "../lake/props";
export type Kind = 0 | 1 | 2 | 3; // duck, beaver, turtle, frog
type Part = [THREE.BufferGeometry, string];
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, n: number, rz0 = 0) => new THREE.SphereGeometry(1, n, Math.round(n * 0.7)).scale(rx, ry, rz).rotateZ(rz0).translate(x, y, z);
const parts = (k: Kind, n: number): Part[] => {
  const both = (fn: (s: number) => THREE.BufferGeometry, c: string): Part[] => [[fn(-1), c], [fn(1), c]], m = Math.max(6, n >> 1);
  if (k === 0) return [[ell(0.5, 0.31, 0.38, 0, 0.12, 0, n), "#ffd02e"], [ell(0.28, 0.27, 0.27, 0.27, 0.58, 0, n), "#ffd02e"], [new THREE.ConeGeometry(0.17, 0.36, m).rotateZ(0.95).translate(-0.5, 0.3, 0), "#ffd02e"],
    [ell(0.17, 0.045, 0.15, 0.55, 0.555, 0, m, 0.12), "#f5822a"], [ell(0.13, 0.04, 0.12, 0.53, 0.49, 0, m, -0.15), "#e06a1c"], ...both((s) => ell(0.27, 0.16, 0.08, -0.08, 0.2, s * 0.35, m, 0.2), "#f5b91f")];
  if (k === 1) return [[ell(0.44, 0.34, 0.36, -0.02, 0.15, 0, n), "#e2453c"], [ell(0.29, 0.28, 0.3, 0.24, 0.56, 0, n), "#e2453c"], [ell(0.34, 0.06, 0.2, -0.62, 0.14, 0, m, -0.3), "#a82f2c"], [ell(0.13, 0.11, 0.19, 0.48, 0.48, 0, m), "#f6a48c"], [ell(0.05, 0.045, 0.07, 0.6, 0.55, 0, 8), "#3a2030"],
    [new THREE.BoxGeometry(0.05, 0.13, 0.13).translate(0.57, 0.36, 0), "#fffdf2"], ...both((s) => ell(0.07, 0.08, 0.07, 0.14, 0.82, s * 0.2, 8), "#c93a33"), ...both((s) => ell(0.12, 0.07, 0.07, 0.33, 0.2, s * 0.3, 8), "#c93a33")];
  if (k === 2) return [[ell(0.5, 0.36, 0.44, -0.08, 0.14, 0, n), "#2f6fd0"], [ell(0.56, 0.08, 0.5, -0.08, 0.1, 0, n), "#9ad0f5"], [ell(0.24, 0.23, 0.22, 0.52, 0.42, 0, n), "#5fb0f0"], ...both((s) => ell(0.2, 0.06, 0.13, 0.3, 0.06, s * 0.45, 8), "#5fb0f0"), ...both((s) => ell(0.16, 0.06, 0.12, -0.45, 0.05, s * 0.4, 8), "#5fb0f0"),
    ...([[0.02, 0.5, 0], [-0.3, 0.42, 0.12], [-0.12, 0.38, -0.3], [0.1, 0.38, 0.28], [-0.32, 0.34, -0.2]] as const).map(([x, y, z]): Part => [ell(0.11, 0.035, 0.11, x, y - 0.02, z, 8), "#4f92e6"])];
  return [[ell(0.45, 0.3, 0.4, -0.05, 0.13, 0, n), "#4fb04a"], [ell(0.33, 0.24, 0.36, 0.22, 0.42, 0, n), "#5cc255"], [ell(0.24, 0.17, 0.3, 0.3, 0.2, 0, m), "#d8f0a0"], ...both((s) => ell(0.13, 0.13, 0.12, 0.27, 0.64, s * 0.19, m), "#5cc255"), ...both((s) => ell(0.28, 0.1, 0.13, -0.18, 0.08, s * 0.42, 8), "#3f9a3e"), ...both((s) => ell(0.13, 0.05, 0.1, 0.42, 0.0, s * 0.33, 8), "#3f9a3e"),
    [new THREE.TorusGeometry(0.27, 0.018, 5, 16, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI / 2).scale(0.9, 1, 1).translate(0.27, 0.4, 0), "#1f4a26"]];
};
const EYE: [number, number, number, number][] = [[0.455, 0.66, 0.135, 0.085], [0.44, 0.67, 0.13, 0.085], [0.68, 0.5, 0.105, 0.075], [0.36, 0.68, 0.19, 0.095]];
const baked = (k: Kind, n: number, eyes: boolean) => {
  const [ex, ey, ez, er] = EYE[k], P = parts(k, n);
  if (eyes) for (const s of [-1, 1]) P.push([ell(er, er, er, ex, ey, s * ez, 8), "#ffffff"], [ell(er * 0.55, er * 0.62, er * 0.55, ex + er * 0.62, ey, s * (ez + er * 0.12), 6), "#241726"]);
  return mergeGeometries(P.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g, C = new THREE.Color(c), a = new Float32Array(x.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) C.toArray(a, i); x.setAttribute("color", new THREE.BufferAttribute(a, 3)); return x; }), false);
};
const PALE = new THREE.Color("#fbf6e8");

export class Toy {
  root = new THREE.Group(); private eyes: THREE.Group[] = []; private pupils: THREE.Mesh[] = []; private base: Float32Array; private geo: THREE.BufferGeometry; private last = 0;
  constructor(readonly kind: Kind) {
    this.geo = baked(kind, 28, false); this.base = (this.geo.attributes.color.array as Float32Array).slice();
    const m = new THREE.Mesh(this.geo, twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))); m.castShadow = m.receiveShadow = true; this.root.add(m);
    const [x, y, z, r] = EYE[kind];
    for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(x, y, s * z); g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), col("#ffffff"))); const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.56, 12, 8), col("#241726")); g.add(p); this.eyes.push(g); this.pupils.push(p); this.root.add(g); }
  }
  /** lx, ly = where it looks, seen from the front (-1..1); wide = eye size */
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: { rx?: number; rz?: number; lx?: number; ly?: number; wide?: number; lid?: number; pale?: number; seed?: number } = {}) {
    const n = (f + (o.seed ?? this.kind) * 17) % 61, shut = n < 4 ? [0.5, 0.1, 0.1, 0.5][n] : 1, r = EYE[this.kind][3], w = o.wide ?? 1;
    this.root.visible = s > 0.001; this.root.position.set(x, y, z); this.root.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); this.root.scale.setScalar(Math.max(s, 0.001));
    for (const e of this.eyes) e.scale.set(w, w * Math.min(shut, 1 - (o.lid ?? 0)), w);
    this.pupils.forEach((p, i) => p.position.set(r * 0.58, r * 0.42 * (o.ly ?? 0), r * 0.42 * -(o.lx ?? 0) + (i ? 1 : -1) * r * 0.1));
    const k = o.pale ?? 0; if (k !== this.last) { this.last = k; const a = this.geo.attributes.color.array as Float32Array, b = this.base, q = [PALE.r, PALE.g, PALE.b]; for (let i = 0; i < a.length; i++) { const beak = b[i - (i % 3) + 1] < 0.3; a[i] = b[i] + (q[i % 3] - b[i]) * k * (beak ? 0.55 : 1); } this.geo.attributes.color.needsUpdate = true; }
  }
}

export class Crowd {
  private m: THREE.InstancedMesh[] = []; private n = [0, 0, 0, 0]; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3();
  constructor(parent: THREE.Object3D, private cap = 900) { const mat = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })); for (const k of [0, 1, 2, 3] as Kind[]) { const o = new THREE.InstancedMesh(baked(k, 14, true), mat, cap); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; this.m.push(o); parent.add(o); } }
  begin() { this.n.fill(0); }
  add(k: number, x: number, y: number, z: number, yaw: number, s: number, rx = 0, rz = 0) { if (this.n[k] >= this.cap) return; this.M.compose(this.P.set(x, y, z), this.Q.setFromEuler(this.E.set(rx, yaw, rz, "YXZ")), this.S.setScalar(s)); this.m[k].setMatrixAt(this.n[k]++, this.M); }
  end() { this.m.forEach((o, k) => { o.count = this.n[k]; o.visible = this.n[k] > 0; o.instanceMatrix.needsUpdate = true; }); }
}
