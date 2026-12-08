"use strict";
// Glossary of grammar terms, read by tools/words.js (which writes it into content/words.json). The app
// unlocks a term the first time an explanation shown after an answer uses it, and links the term wherever
// explanations, word pages and rule pages mention it. The special rules (content/authoring/rules.js) sit in
// the glossary too, unlocked when one of their words comes up in an answered question or their page is opened.
//
// A term:
//   id     stable id (stored in progress when unlocked, so never rename one).
//   title  the name shown.
//   match  regular expressions (source text, matched case-insensitively on whole words) for how explanations
//          write it. A longer term wins over a shorter one inside it (“conjunctive participle” over “participle”).
//   def    the definition, one sentence per entry: "text", or [unit, "text"] for a sentence that only opens later.
//   rules  optional: ids of rule pages to list under it.
// The term's unit is the first unit whose items' questions or explanations match it (tools/words.js works it out,
// and fails if none does). Hindi in a sentence must be taught by the unit of that sentence.
// Sentences follow the rules for explanations (CLAUDE.md): each stands alone and ends with a full stop.

const terms = [
  // words and their kinds
  {id: "noun", title: "Noun", match: ["nouns?"], def: [
    "A noun names a person, place or thing, such as लड़का, a boy, or कमरा, a room.",
    "Every Hindi noun is masculine or feminine."
  ]},
  {id: "pronoun", title: "Pronoun", match: ["pronouns?"], def: [
    "A pronoun stands in for a noun: मैं, I, वह, he, she or that, आप, you.",
    "Hindi has three words for “you”, which differ in how close or polite you are."
  ]},
  {id: "adjective", title: "Adjective", match: ["adjectives?"], def: [
    "An adjective describes a noun, such as बड़ा, big, or अच्छा, good.",
    "Adjectives ending in -ा change their ending to agree with the noun: बड़ा, बड़ी, बड़े.",
    "Other adjectives, such as लाल, red, never change."
  ], rules: ["invariable-adjectives"]},
  {id: "invariable", title: "Invariable", match: ["invariable"], def: [
    "An invariable word has one form only, whatever it goes with.",
    "लाल, red, is an invariable adjective: लाल कमरा, लाल किताब."
  ], rules: ["invariable-adjectives"]},
  {id: "adverb", title: "Adverb", match: ["adverbs?", "adverbial"], def: [
    "An adverb says how, when or where something happens, such as यहाँ, here, or बहुत, very."
  ]},
  {id: "gender", title: "Gender", match: ["gender"], def: [
    "Every Hindi noun is either masculine or feminine, even nouns for things.",
    "Gender belongs to the word, so learn it with the word: कमरा is masculine, किताब is feminine.",
    "Adjectives and verbs change to match the gender of the noun they go with."
  ], rules: ["gender-ending"]},
  {id: "singular", title: "Singular", match: ["singular"], def: [
    "Singular means one: लड़का, a boy."
  ]},
  {id: "plural", title: "Plural", match: ["plurals?"], def: [
    "Plural means more than one: लड़के, boys.",
    "Masculine nouns in -ा change it to -े, and feminine nouns in -ी add -ियाँ: लड़की, लड़कियाँ.",
    "The plural is also used to be polite about one person, as with आप."
  ], rules: ["unchanging-relatives", "iya-feminine"]},
  {id: "ending", title: "Ending", match: ["endings?"], def: [
    "An ending is the last part of a word, which changes to show gender, number or case.",
    "In बड़ा, बड़ी and बड़े only the ending changes, and the rest of the word stays the same."
  ]},
  {id: "nasal", title: "Nasal vowel", match: ["nasal(?:ised|ized)?", "nasality"], def: [
    "A nasal vowel is said partly through the nose, like the vowel in French “bon”.",
    "Hindi marks it with a dot or a moon-and-dot above the letter, as at the end of हैं.",
    "In romanisation it is a tilde over the vowel: haĩ."
  ]},
  {id: "honorific", title: "Honorific plural", match: ["honorific(?: plural)?", "plural of respect"], def: [
    "Hindi uses plural forms to show respect to one person.",
    "आप takes plural verbs even when it means one person, and so does a respected person such as a parent."
  ]},

  // sentences
  {id: "subject", title: "Subject", match: ["subjects?"], def: [
    "The subject is who or what the sentence is about, usually the one doing something.",
    "In लड़का बड़ा है, “the boy is big”, लड़का is the subject.",
    "Hindi usually puts the subject first and the verb last."
  ]},
  {id: "object", title: "Object", match: ["(?:direct |indirect )?objects?"], def: [
    "The object is the person or thing a verb acts on, such as the book in “I read the book”.",
    "In Hindi it comes before the verb."
  ]},
  {id: "verb", title: "Verb", match: ["verbs?"], def: [
    "A verb says what happens or what is, such as है, is.",
    "A Hindi verb usually comes at the end of the sentence."
  ]},
  {id: "agreement", title: "Agreement", match: ["agree(?:s|d|ing|ment)?"], def: [
    "A word agrees with another when it changes its ending to match that word's gender and number.",
    "बड़ा agrees with its noun: बड़ा कमरा, बड़ी किताब, बड़े कमरे."
  ]},
  {id: "clause", title: "Clause", match: ["clauses?"], def: [
    "A clause is a part of a sentence with its own verb.",
    "“I know that he is here” has two clauses, joined by “that”."
  ]},
  {id: "tense", title: "Tense", match: ["tenses?"], def: [
    "Tense is the time a verb places things in, such as present, past or future.",
    "है, is, is present.", [4, "था, was, is past."]
  ]},

  // cases and postpositions
  {id: "postposition", title: "Postposition", match: ["postpositions?"], def: [
    "A postposition does the job of an English preposition such as “in” or “on”, but comes after the noun.",
    "कमरे में means “in the room”: में, in, follows कमरे.",
    "A noun before a postposition takes its oblique form."
  ]},
  {id: "compound-postposition", title: "Compound postposition", match: ["compound postpositions?"], def: [
    "A compound postposition is made of two words, usually के or की and another word.",
    "के साथ means “with” and के बाद means “after”: कमरे के बाद.",
    "The noun before it takes the oblique, as before any postposition."
  ]},
  {id: "direct", title: "Direct case", match: ["direct (?:case|forms?|plural|singular)"], def: [
    "The direct case is the ordinary form of a noun, used when no postposition follows it.",
    "लड़का and लड़के are direct forms: लड़के बड़े हैं, “the boys are big”."
  ]},
  {id: "oblique", title: "Oblique case", match: ["oblique"], def: [
    "The oblique case is the form a noun, pronoun or adjective takes before a postposition such as में, in.",
    "A masculine noun in -ा changes it to -े in the singular: कमरा, कमरे में, “in the room”.",
    "In the plural, nouns of both genders usually end in -ों: कमरों में, “in the rooms”.",
    "Many nouns look the same in the direct and oblique singular, such as किताब."
  ]},
  {id: "possessive", title: "Possessive", match: ["possessives?", "possession"], def: [
    "A possessive shows whose something is, like “my” or “the boy's”.",
    "Possessives such as मेरा, my, change like adjectives to agree with the thing owned: मेरा कमरा, मेरी किताब."
  ]},
  {id: "vocative", title: "Vocative", match: ["vocatives?"], def: [
    "The vocative is the form used when calling or addressing someone directly, as in “Hey, boys!”."
  ]},

  // verb forms
  {id: "infinitive", title: "Infinitive", match: ["infinitives?"], def: [
    "The infinitive is the dictionary form of a verb, ending in -ना: जाना, to go.",
    "It can also be used as a noun: पढ़ना, reading."
  ]},
  {id: "stem", title: "Stem", match: ["stems?"], def: [
    "The stem is the infinitive without -ना: the stem of जाना, to go, is जा.",
    "Most other verb forms are made by adding endings to the stem."
  ]},
  {id: "command", title: "Command (imperative)", match: ["commands?", "imperatives?"], def: [
    "A command tells someone to do something.",
    "Each word for “you” has its own command form: जा, जाओ and जाइए all mean “go”."
  ], rules: ["irregular-commands"]},
  {id: "auxiliary", title: "Auxiliary", match: ["auxiliar(?:y|ies)"], def: [
    "An auxiliary is a helping verb that adds tense to another verb, as “is” does in “he is going”.",
    "Forms of होना such as है and था are the usual auxiliaries."
  ]},
  {id: "imperfective", title: "Imperfective", match: ["imperfectives?"], def: [
    "The imperfective is the verb form in -ता, -ती or -ते, as in जाता, which shows something done regularly or in general.",
    "With है it makes the present: वह जाता है, “he goes”."
  ]},
  {id: "continuous", title: "Continuous", match: ["continuous"], def: [
    "The continuous shows something going on at the time: “is reading”, “was reading”.",
    [8, "It is made with the stem and रहा, as in वह पढ़ रहा है, “he is reading”."]
  ]},
  {id: "habitual", title: "Habitual", match: ["habitual(?:ly)?"], def: [
    "Habitual means done regularly, as a habit, like “he goes every day”."
  ]},
  {id: "future", title: "Future", match: ["future tense", "futures?"], def: [
    "The future says what will happen.", [9, "It is made with the endings -गा/-गी/-गे, as in होगा, “will be”."]
  ], rules: ["irregular-futures"]},
  {id: "subjunctive", title: "Subjunctive", match: ["subjunctives?"], def: [
    "The subjunctive is the verb form for what may happen or should happen, such as जाए, “may go”.",
    "It is used for suggestions, wishes and possibilities."
  ]},
  {id: "perfective", title: "Perfective", match: ["perfectives?"], def: [
    "The perfective is the verb form for a completed action.",
    [11, "गया, went, and किया, did, are perfectives."],
    [11, "With a transitive verb the subject usually takes ने in the perfective."]
  ], rules: ["irregular-perfectives", "y-perfectives", "no-ne", "pronoun-ne"]},
  {id: "participle", title: "Participle", match: ["participles?"], def: [
    "A participle is a verb form that can work like an adjective and agree like one.",
    "The imperfective participle ends in -ता and the perfective participle often ends in -ा."
  ]},
  {id: "conjunctive-participle", title: "Conjunctive participle", match: ["conjunctive participles?"], def: [
    "The conjunctive participle is the stem with -कर or -के, meaning “having done”.",
    "करके means “having done”, and the sentence's main verb follows it."
  ]},
  {id: "transitive", title: "Transitive", match: ["transitive", "transitivity"], def: [
    "A transitive verb can take an object: खाना, to eat something.",
    [11, "Whether a verb is transitive matters in the perfective, because most transitive verbs take ने there."]
  ], rules: ["no-ne"]},
  {id: "intransitive", title: "Intransitive", match: ["intransitive"], def: [
    "An intransitive verb takes no object: जाना, to go, and आना, to come.",
    [11, "In the perfective its subject does not take ने."]
  ]},
  {id: "passive", title: "Passive", match: ["passives?"], def: [
    "In the passive the thing acted on becomes the subject: “the letter was written”.",
    "Hindi makes it with the perfective and a form of जाना."
  ]},
  {id: "compound-verb", title: "Compound verb", match: ["compound verbs?"], def: [
    "A compound verb is a stem followed by a second verb, such as जाना or लेना, which adds a shade of meaning, often of completion.",
    "The second verb takes the endings, and the stem stays the same."
  ]},
  {id: "conjunct-verb", title: "Conjunct verb", match: ["conjunct verbs?"], def: [
    "A conjunct verb is a noun or adjective with a verb such as करना or होना, which together mean one thing.",
    "The noun or adjective carries the meaning and the verb takes the endings."
  ], rules: ["ka-ki-conjuncts"]},
  {id: "causative", title: "Causative", match: ["causatives?"], def: [
    "A causative verb means making someone else do something.",
    "करवाना means “to have something done”, from करना, to do."
  ], rules: ["va-causatives"]}
];

module.exports = {terms};
