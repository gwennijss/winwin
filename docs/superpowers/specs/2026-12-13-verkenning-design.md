# Verkenning: kleur, woordmerk en mark (2026-12-13)

## Waarom
De verkenning onderzoekt hoe Win Win met een scherper woordmerk en
bewegende vlakken de bestaande violette kleur kan behouden.

## Drie oorspronkelijke sporen onder `/verkenning`
De letterproeven gebruiken lokaal geïnstalleerde fonts.

1. **Kleur** (`/verkenning/kleur`): het blok opent de deur naar een violette,
   grainy, vloeiende wereld op zwart. Referentie: "TOO MUCH" (risograph-achtige
   wormvormige dithering, verticale gradient donker boven naar licht onder,
   vormen die in hoogte rekken). Kleuren: donker `#1D0F66`, main `#593CFF`,
   licht `#C9C0FF`, achtergrond zwart. Varianten naast elkaar: grof/fijn grain,
   rustig/vloeiend, het blok in zijn formaten, het blok dat opengaat, letters
   gevuld met de wereld, letters die rekken.
2. **Woordmerk** (`/verkenning/type`): WIN WIN in ~50 lokale fonts, puur als
   woordmerk. Eerst het huidige logo ter vergelijking, dan de logoletters
   zonder ronding (`SHARP` in `src/brand-deck/making.ts`). Scherp en hoekig,
   geen ronde vormen; gegroepeerd.
3. **Mark** (`/verkenning/mark`): minder (niets, stip, blokje; statisch zonder
   mark, blok alleen in beweging) of meer (~50 tekens vanuit likes/views,
   geometrisch, niet emoji).

## Niet
- Geen wijzigingen aan de bestaande pagina's, het logo of de presentatie.
- Geen nieuwe dependencies. Geen fonts in de repo (trials).

## Aanpak
In de bestaande Next-site, omdat woordmerk, blokvormen en animatie daar al
zijn en lokale fonts er laden. Figma/Paper vallen af (bewegende grain niet te
beoordelen); losse HTML zou het woordmerk opnieuw nabouwen.
