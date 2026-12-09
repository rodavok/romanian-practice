"use strict";
/* Practice engine. Content arrives as window.APP_DATA = {lang, units, ledger, audio, ...} (tools/build.js); the language is src/lang.js.
   Item schema: see content/SCHEMA.md. Behaviour follows pilot/index.html. */
const DATA = window.APP_DATA;
const UNITS = DATA.units.slice().sort((a, b) => a.n - b.n);
const TR = {};
Object.keys(DATA.ledger).forEach(k => Object.assign(TR, DATA.ledger[k].forms));
/* word endings named in explanations, written «-ul»: the core and a short note (content/endings.json) */
const ENDINGS = DATA.endings || {};
if (LANG.romanise) Object.entries(ENDINGS).forEach(([h, r]) => { TR["-" + h] = "-" + r; TR["-" + h + "-"] = "-" + r + "-"; });
UNITS.forEach(u => Object.assign(TR, u.distractors || {}, u.untaught || {}));
const GLOSS = Object.assign({}, ...UNITS.map(u => u.gloss || {}));
/* Optional pre-recorded clips: { "text": "data:audio/... or URL" }. Used first when present. */
const AUDIO = DATA.audio || {};

const BASE_SKILLS = {vocab:"Vocabulary", listen:"Listening", build:"Sentence building"};
/* Easy (index 0) is retired: kept only so old runs in a lesson's history keep their label; anyone on it moves to Standard */
const LEVELS = [{name:"Easy", opts:3, extra:1, pairs:4, gone:true},{name:"Standard", opts:4, extra:2, pairs:5},{name:"Hard", opts:6, extra:6, pairs:7}];
const PASS = 80;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plainEn = s => s.replace(/\[[\d+]+\]/g, "").replace(/[{}]/g, "");
function tr(s){   // romanisation, for languages that show one (LANG.romanise)
  if (!LANG.romanise) return "";
  return s.split(/\s+/).map(w => {
    const core = stripPunct(w);
    if (!core) return "";
    if (core === "___") return "___";
    return TR[core] ?? "";
  }).filter(Boolean).join(" ");
}
const hiHTML = s => `<span><span class="hi" lang="${LANG.code}">${esc(s)}</span>${tr(s) ? `<span class="tr"> ${esc(tr(s))}</span>` : ""}</span>`;
const show1 = (s, tl) => tl ? hiHTML(s) : qText(s);
/* an item's say on a passage is one or two of its whole lines joined by a space, in passage order: their indexes, or null */
const passLines = (pass, say) => {
  if (!say) return [];
  for (let i = 0; i < pass.hi.length; i++){
    if (pass.hi[i] === say) return [i];
    for (let j = i + 1; j < pass.hi.length; j++) if (pass.hi[i] + " " + pass.hi[j] === say) return [i, j];
  }
  return null;
};
/* a reading passage (unit.passages): its sentences with romanisation, shown above each question about it */
const passageHTML = it => it.pass ? `<div class="passage"><div class="phead"><h3>${esc(it.pass.title || "Read")}</h3>${hasAudio() ? `<button class="spk" id="pspk" aria-label="Hear the passage">${SPK}</button>` : ""}</div>${it.pass.hi.map((l, i) => `<p class="pline" data-line="${i}"><span class="hi" lang="${LANG.code}">${esc(l)}</span><span class="tr">${esc(tr(l))}</span></p>`).join("")}</div>` : "";
function shuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const sample = (a, n) => shuffle(a).slice(0, n);
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

/* ---- storage: one key per unit (the pilot's key for Unit 1), plus app-wide settings ---- */
/* Each stored object carries _t, the time it last changed. localStorage is the working copy;
   when the hosted page offers a per-user store (claude.use("db")), it syncs on top (see sync). */
const PFX = "romanian-practice:", APPKEY = PFX + "app";
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const body = v => { const {_t, ...b} = v; return JSON.stringify(b); };
const seen = {}; // key -> body last stored, so save() writes only what changed
/* app-wide settings and the game layer (src/fun.js): XP earned per day, badges with the time they were earned, daily goal,
   sound effects; and the mărțișor shop (src/rewards.js): owned {item id: [time, pearls paid]} and look, the choices in use */
const appDefaults = v => { const a = Object.assign({translit:false, trv:1, level:1, unlockAll:false, reviewDay:null, reviewBest:null, xpDays:{}, badges:{}, gloss:{}, goal:100, sfx:true, reasons:false, owned:{}, look:{}}, v || {}); if (!LEVELS[a.level] || LEVELS[a.level].gone) a.level = 1; a.xpDays = a.xpDays || {}; a.badges = a.badges || {}; a.gloss = a.gloss || {}; a.owned = a.owned || {}; a.look = Object.assign({confetti:"classic", motu:"blue", accent:"violet", voice:""}, a.look); return a; };
let app = appDefaults(load(APPKEY));
/* romanisation is off by default: saved state from before that (no trv) is switched off once; the question page has a
   per-question peek (below) for when the learner is really stuck */
{ const sv = load(APPKEY); if (sv && sv.trv == null) app.translit = false; }
const glossNew = !(load(APPKEY) || {}).gloss; // saved progress from before the glossary: src/start.js backfills it
if (!load(APPKEY)){ const u1 = load(PFX + "unit1"); if (u1){ if (LEVELS[u1.level] && !LEVELS[u1.level].gone) app.level = u1.level; } }
seen[APPKEY] = body(app);
const ustate = {};
function ust(u){
  if (!ustate[u.id]){ const s = ustate[u.id] = unitDefaults(load(PFX + u.id)); seen[PFX + u.id] = body(s); }
  return ustate[u.id];
}
/* a unit's progress: best score, missed items, skill counts, review boxes, and hist {lesson id: [[time, %, level], …]}, the last HIST_N runs */
const HIST_N = 30;
function unitDefaults(v){ const s = Object.assign({best:{}, missed:{}, skills:{}, srs:{}, hist:{}}, v || {}); s.srs = s.srs || {}; s.hist = s.hist || {}; return s; }
/* score histories from two copies: every run either has, by time */
function mergeHist(a, b){
  const out = {};
  [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].sort().forEach(id => {
    const by = {}; [...((a || {})[id] || []), ...((b || {})[id] || [])].forEach(r => { by[r[0]] = r; });
    out[id] = Object.values(by).sort((x, y) => x[0] - y[0]).slice(-HIST_N);
  });
  return out;
}
const getKey = k => k === APPKEY ? app : ustate[k.slice(PFX.length)];
function save(){
  const now = Date.now();
  [APPKEY, ...Object.keys(ustate).map(id => PFX + id)].forEach(k => {
    const v = getKey(k), b = body(v);
    if (seen[k] === b) return;
    seen[k] = b; v._t = now; store(k, v); sync.dirty(k);
  });
}
const L = () => LEVELS[app.level];

/* ---- cloud sync: one private document per unit plus one for settings, under data/users/<id>/ ----
   Merge rule: the newer copy wins, except best scores, which keep the higher of the two,
   so a passed test (and the units it unlocks) is never lost, and XP per day and badges, which keep the
   higher day total and every badge either side has. */
const sync = (() => {
  let db = null, uid = null, status = "connecting", pending = new Set(), timer = null, pulling = null;
  const chain = {};
  const ref = k => db.collection("data/users/" + uid).doc(k.slice(PFX.length));
  const allKeys = () => [APPKEY, ...UNITS.map(u => PFX + u.id)];
  const set = s => { status = s; const el = document.getElementById("syncnote"); if (el) el.textContent = label(); };
  function label(){
    return {connecting:"Checking for saved progress…", synced:"Progress syncs to your claude.ai account, so it follows you between devices.",
      syncing:"Saving progress…", local:"Progress is saved in this browser only. Save a backup now and then (below) so clearing site data can't wipe it.",
      error:"Could not reach your saved progress. It is kept on this device and will sync next time."}[status];
  }
  function dirty(k){ if (!db) return; pending.add(k); clearTimeout(timer); timer = setTimeout(flush, 1500); }
  function write(k){
    const v = getKey(k); if (!v) return Promise.resolve();
    const doc = {_t: v._t || Date.now(), json: body(v)};
    return chain[k] = (chain[k] || Promise.resolve()).then(() => ref(k).set(doc));
  }
  function flush(){
    clearTimeout(timer);
    if (!db || !pending.size) return;
    const ks = [...pending]; pending.clear(); set("syncing");
    Promise.all(ks.map(write)).then(() => set("synced"), () => { ks.forEach(k => pending.add(k)); set("error"); });
  }
  function merge(k, local, remote){
    const lt = local._t || 0, rt = remote._t || 0;
    const out = JSON.parse(JSON.stringify(rt > lt ? remote : local));
    if (k === APPKEY) mergeFun(out, rt > lt ? local : remote);
    else {
      out.best = Object.assign({}, local.best, remote.best);
      for (const id in local.best) out.best[id] = Math.max(local.best[id] || 0, (remote.best || {})[id] || 0);
      out.hist = mergeHist(local.hist, remote.hist);
    }
    out._t = Math.max(lt, rt);
    return out;
  }
  async function pullOne(k){
    if (k !== APPKEY) ust(UNITS.find(u => PFX + u.id === k));
    const snap = await ref(k).get(), local = getKey(k), hadLocal = load(k) != null;
    if (!snap.exists){ if (hadLocal) await write(k); return false; }
    const d = snap.data(); let remote;
    try { remote = Object.assign(JSON.parse(d.json), {_t: d._t || 0}); } catch (e) { return false; }
    const out = merge(k, local, remote), ob = body(out), rb = body(remote);
    if (ob !== rb) out._t = Date.now(); // the merge made a version neither side had
    const changed = ob !== seen[k];
    if (changed || (local._t || 0) !== out._t){
      if (k === APPKEY) app = appDefaults(out);
      else ustate[k.slice(PFX.length)] = unitDefaults(out);
      seen[k] = ob; store(k, getKey(k));
    }
    if (ob !== rb) await write(k);
    return changed;
  }
  function pull(){
    if (!db || pulling) return pulling;
    set("syncing");
    pulling = Promise.all(allKeys().map(pullOne)).then(ch => {
      set("synced");
      if (ch.some(Boolean)) glBackfill(); // progress pulled from another device may hold questions this one hasn't met
      if (ch.some(Boolean)) rerender();
    }, () => set("error")).finally(() => { pulling = null; });
    return pulling;
  }
  async function start(){
    const c = window.claude;
    if (!c || typeof c.use !== "function") return set("local");
    const timeout = new Promise(r => setTimeout(() => r(null), 10000));
    try {
      const [d, u] = await Promise.race([Promise.all([c.use("db"), c.use("user")]), timeout.then(() => [null, null])]);
      uid = u ? await u.id() : null;
      db = d && uid ? d : null;
    } catch (e) { db = null; }
    if (!db) return set("local");
    await pull();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); else pull(); });
    window.addEventListener("pagehide", flush);
  }
  return {dirty, start, label, allKeys};
})();

/* ---- backup: every stored key in one JSON file (or text, where downloads are blocked).
   Restoring takes the backup's copy of each key, except best scores, which keep the higher of the two. */
const BACKUP_TAG = "romanian-practice-backup";
function backupText(){
  const data = {};
  sync.allKeys().forEach(k => { if (k !== APPKEY) ust(UNITS.find(u => PFX + u.id === k)); data[k.slice(PFX.length)] = JSON.parse(JSON.stringify(getKey(k))); });
  return JSON.stringify({kind: BACKUP_TAG, version: 1, saved: new Date().toISOString(), data});
}
function restoreBackup(text){
  let b; try { b = JSON.parse(text); } catch (e) { throw new Error("That isn't a backup file (it isn't valid JSON)."); }
  if (!b || b.kind !== BACKUP_TAG || !b.data || typeof b.data !== "object") throw new Error(`That file isn't a ${LANG.name} practice backup.`);
  const now = Date.now(); let n = 0;
  sync.allKeys().forEach(k => {
    const imp = b.data[k.slice(PFX.length)];
    if (!imp || typeof imp !== "object") return;
    if (k === APPKEY) app = appDefaults(mergeFun(imp, app));
    else {
      const local = ust(UNITS.find(u => PFX + u.id === k)), best = Object.assign({}, local.best, imp.best);
      for (const id in local.best) best[id] = Math.max(local.best[id] || 0, (imp.best || {})[id] || 0);
      ustate[k.slice(PFX.length)] = unitDefaults(Object.assign({}, imp, {best, hist: mergeHist(local.hist, imp.hist)}));
    }
    const v = getKey(k); v._t = now; seen[k] = body(v); store(k, v); sync.dirty(k); n++;
  });
  if (!n) throw new Error("That backup holds no progress for these units.");
  glBackfill();
  return b.saved ? new Date(b.saved) : null;
}
function backupHTML(){
  return `<details class="backup"><summary>Back up or restore progress</summary>
    <p class="note">Save a backup file now and then. Load it here, or on another phone or browser, to carry your progress over. Restoring replaces this browser's progress with the backup's, but never lowers a best score.</p>
    <div class="tools"><button class="chip" id="bksave">Save backup file</button><button class="chip" id="bkload">Load backup file</button><input type="file" id="bkfile" accept=".json,application/json,text/plain" hidden></div>
    <p class="note">If saving or loading a file doesn't work here, copy the text instead and paste it on the other device.</p>
    <textarea id="bktext" rows="3" spellcheck="false" autocomplete="off" placeholder="Paste backup text here"></textarea>
    <div class="tools"><button class="chip" id="bkcopy">Copy backup text</button><button class="chip" id="bkpaste">Restore pasted text</button></div>
    <p class="note" id="bkmsg" role="status"></p></details>`;
}
function wireBackup(){
  const msg = t => { document.getElementById("bkmsg").textContent = t; };
  const ta = document.getElementById("bktext"), file = document.getElementById("bkfile");
  const done = when => { rerender(); const d = document.querySelector("details.backup"); if (d) d.open = true; msg(`Progress restored${when && !isNaN(when) ? ` from the backup of ${when.toLocaleString()}` : ""}.`); };
  const tryRestore = text => { try { done(restoreBackup(text)); } catch (e) { msg(e.message); } };
  document.getElementById("bksave").onclick = () => {
    try {
      const d = new Date(), stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const url = URL.createObjectURL(new Blob([backupText()], {type: "application/json"}));
      const a = Object.assign(document.createElement("a"), {href: url, download: `romanian-practice-backup-${stamp}.json`});
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
      msg("Backup file saved to your downloads.");
    } catch (e) { msg("Couldn't save a file here. Use Copy backup text instead."); }
  };
  document.getElementById("bkload").onclick = () => file.click();
  file.onchange = () => { const f = file.files[0]; if (!f) return; f.text().then(tryRestore, () => msg("Couldn't read that file.")); file.value = ""; };
  document.getElementById("bkcopy").onclick = () => {
    ta.value = backupText(); ta.select();
    const ok = () => msg("Backup text copied. Paste it into this box on the other device and tap Restore pasted text.");
    const fallback = () => { try { if (document.execCommand("copy")) return ok(); } catch (e) {} msg("The backup text is in the box above. Select it all and copy it."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(ok, fallback); else fallback();
  };
  document.getElementById("bkpaste").onclick = () => { if (!ta.value.trim()) return msg("Paste the backup text into the box first."); tryRestore(ta.value.trim()); };
}

/* ---- audio: recorded clip, then a browser voice for the language, then the hosted page's voice ---- */
let voice = null, cloudTTS = null, askClaude = null;
function pickVoice(){
  if (!("speechSynthesis" in window)) return;
  voice = speechSynthesis.getVoices().find(v => new RegExp("^" + LANG.code + "(-|_|$)", "i").test(v.lang)) || null;
  rerender();
}
const audioSource = () => Object.keys(AUDIO).length ? "recorded clips" : voice ? "browser voice" : cloudTTS ? "built-in voice" : "";
const hasAudio = () => !!audioSource();
/* the source speak() will use for this text: a clip, a browser voice (the one picked in the shop, else the first
   Hindi one) or the hosted voice. src/draw.js times the pen by it. */
function speakSource(text){
  if (AUDIO[text.replace(/___/g, "").trim()]) return "clip";
  const ch = chosenVoice();
  if (ch && ch.cloud) return "cloud";
  return (ch && ch.web) || voice ? "browser" : cloudTTS ? "cloud" : "";
}
/* hooks (optional, used by speakDraw in src/draw.js): start() when the sound begins, end(ms heard), fail() */
function speak(text, hooks){
  text = text.replace(/___/g, "").trim();
  // Ursu's mouth opens for this reading (src/motu.js); end or fail closes it unless a newer reading has begun
  const h = hooks || {}, n = motuTalk(true), call = (f, ...a) => { if (f !== "start") motuTalk(false, n); try { if (h[f]) h[f](...a); } catch (e) {} };
  try {
    if (AUDIO[text]) {
      const a = new Audio(AUDIO[text]);
      a.onplaying = () => call("start"); a.onended = () => call("end", a.duration * 1000); a.onerror = () => call("fail");
      a.play().catch(() => call("fail")); return;
    }
    const ch = chosenVoice(), wv = ch ? ch.web : voice; // a voice picked in the shop (src/rewards.js), else the usual order
    if (wv && !(ch && ch.cloud)){
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = wv; u.lang = wv.lang; u.rate = LANG.ttsRate;
      let t0 = 0;
      u.onstart = () => { t0 = performance.now(); call("start"); };
      u.onend = () => call("end", t0 ? performance.now() - t0 : 0);
      u.onerror = () => call("fail");
      speechSynthesis.speak(u);
    } else if (cloudTTS) cloudTTS.speak(text, Object.assign({language:LANG.code, rate:LANG.ttsRate}, ch && ch.cloud ? {voice:ch.cloud} : {})).then(r => call("end", r && r.playedMs), () => call("fail"));
    else call("fail");
  } catch (e) { call("fail"); }
}
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

/* ---- per-unit runtime: vocabulary, fixed items, lessons ---- */
function prepare(u){
  if (u._ready) return u;
  u._V = u.vocab.map(v => Object.assign({}, v));
  u._items = {};
  u._skills = Object.assign({}, BASE_SKILLS, u.skills);
  u.lessons.forEach(l => l.items.forEach(raw => {
    const it = Object.assign({}, raw, {skill: raw.skill || l.skill, _u: u, _lesson: l.id});
    it.wrongMap = Object.fromEntries((raw.wrong || []).map(([c, e]) => [c, e]));
    if (it.t === "mc") it.opts = [it.a, ...(raw.wrong || []).map(x => x[0])];
    if (raw.p && u.passages && u.passages[raw.p]){ it.pass = u.passages[raw.p]; it.evi = passLines(it.pass, raw.say) || []; }
    if (it.t === "tiles") { it.extra = (raw.wrong || []).map(x => x[0]); it.alt = raw.alt || []; }
    u._items[it.id] = it;
  }));
  /* Hard level pads sentence building with this unit's declared distractor forms only (mostly
     invalid words), so a padding tile can never complete a second correct sentence. */
  u._tilepool = Object.keys(u.distractors || {}).filter(w => !/\s/.test(w));
  const ids = lid => Object.values(u._items).filter(i => i._lesson === lid);
  /* questions on a reading passage stay together, in the order written, and show the passage each time */
  const byPassage = list => { const g = {}; list.forEach(i => (g[i.p || i.id] = g[i.p || i.id] || []).push(i)); return Object.values(g); };
  const lessonItems = list => list.some(i => i.pass) ? shuffle(byPassage(list)).flat() : shuffle(list);
  const testBlocks = (list, n) => { // [[item], …], or one block per passage so its questions stay together in the test
    if (!list.some(i => i.pass)) return sample(list, n).map(i => [i]);
    const out = []; let left = n;
    shuffle(byPassage(list)).forEach(g => { if (left > 0){ out.push(g.slice(0, left)); left -= g.length; } });
    return out;
  };
  const V = u._V;
  const testSpec = u.test || {vocab:5};
  u._lessons = [
    {id:"words", title:"Words: read and choose", desc:`${LANG.name} to English and back`, n:14, make:() => sample(V, 14).map((w, i) => vocabItem(u, w, i % 2 ? "e2h" : "h2e"))},
    {id:"listen", title:"Words: listen and choose", desc:"Hear a word, pick its meaning", n:10, needsAudio:true, make:() => sample(V, 10).map(w => vocabItem(u, w, "listen"))},
    {id:"match", title:"Match pairs", desc:"Words and their meanings", n:3, unit:"rounds", make:() => [0, 1, 2].map(n => matchItem(u, n))},
    ...u.lessons.map(l => ({id:l.id, title:l.title, desc:l.desc, n:l.items.length, make:() => lessonItems(ids(l.id))})),
    {id:"test", title:"Unit test", desc:`A mix of everything. ${PASS}% to pass`, test:true,
      n:Object.values(testSpec).reduce((a, b) => a + b, 0),
      make:() => shuffle(Object.entries(testSpec).flatMap(([k, n]) => k === "vocab"
        ? sample(V, n).map((w, i) => [vocabItem(u, w, hasAudio() && i < 2 ? "listen" : i % 2 ? "e2h" : "h2e")])
        : testBlocks(ids(k), n))).flat()}
  ];
  u._ready = true; return u;
}
UNITS.forEach(prepare);

function vocabItem(u, w, mode){ // mode: h2e, e2h, listen
  const need = L().opts - 1, V = u._V;
  const pool = V.filter(o => o.hi !== w.hi && o.en !== w.en);
  const same = pool.filter(o => o.c === w.c);
  const ds = sample(same.length >= need ? same : pool, need);
  const base = {kind:"vocab", word:w.hi, _u:u};
  if (mode === "h2e") return {...base, id:`v:${w.hi}:h2e`, t:"mc", tl:false, skill:"vocab", q:"What does this mean?", hi:w.hi, audio:true, opts:[w.en, ...ds.map(d => d.en)], a:w.en};
  if (mode === "e2h") return {...base, id:`v:${w.hi}:e2h`, t:"mc", tl:true, skill:"vocab", q:`Which word means “${w.en}”?`, opts:[w.hi, ...ds.map(d => d.hi)], a:w.hi, say:w.hi};
  return {...base, id:`v:${w.hi}:listen`, t:"listen", tl:false, skill:"listen", q:"Listen. What did you hear?", sayNow:w.hi, opts:[w.en, ...ds.map(d => d.en)], a:w.en, reveal:w.hi};
}
/* "Can't listen now": the same word as a silent read-and-choose item, with no speaker button and no sound of its own */
function quietItem(it){
  const w = it._u._V.find(x => x.hi === it.word);
  return w ? {...vocabItem(it._u, w, "h2e"), audio:false, quiet:true} : null;
}
function matchItem(u, n){ const ws = sample(u._V, L().pairs); return {id:`m:${n}`, t:"match", skill:"vocab", q:"Match each word to its meaning", pairs:ws.map(w => [w.hi, w.en]), nosave:true, _u:u}; }
function itemById(u, id){
  if (u._items[id]) return u._items[id];
  const m = id.match(/^v:(.+):(h2e|e2h|listen)$/);
  if (m){ const w = u._V.find(x => x.hi === m[1]); if (w) return vocabItem(u, w, m[2] === "listen" && !hasAudio() ? "h2e" : m[2]); }
  return null;
}

/* ---- unlocking and spaced review ---- */
const passed = u => (ust(u).best.test || 0) >= PASS;
const unlocked = u => app.unlockAll || u.n === UNITS[0].n || passed(UNITS[UNITS.indexOf(u) - 1]);
const INTERVALS = [1, 2, 4, 8, 16, 32];
function record(it, ok){
  if (it.nosave) return;
  const s = ust(it._u);
  if (ok) delete s.missed[it.id]; else s.missed[it.id] = 1;
  const box = ok ? Math.min((s.srs[it.id] ? s.srs[it.id][0] : 0) + 1, INTERVALS.length - 1) : 0;
  s.srs[it.id] = [box, today() + (ok ? INTERVALS[box] : 0)];
}
function reviewPool(){
  const done = UNITS.filter(passed), t = today(), missed = [], due = [];
  done.forEach(u => {
    const s = ust(u);
    Object.keys(s.missed).forEach(id => { const it = itemById(u, id); if (it) missed.push(it); });
    Object.entries(s.srs).forEach(([id, [, d]]) => { if (d <= t && !s.missed[id]){ const it = itemById(u, id); if (it) due.push([d, it]); } });
  });
  return {done, missed, due: due.sort((a, b) => a[0] - b[0]).map(x => x[1])};
}
function reviewItems(){
  const {done, missed, due} = reviewPool();
  let items = [...shuffle(missed), ...due].slice(0, 20);
  if (items.length < 10 && done.length){ // top up with never-seen fixed items from completed units
    const seen = new Set(items.map(i => i._u.id + i.id));
    const fresh = done.flatMap(u => Object.values(u._items).filter(i => !ust(u).srs[i.id] && !seen.has(u.id + i.id)));
    items = items.concat(sample(fresh, 10 - items.length));
  }
  return shuffle(items);
}

/* ---- why: the points shown under "Why", one sentence per bullet ---- */
function wordWhy(w){
  return [`${MK_OPEN}${w.hi}${MK_CLOSE} means “${w.en}”.`, ...(w.c === "n" && w.g ? [`${MK_OPEN}${w.hi}${MK_CLOSE} is a ${genderLabel(w.g)} noun.`] : [])];
}
/* after a right answer */
function rightWhy(it){
  if (it.t === "match") return [];
  if (it.kind === "vocab"){ const w = it._u._V.find(x => x.hi === it.word); return w ? wordWhy(w) : []; }
  return it.why ? [it.why] : [];
}
/* after a wrong answer: why the chosen answer is wrong (bad) and why the right one is right (good) */
function explain(it, chosen){
  if (it.t === "match") return {bad: [], good: []};
  if (it.t !== "tiles" && it.kind === "vocab"){
    const V = it._u._V, c = V.find(x => x.hi === chosen || x.en === chosen), w = V.find(x => x.hi === it.word);
    return {bad: c ? [`${MK_OPEN}${c.hi}${MK_CLOSE} means “${c.en}”.`] : [], good: w ? wordWhy(w) : []};
  }
  const bad = it.t === "tiles" ? explainTiles(it, chosen) : it.wrongMap[chosen] ? [it.wrongMap[chosen]] : [];
  return {bad, good: it.why && !bad.some(p => p.includes(it.why)) ? [it.why] : []};
}
/* sentences of a point: split after . ! ? (not e.g.) when the next sentence starts with a capital, a digit, a quote or a «marked» word.
   A short English lead-in such as “Not a word.” stays with the sentence after it. */
const sentences = s => String(s).split(new RegExp("(?<=[^\\s.][.!?])(?<!\\b(?:e\\.g|i\\.e|etc|cf|vs)\\.)\\s+(?=[A-ZĂÂÎȘȚ0-9" + reEsc(MK_OPEN) + "“\"(])")).map(x => x.trim()).filter(Boolean)
  .reduce((a, x) => { const p = a[a.length - 1]; if (p && p.split(/\s+/).length < 4 && !hasMarks(p)) a[a.length - 1] += " " + x; else a.push(x); return a; }, []);
/* each «marked» span of prose, shown as target-language text: a word or phrase, or an ending (hyphen at one end) with its note */
function spanHTML(t){
  const unesc = x => x.replace(/&amp;/g, "&");
  return t.split("/").map(part => isEndingSpan(part) ? endingHTML(unesc(part)) : `<span class="hw"><span class="hi" lang="${LANG.code}">${part}</span></span>`).join("/");
}
function richText(s){
  const hold = [];   // marked spans are set aside first so the glossary pass does not touch them
  return glLinkText(esc(s).replace(MARK_RE, (m, t) => `\u0001${hold.push(spanHTML(t)) - 1}\u0002`), hold)
    .replace(/\u0001(\d+)\u0002/g, (m, k) => hold[+k]);
}
/* a word ending: a hyphen at the side where it attaches, with the note from content/endings.json as its tooltip */
const endingHTML = w => { const core = w.replace(/^-|-$/g, ""), note = ENDINGS[core]; return `<span class="hw he"${note ? ` title="${esc(note)}"` : ""}>${w.startsWith("-") ? `<span class="hy">-</span>` : ""}<span class="hi" lang="${LANG.code}">${esc(core)}</span>${w.endsWith("-") ? `<span class="hy">-</span>` : ""}</span>`; };
/* question text: plain, except that «marked» words and endings are shown as target text */
const qText = s => esc(s).replace(MARK_RE, (m, t) => spanHTML(t));
/* a plain target-language answer, in the why headings */
const tlHTML = s => `<span class="hw"><span class="hi" lang="${LANG.code}">${esc(s)}</span></span>`;
/* "masculine" and "feminine" are coloured wherever they appear on screen: every text node added is checked */
const GENDER = /\b(?:feminine|masculine|neuter)s?\b/i, GENDER_SPLIT = /(\b(?:feminine|masculine|neuter)s?\b)/i;
function genderize(node){
  if (!node || !document.body.contains(node)) return;
  const skip = ".gf,.gm,.gn,textarea,script,style,svg,.dw-sr";
  const texts = [];
  if (node.nodeType === 3){ if (GENDER.test(node.data) && !node.parentElement.closest(skip)) texts.push(node); }
  else if (node.nodeType === 1 && !node.closest(skip)){
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {acceptNode: t => GENDER.test(t.data) && !t.parentElement.closest(skip) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
    while (w.nextNode()) texts.push(w.currentNode);
  }
  texts.forEach(t => {
    const frag = document.createDocumentFragment();
    t.data.split(GENDER_SPLIT).forEach((part, i) => {
      if (!part) return;
      if (i % 2){ const s = document.createElement("span"); s.className = /^f/i.test(part) ? "gf" : /^n/i.test(part) ? "gn" : "gm"; s.textContent = part; frag.appendChild(s); }
      else frag.appendChild(document.createTextNode(part));
    });
    t.replaceWith(frag);
  });
}
function genderWatch(){
  genderize(document.body);
  new MutationObserver(ms => ms.forEach(m => m.type === "characterData" ? genderize(m.target) : m.addedNodes.forEach(genderize))).observe(document.body, {childList: true, subtree: true, characterData: true});
}
/* the Why panel: a red section for why the chosen answer is wrong, a blue one for why the right answer is right,
   headed “Why <chosen> is wrong” and “Why <right answer> is right” */
const ansText = (it, a) => it.t === "tiles" ? a.join(" ") : a;
const whyName = (s, tl) => tl ? tlHTML(s) : `“${qText(s)}”`;
function whyHTML({bad, good}, it, chosen){
  const seen = new Set(), list = ps => [...new Set(ps.flatMap(sentences))].filter(s => !seen.has(s) && seen.add(s));
  const sec = (cls, h, ss) => ss.length ? `<section class="why ${cls}"><h3>${h}</h3><ul>${ss.map(s => `<li>${richText(s)}</li>`).join("")}</ul></section>` : "";
  return sec("why-bad", `Why ${whyName(ansText(it, chosen), tlOf(it))} is wrong`, list(bad)) + sec("why-ok", `Why ${whyName(ansText(it, it.t === "tiles" ? it.ans : it.a), tlOf(it))} is right`, list(good));
}
function explainTiles(it, got){
  const ans = it.ans, key = a => a.slice().sort().join(" ");
  if (key(ans) === key(got)) return [it.order || "You picked the right words but in the wrong order."];
  const parts = [];
  const extraUsed = got.filter(w => !ans.includes(w));
  extraUsed.forEach(w => {
    if (it.wrongMap[w]) parts.push(it.wrongMap[w]);
    else if (it._u.distractors && w in it._u.distractors) parts.push(`${MK_OPEN}${w}${MK_CLOSE} is not a correct form here.`);
    else { const v = it._u._V.find(x => x.hi === w); parts.push(`${MK_OPEN}${w}${MK_CLOSE}${v ? ` (“${v.en}”)` : ""} does not belong in this sentence.`); }
  });
  const missing = ans.filter(w => !got.includes(w));
  if (missing.length) parts.push(`You left out ${missing.map(w => MK_OPEN + w + MK_CLOSE).join(", ")}.`);
  if (got.length !== ans.length && !parts.length) parts.push("The sentence has the wrong number of words.");
  if (!parts.length) parts.push("A word is repeated or in the wrong place.");
  return parts;
}

/* ---- colour-matched translation ---- */
function alignHTML(en, toks){
  const col = {}; let n = 0;
  const enH = esc(en).replace(/(\{[^}]+\}|[^\s\[\]{}]+)\[([\d+]+)\]/g, (m, w, ix) => { const c = n++ % 7; ix.split("+").forEach(i => col[+i] = c); return `<span class="al al${c}">${w.replace(/[{}]/g, "")}</span>`; });
  const hiH = toks.map((w, i) => { const c = stripPunct(w); return `<span class="tok${i in col ? ` al al${col[i]}` : ""}"${wpAttr(c)}><span class="hi" lang="${LANG.code}">${esc(w)}</span><span class="tr">${romHTML(c)}</span></span>`; }).join("");
  const notes = [...new Set(toks.map(w => stripPunct(w)).filter((w, i) => !(i in col) && GLOSS[w]))].map(w => `${w} ${GLOSS[w]}.`).join(" ");
  return `<div class="align"><div class="line">${hiH}</div><div class="enline">${enH}</div>${notes ? `<p class="note">${esc(notes)}</p>` : ""}</div>`;
}
const alignFor = it => it.t === "tiles" ? alignHTML(it.en, it.ans) : it.en && it.say ? alignHTML(it.en, words(it.say)) : "";

/* ---- sound colours: outlines pre-shaped by tools/glyphs.js, drawn glyph by glyph so a vowel sign or reph gets its own colour ---- */
const SND = DATA.sounds || null;
const sid = n => "g-" + n.replace("#", "_");
function soundDefs(){
  if (!SND || document.getElementById("snd-defs")) return;
  const clip = new Set();
  Object.values(SND.words).forEach(w => w.t.forEach(t => t.p.forEach(q => { if (q.length > 4) clip.add(q[0]); })));
  const defs = Object.entries(SND.glyphs).map(([n, d]) => `<path id="${sid(n)}" d="${d}"/>`).join("") + [...clip].map(n => `<clipPath id="k-${sid(n)}"><use href="#${sid(n)}"/></clipPath>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `<svg id="snd-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);
}
function soundHTML(form){
  const e = SND && SND.words[form]; if (!e) return "";
  const H = 52, use = (n, x, y, c) => `<use href="#${sid(n)}" transform="translate(${x} ${y})" class="sc${c}"/>`;
  const svgs = e.t.map((t, i) => `<svg class="snd" viewBox="${t.vb[0]} -980 ${t.vb[1]} 1400" width="${Math.round(t.vb[1] * H / 1400)}" height="${H}" role="img" aria-label="${esc(form)}" style="display:inline-block"><g transform="scale(1,-1)">${t.p.map(([n, x, y, c, plain, c2]) => plain ? use(n, x, y, c) + `<use href="#${sid(plain)}" clip-path="url(#k-${sid(n)})" transform="translate(${x} ${y})" class="sc${c2}"/>` : use(n, x, y, c)).join("")}</g></svg>${e.s[i] ? esc(e.s[i]) : ""}`).join("");
  return `<div class="sndw"${wpAttr(form)}><div>${svgs}</div><div class="sndr tr">${romSpans(e.r)}</div></div>`;
}
const romSpans = r => r.map(([t, c, k]) => k === "-" ? esc(t) : `<span class="${c >= 0 && k !== "s" ? "sc" + c : ""}${k === "i" ? " i" : ""}${k === "s" ? " s" : ""}">${esc(t)}</span>`).join("");
/* a form's romanisation in sound colours, as printed (no silent “(a)”); plain for forms with no glyphs */
function romHTML(form){
  const e = SND && SND.words[form];
  if (!e) return esc(TR[form] || "");
  return e.r.filter(x => x[2] !== "s").map(([t, c, k]) => k === "-" || c < 0 ? esc(t) : `<span class="sc${c}">${esc(t)}</span>`).join("");
}
/* a form's letters in sound colours, sized to the text around it (the finished state of src/draw.js's pen) */
function hiColHTML(form){
  const e = SND && SND.words[form];
  if (!e) return `<span class="hi" lang="${LANG.code}">${esc(form)}</span>`;
  const use = (n, x, y, c, clip) => `<use href="#${sid(n)}" transform="translate(${x} ${y})" class="dwf${c % 5}"${clip ? ` clip-path="url(#k-${sid(clip)})"` : ""}/>`;
  return `<span class="hi hic" lang="${LANG.code}"><span class="dw-sr">${esc(form)}</span>${e.t.map((t, i) => `<svg class="dw" viewBox="${t.vb[0]} -980 ${t.vb[1]} 1400" style="width:${(t.vb[1] / 1000).toFixed(3)}em" aria-hidden="true"><g transform="scale(1,-1)">${t.p.map(([n, x, y, c, plain, c2]) => use(n, x, y, c) + (plain ? use(plain, x, y, c2, n) : "")).join("")}</g></svg>${e.s && e.s[i] ? esc(e.s[i]) : ""}`).join("")}</span>`;
}
function soundsHTML(it){
  if (!SND) return "";
  const cand = [it.word, it.hi, it.reveal, it.tl ? it.a : "", ...(it.say ? words(it.say) : []), ...(it.t === "tiles" ? it.ans : [])];
  const forms = [...new Set(cand.filter(Boolean).map(c => stripPunct(c).trim()))].filter(f => SND.words[f]).slice(0, 8);
  const cards = forms.map(soundHTML).join("");
  return cards ? `<details class="sounds"><summary>Sounds</summary><div class="sndgrid">${cards}</div><p class="note">One colour is one sound. A dotted “a” is the built-in a, a grey (a) is not pronounced. Letters that the script fuses into one shape share a colour.</p></details>` : "";
}

/* ---- "Explain more": the hosted page's sample hook, else the local helper (tools/explain-server) ---- */
function askPrompt(it, chosen){
  const right = it.t === "tiles" ? it.ans.join(" ") : it.a, mine = it.t === "tiles" ? chosen.join(" ") : chosen;
  const scope = UNITS.filter(u => u.n <= it._u.n).map(u => `Unit ${u.n}: ${u.scope}`).join("; ");
  return `You are a patient ${LANG.tutor}. A beginner got a practice question wrong. They have only studied: ${scope}.
Explain in at most five short sentences why their answer is wrong and why the right answer is right. Name the specific rule. ${LANG.romanise ? `Give a romanisation after each ${LANG.name} word. ` : ""}Do not use grammar beyond what they have studied. Plain text only, no lists or headings.

${it.pass ? `Passage:\n${it.pass.hi.join("\n")}\n` : ""}Question: ${it.q}${it.t === "tiles" ? `\nEnglish sentence: ${plainEn(it.en)}` : ""}${it.hi ? `\n${LANG.name} shown: ${it.hi}` : ""}${it.reveal ? `\nWord played aloud: ${it.reveal}` : ""}
${it.opts ? `Choices: ${(it._opts || it.opts).join(" | ")}` : `Word tiles offered: ${[...it.ans, ...it.extra].join(" | ")}`}
Learner's answer: ${mine}
Right answer: ${right}${it.why ? `\nRule note: ${it.why}` : ""}`;
}
function wireAsk(root, it, chosen){
  const btn = root.querySelector(".askbtn"), out = root.querySelector(".ai");
  if (!btn) return;
  btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "Asking Claude…";
    try {
      const r = await askClaude(askPrompt(it, chosen), {modelTier:"quick", onText: ({text}) => { out.textContent = text; }});
      out.textContent = r.text; btn.hidden = true;
    } catch (e) {
      if (e && e.text) out.textContent = e.text;
      btn.textContent = e && e.code === "rate_limited" ? "Busy. Try again in a moment" : "Could not get an explanation";
      if (e && e.code === "rate_limited") btn.disabled = false;
    }
  };
}
const askHTML = () => askClaude ? `<button class="askbtn">Ask Claude to explain more</button><div class="ai" aria-live="polite"></div>` : "";

/* ---- views ---- */
const root = document.getElementById("app"), foot = document.getElementById("foot"), fb = document.getElementById("fb"), footbtns = document.getElementById("footbtns");
let view = "home", run = null, cur = null, setFrom = null, homeY = 0;
/* home and its sections (Daily review, Units, Rewards, Settings) plus a unit's page: everything but a run and its results */
/* romanisation shown or hidden on every page; "peek" shows it on this question only (button in the question header) */
const trClass = () => { document.body.classList.toggle("notr", !app.translit); document.body.classList.remove("peek"); };
const trPeek = on => { document.body.classList.toggle("peek", on); const b = document.getElementById("trpeek"); if (b){ b.setAttribute("aria-pressed", on); b.title = on ? "Hide romanisation" : "Show romanisation (only if you're stuck)"; } };
const SECTIONS = ["review", "units", "rewards", "settings"];
const onMenu = () => view === "home" || view === "unit" || SECTIONS.includes(view);
/* redraw the current page in place: same scroll, same <details> open or shut */
function rerender(){
  if (!onMenu()) return;
  const y = scrollY, open = [...root.querySelectorAll("details")].map(d => d.open);
  if (view === "unit" && cur) unitView(cur); else if (SECTIONS.includes(view)) section(view); else home();
  const ds = root.querySelectorAll("details");
  if (ds.length === open.length) ds.forEach((d, i) => { d.open = open[i]; });
  scrollTo(0, y);
}
/* Back (the page's own button and Android's): a section goes home, a unit goes to Units, Settings to where it was opened */
function goBack(){
  if (view === "settings" && setFrom){ const u = setFrom; setFrom = null; unitView(u); }
  else if (view === "unit") section("units");
  else if (SECTIONS.includes(view)){ home(); scrollTo(0, homeY); return true; }
  else return false;
  scrollTo(0, 0); return true;
}

const ICON = {
  note:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.8" fill="currentColor"/><circle cx="17.5" cy="16" r="2.8" fill="currentColor"/></svg>`,
  spk:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  mute:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  back:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  gear:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l1.6 2.3 2.7-.7.6 2.7 2.7.6-.7 2.7 2.3 1.6-2.3 1.6.7 2.7-2.7.6-.6 2.7-2.7-.7L12 21.2l-1.6-2.3-2.7.7-.6-2.7-2.7-.6.7-2.7L2.8 12l2.3-1.6-.7-2.7 2.7-.6.6-2.7 2.7.7z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>`
};
/* one line icon per unit, after its title (24px grid, 1.9 stroke, accent on a paper disc) */
const UICON = {
  1:`<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c0-4.2 3.1-6.8 7-6.8s7 2.6 7 6.8"/>`,
  2:`<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h8A2.5 2.5 0 0 1 16 5.5v4a2.5 2.5 0 0 1-2.5 2.5H8.5l-4 3.2V11.6A2.5 2.5 0 0 1 3 9.5z"/><path d="M8 6.3a1.6 1.6 0 1 1 2.4 1.4c-.6.3-.9.6-.9 1.2"/><circle cx="9.5" cy="10.3" r=".3"/><path d="M18.6 8.6A2.5 2.5 0 0 1 21 11v3.8a2.5 2.5 0 0 1-2 2.5v3l-3.4-2.9h-4.1A2.5 2.5 0 0 1 9 15v-.4"/>`,
  3:`<path d="M3 11.3L12 3.8l9 7.5"/><path d="M5.5 9.5V20.5h13V9.5"/><path d="M10 20.5v-5h4v5"/>`,
  4:`<rect x="4.5" y="4.5" width="15" height="16.5" rx="1.5"/><path d="M9.5 4.5L12 2l2.5 2.5"/><circle cx="12" cy="10.5" r="2.6"/><path d="M7.5 18.5c.6-2.6 2.3-4 4.5-4s3.9 1.4 4.5 4"/>`,
  5:`<rect x="7" y="3" width="10" height="8.5" rx="1.5"/><rect x="4.5" y="11.5" width="15" height="3.5" rx="1"/><path d="M6.5 15v6M17.5 15v6"/>`,
  6:`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M3 12.5h18"/><path d="M10.5 12.5v2h3v-2"/>`,
  7:`<rect x="3" y="3.5" width="18" height="12" rx="1"/><path d="M8 15.5L6 21M16 15.5l2 5.5"/><path d="M6.5 7.5h6.5M6.5 11h4"/><path d="M15 12.2l3-3"/>`,
  8:`<path d="M6.5 11a5.5 5.5 0 0 1 11 0"/><path d="M12 5.5V3"/><path d="M4.5 11h15v10h-15z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/><path d="M7.5 14.5v2M16.5 14.5v2"/>`,
  9:`<path d="M3.5 16.5l10.5-5 1.6 3.4-10.5 5z"/><path d="M14 11.5l5-2.4 2 4.2-5 2.4"/><path d="M10 16.8L7.6 21M10 16.8l2.4 4.2"/><path d="M8.5 3v4M6.5 5h4"/>`,
  10:`<path d="M12 4c5 0 9 3 9 6.8s-4 6.7-9 6.7c-1 0-2-.1-2.9-.4L5 19.5l1-3.6C4.1 14.6 3 12.8 3 10.8 3 7 7 4 12 4z"/><circle cx="8.3" cy="10.8" r=".4"/><circle cx="12" cy="10.8" r=".4"/><circle cx="15.7" cy="10.8" r=".4"/>`,
  11:`<rect x="5" y="7" width="14" height="12" rx="2"/><path d="M9.5 7V4.5h5V7"/><path d="M9 7v12M15 7v12"/><path d="M8 19v1.5M16 19v1.5"/>`,
  12:`<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.8 2.2"/>`,
  13:`<path d="M9.5 17.5h5M10 20.5h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v1.6h5v-1.6c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>`,
  14:`<path d="M5 8h14l-1.2 13H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/><path d="M8.2 18.5l3-4 2 2.4 1.4-1.4 2.2 3"/>`,
  15:`<path d="M3 20.5h4.5V16h4.5v-4.5h4.5V7H21"/><path d="M4 12.5l6.5-6.5"/><path d="M6.5 6h4v4"/>`,
  16:`<path d="M7.5 3l3.2 6.8M16.5 3l-3.2 6.8M7.5 3h9"/><circle cx="12" cy="15" r="5.8"/><path fill="currentColor" stroke-width="1" d="M12 12.2l.7 1.9 2 .05-1.6 1.2.6 1.95L12 16.15l-1.7 1.15.6-1.95-1.6-1.2 2-.05z"/>`,
  17:`<path d="M12 3v18M9 21h6"/><path d="M12 5h6.5l2 2-2 2H12"/><path d="M12 11H5.5l-2 2 2 2H12"/>`,
  18:`<path d="M12 20s-7.5-4.6-8.8-9.4C2.4 7.6 4.3 4.5 7.4 4.5c2 0 3.5 1.1 4.6 2.8 1.1-1.7 2.6-2.8 4.6-2.8 3.1 0 5 3.1 4.2 6.1C19.5 15.4 12 20 12 20z"/>`
};
const unitIcon = (u, cls = "") => UICON[u.n]
  ? `<span class="uicon${cls}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${UICON[u.n]}</svg>${cls ? "" : `<em>${u.n}</em>`}</span>`
  : `<span class="n">${u.n}</span>`;
const audioWarnHTML = () => hasAudio() ? "" : `<div class="warn">No ${LANG.name} voice is available here, so words will not be read aloud and the listening lessons are off. Opening this page in Google Chrome usually fixes that.</div>`;
const tglHTML = (id, on, icon, name, desc) => `<button class="tgl" id="${id}" role="switch" aria-checked="${on}"><i class="ti">${icon}</i><span class="tl">${name}<small>${desc}</small></span><b class="sw" aria-hidden="true"></b></button>`;
function settingsHTML(){
  const lv = L();
  return `<div class="setlist">
      ${LANG.romanise ? tglHTML("trbtn", app.translit, "ā", "Always show romanisation", "Off: you can still peek at it with the ā button while answering") : ""}
      ${tglHTML("sfxbtn", app.sfx, ICON.note, "Sound effects", "Chimes for right and wrong answers")}
      ${tglHTML("rqbtn", app.reasons, "?", "Reason check", "After each answer, pick the reasons it is right or wrong before the explanation opens")}
      <span class="astat${hasAudio() ? "" : " off"}">${hasAudio() ? ICON.spk : ICON.mute}${hasAudio() ? "Audio: " + audioSource() : "No audio"}</span>
    </div>
  ${audioWarnHTML()}
  <h2>Difficulty</h2>
  <div class="levelrow">
    <div class="seg" role="group" aria-label="Difficulty">${LEVELS.map((l, i) => l.gone ? "" : `<button data-lv="${i}" aria-pressed="${i === app.level}">${l.name}</button>`).join("")}</div>
    <span class="note">${lv.opts} choices per question, ${lv.pairs} pairs to match, up to ${lv.extra} extra tiles in sentence building.</span>
  </div>
  <h2>Units</h2>
  <label class="setchk"><input type="checkbox" id="unlock" ${app.unlockAll ? "checked" : ""}><span>Unlock every unit<small>Normally a unit opens when the previous unit's test is passed.</small></span></label>
  <h2>Progress</h2>
  <p class="note" id="syncnote">${esc(sync.label())}</p>
  ${backupHTML()}
  <p class="note keys">Keys: 1 to 6 choose, Enter checks${LANG.romanise ? ", R shows romanisation while answering" : ""}.</p>`;
}
function wireSettings(){
  const trb = document.getElementById("trbtn"); if (trb) trb.onclick = () => { app.translit = !app.translit; save(); rerender(); };
  document.getElementById("rqbtn").onclick = () => { app.reasons = !app.reasons; save(); rerender(); };
  document.getElementById("sfxbtn").onclick = () => { app.sfx = !app.sfx; save(); if (app.sfx) sfx("right"); rerender(); };
  root.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { app.level = +b.dataset.lv; save(); rerender(); });
  document.getElementById("unlock").onchange = e => { app.unlockAll = e.target.checked; save(); rerender(); };
  wireBackup();
}

/* the sections home links to, each its own page */
function reviewSub(rp){
  const nrev = rp.missed.length + rp.due.length, doneToday = app.reviewDay === today();
  return {nrev, doneToday, text: nrev ? `${nrev} ${nrev === 1 ? "item is" : "items are"} due` : doneToday ? `Done today · ${app.reviewBest}%` : "Nothing due. A short mixed set"};
}
function unitsHTML(){
  return `<div class="lessons">
    ${UNITS.map(u => { const s = ust(u), open = unlocked(u), tb = s.best.test;
      const doneL = u._lessons.filter(l => !l.test && (s.best[l.id] || 0) >= PASS).length, totL = u._lessons.filter(l => !l.test).length;
      return `<button class="lesson unit" data-u="${u.id}" ${open ? "" : "disabled"}>${unitIcon(u)}<span><b>${esc(u.title)}</b> ${u.titleHi ? `<span class="hi" lang="${LANG.code}" style="color:var(--muted)">${esc(u.titleHi)}</span>` : ""}<small>${esc(u.scope)}</small><div class="bar" style="margin-top:6px"><i style="width:${Math.round(100 * doneL / totL)}%"></i></div><small>${doneL} of ${totL} lessons at ${PASS}%+</small></span>${!open ? `<span class="score">Locked</span>` : tb == null ? `<span class="score">Test: new</span>` : `<span class="score${tb >= PASS ? " ok" : ""}">Test ${tb}%</span>`}</button>`; }).join("")}
  </div>`;
}
function reviewHTML(){
  const rp = reviewPool(), r = reviewSub(rp);
  if (!rp.done.length) return `<p class="note">Daily review opens once you pass your first unit test. It mixes questions you missed with ones due again from every unit you have completed.</p>`;
  return `<p class="note">Questions you missed, and ones due again, from every unit you have completed.</p>
  <div class="lessons"><button class="lesson test" data-review="1"><span class="n">↻</span><span><b>Review</b><small>${r.nrev ? `${r.nrev} ${r.nrev === 1 ? "item is" : "items are"} due from completed units` : "Nothing due. A short mixed set from completed units"}${r.doneToday ? " · done today" : ""}</small></span><span class="score${r.doneToday ? " ok" : ""}">${r.doneToday ? `${app.reviewBest}%` : r.nrev ? `${r.nrev} due` : "Extra"}</span></button>${modesHTML(rp.done)}</div>
  ${perkOn("modes") ? "" : `<p class="note">Review rounds (listening, sentences and a grand mix) open here as a streak reward.</p>`}`;
}
function rewardsHTML(){ return `${perksHTML()}${sofarHTML()}${shopHTML()}${badgesHTML()}`; }
const SECTION_T = {review:"Daily review", units:"Units", rewards:"Rewards", settings:"Settings"};
function section(name){
  if (name === "settings" && view === "unit") setFrom = cur; else if (name !== "settings") setFrom = null;
  view = name; run = null; if (name !== "settings") cur = null; foot.hidden = true; applyLook();
  trClass();
  const body = name === "review" ? reviewHTML() : name === "units" ? unitsHTML() : name === "rewards" ? rewardsHTML() : settingsHTML();
  root.innerHTML = `<button class="navbtn" id="back">${ICON.back}${setFrom ? `Unit ${setFrom.n}` : "Home"}</button>
  <header class="top"><h1>${SECTION_T[name]}</h1></header>
  ${name !== "settings" ? audioWarnHTML() : ""}
  ${body}`;
  document.getElementById("back").onclick = goBack;
  if (name === "settings") wireSettings();
  if (name === "units") root.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { unitView(UNITS.find(u => u.id === b.dataset.u)); scrollTo(0, 0); });
  if (name === "rewards") root.querySelectorAll("details.badges:not(.sofar)").forEach(d => { d.open = true; });
  const rv = root.querySelector("[data-review]");
  if (rv) rv.onclick = startReview;
  wireRewards();
}
const goSection = name => { if (view === "home") homeY = scrollY; section(name); scrollTo(0, 0); };

function home(){
  view = "home"; run = null; cur = null; setFrom = null; foot.hidden = true; applyLook();
  trClass();
  const rp = reviewPool(), r = reviewSub(rp), lv = L();
  const passedN = UNITS.filter(passed).length, openN = UNITS.filter(unlocked).length;
  const nb = BADGES.filter(b => app.badges[b.id]).length, best = streakNow().best, np = PERKS.filter(p => best >= p.days).length;
  const tile = (attr, icon, name, sub, extra = "") => `<button class="navtile${extra}" ${attr}><span class="ni">${icon}</span><span class="nt"><b>${name}</b><small>${sub}</small></span></button>`;
  root.innerHTML = `
  <header class="top"><h1 class="hihead"><span class="hi" lang="${LANG.code}">${esc(LANG.native)}</span></h1></header>
  ${audioWarnHTML()}
  ${heroHTML()}
  ${wotdHTML()}
  <nav class="hnav" aria-label="Sections">
    ${tile(`data-go="review"`, "↻", "Daily review", rp.done.length ? esc(r.text) : "Opens when you pass a unit test", rp.done.length && r.nrev && !r.doneToday ? " due" : "")}
    ${tile(`data-go="units"`, `<span lang="${LANG.code}">${esc(LANG.glyph || "A")}</span>`, "Units", `${openN} open · ${passedN} of ${UNITS.length} tests passed`)}
    ${tile(`data-go="rewards"`, pearlSVG(26), "Rewards", `${np} of ${PERKS.length} streak rewards · ${pearls()} mărțișoare · ${nb} of ${BADGES.length} badges`)}
    ${glTerms().length ? tile(`data-gl="*"`, "📖", "Glossary", `${glCount().n} of ${glCount().of} unlocked`) : ""}
    ${tile(`data-go="settings"`, ICON.gear, "Settings", `${esc(LEVELS[app.level].name)} level · backup and restore`, " set")}
  </nav>`;
  root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => goSection(b.dataset.go));
  wireHero();
  wireRewards();
}
function startReview(){ const items = reviewItems(); if (items.length) begin({id:"review", title:"Daily review"}, items); }

function unitView(u){
  view = "unit"; run = null; cur = u; setFrom = null; foot.hidden = true;
  trClass();
  const s = ust(u), missed = Object.keys(s.missed).filter(id => itemById(u, id));
  const sk = Object.keys(u._skills).filter(k => s.skills[k]);
  root.innerHTML = `
  <div class="navrow"><button class="navbtn" id="back">${ICON.back}All units</button><button class="navbtn" id="setbtn" aria-label="Settings">${ICON.gear}Settings</button></div>
  <header class="top uhead">
    ${UICON[u.n] ? unitIcon(u, " big") : ""}<h1>Unit ${u.n}: ${esc(u.title)}${u.titleHi ? `<span class="hi" lang="${LANG.code}">${esc(u.titleHi)}</span>` : ""}</h1>
  </header>
  ${audioWarnHTML()}
  <p class="note">${qText(u.scope)}.</p>
  ${sk.length ? `<h2>Strengths and gaps</h2><div class="skills">${sk.map(k => { const x = s.skills[k], p = Math.round(100 * x.c / x.n); return `<div class="skill"><span><b>${esc(u._skills[k])}</b><em>${p}% of ${x.n}</em></span><div class="bar"><i style="width:${p}%"></i></div></div>`; }).join("")}</div>` : ""}
  <h2>Lessons</h2>
  <div class="lessons">
    ${u._lessons.map((l, i) => { const b = s.best[l.id]; const off = l.needsAudio && !hasAudio();
      return `<button class="lesson${l.test ? " test" : ""}" data-l="${l.id}" ${off ? "disabled" : ""}><span class="n">${l.test ? "★" : i + 1}</span><span><b>${qText(l.title)}</b><small>${qText(l.desc)} · ${l.n} ${l.unit || "questions"}</small></span>${b == null ? `<span class="score">New</span>` : b === 100 ? `<span class="score gold">★ 100%</span>` : `<span class="score${b >= PASS ? " ok" : ""}">Best ${b}%</span>`}</button>`; }).join("")}
    ${missed.length ? `<button class="lesson" data-l="mistakes"><span class="n">↺</span><span><b>Practise your mistakes</b><small>Questions you got wrong last time</small></span><span class="score">${missed.length} left</span></button>` : ""}
  </div>
  ${wordListHTML(u)}
  ${ruleListHTML(u)}`;
  document.getElementById("back").onclick = goBack;
  document.getElementById("setbtn").onclick = () => goSection("settings");
  root.querySelectorAll("[data-l]").forEach(b => b.onclick = () => start(u, b.dataset.l));
}

function start(u, id){
  if (id === "mistakes") return begin({id, title:"Practise your mistakes"}, shuffle(Object.keys(ust(u).missed).map(i => itemById(u, i)).filter(Boolean)).slice(0, 15), u);
  const lesson = u._lessons.find(l => l.id === id);
  begin(lesson, lesson.make(), u);
}
function begin(lesson, items, u){
  if (!items.length) return rerender();
  run = {lesson, items, i:0, right:0, wrong:[], u:u || null, combo:0, bestCombo:0, xp:0, newBadges:[], before:funSnapshot()};
  view = "run"; show();
}
const leave = () => { root.classList.remove("ending"); const u = run && run.u; if (u) unitView(u); else section(run && /^(review|mode-)/.test(run.lesson.id) ? "review" : "units"); scrollTo(0, 0); };

function show(){
  const it = run.items[run.i]; run.sel = null; run.done = false; run.rq = null;
  const head = `<div class="runhead"><button class="navbtn" id="quit">${ICON.close}Quit</button><div class="bar runbar"><i style="width:${100 * run.i / run.items.length}%"></i></div><span class="count">${run.i + 1} / ${run.items.length}</span>${comboChip()}${!LANG.romanise || app.translit ? "" : `<button class="x trpeek" id="trpeek" type="button" aria-pressed="false" aria-label="Show romanisation" title="Show romanisation (only if you're stuck)"><span aria-hidden="true">ā</span></button>`}</div>${!run.u ? `<p class="note">Unit ${it._u.n}</p>` : ""}<p class="q">${qText(it.q || "")}</p>${it.quiet ? `<p class="note quiet">No problem. Here is a quiet one instead, with nothing to hear.</p>` : ""}`;
  let body = "";
  if (it.t === "mc" || it.t === "listen"){
    // fixed items list their wrong choices strongest first: Standard shows the first three, Hard the first five
    it._opts = shuffle(it.opts.slice(0, L().opts));
    if (it.t === "listen") body += `<div class="prompt" style="justify-content:center"><button class="spk big-spk" id="spk" aria-label="Play the word again">${SPK}</button></div><div style="display:flex;justify-content:center;margin:-4px 0 14px"><button class="navbtn" id="nolisten" type="button">${ICON.mute}Can't listen now</button></div>`;
    else if (it.pass) body += passageHTML(it);
    else if (it.hi) body += `<div class="prompt"><div class="txt"><div class="big" lang="${LANG.code}">${esc(it.hi)}</div><div class="tr">${esc(tr(it.hi))}</div></div>${it.audio && hasAudio() ? `<button class="spk" id="spk" aria-label="Hear it">${SPK}</button>` : ""}</div>`;
    body += `<div class="opts">${it._opts.map((o, k) => `<button class="opt" data-k="${k}"><kbd>${k + 1}</kbd>${tlOf(it) ? hiHTML(o) : `<span>${qText(o)}</span>`}</button>`).join("")}</div>`;
  } else if (it.t === "tiles"){
    const n = L().extra, more = n > it.extra.length ? sample(it._u._tilepool.filter(w => !it.ans.includes(w) && !it.extra.includes(w)), n - it.extra.length) : [];
    it._bank = shuffle([...it.ans, ...it.extra.slice(0, n), ...more]).map((w, k) => ({w, k})); run.sel = [];
    body += `<div class="prompt"><div class="txt"><div style="font-size:22px;font-weight:600">${esc(plainEn(it.en))}</div></div></div><div class="slot" id="slot" aria-label="Your sentence"></div><div class="bank" id="bank"></div>`;
  } else if (it.t === "match"){
    run.m = {left:null, done:0, errs:0};
    const A = shuffle(it.pairs.map(p => p[0])), B = shuffle(it.pairs.map(p => p[1]));
    body += `<div class="match">${A.map((h, k) => `<button class="opt" data-side="l" data-v="${esc(h)}">${hiHTML(h)}</button><button class="opt" data-side="r" data-v="${esc(B[k])}"><span>${esc(B[k])}</span></button>`).join("")}</div>`;
  }
  root.innerHTML = head + body;
  trClass();
  document.getElementById("quit").onclick = leave;
  const trb = document.getElementById("trpeek");
  if (trb) trb.onclick = () => trPeek(!document.body.classList.contains("peek"));
  const spk = document.getElementById("spk");
  if (spk) spk.onclick = () => speakDraw(it.sayNow || it.hi);
  const pspk = document.getElementById("pspk");
  if (pspk) pspk.onclick = () => speak(it.pass.hi.join(" "));
  const nl = document.getElementById("nolisten");
  if (nl) nl.onclick = () => {
    const q = quietItem(it); if (!q) return;
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
    run.items[run.i] = q; show();
  };
  if (it.t === "listen") speak(it.sayNow);
  if (it.t === "mc" || it.t === "listen") root.querySelectorAll(".opt").forEach(b => b.onclick = () => pick(+b.dataset.k));
  if (it.t === "tiles") drawTiles();
  if (it.t === "match") root.querySelectorAll(".match .opt").forEach(b => b.onclick = () => matchClick(b));
  foot.hidden = it.t === "match"; foot.className = "foot checking";
  fb.innerHTML = "";
  footbtns.innerHTML = `<button class="go" id="go" disabled>Check</button>`;
  document.getElementById("go").onclick = check;
  window.scrollTo(0, 0);
}

function pick(k){
  if (run.done) return;
  run.sel = k;
  root.querySelectorAll(".opts .opt").forEach(b => b.classList.toggle("sel", +b.dataset.k === k));
  document.getElementById("go").disabled = false;
}
function drawTiles(){
  const it = run.items[run.i];
  const tile = (o, used) => `<button class="tile${used ? " used" : ""}" data-k="${o.k}" ${used || run.done ? "disabled" : ""}><span class="hi" lang="${LANG.code}">${esc(o.w)}</span><span class="tr">${esc(TR[o.w] || "")}</span></button>`;
  document.getElementById("slot").innerHTML = run.sel.map(k => tile(it._bank.find(o => o.k === k))).join("");
  document.getElementById("bank").innerHTML = it._bank.map(o => tile(o, run.sel.includes(o.k))).join("");
  document.querySelectorAll("#bank .tile").forEach(b => b.onclick = () => { run.sel.push(+b.dataset.k); speak(it._bank.find(o => o.k === +b.dataset.k).w); drawTiles(); });
  document.querySelectorAll("#slot .tile").forEach(b => b.onclick = () => { run.sel = run.sel.filter(k => k !== +b.dataset.k); drawTiles(); });
  const go = document.getElementById("go"); if (go && !run.done) go.disabled = !run.sel.length;
}
function matchClick(b){
  const it = run.items[run.i], m = run.m;
  if (b.classList.contains("done")) return;
  if (b.dataset.side === "l"){ root.querySelectorAll('.match [data-side="l"]').forEach(x => x.classList.remove("sel")); b.classList.add("sel"); m.left = b; speak(b.dataset.v); return; }
  if (!m.left) return;
  const ok = it.pairs.some(p => p[0] === m.left.dataset.v && p[1] === b.dataset.v);
  if (ok){ [m.left, b].forEach(x => { x.classList.remove("sel"); x.classList.add("done"); x.disabled = true; }); m.left = null; m.done++;
    if (m.done === it.pairs.length) finish(m.errs === 0, null);
  } else { m.errs++; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500); }
}

function check(){
  const it = run.items[run.i];
  if (run.done) return next();
  if (it.t === "mc" || it.t === "listen"){
    if (run.sel == null) return;
    const chosen = it._opts[run.sel];
    root.querySelectorAll(".opts .opt").forEach(b => { const o = it._opts[+b.dataset.k]; b.disabled = true; if (o === it.a) b.classList.add("right"); else if (+b.dataset.k === run.sel) b.classList.add("wrong"); });
    if (it.pass) it.evi.forEach(i => { const ln = root.querySelector(`.pline[data-line="${i}"]`); if (ln) ln.classList.add("ev"); });
    if (it.say) speakDraw(it.say);
    finish(chosen === it.a, chosen);
  } else if (it.t === "tiles"){
    const got = run.sel.map(k => it._bank.find(o => o.k === k).w);
    const ok = [it.ans, ...it.alt].some(a => a.join(" ") === got.join(" "));
    speakDraw(it.ans.join(" "));
    finish(ok, got);
    drawTiles();
  }
}
function finish(ok, chosen){
  const it = run.items[run.i]; run.done = true;
  const ex = ok ? {bad: [], good: rightWhy(it)} : explain(it, chosen);
  const why = it.t === "match" ? (ok ? "" : `${run.m.errs} wrong ${run.m.errs === 1 ? "try" : "tries"} this round.`) : [...ex.bad, ...ex.good];
  if (ok) run.right++; else run.wrong.push({it, chosen, why, ex});
  const s = ust(it._u), sk = s.skills[it.skill] || (s.skills[it.skill] = {c:0, n:0}); sk.n++; if (ok) sk.c++;
  record(it, ok);
  const gain = funAnswer(it, ok);
  glMeet(it, why);
  save();
  barTo(100 * (run.i + 1) / run.items.length);
  const right = it.t === "tiles" ? it.ans.join(" ") : it.a;
  if (LANG.romanise && !app.translit) trPeek(true); // answered: the explanation shows the romanisation
  foot.hidden = false; foot.className = "foot " + (ok ? "good" : "bad");
  fb.innerHTML = `${motuSVG(ok ? "right" : "wrong", {h:50, crop:true, cls:"m-fb"})}<div class="fbt"><strong>${ok ? praiseHTML(gain) : "Not quite"}${gainHTML(gain)}</strong>${!ok && right ? `Right answer: ${showLink(right)}` : ""}${it.reveal ? ` The word was ${hiLink(it.reveal)}.` : ""}${it.t === "match" && !ok ? esc(why) : ""}</div>`;
  const detail = () => {
    const al = alignFor(it), snd = it.t !== "match" ? soundsHTML(it) : "";
    if (it.t !== "match" && (al || why.length || !ok || snd)){
      const d = document.createElement("div"); d.className = "detail";
      const wl = it.kind === "vocab" && wpKnown(it.word) ? `<button class="wmore" data-wp="${esc(it.word)}">Open the word page for <span class="hi" lang="${LANG.code}">${esc(it.word)}</span> ›</button>` : "";
      d.innerHTML = `${whyHTML(ex, it, chosen)}${al ? `<h3>Word by word</h3>${al}${WX ? `<p class="note">Tap a word to open its page.</p>` : ""}` : ""}${wl}${snd}${!ok ? askHTML() : ""}`;
      if (d.innerHTML){ root.appendChild(d); wireAsk(d, it, chosen); }
    }
  };
  /* with Reason check on, the learner first picks the reasons (src/reasons.js); the Why panel follows */
  const steps = rqSteps(it, ok, chosen, ex), item = run.i;
  if (steps.length) rqRun(root, steps, () => { if (run && run.i === item && view === "run") detail(); }); else detail();
  footbtns.innerHTML = `<button class="go" id="go">${run.i + 1 === run.items.length ? "See results" : "Continue"}</button>`;
  const go = document.getElementById("go"); go.onclick = next;
  if (steps.length){ if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } else go.focus({preventScroll:true});
}
function next(){
  if (run.ending) return;
  if (run.i + 1 >= run.items.length){ run.ending = true; return lessonDone(() => { run.i++; results(); }); }
  run.i++; show();
}

function results(){
  view = "results"; foot.hidden = true; trClass();
  const n = run.items.length, pct = Math.round(100 * run.right / n), l = run.lesson, u = run.u;
  const newPearls = u && u._lessons.includes(l) ? pearlsFor(l, ust(u).best[l.id], pct) : 0; // the lesson's first 100% (src/rewards.js)
  if (l.id === "review"){ app.reviewDay = today(); app.reviewBest = Math.max(app.reviewDay === today() && app.reviewBest != null ? app.reviewBest : 0, pct); }
  else if (u && l.id !== "mistakes" && l.id !== "retry"){
    const s = ust(u), h = s.hist[l.id] = s.hist[l.id] || [];
    s.best[l.id] = Math.max(s.best[l.id] || 0, pct);
    h.push([Date.now(), pct, app.level]); if (h.length > HIST_N) h.splice(0, h.length - HIST_N);
  }
  const fun = funResults(pct, n, newPearls);
  save();
  const nextU = u && l.test && pct >= PASS ? UNITS[UNITS.indexOf(u) + 1] : null;
  const verdict = l.test ? (pct >= PASS ? `Passed.${nextU ? ` Unit ${nextU.n} is open.` : ""}` : "Not yet. Work through the missed items below, then try again.") : pct === 100 ? "Clean run." : pct >= PASS ? "Solid. A few to review." : "Worth another pass.";
  const by = {}; run.wrong.forEach(w => by[w.it.skill] = (by[w.it.skill] || 0) + 1);
  const label = k => (run.wrong.find(w => w.it.skill === k).it._u._skills[k]) || k;
  const weak = Object.keys(by).sort((a, b) => by[b] - by[a]).map(k => `${label(k)} (${by[k]})`).join(", ");
  const row = ({it, chosen, why, ex}) => {
    if (it.t === "match") return `<li>Match round: ${it.pairs.map(p => `${hiHTML(p[0])} = ${esc(p[1])}`).join(", ")}<span class="note">${esc(why)}</span></li>`;
    const mine = it.t === "tiles" ? chosen.join(" ") : chosen, right = it.t === "tiles" ? it.ans.join(" ") : it.a;
    return `<li><span>${it.t === "tiles" ? esc(plainEn(it.en)) : qText(it.q)}${it.pass ? ` <span class="note">(${esc(it.pass.title || "passage")})</span>` : ""}${it.hi ? ` ${hiHTML(it.hi)}` : ""}${it.reveal ? ` ${hiHTML(it.reveal)}` : ""}</span>
      <div class="cmp"><span class="yours"><b>You chose</b>${show1(mine, tlOf(it))}</span><span class="right"><b>Right answer</b>${showLink(right, tlOf(it))}</span></div>
      ${whyHTML(ex, it, chosen)}${askHTML()}</li>`;
  };
  root.innerHTML = `
  <h2>${esc(l.title)}</h2>
  ${fun.html}
  <div class="result"><div class="pct">${pct}%</div><div>${run.right} of ${n} correct. ${verdict}</div>${weak ? `<div class="note">Missed by area: ${esc(weak)}</div>` : ""}</div>
  ${u && l.id !== "mistakes" && l.id !== "retry" ? histHTML(ust(u).hist[l.id]) : ""}
  <div class="row">${run.wrong.some(w => !w.it.nosave) ? `<button class="go" id="again">Retry the ones I missed</button>` : ""}<button class="go alt" id="back">${u ? "Back to lessons" : "Back to units"}</button></div>
  ${run.wrong.length ? `<h2>Review</h2><ul class="missed">${run.wrong.map(row).join("")}</ul>` : ""}`;
  root.querySelectorAll(".missed > li").forEach((li, i) => wireAsk(li, run.wrong[i].it, run.wrong[i].chosen));
  document.getElementById("back").onclick = leave;
  const again = document.getElementById("again");
  if (again) again.onclick = () => begin({id:"retry", title:"Retry"}, shuffle(run.wrong.map(w => w.it).filter(it => !it.nosave)), u);
  window.scrollTo(0, 0);
  fun.after();
}

document.addEventListener("keydown", e => {
  if (view !== "run" || !run || wpIsOpen()) return;
  const it = run.items[run.i];
  if (run.rq){ // a reason check is open: 1–9 tick reasons, Enter checks them
    if (/^[1-9]$/.test(e.key) && +e.key <= run.rq.n){ run.rq.toggle(+e.key - 1); e.preventDefault(); }
    else if (e.key === "Enter"){ run.rq.check(); e.preventDefault(); }
    return;
  }
  if ((e.key === "r" || e.key === "R") && !e.ctrlKey && !e.metaKey && !e.altKey && !run.done && document.getElementById("trpeek")){ trPeek(!document.body.classList.contains("peek")); e.preventDefault(); return; }
  if (/^[1-6]$/.test(e.key) && (it.t === "mc" || it.t === "listen") && !run.done && +e.key <= it._opts.length){ pick(+e.key - 1); e.preventDefault(); }
  else if (e.key === "Enter"){ const go = document.getElementById("go"); if (go && !go.disabled && document.activeElement !== go){ go.click(); e.preventDefault(); } }
});
