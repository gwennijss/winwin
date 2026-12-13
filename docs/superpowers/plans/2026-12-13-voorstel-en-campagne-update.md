# Voorstel en campagne update: bouwplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Twee "alles"-voorbeeldpagina's in de Win Win-site, `/voorstel/voorbeeld` en `/update/voorbeeld`, gevoed door één inhoudsbestand per klant dat een AI kan schrijven, met wachtwoord per klant, bumper, upsells, ondertekenen en Wrapped-momenten.

**Architecture:** Inhoud staat als getypeerde TypeScript-objecten in `src/klanten/<slug>/`; de pagina's in `src/app/voorstel/[klant]` en `src/app/update/[klant]` renderen die inhoud met vaste secties uit `src/klanten/ui/`. Alle beslissingen (welke secties, prijsregels, toegang, voorwaarden-hash) zitten in pure modules in `src/klanten/logic/` met Node-tests. De huisstijl komt uit één stylesheet met CSS-variabelen.

**Tech Stack:** Next.js 16.4 (App Router, `src/proxy.ts`), React 19, GSAP 3 + `@gsap/react`, Tailwind 4 (alleen waar de site het al gebruikt), Node 24 `node --test` met native TypeScript, Resend via `fetch`.

**Spec:** `docs/superpowers/specs/2026-12-13-voorstel-en-campagne-update-design.md`. Bronnen: `.context/bronnen/` (vyvo, up, booming, mystic-garden als `.txt` en `.html`, en het transcript van de call).

## Global Constraints

- Geen nieuwe dependencies. Tests met `node --test`; Resend via `fetch("https://api.resend.com/emails")`.
- Lees vóór Next-code de gids in `node_modules/next/dist/docs/` (dynamic routes: `params` is een `Promise`; `proxy.ts`, niet `middleware.ts`; route handlers in `route.ts`).
- Pure modules in `src/klanten/logic/` en de inhoudsbestanden importeren elkaar relatief **met** `.ts`-extensie (`./prijs.ts`), nooit via `@/`, zodat `node --test` ze kan laden. Alleen `import type` mag zonder extensie.
- Inhoudsbestanden bevatten alleen inhoud: geen JSX, geen klassen, geen kleuren.
- Copy (Nederlands): titels zeggen wat het is; geen gedachtestreepjes (—); geen copy die het gesprek terugspiegelt ("jullie vroegen", "in jullie eigen woorden"); alles los te lezen; geen prijs in de opening; alles wat in de prijs zit staat boven de prijs.
- Vorm: zoals het 986-voorstel. Eén onderwerp per sectie, weinig tekst, veel beeld, fade-in bij binnenkomen. Geen vastgezette (pinned) scroll-secties, geen microtekst, geen mono-labels, geen kaartjes met grote afgeronde hoeken, geen gegenereerde productbeelden.
- Type: Trabat Condensed (`--font-trabat`) voor cijfers en korte labels, Trabat Semi Condensed (`--font-trabat-semi`) voor titels, Hanken Grotesk (`--font-hanken`) voor lopende tekst.
- Kleuren alleen via de variabelen uit `src/klanten/ui/tools.css`, gevoed door `BRAND` en `SHADE` (`#593CFF`, `#252526`, `#F3F6FF`, `#1D0F66`, `#C9C0FF`).
- Beweging: easing uit `src/components/winwin-logo/motion.ts`, ritme in `BEAT` (0,25 s) uit `timeline.ts`. Grote vlakken krijgen meer tijd dan labels; tekst wacht op zijn vlak; één accent per compositie. `prefers-reduced-motion`: alles direct in eindstand.
- Alle pagina's `robots: { index: false, follow: false }`.
- Niets deployen. Previews lokaal.
- UI-taken: gebruik de skill `frontend-design:frontend-design`, en bekijk het resultaat op 1440×900 en 390×844 met screenshots in `.context/tools/`.

## Review Focus

1. **Onbekende of verkeerd getypte slug** (`/voorstel/vyov`) geeft een gewone 404 en lekt nooit een andere klant. Test in Task 4 (`vindVoorstel("onbekend") === null`).
2. **Ontbrekend beeld** (beeld staat buiten git en ontbreekt op een andere Mac): een rustige lege plek met "beeld", de layout blijft heel. Screenshotstap in Task 4 met een niet-bestaand pad.
3. **Herladen na tekenen, of twee keer klikken**: na herladen staan bevestiging en betaalknop er nog; dubbelklik verstuurt één verzoek. Test in Task 3 (`akkoordSleutel`) en de stap in Task 6.
4. **Telefoon (390 px)**: de matrix stapelt per persona, Wrapped past in beeld, de handtekening werkt met touch. Screenshotstappen in Task 5, 6 en 8.
5. **Reduced motion**: geen bumper, cijfers staan direct op hun eindwaarde, alle tekst leesbaar. Stap in Task 4 en Task 8.

---

## Bestanden

```
src/klanten/
  types.ts                 alle inhoudstypen (Task 1)
  vast.ts                  vaste teksten (Task 2)
  index.ts                 register: slug → inhoud en toegang (Task 4)
  voorbeeld/voorstel.ts    voorbeeld, nieuwe klant + variant bestaand (Task 2)
  voorbeeld/update.ts      voorbeeld update, drie staten (Task 2)
  logic/euro.ts            bedragen (Task 1)
  logic/controleer.ts      controles op inhoud (Task 2)
  logic/secties.ts         welke secties in welke volgorde (Task 2)
  logic/prijs.ts           prijsregels en totaal (Task 2)
  logic/akkoord.ts         voorwaarden en hash (Task 3)
  logic/toegang.ts         wachtwoord per klant (Task 3)
  logic/*.test.ts          tests
  ui/tools.css             huisstijlvariabelen + basis (Task 4)
  ui/Bumper.tsx, ui/Beeld.tsx, ui/Sectie.tsx, ui/Poort.tsx (Task 4)
  ui/voorstel/*.tsx        secties van het voorstel (Task 5, 6)
  ui/update/*.tsx          secties van de update (Task 7, 8)
src/app/voorstel/[klant]/{layout,page}.tsx, actions.ts
src/app/update/[klant]/{layout,page}.tsx
src/app/api/akkoord/route.ts
scripts/controleer.ts      `pnpm controleer`: draait de controles op alle klanten
```

Gewijzigd: `src/proxy.ts`, `src/components/SiteNav.tsx`, `tsconfig.json`, `package.json`, `README.md`.

---

### Task 0: Werkplek

De map `tallinn` heeft niet-gecommit werk van de verkenning (`src/proxy.ts`, `SiteNav.tsx`, `package.json`, …). Bouw daarom in een eigen worktree, zodat dat werk niet in deze commits belandt.

- [ ] **Step 1:** Maak de worktree vanaf de huidige HEAD (die de spec en dit plan bevat):
  `git worktree add ../tallinn-tools -b martindeumens-design/voorstel-en-update`
- [ ] **Step 2:** Kopieer wat buiten git staat: `cp src/app/fonts/*.otf src/app/fonts/*.ttf ../tallinn-tools/src/app/fonts/` en `cp -R public/media/. ../tallinn-tools/public/media/`, en `.context/bronnen` naar `../tallinn-tools/.context/bronnen`.
- [ ] **Step 3:** `cd ../tallinn-tools && pnpm install && pnpm build`. Verwacht: build slaagt.

Alle volgende paden zijn relatief aan `../tallinn-tools`.

### Task 1: Testopzet, typen en bedragen

**Files:**
- Modify: `tsconfig.json` (voeg `"allowImportingTsExtensions": true` toe aan `compilerOptions`), `package.json` (script `"test": "node --test src/klanten/logic/*.test.ts"`)
- Create: `src/klanten/types.ts`, `src/klanten/logic/euro.ts`
- Test: `src/klanten/logic/euro.test.ts`

**Interfaces — Produces (`src/klanten/types.ts`):**

```ts
export type Kanaal = "TikTok" | "Instagram";
/** Een beeld of video in /public. `referentie` zet er "referentie" bij. */
export type Beeld = { src: string; alt: string; poster?: string; referentie?: boolean };
export type Cijfer = { waarde: string; label: string };           // { waarde: "8 miljoen", label: "targeted views" }
export type Klant = {
  slug: string; naam: string; logo?: Beeld;
  /** tokenFor(wachtwoord) uit src/lib/access.ts, nooit het wachtwoord zelf. */
  toegang: string;
  /** Alleen het voorbeeld: toont de schakelaars. */
  voorbeeld?: boolean;
};
export type Video = {
  creator: string; handle: string; kanalen: Kanaal[]; beeld: Beeld;
  angle?: string; klant?: string;                                  // klant: bij eerder werk van een andere klant
  links?: Partial<Record<Kanaal, string>>; views?: number;
};
export type Reactie = { tekst: string; naam: string; kanaal: Kanaal; bij?: string; likes?: number };
export type Blok = { titel: string; tekst: string };
export type ModelSleutel = "creators" | "advertising" | "benchmark";
export type Upsell = {
  id: string; soort: "advertising" | "rechten"; titel: string; tekst: string;
  /** Gekozen in de intake: staat in "Wat je krijgt" en in de prijs, zonder upsell-taal. */
  gekozen: boolean;
} & ({ prijs: number } | { varianten: { id: string; label: string; prijs: number }[]; standaard: string });
export type Voorstel = {
  klant: Klant; soort: "nieuw" | "bestaand";
  titel: string; campagne: string; kanalen: Kanaal[]; kerncijfers: Cijfer[]; opening: Beeld;
  moment: { titel: string; tekst: string[]; beeld?: Beeld };
  doelen?: { doel: string; aanpak: string }[];
  modellen: ModelSleutel[];
  /** Per model een eigen versie van de vaste tekst. */
  modelTekst?: Partial<Record<ModelSleutel, Blok & { uitleg: string }>>;
  opbouw: { naam: string; periode: string; punten: string[] }[];
  matrix?: { formats: string[]; personas: { naam: string; omschrijving: string; hooks: string[] }[] };
  onderdelen: Blok[]; garantie: string;
  werk: Video[];
  /** Alleen bij soort "bestaand": de kern van de vorige update. */
  vorigeUpdate?: { cijfers: Cijfer[]; link: string };
  upsells: Upsell[];
  prijs: { basis: number; periode: string; verdeling: { label: string; bedrag: number }[]; inbegrepen: string[] };
  daarna: Blok[];
  akkoord: { geldigTot: string; voorwaarden: string[]; betaallink?: string };
};
export type Resultaat = { label: string; waarde: number; weergave: string; uitleg: string; benchmark?: string };
export type Fase = {
  naam: string; periode: string; status: "afgerond" | "live" | "gepland"; doel: string;
  resultaten?: Resultaat[]; content: Video[];
};
export type Update = {
  klant: Klant; staat: "live" | "fases" | "afgerond";
  titel: string; campagne: string; kanalen: Kanaal[]; kerncijfers: Cijfer[]; opening: Beeld;
  verhaal: { titel: string; tekst: string[] };
  strategie?: Blok[];                                              // leeg: vaste tekst
  opbouwVideo?: string[];                                          // leeg: vaste tekst
  angles: { naam: string; hook: string; creator?: string; resultaat?: string }[];
  stappen: Blok[];
  fases: Fase[];
  content: Video[];
  resultaten: Resultaat[];
  wrapped?: { hoofdcijfer: Resultaat; garantie?: number; besteVideo: Video; samenvatting: string };
  reacties: Reactie[];
  learnings: { cijfer: string; titel: string; tekst: string }[];
  bron?: string;
  voorstelLink?: string;
};
```

**Produces (`logic/euro.ts`):** `euro(bedrag: number): string`.

- [ ] **Step 1: Write the failing test** `euro.test.ts`:
  `euro(50000) === "€50.000"`, `euro(7500) === "€7.500"`, `euro(15.15) === "€15,15"`, `euro(0) === "€0"`.
- [ ] **Step 2:** `pnpm test` → FAIL (module ontbreekt).
- [ ] **Step 3:** Implementeer `euro` met `Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 })`, met de spatie tussen € en bedrag eruit (nl-NL geeft `€ 50.000`).
- [ ] **Step 4:** `pnpm test` → PASS; `pnpm exec tsc --noEmit` → geen fouten.
- [ ] **Step 5:** Commit `Tools: content types, euro amounts and node tests`.

### Task 2: Vaste teksten, voorbeeldinhoud, controles, secties en prijs

**Files:**
- Create: `src/klanten/vast.ts`, `src/klanten/voorbeeld/voorstel.ts`, `src/klanten/voorbeeld/update.ts`, `src/klanten/logic/{controleer,secties,prijs}.ts`, `scripts/controleer.ts`
- Modify: `package.json` (script `"controleer": "node scripts/controleer.ts"`)
- Test: `src/klanten/logic/{controleer,secties,prijs}.test.ts`

**Interfaces — Produces:**
- `vast.ts`: `export const MODELLEN: Record<ModelSleutel, Blok & { uitleg: string }>`, `export const STRATEGIE: Blok[]`, `export const OPBOUW_VIDEO: string[]`, `export const UPSELL_INTRO: string`, `export const TEAM: { naam: string; rol: string; foto?: Beeld }[]`, `export const CONTACT: { naam: string; email: string; site: string; instagram: string }`.
- `voorbeeld/voorstel.ts`: `export const voorstel: Voorstel` (soort `"nieuw"`) en `export const voorstelBestaand: Voorstel` (zelfde, soort `"bestaand"`, `werk` = eigen video's, `vorigeUpdate` gevuld, link `/update/voorbeeld`).
- `voorbeeld/update.ts`: `export const update: Update` (staat `"afgerond"`, met fases) en `export function inStaat(staat: Update["staat"]): Update`.
- `logic/controleer.ts`: `controleerVoorstel(v: Voorstel): string[]`, `controleerUpdate(u: Update): string[]` — lege lijst is goed; elke melding is één Nederlandse zin die zegt welk veld.
- `logic/secties.ts`: `type VoorstelSectie = "opening" | "moment" | "doelen" | "modellen" | "opbouw" | "matrix" | "onderdelen" | "werk" | "upsells" | "prijs" | "daarna" | "akkoord"`; `voorstelSecties(v: Voorstel): VoorstelSectie[]`; `type UpdateSectie = "wrapped" | "opening" | "fases" | "resultaten" | "content" | "reacties" | "strategie" | "learnings" | "bron" | "voorstel"`; `updateSecties(u: Update): UpdateSectie[]`.
- `logic/prijs.ts`: `type Keuze = Record<string, string | boolean>` (upsell-id → `true` of variant-id); `type Regel = { id: string; label: string; bedrag: number; bron: "basis" | "gekozen" | "upsell" }`; `prijsRegels(v: Voorstel, keuze: Keuze): Regel[]`; `totaal(regels: Regel[]): number`; `standaardKeuze(v: Voorstel): Keuze`.

**Inhoud van het voorbeeld:** verzonnen drankmerk "Nova" (geen echte klant). Bouw het op uit `.context/bronnen/vyvo.txt` (voorstel) en `up.txt` + `mystic-garden.txt` + `booming.txt` (update), herschreven volgens de copyregels. Het voorbeeld vult **elk** optioneel veld. Upsells: `clipping` (advertising, prijs 1500, `gekozen: true`), `hooks-extra` (advertising, prijs 900, `gekozen: false`), `rechten` (rechten, varianten `3m` 1200 / `6m` 2000 / `12m` 3500, standaard `6m`, `gekozen: false`). Prijs: `basis: 50000`, verdeling 20000/15000/15000. Wachtwoord van het voorbeeld: `winwin` → `toegang` = de hex van `tokenFor("winwin")` (bereken met `node -e`). Beeld: bestaande bestanden in `public/media/posts/*.mp4` met poster `*-start.jpg`, en `public/media/photos/*.jpg`. Reacties: twaalf korte, verzonnen, in spreektaal.

- [ ] **Step 1: Write the failing tests**
  - `prijs.test.ts`: met het voorbeeld en `standaardKeuze` → regels `["basis", "clipping"]` en `totaal === 51500`; met `{ ...standaard, "hooks-extra": true, rechten: "12m" }` → `totaal === 55900` en de rechtenregel heeft label met "12 maanden"; een onbekende variant-id valt terug op `standaard`; `standaardKeuze` zet alleen `gekozen` upsells aan.
  - `secties.test.ts`: voorbeeld → precies de twaalf voorstelsecties in de volgorde van het type; zonder `doelen` en `matrix` → die twee ontbreken; als alle upsells `gekozen` zijn → geen `"upsells"`; `"prijs"` staat altijd direct vóór `"daarna"`, `"akkoord"` altijd laatst. Update: `inStaat("live")` → begint met `"opening"`, geen `"wrapped"`, `"resultaten"`, `"learnings"`; `inStaat("fases")` → bevat `"fases"`, geen `"wrapped"`; `inStaat("afgerond")` → begint met `"wrapped"`; zonder `voorstelLink` → geen `"voorstel"`.
  - `controleer.test.ts`: voorbeeld (beide voorstellen en alle drie staten) → `[]`; kerncijfers met 2 of 5 items → melding; verdeling die niet optelt tot `basis` → melding met beide bedragen; upsell met `standaard` die niet in `varianten` staat → melding; `soort: "bestaand"` zonder `vorigeUpdate` → melding; tekst met `—` → melding; update `"afgerond"` zonder `wrapped` → melding.
- [ ] **Step 2:** `pnpm test` → FAIL.
- [ ] **Step 3:** Schrijf `vast.ts` en de twee voorbeeldbestanden; implementeer de drie logic-modules. `inStaat("live")` haalt resultaten, wrapped en learnings weg en zet alle fases behalve de eerste op `gepland`; `inStaat("fases")` zet de laatste fase op `live` en haalt wrapped weg.
- [ ] **Step 4:** `scripts/controleer.ts` loopt over alle klanten (voor nu: het voorbeeld) en print per klant "in orde" of de meldingen; exit-code 1 bij een melding. `pnpm controleer` → "voorbeeld: in orde".
- [ ] **Step 5:** `pnpm test` → PASS; `pnpm exec tsc --noEmit` → schoon.
- [ ] **Step 6:** Commit `Tools: fixed texts, example content, checks, sections and price`.

### Task 3: Toegang en akkoord (logica)

**Files:**
- Create: `src/klanten/logic/toegang.ts`, `src/klanten/logic/akkoord.ts`
- Test: `src/klanten/logic/{toegang,akkoord}.test.ts`

**Interfaces — Produces:**
- `toegang.ts`: `klantCookie(slug: string): string` → `"ww-klant-" + slug`; `digest(wachtwoord: string): Promise<string>` (zelfde uitkomst als `tokenFor` in `src/lib/access.ts`: SHA-256 hex van `` `winwin:${wachtwoord}` ``; kopieer, niet importeren, vanwege `@/`); `magBinnen(o: { klantToegang: string; klantCookie?: string; siteCookie?: string; siteToken?: string }): boolean`.
- `akkoord.ts`: `type Ondertekenaar = { naam: string; email: string }`; `voorwaarden(v: Voorstel, keuze: Keuze, wie: Ondertekenaar, op: string): string` (canonieke tekst, poort van `canonicalizeTerms` uit `nxchange-proposal`: `app/lib/acceptance.ts`, branch `martindeumens-design/986-product-proposal`, met regels gesorteerd op id, de `akkoord.voorwaarden`, `geldigTot` en `garantie` erin); `sha256Hex(s: string): Promise<string>`; `akkoordSleutel(slug: string): string` → `"ww-akkoord-" + slug`.

- [ ] **Step 1: Write the failing tests**
  - `toegang.test.ts`: `digest("winwin")` is gelijk aan `toegang` van het voorbeeld; `magBinnen` waar bij juiste klantcookie, waar bij juiste sitecookie (`siteCookie === siteToken`), onwaar zonder cookies, onwaar bij de cookie van een andere klant, onwaar als `siteToken` ontbreekt en `siteCookie` leeg is (`"" === undefined` mag nooit binnenlaten).
  - `akkoord.test.ts`: zelfde invoer → zelfde hash; andere variant, andere naam, of een gewijzigde voorwaarde → andere hash; volgorde van de keuze-sleutels maakt niet uit; `voorwaarden` bevat het totaal als `euro()`-tekst.
- [ ] **Step 2:** `pnpm test` → FAIL.
- [ ] **Step 3:** Implementeer beide modules.
- [ ] **Step 4:** `pnpm test` → PASS.
- [ ] **Step 5:** Commit `Tools: per-client access and signed terms`.

### Task 4: Register, poort, proxy, schil en bumper

**Files:**
- Create: `src/klanten/index.ts`, `src/klanten/ui/{tools.css,Sectie.tsx,Beeld.tsx,Bumper.tsx,Poort.tsx}`, `src/app/voorstel/[klant]/{layout.tsx,page.tsx,actions.ts}`, `src/app/update/[klant]/{layout.tsx,page.tsx}`
- Modify: `src/proxy.ts`, `src/components/SiteNav.tsx`
- Test: `src/klanten/logic/register.test.ts`

**Interfaces:**
- Consumes: `magBinnen`, `klantCookie`, `digest` (Task 3); typen (Task 1).
- Produces:
  - `index.ts`: `vindVoorstel(slug: string, soort?: string): Voorstel | null` (alleen bij `klant.voorbeeld` geeft `soort === "bestaand"` `voorstelBestaand`); `vindUpdate(slug: string, staat?: string): Update | null` (alleen bij voorbeeld een andere staat via `inStaat`); `toegangVan(slug: string): string | null`.
  - `<Sectie id={string} titel?={string}>`: sectie met fade-in bij binnenkomen (GSAP + `ScrollTrigger`, eenmalig, `respectReducedMotion`).
  - `<Beeld beeld={Beeld} vullen?={boolean}>`: `<video muted loop playsInline>` voor `.mp4` (afspelen in beeld met `playWhileVisible` uit `src/components/labels/play-while-visible.ts`), anders `<img>`; bij laadfout een vlak in `--tool-vlak` met het woord "beeld"; `referentie` zet er "referentie" bij.
  - `<Bumper klant={string} onKlaar={() => void}>`: client component; één keer per sessie (`sessionStorage["ww-bumper"]`), over te slaan met klik of toets, niets bij reduced motion. Volgorde: het Win Win-logo (`WinwinLogo` of `Lockup` uit `src/components/winwin-logo`) bouwt op, dan "Win Win × {klant}", dan schuift het weg en vuurt `onKlaar`. Duur ongeveer 2,5 s. Voorbeeld voor de opzet (sessie, overslaan, event): `~/conductor/workspaces/cheatcode-website/macau/src/components/global/Preloader.tsx`.
  - `<Poort klant={Klant} actie={...}>`: wachtwoordveld met de naam van de klant, fout bij verkeerd wachtwoord. `actions.ts`: `"use server"` `binnen(slug, vorige, form)` vergelijkt `digest(wachtwoord)` met `toegangVan(slug)` en zet cookie `klantCookie(slug)` (httpOnly, sameSite lax, 30 dagen, path `/`), daarna `redirect` naar dezelfde pagina. Gebruik dezelfde actie voor de update.
  - `tools.css`: variabelen `--tool-grond`, `--tool-inkt`, `--tool-violet`, `--tool-donker`, `--tool-licht`, `--tool-vlak`, `--tool-lijn`, `--tool-ruimte-*` en een typeschaal; alle tools-klassen onder `.tools`.

- [ ] **Step 1: Write the failing test** `register.test.ts`: `vindVoorstel("onbekend") === null`; `vindVoorstel("voorbeeld")?.soort === "nieuw"`; `vindVoorstel("voorbeeld", "bestaand")?.soort === "bestaand"`; `vindUpdate("voorbeeld", "live")?.staat === "live"`; `vindUpdate("voorbeeld", "onzin")?.staat === "afgerond"`; `toegangVan("onbekend") === null`.
- [ ] **Step 2:** `pnpm test` → FAIL. **Step 3:** implementeer `index.ts` (relatieve `.ts`-imports). **Step 4:** `pnpm test` → PASS.
- [ ] **Step 5: Proxy.** In `src/proxy.ts`: paden `^/(voorstel|update)/[^/]+/?$` gaan altijd door (de pagina controleert zelf); paden `^/klanten/([^/]+)/` gaan door als `magBinnen` met de cookie van die klant of de sitecookie, anders 401. De rest blijft zoals het is. Gebruik `toegangVan` uit `@/klanten`.
- [ ] **Step 6: Pagina's.** `page.tsx` (server): `const { klant } = await params`; onbekend → `notFound()`; geen toegang volgens `magBinnen` (cookies via `cookies()`, `siteToken = SITE_PASSWORD ? await tokenFor(SITE_PASSWORD) : undefined`) → `<Poort>`; anders de inhoud. Voor nu rendert de inhoud alleen de opening (titel, campagne, kerncijfers, `opening`-beeld) achter de `Bumper`. `?soort=` en `?staat=` uit `searchParams` gaan door naar `vind*`. `layout.tsx` laadt `hanken`, `trabatSemi` uit `src/app/fonts.ts` en `tools.css`, met `metadata.robots` noindex. `SiteNav` geeft `null` op `/voorstel` en `/update`.
- [ ] **Step 7: Controleren.** `pnpm dev`, dan:
  - `curl -s localhost:3000/voorstel/voorbeeld | grep -c wachtwoord` → ≥ 1 (poort); met de juiste wachtwoord via de pagina → opening.
  - `curl -s -o /dev/null -w "%{http_code}" localhost:3000/voorstel/onbekend` → `404`.
  - Screenshot van de opening met een niet-bestaand beeldpad → nette lege plek "beeld".
  - Met reduced motion (Playwright `reducedMotion: "reduce"`) → geen bumper.
- [ ] **Step 8:** `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test` → schoon. Commit `Tools: client gate, routes, shell and bumper`.

### Task 5: Voorstel, de verhaalsecties

**Files:** Create `src/klanten/ui/voorstel/{Opening,Moment,Doelen,Modellen,Opbouw,Matrix,Onderdelen,Werk,Daarna,Voorstel}.tsx`. Modify `src/app/voorstel/[klant]/page.tsx`.

**Interfaces:**
- Consumes: `voorstelSecties` (Task 2), `MODELLEN`, `TEAM`, `CONTACT` (Task 2), `Sectie`, `Beeld`, `Bumper` (Task 4).
- Produces: `<Voorstel voorstel={Voorstel}>` (client), die per sleutel uit `voorstelSecties` één component rendert; `upsells`, `prijs` en `akkoord` zijn in deze taak nog lege plekken met hun `id`.

Per sectie, uit de spec:
- **Modellen:** per model titel en tekst zichtbaar, `uitleg` uitklapbaar (`<details>`-gedrag, met eigen animatie). `modelTekst` overschrijft `MODELLEN`.
- **Matrix:** tabel persona's × formats op breed; op 390 px één blok per persona met de formats eronder. Label "voorbeeld".
- **Werk:** bij `soort: "nieuw"` video's met creatornaam en klant; bij `"bestaand"` eerst `vorigeUpdate.cijfers` en een link, dan de eigen video's. Team (`TEAM`) in dezelfde sectie.
- **Schakelaar** (alleen `klant.voorbeeld`): klein, vast in een hoek, "Nieuwe klant / Bestaande klant", zet `?soort=`.

- [ ] **Step 1:** Bouw de secties; gebruik `frontend-design:frontend-design`.
- [ ] **Step 2:** Screenshots 1440×900 en 390×844, beide soorten, naar `.context/tools/voorstel-*.png`. Check: geen tekst buiten beeld, matrix stapelt op 390, de schakelaar wisselt het werkblok.
- [ ] **Step 3:** `pnpm lint && pnpm exec tsc --noEmit` → schoon. Commit `Tools: proposal story sections`.

### Task 6: Voorstel, upsells, prijs en akkoord

**Files:** Create `src/klanten/ui/voorstel/{Upsells,Prijs,Akkoord,Handtekening}.tsx`, `src/app/api/akkoord/route.ts`. Modify `Voorstel.tsx`.

**Interfaces:**
- Consumes: `prijsRegels`, `totaal`, `standaardKeuze`, `Keuze` (Task 2); `voorwaarden`, `sha256Hex`, `akkoordSleutel` (Task 3); `vindVoorstel`, `toegangVan` (Task 4); `magBinnen`, `klantCookie`.
- Produces: `POST /api/akkoord` met body `{ slug: string; soort?: string; keuze: Keuze; naam: string; email: string; handtekening: string | null; op: string; hash: string }` → `200 { ok: true }`, `400` bij ontbrekende velden, `401` zonder toegang tot die klant, `409` als de hash niet klopt met wat de server zelf uitrekent.

- `Voorstel.tsx` houdt `keuze` in state (start `standaardKeuze`). **Upsells** toont alleen niet-gekozen upsells met `UPSELL_INTRO`, een schakelaar of variantkeuze, en de prijs. Gekozen upsells staan bij **Onderdelen** (Task 5: voeg ze daar toe als gewone regel). **Prijs** toont `prijsRegels` met `euro()`, de verdeling, `inbegrepen`, en het totaal dat meeloopt (rollend getal, Trabat Condensed).
- **Handtekening:** poort van `SignaturePad.tsx` uit `nxchange-proposal` (`app/components/proposal/SignaturePad.tsx`, branch `martindeumens-design/986-product-proposal`): canvas met pointer-events, geeft een PNG data-URL; plus "typ je naam" als alternatief.
- **Akkoord:** naam, e-mail, handtekening, vinkje "akkoord met de voorwaarden" (uitklapbare lijst `akkoord.voorwaarden`), één knop. Bij versturen: `hash = sha256Hex(voorwaarden(...))`, POST, knop uit tijdens het verzoek (één verzoek bij dubbelklik). Na `200`: `localStorage[akkoordSleutel(slug)] = JSON.stringify({ naam, op, totaal })`, toon de bevestiging en, als `betaallink` er is, de knop "Betalen". Bij laden: staat er een akkoord in `localStorage`, toon direct de bevestiging.
- **Route:** recomputeer `voorwaarden` en hash op de server; mail via Resend (`fetch`, alleen als `RESEND_API_KEY` er is; anders `console.info` met de samenvatting). Naar `AKKOORD_MAIL_NAAR` (komma's) en een kopie naar de ondertekenaar. Bij `klant.voorbeeld` gaat er nooit een mail naar de ondertekenaar, alleen een log. Voorbeeld voor de mail-opzet: `app/routes/api.accept.ts` en `app/lib/acceptance-mail.server.ts` in `nxchange-proposal`.

- [ ] **Step 1:** Bouw de route; controleer met `curl`:
  - zonder cookie → `401`;
  - met cookie en verkeerde hash → `409`;
  - met cookie en de juiste hash (bereken met `node -e` via `logic/akkoord.ts`) → `200` en een logregel.
- [ ] **Step 2:** Bouw de componenten. Controleer in de browser: upsell aan → totaal van €51.500 naar €52.400; rechten 12 maanden → €55.900; tekenen → bevestiging; herladen → bevestiging en betaalknop staan er nog; dubbelklik → één POST in het netwerkpaneel; op 390 px tekenen met touch-emulatie werkt.
- [ ] **Step 3:** Screenshots naar `.context/tools/akkoord-*.png`. `pnpm lint && pnpm exec tsc --noEmit && pnpm test` → schoon. Commit `Tools: upsells, price and signing`.

### Task 7: Update, de rapportsecties

**Files:** Create `src/klanten/ui/update/{Update,Opening,Fases,Resultaten,Content,Reacties,Strategie,Learnings,Bron,NaarVoorstel}.tsx`. Modify `src/app/update/[klant]/page.tsx`.

**Interfaces:**
- Consumes: `updateSecties` (Task 2), `STRATEGIE`, `OPBOUW_VIDEO` (Task 2), `Sectie`, `Beeld`, `Bumper` (Task 4).
- Produces: `<Update update={Update}>` (client), die per sleutel uit `updateSecties` één component rendert; `wrapped` is in deze taak een lege plek met `id="wrapped"`.

- **Fases:** per fase naam, periode, doel, status ("afgerond", "nu live", "gepland"), en bij resultaten de cijfers en content van die fase; de fase die loopt bovenaan.
- **Resultaten:** groot getal (`weergave`), label, `uitleg`, `benchmark` eronder.
- **Content:** alle video's, per creator handle, angle en links naar de posts.
- **Reacties:** als lijst, in de huisstijl (geen namaak-screenshots van TikTok of Instagram).
- **Strategie:** `strategie ?? STRATEGIE`, `opbouwVideo ?? OPBOUW_VIDEO`, en de `angles` met hun hook.
- **Schakelaar** (alleen voorbeeld): "Live / Per fase / Afgerond", zet `?staat=`.

- [ ] **Step 1:** Bouw de secties; gebruik `frontend-design:frontend-design`.
- [ ] **Step 2:** Screenshots van alle drie staten, 1440 en 390, naar `.context/tools/update-*.png`. Check: "live" heeft geen cijfers, "per fase" toont de lopende fase bovenaan.
- [ ] **Step 3:** `pnpm lint && pnpm exec tsc --noEmit` → schoon. Commit `Tools: campaign update report sections`.

### Task 8: Wrapped

**Files:** Create `src/klanten/ui/update/{Wrapped,Moment,Telwerk,Vliegers,Feest}.tsx`, `src/klanten/logic/wrapped.ts`. Test: `src/klanten/logic/wrapped.test.ts`. Modify `Update.tsx`, `Fases.tsx`.

**Interfaces:**
- Consumes: `Update["wrapped"]`, `Resultaat`, `Reactie` (Task 1); easing uit `src/components/winwin-logo/motion.ts`, `BEAT`; het rolmechaniek van `src/components/stats/statMotion.ts` (`addStats`, `counterRun`) en de blokken van `StatBlocks.tsx`.
- Produces: `wrappedMomenten(u: Update): ("telwerk" | "video" | "reacties" | "feest" | "samenvatting")[]` (leeg zonder `wrapped`; `"reacties"` alleen met ten minste 3 reacties); `volgendMoment(huidig: number, aantal: number, richting: 1 | -1): number` (blijft binnen 0 en aantal−1); `<Wrapped update={Update}>`; `<Moment klein>` voor een afgeronde fase.

- Vijf schermvullende secties (`min-height: 100svh`), geen pinning. Elk moment speelt zijn beweging eenmalig als het voor 60% in beeld is:
  - **telwerk:** `hoofdcijfer.waarde` rolt op tot `weergave`, daaronder "{garantie}% van de garantie" als die er is;
  - **video:** `besteVideo` groot, met zijn views die oplopen;
  - **reacties:** reacties vliegen in golven door het beeld, in Hanken op lichte en violette vlakken;
  - **feest:** het moment op de piek: het blok uit het logo opent op schermvullend violet en het grote getal slaat erin; uitbundig, één accent, geen confetti;
  - **samenvatting:** `samenvatting` in Trabat Semi Condensed.
- Toetsen: spatie, `→` en `↓` gaan naar het volgende moment, `←` en `↑` terug (`volgendMoment`), met `scrollIntoView({ behavior: "smooth" })`; pas verder als de beweging van het huidige moment klaar is. Na het laatste moment gaat spatie gewoon door de pagina.
- Bij reduced motion: alles direct in eindstand, geen vliegende reacties (een rustige rij).
- **Klein moment** in `Fases` bij elke afgeronde fase met resultaten: één telwerk met het eerste resultaat.

- [ ] **Step 1: Write the failing test** `wrapped.test.ts`: afgerond voorbeeld → vijf momenten in deze volgorde; met 2 reacties → zonder `"reacties"`; zonder `wrapped` → `[]`; `volgendMoment(4, 5, 1) === 4`, `volgendMoment(0, 5, -1) === 0`, `volgendMoment(2, 5, 1) === 3`.
- [ ] **Step 2:** `pnpm test` → FAIL. **Step 3:** implementeer `wrapped.ts`. **Step 4:** `pnpm test` → PASS.
- [ ] **Step 5:** Bouw de componenten; gebruik `frontend-design:frontend-design`. Lees eerst `src/components/stats/StatBlocks.tsx` en `statMotion.ts` en hergebruik het rolmechaniek.
- [ ] **Step 6:** Controleer: screenshots per moment op 1440 en 390 (`.context/tools/wrapped-*.png`), een korte opname of reeks frames van telwerk en feest; met spatie door alle vijf; reduced motion → eindstand zonder beweging.
- [ ] **Step 7:** `pnpm lint && pnpm exec tsc --noEmit && pnpm test` → schoon. Commit `Tools: Wrapped moments in the campaign update`.

### Task 9: Afronding

**Files:** Modify `README.md`.

- [ ] **Step 1:** Voeg aan `README.md` een korte sectie toe: de twee adressen, het wachtwoord van het voorbeeld (`winwin`), waar een klant staat (`src/klanten/<slug>/`, beeld in `public/klanten/<slug>/`), `pnpm controleer`, `pnpm test`, en de omgevingsvariabelen `RESEND_API_KEY`, `AKKOORD_MAIL_NAAR`.
- [ ] **Step 2:** `pnpm build && pnpm lint && pnpm test && pnpm controleer` → alles slaagt.
- [ ] **Step 3:** Loop beide pagina's van begin tot eind door op 1440 en 390, met en zonder reduced motion; zet de beste screenshots in `.context/tools/overzicht-*.png`.
- [ ] **Step 4:** Commit `Tools: README for the proposal and the campaign update`.
