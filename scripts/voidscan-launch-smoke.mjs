/**
 * Live smoke check for the VoidScan launch stack.
 * Creates a few temporary records, checks them, then removes them.
 *
 *   node scripts/voidscan-launch-smoke.mjs
 */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.orivonedge.com";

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

// Read expected version and size from the files that are about to deploy.
const versionInfo = JSON.parse(
  await readFile(path.join(ROOT, "public/voidscan/version.json"), "utf8")
);
const EXPECTED_VERSION = versionInfo.version;
const EXE_NAME = path.basename(new URL(versionInfo.url).pathname);
const EXE_SIZE = (await stat(path.join(ROOT, "public/downloads", EXE_NAME))).size;

function assert(ok, message) {
  if (!ok) throw new Error("FAIL: " + message);
  console.log("ok - " + message);
}

async function aw(method, route, body) {
  const res = await fetch(`${ENDPOINT}${route}`, {
    method,
    headers: {
      "X-Appwrite-Project": PROJECT,
      "X-Appwrite-Key": KEY,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const t = await res.text();
  let j = null;
  try {
    j = t ? JSON.parse(t) : null;
  } catch {}
  return { status: res.status, ok: res.ok, j, t };
}

async function listLatest(col) {
  const qs =
    "queries[]=" +
    encodeURIComponent(JSON.stringify({ method: "limit", values: [100] })) +
    "&queries[]=" +
    encodeURIComponent(JSON.stringify({ method: "orderDesc", values: ["createdAt"] }));
  const r = await aw("GET", `/databases/${DB}/collections/${col}/documents?${qs}`);
  assert(r.ok, `list ${col}`);
  return r.j.documents || [];
}

async function del(col, id) {
  const r = await aw("DELETE", `/databases/${DB}/collections/${col}/documents/${id}`);
  assert(r.ok || r.status === 404, `delete ${col}/${id}`);
}

async function site(pathname, init) {
  const sep = pathname.includes("?") ? "&" : "?";
  const res = await fetch(`${SITE}${pathname}${sep}cb=${Date.now()}`, init);
  return res;
}

// Pages and files
{
  const r = await site("/projects/voidscan/feedback");
  const html = await r.text();
  assert(
    r.status === 200 && html.includes("VoidScan feedback and launch updates"),
    "feedback page is live"
  );
}
{
  const r = await site("/products/voidscan");
  const html = await r.text();
  assert(r.status === 200 && html.includes(EXE_NAME), `product page lists ${EXPECTED_VERSION} download`);
}
for (const oldPath of ["/products/tera-sift", "/projects/tera-sift", "/projects/space-analyzer"]) {
  const r = await fetch(`${SITE}${oldPath}?cb=${Date.now()}`, { redirect: "manual" });
  const loc = (r.headers.get("location") || "").split("?")[0];
  assert(
    [301, 302, 307, 308].includes(r.status) && loc.endsWith("/products/voidscan"),
    `old link ${oldPath} redirects to /products/voidscan`
  );
}
{
  const r = await site("/voidscan/version.json");
  const j = await r.json();
  assert(r.status === 200 && j.version === EXPECTED_VERSION, `version file is ${EXPECTED_VERSION}`);
  assert(j.url === `${SITE}/downloads/${EXE_NAME}`, "version file points at the exe");
}
{
  const r = await site(`/downloads/${EXE_NAME}`, { method: "GET" });
  const bytes = new Uint8Array(await r.arrayBuffer());
  assert(r.status === 200, "download exe answers 200");
  assert(bytes.length === EXE_SIZE, `download exe size is ${EXE_SIZE}`);
  assert((r.headers.get("content-disposition") || "").includes("attachment"), "download is an attachment");
}
{
  const r = await site("/sitemap.xml");
  const xml = await r.text();
  assert(r.status === 200 && xml.includes("/projects/voidscan/feedback"), "sitemap includes the feedback page");
  assert(xml.includes("/products/voidscan") && !xml.includes("/projects/voidscan<\/loc>"), "sitemap lists the product page, not the old project page");
}

// Usage event: extra fields must be ignored and never stored
{
  const version = `0.0.0-smoke-${Date.now()}`;
  const res = await fetch(`${SITE}/api/voidscan-event?cb=${Date.now()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "app_opened",
      version,
      path: "C:\\Users\\Smoke\\private\\file.txt",
      name: "secret-file.txt",
      bytes: 123,
    }),
  });
  assert(res.status === 204, "event endpoint answers 204");
  const rows = (await listLatest("sa_events")).filter((d) => d.version === version);
  assert(rows.length === 1, "event stored once");
  const row = rows[0];
  const keys = Object.keys(row).filter((k) => !k.startsWith("$"));
  assert(keys.sort().join(",") === "createdAt,event,version", "event stores only event/version/createdAt");
  assert(!JSON.stringify(row).includes("secret") && !JSON.stringify(row).includes("private"), "event has no paths or names");
  await del("sa_events", row.$id);
}
{
  const bad = await fetch(`${SITE}/api/voidscan-event?cb=${Date.now()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event: "C:\\Users\\Smoke\\notes.txt", version: EXPECTED_VERSION }),
  });
  assert(bad.status === 400, "event endpoint rejects unknown events");
}

// Crash report: paths scrubbed on the server too
{
  const version = `0.0.0-smoke-${Date.now()}`;
  const res = await fetch(`${SITE}/api/voidscan-crash?cb=${Date.now()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      version,
      os: "windows",
      arch: "x86_64",
      signature: "panic C:\\Users\\Smoke\\private\\file.txt notes.txt",
      path: "C:\\Users\\Smoke\\secret",
    }),
  });
  assert(res.status === 204, "crash endpoint answers 204");
  const rows = (await listLatest("sa_crashes")).filter((d) => d.version === version);
  assert(rows.length === 1, "crash stored once");
  const row = rows[0];
  const sig = String(row.signature || "");
  assert(!sig.includes("Smoke") && !sig.includes("private") && !sig.includes("file.txt") && !sig.includes("notes.txt"), "crash signature is scrubbed");
  assert(!JSON.stringify(row).includes("secret"), "crash has no extra path field");
  await del("sa_crashes", row.$id);
}

// Feedback board
{
  const title = `Smoke check ${Date.now()}`;
  const res = await fetch(`${SITE}/api/voidscan-feedback?cb=${Date.now()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, details: "Temporary smoke note. Safe to delete.", name: "Smoke" }),
  });
  const j = await res.json();
  assert(res.status === 201 && j.item && j.item.title === title, "feedback post saves");
  const id = j.item.id;
  const listRes = await fetch(`${SITE}/api/voidscan-feedback?cb=${Date.now()}`);
  const lj = await listRes.json();
  assert(listRes.status === 200 && (lj.items || []).some((i) => i.id === id), "feedback appears in the public list");
  await del("sa_feedback", id);
}

// Launch email signup and unsubscribe (no send without RESEND_API_KEY)
{
  const email = `smoke-${Date.now()}@example.com`;
  const res = await fetch(`${SITE}/api/voidscan-notify?cb=${Date.now()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const j = await res.json();
  assert(res.status === 201 && j.ok, "email signup saves");
  const rows = (await listLatest("sa_launch_emails")).filter((d) => d.email === email);
  assert(rows.length === 1 && ["new", "welcome"].includes(rows[0].stage), "signup stored");
  const id = rows[0].$id;
  const un = await fetch(`${SITE}/api/voidscan-notify?unsubscribe=${encodeURIComponent(id)}&cb=${Date.now()}`);
  assert(un.status === 200, "unsubscribe link answers 200");
  const after = (await listLatest("sa_launch_emails")).filter((d) => d.$id === id);
  assert(after.length === 0, "unsubscribe removes the signup");
}

// Cron endpoints refuse calls without the secret
if (env.CRON_SECRET) {
  for (const route of ["voidscan-lifecycle", "voidscan-retention", "voidscan-uptime"]) {
    const res = await fetch(`${SITE}/api/${route}?cb=${Date.now()}`);
    assert(res.status === 401, `${route} refuses a call without the cron secret`);
  }
}

// Lifecycle cron endpoint reports configured
{
  const res = await fetch(`${SITE}/api/voidscan-lifecycle?cb=${Date.now()}`, {
    headers: env.CRON_SECRET ? { Authorization: `Bearer ${env.CRON_SECRET}` } : {},
  });
  const j = await res.json();
  assert(res.status === 200 && j.configured === true, "lifecycle sender is configured");
}

// Shared rate-limit counter: atomic increment with a server-side max
{
  const id = "rl" + Date.now();
  const created = await aw("POST", `/databases/${DB}/collections/sa_rate_limits/documents`, {
    documentId: id,
    data: { route: "smoke", count: 1, createdAt: new Date().toISOString() },
  });
  assert(created.status === 201, "rate-limit counter creates");
  const inc = await aw("PATCH", `/databases/${DB}/collections/sa_rate_limits/documents/${id}/count/increment`, {
    value: 1,
    max: 2,
  });
  assert(inc.status === 200 && inc.j?.count === 2, "rate-limit counter increments atomically");
  const blocked = await aw("PATCH", `/databases/${DB}/collections/sa_rate_limits/documents/${id}/count/increment`, {
    value: 1,
    max: 2,
  });
  assert(
    blocked.status === 400 && String(blocked.j?.type || "").endsWith("_limit_exceeded"),
    "rate-limit counter enforces max"
  );
  await del("sa_rate_limits", id);
}

console.log("all smoke checks passed");
