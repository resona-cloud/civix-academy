import { InstructorConsole } from "@/components/instructor-operations/instructor-console";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

// Still on mock data and not in the nav: admin-only until it is wired to real data.
export default async function InstructorPage() {
  const user = await getCurrentProfile();
  return <RoleGate roles={["admin"]} user={user}><InstructorConsole /></RoleGate>;
}
