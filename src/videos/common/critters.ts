// Posable animals and small models shared by the newer shorts. Everything faces +x at yaw 0 with its feet at y = 0; yaw = -PI/2 faces the camera (+z).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../bridge/shade";
import { col, group } from "../lake/props";
import { hh } from "./cast";
export type Part = [THREE.BufferGeometry, string];
const PI = Math.PI, INKY = "#241726";
export const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, n = 20, r = 0) => new THREE.SphereGeometry(1, n, Math.round(n * 0.7)).scale(rx, ry, rz).rotateZ(r).translate(x, y, z);
export const rod = (r0: number, r1: number, L: number, x: number, y: number, z: number, n = 14) => new THREE.CylinderGeometry(r0, r1, L, n).translate(x, y, z);
export const bake = (P: Part[]) => mergeGeometries(P.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g, C = new THREE.Color(c), a = new Float32Array(x.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) C.toArray(a, i); x.setAttribute("color", new THREE.BufferAttribute(a, 3)); return x; }), false);
let shared: THREE.Material | null = null;
export const paintMat = () => (shared ??= twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })));
export const part = (P: Part[]) => { const m = new THREE.Mesh(bake(P), paintMat()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };
export const eye = (r: number) => { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.58, 14, 10), col(INKY)); g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), col("#ffffff")), p); return { g, p, r }; };
export type Eye = ReturnType<typeof eye>;
export type Look = { lx?: number; ly?: number; lid?: number; wink?: number; wide?: number };
export const look = (E: Eye[], f: number, o: Look, seed = 0) => { const n = (f + seed * 23) % 71, bl = n >= 0 && n < 4 ? [0.5, 0.1, 0.1, 0.5][n] : 1, w = o.wide ?? 1; E.forEach(({ g, p, r }, i) => { const k = Math.max(0.07, Math.min(bl, 1 - (o.lid ?? 0), i ? 1 - 0.93 * (o.wink ?? 0) : 1)); g.scale.set(w, w * k, w); p.position.set(r * 0.56, r * 0.42 * (o.ly ?? 0), r * 0.42 * -(o.lx ?? 0) + (i ? -1 : 1) * r * 0.12); }); };

// ---------------- pig ----------------
export type PigO = Look & { dist?: number; nod?: number; turn?: number; tilt?: number; jaw?: number; sit?: number; rx?: number; rz?: number; halo?: boolean; ear?: number; flap?: number };
export class Pig {
  root = new THREE.Group(); mouth = new THREE.Vector3();
  private body = new THREE.Group(); private head = new THREE.Group(); private jaw: THREE.Mesh; private legs: THREE.Mesh[] = []; private ears: THREE.Mesh[] = []; private eyes: Eye[] = []; private halo: THREE.Mesh; private wings: THREE.Mesh[] = [];
  constructor(c = "#6e5d6c", d = "#5a4a58", pink = "#eba3a0", sock = "#f3e6dc") {
    this.body.add(part([[ell(0.7, 0.43, 0.42, 0, 0.74, 0, 28), c], [ell(0.42, 0.43, 0.41, -0.36, 0.77, 0, 24), c], [ell(0.42, 0.42, 0.4, 0.34, 0.78, 0, 24), c], [ell(0.5, 0.2, 0.3, 0, 0.46, 0, 20), pink], [new THREE.TorusGeometry(0.085, 0.028, 8, 18, 5.2).rotateY(0.5).translate(-0.84, 0.92, 0), pink]]));
    this.head.position.set(0.6, 0.9, 0); this.head.add(part([[ell(0.35, 0.34, 0.33, 0.14, 0.05, 0, 26), c], [ell(0.2, 0.17, 0.19, 0.38, -0.05, 0, 20), c], [new THREE.CylinderGeometry(0.155, 0.175, 0.16, 22).rotateZ(-PI / 2).translate(0.56, -0.04, 0), pink], ...[-1, 1].map((s): Part => [ell(0.02, 0.05, 0.032, 0.645, -0.03, s * 0.06, 10), "#8a4650"])]));
    this.jaw = part([[ell(0.17, 0.055, 0.13, 0.14, -0.03, 0, 16), pink]]); this.jaw.position.set(0.3, -0.17, 0); this.head.add(this.jaw);
    for (const s of [-1, 1]) { const e = eye(0.085); e.g.position.set(0.38, 0.17, s * 0.15); this.eyes.push(e); const r = part([[new THREE.ConeGeometry(0.15, 0.32, 14).scale(0.45, 1, 1).translate(0, 0.13, 0), d], [new THREE.ConeGeometry(0.09, 0.22, 12).scale(0.45, 1, 1).translate(0.03, 0.11, 0), pink]]); r.position.set(0.08, 0.3, s * 0.2); this.ears.push(r); this.head.add(e.g, r); }
    this.body.add(this.head); this.root.add(this.body);
    for (const [x, z] of [[0.4, 0.24], [0.4, -0.24], [-0.42, 0.24], [-0.42, -0.24]]) { const l = part([[rod(0.12, 0.09, 0.42, 0, -0.18, 0), c], [rod(0.092, 0.095, 0.16, 0, -0.32, 0), sock], [rod(0.098, 0.105, 0.09, 0, -0.42, 0), "#4a3a44"]]); l.position.set(x, 0.465, z); this.legs.push(l); this.root.add(l); }
    this.halo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 10, 30).rotateX(PI / 2 - 0.2), col("#ffd84a")); this.halo.position.set(0.72, 1.62, 0); this.body.add(this.halo);
    for (const s of [-1, 1]) { const w = part([[ell(0.28, 0.09, 0.1, -0.1, 0.32, 0, 16, 1.9), "#ffffff"], [ell(0.24, 0.085, 0.09, -0.22, 0.22, 0, 16, 2.2), "#f4f0ff"], [ell(0.18, 0.08, 0.08, -0.28, 0.1, 0, 16, 2.6), "#ffffff"]]); w.position.set(0.05, 1.0, s * 0.3); this.wings.push(w); this.body.add(w); }
    this.root.visible = false;
  }
  hide() { this.root.visible = false; }
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: PigO = {}) {
    const R = this.root; R.visible = s > 0.01; R.position.set(x, y, z); R.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); R.scale.setScalar(Math.max(s, 0.01));
    const d = o.dist, ph = ((d ?? 0) / 0.85) * PI * 2, sit = o.sit ?? 0; this.body.position.set(sit * 0.05, (d === undefined ? 0.008 * Math.sin(f / 9) : 0.02 * Math.cos(ph * 2)) - sit * 0.1, 0); this.body.rotation.z = 0.42 * sit;
    this.legs.forEach((l, i) => { l.rotation.z = d === undefined ? (sit && i > 1 ? 1.25 * sit : 0) : 0.45 * Math.sin(ph + (i === 0 || i === 3 ? 0 : PI)); l.position.y = 0.465 + (sit && i < 2 ? 0.05 * sit : 0) - (sit && i > 1 ? 0.3 * sit : 0); });
    this.head.rotation.set(o.tilt ?? 0, o.turn ?? 0, -(o.nod ?? 0) - 0.42 * sit, "YZX"); this.jaw.rotation.z = -0.6 * (o.jaw ?? 0); this.ears.forEach((e, i) => e.rotation.set((i ? 1 : -1) * (0.45 - 0.25 * (o.ear ?? 0)), 0, -0.55 + 0.5 * (o.ear ?? 0) + 0.05 * Math.sin(f / 7 + i)));
    look(this.eyes, f, o); this.halo.visible = !!o.halo; this.wings.forEach((w, i) => { w.visible = !!o.halo; w.rotation.x = (i ? 1 : -1) * (0.55 + 0.4 * (o.flap ?? 0)); });
    R.updateMatrixWorld(true); this.mouth.set(0.62, -0.17, 0).applyMatrix4(this.head.matrixWorld);
  }
}

// ---------------- sheep: children[1] is the head ----------------
export const sheep = (seed = 0) => { const g = new THREE.Group(), W: Part[] = [], n = 26; for (let i = 0; i < n; i++) { const a = i * 2.4, u = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - u * u); W.push([ell(0.19, 0.18, 0.19, 0.5 * u, 0.78 + 0.27 * r * Math.sin(a), 0.25 * r * Math.cos(a), 12), i % 3 ? "#fbf6ea" : "#efe7d6"]); }
  W.push([ell(0.52, 0.34, 0.32, 0, 0.78, 0, 18), "#fbf6ea"]); for (const [x, z] of [[0.32, 0.17], [0.32, -0.17], [-0.32, 0.17], [-0.32, -0.17]]) W.push([rod(0.055, 0.05, 0.5, x, 0.25, z, 10), "#4a4048"]); g.add(part(W));
  const h = new THREE.Group(); h.add(part([[ell(0.2, 0.17, 0.15, 0.1, 0, 0, 18, -0.35), "#5a4e58"], [ell(0.14, 0.12, 0.15, -0.02, 0.13, 0, 14), "#fbf6ea"], ...[-1, 1].map((s): Part => [ell(0.05, 0.04, 0.13, 0.0, 0.05, s * 0.2, 10), "#5a4e58"])])); for (const s of [-1, 1]) { const e = eye(0.055); e.g.position.set(0.17, 0.07, s * 0.1); e.p.position.set(0.03, 0, 0); h.add(e.g); } h.position.set(0.58, 1.02, 0); g.add(h); void seed; return g; };

// ---------------- vulture ----------------
export type VulO = Look & { fly?: number; nod?: number; turn?: number; tilt?: number; jaw?: number; rx?: number; rz?: number; gulp?: number; ruffle?: number };
export class Vulture {
  root = new THREE.Group(); beak = new THREE.Vector3(); private head = new THREE.Group(); private neck: THREE.Mesh; private jaw: THREE.Mesh; private eyes: Eye[] = []; private wings: THREE.Mesh[] = []; private fold: THREE.Mesh; private legs: THREE.Mesh; private seed: number;
  constructor(seed = 0) {
    this.seed = seed; const B = "#5d4a4c", D = "#473840", L = "#7a6460", R = "#e07a6a";
    this.root.add(part([[ell(0.52, 0.33, 0.32, 0, 0.82, 0, 24, 0.45), B], [ell(0.3, 0.3, 0.28, 0.22, 0.98, 0, 20), B], ...[-0.14, 0, 0.14].map((z): Part => [ell(0.34, 0.035, 0.09, -0.62, 0.56, z, 12, 0.5), D]), ...Array.from({ length: 11 }, (_, i): Part => { const a = (i / 11) * PI * 2; return [ell(0.1, 0.09, 0.1, 0.38 + 0.03 * Math.sin(a), 1.17 + 0.09 * Math.sin(a), 0.2 * Math.cos(a), 10), "#efe3d2"]; })]));
    this.neck = part([[rod(0.075, 0.11, 0.4, 0, 0.18, 0), R]]); this.neck.position.set(0.4, 1.16, 0); this.root.add(this.neck);
    this.head.add(part([[ell(0.19, 0.17, 0.16, 0.02, 0.02, 0, 20), R], [ell(0.17, 0.07, 0.07, 0.22, 0.0, 0, 16), "#f3dcae"], [new THREE.ConeGeometry(0.055, 0.15, 10).rotateZ(PI + 0.25).translate(0.36, -0.05, 0), "#e8c98c"]])); this.jaw = part([[ell(0.13, 0.03, 0.055, 0.1, 0, 0, 12), "#d9b878"]]); this.jaw.position.set(0.1, -0.065, 0); this.head.add(this.jaw);
    for (const s of [-1, 1]) { const e = eye(0.075); e.g.position.set(0.11, 0.09, s * 0.1); this.eyes.push(e); this.head.add(e.g); } this.root.add(this.head);
    for (const s of [-1, 1]) { const P: Part[] = [[ell(0.34, 0.05, 0.6, 0, 0, s * 0.5, 18), B], [ell(0.28, 0.045, 0.55, -0.06, 0, s * 1.15, 18), L]]; for (let i = 0; i < 5; i++) P.push([ell(0.055, 0.02, 0.34, 0, 0, 0.3, 10).rotateY((s > 0 ? 0 : PI) + s * (-0.35 + i * 0.2)).translate(0.14 - i * 0.1, 0, s * 1.55), D]); const w = part(P); w.position.set(0.08, 1.0, s * 0.2); this.wings.push(w); this.root.add(w); }
    this.fold = part([-1, 1].map((s): Part => [ell(0.5, 0.25, 0.08, -0.1, 0.84, s * 0.3, 18, 0.5), L])); this.legs = part([-1, 1].flatMap((s): Part[] => [[rod(0.035, 0.035, 0.5, 0.05, 0.28, s * 0.13, 8), "#e8c98c"], [ell(0.14, 0.03, 0.07, 0.11, 0.03, s * 0.13, 10), "#e8c98c"]])); this.root.add(this.fold, this.legs); this.root.visible = false;
  }
  hide() { this.root.visible = false; }
  /** fly = wing beat phase in cycles (leave out when perched) */
  pose(f: number, x: number, y: number, z: number, yaw: number, s: number, o: VulO = {}) {
    const R = this.root, fl = o.fly !== undefined; R.visible = s > 0.01; R.position.set(x, y, z); R.rotation.set(o.rx ?? 0, yaw, o.rz ?? 0, "YXZ"); R.scale.setScalar(Math.max(s, 0.01));
    const g = o.gulp ?? 0, br = 0.01 * Math.sin(f / 9 + this.seed); this.neck.rotation.z = -0.55 - 0.3 * g; this.neck.scale.set(1 + 0.35 * Math.max(0, g), 1 + 0.25 * g, 1 + 0.35 * Math.max(0, g)); const L = 0.38 * (1 + 0.25 * g), a = 0.55 + 0.3 * g; this.head.position.set(0.4 + L * Math.sin(a), 1.18 + L * Math.cos(a) + br, 0); this.head.rotation.set(o.tilt ?? 0, o.turn ?? 0, -(o.nod ?? 0), "YZX"); this.jaw.rotation.z = -0.75 * (o.jaw ?? 0);
    look(this.eyes, f, o, this.seed); this.fold.visible = this.legs.visible = !fl && !o.ruffle; if (o.ruffle) this.legs.visible = true; const q = fl ? 0.55 * Math.sin((o.fly ?? 0) * PI * 2) + 0.12 : 0.9 + 0.25 * Math.sin(f * 1.1); this.wings.forEach((w, i) => { w.visible = fl || !!o.ruffle; w.rotation.x = (i ? -1 : 1) * q; });
    R.updateMatrixWorld(true); this.beak.set(0.3, -0.06, 0).applyMatrix4(this.head.matrixWorld);
  }
}

// ---------------- meat ----------------
/** a scrap of meat about 1 across, lying flat */
export const meatGeo = (i = 0, n = 18) => { const ring = (r: number, h: number, y: number) => { const g = new THREE.CylinderGeometry(r, r * 0.95, h, n), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getZ(k), p.getX(k)), q = 1 + 0.13 * Math.sin(a * 2 + i) + 0.08 * Math.sin(a * 3 + i * 2.1); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q * 0.82); p.setY(k, p.getY(k) + y); } g.computeVertexNormals(); return g; }; return bake([[ring(0.5, 0.15, 0.015), "#f4d3c0"], [ring(0.43, 0.24, 0.005), "#cf4a4e"], [ell(0.18, 0.02, 0.05, 0.05, 0.13, 0.08, 10).rotateY(0.5 + i), "#f0a79c"], [ell(0.13, 0.02, 0.04, -0.12, 0.13, -0.1, 10).rotateY(1.4 + i), "#f0a79c"]]); };
export const meat = (i = 0) => { const m = new THREE.Mesh(meatGeo(i, 48), paintMat()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };
/** many scraps drawn at once */
export class MeatRain {
  mesh: THREE.InstancedMesh; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private n = 0;
  constructor(cap = 700) { this.mesh = new THREE.InstancedMesh(meatGeo(1), paintMat(), cap); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; }
  begin() { this.n = 0; }
  add(x: number, y: number, z: number, s: number, rx = 0, ry = 0, rz = 0) { if (this.n < this.mesh.instanceMatrix.count) this.mesh.setMatrixAt(this.n++, this.M.compose(new THREE.Vector3(x, y, z), this.Q.setFromEuler(this.E.set(rx, ry, rz)), new THREE.Vector3(s, s, s))); }
  end() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = true; }
  /** scrap i falls onto (x, z) at frame land, bounces, stays */
  fall(f: number, land: number, x: number, z: number, s: number, i: number, v = 9, ground = 0) { const u = f - land, y = u < 0 ? (-u / 30) * v : 0.25 * s * Math.exp(-u / 4) * Math.abs(Math.sin(u * 0.5)); if (y > 26) return; this.add(x, ground + 0.12 * s + y, z, s, u < 0 ? u * 0.13 + i : 0.06 * Math.sin(i), i * 1.7, u < 0 ? u * 0.09 : 0.06 * Math.cos(i)); }
}

// ---------------- single-engine plane, about 9 long, children[1] is the propeller ----------------
export const plane = () => { const g = new THREE.Group(), c = "#b9c4ae", d = "#8f9c88", r = "#d8403a"; g.add(group((b) => { const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);
  b.add(new THREE.SphereGeometry(1, 26, 16).scale(4.2, 0.72, 0.66), col(c), T(-0.6, 0, 0)); b.add(new THREE.CylinderGeometry(0.74, 0.7, 1.3, 24).rotateZ(-PI / 2), col("#4a4652"), T(2.9, 0, 0)); b.add(new THREE.SphereGeometry(1, 20, 12).scale(1.2, 0.55, 0.42), col("#a9dcec"), T(0.2, 0.62, 0)); for (const x of [-0.3, 0.4]) b.add(new THREE.TorusGeometry(0.45, 0.04, 6, 16, PI).rotateY(PI / 2), col(d), T(x, 0.65, 0));
  b.add(new THREE.SphereGeometry(1, 26, 10).scale(0.95, 0.1, 5.2), col(c), T(0.7, -0.2, 0)); b.add(new THREE.SphereGeometry(1, 18, 8).scale(0.55, 0.07, 1.7), col(c), T(-4.2, 0.12, 0)); b.add(new THREE.SphereGeometry(1, 18, 10).scale(0.62, 1.05, 0.08), col(c), T(-4.3, 0.8, 0)); for (const s of [-1, 1]) for (const y of [-0.31, -0.09]) b.add(new THREE.CylinderGeometry(0.55, 0.55, 0.03, 26), col(r), T(0.7, y, s * 3.4)); b.add(new THREE.CylinderGeometry(0.36, 0.36, 1.18, 22).rotateX(PI / 2), col(r), T(-2.0, 0.05, 0)); }));
  const p = group((b) => { for (let i = 0; i < 3; i++) b.add(new THREE.BoxGeometry(0.06, 1.5, 0.2).translate(0, 0.75, 0).rotateX((i * PI * 2) / 3), col("#5a4a44")); b.add(new THREE.SphereGeometry(0.26, 14, 10), col(r)); }); p.position.set(3.62, 0, 0); g.add(p); return g; };
export const scatter = (n: number, seed: number) => Array.from({ length: n }, (_, i) => [hh(i, seed), hh(i, seed + 1), hh(i, seed + 2)] as const);
