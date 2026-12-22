# Equity Essentials

Stock market calculators and guides for Indian investors that explain the answer in plain words.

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
| `assets/tools.js` | Each calculator's inputs, results and explanations |
| `assets/content.js` | Dictionary, guides, scam checklist and books |
| `assets/app.js` | Pages, forms, charts and search |
| `assets/actions-*.json` | Refreshed twice a day from BSE by `tools/update_actions.py`, run by `.github/workflows/update-actions.yml`. |
| `assets/market-*.json` | Results calendar, insider trades and watch lists. Refreshed by `tools/update_market.py` in the same run |

When tax or exchange rates change, update `RATES` in `assets/calc.js`. The calculators and their wording both use it. Trading holidays are at the top of `assets/content.js`.

## Test

```bash
node --test tests/calc.test.js
python3 -m unittest discover tests
```
