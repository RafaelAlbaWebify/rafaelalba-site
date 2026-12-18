const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");

async function capture(browser, name, viewport, baseUrl) {
  const origin = new URL(baseUrl).origin;
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, serviceWorkers: "block" });
  let submitted = null;
  let providerCalls = 0;
  let allowMock = false;
  await context.route("**/*", async route => {
    const req = route.request();
    if (new URL(req.url()).origin === origin && ["GET","HEAD"].includes(req.method())) return route.continue();
    if (allowMock && req.url() === "https://api.web3forms.com/submit" && req.method() === "POST") {
      providerCalls++;
      submitted = req.postDataJSON();
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
    }
    return route.abort();
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const icon = await page.locator('link[rel="icon"]').first().getAttribute("href");
  assert(icon, "Missing site icon");
  assert((await context.request.get(new URL(icon,baseUrl).href)).ok(), "Site icon HTTP failure");
  const contactTarget = await page.getByRole("link",{name:"Get in touch",exact:true}).boundingBox();
  assert(contactTarget && contactTarget.height >= 24, "Contact target too small");
  const links = await page.locator("a[href]").evaluateAll(as => as.map(a=>a.getAttribute("href")));
  const broken=[];
  for(const href of new Set(links)) {
    const u=new URL(href,baseUrl);
    if(u.origin!==origin) continue;
    if(u.pathname==="/" && u.hash) { if(!await page.evaluate(id=>!!document.getElementById(id),decodeURIComponent(u.hash.slice(1)))) broken.push(href); }
    else if(!(await context.request.get(u.href)).ok()) broken.push(href);
  }
  assert.deepEqual(broken,[],"Broken internal links");
  console.log(name+" INTERNAL_LINKS_ICON_TARGET=PASS "+JSON.stringify({targetHeight:contactTarget.height,links:links.length,icon}));
  await page.keyboard.press("Tab");
  assert(await page.evaluate(()=>document.activeElement?.tagName==="A"),"First keyboard focus must be a link");
  console.log(name+" KEYBOARD_FIRST_FOCUS=PASS");

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += Math.round(viewport.height * 0.75)) {
    await page.evaluate((nextY) => window.scrollTo({ top: nextY, behavior: "instant" }), y);
    await page.waitForTimeout(160);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    pageHeight: document.documentElement.scrollHeight,
    heading: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(),
    experience: Boolean(document.querySelector("#experience")),
    projects: Boolean(document.querySelector("#projects")),
    contactForm: Boolean(document.querySelector("#contact form")),
  }));

  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true, animations: "disabled" });
  // All non-local traffic is blocked; only the exact mock provider POST is fulfilled in memory.
  assert.equal(metrics.heading, "IT Operations & AI Implementation");
  await page.getByRole("button", { name: "Send message" }).click();
  assert.equal(providerCalls, 0, "Invalid form must not contact provider");
  allowMock = true;
  await page.getByRole("textbox", { name: "Your name" }).fill("Portfolio QA");
  await page.getByRole("textbox", { name: "Your email" }).fill("qa@example.com");
  await page.getByRole("textbox", { name: "Role, project or support requirement" }).fill("Automated smoke test of the contact form.");
  await page.getByRole("button", { name: "Send message" }).click();
  await page.getByRole("status").filter({ hasText: "Message sent" }).waitFor({ timeout: 10000 });
  if (!submitted || submitted.name !== "Portfolio QA" || submitted.botcheck !== "") {
    throw new Error(`${name}: contact form payload validation failed`);
  }

  assert.equal(providerCalls, 1);
  allowMock = false;
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Read my insights" }).click();
  await page.waitForURL("**/insights/");
  assert.equal(await page.locator("h1").innerText(), "Insights");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://rafaelalba.com/insights/");
  await page.getByRole("link", { name: "Rafael Alba — Home" }).click();
  await page.waitForURL(baseUrl);
  const accessibility = {};
  if (process.env.WEB_QA_AXE === "1") {
    for (const [label, pathname] of [["home","/"],["insights","/insights/"]]) {
      await page.goto(new URL(pathname,baseUrl).href,{waitUntil:"networkidle"});
      await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
      const result = await page.evaluate(async () => window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}}));
      fs.writeFileSync("screenshots/axe-"+name+"-"+label+".json", JSON.stringify(result,null,2));
      accessibility[label] = result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}));
    }
  }
  console.log(name, JSON.stringify({ ...metrics, contactFormMocked: true, pageErrors: errors, accessibility }));
  await context.close();
  assert(Object.values(accessibility).every(v => v.length === 0), `${name}: accessibility violations remain`);
  const nojs = await browser.newContext({viewport, javaScriptEnabled:false,serviceWorkers:"block"});
  await nojs.route("**/*", route => new URL(route.request().url()).origin === origin && ["GET","HEAD"].includes(route.request().method()) ? route.continue() : route.abort());
  const staticPage = await nojs.newPage();
  await staticPage.goto(baseUrl);
  assert.equal((await staticPage.locator("h1").innerText()).replace(/\s+/g," ").trim(),"IT Operations & AI Implementation");
  assert(await staticPage.getByText("Independent Technology Projects | Automation, Integration & Applied AI",{exact:true}).isVisible());
  if (viewport.width < 1280) {
    await staticPage.locator("details.mobile-nav summary").click();
    await staticPage.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Insights"}).click();
  } else {
    await staticPage.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Insights",exact:true}).click();
  }
  await staticPage.waitForURL("**/insights/");
  assert.equal(await staticPage.locator("h1").innerText(),"Insights");
  console.log(name+" JS_OFF=PASS");
  await nojs.close();

  if (metrics.documentWidth > metrics.viewportWidth + 2) {
    throw new Error(`${name}: horizontal overflow (${metrics.documentWidth}px > ${metrics.viewportWidth}px)`);
  }
  if (!metrics.experience || !metrics.projects || !metrics.contactForm) {
    throw new Error(`${name}: missing expected portfolio sections`);
  }
  if (errors.length) throw new Error(`${name}: uncaught browser errors: ${errors.join(" | ")}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const url = process.env.SITE_URL || "http://localhost:4000/";
    await capture(browser, "desktop", { width: 1440, height: 900 }, url);
    await capture(browser, "mobile", { width: 390, height: 844 }, url);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
