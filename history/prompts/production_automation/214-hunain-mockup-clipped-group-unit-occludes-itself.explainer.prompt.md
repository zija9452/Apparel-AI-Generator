---
id: 214
title: Hunain Mockup Clipped Group Unit Occludes Itself
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","armhole","occlusion","clipping-mask","mockup"]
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

tm is ka mockup bhi dekh lo , isi folder me he , or issue btao ?

## Response snapshot

Mockup found at C:\Production\Hunain\mockup.ai. Dumped it and the output .ai read-only via Illustrator COM. Back 'unit right 1' is a CLIPPED GroupItem (clip path wedge + 197.7x698mm rectangle), note 'Side Right'. Geometry: in both mockup and Large-back output the visible wedge covers the armhole -7mm seam line from the underarm up to ~90mm, so the art does reach the armhole. Root cause is in code: _smOccludersOf (automate_production.jsx:6736) only stops when zOrder[i] === item, but zOrder holds only Path/CompoundPath leaves, so a GroupItem unit never matches; its own clip path and rectangle (both filled, both overlapping) are counted as occluders, _smVisibleInAny is false everywhere, _smMeasureFromSA returns covered=false, _smMeasureUnitD returns null -> "does not reach the armhole edge". Secondary: _smPolysOf on a clipped group samples the largest child (the rectangle), not the clip shape, so D would be wrong even after the occlusion fix. Workaround: release the clipping mask and make each unit a single path (Pathfinder Intersect / Crop) on back and sleeve, keep the name and Note. Offered a code fix (skip the unit's own descendants as occluders; use the clip path for a clipped group).

## Outcome

- ✅ Impact: Real root cause found: code bug with clipped-group units, not the mockup geometry
- 🧪 Tests: none (diagnosis from read-only Illustrator dumps and code reading)
- 📁 Files: none changed; scratch scripts in session scratchpad
- 🔁 Next prompts: user decides on code fix vs mockup workaround
- 🧠 Reflection: the earlier diagnosis (unit sits below the underarm) was wrong; geometry dump disproved it

## Evaluation notes (flywheel)

- Failure modes observed: prior turn guessed geometry from logs; corrected after inspecting the mockup
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): in _smOccludersOf, break on any zOrder entry that is the unit or a descendant of it
