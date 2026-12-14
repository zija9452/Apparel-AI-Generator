---
id: 226
title: WhatsApp Designer Checklist Text
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["designer-guide","mockup-layer-names","armhole-match"]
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

is me kis pr check krna he btana ?? me direct designer ko wo forward kr dun ? or layers mockup k nam bhi de do

(after interrupt) nhi me wtsp pr krun gi , to text hi de do

## Response snapshot

Gave paste-ready WhatsApp text in Roman Urdu: mockup layer/group names taken from the Hunain mockup (front, back, ss, neck, Placket, basepath, armhole match, unit left 1 / unit right 1, Note Side Left / Side Right, remove), what to tick on the form (Armhole matching + Left/right move + Resize), and what to check in the output (sleeve design starts at the underarm corner, meets the body at the seam, no "sleeve matching skipped" warning, XL hexagons may be larger). Noted that an empty Claude Doc had been created before the interrupt.

## Outcome

- ✅ Impact: Designer-ready checklist delivered as plain text
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: designer feedback
- 🧠 Reflection: user preferred chat text over a doc

## Evaluation notes (flywheel)

- Failure modes observed: created a doc before confirming the delivery channel
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): ask the channel first when the request says "forward"
