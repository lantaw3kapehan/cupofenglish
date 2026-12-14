import sys
from base import *
PDF=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'rd','sample.pdf'),'rb').read()
def fk(route):
    u=route.request.url
    if '/functions/v1/coe-audio' in u: return route.fulfill(status=200,content_type='application/pdf',body=PDF,headers={'Content-Length':str(len(PDF))})
    if '/functions/v1/' in u: return route.fulfill(status=200,content_type='application/json',body='{"ok":false}')
    if u.startswith('http://127.0.0.1'): return route.continue_()
    return route.abort()
def open_reader(pw,w,h,errs,q='?id=abc&t=Sample%20Book%20%C2%B7%20Level%201&b=sample'):
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':w,'height':h}); ctx.route(re.compile('.*'),fk)
    ctx.add_init_script("try{localStorage.setItem('coe.token','x'.repeat(40)); localStorage.setItem('coe.calm','0')}catch(e){}")
    pg=ctx.new_page(); pg.on('pageerror',lambda e: errs.append('ERR '+str(e)[:300]))
    pg.on('console', lambda m: m.type=='error' and 'Failed to load resource' not in m.text and errs.append('CON '+m.text[:300]))
    pg.goto('http://127.0.0.1:8765/reader/index.html'+q); return br,pg
if __name__=='__main__':
    srv=start_server()
    try:
      with sync_playwright() as pw:
        for (w,h) in [(1366,768),(1920,1080)]:
          errs=[]; br,pg=open_reader(pw,w,h,errs); pg.wait_for_timeout(3000)
          pg.click('#present'); pg.wait_for_timeout(1500)
          pg.screenshot(path=f'/home/claude/qa/rd/present-{w}.png')
          print(w, pg.evaluate("()=>({bar:[...document.querySelectorAll('#pill > *')].filter(e=>e.offsetParent).map(e=>(e.id||e.className)+':'+e.textContent.trim().slice(0,14)), ct:document.getElementById('pg2').textContent, h:document.getElementById('pill').getBoundingClientRect().height})"), errs)
          br.close()
    finally: srv.terminate()
