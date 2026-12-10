/* ---- glossary: grammar terms (content/authoring/glossary.js) and the special rules (rule pages), each unlocked the
   first time it comes up. A term unlocks when an explanation shown after an answer uses it, a rule when one of its
   words is in a question answered in or after the rule's unit; opening either page unlocks it too. Unlocks live in
   app.gloss {"t:id" | "r:id": time}, merged across devices like badges (mergeFun). Terms are linked wherever
   explanations are drawn (richText) and open in the word-page sheet, keyed "¶id"; "¶*" is the whole glossary.
   The terms come from content/words.json when word pages are on, else from DATA.gloss (tools/glossary.js); rules
   need word pages. Nothing here is shown before a question is answered. ---- */
var GL = (WX && WX.gloss) || DATA.gloss || {};
var GLM = null, GL_SELF = null; // GL_SELF: the term whose page is being drawn, which doesn't link to itself
/* the same matcher as tools/glossary.js: one pattern over every term, longest first */
function glMatcher(terms){
  const alts = terms.flatMap(([id, ms]) => ms.map(src => ({id, src, re: new RegExp(`^(?:${src})$`, "i")}))).sort((a, b) => b.src.length - a.src.length);
  const all = new RegExp(`\\b(?:${alts.map(a => a.src).join("|")})\\b`, "gi");
  const which = s => (alts.find(a => a.re.test(s)) || {}).id;
  return {all, which, find: text => [...new Set([...String(text).matchAll(all)].map(x => which(x[0])).filter(Boolean))]};
}
function glM(){ return GLM || (GLM = glMatcher(Object.entries(GL).map(([id, t]) => [id, t.m]))); }
const glTerms = () => Object.keys(GL);
const glRules = () => Object.keys((WX && WX.rules) || {});
const glHas = k => !!app.gloss[k];
const glOpenTerm = id => GL[id] && GL[id].u <= wpMax(); // a term is only linked, met or opened once its unit is open
const glName = k => k[0] === "t" ? GL[k.slice(2)].t : WX.rules[k.slice(2)].t;

/* escaped English text with the first mention of each term made a link; links go in stash, as richText does with endings */
function glLinkText(s, stash){
  if (!glTerms().length) return s;
  const m = glM(), done = new Set();
  return s.replace(m.all, x => {
    const id = m.which(x);
    if (!id || id === GL_SELF || done.has(id) || !glOpenTerm(id)) return x;
    done.add(id);
    return `\u0001${stash.push(`<span class="gterm" data-gl="${id}" role="button" tabindex="0">${x}</span>`) - 1}\u0002`;
  });
}

/* add keys not yet unlocked; a toast names them unless quiet */
function glUnlock(keys, quiet){
  const got = [...new Set(keys)].filter(k => !glHas(k) && (k[0] === "t" ? GL[k.slice(2)] : WX && WX.rules[k.slice(2)]));
  if (!got.length) return got;
  const now = Date.now();
  got.forEach(k => { app.gloss[k] = now; });
  app.gloss = Object.fromEntries(Object.entries(app.gloss).sort((a, b) => a[0] < b[0] ? -1 : 1)); // same order as mergeFun
  if (!quiet) setTimeout(() => toast(`<span class="ti">📖</span><span><b>New in your glossary</b><small>${got.map(k => esc(glName(k))).join(", ")}. Tap an underlined term to read it.</small></span>`), 350);
  return got;
}
/* what an answered question met: terms in the explanation shown, and rules whose words it uses */
function glMeet(it, why, quiet){
  if (!it || it.t === "match" || (!WX && !glTerms().length)) return [];
  const keys = glM().find((why || []).join(" ").replace(MARK_RE, " ")).filter(glOpenTerm).map(id => "t:" + id); // «Romanian» is never a term
  if (!WX) return glUnlock(keys, quiet);
  wpIndex();
  const n = it._u.n, forms = [it.word, it.hi, it.tl ? it.a : "", ...(it.say ? words(it.say) : []), ...(it.t === "tiles" ? it.ans : [])];
  [...new Set(forms.filter(Boolean).flatMap(f => f.split(/\s+/).map(wpClean).filter(Boolean)))].forEach(f => {
    const heads = [...new Set([...(wpHead(f) ? [f] : []), ...(WP_OF[f] || [])])];
    heads.forEach(h => (wpHead(h).rl || []).forEach(id => {
      const r = WX.rules[id], mem = r && r.m.find(x => x[0] === h);
      if (!mem || r.u > n || mem[1] > n) return;
      if (r.k){ const e = (wpHead(h).f || []).find(x => x[0] === f); if (!e || !e[1].split(" ").some(k => r.k.includes(k))) return; }
      keys.push("r:" + id);
    }));
  });
  return glUnlock(keys, quiet);
}
/* progress from before the glossary existed: unlock what the questions already answered would have unlocked */
function glBackfill(){
  if (!WX && !glTerms().length) return;
  UNITS.forEach(u => Object.keys(ust(u).srs).forEach(id => { const it = itemById(u, id); if (it) glMeet(it, rightWhy(it), true); }));
  save();
}

/* ---- pages in the sheet ---- */
function glOpen(id){
  if (id !== "*"){ if (!glOpenTerm(id)) return; glUnlock(["t:" + id], true); save(); }
  wpPush("¶" + id);
}
const glLabel = key => key === "¶*" ? "Glossary" : esc((GL[key.slice(1)] || {}).t || "Back");
function glRender(id, max){
  if (id === "*") return glRenderList(max);
  const t = GL[id];
  if (!t) return wpTo(wpStack.length - 1);
  const rs = (t.r || []).filter(r => wpRuleVisible(r, max) && glHas("r:" + r));
  let html = `${wpBarHTML("Glossary")}<div class="wbody">`;
  html += `<section class="rhero"><h2>${esc(t.t)}</h2><small>First met in Unit ${t.u}</small></section>`;
  GL_SELF = id;
  html += `<section><h3>What it means</h3><ul class="wnotes">${t.d.filter(([u]) => u <= max).map(([u, s]) => `<li>${richText(s)}${u > t.u ? ` <small>Unit ${u}</small>` : ""}</li>`).join("")}</ul></section>`;
  GL_SELF = null;
  if (rs.length) html += `<section><h3>Special rules</h3><div class="wrules">${rs.map(r => glRuleBtn(r, max)).join("")}</div></section>`;
  html += `<section><button class="wchip glall" data-gl="*"><b>The whole glossary</b><small>${glCount().n} of ${glCount().of} unlocked</small></button></section></div>`;
  wpShow(html, `Glossary: ${t.t}`);
}
const glRuleBtn = (id, max) => { const r = WX.rules[id]; return `<button class="wrule" data-rule="${esc(id)}"><span class="wrule-t"><b>${esc(r.t)}</b><small>Unit ${r.u} · ${wpRuleMembers(r, max).length} words</small></span><span class="wrule-go" aria-hidden="true">›</span></button>`; };
function glCount(){
  const keys = [...glTerms().map(id => "t:" + id), ...glRules().map(id => "r:" + id)];
  return {n: keys.filter(glHas).length, of: keys.length};
}
function glRenderList(max){
  const terms = glTerms().filter(id => glHas("t:" + id)).sort((a, b) => GL[a].t.localeCompare(GL[b].t));
  const rules = glRules().filter(id => glHas("r:" + id) && wpRuleVisible(id, max)).sort((a, b) => WX.rules[a].u - WX.rules[b].u);
  const lockedT = glTerms().length - terms.length, lockedR = glRules().length - rules.length;
  let html = `${wpBarHTML("Glossary")}<div class="wbody"><section class="rhero"><h2>Glossary</h2><small>${glCount().n} of ${glCount().of} unlocked</small></section>`;
  html += `<section><h3>Terms <small>${terms.length}</small></h3>${terms.length ? `<div class="wchips">${terms.map(id => `<button class="wchip" data-gl="${id}"><b>${esc(GL[id].t)}</b><small>Unit ${GL[id].u}</small></button>`).join("")}</div>`
    : `<p class="note">Grammar terms such as “plural” unlock here the first time an explanation uses them.</p>`}</section>`;
  if (glRules().length) html += `<section><h3>Special rules <small>${rules.length}</small></h3>${rules.length ? `<div class="wrules">${rules.map(id => glRuleBtn(id, max)).join("")}</div>`
    : `<p class="note">Exceptions and special cases unlock here when one of their words comes up in a question.</p>`}</section>`;
  if (lockedT + lockedR) html += `<p class="note gllocked">🔒 ${[lockedT && `${lockedT} more ${lockedT === 1 ? "term" : "terms"}`, lockedR && `${lockedR} more special ${lockedR === 1 ? "rule" : "rules"}`].filter(Boolean).join(" and ")} to discover as you go.</p>`;
  html += `</div>`;
  wpShow(html, "Glossary");
}
