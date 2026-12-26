# Theme blueprint

Rule: size and position are fixed; a theme changes only colour, lettering, borders, shapes and artwork.
Never themed: where controls sit, bottom bar labels, tab names (My drinks, Want to try), button wording, rating grid order.
Mark’s Cabinet is the app name (small, top). Each theme has its own large title.

The measurements are in `blueprint.css` (loaded last) and enforced by `python3 tools/check.py`
(360 x 740 screen; needs `pip install playwright`).

A new theme supplies: title, Settings label, light/dark, 8 colours, 2 fonts, scale title,
5 levels (name + meaning), 3 quotes, 24x24 emblem, 4 icons (24x24), add-button art (72x72), a plus design,
card border and picture shape, optionally one animation.

Build: edit `tools/build_looks.py` (words, colours, emblem, card style), `tools/navs.py` (icons),
`tools/glyphs.py` (plus); if the font runs small or large set `--s` in `deco.css`;
run `python3 tools/build_looks.py`, then `python3 tools/check.py`.
