/**
 * @astrojs/sitemap emite índice + sitemap-0.xml. Con pocas páginas basta
 * un único sitemap.xml (más claro en Google Search Console).
 */
import { copyFileSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
const source = join(dist, "sitemap-0.xml");
const target = join(dist, "sitemap.xml");
const index = join(dist, "sitemap-index.xml");

if (!existsSync(source)) {
  console.error("Falta dist/sitemap-0.xml tras el build de @astrojs/sitemap.");
  process.exit(1);
}

copyFileSync(source, target);
unlinkSync(source);
if (existsSync(index)) unlinkSync(index);

console.log("Sitemap unificado: dist/sitemap.xml");
