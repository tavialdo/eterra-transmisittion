import { redBase, copiar, flujo, violaciones, contingencias, mediciones, estimar, SB } from './red.js';
import * as nat from './nat.js';
const f = (x, d = 0) => (Math.abs(x) < .5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
export const MISIONES = [
  { id: 'recorrido', n: 'Primer recorrido', s: 'Conocé la red y encontrá lo más cargado', prep: () => { }, txt: 'Tocá una línea, un transformador (T) y una barra. Después, tocá el elemento con mayor % de carga.', pista: 'El número al lado de cada elemento es su carga. Mirá los transformadores.' },
  { id: 'capacitores', n: 'Pico de las 21 horas', s: 'Levantá la tensión como lo haría VVD', prep: r => { r.carga = 1.4; }, txt: 'Hace calor y la carga subió 40 %. Capital y Valle están con tensión baja, y T1 pasó su límite. Dejá todo dentro de límites.', pista: 'La tensión baja por falta de reactivo. Conectá capacitores en Capital o Valle. Si T1 sigue sobrecargado, subí la generación de Central Sur.', ok: (r, s, v) => !v.length, fin: 'Q cerca de la carga levanta la tensión y descarga las líneas. Eso es lo que optimiza VVD.' },
  { id: 'sobrecarga', n: 'Se disparó T2', s: 'Sacá la sobrecarga como SENH', prep: r => { r.ramas[4].on = false; }, traba: ['T2'], txt: 'Falló el transformador T2 y no vuelve hoy. T1 quedó sobrecargado y cayó la tensión. Aliviá la red sin reconectar T2.', pista: 'Hacé que entre más potencia por el sur: subí Central Sur unos 80 MW. Después revisá las tensiones.', ok: (r, s, v) => !v.length && !r.ramas[4].on, fin: 'Moviste generación para cambiar el reparto de flujos. Es el redespacho que recomienda SENH.' },
  { id: 'mentira', n: 'La medida mentirosa', s: 'Cazá un dato malo con el estimador', prep: () => { }, malo: true, txt: 'Una medida de SCADA está mal. Corré RTNET, mirá los residuos y sacá la medida culpable.', pista: 'Es la que tiene el residuo más grande, arriba de todo. Ponele peso 0 y volvé a estimar.', fin: 'Con esa medida afuera, el chi-cuadrado bajó del umbral. En la consola real, además, avisás a mantenimiento SCADA.' },
  { id: 'n1', n: 'Cazador de N-1', s: 'Dejá la red segura ante cualquier salida', prep: r => { r.carga = .8; }, txt: 'Hoy todo está bien, pero RTCA encuentra una salida peligrosa. Corré RTCA y actuá antes: que ninguna salida cause violaciones.', pista: 'Si sale T1, Capital se queda sin apoyo de tensión. Conectá 2 o 3 pasos de capacitores en Capital y volvé a correr RTCA.', n1: true, fin: 'Eso es una acción preventiva: moviste algo hoy para que una falla de mañana no sea un problema.' },
  { id: 'mantenimiento', n: 'Permiso de trabajo', s: 'Decidí en estudio qué se puede sacar', prep: () => { }, estudio: true, txt: 'Mantenimiento quiere sacar L2, T3 o L5. Sólo una sale sin problemas. Probalas en esta copia de estudio y dejá abierta la correcta.', pista: 'Abrí una, mirá las violaciones y volvé a cerrarla. Las que llevan mucha potencia no se dejan sacar fácil.', ok: (r, s, v) => !r.ramas[7].on && r.ramas.filter(x => !x.on).length === 1 && !v.length, fin: 'Probaste sobre una copia y decidiste con números. Así se trabaja con STNET.' },
];

export function simulador(raiz, { mision = null, gano, volver }) {
  const M = MISIONES.find(m => m.id === mision); let red = redBase(), sol, vio, sel = null, visto = {}, hecho = false, meds = null, est = null, lista = null;
  M?.prep(red); const CARGA0 = red.carga;
  raiz.innerHTML = `<div class="sim">
   <div class="simtop">${M ? `<div class="mis"><b>${M.n}</b><p>${M.txt}</p><div class="fila"><button class="mini" data-s="pista">Pista</button><button class="mini" data-s="salir">Otras misiones</button></div><p class="pista" hidden>${M.pista}</p></div>` : `<div class="fila sep"><div><h1>Sala de control</h1><p class="sua">Red ficticia, cálculos reales. Tocá cualquier elemento.</p></div><button class="mini" data-s="salir">Misiones</button></div>`}</div>
   <div class="estado" aria-live="polite"></div>
   <svg viewBox="16 20 374 482" class="mapa" role="group" aria-label="Mapa de la red"></svg>
   <div class="simbar"><label>Carga del sistema <output></output><input type="range" min="50" max="150" step="5" aria-label="Carga del sistema en porcentaje"></label>
   <div class="fila"><button class="btn" data-s="rtnet">Correr RTNET</button><button class="btn" data-s="rtca">Correr RTCA</button><button class="btn2" data-s="reset">Reiniciar</button></div></div>
   <div class="hoja" hidden></div></div>`;
  const $ = s => raiz.querySelector(s), svg = $('.mapa'), hoja = $('.hoja'), ran = $('input'); ran.value = red.carga * 100; if (M) ran.closest('label').hidden = true;
  const geo = r => { const a = red.barras[r.de], b = red.barras[r.a]; return [a.x, a.y, b.x, b.y]; };
  const color = (p, on) => !on ? '#6d8a87' : p > 100 ? '#FF5A3C' : p > 85 ? '#FFC531' : '#2FD3B5';
  function calcular() { sol = flujo(red); vio = violaciones(red, sol); pintar(); if (M?.ok && !hecho && M.ok(red, sol, vio)) ganar(); }
  function ganar() { if (hecho) return; hecho = true; nat.vibrar(120); setTimeout(() => { gano(M, () => { }); }, 700); }
  function pintar() {
    const g = [];
    red.ramas.forEach((r, k) => {
      const [x1, y1, x2, y2] = geo(r), s = sol.ramas[k], vivo = r.on && sol.ok && sol.viva.has(r.de), col = color(s.pct, vivo), an = 3 + Math.min(7, Math.abs(s.p) / 110), rev = s.p < 0, mx = x1 + (x2 - x1) * .5, my = y1 + (y2 - y1) * .5, T = r.id[0] === 'T', L = Math.hypot(x2 - x1, y2 - y1), bx = x1 + (x2 - x1) * 34 / L, by = y1 + (y2 - y1) * 34 / L, vel = Math.max(.5, 260 / Math.max(20, Math.abs(s.p)));
      const lx = mx + (T ? 26 : 0) + (r.id === 'L9' ? 30 : 0), ly = my + (r.id === 'L9' ? 14 : 0);
      g.push(`<g class="rama ${sel === 'r' + k ? 'sel' : ''} ${s.pct > 100 && vivo ? 'mal' : ''}" data-e="r${k}" tabindex="0" role="button" aria-label="${r.t} ${r.id}, ${vivo ? f(s.pct) + ' % de carga' : 'abierta'}"><path class="toque" d="M${x1} ${y1}L${x2} ${y2}"/><path class="hil" d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${vivo ? an : 2}" ${vivo ? '' : 'stroke-dasharray="3 8"'}/>${vivo && Math.abs(s.p) > 3 ? `<path class="flu" d="M${x1} ${y1}L${x2} ${y2}" stroke-width="${an * .55 + 1}" style="animation-duration:${vel}s;animation-direction:${rev ? 'reverse' : 'normal'}"/>` : ''}
      ${T ? `<circle cx="${mx}" cy="${my - 6}" r="9" class="tr" stroke="#FF5A3C"/><circle cx="${mx}" cy="${my + 6}" r="9" class="tr" stroke="#FFC531"/>` : ''}<rect x="${bx - 6}" y="${by - 6}" width="12" height="12" rx="2.5" class="cb ${r.on ? '' : 'ab'}"/>
      <g transform="translate(${lx} ${ly})"><rect x="${T ? -11 : -24}" y="-10" width="${T ? 48 : 48}" height="20" rx="6" class="eti"/><text x="${T ? 13 : 0}" y="4.5" fill="${vivo ? col : '#9DB8B4'}">${vivo ? r.id + ' ' + f(s.pct) : r.id + ' ab.'}</text></g></g>`);
    });
    red.barras.forEach((b, i) => {
      const v = sol.V[i], vi = sol.ok && sol.viva.has(i), mal = !vi || v < .95 || v > 1.05, izq = b.x < 200, col = !vi ? '#6d8a87' : mal ? '#FF5A3C' : '#F7EFDD';
      g.push(`<g class="barra ${sel === 'b' + i ? 'sel' : ''} ${mal ? 'mal' : ''}" data-e="b${i}" tabindex="0" role="button" aria-label="Barra ${b.n}, ${vi ? f(v, 3) + ' por unidad' : 'sin tensión'}"><circle class="toque2" cx="${b.x}" cy="${b.y}" r="30"/>${b.gen ? `<circle cx="${b.x}" cy="${b.y}" r="20" class="gen"/><path d="M${b.x - 10} ${b.y}q5 -10 10 0t10 0" class="genw"/>` : `<rect x="${b.x - 22}" y="${b.y - 5}" width="44" height="10" rx="5" fill="${col}"/>`}${b.p > 40 ? `<path d="M${b.x} ${b.y + 5}v12m-6 -2l6 9l6 -9z" class="car"/>` : ''}${b.cap ? `<path d="M${b.x + 14} ${b.y + 5}v7m-7 0h14m-14 4h14" stroke="#FF7FB0" stroke-width="2.5" fill="none"/>` : ''}
      <text class="bn" x="${b.x}" y="${b.y - (b.gen ? 27 : 24)}">${b.n}</text><text class="bv" x="${b.x}" y="${b.y - 10}" ${b.gen ? `transform="translate(0 ${42})"` : ''} fill="${col}">${vi ? f(v, 2) : 'apagada'}</text></g>`);
    });
    svg.innerHTML = g.join(''); const car = red.barras.reduce((a, b) => a + b.p, 0) * red.carga;
    $('output').textContent = f(red.carga * 100) + ' %';
    $('.estado').innerHTML = (sol.ok ? `<span><b>${f(car)}</b> MW</span><span>pérdidas <b>${f(sol.perd, 1)}</b> MW</span>` : '') + (vio.length ? `<button class="vio" data-s="vio">${vio.length} ${vio.length > 1 ? 'violaciones' : 'violación'}</button>` : '<span class="bien">Dentro de límites</span>');
  }
  const mostrar = h => { hoja.innerHTML = `<button class="cerr" data-s="cerrar" aria-label="Cerrar panel">×</button>${h}`; hoja.hidden = false; hoja.scrollTop = 0; };
  const cerrar = () => { hoja.hidden = true; sel = null; lista = null; pintar(); };
  function detalle() {
    if (!sel) return; const k = +sel.slice(1); lista = null;
    if (sel[0] === 'r') {
      const r = red.ramas[k], s = sol.ramas[k], T = r.id[0] === 'T', tr = M?.traba?.includes(r.id);
      mostrar(`<h2>${r.id} <small>${r.t} · en e-terra: ${T ? 'XF' : 'LN'}</small></h2>${r.on && sol.ok ? `<div class="dat"><div><b>${f(Math.abs(s.p))}</b>MW hacia ${red.barras[s.p >= 0 ? r.a : r.de].n}</div><div><b>${f(s.q)}</b>MVAR</div><div><b class="${s.pct > 100 ? 'rj' : ''}">${f(s.pct)} %</b>de ${r.lim} MVA</div></div>` : `<p>${r.on ? 'Sin solución.' : 'Está abierta: no lleva potencia. Las demás se reparten su carga.'}</p>`}
      ${tr ? '<p class="sua">En falla: no se puede reconectar.</p>' : `<button class="btn an ${r.on ? 'pel' : ''}" data-s="sw">${r.on ? 'Abrir interruptor (CB)' : 'Cerrar interruptor (CB)'}</button>`}${T ? '<p class="nota">Un transformador conecta dos niveles de tensión. Si se carga de más, se calienta y pierde vida útil.</p>' : '<p class="nota">La potencia toma el camino de menor impedancia, no el que uno quiere.</p>'}`);
    } else {
      const b = red.barras[k], v = sol.V[k], vi = sol.ok && sol.viva.has(k), g = b.tipo === 'slack' ? sol.iny[0][0] : b.g;
      mostrar(`<h2>${b.n} <small>${b.kv} kV · barra ${b.tipo === 'pq' ? 'PQ' : b.tipo === 'pv' ? 'PV' : 'de referencia'}</small></h2>${vi ? `<div class="dat"><div><b class="${v < .95 || v > 1.05 ? 'rj' : ''}">${f(v, 3)}</b>p.u.</div><div><b>${f(v * b.kv)}</b>kV</div><div><b>${f(sol.T[k] * 180 / Math.PI, 1)}°</b>ángulo</div></div>` : '<p>Sin tensión.</p>'}
      ${b.p ? `<p>Carga: ${f(b.p * red.carga)} MW y ${f(b.q * red.carga)} MVAR</p>` : ''}${b.gen ? `<p>Genera ${f(g)} MW${sol.sinAvr[k] ? '. Llegó a su límite de MVAR: dejó de regular tensión (pasó de PV a PQ).' : b.tipo === 'slack' ? '. Es la que cierra el balance: genera lo que haga falta.' : ''}</p>` : ''}
      ${b.tipo === 'pv' ? `<div class="paso"><button data-s="g-" aria-label="Bajar 20 MW">−</button><span><b>${b.g}</b> MW</span><button data-s="g+" aria-label="Subir 20 MW">+</button></div>` : ''}
      ${b.nc ? `<p class="nota">Capacitores (CP), 50 MVAR por paso:</p><div class="paso"><button data-s="c-" aria-label="Desconectar un paso">−</button><span><b>${b.cap}</b> de ${b.nc}</span><button data-s="c+" aria-label="Conectar un paso">+</button></div>` : ''}`);
    }
  }
  function rtnet() {
    if (!sol.ok) return mostrar('<h2>RTNET no converge</h2><p>La red está colapsada. Bajá la carga o reconectá elementos.</p>');
    if (!meds) { meds = mediciones(red, sol, 4242); if (M?.malo) { const c = meds.filter(m => m.t === 'fp' && Math.abs(m.real) > 60), x = c[Math.floor(Math.random() * c.length)]; x.med = x.real > 0 ? x.real - 150 : x.real + 150; x.culpa = true; } }
    est = estimar(red, meds); sel = null; const mal = est.J > est.crit;
    if (M?.malo && !mal && meds.some(m => m.culpa && m.w === 0)) { ganar(); }
    mostrar(`<h2>RTNET <small>estimador de estado</small></h2><p>${meds.filter(m => m.w).length} medidas para calcular 15 incógnitas (8 tensiones y 7 ángulos). Las que sobran permiten detectar errores.</p>
    <div class="chi ${mal ? 'mal' : ''}"><div><i style="width:${Math.min(100, est.J / est.crit * 60)}%"></i><em></em></div><p>Chi-cuadrado ${f(est.J, 1)} · umbral ${f(est.crit, 1)}: <b>${mal ? 'hay datos malos' : 'medidas coherentes'}</b></p></div>
    <table class="tab"><caption>Medidas más sospechosas</caption><thead><tr><th>Medida</th><th>SCADA</th><th>Estimado</th><th>Residuo</th><th></th></tr></thead><tbody>${est.res.slice(0, 6).map(x => { const d = x.m.t === 'v' ? 3 : 0; return `<tr class="${x.rn > 4 ? 'mal' : ''}"><td>${x.m.n}</td><td>${f(x.m.med, d)}</td><td>${f(x.est, d)}</td><td>${f(x.rn, 1)} σ</td><td><button class="mini" data-m="${meds.indexOf(x.m)}">Peso 0</button></td></tr>`; }).join('')}</tbody></table>${meds.some(m => !m.w) ? `<p class="nota">Fuera del estimador: ${meds.filter(m => !m.w).map(m => m.n).join(', ')}. <button class="mini" data-s="todas">Volver a usarlas</button></p>` : ''}`);
  }
  function rtca() {
    if (!sol.ok) return mostrar('<h2>RTCA no puede correr</h2><p>Necesita un caso base que converja.</p>');
    const c = contingencias(red), mal = c.filter(x => x.v.length); lista = 'rtca'; sel = null;
    if (M?.n1 && !mal.length && !vio.length) ganar();
    mostrar(`<h2>RTCA <small>${c.length} salidas probadas</small></h2>${mal.length ? `<p><b class="rj">${mal.length} ${mal.length > 1 ? 'perjudiciales' : 'perjudicial'}</b> y ${c.length - mal.length} sin problemas.</p>` : '<p class="bien">Ninguna salida causa violaciones: la red cumple N-1.</p>'}${mal.map(x => `<details><summary>Si sale ${x.id}: ${x.v.length} ${x.v.length > 1 ? 'violaciones' : 'violación'}</summary><ul>${x.v.map(v => `<li>${v.txt.replace(/(\d)\.(\d)/g, '$1,$2')}</li>`).join('')}</ul></details>`).join('')}`);
  }
  raiz.onclick = ev => {
    const e = ev.target.closest('[data-e]'), a = ev.target.closest('[data-s]')?.dataset.s, m = ev.target.closest('[data-m]')?.dataset.m;
    if (e) { sel = e.dataset.e; pintar(); detalle(); if (M?.id === 'recorrido') { const k = +sel.slice(1), r = sel[0] === 'r' && red.ramas[k]; visto[r ? r.id[0] : 'B'] = 1; const mx = sol.ramas.reduce((q, x, i) => x.pct > sol.ramas[q].pct ? i : q, 0); if (visto.L && visto.T && visto.B && r && k === mx) { M.fin = `${r.id} es el más cargado: ${f(sol.ramas[k].pct)} %. Si se pierde, es el que más va a doler.`; ganar(); } } return; }
    if (m != null) { meds[+m].w = 0; rtnet(); return; }
    if (!a) return; const k = sel && +sel.slice(1);
    if (a === 'cerrar') cerrar(); else if (a === 'salir') volver(); else if (a === 'pista') { const p = $('.pista'); p.hidden = !p.hidden; } else if (a === 'rtnet') rtnet(); else if (a === 'rtca') rtca(); else if (a === 'todas') { meds.forEach(x => x.w = 1); rtnet(); }
    else if (a === 'reset') { red = redBase(); M?.prep(red); ran.value = red.carga * 100; meds = null; hoja.hidden = true; sel = null; calcular(); }
    else if (a === 'vio') { sel = null; mostrar(`<h2>Violaciones del caso base</h2><ul>${vio.map(v => `<li>${v.txt.replace(/(\d)\.(\d)/g, '$1,$2')}</li>`).join('')}</ul>`); }
    else {
      meds = null; const b = red.barras[k]; if (a === 'sw') { red.ramas[k].on = !red.ramas[k].on; nat.vibrar(45); } if (a === 'c+') b.cap = Math.min(b.nc, b.cap + 1); if (a === 'c-') b.cap = Math.max(0, b.cap - 1); if (a === 'g+') b.g = Math.min(b.gmax, b.g + 20); if (a === 'g-') b.g = Math.max(0, b.g - 20); calcular(); detalle();
    }
  };
  raiz.onkeydown = ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.dataset.e) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } };
  ran.oninput = () => { red.carga = ran.value / 100; meds = null; hoja.hidden = true; sel = null; calcular(); };
  calcular();
  return { atras: () => { if (!hoja.hidden) { cerrar(); return true; } return false; }, _red: () => red };
}
