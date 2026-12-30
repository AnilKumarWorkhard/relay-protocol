# Evaluation and Booth Validation Plan

## Automated checks
- Route generation produces the correct number of distinct signals per phase.
- Every board contains each signal type once.
- Correct choices score and advance.
- Incorrect choices penalize and do not advance.
- Final correct selection completes a route.
- Run grading and summary metrics are calculated consistently.
- Local leaderboard sorts scores and recovers from malformed storage.

## Manual QA before submission
1. Start a duo game and complete three phases with two people.
2. Verify Caller and Operator visibility and role handoff.
3. Verify incorrect choices do not advance the route.
4. Verify timer and successful completion behaviour.
5. Run solo mode and test its memory window.
6. Test touch, mouse and keyboard.
7. Test spectator view at 1920×1080 and 1366×768.
8. Test sound muted, unavailable and enabled.
9. Test replay, exit, callsign changes and leaderboard.
10. Test refresh and local-storage corruption.
11. Test offline after first load.
12. Record a clean demo from the actual browser build.

## Metrics to capture (do not fabricate)
Median time to first input, first-time completion rate, average mission duration, immediate replays, full-route completion rate and staff interventions.

No real booth user study or player satisfaction metric has been performed or claimed.