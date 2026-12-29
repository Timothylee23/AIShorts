// "The Year Spaghetti Grew on Trees": 70 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const SPAGHETTI_FRAMES = TOTAL;
export const SpaghettiShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
