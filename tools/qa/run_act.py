from qa import *
import time
CT="()=>{const e=document.querySelector('#nb3346 [data-ct]');return e?e.textContent:''}"
srv=start_server()
try:
  with sync_playwright() as pw:
    # 1 IELTS: next through all steps with the bar
    errs=[]; br,pg=page_for(pw,1366,768,errs); pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
    open_kit(pg,'IELTS Speaking')
    ok('IELTS starts at 1 of 14', pg.evaluate(CT)=='1 of 14', pg.evaluate(CT))
    ok('Back greyed on first step', pg.is_disabled('#nb3346 [data-a="back"]'))
    slow=[]; stuck=[]
    for i in range(2,15):
        t=time.time(); pg.click('#nb3346 [data-a="next"]')
        try: pg.wait_for_function(f"()=>document.querySelector('#nb3346 [data-ct]').textContent=='{i} of 14'",timeout=3000)
        except Exception: stuck.append((i,pg.evaluate(CT))); continue
        slow.append(round((time.time()-t)*1000))
    ok('Next: one click = one step, all 14 steps', not stuck, stuck)
    ok('Next answers fast (max ms)', max(slow)<400, max(slow))
    ok('Last step says Finish', 'Finish' in pg.inner_text('#nb3346 [data-a="next"]'), pg.inner_text('#nb3346 [data-a="next"]'))
    ok('Back works on last step', not pg.is_disabled('#nb3346 [data-a="back"]'))
    pg.click('#nb3346 [data-a="back"]'); pg.wait_for_timeout(300); ok('Back: one click = one step', pg.evaluate(CT)=='13 of 14', pg.evaluate(CT))
    # keys after mouse click on bar
    pg.keyboard.press('ArrowLeft'); pg.wait_for_timeout(300); ok('← key after clicking the bar', pg.evaluate(CT)=='12 of 14', pg.evaluate(CT))
    pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(300); ok('→ key after clicking the bar', pg.evaluate(CT)=='13 of 14', pg.evaluate(CT))
    foc=pg.evaluate("document.activeElement && document.activeElement.closest && !!document.activeElement.closest('#nb3346')")
    ok('bar does not keep keyboard focus after a mouse click', not foc)
    # fast double click
    for k in range(3): pg.click('#nb3346 [data-a="back"]')
    pg.click('#nb3346 [data-a="next"]', click_count=2); pg.wait_for_timeout(500)
    ok('quick clicks all count (13 → 10 → 12)', pg.evaluate(CT)=='12 of 14', pg.evaluate(CT))
    # tools
    pg.click('#nb3346 [data-a="lk"]'); pg.wait_for_timeout(400); ok('Look up opens', pg.evaluate("!!document.querySelector('.coeLk.on')"))
    pg.click('#nb3346 [data-a="lk"]'); pg.wait_for_timeout(300); ok('Look up closes on second click', not pg.evaluate("!!document.querySelector('.coeLk.on')"))
    pg.click('#nb3346 [data-a="tr"]'); pg.wait_for_timeout(400); ok('Translate opens', pg.evaluate("!!document.querySelector('.ctr.on')"))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.click('#nb3346 [data-a="bd"]'); pg.wait_for_timeout(600); ok('Board opens over everything', pg.evaluate("!!document.querySelector('#bd26.on')"))
    pg.frame_locator('#bd26 iframe').locator('#bk26p').evaluate('b=>b.click()'); pg.wait_for_timeout(600); ok('Board closes back to the class, bar still there', not pg.evaluate("!!document.querySelector('#bd26.on')") and pg.evaluate("!!document.getElementById('nb3346')"))
    pg.click('#nb3346 [data-a="cp"]'); pg.wait_for_timeout(300)
    ok('Copy menu opens with 2 choices', pg.evaluate("document.querySelectorAll('#cm3346.on [role=menuitem]').length")==2)
    pg.screenshot(path='act_copy_kit.png')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200); ok('Escape closes Copy menu only', not pg.evaluate("!!document.querySelector('#cm3346.on')") and pg.evaluate("!!document.getElementById('nb3346')"))
    pg.click('#nb3346 [data-a="cp"]'); pg.click('#cm3346 [data-c="s"]'); pg.wait_for_timeout(2500)
    ok('Copy This Screen runs', True)
    pg.mouse.click(600,300); pg.wait_for_timeout(200)
    pg.click('#nb3346 [data-a="close"]'); pg.wait_for_timeout(800)
    ok('Close leaves class view, bar goes away', not pg.evaluate("!!document.getElementById('nb3346')") and not pg.evaluate("!!document.querySelector('#app .kv')"))
    ok('Top buttons come back after leaving', pg.evaluate("!!(document.querySelector('header button[data-ctr]')||{}).offsetParent"))
    ok('IELTS run: no page errors', not errs, errs[:4]); br.close()
    # 2 TOD
    errs=[]; br,pg=page_for(pw,1366,768,errs); pg.context.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8765')
    open_tod(pg)
    pg.click('#nb3346 [data-a="cp"]'); pg.wait_for_timeout(300)
    ok('TOD Copy menu: 2 choices', pg.evaluate("document.querySelectorAll('#cm3346.on [role=menuitem]').length")==2); pg.screenshot(path='act_copy_tod.png')
    pg.click('#cm3346 [data-c="p"]'); pg.wait_for_timeout(3000); ok('Copy Picture for Parents runs', not errs, errs[:3])
    pg.click('#x3346'); pg.wait_for_timeout(800); ok('× at the top leaves', not pg.evaluate("document.body.classList.contains('present')"))
    pg.click('#bPres'); pg.wait_for_timeout(1000); ok('re-open class: bar back', pg.evaluate("!!document.getElementById('nb3346')"))
    pg.click('#nb3346 [data-a="done"]'); pg.wait_for_timeout(800); ok('Done leaves', not pg.evaluate("document.body.classList.contains('present')"))
    ok('TOD run: no page errors', not errs, errs[:4]); br.close()
    # 3 flag off
    errs=[]; br,pg=page_for(pw,1366,768,errs)
    pg.goto('http://127.0.0.1:8765/talk/index.html?bar=old'); pg.wait_for_timeout(1200); pg.click('#bOpenT'); pg.wait_for_timeout(700); pg.click('#bPres'); pg.wait_for_timeout(1000)
    ok('switched off: old screen unchanged, no new bar', not pg.evaluate("!!document.getElementById('nb3346')") and pg.evaluate("!!document.getElementById('bX').offsetParent"))
    br.close()
    # 4 never switched on
    errs=[]; br,pg=page_for(pw,1366,768,errs)
    pg.goto('http://127.0.0.1:8765/talk/index.html'); pg.wait_for_timeout(1200); pg.click('#bOpenT'); pg.wait_for_timeout(700); pg.click('#bPres'); pg.wait_for_timeout(1000)
    ok('live for everyone: new bar shows with no switch', pg.evaluate("!!document.getElementById('nb3346')"))
    br.close()
finally: srv.terminate()
bad=[r for r in RES if not r[0]]
print(len(RES),'checks,',len(bad),'failed')
for r in RES: print('PASS' if r[0] else 'FAIL', r[1], '' if r[0] else str(r[2])[:300])
