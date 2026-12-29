/**
 * Checks the help articles and their images. No dependencies, no app, no network.
 *
 *   node scripts/check-help.mjs
 *
 * Exits 1 on an error. Unused images are a warning only: the published help centre can still be
 * loading an old file until the next article sync.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const articleDir = path.join(root, "v1", "articles", "en");
const assetDir = path.join(root, "v1", "assets", "en");

const locale = JSON.parse(read("v1", "locales", "en.json"));
const index = JSON.parse(read("v1", "assets", "en", "index.json")).images;
const files = fs.readdirSync(assetDir).filter((f) => /\.(png|jpe?g|gif|webp|svg)$/i.test(f));
const articles = fs.readdirSync(articleDir).filter((f) => f.endsWith(".md"));

const errors = [];
const used = new Set();
const routes = new Set(
  locale.categories.flatMap((c) => c.articles.map((a) => `/category/${c.slug}/${a}`)),
);

for (const file of articles) {
  const text = read("v1", "articles", "en", file).replace(/\r\n/g, "\n");
  const slug = file.slice(0, -3);

  for (const [, alt, src] of text.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)) {
    if (/^https?:/.test(src)) continue;
    used.add(src);
    if (!files.includes(src)) errors.push(`${file}: image not found: ${src}`);
    if (!alt.startsWith("screenshot:")) errors.push(`${file}: alt text lacks "screenshot:": ${src}`);
  }
  for (const [, link] of text.matchAll(/(?<!!)\[[^\]]*\]\((\/[^)\s]*)\)/g)) {
    if (!routes.has(link)) errors.push(`${file}: broken link: ${link}`);
  }
  if (/\b(TODO|TBD|FIXME|Lorem ipsum)\b/i.test(text)) errors.push(`${file}: placeholder text`);

  const intro = text.split("\n\n").find((p) => p.trim() && !p.startsWith("#")) ?? "";
  const plain = intro.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();
  if (plain.length > 160) errors.push(`${file}: first paragraph is ${plain.length} characters (limit 160)`);
  if (!locale.articleUpdates[slug]) errors.push(`${file}: no date in articleUpdates`);
  if (![...routes].some((r) => r.endsWith(`/${slug}`))) errors.push(`${file}: not listed in any category`);
}

for (const image of used) if (!index.includes(image)) errors.push(`index.json lacks ${image}`);
for (const image of index) if (!files.includes(image)) errors.push(`index.json lists a missing file: ${image}`);

// A capture stage that runs by default must write at least one image that an article shows.
const capture = read("scripts", "capture-screenshots.mjs");
for (const block of capture.split(/^await /m).slice(1)) {
  const name = block.match(/^stage\("([^"]+)"/)?.[1];
  if (!name) continue;
  const written = [...block.matchAll(/shoot\(page,\s*"([^"]+)"/g)].map((m) => m[1]);
  if (written.length && !written.some((f) => used.has(f))) {
    errors.push(`capture stage "${name}" writes only unused files: ${written.join(", ")}`);
  }
}

const unused = files.filter((f) => !used.has(f) && f !== "logo.png");
console.log(`${articles.length} articles, ${used.size} images used, ${unused.length} unused`);
if (process.argv.includes("--unused")) console.log(unused.join("\n"));
for (const e of errors) console.log(`ERROR ${e}`);
console.log(errors.length ? `${errors.length} error(s)` : "ok");
process.exit(errors.length ? 1 : 0);
