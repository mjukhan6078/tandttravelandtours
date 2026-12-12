import { ChevronRight } from "lucide-react";
import Link from "next/link";
import RateForm from "@/components/portal/RateForm";
import InquiryRow from "@/components/portal/InquiryRow";
import { COLLECTION_ICONS } from "@/components/portal/icons";
import { card } from "@/components/portal/ui";
import { listInquiries } from "@/lib/inquire/store";
import { requireAgent } from "@/lib/portal/auth";
import { loadCatalog } from "@/lib/portal/catalog-store";
import { COLLECTIONS } from "@/lib/portal/schema";
import { DEFAULT_SAR_RATE, defaultCatalog } from "@/lib/site/catalog";

export const metadata = { title: "Overview" };

export default async function PortalHome() {
  const agent = await requireAgent();
  const [{ saved }, inquiries] = await Promise.all([
    loadCatalog(),
    listInquiries(),
  ]);
  const catalog = { ...defaultCatalog(), ...saved };
  const recent = inquiries.slice(-4).reverse();

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-navy">
        Assalam o Alaikum, {agent.name.split(" ")[0]}
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Pick a service to change what the website shows. Saved changes go live
        straight away.
      </p>

      <RateForm rate={saved.sarToPkr ?? DEFAULT_SAR_RATE} />

      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {COLLECTIONS.map((c) => {
          const Icon = COLLECTION_ICONS[c.key];
          return (
            <li key={c.key}>
              <Link
                href={`/portal/services/${c.key}`}
                className={`${card} flex h-full items-start gap-4 p-4 transition-colors hover:border-primary/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-ring`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-navy">{c.label}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {catalog[c.key].length}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {c.blurb}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold text-navy">
          Latest website queries
        </h2>
        <Link
          href="/portal/inquiries"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          All {inquiries.length}
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className={`${card} mt-3 divide-y divide-border`}>
        {recent.map((q) => (
          <InquiryRow key={q.id} q={q} />
        ))}
        {!recent.length && (
          <li className="px-4 py-8 text-center text-sm text-muted-foreground">
            No queries yet. They appear here when a customer sends one from the
            website.
          </li>
        )}
      </ul>
    </>
  );
}
