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
  def reply(route):
   calls.append(route.request.url)
   route.fulfill(json={'latitude':54.701485,'longitude':20.498322,'current':{'time':int(time.time())-200,'interval':900,'temperature_2m':3.5,'weather_code':63,'wind_speed_10m':5,'wind_direction_10m':225,'cloud_cover':89,'precipitation':.2,'visibility':8500,'snow_depth':0}},headers={'Access-Control-Allow-Origin':'*'})
  if not offline:p.route('https://api.open-meteo.com/**',reply)
  url=Path(sys.argv[1]).resolve().as_uri() if offline else f'http://127.0.0.1:{server.server_port}/kaliningrad/'
  def open_map(params):
   p.goto(url+'?quality=mini&inspect&'+params,timeout=90000)
   p.wait_for_selector('body[data-ready]',state='attached',timeout=90000)
   assert p.evaluate("!!document.querySelector('canvas').getContext('webgl2')")
  def run(js):return p.evaluate(js)
  def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
  def frames(n=2):run("async()=>{for(let i=0;i<"+str(n)+";i++)await new Promise(r=>requestAnimationFrame(r))}")
  def pose():return json.loads(p.locator('canvas').get_attribute('data-camera'))
  def fits():
   assert run("""()=>[...document.querySelectorAll('header,#languages,#controls,#dock,aside,footer,#skystrip,#conditionsButton')].filter(e=>e.offsetWidth).every(e=>{let b=e.getBoundingClientRect();return b.x>=-1&&b.right<=innerWidth+1&&b.y>=-1&&b.bottom<=innerHeight+1})""")
  open_map('lang=ru&view=bad' if offline else 'lang=en&view=river')
  assert ('view=bad' not in p.url)
  assert run('document.documentElement.lang')==('ru' if offline else 'en')
  if not offline:assert run("document.querySelector('#name').textContent")=='Pregolya River'
  strip=p.locator('#skystrip')
  if offline:
   assert strip.get_attribute('data-weather')=='fallback'
   assert run("document.querySelector('#conditions').textContent")=='Нет данных о погоде'
  else:
   p.wait_for_selector('#skystrip[data-weather=model]')
   assert '3.5 °C' in p.locator('#conditions').text_content()
   assert float(strip.get_attribute('data-wet'))>0
   assert 'latitude=54.706&longitude=20.498' in calls[0]
   click('#conditionsButton')
   assert 'Open-Meteo' in p.locator('#weatherInfo').text_content()
   click('dialog .close')
  print('ready',w,h,offline,pose(),flush=True)
  fits()
  click('#search')
  for q,match in [('собор','собор'),('cathedral','собор'),('Медовый','Медовый'),('Honey','Медовый'),('Oktyabrskaya','Октябрьская')]:
   result=p.evaluate("""q=>{let e=document.querySelector('input');e.value=q;e.dispatchEvent(new Event('input'));let a=document.querySelector('#results button');return a?a.title+a.textContent:''}""",q)
   assert match in result,(q,result)
  fits()
  run("document.querySelector('input').value='собор';document.querySelector('input').dispatchEvent(new Event('input'))")
  click('#results button');frames();assert 'view=cathedral' in p.url
  click('#plus');frames();before=pose()
  for mode,hh in [('day','14:30'),('sunset','20:51'),('night','23:35')]:
   click('[data-light='+mode+']')
   assert 'light='+mode in p.url and 'view=cathedral' in p.url
   assert strip.get_attribute('data-weather')=='preset'
   assert p.locator('#when').text_content()==hh
   alt=float(strip.get_attribute('data-alt'))
   assert {'day':alt>40,'sunset':0<alt<2,'night':alt<-10}[mode]
   assert pose()==before
  assert float(strip.get_attribute('data-lamps'))>.9
  print('day, sunset and night OK')
  click('#en' if offline else '#ru');frames();assert before==pose()
  assert run("document.querySelector('#name').textContent")==('Königsberg Cathedral' if offline else 'Кафедральный собор')
  assert 'view=cathedral' in p.url and 'light=night' in p.url
  click('#info');assert run("document.querySelector('dialog').open");click('dialog .close')
  click('aside .close');click('#labels');assert run("document.querySelector('#labels').getAttribute('aria-pressed')")=='false'
  click('#home');frames();assert pose()['dist']>1000
  if not offline:
   c=ctx.new_cdp_session(p)
   before=pose()
   def touch(k,pts):c.send('Input.dispatchTouchEvent',dict(type=k,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(pts)]))
   touch('touchStart',[(120,390),(230,390)]);touch('touchMove',[(80,370),(270,420)]);touch('touchEnd',[]);frames(3)
   assert pose()['dist']<before['dist'] and pose()['az']!=before['az']
   p.set_viewport_size(dict(width=820,height=390));frames()
   click('#search');fits();click('#results button');frames();fits()
   print('landscape + touch OK',flush=True)
   open_map('lang=ru&view=port&light=sunset');frames();fits()
   assert strip.get_attribute('data-mode')=='sunset' and len(calls)==1
   assert run("document.querySelector('#name').textContent")=='Морской торговый порт'
   open_map('lang=xx');assert run('document.documentElement.lang')=='ru'
  print('search + camera + language + links OK',errors,flush=True)
  ctx.close()
 b.close()
server.shutdown()
assert not errors,errors
