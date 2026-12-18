// Only approved, public articles belong in this collection.
// Drafts stay outside this public repository until authorized.
export type Article = { slug: string; title: string; description: string; date: string; paragraphs: string[] };
export const articles: Article[] = [];
