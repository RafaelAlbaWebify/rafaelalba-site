const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {execFileSync,spawn}=require("node:child_process");
const {chromium}=require("playwright");
const registry="src/lib/editorial/releases.json";
const original=fs.readFileSync(registry);
const cover={src:"/images/insights/scrud-cover.webp",alt:"Synthetic QA cover",caption:"Synthetic cover caption"};
const figure={src:"/images/insights/scrud-reduction.svg",alt:"Synthetic QA figure",caption:"Synthetic figure caption"};
const fixture=(slug,releaseApproved)=>({slug,title:"Synthetic "+slug,description:"Synthetic editorial QA only",author:"QA Fixture",category:"Test",date:"2026-01-01",releaseApproved,cover,figures:[figure],body:"Synthetic text only.\n\n## Test section\n\n![Synthetic QA figure]("+figure.src+")\n\n[Reference](https://example.com/)"});
(async()=>{
 const items=[fixture("qa-first",true),fixture("qa-second",true),fixture("qa-hidden",false)];
 let browser,server;
 try{
 fs.writeFileSync(registry,JSON.stringify(items));
 execFileSync("npm",["run","build","--","--webpack"],{stdio:"inherit",env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"}});
 assert(!fs.existsSync("out/insights/qa-hidden/index.html"));
 const sitemap=fs.readFileSync("out/sitemap.xml","utf8");
 assert(!sitemap.includes("qa-hidden"));
 const listing=fs.readFileSync("out/insights/index.html","utf8");
 assert(!listing.includes("qa-hidden"));
 server=spawn("python3",["-m","http.server","4001","--bind","127.0.0.1","--directory","out"],{stdio:"ignore"});
 const base="http://127.0.0.1:4001";
 for(let i=0;i<30;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch();
 for(const a of items.filter(x=>x.releaseApproved)){
 assert(sitemap.includes(a.slug));assert(listing.includes(a.slug));
 const raw=fs.readFileSync(path.join("out/insights",a.slug,"index.html"),"utf8");
 assert(raw.includes("Synthetic text only."));
 for(const width of [390,1440]){
 const context=await browser.newContext({viewport:{width,height:900},serviceWorkers:"block"});
 await context.route("**/*",route=>new URL(route.request().url()).origin===base&&["GET","HEAD"].includes(route.request().method())?route.continue():route.abort());
 const page=await context.newPage();await page.goto(base+"/insights/"+a.slug+"/");
 assert.equal(await page.locator("h1").innerText(),a.title);
 assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://rafaelalba.com/insights/"+a.slug+"/");
 assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"),"article");
 assert.equal(await page.locator("figcaption").count(),2);
 assert(await page.getByText(figure.caption,{exact:true}).isVisible());
 for(const img of await page.locator("article img").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
 const result=await page.evaluate(()=>window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}));
 assert.deepEqual(result.violations.map(v=>v.id),[]);
 await page.screenshot({path:"screenshots/"+a.slug+"-"+width+".png",fullPage:true});
 await context.close();
 }
 }
 console.log("EDITORIAL_FIXTURES_PASS");
 }finally{if(browser)await browser.close();if(server)server.kill();fs.writeFileSync(registry,original);execFileSync(process.execPath,['scripts/prepare-editorial.cjs']);}
})().catch(e=>{console.error(e);process.exitCode=1;});
