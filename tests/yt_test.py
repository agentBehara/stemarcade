import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); ctx=await b.new_context(viewport={'width':1200,'height':900}); errs=[]
    pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(SEED); await pg.goto('http://127.0.0.1:8765/index.html'); await pg.wait_for_timeout(700)
    await pg.click('#musicBtn'); await pg.wait_for_timeout(300)
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(200)
    print('can embed:', await pg.evaluate('VideoPlayer.canEmbed()'), '| tooltip:', await pg.get_attribute('#gTut a[data-yt]','title'))
    await pg.click('#gTut a.main'); await pg.wait_for_timeout(300)
    print('modal open:', await pg.is_visible('.yt-modal'), '| src:', (await pg.get_attribute('.yt-frame iframe','src'))[:75])
    print('referrerpolicy:', await pg.get_attribute('.yt-frame iframe','referrerpolicy'), '| music paused:', not await pg.evaluate('Music.playing'), '| open link:', await pg.get_attribute('.yt-open','href'))
    await pg.screenshot(path='yt_modal.png')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    print('closed by Esc:', not await pg.is_visible('.yt-modal'), '| music resumed:', await pg.evaluate('Music.playing'))
    # win card link, then lock closes video
    await pg.evaluate("__arcade.s.setVal('n',4);__arcade.s.setVal('R',8);__arcade.cur.action(__arcade.s,'sw')"); await pg.wait_for_timeout(1500)
    await pg.click('#cardBody .tut a'); await pg.wait_for_timeout(200); print('win-card opens player:', await pg.is_visible('.yt-modal'))
    await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('pa_limit')); s.used=s.mins*60-1; localStorage.setItem('pa_limit',JSON.stringify(s)); window.dispatchEvent(new StorageEvent('storage',{key:'pa_limit'}));})()"); await pg.wait_for_timeout(2500)
    print('time up -> locked:', await pg.evaluate('Timer.isLocked()'), '| video closed:', not await pg.is_visible('.yt-modal'))
    # file:// fallback opens a new tab instead
    pg2=await ctx.new_page(); await pg2.add_init_script(SEED); await pg2.goto('file://'+WEB+'/index.html'); await pg2.wait_for_timeout(600)
    await pg2.evaluate("__arcade.openGame('ohm')"); print('file:// can embed:', await pg2.evaluate('VideoPlayer.canEmbed()'))
    async with ctx.expect_page() as newp:
      await pg2.click('#gTut a.main')
    np=await newp.value; print('fallback new tab url:', np.url[:60], '| modal:', await pg2.is_visible('.yt-modal'))
    print('errors',errs); await b.close()
asyncio.run(main())
