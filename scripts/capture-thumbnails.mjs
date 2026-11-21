import fs from "fs";
import path from "path";
import { chromium } from "playwright";
import sharp from "sharp";

const TEMPLATES_DIR = path.resolve("templates");
const THUMBS_DIR = path.resolve("thumbnails");
const CATALOG_FILE = path.resolve("templates.json");

if (!fs.existsSync(TEMPLATES_DIR)) {
  console.log("No templates/ folder found.");
  process.exit(0);
}
fs.mkdirSync(THUMBS_DIR, { recursive: true });

const slugs = fs.readdirSync(TEMPLATES_DIR).filter((d) =>
  fs.statSync(path.join(TEMPLATES_DIR, d)).isDirectory()
);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const catalog = [];

for (const slug of slugs) {
  const htmlFile = path.join(TEMPLATES_DIR, slug, "index.html");
  const metaFile = path.join(TEMPLATES_DIR, slug, "meta.json");
  if (!fs.existsSync(htmlFile)) continue;

  const outWebp = path.join(THUMBS_DIR, `${slug}.webp`);
  if (!fs.existsSync(outWebp)) {
    console.log(`Capturing full-page screenshot for: ${slug}`);
    await page.goto(`file://${htmlFile}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const pngBuffer = await page.screenshot({ fullPage: true, type: "png" });
    await sharp(pngBuffer).resize({ width: 1200 }).webp({ quality: 82 }).toFile(outWebp);
  }

  if (fs.existsSync(metaFile)) {
    const meta = JSON.parse(fs.readFileSync(metaFile, "utf-8"));
    catalog.push(meta);
  }
}

await browser.close();
fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalog, null, 2), "utf-8");
console.log(`Done! Updated templates.json with ${catalog.length} templates.`);
