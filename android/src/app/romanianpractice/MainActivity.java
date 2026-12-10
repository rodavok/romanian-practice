package app.romanianpractice;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.util.Base64;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Romanian Practice: the built page (assets/index.html) in a WebView, plus three things a WebView lacks,
 * reached from the page through window.RomanianAndroid (see android/shim.js):
 *   - speech, through Android's text-to-speech in Romanian, from whichever installed engine has a Romanian voice
 *     (not only the phone's default), with buttons to get one when none does (GrapheneOS ships no engine);
 *   - saving and loading a backup file, through the system file picker;
 *   - the back button, which steps back inside the app before leaving it;
 *   - practice reminders: the page reports its progress and draws Ursu, Reminders.java does the rest.
 */
public class MainActivity extends Activity {
  private static final int PICK_FILE = 1, SAVE_FILE = 2, ASK_NOTIFY = 3;
  private WebView web;
  private TextToSpeech tts;
  private volatile boolean ttsReady = false;
  /** Where the voice search stands, for the page: "probing", "ready", "nodata" (engines, none with Romanian) or "none". */
  private volatile String ttsState = "probing", ttsLabel = "";
  private final List<String[]> ttsEngines = new ArrayList<>(); // [package, name] of every installed engine
  private int probeGen = 0;
  private boolean probing = false, recheck = false;
  private static final Locale RO = new Locale("ro", "RO");
  private static final String GOOGLE_TTS = "com.google.android.tts", SHERPA_TTS = "org.woheller69.ttsengine", PLAY = "com.android.vending";
  /** Engines with the best Romanian voices first; eSpeak (robotic) last. */
  private static final String[] PREFER = {GOOGLE_TTS, SHERPA_TTS}, LAST = {"com.reecedunn.espeak"};
  /** F-Droid clients that open market:// links (anything else gets the f-droid.org page in the browser). */
  private static final String[] FDROID = {"org.fdroid.fdroid", "org.fdroid.basic", "com.looker.droidify"};
  private ValueCallback<Uri[]> fileCallback;
  private String pendingSave;

  @Override protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    web = new WebView(this);
    setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);          // progress lives in localStorage
    s.setAllowFileAccess(true);            // the page is file:///android_asset/index.html
    s.setMediaPlaybackRequiresUserGesture(false);
    web.addJavascriptInterface(new Bridge(), "RomanianAndroid");
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if ("file".equals(u.getScheme())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { }
        return true;                       // any outside link opens in the phone's browser
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (fileCallback != null) fileCallback.onReceiveValue(null);
        fileCallback = cb;
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        try { startActivityForResult(Intent.createChooser(i, "Load backup"), PICK_FILE); }
        catch (ActivityNotFoundException e) { fileCallback = null; cb.onReceiveValue(null); return false; }
        return true;
      }
    });
    // Speech starts in onResume (probe), which also looks again after a trip to a store or an engine's settings.
    Reminders.schedule(this);              // in case the alarm was lost (force stop, an update)
    if (saved != null) web.restoreState(saved);
    else web.loadUrl("file:///android_asset/index.html");
  }

  // ---- finding a Romanian voice ----

  /** Installed text-to-speech engines, best Romanian voices first, then the phone's default, then the rest. */
  private List<String[]> listEngines() {
    PackageManager pm = getPackageManager();
    List<String[]> all = new ArrayList<>();
    for (ResolveInfo ri : pm.queryIntentServices(new Intent(TextToSpeech.Engine.INTENT_ACTION_TTS_SERVICE), 0)) {
      if (ri.serviceInfo == null) continue;
      String pkg = ri.serviceInfo.packageName;
      boolean dup = false;
      for (String[] e : all) dup |= e[0].equals(pkg);
      if (!dup) all.add(new String[]{pkg, String.valueOf(ri.serviceInfo.applicationInfo.loadLabel(pm))});
    }
    String def = Settings.Secure.getString(getContentResolver(), "tts_default_synth");
    all.sort((a, b) -> rank(a[0], def) - rank(b[0], def));
    return all;
  }
  private static int rank(String pkg, String def) {
    for (int i = 0; i < PREFER.length; i++) if (PREFER[i].equals(pkg)) return i;
    for (String l : LAST) if (l.equals(pkg)) return 100;
    return pkg.equals(def) ? 10 : 20;
  }

  /** Looks for an engine that speaks Romanian, trying each in turn, and tells the page what it found. */
  private void probe() {
    final int gen = ++probeGen;
    probing = true;
    ttsReady = false;
    if (tts != null) { tts.shutdown(); tts = null; }
    List<String[]> es = listEngines();
    synchronized (ttsEngines) { ttsEngines.clear(); ttsEngines.addAll(es); }
    setState("probing", "");
    tryEngine(gen, es, 0);
  }
  private void tryEngine(int gen, List<String[]> es, int i) {
    if (gen != probeGen) return;
    if (i >= es.size()) { probing = false; setState(es.isEmpty() ? "none" : "nodata", ""); return; }
    final String[] e = es.get(i);
    final TextToSpeech[] h = new TextToSpeech[1];
    // onInit can come before the constructor returns (when the engine won't bind), so h[0] is read one step later.
    h[0] = new TextToSpeech(this, status -> web.post(() -> {
      TextToSpeech t = h[0];
      if (gen != probeGen) { if (t != null) t.shutdown(); return; }
      boolean ok = false;
      if (status == TextToSpeech.SUCCESS && t != null) {
        try { ok = t.setLanguage(RO) >= TextToSpeech.LANG_AVAILABLE; } catch (Exception x) { }
      }
      if (!ok) { if (t != null) t.shutdown(); tryEngine(gen, es, i + 1); return; }
      t.setOnUtteranceProgressListener(new UtteranceProgressListener() {
        @Override public void onStart(String id) { event("start", id); }
        @Override public void onDone(String id) { event("done", id); }
        @Override public void onError(String id) { event("error", id); }
        @Override public void onStop(String id, boolean interrupted) { event("stop", id); }
      });
      tts = t;
      ttsReady = true;
      probing = false;
      setState("ready", e[1]);
    }), e[0]);
  }
  private void setState(String state, String label) {
    ttsState = state; ttsLabel = label;
    js("window.hpTTSState && hpTTSState(" + stateJSON() + ")");
    if (!"probing".equals(state)) js("window.hpTTSReady && hpTTSReady(" + ttsReady + ")");
  }
  /** {"state", "engine" (the one speaking), "engines": [[package, name], …], "play": Play Store installed} */
  private String stateJSON() {
    try {
      JSONArray a = new JSONArray();
      synchronized (ttsEngines) { for (String[] e : ttsEngines) a.put(new JSONArray().put(e[0]).put(e[1])); }
      return new JSONObject().put("state", ttsState).put("engine", ttsLabel).put("engines", a)
        .put("play", installed(PLAY)).toString();
    } catch (Exception x) { return "{}"; }
  }
  private boolean installed(String pkg) {
    try { getPackageManager().getPackageInfo(pkg, 0); return true; } catch (PackageManager.NameNotFoundException x) { return false; }
  }
  private boolean start(Intent i) {
    try { startActivity(i); return true; } catch (ActivityNotFoundException | SecurityException x) { return false; }
  }

  private void event(String kind, String id) { js("window.hpTTSEvent && hpTTSEvent('" + kind + "', " + JSONObject.quote(id) + ")"); }
  private void js(String code) { runOnUiThread(() -> web.evaluateJavascript(code, null)); }

  /** Methods the page can call. They run on a background thread, so UI work goes through runOnUiThread. */
  public class Bridge {
    @JavascriptInterface public boolean ttsReady() { return ttsReady; }
    @JavascriptInterface public void speak(String text, float rate, String id) {
      TextToSpeech t = tts;
      if (!ttsReady || t == null) { event("error", id); return; }
      t.setSpeechRate(rate);
      Bundle b = new Bundle();
      if (t.speak(text, TextToSpeech.QUEUE_FLUSH, b, id) != TextToSpeech.SUCCESS) event("error", id);
    }
    @JavascriptInterface public void stop() { TextToSpeech t = tts; if (t != null) t.stop(); }
    @JavascriptInterface public String ttsInfo() { return stateJSON(); }
    /** Opens a store page for a speech engine: "google" (Play Store) or "sherpa" (F-Droid). Checks again on return. */
    @JavascriptInterface public void installEngine(String which) {
      runOnUiThread(() -> {
        recheck = true;
        if ("google".equals(which)) {
          if (!start(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + GOOGLE_TTS)).setPackage(PLAY)))
            start(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + GOOGLE_TTS)));
        } else if ("sherpa".equals(which)) {
          for (String f : FDROID)
            if (installed(f) && start(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + SHERPA_TTS)).setPackage(f))) return;
          start(new Intent(Intent.ACTION_VIEW, Uri.parse("https://f-droid.org/packages/" + SHERPA_TTS + "/")));
        }
      });
    }
    /** Opens an installed engine's own voice download screen (or the engine itself). Checks again on return. */
    @JavascriptInterface public void getVoice(String pkg) {
      runOnUiThread(() -> {
        boolean known = false;
        synchronized (ttsEngines) { for (String[] e : ttsEngines) known |= e[0].equals(pkg); }
        if (!known) return;
        recheck = true;
        // SherpaTTS's INSTALL_TTS_DATA screen is an empty window; its downloader is Manage Languages (exported).
        if (SHERPA_TTS.equals(pkg) && start(new Intent().setComponent(new android.content.ComponentName(SHERPA_TTS,
            "com.k2fsa.sherpa.onnx.tts.engine.ManageLanguagesActivity")))) return;
        if (!SHERPA_TTS.equals(pkg) && start(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA).setPackage(pkg))) return;
        Intent l = getPackageManager().getLaunchIntentForPackage(pkg);
        if (l != null) start(l);
      });
    }
    @JavascriptInterface public void saveFile(String name, String text) {
      runOnUiThread(() -> {
        pendingSave = text;
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
          .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
        try { startActivityForResult(i, SAVE_FILE); }
        catch (ActivityNotFoundException e) { pendingSave = null; js("window.hpSaved && hpSaved(false)"); }
      });
    }
    /** Reminder settings for the page: {"on", "hour", "minute", "allowed"}. */
    @JavascriptInterface public String reminders() {
      android.content.SharedPreferences p = Reminders.prefs(MainActivity.this);
      try {
        return new JSONObject().put("on", p.getBoolean("on", false)).put("hour", p.getInt("hour", 19))
          .put("minute", p.getInt("minute", 0)).put("allowed", Reminders.allowed(MainActivity.this)).toString();
      } catch (Exception e) { return "{}"; }
    }
    @JavascriptInterface public void setReminders(boolean on, int hour, int minute) {
      if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      Reminders.prefs(MainActivity.this).edit().putBoolean("on", on).putInt("hour", hour).putInt("minute", minute).apply();
      Reminders.schedule(MainActivity.this);
      if (on && Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED)
        runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, ASK_NOTIFY));
    }
    /** The page's forecast after each save (see android/shim.js): {"goal": n, "days": [[date, xp, streak, endsTonight, away], …]}. */
    @JavascriptInterface public void setProgress(String json) {
      if (json.length() > 20000) return;
      try { new JSONObject(json); } catch (Exception e) { return; }
      Reminders.prefs(MainActivity.this).edit().putString("forecast", json).apply();
    }
    /** One of Ursu's pictures as a base64 PNG, drawn by the page, kept in files/motu/ for notifications. */
    @JavascriptInterface public void saveArt(String name, String png) {
      if (!name.matches("[a-z]+-[a-z]+") || png.length() > 4_000_000) return;
      File dir = new File(getFilesDir(), "motu");
      dir.mkdirs();
      try (FileOutputStream o = new FileOutputStream(new File(dir, name + ".png"))) { o.write(Base64.decode(png, Base64.DEFAULT)); }
      catch (Exception e) { }
    }
    /** A sample reminder now, to see that notifications and Ursu's picture work. */
    @JavascriptInterface public void testReminder() {
      android.content.SharedPreferences p = Reminders.prefs(MainActivity.this);
      Reminders.post(MainActivity.this, "Reminders are on",
        String.format(Locale.ROOT, "Ursu will nudge you at %d:%02d on days the goal isn't met.", p.getInt("hour", 19), p.getInt("minute", 0)), "judge");
    }
    @JavascriptInterface public void openNotificationSettings() {
      runOnUiThread(() -> {
        try { startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())); }
        catch (ActivityNotFoundException e) { }
      });
    }
    @JavascriptInterface public void openSpeechSettings() {
      runOnUiThread(() -> {
        recheck = true;
        try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); }
        catch (ActivityNotFoundException e) {
          try { startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA)); } catch (ActivityNotFoundException e2) { }
        }
      });
    }
  }

  @Override protected void onActivityResult(int req, int res, Intent data) {
    Uri uri = res == RESULT_OK && data != null ? data.getData() : null;
    if (req == PICK_FILE && fileCallback != null) {
      fileCallback.onReceiveValue(uri != null ? new Uri[]{uri} : null);
      fileCallback = null;
    } else if (req == SAVE_FILE) {
      boolean ok = false;
      if (uri != null && pendingSave != null) {
        try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) {
          o.write(pendingSave.getBytes(StandardCharsets.UTF_8));
          ok = true;
        } catch (Exception e) { }
      }
      pendingSave = null;
      js("window.hpSaved && hpSaved(" + ok + ")");
    } else super.onActivityResult(req, res, data);
  }

  @Override public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
    if (req == ASK_NOTIFY) js("window.hpNotifyPerm && hpNotifyPerm(" + Reminders.allowed(this) + ")");
  }

  /** Back steps back inside the app (word page, lesson, unit) and only leaves it from the home screen. */
  @SuppressWarnings("deprecation")
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.hpBack ? hpBack() : false", v -> { if (!"true".equals(v)) finish(); });
  }

  @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
  @Override protected void onResume() {
    super.onResume();
    Reminders.cancelShown(this);           // the app is open: the reminder has done its job
    if (recheck || (!ttsReady && !probing)) { recheck = false; probe(); } // first start, or back from installing a voice
    if (web != null) js("window.hpNotifyPerm && hpNotifyPerm(" + Reminders.allowed(this) + ")"); // back from the settings screen
  }
  @Override protected void onPause() { super.onPause(); if (tts != null) tts.stop(); }
  @Override protected void onDestroy() { if (tts != null) tts.shutdown(); web.destroy(); super.onDestroy(); }
}
