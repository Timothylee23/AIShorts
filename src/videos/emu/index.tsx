// "The War Australia Lost to Birds": 70 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const EMU_FRAMES = TOTAL;
export const EmuShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
