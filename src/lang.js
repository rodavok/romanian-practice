"use strict";
/* The language this app teaches (content/language.json, embedded by tools/build.js as APP_DATA.lang) and the helpers that depend on it.
   Romanian is Latin script, so a word cannot be told from an English one by its letters. Text is marked instead (content/SCHEMA.md):
   plain fields (hi, say, ans, vocab, passage lines, the choices of an item with tl: true) are Romanian already, and in mixed English prose
   each Romanian word, phrase or ending is wrapped in «…» (LANG.mark). An item's tl says whether its choices are Romanian. */
const LANG = window.APP_DATA.lang;
const MK_OPEN = LANG.mark[0], MK_CLOSE = LANG.mark[1];
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
const PUNCT_CLASS = [...LANG.punct].map(reEsc).join("");
const PUNCT_G = new RegExp("[" + PUNCT_CLASS + "]", "g"), PUNCT_ONLY = new RegExp("^[" + PUNCT_CLASS + "]+$");
const MARK_RE = new RegExp(reEsc(MK_OPEN) + "([^" + reEsc(MK_CLOSE) + "]+)" + reEsc(MK_CLOSE), "g");
const stripPunct = w => String(w).normalize("NFC").replace(PUNCT_G, "");
const stripMarks = s => String(s).replace(MARK_RE, "$1");
const hasMarks = s => new RegExp(MARK_RE.source).test(String(s));
/* a word ending named in prose starts or ends with a hyphen, «-ul»; a hyphen inside a word (într-o) is part of it */
const isEndingSpan = w => /^-[^\s-]+$|^[^\s-]+-$/.test(w);
const words = s => String(s).split(/\s+/).filter(w => w && !PUNCT_ONLY.test(w));
const genderLabel = g => (LANG.genders.find(x => x.id === g) || {label: g}).label;
/* are an item's choices (and the answer) Romanian? tiles always are; other items say so with tl */
const tlOf = it => it.t === "tiles" || it.tl === true;
