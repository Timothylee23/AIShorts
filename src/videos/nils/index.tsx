// "The Penguin Who Became a General": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const NILS_FRAMES = TOTAL;
export const NilsShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
