package academy.centpips.tracker;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.webkit.WebViewAssetLoader;

import java.io.OutputStream;
import java.security.KeyStore;
import java.util.concurrent.Executor;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final int REQ_FILE = 71;
    private WebView web;
    private ValueCallback<Uri[]> pending;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(0xFF050B24);
        setContentView(web);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setGeolocationEnabled(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSaveFormData(false);
        WebView.setWebContentsDebuggingEnabled(false);

        web.addJavascriptInterface(new Bridge(), "AndroidNative");

        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String sc = u.getScheme() == null ? "" : u.getScheme();
                if (("https://" + u.getHost()).equals(ORIGIN)) return false;
                if (sc.equals("https") || sc.equals("mailto")) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                }
                return true; // never navigate inside the app
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                try {
                    startActivityForResult(p.createIntent(), REQ_FILE);
                } catch (Exception e) { pending = null; return false; }
                return true;
            }
        });

        if (b != null) web.restoreState(b);
        else web.loadUrl(ORIGIN + "/assets/www/index.html");
    }

    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override protected void onActivityResult(int rq, int rs, Intent d) {
        super.onActivityResult(rq, rs, d);
        if (rq == REQ_FILE && pending != null) {
            pending.onReceiveValue(rs == Activity.RESULT_OK ? android.webkit.WebChromeClient.FileChooserParams.parseResult(rs, d) : null);
            pending = null;
        }
    }

    @Override public void onBackPressed() {
        // let the app handle back (close dialogs) else leave
        super.onBackPressed();
    }

    @Override protected void onDestroy() { if (web != null) { web.destroy(); } super.onDestroy(); }

    /** Functions the page may call. Only our own bundled page can reach this (navigation is locked). */
    private class Bridge {
        // ---------- fingerprint unlock (Android Keystore + BiometricPrompt) ----------
        private static final String KEY_ALIAS = "cp_bio_key";

        private SecretKey bioKey() throws Exception {
            KeyStore ks = KeyStore.getInstance("AndroidKeyStore");
            ks.load(null);
            if (ks.containsAlias(KEY_ALIAS)) return (SecretKey) ks.getKey(KEY_ALIAS, null);
            KeyGenerator kg = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
            KeyGenParameterSpec.Builder b = new KeyGenParameterSpec.Builder(KEY_ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                    .setKeySize(256)
                    .setUserAuthenticationRequired(true)
                    .setInvalidatedByBiometricEnrollment(true);
            kg.init(b.build());
            return kg.generateKey();
        }

        private void bioReply(final String id, final boolean ok, final String payload) {
            final String js = "window.__cpBio&&window.__cpBio(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(payload == null ? "" : payload) + ")";
            runOnUiThread(new Runnable() { public void run() { web.evaluateJavascript(js, null); }});
        }

        @JavascriptInterface public boolean bioAvailable() {
            try {
                return BiometricManager.from(MainActivity.this).canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_STRONG) == BiometricManager.BIOMETRIC_SUCCESS;
            } catch (Exception e) { return false; }
        }

        private void bioPrompt(final String id, final Cipher cipher, final String title, final boolean enroll, final String pid, final String secret) {
            runOnUiThread(new Runnable() { public void run() {
                try {
                    Executor ex = ContextCompat.getMainExecutor(MainActivity.this);
                    BiometricPrompt bp = new BiometricPrompt(MainActivity.this, ex, new BiometricPrompt.AuthenticationCallback() {
                        @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) {
                            try {
                                Cipher c = r.getCryptoObject().getCipher();
                                SharedPreferences sp = getSharedPreferences("cp_bio", MODE_PRIVATE);
                                if (enroll) {
                                    byte[] ct = c.doFinal(secret.getBytes("UTF-8"));
                                    String v = Base64.encodeToString(c.getIV(), Base64.NO_WRAP) + ":" + Base64.encodeToString(ct, Base64.NO_WRAP);
                                    sp.edit().putString("bio_" + pid, v).apply();
                                    bioReply(id, true, "");
                                } else {
                                    byte[] pt = c.doFinal(Base64.decode(sp.getString("bio_" + pid, "").split(":")[1], Base64.NO_WRAP));
                                    bioReply(id, true, new String(pt, "UTF-8"));
                                }
                            } catch (Exception e) { bioReply(id, false, ""); }
                        }
                        @Override public void onAuthenticationError(int code, CharSequence msg) { bioReply(id, false, ""); }
                    });
                    BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                            .setTitle(title).setSubtitle("CentPips Tracker")
                            .setNegativeButtonText("Use password")
                            .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG).build();
                    bp.authenticate(info, new BiometricPrompt.CryptoObject(cipher));
                } catch (Exception e) { bioReply(id, false, ""); }
            }});
        }

        @JavascriptInterface public void bioEnroll(String id, String pid, String secret) {
            try {
                if (pid == null || !pid.matches("[a-z0-9]{3,16}") || secret == null || secret.length() < 4 || secret.length() > 200) { bioReply(id, false, ""); return; }
                Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
                c.init(Cipher.ENCRYPT_MODE, bioKey());
                bioPrompt(id, c, "Turn on fingerprint unlock", true, pid, secret);
            } catch (Exception e) { bioReply(id, false, ""); }
        }

        @JavascriptInterface public void bioUnlock(String id, String pid) {
            try {
                String v = getSharedPreferences("cp_bio", MODE_PRIVATE).getString("bio_" + pid, null);
                if (v == null || !v.contains(":")) { bioReply(id, false, ""); return; }
                Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
                c.init(Cipher.DECRYPT_MODE, bioKey(), new GCMParameterSpec(128, Base64.decode(v.split(":")[0], Base64.NO_WRAP)));
                bioPrompt(id, c, "Unlock CentPips Tracker", false, pid, null);
            } catch (Exception e) { bioReply(id, false, ""); }
        }

        @JavascriptInterface public void bioClear(String pid) {
            try { getSharedPreferences("cp_bio", MODE_PRIVATE).edit().remove("bio_" + pid).apply(); } catch (Exception ignored) { }
        }

        // ---------- reminders, pinned reminder, background sound ----------
        private String clip(String t) { return t == null ? "" : (t.length() > 160 ? t.substring(0, 160) : t); }

        @JavascriptInterface public void setReminders(String json) {
            if (json == null || json.length() > 200000) return;
            ReminderScheduler.save(MainActivity.this, json);
        }
        @JavascriptInterface public boolean notifPermission() { return CPNotifs.allowed(MainActivity.this); }
        @JavascriptInterface public void requestNotifPermission() {
            runOnUiThread(new Runnable() { public void run() {
                if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 77);
                else openNotifSettings();
            }});
        }
        @JavascriptInterface public void openNotifSettings() {
            try {
                Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
            } catch (Exception ignored) { }
        }
        @JavascriptInterface public void setPinned(boolean on, String title, String text) { CPNotifs.pinned(MainActivity.this, on, clip(title), clip(text)); }
        @JavascriptInterface public void testNotification(String title, String text, String sound) { CPNotifs.reminder(MainActivity.this, 7099, clip(title), clip(text), sound, true); }

        @JavascriptInterface public void setSecure(final boolean on) {
            runOnUiThread(new Runnable() { public void run() {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
            }});
        }

        @JavascriptInterface public void saveFile(String name, String mime, String b64) {
            try {
                String safe = name == null ? "file" : name.replaceAll("[^A-Za-z0-9._ -]", "_");
                if (b64 == null || b64.length() > 60000000) throw new Exception("too large");
                byte[] data = Base64.decode(b64, Base64.DEFAULT);
                ContentValues v = new ContentValues();
                v.put(MediaStore.Downloads.DISPLAY_NAME, safe);
                v.put(MediaStore.Downloads.MIME_TYPE, mime == null ? "application/octet-stream" : mime);
                v.put(MediaStore.Downloads.RELATIVE_PATH, "Download/CentPipsTracker");
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (uri == null) throw new Exception("no uri");
                OutputStream os = getContentResolver().openOutputStream(uri);
                os.write(data); os.close();
                toast("Saved to Downloads/CentPipsTracker: " + safe);
            } catch (Exception e) { toast("Could not save the file"); }
        }

        @JavascriptInterface public void printHtml(final String html, final String title) {
            runOnUiThread(new Runnable() { public void run() {
                try {
                    final WebView pw = new WebView(MainActivity.this);
                    pw.getSettings().setJavaScriptEnabled(false);
                    pw.getSettings().setAllowFileAccess(false);
                    pw.setWebViewClient(new WebViewClient() {
                        @Override public void onPageFinished(WebView v, String url) {
                            PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                            String t = (title == null || title.isEmpty()) ? "CentPipsTracker" : title;
                            pm.print(t, v.createPrintDocumentAdapter(t), new PrintAttributes.Builder().build());
                        }
                    });
                    pw.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
                } catch (Exception e) { toast("Could not open print"); }
            }});
        }
    }

    private void toast(final String m) {
        runOnUiThread(new Runnable() { public void run() { Toast.makeText(MainActivity.this, m, Toast.LENGTH_LONG).show(); }});
    }
}
