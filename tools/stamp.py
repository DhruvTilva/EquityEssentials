"""Add a version to the script and style links of every page.

    python3 tools/stamp.py

Run it after any change to a file in assets/ or to a menu. It also writes the page of every
tool (tools/pages.js). A new version makes browsers fetch
all the files again, so old and new ones are never mixed. The files that GitHub
Actions rewrite have no version, because they change without the pages changing.
"""
import hashlib
import re
import subprocess

PAGES = ["in/index.html", "us/index.html", "uk/index.html", "ca/index.html", "au/index.html", "big-boss/index.html",
         "privacy/index.html", "terms/index.html", "contact/index.html"]
LIVE = {"rates-set.js", "world-live.js"}
LINK = re.compile(r'((?:src|href)="(?:\.\./)?assets/)([\w-]+\.(?:js|css))(?:\?v=\w+)?"')


def stamped(page):
    with open(page, encoding="utf-8") as f:
        text = f.read()
    total = hashlib.sha256()
    for name in sorted({m[1] for p in PAGES for m in LINK.findall(open(p, encoding="utf-8").read())} - LIVE | {"learn.js"}):
        with open("assets/" + name, "rb") as f:
            total.update(f.read())
    v = total.hexdigest()[:8]
    return text, LINK.sub(lambda m: m[0].split("?")[0].rstrip('"') + ("" if m[2] in LIVE else "?v=" + v) + '"', text)


if __name__ == "__main__":
    subprocess.run(["node", "tools/learn.js"], check=True)
    for p in PAGES:
        old, new = stamped(p)
        if old != new:
            with open(p, "w", encoding="utf-8") as f:
                f.write(new)
            print("updated", p)
    subprocess.run(["node", "tools/pages.js"], check=True)
    subprocess.run(["node", "tools/used.js"], check=True)
    subprocess.run(["node", "tools/words.js"], check=True)
