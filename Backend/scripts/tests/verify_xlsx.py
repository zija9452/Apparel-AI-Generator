"""Check the rewritten workbook against the code, not against my intent.

The 'Size Prefixes' sheet is compared with the real sizeAliases (the pattern-file
prefixes the job probes); every tag word the 'Size Tag Words' sheet promises, if
that sheet exists, is looked up in SIZE_ALIAS_GROUPS. A doc that claims what the script does not do
is worse than no doc - it is what sends a designer off renaming panels.
"""
import copy
import json
import os
import re
import subprocess
import zipfile

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))   # Backend/scripts/tests -> repo root
PUB = os.path.join(ROOT, "Frontend", "my-app", "public", "Pattern_Naming_Reference.xlsx")
DOCS = os.path.join(ROOT, "Backend", "scripts", "docs", "Pattern_Naming_Reference.xlsx")
# The pre-change copy, if one was kept. Only the styling comparison needs it;
# everything that matters - does the sheet promise what the code does - runs
# without it. Put a copy here to re-enable that section after an edit.
OLD = os.path.join(HERE, "xlsx_backup", "public_Pattern_Naming_Reference.xlsx")
HAVE_OLD = os.path.exists(OLD)

ia = {"re": re}
src = open(os.path.join(ROOT, "Backend", "services", "illustrator_automation.py"), encoding="utf-8").read()
exec(src[src.index("_FRIENDLY_SIZE_MAP = {"):src.index("def pattern_files_needed")], ia)
friendly, youth_file = ia["_friendly_size"], ia["is_youth_pattern_size"]

fails, checks = [], 0


def check(name, got, want):
    global checks
    checks += 1
    if got != want:
        fails.append(f"{name}\n      got  {got!r}\n      want {want!r}")


# ------------------------------------------------- the files are still valid
for p in (PUB, DOCS):
    check(f"{os.path.basename(os.path.dirname(p))} zip intact", zipfile.ZipFile(p).testzip(), None)
wb, wb2 = (openpyxl.load_workbook(p) for p in (PUB, DOCS))
old = openpyxl.load_workbook(OLD) if HAVE_OLD else None
if old:
    check("sheet names unchanged", wb.sheetnames, old.sheetnames)
check("both copies identical", [[[c.value for c in r] for r in wb[s].iter_rows()] for s in wb.sheetnames],
      [[[c.value for c in r] for r in wb2[s].iter_rows()] for s in wb2.sheetnames])

# ------------------------------------------------------ styling was preserved
# The lesson from PHR 197: a data row must never wear the header's style.
for sheet in ([n for n in ("Size Tag Words", "Read Me", "Pattern Names") if n in wb.sheetnames] if old else ()):
    ws, ows = wb[sheet], old[sheet]
    hdr_row = 2 if sheet == "Pattern Names" else 1
    for col in range(1, ws.max_column + 1):
        h = ws.cell(row=hdr_row, column=col)
        o = ows.cell(row=hdr_row, column=col)
        check(f"{sheet} header col{col} font", (h.font.b, h.font.color and h.font.color.rgb),
              (o.font.b, o.font.color and o.font.color.rgb))
    sample = 3 if sheet == "Pattern Names" else 2
    for r in range(sample, ws.max_row + 1):
        if ws.cell(row=r, column=1).value is None:
            continue
        for col in range(1, ws.max_column + 1):
            c, ref = ws.cell(row=r, column=col), ows.cell(row=sample, column=col)
            check(f"{sheet} r{r}c{col} not wearing the header style",
                  (c.font.b, c.border.bottom.style), (ref.font.b, ref.border.bottom.style))
    check(f"{sheet} column widths", {k: v.width for k, v in ws.column_dimensions.items()},
          {k: v.width for k, v in ows.column_dimensions.items()})
    check(f"{sheet} freeze pane", ws.freeze_panes, ows.freeze_panes)

# ------------------------------- what the sheet PROMISES is what the code DOES
# One sheet, two tables side by side: PART NAMES in A-C, SIZE NAMES in D-E.
# Every "other accepted names" cell must be EXACTLY what the shipped JSX probes
# (sizeAliases / partLabelAliases), in probe order.
def node_json(*args):
    res = subprocess.run(["node", os.path.join(HERE, "size_aliases.js"), *args],
                         capture_output=True, text=True, cwd=HERE)
    return json.loads(res.stdout) if res.returncode == 0 else None

check("workbook is one sheet", wb.sheetnames, ["Pattern Naming"])
ws = wb["Pattern Naming"]
check("size table header", [ws.cell(row=2, column=c).value for c in (4, 5)],
      ["Standard size name", "Other accepted names"])
check("part table header", [ws.cell(row=2, column=c).value for c in (1, 2, 3)],
      ["Pattern group name", "Example", "Other accepted names"])
DOT = "·"
EMPTY = (None, "—", "_", "-")
split = lambda v: [] if v in EMPTY else [x.strip() for x in str(v).split(DOT)]

sizes = [(r, ws.cell(row=r, column=4).value, None, ws.cell(row=r, column=5).value)
         for r in range(3, ws.max_row + 1) if ws.cell(row=r, column=4).value]
plain = [x for x in sizes if " to " not in str(x[1]) and not str(x[1]).startswith("Any other size")]
probes = node_json(*[lab for _, lab, _, _ in plain])
check("sizeAliases readable from the JSX", probes is not None, True)
for r, lab, ex, oth in plain:
    check(f"size r{r} ({lab}) is a canonical label", friendly(lab), lab)
    if probes:
        check(f"size r{r} ({lab}) other names == sizeAliases", split(oth), [x for x in probes[lab] if x != lab])
# Template rows ("1T to 10T") stand for every number in the range.
for r, lab, ex, oth in sizes:
    m = re.match(r"^(\d+)([TM]) to (\d+)[TM]$", str(lab))
    if not m:
        continue
    lo, suf, hi = int(m.group(1)), m.group(2), int(m.group(3))
    tmpl = split(re.sub(r"\s*\(\{n\} = the number\)\s*$", "", str(oth)))
    got = node_json(*[f"{n}{suf}" for n in range(lo, hi + 1)]) or {}
    for n in range(lo, hi + 1):
        check(f"size r{r} ({n}{suf}) template == sizeAliases",
              [t.replace("{n}", str(n)) for t in tmpl], got.get(f"{n}{suf}", [None])[1:])
    check(f"size r{r} ({lab}) canonical", friendly(f"{lo}{suf}"), f"{lo}{suf}")
listed = [lab for _, lab, _, _ in plain]
want = ["XS", "Small", "Medium", "Large", "XL", "2XL", "3XL", "4XL", "5XL", "6XL", "YXS", "YS", "YM", "YL", "YXL",
        "W-XS", "W-S", "W-M", "W-L", "W-XL", "W-2XL", "W-YXXS", "W-YXS", "W-YS", "W-YM", "W-YL", "W-YXL"]
check("size table lists every size the code knows", listed, want)
check("toddler and month ranges present", [lab for _, lab, _, _ in sizes if " to " in str(lab)],
      ["1T to 10T", "1M to 12M"])
check("pass-through: an unknown size probes only itself", (node_json("7XL") or {}).get("7XL"), ["7XL"])

# Part rows whose aliases come from partLabelAliases.
pa = node_json("--parts", "Front", "Back", "Neck", "Short Sleeve", "Long Sleeve", "Right Sleeve",
               "Left Sleeve", "Rib & Cuff", "Front Left", "Front Right", "Patti")
check("partLabelAliases readable from the JSX", pa is not None, True)
for r in range(3, ws.max_row + 1):
    name, ex, oth = (ws.cell(row=r, column=c).value for c in (1, 2, 3))
    if not name or not str(name).startswith("{Size} "):
        continue
    part = str(name)[len("{Size} "):]
    check(f"part r{r} ({part}) example is a real size + part", str(ex).endswith(" " + part)
          and friendly(str(ex)[: -len(part) - 1]) == str(ex)[: -len(part) - 1], True)
    if pa and part in pa:
        cell = re.sub(r"\s*\(Cuff and Rib are tried FIRST\)\s*$", "", str(oth))
        names = [] if (cell in EMPTY or cell.startswith("—")) else [x.replace("{Size} ", "", 1) for x in split(cell)]
        check(f"part r{r} ({part}) other names == partLabelAliases", names, [x for x in pa[part] if x != part])
        check(f"part r{r} ({part}) is itself probed", part in pa[part], True)

# --------------------------- the tag words the sheet promises really do rename
r = subprocess.run(["node", os.path.join(HERE, "tag_groups.js")], capture_output=True, text=True, cwd=HERE)
groups = json.loads(r.stdout) if r.returncode == 0 else None
check("SIZE_ALIAS_GROUPS readable from the JSX", groups is not None, True)
# Size Tag Words was dropped from the workbook (its rules live on the docs page,
# chapter 05 "The size tag inside the piece"), so this only runs if it is back.
if groups and "Size Tag Words" in wb.sheetnames:
    norm = lambda s: re.sub(r"[^a-z0-9]", "", str(s).lower())
    ws = wb["Size Tag Words"]
    for row in range(2, ws.max_row + 1):
        size, anysize, scoped = (ws.cell(row=row, column=c).value for c in (1, 2, 3))
        if not size or not str(scoped) or str(scoped) == "\u2014":
            continue
        want_key = norm(size)
        group = next((g for g in groups if want_key in g), None)
        check(f"Size Tag Words r{row}: '{size}' has a scoped group", group is not None, True)
        if group:
            missing = [w.strip() for w in str(scoped).split("\u00b7")
                       if w.strip() and norm(w) not in group]
            check(f"Size Tag Words r{row}: '{size}' promises only words the group holds", missing, [])

print(f"{checks - len(fails)}/{checks} passed")
for f in fails:
    print("  FAIL  " + f)
raise SystemExit(1 if fails else 0)
