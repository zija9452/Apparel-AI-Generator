---
id: 258
title: Armhole band non-solid designs
stage: explainer
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["armhole-band","clipping","design-question"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none
tests:
 - none
---

## Prompt

patti bnati q he ? abhi ye solid he , bd me koi clip hua to ? tb issue ayega , multiple diff design hue to ?

## Response snapshot

Explained: redraw only runs when the band is a single plain PathItem (solid/gradient fill kept). Group, clipped group, multi-piece or pattern artwork is NOT redrawn - it falls back to the earlier shear corner fit, which keeps the artwork but has no 1in guarantee. Proposed general fix: keep the designer's artwork untouched (corner fit), and use the 1in armhole-offset shape as a clipping mask over it - works for solid, clipped, multi-design bands. Asked approval.

## Outcome

- ✅ Impact: limitation surfaced honestly with proposal
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: approve mask approach
- 🧠 Reflection: redrawing artwork only works for flat shapes; masking generalises

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): mask approach on a clipped/striped band fixture
