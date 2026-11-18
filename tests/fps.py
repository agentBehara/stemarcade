import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio,sys
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); 
    for th in ['basic','neon']:
      pg=await b.new_page(viewport={'width':1100,'height':1300})
      await pg.add_init_script(SEED+f"localStorage.setItem('pa_theme','{th}');")
      await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(600)
      await pg.evaluate("__arcade.openGame('fma')"); await pg.wait_for_timeout(500)
      f=await pg.evaluate("new Promise(r=>{let n=0,t0=performance.now();function f(){n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else r(n/2);} requestAnimationFrame(f);})")
      t=await pg.evaluate("(()=>{const t=__arcade.s.t; return new Promise(r=>setTimeout(()=>r(__arcade.s.t-t),2000))})()")
      print(th,'fps',f,'sim-sec per 2s',round(t,2))
      await pg.close()
    await b.close()
asyncio.run(main())
