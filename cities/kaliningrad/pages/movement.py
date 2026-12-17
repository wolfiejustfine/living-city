"""Reproduce the offline movement checks with Playwright and WebGL 2."""
import sys,os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport=dict(width=390,height=820),is_mobile=True,has_touch=True,locale='ru-RU',reduced_motion='reduce',offline=True)
 p=ctx.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
 p.set_default_timeout(90000)
 url=Path(sys.argv[1]).resolve().as_uri()+'?quality=mini&inspect&lang=ru&light=sunset&ride=launch'
 p.goto(url)
 def state():return p.evaluate('({...document.body.dataset})')
 def eye():return json.loads(p.locator('canvas').get_attribute('data-camera'))
 def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
 def wait(s):p.wait_for_function('()=>{const d=document.body.dataset;return '+s+'}')
 def frames(n=2):p.evaluate("async()=>{for(let i=0;i<"+str(n)+";i++)await new Promise(r=>requestAnimationFrame(r))}")
 def fits():
  assert p.evaluate("""()=>[...document.querySelectorAll('#dock,#dock button,#watch,#unfollow,#skystrip,aside')].filter(e=>e.offsetWidth).every(e=>{let b=e.getBoundingClientRect();return b.x>=-1&&b.right<=innerWidth+1&&b.y>=-1&&b.bottom<=innerHeight+1})""")
 wait("d.ready&&d.following==='true'&&d.ships>0")
 assert state()['moving']=='false'
 fits()
 start=state()['aim'];before=eye()
 click('#watch .pause');wait("d.moving==='true'&&Number(d.time)>.4");frames()
 assert start!=state()['aim'] and before!=eye()
 click('#plus');frames();assert state()['following']=='true' and eye()['dist']<before['dist']
 click('#watch .pause');wait("d.moving==='false'")
 a=state()['aim'];click('#en');click('[data-light=night]');frames()
 assert a==state()['aim'] and 'ride=launch' in p.url and state()['following']=='true'
 assert 'Kant' in p.locator('#trackname').inner_text()
 click('#unfollow');wait("!d.ride&&d.following==='false'");assert 'ride=' not in p.url
 print('Offline link, pause, motion, tracking, language, light and release OK',flush=True)
 click('#ru');click('[data-light=day]');click('#motion');fits()
 assert p.locator('#rides button').count()==7 and p.locator('#layers button').count()==5
 for layer in ['boats','trains','walkers','bikes','cars']:
  q='[data-layer='+layer+']'
  click(q);assert p.locator(q).get_attribute('aria-pressed')=='false'
 frames()
 assert state()['ships']=='0' and state()['people']=='0' and state()['vehicles']=='0'
 for i,(r,field) in enumerate([('harbour','ships'),('island','people'),('quay','people'),('bike','people'),('avenue','vehicles'),('station','railcars')]):
  if i:click('#motion')
  click('#rides [data-ride='+r+']')
  frames()
  wait("d.ride==='"+r+"'&&d.following==='true'&&d."+field+">0")
  fits()
  assert 'ride='+r in p.url
  print(r,'OK',state()[field],flush=True)
 click('#watch .pause');wait("d.moving==='true'")
 a=state()['aim'];frames(3);assert a!=state()['aim']
 c=ctx.new_cdp_session(p)
 def touch(k,pts):c.send('Input.dispatchTouchEvent',dict(type=k,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(pts)]))
 touch('touchStart',[(90,350)]);touch('touchMove',[(174,415)]);touch('touchEnd',[])
 wait("!d.ride&&d.following==='false'")
 assert 'ride=' not in p.url
 p.set_viewport_size(dict(width=820,height=390));click('#motion');fits()
 click('#rides [data-ride=launch]');wait("d.ride==='launch'&&d.following==='true'");fits()
 p.keyboard.press('Escape');wait("!d.ride&&d.following==='false'")
 print('Layers, touch release, landscape and Escape OK',errors,flush=True)
 b.close()
assert not errors,errors
