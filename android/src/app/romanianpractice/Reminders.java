package app.romanianpractice;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import java.io.File;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Practice reminders. The page can't run while the app is closed, so it reports its progress here
 * (MainActivity.Bridge.setProgress) after every save: a forecast for the next two weeks, worked out by the
 * page's own streak rules, of each day's XP, streak and whether the streak would end that midnight, plus the
 * daily goal. One alarm is booked at a time, for the next reminder time;
 * when it goes off this receiver decides from that report whether to say anything and what, posts at most
 * one notification, and books the next alarm. Nothing else runs in the background.
 *
 * Two times a day: the reminder time the person picked, and a later streak warning (WARN_HOUR) that only
 * speaks if a streak would end at midnight. Nothing is shown once today's goal is met.
 * Motu's pictures are PNGs the page draws from its own SVG (MainActivity.Bridge.saveArt), in files/motu/.
 * Every reminder shows the same judgemental Motu (the "judge" mood in src/motu.js).
 */
public class Reminders extends BroadcastReceiver {
  static final String PREFS = "reminders", CHANNEL = "reminders";
  static final int NOTE_ID = 1, WARN_HOUR = 22;

  static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

  /** The alarm, after a restart, and after the app is updated (Android drops alarms then). */
  @Override public void onReceive(Context c, Intent i) {
    String a = i.getAction();
    if ("app.romanianpractice.REMIND".equals(a)) remind(c, i.getBooleanExtra("warn", false));
    schedule(c);
  }

  /** Book the next reminder (or cancel it when reminders are off). */
  static void schedule(Context c) {
    SharedPreferences p = prefs(c);
    AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent pi = alarm(c, false), wi = alarm(c, true);
    am.cancel(pi); am.cancel(wi);
    if (!p.getBoolean("on", false)) return;
    int h = p.getInt("hour", 19), m = p.getInt("minute", 0);
    LocalDateTime now = LocalDateTime.now(), next = now.withHour(h).withMinute(m).withSecond(0).withNano(0);
    if (!next.isAfter(now)) next = next.plusDays(1);
    boolean warn = false;
    // the streak warning, when the picked time is early enough to leave room for it
    if (h * 60 + m <= (WARN_HOUR - 1) * 60) {
      LocalDateTime w = now.withHour(WARN_HOUR).withMinute(0).withSecond(0).withNano(0);
      if (!w.isAfter(now)) w = w.plusDays(1);
      if (w.isBefore(next)) { next = w; warn = true; }
    }
    long t = next.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
    // inexact on purpose: a few minutes late is fine for a reminder, and needs no exact-alarm permission
    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, warn ? wi : pi);
  }

  private static PendingIntent alarm(Context c, boolean warn) {
    Intent i = new Intent(c, Reminders.class).setAction("app.romanianpractice.REMIND").putExtra("warn", warn);
    return PendingIntent.getBroadcast(c, warn ? 2 : 1, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
  }

  /** Decide what to say from the page's forecast for today, and say it. */
  static void remind(Context c, boolean warn) {
    SharedPreferences p = prefs(c);
    if (!p.getBoolean("on", false)) return;
    String today = LocalDate.now().toString();
    int goal = 100, xp = 0, streak = 0, away = -1;
    boolean ends = false, found = false;
    try {
      JSONObject f = new JSONObject(p.getString("forecast", "{}"));
      goal = f.optInt("goal", 100);
      JSONArray days = f.optJSONArray("days");
      for (int i = 0; days != null && i < days.length(); i++) {
        JSONArray d = days.getJSONArray(i);
        if (!today.equals(d.getString(0))) continue;
        xp = d.getInt(1); streak = d.getInt(2); ends = d.getBoolean(3); away = d.getInt(4); found = true;
      }
    } catch (Exception e) { }
    if (!found && !p.getString("forecast", "").isEmpty()) away = 14; // past the forecast: away two weeks or more
    String title, text;
    if (xp > 0) {
      if (xp >= goal || warn) return;                 // goal met, or the streak is already safe tonight
      title = (goal - xp) + " XP to today's goal";
      text = "You're nearly there. One more lesson?";
    } else if (streak > 0) {
      if (warn && !ends) return;                      // the streak survives tonight anyway
      title = warn ? "Your " + streak + "-day streak ends at midnight" : "Keep your " + streak + "-day streak going";
      text = warn ? "One short lesson is enough to save it." : "A short lesson today keeps it alive. Motu is waiting.";
    } else {
      if (warn) return;                               // no streak to lose
      title = away < 0 ? "Ready for your first Romanian lesson?" : "Motu misses you";
      text = away < 0 ? "A few questions are enough to start a streak." : "Come back for a quick lesson and start a new streak.";
    }
    post(c, title, text, "judge");
  }

  static void post(Context c, String title, String text, String mood) {
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    if (nm.getNotificationChannel(CHANNEL) == null) {
      NotificationChannel ch = new NotificationChannel(CHANNEL, "Practice reminders", NotificationManager.IMPORTANCE_DEFAULT);
      ch.setDescription("A daily nudge to practise, and a warning before a streak ends.");
      nm.createNotificationChannel(ch);
    }
    Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    Notification.Builder b = new Notification.Builder(c, CHANNEL)
      .setSmallIcon(R.drawable.ic_notify).setColor(0xFF7A4FD6)
      .setContentTitle(title).setContentText(text)
      .setContentIntent(PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT))
      .setAutoCancel(true);
    Bitmap icon = art(c, "icon-" + mood), big = art(c, "big-" + mood);
    if (icon != null) b.setLargeIcon(icon);
    if (big != null) {
      Notification.BigPictureStyle s = new Notification.BigPictureStyle().bigPicture(big).setSummaryText(text);
      if (icon != null) s.bigLargeIcon((Bitmap) null);  // the big picture already shows Motu
      b.setStyle(s);
    }
    try { nm.notify(NOTE_ID, b.build()); } catch (SecurityException e) { } // notifications not allowed
  }

  /** Motu's picture, or the "hello" one an older build drew, until the page has been opened once to draw the new one. */
  static Bitmap art(Context c, String name) {
    File dir = new File(c.getFilesDir(), "motu"), f = new File(dir, name + ".png");
    if (!f.exists()) f = new File(dir, name.replaceFirst("-.*", "-hello") + ".png");
    return f.exists() ? BitmapFactory.decodeFile(f.getPath()) : null;
  }

  static boolean allowed(Context c) {
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    return nm.areNotificationsEnabled();
  }

  static void cancelShown(Context c) {
    ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(NOTE_ID);
  }
}
