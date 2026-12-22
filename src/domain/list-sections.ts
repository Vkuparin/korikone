/** The section of the shopping list a grocery is shown under. Display only: never used to match products. */
export type ListSection =
  | "frozen"
  | "meat"
  | "dairy"
  | "produce"
  | "bakery"
  | "treats"
  | "pantry"
  | "other";

const words = (text: string) => text.trim().split(/\s+/);
/**
 * Word endings by section. A Finnish compound names its kind last, so "jauheliha" is meat,
 * "kanaliemi" is pantry and "perunalastu" is a treat. The longest ending wins, which keeps
 * "porkkana" out of "kana" and "maapähkinävoi" out of "voi".
 */
const endings: [ListSection, string[]][] = [
  [
    "frozen",
    words(
      "pakaste pakasteet pizza pizzat jäätelö jäätelöt kalapuikko kalapuikot ranskalaiset",
    ),
  ],
  [
    "meat",
    words(
      `liha lihat nakki nakit makkara makkarat lihapulla lihapullat kinkku pekoni salami
       broileri broilerin kana kanan kalkkuna kalkkunan possu porsaan naudan paisti pihvi pihvit
       filee fileet file suikale suikaleet koipi koivet kassler kala kalat lohi lohen silakka
       silakat muikku muikut siika ahven hauki katkarapu katkaravut`,
    ),
  ],
  [
    "dairy",
    words(
      `maito piimä kerma jogurtti jogurtit rahka viili juusto juustot voi margariini
       muna munat`,
    ),
  ],
  [
    "produce",
    words(
      `peruna perunat porkkana porkkanat sipuli sipulit banaani banaanit omena omenat sitruuna
       sitruunat lime limet tomaatti tomaatit kurkku kurkut paprika paprikat salaatti kaali
       inkivääri avokado avokadot appelsiini appelsiinit mandariini mandariinit päärynä päärynät
       rypäle rypäleet sieni sienet bataatti bataatit lanttu nauris purjo selleri pinaatti tilli
       persilja basilika mansikka mansikat mustikka mustikat vadelma vadelmat marja marjat
       kesäkurpitsa munakoiso kiivi kiivit mango mangot ananas meloni punajuuri punajuuret`,
    ),
  ],
  [
    "bakery",
    words(
      `leipä leivät sämpylä sämpylät pulla pullat patonki patongit rieska rieskat croissant
       croissantit korvapuusti korvapuustit piirakka piirakat kakku munkki munkit tortilla
       tortillat`,
    ),
  ],
  [
    "treats",
    words(
      `suklaa karkki karkit lastu lastut sipsi sipsit keksi keksit lakritsi salmiakki
       piparkakku piparkakut`,
    ),
  ],
  [
    "pantry",
    words(
      `pasta spagetti makaroni makaronit nuudeli nuudelit kahvi hiutale hiutaleet jauho jauhot
       riisi murska liemi kuutio kuutiot sokeri suola pippuri mauste mausteet öljy etikka ketsuppi
       sinappi kastike pesto papu pavut linssi linssit herne herneet hillo hunaja mysli murot
       säilyke pyree pähkinä pähkinät pähkinävoi kookosmaito kookoskerma hiiva leivinjauhe kaakao`,
    ),
  ],
];
// Too short to look for inside a longer word.
const whole: Record<string, ListSection> = { tee: "pantry" };

export function listSection(name: string): ListSection {
  const parts = name
    .toLocaleLowerCase("fi")
    .split(/[^\p{L}]+/u)
    .filter(Boolean);
  if (parts.some((word) => word.startsWith("pakaste"))) return "frozen";
  // The kind is normally the last word; what follows it is a brand, a flavour or a size.
  for (const word of parts.reverse()) {
    if (whole[word]) return whole[word];
    let found: ListSection | null = null;
    let length = 0;
    for (const [section, list] of endings)
      for (const ending of list)
        if (ending.length > length && word.endsWith(ending)) {
          found = section;
          length = ending.length;
        }
    if (found) return found;
  }
  return "other";
}
