/**
 * Build-time SEO pages.
 *
 * Vite builds one index.html for the whole single-page app. Search engines
 * that do not run JavaScript — and social previews — then see the home page's
 * title and description on every URL. This script runs after `vite build` and:
 *
 *   1. bundles src/seo.ts with esbuild (so it shares the app's route list),
 *   2. writes one static HTML file per route with its own title, description,
 *      canonical URL, social tags, JSON-LD and a <noscript> fallback,
 *   3. writes dist/sitemap.xml from the same list.
 *
 * Vercel serves a real file before the SPA rewrite, so each route URL returns
 * its own head. The React app still boots on top and takes over navigation.
 */
import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

const SEO_START = "<!-- seo:start -->";
const SEO_END = "<!-- seo:end -->";
const NOSCRIPT_START = "<!-- seo:noscript:start -->";
const NOSCRIPT_END = "<!-- seo:noscript:end -->";

function replaceBlock(html, start, end, replacement) {
  const from = html.indexOf(start);
  const to = html.indexOf(end);
  if (from === -1 || to === -1 || to < from) {
    throw new Error(`prerender: markers ${start} / ${end} are missing from index.html`);
  }
  return (
    html.slice(0, from) +
    start +
    "\n    " +
    replacement +
    "\n    " +
    end +
    html.slice(to + end.length)
  );
}

async function loadSeo() {
  const result = await build({
    entryPoints: [path.join(ROOT, "src", "seo.ts")],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    target: "node18",
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
  return import(dataUrl);
}

function esc(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const seo = await loadSeo();
const template = await readFile(path.join(DIST, "index.html"), "utf8");

for (const route of seo.SEO_ROUTES) {
  const input = seo.metaForRoute(route);
  const head = seo.renderSeoHead(input);
  const noscript = seo.renderNoscript(route);

  let html = replaceBlock(template, SEO_START, SEO_END, head);
  html = replaceBlock(html, NOSCRIPT_START, NOSCRIPT_END, noscript);

  const out = path.join(DIST, seo.outputFileFor(route.path));
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html, "utf8");
}

const today = seo.CONTENT_UPDATED;
const urls = seo.SEO_ROUTES.map((route) => {
  const loc = route.path === "/" ? `${seo.SITE}/` : `${seo.SITE}${route.path}`;
  return [
    "  <url>",
    `    <loc>${esc(loc)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${route.changefreq}</changefreq>`,
    `    <priority>${route.priority}</priority>`,
    "  </url>",
  ].join("\n");
}).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(path.join(DIST, "sitemap.xml"), sitemap, "utf8");

console.log(`prerender: ${seo.SEO_ROUTES.length} route pages + sitemap.xml`);
