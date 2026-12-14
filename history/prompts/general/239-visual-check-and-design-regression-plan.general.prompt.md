---
id: 239
title: Visual Check and Design Regression
stage: general
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["visual-qa","regression","history","explainer"]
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

acha bs , end me pic se dekh len ? k ek capture len mockup ka or sb ka ? or jo desin toote wo again bna len fix kr k code ? jese tm ne ye fix kia tha na ? or wo history saved hotu rhe ?

## Response snapshot

Confirmed yes, and described the loop as done this week: capture mockup + every size/piece PNG at the end (same imageCapture approach as the scratchpad capture.py), look before print; a broken design is copied into a design-cases folder (mockup, pattern, plan, notes of what broke and the fix, approved PNGs), the code is fixed and tested on a copy, then all saved cases are rerun so old designs don't break. History = that folder + PHRs + clear commit messages. Flagged that client mockups shouldn't go to a public repo. Offered to build step 1 (auto PNGs per job).

## Outcome

- ✅ Impact: Workflow agreed in principle
- 🧪 Tests: none
- 📁 Files: none
