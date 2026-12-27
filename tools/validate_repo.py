"""Repository checks: links, images, anchors, JSON, SVG, CSV grain, secrets, empty folders.
Usage: python tools/validate_repo.py   (standard library only, exit code 1 on error)"""
import csv
import json
import pathlib
import re
import sys
import unicodedata
import xml.dom.minidom
from urllib.parse import unquote

ROOT = pathlib.Path(__file__).resolve().parent.parent
files = [p for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.relative_to(ROOT).parts]
errors, counts = [], {}


def slug(title):
    title = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", title)
    title = re.sub(r"[`*]", "", title).strip().lower()
    title = "".join(c for c in title if c in " -_" or unicodedata.category(c)[0] in "LN")
    return title.replace(" ", "-")


def anchors(path):
    text = re.sub(r"```.*?```", "", path.read_text(encoding="utf-8"), flags=re.S)
    return {slug(h) for h in re.findall(r"^#{1,6}\s+(.+)$", text, re.M)}


links = 0
for md in (p for p in files if p.suffix == ".md"):
    text = re.sub(r"```.*?```|`[^`\n]*`", "", md.read_text(encoding="utf-8"), flags=re.S)
    targets = re.findall(r"\]\(<?([^)\s>]+)>?\)", text) + re.findall(r'(?:src|href)="([^"]+)"', text)
    for target in targets:
        if re.match(r"(https?:|mailto:)", target):
            continue
        links += 1
        name, _, anchor = target.partition("#")
        dest = (md.parent / unquote(name)).resolve() if name else md
        if not dest.exists():
            errors.append(f"broken link  {md.relative_to(ROOT)} -> {target}")
        elif anchor and dest.suffix == ".md" and unquote(anchor) not in anchors(dest):
            errors.append(f"bad anchor   {md.relative_to(ROOT)} -> {target}")
page = (ROOT / "index.html").read_text(encoding="utf-8")
for target in re.findall(r'(?:src|href)="([^"#]+)"', page):
    local = target.replace("https://github.com/khaledbelhaj/khaledbelhaj/blob/main/", "")
    if not re.match(r"https?:", local):
        links += 1
        if not (ROOT / unquote(local)).exists():
            errors.append(f"broken link  index.html -> {target}")

for p in files:
    try:
        if p.suffix == ".json" or p.suffix in (".pbip", ".pbir", ".pbism") or p.name == ".platform":
            json.loads(p.read_text(encoding="utf-8-sig")); counts["json"] = counts.get("json", 0) + 1
        elif p.suffix == ".svg":
            xml.dom.minidom.parse(str(p)); counts["svg"] = counts.get("svg", 0) + 1
    except Exception as e:
        errors.append(f"invalid file {p.relative_to(ROOT)}: {e}")

for p in ROOT.glob("powerbi-reports/*/dataset.csv"):
    rows = list(csv.reader(open(p, encoding="utf-8")))
    keys = {tuple(r[:3]) for r in rows[1:]}
    if len(rows) != 289 or len(keys) != 288:
        errors.append(f"dataset grain {p.relative_to(ROOT)}: {len(rows) - 1} rows, {len(keys)} keys")
    counts["datasets"] = counts.get("datasets", 0) + 1

SECRETS = re.compile(r"AIza[0-9A-Za-z_\-]{30,}|sk-[A-Za-z0-9_\-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|(?i:password|pwd)\s*=\s*[^\s;\"'<]{4,}|(?i:C:[\\/]+Users[\\/]+)\w+")
for p in files:
    if p.suffix.lower() in (".png", ".xlsx", ".docx", ".jpg") or p == pathlib.Path(__file__).resolve():
        continue
    hit = SECRETS.search(p.read_text(encoding="utf-8", errors="ignore"))
    if hit:
        errors.append(f"sensitive    {p.relative_to(ROOT)}: {hit.group()[:12]}...")
    if p.suffix in (".pbix", ".pbit", ".abf") or p.name == ".env":
        errors.append(f"forbidden    {p.relative_to(ROOT)}")

for d in ROOT.rglob("*"):
    if d.is_dir() and ".git" not in d.relative_to(ROOT).parts and not any(d.iterdir()):
        errors.append(f"empty folder {d.relative_to(ROOT)}")

print(f"{len(files)} files, {links} internal links, {counts}")
print("\n".join(errors) if errors else "All checks passed.")
sys.exit(bool(errors))
