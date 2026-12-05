---
id: 215
title: Short Explain Clipped Unit Bug
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","clipping-mask","explainer"]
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

mjhe samjh nhi aya he , issue kia he ?? short me ??

## Response snapshot

Short Roman Urdu explanation: mockup design is correct; the units are clipping-mask groups, and the code mistakes the unit's own clip path and rectangle for something covering it, so it thinks the unit is hidden and skips matching. Quick fix: release clipping mask + Pathfinder Intersect so each unit is one path. Permanent fix: code change, offered.

## Outcome

- ✅ Impact: User given a plain short explanation
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: user to choose mockup workaround or code fix
- 🧠 Reflection: previous answer was too technical for the user

## Evaluation notes (flywheel)

- Failure modes observed: over-technical explanation
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): lead with a 2-line plain answer
