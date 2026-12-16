# Twin Worlds Atlas — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Gendon1/spot-difference-02/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Gendon1/spot-difference-02/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Entry for the make.fun bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

Eight richly detailed twin worlds, each hiding **10 differences** — **80 differences**
in total. Every scene is drawn procedurally on canvas (no images, no network, no
external assets), so the left and right pictures agree everywhere except the ten
planted changes: a lighthouse that swaps its stripes, a neon sign that changes its
word, a turtle whose spots turn gold, a hippo that surfaces in one world only.

## The eight worlds

| # | World | Scene |
|---|-------|-------|
| 1 | Harbor Dawn | Lighthouse cove, sailboats, dockside crates |
| 2 | Coral Reef | Turtle, octopus, treasure chest, jellyfish |
| 3 | Kyoto Garden | Pagoda, torii gate, koi pond, cherry blossom |
| 4 | Alpine Village | Chalets, church clock, gondola, ice lake |
| 5 | Desert Bazaar | Striped tents, spice stalls, a camel |
| 6 | Savanna Dusk | Giraffe, elephants, zebra, safari jeep |
| 7 | Neon Alley | Rain, ramen sign, scooter, dumpster cat |
| 8 | Orbital Garden | Greenhouse station, astronaut, blue planet |

## How to play

- Click a difference on **either** picture. Found differences are ringed on **both**
  panels with a green marker and a check badge; the HUD always shows
  **Found x / 10** and how many are left.
- Wrong clicks cost 25 points, add a 5-second time penalty, break your streak, and
  shake the panel with a red X.
- Scoring rewards speed and streaks: 100 points per find plus 15 per streak step.
- **3 hints per world** (button or `H`) pulse a golden ring around a hidden difference.
- **Magnifier** (button or `M`) is a real zoom lens that follows your mouse.
- **Full keyboard play**: arrows / WASD move the reticle, `Tab` switches picture,
  `Enter` / `Space` guesses, `1`–`8` jump between worlds, `N` next world,
  `Esc` opens the atlas.
- The **atlas strip** and full-screen **World Atlas** show all eight worlds with live
  thumbnails, per-world progress, and cleared badges. Campaign progress tracks all
  80 differences; best score and cleared worlds persist in `localStorage`.
- Scene-complete and campaign-complete cards report time, mistakes, best streak, and
  a 1–3 star rating. All sound effects are synthesized with WebAudio.

## Run it

Open `game/index.html` in a desktop browser — it plays offline from its own files.
For the make.fun hand-in, `node main.ts` copies `game/` and `screenshots/` to the
output directory (`MAKEFUN_OUTPUT_DIR` outside the grader) and writes `dossier.json`
with the kit's `buildDossier`.

## Layout

- `game/index.html` + `game/style.css` — page chrome, HUD, atlas, overlays
- `game/src/art-helpers.js` — shared procedural-art toolkit
- `game/src/scenes-coast.js` — Harbor Dawn, Coral Reef
- `game/src/scenes-land.js` — Kyoto Garden, Alpine Village
- `game/src/scenes-warm.js` — Desert Bazaar, Savanna Dusk
- `game/src/scenes-city.js` — Neon Alley, Orbital Garden
- `game/src/audio.js` — WebAudio synth sound effects
- `game/src/game.js` — engine: input, markers, magnifier, hints, campaign
- `screenshots/` — four real renders of the game
- `main.ts` + `vendor/makefun-game.ts` — make.fun hand-in program
