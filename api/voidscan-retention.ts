import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * VoidScan data retention.
 *
 * Deletes old Appwrite rows from the VoidScan collections. Runs daily from the
 * Vercel cron in vercel.json.
 *
 * Retention:
 *   sa_rate_limits   1 day   - all expired counters, in bulk batches
 *   sa_events        90 days - at most 100 rows per run
 *   sa_crashes       180 days
 *   sa_feedback      365 days
 *   sa_launch_emails 730 days
 *
 * Rate-limit counters are short-lived, so one active IP can create over 1,000
 * documents per day. They are deleted with Appwrite bulk delete in a loop until
 * no expired counters remain, instead of stopping at 100 rows.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";

const RATE_LIMIT_MAX_BATCHES = 100;
const RATE_LIMIT_TIME_BUDGET_MS = 7_500;

type Rule = {
  collection: string;
  days: number;
  /** Delete every expired row, not just one 100-row page. */
  drain?: boolean;
};

const RULES: Rule[] = [
  { collection: "sa_rate_limits", days: 1, drain: true },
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

function listQueries(cutoff: string) {
  return [
    { method: "lessThan", attribute: "createdAt", values: [cutoff] },
    { method: "limit", values: [100] },
  ]
    .map((q) => "queries[]=" + encodeURIComponent(JSON.stringify(q)))
    .join("&");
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
  const incomplete: string[] = [];
  const now = Date.now();
  const deadline = now + RATE_LIMIT_TIME_BUDGET_MS;

  for (const rule of RULES) {
    const cutoff = new Date(now - rule.days * 24 * 60 * 60 * 1000).toISOString();

    if (rule.drain) {
      let count = 0;
      let complete = false;
      for (let batch = 0; batch < RATE_LIMIT_MAX_BATCHES; batch += 1) {
        if (Date.now() >= deadline) break;
        try {
          // Appwrite reads bulk-delete filters from the JSON body. Queries in
          // the URL are ignored and would delete the whole collection.
          const removed = await fetch(
            `${ENDPOINT}/databases/${DB}/collections/${rule.collection}/documents`,
            {
              method: "DELETE",
              headers: headers(),
              body: JSON.stringify({
                queries: [
                  JSON.stringify({
                    method: "lessThan",
                    attribute: "createdAt",
                    values: [cutoff],
                  }),
                ],
              }),
            }
          );
          if (!removed.ok) {
            errors.push(`${rule.collection}: bulk delete ${removed.status}`);
            break;
          }
          const json = (await removed.json()) as { documents?: unknown[] };
          const removedCount = json.documents?.length || 0;
          count += removedCount;
          if (removedCount === 0) {
            complete = true;
            break;
          }
        } catch {
          errors.push(`${rule.collection}: could not reach storage`);
          break;
        }
      }
      deleted[rule.collection] = count;
      if (!complete && !errors.some((e) => e.startsWith(`${rule.collection}:`))) {
        incomplete.push(rule.collection);
      }
      continue;
    }

    const queries = listQueries(cutoff);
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
    incomplete,
    errors,
  });
}
