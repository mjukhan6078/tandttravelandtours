import type { InquiryRecord } from "@/lib/inquire/types";

const KIND: Record<InquiryRecord["type"], string> = {
  contact: "Contact form",
  quote: "Quote request",
  inquire: "Inquiry",
};
const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

/** One website query, as listed on the overview and the queries page. */
export default function InquiryRow({ q }: { q: InquiryRecord }) {
  const digits = q.phone.replace(/\D/g, "").replace(/^0(?=3)/, "92");
  return (
    <li className="px-4 py-3.5 sm:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-semibold text-navy">{q.name}</p>
        <p className="text-xs text-muted-foreground">{when(q.createdAt)}</p>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {[
          KIND[q.type],
          q.interest,
          q.channel === "email" ? "sent by email" : "opened in WhatsApp",
        ]
          .filter(Boolean)
          .join(", ")}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <a
          href={`https://wa.me/${digits}`}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-primary hover:underline"
        >
          WhatsApp {q.phone}
        </a>
        {q.email && (
          <a
            href={`mailto:${q.email}`}
            className="font-medium text-primary hover:underline"
          >
            {q.email}
          </a>
        )}
      </p>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-navy">
          Read the message
        </summary>
        <p className="mt-2 rounded-lg bg-surface p-3 whitespace-pre-wrap text-foreground">
          {q.message}
        </p>
      </details>
    </li>
  );
}
