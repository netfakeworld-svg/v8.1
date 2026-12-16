package academy.centpips.tracker;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Receives reminder alarms and the boot-completed broadcast (to re-arm alarms after a restart). */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String a = intent == null ? null : intent.getAction();
        if (ReminderScheduler.ACTION.equals(a)) {
            String id = intent.getStringExtra("id");
            if (id != null) ReminderScheduler.fire(context, id);
        } else if (Intent.ACTION_BOOT_COMPLETED.equals(a) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)) {
            ReminderScheduler.scheduleAll(context);
        }
    }
}
