// Sets, models, people and drawn cards of the Loch Ness hippo foot short.
import * as THREE from "three";
import type { Outfit, Pen } from "../bridge/toon";
import { SKINS } from "../bridge/toon";
import { Stage } from "../common/cast";
import { HORSE, Kind, Quad } from "../common/pets";
import { EasyWorld, Put, SetDef, inside } from "../common/easy";
import { at as goX } from "../common/timing";
import * as T from "../common/things";
import { Batch, M, box, col, cyl, group } from "../common/things";
import { CAM, Crew, clamp01, drawFoot, hh, mix, pane, person, pop, ramp, terrace, toyNeck, toySub, woman, PI } from "../common/more";
import { castle, hills } from "../bear/props";
import { rock } from "../ducks/props";
import * as S from "./story";
const MW: Outfit = { jacket: "#b5935a", pants: "#7a6340", boots: "#5a3b2a", hat: "slouch", cap: "#c9a86a", moustache: "#c8c4cc", skin: SKINS[1], buttons: "#fffaf0", belt: "#5a3b2a", build: "stout" }, SCI = (i: number): Outfit => ({ jacket: "#f4f1ea", pants: "#5a5a72", boots: "#33262c", hat: "hair", hair: ["#c8c4cc", "#5a3b2a", "#b8743c"][i % 3], moustache: i === 0 ? "#c8c4cc" : undefined, skin: SKINS[i % 4], buttons: "#8f98a3" }), DOC: Outfit = { jacket: "#4a5270", pants: "#33384a", boots: "#241726", hat: "tophat", moustache: "#33262c", skin: SKINS[0], buttons: "#ffd23c" }, FOLK = (i: number) => (i % 2 ? woman(i) : person(i));
const HIPPO: Kind = { ...HORSE, c: "#9a86a0", d: "#7c6a84", l: "#d8a8ac", sock: "#9a86a0", foot: "#6b5a70", leg: 0.42, legR: 0.14, len: 0.7, r: 0.52, neck: [0.2, 0.36, 0.15], skull: [0.3, 0.28, 0.3], snout: [0.24, 0.25, -0.08, -0.12], eye: 0.075, ear: "round", earS: 0.42, tail: "none", mane: undefined, blaze: undefined, nose: "#5a4a5e" };
const HL = ["#7a9a6a", "#6a8a62", "#8fac78"];
const lochB = (b: Batch) => { hills(b, 7, HL, -60, 1.6); box(b, "#5f93b0", -90, 0.01, -56, 90, 0.05, -6); for (let i = 0; i < 12; i++) box(b, "#a9d0e0", (hh(i, 1) - 0.5) * 50, 0.05, -9 - 22 * hh(i, 2), (hh(i, 1) - 0.5) * 50 + 3, 0.07, -8.8 - 22 * hh(i, 2)); for (let i = 0; i < 9; i++) rock(b, (i % 2 ? 1 : -1) * (2.2 + 6 * hh(i, 3)), 0.05, -4.6 - hh(i, 4), 0.4 + 0.5 * hh(i, 5), i); };
const street = (b: Batch) => { for (let i = -3; i < 4; i++) terrace(b, i * 4, -4.4, i + 9); box(b, "#c8bfae", -40, 0, -4.4, 40, 0.1, -2.2); };
const study = (b: Batch) => { inside("#8fa890", "#5a4434", "#d8c49a")(b); box(b, "#7a5240", 1.2, 0, -4.2, 3.4, 3.6, -3.7); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) box(b, ["#c8503c", "#3f6f8a", "#e8b84a", "#5a8a5a"][(i + r) % 4], 1.35 + i * 0.24, 0.6 + r * 1.0, -3.85, 1.54 + i * 0.24, 1.25 + r * 1.0 + 0.12 * hh(i, r), -3.66); pane(b, -1.9, 1.6, 1.6, 1.9); };
const museum = (b: Batch) => { inside("#d8d0bc", "#8a7a6a", "#fffaf0")(b); for (const x of [-3, 3]) cyl(b, "#fffaf0", 0.34, x, 0, 9, -3.6); };
const hallway = (b: Batch) => { inside("#c88a6a", "#7a4a3a", "#f0dcb0")(b); box(b, "#5a3b2a", -2.6, 0, -4.2, -0.9, 3.0, -4.05); };
const press = (b: Batch) => { inside("#a8b0b8", "#5a6270", "#fffaf0")(b); };
const SETS: Record<string, SetDef> = { loch: ["grass", (b) => { lochB(b); void castle; }], shore: ["sand", lochB], street: ["#b8ada0", street], study: ["floor", study], museum: ["floor", museum], hallway: ["floor", hallway], bench: ["floor", hallway], press: ["floor", press], water: [null, (b) => hills(b, 7, HL, -40, 1.3), { y: 0, amp: 0.06 }] };
const print = (b: Batch) => { b.add(new THREE.CircleGeometry(0.42, 26).rotateX(-PI / 2), col("#8a7048"), M(0, 0.02, 0)); for (const [x, z] of [[-0.42, -0.36], [-0.16, -0.54], [0.16, -0.54], [0.42, -0.36]]) b.add(new THREE.CircleGeometry(0.16, 18).rotateX(-PI / 2), col("#8a7048"), M(x, 0.021, z)); };
const photo = (p: Pen) => { T.rect(p, 14, 14, 346, 266, "#d8d4cc", 13); for (let i = 0; i < 6; i++) p.stroke([[34 + (i % 2) * 20, 150 + i * 18], [320 - (i % 3) * 24, 150 + i * 18]], 7, "#aaa69e"); p.ell(170, 176, 60, 24, "#33303a", 0); p.line([[160, 172], [150, 120], [166, 80], [196, 72]], "#33303a", 22); p.ell(204, 72, 24, 13, "#33303a", 0); };
const stand = (p: Pen, u: number) => { if (u) { p.line([[110, 14], [130, 190]], "#4a5270", 16); p.arc(94, 20, 18, 18, 180, 360, 13); p.line([[190, 30], [165, 190]], "#c8503c", 16); } p.poly([[70, 170], [230, 170], [214, 360], [240, 440], [60, 440], [86, 360]], "#8a7480", 14); for (let i = 0; i < 4; i++) p.ell(82 + i * 45, 434, 24, 20, "#6b5a70", 10); T.rect(p, 60, 150, 240, 190, "#ffd23c", 12); };
const cast = (p: Pen) => { p.poly([[20, 60], [120, 20], [220, 60], [230, 200], [120, 236], [10, 200]], "#fffaf0", 13); T.at(p, 40, 40, 0.68, drawFoot); };
const winder = (p: Pen) => { T.rect(p, 82, 90, 98, 190, "#c8d0d8", 9); p.ell(54, 58, 38, 38, "#ffd23c", 12); p.ell(126, 58, 38, 38, "#ffd23c", 12); p.ell(54, 58, 15, 15, "#8a6a2a", 0); p.ell(126, 58, 15, 15, "#8a6a2a", 0); };

const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Crew(f, cam, light), on = c.on, t = f / 30;
  const paper = (s: string, x: number, y: number, z: number, W: number, n = -99, d: (p: Pen) => void = (p) => T.at(p, -120, -128, 1, drawFoot), r = 0) => c.item("pap" + s, 500, 640, (p) => T.drawPaper(p, s, d), x, y, z, W, n, r);
  switch (id) {
    case 1: { c.brd("1933", -0.85, 3.6, 0, 1.25, 12, "#ffd23c"); c.man(1, MW, -0.55, 0.6, on(S.HUNTER) ? "grin" : "neutral", { look: 1, prop: on(S.LOCH) ? "point" : "belly" }); if (on(S.LOCH - 8)) { c.brd("LOCH NESS", 0.72, 3.6, 0, 1.6, S.LOCH - 8, "#4a8a6a", "#ffffff"); c.sign(1.0, 2.2, -1, S.LOCH, "?", 0.8); } break; }
    case 2: { c.man(1, MW, -1.0, -0.4, on(S.PRINTS - 6) ? "shock" : "neutral", { look: 1, prop: on(S.PRINTS - 6) ? "up" : undefined }); if (on(S.PRINTS - 6)) c.sign(-1.0, 2.6, -0.2, S.PRINTS - 6, "!", 0.6); break; }
    case 3: { c.man(1, MW, 0.0, 0.1, "shock", { prop: "up" }); c.brd("ENORMOUS", 0, 2.85, 0, 1.8, S.ENORM - 6, "#ffd23c"); break; }
    case 4: { for (let i = 0; i < 8; i++) { const x = -2 + i * 0.58, j = 0.18 * Math.abs(Math.sin(t * 7 + i)); c.man(5 + i, FOLK(i), x, -0.8 * (i % 2), "shock", { prop: "up" }, {}, on(S.WILD - 6) ? j : 0); } paper("MONSTER!", 0, 3.1, 0.4, 1.3, 280, undefined, 0.08 * Math.sin(t * 6)); break; }
    case 5: { c.man(1, MW, 0, 0, "grin", { prop: "belly" }); c.brd(" MARMADUKE \nWETHERELL", 0, 2.85, 0, 2.1, S.NAME - 12, "#ffd23c"); break; }
    case 6: { c.man(1, MW, -0.88, 0, "smile", { look: 1, prop: "point" }); if (f < S.CASTS + 14) for (let i = 0; i < 2; i++) c.item(`cast${i}`, 240, 250, cast, 0.2 + i * 0.68, 0.75 + 0.5 * i, 0.4, 0.7, 412 + i * 8); else { c.item("crate", 380, 300, (p) => { T.rect(p, 16, 40, 364, 284, "#c98f58", 15); p.stroke([[20, 100], [360, 100]], 8); T.txt(p, "MUSEUM,", 190, 150, 58); T.txt(p, "LONDON", 190, 220, 58); }, 0.5, 0.6, 0.5, 1.3, S.CASTS + 14); if (on(S.MUSEUM - 14)) c.pic("stamp", 240, 290, (p) => { T.rect(p, 20, 20, 220, 270, "#fffaf0", 10); T.rect(p, 40, 40, 200, 250, "#d8604a", 7); T.at(p, 60, 80, 0.5, drawFoot); }, 0.88, 1.28, 0.6, 0.42 * pop(f, S.MUSEUM - 14, 3), 0.1); } break; }
    case 7: { for (let i = 0; i < 6; i++) c.man(5 + i, FOLK(i), -1.6 + i * 0.64, -0.6 * (i % 2), "neutral", { prop: i % 3 === 1 ? "belly" : undefined, look: Math.sin(t * 2) > 0 ? 1 : -1 }); const h = (f - 499) * 0.24; c.pic(`clk${Math.round(h * 4)}`, 260, 260, (p) => { p.ell(130, 130, 108, 108, "#fffaf0", 15); p.line([[130, 130], [130 + 70 * Math.sin(h), 130 - 70 * Math.cos(h)]], "#241726", 11); p.line([[130, 130], [130 + 46 * Math.sin(h / 12), 130 - 46 * Math.cos(h / 12)]], "#241726", 14); }, 0, 3.05, 0, 1.15); break; }
    case 8: { [-1.0, 0, 1.0].forEach((x, i) => c.man(1 + i, SCI(i), x, i === 1 ? -0.4 : 0, on(S.ANSWER - 10) ? "nervous" : "neutral", { look: i === 0 ? 1 : i === 2 ? -1 : 0, prop: i === 1 ? "clipboard" : "belly" })); c.pic("cast", 240, 250, cast, 0, 0.95, 0.6, 0.9); c.brd("RESULTS", 0, 2.95, 0, 1.6, S.ANSWER - 10, "#e2453c", "#ffffff"); break; }
    case 9: { c.brd("HIPPO", 0, 3.05, 0, 1.9, S.HIPPO - 6, "#ffd23c"); c.man(1, SCI(0), -1.05, 0.4, on(S.HIPPO - 6) ? "smile" : "neutral", { look: 1, prop: "point" }); break; }
    case 10: { c.brd("NOT EVEN\nA WHOLE HIPPO", 0, 3.05, 0, 2.2, 690, "#fffaf0"); c.no(0.1, 1.1, 1.4, 1.5, S.WHOLE); break; }
    case 11: { c.pic("stand0", 300, 470, (p) => stand(p, 0), 0, 1.0, 0.2, 1.05); c.brd("ONE FOOT", 0, 2.55, 0, 1.5, S.FOOT - 6, "#ffd23c"); if (on(S.DRIED - 4)) c.brd("(DRIED)", 0.0, 2.1, 0.3, 0.95, S.DRIED - 4, "#fffaf0"); break; }
    case 12: { c.pic("stand1", 300, 470, (p) => stand(p, 1), 0.15, 0.95, 0.4, 1.2); c.brd("UMBRELLA STAND", 0, 2.6, 0, 2.1, S.STAND - 10, "#e2453c", "#ffffff"); break; }
    case 13: { const x = goX(f, 850, -1.0, 0.5) + 0.25, b = [S.ST1, S.ST2, S.ST3].find((n) => f >= n - 9 && f < n + 7), h = b ? 0.7 * Math.sin(PI * clamp01((f - b + 9) / 9)) : 0; c.man(1, person(1, { hat: "slouch", cap: "#33384a", jacket: "#33384a", pants: "#2a2c3a" }), x - 0.35, 0.2, "grin", { look: 1, prop: "point", mode: b ? "stand" : "march", phase: f / 26 }); c.pic("stand0", 300, 470, (p) => stand(p, 0), x + 0.35, 0.42 + h + (b ? 0 : 0.5), 0.5, 0.55); [S.ST1, S.ST2, S.ST3].forEach((n, i) => { if (on(n)) { c.burst(n, x + 0.35, 0.2, 0.7, 1.4, 8); if (f < n + 14) c.brd("STAMP", x - 0.6 + i * 0.75, 2.75, 0.4, 0.95, n, "#ffd23c", undefined, 0.1 * (i - 1)); } }); break; }
    case 14: { c.man(1, MW, 0, 0.6, "pained", { prop: "up" }); for (let i = 0; i < 6; i++) c.man(5 + i, FOLK(i), [-1.7, -1.15, -0.6, 0.6, 1.15, 1.7][i], -0.7 - 0.3 * (i % 2), "laugh", { look: i < 3 ? 1 : -1, prop: "point" }, { mirror: i > 2 }); c.brd("HA HA HA", 0, 3.0, 0, 1.9, S.LAUGH, "#fffaf0"); break; }
    case 15: { c.man(1, MW, 0, 0.3, on(S.NOTYET) ? "grin" : "stern", { prop: "belly" }); break; }
    case 16: { c.man(1, MW, -0.85, 0.1, on(S.MONSTER - 10) ? "grin" : "stern", { look: 1, prop: "point" }); [0.3, 0.72, 1.05].forEach((x, i) => c.man(5 + i, person(i + 1, { hat: "hair", hair: ["#5a3b2a", "#a5643c", "#3a2a24"][i], build: i === 2 ? "kid" : "adult" }), x, -0.2 * i, on(S.MONSTER - 10) ? "laugh" : "neutral", { look: -1 })); c.item("bal", 640, 380, (p) => { T.rect(p, 20, 20, 620, 290, "#ffffff", 15); p.poly([[130, 284], [210, 284], [120, 366]], "#ffffff", 15); T.rect(p, 28, 262, 612, 282, "#ffffff", 0); T.txt(p, "WE'LL GIVE THEM", 320, 106, 50); T.txt(p, "THEIR MONSTER", 320, 200, 56, "#3f8a5a"); }, 0.0, 2.78, 0.3, 2.1, 1102); break; }
    case 17: { if (f > S.NECK - 6) c.burst(S.NECK + 5, 0, 1.75, 0.8, 1.6, 9); c.brd(on(S.NECK - 6) ? "+ NECK" : "TOY SUBMARINE", 0, 2.7, 0, on(S.NECK - 6) ? 1.3 : 2.0, on(S.NECK - 6) ? S.NECK - 6 : S.SUB - 6, "#ffd23c"); break; }
    case 18: { c.pic("cam", 260, 220, (p) => { T.rect(p, 20, 60, 240, 200, "#5a4434", 13); p.ell(130, 130, 48, 48, "#8f98a3", 12); p.ell(130, 130, 24, 24, "#a9dcec", 8); T.rect(p, 80, 34, 180, 64, "#5a4434", 11); }, -0.5, 0.4, 2.6, 0.62); if (f >= S.PHOTO - 2 && f < S.PHOTO + 7) c.pic("fl", 200, 200, (p) => p.ell(100, 100, 92, 92, "#fffbe0", 0), 0, 1.2, 3, 7 - (f - S.PHOTO)); if (on(S.PHOTO + 2)) c.brd("CLICK!", -0.36, 1.75, 2.5, 0.7, S.PHOTO + 2, "#fffaf0"); break; }
    case 19: { const p2 = on(S.PAPER - 26); c.man(1, p2 ? DOC : MW, -0.85, 0, "grin", { look: 1, prop: "point" }); c.man(2, p2 ? person(2, { hat: "cap", cap: "#4a5270" }) : DOC, 0.82, 0, on(p2 ? S.PAPER : S.DOCTOR) ? "shock" : "neutral", { look: -1, prop: on(p2 ? S.PAPER : S.DOCTOR) ? "up" : undefined }); const u = p2 ? ramp(f, S.PAPER - 26, S.PAPER - 8) : ramp(f, 1330, 1350); c.pic("photo", 360, 280, photo, mix(-0.4, 0.3, u), 1.0 + 0.3 * Math.sin(PI * u), 0.6, 0.85, 0.06 * Math.sin(t * 4)); c.brd(p2 ? "THE PRESS" : "A RESPECTED DOCTOR", 0.0, 2.85, 0, p2 ? 1.5 : 2.3, p2 ? S.PAPER - 24 : S.DOCTOR - 20, "#ffd23c"); break; }
    case 20: { paper("IT'S REAL!", 0, 2.25, 0, 2.0, 1432, (p) => T.at(p, -162, -126, 0.9, photo), 0.03 * Math.sin(t * 3)); if (on(S.FAMOUS)) c.glint(0, 2.2, 0.8, 2.4, 6); c.brd("WORLD FAMOUS", 0, 0.5, 0.7, 2.0, S.FAMOUS - 4, "#ffd23c"); break; }
    case 21: { const y = 1934 + Math.round(60 * ramp(f, 1518, S.SIXTY + 10)); if (f < 1566) c.cal("YEAR", String(y), 0, 2.4, 0.4, 1.5); else { c.man(9, person(3, { hat: "hair", hair: "#e4e0e6", moustache: "#e4e0e6", jacket: "#8a7a9a", build: "stout" }), 0, 0.2, on(S.CONF) ? "grin" : "nervous", { prop: on(S.CONF) ? "up" : "belly" }); c.item("conf", 600, 330, (p) => T.drawBalloon(p, "IT WAS US.", 1, 88), 0.05, 2.85, 0.3, 1.8, S.CONF - 8); } break; }
    case 22: { c.item("ruler", 120, 560, (p) => { T.rect(p, 20, 14, 100, 546, "#ffd23c", 12); for (let i = 0; i < 12; i++) p.stroke([[20, 40 + i * 42], [i % 3 ? 50 : 70, 40 + i * 42]], 7); }, 0.68, 0.72, 0.4, 0.28, 1624); c.brd("1 FOOT", 0, 1.72, 0, 1.1, S.TALL - 8, "#fffaf0"); break; }
    case 23: { const r = Math.floor(f / 4) % 4; c.pic("winder", 180, 200, winder, -0.62, 0.55, 0.32, 0.32 * [1, 0.7, 0.35, 0.7][r]); c.brd("WIND ME UP", 0, 1.45, 0, 1.2, S.CLOCK - 10, "#ffd23c"); if (on(S.CLOCK)) c.item("tick", 420, 200, (p) => T.txt(p, "tik tik tik", 210, 100, 80, "#fffaf0"), -0.1, 0.12, 1.0, 0.8, S.CLOCK + 6); break; }
  }
  return c.out;
};
export class World extends EasyWorld {
  h = new Quad(HIPPO, 1); sub = toySub(); neck = toyNeck(); prints = Array.from({ length: 6 }, () => group(print)); table = T.tableModel("#8a5a3c", 1.4, 0.95); duck = group((b) => { const y = "#ffd23c"; b.add(new THREE.SphereGeometry(1, 22, 14).scale(0.2, 0.13, 0.14), col(y), M(0, 0.08, 0)); b.add(new THREE.SphereGeometry(0.1, 18, 12), col(y), M(0.1, 0.24, 0)); b.add(new THREE.ConeGeometry(0.04, 0.1, 10).rotateZ(-PI / 2), col("#ff8a2c"), M(0.23, 0.23, 0)); b.add(new THREE.SphereGeometry(0.02, 10, 8), col("#241726"), M(0.15, 0.28, 0.08)); });
  constructor() { super(S.SHOTS, SETS, stage); this.movers(this.h, this.sub, this.neck, ...this.prints, this.table, this.duck); }
  protected act(id: number, f: number, put: Put) {
    const t = f / 30, P = this.prints; const toy = (x: number, y: number, z: number, s: number, rz = 0) => { put(this.sub, x, y, z, 0, s, rz); put(this.neck, x + 0.05 * s, y + 0.15 * s, z, 0, s, rz); };
    switch (id) {
      case 2: P.forEach((p, i) => put(p, -0.2 + i * 0.45, 0, 1.6 - i * 0.7 + (i % 2 ? 0.25 : -0.25), -0.7, 0.55 * pop(f, S.PRINTS - 30 + i * 5, 3))); break;
      case 3: put(P[0], 0, 0, 0.4, 0, 2.2); break;
      case 6: P.slice(0, 3).forEach((p, i) => put(p, 1.6 - i * 0.9, 0, -1.6 + 0.4 * (i % 2), -0.7, 0.55)); break;
      case 9: if (f >= S.HIPPO - 14) this.h.pose(f, 0.35, 0, 0, CAM - 0.35, 1.25 * pop(f, S.HIPPO - 14, 3), { jaw: f > S.HIPPO ? 0.9 * Math.abs(Math.sin(f / 7)) : 0, ear: 0.5 * Math.sin(f / 3) }); break;
      case 10: this.h.pose(f, 0.1, 0, 0, CAM - 0.2, 1.25, { lx: 0.6 * Math.sin(f / 5), wide: 1.2, tilt: 0.1 * Math.sin(f / 5) }); break;
      case 13: { const xs = [S.ST1, S.ST2, S.ST3].map((n) => goX(n, 850, -1.0, 0.5) + 0.6); P.slice(0, 3).forEach((p, i) => { if (f >= [S.ST1, S.ST2, S.ST3][i]) put(p, xs[i], 0, 0.6, -0.4, 0.45); }); P.slice(3).forEach((p, i) => put(p, -1.6 - i * 0.5, 0, 0.6 + 0.2 * (i % 2), -0.4, 0.45)); break; }
      case 17: put(this.table, 0, 0, 0.2); put(this.sub, 0, 1.26, 0.35, 0.25 * Math.sin(t), 1.15); if (f > S.NECK - 16) { const u = ramp(f, S.NECK - 16, S.NECK + 5); put(this.neck, 0.05, 1.4 + 1.3 * (1 - u), 0.35, 0.25 * Math.sin(t), 1.05); } break;
      case 18: { const x = mix(-1.4, 0.35, ramp(f, 1246, 1312)); put(this.neck, x, 0.02 + 0.03 * Math.sin(t * 4), 0, 0, 1.6, 0.03 * Math.sin(t * 3)); break; }
      case 22: toy(-0.15, 0.14 + 0.02 * Math.sin(t * 4), 0, 1.0, 0.02 * Math.sin(t * 3)); break;
      case 23: { const x = -0.2 + 0.05 * Math.sin(t * 3); toy(x, 0.14 + 0.02 * Math.sin(t * 5), 0, 0.95, 0.03 * Math.sin(t * 5)); put(this.duck, 0.66 - 0.1 * ramp(f, 1710, 1750), 0.02 + 0.02 * Math.sin(t * 4 + 1), 0.3, PI, 1.0, 0.05 * Math.sin(t * 4)); break; }
    }
  }
}
