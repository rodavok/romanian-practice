"use strict";
// Unit 2: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit02.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const ob = (w, pl) => [w, `${w} is a special plural form used before words for “in”, “on” and the like. On its own the plural is ${pl}.`];

const more = {
  "ask:0": [["कैसा", "कैसा asks “what kind of” or “how”: यह कैसा है ? is “What is this like?”."], m("कितना", "how much"), ["कैसी", "कैसी is feminine and asks “what kind of”."]],
  "ask:1": [["कैसी", "कैसी asks “how” or “what kind of”: वह लड़की कैसी है ? is “How is that girl?”."], m("क्यों", "why"), ["कैसा", "कैसा asks “what kind of”, and it is masculine. लड़की is feminine."]],
  "ask:2": [["कैसी", "कैसी is feminine. This is asked of a man."], m("कितने", "how many"), m("क्यों", "why")],
  "ask:3": [m("कितना", "how much"), ["कौन", "कौन asks “who”."], m("क्यों", "why")],
  "ask:4": [["कैसी", "कैसी asks “what kind of”: “What kind of female students are here?”."], ["कौन", "कौन asks “who” or “which”, not “how many”."], ["कैसे", "कैसे is masculine plural and asks “what kind of”."]],
  "ask:5": [["कितनी", "कितनी asks “how much”: “How upset is Sangeeta?”."], ["क्या", "क्या here makes a yes-or-no question: “Is Sangeeta upset?”."], ["कितना", "कितना asks “how much”, and it is masculine. संगीता is a woman."]],
  "ask:6": [["कैसी", "कैसी asks “what kind of”: “What is that thick book like?”."], m("क्यों", "why"), ["कितना", "कितना asks “how much”, and it is masculine. किताब is feminine."]],
  "ask:7": [["कितने", "कितने asks “how many”: “How many shoes are these?”."], ["कौन", "कौन asks “who” or “which”, not “what kind of”."], ["कितना", "कितना asks “how much”, and it is singular. जूते is plural."]],
  "ask:8": [["कितनी", "कितनी asks “how many” or “how much”."], ["कौन", "कौन asks “who” or “which”, not “what kind of”."], ["कितना", "कितना asks “how much”, and it is masculine. चिट्ठी is feminine."]],
  "ask:9": [["क्यों", "क्यों asks “why”: “Why is the dictionary expensive?”."], ["कैसा", "कैसा asks “what kind of”. Before an adjective, “how” is कितना, as in कितना महँगा."], ["कौन", "कौन asks “who”."]],
  "ask:10": [["कैसे", "कैसे asks “what kind of”: “What kind of students are there today?”."], ["कौन", "कौन asks “who” or “which”, not “how many”."], m("क्यों", "why")],
  "ask:11": [["कैसे", "कैसे asks “how”: तुम कैसे हो ? is “How are you?”."], ["कैसी", "कैसी asks “how” and is feminine: “How are you?” to a woman."], m("कितने", "how many")],

  "ag:0": [m("मोटे", "fat", "The sentence needs “tall”, लंबे."), m("छोटे", "small” or “short", "The sentence needs “tall”, लंबे."), m("पतले", "thin", "The sentence needs “tall”, लंबे.")],
  "ag:1": [m("पुरानी", "old", "The sentence needs “new”, नई."), m("छोटी", "small", "The sentence needs “new”, नई."), m("गंदी", "dirty", "The sentence needs “new”, नई.")],
  "ag:2": [m("नए", "new", "The sentence needs “old”, पुराने."), m("गंदे", "dirty", "The sentence needs “old”, पुराने."), m("छोटे", "small", "The sentence needs “old”, पुराने.")],
  "ag:3": [m("मोटे", "fat", "The sentence needs “tall”, लंबे."), m("पतले", "thin", "The sentence needs “tall”, लंबे."), m("छोटे", "small” or “short", "The sentence needs “tall”, लंबे.")],
  "ag:4": [["कौन", "कौन asks “who”: आप कौन हैं ? is “Who are you?”."], m("कितनी", "how many” or “how much"), m("क्यों", "why")],
  "ag:5": [m("बुरी", "bad", "The sentence needs “good”, अच्छी."), m("बड़ी", "big” or “older", "The sentence needs “good”, अच्छी."), m("छोटी", "small” or “younger", "The sentence needs “good”, अच्छी.")],
  "ag:6": [["बेटियाँ", "बेटियाँ means “daughters”, and it is feminine. अच्छे needs a masculine noun."], m("भाई", "brother", "The sentence needs “son”, बेटे."), ["लड़के", "लड़के means “boy” here, not “son”. A son is बेटा, and after तुम the noun takes the plural form बेटे."]],
  "ag:7": [m("बहिनें", "sisters", "The sentence needs “daughters”, बेटियाँ."), m("लड़कियाँ", "girls", "The sentence needs “daughters”, बेटियाँ."), m("छात्राएँ", "female students", "The sentence needs “daughters”, बेटियाँ.")],
  "ag:8": [m("सस्ती", "cheap", "The sentence needs “expensive”, महँगी."), m("पुरानी", "old", "The sentence needs “expensive”, महँगी."), m("मोटी", "thick” or “fat", "The sentence needs “expensive”, महँगी.")],
  "ag:9": [m("महँगा", "expensive", "The sentence needs “cheap”, सस्ता."), m("नया", "new", "The sentence needs “cheap”, सस्ता."), m("पुराना", "old", "The sentence needs “cheap”, सस्ता.")],
  "ag:10": [m("साफ़", "clean", "The sentence needs “dirty”, गंदी."), m("ख़राब", "bad", "The sentence needs “dirty”, गंदी."), m("अच्छी", "good", "The sentence needs “dirty”, गंदी.")],
  "ag:11": [m("नाराज़", "angry", "The sentence needs “happy”, ख़ुश."), m("परेशान", "upset” or “worried", "The sentence needs “happy”, ख़ुश."), m("बीमार", "ill", "The sentence needs “happy”, ख़ुश.")],
  "ag:12": [m("पुराना", "old", "The sentence needs “new”, नया."), m("सस्ता", "cheap", "The sentence needs “new”, नया."), m("अच्छा", "good", "The sentence needs “new”, नया.")],
  "ag:13": [m("साफ़", "clean", "The phrase needs “dirty”, गंदे."), m("नए", "new", "The phrase needs “dirty”, गंदे."), m("पुराने", "old", "The phrase needs “dirty”, गंदे.")],
  "ag:14": [m("नाराज़", "angry", "The sentence needs “strict”, सख़्त."), m("बीमार", "ill", "The sentence needs “strict”, सख़्त."), m("ख़ुश", "happy", "The sentence needs “strict”, सख़्त.")],

  "pl:0": [["छात्र", "छात्र is a masculine noun, “male student”, and its plural is also छात्र."], ob("छात्राओं", "छात्राएँ")],
  "pl:1": [["बेटी", "बेटी is the singular. A feminine noun in -ी makes its plural with -ियाँ."], ob("बेटियों", "बेटियाँ"), ["बेटीयाँ", "Not a word: the -ी shortens before the plural ending, -ियाँ: बेटियाँ."]],
  "pl:2": [["चिट्ठी", "चिट्ठी is the singular. A feminine noun in -ी makes its plural with -ियाँ."], ob("चिट्ठियों", "चिट्ठियाँ"), ["चिट्ठीयाँ", "Not a word: the -ी shortens before the plural ending, -ियाँ: चिट्ठियाँ."]],
  "pl:3": [["चप्पल", "चप्पल is the singular. A feminine noun ending in a consonant adds -ें in the plural."], ob("चप्पलों", "चप्पलें"), ["चप्पलाएँ", "Not a word: -एँ follows nouns in -ा, as in छात्राएँ. चप्पल ends in a consonant, so it adds -ें."]],
  "pl:4": [["बहिन", "बहिन is the singular. A feminine noun ending in a consonant adds -ें in the plural."], ob("बहिनों", "बहिनें"), ["बहिनाएँ", "Not a word: -एँ follows nouns in -ा, as in छात्राएँ. बहिन ends in a consonant, so it adds -ें."]],
  "pl:5": [ob("जूतों", "जूते"), ["जूतें", "Not a word: -ें is a feminine plural ending. जूता is masculine, so -ा changes to -े."], m("चप्पलें", "sandals", "The plural of जूता is जूते.")],
  "pl:6": [["बेटा", "बेटा is the singular. A masculine noun in -ा changes -ा to -े in the plural."], ob("बेटों", "बेटे"), ["बेटें", "Not a word: -ें is a feminine plural ending. बेटा is masculine, so -ा changes to -े."]],
  "pl:7": [ob("भाइयों", "भाई"), ["भाइयाँ", "Not a word: -ियाँ is a feminine plural ending. भाई is masculine and stays भाई."], m("बहिनें", "sisters", "The plural of भाई is भाई.")],
  "pl:8": [ob("अख़बारों", "अख़बार"), ["अख़बारियाँ", "Not a word: -ियाँ is a feminine plural ending. अख़बार is masculine and stays अख़बार."], ["अख़बारा", "Not a word: a masculine noun ending in a consonant does not change in the plural."]],
  "pl:9": [ob("सवालों", "सवाल"), ["सवालियाँ", "Not a word: -ियाँ is a feminine plural ending. सवाल is masculine and stays सवाल."], ["सवाला", "Not a word: a masculine noun ending in a consonant does not change in the plural."]],
  "pl:10": [["“You are a good daughter” or “You are good daughters”", "बेटे is masculine. A daughter is बेटी."], ["“Are you a good son?”", "The sentence ends in a full stop and has no क्या, so it is a statement, not a question."], ["“You are a good brother”", "बेटे means “son” or “sons”. A brother is भाई."]],
  "pl:11": [["only “You are a good son”", "बेटी is feminine, “daughter”. A son is बेटा."], ["“You are a good sister”", "बेटी means “daughter”. A sister is बहिन."], ["“She is a good daughter”", "तुम means “you”, and हो goes with तुम. “She is” would be वह … है."]],

  "mn:0": [["The book is cheap, but the dictionary is expensive.", "शब्दकोश is the dictionary, and it is सस्ता, “cheap”. किताब, the book, is महँगी, “expensive”."], ["The newspaper is cheap, but the book is expensive.", "शब्दकोश means “dictionary”. A newspaper is अख़बार."], ["The dictionary is new, but the book is old.", "सस्ता means “cheap” and महँगी means “expensive”. “New” and “old” are नया and पुराना."]],
  "mn:1": [["How many girls are ill?", "लड़के means “boys”. Girls are लड़कियाँ."], ["Which boys are ill?", "कितने asks “how many”, not “which”."], ["How ill are the boys?", "कितने stands before लड़के, so it asks how many boys, not how ill they are."]],
  "mn:2": [["Nothing is fine at the moment.", "There is no नहीं in the sentence: सब ठीक है is “everything is fine”."], ["Everything is fine here.", "अभी means “now” or “at the moment”. “Here” is यहाँ."], ["Everything was fine a moment ago.", "है is present: “is”, not “was”."]],
  "mn:3": [["The brother is ill and the sister is upset too.", "बीमार means “ill”. Upset is परेशान."], ["The brother and the sister are both well.", "बीमार means “ill”, not “well”."], ["The son is ill and the daughter is ill too.", "भाई means “brother” and बहिन means “sister”."]],
  "mn:4": [["That answer is completely right.", "यह means “this”. “That” is वह."], ["These answers are completely right.", "यह and है are singular: one answer."], ["Is this answer completely right?", "The sentence ends in a full stop and has no क्या, so it is a statement, not a question."]],
  "mn:5": [["Most of the female students are Indian.", "जापानी means “Japanese”. Indian is हिन्दुस्तानी."], ["A few of the female students are Japanese.", "ज़्यादातर means “most”, not “a few”."], ["The female student is Japanese.", "छात्राएँ is plural, and ज़्यादातर means “most of”."]],
  "mn:6": [["Pollution is very bad, but the weather is fine today.", "हवा means “air”. Weather is मौसम."], ["Pollution is not very bad, and the air is clean today.", "There is no नहीं in the sentence: प्रदूषण बहुत ख़राब है means pollution is very bad."], ["Pollution is very bad, but the air is clean now.", "आज means “today”. “Now” is अभी."]],
  "mn:7": [["Who is he, sir?", "आप means “you”, not “he”."], ["How many of you are there, sir?", "कौन asks “who”, not “how many”."], ["Why are you here, sir?", "कौन asks “who”, not “why”. There is no word for “here” in the sentence."]],

  "us:0": [["ऋषि बीमार है भी ।", "भी follows the word it adds to. After the verb it adds to nothing."], ["ऋषि बीमार नहीं है ।", "नहीं makes the sentence negative: “Rishi is not ill”."], ["ऋषि भी ठीक है ।", "ठीक means “fine”: “Rishi is fine too”."]],
  "us:1": [["किताब महँगी भी है ।", "महँगी means “expensive”: “The book is expensive too”."], ["किताब सस्ता भी है ।", "सस्ता is masculine. किताब is feminine, so सस्ती."], ["किताब सस्ती नहीं है ।", "नहीं makes the sentence negative: “The book is not cheap”."]],
  "us:2": [["It means “or”, offering a choice", "“Or” is या. न at the end of a sentence asks the listener to agree."], ["It adds respect, like जी", "Respect comes from जी and from आप. न at the end asks the listener to agree."], ["It means “now”, like अभी", "“Now” is अभी. न at the end of a sentence asks the listener to agree."]],
  "us:3": [["Who is this?", "“Who” is कौन. हाल means “state” or “condition”, so क्या हाल है ? asks how things are."], ["Why are you upset?", "“Why” is क्यों and “upset” is परेशान. हाल means “state” or “condition”."], ["How much is it?", "“How much” is कितना. हाल means “state” or “condition”, so क्या हाल है ? asks how things are."]],
  "us:4": [["नमस्कार", "नमस्कार is a formal greeting, “hello”."], ["जी", "जी adds respect after a name, or with हाँ and नहीं. It does not mean “please”."]],
  "us:5": [["नमस्ते", "नमस्ते is the everyday greeting. The book gives नमस्कार as the more formal one."], m("शुक्रिया", "thank you", "It is not a greeting."), m("कृपया", "please", "It is not a greeting.")],
  "us:6": [["It makes the sentence negative", "A negative sentence uses नहीं. लोग makes clear that several people are meant."], ["It means “all”, like सब", "“All” is सब. लोग only makes clear that several people are meant."], ["It shows that the people are all men", "लोग means “people”: men, women or a mixed group."]],
  "us:7": [["one woman, or a group of women", "Said to women, the adjective is feminine: आप कैसी हैं ?"], ["only one man", "आप takes plural agreement, so कैसे fits one man or a group."], ["anyone at all, man or woman", "A woman is asked आप कैसी हैं ? with the feminine कैसी."]],
  "us:8": [["It's not fine", "“Not fine” is ठीक नहीं. मालूम means “known”, so मालूम नहीं is “I don't know”."], ["Not now", "“Now” is अभी. मालूम means “known”, so मालूम नहीं is “I don't know”."], ["Not very much", "“Very” is बहुत. मालूम means “known”, so मालूम नहीं is “I don't know”."]],
  "us:9": [["It means “Sharma's daughter”", "जी after a name adds respect. It says nothing about family."], ["It means the whole Sharma family", "जी does not make a name plural. It adds respect."], ["It turns the name into a question: “Sharma?”", "A question uses क्या or a rising voice. जी after a name adds respect."]]
};

const fake = {
  "बेटीयाँ": "beṭīyā̃", "चिट्ठीयाँ": "ciṭṭhīyā̃", "चप्पलाएँ": "cappalāẽ", "बहिनाएँ": "bahināẽ", "जूतें": "jūtẽ", "बेटें": "beṭẽ",
  "भाइयाँ": "bhāiyā̃", "अख़बारियाँ": "akhbāriyā̃", "अख़बारा": "akhbārā", "सवालियाँ": "savāliyā̃", "सवाला": "savālā"
};
const later = {
  "बेटियों": "beṭiyõ", "चिट्ठियों": "ciṭṭhiyõ", "चप्पलों": "cappalõ", "बहिनों": "bahinõ", "जूतों": "jūtõ", "बेटों": "beṭõ",
  "भाइयों": "bhāiyõ", "अख़बारों": "akhbārõ", "सवालों": "savālõ", "छात्राओं": "chātrāõ", "पतले": "patle"
};

module.exports = {more, fake, later, few: []};
