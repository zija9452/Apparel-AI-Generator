---
id: 219
title: Apply Clipped Unit And Bottom Anchor Fix
stage: green
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","clipping-mask","anchor-rule"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Backend/scripts/automate_production.jsx
tests:
 - Scratch runs on the Hunain job (PHR 216, 218); repo file byte-identical to tested patched2.jsx
---

## Prompt

tm ise lgao excel me , me khud test kri hun

## Response snapshot

Read as "apply it in the real code, I will test myself". Applied to Backend/scripts/automate_production.jsx: _smClipPathOf + _smItemSubPolys measure a clipping-mask unit through its clip path; _smIsSelfOrInside + _smOccludersOf no longer count a group unit's own children as occluders; _smMeasureUnitD returns the bottom anchor when the unit already covers the underarm corner. Verified the file is identical to the scratch copy that was tested. Not committed. Known: XL Hunain still off (body 145mm vs sleeve 108mm), resize mode shrinks 41%.

## Outcome

- ✅ Impact: Clipping-mask units now measured; consistent bottom anchor
- 🧪 Tests: Large PASS, XL still FAIL in horizontal mode (by design mismatch)
- 📁 Files: Backend/scripts/automate_production.jsx (+41/-1)
- 🔁 Next prompts: user test results; XL decision
- 🧠 Reflection: "excel" interpreted as "asal" (real code)

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
