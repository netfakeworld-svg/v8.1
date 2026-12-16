CENTPIPS TRACKER 8.1 - ANDROID PROJECT

Build the APK (nothing to install on your PC):
 1. Create a free private repository on github.com and upload everything in this folder (include the hidden .github folder).
 2. Actions > "Build Android APK" > Run workflow. After ~5 minutes download the artifact, unzip, send app-release.apk to your phone and install.
 Or open the "android" folder in Android Studio and Build > Build APK(s).
Permanent signing key (for updates): add secrets CP_KEYSTORE_BASE64, CP_KEYSTORE_PASSWORD, CP_KEY_ALIAS, CP_KEY_PASSWORD.

NEW IN 8.1: PIN keypad lock screen, chart-bubble fix, Playbook inside Challenges, Sounds & alerts inside Settings (background music removed),
Exness live tracking tab (MT4/MT5 connector files are in app/connector; live sync itself needs the Windows app on the PC that runs MetaTrader;
on the phone you can import the connector CSV by hand).

NATIVE FEATURES IN 8.1 (all compile-checked against the Android 34 API, but never run on a phone)
 - Reminders: scheduled with AlarmManager, notify when the app is closed, honour quiet hours and skip tasks already done today,
   re-armed after a reboot. Separate notification channels per sound (default / chime / soft / silent) and vibration.
 - Pinned reminder: optional ongoing notification showing journal/challenge status.
 - Fingerprint unlock (from 7.x), screenshot blocking, no internet permission.
On Android 13+ allow notifications when asked (Sounds & alerts > Allow notifications).
