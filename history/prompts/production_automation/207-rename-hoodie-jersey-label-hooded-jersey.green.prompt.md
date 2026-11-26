---
id: 207
title: Rename Hoodie Jersey label to Hooded Jersey
stage: green
date: 2026-11-26
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: zija9452
command: (direct request)
labels: ["frontend", "wording", "xlsx", "hoodie"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Frontend/my-app/app/docs/page.tsx
 - Frontend/my-app/app/home/page.tsx
 - Frontend/my-app/components/OptionDiagrams.tsx
 - Frontend/my-app/components/ProductionPlan.tsx
 - Frontend/my-app/components/UploadForm.tsx
 - Frontend/my-app/public/Mockup_Naming_Reference.xlsx
 - Frontend/my-app/public/Pattern_Naming_Reference.xlsx
 - Backend/scripts/docs/Mockup_Naming_Reference.xlsx
 - Backend/scripts/docs/Pattern_Naming_Reference.xlsx
tests:
 - npx tsc --noEmit (exit 0)
 - verify_xlsx.py 83/83
 - no cell in either workbook still reads "Hoodie Jersey"
---

## Prompt

acha mjhe frontedn me ye rkhna he , k Hoodie jersey likha he , ise Hooded Jersey kr do , sirf frontend k liye , or excel me bhi is ka Hooded Jersey kr do  , or hoodie wese hi rhe gi

## Response snapshot

Every user-visible "Hoodie Jersey" in the frontend now reads "Hooded Jersey": the
checkbox title, the form hint, the home page bullet, the docs page (names, needs,
missing), the OptionDiagrams label and its key (the key must match the docs option
name), and the ProductionPlan garment label and alert text. Left unchanged: the form
field `hoodie_jersey`, state variables, comments, and the backend. "Hoodie" is
unchanged. Changed 16 cells in the Mockup workbook and 5 in the Pattern workbook;
the public/ and docs/ copies are identical. One backend string,
illustrator_automation.py:2070, still says "Hoodie Jersey" in a warning; it was left
alone because the user asked for a frontend-only change.

## Outcome

- ✅ Impact: UI and downloadable sheets say Hooded Jersey; backend contract untouched
- 🧪 Tests: tsc clean, verify_xlsx 83/83
- 🔁 Next prompts: commit + push to redeploy; optionally the backend warning text
