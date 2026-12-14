"use client";

import { useSyncExternalStore } from "react";
import { Deck } from "@/deck/Deck";
import { SlideFrame } from "@/deck/SlideFrame";
import { winwinBrandDeckV2 } from "./deck";

export function BrandDeckV2({ initialSlug }: { initialSlug?: string }) {
  return <Deck deck={winwinBrandDeckV2} initialSlug={initialSlug} />;
}

const subscribeNever = () => () => {};

/** Every slide stacked in its final state, for printing and for checks. Drawn in the browser only. */
export function BrandPrintV2() {
  const inBrowser = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  if (!inBrowser) return null;
  return (
    <div>
      {winwinBrandDeckV2.slides.map((slide) => (
        <div key={slide.slug} className="print-page">
          <SlideFrame slide={slide} still />
        </div>
      ))}
    </div>
  );
}
