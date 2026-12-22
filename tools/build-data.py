"""Merge the NSE corporate-action exports into assets/corporate-actions.json.

Run from the repository root:  python3 tools/build-data.py
Add a newer export (same columns) to SOURCES to extend the date range.
"""
import json
import re
from datetime import datetime

SOURCES = ["data.json", "all-data.json", "dividend-2024.json"]
# First match wins, so "AGM/Dividend" counts as a dividend.
TYPES = [
    ("Bonus", r"\bbonus\b"),
    ("Split", r"split|sub-?division"),
    ("Buyback", r"buy\s*-?back"),
    ("Rights", r"\brights\b"),
    ("Demerger", r"demerger"),
    ("Dividend", r"dividend|distribution"),
    ("Meeting", r"general meeting"),
]


def kind(purpose):
    return next((t for t, p in TYPES if re.search(p, purpose, re.I)), "Other")


def per_share(purpose):
    """Total dividend per share. Trust distributions are mixed payouts, so they are skipped."""
    if re.search("distribution", purpose, re.I):
        return None
    amounts = re.findall(r"dividend[^/&]*?\b(?:rs|re)\.?\s*-?\s*(\d+(?:\.\d+)?|\.\d+)", purpose, re.I)
    return round(sum(map(float, amounts)), 4) if amounts else None


seen = {}
for source in SOURCES:
    for r in json.load(open(source)):
        purpose = re.sub(r"\s+", " ", str(r["PURPOSE"])).strip()
        if r["SERIES"] == "GS" or purpose == "Interest Payment":
            continue
        try:
            date = datetime.strptime(r["EX-DATE"], "%d-%b-%y").strftime("%Y-%m-%d")
        except ValueError:
            continue
        t = kind(purpose)
        row = {"s": str(r["SYMBOL"]), "c": r["COMPANY NAME"], "t": t, "p": purpose, "d": date}
        if t == "Dividend" and (v := per_share(purpose)):
            row["v"] = v
        seen[(row["s"], purpose, date)] = row

rows = sorted(seen.values(), key=lambda r: (r["d"], r["s"]), reverse=True)
with open("assets/corporate-actions.json", "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(r, separators=(",", ":"), ensure_ascii=False) for r in rows) + "\n]\n")

counts = {}
for r in rows:
    counts[r["t"]] = counts.get(r["t"], 0) + 1
print(len(rows), rows[-1]["d"], "to", rows[0]["d"], counts)
