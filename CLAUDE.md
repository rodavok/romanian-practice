@AGENTS.md

# Romanian practice app

A personal, Duolingo-style practice app for Romanian, unit by unit, built from the same engine as the Hindi app (forked from `Hindi Learning` on 2026-12-08). Private study only. The textbook is still to be chosen: the user will supply it (Kindle AZW3 format, no conversion tool installed yet).

## State of the fork

This is the Hindi app's code with its content, book, signing key and Hindi-only assets removed. **Unit 1 is authored and the app builds** (`node tools/build.js`). The engine, authoring tools and validator are converted to a language config and were checked on a made-up sample unit (`tools/fixtures/sample`, `node tools/check-language.js`; build it with `CONTENT_DIR=<folder>`).

- Kept as is: `src/` (engine, game layer, rewards, word pages, Reason check, Motu mascot, service worker), `tools/author.js`, `tools/validate.js`, `tools/build.js`, `tools/apk.js`, `android/`, `content/SCHEMA.md`.
- Renamed: app id `app.romanianpractice`, `RomanianAndroid` bridge, `romanian-practice` cache names, `ro-RO` text-to-speech, new signing key created on first `tools/apk.js` run (alias `romanian`; never delete or regenerate it once an APK is installed).
- Reference only: `reference-hindi/` holds Hindi's old CLAUDE.md and PROGRESS.md, unit 1's authoring scripts and JSON, and the glossary, greetings, rules and word tables, as worked examples of each format.
- Not copied: the Hindi units, ledger, glyph/stroke/word data, Noto Devanagari font, `pilot/`, `demo/`, `art/motu3d`, `tools/motu3d.js`, `tools/port-pilot.js`.

## Work still to do (see FRAMEWORK.md, groups 2 and 3)

1. ~~Pick the book~~ Done: *Complete Romanian* (Teach Yourself), Dennis Deletant and Yvonne Alexandrescu, John Murray Press, 2012 (Kindle azw3, no DRM). Files, all git-ignored: `book/complete-romanian.azw3` (the original), `book/extracted/` (unpacked EPUB with images) and `book/text/partNNNN.txt` (plain text, one file per chapter, `book/text/ALL.txt` joins them). Regenerate with `tools/book-text.py` (needs `python3 -m venv .venv-book && .venv-book/bin/pip install mobi`). The book is reflowable, so there are **no page numbers**: units are cited by chapter file. The text is normalised to ș ț ă (the book prints cedilla ş ţ and caron ǎ); expect small typos from the book itself.

   | Unit | Title | File |
   | --- | --- | --- |
   | 1 | Bună ziua (Hello) | `part0006` |
   | 2 | Punând întrebări (Asking) | `part0007` |
   | 3 | Să ne prezentăm (Talking about yourself) | `part0008` |
   | 4 | Cum să ajung la (Asking the way) | `part0009` |
   | 5 | Cât e ceasul? (What is the time?) | `part0010` |
   | 6 | Recapitulare (Revision) | `part0011` |
   | 7 | Căutând cameră la hotel (Finding somewhere to stay) | `part0012` |
   | 8 | Planuri de viitor (Planning ahead) | `part0013` |
   | 9 | Ce s-a întâmplat? (What has happened?) | `part0014` |
   | 10 | Aceasta este a mea (This is mine) | `part0015` |
   | 11 | Lucram (I was working) | `part0016` |
   | 12 | Dacă aș fi, aș … (If I could, I would …) | `part0017` |
   | 13 | Recapitulare (Revision) | `part0018` |
   | 14 | Obiectele personale (People's belongings) | `part0019` |
   | 15 | Descriind oameni și obiecte | `part0020` |
   | 16 | Cum să comanzi (Being authoritative) | `part0021` |
   | 17 | Să intrăm în amănunte (Getting down to details) | `part0022` |
   | 18 | Rezultate (Results) | `part0023` |
   | 19 | Orientare în spațiu (Position) | `part0024` |
   | 20 | Recapitulare (Revision) | `part0025` |

   Back matter: key to the exercises `part0027`, verb tables `part0028`, grammatical terms `part0029`, Romanian–English vocabulary `part0030`, English–Romanian `part0031`, grammar index `part0032`. Each unit runs: "In this unit you will learn", Before you start, Key words and phrases (QUICK VOCAB), Grammar and pronunciation, Dialogue, Exercises, Test yourself. Unit 1 also holds the Romanian sounds section. The units are the book's chapters, so "unit N" in this project is chapter N, revision chapters included (6, 13, 20: decide whether those become test-only units).
2. ~~Language config~~ Done: `content/language.json` (flags, locale, punctuation, labels), `src/lang.js`, `tools/lib.js`. See "Marking Romanian text" in `content/SCHEMA.md`. Romanian text is marked, not inferred: plain fields are Romanian, English prose wraps Romanian words in `«…»`, every mc item sets `tl`.
3. ~~Marking strings~~ Done, as above.
4. Replace the glyph/stroke/pen pipeline (`tools/glyphs.js`, `tools/strokes.js`, `src/draw.js`) with something suited to Latin script, for example colouring ă â î ș ț and sound groups, or drop it at first.
5. Rework grammar tables for Romanian: three genders, five cases, enclitic definite article, verb conjugation, ending names in explanations (`content/endings.json` format).
6. Mascot and theme. Done so far: the mascot is Ursu, a squat brown bear in a blue-yellow-red scarf (`src/motu.js`, six poses, a martisor charm for "wow", a nightcap for "rest"; the identifiers still say `motu` on purpose, so another mascot can be swapped in without touching the rest of the app). The shop has fur colours (brown, honey, cinnamon, black, cream) and the app's default accent and gradient are blue, yellow and red (`src/style.css`). Vampire and hedgehog sketches were drawn and set aside for later. The streak is a campfire (a flame over two crossed logs; `diyaSVG`), and every 7th streak day earns a spare log (`gheeSVG`) that keeps it burning through a missed day. Pearls became mărțișoare (a red-and-white cord with a gold charm; `pearlSVG`, the code still says pearls). Confetti is paper in the tricolour, poppy petals, sunflower petals or daisies; the shop's accent presets are Tricolour (default), Sunflower, Poppy, Fir and Plum. The app icon is a white ș (comma below) with a navy outline on a diagonal blue → yellow → red gradient, drawn from Lato Black (`tools/fonts/Lato-Black.ttf`, OFL) by `tools/icons.js` (needs `npm install`; its Chromium step for the PNGs can't run inside the command sandbox). Still to do: the streak-reward texts that mention Hindi.
7. Unit 1 is done (75 items, see `PROGRESS.md`; scripts `content/authoring/unit01.js` and `unit01.read.js`). Unit 2 is done (81 items). Unit 3 is done (85 items). Unit 4 is done (88 items). Unit 5 is done (87 items). The glossary has 22 grammar terms for units 1–5 (`content/authoring/glossary.js`, `tools/glossary.js`); it works with word pages off. Next: unit 6 (`part0011`, revision: decide whether it becomes a test-only unit), then the per-unit pipeline. The doubts about the chapter are listed in `PROGRESS.md`.

## Rules for every unit (carried over from Hindi)

- Compose every sentence yourself. Do not transcribe the book's dialogues, reading passages or exercise text. Individual words and grammar facts are fine.
- Use only words and grammar from the ledger up to and including the unit. `writeUnit` refuses undeclared tokens.
- Every multiple-choice item has five wrong choices, strongest first; if fewer are plausible, list the item in `few` and in `PROGRESS.md`.
- Wrong choices must be plausible. Deliberately invalid forms go in `fake`; real forms not yet taught go in `later`. A `fake` form must never fit any tile sentence in the unit.
- Never set two correct answers against each other. Don't overstate rules: "the book teaches X here", not "X is wrong", unless it is ungrammatical.
- Tiles need an `alt` for every other correct answer. Declare 10 or more `fake` forms per unit.
- Every fixed item needs a `why`; each sentence stands alone and ends with a full stop.
- When an explanation uses a grammar term the glossary lacks (`content/authoring/glossary.js`), add the term; avoid using a term's word in another sense, since every use unlocks and links it (there is no “past” term because time-telling says “half past”).
- Two reading passages per unit, composed from the ledger; see `content/SCHEMA.md`.
- Aim for 60–80 fixed items per unit and a `test` spec of about 22 items.
- Click-only interaction. Rewards only after an answer: no timers, lives, or anything that hides the Why panel.
- Keep the book, page images and `dist/` out of any public repository. The one exception is `apk/romanian-practice.apk`, committed on purpose so the README can link to it; `tools/apk.js` refreshes it, so commit it after every APK build. Check the Romanian carefully and list every doubt in `PROGRESS.md`.

## After each unit

Run the unit's authoring script, then the validator and build, update `PROGRESS.md`, commit with explicit paths (never `git add -A`).
