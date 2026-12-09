import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'costiera' | 'monti' | 'penisola';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['costiera', 'monti', 'penisola'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  costiera: { label: {"it": "La Statale Amalfitana", "de": "Die Amalfitana", "en": "The Amalfi Drive"}, claim: {"it": "La strada più bella del Mediterraneo", "de": "Die schönste Straße des Mittelmeers", "en": "The most beautiful road in the Mediterranean"}, intro: {"it": "Curve a picco sul mare tra Positano, Amalfi e Vietri: panorami unici, ma strada stretta e trafficata.", "de": "Kurven hoch über dem Meer zwischen Positano, Amalfi und Vietri: einzigartige Ausblicke, aber eine schmale, belebte Straße.", "en": "Bends high above the sea between Positano, Amalfi and Vietri: unique views, but a narrow, busy road."}, map: '' },
  monti: { label: {"it": "Le salite", "de": "Die Anstiege", "en": "The climbs"}, claim: {"it": "Dal mare ai Monti Lattari", "de": "Vom Meer in die Lattari-Berge", "en": "From the sea to the Lattari Mountains"}, intro: {"it": "Ravello sopra Amalfi e il Valico di Chiunzi sopra Maiori, tra limoneti e boschi di castagni.", "de": "Ravello über Amalfi und der Chiunzi-Pass über Maiori, zwischen Zitronenhainen und Kastanienwäldern.", "en": "Ravello above Amalfi and the Chiunzi pass above Maiori, among lemon groves and chestnut woods."}, map: '' },
  penisola: { label: {"it": "Penisola Sorrentina", "de": "Sorrentinische Halbinsel", "en": "Sorrento Peninsula"}, claim: {"it": "Tra i due golfi", "de": "Zwischen den zwei Golfen", "en": "Between the two gulfs"}, intro: {"it": "Il versante di Sorrento e Massa Lubrense: strade di collina tra limoneti e uliveti, con vista su Capri e sui golfi di Napoli e Salerno.", "de": "Die Seite von Sorrent und Massa Lubrense: Hügelstraßen zwischen Zitronen- und Olivenhainen, mit Blick auf Capri und die Golfe von Neapel und Salerno.", "en": "The Sorrento and Massa Lubrense side: hill roads among lemon and olive groves, with views of Capri and the gulfs of Naples and Salerno."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  vietri: {"it": "Saliscendi continui sulla Statale 163. Sola andata; rientro in traghetto da Salerno o in autobus.", "de": "Ständiges Auf und Ab auf der SS163. Einfache Strecke; zurück mit der Fähre ab Salerno oder mit dem Bus.", "en": "Constant ups and downs on the SS163. One way; back by ferry from Salerno or by bus."},
  positano: {"it": "Strada stretta e trafficata, con gallerie. Sola andata; rientro in traghetto.", "de": "Schmale, belebte Straße mit Tunneln. Einfache Strecke; Rückfahrt mit der Fähre.", "en": "A narrow, busy road with tunnels. One way; back by ferry."},
  ravello: {"it": "Salita costante, con traffico di autobus turistici. Per ciclisti allenati o in e-bike.", "de": "Gleichmäßiger Anstieg mit Reisebusverkehr. Für Trainierte oder mit E-Bike.", "en": "A steady climb with tour-bus traffic. For fit riders or e-bikes."},
  chiunzi: {"it": "Salita lunga su strada provinciale. Per ciclisti allenati o in e-bike.", "de": "Langer Anstieg auf der Provinzstraße. Für Trainierte oder mit E-Bike.", "en": "A long climb on the provincial road. For fit riders or e-bikes."},
  sorrento: {"it": "Salita costante su strada stretta e trafficata da bus turistici. Meglio di mattina presto, fuori stagione. Sola andata.", "de": "Gleichmäßiger Anstieg auf schmaler Straße mit vielen Reisebussen. Am besten früh morgens, außerhalb der Saison. Einfache Strecke.", "en": "A steady climb on a narrow road busy with tour coaches. Best early in the morning, out of season. One way."},
  agerola: {"it": "Salita lunga e impegnativa, oltre 600 metri di quota. Per ciclisti allenati o in e-bike. Sola andata.", "de": "Langer, anspruchsvoller Anstieg auf über 600 Meter. Für Trainierte oder mit E-Bike. Einfache Strecke.", "en": "A long, demanding climb to over 600 metres. For fit riders or e-bikes. One way."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
