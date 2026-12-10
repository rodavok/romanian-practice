"use strict";
// Unit 5: Cât e ceasul? (What is the time?). Book chapter 5 = book/text/part0010.txt (no page numbers in the Kindle edition).
// Every sentence here is composed for this app; only the words, the phrases and the grammar facts come from the book.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

// New forms taught in unit 5 (the forms of units 1 to 4 are available automatically).
const forms = [
  "a", "oră", "ora", "ceas", "ceasul", "lucra", "întreba", "vedea", "dori", "ști", "avea", "Maria", "fel", "deci", "măslină", "bolnavă", "bolnavi", "bolnave", "sfert", "jumătate", "fix", "fără", "treizeci", "patruzeci", "cincizeci", "șaizeci", "șaptezeci", "optzeci",
  "nouăzeci", "mie", "mii", "lucrez", "lucrezi", "lucrează", "lucrăm", "lucrați", "întreb", "întrebi", "întreabă", "întrebăm",
  "întrebați", "văd", "vezi", "vede", "vedem", "vedeți", "doresc", "dorești", "dorește", "dorim", "știi", "știe", "știm", "știți",
  "bolnav", "ani", "alb", "albă", "albi", "albe", "mic", "mică", "mici", "mare", "mari", "dulce", "dulci", "sec", "seacă", "seci",
  "obositor", "obositoare", "obositori", "negru", "neagră", "negri", "negre", "roșu", "roșie", "roșii", "verde", "verzi",
  "frumos", "frumoasă", "frumoși", "frumoase", "deschis", "deschisă", "deschiși", "deschise", "închis", "închisă", "închiși",
  "închise", "măsline", "alimentară", "alimentare", "program", "programe", "vinuri", "litru", "kilogram", "ulei", "orez",
  "împreună", "acum", "acasă", "când", "să", "mergem", "mine", "tine", "te", "magazin"
];
// Deliberately invalid forms, used as wrong choices. None is a real Romanian word.
const fake = [
  "știiți", "lucres", "lucră", "lucrăză", "lucrem", "întrebez", "vedu", "vedi", "dorem", "dorii", "știiu", "albu", "micu", "mariă", "maruri",
  "obositoră", "obositure", "negră", "roșă", "verdă", "frumoasa", "secă", "dulcă", "deschisu", "închisu", "kilogramuri"
];
// Real forms the unit does not teach: allowed only in wrong choices and their explanations.
const later = [
  "kilograme", "obositorul", "albul", "albii", "doisprezece", "alimentara", "ulei", "uleiuri", "vinul", "vinurile", "magazinul", "marea",
  "frumosul", "dulcele", "nouă"
];

const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const is = (w, en, rest) => [w, `«${lc(w.replace(/[.?!,]/g, ""))}» means ${en}${en.endsWith(".") ? "" : "."}${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `«${w}» is not a Romanian word. ${why}`];
const real = (w, what, why) => [w, `«${w}» is a real form, ${what}. ${why}`];
const later_ = what => `meaning ${what}, which the book does not teach yet`;
// Wrong choices that are other forms of the same adjective: the explanation names which noun the form goes with.
const form = (w, goes) => [w, `«${w}» goes with ${goes}.`];

const unit = {
  id: "unit5", n: 5, title: "What is the time?", titleHi: "Cât e ceasul?",
  scope: "Telling the time, numbers up to a million, four types of verb, adjectives that agree with the noun, and shopping for food.",
  pages: "book chapter 5 (book/text/part0010.txt)",
  skills: {
    time: "Telling the time", num: "Numbers to 1,000 and beyond", verbs: "Four types of verb", adj: "Adjectives", shop: "At the food shop"
  },
  vocab: [
    {hi: "cât e ceasul", en: "what time is it?", c: "x"},
    {hi: "este ora patru", en: "it is four o'clock", c: "x"},
    {hi: "e cinci și zece", en: "it is ten past five", c: "x"},
    {hi: "e cinci și un sfert", en: "it is a quarter past five", c: "x"},
    {hi: "e cinci și jumătate", en: "it is half past five", c: "x"},
    {hi: "e șase fără un sfert", en: "it is a quarter to six", c: "x"},
    {hi: "e șase fără zece", en: "it is ten to six", c: "x"},
    {hi: "e două fix", en: "it is two o'clock precisely", c: "x"},
    {hi: "la două", en: "at two", c: "x"},
    {hi: "până la două", en: "by two, until two", c: "x"},
    {hi: "pe la unu", en: "about one", c: "x"},
    {hi: "la ce oră", en: "at what time?", c: "x"},
    {hi: "ora", en: "the hour, o'clock", c: "n", g: "f"},
    {hi: "un ceas", en: "an hour, a clock, a watch", c: "n", g: "n"},
    {hi: "un sfert", en: "a quarter", c: "n", g: "n"},
    {hi: "jumătate", en: "half", c: "n", g: "f"},
    {hi: "fără", en: "without, to (before the hour)", c: "x"},
    {hi: "acum", en: "now", c: "x"},
    {hi: "acasă", en: "at home, home", c: "x"},
    {hi: "când", en: "when", c: "x"},
    {hi: "împreună", en: "together", c: "x"},
    {hi: "să mergem", en: "let's go", c: "x"},
    {hi: "cu mine", en: "with me", c: "x"},
    {hi: "cu tine", en: "with you", c: "x"},
    {hi: "te rog", en: "please (to a friend)", c: "x"},
    {hi: "treizeci", en: "thirty", c: "x"},
    {hi: "patruzeci", en: "forty", c: "x"},
    {hi: "cincizeci", en: "fifty", c: "x"},
    {hi: "șaizeci", en: "sixty", c: "x"},
    {hi: "șaptezeci", en: "seventy", c: "x"},
    {hi: "optzeci", en: "eighty", c: "x"},
    {hi: "nouăzeci", en: "ninety", c: "x"},
    {hi: "o mie", en: "a thousand", c: "x"},
    {hi: "două mii", en: "two thousand", c: "x"},
    {hi: "a lucra", en: "to work", c: "v"},
    {hi: "a întreba", en: "to ask", c: "v"},
    {hi: "a vedea", en: "to see", c: "v"},
    {hi: "a dori", en: "to want, to wish", c: "v"},
    {hi: "a ști", en: "to know", c: "v"},
    {hi: "lucrez", en: "I work", c: "v"},
    {hi: "lucrezi", en: "you work", c: "v"},
    {hi: "lucrează", en: "he, she works, they work", c: "v"},
    {hi: "lucrăm", en: "we work", c: "v"},
    {hi: "lucrați", en: "you work", c: "v"},
    {hi: "întreb", en: "I ask", c: "v"},
    {hi: "întreabă", en: "he, she asks, they ask", c: "v"},
    {hi: "văd", en: "I see, they see", c: "v"},
    {hi: "vezi", en: "you see", c: "v"},
    {hi: "vede", en: "he, she sees", c: "v"},
    {hi: "doresc", en: "I want, they want", c: "v"},
    {hi: "dorim", en: "we want", c: "v"},
    {hi: "știi", en: "you know", c: "v"},
    {hi: "știe", en: "he, she knows", c: "v"},
    {hi: "știm", en: "we know", c: "v"},
    {hi: "știți", en: "you know", c: "v"},
    {hi: "de cinci ani", en: "for five years", c: "x"},
    {hi: "alb, albă, albi, albe", en: "white", c: "a"},
    {hi: "negru, neagră, negri, negre", en: "black", c: "a"},
    {hi: "roșu, roșie, roșii", en: "red", c: "a"},
    {hi: "verde, verzi", en: "green", c: "a"},
    {hi: "mic, mică, mici", en: "small", c: "a"},
    {hi: "mare, mari", en: "large, big", c: "a"},
    {hi: "dulce, dulci", en: "sweet", c: "a"},
    {hi: "sec, seacă, seci", en: "dry", c: "a"},
    {hi: "frumos, frumoasă, frumoși, frumoase", en: "beautiful", c: "a"},
    {hi: "deschis, deschisă, deschiși, deschise", en: "open", c: "a"},
    {hi: "închis, închisă, închiși, închise", en: "closed", c: "a"},
    {hi: "obositor, obositoare, obositori", en: "tiring", c: "a"},
    {hi: "bolnav, bolnavă, bolnavi, bolnave", en: "ill", c: "a"},
    {hi: "o alimentară", en: "a food shop", c: "n", g: "f"},
    {hi: "un magazin", en: "a shop", c: "n", g: "n"},
    {hi: "un program", en: "a programme", c: "n", g: "n"},
    {hi: "un litru", en: "a litre", c: "n", g: "m"},
    {hi: "ulei", en: "oil", c: "n", g: "n"},
    {hi: "orez", en: "rice", c: "n", g: "n"},
    {hi: "o măslină", en: "an olive", c: "n", g: "f"},
    {hi: "un kilogram", en: "a kilo", c: "n", g: "n"}
  ],
  lessons: [
    {id: "time", title: "Telling the time", desc: "Cât e ceasul? Hours, quarters, halves", skill: "time", items: [
      meaning("t:0", "Cât e ceasul?", "What time is it?", [
        ["How old are you?", "«cât» is how much, and it is not about age."],
        ["How long will it take?", "«cât timp» is how long, and it is not here."],
        ["How much is it?", "«cât costă» is how much does it cost."],
        ["What time does it open?", "«la ce oră» is at what time, and it is not here."],
        ["Where is the clock?", "«unde este» is where is, and it is not here."]],
        "«cât e ceasul» is what is the time. The book gives it as «cât e ceasul, vă rog?»."),
      meaning("t:1", "Este ora patru.", "It is four o'clock.", [
        ["It is five o'clock.", "«patru» is four, and five is «cinci»."],
        ["It is two o'clock.", "«patru» is four, and two is «două»."],
        ["It is a quarter past four.", "«și un sfert» is and a quarter, and it is not here."],
        ["It is half past four.", "«și jumătate» is and a half, and it is not here."],
        ["At four o'clock.", "«la patru» is at four, and this has «este»."]],
        "«este ora patru» is it is four o'clock. «ora» is the hour, and the number follows it."),
      meaning("t:2", "E cinci și un sfert.", "It is a quarter past five.", [
        ["It is a quarter to five.", "«fără un sfert» is a quarter to, and this has «și»."],
        ["It is a quarter past four.", "«cinci» is five, and four is «patru»."],
        ["It is a quarter to six.", "«șase fără un sfert» is a quarter to six."],
        ["It is half past five.", "«și jumătate» is and a half, and this has «un sfert»."],
        ["It is ten past five.", "«și zece» is ten past, and this has «un sfert»."]],
        "«și un sfert» is and a quarter, so «e cinci și un sfert» is a quarter past five."),
      meaning("t:3", "E cinci și jumătate.", "It is half past five.", [
        ["It is half past four.", "«cinci» is five, and four is «patru»."],
        ["It is half past six.", "«cinci» is five, and six is «șase»."],
        ["It is a quarter past five.", "«un sfert» is a quarter, and this has «jumătate»."],
        ["It is five o'clock.", "«și jumătate» adds half an hour."],
        ["It is half an hour.", "«e cinci» is it is five, and this is a time."]],
        "«și jumătate» is and a half, so «e cinci și jumătate» is half past five."),
      meaning("t:4", "E șase fără un sfert.", "It is a quarter to six.", [
        ["It is a quarter past six.", "«fără» takes away, and «și» adds."],
        ["It is a quarter to seven.", "«șase» is six, and seven is «șapte»."],
        ["It is a quarter past five.", "«cinci și un sfert» is a quarter past five."],
        ["It is half past five.", "«cinci și jumătate» is half past five."],
        ["It is six o'clock.", "«fără un sfert» takes a quarter off."]],
        "«fără un sfert» is without a quarter, so «e șase fără un sfert» is a quarter to six."),
      meaning("t:5", "E șase fără zece.", "It is ten to six.", [
        ["It is ten past six.", "«fără» takes away, and «și» adds."],
        ["It is ten to seven.", "«șase» is six, and seven is «șapte»."],
        ["It is ten past five.", "«cinci și zece» is ten past five."],
        ["It is six o'clock.", "«fără zece» takes ten minutes off."],
        ["It is ten o'clock.", "«zece» is ten, but here it follows «fără»."]],
        "«fără zece» is without ten, so «e șase fără zece» is ten to six."),
      mc("t:6", "How do you say “It is ten past five”?", "E cinci și zece.", [
        is("E cinci fără zece.", "it is ten to five."),
        is("E zece și cinci.", "it is five past ten."),
        is("E șase și zece.", "it is ten past six."),
        is("E cinci și un sfert.", "it is a quarter past five."),
        is("E șase fără zece.", "it is ten to six.")],
        "«și zece» is and ten. «e cinci și zece» is ten past five.", {tl: true}),
      gap("t:7", "E șapte ___ un sfert.", "{It is}[0] {a quarter past}[2+3+4] seven[1].", "și", [
        is("fără", "without."), is("la", "at."), is("pe", "on."), is("până", "until."), is("cu", "with.")],
        "«și» adds time. «e șapte și un sfert» is a quarter past seven."),
      gap("t:8", "E opt ___ zece.", "{It is}[0] {ten to}[2+3] eight[1].", "fără", [
        is("și", "and."), is("la", "at."), is("pe", "on."), is("până", "until."), is("cu", "with.")],
        "«fără» takes time off. «e opt fără zece» is ten to eight."),
      meaning("t:9", "E două fix.", "It is two o'clock precisely.", [
        ["It is about two o'clock.", "«pe la» is about, and «fix» is precisely."],
        ["It is at two o'clock.", "«la două» is at two, and this has «e»."],
        ["It is twelve o'clock.", "«două» is two, and twelve is «douăsprezece»."],
        ["It is a quarter past two.", "«și un sfert» is and a quarter, and it is not here."],
        ["It is two minutes.", "«e două fix» is a time, and «fix» is precisely."]],
        "«fix» is precisely. The book gives «e două fix», it is precisely two."),
      meaning("t:11", "La două.", "At two o'clock.", [
        ["About two o'clock.", "«pe la» is about, and «la» is at."],
        ["Until two o'clock.", "«până la» is until, and this has only «la»."],
        ["It is two o'clock.", "«e două» is it is two."],
        ["Precisely two o'clock.", "«fix» is precisely, and it is not here."],
        ["At twelve o'clock.", "«două» is two, and twelve is «douăsprezece»."]],
        "«la două» is at two."),
      meaning("t:12", "La ce oră mergi la alimentară?", "At what time do you go to the food shop?", [
        ["How do you go to the food shop?", "«cu ce» is by what, and it is not here."],
        ["Where is the food shop?", "«unde este» is where is, and it is not here."],
        ["When is the food shop open?", "«deschisă» is open, and it is not here."],
        ["How long will it take you to get to the food shop?", "«în cât timp» is how long it will take, and it is not here."],
        ["Do you go to the food shop?", "«la ce oră» is at what time, and it is not here."]],
        "«la ce oră» is at what time, and «mergi» is you go."),
      mc("t:13", "What does the book say about «ora» when you tell the time?", "It is usually left out", [
        ["It must always be said", "The book says «ora» is usually omitted, as in «e patru»."],
        ["It replaces «este»", "«este» is reduced to «e», and «ora» is left out."],
        ["It is only used with half hours", "The book gives «este ora patru» for four o'clock."],
        ["It goes after the number", "The book places «ora» in front of the number."],
        ["It is used only for quarters", "The book gives «este ora patru» for four o'clock."]],
        "The book says «ora» goes in front of the number but is usually omitted, and «este» is often reduced to «e»: «este ora patru», «e patru».", {tl: false}),
      mc("t:14", "Which words does the book use for one, two and twelve o'clock?", "unu, două and douăsprezece", [
        ["unu, doi and doisprezece", "The book uses «două» for two, and it uses «douăsprezece» for twelve."],
        ["una, două and douăsprezece", "The book uses «unu» for one."],
        ["unu, două and doisprezece", "The book uses «douăsprezece» for twelve."],
        ["una, doi and doisprezece", "The book uses «unu», «două» and «douăsprezece»."],
        ["unu, două and douăzeci", "«douăzeci» is twenty, not twelve."]],
        "The book says «unu», «două» and «douăsprezece» are used for one, two and twelve: «e unu», «e două fix».", {tl: false})
    ]},

    {id: "num", title: "Numbers to 1,000 and beyond", desc: "Twenty-one to a thousand, and de before nouns", skill: "num", items: [
      gap("nm:0", "Costă douăzeci și ___ de lei.", "{It costs}[0] {twenty-five}[1+2+3] lei[4+5].", "cinci", [
        is("patru", "four."), is("șase", "six."), is("opt", "eight."), is("zece", "ten."), is("cincisprezece", "fifteen.")],
        "«douăzeci și cinci» is twenty-five."),
      meaning("nm:1", "treizeci și cinci", "thirty-five", [
        ["fifty-three", "«cincizeci» is fifty, and «treizeci» is thirty."],
        ["thirty-three", "«cinci» is five, and three is «trei»."],
        ["twenty-five", "«douăzeci» is twenty, and «treizeci» is thirty."],
        ["forty-five", "«patruzeci» is forty, and «treizeci» is thirty."],
        ["thirty", "«și cinci» adds five."]],
        "«treizeci» is thirty and «cinci» is five, so «treizeci și cinci» is thirty-five."),
      meaning("nm:2", "patruzeci și șapte", "forty-seven", [
        ["seventy-four", "«șaptezeci» is seventy, and «patruzeci» is forty."],
        ["forty-four", "«șapte» is seven, and four is «patru»."],
        ["fifty-seven", "«cincizeci» is fifty, and «patruzeci» is forty."],
        ["forty", "«și șapte» adds seven."],
        ["fourteen", "«paisprezece» is fourteen."]],
        "«patruzeci» is forty and «șapte» is seven."),
      mc("nm:5", "Which number is sixty?", "șaizeci", [
        is("șaisprezece", "sixteen."), is("șaptezeci", "seventy."), is("cincizeci", "fifty."), is("optzeci", "eighty."), is("șase sute", "six hundred.")],
        "«șaizeci» is sixty, and «șaisprezece» is sixteen.", {tl: true}),
      mc("nm:6", "Which number is forty?", "patruzeci", [
        is("paisprezece", "fourteen."), is("treizeci", "thirty."), is("cincizeci", "fifty."), is("patru sute", "four hundred."), is("douăzeci", "twenty.")],
        "«patruzeci» is forty, and «paisprezece» is fourteen.", {tl: true}),
      meaning("nm:7", "două sute cincizeci", "two hundred and fifty", [
        ["two hundred and fifteen", "«cincisprezece» is fifteen, and «cincizeci» is fifty."],
        ["two hundred", "«cincizeci» adds fifty."],
        ["twenty-five", "«două sute» is two hundred."],
        ["five hundred and two", "«două sute» is two hundred."],
        ["two thousand and fifty", "«două mii» is two thousand."]],
        "«două sute» is two hundred and «cincizeci» is fifty."),
      meaning("nm:8", "trei sute șaizeci și cinci", "three hundred and sixty-five", [
        ["three hundred and fifty-six", "«șaizeci și cinci» is sixty-five."],
        ["three hundred and sixty", "«și cinci» adds five."],
        ["three hundred and sixteen", "«șaisprezece» is sixteen."],
        ["three hundred and fifty-five", "«cincizeci» is fifty, and «șaizeci» is sixty."],
        ["three thousand and sixty-five", "«trei mii» is three thousand."]],
        "«trei sute» is three hundred and «șaizeci și cinci» is sixty-five."),
      meaning("nm:9", "o mie nouă sute nouăzeci și doi", "one thousand nine hundred and ninety-two", [
        ["one thousand nine hundred and twenty-nine", "«nouăzeci și doi» is ninety-two."],
        ["one thousand nine hundred and ninety", "«și doi» adds two."],
        ["nine hundred and ninety-two", "«o mie» is one thousand."],
        ["two thousand nine hundred and ninety-two", "«o mie» is one thousand, and «două mii» is two thousand."],
        ["one thousand and ninety-two", "«nouă sute» is nine hundred."]],
        "The book says years are read as numbers: «o mie nouă sute nouăzeci și doi» is 1992."),
      mc("nm:10", "Which number is 2003?", "două mii trei", [
        is("două sute trei", "203."), is("o mie trei", "1003."), is("două mii treizeci", "2030."), is("trei mii două", "3002."), is("două mii treisprezece", "2013.")],
        "The book gives «două mii trei» for 2003.", {tl: true}),
      gap("nm:11", "Costă o sută ___ lei.", "{It costs}[0] {a hundred lei}[1+2+3+4].", "de", [
        is("din", "from."), is("la", "at."), is("cu", "with."), is("pe", "on."), is("în", "in.")],
        "From twenty upwards the book joins the number to the noun with «de»: «o sută de lei»."),
      mc("nm:12", "When does the book say «de» goes between a number and a noun?", "From twenty upwards", [
        ["From ten upwards", "The book says from twenty upwards, and «unsprezece lei» has no «de»."],
        ["Only with money", "The book also gives «o sută de» before other nouns."],
        ["With every number", "The book says from twenty upwards."],
        ["Only above one thousand", "The book gives «treizeci de lei»."],
        ["Only with the numbers one to nineteen", "The book says from twenty upwards."]],
        "The book says «de» links the number to the noun from twenty upwards: «treizeci de lei», «trei mii de lei».", {tl: false})
    ]},

    {id: "verbs", title: "Four types of verb", desc: "Lucrez, întreb, văd, doresc, știu", skill: "verbs", items: [
      mc("v:0", "Which of these verbs is of the first and most common type?", "a lucra", [
        is("a vedea", "to see, a verb of the second type."), is("a merge", "to go, a verb of the third type."), is("a dori", "to want, a verb of the fourth type."),
        is("a ști", "to know, a verb of the fourth type."), is("a avea", "to have, which the book lists separately.")],
        "The book says «a lucra» and «a întreba» are of the first type, the most common.", {tl: true}),
      mc("v:1", "Which of these verbs is of the second type, to which few verbs belong?", "a vedea", [
        is("a lucra", "to work, a verb of the first type."), is("a întreba", "to ask, a verb of the first type."), is("a merge", "to go, a verb of the third type."),
        is("a dori", "to want, a verb of the fourth type."), is("a ști", "to know, a verb of the fourth type.")],
        "The book gives «a vedea» as its example of the second type.", {tl: true}),
      gap("v:2", "Eu ___ acasă.", "{I work}[0+1] at home[2].", "lucrez", [
        is("lucrezi", "you work."), is("lucrează", "he, she works."), is("lucrăm", "we work."), is("lucrați", "you work, more than one."), not("lucres", "The form for I is «lucrez».")],
        "«eu lucrez» is I work."),
      gap("v:3", "Tu ___ acasă?", "{Do you work}[0+1] {at home}[2]?", "lucrezi", [
        is("lucrez", "I work."), is("lucrează", "he, she works."), is("lucrăm", "we work."), is("lucrați", "you work, more than one."), not("lucrem", "The form for you is «lucrezi».")],
        "«tu lucrezi» is you work."),
      gap("v:4", "Ana ___ la un hotel.", "Ana[0] {works}[1] {in a hotel}[2+3+4].", "lucrează", [
        is("lucrez", "I work."), is("lucrezi", "you work."), is("lucrăm", "we work."), is("lucrați", "you work, more than one."), not("lucrăză", "The form for he or she is «lucrează».")],
        "«ea lucrează» is she works, so «Ana lucrează» is Ana works."),
      gap("v:6", "Eu ___ unde este o alimentară.", "{I ask}[0+1] {where is}[2+3] a[4] {food shop}[5].", "întreb", [
        is("întrebi", "you ask."), is("întreabă", "he, she asks, or they ask."), is("întrebăm", "we ask."), is("întrebați", "you ask, more than one."), not("întrebez", "The book gives «întreb» for I ask, with no «-ez».")],
        "«eu întreb» is I ask. The first type has the same form for he and they: «întreabă»."),
      gap("v:7", "Maria ___ cât costă.", "Maria[0] asks[1] {how much}[2] {it costs}[3].", "întreabă", [
        is("întreb", "I ask."), is("întrebi", "you ask."), is("întrebăm", "we ask."), is("întrebați", "you ask, more than one."), not("întrebez", "The book gives «întreabă» for he, she asks.")],
        "«ea întreabă» is she asks, so «Maria întreabă» is Maria asks."),
      gap("v:8", "Eu ___ o stație de metrou.", "{I see}[0+1] a[2] {underground stop}[3+4+5].", "văd", [
        is("vezi", "you see."), is("vede", "he, she sees."), is("vedem", "we see."), is("vedeți", "you see, more than one."), not("vedu", "The form for I is «văd».")],
        "«eu văd» is I see. The form for they is also «văd»."),
      gap("v:10", "Noi ___ un litru de ulei.", "{We want}[0+1] a[2] {litre of oil}[3+4+5].", "dorim", [
        is("doresc", "I want, or they want."), is("dorești", "you want."), is("dorește", "he, she wants."), is("doriți", "you want, more than one."), not("dorem", "The form for we is «dorim».")],
        "«noi dorim» is we want."),
      gap("v:11", "Ei ___ vin roșu.", "{They want}[0+1] {red wine}[2+3].", "doresc", [
        is("dorim", "we want."), is("dorești", "you want."), is("dorește", "he, she wants."), is("doriți", "you want, more than one."), not("dorii", "The form for they is «doresc».")],
        "«ei doresc» is they want. The book gives the same form for I and they: «doresc»."),
      gap("v:12", "Eu nu ___ cât e ceasul.", "{I do not}[0+1] know[2] {what time it is}[3+4+5].", "știu", [
        is("știi", "you know."), is("știe", "he, she knows."), is("știm", "we know."), is("știți", "you know, more than one."), not("știiu", "The form for I is «știu».")],
        "«eu știu» is I know. «știu» is also the form for they."),
      gap("v:13", "Dumneavoastră ___ când este deschisă o alimentară?", "{Do you know}[0+1] when[2] {a food shop}[5+6] is[3] open[4]?", "știți", [
        is("știu", "I know, or they know."), is("știi", "you know, one person."), is("știe", "he, she knows."), is("știm", "we know."), not("știiți", "The form for you, more than one, is «știți».")],
        "«dumneavoastră știți» is you know. «știți» is the form for you, one person or more, in the polite style."),
      mc("v:14", "In which type of verb are the forms for “he” and “they” the same, as in «întreabă»?", "The first type, like «a lucra» and «a întreba»", [
        ["The second type, like «a vedea»", "In «a vedea» the forms for I and they are the same: «văd»."],
        ["The third type, like «a merge»", "In «a merge» the forms for I and they are the same: «merg»."],
        ["The fourth type, like «a dori»", "In «a dori» the forms for I and they are the same: «doresc»."],
        ["All four types", "The book says only the first type has the same form for he and they."],
        ["None of the types", "The book says the first type has the same form for he and they."]],
        "The book says in the first type he and they share a form («întreabă»), and in the other types I and they do («văd», «merg», «doresc»).", {tl: false}),
      meaning("v:15", "El merge mâine.", "He is going tomorrow.", [
        ["He goes every day.", "«mâine» is tomorrow, and it is not every day."],
        ["He went yesterday.", "«mâine» is tomorrow."],
        ["We are going tomorrow.", "«merge» is he goes, and «mergem» is we go."],
        ["He is going home.", "«acasă» is at home, and it is not here."],
        ["He is going by bus.", "«cu autobuzul» is by bus, and it is not here."]],
        "The book says the present can also express the near future: «el merge mâine» is he is going tomorrow."),
      meaning("v:16", "Stăm aici de cinci ani.", "We have been living here for five years.", [
        ["We will live here for five years.", "«de cinci ani» is for five years up to now."],
        ["We are here until five.", "«până la cinci» is until five, and «de cinci ani» is for five years."],
        ["I have been living here for five years.", "«stăm» is we stay, and «stau» is I stay."],
        ["We have five years.", "«am» is I have, and «stăm» is we stay."],
        ["We are here for five days.", "«ani» is years, and days are «zile»."]],
        "The book says the present can mean something that began in the past and goes on, with «de» before the length of time: «stăm aici de cinci ani»."),
      gap("v:17", "Lucrez aici ___ trei ani.", "{I have been working}[0] here[1] {for}[2] {three years}[3+4].", "de", [
        is("din", "from."), is("la", "at."), is("cu", "with."), is("pe", "on."), is("între", "between.")],
        "The book puts «de» before the length of time that has passed: «lucrez aici de trei ani».")
    ]},

    {id: "adj", title: "Adjectives", desc: "They follow the noun and change their form", skill: "adj", items: [
      gap("a:0", "Un câine ___.", "A[0] {white}[2] dog[1].", "alb", [
        form("albă", "feminine singular nouns, such as «o pâine albă»."), form("albi", "masculine plural nouns."), form("albe", "feminine and neuter plural nouns."), not("albu", "The masculine form is «alb».")],
        "«alb» is the masculine form, as in «un câine alb».", {few: true}),
      gap("a:1", "O pâine ___.", "A[0] {white}[2] loaf[1].", "albă", [
        form("alb", "masculine and neuter singular nouns."), form("albi", "masculine plural nouns."), form("albe", "feminine and neuter plural nouns."), not("albu", "The feminine form is «albă».")],
        "«albă» is the feminine form, as in «o pâine albă».", {few: true}),
      gap("a:2", "Doi câini ___.", "Two[0] white[2] dogs[1].", "albi", [
        form("alb", "masculine and neuter singular nouns."), form("albă", "feminine singular nouns."), form("albe", "feminine and neuter plural nouns."), not("albu", "The masculine plural is «albi».")],
        "«albi» is the masculine plural, as in «câini albi».", {few: true}),
      gap("a:4", "Un câine ___.", "A[0] {black}[2] dog[1].", "negru", [
        form("neagră", "feminine singular nouns."), form("negri", "masculine plural nouns."), form("negre", "feminine and neuter plural nouns."), not("negră", "The feminine form is «neagră», and the masculine is «negru».")],
        "«negru» is the masculine form, as in «un câine negru».", {few: true}),
      gap("a:5", "Vreau măsline ___.", "{I want}[0] {black}[2] olives[1].", "negre", [
        form("negru", "masculine and neuter singular nouns."), form("neagră", "feminine singular nouns."), form("negri", "masculine plural nouns."), not("negră", "The feminine form is «neagră», and the plural is «negre».")],
        "«măsline» is feminine plural, so the book uses «negre»: «măsline negre».", {few: true}),
      gap("a:6", "O mașină ___.", "A[0] {large}[2] car[1].", "mare", [
        form("mari", "plural nouns."), not("mariă", "The word for large is «mare»."), not("maruri", "The word for large is «mare».")],
        "«mare» has only two forms, «mare» and «mari». «o mașină mare» is a large car.", {few: true}),
      gap("a:8", "Un program ___.", "A[0] {tiring}[2] programme[1].", "obositor", [
        form("obositoare", "feminine nouns, and plural neuter nouns."), form("obositori", "masculine plural nouns."), not("obositoră", "The feminine form is «obositoare»."), not("obositure", "The masculine form is «obositor».")],
        "«obositor» is the masculine and neuter form, as in «un program obositor».", {few: true}),
      gap("a:9", "Două programe ___.", "Two[0] {tiring}[2] programmes[1].", "obositoare", [
        form("obositor", "singular masculine and neuter nouns."), form("obositori", "masculine plural nouns."), not("obositoră", "The plural is «obositoare»."), not("obositure", "The plural is «obositoare».")],
        "The book gives «programe obositoare», and notes that «-tor» adjectives have a single form for feminine singular and feminine plural.", {few: true}),
      gap("a:10", "O alimentară ___.", "A[0] {small}[2] food shop[1].", "mică", [
        form("mic", "masculine and neuter singular nouns."), form("mici", "masculine plural nouns, and feminine plural ones in the book's example «alimentare mici»."), not("micu", "The feminine form is «mică»."), not("mică", "x")].slice(0, 3),
        "«mică» is the feminine form, as in «o alimentară mică».", {few: true}),
      gap("a:12", "Un vin ___.", "A[0] {dry}[2] wine[1].", "sec", [
        form("seacă", "feminine singular nouns."), form("seci", "plural nouns."), not("secă", "The feminine form is «seacă»."), not("secu", "The masculine form is «sec».")].slice(0, 3),
        "«sec» is the masculine and neuter form, as in «un vin sec». The book gives «vinuri seci» for the plural.", {few: true}),
      gap("a:14", "Aici este o alimentară ___.", "{Here is}[0+1] a[2] {food shop}[3] {open}[4].", "deschisă", [
        form("deschis", "masculine and neuter singular nouns."), form("deschiși", "masculine plural nouns."), form("deschise", "feminine and neuter plural nouns."), is("închisă", "closed, a different meaning.")],
        "«deschisă» is the feminine form of «deschis», open. The book also gives «închisă» for closed.", {few: true}),
      mc("a:15", "Where does the adjective usually go in a Romanian phrase?", "After the noun", [
        ["Before the noun", "The book says that in English the adjective comes first, and in Romanian it usually follows the noun."],
        ["At the end of the sentence", "The book places it after the noun it describes."],
        ["Between «un» and the noun", "The book gives «un câine alb», with the adjective after the noun."],
        ["Anywhere, it does not matter", "The book says it usually follows the noun, with some exceptions."]],
        "The book says the Romanian adjective usually follows its noun: «un câine alb», «o pâine albă».", {tl: false, few: true}),
      mc("a:16", "How many forms do adjectives ending in «-e», like «mare» and «dulce», have, according to the book?", "Two", [
        ["One", "The book gives two: «mare» and «mari»."],
        ["Three", "The book gives three forms for adjectives like «obositor»."],
        ["Four", "The book gives four forms for adjectives like «alb»."],
        ["Five", "The book gives at most four forms."],
        ["It depends on the noun", "The book gives two: «mare» and «mari»."]],
        "The book says all adjectives ending in «-e», like «mare» or «dulce», have only two forms.", {tl: false})
    ]},

    {id: "shop", title: "At the food shop", desc: "Quantities, wine, olives and going together", skill: "shop", items: [
      meaning("s:0", "Știi când este deschisă o alimentară?", "Do you know when a food shop is open?", [
        ["Do you know where a food shop is?", "«unde este» is where is, and this has «când»."],
        ["Do you know how much it costs?", "«cât costă» is how much, and it is not here."],
        ["Is the food shop closed now?", "«închisă» is closed, and this has «deschisă»."],
        ["Do you need a food shop?", "«aveți nevoie» is you need, and it is not here."],
        ["Do you know what time it is?", "«cât e ceasul» is what time is it."]],
        "«știi» is you know, «când» is when and «deschisă» is open."),
      meaning("s:1", "Vreau un litru de ulei.", "I want a litre of oil.", [
        ["I want a litre of wine.", "«ulei» is oil, and wine is «vin»."],
        ["I want half a kilo of oil.", "«un litru» is a litre."],
        ["I want two litres of oil.", "«un litru» is one litre."],
        ["We want a litre of oil.", "«vreau» is I want, and «dorim» is we want."],
        ["I have a litre of oil.", "«am» is I have, and «vreau» is I want."]],
        "«vreau» is I want, «un litru» is a litre and «ulei» is oil."),
      meaning("s:2", "Jumătate de kilogram de orez.", "Half a kilo of rice.", [
        ["A quarter of a kilo of rice.", "«un sfert» is a quarter, and «jumătate» is half."],
        ["Half a kilo of oil.", "«orez» is rice, and oil is «ulei»."],
        ["A kilo of rice.", "«jumătate» is half."],
        ["Half a litre of rice.", "«kilogram» is a kilo, and a litre is «litru»."],
        ["Half a kilo of olives.", "«orez» is rice, and olives are «măsline»."]],
        "«jumătate de kilogram» is half a kilo, and «orez» is rice."),
      meaning("s:3", "Un sfert de kilogram de măsline.", "A quarter of a kilo of olives.", [
        ["Half a kilo of olives.", "«jumătate» is half, and «un sfert» is a quarter."],
        ["A quarter of a kilo of rice.", "«măsline» is olives, and rice is «orez»."],
        ["A kilo of olives.", "«un sfert» is a quarter."],
        ["A quarter of a litre of olives.", "«kilogram» is a kilo, and a litre is «litru»."],
        ["A quarter of a kilo of oil.", "«măsline» is olives, and oil is «ulei»."]],
        "«un sfert de kilogram» is a quarter of a kilo, and «măsline» is olives."),
      meaning("s:4", "Ce fel de vin doriți?", "What kind of wine would you like?", [
        ["How much wine would you like?", "«cât» is how much, and this has «ce fel de»."],
        ["Where is the wine?", "«unde este» is where is, and it is not here."],
        ["Do you have wine?", "«aveți» is you have, and this has «doriți»."],
        ["What time is the wine?", "«cât e ceasul» is what time is it."],
        ["How many wines would you like?", "«câte» is how many, and this has «ce fel de»."]],
        "«ce fel de» is what kind of, and «doriți» is you would like."),
      meaning("s:5", "Vin roșu sec.", "Dry red wine.", [
        ["Sweet red wine.", "«sec» is dry, and sweet is «dulce»."],
        ["Dry white wine.", "«roșu» is red, and white is «alb»."],
        ["Sweet white wine.", "«roșu sec» is dry red."],
        ["A bottle of red wine.", "«o sticlă» is a bottle, and it is not here."],
        ["Red wine with oil.", "«ulei» is oil, and it is not here."]],
        "«vin» is wine, «roșu» is red and «sec» is dry. The adjectives follow the noun."),
      meaning("s:7", "Măsline negre în ulei.", "Black olives in oil.", [
        ["Green olives in oil.", "«negre» is black, and green is «verzi»."],
        ["Black olives with rice.", "«în ulei» is in oil, and rice is «orez»."],
        ["Black olives without oil.", "«fără» is without, and this has «în»."],
        ["A black olive in oil.", "«măsline» is the plural, olives."],
        ["Red olives in oil.", "«negre» is black, and red is «roșii»."]],
        "«măsline negre» is black olives, and «în ulei» is in oil."),
      meaning("s:8", "Să mergem!", "Let's go!", [
        ["We are going.", "«mergem» is we go, and «să mergem» is let's go."],
        ["Are we going?", "«să mergem» is not a question."],
        ["Go!", "«mergeți» is you go, and «să mergem» is let's go."],
        ["I am going.", "«merg» is I go, and «mergem» is we go."],
        ["They are going.", "«merg» is they go, and «mergem» is we go."]],
        "«să mergem» is let's go, with «mergem», we go."),
      meaning("s:9", "Dacă ai timp acum, mergem împreună.", "If you have time now, we will go together.", [
        ["If you have time tomorrow, we will go together.", "«acum» is now, and tomorrow is «mâine»."],
        ["If I have time now, we will go together.", "«ai» is you have, and «am» is I have."],
        ["If you have time now, I will go alone.", "«mergem» is we go, and «împreună» is together."],
        ["If you have time now, we will go home.", "«acasă» is home, and it is not here."],
        ["If you have time, we will go to the food shop.", "«alimentară» is food shop, and it is not here."]],
        "«dacă ai timp» is if you have time, «acum» is now and «mergem împreună» is we go together."),
      gap("s:10", "Mergem ___.", "{We are going}[0] together[1].", "împreună", [
        is("acasă", "home."), is("acum", "now."), is("atunci", "then."), is("deci", "so."), is("aici", "here.")],
        "«împreună» is together. «mergem împreună» is we are going together."),
      gap("s:11", "Lucrez ___ între nouă și douăsprezece.", "{I work}[0] {at home}[1] between[2] nine[3] and[4] twelve[5].", "acasă", [
        is("acum", "now."), is("atunci", "then."), is("împreună", "together."), is("aici", "here."), is("acolo", "there.")],
        "«acasă» is at home. «lucrez acasă» is I work at home."),
      meaning("s:12", "Mergi cu mine?", "Are you going with me?", [
        ["Am I going with you?", "«mergi» is you go, and «merg» is I go."],
        ["Are you going without me?", "«fără» is without, and this has «cu»."],
        ["Are you going with us?", "«cu mine» is with me, and «cu noi» is with us."],
        ["Is he going with me?", "«mergi» is you go, and «merge» is he goes."],
        ["Are you going home?", "«acasă» is home, and it is not here."]],
        "«cu mine» is with me, and «mergi» is you go."),
      mc("s:13", "George and Ion are friends and use «tu». Which word for “please” does the book use between them?", "te rog", [
        is("vă rog", "please, to someone you address politely."), is("mulțumesc", "thank you."), is("poftim", "here you are."), is("scuzați", "excuse me."), is("la revedere", "goodbye.")],
        "The book has George say «cât e ceasul, te rog?» to his friend, where earlier units had «vă rog».", {tl: true})
    ]},

    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("b:0", "{What time is it}[0+1+2]?", ["cât", "e", "ceasul"], [
        ["ora", "«ora» is the hour, and the question is «cât e ceasul»."],
        ["cum", "«cum» is how, and the English says what time."]],
        {why: "«cât e ceasul» is what is the time."}),
      tiles("b:1", "{It is}[0] four[1].", ["e", "patru"], [
        ["la", "«la» is at, and «e» is it is."],
        ["fix", "«fix» is precisely, and the English does not say that."]],
        {why: "«e patru» is it is four, with «ora» left out."}),
      tiles("b:2", "{It is}[0] five[1] {and a quarter}[2+3+4].", ["e", "cinci", "și", "un", "sfert"], [
        ["fără", "«fără» takes time away, and the English says past."],
        ["jumătate", "«jumătate» is half, and the English says a quarter."]],
        {why: "«și un sfert» is and a quarter, so «e cinci și un sfert» is a quarter past five."}),
      tiles("b:3", "{It is}[0] five[1] {and a half}[2+3].", ["e", "cinci", "și", "jumătate"], [
        ["fără", "«fără» takes time away, and the English says past."],
        ["sfert", "«sfert» is a quarter, and the English says half."]],
        {why: "«și jumătate» is and a half, so «e cinci și jumătate» is half past five."}),
      tiles("b:4", "{It is}[0] six[1] {less a quarter}[2+3+4].", ["e", "șase", "fără", "un", "sfert"], [
        ["și", "«și» adds time, and the English says less."],
        ["jumătate", "«jumătate» is half, and the English says a quarter."]],
        {why: "«fără un sfert» takes a quarter off, so «e șase fără un sfert» is a quarter to six."}),
      tiles("b:5", "{It is}[0] six[1] {less ten}[2+3].", ["e", "șase", "fără", "zece"], [
        ["și", "«și» adds time, and the English says less."],
        ["la", "«la» is at, and the English says less."]],
        {why: "«fără zece» takes ten off, so «e șase fără zece» is ten to six."}),
      tiles("b:7", "{I work}[0] {at home}[1].", ["lucrez", "acasă"], [
        ["lucrezi", "«lucrezi» is you work, and the English says I."],
        ["acum", "«acum» is now, and the English says at home."]],
        {why: "«lucrez» is I work and «acasă» is at home."}),
      tiles("b:9", "{We want}[0] a[1] {litre of oil}[2+3+4].", ["dorim", "un", "litru", "de", "ulei"], [
        ["doresc", "«doresc» is I want, and the English says we."],
        ["o", "«o» goes with feminine nouns, and «litru» is masculine."]],
        {why: "«dorim» is we want, and «un litru de ulei» is a litre of oil."}),
      tiles("b:10", "{Black olives}[0+1] in[2] oil[3].", ["măsline", "negre", "în", "ulei"], [
        ["negri", "«negri» goes with masculine plural nouns, and «măsline» is feminine."],
        ["fără", "«fără» is without, and the English says in."]],
        {why: "«măsline negre» is black olives, with the adjective after the noun, and «în ulei» is in oil."}),
      tiles("b:11", "{I do not know}[0+1] {what time it is}[2+3+4].", ["nu", "știu", "cât", "e", "ceasul"], [
        ["știi", "«știi» is you know, and the English says I."],
        ["ora", "«ora» is the hour, and the question is «cât e ceasul»."]],
        {why: "«nu știu» is I do not know, and «cât e ceasul» is what time it is."})
    ]}
  ],
  test: {vocab: 5, time: 3, num: 3, verbs: 3, adj: 3, shop: 2, build: 3},
  _grammar: [
    {id: "telling-time", title: "Telling the time: este ora, e, și, fără, un sfert, jumătate"},
    {id: "numbers-to-1000", title: "Numbers from 21 to a million, de after twenty"},
    {id: "four-verb-types", title: "Four types of verb and their present forms"},
    {id: "present-uses", title: "The present for the near future and for what began in the past (de)"},
    {id: "adjective-agreement", title: "Adjectives follow the noun and agree in gender and number"}
  ]
};

writeUnit(5, unit, {forms, fake, later});
