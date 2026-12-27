// The hero bear: one posable model for cub and adult. Faces +z at yaw 0, feet at y = 0, about 2.3 units tall upright.
// Hands and feet are given as targets in the bear's own space; two-bone limbs reach for them.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../bridge/shade";
import type { V3 } from "../bridge/story";
import { col, group } from "../lake/props";
type Part = [THREE.BufferGeometry, string];
const FUR = "#8a5636", FUR2 = "#744528", BELLY = "#a87148", TAN = "#dcae7c", INKY = "#2c1d24", PAD = "#5a3a38", CLAW = "#efe0c8", PI = Math.PI;
const HEAD: V3 = [0, 1.1, 0.06], SHO: V3 = [0.37, 0.84, 0.02], HIPJ: V3 = [0.24, 0.04, 0.02], A1 = 0.37, A2 = 0.37, B1 = 0.3, B2 = 0.27, ER = 0.074;
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, n = 22) => new THREE.SphereGeometry(1, n, Math.round(n * 0.7)).scale(rx, ry, rz).translate(x, y, z);
const bake = (P: Part[]) => mergeGeometries(P.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g, C = new THREE.Color(c), a = new Float32Array(x.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) C.toArray(a, i); x.setAttribute("color", new THREE.BufferAttribute(a, 3)); return x; }), false);
const both = (f: (s: number) => Part[]) => [-1, 1].flatMap(f);
/** limb segment hanging from the origin along -y */
const seg = (r0: number, r1: number, L: number, c: string): Part[] => [[ell(r0, r0, r0, 0, 0, 0, 18), c], [new THREE.CylinderGeometry(r0, r1, L, 20, 1, true).translate(0, -L / 2, 0), c], [ell(r1, r1, r1, 0, -L, 0, 18), c]];
/** Polish four-cornered field cap */
export const fieldCap = () => group((b) => {
  const k = "#a8935c", d = "#7f6d42"; b.add(new THREE.CylinderGeometry(0.21, 0.2, 0.1, 28), col(d), new THREE.Matrix4().makeTranslation(0, 0.05, 0));
  b.add(new THREE.CylinderGeometry(0.33, 0.215, 0.17, 4).rotateY(PI / 4).rotateY(PI / 4), col(k), new THREE.Matrix4().makeTranslation(0, 0.18, 0));
  b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 24, 1, false, -PI / 2, PI).scale(1, 1, 0.75).rotateX(0.25), col("#4a3a34"), new THREE.Matrix4().makeTranslation(0, 0.0, 0.17));
  b.add(new THREE.SphereGeometry(0.042, 12, 10), col("#eef2f6"), new THREE.Matrix4().makeTranslation(0, 0.15, 0.235));
});
export type BearO = {
  hip?: number; hz?: number; lean?: number; sway?: number; twist?: number; hands?: [V3, V3]; feet?: [V3, V3]; toe?: number;
  turn?: number; nod?: number; tilt?: number; lx?: number; ly?: number; lid?: number; wink?: number; wide?: number; brow?: number; browUp?: number; jaw?: number; chew?: number; ear?: number;
  cap?: number; big?: number; stripes?: boolean; collar?: boolean; rx?: number; rz?: number; smile?: boolean; foam?: boolean;
};
const DOWN = new THREE.Vector3(0, -1, 0);
export const HANG: [V3, V3] = [[-0.56, 0.68, 0.12], [0.56, 0.68, 0.12]];
/** upright walk: planted feet for a distance covered (in the bear's own units) */
export const walkFeet = (d: number, D = 1.0): [V3, V3] => [0, 0.5].map((o, i): V3 => { let c = (d / D + o) % 1; if (c < 0) c += 1; const S = D * 0.6; if (c < 0.6) return [i ? 0.2 : -0.2, 0, S * (0.5 - c / 0.6)]; const s = (c - 0.6) / 0.4, e = s * s * (3 - 2 * s); return [i ? 0.2 : -0.2, 0.16 * Math.sin(PI * s), S * (e - 0.5)]; }) as [V3, V3];
export const SIT: BearO = { hip: 0.32, lean: -0.08, feet: [[-0.36, 0.14, 0.58], [0.36, 0.14, 0.58]], toe: -1.1, hands: [[-0.42, 0.55, 0.42], [0.42, 0.55, 0.42]] };
export const fours = (d: number): BearO => { const [a, b] = walkFeet(d, 0.8), h = (v: V3, x: number): V3 => [x, v[1] + 0.02, v[2] * 0.8 + 1.0]; return { hip: 0.52, lean: 1.3, feet: [a, b], hands: [h(b, -0.24), h(a, 0.24)] }; };

export class Bear {
  root = new THREE.Group(); cap = fieldCap(); hand = [new THREE.Vector3(), new THREE.Vector3()]; mouth = new THREE.Vector3(); neck = new THREE.Vector3();
  private body = new THREE.Group(); private head = new THREE.Group(); private jaw = new THREE.Group(); private ears: THREE.Group[] = []; private eyes: THREE.Group[] = []; private pup: THREE.Mesh[] = []; private brows: THREE.Mesh[] = [];
  private au: THREE.Mesh[] = []; private al: THREE.Mesh[] = []; private paw: THREE.Mesh[] = []; private lu: THREE.Mesh[] = []; private ll: THREE.Mesh[] = []; private ft: THREE.Mesh[] = []; private stripe: THREE.Group; private ring: THREE.Mesh; private froth: THREE.Group;
  constructor() {
    const mat = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), M = (P: Part[]) => { const m = new THREE.Mesh(bake(P), mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; }, ball = (r: number, c: string) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), col(c));
    this.body.add(M([[ell(0.44, 0.38, 0.38, 0, 0.12, -0.02, 28), FUR], [ell(0.47, 0.5, 0.41, 0, 0.42, 0.02, 30), FUR], [ell(0.43, 0.4, 0.35, 0, 0.78, 0, 28), FUR], [ell(0.35, 0.42, 0.36, 0, 0.38, 0.12, 28), BELLY], [ell(0.3, 0.24, 0.27, 0, 1.0, 0.03, 24), FUR], [ell(0.2, 0.1, 0.16, 0, 0.88, 0.215, 20), TAN], [ell(0.1, 0.1, 0.1, 0, 0.16, -0.4, 14), FUR2]]));
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.035, 10, 30).rotateX(PI / 2 + 0.12), col("#c8452f")); this.ring.position.set(0, 1.03, 0.04); this.body.add(this.ring);
    this.head.add(M([[ell(0.37, 0.33, 0.32, 0, 0.21, 0, 30), FUR], ...both((s) => [[ell(0.19, 0.17, 0.18, s * 0.2, 0.09, 0.1), FUR]]), [ell(0.19, 0.135, 0.2, 0, 0.115, 0.29, 26), TAN], [ell(0.085, 0.058, 0.06, 0, 0.195, 0.465, 18), INKY]]));
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * 0.26, 0.42, -0.03); e.add(M([[ell(0.125, 0.13, 0.075, 0, 0.07, 0, 20), FUR2], [ell(0.07, 0.075, 0.04, 0, 0.07, 0.05, 16), "#d89a80"]])); this.ears.push(e);
      const g = new THREE.Group(); g.position.set(s * 0.14, 0.275, 0.268); g.add(ball(ER, "#ffffff")); const p = ball(ER * 0.6, "#241726"); g.add(p); this.eyes.push(g); this.pup.push(p);
      const br = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.09, 6, 10).rotateZ(PI / 2), col(INKY)); this.brows.push(br);
      const sm = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 14, PI).rotateZ(PI), col(INKY)); sm.position.set(s * 0.05, 0.1, 0.478); this.head.add(e, g, br, sm);
    }
    this.jaw.position.set(0, 0.05, 0.14); this.jaw.add(M([[ell(0.15, 0.06, 0.17, 0, -0.03, 0.13, 20), TAN], [ell(0.125, 0.035, 0.145, 0, 0.012, 0.13, 18), "#8a2f38"], [ell(0.07, 0.025, 0.1, 0, 0.035, 0.15, 14), "#f08a86"]]));
    this.froth = group((b) => { for (const [x, y, r] of [[-0.12, 0, 0.055], [-0.05, 0.02, 0.06], [0.03, 0.02, 0.062], [0.11, 0, 0.055]]) b.add(new THREE.SphereGeometry(r, 12, 10), col("#fffaf0"), new THREE.Matrix4().makeTranslation(x, y, 0)); }); this.froth.position.set(0, 0.075, 0.47);
    this.head.add(this.jaw, this.cap, this.froth); this.cap.rotation.order = "YXZ"; this.root.add(this.body, this.head);
    for (let i = 0; i < 2; i++) {
      this.au.push(M(seg(0.165, 0.14, A1, FUR))); this.al.push(M(seg(0.14, 0.125, A2, FUR)));
      this.paw.push(M([[ell(0.155, 0.13, 0.145, 0, -0.06, 0.0), FUR2], ...[-0.09, -0.03, 0.03, 0.09].map((x): Part => [new THREE.ConeGeometry(0.022, 0.07, 8).rotateX(PI).translate(x, -0.19, 0.03), CLAW])]));
      this.lu.push(M(seg(0.21, 0.17, B1, FUR))); this.ll.push(M(seg(0.158, 0.135, B2, FUR)));
      this.ft.push(M([[ell(0.165, 0.095, 0.24, 0, 0.09, 0.08), FUR2], [ell(0.1, 0.03, 0.1, 0, 0.012, 0.04), PAD], ...[-0.09, -0.03, 0.03, 0.09].flatMap((x): Part[] => [[ell(0.03, 0.025, 0.035, x, 0.012, 0.2 - 2 * x * x, 12), PAD], [new THREE.ConeGeometry(0.02, 0.09, 8).rotateX(PI / 2).translate(x, 0.07, 0.34 - 3 * x * x), CLAW]])]));
      this.root.add(this.au[i], this.al[i], this.paw[i], this.lu[i], this.ll[i], this.ft[i]);
    }
    this.stripe = group((b) => { b.add(new THREE.CylinderGeometry(0.178, 0.172, 0.17, 24), col("#6d7a3f"), new THREE.Matrix4().makeTranslation(0, -0.15, 0)); for (const y of [-0.12, -0.18]) b.add(new THREE.CylinderGeometry(0.184, 0.18, 0.03, 24), col("#ffd23c"), new THREE.Matrix4().makeTranslation(0, y, 0)); }); this.au[0].add(this.stripe);
    this.root.visible = false;
  }
  private limb(S: THREE.Vector3, T: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, u: THREE.Mesh, l: THREE.Mesh) {
    const D = T.clone().sub(S), d = Math.min(Math.max(D.length(), 0.08), l1 + l2 - 0.003); D.normalize(); const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), n = pole.clone().addScaledVector(D, -pole.dot(D)).normalize();
    const K = S.clone().addScaledVector(D, a).addScaledVector(n, h), E = S.clone().addScaledVector(D, d);
    u.position.copy(S); u.quaternion.setFromUnitVectors(DOWN, K.clone().sub(S).normalize()); l.position.copy(K); l.quaternion.setFromUnitVectors(DOWN, E.clone().sub(K).normalize()); return E;
  }
  hide() { this.root.visible = false; }
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: BearO = {}) {
    const V = (v: V3) => new THREE.Vector3(...v), br = 0.008 * Math.sin(f / 10), hip = (o.hip ?? 0.55) + br * 0.5, R = this.root;
    R.visible = s > 0.001; R.position.set(x, y, z); R.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); R.scale.setScalar(Math.max(s, 0.001));
    this.body.position.set(0, hip, o.hz ?? 0); this.body.rotation.set(o.lean ?? 0, o.twist ?? 0, o.sway ?? 0, "XYZ"); this.body.scale.set(1 + br, 1, 1 + br * 1.5); this.body.updateMatrix(); const W = (v: V3) => V(v).applyMatrix4(this.body.matrix);
    const hd = this.head, big = o.big ?? 1; hd.position.copy(W(HEAD)); hd.scale.setScalar(big); hd.rotation.set((o.nod ?? 0) + 0.012 * Math.sin(f / 13), o.turn ?? 0, o.tilt ?? 0, "YXZ");
    const ch = o.chew ?? 0; this.jaw.rotation.set(0.75 * Math.max(o.jaw ?? 0, ch * (0.22 + 0.22 * Math.sin(f * 0.85))), 0, 0); this.jaw.position.x = 0.025 * ch * Math.sin(f * 0.43);
    const n = f % 71, bl = n >= 0 && n < 4 ? [0.5, 0.1, 0.1, 0.5][n] : 1, w = o.wide ?? 1;
    this.eyes.forEach((e, i) => { const k = Math.max(0.06, Math.min(bl, 1 - (o.lid ?? 0), i ? 1 - 0.92 * (o.wink ?? 0) : 1)); e.scale.set(w, w * k, k < 0.3 ? 1.12 : w); this.pup[i].position.set(ER * (0.45 * (o.lx ?? 0) - (i ? 0.14 : -0.14)), ER * 0.42 * (o.ly ?? 0), ER * 0.55); });
    this.brows.forEach((b, i) => { const q = i ? 1 : -1, c = o.brow ?? 0; b.position.set(q * 0.145, 0.392 + 0.035 * (o.browUp ?? 0), 0.262 - 0.02 * (o.browUp ?? 0)); b.rotation.set(0, q * 0.35, q * 0.38 * c); });
    this.ears.forEach((e, i) => { const k = o.ear ?? 0; e.rotation.z = (i ? -1 : 1) * (0.35 - 0.3 * k + (k < 0 ? 0.5 : 0) + 0.06 * Math.sin(f / 9 + i)); e.scale.setScalar(1 + 0.18 * Math.max(0, k)); });
    this.cap.visible = !!o.cap; this.cap.position.set(0.02, 0.5 + ((o.cap ?? 1) - 1), 0); this.cap.rotation.set(-0.08, 0.12, -0.1); this.froth.visible = !!o.foam; this.stripe.visible = !!o.stripes; this.ring.visible = !!o.collar;
    const H = o.hands ?? HANG, F = o.feet ?? [[-0.2, 0, 0.02], [0.2, 0, 0.02]];
    for (let i = 0; i < 2; i++) {
      const q = i ? 1 : -1, E = this.limb(W([q * SHO[0], SHO[1], SHO[2]]), V(H[i]).add(new THREE.Vector3(0, 0.04, 0)), A1, A2, new THREE.Vector3(q, -0.45, -0.35), this.au[i], this.al[i]); this.paw[i].position.copy(E); this.paw[i].quaternion.copy(this.al[i].quaternion);
      const K = this.limb(W([q * HIPJ[0], HIPJ[1], HIPJ[2]]), V(F[i]).add(new THREE.Vector3(0, 0.1, 0)), B1, B2, new THREE.Vector3(q * 0.35, 0.15, 1), this.lu[i], this.ll[i]); this.ft[i].position.set(K.x, K.y - 0.1, K.z); this.ft[i].rotation.set(o.toe ?? (F[i][1] > 0.02 ? 0.5 * Math.min(1, F[i][1] * 5) : 0), q * 0.2, 0);
    }
    R.updateMatrixWorld(true); for (let i = 0; i < 2; i++) this.hand[i].set(0, -0.1, 0.02).applyMatrix4(this.paw[i].matrixWorld); this.mouth.set(0, 0.08, 0.5).applyMatrix4(hd.matrixWorld); this.neck.set(0, 1.0, 0.33).applyMatrix4(this.body.matrixWorld);
  }
}
