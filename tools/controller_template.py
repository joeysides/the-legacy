"""Draws the Drive Team controller layout template.
Usage: python3 controller_template.py print|dark|light OUT.svg
  print: black lines on white (the download)
  dark/light: transparent background, team-blue lines (shown on the site)"""
import sys
THEME, OUT = sys.argv[1], sys.argv[2]
C = {
 'print': dict(bg='#ffffff', line='#000000', text='#000000', sub='#333333', muted='#8A8A8A', acc='#00078F', inner='#f2f2f2', fill='#ffffff'),
 'dark':  dict(bg=None, line='#4d5bff', text='#e6e6e6', sub='#c8c8c8', muted='#4d5bff', acc='#8a94ff', inner='rgba(77,91,255,0.14)', fill='none'),
 'light': dict(bg=None, line='#00078F', text='#111111', sub='#333333', muted='#00078F', acc='#4d5bff', inner='rgba(0,7,143,0.08)', fill='none'),
}[THEME]
W, H, DX = 1180, 690, 45
o = []; a = o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Roboto, Helvetica, Arial, sans-serif" fill="{C["text"]}">')
if C['bg']: a(f'<rect width="{W}" height="{H}" fill="{C["bg"]}"/>')
a('<text x="40" y="52" font-size="26" font-weight="700">Controller Layout</text>')
a(f'<text x="40" y="88" font-size="16" fill="{C["sub"]}">Controller (driver / operator): <tspan fill="{C["muted"]}">______________________</tspan>     Season: <tspan fill="{C["muted"]}">____________</tspan></text>')
a(f'<rect x="{W-100}" y="34" width="60" height="6" fill="{C["line"] if THEME!="print" else "#00078F"}"/>')
g = f'stroke="{C["line"]}" stroke-width="3" fill="{C["fill"]}"'
a(f'<g transform="translate({DX},40)">')
a(f'<rect x="330" y="164" width="80" height="40" rx="12" {g}/><rect x="690" y="164" width="80" height="40" rx="12" {g}/>')
a('<text x="370" y="190" font-size="16" text-anchor="middle" font-weight="700">LT</text><text x="730" y="190" font-size="16" text-anchor="middle" font-weight="700">RT</text>')
a(f'<rect x="300" y="206" width="150" height="30" rx="14" {g}/><rect x="650" y="206" width="150" height="30" rx="14" {g}/>')
a('<text x="375" y="227" font-size="15" text-anchor="middle" font-weight="700">LB</text><text x="725" y="227" font-size="15" text-anchor="middle" font-weight="700">RB</text>')
a(f'<path d="M 380 240 C 330 240 296 262 282 304 L 216 516 C 200 570 228 612 276 612 C 308 612 328 592 348 560 L 388 500 L 712 500 L 752 560 C 772 592 792 612 824 612 C 872 612 900 570 884 516 L 818 304 C 804 262 770 240 720 240 Z" {g}/>')
def stick(x, y, lab):
    a(f'<circle cx="{x}" cy="{y}" r="40" {g}/><circle cx="{x}" cy="{y}" r="27" fill="{C["inner"]}" stroke="{C["line"]}" stroke-width="2"/>')
    a(f'<text x="{x}" y="{y+5}" font-size="14" text-anchor="middle" font-weight="700">{lab}</text>')
stick(400, 330, 'LS'); stick(630, 430, 'RS')
cx, cy = 470, 430
a(f'<path d="M {cx-12} {cy-40} h24 v28 h28 v24 h-28 v28 h-24 v-28 h-28 v-24 h28 Z" {g}/>')
for t, dx, dy in [('▲',0,-24),('▼',0,30),('◀',-30,5),('▶',30,5)]:
    a(f'<text x="{cx+dx}" y="{cy+dy}" font-size="11" text-anchor="middle">{t}</text>')
for t, x, y in [('Y',705,292),('X',667,330),('B',743,330),('A',705,368)]:
    a(f'<circle cx="{x}" cy="{y}" r="17" {g}/><text x="{x}" y="{y+6}" font-size="17" text-anchor="middle" font-weight="700">{t}</text>')
a(f'<rect x="496" y="320" width="30" height="20" rx="10" {g}/><rect x="574" y="320" width="30" height="20" rx="10" {g}/>')
a(f'<circle cx="550" cy="282" r="18" stroke="{C["line"]}" stroke-width="3" fill="{C["inner"]}"/>')
a('</g>')
LX0, LX1, RX0, RX1 = 40, 230, W-230, W-40
def P(x, y): return (x+DX, y+40)
def callout(side, y, label, pts):
    pts = [P(*p) for p in pts]
    x0 = LX0 if side == 'L' else RX0
    a(f'<text x="{x0}" y="{y}" font-size="15" font-weight="700">{label}</text>')
    a(f'<line x1="{x0}" y1="{y+24}" x2="{x0+190}" y2="{y+24}" stroke="{C["muted"]}" stroke-width="1.5"/>')
    start = [(LX1, y+24), (LX1+12, y+24)] if side == 'L' else [(RX0, y+24), (RX0-12, y+24)]
    pts = start + pts
    a('<polyline points="' + ' '.join(f'{x},{yy}' for x, yy in pts) + f'" fill="none" stroke="{C["acc"]}" stroke-width="1.5"/>')
    x, yy = pts[-1]; a(f'<circle cx="{x}" cy="{yy}" r="3.5" fill="{C["acc"]}"/>')
L = [(140,'LT (left trigger)',[(345,184)]),(195,'LB (left bumper)',[(318,221)]),(260,'Left stick',[(372,318)]),
     (315,'Left stick press (L3)',[(388,345)]),(390,'D-pad up',[(470,396)]),(445,'D-pad left',[(446,430)]),
     (500,'D-pad down',[(470,466)]),(555,'D-pad right',[(420,490),(508,490),(508,437)])]
R = [(140,'RT (right trigger)',[(755,184)]),(195,'RB (right bumper)',[(782,221)]),(260,'Y',[(718,282)]),(315,'B',[(758,330)]),
     (370,'X',[(667,350)]),(425,'A',[(718,380)]),(490,'Right stick',[(652,415)]),(545,'Right stick press (R3)',[(636,447)])]
for y, l, p in L: callout('L', y, l, p)
for y, l, p in R: callout('R', y, l, p)
for x, lab, tx in [(480,'View',511),(625,'Menu',589)]:
    a(f'<text x="{x}" y="140" font-size="15" font-weight="700">{lab}</text>')
    a(f'<line x1="{x}" y1="164" x2="{x+100}" y2="164" stroke="{C["muted"]}" stroke-width="1.5"/>')
    a(f'<polyline points="{x+50},164 {tx+DX},360" fill="none" stroke="{C["acc"]}" stroke-width="1.5"/><circle cx="{tx+DX}" cy="360" r="3.5" fill="{C["acc"]}"/>')
a(f'<text x="{W-40}" y="682" font-size="11" fill="#8A8A8A" text-anchor="end">FRC Team 4329 · The Legacy</text>')
a('</svg>')
open(OUT, 'w').write('\n'.join(o))
