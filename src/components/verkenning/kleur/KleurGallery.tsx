"use client";

import type { ReactNode } from "react";
import { WORD } from "@/components/winwin-logo/geometry";
import { WindowScene } from "./WindowScene";

/** A still pose with a large block, for judging the grain and the flow up close. */
const OPEN = { w: 380, h: 300, rot: 0, gap: 30 };

function Variant({ n, title, note, children, wide = true }: { n: string; title: string; note: string; children: ReactNode; wide?: boolean }) {
  return (
    <figure className={`flex flex-col gap-4 ${wide ? "lg:col-span-2" : ""}`}>
      {children}
      <figcaption className="flex flex-col gap-1">
        <span className="font-mono text-[11px] tracking-wide text-white/45">{n}</span>
        <span className="text-lg font-medium">{title}</span>
        <span className="max-w-[60ch] text-sm text-white/55">{note}</span>
      </figcaption>
    </figure>
  );
}

const STRETCH = { w: 1200, h: 640 };
const STRETCH_SCALE = 1.1;

export function KleurGallery() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
      <Variant
        n="01"
        title="Het blok als raam"
        note="De hoofdlus, maar het blok is geen vlak meer: het is een raam op de violette wereld. De wereld staat stil achter het raam en stroomt langzaam; alleen het raam verandert van formaat."
      >
        <WindowScene stage={{ w: 1200, h: 520 }} windows="block" motion="loop" world={{ grain: 2, band: [0.2, 0.8] }} />
      </Variant>

      <Variant
        n="02"
        title="De deur gaat open"
        note="Het blok groeit tot het hele beeld, duwt de woorden eruit, en laat de wereld zien. Even staat alleen de wereld in beeld; dan sluit het weer."
      >
        <WindowScene stage={{ w: 1600, h: 900 }} scale={1.25} windows="block" motion="door" world={{ grain: 2.2, flow: 0.4 }} />
      </Variant>

      <Variant
        n="03a"
        wide={false}
        title="Grof grain"
        note="Zoals de referentie: brede wormen, duidelijk gedrukt. Leest als risograph."
      >
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={OPEN} world={{ grain: 2.5 }} />
      </Variant>
      <Variant
        n="03b"
        wide={false}
        title="Fijn grain"
        note="Dezelfde wereld, de wormen op de helft. Rustiger, meer een textuur dan een druk."
      >
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={OPEN} world={{ grain: 0.9 }} />
      </Variant>

      <Variant
        n="04a"
        wide={false}
        title="Rustig"
        note="De gradient ademt nauwelijks. De wereld is er, maar vraagt geen aandacht."
      >
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={OPEN} world={{ grain: 1.8, flow: 0.22, speed: 0.03 }} />
      </Variant>
      <Variant
        n="04b"
        wide={false}
        title="Vloeiend"
        note="Meer en sneller vloeien, en het grain zelf leeft een beetje mee. Lavalamp, maar dan gedrukt."
      >
        <WindowScene stage={{ w: 800, h: 600 }} windows="block" motion="still" pose={OPEN} world={{ grain: 1.8, flow: 0.75, speed: 0.11, boil: 0.15 }} />
      </Variant>

      <Variant
        n="05"
        title="De woorden zijn ook raam"
        note="Zoals de letters in de referentie: WIN WIN zelf gevuld met de wereld. Het blok doet mee; alles samen is één uitsnede."
      >
        <WindowScene stage={{ w: 1200, h: 420 }} scale={1.1} windows="all" motion="loop" world={{ grain: 1.8, band: [0.3, 0.72] }} />
      </Variant>

      <Variant
        n="06"
        title="De letters rekken"
        note="Elke letter, en het blok, rekt op zijn eigen moment in de hoogte, zoals TOO MUCH. Het blok is hier gewoon een zevende letter: steeds een ander formaat."
      >
        <WindowScene
          stage={STRETCH}
          scale={STRETCH_SCALE}
          at={{ x: STRETCH.w / 2, y: STRETCH.h - 48 - (WORD.height / 2) * STRETCH_SCALE }}
          windows="all"
          motion="stretch"
          world={{ grain: 2, band: [0.25, 0.97] }}
        />
      </Variant>
    </div>
  );
}
