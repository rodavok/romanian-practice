"use strict";
/* ---- reason check (app.reasons, off by default): after answering a fixed item, before the Why panel, the learner picks
   every reason that applies. A right answer gets one question, why it is right. A wrong answer gets two, asked
   separately: why the chosen answer is wrong, then why the right one is right. The true options are the sentences the
   Why panel shows, split as there. The other options are sentences from explanations elsewhere in the same unit that
   name none of this item's words and come from another lesson. Words are compared by headword through the word index,
   so a verb also rules out its other forms. A sentence that states a general rule could be true of any item, so it is never a wrong
   option: one with no whole «marked» word, one that names an ending («-ul»), one with “every”, “always”, “never” and the like,
   one about “a …”/“an …” in general, and one that leans on its context (“That …”, “It …”). The check is not scored, Continue skips it, and the Why panel always follows. ---- */
const rqWords = s => [...String(s).matchAll(MARK_RE)].flatMap(m => m[1].split(/[\s\/]+/)).map(stripPunct).filter(w => w && !isEndingSpan(w)); // whole marked words, not endings
const RQ_CONTEXT = /^(That|This|These|Those|It|Its|It's|Here|There|Both|Neither|Either|Also|Even|But|So|Then|Such|Otherwise|Again|Only|The same|The other|Same|A|An|Any|Every|All|Most|Some|When|Whenever|If|With|Without|In|After|Before)\b/;
const RQ_GENERAL = new RegExp(reEsc(MK_OPEN) + "-|-" + reEsc(MK_CLOSE) + "|\\b(every|all|always|never|any|usually|generally|normally|often|whatever|whoever|whenever|most|only)\\b", "i");
function rqHeads(s){
  wpIndex();
  const o = new Set();
  rqWords(s).forEach(w => { o.add(w); ((WP_OF && WP_OF[w]) || []).forEach(h => o.add(h)); });
  return o;
}
const rqText = it => [it.q, it.hi, ...(it.pass ? it.pass.hi : []), it.say, it.a, (it.ans || []).join(" "), (it.extra || []).join(" "), it.why, it.order, ...(it.wrong || []).flat()].filter(Boolean).join(" ");
const rqSplit = ps => [...new Set(ps.flatMap(sentences))];
/* every usable wrong-option sentence of a unit, with the lesson it comes from and its headwords */
function rqPool(u){
  if (u._rq) return u._rq;
  const out = new Map();
  Object.values(u._items).filter(o => !o.pass).forEach(o => rqSplit([o.why, o.order, ...(o.wrong || []).map(w => w[1])].filter(Boolean)).forEach(s => {
    if (!out.has(s) && !RQ_CONTEXT.test(s) && !RQ_GENERAL.test(s) && rqWords(s).length) out.set(s, {s, l: o._lesson, h: rqHeads(s)});
  }));
  return (u._rq = [...out.values()]);
}
/* n sentences that do not apply to this item, from the unit's other lessons (its own lesson teaches the same point) */
function rqFalse(it, chosen, n){
  const H = rqHeads(rqText(it) + " " + ansText(it, chosen || "")), own = new Set(rqSplit([rqText(it)]));
  return sample(rqPool(it._u).filter(c => c.l !== it._lesson && !own.has(c.s) && ![...c.h].some(h => H.has(h))), n).map(c => c.s);
}
/* the questions for an answer: [{cls, h, t: true sentences, f: false ones}], none for generated or match items */
function rqSteps(it, ok, chosen, ex){
  if (!app.reasons || it.t === "match" || it.kind === "vocab" || !it._u._items[it.id]) return [];
  const bad = ok ? [] : rqSplit(ex.bad), good = rqSplit(ex.good).filter(s => !bad.includes(s));
  const step = (cls, h, ts) => {
    const t = ts.length > 3 ? sample(ts, 3) : ts, f = ts.length ? rqFalse(it, chosen, Math.max(2, 4 - t.length)) : [];
    return t.length && f.length >= 2 ? {cls, h, t, f} : null;
  };
  return [
    !ok && step("rq-bad", `Why is ${whyName(ansText(it, chosen))} wrong?`, bad),
    step("rq-ok", `Why is ${whyName(ansText(it, it.t === "tiles" ? it.ans : it.a))} right?`, good)
  ].filter(Boolean);
}
/* asks the questions one after another under the item, then calls done. run.rq lets the keys 1–6 and Enter work it. */
function rqRun(host, steps, done){
  let k = 0;
  const finish = () => { run.rq = null; done(); };
  const ask = () => {
    const st = steps[k], opts = shuffle([...st.t.map(s => ({s, t: true})), ...st.f.map(s => ({s, t: false}))]);
    const box = document.createElement("section");
    box.className = `rq ${st.cls}`;
    box.innerHTML = `<h3>${st.h}</h3><p class="note">Pick every reason that applies.</p>
      <div class="rq-opts">${opts.map((o, i) => `<button class="rq-opt" aria-pressed="false" data-i="${i}"><kbd>${i + 1}</kbd><span class="rq-box" aria-hidden="true"></span><span class="rq-s">${richText(o.s)}</span></button>`).join("")}</div>
      <div class="rq-row"><button class="go rq-check" disabled>Check reasons</button><button class="go alt rq-skip">Skip to the explanation</button></div>`;
    host.appendChild(box);
    const btns = [...box.querySelectorAll(".rq-opt")], chk = box.querySelector(".rq-check");
    const toggle = i => { const b = btns[i]; if (!b || b.disabled) return; b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); chk.disabled = !btns.some(x => x.getAttribute("aria-pressed") === "true"); };
    const check = () => {
      if (chk.disabled) return;
      let right = 0;
      btns.forEach((b, i) => {
        const on = b.getAttribute("aria-pressed") === "true", t = opts[i].t;
        if (on === t) right++;
        b.disabled = true;
        b.classList.add(on ? (t ? "hit" : "miss") : (t ? "lost" : "fine"));
        b.insertAdjacentHTML("beforeend", `<small class="rq-tag">${t ? (on ? "Applies" : "Applies: you missed this one") : (on ? "Doesn't apply here" : "Doesn't apply")}</small>`);
      });
      const all = right === btns.length;
      box.querySelector(".rq-row").outerHTML = `<p class="rq-sum">${all ? "All reasons right." : `${right} of ${btns.length} right.`}</p>`;
      sfx(all ? "right" : "wrong");
      k++;
      if (k < steps.length) ask(); else finish();
    };
    btns.forEach((b, i) => b.onclick = () => toggle(i));
    chk.onclick = check;
    box.querySelector(".rq-skip").onclick = () => { box.querySelector(".rq-row").remove(); btns.forEach(b => b.disabled = true); finish(); };
    run.rq = {toggle, check, n: btns.length};
    if (k) box.scrollIntoView({behavior: "smooth", block: "nearest"});
  };
  ask();
}
