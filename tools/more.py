"""Six modern-novel themes. Their books are in copyright, so the header lines are our own words, not quotations
(a leading ~ tells the app to show them without quote marks). Icons are original motifs: no logos or cover art."""
def P(d,x=''): return f'<path d="{d}" {x}/>'
def C(x,y,r,x2=''): return f'<circle cx="{x}" cy="{y}" r="{r}" {x2}/>'
def plus(c,s=10,w=4): return f'<path d="M36 {36-s}V{36+s}M{36-s} 36H{36+s}" stroke="{c}" stroke-width="{w}" fill="none"/>'
MEAN=['Never again','Looks the part, doesn’t do it for me','I enjoy it','A real favourite','The best there is']
def lv(*n): return list(zip(n,MEAN))
def faces(*f): return list(f)
def card(rule,pic): return f'#list .card{{{rule}}}\n#list .card::before,#list .card::after{{display:none}}\n#list .card .ph,#list .card img{{{pic};outline:0}}'
SANS=[('Work','work-sans'),('Work','work-sans',700)]
MINCHO=[('Mincho','zen-old-mincho'),('Mincho','zen-old-mincho',700)]
FELL=[('Fell','im-fell-english'),('Fell','im-fell-english',400,'italic')]
T={
'bond':dict(n='6',name='The Royale Bar',label='James Bond',scheme='dark',bg='#0a0a0d',card='#16161c',ink='#f2efe8',dim='#a9a6a0',line='#35353f',accent='#d6b15c',on='#12100a',second='#b8303e',
 display='Bodoni,serif',body='Work,sans-serif',faces=[('Bodoni','bodoni-moda',700)]+SANS,scale='The Licence Scale',levels=lv('Burned','Cover Story','Field Agent','Double-O','Eyes Only'),
 quotes=['~Cold glass. Steady hand. No witnesses.','~The house always wins. Order well anyway.','~Black tie optional. Good gin is not.'],
 css='body{background:radial-gradient(90% 380px at 50% 0,#23232d,transparent) no-repeat,var(--bg)}\n'+card('border:1px solid var(--line);border-left:3px solid var(--gold)','border-radius:50%')),
'murakami':dict(n='7',name='Peter Cat',label='Murakami',scheme='dark',bg='#101a33',card='#17244a',ink='#eef0fa',dim='#a9b3d4',line='#31427a',accent='#f0c75e',on='#141a2c',second='#e2797f',
 display='Mincho,serif',body='Mincho,serif',faces=MINCHO,scale='The Moon Scale',levels=lv('Dry Well','Passing Train','Quiet Night','Old Record','Second Moon'),
 quotes=['~The record ends. Nobody gets up to turn it.','~Somewhere a cat has found the good chair.','~Two moons tonight. Pour accordingly.'],
 css='body{background:linear-gradient(#1c2b57,transparent 420px) no-repeat,var(--bg)}\n'+card('border:1px solid var(--line);border-radius:10px;background:var(--card)','border-radius:50%')),
'meridian':dict(n='8',name='The Cantina',label='Blood Meridian',scheme='dark',bg='#190c07',card='#26140b',ink='#eeddc1',dim='#bd9f80',line='#54301c',accent='#dd5a2e',on='#fff3e2',second='#caa25a',
 display='Alfa,serif',body='Fell,serif',faces=[('Alfa','alfa-slab-one')]+FELL,scale='The Desert Scale',levels=lv('Bone Dry','Mirage','Camp Fire','Trail Partner','High Noon'),
 quotes=['~Dust in the throat and ninety miles to water.','~The sun sets red. The bottle does the rest.','~No sign, no map, one lamp burning.'],
 css='body{background:linear-gradient(#6b1f0e,#3a1409 150px,transparent 420px) no-repeat,var(--bg)}\n'+card('border-top:1px solid var(--gold);border-bottom:4px solid var(--line);border-radius:2px','border-radius:2px')),
'orwell':dict(n='9',name='The Chestnut Tree',label='1984',scheme='light',bg='#d9d7d0',card='#e9e7e0',ink='#151515',dim='#474540',line='#94918a',accent='#a8131a',on='#ffffff',second='#3d4a52',
 display='Oswald,sans-serif',body='Oswald,sans-serif',faces=[('Oswald','oswald'),('Oswald','oswald',700)],scale='The Ministry Rating',levels=lv('Unperson','Doublethink','Rationed','Party Favourite','Plusgood'),
 quotes=['~Ration noted. Enjoyment not yet prohibited.','~Your preference has been recorded.','~The clocks are wrong. The glass is not.'],
 css=card('border:2px solid var(--ink);border-radius:0','border-radius:0')),
'lot49':dict(n='10',name='The Scope',label='Lot 49',scheme='light',bg='#f3e7c3',card='#fbf3d9',ink='#2a1c3c',dim='#5b4c6c',line='#c8b074',accent='#76298a',on='#fffaf0',second='#c65312',
 display='Righteous,sans-serif',body='Work,sans-serif',faces=[('Righteous','righteous')]+SANS,scale='The Trystero Scale',levels=lv('Return to Sender','Static','Postmarked','First Class','Revelation'),
 quotes=['~Every label might be a message. Read closely.','~No postmark, no sender, good pour.','~It may be a conspiracy. It may be happy hour.'],
 css='body{background:repeating-radial-gradient(circle at 50% -40px,transparent 0 34px,rgba(198,83,18,.13) 34px 46px) no-repeat,var(--bg);background-size:100% 420px}\n'+card('border:2px dotted var(--gold);border-radius:4px;background:var(--card)','border-radius:2px')),
'noise':dict(n='11',name='Aisle Nine',label='White Noise',scheme='light',bg='#f3f6f5',card='#ffffff',ink='#16201f',dim='#505c5a',line='#c9d4d1',accent='#0d6d62',on='#ffffff',second='#c22f5c',
 display='Archivo,sans-serif',body='Work,sans-serif',faces=[('Archivo','archivo-black')]+SANS,scale='The Consumer Index',levels=lv('Recalled','Generic Brand','In the Trolley','Top Shelf','Pure Signal'),
 quotes=['~Aisle nine. Everything hums.','~Brand name or generic? Taste before deciding.','~The radio says stay indoors. Fine by me.'],
 css=card('border:1px solid var(--line);border-top:4px solid var(--gold);border-radius:6px;background:var(--card)','border-radius:6px')),
'melway':dict(n='12',name='The Hook Turn',label='Melways',scheme='light',bg='#f3edd6',card='#fffaea',ink='#1c2420',dim='#525a52',line='#c3bd9c',accent='#c22a1c',on='#ffffff',second='#1b6a9a',
 display='Overpass,sans-serif',body='Work,sans-serif',faces=[('Overpass','overpass',800)]+SANS,scale='The Road Rating',levels=lv('Dead End','Detour','Through Road','Main Road','Freeway'),
 quotes=['~Map 43, square F7. Meet you there.','~Someone else can navigate. You pour.','~Indicate early. Sip slowly.'],
 css='body{background:repeating-linear-gradient(90deg,transparent 0 59px,rgba(27,106,154,.16) 59px 60px),repeating-linear-gradient(transparent 0 59px,rgba(27,106,154,.16) 59px 60px),var(--bg);background-size:100% 420px;background-repeat:no-repeat}\n'+card('border:1px solid var(--line);border-left:7px solid #e9a21b;border-radius:4px;background:var(--card)','border-radius:4px')),
'lola':dict(n='13',name='The Orange Van',label='Lola in the Mirror',scheme='dark',bg='#12171b',card='#1b2329',ink='#f1e9da',dim='#aab4b6',line='#35474f',accent='#f08a35',on='#1a0e04',second='#9ccbd4',
 display='Caveat,cursive',body='Work,sans-serif',faces=[('Caveat','caveat',700)]+SANS,scale='The Mirror Scale',levels=lv('Cracked','Smudged','Clear Enough','Bright Glass','Masterpiece'),
 quotes=['~River down there. Ink up here. Glass in hand.','~Look again. The mirror has time.','~Four flat tyres and nowhere better to be.'],
 css='body{background:radial-gradient(90% 400px at 50% 0,#24404a,transparent) no-repeat,var(--bg)}\n'+card('border:1.5px solid var(--line);border-radius:18px 4px 18px 4px;background:var(--card)','border-radius:50%/50%')),
}
CRESTS={
 'melway':P('M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2zM8 3v16M16 5v16')+P('M4 15c5 0 3-6 9-6 3 0 3 3 7 2'),
 'lola':'<ellipse cx="12" cy="10" rx="7" ry="9"/><path d="M12 19v3M7 22h10M9 7q1-3 4-3"/>',
 'bond':P('M3 7l9 4 9-4v10l-9-4-9 4z')+C(12,12,2,'fill="currentColor"'),
 'murakami':P('M10 4a8 8 0 1 0 8 12 6.500 6.500 0 0 1-8-12z')+C(18,6,2.5,'fill="currentColor"'),
 'meridian':P('M5 15a7 7 0 0 1 14 0z','fill="currentColor"')+P('M1 15h22M4 19h5l2-2h3l2 2h4'),
 'orwell':P('M1 12c3-5 7-7 11-7s8 2 11 7c-3 5-7 7-11 7S4 17 1 12z')+C(12,12,4)+C(12,12,1.5,'fill="currentColor"'),
 'lot49':P('M2 8v6M2 11h13l6-5v10l-6-5M23 8l-3 3 3 3z')+C(9,14,3),
 'noise':P('M3 6v12M6 6v12M10 6v12M12 6v12M16 6v12M19 6v12M21 6v12'),
}
def S(menu,value,pour,cog,add,w=1.4): return dict(w=w,menu=menu,value=value,pour=pour,cog=cog,add=add)
STAR=lambda n,r0,r1:'M'+'L'.join(f'{36+(r1 if i%2==0 else r0)*__import__("math").cos(i*3.14159/n):.1f} {36+(r1 if i%2==0 else r0)*__import__("math").sin(i*3.14159/n):.1f}' for i in range(2*n))+'Z'
SETS={
 '6':S(P('M6 3h12v18H6zM12 8c2 3 4 3 3 5s-3 1-3 0c0 1-2 2-3 0s1-2 3-5zM12 13v4'),C(12,12,9)+C(12,12,5)+P('M12 3v4M12 17v4M3 12h4M17 12h4'),P('M4 5h16l-8 9zM12 14v7M8 21h8M14 8l5-6'),C(12,12,9)+C(12,12,2)+P('M12 3v18M3 12h18M6 6l12 12M18 6L6 18'),
   lambda a,bg,on:C(36,36,33,f'fill="{a}"')+C(36,36,29,f'fill="none" stroke="{on}" stroke-width="5" stroke-dasharray="9 9"')+C(36,36,19,f'fill="{a}" stroke="{on}" stroke-width="1.5"')+plus(on,9)),
 '7':S(P('M3 4h15v16H3z')+P('M18 6a6 6 0 0 1 0 12')+C(10,12,2),C(12,12,9)+P('M10 10h4v4h-4z'),P('M7 3h10l-1.500 18h-7zM8 11h8M10 14h3v3h-3z'),C(12,12,9)+C(12,12,3)+C(12,12,.8),
   lambda a,bg,on:C(36,36,34,f'fill="{bg}" stroke="{a}" stroke-width="3"')+C(36,36,27,f'fill="none" stroke="{a}" stroke-width="1"')+C(36,36,22,f'fill="none" stroke="{a}" stroke-width="1"')+C(36,36,16,f'fill="{a}"')+plus(on,8)),
 '8':S(P('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14'),P('M8 8c-6 6-6 13 4 13s10-7 4-13zM9 8l-1-4 4 2 4-2-1 4zM8 8h8'),C(12,14,7)+P('M10 7V3h4v4M5 14H3M19 14h2'),C(12,12,3)+P('M12 2v7M12 15v7M2 12h7M15 12h7M5 5l5 5M14 14l5 5M19 5l-5 5M10 14l-5 5'),
   lambda a,bg,on:P(STAR(12,28,35),f'fill="{a}"')+C(36,36,21,f'fill="{a}" stroke="{on}" stroke-width="1.5"')+plus(on,10,5)),
 '9':S(P('M3 7V4h7l2 3h9v13H3zM7 12h10M7 16h7'),P('M3 6h18v12H3zM15 6v2M15 11v2M15 16v2M6 10h6M6 14h6'),P('M6 5h12l-2 16H8zM7 13h10'),P('M12 2l9 5v10l-9 5-9-5V7z')+C(12,12,3.5),
   lambda a,bg,on:P('M4 4h64v64H4z',f'fill="{a}" stroke="{on}" stroke-width="2"')+P('M10 10h52v52H10z',f'fill="none" stroke="{on}" stroke-width="1"')+plus(on,16,9),w=1.6),
 '10':S(P('M2 6h20v13H2zM2 6l10 8 10-8'),P('M5 3q2 2 3.500 0t3.500 0t3.500 0t3.500 0v18q-2-2-3.500 0t-3.500 0t-3.500 0t-3.500 0zM9 9h6v6H9z'),P('M7 3h10l-3 13h-4zM12 16v5M8 21h8'),C(12,12,9)+C(12,12,5)+P('M5 9h14M5 15h14'),
   lambda a,bg,on:P('M6 6h60v60H6z',f'fill="{a}" stroke="{bg}" stroke-width="7" stroke-dasharray="0 10" stroke-linecap="round"')+P('M15 15h42v42H15z',f'fill="none" stroke="{on}" stroke-width="1.5"')+plus(on,13,7)),
 '11':S(P('M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM8 8h8M8 12h8M8 16h5'),P('M3 3h9l9 9-9 9-9-9z')+C(7.5,7.5,1.5),P('M6 6h12l-2 15H8zM6 6l1-3h10l1 3M8 11h8M8 15h8'),C(12,12,9)+P('M12 3v6M7 12q2.500-4 5 0t5 0'),
   lambda a,bg,on:C(36,36,34,f'fill="{a}"')+C(36,36,29,f'fill="none" stroke="{on}" stroke-width="1.5" stroke-dasharray="2 4"')+plus(on,14,8),w=1.6),
 '12':S(P('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14'),P('M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18'),P('M6 4h12l-1.500 17h-9zM6.500 9h11'),C(12,12,9)+C(12,12,2)+P('M12 3v7M4.500 16.500l6-3.500M19.500 16.500l-6-3.500'),
   lambda a,bg,on:P('M36 3L68 17V40Q62 62 36 70Q10 62 4 40V17Z',f'fill="{a}"')+P('M36 10L61 21V39Q56 55 36 63Q16 55 11 39V21Z',f'fill="none" stroke="{on}" stroke-width="2"')+plus(on,12,7),w=1.6),
 '13':S(P('M5 3h13a1 1 0 0 1 1 1v17H6a2 2 0 0 1-2-2V4zM4 19a2 2 0 0 1 2-2h13M8 8q4-4 7 0t-4 5'),P('M9 3h6v4H9zM7 7h10l2 5v9H5v-9zM8 15h8'),P('M5 8h12v13H5zM17 11h2a3 3 0 0 1 0 6h-2M8 3q-2 2 0 3M13 3q-2 2 0 3'),'<ellipse cx="12" cy="11" rx="7" ry="9"/>'+P('M8 22h8M12 20v2M9 8q1-3 4-3'),
   lambda a,bg,on:f'<ellipse cx="36" cy="36" rx="30" ry="34" fill="{a}"/><ellipse cx="36" cy="36" rx="24" ry="28" fill="none" stroke="{on}" stroke-width="2"/>'+P('M22 26q3-11 13-13',f'fill="none" stroke="{on}" stroke-width="2.5" stroke-linecap="round" opacity=".6"')+plus(on,11,6)),

}
