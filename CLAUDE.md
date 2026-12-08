# Romanian practice app

A personal, Duolingo-style practice app for Romanian, unit by unit, built from the same engine as the Hindi app (forked from `Hindi Learning` on 2026-12-08). Private study only. The textbook is still to be chosen: the user will supply it (Kindle AZW3 format, no conversion tool installed yet).

## State of the fork

This is the Hindi app's code with its content, book, signing key and Hindi-only assets removed. **The real course content does not exist yet**: with no units, `tools/lib.js` has nothing to build. The engine, authoring tools and validator are converted to a language config and were checked on a made-up sample unit (`tools/fixtures/sample`, `node tools/check-language.js`; build it with `CONTENT_DIR=<folder>`).

- Kept as is: `src/` (engine, game layer, rewards, word pages, Reason check, Motu mascot, service worker), `tools/author.js`, `tools/validate.js`, `tools/build.js`, `tools/apk.js`, `android/`, `content/SCHEMA.md`.
- Renamed: app id `app.romanianpractice`, `RomanianAndroid` bridge, `romanian-practice` cache names, `ro-RO` text-to-speech, new signing key created on first `tools/apk.js` run (alias `romanian`; never delete or regenerate it once an APK is installed).
- Reference only: `reference-hindi/` holds Hindi's old CLAUDE.md and PROGRESS.md, unit 1's authoring scripts and JSON, and the glossary, greetings, rules and word tables, as worked examples of each format.
- Not copied: the Hindi units, ledger, glyph/stroke/word data, Noto Devanagari font, `pilot/`, `demo/`, `art/motu3d`, `tools/motu3d.js`, `tools/port-pilot.js`.

## Work still to do (see FRAMEWORK.md, groups 2 and 3)

1. Pick the book, convert it to text/PDF for reading, and record its unit start pages here.
2. ~~Language config~~ Done: `content/language.json` (flags, locale, punctuation, labels), `src/lang.js`, `tools/lib.js`. See "Marking Romanian text" in `content/SCHEMA.md`. Romanian text is marked, not inferred: plain fields are Romanian, English prose wraps Romanian words in `«…»`, every mc item sets `tl`.
3. ~~Marking strings~~ Done, as above.
4. Replace the glyph/stroke/pen pipeline (`tools/glyphs.js`, `tools/strokes.js`, `src/draw.js`) with something suited to Latin script, for example colouring ă â î ș ț and sound groups, or drop it at first.
5. Rework grammar tables for Romanian: three genders, five cases, enclitic definite article, verb conjugation, ending names in explanations (`content/endings.json` format).
6. Mascot and theme. Done so far: the mascot is Ursu, a squat brown bear in a blue-yellow-red scarf (`src/motu.js`, six poses, a martisor charm for "wow", a nightcap for "rest"; the identifiers still say `motu` on purpose, so another mascot can be swapped in without touching the rest of the app). The shop has fur colours (brown, honey, cinnamon, black, cream) and the app's default accent and gradient are blue, yellow and red (`src/style.css`). Vampire and hedgehog sketches were drawn and set aside for later. The streak is a campfire (a flame over two crossed logs; `diyaSVG`), and every 7th streak day earns a spare log (`gheeSVG`) that keeps it burning through a missed day. Pearls became mărțișoare (a red-and-white cord with a gold charm; `pearlSVG`, the code still says pearls). Confetti is paper in the tricolour, poppy petals, sunflower petals or daisies; the shop's accent presets are Tricolour (default), Sunflower, Poppy, Fir and Plum. Still to do: the streak-reward texts that mention Hindi, and the app icon (`tools/icons.js`, which also needs a Latin font, not Noto Devanagari).
7. Author unit 1, then run the per-unit pipeline.

## Rules for every unit (carried over from Hindi)

- Compose every sentence yourself. Do not transcribe the book's dialogues, reading passages or exercise text. Individual words and grammar facts are fine.
- Use only words and grammar from the ledger up to and including the unit. `writeUnit` refuses undeclared tokens.
- Every multiple-choice item has five wrong choices, strongest first; if fewer are plausible, list the item in `few` and in `PROGRESS.md`.
- Wrong choices must be plausible. Deliberately invalid forms go in `fake`; real forms not yet taught go in `later`. A `fake` form must never fit any tile sentence in the unit.
- Never set two correct answers against each other. Don't overstate rules: "the book teaches X here", not "X is wrong", unless it is ungrammatical.
- Tiles need an `alt` for every other correct answer. Declare 10 or more `fake` forms per unit.
- Every fixed item needs a `why`; each sentence stands alone and ends with a full stop.
- Two reading passages per unit, composed from the ledger; see `content/SCHEMA.md`.
- Aim for 60–80 fixed items per unit and a `test` spec of about 22 items.
- Click-only interaction. Rewards only after an answer: no timers, lives, or anything that hides the Why panel.
- Keep the book, page images and `dist/` out of any public repository. Check the Romanian carefully and list every doubt in `PROGRESS.md`.

## After each unit

Run the unit's authoring script, then the validator and build, update `PROGRESS.md`, commit with explicit paths (never `git add -A`).
