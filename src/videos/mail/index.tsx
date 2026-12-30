// "The Kids Who Went by Mail": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const MAIL_FRAMES = TOTAL;
export const MailShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });
