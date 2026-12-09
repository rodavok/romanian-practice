"use strict";
// Unit 3: Să ne prezentăm (Talking about yourself). Book chapter 3 = book/text/part0008.txt (no page numbers in the Kindle edition).
// Every sentence here is composed for this app; only the words, the phrases and the grammar facts come from the book.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

// New forms taught in unit 3 (the forms of units 1 and 2 are available automatically).
const forms = [
  "mă", "numesc", "cum", "numiți", "eu", "se", "spune", "pe", "sunteți", "româncă", "englezoaică", "din", "România", "Anglia",
  "căsătorit", "căsătorită", "copii", "am", "fată", "fete", "băiat", "băieți", "câți", "câte", "câtă", "apoi", "ziarist", "ziaristă",
  "ziariști", "profesor", "profesoară", "student", "studentă", "medic", "stați", "stăm", "timp", "știu", "zi", "zile", "sau", "depinde",
  "până", "mâine", "azi", "săptămână", "în", "rus", "ruși", "metru", "leu", "pește", "casă", "case", "camere",
  "englezoaice", "gară", "gări", "grădină", "pâini", "carte", "cărți", "prăjitură", "prăjituri", "cofetărie", "cofetării",
  "cafele", "birou", "birouri", "fotoliu", "american", "americancă", "doctor", "doctoriță", "inginer", "ingineră",
  "unsprezece", "doisprezece", "douăsprezece", "treisprezece", "paisprezece", "cincisprezece", "șaisprezece", "șaptesprezece",
  "optsprezece", "nouăsprezece", "douăzeci", "unșpe", "doișpe", "treișpe", "paișpe", "cinșpe", "șaișpe",
  "opșpe", "nouășpe", "George", "Ana", "Victor", "Costescu", "englezi"
];
// Deliberately invalid forms, used as wrong choices. None is a real Romanian word.
const fake = [
  "copiluri", "copili", "copiie", "rușuri", "caze", "cași", "casuri", "camări", "cameri", "gare", "garuri", "pâinuri", "pâineri",
  "cărțuri", "cărte", "prăjiture", "cofetăre", "cofetăriuri", "cofetăriui", "cafeli", "rușe", "gărăi", "cartă", "prăjiturăi", "prăjituruă", "ziaristoase", "camerăi", "cafeuri", "cafeaie", "birori", "biroi", "birouuri", "fotolie", "fotoli", "căsătoriță",
  "căsătorătă", "ziaristoaică", "românoaică", "englezoi", "profesorică", "studentoaică", "doctoroaică", "americanoaică", "grădine"
];
// Real forms the unit does not teach (definite forms, other plurals): allowed only in wrong choices and their explanations.
const later = [
  "copiii", "rușii", "casele", "camerele", "pâinile", "cărțile", "prăjiturile", "cofetăriile", "cafelele", "birourile", "căsătoriți",
  "căsătorite", "ziarista", "profesori", "profesoare", "profesoara", "englezul", "studenți", "studente", "studentul", "doctori",
  "doctorițe", "doctorul", "românce", "românca", "americani", "americanca", "americane", "grădinile"
];

const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const is = (w, en, rest) => [w, `«${lc(w.replace(/[.?!,]/g, ""))}» means ${en}${en.endsWith(".") ? "" : "."}${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `«${w}» is not a Romanian word. ${why}`];
const real = (w, what, why) => [w, `«${w}» is a real form, ${what}. ${why}`];
const later_ = what => `meaning ${what}, which the book does not teach yet`;

// How-many words: câți (masculine plural), câte (feminine and neuter plural), câtă (feminine singular), cât (masculine and neuter singular).
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const catWrong = (noun, skip) => [
  ["câți", "masculine plural nouns"], ["câte", "feminine and neuter plural nouns"], ["cât", "masculine and neuter singular nouns, and with adjectives"], ["câtă", "feminine singular nouns"]
].filter(([w]) => w !== skip).map(([w, use]) => [cap(w), `«${w}» goes with ${use}. ${noun}`]).concat([
  ["Unde", "«unde» is where, not how many."], ["Cum", "«cum» is how, not how many."]
]).slice(0, 5);

const unit = {
  id: "unit3", n: 3, title: "Talking about yourself", titleHi: "Să ne prezentăm",
  scope: "Introducing yourself, saying where you are from and what you do, how much and how many, more plurals, and counting from 11 to 20.",
  pages: "book chapter 3 (book/text/part0008.txt)",
  skills: {
    intro: "Introductions", people: "Man or woman: people words", plural: "More plurals", howmany: "How many: câți, câte, cât", number: "Numbers 11 to 20"
  },
  vocab: [
    {hi: "cum vă numiți", en: "what is your name?", c: "x"},
    {hi: "mă numesc", en: "my name is", c: "x"},
    {hi: "cum se spune pe românește", en: "how do you say in Romanian?", c: "x"},
    {hi: "de unde sunteți", en: "where are you from?", c: "x"},
    {hi: "sunteți", en: "you are", c: "v"},
    {hi: "am", en: "I have", c: "v"},
    {hi: "stați", en: "you are staying", c: "v"},
    {hi: "stăm", en: "we are staying", c: "v"},
    {hi: "știu", en: "I know", c: "v"},
    {hi: "depinde", en: "it depends", c: "v"},
    {hi: "eu", en: "I", c: "p"},
    {hi: "din", en: "from", c: "x"},
    {hi: "sau", en: "or", c: "x"},
    {hi: "apoi", en: "then, next", c: "x"},
    {hi: "până mâine", en: "until tomorrow", c: "x"},
    {hi: "azi", en: "today", c: "x"},
    {hi: "cât timp", en: "how long?", c: "x"},
    {hi: "în", en: "in", c: "x"},
    {hi: "o fată", en: "a girl", c: "n", g: "f"},
    {hi: "un băiat", en: "a boy", c: "n", g: "m"},
    {hi: "o zi", en: "a day", c: "n", g: "f"},
    {hi: "o săptămână", en: "a week", c: "n", g: "f"},
    {hi: "un ziarist", en: "a journalist (man)", c: "n", g: "m"},
    {hi: "o ziaristă", en: "a journalist (woman)", c: "n", g: "f"},
    {hi: "un profesor", en: "a teacher (man)", c: "n", g: "m"},
    {hi: "o profesoară", en: "a teacher (woman)", c: "n", g: "f"},
    {hi: "un student", en: "a student (man)", c: "n", g: "m"},
    {hi: "o studentă", en: "a student (woman)", c: "n", g: "f"},
    {hi: "un medic", en: "a doctor", c: "n", g: "m"},
    {hi: "un doctor", en: "a doctor (man)", c: "n", g: "m"},
    {hi: "o doctoriță", en: "a doctor (woman)", c: "n", g: "f"},
    {hi: "un inginer", en: "an engineer (man)", c: "n", g: "m"},
    {hi: "o ingineră", en: "an engineer (woman)", c: "n", g: "f"},
    {hi: "un american", en: "an American (man)", c: "n", g: "m"},
    {hi: "o americancă", en: "an American (woman)", c: "n", g: "f"},
    {hi: "o româncă", en: "a Romanian woman", c: "n", g: "f"},
    {hi: "o englezoaică", en: "an Englishwoman", c: "n", g: "f"},
    {hi: "căsătorit", en: "married (man)", c: "a"},
    {hi: "căsătorită", en: "married (woman)", c: "a"},
    {hi: "România", en: "Romania", c: "n", g: "f"},
    {hi: "Anglia", en: "England, Britain", c: "n", g: "f"},
    {hi: "un rus", en: "a Russian (man)", c: "n", g: "m"},
    {hi: "un metru", en: "a metre", c: "n", g: "m"},
    {hi: "un leu", en: "a lion, a leu (money)", c: "n", g: "m"},
    {hi: "un pește", en: "a fish", c: "n", g: "m"},
    {hi: "o casă", en: "a house", c: "n", g: "f"},
    {hi: "o gară", en: "a station", c: "n", g: "f"},
    {hi: "o grădină", en: "a garden", c: "n", g: "f"},
    {hi: "o carte", en: "a book", c: "n", g: "f"},
    {hi: "o prăjitură", en: "a tea cake", c: "n", g: "f"},
    {hi: "o cofetărie", en: "a coffee house", c: "n", g: "f"},
    {hi: "un birou", en: "an office, a desk", c: "n", g: "n"},
    {hi: "un fotoliu", en: "an armchair", c: "n", g: "n"},
    {hi: "câți", en: "how many (masculine)", c: "x"},
    {hi: "câte", en: "how many (feminine and neuter)", c: "x"},
    {hi: "câtă", en: "how much (feminine)", c: "x"},
    {hi: "unsprezece", en: "eleven", c: "x"},
    {hi: "doisprezece", en: "twelve (with masculine nouns)", c: "x"},
    {hi: "douăsprezece", en: "twelve (with feminine and neuter nouns)", c: "x"},
    {hi: "treisprezece", en: "thirteen", c: "x"},
    {hi: "paisprezece", en: "fourteen", c: "x"},
    {hi: "cincisprezece", en: "fifteen", c: "x"},
    {hi: "șaisprezece", en: "sixteen", c: "x"},
    {hi: "șaptesprezece", en: "seventeen", c: "x"},
    {hi: "optsprezece", en: "eighteen", c: "x"},
    {hi: "nouăsprezece", en: "nineteen", c: "x"},
    {hi: "douăzeci", en: "twenty", c: "x"}
  ],
  lessons: [
    {id: "intro", title: "Introductions", desc: "Names, where you are from, family, where you stay", skill: "intro", items: [
      meaning("i:0", "Cum vă numiți?", "What is your name?", [
        ["Where are you from?", "«de unde sunteți» is where are you from."],
        ["How are you?", "«ce mai faceți» is how are you."],
        ["How many children do you have?", "«câți copii aveți» is how many children do you have."],
        ["What are you?", "«ce sunteți» asks about your job."],
        ["Where are you staying?", "«unde stați» is where are you staying."]],
        "«cum vă numiți» is what is your name?"),
      meaning("i:1", "Mă numesc George Porter.", "My name is George Porter.", [
        ["Your name is George Porter.", "«mă numesc» is my name is, not your name is."],
        ["His name is George Porter.", "«mă numesc» is my name is, not his name is."],
        ["I know George Porter.", "«știu» is I know, and it is not here."],
        ["Where is George Porter?", "«unde este» is where is, and it is not here."],
        ["George Porter is English.", "«englez» is English, and it is not here."]],
        "«mă numesc» is my name is, and the name follows it."),
      gap("i:2", "Cum vă ___?", "{What is your name}[0+1+2]?", "numiți", [
        is("numesc", "I am called, and the question needs «numiți»."),
        is("stați", "you are staying."),
        is("sunteți", "you are."),
        is("aveți", "you have."),
        is("spune", "says.")],
        "«cum vă numiți» is the whole question for “What is your name?”."),
      gap("i:3", "___ numesc Ana.", "{My name is}[0+1] Ana[2].", "Mă", [
        is("Vă", "you, as in «cum vă numiți»."),
        is("Eu", "I. «eu numesc» is missing «mă»."),
        is("Se", "it or one, as in «cum se spune»."),
        is("Cum", "how."),
        is("Ce", "what.")],
        "«mă numesc» is my name is. The book also writes «eu mă numesc» when it stresses “I”."),
      meaning("i:4", "De unde sunteți?", "Where are you from?", [
        ["Where are you staying?", "«unde stați» is where are you staying."],
        ["Where is it?", "«unde este» is where is."],
        ["Who are you?", "«de unde sunteți» asks where you come from."],
        ["What are you?", "«ce sunteți» asks about your job."],
        ["How long are you staying?", "«cât timp stați» is how long are you staying."]],
        "«de unde sunteți» is where are you from?"),
      gap("i:5", "Nu, sunt ___ Anglia.", "No[0], {I am}[1] from[2] England[3].", "din", [
        is("în", "in. The English says from."),
        is("la", "at or to."),
        is("pe", "on."),
        is("cu", "with."),
        is("de", "of.")],
        "«din» is from, as in «sunt din Anglia»."),
      mc("i:6", "You are an Englishman and someone asks whether you are Romanian. What do you say?", "Nu, sunt englez.", [
        is("Da, sunt român.", "yes, I am Romanian. You are English."),
        is("Nu, sunt englezoaică.", "no, I am an Englishwoman. You are a man."),
        is("Nu, sunt din România.", "no, I am from Romania. You are English."),
        is("Nu, sunt căsătorit.", "no, I am married. It does not say where you are from."),
        is("Da, sunt englez.", "yes, I am English. It does not answer no.")],
        "The man says «nu, sunt englez». A woman would say «sunt englezoaică».", {tl: true}),
      meaning("i:7", "Sunteți căsătorit?", "Are you married? (asking a man)", [
        ["Are you married? (asking a woman)", "«căsătorit» ends the same way for a man, and «căsătorită» is for a woman."],
        ["Are you a student?", "«student» is a student, and it is not here."],
        ["Do you have children?", "«aveți copii» is do you have children."],
        ["Are you English?", "«englez» is English, and it is not here."],
        ["Are you Romanian?", "«român» is Romanian, and it is not here."]],
        "«căsătorit» is married, said to a man. To a woman the book says «căsătorită»."),
      mc("i:8", "You want to ask a man whether he is married. What do you say?", "Sunteți căsătorit?", [
        is("Sunteți căsătorită?", "are you married, said to a woman."),
        is("Aveți copii?", "do you have children."),
        is("Sunteți român?", "are you Romanian."),
        is("Sunteți ziarist?", "are you a journalist."),
        is("Unde stați?", "where are you staying.")],
        "«sunteți căsătorit?» is the question for a man. «sunteți căsătorită?» is for a woman.", {tl: true}),
      meaning("i:9", "Am un copil, o fată.", "I have one child, a girl.", [
        ["I have one child, a boy.", "«o fată» is a girl, and a boy is «un băiat»."],
        ["We have one child, a girl.", "«am» is I have, and «avem» is we have."],
        ["Do you have a child, a girl?", "«am» is I have. This is a statement."],
        ["I have two children, a girl and a boy.", "«un copil» is one child, and there is only «o fată»."],
        ["You have one child, a girl.", "«am» is I have, and «aveți» is you have."]],
        "«am» is I have, «un copil» is one child and «o fată» is a girl."),
      meaning("i:10", "Avem doi copii, o fată și un băiat.", "We have two children, a girl and a boy.", [
        ["We have two children, two girls.", "«o fată și un băiat» is a girl and a boy."],
        ["We have two children, two boys.", "«o fată și un băiat» is a girl and a boy."],
        ["We have three children, a girl and two boys.", "«doi copii» is two children."],
        ["I have two children, a girl and a boy.", "«avem» is we have, and «am» is I have."],
        ["We have two girls and a boy.", "«doi copii» is two children, and «o fată» is one girl."]],
        "«avem doi copii» is we have two children, and «o fată și un băiat» says which."),
      meaning("i:11", "Stăm la hotel.", "We are staying in a hotel.", [
        ["Where are you staying?", "«unde stați» is where are you staying."],
        ["We want a hotel.", "«vreau» is I want, and it is not here."],
        ["We have a hotel.", "«avem» is we have, and it is not here."],
        ["You are staying in a hotel.", "«stăm» is we are staying, and «stați» is you are staying."],
        ["We are from a hotel.", "«din» is from, and it is not here."]],
        "«stăm» is we are staying, and «la hotel» is in a hotel."),
      meaning("i:12", "Nu știu.", "I do not know.", [
        ["I know.", "«nu» makes the sentence negative."],
        ["I do not want.", "«vreau» is I want, and «știu» is I know."],
        ["It depends.", "«depinde» is it depends."],
        ["You do not know.", "«știu» is I know, not you know."],
        ["We do not know.", "«știu» is I know, not we know."]],
        "«știu» is I know, and «nu» goes before it."),
      meaning("i:13", "O zi sau două zile.", "One day or two days.", [
        ["One day and two days.", "«sau» is or, not and."],
        ["One week or two days.", "«o zi» is one day, and a week is «o săptămână»."],
        ["One day or two weeks.", "«două zile» is two days."],
        ["Today or tomorrow.", "«azi» is today, and «mâine» is tomorrow."],
        ["Two days.", "«o zi sau» also says one day."]],
        "«o zi» is one day, «sau» is or and «două zile» is two days."),
      mc("i:14", "You want to ask a visitor how long they are staying here. What do you say?", "Cât timp stați aici?", [
        is("Unde stați aici?", "where are you staying here. It does not ask how long."),
        is("Câți copii stați aici?", "how many children are you staying here, which makes no sense."),
        is("Cât costă aici?", "how much is it here. It asks the price."),
        is("De unde stați aici?", "where from are you staying here, which makes no sense."),
        is("Ce stați aici?", "what are you staying here, which makes no sense.")],
        "«cât timp» is how long, and «stați» is you are staying.", {tl: true}),
      mc("i:15", "You want to ask how to say something in Romanian. What do you say?", "Cum se spune pe românește?", [
        is("Cum vă numiți pe românește?", "what is your name in Romanian. It asks for a name."),
        is("Ce se spune pe românește?", "what is said in Romanian. It does not ask how to say something."),
        is("Cum sunteți pe românește?", "how are you in Romanian, which makes no sense."),
        is("De unde sunteți pe românește?", "where are you from in Romanian, which makes no sense."),
        is("Vorbiți pe românește?", "do you speak in Romanian. It does not ask how to say something.")],
        "The book gives «cum se spune pe românește?» for “How do you say it in Romanian?”.", {tl: true}),
      meaning("i:16", "Depinde.", "It depends.", [
        ["I do not know.", "«nu știu» is I do not know."],
        ["Maybe.", "«poate» is maybe."],
        ["Then.", "«atunci» is then."],
        ["Until tomorrow.", "«până mâine» is until tomorrow."],
        ["Today.", "«azi» is today."]],
        "«depinde» is it depends.")
    ]},

    {id: "people", title: "Man or woman", desc: "Words for nationality, work and marriage", skill: "people", items: [
      gap("pe:0", "Doamnă Enescu, sunteți ___?", "Mrs[0] Enescu[1], {are you}[2] Romanian[3]?", "româncă", [
        is("român", "Romanian, said of a man."),
        is("români", "Romanians, more than one."),
        real("românce", later_("Romanian women"), "You are speaking to one woman."),
        real("românca", later_("the Romanian woman"), "The sentence needs the plain form."),
        not("românoaică", "The feminine of «român» is «româncă».")],
        "A woman is «româncă». The book makes the feminine from the masculine: «român», «româncă»."),
      gap("pe:1", "Domnule Porter, sunteți ___?", "Mr[0] Porter[1], {are you}[2] English[3]?", "englez", [
        is("englezoaică", "an Englishwoman. You are speaking to a man."),
        is("englezi", "Englishmen, more than one."),
        is("englezoaice", "Englishwomen, more than one."),
        real("englezul", later_("the Englishman"), "The sentence needs the plain form."),
        not("englezoi", "The word for an Englishman is «englez».")],
        "A man is «englez». A woman is «englezoaică»."),
      gap("pe:2", "Doamnă Enescu, sunteți ___?", "Mrs[0] Enescu[1], {are you}[2] a teacher[3]?", "profesoară", [
        is("profesor", "a teacher, said of a man."),
        real("profesori", later_("teachers"), "You are speaking to one woman."),
        real("profesoare", later_("women teachers"), "You are speaking to one woman."),
        real("profesoara", later_("the woman teacher"), "The sentence needs the plain form."),
        not("profesorică", "The feminine of «profesor» is «profesoară».")],
        "A woman teacher is «profesoară», with «-oară» in place of «-or». The book notes the feminine form is often quite different."),
      gap("pe:3", "Domnule Porter, sunteți ___?", "Mr[0] Porter[1], {are you}[2] a student[3]?", "student", [
        is("studentă", "a student, said of a woman."),
        real("studenți", later_("students"), "You are speaking to one man."),
        real("studente", later_("women students"), "You are speaking to one man."),
        real("studentul", later_("the student"), "The sentence needs the plain form."),
        not("studentoaică", "The feminine of «student» is «studentă».")],
        "A man is «student», and a woman is «studentă»."),
      gap("pe:4", "Doamnă Enescu, sunteți ___?", "Mrs[0] Enescu[1], {are you}[2] married[3]?", "căsătorită", [
        is("căsătorit", "married, said of a man."),
        real("căsătoriți", later_("married, said of several people"), "You are speaking to one woman."),
        real("căsătorite", later_("married, said of several women"), "You are speaking to one woman."),
        not("căsătoriță", "The word for a married woman is «căsătorită»."),
        not("căsătorătă", "The word for a married woman is «căsătorită».")],
        "To a woman the book says «căsătorită», and to a man «căsătorit»."),
      gap("pe:5", "Domnule Porter, sunteți ___?", "Mr[0] Porter[1], {are you}[2] a doctor[3]?", "doctor", [
        is("doctoriță", "a woman doctor. You are speaking to a man."),
        real("doctori", later_("doctors"), "You are speaking to one man."),
        real("doctorițe", later_("women doctors"), "You are speaking to one man."),
        real("doctorul", later_("the doctor"), "The sentence needs the plain form."),
        not("doctoroaică", "The feminine of «doctor» is «doctoriță».")],
        "A man is «doctor», and a woman is «doctoriță»."),
      gap("pe:6", "Domnișoară Enescu, sunteți ___?", "Miss[0] Enescu[1], {are you}[2] a journalist[3]?", "ziaristă", [
        is("ziarist", "a journalist, said of a man."),
        is("ziariști", "journalists, more than one."),
        real("ziarista", later_("the woman journalist"), "The sentence needs the plain form."),
        not("ziaristoaică", "The feminine of «ziarist» is «ziaristă»."),
        not("ziaristoase", "The feminine of «ziarist» is «ziaristă».")],
        "A woman is «ziaristă», and a man is «ziarist»."),
      gap("pe:7", "Domnule Porter, sunteți ___?", "Mr[0] Porter[1], {are you}[2] American[3]?", "american", [
        is("americancă", "an American, said of a woman."),
        real("americani", later_("Americans"), "You are speaking to one man."),
        real("americanca", later_("the American woman"), "The sentence needs the plain form."),
        real("americane", later_("American women"), "You are speaking to one man."),
        not("americanoaică", "The feminine of «american» is «americancă».")],
        "A man is «american», and a woman is «americancă»."),
      meaning("pe:8", "Sunt studentă.", "I am a student. (a woman speaking)", [
        ["I am a student. (a man speaking)", "«studentă» is the feminine form, and a man says «student»."],
        ["I am a teacher. (a woman speaking)", "«profesoară» is a woman teacher, and «studentă» is a woman student."],
        ["She is a student.", "«sunt» is I am, not she is."],
        ["We are students.", "«sunt» is I am, and «studentă» is one woman."],
        ["I want a student.", "«vreau» is I want, and it is not here."]],
        "«sunt» is I am and «studentă» is a woman student. The «o» is left out after «sunt»."),
      meaning("pe:9", "Sunt ziarist.", "I am a journalist. (a man speaking)", [
        ["I am a journalist. (a woman speaking)", "«ziaristă» is the feminine form, and a man says «ziarist»."],
        ["I am a doctor. (a man speaking)", "«doctor» is a doctor, and «ziarist» is a journalist."],
        ["I am a teacher. (a man speaking)", "«profesor» is a teacher, and «ziarist» is a journalist."],
        ["I am an engineer. (a man speaking)", "«inginer» is an engineer, and «ziarist» is a journalist."],
        ["He is a journalist.", "«sunt» is I am, not he is."]],
        "«sunt» is I am and «ziarist» is a man journalist. The «un» is left out after «sunt»."),
      mc("pe:10", "Why is there no «un» in «Sunt român»?", "The book leaves «un» and «o» out after the verb with nationality and work", [
        ["«român» is a feminine word", "«român» is the masculine form, and the feminine is «româncă»."],
        ["«sunt» already means “a”", "«sunt» means I am."],
        ["The sentence is a question", "It is a statement."],
        ["«un» is only used in the plural", "«un» is used in the singular, as in «un român»."],
        ["It is a mistake the book allows", "The book gives «sunt român» as the correct way to say it."]],
        "The book says «un» and «o» are not used after the verb when you give your nationality or work: «sunt român», «sunt ziarist».", {tl: false}),
      mc("pe:11", "How does the book say feminine words for nationality and work are usually made?", "From the masculine words", [
        ["By adding «un» in front", "«un» is the marker for masculine and neuter nouns."],
        ["By adding «o» in front only", "The word itself changes, as in «student», «studentă»."],
        ["They are the same as the masculine words", "The book gives different forms, such as «englez» and «englezoaică»."],
        ["They have no connection to the masculine words", "The book says they are usually derived from the masculine ones."],
        ["By always adding «-ul»", "«-ul» is the article ending, not a feminine ending."]],
        "The book says the feminine forms are usually derived from the masculine ones, though sometimes they are quite different.", {tl: false})
    ]},

    {id: "plural", title: "More plurals", desc: "How endings change", skill: "plural", items: [
      gap("pl:0", "Aici sunt doi ___.", "Here[0] are[1] two[2] children[3].", "copii", [
        is("copil", "child, one only."),
        real("copiii", later_("the children"), "The sentence has «doi», two."),
        not("copiluri", "The plural of «copil» is «copii»."),
        not("copili", "The plural of «copil» is «copii»."),
        not("copiie", "The plural of «copil» is «copii».")],
        "«copil» takes «-i» in the plural, and the last letter changes: «copii»."),
      gap("pl:1", "Aici sunt doi ___.", "Here[0] are[1] two[2] Russians[3].", "ruși", [
        is("rus", "Russian, one only."),
        real("rușii", later_("the Russians"), "The sentence has «doi», two."),
        not("rușe", "The plural of «rus» is «ruși»."),
        not("rușuri", "The plural of «rus» is «ruși».")],
        "«rus» takes «-i» in the plural, and the last letter changes: «ruși».", {few: true}),
      gap("pl:2", "Aici sunt două ___.", "Here[0] are[1] two[2] houses[3].", "case", [
        is("casă", "house, one only."),
        real("casele", later_("the houses"), "The sentence has «două», two."),
        not("cași", "The plural of «casă» is «case»."),
        not("caze", "The plural of «casă» is «case»."),
        not("casuri", "The plural of «casă» is «case».")],
        "A feminine noun in «-ă» swaps it for «-e» or «-i». «casă» takes «-e»: «case»."),
      gap("pl:3", "Aici sunt două ___.", "Here[0] are[1] two[2] rooms[3].", "camere", [
        is("cameră", "room, one only."),
        real("camerele", later_("the rooms"), "The sentence has «două», two."),
        not("camări", "The plural of «cameră» is «camere»."),
        not("cameri", "The plural of «cameră» is «camere»."),
        not("camerăi", "The plural of «cameră» is «camere».")],
        "«cameră» takes «-e»: «camere»."),
      gap("pl:4", "Aici sunt două ___.", "Here[0] are[1] two[2] stations[3].", "gări", [
        is("gară", "station, one only."),
        not("gare", "The plural of «gară» is «gări»."),
        not("garuri", "The plural of «gară» is «gări»."),
        not("gărăi", "The plural of «gară» is «gări».")].slice(0, 4),
        "«gară» takes «-i»: «gări». The book gives both «-e» and «-i» for nouns in «-ă».", {few: true}),
      gap("pl:5", "Aici sunt două ___.", "Here[0] are[1] two[2] loaves[3].", "pâini", [
        is("pâine", "bread or a loaf, one only."),
        real("pâinile", later_("the loaves"), "The sentence has «două», two."),
        not("pâinuri", "The plural of «pâine» is «pâini»."),
        not("pâineri", "The plural of «pâine» is «pâini».")],
        "A noun ending in «-e» replaces it with «-i»: «pâine», «pâini».", {few: true}),
      gap("pl:6", "Aici sunt două ___.", "Here[0] are[1] two[2] books[3].", "cărți", [
        is("carte", "book, one only."),
        real("cărțile", later_("the books"), "The sentence has «două», two."),
        not("cărțuri", "The plural of «carte» is «cărți»."),
        not("cărte", "The plural of «carte» is «cărți»."),
        not("cartă", "The plural of «carte» is «cărți».")],
        "A noun ending in «-e» replaces it with «-i», and the vowel also changes: «carte», «cărți»."),
      gap("pl:7", "Aici sunt două ___.", "Here[0] are[1] two[2] {tea cakes}[3].", "prăjituri", [
        is("prăjitură", "tea cake, one only."),
        real("prăjiturile", later_("the tea cakes"), "The sentence has «două», two."),
        not("prăjiture", "The plural of «prăjitură» is «prăjituri»."),
        not("prăjiturăi", "The plural of «prăjitură» is «prăjituri»."),
        not("prăjituruă", "The plural of «prăjitură» is «prăjituri».")],
        "A noun ending in «-ură» replaces it with «-uri»: «prăjitură», «prăjituri»."),
      gap("pl:8", "Aici sunt două ___.", "Here[0] are[1] two[2] {coffee houses}[3].", "cofetării", [
        is("cofetărie", "coffee house, one only."),
        real("cofetăriile", later_("the coffee houses"), "The sentence has «două», two."),
        not("cofetăre", "The plural of «cofetărie» is «cofetării»."),
        not("cofetăriuri", "The plural of «cofetărie» is «cofetării»."),
        not("cofetăriui", "The plural of «cofetărie» is «cofetării».")],
        "A noun ending in «-ie» replaces it with «-ii»: «cofetărie», «cofetării»."),
      gap("pl:9", "Vreau două ___.", "{I want}[0] two[1] {cups of coffee}[2].", "cafele", [
        is("cafea", "coffee, one only."),
        real("cafelele", later_("the cups of coffee"), "The sentence has «două», two."),
        not("cafeuri", "The plural of «cafea» is «cafele»."),
        not("cafeli", "The plural of «cafea» is «cafele»."),
        not("cafeaie", "The plural of «cafea» is «cafele».")],
        "A noun ending in «-ea» replaces it with «-ele»: «cafea», «cafele»."),
      gap("pl:10", "Aici sunt două ___.", "Here[0] are[1] two[2] offices[3].", "birouri", [
        is("birou", "office or desk, one only."),
        real("birourile", later_("the offices"), "The sentence has «două», two."),
        not("birori", "The plural of «birou» is «birouri»."),
        not("biroi", "The plural of «birou» is «birouri»."),
        not("birouuri", "The plural of «birou» is «birouri».")],
        "A neuter noun ending in «-ou» adds «-ri»: «birou», «birouri»."),
      mc("pl:11", "What does a feminine noun ending in «-ă» take in the plural, according to the book?", "«-e» or «-i»", [
        ["«-uri» only", "The book gives «-uri» for nouns in «-ură», and neuter nouns."],
        ["«-ele»", "The book gives «-ele» for nouns in «-ea»."],
        ["«-ii»", "The book gives «-ii» for nouns in «-ie» and «-iu»."],
        ["«-ri»", "The book gives «-ri» for neuter nouns in «-ou»."],
        ["No change", "The book gives «-e» or «-i» for these nouns."]],
        "The book says the «-ă» is replaced by «-e» or «-i»: «casă», «case»; «gară», «gări».", {tl: false}),
      mc("pl:12", "What happens to a noun ending in «-ea», like «cafea», in the plural?", "The ending becomes «-ele»", [
        ["The ending becomes «-i»", "The book gives «-i» for nouns in «-e», like «carte»."],
        ["The ending becomes «-ii»", "The book gives «-ii» for nouns in «-ie» and «-iu»."],
        ["The ending becomes «-uri»", "The book gives «-uri» for nouns in «-ură»."],
        ["The ending becomes «-ri»", "The book gives «-ri» for neuter nouns in «-ou»."],
        ["There is no change", "The book gives «-ele» for these nouns."]],
        "The book says nouns ending in «-ea» change it to «-ele»: «cafea», «cafele».", {tl: false}),
      mc("pl:13", "How do neuter nouns ending in «-ou», like «birou», form the plural?", "They add «-ri»", [
        ["They add «-i»", "The book gives «birouri», with «-ri» added."],
        ["They add «-e»", "The book gives «birouri», with «-ri» added."],
        ["They replace «-ou» with «-ii»", "The book gives «-ii» for nouns in «-iu», like «fotoliu»."],
        ["They replace «-ou» with «-ele»", "The book gives «-ele» for nouns in «-ea»."],
        ["They do not change", "The book gives «birouri» as the plural."]],
        "The book says neuter nouns in «-ou» add «-ri»: «birou», «birouri».", {tl: false}),
      mc("pl:14", "What happens to a noun ending in «-ie», like «cofetărie», in the plural?", "«-ie» becomes «-ii»", [
        ["«-ie» becomes «-i»", "The book gives «-i» for nouns in «-e», like «pâine», and «-ii» for «-ie»."],
        ["«-ie» becomes «-ele»", "The book gives «-ele» for nouns in «-ea»."],
        ["«-ie» becomes «-uri»", "The book gives «-uri» for nouns in «-ură»."],
        ["«-ie» becomes «-e»", "The book gives «-ii» for nouns in «-ie»."],
        ["There is no change", "The book gives «-ii» for these nouns."]],
        "The book says nouns ending in «-ie» change it to «-ii»: «cofetărie», «cofetării».", {tl: false})
    ]},

    {id: "howmany", title: "How many?", desc: "Câți, câte, cât and câtă", skill: "howmany", items: [
      gap("h:0", "___ copii aveți?", "{How many}[0] children[1] {do you have}[2]?", "Câți", catWrong("«copii» is masculine and plural.", "câți"),
        "«copii» is masculine plural, so the book uses «câți». The word changes to agree with the noun."),
      gap("h:1", "___ fete aveți?", "{How many}[0] girls[1] {do you have}[2]?", "Câte", catWrong("«fete» is feminine and plural.", "câte"),
        "«fete» is feminine plural, so the book uses «câte»."),
      gap("h:2", "___ birouri sunt aici?", "{How many}[0] offices[1] are[2] here[3]?", "Câte", catWrong("«birouri» is neuter and plural.", "câte"),
        "«birouri» is neuter plural, so the book uses «câte», the same word as for feminine plurals."),
      gap("h:3", "___ băieți aveți?", "{How many}[0] boys[1] {do you have}[2]?", "Câți", catWrong("«băieți» is masculine and plural.", "câți"),
        "«băieți» is masculine plural, so the book uses «câți»."),
      gap("h:4", "___ bilete doriți?", "{How many}[0] tickets[1] {would you like}[2]?", "Câte", catWrong("«bilete» is neuter and plural.", "câte"),
        "«bilete» is neuter plural, so the book uses «câte»."),
      gap("h:5", "___ timp stați aici?", "{How long}[0+1] {are you staying}[2] here[3]?", "Cât", catWrong("«timp» is singular.", "cât"),
        "«cât timp» is how long. «timp» is singular, so «cât» does not change."),
      meaning("h:6", "Câte cafele doriți?", "How many cups of coffee would you like?", [
        ["How many boys would you like?", "«cafele» is cups of coffee."],
        ["How much is a cup of coffee?", "«cât costă» is how much, and this has «câte»."],
        ["Do you have coffee?", "«aveți» is do you have, and this has «câte» and «doriți»."],
        ["Where is the coffee?", "«unde este» is where is, and it is not here."],
        ["How many cups of coffee do you have?", "«doriți» is you would like, and «aveți» is you have."]],
        "«câte» is how many with a feminine plural, «cafele» is cups of coffee and «doriți» is you would like."),
      meaning("h:7", "Câți englezi sunt aici?", "How many Englishmen are here?", [
        ["How many Englishwomen are here?", "«englezi» is the masculine plural, and Englishwomen is «englezoaice»."],
        ["How many Englishmen do you have?", "«sunt aici» is are here, and «aveți» is you have."],
        ["Where are the Englishmen?", "«unde este» is where is, and this has «câți»."],
        ["How many Englishmen do you want?", "«sunt aici» is are here, and it is not a question about wanting."],
        ["How much is an Englishman?", "«cât costă» is how much, and this has «câți»."]],
        "«câți» is how many with a masculine plural, «englezi» is Englishmen and «sunt aici» is are here."),
      mc("h:8", "Which form goes with feminine and neuter plural nouns, as in «___ zile» and «___ birouri»?", "câte", [
        is("câți", "how many, with masculine plural nouns."),
        is("cât", "how much, with singular nouns."),
        is("câtă", "how much, with feminine singular nouns."),
        is("unde", "where."),
        is("cum", "how.")],
        "«câte» goes with feminine and neuter plural nouns, and «câți» with masculine plural nouns.", {tl: true})
    ]},

    {id: "number", title: "Numbers 11 to 20", desc: "Eleven to twenty, and de after twenty", skill: "number", items: [
      gap("nu:0", "Aici sunt ___ sticle.", "Here[0] are[1] fourteen[2] bottles[3].", "paisprezece", [
        is("treisprezece", "thirteen."), is("cincisprezece", "fifteen."), is("șaisprezece", "sixteen."),
        is("doisprezece", "twelve."), is("unsprezece", "eleven.")],
        "«paisprezece» is fourteen."),
      gap("nu:1", "Vreau ___ bilete.", "{I want}[0] fifteen[1] tickets[2].", "cincisprezece", [
        is("paisprezece", "fourteen."), is("șaisprezece", "sixteen."), is("șaptesprezece", "seventeen."),
        is("treisprezece", "thirteen."), is("optsprezece", "eighteen.")],
        "«cincisprezece» is fifteen."),
      gap("nu:2", "Aici sunt ___ băieți.", "Here[0] are[1] twelve[2] boys[3].", "doisprezece", [
        is("douăsprezece", "twelve, with feminine and neuter nouns. «băieți» is masculine."),
        is("unsprezece", "eleven."), is("treisprezece", "thirteen."), is("douăzeci", "twenty."), is("doi", "two.")],
        "Twelve has two forms. «doisprezece» goes with masculine nouns, and «băieți» is masculine."),
      gap("nu:3", "Aici sunt ___ fete.", "Here[0] are[1] twelve[2] girls[3].", "douăsprezece", [
        is("doisprezece", "twelve, with masculine nouns. «fete» is feminine."),
        is("unsprezece", "eleven."), is("treisprezece", "thirteen."), is("douăzeci", "twenty."), is("două", "two.")],
        "Twelve has two forms. «douăsprezece» goes with feminine and neuter nouns, and «fete» is feminine."),
      gap("nu:4", "Aici sunt ___ birouri.", "Here[0] are[1] twelve[2] offices[3].", "douăsprezece", [
        is("doisprezece", "twelve, with masculine nouns. «birouri» is neuter."),
        is("unsprezece", "eleven."), is("treisprezece", "thirteen."), is("douăzeci", "twenty."), is("două", "two.")],
        "«douăsprezece» goes with feminine and neuter nouns, and «birou» is neuter."),
      gap("nu:5", "Vreau douăzeci ___ bilete.", "{I want}[0] {twenty tickets}[1+2+3].", "de", [
        is("din", "from."), is("la", "at or to."), is("în", "in."), is("pe", "on."), is("cu", "with.")],
        "From twenty upwards the book joins the noun to the number with «de»: «douăzeci de»."),
      meaning("nu:6", "Douăzeci de lei.", "Twenty lei.", [
        ["Two lei.", "«douăzeci» is twenty, and two is «doi» or «două»."],
        ["Twelve lei.", "«doisprezece» is twelve, and «douăzeci» is twenty."],
        ["Two hundred lei.", "«două sute» is two hundred, and «douăzeci» is twenty."],
        ["Ten lei.", "«zece» is ten, and «douăzeci» is twenty."],
        ["Nineteen lei.", "«nouăsprezece» is nineteen, and «douăzeci» is twenty."]],
        "«douăzeci» is twenty, and «lei» is the money. The book joins them with «de»."),
      mc("nu:7", "Which is the colloquial short form of «paisprezece»?", "paișpe", [
        is("treișpe", "the short form of thirteen."), is("cinșpe", "the short form of fifteen."),
        is("șaișpe", "the short form of sixteen."), is("unșpe", "the short form of eleven."), is("opșpe", "the short form of eighteen.")],
        "In colloquial speech the book shortens «-sprezece» to «-șpe», so «paisprezece» becomes «paișpe».", {tl: true}),
      mc("nu:8", "Which is the colloquial short form of «cincisprezece»?", "cinșpe", [
        is("paișpe", "the short form of fourteen."), is("treișpe", "the short form of thirteen."),
        is("șaișpe", "the short form of sixteen."), is("doișpe", "the short form of twelve."), is("nouășpe", "the short form of nineteen.")],
        "«cincisprezece» becomes «cinșpe» in colloquial speech.", {tl: true}),
      mc("nu:9", "What does the book say about the ending «-sprezece» in colloquial speech?", "It is shortened to «-șpe»", [
        ["It is shortened to «-zeci»", "«-zeci» is the ending of twenty."],
        ["It is dropped altogether", "The book keeps a short ending, «-șpe»."],
        ["It is lengthened", "The book says it is reduced."],
        ["It becomes «-ri»", "«-ri» is a plural ending for nouns in «-ou»."],
        ["It is the same in colloquial speech", "The book gives a reduced form, «-șpe»."]],
        "The book says that in colloquial speech «-sprezece» is reduced to «-șpe»: «unșpe», «doișpe», «paișpe».", {tl: false})
    ]},

    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("b:0", "{What is your name}[0+1+2]?", ["cum", "vă", "numiți"], [
        ["numesc", "«numesc» goes with «mă», as in «mă numesc», and the English asks about you."],
        ["sunteți", "«sunteți» is you are, and the English asks for a name."]],
        {why: "«cum vă numiți» is the whole question for “What is your name?”."}),
      tiles("b:1", "{My name is}[0+1] George[2].", ["mă", "numesc", "George"], [
        ["numiți", "«numiți» goes with «vă», as in «cum vă numiți», and the English says my."],
        ["sunteți", "«sunteți» is you are, and the English says my name is."]],
        {why: "«mă numesc» is my name is, and the name comes after it."}),
      tiles("b:2", "{Where are you from}[0+1+2]?", ["de", "unde", "sunteți"], [
        ["din", "«din» is from, but the question is «de unde sunteți»."],
        ["stați", "«stați» is you are staying, and the English says from."]],
        {why: "«de unde sunteți» is the whole question for “Where are you from?”."}),
      tiles("b:3", "{Are you}[0] Romanian[1]?", ["sunteți", "român"], [
        ["sunt", "«sunt» is I am, and the English says you."],
        ["din", "«din» is from, and the English does not say from."]],
        {why: "«sunteți român» asks the question, and no «un» comes after the verb. Your voice rises at the end."}),
      tiles("b:4", "No[0], {I am}[1] English[2] (a man).", ["nu", "sunt", "englez"], [
        ["englezoaică", "«englezoaică» is an Englishwoman, and the English says a man."],
        ["sunteți", "«sunteți» is you are, and the English says I am."]],
        {why: "«nu sunt englez» is no, I am English, said by a man. No «un» comes after the verb."}),
      tiles("b:5", "{We have}[0] two[1] children[2].", ["avem", "doi", "copii"], [
        ["două", "«două» goes with feminine and neuter nouns, and «copii» is masculine."],
        ["copil", "«copil» is one child, and the English says two."]],
        {why: "«avem» is we have, «doi» is two for masculine nouns, and «copii» is the plural of «copil»."}),
      tiles("b:6", "{How many}[0] children[1] {do you have}[2]?", ["câți", "copii", "aveți"], [
        ["câte", "«câte» goes with feminine and neuter plural nouns, and «copii» is masculine."],
        ["cât", "«cât» goes with singular nouns, and «copii» is plural."]],
        {why: "«câți» is how many with a masculine plural noun, and «aveți» is you have."}),
      tiles("b:7", "{How many}[0] girls[1] {do you have}[2]?", ["câte", "fete", "aveți"], [
        ["câți", "«câți» goes with masculine plural nouns, and «fete» is feminine."],
        ["câtă", "«câtă» goes with feminine singular nouns, and «fete» is plural."]],
        {why: "«câte» is how many with a feminine plural noun, and «aveți» is you have."}),
      tiles("b:8", "{I am}[0] {a journalist}[1] (a woman).", ["sunt", "ziaristă"], [
        ["ziarist", "«ziarist» is a man journalist, and the English says a woman."],
        ["un", "«un» is not used after «sunt» with work words."]],
        {why: "«sunt ziaristă» is I am a journalist, said by a woman. No «o» comes after the verb."}),
      tiles("b:9", "{We are staying}[0] {in a hotel}[1+2].", ["stăm", "la", "hotel"], [
        ["stați", "«stați» is you are staying, and the English says we."],
        ["un", "«un» is not used in «la hotel», the book's pattern."]],
        {why: "«stăm» is we are staying, and «la hotel» is in a hotel."}),
      tiles("b:10", "{I do not know}[0+1].", ["nu", "știu"], [
        ["da", "«da» is yes, and the English says not."],
        ["depinde", "«depinde» is it depends, and the English says I do not know."]],
        {why: "«știu» is I know, and «nu» goes before it."}),
      tiles("b:11", "Twelve[0] girls[1].", ["douăsprezece", "fete"], [
        ["doisprezece", "«doisprezece» goes with masculine nouns, and «fete» is feminine."],
        ["douăzeci", "«douăzeci» is twenty, and the English says twelve."]],
        {why: "«douăsprezece» is twelve with feminine and neuter nouns, and «fete» is the plural of «fată»."})
    ]}
  ],
  test: {vocab: 5, intro: 3, people: 3, plural: 3, howmany: 3, number: 2, build: 3},
  _grammar: [
    {id: "more-plurals", title: "More plurals: -ă, -e, -ură, -ie, -ea, -ou, -iu"},
    {id: "nationality-work", title: "Nationality and work: no un or o, feminine forms"},
    {id: "how-many", title: "Câți, câte, cât, câtă agree with the noun"},
    {id: "eleven-twenty", title: "Numbers 11 to 20, doisprezece and douăsprezece, de after twenty"}
  ]
};

writeUnit(3, unit, {forms, fake, later});
