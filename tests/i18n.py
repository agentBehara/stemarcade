import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio, json
from playwright.async_api import async_playwright
from seed import SEED
URL='file://'+WEB+'/index.html'
PATCH="""
(()=>{ const orig=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(t,...a){ const r=orig.call(this,t,...a);
  if(t instanceof AudioDestinationNode){ const c=t.context; if(!c.__an){ c.__an=c.createAnalyser(); c.__an.fftSize=2048; window.__an=c.__an; } orig.call(this,c.__an); }
  return r; }; })();
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':1100,'height':1400})
    await pg.add_init_script(SEED)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.add_init_script(PATCH)
    await pg.goto(URL); await pg.wait_for_timeout(600)
    # untranslated label scan
    for lang in ['es','hi','te','ta','gu','kn','ml']:
      await pg.select_option('#langSel',lang); await pg.wait_for_timeout(100)
      bad=[]
      for gid in await pg.evaluate("GAMES.map(g=>g.id)"):
        await pg.evaluate(f"__arcade.openGame('{gid}')")
        r=await pg.evaluate("""(()=>{const g=__arcade.cur, out=[];
          (g.controls||[]).forEach(c=>{const t=document.querySelector('[data-id="'+c.id+'"] label span').innerHTML; if(t===c.label) out.push('ctl:'+c.id);});
          (g.buttons||[]).forEach(b=>{const t=document.querySelector('.gbtn[data-id="'+b.id+'"]').textContent; if(t===b.label) out.push('btn:'+b.id);});
          if(document.getElementById('gMission').innerHTML===g.mission) out.push('mission');
          return out;})()""")
        if r: bad.append((gid,r))
      print(lang,'untranslated:',bad or 'none')
    # screenshots in Telugu
    await pg.select_option('#langSel','te'); await pg.evaluate("location.hash=''"); await pg.wait_for_timeout(200)
    await pg.evaluate("__arcade.cur||1"); 
    await pg.click('#backBtn'); await pg.wait_for_timeout(300)
    await pg.screenshot(path='home_te.png',full_page=True)
    await pg.evaluate("__arcade.openGame('archimedes')"); await pg.wait_for_timeout(400)
    await pg.screenshot(path='arch_te.png',full_page=True)
    # win flow in Tamil for 3 games
    await pg.select_option('#langSel','ta')
    for gid,steps in [('ohm',[('set','n',4),('set','R',8),('act','sw')]),('faraday',[('set','N',100),('set','w',30),('act','crank'),('wait',4)]),('kirchhoff',[('set','I',3.5),('act','go'),('set','R',6),('act','go')])]:
      await pg.evaluate(f"__arcade.openGame('{gid}')"); await pg.wait_for_timeout(300)
      for st in steps:
        if st[0]=='set': await pg.evaluate(f"__arcade.s.setVal('{st[1]}',{st[2]})")
        elif st[0]=='act': await pg.evaluate(f"__arcade.cur.action(__arcade.s,'{st[1]}')"); await pg.wait_for_timeout(150)
        else: await pg.wait_for_timeout(st[1]*1000)
      await pg.wait_for_timeout(1300)
      print('ta',gid,'win' if await pg.evaluate('__arcade.s.done') else 'FAIL', await pg.evaluate("document.querySelector('.gbtn[data-id=crank]')?.textContent||''"))
    await pg.screenshot(path='win_ta.png',full_page=True)
    # music
    await pg.click('#musicBtn'); await pg.wait_for_timeout(9000)
    lv=await pg.evaluate("""(()=>{ if(!window.__an) return 'no analyser'; const a=new Float32Array(window.__an.fftSize); window.__an.getFloatTimeDomainData(a); let m=0,s=0; for(const v of a){m=Math.max(m,Math.abs(v)); s+=v*v;} return {peak:m.toFixed(3), rms:Math.sqrt(s/a.length).toFixed(3)}; })()""")
    peaks=[]
    for i in range(12):
      await pg.wait_for_timeout(250)
      peaks.append(await pg.evaluate("(()=>{const a=new Float32Array(__an.fftSize);__an.getFloatTimeDomainData(a);let m=0;for(const v of a)m=Math.max(m,Math.abs(v));return +m.toFixed(3);})()"))
    print('music level',lv,'peaks',peaks, 'playing',await pg.evaluate('Music.playing'))
    print('errors',errs[:8])
    await b.close()
asyncio.run(main())
