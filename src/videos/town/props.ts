// Models and drawn cards for the rooftop town short: bombers, pretend houses, feather trees, the factory in miniature, film set.
import * as THREE from "three";
import { Batch, V, lam } from "../bridge/build";
import { ctex } from "../bridge/paint";
import { INK, Pen } from "../bridge/toon";
import { P2, hh } from "../common/cast";
import { ell } from "../common/critters";
import { M, beam, box, col, cyl, group, wood } from "../marathon/props";
export { M, beam, box, col, cyl, group, wood };
const PI = Math.PI;

// ---------------- four-engined bomber: nose +x, 15 long, wheels on y = 0; children 1..4 are the propellers ----------------
export const bomber = (gear = true) => {
  const g = new THREE.Group(), c = "#a3ab86", d = "#7f8867", y = 2.5;
  g.add(group((b) => {
    b.add(new THREE.SphereGeometry(1, 30, 20).scale(7.6, 1.02, 0.98), col(c), M(-0.4, y, 0)); b.add(new THREE.CylinderGeometry(0.96, 0.96, 6, 28).rotateZ(PI / 2), col(c), M(1.6, y, 0)); b.add(new THREE.SphereGeometry(0.97, 26, 18).scale(1.35, 1, 1), col("#a9dcec"), M(4.7, y, 0));
    for (const a of [0, 1, 2]) b.add(new THREE.TorusGeometry(0.93 - 0.17 * a, 0.045, 6, 26).rotateY(PI / 2), col(d), M(4.95 + a * 0.4, y, 0)); b.add(new THREE.SphereGeometry(1, 20, 12).scale(1.0, 0.55, 0.6), col("#a9dcec"), M(3.0, y + 0.9, 0));
    b.add(new THREE.SphereGeometry(1, 30, 10).scale(1.5, 0.2, 9.4), col(c), M(1.0, y - 0.35, 0)); b.add(new THREE.SphereGeometry(1, 22, 8).scale(0.9, 0.1, 3.3), col(c), M(-6.5, y + 0.3, 0));
    b.add(ell(1.5, 1.7, 0.13, -6.4, y + 1.25, 0, 24, 0.2), col(c)); b.add(ell(1.5, 0.75, 0.12, -5.2, y + 0.85, 0, 18, 0.35), col(c));
    for (const z of [-5.3, -2.7, 2.7, 5.3]) { b.add(new THREE.CapsuleGeometry(0.48, 1.3, 8, 20).rotateZ(PI / 2), col(d), M(2.0, y - 0.3, z)); b.add(new THREE.CylinderGeometry(0.5, 0.5, 0.18, 22).rotateZ(PI / 2), col("#4a4652"), M(2.95, y - 0.3, z)); }
    for (const s of [-1, 1]) for (const [r, k, e] of [[0.62, "#f6f2e6", 0], [0.4, "#e9b430", 0.02]] as const) b.add(new THREE.CylinderGeometry(r, r, 0.03, 24).rotateX(PI / 2), col(k), M(-2.6, y + 0.15, s * (0.97 + e)));
    if (gear) for (const z of [-2.7, 2.7]) { cyl(b, "#6b6875", 0.1, 1.9, 0.5, y - 0.4, z); b.add(new THREE.CylinderGeometry(0.62, 0.62, 0.36, 24).rotateX(PI / 2), col("#3a3743"), M(1.9, 0.62, z)); b.add(new THREE.CylinderGeometry(0.28, 0.28, 0.4, 18).rotateX(PI / 2), col("#dfe3ea"), M(1.9, 0.62, z)); }
  }));
  for (const z of [-5.3, -2.7, 2.7, 5.3]) { const p = group((b) => { for (let i = 0; i < 3; i++) b.add(new THREE.BoxGeometry(0.07, 1.05, 0.2).translate(0, 0.52, 0).rotateX((i * PI * 2) / 3), col("#5a4a44")); b.add(new THREE.SphereGeometry(0.2, 14, 10), col("#e9b430")); }); p.position.set(3.1, y - 0.3, z); g.add(p); }
  return g;
};

// ---------------- pretend street ----------------
export const WALLS = ["#f3e2bd", "#bfe0e6", "#f4b9a8", "#cfe3a8", "#fbf6ea", "#e8c8e0"], TOPS = ["#b8503f", "#4f7f9f", "#8a5a48", "#5f8a62", "#6a5a72", "#c07a3c"];
/** little house, 3.1 wide, eaves at 1.2: chest height */
export const hut = (b: Batch, x: number, z: number, i: number, s = 1, y = 0) => {
  const w = WALLS[i % 6], r = TOPS[(i * 5 + 1) % 6], B = (c: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => box(b, c, x + x0 * s, y + y0 * s, z + z0 * s, x + x1 * s, y + y1 * s, z + z1 * s);
  B(w, -1.55, 0, -1.9, 1.55, 1.2, 0); const L = 1.42; for (const k of [-1, 1]) b.add(new THREE.BoxGeometry(3.6 * s, 0.09 * s, L * s).rotateX(k * 0.62).translate(0, 1.56 * s, k * 0.53 * s), col(r), M(x, y, z - 0.95 * s));
  for (const e of [-1, 1]) { const g = new THREE.BufferGeometry(), X = x + e * 1.54 * s, p = [X, y + 1.2 * s, z, X, y + 1.2 * s, z - 1.9 * s, X, y + 1.92 * s, z - 0.95 * s]; g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); b.add(g, col(w, THREE.DoubleSide)); }
  B("#fffaf0", -0.3, 0, 0, 0.3, 0.94, 0.05); B(TOPS[(i + 2) % 6], -0.23, 0, 0.04, 0.23, 0.87, 0.08); for (const e of [-1, 1]) { B("#fffaf0", e * 0.93 - 0.35, 0.42, 0, e * 0.93 + 0.35, 0.98, 0.05); B("#8fc4de", e * 0.93 - 0.28, 0.49, 0.03, e * 0.93 + 0.28, 0.91, 0.07); }
  B("#a5523c", 0.7, 1.6, -1.35, 1.05, 2.25, -1.0);
};
export const hutModel = (i: number) => group((b) => hut(b, 0, 0.95, i));
/** feather tree: a chicken-wire ball on a pole, bare or coated */
export const wireTree = (h = 2.7) => group((b) => { const r = h * 0.29, y = h - r; cyl(b, "#a5764a", 0.07, 0, 0, y, 0); for (let k = 0; k < 6; k++) b.add(new THREE.TorusGeometry(r, 0.017, 6, 34).rotateY((k * PI) / 6), col("#8f98a3"), M(0, y, 0)); for (const q of [-0.72, -0.4, 0, 0.4, 0.72]) b.add(new THREE.TorusGeometry(r * Math.sqrt(1 - q * q), 0.017, 6, 34).rotateX(PI / 2), col("#8f98a3"), M(0, y + q * r, 0)); });
export const featherTree = (h = 2.7, tone = 0) => group((b) => { const r = h * 0.3, y = h - r, C = [["#5f9a4e", "#7ab55c", "#4f8a4a"], ["#8a9a3e", "#a5b552", "#76883a"]][tone % 2]; cyl(b, "#8a5a3c", 0.07, 0, 0, y, 0); b.add(new THREE.SphereGeometry(r * 0.93, 22, 16), col(C[0]), M(0, y, 0)); for (let i = 0; i < 64; i++) { const u = 1 - (2 * (i + 0.5)) / 64, a = i * 2.4, q = Math.sqrt(1 - u * u); const n = V(q * Math.cos(a), u, q * Math.sin(a)); b.add(ell(0.1 * h / 2.7, 0.21 * h / 2.7, 0.035, 0, 0, 0, 8).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0.55, 0.83).normalize(), n)), col(C[1 + (i % 2)]), M(n.x * r * 0.96, y + n.y * r * 0.96, n.z * r * 0.96)); } });
export const barrel = () => group((b) => { cyl(b, "#5a5564", 0.72, 0, 0, 1.0, 0); for (const y of [0.12, 0.5, 0.9]) b.add(new THREE.TorusGeometry(0.73, 0.04, 8, 30).rotateX(PI / 2), col("#8f98a3"), M(0, y, 0)); b.add(new THREE.CylinderGeometry(0.67, 0.67, 0.04, 28), col("#2a2430"), M(0, 1.0, 0)); });
/** plywood car: a flat-sided box, knee high */
export const plyCar = (c: string) => group((b) => { box(b, c, -1.05, 0.12, -0.42, 1.05, 0.42, 0.42); box(b, c, -0.6, 0.42, -0.38, 0.45, 0.7, 0.38); for (const s of [-1, 1]) { const z = s * 0.385; box(b, "#a9dcec", -0.52, 0.45, z - 0.01, -0.1, 0.64, z + 0.01); box(b, "#a9dcec", -0.03, 0.45, z - 0.01, 0.38, 0.64, z + 0.01); for (const x of [-0.66, 0.66]) { b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 20).rotateX(PI / 2), col("#3a3743"), M(x, 0.2, s * 0.44)); b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.09, 16).rotateX(PI / 2), col("#d8b27a"), M(x, 0.2, s * 0.44)); } } for (const z of [-0.28, 0.28]) b.add(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 14).rotateZ(PI / 2), col("#ffe9a0"), M(1.06, 0.3, z)); });
/** corner post with two plates; the plates are separate so they can pop on */
export const signPost = () => group((b) => { cyl(b, "#5f6675", 0.055, 0, 0, 2.95, 0); b.add(new THREE.SphereGeometry(0.1, 14, 10), col("#ffd23c"), M(0, 3.0, 0)); });
const burlap = () => ctex("tnburlap", 512, 160, (g, r) => { g.fillStyle = "#c79a62"; g.fillRect(0, 0, 512, 160); for (let y = 0; y < 160; y += 16) for (let x = 0; x < 512; x += 16) { g.fillStyle = (x + y) % 32 ? "#a97c48" : "#dcb47c"; g.fillRect(x + 1 + r(), y + 1, 13, 13); } });
const shiny = () => ctex("tnshiny", 512, 160, (g) => { g.fillStyle = "#e85fa0"; g.fillRect(0, 0, 512, 160); g.fillStyle = "#ff9cc8"; for (const x of [60, 130, 330]) { g.beginPath(); g.moveTo(x + 60, 0); g.lineTo(x + (x > 200 ? 130 : 90), 0); g.lineTo(x + (x > 200 ? 70 : 30), 160); g.lineTo(x, 160); g.fill(); } });
export const plateSign = (k: number) => group((b) => { box(b, "#fffaf0", -0.86, -0.27, -0.035, 0.86, 0.27, 0.03); b.add(new THREE.PlaneGeometry(1.58, 0.42).translate(0, 0, 0.04), lam("tnplate" + k, () => ({ map: k ? burlap() : shiny() }))); });
export const lounger = () => group((b) => { for (const s of [-1, 1]) { b.add(beam(V(-0.7, 0.05, s * 0.34), V(0.55, 0.62, s * 0.34), 0.06), col("#c98148")); b.add(beam(V(-0.6, 0.62, s * 0.34), V(0.35, 0.05, s * 0.34), 0.06), col("#c98148")); } b.add(new THREE.BoxGeometry(1.2, 0.05, 0.62).rotateZ(0.42), col("#e2553f"), M(-0.05, 0.42, 0)); });
/** roof surface at street level: lawns, a street going away, a street across */
export const roofGround = (b: Batch) => {
  box(b, "#86bf5c", -13, -0.5, -34, 13, 0, 12); box(b, "#8f8d96", -1.15, 0, -34, 1.15, 0.02, 12); box(b, "#8f8d96", -13, 0, 3.0, 13, 0.021, 5.4); for (const s of [-1, 1]) box(b, "#e6dfd0", s * 1.35 - 0.2, 0, -34, s * 1.35 + 0.2, 0.06, 2.9); box(b, "#e6dfd0", -13, 0, 2.6, -1.55, 0.06, 3.0); box(b, "#e6dfd0", 1.55, 0, 2.6, 13, 0.06, 3.0);
  for (let i = 0; i < 16; i++) box(b, "#fff3cf", -0.05, 0.02, -32 + i * 2.2, 0.05, 0.035, -31 + i * 2.2); box(b, "#8a7f86", -13.4, -0.5, -34.4, 13.4, 0.45, -34); for (const s of [-1, 1]) box(b, "#8a7f86", s * 13.2 - 0.2, -0.5, -34, s * 13.2 + 0.2, 0.45, 12);
};
export const rainier = (b: Batch, z = -260, k = 1) => { b.add(new THREE.ConeGeometry(74 * k, 66 * k, 15, 4), col("#93a7cc"), M(34, 27 * k, z)); b.add(new THREE.ConeGeometry(43 * k, 38.6 * k, 15), col("#fbfcff"), M(34, 41.2 * k, z)); for (let i = 0; i < 12; i++) b.add(new THREE.SphereGeometry(1, 18, 9, 0, 7, 0, PI / 2).scale(26 + 12 * hh(i, 3), 9 + 6 * hh(i, 4), 12), col(i % 2 ? "#6f9f72" : "#5f9468"), M(-130 + i * 24, -8, z + 90 - 10 * hh(i, 5))); };

// ---------------- the factory in miniature: 22 wide, 28 deep, roof at y = 6 ----------------
export const HW = 11, D = 28, RY = 6;
export const shell = (b: Batch) => { const w = "#d9d2c6"; box(b, w, -HW, 0, -D, HW, RY - 0.4, -D + 0.4); for (const s of [-1, 1]) { box(b, w, s * HW - 0.2, 0, -D, s * HW + 0.2, RY - 0.4, 0); for (let i = 0; i < 9; i++) box(b, "#8fc4de", s * (HW + 0.21) - 0.02, 1.4, -D + 1.6 + i * 3, s * (HW + 0.21) + 0.02, 4.4, -D + 3.6 + i * 3); } box(b, "#b9b0a6", -HW, 0, -D, HW, 0.08, 1.2); box(b, "#a89f98", -HW - 0.3, RY - 0.75, -D - 0.3, HW + 0.3, RY, 0.3); for (const x of [-HW + 0.3, -3.7, 3.7, HW - 0.3]) box(b, "#8a7f86", x - 0.3, 0, -0.3, x + 0.3, RY - 0.7, 0.3); for (let i = 0; i < 5; i++) box(b, "#ffe9a0", -8.4 + i * 4.2 - 0.6, RY - 0.95, -3.2, -8.4 + i * 4.2 + 0.6, RY - 0.8, -2.8); };
export const bareRoof = (b: Batch) => { box(b, "#9b97a3", -HW, RY, -D, HW, RY + 0.1, 0); for (let i = 0; i < 7; i++) { const z = -2.6 - i * 3.8; b.add(new THREE.CylinderGeometry(1.25, 1.25, 20.4, 3, 1).rotateZ(PI / 2).scale(1, 0.85, 1.25), col("#c9c5cf"), M(0, RY + 0.55, z)); box(b, "#8fc4de", -9.8, RY + 0.35, z + 0.75, 9.8, RY + 0.95, z + 0.85); } };
export const roofLawn = (b: Batch) => box(b, "#86bf5c", -HW, RY + 0.1, -D, HW, RY + 0.18, 0);
export const ROADS: [number, number, number, number][] = [[-HW, -9.6, HW, -8.4], [-HW, -19.4, HW, -18.2], [-4.2, -D, -3.0, 0], [4.0, -D, 5.2, 0]];
/** plot centres on the roof, off the roads */
export const PLOTS: [number, number][] = []; for (let r = 0; r < 9; r++) for (let i = 0; i < 9; i++) { const x = -9.7 + i * 2.42, z = -1.6 - r * 3.0; if (ROADS.some(([a, c, e, g]) => x > a - 0.75 && x < e + 0.75 && z > c - 0.55 && z - 0.9 < g + 0.4)) continue; PLOTS.push([x, z]); }
/** real houses and fields around the plant */
export const surround = (b: Batch) => { for (const s of [-1, 1]) box(b, "#8f8d96", s * 13.6 - 0.7, 0, -120, s * 13.6 + 0.7, 0.05, 60); box(b, "#8f8d96", -90, 0, 6.5, 90, 0.055, 8); box(b, "#8f8d96", -90, 0, -33.5, 90, 0.055, -32); let k = 0; for (let r = 0; r < 14; r++) for (let i = 0; i < 18; i++) { const x = -34 + i * 4, z = 26 - r * 6.4; if (Math.abs(x) < 15.4 && z < 9.5 && z > -35) continue; if (Math.abs(x) > 12 && Math.abs(x) < 15.6) continue; if (Math.abs(z - 7.2) < 2 || Math.abs(z + 32.7) < 2.2) continue; if (z > 9 && Math.abs(x) < 9) continue; k++; if (k % 4 === 0) { b.add(new THREE.IcosahedronGeometry(0.8, 1), col("#5f9a4e"), M(x, 1.0, z)); continue; } hut(b, x + hh(k, 1) * 0.6, z + hh(k, 2), k, 0.62); b.add(new THREE.IcosahedronGeometry(0.5 + 0.2 * hh(k, 3), 1), col(k % 2 ? "#5f9a4e" : "#7ab55c"), M(x + 1.7, 0.7, z + 0.6)); } };

// ---------------- the plant inside ----------------
export const plant = (b: Batch) => { box(b, "#c3ccd4", -26, 0, -27.4, 26, 14, -27); for (let i = 0; i < 9; i++) for (let r = 0; r < 2; r++) box(b, "#dff2fa", -22 + i * 5, 2.6 + r * 5, -27, -18.4 + i * 5, 6.6 + r * 5, -26.9); for (let k = 0; k < 4; k++) { const z = -24 + k * 8; box(b, "#7f8a9a", -26, 10.6, z - 0.12, 26, 10.9, z + 0.12); box(b, "#7f8a9a", -26, 8.9, z - 0.12, 26, 9.15, z + 0.12); for (let i = 0; i < 18; i++) b.add(beam(V(-25 + i * 2.8, 9, z), V(-23.6 + i * 2.8, 10.75, z), 0.13), col("#94a0ae")); for (const x of [-11, 11]) box(b, "#7f8a9a", x - 0.28, 0, z - 0.28, x + 0.28, 10.6, z + 0.28); } for (const s of [-1, 1]) box(b, "#e9b430", s * 7.4 - 0.12, 0, -26, s * 7.4 + 0.12, 0.02, 14); };
export const lampRow = () => group((b) => { for (let i = 0; i < 5; i++) { b.add(new THREE.ConeGeometry(0.62, 0.5, 20, 1, true), col("#4f8a6a", THREE.DoubleSide), M(-8 + i * 4, 7.6, -3)); cyl(b, "#5f6675", 0.03, -8 + i * 4, 7.8, 10.6, -3); b.add(new THREE.SphereGeometry(0.24, 14, 10), col("#fff3b0"), M(-8 + i * 4, 7.45, -3)); } });
export const stand = () => group((b) => { for (const x of [-0.9, 0.9]) for (const z of [-0.45, 0.45]) b.add(beam(V(x, 0, z), V(x * 0.85, 1.5, z), 0.09), col("#e9b430")); box(b, wood(), -1.0, 1.5, -0.55, 1.0, 1.6, 0.55, 1.4); for (let i = 1; i < 4; i++) box(b, "#e9b430", -0.95, i * 0.4, 0.5, 0.95, i * 0.4 + 0.06, 0.56); });

// ---------------- film studio ----------------
export const studio = (b: Batch) => { box(b, "#5a5078", -18, 0, -11.4, 18, 14, -11); for (const s of [-1, 1]) box(b, "#665b86", s * 17 - 0.2, 0, -11, s * 17 + 0.2, 14, 16); for (let i = 0; i < 9; i++) box(b, "#6f6490", -16 + i * 4, 0, -11, -15.4 + i * 4, 14, -10.9); };
/** castle front: 0.12 thick, held up by sticks at the back */
export const facade = () => group((b) => { const w = "#d9cdb8", f = "#cbbca4"; box(b, w, -2.6, 0, -0.06, 2.6, 3.7, 0.06); for (const s of [-1, 1]) { box(b, f, s * 3.0 - 0.75, 0, -0.06, s * 3.0 + 0.75, 5.2, 0.1); for (let i = 0; i < 3; i++) box(b, f, s * 3.0 - 0.75 + i * 0.58, 5.2, -0.06, s * 3.0 - 0.41 + i * 0.58, 5.6, 0.1); box(b, "#5a5078", s * 3 - 0.18, 3.4, 0.09, s * 3 + 0.18, 4.3, 0.12); } for (let i = 0; i < 5; i++) box(b, w, -2.1 + i * 0.93, 3.7, -0.06, -1.7 + i * 0.93, 4.1, 0.06); b.add(new THREE.CircleGeometry(0.95, 24, 0, PI).translate(0, 1.5, 0.075), col("#6b4a3a")); box(b, "#6b4a3a", -0.95, 0, 0.04, 0.95, 1.5, 0.075); for (let i = 0; i < 34; i++) { const x = (hh(i, 1) - 0.5) * 5, y = 2.6 * hh(i, 2) + 0.4 * hh(i, 3) + 0.6; if (Math.abs(x) < 1.2 && y < 2.7) continue; box(b, f, x - 0.22, y, 0.06, x + 0.22, y + 0.17, 0.08); }
  for (const x of [-3, -1.5, 1.5, 3]) { b.add(beam(V(x, 3.3, -0.1), V(x, 0.05, -2.3), 0.12), col("#c98f58")); b.add(beam(V(x, 1.5, -0.1), V(x, 0.05, -1.3), 0.1), col("#c98f58")); b.add(new THREE.SphereGeometry(1, 14, 10).scale(0.34, 0.24, 0.24), col("#a5764a"), M(x, 0.2, -2.35)); } for (const y of [0.9, 2.6]) box(b, "#c98f58", -3.6, y, -0.18, 3.6, y + 0.14, -0.06); });
export const spot = () => group((b) => { cyl(b, "#4a4652", 0.06, 0, 0, 3.1, 0); for (let i = 0; i < 3; i++) { const a = i * 2.1; b.add(beam(V(0, 0.5, 0), V(0.6 * Math.cos(a), 0, 0.6 * Math.sin(a)), 0.06), col("#4a4652")); } b.add(new THREE.CylinderGeometry(0.42, 0.3, 0.62, 22).rotateX(PI / 2 + 0.3), col("#6b6875"), M(0, 3.3, 0)); b.add(new THREE.CylinderGeometry(0.37, 0.37, 0.04, 22).rotateX(PI / 2 + 0.3), col("#fff3b0"), M(0, 3.22, 0.31)); });
export const palmTree = () => group((b) => { for (let i = 0; i < 7; i++) b.add(new THREE.CylinderGeometry(0.13, 0.17, 0.5, 12), col(i % 2 ? "#b98a5a" : "#a5764a"), M(0.03 * i * i * 0.4, 0.25 + i * 0.48, 0)); for (let k = 0; k < 7; k++) b.add(ell(0.95, 0.07, 0.24, 0.8, -0.22, 0, 14, -0.45).rotateY((k * PI * 2) / 7), col(k % 2 ? "#5f9a4e" : "#7ab55c"), M(0.5, 3.6, 0)); });

// ---------------- office: a model of the plant on a table ----------------
export const office = (b: Batch) => { box(b, "#9fc0b0", -12, 0, -4.4, 12, 9, -4.2); box(b, "#7fa394", -12, 0, -4.2, 12, 1.1, -4.12); box(b, "#a5704c", -12, 1.1, -4.2, 12, 1.22, -4.06); box(b, "#fff6e4", -3.1, 2.1, -4.2, -1.3, 4.6, -4.1); box(b, "#aedcf0", -2.95, 2.25, -4.15, -1.45, 4.45, -4.06); box(b, "#fff6e4", -2.25, 2.25, -4.1, -2.15, 4.45, -4.02); box(b, "#4f7fb8", 0.9, 2.2, -4.2, 3.5, 4.0, -4.1); for (const [x, y, w, h] of [[1.2, 2.5, 1.3, 0.05], [1.2, 3.6, 1.3, 0.05], [1.2, 2.5, 0.05, 1.15], [2.45, 2.5, 0.05, 1.15], [2.75, 2.8, 0.5, 0.05], [2.75, 3.1, 0.5, 0.05], [2.75, 3.4, 0.5, 0.05]]) box(b, "#e8f4ff", x, y, -4.1, x + w, y + h, -4.07); };
export const workTable = () => group((b) => { box(b, wood(), -1.5, 0.88, -0.75, 1.5, 0.98, 0.95, 1.5); for (const x of [-1.35, 1.25]) for (const z of [-0.6, 0.75]) box(b, "#8a5a3c", x, 0, z, x + 0.1, 0.88, z + 0.1); });
export const modelPlant = () => group((b) => { box(b, "#d9d2c6", -0.85, 0, -0.55, 0.85, 0.34, 0.55); for (let i = 0; i < 7; i++) box(b, "#8fc4de", -0.75 + i * 0.22, 0.08, 0.55, -0.6 + i * 0.22, 0.24, 0.56); box(b, "#9b97a3", -0.9, 0.34, -0.6, 0.9, 0.39, 0.6); });
export const modelSaw = () => group((b) => { for (let i = 0; i < 5; i++) b.add(new THREE.CylinderGeometry(0.1, 0.1, 1.6, 3).rotateZ(PI / 2), col("#c9c5cf"), M(0, 0.43, -0.42 + i * 0.21)); });
export const modelTown = () => group((b) => { box(b, "#86bf5c", -0.9, 0.39, -0.6, 0.9, 0.42, 0.6); box(b, "#8f8d96", -0.9, 0.42, -0.06, 0.9, 0.425, 0.06); });

// ---------------- drawn cards ----------------
export const drawRing = (p: Pen) => { for (const [r, w] of [[210, 26], [120, 20]]) { p.ell(250, 250, r, r, null, w + 14); p.g.strokeStyle = "#ff5a4a"; p.g.lineWidth = w; p.g.beginPath(); p.g.arc(250, 250, r, 0, 7); p.g.stroke(); } for (const [x, y] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) p.line([[250 + x * 150, 250 + y * 150], [250 + x * 240, 250 + y * 240]], "#ff5a4a", 22); };
export const drawBucket = (p: Pen) => { p.arc(150, 120, 92, 92, 190, 350, 9); p.poly([[52, 120], [248, 120], [226, 290], [74, 290]], "#b9c4ce", 12); p.ell(150, 120, 98, 26, "#9b97a3", 11); p.poly([[70, 130], [120, 142], [116, 200], [98, 214], [88, 178], [72, 170]], "#9b97a3", 9); p.line([[196, 116], [262, 24]], "#c98148", 17); };
export const drawNo = (p: Pen) => { for (const [w, c] of [[52, INK], [32, "#e2453c"]] as const) { p.stroke(Array.from({ length: 61 }, (_, i): P2 => [200 + 156 * Math.cos((i * PI) / 30), 200 + 156 * Math.sin((i * PI) / 30)]), w, c); p.stroke([[92, 92], [308, 308]], w, c); } };
export const drawFeather = (p: Pen, c = "#7ab55c") => { p.poly([[20, 110], [60, 40], [160, 14], [236, 30], [190, 90], [90, 118]], c, 10); p.stroke([[6, 122], [90, 80], [226, 34]], 6, "#f2ffe0"); };
export const drawCan = (p: Pen) => { p.arc(120, 90, 60, 56, 170, 330, 12); p.poly([[60, 100], [186, 100], [180, 220], [66, 220]], "#4f9ac8", 12); p.line([[180, 180], [270, 90]], "#4f9ac8", 18); p.poly([[250, 76], [292, 56], [304, 112], [270, 108]], "#8fc4e0", 9); };
export const drawDrop = (p: Pen) => p.poly([[30, 8], [52, 48], [30, 72], [8, 48]], "#8fd8ff", 7);
export const drawGlass = (p: Pen) => { p.poly([[40, 40], [130, 40], [118, 180], [52, 180]], "#ffe27a", 11); p.line([[96, 60], [140, 4]], "#e2553f", 10); p.ell(62, 40, 26, 26, "#ffd23c", 8); };
export const drawTape = (p: Pen) => { p.poly([[10, 24], [150, 24], [150, 620], [10, 620]], "#ffcf5a", 13); for (let i = 1; i < 10; i++) p.stroke([[14, 24 + i * 60], [i % 2 ? 60 : 90, 24 + i * 60]], 9); };
export const drawGoggles = (p: Pen) => { for (const x of [84, 216]) { p.poly([[x - 44, 40], [x + 44, 40], [x + 56, 150], [x - 56, 150]], "#4a4652", 12); p.ell(x, 150, 56, 40, "#8fc4de", 12); } p.line([[120, 80], [180, 80]], "#6b6875", 26); };
export const drawBirdie = (p: Pen) => { p.poly([[26, 96], [70, 84], [70, 116]], "#c9603f", 8); p.ell(120, 100, 66, 52, "#e2714f", 11); p.ell(172, 62, 36, 34, "#e2714f", 10); p.poly([[202, 54], [240, 66], [202, 78]], "#ffcf3f", 8); p.ell(180, 56, 11, 12, "#ffffff", 4); p.dot(183, 57, 6); p.ell(112, 98, 36, 24, "#b8503f", 8); for (const x of [104, 134]) p.stroke([[x, 148], [x, 178]], 7); };
export const drawSpark = (p: Pen) => p.poly([[100, 10], [118, 82], [190, 100], [118, 118], [100, 190], [82, 118], [10, 100], [82, 82]], "#ffe27a", 9);
export const drawMega = (p: Pen) => { p.poly([[30, 90], [220, 20], [220, 200], [30, 130]], "#e2553f", 13); p.ell(222, 110, 26, 92, "#ffb09a", 11); p.line([[80, 132], [92, 190]], "#4a4652", 16); };
export const drawMower = (p: Pen) => { p.line([[60, 40], [210, 250]], "#8f98a3", 12); p.line([[30, 48], [88, 30]], "#4a4652", 16); p.poly([[170, 220], [320, 220], [330, 280], [160, 280]], "#e2553f", 12); for (const x of [190, 300]) p.ell(x, 290, 28, 28, "#4a4652", 9); };
export const drawHeart = (p: Pen) => p.poly([[100, 176], [22, 96], [16, 54], [44, 24], [76, 26], [100, 56], [124, 26], [156, 24], [184, 54], [178, 96]], "#f0607a", 12);
/** round picture of a finished bomber seen from above, for counting */
export const drawTally = (p: Pen) => { const c = "#a3ab86"; p.poly([[100, 14], [116, 40], [118, 130], [112, 186], [88, 186], [82, 130], [84, 40]], c, 9); p.poly([[84, 66], [8, 92], [8, 112], [84, 104]], c, 9); p.poly([[116, 66], [192, 92], [192, 112], [116, 104]], c, 9); p.poly([[88, 166], [52, 182], [52, 194], [148, 194], [148, 182], [112, 166]], c, 9); };
void ell; void lam;
