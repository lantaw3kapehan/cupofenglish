from qa import *
R=[]
def ok(n,c,x=''): R.append((n,bool(c),x))
G="""()=>{const b=document.querySelector('.cbar');const r=b.getBoundingClientRect();const L=[...b.children].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0&&!e.classList.contains('sp'));let ov=0;for(let i=1;i<L.length;i++){if(L[i].getBoundingClientRect().left<L[i-1].getBoundingClientRect().right-1)ov++}
 return {h:Math.round(r.height),bottom:Math.round(r.bottom),sw:b.scrollWidth,cw:b.clientWidth,ov,order:L.map(e=>e.id||e.className.split(' ')[0]),plh:Math.round(document.getElementById('plh').getBoundingClientRect().bottom),barTop:Math.round(r.top)}}"""
srv=start_server()
try:
  with sync_playwright() as pw:
    for w,h in [(1366,768),(1920,1080),(1024,768)]:
      errs=[]; br,pg=page_for(pw,w,h,errs); pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765'); pg.goto('http://127.0.0.1:8765/games/quiz.html'); pg.wait_for_timeout(1800)
      g=pg.evaluate(G); tag=f'Quiz {w} start'
      ok(tag+': bar 60px at bottom, one line', g['h']==60 and g['bottom']==h and g['sw']<=g['cw']+1 and g['ov']==0, g)
      ok(tag+': quiz area ends at the bar', abs(g['plh']-g['barTop'])<=2, g)
      ok(tag+': area chip first', g['order'][0]=='cBk', g['order'])
      pg.click('#sGo'); pg.wait_for_timeout(800)
      if pg.evaluate("!!document.querySelector('input[placeholder*=\"name\"]')"): pg.fill('input[placeholder*="name"]','Sample Student'); pg.get_by_role('button',name='Use',exact=True).click(); pg.wait_for_timeout(500); pg.click('#sGo'); pg.wait_for_timeout(1500)
      g=pg.evaluate(G); tag=f'Quiz {w} question'
      ok(tag+': shows "Question n of N" in the count', 'cQ' in g['order'] and 'Question' in pg.inner_text('#cQ'), (g['order'], pg.evaluate("document.getElementById('cQ').textContent")))
      ok(tag+': New Quiz and Copy present, one line', all(k in g['order'] for k in ['cNew','cCp']) and g['sw']<=g['cw']+1 and g['ov']==0, g)
      if w==1366: pg.screenshot(path='/home/claude/qa/q_new.png')
      pg.click('#cCp'); pg.wait_for_timeout(500); ok(tag+': Copy opens its menu', pg.evaluate("!!document.getElementById('cpm')")); pg.mouse.click(w//2,300); pg.wait_for_timeout(300)
      pg.click('#cFs'); pg.wait_for_timeout(700); ok(tag+': Full Screen icon still there after entering', pg.evaluate("getComputedStyle(document.getElementById('cFs')).display!=='none'"))
      ok(tag+': no errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
for r in R: print(('PASS ' if r[1] else 'FAIL ')+r[0], '' if r[1] else str(r[2])[:400])
print(len(R),'checks,',sum(1 for r in R if not r[1]),'failed')
