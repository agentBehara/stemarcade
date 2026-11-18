import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await b.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(SEED); await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(600)
    for t in ['focus','groove','mix','jazz']:
      await pg.select_option('#trackSel',t); await pg.wait_for_timeout(1500)
      print(t, await pg.evaluate("({track:Music.track,playing:Music.playing,btn:document.getElementById('musicBtn').classList.contains('on'),au:[...document.querySelectorAll('audio')].length})"))
    # find audio element state via performance entries
    print(await pg.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.includes('music/')).map(e=>e.name.split('/').pop())"))
    await pg.reload(); await pg.wait_for_timeout(500); print('persisted:', await pg.evaluate("Music.track"), await pg.input_value('#trackSel'))
    await pg.screenshot(path='toolbar.png',clip={'x':0,'y':0,'width':1280,'height':80}); print(errs); await b.close()
asyncio.run(main())
