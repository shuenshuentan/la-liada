# Opens the teacher page for every class and lesson, plays the big screen, and checks each app opens offline.
# python3 tools/smoke_profe.py . /tmp/smoke
import sys, threading, http.server, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
APP, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(APP)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/'
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name, vp in [('laptop', {'width': 1280, 'height': 800}), ('phone', {'width': 390, 'height': 844})]:
        c = b.new_context(viewport=vp, permissions=['clipboard-read', 'clipboard-write']); pg = c.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        shot = lambda n: pg.screenshot(path=str(OUT / f'profe-{name}-{n}.png'))
        for cls, units in [('b7', [1, 2]), ('b8', [1, 2]), ('g7', [1, 2]), ('g8', [1, 2]), ('a8', [2])]:
            for u in units:
                for l in [1, 2, 3]:
                    pg.goto(f'{URL}profe/#{cls}/{u}/{l}'); pg.wait_for_selector(f'[data-class="{cls}"][aria-pressed="true"]'); pg.wait_for_selector(f'[data-lesson="{l}"][aria-pressed="true"]')
                    assert pg.locator('.item').count() >= 14 and pg.locator('.card.ojo').count() and pg.locator('.card').count() > 3
                    assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth'), (cls, u, l, 'too wide')
                    assert pg.evaluate("[...document.images].every((i) => i.complete ? i.naturalWidth : true)")
        pg.goto(f'{URL}profe/#b7/1/1'); pg.wait_for_selector('[data-class="b7"][aria-pressed="true"]'); pg.wait_for_timeout(200); shot('1-top')
        pg.screenshot(path=str(OUT / f'profe-{name}-2-all.png'), full_page=True)
        pg.locator('[data-flag]').first.click(); pg.click('[data-act=flags]'); pg.wait_for_selector('.toast')
        assert '(a1): Yo soy Paco' in pg.evaluate('navigator.clipboard.readText()')
        pg.click('[data-act=qr]'); pg.wait_for_timeout(300); shot('3-qr'); pg.click('dialog button'); pg.wait_for_timeout(200)
        for cls in ['b7/1/1', 'a8/2/1', 'g7/1/2']:
            pg.goto(f'{URL}profe/#{cls}'); pg.wait_for_selector(f'[data-class="{cls[:2]}"][aria-pressed="true"]'); pg.wait_for_timeout(100)
            total = pg.locator('.item').count(); pg.click('[data-act=big]'); pg.wait_for_timeout(200)
            for i in range(total):
                if i == 1: pg.locator('[data-o]').nth(0).click(); shot(f'4-big-{cls[:2]}-pick')
                if i < 2: shot(f'4-big-{cls[:2]}-{i}-ask')
                if pg.locator('.yes').count() == 0: pg.keyboard.press('ArrowRight')
                if i < 4 or pg.locator('.bs-ojo').count(): shot(f'4-big-{cls[:2]}-{i}-answer')
                assert pg.locator('.yes').count() == 1
                assert pg.evaluate("document.querySelector('dialog').scrollWidth <= innerWidth"), 'big screen too wide'
                if name == 'laptop': assert pg.evaluate("(() => { const d = document.querySelector('dialog'); return d.scrollHeight <= d.clientHeight + 1; })()"), f'big screen too tall: {cls} {i}'
                pg.keyboard.press('ArrowRight')
            pg.wait_for_timeout(150); assert pg.locator('dialog').count() == 0
        c.close()
    # Offline: the apps only register their service worker on https, so do it by hand here.
    for f in ['', 'g7/', 'g8/', 'b7/', 'b8/']:
        c = b.new_context(); pg = c.new_page(); pg.goto(URL + f); pg.wait_for_selector('.lvl')
        pg.evaluate("navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => 1)")
        pg.wait_for_function('navigator.serviceWorker.controller'); c.set_offline(True); pg.reload(); pg.wait_for_selector('.lvl')
        print(f or 'adv', 'opens offline', pg.evaluate('caches.keys()')); c.close()
print('errors:', errs or 'none'); sys.exit(bool(errs))
