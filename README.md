# Equity Essentials

Stock market calculators and guides for investors in India, the US, the UK, Canada and Australia that explain the answer in plain words.

Live site: https://dhruvtilva.github.io/EquityEssentials/

## Run it

There is nothing to build or install.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where things are

| File | What it holds |
|---|---|
| `assets/calc.js` | The maths, plus all tax and charge rates in `RATES` |
| `assets/tools.js` | Calculators every country shares, and the list of countries |
| `assets/in.js` | Calculators and home page order for India |
| `assets/world-calc.js` | Rates (`WORLD`) and maths for the US, UK, Canada and Australia |
| `assets/world-live.js` | UK rates and holidays, US account limits and currency rates. Written by `tools/update_world.py`; its values win over `world-calc.js` |
| `assets/world.js` | Wording, starting numbers and extra tools for every country except India |
| `assets/us.js`, `uk.js`, `ca.js`, `au.js` | Each country's own calculators, holidays, rates page and safety contacts |
| `index.html`, `us/`, `uk/`, `ca/`, `au/` | One page per country. `data-country` picks the country |
| `assets/content.js` | Dictionary, guides, scam checklist and books |
| `assets/app.js` | Pages, forms, charts and search |
| `assets/actions-*.json` | Refreshed twice a day from BSE by `tools/update_actions.py`, run by `.github/workflows/update-actions.yml`. |
| `assets/market-*.json` | Results calendar, insider trades and watch lists. Refreshed by `tools/update_market.py` in the same run |

When tax or exchange rates change, update `RATES` in `assets/calc.js`. The calculators and their wording both use it. Trading holidays are at the top of `assets/content.js`. For the other countries, GitHub Actions runs `tools/update_world.py` on working days, and holidays are worked out in `assets/world-calc.js`. US tax brackets and all rates for Canada and Australia are in `WORLD` in the same file and are updated by hand.

## Test

```bash
node --test tests/*.test.js
python3 -m unittest discover tests
```
