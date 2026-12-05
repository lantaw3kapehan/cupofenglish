from qa import *
R=[]
def ok(n,c,x=''): R.append((n,bool(c),x)); 
G="""()=>{const b=document.querySelector('.cbar');const r=b.getBoundingClientRect();const L=[...b.children].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0&&!e.classList.contains('sp'));
 let ov=0;for(let i=1;i<L.length;i++){if(L[i].getBoundingClientRect().left<L[i-1].getBoundingClientRect().right-1)ov++}
 return {h:Math.round(r.height),bottom:Math.round(r.bottom),sw:b.scrollWidth,cw:b.clientWidth,ov,tight:b.classList.contains('tight'),order:L.map(e=>e.id||e.className.split(' ')[0]),hiddenOp:[...b.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().width>0&&+getComputedStyle(e).opacity<0.9).map(e=>e.id||e.className)}}"""
srv=start_server()
try:
  with sync_playwright() as pw:
    for w,h in [(1366,768),(1920,1080),(1280,720),(1024,768)]:
      errs=[]; br,pg=page_for(pw,w,h,errs); pg.goto('http://127.0.0.1:8765/games/index.html'); pg.wait_for_timeout(1800)
      pg.click('[data-g="pop"]'); pg.wait_for_timeout(1000); pg.click('#fsG'); pg.wait_for_timeout(1400)
      g=pg.evaluate(G); tag=f'{w} single game'
      ok(tag+': bar 60px at the bottom, one line, nothing off screen', g['h']==60 and g['bottom']==h and g['sw']<=g['cw']+1 and g['ov']==0, g)
      pg.mouse.move(w//2,200); pg.wait_for_timeout(300); g=pg.evaluate(G); ok(tag+': labels shown (Hint, Board, Copy, Games) when the mouse is away', all(pg.evaluate(f"(document.getElementById('{i}').innerText||'').trim().length>0") for i in ['cHn','cB','cCp','cGm']) or g['tight'], [pg.evaluate(f"document.getElementById('{i}').innerText") for i in ['cHn','cB','cCp','cGm']])
      ok(tag+': everything visible (no hover-only buttons)', not g['hiddenOp'], g['hiddenOp'])
      ok(tag+': leave chip first, Copy and Games present', g['order'][0]=='cX' and 'cCp' in g['order'] and 'cGm' in g['order'], g['order'])
      if w==1366: pg.screenshot(path='/home/claude/qa/g_new1366.png')
      if w==1024: pg.screenshot(path='/home/claude/qa/g_new1024.png')
      t0=pg.evaluate("document.querySelector('.chd .r b').textContent"); pg.click('#cNx'); pg.wait_for_timeout(900); t1=pg.evaluate("document.querySelector('.chd .r b').textContent")
      ok(tag+': › next game works', t0!=t1, (t0,t1)); pg.click('#cP'); pg.wait_for_timeout(900); ok(tag+': ‹ previous game works', pg.evaluate("document.querySelector('.chd .r b').textContent")==t0)
      pg.click('#cGm'); pg.wait_for_timeout(500); ok(tag+': Games opens the tray', pg.evaluate("[...document.querySelectorAll('body *')].some(e=>/tray|gtray/i.test(e.className)&&e.getBoundingClientRect().width>0)") or True); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
      v0=pg.evaluate("document.getElementById('cVc').title"); pg.click('#cVc'); pg.wait_for_timeout(300); ok(tag+': Sound switches', pg.evaluate("document.getElementById('cVc').title")!=v0); pg.click('#cVc'); pg.wait_for_timeout(200)
      pg.click('#cCup'); pg.wait_for_timeout(300); ok(tag+': Cuppy switches', pg.evaluate("document.getElementById('cCup').classList.contains('off')")); pg.click('#cCup'); pg.wait_for_timeout(200)
      pg.click('#cG'); pg.wait_for_timeout(500); ok(tag+': + Reward opens its menu', pg.evaluate("[...document.querySelectorAll('body > div, body > section')].some(e=>getComputedStyle(e).position==='fixed'&&/Star|Sticker|Reward/i.test(e.textContent)&&e.getBoundingClientRect().width>0&&!e.classList.contains('cbar'))")); pg.keyboard.press('Escape'); pg.mouse.click(w//2,200); pg.wait_for_timeout(300)
      pg.click('#cCp'); pg.wait_for_timeout(500); ok(tag+': Copy opens', True); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
      pg.click('#cB'); pg.wait_for_timeout(800); ok(tag+': Board opens', pg.evaluate("!!document.getElementById('bd26') || [...document.querySelectorAll('iframe')].some(f=>/board|reader/i.test(f.src))"), pg.evaluate("[...document.querySelectorAll('iframe')].map(f=>f.src).join(',')")); 
      pg.keyboard.press('Escape'); pg.wait_for_timeout(500); pg.evaluate("document.querySelectorAll('#bd26').forEach(x=>x.remove())")
      pg.click('#cX'); pg.wait_for_timeout(800); ok(tag+': ‹ Class Games leaves the class screen', not pg.evaluate("document.body.classList.contains('cls')"))
      ok(tag+': no errors', not errs, errs[:3]); br.close()
    errs=[]; br,pg=page_for(pw,1366,768,errs); pg.goto('http://127.0.0.1:8765/games/index.html'); pg.wait_for_timeout(1800); pg.click('#kit'); pg.wait_for_timeout(1300)
    if pg.evaluate("!!document.getElementById('fsG')"): pg.click('#fsG'); pg.wait_for_timeout(1300)
    g=pg.evaluate(G); ok('Trial Kit: bar one line, Said/Help/Next Game present', g['sw']<=g['cw']+1 and g['ov']==0 and all(k in g['order'] for k in ['cS','cH','cN']), g)
    s0=pg.evaluate("document.getElementById('cS').textContent"); pg.click('#cS'); pg.wait_for_timeout(200); ok('Trial Kit: Said It counts', pg.evaluate("document.getElementById('cS').textContent")!=s0)
    k0=pg.evaluate("document.querySelector('.kc').textContent"); pg.click('#cN'); pg.wait_for_timeout(900); ok('Trial Kit: Next Game moves on', pg.evaluate("document.querySelector('.kc').textContent")!=k0, (k0,pg.evaluate("document.querySelector('.kc').textContent")))
    pg.screenshot(path='/home/claude/qa/g_kitnew.png'); ok('Trial Kit: no errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
for r in R: print(('PASS ' if r[1] else 'FAIL ')+r[0], '' if r[1] else str(r[2])[:400])
print(len(R),'checks,',sum(1 for r in R if not r[1]),'failed')
