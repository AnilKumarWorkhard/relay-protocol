# RELAY/PROTOCOL

**Two minds. One mission. One signal gets through.**

> **Repository sync in progress:** the local build is tested, but the GitHub repository is not yet a runnable clone. The main UI files (`index.html`, `styles.css`, and `src/app.js`) still need to be published. Do not clone and run this repository until that sync is complete. The complete tested project ZIP is available in the ChatGPT conversation.

Relay Protocol is an original, offline-first cooperative communication mini-game designed for a live esports event booth. One player (the Caller) sees a hidden route. The other (the Operator) sees a randomized signal board. The Caller must describe the route clearly; the Operator must select each signal in the correct order before the 60-second mission clock expires.

This concept intentionally avoids the crowded event-game patterns already visible in the current Cloud9 submission gallery: aim trainers, pure reaction tests, time-management booth queues, multi-game arcades and shot-calling decision games.

## Current build

- Three escalating phases: Calibrate, Interference and Blackout.
- Duo Relay mode for two players sharing one display, with role swaps after each phase.
- Solo Training mode with a short memory window before the route is hidden.
- Randomized signal boards and routes, deterministic scoring, speed bonus, mismatch penalties and streak multiplier.
- 60-second run, instant replay and post-run performance report.
- Local top-five leaderboard (browser storage only; no account and no network calls).
- Downloadable result card for each completed run.
- Full-screen spectator view, keyboard shortcuts (1–9, V, Escape), touch/click support and optional synthesized sound.
- Responsive layout, reduced-motion support, visible focus states, symbol-plus-name labels and no color-only instructions.
- Zero runtime dependencies. All game assets are original CSS/SVG-like UI elements and text glyphs; no Cloud9, Riot or other third-party marks/assets are bundled.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm start
```

Open `http://localhost:4173`.

For a quick standalone preview, open `relay-protocol-demo.html` in a modern browser. For the full project and offline app-shell caching, on Windows double-click `START_RELAY_PROTOCOL.bat` or run `npm start`.

## Controls

- Click or tap a signal tile to select it.
- Keys `1`–`9` select board positions 1–9.
- `V` toggles the spectator display.
- `Escape` closes spectator mode or exits the current run.
- Sound can be toggled in the top bar or game footer.

## Testing

```bash
npm run check
npm test
```

Tests cover route generation, uniqueness, scoring, mismatch penalties, completion, grade calculation, run summaries, local leaderboard persistence, HTTP security and 500 complete simulated sessions.

## Privacy and offline behaviour

No analytics, login, external API, remote font, remote image, or server-side score collection is used. Scores are stored only in the current browser's local storage. A downloaded result card is generated locally as an SVG file.

## Event-booth deployment notes

- Recommended display: 16:9 landscape, 1920×1080 or 1366×768.
- Recommended run: one player at each side of the shared screen; Caller reads the route panel and speaks to the Operator.
- For a public demo, deploy this folder to a static host after the owner authorizes the hosting account and public repository/hosting choice.
- Before public deployment, test on the exact booth display, check browser kiosk/full-screen settings, and run repeated player handoffs.

## JetBrains requirement — action still needed

The hackathon requires use of at least one JetBrains tool. The source code is ready to open in JetBrains WebStorm, IntelliJ IDEA or Rider. **Do not claim a JetBrains tool was used until the project has actually been opened and worked on in that tool.** The user should open this folder in a JetBrains IDE, run the app, inspect the code and save a small genuine IDE change. See `docs/JETBRAINS_WORKFLOW.md`.

## Project documents

- `docs/PRD.md` — product requirements and user experience.
- `docs/ARCHITECTURE.md` — technical design.
- `docs/RESEARCH.md` — event rules, prior winners and competitor differentiation.
- `docs/EVALUATION_PLAN.md` — test and booth-validation plan.
- `docs/METHODOLOGY.md` — implementation methodology.
- `docs/JETBRAINS_WORKFLOW.md` — honest JetBrains compliance checklist.
- `docs/AI_WORKFLOW.md` — AI-assisted development disclosure draft.

## Licence

MIT. No sponsor, team, game publisher or esports organisation endorsement is implied.
