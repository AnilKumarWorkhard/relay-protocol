# RELAY/PROTOCOL

**Two minds. One mission. One signal gets through.**

Relay Protocol is a cooperative communication mini-game designed for a live esports event booth. A Caller memorizes a short route of original abstract signals, then hands the shared screen to an Operator, who must select the matching signals in the correct order. The team clears three escalating phases before a 60-second mission timer expires.

## Gameplay

- Three phases: Calibrate (3 signals), Interference (4 signals) and Blackout (5 signals).
- Caller view shows the route; the handoff button switches to Operator view and hides the route.
- Duo Relay is designed for two people sharing one landscape display; swap player roles after each phase.
- Solo Training gives the player a short memory window before switching to the signal board.
- Randomized 3×3 signal board, score, streak multiplier, mismatch penalty and end-of-run summary.
- Mouse, touch and keyboard controls (keys 1–9 select board positions; Escape exits).
- No account, external API, remote asset, analytics or network score collection.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm start
```

Open `http://localhost:4173`. On Windows, `START_RELAY_PROTOCOL.bat` launches the local server and opens the browser.

## Test

```bash
npm run check
npm test
```

The test suite covers route generation, scoring, penalties, completion, grading, local storage recovery, HTTP health/static responses and path traversal rejection, plus a 500-session endurance simulation.

## Privacy

No login, analytics, remote API, remote fonts or server-side score collection. The browser stores local run summaries only. There is no cross-device leaderboard or remote multiplayer.

## Current limitations and event readiness

This is a browser-based prototype. It has not yet received human booth testing or browser/device visual QA. It does not include online multiplayer or cross-device score sync. The hackathon requires genuine use of a JetBrains tool; that use has not yet been evidenced. Do not claim WebStorm, Rider, Junie or JetBrains Air usage until the project has actually been opened and worked on in the tool.

The public YouTube demo video and free public hosting URL are still outstanding. The project must not be submitted until the required video, hosting/demo access and authentic JetBrains evidence are ready.

## Project documents

- `docs/PRD.md` — product requirements.
- `docs/ARCHITECTURE.md` — technical design.
- `docs/RESEARCH.md` — event and competitor research.
- `docs/EVALUATION_PLAN.md` — QA and booth-validation plan.
- `docs/METHODOLOGY.md` — product and implementation approach.
- `docs/DEMO_SCRIPT.md` — video shot list.
- `docs/JETBRAINS_WORKFLOW.md` — tool-use evidence checklist.
- `docs/AI_WORKFLOW.md` — AI-assisted development disclosure draft.

## Licence

MIT. No sponsor, team, game publisher or esports organisation endorsement is implied.
