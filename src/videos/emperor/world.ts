// Sets and moving models of the emperor short.
import * as THREE from "three";
import { Batch, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import { Sea, tintSea, waterMat } from "../ducks/props";
import { grassTex, hills } from "../bear/props";
import { Flag, starsTex, tent, tuft, cannon } from "../pig/props";
import { auto } from "../sweden/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { PI, ramp, mix, pop, thud } = S, FRONT = -PI / 2;

export class World extends BaseWorld {
  private W = waterMat(); private sea = new Sea(this.W.m); private crate = P.crate(); private sacks = Array.from({ length: 26 }, (_, i) => P.sack(i % 5 === 0)); private heap = P.riceHeap(); private ships = Array.from({ length: 5 }, () => P.riceShip()); private ferry = P.ferry(); private desk = P.desk(); private candle = P.candle(); private table = P.table(); private dinner = P.dinner(); private basket = P.basket(); private door = P.bars(0, 1.3); private segs = Array.from({ length: P.SEG }, (_, i) => P.bridgeSeg(i)); private cars = ["#e2553f", "#f0b93a", "#4f9ac8", "#5f8a62"].map((c, i) => auto(c, i % 3)); private stars = new Flag("pgstarsm", starsTex); private poles = new THREE.Group(); private plinth: THREE.Group; private gun = cannon(); private keg: THREE.Group;
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["street", "docks", "room", "news", "congress", "fort", "cafe", "train", "jail", "bay"]);
    const { street, docks, room, news, congress, fort, cafe, train, jail, bay } = this.sets, col = P.col, grass = () => mesh(flat(-900, 900, -900, 900, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) }))), floor = () => mesh(flat(-16, 16, -9, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) }))), put = (g: THREE.Group, fn: (b: Batch) => void) => { const b = new Batch(); fn(b); b.build(g); };
    this.plinth = P.group((b) => { P.box(b, "#5f4a7a", -0.55, 0, -0.4, 0.55, 0.86, 0.4); P.box(b, "#e6b53c", -0.6, 0.8, -0.45, 0.6, 0.92, 0.45); }); this.keg = P.group((b) => { P.cyl(b, "#a5764a", 0.42, 0, 0, 0.72, 0); for (const y of [0.14, 0.58]) P.cyl(b, "#5a5564", 0.435, 0, y, y + 0.07, 0); });
    this.root.add(this.sea.mesh, this.crate, ...this.sacks, this.heap, ...this.ships, this.ferry, this.desk, this.candle, this.table, this.dinner, this.basket, this.door, ...this.cars, this.stars.mesh, this.plinth, this.gun, this.keg);
    put(street, P.street); put(docks, (b) => { P.dock(b); P.farShore(b, -120); }); room.add(floor()); put(room, P.room); news.add(floor()); put(news, P.news); congress.add(floor()); put(congress, P.congress); cafe.add(floor()); put(cafe, P.cafe); jail.add(floor()); put(jail, P.jail); { const g = P.bars(-3.2, -1.64); jail.add(g); const h = P.bars(-0.26, 0.0); jail.add(h); }
    fort.add(grass()); put(fort, (b) => { hills(b, 5, ["#a9b070", "#b9ac68", "#93a45c"], -110, 1); for (const [x, z] of [[-4.6, -5.5], [-2.1, -7.4], [2.4, -6.2], [5.2, -7.6], [0.2, -10.5]]) tent(b, x, z, 2.1, "#fbf6ea"); for (let i = 0; i < 60; i++) tuft(b, (hh(i, 11) - 0.5) * 24, 3.6 - 14 * hh(i, 12), 0.8, i); P.cyl(b, "#fbf6ea", 0.06, 3.0, 0, 6.2, -4.4); });
    train.add(grass(), P.carriage()); put(train, (b) => { hills(b, 9, ["#a9b070", "#c9b872", "#93a45c"], -110, 1); P.box(b, "#b5a79a", -40, 0, -1.8, 40, 0.06, 1.8); for (const z of [-1, 1]) P.box(b, "#8f98a3", -40, 0.06, z - 0.05, 40, 0.13, z + 0.05); }); for (let i = 0; i < 8; i++) { const g = P.group((b) => { P.cyl(b, "#8a6040", 0.09, 0, 0, 5.4, 0); P.box(b, "#8a6040", -0.7, 4.7, -0.05, 0.7, 4.82, 0.05); }); g.position.set(i * 5, 0, -4.5); this.poles.add(g); } train.add(this.poles);
    put(bay, (b) => { P.hill(b); P.farShore(b, -178, -1.6); P.box(b, "#cbbfb4", P.BX - 3, -2, -14, P.BX + 3, 4.3, -9); }); bay.add(...this.segs); void col;
  }
  protected pose(id: number, f: number) {
    const t = f / S.FPS, set = S.SHOTS[id - 1].set, put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rz = 0, rx = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); };
    for (const g of [this.crate, ...this.sacks, this.heap, ...this.ships, this.ferry, this.desk, this.candle, this.table, this.dinner, this.basket, this.door, ...this.cars, this.stars.mesh, this.plinth, this.gun, this.keg]) g.visible = false;
    const sea = set === "docks" || set === "bay"; this.sea.mesh.visible = sea; if (sea) { tintSea(this.W.U, "day"); this.W.U.wFlow.value.set(0.3 * t, 0.12 * t); const wy = (x: number, z: number) => 0.09 * (0.62 * Math.sin(0.34 * x + 0.2 * z + 1.2 * t) + 0.4 * Math.sin(-0.22 * x + 0.45 * z + 1.5 * t + 1)); this.sea.set((x, z) => wy(x, z) - 1.7 - (z > -3.6 && set === "docks" ? 1.2 : 0), -20); }
    const pile = (n: number, x0: number, z0: number, w: number, u = 1) => { let k = 0; for (let r = 0; r < 4 && k < n; r++) for (let i = 0; i < w - r && k < n; i++, k++) { const s = this.sacks[k]; if (k < n * u) put(s, x0 + (i - (w - r - 1) / 2) * 0.88, r * 0.52, z0 - 0.02 * r, 0.12 * Math.sin(k * 3), 1.02); } };
    switch (id) {
      case 1: case 2: put(this.crate, 0, 0, 0); break;
      case 3: pile(3, 1.75, -1.2, 2); put(this.ships[0], -5.5, -1.7, -16, -0.5, 1); break;
      case 4: { let k = 0; for (let r = 0; r < 2; r++) for (let i = 0; i < 5 - r; i++) put(this.sacks[k++], (i - (4 - r) / 2) * 0.88, r * 0.5, -0.35 + 0.02 * r, 0.1 * Math.sin(k), 1.02); for (let i = 0; i < 16; i++) put(this.sacks[k++], (i % 8 - 3.5) * 0.92, Math.floor(i / 8) * 0.52, -1.7, 0.1 * Math.sin(i * 2), 1.02); break; }
      case 5: { const X = [[-2.6, -11], [3.6, -19], [-6.5, -28], [6.5, -38], [-2, -52]]; X.forEach(([x, z], i) => { const u = ramp(f, S.FLEET - 6 + i * 6, S.FLEET + 34 + i * 6); put(this.ships[i], x + (i % 2 ? 1 : -1) * 16 * (1 - u), -1.7 + 0.08 * Math.sin(t * 2 + i), z, i % 2 ? PI - 0.4 : 0.4, 1, 0.02 * Math.sin(t * 2 + i)); }); pile(3, -3.0, 2.2, 2); break; }
      case 6: { const u = ramp(f, S.POUR - 2, S.POUR + 26); put(this.heap, 0, 0, 0.7, 0, 1); this.heap.scale.set(0.5 + 0.55 * u, 0.12 + 0.72 * u, 0.6 + 0.35 * u); put(this.ships[0], 4.4, -1.7, -13, 2.6, 1); pile(3, -2.0, -1.8, 2); break; }
      case 7: put(this.desk, 0, 0, 0.35); put(this.candle, -0.72, 0.9, 0.35, 0, 1.1); break;
      case 11: case 12: put(this.desk, id === 11 ? 0 : -0.95, 0, 0.15); put(this.candle, id === 11 ? -0.72 : -1.65, 0.9, 0.15, 0, 1.1); break;
      case 13: put(this.basket, 0, 0, 2.3, 0, 1.0 + 0.1 * Math.max(0, Math.sin((f - S.BIN - 8) * 0.8)) * Math.exp(-Math.max(0, f - S.BIN - 8) / 5)); this.stars.set(f, -1.3, 7.6, -7.6, 1.5, 0.4); break;
      case 14: this.stars.set(f, 3.05, 6.1, -4.4, 1.05); put(this.gun, -2.4, 0, -2.6, 0.3); break;
      case 15: this.stars.set(f, 3.05, 6.1, -4.4, 1.05); put(this.keg, 0, 0, 0.35); break;
      case 18: { put(this.table, -0.35, 0, 0.35); const u = ramp(f, S.PLATE - 8, S.PLATE); if (u > 0) put(this.dinner, mix(0.8, -0.4, u), 0.88 + 0.45 * (1 - u) + thud(f, S.PLATE, 0.06, 4), 0.4, 0, 1); break; }
      case 19: this.poles.position.x = -20 - (((f - 1133) * 0.42) % 5); break;
      case 20: put(this.ferry, -0.6, -1.7 + 1.7 - 0.0 + 0.06 * Math.sin(t * 2.4), -8.0, -0.12, 1, 0.012 * Math.sin(t * 2)); this.ferry.position.y = 0.06 * Math.sin(t * 2.4); break;
      case 23: { const u = ramp(f, S.FREE, S.FREE + 14); put(this.door, -1.58, 0, 0, -1.25 * u + 0.05 * Math.exp(-Math.max(0, f - S.FREE - 14) / 6) * Math.sin(f), 1); break; }
      case 28: put(this.plinth, 0, 0, 1.2); break;
    }
    if (set === "bay") { const b = id === 29, all = id === 30; this.segs.forEach((g, i) => { const u = all ? 1 : b ? pop(f, S.BUILD + i * 2.6, 3) : 0; g.visible = u > 0.02; g.position.y = b ? -7 * (1 - Math.min(1, u)) : 0; }); if (b || all) this.cars.forEach((c, i) => { const v = ((f - (S.BUILD + 55)) / 30) * (0.055) + i * 0.13 - 0.12; if (all || (f > S.BUILD + 55 && v > 0)) { const u = ((v % 0.8) + 0.8) % 0.8; put(c, P.BX + (i % 2 ? 0.75 : -0.75), 5, i % 2 ? P.deckZ(u) : P.deckZ(0.8 - u), i % 2 ? PI / 2 : -PI / 2, 0.72); } }); }
    void FRONT;
  }
}
