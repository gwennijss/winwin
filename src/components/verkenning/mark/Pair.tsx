import WinLeft from "@/assets/logo/win-left.svg";
import WinRight from "@/assets/logo/win-right.svg";
import { CAP, SHARP, SHARP_WIDTH, wordPath } from "@/brand-deck/making";
import { WORD } from "@/components/winwin-logo/geometry";
import styles from "./mark.module.css";
import { SPACE, type MarkDef } from "./marks";

/** The sharp word: the logo before its corners were rounded. */
const SHARP_PATH = wordPath(SHARP, 0);

/** How wide one word is, sharp or rounded. */
export const wordWidth = (sharp: boolean) => (sharp ? SHARP_WIDTH : WORD.width);

/** The drawing area every card shares, so that all words come out the same size. */
export const VIEW_W = 1000;
export const VIEW_H = 220;
export const VIEW_BOX = `0 ${CAP / 2 - VIEW_H / 2} ${VIEW_W} ${VIEW_H}`;

/** One "WIN", its top left corner at `x` and the top of the capitals. */
export function Word({ sharp, side, x }: { sharp: boolean; side: "left" | "right"; x: number }) {
  if (sharp) return <path d={SHARP_PATH} transform={`translate(${x} 0)`} fill="currentColor" />;
  // The rounded words come from Figma filled white; this class lets them follow the text colour.
  return (
    <g className="winwin-logo" transform={`translate(${x} 0)`}>
      {side === "left" ? <WinLeft aria-hidden /> : <WinRight aria-hidden />}
    </g>
  );
}

const DEFAULT_SIZE = 0.86;
const DEFAULT_GAP = 26.66;

/** The two words with a mark between them (or after them), centred in the drawing area. */
export function Pair({ mark, sharp, className }: { mark?: MarkDef; sharp: boolean; className?: string }) {
  const ww = wordWidth(sharp);
  const parts = mark?.parts ?? [];
  const empty = parts.length === 0;
  const size = mark?.size ?? DEFAULT_SIZE;
  const scale = (size * CAP) / 100;
  const markW = empty ? 0 : (mark?.w ?? 100) * scale;
  const markH = empty ? 0 : 100 * scale;
  const gapL = empty ? SPACE / 2 : (mark?.gapL ?? DEFAULT_GAP);
  const gapR = empty ? SPACE / 2 : (mark?.gapR ?? DEFAULT_GAP);

  // Laid out from left to right, then shifted so the whole is centred.
  let leftX: number, rightX: number, markX: number, total: number;
  if (mark?.end) {
    leftX = 0;
    rightX = ww + SPACE;
    markX = rightX + ww + gapL;
    total = markX + markW;
  } else {
    leftX = 0;
    markX = ww + gapL;
    rightX = markX + markW + gapR;
    total = rightX + ww;
  }
  const shift = (VIEW_W - total) / 2;
  const markY = mark?.align === "top" ? 0 : (CAP - markH) / 2;

  return (
    <svg className={className} viewBox={VIEW_BOX} overflow="visible" role="img" aria-label={`Win ${mark?.name ?? ""} Win`}>
      <Word sharp={sharp} side="left" x={leftX + shift} />
      <Word sharp={sharp} side="right" x={rightX + shift} />
      {!empty && (
        <g transform={`translate(${markX + shift} ${markY}) scale(${scale})`}>
          {parts.map((part, i) => (
            <path
              key={i}
              d={part.d}
              fill="currentColor"
              fillRule={part.rule}
              opacity={part.opacity}
              className={part.anim ? `${styles.part} ${styles[part.anim]}` : undefined}
              style={part.delay ? { animationDelay: `${part.delay}s` } : undefined}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
