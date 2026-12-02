import { notFound } from "next/navigation";
import { FieldbookArticleDetail } from "@/components/fieldbook/fieldbook-article-detail";
import { RoleGate } from "@/components/auth/role-gate";
import { hasAnyRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { fieldbookArticles, relatedFieldbookArticleIds } from "@/lib/fieldbook/mock-data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ articleId: string }> };

export default async function FieldbookArticlePage({ params }: Props) {
  const user = await getCurrentProfile();
  if (!hasAnyRole(user, ["admin"])) return <RoleGate roles={["admin"]} user={user}>{null}</RoleGate>;
  const { articleId } = await params;
  const article = fieldbookArticles.find((candidate) => candidate.id === articleId);
  if (!article) notFound();

  const relatedIds = relatedFieldbookArticleIds[article.id] ?? [];
  const relatedArticles = relatedIds.flatMap((id) => {
    const related = fieldbookArticles.find((candidate) => candidate.id === id);
    return related ? [related] : [];
  });

  return <FieldbookArticleDetail article={article} relatedArticles={relatedArticles} />;
}
