import type { Metadata } from "next";
import { KleurGallery } from "@/components/verkenning/kleur/KleurGallery";

export const metadata: Metadata = {
  title: "Win Win — Verkenning: kleur",
};

export default function KleurPage() {
  return (
    <div className="min-h-screen bg-[#0B0A0D] text-white">
      <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-[16ch] text-5xl font-semibold tracking-tight sm:text-7xl">
            Win, een wereld, win.
          </h1>
          <p className="max-w-[60ch] text-white/50">
            Het violet blijft, maar wordt een plek: een gedrukte, korrelige
            wereld die langzaam stroomt, van donker boven naar licht onder, op
            zwart. Het blok is de deur ernaartoe.
          </p>
        </header>
        <KleurGallery />
      </main>
    </div>
  );
}
