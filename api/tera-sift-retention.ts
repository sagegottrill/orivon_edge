import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * TeraSift data retention.
 *
 * Deletes old Appwrite rows from the TeraSift collections. Runs daily from the
 * Vercel cron in vercel.json. Removes at most 100 rows per collection per run.
 *
 * Retention:
 *   sa_events        90 days
 *   sa_crashes       180 days
 *   sa_feedback      365 days
 *   sa_launch_emails 730 days
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";

const RULES: { collection: string; days: number }[] = [
  { collection: "sa_events", days: 90 },
  { collection: "sa_crashes", days: 180 },
  { collection: "sa_feedback", days: 365 },
  { collection: "sa_launch_emails", days: 730 },
];

function headers() {
  return {
    "X-Appwrite-Project": PROJECT,
    "X-Appwrite-Key": KEY,
    "Content-Type": "application/json",
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });

  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.authorization || "";
    if (auth !== `Bearer ${secret}`) return res.status(401).json({ error: "Unauthorized" });
  }

  const deleted: Record<string, number> = {};
  const errors: string[] = [];
  const now = Date.now();

  for (const rule of RULES) {
    const cutoff = new Date(now - rule.days * 24 * 60 * 60 * 1000).toISOString();
    const queries = [
      { method: "lessThan", attribute: "createdAt", values: [cutoff] },
      { method: "limit", values: [100] },
    ]
      .map((q) => "queries[]=" + encodeURIComponent(JSON.stringify(q)))
      .join("&");
    let count = 0;
    try {
      const listed = await fetch(
        `${ENDPOINT}/databases/${DB}/collections/${rule.collection}/documents?${queries}`,
        { headers: headers() }
      );
      if (!listed.ok) {
        errors.push(`${rule.collection}: list ${listed.status}`);
        deleted[rule.collection] = 0;
        continue;
      }
      const json = (await listed.json()) as { documents?: { $id: string }[] };
      for (const row of json.documents || []) {
        const removed = await fetch(
          `${ENDPOINT}/databases/${DB}/collections/${rule.collection}/documents/${row.$id}`,
          { method: "DELETE", headers: headers() }
        );
        if (removed.ok || removed.status === 404) count += 1;
        else errors.push(`${rule.collection}/${row.$id}: delete ${removed.status}`);
      }
    } catch {
      errors.push(`${rule.collection}: could not reach storage`);
    }
    deleted[rule.collection] = count;
  }

  const ok = errors.length === 0;
  return res.status(ok ? 200 : 502).json({
    ok,
    cutoffDays: Object.fromEntries(RULES.map((r) => [r.collection, r.days])),
    deleted,
    errors,
  });
}
