from qa import *
import base64, time
SIZES=[(1280,720),(1366,768),(1440,900),(1536,864),(1920,1080)]
srv=start_server()
try:
  with sync_playwright() as pw:
    for (w,h) in SIZES:
      for lv in [None,'Early','Teens','Adults']:
        errs=[]; br,pg=page_for(pw,w,h,errs); open_tod(pg,lv); pg.wait_for_timeout(300); tag=f'TalkDay {lv or "YLE"} {w}x{h}'
        r=pg.evaluate("""()=>{window.scrollTo(0,0);const c=document.querySelector('#app > .st');const bar=document.getElementById('nb3346').getBoundingClientRect().top;const els=[...document.querySelectorAll('#app *')].filter(e=>e.offsetParent&&!e.closest('.foot')&&e.tagName!='CANVAS'&&!e.querySelector('canvas')&&e.getBoundingClientRect().height>0);const b=Math.max(...els.map(e=>e.getBoundingClientRect().bottom));return {z:c.style.zoom||'1',b:Math.round(b),bar:Math.round(bar),sh:document.documentElement.scrollHeight,ih:innerHeight}}""")
        fits = r['b']<=r['bar']
        RES.append((fits or float(r['z'])<=0.7, tag+f" fits one screen (zoom {r['z']})", r))
        ok(tag+' empty Source line hidden', not pg.evaluate("!!(document.querySelector('.foot')||{}).offsetParent"))
        if (w,h)==(1366,768): pg.screenshot(path=f'fix_tod_{lv or "yle"}.png')
        ok(tag+' no page errors', not errs, errs[:3]); br.close()
      for which in ['IELTS Speaking','Free Talk']:
        errs=[]; br,pg=page_for(pw,w,h,errs); open_kit(pg,which); tag=f'{which} {w}x{h}'
        for i in range(6 if which.startswith("IELTS") else 2): pg.click("#nb3346 [data-a=next]"); pg.wait_for_timeout(150)
        bad=pg.evaluate("""()=>[...document.querySelectorAll('#app .kv .kk')].map(k=>k.innerText).filter(t=>/ (Of|And|To|The|A|In|On|For) /.test(t)||getComputedStyle(document.querySelector('#app .kv .kk')).textTransform=='capitalize')""")
        ok(tag+' labels in sentence case', not bad, bad)
        rail=pg.evaluate("document.querySelector('.ink-t').getBoundingClientRect().right")
        lab=pg.evaluate("(()=>{const s=document.querySelector('#app .kv .klab > :first-child');const r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().left})()")
        ok(tag+' first step label clear of the drawing tools', lab>=rail+2, (lab,rail))
        g=pg.evaluate("(()=>{const t=document.querySelector('#app .kv .khd .ttl23');const l=document.querySelector('#app .kv .khd [data-lvx]');if(!t||!l)return null;const a=t.getBoundingClientRect(),b=l.getBoundingClientRect();return [Math.round(b.left-a.right),Math.round(Math.abs((a.top+a.bottom)/2-(b.top+b.bottom)/2))]})()")
        ok(tag+' level label sits right after the title', g is None or (0<=g[0]<=40), g)
        check_bar(pg, tag)
        if (w,h)==(1366,768): pg.screenshot(path=f'fix_{which[:4]}.png')
        ok(tag+' no page errors', not errs, errs[:3]); br.close()
    # student hint + clock
    errs=[]; br,pg=page_for(pw,1366,768,errs)
    now=int(time.time()*1000)
    pg.context.add_init_script(f"try{{localStorage.setItem('coe.today.cls', JSON.stringify({{cls:[[{now-10*60000},{now+22*60000}]]}}))}}catch(e){{}}")
    asked=[]; pg.on('dialog', lambda d: (asked.append(d.message), d.dismiss()))
    open_kit(pg,'IELTS Speaking')
    ok('clock shows minutes left during a class', 'min left' in pg.inner_text('header'), pg.inner_text('header')[:120])
    pg.click('#nb3346 [data-a="cp"]'); pg.wait_for_timeout(300)
    ok('Copy menu: choose-student hint when no student', pg.is_visible('#cm3346 .nm'))
    pg.screenshot(path='fix_hint.png')
    pg.click('#cm3346 [data-c="n"]'); pg.wait_for_timeout(500)
    ok('+ Student in the menu opens the student picker', bool(asked) or pg.evaluate("!!document.querySelector('[role=dialog], .stuPick, dialog[open]')"), asked)
    ok('hint run: no page errors', not errs, errs[:3]); br.close()
    # copy screen image on fitted TOD
    errs=[]; br,pg=page_for(pw,1366,768,errs); pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
    open_tod(pg,'Teens'); pg.click('#nb3346 [data-a="cp"]'); pg.click('#cm3346 [data-c="s"]'); pg.wait_for_timeout(4000)
    b64=pg.evaluate("""async()=>{try{const it=await navigator.clipboard.read();for(const i of it){for(const t of i.types){if(t.startsWith('image/')){const bl=await i.getType(t);const ab=await bl.arrayBuffer();let s='';const u=new Uint8Array(ab);for(let k=0;k<u.length;k++)s+=String.fromCharCode(u[k]);return btoa(s)}}}}catch(e){return 'ERR '+e}return ''}""")
    if b64 and not b64.startswith('ERR'): open('fix_copy_screen.png','wb').write(base64.b64decode(b64))
    ok('Copy This Screen gives a picture (shrunk Talk of the Day)', bool(b64) and not b64.startswith('ERR'), (b64 or '')[:60])
    ok('copy run: no page errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
bad=[r for r in RES if not r[0]]
print(len(RES),'checks,',len(bad),'failed')
for r in bad: print('FAIL',r[1],str(r[2])[:300])
for r in RES:
    if 'fits one screen' in r[1]: print(r[1], r[2])
