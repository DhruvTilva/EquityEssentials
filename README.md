# Friendly Penny

Stock market calculators and guides for investors in India, the US, the UK, Canada and Australia that explain the answer in plain words.

Live site: https://dhruvtilva.github.io/EquityEssentials/

The site was called Equity Essentials until December 2026. The repository and the web address keep the old name for now.

## Run it

There is nothing to install.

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
| `assets/in-tools.js`, `assets/in-calc.js` | India's savings, tax, salary, loan and MTF calculators, and their maths and rates. TDS limits, the old tax regime, gratuity and leave limits are only here, so check them after each Budget |
| `assets/world-calc.js` | Rates (`WORLD`) and maths for the US, UK, Canada and Australia |
| `assets/more-calc.js`, `assets/more.js` | Pay, home, family, debt and budget tools for the US, UK, Canada and Australia, with their rates and maths. Limits for first homes, Canadian land taxes and the Australian Northern Territory are only here, so check them once a year |
| `privacy/`, `terms/`, `contact/` | Plain pages, the same for every country. Before ads start, turn on Google's own consent message in AdSense (Privacy & messaging) and check that the privacy policy still matches |
| `big-boss/` | The owner's page: a dashboard with what needs doing today, checks one at a time, a Help tab that explains everything, every page with the numbers behind it, a check of the whole site, the values to change in tools and Learn, what is coming up, the history, and buttons to run the GitHub Actions. It needs the owner's GitHub key, which the browser keeps locked with a password |
| `big-boss/found.json` | New values that `tools/watch.js` found on official pages. The owner puts them live with one button |
| `content/checks.json` | The numbers used in the Learn pages (`{{gst-goods}}` in the text), and which rules to check, when and where. `from` means that a calculator holds the number |
| `big-boss/values.js` | **The one list of every value that can change**, with its country, section, official page and check months. The admin page, the reminders, the save action and the watcher use it. A test fails if a calculator holds a number that is not listed, so add new ones here |
| `docs/official-numbers.md` | **How official numbers work:** how to change one, add one, add a year or a country, use one in a guide, and undo a mistake |
| `tools/impact.js`, `tools/typed.js` | The first shows what a new number would change before you save it. The second finds official numbers that somebody typed into a sentence |
| `big-boss/events.js` | Yearly events, such as a Budget or a new tax year, and the values each may change |
| `big-boss/used.json` | Which calculators and Learn pages use each value. `tools/used.js` finds this by itself |
| `big-boss/found.json`, `planned.json`, `checked.json`, `history.json` | New values found, changes waiting for their start date, when each group was checked, and what changed |
| `tools/stamp.py` | Run after any change in `assets/`. It gives the files a new version, so browsers never mix old and new ones, and runs `tools/pages.js` |
| `tools/pages.js` | Writes a real page for every tool and guide of every country, such as `in/epf/` and `us/401k/`, plus `index.html` and `sitemap.xml`. Do not edit those pages by hand |
| `content/in/*.js`, `content/us/*.js`, `content/uk/*.js`, `content/ca/*.js`, `content/au/*.js` | The topics under `learn/india/`, `learn/us/`, `learn/uk/`, `learn/ca/` and `learn/au/`, one file for each group. Add a topic here, then run `tools/stamp.py`. Examples use the site's own calculators, so they change with them |
| `content/titles/*.txt` | The title that search engines show for each topic: `id \| title`, in the words people type, under about 60 characters. A new topic needs a line here. Titles of tools and guides are in `assets/answers.js` |
| `content/dates.json` | The day each page's own words last changed. `tools/pages.js` writes it and uses it in the page and in `sitemap.xml`. Do not edit |
| `content/faq/*.js` | Common questions under the main calculators. `all.js` is for every country, the others for one. Use the calculator's own numbers (`run`, `P`), so an answer changes with the rate |
| `tools/extras.js` | The line with the author and date, the questions, and the worked example and holiday list that search engines and AI assistants read, because most of them do not run scripts |
| `content/site.json`, `tools/address.js` | The site's address, and the script that moves everything to a new one: `node tools/address.js https://www.example.com/`. Run it only when the new address already opens this site |

**Moving to a domain of its own:** 1. open the new address with a copy of this site; 2. run `tools/address.js`, then the tests (they check every link both in a folder and at the root); 3. each old address `/EquityEssentials/x/` becomes `/x/`, so forward the whole folder, keeping what follows `#`; 4. before forwarding, leave a notice on the old address for a few weeks: saved portfolios belong to the old address and must be moved with the backup file on the Privacy page; 5. check the hosting line, `robots.txt` and `ads.txt` at the new root.

**Ads:** they are off. `node tools/ads.js pub-… unit unit unit` turns them on (only on the site's own domain), changes the privacy policy and writes `ads.txt`; `node tools/ads.js off` turns them off. In AdSense, keep Auto ads off and turn on the message for European regulations, or UK visitors are not asked for their choice.
| `assets/ask.js`, `assets/form.js` | Reads a question with numbers and fills in the right calculator, or asks back. `form.js` holds the rules for typed numbers, used by the page, the search and the tests. Try new questions in `tests/questions.js` |
| `assets/backup.js` | The backup file on the Privacy page |
| `tests/browser.js` | The same questions in a real browser. Needs Playwright and a local server; how to run it is at the top of the file |
| `robots.txt`, `llms.txt` | Search engines and AI assistants may read everything. Both count only at the main address of a domain. `llms.txt` is written by `tools/pages.js` |
| `tools/learn.js`, `assets/learn.js` | Builds the Learn section (`learn/`), and its search. `assets/learn-in.js`, `learn-us.js`, `learn-uk.js` and `learn-ca.js` are written by it for the home search and the tool pages |
| `assets/flags/` | Country flags from flag-icons (MIT License, Copyright (c) 2013 Panayiotis Lipiridis) |
| `assets/rates-set.js` | Values the owner saved on the admin page. They win over `calc.js`, `world-calc.js` and the Indian holiday list |
| `assets/world-live.js` | UK rates (tax, National Insurance, student loans, savings) and holidays, US account limits and currency rates. Written by `tools/update_world.py`; its values win over `world-calc.js` |
| `assets/world.js` | Wording, starting numbers and extra tools for every country except India |
| `assets/us.js`, `uk.js`, `ca.js`, `au.js` | Each country's own calculators, holidays, rates page and safety contacts |
| `in/index.html`, `us/index.html`, `uk/index.html`, `ca/index.html`, `au/index.html` | One pattern per country. Edit the menu and footer here. `data-country` picks the country |
| `assets/content.js` | Dictionary, guides, scam checklist and books |
| `assets/view.js` | The HTML of the home, tool and guide pages, shared by the browser and `tools/pages.js` |
| `assets/figtree*.woff2` | The site's lettering, Figtree (SIL Open Font License 1.1). Kept here so pages load nothing from other companies |
| `assets/answers.js` | The “Quick answers” tables, worked out by each calculator itself, and the titles and descriptions that search engines show |
| `assets/us-states.js` | The 51 state paycheck pages under `us/take-home/`: official tax office links, tax bands and the comparison with nearby states. The numbers come from `more-calc.js` |
| `assets/sources.js` | The official page linked under each tool, by country. Add one when a new tool uses an official rate |
| `assets/app.js` | Forms, charts, search and moving between pages |
| `assets/actions-*.json` | Refreshed twice a day from BSE by `tools/update_actions.py`, run by `.github/workflows/update-actions.yml`. |
| `assets/market-*.json` | Results calendar, insider trades and watch lists. Refreshed by `tools/update_market.py` in the same run |

When tax or exchange rates change, update `RATES` in `assets/calc.js`. The calculators and their wording both use it. Trading holidays are at the top of `assets/content.js`. For the other countries, GitHub Actions runs `tools/update_world.py` on working days, and holidays are worked out in `assets/world-calc.js`. The rest cannot be read automatically:

- **Rate reminder** (GitHub Action) opens an issue on fixed dates with the rates to check and their official pages.
- **Save values** (`save-values.yml`) runs when the owner presses save on the admin page. `tools/save_values.js` checks every value, and nothing is saved if one is wrong.
- **Planned changes** (`planned-values.yml`) puts a value live on the start date that was picked, soon after midnight in that country.
- **Watching official pages** (`tools/watch.js`, inside `update-world.yml`): to have another value found automatically, set `how: 'watch'` in `big-boss/values.js` and add a reader for its page.
- If a scheduled update fails, an issue is opened too, and the site keeps its last good values.

## Test

```bash
node --test tests/*.test.js
python3 -m unittest discover tests
```

## Licence

All rights reserved, see `LICENSE`. It may not be copied or reused without written permission. The flags and the lettering keep their own open licences.
