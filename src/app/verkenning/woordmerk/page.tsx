import type { Metadata } from "next";
import { WoordmerkGallery } from "@/components/verkenning/woordmerk/WoordmerkGallery";

export const metadata: Metadata = {
  title: "Win Win — Verkenning: nieuw woordmerk",
};

export default function WoordmerkPage() {
  return (
    <div className="min-h-screen bg-[#0B0A0D] text-white">
      <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-[18ch] text-5xl font-semibold tracking-tight sm:text-7xl">Het nieuwe woordmerk.</h1>
          <p className="max-w-[62ch] text-white/50">
            WINWIN, smal en hoog, de woorden tegen elkaar. Het blokje zie je pas
            als het beweegt: het is kleiner dan eerst, en het begin van de
            formaten. Binnenin violet licht met grain.
          </p>
        </header>
        <WoordmerkGallery />
      </main>
    </div>
  );
}
