# Voorstel en campagne update (2026-12-13)

Twee tools voor Win Win: het **voorstel** voor een klant en de **campagne
update** die de resultaten laat zien. Bronnen: de call met Ron, Paul en Veerle
(13 dec), Pauls mail ("1. Online voorstel", "Online campagne update"), de
huidige pagina's op `voorstel.thewinwinagency.workers.dev` (vyvo, up-avenue) en
`updates.thewinwinagency.workers.dev` (`/booming/campagne/`,
`/mystic-garden/campagne/`), en Martins
eigen voorstel voor 986 (`nxchange-proposal`, branch
`martindeumens-design/986-product-proposal`).

Lokale kopieën (HTML en platte tekst) van de vier pagina's en het transcript
van de call staan in `.context/bronnen/`. Let op: `up.txt` (Up Avenue) is een
gecombineerde pagina, "Resultaat en voorstel": eerst de update van campagne
1, daarna het voorstel voor 2027.

## Waarom

Win Win maakt deze pagina's nu al, met een skill, als losse HTML. Inhoud en
functionaliteit zijn een goede basis, maar het ontwerp is generiek ("echt
vreselijk") en de copy wisselt per keer. Elke AI-ronde levert opnieuw een
generieke pagina op, omdat het ontwerp in elke pagina opnieuw wordt gemaakt.

Doel: pagina's die voelen als het merk en als een agency die weet wat hij
doet, en die Paul en Veerle **efficiënt vanuit hun eigen AI aansturen en
editen** (Claude of Codex). Geen CMS, geen inlogomgeving met knoppen.

De update moet voelen als Spotify Wrapped: alsof je viral bent gegaan en dit
het feest ervan is. Cijfers die oplopen, een feestmoment op de piek, reacties
die voorbijkomen. Zonder dat het afgezaagd wordt.

## Wat er volgende week staat (v1)

Presentatie aan Win Win, samen met v2 van de merkpresentatie. Afgesproken:
**één "alles"-versie van elk, met voorbeelddata**, om op vorm en verhaal te
reageren. De skill die er uit een intake een echt voorstel van maakt, komt na
die feedback.

1. **Voorstel**, "alles"-versie: elk blok dat een voorstel kan hebben staat
   erin, voor een verzonnen nieuwe klant. Met een schakelaar om dezelfde
   pagina als voorstel voor een bestaande klant te zien.
2. **Campagne update**, "alles"-versie: een afgeronde campagne in fases, met
   alle resultaten. Met een schakelaar voor de drie staten (zie onder).

Daarbij al zo gebouwd dat de skill er later alleen nog een inhoudsbestand
voor hoeft te schrijven.

## Niet in v1

- De skill zelf, en het intakeformulier dat ervoor komt.
- Koppelingen met Google Drive, TikTok of Meta. Pauls bestaande skills
  leveren straks de data aan; v1 gebruikt voorbeelddata.
- Echte betaling. Na ondertekenen staat er een knop naar een betaallink uit
  het inhoudsbestand; welke betaaldienst dat wordt is voor later.
- De creator briefs, de master tracking tool ("WinOS") en creator sourcing.
- Een live dashboard. De update is statisch.
- Eigen domein van Win Win. Dat komt met hun website, een week later.
- Live zetten. v1 wordt lokaal getoond; live gaat pas op Martins vraag.

## Wat het niet mag worden

- Generiek: kaartjes met afgeronde hoeken, Inter, iconenrijtjes. Dat is wat
  er nu staat.
- Een ontwerp dat in het inhoudsbestand zit. Als de AI layout moet schrijven,
  wordt het weer generiek.
- Een CMS of een formulier-UI om voorstellen in te klikken.
- Een update die alleen een rapport is met getallen ("tering saai").
- Copy die het gesprek terugspiegelt ("jullie vroegen", "in jullie eigen
  woorden"). **Let op:** het Vyvo-voorstel doet dit bewust met "Jullie
  vragen. Wij leveren." Dat blok blijft omdat Paul het zo gebruikt, maar de
  kop en intro worden een vakpositie, geen echo. Zie open punt 1.

## Ontwerprichting

Het **986-voorstel** is de maat: een moderne, minimale productpagina zoals
bij Apple. Eén onderwerp per sectie, weinig tekst, heel bewust ontwerp,
fade-in bij binnenkomen. Plus de vaste regels uit Martins eerdere voorstellen:

- Titels zeggen wat het is, geen slimme titels.
- Alle copy los te lezen door iemand die niet bij de call was.
- De prijs staat niet in de opening en komt laat, vóór akkoord. Alles wat in
  de prijs zit staat boven de prijs.
- Geen microtekst, geen mono-labels, geen getallenoverzichten die niemand
  leest.
- Interacties (uitklappen, aan- en uitzetten) voegen informatie toe, geen
  versiering.
- Geen vastgezette scroll-secties.
- Geen gegenereerde beelden van het product van de klant. Echt werk, en waar
  dat er niet is: referentiebeeld, gelabeld als referentie.
- Veel echt beeld: de video's van creators zijn het bewijs.

In de huisstijl van Win Win, die deze week nog wordt bijgesteld (kleur,
woordmerk, mark; zie `2026-12-13-verkenning-design.md`). Daarom: zie
"Huisstijl in één plek".

## Bouwplek

**Gekozen: in deze Win Win-site** (Next.js, Vercel).

| Aanpak | Wat het geeft | Waarom wel of niet |
| --- | --- | --- |
| **A. In deze site** (gekozen) | Logo-animatie, blokvormen, rollende cijfers en het type zijn er al. De tools volgen de huisstijl zodra die vastligt. | Ondertekenen moet worden overgenomen uit `nxchange-proposal`. |
| B. Win Win als klant in `nxchange-proposal` | Ondertekenen, mails en open-meting werken al. | Andere techniek (Vite/React Router); logo, animatie en blokken moeten worden overgezet en elke huisstijlwijziging twee keer. |
| C. Losse HTML per pagina, zoals nu | Paul kent het. | Valt af: het ontwerp zit in elke pagina, dus elke AI-ronde wordt generiek. Dat is het probleem van nu. |

## Hoe het in elkaar zit

### Een inhoudsbestand per klant

Per klant een map met één bestand per pagina:

```
src/klanten/<klant>/voorstel.ts
src/klanten/<klant>/update.ts
public/klanten/<klant>/…        beeld en video (buiten git, zoals public/media)
```

Het bestand bevat **alleen inhoud**: teksten, cijfers, hooks, prijzen,
welke blokken aan staan, verwijzingen naar beeld. Geen opmaak, geen
klassen, geen componenten. Een vast type (TypeScript) beschrijft wat erin
mag. Zo:

- kan een AI het bestand schrijven en aanpassen, en `pnpm typecheck` zegt
  of het klopt;
- kan Paul met de hand een hook herschrijven: het is een gewone tekst
  tussen aanhalingstekens;
- staat elk blok dat een voorstel kán hebben in het type, en kiest het
  bestand wat er deze keer in komt.

*Mijn keuze:* TypeScript-objecten, zoals `986.proposal.ts` in Martins
eigen tool, boven Markdown of JSON: getypeerd, dus de AI krijgt direct een
fout als een veld ontbreekt, en geen nieuwe dependency.

### Vaste teksten

Teksten die in elk voorstel of elke update terugkomen, staan één keer in
`src/klanten/_vast.ts`: hoe het advertentiemodel werkt, het creatormodel,
het benchmarkmodel, de garantie, hoe een video is opgebouwd, de intro bij
upsells ("niet verplicht, wel slim"), het team. Een inhoudsbestand kan een
vaste tekst gebruiken of per klant overschrijven.

v1 vult ze met wat er nu in de Vyvo-, Up Avenue-, Booming- en Mystic
Garden-pagina's staat, herschreven volgens de copyregels. Win Win levert
later de eigen basistekst; die gaat dan op slot.

### Huisstijl in één plek

Kleuren, type en ruimte voor beide tools komen uit één set waarden
(CSS-variabelen in een eigen stylesheet voor de tools, gevoed door de
bestaande `BRAND` en `SHADE` uit `src/components/labels/palette.ts` en de
Trabat- en Hanken-fonts uit `src/app/fonts.ts`). Als de verkenning een
nieuwe kleur of een nieuw woordmerk oplevert, verandert alleen die set en
de lockup, niet de secties.

Rollen van het type (uit de merkpresentatie): Trabat Condensed voor
cijfers en korte labels, Trabat Semi Condensed voor titels, Hanken Grotesk
voor lopende tekst.

### Adressen

- `/voorstel/<klant>`
- `/update/<klant>`

Gelijk aan de huidige opbouw (`voorstel.…/vyvo/`, `updates.…/booming/`),
zodat ze later op Win Wins eigen domein als subdomein kunnen komen met een
eenvoudige doorverwijzing. De voorbeelden van v1 heten
`/voorstel/voorbeeld` en `/update/voorbeeld`.

### Wachtwoord per klant

De site staat nu achter één wachtwoord (`SITE_PASSWORD`, `src/proxy.ts`).
Voor deze pagina's moet het **per klant** zijn, anders ziet de ene klant de
prijzen van de andere.

- `/voorstel/<klant>` en `/update/<klant>` vallen niet onder het
  sitewachtwoord, maar onder het wachtwoord van die klant.
- Het inhoudsbestand bevat geen wachtwoord, alleen een digest ervan, net
  als het cookie nu (`tokenFor`). De skill maakt later wachtwoord en digest
  aan.
- Eén poortpagina in de stijl van de site, met de naam van de klant erop.
- Een klant die voorstel en update heeft, gebruikt hetzelfde wachtwoord.
- Met het sitewachtwoord (Win Win zelf) kom je overal in.

### De bumper

Een korte intro-animatie bij het openen, zoals de preloader van de
Cheatcode-site (`~/conductor/workspaces/cheatcode-website/macau/src/components/global/Preloader.tsx`:
een paar regels die na elkaar verschijnen, één keer per sessie, over te
slaan, daarna een event waarop de opening start). Voor Win Win:
het Win Win-logo (de bestaande animatie uit `src/components/winwin-logo`)
gevolgd door "Win Win × <klant>". Eén keer per bezoek, over te slaan met
een klik of toets, uit bij `prefers-reduced-motion`. Paul vroeg erom.

## Het voorstel

Volgorde (van boven naar beneden). Blokken met *optioneel* kan het
inhoudsbestand uitzetten.

1. **Bumper.**
2. **Opening**: klant × Win Win, de campagne in één regel, de kanalen, en
   drie of vier kerncijfers (creators, video's, gegarandeerde views,
   looptijd). Geen prijs.
3. **Het moment**: het verhaal van het merk en waarom nu. Kort.
4. **Wat jullie willen bereiken, en hoe wij het doen** *(optioneel)*: doel
   tegenover aanpak, zoals het Vyvo-blok.
5. **Hoe het werkt**: de vaste uitleg van de modellen: creators (curatie
   uit eigen community), advertising (dynamisch, budget naar de winnaars,
   retargeting), benchmark (wat we meten en waartegen). Kort zichtbaar,
   uitleg uitklapbaar.
6. **De opbouw**: fases of maanden (de "drietrapsraket"), elk met wat er
   gebeurt.
7. **De matrix** *(optioneel)*: persona's tegenover formats, met een
   voorbeeldhook per cel. Als voorbeeld gelabeld.
8. **Wat je krijgt**: de onderdelen, en de garantie met een concreet
   bedrag of gevolg.
9. **Eerder werk en het team**, samen in één sectie.
   - *Nieuwe klant*: video's van andere klanten.
   - *Bestaande klant*: wat we samen maakten, met de belangrijkste
     resultaten uit de vorige update en een link ernaar.
10. **Upsells** *(optioneel)*: zie onder.
11. **Prijsopgave**: één prijs, verdeling per maand of fase, wat erin zit.
    Het totaal volgt de upsells die de klant aanzet.
12. **Wat er daarna staat**: wat de klant overhoudt na de campagne.
13. **Akkoord**: ondertekenen en betalen, zie onder.

### Upsells

Twee soorten, uit de call:
- **Advertising** (Paul): toevoegingen aan de ad sets, zoals clipping en
  extra hookvarianten.
- **Rechten** (Veerle): buyout van de content, per kanaal en looptijd.

*Mijn keuze:* een upsell is een schakelaar met één prijs, óf een keuze uit
een paar varianten met elk een eigen prijs (bij rechten bijvoorbeeld 3, 6 of
12 maanden op eigen kanalen, of ook in ads). De gekozen variant gaat mee in
het totaal en in de getekende voorwaarden. Welke varianten en prijzen er
echt zijn, levert Veerle aan.

Elke upsell in het inhoudsbestand staat op `gekozen` of niet:
- gekozen in de intake → staat in "Wat je krijgt" en in de prijs, als
  gegeven, zonder upsell-taal;
- niet gekozen → staat bij Upsells, met prijs en een schakelaar. Zet de
  klant hem aan, dan loopt het totaal mee en gaat hij mee in het akkoord.

De regels die bepalen wat gekozen is ("als ze in de intake X zeggen, dan …"),
levert Win Win aan; die horen bij de skill, niet bij v1.

### Akkoord en betalen

Overgenomen uit `nxchange-proposal` (`api.accept.ts`, `acceptance.ts`,
`b986/sign.tsx`): naam, e-mail, handtekening, een hash van de exacte
voorwaarden en gekozen upsells, en server-side tijd, IP en browser. Na
ondertekenen:
- een bevestiging op de pagina, met wat er nu gebeurt;
- een mail naar Win Win en een kopie naar de ondertekenaar (Resend, alleen
  als de sleutel is ingesteld; anders alleen een log);
- een knop "Betalen" naar de betaallink uit het inhoudsbestand, als die er
  is.

In v1 staat het voorbeeld in testmodus: er gaat niets naar een klant.

*Mijn keuze:* in v1 wordt het akkoord niet op de server bewaard. De mail is
het bewijs (zoals nu in `nxchange-proposal`), en de pagina onthoudt op dat
apparaat (`localStorage`) dat er getekend is, zodat de klant na herladen de
bevestiging en de betaalknop ziet. Echt bewaren, zodat tekenen op elk
apparaat zichtbaar is en een tweede keer tekenen niet kan, komt met de
skill, en vraagt dan opslag. De open-meting, het dagrapport en de
ntfy-melding uit `nxchange-proposal` gaan niet mee in v1.

## De campagne update

Eén pagina per klant die met de campagne meegroeit. De staat staat in het
inhoudsbestand:

| Staat | Voorbeeld nu | Wat er open staat |
| --- | --- | --- |
| **Live** | Booming | Verhaal, strategie, angles en hooks, hoe we het deden, alle content. Nog geen cijfers. |
| **Per fase** | Mystic Garden | Elke fase met eigen resultaat en content; de fase die loopt bovenaan als "nu live". |
| **Afgerond** | Up Avenue | Alle resultaten, reacties, wat we leerden; eventueel door naar het voorstel. |

Volgorde voor "afgerond":

1. **Bumper.**
2. **Wrapped**: vier of vijf schermvullende momenten die je doorscrollt:
   - het grote getal dat oploopt (targeted views), met hoeveel procent van
     de garantie;
   - de beste video, groot, met zijn cijfer;
   - reacties die voorbijvliegen;
   - het feestmoment op de piek;
   - één regel die het samenvat.
   Werkt op telefoon en laptop, ook als Paul hem in een meeting laat zien.

   *Mijn keuze:* gewone schermvullende secties waar je langs scrollt, geen
   vastgezette scroll en geen tik-door-story. Elk moment speelt zijn
   beweging als het in beeld komt. In een meeting gaan spatie en de
   pijltjes naar het volgende moment, en de beweging is dan klaar voordat
   je verder kunt. De kleine momenten per fase werken hetzelfde.
3. **De resultaten**: de cijfers met een korte uitleg en de benchmark
   ("gangbaar is 25 tot 35%").
4. **De content**: alle video's, per creator met angle en links naar de
   posts.
5. **Wat kijkers zeggen**: de reacties bij de video's.
6. **De strategie**: vaste tekst plus de angles en hooks van deze
   campagne, en hoe een video is opgebouwd.
7. **Wat we leerden**: per learning een cijfer en twee zinnen.
8. **Bron**: waar de cijfers vandaan komen.
9. **Door naar het voorstel** *(optioneel)*: link naar `/voorstel/<klant>`.

Bij "per fase" komen de fases met hun eigen resultaat en content in plaats
van 3 tot 5, en een klein Wrapped-moment per afgeronde fase. Bij "live" valt
Wrapped weg en opent de pagina met de content.

### Reacties

Als data, niet als screenshots: tekst, naam of handle, platform, bij welke
video, eventueel het aantal likes. Dan kunnen ze in de huisstijl
voorbijvliegen. Paul maakt nu screenshots; die kunnen er ook nog in.

### Wrapped-beweging

Gebouwd op wat er al is: de rollende cijfers en de blokken die van formaat
wisselen uit `src/components/stats/StatBlocks.tsx`, de easing uit
`src/components/winwin-logo/motion.ts`. Grote vlakken krijgen meer tijd dan
labels; tekst wacht op zijn vlak. Het feestmoment mag uitbundig, met één
accent per compositie, en zonder confetti-cliché.

## Voorbeelddata

Verzonnen klant, op basis van de echte pagina's, zonder echte prijzen of
namen van andere klanten. Beeld: de campagnebeelden die al in
`public/media` staan (posts, photos, stills); waar die ontbreken een
neutrale plek met "beeld".

## Wat aan de bouwer is

- De precieze vorm van de typen, zolang alles uit deze lijst erin past.
- Hoe de poort het wachtwoord per klant controleert en onthoudt.
- Hoe de schakelaars voor de staten en nieuw/bestaand in v1 zichtbaar
  zijn (alleen in het voorbeeld, niet in een echte klantpagina).
- Animatie in detail, binnen de regels hierboven.
- Welke stukken van `nxchange-proposal` letterlijk worden overgenomen.

## Open punten voor Win Win

1. Blijft "Jullie vragen. Wij leveren." met de citaten van de klant? Het
   werkt, maar het spiegelt het gesprek.
2. De basistekst voor de vaste stukken (modellen, garantie, upsell-intro).
3. De regels voor upsells uit de intake.
4. Welke betaaldienst.
