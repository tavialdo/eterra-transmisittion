package py.tavialdo.nanduti;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.temporal.ChronoUnit;

/** Programa y muestra los tres avisos diarios. Todo ocurre en el teléfono, sin servidor. */
final class Avisos {
    static final String CANAL = "estudio";
    static final String[] TIPOS = {"manana", "mediodia", "noche"};

    private Avisos() {}

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("avisos", Context.MODE_PRIVATE); }

    static void crearCanal(Context c) {
        NotificationChannel ch = new NotificationChannel(CANAL, "Estudio diario", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("Lección de la mañana, pregunta del mediodía y cierre de la noche");
        ch.enableLights(true);
        ch.setLightColor(0xFFFFC531);
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    static JSONObject config(Context c) {
        try { return new JSONObject(prefs(c).getString("config", "{}")); } catch (JSONException e) { return new JSONObject(); }
    }

    static void programarTodo(Context c) { for (String t : TIPOS) programar(c, t); }

    static void programar(Context c, String tipo) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        PendingIntent pi = PendingIntent.getBroadcast(c, codigo(tipo),
                new Intent(c, AlarmaReceiver.class).setAction("aviso").putExtra("tipo", tipo),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        String hora = config(c).optString(tipo, "");
        if (hora.isEmpty()) return;
        LocalTime t;
        try { t = LocalTime.parse(hora); } catch (Exception e) { return; }
        ZonedDateTime ahora = ZonedDateTime.now();
        ZonedDateTime prox = ahora.toLocalDate().atTime(t).atZone(ZoneId.systemDefault());
        if (!prox.isAfter(ahora)) prox = ahora.toLocalDate().plusDays(1).atTime(t).atZone(ZoneId.systemDefault());
        long ms = prox.toInstant().toEpochMilli();
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, ms, pi);
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, ms, pi);
    }

    private static int codigo(String tipo) {
        for (int i = 0; i < TIPOS.length; i++) if (TIPOS[i].equals(tipo)) return i + 1;
        return 9;
    }

    static JSONObject contenido(Context c) throws IOException, JSONException {
        try (InputStream in = c.getAssets().open("www/avisos.json")) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            int n;
            while ((n = in.read(b)) > 0) o.write(b, 0, n);
            return new JSONObject(o.toString("UTF-8"));
        }
    }

    private static Bitmap imagen(Context c, String nombre) {
        try (InputStream in = c.getAssets().open("www/img/" + nombre)) { return BitmapFactory.decodeStream(in); } catch (IOException e) { return null; }
    }

    private static PendingIntent abrir(Context c, String ruta, int cod) {
        Intent i = new Intent(c, MainActivity.class).putExtra("ruta", ruta).setAction("ruta:" + ruta)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, cod, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static Notification.Builder base(Context c) {
        return new Notification.Builder(c, CANAL).setSmallIcon(R.drawable.ic_aviso).setColor(0xFF0F7F73)
                .setAutoCancel(true).setCategory(Notification.CATEGORY_REMINDER).setShowWhen(true);
    }

    static void mostrar(Context c, String tipo) {
        crearCanal(c);
        try {
            JSONObject todo = contenido(c);
            LocalDate hoy = LocalDate.now();
            long dia = 0;
            try { dia = ChronoUnit.DAYS.between(LocalDate.parse(config(c).optString("inicio", hoy.toString())), hoy); } catch (Exception ignored) { }
            if (tipo.equals("manana")) manana(c, todo, dia);
            else if (tipo.equals("mediodia")) pregunta(c, todo, prefs(c).getInt("sigPregunta", 0));
            else noche(c, todo, hoy);
        } catch (IOException | JSONException e) {
            android.util.Log.e("Nanduti", "No se pudo armar el aviso", e);
        }
    }

    private static void manana(Context c, JSONObject todo, long dia) throws JSONException {
        JSONArray dias = todo.getJSONArray("dias");
        boolean repaso = dia >= dias.length();
        int i = (int) Math.floorMod(Math.max(0, dia), (long) dias.length());
        JSONObject d = dias.getJSONObject(i);
        String titulo = (repaso ? "Repaso · " : "Día " + (i + 1) + " · ") + d.getString("t");
        Bitmap b = imagen(c, d.getString("img"));
        Notification.Builder n = base(c).setContentTitle(titulo).setContentText(d.getString("o"))
                .setContentIntent(abrir(c, "dia/" + i, 21))
                .addAction(new Notification.Action.Builder((Icon) null, "Ver video", abrir(c, "cine/" + d.getString("ep"), 22)).build())
                .addAction(new Notification.Action.Builder((Icon) null, "Abrir lección", abrir(c, "dia/" + i, 23)).build());
        if (b != null) n.setLargeIcon(b).setStyle(new Notification.BigPictureStyle().bigPicture(b).bigLargeIcon((Bitmap) null).setSummaryText(d.getString("o")));
        lanzar(c, 1, n);
    }

    static void pregunta(Context c, JSONObject todo, int idx) throws JSONException {
        JSONArray ps = todo.getJSONArray("preguntas");
        int i = Math.floorMod(idx, ps.length());
        prefs(c).edit().putInt("sigPregunta", i + 1).apply();
        JSONObject p = ps.getJSONObject(i);
        Notification.Builder n = base(c).setContentTitle("Pregunta relámpago").setContentText(p.getString("q"))
                .setStyle(new Notification.BigTextStyle().bigText(p.getString("q") + "\n\nRespondé acá mismo:"))
                .setContentIntent(abrir(c, "entrenar", 24));
        JSONArray ops = p.getJSONArray("ops");
        for (int k = 0; k < ops.length() && k < 3; k++) {
            Intent r = new Intent(c, AlarmaReceiver.class).setAction("responder:" + i + ":" + k).putExtra("i", i).putExtra("k", k);
            n.addAction(new Notification.Action.Builder((Icon) null, ops.getString(k),
                    PendingIntent.getBroadcast(c, 100 + i * 4 + k, r, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).build());
        }
        lanzar(c, 2, n);
    }

    static void responder(Context c, int i, int k) {
        try {
            JSONObject todo = contenido(c);
            JSONObject p = todo.getJSONArray("preguntas").getJSONObject(i);
            boolean ok = p.getInt("c") == k;
            SharedPreferences sp = prefs(c);
            JSONArray r = new JSONArray(sp.getString("respuestas", "[]"));
            r.put(new JSONObject().put("i", i).put("ok", ok).put("f", LocalDate.now().toString()));
            sp.edit().putString("respuestas", r.toString()).apply();
            String txt = (ok ? "" : "La correcta es: " + p.getJSONArray("ops").getString(p.getInt("c")) + ". ") + p.getString("e");
            Notification.Builder n = base(c).setOnlyAlertOnce(true).setContentTitle(ok ? "¡Correcto! +10 puntos" : "Casi. Mirá por qué:")
                    .setContentText(txt).setStyle(new Notification.BigTextStyle().bigText(txt))
                    .setContentIntent(abrir(c, "entrenar", 25))
                    .addAction(new Notification.Action.Builder((Icon) null, "Otra pregunta", PendingIntent.getBroadcast(c, 99,
                            new Intent(c, AlarmaReceiver.class).setAction("otra"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).build());
            lanzar(c, 2, n);
        } catch (IOException | JSONException e) {
            android.util.Log.e("Nanduti", "No se pudo registrar la respuesta", e);
        }
    }

    private static void noche(Context c, JSONObject todo, LocalDate hoy) throws JSONException {
        boolean estudio = hoy.toString().equals(prefs(c).getString("ultimo", ""));
        JSONArray datos = todo.getJSONArray("datos");
        String dato = datos.getString((int) Math.floorMod(hoy.toEpochDay(), (long) datos.length()));
        Notification.Builder n = base(c)
                .setContentTitle(estudio ? "Hoy tejiste un hilo más" : "5 minutos y no se corta el hilo")
                .setContentText(dato).setStyle(new Notification.BigTextStyle().bigText(dato))
                .setContentIntent(abrir(c, estudio ? "hoy" : "entrenar", 26));
        lanzar(c, 3, n);
    }

    private static void lanzar(Context c, int id, Notification.Builder n) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        // Un solo aviso a la vez: si Android los agrupa, esconde los botones para responder
        for (int otro = 1; otro <= TIPOS.length; otro++) if (otro != id) nm.cancel(otro);
        nm.notify(id, n.build());
    }
}
