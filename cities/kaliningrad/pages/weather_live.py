"""Optional online smoke test, no simulated or proxied weather."""
import os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
from pathlib import Path
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory='release'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 proxy=os.environ.get('HTTPS_PROXY')
 b=pw.chromium.launch(proxy={'server':proxy,'bypass':'localhost,127.0.0.1'} if proxy else None,executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for url in [f'http://127.0.0.1:{server.server_port}/kaliningrad/',Path(sys.argv[1]).resolve().as_uri()]:
  p=b.new_page(viewport=dict(width=620,height=540),timezone_id='America/Los_Angeles',locale='ru-RU')
  p.on('console',lambda m:print(m.text[:210]) if m.type=='error' else None)
  p.on('requestfailed',lambda r:print(r.url[:70],r.failure))
  p.on('response',lambda r:print('Open-Meteo',r.status) if 'open-meteo' in r.url else None)
  p.goto(url+'?inspect&light=now&quality=mini',timeout=90000)
  p.wait_for_function("""()=>document.querySelector('#skystrip').dataset.weather==='model'||document.querySelector('#conditions').textContent.includes('Нет данных')""",timeout=60000)
  print(url[:5],p.locator('#skystrip').get_attribute('data-weather'),p.locator('#weatherInfo').text_content())
  assert p.evaluate("""()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kaliningrad',hour:'2-digit',minute:'2-digit'}).format(Date.now())===document.querySelector('#when').textContent""")
  p.close()
 b.close()
server.shutdown()
