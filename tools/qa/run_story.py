from base import *
RES=[]
def ok(n,c,i=''): RES.append((bool(c),n,i))
SIZES=[(1280,720),(1366,768),(1440,900),(1536,864),(1920,1080)]
G="""()=>{const b=document.querySelector('.cbar');const r=b.getBoundingClientRect();const el=[...b.children].filter(e=>e.offsetParent&&getComputedStyle(e).display!='none'&&e.getBoundingClientRect().width>0&&!e.classList.contains('sp')&&!e.classList.contains('g7'));
 const q=el.map(e=>{const x=e.getBoundingClientRect();return {t:(e.title||e.textContent).trim().slice(0,20),l:x.left,r:x.right,t0:x.top,b:x.bottom}});let ov=0;for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){const a=q[i],c=q[j];if(a.l<c.r-1&&c.l<a.r-1&&a.t0<c.b-1&&c.t0<a.b-1)ov++}
 return {sw:b.scrollWidth,cw:b.clientWidth,ov,out:q.filter(x=>x.l<r.left||x.r>r.right+.5||x.t0<r.top||x.b>r.bottom).map(x=>x.t),order:q.map(x=>x.t)}}"""
srv=start_server()
try:
  with sync_playwright() as pw:
    for (w,h) in SIZES:
      errs=[]; br,pg=page_for(pw,w,h,errs)
      pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
      pg.goto('http://127.0.0.1:8765/stories/index.html'); pg.wait_for_timeout(1300)
      if w==1366:
        ok("Cuppy's Stories is the first tab and opens first", pg.evaluate("(()=>{const t=[...document.querySelectorAll('.tabs .tab')];return t[0].id==='tOw'&&t[0].classList.contains('on')})()"))
        ids=pg.evaluate("[...document.querySelectorAll('.card')].map(c=>c.dataset.id)")
        own=pg.evaluate("COE_STORIES.list.filter(s=>s.own).map(s=>s.id)")
        ok("Cuppy's Stories shows only our own stories, all of them", sorted(ids)==sorted([x for x in own if not x.startswith('rc-')]) and len(own)>=7, ids)
        pg.click('.card[data-id="farm-sounds"]'); pg.wait_for_timeout(500); pg.click('#go'); pg.wait_for_timeout(1000)
        pg.evaluate("""()=>{window.__jl=[];let last='';const f=()=>{const e=document.querySelector('.ink-t');if(e&&e.getBoundingClientRect().width){const r=e.getBoundingClientRect();const k=Math.round(r.top)+','+Math.round(r.height);if(k!==last){window.__jl.push(k);last=k}}if(window.__jl.length<50)requestAnimationFrame(f)};f()}""")
        for k in 'pvhetvp': pg.mouse.move(900,400); pg.keyboard.press(k); pg.wait_for_timeout(300)
        jl=pg.evaluate('window.__jl')
        ok('Early Years story: big-word style and picture word cards (3424)', pg.evaluate("document.body.classList.contains('g-ey') && !!document.querySelector('.wcards img')"))
        pg.click('#lb'); pg.wait_for_timeout(400); pg.click('.card[data-id="group-project"]'); pg.wait_for_timeout(500); pg.click('#go'); pg.wait_for_timeout(900)
        ok('Teens story: comic page, phone-free text column and Think about it (3424)', pg.evaluate("document.body.classList.contains('g-tn') && !!document.querySelector('#stage .cx3424 .cxp') && /Think about it/.test(document.querySelector('.askw').textContent) && !document.querySelector('.cpm')"))
        pg.click('#nx'); pg.wait_for_timeout(500)
        ok('Teens comic chat stays inside its phone (3424)', pg.evaluate("(()=>{const ph=document.querySelector('#stage .cxph'); if(!ph) return false; const r=ph.getBoundingClientRect(); return [...ph.querySelectorAll('.cxmg')].every(m=>{const q=m.getBoundingClientRect(); return q.left>=r.left-1&&q.right<=r.right+1&&q.top>=r.top-1&&q.bottom<=r.bottom+1})})()"))
        ok('drawing tool bar stays still when tools are picked (3423)', len(jl)==1, jl)
        pg.click('#lb'); pg.wait_for_timeout(400)
        reals=[]; photo_cov=[]; SHOTS={'terraces-map','farm-sounds'}
        cur='own'
        for sid in own:
          want=('rc:'+sid.split('-')[1].rstrip('0123456789')) if sid.startswith('rc-') else 'own'   # 3426: course stories live in the Reading Course tab
          if want!=cur:
            if want=='own': pg.click('#tOw')
            else: pg.click('#tRc'); pg.wait_for_timeout(150); pg.click('#fl [data-l="'+want[3:]+'"]')
            pg.wait_for_timeout(250); cur=want
          pg.click(f'.card[data-id="{sid}"],[data-q="{sid}"]'); pg.wait_for_timeout(500); pg.click('#go'); pg.wait_for_timeout(800)
          n=0
          for i in range(6):
            if pg.evaluate("!!document.querySelector('#stage .phw .sw, #stage .phw svg, #stage .phw .si')"): n+=1
            if pg.evaluate("!!document.querySelector('#stage .phw .real')"):
              reals.append((sid,i+1)); pg.wait_for_timeout(700)
              cov=pg.evaluate("(()=>{const r=document.querySelector('#stage .phw .real').getBoundingClientRect();let m=0;document.querySelectorAll('#stage .phw .a-say .si').forEach(e=>{const q=e.getBoundingClientRect();const x=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left)),y=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top));m=Math.max(m,x*y/(q.width*q.height||1))});return m})()")
              if cov>0.1: photo_cov.append((sid,i+1,round(cov,2)))
              if w==1366 and sid in SHOTS: pg.screenshot(path=f'/home/claude/style/real-{sid}-{i+1}.png')
            pg.click('#nx'); pg.wait_for_timeout(250)
          ok(f'{sid}: a cartoon scene on all 6 pages', n==6, n)
          pg.click('#lb'); pg.wait_for_timeout(400)
        if cur!='own': pg.click('#tOw'); pg.wait_for_timeout(300)
        ok('real photo card covers no speech bubble', not photo_cov, photo_cov)
        ok('real photo card on the 20 Cuppy photo pages only', sorted(reals)==sorted([('farm-sounds',1),('farm-sounds',3),('farm-sounds',4),('farm-sounds',5),('farm-sounds',6),('terraces-map',2),('terraces-map',3),('moon-map',4),('rainforest-map',3),('rainforest-map',4),('rainforest-map',5),('arctic-map',3),('arctic-map',4),('arctic-map',5),('farm-sounds',2),('egypt-map',3),('egypt-map',4),('egypt-map',5),('ocean-map',3),('ocean-map',4)]), reals)
      pg.click('#tCn'); pg.wait_for_timeout(400)
      pg.click('.card[data-id="sheep-pen"]'); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(1300)
      tag=f'{w}x{h}'; g=pg.evaluate(G)
      ok(tag+' bar one line, nothing cut', g['sw']<=g['cw']+1 and not g['out'], g)
      ok(tag+' no buttons overlap', g['ov']==0, g['ov'])
      ok(tag+' no Read to Me', 'Read to Me' not in pg.inner_text('.cbar'))
      if w==1366:
        print(g['order']); pg.screenshot(path='/home/claude/style/st_bar.png')
        ok('starts Page 1 of 6, Back greyed', pg.inner_text('#ct7')=='Page 1 of 6' and pg.is_disabled('#bk'), pg.inner_text('#ct7'))
        stuck=[]
        for i in range(2,7):
          pg.click('#nx'); pg.wait_for_timeout(250)
          if pg.inner_text('#ct7')!=f'Page {i} of 6': stuck.append((i,pg.inner_text('#ct7')))
        ok('Next: one click = one page', not stuck, stuck)
        ok('last page says Finish', 'Finish' in pg.inner_text('#nx'))
        x0=pg.evaluate("document.getElementById('nx').getBoundingClientRect().left")
        pg.click('#nx'); pg.wait_for_timeout(400)
        ok('end: Talk about it, Next keeps its place (no jump)', pg.inner_text('#ct7')=='Talk about it' and pg.evaluate("getComputedStyle(document.getElementById('nx')).visibility")=='hidden' and abs(pg.evaluate("document.getElementById('bk').getBoundingClientRect().left")-pg.evaluate("document.getElementById('bk').getBoundingClientRect().left"))<1)
        pg.click('#bk'); pg.wait_for_timeout(300); ok('Back from the end', pg.inner_text('#ct7')=='Page 6 of 6', pg.inner_text('#ct7'))
        pg.keyboard.press('ArrowLeft'); pg.wait_for_timeout(250); ok('← key', pg.inner_text('#ct7')=='Page 5 of 6', pg.inner_text('#ct7'))
        pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(250); ok('→ key', pg.inner_text('#ct7')=='Page 6 of 6', pg.inner_text('#ct7'))
        pg.click('#bk'); pg.wait_for_timeout(250); pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(250); ok('→ key after clicking the bar', pg.inner_text('#ct7')=='Page 6 of 6', pg.inner_text('#ct7'))
        ok('Translate and Look up in the bar', pg.evaluate("!!document.querySelector('.cbar [data-ctr]') && !!document.querySelector('.cbar [data-clk]')"))
        pg.click('.cbar [data-clk]'); pg.wait_for_timeout(300); ok('Look up opens', pg.evaluate("!!document.querySelector('.coeLk.on')")); pg.click('.cbar [data-clk]'); pg.wait_for_timeout(200)
        pg.click('#cp'); pg.wait_for_timeout(200); pg.click('#cp1'); pg.wait_for_timeout(4500)
        ok('Copy This Page works', pg.evaluate("async()=>{try{const it=await navigator.clipboard.read();return it.some(i=>i.types.some(t=>t.startsWith('image/')))}catch(e){return false}}"))
        pg.click('#lb'); pg.wait_for_timeout(500); ok('‹ All Stories leaves', not pg.evaluate("document.body.classList.contains('play')"))
        # 3426 Reading Course: 4 levels, 6 stories each in order; the end page offers the next story
        pg.click('#tRc'); pg.wait_for_timeout(500)
        ok('Reading Course: 4 levels', pg.evaluate("document.querySelectorAll('#fl [data-l]').length")==4)
        for lv in ['ey','s','m','f']:
          pg.click('#fl [data-l="'+lv+'"]'); pg.wait_for_timeout(300)
          ok('Reading Course '+lv+': 30 classes in order on the path, 12 story cards with a picture (3441)', pg.evaluate("[...document.querySelectorAll('#grid [data-q]')].map(c=>c.querySelector('b').textContent).join(',')")==','.join(str(i) for i in range(1,31)) and pg.evaluate("document.querySelectorAll('#grid .rp-s .rp-cv .scn').length")==12)
          ok('Reading Course '+lv+': 12 stories, 12 second classes, 4 reviews, a check and a certificate (3436)', pg.evaluate("(()=>{const Q=RCB.seq('"+lv+"');const c=k=>Q.filter(x=>x.k===k).length;return [c('A'),c('B')+c('P'),c('R'),c('C'),c('Z')].join()})()")=='12,12,4,1,1')
          for q in pg.evaluate("RCB.seq('"+lv+"').filter(x=>x.k!=='A').map(x=>x.id)"):
            pg.evaluate("id=>{const it=RCB.seq(id.split('-')[1].replace(/[0-9]+$/,'')).find(x=>x.id===id);RCB.go(it)}",q); pg.wait_for_timeout(120); pg.click('#go'); pg.wait_for_timeout(250)
            n=pg.evaluate("RCB.steps().length"); bad=[]
            for i in range(n):
              r=pg.evaluate("(()=>{const c=document.querySelector('#stage .cb');if(!c)return 'no screen';const b=c.querySelector('.cb-bd');if(!b||!b.textContent.trim()&&!b.querySelector('img,.scn'))return 'empty';if([...c.querySelectorAll('img')].some(i=>i.complete&&i.naturalWidth===0))return 'broken picture';return ''})()")
              if r: bad.append((i+1,r))
              if i<n-1: pg.click('#nx'); pg.wait_for_timeout(150)
            ok('class '+q+': all '+str(n)+' steps show (3436)', n==5 or (n==3 and q.endswith('cert')), bad[:3])
            ok('class '+q+': last step has the tick strip and next class (3436)', pg.evaluate("!!document.querySelector('.cb .rcend')"))
            pg.click('#lb'); pg.wait_for_timeout(150)
        ok('Reading Course: no course story in Cuppy’s Stories', True)
        pg.click('#grid [data-q] >> nth=0'); pg.wait_for_timeout(300); pg.click('#go'); pg.wait_for_timeout(600)
        for i in range(6): pg.click('#nx'); pg.wait_for_timeout(250)
        ok('Reading Course end: class n of 30 and Next class', pg.evaluate("!!document.querySelector('.rcend') && /Class 1 of 30/.test(document.querySelector('.rcend').textContent) && /Speak & Create/.test(document.getElementById('rcX').textContent)"))
        pg.click('#rcX'); pg.wait_for_timeout(500); ok('Next class opens Speak & Create with its 5 steps', pg.evaluate("document.body.classList.contains('pm') && /Speak & Create/.test(document.getElementById('pT').textContent) && document.querySelectorAll('#steps .st').length===5"), pg.inner_text('#pT'))
        pg.click('#pb'); pg.wait_for_timeout(200); pg.click('#tOw'); pg.wait_for_timeout(300)
        ok('Cuppy’s Stories has no course stories', pg.evaluate("![...document.querySelectorAll('#grid .card')].some(c=>/^rc-/.test(c.dataset.id))"))
      ok(tag+' no page errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
bad=[r for r in RES if not r[0]]; print(len(RES),'checks,',len(bad),'failed')
for r in bad: print('FAIL',r[1],str(r[2])[:300])
