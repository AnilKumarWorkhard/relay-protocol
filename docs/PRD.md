# Product Requirements — Relay Protocol

## Product thesis
A live esports booth should give two strangers a reason to interact, communicate and celebrate together. Relay Protocol tests whether two people can build shared understanding under pressure.

## Target users
- Walk-up visitors at a live esports booth.
- Friends, siblings or strangers who can play as a pair.
- Solo visitors who need an alternative.
- Event staff who need a quick-reset game with no accounts or internet.

## Core loop
1. A 60-second mission begins.
2. Caller sees a short route made of original abstract signals.
3. Operator sees a randomized 3×3 board containing all nine signal types.
4. Caller describes each signal in order; Operator selects the matching tiles.
5. Correct selections build score and streak; mismatches incur a penalty.
6. Mission escalates across three phases.
7. Team receives score, accuracy, average response time, best streak and route-clear report.
8. Team can replay immediately or reset for the next visitor.

## Modes
### Duo Relay
Two people share a landscape screen. Caller reads the route and speaks to the Operator. No microphone permission is requested. Roles swap after each phase.

### Solo Training
The route remains visible for three seconds (slightly longer in the final phase), then is obscured. The player reproduces the sequence from memory.

## Difficulty curve
- Calibrate: 3 signals.
- Interference: 4 signals.
- Blackout: 5 signals.
- Global timer: 60 seconds.

## Scoring
- Correct signal: 120 base points.
- Speed bonus: up to 70 points, decreasing with response time.
- Incorrect signal: −45 points and no route advancement.
- Streak multiplier increases on consecutive correct inputs.
- Grade S requires all three routes, at least 90% accuracy and at least 1,050 points.

## Booth requirements
Explainable in under five seconds; a run fits within one minute; immediate next-player reset; no login or remote assets; spectator view readable at distance; touch, mouse and keyboard support; optional sound; local callsign only.

## Non-goals
No Cloud9 or Riot IP/assets, no external accounts or public online leaderboard, no personal-data collection, and no claim that local scores are globally synchronized.