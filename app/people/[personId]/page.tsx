import { notFound } from "next/navigation";
import { LearnerProfile } from "@/components/instructor-operations/learner-profile";
import { RoleGate } from "@/components/auth/role-gate";
import { getCurrentProfile } from "@/lib/auth/session";
import { hasAnyRole } from "@/lib/auth/guards";
import { getPerson } from "@/lib/people/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ personId: string }> };

export default async function LearnerProfilePage({ params }: Props) {
  const user = await getCurrentProfile();
  const { personId } = await params;
  const allowed = hasAnyRole(user, ["admin", "zone_manager"]);
  const person = allowed ? await getPerson(personId) : null;
  if (allowed && !person) notFound();
  return <RoleGate roles={["admin", "zone_manager"]} user={user}>{person ? <LearnerProfile canManage={hasAnyRole(user, ["admin"])} person={person} /> : null}</RoleGate>;
}
