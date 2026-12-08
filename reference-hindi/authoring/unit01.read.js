"use strict";
// Unit 1: reading passages and their questions, composed from forms taught by the end of Unit 1 (present of होना,
// adjectives, यह/वह; no postpositions, no possessives, no names). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  people: {title: "Who is who?", hi: [
    "यह आदमी जर्मन है और वह आदमी रूसी है ।",
    "जर्मन आदमी बहुत बूढ़ा है, लेकिन रूसी आदमी बूढ़ा नहीं है ।",
    "ये दो लड़कियाँ जापानी हैं ।",
    "एक लड़की बहुत छोटी है, लेकिन दूसरी लड़की काफ़ी बड़ी है ।",
    "वे लड़के अमरीकन नहीं हैं, अँग्रेज़ हैं ।",
    "दोनों लड़के बहुत अच्छे हैं ।"]},
  house: {title: "An old house", hi: [
    "यह मकान पुराना है, लेकिन बहुत साफ़ है ।",
    "यहाँ तीन कमरे हैं ।",
    "एक कमरा बहुत बड़ा और हवादार है, लेकिन दूसरे दो कमरे छोटे हैं ।",
    "बड़ा कमरा ख़ाली है ।",
    "छोटे कमरे ख़ाली नहीं हैं ।",
    "पंखे पुराने हैं, लेकिन ठीक हैं ।",
    "दरवाज़ा लाल है और अलमारियाँ सफ़ेद हैं ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Who is who?
  ask("rd:0", "people", "Which of the two men is very old?", "This man here, the German", [
    ["That man there, the Russian", "रूसी आदमी बूढ़ा नहीं है says the Russian is not old."],
    ["That man there, the German", "वह आदमी रूसी है says the man over there is the Russian."],
    ["This man here, the Russian", "यह आदमी जर्मन है says the man here is the German."],
    ["Both men", "नहीं makes the second half negative, so the Russian is not old."],
    ["Neither man", "जर्मन आदमी बहुत बूढ़ा है says the German is very old."]
  ], "यह points to someone near and वह to someone further off. यह आदमी is the German, and the second sentence calls him बहुत बूढ़ा, “very old”.",
  ev("people", [0, 1], "This[0] man[1] is[3] German[2] and[4] that[5] man[6] is[8] Russian[7].", "The German[0] man[1] is[4] very[2] old[3], but[5] the Russian[6] man[7] is[10] not[9] old[8].")),

  ask("rd:1", "people", "What are the two girls like?", "Japanese, one very small and the other quite big", [
    ["Japanese, and both very small", "दूसरी लड़की काफ़ी बड़ी है says the other girl is quite big."],
    ["Japanese, and both quite big", "एक लड़की बहुत छोटी है says one girl is very small."],
    ["Russian, one very small and the other quite big", "रूसी is the man. The girls are जापानी, “Japanese”."],
    ["German, one very small and the other quite big", "जर्मन is the old man. The girls are जापानी, “Japanese”."],
    ["Japanese, one quite small and the other very big", "बहुत goes with छोटी and काफ़ी with बड़ी — one is very small, and the other only quite big."]
  ], "दूसरी means “other” and agrees with लड़की, which is feminine. छोटी and बड़ी are the feminine forms of छोटा and बड़ा.",
  ev("people", [2, 3], "These[0] two[1] girls[2] are[4] Japanese[3].", "One[0] girl[1] is[4] very[2] small[3], but[5] the other[6] girl[7] is[10] quite[8] big[9].")),

  ask("rd:2", "people", "What are the boys?", "English, and both very good", [
    ["American, and both very good", "नहीं goes with अमरीकन — वे लड़के अमरीकन नहीं हैं, “those boys are not American”."],
    ["English, but not very good", "There is no नहीं in दोनों लड़के बहुत अच्छे हैं, “both boys are very good”."],
    ["One American and one English", "The whole sentence is about both boys: they are not American, they are अँग्रेज़."],
    ["Japanese, and both very good", "जापानी is said of the girls. The boys are अँग्रेज़, “English”."],
    ["English, and only one is good", "दोनों means “both”: दोनों लड़के बहुत अच्छे हैं."]
  ], "The sentence first says what the boys are not, अमरीकन नहीं, then what they are, अँग्रेज़. दोनों means “both”.",
  ev("people", [4, 5], "Those[0] boys[1] are[4] not[3] American[2], they are[6] English[5].", "Both[0] boys[1] are[4] very[2] good[3].")),

  // ---- An old house
  ask("rd:3", "house", "What is the house like?", "Old, but very clean", [
    ["New and very clean", "पुराना means “old”: यह मकान पुराना है."],
    ["Old and not clean", "There is no नहीं — बहुत साफ़ है, “is very clean”."],
    ["New, but not clean", "पुराना means “old”, and बहुत साफ़ means “very clean”."],
    ["Old, and not very clean", "बहुत साफ़ है means “is very clean”, with no नहीं."],
    ["Very old and very dirty", "लेकिन बहुत साफ़ है — “but it is very clean”."]
  ], "पुराना means “old” and साफ़ means “clean”. लेकिन, “but”, sets the two against each other.",
  ev("house", [0], "This[0] house[1] is[3] old[2], but[4] {it is}[7] very[5] clean[6].")),

  ask("rd:4", "house", "How many of the rooms are small?", "Two", [
    ["Three", "There are three rooms in all, but one of them, एक कमरा, is बहुत बड़ा, “very big”."],
    ["One", "एक कमरा is the one that is बहुत बड़ा. दूसरे दो कमरे, “the other two rooms”, are छोटे."],
    ["None", "दूसरे दो कमरे छोटे हैं — two rooms are small."],
    ["Four", "यहाँ तीन कमरे हैं — there are only three rooms."]
  ], "तीन कमरे is “three rooms”. One is बड़ा, and दूसरे दो कमरे, “the other two rooms”, are छोटे, “small”.",
  {...ev("house", [1, 2], "Here[0] {there are}[3] three[1] rooms[2].", "One[0] room[1] is[6] very[2] big[3] and[4] airy[5], but[7] the other[8] two[9] rooms[10] are[12] small[11]."), few: true}),

  ask("rd:5", "house", "Which room is empty?", "The big one", [
    ["The small ones", "नहीं makes it negative: छोटे कमरे ख़ाली नहीं हैं, “the small rooms are not empty”."],
    ["All three", "The small rooms are not empty: छोटे कमरे ख़ाली नहीं हैं."],
    ["None of them", "बड़ा कमरा ख़ाली है — the big room is empty."],
    ["One of the small ones", "छोटे कमरे ख़ाली नहीं हैं is about both small rooms."]
  ], "ख़ाली means “empty”. The big room is empty, and नहीं makes the next sentence about the small rooms negative.",
  {...ev("house", [3, 4], "The big[0] room[1] is[3] empty[2].", "The small[0] rooms[1] are[4] not[3] empty[2]."), few: true}),

  ask("rd:6", "house", "What is said about the fans?", "They are old, but they work", [
    ["They are new, and they work", "पुराने means “old”: पंखे पुराने हैं."],
    ["They are old, and they don't work", "There is no नहीं — ठीक हैं means “are all right”."],
    ["They are red", "लाल, “red”, is the door: दरवाज़ा लाल है."],
    ["They are white", "सफ़ेद, “white”, is said of the cupboards: अलमारियाँ सफ़ेद हैं."],
    ["They are new, but they don't work", "पंखे पुराने हैं, लेकिन ठीक हैं — they are old, but all right."]
  ], "पुराने is the plural of पुराना, to agree with पंखे. ठीक means “all right, working”.",
  ev("house", [5, 6], "The fans[0] are[2] old[1], but[3] {they are}[5] {all right}[4].", "The door[0] is[2] red[1] and[3] the cupboards[4] are[6] white[5]."))
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
