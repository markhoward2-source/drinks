# Theme blueprint

Rule: size and position are fixed; a theme changes only colour, lettering, borders, shapes and artwork.
Never themed: where controls sit, bottom bar labels, tab names (My drinks, Want to try), button wording, rating grid order.
Mark’s Cabinet is the app name (small, top). Each theme has its own large title.

The measurements are in `blueprint.css` (loaded last) and enforced by `python3 tools/check.py`
(360 x 740 screen; needs `pip install playwright`).

Books still in copyright get our own header lines (start each with ~), never quotations, and original artwork only.
Modern-novel themes live in `tools/more.py` and `art-more.js`.

A new theme supplies: title, Settings label, light/dark, 8 colours, 2 fonts, scale title,
5 levels (name + meaning), 3 quotes, 24x24 emblem, 4 icons (24x24), add-button art (72x72), a plus design,
card border and picture shape, optionally one header animation.

Also an entry in `ART` in `flourish.js`: empty-screen line,
empty drawing (64x64), save seal (96x96) and share-card frame. And an Easter egg in `eggs.js` (tap the emblem). Page style for the Almanac goes in `flourish.css`.

Build: edit `tools/build_looks.py` (words, colours, emblem, card style), `tools/navs.py` (icons),
`tools/glyphs.py` (plus); if the font runs small or large set `--s` in `deco.css`;
run `python3 tools/build_looks.py`, then `python3 tools/check.py`.

## Illustrations

Painted art lives in `art/` (WebP). It is drawn by code: `tools/art/heroes.js` (one emblem per theme, plus the pieces that move in the Easter eggs and pour) and built with `python3 tools/art/render.py`. A new theme adds `HERO.name`, which becomes its bare-shelf plate (400x300), and any `FIG` pieces it needs. Add new files to the list in `sw.js` so they work offline. Flat single-colour shapes are not the standard: give figures shading, texture and line.

## Games
Each theme has one game in themegames.js: a GAMES entry with `look`, and a PLAY function with the same id.

## Words and context
- `words.js`: nine words per theme for the word-origins game (`wordgame.js`). Mark disputed origins `d`, unknown `u`.
- `lore.js`: drink descriptions (The Library), a briefing per game, and the "Know your drinks" card. A new game needs an `INTRO` entry.
- `eggs-live.js`: frame-by-frame canvas figures (galloping horse, walking cat).
- `scenes.js`: every Easter egg as a scene drawn each frame. `pour.js`: the pour engine; a theme adds a `ROOM`, a `BAR` entry (vessel and bottle) and, if needed, a `VESSEL`. `ambient.js`: header drift, save seal and bare shelf; a theme adds a `BIT` particle and a `DRIFT`. `gamefx.js`: movement in The Study.
- The standard for any new animation is the Blood Meridian egg: drawn per frame, layered, lit, with joints and weight where something moves. Always give a reduced-motion still.

The Melways and Lola in the Mirror looks keep their art, egg scenes, pour rooms, particles and seals together in `au.js`; their games are `arcade/melway.js` and `arcade/lola.js`.
