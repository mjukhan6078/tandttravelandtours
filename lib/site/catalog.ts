/**
 * Editable service data. The arrays in lib/site/*.ts are the defaults. The agent
 * portal saves replacements to .data/catalog.json, and applyCatalog() swaps them
 * into those same arrays in place, so every importer sees them. It runs on the
 * server (lib/portal/catalog-store.ts) and in the browser (CatalogSync).
 *
 * Because the arrays change after import, nothing may derive a module-level
 * constant from them: compute inside the component or function instead.
 */
import { testimonials } from "./content";
import { airlines, airports, type Airport } from "./flights";
import { hotels, type Hotel } from "./hotels";
import {
  SAR_TO_PKR,
  routeSpecs,
  setRoutes,
  setSarRate,
  transportVehicles,
  type RouteSpec,
  type TransportVehicle,
} from "./transport";
import { umrahPackages, type UmrahPackage } from "./umrah-packages";
import { visaTypes, type VisaType } from "./visa";
import { ziaraatTours, type ZiaraatTour } from "./ziaraat";

export type CatalogData = {
  packages: UmrahPackage[];
  hotels: Hotel[];
  vehicles: TransportVehicle[];
  routes: RouteSpec[];
  ziaraat: ZiaraatTour[];
  visa: VisaType[];
  airports: Airport[];
  airlines: { name: string }[];
  /** Customer reviews in the home page carousel. */
  reviews: { id: string; text: string; author: string; photos?: string[] }[];
};
export type CatalogKey = keyof CatalogData;
/** What the portal has saved: only the collections an agent has edited, and the exchange rate if changed. */
export type Catalog = Partial<CatalogData> & { sarToPkr?: number };

/** PKR per riyal written in code, used until an agent saves another. */
export const DEFAULT_SAR_RATE = SAR_TO_PKR;

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

/** The values written in code, captured before any saved edit is applied. */
const DEFAULTS: CatalogData = clone({
  packages: umrahPackages,
  hotels,
  vehicles: transportVehicles,
  routes: routeSpecs,
  ziaraat: ziaraatTours,
  visa: visaTypes,
  airports,
  airlines: airlines.map((name) => ({ name })),
  reviews: testimonials.map((t, i) => ({ id: `review-${i + 1}`, ...t })),
});

export const defaultCatalog = (): CatalogData => clone(DEFAULTS);

const fill = <T>(target: T[], items: T[]) => {
  target.splice(0, target.length, ...items);
};

let applied = "";

/** Puts the saved edits (over the defaults) into the live arrays. `version` skips repeat work. */
export function applyCatalog(saved: Catalog, version: string) {
  if (version === applied) return;
  const c = { ...defaultCatalog(), ...saved };
  // First: route, ziaraat and visa prices below are worked out from it.
  setSarRate(saved.sarToPkr ?? DEFAULT_SAR_RATE);
  fill(umrahPackages, c.packages);
  fill(hotels, c.hotels);
  fill(transportVehicles, c.vehicles);
  setRoutes(c.routes);
  // Riyal prices are stored once; the PKR figure always follows the exchange rate.
  fill(
    ziaraatTours,
    c.ziaraat.map((t) => ({ ...t, pricePerPerson: t.sharedSar * SAR_TO_PKR })),
  );
  fill(
    visaTypes,
    c.visa.map((v) => (v.feeSar ? { ...v, fee: v.feeSar * SAR_TO_PKR } : v)),
  );
  fill(airports, c.airports);
  fill(
    airlines,
    c.airlines.map((a) => a.name),
  );
  fill(testimonials, c.reviews);
  applied = version;
}
