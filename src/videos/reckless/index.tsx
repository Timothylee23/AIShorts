// "The Horse Who Became a Sergeant": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const RECKLESS_FRAMES = TOTAL;
export const RecklessShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
