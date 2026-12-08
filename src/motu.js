/* ---- the mascot: Ursu, a squat brown bear in a blue-yellow-red scarf. (The identifiers still say "motu": the
   module began as the Hindi app's peachick, and keeping the names means a different mascot can be swapped in
   here without touching the rest of the app.) One hidden sprite of shared shapes (motuDefs, added once to
   <body> because every render replaces #app and the answer panel), and motuSVG(mood) for each picture.
   Moods: hello, right, wrong ("Not quite"), wow (goal, level up, a passed run, with a martisor charm), rest
   (home before today's first answer: asleep in a nightcap), judge (the APK's practice reminders: lids down,
   one brow up, arms crossed). Speaking is not a mood: while speak() is playing, body.motu-talk opens the mouth
   and shows sound waves on whatever pose is up. The bear only reacts to answers; it never times or hides anything.
   The fur colours are CSS custom properties (--m-body, --m-belly…), which reach into the shared shapes through
   <use>, so the colour picked in the shop (src/rewards.js) and each swatch there can differ. ---- */
function motuDefs(){
  if (document.getElementById("motu-defs")) return;
  const defs = `
<clipPath id="motu-scarfclip"><path d="M47,134Q100,158 153,134L151,150Q100,174 49,150Z"/></clipPath>
<g id="motu-ears"><circle cx="56" cy="70" r="19" style="fill:var(--m-dark,#74472c)"/><circle cx="56" cy="70" r="10" style="fill:var(--m-pad,#d9a77a)"/>
  <circle cx="144" cy="70" r="19" style="fill:var(--m-dark,#74472c)"/><circle cx="144" cy="70" r="10" style="fill:var(--m-pad,#d9a77a)"/></g>
<g id="motu-body">
  <ellipse cx="72" cy="176" rx="18" ry="10" style="fill:var(--m-dark,#74472c)"/><ellipse cx="128" cy="176" rx="18" ry="10" style="fill:var(--m-dark,#74472c)"/>
  <ellipse cx="72" cy="178" rx="8" ry="4" style="fill:var(--m-pad,#d9a77a)"/><ellipse cx="128" cy="178" rx="8" ry="4" style="fill:var(--m-pad,#d9a77a)"/>
  <ellipse cx="100" cy="120" rx="56" ry="58" style="fill:var(--m-body,#8c5a3a)"/><ellipse cx="100" cy="148" rx="34" ry="26" style="fill:var(--m-belly,#c99a6d)"/></g>
<ellipse id="motu-arm" rx="13" ry="24" style="fill:var(--m-dark,#74472c)"/>
<g id="motu-scarf"><g clip-path="url(#motu-scarfclip)"><rect x="0" y="130" width="76" height="70" fill="#2a5bd7"/><rect x="76" y="130" width="48" height="70" fill="#f2ab12"/><rect x="124" y="130" width="80" height="70" fill="#d62839"/></g></g>
<g id="motu-face"><ellipse cx="100" cy="112" rx="26" ry="20" style="fill:var(--m-snout,#dcb48a)"/><ellipse cx="100" cy="102" rx="9" ry="6" fill="#2a1b14"/><ellipse cx="97" cy="100" rx="2.6" ry="1.5" fill="#6f625a"/>
  <ellipse cx="62" cy="110" rx="8" ry="5" fill="#ff7a9a" opacity="0.45"/><ellipse cx="138" cy="110" rx="8" ry="5" fill="#ff7a9a" opacity="0.45"/></g>
<g id="motu-eye"><circle cx="76" cy="92" r="6.5" fill="#2a1b14"/><circle cx="78" cy="90" r="2.2" fill="#fff"/></g>
<path id="motu-smile" d="M100,108V114M100,114Q92,122 85,116M100,114Q108,122 115,116" fill="none" stroke="#2a1b14" stroke-width="2.6" stroke-linecap="round"/>
<path id="motu-frown" d="M100,108V112M90,122Q100,114 110,122" fill="none" stroke="#2a1b14" stroke-width="2.6" stroke-linecap="round"/>
<path id="motu-flat" d="M100,108V114M90,119H110" fill="none" stroke="#2a1b14" stroke-width="2.6" stroke-linecap="round"/>
<g id="motu-open"><path d="M88,113Q100,136 112,113Z" fill="#5a1f2a"/><ellipse cx="100" cy="124" rx="6.5" ry="4" fill="#e8607e"/></g>
<g id="motu-oh"><ellipse cx="100" cy="122" rx="6" ry="8" fill="#5a1f2a"/></g>
<g id="motu-cap"><path d="M44,92C42,46 90,12 134,28C156,36 162,66 156,92Q100,60 44,92Z" fill="#2a5bd7"/>
  <path d="M44,92Q100,60 156,92" fill="none" stroke="#f2ab12" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="30" r="8" fill="#f2ab12"/></g>
<path id="motu-sp" d="M0,-10Q2,-2 10,0Q2,2 0,10Q-2,2 -10,0Q-2,-2 0,-10Z" fill="#f2ab12"/>
<path id="motu-wave" d="M166,52Q174,64 166,76M178,44Q190,64 178,84" fill="none" stroke-linecap="round"/>
<g id="motu-garland"><path d="M62,152Q100,188 138,152" fill="none" stroke="#d62839" stroke-width="5" stroke-linecap="round"/>
  <path d="M62,152Q100,188 138,152" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="5 7" stroke-linecap="round"/>
  <circle cx="100" cy="171" r="8" fill="#f2ab12"/><circle cx="100" cy="171" r="4" fill="#ffd96b"/></g>`;
  document.body.insertAdjacentHTML("afterbegin", `<svg id="motu-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);
}

/* viewBox: one 200 x 200 box for every mood so the feet stay on one line; crop (the answer panel) trims the empty space above */
function motuSVG(mood, o){
  o = o || {};
  const [y, hh] = o.crop ? [30, 170] : [0, 200], h = o.h || 80, w = 200, u = (id, a) => `<use href="#motu-${id}"${a || ""}/>`;
  const arm = (x, yy, r) => u("arm", ` transform="translate(${x} ${yy}) rotate(${r})"`);
  const eyes = (a = "") => u("eye", a) + u("eye", ` x="48"${a}`);
  const mouth = (shut, open) => `<g class="m-shut">${u(shut)}</g><g class="m-open">${u(open || "open")}</g>`;
  const waves = `<g class="m-waves">${u("wave", ` class="m-wh"`)}${u("wave", ` class="m-wv"`)}</g>`;
  const arcs = d => `<path d="${d}" stroke="#2a1b14" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  const brows = d => `<path d="${d}" style="stroke:var(--m-brow,#2a1b14)" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
  const sp = (x, yy, s) => `<use href="#motu-sp" class="m-sp" transform="translate(${x} ${yy})${s ? ` scale(${s})` : ""}"/>`;
  const base = (arms) => u("ears") + u("body") + arms + u("scarf") + u("face");
  const down = arm(46, 134, 18) + arm(154, 134, -18);
  let g;
  if (mood === "right") g = base(arm(40, 108, -28) + arm(160, 108, 28)) + arcs("M68,94Q76,84 84,94M116,94Q124,84 132,94") + u("open") + sp(168, 46, 1.1) + sp(32, 52, 0.8) + waves;
  else if (mood === "wrong") g = `<g transform="rotate(-5 100 150)">${base(down)}${eyes()}${brows("M66,84L86,88M134,84L114,88")}${mouth("frown")}</g>`
    + `<circle class="m-qb" cx="166" cy="40" r="20"/><text class="m-q" x="166" y="49" text-anchor="middle">?</text>` + waves;
  else if (mood === "wow") g = base(arm(34, 92, -38) + arm(166, 92, 38))
    + `<g transform="translate(76 92) scale(1.25) translate(-76 -92)">${u("eye")}</g><g transform="translate(124 92) scale(1.25) translate(-124 -92)">${u("eye")}</g>`
    + brows("M64,78Q74,70 86,78M136,78Q126,70 114,78") + u("oh") + u("garland") + sp(170, 40, 1.1) + sp(30, 44, 0.8) + sp(24, 86, 0.5) + waves;
  else if (mood === "rest") g = base(down) + arcs("M68,92Q76,99 84,92M116,92Q124,99 132,92") + u("flat") + u("cap")
    + `<text class="m-z" x="168" y="46">z</text><text class="m-z m-z2" x="180" y="26">z</text>`;
  else if (mood === "judge"){
    /* side-eye under heavy lids, one brow up and one flat, mouth a line, arms crossed over the belly */
    const lid = x => `<path d="M${x - 8},92A8,8 0 0 1 ${x + 8},92Z" style="fill:var(--m-body,#8c5a3a)"/><path d="M${x - 8},92H${x + 8}" stroke="#2a1b14" stroke-width="2.4" stroke-linecap="round"/>`;
    const crossed = `<ellipse cx="100" cy="152" rx="40" ry="11" transform="rotate(-10 100 152)" style="fill:var(--m-dark,#74472c)"/><ellipse cx="100" cy="150" rx="40" ry="11" transform="rotate(10 100 150)" style="fill:var(--m-dark,#74472c)"/>`;
    g = base(crossed) + eyes(` transform="translate(3 2)"`) + lid(76) + lid(124) + brows("M64,76Q76,66 88,76M114,84H134") + u("flat")
      + `<circle class="m-qb" cx="168" cy="40" r="20"/><text class="m-q" x="168" y="46" text-anchor="middle">…</text>`;
  }
  else g = base(arm(46, 134, 18) + arm(162, 98, -28)) + eyes() + mouth("smile") + waves;
  return `<svg class="motu m-${mood}${o.cls ? " " + o.cls : ""}" viewBox="0 ${y} ${w} ${hh}" width="${Math.round(h * w / hh)}" height="${h}" aria-hidden="true" focusable="false">${g}</svg>`;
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
