---
id: 218
title: Test Resize Mode And Bottom Anchor Rule
stage: red
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","resize","anchor-rule","scratch-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none (scratchpad patched2.jsx only)
tests:
 - Hunain + clip fix, mode resize - both sizes FAIL (resized 41%, off 38-50mm)
 - Hunain + clip fix + bottom-anchor rule, mode horizontal - Large PASS (0mm at corner), XL FAIL (target 145.4mm, sleeve unit 108mm, off 80mm)
 - Hunain + clip fix + bottom-anchor rule, mode resize - both FAIL (resized 41%)
---

## Prompt

is ko resize pr kr do na , left right work nhi krrha he to ? nhi ??jb hm frontedn se option dety hen match ka ?

(earlier mid-turn) sleeve is rha se ghlt match pr gyi hen , ye error kia he ?

## Response snapshot

The frontend already has "Resize only" (sleeve_match_mode=resize); this job used horizontal. Tested in scratchpad: resize makes both sizes worse (units shrunk 41%, 38-50mm off). Added a bottom-anchor rule (unit covering the underarm corner is measured from the corner): Large perfect; XL body unit covers 145.4mm of the armhole (side-anchor pushed it 16.3mm onto the seam, so its taper rides higher) while the sleeve unit is only ~108mm, so neither sliding nor the current resize can match it. Asked the user how XL should behave.

## Outcome

- ✅ Impact: Resize ruled out; XL root cause identified as body/sleeve coverage mismatch from side-anchoring
- 🧪 Tests: 3 scratch runs (see tests)
- 📁 Files: none in repo
- 🔁 Next prompts: user decision on XL (match body to mockup ratio vs stretch sleeve unit)
- 🧠 Reflection: resize mode always clamps at 41% on these clipped units - separate defect worth investigating

## Evaluation notes (flywheel)

- Failure modes observed: resize solver clamps; XL target unreachable by design
- Graders run and results (PASS/FAIL): see tests
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): measure the mockup's own body/sleeve D and preserve that relationship per size
