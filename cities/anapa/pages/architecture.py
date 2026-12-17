"""Offline close-ups, translated search and real raycasting at the centre of the canvas."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,os,json
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=940,height=588),locale='ru-RU',reduced_motion='reduce',offline=True,has_touch=True)
 p.set_default_timeout(120000)
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
 def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
 def frames(n=2):p.evaluate('async n=>{while(n-->0)await new Promise(r=>requestAnimationFrame(r))}',n)
 def pose():return json.loads(p.locator('canvas').get_attribute('data-camera'))
 def label():return p.locator('#name').text_content()
 def check_panel():
  assert p.evaluate("""()=>{let a=document.querySelector('aside'),r=a.getBoundingClientRect();
   return r.left>=0&&r.top>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&a.scrollWidth<=a.clientWidth+1}""")
 url=Path(sys.argv[1]).resolve().as_uri()+'?inspect&lang=ru&light=day&quality=mini&view=gate'
 p.goto(url)
 p.wait_for_selector('body[data-ready]',state='attached')
 assert label()=='Русские ворота'
 frames()
 for i,(query,site,title) in enumerate([('крепость','gate','Russian Gate'),('onuphrius','onuphrius','Church of St Onuphrius'),('морпорт','port','Marine Passenger Terminal')]):
  click('#return');check_panel()
  assert p.locator('#results button').count()==15
  click('[data-i=architecture]')
  assert p.locator('#results button').count()==4
  p.evaluate("q=>{let e=document.querySelector('input');e.value=q;e.dispatchEvent(new Event('input'))}",query)
  assert p.locator('#results button').count()==1
  click('#results button');frames()
  before=pose()
  click('#en');frames()
  assert pose()==before and label()==title and 'view='+site in p.url
  assert p.locator('#kind').text_content()=='Approximate model'
  check_panel()
  click('aside .close');frames()
  p.mouse.click(470,294)
  frames()
  print(site,label(),p.url.split('?')[-1],flush=True)
  assert label()==title and 'view='+site in p.url
  click('#ru')
 click('[data-light=night]')
 for w,h in [(390,820),(820,390)]:
  p.set_viewport_size(dict(width=w,height=h));frames()
  click('#return');click('[data-i=architecture]');check_panel()
  click('#results button:nth-child(3)');frames()
  check_panel()
  assert label()=='Русские ворота' and 'light=night' in p.url
  print(w,h,pose(),flush=True)
 b.close()
assert not errors,errors
print('OK')
