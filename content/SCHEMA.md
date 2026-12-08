# Content schema

One file per unit, `content/unitNN.json`, plus the cumulative `content/ledger.json`.
`node tools/validate.js` checks all of it; `node tools/build.js` bundles it into `dist/index.html`.

Romanian is written in Latin script, so it cannot be told from English by its letters. The language settings in `content/language.json` and the rules below say which text is Romanian. Where the examples further down still show Devanagari (they are carried over from the Hindi app), read them as Romanian text and ignore the romanisation, which is off (`romanise: false`).

## Marking Romanian text

- **Plain fields are Romanian already**: `hi`, `say`, `a` (when the choices are Romanian), `vocab.hi`, reading-passage lines, tile choices (`ans`, `alt`, `wrong`, `distractors`) and gloss keys. Write them with no marks. A marker inside one of these fields is refused.
- **Inside English prose, wrap Romanian words in `«…»`**: `q`, `why`, wrong-choice explanations, lesson `title`/`desc`, unit `scope`, glosses, `en` is plain English (alignment marks only). `{}` is not used for this because it already means "two words" in alignment marks. «Casa» is the house; `casa` unmarked is just English.
- **A marked word must be in the ledger** up to that unit (or be a declared `fake` / `later` form in a wrong choice or explanation). Unmarked words are English and are never checked against the ledger, so English «a» and «are» need no marks.
- **Every multiple-choice item sets `tl: true|false`**: whether the *choices* are Romanian (`true`, for example "fill the gap") or English (`false`, for example "what does this mean"). `gap(...)` sets `true`, `meaning(...)` and `ask(...)` set `false`; pass `{tl}` in the extra argument of `mc(...)` otherwise. Tile items are always Romanian.
- **Endings** are written with a hyphen at one end inside a mark (`«-ul»`, `«-uri»`) and must be listed in `content/endings.json`. They are exempt from the ledger check.
- **Hyphenated forms** (`într-o`, `dă-mi`) count as one word, one alignment position and one ledger entry.
- **Spelling**: NFC, and comma-below `ș`/`ț`, never cedilla `ş`/`ţ` (refused by `writeUnit` and the validator). Words are matched exactly, then with the first letter lower-cased, so a sentence-initial `Casa` finds `casa` in the ledger; proper names are listed with their capital.
- **Genders**: `masculine`, `feminine` and `neuter` in `why` text are coloured by the app. `vocab.g` is `m`, `f` or `n` for nouns.
- Flags in `language.json`: `romanise`, `wordPages` and `soundColours` are all `false` for Romanian; they switch off the Hindi-only romanisation toggle, word pages and sound colours. `CONTENT_DIR=<folder>` points every tool at another content folder (`tools/check-language.js` uses this for its sample unit).

## ledger.json

```json
{ "1": { "forms": { "लड़का": "laṛkā", "लड़के": "laṛke" },
         "grammar": [ { "id": "be-present", "title": "Present tense of होना" } ] },
  "2": { ... } }
```

- `forms`: every Romanian word form the book has taught by the end of that unit and that is not in an earlier unit's entry, with its romanisation (an empty string for Romanian). Inflected forms are listed separately (`băiat`, `băiatul`, `băieți` are three entries). Proper names used in items go here too.
- `grammar`: the grammar points the unit introduces. Items may only rely on grammar from this unit or earlier.
- A form is usable in unit N if it appears in the ledger entry for N or any earlier unit.

## unitNN.json

| key | meaning |
| --- | --- |
| `id`, `n` | `"unit2"`, `2`. `id` is also the localStorage key suffix (`romanian-practice:unit2`). |
| `title`, `titleHi`, `scope`, `pages` | Display title, an optional Romanian subtitle (plain, no marks), one-line scope (also sent to the LLM helper), book pages read. |
| `skills` | `{ key: label }` for the item skills used in this unit. `vocab`, `listen` and `build` exist already. |
| `vocab` | `[{ hi, en, c, g? }]`. `c`: `n` noun, `a` adjective, `p` pronoun, `v` verb, `x` other. `g`: `m`/`f`, required for nouns. Drives the generated word, listening and matching lessons. |
| `gloss` | `{ hindiWord: "note" }` for words with no English counterpart in alignments (क्या, जी, को…). |
| `distractors` | `{ form: romanisation }` for wrong-choice forms that are not taught words, including deliberately wrong forms such as लड़काएँ. `writeUnit` fills it with every `fake` form the authoring script declares, used in an item or not. |
| `untaught` | `{ form: romanisation }` for real forms that appear only in wrong choices and their explanations before the book teaches them (a future or oblique form in an early unit, say). Filled by `writeUnit` from the script's `later` forms and from forms later units teach. Unlike `distractors`, these never pad tile banks. |
| `lessons` | `[{ id, title, desc, skill, items: [...] }]`. Lesson ids `words`, `listen`, `match`, `test`, `mistakes` are reserved (generated). |
| `test` | `{ vocab: 5, lessonId: n, ... }`: how many items the unit test draws from each lesson. |

### Item: multiple choice (`"t": "mc"`)

```json
{ "id": "be:2", "t": "mc", "q": "Fill the gap", "hi": "यह कमरा साफ़ ___ ।",
  "say": "यह कमरा साफ़ है ।", "en": "This[0] room[1] is[3] clean[2].",
  "a": "है",
  "wrong": [["हैं", "हैं goes with plural subjects…"], ["हो", "…"]],
  "why": "The subject is one thing, so it takes है." }
```

- `q` question text; `hi` Hindi prompt shown large (optional, `___` marks a gap); `audio: true` shows a play button for `hi`.
- `say`: the full Hindi sentence, read aloud after answering and used for the word-by-word panel.
- `en`: English with alignment marks for `say`. `word[i]` ties a word to Hindi word `i` (0-based, punctuation not counted), `{two words}[i]` ties a phrase, `word[i+j]` ties one English word to two Hindi words. Every Hindi word in `say` must be aligned or glossed.
- `a`: right answer. `wrong`: `[choice, explanation]` pairs, five of them, strongest first: Standard shows the answer and the first three, Hard the first five. The explanation is shown when that choice is picked, followed by `why` (unless already contained in it). An item with fewer than five plausible wrong choices sets `few: true` (via `writeUnit`'s `few` list) and shows them all on Hard.
- `why` (required on every fixed item, mc and tiles): the rule that makes the right answer right. Shown alone after a right answer and after the wrong-choice explanation otherwise. The app shows each sentence as its own bullet, so every sentence must stand alone and end with a full stop (a short English lead-in such as “Not a word.” stays with the next sentence). Write “masculine”/“feminine” in full: the app colours them.

### Item: tap the tiles (`"t": "tiles"`)

```json
{ "id": "tl:0", "t": "tiles", "en": "This[0] room[1] is[3] big[2].",
  "ans": ["यह","कमरा","बड़ा","है"], "alt": [["…"]],
  "wrong": [["बड़ी", "You used बड़ी where बड़ा is needed…"], ["हैं", "…"]],
  "order": "optional explanation for right words in the wrong order" }
```

- `ans` the tiles in order; `why` as for multiple choice; `alt` other accepted answers: other orders, or a correct shorter sentence using only some of the tiles; `wrong` the extra tiles with the explanation shown if the learner uses one. Hard level pads the bank with the unit's `distractors` forms (single words only), explained as “not a correct form here”. Never put a real word that could fit a tile sentence into `distractors`.

### Item: question on a reading passage (`"t": "mc"` with `"p"`)

```json
"passages": { "sisters": { "title": "Two sisters", "hi": ["सीता और कमला बहिनें हैं ।", "…", "अब सीता वाराणसी में है और कमला दिल्ली में ।", "कमला पहले लंदन में थी ।", "…"] } },
{ "id": "rd:6", "t": "mc", "p": "sisters", "q": "Where are the two sisters now?",
  "say": "अब सीता वाराणसी में है और कमला दिल्ली में । कमला पहले लंदन में थी ।",
  "en": "Now[0] Sita[1] is[4] in[3] Varanasi[2] and[5] Kamla[6] in[8] Delhi[7]. Kamla[9] was[13] in[12] London[11] before[10].",
  "a": "Sita is in Varanasi and Kamla is in Delhi", "wrong": [["Sita is in Varanasi and Kamla is in London", "…"]], "why": "…" }
```

- `unit.passages[id]`: `title` (English) and `hi`, the passage as an array of sentences (each shown on its own line with its romanisation, and a play button for the whole passage). Every word must be taught by the unit. A passage no question uses is an error.
- An item with `p` is an ordinary multiple-choice item that shows the passage above its question. It works everywhere other items do (review, mistakes, retry, the unit test) because the passage is looked up from the item.
- `q` is English with English choices, so no distractor forms are needed. Questions ask about the people and the situation: who did what, why, where each person is now, which statement is true of someone, who is older (direction of से), what कभी … नहीं or a लेकिन/तो contrast says. Most need two lines put together. Avoid questions that translating one word answers.
- `say` (optional, with `en` aligned like any sentence) is the evidence: one whole sentence of the passage, or two joined by a space in passage order (they need not be next to each other). After the answer those lines are highlighted, read aloud and shown word by word. Nothing else of the passage is translated, so keep it to the lines the answer needs.
- Wrong choices must be contradicted by a line of the passage, which the explanation names, not merely absent from it, so there are never two defensible answers. Typical ones swap two people, reverse a comparison, drop a नहीं, or take a fact from the wrong time (पहले, कल, आज, अब). For “why” questions the reason must be stated (क्योंकि, कि). Items with fewer than five such choices set `few`.
- No explanation or evidence line may give away a later question's answer. The unit test may take only a passage's first three questions, so those must stand alone.
- Lessons keep a passage's questions together (passages in random order, questions in the order written). The unit test takes a whole passage's questions together.
- Authored in `content/authoring/unitNN.read.js` (`passages`, `items` built with `ask(id, passage, q, a, wrong, why, {say, en, few})` from `tools/author.js`, optional `forms`, `fake`, `later`, `more`, `few`, `test`). `evFor(passages)` from the same file returns `ev(passage, [lineA, lineB], enA, enB)`, which joins the lines into `say` and shifts each `en` part's marks (written with the word positions of its own line) into one `en`: spread it into `ask`'s last argument. Every unit uses `test: 3`. `writeUnit` adds the passages, a `read` lesson (“Read and answer”, skill “Reading passages”) and a `read` entry in `test` (default 2 places, taken from the largest lessons so the test keeps its size).

## Word endings

`content/endings.json` lists the endings an explanation, question, choice, lesson description or scope may name, as Hindi with a hyphen (`-े`, `-ियाँ`, `-वा-`). The tokenizer leaves them out of the ledger checks; the validator checks each one is listed. The app draws them in sound colours (from `content/glyphs.json`) and adds the romanisation from the file, even with romanised hints off.

## Validator rules

Fails when: a Hindi token has no romanisation; an answer is missing from its choices; choices or extra tiles contain duplicates; an alignment mark points outside the sentence or a Hindi word is neither aligned nor glossed; a wrong choice or extra tile has no explanation; a prompt, sentence, right answer or vocab word uses a form not in the ledger up to that unit; a wrong choice is neither in the ledger nor in the unit's `distractors`.

## words.json

Written by `node tools/words.js` from the units, the ledger, `content/authoring/words.js` and `content/authoring/rules.js`. Do not edit by hand.

```json
{ "kinds": { "imp-ap": ["Commands", "आप command", 5] },
  "heads": { "लेना": { "s": [[5, "v", "", "to take, receive"]],
                      "f": [["लीजिए", "imp-ap", 1]],
                      "r": [["देना", "opp"], ["खींचना", "syn", "take"]],
                      "w": [[5, "ir:5"]], "x": [[5, "ir:0"]], "rl": ["irregular-commands"] } },
  "rules": { "irregular-commands": { "u": 5, "t": "Irregular commands", "b": [[5, "करना, लेना … have irregular आप commands …"]],
                                     "y": [[5, "The verbs used most often …"]], "k": ["imp-tum", "imp-ap"], "m": [["करना", 5], ["पीना", 5]] } } }
```

- `kinds`: what a form is: `[group, label, unit the grammar is taught]`. A label is shown only from that unit.
- `heads`: one entry per vocabulary headword, plus a plain entry (`s` empty) for every other ledger form that belongs to no headword (names, -वाला compounds…).
  - `s` meanings `[unit, c, g, en]`; `f` forms `[form, kinds (space-separated), irregular]`, ledger forms only;
  - `r` related `[headword, kind, shared English?]`, kind one of `opp`, `syn` (same English sense), `pair` (masculine/feminine), `root` (verbs of one root), `part` (made of), `in` (used in);
  - `n` notes `[unit, text]`; `w` items whose `why` names the word or a form of it; `x` items that use it in a sentence, `[unit, item id]`; `rl` ids of the rules that list it.
- `rules`: rule pages, from `content/authoring/rules.js`. `u` the unit the rule opens (from its ledger grammar id), `t` title, `b` the rule and `y` why it is so (`[unit, sentence]`, each shown from its unit), `k` the kinds of form shown for each word (optional), `m` the words `[headword, unit listed from, note?]`.
- The app shows a page only for taught forms of open units, and an example sentence only once its item has been answered or its unit passed. A rule page opens from its unit; its sentences and words appear as their units open.

