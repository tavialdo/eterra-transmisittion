// Puente con el teléfono. En un navegador común usa equivalentes web.
const N = window.Nativo;
export const esApp = !!N;
const oyentes = {};
window.__voz = (id, tipo, pos) => { const f = oyentes[id]; if (f) f(tipo, pos); if (tipo === 'fin' || tipo === 'error') delete oyentes[id]; };
let n = 0;
const VOZ = [[/OLNETSEQ/g, 'o ele net sec'], [/RTSENH/g, 'erre te senj'], [/RTNET/g, 'erre te net'], [/RTCA/g, 'erre te ce a'], [/STNET/g, 'ese te net'], [/SENH/g, 'senj'], [/VVD/g, 've ve de'], [/OPGUID/g, 'o pe guid'], [/PWRFLOW/g, 'páguer flou'], [/NETMOM/g, 'net mom'], [/SCADA/g, 'escada'], [/\bEMS\b/g, 'e eme ese'], [/\bRTU\b/g, 'erre te u'], [/\bOPF\b/g, 'o pe efe'], [/MVAR/g, 'megavares'], [/\bMW\b/g, 'megavatios'], [/\bkV\b/g, 'kilovoltios'], [/p\.u\./g, 'por unidad'], [/N-1/g, 'ene menos uno'], [/Ybus/g, 'i bus'], [/e-terratransmission/g, 'e terra transmíshon'], [/e-terra/g, 'e terra']];
const decir = s => VOZ.reduce((a, [x, y]) => a.replace(x, y), s);
// Devuelve qué palabra del texto original corresponde a una posición del texto hablado
export function hablar(texto, ritmo, alPalabra, alFin) {
  const pal = texto.split(' '), ini = []; let s = '';
  for (const p of pal) { ini.push(s.length); s += decir(p) + ' '; }
  const id = 'v' + (++n), cual = pos => { let i = 0; while (i + 1 < ini.length && ini[i + 1] <= pos) i++; return i; };
  callar();
  if (N) { oyentes[id] = (t, pos) => { if (t === 'palabra') alPalabra(cual(pos)); else if (t === 'fin') alFin(true); else if (t === 'error') alFin(false); }; N.hablar(s.trim(), id, ritmo); return; }
  if (!window.speechSynthesis || !speechSynthesis.getVoices().some(v => v.lang.startsWith('es'))) { alFin(false); return; }
  const u = new SpeechSynthesisUtterance(s); u.lang = 'es-US'; u.rate = ritmo; u.voice = speechSynthesis.getVoices().find(v => v.lang.startsWith('es')) || null;
  u.onboundary = e => alPalabra(cual(e.charIndex)); u.onend = () => { if (oyentes.web === u) alFin(true); }; oyentes.web = u; speechSynthesis.speak(u);
}
export function callar() { for (const k in oyentes) delete oyentes[k]; if (N) N.callar(); else window.speechSynthesis?.cancel(); }
export const vibrar = ms => N ? N.vibrar(ms) : navigator.vibrate?.(ms);
export const pantalla = si => N?.pantallaEncendida(si);
export const abrir = u => N ? N.abrir(u) : window.open(u, '_blank', 'noopener');
export const estadoAvisos = () => N ? JSON.parse(N.estadoAvisos()) : { permiso: false, exactas: true, config: {}, web: true };
export const pedirPermiso = f => { window.__permiso = f; N ? N.pedirPermiso() : f(false); };
export const guardarAvisos = o => N?.guardarAvisos(JSON.stringify(o));
export const probarAviso = t => N?.probarAviso(t);
export const marcarEstudio = f => N?.marcarEstudio(f);
export const tomarRespuestas = () => N ? JSON.parse(N.tomarRespuestas()) : [];
export const version = () => N ? N.version() : 'web';
