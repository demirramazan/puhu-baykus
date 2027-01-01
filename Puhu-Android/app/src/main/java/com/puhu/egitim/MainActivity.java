package com.puhu.egitim;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import android.graphics.Bitmap;
import android.graphics.pdf.PdfRenderer;
import android.os.ParcelFileDescriptor;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.HashMap;
import java.util.Locale;

public class MainActivity extends Activity {
    // Uygulama dosyaları gerçek bir https adresinden sunulur; böylece YouTube gömülü oynatıcısı
    // (Referer ister) uygulamanın içinde çalışır.
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private int insetTop = 0, insetBottom = 0, insetLeft = 0, insetRight = 0;
    private View fullView;
    private WebChromeClient.CustomViewCallback fullCb;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#F5F2FF"));
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setSafeBrowsingEnabled(true);
        s.setSupportMultipleWindows(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) { pushInsets(); }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
                if (path.contains("..")) return notFound();
                if (path.startsWith("/pdfcache/")) {
                    // Okul kitapçığının telefonda oluşturulmuş sayfa görüntüleri
                    // Sayfa daha önce çizilmediyse şimdi çiz (uzun kitaplar için gerektiğinde çizim)
                    try {
                        String rel = path.substring("/pdfcache/".length());
                        File f = new File(new File(getCacheDir(), "pdf"), rel);
                        if (!f.exists()) {
                            String[] parts = rel.split("/");
                            if (parts.length == 2 && parts[1].endsWith(".jpg")) renderPage(parts[0], Integer.parseInt(parts[1].replace(".jpg", "")), f);
                        }
                        return new WebResourceResponse("image/jpeg", null, new FileInputStream(f));
                    } catch (Exception e) {
                        return notFound();
                    }
                }
                try {
                    InputStream in = getAssets().open("www" + path);
                    String m = mime(path);
                    String enc = m.startsWith("text/") || m.equals("application/json") || m.equals("image/svg+xml") ? "utf-8" : null;
                    WebResourceResponse r = new WebResourceResponse(m, enc, in);
                    HashMap<String, String> hd = new HashMap<>();
                    hd.put("Cache-Control", "no-cache");
                    r.setResponseHeaders(hd);
                    return r;
                } catch (IOException e) {
                    return notFound();
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if (!req.isForMainFrame()) return false; // gömülü video çerçevesi içinde kal
                String host = u.getHost() == null ? "" : u.getHost();
                if (host.contains("youtube.com") || host.contains("youtu.be") || host.contains("google.com")) {
                    Toast.makeText(MainActivity.this, "Videolar uygulamanın içinde oynatılır 🦉", Toast.LENGTH_SHORT).show();
                    return true; // YouTube uygulamasına/sitesine gitme
                }
                openExternal(u.toString()); // okul PDF'leri vb. (yalnızca izinli https adresleri)
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                // WebView'in çizim süreci çökerse uygulamayı kapatmadan yeniden başlat
                if (web == view) { ((ViewGroup) view.getParent()).removeView(view); view.destroy(); web = null; }
                recreate();
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fullView != null) { callback.onCustomViewHidden(); return; }
                fullView = view; fullCb = callback;
                ((FrameLayout) getWindow().getDecorView()).addView(view,
                        new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                view.setBackgroundColor(Color.BLACK);
                setSystemBars(false);
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
            }

            @Override
            public void onHideCustomView() { exitFullscreen(); }
        });

        web.addJavascriptInterface(new Bridge(), "Android");

        // Android 15+ uygulamayı kenardan kenara çizer: durum çubuğu ve gezinme çubuğu boşluklarını sayfaya bildir.
        if (Build.VERSION.SDK_INT >= 35) {
            // Tuşların arkasına sistem beyaz perde çekmesin; zemini sayfadaki alt şerit çizer
            getWindow().setNavigationBarContrastEnforced(false);
            web.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                float d = getResources().getDisplayMetrics().density;
                // Kenardan kenara modda adjustResize çalışmaz: klavye açılınca WebView'i klavyenin üstüne kadar küçült
                int ime = insets.getInsets(WindowInsets.Type.ime()).bottom;
                android.view.View root = (android.view.View) v.getParent();
                if (root != null && root.getPaddingBottom() != ime) root.setPadding(0, 0, 0, ime);
                insetTop = Math.round(b.top / d);
                insetLeft = Math.round(b.left / d);
                insetRight = Math.round(b.right / d);
                insetBottom = ime > 0 ? 0 : Math.round(b.bottom / d);
                pushInsets();
                return insets;
            });
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsAppearance(WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                        WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
        }

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        prefs = getSharedPreferences("puhu", MODE_PRIVATE);
        if (prefs.getBoolean("dark", false)) applyDark(true);
        speechRate = prefs.getFloat("rate", 0.95f);
        // Türkçe sesi en doğal olan Google motorunu tercih et; yoksa cihazın varsayılan motoru
        initTts(isInstalled(GOOGLE_TTS) ? GOOGLE_TTS : null);

        web.loadUrl(START);
    }

    // ---------- Sesli okuma ----------
    private static final String GOOGLE_TTS = "com.google.android.tts";
    private static final int REQ_SPEECH = 77;
    private android.content.SharedPreferences prefs;

    private boolean darkBars = false;

    // ---------- Günlük hatırlatıcı (Reminder.java) ----------
    static volatile boolean visible = false;
    private static final int REQ_NOTIF = 82;
    private static final String FEEDBACK_MAIL = "demir.uygulamalar@gmail.com";

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == REQ_NOTIF) callJs("window.onNotifPerm&&onNotifPerm(" + Reminder.allowed(this) + ")");
    }

    /** Akşam Modu: açılış zemini koyu, sistemin gezinme tuşları açık renk olur. */
    @SuppressWarnings("deprecation")
    private void applyDark(boolean dark) {
        darkBars = dark;
        int bg = Color.parseColor(dark ? "#17152B" : "#F5F2FF");
        web.setBackgroundColor(bg);
        // Android 14 ve öncesi: tuşların zemini uygulamadan gelir (15+ kenardan kenara, zemini sayfa çizer)
        if (Build.VERSION.SDK_INT >= 27 && Build.VERSION.SDK_INT < 35) getWindow().setNavigationBarColor(bg);
        if (Build.VERSION.SDK_INT >= 27 && Build.VERSION.SDK_INT < 30) {
            View dv = getWindow().getDecorView();
            int f = dv.getSystemUiVisibility();
            dv.setSystemUiVisibility(dark ? f & ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : f | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) c.setSystemBarsAppearance(dark ? 0 : WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                    WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
        }
    }
    private float speechRate = 0.95f;

    private boolean isInstalled(String pkg) {
        try { getPackageManager().getPackageInfo(pkg, 0); return true; } catch (Exception e) { return false; }
    }

    private void initTts(final String engine) {
        TextToSpeech.OnInitListener l = status -> {
            if (tts == null) return;
            int r = status == TextToSpeech.SUCCESS ? tts.setLanguage(new Locale("tr", "TR")) : TextToSpeech.LANG_NOT_SUPPORTED;
            ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            if (!ttsReady && engine != null) { tts.shutdown(); tts = null; initTts(null); return; }
            if (ttsReady) { tts.setSpeechRate(speechRate); tts.setPitch(1.04f); pickVoice(prefs.getString("voice", "")); listenTts(); }
        };
        tts = engine == null ? new TextToSpeech(this, l) : new TextToSpeech(this, l, engine);
    }

    /**
     * Kayıtlı ses varsa onu, yoksa cihazdaki en kaliteli Türkçe sesi seçer. İnternet varken Google'ın
     * internetli (daha doğal, akıcı) sesi, yokken telefondaki internetsiz ses tercih edilir.
     */
    private void pickVoice(String wanted) {
        try {
            boolean online = isOnline();
            android.speech.tts.Voice best = null; int bestScore = Integer.MIN_VALUE;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                if (!"tr".equals(v.getLocale().getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                if (v.getName().equals(wanted)) { best = v; break; }
                int s = v.getQuality() + (v.isNetworkConnectionRequired() ? (online ? 60 : -1000) : 0);
                String vn = v.getName().toLowerCase(Locale.ROOT);
                if (vn.contains("efu") || vn.contains("ama") || vn.contains("mfm")) s += 15;
                if (s > bestScore) { bestScore = s; best = v; }
            }
            if (best != null && (tts.getVoice() == null || !best.getName().equals(tts.getVoice().getName()))) tts.setVoice(best);
        } catch (Exception ignored) { }
    }

    private boolean isOnline() {
        try {
            android.net.ConnectivityManager cm = (android.net.ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            android.net.NetworkCapabilities c = cm == null ? null : cm.getNetworkCapabilities(cm.getActiveNetwork());
            return c != null && c.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_VALIDATED);
        } catch (Exception e) { return false; }
    }

    private String voicesJson() {
        org.json.JSONArray a = new org.json.JSONArray();
        try {
            String cur = tts.getVoice() != null ? tts.getVoice().getName() : "";
            int i = 0;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                if (!"tr".equals(v.getLocale().getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                org.json.JSONObject o = new org.json.JSONObject();
                o.put("n", v.getName()); o.put("q", v.getQuality()); o.put("net", v.isNetworkConnectionRequired()); o.put("on", v.getName().equals(cur));
                a.put(o); if (++i >= 12) break;
            }
        } catch (Exception ignored) { }
        return a.toString();
    }

    /** Konuşmanın başladığını / bittiğini web tarafına bildirir ("Puhu Anlatıyor" ekranı buna göre ilerler). */
    private volatile String lastUtt = "";
    private void listenTts() {
        if (tts == null) return;
        tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
            @Override public void onStart(String id) { if ("p1".equals(id)) callJs("window.onTtsState&&onTtsState('start')"); }
            @Override public void onDone(String id) { if (id != null && id.equals(lastUtt)) callJs("window.onTtsState&&onTtsState('done')"); }
            @Override public void onRangeStart(String id, int start, int end, int frame) { onTtsWord(id, start, end); }
            @Override public void onError(String id) { onTtsError(id); }
            @Override public void onError(String id, int code) { onTtsError(id); }
            @Override public void onStop(String id, boolean interrupted) { if (id != null && id.equals(lastUtt)) callJs("window.onTtsState&&onTtsState('stop')"); }
        });
    }

    /** Okunan kelimenin bütün metindeki yerini bildirir; tahtadaki yazı bununla sesi izler. */
    private void onTtsWord(String id, int start, int end) {
        java.util.List<Object[]> items = curItems;
        if (items == null || id == null || !id.matches("p\\d+")) return;
        int n = Integer.parseInt(id.substring(1)), before = 0, total = 0;
        for (int i = 0; i < items.size(); i++) { int len = ((String) items.get(i)[1]).length(); if (i < n - 1) before += len; total += len; }
        callJs("window.onTtsRange&&onTtsRange(" + (before + start) + "," + (before + end) + "," + total + ")");
    }

    /** İngilizce parçalar için cihazdaki en iyi İngiliz (en-GB) sesi; yoksa başka bir İngilizce ses. */
    private android.speech.tts.Voice englishVoice() {
        try {
            boolean online = isOnline();
            android.speech.tts.Voice best = null; int bestScore = Integer.MIN_VALUE;
            for (android.speech.tts.Voice v : tts.getVoices()) {
                Locale l = v.getLocale();
                if (!"en".equals(l.getLanguage())) continue;
                // İnternetli İngiliz sesleri dil paketi indirilmemiş olsa da çalışır (yoksa telefondaki İngilizce sese düşer)
                boolean missing = v.getFeatures() != null && v.getFeatures().contains("notInstalled");
                if (missing && !(online && v.isNetworkConnectionRequired())) continue;
                int s = v.getQuality() + ("GB".equals(l.getCountry()) ? 1000 : 0) + (v.isNetworkConnectionRequired() ? (online ? 60 : -5000) : 0);
                if (s > bestScore) { bestScore = s; best = v; }
            }
            return best;
        } catch (Exception e) { return null; }
    }

    /**
     * Uzun metinleri cümle sınırlarından bölerek sıraya ekler (TTS motorlarının uzunluk sınırı vardır).
     * ⟪ ⟫ arasındaki parçalar İngilizce sesle, geri kalanı Türkçe sesle okunur. Her konuşma isteği o anki
     * sesi kendi parametresi olarak taşıdığından sırada bekleyen parçalar seslerini korur.
     */
    /** Sıradaki parçalar: internet sesi hata verirse kalan parçalar telefondaki sesle yeniden okunur. */
    private volatile java.util.List<Object[]> curItems = null;
    private volatile android.speech.tts.Voice curEnVoice = null;
    private volatile boolean fellBack = false;
    private void onTtsError(String id) {
        int n = 0;
        try { n = Integer.parseInt(id.substring(1)); } catch (Exception ignored) { }
        java.util.List<Object[]> items = curItems;
        android.speech.tts.Voice v = tts != null ? tts.getVoice() : null;
        if (items != null && n >= 1 && n <= items.size() && !fellBack && v != null && v.isNetworkConnectionRequired()) {
            fellBack = true; final int from = n - 1;
            runOnUiThread(() -> {
                try {
                    android.speech.tts.Voice local = null; int best = Integer.MIN_VALUE;
                    for (android.speech.tts.Voice x : tts.getVoices()) {
                        if (!"tr".equals(x.getLocale().getLanguage()) || x.isNetworkConnectionRequired()) continue;
                        if (x.getFeatures() != null && x.getFeatures().contains("notInstalled")) continue;
                        if (x.getQuality() > best) { best = x.getQuality(); local = x; }
                    }
                    if (local != null) tts.setVoice(local);
                    playItems(items, from, local, null);
                } catch (Exception e) { callJs("window.onTtsState&&onTtsState('done')"); }
            });
            return;
        }
        // Ara parçalardaki hata sırayı bozmasın; yalnızca son parça bitişi bildirir
        if (id != null && id.equals(lastUtt)) callJs("window.onTtsState&&onTtsState('done')");
    }

    private void playItems(java.util.List<Object[]> items, int from, android.speech.tts.Voice tr, android.speech.tts.Voice en) {
        lastUtt = "p" + items.size();
        boolean curEn = false;
        for (int i = from; i < items.size(); i++) {
            boolean isEn = (Boolean) items.get(i)[0];
            if (isEn != curEn && (isEn ? en : tr) != null) { try { tts.setVoice(isEn ? en : tr); } catch (Exception ignored) { } curEn = isEn; }
            if (i > from) tts.playSilentUtterance(130, TextToSpeech.QUEUE_ADD, "sil" + i);
            tts.speak((String) items.get(i)[1], i == from ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, null, "p" + (i + 1));
        }
        if (curEn && tr != null) { try { tts.setVoice(tr); } catch (Exception ignored) { } }
    }

    private void speakChunks(String text) {
        if (tts == null || text == null) return;
        tts.stop();
        fellBack = false;
        // Ses "Otomatik" ise internet durumuna göre en doğal sesi yeniden seç (internet gidip gelebilir)
        if (prefs.getString("voice", "").isEmpty()) pickVoice("");
        android.speech.tts.Voice tr = tts.getVoice();
        android.speech.tts.Voice en = text.indexOf('⟪') >= 0 ? englishVoice() : null;
        if (en == null) text = text.replace("⟪", "").replace("⟫", "");
        // [ingilizce mi, metin] parçaları
        java.util.List<Object[]> items = new java.util.ArrayList<>();
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("⟪([^⟫]*)⟫").matcher(text);
        int last = 0;
        while (m.find()) {
            addChunks(items, text.substring(last, m.start()), false);
            addChunks(items, m.group(1), true);
            last = m.end();
        }
        addChunks(items, text.substring(last), false);
        if (items.isEmpty()) return;
        curItems = items; curEnVoice = en;
        playItems(items, 0, tr, en);
    }

    private void addChunks(java.util.List<Object[]> items, String text, boolean en) {
        if (text == null || !text.matches("(?s).*[\\p{L}\\p{N}].*")) return;
        // Parçalar uzun tutulur: her parça arasında küçük bir duraklama olduğundan az parça = daha akıcı okuma
        int max = Math.min(TextToSpeech.getMaxSpeechInputLength() - 100, 900);
        StringBuilder buf = new StringBuilder();
        for (String p : text.trim().split("(?<=[.!?…:;])\\s+")) {
            if (buf.length() + p.length() > max && buf.length() > 0) { items.add(new Object[]{en, buf.toString()}); buf.setLength(0); }
            buf.append(p).append(' ');
        }
        if (buf.length() > 0) items.add(new Object[]{en, buf.toString()});
    }

    // ---------- Sesli soru (konuşmayı yazıya çevirme) ----------
    private boolean canListen() {
        Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        return i.resolveActivity(getPackageManager()) != null || android.speech.SpeechRecognizer.isRecognitionAvailable(this);
    }

    private void startListening() {
        if (tts != null) tts.stop();
        Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "tr-TR");
        i.putExtra(android.speech.RecognizerIntent.EXTRA_PROMPT, "Puhu'ya sorunu söyle 🦉");
        i.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        try {
            startActivityForResult(i, REQ_SPEECH);
        } catch (Exception e) {
            callJs("window.onSpeechError&&onSpeechError('yok')");
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_OWNER) {
            callJs("window.onOwnerCheck&&onOwnerCheck(" + (resultCode == RESULT_OK) + ")");
            return;
        }
        if (requestCode == REQ_SAVE || requestCode == REQ_OPEN) {
            Uri u = resultCode == RESULT_OK && data != null ? data.getData() : null;
            if (requestCode == REQ_SAVE) finishBackup(u); else readBackup(u);
            return;
        }
        if (requestCode != REQ_SPEECH) return;
        java.util.ArrayList<String> r = data == null ? null : data.getStringArrayListExtra(android.speech.RecognizerIntent.EXTRA_RESULTS);
        if (resultCode == RESULT_OK && r != null && !r.isEmpty()) callJs("window.onSpeech&&onSpeech(" + org.json.JSONObject.quote(r.get(0)) + ")");
        else callJs("window.onSpeechError&&onSpeechError('iptal')");
    }

    // ---------- Veli şifresi unutulunca: telefonun ekran kilidiyle doğrulama ----------
    // Kilidi Android sorar; uygulama yalnızca "doğrulandı / doğrulanmadı" sonucunu öğrenir.
    private static final int REQ_OWNER = 79;

    private boolean canCheckOwner() {
        android.app.KeyguardManager km = getSystemService(android.app.KeyguardManager.class);
        return km != null && km.isDeviceSecure();
    }

    @SuppressWarnings("deprecation")
    private void checkOwner() {
        try {
            android.app.KeyguardManager km = getSystemService(android.app.KeyguardManager.class);
            Intent i = km == null ? null : km.createConfirmDeviceCredentialIntent("Puhu veli şifresi", "Şifreyi sıfırlamak için telefonun ekran kilidini aç");
            if (i != null) { startActivityForResult(i, REQ_OWNER); return; }
        } catch (Exception ignored) { }
        callJs("window.onOwnerCheck&&onOwnerCheck(false)");
    }

    // ---------- İlerleme yedeği: dosyanın yerini kullanıcı Android'in kendi penceresinde seçer (izin gerekmez) ----------
    private static final int REQ_SAVE = 80, REQ_OPEN = 81;
    private static final int BACKUP_MAX = 20 * 1024 * 1024;
    private String backupText = null;

    private void startBackup(String name, String text) {
        backupText = text;
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
        try { startActivityForResult(i, REQ_SAVE); }
        catch (Exception e) { backupText = null; callJs("window.onBackupSaved&&onBackupSaved('hata')"); }
    }

    private void finishBackup(Uri uri) {
        final String text = backupText;
        backupText = null;
        if (uri == null || text == null) { callJs("window.onBackupSaved&&onBackupSaved('" + (uri == null ? "iptal" : "hata") + "')"); return; }
        new Thread(() -> {
            boolean ok = false;
            try {
                byte[] b = text.getBytes(StandardCharsets.UTF_8);
                try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) { o.write(b); }
                ok = true;
                // Yazılanı geri oku: yarım kalmış yedek "kaydedildi" sayılmasın. (Bulut klasörü geri okutmayabilir; o zaman yazma sonucu geçerli.)
                try { ok = text.equals(readText(uri)); } catch (Exception ignored) { }
            } catch (Exception ignored) { }
            callJs("window.onBackupSaved&&onBackupSaved('" + (ok ? "tamam" : "hata") + "')");
        }).start();
    }

    private void openBackup() {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        try { startActivityForResult(i, REQ_OPEN); }
        catch (Exception e) { callJs("window.onBackupPicked&&onBackupPicked('hata')"); }
    }

    private void readBackup(Uri uri) {
        if (uri == null) { callJs("window.onBackupPicked&&onBackupPicked('iptal')"); return; }
        new Thread(() -> {
            String t = null;
            try { t = readText(uri); } catch (Exception ignored) { }
            callJs(t == null ? "window.onBackupPicked&&onBackupPicked('hata')"
                    : "window.onBackupPicked&&onBackupPicked('tamam'," + org.json.JSONObject.quote(t) + ")");
        }).start();
    }

    /** Dosyayı metin olarak okur; çok büyükse (yedek olamaz) hata verir. */
    private String readText(Uri uri) throws IOException {
        try (InputStream in = getContentResolver().openInputStream(uri)) {
            if (in == null) throw new IOException("açılamadı");
            java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
            byte[] b = new byte[16384];
            for (int n; (n = in.read(b)) > 0; ) {
                o.write(b, 0, n);
                if (o.size() > BACKUP_MAX) throw new IOException("çok büyük");
            }
            return new String(o.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), null);
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".ogg")) return "audio/ogg";
        if (p.endsWith(".wav")) return "audio/wav";
        return "application/octet-stream";
    }

    @SuppressWarnings("deprecation")
    private void setSystemBars(boolean show) {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            if (show) c.show(WindowInsets.Type.systemBars());
            else {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(show ? 0 :
                    View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    private void exitFullscreen() {
        if (fullView == null) return;
        ((FrameLayout) getWindow().getDecorView()).removeView(fullView);
        fullView = null;
        if (fullCb != null) { fullCb.onCustomViewHidden(); fullCb = null; }
        applyBoardFull(); // video tam ekran tahtadan açıldıysa tahtaya tam ekran dönülür
        applyDark(darkBars);
    }

    // Tahta tam ekranı: telefonun çubukları gizlenir, istenirse ekran yan çevrilir
    private boolean boardFull, boardWide;

    private void applyBoardFull() {
        setSystemBars(!boardFull);
        setRequestedOrientation(boardFull && boardWide ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        if (!boardFull) applyDark(darkBars);
    }

    private void pushInsets() {
        if (web == null) return;
        final String js = "document.documentElement.style.setProperty('--sat','" + insetTop + "px');"
                + "document.documentElement.style.setProperty('--sab','" + insetBottom + "px');"
                + "document.documentElement.style.setProperty('--sal','" + insetLeft + "px');"
                + "document.documentElement.style.setProperty('--sar','" + insetRight + "px');";
        web.post(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    private void handleBack() {
        if (fullView != null) { exitFullscreen(); return; }
        web.evaluateJavascript("(window.appBack && window.appBack()) ? 'y' : 'n'", v -> {
            if (v == null || !v.contains("y")) finish();
        });
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        handleBack();
    }

    // ---------- Güvenlik: yalnızca bilinen eğitim sitelerine izin ver ----------
    private HttpURLConnection openPdf(String url, String cookie) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android) Puhu/1.0");
        if (cookie != null) c.setRequestProperty("Cookie", cookie);
        c.setConnectTimeout(20000);
        c.setReadTimeout(60000);
        c.setInstanceFollowRedirects(true);
        return c;
    }

    private static final long MAX_PDF_BYTES = 160L * 1024 * 1024;

    /** Kitapçık/kitap indirilebilecek adresler: MEB, EBA ve okul siteleri (yalnızca https). */
    static boolean isPdfHostAllowed(String url) {
        try {
            Uri u = Uri.parse(url);
            if (!"https".equals(u.getScheme()) || u.getHost() == null) return false;
            String h = u.getHost().toLowerCase(Locale.ROOT);
            return h.equals("meb.gov.tr") || h.endsWith(".meb.gov.tr") || h.endsWith(".meb.k12.tr") || h.equals("eba.gov.tr") || h.endsWith(".eba.gov.tr")
                // Bazı okullar kitapçıklarını Google Drive ya da Yandex Disk'te paylaşıyor
                || h.equals("drive.google.com") || h.equals("drive.usercontent.google.com")
                // Özel okulların kendi sitelerindeki sınav kitapçıkları
                || h.equals("oss.abc.k12.tr") || h.equals("ozelkorfezim.com.tr")
                || h.equals("cloud-api.yandex.net") || h.equals("downloader.disk.yandex.ru") || h.endsWith(".storage.yandex.net");
        } catch (Exception e) { return false; }
    }

    /** Yandex Disk paylaşımında indirme adresi geçicidir: API'den o anki adresi alır. */
    static String resolveDownloadUrl(String url) throws IOException {
        if (!url.startsWith("https://cloud-api.yandex.net/")) return url;
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(20000);
        c.setReadTimeout(30000);
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            String body = new String(readAll(c.getInputStream()), StandardCharsets.UTF_8);
            String href = new org.json.JSONObject(body).optString("href", "");
            if (!isPdfHostAllowed(href)) throw new IOException("izinsiz adres");
            return href;
        } catch (org.json.JSONException e) {
            throw new IOException("yanıt okunamadı");
        } finally {
            c.disconnect();
        }
    }

    private static byte[] readAll(InputStream in) throws IOException {
        try (InputStream i = in; java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream()) {
            byte[] b = new byte[8192]; int n; long t = 0;
            while ((n = i.read(b)) > 0) { o.write(b, 0, n); if ((t += n) > 256 * 1024) throw new IOException("yanıt çok büyük"); }
            return o.toByteArray();
        }
    }

    /** Uygulama dışında (tarayıcıda) açılabilecek adresler. */
    static boolean isExternalAllowed(String url) {
        if (isPdfHostAllowed(url)) return true;
        try {
            Uri u = Uri.parse(url);
            if (!"https".equals(u.getScheme()) || u.getHost() == null) return false;
            String h = u.getHost().toLowerCase(Locale.ROOT);
            return h.equals("www.ozlemcankurt.com.tr") || h.equals("ozlemcankurt.com.tr") || h.equals("www.tudem.com") || h.equals("tudem.com") || h.equals("disk.yandex.com.tr");
        } catch (Exception e) { return false; }
    }

    private void openExternal(String url) {
        if (!isExternalAllowed(url)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (Exception e) {
            Toast.makeText(this, "Bağlantı açılamadı", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onPause() {
        visible = false;
        // Ekran kapanınca / uygulamadan çıkınca anlatım duraklar; dönünce kaldığı yerden sürer
        if (web != null) web.evaluateJavascript("window.onAppPause&&onAppPause()", null);
        if (tts != null) tts.stop();
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        visible = true;
        Reminder.clear(this);
        if (web != null) { web.onResume(); web.evaluateJavascript("window.onAppResume&&onAppResume()", null); }
        // Sayfa ilk kontrolü başlattıysa, uygulamaya her dönüşte indirilmiş güncelleme var mı bak
        if (updates != null) checkForUpdate();
    }

    // ---------- Uygulama içi güncelleme (Google Play) ----------
    // Yeni sürüm varsa Play'in güncelleme penceresi açılır (en fazla 2 günde bir sorar); kabul edilirse
    // güncelleme arka planda iner, uygulama kullanılmaya devam eder. İndirme bitince sayfaya haber verilir,
    // sayfa uygun bir anda (ana ekranda) "yeniden başlat" önerir. Play'den kurulmamışsa hiçbir şey olmaz.
    private static final int REQ_UPDATE = 78;
    private static final long UPDATE_ASK_EVERY = 2L * 24 * 60 * 60 * 1000;
    private com.google.android.play.core.appupdate.AppUpdateManager updates;
    private final com.google.android.play.core.install.InstallStateUpdatedListener updateListener = s -> {
        if (s.installStatus() == com.google.android.play.core.install.model.InstallStatus.DOWNLOADED)
            callJs("window.onUpdateReady&&onUpdateReady()");
    };

    private void checkForUpdate() {
        try {
            if (updates == null) {
                updates = com.google.android.play.core.appupdate.AppUpdateManagerFactory.create(this);
                updates.registerListener(updateListener);
            }
            updates.getAppUpdateInfo().addOnSuccessListener(info -> {
                if (info.installStatus() == com.google.android.play.core.install.model.InstallStatus.DOWNLOADED) {
                    callJs("window.onUpdateReady&&onUpdateReady()");
                    return;
                }
                int flexible = com.google.android.play.core.install.model.AppUpdateType.FLEXIBLE;
                if (info.updateAvailability() != com.google.android.play.core.install.model.UpdateAvailability.UPDATE_AVAILABLE
                        || !info.isUpdateTypeAllowed(flexible)) return;
                long now = System.currentTimeMillis();
                if (now - prefs.getLong("updateAsked", 0) < UPDATE_ASK_EVERY) return;
                prefs.edit().putLong("updateAsked", now).apply();
                try {
                    updates.startUpdateFlowForResult(info, this,
                            com.google.android.play.core.appupdate.AppUpdateOptions.newBuilder(flexible).build(), REQ_UPDATE);
                } catch (Exception ignored) { }
            });
        } catch (Exception ignored) { }
    }

    // ---------- Play'in puan ve yorum penceresi: ne zaman isteneceğine sayfa karar verir ----------
    // Play pencereyi gösterip göstermediğini ya da yorum yazılıp yazılmadığını bildirmez; yalnızca istek açılabildi mi bilinir.
    private void askReview() {
        try {
            com.google.android.play.core.review.ReviewManager m = com.google.android.play.core.review.ReviewManagerFactory.create(this);
            m.requestReviewFlow().addOnCompleteListener(t -> {
                if (!t.isSuccessful() || isFinishing()) { callJs("window.onReviewDone&&onReviewDone(false)"); return; }
                m.launchReviewFlow(this, t.getResult())
                        .addOnCompleteListener(r -> callJs("window.onReviewDone&&onReviewDone(true)"));
            });
        } catch (Exception e) { callJs("window.onReviewDone&&onReviewDone(false)"); }
    }

    /** Puhu'nun Play Store sayfasını Play uygulamasında açar. */
    private void openStorePage() {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.puhu.egitim")).setPackage("com.android.vending"));
        } catch (Exception e) { callJs("window.onStoreFail&&onStoreFail()"); }
    }

    @Override
    protected void onDestroy() {
        if (updates != null) updates.unregisterListener(updateListener);
        if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
        synchronized (renderLock) { closeRenderer(); }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    private void callJs(final String js) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    // --- Gerektiğinde sayfa çizimi: açık PdfRenderer'ı tek tek kullan (thread güvenliği için kilitli)
    private final Object renderLock = new Object();
    private String openId = null;
    private ParcelFileDescriptor openFd = null;
    private PdfRenderer openRenderer = null;

    private void renderPage(String id, int pageNo, File outFile) throws IOException {
        if (!id.matches("[a-zA-Z0-9_-]{1,80}")) throw new IOException("id");
        synchronized (renderLock) {
            if (outFile.exists()) return;
            File pdf = new File(new File(new File(getCacheDir(), "pdf"), id), "doc.pdf");
            if (!pdf.exists()) throw new IOException("pdf yok");
            if (!id.equals(openId)) {
                closeRenderer();
                openFd = ParcelFileDescriptor.open(pdf, ParcelFileDescriptor.MODE_READ_ONLY);
                openRenderer = new PdfRenderer(openFd);
                openId = id;
            }
            int i = pageNo - 1;
            if (i < 0 || i >= openRenderer.getPageCount()) throw new IOException("sayfa");
            try (PdfRenderer.Page p = openRenderer.openPage(i)) {
                int w = 1800; // büyütünce de net okunsun
                int h = Math.max(1, Math.round((float) p.getHeight() / p.getWidth() * w));
                Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                b.eraseColor(Color.WHITE);
                p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                File tmp = new File(outFile.getPath() + ".tmp");
                try (FileOutputStream o = new FileOutputStream(tmp)) {
                    b.compress(Bitmap.CompressFormat.JPEG, 82, o);
                }
                b.recycle();
                //noinspection ResultOfMethodCallIgnored
                tmp.renameTo(outFile);
            }
        }
    }

    private void closeRenderer() {
        try { if (openRenderer != null) openRenderer.close(); } catch (Exception ignored) { }
        try { if (openFd != null) openFd.close(); } catch (Exception ignored) { }
        openRenderer = null; openFd = null; openId = null;
    }

    // PDF'i indirir, sayfa sayısını ve sayfa oranını bildirir. Sayfalar açıldıkça çizilir.
    private void renderPdf(final String id, final String url) {
        File dir = new File(new File(getCacheDir(), "pdf"), id);
        File countFile = new File(dir, "count.txt");
        File pdf = new File(dir, "doc.pdf");
        try {
            if (countFile.exists() && (pdf.exists() || new File(dir, "1.jpg").exists())) {
                String[] v = new String(Files.readAllBytes(countFile.toPath()), StandardCharsets.UTF_8).trim().split(",");
                callJs("window.onPdfReady&&onPdfReady('" + id + "'," + v[0] + "," + (v.length > 1 ? v[1] : "1414") + ")");
                return;
            }
            if (!dir.exists() && !dir.mkdirs()) throw new IOException("klasör");
            File part = new File(dir, "doc.pdf.part");

            String dl = resolveDownloadUrl(url);
            HttpURLConnection c = openPdf(dl, null);
            int code = c.getResponseCode();
            // Bazı okul siteleri ilk istekte çerez isteyen kısa bir kontrol sayfası döndürür; çerezle bir kez daha denenir
            String ct = c.getContentType();
            if (code == 200 && ct != null && ct.contains("html")) {
                String body;
                try (InputStream in = c.getInputStream()) { byte[] b = new byte[4096]; int n0 = in.read(b); body = n0 > 0 ? new String(b, 0, n0, StandardCharsets.UTF_8) : ""; }
                c.disconnect();
                java.util.regex.Matcher m = java.util.regex.Pattern.compile("document\\.cookie=\"([A-Za-z0-9_-]+=[A-Za-z0-9]+)").matcher(body);
                if (!m.find()) throw new IOException("kitapçık yerine sayfa geldi");
                c = openPdf(dl, m.group(1));
                code = c.getResponseCode();
            }
            if (code != 200) throw new IOException("HTTP " + code);
            // Yönlendirme sonrası adres de izinli olmalı
            if (!isPdfHostAllowed(c.getURL().toString())) throw new IOException("izinsiz adres");
            long total = c.getContentLengthLong(), got = 0;
            if (total > MAX_PDF_BYTES) throw new IOException("dosya çok büyük");
            int lastPct = -1;
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(part)) {
                byte[] buf = new byte[64 * 1024];
                int r;
                while ((r = in.read(buf)) > 0) {
                    out.write(buf, 0, r);
                    got += r;
                    if (got > MAX_PDF_BYTES) throw new IOException("dosya çok büyük");
                    int pct = total > 0 ? (int) (got * 100 / total) : -1;
                    if (pct != lastPct && pct % 5 == 0) {
                        lastPct = pct;
                        callJs("window.onPdfProgress&&onPdfProgress('" + id + "','indir'," + pct + ")");
                    }
                }
            } finally {
                c.disconnect();
            }

            //noinspection ResultOfMethodCallIgnored
            pdf.delete();
            if (!part.renameTo(pdf)) throw new IOException("taşıma");
            int n, ratio;
            synchronized (renderLock) {
                if (id.equals(openId)) closeRenderer();
                try (ParcelFileDescriptor fd = ParcelFileDescriptor.open(pdf, ParcelFileDescriptor.MODE_READ_ONLY);
                     PdfRenderer renderer = new PdfRenderer(fd)) {
                    n = renderer.getPageCount();
                    try (PdfRenderer.Page p = renderer.openPage(0)) {
                        ratio = Math.round((float) p.getHeight() / p.getWidth() * 1000);
                    }
                }
            }
            Files.write(countFile.toPath(), (n + "," + ratio).getBytes(StandardCharsets.UTF_8));
            callJs("window.onPdfReady&&onPdfReady('" + id + "'," + n + "," + ratio + ")");
        } catch (Throwable e) {
            callJs("window.onPdfError&&onPdfError('" + id + "')");
        }
    }

    public class Bridge {
        @JavascriptInterface
        public void setDark(boolean dark) {
            prefs.edit().putBoolean("dark", dark).apply();
            runOnUiThread(() -> applyDark(dark));
        }

        @JavascriptInterface
        public void checkUpdate() {
            runOnUiThread(MainActivity.this::checkForUpdate);
        }

        @JavascriptInterface
        public void completeUpdate() {
            // İndirilen güncellemeyi kurar ve uygulamayı yeniden başlatır (kayıtlar silinmez)
            runOnUiThread(() -> { if (updates != null) updates.completeUpdate(); });
        }

        @JavascriptInterface
        public void preparePdf(String id, String url) {
            if (id == null || !id.matches("[a-zA-Z0-9_-]{1,80}") || url == null || !isPdfHostAllowed(url)) {
                callJs("window.onPdfError&&onPdfError('" + (id == null ? "" : id.replaceAll("[^a-zA-Z0-9_-]", "")) + "')");
                return;
            }
            new Thread(() -> renderPdf(id, url)).start();
        }

        @JavascriptInterface
        public boolean canRenderPdf() {
            return true;
        }

        @JavascriptInterface
        public void speak(String text) {
            speakChunks(text);
        }

        @JavascriptInterface
        public void setRate(String rate) {
            try {
                float r = Math.max(0.6f, Math.min(1.4f, Float.parseFloat(rate)));
                speechRate = r; prefs.edit().putFloat("rate", r).apply();
                if (tts != null) tts.setSpeechRate(r);
            } catch (Exception ignored) { }
        }

        @JavascriptInterface
        public String voices() {
            return tts == null ? "[]" : voicesJson();
        }

        @JavascriptInterface
        public void setVoice(String name) {
            if (name == null) return;
            prefs.edit().putString("voice", name).apply();
            if (tts != null) pickVoice(name);
        }

        @JavascriptInterface
        public boolean canListen() {
            return MainActivity.this.canListen();
        }

        @JavascriptInterface
        public void listen() {
            runOnUiThread(MainActivity.this::startListening);
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public boolean canCheckOwner() {
            return MainActivity.this.canCheckOwner();
        }

        @JavascriptInterface
        public void checkOwner() {
            runOnUiThread(MainActivity.this::checkOwner);
        }

        @JavascriptInterface
        public void askReview() {
            runOnUiThread(MainActivity.this::askReview);
        }

        @JavascriptInterface
        public void openStorePage() {
            runOnUiThread(MainActivity.this::openStorePage);
        }

        @JavascriptInterface
        public void saveFile(String name, String text) {
            if (name == null || text == null || !name.matches("[A-Za-z0-9._-]{1,60}")) return;
            runOnUiThread(() -> startBackup(name, text));
        }

        @JavascriptInterface
        public void pickFile() {
            runOnUiThread(MainActivity.this::openBackup);
        }

        @JavascriptInterface
        public boolean ttsOk() {
            return ttsReady;
        }

        /** Ders anlatılırken ekran kendiliğinden kapanmasın (video izler gibi). */
        @JavascriptInterface
        public void keepAwake(final boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        /** Tahtayı tam ekran yapar ya da eski hâline döndürür (js/anlat.js). */
        @JavascriptInterface
        public void boardFull(final boolean on, final boolean wide) {
            runOnUiThread(() -> { boardFull = on; boardWide = wide; if (fullView == null) applyBoardFull(); });
        }

        /** Günlük hatırlatıcının saati ("17:00", boşsa kapalı) ve bugünkü planın özeti (js/hatirla.js). */
        @JavascriptInterface
        public void reminderSet(String time, String day, int done, int total, String last, int streak) {
            Reminder.set(getApplicationContext(), time, day, done, total, last, streak);
        }

        @JavascriptInterface
        public boolean notifAllowed() { return Reminder.allowed(getApplicationContext()); }

        /** Android 13+ bildirim iznini sorar; sonuç onNotifPerm ile döner. Daha önce kalıcı reddedildiyse pencere açılmadan "hayır" döner. */
        @JavascriptInterface
        public void askNotif() {
            runOnUiThread(() -> {
                if (Reminder.hasPermission(MainActivity.this)) callJs("window.onNotifPerm&&onNotifPerm(" + Reminder.allowed(MainActivity.this) + ")");
                else if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
            });
        }

        /** Telefonun bu uygulamaya ait bildirim ayarları. */
        @JavascriptInterface
        public void openNotifSettings() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, getPackageName()));
                } catch (Exception e) { Toast.makeText(MainActivity.this, "Telefon ayarları açılamadı", Toast.LENGTH_SHORT).show(); }
            });
        }

        /** Görüş bildirimi: velinin e-posta uygulaması hazır metinle açılır, göndermek ona kalır (js/gorus.js). */
        @JavascriptInterface
        public void sendFeedback(String subject, String body) {
            if (subject == null || body == null || subject.length() > 200 || body.length() > 3000) return;
            String v = "";
            try { v = getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception ignored) { }
            final String text = body + " " + v + " · Android " + Build.VERSION.RELEASE;
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:"))
                            .putExtra(Intent.EXTRA_EMAIL, new String[]{FEEDBACK_MAIL})
                            .putExtra(Intent.EXTRA_SUBJECT, subject).putExtra(Intent.EXTRA_TEXT, text));
                } catch (Exception e) {
                    // E-posta uygulaması yoksa metin panoya alınır
                    android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    cm.setPrimaryClip(android.content.ClipData.newPlainText("Puhu", FEEDBACK_MAIL + "\n" + subject + "\n\n" + text));
                    Toast.makeText(MainActivity.this, "E-posta uygulaması bulunamadı, metin kopyalandı", Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && isExternalAllowed(url)) runOnUiThread(() -> openExternal(url));
        }
    }
}
