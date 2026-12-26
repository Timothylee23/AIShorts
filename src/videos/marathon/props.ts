// Models for the marathon short: 1904 motor car, grandstand, podium, well, gate, tortoise, dusty road texture; drawn cards (dog, rat, bottles...).
import * as THREE from "three";
import { Batch, V, boxGeo, lam } from "../bridge/build";
import { ctex, planksHD } from "../bridge/paint";
import { INK, Pen } from "../bridge/toon";
import type { P2 } from "../common/cast";
import { beam, col, group } from "../lake/props";
export { beam, col, group };

export const M = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);
export const box = (b: Batch, c: string | THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0) => b.add(boxGeo(V(x0, y0, z0), V(x1, y1, z1), tile, true), typeof c === "string" ? col(c) : c);
export const cyl = (b: Batch, c: string, r: number, x: number, y0: number, y1: number, z: number, r1 = r) => b.add(new THREE.CylinderGeometry(r1, r, y1 - y0, 18), col(c), M(x, (y0 + y1) / 2, z));
export const wood = () => lam("lkplanks", () => ({ map: planksHD() }));

/** open touring car, nose toward +x; children 1.. are the wheels */
export const car = (paint: string) => {
  const g = new THREE.Group(), body = group((b) => {
    const seat = "#7a3f2c", brass = "#e6b53c", dark = "#3a3540";
    box(b, dark, -1.95, 0.5, -0.5, 2.0, 0.64, 0.5);
    box(b, paint, -2.0, 0.64, -0.78, 0.75, 0.8, 0.78); box(b, paint, 0.75, 0.64, -0.5, 1.95, 1.22, 0.5); box(b, brass, 1.95, 0.66, -0.44, 2.05, 1.2, 0.44);
    box(b, paint, 0.62, 0.8, -0.66, 0.78, 1.36, 0.66);                                    // dashboard
    for (const z of [-0.78, 0.7]) { box(b, paint, -2.0, 0.8, z, -0.86, 1.24, z + 0.08); box(b, paint, -0.8, 0.8, z, 0.0, 1.06, z + 0.08); }
    box(b, seat, -1.9, 0.8, -0.68, -1.0, 0.98, 0.68); box(b, paint, -2.1, 0.8, -0.78, -1.9, 1.62, 0.78); box(b, seat, -1.92, 0.98, -0.68, -1.82, 1.52, 0.68);
    box(b, seat, -0.7, 0.8, -0.62, 0.0, 0.98, 0.62); box(b, seat, -0.82, 0.8, -0.62, -0.7, 1.4, 0.62);
    b.add(beam(V(0.62, 1.1, -0.3), V(0.22, 1.42, -0.3), 0.05), col(dark)); b.add(new THREE.TorusGeometry(0.2, 0.03, 8, 20).rotateY(Math.PI / 2).rotateZ(-0.6), col(dark), M(0.2, 1.44, -0.3));
    for (const z of [-0.62, 0.62]) { b.add(new THREE.CylinderGeometry(0.13, 0.1, 0.2, 16).rotateZ(-Math.PI / 2), col(brass), M(1.72, 1.12, z)); b.add(new THREE.SphereGeometry(0.1, 12, 10), col("#fff3cf"), M(1.82, 1.12, z)); }
    for (const x of [-1.3, 1.35]) for (const z of [-0.85, 0.85]) b.add(new THREE.TorusGeometry(0.53, 0.05, 6, 18, Math.PI).scale(1, 1, 3), col(paint), M(x, 0.48, z));
  });
  g.add(body);
  for (const x of [-1.3, 1.35]) for (const z of [-0.85, 0.85]) {
    const w = group((b) => { b.add(new THREE.TorusGeometry(0.4, 0.075, 10, 26), col("#f0e8d8")); b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 12).rotateX(Math.PI / 2), col("#e6b53c")); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 6; b.add(beam(V(-0.38 * Math.cos(a), -0.38 * Math.sin(a), 0), V(0.38 * Math.cos(a), 0.38 * Math.sin(a), 0), 0.035), col("#a5342a")); } });
    w.position.set(x, 0.475, z); g.add(w);
  }
  return g;
};
export const ROWS = 6, rowY = (i: number) => 1.1 + i * 0.75, rowZ = (i: number) => -7.4 - i * 1.25;
export const grandstand = (b: Batch, x0: number, x1: number) => {
  for (let i = 0; i < ROWS; i++) box(b, i % 2 ? "#c98f58" : "#b97c48", x0, 0, rowZ(i) - 0.75, x1, rowY(i), rowZ(i) + 0.5);
  box(b, "#efe6d4", x0, 0, -6.85, x1, 0.95, -6.7); box(b, "#c8452f", x0, 0.95, -6.9, x1, 1.1, -6.65);
  const zb = rowZ(ROWS) - 0.4, top = 9.2;
  box(b, "#dcc9a4", x0, 0, zb - 0.2, x1, top - 0.6, zb); box(b, "#c8452f", x0 - 0.6, top, zb - 0.6, x1 + 0.6, top + 0.35, -6.2); box(b, "#efe6d4", x0 - 0.6, top - 0.5, -6.35, x1 + 0.6, top, -6.2);
  for (let x = x0; x <= x1; x += 7.5) { cyl(b, "#efe6d4", 0.13, x, 0, top, -6.75); cyl(b, "#8a5a3c", 0.05, x, top + 0.3, top + 2.6, -6.6); const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.5, -0.4); s.lineTo(0, -0.8); b.add(new THREE.ShapeGeometry(s), lam("lk" + ["#e9b430", "#3f6fb5", "#c8452f"][Math.abs(Math.round(x / 7.5)) % 3] + "2s", () => ({ color: ["#e9b430", "#3f6fb5", "#c8452f"][Math.abs(Math.round(x / 7.5)) % 3], side: THREE.DoubleSide })), M(x, top + 2.6, -6.6)); }
};
export const PODS: [number, number][] = [[0, 1.0], [-1.5, 0.7], [1.5, 0.45]];
export const podium = () => group((b) => { PODS.forEach(([x, h], i) => { box(b, ["#e9b430", "#cfd6de", "#c98148"][i], x - 0.74, 0, -0.6, x + 0.74, h, 0.6); box(b, "#efe6d4", x - 0.78, h - 0.1, -0.64, x + 0.78, h, 0.64); }); });
export const well = () => group((b) => {
  const st = ["#b9ab98", "#a89a88", "#c7baa7"];
  for (let y = 0; y < 4; y++) for (let k = 0; k < 12; k++) { const a = ((k + (y % 2) / 2) / 12) * Math.PI * 2; b.add(new THREE.BoxGeometry(0.5, 0.24, 0.24), col(st[(k * 5 + y * 3) % 3]), new THREE.Matrix4().makeRotationY(-a + Math.PI / 2).setPosition(0.95 * Math.cos(a), 0.13 + y * 0.25, 0.95 * Math.sin(a))); }
  b.add(new THREE.CircleGeometry(0.85, 24).rotateX(-Math.PI / 2), col("#23405c"), M(0, 0.7, 0));
  for (const x of [-1.05, 1.05]) box(b, "#7a4f33", x - 0.07, 0, -0.07, x + 0.07, 2.5, 0.07);
  b.add(new THREE.CylinderGeometry(0.08, 0.08, 2.3, 12).rotateZ(Math.PI / 2), col("#8a5a3c"), M(0, 2.0, 0));
  for (const s of [-1, 1]) b.add(beam(V(-1.45, 2.42, s * 0.85), V(1.45, 2.42, s * 0.85), 0.08), col("#a5342a"));
  for (const s of [-1, 1]) b.add(new THREE.BoxGeometry(3.0, 0.07, 1.12).rotateX(s * 0.62).translate(0, 2.78, s * 0.44), col("#c8452f"));
  b.add(beam(V(0.2, 1.99, 0), V(0.2, 1.4, 0), 0.03), col("#e6d3a3")); cyl(b, "#8a5a3c", 0.15, 0.2, 1.1, 1.42, 0, 0.2);
});
export const tortoise = () => {
  const g = new THREE.Group(); g.add(group((b) => {
    b.add(new THREE.SphereGeometry(0.42, 20, 12, 0, 7, 0, Math.PI / 2).scale(1.2, 0.85, 1), col("#7a8f3a"), M(0, 0.16, 0)); b.add(new THREE.CylinderGeometry(0.44, 0.4, 0.09, 20).scale(1.2, 1, 1), col("#c9a94f"), M(0, 0.17, 0));
    for (const [x, y, z] of [[0, 0.52, 0], [0.24, 0.45, 0.16], [-0.24, 0.45, 0.16], [0.02, 0.4, 0.3]]) b.add(new THREE.IcosahedronGeometry(0.09, 0).scale(1, 0.4, 1), col("#5e7030"), M(x, y, z));
    b.add(new THREE.CapsuleGeometry(0.075, 0.22, 6, 12).rotateZ(-0.9), col("#a9b860"), M(0.56, 0.32, 0)); b.add(new THREE.SphereGeometry(0.12, 16, 12).scale(1.2, 1, 1), col("#a9b860"), M(0.7, 0.44, 0));
    for (const z of [-0.07, 0.07]) b.add(new THREE.SphereGeometry(0.025, 8, 8), col("#241726"), M(0.77, 0.49, z * 1.35));
  }));
  for (const [x, z] of [[0.3, 0.3], [-0.32, 0.3], [0.3, -0.3], [-0.32, -0.3]]) { const l = group((b) => cyl(b, "#a9b860", 0.085, 0, -0.2, 0, 0)); l.position.set(x, 0.2, z); g.add(l); }
  return g;
};
export const crate = () => group((b) => { box(b, wood(), -0.7, 0, -0.45, 0.7, 0.55, 0.45, 1.2); for (const y of [0.02, 0.45]) box(b, "#8a5a3c", -0.73, y, -0.48, 0.73, y + 0.08, 0.48); });
export const door = () => group((b) => { box(b, wood(), 0, 0.03, -0.08, 1.85, 3.5, 0.08, 1.5); for (const y of [0.5, 2.7]) box(b, "#3a3540", 0.05, y, -0.12, 1.8, y + 0.16, 0.12); cyl(b, "#e6b53c", 0.06, 1.62, 1.6, 1.74, 0.13); });

export const dustRoad = () => ctex("dustroad", 1024, 1024, (g, r) => {
  g.fillStyle = "#d9b27c"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) { const x = r() * 1024, y = r() * 1024, w = 40 + r() * 130, h = 8 + r() * 20; g.fillStyle = ["#e3c08c", "#cda56d", "#deb885"][Math.floor(r() * 3)]; for (const o of [-1024, 0, 1024]) { g.beginPath(); g.ellipse(x + o, y, w, h, 0, 0, 7); g.fill(); } }
  for (const y of [250, 760]) { g.strokeStyle = "#b98e58"; g.lineWidth = 34; g.beginPath(); for (let x = -20; x <= 1044; x += 16) g.lineTo(x, y + 9 * Math.sin((x / 1024) * Math.PI * 4)); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = "#a57d4c"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 3 + r() * 6, 2 + r() * 4, 0, 0, 7); g.fill(); }
});

// ---------------- drawn cards ----------------
const quadDog = (k: number, u: number): P2 => [Math.sin(u * Math.PI * 2 + k) * 46, Math.max(0, Math.cos(u * Math.PI * 2 + k)) * 26];
/** galloping dog, 500 x 340, nose to the right, feet on y = 320 */
export const drawDog = (p: Pen, u: number) => {
  const by = 176 - 14 * Math.sin(u * Math.PI * 2), brown = "#b9773f";
  [[150, 0.4], [345, 2.6], [170, 0], [365, 2.2]].forEach(([x, k], i) => { const [dx, up] = quadDog(k, u); p.line([[x, by + 34], [x + dx * 0.4 - 8, by + 84], [x + dx, 306 - up]], i < 2 ? "#8c5629" : brown, 20); });
  p.line([[118, by - 6], [70, by - 60], [44, by - 58 - 16 * Math.sin(u * 12.6)]], brown, 17);
  p.ell(248, by, 146, 58, brown); p.ell(280, by + 22, 80, 26, "#e9c08c", 0);
  p.ell(398, by - 62, 62, 50, brown); p.ell(446, by - 44, 36, 24, "#e9c08c"); p.ell(474, by - 56, 11, 9, INK, 0);
  p.poly([[362, by - 96], [318, by - 74], [330, by - 22], [366, by - 52]], "#7a4a26", 10); p.ell(410, by - 74, 7, 10, INK, 0); p.stroke([[396, by - 98], [424, by - 88]], 8);
  p.poly([[430, by - 22], [472, by - 28], [452, by + 2]], "#7a2430", 8); p.line([[368, by - 14], [330, by + 30]], "#c8452f", 13);
};
/** rat, 300 x 300: standing up sniffing (dead = 0) or flat on its back (dead = 1) */
export const drawRat = (p: Pen, dead: number) => {
  const g = "#9a94a8";
  if (dead) {
    p.line([[40, 268], [10, 240], [24, 214]], "#e0a0a8", 7); p.ell(140, 246, 86, 38, g); p.ell(236, 250, 42, 32, g); p.ell(226, 276, 18, 14, "#e0a0a8", 8); p.ell(280, 246, 8, 8, "#e0a0a8", 6);
    for (const x of [90, 122, 160, 190]) p.line([[x, 218], [x + 5, 184], [x + 16, 176]], g, 10); for (const s of [-1, 1]) p.stroke([[238, 244 - 9 * s], [256, 244 + 9 * s]], 6); return;
  }
  p.line([[84, 262], [40, 276], [16, 246]], "#e0a0a8", 7); p.ell(116, 206, 56, 78, g); p.ell(126, 224, 32, 48, "#d3cedd", 0); p.ell(150, 112, 54, 42, g); p.ell(124, 74, 24, 24, "#e0a0a8", 9); p.ell(204, 118, 9, 9, "#e0a0a8", 7);
  p.ell(166, 100, 6, 9, INK, 0); p.line([[150, 180], [184, 172]], g, 10); for (const x of [90, 140]) p.ell(x, 282, 24, 11, "#e0a0a8", 8); for (const y of [-8, 6]) p.stroke([[184, 122 + y], [214, 128 + y * 2.4]], 4);
};
/** poison bottle with a skull label, 220 x 400 */
export const drawPoison = (p: Pen) => {
  p.poly([[84, 74], [136, 74], [136, 118], [186, 162], [186, 376], [34, 376], [34, 162], [84, 118]], "#5e9c5a", 13); p.poly([[50, 172], [66, 172], [66, 360], [50, 360]], "#8cc67f", 0); p.poly([[78, 34], [142, 34], [136, 78], [84, 78]], "#b98354", 11);
  p.poly([[44, 192], [176, 192], [176, 338], [44, 338]], "#fbf3dc", 9);
  for (const s of [-1, 1]) p.line([[110 - 44 * s, 324], [110 + 44 * s, 290]], "#fbf3dc", 9);
  p.ell(110, 246, 38, 34, "#fbf3dc", 9); p.poly([[90, 268], [130, 268], [127, 296], [93, 296]], "#fbf3dc", 8); for (const s of [-1, 1]) p.ell(110 + 15 * s, 246, 10, 11, INK, 0); p.poly([[110, 256], [116, 268], [104, 268]], INK, 0);
};
export const drawEgg = (p: Pen) => { p.ell(100, 112, 62, 80, "#fff6e6", 12); p.ell(78, 82, 14, 22, "#ffffff", 0, 0, 360, 25); };
export const drawBrandy = (p: Pen) => { p.poly([[84, 66], [136, 66], [136, 150], [184, 206], [184, 376], [36, 376], [36, 206], [84, 150]], "#a8551f", 13); p.poly([[52, 216], [68, 214], [68, 360], [52, 360]], "#d98a45", 0); p.poly([[80, 24], [140, 24], [136, 70], [84, 70]], "#c8452f", 11); p.poly([[48, 238], [172, 238], [172, 328], [48, 328]], "#f3e4bd", 9); p.ell(110, 283, 26, 26, "#e9b430", 7); };
export const drawApple = (p: Pen) => { p.ell(100, 116, 66, 62, "#e2453c", 12); p.ell(76, 96, 12, 18, "#f7a08f", 0, 0, 360, 25); p.stroke([[100, 58], [110, 26]], 10); p.poly([[112, 44], [150, 24], [160, 44], [130, 58]], "#6aab4f", 8); };
export const drawWreath = (p: Pen) => { for (let i = 0; i < 17; i++) { const a = -1.25 + (i / 16) * (Math.PI + 2.5) + 0, x = 200 + 128 * Math.cos(a), y = 170 + 92 * Math.sin(a); p.ell(x, y, 36, 17, i % 2 ? "#5d9a45" : "#7ab85a", 8, 0, 360, (a * 180) / Math.PI + 60); } p.poly([[170, 252], [230, 252], [250, 316], [200, 286], [150, 316]], "#e9b430", 8); };
export const drawMedal = (p: Pen) => { p.poly([[40, 10], [92, 10], [128, 120], [92, 134]], "#3f6fb5", 9); p.poly([[160, 10], [108, 10], [72, 120], [108, 134]], "#c8452f", 9); p.ell(100, 184, 62, 62, "#ffcf3f", 12); p.ell(100, 184, 40, 40, "#ffe28a", 6); p.ell(82, 166, 9, 13, "#ffffff", 0, 0, 360, 30); };
/** snapped finish ribbon streaming back from the chest, 600 x 200 */
export const drawRibbon = (p: Pen, u: number) => { for (const s of [-1, 1]) { const pts: P2[] = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push([570 - 520 * k, 100 + s * 46 * k ** 0.7 + 22 * k * Math.sin(k * 9 - u * Math.PI * 2 + s)]); } p.line(pts, "#f4efe2", 20); } };
export const drawHat = (p: Pen) => { p.poly([[60, 44], [140, 44], [142, 100], [58, 100]], "#efd796", 10); p.poly([[58, 78], [142, 78], [142, 98], [58, 98]], "#c0353a", 0); p.ell(100, 104, 84, 14, "#efd796", 10); };
