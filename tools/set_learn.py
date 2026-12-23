"""Saves one check of the Learn pages, for the owner's admin page (.github/workflows/check-learn.yml).

    CHECK=gst RESULT=right VALUES='gst-goods=5000000' python3 tools/set_learn.py

RESULT: right (the pages are correct, with the new numbers if any) or changed (the words need rewriting,
so the pages tell readers to use the official website for now).
"""
import datetime
import json
import os
import pathlib
import re
import sys

FILE = pathlib.Path(__file__).parent.parent / "content/in/checks.json"


def save(text, check, result, values, today):
    data = json.loads(text)
    c = next((c for c in data["checks"] if c["id"] == check), None)
    if not c:
        raise ValueError("there is no check with this name")
    if result not in ("right", "changed"):
        raise ValueError("the result must be right or changed")
    for part in filter(None, (p.strip() for p in values.split(";"))):
        m = re.fullmatch(r"([a-z-]+)=(\d{1,10}(?:\.\d{1,2})?)", part)
        if not m or m[1] not in c["facts"]:
            raise ValueError("a new value must be a plain number, such as 50000 or 12.5")
        f, v = data["facts"][m[1]], float(m[2])
        if not f["min"] <= v <= f["max"]:
            raise ValueError(f"{f['name']} must be from {f['min']} to {f['max']}")
        f["value"] = int(v) if v == int(v) else v
    c["last"], c["changed"] = today, result == "changed"
    return dump(data)


def dump(data):
    row = lambda x: json.dumps(x, ensure_ascii=False)
    facts = ",\n".join(f"    {row(k)}: {row(v)}" for k, v in data["facts"].items())
    checks = ",\n".join("    " + row(c) for c in data["checks"])
    return '{\n  "facts": {\n' + facts + '\n  },\n  "checks": [\n' + checks + "\n  ]\n}\n"


if __name__ == "__main__":
    e = os.environ
    try:
        new = save(FILE.read_text(), e["CHECK"], e["RESULT"], e.get("VALUES", ""), datetime.date.today().isoformat())
    except ValueError as err:
        print(f"::error title=Nothing was changed::{err}")
        sys.exit(1)
    FILE.write_text(new)
