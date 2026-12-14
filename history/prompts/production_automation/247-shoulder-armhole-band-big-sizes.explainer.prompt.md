---
id: 247
title: Shoulder armhole band big sizes
stage: explainer
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["side-panel-fix","side-anchor","armhole-band","height_sides"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - (read) E:/King Order/King_Jersey_Order/production_ready_order.ai (opened in Illustrator, closed without saving)
 - (read) Backend/scripts/automate_production.jsx adjustSidePanelsToUnderarm ~5521, anchorSideGraphicsToSeam ~5800
 - (scratchpad) export_sides.jsx, export_hi.jsx, right_top_compare.jpg
tests:
 - visual export of all 14 artboards; right shoulder crops YS/YM/YL/M/L compared
---

## Prompt

or side ka design jo kharab kr dia he baray sizes pr wo ??ye fix nhi ho skta he kia ??jo shoulder wali side ka design kharab kia he na , is ka kia solution he ?

## Response snapshot

Visual compare: purple armhole band (shoulder to underarm) is a uniform band in YM (mockup size) but in M/L it gets thin and almost disappears at the shoulder. Cause: SIDE-PANEL FIX + SIDE-ANCHOR move the band rigidly with the side stripes (L: 19.6mm down, 10.5mm out), so the curved band slides off the armhole edge at the top. Proposed fix: split band (above underarm) from side stripes (below); stripes keep current move; band is fitted per size - top pinned at shoulder, bottom at true underarm, outer edge on the armhole - all measured from the panel, no hardcoded numbers. Awaiting approval.

## Outcome

- ✅ Impact: side/shoulder issue identified visually with cause
- 🧪 Tests: visual exports only
- 📁 Files: none modified
- 🔁 Next prompts: approve armhole band fit + name spacing fix
- 🧠 Reflection: rigid translation can't follow a graded curved edge

## Evaluation notes (flywheel)

- Failure modes observed: curved armhole trim treated like straight side stripe
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): fit band bbox from shoulder point to underarm in scratchpad on Large front
