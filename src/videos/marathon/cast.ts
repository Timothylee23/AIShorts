// Who stands where, with which face, per shot of the marathon short.
import * as THREE from "three";
import { fxCreak, Expr, Outfit, SKINS } from "../bridge/toon";
import { Cast, Stage, hh, q } from "../common/cast";
import * as P from "./props";
import * as S from "./story";
import { FPS, at, clamp01, ramp } from "./story";

const kit = (jacket: string, shorts: string, skin: number, more: Partial<Outfit> = {}): Outfit => ({ jacket, shorts, pants: shorts, boots: "#4a3426", skin: SKINS[skin], hat: "hair", hair: "#5a3b2a", buttons: jacket, ...more });
export const LORZ = kit("#e8573f", "#f4efe2", 0, { hair: "#c9803a" });
export const HICKS = kit("#f4efe2", "#3f6fb5", 0, { hair: "#2f2530", moustache: "#2f2530" });
export const CUBAN = kit("#f2ead8", "#5a5f74", 3, { hat: "cap", cap: "#4a4f63", moustache: "#241726", buttons: "#8a8598", hair: "#241726" });
const RUN = (i: number): Outfit => kit(["#5aa0c8", "#7ab85a", "#e9b430", "#8a68b8", "#f4efe2", "#4fa59a", "#d97a9a"][i % 7], ["#f4efe2", "#3b3f52", "#8c3b4a", "#f4efe2", "#2f6a43"][i % 5], (i * 3 + 1) % 4, { hair: ["#5a3b2a", "#2f2530", "#a8713a", "#6a4a30"][i % 4], ...(i % 3 === 1 ? { moustache: "#4a3020" } : {}), ...(i % 5 === 2 ? { build: "stout" as const } : {}), ...(i % 6 === 4 ? { hat: "cap", cap: "#f4efe2" } : {}) });
const BOSS: Outfit = { jacket: "#4a4f63", pants: "#3b3f52", boots: "#2a201a", hat: "tophat", moustache: "#6a4a30", build: "stout", skin: SKINS[0], buttons: "#e8c45a" };
const GENT = (i: number): Outfit => ({ jacket: ["#8a6a4a", "#5d7a8c", "#7a5a78", "#a8713a", "#4f7a5a"][i % 5], pants: "#3b3f52", boots: "#2a201a", hat: i % 3 === 0 ? "boater" : i % 3 === 1 ? "cap" : "tophat", cap: i % 3 ? "#8a7a62" : ["#c0353a", "#3f6fb5"][i % 2], skin: SKINS[(i * 3) % 4], ...(i % 2 ? { moustache: "#4a3020" } : {}) });
const LADY = (i: number): Outfit => ({ jacket: ["#f7e9d0", "#f4c7cf", "#cfe0f0"][i % 3], pants: "#3b3f52", boots: "#5a3b2a", hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2", "#7ab07a"][i % 4], skin: SKINS[(i * 5) % 4] });
const person = (i: number) => (i % 3 === 2 ? LADY(i) : GENT(i));
const HELP: Outfit[] = [{ ...GENT(0), jacket: "#a8713a" }, { ...GENT(2), hat: "cap", cap: "#5d7a8c", jacket: "#4f7a5a", moustache: "#4a3020" }];
const DRIVER: Outfit = { jacket: "#b99a6a", pants: "#3b3f52", boots: "#2a201a", hat: "cap", cap: "#8a6a4a", moustache: "#3a2a20", skin: SKINS[1] };

/** grandstand crowd: mood 0 calm, 1 cheering, 2 shocked */
const crowd = (c: Cast, mood: number, x0: number, x1: number) => {
  const t = c.f / FPS;
  for (let r = 0; r < P.ROWS; r++) for (let k = Math.floor(x0); k <= x1; k++) {
    const n = Math.abs(r * 97 + k * 13), v = n % 9, hop = mood === 1 ? Math.max(0, Math.sin((t * 2.3 + hh(n)) * Math.PI)) * 0.22 : 0, e: Expr = mood === 1 ? (v % 2 ? "laugh" : "grin") : mood === 2 ? (v % 2 ? "shock" : "stern") : (["neutral", "smile", "smile_closed"] as Expr[])[v % 3];
    c.front(v, person(v), k * 1.0 + 0.5 * (r % 2) + 0.2 * (hh(n, 2) - 0.5), P.rowY(r) + hop, P.rowZ(r) + 0.1, { expr: e, blink: 0, ...(mood === 1 && v % 3 !== 2 ? (v % 2 ? { prop: "up" } : { wave: 0.5 + 0.5 * Math.sin(t * 13 + v) }) : {}) }, { ground: false });
  }
};
const trail = (c: Cast, x: number, z: number, n: number, size: number, len: number, rate = 1.1, y = 0.4) => { const t = c.f / FPS; for (let i = 0; i < n; i++) { const u = (t * rate + i / n + hh(i, 3)) % 1; c.cloud(u, x - len * u - 0.4 * hh(i), y + size * 0.28 * u + 0.25 * hh(i, 1), z + (hh(i, 2) - 0.5) * size * 0.6, size * (0.55 + 0.4 * u), undefined, i); } };
const seated = (c: Cast, i: number, o: Outfit, x: number, z: number, y: number, opt: Parameters<Cast["front"]>[5]) => c.front(i, o, x, y, z, { mode: "sit", ...opt }, { ground: false });

export const stage = (id: number, f: number, cam: THREE.Vector3, light: number): Stage => {
  const c = new Cast(f, cam, light), t = f / FPS, after = (n: number) => f >= n - 2;
  switch (id) {
    case 1: {
      const x = S.lorzHook(f); crowd(c, f > 40 ? 1 : 0, -13, 13); c.run(1, LORZ, x, 0, 0, { expr: "grin", lean: 6 });
      if (x >= -0.2) c.card(`rib${q((t * 2) % 1, 12)}`, 600, 200, (p) => P.drawRibbon(p, q((t * 2) % 1, 12)), x - 1.0, 1.2, 0.12, 2.1, 0.7);
      break;
    }
    case 2: {
      const x = S.hookCar(f); seated(c, 20, DRIVER, x - 0.3, -0.3, 0.9, { expr: "neutral" }); c.front(1, LORZ, x - 1.42, 0.92, 0.2, { mode: "sit", expr: "grin", wave: 0.5 + 0.5 * Math.sin(t * 11) }, { ground: false });
      trail(c, x - 2.1, 0, 9, 2.6, 5.5); [0, 1, 2].forEach((i) => c.run(3 + i, RUN(i), at(f, 88, 2.6 + i * 2.6, 1.6), 0, -2.6 - 0.3 * i, { expr: i % 2 ? "dazed" : "pained", lean: 20 }));
      break;
    }
    case 3: {
      crowd(c, 0, -24, 8);
      for (let i = 0; i < 32; i++) { const row = Math.floor(i / 8), k = i % 8; c.front(i, i === 3 ? LORZ : i === 5 ? HICKS : i === 12 ? CUBAN : RUN(i), -0.6 - row * 1.35, 0, -4.2 + k * 1.02 + 0.45 * (row % 2), { expr: (["neutral", "stern", "nervous", "smile"] as Expr[])[i % 4], tilt: 3 * Math.sin(t * 2 + i) }); }
      c.front(40, BOSS, 3.0, 0, 2.3, { expr: "stern", ...(after(186) ? { prop: "up" as const } : {}) }); c.cloud((f - 203) / 20, 3.2, 2.55 + 0.02 * (f - 203), 2.4, 1.0, "#e9e4ea");
      break;
    }
    case 4: {
      const x = S.pack(f);
      for (let i = 0; i < 20; i++) { const row = Math.floor(i / 5), k = i % 5, xx = x - row * 1.9 - 0.7 * hh(i); c.front(i, i === 1 ? LORZ : i === 3 ? HICKS : i === 7 ? CUBAN : RUN(i), xx, 0, -2.5 + k * 1.2 + 0.4 * (row % 2), { mode: "march", lift: 95, phase: xx / 1.5 + hh(i, 5), expr: (["neutral", "smile", "nervous", "grin"] as Expr[])[i % 4] }); }
      trail(c, x + 0.4, -0.2, 14, 2.2, 7, 0.8, 0.2);
      break;
    }
    case 5: case 6: {
      const x = S.dustPack(f), o = S.officials(f), dusty = id === 6 || o > x + 1;
      const n = id === 5 ? 7 : 3;
      for (let i = 0; i < n; i++) c.run(i, [HICKS, CUBAN, RUN(3), RUN(1), LORZ, RUN(2), RUN(5)][i], id === 5 ? x + 2.4 - i * 1.0 + 0.4 * hh(i) : x + (1 - i) * 1.05, 0, id === 5 ? -0.3 - 1.5 * hh(i, 4) - (i % 2) : -0.35 * i, { expr: id === 6 ? (["pained", "dazed", "pained"] as Expr[])[i] : dusty ? "pained" : "neutral", lean: 16 });
      if (id === 5) for (const [i, dx] of [[0, 0], [1, -7.5]] as const) { seated(c, 21 + i, DRIVER, o + dx - 0.3, 2.0 - 0.3 * i, 0.9, { expr: "whistle" }); seated(c, 23 + i, i ? GENT(3) : BOSS, o + dx - 1.42, 2.4 - 0.3 * i, 0.92, { expr: "smile_closed" }); trail(c, o + dx - 2, 2.1, 12, 3.0, 8, 0.9); }
      if (dusty) for (let i = 0; i < (id === 6 ? 12 : 10); i++) { const u = (t * 0.8 + i / 10 + hh(i)) % 1; c.cloud(u, x + 4 - 8 * hh(i, 6) - 2 * u, 0.3 + (id === 6 ? 1.1 : 1.8) * hh(i, 7), (id === 6 ? (i % 4 ? -1.9 : 0.6) : 0.7) + (id === 6 ? 0.9 : 1.4) * hh(i, 8), (id === 6 && i % 4 === 0 ? 0.7 : 1.5) + 0.9 * u, undefined, i); }
      break;
    }
    case 7: case 8: {
      const line: Outfit[] = [HICKS, RUN(1), RUN(4), RUN(2), CUBAN, RUN(6)], w = S.WELL;
      line.forEach((o, i) => c.front(i, o, w + 1.45 - (i === 0 ? 0 : 1.6 + i * 0.95), 0, i === 0 ? -3.55 : -3.3 + 0.15 * (i % 2), { expr: i === 0 ? "relief" : (["dazed", "pained", "nervous"] as Expr[])[i % 3], tilt: i ? 5 * Math.sin(t * 1.8 + i * 2) : 0, ...(i === 0 ? { prop: "belly" as const } : {}) }));
      if (id === 7) for (let i = 0; i < 4; i++) c.run(10 + i, RUN(i + 3), at(f, 393, w - 14 - i * 5.5, 1.5), 0, -0.6 * (i % 3), { expr: "dazed", lean: 18 });
      break;
    }
    case 9: {
      const w = S.WELL, study = after(585); c.front(40, BOSS, w + 4.75, 0, -2.6, { expr: study ? "smile_closed" : "neutral", prop: "clipboard", look: study ? -1 : 0 });
      const u = ramp(f, 508, 588), x = w + 1.7 + 1.45 * u; c.front(6, RUN(1), x, 0, -2.3, { expr: "dazed", mode: u > 0 && u < 1 ? "stroll" : "stand", phase: x / 1.2, tilt: 7 * Math.sin(t * 2.4), prop: after(592) ? "point" : null }, {});
      if (after(540)) c.stars(x, 2.15, -2.2, 0.95);
      break;
    }
    case 10: {
      const fall = [0, 632, 640, 0, 645, 652, 0, 660, 668, 0, 674, 682];
      fall.forEach((f0, i) => {
        const z = -2.4 + 1.55 * (i % 4), x0 = -7.5 + i * 1.05 + 0.4 * hh(i), go = (n: number) => at(n, 620, x0, 1.3), u = f0 ? clamp01((f - f0) / 9) : 0, x = f0 ? go(Math.min(f, f0)) : go(f), s = i % 2 ? 1 : -1;
        if (!u) c.run(i, RUN(i), x, 0, z, { expr: f0 ? "dazed" : "pained", lean: 20 }); else { const b = u < 1 ? u * u : 1 - 0.05 * Math.exp(-(f - f0 - 9) / 4) * Math.abs(Math.sin((f - f0 - 9) * 0.6)); c.front(i, RUN(i), x, 0.18 * b, z, { expr: "dazed", mode: "stand" }, { roll: s * 1.5 * b }); if (u >= 1) c.cloud((f - f0 - 9) / 16, x - s * 1.0, 0.3, z + 0.2, 1.5, undefined, i); }
      });
      trail(c, 5, 0, 8, 2.0, 12, 0.4, 0.2);
      break;
    }
    case 11: {
      const x = S.chased(f), z = -7 * ramp(f, 700, 750); c.run(8, RUN(4), x, 0, z, { expr: "shock", lean: 14, blink: 0 }); c.mark(x + 0.1, 2.35, z, 0.5 * clamp01((f - 700) / 5), 0.15, "!");
      const dx = x - 2.5 + 0.7 * ramp(f, 715, 752), u = q((t * 2.6) % 1, 12); c.card(`dog${u}`, 500, 340, (p) => P.drawDog(p, u), dx, 0.5 + 0.09 * Math.abs(Math.sin(t * 8)), z + 0.3 * (1 - ramp(f, 700, 750)), 1.6, 1.09); trail(c, x - 0.3, z, 5, 1.2, 2.5, 1.4, 0.1);
      break;
    }
    case 12: { const x = S.cuban(f); c.run(2, CUBAN, x, 0, 0, { expr: after(785) ? "grin" : "smile", lean: 7 }); trail(c, x - 0.3, 0, 4, 1.1, 2.2, 1.3, 0.1); break; }
    case 13: {
      const ill = after(866), o = ill ? { ...CUBAN, skin: "#cfd48e" } : CUBAN;
      c.front(2, o, S.TREE + 0.25, 0, -5.4, { expr: ill ? "pained" : Math.floor(f / 7) % 2 ? "smile_closed" : "lick", prop: ill ? "belly" : "apple", tilt: ill ? 6 * Math.sin(t * 16) : 0 }, { scale: 1 });
      if (ill) for (const s of [-1, 1]) c.card(`creak${f % 5}`, 300, 300, (p) => fxCreak(p, (f % 5) / 5), S.TREE + 0.25 + s * 0.75, 1.0, -5.3, 0.6, 0.6, { rot: -s * 1.4 });
      break;
    }
    case 14: {
      crowd(c, 0, -22, 4); const x = S.PODIUM; [HICKS, RUN(1), RUN(6)].forEach((o, i) => c.front(i, o, x + P.PODS[i][0], P.PODS[i][1], 6.1, { expr: "stern" }, { ground: false }));
      c.front(4, CUBAN, x + 3.05, 0, 6.3, { expr: "laugh", wave: 0.5 + 0.5 * Math.sin(t * 12) }); break;
    }
    case 15: {
      const x = S.lorzTires(f), stop = after(1000), k = 1 - ramp(f, 934, 1011); if (stop) c.front(1, LORZ, x, 0, 0, { expr: f < 1004 ? "nervous" : "smile", look: 1 }); else c.run(1, LORZ, x, 0, 0, { expr: "pained", lean: 10 + 8 * (1 - k) });
      const cx = S.pickupCar(f); seated(c, 20, DRIVER, cx - 0.3, -2.4, 0.9, { expr: "smile", ...(after(985) ? { wave: 0.5 + 0.5 * Math.sin(t * 9) } : {}) }); if (f < 1000) trail(c, cx - 2, -2.1, 7, 2.2, 4); break;
    }
    case 16: {
      const x = S.rideCar(f), u = clamp01((f - 1013) / 13); seated(c, 20, DRIVER, x - 0.3, -0.3, 0.9, { expr: "whistle" });
      if (u < 1) c.front(1, LORZ, x - 1.4, 0.92 * ramp(u, 0, 1) + 0.7 * Math.sin(Math.PI * u), 1.5 - 1.3 * u, { expr: "smile", mode: "fall" }, { ground: false }); else c.front(1, LORZ, x - 1.42, 0.92, 0.2, { mode: "sit", expr: "grin", prop: null, tilt: -6 }, { ground: false });
      if (f > 1024) trail(c, x - 2, 0, 9, 2.4, 5); break;
    }
    case 17: {
      const x = S.deadCar(f), u = clamp01((f - S.HOP) / 12), bust = f >= S.BREAK; seated(c, 20, DRIVER, x - 0.3, -0.3, 0.9, { expr: bust ? "shock" : "whistle" });
      if (u <= 0) c.front(1, LORZ, x - 1.42, 0.92, 0.2, { mode: "sit", expr: bust ? "nervous" : "grin" }, { ground: false });
      else if (u < 1) c.front(1, LORZ, x - 1.42 + 1.5 * u, 0.92 * (1 - u * u) + 0.75 * Math.sin(Math.PI * u), 0.2 + 1.9 * u, { mode: "fall", expr: "smile" }, { ground: false }); else c.run(1, LORZ, x + 0.08 + 2.6 * ((f - S.HOP - 12) / FPS), 0, 2.1, { expr: "smile" });
      c.burst(S.BREAK - 1, x + 1.5, 1.3, 0.7, 2.6); if (bust) for (let i = 0; i < 12; i++) { const v = (t * 0.9 + i / 12) % 1; if (f - S.BREAK > v * 26) c.cloud(v, x + 1.4 + (hh(i) - 0.5) * 0.8, 1.2 + 2.4 * v, 0.5, 1.3 + 1.2 * v, "#8d889b", i); } else trail(c, x - 2, 0, 6, 2, 4);
      break;
    }
    case 18: { const x = S.lorzJogs(f); c.run(1, LORZ, x, 0, 0, { expr: "whistle", lean: 5 }); trail(c, x - 0.3, 0, 4, 1.1, 2.2, 1.3, 0.1); break; }
    case 19: {
      crowd(c, 1, -9, 9); for (let i = 0; i < 9; i++) { const u = ((f - 1161) / 34 + hh(i)) % 1; c.card("hat", 200, 140, P.drawHat, -4 + i * 1.0, 2.6 + (i % 3) * 0.6 + 3.2 * Math.sin(Math.PI * u), -7.2 - (i % 3), 0.62, 0.43, { rot: u * 6 + i }); } break;
    }
    case 20: {
      const x = S.PODIUM, told = after(1258), out = after(1282); crowd(c, out ? 2 : told ? 0 : 1, -20, -3);
      c.front(1, LORZ, x, 1.0, 6.1, { expr: out ? "nervous" : told ? "smile" : "laugh", ...(told ? {} : { prop: "up" as const }), look: told ? 1 : 0, blink: out ? 0 : undefined }, { ground: false });
      const near = ramp(f, 1214, 1242), back = ramp(f, 1282, 1294); c.front(41, LADY(2), x - 1.5, 0.7, 6.1, { expr: out ? "shock" : "smile_closed", wave: 0.2 }, { ground: false, mirror: true });
      c.card("medal", 200, 260, P.drawMedal, x - 0.72 + 0.32 * near - 0.6 * back, 3.05 - 0.5 * near + 0.5 * back, 6.4, 0.42, 0.55, { rot: 0.12 * Math.sin(t * 5) });
      const px = x + 2.15 + 1.8 * (1 - ramp(f, 1240, 1256)); if (f > 1238) c.front(42, GENT(4), px, 0, 7.3, { expr: "stern", prop: "point", mode: f < 1256 ? "stroll" : "stand", phase: px / 1.2 }, { mirror: true }); if (told) c.mark(px - 0.1, 2.35, 7.3, 0.55 * clamp01((f - 1256) / 5), 0.1, "!");
      break;
    }
    case 21: { const x = S.hicks(f); c.run(0, HICKS, x, 0, 0, { expr: f < 1340 ? "pained" : "stern", lean: 17 }); trail(c, x - 0.3, 0, 4, 1.1, 2.2, 1, 0.1); break; }
    case 22: {
      const x = S.WELL - 40, dead = after(1398) ? 1 : 0, u = clamp01((f - 1396) / 7); c.card("poison", 220, 400, P.drawPoison, x + 0.12, 1.0, 0.0, 0.52, 0.95); c.card(`rat${dead}`, 300, 300, (p) => P.drawRat(p, dead), x - 0.42, 0.83 + (dead ? 0.1 * Math.sin(Math.PI * u) : 0), 0.1, 0.56, 0.56);
      if (dead) c.burst(1396, x - 0.4, 0.9, 0.12, 0.9, 7); break;
    }
    case 23: {
      const x = S.helped(f), zap = after(1569); c.run(0, HICKS, x, 0, 0, { expr: zap ? "shock" : f < 1500 ? "pained" : "dazed", lean: zap ? 4 : 15, blink: zap ? 0 : undefined });
      HELP.forEach((o, i) => c.run(30 + i, o, x + (i ? 1.05 : -1.05), 0, i ? -0.45 : 0.35, { expr: zap ? "grin" : "nervous", lean: 6 }, {}));
      const item = (f0: number, key: string, w: number, h: number, d: Parameters<Cast["card"]>[3], dx: number, sw: number) => { const u = clamp01((f - f0) / 7), pop = u < 1 ? 1.25 * Math.sin((u * Math.PI) / 1.7) : 1, go = clamp01((f - 1560) / 9), k = pop * (1 - go); if (f >= f0) c.card(key, w, h, d, x + dx * (1 - go), 2.75 + 0.05 * Math.sin(t * 5 + dx) - 1.0 * go, 0.6, (sw * w) / h * k, sw * k, { rot: 0.1 * Math.sin(t * 4 + dx) }); };
      item(1494, "poison", 220, 400, P.drawPoison, -0.95, 0.85); item(1516, "egg", 200, 220, P.drawEgg, 0, 0.55); item(1540, "brandy", 220, 400, P.drawBrandy, 0.95, 0.85);
      if (zap) { c.burst(1569, x + 0.1, 1.75, -1.0, 3.2, 8); c.stars(x + 0.1, 2.2, 0.2, 1.1); } trail(c, x - 0.6, 0, 6, 1.3, 2.8, 1.2, 0.1); break;
    }
    case 24: {
      const x = S.trip(f); c.front(0, HICKS, x, 0, 0, { expr: "dazed", mode: "march", lift: 60, phase: x / 1.2, tilt: 8 * Math.sin(t * 4), headTilt: 0 });
      for (let i = 0; i < 9; i++) { const a = t * 1.7 + (i / 9) * 6.283, r = 1.25 + 0.25 * Math.sin(t * 3 + i), y = 1.75 + r * 0.95 * Math.sin(a), zz = 1.0 * Math.cos(a), xx = x - 0.55, k = 0.55 + 0.12 * Math.sin(t * 7 + i), m = { rot: Math.sin(t * 3 + i) }; if (i % 3 === 0) c.card("apple", 200, 200, P.drawApple, xx, y, zz * r, k, k, m); else if (i % 3 === 1) { const u = q((t * 2 + i / 9) % 1, 12); c.card(`dog${u}`, 500, 340, (p) => P.drawDog(p, u), xx, y, zz * r, k * 1.6, k * 1.09, m); } else c.card("rat0", 300, 300, (p) => P.drawRat(p, 0), xx, y, zz * r, k * 1.2, k * 1.2, m); }
      c.stars(x + 0.1, 2.2, 0.05, 1.0); break;
    }
    case 25: {
      const x = S.carried(f); crowd(c, 0, -20, 10); c.side(0, HICKS, x, 0.42 + 0.03 * Math.sin(t * 12), 0, { mode: "run", phase: t * 1.9, expr: "dazed", lean: 2 }, { ground: false });
      HELP.forEach((o, i) => c.run(30 + i, o, x + (i ? 0.56 : -0.58), 0, i ? -0.3 : 0.25, { expr: "nervous", lean: i ? -4 : 12 })); break;
    }
    case 26: {
      crowd(c, 0, -14, 14); const x = at(f, 1724, -1.35, 0.44); c.side(0, HICKS, x, 0.3, 0, { mode: "run", phase: t * 0.7, expr: "dazed", lean: 2 }, { ground: false }); HELP.forEach((o, i) => c.side(30 + i, o, x + (i ? 0.56 : -0.58), 0, i ? -0.3 : 0.25, { mode: "march", stride: 0.25, phase: t * 0.6 + 0.3 * i, expr: "pained" })); break;
    }
    case 27: case 28: {
      const banned = after(S.SLAM), back = id === 28; c.front(1, LORZ, back ? 0.75 : 0.05, 0, 1.9, { expr: back ? (after(1884) ? "laugh" : "neutral") : banned ? "shock" : "smile", blink: banned && !back ? 0 : undefined, look: back ? -1 : 0, ...(back && after(1886) ? { prop: "up" as const } : {}) });
      if (!banned || back) c.front(40, BOSS, back ? -0.75 : 0.95, 0, back ? -0.7 : -1.3, { expr: back ? "smile_closed" : "stern", ...(back ? { wave: 0.5 + 0.5 * Math.sin(t * 12) } : { prop: "point" as const }) });
      if (banned && !back) for (let i = 0; i < 6; i++) c.cloud((f - S.SLAM) / 18, -1.6 + i * 0.64, 0.3 + 0.2 * (i % 2), 0.6, 1.4, undefined, i); break;
    }
    case 29: {
      const x = S.boston(f), won = x > -0.2; c.run(1, LORZ, x, 0, 0, { expr: "laugh", lean: 6 }); if (won) c.card(`rib${q((t * 2) % 1, 12)}`, 600, 200, (p) => P.drawRibbon(p, q((t * 2) % 1, 12)), x - 1.0, 1.2, 0.12, 2.1, 0.7);
      for (let k = -12; k < 12; k++) { const n = Math.abs(k * 7 + 3), v = n % 9; c.front(v, person(v), k * 0.95 + 0.3 * hh(n), 0.14 + Math.max(0, Math.sin((t * 2.3 + hh(n)) * Math.PI)) * 0.15, -5.0 - 0.7 * (n % 2), { expr: v % 2 ? "laugh" : "grin", blink: 0, ...(v % 3 !== 2 ? { prop: "up" as const } : {}) }, { ground: false }); } break;
    }
    case 30: {
      const go = clamp01((f - 1990) / 35), x = 30.2 + 2.9 * Math.max(0, (f - 1990) / FPS); seated(c, 20, DRIVER, 32.3, -2.5, 0.9, { expr: go > 0 ? "neutral" : "smile", look: -1, ...(go > 0 ? {} : { wave: 0.5 + 0.5 * Math.sin(t * 10) }) });
      if (go <= 0) { c.front(1, LORZ, 30.2, 0, 0.1, { expr: f < 1980 ? "smile" : "whistle", look: 1, headTilt: f > 1978 ? 7 * Math.sin((f - 1978) * 0.75) : 0 }); } else c.run(1, LORZ, x, 0, 0.1, { expr: "grin", lean: 5 });
      c.card("wreath", 400, 340, P.drawWreath, go > 0 ? x + 0.03 : 30.2, 1.06, 0.28, 0.72, 0.6); break;
    }
  }
  return c.out;
};
