// "The Bear Who Joined the Army": 63 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, LEAD, TOTAL } from "./story";
import { World } from "./world";
export const BEAR_FRAMES = TOTAL + LEAD;
export const BearShort = makeShort({ shots: SHOTS, kicks: KICKS, lead: LEAD, makeWorld: () => new World() });
