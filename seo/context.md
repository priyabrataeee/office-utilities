# Context: Office Utilities

Built from the repo and the live site on 2026-12-31. Each fact names its source. Owner-supplied facts are marked.

## Product

- Free, browser-based PDF, Word, Excel and PowerPoint tools. Files are processed on the visitor's device. Source: `src/app/core/site.config.ts` (SITE.description, tagline); live home page https://office-utilities.org/.
- 106 tools. Source: live home page (the "106 TOOLS / ONE DEVICE" counter, `registry.tools.length` in `src/app/features/home/home.component.html`).
- Tool catalogue: `src/app/core/data/tool-catalog.ts` (categories PDF, Word, Excel, PowerPoint, Converters, Viewers, Generate, File, Diagram, Make, Swap, Draw).
- 24 guides. Source: `src/app/core/data/guides/` and `src/app/core/data/guide-catalog.ts`.

## Claims the site makes (keep them true)

- "Nothing is uploaded." Source: `index.html` og:description; live merge page https://office-utilities.org/pdf/merge-pdf.
- "No account needed. No sign-up and no email address required." Source: live pages, "No account needed" block (merge page).
- "Processed on your device." Source: live merge page, same block.
- Merging keeps each page's original size. Bookmarks are not carried across. Source: live merge page; `scripts/verify-review-fixes.mjs` checks both.
- CSV batch generation is not available in the salary slip generator. Source: `src/app/core/data/tools/*` description, live page https://office-utilities.org/generate/salary-slip-generator.
- Licence: AGPL-3.0. Source: `LICENSE` file; footer link on the live site.

## Price and money

- Free to use. No paid plan found in the code or on the live site. Not verified: there is no pricing page to check (https://office-utilities.org/pricing was not checked).
- Donation link: Buy me a coffee, `https://buymeacoffee.com/priyabrataeee`. Source: `src/app/core/site.config.ts` (DONATION_URL).
- Ads: Google AdSense, under review. Source: `src/app/core/site.config.ts` (MONETIZATION.adsense.enabled) and the AdSense site list (status "Needs attention: Low-value content", reviewed 2026-12-05).

## Buyer (owner-supplied)

- Office workers and students who need quick document tasks, and who do not want files uploaded. Source: owner's fill-in form (5 lines at the top of the SEO skill file).

## Conversion (what counts)

- A tool run completes. Sent as GA4 event `tool_complete`. Source: `src/app/core/services/analytics.service.ts` line 19.
- Secondary: a Buy me a coffee click. Source: owner's fill-in form.

## Competitors (owner-supplied, sitemaps checked)

| Name | Sitemap found | Snapshot |
|---|---|---|
| iLovePDF | No (checked `/sitemap.xml`, `/sitemap_index.xml`, `/sitemap-index.xml`) | none |
| Smallpdf | Yes, 5,248 URLs in the sitemap index (snapshot holds the first 20 child sitemaps) | `seo/competitors/smallpdf.txt` |
| PDF24 | Yes, 5,934 URLs | `seo/competitors/pdf24.txt` |
| Sejda | No | none |
| Zamzar | No | none |
| Adobe Acrobat online | Yes, 22 URLs | `seo/competitors/adobe.txt` |

Snapshot taken 2026-12-31. Use `curl` against each sitemap to diff later.

## Site facts for the crawl

- Sitemap: 147 URLs, all returning 200 on 2026-12-31 (`/sitemap.xml`).
- robots.txt: allows all (`public/robots.txt`).
- Build: Angular with prerendering (`angular.json`, `"prerender": true`). Each page's HTML is in the build output, so content is in the server HTML.
- Sitemap generator: `scripts/generate-sitemap.mjs`. Runs after `ng build`.
- Meta tags and titles: a SEO service applies them per page (`home.component.ts` calls `this.seo.apply`). Guide titles and descriptions come from each guide file.
- Canonical: every page sets one (`<link rel="canonical">`).

## Not verified

- Monthly search volume and keyword difficulty. No keyword tool is connected. The keyword map leaves these columns blank.
- Live AI assistant answers. Not checked yet (see `seo/ai-prompts.md`).
- Google indexing status for each URL. Checked only in aggregate on 2026-12-05 (151 indexed, 16 not indexed).
