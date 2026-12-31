# Autocomplete and free keyword tool check

Run date: 2026-12-31
Locale: Google US, English (gl=us, hl=en)
Browser: Chrome via claude-in-chrome, one new tab (closed after work)

## Method and limits

- **Autocomplete:** Google suggest endpoint (suggestqueries.google.com, client=chrome, hl=en, gl=us). Records whether the exact query appears as a suggestion, and how many of the returned suggestions extend the query. Autocomplete is a demand signal only, not volume.
- **PAA:** Not verified for every query. The first Google SERP request returned a "sorry" rate-limit/verification page. No retries and no bypass were attempted.
- **Free keyword tools (approved list only):**
  - Ubersuggest free checker: signup wall on the first query (`text compare`). Figures were blurred behind "Start free trial to unlock data". Not run further.
  - Keywordtool.io free search: runs without login. Only the seed row (first row) was unlocked for some queries. Other rows show "Unlock All Metrics". Only unlocked figures are recorded.
  - Answer the Public free tier: Cloudflare bot-check page on load. No bypass attempted. Not run further.
- Competition values are Keywordtool.io's own labels, not SEO difficulty.
- Brand rows are marked BRAND. They are not demand signals.
- Planned and gap rows from the keyword maps were skipped, per coordinator instruction.

## Office Utilities (16 queries in CSV; 12 in scope, 4 planned/gap rows skipped)

| query | autocomplete (yes/no, position) | PAA questions | free tool name and figure | notes |
|---|---|---|---|---|
| office utility (BRAND) | no exact match; 15 of 15 suggestions extend query | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | BRAND row, not demand |
| how to convert pdf to word without losing formatting | no exact match; 6 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: 1,300 volume; Competition 50 (Medium) | Competition is Keywordtool.io's own label |
| pdf to docx without losing format | no exact match; 1 of 7 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| convert pdf to word keep formatting | no exact match; 1 of 10 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| convert pdf to word without losing formatting | no exact match; 7 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| pdf to word without losing formatting | no exact match; 1 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| docx viewer | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| payslip generator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| salary slip generator | no exact match; 12 of 12 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| generate pay slip | no exact match; 6 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| free payslip generator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| pdf to word and keep formatting | no exact match; 0 of 12 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |

## OnDevice Tools (24 queries in CSV; 21 in scope, 3 planned/gap rows skipped)

| query | autocomplete (yes/no, position) | PAA questions | free tool name and figure | notes |
|---|---|---|---|---|
| text compare | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: 201,000 volume; Competition 1 (Low) | Seed row unlocked; other rows locked |
| compare text | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| text compare online | no exact match; 12 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| online text compare | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| compare text online | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| text comparison online | no exact match; 2 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| compare two texts | no exact match; 13 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| json validator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: 110,000 volume; Competition 1 (Low) | |
| json validate online | no exact match; 0 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| validate json | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| json checker | no exact match; 12 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| css grid generator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| grid generator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| cron expression generator | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: 5,400 volume; Competition 2 (Low) | |
| unix timestamp | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| unix time | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| crop image online | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| regex tester | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: 40,500 volume; Competition 0 (Low) | |
| string compare online | no exact match; 3 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | |
| ondevice (BRAND) | no exact match; 3 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | BRAND row, not demand |
| on device (BRAND) | no exact match; 15 of 15 extend | not verified: Google SERP blocked | Keywordtool.io: not verified (figure locked) | BRAND row, not demand |

## Gaps

- **Autocomplete:** No query returned an exact match in the suggestion list. The signal is the count of extending suggestions only.
- **PAA:** Not verified for any query. Google served a rate-limit/verification page.
- **Ubersuggest:** Signup wall on the first query. Not run further.
- **Answer the Public:** Cloudflare bot-check page. Not run.
- **Keywordtool.io:** Only the unlocked seed rows show figures. Locked rows are marked "not verified".
- **Difficulty:** No free tool showed a verified SEO difficulty score for any query.
