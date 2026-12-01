---
name: "Mixr: AI Music Studio"
description: "A music studio in the browser where an AI producer helps you plan a song before you make it. I built the producer chat's front end."
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
github: "https://github.com/aalmusa/music-producer-daw"
context: "Hackathon · team of 4"
year: "2025"
featured: false
order: 6
visible: true
---

## Overview

Mixr is a music studio in the browser for people who want to make music but don't know much theory. You start by chatting with an AI producer about the song you want, and you can upload reference tracks. It works out the tempo, key and genre, then sets up a project in the studio with the tracks and instruments ready. My team of four built it over one weekend at Western's 2025 hackathon.

## What I Built

I built the front end of the producer chat, the first screen after the landing page.

- **Chat page:** the layout, with the chat in the middle and the song's details beside it, and the first version of the chat itself: suggested prompts to start from, and attaching MP3 or WAV reference tracks.
- **Live song details:** a sidebar with the song's tempo, key and genre that fills in as you chat. I connected the chat's replies to shared state, so whenever the AI updates the song plan, the sidebar updates too.
- **Key on a piano:** a keyboard under the key that lights up the notes in it, so you can see the scale without reading notation. Behind it is a lookup of every major and natural minor scale, spelled with the correct sharps and flats.
- **Landing page:** the first version, with an interactive dot-grid background.

My teammates built the studio itself (timeline, piano roll, instruments and sampler), the AI producer (Gemini through LangChain), the reference-track analysis, and AI-generated loops with ElevenLabs.
