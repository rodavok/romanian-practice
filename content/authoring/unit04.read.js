"use strict";
// Unit 4: reading passages and their questions, composed from forms taught by the end of unit 4.
// A passage is a list of lines with no speaker labels, so each line makes clear who is speaking by what it says.
const {ask, evFor} = require("../../tools/author");

const passages = {
  way: {title: "The way to the station", hi: [
    "Scuzați, domnule. Cum merg spre gară, vă rog?",
    "Mergeți pe jos sau cu autobuzul?",
    "Merg pe jos. Cât timp sunt la gară?",
    "Cam în douăzeci de minute.",
    "Mergeți drept înainte până la semafor, apoi la stânga.",
    "Lângă farmacie este o stație de autobuz."]},
  kiosk: {title: "At the kiosk", hi: [
    "Bună ziua. Vreau tichete de autobuz, vă rog.",
    "Aveți nevoie de un tichet sau de un carnet?",
    "Cât costă un carnet?",
    "Un carnet costă zece lei.",
    "Atunci iau un carnet. El are zece tichete, nu-i așa?",
    "Așa este. Poftim.",
    "Mulțumesc. De unde iau autobuzul spre centru?",
    "Stați în stație lângă chioșc."]}
};
const ev = evFor(passages);

const items = [
  // ---- The way to the station
  ask("rd:0", "way", "How does the man want to get to the station?", "On foot", [
    ["By bus", "The bus is the other choice the woman offers, and he says «merg pe jos»."],
    ["By car", "He says «merg pe jos», I go on foot."],
    ["By underground", "He says «merg pe jos», I go on foot."],
    ["By taxi", "He says «merg pe jos», I go on foot."],
    ["He does not say", "He says «merg pe jos»."]],
    "He answers «merg pe jos», I go on foot.",
    {...ev("way", [1, 2], "{Are you going}[0] {on foot}[1+2] or[3] {by bus}[4+5]?", "{I am going}[0] {on foot}[1+2]. {How long}[3+4] {will I be}[5] {at the station}[6+7]?")}),
  ask("rd:1", "way", "How long will it take him?", "About twenty minutes", [
    ["About two minutes", "The answer is «douăzeci de minute», twenty minutes."],
    ["About ten minutes", "The answer is «douăzeci de minute», twenty minutes."],
    ["About twelve minutes", "The answer is «douăzeci de minute», twenty minutes."],
    ["About five minutes", "The answer is «douăzeci de minute», twenty minutes."],
    ["Exactly twenty minutes", "«cam» is about, so it is not exact."]],
    "The answer is «cam în douăzeci de minute», in about twenty minutes.",
    {...ev("way", [3], "{In about}[0+1] {twenty}[2+3] minutes[4].")}),
  ask("rd:2", "way", "What does the woman tell him to do at the traffic lights?", "Turn left", [
    ["Turn right", "She says «la stânga», turn left."],
    ["Go straight ahead", "She says to go straight ahead as far as the traffic lights, and then «la stânga»."],
    ["Take a bus", "The bus stop comes later, and she says «la stânga» here."],
    ["Wait", "She says «apoi la stânga», then turn left."],
    ["Go back", "She says «apoi la stânga», then turn left."]],
    "She says «până la semafor, apoi la stânga», as far as the traffic lights, then turn left.",
    {...ev("way", [4], "{Go straight ahead}[0+1+2] {as far as}[3+4] {the traffic lights}[5], then[6] {turn left}[7+8].")}),
  ask("rd:3", "way", "What is next to the chemist's?", "A bus stop", [
    ["A hotel", "She says «lângă farmacie este o stație de autobuz»."],
    ["A kiosk", "She says «lângă farmacie este o stație de autobuz»."],
    ["The station", "She says «lângă farmacie este o stație de autobuz»."],
    ["A restaurant", "She says «lângă farmacie este o stație de autobuz»."],
    ["Nothing", "She says there is a bus stop."]],
    "She says «lângă farmacie este o stație de autobuz», next to the chemist's there is a bus stop.",
    {...ev("way", [5], "{Next to}[0] {the chemist's}[1] {there is}[2] a[3] {bus stop}[4+5+6].")}),

  // ---- At the kiosk
  ask("rd:4", "kiosk", "What does the customer ask for first?", "Bus tickets", [
    ["A book of tickets", "He asks for a book of tickets only after the price."],
    ["A bus", "He says «tichete de autobuz», bus tickets."],
    ["A cup of tea", "He says «tichete de autobuz», bus tickets."],
    ["The way to the station", "He says «tichete de autobuz», bus tickets."],
    ["The price", "He asks the price after the kiosk offers a ticket or a book."]],
    "He says «vreau tichete de autobuz», I want bus tickets.",
    {...ev("kiosk", [0], "{Good day}[0+1]. {I want}[2] {bus tickets}[3+4+5], please[6+7].")}),
  ask("rd:5", "kiosk", "How much does a book of tickets cost?", "Ten lei", [
    ["Five lei", "The answer is «zece lei», ten lei."],
    ["Twenty lei", "The answer is «zece lei», ten lei."],
    ["Two lei", "The answer is «zece lei», ten lei."],
    ["Seven lei", "The answer is «zece lei», ten lei."],
    ["One hundred lei", "The answer is «zece lei», ten lei."]],
    "The answer is «un carnet costă zece lei», a book of tickets costs ten lei.",
    {...ev("kiosk", [2, 3], "{How much does}[0+1] a[2] {book of tickets}[3] cost?", "A[0] {book of tickets}[1] costs[2] ten[3] lei[4].")}),
  ask("rd:6", "kiosk", "How many tickets does the customer say are in a book?", "Ten", [
    ["Five", "He says «zece tichete», ten tickets."],
    ["Two", "He says «zece tichete», ten tickets."],
    ["Twenty", "He says «zece tichete», ten tickets."],
    ["Twelve", "He says «zece tichete», ten tickets."],
    ["He does not say", "He says «el are zece tichete», and the seller agrees."]],
    "He says «el are zece tichete», it has ten tickets, and the seller answers «așa este», that's right.",
    {...ev("kiosk", [4, 5], "Then[0] {I take}[1] a[2] {book of tickets}[3]. It[4] has[5] ten[6] tickets[7], {isn't that so}[8+9]?", "{That's right}[0+1]. {Here you are}[2].")}),
  ask("rd:7", "kiosk", "Where does the customer wait for the bus?", "At the stop next to the kiosk", [
    ["At the kiosk queue", "He is told «stați în stație», wait at the stop."],
    ["At the station", "He is told «stați în stație lângă chioșc»."],
    ["In the centre", "«spre centru» is where the bus goes."],
    ["Between the hotel and the restaurant", "He is told «lângă chioșc», next to the kiosk."],
    ["In the street", "He is told «stați în stație», wait at the stop."]],
    "He is told «stați în stație lângă chioșc», wait at the stop next to the kiosk.",
    {...ev("kiosk", [6, 7], "Thank you[0]. {Where from}[1+2] {do I catch}[3] {the bus}[4] {to the centre}[5+6]?", "{You wait}[0] {at the stop}[1+2] {next to}[3] {the kiosk}[4].")})
];
module.exports = {passages, items, forms: [], fake: [], later: [], test: 3};
