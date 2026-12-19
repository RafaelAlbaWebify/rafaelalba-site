const fs=require("node:fs");
const path=require("node:path");
const root="src/app/insights";
const registry=require("../src/lib/editorial/releases.json");
const manifest="src/lib/editorial/generated-routes.json";
for(const slug of JSON.parse(fs.readFileSync(manifest,"utf8"))){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw Error("Invalid generated slug");const file=path.join(root,slug,"page.tsx");if(fs.existsSync(file)){if(!fs.readFileSync(file,"utf8").startsWith("// Generated editorial route\n"))throw Error("Refusing to overwrite "+file);fs.unlinkSync(file);}}
const slugs=registry.filter(a=>a.releaseApproved===true&&/^\d{4}-\d{2}-\d{2}$/.test(a.date)&&!Number.isNaN(Date.parse(a.date))).map(a=>a.slug);
if(new Set(slugs).size!==slugs.length)throw Error("Duplicate slug");
for(const slug of slugs){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw Error("Invalid slug");const dir=path.join(root,slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,"page.tsx"),'// Generated editorial route\nimport { ArticlePage, articleMetadata } from "@/components/insight-article";\nconst props={params:Promise.resolve({slug:'+JSON.stringify(slug)+'})};\nexport function generateMetadata(){return articleMetadata(props);}\nexport default function Page(){return ArticlePage(props);}\n',{flag:"wx"});}
fs.writeFileSync(manifest,JSON.stringify(slugs));
