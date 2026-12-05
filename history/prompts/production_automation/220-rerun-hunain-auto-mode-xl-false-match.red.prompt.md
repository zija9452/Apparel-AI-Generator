---
id: 220
title: Rerun Hunain Auto Mode XL False Match
stage: red
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","auto-mode","false-positive","side-anchor"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none (ran repo Backend/scripts/automate_production.jsx against scratch copy)
tests:
 - Hunain job, sleeve_match_mode=auto, repo code - log "all matched"; visual: Large PASS, XL FAIL
---

## Prompt

again chlao , auto pr , or result btao ,

## Response snapshot

Ran the Hunain job (scratch copy, plan mode=auto) with the repo code. Log: Large matched at 103.8mm, moved 4.8mm, corner->unit 0mm; XL matched at 145mm but moved 78mm and resized 41%, corner->unit 145mm, length 64mm; "all applicable parts matched". Captures show Large correct, XL sleeve units shrunk and floating near the cap top - a false match: the solver satisfied D with the unit's START edge (firstBoundary counts entry as well as exit). XL back capture shows the side-anchored unit running nearly the whole armhole, the upstream cause. Proposed: (1) when the body unit starts at the corner, require the sleeve unit to start at the corner too (else warn); (2) fix side-anchor so armhole units do not climb the armhole on wider sizes.

## Outcome

- ✅ Impact: Exposed a false "matched" for XL in auto mode
- 🧪 Tests: 1 scratch run + captures (scratchpad/cap/auto_*.png)
- 📁 Files: none
- 🔁 Next prompts: user decision on the two proposals
- 🧠 Reflection: log "all matched" is not proof; visual check caught it

## Evaluation notes (flywheel)

- Failure modes observed: false-positive match via entry boundary; resize clamps at 41%
- Graders run and results (PASS/FAIL): Large PASS, XL FAIL (visual)
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): reject a sleeve solution whose corner->unit differs from the body's corner->unit
