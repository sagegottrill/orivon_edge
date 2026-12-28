# SEO — Orivon Edge as the central head

Last changed: 28 December 2026.

The owner's goal: **orivonedge.com is the head of the studio's work.** It speaks
first to clients and government, second to learners. Every project page points
to its live site, and every live project site should point back to
orivonedge.com. This file records what the site does for search and what is
still open on the project sites.

## What the HQ site now does

1. **One route list.** `src/seo.ts` holds the title, description, canonical
   URL and JSON-LD for every indexable route: the eight static pages, the
   `/projects` index, the journal and one route per entry in
   `src/data/projects.ts`.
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
   client and live URL. The `Organization` node also carries `sameAs` with the
   studio's GitHub org (`github.com/orivon-edge`), Instagram
   (`instagram.com/orivonedge`) and LinkedIn (`linkedin.com/company/orivonedge`).
4. **Sitemap and robots.** `dist/sitemap.xml` is generated from the same route
   list with `lastmod` from `CONTENT_UPDATED` in `src/seo.ts`. Bump that date when
   copy or projects change. `public/robots.txt` points to the sitemap. The old
   hand-written `public/sitemap.xml` was removed so the list cannot drift.
5. **Words for clients and government.** The home title and description now lead
   with software development, training and incubation in Nigeria / Maiduguri, and
   say we build for organisations, government and startups. Case-study titles are
   `<Project> case study — <Sector> | Orivon Edge`; descriptions carry the tagline,
   the client and "Case study by Orivon Edge, Maiduguri, Nigeria".
6. **Internal links.** The home footer services are links: training,
   incubation, development (to `/projects`), consulting (to `/contact`) and a
   Writing link to `/blog`. The project index and case studies link to each
   other and to live sites. The home page has a **Latest work** list linking the
   five newest case studies (DIMA, CarCelerate, FleetOpsX, KIUTH Website, SOS
   Afrika), and every case study has a **More projects** row of three related
   entries (same sector first).
7. **Journal at `/blog/<slug>`.** `src/data/posts.ts` holds the build notes.
   Each post gets its own static head, `BlogPosting` JSON-LD, canonical URL and
   sitemap entry, and links to the product's case study. Three notes are live:
   a VIN check guide (CarCelerate), a shop records note (Ndepụta) and a hiring
   drive note (KIUTH HR).
8. **Weekly link check.** `scripts/check-links.mjs` fetches every `url` and
   store link in `src/data/projects.ts` and exits 1 on failure.
   `.github/workflows/link-check.yml` runs it each Monday and opens an issue on
   failure (needs the repo pushed to GitHub for the schedule to run).

To add or change a project: edit `src/data/projects.ts`, bump `CONTENT_UPDATED`,
run `npm run build`. Its route page and sitemap entry come from that one entry.

## Links between HQ and the projects

HQ already links out: `/projects` links to every case study, and each case study
links to the live site where one exists.

**Backlink audit, 27 December 2026 (homepage HTML, `curl`):**

| Live URL | Backlink found |
|---|---|
| ndeputa.com | no backlink — Sprovesti client platform; repo has uncommitted work, so no deploy from the working tree |
| swetbox.com.ng | yes — plain HTML footer credit in served HTML + `creator` in JSON-LD + "More from Orivon Edge" row (27 Dec 2026) |
| oapartment.com | yes — footer link + `creator` in HTML + "More from Orivon Edge" row |
| hr.kiuth.edu.ng | yes — "Built by Orivon Edge" on the sign-in screen + credit in `index.html` (27 Dec 2026) |
| myconferencecompanion.com.ng | yes — "Built by Orivon Edge" at the foot of `/exhibition` and `/auth` (27 Dec 2026) |
| visapaper.com | yes — "Built by Orivon Edge" in the web footer (deployed 28 Dec 2026) |
| nasholi.com | yes — plain HTML footer credit in served HTML + `creator` in JSON-LD + "More from Orivon Edge" row (27 Dec 2026) |
| thesavwomenfoundation.org | yes — "Built by Orivon Edge" in the site footer (deployed 28 Dec 2026) |
| tiarella-ifrs9.vercel.app | yes — "Built by Orivon Edge" on the sign-in screen + credit in `index.html` (27 Dec 2026) |
| dragons-lair-beta.vercel.app | yes — plain HTML footer credit in served HTML + `creator` in JSON-LD + "More from Orivon Edge" row (27 Dec 2026) |
| connecther.sheleadsafrica.org | yes — footer "Design by Orivon Edge" link to `orivonedge.com` (pushed and deployed 27 December 2026) |
| dima.africa | yes — `creator` in HTML; footer link in JS bundle (deployed 27 December 2026) |
| getcarcelerate.com | yes — footer link + `creator` in HTML + "More from Orivon Edge" row |
| fleetopsx.com | no — no local source for the live site (Forah Technology / Petroline) |
| kiuth.edu.ng | yes — footer credit, deployed over FTP (27 Dec 2026) |
| projectshieldafrica.acdfglobal.org | yes — "Built by Orivon Edge" in the landing footer and legal pages (deployed 28 Dec 2026) |

**Measurement:** Vercel Web Analytics is wired in `src/main.tsx`
(`@vercel/analytics`), and the live `/_vercel/insights/script.js` answers 200.
Google Search Console is set up for the Domain property `orivonedge.com`
(auto-verified on 28 December 2026), and `https://www.orivonedge.com/sitemap.xml`
was submitted (30 discovered pages). Bing Webmaster Tools has the site
`www.orivonedge.com` and the same sitemap submitted (1 known sitemap, 0 errors);
its verification screen still shows a generic error despite the CNAME record
`ec61b2eacf6426a74bdb8d35938bdcd2.orivonedge.com` to `verify.bing.com`.
Google Business Profile for ORIVON EDGE LTD is created and saved (Software
company, Old GRA address, phone, website, description); it is not public until
the owner records the short verification video in the Business Profile app.
Company directories set up on 28 December 2026 with details from
orivonedge.com and `public/logo-512.png`:

- Crunchbase: `https://www.crunchbase.com/organization/orivon-edge` (live).
- F6S: `https://www.f6s.com/orivon-edge1` (live).
- Clutch: free profile submitted through vendor onboarding; the dashboard shows
  it under review and not yet published. Clutch normally takes about 3 days to
  review a manually submitted profile.
- GoodFirms: free company listing submitted on 28 December 2026; the dashboard
  shows PENDING admin review. Public URL: `https://www.goodfirms.co/company/orivon-edge`.
  Profile has logo, Maiduguri location, Software Development main service,
  client focus (35/40/25), 13 industry sectors totalling 100%, nine client names
  already public on orivonedge.com, and one AI tool (`Gemini`, deck analysis —
  from `docs/apple-enrolment/CLAIMS-TO-CONFIRM.md`, owner to confirm). Profile
  completion is 66%; Portfolios (0/3), Reviews (0/2), Verification and Analytics
  unlock after admin approval. Employee count is set to `2 - 9`; hourly rate is
  `NA` (no rate published); postal code is `600231` (owner to verify).

DesignRush, Sortlist, Trustpilot, Finelib, Connect Nigeria and NgEX
were not started. BusinessList.com.ng is paid-only, and Yelp is not useful for
Nigeria.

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

### Backlink pass two — 27 December 2026

With the owner's word, credits went onto the remaining sites that have local
source and a studio deploy path. Every change ships with each project's own
commit; nothing is swept into one commit.

- **Plain HTML credit on the three JavaScript-only sites.** swetbox.com.ng,
nasholi.com and dragons-lair-beta.vercel.app rendered their footer link only
after JavaScript ran. Each `index.html` now carries a static `<footer
id="boot-credit">` with the link, hidden by CSS (`#root:not(:empty) ~
#boot-credit`) once React has drawn the page. Crawlers that do not run
JavaScript now see the link in the served HTML; the visible footer link stays
where it was. Swetbox's TanStack Start pages render a loading screen on the
server, so the credit sits in that shell.
- **KIUTH Website (kiuth.edu.ng).** Footer credit added to `Footer.tsx`; built
and deployed over FTP with `npm run deploy` (58 files). Live HTML shows the
anchor.
- **KIUTH HR & Payroll (hr.kiuth.edu.ng).** "Built by Orivon Edge" under the
sign-in card, plus the static credit in `index.html`. Live anchor confirmed,
and the line is visible in the sign-in screenshot.
- **My Conference Companion (myconferencecompanion.com.ng).** "Built by Orivon
Edge" at the foot of the public `/exhibition` and `/auth` pages. Deployed from
`git archive HEAD` so the uncommitted map work in that repo was not shipped.
- **Impairment Studio (tiarella-ifrs9.vercel.app).** "Built by Orivon Edge"
on the sign-in panel plus the static credit in `index.html`. Signed-in users
do not see the sign-in panel; the served HTML carries the link.
- **"More from Orivon Edge" row** added to the footers of swetbox.com.ng,
nasholi.com, dragons-lair-beta.vercel.app, getcarcelerate.com and
oapartment.com. It links three sibling products and `/projects`.
- **Still open:** ndeputa.com (uncommitted work in `AfriStore`), fleetopsx.com
(no local source for the live site), and dima.africa (deploys to cPanel; the
footer link is in the JS bundle only).

### Backlink pass three — 28 December 2026

- **SAV Women (`thesavwomenfoundation.org`).** Credit added to
  `src/components/site-footer.tsx`; built and deployed to the
  `amina-mustaphas-projects` Vercel project. Live HTML shows the credit.
- **SOS Afrika (`projectshieldafrica.acdfglobal.org`).** Credit added to the
  landing footer (`web/landing.js`) and four legal pages; deployed with
  `deploy.sh`. Live `/landing.js` and `/privacy` show the credit.
- **VisaPaper (`visapaper.com`).** Credit added to the web footer in
  `src/components/Shell.tsx`; built and deployed with
  `e2e/tmp/deploy_bluehost.py`, and pushed as commit `06779b7`. Live bundle
  `assets/index-Cz8OOabD.js` shows the credit. It stays hidden in the app
  shell (`!APP_UI`).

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

## Not done / open

- HQ SEO shipped: commit `e1de6bb`, deployed 26 December 2026. Projects list
  update (5 new entries, 2 fixed URLs) deployed 27 December 2026
  (`orivon-edge-g0exgbogu-sage-3c71`). The journal, `sameAs`, Latest work,
  More projects row and link-check script are committed locally and deployed on
  27 December 2026; nothing is pushed to GitHub yet.
- Backlink pass one is done on five studio sites. `dima.africa` went live on
  27 December 2026 with the footer link and `creator` JSON-LD (commit `9d3e770`
  in `Prrojects/Dima/dima-platform`, deployed to cPanel with
  `npm run deploy:website`). SLA ConnectHer went live on 27 December 2026:
  commit `f804502` in `Prrojects/sla/sla_lms` pushed to
  `She-Leads-Africa/sla_lms`; the Vercel project on the She-Leads-Africa team
  auto-deployed it. Live check: footer shows "Design by Orivon Edge" linking to
  `https://www.orivonedge.com/` with `rel="noopener noreferrer"`. Backlink pass
  two (27 December 2026) added credits to KIUTH Website, KIUTH HR, My Conference
  Companion and Impairment Studio, plus the static HTML credit and "More from
  Orivon Edge" row on swetbox, nasholi and dragons-lair, and the row on
getcarcelerate and oapartment. See the table above.
- `sla_lms` dependency advisories: fixed on 27 December 2026. `npm audit fix`
  cleared seven; `react-router-dom` moved from 6.30 to 7.18.8 (the removed v6
  `future` prop on `BrowserRouter` deleted). `npm audit --omit=dev` now reports
  0 vulnerabilities and the husky pre-push gate passes without `--no-verify`.
  Commit `3f5a931` pushed to `She-Leads-Africa/sla_lms`.
- Google Search Console and Bing Webmaster Tools: set up on 28 December 2026
  with the Orivon Edge Google account. GSC has the verified Domain property
  and sitemap submitted; Bing has the site and sitemap submitted but still
  shows a generic verification error. Bing verification files were added to
  HQ in commits `00e67df` and `48169ba`.
- Google Business Profile: created on 28 December 2026 for ORIVON EDGE LTD
  (Software company, Old GRA address, phone, website, description). Public
  visibility waits on video verification, which needs the owner.
- Company directories: Crunchbase and F6S profiles are live. Clutch free
  profile is submitted and under review. GoodFirms free listing was submitted on
  28 December 2026 and is pending admin review; Portfolios and Reviews are locked
  until approval. DesignRush, Sortlist, Trustpilot, Finelib, Connect Nigeria and
  NgEX are still open. Owner confirmations needed for GoodFirms: employee count
  (`2 - 9`), hourly-rate visibility (`NA`), the `Gemini` AI-tool claim, postal code
  `600231`, and the estimated client/industry percentage splits.
- LinkedIn page added to `sameAs` (27 December 2026):
  `https://www.linkedin.com/company/orivonedge`. GitHub org and Instagram are
  also in `sameAs`.
- Screenshots exist for 16 of 17 case studies (captured 27 December 2026 from
  each live site, 1142 px viewport, in `public/projects/`). The NSE Conference
  image shows the public `/exhibition` page. The KIUTH HR image shows the
  sign-in portal, its only public screen. Summit Mobile has no live site, so it
  has no image.
- The weekly link-check workflow is active on GitHub (`sagegottrill/orivon_edge`);
  it has no runs yet because the first scheduled run is Monday 28 December 2026,
  06:00 UTC.
