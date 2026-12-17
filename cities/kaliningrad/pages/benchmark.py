from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server,os,threading,re,time,sys,json
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_GET(self):
  if not self.path.endswith('.bin'):return super().do_GET()
  data=Path(self.translate_path(self.path)).read_bytes()
  r=self.headers.get('Range','')
  lo,hi=map(int,re.fullmatch(r'bytes=(\d+)-(\d+)',r).groups()) if r else (0,len(data)-1)
  assert 0<=lo<=hi<len(data)
  ranges.append((self.path.split('/')[-1],lo,hi,206 if r else 200))
  self.send_response(206 if r else 200);self.send_header('Content-Type','application/octet-stream');self.send_header('Accept-Ranges','bytes');self.send_header('Content-Length',str(hi-lo+1))
  if r:self.send_header('Content-Range',f'bytes {lo}-{hi}/{len(data)}')
  self.end_headers();self.wfile.write(data[lo:hi+1])
# python cities/kaliningrad/pages/benchmark.py . 3
if len(sys.argv)<3:
 raise SystemExit('Pass the project root and number of cold runs')
binary=os.environ.get('CHROMIUM')
os.chdir(sys.argv[1]+'/release')
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=binary, args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for n in range(int(sys.argv[2])):
  ctx=b.new_context(viewport={'width':390,'height':820},locale='ru-RU',is_mobile=True,has_touch=True)
  p=ctx.new_page()
  p.on('pageerror',lambda e: print('ERROR',str(e),flush=True))
  c=ctx.new_cdp_session(p)
  c.send("Network.enable")
  c.send("Network.setCacheDisabled",{"cacheDisabled":True})
  c.send("Network.emulateNetworkConditions",{"offline":False,"latency":110,"downloadThroughput":500000,"uploadThroughput":125000})
  p.add_init_script("""new MutationObserver((m,o)=>{if(document.body?.dataset.ready){window.firstReady=performance.now();o.disconnect()}}).observe(document,{subtree:true,attributes:true,attributeFilter:['data-ready']})""")
  ranges=[]
  p.goto(f'http://127.0.0.1:{server.server_port}/kaliningrad/?lang=ru&light=day',timeout=90000)
  p.wait_for_selector('body[data-ready]',state='attached',timeout=90000)
  result=p.evaluate("""()=>[firstReady, performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.bin')).reduce((a,r)=>a+r.encodedBodySize,0),performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.js')).map(r=>r.encodedBodySize)]""")
  print('READY',result,'requested',len(ranges),sum(hi-lo+1 for _,lo,hi,s in ranges),flush=True)
  if n==0:print(ranges,flush=True)
  if n==0 and os.environ.get('MEASURE_FPS'):
   print('Rendered frames per second, separate from firstReady',p.evaluate('''async()=>{
    for(let i=0;i<5;i++)await new Promise(r=>requestAnimationFrame(r));
    const begin=performance.now();
    for(let i=0;i<20;i++)await new Promise(r=>requestAnimationFrame(r));
    return (20000/(performance.now()-begin)).toFixed(2);
   }'''),flush=True)
  ctx.close()
 b.close()
server.shutdown()
