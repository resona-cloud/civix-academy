type FieldbookBlockBase = { id: string; position: number };

export type FieldbookContentBlock =
  | (FieldbookBlockBase & { block_type: "rich_text"; content: { heading?: string; body: string[] } })
  | (FieldbookBlockBase & { block_type: "callout"; content: { title: string; body: string; tone: "info" | "warning" | "success" } });

export type FieldbookStatus = "draft" | "published" | "archived";

export type FieldbookArticleSummary = {
  id: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  status: FieldbookStatus;
};

export type FieldbookArticle = FieldbookArticleSummary & { content_blocks: FieldbookContentBlock[] };

export type GlossaryTerm = { id: string; term: string; definition: string };
