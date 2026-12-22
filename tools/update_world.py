"""Refresh assets/world-live.js for the countries other than India.

    python3 tools/update_world.py

  UK   tax rates, allowances and bank holidays, from GOV.UK's public API
  UK   tax on buying a home, redundancy pay and VAT, from GOV.UK
  US   401(k) and IRA limits and the Social Security wage limit, from the IRS
  Rates between currencies, from the European Central Bank

Each part stands alone: if a page cannot be read, its last good values stay and the
others are still refreshed. A value is saved only when the page's wording is the
expected one and the number is close to the last one. Anything else stops with an
error, so a wrong tax rate never reaches the site.
"""
import html
import json
import re
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date

OUT = "assets/world-live.js"
HEAD = "/* Written by tools/update_world.py from official pages. Values here win over the ones in world-calc.js. Do not edit by hand. */\nwindow.WORLD_LIVE = "
GOV = "https://www.gov.uk/api/content/"
IRS = "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-"
TOPIC = "https://www.irs.gov/taxtopics/tc751"
ECB = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml"
CURRENCIES = "AUD BRL CAD CHF CNY CZK DKK EUR GBP HKD HUF IDR ILS INR JPY KRW MXN MYR NOK NZD PHP PLN RON SEK SGD THB TRY USD ZAR".split()


def get(url, tries=3):
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "EquityEssentials-rate-check/1.0"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode("utf-8", "replace")
        except OSError:
            if n == tries - 1:
                raise
            time.sleep(3 * (n + 1))


def text(markup):
    markup = re.sub(r"(?s)<(script|style).*?</\1>", "", markup)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", markup))).replace("’", "'")


def gov(page):
    """The words of a GOV.UK page, all its parts together."""
    d = json.loads(get(GOV + page))["details"]
    return text(" ".join(p["body"] for p in d["parts"]) if d.get("parts") else d["body"])


def find(pattern, words):
    """Every number the pattern finds must be the same one. Returns it."""
    hits = {m.replace(",", "") for m in re.findall(pattern, words)}
    if len(hits) != 1:
        raise ValueError(f"expected one value for {pattern!r}, found {sorted(hits) or 'none'}")
    n = float(hits.pop())
    return int(n) if n == int(n) else n


def close(name, new, old, low, high):
    """Stops when a number is outside the range that such a value can have, or jumps too far."""
    if not low <= new <= high or (old and not 0.4 <= new / old <= 2.5):
        raise ValueError(f"{name} looks wrong: {new} (was {old})")
    return new


def uk_rates(old):
    inc, cgt, div, isa, lisa, buy = (gov(p) for p in ("income-tax-rates", "capital-gains-tax", "tax-on-dividends", "individual-savings-accounts", "lifetime-isa", "tax-buy-shares"))
    pound, rate = r"£([\d,]+)", r"([\d.]+)%"
    allowance = find(r"standard Personal Allowance is " + pound, inc)
    top = find(rf"Basic rate £[\d,]+ to {pound}", inc)
    for band, want in (("Basic rate £[\\d,]+ to £[\\d,]+", 20), ("Higher rate £[\\d,]+ to £[\\d,]+", 40), ("Additional rate over £[\\d,]+", 45)):
        if find(band + " " + rate, inc) != want:
            raise ValueError("UK income tax rates changed. The pension tool and the rates page need editing too")
    new = {
        "allowance": allowance, "basic": top - allowance, "additional": find(rf"Higher rate £[\d,]+ to {pound}", inc),
        "taper": find(rf"If you earn more than {pound}", inc),
        "dividend": [find(rf"{b} rate {rate}", div) for b in ("Basic", "Higher", "Additional")], "dividendFree": find(rf"dividend allowance of {pound}", div),
        "cgt": [find(rf"you'll pay {rate} on your gains made from", cgt), find(rf"taxpayer , you'll pay {rate} on your gains from", cgt)],
        "cgtFree": find(rf"The Capital Gains tax-free allowance is: {pound}", cgt),
        "isa": find(rf"the maximum you can save in ISAs is {pound}", isa),
        "lisa": {"max": find(rf"You can put in up to {pound} each year", lisa), "bonus": find(rf"The government will add a {rate} bonus", lisa), "exit": find(rf"You'll pay a withdrawal charge of {rate} if you withdraw", lisa)},
        "stamp": find(rf"SDRT is charged at {rate}", buy),
    }
    limits = {"allowance": (8000, 30000), "basic": (20000, 90000), "additional": (80000, 300000), "taper": (60000, 250000), "dividendFree": (0, 10000), "cgtFree": (0, 20000), "isa": (5000, 60000), "stamp": (0, 2)}
    for k, (low, high) in limits.items():
        close("UK " + k, new[k], old.get(k), low, high)
    for k in ("dividend", "cgt"):
        for i, n in enumerate(new[k]):
            close(f"UK {k}", n, old.get(k, [0] * 3)[i], 3, 60)
        if new[k] != sorted(new[k]):
            raise ValueError(f"UK {k} rates are out of order")
    for k, (low, high) in {"max": (1000, 20000), "bonus": (5, 50), "exit": (5, 50)}.items():
        close("UK Lifetime ISA " + k, new["lisa"][k], old.get("lisa", {}).get(k), low, high)
    years = set(re.findall(r"In the (20\d\d to 20\d\d) tax year, the maximum you can save", isa))
    if len(years) != 1:
        raise ValueError("no single tax year on the ISA page")
    new["year"] = years.pop()
    return new


def uk_work(old):
    """Pay, student loans and savings. The page for employers has a new address every tax year."""
    today = date.today()
    y = today.year - (today < date(today.year, 4, 6))
    emp, loan, sav = gov(f"guidance/rates-and-thresholds-for-employers-{y}-to-{y + 1}"), gov("repaying-your-student-loan"), gov("apply-tax-free-interest-on-savings")
    pound, rate = r"£([\d,]+)", r"([\d.]+)%"
    ni = re.search(rf"A 0% {rate} {rate} B 0%", emp)
    names = ["Starter", "Basic", "Intermediate", "Higher", "Advanced", "Top"]
    part = re.search(r"Starter tax rate.*?Top tax rate [\d.]+%", emp)
    if not ni or not part:
        raise ValueError("the page for employers has a new layout")
    rates = [find(rf"{n} tax rate {rate}", part[0]) for n in names]
    tops = [find(rf"Starter tax rate [\d.]+% Up to {pound}", part[0])] + [find(rf"{n} tax rate [\d.]+% From £[\d,]+ to {pound}", part[0]) for n in names[1:5]]
    if rates != sorted(rates) or tops != sorted(tops) or len(re.findall(r"tax rate [\d.]+%", part[0])) != 6:
        raise ValueError("Scottish tax bands look wrong")
    plans = {p: find(rf"threshold for student loan plan {p} {pound} per year", emp) for p in "1245"}
    plans["pg"] = find(rf"threshold for postgraduate loan {pound} per year", emp)
    interest = {p: find(rf"{rate} if you're on Plan {p}\b", loan) for p in "145"}
    interest["pg"] = find(rf"{rate} if you're on a Postgraduate Loan plan", loan)
    interest["2"] = find(rf"Annual income Interest rate £[\d,]+ or less {rate}", loan)
    new = {
        "ni": [find(rf"Primary threshold £[\d,]+ per week £[\d,]+ per month {pound} per year", emp), find(rf"Upper earnings limit £[\d,]+ per week £[\d,]+ per month {pound} per year", emp), float(ni[1]), float(ni[2])],
        "scot": [[t, r] for t, r in zip(tops + [None], rates)], "loans": plans, "interest": interest,
        "plan2": {"top": find(rf"£[\d,]+ or more {rate}", loan), "from": find(rf"{pound} or more [\d.]+%", loan)},
        "psa": [find(rf"{b} rate {pound}", re.search(r"Income Tax band Personal Savings Allowance.*?Additional rate £[\d,]+", sav)[0]) for b in ("Basic", "Higher", "Additional")],
        "starter": find(rf"you can earn up to {pound} of interest and not have to pay tax", sav),
    }
    for n, (low, high) in zip(new["ni"], ((8000, 30000), (30000, 100000), (1, 20), (0, 10))):
        close("National Insurance", n, 0, low, high)
    for p, n in plans.items():
        close("student loan limit " + p, n, old.get("loans", {}).get(p), 15000, 70000)
    for n in [*interest.values(), new["plan2"]["top"]]:
        close("student loan interest", n, 0, 0, 15)
    for n in rates:
        close("Scottish tax rate", n, 0, 10, 60)
    close("savings starting rate", new["starter"], old.get("starter"), 1000, 15000)
    return new


def uk_holidays(old):
    events = json.loads(get("https://www.gov.uk/bank-holidays.json"))["england-and-wales"]["events"]
    days = sorted([e["date"], e["title"]] for e in events if e["date"][:4] >= str(date.today().year))
    if len([d for d in days if d[0].startswith(str(date.today().year))]) < 6 or not all(re.fullmatch(r"\d{4}-\d\d-\d\d", d[0]) for d in days):
        raise ValueError("the bank holiday list looks incomplete")
    return days


def us_limits(old):
    k, ira = text(get(IRS + "401k-and-profit-sharing-plan-contribution-limits")), text(get(IRS + "ira-contribution-limits"))
    usd = r"\$([\d,]+)"
    m = re.search(rf"traditional and safe harbor plans\) is: {usd} in (20\d\d)", k)
    if not m:
        raise ValueError("no 401(k) limit on the IRS page")
    y = m[2]
    new = {
        "k401": find(rf"traditional and safe harbor plans\) is: {usd} in {y}", k), "k401at50": find(rf"{usd} in {y} to traditional and safe harbor", k),
        "k401at60": find(rf"safe harbor 401\(k\) plans\. Under a change made.{{0,200}}?For {y}, this higher catch-up contribution limit is {usd}", k),
        "total": find(rf"compensation, or {usd} in {y}", k),
    }
    if re.search(rf"For {y}, the total contributions", ira):
        a, b = re.search(rf"For {y}, the total contributions.{{0,120}}?can't be more than: {usd} \({usd} if you're age 50", ira).groups()
        new["ira"], new["iraAt50"] = int(a.replace(",", "")), int(b.replace(",", "")) - int(a.replace(",", ""))
    for n, (low, high) in {"k401": (15000, 60000), "k401at50": (5000, 25000), "k401at60": (7000, 35000), "total": (50000, 180000), "ira": (5000, 20000), "iraAt50": (500, 5000)}.items():
        if n in new:
            close("US " + n, new[n], old.get(y, {}).get(n), low, high)
    return {**old, y: new}


def uk_home(old):
    """Stamp Duty bands for England and Northern Ireland, the redundancy pay limit and the VAT rates."""
    sdlt, leave, vat = gov("stamp-duty-land-tax"), gov("redundancy-your-rights"), gov("vat-rates")
    pound, rate = r"£([\d,]+)", r"([\d.]+)%"
    table = re.search(rf"Property or lease premium or transfer value SDLT rate Up to {pound} Zero (.*?) The remaining amount \(the portion above £([\d.,]+)( million)?\) {rate}", sdlt)
    if not table:
        raise ValueError("the Stamp Duty page has a new layout")

    def money(n, million):
        n = float(n.replace(",", ""))
        return int(n * 1000000) if million else int(n)

    bands = [[money(table[1], ""), 0]]
    parts = re.findall(rf"\(the portion from {pound} to £([\d.,]+)( million)?\) {rate}", table[2])
    if len(parts) != table[2].count("The next"):
        raise ValueError("a Stamp Duty band could not be read")
    for start, top, million, r in parts:
        if money(start, "") != bands[-1][0] + 1:
            raise ValueError("the Stamp Duty bands do not follow each other")
        bands.append([money(top, million), float(r)])
    if money(table[3], table[4]) != bands[-1][0]:
        raise ValueError("the last Stamp Duty band does not fit")
    bands.append([None, float(table[5])])
    rates = [r for _, r in bands]
    if not 3 <= len(bands) <= 8 or rates != sorted(rates) or not 0 < rates[-1] <= 20:
        raise ValueError("the Stamp Duty rates look wrong")
    for n, was in zip(bands[:-1], old.get("home", {}).get("england", [])):
        close("Stamp Duty band", n[0], was[0], 40000, 5000000)
    zero = find(rf"no SDLT up to {pound}", sdlt)
    first = re.search(rf"{rate} SDLT on the portion from £[\d,]+ to {pound}", sdlt)
    top = find(rf"If the price is over {pound}, you cannot claim", sdlt)
    if not first or money(first[2], "") != top or not 100000 <= zero < top <= 2000000:
        raise ValueError("the first-time buyer rates look wrong")
    main, low = find(rf"Standard rate {rate} Most goods", vat), find(rf"Reduced rate {rate} Some goods", vat)
    caps = {(int(y), int(w.replace(",", "")), int(m.replace(",", ""))) for y, w, m in re.findall(rf"on or after 6 April (20\d\d), your weekly pay is capped at {pound} and the maximum statutory redundancy pay you can get is {pound}", leave)}
    if len(caps) != 1:
        raise ValueError("no single redundancy limit on the page")
    _, week, most = caps.pop()
    if most != week * 30:
        raise ValueError("the redundancy limits do not fit together")
    return {
        "home": {"england": bands, "first": [[zero, 0], [top, float(first[1])]], "more": close("extra home rate", find(rf"You usually pay {rate} on top of these rates", sdlt), old.get("home", {}).get("more"), 1, 15)},
        "leave": {"week": close("redundancy weekly limit", week, old.get("leave", {}).get("week"), 500, 2000), "years": find(r"Length of service is capped at (\d+) years", leave)},
        "vat": {"main": close("VAT", main, old.get("vat", {}).get("main"), 10, 30), "low": close("reduced VAT", low, old.get("vat", {}).get("low"), 1, 15)},
    }


def uk_family(old):
    """Child Benefit, the charge for high incomes, and Inheritance Tax."""
    ben, charge, estate = gov("child-benefit"), gov("child-benefit-tax-charge"), gov("inheritance-tax")
    pound, was, died = r"£([\d,]+)", old.get("child", {}), old.get("estate", {})
    weekly = re.search(r"Eldest or only child £([\d.]+) Additional children £([\d.]+) per child", ben)
    rule = re.search(rf"pay back 1% of your Child Benefit for every {pound} you earn over {pound}\. If you earn over {pound} you'll pay it all back", charge.replace("’", "'"))
    if not weekly or not rule:
        raise ValueError("the Child Benefit page has a new layout")
    step, start, stop = (int(x.replace(",", "")) for x in rule.groups())
    if stop - start != step * 100:
        raise ValueError("the Child Benefit charge limits do not fit together")
    first, more = float(weekly[1]), float(weekly[2])
    if more >= first:
        raise ValueError("the Child Benefit rates look wrong")
    free = find(rf"value of your estate is below the {pound} threshold", estate)
    raised = find(rf"or grandchildren your threshold can increase to {pound}", estate)
    return {
        "child": {"first": close("Child Benefit", first, was.get("first"), 20, 60), "next": close("Child Benefit", more, was.get("next"), 10, 50), "from": close("Child Benefit limit", start, was.get("from"), 40000, 200000), "to": stop},
        "estate": {"free": close("Inheritance Tax limit", free, died.get("free"), 200000, 1500000), "home": close("home allowance", raised - free, died.get("home"), 50000, 1000000), "rate": close("Inheritance Tax rate", find(r"standard Inheritance Tax rate is (\d+)%", estate), died.get("rate"), 10, 60), "taper": close("home allowance limit", int(find(r"your estate is worth less than £([\d.]+) million", estate) * 1000000), died.get("taper"), 1000000, 10000000)},
    }


def us_pay(old):
    """The highest pay that Social Security tax is taken from."""
    m = re.findall(r"For earnings in (20\d\d), this base limit is \$([\d,]+)", text(get(TOPIC)))
    if len(m) != 1:
        raise ValueError("no single wage limit on the IRS page")
    year, n = m[0][0], int(m[0][1].replace(",", ""))
    was = old.get("wageBase", {})
    return {"wageBase": {**was, year: close("Social Security wage limit", n, was.get(year), 150000, 400000)}}


def currencies(old):
    cube = {c.get("currency"): float(c.get("rate")) for c in ET.fromstring(get(ECB)).iter() if c.get("currency")}
    day = next(c.get("time") for c in ET.fromstring(get(ECB)).iter() if c.get("time"))
    cube["EUR"] = 1.0
    rates = {c: cube[c] for c in CURRENCIES if c in cube}
    if len(rates) < 25 or not re.fullmatch(r"\d{4}-\d\d-\d\d", day):
        raise ValueError("the exchange rate list looks incomplete")
    for c, r in rates.items():
        was = old.get("rates", {}).get(c)
        if r <= 0 or (was and not 0.7 <= r / was <= 1.4):
            raise ValueError(f"the exchange rate for {c} looks wrong: {r} (was {was})")
    return {"day": day, "rates": rates}


PARTS = {"uk": uk_rates, "ukWork": uk_work, "ukHolidays": uk_holidays, "us": us_limits, "ukHome": uk_home, "ukFamily": uk_family, "usPay": us_pay, "fx": currencies}


def read():
    with open(OUT, encoding="utf-8") as f:
        return json.loads(f.read().split("window.WORLD_LIVE = ", 1)[1].rstrip().rstrip(";"))


def main():
    data, failed = read(), []
    for name, part in PARTS.items():
        try:
            data[name] = part(data.get(name, {}))
            print("ok", name)
        except Exception as e:  # keep the last good values and report at the end
            failed.append(name)
            print("FAILED", name, "-", e)
    body = HEAD + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    with open(OUT, encoding="utf-8") as f:
        same = f.read() == body
    if not same:
        with open(OUT, "w", encoding="utf-8") as f:
            f.write(body)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
