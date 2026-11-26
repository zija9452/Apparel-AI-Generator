---
id: 207
title: Why agent pairing token
stage: general
date: 2026-11-24
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["agent","security","pairing-token","explainer"]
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

token q rkha tha mene is me , or ye q zruri tha ? short me

## Response snapshot

Explained the agent pairing token (Agent/main.py:276): the local agent runs Illustrator and reads/writes files on the PC, so every route except /agent/health requires a secret token. CORS only restrains browsers (not curl/other apps) and DNS rebinding can bypass origin rules, so the token is the real lock. Installer passes it to the website automatically via ?agent_token=, stored in localStorage.

## Outcome

- ✅ Impact: User understands purpose of the pairing token
- 🧪 Tests: none
- 📁 Files: none modified
- 🔁 Next prompts: none
- 🧠 Reflection: Answered briefly in user's language as requested

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): none
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
