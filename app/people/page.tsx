import { PeopleDirectory } from "@/components/instructor-operations/people-directory";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";
import { hasAnyRole } from "@/lib/auth/guards";
import { listPeople } from "@/lib/people/queries";

export const dynamic = "force-dynamic";

export default async function PeoplePage() {
  const user = await getCurrentProfile();
  const allowed = hasAnyRole(user, ["admin", "zone_manager"]);
  return <RoleGate roles={["admin", "zone_manager"]} user={user}><PeopleDirectory people={allowed ? await listPeople() : []} /></RoleGate>;
}
