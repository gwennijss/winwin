"use client";

import type { ReactNode } from "react";
import { SHARP_LETTERS } from "../combinatie/sharp";
import { LightScene, SPECTRUM, VIOLETS } from "./LightScene";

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

const STAGE = { w: 1200, h: 900 };
const LOCKUP = { w: 1600, h: 700 };

export function LichtGallery() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
      <Variant
        n="01"
        wide={false}
        title="Vanuit het midden"
        note="Elke nieuwe kleur licht op in het midden en vult het blok tot aan de randen, over de vorige heen. De voorkant van het licht is helderder. Om het blok heen gebeurt niets."
      >
        <LightScene stage={STAGE} colors={SPECTRUM} />
      </Variant>
      <Variant
        n="02"
        wide={false}
        title="Alleen violet"
        note="Dezelfde beweging, maar het licht wisselt alleen tussen tinten violet."
      >
        <LightScene stage={STAGE} colors={VIOLETS} />
      </Variant>

      <Variant
        n="03"
        wide={false}
        title="Golven"
        note="De kleuren volgen elkaar sneller op, zodat er steeds twee of drie tegelijk onderweg zijn: tinten die over elkaar heen schuiven."
      >
        <LightScene stage={STAGE} colors={SPECTRUM} period={1.5} overlap={2.4} />
      </Variant>
      <Variant
        n="04"
        wide={false}
        title="Staand formaat"
        note="Het licht volgt de vorm van het blok: in een staand formaat komt het boven en onder tegelijk aan."
      >
        <LightScene stage={STAGE} colors={SPECTRUM} size={{ w: 330, h: 620 }} />
      </Variant>

      <Variant
        n="05"
        title="In het logo"
        note="Statisch staat er niets tussen de woorden. Dan groeit het blok uit de spatie en gaat het door de formaten, terwijl er vanuit het midden steeds een nieuw licht aangaat."
      >
        <LightScene stage={LOCKUP} colors={SPECTRUM} letters={SHARP_LETTERS} scale={1.45} period={2.6} />
      </Variant>
      <Variant n="06" title="In het logo, alleen violet" note="Dezelfde beweging met alleen violet licht.">
        <LightScene stage={LOCKUP} colors={VIOLETS} letters={SHARP_LETTERS} scale={1.45} period={2.6} />
      </Variant>
    </div>
  );
}
