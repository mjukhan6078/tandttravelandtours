"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BedDouble,
  CalendarDays,
  Car,
  Clock,
  Compass,
  Hotel,
  Landmark,
  MapPin,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AIRPORT_REGIONS, CABINS, airportByCode, airports } from "@/lib/site/flights";
import { HOTEL_CITIES, hotels } from "@/lib/site/hotels";
import { transportRoutes } from "@/lib/site/transport";
import { ZIARAAT_CITIES, ziaraatTours } from "@/lib/site/ziaraat";
import { cn } from "@/lib/utils";
import { useInquire } from "./InquireContext";

const TABS = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "stays", label: "Stays", icon: Hotel },
  { id: "tours", label: "Tours", icon: Compass },
  { id: "cars", label: "Cars", icon: Car },
  { id: "umrah", label: "Umrah", icon: Landmark },
] as const;
type TabId = (typeof TABS)[number]["id"];

const COUNTS = Array.from({ length: 20 }, (_, i) => i + 1);
const pakistanAirports = () => airports.filter((a) => a.region === "Pakistan");
// Pick-up and drop-off points only: tours ("Makkah ziaraat", "Taif and back") and visa variants are left out.
const getPlaces = () => [...new Set(transportRoutes.flatMap((r) => [r.from, r.to]))].filter((p) => !/ziaraat|and back|\(/i.test(p)).sort();
const UMRAH_LENGTHS = ["Any length", "7 to 10 days", "14 to 15 days", "20 to 21 days", "28 days or more"];

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const pretty = (iso: string) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
const airport = (code: string) => {
  const a = airportByCode(code);
  return `${a.city} (${a.code})`;
};
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

type Send = (e: FormEvent, interest: string, what: string, rows: [string, string][]) => void;

const controlClass = "w-full min-w-0 cursor-pointer appearance-none bg-transparent text-sm font-semibold text-navy outline-none";

/** One labelled box in the search card. */
function Field({
  icon: Icon,
  label,
  id,
  children,
  className,
}: {
  icon: LucideIcon;
  label: string;
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-secondary px-4 py-2.5 ring-navy transition focus-within:bg-white focus-within:ring-2",
        className
      )}
    >
      <label htmlFor={id} className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </label>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}

function CountSelect({ id, value, onChange, word }: { id: string; value: string; onChange: (v: string) => void; word: string }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={controlClass}>
      {COUNTS.map((n) => (
        <option key={n} value={n}>
          {plural(n, word)}
        </option>
      ))}
    </select>
  );
}

function DateInput({
  id,
  value,
  onChange,
  min,
  required,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  min: string;
  required?: boolean;
}) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      min={min}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className={controlClass}
      // `min` comes from the visitor's clock, which can differ from the server's.
      suppressHydrationWarning
    />
  );
}

function SubmitButton({ className }: { className?: string }) {
  return (
    <button
      type="submit"
      className={cn("inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-white transition hover:bg-cta-hover", className)}
    >
      <Search className="size-4" />
      Search
    </button>
  );
}

function PlaceOptions({ places }: { places: string[] }) {
  return places.map((p) => (
    <option key={p} value={p}>
      {p}
    </option>
  ));
}

function AirportOptions() {
  return AIRPORT_REGIONS.map((region) => (
    <optgroup key={region} label={region}>
      {airports
        .filter((a) => a.region === region)
        .map((a) => (
          <option key={a.code} value={a.code}>
            {a.city} ({a.code})
          </option>
        ))}
    </optgroup>
  ));
}

function FlightsForm({ send, today }: { send: Send; today: string }) {
  const [trip, setTrip] = useState<"oneway" | "return">("return");
  const [cabin, setCabin] = useState<string>(CABINS[0]);
  const [from, setFrom] = useState("KHI");
  const [to, setTo] = useState("JED");
  const [depart, setDepart] = useState("");
  const [back, setBack] = useState("");
  const [people, setPeople] = useState("1");
  const trips = [
    { id: "oneway", label: "One way" },
    { id: "return", label: "Round trip" },
  ] as const;

  return (
    <form
      onSubmit={(e) =>
        send(e, "Tickets", "a flight", [
          ["Trip", trip === "return" ? "Round trip" : "One way"],
          ["From", airport(from)],
          ["To", airport(to)],
          ["Depart", pretty(depart)],
          ["Return", trip === "return" ? pretty(back) : ""],
          ["Passengers", people],
          ["Cabin", cabin],
        ])
      }
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Trip type" className="flex gap-1 rounded-full bg-secondary p-1">
          {trips.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={trip === t.id}
              onClick={() => setTrip(t.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition",
                trip === t.id ? "bg-primary text-white" : "text-navy hover:bg-white"
              )}
            >
              {t.label}
            </button>
          ))}
          <Link href="/services/flights" className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-navy hover:bg-white">
            Multi-city
          </Link>
        </div>
        <select
          aria-label="Cabin class"
          value={cabin}
          onChange={(e) => setCabin(e.target.value)}
          className="cursor-pointer rounded-full bg-secondary px-4 py-2 text-[13px] font-semibold text-navy outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          {CABINS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-[2fr_0.8fr_0.8fr_0.75fr_auto]">
        <div className="relative col-span-2 grid gap-2 sm:grid-cols-2 lg:col-span-1">
          <Field icon={PlaneTakeoff} label="From" id="hs-from">
            <select id="hs-from" value={from} onChange={(e) => setFrom(e.target.value)} className={controlClass}>
              <AirportOptions />
            </select>
          </Field>
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            aria-label="Swap from and to"
            className="absolute left-1/2 top-1/2 z-10 hidden size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white ring-4 ring-white transition hover:bg-cta-hover sm:grid"
          >
            <ArrowLeftRight className="size-4" />
          </button>
          <Field icon={PlaneLanding} label="To" id="hs-to" className="sm:pl-7">
            <select id="hs-to" value={to} onChange={(e) => setTo(e.target.value)} className={controlClass}>
              <AirportOptions />
            </select>
          </Field>
        </div>
        <Field icon={CalendarDays} label="Departure" id="hs-depart">
          <DateInput id="hs-depart" value={depart} onChange={setDepart} min={today} required />
        </Field>
        {trip === "return" ? (
          <Field icon={CalendarDays} label="Return" id="hs-return">
            <DateInput id="hs-return" value={back} onChange={setBack} min={depart || today} required />
          </Field>
        ) : (
          <button
            type="button"
            onClick={() => setTrip("return")}
            className="rounded-2xl border border-dashed border-input px-4 py-2.5 text-left text-[13px] font-semibold text-muted-foreground transition hover:border-navy hover:text-navy"
          >
            + Add return
          </button>
        )}
        <Field icon={Users} label="Passengers" id="hs-people">
          <CountSelect id="hs-people" value={people} onChange={setPeople} word="passenger" />
        </Field>
        <SubmitButton />
      </div>
    </form>
  );
}

function StaysForm({ send, today }: { send: Send; today: string }) {
  const [place, setPlace] = useState("makkah");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const city = HOTEL_CITIES.find((c) => c.id === place);

  return (
    <form
      onSubmit={(e) =>
        send(e, "Hotels", "a hotel", [
          ["Hotel", city ? `Any hotel in ${city.name}` : (hotels.find((h) => h.id === place)?.name ?? "")],
          ["Check-in", pretty(checkIn)],
          ["Check-out", pretty(checkOut)],
          ["Guests", guests],
          ["Rooms", rooms],
        ])
      }
      className="grid grid-cols-2 gap-2 lg:grid-cols-[1.5fr_0.85fr_0.85fr_0.7fr_0.65fr_auto]"
    >
      <Field icon={MapPin} label="City or hotel" id="hs-hotel" className="col-span-2 lg:col-span-1">
        <select id="hs-hotel" value={place} onChange={(e) => setPlace(e.target.value)} className={controlClass}>
          {HOTEL_CITIES.map((c) => (
            <optgroup key={c.id} label={c.name}>
              <option value={c.id}>Any hotel in {c.name}</option>
              {hotels
                .filter((h) => h.city === c.id)
                .map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field icon={CalendarDays} label="Check-in" id="hs-in">
        <DateInput id="hs-in" value={checkIn} onChange={setCheckIn} min={today} required />
      </Field>
      <Field icon={CalendarDays} label="Check-out" id="hs-out">
        <DateInput id="hs-out" value={checkOut} onChange={setCheckOut} min={checkIn || today} required />
      </Field>
      <Field icon={Users} label="Guests" id="hs-guests">
        <CountSelect id="hs-guests" value={guests} onChange={setGuests} word="guest" />
      </Field>
      <Field icon={BedDouble} label="Rooms" id="hs-rooms">
        <CountSelect id="hs-rooms" value={rooms} onChange={setRooms} word="room" />
      </Field>
      <SubmitButton className="col-span-2 lg:col-span-1" />
    </form>
  );
}

function ToursForm({ send, today }: { send: Send; today: string }) {
  const [tour, setTour] = useState("any");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");

  return (
    <form
      onSubmit={(e) =>
        send(e, "Ziaraat", "a ziaraat tour", [
          ["Tour", ziaraatTours.find((t) => t.id === tour)?.name ?? "Any ziaraat tour"],
          ["Date", pretty(date)],
          ["Travellers", people],
        ])
      }
      className="grid gap-2 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_0.8fr_auto]"
    >
      <Field icon={MapPin} label="Ziaraat tour" id="hs-tour" className="md:col-span-2 lg:col-span-1">
        <select id="hs-tour" value={tour} onChange={(e) => setTour(e.target.value)} className={controlClass}>
          <option value="any">Any ziaraat tour</option>
          {ZIARAAT_CITIES.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {ziaraatTours
                .filter((t) => t.city === c.id)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.duration})
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field icon={CalendarDays} label="Date" id="hs-tour-date">
        <DateInput id="hs-tour-date" value={date} onChange={setDate} min={today} required />
      </Field>
      <Field icon={Users} label="Travellers" id="hs-tour-people">
        <CountSelect id="hs-tour-people" value={people} onChange={setPeople} word="traveller" />
      </Field>
      <SubmitButton />
    </form>
  );
}

function CarsForm({ send, today }: { send: Send; today: string }) {
  const [from, setFrom] = useState(getPlaces().find((p) => p.startsWith("Jeddah")) ?? getPlaces()[0]);
  const [to, setTo] = useState(getPlaces().find((p) => p.startsWith("Makkah")) ?? getPlaces()[1]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("2");

  return (
    <form
      onSubmit={(e) =>
        send(e, "Transport", "a car", [
          ["Pick-up", from],
          ["Drop-off", to],
          ["Date", pretty(date)],
          ["Time", time],
          ["Passengers", people],
        ])
      }
      className="grid gap-2 md:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.85fr_0.6fr_0.75fr_auto]"
    >
      <Field icon={MapPin} label="Pick-up" id="hs-car-from">
        <select id="hs-car-from" value={from} onChange={(e) => setFrom(e.target.value)} className={controlClass}>
          <PlaceOptions places={getPlaces()} />
        </select>
      </Field>
      <Field icon={MapPin} label="Drop-off" id="hs-car-to">
        <select id="hs-car-to" value={to} onChange={(e) => setTo(e.target.value)} className={controlClass}>
          <PlaceOptions places={getPlaces()} />
        </select>
      </Field>
      <Field icon={CalendarDays} label="Pick-up date" id="hs-car-date">
        <DateInput id="hs-car-date" value={date} onChange={setDate} min={today} required />
      </Field>
      <Field icon={Clock} label="Time" id="hs-car-time">
        <input id="hs-car-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={controlClass} />
      </Field>
      <Field icon={Users} label="Passengers" id="hs-car-people">
        <CountSelect id="hs-car-people" value={people} onChange={setPeople} word="passenger" />
      </Field>
      <SubmitButton />
    </form>
  );
}

function UmrahForm({ send, today }: { send: Send; today: string }) {
  const [from, setFrom] = useState("KHI");
  const [date, setDate] = useState("");
  const [length, setLength] = useState(UMRAH_LENGTHS[0]);
  const [people, setPeople] = useState("2");

  return (
    <form
      onSubmit={(e) =>
        send(e, "Umrah", "an Umrah package", [
          ["Flying from", airport(from)],
          ["Travel date", pretty(date)],
          ["Length", length === UMRAH_LENGTHS[0] ? "" : length],
          ["Travellers", people],
        ])
      }
    >
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr_auto]">
        <Field icon={PlaneTakeoff} label="Flying from" id="hs-umrah-from">
          <select id="hs-umrah-from" value={from} onChange={(e) => setFrom(e.target.value)} className={controlClass}>
            {pakistanAirports().map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} ({a.code})
              </option>
            ))}
          </select>
        </Field>
        <Field icon={CalendarDays} label="Travel date" id="hs-umrah-date">
          <DateInput id="hs-umrah-date" value={date} onChange={setDate} min={today} required />
        </Field>
        <Field icon={Clock} label="Length" id="hs-umrah-length">
          <select id="hs-umrah-length" value={length} onChange={(e) => setLength(e.target.value)} className={controlClass}>
            {UMRAH_LENGTHS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field icon={Users} label="Travellers" id="hs-umrah-people">
          <CountSelect id="hs-umrah-people" value={people} onChange={setPeople} word="traveller" />
        </Field>
        <SubmitButton />
      </div>
      <p className="mt-3 px-1 text-[13px] text-muted-foreground">
        Want to pick the hotels, nights and transport yourself?{" "}
        <Link href="/umrah-planner" className="inline-flex items-center gap-1 font-semibold text-navy underline-offset-4 hover:underline">
          Build your own Umrah <ArrowRight className="size-3.5" />
        </Link>
      </p>
    </form>
  );
}

/** Tabbed search card in the home hero. A search opens the inquiry panel with the details filled in. */
export default function HeroSearch() {
  const [tab, setTab] = useState<TabId>("flights");
  const { openWith } = useInquire();
  const today = todayISO();

  const send: Send = (e, interest, what, rows) => {
    e.preventDefault();
    const details = rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    openWith({ interest, message: `Please send me prices for ${what}.\n${details}` });
  };

  const forms: Record<TabId, ReactNode> = {
    flights: <FlightsForm send={send} today={today} />,
    stays: <StaysForm send={send} today={today} />,
    tours: <ToursForm send={send} today={today} />,
    cars: <CarsForm send={send} today={today} />,
    umrah: <UmrahForm send={send} today={today} />,
  };

  return (
    <div className="w-full text-left">
      <div
        role="tablist"
        aria-label="What are you looking for?"
        className="no-scrollbar mb-3 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur-md"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`hs-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={tab === id}
            aria-controls="hs-panel"
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition",
              tab === id ? "bg-white text-navy shadow-lg" : "text-white/85 hover:bg-white/10"
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>
      <div
        id="hs-panel"
        role="tabpanel"
        aria-labelledby={`hs-tab-${tab}`}
        className="rounded-3xl bg-white p-3 shadow-2xl shadow-black/30 md:p-4"
      >
        {forms[tab]}
      </div>
    </div>
  );
}
