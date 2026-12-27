// Models and drawn cards for the duck short: container ship, sea sheet, mountains, lighthouse, 1990s computer, globe, bottles...
import * as THREE from "three";
import { Batch, V, lam } from "../bridge/build";
import { ctex } from "../bridge/paint";
import { LOOK } from "../bridge/lights";
import { waterFar, waterNear } from "../bridge/paint";
import { LFB, untone } from "../bridge/shade";
import { INK, Pen } from "../bridge/toon";
import { WCOL, WDECL } from "../lake/world";
import { M, box, cyl, group, col, wood, beam } from "../sweden/props";
import type { P2 } from "../common/cast";
import { hh } from "../common/cast";
export { M, box, cyl, group, col, wood, beam };

// ---------------- water ----------------
export type WaterU = Record<string, { value: any }>;
export const waterMat = () => {
  const c = LOOK.day.water, C = (h: string) => ({ value: untone(h) }), wN = waterNear(), wF = waterFar();
  for (const t of [wN, wF]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; t.needsUpdate = true; }
  const U: WaterU = { wNearC: C(c.near), wMidC: C(c.mid), wFarC: C(c.far), wCrest: C(c.crest), wTrough: C(c.trough), wGlint: C(c.glint), wShade: { value: new THREE.Vector3(...c.shade) }, wNearTex: { value: wN }, wFarTex: { value: wF }, wFlow: { value: new THREE.Vector2() }, wSwirl: { value: 0 }, wAng: { value: 0 }, wScale: { value: 1 }, wFoam: { value: 99 } };
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", WDECL + "\nuniform float wFoam;").replace("#include <map_fragment>", WCOL + `
  { float fm = vWP.y + 0.35 * sin(vWP.x * 1.7 + 1.3 * sin(vWP.z * 1.1)) + 0.25 * sin(vWP.z * 2.3 + vWP.x); diffuseColor.rgb = mix(diffuseColor.rgb, wGlint * 0.85, smoothstep(wFoam, wFoam + 0.12, fm)); }`)
      .replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
  float wl = 0.62 + 0.46 * smoothstep(0.45, 1.0, abs(dot(geometryNormal, directionalLights[0].direction)) + 0.25);
  reflectedLight.directDiffuse = diffuseColor.rgb * mix(wShade, vec3(1.0), sunVis) * wl; reflectedLight.indirectDiffuse = vec3(0.0);`);
  };
  m.customProgramCacheKey = () => "duckWater1"; return { m, U };
};
const SEA = { day: { ...LOOK.day.water }, storm: { near: "#2f6f8f", mid: "#29567f", far: "#4a5f84", crest: "#7fb6c9", trough: "#1c3658", glint: "#eef6fa" }, ice: { near: "#2f9fc0", mid: "#3a8dbd", far: "#8fbcdc", crest: "#bfeaf2", trough: "#2a6a9c", glint: "#ffffff" } };
export const tintSea = (U: WaterU, k: keyof typeof SEA) => { const c = SEA[k]; for (const [u, n] of [["wNearC", "near"], ["wMidC", "mid"], ["wFarC", "far"], ["wCrest", "crest"], ["wTrough", "trough"], ["wGlint", "glint"]] as const) untone(c[n], U[u].value); };
/** square sea sheet, fine in the middle and stretched to the horizon; reshaped every frame by y(x, z) */
export class Sea {
  mesh: THREE.Mesh; private ax: number[] = [];
  constructor(mat: THREE.Material, private n = 190) {
    for (let i = 0; i < n; i++) { const u = (2 * i) / (n - 1) - 1; this.ax.push(Math.sign(u) * (34 * Math.abs(u) + 1000 * Math.abs(u) ** 9)); }
    const g = new THREE.BufferGeometry(), idx: number[] = []; for (const [k, s] of [["position", 3], ["normal", 3], ["uv", 2]] as const) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * n * s), s));
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    g.setIndex(idx); this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true;
  }
  set(y: (x: number, z: number) => number, cz = 0) {
    const n = this.n, P = this.mesh.geometry.attributes.position.array as Float32Array, N = this.mesh.geometry.attributes.normal.array as Float32Array;
    // rows run along z, columns along x (winding faces up)
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const o = (i * n + j) * 3, x = this.ax[j], z = this.ax[i] + cz, k = Math.exp(-((x * x + (z - cz) ** 2) / 9000)); P[o] = x; P[o + 1] = y(x, z) * k; P[o + 2] = z; const e = 0.2, dx = ((y(x + e, z) - y(x - e, z)) / (2 * e)) * k, dz = ((y(x, z + e) - y(x, z - e)) / (2 * e)) * k, l = Math.hypot(1, dx, dz); N[o] = -dx / l; N[o + 1] = 1 / l; N[o + 2] = -dz / l; }
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.normal.needsUpdate = true;
  }
}

// ---------------- the ship ----------------
export const CARGO = ["#d8463a", "#f0b93a", "#3f7fc4", "#5fae9a", "#e07a46", "#8a68b8", "#efe6d2", "#4f9a5a"];
export const containerBox = (b: Batch, c: string, x: number, y: number, z: number, L = 2.4, H = 1.05, W = 1.05) => { box(b, c, x - L / 2, y, z - W / 2, x + L / 2, y + H, z + W / 2); const n = 7; for (let i = 0; i <= n; i++) for (const s of [-1, 1]) box(b, "#" + new THREE.Color(c).multiplyScalar(0.7).getHexString(), x - L / 2 + (i * L) / n - 0.03, y + 0.08, z + (s * W) / 2 - 0.02, x - L / 2 + (i * L) / n + 0.03, y + H - 0.08, z + (s * W) / 2 + 0.02); };
export const ship = () => group((b) => {
  const s = new THREE.Shape(); s.moveTo(-13, -2.9); s.lineTo(8, -2.9); s.quadraticCurveTo(12.5, -2.4, 15, 0); s.quadraticCurveTo(12.5, 2.4, 8, 2.9); s.lineTo(-13, 2.9); s.closePath();
  const ex = (y0: number, y1: number, c: string, k = 1) => b.add(new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }).scale(k, k, 1).rotateX(-Math.PI / 2).translate(0, y0, 0), col(c));
  ex(-2.6, 0.2, "#b8402f", 0.97); ex(0.2, 2.2, "#2f4a72"); ex(2.2, 2.34, "#f2ead8", 1.01);
  for (let i = 0; i < 7; i++) for (let k = 0; k < 4; k++) for (let y = 0; y < 3; y++) { if (k === 3 && y > 0) continue; containerBox(b, CARGO[(i * 3 + k * 5 + y * 2) % 8], -6.6 + i * 2.5, 2.34 + y * 1.08, -1.95 + k * 1.1); }
  box(b, "#f7f1e2", -12, 2.3, -2.5, -8.6, 7.4, 2.5); box(b, "#f7f1e2", -12.3, 7.4, -3.1, -8.3, 8.7, 3.1); box(b, "#2a3b52", -8.32, 7.7, -2.8, -8.25, 8.4, 2.8); for (const z of [-3.12, 3.08]) box(b, "#2a3b52", -12, 7.7, z, -8.6, 8.4, z + 0.05);
  for (let y = 0; y < 3; y++) for (let k = 0; k < 4; k++) { box(b, "#8fc4de", -8.62, 3.2 + y * 1.35, -2 + k * 1.1, -8.55, 3.9 + y * 1.35, -1.35 + k * 1.1); if (k < 3) box(b, "#8fc4de", -11.6 + k * 1.05, 3.2 + y * 1.35, 2.48, -11 + k * 1.05, 3.9 + y * 1.35, 2.55); }
  cyl(b, "#c8452f", 0.7, -11.2, 8.7, 10.6, 0); cyl(b, "#2a2a36", 0.74, -11.2, 10.2, 10.7, 0); cyl(b, "#f2ead8", 0.09, 12.4, 2.3, 5.2, 0); cyl(b, "#f2ead8", 0.09, -9.2, 8.7, 11.5, 0);
});
/** one big container: back wall, floor, sides, roof; children 1 and 2 are the doors at the +z end */
export const bigBox = () => {
  const g = new THREE.Group(), c = "#d8463a", d = "#a5322a"; g.add(group((b) => { box(b, c, -1.6, 0, -6, 1.6, 0.14, 0); box(b, c, -1.6, 2.9, -6, 1.6, 3.04, 0); for (const s of [-1, 1]) { box(b, c, s * 1.53 - 0.07, 0, -6, s * 1.53 + 0.07, 3, 0); for (let i = 0; i < 11; i++) box(b, d, s * 1.62 - 0.05, 0.15, -5.8 + i * 0.54, s * 1.62 + 0.05, 2.9, -5.6 + i * 0.54); } box(b, "#4a2430", -1.5, 0.1, -5.9, 1.5, 2.9, -5.8); }));
  for (const s of [-1, 1]) { const o = group((b) => { box(b, c, Math.min(0, -s * 1.55), 0.08, -0.06, Math.max(0, -s * 1.55), 2.96, 0.06); for (const k of [0.45, 1.05]) cyl(b, "#cfd6de", 0.045, -s * k, 0.15, 2.9, 0.1); }); o.position.set(s * 1.58, 0, 0.02); g.add(o); }
  return g;
};

// ---------------- places ----------------
export const mountain = (b: Batch, x: number, z: number, r: number, h: number, i: number) => {
  const g = new THREE.ConeGeometry(r, h, 9, 5); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k), a = Math.atan2(p.getZ(k), p.getX(k)), j = y < h * 0.45 ? 0.86 + 0.28 * hh(Math.round(a * 9), i + Math.round(y)) : 1; p.setX(k, p.getX(k) * j); p.setZ(k, p.getZ(k) * j); } g.computeVertexNormals();
  b.add(g, col(["#6f7fa6", "#7f8db0", "#657a9c"][i % 3]), M(x, h / 2 - 1, z)); b.add(new THREE.ConeGeometry(r * 0.44, h * 0.42, 9).rotateY(0.1), col("#f7f9ff"), M(x, h * 0.8 - 0.98, z));
};
export const lighthouse = (b: Batch, x: number, z: number, y: number) => {
  for (let i = 0; i < 5; i++) { const r0 = 1.55 - i * 0.16; b.add(new THREE.CylinderGeometry(r0 - 0.16, r0, 1.7, 24), col(i % 2 ? "#d8403a" : "#fbf7ee"), M(x, y + 0.85 + i * 1.7, z)); }
  cyl(b, "#33313c", 1.25, x, y + 8.5, y + 8.7, z); cyl(b, "#ffe9a0", 0.6, x, y + 8.7, y + 9.9, z); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; cyl(b, "#33313c", 0.045, x + 0.66 * Math.cos(a), y + 8.7, y + 9.9, z + 0.66 * Math.sin(a)); } b.add(new THREE.ConeGeometry(0.95, 0.9, 20), col("#d8403a"), M(x, y + 10.35, z)); box(b, "#4f8a6a", x - 0.4, y, z + 1.4, x + 0.4, y + 1.5, z + 1.62);
};
export const rock = (b: Batch, x: number, y: number, z: number, r: number, i: number, c = "#8d8a94") => b.add(new THREE.IcosahedronGeometry(r, 1).scale(1.2, 0.75, 1).rotateY(i), col(c), M(x, y, z));
export const floe = (b: Batch, x: number, z: number, r: number, i: number, h = 0.5) => { b.add(new THREE.CylinderGeometry(r, r * 0.92, h, 7 + (i % 3)).rotateY(i).scale(1.15, 1, 0.9), col("#a9d4ee"), M(x, h * 0.1, z)); b.add(new THREE.CylinderGeometry(r * 0.99, r, 0.12, 7 + (i % 3)).rotateY(i).scale(1.15, 1, 0.9), col("#fbfdff"), M(x, h * 0.6 + 0.04, z)); };
export const computer = () => group((b) => {
  const c = "#e6dcc4", d = "#cbbfa3"; box(b, c, -0.95, 1.0, -0.55, 0.95, 1.3, 0.45); for (let i = 0; i < 2; i++) box(b, "#4a4652", 0.15, 1.08 + i * 0.1, 0.44, 0.8, 1.12 + i * 0.1, 0.47); box(b, "#6fcf6a", -0.8, 1.1, 0.44, -0.7, 1.16, 0.47);
  box(b, d, -0.4, 1.3, -0.35, 0.4, 1.38, 0.3); box(b, c, -0.85, 1.38, -0.2, 0.85, 2.72, 0.4); box(b, d, -0.62, 1.5, -0.75, 0.62, 2.6, -0.2); box(b, "#3a3646", -0.7, 1.53, 0.39, 0.7, 2.58, 0.41);
  box(b, c, -0.75, 1.0, 0.6, 0.75, 1.07, 1.0); for (let y = 0; y < 3; y++) for (let x = 0; x < 11; x++) box(b, "#fbf7ee", -0.69 + x * 0.126, 1.07, 0.64 + y * 0.115, -0.59 + x * 0.126, 1.1, 0.73 + y * 0.115);
});
export const deskModel = () => group((b) => { box(b, wood(), -2.0, 0.88, -0.75, 2.0, 1.0, 1.1, 1.5); box(b, "#9c6644", -1.4, 0.0, 0.82, 1.4, 0.88, 0.9); for (const x of [-1.9, 1.35]) box(b, "#8a5a3c", x, 0, -0.65, x + 0.55, 0.88, 0.98); for (const y of [0.12, 0.5]) for (const x of [-1.63, 1.63]) { box(b, "#a5704c", x - 0.22, y, 0.97, x + 0.22, y + 0.3, 1.01); box(b, "#e6b53c", x - 0.06, y + 0.13, 1.0, x + 0.06, y + 0.18, 1.04); } });
export const bottle = (b: Batch, x: number, y: number, z: number, s = 1) => { b.add(new THREE.CylinderGeometry(0.11 * s, 0.11 * s, 0.34 * s, 14), col("#5fae8a"), M(x, y + 0.17 * s, z)); b.add(new THREE.CylinderGeometry(0.045 * s, 0.1 * s, 0.13 * s, 14), col("#5fae8a"), M(x, y + 0.4 * s, z)); b.add(new THREE.CylinderGeometry(0.045 * s, 0.045 * s, 0.1 * s, 12), col("#5fae8a"), M(x, y + 0.5 * s, z)); b.add(new THREE.CylinderGeometry(0.05 * s, 0.045 * s, 0.08 * s, 12), col("#c99a5f"), M(x, y + 0.58 * s, z)); box(b, "#fff6dc", x - 0.07 * s, y + 0.07 * s, z + 0.1 * s, x + 0.07 * s, y + 0.27 * s, z + 0.12 * s); };
export const bottleObj = () => group((b) => bottle(b, 0, -0.2, 0, 1.3));
export const pedestal = () => group((b) => { cyl(b, "#efe6d2", 0.62, 0, 0, 0.12, 0); cyl(b, "#fbf7ee", 0.44, 0, 0.12, 1.0, 0); cyl(b, "#efe6d2", 0.62, 0, 1.0, 1.12, 0); b.add(new THREE.SphereGeometry(1, 24, 14).scale(0.62, 0.15, 0.5), col("#8a2f6a"), M(0, 1.24, 0)); for (const x of [-0.58, 0.58]) b.add(new THREE.SphereGeometry(0.07, 10, 8), col("#ffd23c"), M(x, 1.24, 0.2)); });
/** globe texture: our own rough continents, lon -180..180 by lat 90..-90 */
const LAND: P2[][] = [
  [[-168, 66], [-150, 71], [-125, 70], [-95, 72], [-82, 66], [-94, 58], [-80, 52], [-78, 62], [-64, 58], [-56, 51], [-66, 45], [-75, 38], [-81, 26], [-90, 30], [-97, 22], [-85, 12], [-105, 20], [-116, 32], [-124, 42], [-132, 55], [-152, 59], [-166, 56]],
  [[-80, 8], [-60, 9], [-36, -7], [-42, -23], [-64, -42], [-70, -54], [-74, -38], [-71, -18], [-81, -4]], [[-50, 60], [-32, 68], [-20, 76], [-32, 83], [-60, 82], [-70, 77], [-54, 70]],
  [[-10, 36], [-9, 44], [0, 48], [8, 55], [6, 60], [14, 68], [28, 71], [60, 69], [100, 77], [140, 73], [179, 68], [162, 58], [142, 53], [130, 42], [121, 30], [108, 20], [104, 2], [95, 18], [88, 22], [78, 8], [70, 22], [55, 26], [44, 13], [35, 30], [27, 38], [14, 40], [4, 43]],
  [[-16, 15], [-10, 32], [10, 37], [32, 31], [44, 11], [51, 11], [40, -4], [34, -24], [20, -34], [12, -16], [9, 4], [-8, 5]], [[114, -22], [131, -12], [143, -12], [153, -27], [146, -38], [116, -34]], [[-24, 64], [-14, 66], [-15, 63]], [[-5, 50], [1, 52], [-3, 58], [-6, 55]]];
export const globeTex = () => ctex("dkglobe", 2048, 1024, (g) => {
  const X = (l: number) => ((l + 180) / 360) * 2048, Y = (l: number) => ((90 - l) / 180) * 1024; g.fillStyle = "#2f8fc4"; g.fillRect(0, 0, 2048, 1024);
  g.lineJoin = "round"; for (const poly of LAND) { g.beginPath(); poly.forEach(([a, b], i) => (i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b)))); g.closePath(); g.lineWidth = 26; g.strokeStyle = "#7ddfe8"; g.stroke(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#79b85a"; g.fill(); }
  g.fillStyle = "#fbfdff"; g.strokeStyle = "#a9d4ee"; g.lineWidth = 12; g.beginPath(); g.moveTo(-20, -20); for (let x = -20; x <= 2070; x += 20) g.lineTo(x, Y(77 + 3 * Math.sin((x / 2048) * PI2 * 5) + 1.6 * Math.sin((x / 2048) * PI2 * 13))); g.lineTo(2070, -20); g.closePath(); g.fill(); g.stroke();
});
const PI2 = Math.PI * 2;
/** see-through ice: pale blue with white glints and a few cracks */
export const iceTex = () => ctex("dkice", 512, 320, (g) => {
  g.clearRect(0, 0, 512, 320); g.fillStyle = "rgba(120,200,240,0.24)"; g.fillRect(0, 0, 512, 320); g.fillStyle = "rgba(255,255,255,0.4)"; for (const [x, w] of [[40, 44], [104, 16], [380, 30]]) { g.beginPath(); g.moveTo(x + 90, 0); g.lineTo(x + 90 + w, 0); g.lineTo(x + w - 40, 320); g.lineTo(x - 40, 320); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 5; g.lineJoin = "round"; for (const c of [[[470, 0], [440, 60], [462, 100], [430, 150]], [[0, 230], [50, 244], [70, 280], [120, 290]], [[250, 320], [262, 280], [240, 250]]]) { g.beginPath(); c.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } g.lineWidth = 12; g.strokeRect(4, 4, 504, 312);
});

// ---------------- drawn cards ----------------
/** cardboard packet backing: k = 0 crisp .. 1 mush */
export const drawPack = (p: Pen, k: number) => {
  const n = 40, pts: P2[] = [], w = 330, h = 250; for (let i = 0; i <= n; i++) { const u = i / n, x = -w + 2 * w * u; pts.push([400 + x * (1 - 0.1 * k), 300 - h + 210 * k * k + k * (46 * Math.sin(u * 17) + 30 * Math.sin(u * 41)) + 90 * k * Math.abs(x / w) ** 2]); }
  for (let i = 0; i <= n; i++) { const u = i / n, x = w - 2 * w * u; pts.push([400 + x * (1 + 0.14 * k), 300 + h + k * (20 * Math.sin(u * 23) + 14)]); }
  const c = "#" + new THREE.Color("#d9a869").lerp(new THREE.Color("#9c7448"), k).getHexString(); p.poly(pts, c, 14);
  p.clip(pts, () => { for (let i = 0; i < 16; i++) p.stroke([[60, 80 + i * 32 + 130 * k], [740, 72 + i * 32 + 130 * k + 40 * k * Math.sin(i)]], 5, "rgba(120,80,40,0.28)"); if (k < 0.5) { p.ell(400, 100, 70, 24, "#ffffff", 10); } for (let i = 0; i < 9 * k; i++) p.ell(120 + i * 74, 330 + 40 * Math.sin(i * 2), 26 + 18 * k, 34 * k + 8, "#7d5a38", 0); });
};
export const drawMagnifier = (p: Pen) => { p.line([[270, 270], [390, 392]], "#8a5a3c", 40); p.ell(170, 170, 128, 128, "rgba(215,242,255,0.28)", 34); p.ell(170, 170, 128, 128, null, 12); p.arc(170, 170, 94, 94, 200, 250, 14, "#ffffff"); p.g.lineWidth = 16; p.ell(170, 170, 138, 138, null, 10); };
export const drawBubble = (p: Pen) => { p.ell(60, 60, 44, 44, "rgba(205,242,255,0.55)", 8); p.arc(60, 60, 26, 26, 190, 260, 8, "#ffffff"); };
/** what the computer shows: green ocean lines slowly turning; u = 0..1 lap; hit = blinking landfall spot */
export const drawScreen = (p: Pen, u: number, hit: number) => {
  const g = p.g; g.fillStyle = "#0f3a3c"; g.fillRect(0, 0, 560, 420); g.lineCap = "round";
  for (let r = 1; r <= 5; r++) for (let i = 0; i < 4; i++) { const a = u * PI2 + i * (PI2 / 4) + r * 0.5, pts: P2[] = []; for (let k = 0; k <= 12; k++) pts.push([280 + r * 34 * Math.cos(a + k * 0.09), 214 + r * 24 * Math.sin(a + k * 0.09)]); p.stroke(pts, 9, "#4fe08a"); const [x, y] = pts[12]; p.ell(x, y, 10, 10, "#c8ffd6", 0); }
  p.poly([[0, 0], [120, 0], [92, 90], [58, 170], [70, 250], [0, 320]], "#2f8a5a", 8); p.poly([[560, 0], [380, 0], [430, 60], [486, 140], [470, 240], [512, 330], [560, 380]], "#2f8a5a", 8);
  if (hit > 0) { p.ell(478, 178, 26 + 14 * hit, 26 + 14 * hit, null, 0); p.arc(478, 178, 24 + 20 * hit, 24 + 20 * hit, 0, 360, 9, "#ffd23c"); p.ell(478, 178, 13, 13, "#ff6a4a", 6); }
};
export const drawPacificMap = (p: Pen) => { p.poly([[14, 14], [886, 14], [886, 586], [14, 586]], "#bfe3f2", 16); p.poly([[14, 14], [250, 14], [210, 120], [150, 190], [190, 300], [120, 400], [14, 420]], "#f0d9a0", 9); p.poly([[886, 14], [560, 14], [600, 90], [690, 150], [660, 290], [740, 420], [800, 586], [886, 586]], "#a8cf7f", 9); for (let i = 0; i < 16; i += 2) { const a = 0.4 + i * 0.36; p.stroke([[430 + 150 * Math.cos(a), 330 + 96 * Math.sin(a)], [430 + 150 * Math.cos(a + 0.36), 330 + 96 * Math.sin(a + 0.36)]], 9, "#e2453c"); } };
export const drawLightning = (p: Pen) => { p.poly([[190, 10], [90, 260], [160, 250], [70, 480], [130, 470], [60, 780], [250, 400], [180, 412], [280, 200], [206, 212], [280, 10]], "#fff7c4", 12); };
export const drawShades = (p: Pen) => { p.stroke([[20, 46], [380, 46]], 16); for (const x of [108, 292]) { p.poly([[x - 74, 40], [x + 74, 40], [x + 62, 118], [x, 138], [x - 62, 118]], "#241726", 10); p.stroke([[x - 40, 62], [x - 14, 62]], 11, "#8f95c3"); } };
export const drawSun = (p: Pen, u: number) => { for (let i = 0; i < 12; i++) { const a = (i / 12) * PI2 + u; p.poly([[250 + 160 * Math.cos(a - 0.13), 250 + 160 * Math.sin(a - 0.13)], [250 + 234 * Math.cos(a), 250 + 234 * Math.sin(a)], [250 + 160 * Math.cos(a + 0.13), 250 + 160 * Math.sin(a + 0.13)]], "#ffb42e", 10); } p.ell(250, 250, 138, 138, "#ffd84a", 14); };
export const drawPorthole = (p: Pen, u: number) => { p.ell(250, 250, 226, 226, "#8fcdf0", 16); const c: P2[] = []; for (let i = 0; i <= 48; i++) { const a = (i / 48) * PI2; c.push([250 + 218 * Math.cos(a), 250 + 218 * Math.sin(a)]); } p.clip(c, () => { const w: P2[] = [[0, 520]]; for (let x = 0; x <= 500; x += 20) w.push([x, 290 + 16 * Math.sin(x / 40 + u * PI2)]); p.poly([...w, [500, 520]], "#22a7b6", 10); p.ell(150, 130, 60, 24, "#ffffff", 0); p.ell(190, 116, 44, 26, "#ffffff", 0); }); p.arc(250, 250, 226, 226, 0, 360, 44, INK); p.arc(250, 250, 226, 226, 0, 360, 26, "#e6b53c"); };
export const drawFlake = (p: Pen) => p.ell(20, 20, 14, 14, "#ffffff", 0);
export const drawPhone = (p: Pen) => { p.line([[40, 60], [70, 34], [150, 34], [180, 60]], "#e2453c", 34); p.ell(44, 76, 26, 22, "#e2453c", 10); p.ell(176, 76, 26, 22, "#e2453c", 10); };
export const drawWatch = (p: Pen, u: number) => { p.poly([[86, 6], [114, 6], [114, 40], [86, 40]], "#cfd6de", 9); p.ell(100, 116, 78, 78, "#fffaf0", 14); const a = u * PI2 - Math.PI / 2; p.stroke([[100, 116], [100 + 54 * Math.cos(a), 116 + 54 * Math.sin(a)]], 10, "#e2453c"); p.dot(100, 116, 9); };
