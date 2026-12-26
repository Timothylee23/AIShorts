// Boxes-and-beams models for the lake short: drilling rig, barges, boats, lift, truck, bathtubs, painted strata.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Batch, V, boxGeo, lam, quad } from "../bridge/build";
import { ctex, planksHD } from "../bridge/paint";
import { INK } from "../bridge/toon";
import { DECK } from "./story";

export const col = (c: string, side: THREE.Side = THREE.FrontSide) => lam("lk" + c + side, () => ({ color: c, side }));
export const glow = (c: string, k: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false });
export const beam = (a: THREE.Vector3, b: THREE.Vector3, th: number) => new THREE.BoxGeometry(th, a.distanceTo(b), th)
  .applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()), V(1, 1, 1)));
const box = (b: Batch, c: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0) => b.add(boxGeo(V(x0, y0, z0), V(x1, y1, z1), tile, true), c);
const cyl = (b: Batch, c: THREE.Material, r: number, x: number, y0: number, y1: number, z: number, r1 = r) => b.add(new THREE.CylinderGeometry(r1, r, y1 - y0, 20), c, new THREE.Matrix4().makeTranslation(x, (y0 + y1) / 2, z));
export const group = (fn: (b: Batch) => void, cast = true) => { const g = new THREE.Group(), b = new Batch(); fn(b); b.build(g, cast); return g; };
const wood = () => lam("lkplanks", () => ({ map: planksHD() }));

export const rig = () => group((b) => {
  const red = col("#c8452f"), white = col("#efe6d4"), steel = col("#6f7a86"), yel = col("#e9b430"), dark = col("#3d4450");
  for (const x of [-5.6, 5.6]) for (const z of [-4.4, 4.4]) cyl(b, yel, 0.55, x, -4, DECK - 0.5, z);
  for (const z of [-4.4, 4.4]) { b.add(beam(V(-5.6, -0.5, z), V(5.6, DECK - 0.7, z), 0.24), steel); b.add(beam(V(5.6, -0.5, z), V(-5.6, DECK - 0.7, z), 0.24), steel); }
  box(b, red, -7.2, DECK - 0.75, -6, 7.2, DECK - 0.06, 6);
  box(b, wood(), -7.2, DECK - 0.06, -6, 7.2, DECK, 6, 2.5);
  // derrick: four leaning legs, rings and X bracing, crown block
  const at = (s: number, u: number, k: number) => V(s * (2.5 - 1.75 * u), DECK + 19 * u, k * (2.5 - 1.75 * u) - 0.6);
  for (const s of [-1, 1]) for (const k of [-1, 1]) b.add(beam(at(s, 0, k), at(s, 1, k), 0.3), red);
  for (let i = 0; i < 6; i++) {
    const u0 = i / 6, u1 = (i + 1) / 6, m = i % 2 ? white : red;
    for (const k of [-1, 1]) { b.add(beam(at(-1, u1, k), at(1, u1, k), 0.2), m); b.add(beam(at(-1, u0, k), at(1, u1, k), 0.13), m); b.add(beam(at(1, u0, k), at(-1, u1, k), 0.13), m); }
    for (const s of [-1, 1]) { b.add(beam(at(s, u1, -1), at(s, u1, 1), 0.2), m); b.add(beam(at(s, u0, -1), at(s, u1, 1), 0.13), m); }
  }
  box(b, yel, -1.1, DECK + 19, -1.7, 1.1, DECK + 19.9, 0.5);
  cyl(b, steel, 0.17, 0, -6, DECK + 15, -0.6); box(b, yel, -0.5, DECK + 9, -1.1, 0.5, DECK + 10.4, -0.1); cyl(b, dark, 0.8, 0, DECK, DECK + 0.5, -0.6);
  // hut, drums, rail
  box(b, white, -6.8, DECK, -5.4, -3.5, DECK + 2.7, -1.6); box(b, red, -7.05, DECK + 2.7, -5.65, -3.25, DECK + 3.0, -1.35);
  box(b, col("#4d86b8"), -6.2, DECK + 1.2, -1.62, -4.2, DECK + 2.1, -1.55);
  for (const [x, z, c] of [[5.4, -3.6, "#3f8fd0"], [6.3, -3.2, "#e9b430"], [5.7, -2.6, "#3f8fd0"]] as const) cyl(b, col(c), 0.42, x, DECK, DECK + 1.15, z);
  for (const z of [-5.85, 5.85]) { for (let x = -7; x <= 7; x += 2) if (z < 0 || Math.abs(x) >= 3) box(b, yel, x - 0.05, DECK, z - 0.05, x + 0.05, DECK + 1.0, z + 0.05); if (z < 0) box(b, yel, -7, DECK + 0.94, z - 0.05, 7, DECK + 1.04, z + 0.05); else for (const [x0, x1] of [[-7, -3], [3, 7]]) box(b, yel, x0, DECK + 0.94, z - 0.05, x1, DECK + 1.04, z + 0.05); }
});

/** prism with a trapezoid side view: x from bx0..bx1 at the bottom (y0) to tx0..tx1 at the top (y1), z +- W / 2 */
const prism = (bx0: number, bx1: number, y0: number, tx0: number, tx1: number, y1: number, W: number) => {
  const z = W / 2, a = V(bx0, y0, z), b = V(bx1, y0, z), c = V(tx1, y1, z), d = V(tx0, y1, z), k = (v: THREE.Vector3) => V(v.x, v.y, -z);
  return mergeGeometries([quad(a, b, c, d), quad(k(b), k(a), k(d), k(c)), quad(b, k(b), k(c), c), quad(k(a), a, d, k(d)), quad(d, c, k(c), k(d)), quad(k(a), k(b), b, a)], false);
};
const hull = (L: number, W: number, H: number) => prism(-L / 2 + 0.9, L / 2 - 0.9, 0, -L / 2, L / 2, H, W);
const HULLS = ["#b8432f", "#e0762b", "#7a4a8c", "#c9a227"];
export const barge = (i: number) => group((b) => {
  b.add(hull(9, 3.6, 1.5), col(HULLS[i % 4]), new THREE.Matrix4().makeTranslation(0, -0.6, 0));
  box(b, col("#efe6d4"), -4.45, 0.9, -1.85, 4.45, 1.06, 1.85);
  if (i % 3 === 0) for (const x of [-2.6, 0, 2.6]) box(b, col(["#e9b430", "#c8452f", "#4d86b8"][Math.round(x / 2.6) + 1]), x - 1.1, 1.06, -1.1, x + 1.1, 2.3, 1.1);
  else if (i % 3 === 1) for (const x of [-2.6, 0, 2.6]) b.add(new THREE.ConeGeometry(1.45, 1.4, 14), col("#f1ead9"), new THREE.Matrix4().makeTranslation(x, 1.72, 0));
  else for (const z of [-0.8, 0, 0.8]) b.add(new THREE.CylinderGeometry(0.38, 0.38, 6.8, 14).rotateZ(Math.PI / 2), col("#7a848f"), new THREE.Matrix4().makeTranslation(0, 1.42, z));
});

/** open boat, bow toward +z */
export const skiff = (c: string) => group((b) => {
  const s = new THREE.Shape(); s.moveTo(-1.5, -1.3); s.lineTo(1.5, -1.3); s.quadraticCurveTo(1.6, 0.9, 0, 2.3); s.quadraticCurveTo(-1.6, 0.9, -1.5, -1.3);
  const inner = new THREE.Path(); inner.moveTo(-1.32, -1.12); inner.lineTo(1.32, -1.12); inner.quadraticCurveTo(1.4, 0.8, 0, 2.02); inner.quadraticCurveTo(-1.4, 0.8, -1.32, -1.12); s.holes.push(inner);
  b.add(new THREE.ExtrudeGeometry(s, { depth: 0.85, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, 0.62, 0), col(c));
  box(b, wood(), -1.35, 0.05, -1.15, 1.35, 0.14, 1.0, 2); box(b, col("#3d4450"), -0.25, 0, -1.85, 0.25, 0.95, -1.3);
});
export const shrimper = () => group((b) => {
  b.add(hull(7.5, 2.8, 1.5).rotateY(Math.PI / 2), col("#f4efe2"), new THREE.Matrix4().makeTranslation(0, -0.5, 0));
  box(b, col("#c8452f"), -1.45, 0.86, -3.75, 1.45, 1.02, 3.75); box(b, col("#4d86b8"), -1.0, 1.0, -2.6, 1.0, 2.9, 0.0); box(b, col("#c8452f"), -1.2, 2.9, -2.8, 1.2, 3.1, 0.3);
  box(b, col("#22303f"), -0.75, 1.9, -0.02, 0.75, 2.6, 0.04);
  b.add(beam(V(0, 1, 0.9), V(0, 6.2, 0.9), 0.16), col("#8a5a3c")); for (const s of [-1, 1]) b.add(beam(V(0, 2.2, 0.9), V(s * 3, 5.2, 0.9), 0.12), col("#8a5a3c"));
});

/** a slab of shoreline: grass on top, dirt below, sized r */
export const landChunk = (r: number) => group((b) => {
  b.add(new THREE.CylinderGeometry(r, r * 0.8, 3.2, 11).translate(0, -1.62, 0), col("#8a6243")); b.add(new THREE.CylinderGeometry(r * 1.02, r, 0.5, 11).translate(0, -0.15, 0), col("#6aab4f"));
});

export const saltTex = () => ctex("salt", 1024, 1024, (g, r) => {
  g.fillStyle = "#c9bfd2"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) {
    const x = r() * 1024, y = r() * 1024, w = 40 + r() * 130, h = 30 + r() * 70;
    g.fillStyle = ["#e3d9e2", "#b9aec8", "#dccbc9", "#b3b1cd"][Math.floor(r() * 4)];
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + w + ox, y + h * 0.2 + oy); g.lineTo(x + w * 0.8 + ox, y + h + oy); g.lineTo(x - w * 0.15 + ox, y + h * 0.7 + oy); g.fill(); }
  }
  g.lineWidth = 5; g.strokeStyle = "#8d80a4";
  for (let i = 0; i < 16; i++) { let x = r() * 1024, y = r() * 1024; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 150; y += 20 + r() * 50; g.lineTo(x, y); } g.stroke(); }
});
export const mudTex = () => ctex("mud", 1024, 1024, (g, r) => {
  g.fillStyle = "#a07650"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 120; i++) { g.fillStyle = ["#b08760", "#8f6744", "#a98058"][Math.floor(r() * 3)]; g.beginPath(); g.ellipse(80 + r() * 860, 60 + r() * 900, 20 + r() * 60, 10 + r() * 22, r(), 0, 7); g.fill(); }
  g.strokeStyle = "#6f4d33"; g.lineWidth = 6;
  for (let i = 0; i < 40; i++) { let x = 60 + r() * 900, y = 60 + r() * 900; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { x += (r() - 0.5) * 120; y += (r() - 0.5) * 120; g.lineTo(x, y); } g.stroke(); }
});
/** falling water, tiled vertically: scroll with map.offset.y */
export const fallTex = () => ctex("fall", 512, 1024, (g, r) => {
  g.fillStyle = "#3fa9d6"; g.fillRect(0, 0, 512, 1024); g.lineCap = "round";
  for (let i = 0; i < 90; i++) {
    const x = r() * 512, y = r() * 1024, h = 120 + r() * 380;
    g.strokeStyle = ["#8fdcf0", "#e9fbff", "#2b86bd", "#5cc3e4"][Math.floor(r() * 4)]; g.lineWidth = 6 + r() * 14;
    for (const o of [-1024, 0, 1024]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x + (r() - 0.5) * 6, y + h + o); g.stroke(); }
  }
});
/** the ground under the lake: 60 m wide x 66 m tall (y -2.8 .. -68.8), painted strata with fossils, salt from -40 */
export const strataTex = () => ctex("strata", 2048, 2253, (g, r) => {
  const S = 2048 / 60, Y = (m: number) => (-2.8 - m) * S;
  const wavy = (m: number, amp: number, seed: number) => { const p: [number, number][] = []; for (let x = -20; x <= 2068; x += 16) p.push([x, Y(m) + amp * (Math.sin(x / 150 + seed) + 0.5 * Math.sin(x / 57 + seed * 2))]); return p; };
  const layers: [number, string][] = [[0, "#8a6243"], [-7, "#b98a52"], [-14, "#9a5f43"], [-21, "#c9a06a"], [-28, "#7f6a5c"], [-35, "#a8835e"], [-40, "#b9adc8"]];
  layers.forEach(([m, c], i) => {
    const p = i ? wavy(m, 9, i * 1.9) : [[-20, -20], [2068, -20]] as [number, number][];
    g.beginPath(); p.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineTo(2068, 2300); g.lineTo(-20, 2300); g.closePath(); g.fillStyle = c; g.fill();
    if (i) { g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); }
    const y0 = Y(m) + 30, y1 = Y(layers[i + 1]?.[0] ?? -68) - 30, base = new THREE.Color(c);
    for (let k = 0; k < (i === 6 ? 150 : 46); k++) {
      const x = r() * 2048, y = y0 + r() * Math.max(10, y1 - y0), w = 14 + r() * 46;
      g.fillStyle = "#" + base.clone().offsetHSL(0, 0, (r() - 0.5) * (i === 6 ? 0.26 : 0.13)).getHexString();
      g.beginPath(); if (i === 6) { g.moveTo(x, y); g.lineTo(x + w, y + w * 0.3); g.lineTo(x + w * 0.7, y + w); g.lineTo(x - w * 0.2, y + w * 0.6); } else g.ellipse(x, y, w, w * 0.42, 0, 0, 7); g.fill();
    }
  });
  // a buried bone and an ammonite, for anyone who pauses
  const bone = (x: number, y: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a); for (const [w, c] of [[36, INK], [22, "#f3e8cf"]] as const) { g.strokeStyle = c; g.fillStyle = c; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke(); for (const s of [-1, 1]) for (const k of [-1, 1]) { g.beginPath(); g.arc(s * 78, k * 15, w * 0.72, 0, 7); g.fill(); } } g.restore(); };
  bone(1290, Y(-17.5), 0.35); bone(700, Y(-31), -0.5);
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let a = 0; a < 16; a += 0.2) g.lineTo(1330 + a * 3.6 * Math.cos(a), Y(-24.5) + a * 3.6 * Math.sin(a)); g.stroke();
});

export const truck = () => group((b) => {
  const y = col("#e9b430"), d = col("#33363f");
  for (const x of [-1.6, 1.7]) for (const z of [-1.15, 1.15]) b.add(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 18).rotateX(Math.PI / 2), d, new THREE.Matrix4().makeTranslation(x, 0.75, z));
  box(b, y, -2.9, 0.9, -1.1, 2.6, 1.4, 1.1); box(b, y, 1.1, 1.4, -1.0, 2.6, 2.9, 1.0); box(b, col("#9fd3e8"), 2.58, 2.0, -0.8, 2.64, 2.7, 0.8); box(b, col("#9fd3e8"), 1.4, 2.0, 0.98, 2.4, 2.7, 1.04);
  b.add(prism(-2.6, 0.7, 1.4, -3.3, 0.9, 2.7, 2.5), y);
  for (const [x, r] of [[-2.1, 0.8], [-1.1, 1.0], [0, 0.75]]) b.add(new THREE.IcosahedronGeometry(r, 0), col("#f6f1f2"), new THREE.Matrix4().makeTranslation(x, 2.8, 0));
});
export const lift = () => group((b) => {
  const y = col("#e9b430"), d = col("#4a5160");
  box(b, d, -2.0, 0, -1.4, 2.0, 0.16, 1.0); box(b, y, -2.05, 3.0, -1.45, 2.05, 3.2, 1.05);
  for (const x of [-1.95, 1.95]) for (const z of [-1.35, 0.95]) box(b, y, x - 0.07, 0, z - 0.07, x + 0.07, 3.1, z + 0.07);
  for (const h of [0.5, 0.95]) box(b, y, -1.95, h, 0.92, 1.95, h + 0.07, 1.0);
  for (const x of [-0.6, 0.6]) box(b, d, x - 0.05, 3.2, -0.25, x + 0.05, 14, -0.15);
});

const TUB: [number, number] = [1.75, 0.98]; // half axes of the oval tub
export const porcelain = () => group((b) => {
  const w = col("#f7f2ea"), s = new THREE.Shape(), h = new THREE.Path();
  s.absellipse(0, 0, TUB[0] + 0.14, TUB[1] + 0.14, 0, Math.PI * 2, false); h.absellipse(0, 0, TUB[0], TUB[1], 0, Math.PI * 2, true); s.holes.push(h);
  b.add(new THREE.ExtrudeGeometry(s, { depth: 1.08, bevelEnabled: false, curveSegments: 60 }).rotateX(-Math.PI / 2).translate(0, 0.12, 0), w);
  b.add(new THREE.TorusGeometry(1, 0.075, 10, 60).rotateX(Math.PI / 2).scale(TUB[0] + 0.08, 1.2, TUB[1] + 0.08), w, new THREE.Matrix4().makeTranslation(0, 1.2, 0));
  for (const x of [-1.0, 1.0]) for (const z of [-0.6, 0.6]) b.add(new THREE.SphereGeometry(0.12, 14, 10), col("#e0b13c"), new THREE.Matrix4().makeTranslation(x, 0.1, z));
});
export const sugarTub = () => group((b) => {
  const sugar = lam("lksugar", () => ({ map: ctex("sugar", 256, 256, (g, r) => { g.fillStyle = "#e9e3e6"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 520; i++) { g.fillStyle = ["#ffffff", "#c3bad2", "#d9d0de", "#f6eee6"][Math.floor(r() * 4)]; const s = 5 + r() * 9; g.fillRect(r() * 256, r() * 256, s, s); } }) })), hh = (i: number) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); }, S = 0.235;
  // equal steps along the ellipse perimeter, bricks offset row by row
  const A = TUB[0] + 0.1, B = TUB[1] + 0.1, cum = [0];
  for (let i = 1; i <= 720; i++) { const p = ((i - 1) / 360) * Math.PI, r = (i / 360) * Math.PI; cum.push(cum[i - 1] + Math.hypot(A * (Math.cos(r) - Math.cos(p)), B * (Math.sin(r) - Math.sin(p)))); }
  const N = Math.floor(cum[720] / S);
  for (let y = 0; y < 5; y++) for (let k = 0; k < N; k++) {
    const want = (k / N) * cum[720], t = (cum.findIndex((c) => c >= want) / 360) * Math.PI, x = A * Math.cos(t), z = B * Math.sin(t), n = y * N + k;
    const a = Math.atan2(B * Math.cos(t), -A * Math.sin(t)) + Math.PI / 2; // tangent direction
    const g = new THREE.BoxGeometry(S * 0.93, S * 0.95, S * 0.95);
    if (y === 4 && hh(n + 900) < 0.22) continue; // a few cubes already missing from the rim
    b.add(g, sugar, new THREE.Matrix4().compose(V(x, 0.12 + (y + 0.5) * S, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -a + (hh(n) - 0.5) * 0.3), V(1, 1, 1)));
  }
  for (const [x, y, z, a] of [[-1.5, 0.19, 1.75, 0.5], [-1.15, 0.19, 1.95, 1.2], [1.3, 0.12, 1.8, 0.2], [-1.35, 0.42, 1.85, 0.9], [0.5, 0.19, 1.7, 0.7]]) b.add(new THREE.BoxGeometry(S, S, S), sugar, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), a), V(1, 1, 1)));
});
export const duck = () => group((b) => {
  const y = col("#ffd02e"), M = (x: number, yy: number, z: number) => new THREE.Matrix4().makeTranslation(x, yy, z);
  b.add(new THREE.SphereGeometry(0.2, 24, 16).scale(1.25, 0.85, 1), y, M(0, 0.1, 0)); b.add(new THREE.SphereGeometry(0.135, 24, 16), y, M(0.13, 0.33, 0));
  b.add(new THREE.ConeGeometry(0.09, 0.16, 12).rotateZ(0.9), y, M(-0.25, 0.2, 0)); b.add(new THREE.SphereGeometry(0.07, 14, 10).scale(1.3, 0.45, 1), col("#f07a22"), M(0.28, 0.31, 0));
  for (const z of [-0.095, 0.095]) b.add(new THREE.SphereGeometry(0.024, 10, 8), col("#241726"), M(0.21, 0.37, z));
});
