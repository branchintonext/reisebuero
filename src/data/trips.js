// Datenmodell: Gefühle, Monate, Reise-Erlebnisse (nachgebaut, eigene Inhalte)
// Original-Pendant: WPGraphQL posts mit Taxonomien FEELING, MONTH, TYPE, WHO, WHAT, COUNTRY
// und Meta-Feldern budget (EUR pp) und experience_ideallength (Tage) + MENU_ORDER-Sortierung.

export const feelings = [
  { slug: 'challenged', label: 'Gefordert' },
  { slug: 'contentment', label: 'Gelassenheit' },
  { slug: 'distraction', label: 'Ablenkung' },
  { slug: 'freedom', label: 'Freiheit' },
  { slug: 'revitalized', label: 'Neu belebt' }
];

export const months = [
  { slug: 'january', label: 'Januar' },
  { slug: 'february', label: 'Februar' },
  { slug: 'march', label: 'März' },
  { slug: 'april', label: 'April' },
  { slug: 'may', label: 'Mai' },
  { slug: 'june', label: 'Juni' },
  { slug: 'july', label: 'Juli' },
  { slug: 'august', label: 'August' },
  { slug: 'september', label: 'September' },
  { slug: 'october', label: 'Oktober' },
  { slug: 'november', label: 'November' },
  { slug: 'december', label: 'Dezember' }
];

export const who = [
  { slug: 'couples', label: 'Paare' },
  { slug: 'family', label: 'Familien' },
  { slug: 'solo', label: 'Solo' },
  { slug: 'group', label: 'Gruppen' }
];

export const what = [
  { slug: 'adventure', label: 'Abenteuer' },
  { slug: 'beach', label: 'Strand' },
  { slug: 'safari', label: 'Safari' },
  { slug: 'food', label: 'Essen' },
  { slug: 'slow', label: 'Slow Travel' },
  { slug: 'train', label: 'Bahnreise' },
  { slug: 'city', label: 'Städtereise' },
  { slug: 'roadtrip', label: 'Roadtrip' }
];

// Budget-Stufen (EUR p. P.), Pendant zu budgetMin/budgetMax im Original
export const budgets = [
  { slug: 'b2500', label: 'bis 2.500 €', max: 2500 },
  { slug: 'b5000', label: 'bis 5.000 €', max: 5000 },
  { slug: 'b999999', label: 'alle Budgets', max: 999999 }
];

// Dauer-Stufen (Tage), Pendant zu durationMin/durationMax im Original
export const durations = [
  { slug: 'd7', label: 'bis 7 Tage', max: 7 },
  { slug: 'd10', label: 'bis 10 Tage', max: 10 },
  { slug: 'd1000', label: 'jede Dauer', max: 1000 }
];

export const countries = [
  { slug: 'island', label: 'Island' },
  { slug: 'spanien', label: 'Spanien' },
  { slug: 'jordanien', label: 'Jordanien' },
  { slug: 'japan', label: 'Japan' },
  { slug: 'kroatien', label: 'Kroatien' },
  { slug: 'oesterreich', label: 'Österreich' },
  { slug: 'malediven', label: 'Malediven' },
  { slug: 'tansania', label: 'Tansania' },
  { slug: 'norwegen', label: 'Norwegen' },
  { slug: 'portugal', label: 'Portugal' },
  { slug: 'sri-lanka', label: 'Sri Lanka' },
  { slug: 'marokko', label: 'Marokko' }
];

export const trips = [
  {
    slug: 'vulkan-trekking-island',
    title: 'Vulkan-Trekking auf Island',
    excerpt: 'Über schwarze Lavafelder und unter Gletscherzungen: eine Wochenstour, die dich fordert und belohnt.',
    longText:
      'Sechs Etappen führen vom Reykjanes-Gebiet ins Hochland: vorbei an dampfenden Fumarolen, über Mooslavafelder und bis an die Abbrüche des Vatnajökull. Unterkünfte sind gemischte Berghütten und zwei Nächte Boutique-Hotel in Reykjavík. Gute Grundkondition, keine technische Erfahrung nötig.',
    feelings: ['challenged', 'freedom'],
    months: ['june', 'july', 'august', 'september'],
    who: ['couples', 'solo', 'group'],
    what: ['adventure'],
    countries: ['Island'],
    countrySlugs: ['island'],
    budget: 4200,
    days: 7,
    order: 10
  },
  {
    slug: 'wolfs-wanderweg-spanien',
    title: 'Still wandern in Nordspanien',
    excerpt: 'Auf alten Pilgerpfaden durch Asturien, ohne Eile, mit Zeit für Dorfküchen und Bergpanorama.',
    longText:
      'Der ursprüngliche Camino del Salvador ist die stillste der Jakobsrouten: acht Tage über die Pässe der Kantabrischen Kordillere, jeden Abend ein Dorf, eine Mesón, ein Menü del día. Gepäcktransfer inklusive, du läufst nur mit Tagesrucksack.',
    feelings: ['contentment', 'revitalized'],
    months: ['may', 'june', 'september', 'october'],
    who: ['couples', 'solo'],
    what: ['slow', 'food'],
    countries: ['Spanien'],
    countrySlugs: ['spanien'],
    budget: 2800,
    days: 8,
    order: 20
  },
  {
    slug: 'wuesten-camp-jordanien',
    title: 'Wüstencamp in Jordanien',
    excerpt: 'Fernab vom Alltag: Beduinenzelte, Sternenhimmel und absolute Stille im Wadi Rum.',
    longText:
      'Zwei Nächte im Privatcamp mitten im roten Sandstein, eine geführte Jeep-Tagestour zu Felszeichnungen, abends Teppich, Tee und Geschichten der beduinischen Gastgeber. Danach zwei Tage Petra in aller Ruhe, mit Frühzugang vor den Touristenströmen.',
    feelings: ['freedom', 'contentment'],
    months: ['march', 'april', 'october', 'november'],
    who: ['couples', 'family', 'solo'],
    what: ['slow'],
    countries: ['Jordanien'],
    countrySlugs: ['jordanien'],
    budget: 2600,
    days: 6,
    order: 30
  },
  {
    slug: 'city-hopping-japan',
    title: 'City-Hopping in Japan',
    excerpt: 'Tokio, Kyoto, Osaka: Neon, Tempel, Streetfood. Perfekt, wenn der Kopf etwas anderes sehen will.',
    longText:
      'Zehn Tage im Shinkansen-Rhythmus: drei Nächte Tokio (Shibuya, Yanaka, Tsukiji), drei Nächte Kyoto (Bambushain, Gion, Fushimi Inari), zwei Nächte Osaka für die Küche. Alles per Rail Pass, Unterkünfte von Bezirk zu Bezirk zusammengestellt.',
    feelings: ['distraction', 'revitalized'],
    months: ['march', 'april', 'october', 'november'],
    who: ['couples', 'solo', 'group'],
    what: ['city', 'food', 'train'],
    countries: ['Japan'],
    countrySlugs: ['japan'],
    budget: 5100,
    days: 10,
    order: 40
  },
  {
    slug: 'segeln-kroatien',
    title: 'Segeltörn in Kroatien',
    excerpt: 'Eine Woche Klabautermann: Inselhüpfen mit eigenem Boot, Ankerbuchten und Abendedeck.',
    longText:
      'Skipper-Törn ab Split über Hvar, Vis und Korčula: mittlere Etappen von vier bis fünf Seemeilen, jeden Nachmittag Zeit zum Schwimmen, jeden Abend eine neue Konoba. Segelkenntnisse nicht nötig, dein Skipper erklärt alles. Zwei Kabinen, maximal vier Gäste.',
    feelings: ['freedom', 'challenged'],
    months: ['june', 'july', 'august', 'september'],
    who: ['couples', 'group', 'family'],
    what: ['adventure', 'beach'],
    countries: ['Kroatien'],
    countrySlugs: ['kroatien'],
    budget: 3200,
    days: 7,
    order: 50
  },
  {
    slug: 'berghuette-alpen',
    title: 'Berghütten-Runde in den Alpen',
    excerpt: 'Hütte zu Hütte durch Tirol, Gipfel belohnt, Abende einfach. Abschalten inklusive.',
    longText:
      'Fünf Tage, vier Hütten, ein 2.500er-Gipfel als krönender Abschluss: die klassische Tiroler Hüttenrunde ohne Technik, aber mit Herzstück. Gepäck wird zur Zielhütte transportiert, du wanderst mit Tagesgepäck. Halbpension mit Frühstücksbuffet inklusive.',
    feelings: ['challenged', 'revitalized', 'contentment'],
    months: ['july', 'august', 'september'],
    who: ['couples', 'solo', 'group'],
    what: ['adventure', 'slow'],
    countries: ['Österreich'],
    countrySlugs: ['oesterreich'],
    budget: 2200,
    days: 5,
    order: 60
  },
  {
    slug: 'strandidyl-malediven',
    title: 'Strandidyl auf den Malediven',
    excerpt: 'Wasserbungalow, Lagune, Nichts-tun-Programm. Für den Kopf, der nur noch Pixel sieht.',
    longText:
      'Acht Nächte in einem Wasserbungalow mit direktem Lagunenzugang: Schnorchelausflug zur Hausriffkante am Morgen, nachmittags Spa oder Hängematte, abends Sandbank-Dinner mit Fisch vom Grill. Inklusive Halbpension und Katamaran-Transfer.',
    feelings: ['contentment', 'distraction'],
    months: ['november', 'december', 'january', 'february', 'march'],
    who: ['couples'],
    what: ['beach'],
    countries: ['Malediven'],
    countrySlugs: ['malediven'],
    budget: 6800,
    days: 8,
    order: 70
  },
  {
    slug: 'safari-tansania',
    title: 'Safari im Norden Tansanias',
    excerpt: 'Serengeti und Ngorongoro in der kleinen Trockenzeit: Tiere satt, Staub, Lagerfeuer.',
    longText:
      'Neun Tage Nordroute: Tarangire, zentraler Serengeti-Korridor, zwei Nächte auf dem Kraterrand des Ngorongoro. Mobile Tented Camps mit echtem Expeditionsgefühl, deutschsprachiger Guide, Pirschfahrten zu Sonnenauf- und Sonnenuntergang.',
    feelings: ['distraction', 'freedom'],
    months: ['january', 'february', 'june', 'july', 'august', 'september'],
    who: ['couples', 'family', 'group'],
    what: ['safari'],
    countries: ['Tansania'],
    countrySlugs: ['tansania'],
    budget: 5900,
    days: 9,
    order: 80
  },
  {
    slug: 'norwegen-skigrenze',
    title: 'Huskytour in Nordnorwegen',
    excerpt: 'Eigener Schlitten, Polarlichter, minus zwanzig Grad. Kommt der Alltag nicht mit.',
    longText:
      'Sechs Tage bei Alta: zwei Tage Musher-Schulung mit eigenem Gespann, dann drei Etappen durch die Finnmark-Berge mit Übernachtung in Wildnishütten. Polarlichtwahrscheinlichkeit im Februar bei über 80 Prozent. Sauna im Basiscamp inklusive.',
    feelings: ['challenged', 'revitalized', 'freedom'],
    months: ['january', 'february', 'march', 'december'],
    who: ['solo', 'couples', 'group'],
    what: ['adventure'],
    countries: ['Norwegen'],
    countrySlugs: ['norwegen'],
    budget: 4700,
    days: 6,
    order: 90
  },
  {
    slug: 'roadtrip-portugal',
    title: 'Küsten-Roadtrip durch Portugal',
    excerpt: 'Von Porto zur Algarve, mit Surfbrett im Kofferraum und keinem festen Plan.',
    longText:
      'Zehn Tage Küstenlinie von Nord nach Süd: Start in Porto mit Portweinkeller-Tour, dann Nazaré, ein Lissabon-Zwischenstopp, über die Costa Vicentina mit Surfstopps bis in die Algarve. Mietwagen mit Dachbox fürs Brett, Boutique-Guesthouses entlang der Route.',
    feelings: ['freedom', 'contentment', 'distraction'],
    months: ['april', 'may', 'june', 'september', 'october'],
    who: ['couples', 'solo', 'group', 'family'],
    what: ['roadtrip', 'beach', 'food'],
    countries: ['Portugal'],
    countrySlugs: ['portugal'],
    budget: 2400,
    days: 10,
    order: 100
  },
  {
    slug: 'tee-und-tempel-sri-lanka',
    title: 'Tee und Tempel in Sri Lanka',
    excerpt: 'Zugfahrt ins Hochland, Teeplantagen, alte Königsstädte. Langsam reisen, viel ankommen.',
    longText:
      'Elf Tage von Colombo über Kandy und Sigiriya ins Hochland: die berühmte Zugstrecke nach Ella, Teeplantagen-Übernachtung mit Pflücksession, Kandy-Tempel am Poya-Tag. Alles mit Privatfahrer, der auch die Lücken zwischen den Highlights füllt.',
    feelings: ['contentment', 'revitalized'],
    months: ['february', 'march', 'april', 'august', 'september'],
    who: ['couples', 'family', 'solo'],
    what: ['train', 'slow', 'food'],
    countries: ['Sri Lanka'],
    countrySlugs: ['sri-lanka'],
    budget: 3100,
    days: 11,
    order: 110
  },
  {
    slug: 'marokko-medina',
    title: 'Medina-Abenteuer in Marokko',
    excerpt: 'Souks in Marrakesch, Nächte in der Sahara: überwältigend im besten Sinn.',
    longText:
      'Sieben Tage Marokko: drei Nächte in einer Medina-Riad mit Kochkurs im Gewürzsouk, dann Fahrt über den Atlas zu einer Wüstennacht im Erg Chebbi. Abschluss in Essaouira am Atlantik. Riads und Camp handverlesen, deutschsprachige Guides vor Ort.',
    feelings: ['distraction', 'challenged'],
    months: ['march', 'april', 'may', 'october', 'november'],
    who: ['couples', 'solo', 'group'],
    what: ['food', 'adventure', 'city'],
    countries: ['Marokko'],
    countrySlugs: ['marokko'],
    budget: 2500,
    days: 7,
    order: 120
  }
];

// Filterlogik (Pendant zur GraphQL-Filterung des Originals):
// leerer/absenter Filter = "Zeige alles".
export function filterTrips(opts = {}) {
  return trips.filter((t) => {
    const fOk = !opts.feeling || t.feelings.includes(opts.feeling);
    const mOk = !opts.month || t.months.includes(opts.month);
    const q = (opts.q || '').trim().toLowerCase();
    const sOk = !q || [t.title, t.excerpt, t.countries.join(' ')].join(' ').toLowerCase().includes(q);
    const wOk = !opts.who || t.who.includes(opts.who);
    const waOk = !opts.what || t.what.includes(opts.what);
    const cOk = !opts.country || t.countrySlugs.includes(opts.country);
    const bOk = opts.budgetMax == null || t.budget <= opts.budgetMax;
    const dOk = opts.durationMax == null || t.days <= opts.durationMax;
    return fOk && mOk && sOk && wOk && waOk && cOk && bOk && dOk;
  });
}
