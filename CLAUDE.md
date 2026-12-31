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
- Usage statistics: `conta()` in `index.html` sends `/accesso` once per load and `/gioco/<id>` on each opening to Umami, only from the public site's hostname and only if `UMAMI` is set. No cookies, no external script; never send the child's name. `privacy.html` (linked from the menu footer) is the public notice and holds the per-device opt-out (`garage-dei-giochi-1-non-contare`). Keep it and the note in `README.md` in step with what is really sent.
- `shell/base.js` (optional, used by every game except `brum-brum`, `gran-premio` and `memory-animali`) provides the canvas loop, sizing, sounds, progress dots and end screen.
- `shell/banda.js` (optional, loaded after `animali.js`) defines the shared cast; see "Characters" below.
- The child's name (`pilota`, max 10 characters) and mute belong to the menu and are shared by all games. Each game keeps only its own state under its own versioned `localStorage` key (`brumbrum-1`, `granpremiovrum-1`, ...).

To add a game, follow `LEGGIMI.md` (copy `giochi/_modello`) and use the shared characters (below).

## Characters: La Banda dei Giochi

**New games must take their characters from `shell/banda.js`.** It is the single source for who they are and how they look; its header comment documents the API, and `LEGGIMI.md` has a usage example.

- Cast, keyed by animal in `BANDA.chi`: `gatto` Zenzero, `elefante` Tobia, `coniglio` Lilla, `panda` Bambù, `rana` Gina, `pinguino` Fiocco, `foca` Ondina, `cane` Biscotto, `maiale` Rosetta, `leone` Ruggero, `orso` Bruno, `pulcino` Briciola. Each has a role, number, colour, car, plane, instrument, dish, pizza, ice cream, likes, fear and motto.
- Read these facts from `BANDA.chi`; never copy, contradict or redefine them in a game. If a game needs a new trait (a hat, a sport, a house), add it to `banda.js` for all twelve, with distinct values, so matching games stay possible.
- Pick characters by role (Tobia builds, Fiocco cooks, Lilla flies, Ondina puts out fires...). Zenzero, Tobia and Briciola are the leads and should appear most; introduce the others a few at a time. Briciola can be hidden somewhere as a surprise.
- Always draw them with their accessory (`BANDA.figura` / `BANDA.testa`), not with the bare `ANIMALI` face: the accessory is how the child recognises them. `gatto`, `rana`, `foca` and `pulcino` wear theirs on the body, so prefer `figura` for them, or `BANDA.muso`, which adds a small one under the chin. Heads must rest on the body, with no gap. Never show loose heads that hang, fall, roll or get stacked: the user found that disturbing. Use whole figures, or friends sitting inside something (the cabins in `torre-pazza`).
- When a game draws its own bodies and only needs a face, use `BANDA.muso(k)`: SVG content for `viewBox="0 0 100 100"` with the accessory, eyes and mouth where `ANIMALI[k][1]` has them; it also accepts `mucca` and `volpe`. `BANDA.segno(k)` is the accessory alone. Bare faces are right only where the accessory would be in the way: asleep (`buonanotte`), being dressed (`vesti-pupazzo`), being washed (`bagnetto-splash`).
- `BANDA.borbotto(felice)` is the mischief-maker: he plays pranks, is never scary, and always ends up smiling. No other villains.
- `mucca` and `volpe` (in `ANIMALI`) are unnamed extras. Pina, the hen in `coccode`, is Briciola's mother. Vehicles with faces (Zip, Tiro, Ruspina...) belong to their drivers.
- Names are for the adult and the code: the child can't read, so nothing in a game may depend on reading them.
- Everything is original. Don't add characters copied from cartoons or other brands.
- Data that mirrors other games must stay in step: `macchina` uses `brum-brum`'s keys and values, `ingredienti` the names in `pizzeria-pazza`, `strumento` the ones in `orchestra-animali`.
- `foca` and `orso` are only in `banda.js` (`BANDA.facce`), not in `ANIMALI`, because some games loop over every `ANIMALI` key.

`personaggi.html` (not in the menu) is the illustrated sheet of the cast for the adult. It reads `banda.js` live, except the car and most instrument pictures, which are embedded images to regenerate if `macchina` or `strumento` changes.

The animal games use the cast. Not converted, on purpose or because the user has yet to decide: `gran-premio` (its own teams), `brum-brum`'s cars, the missing musicians in `orchestra-animali`, and the games without these animals (`segui-stellina`, `colora-magico`, `pesce-gnam`, `bruco-goloso`, `mio-giardino`, `ombre-misteriose`). Ask before changing those.
- Fixed roles in the games: Bruno is the doctor in `dottor-orsetto` (drawn there by hand so he can blink and wave: keep his look in step with `BANDA.chi.orso`); Fiocco is the cook in `pizzeria-pazza` (clients order their own `ingredienti`) and Ondina's opponent in `foca-boing`; Tobia drives the crane in `torre-pazza`; Borbotto flies every enemy in `aeroplanini`; Briciola is the last chick in `coccode`; Zenzero drives and Briciola hides in the last snowman in `slittino`; Fiocco catches the scoops (each friend's own `palline`) in `piovono-gelati`; Borbotto is tickled until he smiles in `acchiappa-borbotto`.

## Installable app (PWA)

`manifest.webmanifest`, `icone/` and `sw.js` apply only over `https://` or `localhost`; on `file://` registration is skipped. `sw.js` is network-first, falling back to cache, so edits need no version bump. It builds its offline list from `GIOCHI` by following literal `src="..."` / `href="..."` and `copertina: '...'`; a file loaded only from JS (e.g. `new Image().src`) is cached only once it has been requested online. Test with `python3 -m http.server`.

## Inside the games

Each game is a single self-contained `index.html`, split by `/* ===== Section ===== */` comments, with tunable constants first under "Cose facili da cambiare". Helpers (`blob`, `rr`, `star`, `tone`, ...) are deliberately duplicated per game: games share nothing but the files in `shell/`, so one can't break another.

- `brum-brum` and `gran-premio` are canvas games: a `mode` variable, `step(dt)` + `draw()` in a `requestAnimationFrame` loop, and `ui()` to sync the DOM overlays with the mode. `memory-animali` is DOM and SVG, with no loop.
- Graphics are drawn in code and sounds synthesized with Web Audio; the only image assets are the menu covers (`copertina.jpg`, 16:10). Fonts are embedded as data URIs in `shell/caratteri/*.css` (Firefox blocks font files from parent folders on `file://`), with system fallbacks; never load them, or anything else, from external servers.
- In `puzzle-magico` each entry of `SCENE` is `disegna(c, t)` on an 800x600 canvas: `t = 0` is the still picture cut into pieces, and `t` runs once the puzzle is complete, so all motion must start from zero.
- `window.claude.hot` in the canvas games restores state when the page is hot-reloaded as a Claude artifact; it is absent in a normal browser. New state that should survive a reload goes in both `hot.snapshot` and `boot`.

Conventions the existing games follow:

- Players can't lose, and controls are simple (a tap, large buttons, icons rather than text).
- They must work both inside the menu and standalone: guard on `window.Shell`.
- Wrap `localStorage` in `try/catch`, and honour `prefers-reduced-motion` (`calm` / `calmo`).
