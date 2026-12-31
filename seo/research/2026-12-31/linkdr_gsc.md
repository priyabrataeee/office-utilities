# LinkDR keyword volume and GSC lookup: two sites

Run date: 2026-12-31
Lookup scope: LinkDR MCP read-only tools only. No refresh. No orders.

## Confirmed LinkDR setup

- linkdr_list_my_gsc_properties: connected=true. Two properties, both sc-domain, permission siteOwner, one Google account.
  - ondevice-tools.org: project ondevice-tools-622c3c33. Latest 28 days: clicks 6, impressions 1353, position 45.9.
  - office-utilities.org: project office-utilities-135e71cc. Latest 28 days: clicks 5, impressions 2896, position 21.3.
- linkdr_list_my_projects: two projects, both market US, keywordCount 0, orderCount 0.

## Tool results summary

- linkdr_query_my_gsc (90d, dimension query): office-utilities.org returned 326 rows (complete). ondevice-tools.org returned 722 rows (500 + 222, complete).
- linkdr_search_keywords (with projectSlug): 40 of 40 queries returned status "miss" (no cached keyword row). No volume or difficulty returned from this tool.
- linkdr_get_keyword_serp (with projectSlug, no refresh): 39 of 40 returned "no_snapshot" (items=0). 1 returned a stored snapshot: "payslip generator" (see row notes). Fields returned on a found snapshot: volume, difficulty, globalVolume, cpc, trafficPotential, organic items (rank, url, domain, title), features, peopleAlsoAsk, relatedSearches, snapshotDate, stale flag.

## Office Utilities (office-utilities.org)

Project: office-utilities-135e71cc. GSC columns are 90-day totals for the exact query string.

query | volume | difficulty | source tool | notes
--- | --- | --- | --- | ---
office utility | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 28, clicks 1, position 3.9
how to convert pdf to word without losing formatting | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 90, clicks 0, position 72
pdf to docx without losing format | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 50, clicks 0, position 83.8
convert pdf to word keep formatting | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 66, clicks 0, position 67.8
convert pdf to word without losing formatting | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 44, clicks 0, position 78.8
pdf to word without losing formatting | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 41, clicks 0, position 77.3
docx viewer | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 19, clicks 0, position 58.2
payslip generator | 260 (stale) | not verified | linkdr_get_keyword_serp (found, stale); linkdr_search_keywords (miss) | SERP snapshot dated 2025-12-26, about 12 months old (stale=true). Difficulty field null, so not verified. cpc 25.53. GSC 90d: impressions 32, clicks 0, position 80.2
salary slip generator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 30, clicks 0, position 58.5
generate pay slip | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 22, clicks 0, position 76.5
free payslip generator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 10, clicks 0, position 81.6
pdf to word and keep formatting | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: no exact-match row returned (similar query "convert pdf to word and keep formatting" has impressions 19, position 71.2, but that is a different string)
free pdf tools without uploading files | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: no row returned for this query
ilovepdf alternative that keeps files private | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: no row returned. Planned page (/alternatives/ilovepdf).
smallpdf alternative without upload | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: no row returned. Planned page (/alternatives/smallpdf).
office online tools no account | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: no row returned

## OnDevice Tools (ondevice-tools.org)

Project: ondevice-tools-622c3c33. GSC columns are 90-day totals for the exact query string.

query | volume | difficulty | source tool | notes
--- | --- | --- | --- | ---
text compare | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 319, clicks 1, position 83.8
compare text | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 115, clicks 0, position 87.2
text compare online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 89, clicks 0, position 76.9
online text compare | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 98, clicks 0, position 79.9
compare text online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 74, clicks 0, position 77.1
text comparison online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 45, clicks 0, position 82.5
compare two texts | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 41, clicks 0, position 79.5
json validator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 124, clicks 0, position 30.1
json validate online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 1, clicks 1, position 7
validate json | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 35, clicks 0, position 21.5
json checker | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 41, clicks 0, position 38
css grid generator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 71, clicks 0, position 59.5
grid generator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 43, clicks 0, position 68.4
cron expression generator | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 61, clicks 0, position 67
unix timestamp | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 83, clicks 0, position 47.7
unix time | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 49, clicks 0, position 69.9
crop image online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 33, clicks 0, position 87.6
regex tester | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 35, clicks 0, position 70.4
string compare online | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 42, clicks 0, position 72.7
ondevice | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 30, clicks 0, position 16.5
on device | not verified | not verified | linkdr_search_keywords (miss); linkdr_get_keyword_serp (no_snapshot) | GSC 90d: impressions 32, clicks 0, position 59.1
text compare alternatives to cyberchef | not verified | not verified | linkdr_search_keywords (miss); not looked up in SERP (planned page) | GSC 90d: no row returned. Planned page (/alternatives/cyberchef).
jsonformatter alternative that keeps data private | not verified | not verified | linkdr_search_keywords (miss); not looked up in SERP (planned page) | GSC 90d: no row returned. Planned page (/alternatives/jsonformatter).
tinypng alternative offline | not verified | not verified | linkdr_search_keywords (miss); not looked up in SERP (planned page) | GSC 90d: no row returned. Planned page (/alternatives/tinypng).

Note: the three planned-page rows were not sent to linkdr_get_keyword_serp. They are not in the keyword-map as live queries.

## Gaps

- Volume: only "payslip generator" returned a number (260, linkdr_get_keyword_serp, 2025-12-26 snapshot, stale). All other queries: no volume returned.
- Difficulty: no LinkDR tool returned a difficulty value. The one found snapshot had difficulty null.
- linkdr_search_keywords: cache miss for all 40 queries, including with projectSlug.
- linkdr_get_keyword_serp: no stored snapshot for 39 of 40 queries. Refreshing would buy a SERP, so it was not run.
- Not run: linkdr_order_backlinks and any charged or ordering action.
