---
id: 211
title: Token saved in another site
stage: general
date: 2026-11-24
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["agent","pairing-token","cors","security","explainer"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none
tests:
 - Earlier: CORS preflight from https://jns-apparel.vercel.app -> 200 allowed
---

## Prompt

mtlb yhi pass kisi or site k browser me saved krwayen tb use bhi access he ?

## Response snapshot

No for another website in a browser: the X-Agent-Token header forces a CORS preflight, and the agent only allows our own origins (Agent/main.py:235-273), so the browser blocks the request even with the right token. Yes for a non-browser program on the same PC (curl/script) that has the token, since CORS does not apply there; but the agent listens only on 127.0.0.1, so it must already be on that PC. Two locks: CORS = which site, token = which caller. (Interrupted a pending UI redesign of AgentStatus.tsx; not started.)

## Outcome

- ✅ Impact: Clarified token + CORS layering
- 🧪 Tests: none new
- 📁 Files: none modified
- 🔁 Next prompts: resume AgentStatus UI redesign if user wants
- 🧠 Reflection: none

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): none
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
