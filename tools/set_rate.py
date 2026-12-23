"""Save one rate that the owner entered in the "Change a rate" form on GitHub.

    RATE='India: PPF interest rate' VALUE=7.1 python3 tools/set_rate.py

It writes assets/rates-set.js. A value outside the possible range is refused.
"""
import json
import os
import re
import subprocess
import sys
import urllib.request
from datetime import date

OUT = "assets/rates-set.js"
HEAD = '/* Written by tools/set_rate.py when the owner uses the "Change a rate" form on GitHub. Do not edit by hand. */\nwindow.RATES_SET = '
IRS_PDF = r"https://www\.irs\.gov/pub/irs-drop/rp-\d\d-\d+\.pdf"
HOLIDAY_NOTE = "Short Muhurat trading session, time to be announced"

# Form choice: (country, [path of each number], lowest, highest)
SINGLE = {
    "India: PPF interest rate": ("in", ["ppf.rate"], 4, 13),
    "India: tax on shares held up to 12 months": ("in", ["stcg"], 5, 45),
    "India: tax on shares held over 12 months": ("in", ["ltcg"], 5, 45),
    "India: tax-free gain each year (rupees)": ("in", ["ltcgExempt"], 0, 2000000),
    "India: STT on delivery (percent)": ("in", ["seg.delivery.sttBuy", "seg.delivery.sttSell"], 0, 1),
    "India: STT on intraday sell (percent)": ("in", ["seg.intraday.sttSell"], 0, 1),
    "India: STT on futures sell (percent)": ("in", ["seg.futures.sttSell"], 0, 1),
    "India: STT on options sell (percent)": ("in", ["seg.options.sttSell"], 0, 2),
    "India: NSE charge on shares (percent)": ("in", ["seg.delivery.txn", "seg.intraday.txn"], 0.0001, 0.05),
    "India: NSE charge on futures (percent)": ("in", ["seg.futures.txn"], 0.0001, 0.05),
    "India: NSE charge on options (percent)": ("in", ["seg.options.txn"], 0.0001, 0.5),
    "India: GST (percent)": ("in", ["gst"], 5, 40),
    "India: EPF interest rate": ("in", ["epf.rate"], 5, 13),
    "India: EPF monthly pay limit (rupees)": ("in", ["epf.limit"], 15000, 100000),
    "UK: pension yearly limit": ("uk", ["pension"], 10000, 200000),
    "Canada: taxed part of a profit (percent)": ("ca", ["inclusion"], 25, 100),
    "Australia: super yearly limit before tax": ("au", ["cap"], 20000, 100000),
    "Australia: super yearly limit after tax": ("au", ["afterTaxCap"], 80000, 400000),
    "Australia: employer super (percent)": ("au", ["sg"], 9, 20),
    "Australia: lowest income tax rate (percent)": ("au", ["income.1.1"], 5, 25),
}
OTHER = ["India: small savings rates (SSY; SCSS; NSC; MIS; KVP)", "India: income tax, new regime (6 band limits; tax-free up to; standard deduction)", "UK: Premium Bonds (prize rate; odds)", "India: market holidays for a year", "US: new tax year (link to the IRS PDF)", "US: Roth IRA income limits for a year", "Canada: new tax year",
         "US: income tax in a state (state; filing status; bands)", "Canada: pension and job insurance for a year (CPP %; first limit; second limit; EI %; EI limit; tax-free amount; at high income)", "Canada: income tax in a province (province; tax-free amount; bands)",
         "UK: tax on a home in Scotland or Wales (place; bands)", "Australia: stamp duty in a state (state; bands)", "Australia: study loan limits (first; second; third)",
         "Australia: redundancy tax-free limit (base; for each year)", "Canada: child benefit (under 6; 6 to 17; first limit; second limit)"]
STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split()
PROVINCES = "ab bc mb nb nl ns nt nu on pe qc sk yt".split()
HOME = {"scotland": "scotland", "wales": "wales", "wales extra home": "walesMore"}
DUTY = {"nsw": "nsw", "vic": "vic", "vic home": "vicHome", "qld": "qld", "qld home": "qldHome", "wa": "wa", "sa": "sa", "tas": "tas", "act": "act", "act home": "actHome"}


def put(tree, path, value):
    *way, last = path.split(".")
    for k in way:
        tree = tree.setdefault(k, {})
    tree[last] = value


def number(s):
    s = re.sub(r"[₹$£%,\s]", "", s)
    if not re.fullmatch(r"\d+(\.\d+)?", s):
        raise ValueError(f"'{s}' is not a number")
    n = float(s)
    return int(n) if n == int(n) else n


def numbers(value, count, low, high):
    n = [number(x) for x in value.split(";") if x.strip()]
    if len(n) != count:
        raise ValueError(f"expected {count} numbers with ; between them, got {len(n)}")
    if not all(low <= x <= high for x in n):
        raise ValueError(f"every number must be between {low} and {high}")
    return n


def bands(items, top):
    """'18000 1.25', '38000 1.5', 'rest 5.5' becomes [[18000, 1.25], [38000, 1.5], [None, 5.5]]."""
    out = []
    for item in items:
        m = re.fullmatch(r"\s*(rest|[\d,.$£]+)[\s:]+([\d.]+)%?\s*", item, re.I)
        if not m:
            raise ValueError(f"'{item.strip()}' should look like 18000 1.25, and the last one like rest 5.5")
        out.append([None if m[1].lower() == "rest" else number(m[1]), number(m[2])])
    limits = [t for t, _ in out[:-1]]
    if not out or out[-1][0] is not None or None in limits or limits != sorted(set(limits)) or len(out) > 15 or any(r > top for _, r in out):
        raise ValueError(f"list the bands from low to high and end with rest. No rate can be over {top}")
    return out


def choice(name, known):
    if name not in known:
        raise ValueError(f"'{name}' is not one of: {', '.join(known)}")
    return name


def tax_year(year, today):
    if not re.fullmatch(r"20\d\d", year) or not today.year - 1 <= int(year) <= today.year + 1:
        raise ValueError("type the year, for example " + str(today.year))
    return year


def irs(words):
    """Income tax bands, long-term gains limits and standard deduction from an IRS inflation document."""
    t = re.sub(r"\s+", " ", words)
    m = re.search(r"Tax Rate Tables\. For taxable years beginning in (20\d\d), the tax rate tables", t)
    if not m:
        raise ValueError("this PDF does not hold the yearly tax tables")
    year, usd = m[1], r"\$([\d,]+)"
    new = {"income": {}, "gains": {}, "deduction": {}}
    for key, table, nxt in (("joint", 1, 2), ("head", 2, 3), ("single", 3, 4)):
        part = re.search(rf"TABLE {table} - Section.*?TABLE {nxt} - Section", t)[0]
        tops = [number(x) for x in re.findall(rf"\bOver {usd}", part)]
        rates = [int(x) for x in re.findall(r"(\d+)% of", part)]
        if len(tops) != 6 or tops != sorted(tops) or rates != [10, 12, 22, 24, 32, 35, 37] or not 8000 < tops[0] < 60000:
            raise ValueError(f"the {key} table looks different from other years")
        new["income"][key] = tops + [None]
    gains = re.search(rf"beginning in {year}, the maximum zero rate amounts.*?Estates and Trusts", t)[0]
    ded = re.search(rf"beginning in {year}, the standard deduction amounts.*?Married Individuals Filing Separate", t)[0]
    for key, name in (("joint", "Married Individuals Filing Joint Returns and"), ("head", "Heads of Household"), ("single", "All Other Individuals")):
        new["gains"][key] = [number(x) for x in re.search(rf"{name}[^$]*{usd}[^$]*{usd}", gains).groups()]
    for key, name in (("joint", "Married Individuals Filing Joint Returns"), ("head", "Heads of Household"), ("single", r"Unmarried Individuals \(other")):
        new["deduction"][key] = number(re.search(rf"{name}[^$]*{usd}", ded)[1])
    for key, (zero, fifteen) in new["gains"].items():
        if not 30000 < zero < 250000 < fifteen < 1500000 or not 10000 < new["deduction"][key] < 100000:
            raise ValueError("a number in the PDF looks wrong")
    return year, new


def pdf_words(url):
    if not re.fullmatch(IRS_PDF, url):
        raise ValueError("paste the full link of the IRS PDF, like https://www.irs.gov/pub/irs-drop/rp-26-35.pdf")
    req = urllib.request.Request(url, headers={"User-Agent": "EquityEssentials-rate-check/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    return subprocess.run(["pdftotext", "-layout", "-", "-"], input=data, capture_output=True, check=True).stdout.decode("utf-8", "replace")


def holidays(value, year):
    rows = []
    for item in (x.strip() for x in value.split(";") if x.strip()):
        m = re.fullmatch(r"(\d{4}-\d\d-\d\d)\s+(\w[\w .,'’()/&-]{1,60})", item)
        if not m or not m[1].startswith(year):
            raise ValueError(f"'{item}' should look like {year}-01-26 Republic Day")
        if date.fromisoformat(m[1]).weekday() > 4:
            raise ValueError(f"{m[1]} is a Saturday or Sunday. List weekday holidays only")
        rows.append([m[1], m[2]] + ([HOLIDAY_NOTE] if re.search("la[kx]+?s?h?mi pujan", m[2], re.I) else []))
    if not 8 <= len(rows) <= 25 or len({r[0] for r in rows}) != len(rows):
        raise ValueError("give the whole list for the year, each date once")
    return sorted(rows)


def quarter(today):
    return f"{['January to March', 'April to June', 'July to September', 'October to December'][(today.month - 1) // 3]} {today.year}"


def change(data, rate, value, year="", today=None, words=pdf_words):
    today = today or date.today()
    value, year = value.strip(), year.strip()
    if rate in SINGLE:
        country, paths, low, high = SINGLE[rate]
        n = numbers(value, 1, low, high)[0]
        for p in paths:
            put(data, f"{country}.{p}", n)
        if rate == "India: PPF interest rate":
            put(data, "in.ppf.quarter", quarter(today))
        if rate == "India: EPF interest rate":
            y = today.year - (1 if today.month > 1 else 2)
            put(data, "in.epf.year", f"{y}-{(y + 1) % 100:02d}")
        if country == "au":
            y = today.year - (today.month < 7)
            put(data, "au.year", f"{y}-{(y + 1) % 100:02d}")
    elif rate == "India: small savings rates (SSY; SCSS; NSC; MIS; KVP)":
        country = "in"
        put(data, "in.post", dict(zip(("ssy", "scss", "nsc", "mis", "kvp"), numbers(value, 5, 4, 13)), quarter=quarter(today)))
    elif rate == "India: income tax, new regime (6 band limits; tax-free up to; standard deduction)":
        country = "in"
        *tops, free, std = numbers(value, 8, 10000, 20000000)
        if tops != sorted(set(tops)) or not tops[0] < free < tops[5] or std > 500000:
            raise ValueError("the order is: the top of the 0, 5, 10, 15, 20 and 25% bands; tax-free up to; standard deduction")
        put(data, "in.tax", {"tops": tops, "free": free, "std": std})
    elif rate == "UK: Premium Bonds (prize rate; odds)":
        country = "uk"
        prize = numbers(value.split(";")[0], 1, 0.5, 15)[0]
        odds = numbers(value.partition(";")[2], 1, 5000, 60000)[0]
        put(data, "uk.work.bonds", {"rate": prize, "odds": odds})
    elif rate == "India: market holidays for a year":
        y = tax_year(year, today)
        data.setdefault("holidays", {})[y] = holidays(value, y)
        return data
    elif rate == "US: new tax year (link to the IRS PDF)":
        country = "us"
        y, new = irs(words(value))
        tax_year(y, today)
        data.setdefault("us", {}).setdefault("years", {}).setdefault(y, {}).update(new)
    elif rate == "US: Roth IRA income limits for a year":
        country, y = "us", tax_year(year, today)
        a, b, c, d = numbers(value, 4, 100000, 600000)
        if not a < b < d or not c < d:
            raise ValueError("the order is: single start; single end; couple start; couple end")
        put(data, f"us.years.{y}.roth", {"single": [a, b], "joint": [c, d]})
    elif rate == "Canada: new tax year":
        country, y = "ca", tax_year(year, today)
        tfsa, rrsp, *tops = numbers(value, 6, 5000, 600000)
        if tops != sorted(tops) or tfsa > 15000 or not 25000 < rrsp < 80000 or tops[0] < 40000:
            raise ValueError("the order is: TFSA; RRSP; and the top of the first 4 federal tax bands")
        put(data, f"ca.tfsa.{y}", tfsa)
        put(data, f"ca.rrsp.{y}", rrsp)
        put(data, f"ca.income.{y}", [[t, r] for t, r in zip(tops + [None], [14, 20.5, 26, 29, 33])])
    elif rate == "US: income tax in a state (state; filing status; bands)":
        country = "us"
        code, status, *rest = [x.strip() for x in value.split(";")]
        put(data, f"us.states.{choice(code.upper(), STATES)}.{choice(status.lower(), ['single', 'joint', 'head'])}", bands(rest, 15))
    elif rate == "US: state insurance taken from pay, for a year (state; what for, percent and pay limit)":
        country, y = "us", tax_year(year, today)
        code, *rest = [x.strip() for x in value.split(";") if x.strip()]
        rows = []
        for item in rest:
            m = re.fullmatch(r"([a-z][a-z -]{2,50}?)\s+([\d.]+)%?\s+(none|ss|\$?[\d,]+)", item, re.I)
            if not m or not 0 < number(m[2]) < 3:
                raise ValueError(f"'{item}' should look like disability insurance 1.2 100000. End with ss for the Social Security limit, or none")
            rows.append([m[1].lower(), number(m[2]), {"none": 0, "ss": "ss"}.get(m[3].lower()) if m[3][0].isalpha() else number(m[3])])
        if not rows:
            raise ValueError("add what it is for, the percent and the pay limit")
        put(data, f"us.insure.{choice(code.upper(), STATES)}.{y}", rows)
    elif rate == "Canada: pension and job insurance for a year (CPP %; first limit; second limit; EI %; EI limit; tax-free amount; at high income)":
        country, y = "ca", tax_year(year, today)
        cpp, first, second, ei, limit, free, least = [number(x) for x in value.split(";") if x.strip()]
        if not 4 < cpp < 8 or not 70000 < first < second < 200000 or not 1 < ei < 3 or not 60000 < limit < 150000 or not 12000 < least < free < 40000:
            raise ValueError("the order is: CPP %; first limit; second limit; EI %; EI limit; tax-free amount; tax-free amount at high income")
        put(data, f"ca.pay.{y}.cpp", [cpp, first, second])
        put(data, f"ca.pay.{y}.ei", [ei, limit])
        put(data, f"ca.pay.{y}.free", [free, least])
    elif rate == "Canada: income tax in a province (province; tax-free amount; bands)":
        country, y = "ca", tax_year(year, today)
        code, free, *rest = [x.strip() for x in value.split(";")]
        free = numbers(free, 1, 0, 40000)[0]
        put(data, f"ca.pay.{y}.prov.{choice(code.lower(), PROVINCES)}", {"free": free, "bands": bands(rest, 30)})
    elif rate == "UK: tax on a home in Scotland or Wales (place; bands)":
        country = "uk"
        place, *rest = [x.strip() for x in value.split(";")]
        put(data, "uk.home." + HOME[choice(place.lower(), HOME)], bands(rest, 25))
    elif rate == "Australia: stamp duty in a state (state; bands)":
        country = "au"
        place, *rest = [x.strip() for x in value.split(";")]
        put(data, "au.duty." + DUTY[choice(place.lower(), DUTY)], bands(rest, 12))
    elif rate == "Australia: study loan limits (first; second; third)":
        country = "au"
        a, b, c = numbers(value, 3, 50000, 400000)
        if not a < b < c:
            raise ValueError("the three limits have to go from low to high")
        put(data, "au.help", {"from": a, "mid": b, "top": c})
    elif rate == "Australia: redundancy tax-free limit (base; for each year)":
        country = "au"
        a, b = numbers(value, 2, 3000, 40000)
        if not b < a < b * 3:
            raise ValueError("the first number has to be the base amount")
        put(data, "au.leave", {"base": a, "year": b})
    elif rate == "Canada: child benefit (under 6; 6 to 17; first limit; second limit)":
        country = "ca"
        a, b, c, d = numbers(value, 4, 5000, 200000)
        if not b < a < 20000 or not 30000 < c < d:
            raise ValueError("the order is: under 6; 6 to 17; first limit; second limit")
        put(data, "ca.child", {"under": a, "over": b, "from": c, "to": d})
    else:
        raise ValueError("unknown rate")
    put(data, f"{country}.asOf", f"{today:%B %Y}")
    return data


def main():
    with open(OUT, encoding="utf-8") as f:
        data = json.loads(f.read().split("window.RATES_SET = ", 1)[1].rstrip().rstrip(";"))
    try:
        data = change(data, os.environ["RATE"], os.environ["VALUE"], os.environ.get("YEAR", ""))
    except (ValueError, TypeError, AttributeError, OSError, subprocess.CalledProcessError) as e:
        # GitHub shows this line at the top of the run.
        print(f"::error title=Nothing was changed::{str(e).splitlines()[0]}")
        return 1
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(HEAD + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print("saved", os.environ["RATE"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
