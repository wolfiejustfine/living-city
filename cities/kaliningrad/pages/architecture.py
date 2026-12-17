"""Reproduce the offline movement checks with Playwright and WebGL 2."""
import sys,os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport=dict(width=960,height=565),is_mobile=False,has_touch=False,locale='ru-RU',reduced_motion='reduce',offline=True)
 p=ctx.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
 p.set_default_timeout(90000)
 base=Path(sys.argv[1]).resolve().as_uri()+'?inspect&quality=mini&lang=en&light=sunset&view='
 views=json.loads(Path(__file__).parents[1].joinpath('views.json').read_text())
 def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
 def frames(n=2):p.evaluate("async()=>{for(let i=0;i<"+str(n)+";i++)await new Promise(r=>requestAnimationFrame(r))}")
 def pose():return p.locator('canvas').get_attribute('data-camera')
 p.goto(base+'lighthouse')
 p.wait_for_selector("body[data-ready]")
 for key in ['lighthouse','hotel','exchange','double','fish','honey','port']:
  v=next(v for v in views if v['id']==key)
  if key!='lighthouse':
   click('#search')
   p.evaluate("""s=>{const el=document.querySelector('input');el.value=s;el.dispatchEvent(new Event('input'))}""",v['name'])
   click('#results button')
  frames()
  assert 'view='+key in p.url and p.locator('#name').text_content()==v['name'],(key,p.url)
  assert p.locator('#story').text_content()==v['en']
  before=pose()
  click('#ru');frames(1)
  assert p.locator('#name').text_content()==v['n'] and before==pose()
  assert p.locator('#story').text_content()==v['t']
  click('#en')
  assert 'light=sunset' in p.url
  print(key,'RU/EN and camera OK')
 p.goto(base+'hotel')
 p.wait_for_selector("body[data-ready]")
 assert p.locator('#name').text_content()=='Kaiserhof Hotel'
 b.close()
assert not errors,errors
