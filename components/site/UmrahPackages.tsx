"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Bus,
  CalendarDays,
  Check,
  Info,
  Landmark,
  Maximize2,
  Plane,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/site/contact";
import {
  PACKAGE_INCLUDES,
  PACKAGE_NOTICE,
  PACKAGE_SHARING,
  umrahPackages,
  type PackageHotel,
  type PackageSharing,
  type PackageTier,
  type UmrahPackage,
} from "@/lib/site/umrah-packages";
import { useInquire } from "./InquireContext";
import { WhatsAppIcon } from "./icons";

const getDurations = () => [...new Set(umrahPackages.map((p) => p.days))].sort((a, b) => a - b);

const tierStyle: Record<PackageTier, string> = {
  Economy: "bg-secondary text-primary",
  Standard: "bg-brand-cyan/15 text-brand-cyan",
  Comfort: "bg-primary/10 text-primary",
  Premium: "bg-cta text-white",
};

const pkr = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;

export default function UmrahPackages() {
  const [days, setDays] = useState<number | "all">("all");
  const [sharing, setSharing] = useState<PackageSharing>("quad");
  const [flyer, setFlyer] = useState<UmrahPackage | null>(null);
  const closeFlyer = useCallback(() => setFlyer(null), []);

  const list = useMemo(() => {
    const filtered = days === "all" ? umrahPackages : umrahPackages.filter((p) => p.days === days);
    return [...filtered].sort(
      (a, b) => (a.prices[sharing] ?? Infinity) - (b.prices[sharing] ?? Infinity)
    );
  }, [days, sharing]);

  return (
    <section className="bg-white pb-20 pt-8 md:pb-28">
      <div className="container-site">
        {/* Filters */}
        <div className="flex flex-col gap-4 rounded-[2rem] border border-border p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Duration</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Chip active={days === "all"} onClick={() => setDays("all")}>
                All
              </Chip>
              {getDurations().map((d) => (
                <Chip key={d} active={days === d} onClick={() => setDays(d)}>
                  {d} days
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Room sharing
            </p>
            <div className="mt-2 flex gap-1 rounded-full bg-surface p-1" role="group" aria-label="Room sharing">
              {PACKAGE_SHARING.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={sharing === s.id}
                  title={`${s.perRoom} people per room`}
                  onClick={() => setSharing(s.id)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-semibold transition",
                    sharing === s.id ? "bg-primary text-white shadow-sm" : "text-navy/70 hover:text-navy"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 flex items-start gap-2 rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-navy">
          <Info className="mt-0.5 size-4 shrink-0" />
          {PACKAGE_NOTICE}
        </p>

        <p className="mt-6 text-sm text-muted-foreground">
          {list.length} packages · prices per person in{" "}
          <span className="font-semibold text-navy">
            {PACKAGE_SHARING.find((s) => s.id === sharing)!.label.toLowerCase()}
          </span>{" "}
          sharing, lowest first
        </p>

        <motion.div layout className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <PackageCard key={p.id} pkg={p} sharing={sharing} onFlyer={() => setFlyer(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Build your own */}
        <div className="mt-14 flex flex-col items-start gap-5 overflow-hidden rounded-[2rem] bg-navy p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-teal text-navy">
              <Sparkles className="size-7" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold">Want different dates or hotels?</h2>
              <p className="mt-1 max-w-xl text-white/75">
                Build your own Umrah. Pick your route, hotels, travellers and transport to see an
                estimate.
              </p>
            </div>
          </div>
          <Link
            href="/umrah-planner"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-white/85"
          >
            Open Umrah builder
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <FlyerModal pkg={flyer} onClose={closeFlyer} />
    </section>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-semibold transition",
        active ? "border-primary bg-primary text-white" : "border-border bg-white text-navy hover:border-primary/50"
      )}
    >
      {children}
    </button>
  );
}

function HotelRow({ city, hotel }: { city: string; hotel: PackageHotel }) {
  const details = [hotel.distance, hotel.shuttle && "shuttle service", hotel.note].filter(Boolean).join(" · ");
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-primary">
        {city === "Makkah" ? <Landmark className="size-4" /> : <Building2 className="size-4" />}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {city} · {hotel.nights} nights
        </p>
        <p className="font-semibold leading-snug text-navy">{hotel.name}</p>
        {details && (
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            {hotel.shuttle && <Bus className="size-3.5 shrink-0" />}
            {details}
          </p>
        )}
      </div>
    </div>
  );
}

function PackageCard({
  pkg: p,
  sharing,
  onFlyer,
}: {
  pkg: UmrahPackage;
  sharing: PackageSharing;
  onFlyer: () => void;
}) {
  const { openWith } = useInquire();
  const price = p.prices[sharing];
  const sharingLabel = PACKAGE_SHARING.find((s) => s.id === sharing)!.label;
  const message = `Assalam o Alaikum, I'm interested in the Ramadan Umrah ${p.name} (${p.days} days, ${p.dates}, ${p.makkah.name} / ${p.madinah.name}), ${sharingLabel.toLowerCase()} sharing. Please confirm availability.`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10",
        p.tier === "Premium" ? "border-cta/50" : "border-border"
      )}
    >
      {/* Flyer */}
      <button
        type="button"
        onClick={onFlyer}
        aria-label={`View the ${p.name} flyer full size`}
        className="group/flyer relative block aspect-[4/5] w-full overflow-hidden border-b border-border bg-surface"
      >
        <Image
          src={p.flyer}
          alt={`T&T Ramadan Umrah 2027 ${p.name} flyer`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
          className="object-cover transition duration-500 group-hover/flyer:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <Maximize2 className="size-3.5" />
          View full size
        </span>
      </button>

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-navy text-white">
            <span className="text-center leading-none">
              <span className="block text-xl font-extrabold">{p.days}</span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/70">days</span>
            </span>
          </span>
          <div>
            <h3 className="flex flex-wrap items-center gap-2 font-bold text-navy">
              {p.name}
              {p.tier && (
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", tierStyle[p.tier])}>{p.tier}</span>
              )}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
              <Plane className="size-4 shrink-0" />
              {p.airline}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="space-y-4">
          <HotelRow city="Makkah" hotel={p.makkah} />
          <HotelRow city="Madinah" hotel={p.madinah} />
        </div>

        <div className="mt-4 space-y-1 rounded-2xl bg-surface p-3 text-xs text-navy">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" />
              {p.dates}
            </span>
            {p.badge && <span className="rounded-full bg-navy px-2 py-0.5 text-[10px] font-bold text-white">{p.badge}</span>}
          </p>
          {p.flights.map((f) => (
            <p key={f} className="flex items-center gap-1.5 font-medium">
              <Plane className="size-3.5 shrink-0 text-muted-foreground" />
              {f}
            </p>
          ))}
          <p className="pt-1 text-muted-foreground">
            Baggage {p.baggage}. {p.returnNote}.
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {PACKAGE_INCLUDES.map((i) => (
            <li key={i} className="inline-flex items-center gap-1 text-xs font-medium text-foreground/75">
              <Check className="size-3 text-cta" strokeWidth={3} />
              {i}
            </li>
          ))}
        </ul>

        {/* All sharing prices */}
        <div className="mt-5 grid grid-cols-4 gap-1.5">
          {PACKAGE_SHARING.map((s) => {
            const v = p.prices[s.id];
            const active = s.id === sharing;
            return (
              <div
                key={s.id}
                className={cn(
                  "rounded-xl px-1 py-2 text-center transition",
                  active ? "bg-primary text-white" : "bg-surface text-navy"
                )}
              >
                <p className={cn("text-[10px] font-semibold uppercase", active ? "text-white/75" : "text-muted-foreground")}>
                  {s.label}
                </p>
                <p className="mt-0.5 text-xs font-bold">{v ? `${Math.round(v / 1000)}k` : "—"}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-xs text-muted-foreground">{sharingLabel} · per person</p>
            {price ? (
              <p className="text-2xl font-extrabold text-primary">{pkr(price)}</p>
            ) : (
              <p className="text-sm font-semibold text-muted-foreground">Not offered in {sharingLabel.toLowerCase()}</p>
            )}
          </div>
          <div className="flex gap-2">
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask about this package on WhatsApp"
              className="grid size-10 place-items-center rounded-full border border-border text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => openWith({ interest: "Umrah", message })}
              className="whitespace-nowrap rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-white transition hover:bg-cta-hover"
            >
              Book now
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function FlyerModal({ pkg, onClose }: { pkg: UmrahPackage | null; onClose: () => void }) {
  useEffect(() => {
    if (!pkg) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [pkg, onClose]);

  return (
    <AnimatePresence>
      {pkg && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/90 p-4 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Package flyer"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
          <motion.div
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            className="relative h-[85vh] w-[min(92vw,calc(85vh*0.72))] overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={pkg.flyer}
              alt={`T&T Ramadan Umrah 2027 ${pkg.name} flyer`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
