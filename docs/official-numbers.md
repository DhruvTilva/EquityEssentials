# Official numbers

Every tax rate, limit and threshold on the site is kept in one place. Calculators, guides, questions, examples and search answers read it from there. Change it once, and every page follows.

| What | Where |
|---|---|
| Values of the calculators | `RATES` in `assets/calc.js` and `assets/in-calc.js` (India), `WORLD` in `assets/world-calc.js` and `assets/more-calc.js` (the others) |
| Values only guides use | `facts` in `content/checks.json` |
| The list of all of them: name, country, official page, when to check, how it is updated | `big-boss/values.js` |
| Values saved in the admin panel. They win over the ones above | `assets/rates-set.js` |
| Values a GitHub Action reads by itself | `assets/world-live.js` |
| Which pages use each value | `big-boss/used.json`, made by the build |

Examples are not official numbers. A sample salary of ₹12 lakh or a return of 12% stays in the text. The tax on that salary is always calculated.

## Change a value

**Normal way:** open the admin panel, find the value, type the new one and save. You can give a start date for a rule that is announced but not in force yet. GitHub checks it, saves it, rebuilds the pages and keeps the old value in History.

**See the effect first:**

```bash
node tools/impact.js uk.work.ni.2=9
```

It shows every answer and sentence that would change, and saves nothing. Read the sentences. If a word such as “half” or “most” is no longer true, change that sentence too.

**By hand:** change the value in the file from the table above, then run the checks below. If `assets/rates-set.js` also has it, change it there.

## Add a value

1. Put it in `RATES` or `WORLD`, or in `facts` if only guides use it.
2. Add it to a group in `big-boss/values.js`, with the official page and the months to check it. Percentages are written as `12`, not `0.12`.
3. A test fails if you forget step 2.

## Add a tax year

In the admin panel, choose “new year” for the group. It starts from last year’s numbers and needs every one. Old years stay, so old calculations stay right.

India’s income tax is kept for one year only. The calculator names that year.

## Add a country

1. Add its rates to `WORLD` and its groups to `big-boss/values.js`, including `COUNTRY`.
2. Copy the pattern of `assets/au.js`, `content/au/`, `content/faq/au.js` and the country list in `assets/tools.js`.
3. Run the tests. They name what is missing.

## Use a value in a calculator

Read it: `R.epf.share`, `WORLD.uk.work.ni[2]`. Never write the number in the formula, a label or a help text.

## Use a value in a guide

| Write | You get |
|---|---|
| `{{uk.work.ni.2}}` | any value of `big-boss/values.js`, by its path |
| `{{gst-goods}}` | a value of `facts` |
| `${x.inr(x.fact('gift-free') + 1000)}` | a sum with a value |
| `x.run('take-home', { salary: 40000 })` | the answer of a calculator |

These do not work in titles or search words. The build stops if a value does not exist.

## Run the checks

```bash
python3 tools/stamp.py && python3 tools/stamp.py
node --test tests/*.test.js
python3 -m unittest discover tests
```

`tools/typed.js` looks for official numbers typed into a sentence. If a test shows you one, use the value itself. If it is only an example, run `node tools/typed.js --keep`, which adds it to `content/typed.json`. It cannot find a rule that is in no list, so add new rules to the list first.

## Undo a mistake

- **Saved in the admin panel:** open History and put the old value back, or save the right one.
- **Changed in a file:** `git revert` the commit, then run the checks.
- **A daily update failed:** nothing is saved, and the last good numbers stay. Look at the failed run in the GitHub Actions tab of the admin panel.
