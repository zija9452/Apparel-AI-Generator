---
id: 212
title: How To Mark Side In Illustrator
stage: explainer
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["illustrator","side-seam","attributes-panel","note"]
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

Height scales proportionally, sides kept perfect
The same proportional height fit, and then any Front or Back artwork you marked side in the mockup is moved back onto its own side seam. A proportional fit cannot widen the design to the panel, so side-seam artwork would otherwise float in the middle. Which seam a piece belongs to is read from the mockup. The artwork is only moved sideways, never stretched or resized.
Mark it by layer name. If that name is already taken by another feature, for example an unit 1 used by armhole matching, write sidein the object's Note instead (Illustrator's Attributes panel). The name is checked first, the note second. illiustrator em side kese den , agr armhole ho to ? attribute panel kese open hota he ??

## Response snapshot

Explained in Roman Urdu: (1) normal case - Layers panel (F7) me object ke naam par double-click karke `side` likhein; (2) armhole piece - naam `unit 1` rehne dein, Window > Attributes (Ctrl+F11), panel menu > Show Options, Note box me `side` likhein, Enter; (3) Front/Back only, Height-proportional-sides mode only, `side 2` allowed. Confirmed against UploadForm.tsx:946, docs/page.tsx:103 and PHR 155.

## Outcome

- ✅ Impact: User knows how to mark side via name or Note
- 🧪 Tests: none
- 📁 Files: none
- 🔁 Next prompts: none
- 🧠 Reflection: Note field is hidden until Show Options is enabled - key gotcha

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
