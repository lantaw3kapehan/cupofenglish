# After-Class Quiz guide pictures (Misty 30 Nov 17:19: a visual guide like the other Guides, arrows and labels).
# Real screens of games/quiz.html served locally, with sample data only (students "Daniel", "Lily"…). Re-run:
#   cd repo && python3 -m http.server 8765 &  then  python3 tools/guide-pics-quiz.py   (Playwright + Chrome) → guides/img/aq-*.webp
import asyncio, os, subprocess, json, base64
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = 'http://localhost:8765/games/quiz.html'
FONT = 'file://' + ROOT + '/fonts/card-inter-var.woff2'
CD = {"mgr": False, "me": {"name": "Kat"}, "students": [{"name": "Daniel", "code": "ST-1", "book": "Reading Explorer 1"}]}
STUB = """sessionStorage.setItem('coe.games.who','Daniel'); localStorage.setItem('coe.token','x'.repeat(20));
 localStorage.setItem('coe.data', __CD__);
 const rw={badge:{name:'Gold Star',at:600},next:{name:'Diamond Star',at:1000,need:120},newBadge:null,certs:1,newCert:0,giftDue:false,newGift:false,giftAt:1000,certEvery:500};
 const BR={ok:true,rules:{badges:[[100,'Bronze Star'],[300,'Silver Star'],[600,'Gold Star'],[1000,'Diamond Star'],[2000,'Champion']],certEvery:500,giftAt:1000},rows:[
  {code:'ST-1',student:'Daniel',points:1180,quizzes:14,last:'2026-11-30T08:00:00Z',reward:{badge:{name:'Diamond Star'},giftDue:true,giftAt:1000},gift:null},
  {code:'ST-2',student:'Lily',points:640,quizzes:8,last:'2026-11-29T08:00:00Z',reward:{badge:{name:'Gold Star'},giftDue:false,giftAt:1000},gift:null},
  {code:'ST-3',student:'Kevin',points:310,quizzes:4,last:'2026-11-28T08:00:00Z',reward:{badge:{name:'Silver Star'},giftDue:false,giftAt:1000},gift:null},
  {code:'',student:'Sam',points:90,quizzes:1,last:'2026-11-27T08:00:00Z',reward:{badge:null,giftDue:false,giftAt:1000},gift:null}]};
 window.fetch=async(u,o)=>{ const b=JSON.parse(o.body); return {json:async()=>(b.action==='board'?BR:{ok:true,code:'ST-1',linked:true,points:880,quizzes:7,rows:[],reward:rw})}; };"""
ANS = ("document.getElementById('sGo').click(); for(let i=0;i<10;i++){ const r=document.querySelector('.rub'); if(r){ ['Fluency','Accuracy','Vocabulary','Pronunciation'].forEach(c=>document.querySelector('.rb .lv button[data-c=\"'+c+'\"][data-v=\"3\"]').click()); document.getElementById('qSp').click(); }"
       " else { const o=[...document.querySelectorAll('.op')]; o[i%2].click(); } document.getElementById('qNx').click(); }")
SHOTS = [
 ('aq-start', '?b=re1&u=3&t=Kat', "", [
   ('#sWho', 'The student', 'fills in by itself from the class on now'),
   ('#sUnit', 'Book, unit and lesson', 'opens at the unit on the book page'),
   ('#sLen', '5, 8 or 10 questions', 'about 4 to 8 minutes'),
   ('#sMode', 'Game or Calm', 'Game for teens, Calm for adults'),
   ('#sGo', 'Start the Quiz', '')]),
 ('aq-question', '?b=re1&u=3&t=Kat', "document.getElementById('sGo').click()", [
   ('.top .sk', 'The skill', 'Vocabulary, Reading, Grammar or Speaking'),
   ('.dots', 'Progress', 'green right, red wrong'),
   ('.stk', 'Streak', '3 right in a row: +5 bonus (Game style)'),
   ('.ops', 'The student answers, you tap', 'or keys A B C D / T F N'),
   ('#cCp', 'Copy', 'this question, or all questions + notes, as a picture')]),
 ('aq-speak', '?b=re1&u=3&t=Kat', "document.getElementById('sGo').click(); for(let i=0;i<9;i++){ const o=[...document.querySelectorAll('.op')]; if(!o.length) break; o[0].click(); document.getElementById('qNx').click(); }", [
   ('.qt', 'Last question: speaking', 'the student answers in full sentences'),
   ('.rub', 'You score 4 things', 'Fluency, Accuracy, Vocabulary, Pronunciation'),
   ('#qSp', 'Done', 'speaking points are added')]),
 ('aq-results', '?b=re1&u=3&t=Kat', ANS, [
   ('.sc', 'Score and points', 'saved to the student’s profile'),
   ('.rwb', 'Badge', 'Bronze 100 · Silver 300 · Gold 600 · Diamond 1000 · Champion 2000'),
   ('#rCert', 'Copy Quiz Award', 'every 500 points · signed by you'),
   ('.rvw', 'To review', 'words and grammar to practise'),
   ('#rAll', 'Copy for WeChat', 'score card, all questions + notes, or the screen')]),
 ('aq-board', '?board=1', "", [
   ('#bQ', 'Find a student', ''),
   ('.bh', 'Every student’s points', 'badge and last quiz'),
   ('.gv', 'Gift to give', 'at 1,000 points · tap when given'),
   ('.br2:last-child .ft', 'Not in list', 'the typed name matches no student · points still saved')]),
]
CSS = """@font-face{font-family:I;src:url(__F__) format('woff2');font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#fff;font:16px/1.45 I,system-ui,sans-serif}
#s{position:relative;display:inline-flex;gap:90px;align-items:center;padding:30px 40px;background:#fff}
.m{position:relative;flex:none;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1.5px #E4E2EC}.m img{display:block}
.b{position:absolute;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;background:#00838F;color:#fff;font:700 16px I;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);z-index:3}
.box{position:absolute;border:3px solid #00838F;border-radius:12px;z-index:2}
.lg{width:430px;display:flex;flex-direction:column;gap:24px}
.li{display:flex;gap:14px;align-items:flex-start}.li i{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%;background:#00838F;color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center}
.li b{display:block;font-size:22px;line-height:1.25;color:#00707A}.li span{display:block;font-size:17px;color:#5B5870;margin-top:2px}
svg{position:absolute;left:0;top:0;pointer-events:none;z-index:4;overflow:visible}""".replace('__F__', FONT)
async def main():
  os.makedirs(ROOT + '/guides/img', exist_ok=True)
  async with async_playwright() as p:
    br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for name, q, setup, items in SHOTS:
      cd = dict(CD); cd['mgr'] = name == 'aq-board'
      pg = await br.new_page(viewport={'width': 1440, 'height': 900}, device_scale_factor=2)
      await pg.add_init_script(STUB.replace('__CD__', json.dumps(json.dumps(cd))))
      await pg.goto(T + q); await pg.wait_for_timeout(900)
      if setup: await pg.evaluate(setup)
      await pg.wait_for_timeout(3200 if name == 'aq-results' else 900)
      rects = []
      for sel, _, _ in items:
        rects.append(await pg.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]}", sel))
      order = sorted(range(len(items)), key=lambda k: (round(rects[k][1]/40) if rects[k] else 9e9, rects[k][0] if rects[k] else 0))
      items = [items[k] for k in order]; rects = [rects[k] for k in order]
      png = await pg.screenshot(); await pg.close()
      sc = 1000 / 1440; W = 1000; H = int(900 * sc); marks = ''; data = []
      for k, r in enumerate(rects):
        if not r: print('missing', name, items[k][0]); continue
        x, y, w, h = r[0] * sc, r[1] * sc, r[2] * sc, r[3] * sc
        marks += '<div class="box" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx"></div>' % (x - 4, y - 4, w + 8, h + 8)
        bx = x + w + 2; by = y - 2
        if bx > W - 20: bx = x - 2
        if name == 'aq-start': bx = x + w - 16
        marks += '<div class="b" style="left:%dpx;top:%dpx">%d</div>' % (bx, max(16, by), k + 1); data.append([k, bx, max(16, by)])
      leg = ''.join('<div class="li" id="L%d"><i>%d</i><div><b>%s</b>%s</div></div>' % (k, k + 1, a, ('<span>%s</span>' % b) if b else '') for k, (_, a, b) in enumerate(items))
      html = '<html><head><style>%s</style></head><body><div id="s"><div class="m" id="M" style="width:%dpx;height:%dpx"><img src="data:image/png;base64,%s" width="%d" height="%d">%s</div><div class="lg">%s</div><svg id="A"></svg></div></body></html>' % (CSS, W, H, base64.b64encode(png).decode(), W, H, marks, leg)
      pg = await br.new_page(viewport={'width': 1700, 'height': 1200}, device_scale_factor=1.5)
      await pg.set_content(html); await pg.wait_for_timeout(400)
      await pg.evaluate("""d=>{const s=document.getElementById('s').getBoundingClientRect(),m=document.getElementById('M').getBoundingClientRect(),A=document.getElementById('A');A.setAttribute('width',s.width);A.setAttribute('height',s.height);
        let h='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#00838F"/></marker></defs>';
        d.forEach(([k,bx,by])=>{const L=document.getElementById('L'+k);if(!L)return;const r=L.querySelector('i').getBoundingClientRect();const x1=r.left-s.left-6,y1=r.top+r.height/2-s.top,x2=m.left-s.left+bx+18,y2=m.top-s.top+by;
          h+='<path d="M'+x1+','+y1+' C'+(x1-50)+','+y1+' '+(x2+60)+','+y2+' '+x2+','+y2+'" stroke="#00838F" stroke-width="3" fill="none" marker-end="url(#ar)" opacity=".9"/>';});A.innerHTML=h;}""", data)
      el = await pg.query_selector('#s'); await el.screenshot(path='/tmp/%s.png' % name); await pg.close()
      subprocess.run(['python3', '-c', "from PIL import Image;Image.open('/tmp/%s.png').save('%s/guides/img/%s.webp',quality=88)" % (name, ROOT, name)], check=True)
      print('ok', name)
    await br.close()
asyncio.run(main())
