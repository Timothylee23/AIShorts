// Timeline of "The Lake That Went Down the Drain", timed to lake-short/voice/words.json (30 fps): shots, story physics
// (water level, whirlpool, rig tilt, barges), cameras and lens. World: lake surface y = 0, shore y = GROUND, hole at x = z = 0.
import { V3, clamp01, smooth, glide, Cam } from "../bridge/story";
export type { V3, Cam };
export { clamp01, smooth, glide };

export const FPS = 30, TOTAL = 1995, GROUND = 1.2, LAKE_R = 58, DECK = 3.4, FALL_H = 46;
export type Light = "day" | "mine";
export type SetName = "lake" | "cut" | "mine" | "tub" | "canal";
export type ShotDef = { id: number; a: number; b: number; set: SetName; light: Light; az?: number; el?: number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 127, set: "lake", light: "day" },              // hook: one small hole / drained an entire lake
  { id: 2, a: 127, b: 279, set: "lake", light: "day" },            // 1980, Louisiana, the rig, ten feet deep
  { id: 3, a: 279, b: 355, set: "cut", light: "day", az: 150 },    // a thousand feet down, stuck
  { id: 4, a: 355, b: 478, set: "lake", light: "day" },            // the rig tilts, the crew leaves
  { id: 5, a: 478, b: 548, set: "cut", light: "day", az: 150 },    // underneath that lake ...
  { id: 6, a: 548, b: 786, set: "mine", light: "mine", az: 140 },  // salt mine, electrician, alarm, lift
  { id: 7, a: 786, b: 974, set: "lake", light: "day" },            // the lake does not: whirlpool
  { id: 8, a: 974, b: 1053, set: "lake", light: "day", az: 130 },  // how does one little hole do that
  { id: 9, a: 1053, b: 1237, set: "tub", light: "day", az: 130 },  // the sugar bathtub
  { id: 10, a: 1237, b: 1376, set: "cut", light: "day", az: 150 }, // fresh water eats salt
  { id: 11, a: 1376, b: 1614, set: "canal", light: "day", az: 125 }, // canal runs backwards, waterfall
  { id: 12, a: 1614, b: 1792, set: "lake", light: "day", az: 130 }, // nobody died / whose map
  { id: 13, a: 1792, b: 1946, set: "lake", light: "day" },         // refilled, barges pop up
  { id: 14, a: 1946, b: TOTAL, set: "tub", light: "day", az: 130 }, // like bath toys
];
export const XFADE: Record<number, number> = { 9: 8, 10: 8, 13: 8 };
export const FLASH_AT = 127;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
/** 0 -> 1 between frames a and b, eased */
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));

// ---------------- lake physics ----------------
/** level = surface height at the rim, depth/rad = whirlpool funnel, swirl = foam arms 0..1 */
export type Lake = { level: number; depth: number; rad: number; swirl: number };
const calm: Lake = { level: 0, depth: 0, rad: 10, swirl: 0 };
export const lakeAt = (id: number, f: number): Lake => {
  if (id === 1) { const u = ramp(f, 56, 116); return { level: -3.4 * u, depth: 34 * u, rad: 7 + 5 * u, swirl: ramp(f, 54, 72) }; }
  if (id === 7) { const u = ramp(f, 800, 850); return { level: -1.6 * ramp(f, 817, 974), depth: 1.2 * ramp(f, 788, 812) + 24 * u, rad: 7 + 5 * u, swirl: ramp(f, 804, 836) }; }
  if (id === 8) return { level: -2.2, depth: 28, rad: 12, swirl: 1 };
  if (id === 13) return { ...calm, level: -3.6 * (1 - ramp(f, 1788, 1846)) };
  return calm;
};
export const waterY = (s: Lake, r: number) => s.level - s.depth / (1 + (r / s.rad) ** 2) ** 1.5;
/** lakebed height by distance from the hole: crater, mud flat about 3 m (10 ft) deep, shore */
export const bedY = (r: number) => (r < 24 ? -4 - 40 * (1 - smooth(r / 24)) : r < 50 ? -4 + 1.2 * ((r - 24) / 26) : -2.8 + (GROUND + 2.8) * smooth((r - 50) / (LAKE_R - 50)));
export const spinAt = (id: number, f: number) => (id === 1 ? 0.055 * Math.max(0, f - 54) : id === 7 ? 0.05 * Math.max(0, f - 804) : id === 8 ? 0.05 * (f - 804) : 0);

/** rig: tilt (rad) and sink (m); null = gone */
export const rigAt = (id: number, f: number): { roll: number; y: number; yaw: number } | null => {
  if (id === 1) { const u = clamp01((f - 60) / 40); return u >= 1 ? null : { roll: 0.7 * u, y: -26 * u * u, yaw: 1.5 * u * u }; }
  if (id === 2) return { roll: 0, y: 0, yaw: 0 };
  if (id === 4) return { roll: 0.05 * ramp(f, 374, 392) + 0.17 * ramp(f, 392, 470), y: -0.9 * ramp(f, 380, 470), yaw: 0 };
  if (id === 7) { const u = clamp01((f - 868) / 46); return u >= 1 ? null : { roll: 0.24 + 0.5 * u, y: -1 - 25 * u * u - 1.5 * ramp(f, 800, 850), yaw: 0.9 * u * u }; }
  return null;
};

// ---------------- barges ----------------
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export type Pose = { x: number; y: number; z: number; yaw: number; pitch: number; roll: number };
/** where the nine survivors surface (x, z), spread through the last wide shot, and when */
export const POPS: [number, number, number][] = [[5.5, 15, 1862], [-3, 8, 1871], [7.5, 2, 1879], [-6, -3, 1887], [3.5, -9, 1895], [-10, -14, 1902], [-1, -20, 1908], [9, -24, 1914], [-13, -29, 1920]];
export const bargeAt = (id: number, f: number, i: number): Pose | null => {
  const t = f / FPS, bob = 0.08 * Math.sin(t * 2 + i * 1.7);
  if (id === 13) {
    if (i >= POPS.length) return null;
    const [x, z, f0] = POPS[i], u = (f - f0) / FPS;
    if (u < 0) return null;
    const y = u < 0.12 ? -3 + 5.6 * (u / 0.12) : 2.6 * Math.exp(-2.6 * (u - 0.12)) * Math.cos(6.5 * (u - 0.12));
    return { x, z, y, yaw: hh(i, 3) * 3, pitch: 0.55 * Math.exp(-2 * u) * Math.cos(7 * u), roll: 0.25 * Math.exp(-1.6 * u) * Math.sin(8 * u) };
  }
  const a0 = 2.15 + i * 0.365, r0 = 26 + 14 * hh(i, 1);
  if (id === 2 || id === 4) return { x: r0 * Math.cos(a0), z: r0 * Math.sin(a0), y: bob, yaw: -a0 + 1.4, pitch: 0, roll: bob * 0.3 };
  if (id !== 1 && id !== 7) return null;
  // spiral into the hole one after another
  const [s0, gap, dur] = id === 1 ? [64, 4, 52] : [866, 5, 54];
  const u = clamp01((f - s0 - gap * i) / dur), S = lakeAt(id, f);
  if (u >= 1) return null;
  const r = r0 * (1 - u) ** 0.8 + 1.5, a = a0 + spinAt(id, f) * 0.35 + 5 * u * u, y = Math.max(waterY(S, r), bedY(r) + 0.4);
  const slope = Math.atan((waterY(S, r + 0.5) - waterY(S, r)) / 0.5);
  return { x: r * Math.cos(a), z: r * Math.sin(a), y: y + bob, yaw: -a + Math.PI / 2, pitch: 0.25 * u, roll: Math.min(1.1, slope) };
};

/** the piece of shore that slides in (shot 7, "sixty-five acres of land") */
export const landAt = (id: number, f: number) => (id === 7 ? clamp01((f - 934) / 44) ** 1.6 : id === 8 || id === 12 || id === 13 ? 1 : 0);

// ---------------- cutaway + tub ----------------
export const SALT_Y = -40, CAVE_TOP = -50, CAVE_BOT = -60, BIT_Y = -46;
export const STUCK = 328, PLUG = 1068, SUGAR = 1140, REVERSE = 1456;
export const bitAt = (id: number, f: number) => (id === 3 ? BIT_Y + 3.5 * (1 - clamp01((f - 285) / (STUCK - 285))) : BIT_Y);
/** half width (m) of the hole through the salt in shot 10 */
export const holeAt = (f: number) => 0.4 + 0.9 * ramp(f, 1240, 1284) + 5.2 * clamp01((f - 1296) / 80) ** 1.3;
/** water surface in the cavern (shot 10) */
export const caveWater = (f: number) => CAVE_BOT + 0.4 + 5.4 * clamp01((f - 1233) / 143);
export const tubAt = (id: number, f: number) => {
  if (id === 14) return { level: 0.92, hole: 0, swirl: 0, plug: 0 };
  return { level: 0.92 - 0.8 * clamp01((f - PLUG - 4) / 165), hole: 0.12 + 0.5 * clamp01((f - 1168) / 62) ** 1.2, swirl: ramp(f, PLUG, PLUG + 14), plug: ramp(f, PLUG - 5, PLUG + 9) };
};
/** canal drift along z (m): out of the lake (+z) until REVERSE, then backwards, faster and faster */
export const canalFlow = (f: number) => {
  const a = (f - 1376) / FPS, r = (REVERSE - 1376) / FPS;
  if (a < r) return 3.2 * (a - (a * a) / (2 * r));
  return 1.6 * r - 2.2 * (a - r) ** 2;
};

// ---------------- camera ----------------
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
/** push in from frame f0 at `rate` per frame */
const push = (pos: V3, look: V3, f0: number, rate = 0.002, rest: Partial<Cam> = {}) => (f: number): Shot => {
  const k = Math.exp(-rate * Math.max(0, f - f0));
  return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V3, look, ...rest };
};
/** straight-on cutaway view at depth y */
const cutY = (y: (f: number) => number, z: number, fov = 40, roll = 0) => (f: number): Shot => ({ pos: [1.5, y(f) + 1, z], look: [0, y(f), 0], fov, roll });
export const boatAt = (f: number) => { const u = ramp(f, 436, 500); return { x: 9 + 5 * u, z: 15 + 20 * u }; };

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: push([1.6, DECK + 1.9, 14.2], [0, DECK + 1.25, 4], 0, 0.0025) },
    { f: 52, cut: true, s: push([26, 70, 92], [0, -5, 4], 52, 0.003, { fov: 46, roll: -0.03 }) },
  ],
  2: [
    { f: 127, s: push([24, 9, 58], [0, 8.5, 0], 127, 0.0022, { fov: 44 }) },
    { f: 212, dur: 34, s: push([15.5, 1.7, 41.5], [11.2, 1.9, 30], 212, 0.0022, { fov: 42 }) },
  ],
  3: [
    { f: 279, s: cutY((f) => 1 - 43 * glide((f - 283) / 42), 27, 40) },
    { f: 322, dur: 18, s: cutY((f) => BIT_Y + 0.8 - 0.004 * (f - 322), 13, 38, 0.05) },
  ],
  4: [
    { f: 355, s: push([17, 3.2, 36], [0, 8.5, 0], 355, 0.0022, { fov: 44 }) },
    { f: 405, cut: true, s: push([1.4, DECK + 1.6, 11.5], [0.1, DECK + 0.9, 4], 405, 0.003, { fov: 40, roll: 0.05 }) },
    { f: 440, cut: true, s: (f) => { const b = boatAt(f); return { pos: [b.x + 3.2, 1.9, b.z + 9.5], look: [b.x - 0.7, 2.7, b.z], fov: 42, roll: -0.03 }; } },
  ],
  5: [{ f: 478, s: cutY((f) => 0 - 55 * glide((f - 488) / 52), 25, 42) }],
  6: [
    { f: 548, s: push([3.4, 3.4, 13], [0, 2.2, -4], 548, 0.0025, { fov: 46 }) },
    { f: 622, cut: true, s: push([-1.0, 1.8, 4.6], [-2.35, 1.35, -1], 622, 0.0025, { fov: 38 }) },
    { f: 655, cut: true, s: push([0.2, 1.9, 4.5], [1.7, 3.6, -12], 655, 0.003, { fov: 46, roll: 0.04 }) },
    { f: 692, cut: true, s: push([-2.2, 1.45, 5.2], [-2.7, 1.75, -1], 692, 0.003, { fov: 40, roll: -0.05 }) },
    { f: 727, cut: true, s: (f) => { const y = 5.2 * ramp(f, 735, 800); return { pos: [7.2, 1.9 + 0.75 * y, 8.4], look: [6.1, 1.55 + y, 0], fov: 40 }; } },
  ],
  7: [
    { f: 786, s: push([15, 4.6, 44], [0, 6.5, 0], 786, 0.002, { fov: 42 }) },
    { f: 815, cut: true, s: push([20, 44, 62], [0, -4, 2], 815, 0.0025, { fov: 46, roll: 0.05 }) },
    { f: 868, cut: true, s: push([20, 17, 34], [0, -4, 0], 868, 0.003, { fov: 46, roll: -0.05 }) },
    { f: 900, dur: 26, s: push([-10, 32, 46], [0, -10, 0], 900, 0.002, { fov: 48, roll: 0.03 }) },
    { f: 930, cut: true, s: push([-12, 21, -14], [-36, -1, -47], 930, 0.0025, { fov: 46, roll: -0.04 }) },
  ],
  8: [{ f: 974, s: push([0.7, GROUND + 1.25, 71.3], [0, GROUND + 1.5, 63], 974, 0.0025, { fov: 42 }) }],
  9: [
    { f: 1049, s: push([0.9, 4.1, 5.6], [0, 0.95, -0.3], 1049, 0.0015, { fov: 42 }) },
    { f: 1104, dur: 30, s: push([-0.5, 3.6, 5.0], [0, 0.75, -0.2], 1104, 0.0015, { fov: 42, roll: 0.03 }) },
    { f: 1164, dur: 30, s: push([0.3, 4.4, 2.5], [0, 0.25, 0], 1164, 0.002, { fov: 42, roll: -0.03 }) },
  ],
  10: [
    { f: 1233, s: cutY((f) => -50 - 0.01 * (f - 1233), 27, 42) },
    { f: 1318, dur: 36, s: cutY((f) => -31 - 0.02 * (f - 1318), 74, 47, 0.03) },
  ],
  11: [
    { f: 1376, s: push([3.5, 7.2, -9], [0, 1.0, 16], 1376, 0.0018, { fov: 44 }) },
    { f: 1450, dur: 28, s: push([-2.5, 4.2, -5], [0, 1.0, 14], 1450, 0.002, { fov: 46, roll: 0.05 }) },
    { f: 1528, cut: true, s: push([20, -36, -66], [0, -23, 0], 1528, 0.0022, { fov: 50, roll: -0.02 }) },
  ],
  12: [
    { f: 1614, s: push([0.6, GROUND + 1.3, 72.8], [0, GROUND + 1.5, 63], 1614, 0.003, { fov: 42 }) },
    { f: 1650, cut: true, s: push([-0.4, GROUND + 1.25, 70.7], [0, GROUND + 1.35, 63.5], 1650, 0.0018, { fov: 38 }) },
    { f: 1724, dur: 34, s: push([0.6, GROUND + 2.5, 72.6], [0, GROUND + 1.0, 60], 1724, 0.0018, { fov: 44 }) },
  ],
  13: [{ f: 1788, s: push([12, 15, 48], [0, -0.5, -4], 1788, 0.0022, { fov: 44 }) }],
  14: [{ f: 1946, s: push([0.25, 3.5, 3.9], [0, 1.2, -0.35], 1946, 0.0025, { fov: 42 }) }],
};
/** impact kicks [frame, strength]: stuck, tilt lurch, cave breach, sugar swap, hole growth, barge pops */
export const KICKS: [number, number][] = [[STUCK, 1.4], [377, 1], [657, 1], [889, 1], [936, 1.2], [SUGAR, 0.6], [1320, 0.8], [1862, 0.8], [1887, 0.5]];
const kickAt = (f: number) => {
  let a = 0;
  for (const [f0, g] of KICKS) { const n = Math.floor(f - f0); if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5; }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(f);
  if (!a) return c;
  const L = Math.hypot(...c.look.map((v, i) => v - c.pos[i])), m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] + m, c.look[1] + 0.6 * m, c.look[2]], roll: c.roll + a * 0.004 };
};

/** lens blur per beat: cInf = blur radius in px at 1080x1920, 0 = all sharp */
const DOF: { f: number; cInf: number; focus?: V3 }[] = [
  { f: 0, cInf: 12, focus: [0, DECK + 1.6, 4] }, { f: 52, cInf: 0 }, { f: 405, cInf: 11, focus: [0, DECK + 1.4, 4] }, { f: 440, cInf: 5 }, { f: 478, cInf: 0 },
  { f: 622, cInf: 12, focus: [-2.35, 1.6, -1] }, { f: 655, cInf: 0 }, { f: 692, cInf: 11, focus: [-2.35, 1.6, -1] }, { f: 727, cInf: 6 }, { f: 786, cInf: 0 },
  { f: 974, cInf: 9, focus: [0, GROUND + 1.5, 63] }, { f: 1053, cInf: 4 }, { f: 1237, cInf: 0 }, { f: 1614, cInf: 8, focus: [0, GROUND + 1.5, 63] }, { f: 1792, cInf: 0 }, { f: 1946, cInf: 6 },
];
export const dofAt = (f: number) => { let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++; return DOF[i]; };
