// Models and drawn cards for the Sweden short: 1960s cars, lorry, bus, tow truck, signs, clock, red cottage, ballot box, moose...
import * as THREE from "three";
import { Batch, V, boxGeo, lam } from "../bridge/build";
import { ctex, planksHD } from "../bridge/paint";
import { INK, Pen } from "../bridge/toon";
import type { P2 } from "../common/cast";
import { beam, col, glow, group } from "../lake/props";
export { beam, col, group };

export const M = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);
export const box = (b: Batch, c: string | THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0) => b.add(boxGeo(V(x0, y0, z0), V(x1, y1, z1), tile, true), typeof c === "string" ? col(c) : c);
export const cyl = (b: Batch, c: string, r: number, x: number, y0: number, y1: number, z: number, r1 = r) => b.add(new THREE.CylinderGeometry(r1, r, y1 - y0, 18), col(c), M(x, (y0 + y1) / 2, z));
export const wood = () => lam("lkplanks", () => ({ map: planksHD() }));
const CHROME = "#dfe3ea", DARK = "#33313c", TYRE = "#3a3743", SEAT = "#a8654a";

/** smooth closed side profile, extruded across the car (centred on z = 0) */
const slab = (pts: P2[], width: number, bevel = 0.09) => {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).map((p) => new THREE.Vector2(...p))); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: width - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10 }).translate(0, 0, -width / 2 + bevel);
};
const wheels = (b: Batch, xs: number[], z: number, r = 0.38) => { for (const x of xs) for (const s of [-1, 1]) { b.add(new THREE.CylinderGeometry(r, r, 0.24, 22).rotateX(Math.PI / 2), col(TYRE), M(x, r, s * z)); b.add(new THREE.CylinderGeometry(r * 0.56, r * 0.56, 0.05, 18).rotateX(Math.PI / 2), col(CHROME), M(x, r, s * (z + 0.13))); } };
const lamps = (b: Batch, x: number, y: number, z: number, r = 0.15) => { for (const s of [-1, 1]) { b.add(new THREE.CylinderGeometry(r + 0.035, r + 0.035, 0.1, 18).rotateZ(Math.PI / 2), col(CHROME), M(x, y, s * z)); b.add(new THREE.SphereGeometry(r, 16, 10).scale(0.5, 1, 1), col("#fff3cf"), M(x + 0.05, y, s * z)); } };
const steering = (b: Batch, x: number, y: number, z: number) => { b.add(beam(V(x + 0.32, y - 0.2, z), V(x, y, z), 0.05), col(DARK)); b.add(new THREE.TorusGeometry(0.2, 0.03, 8, 22).rotateY(Math.PI / 2).rotateZ(0.5), col(DARK), M(x, y, z)); };
/** where the driver sits: left-hand drive, feet hidden inside the body */
export const DRIVER = { x: -0.18, y: 0.5, z: -0.36 };

/** closed car, nose toward +x. kind 0 = big saloon, 1 = round little one, 2 = estate; kind 3 = open convertible */
export const auto = (paint: string, kind: number) => group((b) => {
  const pc = col(paint), top = kind === 1 ? paint : kind === 3 ? paint : "#f5efe0";
  const low: P2[] = kind === 1 ? [[-1.9, 0.4], [-1.95, 0.7], [-1.55, 1.05], [-1.0, 1.12], [0.6, 1.1], [1.2, 1.02], [1.8, 0.78], [1.9, 0.45], [1.7, 0.3], [0, 0.27], [-1.7, 0.3]]
    : [[-2.12, 0.42], [-2.16, 0.8], [-1.98, 1.02], [-1.2, 1.09], [0.75, 1.09], [1.85, 1.0], [2.12, 0.84], [2.14, 0.45], [1.9, 0.3], [0, 0.27], [-1.9, 0.3]];
  b.add(slab(low, 1.66), pc);
  const nose = kind === 1 ? 1.93 : 2.18, tail = kind === 1 ? -1.98 : -2.2;
  wheels(b, kind === 1 ? [-1.15, 1.2] : [-1.3, 1.35], 0.74); lamps(b, nose - (kind === 1 ? 0.1 : 0.03), kind === 1 ? 0.72 : 0.78, 0.55);
  for (const x of kind === 1 ? [-1.15, 1.2] : [-1.3, 1.35]) for (const s of [-1, 1]) b.add(new THREE.TorusGeometry(0.45, 0.06, 6, 18, Math.PI).scale(1, 1, 1.6), pc, M(x, 0.4, s * 0.83));
  box(b, CHROME, nose - 0.02, 0.36, -0.78, nose + 0.12, 0.48, 0.78); box(b, CHROME, tail - 0.1, 0.36, -0.78, tail + 0.04, 0.48, 0.78);
  if (kind !== 1) { box(b, CHROME, nose - 0.02, 0.6, -0.34, nose + 0.05, 0.86, 0.34); for (const s of [-1, 1]) box(b, "#f5efe0", -1.95, 0.76, s * 0.845 - 0.012, 1.95, 0.83, s * 0.845 + 0.012); }
  for (const s of [-1, 1]) { box(b, "#d8403a", tail - 0.04, 0.68, s * 0.6 - 0.11, tail + 0.06, 0.84, s * 0.6 + 0.11); box(b, CHROME, -0.42, 0.93, s * 0.86 - 0.02, -0.2, 0.97, s * 0.86 + 0.02); }
  for (const z of [-0.36, 0.36]) box(b, SEAT, -0.62, 1.0, z - 0.3, -0.5, 1.42, z + 0.3);
  if (kind !== 3) box(b, SEAT, -1.4, 1.0, -0.66, -1.3, 1.36, 0.66); else { box(b, SEAT, -1.45, 1.0, -0.7, -1.05, 1.2, 0.7); }
  steering(b, 0.26, kind === 3 ? 1.14 : 1.2, -0.36);
  // glasshouse: open windows, so the driver can be seen
  const fx = kind === 1 ? 0.78 : 0.86, rx = kind === 2 ? -1.95 : kind === 1 ? -1.5 : -1.55, rt = kind === 2 ? -1.8 : -1.12, ft = 0.42, ry = 1.98;
  for (const s of [-1, 1]) { const z = s * 0.71; b.add(beam(V(fx, 1.05, z), V(ft, kind === 3 ? 1.62 : ry, z * 0.95), 0.07), kind === 3 ? col(CHROME) : pc); if (kind !== 3) { b.add(beam(V(rx, 1.05, z), V(rt, ry, z * 0.95), 0.13), pc); b.add(beam(V(-0.55, 1.05, z), V(-0.5, ry, z * 0.95), 0.06), pc); if (kind === 2) b.add(beam(V(-1.25, 1.05, z), V(-1.2, ry, z * 0.95), 0.06), pc); } }
  if (kind === 3) { b.add(beam(V(ft, 1.62, -0.7), V(ft, 1.62, 0.7), 0.07), col(CHROME)); b.add(new THREE.CapsuleGeometry(0.13, 1.25, 6, 12).rotateX(Math.PI / 2), col("#3a4a72"), M(-1.55, 1.14, 0)); }
  else b.add(slab([[rt - 0.12, ry - 0.02], [rt, ry + 0.1], [(rt + ft) / 2, ry + 0.17], [ft, ry + 0.1], [ft + 0.12, ry - 0.02], [(rt + ft) / 2, ry]], 1.56, 0.06), col(top));
});
export const lorryModel = () => group((b) => {
  wheels(b, [-2.6, -1.6, 2.2], 0.95, 0.52); box(b, DARK, -3.4, 0.6, -0.8, 3.1, 0.82, 0.8);
  box(b, "#c8452f", -3.5, 0.82, -1.25, 1.15, 3.75, 1.25); for (const z of [-1.27, 1.25]) { box(b, "#f5efe0", -3.5, 2.05, z, 1.15, 2.4, z + 0.02); }
  for (const z of [-1.28, 1.2]) for (const x of [-3.52, 1.1]) box(b, "#8f2f24", x, 0.82, z, x + 0.08, 3.8, z + 0.08); box(b, "#8f2f24", -3.55, 3.72, -1.3, 1.2, 3.82, 1.3);
  for (const s of [-1, 1]) { box(b, "#e6b53c", -3.58, 0.98, s * 0.62 - 0.55, -3.5, 3.6, s * 0.62 + 0.55); box(b, DARK, -3.64, 1.9, s * 0.16 - 0.05, -3.57, 2.5, s * 0.16 + 0.05); box(b, "#d8403a", -3.6, 0.62, s * 0.95 - 0.14, -3.45, 0.82, s * 0.95 + 0.14); }
  b.add(slab([[1.3, 0.6], [1.28, 2.6], [1.5, 2.78], [2.4, 2.75], [2.75, 1.7], [3.2, 1.55], [3.25, 0.6]], 2.2), col("#e9b430")); lamps(b, 3.3, 1.05, 0.75, 0.17);
});
export const busModel = () => group((b) => {
  const c = col("#3f7fc4"); b.add(slab([[-4.1, 0.45], [-4.15, 1.2], [4.05, 1.2], [4.15, 0.9], [4.1, 0.45], [0, 0.4]], 2.2), c); wheels(b, [-2.6, 2.7], 1.0, 0.48); lamps(b, 4.2, 0.85, 0.75, 0.16);
  box(b, "#f0c33c", -4.0, 0.98, -1.12, 4.0, 1.1, 1.12); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) box(b, "#3f7fc4", -4.05 + i * 1.33, 1.2, s * 1.02 - 0.05, -3.95 + i * 1.33, 2.35, s * 1.02 + 0.05);
  b.add(slab([[-4.15, 2.3], [-4.05, 2.62], [0, 2.75], [3.95, 2.62], [4.1, 2.3], [0, 2.32]], 2.2), col("#f5efe0")); for (let i = 0; i < 5; i++) box(b, SEAT, -3.6 + i * 1.33, 1.1, -0.8, -3.48 + i * 1.33, 1.7, 0.8);
});
export const towModel = () => group((b) => {
  wheels(b, [-1.7, 1.5], 0.85, 0.48); box(b, "#e9b430", -2.6, 0.62, -0.95, 0.4, 0.95, 0.95); b.add(slab([[0.3, 0.5], [0.25, 2.0], [0.5, 2.2], [1.15, 2.15], [1.45, 1.35], [2.3, 1.2], [2.35, 0.5]], 1.9), col("#e9b430")); lamps(b, 2.4, 0.9, 0.65);
  for (const s of [-1, 1]) { box(b, "#9fd3e8", 0.5, 1.4, s * 0.955 - 0.012, 1.12, 1.98, s * 0.955 + 0.012); b.add(beam(V(-0.3, 0.95, s * 0.6), V(-2.4, 2.7, 0.06 * s), 0.13), col("#c8452f")); b.add(beam(V(-1.6, 0.95, s * 0.6), V(-1.55, 2.0, s * 0.27), 0.1), col("#c8452f")); }
  b.add(beam(V(-2.42, 2.65, 0), V(-2.42, 1.5, 0), 0.04), col(DARK)); b.add(new THREE.TorusGeometry(0.14, 0.045, 8, 16, Math.PI * 1.4), col(CHROME), M(-2.42, 1.34, 0)); b.add(new THREE.CylinderGeometry(0.13, 0.15, 0.2, 14), col("#ff8a3a"), M(0.8, 2.32, 0));
});

// ---------------- signs ----------------
const pen = (key: string, w: number, h: number, fn: (p: Pen) => void) => ctex(key, w, h, (g) => fn(new Pen(g)));
/** our own version of the switch-over badge: a white H whose crossbar is an arrow changing sides */
export const badge = (p: Pen, cx: number, cy: number, r: number, ring = true) => {
  if (ring) p.ell(cx, cy, r, r, "#2f62b8", r * 0.09); const k = r / 100, L = (x: number, y: number): P2 => [cx + x * k, cy + y * k];
  for (const s of [-1, 1]) p.poly([L(s * 38 - 13, -58), L(s * 38 + 13, -58), L(s * 38 + 13, 58), L(s * 38 - 13, 58)], "#ffffff", 0);
  p.poly([L(-60, 26), L(-22, 26), L(8, -8), L(30, -8), L(30, -30), L(74, 4), L(30, 38), L(30, 16), L(18, 16), L(-12, 50), L(-60, 50)], "#ffd23c", 5 * k);
};
export const arrow = (p: Pen, cx: number, cy: number, r: number) => { p.ell(cx, cy, r, r, "#2f62b8", r * 0.09); const k = r / 100, L = (x: number, y: number): P2 => [cx + x * k, cy + y * k]; p.poly([L(-62, -17), L(8, -17), L(8, -48), L(66, 0), L(8, 48), L(8, 17), L(-62, 17)], "#ffffff", 0); };
/** round road sign on a post; face: "arrow" | "badge" | "wrap" (still under its cloth) */
export const sign = (b: Batch, x: number, z: number, h: number, face: "arrow" | "badge" | "wrap" | "tri", r = 0.42) => {
  cyl(b, "#8f95a3", 0.045, x, 0, h, z);
  if (face === "wrap") { b.add(new THREE.SphereGeometry(r * 1.12, 16, 12).scale(1, 1.05, 0.42), col("#d9c49a"), M(x, h, z + 0.05)); for (const y of [-0.13, 0.13]) b.add(new THREE.TorusGeometry(r * 1.08, 0.022, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.46), col("#8a5a3c"), M(x, h + y, z + 0.05)); return; }
  if (face === "tri") { const s = new THREE.Shape(); for (const [i, a] of [-90, 30, 150].entries()) { const u = (a * Math.PI) / 180, q: P2 = [r * 1.2 * Math.cos(u), r * 1.2 * Math.sin(u)]; if (i) s.lineTo(...q); else s.moveTo(...q); } b.add(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), col("#d8403a"), M(x, h, z + 0.03)); b.add(new THREE.ShapeGeometry(s).scale(0.66, 0.66, 1), col("#ffd23c"), M(x, h, z + 0.09)); return; }
  b.add(new THREE.CylinderGeometry(r, r, 0.05, 28).rotateX(Math.PI / 2), col("#e8e6e0"), M(x, h, z + 0.05));
  b.add(new THREE.CircleGeometry(r, 32), lam("sw" + face, () => ({ map: pen("sw" + face, 256, 256, (p) => { p.g.fillStyle = "#2f62b8"; p.g.fillRect(0, 0, 256, 256); if (face === "arrow") arrow(p, 128, 128, 122); else badge(p, 128, 128, 122); }) })), M(x, h, z + 0.082));
};
/** street clock on a post; children 1 and 2 are the minute and hour hand */
export const clock = () => {
  const g = new THREE.Group(); g.add(group((b) => {
    cyl(b, "#3a4a5c", 0.1, 0, 0, 2.7, 0); cyl(b, "#3a4a5c", 0.24, 0, 0, 0.3, 0, 0.16); b.add(new THREE.CylinderGeometry(0.98, 0.98, 0.3, 40).rotateX(Math.PI / 2), col("#e6b53c"), M(0, 3.6, 0)); b.add(new THREE.SphereGeometry(0.12, 14, 10), col("#e6b53c"), M(0, 4.68, 0));
    b.add(new THREE.CircleGeometry(0.86, 40), lam("swclock", () => ({ map: pen("swclock", 512, 512, (p) => { p.g.fillStyle = "#fffaf0"; p.g.fillRect(0, 0, 512, 512); for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30, r0 = i % 5 ? 216 : 178; p.stroke([[256 + r0 * Math.cos(a), 256 + r0 * Math.sin(a)], [256 + 232 * Math.cos(a), 256 + 232 * Math.sin(a)]], i % 5 ? 5 : i % 15 ? 13 : 20); } }) })), M(0, 3.6, 0.16));
  }));
  const hand = (len: number, w: number, z: number, c: string) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.03).translate(0, len / 2 - 0.1, 0), col(c)); m.position.set(0, 3.6, z); g.add(m); };
  hand(0.78, 0.07, 0.2, INK); hand(0.52, 0.11, 0.24, "#c8452f"); return g;
};

// ---------------- buildings and furniture ----------------
export const cottage = (b: Batch, x: number, z: number, w = 7, h = 3.1, d = 5) => {
  const r = "#b8402f", t = "#f7f1e2", X = x - w / 2, zf = z + d / 2; box(b, r, X, 0.35, z - d / 2, X + w, h, zf); box(b, "#a59c94", X - 0.08, 0, z - d / 2 - 0.08, X + w + 0.08, 0.35, zf + 0.08);
  for (const k of [X, X + w]) for (const q of [z - d / 2, zf]) box(b, t, k - 0.1, 0.35, q - 0.1, k + 0.1, h, q + 0.1);
  for (let i = 1; i < w * 2; i++) box(b, "#a1372a", X + i * 0.5 - 0.02, 0.35, zf, X + i * 0.5 + 0.02, h, zf + 0.03);
  for (const [i, k] of [-w * 0.3, w * 0.3].entries()) { box(b, t, x + k - 0.6, 1.1, zf, x + k + 0.6, 2.35, zf + 0.09); for (const s of [-1, 1]) for (const y of [1.2, 1.78]) box(b, "#8fc4de", x + k + s * 0.27 - 0.22, y, zf + 0.08, x + k + s * 0.27 + 0.22, y + 0.48, zf + 0.11); box(b, i ? "#e2453c" : "#e9b430", x + k - 0.55, 0.92, zf, x + k + 0.55, 1.1, zf + 0.28); }
  box(b, t, x - 0.62, 0.35, zf, x + 0.62, 2.55, zf + 0.08); box(b, "#4f8a6a", x - 0.48, 0.35, zf + 0.06, x + 0.48, 2.42, zf + 0.12); box(b, "#a59c94", x - 0.8, 0, zf, x + 0.8, 0.2, zf + 0.7);
  const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, d * 0.42); b.add(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).rotateY(Math.PI / 2).translate(X, h, z), col(r));
  for (const k of [-1, 1]) { const L = Math.hypot(d / 2 + 0.4, d * 0.42), g = new THREE.BoxGeometry(w + 0.7, 0.14, L + 0.1).rotateX(k * Math.atan2(d * 0.42, d / 2 + 0.05)); b.add(g, col("#5b5664"), M(x, h + d * 0.21 - 0.02, z + k * (d / 4 + 0.12))); }
  box(b, "#a5523c", x + w * 0.2, h + d * 0.2, z - 0.35, x + w * 0.2 + 0.7, h + d * 0.42 + 0.8, z + 0.35);
};
export const spruce = (b: Batch, x: number, z: number, h: number, i: number) => { cyl(b, "#7a4f33", h * 0.035, x, 0, h * 0.2, z); for (let k = 0; k < 4; k++) b.add(new THREE.ConeGeometry(h * (0.23 - k * 0.045), h * 0.36, 9).rotateY(i + k), col(["#3f8a55", "#479661", "#3a7f52"][i % 3]), M(x, h * (0.3 + k * 0.19), z)); };
export const birch = (b: Batch, x: number, z: number, h: number, i: number) => { cyl(b, "#f2ede2", h * 0.022, x, 0, h * 0.75, z); for (let k = 0; k < 4; k++) box(b, "#4a4450", x - h * 0.018, h * (0.12 + k * 0.11), z + h * 0.012, x + h * 0.01, h * (0.128 + k * 0.11), z + h * 0.026); for (const [dx, dy, r] of [[0, 0.78, 0.17], [-0.1, 0.62, 0.13], [0.11, 0.64, 0.14]]) b.add(new THREE.IcosahedronGeometry(h * r, 2), col(i % 2 ? "#a8cf4f" : "#8fc452"), M(x + h * dx, h * dy, z + h * 0.02 * (i % 3))); };
export const flag = (b: Batch, x: number, z: number, h: number, bg: string, cross: string) => { cyl(b, "#f2ede2", 0.06, x, 0, h, z); b.add(new THREE.SphereGeometry(0.12, 12, 10), col("#e6b53c"), M(x, h + 0.08, z)); box(b, bg, x + 0.06, h - 1.45, z - 0.02, x + 2.26, h - 0.1, z + 0.02); box(b, cross, x + 0.72, h - 1.46, z - 0.035, x + 0.99, h - 0.09, z + 0.035); box(b, cross, x + 0.05, h - 0.91, z - 0.035, x + 2.27, h - 0.64, z + 0.035); };
export const ballotBox = () => group((b) => { box(b, wood(), -0.75, 0, -0.45, 0.75, 0.75, 0.45, 1.5); box(b, "#3f6fb5", -0.6, 0.75, -0.38, 0.6, 1.5, 0.38); box(b, "#e6b53c", -0.64, 1.44, -0.42, 0.64, 1.56, 0.42); box(b, "#e6b53c", -0.64, 0.75, -0.42, 0.64, 0.83, 0.42); box(b, INK, -0.32, 1.555, -0.06, 0.32, 1.57, 0.06); });
export const desk = () => group((b) => { box(b, wood(), -2.3, 0, 0.5, 2.3, 0.95, 0.62, 1.5); box(b, "#8a5a3c", -2.45, 0.95, -0.25, 2.45, 1.06, 0.75); for (const x of [-1.15, 0, 1.15]) { box(b, "#e6b53c", x - 0.42, 0.3, 0.61, x + 0.42, 0.72, 0.64); box(b, "#3f6fb5", x - 0.36, 0.36, 0.63, x + 0.36, 0.66, 0.66); } });
export const table = () => group((b) => {
  box(b, "#f7f1e2", -1.25, 0.72, -0.55, 1.25, 0.8, 0.55); box(b, "#d8403a", -1.26, 0.6, 0.54, 1.26, 0.73, 0.57); for (const x of [-1.1, 1.1]) for (const z of [-0.42, 0.42]) box(b, "#8a5a3c", x - 0.05, 0, z - 0.05, x + 0.05, 0.72, z + 0.05);
  const face = lam("swcarton", () => ({ map: pen("swcarton", 256, 384, (p) => { p.g.fillStyle = "#fbf7ee"; p.g.fillRect(0, 0, 256, 384); p.g.fillStyle = "#8fc4e8"; p.g.fillRect(0, 300, 256, 84); badge(p, 128, 160, 100); }) }));
  for (const [x, z, k] of [[-0.6, 0.2, 1.05], [0.62, 0.16, 1.05], [1.12, -0.1, 0.92]]) { const w = 0.21 * k, h = 0.62 * k; box(b, "#fbf7ee", x - w, 0.8, z - w, x + w, 0.8 + h, z + w); b.add(new THREE.PlaneGeometry(2 * w, h), face, M(x, 0.8 + h / 2, z + w + 0.006)); const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, w * 0.95); b.add(new THREE.ExtrudeGeometry(s, { depth: 2 * w, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x - w, 0.8 + h, z), col("#8fc4e8")); box(b, "#fbf7ee", x - w, 0.8 + h + w * 0.86, z - 0.02, x + w, 0.8 + h + w * 1.3, z + 0.02); }
  b.add(new THREE.CylinderGeometry(0.075, 0.06, 0.2, 16), col("#ffffff"), M(-0.28, 0.9, 0.42)); b.add(new THREE.CylinderGeometry(0.2, 0.14, 0.05, 20), col("#8fc4e8"), M(0.4, 0.83, 0.42));
});
export const stageModel = () => group((b) => {
  box(b, wood(), -3.4, 0, -1.6, 3.4, 0.7, 1.4, 1.6); box(b, "#3f6fb5", -3.45, 0.1, 1.4, 3.45, 0.56, 1.45); for (let i = 0; i < 9; i++) b.add(new THREE.CircleGeometry(0.13, 14), col("#ffd23c"), M(-3.0 + i * 0.75, 0.33, 1.47));
  for (const x of [-3.2, 3.2]) cyl(b, "#e6b53c", 0.09, x, 0.7, 4.6, -1.3); box(b, "#c8452f", -3.5, 4.3, -1.5, 3.5, 4.75, -1.1); for (let i = 0; i < 14; i++) box(b, i % 2 ? "#d8544a" : "#c8452f", -3.15 + i * 0.45, 0.7, -1.45, -2.7 + i * 0.45, 4.3, -1.35 + 0.05 * (i % 2));
  for (const x of [-2.6, 2.6]) { box(b, DARK, x - 0.42, 0.7, -0.9, x + 0.42, 1.75, -0.4); b.add(new THREE.CircleGeometry(0.28, 20), col("#b7b2c2"), M(x, 1.2, -0.39)); }
});
export const headGlow = () => glow("#fff0b8", 1.9);
export const asphalt = () => ctex("swasphalt", 1024, 1024, (g, r) => { g.fillStyle = "#8f92a0"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 46; i++) { const x = r() * 1024, y = r() * 1024, w = 40 + r() * 120, h = 10 + r() * 22; g.fillStyle = ["#979aa8", "#878a98"][i % 2]; for (const o of [-1024, 0, 1024]) { g.beginPath(); g.ellipse(x + o, y, w, h, 0, 0, 7); g.fill(); } } for (let i = 0; i < 110; i++) { g.fillStyle = i % 2 ? "#7a7d8b" : "#a5a8b5"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 3 + r() * 5, 2 + r() * 3, 0, 0, 7); g.fill(); } });

// ---------------- drawn cards ----------------
/** moose, 760 x 760, nose to the right, hooves on y = 740; u = walk phase, look = 1 turns the face to the viewer */
export const drawMoose = (p: Pen, u: number, look: number, chew = 0) => {
  const br = "#8a5a3a", dk = "#6a4229", leg = (x: number, k: number, c: string) => { const s = Math.sin(u * Math.PI * 2 + k), up = Math.max(0, Math.cos(u * Math.PI * 2 + k)) * 26; p.line([[x, 430], [x + s * 26 + 8, 570 - up * 0.6], [x + s * 50, 712 - up]], c, 30); p.line([[x + s * 50, 716 - up], [x + s * 50 + 14, 722 - up]], INK, 18, false); };
  leg(190, 0.4, dk); leg(450, 3.4, dk); leg(150, 3.1, br); leg(420, 0, br);
  p.ell(300, 360, 205, 112, br); p.ell(420, 300, 92, 84, br, 0); p.arc(410, 306, 100, 92, 200, 300, 13); p.ell(290, 410, 130, 46, "#a5754e", 0); p.poly([[104, 312], [70, 330], [84, 372], [112, 356]], dk, 10);
  const hx = look ? 575 : 600, hy = 232; p.poly([[440, 238], [530, 178], [600, 270], [500, 392]], br, 0); p.stroke([[440, 226], [526, 176]], 12); p.stroke([[500, 396], [574, 300]], 12);
  const antler = (s: number) => p.poly([[0, 0], [38, -20], [58, -70], [84, -34], [96, -92], [122, -48], [142, -104], [158, -40], [190, -76], [178, -4], [120, 30], [40, 22]].map(([x, y]) => [hx + s * (26 + x * 0.92), hy - 66 + y] as P2), "#e3c58c", 11);
  if (look) {
    antler(-1); antler(1); for (const s of [-1, 1]) p.ell(hx + s * 82, hy - 34, 36, 17, br, 11, 0, 360, s * -18);
    p.poly([[hx - 56, hy - 66], [hx + 56, hy - 66], [hx + 62, hy + 20], [hx + 74, hy + 128], [hx + 40, hy + 176], [hx - 40, hy + 176], [hx - 74, hy + 128], [hx - 62, hy + 20]], br, 13); p.ell(hx, hy + 128, 70, 54, "#a5754e", 12);
    for (const s of [-1, 1]) { p.ell(hx + s * 30, hy - 14, 20, 24, "#ffffff", 9); p.ell(hx + s * 27, hy - 10, 8, 10, INK, 0); p.ell(hx + s * 28, hy + 112, 11, 15, INK, 0); p.stroke([[hx + s * 14, hy - 50], [hx + s * 48, hy - 44]], 9); }
    p.arc(hx + chew * 9, hy + 140, 30, 13, 20, 160, 8); p.line([[hx - 8, hy + 186], [hx - 2, hy + 224]], dk, 20);
  } else {
    antler(-0.62); antler(0.8); p.ell(hx - 62, hy - 34, 38, 17, br, 11, 0, 360, 28);
    p.poly([[hx - 56, hy - 54], [hx + 14, hy - 66], [hx + 56, hy - 8], [hx + 124, hy + 72], [hx + 122, hy + 116], [hx + 74, hy + 130], [hx + 10, hy + 92], [hx - 56, hy + 56]], br, 13); p.ell(hx + 96, hy + 90, 40, 38, "#a5754e", 11); p.ell(hx + 112, hy + 76, 8, 11, INK, 0);
    p.ell(hx + 10, hy - 16, 17, 21, "#ffffff", 9); p.ell(hx + 15, hy - 13, 7, 9, INK, 0); p.arc(hx + 92, hy + 98 + chew * 3, 28, 14, 20, 120, 8); p.line([[hx + 6, hy + 104], [hx + 4, hy + 146]], dk, 20);
  }
};
export const drawVote = (p: Pen, yes: boolean) => { p.poly([[22, 22], [278, 22], [278, 278], [22, 278]], "#fffaf0", 12); if (yes) p.line([[82, 156], [130, 208], [222, 92]], "#4fa55a", 30); else { p.line([[86, 86], [214, 214]], "#e2453c", 30); p.line([[214, 86], [86, 214]], "#e2453c", 30); } };
export const drawSlip = (p: Pen) => { p.poly([[14, 24], [186, 14], [190, 118], [18, 128]], "#fffaf0", 9); p.stroke([[78, 48], [124, 96]], 13, "#e2453c"); p.stroke([[124, 48], [78, 96]], 13, "#e2453c"); };
export const drawPage = (p: Pen) => { p.poly([[14, 14], [226, 14], [226, 246], [14, 246]], "#fffaf0", 10); p.poly([[14, 14], [226, 14], [226, 66], [14, 66]], "#c8452f", 10); for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) p.poly([[36 + x * 36, 86 + y * 38], [58 + x * 36, 86 + y * 38], [58 + x * 36, 108 + y * 38], [36 + x * 36, 108 + y * 38]], (x + y * 5) % 7 === 4 ? "#e88a7a" : "#cfd6e2", 0); };
export const drawArrowSign = (p: Pen) => { p.line([[200, 330], [200, 560]], "#b98354", 22); arrow(p, 200, 190, 170); };
export const drawBoxers = (p: Pen, u: number) => { const w = (x: number, y: number): P2 => [x + 10 * Math.sin(u * 6.283 + y / 90), y + 6 * Math.sin(u * 6.283 + x / 70)]; p.poly([w(50, 40), w(350, 40), w(384, 330), w(224, 336), w(200, 210), w(176, 336), w(16, 330)], "#f7f4ff", 13); p.poly([w(50, 40), w(350, 40), w(354, 78), w(46, 78)], "#e2453c", 10); badge(p, ...w(112, 200), 58); badge(p, ...w(290, 200), 58); };
export const drawVest = (p: Pen, u: number) => { const w = (x: number, y: number): P2 => [x + 9 * Math.sin(u * 6.283 + y / 90), y + 5 * Math.sin(u * 6.283 + x / 70)]; p.poly([w(70, 30), w(120, 30), w(132, 110), w(200, 136), w(268, 110), w(280, 30), w(330, 30), w(344, 130), w(336, 370), w(64, 370), w(56, 130)], "#fffdf6", 13); badge(p, ...w(200, 246), 74); };
export const drawSock = (p: Pen, u: number, c: string) => { const s = 9 * Math.sin(u * 6.283); p.poly([[60, 20], [130, 20], [136 + s, 170], [210 + s, 214], [204 + s, 256], [110 + s, 256], [62 + s, 200]], c, 12); p.poly([[58, 20], [132, 20], [133, 56], [59, 56]], "#ffffff", 9); };
export const drawGuitar = (p: Pen) => { p.line([[250, 150], [430, 50]], "#8a5a3c", 20); p.poly([[420, 28], [476, 16], [482, 52], [438, 72]], "#5a3a28", 9); p.ell(130, 210, 92, 78, "#e2453c", 13); p.ell(218, 164, 64, 56, "#e2453c", 13); p.ell(150, 196, 84, 66, "#e2453c", 0); p.ell(206, 168, 54, 46, "#e2453c", 0); p.ell(172, 186, 28, 28, "#ffe2a8", 8); p.stroke([[100, 226], [420, 52]], 4, "#fff6e0"); };
export const drawMic = (p: Pen) => { p.line([[100, 120], [100, 560]], "#8f95a3", 9); p.line([[50, 572], [150, 572]], "#3a3540", 12); p.ell(100, 74, 36, 46, "#cfd6de", 11); p.stroke([[70, 74], [130, 74]], 7); };
export const drawSandwich = (p: Pen) => { p.poly([[30, 130], [250, 40], [280, 150], [60, 200]], "#e9b877", 12); p.stroke([[50, 152], [268, 78]], 15, "#6aab4f"); p.stroke([[54, 168], [272, 98]], 11, "#e2453c"); p.stroke([[58, 182], [274, 118]], 9, "#ffd23c"); };
export const drawSweat = (p: Pen) => { p.poly([[50, 12], [82, 70], [78, 104], [50, 120], [22, 104], [18, 70]], "#8fd8ff", 9); p.ell(38, 82, 7, 13, "#ffffff", 0); };
export const drawLeaflet = (p: Pen) => { p.poly([[12, 16], [168, 8], [172, 216], [16, 224]], "#fffaf0", 9); badge(p, 92, 86, 56); for (const y of [164, 188]) p.stroke([[42, y], [142, y - 4]], 7, "#b7bccb"); };
/** pool of headlight on the road (soft, additive look), nose side to the right */
export const drawBeam = (p: Pen) => { const g = p.g, r = g.createRadialGradient(110, 100, 0, 150, 100, 150); r.addColorStop(0, "rgba(255,240,180,0.5)"); r.addColorStop(0.5, "rgba(255,236,170,0.2)"); r.addColorStop(1, "rgba(255,232,160,0)"); g.save(); g.translate(0, 34); g.scale(1, 0.66); g.fillStyle = r; g.fillRect(0, -100, 300, 400); g.restore(); };
export const drawGlow = (p: Pen) => { const g = p.g, r = g.createRadialGradient(100, 100, 0, 100, 100, 100); r.addColorStop(0, "rgba(255,250,220,0.85)"); r.addColorStop(0.28, "rgba(255,240,180,0.3)"); r.addColorStop(1, "rgba(255,232,160,0)"); g.fillStyle = r; g.fillRect(0, 0, 200, 200); };
export const drawDrums = (p: Pen) => { p.ell(200, 210, 112, 112, "#fff6e6", 14); p.ell(200, 210, 112, 112, null, 14); p.ell(200, 210, 88, 88, "#fffdf6", 6); badge(p, 200, 210, 56); for (const [x, y] of [[84, 110], [316, 110]]) { p.poly([[x - 56, y - 24], [x + 56, y - 24], [x + 50, y + 50], [x - 50, y + 50]], "#e2453c", 11); p.ell(x, y - 24, 56, 15, "#fff6e6", 10); } for (const [x, s] of [[24, -1], [376, 1]]) { p.line([[x, 80], [x, 320]], "#8f95a3", 6); p.ell(x, 74, 56, 11, "#ffd23c", 9, 0, 360, s * 10); } };
