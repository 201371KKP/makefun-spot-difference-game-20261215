# Twin Crystal Atelier — spot the difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/201371KKP/makefun-spot-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/201371KKP/makefun-spot-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game, entered in the
[make.fun "Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
It runs offline in a desktop browser from its own static files: open
`game/index.html`, no network needed, no build step.

## Run it

```sh
python3 -m http.server --directory game 8000
# then open http://localhost:8000 in a desktop browser
```

## The game

Twin pictures hang side by side in a crystal atelier — near-identical,
except for seven secrets. Find them all before your eyes give up.

- Three hand-painted scenes, every pixel drawn in code: **The Crystal
  Atelier** (a lamplit workshop, a patched cat, a moon that changes its
  face), **Harbor at Dawn** (lighthouse, fishing boats, one extra
  seagull) and **Alpine Tea Garden** (parasol tea under snowy peaks)
- Two near-identical pictures side by side, labelled Original and
  Twin; a correct tap rings the difference on **both** pictures with a
  green marker and a burst of sparkles
- A big **remain counter** in the HUD, plus found count, score, timer,
  misses and a row of progress dots — several secrets stay unfound
  until you earn them
- Streak scoring (+100, then +115, +130…), −25 for a wrong tap with a
  red cross, three golden-ring hints per picture (−50 each), a par-time
  bonus and a star rating when a picture is solved
- Controls: mouse or touch on either picture; arrow keys / WASD move a
  golden lens, Tab swaps pictures, Enter marks, H hint, R restart,
  1–3 switch levels, M mute
- Synthesised WebAudio chimes that climb with your streak — no audio
  files and no network requests

## Files

- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` with the vendored
  make.fun library (`vendor/makefun-game.ts`, copied from the kit
  unchanged)
- `game/index.html` — the page: HUD with the remain counter, the twin
  boards, progress dots and the completion card
- `game/style.css` — layout, badges and overlays
- `game/src/config.js` — the three levels and their seven secrets each
- `game/src/draw.js` — canvas painting helpers (crystals, plants, books)
- `game/src/scenes.js` — the three twin pictures, painted in code;
  the twin flag flips exactly seven details per scene
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/main.js` — game state, tap judging, markers, hints, the
  keyboard lens, scoring and screenshot staging (`?shot=…`)
- `screenshots/` — 4 real renders (1280×800): the atelier mid-hunt,
  the harbor with a hint ring, the tea garden, and a solved picture

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
