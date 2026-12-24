package mx.home.consultorio;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.util.Base64;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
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
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;

public class MainActivity extends Activity {
    // Origen https ficticio: contexto seguro y localStorage estable. Nunca sale a la red:
    // shouldInterceptRequest responde todo desde assets/www (y la app no tiene permiso INTERNET).
    static final String HOST = "consultorio.local";
    static final String BASE = "https://" + HOST + "/";
    static final int REQ_ARCHIVO = 7;
    static final String REPO = "andrwvaz2/consultorio-doctor";
    static final String API = "https://api.github.com/repos/" + REPO + "/releases/latest";
    static final String PAGINA = "https://github.com/" + REPO + "/";

    private WebView web;
    private Camara camara;
    private ValueCallback<Uri[]> chooser;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        camara = new Camara(this, web);
        web.addJavascriptInterface(camara, "DoctorCam"); // cámara nativa (Rayos X y logo)
        web.addJavascriptInterface(new Puente(), "Consultorio");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", null, null);
                String p = u.getPath();
                if (p == null || p.equals("/")) p = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + p.replace("..", ""));
                    return new WebResourceResponse(mime(p), "utf-8", in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !HOST.equals(r.getUrl().getHost());
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser = cb;
                try { startActivityForResult(p.createIntent(), REQ_ARCHIVO); }
                catch (Exception e) { chooser = null; cb.onReceiveValue(null); return false; }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl(BASE);
        buscaVersion();
    }

    // Única salida a la red de la app: GET anónimo al último release, como máximo 1 vez al día; cualquier fallo se ignora en silencio.
    private void buscaVersion() {
        SharedPreferences sp = getSharedPreferences("version", MODE_PRIVATE);
        long ahora = System.currentTimeMillis();
        if (ahora - sp.getLong("intento", 0) < 24L * 3600 * 1000) return;
        sp.edit().putLong("intento", ahora).apply();
        new Thread(() -> {
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(API).openConnection();
                c.setConnectTimeout(8000);
                c.setReadTimeout(8000);
                c.setRequestProperty("Accept", "application/vnd.github+json");
                c.setRequestProperty("User-Agent", "Consultorio-Android");
                if (c.getResponseCode() != 200) return;
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                try (InputStream in = c.getInputStream()) {
                    byte[] b = new byte[4096]; int n;
                    while ((n = in.read(b)) > 0 && o.size() < 300000) o.write(b, 0, n);
                }
                JSONObject r = new JSONObject(o.toString("UTF-8"));
                String tag = r.getString("tag_name");
                if (tag.length() > 40) return;
                sp.edit().putString("tag", tag).apply();
                runOnUiThread(() -> web.evaluateJavascript("window.hayVersion&&hayVersion(" + JSONObject.quote(tag) + "," + JSONObject.quote(PAGINA + "releases/latest") + ")", null));
            } catch (Exception e) { /* sin red o respuesta rara: no pasa nada */ }
        }).start();
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".gif")) return "image/gif";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".ttf")) return "font/ttf";
        return "application/octet-stream";
    }

    class Puente {
        @JavascriptInterface public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }
        // Último tag conocido (de una consulta anterior), para mostrar el aviso sin red.
        @JavascriptInterface public String novedad() {
            String t = getSharedPreferences("version", MODE_PRIVATE).getString("tag", null);
            return t == null ? "" : new JSONArray().put(t).put(PAGINA + "releases/latest").toString();
        }
        @JavascriptInterface public void abrir(String url) {
            if (url == null || !(url.startsWith(PAGINA) || url.equals("https://ko-fi.com/andrwv"))) return; // solo la página del proyecto y el Ko-fi (ambos tras el PIN)
            runOnUiThread(() -> { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { } });
        }
        @JavascriptInterface public void compartir(String b64, String nombre, String mime) {
            try {
                File dir = new File(getCacheDir(), "share");
                dir.mkdirs();
                for (File o : dir.listFiles()) o.delete(); // solo queda el último
                String limpio = nombre.replaceAll("[^A-Za-z0-9._-]", "_");
                File f = new File(dir, limpio);
                try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(b64, Base64.DEFAULT)); }
                Uri u = Uri.parse("content://mx.home.consultorio.files/" + limpio);
                Intent i = new Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, u)
                        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri(limpio, u));
                runOnUiThread(() -> startActivity(Intent.createChooser(i, "Compartir").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)));
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "No pude compartir el archivo", Toast.LENGTH_LONG).show());
            }
        }
        @JavascriptInterface public void imprimir() {
            runOnUiThread(() -> {
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                pm.print("Receta", web.createPrintDocumentAdapter("Receta"), new PrintAttributes.Builder().build());
            });
        }
    }

    @Override protected void onActivityResult(int req, int res, Intent d) {
        super.onActivityResult(req, res, d);
        if (req == REQ_ARCHIVO && chooser != null) {
            chooser.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, d));
            chooser = null;
        }
    }

    @Override public void onWindowFocusChanged(boolean f) {
        super.onWindowFocusChanged(f);
        if (f) {
            WindowInsetsController c = getWindow().getInsetsController();
            c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        }
    }

    @Override public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        if (code == Camara.REQ) camara.permiso(res.length > 0 && res[0] == android.content.pm.PackageManager.PERMISSION_GRANTED);
    }
    @Override protected void onPause() { super.onPause(); camara.pausa(); }
    @Override protected void onResume() { super.onResume(); camara.reanuda(); }

    @Override public void onBackPressed() { // la web decide: vuelve de pantalla o devuelve false para salir
        web.evaluateJavascript("window.atras&&window.atras()", r -> { if (!"true".equals(r)) super.onBackPressed(); });
    }
}
