import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

/** Section header as on the reference: icon tile, grey kicker, title, one line, and a "View all" pill. */
export default function ShowcaseHeader({
  icon: Icon,
  eyebrow,
  title,
  text,
  href,
  linkLabel = "View all",
}: {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="flex items-start gap-4">
        <span className="mt-1 hidden size-12 shrink-0 place-items-center rounded-2xl border border-border bg-secondary text-navy sm:grid">
          <Icon className="size-5" />
        </span>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-1.5 text-[1.625rem] font-bold leading-tight tracking-[-0.035em] text-navy md:text-[1.875rem]">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{text}</p>
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[13px] font-semibold text-navy transition hover:bg-secondary sm:inline-flex"
        >
          {linkLabel} <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
