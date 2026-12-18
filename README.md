# rafaelalba-site

Professional website for Rafael Alba — IT Operations & AI Implementation. Next.js static export; GitHub Pages. Independent projects are not claims of commercial AI delivery.

## Build and QA

Node 22; npm ci; npm run build. Existing scripts/visual-qa.cjs exercises desktop/mobile and mocks the contact provider. Never send real test messages. QA and explicit release authorization required before merging to main (automatic Pages deploy).

## Insights

The index is /insights/. The public article registry is src/lib/insights.ts; keep drafts outside the public repository. To publish an approved article, add its unique slug, title, description, ISO date and paragraphs, then create src/app/insights/<slug>/page.tsx exporting a static wrapper around ArticlePage and articleMetadata from @/components/insight-article (pass params: Promise.resolve({slug: "<slug>"})). Add its canonical URL to public/sitemap.xml. Build and verify the actual static HTML, article metadata and navigation before authorized merge. No CMS or new dependency. SCRUD article intentionally not included.
