# Working in HQ — read this first

This is the Orivon Edge headquarters: the public site for **ORIVON EDGE LTD
(RC 9135897)**, a venture studio and innovation hub in Maiduguri, Nigeria, and
the place the studio's own story is maintained.

`README.md` describes the pages. **`HANDOVER.md` is the full record** — state,
design system, open items, and the VisaPaper / Apple thread. This file is the
short entry point so a new session starts correctly instead of guessing.

## Before you write any code

1. **Read `HANDOVER.md` §4 — the design system.** Near-black canvas
   (`#0a0a0a`), hairlines instead of borders, mono labels, Inter for body, one
   blue accent (`blue-600` / `blue-400`). No shadows, no gradients, no second
   accent colour, no rounded "card" look. This is settled; do not re-invent it.

2. **Use the studio's toolbox before building anything.** It lives beside this
   folder at `../dragons_layer`:
   - `skills/sage-web-builder/SKILL.md` — the page-building skill (study real
     designs → spec → build → **mandatory screenshot-and-fix loop** against its
     rubric). If you are building or redesigning a page, follow it. Do not
     hand-roll a layout and call it done.
   - `tools/intake.mjs` — when a link or tool arrives, run
     `node tools/intake.mjs <url> --note "why"`; it routes the drop itself.
   - `catalog.json` — the vault. Search it before adding a dependency.
   - `forge/` — already-built tools (clipper, films, lair-console, scout).

3. **Copy is the owner's.** No invented locations, dates, client names,
   metrics, testimonials or partner names. Numbers come from the project's own
   published copy (labelled as such) or from a measurement you ran.

4. **The product name is `Ndepụta`** — with U+1EE5. Not "Ndeputa" in prose.

## Rules that have already caused real damage

- **Never commit secrets.** Vercel tokens, `.env`, Appwrite/Supabase keys and
  keystores stay out of git. HQ's `.gitignore` covers `.env*` and
  `.vercel-token`; keep it that way.
- **Always deploy finished work.** The owner's standing rule (27 December
  2026): build, verify locally, then push and deploy to production. Do not
  wait for a separate deploy request.
- **Never claim a page "looks right" without looking at it.** Screenshot it, or
  say plainly that it was not viewed.

## Ship it

```bash
npx tsc -p tsconfig.app.json --noEmit   # typecheck, must be clean
npm run build                           # → dist/
```

Production is Vercel, project `orivon-edge`, aliased to `www.orivonedge.com`.
There is a local deploy token at `.vercel-token` (gitignored).

## Read the memory before you touch anything

The durable record lives on this machine, not in a chat window:

```bash
node "C:/Users/Administrator/Pictures/ORIVON EDGE/dragons_layer/tools/memory.mjs" context
```

- `dragons_layer/memory/PROFILE.md` — the stable facts (who, how we work, standing decisions).
- `dragons_layer/memory/log.jsonl` — what changed and why, append-only and greppable.
- **Before you finish a session, write the entry:** `... memory.mjs add "what changed and why" --project <name> --kind decision|work|todo`. If it is not in the log, the next session starts blind — which is the exact failure the owner keeps hitting.

## These projects are independent

Every project folder is its own repository, its own deploy and its own database.
Nothing here is consolidated or "moved into HQ" to tidy up: `Pictures/ORIVON EDGE/HQ`
is the studio's public website, and `dragons_layer` holds shared tooling. Client work
belongs to its client; products belong to ORIVON EDGE. Cross-project changes get
proposed one repo at a time, never swept up in one commit.

## Where the rest of the work lives

`C:\Users\Administrator\Music\Prrojects` holds the client and product builds
(VisaPaper, CarCelerate, KIUTH, Ndepụta, DIMA, IFRS 9, SLA …). It has its own
`AGENTS.md` with the folder → repo → live-domain map and the backup rules.
Read that before touching any of those projects.
