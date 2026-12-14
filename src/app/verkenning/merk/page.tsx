import type { Metadata } from "next";
import { hanken } from "@/app/fonts";
import { Gallery } from "@/components/verkenning/merk/Gallery";

export const metadata: Metadata = {
  title: "Win Win — Merkverkenning",
};

export default function MerkPage() {
  return (
    <div className={`${hanken.variable} min-h-screen bg-[#0B0A0D] text-white`}>
      <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-[18ch] text-5xl font-semibold tracking-tight sm:text-7xl" style={{ fontFamily: "var(--font-hanken)" }}>
            Het merk, overal.
          </h1>
          <p className="max-w-[62ch] text-white/50" style={{ fontFamily: "var(--font-hanken)" }}>
            Het woordmerk, het blokje met het violette licht en de beweging,
            toegepast op alles waar Win Win verschijnt: van een vraag op een
            scherm tot een deck, een poster en een website. Klik op een kaart om
            hem groot te zien.
          </p>
        </header>
        <Gallery />
      </main>
    </div>
  );
}
