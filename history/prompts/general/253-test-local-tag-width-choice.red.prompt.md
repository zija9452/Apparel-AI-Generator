---
id: 253
title: Test local tag width choice
stage: red
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["local-tag","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - (scratchpad) tagtest/make_mockup.jsx, tagtest/mockup_tag.ai, tagtest/{default,small}/*, tagtest/measure.jsx
tests:
 - Real bundle run, YM + Large fronts, plan without inch fields (default) and with adult 2.5 / youth 2.2; final clip box measured in output .ai
---

## Prompt

ok , ek test bhi chl skta he kia ??

## Response snapshot

No local-tag mockup on the machine, so built one in scratchpad (copy of King mockup + LOCAL TAG group: 2in clipped box, border, SIZE text). Ran two jobs through the real script. Measured final box: default -> Large 3in, YM 2.5in; chosen -> Large 2.5in, YM 2.2in. SIZE letter set to L / YM. Frontend radio UI not clicked in a browser.

## Outcome

- ✅ Impact: local tag width choice verified end to end in Illustrator
- 🧪 Tests: 4/4 widths correct
- 📁 Files: none in repo
- 🔁 Next prompts: commit
- 🧠 Reflection: synthetic fixture was enough to prove the width path

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): click-test the form in browser
