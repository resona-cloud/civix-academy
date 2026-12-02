import { LabCatalog } from "@/components/agent-labs/lab-catalog";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

// Still on mock data and not in the nav: admin-only until it is wired to real data.
export default async function LabsPage() {
  const user = await getCurrentProfile();
  return <RoleGate roles={["admin"]} user={user}><LabCatalog /></RoleGate>;
}
