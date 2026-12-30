# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

"Scatola dei giochi": a menu of browser games for very young children. UI text, comments, docs and most identifiers are in Italian; keep it that way.

## Running

Plain HTML/CSS/JS: no build, dependencies, linter or tests. `index.html` is opened by double-click.

- Whole menu: `open index.html`; jump straight into a game with the hash, e.g. `index.html#brum-brum`
- One game on its own: `open giochi/brum-brum/index.html`
- Over HTTP, if a browser tool can't open `file://`: `python3 -m http.server`

**Everything must keep working from `file://`**: no `fetch` of local files, no ES modules, no reading across the iframe boundary. That is why games register through `<script>` tags and talk through `postMessage`.

## Architecture

- `giochi.js` lists the game folders in menu order (`GIOCHI`).
- `index.html` (the menu) injects `giochi/<id>/gioco.js` for each one. That file calls `Menu.registra({ nome, colore, copertina? })`. The id comes from `document.currentScript`, so the call must be synchronous and at top level. A missing `gioco.js` is skipped with a console warning.
- Navigation is driven by `location.hash`: `vai()` creates or removes the iframe holding `giochi/<id>/index.html`. Open and close games by changing the hash, so the Back button keeps working. Removing the iframe is also what stops a game's sound.
- `shell/plugin.js` is the game's side of the bridge (`window.Shell`); the menu's side is the `message` listener in `index.html`. Messages are `{ menuGiochi: 1, tipo, ... }`: game to menu `pronto`, `indietro`, `esci`, `schermo`, `pilota`; menu to game `benvenuto` (sent again whenever the name or mute changes) and `indietro`. A protocol change must touch both files, and the table in `LEGGIMI.md`.
- The toolbar (`#barra` in `index.html`) is shared by the menu and every game: back to menu, in-game back arrow, title, child's name (read-only, shown in games; it is typed in the home greeting `#ciao`), sound, fullscreen. It sits above the iframe, never over it. Games must not duplicate these controls; they apply `pilota` and `muto` from `Shell.collega`, and call `Shell.indietro(fn, label)` / `Shell.indietro(null)` as their screens change. A game opened standalone has no toolbar.
- `shell/base.js` (optional, used by `bruco-goloso`, `foca-boing`, `ruspina-missioni`, `pesce-gnam`, `coccode`, `trenino-frecce` and `aeroplanini`) provides the canvas loop, sizing, sounds, progress dots and end screen.
- The child's name (`pilota`, max 10 characters) and mute belong to the menu and are shared by all games. Each game keeps only its own state under its own versioned `localStorage` key (`brumbrum-1`, `granpremiovrum-1`, ...).

To add a game, follow `LEGGIMI.md` (copy `giochi/_modello`).

## Installable app (PWA)

`manifest.webmanifest`, `icone/` and `sw.js` apply only over `https://` or `localhost`; on `file://` registration is skipped. `sw.js` is network-first, falling back to cache, so edits need no version bump. It builds its offline list from `GIOCHI` by following literal `src="..."` / `href="..."`, CSS `url(https:...)` and `copertina: '...'`; a file loaded only from JS (e.g. `new Image().src`) is cached only once it has been requested online. Test with `python3 -m http.server`.

## Inside the games

Each game is a single self-contained `index.html`, split by `/* ===== Section ===== */` comments, with tunable constants first under "Cose facili da cambiare". Helpers (`blob`, `rr`, `star`, `tone`, ...) are deliberately duplicated per game: games share nothing but the files in `shell/`, so one can't break another.

- `brum-brum` and `gran-premio` are canvas games: a `mode` variable, `step(dt)` + `draw()` in a `requestAnimationFrame` loop, and `ui()` to sync the DOM overlays with the mode. `memory-animali` is DOM and SVG, with no loop.
- Graphics are drawn in code and sounds synthesized with Web Audio; the only image assets are the menu covers (`copertina.jpg`, 16:10). Fonts come from Google Fonts with system fallbacks.
- In `puzzle-magico` each entry of `SCENE` is `disegna(c, t)` on an 800x600 canvas: `t = 0` is the still picture cut into pieces, and `t` runs once the puzzle is complete, so all motion must start from zero.
- `window.claude.hot` in the canvas games restores state when the page is hot-reloaded as a Claude artifact; it is absent in a normal browser. New state that should survive a reload goes in both `hot.snapshot` and `boot`.

Conventions the existing games follow:

- Players can't lose, and controls are simple (a tap, large buttons, icons rather than text).
- They must work both inside the menu and standalone: guard on `window.Shell`.
- Wrap `localStorage` in `try/catch`, and honour `prefers-reduced-motion` (`calm` / `calmo`).
