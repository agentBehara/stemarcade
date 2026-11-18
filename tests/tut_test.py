import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    for th in ['neon','basic']:
      pg=await b.new_page(viewport={'width':1100,'height':900}); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.add_init_script(SEED+f"localStorage.setItem('pa_theme','{th}');")
      await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(700)
      if th=='neon':
        ids=await pg.evaluate("GAMES.map(g=>g.id)"); miss=[]
        for gid in ids:
          await pg.evaluate(f"__arcade.openGame('{gid}')")
          h=await pg.evaluate("[...document.querySelectorAll('#gTut a[data-yt]')].map(a=>a.dataset.yt)")
          if not h or not await pg.evaluate("id=>Tutorials.isApproved(id)",h[0]): miss.append(gid)
        print('games without tutorial:', miss or 'none')
        for lang in ['es','hi','te','ta','gu','kn','ml','en']:
          await pg.select_option('#langSel',lang); await pg.evaluate("__arcade.openGame('ohm')")
          print(lang, await pg.evaluate("[...document.querySelectorAll('#gTut a')].map(a=>a.textContent).join(' | ')"), '| links out of app:', await pg.evaluate("[...document.querySelectorAll('#gTut a')].filter(a=>/youtube/.test(a.getAttribute('href'))).length"))
      await pg.evaluate("__arcade.openGame('kepler')"); await pg.wait_for_timeout(600)
      await pg.screenshot(path=f'tut_{th}.png')
      await pg.evaluate("__arcade.openGame('ohm')"); await pg.evaluate("__arcade.s.setVal('n',4);__arcade.s.setVal('R',8);__arcade.cur.action(__arcade.s,'sw')"); await pg.wait_for_timeout(1800)
      print(th,'win card tutorial links:', await pg.evaluate("document.querySelectorAll('#cardBody .tut a').length"))
      await pg.screenshot(path=f'tutwin_{th}.png')
      await pg.evaluate("__arcade.goHome()"); await pg.wait_for_timeout(500); await pg.screenshot(path=f'home_{th}.png')
      await pg.close()
    print('errors',errs); await b.close()
asyncio.run(main())
