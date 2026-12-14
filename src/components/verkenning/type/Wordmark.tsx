"use client";

import type { ReactNode } from "react";
import WinLeft from "@/assets/logo/win-left.svg";
import WinRight from "@/assets/logo/win-right.svg";
import { CAP, SHARP, SHARP_WIDTH, type Point } from "@/brand-deck/making";

/**
 * One way of drawing WIN WIN, as an SVG with a viewBox tight around the ink.
 * Every wordmark is drawn the same way, so they can be compared on equal
 * terms: the same tight tracking, and the same space between the words,
 * measured in cap heights.
 */
export type Spec = {
  /** Tight box around the ink: x, y, width, height. */
  box: [number, number, number, number];
  /** Height of a capital, in the units of the box. */
  cap: number;
  art: ReactNode;
};

/** Tracking of every typeset wordmark, in em: tight, like a logo. */
export const TRACKING = -0.02;

/** Space between the two words, in cap heights. */
export const WORD_GAP = 0.3;

/**
 * Letters never come closer than this, in cap heights. Tight tracking would
 * make some condensed faces run their letters into each other.
 */
const MIN_LETTER_GAP = 0.05;

/** Size the typefaces are measured and drawn at, in SVG units. */
const SIZE = 100;

/**
 * Measures W, I and N in an installed typeface and lays out WIN WIN around
 * their ink: the face's own spacing, tightened, with a minimum gap between
 * letters. Call once the face has loaded.
 */
export function typeset(family: string): Spec {
  // Safari only measures with a loaded face on a canvas that is in the page;
  // a detached one silently falls back to its default font.
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  document.body.append(canvas);
  const ctx = canvas.getContext("2d")!;
  ctx.font = `${SIZE}px "${family}"`;
  const measured = ["W", "I", "N"].map((char) => ({ char, m: ctx.measureText(char) }));
  canvas.remove();
  const letters = measured.map(({ char, m }) => {
    return {
      char,
      advance: m.width,
      // Ink edges, from the letter's origin.
      left: -m.actualBoundingBoxLeft,
      right: m.actualBoundingBoxRight,
      asc: m.actualBoundingBoxAscent,
      desc: m.actualBoundingBoxDescent,
    };
  });
  const asc = Math.max(...letters.map((l) => l.asc));
  const desc = Math.max(0, ...letters.map((l) => l.desc));
  const minGap = MIN_LETTER_GAP * asc;

  // Where each letter's origin goes, with the ink of W starting at 0.
  const xs: number[] = [-letters[0].left];
  for (let i = 1; i < letters.length; i++) {
    const prev = letters[i - 1];
    const next = letters[i];
    let x = xs[i - 1] + prev.advance + TRACKING * SIZE;
    const gap = x + next.left - (xs[i - 1] + prev.right);
    if (gap < minGap) x += minGap - gap;
    xs.push(x);
  }
  const last = letters.length - 1;
  const ink = xs[last] + letters[last].right;
  const wordGap = WORD_GAP * asc;
  const style = { fontFamily: `"${family}"`, fontSize: SIZE };
  const word = (shift: number) =>
    letters.map((l, i) => (
      <text key={`${shift}-${l.char}`} x={shift + xs[i]} y={0} style={style}>
        {l.char}
      </text>
    ));

  return {
    box: [0, -asc, ink * 2 + wordGap, asc + desc],
    cap: asc,
    art: (
      <g fill="currentColor">
        {word(0)}
        {word(ink + wordGap)}
      </g>
    ),
  };
}

const points = (p: Point[]) => p.map(([x, y]) => `${x},${y}`).join(" ");

/** The logo's own letters before their corners were rounded. */
export function sharpSpec(): Spec {
  const gap = WORD_GAP * CAP;
  const word = (
    <>
      <polygon points={points(SHARP.W)} />
      <polygon points={points(SHARP.I)} />
      <polygon points={points(SHARP.N)} />
    </>
  );
  return {
    box: [0, 0, SHARP_WIDTH * 2 + gap, CAP],
    cap: CAP,
    art: (
      <g fill="currentColor">
        {word}
        <g transform={`translate(${SHARP_WIDTH + gap} 0)`}>{word}</g>
      </g>
    ),
  };
}

/** The logo as it is now, with its rounded corners, minus the block. */
export function currentSpec(): Spec {
  const width = 317.46;
  const gap = WORD_GAP * CAP;
  return {
    box: [0, 0, width * 2 + gap, CAP],
    cap: CAP,
    art: (
      <g className="winwin-logo">
        <WinLeft x={0} y={0} />
        <WinRight x={width + gap} y={0} />
      </g>
    ),
  };
}

/** Width over cap height: how wide the wordmark is for its size. */
export const aspect = (spec: Spec) => spec.box[2] / spec.cap;

type Props = {
  spec: Spec;
  /** Cap height in pixels. */
  capPx: number;
  className?: string;
};

/** Draws a wordmark so that its capitals are `capPx` tall. */
export function Wordmark({ spec, capPx, className }: Props) {
  const scale = capPx / spec.cap;
  const [x, y, w, h] = spec.box;
  return (
    <svg
      className={className}
      viewBox={`${x} ${y} ${w} ${h}`}
      width={w * scale}
      height={h * scale}
      overflow="visible"
      role="img"
      aria-label="WIN WIN"
    >
      {spec.art}
    </svg>
  );
}
