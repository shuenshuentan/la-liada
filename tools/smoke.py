# Plays the app like a student on a phone: every level, the final, the revision windows, ¡Ojo! and the progress screen. Fails on any page error and saves screenshots to look over.
# pip install playwright && python3 tools/smoke.py . /tmp/smoke   (add 'adv,b7/' to play only some of the apps)
import sys, threading, http.server, functools, json
from pathlib import Path
from playwright.sync_api import sync_playwright
APP, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(APP), **{}))
srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/'
errs = []
import subprocess
UNITS = {'': 2, 'g7/': 1, 'g8/': 1, 'b7/': 1, 'b8/': 1}   # app folder: the unit it starts on
if len(sys.argv) > 3: UNITS = {f: UNITS[f] for f in sys.argv[3].replace('adv', '').split(',')}   # only some apps: 'adv,b7/'
def items(folder):
    js = f"import('{(APP / folder / 'content.js').as_uri()}').then((m) => console.log(JSON.stringify({{ key: m.APP.key, items: m.ITEMS }})))"
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], text=True))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for folder, name, vp in [(f, (f.strip('/') or 'adv') + '-' + n, v) for f in UNITS for n, v in [('iphone', {'width': 390, 'height': 844}), ('small', {'width': 320, 'height': 640})]]:
        U, data = UNITS[folder], items(folder); KEY, ITEMS, BASE = data['key'], data['items'], URL + folder
        pg = b.new_context(viewport=vp, device_scale_factor=2, is_mobile=True, has_touch=True).new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        shot = lambda n: pg.screenshot(path=str(OUT / f'{name}-{n}.png'), full_page=True)
        def solve(wrong=False):   # answers the question on screen; wrong=True misses first
            it = pg.evaluate("() => { const t = document.querySelector('.q').innerText; return t; }")
            if pg.locator('[data-type]').count():
                left = pg.inner_text('.sentence')
                q = next(i for i in ITEMS if i['k'] == 'fix' and ' '.join(i['w']) == left)
                if wrong:
                    pg.fill('#ans', 'patata'); pg.click('.type button'); assert 'Todavía no' in pg.inner_text('.panel')
                pg.fill('#ans', q['fix'].rstrip(',').replace('ó', 'o')); pg.click('.type button')
            else:
                fix = pg.locator('.word').count() > 0
                if fix:
                    q = next(i for i in ITEMS if i['k'] == 'fix' and i['w'] == pg.locator('.word').all_inner_texts()); right = q['bad']
                else: right = 0
                if wrong: pg.click(f'[data-pick="{1 if right != 1 else 0}"]')
                pg.click(f'[data-pick="{right}"]')
        def play(name, wrong=0, n=8):
            for i in range(n):
                if i == 0: shot(name + '-ask')
                solve(i < wrong)
                if i == 0 or pg.locator('.panel .ojo').count(): shot(name + '-right')
                pg.click('[data-act=next]')
                if pg.locator('dialog').count(): shot(name + '-quick-review'); pg.click('[data-rv=x]'); pg.wait_for_timeout(80)
            pg.wait_for_timeout(200); shot(name + '-end')
        saved = lambda: pg.evaluate("(k) => JSON.parse(localStorage.getItem(k))", KEY)
        pg.goto(BASE); pg.wait_for_timeout(400); shot('1-home')
        assert pg.locator('.lvl.shut').count() == 6
        pg.click(f'a[href="#/ronda/{U}-1-1"]'); pg.wait_for_selector('dialog'); shot('2-review')
        while pg.locator('dialog').count():
            if pg.locator('dialog .ojo').count() >= 2: shot('2-review-ojo')
            pg.click('[data-rv="+"]')
            pg.wait_for_timeout(80)
        play('3-level1', wrong=4); assert saved()['lv'][f'{U}-1-1'] == 4 and 'Casi' in pg.inner_text('.top')
        pg.click('text=Intentarlo otra vez'); pg.wait_for_timeout(150); play('4-level1'); assert saved()['lv'][f'{U}-1-1'] == 8
        pg.click('text=Siguiente nivel'); pg.wait_for_timeout(150); play('5-level2')
        pg.click('text=Siguiente nivel'); pg.wait_for_timeout(150); play('6-level3', wrong=1); assert saved()['lv'][f'{U}-1-3'] == 7
        for r in ['2-1', '2-2', '2-3', '3-1', '3-2', '3-3']:
            pg.evaluate("(r) => location.hash = '#/ronda/' + r", f'{U}-{r}'); pg.wait_for_timeout(150)
            if pg.locator('dialog').count(): pg.click('[data-rv=x]'); pg.wait_for_timeout(80)
            play('7-' + r)
        pg.click('text=Volver a las unidades'); pg.wait_for_timeout(150); shot('8-home-done'); pg.click(f'a[href="#/ronda/{U}-final"]'); pg.wait_for_timeout(150); play('8-final', n=10)
        assert str(U) in saved()['finals']
        pg.evaluate("location.hash = '#/nivel'"); pg.wait_for_timeout(200); shot('9-progress')
        pg.click('[data-skill-review]'); shot('9-progress-review'); pg.keyboard.press('Escape'); pg.wait_for_timeout(100); assert not pg.locator('dialog').count()
        pg.evaluate("location.hash = '#/ojo'"); pg.wait_for_timeout(200); shot('9-ojo')
        pg.evaluate("location.hash = '#/'"); pg.wait_for_timeout(100); pg.click('text=Ronda de hoy'); pg.wait_for_timeout(150); play('9-hoy')
        if folder:
            pg.evaluate("location.hash = '#/'"); pg.wait_for_timeout(100); pg.click('[data-unit="2"]'); pg.wait_for_timeout(100); shot('10-unit2')
            assert pg.locator('.lvl.shut').count() == 6 and saved()['unit'] == 2
            for r2 in ['2-1-1', '2-1-2', '2-1-3', '2-2-1', '2-2-2', '2-2-3', '2-3-1', '2-3-2', '2-3-3']:
                pg.evaluate("(r) => location.hash = '#/ronda/' + r", r2); pg.wait_for_timeout(120)
                if pg.locator('dialog').count(): pg.click('[data-rv=x]'); pg.wait_for_timeout(80)
                play('10-' + r2)
            pg.goto(BASE); pg.wait_for_timeout(300); assert '9 niveles' in pg.inner_text('body') or 'Casi lista' in pg.inner_text('body')
        # an older save, from before the levels existed, still opens; ?profe opens everything
        pg.evaluate("(k) => localStorage.setItem(k, JSON.stringify({ v: 1, days: { rel: { '2026-12-22': [3, 4] } }, q: {}, finals: {}, rounds: 1 }))", KEY)
        pg.goto(BASE + '?profe'); pg.wait_for_timeout(300); assert pg.locator('.lvl.shut').count() == 0
        for h in ['#/', '#/ojo', '#/nivel']:
            pg.evaluate("(h) => location.hash = h", h); pg.wait_for_timeout(100)
            assert pg.evaluate('document.documentElement.scrollWidth') <= vp['width'], h
        # wide overflow check
        assert pg.evaluate('document.documentElement.scrollWidth') <= vp['width'], 'page scrolls sideways'
        pg.context.close()
    b.close()
print('errors:', errs or 'none'); sys.exit(1 if errs else 0)
