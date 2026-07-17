# Fieldnotes

A focused, responsive research workspace for turning sources into confident decisions. This repository contains a lightweight Vite frontend with no runtime framework or backend dependency.

## Run locally

```bash
npm install
npm run dev
```

Create a production bundle with `npm run build`, then preview it using `npm run preview`.

## Included

- Responsive workspace dashboard with project progress, activity, and research guidance
- Create-project flow with keyboard shortcut (`N`), validation, and toast feedback
- Workspace search with `⌘ K` / `Ctrl K`, keyboard escape handling, and result filtering
- Light/dark theme preference persisted in `localStorage`
- Responsive navigation drawer for smaller screens
- Semantic landmarks, labels, focus states, and live status feedback
- Zero-vulnerability dependency audit at the time of setup

## Product direction

The UI is intentionally calm and editorial: the hierarchy makes the current research focus prominent, while project cards and activity provide fast context without creating noise. The static data layer is structured so it can be replaced with API calls or a local persistence adapter when a backend is introduced.
