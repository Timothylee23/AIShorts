// A World described by data: named sets, a list of models that start hidden every frame, one pose function and one stage function.
import * as THREE from "three";
import { Batch, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { grassTex, sandTex } from "../bear/props";
import { Sea, tintSea, waterMat } from "../ducks/props";
import { asphalt } from "../sweden/props";
import { wood } from "../marathon/props";
import { col } from "../lake/props";
import { BaseWorld, CamS, Shot, flat, mesh, repeat } from "./base";
import { Expr, FrontOpts, Outfit, Pen } from "../bridge/toon";
import { Cast, Extra, Stage } from "./cast";
import { clamp01, smooth } from "../bridge/story";
export type Ground = "grass" | "floor" | "road" | "sand" | "snow" | `#${string}` | null;
export type SetDef = [Ground, (b: Batch) => void] | [Ground, (b: Batch) => void, { y: number; kind?: "day" | "storm" | "ice"; amp?: number; edge?: (x: number, z: number) => number }];
type Obj = THREE.Object3D | { root: THREE.Object3D };
export type Put = (g: THREE.Object3D, x: number, y: number, z: number, yaw?: number, s?: number, rz?: number, rx?: number) => void;
const node = (o: Obj) => ("root" in o ? o.root : o) as THREE.Object3D;
export abstract class EasyWorld extends BaseWorld {
  private W: ReturnType<typeof waterMat> | null = null; private sea: Sea | null = null; private all: THREE.Object3D[] = [];
  constructor(private S: Shot[], private defs: Record<string, SetDef>, private play: (id: number, f: number, cam: THREE.Vector3, light: number) => Stage) {
    super(S, Object.keys(defs));
    for (const [n, [ground, fn, sea]] of Object.entries(defs)) {
      const g = this.sets[n], plane = (m: THREE.Material, t: number, d = 900) => g.add(mesh(flat(-d, d, -d, d, 0, t), m));
      if (ground === "grass") plane(lam("beargrass", () => ({ map: repeat(grassTex()) })), 11); else if (ground === "sand") plane(lam("petsand", () => ({ map: repeat(sandTex()) })), 11); else if (ground === "road") plane(lam("petroad", () => ({ map: repeat(asphalt()) })), 6);
      else if (ground === "floor") g.add(mesh(flat(-16, 16, -9, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) })))); else if (ground) plane(col(ground === "snow" ? "#f4f8ff" : ground), 11);
      const b = new Batch(); fn(b); b.build(g); if (sea && !this.sea) { this.W = waterMat(); this.sea = new Sea(this.W.m); this.root.add(this.sea.mesh); }
    }
  }
  /** call from the subclass constructor with everything that moves */
  protected movers(...o: Obj[]) { this.all = o.map(node); this.root.add(...this.all); }
  protected abstract act(id: number, f: number, put: Put, set: string): void;
  protected pose(id: number, f: number) {
    for (const g of this.all) g.visible = false; const set = this.S[id - 1].set, w = this.defs[set][2], t = f / 30;
    if (this.sea) { this.sea.mesh.visible = !!w; if (w) { const A = w.amp ?? 0.1; tintSea(this.W!.U, w.kind ?? "day"); this.W!.U.wFlow.value.set(0.25 * t, 0.1 * t); this.sea.set((x, z) => w.y + A * (Math.sin(0.55 * x + 1.7 * t) + 0.7 * Math.sin(0.8 * z - 1.3 * t + 0.4 * x)) + (w.edge ? w.edge(x, z) : 0)); } }
    this.act(id, f, (g, x, y, z, yaw = 0, s = 1, rz = 0, rx = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); }, set);
  }
  protected stage(id: number, f: number, cam: THREE.Vector3, light: number) { return this.play(id, f, cam, light); }
}
/** people and drawn cards with the shortcuts every short needs */
export class Troupe extends Cast {
  man(i: number, o: Outfit, x: number, z: number, expr: Expr, opt: FrontOpts = {}, k: Extra = {}, y = 0) { this.front(i, o, x, y, z, { expr, ...opt }, k); }
  /** ! or ? that pops up at frame n */
  sign(x: number, y: number, z: number, n: number, kind: "!" | "?", s = 0.6) { if (this.f >= n - 2) this.mark(x, y, z, s * clamp01((this.f - n + 2) / 5), 0.12, kind); }
  /** drawn card; size in metres, height from the canvas shape */
  /** a drawing is kept and reused under its key, so the key must change whenever the drawing should (put counters and on/off states in it) */
  pic(key: string, cw: number, ch: number, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, rot = 0) { this.card(key, cw, ch, draw, x, y, z, w, (w * ch) / cw, { rot }); }
  /** drops running down */
  drip(x: number, y: number, z: number, n = 2, c = "#8fd4f4") { for (let i = 0; i < n; i++) { const u = ((this.f / 30) * 1.4 + i / n) % 1; this.card("dr" + c, 60, 80, (p) => p.poly([[30, 8], [52, 48], [30, 72], [8, 48]], c, 7), x + 0.22 * (i - (n - 1) / 2), y - 0.45 * u, z, 0.09, 0.12); } }
  /** glints that come and go */
  glint(x: number, y: number, z: number, w = 1, n = 5) { for (let i = 0; i < n; i++) { const s = 0.36 * Math.max(0, Math.sin((this.f / 30) * 4 + i * 1.7)); this.card("glint", 200, 200, (p) => p.poly([[100, 10], [118, 82], [190, 100], [118, 118], [100, 190], [82, 118], [10, 100], [82, 82]], "#ffffff", 8), x + ((i * 0.618) % 1 - 0.5) * w, y + 0.35 * w * Math.sin(i * 2.4), z, s, s); } }
  hearts(f0: number, x: number, y: number, z: number, n = 3) { for (let i = 0; i < n; i++) { const u = (this.f - f0 - i * 7) / 28; if (u > 0 && u < 1) { const s = 0.42 * Math.sin(Math.PI * u) ** 0.5; this.card("hrt", 200, 200, (p) => p.poly([[100, 176], [22, 96], [16, 54], [44, 24], [76, 26], [100, 56], [124, 26], [156, 24], [184, 54], [178, 96]], "#f0607a", 12), x + 0.2 * Math.sin(u * 5 + i * 2), y + 0.9 * u, z, s, s); } } }
  /** paper bits thrown up at f0 */
  confetti(f0: number, x: number, y: number, z: number, n = 16, w = 3) { for (let i = 0; i < n; i++) { const v = (this.f - f0) / 40; if (v > 0 && v < 1) { const r = Math.abs(Math.sin(i * 78.2) * 43758.5) % 1; this.card(`cf${i % 4}`, 60, 60, (p) => p.poly([[10, 14], [50, 10], [52, 46], [12, 50]], ["#e2453c", "#ffd23c", "#4f9ac8", "#7ab55c"][i % 4], 6), x + (r - 0.5) * w * (0.4 + v), y + 1.2 * (0.3 + (r * 7) % 1) * Math.sin(Math.PI * Math.min(1, v * 1.4)) - 1.6 * v * v, z, 0.13, 0.13, { rot: i + this.f * 0.2 }); } } }
  /** thought bubble: puffs at its lower corner, picture drawn on a 300 x 220 patch in the middle */
  think(key: string, f0: number, x: number, y: number, z: number, w: number, draw: (p: Pen) => void, tail: -1 | 1 = -1) {
    const s = this.f < f0 ? 0 : 1 - Math.exp(-(this.f - f0 + 1) / 4) * Math.cos((this.f - f0 + 1) * 0.6); if (s <= 0) return;
    this.pic(`thk${key}${tail}`, 470, 410, (p) => { const B = [[90, 170, 66], [170, 96, 78], [290, 88, 82], [380, 150, 72], [320, 236, 78], [170, 240, 82]]; for (const [a, b, r] of B) p.ell(a, b, r, r * 0.86, "#ffffff", 14); for (const [a, b, r] of [...B, [235, 165, 100]]) p.ell(a, b, r, r * 0.86, "#ffffff", 0); const X = (v: number) => (tail < 0 ? v : 470 - v); p.ell(X(110), 340, 24, 20, "#ffffff", 10); p.ell(X(80), 386, 13, 11, "#ffffff", 8); p.g.save(); p.g.translate(85, 55); draw(p); p.g.restore(); }, x, y, z, w * s);
  }
}
export const inside = (wall: string, dado: string, trim: string) => (b: Batch) => { const B = (c: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => b.add(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), col(c)); B(wall, -14, 0, -4.4, 14, 9, -4.2); B(dado, -14, 0, -4.2, 14, 1.1, -4.12); B(trim, -14, 1.1, -4.2, 14, 1.22, -4.06); };
export const step = (a: number, b: number, f: number) => smooth((f - a) / (b - a));
export type { CamS }; export { wood };
