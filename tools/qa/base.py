import json, re, subprocess, time, os, sys
from playwright.sync_api import sync_playwright
import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..','..'))
TEA=json.load(open(_os.path.join(_os.path.dirname(__file__),'fx_tea.json')))
def start_server():
    p=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); return p
def fake(route):
    req=route.request
    try: b=json.loads(req.post_data or '{}')
    except Exception: b={}
    fn=req.url.split('/functions/v1/')[1].split('?')[0]
    op=b.get('op')
    r={'ok':True}
    if fn=='coe-talk' and op=='list': r={'ok':True,'me':'Sample Teacher','role':'Teacher','pres':False,'mgmt':False,'topics':[TEA],'used':[],'counts':{},'today':[{'at':'18:30','code':'ST-2026-001','student':'Sample Student'}]}
    elif fn=='coe-talk' and op=='pub': r={'ok':True,'topic':TEA}
    elif fn=='coe-hw' and op=='students': r={'ok':True,'students':[{'code':'ST-2026-001','name':'Sample Student'}]}
    elif fn=='coe-talk' and op=='speakList': r={'ok':True,'rows':[]}
    route.fulfill(status=200,content_type='application/json',body=json.dumps(r))
def page_for(pw, w=1366, h=768, errs=None):
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':w,'height':h})
    ctx.route(re.compile(r'.*/functions/v1/.*'), fake)
    ctx.route(re.compile(r'^https://(?!127\.0\.0\.1).*'), lambda r: r.abort() if 'functions/v1' not in r.request.url else fake(r))
    ctx.add_init_script("try{localStorage.setItem('coe.token','x'.repeat(40))}catch(e){}")
    pg=ctx.new_page()
    if errs is not None:
        pg.on('pageerror', lambda e: errs.append('ERR '+str(e)[:300]))
        pg.on('console', lambda m: m.type=='error' and 'Failed to load resource' not in m.text and errs.append('CON '+m.text[:300]))
    return br, pg
