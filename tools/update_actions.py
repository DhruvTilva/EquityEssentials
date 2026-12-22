"""Refresh the corporate-action files from BSE's public feed.

    python3 tools/update_actions.py

Writes two files, so the page only downloads what it needs:
  assets/actions-recent.json   upcoming rows and the last RECENT days
  assets/actions-archive.json  everything older, loaded on request

Rows from a few weeks ago onwards are replaced on every run, so corrected and
cancelled entries are picked up. If BSE sends nothing usable the script stops
with an error and leaves the files as they were.
"""
import json
import os
import re
import time
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone

RECENT_FILE = "assets/actions-recent.json"
ARCHIVE_FILE = "assets/actions-archive.json"
FEED = "https://api.bseindia.com/BseIndiaAPI/api/DefaultData/w"
OVERLAP = 30  # days re-read before the newest past row
AHEAD = 180  # days to look forward
RECENT = 60  # days of past rows kept in the small file
HISTORY = date(2023, 1, 1)  # how far back to go when starting from nothing

# First match wins, so "AGM/Dividend" counts as a dividend.
TYPES = [
    ("Bonus", r"\bbonus\b"),
    ("Split", r"split|sub-?\s*division"),
    ("Buyback", r"buy\s*-?\s*back"),
    ("Rights", r"\brights?\b"),
    ("Demerger", r"demerger|spin\s*-?off"),
    ("Dividend", r"dividend|distribution"),
    ("Meeting", r"general meeting|[ae]\.?g\.?m\b"),
]


def kind(purpose):
    return next((t for t, p in TYPES if re.search(p, purpose, re.I)), "Other")


def per_share(purpose):
    """Total dividend per share. Trust distributions are mixed payouts, so they are skipped."""
    if re.search("distribution", purpose, re.I):
        return None
    amounts = re.findall(r"dividend[^/&\d]*?\b(?:rs|re)\.?[\s-]*(\d+(?:\.\d+)?|\.\d+)", purpose, re.I)
    return round(sum(map(float, amounts)), 4) or None


def tidy(purpose):
    """'Interim Dividend - Rs. - 10.0000' becomes 'Interim Dividend - Rs 10'."""
    p = re.sub(r"\s+", " ", purpose).strip()
    p = re.sub(r"\b(Rs|Re)\.?\s*-\s*(?=\d)", r"\1 ", p)
    return re.sub(r"\d+\.\d+", lambda m: m[0].rstrip("0").rstrip("."), p)


def convert(raw):
    """One feed entry to one row of our files, or None if it has no usable ex-date."""
    try:
        when = datetime.strptime(raw["Ex_date"].strip(), "%d %b %Y").date().isoformat()
    except (KeyError, AttributeError, ValueError):
        return None
    purpose = tidy(raw.get("Purpose") or "")
    if not purpose:
        return None
    row = {"s": str(raw["short_name"]).strip(), "c": str(raw.get("long_name") or raw["short_name"]).strip(), "t": kind(purpose), "p": purpose, "d": when}
    if row["t"] == "Dividend" and (v := per_share(purpose)):
        row["v"] = v
    return row


def fetch(start, end):
    query = urllib.parse.urlencode({"ddlcategorys": "E", "ddlindustrys": "", "segment": "0", "strSearch": "S", "Fdate": f"{start:%Y%m%d}", "TDate": f"{end:%Y%m%d}"})
    request = urllib.request.Request(f"{FEED}?{query}", headers={"User-Agent": "EquityEssentials-updater/1.0", "Accept": "application/json", "Referer": "https://www.bseindia.com/"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                return json.load(response)
        except OSError as error:
            # Try again only for passing trouble. A refusal (4xx) is final.
            if attempt == 2 or 400 <= getattr(error, "code", 500) < 500:
                raise
            time.sleep(10 * (attempt + 1))


def merge(old, new, since):
    rows = {(r["s"], r["p"], r["d"]): r for r in [*(r for r in old if r["d"] < since), *new]}
    return sorted(rows.values(), key=lambda r: (r["d"], r["s"]), reverse=True)


def save(rows, today, updated):
    """Write both files, one row per line. Each is replaced in one step."""
    cut = (today - timedelta(days=RECENT)).isoformat()
    parts = {RECENT_FILE: [r for r in rows if r["d"] >= cut], ARCHIVE_FILE: [r for r in rows if r["d"] < cut]}
    for path, part in parts.items():
        body = ",\n".join(json.dumps(r, separators=(",", ":"), ensure_ascii=False) for r in part)
        with open(path + ".tmp", "w", encoding="utf-8") as f:
            # Only the small file carries the time, so the large one changes only when its rows do.
            stamp = f'"updated":{json.dumps(updated)},' if path == RECENT_FILE else ""
            f.write(f'{{{stamp}"rows":[\n{body}\n]}}\n')
        os.replace(path + ".tmp", path)
        print(path, len(part), "rows")


def load():
    return [r for path in (RECENT_FILE, ARCHIVE_FILE) if os.path.exists(path) for r in json.load(open(path, encoding="utf-8"))["rows"]]


def main():
    old, today = load(), date.today()
    newest = max((r["d"] for r in old if r["d"] <= today.isoformat()), default=HISTORY.isoformat())
    start = max(date.fromisoformat(newest) - timedelta(days=OVERLAP), HISTORY)
    end, cursor, new = today + timedelta(days=AHEAD), start, []
    while cursor <= end:
        stop = min(cursor + timedelta(days=30), end)
        got = fetch(cursor, stop)
        rows = [r for r in map(convert, got) if r]
        print(cursor, stop, len(got), "entries,", len(rows), "usable")
        if got and not rows:
            raise SystemExit("The feed's format has changed. Nothing was saved.")
        # The feed ignores a search it does not understand and sends its default list instead.
        if any(not cursor.isoformat() <= r["d"] <= stop.isoformat() for r in rows):
            raise SystemExit("The feed sent dates that were not asked for. Nothing was saved.")
        new += rows
        cursor = stop + timedelta(days=1)
        time.sleep(1)
    if not new:
        raise SystemExit("The feed was empty. Nothing was saved.")
    save(merge(old, new, start.isoformat()), today, datetime.now(timezone.utc).isoformat(timespec="minutes"))


if __name__ == "__main__":
    main()
