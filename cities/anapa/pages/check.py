"""Run from the root with a local standalone file. Tests the same app over HTTP and offline."""
import time,http.server,threading,functools,os,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='release'))
threading.Thread(target=server.serve_forever,daemon=True).start()
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for offline,w,h in [(True,1024,690),(False,390,820)]:
  ctx=b.new_context(viewport=dict(width=w,height=h),is_mobile=not offline,has_touch=not offline,locale='ru-RU',reduced_motion='reduce',offline=offline)
  p=ctx.new_page()
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
  p.on('requestfailed',lambda r:errors.append(r.url[:120]))
  if offline:p.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
  calls=[]
  def weather(route):
   calls.append(route.request.url)
   route.fulfill(json=dict(latitude=44.94916,longitude=37.35212,current=dict(time=int(time.time())-120,interval=900,
    temperature_2m=8.5,cloud_cover=67,wind_speed_10m=4,weather_code=63,precipitation=.5)),headers={'Access-Control-Allow-Origin':'*'})
  if not offline:p.route('https://api.open-meteo.com/**',weather)
  url=Path(sys.argv[1]).resolve().as_uri() if offline else f'http://127.0.0.1:{server.server_port}/anapa/'
  def open_map(params):
   p.goto(url+'?inspect&'+params,timeout=90000)
   p.wait_for_selector('body[data-ready]',state='attached',timeout=90000)
   assert p.evaluate("!!document.querySelector('canvas').getContext('webgl2')")
  def run(js):return p.evaluate(js)
  def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
  def frames(n=2):run("async()=>{for(let i=0;i<"+str(n)+";i++)await new Promise(r=>requestAnimationFrame(r))}")
  def pose():return json.loads(p.locator('canvas').get_attribute('data-camera'))
  def fits():
   assert run("""()=>[...document.querySelectorAll('header,#skystrip,#conditionsButton,#languages,#controls,#dock,aside,footer')].filter(e=>e.offsetWidth).every(e=>{let b=e.getBoundingClientRect();return b.x>=-1&&b.right<=innerWidth+1&&b.y>=-1&&b.bottom<=innerHeight+1})""")
  open_map('lang=ru&view=bad' if offline else 'lang=en&view=anapka')
  assert ('view=bad' not in p.url)
  assert run('document.documentElement.lang')==('ru' if offline else 'en')
  if not offline:assert run("document.querySelector('#name').textContent")=='Anapka River Mouth'
  sky=p.locator('#skystrip')
  def attr(n):return sky.get_attribute('data-'+n)
  if not offline:
   p.wait_for_selector('#skystrip[data-weather=model]',state='attached',timeout=20000)
   assert float(attr('wet'))>0 and '8.5' in sky.inner_text()
  else:assert attr('weather')=='fallback'
  initial=pose()
  for m in ['day','sunset','night','now']:
   click('[data-light='+m+']');frames()
   assert attr('mode')==m and pose()==initial and 'light='+m in p.url
   if m!='now':assert attr('weather')=='preset'
   if m=='night':assert float(attr('lamps'))>.7
   if m=='day':assert float(attr('alt'))>40
   if m=='sunset':assert 0<float(attr('alt'))<2
   fits()
  assert len(calls)==int(not offline)
  click('#conditionsButton');assert run("document.querySelector('dialog').open");click('dialog .close')
  click('[data-light=sunset]');click('[data-go=horizon]');frames()
  assert 'view=horizon' in p.url and pose()['dist']<200 and attr('mode')=='sunset'
  click('#en' if offline else '#ru');frames();assert 'view=horizon' in p.url and attr('mode')=='sunset'
  click('#ru' if offline else '#en');click('#home');frames()
  print('lighting + sea OK',flush=True)
  print('ready' ,w,h,offline,pose(),flush=True)
  fits()
  click('#search')
  for q,match in [('маяк','маяк'),('lighthouse','маяк'),('Анапка','Анапки'),('Anapka','Анапки'),('Samburova','Самбурова')]:
   result=p.evaluate("""q=>{let e=document.querySelector('input');e.value=q;e.dispatchEvent(new Event('input'));let a=document.querySelector('#results button');return a?a.title+a.textContent:''}""",q)
   assert match in result,(q,result)
  fits()
  run("document.querySelector('input').value='маяк';document.querySelector('input').dispatchEvent(new Event('input'))")
  click('#results button');frames();assert 'view=lighthouse' in p.url
  click('#plus');frames();before=pose()
  click('#en' if offline else '#ru');frames();assert before==pose()
  assert run("document.querySelector('#name').textContent")==('Anapa Lighthouse' if offline else 'Анапский маяк')
  assert 'view=lighthouse' in p.url
  click('#info');assert run("document.querySelector('dialog').open");click('dialog .close')
  click('aside .close');click('#labels');assert run("document.querySelector('#labels').getAttribute('aria-pressed')")=='false'
  click('#home');frames();assert pose()['dist']>2500
  if not offline:
   c=ctx.new_cdp_session(p)
   before=pose()
   def touch(k,pts):c.send('Input.dispatchTouchEvent',dict(type=k,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(pts)]))
   touch('touchStart',[(120,390),(230,390)]);touch('touchMove',[(80,370),(270,420)]);touch('touchEnd',[]);frames(3)
   assert pose()['dist']<before['dist'] and pose()['az']!=before['az']
   p.set_viewport_size(dict(width=820,height=390));frames()
   click('#search');fits();click('#results button');frames();fits()
   print('landscape + touch OK',flush=True)
   open_map('lang=ru&view=port&light=night');frames();fits();assert attr('mode')=='night' and len(calls)==1
   assert run("document.querySelector('#name').textContent")=='Морской вокзал'
   open_map('lang=xx');assert run('document.documentElement.lang')=='ru'
  print('search + camera + language + links OK',errors,flush=True)
  ctx.close()
 b.close()
server.shutdown()
assert not errors,errors
