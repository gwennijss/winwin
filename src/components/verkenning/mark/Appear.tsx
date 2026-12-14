"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CAP } from "@/brand-deck/making";
import { BLOCK_RADIUS, STATES } from "@/components/winwin-logo/geometry";
import { BURST, FLOW, UNFOLD } from "@/components/winwin-logo/motion";
import { SPACE } from "./marks";
import { VIEW_BOX, VIEW_W, Word, wordWidth } from "./Pair";

gsap.registerPlugin(useGSAP);

/**
 * The logo at rest has nothing between the words. The block only exists in
 * motion: it grows out of the space between them, stretches up, presses out
 * sideways and folds away again, and the words make room for it.
 */
export function Appear({ sharp, className }: { sharp: boolean; className?: string }) {
  const left = useRef<SVGGElement>(null);
  const right = useRef<SVGGElement>(null);
  const block = useRef<SVGRectElement>(null);
  const ww = wordWidth(sharp);

  useGSAP(
    () => {
      // With no block, half the space between the words stands on each side of nothing.
      const pose = { w: 0, h: 0, gap: SPACE / 2 };
      const render = () => {
        const reach = pose.w / 2 + pose.gap;
        left.current?.setAttribute("transform", `translate(${VIEW_W / 2 - reach - ww} 0)`);
        right.current?.setAttribute("transform", `translate(${VIEW_W / 2 + reach} 0)`);
        const el = block.current;
        if (!el) return;
        el.setAttribute("x", String(VIEW_W / 2 - pose.w / 2));
        el.setAttribute("y", String(CAP / 2 - pose.h / 2));
        el.setAttribute("width", String(Math.max(0, pose.w)));
        el.setAttribute("height", String(Math.max(0, pose.h)));
      };

      const { square, portrait, landscape } = STATES;
      const tl = gsap.timeline({ repeat: -1, onUpdate: render, defaults: { immediateRender: false } });
      // Rest: just the two words.
      // Out of nothing into the square: a large surface, so it takes its time.
      tl.fromTo(pose, { h: 0 }, { h: square.h, duration: 1.0, ease: UNFOLD }, 1.4);
      tl.fromTo(pose, { w: 0, gap: SPACE / 2 }, { w: square.w, gap: square.gap, duration: 0.92, ease: UNFOLD }, 1.48);
      // Stretched upward, the height leading.
      tl.fromTo(pose, { h: square.h }, { h: portrait.h, duration: 0.6, ease: FLOW }, 3.0);
      tl.fromTo(pose, { w: square.w, gap: square.gap }, { w: portrait.w, gap: portrait.gap, duration: 0.53, ease: FLOW }, 3.07);
      // Accent: pressed flat, it squirts out sideways.
      tl.fromTo(pose, { h: portrait.h }, { h: landscape.h, duration: 0.75, ease: BURST }, 4.1);
      tl.fromTo(pose, { w: portrait.w, gap: portrait.gap }, { w: landscape.w, gap: landscape.gap, duration: 0.66, ease: BURST }, 4.19);
      // And folds away into the space it came from.
      tl.fromTo(pose, { w: landscape.w, gap: landscape.gap }, { w: 0, gap: SPACE / 2, duration: 0.8, ease: FLOW }, 5.5);
      tl.fromTo(pose, { h: landscape.h }, { h: 0, duration: 0.7, ease: FLOW }, 5.6);
      tl.set({}, {}, 7.4);
      render();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        tl.pause().time(0);
        render();
      });
      return () => mm.revert();
    },
    { dependencies: [sharp], revertOnUpdate: true },
  );

  return (
    <svg className={className} viewBox={VIEW_BOX} overflow="visible" role="img" aria-label="Win Win">
      <g ref={left}>
        <Word sharp={sharp} side="left" x={0} />
      </g>
      <g ref={right}>
        <Word sharp={sharp} side="right" x={0} />
      </g>
      <rect ref={block} width={0} height={0} rx={sharp ? 0 : BLOCK_RADIUS} fill="currentColor" />
    </svg>
  );
}
