package py.tavialdo.nanduti;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.Locale;

/** Funciones del teléfono que la app web puede usar: voz, avisos, vibración y enlaces. */
public class Puente {
    private final MainActivity act;
    private TextToSpeech tts;
    private volatile boolean vozLista;

    Puente(MainActivity a) {
        act = a;
        tts = new TextToSpeech(a, estado -> {
            if (estado != TextToSpeech.SUCCESS) return;
            String[] paises = {"PY", "AR", "MX", "US", "ES"};
            for (String p : paises) {
                Locale l = new Locale("es", p);
                if (tts.isLanguageAvailable(l) >= TextToSpeech.LANG_COUNTRY_AVAILABLE) { tts.setLanguage(l); vozLista = true; break; }
            }
            if (!vozLista && tts.isLanguageAvailable(new Locale("es")) >= TextToSpeech.LANG_AVAILABLE) {
                tts.setLanguage(new Locale("es")); vozLista = true;
            }
            act.js("window.__vozLista&&window.__vozLista(" + vozLista + ")");
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { evento(id, "inicio", 0); }
            @Override public void onDone(String id) { evento(id, "fin", 0); }
            @Override public void onError(String id) { evento(id, "error", 0); }
            @Override public void onRangeStart(String id, int ini, int fin, int marco) { evento(id, "palabra", ini); }
        });
    }

    private void evento(String id, String tipo, int pos) {
        act.js("window.__voz&&window.__voz(" + JSONObject.quote(id) + ",'" + tipo + "'," + pos + ")");
    }

    void cerrar() { if (tts != null) { tts.stop(); tts.shutdown(); } }

    @JavascriptInterface public boolean vozDisponible() { return vozLista; }

    @JavascriptInterface public void hablar(String texto, String id, float ritmo) {
        if (!vozLista) { evento(id, "error", 0); return; }
        tts.setSpeechRate(ritmo);
        tts.speak(texto, TextToSpeech.QUEUE_FLUSH, null, id);
    }

    @JavascriptInterface public void callar() { if (vozLista) tts.stop(); }

    @JavascriptInterface public void vibrar(int ms) {
        Vibrator v = act.getSystemService(Vibrator.class);
        if (v != null && v.hasVibrator()) v.vibrate(VibrationEffect.createOneShot(Math.max(1, Math.min(ms, 400)), VibrationEffect.DEFAULT_AMPLITUDE));
    }

    @JavascriptInterface public void pantallaEncendida(boolean si) {
        act.runOnUiThread(() -> {
            if (si) act.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else act.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
    }

    @JavascriptInterface public String estadoAvisos() throws JSONException {
        NotificationManager nm = act.getSystemService(NotificationManager.class);
        AlarmManager am = act.getSystemService(AlarmManager.class);
        JSONObject o = new JSONObject();
        o.put("permiso", nm.areNotificationsEnabled());
        o.put("exactas", Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms());
        o.put("config", new JSONObject(Avisos.prefs(act).getString("config", "{}")));
        return o.toString();
    }

    @JavascriptInterface public void pedirPermiso() {
        act.runOnUiThread(() -> {
            NotificationManager nm = act.getSystemService(NotificationManager.class);
            if (nm.areNotificationsEnabled()) { Avisos.programarTodo(act); act.js("window.__permiso&&window.__permiso(true)"); return; }
            SharedPreferences p = Avisos.prefs(act);
            boolean yaPedido = p.getBoolean("pedido", false);
            if (Build.VERSION.SDK_INT >= 33 && (!yaPedido || act.shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS))) {
                p.edit().putBoolean("pedido", true).apply();
                act.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, MainActivity.PEDIR_AVISOS);
            } else {
                act.startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, act.getPackageName()));
            }
        });
    }

    /** config: {"inicio":"2026-12-17","manana":"06:15","mediodia":"12:30","noche":"20:30"}; una hora vacía apaga ese aviso. */
    @JavascriptInterface public void guardarAvisos(String json) throws JSONException {
        new JSONObject(json);
        Avisos.prefs(act).edit().putString("config", json).apply();
        Avisos.programarTodo(act);
    }

    @JavascriptInterface public void probarAviso(String tipo) { Avisos.mostrar(act, tipo); }

    @JavascriptInterface public void marcarEstudio(String fecha) { Avisos.prefs(act).edit().putString("ultimo", fecha).apply(); }

    /** Respuestas dadas desde las notificaciones; se entregan una sola vez. */
    @JavascriptInterface public String tomarRespuestas() {
        SharedPreferences p = Avisos.prefs(act);
        String r = p.getString("respuestas", "[]");
        p.edit().remove("respuestas").apply();
        try { new JSONArray(r); return r; } catch (JSONException e) { return "[]"; }
    }

    @JavascriptInterface public void abrir(String url) {
        Uri u = Uri.parse(url);
        String h = u.getHost();
        if (!"https".equals(u.getScheme()) || h == null) return;
        if (!(h.endsWith("youtube.com") || h.equals("github.com") || h.equals("claude.ai"))) return;
        act.runOnUiThread(() -> {
            try { act.startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
            catch (android.content.ActivityNotFoundException e) { act.js("window.__sinApp&&window.__sinApp()"); }
        });
    }

    @JavascriptInterface public String version() { return "1.0"; }
}
