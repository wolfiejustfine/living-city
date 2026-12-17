"""Reproduce the offline movement checks with Playwright and WebGL 2."""
import sys,os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport=dict(width=620,height=440),is_mobile=False,has_touch=False,locale='ru-RU',reduced_motion='no-preference',offline=True)
 p=ctx.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
 p.set_default_timeout(90000)
 url=Path(sys.argv[1]).resolve().as_uri()+'?inspect&lang=en&light=day&ride=avenue'
 p.goto(url)
 def state():return p.evaluate('({...document.body.dataset})')
 def eye():return json.loads(p.locator('canvas').get_attribute('data-camera'))
 def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
 def wait(s):p.wait_for_function('()=>{const d=document.body.dataset;return '+s+'}')
 def frames(n=2):p.evaluate("async()=>{for(let i=0;i<"+str(n)+";i++)await new Promise(r=>requestAnimationFrame(r))}")
 def fits():
  assert p.evaluate("""()=>[...document.querySelectorAll('#dock,#dock button,#watch,#unfollow,#skystrip,aside')].filter(e=>e.offsetWidth).every(e=>{let b=e.getBoundingClientRect();return b.x>=-1&&b.right<=innerWidth+1&&b.y>=-1&&b.bottom<=innerHeight+1})""")

 wait("d.ready&&d.following==='true'&&d.moving==='true'")
 print('Moving car',state(),flush=True)
 wait("Number(d.aim.split(',')[2])>=2969")
 assert 1.8<float(state()['aim'].split(',')[1])<3.6
 print('Over the bridge',state(),flush=True)
 p.mouse.move(270,225);p.mouse.down();p.mouse.move(385,280,steps=2);p.mouse.up()
 wait("!d.ride&&d.following==='false'")
 click('#motion');click('#rides [data-ride=bike]')
 frames()
 wait("d.ride==='bike'&&d.following==='true'&&d.people>0")
 a=state()['aim'];frames(3);assert a!=state()['aim']
 print('Transition and cycling',state(),flush=True)
 click('#motion');click('#rides [data-ride=quay]')
 frames()
 wait("d.ride==='quay'&&d.following==='true'&&d.people>0")
 a=state()['aim'];frames(3);assert a!=state()['aim']
 print('Transition and walking',state(),flush=True)
 click('#home');wait("!d.ride")
 b.close()
assert not errors,errors
