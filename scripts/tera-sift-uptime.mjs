/**
 * Manual TeraSift uptime check.
 * The server endpoint /api/tera-sift-uptime sends an email alert when a check
 * fails and RESEND_API_KEY is set. This script runs the same live checks and
 * exits non-zero on failure, so it can also run from a GitHub workflow.
 *
 *   node scripts/tera-sift-uptime.mjs
 */
const SITE = process.env.SITE_URL || "https://www.orivonedge.com";
const results = [];

async function check(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, ok: true, detail });
    console.log(`ok - ${name}: ${detail}`);
  } catch (err) {
    results.push({ name, ok: false, detail: String(err.message || err) });
    console.error(`FAIL - ${name}: ${err.message || err}`);
  }
}

await check("product page", async () => {
  const res = await fetch(`${SITE}/products/tera-sift?cb=${Date.now()}`);
  const html = await res.text();
  if (res.status !== 200 || !html.includes("TeraSift")) throw new Error(`status ${res.status}`);
  return `status ${res.status}`;
});

let versionUrl = "";
await check("version file", async () => {
  const res = await fetch(`${SITE}/tera-sift/version.json?cb=${Date.now()}`);
  const json = await res.json();
  if (res.status !== 200 || !json.version) throw new Error(`status ${res.status}`);
  if (!String(json.url || "").startsWith(`${SITE}/downloads/`)) throw new Error("bad download url");
  versionUrl = json.url;
  return `version ${json.version}`;
});

await check("download exe", async () => {
  if (!versionUrl) throw new Error("no url from version file");
  const res = await fetch(versionUrl, { headers: { Range: "bytes=0-1023" } });
  const body = await res.arrayBuffer();
  const range = res.headers.get("content-range") || "";
  const total = range.includes("/") ? Number(range.split("/")[1]) || 0 : body.byteLength;
  const statusOk = res.status === 200 || res.status === 206;
  if (!statusOk || total < 100000) throw new Error(`status ${res.status}, ${total} bytes`);
  return `${total} bytes`;
});

await check("feedback API", async () => {
  const res = await fetch(`${SITE}/api/tera-sift-feedback?cb=${Date.now()}`);
  const json = await res.json();
  if (res.status !== 200 || !Array.isArray(json.items)) throw new Error(`status ${res.status}`);
  return `${json.items.length} items`;
});

const failed = results.filter((r) => !r.ok);
process.exit(failed.length ? 1 : 0);
