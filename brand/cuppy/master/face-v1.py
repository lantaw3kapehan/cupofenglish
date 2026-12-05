import sys,subprocess
def face(kind):
    cx,cy=258,250; e='#2F2752'
    eyes=f'<ellipse cx="{cx-22}" cy="{cy-1}" rx="8" ry="10.5" fill="{e}"/><ellipse cx="{cx+26}" cy="{cy-1}" rx="8" ry="10.5" fill="{e}"/><circle cx="{cx-20}" cy="{cy-5}" r="2.4" fill="#FFF"/><circle cx="{cx+28}" cy="{cy-5}" r="2.4" fill="#FFF"/>'
    if kind=='cheer': eyes=f'<path d="M{cx-36} {cy}q12-16 24 0M{cx+12} {cy}q12-16 24 0" stroke="#2F2752" stroke-width="6" fill="none" stroke-linecap="round"/>'
    mouth={'happy':f'<path d="M{cx-14} {cy+20}q14 14 28 0" stroke="#2F2752" stroke-width="6" fill="none" stroke-linecap="round"/>',
           'cheer':f'<path d="M{cx-16} {cy+16}h32a16 16 0 0 1-32 0z" fill="#2F2752"/><path d="M{cx-8} {cy+26}q8 6 16 0" fill="#F28C8C"/>',
           'think':f'<path d="M{cx-8} {cy+24}h16" stroke="#2F2752" stroke-width="6" stroke-linecap="round"/>',
           'again':f'<path d="M{cx-12} {cy+22}q12 9 24 0" stroke="#2F2752" stroke-width="6" fill="none" stroke-linecap="round"/>'}[kind]
    cheeks=f'<ellipse cx="{cx-44}" cy="{cy+16}" rx="10" ry="6" fill="#F6A5A5" opacity=".85"/><ellipse cx="{cx+44}" cy="{cy+16}" rx="10" ry="6" fill="#F6A5A5" opacity=".85"/>'
    extra=''
    if kind=='cheer': extra='<path d="M200 300q-40-10-52-60M318 290q40-20 46-70" stroke="#00A3AD" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M140 196l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#F5B700"/><path d="M372 180l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#F5B700"/>'
    if kind=='think': extra='<text x="330" y="150" font-family="Fredoka One, sans-serif" font-size="70" fill="#00707A">?</text>'
    if kind=='again': extra='<path d="M262 108c-10-14-32-4-22 14l22 18 22-18c10-18-12-28-22-14z" fill="#F28C8C"/>'
    return eyes+cheeks+mouth+extra
if __name__=='__main__':
    k=sys.argv[1]
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" viewBox="0 0 512 512"><image href="icon-512.png" x="0" y="0" width="512" height="512"/>{face(k)}</svg>'
    open(k+'.svg','w').write(svg); subprocess.run(['rsvg-convert','-w','512',k+'.svg','-o',k+'.png'])
