---
id: 216
title: Test Clipped Unit Fix In Scratchpad
stage: red
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","clipping-mask","occlusion","scratch-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none (patch only in session scratchpad copy of Backend/scripts/automate_production.jsx)
tests:
 - Hunain job re-run with original code (baseline) - reproduces 2 skipped sleeves
 - Hunain job re-run with patched code - 0 warnings, all parts matched within +/-1mm
---

## Prompt

code me kese kia fix hoa ?? or pehle scratchpad me test kro , is se fix ho bhi rha he ya nhi ??

(mid-turn) mtlb k fix k bd ye single path or clipping mask dono pr chle gaa?

## Response snapshot

Patched a scratchpad copy only: (1) new _smIsSelfOrInside + _smOccludersOf breaks on the unit or any descendant of it, so a clipping-mask group no longer counts its own clip path/fill as occluders; (2) new _smClipPathOf + _smItemSubPolys measures a clipping-mask group through its clip path instead of the largest child (the rectangle). Built a runner mirroring illustrator_automation.py (open pattern.ai, bundle, $.evalFile) against copies of the Hunain job. Baseline reproduced both warnings; patched run: Large back D=103.6mm bottom anchor, Large sleeves matched (moved 4.8mm, start at corner); XL back D=101.6mm armhole-top anchor, XL sleeves matched from the cap top (moved ~47.6mm) but now start ~60mm from the underarm corner while the body unit starts at the corner - flagged for user review (pre-existing nearest-end rule). Log diff outside sleeve-match lines: none. Single-path units take the same code path as before.

## Outcome

- ✅ Impact: Fix verified on the real job; both sizes now match
- 🧪 Tests: baseline vs patched Hunain runs in scratchpad
- 📁 Files: none in repo yet
- 🔁 Next prompts: user approval to apply to Backend/scripts/automate_production.jsx; decide on XL top-anchor behaviour
- 🧠 Reflection: XL result exposes the nearest-end anchor rule picking the top when the body unit covers the underarm corner

## Evaluation notes (flywheel)

- Failure modes observed: none in the fix; possible design issue in anchor selection for XL
- Graders run and results (PASS/FAIL): baseline FAIL (2 warnings) as expected; patched PASS (0 warnings)
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): prefer the bottom anchor when the body unit covers the underarm corner (corner->unit = 0)
