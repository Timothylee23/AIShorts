// "The Day a Whole Country Switched Sides": 69.5 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const SWEDEN_FRAMES = TOTAL;
export const SwedenShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
