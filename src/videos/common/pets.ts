// Dog, horse, cat and rat from one posable four-legged model, plus an octopus with bendy arms. Everything faces +x at yaw 0, feet at y = 0; yaw = -PI/2 faces the camera.
import * as THREE from "three";
import { Eye, Look, Part, ell, eye, look, paintMat, part, rod } from "./critters";
const PI = Math.PI, INKY = "#241726", v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const stick = (a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, n = 16) => { const d = b.clone().sub(a), L = d.length(), m = new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), d.normalize()), v3(1, 1, 1)); return new THREE.CylinderGeometry(r1, r0, L, n).applyMatrix4(m); };
const tube = (P: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((p) => v3(...p))), 20, r, 10);

export type Kind = {
  c: string; d: string; l: string; sock: string; foot: string; leg: number; legR: number; len: number; r: number; neck: [number, number, number]; skull: [number, number, number]; snout: [number, number, number, number]; eye: number;
  ear: "prick" | "flop" | "round" | "horse"; tail: "bushy" | "cat" | "horse" | "rat" | "beaver" | "none"; nose: string; earS?: number; mane?: string; blaze?: string; whiskers?: boolean; collar?: string; stripes?: string; patch?: string; thin?: number;
};
export const DOG: Kind = { c: "#b9783f", d: "#7d4c28", l: "#fff3dc", sock: "#fff3dc", foot: "#fff3dc", leg: 0.44, legR: 0.075, len: 0.4, r: 0.25, neck: [0.24, 0.17, 0.95], skull: [0.24, 0.22, 0.21], snout: [0.2, 0.1, -0.06, 0], eye: 0.062, ear: "flop", tail: "bushy", nose: INKY, blaze: "#fff3dc" };
export const HORSE: Kind = { c: "#b5562f", d: "#7c3520", l: "#c9693c", sock: "#fff3e0", foot: "#4a3a3c", leg: 0.86, legR: 0.095, len: 0.62, r: 0.36, neck: [0.62, 0.2, 0.95], skull: [0.21, 0.2, 0.17], snout: [0.34, 0.125, -0.24, -0.6], eye: 0.062, ear: "horse", tail: "horse", nose: "#6b3a34", mane: "#5b2a22", blaze: "#fff3e0" };
export const CAT: Kind = { c: "#8f93a3", d: "#6d7183", l: "#f4f1f3", sock: "#f4f1f3", foot: "#f4f1f3", leg: 0.26, legR: 0.062, len: 0.3, r: 0.2, neck: [0.1, 0.13, 0.9], skull: [0.25, 0.225, 0.26], snout: [0.07, 0.085, -0.08, 0], eye: 0.075, ear: "prick", tail: "cat", nose: "#f08a94", whiskers: true, stripes: "#6d7183" };
export const TABBY: Kind = { ...CAT, c: "#f0a04a", d: "#d47f2e", l: "#fff1dc", sock: "#fff1dc", foot: "#fff1dc", tail: "none", stripes: "#d47f2e" };
export const RAT: Kind = { c: "#9d97ab", d: "#7f798e", l: "#d9d3e0", sock: "#e8a6ac", foot: "#e8a6ac", leg: 0.13, legR: 0.04, len: 0.24, r: 0.17, neck: [0.08, 0.12, 0.7], skull: [0.19, 0.15, 0.15], snout: [0.16, 0.075, -0.04, -0.12], eye: 0.055, ear: "round", tail: "rat", nose: "#e8808c", whiskers: true };

export type QuadO = Look & { dist?: number; gallop?: number; nod?: number; turn?: number; tilt?: number; jaw?: number; sit?: number; lie?: number; wag?: number; tail?: number; ear?: number; rx?: number; rz?: number; stretch?: number };
export class Quad {
  root = new THREE.Group(); mouth = v3(0, 0, 0); crown = v3(0, 0, 0); /** things strapped to the back; origin on top of the spine */ pack = new THREE.Group(); /** things worn on the head; origin on top of the skull */ hat = new THREE.Group();
  private body = new THREE.Group(); private neck = new THREE.Group(); private head = new THREE.Group(); private jaw: THREE.Mesh; private legs: THREE.Mesh[] = []; private ears: THREE.Mesh[] = []; private eyes: Eye[] = []; private tail = new THREE.Group(); private D: number;
  constructor(readonly k: Kind, private seed = 0) {
    const { len: L, r, leg } = k, t = k.thin ?? 1; this.D = L * 1.5; const hx = -L * 0.75, S = k.stripes;
    // body group pivots at the hips
    const B: Part[] = [[ell(L * 1.22, r * 0.985, r * 0.92 * t, this.D * 0.48, r * 0.38, 0, 30), k.c], [ell(r * 1.02, r * 1.04, r * 0.95 * t, this.D * 0.93, r * 0.42, 0, 24), k.c], [ell(r * 1.0, r * 1.0, r * 0.95 * t, 0.02, r * 0.38, 0, 24), k.c], [ell(r * 0.72, r * 0.82, r * 0.72 * t, this.D * 1.08, r * 0.3, 0, 22), k.l]];
    if (S) for (let i = 0; i < 4; i++) B.push([new THREE.TorusGeometry(r * 0.93, r * 0.085, 8, 26, 2.1).rotateZ((PI - 2.1) / 2).rotateY(PI / 2).scale(1, 1, 0.98 * t).translate(this.D * (0.1 + i * 0.24), r * 0.4, 0), S]);
    if (k.patch) B.push([ell(r * 0.8, r * 0.35, r * 0.8 * t, this.D * 0.35, r * 1.02, 0, 20), k.patch]);
    this.body.add(part(B)); this.body.position.set(hx, leg, 0);
    const [nl, nr, na] = k.neck; this.neck.position.set(this.D * 0.98, r * 0.62, 0); const end = v3(nl * Math.cos(na), nl * Math.sin(na), 0), N: Part[] = [[stick(v3(-0.03, -0.05, 0), end, nr * 1.25, nr * 0.9), k.c]];
    if (k.mane) for (let i = 0; i < 7; i++) N.push([ell(nr * 0.55, nr * 0.62, nr * 0.32, end.x * (i / 6) - nr * 0.85, end.y * (i / 6) + nr * 0.42, 0, 12), k.mane]);
    if (k.collar) N.push([new THREE.TorusGeometry(nr * 1.12, nr * 0.2, 10, 28).rotateX(PI / 2).rotateZ(na - PI / 2).translate(end.x * 0.4, end.y * 0.4, 0), k.collar]);
    this.neck.add(part(N)); this.head.position.copy(end); this.neck.add(this.head); this.body.add(this.neck);
    const [sx, sy, sz] = k.skull, [sl, sr, sd, sa] = k.snout, ca = Math.cos(sa), si = Math.sin(sa), tip = v3(sx * 0.62 + sl * ca, sd * 0.6 + sl * si, 0), H: Part[] = [[ell(sx, sy, sz, 0.02, 0.03, 0, 28), k.c], [stick(v3(sx * 0.3, sd * 0.3, 0), tip, sr * 1.35, sr, 22), k.ear === "horse" ? k.c : k.blaze ?? k.l], [ell(sr * 1.05, sr, sr * 1.1, tip.x, tip.y, 0, 20), k.ear === "horse" ? "#8a4a3a" : k.blaze ?? k.l]];
    if (k.ear === "horse") for (const s of [-1, 1]) H.push([ell(0.02, 0.028, 0.02, tip.x + sr * 0.86, tip.y + sr * 0.3, s * sr * 0.45, 8), INKY]); else H.push([ell(sr * 0.42, sr * 0.36, sr * 0.5, tip.x + sr * 0.85, tip.y + sr * 0.5, 0, 14), k.nose]);
    if (k.blaze) H.push([ell(sx * 0.42, sy * 0.7, sz * 0.2, sx * 0.62, sy * 0.52, 0, 14, 0.6), k.blaze]); if (k.whiskers) for (const s of [-1, 1]) { H.push([ell(sr * 0.75, sr * 0.72, sr * 0.8, tip.x * 0.98, tip.y - sr * 0.12, s * sr * 0.62, 14), k.l]); for (const a of [-0.25, 0.1, 0.42]) H.push([stick(v3(tip.x, tip.y - 0.01, s * sr * 1.1), v3(tip.x - 0.04, tip.y + a * 0.16, s * (sr * 1.1 + sz * 0.85)), 0.007, 0.004, 5), "#ffffff"]); }
    if (S) for (const z of [-0.4, 0, 0.4]) H.push([ell(sx * 0.3, sy * 0.07, sz * 0.09, sx * 0.3, sy * 0.93 - Math.abs(z) * 0.03, z * sz, 10, -0.3), S]); if (k.mane) H.push([ell(0.1, 0.14, 0.07, sx * 0.35, sy * 0.95, 0, 12, 0.7), k.mane]);
    this.head.add(part(H)); this.jaw = part([[ell(sl * 0.62 + 0.03, sr * 0.36, sr * 0.72, sl * 0.45, 0, 0, 16, sa), k.ear === "horse" ? "#8a4a3a" : k.l], [ell(sl * 0.4 + 0.02, sr * 0.2, sr * 0.45, sl * 0.5, sr * 0.26, 0, 12, sa), "#e8737e"]]); this.jaw.position.set(sx * 0.5, sd * 0.6 - sr * 0.78, 0); this.head.add(this.jaw);
    for (const s of [-1, 1]) {
      const e = eye(k.eye); e.g.position.set(sx * (k.ear === "horse" ? 0.72 : 0.84), sy * 0.34, s * sz * (k.ear === "horse" ? 0.78 : 0.5)); this.eyes.push(e);
      const E: Part[] = k.ear === "prick" ? [[new THREE.ConeGeometry(sz * 0.42, sy * 1.0, 14).scale(0.5, 1, 1).translate(0, sy * 0.35, 0), k.d], [new THREE.ConeGeometry(sz * 0.26, sy * 0.72, 12).scale(0.5, 1, 1).translate(0.03, sy * 0.31, 0), "#f4b0b4"]] : k.ear === "horse" ? [[new THREE.ConeGeometry(0.062, 0.24, 12).scale(0.7, 1, 1).translate(0, 0.1, 0), k.c]] : k.ear === "round" ? [[ell(0.03, sy * 0.72, sz * 0.72, 0, sy * 0.4, 0, 18), k.d], [ell(0.03, sy * 0.5, sz * 0.5, 0.018, sy * 0.4, 0, 16), "#f0b4ba"]] : [[ell(0.055, 0.17, 0.095, 0, -0.1, 0, 16), k.d]];
      const m = part(E); m.position.set(k.ear === "flop" ? -0.03 : -sx * 0.15, k.ear === "flop" ? sy * 0.75 : sy * 0.72, s * sz * (k.ear === "flop" ? 0.88 : 0.62)); if (k.earS) m.scale.setScalar(k.earS); this.ears.push(m); this.head.add(e.g, m);
    }
    this.hat.position.set(0, sy + 0.02, 0); this.head.add(this.hat); this.pack.position.set(this.D * 0.45, r * 1.25, 0); this.body.add(this.pack);
    for (const [x, z] of [[this.D, 0.55], [this.D, -0.55], [0, 0.55], [0, -0.55]]) { const l = part([[rod(k.legR * 1.35, k.legR, leg * 0.98, 0, -leg * 0.46, 0), k.c], [rod(k.legR * 1.08, k.legR * 1.1, leg * 0.3, 0, -leg * 0.78, 0), k.sock], k.ear === "horse" ? [rod(k.legR * 1.1, k.legR * 1.3, leg * 0.11, 0.01, -leg * 0.945, 0), k.foot] : [ell(k.legR * 1.6, k.legR * 0.75, k.legR * 1.25, k.legR * 0.5, -leg + k.legR * 0.72, 0, 14), k.foot]]); l.position.set(hx + x, leg, z * r * 1.1 * t); this.legs.push(l); this.root.add(l); }
    this.tail.position.set(-r * 0.75, r * 0.7, 0); const T: Part[] = k.tail === "bushy" ? [[ell(0.17, 0.085, 0.085, -0.12, 0.06, 0, 16, -0.6), k.c], [ell(0.17, 0.11, 0.11, -0.24, 0.2, 0, 16, -1.1), k.c], [ell(0.11, 0.08, 0.08, -0.27, 0.36, 0, 14, -1.5), k.l]] : k.tail === "cat" ? [[tube([[0, 0, 0], [-0.16, 0.04, 0], [-0.24, 0.2, 0], [-0.2, 0.38, 0], [-0.26, 0.5, 0]], 0.04), k.c], [ell(0.045, 0.06, 0.045, -0.265, 0.51, 0, 12), k.l]] : k.tail === "horse" ? [[ell(0.2, 0.09, 0.09, -0.12, 0.0, 0, 16, 0.5), k.mane!], [ell(0.32, 0.1, 0.11, -0.25, -0.32, 0, 16, 1.35), k.mane!], [ell(0.16, 0.07, 0.08, -0.28, -0.6, 0, 14, 1.6), k.mane!]] : k.tail === "rat" ? [[tube([[0.05, -0.1, 0], [-0.14, -0.14, 0.03], [-0.3, -0.1, -0.05], [-0.44, -0.02, 0.04], [-0.54, 0.08, 0]], 0.02), "#e8a6ac"]] : k.tail === "beaver" ? [[ell(0.27, 0.035, 0.14, -0.24, -0.1, 0, 18, 0.25), k.d], [ell(0.2, 0.012, 0.09, -0.25, -0.066, 0, 14, 0.25), "#8a6a58"]] : [[ell(0.055, 0.055, 0.055, -0.01, 0, 0, 12), k.c]];
    this.tail.add(part(T)); this.body.add(this.tail); this.root.add(this.body); this.root.visible = false;
  }
  hide() { this.root.visible = false; }
  /** dist = metres walked (leave out when standing); gallop 0..1 = longer bounding strides */
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: QuadO = {}) {
    const R = this.root, k = this.k, { leg, len: L } = k, hx = -L * 0.75, sit = o.sit ?? 0, lie = o.lie ?? 0, g = o.gallop ?? 0; R.visible = s > 0.01; R.position.set(x, y, z); R.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); R.scale.setScalar(Math.max(s, 0.01));
    const d = o.dist, stride = leg * (1.9 + 1.6 * g), ph = ((d ?? 0) / s / stride) * PI * 2, th = Math.asin(Math.min(0.9, (0.74 * leg) / this.D)) * sit, bob = d === undefined ? 0.006 * Math.sin(f / 9 + this.seed) : leg * (0.03 + 0.12 * g) * Math.cos(ph * (g > 0.5 ? 1 : 2)), rock = d !== undefined ? 0.13 * g * Math.sin(ph) : 0;
    this.body.position.set(hx, leg * (1 - 0.72 * sit - 0.74 * lie) + bob, 0); this.body.rotation.z = th + rock; const shY = this.body.position.y + this.D * Math.sin(th + rock), shX = hx + this.D * Math.cos(th + rock);
    this.legs.forEach((l, i) => { const front = i < 2, a = g > 0.5 ? (front ? (i ? 0.25 : 0) : PI + (i === 3 ? 0.25 : 0)) : i === 0 || i === 3 ? 0 : PI; l.position.x = front ? shX : hx; l.position.y = front ? Math.min(shY, leg * (1 - 0.8 * lie) + (sit ? 0.02 : 0) + (g ? bob : 0)) : this.body.position.y; if (sit && !front) l.position.y = Math.max(k.legR * 1.2, l.position.y); l.rotation.z = (d === undefined ? 0 : (0.42 + 0.4 * g) * Math.sin(ph + a)) + (front ? 0.02 : 1.42) * sit + (front ? 1.42 : 1.35) * lie; });
    this.neck.rotation.set(0, 0.5 * (o.turn ?? 0), -0.6 * (o.nod ?? 0) - th * 0.75 - rock * 0.6 + (o.stretch ?? 0)); this.head.rotation.set(o.tilt ?? 0, 0.6 * (o.turn ?? 0), -0.5 * (o.nod ?? 0) - th * 0.25 - (o.stretch ?? 0), "YZX"); this.jaw.rotation.z = -0.55 * (o.jaw ?? 0); this.jaw.position.y = k.snout[2] * 0.6 - k.snout[1] * (0.62 + 0.2 * Math.min(1, o.jaw ?? 0));
    const E = o.ear ?? 0; this.ears.forEach((e, i) => { const q = i ? 1 : -1; if (k.ear === "flop") e.rotation.set(q * -(0.35 + 0.9 * E + 0.05 * Math.sin(f / 6 + i)), 0, 0.12); else e.rotation.set(q * (k.ear === "horse" ? 0.15 : 0.22 + 0.5 * E), 0, (k.ear === "horse" ? -0.12 : -0.05) + 0.5 * E); });
    const w = o.wag ?? 0; this.tail.rotation.set(0, 0.55 * w * Math.sin(f * 0.75), (o.tail ?? 0) + (k.tail === "cat" ? 0.14 * Math.sin(f / 11 + this.seed) : 0) - th * 0.5); look(this.eyes, f, o, this.seed);
    R.updateMatrixWorld(true); this.mouth.set(k.skull[0] * 0.6 + k.snout[0] * 1.05, k.snout[2] - k.snout[1] * 0.6 + k.snout[0] * Math.sin(k.snout[3]), 0).applyMatrix4(this.head.matrixWorld); this.crown.set(0, k.skull[1] + 0.03, 0).applyMatrix4(this.head.matrixWorld);
  }
}

// ---------------- octopus ----------------
/** tapered bendy tube, reshaped every frame */
export class Limb {
  mesh: THREE.Mesh; private g = new THREE.BufferGeometry();
  constructor(c: string, private n = 16, private m = 10, under?: string) {
    const N = (n + 1) * m, C = new Float32Array(N * 3), a = new THREE.Color(c), b = new THREE.Color(under ?? c), I: number[] = []; for (const k of ["position", "normal"]) this.g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) { (Math.sin((j / m) * PI * 2) < -0.35 ? b : a).toArray(C, (i * m + j) * 3); if (i < n) { const p = i * m + j, q = i * m + ((j + 1) % m); I.push(p, q, p + m, q, q + m, p + m); } }
    this.g.setAttribute("color", new THREE.BufferAttribute(C, 3)); this.g.setIndex(I); this.mesh = new THREE.Mesh(this.g, paintMat()); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  set(at: (u: number) => [number, number, number], r0: number, r1: number) {
    const P = this.g.attributes.position as THREE.BufferAttribute, N = this.g.attributes.normal as THREE.BufferAttribute, p = v3(0, 0, 0), q = v3(0, 0, 0), t = v3(0, 0, 0), s = v3(0, 0, 0), u = v3(0, 0, 0), up = v3(0, 1, 0), z = v3(0, 0, 1);
    for (let i = 0; i <= this.n; i++) { const k = i / this.n; p.set(...at(k)); q.set(...at(Math.min(1, k + 0.02))); t.set(...at(Math.max(0, k - 0.02))); t.subVectors(q, t).normalize(); s.crossVectors(t, Math.abs(t.y) > 0.95 ? z : up).normalize(); u.crossVectors(s, t).normalize(); const r = i === this.n ? 0.001 : r0 + (r1 - r0) * k; for (let j = 0; j < this.m; j++) { const a = (j / this.m) * PI * 2, c = Math.cos(a), d = Math.sin(a), o = i * this.m + j; N.setXYZ(o, s.x * c + u.x * d, s.y * c + u.y * d, s.z * c + u.z * d); P.setXYZ(o, p.x + r * N.getX(o), p.y + r * N.getY(o), p.z + r * N.getZ(o)); } }
    P.needsUpdate = N.needsUpdate = true;
  }
}
export type OctoO = Look & { mode?: "sit" | "crawl" | "swim" | "squeeze"; tilt?: number; rx?: number; rz?: number; squash?: number; reach?: [number, number, number][]; spread?: number; smile?: number };
/** Octopus about 1.3 tall sitting, facing the camera at yaw 0 (its face points to +z) */
export class Octo {
  root = new THREE.Group(); private head = new THREE.Group(); private arms: Limb[] = []; private eyes: Eye[] = []; private mouth: THREE.Mesh;
  constructor(c = "#e2694a", d = "#c4503a", l = "#ffc9a8", private seed = 0) {
    this.head.add(part([[ell(0.42, 0.5, 0.4, 0, 0.62, -0.06, 30), c], [ell(0.36, 0.3, 0.34, 0, 0.26, 0, 26), c], ...[[-0.22, 0.88, 0.2, 0.07], [0.18, 0.96, 0.16, 0.055], [0.3, 0.72, 0.13, 0.05], [-0.33, 0.64, 0.1, 0.045]].map(([x, y, z, r]): Part => [ell(r, r, 0.03, x, y, z + 0.06, 12), d])]));
    for (const s of [-1, 1]) { const e = eye(0.125); e.g.position.set(s * 0.165, 0.36, 0.28); e.g.rotation.y = -PI / 2; this.eyes.push(e); this.head.add(e.g); }
    this.mouth = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 20, PI).rotateZ(PI), new THREE.MeshBasicMaterial({ color: INKY })); this.mouth.position.set(0, 0.2, 0.345); this.head.add(this.mouth); this.root.add(this.head); for (let i = 0; i < 8; i++) { const a = new Limb(c, 18, 10, l); this.arms.push(a); this.root.add(a.mesh); } this.root.visible = false;
  }
  hide() { this.root.visible = false; }
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: OctoO = {}) {
    const R = this.root, m = o.mode ?? "sit", q = o.squash ?? 0, t = f / 30, lift = m === "swim" ? 0 : 0.12 + 0.02 * Math.sin(t * 3 + this.seed); R.visible = s > 0.01; R.position.set(x, y, z); R.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); R.scale.setScalar(Math.max(s, 0.01));
    this.head.position.set(0, lift, 0); this.head.scale.set(1 + 0.35 * q, 1 - 0.55 * q, 1 + 0.2 * q); this.head.rotation.z = o.tilt ?? 0; look(this.eyes, f, o, this.seed); this.mouth.visible = (o.smile ?? 1) > 0; this.mouth.scale.set(1 + 0.4 * ((o.smile ?? 1) - 1), 1, 1);
    this.arms.forEach((A, i) => { const a = ((i + 0.5) / 8) * PI * 2 + PI / 2, w = o.reach?.[i], cx = Math.cos(a), cz = Math.sin(a), sp = o.spread ?? 1, p = i * 1.3 + this.seed;
      if (w && !Number.isNaN(w[0])) { const [X, Y, Z] = w, bx = 0.2 * cx, bz = 0.2 * cz; A.set((u) => { const e = u * (1 - u) * 4; return [bx + (X - bx) * u + 0.05 * e * Math.sin(t * 4 + p + u * 5), 0.24 + (Y - 0.24) * u + 0.16 * e, bz + (Z - bz) * u]; }, 0.1, 0.03); return; }
      if (m === "swim") A.set((u) => { const k = 0.2 + 0.24 * u * sp * (1 + 0.6 * Math.sin(t * 5)), wv = 0.1 * u * Math.sin(t * 7 + p - u * 4); return [cx * k + wv, 0.24 - 1.05 * u, cz * k + wv]; }, 0.1, 0.02);
      else { const cr = m === "crawl" ? 1 : 0.25, st = Math.sin(t * 7 + i * 2.4) * cr, L = (0.95 + 0.16 * st) * sp; A.set((u) => { const ang = a + (0.5 * Math.sin(p) + 0.35 * st) * u * u, r = 0.16 + L * u * 0.82, curl = u > 0.72 ? ((u - 0.72) / 0.28) ** 2 : 0; return [r * Math.cos(ang), 0.22 * (1 - u) ** 2 + 0.07 + 0.16 * Math.sin(PI * Math.min(1, u * 1.35)) * Math.max(0, 0.45 + st) * cr + 0.24 * curl * (i % 2 ? 1 : 0.35), r * Math.sin(ang)]; }, 0.105, 0.028); } });
  }
}
