# Ñandutí e-terra

App Android para dominar las aplicaciones de red de un SCADA/EMS (e-terratransmission) en 15 días: videos animados con voz, un simulador con cálculos reales, una subestación en 3D, quizzes y avisos diarios.

![Pantallas de la app: Hoy, videos, red, 3D y avisos](descarga/capturas.jpg)

## Instalar en el celular

### [⬇ Descargar la app (APK)](https://github.com/tavialdo/eterra-transmisittion/raw/main/descarga/nanduti-eterra.apk)

¿Estás en la computadora? Apuntá la cámara del celular acá:

<img src="descarga/qr.png" width="200" alt="Código QR para descargar la app">

1. Abrí el enlace desde Chrome en tu Android y tocá **Descargar**. Si avisa que el archivo puede ser peligroso, tocá **Descargar de todos modos**: lo muestra con cualquier app de fuera de Play Store.
2. Tocá el archivo descargado. Si pide permiso para instalar desde Chrome, activalo y volvé atrás.
3. Tocá **Instalar** y después **Abrir**. Si aparece Play Protect, entrá en **Más detalles** y elegí **Instalar de todos modos**.
4. En la app, elegí en qué día vas y tocá **Activar avisos**.

Funciona en Android 8 o superior. No pide cuenta, no junta datos y no necesita internet (sólo las clases de YouTube).

## Qué trae

| Sección | Qué hacés |
|---|---|
| **Hoy** | Un ñandutí de 15 cuñas. Cada paso que completás (mirar, entender, practicar, comprobar) teje un anillo. |
| **Videos** | 11 episodios animados, narrados por la voz del teléfono, con subtítulos. Y 10 clases elegidas de YouTube. |
| **Red** | Red ficticia de 8 barras. Flujo de potencia AC por Newton-Raphson, análisis N-1 y estimador de estado por mínimos cuadrados ponderados, calculados en el celular. Seis misiones. |
| **3D** | Subestación con 11 equipos: qué hace cada uno y cómo aparece en e-terra. Se puede maniobrar, y equivocarse. |
| **Entrenar** | Quiz relámpago, tarjetas, ordenar pasos y examen final. |
| **Avisos** | Mañana: la lección con imagen. Mediodía: una pregunta que se responde desde la notificación. Noche: un dato y un recordatorio. |

## Para quien quiera tocar el código

- `app/src/main/assets/www`: la app (HTML, CSS y JavaScript, sin dependencias salvo three.js).
- `app/src/main/java`: la parte Android (avisos, voz, permisos).
- `herramientas/`: genera las preguntas de los avisos y prueba la app en navegador y en un Android virtual.
- Cada cambio en `app/` se compila y se prueba solo en GitHub Actions. La salida queda en la rama `compilacion`, sin firmar.

## Aclaraciones

Proyecto personal de estudio. No es un producto de GE ni un canal oficial de ninguna empresa. e-terra y e-terratransmission son marcas de sus dueños. La red del simulador es ficticia. Los textos son resúmenes propios, con referencias a secciones de los manuales, que no se incluyen acá.

Usa [three.js](https://threejs.org) (MIT) y las tipografías Bricolage Grotesque y Atkinson Hyperlegible (SIL Open Font License).
