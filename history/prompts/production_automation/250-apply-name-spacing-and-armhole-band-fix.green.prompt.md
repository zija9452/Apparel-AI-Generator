---
id: 250
title: Apply name spacing and armhole band fix
stage: green
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["spacing-guard","armhole-band","side-anchor","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Backend/scripts/automate_production.jsx
tests:
 - Scratchpad Large-only job (front+back) run through real bundle in Illustrator CC2015 with pattern 'Basketball Men's Crew & V-Neck Jersey.ai' and mockup Ai.ai; log + visual compare Large_purana_vs_naya.jpg
---

## Prompt

ok , scratchpad kahn he , bna kr dikhao ye L ka size ek , or fix lga do file me ,

## Response snapshot

Applied both fixes to automate_production.jsx:
1) Name spacing: savedInkMin = tightest ink gap of the placeholder (measureGlyphInkGaps before contents replaced), passed to applyTextSpacing(..., designInkMin); floor held to designer's own ink gap when the overhang-based floor asks more.
2) Armhole band: new _abCorners / snapshotArmholeBands / fitArmholeBands. Side-tagged items centred above the design underarm are snapshotted before SIDE-PANEL FIX/SIDE-ANCHOR, restored, then vertically scaled to panel shoulder->underarm drop and sheared so both corners land on the panel's corners (markers read back; width kept at design scale).
Ran Large-only job in scratchpad: log shows 'Hernandez' left at designer spacing (90% fit vs 78% before) and ARMHOLE-BAND fitted both sides front and back with 0mm corner error; visual compare confirms. Not tested: other sizes, numbers mockup. Not committed.

## Outcome

- ✅ Impact: both fixes in production script, Large verified end to end
- 🧪 Tests: Large front/back real-bundle run, visual PASS
- 📁 Files: Backend/scripts/automate_production.jsx
- 🔁 Next prompts: test all sizes + numbers mockup; commit
- 🧠 Reflection: compare ink-to-ink against designer reference instead of trusting appearance bounds

## Evaluation notes (flywheel)

- Failure modes observed: none in run
- Graders run and results (PASS/FAIL): visual PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): full King order all sizes
