// "The Beavers Who Jumped Out of a Plane": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const BEAVERS_FRAMES = TOTAL;
export const BeaversShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
