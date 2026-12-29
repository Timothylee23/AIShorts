// Sets and moving models of the spaghetti short.
import * as THREE from "three";
import { Batch, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { grassTex } from "../bear/props";
import { basket } from "../emperor/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { ramp, mix, pop } = S;

export class World extends BaseWorld {
  private trees = P.TREES.map(() => P.tree()); private basket = basket(); private ladder = P.ladder(); private camera = P.camera(); private snowman = P.snowman(); private news = P.newsDesk(); private sofa = P.sofa(); private telly = P.telly(); private tellyB = P.telly(true); private desks = Array.from({ length: 6 }, () => P.pupilDesk()); private pots = [P.pot(), P.pot()]; private saps = [P.sapling(), P.sapling()]; private table = P.ktable(); private tin = P.tin(); private plate = P.plate(); private bench = P.ktable();
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["garden", "branch", "studio", "lounge", "class", "lab", "kitchen", "street", "exchange", "office"]);
    const put = (g: THREE.Group, fn: (b: Batch) => void, ground: "grass" | "floor" | null) => { if (ground === "grass") g.add(mesh(flat(-900, 900, -900, 900, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) })))); if (ground === "floor") g.add(mesh(flat(-16, 16, -9, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) })))); const b = new Batch(); fn(b); b.build(g); }, s = this.sets;
    put(s.garden, P.garden, "grass"); put(s.branch, P.branch, "grass"); put(s.studio, P.studio, "floor"); put(s.lounge, P.lounge, "floor"); put(s.class, P.classroom, "floor"); put(s.lab, P.lab, "floor"); put(s.kitchen, P.kitchen, "floor"); put(s.street, P.street, null); put(s.exchange, P.exchange, "floor"); put(s.office, P.office, "floor");
    this.root.add(...this.moving());
  }
  private moving() { return [...this.trees, this.basket, this.ladder, this.camera, this.snowman, this.news, this.sofa, this.telly, this.tellyB, ...this.desks, ...this.pots, ...this.saps, this.table, this.tin, this.plate, this.bench]; }
  protected pose(id: number, f: number) {
    const set = S.SHOTS[id - 1].set, put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rz = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(0, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); };
    for (const g of this.moving()) g.visible = false;
    if (set === "garden") P.TREES.forEach(([x, z], i) => { if (i || ![7, 14, 18, 21].includes(id)) put(this.trees[i], x, 0, z, 0, 1); });
    if (set === "class") this.desks.forEach((g, i) => put(g, ((i % 3) - 1) * 1.35, 0, 0.85 - Math.floor(i / 3) * 1.35));
    if (set === "kitchen") put(this.table, 0, 0, 0.1);
    switch (id) {
      case 1: case 2: put(this.basket, id === 1 ? 0.1 : 0, 0, 1.9, 0, 1.1); break;
      case 3: case 11: put(this.news, 0, 0, 0); break;
      case 5: put(this.basket, 1.75, 0, 1.0, 0, 1.0); break;
      case 6: put(this.basket, 0, 0, 1.3, 0, 1.15); break;
      case 7: { const u = ramp(f, 366, 395); put(this.snowman, 0.85, -0.02, 0.6, 0, 1.05, -0.12 * u); this.snowman.scale.y = 1.05 * (1 - 0.3 * u); break; }
      case 9: case 17: break;
      case 10: put(this.bench, 0, 0, 0.1); [-0.72, 0.72].forEach((x, i) => { put(this.pots[i], x, 0.96, 0.1); put(this.saps[i], x, 1.42, 0.1, 0, 0.9, (i ? 1 : -1) * 0.05 * Math.sin(f * 0.2)); }); break;
      case 12: put(this.sofa, 0, 0, -0.5); put(this.tellyB, 0, -0.35, 2.6, 0, 0.72); break;
      case 13: put(this.telly, 0, 0, 0.5); break;
      case 14: put(this.camera, -0.35, 0, 0.55, 0.25, 1); break;
      case 22: put(this.ladder, -0.75, 0, 0.35); break;
      case 24: { put(this.plate, 0.05, 0.96, 0.3); const u = ramp(f, S.PLOP - 26, S.PLOP - 8); put(this.tin, 0.05, mix(0.98, 1.95, u), 0.3, 0, 1, 2.9 * u); if (u <= 0) this.tin.position.x = 0.05; break; }
      case 26: put(this.pots[0], 0.95, 0, 0.4, 0, 1.2); break;
      case 28: put(this.tin, 0.36, 0.96, 0.2); break;
      case 29: put(this.tin, 0.55, 0.96, 0.2, 0, 0.9); break;
      case 32: put(this.tin, 0.4, 0.96, 0.15); break;
      case 33: put(this.tin, 0.4, 0.96, 0.15); if (f >= S.SPROUT - 2) put(this.saps[0], 0.4, 1.58, 0.15, 0, 0.95 * pop(f, S.SPROUT, 4)); break;
    }
  }
}
