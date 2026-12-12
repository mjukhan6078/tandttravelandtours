import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, ChevronRight, Info, Plane } from "lucide-react";
import { formatPKR } from "@/lib/site/hotels";
import { PACKAGE_INCLUDES, PACKAGE_SEASON, SHOW_SEASON_NOTICE, umrahPackages, type UmrahPackage } from "@/lib/site/umrah-packages";
import ShowcaseHeader from "./ShowcaseHeader";

const fromPrice = (p: UmrahPackage) => Math.min(...Object.values(p.prices).filter((n): n is number => !!n));
const title = (p: UmrahPackage) => `${p.days}-day ${p.tier} Umrah`;

const featured = umrahPackages.find((p) => p.tier === "Premium") ?? umrahPackages[0];
const others = umrahPackages.filter((p) => p !== featured).slice(0, 5);

export default function HomeUmrahPackages() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <ShowcaseHeader
          icon={Building2}
          eyebrow="Umrah packages"
          title="Umrah packages, ready to book"
          text="Flights, visa, hotels in Makkah and Madinah, and transport, with the price per person."
          href="/services/umrah"
        />

        <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <article className="relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-navy p-6 text-white md:p-8">
            <Image src="/makka.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 700px" className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/60 to-navy/10" aria-hidden />
            <div className="absolute left-6 top-6 flex flex-wrap gap-2 md:left-8 md:top-8">
              {[featured.tier, `${featured.days} days`, featured.airline].map((t) => (
                <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/20 backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
            <h3 className="text-3xl font-semibold tracking-[-0.035em] md:text-4xl">{title(featured)}</h3>
            <p className="mt-2 text-sm text-white/75">
              Makkah: {featured.makkah.name}
              {featured.makkah.distance && ` (${featured.makkah.distance})`}. Madinah: {featured.madinah.name}
              {featured.madinah.distance && ` (${featured.madinah.distance})`}.
            </p>
            <p className="mt-3 text-xs text-white/60">{PACKAGE_INCLUDES.join(", ")}</p>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5">
              <p className="leading-tight">
                <span className="block text-xs text-white/60">From</span>
                <span className="block text-2xl font-bold">{formatPKR(fromPrice(featured))}</span>
                <span className="block text-xs text-white/60">per person</span>
              </p>
              <Link
                href="/services/umrah"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-white/85"
              >
                See package <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>

          <div className="rounded-[1.75rem] border border-border bg-white p-3">
            <p className="eyebrow px-3 pt-2">More packages</p>
            <ul className="mt-2 divide-y divide-border">
              {others.map((p) => (
                <li key={p.id}>
                  <Link href="/services/umrah" className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-secondary">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <Image src={p.flyer} alt="" fill sizes="64px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-navy">{title(p)}</span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <Plane className="size-3.5" /> {p.airline}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-navy">
                        {formatPKR(fromPrice(p))} <span className="text-xs font-normal text-muted-foreground">per person</span>
                      </span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-navy" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {SHOW_SEASON_NOTICE && (
          <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
            <Info className="mt-0.5 size-3.5 shrink-0" />
            Prices are from our {PACKAGE_SEASON} flyers. We confirm current prices and availability before you book.
          </p>
        )}
      </div>
    </section>
  );
}
