import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio, sys, json
from playwright.async_api import async_playwright
from seed import SEED
# usage: shots.py id[:js] ...  -> n_<id>.png of the scene without winning
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':1300}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(SEED); await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(600)
    for a in sys.argv[1:]:
      gid,_,js=a.partition(':')
      await pg.evaluate(f"__arcade.openGame('{gid}')"); await pg.wait_for_timeout(200)
      if js: await pg.evaluate(js)
      await pg.wait_for_timeout(700); await pg.screenshot(path=f'n_{gid}.png')
    print(errs); await b.close()
asyncio.run(main())
