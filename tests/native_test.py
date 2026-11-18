import asyncio
from playwright.async_api import async_playwright
from seed import SEED
NATIVE="window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android'};"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    ctx=await b.new_context(viewport={'width':412,'height':915},is_mobile=True,has_touch=True); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(NATIVE+SEED); await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(900)
    print('APP:', await pg.evaluate("JSON.stringify(APP)"), '| teacher link:', await pg.inner_text('#crTLink'), '| link href:', await pg.get_attribute('#crTLink','href'))
    print('service worker registered:', await pg.evaluate("navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(r=>r.length):0"))
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(300); await pg.click('#gTut a.main'); await pg.wait_for_timeout(300)
    print('video plays in app:', await pg.is_visible('.yt-frame iframe'), '| src:', (await pg.get_attribute('.yt-frame iframe','src'))[:60])
    await pg.evaluate("APP.website='https://physicsarcade.com'"); await pg.keyboard.press('Escape'); await pg.click('#gTut a.main'); await pg.wait_for_timeout(300)
    print('with website set, src:', await pg.get_attribute('.yt-frame iframe','src'))
    await pg.keyboard.press('Escape'); await pg.evaluate("__arcade.goHome()"); await pg.wait_for_timeout(300); await pg.screenshot(path='app_home.png')
    # player page
    ok=await pg.evaluate("Tutorials.list.ohm[0].split('=')[1]")
    pp=await ctx.new_page(); await pp.goto('http://localhost:8765/player.html?v='+ok); await pp.wait_for_timeout(500)
    print('player approved → iframe:', await pp.is_visible('iframe'), (await pp.get_attribute('iframe','src'))[:55], '| sandbox:', await pp.get_attribute('iframe','sandbox'))
    await pp.goto('http://localhost:8765/player.html?v=dQw4w9WgXcQ'); await pp.wait_for_timeout(400); print('player unapproved →', await pp.inner_text('body'))
    print('errors', errs); await b.close()
asyncio.run(main())
