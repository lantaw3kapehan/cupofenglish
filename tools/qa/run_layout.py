# 3408: the ONE layout check (ui/layoutcheck.js) on every class screen at three laptop sizes, top of the page and end of the page.
# Fails (exit 1) on any problem not listed, with its reason, in layout-baseline.json. Run: python3 tools/qa/run_layout.py [--write-baseline]
import json, os, sys, re
sys.path.insert(0, os.path.dirname(__file__))
from rd_test import start_server, fk, sync_playwright
HERE = os.path.dirname(__file__); BASE = os.path.join(HERE, 'layout-baseline.json')
SIZES = [(1280, 720), (1366, 768), (1920, 1080)]
ESSAY = "Nowadays, some people believe that competition among students encourages them to work harder and achieve better results. Others argue that students should be encouraged to cooperate rather than compete with one another. " * 3
PAGES = [
  ('Books', '/reader/index.html?id=abc&t=Sample%20Book&b=sample', None),
  ('Books class view', '/reader/index.html?id=abc&t=Sample%20Book&b=sample', "document.getElementById('present') && document.getElementById('present').click()"),
  ('Speaking', '/talk/index.html', None),
  ('Story time', '/stories/index.html', None),
  ('Class Games', '/games/index.html?embed=1&b=opw1&u=1', None),
  ('Quiz', '/games/quiz.html?b=re2&u=1&l=A', None),
  ('Teen games', '/games/teen.html?embed=1&b=re2&u=1&l=A', None),
  ('Writing feedback', '/homework/writing.html', "(()=>{const e=document.getElementById('ed'); if(e){ e.textContent=%s; e.dispatchEvent(new Event('input',{bubbles:true})); } window.__draw2677&&__draw2677(); })()" % json.dumps(ESSAY)),
  ('Writing feedback full screen', '/homework/writing.html', "(()=>{const e=document.getElementById('ed'); if(e){ e.textContent=%s; } document.getElementById('bFs')&&document.getElementById('bFs').click(); })()" % json.dumps(ESSAY)),
  ('Give homework', '/homework/give.html?stu=Mandy', None),
  ('Homework check', '/homework/?code=ST-2026-030&n=Luna&day=2026-12-07', None),
]
JS = open(os.path.join(HERE, '..', '..', 'ui', 'layoutcheck.js')).read()
def run():
    found = {}
    srv = start_server()
    try:
        with sync_playwright() as pw:
            br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            for (w, h) in SIZES:
                ctx = br.new_context(viewport={'width': w, 'height': h}); ctx.route(re.compile('.*'), fk)
                ctx.add_init_script("try{localStorage.setItem('coe.token','x'.repeat(40))}catch(e){}")
                for name, url, act in PAGES:
                    pg = ctx.new_page()
                    try:
                        pg.goto('http://127.0.0.1:8765' + url); pg.wait_for_timeout(2500)
                        if act: pg.evaluate(act); pg.wait_for_timeout(1500)
                        if not pg.evaluate("!!window.CoeLayout"): pg.add_script_tag(content=JS)
                        top = pg.evaluate("CoeLayout.scan()")
                        pg.evaluate("()=>{ const S=[document.scrollingElement,...document.querySelectorAll('*')].filter(e=>e && e.scrollHeight>e.clientHeight+8 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)||e===document.scrollingElement); S.forEach(e=>e.scrollTop=e.scrollHeight); }")
                        pg.wait_for_timeout(600)
                        end = pg.evaluate("CoeLayout.scan({ end: true })")
                        for it in top + end:
                            k = '%s | %s | %s' % (name, it['kind'], it['where'])
                            found.setdefault(k, []).append('%dx%d %spx' % (w, h, it['px']))
                    except Exception as e:
                        found.setdefault('%s | error | %s' % (name, str(e)[:80]), []).append('%dx%d' % (w, h))
                    pg.close()
                ctx.close()
            br.close()
    finally:
        srv.terminate()
    return found
if __name__ == '__main__':
    found = run()
    base = json.load(open(BASE)) if os.path.exists(BASE) else {}
    if '--write-baseline' in sys.argv:
        json.dump({k: base.get(k, 'REASON NEEDED') for k in sorted(found)}, open(BASE, 'w'), indent=1, ensure_ascii=False); print('baseline written', len(found)); sys.exit(0)
    new = {k: v for k, v in found.items() if k not in base}
    for k, v in sorted(found.items()): print(('NEW  ' if k in new else 'known') + '  ' + k + '  · ' + ', '.join(v))
    print('Layout check:', len(found), 'found ·', len(new), 'new')
    sys.exit(1 if new else 0)
