---
id: 238
title: Preflight Not Enough New Designs
stage: general
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["preflight","regression","visual-qa","explainer"]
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

lekin is me already pre flight lga hua he , lekin wo enooough nhi he , ch design new aty hen , kia krna chahiye ?

## Response snapshot

Read the existing pre-flights in Backend/services/illustrator_automation.py (~1922-2137: font, center/pattern/side-seam/local-tag/armhole/hoodie/hood, pattern-piece). They check that named objects EXIST (e.g. _mockup_has_armhole_match_objects at line 623 only looks for an 'armhole match' group with a 'unit...' child), not whether the feature will WORK. Hunain passed it yet failed. Recommended 3 things: (1) feasibility dry-run using the JSX's own measurements per size before full render (e.g. XL 145 vs 108mm), (2) a per-size PNG preview next to the mockup for approval before print, (3) a regression library of every design that broke, rerun on each code change (like the existing size test suite in Backend/scripts/tests). Code will still change for new design types, but less often and safely.

## Outcome

- ✅ Impact: Grounded next-step recommendation
- 🧪 Tests: none
- 📁 Files: none
