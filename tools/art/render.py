import base64,pathlib,sys
from playwright.sync_api import sync_playwright
here=pathlib.Path(__file__).parent;out=here.parent.parent/'art';out.mkdir(exist_ok=True)
src=''.join((here/f).read_text() for f in ('kit.js','heroes.js','games_art.js'))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    g.set_content('<canvas></canvas>');g.add_script_tag(content=src)
    names=g.evaluate("[...Object.keys(HERO),...Object.keys(FIG).map(k=>'fig-'+k)]")
    for n in names:
        url=g.evaluate("""n=>{const fig=n.startsWith('fig-')&&FIG[n.slice(4)];const[x,y,w,h]=fig?fig.slice(0,4):[0,0,400,300];const s=fig?2.4:2.4;
          const cv=document.createElement('canvas');cv.width=w*s;cv.height=h*s;const c=cv.getContext('2d');c.scale(s,s);c.translate(-x,-y);seed=11;
          (fig?fig[4]:HERO[n])(c);return cv.toDataURL('image/webp',.86)}""",n)
        (out/f'{n}.webp').write_bytes(base64.b64decode(url.split(',')[1]))
    print(errs,{f.name:f.stat().st_size//1024 for f in out.iterdir()})
    b.close()
from PIL import Image,ImageDraw
bg={'gatsby':'#0e0f13','champagne':'#f6f0e0','dracula':'#0e0708','moby':'#081827','austen':'#f5f0e3','hemingway':'#eaddbd','bond':'#0a0a0d','murakami':'#101a33','meridian':'#190c07','orwell':'#d9d7d0','lot49':'#f3e7c3','noise':'#f3f6f5'}
sheet=Image.new('RGB',(1600,900),'#777')
for i,(n,col) in enumerate(bg.items()):
    tile=Image.new('RGBA',(400,300),col);im=Image.open(out/f'{n}.webp').convert('RGBA').resize((400,300));tile.alpha_composite(im);sheet.paste(tile.convert('RGB'),(i%4*400,i//4*300))
sheet.save('/tmp/heroes.png')
figs=sorted(out.glob('fig-*.webp'));cols=8;s2=Image.new('RGB',(1600,200*((len(figs)+7)//8)),'#6a7a80')
for i,f in enumerate(figs):
    im=Image.open(f).convert('RGBA');im.thumbnail((200,200));s2.paste(im,(i%8*200,i//8*200),im)
s2.save('/tmp/figs.png')
