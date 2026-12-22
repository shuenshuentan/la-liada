# Plays the app like a student on an iPhone-sized screen: home, a full round (a wrong answer, a hint, then right ones),
# the end screen and "Mi nivel". Fails on any page error and saves screenshots to look over.
# pip install playwright && python3 tools/smoke.py . /tmp/smoke
import sys, threading, http.server, functools, json
from pathlib import Path
from playwright.sync_api import sync_playwright
APP, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(APP), **{}))
srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/'
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name, vp in [('iphone', {'width': 390, 'height': 844}), ('small', {'width': 320, 'height': 640})]:
        pg = b.new_context(viewport=vp, device_scale_factor=2, is_mobile=True, has_touch=True).new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        shot = lambda n: pg.screenshot(path=str(OUT / f'{name}-{n}.png'), full_page=True)
        pg.goto(URL); pg.wait_for_timeout(400); shot('1-home')
        pg.click('text=Ronda de hoy'); pg.wait_for_timeout(200)
        for i in range(8):
            q = pg.evaluate("() => document.querySelector('.word') ? 'fix' : 'end'")
            if i == 0:   # the first one: get it wrong, then use a hint
                pg.locator('[data-pick]').nth(0 if q == 'end' else 1).click()
                if pg.locator('[data-act=next]').count() == 0:
                    shot('2-wrong'); pg.click('[data-act=hint]')
            while pg.locator('[data-act=next]').count() == 0:   # try each button until it's right
                for k in range(pg.locator('[data-pick]:not([disabled])').count()):
                    btn = pg.locator('[data-pick]:not([disabled])').nth(k)
                    if 'no' in (btn.get_attribute('class') or ''): continue
                    btn.click(); break
            if i < 2: shot(f'3-right-{q}')
            pg.click('[data-act=next]'); pg.wait_for_timeout(120)
        pg.wait_for_timeout(300); shot('4-end')
        st = pg.evaluate("() => JSON.parse(localStorage.getItem('laliada-v1'))")
        assert st['rounds'] == 1 and sum(t for d in st['days'].values() for _, t in d.values()) == 8, st
        pg.click('text=Ver mi nivel'); pg.wait_for_timeout(200); shot('5-nivel')
        pg.click('[data-skill=past]'); pg.click('text=Practicar esto'); pg.wait_for_timeout(200)
        assert pg.locator('[data-pick]').count() >= 3; shot('6-practice')
        pg.click('text=Salir'); pg.click('[data-unit="3"]'); pg.wait_for_timeout(150); shot('7-unit3')
        pg.reload(); pg.wait_for_timeout(300)
        assert 'Mi nivel' in pg.inner_text('body')
        # wide overflow check
        assert pg.evaluate('document.documentElement.scrollWidth') <= vp['width'], 'page scrolls sideways'
        pg.context.close()
    b.close()
print('errors:', errs or 'none'); sys.exit(1 if errs else 0)
