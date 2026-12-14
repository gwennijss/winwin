"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  BLOCK_OFFSET_X,
  BLOCK_RADIUS,
  HOME,
  STATES,
  VIEW,
  WORD,
  wordDistance,
  type Pose,
} from "@/components/winwin-logo/geometry";
import { buildLogoTimeline } from "@/components/winwin-logo/timeline";
import { BURST, GLIDE } from "@/components/winwin-logo/motion";
import { GrainWorld, type WorldSettings } from "./GrainWorld";
import { LETTERS, type Letter } from "./letters";
import { NONE } from "./poses";

gsap.registerPlugin(useGSAP);

/** The near-black ground around the world. */
export const GROUND = "#0B0A0D";
/**
 * Print dust: light specks in a few patches, as on a poster that went through
 * a press. Spread evenly they read as a starry sky, so they only show where a
 * second, much larger noise lets them. One still layer over world and black.
 */
const DUST_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1200'><filter id='d'><feTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' seed='7' stitchTiles='stitch' result='f'/><feColorMatrix in='f' values='0 0 0 0 0.92  0 0 0 0 0.88  0 0 0 0 0.82  22 0 0 0 -15.6' result='s'/><feTurbulence type='fractalNoise' baseFrequency='0.01' numOctaves='2' seed='3' stitchTiles='stitch' result='p'/><feColorMatrix in='p' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  10 0 0 0 -5.6' result='m'/><feComposite in='s' in2='m' operator='in'/></filter><rect width='100%' height='100%' filter='url(%23d)'/></svg>`;
const DUST = {
  backgroundImage: `url("data:image/svg+xml;utf8,${DUST_SVG}")`,
  backgroundSize: "1200px 1200px",
  mixBlendMode: "screen",
  opacity: 0.7,
} as const;

/** The words when they are not a window themselves. */
const INK = "#F3F6FF";

const CENTER_X = VIEW.width / 2;
const CENTER_Y = VIEW.height / 2;
const WORD_Y = CENTER_Y - WORD.height / 2;
/** Six letters: W I N, W I N. */
const LETTER_COUNT = LETTERS.length * 2;

export type Motion =
  /** The main logo loop: the block through all its formats. */
  | "loop"
  /** The block grows until it fills the frame, holds, and closes again. */
  | "door"
  /** One pose, standing still. */
  | "still"
  /** Every letter stretches in height on its own, like TOO MUCH. */
  | "stretch"
  /**
   * Starts as WIN WIN with nothing between; the block grows out of the word
   * space, goes through a format, opens like a door onto the whole frame,
   * closes and goes back to nothing.
   */
  | "appear"
  /**
   * Starts as WIN WIN with nothing between; the block grows out of the word
   * space as a seventh letter, then all of them stretch, and it goes again.
   */
  | "appear-stretch";

type Props = {
  /** Size of the frame, in logo units. */
  stage: { w: number; h: number };
  /** How large the lockup is in the frame. */
  scale?: number;
  /** Where the middle of the lockup is, in frame units. Default: the middle. */
  at?: { x: number; y: number };
  /** Which parts look through onto the world. */
  windows: "block" | "words" | "all";
  motion: Motion;
  /** For `still`: the pose. */
  pose?: Pose;
  world?: WorldSettings;
  /** The letters of one WIN. Default: the logo's rounded ones. */
  letters?: Letter[];
  /** Leave the words out: only the world, through the block. */
  words?: boolean;
  /** Print dust over the whole frame, world and black alike. */
  dust?: boolean;
  className?: string;
};

type Heights = number[];

/**
 * The lockup on near-black, with the block (or the words, or both) as a window
 * onto the violet world. The world stays put behind the window: only the
 * window moves. Built as a canvas with the world, under a sheet of ground that
 * has the lockup cut out of it.
 */
export function WindowScene({
  stage,
  scale = 1,
  at,
  windows,
  motion,
  pose: stillPose = STATES[HOME],
  world,
  letters: letterSet = LETTERS,
  words: showWords = true,
  dust = false,
  className,
}: Props) {
  const maskId = useId();
  const cx = at?.x ?? stage.w / 2;
  const cy = at?.y ?? stage.h / 2;
  const blockIsWindow = windows !== "words";
  const wordsAreWindows = windows !== "block";

  // Each word is drawn twice when it is not a window: cut out of nothing, and
  // in ink on top. Collect every copy so one draw moves them all.
  const words = useRef<{ left: SVGGElement[]; right: SVGGElement[] }>({ left: [], right: [] });
  const letters = useRef<SVGPathElement[][]>([]);
  const block = useRef<SVGGElement>(null);
  const rect = useRef<SVGRectElement>(null);

  const draw = (pose: Pose, heights?: Heights, bottomBlock = false) => {
    const reach = wordDistance(pose) / 2;
    const left = `translate(${CENTER_X - reach - WORD.width} ${WORD_Y})`;
    const right = `translate(${CENTER_X + reach} ${WORD_Y})`;
    for (const g of words.current.left) g?.setAttribute("transform", left);
    for (const g of words.current.right) g?.setAttribute("transform", right);
    block.current?.setAttribute(
      "transform",
      `translate(${CENTER_X + BLOCK_OFFSET_X} ${CENTER_Y}) rotate(${pose.rot})`,
    );
    const r = rect.current;
    if (r) {
      r.setAttribute("x", String(-pose.w / 2));
      // Standing on the baseline, or centred on the words.
      r.setAttribute("y", String(bottomBlock ? WORD.height / 2 - pose.h : -pose.h / 2));
      r.setAttribute("width", String(Math.max(0, pose.w)));
      r.setAttribute("height", String(Math.max(0, pose.h)));
    }
    if (heights) {
      letters.current.forEach((copies, i) => {
        const k = heights[i] ?? 1;
        // Stretched from the baseline up: the feet stay where they are.
        const m = `matrix(1 0 0 ${k} 0 ${WORD.height * (1 - k)})`;
        for (const p of copies) p?.setAttribute("transform", m);
      });
    }
  };

  useGSAP(() => {
    const pose: Pose = { ...stillPose };
    const tweens: (gsap.core.Timeline | gsap.core.Tween)[] = [];

    if (motion === "still") {
      draw(pose);
    } else if (motion === "loop") {
      const logo = buildLogoTimeline(pose, () => draw(pose));
      tweens.push(logo.timeline);
    } else if (motion === "door") {
      // Big enough to cover the frame, wherever the lockup is in it.
      const full: Pose = {
        w: (stage.w / scale) * 1.15,
        h: (stage.h / scale) * 1.15,
        rot: 0,
        gap: STATES.square.gap,
      };
      const t = gsap.timeline({ repeat: -1, onUpdate: () => draw(pose), defaults: { immediateRender: false } });
      draw(pose);
      t.to(pose, { ...STATES.square, duration: 0.9, ease: BURST }, 1.2)
        // Opening is the big move: it gets its time. Height leads, the
        // width follows, so it opens like a door rather than inflating.
        .to(pose, { h: full.h, duration: 2.2, ease: GLIDE }, 2.6)
        .to(pose, { w: full.w, duration: 2.4, ease: GLIDE }, 2.75)
        // Open: only the world moves.
        .to(pose, { w: STATES.square.w, duration: 2.0, ease: GLIDE }, 8.6)
        .to(pose, { h: STATES.square.h, duration: 2.0, ease: GLIDE }, 8.8)
        .to(pose, { ...STATES.diamond, duration: 0.9, ease: BURST }, 11.4)
        .to({}, { duration: 1.2 });
      tweens.push(t);
    } else if (motion === "appear") {
      // Big enough to cover the frame, wherever the lockup is in it.
      const full = { w: (stage.w / scale) * 1.15, h: (stage.h / scale) * 1.15 };
      Object.assign(pose, NONE);
      const t = gsap.timeline({ repeat: -1, onUpdate: () => draw(pose), defaults: { immediateRender: false } });
      draw(pose);
      // A while with nothing between the words: that is the logo.
      t.to(pose, { ...STATES.square, duration: 1.1, ease: BURST }, 2.2)
        .to(pose, { ...STATES.portrait, duration: 1.0, ease: GLIDE }, 3.9)
        // Opening is the big move: it gets its time. Height leads, the
        // width follows, so it opens like a door rather than inflating.
        .to(pose, { h: full.h, duration: 2.2, ease: GLIDE }, 5.4)
        .to(pose, { w: full.w, duration: 2.4, ease: GLIDE }, 5.6)
        // Open: only the world moves.
        .to(pose, { w: STATES.square.w, duration: 2.0, ease: GLIDE }, 11.6)
        .to(pose, { h: STATES.square.h, gap: STATES.square.gap, duration: 2.0, ease: GLIDE }, 11.8)
        .to(pose, { ...NONE, duration: 1.0, ease: GLIDE }, 14.3)
        .to({}, { duration: 1.4 });
      tweens.push(t);
    } else if (motion === "appear-stretch") {
      const heights: Heights = Array.from({ length: LETTER_COUNT }, () => 1);
      const blockPose: Pose = { ...NONE, h: WORD.height };
      const render = () => draw(blockPose, heights, true);
      const poses = [
        [2.6, 1.2, 2.1, 1, 2.8, 1.5, 1.3],
        [1.3, 2.7, 1, 2.3, 1.2, 2.5, 2.8],
        [2.1, 1.4, 2.8, 2.8, 1.3, 1, 1.7],
      ];
      const t = gsap.timeline({ repeat: -1, onUpdate: render, defaults: { immediateRender: false } });
      render();
      // The block grows out of the word space, as tall as the letters.
      t.to(blockPose, { w: STATES.square.w, gap: STATES.square.gap, duration: 1.1, ease: BURST }, 2.2);
      const all = [...heights.map((_, i) => i), LETTER_COUNT];
      [...poses, [1, 1, 1, 1, 1, 1, 1]].forEach((target, step) => {
        const start = 3.6 + step * 2.4;
        all.forEach((i) => {
          const delay = i * 0.07;
          if (i < LETTER_COUNT) t.to(heights, { [i]: target[i], duration: 1.5, ease: GLIDE }, start + delay);
          else t.to(blockPose, { h: WORD.height * target[i], duration: 1.5, ease: GLIDE }, start + delay);
        });
      });
      t.to(blockPose, { w: 0, gap: NONE.gap, duration: 1.0, ease: GLIDE }, 3.6 + 4 * 2.4 + 0.6).to({}, { duration: 1.2 });
      tweens.push(t);
    } else if (motion === "stretch") {
      // Every letter, and the block, wanders between its own height and
      // three times that, each on its own clock, as in TOO MUCH.
      const heights: Heights = Array.from({ length: LETTER_COUNT }, () => 1);
      const blockPose: Pose = { w: STATES.square.w, h: WORD.height, rot: 0, gap: STATES.square.gap };
      const render = () => draw(blockPose, heights, true);
      const tallest = 3;
      const shapes = [...heights.map((_, i) => i), LETTER_COUNT];
      // A fixed set of poses, so it reads as composed rather than random.
      const poses = [
        [1, 1, 1, 1, 1, 1, 1],
        [2.7, 1.2, 2.2, 1, 2.9, 1.6, 1.3],
        [1.3, 2.8, 1, 2.4, 1.2, 2.6, 2.9],
        [2.2, 1.5, 2.9, 2.9, 1.4, 1, 1.8],
        [1, 2.2, 1.6, 1.3, 2.6, 2.9, 1],
      ];
      const t = gsap.timeline({ repeat: -1, onUpdate: render });
      render();
      poses.slice(1).concat([poses[0]]).forEach((target, step) => {
        const start = 0.6 + step * 2.4;
        shapes.forEach((i) => {
          const k = Math.min(tallest, target[i]);
          // A small stagger from left to right keeps it from moving as one.
          const delay = i * 0.07;
          if (i < LETTER_COUNT) {
            t.to(heights, { [i]: k, duration: 1.5, ease: GLIDE }, start + delay);
          } else {
            t.to(blockPose, { h: WORD.height * k, duration: 1.5, ease: GLIDE }, start + delay);
          }
        });
      });
      tweens.push(t);
    }

    const reduced = gsap.matchMedia();
    reduced.add("(prefers-reduced-motion: reduce)", () => {
      for (const t of tweens) t.pause().time(0);
    });
    return () => {
      reduced.revert();
      for (const t of tweens) t.kill();
    };
  }, [motion, stage.w, stage.h, scale]);

  const lockupTransform = `translate(${cx} ${cy}) scale(${scale}) translate(${-CENTER_X} ${-CENTER_Y})`;

  const word = (side: "left" | "right", fill: string) => (
    <g
      ref={(el) => {
        if (el && !words.current[side].includes(el)) words.current[side].push(el);
      }}
    >
      {letterSet.map((letter, j) => {
        const index = (side === "left" ? 0 : letterSet.length) + j;
        return (
          <path
            key={letter.name}
            d={letter.d}
            fill={fill}
            ref={(el) => {
              const copies = (letters.current[index] ??= []);
              if (el && !copies.includes(el)) copies.push(el);
            }}
          />
        );
      })}
    </g>
  );

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ aspectRatio: `${stage.w} / ${stage.h}`, background: GROUND }}>
      <GrainWorld className="absolute inset-0 h-full w-full" {...world} />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${stage.w} ${stage.h}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Win Win"
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x={-stage.w} y={-stage.h} width={stage.w * 3} height={stage.h * 3}>
            <rect x={-stage.w} y={-stage.h} width={stage.w * 3} height={stage.h * 3} fill="white" />
            <g transform={lockupTransform}>
              {showWords && wordsAreWindows && (
                <>
                  {word("left", "black")}
                  {word("right", "black")}
                </>
              )}
              {blockIsWindow && (
                <g ref={block}>
                  <rect ref={rect} rx={BLOCK_RADIUS} fill="black" />
                </g>
              )}
            </g>
          </mask>
        </defs>
        <rect
          x={-stage.w}
          y={-stage.h}
          width={stage.w * 3}
          height={stage.h * 3}
          fill={GROUND}
          mask={`url(#${maskId})`}
        />
        {showWords && !wordsAreWindows && (
          <g transform={lockupTransform}>
            {word("left", INK)}
            {word("right", INK)}
          </g>
        )}
      </svg>
      {dust && <div className="pointer-events-none absolute inset-0" style={DUST} aria-hidden />}
    </div>
  );
}
