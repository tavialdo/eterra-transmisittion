export const DIAS=[
 {
  "t": "El mapa: SCADA, EMS, ADMS y e-terra",
  "c": "Fundamentos",
  "o": "Ubicar cada pieza del sistema y entender dónde vive e-terratransmission dentro de la plataforma.",
  "ep": "scada",
  "mi": "recorrido",
  "b": "<p><b>SCADA</b> adquiere datos (telemedidas analógicas y estados de interruptores desde RTU/IED), presenta alarmas y permite telemandos. Es “los ojos y las manos”.</p><p><b>EMS</b> = SCADA + aplicaciones que razonan sobre esos datos: de generación (AGC) y de red de transmisión. <b>DMS/OMS</b> hacen lo mismo para distribución y gestión de interrupciones; el conjunto se llama <b>ADMS</b>.</p><p>Unidades que vas a ver todo el día: <b>MW</b> (potencia activa P), <b>MVAR</b> (reactiva Q), <b>MVA</b> (aparente S) y <b>kV</b>.</p>",
  "e": "<p><b>e-terraplatform</b> es la plataforma de GE. Sobre ella corren e-terrascada, e-terratransmission (el subsistema NETWORK) y e-terradistribution.</p><p>Las aplicaciones de red corren en los mismos servidores del SCADA: no piden hardware extra, sí modelado. El modelo se arma con <b>e-terramodeler</b>, la misma herramienta del SCADA: a un interruptor ya configurado basta agregarle su información de nodo.</p><p>Hay dos ambientes: <b>tiempo real</b> (coordinado por OLNETSEQ) y <b>estudio</b> (STNET, PWRFLOW).</p>",
  "x": "Dibujá en una hoja el diagrama: campo (RTU) → SCADA → RTNET → RTCA → SENH/VVD → operador. Al lado de cada caja escribí qué entra y qué sale.",
  "k": [
   "Leer Overview del Operator’s Guide",
   "Leer págs. 1–2 de la Descripción de Producto",
   "Dibujar el diagrama de bloques",
   "Anotar 3 dudas para preguntar a GE o a Operación"
  ],
  "q": [
   [
    "¿Qué aplicación coordina la ejecución de las aplicaciones de red en tiempo real?",
    [
     "OLNETSEQ",
     "STNET",
     "PWRFLOW",
     "e-terramodeler"
    ],
    0,
    "OLNETSEQ es el controlador de la secuencia de red en línea."
   ],
   [
    "Para habilitar e-terratransmission sobre e-terrascada se necesita…",
    [
     "Servidores nuevos dedicados",
     "Instalar, activar y modelar los puntos, sin hardware adicional",
     "Un SCADA de otro fabricante",
     "Sólo comprar licencias de DMS"
    ],
    1,
    "Corren en los mismos servidores del SCADA."
   ],
   [
    "¿Con qué herramienta se modela la red?",
    [
     "e-terrabrowser",
     "e-terramodeler",
     "NETIO",
     "Outage Scheduler"
    ],
    1,
    "e-terramodeler sirve para datos SCADA/EMS y de red."
   ],
   [
    "La potencia reactiva se mide en…",
    [
     "MW",
     "MVA",
     "MVAR",
     "kV"
    ],
    2,
    "Q en MVAR; P en MW; S en MVA."
   ]
  ],
  "l": {
   "min": 25,
   "src": [
    [
     "DP",
     "1–1.2",
     "Introducción y visión general",
     "1 (PDF 4)"
    ],
    [
     "DP",
     "2–2.1",
     "Aplicaciones de red y ambientes de ejecución",
     "1–2 (PDF 4–5)"
    ],
    [
     "DP",
     "2.3–2.4",
     "Organización del subsistema y base NETMOM",
     "5–6 (PDF 8–9)"
    ],
    [
     "OG",
     "1",
     "Overview",
     "1"
    ]
   ],
   "sum": "e-terratransmission es el “cerebro eléctrico” que corre encima del SCADA: toma lo que mide el campo, arma una foto coherente de la red y la usa para prever problemas y sugerir acciones. Funciona en dos mundos: tiempo real (automático, cada pocos minutos) y estudio (lo que vos le preguntes).",
   "ideas": [
    [
     "Mismo hardware, más modelo",
     "Las aplicaciones de red se instalan en los servidores de e-terrascada. Lo que se agrega es modelado: a cada objeto SCADA se le completa su información de red (nodo, parámetros)."
    ],
    [
     "Tiempo real",
     "Una secuencia (OLNETSEQ) corre en orden: estimador (RTNET), contingencias (RTCA), seguridad (RTSENH) y tensión-reactivo (VVD). El ciclo típico es de 5 minutos."
    ],
    [
     "Estudio",
     "PWRFLOW, STCA y OPF trabajan sobre una copia del tiempo real o sobre un caso inventado. Podés tener tantas instancias de estudio como quieras: cada una con su base y sus pantallas."
    ],
    [
     "Una base por aplicación",
     "Cada aplicación tiene su propia copia de NETMOM. Por eso pasar un caso de una a otra es fácil y ninguna “pisa” a la otra."
    ],
    [
     "Lo que no viene de base",
     "El chequeo de seguridad antes de maniobrar (Security-checked Switching) aparece como opcional en la oferta de GE."
    ]
   ],
   "steps": {
    "t": "Recorrido sugerido de la lectura",
    "s": [
     "Leé la pág. 1 de la DP y subrayá las 5 aplicaciones de tiempo real.",
     "En la pág. 2, separá en dos columnas: tiempo real vs estudio.",
     "En la Figura 1 (pág. 6) ubicá dónde entra SCADA y dónde sale el resultado al operador.",
     "Leé el Overview del OG (1 página) y anotá la advertencia sobre cambios que no van al campo."
    ]
   },
   "flow": [
    "SCADA (medidas y estados)",
    "RTNET: topología + estimador",
    "RTCA: contingencias",
    "RTSENH / VVD: recomendaciones",
    "Operador"
   ],
   "voc": [
    [
     "Real-time network",
     "Red de tiempo real"
    ],
    [
     "Study mode",
     "Modo estudio"
    ],
    [
     "Network subsystem",
     "Subsistema de red"
    ],
    [
     "Basecase",
     "Caso base"
    ],
    [
     "Clone",
     "Copia independiente de una aplicación"
    ]
   ],
   "chk": [
    [
     "¿Qué se agrega para habilitar las aplicaciones de red sobre el SCADA?",
     "Modelado de los puntos (información de red sobre objetos SCADA), no hardware."
    ],
    [
     "¿Por qué RTNET va primero?",
     "Su solución es el caso base que usan todas las demás."
    ],
    [
     "¿Qué diferencia práctica hay entre tiempo real y estudio?",
     "Tiempo real corre solo y sobre medidas; estudio corre cuando vos querés y sobre el caso que vos armás."
    ]
   ]
  }
 },
 {
  "t": "Potencia en CA y sistema por unidad",
  "c": "Fundamentos",
  "o": "Volver a sentirte cómodo con P, Q, S, factor de potencia y valores en p.u.",
  "ep": "pq",
  "mi": "capacitores",
  "b": "<p>S = V·I* = P + jQ. En trifásico, |S| = √3·V<sub>LL</sub>·I. P = |S|·cos φ, Q = |S|·sen φ.</p><p>La <b>P</b> hace trabajo y se relaciona sobre todo con los <b>ángulos</b> de tensión. La <b>Q</b> sostiene campos magnéticos y se relaciona sobre todo con las <b>magnitudes</b> de tensión. Esta separación (P–θ, Q–V) es la base de muchos métodos rápidos.</p><p><b>Por unidad</b>: valor real / valor base. Con S<sub>base</sub> = 100 MVA, Z<sub>base</sub> = kV²/MVA. Ventajas: los transformadores “desaparecen” y todas las tensiones quedan cerca de 1,0.</p>",
  "e": "<p>En <b>Network Bus Summary</b> cada barra muestra kV nominal, kV calculado (por el estimador), kV medido (SCADA), tensión en p.u. y ángulo. Comparar medido con calculado es la primera señal de una medición dudosa.</p><p>Los límites de tensión se configuran como normal y emergencia; las violaciones salen en Network Basecase Violations.</p>",
  "x": "Calculá: (a) Z<sub>base</sub> en 220 kV con 100 MVA; (b) 231 kV en barra de 220 kV en p.u.; (c) P y Q de una carga de 80 MVA con FP 0,95.",
  "k": [
   "Repasar triángulo de potencias",
   "Hacer los 3 cálculos",
   "Ubicar Network Bus Summary en el manual",
   "Explicar en voz alta por qué Q está ligada a la tensión"
  ],
  "q": [
   [
    "Z<sub>base</sub> para 220 kV y 100 MVA es…",
    [
     "220 Ω",
     "484 Ω",
     "48,4 Ω",
     "2200 Ω"
    ],
    1,
    "220²/100 = 484 Ω."
   ],
   [
    "Una carga de 100 MVA con FP 0,9 consume…",
    [
     "90 MW",
     "100 MW",
     "43,6 MW",
     "111 MW"
    ],
    0,
    "P = 100 × 0,9."
   ],
   [
    "La magnitud de tensión depende principalmente de…",
    [
     "La potencia activa",
     "La potencia reactiva",
     "La frecuencia",
     "La longitud de la línea solamente"
    ],
    1,
    "Acoplamiento Q–V."
   ],
   [
    "231 kV en una barra de 220 kV equivale a…",
    [
     "0,95 p.u.",
     "1,00 p.u.",
     "1,05 p.u.",
     "1,10 p.u."
    ],
    2,
    "231/220 = 1,05."
   ]
  ],
  "l": {
   "min": 20,
   "src": [
    [
     "DRM",
     "1.7",
     "Network Bus Summary",
     "28–34"
    ],
    [
     "DP",
     "2.8.4",
     "Resultados del estimador (pantalla BUSES)",
     "24 (PDF 27)"
    ],
    [
     "DP",
     "2.8",
     "Figura 15: vista de datos de RTNET",
     "17 (PDF 20)"
    ]
   ],
   "sum": "La pantalla de barras es donde vas a “leer” la red: para cada barra ves la tensión nominal, la medida por SCADA y la calculada por el estimador, en kV y en por unidad, más su ángulo. Si entendés p.u. y ángulos, entendés esta pantalla.",
   "ideas": [
    [
     "Tres tensiones por barra",
     "Nominal (la del diseño), medida (lo que llega de SCADA) y calculada (lo que estimó RTNET). La diferencia entre medida y calculada es tu primer indicador de calidad."
    ],
    [
     "Por unidad en la práctica",
     "0,95–1,05 p.u. es la zona cómoda típica. Un 0,92 en 220 kV son unos 202 kV: alarma de baja tensión."
    ],
    [
     "El ángulo cuenta la historia de la P",
     "Las barras de generación quedan “adelante” en ángulo; las de carga, atrás. Diferencias angulares grandes entre dos barras indican mucha transferencia de MW."
    ],
    [
     "Flags de la barra",
     "En la vista de datos aparecen indicadores: observable, medida observable, inyección cero, frontera. Te dicen qué tan “vista” está esa barra por las mediciones."
    ]
   ],
   "steps": {
    "t": "Cómo leer una fila de Network Bus Summary",
    "s": [
     "Ubicá estación, compañía y número de barra.",
     "Compará kV medido con kV calculado: más de 1–2 % de diferencia merece una mirada.",
     "Mirá la tensión en p.u.: ¿está dentro de 0,95–1,05?",
     "Mirá el ángulo y comparalo con barras vecinas.",
     "Abrí los flags para saber si la barra es observable."
    ]
   },
   "flow": [
    "kV medido (SCADA)",
    "Estimador",
    "kV calculado",
    "p.u. = kV / kV base",
    "¿Dentro de límites?"
   ],
   "voc": [
    [
     "Nominal kV",
     "kV nominal"
    ],
    [
     "Calculated kV",
     "kV calculado"
    ],
    [
     "Measured kV",
     "kV medido"
    ],
    [
     "Angle",
     "Ángulo de tensión"
    ],
    [
     "Observable",
     "Observable"
    ]
   ],
   "chk": [
    [
     "¿Qué significa que el kV medido y el calculado difieran mucho?",
     "Posible medición mala, error de topología o de modelo cerca de esa barra."
    ],
    [
     "231 kV en barra de 220 kV, ¿cuánto en p.u.?",
     "1,05 p.u."
    ]
   ]
  }
 },
 {
  "t": "Modelando la red: barras, ramas y Ybus",
  "c": "Fundamentos",
  "o": "Entender qué elementos modela el software y cómo se convierten en ecuaciones.",
  "ep": "modelo",
  "mi": "recorrido",
  "b": "<p><b>Línea</b>: modelo π (R + jX en serie y B/2 en cada extremo). <b>Transformador</b>: reactancia más relación de tap; el desfasador además mueve el ángulo. <b>Shunts</b>: capacitores y reactores. <b>Cargas</b>: P y Q, que pueden depender de la tensión. <b>Generadores</b>: inyectan P y regulan tensión.</p><p>Todo esto arma la <b>Ybus</b>, matriz de admitancias. Es <b>dispersa</b>: cada barra se conecta con pocas otras, así que casi todo es cero.</p><p>Ojo: en campo hay nodos e interruptores (modelo físico). El <b>procesador topológico</b> agrupa nodos unidos por interruptores cerrados en <b>barras eléctricas</b> (modelo barra-rama).</p>",
  "e": "<p>Abreviaturas que vas a leer en todas las pantallas: ST (estación), CB (interruptor), LN (línea), ZBR (rama de impedancia cero), XF (transformador), UN (unidad generadora), LD (carga), ND (nodo), CP (capacitor), DCLN (línea DC).</p><p>Jerarquía: Company → Division → Station → dispositivo. <b>Network Breaker Summary</b> lista interruptores anormales (fuera de su posición normal) y abiertos.</p>",
  "x": "Tomá una subestación que conozcas. Listá sus barras, interruptores, transformadores y líneas con las abreviaturas de e-terra.",
  "k": [
   "Repasar modelo π de línea",
   "Memorizar las abreviaturas de dispositivos",
   "Hacer el ejercicio con una subestación real",
   "Revisar Network Breaker Summary"
  ],
  "q": [
   [
    "En el modelo π de una línea, la susceptancia shunt se reparte…",
    [
     "Todo en el extremo emisor",
     "Mitad en cada extremo",
     "No se modela",
     "Sólo en líneas de 500 kV"
    ],
    1,
    "B/2 en cada extremo."
   ],
   [
    "¿Qué significa ZBR?",
    [
     "Zona de barra de referencia",
     "Rama de impedancia cero",
     "Zero bus reactor",
     "Zona de bloqueo de relé"
    ],
    1,
    "Zero-impedance branch."
   ],
   [
    "La Ybus es dispersa porque…",
    [
     "Tiene números complejos",
     "Cada barra conecta con pocas barras",
     "Se calcula en DC",
     "Sólo incluye generadores"
    ],
    1,
    "La mayoría de sus elementos son cero."
   ],
   [
    "¿Qué arma las barras eléctricas a partir de nodos e interruptores?",
    [
     "El procesador topológico",
     "El AGC",
     "El historiador",
     "OPGUID"
    ],
    0,
    "Es la primera etapa de RTNET."
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "DP",
     "2.6",
     "Procesamiento de topología (TOPPER)",
     "9–11 (PDF 12–14)"
    ],
    [
     "DP",
     "2.2",
     "Utilitarios comunes de red (NETCOM)",
     "3–5 (PDF 6–8)"
    ],
    [
     "DRM",
     "1.6",
     "Network Breaker Summary",
     "25–27"
    ],
    [
     "DRM",
     "1.13–1.14",
     "Network Line y Transformer Summary",
     "48–55"
    ]
   ],
   "sum": "En campo hay nodos unidos por interruptores y seccionadores. TOPPER mira qué está cerrado y arma las “barras eléctricas” que usan los cálculos. También detecta islas, equipos desenergizados e interruptores fuera de su posición normal.",
   "ideas": [
    [
     "De nodos a barras",
     "Cada grupo de nodos unido por interruptores cerrados se convierte en una barra con una sola tensión y un solo ángulo. Sirve para cualquier esquema: anillo, interruptor y medio, acoplamiento de barras."
    ],
    [
     "Cuándo corre",
     "En tiempo real, ante cualquier cambio de estado de un interruptor o a pedido. En estudio, con los estados que vos pongas o con los de programaciones."
    ],
    [
     "Remover y restaurar",
     "Podés sacar de servicio un equipo (línea, trafo, capacitor, unidad) desde la pantalla de barras con un clic. Muy útil en el modelo externo, donde no hay detalle de interruptores."
    ],
    [
     "Utilitarios compartidos",
     "Monitor de estado, topología, pronóstico de carga y pantallas son comunes a todas las aplicaciones: aprendés una vez y lo usás en todas."
    ],
    [
     "Listas que te ahorran tiempo",
     "Resumen de interruptores anormales (no están en su posición normal) y lista de equipos removidos o desenergizados."
    ]
   ],
   "steps": {
    "t": "Ejercicio guiado con la lectura",
    "s": [
     "Leé 2.6.1 y 2.6.2 y escribí con tus palabras qué hace TOPPER.",
     "En la Figura 5 (pág. 11) identificá qué columna marca la posición normal.",
     "Leé “Remover/restaurar” y pensá un caso en ANDE donde lo usarías.",
     "En el DRM 1.6 anotá qué filtros tiene Network Breaker Summary."
    ]
   },
   "flow": [
    "Estados de interruptores",
    "TOPPER",
    "Barras eléctricas e islas",
    "Ybus",
    "Flujo / estimador"
   ],
   "voc": [
    [
     "Breaker (CB)",
     "Interruptor"
    ],
    [
     "Switch",
     "Seccionador"
    ],
    [
     "Island",
     "Isla eléctrica"
    ],
    [
     "De-energized",
     "Desenergizado"
    ],
    [
     "Abnormal breakers",
     "Interruptores en posición anormal"
    ],
    [
     "Remove / Restore",
     "Sacar / restaurar del modelo"
    ]
   ],
   "chk": [
    [
     "¿Qué es una barra eléctrica para e-terra?",
     "Un grupo de nodos unido por interruptores cerrados, con una sola tensión y ángulo."
    ],
    [
     "¿Para qué sirve el resumen de interruptores anormales?",
     "Para ver rápido qué está fuera de su configuración normal."
    ]
   ]
  }
 },
 {
  "t": "Flujo de potencia: el corazón de todo",
  "c": "Fundamentos",
  "o": "Entender qué resuelve un flujo de potencia y cómo lo resuelve PWRFLOW.",
  "ep": "flujo",
  "mi": "capacitores",
  "b": "<p>Tipos de barra: <b>PQ</b> (carga: P y Q conocidos), <b>PV</b> (generador con regulación: P y V conocidos), <b>referencia/slack</b> (ángulo fijo; cierra el balance de potencia y pérdidas).</p><p><b>Newton-Raphson</b>: parte de un punto razonable, linealiza las ecuaciones (Jacobiano), corrige V y θ y repite hasta que el desajuste (mismatch) queda bajo la tolerancia.</p><p><b>Flujo DC</b>: sólo P y ángulos, tensiones en 1 p.u., sin pérdidas. Es aproximado pero muy rápido y robusto.</p>",
  "e": "<p>En PWRFLOW, las <b>variables base</b> son sobre todo tensiones y ángulos; la barra de referencia tiene el ángulo fijo. Su cantidad debe igualar la de ecuaciones.</p><p>Módulos: <b>DC Solution</b> (acerca los ángulos), <b>Newton Solution</b>, <b>State Calculation</b> (corre State Monitor: flujos y violaciones). Luego chequeos: límites MW/MVAR de unidades (saca unidades de AGC o AVR), movimiento de taps y conmutación de capacitores.</p><p>Tipos de iteración: DC_CROUT, AC_CROUT, COLUMN y DISNEWT (reusa el Jacobiano; lo usa e-terrasimulator).</p>",
  "x": "Resolvé a mano un flujo DC de 3 barras: X12 = X13 = X23 = 0,1 p.u.; barra 1 referencia; barra 2 inyecta +1,0 p.u.; barra 3 consume 1,0 p.u. Calculá los ángulos y los flujos.",
  "k": [
   "Repasar tipos PQ, PV y slack",
   "Leer cap. 5 del Operator’s Guide",
   "Resolver el flujo DC de 3 barras",
   "Ubicar el display de iteraciones"
  ],
  "q": [
   [
    "La barra de referencia fija…",
    [
     "La tensión y la Q",
     "El ángulo",
     "La carga",
     "El tap"
    ],
    1,
    "Es la referencia angular."
   ],
   [
    "El flujo DC supone…",
    [
     "Tensiones de 1 p.u. y sin pérdidas",
     "Cargas desequilibradas",
     "Sólo potencia reactiva",
     "Modelo trifásico completo"
    ],
    0,
    "Por eso es rápido y aproximado."
   ],
   [
    "Si una unidad viola su límite de MVAR, PWRFLOW…",
    [
     "Abre la línea",
     "La saca de AVR",
     "La saca de servicio",
     "Ignora el límite"
    ],
    1,
    "Pierde la regulación de tensión."
   ],
   [
    "La iteración DISNEWT…",
    [
     "Reusa el Jacobiano anterior",
     "Es una iteración DC",
     "Calcula sólo reportes",
     "Recalcula la topología"
    ],
    0,
    "Usada por e-terrasimulator."
   ]
  ],
  "l": {
   "min": 35,
   "src": [
    [
     "OG",
     "5.1",
     "PWRFLOW: procedimientos y base",
     "76–79"
    ],
    [
     "OG",
     "7.1–7.5",
     "Definición del problema de flujo",
     "88–93"
    ],
    [
     "DP",
     "2.10",
     "Flujo de potencia del despachador",
     "36–48 (PDF 39–51)"
    ],
    [
     "DRM",
     "4.6",
     "Power Flow Study",
     "170–179"
    ],
    [
     "DRM",
     "7.25",
     "Power Flow Solution Iterations",
     "259–262"
    ]
   ],
   "sum": "El flujo de potencia resuelve las ecuaciones de la red para encontrar tensiones y ángulos dados carga, generación y topología. PWRFLOW usa Newton-Raphson con Jacobiano completo y tiene un modo sencillo y otro experto para ir paso a paso.",
   "ideas": [
    [
     "Variables base",
     "Son las incógnitas que el flujo resuelve: casi siempre tensiones y ángulos de barras. Su número tiene que igualar el de ecuaciones; la barra de referencia tiene el ángulo fijo."
    ],
    [
     "Newton en una frase",
     "Arranca de un punto razonable, linealiza, corrige, repite. Cada vuelta se acerca más, hasta que el error queda dentro de la tolerancia."
    ],
    [
     "DC para arrancar",
     "La solución DC sólo mueve ángulos y es muy robusta: deja un buen punto de partida para Newton, sobre todo con desfasadores grandes."
    ],
    [
     "Chequeos después de converger",
     "Límites de MW y MVAR de unidades (las saca de AGC o AVR), movimiento de taps y conmutación de capacitores. Si cambió algo, se vuelve a resolver."
    ],
    [
     "Slack flexible",
     "Además de una barra slack única, admite slack distribuido entre generadores. Cada isla con al menos un generador se resuelve."
    ]
   ],
   "steps": {
    "t": "Secuencia del modo experto (DRM 4.6)",
    "s": [
     "Inicializar el caso.",
     "DC Solution: acercar ángulos.",
     "Newton Solution: resolver AC.",
     "State Calculation: flujos y violaciones (State Monitor).",
     "Chequear límites de unidades, taps y capacitores.",
     "Si algo cambió, volver a Newton."
    ]
   },
   "flow": [
    "Carga + generación + topología",
    "DC",
    "Newton",
    "State Calculation",
    "Violaciones"
   ],
   "voc": [
    [
     "Basis variables",
     "Variables base (incógnitas)"
    ],
    [
     "Angle reference bus",
     "Barra de referencia angular"
    ],
    [
     "Mismatch",
     "Desajuste (error de balance)"
    ],
    [
     "Convergence",
     "Convergencia"
    ],
    [
     "Expert user functions",
     "Funciones de usuario experto"
    ]
   ],
   "chk": [
    [
     "¿Por qué se corre DC antes de Newton?",
     "Porque acerca los ángulos de forma robusta y Newton converge mejor."
    ],
    [
     "¿Qué hace PWRFLOW si una unidad excede sus MVAR?",
     "La saca de regulación de tensión (AVR) y vuelve a resolver."
    ]
   ]
  }
 },
 {
  "t": "El modelo de datos de e-terra",
  "c": "e-terra",
  "o": "Saber dónde viven el modelo y los resultados, y cómo se filtran por área.",
  "ep": "secuencia",
  "mi": "recorrido",
  "b": "<p>Un EMS es, en el fondo, una gran base de datos en tiempo real. Cada aplicación lee el modelo, calcula y escribe resultados en la misma estructura. Por eso entender la base de datos es entender el sistema.</p>",
  "e": "<p><b>NETMOM</b> es la base de datos del modelo de red: dispositivos, parámetros, mediciones y resultados. Otras que vas a cruzar: <b>CTLMOM</b> (modelo de controles para VVD/OPF), <b>OPFMOM</b> (flujo óptimo) y <b>SEQMTX</b> (secuencias para cortocircuito).</p><p>RTNET toma mediciones de SCADA a través del servidor SCAPI en el clone de SCADA. Existen <b>savecases</b> (fotos del caso) y, desde la 3.1, la creación automática de savecases del estimador.</p><p><b>AOR</b> (área de responsabilidad): una violación solo se ve en Alarm Summary y Basecase Violations si el AOR del componente está entre los permisos de la consola.</p>",
  "x": "Hacé una tabla: base de datos | qué guarda | qué aplicación la usa. Completala con NETMOM, CTLMOM, OPFMOM y SEQMTX.",
  "k": [
   "Leer la nota de AOR (10.3)",
   "Leer 3.1.13 savecase",
   "Armar la tabla de bases de datos",
   "Preguntar cómo están definidos los AOR en tu sala de control"
  ],
  "q": [
   [
    "¿Qué base guarda el modelo de red y sus resultados?",
    [
     "NETMOM",
     "CTLMOM",
     "SEQMTX",
     "XFERMGR"
    ],
    0,
    "NETwork Model."
   ],
   [
    "Una violación no aparece en tu consola aunque existe. Lo más probable:",
    [
     "El estimador no convergió",
     "El AOR del componente no está en tus permisos",
     "El SCADA está caído",
     "Falta licencia"
    ],
    1,
    "El AOR filtra lo visible."
   ],
   [
    "CTLMOM la usan sobre todo…",
    [
     "VVD y OPF",
     "El historiador",
     "El AGC",
     "OPGUID"
    ],
    0,
    "Modelo de controles."
   ],
   [
    "RTNET recupera datos de SCADA mediante…",
    [
     "El servidor SCAPI",
     "Correo interno",
     "Un archivo plano diario",
     "e-terrabrowser"
    ],
    0,
    "SCAPI en el clone de SCADA."
   ]
  ],
  "l": {
   "min": 25,
   "src": [
    [
     "DP",
     "2.4",
     "Base de datos de red y dimensión",
     "6 (PDF 9)"
    ],
    [
     "OG",
     "2.4",
     "Puesta en línea de base de datos sin failover",
     "18–21"
    ],
    [
     "OG",
     "3.1.13",
     "Savecases automáticos del estimador",
     "26–28"
    ],
    [
     "DP",
     "2.8.4.5–2.8.4.6",
     "Savecases y registro histórico HDR",
     "27 (PDF 30)"
    ],
    [
     "DRM",
     "1.25",
     "Tabla de áreas de responsabilidad (AOR)",
     "102"
    ]
   ],
   "sum": "Todo en e-terra vive en bases de datos. NETMOM guarda el modelo y los resultados de red; cada aplicación tiene su copia. Los savecases son fotos de un caso que se guardan para estudiar después; el AOR decide qué ve cada consola.",
   "ideas": [
    [
     "Una copia por aplicación",
     "Cada aplicación trabaja con su NETMOM. Transferir datos es copiar entre bases, sin interferencias."
    ],
    [
     "Poner un modelo nuevo en línea",
     "El OG describe cómo validar fuera de línea, preparar un clon paralelo de RTNET, sintonizarlo y recién después pasar el modelo nuevo a tiempo real."
    ],
    [
     "Savecases",
     "Se guardan a pedido o de forma automática: por perturbación, por horario o en picos y valles de carga. Sirven para estudios, para inicializar otras aplicaciones y para el simulador de entrenamiento."
    ],
    [
     "Reconstruir el pasado",
     "Con el registro histórico (HDR) se recarga SCADA fuera de línea en un instante pasado y el estimador recalcula la red de ese momento."
    ],
    [
     "AOR",
     "Cada componente tiene un área de responsabilidad. Sólo ves sus alarmas y violaciones si esa área está entre tus permisos."
    ]
   ],
   "steps": {
    "t": "Pasos para poner en línea un modelo nuevo (OG 2.4, resumidos)",
    "s": [
     "Validar el modelo fuera de línea según el caso (sólo modelado, equipo nuevo sin medidas, medidas ya existentes).",
     "Validar en línea y preparar el clon paralelo.",
     "Sintonizar el clon paralelo de RTNET.",
     "Poner el modelo en línea en los clones de RTNET y QKNET."
    ]
   },
   "flow": [
    "e-terramodeler",
    "Validación fuera de línea",
    "Clon paralelo",
    "Tiempo real",
    "Savecases"
   ],
   "voc": [
    [
     "NETMOM",
     "Base del modelo de red"
    ],
    [
     "Savecase",
     "Caso guardado"
    ],
    [
     "Database online",
     "Puesta en línea de la base"
    ],
    [
     "AOR",
     "Área de responsabilidad"
    ],
    [
     "HDR",
     "Registro histórico de datos"
    ]
   ],
   "chk": [
    [
     "¿Cómo se estudia lo que pasó justo antes de un incidente?",
     "Recargando el HDR en SCADA fuera de línea y corriendo el estimador de estudio."
    ],
    [
     "¿Por qué se usa un clon paralelo antes de poner en línea un modelo?",
     "Para probar y sintonizar sin afectar el tiempo real."
    ]
   ]
  }
 },
 {
  "t": "OLNETSEQ: la secuencia en tiempo real",
  "c": "e-terra",
  "o": "Operar la secuencia de red: iniciar, habilitar tareas, leer el log.",
  "ep": "secuencia",
  "mi": "recorrido",
  "b": "<p>En tiempo real nada corre aislado: una secuencia ejecuta varias aplicaciones en orden y cada una usa el resultado de la anterior como caso base.</p>",
  "e": "<p>Orden típico: <b>RTNET → RTCA → RTSENH → VVD</b>. La secuencia arranca por disparador periódico, por evento o manual; un ciclo completo dura típicamente <b>5 minutos</b>.</p><p>Desde <b>Online Network Sequence</b> podés: iniciar la secuencia a mano, habilitar o deshabilitar tareas y disparadores, pedir la base de datos online, continuar tras una estimación con mismatch, ver el message log y manejar la reducción de tensión (el % viene de SCADA; con Manual + In Effect lo sobrescribís).</p><p><b>Regla de oro</b>: cambiar un interruptor en una pantalla de red sólo afecta al análisis, nunca al campo.</p>",
  "x": "Escribí el procedimiento paso a paso para correr manualmente la secuencia y revisar el log después de un disparo de línea. Usalo como tu primera “ficha de consola”.",
  "k": [
   "Leer 2.1.1 a 2.1.8",
   "Escribir la ficha de consola",
   "Memorizar el orden de la secuencia",
   "Explicar la regla de oro a alguien"
  ],
  "q": [
   [
    "Periodicidad típica de una secuencia completa:",
    [
     "30 segundos",
     "5 minutos",
     "1 hora",
     "1 día"
    ],
    1,
    "Permite analizar suficientes contingencias."
   ],
   [
    "¿Qué corre primero en la secuencia?",
    [
     "RTCA",
     "VVD",
     "RTNET",
     "RTSENH"
    ],
    2,
    "Su solución es el caso base de los demás."
   ],
   [
    "Abrir un interruptor en una pantalla de red…",
    [
     "Lo abre en campo",
     "Sólo cambia el análisis",
     "Bloquea el SCADA",
     "Genera una orden de maniobra"
    ],
    1,
    "No se implementa en campo."
   ],
   [
    "El % de reducción de tensión por defecto proviene de…",
    [
     "SCADA",
     "OPF",
     "El operador siempre",
     "El historiador"
    ],
    0,
    "Se puede sobrescribir con Manual + In Effect."
   ]
  ],
  "l": {
   "min": 25,
   "src": [
    [
     "DP",
     "2.5",
     "Secuencia de red de tiempo real (OLNETSEQ)",
     "7–9 (PDF 10–12)"
    ],
    [
     "OG",
     "2.1",
     "Procedimientos de OLNETSEQ",
     "2–4"
    ],
    [
     "DRM",
     "3",
     "Online Network Sequence Display",
     "158–161"
    ],
    [
     "DRM",
     "7.28",
     "Online Network Sequence Definition",
     "274–279"
    ]
   ],
   "sum": "OLNETSEQ es el tablero de control del tiempo real: decide qué aplicaciones corren, cuándo y en qué orden. Desde una sola pantalla la arrancás a mano, prendés o apagás tareas y disparadores, y ves el log.",
   "ideas": [
    [
     "Tres formas de disparar",
     "Periódica (una sola por definición), manual (la de fábrica se llama MANTRIG1) o por evento: cambio de estado de interruptores marcados como disparadores, un disparo del AGC o una tasa de cambio excesiva en SCADA."
    ],
    [
     "Reinicio por eventos",
     "Un evento corta la secuencia y la reinicia, hasta 3 veces seguidas; después sigue hasta terminar. También se puede pedir que siempre termine."
    ],
    [
     "Si apagás RTNET",
     "Las demás tareas dejan de correr, porque dependen de su solución."
    ],
    [
     "Alarma de periódico deshabilitado",
     "Si deshabilitás el disparador periódico, el sistema avisa a los operadores cada cierto tiempo, salvo que inhibas esa alarma."
    ],
    [
     "Seguir con mismatch",
     "En los parámetros del estimador se puede permitir que la secuencia continúe aunque RTNET termine con desajuste excesivo."
    ]
   ],
   "steps": {
    "t": "Ficha de consola: correr la secuencia a mano (OG 2.1.1–2.1.3)",
    "s": [
     "Abrí Online Network Sequence.",
     "Pulsá Run Sequence: corren las tareas habilitadas cuyo disparador se cumple.",
     "Mirá el estado (Active) y Program Status.",
     "Para apagar una tarea, destildá su Enable.",
     "Para disparadores: Disable Triggers, marcá o desmarcá, OK."
    ]
   },
   "flow": [
    "Disparador",
    "RTNET",
    "RTCA",
    "RTSENH",
    "VVD",
    "Log de mensajes"
   ],
   "voc": [
    [
     "Run Sequence",
     "Correr la secuencia"
    ],
    [
     "Enable",
     "Habilitar"
    ],
    [
     "Trigger",
     "Disparador"
    ],
    [
     "Periodic trigger",
     "Disparador periódico"
    ],
    [
     "Message log",
     "Registro de mensajes"
    ],
    [
     "Voltage reduction",
     "Reducción de tensión"
    ]
   ],
   "chk": [
    [
     "¿Cuántos disparadores periódicos puede haber?",
     "Uno solo; manuales y por evento, varios."
    ],
    [
     "¿Qué pasa si deshabilitás RTNET?",
     "No corre el resto de la secuencia."
    ]
   ]
  }
 },
 {
  "t": "RTNET I: topología, observabilidad y estimador",
  "c": "Aplicaciones",
  "o": "Entender qué hace el estimador de estado y por qué todo depende de él.",
  "ep": "estimador",
  "mi": "mentira",
  "b": "<p>Las mediciones tienen errores y no están en todos lados. El <b>estimador de estado</b> usa la redundancia para encontrar el estado más probable (tensiones y ángulos) por <b>mínimos cuadrados ponderados</b>: cada medición pesa según su precisión (peso ≈ 1/σ²).</p><p><b>Observabilidad</b>: si hay suficientes mediciones para calcular el estado. Donde no, se usan <b>pseudo-medidas</b> (pronósticos o valores de referencia). Una <b>isla</b> es un conjunto de barras conectadas eléctricamente.</p>",
  "e": "<p>RTNET hace: análisis topológico, pronóstico de carga en barras externas, estimación, monitoreo de límites, actualización adaptativa de parámetros y factores de pérdida. La calidad de RTCA, SENH y VVD depende directamente de RTNET.</p><p>Flags por barra: Observable, Measurement Observable, Preferred Variable, Zero Injection Bus (sin carga ni generación), Boundary Bus. En Partial Observability, <b>Save Reference</b> guarda una solución como fuente de pseudo-medidas en fronteras.</p>",
  "x": "En una barra de 3 líneas con medición de flujo en 2, explicá por qué la tercera es observable si la barra es de inyección cero.",
  "k": [
   "Leer 2.2 del Operator’s Guide",
   "Repasar mínimos cuadrados ponderados",
   "Resolver el ejercicio de inyección cero",
   "Revisar los flags de barra"
  ],
  "q": [
   [
    "El peso de una medición en el estimador es aproximadamente…",
    [
     "Su valor",
     "1/varianza de su error",
     "Su voltaje nominal",
     "Constante para todas"
    ],
    1,
    "Más precisa, más peso."
   ],
   [
    "Una barra de inyección cero…",
    [
     "No tiene carga ni generación",
     "Está desenergizada",
     "Es la de referencia",
     "No tiene mediciones"
    ],
    0,
    "Funciona como medición virtual perfecta."
   ],
   [
    "Si la estimación es mala, el análisis de contingencias…",
    [
     "No se ve afectado",
     "También será malo",
     "Mejora",
     "Se apaga solo"
    ],
    1,
    "Todo parte de RTNET."
   ],
   [
    "Las zonas no observables se completan con…",
    [
     "Pseudo-medidas",
     "Ceros",
     "Valores nominales siempre",
     "Datos del DMS"
    ],
    0,
    "Por ejemplo, desde una solución de referencia."
   ]
  ],
  "l": {
   "min": 35,
   "src": [
    [
     "DP",
     "2.8–2.8.2.2",
     "Estimador de estado y observabilidad",
     "16–19 (PDF 19–22)"
    ],
    [
     "DP",
     "2.7",
     "Previsión de carga de barras (BLF)",
     "12–15 (PDF 15–18)"
    ],
    [
     "OG",
     "3.3.1–3.3.4",
     "Arranque de RTNET y modelos de incertidumbre",
     "29–32"
    ],
    [
     "DRM",
     "2.8",
     "Real-Time State Estimator",
     "149–157"
    ],
    [
     "DRM",
     "7.24",
     "Network Observability",
     "257–258"
    ]
   ],
   "sum": "El estimador combina todas las medidas (que tienen error y no cubren todo) con el modelo para obtener el estado más probable de toda la red. Donde no hay medidas, completa con pseudo-medidas del pronóstico de cargas de barra. Resuelve red interna y externa de una sola vez.",
   "ideas": [
    [
     "Mínimos cuadrados ponderados",
     "Cada ecuación pesa según la confianza en su dato: el peso es inversamente proporcional al cuadrado de la desviación estándar. GE lo resuelve con transformaciones ortogonales, más robustas que las ecuaciones normales."
    ],
    [
     "Observabilidad automática",
     "Corre sola ante cambios de topología o de medidas: dice qué partes no se pueden calcular y qué pseudo-medidas hacen falta."
    ],
    [
     "Pseudo-medidas",
     "Vienen del pronóstico de carga de barras, que a su vez aprende de lo que el estimador ve en las zonas observables."
    ],
    [
     "También estima taps",
     "Si hay datos suficientes, el estimador puede calcular posiciones de tap: muy útil para limpiar errores de base de datos."
    ],
    [
     "Primer arranque",
     "La meta inicial es que converja, aunque no sea perfecto: tolerancias más amplias, arranque plano, inicio DC de ángulos y procesamiento de errores apagado al principio."
    ]
   ],
   "steps": {
    "t": "Guía para el primer arranque de RTNET (OG 3.3.1, resumida)",
    "s": [
     "Aflojar tolerancias de convergencia de tensión, ángulo y tap.",
     "Habilitar Bus Angle DC Init.",
     "Usar arranque plano si no hay valores iniciales confiables.",
     "Desactivar al principio el procesamiento de errores.",
     "Dar menos confianza a las pseudo-medidas que a SCADA.",
     "Cuando converja, activar el procesamiento de errores sólo para errores extremos."
    ]
   },
   "flow": [
    "Medidas SCADA",
    "Topología",
    "Observabilidad",
    "Pseudo-medidas (BLF)",
    "WLS",
    "Estado estimado"
   ],
   "voc": [
    [
     "State estimator (SE)",
     "Estimador de estado"
    ],
    [
     "WLS",
     "Mínimos cuadrados ponderados"
    ],
    [
     "Pseudo-measurement",
     "Pseudo-medida"
    ],
    [
     "Accuracy class",
     "Clase de exactitud"
    ],
    [
     "Flat start",
     "Arranque plano"
    ],
    [
     "Bus Load Forecast",
     "Pronóstico de carga de barras"
    ]
   ],
   "chk": [
    [
     "¿De dónde salen las pseudo-medidas?",
     "Del pronóstico de carga de barras y de tablas de programación."
    ],
    [
     "¿Cuál es el primer objetivo al arrancar RTNET?",
     "Lograr una solución convergida."
    ]
   ]
  }
 },
 {
  "t": "RTNET II: datos malos y mediciones",
  "c": "Aplicaciones",
  "o": "Detectar y tratar mediciones erróneas como lo hace un analista.",
  "ep": "mentira",
  "mi": "mentira",
  "b": "<p>La detección se hace en dos pasos por ciclo. <b>Verosimilitud</b>: SCADA compara contra límites de razonabilidad; luego RTNET revisa coherencia (flujo no nulo en un interruptor abierto, tensión fuera de rango en barra energizada).</p><p><b>Anomalía</b>, tras converger: prueba <b>chi-cuadrado</b> sobre el costo de la solución; si falla, se analizan residuos y se ajustan <b>multiplicadores de ponderación</b>. Multiplicador cero = sacar la medición.</p>",
  "e": "<p><b>Replace with Estimator</b>: en el diálogo SCADA Analog, primero Remove (corta el escaneo) y luego Replace with Estimator. Desde ahí el valor viene del estimador y deja de ser entrada del SE.</p><p>Interruptores no telemedidos con impacto en los flujos: su estado se mantiene a mano desde el unifilar o tabular de SCADA.</p>",
  "x": "Ficha de consola: “qué hago si un flujo medido difiere 30% del estimado”. Pasos, pantallas y a quién avisar (mantenimiento SCADA).",
  "k": [
   "Leer 2.2.2 y 2.2.3",
   "Escribir la ficha de medición mala"
  ],
  "q": [
   [
    "Multiplicador de ponderación en cero equivale a…",
    [
     "Duplicar la medición",
     "Sacar la medición del estimador",
     "Fijar la tensión",
     "Crear una pseudo-medida"
    ],
    1,
    "Se anula su influencia."
   ],
   [
    "Un chequeo de coherencia rechaza…",
    [
     "Flujo no nulo en interruptor abierto",
     "Tensión de 1,0 p.u.",
     "Cargas negativas siempre",
     "Mediciones redundantes"
    ],
    0,
    "Es físicamente imposible."
   ],
   [
    "La prueba chi-cuadrado sirve para…",
    [
     "Detectar presencia de datos malos",
     "Calcular el tap",
     "Despachar generación",
     "Ordenar la matriz"
    ],
    0,
    "Luego se identifican con residuos."
   ],
   [
    "Tras Replace with Estimator, el valor SCADA…",
    [
     "Sigue siendo entrada del SE",
     "Ya no puede usarse como entrada del SE",
     "Se borra del historiador",
     "Se envía al DMS"
    ],
    1,
    "Lo indica el manual."
   ]
  ],
  "l": {
   "min": 25,
   "src": [
    [
     "DP",
     "2.8.2.3–2.8.2.6",
     "Detección de errores de medición y de topología",
     "20–22 (PDF 23–25)"
    ],
    [
     "OG",
     "2.2.2–2.2.3",
     "Reemplazar por estimado e interruptores no telemedidos",
     "5–6"
    ],
    [
     "OG",
     "3.3.7",
     "Control del procesamiento de errores",
     "35–38"
    ],
    [
     "DRM",
     "7.7",
     "Equations and Suspect Equations",
     "211–213"
    ]
   ],
   "sum": "Las medidas malas se atrapan en dos pasos: primero un filtro grueso (razonabilidad en SCADA y coherencia en RTNET) y después, con la solución convergida, una prueba chi-cuadrado y un análisis de residuos que baja el peso de las medidas sospechosas.",
   "ideas": [
    [
     "Sospechosa no es anómala",
     "Una medida sospechosa sigue en el problema pero con menos peso. Sólo tras varias corridas muy des-ponderada pasa a anómala: se quita, se alarma y queda en el registro. Si mejora, vuelve sola."
    ],
    [
     "Varios errores a la vez",
     "El análisis de sensibilidad de residuos permite tratar muchos datos malos simultáneos, mejor que el método de residuos normalizados."
    ],
    [
     "Errores de topología",
     "Si un interruptor informa mal su estado, el estimador puede no converger. Modelando ciertos interruptores como ramas, RTNET puede ubicar el error."
    ],
    [
     "Reemplazar por estimado",
     "Con una medida mala conocida, el operador corta su escaneo y la reemplaza por el valor estimado."
    ]
   ],
   "steps": {
    "t": "Ficha de consola: reemplazar una analógica mala (OG 2.2.2)",
    "s": [
     "Abrí el unifilar SCADA donde está la medida.",
     "Seleccioná la analógica: aparece SCADA Analog.",
     "Activá Remove (corta el escaneo).",
     "Activá Replace with Estimator.",
     "Recordá: ya no será entrada del estimador. Avisá a mantenimiento SCADA."
    ]
   },
   "flow": [
    "Razonabilidad (SCADA)",
    "Coherencia (RTNET)",
    "Convergencia",
    "Chi-cuadrado",
    "Residuos",
    "Sospechosa → anómala"
   ],
   "voc": [
    [
     "Suspect equation",
     "Ecuación sospechosa"
    ],
    [
     "Anomalous analog",
     "Analógica anómala"
    ],
    [
     "Deweight",
     "Des-ponderar"
    ],
    [
     "Weight multiplier",
     "Multiplicador de peso"
    ],
    [
     "Topology error",
     "Error de topología"
    ]
   ],
   "chk": [
    [
     "¿Qué diferencia hay entre sospechosa y anómala?",
     "La sospechosa sigue con menos peso; la anómala se quita y genera alarma."
    ],
    [
     "¿Qué chequeo detecta flujo en un interruptor abierto?",
     "El de coherencia en RTNET, antes de estimar."
    ]
   ]
  }
 },
 {
  "t": "Alarmas de red y repaso de la semana",
  "c": "e-terra",
  "o": "Dominar las alarmas de RTNET y consolidar lo aprendido.",
  "ep": "secuencia",
  "mi": "recorrido",
  "b": "<p>Día liviano. Repasá con las tarjetas y el examen general; después leé las categorías de alarma.</p>",
  "e": "<p>RTNET tiene 9 categorías: <b>ISLAND</b> (cambio en número de islas), <b>BRANCH</b> (MVA o amperes), <b>VOLTAGE</b>, <b>ANGLE</b> (separación angular), <b>INTERFACE</b> (MW o MVAR de interfaces), <b>ANALOG</b> (errores de medición nuevos), <b>GUIDELINE</b>, <b>OUTAGE</b> (salidas nuevas) y <b>MODEL</b> (errores de modelo).</p><p>Se emite <b>una alarma por categoría por resultado</b> de estimación. Se reconocen (ACK) desde Online Network Sequence → Network Basecase Violations. En el display de alarmas, las de aplicaciones de red figuran en <b>prioridad 4</b>.</p>",
  "x": "Escribí de memoria las 9 categorías y, para cada una, un ejemplo real que podría pasar en el SIN.",
  "k": [
   "Repasar 20 tarjetas",
   "Hacer el examen general"
  ],
  "q": [
   [
    "¿Qué categoría dispara una separación angular excesiva?",
    [
     "BRANCH",
     "ANGLE",
     "INTERFACE",
     "MODEL"
    ],
    1,
    ""
   ],
   [
    "¿Cuántas alarmas por categoría emite RTNET en cada resultado?",
    [
     "Una",
     "Una por objeto",
     "Ninguna",
     "Diez"
    ],
    0,
    "Aunque varios objetos entren en alarma."
   ],
   [
    "La categoría ANALOG se activa por…",
    [
     "Nuevos errores de medición",
     "Cambios de tap",
     "Nuevas islas",
     "Cortes de equipos"
    ],
    0,
    ""
   ],
   [
    "Las alarmas de aplicaciones de red aparecen en el display de alarmas con…",
    [
     "Prioridad 1",
     "Prioridad 4",
     "Sin prioridad",
     "Prioridad 10"
    ],
    1,
    "Según 9.1.4."
   ]
  ],
  "l": {
   "min": 20,
   "src": [
    [
     "OG",
     "2.2.1",
     "Reconocer alarmas de RTNET",
     "5"
    ],
    [
     "OG",
     "10.2–10.3",
     "Online Network Sequence y Basecase Violations",
     "101"
    ],
    [
     "DRM",
     "1.4",
     "Network Basecase Violations",
     "16–23"
    ],
    [
     "DP",
     "2.8.4.2",
     "Monitor de estado (STATEMON)",
     "26 (PDF 29)"
    ],
    [
     "DRM",
     "7.23",
     "Network Alarm Inhibit Control",
     "257"
    ]
   ],
   "sum": "El monitor de estado compara cada resultado con sus límites y genera violaciones. RTNET agrupa las alarmas en categorías y emite una por categoría por corrida, para no inundar al operador.",
   "ideas": [
    [
     "Qué se vigila",
     "Flujos en ramas, tensiones (normal y emergencia), separación angular entre pares de barras, flujo total de grupos de ramas y curvas P/Q de generadores."
    ],
    [
     "Advertencias antes de la violación",
     "Con tolerancias podés recibir un aviso cuando un valor se acerca al límite."
    ],
    [
     "Una alarma por categoría",
     "Aunque entren varios objetos en violación, RTNET emite una sola alarma por categoría en cada resultado."
    ],
    [
     "Inhibir alarmas",
     "Existe una pantalla para inhibir alarmas de RTNET y RTCA: úsala con criterio y documentalo."
    ]
   ],
   "steps": {
    "t": "Ficha de consola: reconocer alarmas (OG 2.2.1)",
    "s": [
     "En Online Network Sequence elegí la categoría de alarma.",
     "Se abre la pantalla correspondiente (por ejemplo, Basecase Violations).",
     "Pulsá ACK.",
     "Revisá cada violación y su componente."
    ]
   },
   "flow": [
    "Solución",
    "State Monitor",
    "Violación",
    "Alarma por categoría",
    "ACK"
   ],
   "voc": [
    [
     "Basecase violations",
     "Violaciones del caso base"
    ],
    [
     "Acknowledge (ACK)",
     "Reconocer"
    ],
    [
     "Tolerance",
     "Tolerancia de advertencia"
    ],
    [
     "Alarm inhibit",
     "Inhibición de alarmas"
    ]
   ],
   "chk": [
    [
     "¿Por qué no ves una violación que existe?",
     "Posiblemente su AOR no está entre tus permisos."
    ],
    [
     "¿Qué vigila el monitor de estado en los generadores?",
     "Su curva de capacidad P/Q."
    ]
   ]
  }
 },
 {
  "t": "Análisis de contingencias (RTCA)",
  "c": "Aplicaciones",
  "o": "Saber cómo e-terra responde a “¿y si se cae este elemento?”.",
  "ep": "n1",
  "mi": "n1",
  "b": "<p>Criterio <b>N-1</b>: la red debe soportar la pérdida de cualquier elemento sin violar límites. El análisis simula cada salida y revisa el estado post-contingencia.</p>",
  "e": "<p>Las contingencias se definen en listas, se agrupan para activar o desactivar y se validan antes de usarse. Las <b>condicionales</b> desconectan un dispositivo si se supera un límite, y así modelan relés.</p><p>Dos etapas: <b>screening</b> (clasifica en inocua o potencialmente perjudicial; chequeo global o local) y <b>procesamiento completo</b>. Usa una matriz Z-bus dispersa para ramas y un modelo desacoplado para tensión. Ante pérdida de generación redistribuye con factores de participación.</p><p>Salidas: perjudiciales, normales y advertencias; gráfico de barras de violaciones en ramas. Los resultados quedan para SENH. Existe en tiempo real (RTCA) y estudio (STCA).</p>",
  "x": "Elegí 5 contingencias críticas del SIN (líneas de 500 o 220 kV, una gran unidad) y escribí qué violaciones esperarías.",
  "k": [
   "Leer sección 2.9 completa",
   "Escribir las 5 contingencias",
   "Distinguir screening de procesamiento completo"
  ],
  "q": [
   [
    "Una contingencia condicional sirve para…",
    [
     "Modelar acciones de relés",
     "Ignorar elementos",
     "Cambiar la topología del SCADA",
     "Calcular cortocircuitos"
    ],
    0,
    ""
   ],
   [
    "El screening clasifica contingencias en…",
    [
     "Inocuas o potencialmente perjudiciales",
     "Trifásicas o monofásicas",
     "Reales o ficticias",
     "Rápidas o lentas"
    ],
    0,
    ""
   ],
   [
    "Ante pérdida de un generador, el redespacho usa…",
    [
     "Factores de participación",
     "Taps",
     "El AOR",
     "OPGUID"
    ],
    0,
    ""
   ],
   [
    "Los resultados de CA los usa luego…",
    [
     "SENH",
     "El historiador solamente",
     "e-terramodeler",
     "SCAPI"
    ],
    0,
    "Mejoramiento de la Seguridad."
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "DP",
     "2.9",
     "Análisis de contingencias completo",
     "29–33 (PDF 32–36)"
    ],
    [
     "DRM",
     "1.15",
     "Network Limits",
     "56–66"
    ]
   ],
   "sum": "RTCA simula, una por una, las salidas de equipos definidas y avisa cuáles dejarían la red en violación. Para ser rápido, primero hace un chequeo aproximado y sólo las peligrosas pasan al cálculo AC completo.",
   "ideas": [
    [
     "Definición flexible",
     "Cada contingencia puede combinar salidas y entradas de equipos y maniobras de interruptores; puede dividir barras o crear islas."
    ],
    [
     "Contingencias condicionales",
     "Desconectan un equipo si otro supera un límite: así se modelan protecciones."
    ],
    [
     "Screening",
     "Clasifica en inocuas o potencialmente perjudiciales, con chequeo global o local; ordena por severidad para analizar sólo las peores."
    ],
    [
     "Cálculo completo",
     "Flujo AC desacoplado rápido que respeta controles, taps, límites y rampas de unidades."
    ],
    [
     "Participación",
     "Si se pierde generación, se redistribuye con factores de participación (hay tres juegos)."
    ]
   ],
   "steps": {
    "t": "Cómo leer la lectura de 2.9",
    "s": [
     "2.9.1–2.9.2: para qué sirve y modos RTCA/STCA.",
     "2.9.3: listas, grupos y condicionales.",
     "2.9.4: screening y procesamiento completo.",
     "2.9.5–2.9.6: límites y resultados.",
     "2.9.7: pantallas de entrada y salida."
    ]
   },
   "flow": [
    "Caso base (RTNET)",
    "Lista de contingencias",
    "Screening",
    "Procesamiento AC",
    "Perjudiciales",
    "SENH"
   ],
   "voc": [
    [
     "Contingency",
     "Contingencia"
    ],
    [
     "Screening",
     "Chequeo rápido"
    ],
    [
     "Harmful",
     "Perjudicial"
    ],
    [
     "Conditional contingency",
     "Contingencia condicional"
    ],
    [
     "Participation factors",
     "Factores de participación"
    ]
   ],
   "chk": [
    [
     "¿Por qué existe el screening?",
     "Para descartar rápido las inocuas y gastar tiempo sólo en las peligrosas."
    ],
    [
     "¿Qué modelan las contingencias condicionales?",
     "Acciones de relés de protección."
    ]
   ]
  }
 },
 {
  "t": "SENH, VVD y OPF: del diagnóstico a la acción",
  "c": "Aplicaciones",
  "o": "Pasar de detectar problemas a recomendar controles.",
  "ep": "accion",
  "mi": "sobrecarga",
  "b": "<p>Acción <b>preventiva</b>: se aplica antes, en el caso base, para que una contingencia no cause violaciones. Acción <b>correctiva</b>: plan que se ejecuta si la contingencia ocurre.</p>",
  "e": "<p><b>SENH</b> (Security Enhancement): con base en RTNET, su despacho restringido recomienda redespacho para reducir sobrecargas; también acciones preventivas y planes post-contingencia. Puede retroalimentar al AGC en lazo cerrado.</p><p><b>VVD</b> (Voltage VAR Dispatch): sólo tiempo real; optimiza tensión y reactivo para reducir pérdidas de MW o corregir violaciones de tensión. Trabaja con las bases CTLMOM y OPFMOM.</p><p><b>OPF</b>: se usa sobre todo en estudio, dentro de STNET, para minimizar pérdidas optimizando P y Q.</p>",
  "x": "Para una sobrecarga en una línea de 220 kV, proponé una acción preventiva y una correctiva, y qué aplicación las sugeriría.",
  "k": [
   "Leer la visión general de VVD y OPF",
   "Resolver el ejercicio",
   "Comparar SENH vs VVD vs OPF en una tabla"
  ],
  "q": [
   [
    "VVD se ejecuta…",
    [
     "Sólo en tiempo real",
     "Sólo en estudio",
     "Una vez al mes",
     "En el DMS"
    ],
    0,
    ""
   ],
   [
    "Un plan post-contingencia es una acción…",
    [
     "Preventiva",
     "Correctiva",
     "Topológica",
     "De medición"
    ],
    1,
    ""
   ],
   [
    "SENH puede retroalimentar recomendaciones a…",
    [
     "AGC",
     "SCAPI",
     "El historiador",
     "OPGUID"
    ],
    0,
    "Lazo cerrado."
   ],
   [
    "OPF se usa sobre todo…",
    [
     "En estudio, dentro de STNET",
     "Sólo en el DMS",
     "En el AGC",
     "En el procesador topológico"
    ],
    0,
    "STNET lo corre después del flujo de potencia."
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "DP",
     "3.1",
     "Mejoramiento de la seguridad (SENH)",
     "56–58 (PDF 59–61)"
    ],
    [
     "DP",
     "2.11",
     "Flujo de potencia óptimo (OPF)",
     "48–52 (PDF 51–55)"
    ],
    [
     "DP",
     "2–2.1",
     "VVD en la visión general",
     "1–3 (PDF 4–6)"
    ]
   ],
   "sum": "Detectar no alcanza: hay que proponer qué hacer. SENH recomienda controles para eliminar violaciones actuales y armar planes para contingencias. OPF optimiza (costos, pérdidas, maniobras) respetando límites; VVD es su versión de tiempo real para tensión y reactivo.",
   "ideas": [
    [
     "Tres fases de SENH",
     "Corregir violaciones actuales, optimizar sin romper la factibilidad y, para contingencias, proponer acciones post-contingencia o preventivas."
    ],
    [
     "Contingencias no manejables",
     "Si no hay acción post-contingencia posible, SENH busca acciones preventivas que las vuelvan manejables."
    ],
    [
     "OPF por piezas",
     "Todo problema de OPF se define con controles, restricciones y función objetivo. Usa un Newton de segundo orden y modela taps y capacitores como valores discretos reales."
    ],
    [
     "Mover pocos controles",
     "El OPF tiende a mover sólo los controles efectivos, como lo haría un operador, y deja el resto quieto."
    ]
   ],
   "steps": {
    "t": "Cómo plantear un problema de OPF",
    "s": [
     "Elegí los controles que se pueden mover.",
     "Elegí las restricciones que deben cumplirse.",
     "Elegí la función objetivo (pérdidas, costo, maniobras).",
     "Corré y revisá qué controles se movieron."
    ]
   },
   "flow": [
    "RTNET / RTCA",
    "SENH: corregir",
    "SENH: optimizar",
    "Planes post-contingencia",
    "Acciones preventivas"
   ],
   "voc": [
    [
     "Security Enhancement",
     "Mejoramiento de la seguridad"
    ],
    [
     "Corrective action",
     "Acción correctiva"
    ],
    [
     "Preventive action",
     "Acción preventiva"
    ],
    [
     "Objective function",
     "Función objetivo"
    ],
    [
     "Binding constraint",
     "Restricción activa"
    ]
   ],
   "chk": [
    [
     "¿Qué es una contingencia no manejable?",
     "Una para la que no hay acción post-contingencia que restablezca la seguridad."
    ],
    [
     "¿Con qué tres piezas se define un OPF?",
     "Controles, restricciones y función objetivo."
    ]
   ]
  }
 },
 {
  "t": "Modo estudio: STNET y análisis what-if",
  "c": "Aplicaciones",
  "o": "Correr estudios sobre una foto del tiempo real sin tocar la operación.",
  "ep": "estudio",
  "mi": "mantenimiento",
  "b": "<p>El estudio responde preguntas antes de actuar: “si saco este transformador mañana para mantenimiento, ¿qué pasa?”.</p>",
  "e": "<p>STNET corre en orden: <b>despacho económico → flujo de potencia → OPF → contingencias</b>, según qué tareas tengan activado Task Include.</p><p>Procedimiento base: Network Study → Start Process → Data Retrieval → nombre de la familia de tiempo real → Get Real-Time Data → modificar → Run Solution Sequence → revisar → Stop Process al terminar.</p><p>Puede leer datos de Outage Scheduler, pronóstico de carga, unit commitment e intercambio por archivos planos. La utilidad de comparación de casos (cap. 8) contrasta dos soluciones por área, estación, barra, línea, etc.</p>",
  "x": "Escribí el procedimiento para estudiar el mantenimiento de un transformador de una subestación: datos, cambios, qué revisar y cómo comparar con el caso base.",
  "k": [
   "Leer 4.1.1",
   "Leer cap. 8 comparación de casos",
   "Escribir el procedimiento de estudio"
  ],
  "q": [
   [
    "Orden de STNET:",
    [
     "ED → PF → OPF → CA",
     "CA → PF → ED → OPF",
     "PF → CA → ED",
     "OPF → ED → CA → PF"
    ],
    0,
    ""
   ],
   [
    "Para traer el tiempo real a un estudio se usa…",
    [
     "Get Real-Time Data",
     "Replace with Estimator",
     "ACK",
     "Save Reference"
    ],
    0,
    ""
   ],
   [
    "Qué tareas corren en Run Solution Sequence lo define…",
    [
     "Los toggles Task Include",
     "El AOR",
     "SCAPI",
     "La prioridad de alarmas"
    ],
    0,
    ""
   ],
   [
    "La comparación de casos sirve para…",
    [
     "Contrastar dos soluciones",
     "Crear usuarios",
     "Conectar RTU",
     "Calibrar medidores"
    ],
    0,
    ""
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "DP",
     "3",
     "Red de estudio (STNET)",
     "54–55 (PDF 57–58)"
    ],
    [
     "OG",
     "4.1.1–4.1.6",
     "Estudio con datos de tiempo real y savecases",
     "56–60"
    ],
    [
     "DRM",
     "6.1–6.2",
     "Network Study y Savecase Manager",
     "190–199"
    ],
    [
     "OG",
     "8",
     "Comparación de casos",
     "95–96"
    ],
    [
     "DP",
     "3.2",
     "Planificador de interrupciones (OS)",
     "58–61 (PDF 61–64)"
    ]
   ],
   "sum": "STNET es tu laboratorio: tomás una foto del tiempo real o un caso guardado, hacés cambios y corrés despacho, flujo, OPF y contingencias en una sola acción. Nada de eso toca la operación real.",
   "ideas": [
    [
     "Orden de ejecución",
     "Despacho económico, flujo de potencia, OPF y contingencias, según qué tareas tengas incluidas."
    ],
    [
     "Fuentes del caso",
     "Tiempo real (estimador y generación), savecases de red o de generación, o un modelo de base de datos."
    ],
    [
     "Mantenimientos",
     "El planificador de interrupciones guarda salidas programadas y forzadas; STNET puede leerlas para estudiar una fecha futura."
    ],
    [
     "Comparar dos casos",
     "La utilidad de comparación muestra diferencias por área, estación, barra, línea, transformador y más."
    ]
   ],
   "steps": {
    "t": "Ficha de consola: estudio desde tiempo real (OG 4.1.1, resumida)",
    "s": [
     "Abrí Network Study y pulsá Start Process.",
     "Entrá a Data Retrieval.",
     "Escribí el nombre de la familia de tiempo real.",
     "Pulsá Get Real-Time Data.",
     "Hacé tus cambios (interruptores, cargas, generación).",
     "Run Solution Sequence y revisá resultados.",
     "Stop Process al terminar."
    ]
   },
   "flow": [
    "Tiempo real o savecase",
    "Cambios",
    "ED",
    "PF",
    "OPF",
    "CA",
    "Comparar"
   ],
   "voc": [
    [
     "Start Process",
     "Iniciar proceso"
    ],
    [
     "Data Retrieval",
     "Recuperación de datos"
    ],
    [
     "Family",
     "Familia (origen de datos)"
    ],
    [
     "Task Include",
     "Incluir tarea"
    ],
    [
     "Outage Scheduler",
     "Planificador de interrupciones"
    ]
   ],
   "chk": [
    [
     "¿STNET forma parte del sistema en línea?",
     "No: es una función de estudio fuera de línea."
    ],
    [
     "¿Para qué sirve la comparación de casos?",
     "Para ver qué cambió entre un caso de referencia y uno de trabajo."
    ]
   ]
  }
 },
 {
  "t": "Cortocircuito y guías de operador (OPGUID)",
  "c": "Aplicaciones",
  "o": "Conocer RTSCT/STSCT y crear instrucciones automáticas para el operador.",
  "ep": "corto",
  "mi": "n1",
  "b": "<p>Fallas típicas: trifásica (la más severa en general) y monofásica a tierra (la más frecuente). Se analizan con <b>componentes simétricas</b>: secuencias positiva, negativa y cero. El dato clave: ¿la corriente supera la capacidad de interrupción del interruptor?</p>",
  "e": "<p><b>RTSCT</b> (tiempo real) y <b>STSCT</b> (estudio) calculan corrientes y tensiones de falla y alertan si superan el nivel predefinido de los interruptores. Necesitan base de fallas, SEQMTX y datos de secuencia en NETMOM.</p><p><b>OPGUID</b>: instrucciones de texto que se activan cuando se cumplen condiciones. Es una extensión de RAS; disponible en RTNET, PLRTNET, STNET y PWRFLOW. Se habilita el flag OPGUID en Network Application Configuration y se reinicia la aplicación. En OPG Editor: una sola etapa, triggers con compuertas (AND, OR, NOT, GT, LT…) contra constante o % del límite normal, emergencia o deslastre. Se revisan en Network State Guidelines; el ACK pasa de rojo a blanco y no re-alarma si sigue activa.</p>",
  "x": "Diseñá en papel una OPGUID: “si la línea X supera 90% de su límite normal Y el transformador Z está abierto → mostrar texto con la acción a tomar”.",
  "k": [
   "Leer cap. 9 completo",
   "Leer 5.1 OPG Editor",
   "Diseñar tu primera OPGUID"
  ],
  "q": [
   [
    "¿Cuántas etapas debe tener una OPGUID?",
    [
     "Una",
     "Dos",
     "Tres",
     "Ilimitadas"
    ],
    0,
    "Para OPGUID sólo una etapa."
   ],
   [
    "Para habilitar OPGUID en una aplicación…",
    [
     "Flag OPGUID + reiniciar la aplicación",
     "Reiniciar el SCADA",
     "Llamar a GE",
     "Editar el AOR"
    ],
    0,
    ""
   ],
   [
    "Una OPGUID que sigue activa en la siguiente corrida…",
    [
     "Vuelve a alarmar",
     "No genera nueva alarma",
     "Se borra",
     "Abre un interruptor"
    ],
    1,
    ""
   ],
   [
    "RTSCT alerta cuando…",
    [
     "La corriente de falla supera el nivel del interruptor",
     "Hay una isla nueva",
     "Falla el chi-cuadrado",
     "Se vence una licencia"
    ],
    0,
    ""
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "OG",
     "9",
     "Operator Guide (OPGUID)",
     "97–100"
    ],
    [
     "DRM",
     "5",
     "OPG Editor, Definition Summary y Gate Details",
     "184–189"
    ],
    [
     "DRM",
     "1.19–1.21",
     "Network State Guidelines y detalles",
     "91–93"
    ],
    [
     "OG",
     "5.2",
     "Esquemas de acción remedial (RAS)",
     "80–82"
    ]
   ],
   "sum": "Las guías de operador son instrucciones escritas que aparecen solas cuando se cumple una condición en la red. Son tu forma de convertir experiencia operativa en reglas automáticas. El cortocircuito, en tiempo real o estudio, avisa si alguna falla superaría la capacidad de los interruptores.",
   "ideas": [
    [
     "Qué es una OPGUID",
     "Una extensión de RAS con una sola etapa, disparadores y textos o acciones de monitoreo. Se usa en RTNET, PLRTNET, STNET y PWRFLOW."
    ],
    [
     "Condiciones con compuertas",
     "Los disparadores combinan compuertas AND, OR, NOT y comparaciones (GT, LT, EQ…) contra una constante o contra un % del límite normal, de emergencia o de deslastre."
    ],
    [
     "Alarma una vez",
     "Al activarse por primera vez (con Alarm marcado) se alarma; si sigue activa en la próxima corrida no vuelve a alarmar."
    ],
    [
     "Cortocircuito: qué necesita",
     "Una base de fallas, la matriz de secuencias SEQMTX y datos de secuencia verificados en NETMOM."
    ]
   ],
   "steps": {
    "t": "Ficha: crear una OPGUID (OG 9.1.1–9.1.2, resumida)",
    "s": [
     "Habilitá el flag OPGUID en Network Application Configuration y reiniciá la aplicación.",
     "Abrí Network State Guidelines → Operator Guide Definition.",
     "Insertá el registro con “+/-”, marcá Active, Alarm y Log.",
     "Escribí ID, descripción y texto de alarma.",
     "Agregá la etapa y sus disparadores.",
     "Corré la secuencia y revisá Network State Guidelines."
    ]
   },
   "flow": [
    "Condición en la red",
    "Compuertas",
    "OPGUID activa",
    "Texto al operador",
    "ACK"
   ],
   "voc": [
    [
     "Operator guide",
     "Guía de operador"
    ],
    [
     "Trigger condition",
     "Condición de disparo"
    ],
    [
     "Gate",
     "Compuerta lógica"
    ],
    [
     "Remedial Action Scheme",
     "Esquema de acción remedial"
    ],
    [
     "Short circuit",
     "Cortocircuito"
    ]
   ],
   "chk": [
    [
     "¿Qué hay que hacer después de habilitar el flag OPGUID?",
     "Reiniciar la aplicación."
    ],
    [
     "¿Contra qué puede compararse un disparador?",
     "Una constante o un porcentaje de un límite."
    ]
   ]
  }
 },
 {
  "t": "Jefe de sección: cómo se gestiona esto",
  "c": "Liderazgo",
  "o": "Traducir lo técnico en una sección que funcione.",
  "ep": "secuencia",
  "mi": "sobrecarga",
  "b": "<p>Un jefe de aplicaciones SCADA/EMS responde por tres cosas: que el <b>modelo</b> refleje la red real, que las <b>soluciones</b> sean confiables para Operación y que el <b>equipo</b> sepa mantenerlo sin depender del proveedor.</p>",
  "e": "<p>Propuesta de indicadores mensuales: % de convergencia del estimador, cantidad de mediciones malas recurrentes, % de red observable, contingencias activas y validadas, OPGUIDs vigentes, tiempo entre un cambio de red en campo y su alta en el modelo.</p><p>Proceso de cambios: pedido → modelado en e-terramodeler → prueba en estudio → pase a tiempo real → registro. En la capacitación del proveedor, buscá formar multiplicadores: gente que después enseñe a los demás.</p>",
  "x": "Borrador de una página: misión de la sección, 5 indicadores, 3 procesos y un plan de capacitación interna de 3 meses.",
  "k": [
   "Leer mantenimiento de RTNET (OG 3.4)",
   "Escribir el borrador de una página",
   "Listar a quién tenés que conocer (Operación, Protecciones, SCADA, TI)"
  ],
  "q": [
   [
    "El indicador que más dice sobre la salud de las aplicaciones de red es…",
    [
     "% de convergencia del estimador",
     "Cantidad de usuarios",
     "Uso de CPU",
     "Cantidad de pantallas"
    ],
    0,
    "Todo depende de RTNET."
   ],
   [
    "Un cambio de modelo debería probarse primero en…",
    [
     "Tiempo real directamente",
     "El ambiente de estudio",
     "Producción de noche",
     "No hace falta probar"
    ],
    1,
    ""
   ],
   [
    "Train-the-trainer significa que…",
    [
     "Se forma a multiplicadores que después enseñan",
     "El proveedor capacita a todos",
     "No hay capacitación",
     "La capacitación es sólo virtual"
    ],
    0,
    "El conocimiento queda en tu equipo."
   ],
   [
    "Un interruptor nuevo en campo tiene que aparecer en el modelo…",
    [
     "Antes o al mismo tiempo que entra en servicio",
     "Al año siguiente",
     "Sólo si falla",
     "Nunca: lo hace el SCADA solo"
    ],
    0,
    "Si el modelo no refleja la red, el estimador se equivoca."
   ]
  ],
  "l": {
   "min": 30,
   "src": [
    [
     "OG",
     "3.4",
     "Procedimientos de mantenimiento de RTNET",
     "39–50"
    ],
    [
     "OG",
     "3.2",
     "Sintonía del análisis de red",
     "28"
    ],
    [
     "DRM",
     "7.9",
     "RTNET Solution Quality Report",
     "217"
    ],
    [
     "DRM",
     "8.1",
     "Real-Time Network Dashboard",
     "288–293"
    ]
   ],
   "sum": "Como jefe vas a responder por la salud del modelo y de las soluciones. El OG trae una rutina de mantenimiento (errores groseros, modelos de incertidumbre, taps, cargas, programaciones) y el DRM tiene un reporte de calidad y un tablero de tiempo real: son tu punto de partida para indicadores.",
   "ideas": [
    [
     "Mantenimiento recurrente",
     "Vigilar errores groseros de analógicas, actualizar modelos de incertidumbre, revisar errores de tap, modelos de carga de barras y programaciones de interruptores."
    ],
    [
     "Medir la calidad",
     "El reporte de calidad de RTNET y el tablero de tiempo real te dan la base para un indicador mensual."
    ],
    [
     "Formar multiplicadores",
     "El mejor uso de la capacitación del proveedor es formar gente que después enseñe. Tu equipo tiene que estar en la configuración, la carga de datos y las pruebas."
    ],
    [
     "Sesgo de medidas",
     "Las estadísticas de largo plazo del estimador (sesgo y desviación) señalan medidores a calibrar."
    ]
   ],
   "steps": {
    "t": "Rutina semanal propuesta",
    "s": [
     "Revisar el reporte de calidad de RTNET.",
     "Listar analógicas anómalas recurrentes y pasarlas a mantenimiento SCADA.",
     "Revisar errores de tap y de carga de barras.",
     "Registrar cambios del modelo y su prueba en estudio.",
     "Actualizar el tablero de indicadores de la sección."
    ]
   },
   "flow": [
    "Calidad de RTNET",
    "Errores recurrentes",
    "Corrección",
    "Prueba en estudio",
    "Tiempo real",
    "Indicador"
   ],
   "voc": [
    [
     "Gross analog errors",
     "Errores groseros de analógicas"
    ],
    [
     "Uncertainty model",
     "Modelo de incertidumbre"
    ],
    [
     "Solution quality report",
     "Reporte de calidad de la solución"
    ],
    [
     "Tuning",
     "Sintonía"
    ],
    [
     "OJT",
     "Entrenamiento en el trabajo"
    ]
   ],
   "chk": [
    [
     "¿Qué indica un sesgo grande en una medida?",
     "Que el medidor o su escala necesitan corrección."
    ],
    [
     "¿Cuándo conviene que tu equipo acompañe al proveedor?",
     "Durante la configuración, la carga de datos y las pruebas."
    ]
   ]
  }
 },
 {
  "t": "Examen final y tu plan 30/60/90",
  "c": "Cierre",
  "o": "Medir lo aprendido y fijar el camino de los próximos 3 meses.",
  "ep": "n1",
  "mi": "n1",
  "b": "<p>Hacé el examen general completo. Si sacás menos de 80%, repetí los días donde fallaste.</p>",
  "e": "<p><b>30 días</b>: recorrer todas las pantallas de red en tu consola; correr una secuencia manual y un estudio STNET.</p><p><b>60 días</b>: revisar con Operación la lista de contingencias; crear 3 OPGUIDs; armar el tablero de indicadores de la sección.</p><p><b>90 días</b>: dar tu primera capacitación interna; documentar los procedimientos; proponer mejoras al modelo con base en mediciones malas recurrentes.</p>",
  "x": "Escribí tu plan 30/60/90 con fechas concretas de enero a marzo de 2027.",
  "k": [
   "Hacer el examen general",
   "Escribir el plan 30/60/90"
  ],
  "q": [
   [
    "Para verificar mediciones SCADA, la herramienta clave es…",
    [
     "El estimador de estado",
     "El AGC",
     "El OPF",
     "El historiador"
    ],
    0,
    ""
   ],
   [
    "El orden correcto de una secuencia de tiempo real es…",
    [
     "RTNET → RTCA → RTSENH → VVD",
     "VVD → RTNET → RTCA",
     "RTCA → RTNET",
     "STNET → RTNET"
    ],
    0,
    ""
   ],
   [
    "¿Qué categoría de alarma indica errores de modelo?",
    [
     "MODEL",
     "OUTAGE",
     "ANALOG",
     "ISLAND"
    ],
    0,
    ""
   ],
   [
    "Cambiar el estado de un interruptor en un estudio…",
    [
     "No afecta al campo",
     "Abre el interruptor real",
     "Bloquea el SCADA",
     "Envía una orden al DMS"
    ],
    0,
    ""
   ]
  ],
  "l": {
   "min": 20,
   "src": [
    [
     "OG",
     "10",
     "Pantallas y tareas asociadas (índice práctico)",
     "101–"
    ],
    [
     "DRM",
     "8",
     "Network Dashboard (tiempo real y estudio)",
     "288–"
    ],
    [
     "DP",
     "3.3",
     "Modelo de equivalente externo (EQUIVMDL)",
     "61–62 (PDF 64–65)"
    ]
   ],
   "sum": "Cierre: el capítulo 10 del OG es un índice “pantalla → tareas” ideal para repasar todo lo que viste. El tablero de red te da una vista de conjunto, y el equivalente externo explica cómo se representa la red vecina.",
   "ideas": [
    [
     "Índice práctico",
     "Para cada pantalla, el OG lista qué tareas se hacen desde ahí: úsalo como checklist de dominio de consola."
    ],
    [
     "Tableros",
     "Hay uno para tiempo real y otro para estudio: buen punto de partida para tu presentación de cierre."
    ],
    [
     "Equivalente externo",
     "Reduce la red externa a un modelo equivalente para no modelarla completa."
    ]
   ],
   "steps": {
    "t": "Repaso final con la lectura",
    "s": [
     "Recorré el cap. 10 del OG y marcá las tareas que ya sabés hacer.",
     "Las que no, anotalas como objetivos del plan 30/60/90.",
     "Hacé el examen general de la app."
    ]
   },
   "flow": [
    "Pantalla",
    "Tareas",
    "¿La domino?",
    "Plan 30/60/90"
   ],
   "voc": [
    [
     "Dashboard",
     "Tablero"
    ],
    [
     "External equivalent",
     "Equivalente externo"
    ],
    [
     "Associated tasks",
     "Tareas asociadas"
    ]
   ],
   "chk": [
    [
     "¿Qué capítulo del OG relaciona pantallas con tareas?",
     "El capítulo 10."
    ]
   ]
  }
 }
];
export const TARJETAS=[["OLNETSEQ","Controlador de la secuencia de red en tiempo real."],["RTNET","Topología + estimador de estado en tiempo real."],["RTCA","Análisis de contingencias en tiempo real."],["RTSENH","Mejoramiento de la seguridad: recomienda controles."],["VVD","Despacho tensión-reactivo, sólo tiempo real."],["STNET","Secuencia de estudio: ED → PF → OPF → CA."],["PWRFLOW","Flujo de potencia de estudio (Newton)."],["OPF","Flujo óptimo: se usa en estudio, dentro de STNET."],["NETMOM","Base de datos del modelo de red."],["CTLMOM","Modelo de controles para VVD/OPF."],["SEQMTX","Matriz de secuencias para cortocircuito."],["SCAPI","Servidor que entrega datos de SCADA a RTNET."],["AOR","Área de responsabilidad: filtra lo visible."],["OPGUID","Guía de operador activada por condiciones."],["RTSCT / STSCT","Cortocircuito en tiempo real / estudio."],["ZBR","Rama de impedancia cero."],["Barra PQ","P y Q conocidas (carga)."],["Barra PV","P y V conocidas (generador regulando)."],["Barra slack","Ángulo fijo; cierra el balance."],["Flujo DC","Sólo P y ángulos, V = 1 p.u., sin pérdidas."],["Observabilidad","Si las mediciones alcanzan para calcular el estado."],["Pseudo-medida","Valor sustituto donde no hay medición."],["Chi-cuadrado","Prueba que detecta presencia de datos malos."],["Multiplicador de ponderación","En cero, saca la medición del SE."],["Replace with Estimator","El analógico pasa a tomar el valor estimado."],["Contingencia condicional","Desconecta si se supera un límite: modela relés."],["Screening","Pre-examen rápido de contingencias."],["N-1","Soportar la pérdida de cualquier elemento."],["Z<sub>base</sub>","kV² / MVA base."],["Inyección cero","Barra sin carga ni generación."],["e-terramodeler","Herramienta de modelado SCADA/EMS."],["Prioridad 4","Nivel de las alarmas de aplicaciones de red."]];
export const DOCS={"DP":{"n":"Descripción de Producto","s":"GE · español · escaneado","c":"#2e6f8e"},"OG":{"n":"Operator’s Guide 3.1","s":"GE · inglés","c":"#e3120b"},"DRM":{"n":"Display Reference Manual 3.1","s":"GE · inglés","c":"#7a4fa0"}};
