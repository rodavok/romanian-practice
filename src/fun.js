/* ---- the game layer: XP, a daily goal, a streak of practice days kept burning by spare logs, levels, combos, badges,
   sound effects and confetti. State lives in app (src/engine.js): xpDays {day number: XP that day}, badges {id:
   time earned}, goal and sfx. Streak, ghee and level are worked out from xpDays, never stored, so two devices that
   sync (per-day max, badge union: mergeFun) always agree. Nothing here times, limits or hides a question, the Why
   panel or the check bar: it only adds rewards after an answer. Pearls, the shop and streak rewards: src/rewards.js. ---- */
const XP = {right:10, combo:5, matchClean:10, matchErr:5, done:10, perfect:20, test:50};
const GOALS = [{xp:50, name:"Casual"}, {xp:100, name:"Regular"}, {xp:200, name:"Serious"}, {xp:400, name:"Intense"}]; // a 14-question lesson is about 150-200 XP
const GOAL_STEP = 25, GOAL_MIN = 25, GOAL_MAX = 1000; // the Custom goal: − and + move it by 25 XP
let goalCustom = false; // Custom was picked (its stepper also shows whenever the goal is not one of GOALS)
const fxCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* sync and restore: keep the higher XP for each day, and every badge, glossary entry and shop item either copy has (earliest time) */
function mergeFun(out, other){
  if (!other) return out;
  const xa = out.xpDays || {}, xb = other.xpDays || {}, ba = out.badges || {}, bb = other.badges || {};
  out.xpDays = Object.assign({}, xb, xa);
  for (const d in xb) out.xpDays[d] = Math.max(xa[d] || 0, xb[d] || 0);
  // keys in a fixed order, so two devices that earned badges in different orders store the same text
  const ids = [...new Set([...Object.keys(ba), ...Object.keys(bb)])].sort();
  out.badges = Object.fromEntries(ids.map(id => [id, Math.min(ba[id] || Infinity, bb[id] || Infinity)]));
  const ga = out.gloss || {}, gb = other.gloss || {}; // glossary unlocks (src/gloss.js), the same way
  out.gloss = Object.fromEntries([...new Set([...Object.keys(ga), ...Object.keys(gb)])].sort().map(id => [id, Math.min(ga[id] || Infinity, gb[id] || Infinity)]));
  // shop items (src/rewards.js): {id: [time bought, pearls paid]}, the earlier purchase of each, so nothing bought is lost or paid twice
  const oa = out.owned || {}, ob = other.owned || {};
  out.owned = Object.fromEntries([...new Set([...Object.keys(oa), ...Object.keys(ob)])].sort().map(id => [id, !ob[id] || (oa[id] && oa[id][0] <= ob[id][0]) ? oa[id] : ob[id]]));
  return out;
}

const xpOn = d => app.xpDays[d] || 0;
const xpTotal = () => Object.values(app.xpDays).reduce((a, b) => a + b, 0);
const goalXP = () => app.goal || 100;
function addXP(n){ if (n > 0){ const d = today(); app.xpDays[d] = xpOn(d) + n; } }
/* the streak: days in a row with some XP, ending today, or yesterday while today has none yet (it is still alive).
   A day missed is kept by a spare log if one is in stock, so the fire stays lit: one pot comes with every 7th day
   of a streak, up to 3 held, and the oldest missed day uses one first. A kept day doesn't add to the streak.
   Today without XP is not judged yet, so it never spends a pot. best is the longest streak ever (streak rewards). */
const GHEE_EVERY = 7, GHEE_MAX = 3;
function streakCalc(days, t){
  const ks = Object.keys(days).filter(k => days[k] > 0).map(Number), out = {streak:0, ghee:0, best:0, saved:[]};
  if (!ks.length) return out;
  let st = 0, g = 0;
  for (let d = Math.min(...ks); d <= t; d++){
    if ((days[d] || 0) > 0){ st++; if (st % GHEE_EVERY === 0) g = Math.min(GHEE_MAX, g + 1); if (st > out.best) out.best = st; }
    else if (d === t) break;
    else if (st && g){ g--; out.saved.push(d); }
    else st = 0;
  }
  out.streak = st; out.ghee = g; return out;
}
const streakNow = () => streakCalc(app.xpDays, today());
const streak = () => streakNow().streak;
/* level L needs 100 + 50(L-1) XP to reach the next */
function levelOf(total){ let L = 1, need = 100; while (total >= need){ total -= need; L++; need = 100 + 50 * (L - 1); } return {L, into:total, need}; }
const funSnapshot = () => { const s = streakNow(); return {total:xpTotal(), today:xpOn(today()), streak:s.streak, ghee:s.ghee, best:s.best, level:levelOf(xpTotal()).L}; };

/* the streak's fire (lit once today has XP: a flame over two crossed logs) and a log of firewood (a spare log that keeps the fire going through a missed day), drawn so they look the same everywhere.
   The function names still say diya and ghee: they began as the Hindi app's lamp and pot. */
function diyaSVG(lit, h){
  return `<svg class="diya${lit ? " lit" : ""}" viewBox="0 0 40 40" width="${h}" height="${h}" aria-hidden="true" focusable="false">${lit
    ? `<ellipse cx="20" cy="19" rx="10" ry="12" class="dy-glow"/><path d="M20,3C24.5,10 26.5,14.5 26.5,18.5C26.5,22.6 23.6,26 20,26C16.4,26 13.5,22.6 13.5,18.5C13.5,14.5 15.5,10 20,3Z" fill="#ff7a1f"/><path d="M20,9C23.2,13.6 24.6,16.6 24.6,19.4C24.6,22.2 22.6,24.4 20,24.4C17.4,24.4 15.4,22.2 15.4,19.4C15.4,16.6 16.8,13.6 20,9Z" fill="#ffb627"/><path d="M20,15.5C21.8,18 22.4,19.4 22.4,20.8C22.4,22.2 21.4,23.2 20,23.2C18.6,23.2 17.6,22.2 17.6,20.8C17.6,19.4 18.2,18 20,15.5Z" fill="#ffe9a0"/>`
    : ""}<rect x="4" y="28" width="32" height="7" rx="3.5" transform="rotate(-9 20 31.5)" fill="#6b3f22"/><rect x="4" y="28" width="32" height="7" rx="3.5" transform="rotate(9 20 31.5)" fill="#8e5a34"/><ellipse cx="33.5" cy="29.3" rx="1.8" ry="3" transform="rotate(9 33.5 29.3)" fill="#d9a46a"/><ellipse cx="6.5" cy="29.3" rx="1.8" ry="3" transform="rotate(-9 6.5 29.3)" fill="#d9a46a"/></svg>`;
}
function gheeSVG(h, empty){
  return `<svg class="ghee${empty ? " empty" : ""}" viewBox="0 0 40 40" width="${h}" height="${h}" aria-hidden="true" focusable="false">${empty
    ? `<rect x="5" y="14" width="26" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><ellipse cx="32" cy="21" rx="4" ry="7" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>`
    : `<rect x="5" y="14" width="27" height="14" rx="4" fill="#8e5a34"/><path d="M10,18H26M12,23H28" stroke="#6b3f22" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="32" cy="21" rx="4.5" ry="7" fill="#d9a46a" stroke="#6b3f22" stroke-width="1.6"/><ellipse cx="32" cy="21" rx="2" ry="3.4" fill="none" stroke="#a9763f" stroke-width="1.2"/>`}</svg>`;
}
const gheeRow = n => `<span class="gheerow" title="Logs: ${n} of ${GHEE_MAX}">${[...Array(GHEE_MAX)].map((_, i) => gheeSVG(16, i >= n)).join("")}</span>`;

/* ---- badges ---- */
const BADGES = [
  {id:"first", icon:"🌱", name:"First steps", desc:"Finish a lesson"},
  {id:"combo10", icon:"🔥", name:"On fire", desc:"10 right in a row"},
  {id:"combo25", icon:"⚡", name:"Unstoppable", desc:"25 right in a row"},
  {id:"flawless", icon:"💎", name:"Flawless", desc:"100% on a lesson of 10 or more"},
  {id:"goal", icon:"🎯", name:"Goal getter", desc:"Reach your daily goal"},
  {id:"streak3", icon:"📅", name:"Three days", desc:"A 3-day streak"},
  {id:"streak7", icon:"🗓️", name:"A whole week", desc:"A 7-day streak"},
  {id:"streak30", icon:"🏆", name:`Month of ${LANG.name}`, desc:"A 30-day streak"},
  {id:"test", icon:"🏅", name:"Unit cleared", desc:"Pass a unit test"},
  {id:"review", icon:"🔁", name:"Fresh memory", desc:"Finish a daily review"},
  {id:"half", icon:"🧭", name:"Halfway", desc:`Pass ${Math.ceil(UNITS.length / 2)} unit tests`},
  {id:"book", icon:"📚", name:"Book finished", desc:"Pass every unit test"},
  {id:"xp1k", icon:"⭐", name:"1,000 XP", desc:"Earn 1,000 XP"},
  {id:"xp5k", icon:"🌟", name:"5,000 XP", desc:"Earn 5,000 XP"},
  {id:"xp20k", icon:"👑", name:"20,000 XP", desc:"Earn 20,000 XP"},
  {id:"lv10", icon:"🚀", name:"Level 10", desc:"Reach level 10"},
  {id:"early", icon:"🌅", name:"Early bird", desc:"Practise before 7 in the morning"},
  {id:"owl", icon:"🦉", name:"Night owl", desc:"Practise after 11 at night"}
];
/* award every badge whose condition now holds; ctx carries what only the current run knows */
function checkBadges(ctx){
  const has = id => app.badges[id], got = [], tot = xpTotal(), st = streak(), h = new Date().getHours(), np = UNITS.filter(passed).length;
  const cond = {
    first: ctx.finished, combo10: run && run.bestCombo >= 10, combo25: run && run.bestCombo >= 25,
    flawless: ctx.finished && ctx.pct === 100 && ctx.n >= 10, goal: xpOn(today()) >= goalXP(),
    streak3: st >= 3, streak7: st >= 7, streak30: st >= 30, test: np >= 1, review: ctx.review,
    half: np >= Math.ceil(UNITS.length / 2), book: np === UNITS.length,
    xp1k: tot >= 1000, xp5k: tot >= 5000, xp20k: tot >= 20000, lv10: levelOf(tot).L >= 10,
    early: ctx.answered && h < 7 && h >= 4, owl: ctx.answered && (h >= 23 || h < 4)
  };
  BADGES.forEach(b => { if (cond[b.id] && !has(b.id)){ app.badges[b.id] = Date.now(); got.push(b); } });
  if (got.length) app.badges = Object.fromEntries(Object.entries(app.badges).sort((x, y) => x[0] < y[0] ? -1 : 1)); // same order as mergeFun
  if (run) run.newBadges.push(...got);
  got.forEach((b, i) => setTimeout(() => { toast(`<span class="ti">${b.icon}</span><span><b>Badge: ${esc(b.name)}</b><small>${esc(b.desc)}</small></span>`); sfx("badge"); }, 700 + i * 900));
  return got;
}
function badgesHTML(){
  const n = BADGES.filter(b => app.badges[b.id]).length;
  return `<details class="badges"><summary>Badges <span class="bcount">${n} of ${BADGES.length}</span></summary><div class="bgrid">${BADGES.map(b => {
    const t = app.badges[b.id];
    return `<div class="badge${t ? " got" : ""}" title="${esc(b.desc)}"><span class="bi">${b.icon}</span><b>${esc(b.name)}</b><small>${t ? `Earned ${new Date(t).toLocaleDateString()}` : esc(b.desc)}</small></div>`; }).join("")}</div></details>`;
}

/* ---- one answer: XP, combo, sound ---- */
function funAnswer(it, ok){
  if (it.t === "match"){ ok = run.m.errs === 0; }
  let xp = 0, bonus = 0;
  if (ok){ run.combo++; run.bestCombo = Math.max(run.bestCombo, run.combo); xp = it.t === "match" ? XP.matchClean : XP.right; if (run.combo >= 3) bonus = XP.combo; }
  else { if (it.t === "match") xp = XP.matchErr; run.combo = 0; }
  const goalBefore = xpOn(today()) >= goalXP(), s0 = streakNow();
  addXP(xp + bonus); run.xp += xp + bonus;
  streakToasts(s0, streakNow());
  const milestone = ok && run.combo >= 5 && run.combo % 5 === 0;
  sfx(milestone ? "combo" : ok ? "right" : "wrong");
  const chip = document.getElementById("combo");
  if (chip){ chip.outerHTML = comboChip(true); }
  const firstGoal = !app.badges.goal; // the Goal getter badge says it the first time
  checkBadges({answered:true});
  if (!firstGoal && !goalBefore && xpOn(today()) >= goalXP()) setTimeout(() => { toast(`<span class="ti">${motuSVG("wow", {h:50})}</span><span><b>Daily goal reached!</b><small>${goalXP()} XP today. Every extra answer still counts.</small></span>`); sfx("badge"); }, 450);
  return {ok, xp, bonus, combo:run.combo, milestone};
}
function comboChip(bump){
  const c = run ? run.combo : 0;
  return `<span id="combo" class="combo-chip${c >= 2 ? "" : " off"}${bump && c >= 2 ? " bump" : ""}" aria-label="${c} right in a row">🔥 ${c}</span>`;
}
const PRAISE = [["Correct!"], ["Nice!"], ["Great!"], ["Yes!"], ["Bravo!", "", "well done"], ["Foarte bine!", "", "very good"], ["Excelent!", "", "excellent"]];
function praiseHTML(g){
  if (g.milestone) return `${g.combo} in a row!`;
  const p = PRAISE[Math.floor(Math.random() * PRAISE.length)];
  return p[2] ? `<span class="hi" lang="${LANG.code}">${p[0]}</span>${p[1] ? ` <span class="tr">${p[1]}</span>` : ""} <span class="pgloss">${p[2]}</span>` : p[0];
}
function gainHTML(g){
  const n = g.xp + g.bonus;
  return n ? ` <span class="xpgain">+${n} XP</span>${g.combo >= 3 && !g.milestone ? ` <span class="combo-note">🔥 ${g.combo} in a row</span>` : ""}` : "";
}

/* ---- end of a run: bonuses, then a summary card above the score ---- */
function funResults(pct, n, newPearls){
  const l = run.lesson, b = run.before;
  let bonus = 0;
  const parts = [["Answers", run.xp]];
  if (n >= 3){ bonus += XP.done; parts.push(["Lesson finished", XP.done]); }
  if (pct === 100 && n >= 5){ bonus += XP.perfect; parts.push(["Perfect", XP.perfect]); }
  if (l.test && pct >= PASS){ bonus += XP.test; parts.push(["Test passed", XP.test]); }
  addXP(bonus);
  checkBadges({finished:true, pct, n, review:l.id === "review"});
  const a = funSnapshot(), earned = run.xp + bonus, g = goalXP(), lv = levelOf(a.total);
  const goalHit = b.today < g && a.today >= g, lvUp = a.level > b.level, stUp = a.streak > b.streak;
  const big = pct >= PASS || goalHit || lvUp || !!newPearls;
  // Ursu's face follows the score alone (the confetti also celebrates a goal or a level)
  const [mood, say] = pct === 100 ? ["wow", "Perfect! Every single one."] : pct >= PASS ? ["right", "Nicely done!"]
    : pct >= 50 ? ["hello", "Getting there. One more go?"] : ["wrong", "That was a tricky one. Look over the misses with me."];
  const html = `<div class="funres${big ? " fbig" : ""}">
    <div class="mhead m-res">${motuSVG(mood, {h:mood === "wow" ? 124 : 100})}<p class="bubble">${esc(say)}</p></div>
    <div class="earned"><span class="xpn" data-to="${earned}">${fxCalm() ? earned : 0}</span><span>XP earned</span></div>
    <div class="fparts">${parts.filter(p => p[1]).map(([k, v]) => `<span>${esc(k)} <b>+${v}</b></span>`).join("")}${run.bestCombo >= 3 ? `<span>Best combo <b>🔥 ${run.bestCombo}</b></span>` : ""}</div>
    <div class="frow">
      ${ringHTML(a.today, g, "XP today")}
      <div class="fstat"><span class="flame${stUp ? " up" : ""}">${diyaSVG(a.today > 0, 34)}</span><b>${a.streak}</b><small>${stUp ? (a.streak === 1 ? "Streak started!" : "Streak extended!") : "day streak"}</small>${gheeRow(a.ghee)}</div>
      <div class="fstat"><b class="lv">Level ${lv.L}</b><div class="bar lvbar"><i style="width:${Math.round(100 * lv.into / lv.need)}%"></i></div><small>${lvUp ? "Level up!" : `${lv.need - lv.into} XP to level ${lv.L + 1}`}</small></div>
    </div>
    ${newPearls ? `<p class="fhi fpearl">${pearlSVG(22)} +${newPearls} mărțișoare for your first 100% on this ${l.test ? "test" : "lesson"}</p>` : ""}
    ${goalHit ? `<p class="fhi">🎯 Daily goal reached!</p>` : ""}${lvUp ? `<p class="fhi">🚀 You reached level ${lv.L}!</p>` : ""}
    ${run.newBadges.length ? `<div class="fbadges">${run.newBadges.map(x => `<span class="badge got"><span class="bi">${x.icon}</span><b>${esc(x.name)}</b></span>`).join("")}</div>` : ""}
  </div>`;
  return {html, after(){
    const el = root.querySelector(".xpn");
    if (el && !fxCalm()){ const to = +el.dataset.to, t0 = performance.now(), D = 900; const step = t => { const k = Math.min(1, (t - t0) / D); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
    if (big){ sfx("done"); confetti(pct === 100 ? 220 : 140); }
  }};
}

/* ---- the run's progress bar: it moves when an answer is checked (show() then draws the next question at the
   same width, so it never jumps), with a shine as it grows ---- */
function barTo(p){
  const i = root.querySelector(".runbar i"); if (!i) return;
  i.style.width = p + "%";
  if (fxCalm()) return;
  i.classList.remove("grow"); void i.offsetWidth; i.classList.add("grow");
}
/* the last answer is in: the bar flashes, sparkles fly from its end, a chime, then the results.
   The Continue button is spent at once, so a second tap or Enter can't open the results twice. */
function lessonDone(then){
  const r = run, go = document.getElementById("go");
  if (go) go.disabled = true;
  if (fxCalm()) return then();
  const bar = root.querySelector(".runbar");
  foot.hidden = true; root.classList.add("ending");
  sfx("finish");
  if (bar){
    bar.classList.add("done");
    const b = bar.getBoundingClientRect();
    confetti(60, {x:b.right - 6, y:b.top + b.height / 2, spread:7, life:1300});
  }
  root.insertAdjacentHTML("beforeend", `<div class="endflash" aria-live="polite">${motuSVG("right", {h:96})}<b>Lesson complete!</b></div>`);
  setTimeout(() => { root.classList.remove("ending"); if (run === r && view === "run") then(); }, 1300);
}

/* ---- results: this lesson's earlier scores, once there are two or more runs. One series, so no legend;
   the dashed line is the pass mark; each point says its run, date, level and score on hover or tap. ---- */
function histHTML(h){
  if (!h || h.length < 2) return "";
  const W = 440, H = 170, PL = 34, PR = 16, T = 16, B = 26, n = h.length;
  const x = i => PL + i * (W - PL - PR) / (n - 1), y = p => T + (100 - p) * (H - T - B) / 100;
  const pts = h.map(([t, p], i) => [x(i), y(p)]), path = pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join("");
  const last = h[n - 1][1], prev = h[n - 2][1], best = Math.max(...h.slice(0, -1).map(r => r[1])), d = last - prev;
  const trend = d > 0 ? `Up ${d} ${d === 1 ? "point" : "points"} on last time` : d < 0 ? `Down ${-d} ${d === -1 ? "point" : "points"} on last time` : "The same as last time";
  const tip = ([t, p, lv], i) => `Run ${i + 1} · ${new Date(t).toLocaleDateString(undefined, {day:"numeric", month:"short"})} · ${(LEVELS[lv] || L()).name} · ${p}%`;
  const ticks = [0, 50, 100].map(p => `<line x1="${PL}" x2="${W - PR}" y1="${y(p)}" y2="${y(p)}" class="hgrid"/><text x="${PL - 6}" y="${y(p) + 4}" text-anchor="end" class="hax">${p}</text>`).join("");
  const xs = n <= 8 ? h.map((_, i) => i) : [0, Math.floor((n - 1) / 2), n - 1];
  return `<div class="hist"><h3>Your runs of this lesson</h3><p class="note">${esc(trend)}${last > best ? ". A new best!" : `. Best before this: ${best}%.`} The dashed line is the ${PASS}% pass mark.</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Scores of your ${n} runs of this lesson, from ${h[0][1]}% to ${last}% now">
      ${ticks}<line x1="${PL}" x2="${W - PR}" y1="${y(PASS)}" y2="${y(PASS)}" class="hpass"/><text x="${PL - 6}" y="${y(PASS) + 4}" text-anchor="end" class="hax hpassl">${PASS}</text>
      <path d="${path}" class="hline" pathLength="1"/>
      ${pts.map(([a, b], i) => `<g class="hpt${i === n - 1 ? " now" : ""}"><title>${esc(tip(h[i], i))}</title><circle cx="${a}" cy="${b}" r="14" class="hhit"/><circle cx="${a}" cy="${b}" r="${i === n - 1 ? 6 : 4}" class="hdot"/></g>`).join("")}
      <text x="${pts[n - 1][0] - 10}" y="${pts[n - 1][1] + (last >= prev && last < 92 || last < 12 ? -12 : 22)}" text-anchor="end" class="hlab">${last}%</text>
      ${xs.map(i => `<text x="${x(i)}" y="${H - 5}" text-anchor="middle" class="hax">${i === n - 1 ? "now" : i + 1}</text>`).join("")}
    </svg></div>`;
}

/* ---- home: streak, today's goal, level, the week, and one button to carry on ---- */
function ringHTML(v, max, label){
  const r = 26, C = 2 * Math.PI * r, k = Math.min(1, v / max);
  return `<div class="ring${k >= 1 ? " full" : ""}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="rbg"/><circle cx="32" cy="32" r="${r}" class="rfg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - k)).toFixed(1)}"/></svg><span><b>${v}</b>/${max}</span><small>${label}</small></div>`;
}
function nextUp(){
  const rp = reviewPool();
  if (rp.done.length && app.reviewDay !== today() && rp.missed.length + rp.due.length) return {label:"Daily review", sub:`${rp.missed.length + rp.due.length} due`, go:startReview};
  const u = UNITS.find(x => unlocked(x) && !passed(x));
  if (u){
    const s = ust(u), l = u._lessons.find(x => !x.test && !(x.needsAudio && !hasAudio()) && (s.best[x.id] || 0) < PASS) || u._lessons.find(x => x.test);
    return {label:l.title, sub:`Unit ${u.n}${l.test ? "" : ` · lesson ${u._lessons.indexOf(l) + 1}`}`, go:() => start(u, l.id)};
  }
  if (rp.done.length) return {label:"Daily review", sub:"a short mixed set", go:startReview};
  return null;
}
function heroHTML(){
  const sc = streakNow(), st = sc.streak, t = xpOn(today()), g = goalXP(), lv = levelOf(xpTotal()), nx = nextUp(), d0 = today();
  const kept = new Set(sc.saved), keptNow = sc.saved.filter(d => d >= d0 - 2 && st > 0);
  const days = [...Array(7)].map((_, i) => d0 - 6 + i), wd = d => new Date(d * 86400000).toLocaleDateString(undefined, {weekday:"narrow", timeZone:"UTC"});
  const msg = t ? (t >= g ? "Goal done for today. Anything more is a bonus." : `${g - t} XP to today's goal.`)
    : st ? `${keptNow.length ? `A spare log kept your fire burning while you were away. ` : ""}Practise today to keep your ${st}-day streak.` : "Answer a question to start a streak.";
  // Ursu: asleep until today's first answer (awake for someone who has never practised), happy once the goal is met
  const mood = !t && xpTotal() ? "rest" : t >= g ? "right" : "hello";
  return `<section class="hero">
    <div class="mhead">${motuSVG(mood, {h:84})}<p class="bubble">${greetHTML()}${esc(msg)}</p></div>
    <div class="frow">
      <div class="fstat"><span class="flame">${diyaSVG(t > 0, 34)}</span><b>${st}</b><small>day streak</small>${gheeRow(sc.ghee)}</div>
      ${ringHTML(t, g, "XP today")}
      <div class="fstat"><b class="lv">Level ${lv.L}</b><div class="bar lvbar"><i style="width:${Math.round(100 * lv.into / lv.need)}%"></i></div><small>${lv.into} / ${lv.need} XP</small></div>
    </div>
    <div class="week">${days.map(d => { const x = xpOn(d); return `<span class="day${x ? " on" : ""}${kept.has(d) ? " kept" : ""}${x >= g ? " met" : ""}${d === d0 ? " now" : ""}" title="${kept.has(d) ? "Kept by a spare log" : `${x} XP`}"><i>${x >= g ? "★" : x ? diyaSVG(true, 22) : kept.has(d) ? gheeSVG(20) : ""}</i><small>${wd(d)}</small></span>`; }).join("")}</div>
    ${perkNextHTML(sc.best)}
    ${nx ? `<button class="go cta" id="cont"><span>Continue</span><small>${qText(nx.label)} · ${esc(nx.sub)}</small></button>` : ""}
    ${goalRowHTML(g)}
  </section>`;
}
function wireHero(){
  const nx = nextUp(), c = document.getElementById("cont");
  if (c && nx) c.onclick = nx.go;
  root.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => {
    goalCustom = b.dataset.goal === "custom";
    if (!goalCustom){ app.goal = +b.dataset.goal; save(); }
    rerender();
  });
  // − and + land on a multiple of 25 (a synced goal of, say, 110 goes to 100 or 125)
  root.querySelectorAll("[data-gstep]").forEach(b => b.onclick = () => {
    const g = goalXP(), up = +b.dataset.gstep > 0;
    const n = up ? Math.floor(g / GOAL_STEP) * GOAL_STEP + GOAL_STEP : Math.ceil(g / GOAL_STEP) * GOAL_STEP - GOAL_STEP;
    app.goal = Math.min(GOAL_MAX, Math.max(GOAL_MIN, n)); goalCustom = true; save(); rerender();
  });
}
/* the daily goal: four presets and Custom, which opens a − / + stepper (click-only, like the rest of the app) */
function goalRowHTML(g){
  const custom = goalCustom || !GOALS.some(x => x.xp === g);
  return `<div class="goalrow"><span class="note">Daily goal</span><div class="seg" role="group" aria-label="Daily goal">${GOALS.map(x => `<button data-goal="${x.xp}" aria-pressed="${!custom && x.xp === g}" title="${x.name}">${x.xp} XP</button>`).join("")}<button data-goal="custom" aria-pressed="${custom}" title="Set your own goal">Custom</button></div>${custom ? `
    <div class="goalstep" role="group" aria-label="Custom daily goal"><button class="chip" data-gstep="-1"${g <= GOAL_MIN ? " disabled" : ""} aria-label="Lower the goal by ${GOAL_STEP} XP">−</button><b>${g} XP</b><button class="chip" data-gstep="1"${g >= GOAL_MAX ? " disabled" : ""} aria-label="Raise the goal by ${GOAL_STEP} XP">+</button></div>` : ""}</div>`;
}

/* ---- effects: a fixed layer outside #app (which every render replaces) for toasts, a canvas for confetti ---- */
function fxLayer(){
  let el = document.getElementById("fx");
  if (!el){ el = document.createElement("div"); el.id = "fx"; el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
  return el;
}
function toast(html){
  const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html;
  fxLayer().appendChild(t);
  setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3700);
}
/* confetti in the style picked in the shop (src/rewards.js): paper, poppy or sunflower petals, or daisies.
   Petals and flowers fall slower and sway; o.style overrides the choice (the shop's "Try" button) */
const CONFETTI = {
  classic:{cols:["#2a5bd7", "#f2ab12", "#d62839", "#5b8bff", "#ffd95e", "#ff6b6b"], g:.32, drag:.99, sway:0, life:1},
  poppy:{cols:["#d62839", "#e8394a", "#f25c4a", "#b3131f", "#ff6b5e"], g:.17, drag:.985, sway:.09, life:1.4},
  sunflower:{cols:["#f2ab12", "#ffc83d", "#ffd95e", "#e8970e", "#f7b92b"], g:.13, drag:.985, sway:.12, life:1.6},
  daisy:{cols:["#ffffff", "#fffdf3", "#f1f6ff"], g:.15, drag:.985, sway:.08, life:1.5}
};
function confettiPiece(x, p, k){
  if (k === "classic"){ x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); return; }
  if (k === "poppy"){ // a fan-shaped petal with a frilled outer edge and a darker vein
    const w = p.w * .7 + 1, h = p.h + 5;
    x.fillStyle = p.c; x.beginPath(); x.moveTo(0, h * .6);
    x.quadraticCurveTo(-w * 1.2, 0, -w, -h * .45);
    for (let i = 0; i < 4; i++){ const x0 = -w + i * w / 2; x.quadraticCurveTo(x0 + w / 4, -h * (i % 2 ? .62 : .8), x0 + w / 2, -h * .45); }
    x.quadraticCurveTo(w * 1.2, 0, 0, h * .6); x.fill();
    x.strokeStyle = "rgba(120,20,20,.45)"; x.lineWidth = 1; x.beginPath(); x.moveTo(0, h * .5); x.lineTo(0, -h * .35); x.stroke(); return;
  }
  if (k === "sunflower"){ // a long teardrop petal
    const s = p.w * .9 + 2;
    x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -s);
    x.bezierCurveTo(s * 1.1, -s * .7, s * .9, s * .8, 0, s);
    x.bezierCurveTo(-s * .9, s * .8, -s * 1.1, -s * .7, 0, -s); x.fill();
    x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.ellipse(-s * .25, -s * .2, s * .22, s * .5, -.3, 0, Math.PI * 2); x.fill(); return;
  }
  // daisy: five petals round a yellow eye
  const r = p.w * .45 + 2;
  x.fillStyle = p.c; x.strokeStyle = "rgba(120,110,150,.35)"; x.lineWidth = .8;
  for (let i = 0; i < 5; i++){ x.save(); x.rotate(i * Math.PI * 2 / 5); x.beginPath(); x.ellipse(0, -r, r * .55, r, 0, 0, Math.PI * 2); x.fill(); x.stroke(); x.restore(); }
  x.fillStyle = "#ffd23f"; x.beginPath(); x.arc(0, 0, r * .35, 0, Math.PI * 2); x.fill();
}
function confetti(n, o){
  if (fxCalm()) return;
  o = o || {};
  const k = CONFETTI[o.style] ? o.style : CONFETTI[(app.look || {}).confetti] ? app.look.confetti : "classic", S = CONFETTI[k];
  const cv = document.createElement("canvas"); cv.className = "confetti";
  const dpr = window.devicePixelRatio || 1, W = innerWidth, H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const x = cv.getContext("2d"); x.scale(dpr, dpr);
  const sp = o.spread || 13, life = (o.life || 2600) * S.life;
  if (k !== "classic") n = Math.round(n * .7); // petals are bigger, so fewer of them
  const ps = [...Array(n)].map(() => ({x:o.x != null ? o.x : W / 2 + (Math.random() - .5) * W * .3, y:o.y != null ? o.y : H * .35, vx:(Math.random() - .5) * sp, vy:-Math.random() * sp - 4, r:Math.random() * Math.PI, vr:(Math.random() - .5) * (k === "classic" ? .4 : .15), w:6 + Math.random() * 6, h:4 + Math.random() * 6, c:S.cols[Math.floor(Math.random() * S.cols.length)], ph:Math.random() * 6.3}));
  const t0 = performance.now();
  const step = t => {
    const age = t - t0; x.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.vy += S.g; p.vx *= S.drag; if (S.sway){ p.vy = Math.min(p.vy, 3.2); p.vx += Math.sin(age / 260 + p.ph) * S.sway; }
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.globalAlpha = Math.max(0, 1 - age / life); x.translate(p.x, p.y); x.rotate(p.r);
      if (S.sway) x.scale(1, .55 + .45 * Math.abs(Math.cos(age / 300 + p.ph))); // petals turn over as they fall
      confettiPiece(x, p, k); x.restore();
    });
    if (age < life) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step);
}
/* short synthesised blips (no files), kept under ~250 ms so they never talk over the Hindi that follows */
let actx = null;
function sfx(kind){
  if (!app.sfx) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const t = actx.currentTime + 0.02;
    const N = {right:[[659.3, 0, .09], [987.8, .07, .16]], wrong:[[233.1, 0, .12], [196, .1, .16]],
      combo:[[784, 0, .07], [1046.5, .06, .07], [1318.5, .12, .16]], badge:[[880, 0, .08], [1174.7, .08, .08], [1760, .16, .22]],
      done:[[523.3, 0, .13], [659.3, .12, .13], [784, .24, .13], [1046.5, .36, .4]],
      finish:[[1046.5, 0, .05], [1318.5, .04, .05], [1568, .08, .05], [2093, .12, .05], [2637, .16, .18]]}[kind];
    N.forEach(([f, at, dur]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === "wrong" || kind === "finish" ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + at); g.gain.linearRampToValueAtTime(kind === "wrong" ? .1 : .16, t + at + .012); g.gain.exponentialRampToValueAtTime(.0001, t + at + dur);
      o.connect(g); g.connect(actx.destination); o.start(t + at); o.stop(t + at + dur + .03);
    });
  } catch (e) {}
}
