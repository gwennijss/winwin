/**
 * The typefaces tried for the Win Win wordmark. They come from the fonts
 * installed on Martin's Mac (many of them trials), so this page only works
 * there: nothing is copied into the repository. Each is picked by its
 * PostScript name, so the exact weight is the one shown.
 *
 * The choice leans sharp and sure of itself: no rounded shapes, nothing
 * playful, mostly heavy weights.
 */

export type Group =
  | "Grotesk"
  | "Condensed"
  | "Breed"
  | "Inktrap & detail"
  | "Brutaal"
  | "Buitenbeentjes";

export const GROUPS: { name: Group; note: string }[] = [
  { name: "Grotesk", note: "Neutraal en zwaar, de Zwitserse lijn." },
  { name: "Condensed", note: "Smal en hoog, zoals een kop op een poster." },
  { name: "Breed", note: "Uitgerekt, plat en zelfverzekerd." },
  { name: "Inktrap & detail", note: "Een grotesk met een eigen ingreep in de vorm." },
  { name: "Brutaal", note: "Displayletters die meer schreeuwen dan praten." },
  { name: "Buitenbeentjes", note: "Mono en schreef, met een scherpe rand." },
];

export type Face = {
  /** Name as shown under the wordmark. */
  family: string;
  /** Weight or style as shown under the wordmark. */
  weight: string;
  group: Group;
  /** PostScript name of the installed font. */
  ps: string;
};

export const FACES: Face[] = [
  // Grotesk
  { group: "Grotesk", family: "Neue Haas Grotesk Display", weight: "95 Black", ps: "NeueHaasDisplay-Black" },
  { group: "Grotesk", family: "Akzidenz-Grotesk BQ", weight: "Extra Bold", ps: "AkzidenzGroteskBQ-XBold" },
  { group: "Grotesk", family: "GT America", weight: "Black", ps: "GTAmericaTrial-Bl" },
  { group: "Grotesk", family: "ABC Whyte", weight: "Super", ps: "ABCWhyteTrial-Super" },
  { group: "Grotesk", family: "TWK Lausanne", weight: "1000", ps: "TWKLausanne-1000" },
  { group: "Grotesk", family: "PP Neue Montreal", weight: "Bold", ps: "PPNeueMontreal-Bold" },
  { group: "Grotesk", family: "Basetica", weight: "Black", ps: "BaseticaTrial-Black" },
  { group: "Grotesk", family: "Alte Haas Grotesk", weight: "Bold", ps: "AlteHaasGrotesk_Bold" },
  { group: "Grotesk", family: "Neusa", weight: "Black", ps: "Neusa-Black" },
  { group: "Grotesk", family: "Telegraf", weight: "Ultra Bold", ps: "Telegraf-UltraBold" },
  { group: "Grotesk", family: "Germalt Alt", weight: "Extra Black", ps: "GermaltAlt-ExtraBlack" },

  // Condensed
  { group: "Condensed", family: "Druk", weight: "Heavy", ps: "DrukTrial-Heavy" },
  { group: "Condensed", family: "Heading Pro Ultracompressed", weight: "Black", ps: "HeadingProUltracompressedTrial-Black" },
  { group: "Condensed", family: "PP Monument Condensed", weight: "Black", ps: "PPMonumentCondensed-Black" },
  { group: "Condensed", family: "Formula Condensed", weight: "Black", ps: "FormulaCondensed-Black" },
  { group: "Condensed", family: "Refrigerator Deluxe", weight: "Heavy", ps: "RefrigeratorDeluxe-Heavy" },
  { group: "Condensed", family: "Helvetica UltraCompressed", weight: "Regular", ps: "HelveticaLT-UltraCompressed" },
  { group: "Condensed", family: "GT Flexa X-Compressed", weight: "Black", ps: "GTFlexaTrial-XCmBl" },
  { group: "Condensed", family: "Helvetica Neue Condensed", weight: "107 Extra Black", ps: "HelveticaNeueLTStd-XBlkCn" },
  { group: "Condensed", family: "Akzidenz-Grotesk BQ Condensed", weight: "Extra Bold", ps: "AkzidenzGroteskBQ-XBdCnd" },
  { group: "Condensed", family: "1797", weight: "Compressed", ps: "1797-COMPRESSED" },
  { group: "Condensed", family: "PP Right Grotesk", weight: "Compact Black", ps: "PPRightGrotesk-CompactBlack" },

  // Breed
  { group: "Breed", family: "PP Monument Extended", weight: "Black", ps: "PPMonumentExtended-Black" },
  { group: "Breed", family: "Sequel 100 Wide", weight: "96", ps: "Sequel100Wide-96" },
  { group: "Breed", family: "Heading Pro Ultrawide", weight: "Black", ps: "HeadingProUltrawideTrial-Black" },
  { group: "Breed", family: "Tactic Sans Extra Extended", weight: "Black", ps: "TacticSansExtExd-Blk" },
  { group: "Breed", family: "GT America Expanded", weight: "Black", ps: "GTAmericaTrial-ExpBl" },
  { group: "Breed", family: "Akzidenz-Grotesk BQ Extended", weight: "Bold", ps: "AkzidenzGroteskBQ-BoldExt" },
  { group: "Breed", family: "GT Flexa X-Expanded", weight: "Black", ps: "GTFlexaTrial-XExpBl" },
  { group: "Breed", family: "Yapari", weight: "Bold", ps: "YapariTrial-Bold" },
  { group: "Breed", family: "PP Right Grotesk", weight: "Spatial Black", ps: "PPRightGrotesk-SpatialBlack" },

  // Inktrap & detail
  { group: "Inktrap & detail", family: "ABC Whyte Inktrap", weight: "Super", ps: "ABCWhyteInktrapTrial-Super" },
  { group: "Inktrap & detail", family: "PP Neue Machina Inktrap", weight: "Ultrabold", ps: "PPNeueMachina-InktrapUltrabold" },
  { group: "Inktrap & detail", family: "Gosha Sans", weight: "Ultrabold", ps: "GoshaSans-Ultrabold" },
  { group: "Inktrap & detail", family: "ZT Shago", weight: "Extra Black", ps: "ZTShago-ExtraBlack" },
  { group: "Inktrap & detail", family: "GTF Opposit", weight: "Black", ps: "GTFOppositTRIAL-Black" },
  { group: "Inktrap & detail", family: "GT Pressura", weight: "Bold", ps: "GTPressuraTrial-Bd" },
  { group: "Inktrap & detail", family: "PP Fragment Glare", weight: "Extra Bold", ps: "PPFragment-GlareExtraBold" },
  { group: "Inktrap & detail", family: "PP Neue World", weight: "Semi Extended Black", ps: "PPNeueWorld-SemiExtendedBlack" },

  // Brutaal
  { group: "Brutaal", family: "Boogy Brut Poster", weight: "Black", ps: "BoogyBrutPosterTEST-Black" },
  { group: "Brutaal", family: "GTF Plakat Grotesk", weight: "Bold", ps: "GTFPlakatGroteskTRIAL-Bold" },
  { group: "Brutaal", family: "Climate Crisis", weight: "1979", ps: "ClimateCrisis-1979" },
  { group: "Brutaal", family: "TRY Fat", weight: "Black", ps: "TRYFat-Black" },
  { group: "Brutaal", family: "Gestura Display", weight: "Black", ps: "GesturaDisplayTRIAL-Black" },
  { group: "Brutaal", family: "Molot", weight: "Regular", ps: "Molot" },

  // Buitenbeentjes
  { group: "Buitenbeentjes", family: "GT America Mono", weight: "Black", ps: "GTAmericaMonoTrial-Bl" },
  { group: "Buitenbeentjes", family: "PP Fraktion Mono", weight: "Bold", ps: "PPFraktionMono-Bold" },
  { group: "Buitenbeentjes", family: "GT Sectra Display", weight: "Super", ps: "GTSectraDisplayTrial-Super" },
  { group: "Buitenbeentjes", family: "PP Editorial New", weight: "Ultrabold", ps: "PPEditorialNew-Ultrabold" },
  { group: "Buitenbeentjes", family: "PP Eiko", weight: "Heavy", ps: "PPEiko-Heavy" },
];
