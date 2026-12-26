// Who stands where, with which face, per shot; plus drawn effect cards (splashes, puffs, question marks, maps).
import { bodyFront, bodySide, fxBurst, fxContact, fxCreak, fxPuff, fxRing, fxSplash, Expr, FrontOpts, SideOpts, Outfit, Pen, SKINS, KID } from "../bridge/toon";
import type { FxPlace, Place } from "../bridge/cast";
import * as THREE from "three";
import { DECK, FPS, GROUND, PLUG, POPS, REVERSE, STUCK, SUGAR, BIT_Y, V3, bargeAt, boatAt, clamp01, caveWater, holeAt, ramp, rigAt, tubAt, FALL_H } from "./story";

export type Stage = { places: Place[]; fx: FxPlace[] };
type P2 = [number, number];
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const q = (v: number, n = 30) => Math.round(v * n) / n;
const LEAD = 2;

// ---------------- wardrobe ----------------
const crewO = (i: number): Outfit => ({ jacket: ["#e0672b", "#d9822b", "#c9502f"][i % 3], pants: "#39506e", boots: "#4a3426", hat: "hardhat", cap: ["#f2c230", "#f4efe2", "#f2c230"][i % 3],
  skin: SKINS[(i * 3 + 1) % 4], ...(i % 3 === 0 ? { moustache: "#4a3426" } : {}), ...(i % 3 === 1 ? { build: "stout" as const } : {}) });
const minerO = (i: number): Outfit => ({ jacket: ["#3f6fb5", "#4b7f8f", "#5a68a8", "#3f6fb5"][i % 4], pants: "#3b3f52", boots: "#4a3426", hat: "hardhat", cap: ["#e2453c", "#f2c230", "#f4efe2"][i % 3],
  skin: SKINS[(i * 5 + 2) % 4], ...(i % 4 === 2 ? { moustache: "#2a201a" } : {}) });
const SPARKY: Outfit = { jacket: "#e8b52e", pants: "#3b3f52", boots: "#4a3426", hat: "hardhat", cap: "#3f8fd0", skin: SKINS[1] };
const SUIT_A: Outfit = { jacket: "#4a4f63", pants: "#3b3f52", boots: "#2a201a", hat: "hair", hair: "#6a4a30", belt: null, build: "stout", moustache: "#4a3020", skin: SKINS[0] };
const SUIT_B: Outfit = { jacket: "#8c3b4a", pants: "#3b3f52", boots: "#2a201a", hat: "hair", hair: "#2a201a", skin: SKINS[3] };
const FISHER: Outfit = { jacket: "#5d7a3a", pants: "#6a5a48", boots: "#4a3426", hat: "cap", cap: "#d8c08a", skin: SKINS[2] };

const tier = (d: number): [number, number, number] => (d < 6.5 ? [1080, 1800, 1.8] : d < 16 ? [480, 800, 0.8] : [240, 400, 0.4]);
const lid = (f: number, i: number) => { const n = (f + Math.floor(hh(i, 9) * 60)) % (44 + Math.floor(hh(i, 8) * 26)); return n < 4 ? [0.5, 1, 1, 0.5][n] : 0; };
type Opt = { expr: Expr; mode?: FrontOpts["mode"]; side?: boolean; mirror?: boolean; phase?: number; look?: number; wave?: number; tilt?: number; roll?: number; scale?: number; ground?: boolean; blink?: boolean };

export class Cast {
  out: Stage = { places: [], fx: [] };
  constructor(private f: number, private cam: THREE.Vector3, private light: number) {}
  who(i: number, o: Outfit, x: number, y: number, z: number, k: Opt) {
    const d = this.cam.distanceTo(new THREE.Vector3(x, y + 1, z)), [w, h, s] = tier(d);
    const blink = k.blink === false ? 0 : lid(this.f, i), phase = q(k.phase ?? 0, 24), light = k.mirror ? Math.PI - this.light : this.light, seed = (i % 7) + 1;
    const wave = k.wave === undefined ? undefined : q(k.wave, 24), tilt = q(k.tilt ?? 0, 1);
    const fo: FrontOpts = { expr: k.expr, mode: k.mode ?? "stand", look: k.look ?? 0, blink, phase, light, seed, wave, tilt };
    const so: SideOpts = { expr: k.expr, mode: k.mode === "march" ? "march" : "stand", blink, phase, light, seed };
    this.out.places.push({ key: `${k.side ? "S" : "F"}|${JSON.stringify(o)}|${JSON.stringify(k.side ? so : fo)}`, x, y, z, mirror: k.mirror, roll: k.roll, scale: k.scale,
      draw: (p) => (k.side ? bodySide(p, o, so) : bodyFront(p, o, fo)), size: [w, h, s] });
    if (k.ground !== false) this.blob(x, y, z, k.scale ?? 1);
  }
  blob(x: number, y: number, z: number, s = 1) {
    this.out.fx.push({ key: "blob|contact|lake", cw: 128, ch: 128, draw: (p) => fxContact(p, "#70729a"), x, y: y + 0.022, z, w: 0.62 * s, h: 0.46 * s, flat: true });
  }
  card(key: string, cw: number, ch: number, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, h: number, more: Partial<FxPlace> = {}) {
    if (w > 0.005) this.out.fx.push({ key, cw, ch, draw, x, y, z, w, h, ...more });
  }
  splash(f0: number, x: number, y: number, z: number, size: number, dur = 20) {
    const u = (this.f - f0) / dur;
    if (u < 0 || u >= 1) return;
    const k = q(u, 20);
    this.card(`splash${k}`, 800, 800, (p) => fxSplash(p, k), x, y + size * 0.36, z, size, size);
    this.card(`ring${k}`, 600, 600, (p) => fxRing(p, k), x, y + 0.05, z, size * 1.5, size * 1.5, { flat: true });
  }
  puff(u: number, x: number, y: number, z: number, size: number) {
    if (u <= 0 || u >= 1) return;
    const k = q(u, 20);
    this.card(`puff${k}`, 300, 300, (p) => fxPuff(p, k), x, y, z, size, size, { soft: true });
  }
  mark(x: number, y: number, z: number, size: number, rot: number, kind: "?" | "!") {
    this.card(`mark${kind}`, 200, 260, (p) => {
      if (kind === "?") p.line([[55, 85], [62, 50], [100, 34], [140, 52], [144, 92], [112, 124], [100, 160]], "#ffd84a", 26);
      else p.line([[100, 40], [100, 160]], "#ff6a4a", 28);
      p.ell(100, 214, 17, 17, kind === "?" ? "#ffd84a" : "#ff6a4a", 11);
    }, x, y, z, size * 0.77, size, { rot });
  }
}

/** treasure-map style chart; the two maps mark the mine in clearly different places */
const map = (p: Pen, right: boolean) => {
  const paper: P2[] = [[24, 40], [170, 24], [330, 44], [476, 26], [478, 350], [330, 372], [170, 352], [24, 370]];
  p.poly(paper, "#f3e4bd", 11);
  p.stroke([[170, 30], [170, 350]], 4, "#d2bd8c"); p.stroke([[330, 48], [330, 368]], 4, "#d2bd8c");
  p.ell(250, 190, 150, 100, "#5fb3d8", 8);
  const x = right ? 335 : 165, y = right ? 225 : 150;
  p.stroke([[x - 34, y - 34], [x + 34, y + 34]], 22); p.stroke([[x + 34, y - 34], [x - 34, y + 34]], 22);
  p.stroke([[x - 34, y - 34], [x + 34, y + 34]], 13, "#e2453c"); p.stroke([[x + 34, y - 34], [x - 34, y + 34]], 13, "#e2453c");
};

/** deck position -> world, following the rig's tilt */
export const onRig = (id: number, f: number, x: number, z: number): { p: V3; roll: number } | null => {
  const r = rigAt(id, f);
  if (!r) return null;
  const c = Math.cos(r.roll), s = Math.sin(r.roll);
  return { p: [x * c - DECK * s, x * s + DECK * c + r.y, z], roll: r.roll };
};

export const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Cast(f, cam, light), t = f / FPS, after = (n: number) => f >= n - LEAD;
  const crew = (n: number, xs: number[], z: number, k: (i: number) => Opt) => { for (let i = 0; i < n; i++) { const d = onRig(id, f, xs[i], z + 0.25 * hh(i, 2)); if (d) c.who(i, crewO(i), ...d.p, { roll: d.roll * 0.35, ...k(i) }); } };
  if (id === 1 && f < 52) crew(3, [-1.15, 0.05, 1.2], 4, (i) => ({ expr: after(36) ? (i === 1 ? "smile" : "grin") : i === 2 ? "whistle" : "smile_closed", look: i === 0 ? 1 : i === 2 ? -1 : 0 }));
  if (id === 2) {
    crew(3, [-3.6, 1.4, 3.6], 4.2, (i) => ({ expr: i === 1 ? "whistle" : "neutral" }));
    c.who(11, FISHER, 11.2, 0.2 + 0.05 * Math.sin(t * 2), 30, { expr: after(244) ? "smile_closed" : "whistle", mode: "sit", ground: false });
    const u = (t * 0.6) % 1;
    c.card(`ring${q(u, 20)}`, 600, 600, (p) => fxRing(p, q(u, 20)), 13.7, 0.05, 31, 1.6, 1.6, { flat: true });
  }
  if (id === 3) {
    if (f >= STUCK - 1) { const u = clamp01((f - STUCK + 1) / 9); if (u < 1) c.card(`burst${q(u, 10)}`, 500, 500, (p) => fxBurst(p, q(u, 10)), 0, BIT_Y - 0.6, 1.4, 5, 5); }
    if (f > STUCK + 4) for (const s of [-1, 1]) c.card(`creak${f % 5}`, 300, 300, (p) => fxCreak(p, (f % 5) / 5), s * 1.7, BIT_Y + 0.4, 1.4, 1.5, 1.5, { rot: -s * 1.4 });
    else if (f < STUCK) for (let i = 0; i < 4; i++) { const u = (t * 2.4 + i / 4) % 1; c.puff(u, (i % 2 ? 1 : -1) * (0.5 + u), -47 + 0.5 * i, 1.2, 1.4 + u); }
  }
  if (id === 4) {
    if (f < 440) crew(3, [-1.2, 0.05, 1.25], 4, (i) => ({ expr: !after(377) ? "neutral" : f < 422 ? (i === 1 ? "shock" : "nervous") : "nervous", look: f < 420 ? 0 : i === 0 ? 1 : i === 2 ? -1 : 0, blink: true }));
    else {
      const b = boatAt(f), y = 0.32 + 0.06 * Math.sin(t * 9);
      [-0.95, 0.0, 0.95].forEach((dx, i) => c.who(i, crewO(i), b.x + dx, y, b.z + 0.25 - 0.3 * Math.abs(dx), { expr: i === 1 ? "stern" : "nervous", mode: "sit", ground: false }));
      const u = (t * 2.2) % 1; c.card(`ring${q(u, 20)}`, 600, 600, (p) => fxRing(p, q(u, 20)), b.x - 0.6, 0.05, b.z - 2.4, 3.6, 3.6, { flat: true });
    }
  }
  if (id === 3 || id === 5 || id === 10) {
    const fled = id === 10;
    if (!fled) for (let i = 0; i < 5; i++) c.who(20 + i, minerO(i), -7.4 + i * 3.3 + 0.8 * hh(i), -60, -2.2 - 1.2 * (i % 2), { expr: i % 2 ? "smile_closed" : "whistle", side: i % 2 === 0, mirror: i % 4 === 0, scale: 1.15 });
  }
  if (id === 10) {
    const w = holeAt(f);
    for (let i = 0; i < 12; i++) { // salt chunks breaking off the widening hole
      const u = (t * 0.9 + hh(i, 4)) % 1, s = i % 2 ? 1 : -1, y = -41 - 8 * hh(i, 5) - 9 * u * u, k = 0.3 + 0.5 * hh(i, 6);
      if (f > 1262) c.card("chunk", 200, 200, (p) => p.poly([[40, 60], [120, 26], [172, 90], [140, 166], [54, 150]], "#fbf7f2", 13), s * w * (0.95 - 0.5 * u), y, 1.5, k, k, { rot: u * 5 + i });
    }
    for (let i = 0; i < 5; i++) { const u = (t * 1.8 + i / 5) % 1; c.puff(u, (hh(i) - 0.5) * 3 * w, caveWater(f) + 0.5 + 1.2 * u, 1.8, 2.4 + 2 * u); }
  }
  if (id === 6) {
    const alarm = after(694);
    if (f < 622) for (let i = 0; i < 7; i++) {
      const walk = i % 3 === 0, x = [-1.9, 0.6, 2.6, -5, 5.2, -3.4, 3.8][i], z = [1.5, -1.5, 3.2, -8, -10, -14, -17][i], dx = walk ? 1.3 * ((f - 548) / FPS) : 0;
      c.who(20 + i, minerO(i), x + dx, 0, z, { expr: i % 2 ? "whistle" : "smile_closed", mode: walk ? "march" : "stand", side: walk || i === 4, mirror: false, phase: t % 1 });
    } else if (f < 655 || (f >= 692 && f < 727)) {
      const saw = after(649);
      c.who(31, SPARKY, -2.35, 0, -1, { expr: alarm ? "shock" : saw ? "shock" : f < 636 ? "smile_closed" : "neutral", look: saw ? 1 : -1, wave: alarm ? 0.5 + 0.5 * Math.sin(t * 16) : undefined, blink: !saw });
      if (saw && !alarm) c.mark(-1.55, 2.25, -0.9, 0.62 * clamp01((f - 647) / 4), 0.2, "!");
      if (alarm) for (const s of [-1, 1]) c.mark(-2.3 + s * 0.62, 2.3, -0.9, 0.46, s * 0.3, "!");
    } else if (f < 692) {
      [[-0.6, -6], [3.1, -5.4]].forEach(([x, z], i) => c.who(22 + i, minerO(i + 1), x, 0, z, { expr: "shock", look: i ? -1 : 1, mode: "stand" }));
      for (let i = 0; i < 4; i++) { const u = (t * 2.3 + i / 4) % 1; c.card(`splash${q(u, 12)}`, 800, 800, (p) => fxSplash(p, q(u, 12)), 2.2 + (hh(i) - 0.5) * 2.4, 1.0, -11.2, 3.4, 3.4); }
    } else {
      const y = 5.2 * ramp(f, 735, 800) + 0.16;
      for (let i = 0; i < 6; i++) c.who(24 + i, i === 2 ? SPARKY : minerO(i), 5.0 + (i % 3) * 1.08 + (i > 2 ? 0.4 : 0), y, i > 2 ? -0.75 : 0.25, { expr: after(752) ? (["relief", "relief_open", "grin"] as Expr[])[i % 3] : "nervous", ground: false });
    }
  }
  if (id === 7 || id === 1) {
    if (id === 7 && f >= 815) for (let i = 0; i < 11; i++) { const b = bargeAt(7, f, i); if (b && Math.hypot(b.x, b.z) < 9) c.puff(((t * 2 + hh(i)) % 1), b.x, b.y + 1, b.z, 7); }
    if (id === 7) { for (let i = 0; i < 6; i++) c.splash(940 + i * 6, -36 + 5 * hh(i, 2), -0.8, -44 + 6 * hh(i, 3), 7 + 4 * hh(i), 20); }
  }
  if (id === 8) {
    [-1.05, 0.05, 1.15].forEach((x, i) => c.who(i, crewO(i), x, GROUND, 63 + 0.2 * (i % 2), { expr: i === 1 ? "neutral" : i ? "nervous" : "dazed", look: i === 0 ? 1 : i === 2 ? -1 : 0 }));
    [-1.05, 0.05, 1.15].forEach((x, i) => { const u = clamp01((f - 990 - i * 7) / 6); c.mark(x + 0.06, GROUND + 2.42 + 0.05 * Math.sin(t * 5 + i), 63.1, 0.55 * u, 0.15 * Math.sin(t * 4 + i * 2), "?"); });
  }
  if (id === 9) {
    const up = tubAt(9, f).plug;
    c.who(41, KID, -0.75, 0.12, -1.55, { expr: f < PLUG ? "smile" : f < 1112 ? "grin" : f < SUGAR ? "neutral" : f < 1170 ? "shock" : f < 1205 ? "nervous" : "shock", look: 1, wave: up > 0 && f < 1112 ? 0.7 : undefined, scale: 1.25, ground: false });
    if (f >= SUGAR - 2) for (let i = 0; i < 7; i++) c.puff((f - SUGAR + 2) / 16, -1.6 + i * 0.55, 0.7 + 0.3 * (i % 2), 0.95, 1.3);
  }
  if (id === 14) c.who(41, KID, -0.35, 0.12, -1.55, { expr: "laugh", scale: 1.25, ground: false });
  if (id === 11 && f >= 1528) {
    for (let i = 0; i < 9; i++) { const u = (t * 1.1 + i / 9) % 1; c.puff(u, (hh(i, 1) - 0.5) * 17, -FALL_H + 2 + 4 * u, -7 - 3 * hh(i, 2), 9 + 6 * u); }
    for (let i = 0; i < 3; i++) c.who(i, crewO(i), 11 + i * 1.7, 1, 0.8, { expr: "shock", scale: 1.7 });
  }
  if (id === 11 && f < 1528 && after(REVERSE)) c.who(11, FISHER, 8.4, 1, 6.5, { expr: "shock", look: 1 });
  if (id === 12) {
    if (f < 1650) {
      const all: [Outfit, number, number][] = [[crewO(0), -1.5, 63.4], [minerO(0), -0.5, 63.9], [SPARKY, 0.5, 63.9], [crewO(1), 1.5, 63.4], [minerO(2), -1.0, 62.2], [crewO(2), 0.05, 62.3], [minerO(1), 1.05, 62.2]];
      all.forEach(([o, x, z], i) => { const hop = Math.max(0, Math.sin((t * 2.4 + hh(i)) * Math.PI)) * 0.16 * Math.min(1, Math.max(0, (f - 1624) / 9)); c.who(50 + i, o, x, GROUND + hop, z, { expr: after(1627) ? (i % 2 ? "laugh" : "relief_open") : "relief", wave: i % 2 && after(1627) ? 0.5 + 0.5 * Math.sin(t * 12 + i) : undefined }); });
    } else {
      const no = after(1692), end = after(1745);
      c.who(61, SUIT_A, -0.72, GROUND, 63.5, { expr: end ? "neutral" : no ? "stern" : "smile_closed", look: end ? 0 : 1 });
      c.who(62, SUIT_B, 0.72, GROUND, 63.5, { expr: end ? "nervous" : no ? "stern" : "smile_closed", look: end ? 0 : -1 });
      const j = no && !end ? 0.05 * Math.sin(t * 14) : 0, y = GROUND + 0.86 - 0.1 * ramp(f, 1743, 1755);
      c.card("mapL", 500, 400, (p) => map(p, false), -0.76, y + j, 63.75, 0.98, 0.78, { rot: 0.06 }); c.card("mapR", 500, 400, (p) => map(p, true), 0.76, y - j, 63.78, 0.98, 0.78, { rot: -0.06 });
      if (end) { const u = (t * 0.7) % 1; c.card(`ring${q(u, 20)}`, 600, 600, (p) => fxRing(p, q(u, 20)), 0, 0.06, 45, 14, 14, { flat: true }); }
    }
  }
  if (id === 13) POPS.forEach(([x, z, f0], i) => { c.splash(f0 - 2, x, 0, z + 1.5, 7.5 + 2 * hh(i), 24); c.splash(f0 + 13, x, 0, z + 1.5, 4.5, 18); });
  return c.out;
};
