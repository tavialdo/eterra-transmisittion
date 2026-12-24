// Lápiz común: todo se dibuja como bordado de ñandutí sobre tela oscura. Lienzo virtual de 400 x 440.
export const W = 400, H = 440;
export const K = { fondo: '#0B2327', tela: '#12343A', tela2: '#1B474E', claro: '#F7EFDD', suave: '#9DB8B4', rojo: '#FF5A3C', sol: '#FFC531', agua: '#2FD3B5', rosa: '#FF7FB0' };
export const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const suave = x => { x = lim(x); return x * x * (3 - 2 * x); };
export const entre = (p, a, b) => suave((p - a) / (b - a));
export const mez = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2;

export function nanduti(c, x, y, R, n, col, giro = 0, anillos = 4, ancho = 1.2) {
  c.save(); c.translate(x, y); c.rotate(giro); c.strokeStyle = col; c.lineWidth = ancho; c.beginPath();
  for (let i = 0; i < n; i++) { const a = i / n * TAU; c.moveTo(0, 0); c.lineTo(Math.cos(a) * R, Math.sin(a) * R); }
  for (let k = 1; k <= anillos; k++) {
    const r = R * k / anillos;
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, b = (i + 1) / n * TAU, m = (a + b) / 2;
      c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.quadraticCurveTo(Math.cos(m) * r * .82, Math.sin(m) * r * .82, Math.cos(b) * r, Math.sin(b) * r);
    }
  }
  c.stroke(); c.restore();
}
export function fondo(c, t = 0) {
  c.fillStyle = K.fondo; c.fillRect(0, 0, W, H);
  c.globalAlpha = .07; nanduti(c, 370, 30, 190, 22, K.claro, t * .01, 6, 1.4); nanduti(c, 10, 430, 150, 18, K.claro, -t * .012, 5, 1.4); c.globalAlpha = 1;
}
export function txt(c, s, x, y, tam = 16, col = K.claro, al = 'center', peso = 700, fam = 'Bricolage') {
  c.font = `${peso} ${tam}px ${fam}, sans-serif`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
export function parr(c, s, x, y, ancho, tam = 15, col = K.claro, al = 'center', peso = 400) {
  c.font = `${peso} ${tam}px Atkinson, sans-serif`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle';
  let l = '', yy = y;
  for (const w of s.split(' ')) { if (c.measureText(l + ' ' + w).width > ancho && l) { c.fillText(l, x, yy); l = w; yy += tam * 1.3; } else l = l ? l + ' ' + w : w; }
  c.fillText(l, x, yy); return yy;
}
export function largo(pts) { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; }
export function punto(pts, k) {
  let d = largo(pts) * lim(k);
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (d <= s || i === pts.length - 1) { const u = s ? lim(d / s) : 0; return [mez(pts[i - 1][0], pts[i][0], u), mez(pts[i - 1][1], pts[i][1], u)]; }
    d -= s;
  }
  return pts[0];
}
export function hilo(c, pts, col = K.agua, w = 4, k = 1, punteado = null) {
  if (k <= 0) return;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = largo(pts); c.setLineDash(punteado || (k < 1 ? [L * k, L + 9] : []));
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); c.setLineDash([]);
}
export function corre(c, pts, t, { col = K.sol, n = 5, v = .25, r = 4, alfa = 1 } = {}) {
  c.fillStyle = col; c.globalAlpha = alfa;
  for (let i = 0; i < n; i++) { let k = (i / n + t * v) % 1; if (k < 0) k += 1; const [x, y] = punto(pts, k); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
}
export function rect(c, x, y, w, h, r = 8, rell = K.tela, borde = null, g = 2) {
  c.beginPath(); c.roundRect(x, y, w, h, r); if (rell) { c.fillStyle = rell; c.fill(); } if (borde) { c.strokeStyle = borde; c.lineWidth = g; c.stroke(); }
}
export function caja(c, s, x, y, w, h, col = K.agua, rell = K.tela, tam = 15, tcol = K.claro) { rect(c, x - w / 2, y - h / 2, w, h, 10, rell, col, 2.5); txt(c, s, x, y + 1, tam, tcol); }
export function circ(c, x, y, r, rell, borde, g = 2.5) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (rell) { c.fillStyle = rell; c.fill(); } if (borde) { c.strokeStyle = borde; c.lineWidth = g; c.stroke(); } }
export function flecha(c, x1, y1, x2, y2, col = K.sol, w = 4, k = 1) {
  if (k <= 0) return; const x = mez(x1, x2, k), y = mez(y1, y2, k), a = Math.atan2(y2 - y1, x2 - x1), s = 6 + w * 1.6;
  hilo(c, [[x1, y1], [x - Math.cos(a) * s * .7, y - Math.sin(a) * s * .7]], col, w);
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a - .45) * s, y - Math.sin(a - .45) * s); c.lineTo(x - Math.cos(a + .45) * s, y - Math.sin(a + .45) * s); c.fill();
}
export function torre(c, x, y, s = 1, col = K.claro) {
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath();
  c.moveTo(-16, 0); c.lineTo(-4, -78); c.lineTo(4, -78); c.lineTo(16, 0); c.moveTo(-26, -60); c.lineTo(26, -60); c.moveTo(-20, -42); c.lineTo(20, -42);
  c.moveTo(-16, 0); c.lineTo(10, -40); c.moveTo(16, 0); c.lineTo(-10, -40); c.moveTo(-9, -44); c.lineTo(5, -76); c.moveTo(9, -44); c.lineTo(-5, -76); c.stroke();
  c.fillStyle = K.agua; for (const q of [-26, 26]) { c.beginPath(); c.arc(q, -55, 3, 0, TAU); c.fill(); } c.restore();
}
export function represa(c, x, y, s = 1, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#17616B'; c.beginPath(); c.moveTo(-70, 0); c.lineTo(-70, -58);
  for (let i = 0; i <= 10; i++) c.lineTo(-70 + i * 4.6, -58 + Math.sin(i * .9 + t * 2) * 1.8); c.lineTo(-24, 0); c.fill();
  c.fillStyle = K.claro; c.beginPath(); c.moveTo(-28, -72); c.lineTo(-10, -72); c.lineTo(26, 0); c.lineTo(-28, 0); c.fill();
  c.fillStyle = K.suave; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-14 + i * 4, -52 + i * 17); c.lineTo(-22, -52 + i * 17); c.lineTo(-22, -44 + i * 17); c.lineTo(-10 + i * 4, -44 + i * 17); c.fill(); }
  c.strokeStyle = K.agua; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const k = (t * .7 + i / 4) % 1; c.globalAlpha = 1 - k; c.beginPath(); c.moveTo(24 + k * 30, -6 + Math.sin(i * 2) * 3); c.lineTo(34 + k * 34, -4 + Math.sin(i * 2) * 3); c.stroke(); }
  c.globalAlpha = 1; c.restore();
}
export function ciudad(c, x, y, s = 1, luz = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const ed = [[-46, 34, 20], [-24, 58, 22], [0, 44, 18], [20, 70, 22], [44, 30, 18]];
  ed.forEach(([a, h, w], i) => {
    c.fillStyle = i % 2 ? K.tela2 : '#235C64'; c.fillRect(a, -h, w, h);
    for (let f = 0; f < Math.floor(h / 11); f++) for (let q = 0; q < 2; q++) { c.fillStyle = (i * 7 + f * 3 + q) % 10 / 10 < luz ? K.sol : '#0D2A2F'; c.fillRect(a + 4 + q * (w / 2 - 1), -h + 5 + f * 11, 5, 6); }
  }); c.restore();
}
export function trafo(c, x, y, s = 1, a = K.rojo, b = K.sol) { circ(c, x, y - 9 * s, 15 * s, null, a, 4 * s); circ(c, x, y + 9 * s, 15 * s, null, b, 4 * s); }
export function gener(c, x, y, r = 18, col = K.agua, t = 0) { circ(c, x, y, r, K.tela, col, 3); c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (let i = -10; i <= 10; i++) { const q = x + i * r * .06, w = y + Math.sin(i / 10 * Math.PI + t * 4) * r * .35; i > -10 ? c.lineTo(q, w) : c.moveTo(q, w); } c.stroke(); }
export function carga(c, x, y, s = 1, col = K.claro) { c.fillStyle = col; c.beginPath(); c.moveTo(x - 9 * s, y); c.lineTo(x + 9 * s, y); c.lineTo(x, y + 16 * s); c.fill(); }
export function interr(c, x, y, cerrado = 1, s = 1, vert = false) {
  c.save(); c.translate(x, y); if (vert) c.rotate(Math.PI / 2); c.scale(s, s);
  rect(c, -12, -12, 24, 24, 4, cerrado > .5 ? K.rojo : K.fondo, K.rojo, 3);
  c.strokeStyle = cerrado > .5 ? K.claro : K.rojo; c.lineWidth = 3.5; c.lineCap = 'round'; c.rotate(-(1 - cerrado) * Math.PI / 2); c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.stroke(); c.restore();
}
export function pantalla(c, x, y, w, h, col = K.suave) { rect(c, x, y, w, h, 10, '#07181B', col, 3); c.fillStyle = col; c.fillRect(x + w / 2 - 6, y + h, 12, 10); c.fillRect(x + w / 2 - 24, y + h + 9, 48, 4); }
export function persona(c, x, y, s = 1, col = K.rosa) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-26, -34, 0, -34); c.quadraticCurveTo(26, -34, 26, 0); c.fill();
  circ(c, 0, -50, 15, '#D9A273'); c.fillStyle = '#2A1B16'; c.beginPath(); c.arc(0, -53, 15.5, Math.PI, 0); c.fill();
  c.strokeStyle = K.claro; c.lineWidth = 3; c.beginPath(); c.arc(0, -50, 18, Math.PI * 1.05, -.05 * Math.PI); c.stroke(); circ(c, 17, -48, 4.5, K.claro); circ(c, -17, -48, 4.5, K.claro); c.restore();
}
export function medidor(c, x, y, r, k, col = K.sol, lab = '') {
  circ(c, x, y, r, '#07181B', K.suave, 3); c.lineWidth = 3; c.strokeStyle = K.tela2; c.beginPath(); c.arc(x, y, r * .72, Math.PI * .8, Math.PI * 2.2); c.stroke();
  const a = Math.PI * (.8 + 1.4 * lim(k)); c.strokeStyle = col; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * .66, y + Math.sin(a) * r * .66); c.stroke(); circ(c, x, y, 4, col);
  if (lab) txt(c, lab, x, y + r * .5, r * .3, K.claro);
}
export function onda(c, x, y, w, amp, fase, t, col, g = 4, ciclos = 2, k = 1) {
  c.strokeStyle = col; c.lineWidth = g; c.lineCap = 'round'; c.beginPath();
  for (let i = 0; i <= 90 * k; i++) { const u = i / 90, q = x + u * w, z = y - Math.sin(u * ciclos * TAU + fase - t * 2) * amp; i ? c.lineTo(q, z) : c.moveTo(q, z); } c.stroke();
}
export function rayo(c, x, y, s = 1, col = K.sol) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(6, -22); c.lineTo(-12, 4); c.lineTo(-1, 4); c.lineTo(-6, 22); c.lineTo(13, -5); c.lineTo(2, -5); c.closePath(); c.fill(); c.restore(); }
export function tilde(c, x, y, s = 1, ok = true) { circ(c, x, y, 14 * s, ok ? K.agua : K.rojo); c.strokeStyle = K.fondo; c.lineWidth = 4 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); if (ok) { c.moveTo(x - 6 * s, y); c.lineTo(x - 1.5 * s, y + 5 * s); c.lineTo(x + 7 * s, y - 5 * s); } else { c.moveTo(x - 5 * s, y - 5 * s); c.lineTo(x + 5 * s, y + 5 * s); c.moveTo(x + 5 * s, y - 5 * s); c.lineTo(x - 5 * s, y + 5 * s); } c.stroke(); }
