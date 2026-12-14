---
id: 252
title: Local tag width choice
stage: green
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["local-tag","upload-form","plan-options"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Frontend/my-app/components/UploadForm.tsx
 - Backend/main.py
 - Backend/scripts/automate_production.jsx
tests:
 - python -m py_compile Backend/main.py (ok)
 - npx tsc --noEmit (exit 0)
 - option fallback smoke test (empty / valid / invalid values)
 - Illustrator parse check of automate_production.jsx (parse-ok)
---

## Prompt

perfect , or ye k jo local tags hen wo hardcoded hen , adult me 3 in , or youth me 2.5 , ab jb bhi local tag tick kren , to adult me puchen k 3 in , ya 2.5 in , or youth me 2.5 in , ya 2.2 inch , or us k acc chlein , or agr kch na den to default jaye jo abhi he mtlb by default tick hon 3 in adult and 2.5 youth pr , ye bhi lga do

## Response snapshot

LOCAL TAG toggle now reveals two radio groups when ticked: adult 3in (default) / 2.5in, youth 2.5in (default) / 2.2in. Backend accepts local_tag_adult_in / local_tag_youth_in form fields, whitelists the offered values and stamps floats onto the plan (fallback 3 / 2.5). JSX processLocalTagLabel reads plan values (whitelisted, fallback 3 / 2.5) instead of the hardcoded (isYouthSize ? 2.5 : 3). Not run on a real local-tag job yet.

## Outcome

- ✅ Impact: tag width selectable per job with safe defaults
- 🧪 Tests: compile/type/parse checks + fallback smoke test
- 📁 Files: 3 modified
- 🔁 Next prompts: run a local-tag job with 2.5/2.2 choices
- 🧠 Reflection: whitelist at both backend and JSX so old plans keep old behaviour

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): checks PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): real job with local tag
