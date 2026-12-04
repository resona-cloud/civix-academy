import { FieldbookLanding } from "@/components/fieldbook/fieldbook-landing";
import { listFieldbook } from "@/lib/fieldbook/queries";

export const dynamic = "force-dynamic";

export default async function ReferencePage() {
  const { articles, terms } = await listFieldbook();
  return <FieldbookLanding articles={articles} terms={terms} />;
}
