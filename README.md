[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/itzalisha99/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/itzalisha99/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHunt — Real Black Friday Deals, Checked 27 Nov 2026

A deal finder for Black Friday 2026 with **36 real deals across 6 stores and 8 categories**, each price checked by hand on 27 Nov 2026 from the store's own product page (or a deals source that names the store). Search, filter by category / store / minimum discount, and sort by biggest discount, biggest saving, price, or name. Every card shows the product, the store, a link to the product at that store, the sale price, the usual price, the saving, the check time, the source, and an honest verdict — NEW LOW, BIG DEAL, STRONG DEAL, GOOD DEAL, or ROUTINE SALE.

## How the prices were checked

On 27 Nov 2026 each product was opened at its store and the sale price and the usual price the store showed were written down. Amazon prices come from the MacRumors and 9to5Mac Black Friday roundups (updated 26 Nov 2026), which link straight to the Amazon product page. Best Buy, Dyson, Roborock and Walmart prices were read from those stores' own product pages; the Google Nest Wifi Pro price was read on the Google Store and cross-checked on 25 Nov 2026. A discount is only listed when the store or its cited source showed both prices. Prices can change after the check — the store link on each card is the place to confirm before buying.

## Run it

Open `app/index.html` in a browser, or serve the folder:

```
node serve.ts
```

then open http://localhost:8080. No build step, no network requests at runtime — every file the page needs is under `app/`.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun dossier builder. It validates the hand-in first: `app/index.html` must exist, there must be 3–4 screenshots of at most 256 KiB each, and the dossier must fit 1.5 MiB.

## Files

- `app/index.html` — page shell: header stats, search + filters, verdict legend, deal grid, how-prices-were-checked footer
- `app/style.css` — all styling (dark shelf, amber price tags; responsive down to phone width)
- `app/data.js` — the 36 deals: product, store, category, sale price, usual price, store link, check time, source, evidence note
- `app/render.js` — deal cards, discount math, verdicts, header stats
- `app/filters.js` — search, category / store / minimum-discount filters, sorting
- `app/main.js` — wires the controls and draws the first view
- `main.ts` — hand-in program (copies app/ + screenshots/, writes dossier.json)
- `vendor/makefun-frontend.ts` — make.fun dossier library, kit copy unchanged
- `screenshots/` — 3 real renders of the site in a browser (desktop cover, filtered desktop view, phone view)
