import sys,json,shutil,re,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from navs import SETS,plus;from glyphs import glyph
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';NM=os.environ.get('FONTS',R+'tools/node_modules/@fontsource/')
def face(fam,pkg,w=400,style='normal'):
    f=f'{pkg}-latin-{w}-{style}.woff2'
    if not os.path.exists(R+f): shutil.copy(NM+pkg+'/files/'+f,R+f)  # npm i @fontsource/<name>
    return f,f'@font-face{{font-family:{fam};src:url({f}) format("woff2");font-weight:{w};font-style:{style};font-display:swap}}\n'
FELL=[('Fell','im-fell-english'),('Fell','im-fell-english',400,'italic')]
CORM=[('Corm','cormorant-garamond'),('Corm','cormorant-garamond',400,'italic'),('Corm','cormorant-garamond',700)]
T={
'dracula':dict(n='1',name='Carfax Abbey',label='Dracula',scheme='dark',bg='#0e0708',card='#1a0c0f',ink='#efe2d2',dim='#b49c8e',line='#4d2329',accent='#e0465a',on='#fff5ef',second='#c7a574',
 display='Cinzel,serif',body='Fell,serif',faces=[('Cinzel','cinzel',700)]+FELL,tabs=['The Crypt','Untasted'],scale='The Blood Scale',
 levels=[('Staked','Never again'),('Pale Shadow','Looks the part, doesn’t do it for me'),('Passing Guest','I enjoy it'),('Night Caller','A real favourite'),('Life’s Blood','The best there is')],
 quotes=['I have dined already, and I do not sup.','Listen to them, the children of the night. What music they make!','Welcome to my house! Enter freely and of your own will!'],
 css='''body{background:radial-gradient(120% 420px at 50% 0,#3d0b13,transparent) no-repeat,var(--bg)}
#list .card{border:1px solid var(--line);box-shadow:inset 0 0 0 4px var(--bg),inset 0 0 0 5px var(--line)}
#list .card::before,#list .card::after{display:none}
#list .card .ph,#list .card img{border-radius:50%/62% 62% 38% 38%;outline:0}'''),
'moby':dict(n='2',name='The Spouter-Inn',label='Moby-Dick',scheme='dark',bg='#081827',card='#0e2338',ink='#eef0e6',dim='#9cb2c2',line='#294761',accent='#dfa943',on='#14100a',second='#74bccd',
 display='Fell,serif',body='Fell,serif',faces=FELL,tabs=['The Hold','On the Horizon'],scale='The Mariner’s Scale',
 levels=[('Man Overboard','Never again'),('Becalmed','Looks the part, doesn’t do it for me'),('Fair Weather','I enjoy it'),('Shipmate','A real favourite'),('The White Whale','The best there is')],
 quotes=['Better sleep with a sober cannibal than a drunken Christian.','Call me Ishmael.','I love to sail forbidden seas, and land on barbarous coasts.'],
 css='''body{background:linear-gradient(#0d2845,transparent 420px) no-repeat,var(--bg)}
#list .card{border-top:3px double var(--gold);border-bottom:3px double var(--gold)}
#list .card::before,#list .card::after{display:none}
#list .card .ph,#list .card img{border-radius:50%}'''),
'austen':dict(n='4',name='Pemberley Parlour',label='Austen',scheme='light',bg='#f5f0e3',card='#fdfaf2',ink='#27322b',dim='#56625a',line='#c3cdbc',accent='#4d6b55',on='#fffdf6',second='#94495c',
 display='Corm,serif',body='Corm,serif',faces=CORM,tabs=['My Collection','To Be Tried'],scale='The Scale of Regard',
 levels=[('Insupportable','Never again'),('Tolerable','Looks the part, doesn’t do it for me'),('Pleasant Enough','I enjoy it'),('Very Agreeable','A real favourite'),('Most Ardently','The best there is')],
 quotes=['…too much of Mr. Weston’s good wine.','There is nothing like staying at home for real comfort.','It is a truth universally acknowledged…'],
 css='''h1{font-weight:700;letter-spacing:.02em}
#list .card{border:1px solid var(--gold);border-radius:16px;background:var(--card)}
#list .card::before,#list .card::after{display:none}
#list .card .ph,#list .card img{border-radius:50%}'''),
'hemingway':dict(n='5',name='The Finca Bar',label='Hemingway',scheme='light',bg='#eaddbd',card='#f4ead1',ink='#2b2118',dim='#5f4e38',line='#b9a57f',accent='#a23c22',on='#fff8e8',second='#245767',
 display='Elite,monospace',body='Elite,monospace',faces=[('Elite','special-elite')],tabs=['The Tab','Next Round'],scale='The Sun Scale',
 levels=[('No Good','Never again'),('Not Much','Looks the part, doesn’t do it for me'),('All Right','I enjoy it'),('A Fine One','A real favourite'),('True & Good','The best there is')],
 quotes=['This wine is too good for toast-drinking, my dear.','Isn’t it pretty to think so?','You can’t get away from yourself by moving from one place to another.'],
 css='''#list .card{border-bottom:2px dashed var(--dim)}
#list .card::before,#list .card::after{display:none}
#list .card .ph,#list .card img{border-radius:2px;transform:rotate(-3deg);outline:0}
#list .card.top{box-shadow:none!important;border:2px solid var(--gold)}'''),
}
CRESTS={
'dracula':'<path d="M2 14C6 6 9 9 10 12l2-5 2 5c1-3 4-6 8 2-3-2-4 0-5 2-2-2-3-1-5 3-2-4-3-5-5-3-1-2-2-4-5-2z" fill="currentColor" stroke="none"/>',
'moby':'<circle cx="12" cy="5" r="2.500"/><path d="M12 7.500V21M7 10h10M4 14c0 4 4 7 8 7s8-3 8-7M4 14l-2 2M4 14l2 2M20 14l-2 2M20 14l2 2"/>',
'austen':'<path d="M12 21V8M12 8c-4 0-6-2-6-5 4 0 6 2 6 5zM12 8c4 0 6-2 6-5-4 0-6 2-6 5zM12 15c-4 0-7-2-7-5 4 0 7 2 7 5zM12 15c4 0 7-2 7-5-4 0-7 2-7 5z"/>',
'hemingway':'<circle cx="12" cy="14" r="5" fill="currentColor" stroke="none"/><path d="M12 3v3M4 6l2.500 2.500M20 6l-2.500 2.500M1 14h3M20 14h3M2 20h20"/>'}
def build(keys):
    css='/* literary looks (generated) */\n';data={};files=[]
    for k in keys:
        t=T[k];S=SETS[t['n']]
        for f in t['faces']:
            fn,rule=face(*f)
            if fn not in files: files.append(fn);css+=rule
        sel=f':root[data-look={k}]'
        css+=f'{sel}{{--bg:{t["bg"]};--card:{t["card"]};--ink:{t["ink"]};--dim:{t["dim"]};--line:{t["line"]};--gold:{t["accent"]};--glow:{t["accent"]};--on:{t["on"]};--second:{t["second"]};--display:{t["display"]};--body:{t["body"]};color-scheme:{t["scheme"]}}}\n'
        chev="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23"+t['accent'][1:]+"' stroke-width='1.6'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E\")"
        css+=f'{sel} select{{background-image:{chev}}}\n'
        if t['scheme']=='light': css+=f'{sel} .ph{{text-shadow:none!important;box-shadow:none!important}}\n{sel} #list .card.top{{box-shadow:0 0 0 2px var(--gold)}}\n{sel} #list .card.top .meta{{font-weight:700}}\n'
        # scope each theme rule to its look
        for line in t['css'].split('\n'):
            m=re.match(r'^(.*?)(\{.*\})$',line)
            for part in re.findall(r'[^{}]+\{[^{}]*\}',line):
                s,body=part.split('{',1);css+=','.join(f'{sel} {x}' for x in s.split(','))+'{'+body+'\n'
        ic=lambda body,w=S['w']:f'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" style="color:var(--gold)" stroke-width="{w}">{body}</svg>'
        add='<svg viewBox="-2 -2 76 76" aria-hidden="true">'+S['add']('var(--gold)','var(--bg)','var(--on)').replace(plus('var(--on)',46 if k=='dracula' else 36),glyph(k,'var(--gold)','var(--on)','var(--on)',46 if k=='dracula' else 36))+'</svg>'
        data[k]=dict(name=t['name'],tabs=t['tabs'],scale=t['scale'],levels=t['levels'],quotes=t['quotes'],bg=t['bg'],crest=ic(CRESTS[k],1.2),
            nav=dict(browse=ic(S['menu']),compare=ic(S['value']),add=add,pour=ic(S['pour']),cog=ic(S['cog'])))
    open(R+'themes.css','w').write(css)
    js='''/* Literary looks: swaps the crest, names, quotes and bottom-bar icons. Gatsby is what the page ships with. */
const THEMES='''+json.dumps(data,ensure_ascii=False)+''';
const NAVIDS=['browse','compare','add','pour','cog'];
const GATSBY={levels:SCALE.slice(1).map(a=>a.slice()),quotes:QUOTES.slice(),nav:Object.fromEntries(NAVIDS.map(i=>[i,$(i).querySelector('svg').outerHTML]))};
function applyTheme(n){
  const t=THEMES[n];
  SCALE.slice(1).forEach((a,i)=>{[a[0],a[1]]=t?t.levels[i]:GATSBY.levels[i];a[2]=GATSBY.levels[i][2]});
  $('crest').innerHTML=t?t.crest:'';
  document.querySelector('header h1').textContent=t?t.name:'West Egg Cellar';
  $('scalename').textContent=t?t.scale:'The Gatsby Scale';
  wantLabel=t?t.tabs[1]:'Want to try';
  document.querySelector('#shelf [data-shelf=had]').textContent=t?t.tabs[0]:'My drinks';
  for(const i of NAVIDS)$(i).querySelector('svg').outerHTML=t?t.nav[i]:GATSBY.nav[i];
  setQuotes(t?t.quotes:GATSBY.quotes);
  document.querySelector('meta[name=theme-color]').content=t?t.bg:n==='ivory'?'#f6f0e1':'#0d0f12';
  render();
}
applyTheme(document.documentElement.dataset.look);
'''
    open(R+'themes.js','w').write(js)
    # page plumbing
    h=open(R+'index.html').read()
    looks=['noir','ivory']+keys
    h=re.sub(r'(?:const l=localStorage\.getItem\(\x27drinks-look\x27\);)*document\.documentElement\.dataset\.look=.*?;(?=document\.documentElement\.dataset\.layout)',
        "const l=localStorage.getItem('drinks-look');document.documentElement.dataset.look="+json.dumps(looks,separators=(',',':'))+".includes(l)?l:'noir';",h,1)
    buttons=''.join(f'<button type="button" data-look="{k}">{v}</button>' for k,v in [('noir','Gatsby Noir'),('ivory','Gatsby Ivory')]+[(k,T[k]['label']) for k in keys])
    h=re.sub(r'<div class="seg" id="looks">.*?</div>',lambda m:f'<div class="seg" id="looks">{buttons}</div>',h,1,re.S)
    open(R+'index.html','w').write(h)
    w=open(R+'sw.js').read()
    for f in ['themes.css','themes.js']+files:
        if f'{f}' not in w: w=re.sub(r'(const FILES=\[)',lambda m:m[1]+f'"{f}", ',w,1)
    open(R+'sw.js','w').write(w)
if __name__=='__main__': build(sys.argv[1:] or list(T))
