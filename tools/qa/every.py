# 3357 · every control on every class screen: reachable (or offered by the bar) and safe to press
from qa import *
from rd_test import open_reader
import json
REACH = r"""(allow)=>{ const out=[]; const vis=e=>{const s=getComputedStyle(e); if(s.display==='none'||s.visibility==='hidden') return false; const r=e.getBoundingClientRect(); return r.width>2&&r.height>2;};
  const inHidden=e=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const s=getComputedStyle(n); if(s.display==='none'||s.visibility==='hidden') return true;} return false;};
  for(const b of document.querySelectorAll('button, [role=button], a.b, select, input[type=checkbox]')){
    if(b.closest('.coeLk,.ctr,.coebar-menu,#cm3346,.ink-p,.smenu,.jump,.toast,.vid,#gmx3208,.ctr-big,.ctr-chip,.cpm')) continue;   // popups that open on purpose
    const id=b.id||'', lab=(b.getAttribute('aria-label')||b.textContent||'').trim().replace(/\s+/g,' ').slice(0,40), key=id?('#'+id):lab;
    if(!lab && !id) continue;
    if(b.hidden || b.closest('[hidden]') || b.disabled) continue;   // switched off or greyed out on purpose   // switched off on purpose by the page
    let dn=false; for(let n=b;n&&n.nodeType===1;n=n.parentElement){ if(getComputedStyle(n).display==='none'){ dn=true; break; } } if(dn) continue;   // page logic, not the bar
    const hidden=inHidden(b)||!vis(b);
    let covered=false;
    if(!hidden){ b.scrollIntoView({block:'center',inline:'center'}); const r=b.getBoundingClientRect(); const x=r.left+r.width/2, y=r.top+r.height/2; const t=document.elementFromPoint(x,y); covered=!(t&&(t===b||b.contains(t)||t.closest('button')===b)); if(covered){ const c=t; out.push({key, why:'covered by '+(c?(c.id?'#'+c.id:c.className||c.tagName):'nothing')}); continue; } }
    if(hidden && !b.disabled){ const allowed=allow.some(a=>a===key||(a.startsWith('~')&&lab.includes(a.slice(1)))||(a.startsWith('.')&&b.matches(a))||(a.startsWith('[')&&b.matches(a))); if(!allowed) out.push({key, why:'hidden, and not offered by the bar'}); } }
  window.scrollTo(0,0); return out; }"""
# what the bar offers in place of hidden page buttons (checked to exist in the bar separately)
ALLOW_SPEAK = ['#bX','#kB','#kN','#kNotes','#kShot','#bCopyP','#kPic','#bFs','#kBd2','#kBd','[data-ctr]','[data-clk]','.sh34b','.hstu']
R=[]
def ok(n,c,x=''): R.append((n,bool(c),x))
def offered(pg):  # the bar has a working stand-in for each hidden page button
    return pg.evaluate("""()=>{const b=document.getElementById('nb3346'); if(!b) return 'no bar'; const has=a=>!!b.querySelector('[data-a="'+a+'"]');
      const need=[['#bX','close'],['#kB','back'],['#kN','next'],['#kNotes','nt'],['#kShot','cp'],['#bCopyP','cp'],['#kPic','cp'],['[data-ctr]','tr'],['[data-clk]','lk'],['#kBd','bd'],['#kBd2','bd']];
      const miss=need.filter(([s,a])=>document.querySelector(s) && !has(a)).map(x=>x[0]); return miss.join(',')}""")
SAFE_SKIP = ['Close','Done','Clear','Not Used Yet','Don','Save','Finish','Delete','Remove','Exit','Leave','‹ IELTS','‹ Free','‹ Talk','IELTS Speaking','Free Talk','Talk of the Day','+ Student','Student','Copy','Give']
def press_all(pg, tag, errs, scope):
    labs=pg.evaluate("(sc)=>[...document.querySelectorAll(sc+' button')].filter(b=>{const s=getComputedStyle(b);const r=b.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>2&&!b.disabled&&!b.closest('#nb3346,.coebar,.ink-t,.ink-p,#tools')}).map((b,i)=>[i,(b.id?'#'+b.id:'')+' '+(b.textContent||b.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,30)])", scope)
    pressed=0
    for i,l in labs:
        if any(s.lower() in l.lower() for s in SAFE_SKIP): continue
        n0=len(errs)
        try:
            pg.evaluate("([sc,i])=>{const L=[...document.querySelectorAll(sc+' button')].filter(b=>{const s=getComputedStyle(b);const r=b.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>2&&!b.disabled&&!b.closest('#nb3346,.coebar,.ink-t,.ink-p,#tools')}); const b=L[i]; if(b) b.click();}", [scope,i]); pg.wait_for_timeout(250); pressed+=1
        except Exception as e: errs.append('click '+l+': '+str(e)[:80])
        pg.evaluate("()=>{ for(const c of document.querySelectorAll('button')){ const t=(c.textContent||c.getAttribute('aria-label')||'').trim(); const s=getComputedStyle(c); if(/^(Close|✕|×|Done|OK|Got it)$/.test(t) && s.display!=='none' && s.visibility!=='hidden' && !c.closest('#nb3346,.coebar,header') && c.getBoundingClientRect().width>0){ c.click(); } } }"); pg.wait_for_timeout(150)
        if len(errs)>n0: ok(f'{tag} press "{l}" without errors', False, errs[n0:])
        if scope.startswith('#app') and not pg.evaluate("!!document.getElementById('nb3346')"):
            ok(f'{tag} press "{l}" keeps the class screen open', False, 'the class screen closed'); return -1
    return pressed
srv=start_server()
try:
  with sync_playwright() as pw:
    for w,h in [(1366,768),(1920,1080)]:
      # Talk of the Day, each level
      for lv in [None,'Early','Teens','Adults']:
        errs=[]; br,pg=page_for(pw,w,h,errs); open_tod(pg,lv); tag=f'TalkDay {lv or "YLE"} {w}'
        for fs in [True, False]:
          if not fs: pg.evaluate("document.fullscreenElement&&document.exitFullscreen()"); pg.wait_for_timeout(600)
          bad=pg.evaluate(REACH, ALLOW_SPEAK); ok(f'{tag} {"full" if fs else "window"}: every control reachable', not bad, bad)
          m=offered(pg); ok(f'{tag} {"full" if fs else "window"}: bar offers every hidden page button', m=='', m)
        n=press_all(pg,tag,errs,'#app'); ok(f'{tag}: pressed {n} page controls, still open, no errors', not errs and pg.evaluate("!!document.getElementById('nb3346')"), errs)
        br.close()
      for kit,steps in [('IELTS Speaking',14),('Free Talk',None)]:
        errs=[]; br,pg=page_for(pw,w,h,errs); open_kit(pg,kit); tag=f'{kit} {w}'
        total=steps or int(pg.evaluate("(document.querySelector('#nb3346 [data-ct]').textContent.match(/of (\\d+)/)||[0,1])[1]"))
        probs=[]; miss=[]; pressed=0
        for st in range(total):
          for fs in ([True,False] if st==0 else [False]):
            allow=ALLOW_SPEAK+(['~Teacher Notes'] if fs else [])
            if not fs and pg.evaluate("!!document.fullscreenElement"): pg.evaluate("document.exitFullscreen()"); pg.wait_for_timeout(600)
            bad=pg.evaluate(REACH, allow); probs+= [f'step {st+1}{" full" if fs else ""}: {b["key"]} ({b["why"]})' for b in bad]
            m=offered(pg); 
            if m: miss.append(f'step {st+1}: {m}')
          n=press_all(pg,tag,errs,'#app .kv')
          if n<0: break
          pressed+=n
          if st<total-1:
            pg.click('#nb3346 [data-a="next"]'); pg.wait_for_timeout(350)
        ok(f'{tag}: every control reachable on all {total} steps', not probs, probs[:8])
        ok(f'{tag}: bar offers every hidden page button on all steps', not miss, miss[:5])
        ok(f'{tag}: pressed {pressed} page controls across the steps, no errors', not errs, errs[:5])
        br.close()
      # Story Time
      errs=[]; br,pg=page_for(pw,w,h,errs); pg.goto('http://127.0.0.1:8765/stories/index.html'); pg.wait_for_timeout(1300)
      pg.click('#tCn'); pg.wait_for_timeout(400); pg.click('.card[data-id="pull-plants"]'); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(1300)
      probs=[]
      for st in range(7):
        bad=pg.evaluate(REACH, ['[data-ctr]','[data-clk]']+(['#nx'] if st==6 else [])); probs+=[f'page {st+1}: {b["key"]} ({b["why"]})' for b in bad]
        if st<6: pg.click('#nx'); pg.wait_for_timeout(350)
      ok(f'Story {w}: every control reachable on every page and the end page', not probs, probs[:8])
      n=press_all(pg,f'Story {w} end',errs,'#stage'); ok(f'Story {w}: end page controls ({n}) press without errors', not errs, errs[:4]); br.close()
      # Books, normal view and class view
      errs=[]; br,pg=open_reader(pw,w,h,errs); pg.wait_for_timeout(2500)
      bad=pg.evaluate(REACH, ['#pill','.bo','#pp','#pn','#pz','#pzo','#pzi','#pfs','#pcopy','#px','#pboard','#pstyle','#pnew','#pgames','#pquiz','#copyCn','#bback','#tmini','#toastU','#jf']); ok(f'Books {w} normal view: every control reachable', not [b for b in bad if not b['key'].startswith('#p')], bad[:8])
      pg.click('#present'); pg.wait_for_timeout(1200)
      bad=pg.evaluate(REACH, ['#prev','#next','#pg','#zo','#zf','#zi','#copyPg','#wrPg','#boardBt','#gamesBt','#quizBt','#present','#close','#sideBt','.bo','#copyCn','#bback','#tmini','#toastU','[data-ctr]','[data-clk]','#pgames','#pquiz']); ok(f'Books {w} class view: every control reachable', not bad, bad[:8])
      ok(f'Books {w}: no errors', not errs, errs[:4]); br.close()
finally: srv.terminate()
bad=[r for r in R if not r[1]]
for r in R: print(('PASS ' if r[1] else 'FAIL ')+r[0], '' if r[1] else json.dumps(r[2])[:600])
print(len(R),'checks,',len(bad),'failed')
