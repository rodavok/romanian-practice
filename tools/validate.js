"use strict";
// Validates every content/unitNN.json against content/ledger.json. Exit code 1 on any error.
// Usage: node tools/validate.js [unitNumber]
const {hiTokens, endingTokens, endingCore, words, alignTargets, loadUnits, loadLedger, loadEndings, isHi} = require("./lib");
const ENDINGS = loadEndings();
// a choice counts as Hindi when it has Hindi beyond word endings such as -वा-
const hiPart = s => isHi(String(s).split(/\s+/).filter(w => !/^-[ऀ-ॿ]+-?[:;,.]*$/.test(w)).join(" "));

const ledger = loadLedger();
const units = loadUnits();
const only = process.argv[2] ? +process.argv[2] : null;
let errors = 0, warnings = 0;
const err = (u, where, msg) => { errors++; console.log(`ERROR unit${u.n} ${where}: ${msg}`); };
const warn = (u, where, msg) => { warnings++; console.log(`warn  unit${u.n} ${where}: ${msg}`); };

// All romanisations known anywhere (ledger of every unit + every unit's distractors).
const allTr = {};
for (const k of Object.keys(ledger)) Object.assign(allTr, ledger[k].forms);
const ledgerForms = new Set(); for (const k of Object.keys(ledger)) Object.keys(ledger[k].forms).forEach(f => ledgerForms.add(f));
for (const u of units) Object.assign(allTr, u.distractors || {}, u.untaught || {});

// Sound-colour glyph data (content/glyphs.json, from tools/glyphs.js) must cover every taught form.
{
  const fs = require("fs"), path = require("path");
  const gf = path.join(__dirname, "../content/glyphs.json");
  if (fs.existsSync(gf)){
    const g = JSON.parse(fs.readFileSync(gf, "utf8"));
    const miss = [...Object.keys(allTr).filter(f => ledgerForms.has(f)), ...Object.keys(ENDINGS)].filter(f => !g.words[f]);
    if (miss.length){ errors++; console.log(`ERROR glyphs.json: ${miss.length} ledger form(s) have no sound-colour data (run node tools/glyphs.js): ${miss.slice(0, 8).join(" ")}${miss.length > 8 ? " …" : ""}`); }
  }
}
// Motu's greetings (content/authoring/greetings.js): every word taught by the line's unit, with a romanisation and an English gloss.
{
  const G = require("../content/authoring/greetings.js"), byUnit = {};
  for (const k of Object.keys(ledger)) byUnit[k] = new Set(Object.keys(ledger).filter(j => +j <= +k).flatMap(j => Object.keys(ledger[j].forms)));
  G.forEach((g, i) => {
    const at = `greetings.js line ${i + 1} (${g.hi})`, taught = byUnit[String(g.u)];
    if (!taught){ errors++; console.log(`ERROR ${at}: no unit ${g.u}`); return; }
    if (!g.en){ errors++; console.log(`ERROR ${at}: no English`); }
    if (g.if && g.if !== "yesterday"){ errors++; console.log(`ERROR ${at}: unknown condition “${g.if}”`); }
    hiTokens(g.hi).forEach(t => { if (!taught.has(t)){ errors++; console.log(`ERROR ${at}: “${t}” is not in the ledger for unit ${g.u} or earlier`); } else if (!allTr[t]){ errors++; console.log(`ERROR ${at}: no romanisation for “${t}”`); } });
  });
}

// Word pages index (content/words.json, from tools/words.js) must be current, and its hand-made tables must check out.
{
  const fs = require("fs");
  const {build, OUT} = require("./words");
  const {data, problems} = build();
  problems.forEach(p => { errors++; console.log(`ERROR words: ${p}`); });
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== JSON.stringify(data)){ errors++; console.log("ERROR words.json is missing or out of date (run node tools/words.js)"); }
}
for (const u of units){
  if (only && u.n !== only) continue;
  const taught = new Set();
  for (const k of Object.keys(ledger)) if (+k <= u.n) Object.keys(ledger[k].forms).forEach(f => taught.add(f));
  if (!ledger[String(u.n)]) err(u, "ledger", "no ledger entry for this unit");
  const dis = u.distractors || {};
  const gloss = Object.assign({}, ...units.filter(x => x.n <= u.n).map(x => x.gloss || {}));
  const hasTr = t => allTr[t] != null && allTr[t] !== "";
  const checkTr = (where, s) => { if (!s) return; hiTokens(s).forEach(t => { if (!hasTr(t)) err(u, where, `no romanisation for “${t}”`); });
    endingTokens(s).forEach(t => { if (ENDINGS[endingCore(t)] == null) err(u, where, `ending “${t}” is not in content/endings.json`); }); };
  const checkTaught = (where, s) => s && hiTokens(s).forEach(t => { if (!taught.has(t)) err(u, where, `“${t}” is not in the ledger for unit ${u.n} or earlier`); });
  const unt = u.untaught || {};
  const checkWrongForm = (where, s) => s && hiTokens(s).forEach(t => { if (!taught.has(t) && !(t in dis) && !(t in unt)) err(u, where, `wrong choice “${t}” is neither taught nor declared in distractors or untaught`); });
  const checkAlign = (where, en, hiSentence) => {
    if (!en) return;
    const toks = words(hiSentence), tg = alignTargets(en);
    if (!tg.length) err(u, where, "English sentence has no alignment marks");
    tg.forEach(i => { if (i < 0 || i >= toks.length) err(u, where, `alignment mark [${i}] is outside the ${toks.length}-word sentence`); });
    toks.forEach((w, i) => { const c = w.replace(/[।?!,.…]/g, ""); if (isHi(c) && !tg.includes(i) && !gloss[c]) err(u, where, `Hindi word ${i} “${c}” is neither aligned nor glossed`); });
  };

  // Vocabulary
  const seenV = new Set();
  (u.vocab || []).forEach((v, i) => {
    const w = `vocab[${i}] ${v.hi}`;
    if (!v.hi || !v.en || !v.c) err(u, w, "needs hi, en and c");
    if (v.c === "n" && !/^[mf]$/.test(v.g || "")) err(u, w, "noun needs gender m or f");
    if (seenV.has(v.hi)) err(u, w, "duplicate vocabulary entry"); seenV.add(v.hi);
    checkTr(w, v.hi); checkTaught(w, v.hi);
  });
  for (const t of Object.keys(dis)) if (!dis[t]) err(u, "distractors", `“${t}” has no romanisation`);
  for (const t of Object.keys(unt)) { if (!unt[t]) err(u, "untaught", `“${t}” has no romanisation`); if (taught.has(t)) err(u, "untaught", `“${t}” is already taught`); }

  // Reading passages: every sentence taught and romanised; every passage used; every question's passage exists
  const passages = u.passages || {}, usedPass = new Set();
  for (const [pid, p] of Object.entries(passages)){
    const w = `passage ${pid}`;
    if (!Array.isArray(p.hi) || !p.hi.length) { err(u, w, "passage needs hi: an array of sentences"); continue; }
    if (!p.title) err(u, w, "passage needs a title");
    checkTr(w, p.title); p.hi.forEach(l => { checkTr(w, l); checkTaught(w, l); });
  }
  const ids = new Set(), lessonIds = new Set();
  let count = 0;
  for (const l of u.lessons || []){
    if (lessonIds.has(l.id)) err(u, l.id, "duplicate lesson id"); lessonIds.add(l.id);
    if (["words", "listen", "match", "test", "mistakes"].includes(l.id)) err(u, l.id, "reserved lesson id");
    if (!["vocab","listen","build"].includes(l.skill) && (!u.skills || !u.skills[l.skill])) err(u, l.id, `skill “${l.skill}” not declared in unit skills`);
    checkTr(l.id + " title", l.title);
    for (const it of l.items){
      count++;
      const w = `${l.id}/${it.id}`;
      if (!it.id) { err(u, l.id, "item without id"); continue; }
      if (ids.has(it.id)) err(u, w, "duplicate item id"); ids.add(it.id);
      if (it.skill && !u.skills[it.skill]) err(u, w, `skill “${it.skill}” not declared`);
      const wrong = it.wrong || [];
      wrong.forEach(([c, e], k) => {
        if (!e || !String(e).trim()) err(u, w, `wrong choice “${c}” has no explanation`);
        checkTr(w + " wrong", c); checkWrongForm(w + " wrong", c); checkTr(w + " explanation", e);
      });
      [it.q, it.why].forEach(s => checkTr(w, s));
      if (!it.why || !String(it.why).trim()) err(u, w, "no why (the rule shown after any answer)");
      if (it.p != null){
        usedPass.add(it.p);
        if (it.t !== "mc") err(u, w, "only multiple-choice items can have a passage");
        if (!passages[it.p]) err(u, w, `passage “${it.p}” does not exist`);
        else if (it.say){ // the same test as passLines in src/engine.js
          const hi = passages[it.p].hi;
          if (!hi.some((l, i) => l === it.say || hi.slice(i + 1).some(m => l + " " + m === it.say)))
            err(u, w, "say must be one whole sentence of the passage, or two joined by a space in passage order (the lines highlighted after the answer)");
        }
      }
      if (it.t === "mc"){
        if (it.a == null) err(u, w, "no answer");
        const opts = [it.a, ...wrong.map(x => x[0])];
        if (new Set(opts).size !== opts.length) err(u, w, "choices contain duplicates (or the answer is also listed as wrong)");
        if (wrong.length < 2) err(u, w, "needs at least two wrong choices");
        else if (wrong.length > 5) err(u, w, `has ${wrong.length} wrong choices: Hard shows only the first five`);
        else if (wrong.length < 5 && !it.few) err(u, w, `has ${wrong.length} wrong choices: Hard shows five (mark it few if no more are plausible)`);
        if (!opts.includes(it.a)) err(u, w, "answer missing from choices");
        [it.hi, it.say, it.a].forEach(s => { checkTr(w, s); checkTaught(w, s); });
        if (hiPart(it.a) !== wrong.every(x => hiPart(x[0])) && wrong.length) warn(u, w, "answer and wrong choices mix scripts");
        if (it.en){
          if (!it.say) err(u, w, "en alignment given without say");
          else checkAlign(w, it.en, it.say);
        }
        if (it.hi && it.hi.includes("___") && !it.say) warn(u, w, "gap item without say: no audio or alignment after answering");
      } else if (it.t === "tiles"){
        if (!Array.isArray(it.ans) || !it.ans.length) { err(u, w, "tiles item needs ans"); continue; }
        it.ans.forEach(t => { checkTr(w, t); checkTaught(w, t); });
        (it.alt || []).forEach(a => { a.forEach(t => checkTaught(w + " alt", t)); const pool = it.ans.slice(); if (!a.every(t => { const i = pool.indexOf(t); if (i < 0) return false; pool.splice(i, 1); return true; })) err(u, w, "alt answer may only use tiles from ans"); });
        if (wrong.length < 2) err(u, w, "needs at least two extra tiles");
        wrong.forEach(([c]) => { if (it.ans.includes(c)) err(u, w, `extra tile “${c}” is also in the answer`); });
        if (new Set(wrong.map(x => x[0])).size !== wrong.length) err(u, w, "duplicate extra tiles");
        checkAlign(w, it.en, it.ans.join(" "));
      } else err(u, w, `unknown item type “${it.t}”`);
    }
  }
  for (const pid of Object.keys(passages)) if (!usedPass.has(pid)) err(u, `passage ${pid}`, "no question uses this passage");
  for (const k of Object.keys(u.test || {})) if (k !== "vocab" && !lessonIds.has(k)) err(u, "test", `test draws from unknown lesson “${k}”`);
  const vocabItems = (u.vocab || []).length;
  console.log(`unit${u.n}: ${count} fixed items in ${(u.lessons || []).length} lessons, ${vocabItems} vocabulary words`);
}
console.log(errors ? `\n${errors} error(s), ${warnings} warning(s)` : `\nOK, ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
