import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * Space Analyzer lifecycle email series (daily Vercel cron).
 *
 * Sends the welcome note if it is still due, then the day-2 and day-7 notes.
 * Uses the ORIVON EDGE Resend account when RESEND_API_KEY is set; without the
 * key it reports what is due and sends nothing.
 */
const ENDPOINT = process.env.VITE_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT = process.env.VITE_APPWRITE_PROJECT_ID || "6ade27c90029cea5748e";
const KEY = process.env.APPWRITE_API_KEY || "";
const DB = "orivonedge";
const COLLECTION = "sa_launch_emails";
const MAIL_FROM = process.env.MAIL_FROM || "Space Analyzer <support@orivonedge.com>";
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

const NOTES = {
  welcome: {
    subject: "Space Analyzer is ready — start with Overview",
    body: `Hello,

Thank you for asking for Space Analyzer updates.

Three things to try first:

1. Open Overview after the first scan. It shows the largest folders and the biggest cleanup suggestions.
2. Open Cleanup. Each card says whether an item is safe to remove, needs a check, has its own Windows tool, or is owned by Windows.
3. Use Hold for undo before a permanent delete. Held items stay for a week by default.

Your file names, folder paths and scan results stay on your PC. Usage events and crash reports are off by default and only turn on in Settings.

Download or read the guide: ${SITE}/projects/space-analyzer`,
  },
  day2: {
    subject: "What Windows owns — and why Space Analyzer will not touch it",
    body: `Hello,

A quick note for day two.

Some of the biggest items on a Windows drive belong to Windows: hibernation, virtual memory, Windows.old, Windows Update cleanup, WinSxS and restore points. Deleting these by hand can break sleep, updates or recovery.

Space Analyzer never selects or deletes them. Open Cleanup and read the "Windows owns this item" cards. Each card gives the exact Settings path or command to use instead.

If you are unsure about any other file, click its label or leave it alone. The app is built to make the safe choice the easy one.

Read the guide: ${SITE}/projects/space-analyzer`,
  },
  day7: {
    subject: "Free space without deleting the wrong thing",
    body: `Hello,

One week in. Three checks that usually free real space safely:

1. Open Cleanup and review Old installers in Downloads. Installers are usually safe to remove after a month.
2. Use Preview items on the Recycle Bin card before you empty it. Emptying is permanent.
3. Move big items to Hold for undo first. Restore puts them back. Purge needs you to type DELETE.

If something is unclear or missing, write on the feedback board: ${SITE}/projects/space-analyzer/feedback

Reply to this email for support.

ORIVON EDGE · support@orivonedge.com`,
  },
} as const;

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

function withFooter(text: string, id: string): string {
  return `${text}

Unsubscribe: ${SITE}/api/space-analyzer-notify?unsubscribe=${id}`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!KEY) return res.status(503).json({ error: "Storage is not configured" });

  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.authorization || "";
    if (auth !== `Bearer ${secret}`) return res.status(401).json({ error: "Unauthorized" });
  }
  const configured = Boolean(process.env.RESEND_API_KEY);
  if (!configured) {
    return res.status(200).json({
      ok: true,
      configured: false,
      checked: 0,
      sent: 0,
      message: "RESEND_API_KEY is not set. Nothing was sent.",
    });
  }

  try {
    const queries =
      "queries[]=" +
      encodeURIComponent(JSON.stringify({ method: "limit", values: [100] })) +
      "&queries[]=" +
      encodeURIComponent(JSON.stringify({ method: "orderAsc", values: ["createdAt"] }));
    const upstream = await fetch(
      `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents?${queries}`,
      { headers: headers() }
    );
    if (!upstream.ok) return res.status(502).json({ error: "Could not load signups" });
    const json = (await upstream.json()) as { documents?: Row[] };
    const rows = json.documents || [];
    const now = Date.now();
    let sent = 0;
    let checked = 0;

    for (const row of rows) {
      if (!row.email || !row.createdAt) continue;
      if (!["new", "welcome", "day2"].includes(row.stage || "new")) continue;
      checked += 1;
      const ageDays = (now - Date.parse(row.createdAt)) / 86_400_000;
      if (Number.isNaN(ageDays)) continue;

      let note: (typeof NOTES)[keyof typeof NOTES] | null = null;
      let nextStage = "";
      if ((row.stage || "new") === "new") {
        note = NOTES.welcome;
        nextStage = "welcome";
      } else if (row.stage === "welcome" && ageDays >= 2) {
        note = NOTES.day2;
        nextStage = "day2";
      } else if (row.stage === "day2" && ageDays >= 7) {
        note = NOTES.day7;
        nextStage = "done";
      }
      if (!note) continue;

      const ok = await sendMail(row.email, note.subject, withFooter(note.body, row.$id));
      if (!ok) continue;
      sent += 1;
      await fetch(
        `${ENDPOINT}/databases/${DB}/collections/${COLLECTION}/documents/${row.$id}`,
        {
          method: "PATCH",
          headers: headers(),
          body: JSON.stringify({
            data: { stage: nextStage, lastSentAt: new Date().toISOString() },
          }),
        }
      );
    }

    return res.status(200).json({ ok: true, configured: true, checked, sent });
  } catch {
    return res.status(502).json({ error: "Could not reach storage" });
  }
}
