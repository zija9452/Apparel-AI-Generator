---
id: 257
title: Armhole band constant mockup width
stage: green
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["armhole-band","side-anchor","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Backend/scripts/automate_production.jsx
tests:
 - Full rerun of job king_order_basketball_jersey (real pattern/mockup/plan) in scratchpad; band width measured per size before/after; visual compare band_1inch_compare.jpg
---

## Prompt

C:\Production\king_order_basketball_jersey\king_order_basketball_jersey\production_ready_order.ai , mene is me jo ye bnaya he , ye complete side test print me mpckup me ek jesa shoulder se ek inch tha , L me a kr uper se 1 inch sezyada or neeche se kam q hua ?
(mid-turn) jo shoulder k side wali sides hon gi , wo mockup jitni hi width len , abki ye neeche wali width jo hen wo isis trha scaling pr hireh kr sode hon gi na
(mid-turn) kia flow he , kia logic ?

## Response snapshot

Cause: shear fit carried band width through design scale (Large 1.23in at shoulder) and kept the mockup's curve (0.90in mid-armhole). New: when the band is a PathItem, its width is measured on the design (median distance armhole->inner edge), divided by design scale to get mockup width, and the band is redrawn as a constant-width offset of THIS panel's armhole edge (shoulder corner -> underarm, ends extended for clean clip). Fallback to shear fit for non-path bands. Side stripes below underarm unchanged. Rerun: all sizes ~1.00in from shoulder through mid-armhole (was 0.79-1.23). Not committed; needs backend redeploy for JSX.

## Outcome

- ✅ Impact: armhole band keeps mockup width on every size
- 🧪 Tests: full 5-size rerun, measured + visual PASS
- 📁 Files: automate_production.jsx
- 🔁 Next prompts: commit + backend deploy
- 🧠 Reflection: build trim from the target's own geometry instead of transforming the source

## Evaluation notes (flywheel)

- Failure modes observed: blank JPEG export at 100% scale; one Illustrator crash on re-export (retry worked)
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
