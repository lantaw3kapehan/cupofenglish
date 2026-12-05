from base import *
import sys
RES=[]; 
def ok(name, cond, info=''):
    RES.append((bool(cond), name, info)); 
def open_kit(pg, which):
    pg.goto('http://127.0.0.1:8765/talk/index.html?bar=new'); pg.wait_for_timeout(1500)
    pg.get_by_role('button',name=which,exact=True).first.click(); pg.wait_for_timeout(900)
    pg.click('.kr >> nth=0'); pg.wait_for_timeout(1200)
def open_tod(pg, lv=None):
    pg.goto('http://127.0.0.1:8765/talk/index.html?bar=new'); pg.wait_for_timeout(1500)
    pg.click('#bOpenT'); pg.wait_for_timeout(900)
    if lv: pg.locator('#app button:has-text("'+lv+'")').first.click(); pg.wait_for_timeout(500)
    pg.click('#bPres'); pg.wait_for_timeout(1200)
GEOM="""()=>{const b=document.getElementById('nb3346'); if(!b) return null; const r=b.getBoundingClientRect();
 const btn=[...b.querySelectorAll('button,.chip,.ct')].filter(e=>e.offsetParent&&getComputedStyle(e).display!='none').map(e=>{const q=e.getBoundingClientRect();return {t:e.textContent.trim(),l:q.left,r:q.right,t0:q.top,b:q.bottom,h:q.height}});
 let ov=0; for(let i=0;i<btn.length;i++)for(let j=i+1;j<btn.length;j++){const a=btn[i],c=btn[j]; if(a.l<c.r-1&&c.l<a.r-1&&a.t0<c.b-1&&c.t0<a.b-1) ov++}
 const out=btn.filter(x=>x.l<r.left||x.r>r.right+0.5||x.t0<r.top||x.b>r.bottom).map(x=>x.t);
 const lines=new Set(btn.map(x=>Math.round(x.t0/4))).size;
 return {top:r.top,h:r.height,w:r.width,sw:b.scrollWidth,cw:b.clientWidth,ov,out,lines,btn:btn.map(x=>x.t)}}"""
COVER="""()=>{const bar=document.getElementById('nb3346'); if(!bar) return 'nobar'; const top=bar.getBoundingClientRect().top;
 const kc=document.querySelector('#app .kv > .kcols'); if(kc){ const r=kc.getBoundingClientRect(); return {kind:'kit',bottom:r.bottom,top}; }
 window.scrollTo(0,document.documentElement.scrollHeight); const els=[...document.querySelectorAll('#app *')].filter(e=>e.offsetParent&&e.children.length==0&&e.textContent.trim()); const last=els.filter(e=>!e.closest('.foot')).map(e=>e.getBoundingClientRect().bottom).reduce((a,b)=>Math.max(a,b),0); return {kind:'tod',bottom:last,top};}"""
def check_bar(pg, tag):
    g=pg.evaluate(GEOM)
    if not g: ok(tag+' bar shows', False); return
    ok(tag+' bar shows, 60 px', abs(g['h']-60)<1, g['h'])
    ok(tag+' one row, nothing cut', g['sw']<=g['cw']+1 and not g['out'], (g['sw'],g['cw'],g['out']))
    ok(tag+' no buttons overlap', g['ov']==0, g['ov'])
    c=pg.evaluate(COVER)
    ok(tag+' content not covered by bar', isinstance(c,dict) and c['bottom']<=c['top']+1, c)
    old=pg.evaluate("[...document.querySelectorAll('#bX,#kShot,#bCopyP,#kBd2,header button[data-ctr],header button[data-clk]')].filter(b=>b.offsetParent).map(b=>b.id||b.textContent)")
    ok(tag+' old top buttons hidden', not old, old)
    return g
def hover_shift(pg, tag):
    sel='#nb3346 button'; n=pg.locator(sel).count(); moved=[]
    for i in range(n):
        b=pg.locator(sel).nth(i)
        if not b.is_visible() or b.is_disabled(): continue
        before=pg.evaluate("()=>[...document.querySelectorAll('#nb3346 button')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)})")
        b.hover(); pg.wait_for_timeout(150)
        after=pg.evaluate("()=>[...document.querySelectorAll('#nb3346 button')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)})")
        if before!=after: moved.append(i)
    pg.mouse.move(5,300)
    ok(tag+' nothing moves on hover', not moved, moved)
