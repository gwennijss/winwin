"use client";

import type { ReactNode } from "react";
import { WORD, type Pose } from "@/components/winwin-logo/geometry";
import { WindowScene } from "../kleur/WindowScene";
import { NONE } from "../kleur/poses";
import type { WorldSettings } from "../kleur/GrainWorld";
import { SHARP_LETTERS } from "./sharp";

/**
 * The grain after the first round: thin, winding worms instead of loose specks, at a size where they still read as worms,
 * and the two inks further apart, so it reads as print and not as smoke.
 * The flow is kept calm for the same reason.
 */
const PRINT: WorldSettings = { grain: 4.5, maze: 1, spread: 0.32, flow: 0.24, speed: 0.035 };
/** The same, a step coarser and harder, for the printed version. */
const PRESS: WorldSettings = { grain: 6, maze: 1, spread: 0.38, flow: 0.22, speed: 0.03 };
/** The grain of the first round, for comparison. */
const FIRST: WorldSettings = { grain: 2.2, flow: 0.4 };

/** A block that covers a whole frame of this size from the lockup's middle, while the words stay a word space apart. */
const cover = (w: number, h: number, scale: number): Pose => ({
  w: (2 * w) / scale,
  h: (2 * h) / scale,
  rot: 0,
  gap: NONE.gap,
  reach: 0,
});

function Variant({ n, title, note, children, wide = true }: { n: string; title: string; note: string; children: ReactNode; wide?: boolean }) {
  return (
    <figure className={`flex flex-col gap-4 ${wide ? "lg:col-span-2" : ""}`}>
      {children}
      <figcaption className="flex flex-col gap-1">
        <span className="font-mono text-[11px] tracking-wide text-white/45">{n}</span>
        <span className="text-lg font-medium">{title}</span>
        <span className="max-w-[64ch] text-sm text-white/55">{note}</span>
      </figcaption>
    </figure>
  );
}

function Still({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {children}
      <span className="font-mono text-[11px] tracking-wide text-white/45">{label}</span>
    </div>
  );
}

const STRETCH = { w: 1600, h: 900 };
const STRETCH_SCALE = 1.35;

export function CombinatieGallery() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
      <Variant
        n="01"
        title="De deur"
        note="De eigen letters zonder ronding, en niets ertussen: dat is het logo. Pas als er werk te zien is, groeit het blok uit de spatie, wordt het een formaat en gaat het open op de violette wereld. Daarna sluit het, en staat er weer gewoon WIN WIN."
      >
        <WindowScene stage={{ w: 1600, h: 900 }} scale={1.3} windows="block" motion="appear" letters={SHARP_LETTERS} world={PRINT} />
      </Variant>

      <Variant
        n="02"
        title="Rekken"
        note="Hetzelfde begin, maar het blok komt erbij als zevende letter. Dan rekken ze allemaal in de hoogte, zoals TOO MUCH. De letters blijven wit; alleen het blok is violet."
      >
        <WindowScene
          stage={STRETCH}
          scale={STRETCH_SCALE}
          at={{ x: STRETCH.w / 2, y: STRETCH.h - 70 - (WORD.height / 2) * STRETCH_SCALE }}
          windows="block"
          motion="appear-stretch"
          letters={SHARP_LETTERS}
          world={{ ...PRINT, band: [0.1, 0.95] }}
        />
      </Variant>

      <Variant
        n="03"
        title="Gedrukt"
        note="De deur, maar alles alsof het van de pers komt: het grain een stap grover en harder, en stof over het hele beeld, ook over het zwart. Het merk voelt dan als een poster, niet als een scherm."
      >
        <WindowScene stage={{ w: 1600, h: 900 }} scale={1.3} windows="block" motion="appear" letters={SHARP_LETTERS} world={PRESS} dust />
      </Variant>

      <Variant
        n="04"
        title="Het systeem"
        note="Zwart en wit, en violet alleen achter de deur. Statisch staat er niets tussen de woorden. Waar geen beweging is, zoals een avatar, is het teken een stuk van de wereld zonder letters."
      >
        <div className="grid grid-cols-2 items-end gap-6 md:grid-cols-[2.2fr_1fr_1fr_0.75fr]">
          <Still label="Logo, statisch">
            <WindowScene stage={{ w: 1000, h: 700 }} scale={1.25} windows="block" motion="still" pose={NONE} letters={SHARP_LETTERS} world={PRINT} />
          </Still>
          <Still label="Avatar">
            <WindowScene stage={{ w: 600, h: 600 }} windows="block" motion="still" pose={cover(600, 600, 1)} words={false} world={PRINT} className="rounded-full" />
          </Still>
          <Still label="Post, 4:5">
            <WindowScene stage={{ w: 800, h: 1000 }} at={{ x: 400, y: 900 }} scale={0.9} windows="block" motion="still" pose={cover(800, 1000, 0.9)} letters={SHARP_LETTERS} world={PRINT} dust />
          </Still>
          <Still label="Story, 9:16">
            <WindowScene stage={{ w: 900, h: 1600 }} at={{ x: 450, y: 150 }} scale={1.05} windows="block" motion="still" pose={cover(900, 1600, 1.05)} letters={SHARP_LETTERS} world={PRINT} />
          </Still>
        </div>
      </Variant>

      <Variant n="05a" wide={false} title="Grain, eerste ronde" note="Losse spikkels, zacht verschil tussen de inkten. Leest eerder als nevel.">
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={cover(800, 600, 1)} words={false} world={{ ...FIRST, band: [0.1, 0.9] }} />
      </Variant>
      <Variant n="05b" wide={false} title="Grain, nu" note="Dunne, doorlopende wormen en twee inkten verder uit elkaar, zoals de referentie. Leest als druk.">
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={cover(800, 600, 1)} words={false} world={{ ...PRINT, band: [0.1, 0.9] }} />
      </Variant>
    </div>
  );
}
