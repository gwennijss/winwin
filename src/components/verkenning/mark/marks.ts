/**
 * The candidates for what stands between the two words.
 *
 * Every mark is drawn in a box that is 100 high, with straight sides only,
 * like the letters: no curves except where the thing itself is round (the
 * record dot). Most are built from the block and the diamond of the logo.
 * The box is scaled so that 100 becomes `size` times the height of a capital.
 */

/** Small motions some marks loop through; see `mark.module.css`. */
export type Anim = "blink" | "step" | "pulse" | "slide" | "wave" | "scrub" | "fill";

export type Part = {
  d: string;
  /** For a shape with a hole cut out of it. */
  rule?: "evenodd";
  opacity?: number;
  anim?: Anim;
  /** Seconds the loop is shifted by, for parts that move one after another. */
  delay?: number;
};

export type MarkDef = {
  id: string;
  name: string;
  parts: Part[];
  /** Width of the drawing box; its height is always 100. */
  w?: number;
  /** How high the box of 100 is, as a share of a capital's height. */
  size?: number;
  /** Space from the left word to the mark, in the logo's own units. */
  gapL?: number;
  /** Space from the mark to the right word. */
  gapR?: number;
  /** Top: the box starts at the top of the capitals. Otherwise it is centred on them. */
  align?: "top" | "center";
  /** Sits after the second word instead of between the two. */
  end?: boolean;
};

/* Drawing helpers. Screen coordinates, y pointing down. */

/** A rectangle, drawn clockwise. */
export const rect = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

/** A rectangle drawn the other way round, so that it cuts a hole in a shape around it. */
const hole = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}V${y + h}H${x + w}V${y}Z`;

/** A rectangular outline `t` thick. */
export const frame = (x: number, y: number, w: number, h: number, t: number) =>
  rect(x, y, w, h) + hole(x + t, y + t, w - 2 * t, h - 2 * t);

/** A closed shape through the given corners. */
export const poly = (...points: [number, number][]) =>
  "M" + points.map(([x, y]) => `${x} ${y}`).join("L") + "Z";

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const diamond = poly([50, 0], [100, 50], [50, 100], [0, 50]);
const plusShape = (a: number, b: number) =>
  poly([a, 0], [b, 0], [b, a], [100, a], [100, b], [b, b], [b, 100], [a, 100], [a, b], [0, b], [0, a], [a, a]);

/** Four corner brackets, as on a camera's viewfinder. */
const corners = (t: number, arm: number) =>
  poly([0, 0], [arm, 0], [arm, t], [t, t], [t, arm], [0, arm]) +
  poly([100 - arm, 0], [100, 0], [100, arm], [100 - t, arm], [100 - t, t], [100 - arm, t]) +
  poly([0, 100 - arm], [t, 100 - arm], [t, 100 - t], [arm, 100 - t], [arm, 100], [0, 100]) +
  poly([100 - t, 100 - arm], [100, 100 - arm], [100, 100], [100 - arm, 100], [100 - arm, 100 - t], [100 - t, 100 - t]);

const check = (dx: number) =>
  poly([dx, 54], [dx + 15, 39], [dx + 30, 54], [dx + 60, 24], [dx + 75, 39], [dx + 30, 84]);

/** The figure 1, `dx` from the left, 40 wide. */
const one = (dx: number) =>
  poly([dx + 4, 14], [dx + 24, 0], [dx + 40, 0], [dx + 40, 100], [dx + 22, 100], [dx + 22, 26], [dx + 4, 34]);

/* The quiet options: little or nothing between the words. */

/** The space between the words when nothing stands between them. */
export const SPACE = 44;

export const LESS: MarkDef[] = [
  { id: "niets", name: "Niets", parts: [] },
  { id: "stip", name: "Vierkante stip", parts: [{ d: rect(0, 0, 100, 100) }], size: 0.22, gapL: 24, gapR: 24 },
  { id: "rond", name: "Ronde stip", parts: [{ d: circle(50, 50, 50) }], size: 0.24, gapL: 24, gapR: 24 },
  { id: "ruitje", name: "Klein ruitje", parts: [{ d: diamond }], size: 0.3, gapL: 22, gapR: 22 },
  { id: "basis", name: "Punt op de basislijn", parts: [{ d: rect(0, 78, 22, 22) }], w: 22, size: 1, align: "top", gapL: 20, gapR: 20 },
  { id: "streep", name: "Dunne streep", parts: [{ d: rect(0, 0, 8, 100) }], w: 8, size: 1, align: "top", gapL: 28, gapR: 28 },
  { id: "blok", name: "Smal blok", parts: [{ d: rect(0, 0, 28, 100) }], w: 28, size: 1, align: "top", gapL: 26, gapR: 26 },
  { id: "streepje", name: "Streepje", parts: [{ d: rect(0, 43, 40, 14) }], w: 40, size: 1, align: "top", gapL: 16, gapR: 16 },
  { id: "komma", name: "Komma", parts: [{ d: poly([0, 78], [22, 78], [22, 100], [10, 122], [0, 122]) }], w: 22, size: 1, align: "top", gapL: 6, gapR: 40 },
  { id: "slash", name: "Schuine streep", parts: [{ d: poly([24, 0], [40, 0], [16, 100], [0, 100]) }], w: 40, size: 1, align: "top", gapL: 14, gapR: 14 },
  { id: "plus", name: "Plus", parts: [{ d: plusShape(35, 65) }], size: 0.4, gapL: 22, gapR: 22 },
  { id: "punt", name: "Punt aan het eind", parts: [{ d: rect(0, 78, 22, 22) }], w: 22, size: 1, align: "top", end: true, gapL: 8 },
];

/* The loud options: a mark with character, from the world of posts. */

export const MORE: MarkDef[] = [
  { id: "hart", name: "Hart", parts: [{ d: poly([50, 98], [0, 48], [0, 24], [22, 2], [50, 30], [78, 2], [100, 24], [100, 48]) }] },
  { id: "play", name: "Play", parts: [{ d: poly([14, 0], [96, 50], [14, 100]) }], w: 100 },
  { id: "oog", name: "Weergaven", parts: [{ d: poly([2, 50], [50, 16], [98, 50], [50, 84]) + rect(38, 38, 24, 24), rule: "evenodd" }] },
  { id: "cursor", name: "Cursor", parts: [{ d: poly([16, 0], [80, 60], [52, 60], [68, 93], [52, 100], [36, 66], [16, 84]) }], w: 90 },
  {
    id: "melding",
    name: "Melding",
    parts: [{ d: poly([0, 24], [48, 24], [48, 52], [76, 52], [76, 100], [0, 100]) }, { d: rect(58, 0, 42, 42) }],
  },
  { id: "rec", name: "Opnemen", parts: [{ d: circle(50, 50, 32), anim: "blink" }] },
  {
    id: "reactie",
    name: "Reactie",
    parts: [{ d: poly([6, 10], [94, 10], [94, 72], [54, 72], [32, 94], [32, 72], [6, 72]) + poly([50, 24], [67, 41], [50, 58], [33, 41]), rule: "evenodd" }],
  },
  { id: "volgen", name: "Volgen", parts: [{ d: rect(0, 0, 100, 100) + poly([42, 20], [58, 20], [58, 42], [80, 42], [80, 58], [58, 58], [58, 80], [42, 80], [42, 58], [20, 58], [20, 42], [42, 42]), rule: "evenodd" }] },
  { id: "delen", name: "Delen", parts: [{ d: poly([6, 36], [52, 36], [52, 12], [96, 50], [52, 88], [52, 64], [6, 64]) }] },
  { id: "bewaren", name: "Bewaren", parts: [{ d: poly([20, 6], [80, 6], [80, 94], [50, 64], [20, 94]) }] },
  {
    id: "scrub",
    name: "Tijdlijn",
    w: 180,
    parts: [
      { d: rect(0, 42, 180, 16), opacity: 0.35 },
      { d: rect(0, 42, 96, 16), anim: "fill" },
      { d: rect(88, 14, 20, 72), anim: "scrub" },
    ],
  },
  { id: "laden", name: "Laden", parts: [{ d: rect(0, 0, 100, 16) + rect(84, 0, 16, 100) + rect(0, 84, 100, 16), anim: "step" }], size: 0.7 },
  { id: "geverifieerd", name: "Geverifieerd", parts: [{ d: diamond + poly([26, 50], [38, 38], [46, 46], [66, 26], [78, 38], [46, 70]), rule: "evenodd" }] },
  { id: "groei", name: "Groei", parts: [{ d: rect(0, 60, 24, 40) + rect(38, 30, 24, 70) + rect(76, 0, 24, 100) }] },
  { id: "omhoog", name: "Omhoog", parts: [{ d: poly([50, 0], [96, 46], [66, 46], [66, 100], [34, 100], [34, 46], [4, 46]) }] },
  { id: "zoeker", name: "Zoeker", parts: [{ d: corners(12, 34) }] },
  { id: "rec-kader", name: "Opname-kader", parts: [{ d: corners(12, 30) }, { d: rect(38, 38, 24, 24), anim: "blink" }] },
  {
    id: "swipe",
    name: "Swipe",
    w: 96,
    parts: [
      { d: poly([0, 0], [22, 0], [56, 50], [22, 100], [0, 100], [34, 50]), anim: "slide" },
      { d: poly([40, 0], [62, 0], [96, 50], [62, 100], [40, 100], [74, 50]), anim: "slide", delay: 0.12 },
    ],
    size: 0.7,
  },
  { id: "staand", name: "9:16", w: 56.25, parts: [{ d: frame(0, 0, 56.25, 100, 12) }], size: 1, align: "top" },
  { id: "post", name: "4:5", w: 80, parts: [{ d: frame(0, 0, 80, 100, 12) }], size: 1, align: "top" },
  { id: "vierkant", name: "1:1", parts: [{ d: frame(0, 0, 100, 100, 12) }], size: 1, align: "top" },
  { id: "pauze", name: "Pauze", parts: [{ d: rect(10, 0, 30, 100) + rect(60, 0, 30, 100) }] },
  {
    id: "geluid",
    name: "Geluid aan",
    parts: [{ d: poly([0, 32], [22, 32], [52, 6], [52, 94], [22, 68], [0, 68]) + rect(64, 32, 10, 36) + rect(84, 16, 10, 68) }],
  },
  {
    id: "hashtag",
    name: "Hashtag",
    w: 96,
    parts: [
      {
        d:
          poly([32, 0], [48, 0], [38, 100], [22, 100]) +
          poly([64, 0], [80, 0], [70, 100], [54, 100]) +
          rect(8, 26, 86, 16) +
          rect(2, 60, 86, 16),
      },
    ],
  },
  {
    id: "at",
    name: "Apenstaart",
    parts: [
      {
        d:
          poly([0, 0], [100, 0], [100, 72], [58, 72], [58, 58], [86, 58], [86, 14], [14, 14], [14, 86], [100, 86], [100, 100], [0, 100]) +
          frame(28, 28, 44, 44, 14),
      },
    ],
  },
  { id: "ster", name: "Ster", parts: [{ d: poly([50, 0], [64, 36], [100, 50], [64, 64], [50, 100], [36, 64], [0, 50], [36, 36]) }] },
  { id: "bliksem", name: "Bliksem", parts: [{ d: poly([60, 0], [14, 58], [44, 58], [32, 100], [86, 36], [56, 36], [70, 0]) }] },
  {
    id: "teller",
    name: "1,2M",
    w: 224,
    size: 0.62,
    parts: [
      {
        d:
          one(0) +
          rect(50, 82, 18, 18) +
          poly([78, 0], [138, 0], [138, 46], [100, 82], [138, 82], [138, 100], [78, 100], [78, 80], [120, 40], [120, 18], [78, 18]) +
          poly([148, 0], [170, 0], [186, 50], [202, 0], [224, 0], [224, 100], [206, 100], [206, 40], [192, 82], [180, 82], [166, 40], [166, 100], [148, 100]),
      },
    ],
  },
  {
    id: "tik",
    name: "Tik",
    parts: [{ d: rect(34, 34, 32, 32) }, { d: frame(8, 8, 84, 84, 7), anim: "pulse" }],
  },
  { id: "typcursor", name: "Typcursor", w: 14, size: 1, align: "top", parts: [{ d: rect(0, 0, 14, 100), anim: "blink" }] },
  {
    id: "plus-een",
    name: "+1",
    w: 106,
    size: 0.8,
    parts: [{ d: rect(0, 42, 56, 16) + rect(20, 22, 16, 56) + one(66) }],
  },
  { id: "gelezen", name: "Gelezen", w: 108, size: 0.86, parts: [{ d: check(0) + check(34) }] },
  {
    id: "bel",
    name: "Bel",
    parts: [{ d: poly([40, 0], [60, 0], [60, 10], [82, 22], [82, 70], [96, 84], [4, 84], [18, 70], [18, 22], [40, 10]) + rect(40, 90, 20, 10) }],
  },
  { id: "live", name: "Live", w: 150, size: 0.6, parts: [{ d: rect(0, 0, 150, 100) + rect(22, 34, 32, 32), rule: "evenodd" }] },
  { id: "profiel", name: "Profiel", parts: [{ d: rect(32, 0, 36, 36) + poly([8, 100], [16, 48], [84, 48], [92, 100]) }] },
  { id: "story", name: "Story", parts: [{ d: frame(0, 0, 100, 100, 10) + rect(24, 24, 52, 52) }] },
  { id: "locatie", name: "Locatie", parts: [{ d: poly([12, 0], [88, 0], [88, 58], [50, 100], [12, 58]) + rect(36, 18, 28, 28), rule: "evenodd" }] },
  {
    id: "muziek",
    name: "Muziek",
    parts: [{ d: rect(34, 0, 62, 16) + rect(34, 0, 14, 80) + rect(82, 0, 14, 70) + rect(8, 64, 40, 36) + rect(56, 54, 40, 36) }],
  },
  {
    id: "camera",
    name: "Camera",
    parts: [{ d: poly([0, 22], [30, 22], [38, 8], [62, 8], [70, 22], [100, 22], [100, 92], [0, 92]) + rect(30, 36, 40, 40) + rect(42, 48, 16, 16), rule: "evenodd" }],
  },
  {
    id: "repost",
    name: "Repost",
    parts: [
      {
        d:
          rect(8, 14, 64, 16) + rect(8, 14, 16, 40) + poly([68, 0], [96, 22], [68, 44]) +
          rect(28, 70, 64, 16) + rect(76, 46, 16, 40) + poly([32, 56], [4, 78], [32, 100]),
      },
    ],
  },
  { id: "timer", name: "Timer", parts: [{ d: frame(0, 0, 100, 100, 14) + rect(43, 20, 14, 36) + rect(43, 42, 34, 14) }] },
  { id: "zoeken", name: "Zoeken", parts: [{ d: frame(0, 0, 70, 70, 14) + poly([56, 46], [100, 88], [88, 100], [46, 56]) }] },
  {
    id: "filters",
    name: "Filters",
    parts: [{ d: rect(0, 16, 100, 8) + rect(0, 46, 100, 8) + rect(0, 76, 100, 8) + rect(58, 4, 18, 32) + rect(14, 34, 18, 32) + rect(70, 64, 18, 32) }],
  },
  { id: "carrousel", name: "Carrousel", w: 112, parts: [{ d: rect(0, 36, 28, 28) + rect(42, 42, 16, 16) + rect(70, 42, 16, 16) + rect(96, 42, 16, 16) }] },
  { id: "stapel", name: "Stapel", parts: [{ d: rect(30, 0, 70, 12) + rect(88, 0, 12, 70) + rect(0, 30, 70, 70) }] },
  { id: "boost", name: "Boost", parts: [{ d: rect(0, 0, 100, 100) + poly([50, 18], [82, 50], [60, 50], [60, 82], [40, 82], [40, 50], [18, 50]), rule: "evenodd" }] },
  {
    id: "golf",
    name: "Geluidsgolf",
    w: 130,
    parts: [30, 64, 100, 48, 82, 40, 22].map((h, i) => ({
      d: rect(i * 20, 50 - h / 2, 10, h),
      anim: "wave" as const,
      delay: i * 0.11,
    })),
  },
  { id: "is", name: "Is", parts: [{ d: rect(0, 22, 100, 22) + rect(0, 56, 100, 22) }], size: 0.72 },
  {
    id: "samen",
    name: "Samen",
    parts: [{ d: poly([0, 16], [16, 0], [100, 84], [84, 100]) + poly([84, 0], [100, 16], [16, 100], [0, 84]) }],
    size: 0.72,
  },
  {
    id: "heen-en-weer",
    name: "Heen en weer",
    parts: [{ d: poly([0, 50], [32, 18], [32, 38], [68, 38], [68, 18], [100, 50], [68, 82], [68, 62], [32, 62], [32, 82]) }],
    size: 0.92,
  },
];
