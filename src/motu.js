/* ---- Motu (मोटू), the peachick mascot. One hidden sprite of shared shapes (motuDefs, added once to
   <body> because every render replaces #app and the answer panel), and motuSVG(mood) for each picture.
   Moods: hello, right, wrong ("Not quite"), wow (goal, level up, a passed run), rest (home before today's
   first answer), judge (the APK's practice reminders: lids down, one brow up, wings folded). Speaking is not a mood: while speak() is playing, body.motu-talk opens the beak and shows
   sound waves on whatever pose is up. Motu only reacts to answers; it never times or hides anything.
   The plumage colours are CSS custom properties (--m-body, --m-fan…), which reach into the shared shapes
   through <use>, so the colour picked in the shop (src/rewards.js) and each swatch there can differ. ---- */
function motuDefs(){
  if (document.getElementById("motu-defs")) return;
  const fanEye = (a, r, s) => `<use href="#motu-es" transform="translate(0 24) rotate(${a}) translate(0 ${-r})${s ? ` scale(${s})` : ""}"/>`;
  const outer = [-90, -72, -54, -36, -18, 0, 18, 36, 54, 72, 90], inner = [-81, -63, -45, -27, -9, 9, 27, 45, 63, 81];
  const defs = `
<g id="motu-es"><path d="M0,-12C8,-12 11,-4 10,2C9,8 4,12 0,14C-4,12 -9,8 -10,2C-11,-4 -8,-12 0,-12Z" style="fill:var(--m-eye1,#ffc04d)"/><path d="M0,-6C5,-6 6.5,-1 6,2.5C5.5,6 2.5,8 0,9.5C-2.5,8 -5.5,6 -6,2.5C-6.5,-1 -5,-6 0,-6Z" style="fill:var(--m-eye2,#2f4fc0)"/></g>
<g id="motu-fan"><path d="M0,24L-102.7,40.3A18,18 0 0 1 -102.7,7.7A18,18 0 0 1 -92.7,-23.2A18,18 0 0 1 -73.5,-49.5A18,18 0 0 1 -47.2,-68.7A18,18 0 0 1 -16.3,-78.7A18,18 0 0 1 16.3,-78.7A18,18 0 0 1 47.2,-68.7A18,18 0 0 1 73.5,-49.5A18,18 0 0 1 92.7,-23.2A18,18 0 0 1 102.7,7.7A18,18 0 0 1 102.7,40.3Z" style="fill:var(--m-fan,#1f9a73)"/>
  <g style="stroke:var(--m-fanln,#168062)" stroke-width="1.5" stroke-linecap="round">${outer.map(a => `<line x1="0" y1="-20" x2="0" y2="-104" transform="translate(0 24) rotate(${a})"/>`).join("")}</g>
  ${inner.map(a => fanEye(a, 62, 0.72)).join("")}${outer.map(a => fanEye(a, 95)).join("")}</g>
<g id="motu-tail"><path d="M4,26C52,24 106,44 142,68C150,73 150,81 141,83C104,90 48,90 2,72Z" style="fill:var(--m-fan,#1f9a73)"/>
  <path d="M30,34C70,36 104,50 136,68M30,46C70,50 110,62 144,76M30,60C70,66 110,74 140,81" style="stroke:var(--m-fanln,#168062)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <use href="#motu-es" transform="translate(72 56) rotate(100) scale(0.8)"/><use href="#motu-es" transform="translate(100 66) rotate(100) scale(0.68)"/><use href="#motu-es" transform="translate(124 74) rotate(100) scale(0.55)"/></g>
<g id="motu-body">
  <path d="M-14,68l-6,10M-14,68l0,12M-14,68l6,10M14,68l-6,10M14,68l0,12M14,68l6,10" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M0,-30Q-4,-44 -12,-53M0,-30Q0,-46 0,-58M0,-30Q4,-44 12,-53" style="stroke:var(--m-wing,#2853c0)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <g style="fill:var(--m-crest,#22a87e)"><ellipse cx="-13" cy="-55" rx="3.8" ry="5.8" transform="rotate(-35 -13 -55)"/><ellipse cx="0" cy="-61" rx="3.8" ry="5.8"/><ellipse cx="13" cy="-55" rx="3.8" ry="5.8" transform="rotate(35 13 -55)"/></g>
  <path d="M0,-36C32,-36 52,-12 54,18C56,50 32,72 0,72C-32,72 -56,50 -54,18C-52,-12 -32,-36 0,-36Z" style="fill:var(--m-body,#2f5fd0)"/>
  <path d="M-34,32C-26,16 26,16 34,32C38,52 22,68 0,69C-22,68 -38,52 -34,32Z" style="fill:var(--m-belly,#4b7ce8)"/>
  <path d="M-53,12C-55,36 -44,58 -24,66C-36,52 -40,34 -38,16C-42,10 -49,9 -53,12Z" style="fill:var(--m-wing,#2853c0)"/>
  <path d="M53,12C55,36 44,58 24,66C36,52 40,34 38,16C42,10 49,9 53,12Z" style="fill:var(--m-wing,#2853c0)"/>
  <ellipse cx="-34" cy="30" rx="7" ry="5" fill="#f6407e" opacity="0.35"/><ellipse cx="34" cy="30" rx="7" ry="5" fill="#f6407e" opacity="0.35"/>
  <ellipse cx="-19" cy="12" rx="15" ry="13" fill="#ffffff"/><ellipse cx="19" cy="12" rx="15" ry="13" fill="#ffffff"/></g>
<path id="motu-eye" d="M-8.553,10.995A9.5,9.5 0 1 1 -16.995,2.553A6,6 0 0 0 -8.553,10.995Z" fill="#1b1233"/>
<path id="motu-shut" d="M-6,23C-3,20 3,20 6,23C4,28 2,31 0,33C-2,31 -4,28 -6,23Z" fill="#ff8a3d"/>
<g id="motu-open"><path d="M-5,26Q0,37 5,26Z" fill="#d9662a"/><path d="M-7,21Q0,18 7,21L0,27Z" fill="#ff8a3d"/></g>
<g id="motu-oh"><ellipse cx="0" cy="30" rx="5" ry="6.5" fill="#d9662a"/><path d="M-7,20Q0,17 7,20L0,25Z" fill="#ff8a3d"/></g>
<path id="motu-sp" d="M0,-10Q2,-2 10,0Q2,2 0,10Q-2,2 -10,0Q-2,-2 0,-10Z" fill="#ffc04d"/>
<path id="motu-wave" d="M61,2Q68,14 61,26M72,-6Q82,14 72,34" fill="none" stroke-linecap="round"/>
<g id="motu-garland"><g fill="#ff9a1f"><circle cx="40" cy="30" r="7"/><circle cx="28.3" cy="48.4" r="7"/><circle cx="0" cy="56" r="7"/><circle cx="-28.3" cy="48.4" r="7"/><circle cx="-40" cy="30" r="7"/></g>
  <g fill="#ffc04d"><circle cx="37" cy="40" r="7"/><circle cx="15.3" cy="54" r="7"/><circle cx="-15.3" cy="54" r="7"/><circle cx="-37" cy="40" r="7"/></g></g>`;
  document.body.insertAdjacentHTML("afterbegin", `<svg id="motu-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);
}

/* viewBoxes: x and width per pose; full height keeps the feet on one line in every mood, crop (the answer
   panel) trims the space under an open fan so Motu stays the same size there whether the fan is up or down */
const MOTU_X = {open:[-124, 248], wide:[-134, 268], tail:[-62, 214]};
function motuSVG(mood, o){
  o = o || {};
  const pose = mood === "wow" ? "wide" : mood === "wrong" || mood === "rest" || mood === "judge" ? "tail" : "open";
  const [x, w] = MOTU_X[pose], [y, hh] = !o.crop ? [-110, 202] : pose === "tail" ? [-70, 162] : [-106, 160];
  const h = o.h || 80, u = (id, a) => `<use href="#motu-${id}"${a || ""}/>`;
  const eyes = (a = "") => u("eye", a) + u("eye", ` x="36"${a}`);
  const beak = `<g class="m-shut">${u("shut")}</g><g class="m-open">${u("open")}</g>`;
  const waves = `<g class="m-waves">${u("wave", ` class="m-wh"`)}${u("wave", ` class="m-wv"`)}</g>`;
  const arcs = d => `<path d="${d}" stroke="#1b1233" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
  const brows = d => `<path d="${d}" style="stroke:var(--m-brow,#1b2f7a)" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
  const sp = (t, s) => `<use href="#motu-sp" class="m-sp" transform="translate(${t})${s ? ` scale(${s})` : ""}"/>`;
  let g;
  if (mood === "right") g = u("fan") + u("body") + arcs("M-27,13Q-18,1 -9,13M9,13Q18,1 27,13") + u("open") + sp("100 -80") + sp("-104 -64", 0.7) + waves;
  else if (mood === "wrong") g = u("tail") + `<g transform="rotate(-8 0 20)">${u("body")}${eyes(` transform="translate(1 -3)"`)}${brows("M-30,-6Q-20,-11 -10,-11M30,-6Q20,-11 10,-11")}${beak}</g>`
    + `<circle class="m-qb" cx="76" cy="-44" r="20"/><text class="m-q" x="76" y="-35" text-anchor="middle">?</text>` + waves;
  else if (mood === "wow") g = `<g transform="translate(0 24) scale(1.12) translate(0 -24)">${u("fan")}</g>` + u("body")
    + `<g transform="translate(-18 12) scale(1.12) translate(18 -12)">${u("eye")}</g><g transform="translate(18 12) scale(1.12) translate(-18 -12)">${u("eye", ` x="36"`)}</g>`
    + brows("M-29,-6Q-19,-13 -9,-8M29,-6Q19,-13 9,-8") + u("oh") + u("garland") + sp("116 -70") + sp("-116 -80", 0.8) + sp("-92 -98", 0.5) + waves;
  else if (mood === "rest") g = u("tail") + u("body") + `<path d="M-27,12Q-18,19 -9,12M9,12Q18,19 27,12" stroke="#1b1233" stroke-width="4" stroke-linecap="round" fill="none"/>` + u("shut")
    + `<text class="m-z" x="44" y="-30">z</text><text class="m-z m-z2" x="58" y="-50">z</text>`;
  else if (mood === "judge"){
    /* side-eye under heavy lids, one brow up and one flat, beak shut, wings folded like crossed arms */
    const lid = cx => `<path d="M${cx - 16},10A16,14 0 0 1 ${cx + 16},10Z" style="fill:var(--m-body,#2f5fd0)"/>`;
    g = u("tail") + `<g transform="rotate(4 0 70)">${u("body")}`
      + `<circle cx="-27" cy="17" r="7" fill="#1b1233"/><circle cx="11" cy="17" r="7" fill="#1b1233"/>`
      + lid(-19) + lid(19) + arcs("M-35,10L-3,10M3,10L35,10")
      + brows("M-33,-11Q-22,-23 -8,-14M8,-4Q20,-7 33,-5") + u("shut")
      + `<path d="M-52,24C-38,40 -6,48 22,43C28,42 30,51 23,53C-6,59 -40,52 -54,38Z" style="fill:var(--m-wing,#2853c0)"/>`
      + `<path d="M52,30C38,46 6,54 -22,49C-28,48 -30,57 -23,59C6,65 40,58 54,44Z" style="fill:var(--m-wing,#2853c0)"/></g>`
      + `<circle class="m-qb" cx="80" cy="-42" r="20"/><text class="m-q" x="80" y="-36" text-anchor="middle">…</text>`;
  }
  else g = u("fan") + u("body") + eyes() + beak + waves;
  return `<svg class="motu m-${mood}${o.cls ? " " + o.cls : ""}" viewBox="${x} ${y} ${w} ${hh}" width="${Math.round(h * w / hh)}" height="${h}" aria-hidden="true" focusable="false">${g}</svg>`;
}

/* speaking: on when speak() starts a reading, off when that same reading ends or fails. Each call gets a
   number, so a reading that was cancelled and ends late can't switch off the one that replaced it. */
let motuN = 0, motuT = 0;
function motuTalk(on, n){
  if (on){ n = ++motuN; clearTimeout(motuT); motuT = setTimeout(() => motuTalk(false, n), 12000); }
  else if (n !== motuN) return n;
  document.body.classList.toggle("motu-talk", !!on);
  return n;
}
