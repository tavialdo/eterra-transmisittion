"""Prueba la app instalada en un Android virtual: permiso, pantallas, avisos y alarmas a la hora."""
import subprocess, re, time, os, sys
OUT = 'salida/capturas'; os.makedirs(OUT, exist_ok=True); fallas = []; PK = 'py.tavialdo.nanduti'
def adb(*a, t=60): return subprocess.run(['adb', *a], capture_output=True, text=True, timeout=t).stdout
def sh(c): return adb('shell', c)
def foto(n):
    with open(f'{OUT}/{n}.png', 'wb') as f: f.write(subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True).stdout)
def ui():
    for _ in range(4):
        sh('uiautomator dump /sdcard/u.xml'); x = sh('cat /sdcard/u.xml')
        if '<node' in x: return x
        time.sleep(1)
    return ''
def centro(n):
    a = list(map(int, re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', n).groups()))
    return ((a[0] + a[2]) // 2, (a[1] + a[3]) // 2) if a[2] > a[0] and a[3] > a[1] else None
def toca(txt, intentos=10, app=True):
    for _ in range(intentos):
        x = ui(); nodos = re.findall(r'<node [^>]*>', x)
        if "responding" in x:  # cartel del sistema por otra app (el emulador va lento): se elige esperar
            for n in nodos:
                if 'text="Wait"' in n and centro(n): sh('input tap %d %d' % centro(n))
            time.sleep(3); continue
        if app and PK not in x and 'permissioncontroller' not in x:
            sh(f'am start -n {PK}/.MainActivity'); time.sleep(4); continue
        for n in nodos:
            t = re.search(r' text="([^"]*)"', n).group(1); d = re.search(r'content-desc="([^"]*)"', n).group(1)
            if (re.fullmatch(txt, t, re.I) or re.fullmatch(txt, d, re.I)) and centro(n):
                sh('input tap %d %d' % centro(n)); time.sleep(1.5); return True
        time.sleep(1.5)
    ok(False, 'no aparece: ' + txt); return False
def ok(c, m):
    print(('OK  ' if c else 'MAL ') + m, flush=True)
    if not c: fallas.append(m)
def avisos(): return sh('dumpsys notification --noredact')
print(adb('install', '-r', 'salida/app-debug.apk', t=240)); adb('logcat', '-c'); adb('root'); time.sleep(4); adb('wait-for-device')
sh('settings put global hide_error_dialogs 1'); time.sleep(25); sh('settings put global auto_time 0'); sh('settings put global stay_on_while_plugged_in 3'); sh('input keyevent 82')
sh(f'am start -W -n {PK}/.MainActivity'); time.sleep(9); foto('01_inicio')
toca('Empezar'); toca(r'Seguir en el día \d+'); foto('02_avisos'); toca('Activar avisos'); time.sleep(1); foto('03_permiso'); toca('Allow|Permitir'); time.sleep(3); foto('04_hoy')
ok('granted=true' in re.search(r'POST_NOTIFICATIONS.*', sh(f'dumpsys package {PK}')[::1].split('runtime permissions')[-1] or 'x').group(0), 'permiso de avisos concedido')
al = sh('dumpsys alarm'); ok(al.count(f'tag=*walarm*:aviso') >= 3 or al.count(f'{PK}/.AlarmaReceiver') >= 3, 'tres alarmas programadas'); open('salida/alarmas.txt', 'w').write('\n'.join(l for l in al.splitlines() if 'nanduti' in l)[:6000])
toca('Videos'); time.sleep(2); foto('05_videos'); toca('.*Los ojos y las manos.*'); time.sleep(9); foto('06_video'); sh('input keyevent 4'); time.sleep(1)
toca('Red'); toca('Entrar a la sala de control'); time.sleep(2); foto('07_red'); toca('Correr RTCA'); foto('08_rtca'); sh('input keyevent 4')
toca('3D'); time.sleep(12); foto('09_3d'); toca('Descargador'); time.sleep(5); foto('10_3d_equipo')
sh('input keyevent 3'); time.sleep(1)
zona = sh('getprop persist.sys.timezone').strip()
for hora, nom, titulo in (('0614', 'manana', r'D[ií]a \d+ ·|Repaso ·'), ('1229', 'mediodia', 'Pregunta relámpago'), ('2029', 'noche', '5 minutos y no se corta|Hoy tejiste')):
    f = sh('date +%m%d').strip(); y = sh('date +%Y').strip(); sh(f'date {f}{hora}{y}.52'); sh('am broadcast -a android.intent.action.TIME_SET -p ' + PK); time.sleep(26)
    d = avisos(); ok(bool(re.search(titulo, d)), f'el aviso de la {nom} sale solo a su hora ({sh("date").strip()})')
    sh('cmd statusbar expand-notifications'); time.sleep(3); foto('11_aviso_' + nom)
    if nom == 'mediodia':
        x = ui(); bot = [b for b in re.findall(r' text="([^"]+)"[^>]*class="android.widget.Button"', x) if b not in ('Manage', 'Clear all')]; print('botones', bot)
        if bot: toca(re.escape(bot[0]), app=False); time.sleep(2); foto('12_respuesta'); ok(bool(re.search('Correcto|Casi', avisos())), 'responder desde la notificación')
        else: ok(False, 'la pregunta muestra sus botones')
    sh('cmd statusbar collapse'); time.sleep(1)
sh(f'am start -n {PK}/.MainActivity'); time.sleep(4); foto('13_vuelta')
lg = adb('logcat', '-d'); open('salida/registro.txt', 'w').write('\n'.join(l for l in lg.splitlines() if re.search('nanduti|Nanduti|chromium|AndroidRuntime', l))[-60000:])
ok('FATAL EXCEPTION' not in lg or PK not in lg.split('FATAL EXCEPTION')[1][:600], 'sin cierres inesperados')
open('salida/resultado.txt', 'w').write('\n'.join(fallas) or 'TODO OK'); print('FALLAS:', fallas)
