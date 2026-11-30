# Class Games guide pictures (Misty 30 Nov 14:34: "visual, with arrows and labels, like GUIDES").
# Real screens of games/ (a test copy with the code exposed), each with numbered badges on the parts, arrows and a label list.
# Re-run to redraw: python3 tools/guide-pics-games.py  (needs Playwright + Chrome; writes guides/img/cg-*.webp)
import asyncio, base64, json, os, subprocess
from playwright.async_api import async_playwright
ROOT='/home/claude/cupofenglish'; T='file://'+ROOT+'/games/_t.html'
FONT='file://'+ROOT+'/fonts/card-inter-var.woff2'
SHOTS=[
 # name, url query, setup js, clip (x,y,w,h) or None, [(selector, label, sub, red)]
 ('cg-pick','?embed=1&b=od1&u=3&s=Amy',"",None,[
   ('.pkh .fr','The unit on the book page','opens by itself, with the student’s name',0),
   ('.pkp.pkv','25-minute Lesson Path','Words 1, Words 2 or Unit Review',0),
   ('#pkQ','Just taught it? Unit Quiz','6 quick questions right after the page',0),
   ('.pki[data-g="vflash"]','Or tap any game','every game uses this unit’s words',0),
   ('#cX','Back to Book','returns to the same page',0)]),
 ('cg-bar','?embed=1&b=od1&u=3&s=Amy',"open('vlisten')",(0,836,1440,64),[
   ('#cGm','Games','all games of this unit · ‹ › previous / next',0),
   ('#cHn','Hint','a clue in every game',0),
   ('#cCp','Copy','picture or notes for WeChat',0),
   ('#cB','Board','a blank whiteboard',0),
   ('#cFs','Full screen','',0),
   ('#cX','Back to Book','closes the games',0),
   ('#cStars','Stars today','',0)]),
 ('cg-tray','?embed=1&b=od1&u=3&s=Amy',"open('vflash');tray()",None,[
   ('#gtU','Change the unit','',0),
   ('.gtw','The unit’s words','tap one to open its word card',0),
   ('.gti.on','The game you are in','tap another to switch',0),
   ('#gtX','Close','',0)]),
 ('cg-quiz','?embed=1&b=od1&u=10&s=Amy',"open('vquiz')",None,[
   ('.qbar','Question 1 of 6','green = right first time, orange = practise',0),
   ('#vqS','Hear It Again','as often as needed',0),
   ('.vrow','Tap the answer','a wrong answer wobbles and says its word',0),
   ('#cHn','Hint','replays the sound',0)]),
 ('cg-path','?embed=1&b=od2&u=5&s=Amy',"startPathV(1);S.kitStep=1;stepT0=Date.now()-150000;open(S.kit[1])",None,[
   ('#cPtm','Step timer','turns orange when time is up, never skips',0),
   ('.vfw','Tap the word 3 times','the student says it each time',0),
   ('#vfS','Then the sentence','from the unit’s grammar',0),
   ('#cN','Next Step','when you are ready',0)]),
 ('cg-reward','?embed=1&b=od1&u=3&s=Amy',"open('vgap');rewardMenu(document.getElementById('cG'))",None,[
   ('.rwm button[data-k="star"]','Star','',0),
   ('.rwm button[data-k="sticker"]','Sticker','a surprise animal',0),
   ('.rwm button[data-k="gift"]','Surprise','a random reward',0),
   ('.rwm small','Every reward counts as a star','you say the praise; the screen celebrates',0)]),
 ('cg-copy','?embed=1&b=od1&u=3&s=Amy',"open('vgap');document.getElementById('cCp').click()",None,[
   ('#cpP','Copy Picture','stars card for the parent',0),
   ('#cpN','Copy Notes','words, sentences, homework · English + Chinese',0)]),
]
CSS="""@font-face{font-family:I;src:url(%s) format('woff2');font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#fff;font:16px/1.45 I,system-ui,sans-serif}
#s{position:relative;display:inline-flex;gap:90px;align-items:center;padding:30px 40px;background:#fff}
.m{position:relative;flex:none;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1.5px #E4E2EC}.m img{display:block}
.b{position:absolute;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%%;background:#00838F;color:#fff;font:700 16px I;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #fff,0 2px 6px rgba(0,0,0,.25);z-index:3}
.box{position:absolute;border:3px solid #00838F;border-radius:12px;z-index:2}
.lg{width:430px;display:flex;flex-direction:column;gap:24px}
.li{display:flex;gap:14px;align-items:flex-start}.li i{font-style:normal;flex:none;width:34px;height:34px;border-radius:50%%;background:#00838F;color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center}
.li b{display:block;font-size:22px;line-height:1.25;color:#00707A}.li span{display:block;font-size:17px;color:#5B5870;margin-top:2px}
svg{position:absolute;left:0;top:0;pointer-events:none;z-index:4;overflow:visible}"""%FONT
async def main():
  os.makedirs(ROOT+'/guides/img',exist_ok=True)
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name,q,setup,clip,items in SHOTS:
      pg=await br.new_page(viewport={'width':1440,'height':900},device_scale_factor=2)
      await pg.goto(T+q); await pg.wait_for_timeout(700)
      if name in ('cg-bar','cg-reward','cg-pick'): await pg.add_style_tag(content='.cbar .t{opacity:1!important;pointer-events:auto!important}')
      if setup: await pg.evaluate(setup)
      await pg.wait_for_timeout(900)
      cx,cy,cw,ch = clip or (0,0,1440,900)
      if name=='cg-bar': cx,cw=430,1010
      rects=[]
      for sel,_,_,_ in items:
        r=await pg.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]}",sel)
        rects.append(r)
      order=sorted(range(len(items)),key=lambda k:(rects[k][1] if rects[k] else 9e9, rects[k][0] if rects[k] else 0)) if name!='cg-bar' else sorted(range(len(items)),key=lambda k:rects[k][0] if rects[k] else 9e9)
      items=[items[k] for k in order]; rects=[rects[k] for k in order]
      png=await pg.screenshot(clip={'x':cx,'y':cy,'width':cw,'height':ch}); await pg.close()
      sc=1000/cw if name!='cg-bar' else 1000/(cw-430)
      W=int(cw*sc); H=int(ch*sc)
      marks=''; data=[]
      for k,r in enumerate(rects):
        if not r: print('missing',name,items[k][0]); continue
        x=(r[0]-cx)*sc; y=(r[1]-cy)*sc; w=r[2]*sc; h=r[3]*sc
        marks+='<div class="box" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx"></div>'%(x-4,y-4,w+8,h+8)
        bx=x+w+2; by=y-2
        if bx>W-20: bx=x-2
        marks+='<div class="b" style="left:%dpx;top:%dpx">%d</div>'%(bx,max(16,by),k+1)
        data.append([k,bx,max(16,by)])
      leg=''.join('<div class="li" id="L%d"><i>%d</i><div><b>%s</b>%s</div></div>'%(k,k+1,a,('<span>%s</span>'%b) if b else '') for k,(_,a,b,_) in enumerate(items))
      html='<html><head><style>%s</style></head><body><div id="s"><div class="m" id="M" style="width:%dpx;height:%dpx"><img src="data:image/png;base64,%s" width="%d" height="%d">%s</div><div class="lg">%s</div><svg id="A"></svg></div></body></html>'%(CSS,W,H,base64.b64encode(png).decode(),W,H,marks,leg)
      pg=await br.new_page(viewport={'width':1700,'height':1200},device_scale_factor=1.5)
      await pg.set_content(html); await pg.wait_for_timeout(400)
      await pg.evaluate("""d=>{const s=document.getElementById('s').getBoundingClientRect(),m=document.getElementById('M').getBoundingClientRect(),A=document.getElementById('A');A.setAttribute('width',s.width);A.setAttribute('height',s.height);
        let h='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#00838F"/></marker></defs>';
        d.forEach(([k,bx,by])=>{const L=document.getElementById('L'+k);if(!L)return;const r=L.querySelector('i').getBoundingClientRect();const x1=r.left-s.left-6,y1=r.top+r.height/2-s.top,x2=m.left-s.left+bx+18,y2=m.top-s.top+by;
          h+='<path d="M'+x1+','+y1+' C'+(x1-50)+','+y1+' '+(x2+60)+','+y2+' '+x2+','+y2+'" stroke="#00838F" stroke-width="3" fill="none" marker-end="url(#ar)" opacity=".9"/>';});A.innerHTML=h;}""",data)
      el=await pg.query_selector('#s'); await el.screenshot(path='/tmp/%s.png'%name); await pg.close()
      subprocess.run(['python3','-c',"from PIL import Image;Image.open('/tmp/%s.png').save('%s/guides/img/%s.webp',quality=88)"%(name,ROOT,name)],check=True)
      print('ok',name)
    await br.close()
asyncio.run(main())
