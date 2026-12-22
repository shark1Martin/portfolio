---
name: "AI Desktop Assistant"
description: "A Windows agent that does computer tasks from plain-English requests. It shows you every file change before making it, checks its own work, and can undo a run."
stack: ["Python", "Claude API", "Gemini API", "FastAPI", "Playwright", "pytest"]
context: "Personal project · solo"
github: "https://github.com/shark1Martin/ai-overlay"
year: "2026"
featured: false
order: 4
visible: true
image:
  src: "/projects/ai-desktop-assistant/approval.jpg"
  width: 1600
  height: 1000
  alt: "The assistant's chat, with a plan to rename three folders waiting for approval"
  caption: "A rename waiting for approval. This is the real app on a sample folder, with the model's replies scripted by its test suite."
  card: "/projects/ai-desktop-assistant/approval-card.jpg"
---

## Overview

You ask for something in plain English and the agent does it: running PowerShell, handling files, driving a browser, or typing and clicking in other apps. The hard part is letting a language model do that on a real computer safely, so most of the design is about limits.

## Keeping it safe

- **Dry run first:** file changes are shown as a before-and-after plan, and the agent stops until you approve it.
- **Undo:** every change is written to a journal, and one click reverses the last run. Deleted files move to a trash folder and are never removed for good.
- **Scope checks:** Windows and program folders are off limits unless you allow that one action.
- **Enforced on the server:** the checks live in the tools themselves, so getting around the web page doesn't get around them.

## How it works

- **Most reliable route first:** it scripts a task if it can, uses the browser through Playwright if it can't, and clicks on screen coordinates only as a last resort.
- **It checks the result:** after acting, it looks again before saying it's done.
- **Switching models mid-task:** if one provider hits its quota, the next takes over with the whole conversation. The order is Claude, Gemini, Groq, then any OpenAI-compatible model.
- **Routines:** repeated actions run on a schedule you've approved, with no model calls while they run.

## Why I rebuilt it

The first version was a screen overlay in Tauri and React that worked by looking at the screen and clicking. That was fragile and hard to make safe. I started again in Python with scripts first, clicks last, and approval built in.

## Testing

The end-to-end tests script only the model's replies. The agent loop, approvals, journal, undo and web endpoints all run for real against a temporary folder.
