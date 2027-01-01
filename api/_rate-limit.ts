import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createHmac } from "node:crypto";

/**
 * Shared VoidScan API rate limiter.
 *
 * Counters live in the existing ORIVON EDGE Appwrite project
 * (orivonedge / sa_rate_limits). Each route, client IP and fixed time window
 * gets one document. The first request creates it; later requests use
 * Appwrite's atomic increment with a server-side maximum, so cold starts and
 * parallel Vercel instances share the same count.
 *
 * The client IP is never stored. The document ID is an HMAC of the route, IP
 * and window, keyed by the server API key.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const DB = "orivonedge";
const COLLECTION = "sa_rate_limits";

export type RateLimitOptions = {
  route: string;
  limit: number;
  windowMs: number;
  message: string;
};

function headers(key: string) {
  return {
    "X-Appwrite-Project": PROJECT,
    "X-Appwrite-Key": key,
    "Content-Type": "application/json",
  };
}

function clientIp(req: VercelRequest): string {
  const raw = req.headers["x-forwarded-for"];
  const forwarded = Array.isArray(raw) ? raw[0] : raw || "";
  return forwarded.split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
}

function bucketId(key: string, route: string, ip: string, windowIndex: number): string {
  const hmac = createHmac("sha256", key);
  hmac.update(`${route}\n${ip}\n${windowIndex}`);
  // Appwrite document IDs allow letters, digits, '.', '_' and '-', up to 36 chars.
  return "rl" + hmac.digest("hex").slice(0, 32);
}

type ConsumeResult = "allowed" | "limited" | "error";

async function consume(
  key: string,
  documentId: string,
  route: string,
  now: number,
  limit: number
): Promise<ConsumeResult> {
  const documentsUrl = `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents`;
  const documentUrl = `${documentsUrl}/${documentId}`;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    let created: Response;
    try {
      created = await fetch(documentsUrl, {
        method: "POST",
        headers: headers(key),
        body: JSON.stringify({
          documentId,
          data: { route, count: 1, createdAt: new Date(now).toISOString() },
        }),
      });
    } catch {
      return "error";
    }

    if (created.ok) return "allowed";
    if (created.status !== 409) return "error";

    let incremented: Response;
    try {
      incremented = await fetch(`${documentUrl}/count/increment`, {
        method: "PATCH",
        headers: headers(key),
        body: JSON.stringify({ value: 1, max: limit }),
      });
    } catch {
      return "error";
    }

    if (incremented.ok) return "allowed";
    if (incremented.status === 400) {
      const body = (await incremented.json().catch(() => null)) as { type?: string } | null;
      if (body?.type?.endsWith("_limit_exceeded")) return "limited";
      return "error";
    }
    if (incremented.status === 404) continue;
    return "error";
  }

  return "error";
}

/**
 * Returns true when the request was already answered (429 or 503).
 * Returns false when the request may continue.
 */
export async function enforceRateLimit(
  req: VercelRequest,
  res: VercelResponse,
  options: RateLimitOptions
): Promise<boolean> {
  const key = process.env.APPWRITE_API_KEY || "";
  if (!key) {
    res.status(503).json({ error: "Rate limit is not available. Try again later." });
    return true;
  }

  const now = Date.now();
  const windowIndex = Math.floor(now / options.windowMs);
  const documentId = bucketId(key, options.route, clientIp(req), windowIndex);
  const retryAfter = Math.max(
    1,
    Math.ceil(((windowIndex + 1) * options.windowMs - now) / 1000)
  );

  const result = await consume(key, documentId, options.route, now, options.limit);
  if (result === "allowed") return false;

  if (result === "limited") {
    res.setHeader("Retry-After", String(retryAfter));
    res.status(429).json({ error: options.message });
    return true;
  }

  res.status(503).json({ error: "Rate limit is not available. Try again later." });
  return true;
}
