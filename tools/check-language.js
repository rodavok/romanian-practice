"use strict";
// Checks the language layer end to end on a made-up sample unit (tools/fixtures/sample), in a temporary content folder:
// the unit must author and validate, and a set of deliberately broken variants must each be refused.
// Usage: node tools/check-language.js
const fs = require("fs"), os = require("os"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, ".."), FIX = path.join(__dirname, "fixtures/sample");
const base = fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), "ro-lang-"));
let failures = 0;
const run = (script, dir) => cp.spawnSync("node", [script].concat(script.endsWith("validate.js") ? [] : []), {env: {...process.env, CONTENT_DIR: dir, AUTHOR_JS: path.join(ROOT, "tools/author.js")}, encoding: "utf8"});
function fresh(name, edit){
  const dir = path.join(base, name); fs.mkdirSync(path.join(dir, "authoring"), {recursive: true});
  for (const f of ["language.json", "endings.json"]) fs.copyFileSync(path.join(ROOT, "content", f), path.join(dir, f));
  let u = fs.readFileSync(path.join(FIX, "unit01.js"), "utf8"), r = fs.readFileSync(path.join(FIX, "unit01.read.js"), "utf8");
  if (edit) [u, r] = edit(u, r);
  fs.writeFileSync(path.join(dir, "authoring/unit01.js"), u); fs.writeFileSync(path.join(dir, "authoring/unit01.read.js"), r);
  return dir;
}
function expect(name, ok, detail){ console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : "\n" + detail}`); if (!ok) failures++; }
const author = dir => run(path.join(dir, "authoring/unit01.js"), dir);
const validate = dir => run(path.join(ROOT, "tools/validate.js"), dir);
const sub = (a, b) => (u, r) => { if (!u.includes(a) && !r.includes(a)) throw new Error("variant text not found: " + a); return [u.split(a).join(b), r.split(a).join(b)]; };

// the sample unit itself
{
  const d = fresh("good"), a = author(d);
  expect("sample unit authors", a.status === 0, a.stdout + a.stderr);
  if (a.status === 0){
    const v = validate(d); expect("sample unit validates", v.status === 0, v.stdout + v.stderr);
    const led = JSON.parse(fs.readFileSync(path.join(d, "ledger.json"), "utf8"))["1"].forms;
    expect("ledger holds «a», «are», a capitalised name and a hyphenated form", ["a", "are", "Maria", "într-o"].every(f => f in led), Object.keys(led).join(" "));
    expect("sentence-initial «Casa» resolved to the ledger's «casa»", "casa" in led && !("Casa" in led), Object.keys(led).join(" "));
  }
}
// variants that must be refused, by writeUnit or by the validator
const bad = [
  ["a marked word that is not in the ledger", sub("«mică» means small, but", "«grădina» means garden, but"), "author", /neither taught nor declared/],
  ["a multiple-choice item without tl", sub('{skill: "mean", few: true}', '{skill: "mean", few: true, tl: undefined}'), "author", /set tl: true/],
  ["a cedilla s in a plain field", sub('"Maria nu este aici."', '"Maria nu este aşici."'), "author", /cedilla|neither taught/],
  ["an ending that endings.json does not list", sub("takes «-ul»", "takes «-ilii»"), "validate", /not in content\/endings\.json/],
  ["an unbalanced marker", sub("«mică» means small, but the sentence", "«mică means small, but the sentence"), "validate", /unbalanced/],
  ["a marker inside a Romanian field", sub('"Casa este ___."', '"«Casa» este ___."'), "author", /are for English prose/],
  ["a Romanian word in a tl:true choice that is not taught", sub('["mică", "«mică» means small', '["grădina", "«mică» means small'), "author", /neither taught nor declared|wrong-only|declared/]
];
for (const [name, edit, stage, re] of bad){
  if (!stage) continue;
  const d = fresh(name.replace(/\W+/g, "-"), edit), a = author(d);
  if (stage === "author") expect(`refuses ${name}`, a.status !== 0 && re.test(a.stdout + a.stderr), a.stdout + a.stderr);
  else { const v = a.status === 0 ? validate(d) : a; expect(`refuses ${name}`, v.status !== 0 && re.test(v.stdout + v.stderr), v.stdout + v.stderr + "\n(author status " + a.status + ")"); }
}
fs.rmSync(base, {recursive: true, force: true});
console.log(failures ? `\n${failures} check(s) failed` : "\nall language checks passed");
process.exit(failures ? 1 : 0);
