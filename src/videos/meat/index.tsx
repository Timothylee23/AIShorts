// "The Day It Rained Meat": 66 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const MEAT_FRAMES = TOTAL;
export const MeatShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
