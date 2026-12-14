# 3604 · Wrap up in the last 2 minutes: Next becomes Wrap up, › still turns the page, no Later, back to Next once opened
import json, time
from rd_test import *
R=[]
def ok(n,c,x=''): R.append((n,bool(c))); print(('PASS ' if c else 'FAIL ')+n, x if not c else '')
def fk2(route):
    u=route.request.url
    if '/functions/v1/' in u:
        try: b=json.loads(route.request.post_data or '{}')
        except Exception: b={}
        if b.get('fn')=='classNow':
            now=time.time(); iso=lambda t: time.strftime('%Y-%m-%dT%H:%M:%S', time.gmtime(t))+'Z'
            return route.fulfill(status=200,content_type='application/json',body=json.dumps({'ok':True,'code':'ST-2026-001','student':'Sample','start':iso(now-1500),'end':iso(now+90)}))
    return fk(route)
srv=start_server()
try:
  with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':1366,'height':768}); ctx.route(re.compile('.*'),fk2)
    ctx.add_init_script("try{localStorage.setItem('coe.token','x'.repeat(40)); sessionStorage.clear()}catch(e){}")
    pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append('ERR '+str(e)[:300]))
    pg.goto('http://127.0.0.1:8765/reader/index.html?id=abc&t=Sample%20Book&b=sample'); pg.wait_for_timeout(3000)
    pg.click('#present'); pg.wait_for_timeout(1500)
    pg.evaluate("window.coeSimple && window.coeSimple.tick && window.coeSimple.tick()"); pg.wait_for_timeout(16500)
    E=lambda j: pg.evaluate(j)
    ct=lambda: E("document.getElementById('pg2').textContent")
    ok('Next reads Wrap up in the last 2 minutes', E("document.getElementById('pn').textContent.trim()")=='Wrap up ›', E("document.getElementById('pn').textContent"))
    ok('a small › sits beside it', E("!!document.querySelector('.coebar .cso-nx')"))
    ok('the note has no Later', E("(()=>{const n=document.querySelector('.cso-note');return !!n && !n.querySelector('.no:not([hidden])')})()"))
    pg.screenshot(path='/home/claude/qa/wrap3604-on.png')
    pg.click('.cso-nx'); pg.wait_for_timeout(700); ok('› turns the page', ct()=='Page 2 of 6', ct())
    ok('› does not open Wrap up', not E("!!document.querySelector('.cso-wu')"))
    pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(600); ok('→ key turns the page', ct()=='Page 3 of 6', ct())
    pg.click('#pn'); pg.wait_for_timeout(600); ok('Wrap up › opens Wrap up', E("!!document.querySelector('.cso-wu')"))
    ok('the page did not turn', ct()=='Page 3 of 6', ct())
    E("document.querySelector('.cso-wu .x').click()"); pg.wait_for_timeout(300)
    ok('after Wrap up was opened, Next is Next again', E("document.getElementById('pn').textContent.trim()").startswith('Next') and not E("!!document.querySelector('.cso-nx')"), E("document.getElementById('pn').textContent"))
    ok('the note is gone', not E("!!document.querySelector('.cso-note')"))
    pg.screenshot(path='/home/claude/qa/wrap3604.png')
    ok('no page errors', not errs, errs[:3])
    br.close()
finally: srv.terminate()
f=[n for n,c in R if not c]; print(len(R),'checks,',len(f),'failed')
