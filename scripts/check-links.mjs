/**
 * Check every live URL in src/data/projects.ts and src/data/products.ts.
 *
 * Bundles both lists with esbuild (same trick as scripts/prerender.mjs),
 * then fetches each `url` and each store listing. Exit code 1 if any link does
 * not answer, so a scheduled run can open an issue.
 */
import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadList(entry, exportName) {
  const result = await build({
    entryPoints: [path.join(ROOT, "src", "data", entry)],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    target: "node18",
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
  const mod = await import(dataUrl);
  return mod[exportName] ?? [];
}

const PROJECTS = await loadList("projects.ts", "PROJECTS");
const PRODUCTS = await loadList("products.ts", "PRODUCTS");

const targets = [];
for (const item of [...PROJECTS, ...PRODUCTS]) {
  if (item.url) targets.push({ name: `${item.slug} site`, href: item.url });
  if (item.store?.play) targets.push({ name: `${item.slug} play`, href: item.store.play });
  if (item.store?.apple) targets.push({ name: `${item.slug} apple`, href: item.store.apple });
}

let failed = 0;
const check = async ({ name, href }) => {
  try {
    const res = await fetch(href, {
      redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0 (compatible; OrivonEdgeLinkCheck/1.0)" },
      signal: AbortSignal.timeout(25000),
    });
    if (res.status >= 200 && res.status < 400) {
      console.log(`ok   ${res.status} ${name} ${href}`);
    } else {
      failed += 1;
      console.log(`FAIL ${res.status} ${name} ${href}`);
    }
  } catch (error) {
    failed += 1;
    console.log(`FAIL error ${name} ${href} ${error.message}`);
  }
};

await Promise.all(targets.map(check));

if (failed > 0) {
  console.log(`${failed} of ${targets.length} link(s) failed`);
  process.exit(1);
}
console.log(`all ${targets.length} links answered`);
