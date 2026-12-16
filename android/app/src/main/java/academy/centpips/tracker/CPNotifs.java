package academy.centpips.tracker;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;

/** Notification channels and helpers (reminders, pinned reminder). */
final class CPNotifs {
    static final String PINNED_CHANNEL = "cp_pinned";
    static final int PINNED_ID = 7002;

    private CPNotifs() { }

    static boolean allowed(Context c) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) return false;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        return nm != null && nm.areNotificationsEnabled();
    }

    static String channelFor(Context c, String sound, boolean vibrate) {
        String snd = ("chime".equals(sound) || "soft".equals(sound) || "silent".equals(sound)) ? sound : "default";
        String id = "cp_rem_" + snd + (vibrate ? "_v" : "_n");
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm.getNotificationChannel(id) != null) return id;
        String label = "Reminders - " + ("default".equals(snd) ? "default sound" : snd) + (vibrate ? "" : " - no vibration");
        NotificationChannel ch = new NotificationChannel(id, label, "silent".equals(snd) ? NotificationManager.IMPORTANCE_LOW : NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("CentPips Tracker reminders");
        ch.enableVibration(vibrate && !"silent".equals(snd));
        if ("silent".equals(snd)) {
            ch.setSound(null, null);
        } else if (!"default".equals(snd)) {
            int res = c.getResources().getIdentifier(snd, "raw", c.getPackageName());
            if (res != 0) {
                ch.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + res),
                        new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
            }
        }
        nm.createNotificationChannel(ch);
        return id;
    }

    static PendingIntent openApp(Context c) {
        Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (i == null) i = new Intent();
        i.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void reminder(Context c, int id, String title, String text, String sound, boolean vibrate) {
        if (!allowed(c)) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder b = new Notification.Builder(c, channelFor(c, sound, vibrate))
                .setSmallIcon(R.drawable.ic_stat_cp).setContentTitle(title).setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setCategory(Notification.CATEGORY_REMINDER).setAutoCancel(true).setContentIntent(openApp(c));
        nm.notify(id, b.build());
    }

    static void pinned(Context c, boolean on, String title, String text) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (!on || !allowed(c)) { nm.cancel(PINNED_ID); return; }
        if (nm.getNotificationChannel(PINNED_CHANNEL) == null) {
            NotificationChannel ch = new NotificationChannel(PINNED_CHANNEL, "Pinned reminder", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Optional status reminder that stays in the notification shade");
            ch.setShowBadge(false);
            nm.createNotificationChannel(ch);
        }
        Notification n = new Notification.Builder(c, PINNED_CHANNEL).setSmallIcon(R.drawable.ic_stat_cp)
                .setContentTitle(title).setContentText(text).setOngoing(true).setOnlyAlertOnce(true)
                .setContentIntent(openApp(c)).setCategory(Notification.CATEGORY_STATUS).build();
        nm.notify(PINNED_ID, n);
    }
}
