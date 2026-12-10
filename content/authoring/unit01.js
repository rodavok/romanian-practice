"use strict";
// Unit 1: Bună ziua (Hello). Book chapter 1 = book/text/part0006.txt (no page numbers in the Kindle edition).
// Every sentence here is composed for this app; only the words, the phrases and the pronunciation facts come from the book.
// «…» wraps Romanian inside English prose; tl says whether a multiple-choice item's choices are Romanian.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

// Forms taught by the end of unit 1 (everything the chapter gives a meaning for, as printed in its word list and dialogue).
const forms = [
  "bună", "ziua", "dimineața", "seara", "noapte", "la", "revedere", "da", "nu", "mulțumesc", "vă", "rog", "poftim",
  "scuzați", "vorbiți", "englezește", "românește", "doamnă", "domnule", "domnișoară", "mai", "rar", "bine", "foarte",
  "ce", "faceți", "dar", "dumneavoastră", "așa", "și", "șase", "saci", "Porter", "Enescu"
];
// Deliberately invalid spellings, used as wrong choices. None is a real Romanian word.
const fake = [
  "mulțumesk", "mulțămesc", "multzumesc", "mulțumesț", "revederre", "rivedere", "revedre", "diminețea", "dimineatța",
  "dumnevoastră", "dumneavostră", "dumneavoasră", "romănește", "românesțe", "romanește", "rumânește", "englezesțe",
  "inglezește", "engleșește", "englezeșțe", "englezestte", "dumneavoatră", "dumneavoastă", "dimineșa", "dimiața", "reveder", "mulțunesc", "românesște", "rivederre", "bunnă", "poftimm"
];
const later = [];

const not = (w, why) => [w, `«${w}» is not a Romanian word. ${why}`];
const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const is = (w, en, rest) => [w, `«${lc(w.replace(/[.?!,]/g, ""))}» means ${en}${en.endsWith(".") ? "" : "."}${rest ? " " + rest : ""}`];

const unit = {
  id: "unit1", n: 1, title: "Hello", titleHi: "Bună ziua",
  scope: "Greetings and goodbyes, thank you and please, asking someone to speak more slowly, and the first Romanian sounds.",
  pages: "book chapter 1 (book/text/part0006.txt)",
  skills: {
    greet: "Greetings and farewells", polite: "Polite words", talk: "Everyday exchanges",
    sound: "Pronunciation", spell: "Spelling"
  },
  vocab: [
    {hi: "bună ziua", en: "hello, good afternoon", c: "x"},
    {hi: "bună dimineața", en: "good morning", c: "x"},
    {hi: "bună seara", en: "good evening", c: "x"},
    {hi: "noapte bună", en: "good night", c: "x"},
    {hi: "la revedere", en: "goodbye", c: "x"},
    {hi: "mulțumesc", en: "thank you", c: "x"},
    {hi: "da", en: "yes", c: "x"},
    {hi: "nu", en: "no", c: "x"},
    {hi: "vă rog", en: "please", c: "x"},
    {hi: "poftim", en: "here you are; sorry? (asking for a repeat)", c: "x"},
    {hi: "scuzați", en: "sorry (to apologise)", c: "x"},
    {hi: "bine", en: "well, OK", c: "x"},
    {hi: "foarte bine", en: "very well", c: "x"},
    {hi: "ce mai faceți", en: "how are you?", c: "x"},
    {hi: "dar", en: "but, and", c: "x"},
    {hi: "dumneavoastră", en: "you (polite)", c: "p"},
    {hi: "așa și așa", en: "so so", c: "x"},
    {hi: "vorbiți", en: "you speak; speak!", c: "v"},
    {hi: "englezește", en: "in English", c: "x"},
    {hi: "românește", en: "in Romanian", c: "x"},
    {hi: "mai rar", en: "more slowly", c: "x"},
    {hi: "doamnă", en: "Madam, Mrs", c: "n", g: "f"},
    {hi: "domnule", en: "Sir, Mr", c: "n", g: "m"},
    {hi: "domnișoară", en: "Miss", c: "n", g: "f"},
    {hi: "șase", en: "six", c: "x"},
    {hi: "saci", en: "sacks", c: "n", g: "m"}
  ],
  lessons: [
    {id: "greet", title: "Greetings and goodbyes", desc: "Morning, afternoon, evening, night", skill: "greet", items: [
      gap("g:0", "Bună ___, domnule Porter.", "Good[0] morning[1], Mr[2] Porter[3].", "dimineața", [
        is("ziua", "the afternoon (or a plain hello)", "The English says morning."),
        is("seara", "the evening, after 6 p.m."),
        is("noapte", "night. Good night is «noapte bună», and you say it going to bed."),
        is("revedere", "goodbye only after «la», as in «la revedere»."),
        is("bine", "well. It is not a time of day.")],
        "The book gives «bună dimineața» for good morning. The word «dimineața» is the morning."),
      gap("g:1", "Bună ___, doamnă Enescu.", "Good[0] afternoon[1], Mrs[2] Enescu[3].", "ziua", [
        is("dimineața", "the morning. The English says afternoon."),
        is("seara", "the evening, after 6 p.m."),
        is("noapte", "night. Good night is «noapte bună», and you say it going to bed."),
        is("revedere", "goodbye only after «la», as in «la revedere»."),
        is("rog", "please. It is not a time of day.")],
        "The book gives «bună ziua» for good afternoon. The word «ziua» is the day, and it is also the plain hello."),
      gap("g:2", "Bună ___, domnișoară Enescu.", "Good[0] evening[1], Miss[2] Enescu[3].", "seara", [
        is("ziua", "the afternoon. The English says evening."),
        is("dimineața", "the morning. The English says evening."),
        is("noapte", "night. Good night is «noapte bună», and you say it going to bed."),
        is("revedere", "goodbye only after «la», as in «la revedere»."),
        is("mulțumesc", "thank you. It is not a time of day.")],
        "The book gives «bună seara» for good evening, from 6 p.m. The word «seara» is the evening."),
      mc("g:3", "It is the morning and you meet Mr Porter. What do you say?", "Bună dimineața, domnule Porter.", [
        is("Bună seara, domnule Porter.", "good evening, Mr Porter. It is the morning."),
        is("Noapte bună, domnule Porter.", "good night, Mr Porter. You say that going to bed."),
        is("La revedere, domnule Porter.", "goodbye, Mr Porter. You are arriving, not leaving."),
        is("Bună dimineața, domnișoară Enescu.", "good morning, Miss Enescu. You are speaking to Mr Porter."),
        is("Bună dimineața, doamnă Enescu.", "good morning, Mrs Enescu. You are speaking to Mr Porter.")],
        "You greet a man by name with «domnule» and the greeting for the time of day. Here it is the morning, so «bună dimineața».", {tl: true}),
      mc("g:4", "It is late and you are going to bed. What do you say to your host?", "Noapte bună.", [
        is("La revedere.", "goodbye. It is for taking your leave, not for going to bed."),
        is("Bună seara.", "good evening. It is a greeting for meeting someone."),
        is("Bună dimineața.", "good morning. It is not the morning."),
        is("Bună ziua.", "good afternoon or hello. It is a greeting for meeting someone."),
        is("Vă rog.", "please. It is not a farewell.")],
        "The book gives «noapte bună» for good night when you go to bed.", {tl: true}),
      mc("g:5", "You are leaving Mrs Enescu's office in the afternoon. What do you say?", "La revedere, doamnă Enescu.", [
        is("Bună ziua, doamnă Enescu.", "good afternoon, Mrs Enescu. That greets her when you arrive."),
        is("Bună seara, doamnă Enescu.", "good evening, Mrs Enescu. It is the afternoon, and it greets her when you arrive."),
        is("Noapte bună, doamnă Enescu.", "good night, Mrs Enescu. You say that going to bed."),
        is("La revedere, domnule Porter.", "goodbye, Mr Porter. You are speaking to Mrs Enescu."),
        is("Vă rog, doamnă Enescu.", "please, Mrs Enescu. It is not a farewell.")],
        "The book gives «la revedere» for taking your leave. You add «doamnă» and her name to speak to her.", {tl: true}),
      mc("g:6", "Which greeting does the book give for after 6 p.m.?", "Bună seara", [
        is("Bună ziua", "good afternoon or hello, before the evening."),
        is("Bună dimineața", "good morning."),
        is("Noapte bună", "good night, which you say going to bed."),
        is("La revedere", "goodbye."),
        is("Vă rog", "please.")],
        "The book says «bună seara» is good evening, used after 6 p.m.", {tl: true}),
      meaning("g:7", "Bună seara, doamnă Enescu.", "Good evening, Mrs Enescu.", [
        ["Good morning, Mrs Enescu.", "«bună dimineața» is good morning. This greeting has «seara»."],
        ["Good afternoon, Mrs Enescu.", "«bună ziua» is good afternoon. This greeting has «seara»."],
        ["Good night, Mrs Enescu.", "«noapte bună» is good night. This greeting has «bună seara»."],
        ["Goodbye, Mrs Enescu.", "«la revedere» is goodbye. This greeting has «bună seara»."],
        ["Good evening, Miss Enescu.", "«domnișoară» is Miss. This greeting has «doamnă», Mrs."]],
        "«bună seara» is good evening and «doamnă» is the way to address a woman, so this is “Good evening, Mrs Enescu.”"),
      meaning("g:8", "Noapte bună, domnule Porter.", "Good night, Mr Porter.", [
        ["Good evening, Mr Porter.", "«bună seara» is good evening. This greeting is «noapte bună»."],
        ["Good morning, Mr Porter.", "«bună dimineața» is good morning. This greeting is «noapte bună»."],
        ["Goodbye, Mr Porter.", "«la revedere» is goodbye. This greeting is «noapte bună»."],
        ["Good night, Miss Enescu.", "«domnișoară» is Miss. This greeting has «domnule», Sir."],
        ["Please, Mr Porter.", "«vă rog» is please. This greeting is «noapte bună»."]],
        "«noapte bună» is good night and «domnule» addresses a man, so this is “Good night, Mr Porter.”"),
      meaning("g:9", "Bună dimineața, domnișoară Enescu.", "Good morning, Miss Enescu.", [
        ["Good evening, Miss Enescu.", "«bună seara» is good evening. This greeting has «dimineața»."],
        ["Good night, Miss Enescu.", "«noapte bună» is good night. This greeting is «bună dimineața»."],
        ["Goodbye, Miss Enescu.", "«la revedere» is goodbye. This greeting is «bună dimineața»."],
        ["Good morning, Mrs Enescu.", "«doamnă» is Mrs. This greeting has «domnișoară», Miss."],
        ["Good morning, Mr Porter.", "«domnule» is Sir, and «Porter» is the man's name. This greeting has «domnișoară Enescu»."]],
        "«bună dimineața» is good morning and «domnișoară» is Miss, so this is “Good morning, Miss Enescu.”"),
      mc("g:10", "When does the book say to use «noapte bună»?", "When you are going to bed", [
        ["When you meet someone in the morning", "In the morning you say «bună dimineața»."],
        ["When you leave a shop at noon", "Taking your leave in the day is «la revedere»."],
        ["When you arrive somewhere after 6 p.m.", "After 6 p.m. you greet people with «bună seara»."],
        ["When you ask someone to speak slowly", "That is «vorbiți mai rar, vă rog»."],
        ["When you thank someone", "That is «mulțumesc»."]],
        "The book gives «noapte bună» for good night when you go to bed.", {tl: false}),
      mc("g:11", "Which word do you use to address a woman, as in “Madam”?", "doamnă", [
        is("domnule", "Sir, for a man."),
        is("domnișoară", "Miss, for a young woman."),
        is("dumneavoastră", "you, in the polite form."),
        is("rog", "I ask, as in «vă rog»."),
        is("bine", "well.")],
        "«doamnă» is how the book addresses a woman, as in «bună ziua, doamnă Enescu».", {tl: true}),
      mc("g:12", "Which word do you use to address a man, as in “Sir”?", "domnule", [
        is("doamnă", "Madam, for a woman."),
        is("domnișoară", "Miss, for a young woman."),
        is("dumneavoastră", "you, in the polite form."),
        is("bine", "well."),
        is("mulțumesc", "thank you.")],
        "«domnule» is how the book addresses a man, as in «bună seara, domnule Porter».", {tl: true}),
      mc("g:13", "Which word do you use to address a young woman, as in “Miss”?", "domnișoară", [
        is("doamnă", "Madam, for a woman."),
        is("domnule", "Sir, for a man."),
        is("dumneavoastră", "you, in the polite form."),
        is("vorbiți", "you speak."),
        is("bine", "well.")],
        "«domnișoară» is Miss, as in «bună seara, domnișoară Enescu».", {tl: true})
    ]},

    {id: "polite", title: "Thank you, please and sorry", desc: "Polite words and how to use them", skill: "polite", items: [
      meaning("p:0", "Mulțumesc.", "Thank you.", [
        ["Please.", "«vă rog» is please."],
        ["Sorry.", "«scuzați» is sorry."],
        ["Here you are.", "«poftim» is here you are."],
        ["Goodbye.", "«la revedere» is goodbye."],
        ["Yes.", "«da» is yes."]],
        "«mulțumesc» is thank you."),
      meaning("p:1", "Nu, mulțumesc.", "No, thank you.", [
        ["Yes, please.", "«da» is yes. This starts with «nu»."],
        ["No, please.", "«vă rog» is please. This ends with «mulțumesc»."],
        ["No, sorry.", "«scuzați» is sorry. This ends with «mulțumesc»."],
        ["No, goodbye.", "«la revedere» is goodbye. This ends with «mulțumesc»."],
        ["Not well, thank you.", "«bine» is well, and it is not in this sentence."]],
        "«nu» is no and «mulțumesc» is thank you. This is how the book says no to an offer."),
      mc("p:2", "Someone offers you something you do not want. What do you say?", "Nu, mulțumesc.", [
        is("Da, mulțumesc.", "yes, and thank you. You want to refuse."),
        is("Vă rog.", "please."),
        is("Poftim.", "here you are."),
        is("Scuzați.", "sorry."),
        is("La revedere.", "goodbye.")],
        "To refuse something the book says «nu, mulțumesc».", {tl: true}),
      mc("p:3", "Someone offers you something and you would like it. What do you say?", "Da, mulțumesc.", [
        is("Nu, mulțumesc.", "no, thank you. You want to accept."),
        is("Poftim?", "sorry? It asks for something to be said again."),
        is("Scuzați.", "sorry, for apologising."),
        is("La revedere.", "goodbye."),
        is("Bună seara.", "good evening.")],
        "The book gives «da, mulțumesc» for accepting an offer, where English often says “yes, please”.", {tl: true}),
      gap("p:4", "Nu, ___.", "No[0], {thank you}[1].", "mulțumesc", [
        is("poftim", "here you are."),
        is("scuzați", "sorry."),
        is("bine", "well."),
        is("dar", "but."),
        is("vorbiți", "you speak.")],
        "«mulțumesc» is thank you, so «nu, mulțumesc» is a polite no."),
      gap("p:5", "Vorbiți mai rar, vă ___.", "Speak[0] more[1] slowly[2], please[3+4].", "rog", [
        is("poftim", "here you are."),
        is("scuzați", "sorry."),
        is("bine", "well."),
        is("mulțumesc", "thank you."),
        is("foarte", "very.")],
        "«vă rog» is please. It makes a request polite."),
      meaning("p:6", "Vă rog.", "Please.", [
        ["Thank you.", "«mulțumesc» is thank you."],
        ["Sorry.", "«scuzați» is sorry."],
        ["Here you are.", "«poftim» is here you are."],
        ["Goodbye.", "«la revedere» is goodbye."],
        ["Good night.", "«noapte bună» is good night."]],
        "«vă rog» is please."),
      meaning("p:7", "Scuzați.", "Sorry.", [
        ["Thank you.", "«mulțumesc» is thank you."],
        ["Please.", "«vă rog» is please."],
        ["Goodbye.", "«la revedere» is goodbye."],
        ["Good night.", "«noapte bună» is good night."],
        ["Yes, please.", "«da, mulțumesc» is how the book accepts an offer."]],
        "The book gives «scuzați» for saying sorry, to apologise."),
      mc("p:8", "You bump into someone and want to apologise. What do you say?", "Scuzați.", [
        is("Mulțumesc.", "thank you."),
        is("Poftim?", "sorry? It asks for something to be said again."),
        is("Vă rog.", "please."),
        is("Nu, mulțumesc.", "no, thank you."),
        is("La revedere.", "goodbye.")],
        "To apologise the book gives «scuzați».", {tl: true}),
      mc("p:9", "You did not hear a question properly and want it said again. Which one word do you say?", "Poftim?", [
        ["Scuzați.", "The book gives «scuzați» for apologising. To have something repeated it gives «poftim»."],
        is("Mulțumesc.", "thank you."),
        is("Bine.", "well."),
        is("Da.", "yes."),
        is("Nu.", "no.")],
        "The book gives «poftim?» for “Sorry?” when you want something said again. Your voice goes up at the end.", {tl: true}),
      meaning("p:10", "Poftim?", "Sorry? (asking someone to say it again)", [
        ["Thank you?", "«mulțumesc» is thank you."],
        ["Please?", "«vă rog» is please."],
        ["Goodbye?", "«la revedere» is goodbye."],
        ["How are you?", "«ce mai faceți» is how are you."],
        ["Do you speak English?", "«vorbiți englezește» is do you speak English."]],
        "The book gives «poftim?» for “Sorry?” when you want something said again."),
      mc("p:11", "Someone is speaking too fast for you. What do you say?", "Vorbiți mai rar, vă rog.", [
        is("Vorbiți englezește?", "do you speak English? It does not ask for slower speech."),
        is("Ce mai faceți?", "how are you?"),
        is("Scuzați.", "sorry."),
        is("Nu, mulțumesc.", "no, thank you."),
        is("Foarte bine.", "very well.")],
        "The book gives «vorbiți mai rar, vă rog» for “Speak more slowly, please.”", {tl: true}),
      meaning("p:12", "Mai rar, vă rog.", "More slowly, please.", [
        ["More loudly, please.", "«rar» is slowly, not loudly."],
        ["Say it again, please.", "«mai rar» is more slowly. The sentence does not say again."],
        ["Well, thank you.", "«bine, mulțumesc» is well, thank you."],
        ["Very slowly, thank you.", "«foarte» is very, and «mulțumesc» is thank you. Neither is here."],
        ["More English, please.", "«englezește» is in English, and it is not here."]],
        "«mai rar» is more slowly and «vă rog» is please.")
    ]},

    {id: "talk", title: "How are you?", desc: "Short exchanges and questions", skill: "talk", items: [
      meaning("t:0", "Ce mai faceți?", "How are you?", [
        ["What are you doing?", "The book gives «ce mai faceți» as the set phrase for “How are you?”"],
        ["Where are you from?", "Nothing in the sentence asks about a place."],
        ["What is your name?", "Nothing in the sentence asks about a name."],
        ["Do you speak English?", "«vorbiți englezește» is do you speak English."],
        ["How much is it?", "Nothing in the sentence asks about a price."]],
        "«ce mai faceți» is the book's phrase for “How are you?”"),
      gap("t:1", "Ce mai ___?", "{How are you}[0+1+2]?", "faceți", [
        is("vorbiți", "you speak."),
        is("rog", "I ask, as in «vă rog»."),
        is("bine", "well."),
        is("mulțumesc", "thank you."),
        is("scuzați", "sorry.")],
        "«ce mai faceți» is the whole phrase for “How are you?”. It starts with the question word «ce»."),
      mc("t:2", "Someone asks how you are, and you feel very well. What do you reply?", "Foarte bine, mulțumesc.", [
        is("Așa și așa, mulțumesc.", "so so, thank you. You feel very well."),
        is("Nu, mulțumesc.", "no, thank you. It does not answer how you are."),
        is("Poftim?", "sorry? It asks for something to be repeated."),
        is("La revedere.", "goodbye."),
        is("Scuzați.", "sorry.")],
        "«foarte bine» is very well, and «mulțumesc» politely thanks the person asking.", {tl: true}),
      mc("t:3", "Someone asks how you are, and you feel only so so. What do you reply?", "Așa și așa.", [
        is("Foarte bine.", "very well. You feel only so so."),
        is("Bine, mulțumesc.", "well, thank you. You feel only so so."),
        is("Noapte bună.", "good night."),
        is("Poftim?", "sorry? It asks for something to be repeated."),
        is("La revedere.", "goodbye.")],
        "«așa și așa» is so so.", {tl: true}),
      meaning("t:4", "Așa și așa.", "So so.", [
        ["Very well.", "«foarte bine» is very well."],
        ["Well, thank you.", "«bine, mulțumesc» is well, thank you."],
        ["Goodbye, goodbye.", "«la revedere» is goodbye, and it is not here."],
        ["Yes, yes.", "«da» is yes, and it is not here."],
        ["Please, please.", "«vă rog» is please, and it is not here."]],
        "«așa și așa» is so so."),
      meaning("t:5", "Foarte bine.", "Very well.", [
        ["So so.", "«așa și așa» is so so."],
        ["Well, thank you.", "«mulțumesc» is thank you, and it is not here."],
        ["Very slowly.", "«mai rar» is more slowly."],
        ["Thank you very much.", "«mulțumesc» is thank you, and it is not here."],
        ["Not very well.", "«foarte bine» is very well, with nothing to make it negative."]],
        "«foarte» is very and «bine» is well."),
      meaning("t:6", "Vorbiți englezește?", "Do you speak English?", [
        ["Do you speak Romanian?", "«românește» is in Romanian. This has «englezește»."],
        ["Do you speak slowly?", "«mai rar» is more slowly, and it is not here."],
        ["Do you speak well?", "«bine» is well, and it is not here."],
        ["Is this English?", "«vorbiți» is you speak, so the question is about speaking."],
        ["How do you speak?", "«ce» is the question word, and it is not here."]],
        "«vorbiți» is you speak and «englezește» is in English. Your voice rises at the end."),
      meaning("t:7", "Vorbiți românește?", "Do you speak Romanian?", [
        ["Do you speak English?", "«englezește» is in English. This has «românește»."],
        ["Do you speak Romanian well?", "«bine» is well, and it is not here."],
        ["Do you speak more slowly?", "«mai rar» is more slowly, and it is not here."],
        ["Is that Romanian?", "«vorbiți» is you speak, so the question is about speaking."],
        ["Are you Romanian?", "«vorbiți» is you speak, so the question is about speaking."]],
        "«vorbiți» is you speak and «românește» is in Romanian."),
      meaning("t:8", "Vorbiți bine românește!", "You speak Romanian well!", [
        ["Do you speak Romanian well?", "The sentence ends with «!», not «?». In Romanian the rising voice is what makes a question."],
        ["You speak English well!", "«englezește» is in English. This has «românește»."],
        ["You speak Romanian slowly!", "«mai rar» is more slowly, and «bine» is well. This has «bine»."],
        ["You speak Romanian very well!", "«foarte» is very, and it is not here."],
        ["You speak Romanian badly!", "«bine» is well, not badly."]],
        "«bine» is well and «românește» is in Romanian, so this is a compliment."),
      mc("t:9", "How does the book turn «vorbiți englezește» into a question?", "By raising your voice on the last syllable", [
        ["By adding «ce» at the start", "«ce» is a question word, but the book turns a simple question into one by the voice alone."],
        ["By saying it more slowly", "The book gives «mai rar» for asking someone to slow down, not for making a question."],
        ["By lowering your voice at the end", "The book says to raise the voice, not lower it."],
        ["By adding «nu» at the end", "«nu» is no, not a question marker."],
        ["By saying it twice", "The book does not use repetition to make a question."]],
        "The book says the simplest way to ask a question is to raise your voice on the last syllable.", {tl: false}),
      mc("t:10", "Which of these questions starts with a question word, so it needs no rise in the voice?", "Ce mai faceți?", [
        is("Vorbiți englezește?", "do you speak English? It starts with a verb, so the voice rises."),
        is("Vorbiți românește?", "do you speak Romanian? It starts with a verb, so the voice rises."),
        is("Poftim?", "sorry? The voice rises at the end."),
        is("Vorbiți bine românește?", "do you speak Romanian well? It starts with a verb, so the voice rises."),
        is("Dar dumneavoastră?", "and you? It has no question word, so the voice rises.")],
        "The book says to raise your voice for a question unless it starts with a question word like «ce».", {tl: true}),
      gap("t:11", "Bine, mulțumesc. Dar ___?", "Well[0], {thank you}[1]. And[2] you[3]?", "dumneavoastră", [
        is("bine", "well."),
        is("mulțumesc", "thank you."),
        is("vorbiți", "you speak."),
        is("poftim", "here you are."),
        is("scuzați", "sorry.")],
        "«dumneavoastră» is the polite “you”. «dar dumneavoastră» asks the question back."),
      meaning("t:12", "Dar dumneavoastră?", "And you?", [
        ["How are you?", "«ce mai faceți» is how are you."],
        ["Do you speak English?", "«vorbiți englezește» is do you speak English."],
        ["Are you well?", "«bine» is well, and it is not here."],
        ["And me?", "«dumneavoastră» is you, not me."],
        ["Thank you?", "«mulțumesc» is thank you, and it is not here."]],
        "«dar» joins on and «dumneavoastră» is the polite “you”, so this is “And you?”")
    ]},

    {id: "sound", title: "Sounds and spelling", desc: "What the letters say", skill: "sound", items: [
      mc("s:0", "What does the book say to do with the final i in «vorbiți»?", "Do not pronounce it", [
        ["Say it like ee in sleep", "That is the sound of i inside a word, not at the end."],
        ["Say it like y in yard", "That is the sound of i at the start of a word."],
        ["Stress it", "The book gives no extra stress to a final i."],
        ["Say it like eye", "Romanian i is never said like English eye."],
        ["Say it like ay in day", "Romanian i is never said like ay."]],
        "The book says not to pronounce an i at the end of a word, as in «vorbiți», «scuzați» and «faceți».", {tl: false}),
      mc("s:1", "What sound does the letter ț stand for in «mulțumesc»?", "ts, as in cats", [
        ["t, as in tea", "The comma under the t changes it to ts."],
        ["ch, as in cheese", "The book gives ch for c before i or e."],
        ["sh, as in shop", "The book gives sh for ș."],
        ["z, as in zoo", "ț is not said like z."],
        ["th, as in thin", "ț is not said like th."]],
        "The book says ț is pronounced like the ts of cats.", {tl: false}),
      mc("s:2", "What sound does the letter ș stand for in «șase»?", "sh, as in shop", [
        ["s, as in sun", "The comma under the s changes it to sh."],
        ["ts, as in cats", "The book gives ts for ț."],
        ["ch, as in cheese", "The book gives ch for c before i or e."],
        ["j, as in leisure", "The book gives that sound for j."],
        ["z, as in zoo", "ș is not said like z."]],
        "The book gives ș the sound of sh in shop.", {tl: false}),
      mc("s:3", "How is the c said in «saci», where it comes before i?", "ch, as in cheese", [
        ["k, as in kite", "The book gives k for ch, and c before i or e is different."],
        ["s, as in sun", "c before i is not said like s."],
        ["ts, as in cats", "The book gives ts for ț."],
        ["sh, as in shop", "The book gives sh for ș."],
        ["g, as in give", "The book gives that sound for gh."]],
        "The book says c before i or e is said like the ch of cheese, so «saci» ends in a ch sound.", {tl: false}),
      mc("s:4", "How is the group of letters oa said in «doamnă»?", "wo, as in wonder", [
        ["oa, as in boat", "The book gives wo, as in wonder."],
        ["o, as in pork", "That is the sound of o on its own."],
        ["oo, as in book", "That is the sound of u."],
        ["ou, as in out", "That is a different group of letters."],
        ["wa, as in water", "The book compares oa to the wo of wonder."]],
        "The book says oa is pronounced like the wo of wonder.", {tl: false}),
      mc("s:5", "How is the vowel ă said in «doamnă»?", "Like the u in hurt", [
        ["Like the u in cut", "That is the sound of plain a in the book's list."],
        ["Like the e in pen", "That is the sound of e."],
        ["Like the ee in sleep", "That is the sound of i."],
        ["Like the oo in book", "That is the sound of u."],
        ["Like the o in pork", "That is the sound of o."]],
        "The book gives ă the sound of the vowel in hurt.", {tl: false}),
      mc("s:6", "How is the e at the start of «englezește» said?", "Like ye in yes", [
        ["Like the e in pen", "That is the sound of e inside a word."],
        ["Like the ee in sleep", "That is the sound of i."],
        ["Like the a in cat", "e is not said like a in cat."],
        ["Like the i in sit", "e is not said like i in sit."],
        ["Like the ay in day", "e is not said like ay."]],
        "The book says e at the beginning of a word is said like the ye of yes.", {tl: false}),
      mc("s:7", "Which sound does the letter â in «românește» share?", "The same sound as î", [
        ["The same sound as ă", "ă is like the vowel in hurt. â is a different sound."],
        ["The same sound as a", "a is like the vowel in cut. â is a different sound."],
        ["The same sound as i", "i is like the ee in sleep. â is a different sound."],
        ["The same sound as e", "e is like the vowel in pen. â is a different sound."],
        ["The same sound as o", "o is like the vowel in pork. â is a different sound."]],
        "The book says â and î stand for the same sound, which has no close English equivalent.", {tl: false}),
      mc("s:8", "How is the r in «rar» said?", "Trilled, as in a Scottish r", [
        ["Like the r in English red", "The book says the Romanian r is trilled."],
        ["It is not said", "The r is always said."],
        ["Like the l in lamp", "r is not said like l."],
        ["Like the w in wet", "r is not said like w."],
        ["Like the h in hat", "r is not said like h."]],
        "The book says r is trilled, as in a Scottish r.", {tl: false}),
      mc("s:9", "How does the book say the syllables of a Romanian word are weighted?", "Roughly equal weight to each", [
        ["The first one gets all the stress", "The book gives roughly equal weight to each part."],
        ["The last one gets all the stress", "The book gives roughly equal weight to each part."],
        ["The second to last gets all the stress", "The book gives roughly equal weight to each part."],
        ["Every other syllable is stressed", "The book gives roughly equal weight to each part."],
        ["Only the vowels are stressed", "The book gives roughly equal weight to each part."]],
        "The book says each part of a word gets roughly equal weight, as in res-tau-rant.", {tl: false}),
      mc("s:10", "The book gives the tongue-twister «șase saci, șase saci, șase saci». What does «șase saci» mean?", "six sacks", [
        ["two sacks", "«șase» is six."],
        ["nine sacks", "«șase» is six."],
        ["six chairs", "«saci» is sacks."],
        ["six saints", "«saci» is sacks."],
        ["sixty sacks", "«șase» is six, not sixty."]],
        "«șase» is six and «saci» is sacks.", {tl: false})
    ]},

    {id: "spell", title: "Spell it right", desc: "Pick the correct spelling", skill: "spell", items: [
      mc("sp:0", "Which is the correct spelling of “thank you”?", "mulțumesc", [
        not("mulțumesk", "Romanian does not write k here."),
        not("mulțămesc", "The vowel in the second syllable is u."),
        not("multzumesc", "The ts sound is written with ț."),
        not("mulțumesț", "The word ends in c."),
        not("mulțunesc", "The consonant after u is m.")],
        "«mulțumesc» is thank you, with ț for the ts sound.", {tl: true}),
      mc("sp:1", "Which is the correct spelling of “goodbye”?", "la revedere", [
        ["la revederre", "«revederre» is not a Romanian word. There is only one r before the last e."],
        ["la rivedere", "«rivedere» is not a Romanian word. The first vowel is e."],
        ["la revedre", "«revedre» is not a Romanian word. It has lost a letter before the end."],
        ["la reveder", "«reveder» is not a Romanian word. It ends in e."],
        ["la rivederre", "«rivederre» is not a Romanian word. The word is «revedere»."]],
        "«la revedere» is goodbye, written as two words.", {tl: true}),
      mc("sp:2", "Which is the correct spelling of “good morning”?", "bună dimineața", [
        ["bunnă dimineața", "«bunnă» is not a Romanian word. It has only one n."],
        ["bună diminețea", "«diminețea» is not a Romanian word. The word ends in -ața."],
        ["bună dimineatța", "«dimineatța» is not a Romanian word. The ț is a single letter."],
        ["bună dimiața", "«dimiața» is not a Romanian word. It has lost letters in the middle."],
        ["bună dimineșa", "«dimineșa» is not a Romanian word. The letter before a is ț."]],
        "«bună dimineața» is good morning.", {tl: true}),
      mc("sp:3", "Which is the correct spelling of the polite “you”?", "dumneavoastră", [
        not("dumnevoastră", "The word has the letters ea after the n."),
        not("dumneavostră", "The word has the letters oa in the middle."),
        not("dumneavoasră", "The word has a t before ră."),
        not("dumneavoastă", "The word ends in -ră."),
        not("dumneavoatră", "The word has an s before the t.")],
        "«dumneavoastră» is the polite “you”.", {tl: true}),
      mc("sp:4", "Which is the correct spelling of “in Romanian”?", "românește", [
        not("romănește", "The first vowel after r is o, and the second is â."),
        not("românesțe", "The letter before te is ș."),
        not("romanește", "The vowel after m is â, with a circumflex."),
        not("rumânește", "The first vowel is o."),
        not("românesște", "There is no s before the ș.")],
        "«românește» is in Romanian, with â and ș.", {tl: true}),
      mc("sp:5", "Which is the correct spelling of “in English”?", "englezește", [
        not("englezesțe", "The letter before te is ș."),
        not("inglezește", "The word starts with en."),
        not("engleșește", "The sound after l is z."),
        not("englezeșțe", "The word has ș, then te."),
        not("englezestte", "The sound before te is written ș, and the word has no double t.")],
        "«englezește» is in English.", {tl: true})
    ]},

    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("b:0", "Goodbye[0+1], Mrs[2] Enescu[3].", ["la", "revedere", "doamnă", "Enescu"], [
        ["seara", "«seara» is the evening, and it is not part of the goodbye phrase."],
        ["ziua", "«ziua» is the day, and it is not part of the goodbye phrase."]],
        {alt: [["doamnă", "Enescu", "la", "revedere"]], why: "«la revedere» is goodbye, and the title and name can come after it or before it."}),
      tiles("b:1", "Good[0] evening[1], Mr[2] Porter[3].", ["bună", "seara", "domnule", "Porter"], [
        ["dimineața", "«dimineața» is the morning, and the English says evening."],
        ["domnișoară", "«domnișoară» is Miss, and Mr Porter is a man."]],
        {alt: [["domnule", "Porter", "bună", "seara"]], why: "«bună seara» is good evening, and «domnule Porter» says who you are speaking to. The greeting can come first or last."}),
      tiles("b:2", "Good[0] night[1].", ["noapte", "bună"], [
        ["seara", "«seara» is the evening, and the English says night."],
        ["dimineața", "«dimineața» is the morning, and the English says night."]],
        {alt: [["bună", "noapte"]], why: "The book gives «noapte bună» for good night."}),
      tiles("b:3", "Speak[0] more[1] slowly[2], please[3+4].", ["vorbiți", "mai", "rar", "vă", "rog"], [
        ["foarte", "«foarte» is very, and the English says more."],
        ["bine", "«bine» is well, and the English says slowly."]],
        {alt: [["vă", "rog", "vorbiți", "mai", "rar"]], why: "«vorbiți mai rar» is speak more slowly, and «vă rog» is please. The «vă rog» can come first or last."}),
      tiles("b:4", "{Do you speak}[0] English[1]?", ["vorbiți", "englezește"], [
        ["românește", "«românește» is in Romanian, and the English says English."],
        ["bine", "«bine» is well, and the English does not say well."]],
        {why: "«vorbiți» is you speak and «englezește» is in English. Your voice rises at the end."}),
      tiles("b:5", "{How are you}[0+1+2]?", ["ce", "mai", "faceți"], [
        ["bine", "«bine» is well, and the English is a question."],
        ["vorbiți", "«vorbiți» is you speak, and the English does not say speak."]],
        {why: "«ce mai faceți» is the whole phrase for “How are you?”."}),
      tiles("b:6", "Well[0], {thank you}[1].", ["bine", "mulțumesc"], [
        ["foarte", "«foarte» is very, and the English does not say very."],
        ["da", "«da» is yes, and the English does not say yes."]],
        {alt: [["mulțumesc", "bine"]], why: "«bine» is well and «mulțumesc» is thank you. The two parts can come in either order."}),
      tiles("b:7", "No[0], {thank you}[1].", ["nu", "mulțumesc"], [
        ["da", "«da» is yes, and the English says no."],
        ["poftim", "«poftim» is here you are, and the English says thank you."]],
        {why: "«nu» is no and «mulțumesc» is thank you. This is how the book refuses an offer."}),
      tiles("b:8", "You[0] speak[0] Romanian[2] well[1]!", ["vorbiți", "bine", "românește"], [
        ["englezește", "«englezește» is in English, and the English says Romanian."],
        ["foarte", "«foarte» is very, and the English does not say very."]],
        {alt: [["vorbiți", "românește", "bine"]], why: "«vorbiți» is you speak, «bine» is well and «românește» is in Romanian. The «bine» can come before or after «românește»."}),
      tiles("b:9", "Very[0] well[1].", ["foarte", "bine"], [
        ["mai", "«mai» is more, and the English says very."],
        ["rar", "«rar» is slowly, and the English says well."]],
        {why: "«foarte» is very and «bine» is well."})
    ]}
  ],
  test: {vocab: 5, greet: 3, polite: 3, talk: 3, sound: 3, spell: 2, build: 3},
  _grammar: [
    {id: "final-i", title: "Final i is not pronounced"},
    {id: "rising-question", title: "A simple question is made by raising the voice"},
    {id: "address", title: "Addressing people: doamnă, domnule, domnișoară"}
  ]
};

writeUnit(1, unit, {forms, fake, later});
