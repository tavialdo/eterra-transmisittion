package py.tavialdo.nanduti;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Vuelve a programar los avisos después de reiniciar el teléfono, actualizar la app o cambiar la hora. */
public class ArranqueReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) { Avisos.programarTodo(c); }
}
