"use strict";
// Unit 1 (book pp. 2–13). The items were ported once from pilot/index.html and are frozen in unit01.base.json
// (with the unit's taught forms). This script adds the extra wrong choices in unit01.more.js and writes the unit.
const {writeUnit} = require("../../tools/author");
const base = require("./unit01.base.json");
const M = require("./unit01.more");

const unit = JSON.parse(JSON.stringify(base.unit));
const fake = unit.distractors || {};
delete unit.distractors;
writeUnit(1, unit, {forms: base.forms, fake: {...fake, ...M.fake}, later: M.later, more: M.more, few: M.few});
