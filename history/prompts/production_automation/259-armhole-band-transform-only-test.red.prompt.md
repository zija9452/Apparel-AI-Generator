---
id: 259
title: Armhole band transform-only test
stage: red
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["armhole-band","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Backend/scripts/automate_production.jsx (band section replaced with transform-only fit; NOT committed)
tests:
 - Full rerun of king_order_basketball_jersey in scratchpad; band width measured per size
---

## Prompt

scaling pr chli jaye na , or phr rotate waghera ho kr fix kr le ye , new na bne ?
(mid-turn) lgane se pehle scartchpad me test kr lo ,
(mid-turn) k ye work kr bhi rha he ya nhi ?
(follow-up) dekho ho yun k side shoulder wali ye jo he , us me scaling pr ja kr side me ho , side me lgne k bd ye dekhe k mockup jitni hi a rhi he ya nhi ? or tip mid bottom se ek jesi he mockup jitni ya nhi , nhi he to ek jesa kr do ,

## Response snapshot

Implemented transform-only fit (rotate + stretch along + width back to mockup, corners exact) and tested. Youth sizes fine (~1in), but Medium 1.02/0.79/0.60 and Large 1.02/0.72/0.44 (tip/30%/mid): a transform cannot change curve shape, so on adult armholes it fails badly - worse than redraw. Told user the repo file currently holds this untested-good version (not committed/deployed); HEAD still has the deployed shear version. Proposed hybrid: solid path -> redraw (exact), complex art -> transform then clip to exact 1in shape, plus a tip/mid/bottom width check in the log. Asked which to apply.

## Outcome

- ✅ Impact: user's proposed approach measured and shown insufficient on M/L
- 🧪 Tests: 5 sizes measured
- 📁 Files: automate_production.jsx (pending decision)
- 🔁 Next prompts: choose hybrid vs redraw
- 🧠 Reflection: should have tested in scratchpad copy before editing repo file

## Evaluation notes (flywheel)

- Failure modes observed: edited repo before scratchpad test (user asked test-first)
- Graders run and results (PASS/FAIL): FAIL on Medium/Large
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): hybrid mask test on clipped band fixture
