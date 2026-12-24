import { W, H, fondo, K } from './dibujo.js';
import { EPISODIOS } from './episodios.js';
import * as nat from './nat.js';
export const episodio = id => EPISODIOS.find(e => e.id === id);
export function cuadro(cv, id, esc, p, ancho = 400) {
  const e = episodio(id), z = ancho / W * Math.min(devicePixelRatio || 1, 2); cv.width = W * z; cv.height = H * z; const c = cv.getContext('2d'); c.scale(z, z); fondo(c, 1); c.save(); e.esc[esc][1](c, p * 10, p); c.restore();
}
const I = { play: 'M8 5v14l11-7z', pausa: 'M7 5h4v14H7zM13 5h4v14h-4z', sig: 'M6 5l9 7-9 7zM16 5h3v14h-3z', ant: 'M18 5l-9 7 9 7zM5 5h3v14H5z', voz: 'M4 9v6h4l5 4V5L8 9zM16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13', mudo: 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6', x: 'M6 6l12 12M18 6L6 18' };
const ic = (k, l) => `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" ${l ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"' : 'fill="currentColor"'}><path d="${I[k]}"/></svg>`;

export function reproducir(id, { voz = true, ritmo = 1, alCambiarVoz, alTerminar, alCerrar }) {
  const e = episodio(id), d = document.createElement('div'); d.className = 'cine'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', e.n);
  d.innerHTML = `<div class="cseg">${e.esc.map(() => '<i><b></b></i>').join('')}</div>
  <div class="ctop"><strong>${e.n}</strong><button data-a="x" aria-label="Cerrar video">${ic('x', 1)}</button></div>
  <div class="cpan"><canvas aria-hidden="true"></canvas></div><p class="csub" aria-live="off"></p>
  <div class="cctl"><button data-a="voz" aria-label="Voz"></button><button data-a="ant" aria-label="Escena anterior">${ic('ant')}</button><button data-a="play" class="gr" aria-label="Pausar"></button><button data-a="sig" aria-label="Escena siguiente">${ic('sig')}</button><button data-a="rit" aria-label="Velocidad"></button></div>`;
  document.body.append(d); nat.pantalla(true);
  const cv = d.querySelector('canvas'), c = cv.getContext('2d'), sub = d.querySelector('.csub'), seg = [...d.querySelectorAll('.cseg b')], q = a => d.querySelector(`[data-a=${a}]`);
  const z = Math.min(devicePixelRatio || 1, 2.5); let an = 0; const medir = () => { an = cv.parentElement.clientWidth; const alt = cv.parentElement.clientHeight, w = Math.min(an, alt * W / H); cv.style.width = w + 'px'; cv.style.height = w * H / W + 'px'; cv.width = w * z; cv.height = w * H / W * z; };
  let i = 0, t = 0, dur = 1, corre = true, hablado = null, viva = true, antes = 0, tok = 0, conVoz = voz;
  const pintarBot = () => { q('play').innerHTML = ic(corre ? 'pausa' : 'play'); q('play').setAttribute('aria-label', corre ? 'Pausar' : 'Seguir'); q('voz').innerHTML = ic(conVoz ? 'voz' : 'mudo', 1); q('voz').setAttribute('aria-pressed', conVoz); q('rit').textContent = ritmo === 1 ? '1×' : ritmo > 1 ? '1,25×' : '0,85×'; };
  const palabra = k => [...sub.children].forEach((s, j) => s.className = j < k ? 'ya' : j === k ? 'es' : '');
  function escena(n) {
    i = n; t = 0; const s = e.esc[i][0]; dur = (s.split(' ').length / 2.35 + 1.4) / ritmo; sub.innerHTML = s.split(' ').map(w => `<span>${w}</span>`).join(' '); seg.forEach((b, j) => b.style.width = j < i ? '100%' : '0'); corre = true; pintarBot(); decir();
  }
  function decir() { const m = ++tok; hablado = null; if (!conVoz) { nat.callar(); return; } hablado = false; nat.hablar(e.esc[i][0], ritmo, k => { if (m === tok) palabra(k); }, ok => { if (m === tok) hablado = ok ? true : null; }); }
  function cuadroAn(ms) {
    if (!viva) return; const dt = Math.min(.1, (ms - antes) / 1000); antes = ms;
    if (corre) { t += dt; if (hablado === null) palabra(Math.floor(lim01((t - .3) / (dur - 1.4)) * sub.children.length)); if (t > dur && hablado !== false || t > dur * 2.2) { if (i < e.esc.length - 1) escena(i + 1); else return fin(); } }
    const p = Math.min(1, t / dur); seg[i].style.width = p * 100 + '%'; const k = cv.width / W; c.setTransform(k, 0, 0, k, 0, 0); fondo(c, t); c.save(); e.esc[i][1](c, t, p); c.restore(); requestAnimationFrame(cuadroAn);
  }
  const lim01 = x => Math.max(0, Math.min(1, x));
  function cerrar() { viva = false; tok++; nat.callar(); nat.pantalla(false); removeEventListener('resize', medir); d.remove(); }
  function fin() { cerrar(); alTerminar(id); }
  const alternar = () => { corre = !corre; if (corre) { if (conVoz && hablado !== true) { t = 0; decir(); } } else { tok++; nat.callar(); } pintarBot(); };
  d.addEventListener('click', ev => {
    const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) { if (ev.target.closest('.cpan')) alternar(); return; }
    if (a === 'x') { cerrar(); alCerrar(); } else if (a === 'play') alternar(); else if (a === 'sig') i < e.esc.length - 1 ? escena(i + 1) : fin(); else if (a === 'ant') escena(t < 2 && i ? i - 1 : i);
    else if (a === 'voz') { conVoz = !conVoz; alCambiarVoz(conVoz, ritmo); pintarBot(); if (corre) decir(); } else if (a === 'rit') { ritmo = ritmo === 1 ? 1.25 : ritmo > 1 ? .85 : 1; alCambiarVoz(conVoz, ritmo); escena(i); }
  });
  medir(); addEventListener('resize', medir); escena(0); requestAnimationFrame(m => { antes = m; cuadroAn(m); }); q('play').focus({ preventScroll: true });
  return { cerrar, pausar: () => corre && alternar(), ir: (n, p) => { escena(n); t = p * dur; corre = false; tok++; } };
}
