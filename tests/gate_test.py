import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':900})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+WEB+'/index.html#ohm'); await pg.wait_for_timeout(900)
    print('deep link blocked:', not await pg.is_visible('#game'))
    if await pg.is_visible('#nickIn'): await pg.fill('#nickIn','Anvi'); await pg.click('#nickGo')
    await pg.click('.gcard >> nth=0'); await pg.wait_for_timeout(300)
    print('card click -> game opened?', await pg.is_visible('#game'), '| settings shown:', await pg.is_visible('#tmSel'))
    print('notice:', await pg.inner_text('.tm-first'))
    print('options:', await pg.eval_on_selector_all('#tmSel option','e=>e.map(o=>o.textContent)'))
    await pg.screenshot(path='gate.png')
    await pg.fill('#tmPin','1234'); await pg.click('#tmSave'); await pg.wait_for_timeout(500)
    print('after save, game opened:', await pg.is_visible('#game'), await pg.inner_text('#gTitle'))
    print('errors',errs); await b.close()
asyncio.run(main())
