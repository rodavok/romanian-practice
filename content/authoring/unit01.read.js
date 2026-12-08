"use strict";
// Unit 1: reading passages and their questions, composed from forms taught by the end of unit 1.
// A passage is an array of lines with no speaker labels, so each line names who is spoken to (domnule Porter, domnișoară Enescu).
const {ask, evFor} = require("../../tools/author");

const passages = {
  evening: {title: "An evening meeting", hi: [
    "Bună seara, domnule Porter.",
    "Bună seara, domnișoară Enescu. Ce mai faceți?",
    "Așa și așa, mulțumesc. Dar dumneavoastră?",
    "Foarte bine, mulțumesc.",
    "Vorbiți englezește, domnișoară Enescu?",
    "Poftim? Mai rar, vă rog.",
    "Scuzați. Vorbiți englezește?",
    "Da. Dar vorbiți bine românește!",
    "La revedere, domnișoară Enescu.",
    "Noapte bună, domnule Porter."]},
  office: {title: "A talk with Mrs Enescu", hi: [
    "Bună ziua, doamnă Enescu. Vorbiți englezește?",
    "Nu, domnule Porter. Dar dumneavoastră vorbiți bine românește!",
    "Poftim? Mai rar, vă rog.",
    "Scuzați. Dumneavoastră vorbiți bine românește!",
    "Mulțumesc. Ce mai faceți?",
    "Foarte bine, mulțumesc. La revedere, domnule Porter."]}
};
const ev = evFor(passages);

const items = [
  // ---- An evening meeting
  ask("rd:0", "evening", "Who feels only so so?", "Miss Enescu", [
    ["Mr Porter", "«foarte bine» answers «dar dumneavoastră», and that is Mr Porter's answer."],
    ["Both of them", "«foarte bine» answers «dar dumneavoastră», so the other person is very well."],
    ["Neither of them", "The passage has «așa și așa», so one of them is only so so."],
    ["Someone who is not in the passage", "The first two greetings name «domnule Porter» and «domnișoară Enescu», and they are the two people talking."],
    ["It does not say", "The question «ce mai faceți» is answered with «așa și așa»."]],
    "Miss Enescu is asked how she is, and her answer is «așa și așa», so so.",
    {...ev("evening", [1, 2], "Good[0] evening[1], Miss[2] Enescu[3]. {How are you}[4+5+6]?", "{So so}[0+1+2], {thank you}[3]. And[4] you[5]?")}),
  ask("rd:1", "evening", "How does Miss Enescu first answer the question about English?", "She asks for it to be said more slowly", [
    ["She says yes at once", "She asks for «mai rar», more slowly, and only later says «da»."],
    ["She says no, thank you", "She says «poftim» and «mai rar, vă rog», not «nu, mulțumesc»."],
    ["She says goodbye", "She says «poftim» and «mai rar, vă rog». The goodbye comes at the end."],
    ["She says she feels very well", "She says «poftim» and «mai rar, vă rog». «foarte bine» is Mr Porter's answer."],
    ["She says thank you", "She says «poftim» and «mai rar, vă rog», and does not say «mulțumesc» here."]],
    "She says «poftim», sorry, and then asks for «mai rar, vă rog», more slowly, please.",
    {...ev("evening", [5], "Sorry[0]? More[1] slowly[2], please[3+4].")}),
  ask("rd:2", "evening", "What does Miss Enescu say about Mr Porter's Romanian?", "That he speaks it well", [
    ["That he speaks it only so so", "She says «bine», well, and «așa și așa» is not there."],
    ["That he does not speak it", "She says «vorbiți bine românește», you speak Romanian well."],
    ["That he speaks it too fast", "She says «bine», well, and does not mention speed."],
    ["That he speaks English well", "She says «românește», in Romanian, not «englezește»."],
    ["That he speaks it very slowly", "She says «bine», well, and does not mention slowness."]],
    "She says «vorbiți bine românește», which is a compliment on his Romanian.",
    {...ev("evening", [7], "Yes[0]. But[1] {you speak}[2] Romanian[4] well[3]!")}),
  ask("rd:3", "evening", "How does the meeting end?", "With goodbye and good night", [
    ["With thank you and please", "The last two lines say «la revedere» and «noapte bună»."],
    ["With good morning and good evening", "The last two lines say «la revedere» and «noapte bună»."],
    ["With sorry and so so", "The last two lines say «la revedere» and «noapte bună»."],
    ["With yes and no", "The last two lines say «la revedere» and «noapte bună»."],
    ["With the question about English", "The question about English comes earlier. The last two lines say «la revedere» and «noapte bună»."]],
    "The last two lines are «la revedere» and «noapte bună».",
    {...ev("evening", [8, 9], "Goodbye[0+1], Miss[2] Enescu[3].", "Good[1] night[0], Mr[2] Porter[3].")}),

  // ---- A talk with Mrs Enescu
  ask("rd:4", "office", "Does Mrs Enescu speak English?", "No, she does not", [
    ["Yes, very well", "The answer begins with «nu», no."],
    ["Yes, but only slowly", "The answer begins with «nu», no."],
    ["Yes, so so", "The answer begins with «nu», no."],
    ["It does not say", "The question is answered with «nu», no."],
    ["Only in the afternoon", "The answer begins with «nu», no."]],
    "Mr Porter asks if she speaks English, and the answer is «nu».",
    {...ev("office", [0, 1], "Good[0] afternoon[1], Mrs[2] Enescu[3]. {Do you speak}[4] English[5]?", "No[0], Mr[1] Porter[2]. But[3] you[4] {speak}[5] Romanian[7] well[6]!")}),
  ask("rd:5", "office", "What does Mr Porter ask for when he does not follow?", "For it to be said more slowly", [
    ["For it to be said in English", "He says «mai rar», more slowly, not «englezește»."],
    ["For a goodbye", "He says «poftim» and «mai rar, vă rog», not «la revedere»."],
    ["For a thank you", "He says «poftim» and «mai rar, vă rog», not «mulțumesc»."],
    ["For nothing", "He says «poftim» and «mai rar, vă rog»."],
    ["For it to be said more loudly", "He says «mai rar», more slowly, not louder."]],
    "He says «poftim», sorry, and then «mai rar, vă rog», more slowly, please.",
    {...ev("office", [2], "Sorry[0]? More[1] slowly[2], please[3+4].")}),
  ask("rd:6", "office", "Who is told that they speak Romanian well?", "Mr Porter", [
    ["Mrs Enescu", "The passage says «dumneavoastră vorbiți bine românește» twice, and it is Mrs Enescu who says it to Mr Porter."],
    ["Both of them", "Both compliments on Romanian are said by Mrs Enescu to Mr Porter."],
    ["Neither of them", "The passage says «vorbiți bine românește» to Mr Porter."],
    ["Miss Enescu", "Miss Enescu is not in this passage. The passage names «doamnă Enescu», not a Miss."],
    ["Someone who is not named", "The compliment comes right after «domnule Porter», so he is named."]],
    "The compliment comes right after «domnule Porter», and it is said again more slowly.",
    {...ev("office", [1, 3], "No[0], Mr[1] Porter[2]. But[3] you[4] {speak}[5] Romanian[7] well[6]!", "Sorry[0]. You[1] speak[2] Romanian[4] well[3]!")}),
  ask("rd:7", "office", "How does Mrs Enescu say she is?", "Very well", [
    ["So so", "The last line says «foarte bine», very well."],
    ["Only well", "The last line says «foarte bine», very well, not just «bine»."],
    ["Not well", "The last line says «foarte bine», very well."],
    ["She does not say", "The last line answers «ce mai faceți» with «foarte bine»."],
    ["She is not asked", "She is asked «ce mai faceți», how are you."]],
    "She is asked how she is, and she answers very well.",
    {...ev("office", [4, 5], "{Thank you}[0]. {How are you}[1+2+3]?", "Very[0] well[1], {thank you}[2]. Goodbye[3+4], Mr[5] Porter[6].")})
];
module.exports = {passages, items, forms: [], fake: [], later: [], test: 3};
