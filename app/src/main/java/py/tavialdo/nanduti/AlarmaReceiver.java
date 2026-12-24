package py.tavialdo.nanduti;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Recibe las alarmas diarias y las respuestas tocadas en la notificación. */
public class AlarmaReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction() == null ? "" : i.getAction();
        if (a.equals("aviso")) {
            String tipo = i.getStringExtra("tipo");
            if (tipo == null) return;
            Avisos.mostrar(c, tipo);
            Avisos.programar(c, tipo);
        } else if (a.equals("otra")) {
            Avisos.mostrar(c, "mediodia");
        } else if (a.startsWith("responder")) {
            Avisos.responder(c, i.getIntExtra("i", 0), i.getIntExtra("k", 0));
        }
    }
}
