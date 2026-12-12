import Link from "next/link";
import { CheckCheck, Sparkles } from "lucide-react";
import { SITE_NAME, WHATSAPP_DISPLAY, waLink } from "@/lib/site/contact";
import { formatPKR } from "@/lib/site/hotels";
import { umrahPackages } from "@/lib/site/umrah-packages";
import { WhatsAppIcon } from "./icons";

// The example reply quotes the cheapest real package, so it never drifts from the price list.
const getCheapest = () => umrahPackages
  .map((p) => ({ p, price: Math.min(...Object.values(p.prices).filter((n): n is number => !!n)) }))
  .sort((a, b) => a.price - b.price)[0];

const steps = [
  { title: "Send your plan", text: "Message your dates, travellers and budget, in English or Urdu." },
  { title: "Get prices right away", text: "Our WhatsApp assistant replies with package, hotel and transport prices." },
  { title: "We book it for you", text: "A team member confirms the price, books everything and sends your documents." },
];

export default function HomeWhatsApp() {
  const cheapest = getCheapest();
  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-surface p-6 md:p-10 lg:grid-cols-[1.1fr_auto_1fr]">
          <div>
            <p className="eyebrow">WhatsApp assistant</p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-navy md:text-5xl">
              Your whole trip, on WhatsApp.
            </h2>
            <p className="mt-4 max-w-md text-[15px] text-muted-foreground">
              Ask about packages, hotels, visas and transport any time. You get prices straight away, and our team
              takes over when you are ready to book.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={waLink("Assalam o Alaikum, I'd like to plan an Umrah.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-cta-hover"
              >
                <WhatsAppIcon className="size-4" /> Chat on {WHATSAPP_DISPLAY}
              </a>
              <Link
                href="/umrah-planner"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-secondary"
              >
                <Sparkles className="size-4" /> Build my Umrah
              </Link>
            </div>
          </div>

          {/* Example chat */}
          <div className="mx-auto w-64 rounded-[2.25rem] border-[6px] border-navy bg-[#efeae2] shadow-2xl shadow-navy/20" aria-hidden>
            <div className="flex items-center gap-2 rounded-t-[1.75rem] bg-[#075e54] px-4 pb-3 pt-5 text-white">
              <span className="grid size-8 place-items-center rounded-full bg-white/20 text-[11px] font-bold">T&T</span>
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold">{SITE_NAME}</span>
                <span className="block text-[10px] text-white/70">online</span>
              </span>
            </div>
            <div className="space-y-2 px-3 pb-6 pt-4 text-[12px] leading-snug text-[#111b21]">
              <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2">
                Assalam o Alaikum, Umrah for 2 adults, {cheapest.p.days} days. What does it cost?
                <CheckCheck className="ml-1 inline size-3.5 text-[#53bdeb]" />
              </p>
              <p className="w-fit max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2">
                Wa Alaikum Assalam! Our {cheapest.p.days}-day packages start from{" "}
                <b>{formatPKR(cheapest.price)}</b> per person, with flights, visa, hotels and transport.
              </p>
              <p className="w-fit max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2">
                Which month would you like to travel? A team member will confirm the final price.
              </p>
            </div>
          </div>

          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-border">
                <span className="text-2xl font-bold tracking-tight text-[#1da851]">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-semibold text-navy">{s.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
