// Sets, models, people and drawn cards of the sheep short.
import * as THREE from "three";
import type { Outfit, Pen } from "../bridge/toon";
import { SKINS } from "../bridge/toon";
import { Stage } from "../common/cast";
import { EasyWorld, Put, SetDef, inside } from "../common/easy";
import * as T from "../common/things";
import { Batch, M, box, col, cyl, group } from "../common/things";
import { CAM, Crew, Sheep, cloudDeck, drawCoin, drawTv, hh, mix, person, pop, ramp, woman, woolPile, PI } from "../common/more";
import { hills } from "../bear/props";
import { rock, drawShades } from "../ducks/props";
import * as S from "./story";
const FARM = (i: number): Outfit => ({ jacket: ["#c8503c", "#3f6f8a", "#6a8a4a"][i % 3], pants: "#4a5270", boots: "#4a7a5a", hat: "slouch", cap: "#a5805c", skin: SKINS[i % 4], buttons: "#fffaf0", moustache: i === 0 ? "#c8c4cc" : undefined }), FOLK = (i: number) => (i % 2 ? woman(i, i % 4 === 1 ? { hat: "hair", hair: "#6b3f2a" } : {}) : person(i));
const G = ["#8fbf6a", "#9ccb78", "#82b05e"];
const farm = (b: Batch) => { hills(b, 5, G, -110, 1.3); T.peaks(b, -190, 1.1); for (let i = 0; i < 16; i++) { const x = -15 + i * 2; box(b, "#fffaf0", x, 0, -4.6, x + 0.16, 1.0, -4.45); } for (const y of [0.4, 0.78]) box(b, "#fffaf0", -16, y, -4.55, 16, y + 0.12, -4.45); };
const pen = (b: Batch) => { hills(b, 9, G, -110, 1.3); T.peaks(b, -190, 1.1); box(b, "#b8553c", 1.6, 0, -9, 6.4, 3.0, -5.4); b.add(new THREE.CylinderGeometry(3, 3, 3.9, 3).rotateX(PI / 2).rotateZ(PI).scale(1, 0.5, 1), col("#7a4a44"), M(4, 3.7, -7.2)); box(b, "#fffaf0", 2.9, 0, -5.4, 5.0, 2.3, -5.3); box(b, "#7a3f34", 3.05, 0, -5.34, 4.85, 2.15, -5.26); for (let i = 0; i < 18; i++) box(b, "#c98f58", -17 + i * 2, 0, -2.6, -16.84 + i * 2, 1.05, -2.45); for (const y of [0.3, 0.62, 0.92]) box(b, "#c98f58", -18, y, -2.55, 18, y + 0.12, -2.45); };
const mount = (b: Batch) => { hills(b, 13, ["#a9a878", "#b8b688", "#989a6a"], -110, 1.6); T.peaks(b, -90, 1.0); for (let i = 0; i < 12; i++) rock(b, (i % 2 ? 1 : -1) * (2.4 + 7 * hh(i, 1)), 0.1, -2 - 7 * hh(i, 2), 0.6 + 1.0 * hh(i, 3), i); for (let i = 0; i < 26; i++) b.add(new THREE.ConeGeometry(0.16, 0.55, 7), col(i % 2 ? "#c9b060" : "#b59c50"), M((hh(i, 4) - 0.5) * 16, 0.25, -1.6 - 6 * hh(i, 5))); };
const cave = (b: Batch) => { hills(b, 13, ["#a9a878", "#b8b688", "#989a6a"], -110, 1.6); for (let i = 0; i < 15; i++) { const a = PI * (i / 14), r = 3.3; rock(b, r * Math.cos(a), 0.2 + 2.9 * Math.sin(a), -1.6, 1.25 + 0.4 * hh(i, 1), i, i % 2 ? "#8d8a94" : "#7d7a86"); } box(b, "#3a3444", -3.4, 0, -4.2, 3.4, 3.6, -4.0); b.add(new THREE.CircleGeometry(3.4, 40), col("#4a4356"), M(0, 0.3, -2.4)); };
const shed = (b: Batch) => { inside("#c98f6a", "#8a5a3f", "#e8c49a")(b); for (let i = 0; i < 9; i++) box(b, "#b57c58", -9 + i * 2.2, 0, -4.38, -8.9 + i * 2.2, 9, -4.3); };
const stageSet = (b: Batch) => { inside("#5a4a7a", "#3f3358", "#ffd23c")(b); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cyl(b, i % 2 ? "#c8303c" : "#a8242f", 0.34, s * (2.0 + 0.55 * i), 0, 9, -3.5); };
const hall = (b: Batch) => { inside("#e2cfa8", "#7a5a44", "#fffaf0")(b); for (const x of [-3, 3]) box(b, "#3f6fa8", x - 0.5, 0, -4.1, x + 0.5, 9, -3.95); };
const home = (b: Batch) => { inside("#b8d0c8", "#6f9488", "#fffaf0")(b); };
const carpet = (b: Batch) => { box(b, "#c8303c", -40, 0, -0.9, 40, 0.03, 1.1); for (let i = 0; i < 24; i++) { cyl(b, "#ffd23c", 0.05, -22 + i * 2, 0, 0.95, -1.2); } box(b, "#a8242f", -40, 0.7, -1.23, 40, 0.8, -1.17); box(b, "#4a4478", -40, 0, -7, 40, 7, -6); for (let i = 0; i < 40; i++) box(b, "#ffe27a", -30 + i * 1.6, 1.2 + 1.7 * (i % 3), -5.99, -29.4 + i * 1.6, 2.0 + 1.7 * (i % 3), -5.95); };
const berg = (b: Batch) => { cloudDeck(b, 7, 4, 9, -40, 70); for (let i = 0; i < 5; i++) { b.add(new THREE.ConeGeometry(2.4 + hh(i, 1), 3.6 + 2 * hh(i, 2), 6), col("#e8f6ff"), M(-13 + i * 6.4, 1.0, -16 - 4 * hh(i, 3))); } b.add(new THREE.CylinderGeometry(2.7, 3.4, 1.5, 9), col("#dff2fc"), M(0, 0.1, -0.6)); b.add(new THREE.CylinderGeometry(2.6, 2.7, 0.14, 9), col("#ffffff"), M(0, 0.9, -0.6)); b.add(new THREE.ConeGeometry(1.1, 2.6, 6), col("#cfeaf8"), M(-1.7, 1.9, -2.0)); b.add(new THREE.ConeGeometry(0.8, 1.7, 6), col("#ffffff"), M(1.6, 1.6, -2.1)); };
const SETS: Record<string, SetDef> = { farm: ["grass", farm], pen: ["grass", pen], mount: ["#a8a676", mount], cave: ["#8d8a80", cave], shed: ["floor", shed], stage: ["floor", stageSet], hall: ["floor", hall], home: ["floor", home], carpet: ["#4a4666", carpet], berg: [null, berg, { y: -0.3, amp: 0.1 }] };
const clippers = (p: Pen) => { T.rect(p, 20, 50, 190, 120, "#4f9ac8", 13); T.rect(p, 190, 40, 236, 130, "#c8d0d8", 11); for (let i = 0; i < 5; i++) p.stroke([[236, 50 + i * 18], [258, 50 + i * 18]], 9); p.stroke([[20, 86], [4, 120]], 9); };
const suit = (p: Pen) => { p.poly([[60, 30], [120, 14], [180, 30], [214, 90], [186, 108], [176, 250], [64, 250], [54, 108], [26, 90]], "#4a5a8a", 13); p.poly([[92, 20], [120, 90], [148, 20]], "#ffffff", 8); p.poly([[112, 40], [128, 40], [134, 110], [120, 128], [106, 110]], "#d8353f", 7); };
const flash = (p: Pen) => p.poly([[100, 6], [118, 74], [186, 40], [132, 100], [194, 140], [122, 126], [100, 194], [80, 126], [8, 140], [68, 100], [14, 40], [82, 74]], "#fffbe0", 8);
const drawCam = (p: Pen) => { T.rect(p, 20, 60, 180, 160, "#4a4652", 12); p.ell(206, 110, 40, 40, "#6b7080", 12); p.ell(206, 110, 20, 20, "#a9dcec", 7); p.ell(66, 44, 30, 30, "#33313c", 10); p.ell(126, 44, 30, 30, "#33313c", 10); };

const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Crew(f, cam, light), on = c.on, t = f / 30;
  const wool = (n: number, x: number, y: number, z: number, w = 2) => { for (let i = 0; i < n; i++) { const u = (t * 1.3 + i / n) % 1, a = i * 2.1; c.pic("tuft", 130, 100, (p) => { for (const [X, Y, r] of [[40, 58, 26], [70, 40, 30], [96, 60, 24], [66, 66, 28]]) p.ell(X, Y, r, r * 0.8, "#f6eedb", 9); for (const [X, Y, r] of [[40, 58, 26], [70, 40, 30], [96, 60, 24], [66, 66, 28]]) p.ell(X, Y, r - 5, r * 0.8 - 5, "#f6eedb", 0); }, x + Math.cos(a) * w * 0.5 * u, y + 1.3 * u - 1.5 * u * u, z + 0.3, 0.3 * (1 - 0.3 * u), a + 4 * u); } };
  const clip = (x: number, y: number, z: number, r = 0) => c.pic("clip", 264, 170, clippers, x + 0.04 * Math.sin(f), y, z, 0.62, r);
  switch (id) {
    case 1: { c.brd("HAIRCUT? NO.", 0, 2.95, 0.4, 2.1, 26, "#ffd23c"); if (on(S.YEARS6 - 8)) c.brd("6 YEARS", 0, 0.35, 1.6, 1.4, S.YEARS6 - 8, "#fffaf0"); break; }
    case 2: { c.brd("NEW ZEALAND", 0, 3.4, 0, 2.7, S.NZ - 12, "#5fae6a", "#ffffff"); break; }
    case 3: { const u = f > 222; c.man(1, FARM(0), -1.35, 0.1, "smile", { look: 1, prop: "point" }); clip(-0.72, 1.12, 0.6); if (u) wool(7, 0.2, 0.9, 0.7); c.brd("TRIM DAY", 0, 3.0, -0.6, 1.9, 200, "#ffd23c"); break; }
    case 4: { c.man(1, FARM(0), -1.05, 0, on(S.MISSING - 8) ? "shock" : "neutral", { look: 1, prop: on(S.MISSING - 8) ? "up" : "clipboard" }); c.item("gap", 300, 220, (p) => { for (let i = 0; i < 14; i++) p.stroke([[150 + 120 * Math.cos((i / 14) * 6.28), 110 + 84 * Math.sin((i / 14) * 6.28)], [150 + 120 * Math.cos(((i + 0.55) / 14) * 6.28), 110 + 84 * Math.sin(((i + 0.55) / 14) * 6.28)]], 11, "#ffffff"); T.txt(p, "?", 150, 116, 130, "#ffd23c"); }, 0.62, 0.75, -0.9, 1.25, S.MISSING - 10); c.brd("ONE MISSING", 0, 2.95, 0, 2.1, S.MISSING - 4, "#e2453c", "#ffffff"); break; }
    case 5: { c.brd("2004", -0.7, 3.35, 0, 1.4, 362, "#ffd23c"); [-1.3, -0.65].forEach((x, i) => c.man(1 + i, FARM(i), x, 0.5 - 0.5 * i, on(S.FOUND) ? "shock" : "neutral", { look: 1, prop: on(S.FOUND) ? "point" : undefined })); if (on(S.FOUND)) c.sign(-0.95, 2.75, 0.5, S.FOUND, "!", 0.55); break; }
    case 6: { if (on(S.SEE - 6)) { c.sign(0.95, 2.3, 0.8, S.SEE - 6, "?", 0.55); } for (let i = 0; i < 2; i++) c.cloud((t * 1.4 + i / 2) % 1, -0.8 + 1.6 * i, 0.15, 0.9, 0.5, "#d8d0a8", i); break; }
    case 7: { c.man(2, FARM(1), -0.92, -0.2, "nervous", { look: 1, prop: "point" }); c.item("ogre", 600, 330, (p) => T.drawBalloon(p, "OGRE?", -1, 120), 0.1, 2.75, 0.4, 1.7, S.OGRE - 8); break; }
    case 8: { c.brd("SHREK", 0, 2.75, 0.2, 1.7, S.SHREK - 4, "#8fbf4a"); if (on(S.SHREK - 4)) c.glint(0, 1.3, 1.2, 1.8, 5); break; }
    case 9: { for (let i = 0; i < 6; i++) c.cal("YEAR", String(i + 1), -1.0 + (i % 3) * 1.0, 3.05 - 0.92 * Math.floor(i / 3), -1.0, 0.76, S.SIX - 4 + i * 6); break; }
    case 10: { for (let i = 0; i < 9; i++) c.man(4 + i, FOLK(i), -1.6 + (i % 5) * 0.8 + (i > 4 ? 0.4 : 0), i > 4 ? -1.2 : -0.4, on(S.WATCH - 20) ? "laugh" : "smile", { prop: on(731) && i % 2 === 0 ? "up" : undefined }); c.brd("BIG HAIRCUT\nTODAY", 0, 3.2, -0.6, 2.2, 716, "#ffd23c"); break; }
    case 11: { c.pic(on(S.LIVE) ? "tvL" : "tv" + (on(S.LIVE) ? 1 : 0), 500, 400, (p) => drawTv(p, on(S.LIVE)), 0, 1.85, 0.0, 2.5); [-0.95, 0.95].forEach((x, i) => c.man(4 + i, FOLK(i + 1), x, 1.5, "smile", { look: i ? -1 : 1 }, { scale: 0.7 })); break; }
    case 12: { c.man(1, FARM(0), -1.05, 0.0, "stern", { look: 1, prop: "point" }); clip(-0.45, 1.25, 0.9); wool(12, 0.35, 1.2, 0.9, 2.8); const n = Math.min(20, Math.max(1, Math.floor(ramp(f, 847, 870) * 20.5))); c.pic(`min${n}`, 380, 190, (p) => T.board(p, 380, 190, `${n} MIN`, 100, "#33313c", "#8fe07a"), 0, 3.0, 0, 1.4); break; }
    case 13: { c.brd("60 POUNDS", 0, 3.05, 0, 2.1, S.SIXTY - 6, "#ffd23c"); c.man(1, FARM(0), -1.1, -0.3, "shock", { look: 1, prop: "up" }); break; }
    case 14: { c.brd("NORMAL: 10", -0.72, 2.5, 0, 1.3, 948, "#fffaf0"); c.brd("SHREK: 60", 0.75, 3.05, 0, 1.35, S.TEN - 8, "#ffd23c"); break; }
    case 15: { const n = Math.min(20, Math.floor(ramp(f, 1000, 1052) * 20.5)); for (let i = 0; i < n; i++) { const r = Math.floor(i / 7), k = i % 7; c.man(4 + i, { ...person(i), jacket: ["#4a5a8a", "#5a4a5a", "#4a6a6a"][i % 3], pants: ["#4a5a8a", "#5a4a5a", "#4a6a6a"][i % 3], hat: "hair", hair: ["#3a2a24", "#a5643c", "#5a3b2a"][i % 3], sash: undefined, build: "stout" }, -1.75 + k * 0.56 + 0.28 * (r % 2), 0.8 - r * 1.0, "grin", {}); } c.brd("20 SUITS", 0, 3.6, 0, 2.2, S.SUITS - 6, "#4a5a8a", "#ffffff"); void suit; break; }
    case 16: { const x = -0.7 + 0.5 * ((f - 1072) / 30); for (let i = 0; i < 10; i++) c.man(4 + i, FOLK(i), -4.4 + i * 0.85, -2.0 - 0.3 * (i % 2), i % 3 ? "laugh" : "grin", { prop: i % 2 ? "up" : undefined, look: Math.sign(x + 4.4 - i * 0.85) }); for (let i = 0; i < 6; i++) { const k = (f + i * 7) % 19; if (k < 5) c.pic("flash", 200, 200, flash, x - 1.6 + 3.2 * hh(i + Math.floor((f + i * 7) / 19) * 6, 1), 1.5 + 0.9 * hh(i, 2), -1.6, 0.8 - 0.1 * k); } c.brd("SUPERSTAR", x + 0.2, 3.0, -0.3, 2.2, S.STAR - 4, "#ffd23c"); break; }
    case 17: { c.man(3, woman(1, { hat: "hair", hair: "#4a2f28", jacket: "#33406a", dress: "#33406a" }), -0.85, 0, "smile", { look: 1, prop: "point" }); c.brd("PRIME MINISTER", 0, 2.8, 0, 2.1, S.PM - 4, "#33406a", "#ffffff"); break; }
    case 18: { c.man(1, FARM(0), -1.1, 0.3, "nervous", { look: 1, prop: "point" }, {}, 0.95); clip(-0.55, 1.95, 0.9); wool(9, 0.3, 1.9, 0.8, 2.4); c.brd("HAIRCUT #2", 0, 4.1, 0, 2.2, S.BERG - 32, "#ffd23c"); for (let i = 0; i < 12; i++) { const u = (t * 0.35 + hh(i, 4)) % 1; c.pic("flk", 100, 100, T.drawFlake, -2 + 4 * hh(i, 5) + 0.3 * Math.sin(t + i), 4.6 - 4.4 * u, 1, 0.16); } break; }
    case 19: { [-1.05, -0.45].forEach((x, i) => c.man(20 + i, { ...person(i + 1), hat: "hair", hair: ["#b8743c", "#3a2a24"][i], build: "kid" }, x, 0.5, "laugh", { look: 1, prop: "up" })); for (let i = 0; i < 14; i++) { const v = f - S.MONEY + 24 - i * 4; if (v > 0) c.pic("coin", 160, 160, drawCoin, -1.3 + 2.6 * hh(i, 1), Math.max(0.15 + 0.12 * (i % 3), 3.8 - 0.012 * v * v), 1.0 - 0.02 * i, 0.32); } c.brd("FOR SICK KIDS", 0, 2.9, 0, 2.2, S.MONEY - 14, "#5fae6a", "#ffffff"); break; }
    case 20: { c.brd("AGE 16", 0, 2.65, 0, 1.4, S.SIXTEEN - 14, "#ffd23c"); c.item("cake", 320, 300, (p) => { for (let i = 0; i < 4; i++) { p.line([[88 + i * 48, 60], [88 + i * 48, 110]], ["#e2453c", "#4f9ac8", "#5fae6a", "#ffd23c"][i], 12); p.ell(88 + i * 48, 42, 9, 14, "#ffb03c", 5); } T.rect(p, 50, 106, 270, 180, "#ffd0dc", 13); T.rect(p, 24, 180, 296, 280, "#fffaf0", 13); p.stroke([[30, 206], [70, 222], [110, 206], [150, 222], [190, 206], [230, 222], [290, 206]], 11, "#ff8aa8"); }, -0.75, 0.52, 1.0, 0.95, 1364); c.confetti(S.SIXTEEN - 10, 0, 2.6, 1, 18, 3); break; }
    case 21: { c.man(9, person(3, { hat: "hair", hair: "#a5643c" }), -0.85, 0.3, on(S.PUT) ? "nervous" : "neutral", { look: 1, prop: on(S.PUT) ? "up" : "belly" }); c.item("todo", 420, 540, (p) => { T.rect(p, 16, 16, 404, 524, "#fffaf0", 14); T.txt(p, "TO DO", 210, 78, 70); ["DISHES", "TAXES", "DENTIST", "HAIRCUT"].forEach((s, i) => { T.rect(p, 48, 142 + i * 94, 100, 194 + i * 94, "#ffffff", 10); T.txt(p, s, 250, 170 + i * 94, 50); }); }, 0.62, 1.85, 0, 1.4, 1426, 0.04); c.brd("6 YEARS LATE", 0, 3.25, 0.2, 2.1, S.PUT, "#e2453c", "#ffffff"); break; }
    case 22: { c.brd("FAMOUS", 0, 2.95, -0.3, 1.8, S.FAMOUS - 6, "#ffd23c"); if (on(S.FAMOUS - 6)) { c.glint(0, 1.6, 1.4, 2.0, 6); for (let i = 0; i < 4; i++) { const k = (f + i * 7) % 21; if (k < 5) c.pic("flash", 200, 200, flash, -1.1 + 0.75 * i, 0.6 + 1.5 * hh(i, 3), 1.6, 0.6 - 0.08 * k); } } for (const x of [-1.15, 1.15]) c.pic("cam", 260, 180, drawCam, x, 0.5, 1.6, 0.6); void drawShades; break; }
  }
  return c.out;
};
export class World extends EasyWorld {
  s = new Sheep(1); flock = [2, 3, 4, 5, 6].map((i) => new Sheep(i)); pile = group(() => {}); heap = woolPile(); shades = group((b) => { for (const s of [-1, 1]) box(b, "#241726", 0.19, -0.2, s * 0.1 - 0.085, 0.23, -0.09, s * 0.1 + 0.085); box(b, "#241726", 0.19, -0.13, -0.05, 0.23, -0.1, 0.05); }); plinth = group((b) => { box(b, "#8a6448", -0.8, 0, -0.6, 0.8, 0.3, 0.6); });
  constructor() { super(S.SHOTS, SETS, stage); this.s.hat.add(this.shades); this.movers(this.s, ...this.flock, this.heap, this.plinth); }
  protected act(id: number, f: number, put: Put) {
    const K = this.s, F = this.flock, t = f / 30; this.shades.visible = id === 16 || id === 22; const big = (k = 2.1) => K.fleece(k), nw = (k: number) => F.forEach((s) => s.fleece(k));
    switch (id) {
      case 1: big(2.1); K.pose(f, 0, 0, 0.0, CAM + 0.25 * Math.sin(f / 22), 1.25, { turn: 0.2 * Math.sin(f / 11), lx: 0.6 * Math.sin(f / 9), jaw: 0.3 * Math.abs(Math.sin(f / 5)), lid: 0.15 }); break;
      case 2: big(1); K.pose(f, -0.2, 0, 0.8, CAM + 0.5, 1.35, { jaw: 0.4 * Math.abs(Math.sin(f / 4)) }); nw(1); F.slice(0, 4).forEach((s, i) => s.pose(f, -1.7 + i * 1.15, 0, -1.4 - (i % 2), i % 2 ? PI - 0.3 : 0.3, 1.1, { nod: 0.5, jaw: 0.4 * Math.abs(Math.sin(f / 5 + i)) })); break;
      case 3: { const a = ramp(f, 216, 256); K.fleece(1 - a); K.pose(f, 0.2, 0, 0.2, 0.3, 1.4, { wide: 1.2, jaw: 0.4 * Math.abs(Math.sin(f / 5)) }); F.slice(0, 3).forEach((s, i) => { s.fleece(f > 250 ? 0 : 1); s.pose(f, -0.6 + i * 1.1, 0, -1.7, i % 2 ? PI : 0, 1.1, {}); }); break; }
      case 4: nw(0); F.slice(0, 3).forEach((s, i) => s.pose(f, [-1.5, -0.45, 1.6][i], 0, -1.4, CAM, 1.05, { turn: f > S.MISSING ? 0.4 * (i < 2 ? -1 : 1) * 0.6 : 0 })); break;
      case 5: big(2.1); K.pose(f, mix(2.6, 0.75, ramp(f, 372, S.FOUND + 6)), 0, -1.0, CAM - 0.35, 1.25, f < S.FOUND ? { dist: f * 0.03 } : { jaw: 0.4, wide: 1.2 }); break;
      case 6: { big(2.1); const x = mix(-0.5, 0.35, (f - 427) / 79); K.pose(f, x, 0.03 * Math.abs(Math.sin(f * 0.3)), 0.1, CAM + 0.35 * Math.sin(f / 14), 1.3, { dist: f * 0.025, lid: 0.55, tilt: 0.12 * Math.sin(f / 7) }); break; }
      case 7: big(2.1); K.pose(f, 0.5, 0, 0.1, CAM - 0.2, 1.1, { jaw: f > S.OGRE ? 0.7 : 0.1, wide: 1.2, lx: -0.6 }); break;
      case 8: big(2.1); K.pose(f, 0, 0, 0.1, CAM + 0.12, 1.25, { lid: 0.35, wink: f > 590 && f < 600 ? 1 : 0, jaw: 0.3 }); break;
      case 9: big(mix(1, 2.1, ramp(f, 626, 676))); K.pose(f, 0, 0, 0.5, CAM, 1.15, { lid: 0.4 * ramp(f, 650, 680), wide: 1.1 }); break;
      case 10: big(2.1); put(this.plinth, 0, 0, 0.9, 0, 1.0); K.pose(f, 0, 0.3, 0.9, CAM, 1.05, { lx: 0.7 * Math.sin(f / 8), wide: 1.25 }); break;
      case 11: big(2.1); K.pose(f, -0.18, 1.08, 0.2, CAM, 0.72, { jaw: 0.5 * Math.abs(Math.sin(f / 4)) }); break;
      case 12: { K.fleece(mix(2.1, 0, ramp(f, 850, 878))); K.pose(f, 0.4, 0, 0.3, CAM + 0.5, 1.5, { wide: 1.3, lx: -0.6 }); break; }
      case 13: K.fleece(0); K.pose(f, 0.95, 0, 0.5, CAM - 0.4, 1.15, { lx: -0.7, wide: 1.25 }); put(this.heap, 0.05, 0, 0.3, 0, 1.75 * pop(f, 882, 4)); break;
      case 14: F[0].fleece(1); F[0].pose(f, -0.8, 0, 0.3, CAM + 0.2, 1.1, {}); big(2.1); K.pose(f, 0.65, 0, 0.2, CAM - 0.1, 1.1, { lid: 0.3, jaw: 0.3 }); break;
      case 16: { const x = -0.7 + 0.5 * ((f - 1072) / 30); K.fleece(1); K.pose(f, x + 0.2, 0.03, 0.3, CAM + 0.75, 1.55, { dist: x, nod: -0.15 }); break; }
      case 17: K.fleece(1); K.pose(f, 0.62, 0, 0.1, CAM - 0.6, 1.35, { lx: -0.7, nod: 0.12 * Math.sin(f / 3), jaw: 0.4 }); break;
      case 18: K.fleece(mix(1.35, 0.1, ramp(f, S.BERG - 30, 1282))); K.pose(f, 0.35, 0.96, 0.1, CAM + 0.3, 1.3, { wide: 1.3, tilt: 0.05 * Math.sin(f / 2), lx: 0.4 * Math.sin(f / 9) }); break;
      case 19: K.fleece(1); K.pose(f, 0.7, 0, 0.1, CAM - 0.35, 1.3, { lx: -0.6, jaw: 0.4 * Math.abs(Math.sin(t * 5)), lid: 0.2 }); break;
      case 20: K.fleece(1); K.pose(f, 0.3, 0, 0.1, CAM + 0.1, 1.45, { lid: 0.45, jaw: f > S.SIXTEEN ? 0.5 : 0, lx: -0.4 }); break;
      case 22: big(2.1); K.pose(f, 0, 0, 0.0, CAM, 1.22, { nod: -0.12, tilt: 0.14 * Math.sin(f / 9), jaw: f > S.FAMOUS ? 0.5 : 0.1 }); break;
    }
  }
}
