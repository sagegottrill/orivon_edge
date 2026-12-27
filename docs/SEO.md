# SEO — Orivon Edge as the central head

Last changed: 26 December 2026.

The owner's goal: **orivonedge.com is the head of the studio's work.** It speaks
first to clients and government, second to learners. Every project page points
to its live site, and every live project site should point back to
orivonedge.com. This file records what the site does for search and what is
still open on the project sites.

## What the HQ site now does

1. **One route list.** `src/seo.ts` holds the title, description, canonical
   URL and JSON-LD for every indexable route: the seven static pages, the
   `/projects` index and one route per entry in `src/data/projects.ts`.
2. **A static HTML file per route.** Vite builds a single-page app, so without
   help every URL served the home page's tags to a crawler. `scripts/prerender.mjs`
   runs after `vite build` (part of `npm run build`) and writes
   `dist/<route>.html` (for example `dist/projects/ndeputa.html`) with that
   route's own `<title>`, description, canonical, Open Graph and Twitter tags,
   JSON-LD and a `<noscript>` fallback. Vercel serves an existing file before
   the SPA rewrite, and `cleanUrls: true` in `vercel.json` serves
   `projects/ndeputa.html` at `/projects/ndeputa`; `trailingSlash: false` keeps
   one URL form. React still boots on top.
3. **Structured data.** Every page carries an `Organization` (`ProfessionalService`),
   `WebSite`, `WebPage`, and a `BreadcrumbList`. The organisation node holds the
   legal name, RC number, founding date, registered address, phone, email, services
   (`OfferCatalog`) and `areaServed: Nigeria`. `/projects` adds a `CollectionPage`
   with an `ItemList`. Each case study adds a `CreativeWork` with the project,
   client and live URL.
4. **Sitemap and robots.** `dist/sitemap.xml` is generated from the same route
   list with `lastmod` from `CONTENT_UPDATED` in `src/seo.ts`. Bump that date when
   copy or projects change. `public/robots.txt` points to the sitemap. The old
   hand-written `public/sitemap.xml` was removed so the list cannot drift.
5. **Words for clients and government.** The home title and description now lead
   with software development, training and incubation in Nigeria / Maiduguri, and
   say we build for organisations, government and startups. Case-study titles are
   `<Project> case study — <Sector> | Orivon Edge`; descriptions carry the tagline,
   the client and "Case study by Orivon Edge, Maiduguri, Nigeria".
6. **Internal links.** The home footer services are now links: training,
   incubation, development (to `/projects`) and consulting (to `/contact`). The
   project index and case studies already link to each other and to live sites.

To add or change a project: edit `src/data/projects.ts`, bump `CONTENT_UPDATED`,
run `npm run build`. Its route page and sitemap entry come from that one entry.

## Links between HQ and the projects

HQ already links out: `/projects` links to every case study, and each case study
links to the live site where one exists.

**Backlink audit, 26 December 2026 (homepage HTML, `curl`):** none of the live
project homepages contained `orivonedge.com`.

| Live URL | Backlink found |
|---|---|
| ndeputa.com | no — Sprovesti client platform; repo has 56 files of unfinished work |
| swetbox.com.ng | yes — 26 Dec 2026 |
| oapartment.com | yes — 26 Dec 2026 |
| hr.kiuth.edu.ng | no — KIUTH client; needs owner's word |
| myconferencecompanion.com.ng | no — NSE Conference 2026 client |
| visapaper.com | no — client-owned site (HANDOVER); needs owner's word |
| nasholi.com | yes — 26 Dec 2026 |
| thesavwomenfoundation.org | no — The SAV Women Foundation client; `thesavwomen.com.ng` did not answer (curl 000), live URL updated |
| tiarella-ifrs9.vercel.app | no — Tiarella client |
| dragons-lair-beta.vercel.app | yes — 26 Dec 2026 |
| connecther.sheleadsafrica.org | no link — renders "DESIGN BY Orivon Edge" text, but 0 `orivonedge.com` links in HTML; SLA client |
| dima.africa | no — DIMA Digital Technologies (Uganda) |
| getcarcelerate.com | yes — 26 Dec 2026 (CarCelerate landing) |
| fleetopsx.com | no — Forah Technology / Petroline; needs owner's word |
| kiuth.edu.ng | no — KIUTH client; needs owner's word |
| projectshieldafrica.acdfglobal.org | no — ACDF client |

### Backlinks added — 26 December 2026

First pass: studio-owned products in the owner's repos. Each got the footer line
`Built by <a href="https://www.orivonedge.com/" rel="noopener">Orivon Edge</a>`
(or the same text in its footer) and `creator: ORIVON EDGE LTD` in its JSON-LD.

| Site | Repo | Commit | Live check |
|---|---|---|---|
| dragons-lair-beta.vercel.app | `sagegottrill/dragons_layer` (`site/`) | `bede502` | footer link + JSON-LD in HTML; link in live bundle |
| oapartment.com | `sagegottrill/oaparment` | `c113122` | footer link + `creator` in HTML |
| swetbox.com.ng | `Prrojects/fleetopsx/swetbox-recovered` | no git repo | footer link + JSON-LD on live |
| nasholi.com | `sagegottrill/nasholi` (cloned to `Prrojects/nasholi`) | `b3933e6` | footer link + JSON-LD on live |
| getcarcelerate.com | `sagegottrill/carcelerate` (`landing/`) | `1ca4b9e` | footer link + JSON-LD on live |

Held for now: Ndepụta (Sprovesti; 56 uncommitted files), VisaPaper
(client-owned hosting/domain per HANDOVER), My Conference Companion (NSE
Conference 2026), KIUTH HR (KIUTH), Impairment Studio (Tiarella), SAV Women,
Dima (DIMA Digital Technologies, Uganda). CarCelerate's separate
`carcelerate.com` Astro site has no local source; only the
`getcarcelerate.com` landing was changed. Swetbox's source is not a git repo,
so its change is on disk and in the Vercel deployment only.

### Backlink kit for each project site

One line in the shared footer (or about/legal block):

```html
<p>Built by <a href="https://www.orivonedge.com/" rel="noopener">Orivon Edge</a></p>
```

Product sites should also name the maker in structured data:

```json
{
  "@type": "Organization",
  "name": "ORIVON EDGE LTD",
  "url": "https://www.orivonedge.com/"
}
```

Use it as `creator` or `parentOrganization` in the app's existing JSON-LD.

Per `AGENTS.md`, each project is its own repository: make the change one repo at
a time, one commit each, and check the live site after deploy. Client-owned sites
(KIUTH, SAV Women, She Leads Africa, Summit Bank) need the owner's word before a
credit line goes in.

**Projects list, 26 December 2026:** five live sites added to `src/data/projects.ts`
with copy from their own live sites — DIMA (`dima.africa`), CarCelerate
(`getcarcelerate.com`), FleetOpsX (`fleetopsx.com`), KIUTH Website (`kiuth.edu.ng`)
and SOS Afrika (`projectshieldafrica.acdfglobal.org`). Two entries fixed:
SAV Women (dead `thesavwomen.com.ng` → `thesavwomenfoundation.org`) and
Connecta → SLA ConnectHer (`connecther.sheleadsafrica.org`). Total: 17 projects.
`carcelerate.com` (lease-to-own, separate company, no local source) and
`karigo.com.ng` (consumer site, no local source) are not added.

**Still with no live URL:** REDCAP, Roundglobe Travels, Karigo Command Center,
KIUTH mobile, Summit Mobile. Add them to `src/data/projects.ts` only when a live
URL and copy from their own site are available.

## Not done

- HQ SEO shipped: commit `e1de6bb`, deployed to Vercel production on 26 December 2026 (`orivon-edge-m20ywpjkj-sage-3c71`). Live checks on www.orivonedge.com: `/`, `/projects`, all 12 case studies and the other five static routes return 200 with their own title, canonical URL and JSON-LD; sitemap and robots are live.
- First backlink pass done on five studio sites (table above). Client sites and Ndepụta are next, one repo at a time; do not push to client org repos.
- Projects list update (5 new entries, 2 fixed URLs) deployed to Vercel production on 27 December 2026 (`orivon-edge-g0exgbogu-sage-3c71`, aliased to www.orivonedge.com). Live: the five new case studies, the two fixed entries, `/projects` ("17 projects, all in production") and `/sitemap.xml` (25 URLs) all answer 200 with their own title and canonical URL. Local commit `d4690b6`; not pushed to GitHub.
- No blog yet. Blog posts should live at `/blog/<slug>` so the build gives each
  post its own static head and sitemap entry; add them to `src/seo.ts` and the
  route list when the writing starts.
- LinkedIn URL and social profiles are not linked in the organisation JSON-LD
  (`sameAs`) because the owner's profile URL is not recorded in this repo.
