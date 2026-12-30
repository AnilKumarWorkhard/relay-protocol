# Event Booth / Kiosk Setup

## Recommended setup
- Landscape display, 16:9, ideally 1920×1080 or 1366×768.
- Two players stand on opposite sides of one shared screen.
- Caller reads the route panel and speaks the signal names or descriptions.
- Operator selects the corresponding signals on the board.
- Use a modern Chromium-based browser with sound enabled if desired.

## Local launch
1. Install Node.js 20 or newer.
2. Run `npm start` in the project folder.
3. Open `http://localhost:4173`.
4. Use browser full-screen mode for the booth.

## Limitations
The current duo mode is local, shared-screen play. It does not support remote players, microphones, or cross-device synchronization. Leaderboard entries are stored in each browser only.