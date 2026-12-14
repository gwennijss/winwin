"use client";

import type { ReactNode } from "react";
import { WinwinLogo } from "@/components/winwin-logo/WinwinLogo";
import { LogoMotion } from "../merk/Wordmark";
import { StillLogo } from "./Scenes";

function Variant({ n, title, note, children }: { n: string; title: string; note: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-4">
      {children}
      <figcaption className="flex flex-col gap-1">
        <span className="font-mono text-[11px] tracking-wide text-white/45">{n}</span>
        <span className="text-lg font-medium">{title}</span>
        <span className="max-w-[64ch] text-sm text-white/55">{note}</span>
      </figcaption>
    </figure>
  );
}

export function WoordmerkGallery() {
  return (
    <div className="flex flex-col gap-20">
      <Variant n="01" title="Het logo" note="De twee woorden tegen elkaar aan, niets ertussen. Zo staat het stil.">
        <StillLogo />
      </Variant>
      <Variant
        n="02"
        title="Zonder draai"
        note="Dezelfde lus, maar het kleine vierkant groeit gewoon uit tot het vierkant, zacht: de hoogte een tel na de breedte. Liggend is nu het enige accent."
      >
        <div className="flex items-center justify-center" style={{ aspectRatio: "1600 / 760", background: "#0B0A0D" }}>
          <LogoMotion spin={false} style={{ width: "86%" }} />
        </div>
      </Variant>
      <Variant
        n="02b"
        title="Met draai"
        note="Op de logica van het logo uit de merkpresentatie: de woorden bewegen als geheel en nemen hun plek in van het blok, alles op een tel van een kwart seconde, één draai als accent, en een zacht blok waarvan breedte en hoogte nooit tegelijk gaan. Nieuw is de rust: niets tussen de woorden. Het kleine vierkant springt eruit waar eerst de ruit stond, en trekt zich aan het eind weer terug."
      >
        <div className="flex items-center justify-center" style={{ aspectRatio: "1600 / 760", background: "#0B0A0D" }}>
          <LogoMotion style={{ width: "86%" }} />
        </div>
      </Variant>
      <Variant n="02c" title="Het vorige logo, ter vergelijking" note="Hetzelfde ritme, dezelfde draai en dezelfde zachte vormen, met de ruit als rust.">
        <div className="flex items-center justify-center" style={{ aspectRatio: "1600 / 760", background: "#0B0A0D", color: "#F3F6FF" }}>
          <WinwinLogo className="block" />
        </div>
      </Variant>
    </div>
  );
}
