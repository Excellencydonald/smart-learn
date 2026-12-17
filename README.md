# SMART LEARN

A phone-friendly, installable learning platform starter built with React, TypeScript and Vite.

## Included in this first build
- Responsive student dashboard with dark and light themes.
- Department, class and subject selection for Primary, JSS and SSS.
- Add/remove selected subjects; selections are saved in the browser.
- Starter programmed study helper (not yet a live AI service).
- Spelling Bee practice with browser text-to-speech.
- Simple offline study planner.
- PWA manifest, icon and service worker for install/offline app-shell support.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.

## Deploy to Vercel
Import this GitHub repository in Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Important
This is the first working foundation, not the entire planned SMART LEARN platform. Lesson-note content library, full quiz/CBT engine, teacher/admin portals, verified curriculum content, cloud sync and live AI services still need separate implementation and testing. User records in this version are stored locally in the browser and do not sync between devices. The sample subject catalogue is editable and should be checked against each school's curriculum.

No API keys are included. Never put private API keys in frontend code.
