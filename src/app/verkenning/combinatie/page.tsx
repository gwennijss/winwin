import type { Metadata } from "next";
import { CombinatieGallery } from "@/components/verkenning/combinatie/CombinatieGallery";

export const metadata: Metadata = {
  title: "Win Win — Verkenning: combinatie",
};

export default function CombinatiePage() {
  return (
    <div className="min-h-screen bg-[#0B0A0D] text-white">
      <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-[18ch] text-5xl font-semibold tracking-tight sm:text-7xl">
            Weinig in het logo, alles erachter.
          </h1>
          <p className="max-w-[62ch] text-white/50">
            De drie sporen samen. De eigen letters zonder ronding, niets tussen
            de woorden, en violet alleen als wereld achter het blok: dat is
            waar het werk leeft. Een paar manieren om dat te laten bewegen.
          </p>
        </header>
        <CombinatieGallery />
      </main>
    </div>
  );
}
