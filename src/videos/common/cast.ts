// Shared helper for placing characters and drawn effect cards (used by the marathon short onwards).
import * as THREE from "three";
import { bodyFront, bodySide, fxBurst, fxContact, fxPuff, fxStars, FrontOpts, SideOpts, Outfit, Pen, RUN_CYCLE } from "../bridge/toon";
import type { FxPlace, Place } from "../bridge/cast";

export type Stage = { places: Place[]; fx: FxPlace[] };
export type P2 = [number, number];
export const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const q = (v: number, n = 30) => Math.round(v * n) / n;
const tier = (d: number): [number, number, number] => (d < 6.5 ? [1080, 1800, 1.8] : d < 16 ? [480, 800, 0.8] : [240, 400, 0.4]);
const lid = (f: number, i: number) => { const n = (f + Math.floor(hh(i, 9) * 60)) % (44 + Math.floor(hh(i, 8) * 26)); return n >= 0 && n < 4 ? [0.5, 1, 1, 0.5][n] : 0; };
export type Extra = { mirror?: boolean; roll?: number; scale?: number; ground?: boolean };

export class Cast {
  out: Stage = { places: [], fx: [] };
  constructor(readonly f: number, readonly cam: THREE.Vector3, readonly light: number) {}
  private put(kind: "F" | "S", o: Outfit, opt: FrontOpts | SideOpts, x: number, y: number, z: number, k: Extra, draw: (p: Pen) => void) {
    const size = tier(this.cam.distanceTo(new THREE.Vector3(x, y + 1, z)));
    this.out.places.push({ key: `${kind}|${JSON.stringify(o)}|${JSON.stringify(opt)}`, x, y, z, mirror: k.mirror, roll: k.roll, scale: k.scale, draw, size });
    if (k.ground !== false) this.card("blob|contact|lake", 128, 128, (p) => fxContact(p, "#70729a"), x, y + 0.022, z, 0.62 * (k.scale ?? 1), 0.46 * (k.scale ?? 1), { flat: true });
  }
  front(i: number, o: Outfit, x: number, y: number, z: number, opt: FrontOpts, k: Extra = {}) {
    const a: FrontOpts = { mode: "stand", ...opt, phase: q(opt.phase ?? 0, 24), blink: opt.blink ?? lid(this.f, i), tilt: q(opt.tilt ?? 0, 1), light: k.mirror ? Math.PI - this.light : this.light, seed: (i % 7) + 1, ...(opt.wave === undefined ? {} : { wave: q(opt.wave, 16) }) };
    this.put("F", o, a, x, y, z, k, (p) => bodyFront(p, o, a));
  }
  side(i: number, o: Outfit, x: number, y: number, z: number, opt: SideOpts, k: Extra = {}) {
    const a: SideOpts = { mode: "stand", ...opt, phase: q((((opt.phase ?? 0) % 1) + 1) % 1, 24), blink: opt.blink ?? lid(this.f, i), light: k.mirror ? Math.PI - this.light : this.light, seed: (i % 7) + 1 };
    this.put("S", o, a, x, y, z, k, (p) => bodySide(p, o, a));
  }
  /** side-view runner whose feet stay planted: the leg phase comes from the distance covered */
  run(i: number, o: Outfit, x: number, y: number, z: number, opt: SideOpts = {}, k: Extra = {}) {
    this.side(i, o, x, y, z, { mode: "run", phase: (k.mirror ? -x : x) / RUN_CYCLE + hh(i, 5), ...opt }, k);
  }
  card(key: string, cw: number, ch: number, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, h: number, more: Partial<FxPlace> = {}) {
    if (w > 0.005) this.out.fx.push({ key, cw, ch, draw, x, y, z, w, h, ...more });
  }
  puff(u: number, x: number, y: number, z: number, size: number) {
    if (u <= 0 || u >= 1) return;
    const k = q(u, 20); this.card(`puff${k}`, 300, 300, (p) => fxPuff(p, k), x, y, z, size, size, { soft: true });
  }
  /** solid cartoon dust / smoke cloud with an ink outline: swells, then shrinks away (u = 0..1) */
  cloud(u: number, x: number, y: number, z: number, size: number, tone = "#efd9ae", v = 0) {
    if (u <= 0 || u >= 1) return;
    const k = q(Math.sin(Math.PI * u ** 0.55), 24) * size * 0.62, n = v % 3;
    this.card(`cloud${tone}${n}`, 320, 240, (p) => {
      const b = [[[90, 150, 58], [160, 110, 74], [236, 146, 60], [160, 168, 62]], [[100, 128, 66], [186, 116, 70], [232, 164, 48], [130, 172, 50]], [[84, 160, 46], [138, 114, 68], [214, 128, 70], [180, 172, 52]]][n];
      for (const [x, y, r] of b) p.ell(x, y, r, r * 0.86, tone, 14);
      for (const [x, y, r] of b) p.ell(x, y, r, r * 0.86, tone, 0);
      p.ell(b[1][0] - 14, b[1][1] - 16, b[1][2] * 0.5, b[1][2] * 0.36, "rgba(255,255,255,0.35)", 0);
    }, x, y, z, k, k * 0.75);
  }
  burst(f0: number, x: number, y: number, z: number, size: number, dur = 9) {
    const u = (this.f - f0) / dur; if (u < 0 || u >= 1) return;
    const k = q(u, 10); this.card(`burst${k}`, 500, 500, (p) => fxBurst(p, k), x, y, z, size, size);
  }
  stars(x: number, y: number, z: number, size: number) { const k = q((this.f / 30) % 1, 16); this.card(`stars${k}`, 420, 210, (p) => fxStars(p, k), x, y, z, size, size / 2); }
  mark(x: number, y: number, z: number, size: number, rot: number, kind: "?" | "!") {
    this.card(`mark${kind}`, 200, 260, (p) => {
      if (kind === "?") p.line([[55, 85], [62, 50], [100, 34], [140, 52], [144, 92], [112, 124], [100, 160]], "#ffd84a", 26); else p.line([[100, 40], [100, 160]], "#ff6a4a", 28);
      p.ell(100, 214, 17, 17, kind === "?" ? "#ffd84a" : "#ff6a4a", 11);
    }, x, y, z, size * 0.77, size, { rot });
  }
}
