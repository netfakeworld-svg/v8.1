package academy.centpips.tracker;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** Schedules reminders with AlarmManager (inexact, Doze-friendly, needs no special permission). */
final class ReminderScheduler {
    static final String PREFS = "cp_rem";
    static final String ACTION = "academy.centpips.tracker.REMINDER";

    private ReminderScheduler() { }

    static void save(Context c, String json) {
        cancelAll(c);
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("cfg", json).apply();
        scheduleAll(c);
    }

    private static JSONObject cfg(Context c) {
        try { return new JSONObject(c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("cfg", "{}")); } catch (Exception e) { return new JSONObject(); }
    }

    static void cancelAll(Context c) {
        try {
            JSONArray items = cfg(c).optJSONArray("items");
            if (items == null) return;
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            for (int i = 0; i < items.length(); i++) am.cancel(pending(c, items.getJSONObject(i).optString("id")));
        } catch (Exception ignored) { }
    }

    static PendingIntent pending(Context c, String id) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACTION).putExtra("id", id);
        return PendingIntent.getBroadcast(c, Math.abs(id.hashCode()), i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void scheduleAll(Context c) {
        try {
            JSONObject cfg = cfg(c);
            if (!cfg.optBoolean("enabled", true)) return;
            JSONArray items = cfg.optJSONArray("items");
            if (items == null) return;
            for (int i = 0; i < items.length(); i++) scheduleOne(c, items.getJSONObject(i), false);
        } catch (Exception ignored) { }
    }

    static String dateStr(Calendar k) {
        return String.format(java.util.Locale.US, "%04d-%02d-%02d", k.get(Calendar.YEAR), k.get(Calendar.MONTH) + 1, k.get(Calendar.DAY_OF_MONTH));
    }

    static void scheduleOne(Context c, JSONObject it, boolean afterNow) {
        try {
            JSONArray days = it.optJSONArray("days");
            if (days == null || days.length() == 0) return;
            boolean[] on = new boolean[7];
            for (int i = 0; i < days.length(); i++) { int d = days.getInt(i); if (d >= 0 && d <= 6) on[d] = true; }
            long now = System.currentTimeMillis() + (afterNow ? 60000 : 0);
            String skip = it.optString("skip", "");
            for (int add = 0; add < 9; add++) {
                Calendar k = Calendar.getInstance();
                k.add(Calendar.DAY_OF_YEAR, add);
                k.set(Calendar.HOUR_OF_DAY, it.optInt("h", 20));
                k.set(Calendar.MINUTE, it.optInt("m", 0));
                k.set(Calendar.SECOND, 0);
                k.set(Calendar.MILLISECOND, 0);
                if (!on[k.get(Calendar.DAY_OF_WEEK) - 1]) continue;
                if (k.getTimeInMillis() <= now) continue;
                if (skip.length() > 0 && skip.equals(dateStr(k))) continue;
                AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, k.getTimeInMillis(), pending(c, it.optString("id")));
                return;
            }
        } catch (Exception ignored) { }
    }

    /** Called when an alarm fires. */
    static void fire(Context c, String id) {
        try {
            JSONObject cfg = cfg(c);
            JSONArray items = cfg.optJSONArray("items");
            if (items == null) return;
            for (int i = 0; i < items.length(); i++) {
                JSONObject it = items.getJSONObject(i);
                if (!id.equals(it.optString("id"))) continue;
                Calendar n = Calendar.getInstance();
                int mins = n.get(Calendar.HOUR_OF_DAY) * 60 + n.get(Calendar.MINUTE);
                boolean skipToday = dateStr(n).equals(it.optString("skip", ""));
                if (cfg.optBoolean("enabled", true) && !skipToday && !quiet(cfg.optJSONObject("quiet"), mins)) {
                    CPNotifs.reminder(c, Math.abs(id.hashCode()), it.optString("title", "Reminder"), it.optString("text", ""), it.optString("sound", "default"), cfg.optBoolean("vib", true));
                }
                scheduleOne(c, it, true);
                return;
            }
        } catch (Exception ignored) { }
    }

    static boolean quiet(JSONObject q, int mins) {
        if (q == null || !q.optBoolean("on", false)) return false;
        int a = parse(q.optString("from", "22:00")), b = parse(q.optString("to", "07:00"));
        return a <= b ? (mins >= a && mins < b) : (mins >= a || mins < b);
    }

    private static int parse(String hm) {
        try { String[] p = hm.split(":"); return Integer.parseInt(p[0]) * 60 + Integer.parseInt(p[1]); } catch (Exception e) { return 0; }
    }
}
