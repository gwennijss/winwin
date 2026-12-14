import type { Metadata } from "next";
import { TypeGallery } from "@/components/verkenning/type/TypeGallery";

export const metadata: Metadata = {
  title: "Win Win — Woordmerk",
};

/**
 * WIN WIN in fifty typefaces, to choose the wordmark from. The faces are the
 * ones installed on this Mac, so the page is for looking at locally.
 */
export default function TypePage() {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
      <header className="flex flex-col gap-5">
        <h1 className="max-w-[16ch] text-5xl font-semibold tracking-tight sm:text-7xl">
          WIN WIN, vijftig keer.
        </h1>
        <p className="max-w-[56ch] text-[rgb(var(--ink)/0.50)]">
          Alleen het woordmerk, zonder iets ertussen. Scherp, zwaar en zonder
          ronding. Allemaal met dezelfde strakke spatiëring, zodat alleen de
          letter verschilt. Noem een nummer.
        </p>
      </header>
      <TypeGallery />
    </main>
  );
}
