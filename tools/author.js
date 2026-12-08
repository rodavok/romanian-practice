"use strict";
// Helpers for content/authoring/unitNN.js scripts. Each script declares the unit's taught forms
// (with romanisation) and any wrong-only forms, builds items, and calls writeUnit().
// writeUnit() fills the unit's ledger entry with every taught form actually used and refuses
// any Hindi token that is neither taught (this unit or earlier) nor declared as a distractor.
const fs = require("fs"), path = require("path");
const {ROOT, hiTokens, loadLedger} = require("./lib");

const plainEn = s => s.replace(/\[[\d+]+\]/g, "").replace(/[{}]/g, "");

// Gap-fill item: the English (with alignment marks) is shown as the cue.
function gap(id, hi, en, a, wrong, why, extra = {}){
  return Object.assign({id, t: "mc", q: `Fill the gap: “${plainEn(en)}”`, hi, say: hi.replace("___", a), en, a, wrong}, why ? {why} : {}, extra);
}
// Meaning item: a Hindi sentence, choose the English.
function meaning(id, hi, a, wrong, why){
  return Object.assign({id, t: "mc", q: "What does this sentence mean?", hi, audio: true, a, wrong}, why ? {why} : {});
}
const mc = (id, q, a, wrong, why, extra = {}) => Object.assign({id, t: "mc", q, a, wrong}, why ? {why} : {}, extra);
// Question on a reading passage (unit.passages[p]). `say` (optional, with `en`) is the passage line that answers it:
// it is highlighted, read aloud and aligned after the answer, so it must be one whole line of the passage.
const ask = (id, p, q, a, wrong, why, extra = {}) => Object.assign({id, t: "mc", p, q, a, wrong}, why ? {why} : {}, extra);
// Evidence for a passage question: evFor(passages)(passageId, [line, line?], enForLine, enForLine?) → {say, en}.
// Each English alignment numbers its own line's words from 0; they are shifted and joined here.
const evFor = passages => (p, lines, ...ens) => {
  const hi = lines.map(i => passages[p].hi[i]); let off = 0;
  const en = ens.map((e, k) => {
    const s = e.replace(/\[(\d+(?:\+\d+)*)\]/g, (m, g) => "[" + g.split("+").map(x => +x + off).join("+") + "]");
    off += hi[k].split(/\s+/).filter(w => w && !/^[।?!,.…]+$/.test(w)).length;
    return s;
  }).join(" ");
  return {say: hi.join(" "), en};
};
const tiles = (id, en, ans, wrong, extra = {}) => Object.assign({id, t: "tiles", en, ans, wrong}, extra);

// Agreement explanations for -ā adjectives (and कैसा/कितना).
function agreeWhy(chosen){
  if (/(ी|ई)$/.test(chosen)) return `${chosen} is the -ī form, which goes with feminine nouns, singular or plural.`;
  if (/(े|ए)$/.test(chosen)) return `${chosen} is the -e form, which goes with masculine plural nouns and with आप, तुम and respected people.`;
  if (/(ा|या)$/.test(chosen)) return `${chosen} is the -ā form, which goes only with a masculine singular noun.`;
  return `${chosen} is not the right form here.`;
}

// more: {item id: [[choice, explanation], …]} extra wrong choices appended to fixed mc items, strongest first
// (Standard shows the answer and the first three wrong choices, Hard the first five).
// few: ids of mc items that have fewer than five plausible wrong choices (listed in PROGRESS.md).
// later: {form: romanisation} real forms not taught by this unit and not in any unit's ledger, allowed only in
// wrong choices and their explanations. Forms a later unit teaches are allowed there automatically.
// Both go to unit.untaught, which never pads tile banks (unlike fake → distractors).
function writeUnit(n, unit, {forms, fake = {}, later = {}, more = {}, few = []}){
  // reading passages: content/authoring/unitNN.read.js → {forms, fake, later, passages, items, more, few, test}
  const rfile = path.join(__dirname, "../content/authoring", `unit${String(n).padStart(2, "0")}.read.js`);
  if (fs.existsSync(rfile)){
    const R = require(rfile);
    forms = {...forms, ...R.forms}; fake = {...fake, ...R.fake}; later = {...later, ...R.later}; more = {...more, ...R.more}; few = [...few, ...(R.few || [])];
    unit.passages = R.passages;
    unit.skills = {...unit.skills, read: "Reading passages"};
    unit.lessons = unit.lessons.filter(l => l.id !== "read").concat({id: "read", title: "Read and answer", desc: "A short passage, then questions about it", skill: "read", items: R.items});
    // the unit test takes questions from the passages too, without growing past its size: the largest lesson gives up the places
    const t = {...unit.test}, k = R.test ?? Math.min(2, R.items.length);
    for (let i = 0; i < k; i++){ // one place at a time from whichever lesson has the most (never below one)
      const big = Object.keys(t).filter(x => x !== "vocab" && x !== "read" && t[x] > 1).sort((a, b) => t[b] - t[a])[0];
      if (big) t[big]--;
    }
    t.read = k; unit.test = t;
  }
  const ledgerPath = path.join(ROOT, "content/ledger.json");
  const ledger = loadLedger();
  const earlier = new Set(), laterTr = {};
  Object.keys(ledger).filter(k => +k < n).forEach(k => Object.keys(ledger[k].forms).forEach(f => earlier.add(f)));
  Object.keys(ledger).filter(k => +k > n).forEach(k => Object.assign(laterTr, ledger[k].forms));
  const used = {}, distractors = {}, untaught = {}, problems = [];
  const byId = {}; unit.lessons.forEach(l => l.items.forEach(it => byId[it.id] = it));
  for (const [id, add] of Object.entries(more)){
    const it = byId[id];
    if (!it || it.t !== "mc") { problems.push(`more: “${id}” is not a multiple-choice item`); continue; }
    it.wrong = [...it.wrong, ...add];
  }
  few.forEach(id => { if (byId[id]) byId[id].few = true; else problems.push(`few: no item “${id}”`); });
  const take = (s, where, wrongOnly) => hiTokens(s || "").forEach(t => {
    if (earlier.has(t)) return;
    if (forms[t] != null) { used[t] = forms[t]; return; }
    if (fake[t] != null) { if (!wrongOnly) problems.push(`${where}: “${t}” is a distractor form but appears outside a wrong choice/explanation`); distractors[t] = fake[t]; return; }
    const lt = later[t] ?? laterTr[t];
    if (lt != null) { if (!wrongOnly) problems.push(`${where}: “${t}” is not taught yet but appears outside a wrong choice/explanation`); untaught[t] = lt; return; }
    problems.push(`${where}: “${t}” is neither taught nor declared`);
  });
  unit.vocab.forEach(v => take(v.hi, "vocab"));
  for (const l of unit.lessons){
    take(l.title, l.id);
    for (const it of l.items){
      [it.hi, it.say, it.a, it.q, it.why, it.order].forEach(s => take(s, it.id));
      (it.ans || []).forEach(s => take(s, it.id));
      (it.wrong || []).forEach(([c, e]) => { take(c, it.id + " wrong", true); take(e, it.id + " explanation", true); });
    }
  }
  Object.entries(unit.passages || {}).forEach(([id, p]) => { take(p.title, "passage " + id); p.hi.forEach(l => take(l, "passage " + id)); });
  Object.keys(unit.gloss || {}).forEach(g => take(g, "gloss"));
  if (problems.length){ console.error(problems.join("\n")); process.exit(1); }
  // Declared fakes are kept even when no item uses them: Hard level pads sentence building with them.
  Object.keys(fake).forEach(t => { if (!earlier.has(t) && forms[t] == null) distractors[t] = fake[t]; });
  unit.distractors = distractors;
  if (Object.keys(untaught).length) unit.untaught = untaught; else delete unit.untaught;
  const prev = ledger[String(n)] || {};
  ledger[String(n)] = {forms: used, grammar: unit._grammar || prev.grammar || []};
  delete unit._grammar;
  const ordered = {};
  Object.keys(ledger).sort((a, b) => a - b).forEach(k => ordered[k] = ledger[k]);
  fs.writeFileSync(ledgerPath, JSON.stringify(ordered, null, 1) + "\n");
  const file = path.join(ROOT, `content/unit${String(n).padStart(2, "0")}.json`);
  fs.writeFileSync(file, JSON.stringify(unit, null, 1) + "\n");
  const unusedForms = Object.keys(forms).filter(f => !used[f] && !earlier.has(f));
  const count = unit.lessons.reduce((a, l) => a + l.items.length, 0);
  const short = unit.lessons.flatMap(l => l.items).filter(it => it.t === "mc" && it.wrong.length < 5 && !it.few).map(it => it.id);
  console.log(`unit${n}: ${count} items, ${Object.keys(used).length} new ledger forms, ${Object.keys(distractors).length} distractors, ${Object.keys(untaught).length} untaught wrong-only forms` +
    (short.length ? `\n  mc items with fewer than 5 wrong choices: ${short.join(" ")}` : "") + (unusedForms.length ? `\n  declared but unused: ${unusedForms.join(" ")}` : ""));
}

module.exports = {gap, meaning, mc, ask, evFor, tiles, agreeWhy, writeUnit, plainEn};
