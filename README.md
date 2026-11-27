# Portfolio

Personal portfolio site with two designs that swap on the 1st of every month.

## Stack

- [Astro](https://astro.build) — static site framework
- [Tailwind CSS](https://tailwindcss.com) — utility-first styling
- Fonts from Google Fonts: Inter + Space Grotesk (light design), IBM Plex Sans + IBM Plex Mono (retro design)

## Monthly designs

The site has two designs built from the same content:

- **Light**: white, Space Grotesk headings, rounded cards, red accent.
- **Retro**: dark, monospace, terminal-style log panel, amber accent.

A small inline script in `src/layouts/Layout.astro` picks one from the visitor's date
(Jan, Mar, May, Jul, Sep, Nov → light; the other months → retro) and sets
`data-theme` on `<html>` before the page paints. No server or rebuild is needed.
Add `?theme=light` or `?theme=retro` to preview either one (kept for the rest of the
visit), and `?theme=auto` to go back to this month's design.

Colours, fonts and radii are CSS variables in `src/styles/global.css`, redefined
under `[data-theme='light']` and `[data-theme='retro']`, so the Tailwind classes follow
the active design. Markup that only one design uses carries `light-only` or
`retro-only`. `/method` and `/mythos` keep the original dark design
(`monthlyTheme={false}`).

## Resume page

`/resume` shows the resume in a Modern or Traditional layout, with a print / save-as-PDF
button. Link to a layout directly with `/resume?layout=traditional`. The content is in
`src/data/resume.ts`. The layouts and tab switcher are adapted from
[Letter](https://github.com/riceball-tw/letter) by riceball-tw (MIT License, see
`src/components/resume/LETTER-LICENSE.txt`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Customizing Content

All content lives directly in the component files — no CMS, no config files to hunt down.

| Section    | File                                        |
| ---------- | ------------------------------------------- |
| Hero       | `src/components/Hero.astro`                 |
| Projects   | `src/content/projects/*.md` (one per project) |
| Experience | `src/components/Experience.astro`           |
| Club Work  | `src/components/ClubWork.astro`             |
| Contact    | `src/components/Contact.astro`              |
| Nav        | `src/components/Nav.astro`                  |
| Resume     | `src/data/resume.ts`                        |

Each component has a clearly marked data block at the top. Both designs read the same
data, so each change shows up in both.

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Supabase-backed pages

A couple of unlisted pages use [Supabase](https://supabase.com) as a
backend, called directly from the browser (no server needed, so it still
works on static GitHub Pages hosting). Setup notes are kept out of this
public README — see local notes if you have them, or ask.

Both need `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY` set in `.env`
locally and as repository secrets for the deploy workflow (same pattern as
`PUBLIC_GA_MEASUREMENT_ID`), plus their respective SQL setup script run once
in the Supabase SQL editor. The `supabase-keepalive.yml` workflow pings the
database every 3 days so the free-tier project doesn't auto-pause.
