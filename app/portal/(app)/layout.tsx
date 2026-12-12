import PortalShell from "@/components/portal/PortalShell";
import { requireAgent } from "@/lib/portal/auth";

export const dynamic = "force-dynamic";

/** Layouts aren't re-run on every navigation, so each page under here also calls requireAgent(). */
export default async function PortalAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const agent = await requireAgent();
  return (
    <PortalShell agent={{ name: agent.name, role: agent.role }}>
      {children}
    </PortalShell>
  );
}
