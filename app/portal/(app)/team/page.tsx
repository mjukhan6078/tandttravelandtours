import TeamPanel from "@/components/portal/TeamPanel";
import {
  MIN_PASSWORD,
  listAgents,
  publicAgent,
  requireAgent,
} from "@/lib/portal/auth";

export const metadata = { title: "Team and password" };

export default async function TeamPage() {
  const me = await requireAgent();
  // Agents see only themselves; the owner sees everyone.
  const agents = me.role === "owner" ? await listAgents() : [me];
  return (
    <TeamPanel
      me={publicAgent(me)}
      initial={agents.map(publicAgent)}
      min={MIN_PASSWORD}
    />
  );
}
