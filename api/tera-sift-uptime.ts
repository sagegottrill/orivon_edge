import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * TeraSift external uptime check.
 *
 * Checks the product page, version file, download and feedback API. Sends an
 * alert email through Resend when a check fails and RESEND_API_KEY is set.
 * Runs daily from vercel.json.
 */
const SITE = process.env.SITE_URL || "https://www.orivonedge.com";
const ALERT_TO = process.env.ALERT_EMAIL || "support@orivonedge.com";
const MAIL_FROM = process.env.MAIL_FROM || "TeraSift <support@orivonedge.com>";

type Check = { name: string; ok: boolean; detail: string };

async function timedFetch(url: string, init?: RequestInit, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.authorization || "";
    if (auth !== `Bearer ${secret}`) return res.status(401).json({ error: "Unauthorized" });
  }

  const checks: Check[] = [];
  const check = (name: string, ok: boolean, detail: string) => checks.push({ name, ok, detail });

  try {
    const page = await timedFetch(`${SITE}/products/tera-sift`);
    const html = await page.text();
    check("product page", page.status === 200 && html.includes("TeraSift"), `status ${page.status}`);
  } catch {
    check("product page", false, "request failed");
  }

  let versionUrl = "";
  try {
    const versionRes = await timedFetch(`${SITE}/tera-sift/version.json`);
    const json = (await versionRes.json()) as { version?: string; url?: string };
    versionUrl = json.url || "";
    check(
      "version file",
      versionRes.status === 200 && Boolean(json.version) && versionUrl.startsWith(`${SITE}/downloads/`),
      `status ${versionRes.status}, version ${json.version || "missing"}`
    );
  } catch {
    check("version file", false, "request failed or invalid JSON");
  }

  if (versionUrl) {
    try {
      const download = await timedFetch(versionUrl, { headers: { Range: "bytes=0-1023" } });
      const body = await download.arrayBuffer();
      const range = download.headers.get("content-range") || "";
      const total = range.includes("/") ? Number(range.split("/")[1]) || 0 : body.byteLength;
      const statusOk = download.status === 200 || download.status === 206;
      check("download exe", statusOk && total > 100000, `status ${download.status}, ${total} bytes`);
    } catch {
      check("download exe", false, "request failed");
    }
  } else {
    check("download exe", false, "skipped: version file has no url");
  }

  try {
    const api = await timedFetch(`${SITE}/api/tera-sift-feedback`);
    const json = (await api.json()) as { items?: unknown[] };
    check("feedback API", api.status === 200 && Array.isArray(json.items), `status ${api.status}`);
  } catch {
    check("feedback API", false, "request failed");
  }

  const failed = checks.filter((c) => !c.ok);
  const ok = failed.length === 0;
  let alerted = false;

  if (!ok && process.env.RESEND_API_KEY) {
    const lines = checks.map((c) => `${c.ok ? "OK" : "FAIL"} - ${c.name}: ${c.detail}`).join("\n");
    try {
      const sent = await timedFetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: MAIL_FROM,
          to: [ALERT_TO],
          subject: "TeraSift uptime check failed",
          text: `The TeraSift uptime check found a problem.\n\n${lines}\n\nChecked ${new Date().toISOString()}`,
        }),
      });
      alerted = sent.ok;
    } catch {
      alerted = false;
    }
  }

  return res.status(ok ? 200 : 503).json({ ok, alerted, checks });
}
