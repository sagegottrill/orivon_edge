import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * TeraSift opt-in crash reports.
 *
 * Stores app version, OS, architecture and a short crash signature. The
 * signature is scrubbed again here so no file name or path can be stored even
 * if a client sends one by mistake. Optionally routes an email alert to the
 * studio support inbox through Resend when RESEND_API_KEY is set.
 *
 * Collection: orivonedge / sa_crashes in the ORIVON EDGE Appwrite project.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";
const COLLECTION = "sa_crashes";

const ALERT_TO = process.env.ALERT_EMAIL || "support@orivonedge.com";
const MAIL_FROM = process.env.MAIL_FROM || "TeraSift <support@orivonedge.com>";

/** Small per-instance rate limit. Vercel may run more than one instance. */
const hits = new Map<string, { start: number; n: number }>();
function limited(req: VercelRequest, limit: number, windowMs: number): boolean {
  const raw = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(raw) ? raw[0] : raw || "").split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > windowMs) {
    hits.set(ip, { start: now, n: 1 });
    return false;
  }
  entry.n += 1;
  return entry.n > limit;
}

/** Remove anything that looks like a path or a file name, then cap the text. */
export function scrubSignature(text: string): string {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      if (/[\\/]/.test(token) || /^[A-Za-z]:/.test(token)) return "[redacted]";
      if (/^[^\s]+\.[A-Za-z0-9]{1,8}[),.;:]?$/.test(token) && !/^\d+(\.\d+)+$/.test(token)) {
        return "[redacted]";
      }
      return token;
    })
    .join(" ")
    .replace(/[<>]/g, "")
    .slice(0, 300);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });
  if (limited(req, 60, 60_000)) return res.status(429).json({ error: "Too many crash reports. Try again later." });

  const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) ?? {};
  const version = clean(body.version, 32);
  const os = clean(body.os, 32) || "unknown";
  const arch = clean(body.arch, 32) || "unknown";
  const signature = scrubSignature(clean(body.signature, 400) || "Unknown crash");

  if (!version) return res.status(400).json({ error: "version is required" });

  const createdAt = new Date().toISOString();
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
          data: { version, os, arch, signature, createdAt },
        }),
      }
    );
    if (!upstream.ok) {
      return res.status(502).json({ error: "Could not store the crash report" });
    }
  } catch {
    return res.status(502).json({ error: "Could not reach storage" });
  }

  // Alert routing. A missing key does not lose the stored report.
  await sendAlert({ version, os, arch, signature, createdAt }).catch(() => false);
  return res.status(204).end();
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function safeParse(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function sendAlert(report: {
  version: string;
  os: string;
  arch: string;
  signature: string;
  createdAt: string;
}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const text = [
    "A TeraSift crash report was received.",
    "",
    `Version: ${report.version}`,
    `System: ${report.os} / ${report.arch}`,
    `Time: ${report.createdAt}`,
    `Signature: ${report.signature}`,
    "",
    "No file names or paths are stored. Read the record in the Appwrite console (orivonedge / sa_crashes).",
  ].join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [ALERT_TO],
      subject: `[TeraSift] New crash report (v${report.version})`,
      text,
    }),
  });
  return response.ok;
}
