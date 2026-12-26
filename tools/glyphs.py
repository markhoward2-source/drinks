from navs import plus
def rot(s,n=4,off=0): return ''.join(f'<g transform="rotate({off+i*360/n} 36 36)">{s}</g>' for i in range(n))
def P(d,f='none',s='none',w=0,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" {x}/>'
# each glyph: (name, fn(accent,on,second)) drawn about 36,36
G={
'gatsby':[('Skyscraper',lambda a,o,s:P('M33 21H39V25H41.500V30.500H47V33H51V39H47V41.500H41.500V47H39V51H33V47H30.500V41.500H25V39H21V33H25V30.500H30.500V25H33Z',o)+P('M36 32L40 36L36 40L32 36Z',s)),
  ('Green light',lambda a,o,s:rot(P('M36 36L32.500 31L36 19L39.500 31Z',o))+f'<circle cx="36" cy="36" r="4.200" fill="{s}" stroke="{o}" stroke-width="1.200"/>'),
  ('Triple line',lambda a,o,s:P('M31 21V31H21M41 21V31H51M31 51V41H21M41 51V41H51',s=o,w=1.6)+P('M36 20V52M20 36H52',s=o,w=2.6))],
'dracula':[('Gothic points',lambda a,o,s:rot(P('M34.500 36V27C31 26 31 22 36 18C41 22 41 26 37.500 27V36Z',o))+P('M36 31L41 36L36 41L31 36Z',a,o,1.4)),
  ('Blood drop',lambda a,o,s:rot(P('M36 36L29.500 21Q36 25 42.500 21Z',o))+P('M36 30C39 34 40.500 35.500 40.500 37.500a4.500 4.500 0 0 1-9 0C31.500 35.500 33 34 36 30Z',a,o,1.2)),
  ('Fleur ends',lambda a,o,s:P('M36 22V50M22 36H50',s=o,w=2.4)+rot(P('M36 16C39 19 39 22 36 24C33 22 33 19 36 16ZM36 24C33 19 28 20 30 25C31 26 33 25 33 24C33 27 35 26 36 24C37 26 39 27 39 24C39 25 41 26 42 25C44 20 39 19 36 24Z',o)))],
'moby':[('Compass',lambda a,o,s:rot(P('M36 36L32 32L36 24Z',o),4,45)+rot(P('M36 16L40.500 31.500L36 36Z',o)+P('M36 16L31.500 31.500L36 36Z',a,o,.9))),
  ('Harpoons',lambda a,o,s:P('M36 22V50M22 36H50',s=o,w=2)+rot(P('M36 16L41 26L36 23L31 26Z',o))+f'<circle cx="36" cy="36" r="3.500" fill="{a}" stroke="{o}" stroke-width="1.600"/>'),
  ('Rope',lambda a,o,s:P('M36 22V50M22 36H50',s=o,w=7,x='stroke-linecap="round"')+P('M36 22V50M22 36H50',s=a,w=7,x='stroke-dasharray="1.4 3.6"')+f'<circle cx="36" cy="36" r="6" fill="{a}" stroke="{o}" stroke-width="2.400"/>')],
'austen':[('Four petals',lambda a,o,s:rot(P('M36 34C29 30 29 22 36 18C43 22 43 30 36 34Z',o))+f'<circle cx="36" cy="36" r="2.800" fill="{o}"/>'),
  ('Copperplate',lambda a,o,s:P('M36 23V49M23 36H49',s=o,w=1.6)+rot(P('M36 23C36 18 41 18 41 21.500C41 24 37.500 23.500 38.500 21.500M36 23C36 18 31 18 31 21.500C31 24 34.500 23.500 33.500 21.500',s=o,w=1.3,x='stroke-linecap="round"'))),
  ('Cross-stitch',lambda a,o,s:''.join(P(f'M{x-2.6} {y-2.6}l5.200 5.200M{x+2.6} {y-2.6}l-5.200 5.200',s=o,w=1.7,x='stroke-linecap="round"') for x,y in [(36,36)]+[(36+dx*k,36+dy*k) for k in (7,14) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))]))],
'hemingway':[('Typewriter',lambda a,o,s:P('M33 24H30V21H42V24H39V33H48V30H51V42H48V39H39V48H42V51H30V48H33V39H24V42H21V30H24V33H33Z',o)),
  ('Stencil',lambda a,o,s:rot(P('M32 20H40V30.500H32Z',o))+P('M32.500 32.500H39.500V39.500H32.500Z',o)),
  ('Sun',lambda a,o,s:P('M36 27V45M27 36H45',s=o,w=4.4)+rot(P('M36 16V23',s=o,w=1.8),4)+rot(P('M36 18V24',s=o,w=1.8),4,45)+rot(P('M36 19V23',s=o,w=1.4),8,22.5))],
}

PICK={'gatsby':(0,1.08),'dracula':(1,1.25),'moby':(1,1.05),'austen':(0,1.12),'hemingway':(1,1.1)}
def glyph(k,a,on,s,cy=36):
    i,sc=PICK[k]
    return f'<g transform="translate(36 {cy}) scale({sc}) translate(-36 -36)">{G[k][i][1](a,on,s)}</g>'
