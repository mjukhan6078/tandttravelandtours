"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  CalendarCheck,
  Check,
  Clock,
  Euro,
  FileCheck2,
  Globe2,
  Hourglass,
  Info,
  Lightbulb,
  MapPin,
  PartyPopper,
  Repeat,
  Stamp,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/site/contact";
import {
  TRAVELLERS,
  VISA_DECISION_NOTE,
  VISA_IS_PLACEHOLDER,
  visaSteps,
  visaTypes,
  type Traveller,
  type VisaOption,
  type VisaType,
} from "@/lib/site/visa";
import { useInquire } from "./InquireContext";
import { WhatsAppIcon } from "./icons";
import PageHero from "./PageHero";

/** "an Umrah visa" / "an International visa". */
const withArticle = (name: string) => `${/^[aeiou]/i.test(name) ? "an" : "a"} ${name}`;

const VISA_ICON = { umrah: Stamp, international: Globe2, schengen: Euro } as const;

const FACT_ICON: Record<string, typeof Clock> = {
  Processing: Clock,
  Validity: CalendarCheck,
  Stay: Hourglass,
  Entry: Repeat,
  "Visa type": Globe2,
  "Stay & entry": Hourglass,
  "We help with": FileCheck2,
  "Service fee": Wallet,
  "Embassy fee": Euro,
  Appointment: CalendarCheck,
};

export default function VisaBrowser({ hero }: { hero: React.ComponentProps<typeof PageHero> }) {
  const [visaId, setVisaId] = useState<VisaType["id"]>(visaTypes[0].id);
  const [countryId, setCountryId] = useState("uae");
  const [country, setCountry] = useState("");
  const base = visaTypes.find((v) => v.id === visaId)!;
  const picked = base.countries?.find((c) => c.id === countryId);
  // A picked destination brings its own facts, checklist and notes.
  const visa: VisaType = picked
    ? {
        ...base,
        facts: picked.facts,
        documents: picked.documents,
        notes: picked.notes,
        fee: picked.fee,
        feeNote: picked.feeNote ?? base.feeNote,
      }
    : base;
  const isOther = !!base.countries && !picked;

  // The request names the visa, plus the country for an international one.
  const visaLabel = picked
    ? `a visa for ${picked.name}`
    : isOther && country.trim()
      ? `a visa for ${country.trim()}`
      : withArticle(visa.name);

  return (
    <>
    <PageHero {...hero} bright image={picked?.image ?? base.image ?? hero.image}
      credit={picked?.image ? picked.photoCredit : base.image ? base.photoCredit : hero.credit}
    />
    <section className="bg-white pb-20 pt-8 md:pb-28">
      <div className="container-site">
        {/* Visa type switch */}
        <div role="tablist" aria-label="Choose visa type" className="grid gap-4 md:grid-cols-3">
          {visaTypes.map((v) => {
            const active = v.id === visaId;
            const Icon = VISA_ICON[v.id];
            return (
              <button
                key={v.id}
                role="tab"
                aria-selected={active}
                onClick={() => setVisaId(v.id)}
                className={cn(
                  "group relative flex items-center gap-4 overflow-hidden rounded-3xl border-2 p-5 text-left transition md:p-6",
                  active
                    ? "border-primary bg-secondary/60 shadow-xl shadow-primary/10"
                    : "border-border bg-white hover:border-primary/40"
                )}
              >
                <span
                  className={cn(
                    "grid size-14 shrink-0 place-items-center rounded-2xl transition",
                    active ? "bg-primary text-white" : "bg-surface text-primary"
                  )}
                >
                  <Icon className="size-7" />
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-extrabold text-navy">{v.name}</span>
                  <span className="block text-sm text-muted-foreground">{v.tagline}</span>
                </span>
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full border-2 transition",
                    active ? "border-primary bg-primary text-white" : "border-border"
                  )}
                >
                  {active && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>

        {base.countries && (
          <div className="mt-6">
            <p className="text-sm font-bold text-navy">Choose your destination</p>
            <div role="group" aria-label="Destination" className="mt-3 flex flex-wrap gap-2">
              {[...base.countries, { id: "other", name: "Other country", flag: "🌍" }].map((c) => {
                const active = c.id === countryId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCountryId(c.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
                      active
                        ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                        : "border-border bg-white text-navy hover:border-primary/40"
                    )}
                  >
                    <span aria-hidden>{c.flag}</span>
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {VISA_IS_PLACEHOLDER && (
          <p className="mt-6 flex items-start gap-2 rounded-2xl border border-cta/30 bg-cta/10 px-4 py-3 text-sm text-navy">
            <Info className="mt-0.5 size-4 shrink-0 text-cta" />
            Sample fees shown for illustration. Visa rules change often, so message us to
            confirm the latest requirements and fee.
          </p>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={`${visa.id}-${picked?.id ?? ""}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Overview
              visa={visa}
              title={picked ? `${picked.flag} ${picked.name} visa` : visa.name}
              visaLabel={visaLabel}
              askCountry={isOther}
              country={country}
              onCountry={setCountry}
            />
            {picked?.options ? (
              <>
                <VisaOptions options={picked.options} countryName={picked.name} />
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                  <Steps />
                  <Notes notes={visa.notes} />
                </div>
              </>
            ) : (
              <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
                <Checklist visa={visa} visaLabel={visaLabel} />
                <div className="space-y-8">
                  <Steps />
                  <Notes notes={visa.notes} />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
    </>
  );
}

function Overview({
  visa,
  title,
  visaLabel,
  askCountry,
  country,
  onCountry,
}: {
  visa: VisaType;
  title: string;
  visaLabel: string;
  askCountry: boolean;
  country: string;
  onCountry: (v: string) => void;
}) {
  const { openWith } = useInquire();
  const message = `Assalam o Alaikum, I'd like to apply for ${visaLabel}.`;

  return (
    <div className="mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy to-primary text-white">
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-cta">Who it&apos;s for</p>
          <p className="mt-2 max-w-xl text-white/85">{visa.eligibility}</p>

          {askCountry && (
            <label className="mt-5 flex max-w-md items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy">
              <MapPin className="size-5 shrink-0 text-primary" />
              <span className="flex-1">
                <span className="block text-xs font-semibold text-muted-foreground">Which country?</span>
                <input
                  value={country}
                  onChange={(e) => onCountry(e.target.value)}
                  maxLength={60}
                  placeholder="e.g. UAE, UK, Turkey, Malaysia"
                  className="w-full bg-transparent font-bold outline-none placeholder:font-normal placeholder:text-muted-foreground"
                />
              </span>
            </label>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-white/10 bg-white/5 p-6 md:p-8 lg:border-l lg:border-t-0">
          <div>
            {visa.fee === undefined ? (
              <>
                <p className="text-xs font-medium text-white/60">Fee</p>
                <p className="mt-1 text-3xl font-extrabold">Price on request</p>
              </>
            ) : (
              <>
                <p className="text-xs font-medium text-white/60">
                  {visa.feeLabel ?? (visa.feeSar ? "Visa fee" : "Visa fee from")}
                </p>
                {visa.feeSar && (
                  <p className="mt-1 text-3xl font-extrabold">SAR {visa.feeSar.toLocaleString("en-PK")}</p>
                )}
                <p className={visa.feeSar ? "text-lg font-bold" : "mt-1 text-3xl font-extrabold"}>
                  PKR {visa.fee.toLocaleString("en-PK")}
                  {visa.feePlus && ` + ${visa.feePlus}`}
                </p>
              </>
            )}
            <p className="mt-1 text-sm text-white/70">{visa.feeNote}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openWith({ interest: "Visa", message })}
              className="rounded-full bg-cta px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cta/30 transition hover:bg-cta-hover"
            >
              Apply now
            </button>
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <dl
        className={cn(
          "grid grid-cols-2 border-t border-white/10",
          visa.facts.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
        )}
      >
        {visa.facts.map((f, i) => {
          const Icon = FACT_ICON[f.label] ?? Info;
          return (
            <div
              key={f.label}
              className={cn(
                "flex items-start gap-3 p-5 md:p-6",
                i % 2 === 1 && "border-l border-white/10",
                i >= 2 && "border-t border-white/10 md:border-t-0",
                i === 2 && "md:border-l"
              )}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-cta">
                <Icon className="size-5" />
              </span>
              <div>
                <dt className="text-xs font-medium text-white/60">{f.label}</dt>
                <dd className="mt-0.5 font-bold leading-snug">{f.value}</dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/** One card per visa product, grouped by tab, with its own requirements and price. */
function VisaOptions({ options, countryName }: { options: VisaOption[]; countryName: string }) {
  const { openWith } = useInquire();
  const groups = [...new Set(options.map((o) => o.group))];
  const [group, setGroup] = useState(groups[0]);
  const shown = options.filter((o) => o.group === group);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">{countryName} visa options</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose the visa that suits your trip.</p>
        </div>
        {groups.length > 1 && (
          <div className="flex gap-1 rounded-full bg-surface p-1" role="group" aria-label="Visa group">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition",
                  group === g ? "bg-primary text-white shadow-sm" : "text-navy/70 hover:text-navy"
                )}
              >
                {g}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((o) => {
          const message = `Assalam o Alaikum, I'd like to apply for the ${countryName} ${o.name}.`;
          return (
            <div key={o.id} className="flex flex-col rounded-[2rem] border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-cta/15 text-center leading-none text-navy">
                  <span>
                    <span className="block text-2xl font-extrabold">{o.length}</span>
                    <span className="text-[11px] font-semibold">{o.unit}</span>
                  </span>
                </span>
                <div>
                  <h3 className="font-extrabold text-navy">{o.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="size-3.5 text-primary" />
                    Processing: {o.processing}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-primary">Requirements</p>
              <ul className="mt-2 flex-1 space-y-2">
                {o.requirements.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={3} />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl bg-surface p-4">
                <p className="text-xs font-medium text-muted-foreground">Starting from</p>
                <p className="text-2xl font-extrabold text-navy">PKR {o.pkr.toLocaleString("en-PK")}</p>
                {o.childPkr && (
                  <p className="text-xs text-muted-foreground">
                    Child visa: PKR {o.childPkr.toLocaleString("en-PK")} extra
                  </p>
                )}
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => openWith({ interest: "Visa", message })}
                  className="flex-1 rounded-full bg-cta px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cta/30 transition hover:bg-cta-hover"
                >
                  Apply now
                </button>
                <a
                  href={waLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about the ${o.name} on WhatsApp`}
                  className="grid size-12 place-items-center rounded-full border border-border text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366]/10"
                >
                  <WhatsAppIcon className="size-5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Checklist({ visa, visaLabel }: { visa: VisaType; visaLabel: string }) {
  const [traveller, setTraveller] = useState<Traveller>("adult");
  const [ticked, setTicked] = useState<Record<string, boolean>>({});

  const docs = visa.documents.filter((d) => d.for.includes(traveller));
  const isReady = (id: string, weArrange?: boolean) => weArrange || !!ticked[`${visa.id}:${id}`];
  // Progress and "ready to apply" count mandatory documents only.
  const required = docs.filter((d) => !d.optional);
  const ready = required.filter((d) => isReady(d.id, d.weArrange)).length;
  const missing = required.filter((d) => !isReady(d.id, d.weArrange));
  const done = missing.length === 0;
  const travellerLabel = TRAVELLERS.find((t) => t.id === traveller)!.label.toLowerCase();

  const waText = done
    ? `Assalam o Alaikum, I have all documents ready for ${visaLabel} (${travellerLabel}). How do I send them?`
    : `Assalam o Alaikum, I'm applying for ${visaLabel} (${travellerLabel}). I still need help with: ${missing
        .map((d) => d.title)
        .join(", ")}.`;

  return (
    <div className="rounded-[2rem] border border-border p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-xl font-extrabold text-navy md:text-2xl">
          <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
            <FileCheck2 className="size-5" />
          </span>
          Document checklist
        </h2>
        <div className="flex gap-1 rounded-full bg-surface p-1" role="group" aria-label="Traveller type">
          {TRAVELLERS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={traveller === t.id}
              title={t.hint}
              onClick={() => setTraveller(t.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold transition",
                traveller === t.id ? "bg-white text-primary shadow-sm" : "text-navy/70 hover:text-navy"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        Tick off what you already have. We&apos;ll help with the rest.
      </p>

      {/* Progress */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm font-semibold text-navy">
          <span>
            {ready} of {required.length} required ready
          </span>
          <span className="text-muted-foreground">{Math.round((ready / required.length) * 100)}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
          <motion.div
            animate={{ width: `${(ready / required.length) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "h-full rounded-full",
              done ? "bg-emerald-500" : "bg-gradient-to-r from-brand-cyan to-cta"
            )}
          />
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {docs.map((d) => {
          const checked = isReady(d.id, d.weArrange);
          return (
            <li key={d.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                disabled={d.weArrange}
                onClick={() => setTicked((t) => ({ ...t, [`${visa.id}:${d.id}`]: !t[`${visa.id}:${d.id}`] }))}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition",
                  checked ? "border-primary/20 bg-secondary/60" : "border-border hover:border-primary/40",
                  d.weArrange && "cursor-default"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 transition",
                    checked ? "border-primary bg-primary text-white" : "border-border bg-white"
                  )}
                >
                  {checked && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2 font-semibold text-navy">
                    {d.title}
                    {d.weArrange && (
                      <span className="rounded-full bg-cta/15 px-2 py-0.5 text-[11px] font-bold text-cta">
                        We arrange this
                      </span>
                    )}
                    {d.optional && (
                      <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-muted-foreground ring-1 ring-border">
                        Optional
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{d.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        className={cn(
          "mt-6 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between",
          done ? "bg-emerald-50" : "bg-surface"
        )}
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-navy">
          {done ? (
            <>
              <PartyPopper className="size-5 text-emerald-600" />
              You&apos;re ready to apply!
            </>
          ) : (
            <>
              <BadgeCheck className="size-5 text-primary" />
              {missing.length} item{missing.length > 1 ? "s" : ""} left. We can help you get them.
            </>
          )}
        </p>
        <a
          href={waLink(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
        >
          <WhatsAppIcon className="size-4" />
          {done ? "Send documents" : "Ask for help"}
        </a>
      </div>
    </div>
  );
}

function Steps() {
  return (
    <div className="rounded-[2rem] bg-surface p-6 md:p-8">
      <h2 className="text-xl font-extrabold text-navy">How it works</h2>
      <ol className="relative mt-6 space-y-6 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-0.5 before:bg-primary/15">
        {visaSteps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4">
            <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white ring-4 ring-surface">
              {i + 1}
            </span>
            <div>
              <p className="font-bold text-navy">{s.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Notes({ notes }: { notes: string[] }) {
  return (
    <div className="rounded-[2rem] border border-border p-6 md:p-8">
      <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy">
        <Lightbulb className="size-5 text-cta" />
        Good to know
      </h2>
      <ul className="mt-4 space-y-3">
        {[VISA_DECISION_NOTE, ...notes].map((n) => (
          <li key={n} className="flex gap-2 text-sm text-foreground/80">
            <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={3} />
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
