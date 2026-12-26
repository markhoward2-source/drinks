"""Does every look match the blueprint?  python3 tools/check.py   (needs: pip install playwright)
Measures each look on a 360 x 740 screen with sample drinks. Any line printed under a look is a miss."""
import functools,http.server,os,re,sys,threading
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# name: selector, then the expected [top, width, height] in px (None = free to vary)
SPEC={
 'header':('header',[10,332,None]),
 'app name':('#owner',[None,332,14]),
 'emblem':('#crest svg, header .fan',[None,None,None]),
 'title':('header h1',[84,332,36]),
 'divider':('header .rule',[124,230,8]),
 'quote':('#quote',[140,320,54]),
 'tabs bar':('#bar',[None,332,46]),
 'tab':('#shelf button',[None,None,46]),
 'card':('#list .card',[None,332,84]),
 'card picture':('#list .card .ph',[None,None,None]),
 'bottom bar':('nav',[671,360,69]),
 'bottom icon':('nav button svg',[690,28,28]),
 'bottom label':('nav button span',[722,None,10]),
 'add button':('#add svg',[660,72,72]),
}
LEDGER={'row':('#list .entry',[None,332,54]),'group heading':('#list h3',[None,332,None])}
MEASURE="""s=>{const e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length);if(!e)return null;
 return [Math.round(e.getBoundingClientRect().top),e.offsetWidth??Math.round(e.getBoundingClientRect().width),e.offsetHeight??Math.round(e.getBoundingClientRect().height)]}"""
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=ROOT))
threading.Thread(target=srv.serve_forever,daemon=True).start()
looks=re.findall(r'data-look="(\w+)"',open(ROOT+'/index.html').read())
bad=0
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce')
    errors=[];g.on('pageerror',lambda x:errors.append(str(x)))
    g.goto(f'http://127.0.0.1:{srv.server_port}/');g.wait_for_selector('#add:enabled')
    for brand,level in (('Bundaberg','The Green Light, Often'),('Corona','Old Sport, Often')):
        g.click('#add');g.fill('#brand',brand);g.click(f'[aria-label="{level}"]');g.click('#save');g.wait_for_selector('#dlg',state='hidden')
    g.evaluate('unsaved(0);nudge()')
    for k in looks:
        misses=[]
        for layout,spec in (('marquee',SPEC),('ledger',LEDGER)):
            g.evaluate(f"look('{k}');layout('{layout}');render()");g.wait_for_timeout(250)
            g.evaluate("setQuotes([QUOTES.reduce((a,b)=>a.length>b.length?a:b)])")  # the longest quote must fit
            g.evaluate('document.fonts.ready')
            for name,(sel,want) in spec.items():
                got=g.evaluate(MEASURE,sel)
                if got is None: misses.append(f'{name}: missing');continue
                for label,w,v in zip(('top','width','height'),want,got):
                    if w is not None and abs(w-v)>1: misses.append(f'{name}: {label} {v}, blueprint {w}')
                if name=='emblem' and abs(got[0]+got[2]-78)>1: misses.append(f'emblem: bottom edge {got[0]+got[2]}, blueprint 78')
            if layout=='marquee' and g.evaluate("[...document.querySelectorAll('#shelf button,nav button span')].map(e=>e.textContent.trim()).join()")!='My drinks,Want to try,Learn,Menu,Value,Pour,Settings': misses.append('labels: tabs and bottom bar must read the same in every theme')
            if layout=='marquee' and g.evaluate("(h=>h.scrollWidth>h.clientWidth)(document.querySelector('header h1'))"): misses.append('title: theme name is too wide')
            if layout=='marquee' and g.evaluate("(q=>q.scrollHeight>q.clientHeight+1)(document.getElementById('quote'))"): misses.append('quote: longest one is cut off (3 lines at most)')
        g.evaluate(f"look('{k}');layout('marquee')")
        for part in g.evaluate("['line','pour','empty','seal','frame'].filter(n=>!ART[family()]?.[n])"): misses.append(f'drawings: ART has no {part} for this theme')
        boxes=g.evaluate('''()=>{pour();const a=[$('glass').clientWidth||Math.round($('glass').getBoundingClientRect().width),parseInt(getComputedStyle($('glass')).height)];$('pourbox').close();
          stamp();const s=document.querySelector('.stamp');const b=[s.offsetWidth,s.offsetHeight];s.remove();return {pour:a,seal:b}}''')
        if g.evaluate("(()=>{pour();const p=art().pour,b=document.getElementById('floor');const bad=!b||+b.getAttribute('y')+ +b.getAttribute('height')>p.bottom;document.getElementById('pourbox').close();return bad})()"): misses.append('pour: the stream can fall below the bottom of the vessel')
        if not g.evaluate("!!EGGS[family()]"): misses.append('Easter egg: EGGS has nothing for this theme')
        for n,w in (('pour',[150,170]),('seal',[96,96])):
            if boxes[n]!=w: misses.append(f'{n}: box {boxes[n]}, blueprint {w}')
        print(k,'OK' if not misses else '');bad+=len(misses)
        for m in misses: print('   ',m)
    if errors: print('page errors',errors);bad+=1
    b.close()
srv.shutdown();sys.exit(1 if bad else 0)
