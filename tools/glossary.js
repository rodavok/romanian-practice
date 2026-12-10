"use strict";
// Builds and checks the glossary of grammar terms (content/authoring/glossary.js). tools/build.js puts the result in
// the app as DATA.gloss, tools/validate.js reports its problems, and tools/words.js copies it into content/words.json
// once word pages are on. The glossary works with word pages off: terms are unlocked and linked from explanations.
// Each term opens with the first unit whose questions, explanations, wrong-choice notes or vocabulary glosses use
// it, matched the way the app matches it (glMatcher, the same function as in src/gloss.js), with «marked»
// Romanian left out. Its sentences are checked like explanations: a full stop at the end, every Romanian word
// taught by the sentence's unit, every ending in content/endings.json.
// Usage: node tools/glossary.js   (prints each term with its unit, or the problems)
const fs = require("fs"), path = require("path");
const {CONTENT, OPEN, CLOSE, tlTokens, endingTokens, endingCore, fold, loadUnits, loadLedger, loadEndings} = require("./lib");
const SRC = path.join(CONTENT, "authoring/glossary.js");

/* Glossary term matcher, shared with the app (src/gloss.js has the same function): one pattern over every term,
   longest first, so “question word” is one term and not part of another. find(text) lists the term ids met. */
function glMatcher(terms){
  const alts = terms.flatMap(([id, ms]) => ms.map(src => ({id, src, re: new RegExp(`^(?:${src})$`, "i")}))).sort((a, b) => b.src.length - a.src.length);
  const all = new RegExp(`\\b(?:${alts.map(a => a.src).join("|")})\\b`, "gi");
  const which = s => (alts.find(a => a.re.test(s)) || {}).id;
  return {all, which, find: text => [...new Set([...String(text).matchAll(all)].map(x => which(x[0])).filter(Boolean))]};
}

const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const MARKED = new RegExp(`${reEsc(OPEN)}[^${reEsc(CLOSE)}]*${reEsc(CLOSE)}`, "g");
const english = s => String(s).replace(MARKED, " ");

/* {gloss: {id: {u, t, m, d, r?}}, problems: [...]}; rulesOut: rule pages that exist (for a term's `rules`) */
function buildGlossary(rulesOut){
  const problems = [], out = {};
  if (!fs.existsSync(SRC)) return {gloss: out, problems};
  delete require.cache[require.resolve(SRC)];
  const GL = require(SRC).terms;
  const units = loadUnits(), ledger = loadLedger(), ENDINGS = loadEndings();
  const FU = {}; // first unit of each taught form
  Object.keys(ledger).sort((a, b) => a - b).forEach(k => Object.keys(ledger[k].forms).forEach(f => { if (FU[f] == null) FU[f] = +k; }));
  const taughtBy = (w, u) => { const f = fold(w, x => FU[x] != null); return FU[f] != null && FU[f] <= u; };

  const m = glMatcher(GL.map(t => [t.id, t.match])), firstU = {};
  units.slice().sort((a, b) => a.n - b.n).forEach(u => [...u.vocab.map(v => v.en), ...u.lessons.flatMap(l => l.items.flatMap(it => [it.q, it.why, ...(it.wrong || []).map(w => w[1])]))]
    .filter(Boolean).forEach(text => m.find(english(text)).forEach(id => { if (firstU[id] == null) firstU[id] = u.n; })));
  const ids = new Set();
  for (const t of GL){
    const where = `glossary.js ${t.id}`, u0 = firstU[t.id];
    if (ids.has(t.id)) problems.push(`${where}: duplicate id`); ids.add(t.id);
    if (u0 == null){ problems.push(`${where}: no question or explanation uses this term`); continue; }
    const d = t.def.map(x => typeof x === "string" ? [u0, x] : x).map(([u, s]) => {
      if (u < u0) problems.push(`${where}: a sentence is set for unit ${u}, before the term is first met (unit ${u0})`);
      if (!/[.!?]”?$/.test(s)) problems.push(`${where}: “${s}” should end with a full stop`);
      tlTokens(s).forEach(w => { if (!taughtBy(w, u)) problems.push(`${where}: “${w}” is not taught by unit ${u}`); });
      endingTokens(s).forEach(e => { if (ENDINGS[endingCore(e)] == null) problems.push(`${where}: ending “${e}” is not in content/endings.json`); });
      return [u, s];
    });
    (t.rules || []).forEach(r => { if (!rulesOut || !rulesOut[r]) problems.push(`${where}: unknown rule “${r}”`); });
    out[t.id] = {u: u0, t: t.title, m: t.match, d, ...(t.rules ? {r: t.rules} : {})};
  }
  return {gloss: out, problems};
}

if (require.main === module){
  const {gloss, problems} = buildGlossary();
  if (problems.length){ console.error(problems.join("\n")); process.exit(1); }
  Object.entries(gloss).sort((a, b) => a[1].u - b[1].u).forEach(([id, t]) => console.log(`unit ${t.u}  ${t.t} (${id}), ${t.d.length} sentence(s)`));
  console.log(`${Object.keys(gloss).length} glossary terms`);
}
module.exports = {buildGlossary, glMatcher, english};
