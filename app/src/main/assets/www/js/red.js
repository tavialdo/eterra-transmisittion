// Motor eléctrico: flujo de potencia AC (Newton-Raphson), análisis N-1 y estimador de estado (WLS).
// La red es ficticia, pensada para entrenar. Base: 100 MVA.
export const SB = 100;

export function redBase() {
  return {
    barras: [
      { id: 'RIO', n: 'Central Río', kv: 500, x: 318, y: 62, tipo: 'slack', v: 1.03, p: 0, q: 0, cap: 0, nc: 0, gen: true, gmax: 1600 },
      { id: 'OES', n: 'Nudo Oeste', kv: 500, x: 84, y: 112, tipo: 'pq', p: 0, q: 0, cap: 0, nc: 0 },
      { id: 'CEN', n: 'Nudo Centro', kv: 500, x: 218, y: 178, tipo: 'pq', p: 0, q: 0, cap: 0, nc: 0 },
      { id: 'CAP', n: 'Capital', kv: 220, x: 62, y: 262, tipo: 'pq', p: 420, q: 150, cap: 0, nc: 4 },
      { id: 'SUR', n: 'Central Sur', kv: 220, x: 300, y: 462, tipo: 'pv', v: 1.01, p: 40, q: 12, cap: 0, nc: 0, gen: true, g: 260, gmax: 500, qmin: -120, qmax: 180 },
      { id: 'IND', n: 'Industria', kv: 220, x: 192, y: 326, tipo: 'pq', p: 280, q: 110, cap: 0, nc: 4 },
      { id: 'VAL', n: 'Valle', kv: 220, x: 74, y: 440, tipo: 'pq', p: 190, q: 80, cap: 0, nc: 3 },
      { id: 'EST', n: 'Este', kv: 220, x: 340, y: 282, tipo: 'pq', p: 230, q: 85, cap: 0, nc: 2 },
    ],
    ramas: [
      { id: 'L1', de: 0, a: 1, r: .0010, x: .016, b: .9, lim: 750, on: true, t: 'Línea 500 kV' },
      { id: 'L2', de: 0, a: 2, r: .0008, x: .011, b: .7, lim: 1000, on: true, t: 'Línea 500 kV' },
      { id: 'L3', de: 1, a: 2, r: .0008, x: .011, b: .7, lim: 750, on: true, t: 'Línea 500 kV' },
      { id: 'T1', de: 1, a: 3, r: .0005, x: .020, b: 0, lim: 620, on: true, t: 'Transformador 500/220' },
      { id: 'T2', de: 2, a: 5, r: .0005, x: .020, b: 0, lim: 580, on: true, t: 'Transformador 500/220' },
      { id: 'T3', de: 2, a: 7, r: .0005, x: .025, b: 0, lim: 380, on: true, t: 'Transformador 500/220' },
      { id: 'L4', de: 3, a: 5, r: .008, x: .055, b: .12, lim: 280, on: true, t: 'Línea 220 kV' },
      { id: 'L5', de: 3, a: 6, r: .009, x: .062, b: .13, lim: 240, on: true, t: 'Línea 220 kV' },
      { id: 'L6', de: 5, a: 6, r: .008, x: .055, b: .12, lim: 240, on: true, t: 'Línea 220 kV' },
      { id: 'L7', de: 5, a: 4, r: .008, x: .055, b: .12, lim: 240, on: true, t: 'Línea 220 kV' },
      { id: 'L8', de: 7, a: 4, r: .008, x: .055, b: .12, lim: 240, on: true, t: 'Línea 220 kV' },
      { id: 'L9', de: 6, a: 4, r: .011, x: .080, b: .16, lim: 240, on: true, t: 'Línea 220 kV' },
    ],
    carga: 1,
  };
}
export const copiar = r => JSON.parse(JSON.stringify(r));

// Procesador topológico: qué barras siguen conectadas a la central de referencia
export function energizadas(red) {
  const v = new Set([0]), cola = [0];
  while (cola.length) {
    const i = cola.pop();
    for (const r of red.ramas) if (r.on) {
      const j = r.de === i ? r.a : r.a === i ? r.de : -1;
      if (j >= 0 && !v.has(j)) { v.add(j); cola.push(j); }
    }
  }
  return v;
}

function ybus(red, viva) {
  const n = red.barras.length, G = Array.from({ length: n }, () => new Float64Array(n)), B = Array.from({ length: n }, () => new Float64Array(n));
  for (const r of red.ramas) {
    if (!r.on || !viva.has(r.de) || !viva.has(r.a)) continue;
    const d = r.r * r.r + r.x * r.x, g = r.r / d, b = -r.x / d, i = r.de, j = r.a;
    G[i][i] += g; G[j][j] += g; G[i][j] -= g; G[j][i] -= g;
    B[i][i] += b + r.b / 2; B[j][j] += b + r.b / 2; B[i][j] -= b; B[j][i] -= b;
  }
  red.barras.forEach((k, i) => { B[i][i] += (k.cap || 0) * 50 / SB; });
  return { G, B };
}

export function gauss(A, b) {
  const n = b.length;
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    if (Math.abs(A[p][k]) < 1e-11) return null;
    [A[k], A[p]] = [A[p], A[k]];[b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < n; i++) {
      const f = A[i][k] / A[k][k];
      if (!f) continue;
      for (let j = k; j < n; j++) A[i][j] -= f * A[k][j];
      b[i] -= f * b[k];
    }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
  return x;
}

function inyec(Y, V, T, i) {
  let P = 0, Q = 0;
  for (let j = 0; j < V.length; j++) {
    const g = Y.G[i][j], b = Y.B[i][j];
    if (!g && !b) continue;
    const t = T[i] - T[j], c = Math.cos(t), s = Math.sin(t);
    P += V[i] * V[j] * (g * c + b * s); Q += V[i] * V[j] * (g * s - b * c);
  }
  return [P, Q];
}

export function flujoRama(r, V, T) {
  if (!r.on || !V[r.de] || !V[r.a]) return { p: 0, q: 0, pa: 0, qa: 0 };
  const d = r.r * r.r + r.x * r.x, g = r.r / d, b = -r.x / d, i = r.de, j = r.a;
  const t = T[i] - T[j], c = Math.cos(t), s = Math.sin(t), vv = V[i] * V[j];
  return {
    p: (V[i] ** 2 * g - vv * (g * c + b * s)) * SB, q: (-(V[i] ** 2) * (b + r.b / 2) - vv * (g * s - b * c)) * SB,
    pa: (V[j] ** 2 * g - vv * (g * c - b * s)) * SB, qa: (-(V[j] ** 2) * (b + r.b / 2) - vv * (-g * s - b * c)) * SB,
  };
}

export function flujo(red) {
  const viva = energizadas(red), n = red.barras.length, Y = ybus(red, viva);
  const V = red.barras.map((b, i) => viva.has(i) ? (b.v || 1) : 0), T = new Array(n).fill(0);
  const esp = red.barras.map(b => ({ p: ((b.g || 0) - b.p * red.carga) / SB, q: -b.q * red.carga / SB }));
  const tipo = red.barras.map(b => b.tipo), hist = [], fijo = {};
  let ok = false;
  for (let vuelta = 0; vuelta < 4; vuelta++) {
    ok = false;
    for (let it = 0; it < 25; it++) {
      const np = [], nq = [];
      for (let i = 0; i < n; i++) if (viva.has(i)) { if (tipo[i] !== 'slack') np.push(i); if (tipo[i] === 'pq') nq.push(i); }
      const cal = V.map((_, i) => viva.has(i) ? inyec(Y, V, T, i) : [0, 0]);
      const f = [...np.map(i => esp[i].p - cal[i][0]), ...nq.map(i => esp[i].q - cal[i][1])];
      const err = Math.max(0, ...f.map(Math.abs));
      hist.push(err * SB);
      if (err < 1e-6) { ok = true; break; }
      if (!isFinite(err) || err > 1e4) break;
      const J = [];
      for (const i of np) J.push([...np.map(j => dP(i, j, 0)), ...nq.map(j => dP(i, j, 1))]);
      for (const i of nq) J.push([...np.map(j => dQ(i, j, 0)), ...nq.map(j => dQ(i, j, 1))]);
      function dP(i, j, v) {
        if (i === j) return v ? cal[i][0] / V[i] + Y.G[i][i] * V[i] : -cal[i][1] - Y.B[i][i] * V[i] ** 2;
        const t = T[i] - T[j], g = Y.G[i][j], b = Y.B[i][j];
        return v ? V[i] * (g * Math.cos(t) + b * Math.sin(t)) : V[i] * V[j] * (g * Math.sin(t) - b * Math.cos(t));
      }
      function dQ(i, j, v) {
        if (i === j) return v ? cal[i][1] / V[i] - Y.B[i][i] * V[i] : cal[i][0] - Y.G[i][i] * V[i] ** 2;
        const t = T[i] - T[j], g = Y.G[i][j], b = Y.B[i][j];
        return v ? V[i] * (g * Math.sin(t) - b * Math.cos(t)) : -V[i] * V[j] * (g * Math.cos(t) + b * Math.sin(t));
      }
      const dx = gauss(J, f);
      if (!dx) break;
      np.forEach((i, k) => { T[i] += dx[k]; });
      nq.forEach((i, k) => { V[i] += dx[np.length + k]; });
      if (V.some((v, i) => viva.has(i) && (v < .3 || v > 2))) break;
    }
    if (!ok) break;
    // Límites de reactivo: si un generador no llega, deja de regular tensión
    let cambio = false;
    red.barras.forEach((b, i) => {
      if (tipo[i] !== 'pv' || !viva.has(i)) return;
      const qg = inyec(Y, V, T, i)[1] * SB + b.q * red.carga;
      const lim = qg > b.qmax ? b.qmax : qg < b.qmin ? b.qmin : null;
      if (lim !== null) { tipo[i] = 'pq'; esp[i].q = (lim - b.q * red.carga) / SB; fijo[i] = lim; cambio = true; }
    });
    if (!cambio) break;
  }
  const ramas = red.ramas.map(r => {
    const f = ok ? flujoRama(r, V, T) : { p: 0, q: 0, pa: 0, qa: 0 };
    const s = Math.max(Math.hypot(f.p, f.q), Math.hypot(f.pa, f.qa));
    return { ...f, s, pct: 100 * s / r.lim };
  });
  const iny = red.barras.map((b, i) => ok && viva.has(i) ? inyec(Y, V, T, i).map(z => z * SB) : [0, 0]);
  const perd = ramas.reduce((a, f) => a + f.p + f.pa, 0);
  return { ok, V, T, ramas, iny, perd, hist, viva, sinAvr: fijo, it: hist.length - 1 };
}

export const VMIN = .95, VMAX = 1.05;
export function violaciones(red, s) {
  if (!s.ok) return [{ t: 'colapso', txt: 'El flujo no converge: la red no aguanta (colapso de tensión)', sev: 999 }];
  const v = [];
  red.barras.forEach((b, i) => {
    if (!s.viva.has(i)) { v.push({ t: 'apagon', b: i, txt: `${b.n} sin tensión`, sev: 300 + b.p }); return; }
    if (s.V[i] < VMIN) v.push({ t: 'baja', b: i, txt: `${b.n}: ${s.V[i].toFixed(3)} p.u., tensión baja`, sev: 1000 * (VMIN - s.V[i]) });
    if (s.V[i] > VMAX) v.push({ t: 'alta', b: i, txt: `${b.n}: ${s.V[i].toFixed(3)} p.u., tensión alta`, sev: 1000 * (s.V[i] - VMAX) });
  });
  red.ramas.forEach((r, k) => { if (s.ramas[k].pct > 100) v.push({ t: 'sobrecarga', r: k, txt: `${r.id} al ${Math.round(s.ramas[k].pct)} %, sobrecarga`, sev: s.ramas[k].pct - 100 }); });
  return v;
}

// RTCA: prueba la salida de cada elemento, uno por uno
export function contingencias(red) {
  const out = [];
  red.ramas.forEach((r, k) => {
    if (!r.on) return;
    const c = copiar(red); c.ramas[k].on = false;
    const s = flujo(c), v = violaciones(c, s);
    out.push({ k, id: r.id, v, sev: v.reduce((a, x) => a + x.sev, 0) });
  });
  return out.sort((a, b) => b.sev - a.sev);
}

// Estimador de estado AC por mínimos cuadrados ponderados
export function mediciones(red, sol, semilla = 7) {
  let z = semilla;
  const u = () => (z = (z * 16807) % 2147483647) / 2147483647;
  const gau = () => { let s = 0; for (let i = 0; i < 12; i++) s += u(); return s - 6; };
  const m = [];
  red.ramas.forEach((r, k) => { if (r.on && sol.viva.has(r.de)) for (const q of ['p', 'q']) m.push({ t: 'f' + q, k, n: `${r.id} ${q === 'p' ? 'MW' : 'MVAR'}`, real: sol.ramas[k][q], sig: 3 }); });
  red.barras.forEach((b, i) => {
    if (!sol.viva.has(i)) return;
    m.push({ t: 'ip', k: i, n: `${b.id} iny. MW`, real: sol.iny[i][0], sig: 4 }, { t: 'iq', k: i, n: `${b.id} iny. MVAR`, real: sol.iny[i][1], sig: 4 }, { t: 'v', k: i, n: `${b.id} tensión`, real: sol.V[i], sig: .003 });
  });
  m.forEach(x => { x.med = x.real + gau() * x.sig * .8; x.w = 1; });
  return m;
}
export function chiCrit(gl) { const z = 1.645, a = 2 / (9 * gl); return gl * (1 - a + z * Math.sqrt(a)) ** 3; }
export function estimar(red, meds) {
  const viva = energizadas(red), Y = ybus(red, viva), n = red.barras.length;
  const vivas = [...viva].sort((a, b) => a - b), est = [...vivas.filter(i => i !== 0).map(i => ['T', i]), ...vivas.map(i => ['V', i])];
  const V = red.barras.map((_, i) => viva.has(i) ? 1 : 0), T = new Array(n).fill(0);
  const act = meds.filter(m => m.w > 0);
  const h = () => act.map(m => {
    if (m.t === 'v') return V[m.k];
    if (m.t[0] === 'f') return flujoRama(red.ramas[m.k], V, T)[m.t[1]];
    return inyec(Y, V, T, m.k)[m.t === 'ip' ? 0 : 1] * SB;
  });
  let H, G;
  for (let it = 0; it < 12; it++) {
    const h0 = h(); H = act.map(() => []);
    est.forEach(([t, i], c) => {
      const A = t === 'V' ? V : T; A[i] += 1e-5; const h1 = h(); A[i] -= 1e-5;
      h1.forEach((x, f) => { H[f][c] = (x - h0[f]) / 1e-5; });
    });
    G = est.map((_, a) => est.map((_, b) => act.reduce((s, m, f) => s + H[f][a] * H[f][b] * m.w / m.sig ** 2, 0)));
    const g = est.map((_, a) => act.reduce((s, m, f) => s + H[f][a] * (m.med - h0[f]) * m.w / m.sig ** 2, 0));
    const dx = gauss(G.map(r => r.slice()), g);
    if (!dx) return { ok: false };
    est.forEach(([t, i], c) => { (t === 'V' ? V : T)[i] += dx[c]; });
    if (Math.max(...dx.map(Math.abs)) < 1e-6) break;
  }
  const he = h(), res = [];
  let J = 0;
  act.forEach((m, f) => {
    const r = m.med - he[f], x = gauss(G.map(q => q.slice()), H[f].slice());
    const cov = m.sig ** 2 / m.w - H[f].reduce((s, q, c) => s + q * x[c], 0);
    J += r * r * m.w / m.sig ** 2;
    res.push({ m, est: he[f], r, rn: Math.abs(r) / Math.sqrt(Math.max(cov, 1e-9)) });
  });
  const gl = act.length - est.length;
  return { ok: true, V, T, J, gl, crit: chiCrit(gl), res: res.sort((a, b) => b.rn - a.rn) };
}
