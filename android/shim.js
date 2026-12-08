"use strict";
/* Android app shim. tools/apk.js adds this after the engine in the APK's copy of the page only.
   The WebView has no browser voice, can't download files, and has no browser back button, so this
   connects those to the app (window.RomanianAndroid, android/src/.../MainActivity.java):
   - Android text-to-speech is offered to the engine in the same shape as the claude.ai voice (cloudTTS),
     so speaking, the listening lessons and the pen drawing work unchanged;
   - "Save backup file" goes to the system's save dialog;
   - the back button steps back through word pages, lessons and units before closing the app;
   - practice reminders: a Reminders row under the daily goal, the progress the reminders go by (sent after
     every save) and Motu's pictures for them, drawn here from the same SVG as in the app (Reminders.java). */
(() => {
  const A = window.RomanianAndroid;
  if (!A) return;

  // ---- speech ----
  let n = 0, onPos = null;
  const waiting = {};
  const androidTTS = {
    speak(text, opts){
      return new Promise((resolve, reject) => {
        const id = "u" + (++n);
        waiting[id] = {resolve, reject, t: 0};
        A.speak(text, (opts && opts.rate) || 1, id);
      });
    },
    // the drawing code uses this to learn when the voice actually starts
    onPosition(cb){ onPos = cb; }
  };
  window.hpTTSEvent = (kind, id) => {
    const w = waiting[id];
    if (!w) return;
    if (kind === "start"){ w.t = performance.now(); if (onPos) try { onPos({ms: 0}); } catch (e) {} return; }
    delete waiting[id];
    if (kind === "error") w.reject(new Error("speech failed"));
    else w.resolve({playedMs: kind === "done" && w.t ? performance.now() - w.t : undefined});
  };
  window.hpTTSReady = ok => {
    cloudTTS = ok ? androidTTS : null;
    rerender();
  };
  if (A.ttsReady()) window.hpTTSReady(true);

  // The "no voice" note on the home page talks about browsers; here the fix is Android's speech settings.
  const fixWarn = () => document.querySelectorAll(".warn").forEach(w => {
    if (w.dataset.android || !/Google Chrome/.test(w.textContent)) return;
    w.dataset.android = "1";
    w.innerHTML = 'No Romanian voice is available, so words will not be read aloud and the listening lessons are off. ' +
      'Install Romanian in the phone\'s text-to-speech settings (Speech Services by Google → Install voice data → Romanian), then reopen the app. ' +
      '<button class="chip" id="ttsset" style="margin-top:8px">Open speech settings</button>';
    w.querySelector("#ttsset").onclick = () => A.openSpeechSettings();
  });
  new MutationObserver(fixWarn).observe(document.getElementById("app"), {childList: true, subtree: true});
  fixWarn();

  // ---- backup file: the system save dialog instead of a download ----
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("#bksave")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const d = new Date(), p = x => String(x).padStart(2, "0");
    A.saveFile(`romanian-practice-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`, backupText());
  }, true);
  window.hpSaved = ok => {
    const m = document.getElementById("bkmsg");
    if (m) m.textContent = ok ? "Backup file saved." : "The backup file wasn't saved.";
  };

  // ---- reminders ----
  // What Reminders.java decides from: a forecast for today and the next 13 days, assuming no more practice,
  // worked out by the page's own streak rules (so anything that keeps a streak alive is counted here, not
  // copied into Java): [date, XP that day, streak that day, true if the streak ends at midnight, days since
  // the last practice or -1 if never], plus the daily goal.
  const dayStr = d => new Date(d * 86400000).toISOString().slice(0, 10); // today()'s day numbers are local days
  const streakAt = (days, t) => {
    if (typeof streakCalc === "function") return streakCalc(days, t).streak;
    let d = t, n = 0; if (!(days[d] > 0)) d--; while (days[d] > 0){ n++; d--; } return n;
  };
  let sent = "";
  const pushProgress = () => {
    const t = today(), days = {};
    for (const d in app.xpDays) if (+d <= t && app.xpDays[d] > 0) days[d] = app.xpDays[d];
    const ks = Object.keys(days).map(Number), last = ks.length ? Math.max(...ks) : null, out = [];
    let next = streakAt(days, t);
    for (let k = 0; k < 14; k++){
      const st = next; next = streakAt(days, t + k + 1);
      out.push([dayStr(t + k), days[t + k] || 0, st, st > 0 && next === 0, last == null ? -1 : t + k - last]);
    }
    const k = JSON.stringify({goal: goalXP(), days: out});
    if (k !== sent){ sent = k; A.setProgress(k); }
  };
  const save0 = save;
  save = function(){ const r = save0.apply(this, arguments); try { pushProgress(); } catch (e) {} return r; };
  try { pushProgress(); } catch (e) {}

  // Motu for notifications: a small square (the icon beside the text) and a wide picture (shown expanded)
  const ART_CSS = ".m-open,.m-waves{display:none}.m-qb{fill:#fff;stroke:#dad7e2;stroke-width:1.5}" +
    ".m-q{fill:#7a4fd6;font:700 24px sans-serif}.m-z{fill:#7a4fd6;font:700 18px sans-serif}.m-z2{font-size:24px}";
  const drawArt = async (mood, W, H, mh, paint) => {
    motuDefs();
    const defs = document.querySelector("#motu-defs defs").innerHTML;
    const svg = motuSVG(mood, {h: mh}).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
      .replace(/^(<svg[^>]*>)/, `$1<style>${ART_CSS}</style><defs>${defs}</defs>`);
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await img.decode();
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d");
    paint(x, W, H);
    const w = mh * img.naturalWidth / img.naturalHeight;
    x.drawImage(img, (W - w) / 2, (H - mh) / 2 + mh * 0.03, w, mh);
    return c.toDataURL("image/png").split(",")[1];
  };
  const softBg = (x, W, H) => {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#ffe9c4"); g.addColorStop(0.5, "#ffd9e4"); g.addColorStop(1, "#e7dcff");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  };
  window.hpMotuArt = async () => {
    for (const mood of ["judge"]){
      A.saveArt("icon-" + mood, await drawArt(mood, 256, 256, 200, softBg));
      A.saveArt("big-" + mood, await drawArt(mood, 1024, 512, 440, softBg));
    }
  };
  setTimeout(() => window.hpMotuArt().catch(() => {}), 1500);

  // the Reminders row, under the daily goal on the home page
  document.head.insertAdjacentHTML("beforeend", `<style>
    .remrow input[type=time]{font:inherit;font-size:13px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 10px;min-height:40px}
    .remrow input[type=time]:disabled{opacity:.45}
    .remnote{text-align:center;margin:6px 0 0}</style>`);
  const remState = () => { try { return JSON.parse(A.reminders()); } catch (e) { return {}; } };
  const pad = x => String(x).padStart(2, "0");
  const remRow = () => {
    const goal = document.querySelector(".hero .goalrow");
    if (!goal) return;
    const r = remState(), old = document.querySelector(".hero .remwrap"), key = JSON.stringify(r);
    if (old && old.dataset.k === key) return; // the observer sees this row's own changes too
    const html = `<div class="remwrap" data-k="${esc(key)}"><div class="goalrow remrow"><span class="note">Reminders</span>` +
      `<div class="seg" role="group" aria-label="Reminders"><button data-rem="0" aria-pressed="${!r.on}">Off</button><button data-rem="1" aria-pressed="${!!r.on}">On</button></div>` +
      `<input type="time" id="remtime" aria-label="Reminder time" value="${pad(r.hour == null ? 19 : r.hour)}:${pad(r.minute || 0)}"${r.on ? "" : " disabled"}></div>` +
      (r.on && !r.allowed ? `<p class="note remnote">Notifications are turned off for this app. <button class="chip" id="remset">Allow them</button></p>`
        : r.on ? `<p class="note remnote">A nudge at this time if today's goal isn't met${(r.hour * 60 + r.minute) <= 21 * 60 ? ", and a warning at 10 pm if your streak would end" : ""}. <button class="chip" id="remtest">Send a test</button></p>` : "") + `</div>`;
    if (old) old.remove();
    goal.insertAdjacentHTML("afterend", html);
    const w = document.querySelector(".hero .remwrap"), t = w.querySelector("#remtime");
    const set = on => { const [h, m] = t.value.split(":").map(Number); A.setReminders(on, h || 0, m || 0); remRow(); };
    w.querySelectorAll("[data-rem]").forEach(b => b.onclick = () => set(b.dataset.rem === "1"));
    t.onchange = () => { if (t.value) set(true); };
    const rs = w.querySelector("#remset");
    if (rs) rs.onclick = () => A.openNotificationSettings();
    const rt = w.querySelector("#remtest");
    if (rt) rt.onclick = () => A.testReminder();
  };
  window.hpNotifyPerm = () => remRow();
  new MutationObserver(remRow).observe(document.getElementById("app"), {childList: true, subtree: true});
  remRow();

  // ---- back button ----
  window.hpBack = () => {
    if (typeof wpStack !== "undefined" && wpStack.length){ wpBack(); return true; }
    if (view === "run" || view === "results"){ leave(); return true; }
    if (goBack()) return true;
    return false;
  };
})();
