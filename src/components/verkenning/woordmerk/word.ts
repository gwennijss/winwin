/**
 * The new Win Win wordmark (Figma, BLEACH-PROJ, page WINWIN): one WIN, drawn
 * tall and narrow with square corners. In the logo two of them stand right
 * against each other; the block only appears between them when it moves.
 * Units are those of the Figma drawing, where a word is 297.97 tall.
 */

export const WORD = { w: 641.65, h: 297.97 } as const;

/** W, I and N of one word. */
export const WORD_PATHS = [
  "M350.02 297.94L241.35 297.92L198.11 122.96C195.82 123.56 194.86 124.45 194.63 125.97L194.67 297.95H168.6L74.25 297.97H73.56L35.87 145.49L0 0.37L59.82 0.1L81.23 0.01L97.72 71.79L124.57 188.66C126.63 188.4 127.61 188.35 127.7 188.27C127.8 188.19 127.9 185.72 127.94 184.94L127.85 0L168.6 0.13L232.27 0.33L275.68 188.68C278.2 188.2 279.13 187.15 278.98 185.44L279.11 0.34L350 0.37L350.02 297.94Z",
  "M429.6 43.09V297.95L358.92 297.97L358.91 0.05L429.48 0L429.6 43.09Z",
  "M438.49 0H532.85L567.16 188.71H570.77V0H641.65V297.97H547.3L512.98 122.8H508.92V297.97H438.49V0Z",
];

export type BlockPose = {
  /** Block width and height. */
  w: number;
  h: number;
  /** Space between the two words. */
  space: number;
};

/** The logo at rest: the words touching, nothing between them. */
export const REST: BlockPose = { w: 0, h: 0, space: 0 };

/**
 * The block sits a little right of the middle between the words, as in the
 * Figma drawing: it balances the upright N against the slanting W.
 */
export const BLOCK_SHIFT = 16.5;

/**
 * The block's shapes. The first is the small square from the Figma drawing,
 * a quarter of the letter height; the formats after it keep the proportions
 * of the earlier logo, against the new letter height.
 */
const K = WORD.h / 106.84;
export const FORMATS = {
  start: { w: 69.5, h: 69.5, space: 119 },
  square: { w: 106 * K, h: 106 * K, space: (106 + 2 * 26.66) * K },
  portrait: { w: 127.2 * K, h: 237.6 * K, space: (127.2 + 2 * 36.66) * K },
  landscape: { w: 258 * K, h: 106 * K, space: (258 + 2 * 31.16) * K },
  post: { w: 127.2 * K, h: 159 * K, space: (127.2 + 2 * 36.66) * K },
} satisfies Record<string, BlockPose>;
