"use client";

import { useId, useRef, type ReactNode, type RefObject } from "react";
import { GROUND } from "../kleur/WindowScene";
import { BLOCK_SHIFT, FORMATS, REST, WORD, WORD_PATHS, type BlockPose } from "./word";

const INK = "#F3F6FF";

/** A frame of a fixed shape, black, with an optional light canvas under the drawing. */
function Frame({
  stage,
  root,
  canvas,
  children,
  className,
}: {
  stage: { w: number; h: number };
  root: RefObject<HTMLDivElement | null>;
  canvas?: RefObject<HTMLCanvasElement | null>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div ref={root} className={`relative overflow-hidden ${className ?? ""}`} style={{ aspectRatio: `${stage.w} / ${stage.h}`, background: GROUND }}>
      {canvas && <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />}
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${stage.w} ${stage.h}`} role="img" aria-label="Win Win">
        {children}
      </svg>
    </div>
  );
}

/** One WIN, to be placed with `<use>`. */
function WordDef({ id }: { id: string }) {
  return (
    <defs>
      <g id={id} fill={INK}>
        {WORD_PATHS.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
    </defs>
  );
}

/** Where the two words and the block go for a pose, with the lockup's middle at (cx, cy). */
function layout(pose: BlockPose, cx: number, cy: number, s: number) {
  // The block's shift to the right grows in with the block.
  const shift = BLOCK_SHIFT * Math.min(1, pose.space / FORMATS.start.space) * s;
  return {
    left: `translate(${cx - (pose.space / 2) * s - WORD.w * s} ${cy - (WORD.h / 2) * s}) scale(${s})`,
    right: `translate(${cx + (pose.space / 2) * s} ${cy - (WORD.h / 2) * s}) scale(${s})`,
    block: { cx: cx + shift, cy, w: pose.w * s, h: pose.h * s },
  };
}

/** The logo at rest: the two words against each other, nothing between them. */
export function StillLogo() {
  const root = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const stage = { w: 1600, h: 560 };
  const at = layout(REST, stage.w / 2, stage.h / 2, 0.95);
  return (
    <Frame stage={stage} root={root}>
      <WordDef id={id} />
      <use href={`#${id}`} transform={at.left} />
      <use href={`#${id}`} transform={at.right} />
    </Frame>
  );
}
