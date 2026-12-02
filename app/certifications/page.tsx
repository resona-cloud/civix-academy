import { CertificationCatalog } from "@/components/certifications/certification-catalog";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

// Still on mock data and not in the nav: admin-only until it is wired to real data.
export default async function CertificationsPage() {
  const user = await getCurrentProfile();
  return <RoleGate roles={["admin"]} user={user}><CertificationCatalog /></RoleGate>;
}
