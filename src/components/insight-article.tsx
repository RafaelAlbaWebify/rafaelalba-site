import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/lib/insights";
type Props={params:Promise<{slug:string}>};
export async function articleMetadata({params}:Props):Promise<Metadata>{const {slug}=await params; const a=articles.find(x=>x.slug===slug);if(!a)return {};return {title:a.title+" | Rafael Alba",description:a.description,alternates:{canonical:"/insights/"+a.slug+"/"},openGraph:{title:a.title,description:a.description,type:"article",url:"https://rafaelalba.com/insights/"+a.slug+"/",publishedTime:a.date}};}
export async function ArticlePage({params}:Props){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <main className="max-w-3xl mx-auto px-6 py-20"><a className="underline" href="/insights/">All insights</a><article><h1 className="font-serif text-4xl mt-10 mb-6">{a.title}</h1><time dateTime={a.date}>{a.date}</time>{a.paragraphs.map((p,i)=><p key={i} className="mt-6 leading-relaxed">{p}</p>)}</article></main>}
