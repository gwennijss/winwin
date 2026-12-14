import gsap from "gsap";
import { extent, type Pose } from "@/components/winwin-logo/geometry";
import { BURST, FLOW, POP } from "@/components/winwin-logo/motion";
import { BEAT } from "@/components/winwin-logo/timeline";
import { FORMATS, WORD } from "./word";

/**
 * The loop of the new wordmark, on the logic of the logo in the brand
 * presentation (`src/components/winwin-logo/timeline.ts`): the words are
 * solid objects that take their place from the block, everything keeps to a
 * count of a quarter second, the one spin is the accent at the start, and the
 * block is soft: its width and height never change in step.
 *
 * What is new is the rest: the words stand against each other with nothing
 * between them. The small square pops out of the space where the diamond
 * used to rest, and folds back into it at the end.
 */

const pose = (p: { w: number; h: number; space: number }): Pose => ({ w: p.w, h: p.h, rot: 0, gap: (p.space - p.w) / 2 });

/** The shapes, in the units of the new wordmark. */
export const NEW_STATES = {
  rest: { w: 0, h: 0, rot: 0, gap: 0 },
  start: pose(FORMATS.start),
  square: pose(FORMATS.square),
  portrait: pose(FORMATS.portrait),
  landscape: pose(FORMATS.landscape),
  post: pose(FORMATS.post),
} satisfies Record<string, Pose>;

type Name = keyof typeof NEW_STATES;

type Step = {
  to: Name;
  duration: number;
  hold: number;
  arriveAs?: Partial<Pose>;
  widthLag?: number;
  heightLag?: number;
  ease?: gsap.EaseFunction;
  turnEase?: gsap.EaseString | gsap.EaseFunction;
  fling?: number;
};

/** How much larger the new wordmark is than the old one, for distances. */
const K = WORD.h / 106.84;

const SPIN_STEPS: Step[] = [
  // Out of nothing: the small square pops out of the space between the words.
  { to: "start", duration: 2 * BEAT, hold: BEAT, ease: POP },
  // The one spin, as before: a flick, a little over a turn, slowing all the
  // way down while it opens into the square; the growing waits until the spin
  // has slowed, and the spin throws the words outward.
  {
    to: "square",
    duration: 4 * BEAT,
    hold: 0,
    arriveAs: { rot: 450 },
    widthLag: 0.4,
    heightLag: 0.4,
    ease: FLOW,
    turnEase: "power2.out",
    fling: 13 * K,
  },
  // Stretched upward: the height leads, the sides follow.
  { to: "portrait", duration: 2 * BEAT, hold: BEAT, ease: FLOW, widthLag: 0.07 },
  // Accent: pressed flat, it squirts out sideways into the widest shape.
  { to: "landscape", duration: 3 * BEAT, hold: BEAT, widthLag: 0.09 },
  // Squeezed in from the sides, it bulges back up.
  { to: "post", duration: 2 * BEAT, hold: BEAT, ease: FLOW, heightLag: 0.07 },
  // Back to the small square without ceremony, where the diamond used to fold back.
  { to: "start", duration: 2 * BEAT, hold: BEAT, ease: FLOW },
  // And into the space again: the logo at rest, for a few counts.
  { to: "rest", duration: 2 * BEAT, hold: 6 * BEAT, ease: FLOW },
];

/**
 * The same loop without the spin: the small square simply grows into the
 * square, softly (the height a moment after the width), and the landscape is
 * the only accent left.
 */
const STILL_STEPS: Step[] = SPIN_STEPS.map((step) =>
  step.to === "square" ? { to: "square", duration: 3 * BEAT, hold: BEAT, ease: FLOW, heightLag: 0.07 } : step,
);

/**
 * Builds the looping animation of the new wordmark. `p` is animated in place
 * and `render` called whenever it changes. Only the block is animated; the
 * words take their place from it (`reach` and `gap`), so the two can never
 * drift apart.
 */
export function buildNewLogoTimeline(p: Pose, render: () => void, { spin = true }: { spin?: boolean } = {}): gsap.core.Timeline {
  Object.assign(p, NEW_STATES.rest, { reach: 0 });
  const timeline = gsap.timeline({ repeat: -1, onUpdate: render, defaults: { immediateRender: false } });
  let from: Pose = { ...NEW_STATES.rest };
  // The logo rests a moment before the loop begins.
  let at = 2 * BEAT;

  for (const step of spin ? SPIN_STEPS : STILL_STEPS) {
    const state: Pose = NEW_STATES[step.to];
    const to: Pose = { ...state, ...step.arriveAs };
    const widthLag = step.widthLag ?? 0;
    const heightLag = step.heightLag ?? 0;
    const end = at + step.duration;
    const ease = step.ease ?? BURST;

    timeline.fromTo(p, { w: from.w }, { w: to.w, duration: step.duration - widthLag, ease }, at + widthLag);
    timeline.fromTo(p, { h: from.h }, { h: to.h, duration: step.duration - heightLag, ease }, at + heightLag);
    // The words go straight from one resting place to the next, whatever the
    // block does on the way, timed with the width.
    const wordsFrom = { gap: from.gap, reach: extent(from) };
    const wordsTo = { gap: state.gap, reach: extent(state) };
    if (step.fling) {
      const out = step.duration * 0.6;
      timeline.fromTo(p, wordsFrom, { gap: wordsTo.gap + step.fling, reach: wordsTo.reach, duration: out - 0.12, ease: FLOW }, at + 0.12);
      timeline.fromTo(p, { gap: wordsTo.gap + step.fling }, { gap: wordsTo.gap, duration: step.duration - out, ease: FLOW }, at + out);
    } else {
      timeline.fromTo(p, wordsFrom, { ...wordsTo, duration: step.duration - widthLag, ease }, at + widthLag);
    }
    if (from.rot !== to.rot) {
      timeline.fromTo(p, { rot: from.rot }, { rot: to.rot, duration: step.duration, ease: step.turnEase ?? ease }, at);
    }
    if (step.arriveAs) timeline.set(p, { ...state }, end);

    at = end + step.hold;
    from = { ...state };
  }
  timeline.to({}, { duration: 0 }, at);
  return timeline;
}
