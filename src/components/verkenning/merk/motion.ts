"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

/** Off fast, a little past the end, and back: the brand's snap. */
export const SNAP = CustomEase.create("merk-snap", "M0,0 C0.14,0 0.16,1.16 0.42,1.12 0.6,1.09 0.72,1 1,1");
/** The same snap without going past the end, for whatever follows a leader. */
export const FOLLOW = CustomEase.create("merk-follow", "M0,0 C0.14,0 0.16,1 0.42,1 0.6,1 0.72,1 1,1");
/** Slow in, slow out, for large surfaces that must not look rushed. */
export const GLIDE = CustomEase.create("merk-glide", "0.7, 0, 0.2, 1");

/**
 * Runs a looping timeline while its element is on screen. `build` gets the
 * element and returns the timeline; for people who ask for less motion it is
 * shown at its end state, still.
 */
export function useLoop(root: RefObject<HTMLElement | null>, build: (el: HTMLElement) => gsap.core.Timeline) {
  const make = useRef(build);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const timeline = make.current(el);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        timeline.progress(0.5).pause();
        return;
      }
      timeline.pause();
      const watcher = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) timeline.resume();
        else timeline.pause();
      });
      watcher.observe(el);
      return () => watcher.disconnect();
    }, el);
    return () => ctx.revert();
  }, [root]);
}
