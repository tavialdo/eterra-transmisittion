package py.tavialdo.nanduti;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** Muestra la app (assets/www) dentro de un WebView y la conecta con el teléfono. */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String INICIO = "https://" + HOST + "/index.html";
    static final int PEDIR_AVISOS = 7;

    WebView web;
    Puente puente;
    private String rutaPendiente;
    private boolean cargada;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Avisos.crearCanal(this);
        FrameLayout raiz = new FrameLayout(this);
        raiz.setBackgroundColor(getColor(R.color.fondo));
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.fondo));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        raiz.addView(web, new FrameLayout.LayoutParams(-1, -1));
        raiz.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
            return in.consumeSystemWindowInsets();
        });
        setContentView(raiz);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        puente = new Puente(this);
        web.addJavascriptInterface(puente, "Nativo");
        web.setWebViewClient(new Cliente());
        rutaPendiente = getIntent().getStringExtra("ruta");
        web.loadUrl(INICIO);
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String r = i.getStringExtra("ruta");
        if (r == null) return;
        if (cargada) irA(r); else rutaPendiente = r;
    }

    private void irA(String r) {
        js("window.__ruta&&window.__ruta(" + org.json.JSONObject.quote(r) + ")");
    }

    void js(String codigo) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(codigo, null); });
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__atras?window.__atras():false", r -> {
            if (!"true".equals(r)) moveTaskToBack(true);
        });
    }

    @Override
    public void onRequestPermissionsResult(int cod, String[] p, int[] r) {
        if (cod == PEDIR_AVISOS) {
            boolean ok = r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED;
            if (ok) Avisos.programarTodo(this);
            js("window.__permiso&&window.__permiso(" + ok + ")");
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        js("window.__pausa&&window.__pausa()");
        puente.callar();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (cargada) js("window.__vuelve&&window.__vuelve()");
    }

    @Override
    protected void onDestroy() {
        puente.cerrar();
        web.destroy();
        web = null;
        super.onDestroy();
    }

    private class Cliente extends WebViewClient {
        private final Map<String, String> tipos = new HashMap<>();

        Cliente() {
            tipos.put("html", "text/html"); tipos.put("js", "text/javascript"); tipos.put("css", "text/css");
            tipos.put("json", "application/json"); tipos.put("svg", "image/svg+xml"); tipos.put("webp", "image/webp");
            tipos.put("png", "image/png"); tipos.put("jpg", "image/jpeg"); tipos.put("woff2", "font/woff2");
            tipos.put("mp4", "video/mp4");
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
            if (!HOST.equals(q.getUrl().getHost())) return null;
            String ruta = q.getUrl().getPath();
            if (ruta == null || ruta.equals("/")) ruta = "/index.html";
            String ext = ruta.substring(ruta.lastIndexOf('.') + 1);
            String tipo = tipos.containsKey(ext) ? tipos.get(ext) : "application/octet-stream";
            boolean texto = tipo.startsWith("text") || tipo.endsWith("json") || tipo.endsWith("xml");
            try {
                InputStream in = getAssets().open("www" + ruta);
                return new WebResourceResponse(tipo, texto ? "utf-8" : null, in);
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "No encontrado", null, null);
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
            if (HOST.equals(q.getUrl().getHost())) return false;
            puente.abrir(q.getUrl().toString());
            return true;
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            cargada = true;
            if (rutaPendiente != null) { irA(rutaPendiente); rutaPendiente = null; }
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            recreate();
            return true;
        }
    }
}
