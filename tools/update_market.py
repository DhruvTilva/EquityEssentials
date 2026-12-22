"""Refresh the small market files from BSE's public feeds.

    python3 tools/update_market.py

  assets/market-results.json  companies about to announce results
  assets/market-deals.json    bulk and block deals of the last KEEP_DEALS days
  assets/market-watch.json    shares on the ASM and GSM watch lists
  assets/market-insider.json  large recent insider trades in the TOP biggest companies

Each file stands alone. If one feed fails, its last good file stays in place and
the others are still refreshed. The insider file needs a request per company, so
it is refreshed at most once a day.
"""
import csv
import gzip
import io
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone

API = "https://api.bseindia.com/BseIndiaAPI/api/"
SITE = "https://www.bseindia.com"
KEEP_DEALS = 10  # days
KEEP_INSIDER = 60  # days
TOP = 100  # companies checked for insider trades
MIN_VALUE = 10_000_000  # ₹1 crore. Smaller insider trades are left out.


def get(url, accept={"Accept": "application/json", "Accept-Encoding": "gzip"}):
    request = urllib.request.Request(url, headers={"User-Agent": "EquityEssentials-updater/1.0", "Referer": SITE + "/", **accept})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                body = response.read()
            return (gzip.decompress(body) if body[:2] == b"\x1f\x8b" else body).decode("utf-8", "replace")
        except OSError as error:
            # Try again only for passing trouble. A refusal (4xx) is final.
            if attempt == 2 or 400 <= getattr(error, "code", 500) < 500:
                raise
            time.sleep(5 * (attempt + 1))


def feed(name, **params):
    return json.loads(get(API + name + "/w" + ("?" + urllib.parse.urlencode(params) if params else "")))


def get_file(url):
    """BSE's file server often answers 404 to compressed requests, and now and then to plain ones."""
    for _ in range(6):
        try:
            return get(url, {"Accept": "*/*"})
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
            time.sleep(6)
    raise ValueError("file not found: " + url)


def number(value):
    try:
        n = float(value)
    except (TypeError, ValueError):
        return 0
    return int(n) if n == int(n) else round(n, 2)


def name(companies, code, fallback):
    """Symbol and full name for a BSE code."""
    c = companies.get(str(code))
    return {"s": c[0], "c": c[1]} if c else {"s": str(fallback).strip(), "c": str(fallback).strip()}


def results(raw):
    return sorted(({"s": r["short_name"].strip(), "c": r["Long_Name"].strip(), "d": datetime.strptime(r["meeting_date"], "%d %b %Y").date().isoformat()} for r in raw), key=lambda r: (r["d"], r["c"]))


def deals(raw, kind, companies):
    rows = []
    for r in raw["Table"]:
        rows.append({**name(companies, r["SCRIP_CODE"], r["ScripName"]), "k": kind, "w": " ".join(r["CLIENT_NAME"].split()), "b": r["TRANSACTION_TYPE"], "q": number(r["QUANTITY"]), "p": number(r["PRICE"]), "d": datetime.strptime(r["DEAL_DATE"], "%d/%m/%Y").date().isoformat()})
    return rows


def keep_deals(old, new, today):
    """Add new deals to the saved ones. A day that is sent again replaces the saved day."""
    cut, days = (today - timedelta(days=KEEP_DEALS)).isoformat(), {(r["k"], r["d"]) for r in new}
    rows = [r for r in [*(r for r in old if (r["k"], r["d"]) not in days), *new] if r["d"] >= cut]
    return sorted(rows, key=lambda r: (r["d"], r["q"] * r["p"]), reverse=True)


def watch(files, companies):
    """files: {list name: CSV text}. One row per company, with the stage on each list."""
    found = {}
    for kind, text in files.items():
        for r in csv.DictReader(io.StringIO(text)):
            code = r["Scrip Code"].strip()
            title = (r.get("Security Name") or r.get("Scrip Name") or "").strip()
            stage = next(v for k, v in r.items() if k and k.strip().endswith("Stage")).strip()
            who = name(companies, code, title)
            who["c"] = who["c"] if code in companies else title
            found.setdefault(who["c"].lower(), who)[kind] = stage
    return sorted(found.values(), key=lambda r: r["c"].lower())


def insider(raw, symbol, title, today):
    """Large recent trades. Trades by one person on one day are added together."""
    cut, sums = (today - timedelta(days=KEEP_INSIDER)).isoformat(), {}
    for r in raw.get("Table", []):
        day = (r["Transaction_Date_To"] or "")[:10]
        if not cut <= day <= today.isoformat() or r["Type_Eqd_ISIN"] != "Equity":
            continue
        promoter = r["Category"] != "Designated Person"
        for side, prefix in (("B", "Buy"), ("S", "Sell")):
            quantity, value = number(r[prefix + "_No_OF_Shares"]), number(r[prefix + "_Value_Securities"])
            if quantity and value:
                row = sums.setdefault((r["Name_Of_Person"], day, side), {"s": symbol, "c": title, "p": promoter, "w": " ".join((r["Name_Of_Person"] or "").split()), "b": side, "q": 0, "v": 0, "d": day})
                row["q"] += quantity
                row["v"] += value
    rows = [r for r in sums.values() if r["v"] >= MIN_VALUE]
    for r in rows:
        r["v"] = round(r["v"])
        if not r["p"]:
            del r["w"]  # employees are not named on the site
    return rows


def path(part):
    return f"assets/market-{part}.json"


def load(part):
    if not os.path.exists(path(part)):
        return {"updated": None, "rows": []}
    with open(path(part), encoding="utf-8") as f:
        return json.load(f)


def save(part, rows):
    body = ",\n".join(json.dumps(r, separators=(",", ":"), ensure_ascii=False) for r in rows)
    with open(path(part) + ".tmp", "w", encoding="utf-8") as f:
        f.write(f'{{"updated":"{datetime.now(timezone.utc).isoformat(timespec="minutes")}","rows":[\n{body}\n]}}\n')
    os.replace(path(part) + ".tmp", path(part))
    print(part, len(rows), "rows,", os.path.getsize(path(part)) // 1024, "KB")


def main():
    today = datetime.now(timezone(timedelta(hours=5.5))).date()
    listed = feed("ListofScripData", Group="", Scripcode="", industry="", segment="Equity", status="Active")
    companies = {r["SCRIP_CD"]: (r["scrip_id"], r["Scrip_Name"].strip()) for r in listed}

    def do_results():
        save("results", results(feed("Corpforthresults")))

    def do_deals():
        new = deals(feed("BulkDeal_Beta"), "bulk", companies) + deals(feed("BlockDeal_Beta"), "block", companies)
        if not new:
            raise ValueError("no deals were sent")
        save("deals", keep_deals(load("deals")["rows"], new, today))

    def do_watch():
        asm, gsm = feed("add_surv_data"), feed("Mkt_eqt_eq_report_graded_serveil_GSM_ng")
        files = {"L": asm["Table"], "S": asm["Table1"], "G": gsm["Table"]}
        rows = watch({k: get_file(SITE + v[0]["Url"]) for k, v in files.items()}, companies)
        if len(rows) < 50:
            raise ValueError(f"only {len(rows)} companies on the lists")
        save("watch", rows)

    def do_insider():
        last = load("insider")["updated"]
        if last and datetime.now(timezone.utc) - datetime.fromisoformat(last) < timedelta(hours=20):
            return print("insider is fresh enough")
        top = sorted(listed, key=lambda r: -number(r["Mktcap"]))[:TOP]

        def one(r):
            try:
                return insider(feed("sddpit", scripcode=r["SCRIP_CD"]), r["scrip_id"], r["Scrip_Name"].strip(), today)
            except (OSError, ValueError):
                return None

        with ThreadPoolExecutor(3) as pool:
            got = list(pool.map(one, top))
        failed = sum(g is None for g in got)
        if failed > TOP // 10:
            raise ValueError(f"{failed} of {TOP} companies failed")
        save("insider", sorted((r for g in got if g for r in g), key=lambda r: (r["d"], r["v"]), reverse=True))

    problems = 0
    for job in (do_results, do_deals, do_watch, do_insider):
        try:
            job()
        except Exception as error:  # one bad feed must not stop the others
            problems += 1
            print(f"::warning::{job.__name__} was skipped: {type(error).__name__}: {error}")
    if problems == 4:
        raise SystemExit("Every feed failed.")


if __name__ == "__main__":
    main()
