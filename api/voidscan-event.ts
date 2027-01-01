import type { VercelRequest, VercelResponse } from "@vercel/node";
import { enforceRateLimit } from "./_rate-limit.js";

/**
 * VoidScan opt-in usage events.
 *
 * Accepts only a named event from the fixed list and the app version. Any other
 * field (a file name, a path, scan data) is ignored and never stored.
 *
 * Collection: orivonedge / sa_events in the ORIVON EDGE Appwrite project.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";
const COLLECTION = "sa_events";

const EVENTS = new Set([
  "app_opened",
  "scan_finished",
  "cleanup_viewed",
  "windows_guide_opened",
  "cleanup_completed",
  "holding_restored",
  "update_checked",
]);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });
  if (
    await enforceRateLimit(req, res, {
      route: "event",
      limit: 240,
      windowMs: 60_000,
      message: "Too many events. Try again later.",
    })
  ) return;

  const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) ?? {};
  const event = typeof body.event === "string" ? body.event.trim() : "";
  const version = typeof body.version === "string" ? body.version.trim().slice(0, 32) : "";

  if (!EVENTS.has(event)) return res.status(400).json({ error: "Unknown event" });
  if (!version) return res.status(400).json({ error: "version is required" });

  try {
    const upstream = await fetch(
      `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents`,
      {
        method: "POST",
        headers: {
          "X-Appwrite-Project": PROJECT,
          "X-Appwrite-Key": KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documentId: "unique()",
          data: { event, version, createdAt: new Date().toISOString() },
        }),
      }
    );
    if (!upstream.ok) {
      return res.status(502).json({ error: "Could not store the event" });
    }
    return res.status(204).end();
  } catch {
    return res.status(502).json({ error: "Could not reach storage" });
  }
}

function safeParse(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
