// Timeline of "The Day a Whole Country Switched Sides", timed to sweden-short/voice/words.json (30 fps).
// Roads run along x, y up. A car with dir +1 drives toward +x: its LEFT lane is z = -LANE (away from the usual camera), its RIGHT lane z = +LANE.
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Shot } from "../common/base";
export { clamp01, smooth };
export const FPS = 30, TOTAL = 2085, LANE = 2.1;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;
/** drives at v m/s and brakes evenly to stand still at x1 on frame f1 (braking lasts T seconds) */
export const brake = (f: number, f1: number, x1: number, v: number, T = 1) => { const t = (f - f1) / FPS; return t >= 0 ? x1 : t < -T ? x1 - (v * T) / 2 + v * (t + T) : x1 - (v * t * t) / (2 * T); };
/** stands at x0, then pulls away from frame f0 */
export const pull = (f: number, f0: number, x0: number, v: number, T = 1.2) => { const t = Math.max(0, (f - f0) / FPS); return x0 + (t < T ? (v * t * t) / (2 * T) : v * (t - T / 2)); };

// ---------------- places ----------------
export const BORDER = 100, CLOCK = 40, SIGNS = 130, TOW = 86, DUCKS = -60, MOOSE = 200, DESK = 20, TABLE = 0, LINE = 14, STAGE = 40;

// ---------------- traffic: which car is where (world.ts poses the models, cast.ts seats the drivers) ----------------
/** m = model (0-13 closed cars, 14 the hero's blue convertible, 15 lorry, 16 bus, 17 tow truck); who = driver outfit; lights = headlights on */
export type Car = { m: number; x: number; z: number; yaw: number; who?: number; expr?: string; lights?: boolean; y?: number; roll?: number };
export const HERO = 14, LORRY = 15, BUS = 16, TOWCAR = 17;
/** side -1 = left-hand traffic, +1 = right-hand traffic; steer = yaw while changing sides */
const car = (m: number, x: number, dir: 1 | -1, side: number, more: Partial<Car> = {}, steer = 0): Car => ({ m, x, z: LANE * dir * side, yaw: (dir > 0 ? 0 : Math.PI) - steer, who: m, ...more });
const row = (ms: number[], x0: number, gap: number, dir: 1 | -1, side: number, more: Partial<Car> = {}, steer = 0) => ms.map((m, i) => car(m, x0 - dir * i * gap, dir, side, more, steer));
const swap = (f: number, a: number, b: number) => 2 * ramp(f, a, b) - 1;
const steer = (f: number, a: number, b: number, v: number) => { const d = (LANE * (swap(f + 1, a, b) - swap(f - 1, a, b)) * FPS) / 2; return Math.max(-0.6, Math.min(0.6, Math.atan2(d, v))); };

export const hero = (id: number, f: number): number => ({
  1: at(f, 0, -12, 6), 3: at(f, 135, 10, 5), 7: at(f, 352, -40, 4), 8: at(f, 437, -20, 1.8), 9: at(f, 490, 0, 3), 21: brake(f, 1272, 6, 5),
  26: pull(f, 1484, 4, 6, 0.9), 31: at(f, 1724, -20, 1.5), 33: at(f, 1813, 20, 5), 34: brake(f, 1893, 60, 5, 0.12), 36: brake(f, 2014, MOOSE - 5.2, 7, 0.8), 37: MOOSE - 5.2,
} as Record<number, number>)[id] ?? 0;
export const lorry = (f: number) => hero(9, f) + 7.4;
export const truckHit = (f: number) => 60 + 4.25 + (f < 1893 ? at(f, 1893, 0, 1.2) : 0.45 * (1 - Math.exp(-(f - 1893) / 4)));
/** creeping across at ten to five: cars roll slowly forward while `swap` carries them over the centre line */
const creep = (f: number) => at(Math.min(f, 1377), 1294, 0, 1.0);

export const traffic = (id: number, f: number): Car[] => {
  const h = hero(id, f);
  switch (id) {
    case 1: return [car(HERO, h, 1, -1, { expr: "smile" }), ...row([1, 4, 2], h - 7.5, 7.5, 1, -1), car(6, h + 9.5, 1, -1), ...row([0, 5, 3, 8, 9], at(f, 0, 4, -6), 9, -1, -1)];
    case 2: { const s = swap(f, 92, 120), a = steer(f, 92, 120, 4); return [...row([HERO, 1, 4, 2, 10], at(f, 106, 5, 4), 13, 1, s, {}, a), ...row([0, 5, 3, 8, 9], at(f, 106, -1.5, -4), 13, -1, s, {}, a)]; }
    case 3: return [car(HERO, h, 1, 1, { expr: f > 146 ? "grin" : "smile_closed" }), ...row([1, 4], h - 8, 8, 1, 1), ...row([0, 5, 3], at(f, 135, 16, -5), 10, -1, 1)];
    case 4: { const x = at(f, 160, -30, 5.5); return [...row([HERO, 5, 1], x, 7.5, 1, -1, { expr: "smile" }), ...row([3, 8], x + 16 - (11 * (f - 160)) / FPS, 11, -1, -1)]; }
    case 5: return [...[14, 1, 5].map((m, i) => car(m, brake(f, 268 + i * 3, BORDER - 2.6 - i * 5, 7), 1, -1, { expr: f > 258 ? "shock" : "smile" })), ...[7, 11, 13].map((m, i) => ({ ...car(m, brake(f, 268 + i * 3, BORDER + 2.6 + i * 5, -7), -1, 1, { expr: f > 258 ? "shock" : "smile" }) })), car(12, at(f, 222, BORDER + 3, 7), 1, 1)];
    case 6: return row([4, 1, 5, 2, 6, 0], at(f, 293, -60, 4), 6.4, 1, -1, { expr: "neutral" });
    case 7: return [car(HERO, h, 1, -1, { expr: f > 405 ? "nervous" : "smile" }), car(4, h - 7, 1, -1)];
    case 8: return [car(HERO, h, 1, -1, { expr: "nervous", roll: 0.03 * Math.sin(f / 5) }), car(1, h - 7, 1, -1)];
    case 9: return [car(HERO, h, 1, -1, { who: -1 }), car(LORRY, lorry(f), 1, -1)];
    case 19: return [...row([4, 1], at(f, 1143, 6, 2.5), 9, 1, -1, { lights: true }), ...row([5, 0], at(f, 1143, -2, -2.5), 11, -1, -1, { lights: true })];
    case 21: return [car(HERO, h, 1, -1, { lights: true, expr: "nervous" }), ...[4, 1, 6].map((m, i) => car(m, brake(f, 1274 + i * 2, 6 - (i + 1) * 6.2, 5), 1, -1, { lights: true, expr: "nervous" })), ...[5, 0, 3].map((m, i) => car(m, brake(f, 1272 + i * 2, 0 + i * 6.5, -5), -1, -1, { lights: true, expr: "nervous" }))];
    case 22: { const s = swap(f, 1300, 1384), a = steer(f, 1300, 1384, 2.2), c = creep(f); return [...row([HERO, 4, 1, 6], 6 + c, 13, 1, s, { lights: true, expr: "nervous" }, a), ...row([5, 0, 3, 8], 2.7 - c, 13, -1, s, { lights: true, expr: "nervous" }, a)]; }
    case 23: { const s = swap(f, 1300, 1384), a = steer(f, 1300, 1384, 2.2), c = creep(f); return [...row([HERO, 4], 6 + c, 13, 1, s, { lights: true, expr: f > 1384 ? "relief" : "nervous" }, a), ...row([5, 0, 3], 2.7 - c, 13, -1, s, { lights: true, expr: "nervous" }, a)]; }
    case 26: return [car(HERO, h, 1, 1, { expr: "grin", lights: true }), ...[4, 1, 6].map((m, i) => car(m, pull(f, 1487 + i * 3, 4 - (i + 1) * 6.2, 6, 0.9), 1, 1, { lights: true, expr: "smile" })), ...[5, 0, 3].map((m, i) => car(m, pull(f, 1484 + i * 3, i * 6.5 + 3, -6, 0.9), -1, 1, { lights: true, expr: "smile" }))];
    case 27: return [{ m: TOWCAR, x: TOW, z: 3.0, yaw: 0 }];
    case 28: return [{ m: TOWCAR, x: TOW, z: 3.0, yaw: 0 }, ...row([5, 0, 3, 8], at(f, 1571, TOW + 5, -4), 8, -1, 1, { expr: "smile_closed" })];
    case 29: return [...row([4, HERO, 1, 6, 2, 10], at(f, 1603, 10, 3.2), 7.5, 1, 1, { expr: "nervous" }), car(BUS, at(f, 1603, -4, -3.2), -1, 1, { expr: "nervous" }), ...row([5, 0, 3], at(f, 1603, 7, -3.2), 8, -1, 1, { expr: "nervous" })];
    case 30: return [...row([4, 1, 6], DUCKS - 3.6, 6.2, 1, 1, { expr: "smile_closed" }), ...row([5, 0, 3], DUCKS + 3.6, 6.2, -1, 1, { expr: "smile_closed" })];
    case 31: return [car(HERO, h, 1, 1, { expr: "nervous", roll: 0.006 * Math.sin(f * 2.1) }), car(4, h - 7, 1, 1, { expr: "nervous" })];
    case 32: { const x = at(f, 1768, 6, 4), w = (u: number) => 0.75 * Math.sin(u / 3.2); return [HERO, 1, 4, 2, 6, 10].flatMap((m, i) => { const xx = x - i * 5.4; return [{ ...car(m, xx, 1, 1, { expr: "smile_closed" }), z: LANE + w(xx), yaw: -Math.atan(0.234 * Math.cos(xx / 3.2)) }]; }).concat([5, 0, 3, 8, 9, 11].map((m, i) => { const xx = -x - 2 + i * 5.4; return { ...car(m, xx, -1, 1, { expr: "smile_closed" }), z: -LANE + w(xx), yaw: Math.PI - Math.atan(0.234 * Math.cos(xx / 3.2)) }; })); }
    case 33: return [car(HERO, h, 1, 1, { expr: "whistle" }), ...row([0, 5], at(f, 1813, 46, -5), 14, -1, 1)];
    case 34: return [car(HERO, h, 1, 1, { expr: f < 1892 ? "whistle" : f < 1912 ? "shock" : "nervous", y: f > 1892 ? 0.12 * Math.max(0, Math.sin((f - 1892) / 2.6)) * Math.exp(-(f - 1892) / 7) : 0 }), car(3, truckHit(f), 1, 1, { expr: f < 1893 ? "smile" : f < 1914 ? "shock" : "stern", y: f > 1893 ? 0.16 * Math.max(0, Math.sin((f - 1893) / 2.6)) * Math.exp(-(f - 1893) / 7) : 0 })];
    case 35: return row([5, 0, 3], at(f, 1936, MOOSE + 6, -9), 11, -1, 1, { expr: "smile" });
    case 36: return [car(HERO, h, 1, 1, { expr: f > 2000 ? "shock" : "whistle" }), car(4, h - 7, 1, 1)];
    case 37: return [car(HERO, h, 1, 1, { expr: f > 2058 ? "nervous" : "shock" }), car(4, h - 7, 1, 1, { expr: "shock" })];
  }
  return [];
};
/** the moose crosses from the near verge toward the far one and stops in the middle to stare */
export const mooseZ = (f: number) => (f < 1996 ? 5.6 : 5.6 - 4.6 * clamp01((f - 1996) / 62));

// ---------------- shots ----------------
type V = V3;
const push = (a: number, pos: V, look: V, rate = 0.0022, fov = 40, roll = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V, look, fov, roll }; };
const ride = (a: number, x: (f: number) => number, pos: V, look: V, rate = 0.0018, fov = 40, roll = 0) => (f: number): CamS => { const c = push(a, pos, look, rate, fov, roll)(f), d = x(f); return { ...c, pos: [c.pos[0] + d, c.pos[1], c.pos[2]], look: [c.look[0] + d, c.look[1], c.look[2]] }; };
const h = (id: number) => (f: number) => hero(id, f);
const onCar = (id: number, z: number) => (f: number): V => [hero(id, f), 1.3, z];

export const SHOTS: Shot[] = [
  { a: 0, b: 64, set: "street", az: 130, cam: ride(0, h(1), [10.5, 3.9, 1.4], [0.4, 1.15, -1.1], 0.0028, 42), blur: 4 },                                        // 1 an entire country, on the left
  { a: 64, b: 135, set: "street", az: 130, cam: push(64, [21, 10.5, 0.2], [0.5, 0.2, 0], 0.0025, 42) },                                                      // 2 everybody changes sides at once
  { a: 135, b: 160, set: "street", az: 130, cam: ride(135, h(3), [4.6, 2.2, 5.2], [0.0, 1.35, 1.9], 0.004, 40, 0.03), blur: 9, focus: onCar(3, 2.1) },              // 3 on purpose
  { a: 160, b: 222, set: "country", az: 130, cam: ride(160, (f) => at(f, 160, -30, 5.5), [10.2, 3.9, 0.9], [-0.2, 1.15, -1.5], 0.0022, 42), blur: 4 },              // 4 Sweden on the left
  { a: 222, b: 293, set: "country", az: 130, cam: push(222, [BORDER + 12.5, 7.4, 9.0], [BORDER - 0.1, 1.1, -1.9], 0.0025, 42) },                                      // 5 the border, nose to nose
  { a: 293, b: 352, set: "country", az: 130, cam: ride(293, (f) => at(f, 293, -60, 4), [8.2, 3.2, -0.6], [0, 1.25, -2.1], 0.003, 40), blur: 4 },                   // 6 ninety percent
  { a: 352, b: 437, set: "country", az: 130, cam: ride(352, h(7), [5.2, 2.7, -0.5], [0.0, 1.2, -2.1], 0.0026, 40), blur: 8, focus: onCar(7, -2.1) },               // 7 the wheel on the left too
  { a: 437, b: 490, set: "country", az: -130, cam: ride(437, h(8), [4.4, 1.9, -8.6], [0.5, 0.75, -2.8], 0.002, 42), blur: 5 },                                      // 8 next to the ditch
  { a: 490, b: 550, set: "country", az: 130, cam: ride(490, h(9), [-5.4, 3.1, 5.0], [0.9, 1.75, -1.9], 0.002, 46), blur: 4, focus: onCar(9, -1.6) },               // 9 the lorry in front
  { a: 550, b: 640, set: "hall", az: 150, cam: push(550, [1.2, 2.2, 10.2], [-0.15, 1.6, 0], 0.0018, 42), blur: 6, focus: [0, 1.4, 0] },                               // 10 the vote
  { a: 640, b: 705, set: "hall", az: 150, cam: push(640, [0.4, 2.3, 9.6], [0, 1.95, 0], 0.002, 42), blur: 5, focus: [0, 1.4, 0] },                                // 11 five in six say no
  { a: 705, b: 766, set: "hall", az: 150, cam: push(705, [DESK + 0.5, 2.5, 8.6], [DESK, 2.45, 0], 0.0022, 42), blur: 3, focus: [DESK, 1.5, 0] },                    // 12 eight years go by
  { a: 766, b: 817, set: "hall", az: 150, cam: push(766, [DESK - 0.9, 2.1, 7.2], [DESK + 0.1, 2.15, 0], 0.003, 42, 0.03), blur: 6, focus: [DESK, 1.5, 0] },                // 13 do it anyway
  { a: 817, b: 906, set: "street", az: 130, cam: ride(817, (f) => at(f, 817, SIGNS - 4, 1.5), [4.6, 2.3, 4.6], [0, 1.95, -3.4], 0.0012, 42), blur: 5 },               // 14 hundreds of thousands of signs
  { a: 906, b: 966, set: "street", az: 130, cam: push(906, [-39, 4.6, 9.5], [-40, 1.6, -1], 0.0025, 42) },                                                        // 15 millions of people to remind
  { a: 966, b: 1018, set: "yard", az: 130, cam: push(966, [TABLE + 1.0, 1.9, 4.6], [TABLE, 1.25, 0], 0.003, 40), blur: 9, focus: [TABLE, 1.2, 0] },                 // 16 milk cartons
  { a: 1018, b: 1054, set: "yard", az: 130, cam: push(1018, [LINE + 1.2, 1.7, 6.6], [LINE, 1.75, 0], 0.003, 42), blur: 6, focus: [LINE, 1.7, 0] },                  // 17 underwear
  { a: 1054, b: 1143, set: "yard", az: 130, cam: push(1054, [STAGE + 1.6, 2.4, 11.5], [STAGE, 1.9, 0], 0.0026, 42, -0.02), blur: 3 },                             // 18 the hit song
  { a: 1143, b: 1190, set: "street", az: -60, el: 16, dawn: 1, cam: push(1143, [19, 6.5, 5.5], [0, 2.6, -2], 0.002, 44) },                                      // 19 one Sunday in September
  { a: 1190, b: 1240, set: "street", az: 150, el: 22, dawn: 0.9, cam: push(1190, [CLOCK + 0.9, 2.6, 1.2], [CLOCK, 3.5, -5.2], 0.003, 40), blur: 9, focus: [CLOCK, 3.5, -5.2] }, // 20 ten to five
  { a: 1240, b: 1294, set: "street", az: 130, el: 22, dawn: 0.9, cam: push(1240, [17.0, 3.7, 0.6], [5.0, 1.1, -1.3], 0.0022, 42) },                              // 21 everything stops
  { a: 1294, b: 1352, set: "street", az: 130, el: 24, dawn: 0.8, cam: push(1294, [22, 11.5, 0.2], [0.5, 0.2, 0], 0.0022, 42) },                                  // 22 everyone crosses
  { a: 1352, b: 1404, set: "street", az: 130, el: 24, dawn: 0.75, cam: push(1352, [16.6, 2.4, 3.6], [8.0, 1.15, 0.8], 0.002, 42), blur: 4 },                       // 23 and stops again
  { a: 1404, b: 1455, set: "street", az: 130, el: 26, dawn: 0.7, cam: push(1404, [21.0, 2.2, -0.6], [20, 1.72, -6], 0.004, 40), blur: 6 },                        // 24 crowds hold their breath
  { a: 1455, b: 1486, set: "street", az: 150, el: 26, dawn: 0.6, cam: push(1455, [CLOCK - 0.8, 2.6, 0.2], [CLOCK, 3.5, -5.2], 0.005, 40), blur: 9, focus: [CLOCK, 3.5, -5.2] }, // 25 five o'clock
  { a: 1486, b: 1523, set: "street", az: 130, el: 28, dawn: 0.5, cam: push(1486, [19.5, 5.0, 0.2], [5.5, 1.2, 0.1], 0.003, 42) },                                 // 26 off they go
  { a: 1523, b: 1571, set: "street", az: 130, cam: push(1523, [TOW + 2.4, 2.0, 10.6], [TOW + 1.0, 1.5, 3.2], 0.0025, 42), blur: 6 },                               // 27 waiting for the pile-up
  { a: 1571, b: 1603, set: "street", az: 130, cam: push(1571, [TOW + 5.8, 3.6, 13.6], [TOW + 1.2, 1.4, 1.2], 0.002, 42), blur: 3 },                                // 28 there wasn't one
  { a: 1603, b: 1680, set: "street", az: 130, cam: push(1603, [18, 7.0, 7.5], [0.5, 0.9, -0.2], 0.0022, 42) },                                                   // 29 that Monday
  { a: 1680, b: 1724, set: "street", az: 130, cam: push(1680, [DUCKS + 1.6, 3.2, 11.4], [DUCKS, 1.7, 0], 0.003, 42) },                                             // 30 nobody hurt, not even the ducks
  { a: 1724, b: 1768, set: "street", az: 130, cam: ride(1724, h(31), [4.8, 2.3, 4.2], [0, 1.4, 1.9], 0.0035, 40), blur: 9, focus: onCar(31, 2.1) },                 // 31 so nervous
  { a: 1768, b: 1813, set: "country", az: 130, cam: push(1768, [16.5, 11.5, 1.5], [0, 0.2, 0], 0.0025, 44, 0.06) },                                                 // 32 they drove beautifully
  { a: 1813, b: 1880, set: "country", az: 130, cam: ride(1813, h(33), [5.0, 2.4, 5.0], [0.0, 1.4, 1.9], 0.0025, 40), blur: 8, focus: onCar(33, 2.1) },              // 33 people relax
  { a: 1880, b: 1936, set: "country", az: 130, cam: push(1880, [65.5, 3.6, 18.5], [62.1, 2.4, 2.1], 0.0028, 42), blur: 4 },                                        // 34 back to normal: a small bump
  { a: 1936, b: 1996, set: "country", az: 130, cam: push(1936, [MOOSE + 9.0, 2.4, 4.9], [MOOSE, 1.65, 4.9], 0.003, 42), blur: 5 },                                 // 35 the safest side
  { a: 1996, b: 2040, set: "country", az: 130, cam: push(1996, [MOOSE + 10.5, 2.9, 1.0], [MOOSE - 1, 1.35, 2.2], 0.0022, 42), blur: 3 },                            // 36 the moose crosses
  { a: 2040, b: TOTAL, set: "country", az: 130, cam: push(2040, [MOOSE + 8.8, 3.5, 0.75], [MOOSE - 0.4, 1.75, 0.78], 0.0035, 42), blur: 3, focus: [MOOSE, 1.6, 1.4] },  // 37 whichever one scares you
];
export const KICKS: [number, number][] = [[268, 0.7], [788, 0.8], [1470, 0.8], [1893, 1.6]];
