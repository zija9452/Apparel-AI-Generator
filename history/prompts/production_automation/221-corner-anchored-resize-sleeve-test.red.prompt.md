---
id: 221
title: Corner Anchored Resize Sleeve Test
stage: red
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","resize","corner-anchor","scratch-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none (scratchpad patched3.jsx only)
tests:
 - Hunain job, auto mode, patched3 - Large matched 103.6mm (rescue 5mm out), XL matched 145.4mm (rescue 13mm out, +38.2% resize about corner); both corner->unit 0mm; visual PASS
---

## Prompt

ye tm sleeve pr kis trha naap rhe ho ? agr left right move ho , to resize me bara kr do , is trha thk aye ga na wo ? test kro

## Response snapshot

Explained sleeve D (chord from the sleeve's underarm corner along the -7mm cap seam line to the unit's colour edge). Found why resize misbehaved: scaleRounds anchored at the unit's bounding-box top-centre (a 698mm clipped group far above the cap), and sliding let the unit leave the corner so D was read off its entry edge. Scratch patch (patched3.jsx, on top of the repo code): body target carries startIn; sleeve solve treats "unit no longer covers its corner" as invalid when the body unit starts at the corner; corner-anchored targets resize about the corner. Result in auto mode: Large and XL both matched, both start at the corner, XL enlarged 38.2%; captures look like the mockup. Remaining: small black slivers at the sleeve's outer cap corners; XL hexagons ~38% larger than the body's. Not yet applied to the repo.

## Outcome

- ✅ Impact: User's slide-then-enlarge idea works for both sizes in auto mode
- 🧪 Tests: 1 scratch run + captures (scratchpad/cap/auto3_*.png)
- 📁 Files: none in repo yet
- 🔁 Next prompts: approval to apply; optional regression run on another job
- 🧠 Reflection: resize anchor choice was the hidden cause of the 41% shrink

## Evaluation notes (flywheel)

- Failure modes observed: none in this run
- Graders run and results (PASS/FAIL): visual PASS Large and XL
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): regression on full_btn / jns_round_neck_jersey jobs
