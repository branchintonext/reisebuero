// Datenmodell: Gefühle, Monate, Reise-Erlebnisse (nachgebaut, eigene Inhalte)
// Original-Pendant: WPGraphQL posts mit Taxonomien FEELING, MONTH, TYPE, WHO, COUNTRY
// und Meta-Feldern budget (USD pp) und experience_ideallength (Tage).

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

export const trips = [
  {
    slug: 'vulkan-trekking-island',
    title: 'Vulkan-Trekking auf Island',
    excerpt: 'Über schwarze Lavafelder und unter Gletscherzungen: eine Wochenstour, die dich fordert und belohnt.',
    feelings: ['challenged', 'freedom'],
    months: ['june', 'july', 'august', 'september'],
    countries: ['Island'],
    budget: 4200,
    days: 7
  },
  {
    slug: 'wolfs-wanderweg-spanien',
    title: 'Still wandern in Nordspanien',
    excerpt: 'Auf alten Pilgerpfaden durch Asturien, ohne Eile, mit Zeit für Dorfküchen und Bergpanorama.',
    feelings: ['contentment', 'revitalized'],
    months: ['may', 'june', 'september', 'october'],
    countries: ['Spanien'],
    budget: 2800,
    days: 8
  },
  {
    slug: 'wuesten-camp-jordanien',
    title: 'Wüstencamp in Jordanien',
    excerpt: 'Fernab vom Alltag: Beduinenzelte, Sternenhimmel und absolute Stille im Wadi Rum.',
    feelings: ['freedom', 'contentment'],
    months: ['march', 'april', 'october', 'november'],
    countries: ['Jordanien'],
    budget: 2600,
    days: 6
  },
  {
    slug: 'city-hopping-japan',
    title: 'City-Hopping in Japan',
    excerpt: 'Tokio, Kyoto, Osaka: Neon, Tempel, Streetfood. Perfekt, wenn der Kopf etwas anderes sehen will.',
    feelings: ['distraction', 'revitalized'],
    months: ['march', 'april', 'october', 'november'],
    countries: ['Japan'],
    budget: 5100,
    days: 10
  },
  {
    slug: 'segeln-kroatien',
    title: 'Segeltörn in Kroatien',
    excerpt: 'Eine Woche Klabautermann: Inselhüpfen mit eigenem Boot, Ankerbuchten und Abendedeck.',
    feelings: ['freedom', 'challenged'],
    months: ['june', 'july', 'august', 'september'],
    countries: ['Kroatien'],
    budget: 3200,
    days: 7
  },
  {
    slug: 'berghuette-alpen',
    title: 'Berghütten-Runde in den Alpen',
    excerpt: 'Hütte zu Hütte durch Tirol, Gipfel belohnt, Abende einfach. Abschalten inklusive.',
    feelings: ['challenged', 'revitalized', 'contentment'],
    months: ['july', 'august', 'september'],
    countries: ['Österreich'],
    budget: 2200,
    days: 5
  },
  {
    slug: 'strandidyl-malediven',
    title: 'Strandidyl auf den Malediven',
    excerpt: 'Wasserbungalow, Lagune, Nichts-tun-Programm. Für den Kopf, der nur noch Pixel sieht.',
    feelings: ['contentment', 'distraction'],
    months: ['november', 'december', 'january', 'february', 'march'],
    countries: ['Malediven'],
    budget: 6800,
    days: 8
  },
  {
    slug: 'safari-tansania',
    title: 'Safari im Norden Tansanias',
    excerpt: 'Serengeti und Ngorongoro in der kleinen Trockenzeit: Tiere satt, Staub, Lagerfeuer.',
    feelings: ['distraction', 'freedom'],
    months: ['january', 'february', 'june', 'july', 'august', 'september'],
    countries: ['Tansania'],
    budget: 5900,
    days: 9
  },
  {
    slug: 'norwegen-skigrenze',
    title: 'Huskytour in Nordnorwegen',
    excerpt: 'Eigener Schlitten, Polarlichter, minus zwanzig Grad. Kommt der Alltag nicht mit.',
    feelings: ['challenged', 'revitalized', 'freedom'],
    months: ['january', 'february', 'march', 'december'],
    countries: ['Norwegen'],
    budget: 4700,
    days: 6
  },
  {
    slug: 'roadtrip-portugal',
    title: 'Küsten-Roadtrip durch Portugal',
    excerpt: 'Von Porto zur Algarve, mit Surfbrett im Kofferraum und keinem festen Plan.',
    feelings: ['freedom', 'contentment', 'distraction'],
    months: ['april', 'may', 'june', 'september', 'october'],
    countries: ['Portugal'],
    budget: 2400,
    days: 10
  },
  {
    slug: 'tee-und-tempel-sri-lanka',
    title: 'Tee und Tempel in Sri Lanka',
    excerpt: 'Zugfahrt ins Hochland, Teeplantagen, alte Königsstädte. Langsam reisen, viel ankommen.',
    feelings: ['contentment', 'revitalized'],
    months: ['february', 'march', 'april', 'august', 'september'],
    countries: ['Sri Lanka'],
    budget: 3100,
    days: 11
  },
  {
    slug: 'marokko-medina',
    title: 'Medina-Abenteuer in Marokko',
    excerpt: 'Souks in Marrakesch, Nächte in der Sahara: überwältigend im besten Sinn.',
    feelings: ['distraction', 'challenged'],
    months: ['march', 'april', 'may', 'october', 'november'],
    countries: ['Marokko'],
    budget: 2500,
    days: 7
  }
];

// Filterlogik (Pendant zur GraphQL-Taxonomie-Filterung des Originals):
// leerer/absenter Filter = "Zeige alles".
export function filterTrips(feeling, month) {
  return trips.filter((t) => {
    const fOk = !feeling || t.feelings.includes(feeling);
    const mOk = !month || t.months.includes(month);
    return fOk && mOk;
  });
}
