import { WORD } from "@/components/verkenning/woordmerk/word";

/**
 * The making of the wordmark as shapes that turn into each other.
 *
 * W, I and N are drawn with straight lines only, in Helvetica Neue as much as
 * in the wordmark, and with the same corners in the same order: the W has 16,
 * the N 12, the I 4. So every step from WIN in the thinnest Helvetica to the
 * wordmark is the same three outlines with their corners somewhere else, and
 * going from one to the next is moving the corners.
 *
 * Helvetica Neue is in font units (1000 to the em, capitals 714 high), measured
 * from the typeface (UltraLight, Regular, Bold) with y pointing down. The
 * wordmark is in the units of its Figma drawing (a word 297.97 high), with the
 * tiny rounding in three inner corners of the W left out; the real paths take
 * over once the shapes have arrived.
 */

export type Point = [number, number];
type Letter = { adv: number; pts: Point[] };
type Face = { W: Letter; I: Letter; N: Letter };

/** The height of a Helvetica capital, in font units. */
export const HCAP = 714;

const FACES: Record<"thin" | "regular" | "bold", Face> = {
  thin: {
    W: { adv: 870, pts: [[673, 714], [880, 0], [860, 0], [661, 689], [659, 689], [450, 0], [421, 0], [215, 689], [213, 689], [11, 0], [-9, 0], [201, 714], [228, 714], [434, 25], [436, 25], [646, 714]] },
    I: { adv: 128, pts: [[54, 0], [54, 714], [74, 714], [74, 0]] },
    N: { adv: 648, pts: [[54, 0], [54, 714], [74, 714], [74, 25], [76, 25], [564, 714], [594, 714], [594, 0], [574, 0], [574, 689], [572, 689], [84, 0]] },
  },
  regular: {
    W: { adv: 926, pts: [[723, 714], [914, 0], [819, 0], [674, 594], [672, 594], [514, 0], [411, 0], [251, 594], [249, 594], [109, 0], [12, 0], [195, 714], [294, 714], [459, 114], [461, 114], [624, 714]] },
    I: { adv: 259, pts: [[82, 0], [82, 714], [177, 714], [177, 0]] },
    N: { adv: 722, pts: [[77, 0], [77, 714], [167, 714], [167, 141], [169, 141], [542, 714], [646, 714], [646, 0], [556, 0], [556, 579], [554, 579], [178, 0]] },
  },
  bold: {
    W: { adv: 944, pts: [[749, 714], [941, 0], [787, 0], [670, 492], [668, 492], [546, 0], [399, 0], [275, 486], [273, 486], [160, 0], [3, 0], [192, 714], [351, 714], [470, 228], [472, 228], [593, 714]] },
    I: { adv: 295, pts: [[69, 0], [69, 714], [226, 714], [226, 0]] },
    N: { adv: 741, pts: [[69, 0], [69, 714], [216, 714], [216, 236], [218, 236], [515, 714], [672, 714], [672, 0], [525, 0], [525, 479], [523, 479], [225, 0]] },
  },
};

/** The wordmark's corners, in the same order. */
export const MARK: Record<"W" | "I" | "N", Point[]> = {
  W: [[350.02, 297.94], [350, 0.37], [279.11, 0.34], [278.98, 185.44], [275.68, 188.68], [232.27, 0.33], [127.85, 0], [127.94, 184.94], [124.57, 188.66], [81.23, 0.01], [0, 0.37], [73.56, 297.97], [194.67, 297.95], [194.63, 125.97], [198.11, 122.96], [241.35, 297.92]],
  I: [[358.91, 0.05], [358.92, 297.97], [429.6, 297.95], [429.6, 0]],
  N: [[438.49, 0], [438.49, 297.97], [508.92, 297.97], [508.92, 122.8], [512.98, 122.8], [547.3, 297.97], [641.65, 297.97], [641.65, 0], [570.77, 0], [570.77, 188.71], [567.16, 188.71], [532.85, 0]],
};

export const LETTERS = ["W", "I", "N"] as const;
export type Name = (typeof LETTERS)[number];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixPts = (p: Point[], q: Point[], t: number): Point[] => p.map(([x, y], i) => [mix(x, q[i][0], t), mix(y, q[i][1], t)]);

/**
 * A Helvetica letter at a weight: 0 is UltraLight, 0.5 Regular, 1 Bold.
 * Above 1 it goes on past Bold, the way Regular became Bold: a Black that the
 * system typeface does not have, and further still for an overshoot.
 */
export function helvetica(name: Name, weight: number): Letter {
  const { thin, regular, bold } = FACES;
  const [a, b, t] = weight <= 0.5 ? [thin[name], regular[name], weight / 0.5] : [regular[name], bold[name], (weight - 0.5) / 0.5];
  return { adv: mix(a.adv, b.adv, t), pts: mixPts(a.pts, b.pts, t) };
}

/** The weight that stands for Helvetica Neue Black. */
export const BLACK = 1.42;

/** One word, every letter in place: its outlines, and where it ends. */
export type WordShape = { letters: Point[][]; width: number };

/**
 * WIN in Helvetica at a weight, at a cap height (in wordmark units), centred
 * on the height of the wordmark. `tight` closes the gaps between the
 * letters to the wordmark's own (0 is the typeface's spacing, 1 the tight one).
 */
export function helveticaWord(weight: number, cap: number, tight: number): WordShape {
  const k = cap / HCAP;
  const top = (WORD.h - cap) / 2;
  // The wordmark's gap between two letters, in font units at this cap height.
  const gap = (8.89 / WORD.h) * HCAP;
  let pen = 0;
  let shift = 0;
  let right = 0;
  const letters: Point[][] = LETTERS.map((name, i) => {
    const l = helvetica(name, weight);
    const xs = l.pts.map((p) => p[0]);
    const lo = Math.min(...xs);
    if (i === 0) shift = -lo;
    else shift += tight * (gap - (pen + lo + shift - right));
    right = pen + Math.max(...xs) + shift;
    const out = l.pts.map(([x, y]): Point => [(pen + x + shift) * k, top + y * k]);
    pen += l.adv;
    return out;
  });
  return { letters, width: right * k };
}

/** The word on its way from Helvetica to the wordmark: 0 is the first, 1 the wordmark. */
export function towardMark(word: WordShape, t: number): WordShape {
  const letters = LETTERS.map((name, i) => mixPts(word.letters[i], MARK[name], t));
  return { letters, width: mix(word.width, WORD.w, t) };
}

/** An outline as a path, moved along x. */
export function outline(points: Point[], dx = 0): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${(x + dx).toFixed(2)} ${y.toFixed(2)}`).join("") + "Z";
}

export function wordPath(word: WordShape, dx = 0): string {
  return word.letters.map((l) => outline(l, dx)).join("");
}
