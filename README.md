# NIGHT LOT — Parking Trainer

A browser-based parking simulator built to teach real parking skills: parallel, angled, perpendicular-bay and multi-storey parking, plus the harder half of the job — getting back out.

Everything is one self-contained file, `index.html`. Open it in any modern browser on desktop or mobile; no install or build step.

## How to play

| Action | Mobile (default) | Keyboard |
|---|---|---|
| Steer | Drag the wheel | ← → / A D |
| Drive forward | GAS | ↑ / W |
| Brake, then reverse | B/R (hold at a stop to back up) | ↓ / S |
| Handbrake | P | Space |
| Restart level | ⟳ | R |

A park counts when the car is fully inside the bay, square, stopped and the handbrake is on.

- Tap the rear camera or a side mirror to enlarge it.
- Use ◖ to aim the side mirrors.
- ⚙ opens settings: mode, car, controls, sensors, weather, time of day and hazards.

## Features

- **Real steering geometry.** A kinematic bicycle model with three cars (Small, Sedan, SUV), each with its own wheelbase and steering lock.
- **Reversing camera** with true trajectory arcs computed from the turning centre, a distance ladder, and an exact rear parking sensor with proximity beeps.
- **Convex side mirrors** with realistic barrel distortion, per-side gap readouts and adjustable aim.
- **58 levels** across escalating bands: basics → real-world tightness → exit challenges → millimetre tolerances. They include multi-storey decks and "leave your spot and re-park" variants.
- **Two modes.**
  - *Challenge* (default): terse feedback and no coaching.
  - *Bootcamp*: rear-axle pivot marker, front-corner swing arcs and nose-swing warnings.
- **Pedestrians.** They show up in the cameras and mirrors and trigger the parking sensors. Hitting one ends the clean run.
- **Saved progress.** Grades, ghost replays, streaks and personal bests are stored locally in the browser.

## Play online

With GitHub Pages enabled for this repository (Settings → Pages → deploy from the `main` branch, root folder), the game is served at `https://ebazine.github.io/nightlot/`.

---

Author: Elies Bazine

This repository also contains `math-game-v12.html` ("Count with Pip!"), a separate game.
