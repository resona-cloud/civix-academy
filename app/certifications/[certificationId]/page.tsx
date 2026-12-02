import { notFound } from "next/navigation";
import { CertificationDetail } from "@/components/certifications/certification-detail";
import { RoleGate } from "@/components/auth/role-gate";
import { hasAnyRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { mockCertificationProgress, mockCertificationTracks } from "@/lib/certifications/mock-data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ certificationId: string }> };

export default async function CertificationDetailPage({ params }: Props) {
  const user = await getCurrentProfile();
  if (!hasAnyRole(user, ["admin"])) return <RoleGate roles={["admin"]} user={user}>{null}</RoleGate>;
  const { certificationId } = await params;
  const certification = mockCertificationTracks.find((item) => item.id === certificationId);
  const progress = mockCertificationProgress.find((item) => item.certification_id === certificationId);
  if (!certification || !progress) notFound();

  return <CertificationDetail certification={certification} progress={progress} />;
}
