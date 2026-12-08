"use strict";
// Unit 1: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit01.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const ob = (w, pl) => [w, `${w} is a special plural form used before words for “in”, “on” and the like. On its own the plural is ${pl}.`];
const was = (w, en) => [w, `${w} means “was” or “were”: “${en}”. The sentence says what is true now.`];
const will = (w, en) => [w, `${w} means “will be”: “${en}”. The sentence says what is true now.`];
const not = (w, why) => [w, `Not a word: ${why}`];

const more = {
  "be:0": [was("था", "I was American"), will("हूँगा", "I will be American")],
  "be:1": [was("थे", "Were you OK?"), will("होगे", "Will you be OK?")],
  "be:2": [was("था", "This room was clean"), will("होगा", "This room will be clean")],
  "be:3": [was("थे", "We were Panjabi"), will("होंगे", "We will be Panjabi")],
  "be:4": [was("थे", "Were you German?"), will("होंगे", "Will you be German?")],
  "be:5": [was("थे", "Those boys were Russian"), will("होंगे", "Those boys will be Russian")],
  "be:6": [was("थी", "You were a good girl"), will("होगी", "You will be a good girl")],
  "be:7": [was("थीं", "Both chairs were old"), will("होंगी", "Both chairs will be old")],
  "be:8": [was("थी", "That car was white"), will("होगी", "That car will be white")],
  "be:9": [was("थे", "Were you two Gujarati?"), will("होगे", "Will you two be Gujarati?")],
  "be:10": [was("थीं", "Grandmother was very nice"), will("होंगी", "Grandmother will be very nice")],
  "be:11": [was("था", "I was not Russian"), will("हूँगा", "I will not be Russian")],

  "pl:0": [ob("लड़कों", "लड़के"), not("लड़कें", "-ें is a feminine plural ending. लड़का is masculine, so -ा changes to -े.")],
  "pl:1": [ob("कमरों", "कमरे"), not("कमरियाँ", "-ियाँ is a feminine plural ending. कमरा is masculine, so -ा changes to -े.")],
  "pl:2": [ob("मकानों", "मकान"), not("मकाना", "a masculine noun ending in a consonant does not change in the plural.")],
  "pl:3": [ob("आदमियों", "आदमी"), m("लोग", "people", "The plural of आदमी is आदमी.")],
  "pl:4": [ob("लड़कियों", "लड़कियाँ"), not("लड़कीयाँ", "the -ी shortens before the plural ending, -ियाँ: लड़कियाँ.")],
  "pl:5": [ob("मेज़ों", "मेज़ें"), not("मेज़ाएँ", "-एँ follows nouns in -ा, as in माताएँ. मेज़ ends in a consonant, so it adds -ें.")],
  "pl:6": [ob("कुरसियों", "कुरसियाँ"), not("कुरसीयाँ", "the -ी shortens before the plural ending, -ियाँ: कुरसियाँ.")],
  "pl:7": [ob("पंखों", "पंखे"), not("पंखें", "-ें is a feminine plural ending. पंखा is masculine, so -ा changes to -े.")],
  "pl:8": [ob("माताओं", "माताएँ"), not("मातें", "a feminine noun in -ा keeps the -ा and adds -एँ: माताएँ.")],
  "pl:9": [ob("पिताओं", "पिता"), m("माताएँ", "mothers", "The plural of पिता is पिता.")],
  "pl:10": [ob("चिड़ियों", "चिड़ियाँ"), not("चिड़ियें", "a feminine noun in -िया adds only the nasal sign: चिड़ियाँ.")],
  "pl:11": [ob("साइकिलों", "साइकिलें"), not("साइकिलाएँ", "-एँ follows nouns in -ा, as in माताएँ. साइकिल ends in a consonant, so it adds -ें.")],

  "adj:0": [m("छोटा", "small", "The phrase needs “big”, बड़ा."), m("पुराना", "old", "The phrase needs “big”, बड़ा."), m("अच्छा", "good", "The phrase needs “big”, बड़ा.")],
  "adj:1": [m("बड़ी", "big", "The phrase needs “small”, छोटी."), m("अच्छी", "good", "The phrase needs “small”, छोटी."), m("सुन्दर", "beautiful", "The phrase needs “small”, छोटी.")],
  "adj:2": [m("बड़े", "big", "The phrase needs “other”, दूसरे."), m("छोटे", "small", "The phrase needs “other”, दूसरे."), m("पुराने", "old", "The phrase needs “other”, दूसरे.")],
  "adj:3": [m("छोटी", "small", "The phrase needs “old”, पुरानी."), m("बड़ी", "big", "The phrase needs “old”, पुरानी."), m("साफ़", "clean", "The phrase needs “old”, पुरानी.")],
  "adj:4": [m("लाल", "red", "The phrase needs “old”, पुरानी."), m("अच्छी", "good", "The phrase needs “old”, पुरानी."), m("छोटी", "small", "The phrase needs “old”, पुरानी.")],
  "adj:5": [m("बड़े", "big", "The phrase needs “good”, अच्छे."), m("छोटे", "small", "The phrase needs “good”, अच्छे."), m("बूढ़े", "elderly", "The phrase needs “good”, अच्छे.")],
  "adj:6": [m("छोटे", "small", "The phrase needs “big”, बड़े."), m("पुराने", "old", "The phrase needs “big”, बड़े."), m("अच्छे", "good", "The phrase needs “big”, बड़े.")],
  "adj:7": [m("सफ़ेद", "white", "The phrase needs “red”, लाल."), m("पुरानी", "old", "The phrase needs “red”, लाल.")],
  "adj:8": [m("साफ़", "clean", "The phrase needs “empty”, ख़ाली."), m("हवादार", "airy", "The phrase needs “empty”, ख़ाली."), m("बड़े", "big", "The phrase needs “empty”, ख़ाली.")],
  "adj:9": [["पुराना", "पुराना means “old”, but the book keeps it for things. An old person is बूढ़ा."], m("छोटा", "small", "The phrase needs “elderly”, बूढ़ा."), m("अच्छा", "good", "The phrase needs “elderly”, बूढ़ा.")],
  "adj:10": [["पुरानी", "पुरानी means “old”, but the book keeps it for things. An old person is बूढ़ा or बूढ़ी."], m("अच्छी", "good", "The phrase needs “elderly”, बूढ़ी."), m("छोटी", "small", "The phrase needs “elderly”, बूढ़ी.")],
  "adj:11": [m("लाल", "red", "The phrase needs “white”, सफ़ेद."), m("पुरानी", "old", "The phrase needs “white”, सफ़ेद.")],

  "us:0": [["ये", "ये is “he”, “she” or “these”, not “you”. You speak to her with आप."], ["वह", "वह is “he”, “she” or “that”, not “you”."], ["हम", "हम means “we”, not “you”."]],
  "us:1": [["हम", "हम takes हैं, as in हम पंजाबी हैं."], ["तू", "तू takes है, as in तू अच्छी लड़की है."]],
  "us:2": [["your friend's grandmother", "An elder gets आप. तू is only for a small child or someone very close."], ["a stranger in the street", "A stranger gets आप. तू is only for a small child or someone very close."]],
  "us:3": [["वे हिन्दुस्तानी हैं", "वे is respectful too, but it points to someone farther away. Your teacher is beside you, so ये."], ["आप हिन्दुस्तानी हैं", "आप means “you”: “You are Indian”."]],
  "us:4": [["Singular versus plural: “this” and “these”", "यह and वह are both singular. Their plurals are ये and वे."], ["Speaker versus listener", "The speaker is मैं and the listener तुम or आप. यह is near and वह is far."]],
  "us:5": [["These cars are red.", "यह and है are singular: one car."], ["This car is not red.", "There is no नहीं in the sentence."]],
  "us:6": [["This is a white car.", "लाल means “red”. White is सफ़ेद."], ["Is this a red car?", "The sentence ends in a full stop and has no क्या, so it is a statement, not a question."]],
  "us:7": [["Change तुम to आप", "आप makes it polite, not a question. Put क्या at the start."], ["Put नहीं at the end", "नहीं makes a sentence negative, and it goes before the verb. Put क्या at the start."]],
  "us:8": [["Just after the subject, before everything else", "नहीं goes just before the verb, which comes last: मैं रूसी नहीं हूँ."], ["Between an adjective and its noun", "नहीं goes just before the verb, not inside a phrase like बड़ा कमरा."]],
  "us:9": [ob("दरवाज़ों", "दरवाज़े"), not("दरवाज़ें", "-ें is a feminine plural ending. दरवाज़ा is masculine, so -ा changes to -े.")],
  "us:10": [ob("किताबों", "किताबें"), not("किताबाएँ", "-एँ follows nouns in -ा, as in माताएँ. किताब ends in a consonant, so it adds -ें.")],
  "us:11": [["I'm neither American nor Russian.", "रूसी हूँ says “I am Russian”."], ["We're not American, we're Russian.", "मैं means “I”. “We” is हम."]]
};

const fake = {
  "लड़कें": "laṛkẽ", "कमरियाँ": "kamriyā̃", "मकाना": "makānā", "लड़कीयाँ": "laṛkīyā̃", "मेज़ाएँ": "mezāẽ", "कुरसीयाँ": "kursīyā̃",
  "पंखें": "pankhẽ", "मातें": "mātẽ", "चिड़ियें": "ciṛiyẽ", "साइकिलाएँ": "sāikilāẽ", "दरवाज़ें": "darvāzẽ", "किताबाएँ": "kitābāẽ"
};
const later = {
  "लड़कों": "laṛkõ", "कमरों": "kamrõ", "मकानों": "makānõ", "आदमियों": "ādmiyõ", "लड़कियों": "laṛkiyõ", "मेज़ों": "mezõ",
  "कुरसियों": "kursiyõ", "पंखों": "pankhõ", "माताओं": "mātāõ", "पिताओं": "pitāõ", "चिड़ियों": "ciṛiyõ", "साइकिलों": "sāikilõ",
  "दरवाज़ों": "darvāzõ", "किताबों": "kitābõ", "हूँगा": "hū̃gā", "होगे": "hoge", "होगा": "hogā", "होंगे": "hõge", "होगी": "hogī",
  "होंगी": "hõgī", "था": "thā", "थे": "the", "थी": "thī", "थीं": "thī̃"
};

module.exports = {more, fake, later, few: []};
