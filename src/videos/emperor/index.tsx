// "The Emperor of San Francisco": 70 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const EMPEROR_FRAMES = TOTAL;
export const EmperorShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
