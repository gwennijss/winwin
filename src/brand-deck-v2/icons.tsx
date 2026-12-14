/**
 * The icons of the app around the work, drawn for the brand: straight lines,
 * square ends, sharp corners, one weight. They are there to make a post
 * recognisable and should not be noticed beyond that.
 */
import type { CSSProperties } from "react";

type Props = { size?: number; color?: string; style?: CSSProperties };

function Icon({ size = 24, color = "currentColor", style, d, fill }: Props & { d: string; fill?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flex: "none", ...style }} aria-hidden>
      <path d={d} fill={fill ? color : "none"} stroke={fill ? "none" : color} strokeWidth={1.7} strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/** A heart cut from straight lines: two squares' shoulders and a point. */
export const Heart = (p: Props) => <Icon {...p} d="M12 20L3.5 11.5V6.5L6.5 3.5H9.5L12 6L14.5 3.5H17.5L20.5 6.5V11.5Z" />;
/** A square speech block with its tail at the bottom left. */
export const Comment = (p: Props) => <Icon {...p} d="M3.5 4.5H20.5V17H9L4.5 20.5V17H3.5Z" />;
/** A paper plane: a sharp triangle with its fold. */
export const Send = (p: Props) => <Icon {...p} d="M3.5 4L20.5 12L3.5 20L6.5 12ZM6.5 12H12.5" />;
/** A bookmark: a strip with a notch. */
export const Save = (p: Props) => <Icon {...p} d="M6 3.5H18V20.5L12 15.5L6 20.5Z" />;
/** Two lines, the longer on top. */
export const Menu = (p: Props) => <Icon {...p} d="M4 8.5H20M9 15.5H20" />;
/** The grid tab of a profile: nine squares. */
export const GridIcon = (p: Props) => <Icon {...p} d="M3.5 3.5H20.5V20.5H3.5ZM9.17 3.5V20.5M14.83 3.5V20.5M3.5 9.17H20.5M3.5 14.83H20.5" />;
/** The reels tab: a frame with a play mark. */
export const ReelsIcon = (p: Props) => <Icon {...p} d="M3.5 3.5H20.5V20.5H3.5ZM3.5 8.5H20.5M10 11.5L15 14.5L10 17.5Z" />;
/** The tagged tab: a frame with a figure. */
export const TaggedIcon = (p: Props) => <Icon {...p} d="M3.5 3.5H20.5V20.5H3.5ZM9.5 8.5H14.5V12.5H9.5ZM7 20.5V16H17V20.5" />;
