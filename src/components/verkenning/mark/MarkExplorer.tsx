"use client";

import { useState, type ReactNode } from "react";
import { Appear } from "./Appear";
import { LESS, MORE } from "./marks";
import { Pair } from "./Pair";

function Card({ n, name, children }: { n: string; name: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border border-[rgb(var(--ink)/0.10)] p-5">
      <header className="flex items-baseline gap-3 font-mono text-[11px] tracking-wide text-[rgb(var(--ink)/0.45)]">
        <span>{n}</span>
        <h3 className="text-[rgb(var(--ink)/0.80)]">{name}</h3>
      </header>
      <div className="flex h-[120px] items-center justify-center overflow-hidden">{children}</div>
    </section>
  );
}

function Heading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="flex flex-col gap-3 pt-6">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="max-w-[60ch] text-[rgb(var(--ink)/0.50)]">{children}</p>
    </header>
  );
}

/** Everything that could stand between the two words, side by side. */
export function MarkExplorer() {
  const [sharp, setSharp] = useState(true);
  const art = "w-full max-w-[460px]";

  return (
    <div className="flex flex-col gap-10">
      <div className="flex gap-2 font-mono text-[11px] tracking-wide" role="group" aria-label="Letters">
        {[
          { value: true, label: "Scherpe letters" },
          { value: false, label: "Ronde letters (nu)" },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={sharp === option.value}
            onClick={() => setSharp(option.value)}
            className={`cursor-pointer border px-3 py-2 transition-colors ${
              sharp === option.value
                ? "border-[rgb(var(--ink)/0.8)] text-[rgb(var(--ink))]"
                : "border-[rgb(var(--ink)/0.15)] text-[rgb(var(--ink)/0.45)] hover:text-[rgb(var(--ink))]"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <Heading title="Minder">
        De woorden zijn het logo. Ertussen staat niets, of zo weinig dat je het niet als teken leest. Het blok
        bestaat alleen nog als het beweegt.
      </Heading>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {LESS.map((mark, i) => (
          <Card key={mark.id} n={`M${String(i + 1).padStart(2, "0")}`} name={mark.name}>
            <Pair mark={mark} sharp={sharp} className={art} />
          </Card>
        ))}
        <Card n={`M${String(LESS.length + 1).padStart(2, "0")}`} name="Alleen in beweging">
          <Appear sharp={sharp} className={art} />
        </Card>
      </div>

      <Heading title="Meer">
        Een teken met karakter, uit de wereld van posts: wat je op een scherm ziet als iets loopt. Getekend zoals
        de letters, met rechte zijden en hetzelfde gewicht, nooit als emoji.
      </Heading>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MORE.map((mark, i) => (
          <Card key={mark.id} n={String(i + 1).padStart(2, "0")} name={mark.name}>
            <Pair mark={mark} sharp={sharp} className={art} />
          </Card>
        ))}
      </div>
    </div>
  );
}
