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
    for theme,lang,w in [('neon','en',1280),('neon','te',1280),('basic','hi',390)]:
      pg=await b.new_page(viewport={'width':w,'height':520}); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.add_init_script(SEED+f"localStorage.setItem('pa_theme','{theme}');")
      await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(700)
      await pg.select_option('#langSel',lang); await pg.wait_for_timeout(300)
      print(theme,lang,'title:',await pg.title(),'| h1:',await pg.inner_text('#hTitle'))
      await pg.screenshot(path=f'brand_{theme}_{lang}.png'); await pg.close()
    print('errors',errs); await b.close()
asyncio.run(main())
