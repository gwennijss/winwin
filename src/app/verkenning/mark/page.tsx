import type { Metadata } from "next";
import { MarkExplorer } from "@/components/verkenning/mark/MarkExplorer";

export const metadata: Metadata = {
  title: "Win Win — Verkenning: mark",
};

export default function MarkPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
      <header className="flex flex-col gap-5">
        <h1 className="max-w-[16ch] text-5xl font-semibold tracking-tight sm:text-7xl">Wat staat ertussen?</h1>
        <p className="max-w-[60ch] text-[rgb(var(--ink)/0.50)]">
          De ruit hangt nu tussenin: groot genoeg om als logo te lezen, te kaal om er een te zijn. Dus of het teken
          verdwijnt bijna, of het krijgt echt karakter. Twee kanten, naast elkaar, met de scherpe letters of met de
          ronde van nu.
        </p>
      </header>
      <MarkExplorer />
    </main>
  );
}
