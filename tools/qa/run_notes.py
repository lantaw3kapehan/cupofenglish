from qa import *
srv=start_server()
try:
  with sync_playwright() as pw:
    for kit in ['IELTS Speaking','Free Talk']:
      for w,h in [(1366,768),(1920,1080)]:
        errs=[]; br,pg=page_for(pw,w,h,errs); open_kit(pg,kit); pg.wait_for_timeout(600)
        fs=pg.evaluate("!!document.fullscreenElement")
        vis=lambda: pg.evaluate("(()=>{const b=document.querySelector('#nb3346 [data-a=\"nt\"]');return !!b&&getComputedStyle(b).display!=='none'})()")
        if fs: ok(f'{kit} {w} full screen: notes hidden (sharing)', not vis()); pg.evaluate("document.exitFullscreen()"); pg.wait_for_timeout(700)
        ok(f'{kit} {w} not full screen: Teacher Notes in the bar', vis())
        pg.click('#nb3346 [data-a="nt"]'); pg.wait_for_timeout(600)
        ok(f'{kit} {w} Teacher Notes opens the notes, button shows on', pg.evaluate("!!document.getElementById('kNotesP') && document.querySelector('#nb3346 [data-a=\"nt\"]').classList.contains('on')"))
        ok(f'{kit} {w} notes panel can be reached (not under the bar)', pg.evaluate("(()=>{const n=document.getElementById('kNotesP');n.scrollIntoView({block:'center'});const r=n.getBoundingClientRect();return r.top < document.getElementById('nb3346').getBoundingClientRect().top})()"))
        pg.click('#nb3346 [data-a="nt"]'); pg.wait_for_timeout(500)
        ok(f'{kit} {w} second click hides the notes', not pg.evaluate("!!document.getElementById('kNotesP')"))
        ok(f'{kit} {w} bar fits (no overflow)', pg.evaluate("(()=>{const b=document.getElementById('nb3346');return b.scrollWidth<=b.clientWidth+1})()"), pg.evaluate("[document.getElementById('nb3346').scrollWidth, innerWidth]"))
        if w==1366: pg.screenshot(path=f'/home/claude/qa/notes-{kit[:4]}.png')
        ok(f'{kit} {w} no errors', not errs, errs); br.close()
finally: srv.terminate()
summary() if 'summary' in dir() else None

for c,n,i in RES: print(("PASS " if c else "FAIL ")+n, "" if c else i)
print(len(RES),"checks,",sum(1 for r in RES if not r[0]),"failed")
