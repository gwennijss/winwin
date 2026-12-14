/**
 * The Win Win brand as used on the brand exploration cards: colours, type and
 * the curves things move on. Kept in one place, so a change of typeface or
 * shade is one line.
 */

export const C = {
  /** The near-black ground. */
  ink: "#0B0A0D",
  /** A deeper black, for frames around the work. */
  night: "#050407",
  /** Off-white, for letters on dark and paper panels. */
  paper: "#F3F6FF",
  white: "#FFFFFF",
  /** A cool, quiet grey-lilac for light card grounds. */
  mist: "#ECEAF4",
  /** A pale lilac, the light counterpart of the violet, for grounds and grids. */
  haze: "#E3DEFA",
  /** The brand violet. */
  violet: "#593CFF",
  /** Deep violet, for solid dark panels. */
  deep: "#1D0F66",
  /** Light violet, for text on violet and small accents. */
  lilac: "#C9C0FF",
  /** Muted text on light grounds. */
  mute: "#6B6878",
} as const;

/** The light in the block: shades of violet, from the middle, with grain. */
export const VIOLET_LIGHT = ["#593CFF", "#9A86FF", "#3A1FD9", "#7B5CFF", "#4A2AF0"];

/** Running text and titles: one neutral grotesk next to the heavy wordmark. */
export const SANS = "var(--font-hanken), system-ui, sans-serif";
/** Small labels, captions, data. */
export const MONO = "var(--font-geist-mono), ui-monospace, monospace";
