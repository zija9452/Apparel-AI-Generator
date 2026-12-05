---
id: 217
title: Review Fix Output Sleeves Vs Mockup
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","anchor-rule","visual-review"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none
tests:
 - imageCapture of mockup ss/back, base and fix Large ss/back (scratchpad/cap)
---

## Prompt

rule ye ho k jo pehli sleeve jese li he distance wese hi baki us ki wese hi lo , or lekin is me xl kharab kia or large bhi , ye dekho C:\Users\Administrator\Pictures\Capture.PNG

(mid-turn) kia error he ??

## Response snapshot

Explained the errors were only the capture script (resolution 30 < Illustrator minimum 72). Captured mockup, baseline and fix sleeves/backs. Findings: mockup sleeve orange units reach the sleeve's outer edges and the underarm corners; Large output (both baseline and fix) has black wedges at the sleeve's outer underarm edges because height-proportional scaling makes the sleeve panel wider than the design and sleeve units are not side-anchored (fix made it slightly smaller, did not cause it). XL fix matched from the armhole top and moved units ~47.6mm inward, so the orange is wider than the mockup and starts ~60mm from the corner. Asked the user to confirm what "pehli sleeve" rule means before changing anything.

## Outcome

- ✅ Impact: Visual comparison done; rule ambiguity surfaced
- 🧪 Tests: visual captures only
- 📁 Files: none in repo
- 🔁 Next prompts: user's answer on anchor rule and sleeve outer-edge handling
- 🧠 Reflection: the Large black wedges predate the fix; must separate that from the anchor issue

## Evaluation notes (flywheel)

- Failure modes observed: ambiguous rule wording
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): use the mockup's own sleeve anchor (bottom when it covers the corner) for every size
