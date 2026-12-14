---
id: 227
title: Name Letter Gap HIFZA vs BROWN
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["personalization","name-text","tracking","kerning"]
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

"C:\Users\Administrator\Downloads\WhatsApp Image 2026-12-05 at 11.17.11 AM.jpeg" , aesa case a skta he k ?? hm ne ye brown wala dia , or us ne jb hifza likha to itna gap q kr dia ?? code se pta chl skta he k q hua hoga aesa ?

(after interrupt) is ka log nhi he , bs yhi he na

## Response snapshot

From code only (no log/mockup for that job): name replacement (automate_production.jsx ~11021-11200, applyTextSpacing ~10684) saves the mockup text's size, font, tracking (from its FIRST character only) and per-gap manual kerning, sets the new contents, re-applies them (kerning gap i -> gap i, last value repeated), and only ever SHRINKS (fit up to 1.5x placeholder width). The code never adds spacing, so the wide gaps most likely come from the mockup text's own settings: (1) high tracking on BROWN visually cancelled by negative per-pair kerning - tracking carries over fully, the pair kerning does not fit a different word; (2) type-on-path / arch with Justify All spreading letters over the path; (3) different tracking on the first letter vs the rest. Asked for the mockup .ai to confirm in a minute.

## Outcome

- ✅ Impact: Likely causes narrowed using code
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: user sends the mockup .ai
- 🧠 Reflection: cannot confirm without the mockup text's attributes

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): dump the mockup name TextFrame's tracking, kerning and kind (point/path/area)
