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
    # A) deep link: parent dialog first, then nickname, then game
    await pg.goto('file://'+WEB+'/index.html#ohm'); await pg.wait_for_timeout(1200)
    print('A deep link -> game hidden:', not await pg.is_visible('#game'), '| time dialog:', await pg.is_visible('#tmSel'))
    await pg.fill('#tmPin','1234'); await pg.click('#tmSave'); await pg.wait_for_timeout(400)
    if await pg.is_visible('#nickIn'): await pg.fill('#nickIn','Anvi'); await pg.click('#nickGo'); await pg.wait_for_timeout(300)
    print('A after setup -> game:', await pg.is_visible('#game'), await pg.inner_text('#gTitle'))
    # B) fresh device, normal home path
    ctx=await b.new_context(viewport={'width':1100,'height':900}); pg2=await ctx.new_page(); pg2.on('pageerror',lambda e:errs.append(str(e)))
    await pg2.goto('file://'+WEB+'/index.html'); await pg2.wait_for_timeout(1200)
    await pg2.fill('#nickIn','Ravi'); await pg2.click('#nickGo'); await pg2.wait_for_timeout(200)
    await pg2.screenshot(path='gate_home.png')
    await pg2.click('.gcard >> nth=3'); await pg2.wait_for_timeout(300)
    print('B card click -> blocked:', not await pg2.is_visible('#game'), '| notice:', await pg2.is_visible('.tm-first'))
    await pg2.fill('#tmPin','4321'); await pg2.click('#tmSave'); await pg2.wait_for_timeout(400)
    print('B after setup -> game:', await pg2.inner_text('#gTitle'))
    print('errors',errs); await b.close()
asyncio.run(main())
