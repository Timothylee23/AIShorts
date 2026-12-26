// Who sits, stands and dances where, with which face, per shot of the Sweden short.
import * as THREE from "three";
import { Expr, fxContact, fxNote, Outfit, SKINS } from "../bridge/toon";
import { Cast, Stage, hh, q } from "../common/cast";
import * as P from "./props";
import * as S from "./story";
import { FPS, clamp01, ramp } from "./story";

const pick = <T,>(a: readonly T[], i: number) => a[((i % a.length) + a.length) % a.length];
/** townspeople of the sixties: bobs, caps, headscarves, bright coats */
export const person = (i: number): Outfit => {
  const o: Outfit = { jacket: pick(["#d97a4a", "#4f86c0", "#8cbf5f", "#c25a7a", "#e9b430", "#5d7a8c", "#8a68b8", "#4fa59a"], i), pants: pick(["#3b3f52", "#5a4a42", "#46566e"], i), boots: "#4a3426", skin: SKINS[(i * 3) % 4], buttons: "#f4efe2" };
  if (i % 3 === 1) return { ...o, hat: i % 2 ? "bonnet" : "hair", hair: pick(["#e9c46a", "#7a4a2f", "#c9803a"], i), dress: pick(["#e88ab0", "#5a8fc2", "#e9b430", "#6fb08a"], i) };
  return i % 3 === 0 ? { ...o, hat: "hair", hair: pick(["#e9c46a", "#5a3b2a", "#f0d58a", "#a8713a", "#2f2530"], i), ...(i % 4 === 0 ? { moustache: "#6a4a30" } : {}) } : { ...o, hat: "cap", cap: pick(["#5d7a8c", "#8a6a4a", "#c0353a", "#3f6fb5"], i), ...(i % 5 === 2 ? { build: "stout" as const } : {}) };
};
export const HERO: Outfit = { jacket: "#f0b93a", pants: "#3b3f52", boots: "#4a3426", skin: SKINS[0], hat: "hair", hair: "#e08a3a", buttons: "#fff6e0" };
const POL = (i: number): Outfit => ({ jacket: ["#4a4f63", "#5a4a5c", "#46566e"][i], pants: "#3b3f52", boots: "#2a201a", hat: i === 1 ? "tophat" : "hair", hair: ["#a9a4ae", "#5a3b2a", "#5a3b2a"][i], moustache: ["#a9a4ae", "#4a3020", "#2f2530"][i], build: i === 1 ? "stout" : "adult", skin: SKINS[i], buttons: "#e8c45a" });
const COP: Outfit = { jacket: "#2f4f8a", pants: "#2a3350", boots: "#241726", hat: "cap", cap: "#24407a", skin: SKINS[1], buttons: "#ffd23c", moustache: "#4a3020" };
const WORKER = (i: number): Outfit => ({ jacket: i % 2 ? "#e07a46" : "#4f86c0", pants: "#46566e", boots: "#4a3426", hat: "hardhat", cap: "#ffd23c", skin: SKINS[i % 4], ...(i % 2 ? { moustache: "#4a3020" } : {}) });
const GRAN: Outfit = { jacket: "#8a68b8", pants: "#3b3f52", boots: "#4a3426", hat: "bonnet", dress: "#b98ad0", skin: SKINS[1] };
const KID: Outfit = { jacket: "#e2453c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "hair", hair: "#f0d58a", build: "kid", skin: SKINS[0] };

/** drivers (and bus passengers, headlight glow) for every car in the shot */
const drivers = (c: Cast, id: number, seat: Partial<Parameters<Cast["front"]>[5]> = {}) => {
  for (const v of S.traffic(id, c.f)) {
    const cs = Math.cos(v.yaw), sn = Math.sin(v.yaw), at = (lx: number, lz: number): [number, number] => [v.x + lx * cs + lz * sn, v.z - lx * sn + lz * cs], y0 = v.y ?? 0;
    if (v.lights) for (const s of [-1, 1]) { const [x, z] = at(v.m % 3 === 1 && v.m < 14 ? 2.0 : 2.3, s * 0.55); c.card("glow", 200, 200, P.drawGlow, x, 0.8 + y0, z, 1.0, 1.0, { soft: true }); }
    if (v.lights) { const [x, z] = at(4.6, 0); c.card("beam", 300, 200, P.drawBeam, x, 0.06, z, 5.4, 3.2, { flat: true, soft: true, rot: v.yaw }); }
    if (v.m === S.BUS) { for (let i = 0; i < 5; i++) { const [x, z] = at(-3 + i * 1.33, 0.2 * (i % 2)); c.front(i + 3, person(i + 5), x, 0.68, z, { mode: "sit", expr: pick(["smile", "nervous", "neutral"] as Expr[], i) }, { ground: false }); } const [x, z] = at(3.2, -0.4); c.front(1, COP, x, 0.68, z, { mode: "sit", expr: "nervous" }, { ground: false }); continue; }
    if (v.m > S.HERO || v.who === -1) continue;
    const [x, z] = at(P.DRIVER.x, P.DRIVER.z), hero = v.m === S.HERO;
    c.front(v.m, hero ? HERO : person(v.m), x, P.DRIVER.y + (hero ? 0.4 : 0.13) + y0, z, { mode: "sit", expr: (v.expr ?? "smile") as Expr, ...(hero ? seat : {}) }, { ground: false });
  }
};
/** people along the far pavement; mood picks the faces */
const pavement = (c: Cast, x0: number, x1: number, faces: Expr[], more: (i: number) => Partial<Parameters<Cast["front"]>[5]> = () => ({}), gap = 0.95, z = -5.6) => { for (let k = 0, x = x0; x <= x1; x += gap, k++) for (const r of [0, 1]) { const n = k * 2 + r + 3; c.front(n, person(n), x + 0.45 * r + 0.2 * hh(n), 0.14, z - 0.9 * r, { expr: pick(faces, n), ...more(n) }); } };
const notes = (c: Cast, x: number, y: number, z: number, n = 5) => { const t = c.f / FPS; for (let i = 0; i < n; i++) { const u = (t * 0.55 + i / n) % 1, s = 0.55 * Math.sin(Math.PI * u); c.card(`note${i % 2}${i % 3}`, 220, 260, (p) => fxNote(p, i % 2, ["#2f62b8", "#c8452f", "#241726"][i % 3]), x + (hh(i) - 0.5) * 5 + 0.3 * Math.sin(t * 4 + i), y + 2.0 * u, z, s * 0.85, s, { rot: 0.25 * Math.sin(t * 5 + i) }); } };

export const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Cast(f, cam, light), t = f / FPS, after = (n: number) => f >= n - 2, wv = (k = 11, i = 0) => 0.5 + 0.5 * Math.sin(t * k + i);
  switch (id) {
    case 1: case 2: drivers(c, id); pavement(c, id === 1 ? -14 : -24, id === 1 ? 6 : 10, id === 1 ? ["smile", "neutral", "smile_closed"] : after(100) ? ["shock", "shock", "nervous"] : ["neutral", "smile"], undefined, 2.1); break;
    case 3: drivers(c, id, { wave: wv(9) }); break;
    case 4: case 6: drivers(c, id); break;
    case 5: {
      drivers(c, id); if (after(268)) { for (const s of [-1, 1]) c.mark(S.BORDER + s * 2.7, 2.75 + 0.05 * Math.sin(t * 20), -1.9, 0.75 * clamp01((f - 266) / 5), s * -0.15, "!"); for (let i = 0; i < 4; i++) c.cloud((f - 262 - i * 3) / 20, S.BORDER + (i % 2 ? 1 : -1) * (3.6 + 0.4 * i), 0.35, -1.0, 1.3, "#ece9ee", i); }
      c.front(50, COP, S.BORDER + 0.3, 0, -5.2 + 1.2, { expr: after(268) ? "shock" : "stern", ...(after(262) ? { prop: "up" as const } : {}) }); break;
    }
    case 7: drivers(c, id, { look: after(400) ? 1 : 0, headTilt: 4 * Math.sin(t * 3) }); break;
    case 8: drivers(c, id, { look: 1, tilt: 6 + 4 * Math.sin(t * 5) }); break;
    case 9: {
      const x = S.hero(9, f), k = Math.sin((f - 490) / 7.5); // peeks out on one side, then the other
      c.side(14, HERO, x - 0.05, 0.12 + 0.26 * Math.abs(k), -2.46 + 0.62 * k, { mode: "stand", expr: Math.abs(k) > 0.8 ? "nervous" : "pained" }, { ground: false, roll: -0.12 * Math.abs(k) });
      for (let i = 0; i < 6; i++) { const u = (t * 1.1 + i / 6) % 1; c.cloud(u, S.lorry(f) - 3.7 - 1.7 * u, 0.7 + 0.6 * u, -1.0 + 0.3 * hh(i), 0.8 + 0.6 * u, "#a9a4b2", i); } break;
    }
    case 10: {
      
      const q0 = clamp01((f - 556) / 84) * 3; // the queue moves up one place at a time
      for (let i = 0; i < 6; i++) { const place = i - (Math.floor(q0) + ramp(q0 % 1, 0.55, 1)), done = place < 0, x = done ? -1.15 - place * 2.5 : -1.15 - place * 0.98, mv = q0 % 1 > 0.55;
        c.front(i + 2, person(i + 2), x, 0, done ? 0.95 + 0.4 * place : 0.35 + 0.12 * (i % 2), { expr: done ? "smile_closed" : pick(["smile", "stern", "neutral"] as Expr[], i), mode: mv ? "stroll" : "stand", phase: x / 1.2, ...(place > -0.05 && place < 0.05 ? { prop: "point" as const } : {}) }); }
      const u = q0 % 1; if (u < 0.6 && f < 638) c.card("slip", 200, 140, P.drawSlip, -0.42 * (1 - ramp(u, 0, 0.3)), 1.95 - 0.5 * ramp(u, 0.25, 0.55), 0.42 - 0.42 * ramp(u, 0.2, 0.35), 0.5, 0.35, { rot: 0.5 * (1 - ramp(u, 0, 0.3)) }); break;
    }
    case 11: {
      const order = [4, 0, 2, 3, 1, 5], yes = 5; // five crosses, then one lonely tick
      for (let i = 0; i < 6; i++) { const back = i < 3, col = i % 3, x = -1.22 + col * 1.22, y = back ? 1.2 : 0, z = back ? -1.2 : 0.35, f0 = 652 + order.indexOf(i) * 4 + (i === yes ? 10 : 0), u = clamp01((f - f0) / 6), up = f >= f0, pop = up ? (u < 1 ? 1.2 * Math.sin((u * Math.PI) / 1.7) : 1) : 0;
        c.front(i + 9, person(i + 9), x, y, z, { expr: i === yes ? (up ? "nervous" : "smile") : up ? "stern" : "neutral", ...(up ? { prop: "up" as const } : {}), look: i === yes && up ? -1 : 0 }, {});
        if (up) c.card(i === yes ? "yes" : "no", 300, 300, (p) => P.drawVote(p, i === yes), x, y + 2.18 + 0.03 * Math.sin(t * 7 + i), z + 0.14, 0.66 * pop, 0.66 * pop, { rot: 0.07 * Math.sin(t * 5 + i * 2) }); } break;
    }
    case 12: {
      for (let i = 0; i < 3; i++) c.front(i, POL(i), S.DESK - 1.15 + i * 1.15, 0.42, -0.35, { expr: f < 722 ? "nervous" : pick(["whistle", "neutral", "whistle"] as Expr[], i), look: f < 722 ? 0 : Math.round(Math.sin(t * 2.4 + i * 2)), tilt: 2 * Math.sin(t * 3 + i) });
      c.card("page", 240, 260, P.drawPage, S.DESK, 3.9, -2.6, 1.7, 1.84);
      for (let i = 0; i < 8; i++) { const u = (f - 716 - i * 5.5) / 22; if (u > 0 && u < 1) c.card("page", 240, 260, P.drawPage, S.DESK + (i % 2 ? 1 : -1) * 2.6 * u, 3.9 + 1.0 * Math.sin(Math.PI * u) - 2.2 * u * u, -2.5 + 3.4 * u, 1.7 * (1 - 0.45 * u), 1.84 * (1 - 0.45 * u), { rot: (i % 2 ? -1 : 1) * 2.4 * u }); } break;
    }
    case 13: {
      const up = after(788), k = up ? 1 + 0.22 * Math.exp(-(f - 788) / 3) * Math.sin((f - 788) * 0.9) : 0;
      for (let i = 0; i < 3; i++) c.front(i, POL(i), S.DESK - 1.15 + i * 1.15, 0.42, -0.35, { expr: up ? pick(["grin", "smile_closed", "grin"] as Expr[], i) : "neutral", look: up ? 0 : i === 0 ? 1 : i === 2 ? -1 : Math.sin(t * 9) > 0 ? 1 : -1, ...(up && i === 1 ? { wave: 0.35 } : {}) });
      if (up) { c.card("arrowsign", 400, 580, P.drawArrowSign, S.DESK + 0.52, 2.72, 0.05, 0.86 * k, 1.25 * k, { rot: 0.05 * Math.sin(t * 8) }); c.burst(788, S.DESK + 0.52, 3.0, -0.1, 1.9); } break;
    }
    case 14: {
      for (let i = 0; i < 6; i++) { const x = S.SIGNS - 7.4 + i * 2.35, walk = i % 3 === 1, xx = walk ? S.at(f, 817, x - 0.6, 1.1) : x; c.front(30 + i, WORKER(i), xx, walk ? 0.02 : 0.14, walk ? -3.1 : -4.4, { expr: pick(["pained", "whistle", "nervous", "stern"] as Expr[], i), mode: walk ? "stroll" : "stand", phase: xx / 1.2, prop: walk ? "clipboard" : ["hammer", 0.5 + 0.5 * Math.sin(t * 13 + i)] }); } break;
    }
    case 15: {
      for (let r = 0; r < 8; r++) for (let k = 0; k < 12; k++) { const n = r * 12 + k, x = -45.4 + k * 0.98 + 0.45 * (r % 2) + 0.2 * hh(n); c.front(n, person(n), x, 0, -7 + r * 1.35, { expr: pick(["smile", "shock", "neutral", "smile_closed", "nervous"] as Expr[], n), ...(n % 4 === 1 ? { prop: "up" as const } : {}), tilt: 2 * Math.sin(t * 3 + n) }); }
      for (let i = 0; i < 26; i++) { const u = (t * 0.32 + hh(i)) % 1; c.card("leaf", 184, 232, P.drawLeaflet, -44.5 + 9 * hh(i, 1) + 0.5 * Math.sin(t * 3 + i), 6.4 - 5.4 * u, -5 + 10 * hh(i, 2), 0.42, 0.53, { rot: 0.7 * Math.sin(t * 2.6 + i) }); } break;
    }
    case 16: {
      const drink = after(992); c.front(60, KID, S.TABLE + 0.0, 0.5, -0.85, { expr: drink ? "lick" : "shock", headTilt: drink ? 5 * Math.sin(t * 10) : 0 }); c.front(61, person(4), S.TABLE + 1.0, 0.05, -1.5, { expr: "smile_closed" }); c.front(62, { ...person(8), moustache: "#6a4a30" }, S.TABLE - 0.95, 0.05, -1.5, { expr: after(1000) ? "nervous" : "neutral", look: 1 }); break;
    }
    case 17: {
      const x = S.LINE, u = q((t * 1.3) % 1, 16), sw = 0.07 * Math.sin(t * 5); c.card(`boxers${u}`, 400, 360, (p) => P.drawBoxers(p, u), x + 0.05, 2.02, 0.05, 1.45, 1.3, { rot: sw * 0.5 }); c.card(`vest${u}`, 400, 400, (p) => P.drawVest(p, u), x - 1.42, 2.02, 0.03, 1.25, 1.25, { rot: -sw * 0.4 });
      for (const [i, dx] of [1.12, 1.55].entries()) c.card(`sock${i}${u}`, 220, 280, (p) => P.drawSock(p, u + i * 0.3, i ? "#f0b93a" : "#3f7fc4"), x + dx, 2.22, 0.04, 0.62, 0.79, { rot: sw }); c.front(63, { ...person(6), shorts: "#f7f4ff", jacket: "#fffdf6" }, x + 0.72, 0, -1.5, { expr: "nervous", prop: "belly", look: -1 }); break;
    }
    case 18: {
      const s = S.STAGE, beat = Math.abs(Math.sin(t * Math.PI * 2.1)), sway = 6 * Math.sin(t * Math.PI * 2.1), band: [number, number, Outfit][] = [[-1.75, -0.6, { ...person(3), jacket: "#3f6fb5", hair: "#e9c46a", hat: "hair" }], [0, 0.0, { ...HERO, jacket: "#c8452f", hair: "#2f2530" }], [1.75, -0.6, { ...person(9), jacket: "#3f6fb5", hat: "hair", hair: "#7a4a2f" }]];
      band.forEach(([dx, z, o], i) => c.front(70 + i, o, s + dx, 0.72 + 0.09 * beat, z - 0.6, { expr: i === 1 ? "laugh" : "grin", tilt: sway * (i === 1 ? 1 : -1), ...(i === 1 ? { wave: wv(13) } : i === 2 ? { prop: ["hammer", beat] as ["hammer", number] } : { prop: "belly" as const }) }, { ground: false }));
      c.card("guitar", 500, 300, P.drawGuitar, s - 1.62, 1.62 + 0.09 * beat, -1.0, 1.3, 0.78, { rot: 0.05 * sway * 0.3 }); c.card("mic", 200, 600, P.drawMic, s - 0.36, 1.32, 0.05, 0.42, 1.25); c.card("drums", 400, 340, P.drawDrums, s + 1.75, 1.28, -0.75, 1.35, 1.15);
      for (let i = 0; i < 9; i++) c.front(i + 20, person(i + 20), s - 2.9 + i * 0.74, 0.14 * Math.abs(Math.sin(t * 6.6 + (i % 2) * 1.57)), 2.1 + 0.8 * (i % 2), { expr: pick(["laugh", "grin", "smile_closed"] as Expr[], i), tilt: 8 * Math.sin(t * 6.6 + i), ...(i % 2 ? { prop: "up" as const } : { wave: wv(13, i) }) }, { scale: 0.74 });
      notes(c, s, 2.8, 0.4, 7); break;
    }
    case 19: drivers(c, id); pavement(c, -10, 4, ["neutral", "smile", "nervous"], undefined, 2.4); break;
    case 20: case 25: { const five = id === 25 && after(1470); for (let i = 0; i < 5; i++) c.front(i + 12, person(i + 12), S.CLOCK - 1.7 + i * 0.85, 0.14, -4.75 - 0.1 * (i % 2), { expr: five ? "laugh" : "nervous", look: 0, ...(five ? { prop: "up" as const } : {}) }, { scale: 0.92 }); if (five) c.burst(1470, S.CLOCK, 3.7, -5.6, 5.2, 12); break; }
    case 21: case 22: case 23: { drivers(c, id); pavement(c, id === 22 ? -16 : -2, id === 22 ? 12 : 11, ["nervous", "shock", "neutral"], undefined, 1.5); if (id === 23) c.front(50, COP, 12.4, 0.0, -4.0, { expr: "stern", prop: "point" }, { mirror: true }); if (id === 21) for (let i = 0; i < 3; i++) c.cloud((f - 1262 - i * 3) / 20, 4.0 - i * 0.7, 0.3, -1.2, 1.1, "#d9d2e6", i); break; }
    case 24: {
      const puffd = after(1418); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const n = r * 6 + k + 1; c.front(n, r === 0 && k === 2 ? COP : person(n), 20 - 2.5 + k * 0.95 + 0.45 * (r % 2), 0.14 + 0.22 * r, -5.2 - r * 0.85, { expr: puffd ? pick(["shock", "pained", "nervous", "shock"] as Expr[], n) : "nervous", blink: puffd ? 0 : undefined, headTilt: puffd ? 1.6 * Math.sin(t * 34 + n) : 0 }); }
      if (puffd) for (let i = 0; i < 7; i++) { const u = ((f - 1418) / 26 + hh(i)) % 1; c.card("sweat", 100, 130, P.drawSweat, 18.2 + i * 0.68, 2.35 - 0.8 * u, -5.0, 0.15, 0.2); } break;
    }
    case 26: drivers(c, id, { wave: wv(12) }); pavement(c, -8, 12, ["laugh", "grin", "laugh"], (n) => (n % 2 ? { prop: "up" as const } : { wave: wv(13, n) }), 1.05); break;
    case 27: case 28: {
      const sad = id === 28, x = S.TOW + 2.15; drivers(c, id); c.front(80, { ...WORKER(1), jacket: "#4f7a5a", build: "stout" }, S.TOW + 1.0, 0, 4.5, { expr: sad ? "neutral" : "grin", look: sad ? 0 : Math.sin(t * 5) > 0 ? 1 : -1, tilt: sad ? 0 : 3 * Math.sin(t * 9), prop: sad ? null : "clipboard" });
      c.front(81, { jacket: "#fffdf6", pants: "#fffdf6", boots: "#3a3540", hat: "cap", cap: "#d8403a", skin: SKINS[0] }, x, 0, 4.6, { expr: sad ? "relief" : "nervous", ...(sad ? { wave: 0.3 } : { prop: "belly" as const }) }); if (sad) pavement(c, S.TOW - 8, S.TOW + 4, ["smile", "smile_closed"], undefined, 2.2); else c.mark(S.TOW + 1.7, 2.75, 4.5, 0.6 * clamp01((f - 1546) / 6), 0.12, "?"); break;
    }
    case 29: drivers(c, id); pavement(c, -14, 9, ["smile", "neutral", "smile_closed"], undefined, 2.2); break;
    case 30: { drivers(c, id); const z = S.at(f, 1680, -1.6, 1.1); c.front(90, GRAN, S.DUCKS - 0.75, 0, z, { expr: "smile_closed", mode: "stroll", phase: z / 1.1, wave: wv(9) }); c.front(50, COP, S.DUCKS + 1.0, 0, -0.6, { expr: "smile_closed", prop: "up" }); break; }
    case 31: { drivers(c, id, { headTilt: 1.5 * Math.sin(t * 30), blink: 0 }); const x = S.hero(31, f); for (let i = 0; i < 4; i++) { const u = (t * 1.2 + i / 4) % 1; c.card("sweat", 100, 130, P.drawSweat, x - 0.18 + (i % 2 ? 1 : -1) * (0.34 + 0.3 * u), 2.35 + 0.4 * Math.sin(Math.PI * u) - 0.5 * u, 1.95, 0.16, 0.21, { rot: (i % 2 ? -1 : 1) * 0.5 }); } break; }
    case 32: drivers(c, id); notes(c, 6, 3.2, 0, 4); break;
    case 33: { const x = S.hero(33, f); drivers(c, id, { expr: Math.floor(f / 9) % 3 ? "smile_closed" : "lick", prop: null, tilt: -8 }); c.card("sandwich", 300, 220, P.drawSandwich, x + 0.12, 1.5 + 0.08 * Math.abs(Math.sin(t * 5)), 2.22, 0.5, 0.37, { rot: 0.2 }); notes(c, x, 2.1, 2.0, 3); break; }
    case 34: { drivers(c, id); c.burst(1893, 62.3, 1.0, 3.1, 3.0); if (after(1896)) { c.stars(59.8, 2.75, 1.9, 0.9); c.stars(64.1 + 0.4, 2.6, 1.9, 0.9); for (let i = 0; i < 5; i++) c.cloud((f - 1894 - i) / 22, 62.2 + (hh(i) - 0.5) * 1.6, 0.6 + 0.3 * hh(i, 1), 2.9, 1.2, "#ece9ee", i); } break; }
    case 35: case 36: case 37: {
      drivers(c, id); const z = S.mooseZ(f), walking = id !== 35 && z > 1.05, look = id === 37 || (id === 35 && f > 1950 && f < 1968) ? 1 : 0, u = walking ? q((-z / 2.2 + 10) % 1, 16) : 0, chew = look ? Math.round(2 * Math.sin(t * 9)) / 2 : 0;
      c.card(`moose${u}${look}${chew}`, 760, 760, (p) => P.drawMoose(p, u, look, chew), S.MOOSE, 1.52, z + 0.25, 3.12, 3.12, {}); c.card("blob|contact|lake", 128, 128, (p) => fxContact(p, "#70729a"), S.MOOSE, 0.05, z + 0.2, 1.1, 2.6, { flat: true });
      if (id === 37) c.mark(S.MOOSE - 5.0, 3.0, 2.75, 0.6 * clamp01((f - 2042) / 6), 0.15, "!"); break;
    }
  }
  return c.out;
};
