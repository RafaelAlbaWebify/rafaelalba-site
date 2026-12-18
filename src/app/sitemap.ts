import type { MetadataRoute } from "next";
import { articles } from "@/lib/insights";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return [{url:"https://rafaelalba.com/"},{url:"https://rafaelalba.com/insights/"},...articles.filter(a=>a.date).map(a=>({url:"https://rafaelalba.com/insights/"+a.slug+"/",lastModified:a.date!}))];}
