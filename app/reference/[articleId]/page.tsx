import { notFound } from "next/navigation";
import { FieldbookArticleDetail } from "@/components/fieldbook/fieldbook-article-detail";
import { hasRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { getFieldbookArticle } from "@/lib/fieldbook/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ articleId: string }> };

export default async function FieldbookArticlePage({ params }: Props) {
  const [user, result] = await Promise.all([getCurrentProfile(), getFieldbookArticle((await params).articleId)]);
  if (!result) notFound();
  return <FieldbookArticleDetail article={result.article} canPublish={hasRole(user, "admin")} relatedArticles={result.related} />;
}
