# China in Numbers — National Statistics 2024

Competition: **Make the best national statistics site**
($50, 10 paid places) — https://make.fun/bounty/best-national-statistics-site-20261126-0539

- **Deadline:** 2026-11-29 13:39 CST (05:39 UTC)
- **Entrants at build time:** 8,956 — top 10 share $50, so the odds of any
  payout are low; this is a complete, honest entry, not a favourite.
- **Country / year:** China, 2024. Figures are rounded published totals
  from the NBS Statistical Communiqué for 2024 (Feb 2025) and CNNIC 2024.

## Requirements

- Node.js 22.18+ (stdlib only, no dependencies)
- A desktop browser (Chrome) to view the site; it also works on a phone.
- No network: the site is static files under `app/` and makes no requests.

## Run / verify

```sh
node main.ts        # copies app/, screenshots/, dossier.json into /output
# then open /output/app/index.html in a browser, or serve it:
python3 -m http.server --directory /output/app
```

Verified 2026-11-29 ~10:40 CST with headless Chromium (Playwright):
4 real screenshots in `screenshots/` (overview desktop, economy desktop,
regions with a "Henan" search, population on a 390px phone); **0 console
errors** (after fixing a clipped KPI value and chart y-axis labels).
Totals verified in code and by hand: population groups
719.09 + 689.19 = 1,408.28m; 943.50 + 464.78 = 1,408.28m;
248.24 + 857.98 + 302.06 = 1,408.28m; GDP sectors
9,141.4 + 49,208.7 + 76,558.3 = 134,908.4bn yuan;
exports 25,454.5 + imports 18,392.3 = 43,846.8bn yuan.

## What the site has

Six views, all reachable from the nav: Overview, Population, Economy,
Regions, Society & Tech, About the data. Canvas charts (GDP trend,
population trend, age structure, GDP by sector, provincial GDP, income
comparison) and working controls: year-range selector, ¥/US$ toggle,
province search, sortable region table, income-chart button.
Every control does what it says; nothing is a placeholder.

## What remains before this can be submitted (NOT done)

- A public GitHub repo owned by the user, created after the competition
  opened, under an OSI-approved licence (MIT file included here), with
  `main.ts` at its root — plus `vendor/makefun-frontend.ts` copied from
  the competition kit unchanged (the kit was not available to this agent).
- The AI coding-agent transcripts of the sessions that built it.
- Submission on make.fun, signed with a Solana wallet — **no wallet was
  created, no account was logged into, nothing was submitted.**
