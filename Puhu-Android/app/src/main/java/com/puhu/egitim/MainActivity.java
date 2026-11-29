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
    private int insetTop = 0, insetBottom = 0;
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
                    try {
                        File f = new File(new File(getCacheDir(), "pdf"), path.substring("/pdfcache/".length()));
                        return new WebResourceResponse("image/jpeg", null, new FileInputStream(f));
                    } catch (IOException e) {
                        return notFound();
                    }
                }
                try {
                    InputStream in = getAssets().open("www" + path);
                    WebResourceResponse r = new WebResourceResponse(mime(path), "utf-8", in);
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
                openExternal(u.toString()); // okul PDF'leri vb.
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
            web.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                float d = getResources().getDisplayMetrics().density;
                insetTop = Math.round(b.top / d);
                insetBottom = Math.round(b.bottom / d);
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

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS && tts != null) {
                int r = tts.setLanguage(new Locale("tr", "TR"));
                ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
                tts.setSpeechRate(0.9f);
            }
        });

        web.loadUrl(START);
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
        setSystemBars(true);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
    }

    private void pushInsets() {
        if (web == null) return;
        final String js = "document.documentElement.style.setProperty('--sat','" + insetTop + "px');"
                + "document.documentElement.style.setProperty('--sab','" + insetBottom + "px');";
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

    private void openExternal(String url) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (Exception e) {
            Toast.makeText(this, "Bağlantı açılamadı", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onPause() {
        if (tts != null) tts.stop();
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    private void callJs(final String js) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    // Okulun resmî PDF kitapçığını indirir ve sayfalarını uygulama içinde gösterilecek görüntülere çevirir.
    private void renderPdf(final String id, final String url) {
        File dir = new File(new File(getCacheDir(), "pdf"), id);
        File countFile = new File(dir, "count.txt");
        try {
            if (countFile.exists()) {
                int n = Integer.parseInt(new String(Files.readAllBytes(countFile.toPath()), StandardCharsets.UTF_8).trim());
                callJs("window.onPdfReady&&onPdfReady('" + id + "'," + n + ")");
                return;
            }
            if (!dir.exists() && !dir.mkdirs()) throw new IOException("klasör");
            File pdf = new File(dir, "doc.pdf");

            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android) Puhu/1.0");
            c.setConnectTimeout(20000);
            c.setReadTimeout(60000);
            c.setInstanceFollowRedirects(true);
            int code = c.getResponseCode();
            if (code != 200) throw new IOException("HTTP " + code);
            long total = c.getContentLengthLong(), got = 0;
            int lastPct = -1;
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(pdf)) {
                byte[] buf = new byte[64 * 1024];
                int r;
                while ((r = in.read(buf)) > 0) {
                    out.write(buf, 0, r);
                    got += r;
                    int pct = total > 0 ? (int) (got * 100 / total) : -1;
                    if (pct != lastPct && pct % 5 == 0) {
                        lastPct = pct;
                        callJs("window.onPdfProgress&&onPdfProgress('" + id + "','indir'," + pct + ")");
                    }
                }
            } finally {
                c.disconnect();
            }

            try (ParcelFileDescriptor fd = ParcelFileDescriptor.open(pdf, ParcelFileDescriptor.MODE_READ_ONLY);
                 PdfRenderer renderer = new PdfRenderer(fd)) {
                int n = renderer.getPageCount();
                for (int i = 0; i < n; i++) {
                    try (PdfRenderer.Page p = renderer.openPage(i)) {
                        int w = 1240;
                        int h = Math.max(1, Math.round((float) p.getHeight() / p.getWidth() * w));
                        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                        b.eraseColor(Color.WHITE);
                        p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                        try (FileOutputStream o = new FileOutputStream(new File(dir, (i + 1) + ".jpg"))) {
                            b.compress(Bitmap.CompressFormat.JPEG, 82, o);
                        }
                        b.recycle();
                    }
                    callJs("window.onPdfProgress&&onPdfProgress('" + id + "','sayfa'," + ((i + 1) * 100 / n) + ")");
                }
                Files.write(countFile.toPath(), String.valueOf(n).getBytes(StandardCharsets.UTF_8));
                //noinspection ResultOfMethodCallIgnored
                pdf.delete();
                callJs("window.onPdfReady&&onPdfReady('" + id + "'," + n + ")");
            }
        } catch (Throwable e) {
            callJs("window.onPdfError&&onPdfError('" + id + "')");
        }
    }

    public class Bridge {
        @JavascriptInterface
        public void preparePdf(String id, String url) {
            if (id == null || !id.matches("[a-zA-Z0-9_-]{1,80}") || url == null || !url.startsWith("https://")) {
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
            if (tts != null) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "ab4");
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public boolean ttsOk() {
            return ttsReady;
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && url.startsWith("https://")) runOnUiThread(() -> openExternal(url));
        }
    }
}
