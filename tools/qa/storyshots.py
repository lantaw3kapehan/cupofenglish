# every page of every story, in the new style, as a contact sheet per story
from base import *
import sys, os
os.makedirs('/home/claude/style/pages', exist_ok=True)
html = '''<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font:12px sans-serif}.g{display:grid;grid-template-columns:repeat(3,400px);gap:8px;padding:8px}.c{width:400px}.c .scn{max-height:none!important}.t{padding:2px 0 6px;color:#333;white-space:normal}</style></head><body><div class="g" id="g"></div>
<script src="scene.js?x=1"></script><script src="scenes.js?x=1"></script><script src="stories.js?x=1"></script>
<script>const id=new URLSearchParams(location.search).get('s');const L=window.COE_STORIES;const A=Array.isArray(L)?L:(L.stories||L.list||Object.values(L));const st=A.find(x=>x&&x.id===id);const sc=COE_SCENES[id]||[];document.getElementById('g').innerHTML=sc.map((s,i)=>'<div class="c">'+COE_SCENE.html(s)+'<div class="t">'+(i+1)+'. '+((st&&st.pages[i]&&st.pages[i][1])||'').replace(/\\*/g,'')+'</div></div>').join('');</script></body></html>'''
open('/home/claude/cupofenglish/stories/_all.html','w').write(html)
srv=start_server()
try:
  with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=br.new_page(viewport={'width':1240,'height':900})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.goto('http://127.0.0.1:8765/stories/_all.html'); ids=pg.evaluate("Object.keys(COE_SCENES)")
    for sid in (sys.argv[1:] or ids):
        pg.goto('http://127.0.0.1:8765/stories/_all.html?s='+sid); pg.wait_for_timeout(1800)
        pg.screenshot(path=f'/home/claude/style/pages/{sid}.png', full_page=True)
    print(ids); print(errs[:5]); br.close()
finally:
    srv.terminate(); os.remove('/home/claude/cupofenglish/stories/_all.html')
