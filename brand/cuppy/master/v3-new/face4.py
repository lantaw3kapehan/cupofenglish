import math,subprocess,sys
sys.path.insert(0,'/home/claude/cupofenglish/brand/cuppy/master')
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
def line(d,w=7,c=N): return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
smile=f'<path d="M{cx-15} {cy+22}h30a15 15 0 0 1-30 0z" fill="{N}"/><path d="M{cx-7} {cy+32}q7 5 14 0" fill="#F28C8C"/>'
closed=line(f'M{L-12} {cy+2}q12-13 24 0')+line(f'M{R-12} {cy+2}q12-13 24 0')
armL=f'<path d="M196 286q-30-6-44-44" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/>'
armLdown=f'<path d="M194 292q-26 10-34 34" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/>'
armRwave=f'<path d="M292 284q40-4 52-58" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="346" cy="214" r="17" fill="{T}"/>'
motion=line('M372 196q10 14 6 32',5,'#7FD3D8')+line('M386 184q16 22 9 50',5,'#7FD3D8')
F={}
# Hello — open sparkly eyes, one hand waving
F['hello']=armRwave+motion+eye(L,cy)+eye(R,cy)+cheeks+smile
# See you! — happy closed eyes, wave, small heart
F['bye']=armRwave+motion+closed+cheeks+line(f'M{cx-15} {cy+24}q15 14 30 0')+'<path d="M128 170c-8-12-27-4-19 12l19 15 19-15c8-16-11-24-19-12z" fill="#F28C8C"/>'
# Level up — star eyes, holding a gold medal
medal=('<path d="M228 300l-14 46M260 300l14 46" stroke="#E04F4F" stroke-width="12" stroke-linecap="round"/>'
       '<circle cx="244" cy="356" r="30" fill="#F5B700" stroke="#E09A00" stroke-width="5"/>'+star(244,357,15,'#FFF3C4'))
F['levelup']=(armL+f'<path d="M292 284q34-8 46-48" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/>'
   +star(146,222,24,'#F5B700','#E09A00',3)+star(344,214,24,'#F5B700','#E09A00',3)
   +star(L,cy-2,20,'#F5B700',N,4)+star(R,cy-2,20,'#F5B700',N,4)+cheeks
   +f'<path d="M{cx-19} {cy+20}h38a19 19 0 0 1-38 0z" fill="{N}"/><path d="M{cx-9} {cy+33}q9 7 18 0" fill="#F28C8C"/>'+medal)
# Winter — red knitted scarf at the base of the cup, snowflakes
def flake(x,y,r):
    s=''
    for k in range(3):
        a=k*math.pi/3; dx,dy=r*math.cos(a),r*math.sin(a)
        s+=line(f'M{x-dx:.1f} {y-dy:.1f}L{x+dx:.1f} {y+dy:.1f}',4,'#9AD3E8')
    return s
scarf=('<path d="M168 300q76 30 156 -2l4 22q-82 34 -164 2z" fill="#D9363E"/>'
       '<path d="M176 306l6 20M196 312l5 20M218 316l4 20M242 318l2 20M266 316l0 20M290 312l-2 20M312 306l-3 20" stroke="#B82830" stroke-width="4"/>'
       '<path d="M292 316l20 52l26-8l-14-48z" fill="#D9363E"/><path d="M300 334l24-6M306 350l24-6" stroke="#FFF" stroke-width="5"/>')
F['winter']=eye(L,cy)+eye(R,cy)+cheeks+smile+scarf+flake(112,150,14)+flake(392,132,12)+flake(372,330,9)+flake(132,322,8)
# New Year — holding a red lantern
lantern=('<path d="M158 168L132 196" stroke="#B8860B" stroke-width="4"/>'
         '<ellipse cx="128" cy="236" rx="34" ry="38" fill="#E03C31"/><rect x="110" y="196" width="36" height="8" rx="3" fill="#F5B700"/><rect x="110" y="268" width="36" height="8" rx="3" fill="#F5B700"/>'
         '<path d="M128 200v72M112 208q-10 28 0 56M144 208q10 28 0 56" stroke="#B82830" stroke-width="3" fill="none"/>'
         '<path d="M122 276v26M128 276v30M134 276v26" stroke="#F5B700" stroke-width="3"/>')
F['newyear']=(f'<path d="M198 282q-42-40-40-112" stroke="{T}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="158" cy="166" r="15" fill="{T}"/>'+lantern
   +eye(L,cy)+eye(R,cy)+cheeks+smile+star(380,150,10,'#F5B700')+star(356,110,7,'#F5B700'))
for k,f in F.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><image href="icon-512.png" width="512" height="512"/>{f}</svg>'
    open(k+'.svg','w').write(svg); subprocess.run(['rsvg-convert','-w','512',k+'.svg','-o',k+'.png'],check=True)
