"use strict";
// Shared helpers for the validator, build and authoring tools. The language comes from content/language.json.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
// CONTENT_DIR points the tools at another content folder (tools/check-language.js uses it to test a sample unit without touching content/)
const CONTENT = process.env.CONTENT_DIR ? path.resolve(process.env.CONTENT_DIR) : path.join(ROOT, "content");
const LANG = JSON.parse(fs.readFileSync(path.join(CONTENT, "language.json"), "utf8"));

const [OPEN, CLOSE] = LANG.mark;
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
const PUNCT = new RegExp("[" + [...LANG.punct].map(reEsc).join("") + "]", "g");
const SPAN = new RegExp(reEsc(OPEN) + "([^" + reEsc(CLOSE) + "]+)" + reEsc(CLOSE), "g");
const nfc = s => String(s).normalize("NFC");

// Romanian is written in Latin script, so a word cannot be told from an English one by its letters. Text is marked instead:
//  - plain fields are always Romanian (hi, say, ans, extra, vocab.hi, passage lines, tile choices) and need no marker;
//  - mixed English prose (q, why, explanations, titles) marks each Romanian word, phrase or ending with «…»;
//  - a multiple-choice item says whether its choices are Romanian with tl: true or false.
// A word ending named in prose starts or ends with a hyphen inside the marker, «-ul»; hyphens inside a word (într-o, m-am) are part of it.
const isEnding = w => /^-[^\s-]+$|^[^\s-]+-$/.test(w);
const endingCore = w => w.replace(/^-|-$/g, "");
const endingParts = w => w.replace(/[:;]+$/, "").split("/");
const endingsOnly = w => endingParts(w).every(isEnding);
const clean = w => nfc(w).replace(PUNCT, "");
const isNumber = w => /^\d+([.,]\d+)?$/.test(w);
const plainWords = s => nfc(s).split(/\s+/).map(clean).filter(w => w && w !== "___" && !isNumber(w));
// the text of each marked span in a string
const spans = s => [...nfc(s).matchAll(SPAN)].map(m => m[1]);
const stripMarks = s => String(s).replace(SPAN, "$1");
const hasMarks = s => spans(s).length > 0;
// Romanian word forms of a string. plain: the whole string is Romanian; otherwise only its marked spans are.
const tlTokens = (s, plain) => (plain ? plainWords(String(s)) : spans(String(s)).flatMap(plainWords)).filter(w => !endingsOnly(w));
// word endings named in a string (always marked)
const endingTokens = s => spans(String(s)).flatMap(plainWords).filter(endingsOnly).flatMap(endingParts);
// Sentence-initial capitals: a form is found as written, else with its first letter lowercased (Casa → casa, Maria stays Maria).
const lowerFirst = w => w.charAt(0).toLowerCase() + w.slice(1);
const fold = (w, has) => has(w) ? w : has(lowerFirst(w)) ? lowerFirst(w) : w;
// Word list used for alignment (same rule as the engine's words()): standalone punctuation is not a word.
const words = s => nfc(s).split(/\s+/).filter(w => w && !/^[.,;:!?…„“”"'’()‹›—–]+$/.test(w));
// A word with its punctuation stripped, for comparing with the ledger.
const bare = w => clean(w);
const alignTargets = en => {
  const out = [];
  String(en).replace(/(\{[^}]+\}|[^\s\[\]{}]+)\[([\d+]+)\]/g, (m, w, ix) => { ix.split("+").forEach(i => out.push(+i)); return m; });
  return out;
};
// Romanian comma-below ș ț are required; the cedilla forms ş ţ look the same and break ledger matching.
const cedilla = s => /[şţŞŢ]/.test(String(s));

function loadUnits(){
  return fs.readdirSync(CONTENT).filter(f => /^unit\d\d\.json$/.test(f)).sort()
    .map(f => Object.assign(JSON.parse(fs.readFileSync(path.join(CONTENT, f), "utf8")), {_file: f}));
}
const loadLedger = () => fs.existsSync(path.join(CONTENT, "ledger.json")) ? JSON.parse(fs.readFileSync(path.join(CONTENT, "ledger.json"), "utf8")) : {};
const loadEndings = () => JSON.parse(fs.readFileSync(path.join(CONTENT, "endings.json"), "utf8")).endings;

module.exports = {ROOT, CONTENT, LANG, OPEN, CLOSE, PUNCT, tlTokens, spans, stripMarks, hasMarks, isEnding, endingCore, endingTokens, fold, lowerFirst, words, bare, alignTargets, cedilla, nfc, loadUnits, loadLedger, loadEndings};
