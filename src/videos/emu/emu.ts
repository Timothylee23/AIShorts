// Emus: an articulated hero (two-bone legs, bending neck, rolling eyes) and an instanced herd.
// Beak points +x at yaw 0, feet at y = 0, about 1.95 m tall. yaw = -PI/2 faces +z (the camera).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../bridge/shade";
import { V } from "../bridge/build";
import { col } from "../lake/props";
type Part = [THREE.BufferGeometry, string];
const FEA = "#7d5b41", FEA2 = "#634632", FEA3 = "#926d4e", BLUE = "#6fa6c9", LEG = "#8c8088", DARK = "#3a2c33", HIP: [number, number] = [-0.03, 0.96], L1 = 0.48, L2 = 0.54, NB: [number, number] = [0.36, 1.2];
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, n: number, r = 0) => new THREE.SphereGeometry(1, n, Math.round(n * 0.7)).scale(rx, ry, rz).rotateZ(r).translate(x, y, z);
const bake = (P: Part[]) => mergeGeometries(P.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g, C = new THREE.Color(c), a = new Float32Array(x.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) C.toArray(a, i); x.setAttribute("color", new THREE.BufferAttribute(a, 3)); return x; }), false);
/** shaggy body: egg plus chunky feather locks hanging back and down */
const bodyParts = (n: number): Part[] => {
  const P: Part[] = [[ell(0.56, 0.36, 0.37, -0.04, 1.14, 0, n, 0.1), FEA], [ell(0.26, 0.26, 0.24, 0.3, 1.2, 0, n), FEA]], m = n > 16 ? 9 : 5;
  const lock = (x: number, y: number, z: number, len: number, r: number, tilt: number, splay: number, c: string) => P.push([new THREE.ConeGeometry(r, len, m).rotateX(Math.PI).translate(0, -len * 0.42, 0).rotateZ(tilt).rotateX(splay).translate(x, y, z), c]);
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) lock(0.26 - i * 0.17, 1.08 - 0.02 * i, s * (0.27 - 0.02 * Math.abs(i - 2)), 0.36 + 0.03 * i, 0.12, -0.35 - 0.08 * i, -s * 0.2, i % 2 ? FEA2 : FEA3);
  for (const [z, l, c] of [[-0.17, 0.5, FEA2], [0, 0.6, FEA], [0.17, 0.5, FEA2]] as const) lock(-0.42, 1.18, z, l, 0.15, -0.85, 0, c);
  return P;
};
const headParts = (n: number, jaw: boolean): Part[] => [[ell(0.16, 0.135, 0.125, 0.02, 0.03, 0, n), BLUE], [ell(0.17, 0.045, 0.075, 0.2, 0.0, 0, n, -0.12), DARK], ...(jaw ? [[ell(0.14, 0.028, 0.06, 0.17, -0.045, 0, n, -0.1), "#5a4650"] as Part] : []),
  ...[[-0.07, 0.5], [-0.02, 0.2], [0.03, -0.1], [-0.1, 0.8]].map(([x, r], i): Part => [new THREE.ConeGeometry(0.032, 0.2, 5).translate(0, 0.1, 0).rotateZ(r).translate(x, 0.12, 0.03 * (i % 2 ? 1 : -1)), DARK])];
const EYE: [number, number, number, number] = [0.07, 0.085, 0.095, 0.078];
/** neck curve for a bend a: 0 = upright, 1 = beak to the ground */
const neckPts = (a: number): [THREE.Vector3, THREE.Vector3, THREE.Vector3] => { const t = 0.12 + a * 2.2, L = 0.74 + 0.52 * a, t2 = t * 0.45 + 0.35; return [V(NB[0], NB[1], 0), V(NB[0] + 0.42 * Math.sin(t2), NB[1] + 0.42 * Math.cos(t2), 0), V(NB[0] + L * Math.sin(t), NB[1] + L * Math.cos(t), 0)]; };
const RINGS = 14, SEG = 12;
const neckGeo = () => { const g = new THREE.BufferGeometry(), N = (RINGS + 1) * (SEG + 1), idx: number[] = [], c = new Float32Array(N * 3), A = new THREE.Color(FEA2), B = new THREE.Color(BLUE), D = new THREE.Color(DARK);
  for (let i = 0; i < RINGS; i++) for (let k = 0; k < SEG; k++) { const p = i * (SEG + 1) + k, q = p + SEG + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
  for (let i = 0; i <= RINGS; i++) for (let k = 0; k <= SEG; k++) (i < 5 ? A : i < 7 ? D : B).toArray(c, (i * (SEG + 1) + k) * 3);
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.setIndex(idx); return g; };
const bend = (g: THREE.BufferGeometry, a: number) => {
  const [p, q, r] = neckPts(a), P = g.attributes.position as THREE.BufferAttribute, N = g.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i <= RINGS; i++) {
    const t = i / RINGS, s = 1 - t, x = s * s * p.x + 2 * s * t * q.x + t * t * r.x, y = s * s * p.y + 2 * s * t * q.y + t * t * r.y; let dx = s * (q.x - p.x) + t * (r.x - q.x), dy = s * (q.y - p.y) + t * (r.y - q.y); const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const R = i === 5 ? 0.15 : i < 5 ? 0.19 - 0.012 * i : 0.088 - 0.012 * (t - 0.5);
    for (let k = 0; k <= SEG; k++) { const w = (k / SEG) * Math.PI * 2, cs = Math.cos(w), sn = Math.sin(w), n = i * (SEG + 1) + k; P.setXYZ(n, x + R * cs * dy, y - R * cs * dx, R * sn); N.setXYZ(n, cs * dy, -cs * dx, sn); }
  }
  P.needsUpdate = N.needsUpdate = true; return r;
};
const upperLeg = (n: number): Part[] => [[ell(0.12, 0.25, 0.12, 0, -0.16, 0, n), FEA2], [new THREE.CylinderGeometry(0.05, 0.042, 0.3, n).translate(0, -0.34, 0), LEG]];
const lowerLeg = (n: number): Part[] => [[ell(0.052, 0.052, 0.052, 0, 0, 0, n), LEG], [new THREE.CylinderGeometry(0.04, 0.036, L2 - 0.02, n).translate(0, -L2 / 2, 0), LEG]];
const footParts = (n: number): Part[] => [-0.5, 0, 0.5].map((a): Part => [ell(0.14, 0.034, 0.04, 0.1, 0.03, 0, n).rotateY(a), "#6d626c"]);
export const slouch = () => { const g = new THREE.Group(), k = "#b0945a", b = (o: THREE.BufferGeometry, c: string) => { const m = new THREE.Mesh(o, col(c)); m.castShadow = true; g.add(m); }; b(new THREE.CylinderGeometry(0.3, 0.3, 0.025, 28).scale(1, 1, 0.92), k); b(new THREE.CylinderGeometry(0.13, 0.165, 0.17, 24).translate(0, 0.09, 0), k); b(new THREE.CylinderGeometry(0.168, 0.172, 0.05, 24).translate(0, 0.035, 0), "#6f5a34"); return g; };

/** foot path of a leg: planted while on the ground. D = metres per full cycle */
export const WALK = 1.25, RUN = 2.7;
const step = (c: number, run: boolean): [number, number] => { c = ((c % 1) + 1) % 1; const D = run ? RUN : WALK, d = run ? 0.32 : 0.6, S = D * d; if (c < d) return [S * (0.5 - c / d), 0]; const s = (c - d) / (1 - d), e = s * s * (3 - 2 * s); return [S * (e - 0.5), (run ? 0.42 : 0.2) * Math.sin(Math.PI * s)]; };
export type EmuO = { gait?: 0 | 1 | 2; dist?: number; neck?: number; turn?: number; nod?: number; beak?: number; lx?: number; ly?: number; wide?: number; lid?: number; wink?: number; seed?: number; rx?: number; rz?: number; tilt?: number; hat?: number; foot?: [number, number]; legs?: boolean };

export class Emu {
  root = new THREE.Group(); head = new THREE.Group(); hat = slouch();
  private inner = new THREE.Group(); private neck: THREE.Mesh; private jaw: THREE.Mesh; private eyes: THREE.Group[] = []; private pupils: THREE.Mesh[] = []; private up: THREE.Mesh[] = []; private lo: THREE.Mesh[] = []; private ft: THREE.Mesh[] = [];
  constructor() {
    const mat = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), M = (g: THREE.BufferGeometry) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };
    this.neck = M(neckGeo()); this.jaw = M(bake([[ell(0.14, 0.028, 0.06, 0.13, 0, 0, 14), "#5a4650"]])); this.jaw.position.set(0.04, -0.045, 0); this.head.add(M(bake(headParts(22, false))), this.jaw, this.hat); this.hat.position.set(-0.01, 0.14, 0); this.hat.rotation.z = 0.08;
    const [x, y, z, r] = EYE; for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(x, y, s * z); g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), col("#ffffff"))); const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.55, 12, 8), col("#241726")); g.add(p); this.eyes.push(g); this.pupils.push(p); this.head.add(g); }
    this.inner.add(M(bake(bodyParts(24))), this.neck, this.head); this.root.add(this.inner);
    for (let i = 0; i < 2; i++) { this.up.push(M(bake(upperLeg(14)))); this.lo.push(M(bake(lowerLeg(12)))); this.ft.push(M(bake(footParts(10)))); this.root.add(this.up[i], this.lo[i], this.ft[i]); }
    this.root.visible = false;
  }
  /** dist = metres covered (keeps the feet planted); lx, ly = where the pupils go; turn = head yaw in radians */
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: EmuO = {}) {
    const g = o.gait ?? 0, run = g === 2, ph = (o.dist ?? 0) / (run ? RUN : WALK) + (o.seed ?? 0) * 0.37, bob = g ? (run ? 0.07 : 0.025) * Math.cos(ph * Math.PI * 4 + (run ? 2.4 : 0)) - (run ? 0.08 : 0.02) : 0.008 * Math.sin(f / 11 + (o.seed ?? 0));
    this.root.visible = s > 0.001; this.root.position.set(x, y, z); this.root.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); this.root.scale.setScalar(Math.max(s, 0.001));
    this.inner.position.y = bob; this.inner.rotation.z = run ? -0.05 : 0;
    const a = (o.neck ?? 0) + (run ? 0.16 : 0) + (g ? 0.045 * Math.sin(ph * Math.PI * 4) : 0.012 * Math.sin(f / 15 + (o.seed ?? 0) * 2)), h = bend(this.neck.geometry, a);
    this.head.position.copy(h); this.head.rotation.set(o.tilt ?? 0, o.turn ?? 0, -a * 1.05 + (o.nod ?? 0), "YZX"); this.jaw.rotation.z = -0.45 * (o.beak ?? 0); this.hat.visible = !!o.hat; this.hat.position.y = 0.14 + ((o.hat ?? 1) - 1);
    const n = (f + (o.seed ?? 0) * 23) % 67, bl = n < 4 ? [0.5, 0.1, 0.1, 0.5][n] : 1, r = EYE[3], w = o.wide ?? 1;
    this.eyes.forEach((e, i) => e.scale.set(w, w * Math.min(bl, 1 - (o.lid ?? 0), i ? 1 : 1 - 0.9 * (o.wink ?? 0)), w)); this.pupils.forEach((p, i) => p.position.set(r * 0.56, r * 0.42 * (o.ly ?? 0), r * 0.42 * -(o.lx ?? 0) + (i ? 1 : -1) * r * 0.2));
    for (let i = 0; i < 2; i++) {
      const zz = i ? 0.15 : -0.15; let [fx, fy] = g ? step(ph + i * 0.5, run) : [i ? 0.05 : -0.05, 0]; if (i && o.foot) [fx, fy] = o.foot;
      const hx = HIP[0], hy = HIP[1] + bob, dx = fx - hx, dy = fy + 0.04 - hy, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 0.004), k = Math.atan2(dy, dx) - Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), jx = hx + L1 * Math.cos(k), jy = hy + L1 * Math.sin(k), k2 = Math.atan2(fy + 0.04 - jy, fx - jx);
      for (const q of [this.up[i], this.lo[i], this.ft[i]]) q.visible = o.legs !== false;
      this.up[i].position.set(hx, hy, zz); this.up[i].rotation.z = k + Math.PI / 2; this.lo[i].position.set(jx, jy, zz); this.lo[i].rotation.z = k2 + Math.PI / 2; this.ft[i].position.set(jx + L2 * Math.cos(k2), jy + L2 * Math.sin(k2) - 0.04, zz); this.ft[i].rotation.z = fy > 0.02 ? -0.5 * Math.min(1, fy * 4) : 0;
    }
  }
}

export class Herd {
  private body: THREE.InstancedMesh[] = []; private leg: THREE.InstancedMesh; private n = [0, 0, 0]; private M = new THREE.Matrix4(); private R = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3();
  constructor(parent: THREE.Object3D, private cap = 1300) {
    const mat = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), add = (g: THREE.BufferGeometry, k: number) => { const o = new THREE.InstancedMesh(g, mat, k); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o); return o; };
    for (const a of [0, 1]) { // neck up / grazing
      const g = neckGeo(), h = bend(g, a), [x, y, z, r] = EYE, H = headParts(9, true); for (const s of [-1, 1]) H.push([ell(r, r, r, x, y, s * z, 8), "#ffffff"], [ell(r * 0.55, r * 0.6, r * 0.55, x + r * 0.6, y, s * (z + r * 0.18), 6), "#241726"]);
      const hd = bake(H).rotateZ(-a * 1.05).translate(h.x, h.y, 0), nk = g.toNonIndexed(), bd = bake(bodyParts(10)); for (const q of [hd, nk, bd]) q.deleteAttribute("uv"); this.body.push(add(mergeGeometries([bd, nk, hd], false), cap));
    }
    const lg = bake([[ell(0.12, 0.22, 0.12, 0, -0.15, 0, 7), FEA2], [new THREE.CylinderGeometry(0.045, 0.036, 0.92, 6).translate(0, -0.46, 0), LEG], [ell(0.15, 0.035, 0.09, 0.08, -0.93, 0, 6), "#6d626c"]]); this.leg = add(lg, cap * 2);
  }
  begin() { this.n.fill(0); }
  /** dist = metres walked; run switches to the bounding gait; down = grazing */
  add(x: number, y: number, z: number, yaw: number, s: number, dist = 0, gait: 0 | 1 | 2 = 0, down = 0) {
    const k = down > 0.5 ? 1 : 0; if (this.n[k] >= this.cap || this.n[2] + 2 > this.cap * 2) return; const D = gait === 2 ? RUN : WALK, p = (dist / D) * Math.PI * 2, A = gait === 2 ? 0.75 : gait ? 0.4 : 0, hop = gait === 2 ? 0.13 * Math.abs(Math.sin(p)) : gait ? 0.02 * Math.cos(2 * p) : 0;
    this.M.compose(this.P.set(x, y + hop * s, z), this.Q.setFromEuler(this.E.set(0, yaw, gait ? 0.035 * Math.sin(2 * p) : 0, "YXZ")), this.S.setScalar(s)); this.body[k].setMatrixAt(this.n[k]++, this.M);
    for (const q of [-1, 1]) { this.R.makeRotationZ(A * Math.sin(p + (q > 0 ? Math.PI : 0))).setPosition(HIP[0], HIP[1], 0.15 * q).premultiply(this.M); this.leg.setMatrixAt(this.n[2]++, this.R); }
  }
  end() { [...this.body, this.leg].forEach((o, k) => { o.count = this.n[k]; o.visible = this.n[k] > 0; o.instanceMatrix.needsUpdate = true; }); }
}
