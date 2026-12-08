/* ---- rewards beyond XP. Two kinds, kept apart on purpose:
   - streak rewards (PERKS): features that open at a best-ever streak (streakCalc in src/fun.js), so they never
     lock again when a streak ends. Ursu's greeting, the word of the day, "Your Romanian so far", review rounds.
   - the pearl shop (SHOP): looks only. Mărțișoare (the red-and-white charms given on 1 March) come from the first 100% on each lesson or unit test,
     worked out from best scores (which sync as a max), less what the shop items cost (app.owned, merged as a
     union in mergeFun). The choice in use is app.look {confetti, motu, accent, voice}. ---- */
const PEARL = {lesson:10, test:25};
const PERKS = [
  {id:"greet", days:3, icon:"💬", name:`Ursu speaks ${LANG.name}`, desc:`Ursu greets you in ${LANG.name} on the home page, using words you have learnt`},
  {id:"wotd", days:7, icon:"📜", name:"Word of the day", desc:"A word from your units on the home page every day"},
  {id:"sofar", days:14, icon:"🌳", name:`Your ${LANG.name} so far`, desc:"Every word you have studied, unit by unit"},
  {id:"modes", days:25, icon:"🎧", name:"Review rounds", desc:"Listening, sentence-building and grand-mix rounds from completed units"}
];
const perkOn = id => streakNow().best >= PERKS.find(p => p.id === id).days;
const MOTU_PAL = {
  brown:{name:"Brown", body:"#8c5a3a", belly:"#c99a6d", dark:"#74472c", snout:"#dcb48a", pad:"#d9a77a", brow:"#2a1b14"},
  honey:{name:"Honey", body:"#c48a3c", belly:"#e7bf7e", dark:"#a06d28", snout:"#f0d6a4", pad:"#f0c88a", brow:"#4a2e12"},
  cinnamon:{name:"Cinnamon", body:"#a8512f", belly:"#d98d63", dark:"#86391f", snout:"#e8b48f", pad:"#e5a080", brow:"#3a170a"},
  black:{name:"Black", body:"#3b3535", belly:"#6a6060", dark:"#2a2525", snout:"#8a7f78", pad:"#8a7068", brow:"#141010"},
  cream:{name:"Cream", body:"#ece6dc", belly:"#fbf8f1", dark:"#cfc5b6", snout:"#f6f0e4", pad:"#e8c9bd", brow:"#5a4a3c"}
};
const ACCENTS = {tricolour:{name:"Tricolour", sw:["#2150b8", "#f2ab12", "#d62839"]}, sunflower:{name:"Sunflower", sw:["#8a5a00", "#f2ab12", "#ffd23f"]},
  poppy:{name:"Poppy", sw:["#b3202f", "#e03a3e", "#ff6b6b"]}, fir:{name:"Fir", sw:["#1f6f4a", "#1f8a5a", "#3dbd7d"]}, plum:{name:"Plum", sw:["#6a3fb5", "#9b6cf0", "#c4a6ff"]}};
const CONFETTI_NAMES = {classic:"Paper confetti", poppy:"Poppy petals", sunflower:"Sunflower petals", daisy:"Daisies"};
const SHOP = [
  ...["poppy", "sunflower", "daisy"].map(k => ({id:"cf-" + k, kind:"confetti", key:k, name:CONFETTI_NAMES[k], price:60})),
  ...["honey", "cinnamon", "black", "cream"].map(k => ({id:"mo-" + k, kind:"motu", key:k, name:`${MOTU_PAL[k].name} Ursu`, price:80})),
  ...["sunflower", "poppy", "fir", "plum"].map(k => ({id:"ac-" + k, kind:"accent", key:k, name:`${ACCENTS[k].name} colours`, price:100})),
  {id:"voice", kind:"voice", name:"Choose the reading voice", price:150}
];
const SHOP_FREE = {confetti:"classic", motu:"brown", accent:"tricolour"};
const SHOP_KINDS = [["confetti", "Confetti", "Thrown when you pass a lesson, reach a goal or level up."], ["motu", "Ursu's colours", "Brown bears come in other colours too."],
  ["accent", "App colours", "The accent colour of buttons, bars and highlights, in light and dark mode."], ["voice", "Reading voice", `Pick which voice reads ${LANG.name} aloud.`]];

/* ---- pearls ---- */
function pearlsEarned(){
  return UNITS.reduce((a, u) => { const b = ust(u).best; return a + u._lessons.reduce((s, l) => s + (b[l.id] === 100 ? (l.test ? PEARL.test : PEARL.lesson) : 0), 0); }, 0);
}
const pearlsSpent = () => Object.values(app.owned).reduce((a, o) => a + ((o && o[1]) || 0), 0);
const pearls = () => Math.max(0, pearlsEarned() - pearlsSpent()); // never below 0, even if two devices spent the same pearls offline
const owns = id => !!app.owned[id];
/* the pearls a run just earned: its lesson's first 100% (results() passes the best score from before the run) */
const pearlsFor = (lesson, before, pct) => pct === 100 && before !== 100 ? (lesson.test ? PEARL.test : PEARL.lesson) : 0;
function pearlSVG(h){  /* a martisor: a red-and-white twisted cord with a small gold charm (the function name is from the Hindi app's pearls) */
  return `<svg class="pearl" viewBox="0 0 20 20" width="${h}" height="${h}" aria-hidden="true" focusable="false"><path d="M3.5,2.5Q10,13 16.5,2.5" fill="none" stroke="#d62839" stroke-width="2.6" stroke-linecap="round"/><path d="M3.5,2.5Q10,13 16.5,2.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="2.2 2.6" stroke-linecap="round"/><circle cx="10" cy="14" r="4.6" fill="#f2ab12" stroke="#b88710" stroke-width=".9"/><circle cx="10" cy="14" r="2.2" fill="#ffd96b"/></svg>`;
}

/* ---- the look in use: app colours on <html>, Ursu's fur as custom properties ---- */
const motuVars = k => Object.entries(MOTU_PAL[k] || {}).filter(([p]) => p !== "name").map(([p, c]) => `--m-${p}:${c}`).join(";");
function lookOf(kind){ const L = app.look || {}, k = L[kind] || (kind === "motu" ? L.moti : undefined);  /* L.moti: the key before Moti became Ursu */ return k && (k === SHOP_FREE[kind] || owns(`${kind === "confetti" ? "cf" : kind === "motu" ? "mo" : "ac"}-${k}`)) ? k : SHOP_FREE[kind]; }
function applyLook(){
  const h = document.documentElement, ac = lookOf("accent");
  if (ac === "tricolour") h.removeAttribute("data-accent"); else h.setAttribute("data-accent", ac);
  Object.entries(MOTU_PAL[lookOf("motu")]).forEach(([p, c]) => { if (p !== "name") h.style.setProperty("--m-" + p, c); });
}

/* ---- reading voices: every browser voice for the language, plus the claude.ai voices when the hosted page offers them.
   Only offered where there are two or more to choose from. app.look.voice is "web:<voiceURI>" or "cloud:<name>". ---- */
const CLOUD_VOICES = ["buttery", "airy", "glassy", "rounded"];
function voiceChoices(){
  const out = [];
  if ("speechSynthesis" in window) speechSynthesis.getVoices().filter(v => /^hi(-|_|$)/i.test(v.lang)).forEach(v => out.push({id:"web:" + v.voiceURI, name:v.name, v}));
  if (cloudTTS && !window.RomanianAndroid) CLOUD_VOICES.forEach(n => out.push({id:"cloud:" + n, name:`Claude voice: ${n[0].toUpperCase() + n.slice(1)}`}));
  return out;
}
/* what speak() should use: {web: SpeechSynthesisVoice} or {cloud: name}, or null for the usual order */
function chosenVoice(){
  const id = owns("voice") && app.look && app.look.voice;
  if (!id) return null;
  if (id.startsWith("cloud:")) return cloudTTS && !window.RomanianAndroid ? {cloud:id.slice(6)} : null;
  const c = voiceChoices().find(x => x.id === id);
  return c && c.v ? {web:c.v} : null;
}

/* ---- streak rewards ---- */
function streakToasts(s0, s1){
  if (s1.ghee > s0.ghee) setTimeout(() => { toast(`<span class="ti">${gheeSVG(34)}</span><span><b>A log for the fire!</b><small>Your ${s1.streak}-day streak earned it. If you miss a day, it keeps your fire burning. You have ${s1.ghee} of ${GHEE_MAX}.</small></span>`); sfx("badge"); }, 500);
  PERKS.filter(p => s0.best < p.days && s1.best >= p.days).forEach((p, i) => setTimeout(() => {
    toast(`<span class="ti">${p.icon}</span><span><b>Unlocked: ${esc(p.name)}</b><small>${esc(p.desc)}. A ${p.days}-day streak opened it.</small></span>`); sfx("badge");
  }, 1300 + i * 900));
}
/* home: the next streak reward, under the week */
function perkNextHTML(best){
  const p = PERKS.find(x => best < x.days);
  if (!p) return "";
  return `<p class="note perknext">${p.icon} <b>${esc(p.name)}</b> opens at a ${p.days}-day streak. Your best so far is ${best}.</p>`;
}
function perksHTML(){
  const best = streakNow().best;
  return `<details class="badges perks"><summary>Streak rewards <span class="bcount">${PERKS.filter(p => best >= p.days).length} of ${PERKS.length}</span></summary>
    <p class="note">They open at a streak of that many days, and stay open when a streak ends. Your best streak is ${best} ${best === 1 ? "day" : "days"}. Every 7th day of a streak also brings a spare log (up to ${GHEE_MAX}), which keeps your fire burning through a missed day.</p>
    <div class="bgrid">${PERKS.map(p => `<div class="badge${best >= p.days ? " got" : ""}"><span class="bi">${p.icon}</span><b>${esc(p.name)}</b><small>${best >= p.days ? esc(p.desc) : `A ${p.days}-day streak`}</small></div>`).join("")}</div></details>`;
}
/* the day's pick from a list: the same all day, so re-renders don't shuffle it */
const dayPick = (n, salt) => { let h = (today() * 2654435761 + salt * 40503) >>> 0; h = (h ^ (h >>> 13)) >>> 0; h = Math.imul(h, 2246822519) >>> 0; return ((h ^ (h >>> 16)) >>> 0) % n; };
function greetHTML(){
  const G = DATA.greetings || [];
  if (!G.length || !perkOn("greet")) return "";
  // only units begun, so Ursu uses words you have met (not every unit "Unlock every unit" opens)
  const max = Math.max(UNITS[0].n, ...UNITS.filter(u => Object.keys(ust(u).best).length).map(u => u.n)), pool = G.filter(g => g.u <= max && (g.if !== "yesterday" || xpOn(today() - 1) > 0));
  if (!pool.length) return "";
  const g = pool[dayPick(pool.length, 1)];
  return `<span class="greet" data-say="${esc(g.hi)}" role="button" tabindex="0" title="Hear it">${hiHTML(g.hi)} <small class="pgloss">${esc(g.en)}</small></span>`;
}
function wotdHTML(){
  if (!perkOn("wotd") || !WX) return "";
  wpIndex();
  const max = wpMax(), hs = Object.keys(WX.heads).filter(h => !/\s/.test(h) && wpHeadVisible(h, max) && wpFirstEn(h, max)).sort();
  if (!hs.length) return "";
  const h = hs[dayPick(hs.length, 2)], u = wpHeadUnit(h);
  return `<section class="wotd"><div class="wotd-h"><small>Word of the day</small><small>Unit ${u}</small></div>
    <div class="wotd-row"><button class="wotd-w" data-wp="${esc(h)}" title="Open the word page"><span class="hi" lang="${LANG.code}">${hiColHTML(h)}</span><span class="tr">${esc(tr(h))}</span></button>
    <span class="wotd-en">${esc(wpFirstEn(h, max))}</span>${hasAudio() ? `<button class="spk" data-say="${esc(h)}" aria-label="Hear it">${SPK}</button>` : ""}</div></section>`;
}
function sofarHTML(){
  if (!perkOn("sofar") || !WX) return "";
  wpIndex();
  const studied = UNITS.filter(u => Object.keys(ust(u).best).length), set = new Set(studied.map(u => u.n)), max = wpMax();
  if (!studied.length) return "";
  const by = {}; Object.keys(WX.heads).forEach(h => { const n = wpHeadUnit(h); if (set.has(n) && wpFirstEn(h, max)) (by[n] = by[n] || []).push(h); });
  const nw = Object.values(by).reduce((a, x) => a + x.length, 0), gold = UNITS.reduce((a, u) => a + u._lessons.filter(l => ust(u).best[l.id] === 100).length, 0);
  const gc = glCount();
  return `<details class="badges sofar"><summary>Your ${LANG.name} so far <span class="bcount">${nw} words</span></summary>
    <div class="sofar-stats"><span><b>${nw}</b><small>words studied</small></span><span><b>${studied.length}</b><small>units begun</small></span><span><b>${UNITS.filter(passed).length}</b><small>tests passed</small></span><span><b>${gold}</b><small>lessons at 100%</small></span><span><b>${gc.n}</b><small>grammar terms met</small></span></div>
    ${studied.filter(u => by[u.n]).map(u => `<h3>Unit ${u.n}: ${esc(u.title)} <small>${by[u.n].length} words</small></h3><div class="wchips">${by[u.n].sort((a, b) => a.localeCompare(b, "hi")).map(h => wpChip(h, wpFirstEn(h, max))).join("")}</div>`).join("")}
  </details>`;
}
/* review rounds (the 25-day reward): unit-less runs from completed units, like the daily review */
const MODES = [
  {id:"mode-listen", title:"Listening round", desc:"Hear a word from your completed units, pick its meaning", audio:true,
    make:done => shuffle(done.flatMap(u => u._V.map(w => [u, w]))).slice(0, 12).map(([u, w]) => vocabItem(u, w, "listen"))},
  {id:"mode-build", title:"Sentence round", desc:"Build sentences from every completed unit",
    make:done => sample(done.flatMap(u => Object.values(u._items).filter(i => i.t === "tiles")), 12)},
  {id:"mode-mix", title:"Grand mix", desc:"Twenty questions from all your completed units",
    make:done => sample(done.flatMap(u => Object.values(u._items).filter(i => i.t !== "listen" || hasAudio())), 20)}
];
function modesHTML(done){
  if (!perkOn("modes") || !done.length) return "";
  return MODES.map(m => `<button class="lesson" data-mode="${m.id}" ${m.audio && !hasAudio() ? "disabled" : ""}><span class="n">${m.id === "mode-listen" ? "🎧" : m.id === "mode-build" ? "🧩" : "🎲"}</span><span><b>${esc(m.title)}</b><small>${esc(m.desc)}</small></span><span class="score">Round</span></button>`).join("");
}

/* ---- the shop ---- */
function shopItemHTML(it){
  const mine = owns(it.id), cur = it.kind !== "voice" && lookOf(it.kind) === it.key, bal = pearls();
  let prev = "";
  if (it.kind === "confetti") prev = `<button class="chip shtry" data-try="${it.key}">Try</button>`;
  else if (it.kind === "motu") prev = `<span class="shmotu" style="${motuVars(it.key)}">${motuSVG("hello", {h:54})}</span>`;
  else if (it.kind === "accent") prev = `<span class="shsw" data-accent-sw="${it.key}">${ACCENTS[it.key].sw.map(c => `<i style="background:${c}"></i>`).join("")}</span>`;
  if (it.kind === "voice" && !mine && voiceChoices().length < 2) return `<div class="shitem"><b>${esc(it.name)}</b><small class="note">Only one ${LANG.name} voice is available here, so there is nothing to choose between. The claude.ai page offers more.</small><span class="score">${pearlSVG(14)} ${it.price}</span></div>`;
  const act = mine ? (it.kind === "voice" ? "" : cur ? `<span class="score ok">In use</span>` : `<button class="chip" data-use="${it.id}">Use</button>`)
    : bal >= it.price ? `<button class="chip shbuy" data-buy="${it.id}">${pearlSVG(14)} ${it.price}</button>` : `<span class="score" title="${it.price - bal} more mărțișoare needed">${pearlSVG(14)} ${it.price}</span>`;
  return `<div class="shitem${mine ? " got" : ""}">${prev}<b>${esc(it.name)}</b>${act}</div>`;
}
function shopFreeHTML(kind){
  const cur = lookOf(kind) === SHOP_FREE[kind];
  const name = kind === "confetti" ? CONFETTI_NAMES.classic : kind === "motu" ? `${MOTU_PAL.brown.name} Ursu` : `${ACCENTS.tricolour.name} colours`;
  const prev = kind === "confetti" ? `<button class="chip shtry" data-try="classic">Try</button>` : kind === "motu" ? `<span class="shmotu" style="${motuVars("brown")}">${motuSVG("hello", {h:54})}</span>`
    : `<span class="shsw">${ACCENTS.tricolour.sw.map(c => `<i style="background:${c}"></i>`).join("")}</span>`;
  return `<div class="shitem got">${prev}<b>${esc(name)}</b>${cur ? `<span class="score ok">In use</span>` : `<button class="chip" data-usefree="${kind}">Use</button>`}</div>`;
}
function voicePickHTML(){
  if (!owns("voice")) return "";
  const vs = voiceChoices(), cur = (app.look || {}).voice || "";
  if (vs.length < 2) return `<p class="note">Only one ${LANG.name} voice is available here, so there is nothing to choose between. Other browsers and the claude.ai page may offer more.</p>`;
  return `<div class="shvoices" role="group" aria-label="Reading voice"><button class="chip" data-voice="" aria-pressed="${!cur}">Default</button>${vs.map(v => `<button class="chip" data-voice="${esc(v.id)}" aria-pressed="${cur === v.id}">${esc(v.name)}</button>`).join("")}</div>`;
}
function shopHTML(){
  const bal = pearls();
  return `<details class="badges shop" id="shop"><summary>Mărțișor shop <span class="bcount">${pearlSVG(16)} ${bal}</span></summary>
    <p class="note">Mărțișoare (the red-and-white charms people give each other on 1 March) come from your first 100% on each lesson (${PEARL.lesson}) and each unit test (${PEARL.test}). Spend them on new looks. Nothing here changes the lessons.</p>
    ${SHOP_KINDS.map(([k, t, d]) => `<h3>${esc(t)}</h3><p class="note">${esc(d)}</p><div class="shgrid">${k !== "voice" ? shopFreeHTML(k) : ""}${SHOP.filter(i => i.kind === k).map(shopItemHTML).join("")}</div>${k === "voice" ? voicePickHTML() : ""}`).join("")}
    <p class="note shmsg" role="status"></p></details>`;
}
let shopConfirm = null;
function wireRewards(){
  const redraw = rerender;
  root.querySelectorAll("[data-try]").forEach(b => b.onclick = () => { const r = b.getBoundingClientRect(); confetti(90, {style:b.dataset.try, x:r.left + r.width / 2, y:r.top, spread:9}); });
  root.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
    const it = SHOP.find(x => x.id === b.dataset.buy);
    if (!it || owns(it.id) || pearls() < it.price) return;
    if (shopConfirm !== it.id){ // the first tap asks, the second buys
      shopConfirm = it.id;
      root.querySelectorAll("[data-buy]").forEach(x => { if (x !== b) x.innerHTML = `${pearlSVG(14)} ${SHOP.find(y => y.id === x.dataset.buy).price}`; });
      b.innerHTML = `Buy for ${it.price}?`; b.classList.add("ask"); return;
    }
    shopConfirm = null;
    app.owned[it.id] = [Date.now(), it.price];
    if (it.kind !== "voice") app.look[it.kind] = it.key;
    save(); applyLook(); sfx("badge"); redraw();
    toast(`<span class="ti">${pearlSVG(30)}</span><span><b>${esc(it.name)}</b><small>${it.kind === "voice" ? "Pick a voice in the shop." : "Now in use. Switch any time in the shop."}</small></span>`);
    if (it.kind === "confetti") confetti(140);
  });
  root.querySelectorAll("[data-use]").forEach(b => b.onclick = () => { const it = SHOP.find(x => x.id === b.dataset.use); if (!it || !owns(it.id)) return; app.look[it.kind] = it.key; save(); applyLook(); redraw(); });
  root.querySelectorAll("[data-usefree]").forEach(b => b.onclick = () => { app.look[b.dataset.usefree] = SHOP_FREE[b.dataset.usefree]; save(); applyLook(); redraw(); });
  root.querySelectorAll("[data-voice]").forEach(b => b.onclick = () => { app.look.voice = b.dataset.voice; save(); redraw(); speak(LANG.sample); });
  root.querySelectorAll("[data-say]").forEach(b => { b.onclick = e => { e.stopPropagation(); speak(b.dataset.say); }; b.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); b.click(); } }; });
  root.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => {
    const m = MODES.find(x => x.id === b.dataset.mode), items = m.make(UNITS.filter(passed));
    if (items.length) begin({id:m.id, title:m.title}, items);
  });
}
