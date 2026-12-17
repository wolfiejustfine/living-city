"""From the repository root, pass the path to the standalone HTML."""
import json,os,sys,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='release'))
threading.Thread(target=server.serve_forever,daemon=True).start()
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 def page(offline):
  global p
  p=b.new_page(viewport=dict(width=780,height=480) if offline else dict(width=390,height=820),is_mobile=not offline,has_touch=not offline,reduced_motion='no-preference' if offline else 'reduce',locale='ru-RU',offline=offline)
  p.set_default_timeout(120000)
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
  p.on('requestfailed',lambda r:errors.append(r.url[:120]))
  if offline:p.on('request',lambda r:errors.append(r.url[:100]) if r.url.startswith('http') else None)
 def ready():p.wait_for_selector('body[data-ready]',state='attached')
 def frames(n=2):p.evaluate('async n=>{while(n-->0)await new Promise(r=>requestAnimationFrame(r))}',n)
 def click(q):p.evaluate('q=>document.querySelector(q).click()',q)
 def txt(q):return p.locator(q).text_content()
 def body():return p.evaluate('({...document.body.dataset})')
 def pose():return json.loads(p.locator('canvas').get_attribute('data-camera'))
 def setstop(i):p.evaluate("i=>{const s=document.querySelector('#stops');s.selectedIndex=i-1;s.dispatchEvent(new Event('change'))}",i)
 def fits(indices=None):
  result=p.evaluate("""indices=>{let ids=['#journey','#counter','#name','#story','#stops','#back','#next','#autoplay','#dock','#languages','#skystrip','aside .close','#controls','#tour','footer'];
  let failures=[];
  for(const n of indices){
   if(n){
    const sel=document.querySelector('#stops');
    sel.selectedIndex=n-1;sel.dispatchEvent(new Event('change'));
    if(new URL(location.href).searchParams.get('stop')!==String(n)||!document.querySelector('#counter').textContent.startsWith(String(n).padStart(2,'0'))) failures.push(n);
   }
  let r=ids.map(id=>[id,document.querySelector(id).getBoundingClientRect()]).filter(([_,a])=>a.width>0);
  for(const [id,a] of r){
   if(a.left<-.5||a.right>innerWidth+.5||a.top<-.5||a.bottom>innerHeight+.5)failures.push(id);
   for(const [j,z] of r)if(id<j&&!(id==='#dock'&&j==='#tour')&&Math.min(a.right,z.right)-Math.max(a.left,z.left)>2&&Math.min(a.bottom,z.bottom)-Math.max(a.top,z.top)>2)failures.push([id,j]);
  }
  }return failures}""",indices or [0])
  assert not result,(result,p.viewport_size,txt('#name'))
 page(True)
 p.goto(Path(sys.argv[1]).resolve().as_uri()+'?inspect&lang=ru&light=day&quality=mini')
 ready()
 click('#tour');frames()
 assert body()['tourState']=='playing' and body()['flying']=='true'
 click('#autoplay');frames()
 s=pose();frames(3);assert pose()==s
 click('#en');click('[data-light=night]');frames()
 assert txt('#name')=='Fishing Village' and pose()==s and 'stop=1' in p.url and 'light=night' in p.url
 click('#autoplay');frames()
 assert pose()!=s and body()['tourState']=='playing'
 p.mouse.move(530,208);p.mouse.down();p.mouse.move(607,232,steps=2);p.mouse.up()
 assert body()['tourState']=='manual'
 click('#autoplay');frames()
 assert body()['tourState']=='playing'
 p.keyboard.press('ArrowRight');assert 'stop=2' in p.url
 p.keyboard.press('ArrowLeft');assert 'stop=1' in p.url
 p.keyboard.press('Escape');assert 'tour=' not in p.url and 'stop=' not in p.url
 print('Flight, pause, language, light, drag, keyboard and exit OK',flush=True)
 p.close()
 page(False)
 url='http://127.0.0.1:%s/kaliningrad/?inspect&quality=mini&lang=ru&light=night&tour=pregolya&stop='%server.server_port
 p.goto(url+'99');ready()
 assert 'stop=1' in p.url and body()['tourState']=='paused'
 fits([3,4,7,8,2,6,5,9,10,1])
 setstop(3);frames()
 assert txt('#name')=='Смотровая башня «Маяк»' and body()['flying']=='false'
 click('#en');frames();link=p.url
 assert 'lang=en' in link and 'stop=3' in link
 p.reload();ready();frames()
 assert txt('#name')=='Lighthouse Viewpoint' and p.url==link and body()['tourState']=='paused'
 narrow=pose()
 print('All stops, reduced motion, invalid stop and link reload OK',flush=True)
 c=p.context.new_cdp_session(p)
 def touch(k,pts):c.send('Input.dispatchTouchEvent',dict(type=k,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(pts)]))
 click('#autoplay')
 touch('touchStart',[(100,320),(230,330)]);touch('touchMove',[(74,304),(276,375)]);touch('touchEnd',[]);frames()
 assert body()['tourState']=='manual' and pose()['dist']<narrow['dist']
 setstop(3)
 for w,h in [(820,390),(1200,630),(390,820)]:
  p.set_viewport_size(dict(width=w,height=h));frames()
  fits()
  assert (pose()['dist']>300)==(w==390)
  fits([1,2,4,5,6,7,8,9,10,3])
 print('Touch interruption, orientation and panel clearance OK',flush=True)
 setstop(10);click('#autoplay');frames()
 assert 'stop=1' in p.url and body()['tourState']=='playing'
 p.wait_for_function("location.search.includes('stop=2')")
 click('#autoplay')
 assert body()['tourState']=='paused'
 click('aside .close');frames();fits()
 assert 'tour=' not in p.url
 click('#tour');assert body()['tourState']=='paused'
 click('aside .close');click('#motion');click('[data-ride=launch]');frames();click('#tour');frames()
 assert not body()['ride'] and 'ride=' not in p.url and 'tour=pregolya' in p.url
 print('Replay, timed advance and motion handoff OK',errors,flush=True)
 b.close()
server.shutdown()
assert not errors,errors
