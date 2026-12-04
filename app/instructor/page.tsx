import { InstructorConsole } from "@/components/instructor-operations/instructor-console";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";
import { hasAnyRole } from "@/lib/auth/guards";
import { getInstructorOverview } from "@/lib/cohorts/queries";

export const dynamic = "force-dynamic";

export default async function InstructorPage() {
  const user = await getCurrentProfile();
  const isAdmin = hasAnyRole(user, ["admin"]);
  const overview = user && hasAnyRole(user, ["admin", "zone_manager"]) ? await getInstructorOverview({ id: user.id, isAdmin }) : null;
  return <RoleGate roles={["admin", "zone_manager"]} user={user}>{overview ? <InstructorConsole canManage={isAdmin} overview={overview} /> : null}</RoleGate>;
}
