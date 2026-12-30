import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { LakeShort, LAKE_FRAMES } from "./videos/lake/Lake";
import { JackShort, JACK_FRAMES } from "./videos/jack";
import { NilsShort, NILS_FRAMES } from "./videos/nils";
import { BeaversShort, BEAVERS_FRAMES } from "./videos/beavers";
import { WhaleShort, WHALE_FRAMES } from "./videos/whale";
import { ShrekShort, SHREK_FRAMES } from "./videos/shrek";
import { KiddoShort, KIDDO_FRAMES } from "./videos/kiddo";
import { NessieShort, NESSIE_FRAMES } from "./videos/nessie";
import { BernersShort, BERNERS_FRAMES } from "./videos/berners";
import { MailShort, MAIL_FRAMES } from "./videos/mail";
import { TamworthShort, TAMWORTH_FRAMES } from "./videos/tamworth";
import { SwedenShort, SWEDEN_FRAMES } from "./videos/sweden";
import { DucksShort, DUCKS_FRAMES } from "./videos/ducks";
import { EmuShort, EMU_FRAMES } from "./videos/emu";
import { BearShort, BEAR_FRAMES } from "./videos/bear";
import { IslandShort, ISLAND_FRAMES } from "./videos/island";
import { PigShort, PIG_FRAMES } from "./videos/pig";
import { MeatShort, MEAT_FRAMES } from "./videos/meat";
import { TownShort, TOWN_FRAMES } from "./videos/town";
import { EmperorShort, EMPEROR_FRAMES } from "./videos/emperor";
import { SpaghettiShort, SPAGHETTI_FRAMES } from "./videos/spaghetti";
import { BobbieShort, BOBBIE_FRAMES } from "./videos/bobbie";
import { RecklessShort, RECKLESS_FRAMES } from "./videos/reckless";
import { PhonesShort, PHONES_FRAMES } from "./videos/phones";
import { InkyShort, INKY_FRAMES } from "./videos/inky";
import { RatsShort, RATS_FRAMES } from "./videos/rats";
import { SpycatShort, SPYCAT_FRAMES } from "./videos/spycat";
import { MayorShort, MAYOR_FRAMES } from "./videos/mayor";
import { TurkShort, TURK_FRAMES } from "./videos/turk";
import { MarathonShort, MARATHON_FRAMES } from "./videos/marathon";

export const Root: React.FC = () => (
  <>
    <Composition id="BobbieShort" component={BobbieShort} durationInFrames={BOBBIE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RecklessShort" component={RecklessShort} durationInFrames={RECKLESS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PhonesShort" component={PhonesShort} durationInFrames={PHONES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkyShort" component={InkyShort} durationInFrames={INKY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RatsShort" component={RatsShort} durationInFrames={RATS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SpycatShort" component={SpycatShort} durationInFrames={SPYCAT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MayorShort" component={MayorShort} durationInFrames={MAYOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TurkShort" component={TurkShort} durationInFrames={TURK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TownShort" component={TownShort} durationInFrames={TOWN_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EmperorShort" component={EmperorShort} durationInFrames={EMPEROR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SpaghettiShort" component={SpaghettiShort} durationInFrames={SPAGHETTI_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="IslandShort" component={IslandShort} durationInFrames={ISLAND_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MeatShort" component={MeatShort} durationInFrames={MEAT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PigShort" component={PigShort} durationInFrames={PIG_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EmuShort" component={EmuShort} durationInFrames={EMU_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BearShort" component={BearShort} durationInFrames={BEAR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DucksShort" component={DucksShort} durationInFrames={DUCKS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SwedenShort" component={SwedenShort} durationInFrames={SWEDEN_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MarathonShort" component={MarathonShort} durationInFrames={MARATHON_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LakeShort" component={LakeShort} durationInFrames={LAKE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="JackShort" component={JackShort} durationInFrames={JACK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NilsShort" component={NilsShort} durationInFrames={NILS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BeaversShort" component={BeaversShort} durationInFrames={BEAVERS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WhaleShort" component={WhaleShort} durationInFrames={WHALE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ShrekShort" component={ShrekShort} durationInFrames={SHREK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="KiddoShort" component={KiddoShort} durationInFrames={KIDDO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NessieShort" component={NessieShort} durationInFrames={NESSIE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BernersShort" component={BernersShort} durationInFrames={BERNERS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MailShort" component={MailShort} durationInFrames={MAIL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TamworthShort" component={TamworthShort} durationInFrames={TAMWORTH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
