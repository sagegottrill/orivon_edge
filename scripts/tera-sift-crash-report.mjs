/**
 * Group TeraSift crash reports from Appwrite sa_crashes.
 *
 * Shows count, affected versions and latest time for each signature.
 * Reads APPWRITE_API_KEY from HQ/.env. Never prints the key.
 *
 *   node scripts/tera-sift-crash-report.mjs
 *   node scripts/tera-sift-crash-report.mjs --version 1.0.2
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const text = await readFile(path.join(ROOT, ".env"), "utf8");
const env = {};
for (const line of text.split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const ENDPOINT = env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = env.VITE_APPWRITE_PROJECT_ID;
const KEY = env.APPWRITE_API_KEY;
const DB = "orivonedge";
const COLLECTION = "sa_crashes";

const args = process.argv.slice(2);
const versionArg = args.includes("--version") ? args[args.indexOf("--version") + 1] : "";

if (!PROJECT || !KEY) {
  console.error("Missing Appwrite settings in HQ/.env");
  process.exit(2);
}

const rows = [];
for (let page = 0; page < 20; page += 1) {
  const queries = [
    { method: "limit", values: [100] },
    { method: "offset", values: [page * 100] },
    { method: "orderDesc", values: ["createdAt"] },
  ]
    .map((q) => "queries[]=" + encodeURIComponent(JSON.stringify(q)))
    .join("&");
  const res = await fetch(`${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents?${queries}`, {
    headers: {
      "X-Appwrite-Project": PROJECT,
      "X-Appwrite-Key": KEY,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    console.error(`Could not list crashes: HTTP ${res.status}`);
    process.exit(1);
  }
  const json = await res.json();
  const docs = json.documents || [];
  rows.push(...docs);
  if (docs.length < 100) break;
}

const filtered = versionArg ? rows.filter((r) => r.version === versionArg) : rows;
const groups = new Map();
for (const row of filtered) {
  const signature = row.signature || "Unknown crash";
  const key = signature;
  let g = groups.get(key);
  if (!g) {
    g = { signature, count: 0, versions: new Map(), latest: "" };
    groups.set(key, g);
  }
  g.count += 1;
  const v = row.version || "unknown";
  g.versions.set(v, (g.versions.get(v) || 0) + 1);
  if ((row.createdAt || "") > g.latest) g.latest = row.createdAt || "";
}

const list = [...groups.values()].sort((a, b) => b.count - a.count);
console.log(`Crash reports: ${filtered.length}${versionArg ? ` (version ${versionArg})` : ""}, groups: ${list.length}`);
for (const g of list) {
  const versions = [...g.versions.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([v, n]) => `${v} x${n}`)
    .join(", ");
  console.log(`\n${g.count}x  ${g.signature}`);
  console.log(`    versions: ${versions}`);
  console.log(`    latest:   ${g.latest || "unknown"}`);
}
