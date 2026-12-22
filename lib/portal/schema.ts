/**
 * What agents can edit in the portal. Each collection lists its fields once:
 * the editor (components/portal/CollectionEditor.tsx) draws the form from them
 * and the API cleans and checks every save against them.
 */
import type { CatalogKey } from "@/lib/site/catalog";

type Base = { key: string; label: string; help?: string; required?: boolean };
export type Option = { value: string | number; label: string };

export type Field =
  | (Base & { kind: "text"; long?: boolean; max?: number })
  | (Base & { kind: "number"; min?: number })
  /** `from` fills the options from another collection at edit time (only "routes" today). */
  | (Base & { kind: "select"; options: Option[]; from?: "routes" })
  | (Base & { kind: "bool" })
  /** Lines of text, saved as a string array. */
  | (Base & { kind: "list" })
  | (Base & { kind: "checks"; options: Option[] })
  | (Base & { kind: "image" })
  /** Several uploaded images, saved as a list of paths. */
  | (Base & { kind: "images" })
  /** A number per fixed key (room type, vehicle). Optional ones may be left blank. */
  | (Base & { kind: "numbers"; keys: { id: string; label: string }[]; optionalKeys?: string[] })
  | (Base & { kind: "group"; fields: Field[]; optional?: boolean })
  /** A list of sub-records. `title` names the field shown as each row's heading. */
  | (Base & {
      kind: "items";
      fields: Field[];
      title: string;
      itemName: string;
      autoId?: boolean;
    });

export type Item = Record<string, unknown>;

export type Collection = {
  key: CatalogKey;
  label: string;
  singular: string;
  blurb: string;
  /** Where the public site shows it. */
  page: string;
  fields: Field[];
  idKey: string;
  /** Ids are made from this field for new records, unless the id is one of the fields. */
  titleKey: string;
  subtitle: (item: Item) => string;
  /** Records can be edited but not added or removed. */
  fixed?: boolean;
  /** The Umrah builder or the site depends on these records, so they can't be deleted. */
  keep?: string[];
  /** Extra rule over the whole list; returns what's wrong, if anything. */
  check?: (items: Item[]) => string | undefined;
};

/** A save the agent has to correct. The message is shown to them as written. */
export class InputError extends Error {}

const text = (
  key: string,
  label: string,
  more: Partial<Extract<Field, { kind: "text" }>> = {},
): Field => ({ kind: "text", key, label, ...more });
const req = (
  key: string,
  label: string,
  more: Partial<Extract<Field, { kind: "text" }>> = {},
): Field => text(key, label, { required: true, ...more });
const num = (
  key: string,
  label: string,
  more: Partial<Extract<Field, { kind: "number" }>> = {},
): Field => ({ kind: "number", key, label, ...more });

const CITY: Option[] = [
  { value: "makkah", label: "Makkah" },
  { value: "madinah", label: "Madinah" },
];
const ROOMS = [
  { id: "double", label: "Double" },
  { id: "triple", label: "Triple" },
  { id: "quad", label: "Quad" },
  { id: "quint", label: "Quint" },
  { id: "suite", label: "Suite" },
];
const VEHICLES = [
  { id: "sedan", label: "Camry" },
  { id: "h1", label: "Staria" },
  { id: "gmc", label: "GMC" },
  { id: "hiace", label: "Grand Cabin" },
  { id: "coaster", label: "Coaster" },
];

const photoCredit: Field = {
  kind: "group",
  key: "photoCredit",
  label: "Photo credit",
  help: "Needed only for openly licensed photos (CC BY / BY-SA).",
  optional: true,
  fields: [
    req("author", "Author"),
    req("license", "Licence"),
    req("licenseUrl", "Licence link"),
    req("source", "Source link"),
  ],
};
const facts: Field = {
  kind: "items",
  key: "facts",
  required: true,
  label: "Key facts",
  title: "label",
  itemName: "fact",
  fields: [req("label", "Label"), req("value", "Value")],
};
const documents: Field = {
  kind: "items",
  key: "documents",
  required: true,
  label: "Document checklist",
  title: "title",
  itemName: "document",
  autoId: true,
  fields: [
    req("title", "Document"),
    req("detail", "What to send", { long: true }),
    {
      kind: "checks",
      key: "for",
      label: "Needed for",
      required: true,
      options: [
        { value: "adult", label: "Adults" },
        { value: "child", label: "Children" },
        { value: "infant", label: "Infants" },
      ],
    },
    { kind: "bool", key: "weArrange", label: "T&T arranges this" },
    { kind: "bool", key: "optional", label: "Optional" },
  ],
};
const notes: Field = {
  kind: "list",
  key: "notes",
  label: "Good to know",
  help: "One note per line.",
};

const packageHotel = (key: string, label: string): Field => ({
  kind: "group",
  key,
  label,
  fields: [
    req("name", "Hotel name"),
    num("nights", "Nights", { required: true, min: 1 }),
    text("distance", "Distance to the Haram", {
      help: "As on the flyer, e.g. 800 m.",
    }),
    { kind: "bool", key: "shuttle", label: "Shuttle to the Haram" },
    text("note", "Location note"),
  ],
});

const anyPrice = (items: Item[]) =>
  items.find(
    (p) =>
      !Object.values((p.prices ?? {}) as Record<string, number>).some(
        (n) => n > 0,
      ),
  )
    ? "Every package needs at least one price."
    : undefined;

/** Routes the Umrah builder prices transfers and private ziaraat with; the last three must run both ways. */
const BUILDER_ROUTES = [
  "jed-makkah-umrah",
  "makkah-ziaraat",
  "madinah-ziaraat",
  "jed-makkah",
  "med-airport",
  "makkah-madinah",
];

export const COLLECTIONS: Collection[] = [
  {
    key: "packages",
    label: "Umrah packages",
    singular: "package",
    blurb:
      "Group packages with their flyer, hotels, flights and prices per person.",
    page: "/services/umrah",
    idKey: "id",
    titleKey: "name",
    subtitle: (p) => `${p.days} days, ${p.airline}`,
    check: anyPrice,
    fields: [
      req("name", "Package name"),
      {
        kind: "select",
        key: "tier",
        label: "Tier",
        options: ["Economy", "Standard", "Comfort", "Premium"].map((t) => ({
          value: t,
          label: t,
        })),
      },
      num("days", "Days", { required: true, min: 1 }),
      req("dates", "Travel dates", { help: "e.g. 20 Feb – 12 Mar 2027" }),
      req("airline", "Airline", {
        help: "Say direct only for a non-stop flight.",
      }),
      text("badge", "Highlight", {
        help: "Short line on the card, e.g. Double Eid (KSA & Pakistan).",
      }),
      {
        kind: "list",
        key: "flights",
        label: "Flights",
        help: "One flight per line.",
      },
      req("baggage", "Baggage"),
      req("returnNote", "Return note"),
      packageHotel("makkah", "Makkah hotel"),
      packageHotel("madinah", "Madinah hotel"),
      {
        kind: "numbers",
        key: "prices",
        label: "Price per person (PKR)",
        help: "Leave a sharing type blank if the package doesn't offer it.",
        keys: [
          { id: "quint", label: "Quint" },
          { id: "quad", label: "Quad" },
          { id: "triple", label: "Triple" },
          { id: "double", label: "Double" },
        ],
      },
      { kind: "image", key: "flyer", label: "Flyer", required: true },
    ],
  },
  {
    key: "hotels",
    label: "Hotels",
    singular: "hotel",
    blurb:
      "Hotels in Makkah and Madinah with room rates per night. The Umrah builder uses the same rates.",
    page: "/services/hotels",
    idKey: "id",
    titleKey: "name",
    subtitle: (h) =>
      `${h.city === "makkah" ? "Makkah" : "Madinah"}, ${h.stars} star, ${h.distanceM} m`,
    check: (items) =>
      CITY.find((c) => !items.some((h) => h.city === c.value))
        ? "Keep at least one hotel in Makkah and one in Madinah: the Umrah builder needs both."
        : undefined,
    fields: [
      req("name", "Hotel name"),
      {
        kind: "select",
        key: "city",
        label: "City",
        required: true,
        options: CITY,
      },
      req("area", "Area"),
      {
        kind: "select",
        key: "stars",
        label: "Stars",
        required: true,
        options: [1, 2, 3, 4, 5].map((n) => ({ value: n, label: `${n} star` })),
      },
      num("distanceM", "Distance to the Haram (metres)", { required: true }),
      { kind: "bool", key: "shuttle", label: "Guests use a shuttle" },
      { kind: "list", key: "perks", label: "Perks", help: "One per line." },
      { kind: "image", key: "image", label: "Photo" },
      text("imagePosition", "Photo focus", {
        help: "Optional, e.g. center 20% to keep a tower's top in frame.",
      }),
      photoCredit,
      {
        kind: "numbers",
        key: "rates",
        label: "Rate per room per night (PKR)",
        help: "Leave Quint or Suite blank if the hotel doesn't offer that room.",
        required: true,
        optionalKeys: ["quint", "suite"],
        keys: ROOMS,
      },
    ],
  },
  {
    key: "routes",
    label: "Transport routes",
    singular: "route",
    blurb:
      "Airport transfers, city-to-city trips and private tours, priced in riyals per vehicle.",
    page: "/services/transport",
    idKey: "id",
    titleKey: "from",
    subtitle: (r) => `${r.from} to ${r.to}${r.back ? ", and back" : ""}`,
    keep: BUILDER_ROUTES,
    check: (items) =>
      items.find(
        (r) => BUILDER_ROUTES.slice(3).includes(String(r.id)) && !r.back,
      )
        ? "The Jeddah airport, Madinah airport and Makkah–Madinah routes must keep their return trip: the Umrah builder prices it."
        : undefined,
    fields: [
      {
        kind: "select",
        key: "group",
        label: "Type",
        required: true,
        options: [
          { value: "airport", label: "Airport transfer" },
          { value: "intercity", label: "Between cities" },
          { value: "ziaraat", label: "Ziaraat or day trip" },
        ],
      },
      req("from", "From"),
      req("to", "To"),
      num("distanceKm", "Distance (km)"),
      req("duration", "Duration"),
      req("note", "Note", { long: true }),
      {
        kind: "numbers",
        key: "sar",
        label: "Price per vehicle (SAR)",
        required: true,
        keys: VEHICLES,
      },
      {
        kind: "group",
        key: "back",
        label: "Return trip",
        help: "Tick when the same route also runs in the other direction.",
        optional: true,
        fields: [
          req("note", "Note", { long: true }),
          {
            kind: "numbers",
            key: "sar",
            label: "Price per vehicle (SAR)",
            required: true,
            keys: VEHICLES,
          },
        ],
      },
    ],
  },
  {
    key: "vehicles",
    label: "Vehicles",
    singular: "vehicle",
    blurb:
      "The five vehicle types. Route prices are set per vehicle, so types can be edited but not added or removed.",
    page: "/services/transport",
    idKey: "id",
    titleKey: "name",
    subtitle: (v) => `${v.model}, ${v.seats} seats, ${v.bags} bags`,
    fixed: true,
    fields: [
      req("name", "Short name"),
      req("model", "Model"),
      num("seats", "Seats", { required: true, min: 1 }),
      num("bags", "Bags", { required: true }),
      { kind: "list", key: "perks", label: "Perks", help: "One per line." },
      { kind: "image", key: "image", label: "Photo" },
      photoCredit,
    ],
  },
  {
    key: "ziaraat",
    label: "Ziaraat tours",
    singular: "tour",
    blurb:
      "Guided tours with their stops. Shared tours are priced per person in riyals.",
    page: "/services/ziaraat",
    idKey: "id",
    titleKey: "name",
    subtitle: (t) =>
      `${t.city === "makkah" ? "Makkah" : "Madinah"}, ${t.duration}, SAR ${t.sharedSar} shared`,
    fields: [
      req("name", "Tour name"),
      {
        kind: "select",
        key: "city",
        label: "City",
        required: true,
        options: CITY,
      },
      req("duration", "Duration"),
      req("summary", "Summary", { long: true }),
      num("sharedSar", "Shared tour price per person (SAR)", {
        required: true,
      }),
      {
        kind: "select",
        key: "privateRouteId",
        label: "Private tour priced from",
        help: "The transport route whose per-vehicle price applies. Leave empty for price on request.",
        options: [],
        from: "routes",
      },
      {
        kind: "list",
        key: "includes",
        label: "Included",
        help: "One per line.",
      },
      {
        kind: "items",
        key: "stops",
        required: true,
        label: "Stops",
        title: "name",
        itemName: "stop",
        fields: [
          req("name", "Place"),
          req("detail", "About it", { long: true }),
        ],
      },
    ],
  },
  {
    key: "visa",
    label: "Visas",
    singular: "visa",
    blurb:
      "Visa types with fees, key facts and document checklists. The Umrah visa fee also feeds the Umrah builder.",
    page: "/services/visa",
    idKey: "id",
    titleKey: "name",
    subtitle: (v) => String(v.tagline ?? ""),
    keep: ["umrah"],
    fields: [
      req("name", "Visa name"),
      req("tagline", "Tagline"),
      req("eligibility", "Who it's for", { long: true }),
      { kind: "image", key: "image", label: "Background photo" },
      photoCredit,
      facts,
      text("feeLabel", "Fee heading", {
        help: "Only when the fee isn't the visa fee itself, e.g. Our service fee.",
      }),
      num("feeSar", "Fee per person (SAR)", {
        help: "When set, the PKR fee is worked out from the exchange rate.",
      }),
      num("fee", "Fee per person (PKR)", {
        help: "Leave both fees blank for price on request.",
      }),
      text("feePlus", "Paid on top", {
        help: "Shown after the fee, e.g. EUR 90.",
      }),
      req("feeNote", "Fee note"),
      documents,
      notes,
      {
        kind: "items",
        key: "countries",
        label: "Destinations",
        help: "For a visa that covers several countries, each with its own checklist.",
        title: "name",
        itemName: "destination",
        autoId: true,
        fields: [
          req("name", "Country"),
          req("flag", "Flag emoji"),
          { kind: "image", key: "image", label: "Background photo" },
          photoCredit,
          num("fee", "Fee from (PKR)"),
          text("feeNote", "Fee note"),
          {
            kind: "items",
            key: "options",
            label: "Visa options",
            title: "name",
            itemName: "option",
            autoId: true,
            fields: [
              req("name", "Option name"),
              req("group", "Group"),
              req("length", "Length", {
                help: "The big number on the card, e.g. 30.",
              }),
              {
                kind: "select",
                key: "unit",
                label: "Unit",
                required: true,
                options: ["Days", "Hours"].map((u) => ({ value: u, label: u })),
              },
              req("processing", "Processing time"),
              {
                kind: "list",
                key: "requirements",
                label: "Requirements",
                help: "One per line.",
              },
              num("pkr", "Price per adult (PKR)", { required: true }),
              num("childPkr", "Extra per child (PKR)"),
            ],
          },
          facts,
          documents,
          notes,
        ],
      },
    ],
  },
  {
    key: "airports",
    label: "Airports",
    singular: "airport",
    blurb: "Airports offered in the flight search.",
    page: "/services/flights",
    idKey: "code",
    titleKey: "city",
    subtitle: (a) => `${a.code}, ${a.region}`,
    keep: ["KHI", "JED"],
    fields: [
      req("code", "Airport code", { max: 3, help: "Three letters, e.g. KHI." }),
      req("city", "City"),
      {
        kind: "select",
        key: "region",
        label: "Region",
        required: true,
        options: ["Pakistan", "Saudi Arabia", "Middle East", "Worldwide"].map(
          (r) => ({ value: r, label: r }),
        ),
      },
    ],
  },
  {
    key: "airlines",
    label: "Airlines",
    singular: "airline",
    blurb: "Airlines offered as a preference in the flight search.",
    page: "/services/flights",
    idKey: "name",
    titleKey: "name",
    subtitle: () => "",
    fields: [req("name", "Airline name")],
  },
  {
    key: "reviews",
    label: "Reviews",
    singular: "review",
    blurb: "Customer reviews shown in the home page carousel, with optional photos.",
    page: "/",
    idKey: "id",
    titleKey: "author",
    subtitle: (r) => String(r.text ?? "").slice(0, 90),
    fields: [
      req("author", "Customer name"),
      req("text", "Review", { long: true, help: "The customer's own words, as they wrote them." }),
      { kind: "images", key: "photos", label: "Photos", help: "Optional. Up to 8 photos the customer shared." },
    ],
  },
];

export const collectionFor = (key: string) =>
  COLLECTIONS.find((c) => c.key === key);

export const slug = (value: unknown) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

const IMAGE = /^\/[\w\-./]+\.(jpe?g|png|webp)$/i;
const blank = (v: unknown) => v === undefined || v === null || v === "";

/** One field's value, cleaned. Returns undefined when it's empty and optional. Throws InputError otherwise. */
function cleanField(f: Field, raw: unknown, where: string): unknown {
  const name = `${where}${f.label}`;
  const missing = () => {
    if (f.required) throw new InputError(`${name} is required.`);
    return undefined;
  };
  switch (f.kind) {
    case "text": {
      const v = String(raw ?? "").trim();
      if (!v) return missing();
      const max = f.max ?? (f.long ? 2000 : 300);
      if (v.length > max)
        throw new InputError(
          `${name} is too long (${max} characters at most).`,
        );
      return v;
    }
    case "number": {
      if (blank(raw)) return missing();
      const v = Number(raw);
      if (!Number.isFinite(v) || v < (f.min ?? 0))
        throw new InputError(
          `${name} must be a number of ${f.min ?? 0} or more.`,
        );
      return v;
    }
    case "select": {
      if (blank(raw)) return missing();
      if (f.from) return slugLike(raw, name);
      const hit = f.options.find((o) => String(o.value) === String(raw));
      if (!hit) throw new InputError(`${name} isn't one of the choices.`);
      return hit.value;
    }
    case "bool":
      return raw === true ? true : undefined;
    case "list": {
      const lines = (Array.isArray(raw) ? raw : [])
        .map((l) => String(l ?? "").trim())
        .filter(Boolean);
      if (lines.length > 60 || lines.some((l) => l.length > 400))
        throw new InputError(`${name} has too many or too long lines.`);
      return lines;
    }
    case "checks": {
      const picked = f.options
        .map((o) => o.value)
        .filter((v) => Array.isArray(raw) && raw.includes(v));
      if (!picked.length && f.required)
        throw new InputError(`${name}: tick at least one.`);
      return picked;
    }
    case "image": {
      const v = String(raw ?? "").trim();
      if (!v) return missing();
      if (!IMAGE.test(v) || v.includes("..") || v.length > 200)
        throw new InputError(`${name} must be an uploaded image.`);
      return v;
    }
    case "images": {
      const paths = (Array.isArray(raw) ? raw : []).map((p) => String(p ?? "").trim()).filter(Boolean);
      if (paths.length > 8) throw new InputError(`${name}: 8 photos at most.`);
      if (paths.some((p) => !IMAGE.test(p) || p.includes("..") || p.length > 200)) throw new InputError(`${name} must be uploaded images.`);
      return paths.length ? paths : undefined;
    }
    case "numbers": {
      const src = (raw && typeof raw === "object" ? raw : {}) as Item;
      const out: Record<string, number> = {};
      for (const k of f.keys) {
        if (blank(src[k.id])) {
          if (f.required && !f.optionalKeys?.includes(k.id))
            throw new InputError(`${name}: ${k.label} is required.`);
          continue;
        }
        const v = Number(src[k.id]);
        if (!Number.isFinite(v) || v < 0)
          throw new InputError(`${name}: ${k.label} must be a number.`);
        out[k.id] = v;
      }
      return out;
    }
    case "group":
      if (f.optional && (!raw || typeof raw !== "object")) return undefined;
      return cleanRecord(f.fields, raw, `${f.label}: `);
    case "items": {
      const list = Array.isArray(raw) ? raw : [];
      // An optional list that is empty is left out, as in the hand-written data ("options" absent means no option cards).
      if (!list.length && !f.required) return undefined;
      if (list.length > 200)
        throw new InputError(`${name} has too many entries.`);
      const out = list.map((entry, i) =>
        cleanRecord(f.fields, entry, `${f.label} ${i + 1}: `),
      );
      if (f.autoId) giveIds(out, list as Item[], "id", f.title);
      return out;
    }
  }
}

function slugLike(raw: unknown, name: string) {
  const v = String(raw);
  if (!/^[\w~-]{1,80}$/.test(v)) throw new InputError(`${name} isn't valid.`);
  return v;
}

export function cleanRecord(fields: Field[], raw: unknown, where = ""): Item {
  const src = (raw && typeof raw === "object" ? raw : {}) as Item;
  const out: Item = {};
  for (const f of fields) {
    const v = cleanField(f, src[f.key], where);
    if (v !== undefined) out[f.key] = v;
  }
  return out;
}

/** Keeps each record's existing id and gives new ones a unique id made from their title. */
function giveIds(
  cleaned: Item[],
  raw: Item[],
  idKey: string,
  titleKey: string,
) {
  const used = new Set<string>();
  cleaned.forEach((item, i) => {
    const given = raw[i]?.[idKey];
    const base =
      (typeof given === "string" && /^[a-z0-9][a-z0-9-]{0,79}$/.test(given)
        ? given
        : slug(item[titleKey])) || "item";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    // The id goes first, as in the hand-written data.
    cleaned[i] = { [idKey]: id, ...item };
  });
}

/** A whole collection, cleaned and checked, ready to save. `current` is what is live now. */
export function cleanCollection(
  c: Collection,
  raw: unknown,
  current: Item[],
): Item[] {
  if (!Array.isArray(raw)) throw new InputError("Nothing to save.");
  if (!raw.length) throw new InputError(`Keep at least one ${c.singular}.`);
  if (raw.length > 500) throw new InputError("That's too many records.");
  const items = raw.map((entry) => {
    const title = String((entry as Item)?.[c.titleKey] ?? "").trim();
    return cleanRecord(c.fields, entry, title ? `${title}: ` : "");
  });

  if (c.fields.some((f) => f.key === c.idKey)) {
    // The id is typed by the agent (airport code, airline name): it only has to be unique.
    if (c.key === "airports")
      items.forEach((a) => (a.code = String(a.code).toUpperCase()));
    if (
      c.key === "airports" &&
      items.some((a) => !/^[A-Z]{3}$/.test(String(a.code)))
    )
      throw new InputError("An airport code is three letters.");
    const ids = items.map((i) => String(i[c.idKey]).toLowerCase());
    if (new Set(ids).size !== ids.length)
      throw new InputError(
        `Two ${c.label.toLowerCase()} have the same ${c.idKey}.`,
      );
  } else {
    giveIds(items, raw as Item[], c.idKey, c.titleKey);
  }

  const ids = new Set(items.map((i) => String(i[c.idKey])));
  const before = current.map((i) => String(i[c.idKey]));
  if (
    c.fixed &&
    (ids.size !== before.length || before.some((id) => !ids.has(id)))
  ) {
    throw new InputError(`${c.label} can be edited but not added or removed.`);
  }
  const gone = (c.keep ?? []).find((id) => before.includes(id) && !ids.has(id));
  if (gone)
    throw new InputError(
      `"${gone}" can't be deleted: the website or the Umrah builder depends on it. You can still edit it.`,
    );
  const problem = c.check?.(items);
  if (problem) throw new InputError(problem);
  return items;
}
