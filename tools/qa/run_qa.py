from qa import *
SIZES=[(1280,720),(1366,768),(1440,900),(1536,864),(1920,1080)]
srv=start_server()
try:
  with sync_playwright() as pw:
    for (w,h) in SIZES:
      for which in ['IELTS Speaking','Free Talk']:
        errs=[]; br,pg=page_for(pw,w,h,errs); tag=f'{which} {w}x{h}'
        open_kit(pg, which); check_bar(pg, tag)
        if (w,h)==(1366,768):
          pg.screenshot(path=f'qa_{which[:4]}.png'); hover_shift(pg, tag)
        ok(tag+' no page errors', not errs, errs[:3])
        br.close()
      for lv in [None,'Early','Teens','Adults']:
        errs=[]; br,pg=page_for(pw,w,h,errs); tag=f'TalkDay {lv or "YLE"} {w}x{h}'
        open_tod(pg, lv); check_bar(pg, tag)
        if (w,h)==(1366,768): pg.screenshot(path=f'qa_tod_{lv or "yle"}.png'); 
        if (w,h)==(1366,768) and lv is None: hover_shift(pg, tag)
        ok(tag+' no page errors', not errs, errs[:3]); br.close()
finally: srv.terminate()
bad=[r for r in RES if not r[0]]
print(len(RES),'checks,',len(bad),'failed')
for r in bad: print('FAIL',r[1],str(r[2])[:300])
