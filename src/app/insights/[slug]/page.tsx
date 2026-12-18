import { articles } from "@/lib/insights";
import { ArticlePage, articleMetadata } from "@/components/insight-article";
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export const generateMetadata=articleMetadata;
export default ArticlePage;
