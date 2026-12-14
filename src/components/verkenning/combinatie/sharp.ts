import { SHARP, SHARP_WIDTH, type Point } from "@/brand-deck/making";
import { WORD } from "@/components/winwin-logo/geometry";
import type { Letter } from "../kleur/letters";

/** The sharp word is a hair wider than the rounded one; fit it to the same width. */
const FIT = WORD.width / SHARP_WIDTH;

const letter = (name: string, points: Point[]): Letter => {
  const xs = points.map(([x]) => x * FIT);
  return {
    name,
    x0: Math.min(...xs),
    x1: Math.max(...xs),
    d: `M${points.map(([x, y]) => `${x * FIT} ${y}`).join("L")}Z`,
  };
};

/**
 * The logo's own letters before their corners were rounded (step 4 of the
 * making-of in the deck), as letters a scene can stretch or look through.
 */
export const SHARP_LETTERS: Letter[] = [
  letter("W", SHARP.W),
  letter("I", SHARP.I),
  letter("N", SHARP.N),
];
