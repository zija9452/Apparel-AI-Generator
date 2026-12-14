---
id: 237
title: AI Read Mockup First Time Right
stage: general
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["mcp","mockup-check","automation","explainer"]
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

lekin me ye bna to lun , lekin mjhe in ki zrurt nhi he , actulally hm ne customized wale hisse pr kam krna he , jese k m size ki ek jersey he , use large , xl or multiple me bnan he , code prho to us me clipping , nam number chnage , or local tags , or sizing i gyi hen  , ab issue ye he k hr design ek jesa nhi hota he , hr design alg hota he , to hr design alg hone ki wja se out put wesa nhi ata he , jesa hm chahte hen , jese is wale case me sleeve match honi thi , lekin hui hi nhi , to me chahti hun k end me ai mcp mockup read kre ya start me read kre , or usi k according hi production files bnen k ek dafa hi thk bn jayen , ye code br br change na krna pry ? is k liye hos kta he aesa , short me , with no ahllucination

## Response snapshot

Honest short answer: partly yes. Realistic: (1) start - mockup pre-check reading layers/geometry and flagging problems before the run (much of it rule-based, no AI needed); (2) AI picks the existing options per design (modes, anchors) instead of new code; (3) end - AI compares output image with mockup and flags mismatches before print. Not realistic: AI rewriting the code per design safely and automatically, or a guarantee of right-first-time; some cases (XL 145 vs 108mm) need a human decision. MCP not required; automatic per-order AI would need the API (per-token cost). Suggested starting with a no-AI pre-check.

## Outcome

- ✅ Impact: Feasibility answered without overclaiming
- 🧪 Tests: none
- 📁 Files: none
