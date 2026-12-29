// "The Octopus Who Broke Out": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const INKY_FRAMES = TOTAL;
export const InkyShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
