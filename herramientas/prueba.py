"""Recorre la app en Chromium: misiones, quizzes, videos y ajustes. Uso: python3 prueba.py http://127.0.0.1:8123/"""
import sys
from playwright.sync_api import sync_playwright
U = sys.argv[1]; err = []
def ok(c, m): print(('OK  ' if c else 'MAL ') + m); err.append(m) if not c else None
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    g = b.new_page(viewport={'width': 360, 'height': 720}, device_scale_factor=1)
    g.on('pageerror', lambda e: err.append('JS ' + str(e))); g.on('console', lambda m: err.append(m.text) if m.type == 'error' else None)
    g.goto(U + 'index.html'); g.evaluate("localStorage.setItem('nanduti1',JSON.stringify({inicio:'2026-12-17'}))"); g.reload(); g.wait_for_selector('.pasos')
    toca = lambda s: g.evaluate("s=>document.querySelector(s).dispatchEvent(new MouseEvent('click',{bubbles:true}))", s)
    ir = lambda r: g.evaluate("r=>__app.ir(r)", r)
    def gana(n): 
        try: g.wait_for_selector('.fin', timeout=3000); ok(g.inner_text('.fin h1') == 'Misión lograda', 'misión ' + n)
        except Exception: ok(False, 'misión ' + n)
    ir('red/recorrido'); [toca(f'[data-e={x}]') for x in ('r0', 'b3', 'r3')]; gana('recorrido')
    ir('red/capacitores'); toca('[data-e=b3]'); [toca('[data-s="c+"]') for _ in range(3)]; gana('capacitores')
    ir('red/sobrecarga'); toca('[data-e=b4]'); [toca('[data-s="g+"]') for _ in range(4)]; toca('[data-e=b6]'); toca('[data-s="c+"]'); gana('sobrecarga')
    ir('red/n1'); toca('[data-s=rtca]'); ok('perjudicial' in g.inner_text('.hoja'), 'RTCA encuentra la salida peligrosa'); toca('[data-e=b3]'); [toca('[data-s="c+"]') for _ in range(3)]; toca('[data-s=rtca]'); gana('n1')
    for k in range(6):
        ir('red/mentira'); toca('[data-s=rtnet]'); ok('hay datos malos' in g.inner_text('.hoja'), 'RTNET detecta dato malo'); toca('.tab [data-m]'); gana('mentira')
    ir('red/mantenimiento'); toca('[data-e=r5]'); toca('[data-s=sw]'); g.wait_for_timeout(900); ok(not g.query_selector('.fin'), 'sacar T3 no se acepta'); toca('[data-s=sw]'); toca('[data-e=r7]'); toca('[data-s=sw]'); gana('mantenimiento')
    ir('quiz/3')
    for _ in range(4): g.evaluate("(()=>{const q=[...document.querySelectorAll('.ops button')];q[0].click()})()"); toca('[data-n]')
    ok(bool(g.query_selector('.fin')), 'quiz del día termina'); ir('quiz/x'); ok('de 20' in g.inner_text('.qz'), 'examen de 20')
    ir('orden')
    for _ in range(4):
        for k in range(len(g.query_selector_all('.orden button'))): toca(f'[data-i="{k}"]')
        g.wait_for_timeout(800)
    ok('Sin un solo error' in g.inner_text('#v'), 'ordenar pasos')
    ir('cine'); toca('[data-e=pq]')
    for _ in range(5): toca('.cine [data-a=sig]')
    g.wait_for_timeout(200); ok(not g.query_selector('.cine') and g.evaluate('__app.S().eps.pq') == 1, 'video termina y suma')
    for r in ['hoy', *[f'dia/{i}' for i in range(15)], 'cine', 'red', 'entrenar', 'tarjetas', 'avisos', 'red/libre', 'quiz/0']:
        ir(r); w = g.evaluate("[document.documentElement.scrollWidth,document.getElementById('v').scrollWidth]"); ok(max(w) <= 360, f'{r} entra en 360 px') if max(w) > 360 else None
    g.evaluate("__ruta('cine/n1')"); ok(bool(g.query_selector('.cine')), 'el aviso abre su video'); ok(g.evaluate('__atras()') is True and not g.query_selector('.cine'), 'botón atrás cierra el video')
    b.close()
print('\nERRORES:', err or 'ninguno'); sys.exit(bool(err))
