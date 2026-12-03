import { CertificationList } from "@/components/certifications/certification-list";
import { getMyCertifications } from "@/lib/certifications/queries";

export const dynamic = "force-dynamic";

export default async function CertificationsPage() {
  return <CertificationList items={await getMyCertifications()} />;
}
