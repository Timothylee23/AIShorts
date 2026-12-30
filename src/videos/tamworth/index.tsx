// "The Pigs Who Escaped": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const TAMWORTH_FRAMES = TOTAL;
export const TamworthShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
