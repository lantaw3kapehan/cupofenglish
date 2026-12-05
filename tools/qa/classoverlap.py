# 3372 · class screens (Class Games, Speaking): text/pictures on top of each other, anything under the bottom bar or off the screen
from qa import *
import sys
OV = r"""(barSel)=>{ const bar=document.querySelector(barSel); const B=bar?bar.getBoundingClientRect():null; const W=innerWidth,H=innerHeight;
 const vis=e=>{const r=e.getBoundingClientRect(); if(r.width<4||r.height<4) return false; const cs=getComputedStyle(e); return cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05;};
 const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
 const L=[...document.querySelectorAll('body *')].filter(e=>!(bar&&bar.contains(e))&&!e.closest('.coebar-menu,#sheet,.toast,[role=dialog]')&&vis(e)&&(own(e)||/^(IMG|svg|VIDEO)$/i.test(e.tagName))&&!e.closest('svg svg'));
 const T=L.filter(e=>e.tagName!=='svg'||!e.parentElement.closest('svg')); const out=[]; const R=T.map(e=>e.getBoundingClientRect());
 for(let i=0;i<T.length;i++){ const a=R[i]; if(a.top>H||a.bottom<0) continue;
   if(B&&a.bottom>B.top+2&&a.top<B.top-2&&a.left<B.right&&a.right>B.left) out.push(['under bar',(T[i].textContent||T[i].tagName).trim().slice(0,40)]);
   if(a.right>W+2||a.left<-2) out.push(['off screen',(T[i].textContent||T[i].tagName).trim().slice(0,40)]);
   for(let j=i+1;j<T.length;j++){ const b=R[j]; if(T[i].contains(T[j])||T[j].contains(T[i])) continue; const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(w<=2||h<=2) continue;
     const m=Math.min(a.width*a.height,b.width*b.height); const bothText=own(T[i])&&own(T[j]); if(w*h>m*(bothText?0.08:0.35)) out.push([bothText?'text on text':'overlap',(T[i].textContent||T[i].tagName).trim().slice(0,30)+' / '+(T[j].textContent||T[j].tagName).trim().slice(0,30)]); } }
 return out.slice(0,12); }"""
srv=start_server(); res={}
try:
  with sync_playwright() as pw:
    errs=[]; br,pg=page_for(pw,1366,768,errs)
    pg.goto('http://127.0.0.1:8765/games/index.html'); pg.wait_for_timeout(1800)
    games=pg.evaluate("[...new Set([...document.querySelectorAll('[data-g]')].map(e=>e.dataset.g))]")
    for g in games:
      pg.goto('http://127.0.0.1:8765/games/index.html'); pg.wait_for_timeout(1500)
      try:
        pg.click(f'[data-g="{g}"]'); pg.wait_for_timeout(1000)
        if pg.evaluate("!!document.getElementById('fsG')"): pg.click('#fsG'); pg.wait_for_timeout(1500)
        res['games:'+g]=pg.evaluate(OV,'.cbar')
        pg.screenshot(path=f'/home/claude/style/cls-games-{g}.png')
      except Exception as e: res['games:'+g]=[['could not open',str(e)[:80]]]
    pg.goto('http://127.0.0.1:8765/talk/index.html'); pg.wait_for_timeout(1500)
    tabs=pg.evaluate("[...document.querySelectorAll('.tabs button, [data-tab], .tb button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim().slice(0,30))")
    res['talk:tabs']=[['tabs',' | '.join(tabs)]]
    pg.click('#bOpenT'); pg.wait_for_timeout(800); pg.click('#bPres'); pg.wait_for_timeout(1500)
    for k in range(6):
      res[f'talk:tod-{k}']=pg.evaluate(OV,'.coebar'); pg.screenshot(path=f'/home/claude/style/cls-talk-{k}.png')
      try: pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(900)
      except Exception: break
    br.close(); res['errors']=[['js',e] for e in errs[:5]]
finally: srv.terminate()
n=0
for k,v in res.items():
  for x in v: print(k,*x); n+=1
print('FINDINGS',n,'· screens',len(res))
