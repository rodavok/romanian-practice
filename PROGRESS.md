# Progress

| Unit | Status | Fixed items | Vocab | Test | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Done, validated, click-tested in headless Chromium | 75 | 26 | 22 | book chapter 1 (`book/text/part0006.txt`) |
| 2 | Done, validated, click-tested in headless Chromium | 81 | 58 | 22 | book chapter 2 (`book/text/part0007.txt`) |
| 3 | Done, validated, click-tested in headless Chromium | 85 | 67 | 22 | book chapter 3 (`book/text/part0008.txt`) |

Fixed items: greet 14, polite 13, talk 13, sound 11, spell 6, build 10, read 8 (two passages). Every multiple-choice item has five wrong choices. Declared 31 invalid spellings (`fake`) and no `later` forms yet.

## Items to review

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
