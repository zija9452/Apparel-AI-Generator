---
id: 244
title: Short font issue and percent question
stage: explainer
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["spacing-guard","paint-overhang","explainer"]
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

short me btao issue kia he ? and how to fix ? or ye to percent pr tha na , ye kese kharab hua , or flexible nhi he kia ye ?

## Response snapshot

Floor is 25% of measured overhang - the percent is fine, but the overhang it multiplies is measured on only the first 2 letters and came out ~40pt instead of ~17pt for Ch/Gu/Gr/He. 25% of a wrong number is wrong, so guard pushed kerning 60->~290 and the name then shrank. It is flexible (measures, not hardcoded) but trusts one bad reading. Fix: measure all pairs, take the smallest overhang.

## Outcome

- ✅ Impact: user-facing short explanation
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: approve fix in measurePaintOverhang
- 🧠 Reflection: percent-based rule is only as good as its input

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): min overhang across pairs
