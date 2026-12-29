// "The Cat Who Was Mayor": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const MAYOR_FRAMES = TOTAL;
export const MayorShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
