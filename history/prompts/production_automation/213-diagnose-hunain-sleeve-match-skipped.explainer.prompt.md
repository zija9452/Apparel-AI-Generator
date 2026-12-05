---
id: 213
title: Diagnose Hunain Sleeve Match Skipped
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["sleeve-match","armhole","side-anchor","debug-log"]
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

Side sleeve matching skipped on 2 parts

These parts were rendered without matching, so please check them manually before printing.

•
Large Large Short Sleeve: no body target available for this size (Back missing, corners undetected, or no armhole-match units found) - rendered without matching
•
XL XL Short Sleeve: no body target available for this size (Back missing, corners undetected, or no armhole-match units found) - rendered without matching
Full details are inside the ZIP: sleeve_match_warnings.txt and debug_log.txt.

C:\Production\Hunain\Hunain\debug_log.txt isi folder me is ki files bhi hen or mockup bhi ,  btao ye error q aya he , or match q nhi hua he ?

## Response snapshot

Diagnosed from debug_log.txt: the Back is measured (corners found, -7mm offset seam built), but the only right-side armhole unit, 'unit right 1', "does not reach the armhole edge" (smMeasureBodyD, automate_production.jsx:7459) for both L and XL, so no body D was stored and both sleeves had no target. Supporting line: "SIDE-PANEL FIX: no side-seam artwork found at the underarm". 'unit right 1' is also tagged side (side-anchored 10.2mm / 16.3mm). Likely cause: the unit sits on the side seam below the underarm and never crosses the armhole seam line. Fix: make the artwork that actually crosses the armhole its own unit (same name on the sleeve), or drop the unit tag if it is purely side-seam art. The mockup was not in the folder (only output .ai), so geometry was not visually confirmed.

## Outcome

- ✅ Impact: Root cause located to the Back unit not touching the armhole seam line
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: user to share mockup or confirm unit geometry
- 🧠 Reflection: the warning text "Back missing, corners undetected, or no units" hides the real reason; the log line for the unit is the decisive one

## Evaluation notes (flywheel)

- Failure modes observed: user-facing warning is generic; could name the actual cause (unit does not reach armhole edge)
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): pass the body-side reason through to the sleeve warning
