// "The Warship That Dressed Up as an Island": 64 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const ISLAND_FRAMES = TOTAL;
export const IslandShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
