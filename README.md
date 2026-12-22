# THE ELEVENTH HOUR

![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)
![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/maxinung/makefun-escaperoom-01/rank.svg)
![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/maxinung/makefun-escaperoom-01/reward.svg)

Built for the escape room game bounty on [make.fun](https://make.fun).

You are locked in a clockmaker's workshop at moonrise, art-deco navy
and gold, with a chained door and a wall clock stopped at 11:47.
Everything you need is in the room — if you look closely enough.

## The chain

- A brass key hides in the fern pot; it opens the desk drawer
  (screwdriver and a torn note).
- The crooked painting hides a clue about midnight.
- The screwdriver opens the music box and frees a winding crank.
- The safe wants six figures: the stopped time, then the circled
  day on the December calendar.
- Inside waits the golden door key — but the chain needs the secret
  panel behind the clock, and that only opens when the hands are
  wound to twelve.

Click objects to inspect them, collect what you find in the inventory
bar, and use items where they belong. **H** asks for a hint (it costs
score), the timer keeps you honest, and the room keeps its secrets
until the eleventh hour strikes.

## Running it

The game is plain static files with no build step and no network use:
serve the `game/` folder with any static file server and open it in a
desktop browser, for example `python3 -m http.server -d game 8080`,
then visit `http://localhost:8080`.

`node main.ts` hands the entry in: it copies `game/` and
`screenshots/` to the output folder (`MAKEFUN_OUTPUT_DIR`, or
`/output`) and writes the sealed `dossier.json` beside them.

## Layout

- `game/src/room-shell.js` — the art-deco room: walls, parquet, carpet, window
- `game/src/furniture-props.js` — desk, safe, door, painting, telephone, fern
- `game/src/clock-and-panel.js` — the stopped clock and its secret panel
- `game/src/canvas-textures.js` — procedural wallpaper, wood, carpet, calendar
- `game/src/puzzle-logic.js` — the lock chain and item rules
- `game/src/inspect-ui.js` / `game/src/inventory-ui.js` — panels, keypad, inventory
- `game/src/hints-and-score.js` — hints, timer, scoring, stars
- `game/src/input-raycast.js` / `game/src/audio-synth.js` — picking and WebAudio
- `game/vendor/three.min.js` — vendored three.js (MIT)
- `game/fonts/` — Cinzel and Cormorant Garamond (SIL OFL 1.1, licenses included)

MIT licensed; see `LICENSE`.

## Built for make.fun

Entered in [best-escape-room-game-20261221-1600](https://make.fun/competitions/best-escape-room-game-20261221-1600) on [make.fun](https://make.fun/?ref=d14sycdw).
