import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * TeraSift public feedback board.
 *
 * GET returns the newest posts. POST adds one. Records live in the ORIVON EDGE
 * Appwrite project (orivonedge / sa_feedback). No account is needed.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";
const COLLECTION = "sa_feedback";

type Row = {
  $id: string;
  title?: string;
  details?: string;
  name?: string;
  status?: string;
  createdAt?: string;
};

function headers() {
  return {
    "X-Appwrite-Project": PROJECT,
    "X-Appwrite-Key": KEY,
    "Content-Type": "application/json",
  };
}

function view(row: Row) {
  return {
    id: row.$id,
    title: row.title || "",
    details: row.details || "",
    name: row.name || "",
    status: row.status || "open",
    createdAt: row.createdAt || "",
  };
}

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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });

  if (req.method === "GET") {
    try {
      const queries =
        "queries[]=" +
        encodeURIComponent(JSON.stringify({ method: "limit", values: [50] })) +
        "&queries[]=" +
        encodeURIComponent(JSON.stringify({ method: "orderDesc", values: ["createdAt"] }));
      const upstream = await fetch(
        `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents?${queries}`,
        { headers: headers() }
      );
      if (!upstream.ok) return res.status(502).json({ error: "Could not load feedback" });
      const json = (await upstream.json()) as { documents?: Row[] };
      const items = (json.documents || []).map(view);
      return res.status(200).json({ items });
    } catch {
      return res.status(502).json({ error: "Could not reach storage" });
    }
  }

  if (req.method === "POST") {
    if (limited(req, 10, 10 * 60_000)) return res.status(429).json({ error: "Too many posts. Try again later." });
    const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) ?? {};
    const title = clean(body.title, 120);
    const details = clean(body.details, 2000);
    const name = clean(body.name, 60);
    if (title.length < 3) return res.status(400).json({ error: "Write a short title." });
    if (details.length < 3) return res.status(400).json({ error: "Add a little detail." });
    const links = (title + " " + details).match(/https?:\/\/|www\./gi) || [];
    if (links.length > 3) return res.status(400).json({ error: "Remove some links. Keep it to three or fewer." });

    try {
      const upstream = await fetch(
        `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents`,
        {
          method: "POST",
          headers: headers(),
          body: JSON.stringify({
            documentId: "unique()",
            data: {
              title,
              details,
              name,
              status: "open",
              createdAt: new Date().toISOString(),
            },
          }),
        }
      );
      if (!upstream.ok) return res.status(502).json({ error: "Could not save feedback" });
      const saved = (await upstream.json()) as Row;
      return res.status(201).json({ item: view(saved) });
    } catch {
      return res.status(502).json({ error: "Could not reach storage" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}

function clean(value: unknown, max: number): string {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max)
    : "";
}

function safeParse(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
