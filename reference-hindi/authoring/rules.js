"use strict";
// Rule pages, read by tools/words.js (which writes them into content/words.json). A rule page explains one
// special rule or case, says why it is that way where that can be said with confidence, and lists the words it
// covers. Each word page links to the rules that list it.
//
// A rule:
//   id       stable id (used in links).
//   grammar  the ledger grammar id it belongs to. The rule opens with that unit.
//   title    a short name.
//   rule     the explanation, one sentence per entry: "text", or [unit, "text"] for a sentence that only opens later.
//   why      optional, the same shape: why the rule exists. In my own words. Each one is listed in PROGRESS.md for review.
//   kinds    optional: kind ids (tools/words.js KINDS) of the forms to show for each word, such as the perfective.
//   members  the words: an array, or a function of the word table (see ctx in tools/words.js) returning one.
//            A member is "headword" or [headword, unit, note]. Its unit defaults to the later of the rule's and the word's.
// Every Hindi word in the text must be taught by the unit of its sentence; every member must be a headword.
// Sentences follow the rules for explanations (CLAUDE.md): each stands alone and ends with a full stop.

const rules = [
  {
    id: "gender-ending", grammar: "gender", title: "Gender against the ending",
    rule: [
      "Many masculine nouns end in -ा and many feminine nouns end in -ी, but the ending is only a guide.",
      "The words here have the ending usually found with the other gender.",
      "Learn each noun with its gender, because adjectives and verbs agree with it."
    ],
    why: [
      "Gender belongs to the word, not to its sound, and a word usually keeps the gender of the word it comes from.",
      "A noun for a person follows the person's sex whatever its ending, as with आदमी, a man."
    ],
    // विद्यार्थी and पड़ोसी are masculine or feminine in the book (recorded as m), so they are left out
    members: ctx => ctx.nouns.filter(n => !n.name && !/\s/.test(n.hi) && !["विद्यार्थी", "पड़ोसी"].includes(n.hi) && ((n.g === "m" && /[ीई]$/.test(n.hi)) || (n.g === "f" && /ा$/.test(n.hi) && !/िया$/.test(n.hi))))
      .map(n => [n.hi, n.u, n.g === "m" ? "masculine, ending in -ी" : "feminine, ending in -ा"])
  },
  {
    id: "unchanging-relatives", grammar: "plural-direct", title: "Masculine relatives in -ा that never change",
    rule: [
      "Masculine nouns ending in -ा usually change it to -े in the plural, as in लड़का, लड़के.",
      "A few masculine words for relatives that end in -ा never change: पिता is the same in the singular and the plural.",
      [3, "They do not change before a postposition either."]
    ],
    why: [
      "In लड़का the -ा is an ending that can change, but in पिता it is part of the word itself, which goes back to Sanskrit.",
      "Some other family words ending in -ा behave the same way."
    ],
    members: ["पिता", "पापा", "चाचा", "दादा"]
  },
  {
    id: "iya-feminine", grammar: "plural-direct", title: "Feminine nouns in -िया",
    rule: [
      "Feminine nouns ending in -ी make their plural in -ियाँ, as in लड़कियाँ.",
      "A feminine noun that already ends in -िया only adds the nasal: चिड़िया, चिड़ियाँ.",
      [3, "Before a postposition the plural ends in -ियों, as in चिड़ियों."]
    ],
    why: ["The -ियाँ of the plural is already there in the word, so only the nasal is left to add."],
    kinds: ["n-pl", "n-oblpl"],
    members: ctx => ctx.nouns.filter(n => n.g === "f" && !n.name && /िया$/.test(n.hi)).map(n => n.hi)
  },
  {
    id: "invariable-adjectives", grammar: "adj-agree", title: "Adjectives that never change",
    rule: [
      "Adjectives ending in -ा change for gender and number: बड़ा, बड़े, बड़ी.",
      "Adjectives with any other ending, such as लाल, never change.",
      [14, "A few adjectives end in -ा and still never change, such as बढ़िया."]
    ],
    why: ["The changing -ा, -े, -ी endings are the same as the endings of nouns such as लड़का and लड़की, so an adjective without them has nothing to change."],
    members: ctx => ctx.adjectives.filter(a => !/\s/.test(a.hi) && (a.invariable || !/(ा|ाँ)$/.test(a.hi)))
      .map(a => a.invariable && /ा$/.test(a.hi) ? [a.hi, a.u, "ends in -ा but never changes"] : a.hi)
  },
  {
    id: "irregular-commands", grammar: "imperative-irregular", title: "Irregular commands",
    rule: [
      "करना, लेना, देना and पीना have irregular आप commands: कीजिए, लीजिए, दीजिए, पीजिए.",
      "लेना and देना also have irregular तुम commands: लो, दो.",
      "पीना makes its तुम command with -यो: पियो."
    ],
    why: ["The verbs used most often are the likeliest to keep old or shortened forms, because they are learnt by ear rather than by rule."],
    kinds: ["imp-tum", "imp-ap", "imp-apg"],
    members: ctx => ctx.irregularIn("imp-")
  },
  {
    id: "irregular-futures", grammar: "future-irregular", title: "Irregular futures",
    rule: [
      "होना, लेना and देना have short futures: होगा, लूँगा, दूँगा, देगा.",
      "They are the regular endings with the stem's vowel and the ending's vowel run together.",
      "Stems ending in -ी or -ू shorten the vowel before the ending."
    ],
    why: ["Two vowels side by side tend to merge in everyday speech, and these common verbs have the merged forms as standard, as le + ū̃gā becoming lū̃gā."],
    kinds: ["fut-1m", "fut-1f", "fut-3m", "fut-3f", "fut-tumm", "fut-tumf", "fut-plm", "fut-plf"],
    members: ctx => ctx.irregularIn("fut-")
  },
  {
    id: "irregular-perfectives", grammar: "irregular-perfectives", title: "Irregular perfectives",
    rule: [
      "करना, लेना, देना and पीना make their perfective with a short i: किया, लिया, दिया, पिया.",
      "जाना has a different stem altogether: गया.",
      "होना has हुआ, हुए, हुई, हुईं.",
      "Verbs made with these, such as बंद करना, use the same forms."
    ],
    why: [
      "गया goes back to an old word for “gone” from a different root from the stem jā-, which is why it looks so different.",
      "किया comes from an older form with a short i, and लिया, दिया and पिया are made the same way."
    ],
    kinds: ["perf-ms", "perf-mp", "perf-f", "perf-fp"],
    members: ctx => [...new Set([...ctx.irregularIn("perf-"), "पीना"])]
  },
  {
    id: "y-perfectives", grammar: "perfective-participle", title: "-य- in the perfective",
    rule: [
      "When a verb stem ends in a vowel, -य- comes before the masculine singular ending: आया, लाया, रोया.",
      "In the other forms the -य- is optional, so आए and आई are also spelt with -य-."
    ],
    why: ["The -य- keeps two vowels apart, so each is heard as its own syllable."],
    kinds: ["perf-ms", "perf-mp", "perf-f", "perf-fp"],
    members: ctx => ctx.verbs.filter(v => !/\s/.test(v) && /[ाोूीआओऊई]ना$/.test(v) && !ctx.irregularIn("perf-").includes(v) && v !== "पीना" && ctx.hasKind(v, "perf-ms"))
  },
  {
    id: "no-ne", grammar: "ne-exceptions", title: "Verbs that don't take ने",
    rule: [
      "Most transitive verbs take ने in the perfective, but these don't.",
      "लाना is transitive but never takes ने, and agrees with its subject like आना.",
      "समझना takes ने only when an object is expressed.",
      [12, "सकना, पाना and चुकना never take ने, whatever verb they follow."],
      [12, "In a compound verb ने comes only when both verbs take it: खा लिया takes ने, खा गया does not."],
      [16, "दिखाई देना and सुनाई देना do not take ने."]
    ],
    why: [
      "लाना began as ले आना, “take and come”, and आना never takes ने.",
      [12, "A compound verb with आना or जाना as its second verb follows आना or जाना."]
    ],
    members: [["लाना"], ["समझना", 11, "ने only with an expressed object"], ["सकना"], ["पाना", 12, "after a stem, “manage to”"], ["चुकना"],
      ["ले आना"], ["ले जाना"], ["दिखाई देना", 16], ["सुनाई देना", 16]]
  },
  {
    id: "ko-subject", grammar: "ko-construction", title: "The person with को",
    rule: [
      "In some expressions the person takes को and the thing is the subject, so the verb agrees with the thing.",
      "मालूम “known” and पसंद “liked” work this way: what is known or liked is the subject.",
      [7, "चाहिए “is needed” works this way, and the thing needed is the subject."],
      [11, "In मज़ा आना and नींद आना the verb agrees with the noun."],
      [13, "मिलना “be got” and लगना “strike, seem” work this way: मुझे चिट्ठी मिली."],
      [16, "याद आना “come to mind” works this way too."]
    ],
    why: ["Hindi often puts feelings, needs and knowledge as things that come to a person rather than things the person does, as in “the book is pleasing to me” for “I like the book”."],
    members: [["मालूम"], ["पसंद"], ["चाहिए", 7], ["पता होना"], ["मज़ा आना", 11], ["नींद आना", 11], ["आनंद आना", 11], ["मिलना", 13, "“be got, be available”"],
      ["लगना", 13, "“strike, seem”"], ["भूख लगना"], ["प्यास लगना"], ["पड़ना", 13, "with an infinitive, “have to”"], ["याद आना"], ["याद होना"], ["दिखाई देना"], ["सुनाई देना"]]
  },
  {
    id: "pronoun-ko", grammar: "pronoun-ko-short", title: "Short forms with को",
    rule: [
      "Most pronouns have a one-word short form for pronoun + को, such as मुझे, तुम्हें, उसे, हमें.",
      "The short form means the same as the pronoun with को.",
      "आप has no short form: आप को."
    ],
    kinds: ["pr-ko", "pr-kopl", "pr-ko-full"],
    members: ctx => ctx.pronounsWith(["pr-ko", "pr-kopl", "pr-ko-full"])
  },
  {
    id: "pronoun-ne", grammar: "ne-pronouns", title: "Pronouns with ने",
    rule: [
      "Pronouns are written as one word with ने.",
      "मैं, हम, तुम and आप add ने to the direct form: मैंने, हमने, तुमने, आपने.",
      "The other pronouns add it to the oblique: इसने, उसने, किसने.",
      "Their plurals take a special form, इन्होंने, उन्होंने, किन्होंने, before ने."
    ],
    kinds: ["pr-ne"],
    members: ctx => ctx.pronounsWith(["pr-ne"])
  },
  {
    id: "ka-ki-conjuncts", grammar: "conjunct-verbs-2", title: "Conjunct verbs with का or की",
    rule: [
      "Some conjunct verbs are a noun + करना whose object is linked with का or की.",
      "का or की agrees with the noun inside the verb, not with the object: का इंतज़ार करना because इंतज़ार is masculine, की मदद करना because मदद is feminine.",
      "With ने the verb agrees with that noun too."
    ],
    why: ["The object is the owner of the noun: की मदद करना is “to do the help of” someone, so the possessive agrees with the help."],
    members: ctx => ctx.heads.filter(h => /^(का|की) \S+ करना$/.test(h)).map(h => { const n = ctx.genderOf(h.split(" ")[1]); return n ? [h, null, `${n === "m" ? "masculine" : "feminine"} ${h.split(" ")[1]}`] : h; })
  },
  {
    id: "va-causatives", grammar: "causatives", title: "Causatives in -वा-",
    rule: [
      "Adding -वा- to a stem makes a verb meaning “to get something done by someone”: लिखना, लिखवाना.",
      "The person who does the work takes से."
    ],
    why: ["Each step adds one more person to the action: the one who has it done stands behind the one who does it."],
    members: ctx => ctx.verbs.filter(v => /वाना$/.test(v) && !/\s/.test(v) && v !== "गँवाना") // गँवाना “to lose” is not a causative
  }
];

module.exports = {rules};
