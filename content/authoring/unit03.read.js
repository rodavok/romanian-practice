"use strict";
// Unit 3: reading passages and their questions, composed from forms taught by the end of unit 3.
// A passage is a list of lines with no speaker labels, so each line makes clear who is speaking by what it says.
const {ask, evFor} = require("../../tools/author");

const passages = {
  meeting: {title: "Two people meet", hi: [
    "Bună ziua. Mă numesc Ana Costescu.",
    "Bună ziua. Mă numesc Victor Porter.",
    "De unde sunteți, domnule Porter?",
    "Sunt din Anglia.",
    "Sunteți româncă?",
    "Da, sunt româncă. Sunt profesoară.",
    "Sunt ziarist. Sunteți căsătorită?",
    "Da, am doi copii, o fată și un băiat.",
    "Eu nu am copii. Sunt căsătorit."]},
  stay: {title: "A stay in Romania", hi: [
    "Bună seara. Stați în România?",
    "Da, stăm la hotel.",
    "Cât timp stați aici?",
    "Nu știu. Poate o zi sau două zile.",
    "Aveți copii?",
    "Da, am trei copii, două fete și un băiat.",
    "Până mâine stăm la hotel, apoi la o casă."]}
};
const ev = evFor(passages);

const items = [
  // ---- Two people meet
  ask("rd:0", "meeting", "What is the woman's name?", "Ana Costescu", [
    ["Ana Porter", "«Porter» is the man's name, and her name is «Costescu»."],
    ["Victor Costescu", "«Victor» is the man's first name, and her first name is «Ana»."],
    ["Victor Porter", "This is the man's name, not hers."],
    ["Ana Enescu", "The first line says «Ana Costescu»."],
    ["George Porter", "The first line says «mă numesc Ana Costescu»."]],
    "The first line says «mă numesc Ana Costescu», my name is Ana Costescu.",
    {...ev("meeting", [0], "{Good day}[0+1]. {My name is}[2+3] Ana[4] Costescu[5].")}),
  ask("rd:1", "meeting", "Where is Mr Porter from?", "England", [
    ["Romania", "He says «sunt din Anglia». «România» is where the woman is from."],
    ["America", "He says «sunt din Anglia», England."],
    ["Russia", "He says «sunt din Anglia», England."],
    ["France", "He says «sunt din Anglia», England."],
    ["Ireland", "He says «sunt din Anglia», England."]],
    "The question is «de unde sunteți», where are you from, and he answers «sunt din Anglia».",
    {...ev("meeting", [2, 3], "{Where are you from}[0+1+2], Mr[3] Porter[4]?", "{I am}[0] from[1] England[2].")}),
  ask("rd:2", "meeting", "What does the woman do?", "She is a teacher", [
    ["She is a journalist", "«ziarist» is what the man says about himself."],
    ["She is a doctor", "She says «profesoară», a teacher."],
    ["She is a student", "She says «profesoară», a teacher."],
    ["She is an engineer", "She says «profesoară», a teacher."],
    ["She does not say", "She says «sunt profesoară»."]],
    "She says «sunt profesoară», I am a teacher.",
    {...ev("meeting", [5], "Yes[0], {I am}[1] Romanian[2]. {I am}[3] a teacher[4].")}),
  ask("rd:3", "meeting", "What does the man do?", "He is a journalist", [
    ["He is a teacher", "«profesoară» is what the woman says about herself."],
    ["He is a doctor", "He says «ziarist», a journalist."],
    ["He is a student", "He says «ziarist», a journalist."],
    ["He is an engineer", "He says «ziarist», a journalist."],
    ["He does not say", "He says «sunt ziarist»."]],
    "He says «sunt ziarist», I am a journalist.",
    {...ev("meeting", [6], "{I am}[0] a journalist[1]. {Are you}[2] married[3]?")}),
  ask("rd:4", "meeting", "What children does the woman have?", "A girl and a boy", [
    ["Two girls", "She says «o fată și un băiat», a girl and a boy."],
    ["Two boys", "She says «o fată și un băiat», a girl and a boy."],
    ["A boy only", "She says «doi copii», two children."],
    ["Three children", "She says «doi copii», two children."],
    ["None", "She says «am doi copii», I have two children."]],
    "She says «am doi copii, o fată și un băiat», I have two children, a girl and a boy.",
    {...ev("meeting", [7], "Yes[0], {I have}[1] two[2] children[3], a[4] girl[5] and[6] a[7] boy[8].")}),
  ask("rd:5", "meeting", "Does Mr Porter have children?", "No, he does not", [
    ["Yes, two", "The woman has two children, and he says «nu am copii»."],
    ["Yes, a girl", "He says «nu am copii», I do not have children."],
    ["Yes, a boy", "He says «nu am copii», I do not have children."],
    ["Yes, three", "He says «nu am copii», I do not have children."],
    ["He does not say", "He says «eu nu am copii»."]],
    "He says «eu nu am copii», I do not have children, and then «sunt căsătorit», I am married.",
    {...ev("meeting", [8], "I[0] {do not have}[1+2] children[3]. {I am}[4] married[5].")}),

  // ---- A stay in Romania
  ask("rd:6", "stay", "Where are the visitors staying now?", "In a hotel", [
    ["In a house", "The house comes later, after tomorrow."],
    ["In a garden", "They say «stăm la hotel», we are staying in a hotel."],
    ["In a station", "They say «stăm la hotel», we are staying in a hotel."],
    ["In an office", "They say «stăm la hotel», we are staying in a hotel."],
    ["They do not say", "They say «stăm la hotel»."]],
    "The answer is «stăm la hotel», we are staying in a hotel.",
    {...ev("stay", [1], "Yes[0], {we are staying}[1] {in a hotel}[2+3].")}),
  ask("rd:7", "stay", "How long do they think they will stay?", "A day or two", [
    ["A week", "The answer is «o zi sau două zile», a day or two."],
    ["Two weeks", "The answer is «o zi sau două zile», a day or two."],
    ["A month", "The answer is «o zi sau două zile», a day or two."],
    ["Until today", "The answer is «o zi sau două zile», a day or two."],
    ["They are sure", "They say «nu știu», I do not know."]],
    "They say «nu știu», I do not know, and then «poate o zi sau două zile», maybe a day or two.",
    {...ev("stay", [2, 3], "{How long}[0+1] {are you staying}[2] here[3]?", "{I do not know}[0+1]. Maybe[2] a[3] day[4] or[5] two[6] days[7].")}),
  ask("rd:8", "stay", "What children do they have?", "Two girls and a boy", [
    ["Two boys and a girl", "The answer is «două fete și un băiat», two girls and a boy."],
    ["Three girls", "The answer is «două fete și un băiat», two girls and a boy."],
    ["A girl and a boy", "The answer is «trei copii», three children."],
    ["Three boys", "The answer is «două fete și un băiat», two girls and a boy."],
    ["None", "The answer begins with «da», yes."]],
    "The answer is «am trei copii, două fete și un băiat», I have three children, two girls and a boy.",
    {...ev("stay", [4, 5], "{Do you have}[0] children[1]?", "Yes[0], {I have}[1] three[2] children[3], two[4] girls[5] and[6] a[7] boy[8].")}),
  ask("rd:9", "stay", "Where will they stay after tomorrow?", "In a house", [
    ["In a hotel", "They stay in a hotel only until tomorrow."],
    ["In a garden", "They say «apoi la o casă», then in a house."],
    ["In a station", "They say «apoi la o casă», then in a house."],
    ["In a coffee house", "They say «apoi la o casă», then in a house."],
    ["They do not say", "They say «apoi la o casă»."]],
    "They say «până mâine stăm la hotel, apoi la o casă», until tomorrow we are staying in a hotel, then in a house.",
    {...ev("stay", [6], "{Until tomorrow}[0+1] {we are staying}[2] {in a hotel}[3+4], then[5] {in a}[6+7] house[8].")})
];
module.exports = {passages, items, forms: [], fake: [], later: [], test: 3};
