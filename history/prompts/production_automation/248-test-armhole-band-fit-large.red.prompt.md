---
id: 248
title: Test armhole band fit on Large
stage: red
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["armhole-band","side-anchor","side-panel-fix","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - (scratchpad) inspect_side.jsx, inspect_order.jsx, test_band.jsx, test_band2.jsx, test_band3.jsx, band_compare.jpg
 - (read) E:/King Order/Ai.ai, E:/King Order/King_Jersey_Order/production_ready_order.ai (both closed without saving)
tests:
 - Large Front: fit armhole band (PathItem 'Side Right'/'Side Left') with shoulder/underarm corner mapping; S and U error 0,0 both sides; visual compare vs YM
---

## Prompt

ye issue tha k scaling pr ye move nhi krte center me reh jaty hen , phr mene in ko nam side de dia , lekin ab baray sizes me issue krrhe hen , , ok ye fix test kro ,
(mid-turn) ye bhi flexible he na ??

## Response snapshot

Mockup has two 'Side' items per seam: PathItem (armhole band, shoulder->underarm) and GroupItem (stripes, underarm->hem). Both were moved rigidly. Tested fix on Large Front: band keeps the design's uniform scale for thickness (121.9%), height stretched to this panel's shoulder->underarm (108.6%), sheared so the shoulder corner and underarm corner both land exactly on the panel's own corners (error 0,0). Corners are read from the pattern outline's anchor points per size - no hardcoded numbers. First attempt with bbox stretch made the band 182% thick - rejected. Illustrator quirk found: coordinates of a non-active doc are reported in the active doc's frame - must activate doc before reading. Not yet tested on YS/YL/M; stripes unchanged.

## Outcome

- ✅ Impact: armhole band fit validated visually on Large
- 🧪 Tests: Large Front only
- 📁 Files: none in repo modified
- 🔁 Next prompts: approve applying band fit + name spacing fix to automate_production.jsx and test all sizes
- 🧠 Reflection: curved trims need anchor-to-anchor mapping, not translation

## Evaluation notes (flywheel)

- Failure modes observed: bbox stretch thickens band; variable shadowing in ES3 loop
- Graders run and results (PASS/FAIL): visual PASS on Large
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): run real pipeline on all sizes with both fixes
