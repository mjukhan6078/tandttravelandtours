"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hotel as HotelIcon,
  Landmark,
  MapPin,
  Route,
  Users,
} from "lucide-react";
import { HOTEL_CITIES, formatDistance, formatPKR, hotels, lowestRate, walkMinutes } from "@/lib/site/hotels";
import { transportRoutes, transportVehicles } from "@/lib/site/transport";
import { ZIARAAT_CITIES, ziaraatTours } from "@/lib/site/ziaraat";
import { cn } from "@/lib/utils";
import HotelPhoto from "./HotelPhoto";
import ShowcaseHeader from "./ShowcaseHeader";

type Chip = { id: string; label: string };

/** Header, filter chips with counts and a sideways row of cards. */
function Showcase<T>({
  header,
  chips,
  items,
  groupOf,
  card,
  keyOf,
  surface,
}: {
  header: ReactNode;
  chips: Chip[];
  items: T[];
  groupOf: (item: T) => string;
  card: (item: T) => ReactNode;
  keyOf: (item: T) => string;
  surface?: boolean;
}) {
  const [chip, setChip] = useState("all");
  const row = useRef<HTMLDivElement>(null);
  const shown = chip === "all" ? items : items.filter((i) => groupOf(i) === chip);
  const scroll = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });
  const arrow =
    "grid size-9 place-items-center rounded-full border border-border bg-white text-navy transition hover:bg-secondary";

  return (
    <section className={cn("py-12 md:py-16", surface && "bg-surface")}>
      <div className="container-site">
        {header}
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {[{ id: "all", label: "All" }, ...chips].map((c) => {
              const count = c.id === "all" ? items.length : items.filter((i) => groupOf(i) === c.id).length;
              const active = chip === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChip(c.id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
                    active ? "border-primary bg-primary text-white" : "border-border bg-white text-navy hover:bg-secondary"
                  )}
                >
                  {c.label}
                  <span
                    className={cn(
                      "grid min-w-5 place-items-center rounded-full px-1.5 text-[11px]",
                      active ? "bg-white/20" : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Scroll back" className={arrow}>
              <ChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Scroll forward" className={arrow}>
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
        <div ref={row} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
          {shown.map((item) => (
            <div key={keyOf(item)} className="w-[17.5rem] shrink-0 snap-start">
              {card(item)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const cardClass = "flex h-full flex-col rounded-[1.25rem] border border-border bg-white p-2.5 transition hover:shadow-xl hover:shadow-navy/5";

function CardFooter({ price, unit, href, action }: { price: string; unit: string; href: string; action: string }) {
  return (
    <div className="mt-auto flex items-end justify-between gap-2 border-t border-border px-1.5 pt-3">
      <p className="leading-tight">
        <span className="block text-[11px] text-muted-foreground">From</span>
        <span className="block text-base font-bold text-navy">{price}</span>
        <span className="block text-[11px] text-muted-foreground">{unit}</span>
      </p>
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-cta-hover"
      >
        {action} <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}

// Hotels with a photo first, then nearest to the Haram.
const getStays = () => [...hotels].sort((a, b) => Number(!!b.image) - Number(!!a.image) || a.distanceM - b.distanceM);

export function HomeStays() {
  return (
    <Showcase
      header={
        <ShowcaseHeader
          icon={HotelIcon}
          eyebrow="Hotels near the Haramain"
          title="Handpicked places to stay"
          text="Hotels in Makkah and Madinah, with the price per room per night."
          href="/services/hotels"
        />
      }
      chips={HOTEL_CITIES.map((c) => ({ id: c.id, label: c.name }))}
      items={getStays()}
      groupOf={(h) => h.city}
      keyOf={(h) => h.id}
      card={(h) => (
        <article className={cardClass}>
          <HotelPhoto hotel={h} className="aspect-[4/3] rounded-2xl" sizes="280px" />
          <div className="px-1.5 pb-3 pt-3">
            <h3 className="line-clamp-1 font-semibold text-navy">{h.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span className="line-clamp-1">{h.area}</span>
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-navy">
              {formatDistance(h.distanceM)} to the Haram, {h.shuttle ? "shuttle" : `${walkMinutes(h.distanceM)} min walk`}
            </p>
          </div>
          <CardFooter price={formatPKR(lowestRate(h))} unit="per room, per night" href="/services/hotels" action="View" />
        </article>
      )}
    />
  );
}

export function HomeZiaraat() {
  return (
    <Showcase
      surface
      header={
        <ShowcaseHeader
          icon={Landmark}
          eyebrow="Guided ziaraat"
          title="Visits worth the trip"
          text="Tours of the holy sites in Makkah and Madinah, with a guide and transport."
          href="/services/ziaraat"
        />
      }
      chips={ZIARAAT_CITIES.map((c) => ({ id: c.id, label: c.name }))}
      items={ziaraatTours}
      groupOf={(t) => t.city}
      keyOf={(t) => t.id}
      card={(t) => (
        <article className={cardClass}>
          <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl bg-navy p-4 text-white">
            <Landmark className="absolute -bottom-4 -right-4 size-32 text-white/[0.06]" aria-hidden />
            <span className="w-fit rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold ring-1 ring-white/15">
              {ZIARAAT_CITIES.find((c) => c.id === t.city)?.name}
            </span>
            <ul className="space-y-1 text-xs text-white/75">
              {t.stops.slice(0, 3).map((s) => (
                <li key={s.name} className="line-clamp-1">
                  {s.name}
                </li>
              ))}
              {t.stops.length > 3 && <li className="text-teal">+{t.stops.length - 3} more stops</li>}
            </ul>
          </div>
          <div className="px-1.5 pb-3 pt-3">
            <h3 className="line-clamp-1 font-semibold text-navy">{t.name}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.summary}</p>
            <p className="mt-2 flex gap-3 text-[11px] font-medium text-navy">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" /> {t.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <Route className="size-3.5" /> {t.stops.length} stops
              </span>
            </p>
          </div>
          <CardFooter price={`SAR ${t.sharedSar}`} unit="per person, shared tour" href="/services/ziaraat" action="View" />
        </article>
      )}
    />
  );
}

/** Cheapest trip for each vehicle across all routes, in PKR. */
const fromRate = (id: (typeof transportVehicles)[number]["id"]) => Math.min(...transportRoutes.map((r) => r.rates[id]));

const vehicleSizes = [
  { id: "small", label: "Up to 3 seats" },
  { id: "family", label: "Families" },
  { id: "group", label: "Groups" },
];
const sizeOf = (seats: number) => (seats <= 3 ? "small" : seats <= 7 ? "family" : "group");

export function HomeTransport() {
  return (
    <Showcase
      header={
        <ShowcaseHeader
          icon={Car}
          eyebrow="Transport in Saudi Arabia"
          title="Cars and transfers, ready to go"
          text="Airport pick-ups and city-to-city transfers, priced per vehicle."
          href="/services/transport"
        />
      }
      chips={vehicleSizes}
      items={transportVehicles}
      groupOf={(v) => sizeOf(v.seats)}
      keyOf={(v) => v.id}
      card={(v) => (
        <article className={cardClass}>
          <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-secondary text-navy/25">
            <Car className="size-20" strokeWidth={1.25} />
          </div>
          <div className="px-1.5 pb-3 pt-3">
            <h3 className="font-semibold text-navy">{v.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{v.model}</p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px] font-medium text-navy">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2 py-1.5">
                <Users className="size-3.5" /> {v.seats} seats
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2 py-1.5">
                <Briefcase className="size-3.5" /> {v.bags} bags
              </span>
              {v.perks.map((p) => (
                <span key={p} className="line-clamp-1 rounded-lg bg-secondary px-2 py-1.5">
                  {p}
                </span>
              ))}
            </div>
          </div>
          <CardFooter price={formatPKR(fromRate(v.id))} unit="per vehicle, per trip" href="/services/transport" action="Book" />
        </article>
      )}
    />
  );
}
