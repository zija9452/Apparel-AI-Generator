---
id: 243
title: King order name font and side diagnosis
stage: explainer
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["spacing-guard","kerning","paint-overhang","side-anchor","height_sides"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - (read) E:/King Order/King_Jersey_Order/debug_log.txt
 - (read) E:/King Order/King_Jersey_Order/production_plan.json
 - (read) Backend/scripts/automate_production.jsx (measurePaintOverhang ~10522, applyTextSpacing ~10684, anchorSideGraphicsToSeam ~5800)
tests:
 - none (diagnosis only; .ai saved without PDF content so it could not be rendered)
---

## Prompt

"E:\King Order\King_Jersey_Order\production_ready_order.ai" is me ye font q kharab krrha he , is ka prho , or side bhi ? baray sizes me ?

## Response snapshot

Font: spacing guard's measurePaintOverhang probes only the FIRST TWO letters of the new name. Overhang came out ~17pt for "Ga"/"Pa" (Garcia, Padon - fine) but ~39-45pt for "Ch","Gu","Gr","He" (Chamblee, Gullo, Granzella, Hernandez). Inflated overhang -> painted gaps read as -24..-28pt -> guard pushed kerning 60 -> 236..307 per pair (letters spread apart) -> name exceeded 1.5x placeholder -> shrunk to 78-88%. Same font, so real overhang is one constant; pair-dependent reading is the bug.
Side: height_sides mode scales design uniformly by height; mockup is YM (aspect 0.769), M/L panels are wider (0.787/0.794), so sides are pushed outward 7.5/10.5mm and down 15.9/19.6mm while the rest of the design stays put. Could not confirm visually (no PDF content); asked user for screenshot of what is wrong on the side.
Proposed fix (awaiting approval): measure overhang on several pairs / placeholder and take the minimum (or median) instead of first pair of the value.

## Outcome

- ✅ Impact: root cause of name spreading identified from log + code
- 🧪 Tests: none run
- 📁 Files: none modified
- 🔁 Next prompts: approve overhang fix; send screenshot of side problem in M/L
- 🧠 Reflection: overhang probe must be independent of which letters the name starts with

## Evaluation notes (flywheel)

- Failure modes observed: pair-dependent overhang measurement; .ai saved without PDF compat blocks visual verification
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): overhang = min over all adjacent pairs of the value (and placeholder)
