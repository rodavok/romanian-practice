# What is Hindi-specific, and what a framework would keep

A survey of the code as of 20 November 2026, for reusing this app for another language or another textbook. It sorts every part into four groups:

1. **Keep as is.** The parts that know nothing about the language.
2. **Keep, but take out the hard-coded Hindi.** Generic parts that have `hi`, Devanagari or Hindi wording written into them.
3. **Rewrite for each language.** Code that only works for Hindi grammar or the Devanagari script.
4. **Rewrite for each book.** Content and rules tied to Snell & Weightman, *Complete Hindi*.

## 1. Keep as is

| Part | Where | Notes |
| --- | --- | --- |
| Unit / lesson / item model | `content/SCHEMA.md`, `src/engine.js` | Units hold lessons, lessons hold `mc` and `tiles` items. Each item has `why`, explained wrong choices, `alt` answers and `test` specs. None of this depends on the language. |
| Ledger ("only use what has been taught") | `content/ledger.json`, `tools/author.js` `writeUnit` | Each unit lists the forms and grammar points it adds, and `writeUnit` refuses any token not taught yet. This is the most valuable part to keep. |
| Validator | `tools/validate.js` | Checks answers against their choices, duplicates, explanations, alignment ranges, ledger use and the `why` field. All of these checks are generic. Only the token rule (see group 2) and the gender check are not. |
| Alignment marks | `en: "This[0] room[1]…"`, `alignTargets`, the word-by-word panel | Works for any language that separates words with spaces. |
| Generated lessons | `vocabItem`, `matchItem` in `src/engine.js` | Word → meaning, meaning → word, listening and matching, built from `vocab`. |
| Levels | `LEVELS` | Easy, Standard and Hard set the number of options, extra tiles and pairs. Hard pads the tile bank with `fake` forms. |
| Unlocking, unit test, pass mark | `PASS = 80`, `unlocked()` | |
| Spaced review and Mistakes | `record()`, `INTERVALS`, `reviewPool()` | Leitner boxes of 1, 2, 4, 8, 16 and 32 days. |
| Storage, cloud sync, backup | `load`/`store`, `sync`, `backupText`/`restoreBackup` | The merge rules are generic: the newer copy wins, best scores keep the maximum, and XP and badges are merged. |
| Game layer | `src/fun.js`, `src/fun.css` | XP, daily goal, streak, levels, combos, badges, sounds and confetti. Its rule, rewards only after an answer and never timers or lives, belongs to the framework. |
| Explanation display | `explain()`, bullet-per-sentence, `genderize()` | Splitting an explanation into one bullet per sentence is generic. Colouring "masculine"/"feminine" only matters for languages with gender (see group 2). |
| "Ask Claude to explain more" | `askPrompt`, `wireAsk` | Generic, apart from the words "Hindi tutor" in the prompt. |
| Word pages, rule pages: the viewer | `src/words.js`, `src/words.css`, the `words.json` format | Headwords, forms with kinds, related words, notes, examples and rules that open unit by unit are all generic. What fills them is not (groups 3 and 4). |
| Pen drawing in time with speech | `src/draw.js` (timing, fitting to audio length, only redrawing text already on screen), `tools/skeleton.js` (thinning an outline to a centre line) | The skeleton tool works on any glyph outline. Only the per-sound weights in `drWeight` are Hindi (group 3). |
| Build and delivery | `tools/build.js`, `src/sw.js`, `src/shell.html`, `src/start.js` | One self-contained page, artifact variant, PWA with a service worker versioned by hash. |
| Android wrapper | `tools/apk.js`, `android/` | A WebView, text-to-speech bridge, save dialog and back button, with no Gradle. The locale and the strings are Hindi (group 2). |
| Look and feel | `src/style.css` | Greys, purple accent, light and dark themes, click-only input. |
| Authoring workflow | `CLAUDE.md` rules and lessons | Compose every sentence yourself, wrong choices must be plausible, never set two correct answers against each other, add `alt` for every other correct order, use 10+ `fake` forms per unit, and keep a review list. These apply to any language. |

## 2. Keep, but take out the hard-coded Hindi

These are the places a framework would turn into settings in one language config (for example `content/language.json`).

| What is hard-coded | Where | Would become |
| --- | --- | --- |
| Target-script test `/[ऀ-ॿ]/` | `isHi` in `src/engine.js` and `tools/lib.js` | A script regex, or a Unicode script name. For a Latin-script language this test can't tell the two languages apart, so tokens would need marking instead, for example a field per string. |
| Punctuation stripped from tokens `[।?!,.…“”"'()]` and the sentence-final `।` | `PUNCT`, `words()`, `tr()`, `speak()`, `drClean` | A punctuation list per language. |
| Space-separated words | `words()`, `hiTokens`, tile building, alignment | Fine for most languages. Chinese, Japanese and Thai would need a tokenizer or pre-split sentences. |
| `lang="hi"`, `class="hi"` and the field name `hi` | Throughout `src/`, the schema (`hi`, `titleHi`) | A language code setting. The field names could stay as "target" fields or be renamed (`tl`, `titleTl`). |
| Speech language: `/^hi(-\|_\|$)/` voice match, `language:"hi"`, `rate:0.85`, `new Locale("hi","IN")` | `pickVoice`, `speak`, `android/.../MainActivity.java` | Language code, locale and reading rate. |
| Android "No Hindi voice" message and install steps | `android/shim.js` | Strings from the language config. |
| Names and titles: "Hindi practice", "हिन्दी", "Hindi Practice", manifest name, the `HindiAndroid` bridge, package `app.hindipractice`, `window.HINDI` | `src/shell.html`, `src/engine.js` home view, `tools/build.js`, `android/` | App name, native name and package id from the config. Note that a new package id is a new Android app (it won't install over this one). |
| Storage prefix `hindi-practice:` and backup tag `hindi-practice-backup` | `PFX`, `BACKUP_TAG` | Per-app setting. Never change it for an app already in use, or saved progress is lost. |
| Fonts: Mukta and Tiro Devanagari Hindi (Google Fonts), Noto Sans Devanagari (`tools/fonts/`) | `src/shell.html`, `tools/glyphs.js`, `tools/icons.js` | Fonts per script. |
| Icon letters हि | `tools/icons.js` | A glyph or text setting. |
| Gender: `g: m/f` required on nouns, "masculine/feminine noun" in vocab explanations, colouring of the words | `validate.js`, `engine.js` (`GENDER`, `genderize`, vocab `why`) | A list of genders (none, two, three, or noun classes) and their colours. Skip for languages without grammatical gender. |
| Parts of speech `n a p v x` | Schema, `vocabItem` (choices of the same type) | Generic enough. Some languages may want more (classifiers, particles). |
| Romanisation shown under every word, the translit toggle | `TR`, `tr()`, `hiHTML`, `app.translit` | Optional per language. Useful for non-Latin scripts, pointless for Spanish. Some scripts would show a reading instead (furigana, pinyin). |
| "Hindi tutor" in the LLM prompt | `askPrompt` | Language name from the config. |
| Mascot: Motu the peachick (मोटू), a nod to India | `src/motu.js`, `src/motu.css` | The drawing code is generic. The character, its name and the cultural nod would change. |

## 3. Rewrite for each language

| Part | Where | Why it only fits Hindi |
| --- | --- | --- |
| Sound colouring ("Sounds" panel) | `tools/glyphs.js` → `content/glyphs.json` | It parses Noto Sans Devanagari glyph names, aligns consonants, vowel signs, the built-in a, nasal marks and conjuncts with the book's romanisation, and splits fused glyphs. The idea (one colour per sound) carries over to any script where shapes and sounds don't line up one to one. The code does not: it would need a new parser and table per script, and for an alphabetic script with simple spelling it may not be worth it. |
| Stroke centre lines | `tools/strokes.js` → `content/strokes.json` | Generic outline thinning, but it runs on `glyphs.json`, so it depends on the step above. |
| Sound lengths for the pen timing | `drWeight` in `src/draw.js` | Weights for long and short vowels, nasal vowels, aspirated consonants and clusters, read from the romanisation. |
| Word-form generator | `tools/words.js` (`stemClass`, `verbForms`, `nounForms`, `adjForms`, `addV`, `shortV`, `KINDS`) | Hindi noun plurals and obliques, -ā adjective agreement, verb stems, the perfective, subjunctive and future endings, all written in Devanagari vowel signs. Another language needs its own morphology here, or a plain hand-written table of forms. |
| Irregular verbs, pronoun families, "inflects like -ā" words, opposites | `content/authoring/words.js` | Hindi data. The table format (headword → forms with kinds) can be kept. |
| Rule pages | `content/authoring/rules.js` | The format is generic (id, grammar id, rule, why, kinds, members). The rules themselves (gender against the ending, irregular commands…) are Hindi. |
| `agreeWhy` explanation helper | `tools/author.js` | Explains -ā / -e / -ī adjective agreement. Each language would have its own helpers like this. |
| Compound second parts and stop words | `SECOND`, `STOP` in `tools/words.js` | `SECOND` lists Hindi suffixes (घर, वाला, दार, ख़ाना…) used to find "made of" and "used in" links. `STOP` is English and can stay. |
| Romanisation scheme | Ledger values, the CLAUDE.md style rule | The book's scheme (ā ī ū ṛ ṭ ḍ ṇ ś ṣ, nasal vowels with a tilde). Another language would follow its own book or a standard (pinyin, Hepburn, ISO 9). |

## 4. Rewrite for each book

- `content/unitNN.json`, `content/authoring/unitNN.js`, `content/ledger.json`: all content and the order things are taught in.
- The book's page offsets and unit start pages, and the `pdftoppm` instructions in `CLAUDE.md`.
- Book spellings to follow (कुरसी, बहिन, हिन्दी) and the notes on where the book differs from everyday Hindi, kept in `PROGRESS.md`.
- `pilot/index.html` (the Unit 1 pilot) and `tools/port-pilot.js` are history and need not be carried over.
- The manifest description "Practice for Complete Hindi, unit by unit."

## What a framework would need

1. **One language config** holding everything in group 2: language code and locale, script regex, punctuation, fonts, app name and native name, storage prefix, gender list, whether to show romanisation, TTS rate, mascot. The engine, build, validator and Android shim read it instead of the literals listed above.
2. **A morphology plug-in** for `tools/words.js`: a function from (headword, part of speech, gender) to `[form, kind]` pairs, plus a `KINDS` table. Without one, the word pages can still be built from hand-listed forms.
3. **An optional script plug-in** for sound colouring and pen drawing (`glyphs.js`, `drWeight`). The app already copes with the data missing, so a language without one just loses the "Sounds" panel and the drawing.
4. **Generic token handling** for languages written in Latin script, where "is this a target-language word?" can't be answered from the characters. The simplest fix is to treat every token in target-language fields (`hi`, `say`, `ans`, `a`, wrong choices) as target-language, and to mark target words inside English explanations, for example with a delimiter.
5. Keep the ledger, the validator and the authoring rules unchanged. They are what keeps the content honest, whatever the language.
