package app.romanianpractice;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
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
import java.util.Locale;
import org.json.JSONObject;

/**
 * Romanian Practice: the built page (assets/index.html) in a WebView, plus three things a WebView lacks,
 * reached from the page through window.RomanianAndroid (see android/shim.js):
 *   - speech, through Android's text-to-speech in Romanian;
 *   - saving and loading a backup file, through the system file picker;
 *   - the back button, which steps back inside the app before leaving it;
 *   - practice reminders: the page reports its progress and draws Motu, Reminders.java does the rest.
 */
public class MainActivity extends Activity {
  private static final int PICK_FILE = 1, SAVE_FILE = 2, ASK_NOTIFY = 3;
  private WebView web;
  private TextToSpeech tts;
  private volatile boolean ttsReady = false;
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
    tts = new TextToSpeech(this, status -> {
      if (status == TextToSpeech.SUCCESS) {
        int r = tts.setLanguage(new Locale("ro", "RO"));
        ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
      }
      js("window.hpTTSReady && hpTTSReady(" + ttsReady + ")");
    });
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
      @Override public void onStart(String id) { event("start", id); }
      @Override public void onDone(String id) { event("done", id); }
      @Override public void onError(String id) { event("error", id); }
      @Override public void onStop(String id, boolean interrupted) { event("stop", id); }
    });
    Reminders.schedule(this);              // in case the alarm was lost (force stop, an update)
    if (saved != null) web.restoreState(saved);
    else web.loadUrl("file:///android_asset/index.html");
  }

  private void event(String kind, String id) { js("window.hpTTSEvent && hpTTSEvent('" + kind + "', " + JSONObject.quote(id) + ")"); }
  private void js(String code) { runOnUiThread(() -> web.evaluateJavascript(code, null)); }

  /** Methods the page can call. They run on a background thread, so UI work goes through runOnUiThread. */
  public class Bridge {
    @JavascriptInterface public boolean ttsReady() { return ttsReady; }
    @JavascriptInterface public void speak(String text, float rate, String id) {
      if (!ttsReady) { event("error", id); return; }
      tts.setSpeechRate(rate);
      Bundle b = new Bundle();
      if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, b, id) != TextToSpeech.SUCCESS) event("error", id);
    }
    @JavascriptInterface public void stop() { if (tts != null) tts.stop(); }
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
    /** One of Motu's pictures as a base64 PNG, drawn by the page, kept in files/motu/ for notifications. */
    @JavascriptInterface public void saveArt(String name, String png) {
      if (!name.matches("[a-z]+-[a-z]+") || png.length() > 4_000_000) return;
      File dir = new File(getFilesDir(), "motu");
      dir.mkdirs();
      try (FileOutputStream o = new FileOutputStream(new File(dir, name + ".png"))) { o.write(Base64.decode(png, Base64.DEFAULT)); }
      catch (Exception e) { }
    }
    /** A sample reminder now, to see that notifications and Motu's picture work. */
    @JavascriptInterface public void testReminder() {
      android.content.SharedPreferences p = Reminders.prefs(MainActivity.this);
      Reminders.post(MainActivity.this, "Reminders are on",
        String.format(Locale.ROOT, "Motu will nudge you at %d:%02d on days the goal isn't met.", p.getInt("hour", 19), p.getInt("minute", 0)), "judge");
    }
    @JavascriptInterface public void openNotificationSettings() {
      runOnUiThread(() -> {
        try { startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())); }
        catch (ActivityNotFoundException e) { }
      });
    }
    @JavascriptInterface public void openSpeechSettings() {
      runOnUiThread(() -> {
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
    if (web != null) js("window.hpNotifyPerm && hpNotifyPerm(" + Reminders.allowed(this) + ")"); // back from the settings screen
  }
  @Override protected void onPause() { super.onPause(); if (tts != null) tts.stop(); }
  @Override protected void onDestroy() { if (tts != null) tts.shutdown(); web.destroy(); super.onDestroy(); }
}
