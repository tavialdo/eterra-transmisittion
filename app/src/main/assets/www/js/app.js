import { DIAS, TARJETAS, DOCS } from './datos.js';
import { EPISODIOS } from './episodios.js';
import { cuadro, reproducir } from './cine.js';
import { nanduti } from './dibujo.js';
import { MISIONES, simulador } from './sim.js';
import * as nat from './nat.js';

const v = document.getElementById('v'), nav = document.getElementById('nav'), KEY = 'nanduti1';
const hoyISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dia0 = s => { const [a, m, d] = s.split('-').map(Number); return Date.UTC(a, m - 1, d) / 864e5; };
const mas = (s, n) => new Date((dia0(s) + n) * 864e5).toISOString().slice(0, 10);
let S = { inicio: null, h: {}, pts: 0, racha: 0, ult: '', eps: {}, mis: {}, tar: {}, mal: {}, voz: true, ritmo: 1, horas: { manana: '06:15', mediodia: '12:30', noche: '20:30' }, off: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const PASOS = [['v', 'Mirar', '#FF5A3C', 'M8 5v14l11-7z'], ['l', 'Entender', '#FFC531', 'M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z'], ['s', 'Practicar', '#2FD3B5', 'M5 6h5M14 18h5M7.5 6v12h9M16.5 18V6h-3M5 6a2 2 0 100-.1M19 18a2 2 0 100-.1'], ['q', 'Comprobar', '#FF7FB0', 'M5 13l5 5L20 7']];
const hecho = (i, p) => !!S.h[i]?.[p], completo = i => PASOS.every(p => hecho(i, p[0]));
const diaHoy = () => { const n = dia0(hoyISO()) - dia0(S.inicio); return n < 0 ? 0 : n > 14 ? Math.max(0, DIAS.findIndex((_, i) => !completo(i))) : n; };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
let tT; const toast = s => { const t = document.getElementById('toast'); t.textContent = s; t.classList.add('v'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('v'), 2600); };
function estudio() { const h = hoyISO(); if (S.ult !== h) { S.racha = S.ult === mas(h, -1) ? S.racha + 1 : 1; S.ult = h; nat.marcarEstudio(h); } }
function puntos(n) { S.pts += n; estudio(); guardar(); }
function marcar(i, p) { if (hecho(i, p)) { estudio(); guardar(); return; } S.h[i] = { ...S.h[i], [p]: 1 }; puntos(20); toast(completo(i) ? `Día ${i + 1} tejido entero. +20 puntos` : '+20 puntos'); }
const NIVEL = [[0, 'Aprendiz'], [250, 'Operador'], [600, 'Analista de red'], [1100, 'Especialista EMS'], [1700, 'Jefe de aplicaciones SCADA']], nivel = () => NIVEL.filter(n => S.pts >= n[0]).pop()[1];

// ---- Navegación
let vista = null, ruta = [], limpiar = null, video = null;
const TABS = [['hoy', 'Hoy', 'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4M12 7l3.5 1.5L17 12l-1.5 3.5L12 17l-3.5-1.5L7 12l1.5-3.5z'], ['cine', 'Videos', 'M3 5h18v14H3zM10 9v6l5-3z'], ['red', 'Red', 'M5 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM19 10a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM7.5 5.8l9 1.4M5.7 8l1.7 8M17.6 9.6l-8 7'], ['sub', '3D', 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'], ['entrenar', 'Entrenar', 'M4 12h3l2-6 4 13 3-9 1 2h3']];
nav.innerHTML = TABS.map(t => `<button data-r="${t[0]}">${svg(t[2])}${t[1]}</button>`).join('');
const PADRE = { dia: 'hoy', quiz: 'hoy', avisos: 'hoy' };
function ir(r, atras) {
  if (!S.inicio) r = 'inicio'; const [n, ...a] = r.split('/'); limpiar?.(); limpiar = null; nat.callar(); if (!atras && ruta[ruta.length - 1] !== r) { if (TABS.some(t => t[0] === r)) ruta = r === 'hoy' ? [] : ['hoy']; ruta.push(r); }
  vista = null; v.className = ''; v.onclick = v.onkeydown = v.oninput = v.onchange = null; nav.hidden = n === 'inicio'; nav.style.display = nav.hidden ? 'none' : ''; [...nav.children].forEach(b => { const on = b.dataset.r === (PADRE[n] || n); b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  (V[n] || V.hoy)(...a); v.scrollTop = 0; v.focus({ preventScroll: true });
}
nav.onclick = e => { const b = e.target.closest('[data-r]'); if (b) ir(b.dataset.r); };
const volver = () => { ruta.pop(); ir(ruta[ruta.length - 1] || 'hoy', 1); };
window.__atras = () => { if (video) { video.cerrar(); video = null; return true; } if (vista?.atras?.()) return true; if (ruta.length > 1) { volver(); return true; } return false; };
window.__ruta = r => { video?.cerrar(); video = null; recoger(); if (r.startsWith('cine/')) { ir('cine'); ver(r.slice(5)); } else ir(r); };
window.__pausa = () => video?.pausar();
window.__vuelve = () => { recoger(); if (ruta[ruta.length - 1] === 'hoy' || ruta[ruta.length - 1] === 'avisos') ir(ruta[ruta.length - 1], 1); };
function recoger() { const r = nat.tomarRespuestas(); if (!r.length) return; const b = r.filter(x => x.ok).length; puntos(b * 10); toast(`${b} de ${r.length} bien desde las notificaciones. +${b * 10} puntos`); }

// ---- Ñandutí de 15 días: cada cuña es un día y cada anillo, un paso
function tejido(cv, { foco = -1, anima = true, todo = false } = {}) {
  const c = cv.getContext('2d'), w = 372, z = Math.min(devicePixelRatio || 1, 3); cv.width = cv.height = w * z; let t0 = 0, vivo = true; const TAU = Math.PI * 2, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function pinta(ms) {
    if (!vivo || !cv.isConnected && t0) return; t0 = t0 || ms || 1; const t = (ms - t0) / 1000 || 0, k = anima && !quieto ? Math.min(1, t / 1.5) : 1; c.setTransform(z, 0, 0, z, 0, 0); c.clearRect(0, 0, w, w); c.translate(w / 2, w / 2);
    for (let i = 0; i < 15; i++) {
      const a = (i / 15) * TAU - Math.PI / 2, b = a + TAU / 15, m = (a + b) / 2; c.strokeStyle = i === foco ? '#F7EFDD' : '#2a5b62'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); c.lineTo(Math.cos(a) * 168, Math.sin(a) * 168); c.stroke();
      PASOS.forEach((p, j) => {
        const si = todo || hecho(i, p[0]), kk = Math.max(0, Math.min(1, k * 2.2 - i * .07 - j * .06)); for (let n = 0; n < 4; n++) {
          const r = 56 + j * 28 + n * 6.4, u = si ? kk : 1; if (n && !si) continue; c.strokeStyle = si ? p[2] : i === foco ? '#4d858b' : '#21505a'; c.lineWidth = si ? 3.1 : 1.3; c.lineCap = 'round'; c.beginPath(); const A = [Math.cos(a) * r, Math.sin(a) * r], B = [Math.cos(b) * r, Math.sin(b) * r], C = [Math.cos(m) * r * .9, Math.sin(m) * r * .9], P = (x, y, q) => x + (y - x) * q;
          c.moveTo(...A); c.quadraticCurveTo(P(A[0], C[0], u), P(A[1], C[1], u), P(P(A[0], C[0], u), P(C[0], B[0], u), u), P(P(A[1], C[1], u), P(C[1], B[1], u), u)); c.stroke();
        }
      });
      if (i === foco) { c.fillStyle = `rgba(255,197,49,${.10 + .07 * Math.sin(t * 3)})`; c.beginPath(); c.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); c.arc(0, 0, 166, a, b); c.lineTo(Math.cos(b) * 46, Math.sin(b) * 46); c.fill(); }
      c.font = '700 14px Bricolage'; c.fillStyle = i === foco ? '#FFC531' : completo(i) || todo ? '#F7EFDD' : '#7fa09c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, Math.cos(m) * 177, Math.sin(m) * 177);
    }
    c.fillStyle = '#12343A'; c.beginPath(); c.arc(0, 0, 45, 0, TAU); c.fill(); c.strokeStyle = '#FFC531'; c.lineWidth = 3; c.setLineDash([5, 6]); c.stroke(); c.setLineDash([]);
    if (foco >= 0) { c.fillStyle = '#A9C2BE'; c.font = '700 14px Bricolage'; c.fillText('día', 0, -21); c.fillStyle = '#F7EFDD'; c.font = '800 40px Bricolage'; c.fillText(foco + 1, 0, 9); } else nanduti(c, 0, 0, 38, 12, '#FFC531', 0, 3, 2);
    if (!quieto && (k < 1 || foco >= 0)) requestAnimationFrame(pinta);
  }
  requestAnimationFrame(pinta); return () => { vivo = false; };
}
const tocarTejido = (cv, e) => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, r = Math.hypot(x, y) / b.width; if (r > .52) return -1; if (r < .12) return -2; let a = Math.atan2(y, x) + Math.PI / 2; if (a < 0) a += Math.PI * 2; return Math.floor(a / (Math.PI * 2) * 15) % 15; };

function ver(id, i = null) {
  video?.cerrar(); video = reproducir(id, {
    voz: S.voz, ritmo: S.ritmo, alCambiarVoz: (a, b) => { S.voz = a; S.ritmo = b; guardar(); }, alCerrar: () => { video = null; },
    alTerminar: () => { video = null; if (!S.eps[id]) { S.eps[id] = 1; puntos(15); toast('Video completo. +15 puntos'); } DIAS.forEach((d, k) => { if (d.ep === id && (i === null ? k <= diaHoy() : k === i)) { S.h[k] = { ...S.h[k], v: 1 }; } }); estudio(); guardar(); ir(ruta[ruta.length - 1] || 'hoy', 1); }
  });
}
function paso(i, p) { const d = DIAS[i]; if (p === 'v') ver(d.ep, i); else if (p === 'l') ir('dia/' + i); else if (p === 's') ir('red/' + d.mi + '/' + i); else ir('quiz/' + i); }

const V = {
  inicio() {
    let pag = 0, sug = Math.max(0, Math.min(14, dia0(hoyISO()) - dia0('2026-12-17'))); const ps = [
      () => `<canvas class="tela" aria-hidden="true"></canvas><h1>Tejé tu dominio de <span style="white-space:nowrap">e-terra</span></h1><p>El ñandutí es una red de hilos. Una red eléctrica también. En 15 días vas a tejer la tuya, con videos, un simulador y una subestación en 3D.</p><button class="btn" data-n>Empezar</button>`,
      () => `<h1>¿Por qué día vas?</h1><p>Si ya avanzaste con tu plan, seguí desde ahí. Lo podés cambiar después.</p><div class="diasg">${DIAS.map((_, i) => `<button data-d="${i}" class="${i === sug ? 'on' : ''}" aria-pressed="${i === sug}">${i + 1}</button>`).join('')}</div><p>${DIAS[sug].t}</p><button class="btn" data-n>Seguir en el día ${sug + 1}</button>`,
      () => `<h1>Tres avisos por día</h1><p>A las 6:15, tu lección. A las 12:30, una pregunta que respondés desde la notificación. A las 20:30, un empujón corto.</p><button class="btn" data-n="si">Activar avisos</button><button class="btn2" data-n="no">Ahora no</button>`];
    const pinta = () => { v.innerHTML = `<div class="onb">${ps[pag]()}</div>`; const c = v.querySelector('canvas'); if (c) limpiar = tejido(c, { todo: true }); }; pinta();
    v.onclick = e => { const d = e.target.closest('[data-d]'), n = e.target.closest('[data-n]'); if (d) { sug = +d.dataset.d; pinta(); } if (!n) return; limpiar?.(); if (pag < 2) { pag++; pinta(); return; } S.inicio = mas(hoyISO(), -sug); guardar(); avisar(); if (n.dataset.n === 'si') nat.pedirPermiso(ok => { toast(ok ? 'Avisos activados' : 'Podés activarlos después desde la campana'); ir('hoy'); }); else ir('hoy'); };
  },
  hoy() {
    const i = diaHoy(), d = DIAS[i], sig = PASOS.find(p => !hecho(i, p[0])), av = nat.estadoAvisos(), det = [EPISODIOS.find(e => e.id === d.ep).n, `${d.l.min} minutos de lectura guiada`, MISIONES.find(m => m.id === d.mi).n, `${d.q.length} preguntas`];
    v.innerHTML = `<div class="cab"><div><span class="pt">${S.pts} puntos · ${nivel()}</span><br><small>${S.racha > 1 ? `Racha de ${S.racha} días` : S.ult === hoyISO() ? 'Hoy ya estudiaste' : 'Hoy todavía no estudiaste'}</small></div><button class="ico ${av.permiso ? '' : 'falta'}" data-r="avisos" aria-label="Avisos y ajustes">${svg('M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4')}</button></div>
    <canvas class="tela" role="img" aria-label="Tu ñandutí: ${DIAS.filter((_, k) => completo(k)).length} de 15 días completos"></canvas><div class="hoyt"><h1>${d.t}</h1><p>${d.o}</p></div>
    <button class="btn an" data-p="${sig ? sig[0] : 'mas'}">${sig ? (sig[0] === 'v' ? 'Mirar el video' : sig[0] === 'l' ? 'Leer la lección' : sig[0] === 's' ? 'Ir a la misión' : 'Hacer el quiz') : 'Día completo. Seguir entrenando'}</button>
    <ol class="pasos">${PASOS.map((p, j) => `<li><button class="${hecho(i, p[0]) ? 'h' : ''}" style="--k:${p[2]}" data-p="${p[0]}"><i>${svg(p[3])}</i><div><b>${p[1]}</b><span>${det[j]}</span></div><em>${hecho(i, p[0]) ? 'Hecho' : ''}</em></button></li>`).join('')}</ol>`;
    const cv = v.querySelector('canvas'); limpiar = tejido(cv, { foco: i });
    v.onclick = e => { const p = e.target.closest('[data-p]')?.dataset.p, r = e.target.closest('[data-r]')?.dataset.r; if (r) return ir(r); if (e.target === cv) { const k = tocarTejido(cv, e); if (k === -2) ir('dia/' + i); else if (k >= 0) ir('dia/' + k); return; } if (p === 'mas') ir('entrenar'); else if (p) paso(i, p); };
  },
  dia(n) {
    const i = Math.max(0, Math.min(14, +n || 0)), d = DIAS[i], l = d.l; let leyendo = 0;
    v.innerHTML = `<article class="lec"><button class="volver" data-a="volver">‹ Volver</button><h1><small>Día ${i + 1} · ${d.c}</small><br>${d.t}</h1><p class="obj">${d.o}</p>
    <button class="vidl" data-a="ver" aria-label="Ver video"><canvas></canvas></button><div class="fila" style="margin-top:12px"><button class="btn2" data-a="oir" style="flex:1">Escuchar la lección</button></div>
    <h2>El concepto</h2><div class="txt">${d.b}</div><h2>En e-terra</h2><div class="txt et">${d.e}</div>
    <h2>Para llevarte</h2>${l.ideas.map(x => `<div class="idea"><b>${x[0]}</b>${x[1]}</div>`).join('')}
    <h2>El camino de los datos</h2><ul class="camino">${l.flow.map(x => `<li>${x}</li>`).join('')}</ul>
    <h2>${l.steps.t}</h2><ol class="num">${l.steps.s.map(x => `<li>${x}</li>`).join('')}</ol>
    <h2>Palabras de la pantalla</h2><table class="voc"><tbody>${l.voc.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</tbody></table>
    <h2>Pensalo antes de abrir</h2>${l.chk.map(x => `<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}
    <h2>Ejercicio con papel</h2><p>${d.x}</p>
    <h2>Dónde está en tus manuales</h2><table><tbody>${l.src.map(s => `<tr><td><b>${DOCS[s[0]].n}</b><br><small>§ ${s[1]} · ${s[2]}</small></td><td style="white-space:nowrap">pág. ${s[3]}</td></tr>`).join('')}</tbody></table>
    <div class="pie"><button class="btn" data-a="listo">${hecho(i, 'l') ? 'Ir a la práctica' : 'Lo entendí, a practicar'}</button></div></article>`;
    cuadro(v.querySelector('canvas'), d.ep, ...EPISODIOS.find(e => e.id === d.ep).tapa);
    const sin = h => { const x = document.createElement('div'); x.innerHTML = h.replace(/<\/p>/g, ' '); return x.textContent; }, parte = sin(d.b + d.e).match(/[^.]+\.?/g).map(s => s.trim()).filter(Boolean);
    const bot = v.querySelector('[data-a=oir]'), leer = k => { if (k >= parte.length || !leyendo) { leyendo = 0; bot.textContent = 'Escuchar la lección'; return; } nat.hablar(parte[k], S.ritmo, () => { }, ok => ok ? leer(k + 1) : (leyendo = 0, bot.textContent = 'Escuchar la lección', toast('Este teléfono no tiene voz en español. Se instala en Ajustes, Texto a voz.'))); };
    limpiar = () => { leyendo = 0; }; v.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'volver') volver(); if (a === 'ver') { leyendo = 0; nat.callar(); ver(d.ep, i); } if (a === 'oir') { if (leyendo) { leyendo = 0; nat.callar(); bot.textContent = 'Escuchar la lección'; } else { leyendo = 1; bot.textContent = 'Parar'; leer(0); } } if (a === 'listo') { marcar(i, 'l'); ir('red/' + d.mi + '/' + i); } };
  },
  cine() {
    v.innerHTML = `<h1>Videos</h1><p class="sua">Animados y con voz. Duran cerca de un minuto y funcionan sin internet.</p><ul class="eps">${EPISODIOS.map(e => { const s = e.esc.reduce((a, x) => a + x[0].split(' ').length / 2.35 + 1.4, 0); return `<li><button data-e="${e.id}"><div class="po"><canvas></canvas>${S.eps[e.id] ? '<span class="ver">Visto</span>' : ''}<span class="du">${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}</span></div><b>${e.n}</b><span class="d">${e.s}</span></button></li>`; }).join('')}</ul>
    <h2>Clases en YouTube</h2><p class="sua">De otros autores, para profundizar. Necesitan internet.</p><ul class="lis">${YT.map((y, i) => `<li><button data-y="${i}"><div><b>${y[1]}</b><span>${y[2]}</span></div><em>${y[3]}</em></button></li>`).join('')}</ul>`;
    v.querySelectorAll('[data-e]').forEach(b => { const e = EPISODIOS.find(x => x.id === b.dataset.e); cuadro(b.querySelector('canvas'), e.id, ...e.tapa); });
    v.onclick = e => { const a = e.target.closest('[data-e]'), y = e.target.closest('[data-y]'); if (a) ver(a.dataset.e); if (y) nat.abrir('https://www.youtube.com/watch?v=' + YT[+y.dataset.y][0]); };
  },
  red(m, i) {
    if (!m) { v.innerHTML = `<h1>La red</h1><p class="sua">Un sistema ficticio de 8 barras con cálculos reales: flujo de potencia, contingencias y estimador.</p><button class="btn an" data-m="libre">Entrar a la sala de control</button><h2 style="margin-top:28px">Misiones</h2><ul class="lis">${MISIONES.map(x => `<li><button data-m="${x.id}"><div><b>${x.n}</b><span>${x.s}</span></div><em>${S.mis[x.id] ? 'Lograda' : ''}</em></button></li>`).join('')}</ul>`; v.onclick = e => { const b = e.target.closest('[data-m]'); if (b) ir('red/' + b.dataset.m); }; return; }
    v.className = 'full'; const dd = i == null ? null : +i, x = MISIONES.find(q => q.id === m); let activo = true; limpiar = () => { activo = false; };
    vista = simulador(v, { mision: x ? m : null, volver: () => dd === null ? ir('red') : volver(), gano: q => { if (!activo) return; const nueva = !S.mis[m]; S.mis[m] = 1; if (nueva) puntos(40); if (dd !== null) marcar(dd, 's'); else DIAS.forEach((d, k) => { if (d.mi === m && k <= diaHoy()) S.h[k] = { ...S.h[k], s: 1 }; }); guardar(); logro('Misión lograda', q.fin, nueva ? '+40 puntos' : '', dd !== null ? [['Hacer el quiz', () => ir('quiz/' + dd)], ['Volver a Hoy', () => ir('hoy')]] : [['Otra misión', () => ir('red')], ['Volver a Hoy', () => ir('hoy')]]); } });
    window.__sim = vista;
  },
  sub() {
    v.className = 'full'; v.innerHTML = '<div class="vacio"><h1>Armando la subestación…</h1></div>'; let vivo = true; limpiar = () => { vivo = false; };
    import('./sub3d.js').then(m => { if (!vivo) return; const s = m.subestacion(v, { alAprender: () => { if (!S.mis.sub3d) { S.mis.sub3d = 1; puntos(50); toast('Conocés toda la subestación. +50 puntos'); } } }); vista = s; window.__s3 = s; limpiar = () => s.cerrar(); });
  },
  entrenar() {
    const dom = Object.values(S.tar).filter(x => x > 2).length, mal = Object.keys(S.mal).length;
    v.innerHTML = `<h1>Entrenar</h1><p class="sua">Cinco minutos alcanzan para no cortar el hilo.</p><ul class="lis">
    <li><button data-r="quiz/r"><div><b>Quiz relámpago</b><span>${mal ? `10 preguntas. Primero, ${mal > 1 ? 'las ' + mal + ' que fallaste' : 'la que fallaste'}` : '10 preguntas de todos los días'}</span></div></button></li>
    <li><button data-r="tarjetas"><div><b>Tarjetas</b><span>Siglas y conceptos: ${dom} de ${TARJETAS.length} dominadas</span></div></button></li>
    <li><button data-r="orden"><div><b>Ordená los pasos</b><span>La secuencia, el estudio y la maniobra segura</span></div></button></li>
    <li><button data-r="quiz/x"><div><b>Examen final</b><span>20 preguntas. Se aprueba con 80 %</span></div><em>${S.exa ? 'Mejor: ' + S.exa + ' %' : ''}</em></button></li></ul>`;
    v.onclick = e => { const b = e.target.closest('[data-r]'); if (b) ir(b.dataset.r); };
  },
  quiz(que) {
    const todas = DIAS.flatMap((d, i) => d.q.map((q, j) => ({ q, id: i + '-' + j, i }))), mez = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }; const esDia = /^\d+$/.test(que); let lista = esDia ? todas.filter(x => x.i === +que) : que === 'x' ? mez(todas).slice(0, 20) : [...mez(todas.filter(x => S.mal[x.id])), ...mez(todas.filter(x => !S.mal[x.id]))].slice(0, 10), n = 0, bien = 0;
    function preg() {
      const { q, id } = lista[n], ops = mez(q[1].map((t, k) => [t, k])); let dada = false; v.innerHTML = `<div class="qz"><div class="fila sep"><small>${esDia ? 'Día ' + (+que + 1) : que === 'x' ? 'Examen final' : 'Quiz relámpago'} · ${n + 1} de ${lista.length}</small><button class="mini" data-x>Salir</button></div><div class="qb"><i style="width:${n / lista.length * 100}%"></i></div><h2>${q[0]}</h2><div class="ops">${ops.map(o => `<button data-k="${o[1]}">${o[0]}</button>`).join('')}</div><div class="res" aria-live="polite"></div></div>`; v.scrollTop = 0;
      v.onclick = e => { if (e.target.closest('[data-x]')) return volver(); if (e.target.closest('[data-n]')) { n++; return n < lista.length ? preg() : final(); } const b = e.target.closest('[data-k]'); if (!b || dada) return; dada = true; const ok = +b.dataset.k === q[2]; if (ok) { bien++; delete S.mal[id]; puntos(10); } else { S.mal[id] = 1; estudio(); guardar(); } nat.vibrar(ok ? 30 : 160); v.querySelectorAll('[data-k]').forEach(o => { o.disabled = true; if (+o.dataset.k === q[2]) o.classList.add('si'); else if (o === b) o.classList.add('no'); }); v.querySelector('.res').innerHTML = `<div class="fb ${ok ? '' : 'm'}"><b>${ok ? 'Correcto. +10' : 'No era esa'}</b>${q[3] || (ok ? '' : 'La respuesta correcta quedó marcada en verde.')}</div><button class="btn an" data-n>${n + 1 < lista.length ? 'Siguiente' : 'Ver resultado'}</button>`; v.querySelector('[data-n]').scrollIntoView({ block: 'end', behavior: 'smooth' }); };
    }
    function final() { const pc = Math.round(100 * bien / lista.length); if (que === 'x') { S.exa = Math.max(S.exa || 0, pc); guardar(); } if (esDia && pc >= 50) marcar(+que, 'q'); logro(pc >= 80 ? 'Hilo firme' : pc >= 50 ? 'Vas bien' : 'A repasar', pc >= 80 ? 'Dominás este tema.' : pc >= 50 ? 'Las que fallaste vuelven en el quiz relámpago.' : 'Mirá el video de nuevo y probá otra vez. Con 50 % o más se teje el hilo.', `${bien} de ${lista.length}`, esDia ? [[pc >= 50 ? 'Volver a Hoy' : 'Ver la lección', () => ir(pc >= 50 ? 'hoy' : 'dia/' + que)], ['Repetir', () => ir('quiz/' + que, 1)]] : [['Seguir entrenando', () => ir('entrenar')], ['Repetir', () => ir('quiz/' + que, 1)]]); }
    preg();
  },
  tarjetas() {
    const orden = TARJETAS.map((_, i) => i).sort((a, b) => (S.tar[a] || 0) - (S.tar[b] || 0) || Math.random() - .5).slice(0, 12); let n = 0, girada = false;
    const pinta = () => { const t = TARJETAS[orden[n]]; v.innerHTML = `<div class="fila sep"><small>Tarjeta ${n + 1} de ${orden.length}</small><button class="mini" data-x>Salir</button></div><button class="carta" data-g>${girada ? `<p>${t[1]}</p>` : `<div><b>${t[0]}</b><small>Decí qué es en voz alta y tocá para ver</small></div>`}</button>${girada ? '<div class="dos"><button class="btn2" data-s="0">Me costó</button><button class="btn" data-s="1">La sabía</button></div>' : ''}`; }; pinta();
    v.onclick = e => { if (e.target.closest('[data-x]')) return volver(); const s = e.target.closest('[data-s]'); if (e.target.closest('[data-g]')) { girada = !girada; pinta(); } if (s) { const i = orden[n], ok = +s.dataset.s; S.tar[i] = ok ? Math.min(4, (S.tar[i] || 0) + 1) : 0; if (ok) S.pts += 2; estudio(); guardar(); girada = false; if (++n < orden.length) pinta(); else logro('Mazo terminado', 'Las que te costaron vuelven primero la próxima vez.', '', [['Otro mazo', () => ir('tarjetas', 1)], ['Volver a Entrenar', () => ir('entrenar')]]); } };
  },
  orden() {
    const J = [['La secuencia de tiempo real', ['RTNET: estimar el estado', 'RTCA: probar contingencias', 'RTSENH: proponer controles', 'VVD: ajustar tensión y reactivo']], ['Un estudio en STNET', ['Start Process', 'Get Real-Time Data', 'Hacer los cambios', 'Run Solution Sequence', 'Revisar violaciones', 'Stop Process']], ['Sacar una línea para mantenimiento', ['Abrir el interruptor', 'Verificar que no hay corriente', 'Abrir los seccionadores', 'Verificar ausencia de tensión', 'Poner a tierra']], ['Un cambio en el modelo de red', ['Recibir el pedido', 'Modelar en e-terramodeler', 'Probar en estudio', 'Pasar a tiempo real', 'Registrar el cambio']]]; let j = 0, err = 0;
    const pinta = () => { const [t, p] = J[j], m = p.map((s, i) => [s, i]).sort(() => Math.random() - .5); let k = 0; v.innerHTML = `<div class="fila sep"><small>${j + 1} de ${J.length}</small><button class="mini" data-x>Salir</button></div><h2 style="margin-top:14px">${t}</h2><p class="sua">Tocá los pasos en orden, del primero al último.</p><div class="orden">${m.map(x => `<button data-i="${x[1]}">${x[0]}</button>`).join('')}</div>`; v.onclick = e => { if (e.target.closest('[data-x]')) return volver(); const b = e.target.closest('[data-i]'); if (!b || b.classList.contains('ok')) return; if (+b.dataset.i === k) { k++; b.classList.remove('mal'); b.classList.add('ok'); b.textContent = k + '. ' + b.textContent; b.parentNode.insertBefore(b, b.parentNode.children[k - 1]); nat.vibrar(25); if (k === p.length) setTimeout(() => { puntos(10); if (++j < J.length) pinta(); else logro('Todo en orden', err ? `Con ${err} ${err > 1 ? 'tropiezos' : 'tropiezo'}. Repetilo hasta que salga limpio.` : 'Sin un solo error.', '+40 puntos', [['Volver a Entrenar', () => ir('entrenar')], ['Repetir', () => ir('orden', 1)]]); }, 700); } else { err++; nat.vibrar(150); b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 600); } }; }; pinta();
  },
  avisos() {
    const a = nat.estadoAvisos(), F = [['manana', 'Mañana', 'La lección del día con imagen'], ['mediodia', 'Mediodía', 'Pregunta con respuesta en la notificación'], ['noche', 'Noche', 'Un dato y un recordatorio si no estudiaste']];
    v.innerHTML = `<button class="volver" data-a="volver">‹ Volver</button><h1>Avisos y ajustes</h1>${a.web ? '<div class="alerta"><p>Estás en la versión web. Los avisos funcionan en la app instalada.</p></div>' : a.permiso ? '<div class="alerta v"><p><b>Avisos activados.</b> Salen a la hora que elijas, aunque no tengas internet.</p></div>' : '<div class="alerta"><p><b>Avisos apagados.</b> Falta tu permiso.</p><button class="btn an" data-a="permiso">Activar avisos</button></div>'}
    ${F.map(f => `<div class="hora"><div><b id="n${f[0]}">${f[1]}</b><span>${f[2]}</span></div><input type="time" value="${S.horas[f[0]]}" data-h="${f[0]}" aria-label="Hora del aviso de ${f[1].toLowerCase()}"><input type="checkbox" class="sw" data-o="${f[0]}" ${S.off[f[0]] ? '' : 'checked'} role="switch" aria-labelledby="n${f[0]}"></div>`).join('')}
    ${a.web ? '' : `<h2 style="margin-top:26px">Probarlos ahora</h2><div class="fila" style="margin-top:12px">${F.map(f => `<button class="btn2" data-t="${f[0]}" style="flex:1">${f[1]}</button>`).join('')}</div><p class="nota">Si un aviso no llega a la hora: Ajustes del teléfono, Apps, Ñandutí e-terra, Batería, Sin restricciones.</p>`}
    <h2 style="margin-top:26px">¿Por qué día vas?</h2><div class="diasg" style="margin-top:12px">${DIAS.map((_, i) => `<button data-d="${i}" class="${i === diaHoy() ? 'on' : ''}">${i + 1}</button>`).join('')}</div>
    <h2 style="margin-top:28px">Sobre la app</h2><p class="sua">Proyecto personal de estudio, versión ${nat.version()}. No es un producto de GE. La red del simulador es ficticia. Los textos son resúmenes propios; ante la duda, mandan los manuales y tu consola.</p><div class="fila" style="margin-top:14px"><button class="btn2" data-a="git">Ver en GitHub</button><button class="btn2" data-a="borrar">Borrar mi avance</button></div>`;
    let seguro = 0; v.onchange = e => { const h = e.target.dataset.h, o = e.target.dataset.o; if (h && e.target.value) S.horas[h] = e.target.value; if (o) S.off[o] = !e.target.checked; guardar(); avisar(); toast('Guardado'); };
    v.onclick = e => { const b = e.target.closest('button'); if (!b) return; const { a: q, t, d } = b.dataset; if (q === 'volver') volver(); if (q === 'permiso') { avisar(); nat.pedirPermiso(ok => { toast(ok ? 'Avisos activados' : 'Sin permiso no puedo avisarte'); ir('avisos', 1); }); } if (t) { if (nat.estadoAvisos().permiso) nat.probarAviso(t); else toast('Primero activá los avisos'); } if (d) { S.inicio = mas(hoyISO(), -d); guardar(); avisar(); ir('avisos', 1); toast(`Seguís en el día ${+d + 1}`); } if (q === 'git') nat.abrir('https://github.com/tavialdo/eterra-transmisittion'); if (q === 'borrar') { if (!seguro) { seguro = 1; b.textContent = 'Tocá de nuevo para borrar'; } else { const { inicio, horas, off, voz, ritmo } = S; S = { inicio, horas, off, voz, ritmo, h: {}, pts: 0, racha: 0, ult: '', eps: {}, mis: {}, tar: {}, mal: {} }; guardar(); toast('Avance borrado'); ir('hoy'); } } };
  },
};
function logro(t, s, n, bs) { limpiar?.(); limpiar = null; vista = null; v.className = ''; v.innerHTML = `<div class="fin"><canvas class="tela" aria-hidden="true"></canvas>${n ? `<div class="nota2">${n}</div>` : ''}<h1>${t}</h1><p class="sua" style="font-size:18px;margin:10px 0 18px">${s}</p>${bs.map((b, i) => `<button class="${i ? 'btn2' : 'btn'}" data-b="${i}">${b[0]}</button>`).join('')}</div>`; v.scrollTop = 0; limpiar = tejido(v.querySelector('canvas')); v.onkeydown = null; v.onclick = e => { const b = e.target.closest('[data-b]'); if (b) bs[+b.dataset.b][1](); }; }
const avisar = () => nat.guardarAvisos({ inicio: S.inicio, ...Object.fromEntries(Object.entries(S.horas).map(([k, h]) => [k, S.off[k] ? '' : h])) });
const YT = [['o_rE40AspU0', 'Sistemas eléctricos de potencia', 'Panorama general', 'Español'], ['0z4TfqUQaxw', 'Representación de los SEP', 'Cómo se modela una red', 'Español'], ['Cxac6cIsXz0', 'Newton-Raphson paso a paso', 'Flujo de potencia en 3 barras', 'Español'], ['hd-oNT0_jik', 'Estimación de estado', 'Medidas con error y cómo tratarlas', 'Español'], ['w0PA1SPAjbA', 'Estimación de estado en redes', 'Charla del Dr. Juan Manuel Ramírez', 'Español'], ['xxtibXL4_lM', 'Fallas asimétricas', 'Componentes simétricas', 'Español'], ['mXO4TbZKK44', 'SCADA y EMS en un centro de control', 'Arquitectura y flujo de datos', 'Inglés'], ['aYlN19DPeGY', 'Análisis de contingencias', 'Clase del Prof. Biswarup Das', 'Inglés'], ['2LlJIxguezI', 'Datos malos con WLS', 'Estimador y detección de errores', 'Inglés'], ['19pW6pLiHnk', 'Un analista EMS/SCADA', 'El trabajo por dentro, en AESO', 'Inglés']];

window.__app = { ir, S: () => S, ver, video: () => video };
document.fonts.load('700 20px Bricolage').then(() => document.fonts.load('400 20px Atkinson')).finally(() => { if (S.inicio) { avisar(); recoger(); } ir('hoy'); });
