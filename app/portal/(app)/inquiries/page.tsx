import InquiryRow from "@/components/portal/InquiryRow";
import { card } from "@/components/portal/ui";
import { listInquiries } from "@/lib/inquire/store";
import { requireAgent } from "@/lib/portal/auth";

export const metadata = { title: "Website queries" };

export default async function InquiriesPage() {
  await requireAgent();
  const all = (await listInquiries()).reverse();
  // shortcut: shows the newest 200 with no paging or search; add them when the office needs older ones.
  const shown = all.slice(0, 200);
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-navy">
        Website queries
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Every query sent from the website forms and the Umrah builder, newest
        first.
        {all.length > shown.length &&
          ` Showing the newest ${shown.length} of ${all.length}.`}
      </p>
      <ul className={`${card} mt-6 divide-y divide-border`}>
        {shown.map((q) => (
          <InquiryRow key={q.id} q={q} />
        ))}
        {!shown.length && (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">
            No queries yet. They appear here when a customer sends one from the
            website.
          </li>
        )}
      </ul>
    </>
  );
}
