"use client";

import { useRef, type CSSProperties } from "react";
import { wordDistance, type Pose } from "@/components/winwin-logo/geometry";
import { BLOCK_SHIFT, FORMATS, REST, WORD, WORD_PATHS } from "../woordmerk/word";
import { NEW_STATES, buildNewLogoTimeline } from "../woordmerk/timeline";
import { useLoop } from "./motion";
import { Surface } from "./Surface";

/** Where W, I and N start and end in one word. */
const LETTERS = [
  { d: WORD_PATHS[0], x0: 0, x1: 350.02 },
  { d: WORD_PATHS[1], x0: 358.91, x1: 429.6 },
  { d: WORD_PATHS[2], x0: 438.49, x1: 641.65 },
];

/**
 * The wordmark standing still: WINWIN, the words against each other. With
 * `block`, the small square of the start state stands between them, as a
 * solid violet; it takes the light only when it moves.
 */
export function Wordmark({
  color = "currentColor",
  block = false,
  className,
  style,
}: {
  color?: string;
  block?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const pose = block ? FORMATS.start : REST;
  const width = WORD.w * 2 + pose.space;
  return (
    <svg className={className} style={style} viewBox={`0 0 ${width} ${WORD.h}`} role="img" aria-label="Win Win">
      <g fill={color}>
        {LETTERS.map((l) => (
          <path key={`l${l.x0}`} d={l.d} />
        ))}
        <g transform={`translate(${WORD.w + pose.space} 0)`}>
          {LETTERS.map((l) => (
            <path key={`r${l.x0}`} d={l.d} />
          ))}
        </g>
      </g>
      {block && (
        <rect
          x={WORD.w + pose.space / 2 + BLOCK_SHIFT - pose.w / 2}
          y={WORD.h / 2 - pose.h / 2}
          width={pose.w}
          height={pose.h}
          fill="#593CFF"
        />
      )}
    </svg>
  );
}

/** The block alone, as the sender's mark: a small violet square. */
export function Mark({ size = 12, color = "#593CFF" }: { size?: number; color?: string }) {
  return <span aria-hidden style={{ display: "inline-block", width: size, height: size, background: color, flex: "none" }} />;
}

export type Sequence = "full";

/**
 * The logo moving, on the logic of the logo in the brand presentation: the
 * words are solid and take their place from the block, everything keeps to a
 * count of a quarter second, the one spin is the accent, and the block is
 * soft. At rest nothing stands between the words; the small square pops out
 * of the space, goes through the formats filled with violet light, and folds
 * back in. See `woordmerk/timeline.ts`.
 *
 * It fills the width it is given; its height follows from the formats.
 */
export function LogoMotion({
  color = "#F3F6FF",
  spin = true,
  className,
  style,
}: {
  sequence?: Sequence;
  /** With the one spin at the start, as in the brand presentation, or without. */
  spin?: boolean;
  color?: string;
  /** No longer used: the loop keeps its own counts. */
  hold?: number;
  rest?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const root = useRef<HTMLDivElement>(null);
  const left = useRef<SVGGElement>(null);
  const right = useRef<SVGGElement>(null);
  const block = useRef<HTMLDivElement>(null);
  // Room for the widest format with the words thrown out past it, and the tallest.
  const maxSpace = NEW_STATES.landscape.w + 2 * NEW_STATES.landscape.gap;
  const maxH = NEW_STATES.portrait.h;
  const view = { w: WORD.w * 2 + maxSpace + 2 * 60, h: maxH };
  const cx = view.w / 2;
  const cy = view.h / 2;
  const y = cy - WORD.h / 2;

  useLoop(root, () => {
    const pose: Pose = { ...NEW_STATES.rest };
    const draw = () => {
      const reach = wordDistance(pose) / 2;
      left.current?.setAttribute("transform", `translate(${cx - reach - WORD.w} ${y})`);
      right.current?.setAttribute("transform", `translate(${cx + reach} ${y})`);
      // The block sits a little right of the middle, as in the drawing, growing in with it.
      const shift = BLOCK_SHIFT * Math.min(1, pose.w / NEW_STATES.start.w);
      const el = block.current;
      if (el) {
        el.style.left = `${((cx + shift - pose.w / 2) / view.w) * 100}%`;
        el.style.top = `${((cy - pose.h / 2) / view.h) * 100}%`;
        el.style.width = `${(Math.max(0, pose.w) / view.w) * 100}%`;
        el.style.height = `${(Math.max(0, pose.h) / view.h) * 100}%`;
        el.style.transform = `rotate(${pose.rot}deg)`;
        el.style.visibility = pose.w > 0.5 && pose.h > 0.5 ? "visible" : "hidden";
      }
    };
    draw();
    return buildNewLogoTimeline(pose, draw, { spin });
  });

  return (
    // Positioned by the caller when it passes a class, otherwise relative.
    <div ref={root} className={className ?? "relative"} style={{ aspectRatio: `${view.w} / ${view.h}`, ...style }}>
      <div ref={block} className="absolute overflow-hidden" style={{ visibility: "hidden", transformOrigin: "50% 50%" }}>
        <Surface className="h-full w-full" />
      </div>
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${view.w} ${view.h}`} role="img" aria-label="Win Win">
        <g fill={color}>
          <g ref={left} transform={`translate(${cx - WORD.w} ${y})`}>
            {LETTERS.map((l) => (
              <path key={l.x0} d={l.d} />
            ))}
          </g>
          <g ref={right} transform={`translate(${cx} ${y})`}>
            {LETTERS.map((l) => (
              <path key={l.x0} d={l.d} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
