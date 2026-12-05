import math,subprocess
N='#2F2752'; T='#00A3AD'
def star(x,y,r,fill,stroke=None,sw=4):
    p=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5; rr=r if i%2==0 else r*0.48
        p.append(f'{x+rr*math.cos(a):.1f},{y+rr*math.sin(a):.1f}')
    s=f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"' if stroke else ''
    return f'<polygon points="{" ".join(p)}" fill="{fill}"{s}/>'
def eye(x,y,dx=0,dy=0):
    return (f'<ellipse cx="{x}" cy="{y}" rx="13" ry="17" fill="{N}"/>'
            f'<circle cx="{x+4+dx}" cy="{y-6+dy}" r="5.5" fill="#FFF"/><circle cx="{x-4+dx}" cy="{y+6+dy}" r="2.4" fill="#FFF"/>')
cx,cy=244,250; L,R=cx-23,cx+23
cheeks=f'<ellipse cx="{cx-41}" cy="{cy+22}" rx="11" ry="7" fill="#F49B9B"/><ellipse cx="{cx+41}" cy="{cy+22}" rx="11" ry="7" fill="#F49B9B"/>'
def line(d,w=7): return f'<path d="{d}" stroke="{N}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
F={}
# Great! — big sparkly eyes, open smile
F['happy']=eye(L,cy)+eye(R,cy)+cheeks+f'<path d="M{cx-15} {cy+22}h30a15 15 0 0 1-30 0z" fill="{N}"/><path d="M{cx-7} {cy+32}q7 5 14 0" fill="#F28C8C"/>'
# 3 in a row! — star eyes, big grin, thick arms holding stars
arms=(f'<path d="M196 286q-30-6-44-44" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/>'
      f'<path d="M292 284q34-8 46-48" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/>')
F['cheer']=(arms+star(146,222,30,'#F5B700','#E09A00',3)+star(344,214,30,'#F5B700','#E09A00',3)
    +star(L,cy-2,20,'#F5B700',N,4)+star(R,cy-2,20,'#F5B700',N,4)+cheeks
    +f'<path d="M{cx-19} {cy+20}h38a19 19 0 0 1-38 0z" fill="{N}"/><path d="M{cx-9} {cy+33}q9 7 18 0" fill="#F28C8C"/>'
    +star(110,150,11,'#FFD54A')+star(386,140,11,'#FFD54A')+star(360,90,7,'#FFD54A'))
# thinking — eyes look up, one brow raised, small side mouth, big ?
F['think']=(eye(L,cy,2,-3)+eye(R,cy,2,-3)+line(f'M{R-12} {cy-30}q12-10 24-2',6)+cheeks
    +line(f'M{cx-6} {cy+28}q10 4 18-3',6)
    +f'<text x="318" y="160" font-family="Fredoka One, sans-serif" font-size="84" fill="#00707A">?</text>')
# Try again! — wink + confident smile + little heart: "you can do it"
F['again']=(eye(L,cy)+line(f'M{R-13} {cy+1}q13-12 26 0',7)+cheeks
    +line(f'M{cx-15} {cy+24}q15 14 30 0',7)
    +'<path d="M250 116c-11-16-36-5-25 16l25 20 25-20c11-21-14-32-25-16z" fill="#F28C8C"/>')
for k,f in F.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><image href="icon-512.png" width="512" height="512"/>{f}</svg>'
    open(k+'3.svg','w').write(svg); subprocess.run(['rsvg-convert','-w','512',k+'3.svg','-o',k+'3.png'])
from PIL import Image
ks=['happy','cheer','think','again']
o=Image.new('RGB',(2048,512+150),'white')
for i,k in enumerate(ks):
    im=Image.open(k+'3.png').convert('RGB'); o.paste(im,(i*512,0))
    o.paste(im.resize((92,92),Image.LANCZOS),(i*512+60,540)); o.paste(im.resize((124,124),Image.LANCZOS),(i*512+200,525))
    old=Image.open(k+'2.png').convert('RGB').resize((92,92),Image.LANCZOS); o.paste(old,(i*512+360,540))
o.save('all3.png')
