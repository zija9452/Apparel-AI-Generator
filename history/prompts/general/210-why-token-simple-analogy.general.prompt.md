---
id: 210
title: Why token simple analogy
stage: general
date: 2026-11-24
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["agent","pairing-token","security","explainer"]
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

lekin he q ? samjh nhi aya he

## Response snapshot

Re-explained with a simple example: any website opened in the browser can send requests to http://localhost:8765, so without the token a random malicious site could command the agent (run Illustrator, read/write files). The token proves the request comes from our own website, since only our site has it saved. Analogy: agent = guard at the door, token = password only our website knows.

## Outcome

- ✅ Impact: Simpler explanation of why the token exists
- 🧪 Tests: none
- 📁 Files: none modified
- 🔁 Next prompts: none
- 🧠 Reflection: earlier answers were too technical

## Evaluation notes (flywheel)

- Failure modes observed: over-technical explanation
- Graders run and results (PASS/FAIL): none
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): lead with a concrete example
