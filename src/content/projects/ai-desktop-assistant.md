---
name: "AI Desktop Assistant"
description: "A Windows desktop agent that completes tasks from plain-English requests and verifies the result before reporting back."
stack: ["Python", "Gemini API", "FastAPI", "Playwright", "pytest"]
context: "Personal project · solo"
github: "https://github.com/shark1Martin/ai-overlay"
year: "2026"
featured: false
order: 3
visible: true
---

## Overview

A desktop agent for Windows. You ask for something in plain English, and it does the work itself: typing, clicking, running PowerShell, handling files and automating the browser. Before it reports back, it checks that the task actually worked.

## What I Built

- The agent loop, which plans each step, acts on the desktop and verifies the result before replying.
- A FastAPI web UI with live streaming over server-sent events (SSE).
- An approval-gated routines engine for repeating tasks.
- An end-to-end test suite in pytest.
