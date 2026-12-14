import type { Metadata } from "next";
import { LichtGallery } from "@/components/verkenning/licht/LichtGallery";

export const metadata: Metadata = {
  title: "Win Win — Verkenning: licht",
};

export default function LichtPage() {
  return (
    <div className="min-h-screen bg-[#0B0A0D] text-white">
      <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-[18ch] text-5xl font-semibold tracking-tight sm:text-7xl">
            Licht in plaats van verf.
          </h1>
          <p className="max-w-[62ch] text-white/50">
            Naar de ruimte in de clip van Hotline Bling: het blok is gevuld
            met gekleurd licht, en elke nieuwe kleur licht op in het midden en
            vult het blok tot aan de randen. Alles speelt zich binnen het blok
            af; eromheen is het gewoon zwart.
          </p>
        </header>
        <LichtGallery />
      </main>
    </div>
  );
}
