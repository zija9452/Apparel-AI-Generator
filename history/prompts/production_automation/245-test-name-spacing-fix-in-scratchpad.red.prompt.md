---
id: 245
title: Test name spacing fix in scratchpad
stage: red
date: 2026-12-14
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: Zija Yaseen
command: none
labels: ["spacing-guard","paint-overhang","warp","illustrator-test"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - (scratchpad) test_overhang.jsx, probe2.jsx, test_fix.jsx, compare.jpg
 - (read) E:/King Order/Ai.ai (mockup, closed without saving)
tests:
 - Illustrator CC2015 run of original measurePaintOverhang/measureGlyphInkGaps/applyTextSpacing vs patched variant on 7 names
---

## Prompt

mockup read kro , or scratchpad me test kro k kia yhi fix he ?
(mid-turn) hr cheez pr flexible rhe , hr letter k hr font pr
(mid-turn) designer ki kia ghlti he ?

## Response snapshot

Mockup Ai.ai: NAME placeholder 'BIGKID', font Blocktastic 161.6pt, hand-kern 60 on one gap, arc/warp look. Probe: per-pair "overhang" ranged 15.9-47.7pt; single-letter visible-minus-ink ~48-55pt (letter 'a' 0). Designer's own placeholder ink gaps 6.8-19.8pt, so the old guard flagged the approved mockup itself (BIGKID 60->227). "Min over pairs" fix was insufficient. Working fix: guard never demands a larger ink gap than the smallest ink gap in the designer's own placeholder (measured live, font-agnostic, overhang cancels out). Result: all names keep kerning 60; Chamblee 100%, Granzella 97%, Hernandez 90% instead of 88/82/78% with spread letters. Visual compare.jpg confirms OLD "CHA MBL E E" vs NEW "CHAMBLEE". Designer made no mistake.

## Outcome

- ✅ Impact: fix validated in Illustrator on the real mockup
- 🧪 Tests: 7 names old vs new, visual + log
- 📁 Files: none in repo modified yet
- 🔁 Next prompts: approve applying the fix to Backend/scripts/automate_production.jsx
- 🧠 Reflection: overhang measured via visibleBounds is polluted by appearance effects (warp); comparing ink-to-ink against the placeholder avoids needing it

## Evaluation notes (flywheel)

- Failure modes observed: guard treats designer-intended overlap as collision
- Graders run and results (PASS/FAIL): visual compare PASS for new variant
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): re-run a numbers job (77/78) to confirm keyline guard still fires
