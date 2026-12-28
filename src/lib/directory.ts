/**
 * Sezioni "elenco" leggere (matrimoni, by night): schede compilate dalla redazione
 * con informazioni pubbliche, che i gestori possono completare aderendo.
 */
import wedding from '../data/wedding.json';
import nightlife from '../data/nightlife.json';
import type { Lang } from './i18n';

type L3 = Record<Lang, string>;
export interface DirItem { slug: string; name: string; kind: string; town: string; group: string; site: string; desc: L3 }
export type DirKey = 'wedding' | 'nightlife';
interface Block { key: string; label: L3; match: (i: DirItem) => boolean }
export interface DirConfig {
  items: DirItem[];
  eyebrow: L3;
  title: L3;
  intro: (n: number) => L3;
  kinds: Record<string, L3>;
  blocks: Block[];
  image: string;
  seo: Record<Lang, { t: string; d: string }>;
  itemTitle: (i: DirItem, kind: string) => L3;
  cta: L3;
  owner: L3;
  claimBody: L3;
  verify: L3;
  more: L3;
}

const zone = (g: string): L3 => ({
  positano: { it: "Positano e Praiano", de: "Positano und Praiano", en: "Positano and Praiano" },
  amalfi: { it: "Amalfi e Costiera", de: "Amalfi und die Küste", en: "Amalfi and the coast" },
  ravello: { it: "Ravello", de: "Ravello", en: "Ravello" },
  piste: { it: 'Sulle piste', de: 'Auf der Piste', en: 'On the slopes' },
  centro: { it: 'In paese', de: 'Im Ort', en: 'In town' },
}[g] ?? { it: g, de: g, en: g });
export const zoneLabel = (g: string, lang: Lang) => zone(g)[lang];

export const DIR: Record<DirKey, DirConfig> = {
  wedding: {
    items: wedding as DirItem[],
    eyebrow: { it: 'Wedding in Costiera Amalfitana', de: 'Wedding an der Amalfiküste', en: 'Wedding on the Amalfi Coast' },
    title: {it: "Sposarsi in Costiera Amalfitana, tra terrazze sul mare e giardini sospesi.", de: "Heiraten an der Amalfiküste, zwischen Terrassen über dem Meer und hängenden Gärten.", en: "Getting married on the Amalfi Coast, among terraces over the sea and hanging gardens."},
    intro: (n) => ({
      it: `${n} indirizzi tra Positano, Praiano, Amalfi, Ravello e Vietri: grandi alberghi, ville storiche, giardini e le sedi comunali per il rito civile. Per ognuno trovi dove si trova, quanti invitati accoglie e il collegamento diretto al sito.`,
      de: `${n} Adressen zwischen Positano, Praiano, Amalfi, Ravello und Vietri: Grandhotels, historische Villen, Gärten und die Orte der standesamtlichen Trauung. Zu jeder Adresse gibt es Lage, Gästezahl und den direkten Link zur Website.`,
      en: `${n} addresses across Positano, Praiano, Amalfi, Ravello and Vietri: grand hotels, historic villas, gardens and the town hall venues for civil ceremonies. For each you'll find where it is, how many guests it takes and a direct link to its website.`,
    }),
    kinds: {
      location: { it: 'Location', de: 'Location', en: 'Venue' },
      civile: { it: 'Rito civile', de: 'Standesamt', en: 'Civil ceremony' },
      planner: { it: 'Wedding planner', de: 'Hochzeitsplaner', en: 'Wedding planner' },
    },
    blocks: [
      ...['positano', 'amalfi', 'ravello'].map((g) => ({ key: g, label: zone(g), match: (i: DirItem) => i.kind !== 'planner' && i.group === g })),
      { key: 'planner', label: { it: 'Wedding planner', de: 'Hochzeitsplaner', en: 'Wedding planners' }, match: (i: DirItem) => i.kind === 'planner' },
    ],
    image: '/img/loc-ravello.jpg',
    seo: {
      it: { t: "Matrimonio in Costiera Amalfitana: ville, hotel e rito civile", d: "Ville, grandi alberghi, giardini e rito civile per sposarsi in Costiera Amalfitana: Positano, Praiano, Amalfi, Ravello, Maiori e Vietri sul Mare." },
      de: { t: "Heiraten an der Amalfiküste: Villen, Hotels und Standesamt", d: "Villen, Grandhotels, Gärten und standesamtliche Trauung für die Hochzeit an der Amalfiküste: Positano, Praiano, Amalfi, Ravello, Maiori und Vietri sul Mare." },
      en: { t: "Amalfi Coast weddings: villas, hotels and civil ceremonies", d: "Villas, grand hotels, gardens and civil ceremonies for getting married on the Amalfi Coast: Positano, Praiano, Amalfi, Ravello, Maiori and Vietri sul Mare." },
    },
    itemTitle: (i, k) => ({
      it: `${i.name}, ${k.toLowerCase()} per matrimoni a ${i.town}`,
      de: `${i.name}, ${k} für Hochzeiten in ${i.town}`,
      en: `${i.name}, wedding ${k.toLowerCase()} in ${i.town}`,
    }),
    cta: { it: 'Contatta e richiedi disponibilità', de: 'Kontakt und Verfügbarkeit', en: 'Contact and check availability' },
    owner: { it: 'Siete voi?', de: 'Ist das Ihr Betrieb?', en: 'Is this your business?' },
    claimBody: {
      it: 'Le schede di questa pagina sono compilate dalla redazione con informazioni pubbliche. Completando la scheda aggiungete foto, testi vostri in italiano, tedesco e inglese, capienza, pacchetti e richieste di disponibilità che arrivano direttamente a voi, senza commissioni.',
      de: 'Die Einträge auf dieser Seite hat die Redaktion aus öffentlichen Informationen erstellt. Wenn Sie Ihren Eintrag vervollständigen, kommen Fotos, eigene Texte auf Deutsch, Italienisch und Englisch, Kapazität, Pakete und Anfragen hinzu, die direkt bei Ihnen ankommen, ohne Provision.',
      en: 'The listings on this page are compiled by our editors from public information. By completing your listing you add photos, your own texts in English, Italian and German, capacity, packages and availability requests that come straight to you, commission-free.',
    },
    verify: { it: 'Disponibilità, capienze, riti ammessi e condizioni cambiano di anno in anno: verificali sempre direttamente con la location, il Comune o la planner.', de: 'Verfügbarkeit, Kapazitäten, mögliche Trauungsformen und Bedingungen ändern sich von Jahr zu Jahr: immer direkt bei der Location, der Gemeinde oder der Planerin prüfen.', en: 'Availability, capacity, permitted ceremonies and terms change from year to year: always check directly with the venue, the town hall or the planner.' },
    more: {it: "Altri indirizzi per sposarsi in Costiera", de: "Weitere Hochzeitsadressen an der Amalfiküste", en: "More Amalfi Coast wedding addresses"},
  },
  nightlife: {
    items: nightlife as DirItem[],
    eyebrow: { it: 'Après-ski a Campiglio', de: 'Après-Ski in Campiglio', en: 'Après-ski in Campiglio' },
    title: { it: 'Dopo lo sci a Campiglio, dal Grostè alla piazza.', de: 'Nach dem Skifahren in Campiglio, vom Grostè bis zum Dorfplatz.', en: 'After skiing in Campiglio, from the Grostè to the square.' },
    intro: (n) => ({
      it: `${n} indirizzi per il dopo sci: rifugi e chalet sulle piste per l'ultima sosta al sole, bar e cocktail bar in paese per l'aperitivo e i locali per la sera. Orari e serate cambiano spesso: prima di andare controlla sul sito o sui social del locale.`,
      de: `${n} Adressen für nach dem Skifahren: Hütten und Chalets auf der Piste für die letzte Pause in der Sonne, Bars und Cocktailbars im Ort für den Aperitif und Lokale für den Abend. Zeiten und Programm ändern sich oft: vorher auf der Website oder in den sozialen Medien des Lokals nachsehen.`,
      en: `${n} places for after skiing: huts and chalets on the slopes for a last stop in the sun, bars and cocktail bars in town for aperitivo, and venues for the night. Hours and line-ups change often: check the venue's website or social media before you go.`,
    }),
    kinds: {
      rifugio: { it: 'Rifugio', de: 'Hütte', en: 'Mountain hut' },
      chalet: { it: 'Chalet sulle piste', de: 'Chalet an der Piste', en: 'On-slope chalet' },
      bar: { it: 'Bar', de: 'Bar', en: 'Bar' },
      hotel: { it: "Bar d'albergo", de: 'Hotelbar', en: 'Hotel bar' },
      cocktail: { it: 'Cocktail bar', de: 'Cocktailbar', en: 'Cocktail bar' },
      wine: { it: 'Wine bar', de: 'Weinbar', en: 'Wine bar' },
      club: { it: 'Club', de: 'Club', en: 'Club' },
      discoteca: { it: 'Discoteca', de: 'Diskothek', en: 'Nightclub' },
      live: { it: 'Musica dal vivo', de: 'Livemusik', en: 'Live music' },
    },
    blocks: ['piste', 'centro'].map((g) => ({ key: g, label: zone(g), match: (i: DirItem) => i.group === g })),
    image: '/img/xp-groste.jpg',
    seo: {
      it: { t: 'Après-ski a Campiglio: rifugi, bar e locali', d: "Dove fare après-ski a Madonna di Campiglio: rifugi e bar ai piedi delle piste del Grostè e dello Spinale, bar storici e pub in centro." },
      de: { t: 'Après-Ski in Campiglio: Hütten, Bars und Lokale', d: "Après-Ski in Madonna di Campiglio: Hütten und Bars an den Pisten von Grostè und Spinale, historische Bars und Pubs im Ortszentrum." },
      en: { t: 'Après-ski in Campiglio: huts, bars and nightlife', d: "Where to après-ski in Madonna di Campiglio: huts and bars by the Grostè and Spinale runs, historic bars and pubs in town." },
    },
    itemTitle: (i, k) => ({
      it: `${i.name}, ${k.toLowerCase()} per l'après-ski a ${i.town}`,
      de: `${i.name}, ${k} fürs Après-Ski in ${i.town}`,
      en: `${i.name}, après-ski ${k.toLowerCase()} in ${i.town}`,
    }),
    cta: { it: 'Sito e serate in programma', de: 'Website und Programm', en: "Website and what's on" },
    owner: { it: 'Gestite questo locale?', de: 'Ist das Ihr Lokal?', en: 'Is this your venue?' },
    claimBody: {
      it: 'Le schede di questa pagina sono compilate dalla redazione con informazioni pubbliche. Completando la scheda aggiungete foto, testi vostri in italiano, tedesco e inglese, orari, serate ed eventi in calendario e prenotazione dei tavoli, senza commissioni.',
      de: 'Die Einträge auf dieser Seite hat die Redaktion aus öffentlichen Informationen erstellt. Wenn Sie Ihren Eintrag vervollständigen, kommen Fotos, eigene Texte auf Deutsch, Italienisch und Englisch, Öffnungszeiten, Abende und Events im Kalender sowie Tischreservierungen hinzu, ohne Provision.',
      en: 'The listings on this page are compiled by our editors from public information. By completing your listing you add photos, your own texts in English, Italian and German, opening hours, nights and events in the calendar and table bookings, commission-free.',
    },
    verify: { it: 'Orari, aperture stagionali e serate cambiano spesso: verificali sempre sul sito o sui social del locale.', de: 'Öffnungszeiten, Saisonbetrieb und Programm ändern sich oft: immer auf der Website oder in den sozialen Medien des Lokals prüfen.', en: "Opening hours, seasonal openings and line-ups change often: always check the venue's website or social media." },
    more: { it: "Altri indirizzi per l'après-ski", de: 'Weitere Après-Ski-Adressen', en: 'More après-ski addresses' },
  },
};

export const kindLabel = (d: DirKey, k: string, lang: Lang) => DIR[d].kinds[k]?.[lang] ?? k;
export const claimMail = (name: string) => `mailto:info@loveamalfi.eu?subject=${encodeURIComponent('Scheda Loveamalfi: ' + name)}`;
