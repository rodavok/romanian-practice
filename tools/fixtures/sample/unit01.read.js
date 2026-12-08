"use strict";
// Reading passage for the sample unit (copied next to the unit script by tools/check-language.js).
const {ask, evFor} = require(process.env.AUTHOR_JS);
const passages = {
  maria: {title: "Maria and the boy", hi: [
    "Maria nu este aici.",
    "Băiatul este acolo, într-o cameră mare.",
    "Maria are o casă mare, dar camera este mică."]}
};
const ev = evFor(passages);
const items = [
  ask("rd:0", "maria", "Where is the boy?", "In a big room", [
    ["In the house with Maria", "Line 2 says «acolo», there, in a room, while Maria is not «aici»."],
    ["Here, in a small room", "Line 2 says the room is «mare», not «mică»."],
    ["Nowhere is said", "Line 2 says where the boy is."]],
    "The boy is in a room, and the room is big.",
    {...ev("maria", [1], "The boy[0] is[1] there[2] {in a}[3] big[5] room[4]."), few: true}),
  ask("rd:1", "maria", "What is true of Maria's house?", "It is big, but one room is small", [
    ["It is small", "Line 3 says «mare»."],
    ["It has no rooms", "Line 3 mentions «camera»."],
    ["It is where the boy is not", "The passage never says that."]],
    "Maria has a big house, but the room is small.",
    {...ev("maria", [2], "Maria[0] has[1] a[2] big[4] house[3], but[5] the room[6] is[7] small[8]."), few: true}),
  ask("rd:2", "maria", "Is Maria here?", "No, she is not", [
    ["Yes, she is here", "Line 1 says «nu este aici»."],
    ["Yes, with the boy", "Line 2 puts the boy «acolo», there."],
    ["It does not say", "Line 1 says it."]],
    "The first line says Maria is not here.",
    {...ev("maria", [0], "Maria[0] is[2] not[1] here[3]."), few: true})
];
module.exports = {passages, items, forms: [], fake: [], later: []};
