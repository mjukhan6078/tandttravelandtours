/**
 * Umrah packages shown on /services/umrah, taken from T&T's package flyers in
 * public/packages/.
 *
 * These are the Ramadan 2027 (1448H) group packages. When a new season's flyers
 * come in, replace the packages and update PACKAGE_SEASON and PACKAGE_NOTICE.
 * Turn SHOW_SEASON_NOTICE on once the season has passed: the WhatsApp bot then
 * tells customers the prices may have changed.
 */

export const PACKAGE_SEASON = "Ramadan 2027 (1448H)";
export const SHOW_SEASON_NOTICE = false;
/** Shown above the package list on the Umrah page and the home page. */
export const PACKAGE_NOTICE = "Prices are for our Ramadan 2027 (1448H) group packages. Message us on WhatsApp to book.";

export type PackageSharing = "quint" | "quad" | "triple" | "double";

export const PACKAGE_SHARING: { id: PackageSharing; label: string; perRoom: number }[] = [
  { id: "quint", label: "Quint", perRoom: 5 },
  { id: "quad", label: "Quad", perRoom: 4 },
  { id: "triple", label: "Triple", perRoom: 3 },
  { id: "double", label: "Double", perRoom: 2 },
];

export type PackageTier = "Economy" | "Standard" | "Comfort" | "Premium";

export type PackageHotel = {
  name: string;
  nights: number;
  /** Approximate distance to the Haram, as given on the flyer. */
  distance?: string;
  shuttle?: boolean;
  /** Location note from the flyer, e.g. "Hijrah Road". */
  note?: string;
};

export type UmrahPackage = {
  id: string;
  name: string;
  /** Not set until T&T confirms it. */
  tier?: PackageTier;
  days: number;
  dates: string;
  airline: string;
  /** Short highlight from the flyer, e.g. "Double Eid (KSA & Pakistan)". */
  badge?: string;
  flights: string[];
  baggage: string;
  returnNote: string;
  makkah: PackageHotel;
  madinah: PackageHotel;
  /** PKR per person. A missing sharing type isn't offered. */
  prices: Partial<Record<PackageSharing, number>>;
  flyer: string;
};

export const PACKAGE_INCLUDES = [
  "Air ticket",
  "Umrah visa & insurance",
  "Hotels",
  "Full transport",
  "Ziyarat (Makkah, Madinah, Taif & Badr Shareef)",
  "Guide",
  "Gift items",
];

const FLYADEAL = {
  days: 20,
  dates: "20 Feb – 12 Mar 2027",
  airline: "flyadeal direct",
  flights: ["F3 830 KHI → JED · 20 Feb · 08:10 – 11:00", "F3 829 JED → KHI · 12 Mar · 01:05 – 07:00"],
  baggage: "25/7 kg",
  returnNote: "Return straight from the Madinah hotel to Jeddah airport",
} as const;

const AIR_ARABIA = {
  days: 18,
  dates: "20 Feb – 9 Mar 2027",
  airline: "Air Arabia (via Sharjah)",
  badge: "Double Eid (KSA & Pakistan)",
  flights: [
    "G9 543 KHI → SHJ · 20 Feb · 10:20 – 11:30",
    "G9 147 SHJ → JED · 20 Feb · 14:10 – 16:15",
    "G9 176 MED → SHJ · 9 Mar · 17:05 – 20:30",
    "G9 548 SHJ → KHI · 9 Mar · 23:05 – 02:05 (arrives 10 Mar)",
  ],
  baggage: "30/7 kg · no meal",
  returnNote: "Return from the Madinah hotel to Madinah airport",
} as const;

const MAKARIM = { name: "Makarim Al Hijra", nights: 7, distance: "800 m", note: "Hijrah Road" };
const SNOOD = { name: "Snood Mawaten", nights: 7, distance: "2,000 m", shuttle: true };
const ANDALUS = { name: "Al Andalus Dar Al Salam", note: "Front facing Masjid Abu Bakr Siddiq (RA)" };
const SHAZA = { name: "Shaza Munawara", distance: "800 m", note: "Opposite Top Ten" };

// Lowest quad price first. Every package is quad sharing only.
export const umrahPackages: UmrahPackage[] = [
  {
    id: "ramadan-2027-airarabia-3",
    name: "Air Arabia Package 3",
    ...AIR_ARABIA,
    flights: [...AIR_ARABIA.flights],
    makkah: SNOOD,
    madinah: { ...SHAZA, nights: 10 },
    prices: { quad: 340000 },
    flyer: "/packages/ramadan-2027-airarabia-3.jpg",
  },
  {
    id: "ramadan-2027-flyadeal-3",
    name: "flyadeal Package 3",
    ...FLYADEAL,
    flights: [...FLYADEAL.flights],
    makkah: SNOOD,
    madinah: { ...SHAZA, nights: 12 },
    prices: { quad: 350000 },
    flyer: "/packages/ramadan-2027-flyadeal-3.jpg",
  },
  {
    id: "ramadan-2027-airarabia-2",
    name: "Air Arabia Package 2",
    ...AIR_ARABIA,
    flights: [...AIR_ARABIA.flights],
    makkah: SNOOD,
    madinah: { ...ANDALUS, nights: 10 },
    prices: { quad: 375000 },
    flyer: "/packages/ramadan-2027-airarabia-2.jpg",
  },
  {
    id: "ramadan-2027-flyadeal-2",
    name: "flyadeal Package 2",
    ...FLYADEAL,
    flights: [...FLYADEAL.flights],
    makkah: SNOOD,
    madinah: { ...ANDALUS, nights: 12 },
    prices: { quad: 385000 },
    flyer: "/packages/ramadan-2027-flyadeal-2.jpg",
  },
  {
    id: "ramadan-2027-airarabia-1",
    name: "Air Arabia Package 1",
    ...AIR_ARABIA,
    flights: [...AIR_ARABIA.flights],
    makkah: MAKARIM,
    madinah: { ...ANDALUS, nights: 10 },
    prices: { quad: 395000 },
    flyer: "/packages/ramadan-2027-airarabia-1.jpg",
  },
  {
    id: "ramadan-2027-flyadeal-1",
    name: "flyadeal Package 1",
    ...FLYADEAL,
    flights: [...FLYADEAL.flights],
    makkah: MAKARIM,
    madinah: { ...ANDALUS, nights: 12 },
    prices: { quad: 407000 },
    flyer: "/packages/ramadan-2027-flyadeal-1.jpg",
  },
];

/** Lowest offered price for a package, in PKR per person. */
export const fromPrice = (p: UmrahPackage) => Math.min(...Object.values(p.prices).filter((n): n is number => !!n));
