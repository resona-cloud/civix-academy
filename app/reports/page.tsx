import { ReportingDashboard } from "@/components/instructor-operations/reporting-dashboard";
import { RoleGate } from "@/components/auth/role-gate";
import { hasAnyRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { getReport } from "@/lib/people/queries";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const user = await getCurrentProfile();
  if (!hasAnyRole(user, ["admin"])) return <RoleGate roles={["admin"]} user={user}>{null}</RoleGate>;
  return <ReportingDashboard report={await getReport()} />;
}
