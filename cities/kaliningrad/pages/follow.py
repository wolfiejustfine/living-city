"""Reproduce the offline movement checks with Playwright and WebGL 2."""
import sys,os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport=dict(width=720,height=440),is_mobile=False,has_touch=False,locale='ru-RU',reduced_motion='no-preference',offline=True)
 p=ctx.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
 p.set_default_timeout(90000)
 p.goto(Path(sys.argv[1]).resolve().as_uri()+'?quality=mini&inspect&lang=ru&light=day')
 p.wait_for_selector('body[data-ready]')
 p.evaluate("document.querySelector('#motion').click(); document.querySelector('#rides [data-ride=launch]').click()")
 p.wait_for_function("document.body.dataset.following==='true' && Number(document.body.dataset.ships)>0")
 print('Flight OK',p.evaluate('({...document.body.dataset})'))
 p.evaluate("document.querySelector('#plus').click()")
 p.wait_for_function("JSON.parse(document.querySelector('canvas').dataset.camera).dist<126 && document.body.dataset.following==='true'")
 p.mouse.move(360,220);p.mouse.down();p.mouse.move(295,255,steps=2);p.mouse.up()
 p.wait_for_function("document.body.dataset.following==='false'")
 assert not errors,errors
 print('Zoom and drag OK')
 b.close()
