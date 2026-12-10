"use strict";
// Unit 5: reading passages and their questions, composed from forms taught by the end of unit 5.
// A passage is a list of lines with no speaker labels, so each line makes clear who is speaking by what it says.
const {ask, evFor} = require("../../tools/author");

const passages = {
  shop: {title: "At the food shop", hi: [
    "Bună ziua. Vreau un litru de ulei, vă rog.",
    "Poftim. Doriți și măsline?",
    "Da, măsline negre. Cât costă?",
    "Un sfert de kilogram costă zece lei.",
    "Atunci iau jumătate de kilogram.",
    "Și un vin roșu sec, vă rog.",
    "Nu avem vin sec, dar avem vin dulce.",
    "Atunci vreau un vin alb dulce."]},
  time: {title: "What time is it?", hi: [
    "Cât e ceasul, te rog?",
    "E opt și un sfert.",
    "La ce oră este deschisă o alimentară în centru?",
    "Este deschisă între nouă și șapte.",
    "Eu lucrez acasă până la unu.",
    "Deci mergem împreună la două?",
    "Da, la două fix."]}
};
const ev = evFor(passages);

const items = [
  // ---- At the food shop
  ask("rd:0", "shop", "What does the customer ask for first?", "A litre of oil", [
    ["A litre of wine", "He says «un litru de ulei», a litre of oil. The wine comes later."],
    ["Half a kilo of olives", "He asks for the olives after the oil."],
    ["A quarter of a kilo of rice", "He says «un litru de ulei», a litre of oil."],
    ["A bottle of wine", "He says «un litru de ulei», a litre of oil."],
    ["Half a kilo of rice", "He says «un litru de ulei», a litre of oil."]],
    "The first line says «vreau un litru de ulei», I want a litre of oil.",
    {...ev("shop", [0], "{Good day}[0+1]. {I want}[2] a[3] {litre of oil}[4+5+6], please[7+8].")}),
  ask("rd:1", "shop", "What colour are the olives he asks for?", "Black", [
    ["Green", "He says «măsline negre», black olives."],
    ["Red", "He says «măsline negre», black olives."],
    ["White", "He says «măsline negre», black olives."],
    ["Dry", "«sec» is dry, and it describes the wine, not the olives."],
    ["He does not say", "He says «măsline negre»."]],
    "He says «da, măsline negre», yes, black olives.",
    {...ev("shop", [2], "Yes[0], {black}[2] olives[1]. {How much}[3] {does it cost}[4]?")}),
  ask("rd:2", "shop", "How much does a quarter of a kilo of olives cost?", "Ten lei", [
    ["Five lei", "The answer is «zece lei», ten lei."],
    ["Twenty lei", "The answer is «zece lei», ten lei."],
    ["Two lei", "The answer is «zece lei», ten lei."],
    ["Seven lei", "The answer is «zece lei», ten lei."],
    ["Thirty lei", "The answer is «zece lei», ten lei."]],
    "The answer is «un sfert de kilogram costă zece lei», a quarter of a kilo costs ten lei.",
    {...ev("shop", [3], "A[0] quarter[1] {of a}[2] kilo[3] costs[4] ten[5] lei[6].")}),
  ask("rd:3", "shop", "How many olives does he decide to buy?", "Half a kilo", [
    ["A quarter of a kilo", "The seller gives the price of a quarter of a kilo, and he says «jumătate de kilogram»."],
    ["A kilo", "He says «jumătate de kilogram», half a kilo."],
    ["A litre", "A litre is for the oil."],
    ["Two kilos", "He says «jumătate de kilogram», half a kilo."],
    ["None", "He says «iau jumătate de kilogram», I take half a kilo."]],
    "He says «atunci iau jumătate de kilogram», then I take half a kilo.",
    {...ev("shop", [4], "Then[0] {I take}[1] half[2] {a}[3] kilo[4].")}),
  ask("rd:4", "shop", "What does the shop not have?", "Dry wine", [
    ["Sweet wine", "The shop says «avem vin dulce», we have sweet wine."],
    ["Red wine", "He asks for red wine and the shop says it has no dry wine."],
    ["White wine", "The sweet wine is white in the last line."],
    ["Oil", "The shop has oil, and gives it first."],
    ["Olives", "The shop has black olives."]],
    "The shop says «nu avem vin sec», we do not have dry wine.",
    {...ev("shop", [6], "{We do not}[0+1] have[1] wine[2] dry[3], but[4] {we have}[5] wine[6] sweet[7].")}),
  ask("rd:5", "shop", "What kind of wine does he finally ask for?", "Sweet white wine", [
    ["Dry red wine", "That is the wine he asked for first, and the shop does not have dry wine."],
    ["Dry white wine", "He says «vin alb dulce», sweet white wine."],
    ["Sweet red wine", "He says «vin alb dulce», sweet white wine."],
    ["No wine", "He says «atunci vreau un vin alb dulce»."],
    ["Red wine with oil", "He says «vin alb dulce», sweet white wine."]],
    "He says «atunci vreau un vin alb dulce», then I want a sweet white wine.",
    {...ev("shop", [7], "Then[0] {I want}[1] a[2] wine[3] white[4] sweet[5].")}),

  // ---- What time is it?
  ask("rd:6", "time", "What time is it?", "A quarter past eight", [
    ["A quarter to eight", "«opt și un sfert» is a quarter past eight."],
    ["Half past eight", "«opt și un sfert» is a quarter past eight."],
    ["A quarter past nine", "«opt» is eight, and nine is «nouă»."],
    ["Eight o'clock exactly", "«și un sfert» adds a quarter."],
    ["A quarter to nine", "«opt și un sfert» is a quarter past eight."]],
    "The answer is «e opt și un sfert», it is a quarter past eight.",
    {...ev("time", [0, 1], "{What time is it}[0+1+2], please[3+4]?", "{It is}[0] eight[1] {and a quarter}[2+3+4].")}),
  ask("rd:7", "time", "When is the food shop open?", "Between nine and seven", [
    ["Between eight and nine", "The answer is «între nouă și șapte», between nine and seven."],
    ["Until one", "«până la unu» is how long the man works at home."],
    ["Between nine and one", "The answer is «între nouă și șapte», between nine and seven."],
    ["At two", "«la două» is when they go."],
    ["It is closed", "The answer says it is open, «deschisă»."]],
    "The answer is «este deschisă între nouă și șapte», it is open between nine and seven.",
    {...ev("time", [2, 3], "{At what time}[0+1+2] {is}[3] open[4] a[5] {food shop}[6] {in the centre}[7+8]?", "{It is}[0] open[1] between[2] nine[3] and[4] seven[5].")}),
  ask("rd:8", "time", "Until when does the man work at home?", "Until one", [
    ["Until two", "He says «până la unu», until one. «la două» is when they go."],
    ["Until nine", "He says «până la unu», until one."],
    ["Until seven", "He says «până la unu», until one."],
    ["Until eight", "He says «până la unu», until one."],
    ["He does not work", "He says «lucrez acasă», I work at home."]],
    "He says «eu lucrez acasă până la unu», I work at home until one.",
    {...ev("time", [4], "I[0] work[1] {at home}[2] {until one}[3+4+5].")}),
  ask("rd:9", "time", "When do they agree to go together?", "At two o'clock exactly", [
    ["At one o'clock", "«până la unu» is how long he works, and they go «la două»."],
    ["At nine o'clock", "They say «la două fix», at two precisely."],
    ["At seven o'clock", "They say «la două fix», at two precisely."],
    ["About two o'clock", "«fix» is precisely, not about."],
    ["At a quarter past eight", "That is the time now."]],
    "They say «la două fix», at two precisely.",
    {...ev("time", [5, 6], "{So}[0] {shall we go}[1] together[2] {at two}[3+4]?", "Yes[0], {at two}[1+2] precisely[3].")})
];
module.exports = {passages, items, forms: [], fake: [], later: [], test: 3};
