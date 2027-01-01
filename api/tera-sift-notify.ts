import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * TeraSift launch email signup.
 *
 * POST { email } stores the address in orivonedge / sa_launch_emails and sends
 * the welcome note immediately when RESEND_API_KEY is set. GET ?unsubscribe=ID
 * removes one signup. No address is added without the person typing it in.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";
const COLLECTION = "sa_launch_emails";
const MAIL_FROM = process.env.MAIL_FROM || "TeraSift <support@orivonedge.com>";
const SITE = "https://www.orivonedge.com";

type Row = {
  $id: string;
  email?: string;
  stage?: string;
  createdAt?: string;
  lastSentAt?: string;
};

function headers() {
  return {
    "X-Appwrite-Project": PROJECT,
    "X-Appwrite-Key": KEY,
    "Content-Type": "application/json",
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

const WELCOME_SUBJECT = "TeraSift is ready — start with Overview";
const WELCOME_TEXT = `Hello,

Thank you for asking for TeraSift updates.

Three things to try first:

1. Open Overview after the first scan. It shows the largest folders and the biggest cleanup suggestions.
2. Open Cleanup. Each card says whether an item is safe to remove, needs a check, has its own Windows tool, or is owned by Windows.
3. Use Hold for undo before a permanent delete. Held items stay for a week by default.

Your file names, folder paths and scan results stay on your PC. Usage events and crash reports are off by default and only turn on in Settings.

Download or read the guide: ${SITE}/products/tera-sift

Unsubscribe: ${SITE}/api/tera-sift-notify?unsubscribe=__ID__

ORIVON EDGE · support@orivonedge.com`;

async function sendMail(to: string, subject: string, text: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: MAIL_FROM, to: [to], subject, text }),
  });
  return response.ok;
}

function validEmail(value: unknown): string {
  if (typeof value !== "string") return "";
  const email = value.trim().toLowerCase();
  if (email.length < 5 || email.length > 160) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "";
  return email;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });

  if (req.method === "GET") {
    const id = typeof req.query.unsubscribe === "string" ? req.query.unsubscribe : "";
    if (!/^[A-Za-z0-9._-]{1,64}$/.test(id)) {
      return res.status(400).send("Invalid unsubscribe link.");
    }
    const upstream = await fetch(
      `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents/${id}`,
      { method: "DELETE", headers: headers() }
    );
    if (!upstream.ok && upstream.status !== 404) {
      return res.status(502).send("Could not remove the signup.");
    }
    return res
      .status(200)
      .setHeader("Content-Type", "text/plain; charset=utf-8")
      .send("You are unsubscribed from TeraSift launch emails.");
  }

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (limited(req, 10, 60 * 60_000)) return res.status(429).json({ error: "Too many signup attempts. Try again later." });

  const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) ?? {};
  const email = validEmail(body.email);
  if (!email) return res.status(400).json({ error: "Enter a valid email address." });

  try {
    // Avoid a second record for the same address (small list, one page is enough).
    const queries =
      "queries[]=" + encodeURIComponent(JSON.stringify({ method: "limit", values: [100] }));
    const existing = await fetch(
      `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents?${queries}`,
      { headers: headers() }
    );
    if (existing.ok) {
      const json = (await existing.json()) as { documents?: Row[] };
      const found = (json.documents || []).find((row) => row.email === email);
      if (found) return res.status(200).json({ ok: true, already: true, emailSent: false });
    }

    const createdAt = new Date().toISOString();
    const created = await fetch(
      `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents`,
      {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({
          documentId: "unique()",
          data: { email, stage: "new", createdAt },
        }),
      }
    );
    if (!created.ok) return res.status(502).json({ error: "Could not save the signup." });
    const row = (await created.json()) as Row;

    const sent = await sendMail(
      email,
      WELCOME_SUBJECT,
      WELCOME_TEXT.replace("__ID__", row.$id)
    );
    if (sent) {
      await fetch(
        `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents/${row.$id}`,
        {
          method: "PATCH",
          headers: headers(),
          body: JSON.stringify({
            data: { stage: "welcome", lastSentAt: new Date().toISOString() },
          }),
        }
      );
    }
    return res.status(201).json({ ok: true, already: false, emailSent: sent });
  } catch {
    return res.status(502).json({ error: "Could not reach storage." });
  }
}

function safeParse(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
