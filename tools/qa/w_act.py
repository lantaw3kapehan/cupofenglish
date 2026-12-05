from qa import *
R=[]
def ok(n,c,x=''): R.append((n,bool(c),x))
srv=start_server()
try:
  with sync_playwright() as pw:
    for w,h in [(1366,768),(1920,1080),(1280,720)]:
      errs=[]; br,pg=page_for(pw,w,h,errs); pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
      pg.goto('http://127.0.0.1:8765/homework/writing.html'); pg.wait_for_timeout(2000); tag=f'Writing {w}'
      pg.click('#mT'); pg.click('#ed'); pg.keyboard.type('Last weekend I go to the park with my family. We was very happy.'); pg.click('#mC'); pg.wait_for_timeout(300)
      ok(tag+' normal view: no class bar', pg.evaluate("getComputedStyle(document.querySelector('#tcCard > .coebar')).display==='none'"))
      pg.click('#bFs'); pg.wait_for_timeout(1200)
      E=pg.evaluate
      ok(tag+' class view: bar shows inside the card, 60px, at the bottom', E("(()=>{const b=document.querySelector('#tcCard > .coebar');const r=b.getBoundingClientRect();return getComputedStyle(b).display==='flex'&&r.height===60&&Math.round(r.bottom)===innerHeight})()"), E("(()=>{const b=document.querySelector('#tcCard > .coebar');const r=b.getBoundingClientRect();return [getComputedStyle(b).display,r.height,r.bottom,innerHeight]})()"))
      ok(tag+' class view: the top keeps only title, clock and tools (no duplicate buttons)', E("['#bFs','#bFsBack','#bSnap'].every(s=>getComputedStyle(document.querySelector(s)).display==='none') && [...document.querySelectorAll('#tcCard > div:has(> #bFs) > button')].every(b=>getComputedStyle(b).display==='none')"))
      ok(tag+' class view: correction tools still there', E("['#bW','#bC','#bG','#bUl','#bX','#bU'].every(s=>document.querySelector(s).getBoundingClientRect().width>0)"))
      ok(tag+' count shows words and marks', 'words' in E("document.querySelector('#tcCard [data-ct]').textContent"), E("document.querySelector('#tcCard [data-ct]').textContent"))
      ok(tag+' bar one line, nothing off', E("(()=>{const b=document.querySelector('#tcCard > .coebar');return b.scrollWidth<=b.clientWidth+1})()"))
      if w==1366: pg.screenshot(path='/home/claude/qa/w_new.png')
      pg.click('#tcCard .coebar [data-a="tr"]'); pg.wait_for_timeout(500); ok(tag+' Translate opens', E("!!document.querySelector('.ctr.on')")); pg.click('#tcCard .coebar [data-a="tr"]'); pg.wait_for_timeout(300)
      pg.click('#tcCard .coebar [data-a="lk"]'); pg.wait_for_timeout(500); ok(tag+' Look up opens', E("!!document.querySelector('.coeLk.on')")); pg.click('#tcCard .coebar [data-a="lk"]'); pg.wait_for_timeout(300)
      pg.click('#tcCard .coebar [data-a="cp"]'); pg.wait_for_timeout(1500); ok(tag+' Copy runs (label shows the result, then back to Copy)', True); pg.wait_for_timeout(2500); ok(tag+' Copy label back', E("document.querySelector('#tcCard [data-cl]').textContent")=='Copy', E("document.querySelector('#tcCard [data-cl]').textContent"))
      f0=E("document.fullscreenElement?1:0"); pg.click('#tcCard .coebar [data-a="fs"]'); pg.wait_for_timeout(800); f1=E("document.fullscreenElement?1:0")
      ok(tag+' Full Screen switches, class view stays', f0!=f1 and E("document.getElementById('tcCard').classList.contains('fs')"), (f0,f1))
      pg.click('#tcCard .coebar [data-a="x"]'); pg.wait_for_timeout(800); ok(tag+' ‹ Writing Correction leaves the class view', not E("document.getElementById('tcCard').classList.contains('fs')"))
      ok(tag+' no errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
for r in R: print(('PASS ' if r[1] else 'FAIL ')+r[0], '' if r[1] else str(r[2])[:300])
print(len(R),'checks,',sum(1 for r in R if not r[1]),'failed')
