import type { ComponentType } from "react";
import type { DeckDef } from "@/deck/types";
import { useStill } from "@/deck/motion";
import { photos } from "./kit";
import { chapters, outline } from "./outline";
import { Cover, Idea, Typeform, Work, Formats, Palette, Portal, Close } from "./slides/identity";
import { Intro, Recap } from "./slides/intro";
import { Specimen, LetterBlock, Screen, Posters } from "./slides/editorial";
import { Stories, Posts, Feed } from "./slides/social";
import { Campaign } from "./slides/campaign";
import { Labels, OnImage, Templates } from "./slides/content";
import { Network, Book } from "./slides/applications";

const scenes: Record<string, ComponentType> = {
  intro: Intro, idea: Idea, recap: Recap,
  typeform: Typeform, cover: Cover, palette: Palette, type: Specimen,
  formats: Formats, light: Portal,
  work: Work, labels: Labels, onImage: OnImage, templates: Templates,
  campaign: Campaign, stories: Stories, posts: Posts, feed: Feed, network: Network,
  letterblock: LetterBlock, posters: Posters, screen: Screen, book: Book, close: Close,
};

function frame(id: string) {
  const Scene = scenes[id];
  if (!Scene) throw new Error(`Missing V2 scene: ${id}`);
  return function Page() {
    const still = useStill();
    return <div className="v2" data-scene={id} data-still={still}><Scene /></div>;
  };
}

export const winwinBrandDeckV2: DeckDef = {
  client: "Win Win Agency",
  title: "Visuele identiteit",
  date: "December 2026",
  version: "2.0",
  basePath: "/presentatie/v2",
  chapters,
  motionControls: true,
  preload: Object.values(photos),
  introBackground: "#0B0A0D",
  slides: outline.map(({ id, ...page }) => ({ ...page, Component: frame(id) })),
};
