// "The Prank That Broke London": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const BERNERS_FRAMES = TOTAL;
export const BernersShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
