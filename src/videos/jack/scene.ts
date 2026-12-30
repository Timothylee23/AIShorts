// Sets, models, people and drawn cards of the railway baboon short.
import * as THREE from "three";
import type { Outfit, Pen } from "../bridge/toon";
import { SKINS } from "../bridge/toon";
import { Stage } from "../common/cast";
import { EasyWorld, Put, SetDef, inside } from "../common/easy";
import { at as go } from "../common/timing";
import * as T from "../common/things";
import { Batch, M, V, beam, box, col, cyl, group } from "../common/things";
import { Ape, Crew, clamp01, coach, drawBeer, drawCoin, drawSheet, drawToot, engineModel, hh, mix, ox, person, pop, railCap, rails, ramp, woman, PI } from "../common/more";
import { hills, scrub } from "../bear/props";
import * as S from "./story";
const WIDE: Outfit = { jacket: "#3f5a86", pants: "#4a4458", boots: "#a5704c", hat: "cap", cap: "#2f4468", moustache: "#8a5a34", skin: SKINS[0], buttons: "#ffd23c" }, BOSS = (i: number): Outfit => ({ jacket: ["#4a4458", "#5a3f4a", "#3f4f5a"][i], pants: "#33313c", boots: "#241726", hat: "tophat", moustache: ["#5a3b2a", "#b4b0bc", "#33262c"][i], skin: SKINS[i], buttons: "#ffd23c", build: i === 1 ? "stout" : "adult" });
void scrub;
const veld = (b: Batch, s = 4) => { hills(b, s, ["#c9b46a", "#b8a45c", "#d6c27c"], -110, 1.1); for (let i = 0; i < 9; i++) { const x = (hh(i, 1) - 0.5) * 44, z = -12 - 14 * hh(i, 2), h = 2.6 + 1.6 * hh(i, 3); cyl(b, "#8a6448", 0.12, x, 0, h, z); b.add(new THREE.SphereGeometry(1, 16, 10).scale(h * 0.75, h * 0.2, h * 0.5), col(i % 2 ? "#8fa050" : "#7f9048"), M(x, h, z)); } };
const signal = (b: Batch, x: number, z: number) => { cyl(b, "#fffaf0", 0.08, x, 0, 4.6, z); };
const yard = (b: Batch) => { veld(b); rails(b, -3.4); box(b, "#b0805c", -30, 0, -2.0, 30, 0.16, 0.0); box(b, "#fff3dc", 2.2, 0, -8.5, 6.6, 2.8, -6); box(b, "#a8503f", 1.9, 2.8, -8.8, 6.9, 3.1, -5.6); signal(b, -3.6, -5); };
const line = (b: Batch) => { veld(b, 7); rails(b, -1.6); signal(b, 2.9, -3.2); };
const hut = (b: Batch) => { inside("#d8b88a", "#8a6448", "#fffaf0")(b); box(b, "#fffaf0", -2.9, 1.7, -4.2, -1.0, 3.6, -4.05); box(b, "#f4dca0", -2.78, 1.82, -4.06, -1.12, 3.48, -4.0); box(b, "#a5704c", 1.1, 2.3, -4.2, 3.0, 2.4, -3.8); for (let i = 0; i < 4; i++) cyl(b, ["#e2553f", "#4f9ac8", "#ffd23c", "#5fae6a"][i], 0.13, 1.35 + i * 0.42, 2.4, 2.8, -4.0); };
const market = (b: Batch) => { veld(b, 9); for (let i = 0; i < 5; i++) { const x = -8 + i * 4; box(b, "#a5704c", x - 1.4, 0, -4.6, x + 1.4, 0.9, -3.8); for (const s of [-1.35, 1.35]) cyl(b, "#8a6448", 0.05, x + s, 0, 2.7, -3.8); for (let k = 0; k < 7; k++) b.add(new THREE.BoxGeometry(0.42, 0.06, 1.5).rotateX(0.35), col(k % 2 ? "#fffaf0" : ["#e2553f", "#3f8fb8", "#e8a63c"][i % 3]), M(x - 1.26 + k * 0.42, 2.72, -4.0)); for (let k = 0; k < 9; k++) b.add(new THREE.SphereGeometry(0.15, 12, 8), col(["#ff9a3c", "#e2453c", "#8fc05a"][(i + k) % 3]), M(x - 1.15 + (k % 5) * 0.55, 1.02 + 0.2 * Math.floor(k / 5), -4.1)); } };
const carriage = (b: Batch) => { veld(b, 7); box(b, "#a8443c", -5, 0, -0.35, 5, 1.12, -0.1); box(b, "#a8443c", -5, 2.95, -0.35, 5, 4.6, -0.1); for (const x of [-1.62, 1.42]) box(b, "#a8443c", x - (x < 0 ? 3.4 : 0), 1.1, -0.35, x + (x < 0 ? 0.2 : 3.6), 3, -0.1); box(b, "#ffe9b8", -1.5, 1.04, -0.12, 1.5, 1.16, 0.02); box(b, "#ffe9b8", -1.5, 2.92, -0.12, 1.5, 3.04, 0.02); for (const x of [-1.48, 1.4]) box(b, "#ffe9b8", x, 1.1, -0.12, x + 0.1, 3, 0.02); box(b, "#ffd23c", -5, 0.72, -0.1, 5, 0.8, -0.06); box(b, "#7a4a3a", -1.5, 1.1, -2.4, 1.5, 3, -2.3); };
const SETS: Record<string, SetDef> = { yard: ["sand", yard], line: ["sand", line], hut: ["floor", hut], market: ["sand", market], carriage: ["sand", carriage] };
const broom = (p: Pen) => { p.line([[60, 20], [60, 300]], "#c98f58", 15); p.poly([[36, 290], [84, 290], [112, 400], [8, 400]], "#f0cf7a", 12); for (const x of [36, 60, 84]) p.stroke([[60 + (x - 60) * 0.7, 310], [x, 392]], 6); };
const peg = (p: Pen) => { T.rect(p, 60, 20, 160, 150, "#8a5a3c", 12); p.poly([[80, 150], [140, 150], [124, 370], [96, 370]], "#d8a868", 12); };
const apeFace = (p: Pen) => { p.ell(150, 105, 84, 80, "#94835c", 11); for (const s of [-1, 1]) { p.ell(150 + s * 30, 92, 17, 18, "#ffffff", 6); p.ell(150 + s * 28, 94, 7, 9, "#241726", 0); } p.ell(150, 140, 44, 32, "#8a706a", 9); for (const s of [-1, 1]) p.ell(150 + s * 12, 130, 5, 5, "#241726", 0); p.arc(150, 142, 22, 13, 20, 160, 6); p.poly([[76, 58], [92, 8], [208, 8], [224, 58]], "#2f4468", 11); p.line([[70, 60], [230, 60]], "#241f33", 11); };

const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Crew(f, cam, light), on = c.on, t = f / 30;
  /** Wide riding his trolley: the front board of the trolley hides his legs */
  const ride = (x: number, z: number, e: Parameters<Crew["man"]>[4], k = {}, y = -0.12) => c.man(1, WIDE, x, z, e, k, { ground: false }, y);
  const toots = (n: number, f0: number, x: number, y: number, z: number) => { for (let i = 0; i < n; i++) c.item("toot", 260, 250, drawToot, x + i * 0.62, y + 0.1 * Math.sin(t * 9 + i), z, 0.6, f0 + i * 7); };
  switch (id) {
    case 1: { c.brd("RAILWAY\nJOB OPENING", -0.02, 3.35, -0.6, 1.7, 30, "#ffd23c"); if (on(S.BABOON - 3)) c.brd("HIRED!", 0.95, 2.45, 0.6, 1.0, S.BABOON - 3, "#5fae6a", "#ffffff", 0.12); c.man(5, person(2), -1.35, -0.3, on(S.BABOON) ? "shock" : "smile", { look: 1, prop: on(S.BABOON) ? "up" : undefined }); break; }
    case 2: { ride(-0.72, 0.1, on(S.WIDE) ? "smile" : "neutral", { look: 1, prop: on(S.WIDE) ? "salute" : undefined }); c.brd("JACK", 0.72, 2.35, 0.2, 0.9, S.NAME - 3, "#ffd23c"); c.brd("JAMES", -0.72, 2.62, 0.1, 0.95, S.WIDE - 6, "#bfe0f0"); break; }
    case 3: { const x = mix(-9, 6, (f - 224) / 107); c.smoke(x + 1.6, 2.6, -1.5, 1.0, 2.2); c.man(1, WIDE, -0.5, 0.9, on(S.ACC - 14) ? "shock" : "neutral", { look: 1, prop: on(S.ACC - 14) ? "up" : undefined }); if (on(S.ACC)) { c.burst(S.ACC, -0.4, 1.1, 1.2, 2.6, 12); for (let i = 0; i < 5; i++) c.cloud((f - S.ACC - i * 2) / 42, -1.3 + i * 0.45, 0.8 + 0.25 * (i % 3), 1.3, 1.9, "#efe0c0", i); } break; }
    case 4: { c.man(1, WIDE, -0.55, 0, on(S.TROLLEY) ? "smile" : "neutral", { look: 1, prop: "point" }); for (let i = 0; i < 2; i++) c.item("peg", 200, 390, peg, 0.38 + i * 0.42, 1.95, 0.2, 0.42, S.LEGS - 6 + i * 6); break; }
    case 5: { c.brd("MARKET", -0.2, 3.7, -3.4, 2.2, -99, "#ffd23c"); for (let i = 0; i < 4; i++) c.man(5 + i, i % 2 ? woman(i) : person(i), -2.2 + i * 1.9, -2.5, f > S.OX - 10 ? "shock" : "neutral", { look: i < 2 ? 1 : -1 }); break; }
    case 6: { ride(0, 0.1, f > 560 ? "grin" : "neutral", { prop: "belly", look: 1 }); c.think("ape", 534, 0.62, 3.2, 0, 1.75, apeFace); break; }
    case 7: { const x = go(f, 596, -1.0, 1.3); ride(x + 0.75, 0.55, "laugh", { prop: "point", look: 1 }); for (let i = 0; i < 3; i++) c.cloud((t * 1.5 + i / 3) % 1, x - 1.3 - 0.2 * i, 0.2, 0.7, 0.55, "#e8d8b0", i); break; }
    case 8: { const w = Math.sin(f * 0.42); if (f < S.PUSHED + 6) { c.pic("broom", 120, 420, broom, 0.1 + 0.32 * w, 0.72, 0.75, 0.42, -0.35 * w); for (let i = 0; i < 3; i++) c.cloud(((f / 12 + i / 3) % 1), 0.75 + 0.3 * i, 0.15, 0.8, 0.42, "#d8c8a8", i); } c.man(1, WIDE, 1.05, -0.9, "smile", { look: -1, prop: "belly" }); break; }
    case 9: { const p = on(S.PULL - 8); c.man(1, WIDE, -0.62, -0.2, p ? "stern" : "neutral", { look: 1, prop: p ? "point" : "belly" }); if (f > 768) c.think("lev", 772, 0.95, 2.72, 0, 0.95, (q) => T.txt(q, "?", 150, 110, 180, "#e2453c"), 1); break; }
    case 10: { const x = mix(-7.5, -0.4, ramp(f, 826, 872)); c.smoke(x + 1.6, 2.6, -1.4, 1.0, 1.6); toots(2, S.WHISTLE, 0.2, 3.35, 0); c.brd("2 TOOTS = TRACK 2", 0, 4.6, 0, 3.2, 880, "#ffd23c"); if (on(S.LEARN - 6)) c.no(1.2, 1.95, 1.4, 0.55, S.LEARN - 4, true); break; }
    case 11: { if (on(S.HIM)) c.glint(0, 1.4, 0.8, 1.5, 4); c.brd("ON DUTY: JACK", 0, 2.95, -0.3, 1.9, S.HIM + 4, "#5fae6a", "#ffffff"); break; }
    case 12: case 14: { const sh = id === 14 || on(S.LOOK + 12); c.man(6, woman(0), -0.35, -0.7, id === 14 ? "stern" : sh ? "shock" : "neutral", { look: 1, prop: id === 14 ? "point" : sh ? "up" : undefined }, { ground: false }, 0.42); c.man(7, person(2, { hat: "boater" }), 0.75, -1.2, sh ? "shock" : "smile", { look: 1 }, { ground: false }, 0.42); if (id === 12) c.sign(-0.35, 2.78, -0.05, S.LOOK + 14, "!", 0.5); else c.item("bal", 600, 330, (p) => T.drawBalloon(p, "EXCUSE ME!", -1, 78), 0.05, 3.0, 0.2, 1.5, S.COMPLAIN - 7); break; }
    case 13: { c.brd("HELLO", 0.62, 2.35, 0.2, 0.7, 1102, "#ffffff"); break; }
    case 15: { [0, 1, 2].forEach((i) => c.man(8 + i, BOSS(i), [-1.35, -0.62, 1.35][i], [0.1, -0.7, -0.1][i], "stern", { look: i < 2 ? 1 : -1, prop: i === 1 ? "clipboard" : "belly" })); c.brd("TEST", 0.25, 2.75, 0.1, 1.0, S.TEST - 4, "#e2453c", "#ffffff"); break; }
    case 16: { const n = Math.min(5, Math.max(0, Math.floor((f - 1264) / 17) + 1)); c.man(8, BOSS(0), -1.5, 0.2, on(1330) ? "shock" : "stern", { look: 1, prop: "clipboard" }); c.man(9, BOSS(1), 1.55, -0.1, on(1330) ? "shock" : "stern", { look: -1, prop: on(1330) ? "up" : "belly" }); for (let i = 0; i < n; i++) c.no(-1.2 + i * 0.6, 3.2, 0, 0.56, 1264 + i * 17, true); if (f < 1335) toots(1, 1256 + 17 * n, -0.1, 2.6, 0.3); c.smoke(-3.4, 2.7, -3.4, 0.9, 0.8); break; }
    case 17: { c.item("contract", 360, 480, (p) => { drawSheet(p, "JOB", 4); T.at(p, 180, 370, 0.5, (q) => { q.ell(0, 0, 60, 52, "#6b5548", 0); for (let i = 0; i < 4; i++) q.ell(-54 + i * 36, -66, 17, 28, "#6b5548", 0); }); }, 0.72, 1.72, 0.7, 0.72, 1366, 0.07); c.man(8, BOSS(0), -1.05, -0.5, "smile", { look: 1, prop: "point" }); break; }
    case 18: { for (let i = 0; i < 4; i++) c.item(`coin${i}`, 160, 160, drawCoin, -0.95 + i * 0.27, 1.12 + 0.05 * (i % 2), 0.95, 0.34, S.CENTS + i * 3); c.brd("20¢ A DAY", -0.5, 3.0, 0, 1.25, S.CENTS + 2, "#ffd23c"); c.item("beer", 280, 310, drawBeer, 0.86, 1.32, 0.95, 0.55, S.BEER); c.brd("½ BEER A WEEK", 0.42, 2.55, 0.1, 1.5, S.BEER + 4, "#f0a92e"); break; }
    case 19: { const n = Math.min(9, 1 + Math.floor(ramp(f, 1493, S.NINE + 6) * 8.2)); c.cal("YEAR", String(n), 0.98, 2.2, 0.2, 0.85); break; }
    case 20: { const x = mix(6, -9, (f - 1538) / 90); c.smoke(x + 1.6, 2.6, -1.5, 1.0, -1.4); c.brd("MISTAKES: 0", 0, 4.0, 0.2, 2.9, S.MISTAKE - 8, "#fffaf0", "#3f8a4a"); break; }
    case 21: { ride(-0.62, 0, on(S.PAID) ? "laugh" : "smile", { look: 1, prop: "belly" }); c.item("beer", 280, 310, drawBeer, 1.08, 1.5 + 0.04 * Math.sin(t * 5), 0.72, 0.4, S.PAID - 40); if (on(S.PAID)) c.glint(1.1, 1.8, 0.9, 0.6, 3); break; }
  }
  return c.out;
};
export class World extends EasyWorld {
  j = new Ape(2); cap = railCap(); ox = ox(3); train = engineModel(); car = coach();
  levers = Array.from({ length: 4 }, (_, i) => group((b) => { b.add(beam(V(0, 0, 0), V(0, 1.15, 0), 0.035), col("#aab6c2")); b.add(new THREE.SphereGeometry(0.075, 14, 10), col(["#e2453c", "#ffd23c", "#3f7fc4", "#5fae6a"][i]), M(0, 1.2, 0)); }));
  frame = group((b) => { box(b, "#4a5a6a", -0.85, 0.16, -0.2, 0.85, 0.42, 0.2); });
  arm = group((b) => { box(b, "#e2453c", 0, -0.14, 0, 1.25, 0.14, 0.06); box(b, "#ffffff", 0.9, -0.14, 0.055, 1.05, 0.14, 0.07); });
  trolley = group((b) => { box(b, "#c8604a", -0.62, 0.3, -0.42, 0.62, 0.42, 0.42); box(b, "#c8604a", -0.62, 0.1, 0.36, 0.62, 0.98, 0.42); box(b, "#ffd23c", -0.56, 0.62, 0.42, 0.56, 0.7, 0.44); for (const x of [-0.4, 0.4]) for (const z of [-0.36, 0.36]) b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 22).rotateX(PI / 2), col("#4a4652"), M(x, 0.2, z)); });
  handle = group((b) => { b.add(beam(V(-0.6, 0.42, 0), V(-0.95, 1.05, 0), 0.03), col("#4a4652")); });
  cart = group((b) => { box(b, "#b07a4c", -1.1, 0.62, -0.5, 0.9, 0.78, 0.5); for (const z of [-0.5, 0.44]) box(b, "#c98f58", -1.1, 0.78, z, 0.9, 1.1, z + 0.06); for (const z of [-0.6, 0.6]) { b.add(new THREE.TorusGeometry(0.5, 0.06, 8, 28), col("#7a4f33"), M(-0.2, 0.56, z)); for (let k = 0; k < 4; k++) b.add(new THREE.BoxGeometry(0.06, 1.0, 0.05).rotateZ((k * PI) / 4), col("#7a4f33"), M(-0.2, 0.56, z)); } b.add(beam(V(0.9, 0.72, 0.35), V(2.6, 0.85, 0.35), 0.04), col("#7a4f33")); b.add(new THREE.SphereGeometry(0.4, 16, 10).scale(1.2, 0.7, 0.9), col("#e8c46a"), M(-0.6, 1.1, 0)); });
  table = T.tableModel("#a5704c", 1.4, 0.92);
  constructor() { super(S.SHOTS, SETS, stage); this.j.hat.add(this.cap); this.movers(this.j, this.ox, this.train, this.car, ...this.levers, this.frame, this.arm, this.trolley, this.handle, this.cart, this.table); }
  protected act(id: number, f: number, put: Put) {
    const J = this.j, t = f / 30; this.cap.visible = ![2, 5, 7, 8, 9].includes(id);
    /** lever frame at (x, z); pulled = which lever leans, by how much */
    const lev = (x: number, z: number, n: number, k: number, s = 1) => { put(this.frame, x, 0, z, 0, s); this.levers.forEach((l, i) => put(l, x + (i - 1.5) * 0.4 * s, 0.4 * s, z, 0, s, 0, i === n ? 0.75 * k : -0.12)); return [x + (n - 1.5) * 0.4 * s, 0.4 * s + 1.2 * s * Math.cos(0.75 * k), z + 1.2 * s * Math.sin(0.75 * k)] as const; };
    /** baboon at the levers with one hand on lever n */
    const work = (x: number, z: number, s: number, n: number, k: number, o = {}) => { const [lx, ly, lz] = lev(x, z + 0.5, n, k * 0.6, 0.95), L = n < 2, h: [number, number, number] = [(lx - x) / s, (ly - 0.16) / s, (lz - z) / s]; J.pose(f, x, 0.16, z, 0, s, { ...(L ? { l: h } : { r: h }), ...o }); };
    const trol = (x: number, z: number) => { put(this.trolley, x, 0, z); };
    const loco = (x: number, z: number, n = 1) => { put(this.train, x, 0.17, z); if (n) put(this.car, x - 4.4, 0.17, z); };
    switch (id) {
      case 1: { const k = clamp01(Math.sin(f / 9)); loco(mix(-9, 5, f / 108), -3.4); work(0, 0.2, 1.35, 2, k, { turn: f > 88 ? 0 : 0.25, wink: f > 98 && f < 106 ? 1 : 0, jaw: f > 96 ? 0.6 : 0 }); break; }
      case 2: trol(-0.72, 0.35); J.pose(f, 0.72, 0.0, 0.2, -0.1, 1.25, { l: [-0.45, 0.6, 0.2], r: f > S.NAME - 4 && f < 165 ? [0.5, 1.35 + 0.1 * Math.sin(f * 0.6), 0.2] : undefined, jaw: f > S.NAME && f < 160 ? 0.6 : 0, lx: f > 170 ? -0.7 : 0 }); break;
      case 3: loco(mix(-9, 6, (f - 224) / 107), -1.6, 1); put(this.arm, 2.9, 4.2, -3.1); break;
      case 4: { const x = mix(3.2, 0.62, ramp(f, 378, S.TROLLEY + 4)); trol(x, 0.5); break; }
      case 5: { const x = go(f, 418, -1.6, 1.0); put(this.cart, x - 1.1, 0.02 * Math.abs(Math.sin(f * 0.4)), 0); this.ox.pose(f, x + 1.35, 0, 0, 0, 1.05, { dist: x }); J.pose(f, x - 0.75, 0.78, 0.1, 1.0, 1.05, { sit: 1, l: [-0.25, 0.75, 0.5], r: [0.25, 0.75, 0.5], turn: f > S.OX ? -0.9 : 0, wink: f > 492 && f < 502 ? 1 : 0 }); break; }
      case 6: trol(0, 0.35); break;
      case 7: { const x = go(f, 596, -1.0, 1.3); trol(x + 0.75, 0.8); J.pose(f, x - 0.45, 0, 0.5, PI / 2 - 0.3, 1.25, { dist: x, l: [-0.2, 0.95, 0.5], r: [0.2, 0.95, 0.5], turn: -0.5 }); break; }
      case 8: { const w = Math.sin(f * 0.42); if (f < S.PUSHED + 6) J.pose(f, -0.35, 0, 0.3, 0.15, 1.3, { l: [0.18 + 0.1 * w, 0.95, 0.4], r: [0.45 + 0.2 * w, 0.62, 0.42], turn: 0.3, tilt: 0.08 * w }); else { const x = mix(-1.4, 0.0, ramp(f, S.PUSHED + 6, 732)); trol(x + 0.85, 0.7); J.pose(f, x - 0.35, 0, 0.4, PI / 2 - 0.4, 1.3, { dist: x, l: [-0.2, 0.95, 0.5], r: [0.2, 0.95, 0.5], turn: -0.6 }); } break; }
      case 9: { const k = ramp(f, S.PULL - 8, S.PULL + 4); lev(-0.35, -0.5, 1, k); J.pose(f, 0.82, 0.0, 0.3, -0.45, 1.1, { sit: 1, nod: 0.1, tilt: 0.2 * Math.sin(f / 13), lx: -0.6, wide: f > S.PULL ? 1.2 : 1, l: [-0.2, 0.35, 0.45], r: [0.25, 0.35, 0.45] }); break; }
      case 10: { const x = mix(-7.5, -0.4, ramp(f, 826, 872)); loco(x, -1.6); put(this.arm, 2.9, 4.2, -3.1, 0, 1, 0.6 * ramp(f, S.LEARN - 6, S.LEARN + 6)); J.pose(f, 1.05, 0, 1.3, -0.3, 1.0, { sit: 1, lx: -0.8, nod: f > S.LEARN ? 0.2 * Math.sin((f - S.LEARN) * 0.6) : 0, tilt: f > 850 && f < 880 ? 0.25 : 0, l: [-0.2, 0.35, 0.45], r: [0.25, 0.35, 0.45] }); break; }
      case 11: { const q = Math.floor((f - 950) / 18) % 4, k = Math.sin(clamp01(((f - 950) % 18) / 17) * PI); work(0, 0.3, 1.3, [1, 2, 0, 3][q], k, { turn: [-0.15, 0.15, -0.35, 0.35][q], jaw: 0.3 * k }); break; }
      case 13: work(0, 0.3, 1.3, 2, 0.3, { l: [-0.55, 1.3 + 0.12 * Math.sin(f * 0.8), 0.25], jaw: 0.6, wide: 1.15 }); break;
      case 15: J.pose(f, 0.25, 0, 0.35, 0, 1.2, { sit: 0, lx: 0.7 * Math.sin(f / 10), ly: 0.5, l: [-0.12, 0.62, 0.32], r: [0.12, 0.62, 0.32], wide: f > S.TEST ? 1.25 : 1 }); break;
      case 16: { const k = Math.sin(clamp01(((f - 1250) % 17) / 16) * PI), q = Math.floor((f - 1250) / 17) % 4; loco(-4.9, -3.4, 0); if (f < 1340) work(0, 0.3, 1.3, [2, 0, 3, 1][q], k, { turn: [0.15, -0.35, 0.35, -0.15][q] }); else { lev(0, 0.8, 0, 0, 0.95); J.pose(f, 0, 0.16, 0.3, 0, 1.3, { l: [-0.5, 1.5, 0.15], r: [0.5, 1.5, 0.15], jaw: 0.8 }); } break; }
      case 17: J.pose(f, 0.1, 0, 0.3, 0.05, 1.3, { r: [0.36, 1.05, 0.35], jaw: 0.5, wink: f > 1384 && f < 1394 ? 1 : 0 }); break;
      case 18: put(this.table, 0, 0, 0.45); J.pose(f, 0, 0.0, -0.45, 0, 1.4, { l: [-0.4, 0.78, 0.55], r: f > S.BEER ? [0.42, 0.95, 0.75] : [0.4, 0.78, 0.55], turn: f > S.BEER ? 0.35 : -0.3, ly: -0.5, wide: f > S.BEER && f < S.BEER + 20 ? 1.3 : 1, jaw: f > S.BEER ? 0.4 : 0 }); break;
      case 19: { const k = clamp01(Math.sin(f / 5)); work(-0.25, 0.2, 1.35, Math.floor(f / 16) % 2 ? 2 : 1, k); break; }
      case 20: loco(mix(6, -9, (f - 1538) / 90) , -1.6, 0); put(this.arm, 2.9, 4.2, -3.1, 0, 1, 0.6); J.pose(f, 0, 0, 1.2, 0, 1.35, { r: [0.42, 1.35, 0.3], l: [-0.3, 0.7, 0.3], turn: 0.1 * Math.sin(t * 2) }); break;
      case 21: trol(-0.62, 0.35); J.pose(f, 0.72, 0, 0.35, -0.12, 1.25, { sit: 0, r: [0.38, 0.98 + 0.03 * Math.sin(t * 5), 0.32], jaw: f > S.PAID ? 0.7 : 0.1, lid: f > S.PAID ? 0.4 : 0.1, wink: f > 1722 && f < 1734 ? 1 : 0 }); break;
    }
  }
}
