import { Mail, MapPin } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import {
  ADDRESS,
  EMAIL,
  MAKKAH_ADDRESS,
  MAKKAH_MAP_URL,
  MAP_URL,
  WHATSAPP2_DISPLAY,
  WHATSAPP2_NAME,
  WHATSAPP2_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NAME,
  waLink,
} from "@/lib/site/contact";
import { WhatsAppIcon } from "./icons";

type Item = { value: string; note: string; href: string; external?: boolean };

/** Each card can hold several entries (two WhatsApp numbers, two offices), each its own link. */
const cards: { label: string; icon: React.ReactNode; tone: string; hover: string; items: Item[] }[] = [
  {
    label: "WhatsApp",
    icon: <WhatsAppIcon className="size-6" />,
    tone: "bg-[#25D366]/10 text-[#1da851] group-hover:bg-[#25D366] group-hover:text-white",
    hover: "hover:text-[#1da851]",
    items: [
      { value: WHATSAPP_DISPLAY, note: WHATSAPP_NAME, href: waLink("Assalam o Alaikum"), external: true },
      {
        value: WHATSAPP2_DISPLAY,
        note: WHATSAPP2_NAME,
        href: `${WHATSAPP2_URL}?text=${encodeURIComponent("Assalam o Alaikum")}`,
        external: true,
      },
    ],
  },
  {
    label: "Support mail",
    icon: <Mail className="size-6" />,
    tone: "bg-secondary text-primary group-hover:bg-primary group-hover:text-white",
    hover: "hover:text-primary",
    items: [{ value: EMAIL, note: "We reply within a day", href: `mailto:${EMAIL}` }],
  },
  {
    label: "Our offices",
    icon: <MapPin className="size-6" />,
    tone: "bg-brand-cyan/10 text-brand-cyan group-hover:bg-brand-cyan group-hover:text-white",
    hover: "hover:text-brand-cyan",
    items: [
      { value: "Karachi", note: ADDRESS, href: MAP_URL, external: true },
      { value: "Makkah", note: MAKKAH_ADDRESS, href: MAKKAH_MAP_URL, external: true },
    ],
  },
];

export default function ContactCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <AnimatedSection key={c.label} delay={i * 0.07}>
          <div className="group flex h-full flex-col rounded-3xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl hover:shadow-primary/10">
            <span className={`grid size-12 place-items-center rounded-2xl transition ${c.tone}`}>{c.icon}</span>
            <span className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {c.label}
            </span>
            <ul className="mt-1 space-y-3">
              {c.items.map((it) => (
                <li key={it.value}>
                  <a
                    href={it.href}
                    {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`block font-bold text-navy transition ${c.hover}`}
                  >
                    {it.value}
                    <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{it.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
