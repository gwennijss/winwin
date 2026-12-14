"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import type { DeckDef } from "./types";

/** A page that was on screen for less than this was passed, not looked at. */
const LOOKED_AT = 1;
/** A tab left open says nothing about attention: a page counts for ten minutes at most. */
const LONGEST = 600;

/**
 * Reports each page that was looked at, with how long, when it is left: for
 * the next page, another tab or the end of the visit. The page is named by
 * its number and title, because the numbers shift when pages are added.
 */
export function useSlideMeasure(deck: DeckDef, index: number, on: boolean) {
  useEffect(() => {
    if (!on) return;
    const slide = deck.slides[index];
    const since = performance.now();
    let sent = false;
    const send = () => {
      if (sent) return;
      sent = true;
      const seconds = Math.round((performance.now() - since) / 1000);
      if (seconds >= LOOKED_AT) track("Pagina bekeken", { pagina: `${slide.slug} ${slide.title}`, seconden: Math.min(seconds, LONGEST) });
    };
    const hidden = () => {
      if (document.visibilityState === "hidden") send();
    };
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("pagehide", send);
    return () => {
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("pagehide", send);
      send();
    };
  }, [deck, index, on]);
}
