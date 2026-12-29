// "The Fake Town on a Factory Roof": 69 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const TOWN_FRAMES = TOTAL;
export const TownShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
