# Progress

| Unit | Status | Fixed items | Vocab | Test | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Done, validated, click-tested in headless Chromium | 75 | 26 | 22 | book chapter 1 (`book/text/part0006.txt`) |
| 2 | Done, validated, click-tested in headless Chromium | 81 | 58 | 22 | book chapter 2 (`book/text/part0007.txt`) |
| 3 | Done, validated, click-tested in headless Chromium | 85 | 67 | 22 | book chapter 3 (`book/text/part0008.txt`) |
| 4 | Done, validated, click-tested in headless Chromium | 88 | 66 | 22 | book chapter 4 (`book/text/part0009.txt`) |
| 5 | Done, validated, click-tested in headless Chromium | 87 | 77 | 22 | book chapter 5 (`book/text/part0010.txt`) |

Fixed items: greet 14, polite 13, talk 13, sound 11, spell 6, build 10, read 8 (two passages). Every multiple-choice item has five wrong choices. Declared 31 invalid spellings (`fake`) and no `later` forms yet.

## Builds

- Voice setup on the APK (2026-12-10): for GrapheneOS, which has no speech engine (its own Speech Services speaks English only). `MainActivity` now tries every installed engine (Google, then SherpaTTS, then the default, eSpeak last) and keeps the first that accepts ro-RO, so the default engine no longer matters. It reports one of three states to the page: ready, no engine, or engines without Romanian. It looks again on every return to the app while there is no voice, and after any store or voice button. The home-screen note (`android/shim.js`) now offers Install SherpaTTS (F-Droid client if one is installed, else f-droid.org), Install Google’s speech engine (only when the Play Store is installed), and Download the Romanian voice in an installed engine: Google's INSTALL_TTS_DATA screen, or SherpaTTS's Manage Languages screen (its INSTALL_TTS_DATA activity is an empty window). Read in the SherpaTTS source, not tried: its model list includes `vits-piper-ro_RO-mihai-medium`, and its service reports a language available by matching the ISO3 code (`ron`), which is what `setLanguage(ro-RO)` sends. Checked in the browser pane with a stubbed bridge (all states, wording, button calls). Not tried on a phone: the engine search, the store hand-offs and the Romanian voice's quality are untested. APK code 494940, same signer (dc557504…ac6f095c).
- Custom daily goal (2026-12-10): a Custom button after the four presets opens a − / + stepper (25 XP steps, 25–1000), the same change as the Hindi app's f2a52d0, committed as ba8767d. Checked in the browser pane (stepping, goal ring). The APK was rebuilt from a clean export of that commit, so without the uncommitted `unit01` and glossary work, with the same signing key: version 0.1.0+2026-12-10-bf1d3ea, code 494906, signer SHA-256 dc557504…ac6f095c (v2/v3 verified). Not yet installed on the phone. The app has no claude.ai page.
- Committed APK (2026-12-10): that same APK (code 494906) is committed as `apk/romanian-practice.apk` and linked from the README's How to install section; `tools/apk.js` now refreshes that copy on every build. A rebuild from HEAD gave the identical page (hash bf1d3ea, glossary included), so the note above is wrong on one point: this APK does have the glossary and the unit 1 wording fix.

## Glossary

22 grammar terms for units 1–5 in `content/authoring/glossary.js`, checked by `node tools/glossary.js` (also run by the validator and the build). Word pages are still off, so the glossary is built on its own (`DATA.gloss`) and has no rule pages. A term opens in the first unit whose questions or explanations use it: unit 1 verb, vowel, consonant, syllable, stress, question word, negative, polite; unit 2 noun, masculine, feminine, neuter, singular, plural, ending, intonation; unit 3 adjective, agreement; unit 4 hyphen, familiar; unit 5 present tense, verb type. Two unit 1 explanations used “ending” in its everyday sense (`p:5`, `t:2`) and were reworded so the term opens in unit 2.

Doubts to check:
- **General statements not from the book**: “most nouns for men are masculine”, “â and î are two spellings of one sound”, ș “like sh” and ț “like ts”, “Romanian spelling does not show which syllable is stressed”, and the verb's ending showing who is meant (so «vreau» needs no “I”).
- **Neuter**: “goes like a masculine one in the singular and like a feminine one in the plural” is the usual rule; the book only says neuters take «un» and «-e»/«-uri».
- **Terms left out** because the explanations use the word in other senses or not at all: “past” (half past five), “number”, “question”, “person”, “case”, “preposition”, “pronoun”, “infinitive”, “gender”. Add them when an explanation uses them as grammar.

## Items to review

### Unit 5
- Fixed items: time 14, num 11, verbs 16, adj 13, shop 13, build 10, read 10 (two passages). 26 distractor forms (`fake`). Items with fewer than five wrong choices (`few`): most of the adjective gap items (`a:0`–`a:2`, `a:4`–`a:6`, `a:8`–`a:10`, `a:12`, `a:14`, `a:15`), because an adjective has only three or four forms and few invalid spellings fit.
- **Book text glitches.** The extracted text has «sferț» (read as sfert), «dorețti» (read as dorești, the you-singular form; the table's other forms are doriți and dorește), «yeț», «uniț» and «ître» (între). The table for «a întreba» prints «întrebăm», which is the correct we-form.
- **«obositor»** is glossed “tired” in the chapter's word list, but the book's examples use it for “tiring” (un program obositor). The vocabulary says “tiring”.
- **Adjective forms.** The four-form, three-form and two-form tables in the book are images; I took the forms from the word list (alb, albă, albi, albe; sec, seacă, seci; mare, mari; obositor, obositoare, obositori) and the book's examples. Neuter plurals are used only where the book shows one (programe obositoare, vinuri seci in the text, cartiere mari); `a:9` states the book's note that «-tor» adjectives share a form in the feminine singular and plural. «obositori» as a masculine plural is from the word list.
- **Gender labels** come from the chapter's word list (un litru masculine, orez, ulei, program, magazin neuter, alimentară, măslină feminine); «kilogram» I labelled neuter myself (the book's list does not give it).
- **«fără» for “to”.** The book translates «e șase fără zece» as “ten to six”; the vocabulary glosses «fără» as “without, to (before the hour)”.
- **12 and 24 hour clocks.** The book says both are used in Romania; I teach only the 12-hour style («e cinci și un sfert») because the chapter gives no 24-hour examples. The colloquial «e cinci jumate» is left out.
- **«te rog»** is the book's form between friends (George and Ion); `s:13` asks for it as “the book's choice”, not as the only correct form.
- **`doi`/`două`:** `b:6` uses «la două» and rejects «doi», following the book's statement that «unu, două and douăsprezece» are used for the times.
- **Numbers.** 21–99 follow the book; «douăzeci și unu/una» and «doi/două» alternatives are not tested. Years follow the book's «o mie nouă sute nouăzeci și doi». «milioane» and larger numbers, the decimal comma and prices in lei with «de» beyond the examples are not covered.
- **Points of the compass** are in an image and are not covered. The Insight on Vlad Dracula and the long exercises (puzzle, matching, number translations) are not used.
- **Verbs.** «dorești» is declared as taught because the chapter's table intends it; it is flagged here. The «-ez» ending of many first-type verbs is only noted in endings.json.
- **Passages** (food shop, what time is it) have no speaker labels. «kilogram» is used in the shop passage and items.

### Unit 4
- Fixed items: way 11, go 13, pron 13, verbs 16, neg 5, plural 10, build 12, read 8 (two passages). 30 distractor forms (`fake`) and 9 real untaught forms (`later`: definite plurals such as autobuzele, hotelurile, stațiile, and a few more). Items with fewer than five wrong choices (`few`): w:5, g:3, pl:0–pl:4, pl:6–pl:8. These are noun-plural and preposition gaps where only four or fewer invalid choices exist.
- **Book text glitches.** The extracted dialogue has damaged letters («î cât», «îainte», «ître», «restauranț», «ticheț»). I read them as «în cât», «înainte», «între», «restaurant», «tichet». The verb table also prints «staăi» for the you form (read as «stați», already taught) and «lau» for «iau».
- **«metrou» gender.** The chapter's noun table lists «metrouri (m)», but «metrou» takes «-uri» like a neuter noun, and unit 2 labels it neuter. I made no claim about its gender in unit 4 items.
- **Gender labels in the vocabulary.** I took them from the chapter's noun table, except that «trecător» is masculine as printed.
- **Pronoun rules.** The book says el replaces a masculine singular noun, ea a feminine singular one, ei a masculine or mixed plural and ele a feminine plural. For neuter nouns it only shows «un carnet are zece bilete» → «el are zece bilete», so `pn:5` uses that example and states no wider rule.
- **tu, dumneata, voi, dumneavoastră.** Items follow the book's descriptions (family, close friend or younger; colleague or subordinate; plural familiar; polite, if in doubt). `pn:6` and `pn:8` ask for the book's choice, and the wrong choices are explained as different uses, not as errors. In real use «dumneata» is also heard in other situations.
- **Verb forms.** «stau», «merg», «iau» and «sunt» serve for both I and they; only «a avea» has «am» against «au». `v:14` states this as in the book's table.
- **No gap items for «a merge» with «ei»/«ele» pronouns** because «merg» is the same as for «eu»; `pn:12` uses «sunt» only.
- **`unde e`.** The book says the short «e» is optional and colloquial. `v:15` asks for it with other «unde …» phrases as wrong choices.
- **Short «n-» forms.** The book gives n-am, n-avem, n-ai, n-aveți, n-are, n-au. Only the pronoun-free written forms are used. Items accept «nu am» as an alternative only in the explanation, since tile alternatives may only use the answer's tiles.
- **Choices with similar meanings.** «Merg cu autobuzul» (I go by bus) and «Iau un autobuz» (I take a bus) are close in meaning, so no item sets them against each other.
- **`doi`/`două`** and **`o`/`un` after prepositions:** the book says nouns often take no «the» after a preposition (la gară, pe stradă) and gives «la o gară» for “at a station”. `w:10` tests that pattern only.
- **Not covered:** the Insight on Hungarians and Germans, the exercises' longer map tasks, and the numerals above twenty. I did not use «dumneata» in a passage.

### Unit 3
- Fixed items: intro 17, people 12, plural 15, howmany 9, number 10, build 12, read 10 (two passages). Declared 44 distractor forms (invalid `fake` forms among them) and 28 real untaught forms (`later`: definite forms such as copiii, casele, cărțile, plural nationalities and professions such as profesori, americani).
- **Genders I supplied.** The book states few genders in this chapter. I gave inginer, medic, doctor, ziarist, profesor, student, american, rus, metru, leu, pește (masculine), the feminines (fată, zi, săptămână, casă, gară, grădină, carte, prăjitură, cofetărie, România, Anglia) and birou, fotoliu (neuter) myself. Check these, and check «medic» next to «doctor» (both glossed “doctor”; the book lists both).
- **`doi`/`două` and `doisprezece`/`douăsprezece`.** Items follow the book's examples (masculine nouns take doi and doisprezece; feminine and neuter take două and douăsprezece). The book states no rule; `nu:2`–`nu:4` say “goes with”, not “must”.
- **`lei`.** «un leu» is glossed “a lion, a leu (money)” because the book uses lei for the money and I wanted the plural to have a use. Only «douăzeci de lei» is used.
- **Colloquial -șpe forms** (unșpe … nouășpe). The book gives them as colloquial; items only ask which short form belongs to which number, and I did not test doișpe or douășpe in sentences.
- **No «un»/«o» after «sunt».** The book leaves «un» and «o» out when you give nationality or work («sunt ziarist»). `pe:10` states this as the book's pattern, not a universal rule.
- **Real forms used as wrong choices.** Definite forms (copiii, casele) and plural nationalities (americani, profesori) are real Romanian that the unit has not taught. They sit in `later`, and each explanation says so (“a real form, meaning …, which the book does not teach yet”).
- **Invented non-words** (`fake`) were chosen to avoid real words. I dropped «cofetări», «cafei» and «rușe»-style candidates that are real or risky, and replaced them with plainly invalid forms; I did not check every one in a dictionary.
- **Not used because unglossed in the chapter:** «stau», «vreți». Unused forms were removed from the ledger list (ani, metri, pești, grădini, fotolii, douășpe, șapteșpe).
- **Passages** (meeting, stay) have no speaker labels. The first uses Ana Costescu and Victor Porter; both names are mine apart from Porter.
- **Endings** added to `content/endings.json`: ă, ea, ie, ou, iu, ură, ele, ii, ri, oară, or, zeci, șpe, sprezece.

### Unit 2
- Fixed items: ask 13, gender 10, plural 11, count 8, neg 11, sound 6, build 12, read 9 (two passages). Declared 13 invalid forms (`fake`) and 10 real untaught forms (`later`: definite plurals such as câinii, sticlele, berile, and sticlei, taxiul).
- **Phrases as vocabulary.** The book lists nouns with their marker (`un hotel`, `o cameră`), so vocabulary entries are written that way. Words after «de» and «cu» appear only in the book's own phrases (`o stație de taxi`, `o sticlă cu vin`, `o sticlă cu apă minerală`); I composed no new «de» or «cu» phrases. The book writes both «sticlă cu vin» (word list) and «sticlă de vin» (dialogue), so I used «cu» in items and kept «de vin» out of any wrong choice.
- **Gender labels.** The book states hotel and taxi, ceai and bilet as neuter, om and câine, român and englez as masculine, and sticlă and bere as feminine. For other nouns I gave the gender myself (telefon, restaurant, spital, autobuz, metrou, vin, WC neuter; copil masculine; pâine, cafea, cameră, stație, farmacie, benzină, apă feminine). Check these. The plural goods (aspirine, antinevralgice, țigări) have no gender in the vocabulary.
- **`taxi` plural.** The book gives «două taxiuri». «două taxi» is also used, so `pl:4` has no «taxi» among its wrong choices.
- **Numbers with lei.** Only 3–10 are used with «lei» (as in the book's exercise). «doi lei» is not used, and the form for 1 is not taught.
- **`doi` and `două`.** The book shows doi with masculine nouns (doi câini, doi români, doi englezi) and două with feminine and neuter nouns (două sticle, două beri, două bilete, două taxiuri). Items follow that pattern; the book states no rule.
- **`unu`/`una`.** Used only as wrong choices («the number one, not “a”»). The book gives no rule for when each is used.
- **`îmi pare rău`** is treated as one phrase, so «îmi», «pare» and «rău» are separate ledger forms but only used together.
- **`nici … nici`** is used as «nici cafea, nici ceai» with a comma between the parts; the book prints the dialogue without one.
- **Intonation.** The chapter's three patterns are tested as stated (high pitch on the question word, on the key word of a yes/no question, a slight fall at the end of a statement). Unit 1's simpler “raise your voice at the end” rule is left as it was.
- **Passages** have no speaker labels. The waiter's and customer's lines are told apart by what they say.
- **Unused forms.** `englezi` is in the ledger (it is in the book's plural table) but no item uses it.
- **Engine fix made during this unit:** English answer choices that contain «marked» Romanian words (or endings such as «-i») were shown with the raw guillemets; they now render as Romanian text, like the rest of the prose.

### Unit 1
- **No page numbers.** The Kindle edition is reflowable; `pages` holds the chapter file instead.
- **Thin chapter.** Chapter 1 teaches about 35 forms and almost no grammar, so the unit leans on phrases, address words, pronunciation facts and spelling. Many items reuse the same few phrases from different angles; none is padded with near-duplicates, but expect repetition.
- `da, mulțumesc` is glossed “yes, please” in the book. I did not set it against “yes, thank you” in any translation item; `p:3` is a situation item (“you would like it”) instead, and its why says “where English often says yes, please”.
- `poftim` is one vocabulary entry (“here you are; sorry? (asking for a repeat)”). The book gives it both ways, told apart by the question mark and the rising voice. `p:9` and `p:10` use only the “Sorry?” sense.
- `vorbiți` is glossed “you speak; speak!”. It is both the present “you speak” and the command; the book uses it both ways (`Vorbiți englezește?`, `Vorbiți mai rar, vă rog`). `t:8` (“You speak Romanian well!”) has no wrong choice that is an imperative reading.
- `Poftim?` and `Vorbiți mai rar, vă rog` both fit “I didn't catch that”. `p:9` asks for “one word”, and `p:11` says “too fast”, so only one fits each. In `p:9` the wrong choice `Scuzați.` is explained as “the book gives scuzați for apologising”, not called wrong.
- **Title case.** The book prints Domnule, Doamnă and Domnișoară with capitals mid-sentence and, in the dialogue, “Bunăziua” as one word and no comma before the address word. The items use lower case and commas (`Bună ziua, doamnă Enescu.`).
- **“Hi”** is answered `Bună` in the book's key (Test yourself 1), but the chapter's word list has no standalone «bună». Used only inside phrases.
- **Single letters are not marked.** Pronunciation items mention ț, ș, ă, â, î and the groups oa, ea unmarked in English text, because a marked token must be a ledger word. They show as plain letters.
- **Rising-voice rule.** `t:9` and `t:10` rely on the book's rule that a simple question is made by raising the voice, “unless you start with an interrogative word”. That rule is simplified by the book.
- **Final i** (`s:0`): the book says not to pronounce it; its own sound table says “almost silent”. The item follows the chapter text.
- **Tile alternatives.** `b:2` accepts «bună noapte» as well as «noapte bună». The book gives only «noapte bună»; «bună noapte» is also heard, but check you are happy to accept it. The other `alt` orders put the address words or `vă rog` first.
- **Passages** have no speaker labels (the format is a list of sentences), so each line names who is spoken to. In the first passage the so-so answer is taken to be Miss Enescu's because it follows the question to her.
- **`dar`** is glossed “but, and”. The book renders «Dar dumneavoastră?» as “And you?”, and the unit does the same in `t:11`, `t:12` and the passages.
- **Names.** Only Porter and Enescu (the book's) are used.
- Sound facts (ț ts, ș sh, c before i ch, oa wo, ă hurt, e at the start ye, â = î, r trilled, even syllable weight) come from the book's sound tables and text; the tables are images, which I read directly.
- **Spelling items** (`sp:0`–`sp:5`) use invented misspellings. None was found in the book's vocabulary lists, but I did not check each against a Romanian dictionary; the word «romănește» pattern (ă for â) is the one a learner is most likely to make.
