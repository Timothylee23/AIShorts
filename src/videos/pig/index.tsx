// "The War Over a Pig": 73 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const PIG_FRAMES = TOTAL;
export const PigShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
