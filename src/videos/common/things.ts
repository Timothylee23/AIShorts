// Drawn cards and small models shared by the animal shorts.
import * as THREE from "three";
import { Batch, V } from "../bridge/build";
import { INK, Pen } from "../bridge/toon";
import { P2, hh } from "./cast";
import { ell } from "./critters";
import { M, beam, box, col, cyl, group, wood } from "../marathon/props";
import { spruce } from "../sweden/props";
import { mountain } from "../ducks/props";
import type { Mood, Shot } from "./base";
import { DAWNY, DAY, DUSK, NIGHT, SOFT } from "./timing";
export { M, beam, box, col, cyl, group, wood, V, INK };
export type { Batch, P2 };
const PI = Math.PI;
const mk = (mood: Mood) => (set: string, blur = 0, az = 130) => ({ set, dawn: 1, mood, az, blur });
export const day = mk(DAY), soft = mk(SOFT), dusk = mk(DUSK), night = mk(NIGHT), morn = mk(DAWNY);
export type { Shot };

// ---------------- drawing helpers ----------------
export const txt = (p: Pen, s: string, x: number, y: number, size: number, c = INK, font = "900") => { const g = p.g; g.save(); g.font = `${font} ${size}px "Arial Black", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
export const rect = (p: Pen, x0: number, y0: number, x1: number, y1: number, c: string, ol = 12) => p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, ol);
export const at = (p: Pen, x: number, y: number, s: number, fn: (p: Pen) => void) => { p.g.save(); p.g.translate(x, y); p.g.scale(s, s); fn(p); p.g.restore(); };
/** front-view faces about 200 wide, centred on 0,0 */
export const dogFace = (p: Pen, c = "#b9783f", d = "#7d4c28") => { p.ell(0, 0, 78, 74, c, 12); for (const s of [-1, 1]) p.ell(s * 82, 6, 28, 58, d, 11, 0, 360, s * -14); p.ell(0, -36, 13, 40, "#fff3dc", 0); p.ell(0, 34, 44, 36, "#fff3dc", 8); p.ell(0, 14, 17, 13, INK, 0); for (const s of [-1, 1]) p.ell(s * 34, -14, 9, 13, INK, 0); p.stroke([[-20, 42], [0, 50], [20, 42]], 7); };
export const catFace = (p: Pen, c = "#f0a04a", d = "#d47f2e", lids = 0) => { for (const s of [-1, 1]) p.poly([[s * 78, -26], [s * 74, -104], [s * 22, -66]], c, 12); p.ell(0, 0, 88, 76, c, 12); for (const x of [-22, 0, 22]) p.stroke([[x, -70], [x, -46]], 9, d); for (const s of [-1, 1]) { p.ell(s * 36, -8, 21, 23, "#ffffff", 7); p.ell(s * 34, -4, 9, 14, INK, 0); if (lids) p.poly([[s * 36 - 26, -36], [s * 36 + 26, -36], [s * 36 + 26, -36 + 28 * lids], [s * 36 - 26, -36 + 28 * lids]], c, 6); for (const y of [16, 30]) p.stroke([[s * 46, y], [s * 112, y + (y - 24) * 1.4]], 5); } p.ell(0, 20, 11, 8, "#f08a94", 6); p.stroke([[-20, 36], [-6, 40], [0, 30], [6, 40], [20, 36]], 7); };
export const drawPaper = (p: Pen, title: string, pic: (p: Pen) => void) => { rect(p, 16, 16, 484, 624, "#fbf4e2", 14); txt(p, title, 250, 78, title.length > 9 ? 56 : 74); p.stroke([[44, 126], [456, 126]], 8); rect(p, 70, 156, 430, 420, "#dfe9ee", 9); p.g.save(); p.g.translate(250, 292); pic(p); p.g.restore(); for (let i = 0; i < 5; i++) p.stroke([[52, 462 + i * 30], [448 - (i % 3) * 40, 462 + i * 30]], 10, "#b7b0a4"); };
export const drawEnvelope = (p: Pen, c = "#fffaf0") => { rect(p, 14, 20, 286, 190, c, 12); p.stroke([[20, 26], [150, 118], [280, 26]], 9); rect(p, 226, 128, 266, 172, "#e2453c", 6); };
export const drawCalendar = (p: Pen, top: string, n: string) => { rect(p, 20, 30, 300, 330, "#fffaf0", 13); rect(p, 20, 30, 300, 110, "#e2453c", 13); txt(p, top, 160, 72, 46, "#ffffff"); txt(p, n, 160, 218, n.length > 2 ? 96 : 140); for (const x of [90, 230]) p.line([[x, 14], [x, 48]], "#8f98a3", 12); };
export const drawBone = (p: Pen) => { p.line([[60, 60], [200, 60]], "#fffaf0", 30); for (const [x, y] of [[50, 42], [50, 78], [210, 42], [210, 78]]) p.ell(x, y, 21, 21, "#fffaf0", 9); p.line([[60, 60], [200, 60]], "#fffaf0", 22, false); };
export const drawKey = (p: Pen) => { p.ell(70, 80, 46, 46, "#ffcf3f", 12); p.ell(70, 80, 18, 18, "#fff6d8", 8); p.line([[116, 80], [270, 80]], "#ffcf3f", 20); p.line([[230, 84], [230, 122]], "#ffcf3f", 17); p.line([[264, 84], [264, 116]], "#ffcf3f", 17); };
export const drawWreath = (p: Pen) => { for (let i = 0; i < 18; i++) { const a = (i / 18) * PI * 2; p.ell(150 + 92 * Math.cos(a), 150 + 92 * Math.sin(a), 32, 22, i % 2 ? "#5f9a4c" : "#7ab55c", 8, 0, 360, (a * 180) / PI + 60); } for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2 + 0.3; p.ell(150 + 92 * Math.cos(a), 150 + 92 * Math.sin(a), 15, 15, "#e2453c", 7); } p.poly([[118, 236], [150, 252], [182, 236], [196, 286], [150, 266], [104, 286]], "#ffd23c", 9); };
export const drawFlame = (p: Pen, u: number) => { const w = 14 * Math.sin(u * PI * 2); p.poly([[100, 290], [30, 240], [24, 170], [70, 110], [84 + w, 30], [130, 90], [160 - w, 70], [186, 170], [176, 244]], "#ff8a3c", 12); p.poly([[104, 280], [64, 236], [70, 180], [106 - w, 116], [142, 180], [146, 240]], "#ffd84a", 0); };
export const drawFlake = (p: Pen) => p.ell(20, 20, 13, 13, "#ffffff", 4);
export const drawZ = (p: Pen) => { p.stroke([[26, 30], [94, 30], [26, 104], [94, 104]], 24); p.stroke([[26, 30], [94, 30], [26, 104], [94, 104]], 11, "#ffffff"); };
export const drawCash = (p: Pen) => { rect(p, 12, 16, 288, 144, "#8fc987", 11); p.ell(150, 80, 40, 40, "#d9f0cf", 8); txt(p, "$", 150, 82, 58); };
export const drawBalloon = (p: Pen, s: string, tail: -1 | 1 = -1, size = 84) => { p.poly([[60, 24], [540, 24], [580, 60], [580, 200], [540, 236], ...((tail < 0 ? [[230, 236], [130, 316], [150, 236]] : [[450, 236], [470, 316], [370, 236]]) as P2[]), [60, 236], [20, 200], [20, 60]], "#ffffff", 14); txt(p, s, 300, 132, size); };
export const drawStamp = (p: Pen, s: string, c = "#d8353f") => { p.poly([[20, 20], [580, 20], [580, 180], [20, 180]], null, 30); p.stroke([[20, 20], [580, 20], [580, 180], [20, 180], [20, 20]], 18, c); txt(p, s, 300, 104, s.length > 8 ? 86 : 110, c); };
/** falling snow or rain over the whole view, in front of z */
export const fall = (c: { f: number; pic: (k: string, w: number, h: number, d: (p: Pen) => void, x: number, y: number, z: number, s: number, r?: number) => void }, cx: number, cz: number, n = 46, kind: "snow" | "rain" = "snow", w = 9, h = 7) => { for (let i = 0; i < n; i++) { const v = kind === "snow" ? 0.35 + 0.3 * hh(i, 1) : 1.6 + 0.6 * hh(i, 1), y = h * (1 - ((c.f / 30) * v + hh(i, 2)) % 1), x = cx + (hh(i, 3) - 0.5) * w + (kind === "snow" ? 0.3 * Math.sin(c.f / 18 + i) : 0.15 * y), z = cz + 5 * hh(i, 4); if (kind === "snow") c.pic("flk", 40, 40, drawFlake, x, y, z, 0.1 + 0.08 * hh(i, 5)); else c.pic("rn", 24, 120, (p) => p.stroke([[12, 8], [12, 112]], 9, "#cfe6f4"), x, y, z, 0.06, -0.15); } };

// ---------------- small models ----------------
export const poles = (b: Batch, x0: number, x1: number, z: number, gap = 7) => { for (let x = x0; x <= x1; x += gap) { cyl(b, "#8a6448", 0.11, x, 0, 5.2, z); box(b, "#8a6448", x - 0.7, 4.6, z - 0.06, x + 0.7, 4.74, z + 0.06); for (const s of [-0.6, 0.6]) b.add(beam(V(x + s, 4.8, z), V(x + s + gap, 4.8, z), 0.018), col("#4a4652")); } };
export const pines = (b: Batch, n: number, z: number, seed: number, w = 60, h = 5) => { for (let i = 0; i < n; i++) spruce(b, (hh(i, seed) - 0.5) * w, z - 14 * hh(i, seed + 1), h * (0.8 + 0.6 * hh(i, seed + 2)), i); };
export const peaks = (b: Batch, z = -110, k = 1) => { for (const [x, d, r, h, i] of [[-70, 0, 46, 42, 1], [-26, -16, 44, 54, 2], [20, 0, 40, 40, 0], [58, -14, 50, 56, 4], [100, 0, 44, 40, 3]]) mountain(b, x * k, z + d, r * k, h * k, i); };
export const bench = () => group((b) => { for (let i = 0; i < 3; i++) { box(b, "#c98f58", -1.0, 0.5, -0.2 + i * 0.17, 1.0, 0.57, -0.06 + i * 0.17); box(b, "#c98f58", -1.0, 0.72 + i * 0.2, -0.32, 1.0, 0.86 + i * 0.2, -0.26); } for (const x of [-0.85, 0.79]) { box(b, "#4a4f5c", x, 0, -0.3, x + 0.06, 1.3, -0.2); box(b, "#4a4f5c", x, 0, 0.2, x + 0.06, 0.52, 0.28); box(b, "#4a4f5c", x, 0.44, -0.3, x + 0.06, 0.52, 0.28); } });
export const tableModel = (c = "#c98f58", w = 1.25, h = 0.96) => group((b) => { box(b, c, -w, h - 0.1, -0.45, w, h, 0.55); for (const x of [-w + 0.1, w - 0.22]) for (const z of [-0.36, 0.38]) box(b, "#a5704c", x, 0, z, x + 0.12, h - 0.1, z + 0.12); });
export const campfire = () => group((b) => { for (let i = 0; i < 3; i++) b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 10).rotateZ(PI / 2).rotateY((i * PI) / 3), col("#7a4f33"), M(0, 0.08 + 0.03 * i, 0)); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; b.add(ell(0.12, 0.09, 0.11, 0.55 * Math.cos(a), 0.06, 0.55 * Math.sin(a), 12), col("#8d8a94")); } });
export const doghouse = (wall = "#fffaf0", roof = "#d8353f") => group((b) => { box(b, wall, -0.75, 0, -0.8, 0.75, 1.0, 0.7); for (const s of [-1, 1]) b.add(new THREE.BoxGeometry(1.1, 0.1, 1.75).rotateZ(-s * 0.72).translate(s * 0.42, 1.36, -0.05), col(roof)); b.add(new THREE.CylinderGeometry(0.66, 0.66, 1.42, 3).rotateX(PI / 2).rotateZ(PI).scale(1.1, 0.72, 1), col(wall), M(0, 1.2, -0.06)); b.add(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 28).rotateX(PI / 2), col("#4a3038"), M(0, 0.52, 0.7)); box(b, "#4a3038", -0.36, 0, 0.68, 0.36, 0.52, 0.725); });
export const flowers = (b: Batch, x0: number, x1: number, z0: number, z1: number, n: number, seed = 1) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * hh(i, seed), z = z0 + (z1 - z0) * hh(i, seed + 1); cyl(b, "#5f9a4c", 0.018, x, 0, 0.2, z); b.add(ell(0.075, 0.06, 0.075, x, 0.23, z, 10), col(["#e2453c", "#ffd23c", "#ffffff", "#c86ab0"][i % 4])); } };
/** row of plain shop fronts facing +z */
export const shops = (b: Batch, z: number, x0: number, n: number, w = 4.2, seed = 0) => { for (let i = 0; i < n; i++) { const x = x0 + i * w, h = 4.4 + 1.6 * hh(i, seed), c = ["#e9b48a", "#9fc4c0", "#f1dba4", "#c98a7a", "#b3c78f", "#a9b4d4"][(i + seed) % 6]; box(b, c, x - w / 2 + 0.06, 0, z - 4, x + w / 2 - 0.06, h, z); box(b, "#fffaf0", x - w / 2 - 0.02, h, z - 4, x + w / 2 + 0.02, h + 0.24, z + 0.16); box(b, "#fffaf0", x - 1.62, 0.55, z, x + 0.52, 2.1, z + 0.08); box(b, "#a9dcec", x - 1.5, 0.67, z + 0.05, x + 0.4, 1.98, z + 0.11); box(b, "#7a4a3a", x + 0.78, 0, z, x + 1.6, 2.1, z + 0.09); for (let k = 0; k < 6; k++) b.add(new THREE.BoxGeometry((w - 0.5) / 6, 0.06, 0.95).rotateX(0.45), col(k % 2 ? "#fffaf0" : ["#e2553f", "#4f8fb8", "#5f9a62"][i % 3]), M(x - (w - 0.5) / 2 + ((k + 0.5) * (w - 0.5)) / 6, 2.42, z + 0.42)); for (const wx of [-0.95, 0.95]) { box(b, "#fffaf0", x + wx - 0.5, 3.0, z, x + wx + 0.5, 4.1, z + 0.07); box(b, "#a9dcec", x + wx - 0.4, 3.1, z + 0.04, x + wx + 0.4, 4.0, z + 0.1); } } };
/** same shots through a wider lens (half the visible width = 0.245 x distance at 47) */
export const wide = (S: Shot[], fov = 47): Shot[] => S.map((s) => ({ ...s, cam: (f: number) => ({ ...s.cam(f), fov }) }));
/** under water */
export const DEEP: Mood = { sky: ["#8fd6dc", "#5fb8cc", "#3a94b8", "#2a76a4", "#1f5c8c"], lit: [1.1, 1.3, 1.34], shade: [0.46, 0.56, 0.7], lift: [0.03, 0.07, 0.12], char: [0.92, 1.0, 1.02], fog: "#4fa8c2", cloud: [-1, 0, 0] };
export const deep = mk(DEEP);
/** rising bubbles */
export const bubbles = (c: { f: number; pic: (k: string, w: number, h: number, d: (p: Pen) => void, x: number, y: number, z: number, s: number, r?: number) => void }, x: number, y: number, z: number, n = 8, w = 1, h = 2.4) => { for (let i = 0; i < n; i++) { const u = ((c.f / 30) * (0.35 + 0.2 * hh(i, 4)) + hh(i, 5)) % 1; c.pic("bub", 80, 80, (p) => { p.ell(40, 40, 28, 28, "#d8f4fa", 8); p.ell(30, 30, 8, 7, "#ffffff", 0); }, x + (hh(i, 6) - 0.5) * w + 0.06 * Math.sin(c.f / 9 + i), y + h * u, z, (0.08 + 0.1 * hh(i, 7)) * Math.min(1, 6 * (1 - u))); } };
/** hand-lettered board */
export const board = (p: Pen, w: number, h: number, s: string, size: number, bg = "#fffaf0", fg = INK) => { rect(p, 14, 14, w - 14, h - 14, bg, 15); const big = Math.max(...s.split("\n").map((l) => l.length)); if (big) size = Math.min(size, (w - 70) / (big * 0.76)); s.split("\n").forEach((l, i, a) => txt(p, l, w / 2, h / 2 + (i - (a.length - 1) / 2) * size * 1.1 + size * 0.04, size, fg)); };
