// "The Great Rubber Duck Escape": 71 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./world";
export const DUCKS_FRAMES = TOTAL;
export const DucksShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
