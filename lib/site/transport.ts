/**
 * Routes and vehicles shown on /services/transport and priced in the Umrah builder.
 *
 * Rates are Muhabiya Transport's standard price list (valid until 31 January), in
 * SAR per vehicle per trip. `rates` holds the PKR figure at SAR_TO_PKR.
 */

export const TRANSPORT_IS_PLACEHOLDER = false;

/** PKR per Saudi riyal used for every transport price. */
// `let`: the agent portal can change it (setSarRate), and importers read the new value.
export let SAR_TO_PKR = 76;

export function setSarRate(rate: number) {
  SAR_TO_PKR = rate;
}

export type VehicleId = "sedan" | "h1" | "gmc" | "hiace" | "coaster";

export type TransportVehicle = {
  id: VehicleId;
  name: string;
  model: string;
  seats: number;
  bags: number;
  perks: string[];
  /** Photo under public/vehicles/ (or uploaded in the agent portal). Cards show an icon without one. */
  image?: string;
  /** Required for openly licensed photos (CC BY / BY-SA): shown on the card. */
  photoCredit?: { author: string; license: string; licenseUrl: string; source: string };
};

/** Photos are from Wikimedia Commons; each keeps its author and licence. */
const credit = (author: string, license: string, licenseUrl: string, source: string) => ({ author, license, licenseUrl, source });

/** Smallest first: the builder picks the first vehicle that seats the group. */
export const transportVehicles: TransportVehicle[] = [
  { id: "sedan", name: "Camry", model: "Toyota Camry or similar", seats: 3, bags: 3, perks: ["Private car", "Air-conditioned"], image: "/vehicles/sedan.jpg", photoCredit: credit("EurovisionNim", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2018_Toyota_Camry_(ASV70R)_Ascent_sedan_(2018-11-02)_01.jpg") },
  { id: "h1", name: "Staria", model: "Hyundai Staria", seats: 7, bags: 10, perks: ["Family van", "Room for luggage"], image: "/vehicles/h1.jpg", photoCredit: credit("Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Hyundai_Staria_Tourer_US4_Creamy_White_(1)_(cropped).jpg") },
  { id: "gmc", name: "GMC", model: "GMC Yukon or similar", seats: 7, bags: 7, perks: ["Premium SUV", "Leather seats"], image: "/vehicles/gmc.jpg", photoCredit: credit("Mr.choppers", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2021_GMC_Yukon_Denali_in_Hunter_Metallic,_front_left.jpg") },
  { id: "hiace", name: "Grand Cabin", model: "Toyota Hiace Grand Cabin", seats: 10, bags: 15, perks: ["Small groups", "Air-conditioned"], image: "/vehicles/hiace.jpg", photoCredit: credit("User3204", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:2020_Toyota_HiAce_(front).jpg") },
  { id: "coaster", name: "Coaster", model: "Toyota Coaster", seats: 15, bags: 25, perks: ["Mini-bus", "Group luggage hold"], image: "/vehicles/coaster.jpg", photoCredit: credit("Ypy31", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Toyota_Coaster_EX_XZB70.jpg") },
];

export type RouteGroup = "airport" | "intercity" | "ziaraat";

export const ROUTE_GROUPS: { id: RouteGroup; label: string }[] = [
  { id: "airport", label: "Airport transfers" },
  { id: "intercity", label: "Between cities" },
  { id: "ziaraat", label: "Ziaraat and day trips" },
];

export type TransportRoute = {
  id: string;
  group: RouteGroup;
  from: string;
  to: string;
  /** Approximate road distance. Ziaraat tours describe the loop instead. */
  distanceKm?: number;
  duration: string;
  note: string;
  /** SAR per vehicle, per trip. */
  sar: Record<VehicleId, number>;
  /** PKR per vehicle, per trip (sar × SAR_TO_PKR). */
  rates: Record<VehicleId, number>;
};

/** SAR in the price list's column order: Camry, Staria, Grand Cabin, Coaster, GMC. */
type SarRow = [number, number, number, number, number];

type RouteRow = Omit<TransportRoute, "sar" | "rates"> & {
  sar: SarRow;
  /** The return direction (from ↔ to), unless the route is one-way or a tour. */
  back?: { note: string; sar: SarRow };
};

const toRates = ([sedan, h1, hiace, coaster, gmc]: SarRow) => ({ sedan, h1, hiace, coaster, gmc });
const toPkr = (sar: Record<VehicleId, number>) =>
  Object.fromEntries(Object.entries(sar).map(([k, v]) => [k, v * SAR_TO_PKR])) as Record<VehicleId, number>;

const ROUTE_SPECS: RouteRow[] = [
  {
    id: "jed-makkah",
    group: "airport",
    from: "Jeddah Airport",
    to: "Makkah hotel",
    distanceKm: 100,
    duration: "~1 h 15 min",
    note: "Meet & greet at arrivals, straight to your Makkah hotel.",
    sar: [220, 270, 330, 450, 450],
    back: { note: "Pick-up from your Makkah hotel, timed for your flight.", sar: [175, 225, 275, 400, 375] },
  },
  {
    id: "jed-makkah-umrah",
    group: "airport",
    from: "Jeddah Airport",
    to: "Makkah hotel (Umrah visa)",
    distanceKm: 100,
    duration: "~1 h 15 min",
    note: "Arrival transfer for pilgrims on an Umrah visa, straight to your Makkah hotel.",
    sar: [250, 300, 350, 500, 500],
  },
  {
    id: "jed-madinah",
    group: "airport",
    from: "Jeddah Airport",
    to: "Madinah hotel",
    distanceKm: 420,
    duration: "~4 h 15 min",
    note: "Direct from the airport to Madinah, with a rest stop on the way.",
    sar: [425, 475, 575, 850, 850],
    back: { note: "From your Madinah hotel to Jeddah Airport, with a rest stop on the way.", sar: [375, 425, 525, 800, 800] },
  },
  {
    id: "jed-madinah-umrah",
    group: "airport",
    from: "Jeddah Airport",
    to: "Madinah hotel (Umrah visa)",
    distanceKm: 420,
    duration: "~4 h 15 min",
    note: "Arrival transfer for pilgrims on an Umrah visa, with a rest stop on the way to Madinah.",
    sar: [500, 550, 650, 950, 950],
  },
  {
    id: "med-airport",
    group: "airport",
    from: "Madinah Airport",
    to: "Madinah hotel",
    distanceKm: 20,
    duration: "~30 min",
    note: "Meet & greet at arrivals, straight to your Madinah hotel.",
    sar: [125, 175, 275, 350, 275],
    back: { note: "Pick-up from your Madinah hotel, timed for your flight.", sar: [100, 150, 225, 300, 225] },
  },
  {
    id: "makkah-madinah",
    group: "intercity",
    from: "Makkah hotel",
    to: "Madinah hotel",
    distanceKm: 450,
    duration: "~4 h 30 min",
    note: "Hotel to hotel, with a rest stop on the way.",
    sar: [375, 425, 525, 800, 800],
    back: { note: "Hotel to hotel, with a rest stop on the way.", sar: [375, 425, 525, 800, 800] },
  },
  {
    id: "makkah-madinah-badr",
    group: "intercity",
    from: "Makkah hotel",
    to: "Madinah hotel (via Badr)",
    duration: "~6 hours",
    note: "Hotel to hotel, stopping at Badr on the way to Madinah.",
    sar: [475, 525, 625, 900, 900],
  },
  {
    id: "makkah-train",
    group: "intercity",
    from: "Makkah hotel",
    to: "Makkah train station",
    duration: "~20 min",
    note: "To the Haramain train station in Makkah.",
    sar: [125, 150, 225, 275, 275],
    back: { note: "From the Haramain train station to your Makkah hotel.", sar: [125, 150, 225, 275, 275] },
  },
  {
    id: "madinah-train",
    group: "intercity",
    from: "Madinah hotel",
    to: "Madinah train station",
    duration: "~20 min",
    note: "To the Haramain train station in Madinah.",
    sar: [125, 150, 225, 275, 275],
    back: { note: "From the Haramain train station to your Madinah hotel.", sar: [125, 150, 225, 275, 275] },
  },
  {
    id: "makkah-ziaraat",
    group: "ziaraat",
    from: "Makkah hotel",
    to: "Makkah ziaraat",
    duration: "~3 hours",
    note: "Jabal al-Noor, Jabal Thawr, Mina, Muzdalifah and Arafat, back to your hotel.",
    sar: [175, 250, 275, 400, 350],
  },
  {
    id: "madinah-ziaraat",
    group: "ziaraat",
    from: "Madinah hotel",
    to: "Madinah ziaraat",
    duration: "~3 hours",
    note: "Masjid Quba, Uhud, Masjid al-Qiblatain and the Seven Mosques, back to your hotel.",
    sar: [175, 250, 275, 400, 350],
  },
  {
    id: "makkah-taif",
    group: "ziaraat",
    from: "Makkah hotel",
    to: "Taif and back",
    duration: "Day trip",
    note: "A day trip to Taif, back to your Makkah hotel.",
    sar: [400, 450, 575, 850, 850],
  },
  {
    id: "jeddah-taif",
    group: "ziaraat",
    from: "Jeddah",
    to: "Taif and back",
    duration: "Day trip",
    note: "A day trip from Jeddah to Taif and back.",
    sar: [525, 675, 775, 975, 975],
  },
];

/** A route as the agent portal edits it: SAR per vehicle, plus the return direction when it runs both ways. */
export type RouteSpec = Omit<TransportRoute, "sar" | "rates"> & {
  sar: Record<VehicleId, number>;
  back?: { note: string; sar: Record<VehicleId, number> };
};

/** The routes written above, in the shape the portal saves. */
export const routeSpecs: RouteSpec[] = ROUTE_SPECS.map(({ back, sar, ...r }) => ({
  ...r,
  sar: toRates(sar),
  ...(back ? { back: { note: back.note, sar: toRates(back.sar) } } : {}),
}));

/** Every bookable direction: routes with a return also run back (`<id>~back`). Filled by setRoutes(). */
export const transportRoutes: TransportRoute[] = [];

export const MAX_PASSENGERS = 60;

/** One choice in the transfer picker on /services/transport (one per route direction). */
export type TransferOption = {
  id: string;
  routeId: string;
  group: RouteGroup;
  from: string;
  to: string;
  distanceKm?: number;
  duration: string;
  note: string;
};

export const transferOptions: TransferOption[] = [];

export const transferById = (id: string) => transferOptions.find((t) => t.id === id)!;

/** Where the traveller is after a transfer: ziaraat tours return to the hotel. */
const endsAt = (t: TransferOption) => (t.group === "ziaraat" ? t.from : t.to);

const NEXT_PREFERENCE: RouteGroup[] = ["intercity", "airport", "ziaraat"];

/** A sensible next transfer: starts where the last one ended, prefers moving on over going back. */
export function suggestNextTransfer(last: TransferOption): TransferOption {
  const here = endsAt(last);
  const reverseOfLast = last.id.endsWith("~back") ? last.id.slice(0, -"~back".length) : `${last.id}~back`;
  const candidates = transferOptions.filter((t) => t.from === here && t.id !== reverseOfLast && t.id !== last.id);
  for (const g of NEXT_PREFERENCE) {
    const hit = candidates.find((t) => t.group === g);
    if (hit) return hit;
  }
  return transferOptions[0];
}

/** Every starting point in the transfer picker, in a stable order. */
export const transferStarts: string[] = [];

/** Destinations reachable from `from`. */
export const transferDestinations = (from: string) => transferOptions.filter((t) => t.from === from);

/** The transfer for a From/To pair, or the first one from `from` when that pair doesn't run. */
export function findTransfer(from: string, to: string): TransferOption {
  const options = transferDestinations(from);
  return options.find((t) => t.to === to) ?? options[0];
}

/** Replaces the route list in place, so every importer sees it (see lib/site/catalog.ts). */
export function setRoutes(specs: RouteSpec[]) {
  const routes = specs.flatMap(({ back, ...r }): TransportRoute[] => {
    const forward = { ...r, rates: toPkr(r.sar) };
    if (!back) return [forward];
    return [forward, { ...r, id: `${r.id}~back`, from: r.to, to: r.from, note: back.note, sar: back.sar, rates: toPkr(back.sar) }];
  });
  transportRoutes.splice(0, transportRoutes.length, ...routes);
  transferOptions.splice(
    0,
    transferOptions.length,
    ...routes.map((r) => ({ id: r.id, routeId: r.id, group: r.group, from: r.from, to: r.to, distanceKm: r.distanceKm, duration: r.duration, note: r.note }))
  );
  transferStarts.splice(0, transferStarts.length, ...new Set(routes.map((r) => r.from)));
}

setRoutes(routeSpecs);
