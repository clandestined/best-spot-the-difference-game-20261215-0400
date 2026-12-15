# Harborlight Hunt — 57 Differences, 6 Twin Scenes

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/clandestined/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/clandestined/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Two near-identical pictures, side by side. **Harborlight Hunt** is a complete
spot-the-difference campaign that runs offline in desktop Chrome from plain static
files — no build step, no network, no libraries, every scene painted in code.
Entered in the [make.fun best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static file server and open `game/index.html`.

## The game

- **6 twin scenes, 57 differences**: Harbor Dawn (7), Night Market (8), Alpine
  Village (9), Desert Oasis (10), Forest Treehouses (11), Festival Night (12).
  Difficulty rises scene by scene; differences are hidden by design — colour
  swaps in busy patterns, a lantern gone out on a string, a cat slipped off a
  roof, one book on a shelf, one plank on a rope bridge, one ferris cabin.
- **Click either picture**: a find rings the difference in gold on *both* twins
  with a tick badge, a particle burst and a rising chime ladder. The header
  counter always shows how many remain, with found pips under it.
- **Time pressure you can feel**: a full-width timer bar drains and turns coral
  under 30 seconds, the clock ticks in the last 10, and a wrong click costs
  5 seconds with a red ripple where you clicked.
- **Hints that behave**: 3 per scene, each pulses a dashed ring around one
  unfound difference for a few seconds and costs 150 points.
- **Magnifier lens** (M): a x1.9 zoom lens with a handle follows the mouse over
  either twin, markers included.
- **Combo scoring**: chained finds without a miss pay more; scene clears bank a
  time bonus and earn up to 3 stars; the campaign ends with score, accuracy and
  stars out of 18.
- **Keyboard play**: arrows move a crosshair mirrored on both panels, Enter
  marks, H hint, M lens, P pause, R restart, 1–6 jump to a scene.
- Synthesized WebAudio (finds, misses, hints, win arpeggio), pause, restart,
  sound toggle, and a live status line for screen readers.

## Source layout

One clear job per file under `game/src/`: `config.js` (stage, panels, rules),
`scene-props.js` (painted props), `scenes.js` (the six twin scenes and their 57
differences), `state.js` (campaign rules), `render.js` (header counter, panels,
markers, lens, overlays), `input.js` (mouse and keyboard), `particles.js`,
`audio.js`, `shots.js` (screenshot poses), `main.js` (stage fit and loop).
`main.ts` hands the game in with the kit's `buildDossier`.
