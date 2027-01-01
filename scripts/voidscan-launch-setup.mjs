/**
 * Idempotent setup for the VoidScan launch collections in the existing
 * ORIVON EDGE Appwrite project. Reads HQ/.env (never commit it).
 *
 *   node scripts/voidscan-launch-setup.mjs
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadEnv() {
  const text = await readFile(path.join(ROOT, ".env"), "utf8");
  const env = {};
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) env[m[1]] = m[2];
  }
  return env;
}

const env = await loadEnv();
const ENDPOINT = env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = env.VITE_APPWRITE_PROJECT_ID;
const KEY = env.APPWRITE_API_KEY;
const DB = "orivonedge";

if (!PROJECT || !KEY) {
  console.error("Missing VITE_APPWRITE_PROJECT_ID or APPWRITE_API_KEY in HQ/.env");
  process.exit(1);
}

async function api(method, route, body) {
  const res = await fetch(`${ENDPOINT}${route}`, {
    method,
    headers: {
      "X-Appwrite-Project": PROJECT,
      "X-Appwrite-Key": KEY,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, ok: res.ok, json, text };
}

const COLLECTIONS = [
  {
    id: "sa_events",
    name: "VoidScan events",
    attrs: [
      { key: "event", size: 64 },
      { key: "version", size: 32 },
      { key: "createdAt", size: 32 },
    ],
  },
  {
    id: "sa_crashes",
    name: "VoidScan crash reports",
    attrs: [
      { key: "version", size: 32 },
      { key: "os", size: 32 },
      { key: "arch", size: 32 },
      { key: "signature", size: 500 },
      { key: "createdAt", size: 32 },
    ],
  },
  {
    id: "sa_feedback",
    name: "VoidScan feedback",
    attrs: [
      { key: "title", size: 120 },
      { key: "details", size: 2000 },
      { key: "name", size: 60, required: false },
      { key: "status", size: 20 },
      { key: "createdAt", size: 32 },
    ],
  },
  {
    id: "sa_launch_emails",
    name: "VoidScan launch email signups",
    attrs: [
      { key: "email", size: 160 },
      { key: "stage", size: 20 },
      { key: "createdAt", size: 32 },
      { key: "lastSentAt", size: 32, required: false },
    ],
  },
  {
    id: "sa_rate_limits",
    name: "VoidScan API rate limits",
    attrs: [
      { key: "route", size: 32 },
      { key: "count", type: "integer", min: 0, max: 1_000_000 },
      { key: "createdAt", size: 32 },
    ],
  },
];

for (const col of COLLECTIONS) {
  const list = await api("GET", `/databases/${DB}/collections`);
  const exists = list.ok && (list.json.collections || []).some((c) => c.$id === col.id);
  if (!exists) {
    const made = await api("POST", `/databases/${DB}/collections`, {
      collectionId: col.id,
      name: col.name,
      permissions: [],
      documentSecurity: false,
    });
    console.log(`create ${col.id}: ${made.status}${made.ok ? "" : " " + made.text.slice(0, 200)}`);
  } else {
    console.log(`exists ${col.id}`);
  }

  const existing = await api("GET", `/databases/${DB}/collections/${col.id}/attributes`);
  const have = new Set(
    existing.ok
      ? (existing.json.attributes || []).map((a) => a.key)
      : []
  );
  for (const attr of col.attrs) {
    if (have.has(attr.key)) continue;
    const type = attr.type || "string";
    const body =
      type === "integer"
        ? {
            key: attr.key,
            required: attr.required !== false,
            min: attr.min ?? 0,
            max: attr.max ?? 1_000_000,
          }
        : {
            key: attr.key,
            size: attr.size,
            required: attr.required !== false,
            allowNull: attr.required === false,
            default: attr.required === false ? null : undefined,
          };
    const made = await api("POST", `/databases/${DB}/collections/${col.id}/attributes/${type}`, body);
    console.log(
      `  attr ${col.id}.${attr.key}: ${made.status}${made.ok ? "" : " " + made.text.slice(0, 160)}`
    );
  }
}

console.log("setup done");
