# Win Win — Visuele identiteit V2

Het merk wint en de creator wint. Tussen de twee woorden krijgt het werk
ruimte. De presentatie laat zien hoe hetzelfde vlak van formaat verandert
en een foto, label, video of campagneresultaat kan dragen.

## Opbouw

De 23 pagina’s staan in `src/brand-deck-v2/outline.ts`. Ze gebruiken een
canvas van 1920 × 1080 en de gedeelde speler in `src/deck`.

| Pagina’s | Hoofdstuk | Inhoud |
| --- | --- | --- |
| 01–03 | Uitgangspunten | Introductie, het idee en een terugblik vóór de onthulling |
| 04–07 | De basis | Opbouw van het woordmerk, onthulling, kleuren en typografie |
| 08–09 | Beweging | Het vlak past zich aan het formaat aan en opent vanuit het midden |
| 10–13 | Content | Het werk tussen de woorden, labels en uitsneden voor drie formaten |
| 14–18 | Social | Videocase, stories, posts, Instagram en LinkedIn |
| 19–23 | Toepassingen | Letterblokken, affiches, rasterdruk, blinddruk en het woordmerk |

## Vorm en beweging

- Het woordmerk uit `src/components/verkenning/woordmerk/word.ts` staat in
  rust aaneengesloten. Bij formaatwissels bewegen de woorden elk als één geheel.
- Op pagina 05 begint het witte vlak op nul. Het groeit uit tot een
  vierkant en vervolgens tot een rechthoek die het woordmerk onthult.
- Violet vormt een lichtvlak met een scherpe buitenrand. Een korrelig
  verloop geeft ook de statische letterblokken en cijfers diepte. De
  kleurstalen tonen de effen basiskleuren.
- Geist is voor titels, Hanken Grotesk voor tekst en toelichting, Geist
  Mono voor microtekst. Edmirose Regular staat in kapitalen met −1%
  spatiëring voor korte, grote accenten van één of twee woorden.
- De social ontwerpen gebruiken één basis van 4 bij 5 voor de post, het
  Instagramprofiel en de strook naast het boek. De De Kuyper-case toont
  de naam, toelichting en fictieve resultaten over de campagnevideo.

## Gebruik en controle

Open `/presentatie/v2`. De pijltjes bladeren door de presentatie. Met
`G` open je het overzicht, met `F` het volledige scherm, met `P` pauzeer
of hervat je de beweging en met `R` start je de pagina opnieuw.
`/presentatie/v2/print` toont alle pagina’s met vaste beelden. De eerste
presentatie blijft bereikbaar op `/presentatie`.

De lokale fonts staan beschreven in `src/app/fonts/README.md`. Voor
klantgebruik moet de licentie van Edmirose gecontroleerd zijn. De foto’s
en de Figma-beelden staan lokaal in `public/media/v2/`. De bestandsnamen
staan in `src/brand-deck-v2/kit.tsx`. De videovoorbeelden gebruiken
`public/media/stats.mp4` en de startbeelden in `public/media/posters/`.
Deze bestanden blijven buiten de openbare repository.
