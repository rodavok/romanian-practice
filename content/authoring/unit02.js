"use strict";
// Unit 2: Punând întrebări (Asking). Book chapter 2 = book/text/part0007.txt (no page numbers in the Kindle edition).
// Every sentence here is composed for this app; only the words, the phrases and the grammar facts come from the book.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

// New forms taught in unit 2 (unit 1's are available automatically).
const forms = [
  "cât", "costă", "asta", "o", "un", "sută", "sute", "două", "doi", "unu", "una", "trei", "patru", "cinci", "șapte", "opt", "nouă",
  "zece", "lei", "de", "cu", "telefon", "hotel", "WC", "taxi", "ceai", "bilet", "câine", "pâine", "bere", "sticlă", "vin", "apă",
  "minerală", "cameră", "stație", "autobuz", "metrou", "benzină", "farmacie", "aspirine", "antinevralgice", "țigări", "doriți",
  "restaurant", "spital", "vreau", "aveți", "avem", "unde", "este", "aici", "acolo", "plata", "îmi", "pare", "rău", "nici", "poate",
  "atunci", "cafea", "sunt", "român", "om", "copil", "englez", "câini", "români", "englezi", "sticle", "beri", "taxiuri", "bilete"
];
// Deliberately invalid forms, used as wrong choices. None is a real Romanian word.
const fake = [
  "câinei", "câiniuri", "sticli", "sticlie", "bileți", "bileturi", "biletii", "beruri", "berii", "berie", "taxie", "taxiurii", "taxiuru"
];
// Real forms the unit does not teach (definite plurals, genitives): allowed only in wrong choices and their explanations.
const later = ["câinii", "câinele", "românii", "englezii", "sticlele", "sticlei", "berile", "biletele", "taxiul", "taxiurile"];

const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const is = (w, en, rest) => [w, `«${lc(w.replace(/[.?!,]/g, ""))}» means ${en}${en.endsWith(".") ? "" : "."}${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `«${w}» is not a Romanian word. ${why}`];
const real = (w, what, why) => [w, `«${w}» is a real form, ${what}. ${why}`];

// Wrong choices for an “a, an” gap: the other marker, then four numbers.
const aWrong = (ans, noun, ends) => [
  ans === "un"
    ? ["o", `«o» goes with feminine nouns, which mostly end in a vowel. «${noun}» ${ends || "ends in a consonant"}, so it takes «un».`]
    : ["un", `«un» goes with masculine and neuter nouns, which mostly end in a consonant. «${noun}» ends in a vowel, so it takes «o».`],
  ["una", "«una» is the number one, not “a”."],
  ["unu", "«unu» is the number one, not “a”."],
  ["doi", "«doi» is two, not “a”."],
  ["două", "«două» is two, not “a”."]
];

const unit = {
  id: "unit2", n: 2, title: "Asking", titleHi: "Punând întrebări",
  scope: "Asking for things and prices, counting to ten, a and an with un and o, plurals, and saying no with nu.",
  pages: "book chapter 2 (book/text/part0007.txt)",
  skills: {
    ask: "Asking and ordering", gender: "A and an: un or o", plural: "Plurals and two", count: "Numbers and prices",
    neg: "Saying no", sound: "Intonation"
  },
  vocab: [
    {hi: "cât costă asta", en: "how much is this?", c: "x"},
    {hi: "unde este", en: "where is?", c: "x"},
    {hi: "aveți", en: "you have, do you have?", c: "v"},
    {hi: "avem", en: "we have", c: "v"},
    {hi: "vreau", en: "I want", c: "v"},
    {hi: "doriți", en: "you would like", c: "v"},
    {hi: "sunt", en: "I am", c: "v"},
    {hi: "este", en: "is, there is", c: "v"},
    {hi: "îmi pare rău", en: "I am sorry", c: "x"},
    {hi: "plata", en: "the bill", c: "n", g: "f"},
    {hi: "nici", en: "neither, nor", c: "x"},
    {hi: "poate", en: "maybe", c: "x"},
    {hi: "atunci", en: "then", c: "x"},
    {hi: "asta", en: "this", c: "p"},
    {hi: "aici", en: "here", c: "x"},
    {hi: "acolo", en: "there", c: "x"},
    {hi: "și", en: "and", c: "x"},
    {hi: "un telefon", en: "a telephone, a telephone call", c: "n", g: "n"},
    {hi: "un hotel", en: "a hotel", c: "n", g: "n"},
    {hi: "un WC", en: "a toilet", c: "n", g: "n"},
    {hi: "un taxi", en: "a taxi", c: "n", g: "n"},
    {hi: "un ceai", en: "a cup of tea", c: "n", g: "n"},
    {hi: "un bilet", en: "a ticket", c: "n", g: "n"},
    {hi: "un câine", en: "a dog", c: "n", g: "m"},
    {hi: "o pâine", en: "a loaf of bread", c: "n", g: "f"},
    {hi: "o bere", en: "a glass of beer", c: "n", g: "f"},
    {hi: "o sticlă", en: "a bottle", c: "n", g: "f"},
    {hi: "o cameră", en: "a room", c: "n", g: "f"},
    {hi: "o cafea", en: "a coffee", c: "n", g: "f"},
    {hi: "o farmacie", en: "a chemist's", c: "n", g: "f"},
    {hi: "un restaurant", en: "a restaurant", c: "n", g: "n"},
    {hi: "un spital", en: "a hospital", c: "n", g: "n"},
    {hi: "un om", en: "a person", c: "n", g: "m"},
    {hi: "un copil", en: "a child", c: "n", g: "m"},
    {hi: "un român", en: "a Romanian man", c: "n", g: "m"},
    {hi: "un englez", en: "an Englishman", c: "n", g: "m"},
    {hi: "vin", en: "wine", c: "n", g: "n"},
    {hi: "apă minerală", en: "mineral water", c: "n", g: "f"},
    {hi: "o stație de autobuz", en: "a bus-stop", c: "x"},
    {hi: "o stație de metrou", en: "an underground station", c: "x"},
    {hi: "o stație de taxi", en: "a taxi rank", c: "x"},
    {hi: "o stație de benzină", en: "a petrol station", c: "x"},
    {hi: "aspirine", en: "aspirins", c: "x"},
    {hi: "antinevralgice", en: "paracetamol tablets", c: "x"},
    {hi: "țigări", en: "cigarettes", c: "x"},
    {hi: "lei", en: "lei (Romanian money)", c: "x"},
    {hi: "o sută de lei", en: "one hundred lei", c: "x"},
    {hi: "două sute de lei", en: "two hundred lei", c: "x"},
    {hi: "unu", en: "one", c: "x"},
    {hi: "doi", en: "two (with masculine nouns)", c: "x"},
    {hi: "două", en: "two (with feminine and neuter nouns)", c: "x"},
    {hi: "trei", en: "three", c: "x"},
    {hi: "patru", en: "four", c: "x"},
    {hi: "cinci", en: "five", c: "x"},
    {hi: "șapte", en: "seven", c: "x"},
    {hi: "opt", en: "eight", c: "x"},
    {hi: "nouă", en: "nine", c: "x"},
    {hi: "zece", en: "ten", c: "x"}
  ],
  lessons: [
    {id: "ask", title: "Asking and ordering", desc: "In a shop, a restaurant and the street", skill: "ask", items: [
      meaning("a:0", "Cât costă asta?", "How much is this?", [
        ["Where is this?", "«unde este» is where is."],
        ["What would you like?", "«ce doriți» is what would you like."],
        ["Do you have this?", "«aveți» is do you have."],
        ["What is this?", "«cât costă» asks about the price, not what something is."],
        ["How many do you want?", "«cât costă» asks about the price, not about a number wanted."]],
        "«cât costă» asks the price, and «asta» is this."),
      meaning("a:1", "Unde este un hotel?", "Where is a hotel?", [
        ["How much is a hotel?", "«cât costă» is how much. This starts with «unde»."],
        ["Do you have a hotel?", "«aveți» is do you have, and it is not here."],
        ["I want a hotel.", "«vreau» is I want, and it is not here."],
        ["Where is a taxi rank?", "«un hotel» is a hotel, not a taxi rank."],
        ["Here is a hotel.", "«aici» is here, and it is not here."]],
        "«unde este» is where is, and «un hotel» is a hotel."),
      meaning("a:2", "Aveți aspirine?", "Do you have aspirins?", [
        ["Do you want aspirins?", "«vreau» is I want, and «doriți» is you would like. This has «aveți»."],
        ["Do you have cigarettes?", "«țigări» is cigarettes. This has «aspirine»."],
        ["We have aspirins.", "«avem» is we have. This has «aveți», you have."],
        ["How much are the aspirins?", "«cât costă» is how much, and it is not here."],
        ["Where are the aspirins?", "«unde este» is where is, and it is not here."]],
        "«aveți» is do you have, and «aspirine» is aspirins."),
      meaning("a:3", "Vreau un taxi.", "I want a taxi.", [
        ["I want a ticket.", "«un bilet» is a ticket. This has «un taxi»."],
        ["We want a taxi.", "«vreau» is I want, and it is not about “we”."],
        ["Do you want a taxi?", "This has no question mark, and «vreau» is I want."],
        ["Where is a taxi?", "«unde este» is where is, and it is not here."],
        ["I do not want a taxi.", "«nu» is not, and it is not here."]],
        "«vreau» is I want, and «un taxi» is a taxi."),
      meaning("a:4", "Ce doriți?", "What would you like?", [
        ["What is this?", "«asta» is this, and it is not here."],
        ["How much is it?", "«cât costă» is how much, and it is not here."],
        ["Where is it?", "«unde este» is where is, and it is not here."],
        ["Who are you?", "«ce» is what, not who."],
        ["What do you have?", "«doriți» is you would like, not you have."]],
        "«ce» is what and «doriți» is you would like. A waiter asks this."),
      mc("a:5", "You want to ask where a chemist's is. What do you say?", "Unde este o farmacie?", [
        is("Unde este un farmacie?", "where is a chemist's, but «farmacie» ends in a vowel and takes «o», not «un»."),
        is("Aveți o farmacie?", "do you have a chemist's. It does not ask where."),
        is("Vreau o farmacie.", "I want a chemist's. It does not ask where."),
        is("Cât costă o farmacie?", "how much is a chemist's. It does not ask where."),
        is("Unde este o stație de taxi?", "where is a taxi rank.")],
        "«unde este» asks where something is, and «farmacie» is a feminine noun, so it takes «o».", {tl: true}),
      mc("a:6", "You are in a restaurant and want to ask for the bill. What do you say?", "Plata, vă rog.", [
        is("Ce doriți?", "what would you like. It is the waiter's question."),
        is("Îmi pare rău.", "I am sorry."),
        is("Avem plata.", "we have the bill. It is not a request."),
        is("Unde este plata?", "where is the bill. It asks where, not for it."),
        is("Atunci o bere.", "then a glass of beer. It orders a drink.")],
        "The book gives «plata, vă rog» for “The bill, please.”", {tl: true}),
      mc("a:7", "You want to attract the attention of a waiter, a man. What do you say?", "Domnule, vă rog.", [
        is("Doamnă, vă rog.", "Madam, please. You are speaking to a man."),
        is("Domnișoară, vă rog.", "Miss, please. You are speaking to a man."),
        is("Domnule, mulțumesc.", "Sir, thank you. It does not call him over."),
        is("Domnule, la revedere.", "Sir, goodbye. It does not call him over."),
        is("Domnule, noapte bună.", "Sir, good night. It does not call him over.")],
        "The book gives «domnule, vă rog» for calling a waiter's attention. For a waitress it gives «doamnă» or «domnișoară».", {tl: true}),
      gap("a:8", "___ doriți?", "What[0] {would you like}[1]?", "Ce", [
        is("Unde", "where."),
        is("Cât", "how much."),
        is("Aveți", "you have."),
        is("Vreau", "I want."),
        is("Asta", "this.")],
        "«ce doriți» is what would you like. It starts with the question word «ce»."),
      gap("a:9", "Unde ___ un hotel?", "Where[0] is[1] a[2] hotel[3]?", "este", [
        is("costă", "costs."),
        is("vreau", "I want."),
        is("avem", "we have."),
        is("asta", "this."),
        is("aici", "here.")],
        "«unde este» is where is."),
      gap("a:10", "Îmi pare rău, dar nu ___ ceai.", "{I am sorry}[0+1+2], but[3] {we do not have}[4+5] tea[6].", "avem", [
        is("vreau", "I want. A waiter is speaking for the restaurant, so he says «avem», we have."),
        is("aveți", "you have. The waiter is saying what the restaurant does not have."),
        is("doriți", "you would like."),
        is("este", "is."),
        is("costă", "costs.")],
        "«nu avem» is we do not have. A waiter says it for the whole restaurant."),
      mc("a:11", "You are a customer and want a beer. What do you say?", "Vreau o bere, vă rog.", [
        is("Vreau un bere, vă rog.", "I want a glass of beer, but «bere» ends in a vowel and takes «o»."),
        is("Avem o bere, vă rog.", "we have a glass of beer. It is what a waiter says."),
        is("Doriți o bere, vă rog.", "you would like a glass of beer. It is what a waiter says."),
        is("Cât costă o bere?", "how much is a glass of beer. It asks the price, not for one."),
        is("Plata, vă rog.", "the bill, please. It does not ask for a beer.")],
        "«vreau» is I want, and «bere» is a feminine noun, so it takes «o».", {tl: true}),
      mc("a:12", "How does the book say the simplest way to ask for something in a shop is?", "Point at it and say «vă rog»", [
        ["Say «poftim?» and wait", "«poftim?» asks someone to say something again."],
        ["Say «mulțumesc» and point", "«mulțumesc» is thank you, and it asks for nothing."],
        ["Say «scuzați» and wait", "«scuzați» is sorry, and it asks for nothing."],
        ["Say the number you want", "The book gives «vă rog» for asking, not a number."],
        ["Say «da» and nod", "«da» is yes, and nobody has asked you anything."]],
        "The book says to point at what you want and say «vă rog», please.", {tl: false})
    ]},

    {id: "gender", title: "A and an: un or o", desc: "The marker tells you the gender", skill: "gender", items: [
      gap("u:0", "Vreau ___ hotel.", "{I want}[0] a[1] hotel[2].", "un", aWrong("un", "hotel"),
        "«hotel» ends in a consonant and is neuter, so it takes «un»."),
      gap("u:1", "Vreau ___ cameră.", "{I want}[0] a[1] room[2].", "o", aWrong("o", "cameră"),
        "«cameră» ends in a vowel and is feminine, so it takes «o»."),
      gap("u:2", "Aveți ___ bilet?", "{Do you have}[0] a[1] ticket[2]?", "un", aWrong("un", "bilet"),
        "«bilet» ends in a consonant and is neuter, so it takes «un»."),
      gap("u:3", "Unde este ___ farmacie?", "Where[0] is[1] a[2] chemist's[3]?", "o", aWrong("o", "farmacie"),
        "«farmacie» ends in a vowel and is feminine, so it takes «o»."),
      gap("u:4", "Vreau ___ ceai.", "{I want}[0] a[1] {cup of tea}[2].", "un", aWrong("un", "ceai"),
        "«ceai» ends in a consonant, so it takes «un». The book lists it with «taxi» and «bilet»."),
      gap("u:5", "Aici este ___ câine.", "Here[0] is[1] a[2] dog[3].", "un", aWrong("un", "câine", "ends in e, but the book lists it among the masculine nouns"),
        "«câine» ends in e, but it is one of the masculine nouns, so it takes «un»."),
      gap("u:6", "Vreau ___ sticlă cu vin.", "{I want}[0] a[1] bottle[2] {of wine}[3+4].", "o", aWrong("o", "sticlă"),
        "«sticlă» ends in a vowel and is feminine, so it takes «o»."),
      gap("u:7", "Acolo este ___ stație de taxi.", "There[0] is[1] a[2] {taxi rank}[3+4+5].", "o", aWrong("o", "stație"),
        "«stație» ends in a vowel and is feminine, so it takes «o»."),
      gap("u:8", "Aveți ___ pâine?", "{Do you have}[0] a[1] {loaf of bread}[2]?", "o", aWrong("o", "pâine"),
        "«pâine» ends in a vowel and is feminine, so it takes «o»."),
      gap("u:9", "Acolo este ___ restaurant.", "There[0] is[1] a[2] restaurant[3].", "un", aWrong("un", "restaurant"),
        "«restaurant» ends in a consonant, so it takes «un»."),
      mc("u:10", "How does the book say you can tell whether a noun takes «un» or «o»?", "Mostly by its ending", [
        ["By the first letter of the noun", "The book looks at how the word ends."],
        ["By whether you are speaking to a man or a woman", "The marker follows the noun, not the speaker."],
        ["By whether the thing is big or small", "The book does not use size."],
        ["There is no way to tell", "The book says the ending will broadly tell you."],
        ["By the number of syllables", "The book looks at how the word ends."]],
        "The book says the ending of a noun broadly tells you the marker: «un» after most consonants, «o» after most vowels.", {tl: false}),
    ]},

    {id: "plural", title: "Plurals and two", desc: "More than one, and doi or două", skill: "plural", items: [
      gap("pl:0", "Vreau doi ___.", "{I want}[0] two[1] dogs[2].", "câini", [
        real("câine", "one dog", "The sentence says two dogs."),
        real("câinii", "meaning the dogs, which the book does not teach yet", "The sentence has «doi», two."),
        real("câinele", "meaning the dog, which the book does not teach yet", "The sentence has «doi», two."),
        not("câinei", "The plural of «câine» is «câini»."),
        not("câiniuri", "The plural of «câine» is «câini»; «-uri» is for many neuter nouns.")],
        "«câine» is a masculine noun, and most masculine nouns take «-i» in the plural: «doi câini»."),
      gap("pl:1", "Aveți două ___?", "{Do you have}[0] two[1] bottles[2]?", "sticle", [
        real("sticlă", "one bottle", "The sentence says two bottles."),
        real("sticlele", "meaning the bottles, which the book does not teach yet", "The sentence has «două», two."),
        real("sticlei", "a form the book does not teach yet", "The sentence needs the plain plural."),
        not("sticli", "The plural of «sticlă» is «sticle»."),
        not("sticlie", "The plural of «sticlă» is «sticle».")],
        "«sticlă» is feminine, and the book gives «două sticle»."),
      gap("pl:2", "Vreau două ___.", "{I want}[0] two[1] tickets[2].", "bilete", [
        real("bilet", "one ticket", "The sentence says two tickets."),
        real("biletele", "meaning the tickets, which the book does not teach yet", "The sentence has «două», two."),
        not("bileți", "The plural of «bilet» is «bilete»."),
        not("bileturi", "The plural of «bilet» is «bilete»."),
        not("biletii", "The plural of «bilet» is «bilete».")],
        "«bilet» is neuter, and the book gives «două bilete»."),
      gap("pl:3", "Vreau două ___.", "{I want}[0] two[1] {glasses of beer}[2].", "beri", [
        real("bere", "one glass of beer", "The sentence says two."),
        real("berile", "meaning the beers, which the book does not teach yet", "The sentence has «două», two."),
        not("beruri", "The plural of «bere» is «beri»."),
        not("berii", "The plural of «bere» is «beri»."),
        not("berie", "The plural of «bere» is «beri».")],
        "«bere» is feminine, and the book gives «două beri»."),
      gap("pl:4", "Vreau două ___.", "{I want}[0] two[1] taxis[2].", "taxiuri", [
        real("taxiul", "meaning the taxi, which the book does not teach yet", "The sentence has «două», two."),
        real("taxiurile", "meaning the taxis, which the book does not teach yet", "The sentence has «două», two."),
        not("taxie", "The plural of «taxi» in the book is «taxiuri»."),
        not("taxiurii", "The plural of «taxi» in the book is «taxiuri»."),
        not("taxiuru", "The plural of «taxi» in the book is «taxiuri».")],
        "«taxi» is neuter, and the book gives «două taxiuri» with the ending «-uri».", {few: false}),
      gap("pl:5", "Vreau ___ câini.", "{I want}[0] two[1] dogs[2].", "doi", [
        is("două", "two, with feminine and neuter nouns. «câini» is masculine."),
        is("unu", "one."),
        is("una", "one."),
        is("un", "a or an, in the singular."),
        is("trei", "three. The English says two.")],
        "«doi» is two with masculine nouns, and «câine» is masculine."),
      gap("pl:6", "Vreau ___ sticle.", "{I want}[0] two[1] bottles[2].", "două", [
        is("doi", "two, with masculine nouns. «sticle» is feminine."),
        is("unu", "one."),
        is("una", "one."),
        is("o", "a or an, in the singular."),
        is("trei", "three. The English says two.")],
        "«două» is two with feminine and neuter nouns, and «sticlă» is feminine."),
      gap("pl:7", "Vreau ___ bilete.", "{I want}[0] two[1] tickets[2].", "două", [
        is("doi", "two, with masculine nouns. «bilete» is neuter."),
        is("unu", "one."),
        is("una", "one."),
        is("un", "a or an, in the singular."),
        is("patru", "four. The English says two.")],
        "«două» is also the two for neuter nouns, and «bilet» is neuter."),
      mc("pl:8", "How does the book say most masculine nouns form the plural?", "They take the ending «-i»", [
        ["They take the ending «-uri»", "The book gives «-uri» as a neuter ending."],
        ["They take the ending «-le»", "The book does not give «-le» for masculine plurals."],
        ["They take the ending «-ul»", "«-ul» is not a plural ending."],
        ["They take the ending «-a»", "The book does not give «-a» for plurals."],
        ["They do not change", "The book gives «-i» for masculine plurals, as in «români»."]],
        "The book says masculine nouns take «-i» in the plural: «un român», «doi români».", {tl: false}),
      mc("pl:9", "Which plural endings does the book give for feminine nouns?", "«-e» or «-i»", [
        ["«-uri» only", "The book gives «-uri» for neuter nouns."],
        ["«-i» only", "The book also gives «-e», as in «sticle»."],
        ["«-ul» or «-le»", "These are not plural endings in the book."],
        ["«-e» only", "The book also gives «-i», as in «beri»."],
        ["No ending", "The book gives «-e» or «-i» for feminine plurals."]],
        "The book says feminine nouns take «-e» or «-i»: «două sticle», «două beri».", {tl: false}),
      mc("pl:10", "Which plural endings does the book give for neuter nouns?", "«-e» or «-uri»", [
        ["«-i» only", "The book gives «-i» for masculine nouns."],
        ["«-uri» only", "The book also gives «-e», as in «bilete»."],
        ["«-e» only", "The book also gives «-uri», as in «taxiuri»."],
        ["«-ul» or «-lor»", "These are not plural endings in the book."],
        ["No ending", "The book gives «-e» or «-uri» for neuter plurals."]],
        "The book says neuter nouns take «-e» or «-uri»: «două bilete», «două taxiuri».", {tl: false})
    ]},

    {id: "count", title: "Numbers and prices", desc: "One to ten, and what things cost", skill: "count", items: [
      gap("c:0", "O bere costă ___ lei.", "A[0] {glass of beer}[1] costs[2] seven[3] lei[4].", "șapte", [
        is("șase", "six."), is("opt", "eight."), is("cinci", "five."), is("nouă", "nine."), is("zece", "ten.")],
        "«șapte» is seven."),
      gap("c:1", "Un bilet costă ___ lei.", "A[0] ticket[1] costs[2] four[3] lei[4].", "patru", [
        is("trei", "three."), is("cinci", "five."), is("șase", "six."), is("opt", "eight."), is("nouă", "nine.")],
        "«patru» is four."),
      gap("c:2", "O pâine costă ___ lei.", "A[0] {loaf of bread}[1] costs[2] six[3] lei[4].", "șase", [
        is("șapte", "seven."), is("cinci", "five."), is("patru", "four."), is("trei", "three."), is("zece", "ten.")],
        "«șase» is six."),
      gap("c:3", "Un taxi costă ___ lei.", "A[0] taxi[1] costs[2] nine[3] lei[4].", "nouă", [
        is("opt", "eight."), is("zece", "ten."), is("șapte", "seven."), is("șase", "six."), is("cinci", "five.")],
        "«nouă» is nine."),
      meaning("c:4", "O sută de lei.", "One hundred lei.", [
        ["Two hundred lei.", "«două sute de lei» is two hundred lei."],
        ["One lei.", "«o sută» is one hundred."],
        ["Ten lei.", "«zece» is ten, and it is not here."],
        ["A thousand lei.", "«o sută» is one hundred, not a thousand."],
        ["Nine lei.", "«nouă» is nine, and it is not here."]],
        "«o sută» is one hundred, and «lei» is the money."),
      meaning("c:5", "Două sute de lei.", "Two hundred lei.", [
        ["One hundred lei.", "«o sută de lei» is one hundred lei."],
        ["Two lei.", "«două sute» is two hundred, not two."],
        ["Twelve lei.", "«două sute» is two hundred."],
        ["Two thousand lei.", "«sute» is hundreds, not thousands."],
        ["Twenty lei.", "«două sute» is two hundred."]],
        "«două sute» is two hundred, and «lei» is the money."),
      meaning("c:6", "Un ceai costă cinci lei.", "A cup of tea costs five lei.", [
        ["A cup of tea costs seven lei.", "«cinci» is five, not seven."],
        ["A cup of tea costs four lei.", "«cinci» is five, not four."],
        ["A ticket costs five lei.", "«un ceai» is a cup of tea, not a ticket."],
        ["A beer costs five lei.", "«un ceai» is a cup of tea, not a beer."],
        ["Five cups of tea cost one lei.", "«un ceai» is one cup of tea, and «cinci» is the price."]],
        "«un ceai» is a cup of tea, «costă» is costs and «cinci lei» is five lei."),
      meaning("c:7", "Cât costă un bilet?", "How much is a ticket?", [
        ["Where is a ticket?", "«unde este» is where is."],
        ["Do you have a ticket?", "«aveți» is do you have."],
        ["I want a ticket.", "«vreau» is I want."],
        ["What would you like?", "«ce doriți» is what would you like."],
        ["How many tickets do you want?", "«cât costă» asks the price, not how many."]],
        "«cât costă» asks the price, and «un bilet» is a ticket."),
    ]},

    {id: "neg", title: "Saying no with nu", desc: "Negative sentences", skill: "neg", items: [
      meaning("n:0", "Nu vreau ceai.", "I do not want tea.", [
        ["I want tea.", "«nu» makes the sentence negative."],
        ["We do not want tea.", "«vreau» is I want, not we want."],
        ["Do you want tea?", "This is a statement with «nu», not a question."],
        ["I do not have tea.", "«vreau» is I want, not I have."],
        ["You do not want tea.", "«vreau» is I want, not you want."]],
        "«nu» goes before the verb «vreau», so the sentence says what I do not want."),
      gap("n:1", "___ vreau cafea.", "{I do not want}[0+1] coffee[2].", "Nu", [
        is("Da", "yes."), is("Nici", "neither or nor."), is("Dar", "but."), is("Poate", "maybe."), is("Atunci", "then.")],
        "«nu» is placed before the verb to make it negative: «nu vreau»."),
      gap("n:2", "Nu ___ asta.", "{I do not want}[0+1] this[2].", "vreau", [
        is("aveți", "you have, and the English says I."),
        is("avem", "we have, and the English says I."),
        is("doriți", "you would like, and the English says I."),
        is("este", "is."), is("costă", "costs.")],
        "«vreau» is I want, and «nu» goes before it."),
      meaning("n:3", "Nu aveți bere?", "Don't you have beer?", [
        ["Do you have beer?", "«nu» makes the question negative."],
        ["Do you want beer?", "«aveți» is you have, not you want."],
        ["We do not have beer.", "This is a question, and «aveți» is you."],
        ["Don't you want beer?", "«aveți» is you have, not you want."],
        ["I do not have beer.", "«aveți» is you have, not I have."]],
        "«nu aveți?» is “don't you have?”. The book puts «nu» before the verb here too."),
      meaning("n:4", "Nu avem nici cafea, nici ceai.", "We have neither coffee nor tea.", [
        ["We have both coffee and tea.", "«nu» and «nici» make the sentence negative."],
        ["We want neither coffee nor tea.", "«avem» is we have, not we want."],
        ["You have neither coffee nor tea.", "«avem» is we have, not you have."],
        ["We have coffee but not tea.", "«nici … nici» says neither of them."],
        ["We do not have coffee, but we have tea.", "«nici … nici» says neither of them."]],
        "«nu avem» is we do not have, and «nici … nici» is neither … nor."),
      gap("n:5", "Nu avem nici cafea, ___ ceai.", "{We do not have}[0+1] neither[2] coffee[3], nor[4] tea[5].", "nici", [
        is("nu", "not."), is("dar", "but."), is("și", "and."), is("poate", "maybe."), is("atunci", "then.")],
        "«nici … nici» is neither … nor, so the second part takes «nici» too."),
      meaning("n:6", "Nu sunt român.", "I am not Romanian.", [
        ["I am Romanian.", "«nu» makes the sentence negative."],
        ["I am not English.", "«român» is Romanian, not English."],
        ["You are not Romanian.", "«sunt» is I am, not you are."],
        ["We are not Romanian.", "«sunt» is I am, not we are."],
        ["I do not want a Romanian.", "«sunt» is I am, not I want."]],
        "«sunt român» is I am Romanian, and «nu» goes before «sunt»."),
      mc("n:7", "Where does the book say «nu» goes to make a sentence negative?", "Before the verb", [
        ["After the verb", "The book puts «nu» before the verb."],
        ["At the end of the sentence", "The book puts «nu» before the verb."],
        ["Before the noun", "The book puts «nu» before the verb."],
        ["After the noun", "The book puts «nu» before the verb."],
        ["At the start of every sentence", "The book puts «nu» before the verb, wherever the verb is."]],
        "The book says the negative particle «nu» is placed before a verb: «sunt», «nu sunt».", {tl: false}),
      mc("n:8", "Which sentence is the negative of «Vreau o cafea»?", "Nu vreau o cafea.", [
        is("Vreau nu o cafea.", "I want not a coffee, with «nu» in the wrong place."),
        is("Vreau o cafea nu.", "I want a coffee not, with «nu» in the wrong place."),
        is("Nu o vreau cafea.", "not it I want coffee, with the words in the wrong order."),
        is("Vreau nici o cafea.", "I want neither a coffee. It is not the book's negative."),
        is("Nu vreau nu o cafea.", "not I want not a coffee, with «nu» twice.")],
        "«nu» goes before the verb, so «vreau o cafea» becomes «nu vreau o cafea».", {tl: true}),
      mc("n:9", "A waiter offers you tea and you do not want it. What do you say?", "Nu, mulțumesc, nu vreau ceai.", [
        is("Da, mulțumesc, vreau ceai.", "yes, thank you, I want tea. You do not want it."),
        is("Nu, mulțumesc, nu avem ceai.", "no, thank you, we do not have tea. A customer does not say «avem»."),
        is("Poate doriți ceai.", "maybe you would like tea. It is what the waiter says."),
        is("Vreau un ceai, vă rog.", "I want a cup of tea, please. You do not want it."),
        is("Atunci un ceai.", "then a cup of tea. You do not want it.")],
        "«nu, mulțumesc» refuses politely, and «nu vreau ceai» says what you do not want.", {tl: true}),
      mc("n:10", "A waiter has neither coffee nor tea. What does he say?", "Îmi pare rău, nu avem nici cafea, nici ceai.", [
        is("Îmi pare rău, nu vreau nici cafea, nici ceai.", "I am sorry, I want neither coffee nor tea. A waiter does not say this."),
        is("Îmi pare rău, avem cafea și ceai.", "I am sorry, we have coffee and tea. It is not negative."),
        is("Îmi pare rău, nu aveți nici cafea, nici ceai.", "I am sorry, you have neither coffee nor tea. The waiter speaks for the restaurant."),
        is("Îmi pare rău, nu doriți nici cafea, nici ceai.", "I am sorry, you would like neither coffee nor tea. It is not what the restaurant lacks."),
        is("Atunci nu avem nici cafea, nici ceai.", "then we have neither coffee nor tea. It does not say sorry.")],
        "«îmi pare rău» is I am sorry, and «nu avem nici … nici» is we have neither … nor.", {tl: true})
    ]},

    {id: "sound", title: "Intonation", desc: "Where the voice goes up and down", skill: "sound", items: [
      mc("so:0", "In «Unde este?», where does the voice go to a high pitch?", "On «unde»", [
        ["On «este»", "The book puts the high pitch on «unde»."],
        ["On the last syllable", "The book puts the high pitch on «unde»."],
        ["It stays level throughout", "The book puts the high pitch on «unde»."],
        ["It falls on «unde»", "The book raises the voice on «unde»."],
        ["On both words equally", "The book puts the high pitch on «unde»."]],
        "The book says a simple question with a question word has its high pitch on the question word, here «unde».", {tl: false}),
      mc("so:1", "In «Aveți cafea?», which word gets the high pitch?", "«cafea»", [
        ["«aveți»", "The book puts the high pitch on «cafea»."],
        ["Both words equally", "The book puts the high pitch on «cafea»."],
        ["Neither, it stays level", "The book puts the high pitch on «cafea»."],
        ["The first syllable of «aveți»", "The book puts the high pitch on «cafea»."],
        ["The voice falls on «cafea»", "The book raises the voice on «cafea»."]],
        "In a question that expects yes or no, the book gives the high pitch to the key word, here «cafea».", {tl: false}),
      mc("so:2", "In «Nu aveți bere?», which word gets the high pitch?", "«bere»", [
        ["«nu»", "The book puts the high pitch on «bere»."],
        ["«aveți»", "The book puts the high pitch on «bere»."],
        ["«nu» and «aveți» both", "The book puts the high pitch on «bere»."],
        ["Neither, it stays level", "The book puts the high pitch on «bere»."],
        ["The voice falls on «bere»", "The book raises the voice on «bere»."]],
        "The book says the high pitch goes to «bere» in «Nu aveți bere?».", {tl: false}),
      mc("so:3", "In the statement «Nu vreau bere.», what does the voice do at «bere»?", "It falls slightly", [
        ["It rises to a high pitch", "A rise is for questions. A normal statement falls."],
        ["It rises slightly", "A rise is for questions. A normal statement falls."],
        ["It stays level", "The book says there is a slight fall at «bere»."],
        ["It falls sharply", "The book says the fall is slight."],
        ["It rises, then falls", "The book says there is a slight fall at «bere»."]],
        "The book says a normal statement has a slight fall in pitch on its last word.", {tl: false}),
      mc("so:5", "Which of these questions has its high pitch on a question word?", "Unde este?", [
        is("Aveți cafea?", "do you have coffee. It has no question word."),
        is("Nu aveți bere?", "don't you have beer. It has no question word."),
        is("Aveți aspirine?", "do you have aspirins. It has no question word."),
        is("Doriți un ceai?", "would you like a cup of tea. It has no question word."),
        is("Vorbiți englezește?", "do you speak English. It has no question word.")],
        "«unde» is a question word, so the high pitch goes there. The others expect yes or no.", {tl: true}),
      mc("so:6", "In «Nu vreau asta.», where does the voice fall?", "On «asta»", [
        ["On «nu»", "The book stresses «nu», and the voice falls on «asta»."],
        ["On «vreau»", "The book says the voice falls on «asta»."],
        ["It rises on «asta»", "A rise is for questions. This is a statement."],
        ["It stays level", "The book says the voice falls on «asta»."],
        ["It falls on every word", "The book says the voice falls on «asta»."]],
        "The book says to stress «nu» and then fall in pitch at «asta».", {tl: false})
    ]},

    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("b:0", "Where[0] is[1] a[2] hotel[3]?", ["unde", "este", "un", "hotel"], [
        ["o", "«o» goes with feminine nouns, and «hotel» takes «un»."],
        ["aici", "«aici» is here, and the English asks where."]],
        {why: "«unde este» is where is, and «un hotel» is a hotel. Your voice goes up on «unde»."}),
      tiles("b:1", "{How much}[0] is[1] this[2]?", ["cât", "costă", "asta"], [
        ["unde", "«unde» is where, and the English asks how much."],
        ["aici", "«aici» is here, and the English asks how much."]],
        {why: "«cât costă» asks the price, and «asta» is this."}),
      tiles("b:2", "{I want}[0] a[1] taxi[2].", ["vreau", "un", "taxi"], [
        ["o", "«o» goes with feminine nouns, and «taxi» takes «un»."],
        ["avem", "«avem» is we have, and the English says I want."]],
        {why: "«vreau» is I want, and «un taxi» is a taxi."}),
      tiles("b:3", "{Do you have}[0] {mineral water}[1+2]?", ["aveți", "apă", "minerală"], [
        ["doriți", "«doriți» is you would like, and the English says have."],
        ["avem", "«avem» is we have, and the English says you."]],
        {why: "«aveți» is do you have, and «apă minerală» is mineral water."}),
      tiles("b:4", "{I do not want}[0+1] tea[2].", ["nu", "vreau", "ceai"], [
        ["aveți", "«aveți» is you have, and the English says I want."],
        ["nici", "«nici» is neither or nor, and the English has only «nu»."]],
        {why: "«nu» goes before the verb «vreau», and «ceai» is tea."}),
      tiles("b:5", "{We do not have}[0+1] coffee[2].", ["nu", "avem", "cafea"], [
        ["vreau", "«vreau» is I want, and the English says we have."],
        ["aveți", "«aveți» is you have, and the English says we."]],
        {why: "«nu» goes before «avem», we have, and «cafea» is coffee."}),
      tiles("b:6", "{I am not}[0+1] Romanian[2].", ["nu", "sunt", "român"], [
        ["englez", "«englez» is English, and the English says Romanian."],
        ["este", "«este» is is, and the English says I am."]],
        {why: "«nu» goes before «sunt», I am, and «român» is Romanian."}),
      tiles("b:7", "Two[0] dogs[1].", ["doi", "câini"], [
        ["două", "«două» goes with feminine and neuter nouns, and «câini» is masculine."],
        ["câine", "«câine» is one dog, and the English says two."]],
        {why: "«doi» is two with masculine nouns, and «câini» is the plural of «câine»."}),
      tiles("b:8", "Two[0] bottles[1].", ["două", "sticle"], [
        ["doi", "«doi» goes with masculine nouns, and «sticle» is feminine."],
        ["sticlă", "«sticlă» is one bottle, and the English says two."]],
        {why: "«două» is two with feminine nouns, and «sticle» is the plural of «sticlă»."}),
      tiles("b:9", "A[0] ticket[1] costs[2] five[3] lei[4].", ["un", "bilet", "costă", "cinci", "lei"], [
        ["o", "«o» goes with feminine nouns, and «bilet» takes «un»."],
        ["patru", "«patru» is four, and the English says five."]],
        {why: "«un bilet» is a ticket, «costă» is costs and «cinci lei» is five lei."}),
      tiles("b:10", "{I am sorry}[0+1+2].", ["îmi", "pare", "rău"], [
        ["mulțumesc", "«mulțumesc» is thank you, and the English says I am sorry."],
        ["scuzați", "«scuzați» is excuse me, but the book gives «îmi pare rău» for “I am sorry”."]],
        {why: "«îmi pare rău» is the phrase for “I am sorry”."}),
      tiles("b:11", "{The bill}[0], please[1+2].", ["plata", "vă", "rog"], [
        ["asta", "«asta» is this, and the English says the bill."],
        ["mulțumesc", "«mulțumesc» is thank you, and the English says please."]],
        {alt: [["vă", "rog", "plata"]], why: "«plata» is the bill and «vă rog» is please. The «vă rog» can come first or last."})
    ]}
  ],
  test: {vocab: 5, ask: 3, gender: 3, plural: 2, count: 2, neg: 3, sound: 1, build: 3},
  _grammar: [
    {id: "negation", title: "Negation with nu before the verb"},
    {id: "intonation", title: "Three patterns of intonation"},
    {id: "a-an", title: "A and an: un and o, by gender"},
    {id: "plural", title: "Plurals: -i, -e, -uri; doi and două"}
  ]
};

writeUnit(2, unit, {forms, fake, later});
