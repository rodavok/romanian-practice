"use strict";
// Writes docs/img/ursu.svg, the README's picture of Ursu cheering a right answer, drawn by the app's own
// motuSVG (src/motu.js) so it always matches the app. The sparkles keep their twinkle (an SVG shown through
// <img> still animates). Usage: node tools/readme-art.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");

// run motu.js with a stub document that keeps what motuDefs() inserts
let inserted = "";
const ctx = {document: {getElementById: () => null, body: {insertAdjacentHTML: (_, h) => { inserted = h; }, classList: {toggle(){}}}}, setTimeout, clearTimeout};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "src/motu.js"), "utf8") + "\nthis.motuSVG = motuSVG; this.motuDefs = motuDefs;", ctx);
ctx.motuDefs();
const defs = inserted.match(/<defs>([\s\S]*)<\/defs>/)[1];

const H = 140;
const svg = ctx.motuSVG("right", {h: H})
  .replace(/^<svg [^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${H}" height="${H}" role="img" aria-label="Ursu the bear cheering a right answer">`
    + `<title>Ursu the bear cheering a right answer</title>`
    + `<style>.m-waves{display:none}@media (prefers-reduced-motion:no-preference){.m-sp{animation:tw 1.6s ease-in-out infinite alternate}}@keyframes tw{0%{opacity:.35}100%{opacity:1}}</style>`
    + `<defs>${defs}</defs>`);
fs.mkdirSync(path.join(ROOT, "docs/img"), {recursive: true});
fs.writeFileSync(path.join(ROOT, "docs/img/ursu.svg"), svg + "\n");
console.log("wrote docs/img/ursu.svg");
