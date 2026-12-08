"use strict";
// Unit 2: reading passages and their questions, composed from forms taught by the end of Unit 2 (present of होना,
// question words, क्योंकि, भी; no postpositions or possessives yet). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  sharma: {title: "An angry teacher", hi: [
    "श्री शर्मा अध्यापक हैं ।",
    "वे बहुत सख़्त हैं, लेकिन बुरे नहीं हैं ।",
    "आज वे बहुत नाराज़ हैं, क्योंकि ऋषि और कमला यहाँ नहीं हैं ।",
    "ऋषि बीमार है ।",
    "कमला बीमार नहीं है, लेकिन वह परेशान है ।",
    "आज मौसम भी बहुत ख़राब है ।"]},
  pratap: {title: "Pratap and Sangita", hi: [
    "प्रताप और संगीता भाई और बहिन हैं ।",
    "प्रताप छोटा और मोटा है, लेकिन संगीता लंबी और पतली है ।",
    "प्रताप छात्र है और संगीता भी छात्रा है ।",
    "आज संगीता ख़ुश नहीं है, क्योंकि वह बीमार है ।",
    "प्रताप भी परेशान है, क्योंकि संगीता बीमार है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- An angry teacher
  ask("rd:0", "sharma", "What is Mr Sharma like?", "Very strict, but not a bad man", [
    ["Very strict, and a bad man", "नहीं goes with बुरे — बुरे नहीं हैं, “are not bad”."],
    ["Not strict at all", "बहुत सख़्त हैं means “are very strict”."],
    ["Not strict, and not bad", "There is no नहीं with सख़्त — वे बहुत सख़्त हैं."],
    ["Kind, and never angry", "The next sentence says आज वे बहुत नाराज़ हैं, “today he is very angry”."],
    ["Very strict, and a student", "श्री शर्मा अध्यापक हैं — he is a teacher."]
  ], "सख़्त means “strict” and बुरा “bad”. वे and the plural हैं are used for Mr Sharma out of respect, so बुरा becomes बुरे.",
  ev("sharma", [0, 1], "Mr[0] Sharma[1] is[3] a teacher[2].", "He[0] is[3] very[1] strict[2], but[4] {he is}[7] not[6] bad[5].")),

  ask("rd:1", "sharma", "Why is Mr Sharma angry today?", "Rishi and Kamla are not here", [
    ["The weather is bad", "The reason comes after क्योंकि, “because”: ऋषि और कमला यहाँ नहीं हैं."],
    ["Rishi and Kamla are here", "नहीं makes it negative: यहाँ नहीं हैं, “are not here”."],
    ["Only Kamla is not here", "ऋषि और कमला means “Rishi and Kamla”: neither of them is here."],
    ["He is a bad man", "वे … बुरे नहीं हैं — he is not a bad man. The reason comes after क्योंकि."],
    ["He is ill", "वे बहुत नाराज़ हैं says he is angry, and क्योंकि gives the reason: two students are missing."]
  ], "क्योंकि means “because” and gives the reason. यहाँ नहीं हैं means “are not here”, with the plural for two people.",
  ev("sharma", [2], "Today[0] he[1] is[4] very[2] angry[3], because[5] Rishi[6] and[7] Kamla[8] are[11] not[10] here[9].")),

  ask("rd:2", "sharma", "Which of these is true?", "Rishi is ill, and Kamla isn't, but she is worried", [
    ["Kamla is ill, and Rishi isn't, but he is worried", "It is the other way round: ऋषि बीमार है, and कमला बीमार नहीं है."],
    ["Both of them are ill", "कमला बीमार नहीं है — Kamla is not ill."],
    ["Neither of them is ill", "ऋषि बीमार है — Rishi is ill."],
    ["Rishi is ill, and Kamla is happy", "परेशान means “worried”: लेकिन वह परेशान है."],
    ["Kamla is ill and worried", "नहीं makes it negative: कमला बीमार नहीं है."]
  ], "बीमार means “ill” and परेशान “worried, troubled”. लेकिन turns from what Kamla is not to what she is.",
  ev("sharma", [3, 4], "Rishi[0] is[2] ill[1].", "Kamla[0] is[3] not[2] ill[1], but[4] she[5] is[7] worried[6].")),

  // ---- Pratap and Sangita
  ask("rd:3", "pratap", "What do Pratap and Sangita look like?", "Pratap is short and fat, Sangita tall and thin", [
    ["Pratap is tall and thin, Sangita short and fat", "It is the other way round: प्रताप छोटा और मोटा है."],
    ["Both are tall and thin", "प्रताप छोटा और मोटा है — Pratap is short and fat."],
    ["Both are short and fat", "लेकिन turns to Sangita, who is लंबी और पतली, “tall and thin”."],
    ["Pratap is short and thin, Sangita tall and fat", "मोटा means “fat” and goes with Pratap. पतली, “thin”, goes with Sangita."],
    ["Pratap is tall and fat, Sangita short and thin", "छोटा means “short” and goes with Pratap. लंबी, “tall”, goes with Sangita."]
  ], "The endings show who is meant: छोटा and मोटा are masculine, for Pratap, and लंबी and पतली are feminine, for Sangita.",
  ev("pratap", [1], "Pratap[0] is[4] short[1] and[2] fat[3], but[5] Sangita[6] is[10] tall[7] and[8] thin[9].")),

  ask("rd:4", "pratap", "What do Pratap and Sangita have in common?", "Both are students", [
    ["Both are teachers", "छात्र and छात्रा mean “student”, a man and a woman."],
    ["Both are tall", "प्रताप छोटा … है — Pratap is short."],
    ["Only Pratap is a student", "भी means “too”: संगीता भी छात्रा है, “Sangita is a student too”."],
    ["Both are fat", "संगीता … पतली है — Sangita is thin."],
    ["Only Sangita is a student", "प्रताप छात्र है — Pratap is a student as well."]
  ], "छात्र is a male student and छात्रा a female one. भी after संगीता means “Sangita too”.",
  ev("pratap", [2], "Pratap[0] is[2] a student[1] and[3] Sangita[4] is[7] a student[6] too[5].")),

  ask("rd:5", "pratap", "How are they today?", "Sangita is ill, and Pratap is worried because of it", [
    ["Pratap is ill, and Sangita is worried because of it", "It is the other way round: संगीता … बीमार है, and प्रताप भी परेशान है."],
    ["Both are ill", "Pratap is परेशान, “worried”, क्योंकि संगीता बीमार है, “because Sangita is ill”."],
    ["Sangita is ill, but Pratap is happy", "प्रताप भी परेशान है — Pratap is worried too."],
    ["Both are happy", "आज संगीता ख़ुश नहीं है — today Sangita is not happy."],
    ["Sangita is worried, but she isn't ill", "There is no नहीं with बीमार — क्योंकि वह बीमार है, “because she is ill”."]
  ], "Each sentence gives its reason after क्योंकि, “because”. भी after प्रताप means Pratap is unhappy too.",
  ev("pratap", [3, 4], "Today[0] Sangita[1] is[4] not[3] happy[2], because[5] she[6] is[8] ill[7].", "Pratap[0] is[3] worried[2] too[1], because[4] Sangita[5] is[7] ill[6]."))
];

module.exports = {passages, items, test: 3, forms: {"पतली": "patlī"}, fake: {}, later: {}};
