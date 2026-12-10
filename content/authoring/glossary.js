"use strict";
// Glossary of grammar terms, checked and built by tools/glossary.js (into the app at build time, and into
// content/words.json by tools/words.js once word pages are on). The app unlocks a term the first time an
// explanation shown after an answer uses it, and links the term wherever explanations mention it.
//
// A term:
//   id     stable id (stored in progress when unlocked, so never rename one).
//   title  the name shown.
//   match  regular expressions (source text, matched case-insensitively on whole words) for how explanations
//          write it. A longer term wins over a shorter one inside it. Romanian in «…» is never matched.
//   def    the definition, one sentence per entry: "text", or [unit, "text"] for a sentence that only opens later.
//   rules  optional: ids of rule pages to list under it (none yet: rule pages come with the word pages).
// The term's unit is the first unit whose questions, explanations or vocabulary glosses match it (tools/glossary.js
// works it out, and fails if none does). Romanian in a sentence is marked «…» and must be taught by that
// sentence's unit; endings such as «-uri» must be in content/endings.json.
// Sentences follow the rules for explanations (CLAUDE.md): each stands alone and ends with a full stop.

const terms = [
  // words and their kinds
  {id: "noun", title: "Noun", match: ["nouns?"], def: [
    "A noun names a person, place or thing, such as «hotel», «cameră» or «bilet».",
    "Every Romanian noun is masculine, feminine or neuter, and the book says its ending broadly tells you which."
  ]},
  {id: "verb", title: "Verb", match: ["verbs?"], def: [
    "A verb says what someone does or is, such as «vorbiți», you speak, or «mulțumesc», I thank you.",
    [2, "The ending of a Romanian verb shows who is meant, so «vreau» is I want without a word for “I”."],
    [5, "The book names a verb by its form with «a», the infinitive: «a lucra», to work, «a merge», to go."],
    [5, "The book sorts verbs into four types by the ending of that form."]
  ]},
  {id: "adjective", title: "Adjective", match: ["adjectives?"], def: [
    "An adjective describes a noun, such as «căsătorit», married.",
    [5, "The book says an adjective usually comes after its noun and agrees with it in gender and number."]
  ]},

  // gender and number
  {id: "masculine", title: "Masculine", match: ["masculine"], def: [
    "Masculine is one of the three genders of Romanian nouns, with feminine and neuter.",
    "Most nouns for men are masculine, such as «român» and «englez».",
    "A masculine noun takes «un» for a or an, and the book says it usually takes «-i» in the plural: «un român», «doi români»."
  ]},
  {id: "feminine", title: "Feminine", match: ["feminine"], def: [
    "Feminine is one of the three genders of Romanian nouns, with masculine and neuter.",
    "Most feminine nouns end in a vowel, often «-ă» or «-e», and take «o» for a or an: «o cameră», «o bere».",
    "The book says feminine nouns take «-e» or «-i» in the plural: «două sticle», «două beri»."
  ]},
  {id: "neuter", title: "Neuter", match: ["neuter"], def: [
    "Neuter is the third gender of Romanian nouns, beside masculine and feminine.",
    "A neuter noun goes like a masculine one in the singular and like a feminine one in the plural: «un bilet», «două bilete».",
    "The book says neuter nouns take «-e» or «-uri» in the plural: «un taxi», «două taxiuri»."
  ]},
  {id: "singular", title: "Singular", match: ["singular"], def: [
    "Singular means one: «o cameră», «un hotel»."
  ]},
  {id: "plural", title: "Plural", match: ["plurals?"], def: [
    "Plural means more than one: «două sticle», «doi români».",
    "The usual plural endings are «-i», «-e» and «-uri», and which one a noun takes depends partly on its gender.",
    "Two is «doi» before a masculine plural and «două» before a feminine or neuter one."
  ]},
  {id: "ending", title: "Ending", match: ["endings?"], def: [
    "An ending is the last part of a word, which can change to show gender or number.",
    "In «sticlă» and «sticle» only the ending changes, and the rest of the word stays the same."
  ]},
  {id: "agreement", title: "Agreement", match: ["agree(?:s|d|ing|ment)?"], def: [
    "A word agrees with a noun when it changes to match the noun's gender and number.",
    "«câți» goes with masculine plural nouns and «câte» with feminine and neuter ones."
  ]},

  // sounds
  {id: "vowel", title: "Vowel", match: ["vowels?"], def: [
    "A vowel is a sound made with the mouth open, such as a, e, i, o or u.",
    "Romanian also has ă, and â and î, which are two spellings of one sound."
  ]},
  {id: "consonant", title: "Consonant", match: ["consonants?"], def: [
    "A consonant is a sound made by closing or narrowing the mouth, such as b, m, s or t.",
    "Romanian also has ș, said like sh, and ț, said like ts."
  ]},
  {id: "syllable", title: "Syllable", match: ["syllables?"], def: [
    "A syllable is one beat of a word: «bună» has two, and «mulțumesc» has three."
  ]},
  {id: "stress", title: "Stress", match: ["stress(?:es|ed)?"], def: [
    "Stress is the extra weight the voice gives to one syllable of a word, or to one word in a sentence.",
    "Romanian spelling does not show which syllable of a word is stressed."
  ]},
  {id: "intonation", title: "Intonation", match: ["intonation", "pitch"], def: [
    "Intonation is the rise and fall of the voice across a sentence.",
    "The book says a question that expects yes or no gets its high pitch on the key word.",
    "A question with a question word, such as «unde», gets its high pitch on the question word.",
    "A plain statement falls slightly in pitch on its last word."
  ]},

  // sentences
  {id: "question-word", title: "Question word", match: ["question words?"], def: [
    "A question word asks for a piece of information, such as «ce», what.",
    "The book says a question that starts with a question word needs no rise in the voice.",
    [2, "Others are «unde», where, and «cât», how much."]
  ]},
  {id: "negative", title: "Negative", match: ["negative(?: particle)?", "negation"], def: [
    "A negative sentence says that something is not so.",
    [2, "Romanian makes a sentence negative by putting «nu» before the verb: «vreau», «nu vreau»."],
    [4, "Before the forms of the verb for “have”, «nu» may be shortened and joined with a hyphen: «n-am», «n-avem»."]
  ]},
  {id: "hyphen", title: "Hyphen", match: ["hyphens?"], def: [
    "A hyphen is a short dash that joins two words into one, as in «n-am», I do not have.",
    "The book writes «nu am» as «n-am» when the vowel of «nu» is dropped."
  ]},

  // talking to people
  {id: "polite", title: "Polite “you”", match: ["polite(?:ly|ness)?"], def: [
    "Polite forms show respect, as with strangers, older people or at work.",
    "«dumneavoastră» is the polite “you”, and «vă rog», please, makes a request polite.",
    [4, "The book says «dumneavoastră» is for one person or more and goes with a plural form of the verb: «dumneavoastră sunteți»."]
  ]},
  {id: "familiar", title: "Familiar “you”", match: ["familiar"], def: [
    "The book says familiar forms are for your family, close friends and people younger than you.",
    "«tu» is the familiar “you” for one person, and «voi» for two or more.",
    "«tu» goes with a singular form of the verb, «tu ești», and «voi» with a plural one, «voi sunteți».",
    "The book adds «dumneata», for one person such as a colleague, with a singular form of the verb: «dumneata ești»."
  ]},

  // verbs
  {id: "present", title: "Present tense", match: ["present(?: tense)?"], def: [
    "The present tense says what happens now or usually happens: «lucrez», I work.",
    "The book says it can also mean the near future: «el merge mâine», he is going tomorrow.",
    "With «de» it can mean something that began earlier and still goes on: «stăm aici de cinci ani»."
  ]},
  {id: "verb-type", title: "Verb type", match: ["(?:first|second|third|fourth|other) types?", "types? of verbs?", "verb types?", "conjugations?"], def: [
    "The book sorts Romanian verbs into four types, also called conjugations, by the ending of the form with «a»: «-a», «-ea», «-e» and «-i».",
    "«a lucra» is of the first type, the most common, «a vedea» of the second, «a merge» of the third and «a dori» of the fourth.",
    "Many verbs of the first type add «-ez»: «lucrez», I work.",
    "In the first type the forms for he and they are the same, «întreabă», and in the other types the forms for I and they are, «văd», «merg», «doresc»."
  ]}
];

module.exports = {terms};
