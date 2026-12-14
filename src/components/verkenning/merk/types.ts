import type { ComponentType } from "react";

/** One card of the brand exploration: artwork drawn at a design size, and how it is called. */
export type CardDef = {
  id: string;
  /** The name under the card. */
  title: string;
  /** What it stands in for, for the caption in the large view. */
  note?: string;
  /** Design size of the artwork, in pixels. */
  w: number;
  h: number;
  /** The ground of the card's preview around the artwork. */
  bg: string;
  Art: ComponentType;
};
