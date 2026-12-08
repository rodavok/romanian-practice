"use strict";
// A made-up sample unit that exercises the language layer (see tools/check-language.js). It is not course content.
// Marked text: «…» wraps Romanian inside English prose. tl: true/false says whether a multiple-choice item's choices are Romanian.
const {gap, meaning, tiles, writeUnit} = require(process.env.AUTHOR_JS);

const forms = ["casa", "casă", "camera", "cameră", "mare", "mică", "este", "are", "a", "o", "nu", "și", "dar", "într-o", "băiatul", "Maria", "aici", "acolo"];
const later = ["mari", "marea", "mici"];   // real forms the sample unit does not teach: allowed only in wrong choices
const fake = ["mareă", "caza"];

const unit = {
  id: "unit1", n: 1, title: "Sample unit", scope: "A test of the language layer.", pages: "none",
  skills: {agree: "Agreement", mean: "Meaning"},
  vocab: [
    {hi: "casa", en: "the house", c: "n", g: "f"}, {hi: "camera", en: "the room", c: "n", g: "f"},
    {hi: "băiatul", en: "the boy", c: "n", g: "m"}, {hi: "Maria", en: "Maria", c: "n", g: "f"},
    {hi: "mare", en: "big", c: "a"}, {hi: "mică", en: "small", c: "a"},
    {hi: "este", en: "is", c: "v"}, {hi: "are", en: "has", c: "v"}, {hi: "a", en: "(a helper before an infinitive)", c: "x"},
    {hi: "într-o", en: "in a", c: "x"}, {hi: "o", en: "a", c: "x"}, {hi: "nu", en: "not", c: "x"}
  ],
  lessons: [
    {id: "agree", title: "Is and has", desc: "Fill the gap", skill: "agree", items: [
      // English «a», «are» and «the» are ordinary words even though «a» and «are» are also Romanian forms in this ledger
      gap("g1", "Casa este ___.", "The house[0] is[1] big[2].", "mare", [
        ["mică", "«mică» means small, but the sentence says the house is big."],
        ["mari", "«mari» is a plural form, and a house is one thing."],
        ["marea", "«marea» is not taught yet, and it does not describe a house here."]],
        "An adjective like «mare» describes the noun and follows «este». In the English, a house is one thing, so there are no other forms to pick.", {few: true}),
      gap("g2", "Maria ___ o casă mare.", "Maria[0] has[1] a[2] big[4] house[3].", "are", [
        ["este", "«este» means is, not has."],
        ["a", "«a» is a helper word before an infinitive, not the verb for has."]],
        "«are» means has, so it goes with what Maria owns. It is a different verb from «este», which means is.", {few: true})
    ]},
    {id: "mean", title: "Meaning", desc: "Choose the English", skill: "mean", items: [
      Object.assign(meaning("m1", "Camera este mică.", "The room is small", [
        ["The room is big", "«mică» means small, so the room is not big."],
        ["The house is small", "«camera» is the room, and the house is «casa»."]],
        "«camera» is the room and «mică» is small, so the sentence says the room is small."), {skill: "mean", few: true})
    ]},
    {id: "build", title: "Build a sentence", desc: "Tap the words in order", skill: "build", items: [
      tiles("t1", "The boy[0] is[1] {in a}[2] room[3].", ["băiatul", "este", "într-o", "cameră"], [
        ["mare", "«mare» describes size, and the English sentence has no size word."],
        ["casa", "«casa» is the house, but the sentence is about a room."]],
        {why: "The noun comes first, then «este», then «într-o» before the thing it describes. A masculine noun takes «-ul» for the article."})
    ]}
  ],
  test: {vocab: 3, agree: 2, mean: 1, build: 1},
  _grammar: [{id: "be-have", title: "este and are: is and has"}]
};
writeUnit(1, unit, {forms, fake, later});
