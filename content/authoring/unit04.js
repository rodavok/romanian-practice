"use strict";
// Unit 4: Cum să ajung la (Asking the way). Book chapter 4 = book/text/part0009.txt (no page numbers in the Kindle edition).
// Every sentence here is composed for this app; only the words, the phrases and the grammar facts come from the book.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

// New forms taught in unit 4 (the forms of units 1 to 3 are available automatically).
const forms = [
  "spre", "centru", "mergeți", "drept", "înainte", "dreapta", "stânga", "intersecție", "semafor", "stradă", "bulevard", "jos",
  "autobuzul", "metroul", "mașina", "mașină", "merg", "iau", "luați", "coadă", "tichet", "tichete", "carnet", "chioșc", "nevoie",
  "minut", "minute", "cam", "lângă", "între", "simplu", "mai", "dacă", "tu", "el", "ea", "noi", "voi", "ei", "ele", "dumneata",
  "ești", "suntem", "ai", "are", "au", "e", "stau", "stai", "stă", "mergi", "merge", "mergem", "iei", "ia", "luăm", "n-am", "n-avem",
  "n-ai", "n-aveți", "n-are", "n-au", "autobuze", "hoteluri", "stații", "străzi", "mașini", "cozi", "chioșcuri", "orașe", "oraș",
  "metrouri", "trecător", "nu-i"
];
// Deliberately invalid forms, used as wrong choices. None is a real Romanian word.
const fake = [
  "autobuzuri", "autobuzi", "hotele", "hoteli", "stațiuri", "stațe", "strade", "stradi", "mașinuri", "mașinăi", "coadi", "coaduri",
  "coazi", "chioșci", "chioșce", "ticheturi", "tichetă", "orași", "minuți", "minuturi", "stăi", "merje", "mergim", "lau", "ieți", "iea",
  "luăți", "oraște", "semafori", "carneți"
];
// Real forms the unit does not teach (definite forms and the like): allowed only in wrong choices and their explanations.
const later = [
  "autobuzele", "hotelurile", "stațiile", "străzile", "mașinile", "cozile", "chioșcurile", "tichetele", "orașele", "minutele",
  "semafoarele", "carnetele", "trecători", "trecătoare", "orașuri"
];

const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const is = (w, en, rest) => [w, `«${lc(w.replace(/[.?!,]/g, ""))}» means ${en}${en.endsWith(".") ? "" : "."}${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `«${w}» is not a Romanian word. ${why}`];
const real = (w, what, why) => [w, `«${w}» is a real form, ${what}. ${why}`];
const later_ = what => `meaning ${what}, which the book does not teach yet`;
const only = (en, w, why) => [en, `«${w}» ${why}`];

const unit = {
  id: "unit4", n: 4, title: "Asking the way", titleHi: "Cum să ajung la",
  scope: "Asking the way and understanding directions, getting around by bus and on foot, I, you, he, she, we, they, and five verbs in the present.",
  pages: "book chapter 4 (book/text/part0009.txt)",
  skills: {
    way: "Directions", go: "Getting around", pron: "I, you, he, she, we, they", verbs: "Verbs in the present", neg: "Short form of nu", plural: "More plurals"
  },
  vocab: [
    {hi: "spre centru", en: "to the centre of town", c: "x"},
    {hi: "mergeți drept înainte", en: "you go straight ahead", c: "x"},
    {hi: "la dreapta", en: "turn right", c: "x"},
    {hi: "la stânga", en: "turn left", c: "x"},
    {hi: "până la intersecție", en: "go up to the crossroads", c: "x"},
    {hi: "până la semafor", en: "go up to the traffic lights", c: "x"},
    {hi: "pe stradă", en: "go up the street", c: "x"},
    {hi: "pe bulevard", en: "go up the boulevard", c: "x"},
    {hi: "pe jos", en: "on foot", c: "x"},
    {hi: "cu autobuzul", en: "by bus", c: "x"},
    {hi: "cu metroul", en: "by underground", c: "x"},
    {hi: "cu mașina", en: "by car", c: "x"},
    {hi: "aveți nevoie de", en: "you need", c: "x"},
    {hi: "dacă aveți timp", en: "if you have time", c: "x"},
    {hi: "cam în douăzeci de minute", en: "in about twenty minutes", c: "x"},
    {hi: "înainte de", en: "before", c: "x"},
    {hi: "nu-i așa", en: "isn't that so?", c: "x"},
    {hi: "așa este", en: "that's right", c: "x"},
    {hi: "simplu", en: "simple", c: "a"},
    {hi: "mai simplu", en: "simpler", c: "x"},
    {hi: "lângă", en: "beside, next to", c: "x"},
    {hi: "între", en: "between", c: "x"},
    {hi: "spre", en: "towards", c: "x"},
    {hi: "dacă", en: "if", c: "x"},
    {hi: "un autobuz", en: "a bus", c: "n", g: "n"},
    {hi: "un bulevard", en: "a main street", c: "n", g: "n"},
    {hi: "un carnet", en: "a book of tickets", c: "n", g: "n"},
    {hi: "un chioșc", en: "a kiosk", c: "n", g: "n"},
    {hi: "o coadă", en: "a queue", c: "n", g: "f"},
    {hi: "o intersecție", en: "a crossroads", c: "n", g: "f"},
    {hi: "o mașină", en: "a car", c: "n", g: "f"},
    {hi: "un minut", en: "a minute", c: "n", g: "n"},
    {hi: "un oraș", en: "a town", c: "n", g: "n"},
    {hi: "un semafor", en: "traffic lights", c: "n", g: "n"},
    {hi: "o stație", en: "a bus or underground stop", c: "n", g: "f"},
    {hi: "o stradă", en: "a street", c: "n", g: "f"},
    {hi: "un tichet", en: "a ticket", c: "n", g: "n"},
    {hi: "un trecător", en: "a passer by (man)", c: "n", g: "m"},
    {hi: "eu", en: "I", c: "p"},
    {hi: "tu", en: "you (familiar, one person)", c: "p"},
    {hi: "el", en: "he, it", c: "p"},
    {hi: "ea", en: "she, it", c: "p"},
    {hi: "noi", en: "we", c: "p"},
    {hi: "voi", en: "you (familiar, more than one)", c: "p"},
    {hi: "ei", en: "they (men, or men and women)", c: "p"},
    {hi: "ele", en: "they (women)", c: "p"},
    {hi: "dumneata", en: "you (one person, a colleague)", c: "p"},
    {hi: "ești", en: "you are", c: "v"},
    {hi: "suntem", en: "we are", c: "v"},
    {hi: "ai", en: "you have", c: "v"},
    {hi: "are", en: "he, she has", c: "v"},
    {hi: "au", en: "they have", c: "v"},
    {hi: "stau", en: "I stay, they stay", c: "v"},
    {hi: "stai", en: "you stay", c: "v"},
    {hi: "stă", en: "he, she stays", c: "v"},
    {hi: "merg", en: "I go, they go", c: "v"},
    {hi: "mergi", en: "you go", c: "v"},
    {hi: "merge", en: "he, she goes", c: "v"},
    {hi: "mergem", en: "we go", c: "v"},
    {hi: "mergeți", en: "you go", c: "v"},
    {hi: "iau", en: "I take, they take", c: "v"},
    {hi: "iei", en: "you take", c: "v"},
    {hi: "ia", en: "he, she takes", c: "v"},
    {hi: "luăm", en: "we take", c: "v"},
    {hi: "luați", en: "you take", c: "v"},
    {hi: "n-am", en: "I do not have", c: "v"}
  ],
  lessons: [
    {id: "way", title: "Directions", desc: "Left, right, straight on, and where things are", skill: "way", items: [
      meaning("w:0", "Mergeți drept înainte.", "You go straight ahead.", [
        ["You turn left.", "«la stânga» is turn left, and it is not here."],
        ["You turn right.", "«la dreapta» is turn right, and it is not here."],
        ["You go up to the crossroads.", "«până la intersecție» is go up to the crossroads, and it is not here."],
        ["You go up the street.", "«pe stradă» is go up the street, and it is not here."],
        ["You are going on foot.", "«pe jos» is on foot, and it is not here."]],
        "«mergeți» is you go and «drept înainte» is straight ahead."),
      meaning("w:1", "Mergeți la dreapta.", "You turn right.", [
        ["You turn left.", "«dreapta» is right, and left is «stânga»."],
        ["You go straight ahead.", "«drept înainte» is straight ahead, and it is not here."],
        ["You go up to the traffic lights.", "«până la semafor» is go up to the traffic lights, and it is not here."],
        ["You go up the boulevard.", "«pe bulevard» is go up the boulevard, and it is not here."],
        ["You go right up the street.", "«pe stradă» is go up the street, and it is not here."]],
        "«la dreapta» is turn right. The book gives «mergeți la dreapta» as the whole instruction."),
      mc("w:2", "Someone asks you the way and you want to say “Turn left.” What do you say?", "Mergeți la stânga.", [
        is("Mergeți la dreapta.", "you turn right."),
        is("Mergeți drept înainte.", "you go straight ahead."),
        is("Mergeți până la semafor.", "you go up to the traffic lights."),
        is("Mergeți pe stradă.", "you go up the street."),
        is("Mergeți pe jos.", "you go on foot.")],
        "«la stânga» is turn left, and «la dreapta» is turn right.", {tl: true}),
      gap("w:3", "Mergeți ___ înainte.", "{You go}[0] straight[1] ahead[2].", "drept", [
        is("la", "to, at."), is("pe", "on."), is("cu", "with."), is("spre", "towards."), is("până", "as far as.")],
        "«drept înainte» is straight ahead."),
      gap("w:4", "Mergeți ___ la semafor, apoi la dreapta.", "{Go as far as}[0+1+2] {the traffic lights}[3], then[4] {turn right}[5+6].", "până", [
        is("pe", "on."), is("spre", "towards."), is("între", "between."), is("lângă", "next to."), is("cu", "with.")],
        "«până la semafor» is as far as the traffic lights. «apoi la dreapta» is then turn right."),
      gap("w:5", "Mergeți ___ stradă până la semafor.", "{Go up}[0+1] {the street}[2] {as far as the traffic lights}[3+4+5].", "pe", [
        is("între", "between."), is("cu", "with."), is("de", "of."), is("până", "as far as.")],
        "«pe stradă» is up the street. The book also says «pe bulevard», up the boulevard.", {few: true}),
      mc("w:6", "Which word means “next to”?", "lângă", [
        is("între", "between."), is("spre", "towards."), is("până", "as far as."), is("pe", "on."), is("cu", "with.")],
        "«lângă» is next to, as in «lângă farmacie».", {tl: true}),
      mc("w:7", "Which word means “between”?", "între", [
        is("lângă", "next to."), is("spre", "towards."), is("până", "as far as."), is("pe", "on."), is("cu", "with.")],
        "«între» is between. The book writes «între hotel și restaurant».", {tl: true}),
      gap("w:8", "Cum merg ___ gară, vă rog?", "{How do I get}[0+1] to[2] the station[3], please[4+5]?", "spre", [
        is("între", "between."), is("până", "as far as."), is("pe", "on."), is("de", "of."), is("cu", "with.")],
        "«spre gară» is towards the station. The book's question is «cum merg spre gară, vă rog?»."),
      meaning("w:9", "Spre centru, vă rog?", "To the centre of town, please?", [
        ["Where is the centre of town, please?", "«unde este» is where is, and it is not here."],
        ["Do you go to the centre of town?", "«mergeți» is you go, and it is not here."],
        ["How much is it to the centre of town?", "«cât costă» is how much, and it is not here."],
        ["I am going to the centre of town.", "«merg» is I go, and it is not here."],
        ["To the station, please?", "«gară» is station, and it is not here."]],
        "«spre centru» is to the centre of town. It is the simplest way to ask on foot, with «vă rog»."),
      mc("w:10", "Which means “at a crossroads”?", "la o intersecție", [
        is("la intersecție", "at the crossroads, with no «o»."),
        is("pe o intersecție", "on a crossroads."),
        is("spre o intersecție", "towards a crossroads."),
        is("până la o intersecție", "as far as a crossroads."),
        is("între o intersecție", "between a crossroads, which needs two things to be between.")],
        "The book gives «la intersecție» for at the crossroads and «la o intersecție» for at a crossroads.", {tl: true})
    ]},

    {id: "go", title: "Getting around", desc: "By bus, by car, on foot, and tickets", skill: "go", items: [
      meaning("g:0", "Merg cu autobuzul.", "I am going by bus.", [
        ["I am going by car.", "«cu mașina» is by car, and it is not here."],
        ["I am going by underground.", "«cu metroul» is by underground, and it is not here."],
        ["I am going on foot.", "«pe jos» is on foot, and it is not here."],
        ["You are going by bus.", "«merg» is I go, and «mergeți» is you go."],
        ["We are going by bus.", "«merg» is I go, and «mergem» is we go."]],
        "«merg» is I go and «cu autobuzul» is by bus."),
      meaning("g:1", "Mergeți pe jos?", "Are you on foot?", [
        ["Are you going by bus?", "«cu autobuzul» is by bus, and it is not here."],
        ["Are you going by car?", "«cu mașina» is by car, and it is not here."],
        ["Are you going by underground?", "«cu metroul» is by underground, and it is not here."],
        ["Where are you going?", "«unde» is where, and it is not here."],
        ["Do you have a car?", "«aveți» is you have, and it is not here."]],
        "«pe jos» is on foot."),
      meaning("g:2", "Cu ce mergeți?", "How are you getting there?", [
        ["Are you on foot?", "«pe jos» is on foot, and it is not here."],
        ["How long will it take you?", "«cât timp» is how long, and it is not here."],
        ["What do you want?", "«ce doriți» is what would you like."],
        ["Who is going with you?", "«cu» is with, but «ce» is what, not who."],
        ["How much does it cost?", "«cât costă» is how much does it cost."]],
        "«cu ce» is by what, so «cu ce mergeți» asks how you are going. The answer is «cu autobuzul», «cu mașina» or «pe jos»."),
      gap("g:3", "Merg ___ mașina.", "{I go}[0] {by car}[1+2].", "cu", [
        is("pe", "on."), is("de", "of."), is("între", "between."), is("până", "as far as.")],
        "«cu mașina» is by car.", {few: true}),
      gap("g:4", "Merg ___ jos.", "{I go}[0] {on foot}[1+2].", "pe", [
        is("cu", "with."), is("la", "to, at."), is("de", "of."), is("între", "between."), is("până", "as far as.")],
        "«pe jos» is on foot."),
      mc("g:5", "You are going by underground. What do you say?", "Merg cu metroul.", [
        is("Merg cu autobuzul.", "I go by bus."),
        is("Merg cu mașina.", "I go by car."),
        is("Merg pe jos.", "I go on foot."),
        is("Mergeți cu metroul.", "you go by underground."),
        is("Mergem cu metroul.", "we go by underground.")],
        "«cu metroul» is by underground, and «merg» is I go.", {tl: true}),
      meaning("g:6", "Iau un autobuz.", "I am taking a bus.", [
        ["I am taking a ticket.", "«un tichet» is a ticket, and «un autobuz» is a bus."],
        ["You are taking a bus.", "«iau» is I take, and «luați» is you take."],
        ["We are taking a bus.", "«iau» is I take, and «luăm» is we take."],
        ["I am waiting for a bus.", "«stau» is I stay, and it is not here."],
        ["I have a bus.", "«am» is I have, and «iau» is I take."]],
        "«iau» is I take and «un autobuz» is a bus."),
      meaning("g:7", "Stați la coadă la tichete.", "You queue up for tickets.", [
        ["You wait at the stop.", "«în stație» is at the stop, and it is not here."],
        ["You need a ticket.", "«aveți nevoie» is you need, and it is not here."],
        ["You get tickets from the kiosk.", "«de la chioșc» is from the kiosk, and it is not here."],
        ["We queue up for tickets.", "«stați» is you stay, and «stăm» is we stay."],
        ["You have tickets.", "«aveți» is you have, and it is not here."]],
        "«stați la coadă» is you queue up, and «la tichete» says for what."),
      meaning("g:8", "Aveți nevoie de un tichet.", "You need a ticket.", [
        ["You have a ticket.", "«aveți» is you have, but with «nevoie de» it is you need."],
        ["I need a ticket.", "«aveți» is you have, and «am» is I have."],
        ["You want a ticket.", "«vreau» is I want, and «nevoie de» is need."],
        ["You need a book of tickets.", "«un carnet de tichete» is a book of tickets, and this has «un tichet»."],
        ["You are taking a ticket.", "«luați» is you take, and it is not here."]],
        "«aveți nevoie de» is you need. The book gives it for “You need a ticket”."),
      meaning("g:9", "Luați tichete de la chioșc.", "You get tickets from the kiosk.", [
        ["You get tickets at the station.", "«gară» is station, and «chioșc» is kiosk."],
        ["You queue at the kiosk.", "«stați la coadă» is you queue, and it is not here."],
        ["You need tickets from the kiosk.", "«aveți nevoie» is you need, and «luați» is you take."],
        ["I take tickets from the kiosk.", "«luați» is you take, and «iau» is I take."],
        ["You get a bus at the kiosk.", "«autobuz» is bus, and this has «tichete»."]],
        "«luați» is you take, «tichete» is tickets and «de la chioșc» is from the kiosk."),
      meaning("g:10", "De unde iau un tichet?", "Where do I get a ticket from?", [
        ["How much is a ticket?", "«cât costă» is how much, and it is not here."],
        ["Where do you get a ticket from?", "«iau» is I take, and «luați» is you take."],
        ["Do I need a ticket?", "«aveți nevoie» is you need, and it is not here."],
        ["Where is the ticket?", "«unde este» is where is, and «de unde» is from where."],
        ["Where do I get a bus from?", "«un autobuz» is a bus, and this has «un tichet»."]],
        "«de unde» is from where, «iau» is I take and «un tichet» is a ticket."),
      meaning("g:11", "În cât timp sunt la gară?", "How long will it take me to get to the station?", [
        ["How long are you staying at the station?", "«stați» is you stay, and it is not here."],
        ["How much is it to the station?", "«cât costă» is how much, and it is not here."],
        ["How do I get to the station?", "«cum merg» is how do I go, and it is not here."],
        ["Where is the station?", "«unde este» is where is, and it is not here."],
        ["How long will it take you to get to the station?", "«sunt» is I am, and «sunteți» is you are."]],
        "«în cât timp» is in how long, so «în cât timp sunt la gară» asks how long it will take to be at the station."),
      meaning("g:12", "Cam în douăzeci de minute.", "In about twenty minutes.", [
        ["In exactly twenty minutes.", "«cam» is about."],
        ["In about two minutes.", "«douăzeci» is twenty, and two is «două»."],
        ["In about twelve minutes.", "«douăsprezece» is twelve, and «douăzeci» is twenty."],
        ["In about ten minutes.", "«zece» is ten, and «douăzeci» is twenty."],
        ["In about twenty lei.", "«lei» is the money, and «minute» is minutes."]],
        "«cam» is about, «douăzeci de» is twenty and «minute» is minutes. The book uses «de» after twenty.")
    ]},

    {id: "pron", title: "I, you, he, she, we, they", desc: "The subject words and when to use tu and dumneavoastră", skill: "pron", items: [
      mc("pn:0", "Which word means “we”?", "noi", [
        is("voi", "you, more than one."), is("eu", "I."), is("ei", "they, men."), is("ele", "they, women."), is("tu", "you, one person.")],
        "«noi» is we, as in «noi avem» we have.", {tl: true}),
      mc("pn:1", "Ana is a woman. Which word does the book use in place of «Ana»?", "ea", [
        is("el", "he."), is("ei", "they, men."), is("ele", "they, women."), is("eu", "I."), is("noi", "we.")],
        "«ea» is she. The book gives «Ana are» and «ea are» as the same thing.", {tl: true}),
      mc("pn:2", "George is a man. Which word does the book use in place of «George»?", "el", [
        is("ea", "she."), is("ei", "they, men."), is("ele", "they, women."), is("tu", "you."), is("noi", "we.")],
        "«el» is he. The book gives «George are» and «el are» as the same thing.", {tl: true}),
      mc("pn:3", "Which word replaces «George și Ana», a man and a woman together?", "ei", [
        is("ele", "they, women only."), is("el", "he."), is("ea", "she."), is("voi", "you, more than one."), is("noi", "we.")],
        "The book uses «ei» for two or more masculine nouns, and for a mixed group as long as there is one masculine noun.", {tl: true}),
      mc("pn:4", "Which word replaces two women, «două fete»?", "ele", [
        is("ei", "they, men, or men and women."), is("ea", "she."), is("el", "he."), is("voi", "you, more than one."), is("noi", "we.")],
        "The book uses «ele» for two or more feminine nouns only.", {tl: true}),
      gap("pn:5", "___ are zece bilete.", "{It has}[0+1] ten[2] tickets[3].", "El", [
        is("Ea", "she."), is("Ei", "they, men."), is("Ele", "they, women."), is("Noi", "we."), is("Eu", "I.")],
        "The book writes «un carnet are zece bilete» and «el are zece bilete», using «el» for a book of tickets."),
      mc("pn:6", "You are talking to a close friend. Which word does the book give for “you”?", "tu", [
        is("dumneavoastră", "you, polite."), is("dumneata", "you, a colleague."), is("voi", "you, more than one."), is("ei", "they."), is("noi", "we.")],
        "The book says «tu» is for a member of your family, a close friend or someone younger than you.", {tl: true}),
      mc("pn:7", "You are talking to two close friends. Which word does the book give for “you”?", "voi", [
        is("tu", "you, one person."), is("dumneata", "you, a colleague."), is("dumneavoastră", "you, polite."), is("ei", "they."), is("ele", "they, women.")],
        "The book says «voi» is for two or more people you are on familiar terms with.", {tl: true}),
      mc("pn:8", "You are talking to a stranger who is older than you. Which word does the book recommend?", "dumneavoastră", [
        is("tu", "you, familiar."), is("dumneata", "you, a colleague."), is("voi", "you, familiar, more than one."), is("el", "he."), is("ea", "she.")],
        "The book says «dumneavoastră» is for a stranger or someone older or senior, and that you choose it if in doubt.", {tl: true}),
      gap("pn:9", "Dumneavoastră ___ studentă?", "{Are you}[0+1] a student[2]?", "sunteți", [
        is("ești", "you are, with «tu»."), is("este", "he, she is."), is("sunt", "I am."), is("suntem", "we are."), is("e", "is, in colloquial speech.")],
        "The book says «dumneavoastră» and «voi» go with the plural form, so «dumneavoastră sunteți»."),
      gap("pn:10", "Dumneata ___ inginer.", "{You are}[0+1] an engineer[2].", "ești", [
        is("sunteți", "you are, with «dumneavoastră»."), is("sunt", "I am."), is("este", "he, she is."), is("suntem", "we are."), is("e", "is, in colloquial speech.")],
        "The book says «tu» and «dumneata» go with the singular form «ești»."),
      gap("pn:11", "Voi ___ români.", "{You}[0] are[1] Romanians[2].", "sunteți", [
        is("ești", "you are, with «tu»."), is("sunt", "I am."), is("este", "he, she is."), is("suntem", "we are."), is("e", "is, in colloquial speech.")],
        "«voi» is you, more than one, and the book gives it the plural form «sunteți»."),
      gap("pn:12", "Ei ___ englezi.", "{They}[0] are[1] Englishmen[2].", "sunt", [
        is("suntem", "we are."), is("sunteți", "you are."), is("ești", "you are, with «tu»."), is("este", "he, she is."), is("e", "is, in colloquial speech.")],
        "The book gives «sunt» for both I am and they are.")
    ]},

    {id: "verbs", title: "Verbs in the present", desc: "A fi, a avea, a sta, a merge and a lua", skill: "verbs", items: [
      gap("v:0", "Noi ___ două tichete.", "{We have}[0+1] two[2] tickets[3].", "avem", [
        is("am", "I have."), is("ai", "you have, with «tu»."), is("aveți", "you have, more than one."), is("are", "he, she has."), is("au", "they have.")],
        "«noi avem» is we have."),
      gap("v:1", "Tu ___ nevoie de un tichet.", "{You need}[0+1+2+3] {a ticket}[4+5].", "ai", [
        is("am", "I have."), is("avem", "we have."), is("aveți", "you have, more than one."), is("are", "he, she has."), is("au", "they have.")],
        "«tu ai» is you have, so «ai nevoie de» is you need."),
      gap("v:2", "Ana ___ trei copii.", "Ana[0] {has}[1] three[2] children[3].", "are", [
        is("am", "I have."), is("ai", "you have."), is("avem", "we have."), is("aveți", "you have, more than one."), is("au", "they have.")],
        "«ea are» is she has, so «Ana are» is Ana has."),
      gap("v:3", "Ei ___ doi băieți.", "{They have}[0+1] two[2] boys[3].", "au", [
        is("am", "I have."), is("ai", "you have."), is("avem", "we have."), is("aveți", "you have, more than one."), is("are", "he, she has.")],
        "«ei au» is they have."),
      gap("v:4", "Eu ___ la hotel.", "{I am staying}[0+1] {in a hotel}[2+3].", "stau", [
        is("stai", "you stay."), is("stă", "he, she stays."), is("stăm", "we stay."), is("stați", "you stay, more than one."), not("stăi", "The form for you is «stai».")],
        "«eu stau» is I stay. The same form «stau» also means they stay."),
      gap("v:5", "Cât timp ___ Victor în România?", "{How long}[0+1] {is Victor staying}[2+3] in[4] Romania[5]?", "stă", [
        is("stau", "I stay, or they stay."), is("stai", "you stay."), is("stăm", "we stay."), is("stați", "you stay, more than one."), not("stăi", "The form for you is «stai».")],
        "«el stă» is he stays, so «Victor stă» is Victor stays."),
      gap("v:6", "Noi ___ la hotel.", "{We are staying}[0+1] {in a hotel}[2+3].", "stăm", [
        is("stau", "I stay, or they stay."), is("stai", "you stay."), is("stă", "he, she stays."), is("stați", "you stay, more than one."), not("stăi", "The form for you is «stai».")],
        "«noi stăm» is we stay."),
      gap("v:7", "Tu ___ spre gară?", "{Are you going}[0+1] {to the station}[2+3]?", "mergi", [
        is("merg", "I go, or they go."), is("merge", "he, she goes."), is("mergem", "we go."), is("mergeți", "you go, more than one."), not("merje", "The form for you is «mergi».")],
        "«tu mergi» is you go. The book says the endings in «-i» are for one person."),
      gap("v:8", "Ea ___ pe jos.", "{She goes}[0+1] {on foot}[2+3].", "merge", [
        is("merg", "I go, or they go."), is("mergi", "you go."), is("mergem", "we go."), is("mergeți", "you go, more than one."), not("mergim", "The form for we is «mergem».")],
        "«ea merge» is she goes."),
      gap("v:9", "Noi ___ cu autobuzul.", "{We go}[0+1] {by bus}[2+3].", "mergem", [
        is("merg", "I go, or they go."), is("mergi", "you go."), is("merge", "he, she goes."), is("mergeți", "you go, more than one."), not("mergim", "The form for we is «mergem».")],
        "«noi mergem» is we go."),
      gap("v:10", "Eu ___ un autobuz.", "{I take}[0+1] a[2] bus[3].", "iau", [
        is("iei", "you take."), is("ia", "he, she takes."), is("luăm", "we take."), is("luați", "you take, more than one."), not("lau", "The form for I is «iau».")],
        "«eu iau» is I take. The same form «iau» also means they take."),
      gap("v:11", "Tu ___ un tichet?", "{Are you taking}[0+1] a[2] ticket[3]?", "iei", [
        is("iau", "I take, or they take."), is("ia", "he, she takes."), is("luăm", "we take."), is("luați", "you take, more than one."), not("ieți", "The form for you is «iei».")],
        "«tu iei» is you take."),
      gap("v:12", "El ___ un taxi.", "{He takes}[0+1] a[2] taxi[3].", "ia", [
        is("iau", "I take, or they take."), is("iei", "you take."), is("luăm", "we take."), is("luați", "you take, more than one."), not("iea", "The form for he is «ia».")],
        "«el ia» is he takes."),
      gap("v:13", "Voi ___ autobuzul?", "{Are you taking}[0+1] {the bus}[2]?", "luați", [
        is("luăm", "we take."), is("iau", "I take, or they take."), is("iei", "you take, one person."), is("ia", "he, she takes."), not("luăți", "The form for you is «luați».")],
        "«voi luați» is you take, more than one."),
      mc("v:14", "Which pair is the same in the book for “I” and “they”?", "«stau» is I stay and they stay", [
        ["«am» is I have and they have", "«am» is I have, and «au» is they have."],
        ["«sunt» is I am and we are", "«sunt» is I am and they are, and «suntem» is we are."],
        ["«iei» is I take and they take", "«iei» is you take, and «iau» is I take and they take."],
        ["«mergem» is I go and they go", "«mergem» is we go, and «merg» is I go and they go."],
        ["«ia» is I take and they take", "«ia» is he, she takes."]],
        "The book gives the same form for I and they in «sunt», «stau», «merg» and «iau». Only the verb for “have” differs: «am» and «au».", {tl: false}),
      mc("v:15", "How is «unde este» often said in colloquial speech, according to the book?", "unde e", [
        is("unde ești", "where are you."), is("unde ai", "where do you have."), is("unde ia", "where he takes."), is("unde au", "where they have."), is("unde sunt", "where are they.")],
        "The book says «este» has an optional short form «e» which is often used in colloquial speech.", {tl: true})
    ]},

    {id: "neg", title: "Short form of nu", desc: "n-am, n-avem and the others", skill: "neg", items: [
      meaning("n:0", "N-am timp.", "I do not have time.", [
        ["We do not have time.", "«n-am» is I do not have, and «n-avem» is we do not have."],
        ["You do not have time.", "«n-am» is I do not have, and «n-ai» is you do not have."],
        ["I have time.", "«n-am» is the negative, and «am» is I have."],
        ["I do not know.", "«știu» is I know, and it is not here."],
        ["He does not have time.", "«n-am» is I do not have, and «n-are» is he does not have."]],
        "«n-am» is the short form of «nu am», I do not have."),
      meaning("n:1", "N-aveți tichete.", "You do not have tickets.", [
        ["You have tickets.", "The short form of «nu» makes this negative."],
        ["We do not have tickets.", "«n-aveți» is you do not have, and «n-avem» is we do not have."],
        ["They do not have tickets.", "«n-aveți» is you do not have, and «n-au» is they do not have."],
        ["You need tickets.", "«aveți nevoie» is you need, and this has «n-aveți»."],
        ["You are not taking tickets.", "«luați» is you take, and «n-aveți» is you do not have."]],
        "«n-aveți» is the short form of «nu aveți», you do not have."),
      mc("n:2", "How does the book write «nu are» when «nu» is shortened?", "n-are", [
        is("n-am", "I do not have."), is("n-ai", "you do not have."), is("n-au", "they do not have."), is("n-avem", "we do not have."), is("n-aveți", "you do not have, more than one.")],
        "The book gives «n-are» for he, she does not have.", {tl: true}),
      mc("n:3", "How does the book write «nu» when it is shortened before a form of the verb for “have”?", "With a hyphen, as in n-am", [
        ["Without a hyphen, as in nam", "The book says it is followed in writing by a hyphen."],
        ["With a space, as in n am", "The book writes it with a hyphen."],
        ["It is always «nu», never shortened", "The book gives a short form, such as «n-am»."],
        ["With a hyphen before every verb", "The book gives the short form only before forms of the verb for “have”."],
        ["With a hyphen after the verb, as in am-n", "The hyphen joins the short form to the verb that follows it."]],
        "The book says «nu» may be reduced before the forms of the verb for “have”, and is then written with a hyphen: «n-am», «n-avem», «n-ai».", {tl: false}),
      mc("n:4", "Which is the negative of «au», they have?", "n-au", [
        is("n-am", "I do not have."), is("n-ai", "you do not have."), is("n-are", "he, she does not have."), is("n-avem", "we do not have."), is("n-aveți", "you do not have, more than one.")],
        "The book gives «n-au» for they do not have.", {tl: true})
    ]},

    {id: "plural", title: "More plurals", desc: "Autobuze, hoteluri, stații, străzi, mașini", skill: "plural", items: [
      gap("pl:0", "Aici sunt trei ___.", "Here[0] are[1] three[2] buses[3].", "autobuze", [
        is("autobuz", "bus, one only."),
        real("autobuzele", later_("the buses"), "The sentence has «trei», three."),
        not("autobuzuri", "The plural of «autobuz» is «autobuze»."),
        not("autobuzi", "The plural of «autobuz» is «autobuze».")],
        "«autobuz» takes «-e» in the plural: «autobuze».", {few: true}),
      gap("pl:1", "Aici sunt două ___.", "Here[0] are[1] two[2] hotels[3].", "hoteluri", [
        is("hotel", "hotel, one only."),
        real("hotelurile", later_("the hotels"), "The sentence has «două», two."),
        not("hotele", "The plural of «hotel» is «hoteluri»."),
        not("hoteli", "The plural of «hotel» is «hoteluri».")],
        "«hotel» takes «-uri» in the plural: «hoteluri».", {few: true}),
      gap("pl:2", "Aici sunt două ___.", "Here[0] are[1] two[2] stops[3].", "stații", [
        is("stație", "stop, one only."),
        real("stațiile", later_("the stops"), "The sentence has «două», two."),
        not("stațiuri", "The plural of «stație» is «stații»."),
        not("stațe", "The plural of «stație» is «stații».")],
        "A noun in «-ie» ends in «-ii» in the plural: «stație», «stații».", {few: true}),
      gap("pl:3", "Aici sunt două ___.", "Here[0] are[1] two[2] streets[3].", "străzi", [
        is("stradă", "street, one only."),
        real("străzile", later_("the streets"), "The sentence has «două», two."),
        not("strade", "The plural of «stradă» is «străzi»."),
        not("stradi", "The plural of «stradă» is «străzi».")],
        "«stradă» becomes «străzi», with «-i», and a letter changes too.", {few: true}),
      gap("pl:4", "Aici sunt două ___.", "Here[0] are[1] two[2] cars[3].", "mașini", [
        is("mașină", "car, one only."),
        real("mașinile", later_("the cars"), "The sentence has «două», two."),
        not("mașinuri", "The plural of «mașină» is «mașini»."),
        not("mașinăi", "The plural of «mașină» is «mașini».")],
        "«mașină» takes «-i» in the plural: «mașini».", {few: true}),
      gap("pl:5", "La stație sunt două ___.", "{At the stop}[0+1] there are[2] two[3] queues[4].", "cozi", [
        is("coadă", "queue, one only."),
        real("cozile", later_("the queues"), "The sentence has «două», two."),
        not("coadi", "The plural of «coadă» is «cozi»."),
        not("coaduri", "The plural of «coadă» is «cozi»."),
        not("coazi", "The plural of «coadă» is «cozi».")],
        "«coadă» becomes «cozi», and the vowels change too."),
      gap("pl:6", "Aici sunt două ___.", "Here[0] are[1] two[2] kiosks[3].", "chioșcuri", [
        is("chioșc", "kiosk, one only."),
        real("chioșcurile", later_("the kiosks"), "The sentence has «două», two."),
        not("chioșci", "The plural of «chioșc» is «chioșcuri»."),
        not("chioșce", "The plural of «chioșc» is «chioșcuri».")],
        "«chioșc» takes «-uri» in the plural: «chioșcuri».", {few: true}),
      gap("pl:7", "Vreau două ___ de autobuz.", "{I want}[0] two[1] {bus tickets}[2+3+4].", "tichete", [
        is("tichet", "ticket, one only."),
        real("tichetele", later_("the tickets"), "The sentence has «două», two."),
        not("ticheturi", "The plural of «tichet» is «tichete»."),
        not("tichetă", "The word for a ticket is «tichet».")],
        "«tichet» takes «-e» in the plural: «tichete».", {few: true}),
      gap("pl:8", "Aici sunt trei ___.", "Here[0] are[1] three[2] towns[3].", "orașe", [
        is("oraș", "town, one only."),
        real("orașele", later_("the towns"), "The sentence has «trei», three."),
        not("orași", "The plural of «oraș» is «orașe»."),
        not("oraște", "The plural of «oraș» is «orașe».")],
        "«oraș» takes «-e» in the plural: «orașe».", {few: true}),
      mc("pl:9", "Which ending do «hotel», «chioșc» and «metrou» take in the plural, according to the book?", "«-uri»", [
        ["«-e»", "The book gives «-e» for «autobuz», «oraș» and «semafor»."],
        ["«-i»", "The book gives «-i» for «mașină» and «stradă»."],
        ["«-ii»", "The book gives «-ii» for «stație» and «intersecție»."],
        ["«-ri»", "The book gave «-ri» in unit 3 for «birou», and here «metrou» takes «-uri»."],
        ["No change", "The book gives «hoteluri», «chioșcuri» and «metrouri»."]],
        "The book gives «hoteluri», «chioșcuri» and «metrouri» with «-uri».", {tl: false})
    ]},

    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("b:0", "{To the centre of town}[0+1], {please}[2+3]?", ["spre", "centru", "vă", "rog"], [
        ["până", "«până» is as far as, and the English says to the centre."],
        ["gară", "«gară» is station, and the English says the centre."]],
        {alt: [["vă", "rog", "spre", "centru"]], why: "«spre centru» is to the centre of town, with «vă rog» for please."}),
      tiles("b:1", "{You go}[0] {straight ahead}[1+2].", ["mergeți", "drept", "înainte"], [
        ["merg", "«merg» is I go, and the English says you."],
        ["stânga", "«stânga» is left, and the English says straight ahead."]],
        {why: "«mergeți drept înainte» is you go straight ahead."}),
      tiles("b:2", "{Turn left}[0+1+2].", ["mergeți", "la", "stânga"], [
        ["dreapta", "«dreapta» is right, and the English says left."],
        ["pe", "«pe» is on, and «la» goes before «stânga»."]],
        {alt: [["la", "stânga"]], why: "«la stânga» is turn left, and «mergeți» is you go."}),
      tiles("b:3", "{Go up to}[0+1+2] {the traffic lights}[3].", ["mergeți", "până", "la", "semafor"], [
        ["spre", "«spre» is towards, and the English says up to."],
        ["intersecție", "«intersecție» is crossroads, and the English says traffic lights."]],
        {alt: [["până", "la", "semafor"]], why: "«până la semafor» is as far as the traffic lights."}),
      tiles("b:4", "{I am going}[0] {by bus}[1+2].", ["merg", "cu", "autobuzul"], [
        ["mergem", "«mergem» is we go, and the English says I."],
        ["mașina", "«mașina» is the car, and the English says bus."]],
        {why: "«merg» is I go and «cu autobuzul» is by bus."}),
      tiles("b:5", "{We are going}[0] {on foot}[1+2].", ["mergem", "pe", "jos"], [
        ["merg", "«merg» is I go, and the English says we."],
        ["cu", "«cu» is by or with, and «pe» goes before «jos»."]],
        {why: "«mergem» is we go and «pe jos» is on foot."}),
      tiles("b:6", "{You need}[0+1+2] {a ticket}[3+4].", ["aveți", "nevoie", "de", "un", "tichet"], [
        ["am", "«am» is I have, and the English says you."],
        ["cu", "«cu» is with, and «de» follows «nevoie»."]],
        {alt: [["aveți", "nevoie", "de", "tichet"]], why: "«aveți nevoie de» is you need, and «un tichet» is a ticket."}),
      tiles("b:7", "{Where do I get}[0+1+2] a ticket[3+4] from?", ["de", "unde", "iau", "un", "tichet"], [
        ["luați", "«luați» is you take, and the English says I."],
        ["cum", "«cum» is how, and the English says where."]],
        {why: "«de unde» is from where, «iau» is I take and «un tichet» is a ticket."}),
      tiles("b:8", "{He has}[0+1] ten[2] tickets[3].", ["el", "are", "zece", "bilete"], [
        ["ea", "«ea» is she, and the English says he."],
        ["au", "«au» is they have, and the English says he."]],
        {alt: [["are", "zece", "bilete"]], why: "«el are» is he has, and «zece bilete» is ten tickets."}),
      tiles("b:9", "{I do not have}[0] time[1].", ["n-am", "timp"], [
        ["n-ai", "«n-ai» is you do not have, and the English says I."],
        ["n-avem", "«n-avem» is we do not have, and the English says I."]],
        {why: "«n-am» is the short form of «nu am», I do not have."}),
      tiles("b:10", "{They}[0] are[1] Englishmen[2].", ["ei", "sunt", "englezi"], [
        ["ele", "«ele» is they, women, and the English says Englishmen."],
        ["suntem", "«suntem» is we are, and the English says they."]],
        {alt: [["sunt", "englezi"]], why: "«ei» is they, for men, and «sunt» is they are."}),
      tiles("b:11", "{We take}[0] {the underground}[1].", ["luăm", "metroul"], [
        ["luați", "«luați» is you take, and the English says we."],
        ["iau", "«iau» is I take, and the English says we."]],
        {why: "«luăm» is we take and «metroul» is the underground."})
    ]}
  ],
  test: {vocab: 5, way: 3, go: 3, pron: 3, verbs: 3, neg: 1, plural: 2, build: 2},
  _grammar: [
    {id: "subject-pronouns", title: "Eu, tu, el, ea, noi, voi, ei, ele; tu, dumneata, voi, dumneavoastră"},
    {id: "present-verbs", title: "The present of a fi, a avea, a sta, a merge and a lua"},
    {id: "prepositions-no-article", title: "Spre, pe, până la, lângă, între: no article after a preposition"},
    {id: "short-nu", title: "Nu shortened before a avea: n-am, n-avem, n-ai"}
  ]
};

writeUnit(4, unit, {forms, fake, later});
