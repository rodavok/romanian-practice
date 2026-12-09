"use strict";
// Unit 2: reading passages and their questions, composed from forms taught by the end of unit 2.
// A passage is a list of lines with no speaker labels, so each line makes clear who is speaking by what it says.
const {ask, evFor} = require("../../tools/author");

const passages = {
  restaurant: {title: "A drink in the evening", hi: [
    "Bună seara, domnule. Ce doriți?",
    "Vreau o bere și un ceai, vă rog.",
    "Îmi pare rău, dar nu avem bere.",
    "Atunci o sticlă cu apă minerală, vă rog.",
    "Poate doriți o cafea?",
    "Nu, mulțumesc, nu vreau cafea.",
    "Cât costă o sticlă?",
    "O sticlă costă cinci lei.",
    "Plata, vă rog."]},
  street: {title: "Looking for a chemist's", hi: [
    "Scuzați, doamnă. Unde este o farmacie?",
    "Îmi pare rău, domnule, dar aici nu este o farmacie.",
    "Atunci unde este un spital?",
    "Acolo este un spital.",
    "Mulțumesc. Aveți un telefon, vă rog?",
    "Nu, dar acolo este un telefon.",
    "Unde este o stație de taxi?",
    "Aici este o stație de taxi."]}
};
const ev = evFor(passages);

const items = [
  // ---- A drink in the evening
  ask("rd:0", "restaurant", "What does the customer ask for first?", "A beer and a cup of tea", [
    ["A bottle of mineral water", "He asks for mineral water only after he is told there is no beer."],
    ["A coffee and a cup of tea", "«cafea» is offered by the waiter later, and he says no to it."],
    ["Only a beer", "He says «o bere și un ceai», a beer and a cup of tea."],
    ["Only a cup of tea", "He says «o bere și un ceai», a beer and a cup of tea."],
    ["The bill", "«plata» is the last thing he says."]],
    "The customer says «vreau o bere și un ceai», I want a beer and a cup of tea.",
    {...ev("restaurant", [1], "{I want}[0] a[1] {glass of beer}[2] and[3] a[4] {cup of tea}[5], please[6+7].")}),
  ask("rd:1", "restaurant", "What does the waiter say about the beer?", "They do not have any", [
    ["It costs too much", "The waiter says «nu avem bere», and does not talk about the price."],
    ["It is cold", "The waiter says «nu avem bere», we do not have beer."],
    ["It is five lei", "The waiter says «nu avem bere», we do not have beer."],
    ["They have two", "The waiter says «nu avem bere», we do not have beer."],
    ["He does not say", "The waiter says «nu avem bere»."]],
    "«nu avem bere» is we do not have beer.",
    {...ev("restaurant", [2], "{I am sorry}[0+1+2], but[3] {we do not have}[4+5] {glass of beer}[6].")}),
  ask("rd:2", "restaurant", "What does the customer order instead?", "A bottle of mineral water", [
    ["A bottle of wine", "He says «apă minerală», mineral water."],
    ["A coffee", "He says «apă minerală», mineral water, and later refuses coffee."],
    ["Two beers", "He says «apă minerală», mineral water, and there is no beer."],
    ["Another cup of tea", "He says «apă minerală», mineral water."],
    ["Nothing", "He says «atunci o sticlă cu apă minerală»."]],
    "«atunci o sticlă cu apă minerală» is then a bottle of mineral water.",
    {...ev("restaurant", [3], "Then[0] a[1] bottle[2] {of mineral water}[3+4+5], please[6+7].")}),
  ask("rd:3", "restaurant", "How does the customer answer the offer of a coffee?", "He says no, he does not want one", [
    ["He says yes, please", "He says «nu, mulțumesc», no, thank you."],
    ["He asks for two", "He says «nu vreau cafea», I do not want coffee."],
    ["He asks the price", "He says «nu vreau cafea», I do not want coffee."],
    ["He says maybe", "He says «nu, mulțumesc», no, thank you."],
    ["He does not answer", "He says «nu, mulțumesc, nu vreau cafea»."]],
    "He says «nu, mulțumesc, nu vreau cafea», no, thank you, I do not want coffee.",
    {...ev("restaurant", [4, 5], "Maybe[0] {would you like}[1] a[2] coffee[3]?", "No[0], {thank you}[1], {I do not want}[2+3] coffee[4].")}),
  ask("rd:4", "restaurant", "How much does a bottle cost?", "Five lei", [
    ["Four lei", "The answer is «cinci lei», five lei."],
    ["Six lei", "The answer is «cinci lei», five lei."],
    ["Seven lei", "The answer is «cinci lei», five lei."],
    ["One hundred lei", "The answer is «cinci lei», five lei."],
    ["Two lei", "The answer is «cinci lei», five lei."]],
    "He asks the price of a bottle, and the answer is «cinci lei», five lei.",
    {...ev("restaurant", [6, 7], "{How much}[0] is[1] a[2] bottle[3]?", "A[0] bottle[1] costs[2] five[3] lei[4].")}),

  // ---- Looking for a chemist's
  ask("rd:5", "street", "What is the man looking for first?", "A chemist's", [
    ["A hospital", "He asks about the hospital only after he is told there is no chemist's here."],
    ["A taxi rank", "He asks about a taxi rank last."],
    ["A telephone", "He asks about a telephone after the hospital."],
    ["A hotel", "The first thing he asks for is «o farmacie»."],
    ["A bus-stop", "The first thing he asks for is «o farmacie»."]],
    "The first line asks «unde este o farmacie», where is a chemist's.",
    {...ev("street", [0], "Excuse me[0], Madam[1]. Where[2] is[3] a[4] chemist's[5]?")}),
  ask("rd:6", "street", "Is there a chemist's here?", "No, there is not", [
    ["Yes, there is one here", "The answer is «aici nu este o farmacie», there is no chemist's here."],
    ["Yes, there is one there", "The answer is «aici nu este o farmacie», there is no chemist's here."],
    ["Yes, but it is closed", "The answer is «aici nu este o farmacie», there is no chemist's here."],
    ["It does not say", "The answer is «aici nu este o farmacie», there is no chemist's here."],
    ["There are two", "The answer is «aici nu este o farmacie», there is no chemist's here."]],
    "The answer says «aici nu este o farmacie», there is no chemist's here.",
    {...ev("street", [1], "{I am sorry}[0+1+2], Sir[3], but[4] here[5] {there is not}[6+7] a[8] chemist's[9].")}),
  ask("rd:7", "street", "Where is the hospital?", "There", [
    ["Here", "The answer says «acolo este un spital», there is a hospital."],
    ["Where the taxi rank is", "The taxi rank is «aici», here, and the hospital is «acolo», there."],
    ["In the chemist's", "There is no chemist's here, and the answer says «acolo»."],
    ["Nowhere", "The answer says «acolo este un spital»."],
    ["It does not say", "The answer says «acolo este un spital»."]],
    "The answer says «acolo este un spital», there is a hospital there.",
    {...ev("street", [3], "There[0] is[1] a[2] hospital[3].")}),
  ask("rd:8", "street", "Does the woman have a telephone?", "No, but there is one there", [
    ["Yes, she has one", "The answer begins with «nu», no."],
    ["Yes, and so does the hospital", "The answer begins with «nu», no."],
    ["No, and there is none anywhere", "The answer says «acolo este un telefon», there is a telephone there."],
    ["It does not say", "The answer says «nu, dar acolo este un telefon»."],
    ["She has two", "The answer begins with «nu», no."]],
    "She says «nu», no, and then «acolo este un telefon», there is a telephone there.",
    {...ev("street", [4, 5], "Thank you[0]. {Do you have}[1] a[2] telephone[3], please[4+5]?", "No[0], but[1] there[2] is[3] a[4] telephone[5].")})
];
module.exports = {passages, items, forms: [], fake: [], later: [], test: 3};
