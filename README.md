[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/c6mnxczqw8-beep/makefun-dealfinder-20261128/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/c6mnxczqw8-beep/makefun-dealfinder-20261128/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Honest Deals — Black Friday Deal Finder

A static deal finder for Black Friday and Cyber Monday 2026. Seventeen real deals, each found
and checked by the maker on 27–28 November 2026 — at the store's own product page (Best Buy,
Target) or in a named deals roundup that names the store (The Shortcut, Benzinga) — and each
carrying its sale price, usual price, discount, store link, check date, source, and an honest
verdict (new low, strong price, or routine sale) with the evidence on the card.

Search, plus filters by category, store, discount and verdict, and four sorts (biggest discount,
best verdict, biggest saving, lowest price). No build step and no network loads: the deals are
data in `app/data.js`, and the site runs from its own files.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged).

## Layout

- `app/data.js` — the deals board (product, store, prices, link, check date, source, verdict)
- `app/filters.js` — filtering and sorting logic
- `app/render.js` — deal cards and board summary as HTML
- `app/main.js` — page wiring and filter state
- `app/style.css` — the midnight-sale theme and phone layout
- `screenshots/` — real renders of the site (see `shots.json`)

MIT licensed.
