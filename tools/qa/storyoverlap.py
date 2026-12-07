# 3369 · every page of every story: bubbles on clouds or on characters/objects, items on items, anything off the picture (python3 tools/qa/storyoverlap.py)
import sys, os, json
sys.path.insert(0,'/home/claude/cupofenglish/tools/qa')
from base import *
html = '''<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff}.c{width:1100px;margin:10px}.c .scn,.c .cx3424{max-height:none!important}</style></head><body><div id="g"></div>
<script src="scene.js?x=2"></script><script src="scenes.js?x=2"></script><script src="stories.js?x=2"></script></body></html>'''
open('/home/claude/cupofenglish/stories/_ov.html','w').write(html)
JS = r'''(sid)=>{ const out=[]; const sc=Array.isArray(COE_SCENES[sid])?COE_SCENES[sid]:[]; const g=document.getElementById('g');
 const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}}; const inter=(a,b)=>{const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return w>0&&h>0?w*h:0};
 sc.forEach((s,i0)=>{ g.innerHTML='<div class="c">'+COE_SCENE.html(s)+'</div>'; document.querySelectorAll('.scn .sw,.scn .sw>.si').forEach(e=>{e.style.animation='none'});
  /* 3424: a Teens comic page has several panels; each panel shows the middle of its scene, so the panel is the picture's edge */
  const boxes=s.panels?[...g.querySelectorAll('.cxp')].filter(c=>c.querySelector('.scn')).map(c=>[c.querySelector('.scn'),R(c),' panel '+([...g.querySelectorAll('.cxp')].indexOf(c)+1)]):[[g.querySelector('.scn'),null,'']];
  boxes.forEach(([box,PB,lab])=>{ const i=lab?(i0+1)+lab+'#':i0;
   const B=PB||R(box); const bub=[...box.querySelectorAll('.sayb')]; const cl=[...box.querySelectorAll('svg path')].filter(p=>p.getAttribute('fill')==null&&p.closest('g')&&p.closest('g').getAttribute('fill')==='#fff').map(R);
   const items=[...box.querySelectorAll('.sw:not(.a-say)>.si')].map((e,k)=>({r:R(e),k,n:(e.getAttribute('src')||'').split('/').pop()||(e.querySelector('svg')?'drawn':'?')}));
   bub.forEach(b=>{ const r=R(b), t=b.textContent; const a=r.w*r.h;
     if(r.x<B.x-1||r.y<B.y-1||r.x+r.w>B.x+B.w+1||r.y+r.h>B.y+B.h+1) out.push([i+1,'bubble off picture',t]);
     cl.forEach(c=>{const v=inter(r,c); if(v>a*.03) out.push([i+1,'bubble on cloud '+Math.round(v/a*100)+'%',t]);});
     items.forEach(it=>{const v=inter(r,it.r), m=Math.min(a,it.r.w*it.r.h); if(v>m*.08) out.push([i+1,'bubble on item '+it.n+' '+Math.round(v/m*100)+'%',t]);}); /* 3418: a bubble on a drawn background shape (plane, board, clock, window, picture, bench) */ [...box.querySelectorAll('.busy')].forEach(bz=>{const q=R(bz), v=inter(r,q); if(v>a*.12) out.push([i+1,'bubble on background '+bz.getAttribute('data-n')+' '+Math.round(v/a*100)+'%',t]);}); });
   for(let x=0;x<items.length;x++) for(let y=x+1;y<items.length;y++){ const A=items[x].r,C=items[y].r,v=inter(A,C),m=Math.min(A.w*A.h,C.w*C.h); if(m>0&&v>m*.45) out.push([i+1,'item on item '+Math.round(v/m*100)+'%',items[x].n+' / '+items[y].n]); }
   items.forEach(it=>{const r=it.r; if(r.x<B.x-r.w*.3||r.x+r.w>B.x+B.w+r.w*.3||r.y<B.y-r.h*.3) out.push([i+1,'item cut off',it.n]);});
 }); }); return out.map(o=>typeof o[0]==='string'?[o[0].replace(/#1$/,''),o[1],o[2]]:o); }'''
srv=start_server()
try:
  with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=br.new_page(viewport={'width':1200,'height':1000})
    pg.goto('http://127.0.0.1:8765/stories/_ov.html'); pg.wait_for_timeout(800); ids=pg.evaluate("Object.keys(COE_SCENES)")
    res={sid:pg.evaluate(JS,sid) for sid in ids}
    json.dump(res,open('/home/claude/style/overlap.json','w'),indent=0); br.close()
finally:
  srv.terminate(); os.remove('/home/claude/cupofenglish/stories/_ov.html')
tot=0
for k,v in res.items():
  for x in v: print(k,*x); tot+=1
print('ISSUES',tot,'stories',len(res))
