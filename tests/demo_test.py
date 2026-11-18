import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1000,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+WEB+'/index.html#ohm'); await pg.wait_for_timeout(1200)
    print('game open:', await pg.is_visible('#game'), await pg.text_content('#gTitle'))
    await pg.evaluate("__arcade.s.setVal('n',4);__arcade.s.setVal('R',8)"); await pg.click('.gbtn[data-id=sw]'); await pg.wait_for_timeout(1800)
    print('won', await pg.evaluate('__arcade.s.done')); await pg.screenshot(path='demo.png'); print(errs)
    await b.close()
asyncio.run(main())
