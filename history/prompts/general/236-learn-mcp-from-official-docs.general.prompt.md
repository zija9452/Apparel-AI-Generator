---
id: 236
title: Learn MCP From Official Docs
stage: general
date: 2026-12-05
surface: agent
model: claude-opus-5-5
feature: none
branch: main
user: Zija Yaseen
command: none
labels: ["mcp","learning","cost","illustrator"]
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

kese hoga ye ?? pehle mjhe complete sikhao in ki official docs se , book guide he panaversity ki , or mjhe still nhi samjh a rha he , k kis trha kam kre ga ye , or claude ki cost bht zyada aye gi yr ,

(after interrupt) continiue

## Response snapshot

Taught from modelcontextprotocol.io (architecture, build-server), Panaversity "The AI Agent Factory" ch.17/18/20 and learn-mcp README, claude.com/pricing and the Help Center local-MCP article. Covered host/client/server, stdio vs Streamable HTTP, tools/resources/prompts, the discover -> tools/list -> tools/call flow, the Python MCPServer shape and claude_desktop_config.json, stdout warning. Walked through the Illustrator flow step by step with the user's existing win32com approach. Cost: local MCP server runs free on the PC; under a Claude subscription it uses plan usage limits (no per-token charge stated); API per-token only for building own app; bootcamp stack is TypeScript/Cloudflare and Pro+ is needed for Claude Code.

## Outcome

- ✅ Impact: Sourced MCP lesson + cost clarity
- 🧪 Tests: none
- 📁 Files: none
