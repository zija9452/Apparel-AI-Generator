---
id: 206
title: Recheck naming workbooks, add size-tag rule
stage: green
date: 2026-11-26
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: zija9452
command: (direct request)
labels: ["naming", "xlsx", "reference", "pattern", "mockup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Frontend/my-app/public/Pattern_Naming_Reference.xlsx
 - Backend/scripts/docs/Pattern_Naming_Reference.xlsx
 - Frontend/my-app/public/Mockup_Naming_Reference.xlsx
 - Backend/scripts/docs/Mockup_Naming_Reference.xlsx
 - Frontend/my-app/app/docs/page.tsx
 - Backend/.venv (rebuilt, not tracked)
tests:
 - Backend/scripts/tests/verify_xlsx.py -> 83/83 passed (before and after)
 - zipfile.testzip() clean; public and docs copies byte-identical
---

## Prompt

ok , mjhe naming chhaiye he , pattern and mockup ki jo perfect exact mere project me hen k kia naming deni hen , shayad mene pehle bhi bnai thi , dekh lena jo change ho add krna ho miss hon kr dena .

(mid-turn) mtlb wo exact wlai he ?? hr cheez check ki hen na ?? or code me kch or add hua ho jo us me na ho ?? or yhi file frontend me rkhi hen ??

## Response snapshot

Found the existing Mockup_Naming_Reference.xlsx and Pattern_Naming_Reference.xlsx
(public/ and Backend/scripts/docs/, identical), last synced in PHRs 197/199.
Checked code commits since: no JSX/Python changes after 2026-09-18. verify_xlsx.py
passed 83/83. One rule was missing: the PHR 200 size-tag check
(automate_production.jsx:3650), where any text that getFriendlySize reads as THIS
size renames the tag. Added it as a Read Me row under "Size tag rules" in the
Pattern workbook. A first attempt put it as a row in Size Tag Words and broke the
verifier, because that sheet holds one row per size; it was reverted from backup.
The Mockup workbook needed no change. Both files are linked from /docs
(app/docs/page.tsx:757,762).

## Outcome

- ✅ Impact: pattern workbook now documents all size-tag rename rules
- 🧪 Tests: verify_xlsx.py 83/83
- 📁 Files: both Pattern_Naming_Reference.xlsx copies
- 🔁 Next prompts: commit + redeploy frontend so /docs serves the updated file
- 🧠 Reflection: one-row-per-key sheets are machine-checked; general rules belong in Read Me

## Follow-up (same session)

Prompts: "sirf 83 ?? baki nhi ?? hr naming ko dekhna he yr" and "Backend ka .venv bhi kisi aur machine (scb) , to ise fix kr do na , agr delete krna he to ye delte kr k apne me chla lo"

- verify_xlsx.py only covers Pattern > Size Prefixes and Size Tag Words. Every
  Mockup Master List row, the Checklist blocking claims (Python pre-flight
  `_mockup_has_*`), and Pattern Names were checked by hand against the JSX lookups:
  getSourceView, findAnywhere, removeBasePaths, processLocalTagLabel,
  findBackLabelArt, the personalisation targets, applyLogoReplacements, _tagOf
  (team name / side / shoulder), removeNamedItems, _smFindArmholeGroup /
  _smCollectUnits, mockupHasBothFrontSides, pmFindMatchLines, ssFindNamed, the hoodie
  finders, partLabelAliases and findPatternPanel.
- Corrected in Mockup_Naming_Reference.xlsx (both copies):
  - logo match type: the fallback is exact, the logo swap is contains
  - LEFT/RIGHT SLEEVE LOGO are order-sheet columns, not mockup layers (also fixed
    in app/docs/page.tsx)
  - a NAME placeholder that contains TEAM is skipped
  - Armhole pre-flight checks the Back only; a sleeve without the group is warned
- Backend/.venv had been copied from another machine and pointed at
  C:\Users\scb\...\Python313. Deleted it with the user's approval and rebuilt it with
  `uv sync --python 3.13` (3.13.16, matching the Dockerfile). Results:
  test_py 266/266, test_jsx 435/435, test_hard 520/520, verify_xlsx 83/83.
