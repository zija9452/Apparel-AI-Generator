---
id: 208
title: Folder rename vs pairing failure
stage: general
date: 2026-11-24
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["agent","pairing-token","debug","rename"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - none
tests:
 - GET http://127.0.0.1:8765/agent/health without token -> paired:false (expected)
 - GET /agent/health with token from %LOCALAPPDATA%\AIApparelAgent\agent_token.txt -> paired:true
 - CORS preflight from https://jns-apparel.vercel.app -> 200, origin allowed
---

## Prompt

jb hm ne change kia he apna agent ka folder name to is pr effect pra hoga , jo k pair nhi ho rhi he ??

## Response snapshot

No - the rename (AIApparelAgent -> DesigningSoftware) only changed the zip/folder name; the token lives at %LOCALAPPDATA%\AIApparelAgent\agent_token.txt (Agent/main.py:290, install-agent.ps1:63), independent of folder name. Verified on this PC: agent v0.7.7 running on 8765, accepts the token, CORS allows jns-apparel.vercel.app. So the problem is browser side (token missing from that browser/origin's localStorage). Fix: run install-agent.ps1 -ShowToken and paste, or open the ?agent_token= pair URL. Also found: agent running from old Downloads\AIApparelAgent folder and "AI Apparel Agent" scheduled task not registered, so it won't auto-start after reboot - rerun install-agent.ps1 from the new folder.

## Outcome

- ✅ Impact: Ruled out folder rename; localized issue to browser pairing
- 🧪 Tests: health + token + CORS probes passed
- 📁 Files: none modified
- 🔁 Next prompts: re-pair browser; reinstall from DesigningSoftware folder
- 🧠 Reflection: localStorage is per-origin and per-browser

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): none
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
