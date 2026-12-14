import { WORD, type Pose } from "@/components/winwin-logo/geometry";

/**
 * No block at all: the two words a plain word space apart, as WIN WIN rests
 * when nothing stands between them. The space is 0.3 of the letter height.
 */
export const NONE: Pose = { w: 0, h: 0, rot: 0, gap: (0.3 * WORD.height) / 2 };
