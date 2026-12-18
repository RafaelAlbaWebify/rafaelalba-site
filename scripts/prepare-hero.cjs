const sharp = require("sharp");
const fs = require("node:fs/promises");
const path = require("node:path");
(async () => {
  for (const [name, width] of [["hero-desktop-wide", 1920], ["hero-mobile-tall", 960]]) {
    const input = path.join("public/images", name + ".png");
    const output = path.join("public/images", name + ".webp");
    const before = (await fs.stat(input)).size;
    const result = await sharp(input).resize({width, withoutEnlargement:true}).webp({quality:82}).toFile(output);
    if (result.size >= before) throw new Error("Image optimization did not reduce size: " + name);
    console.log(JSON.stringify({name,before,after:result.size,width:result.width,height:result.height}));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
