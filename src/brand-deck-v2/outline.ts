export const chapters = [
  { n: "01", title: "Uitgangspunten" },
  { n: "02", title: "De basis" },
  { n: "03", title: "Beweging" },
  { n: "04", title: "Content" },
  { n: "05", title: "Social" },
  { n: "06", title: "Toepassingen" },
];

function page(id: string, chapter: number, title: string, kern: string) {
  return { id, chapter, title, kern } as const;
}

export const outline = [
  page("intro", 0, "Visuele identiteit", "Win Win Agency, december 2026."),
  page("idea", 0, "Het idee", "Het merk wint. De creator wint. Tussen de twee staat het werk."),
  page("recap", 0, "Terugblik", "De naam staat voorop. Het werk krijgt alle ruimte."),
  page("typeform", 1, "Twee woorden, één naam", "De letters krijgen gewicht en schuiven naar elkaar toe."),
  page("cover", 1, "Win Win", "Het nieuwe woordmerk op violet."),
  page("palette", 1, "De kleuren", "Inkt en papier vormen de basis. Violet verbindt het drukwerk met het bewegende licht op het scherm."),
  page("type", 1, "Typografie", "Geist voor titels, Hanken Grotesk voor tekst en labels. Edmirose geeft een of twee woorden extra nadruk."),
  page("formats", 2, "Van post tot film", "Het woordmerk opent en maakt plaats voor elk formaat."),
  page("light", 2, "Licht uit het midden", "Een lichtpunt groeit uit tot een vlak dat het woordmerk of een foto kan dragen."),
  page("work", 3, "Ruimte voor het werk", "Tussen de twee woorden verschijnt het werk van de maker."),
  page("labels", 3, "Twee soorten labels", "Edmirose zet de rubriek voorop. Hanken Grotesk geeft meer informatie bij het beeld."),
  page("onImage", 3, "Labels op beeld", "Een label benoemt de sector, de dienst of het onderwerp van een post."),
  page("templates", 3, "Eén beeld, drie formaten", "Dezelfde foto en hetzelfde label in een story, een post en een banner."),
  page("campaign", 4, "De Kuyper", "Een case in drie delen. Naam, campagne en resultaten verschijnen op de video. De cijfers zijn fictief."),
  page("stories", 4, "Stories", "Het portret en de signatuur laten twee manieren zien om de maker in beeld te brengen."),
  page("posts", 4, "Posts", "Open Call, In Focus en Real People combineren fotografie met het violette vlak."),
  page("feed", 4, "Instagram", "Het woordmerk als profielfoto, afwisselend beeld en typografie in het raster."),
  page("network", 4, "LinkedIn", "De bedrijfspagina en een bericht over de mensen achter de campagne."),
  page("letterblock", 5, "Het letterblok", "Het violette vlak met letters op een portret en een sportfoto."),
  page("posters", 5, "Affiches", "Winning en Micro Markets als tweeluik."),
  page("screen", 5, "Rasterdruk", "Het portret verschijnt in de letters van het woordmerk op violet."),
  page("book", 5, "Op papier en op je scherm", "Het woordmerk in blinddruk naast een reeks Instagramposts."),
  page("close", 5, "Win Win", "Win Win Agency."),
].map((item, i) => ({ ...item, slug: String(i + 1).padStart(2, "0") }));
