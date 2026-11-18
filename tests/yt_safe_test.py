import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED
PINJS="(()=>{const h=s=>{let h=5381;for(const c of String(s)+'|pa-salt')h=((h<<5)+h+c.charCodeAt(0))|0;return String(h>>>0)};const s=JSON.parse(localStorage.getItem('pa_limit'));s.pin=h('4321');localStorage.setItem('pa_limit',JSON.stringify(s));})()"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1200,'height':900}); errs=[]
    pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(SEED); await pg.goto('http://127.0.0.1:8765/index.html'); await pg.wait_for_timeout(700)
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(200)
    print('video buttons:', await pg.evaluate("[...document.querySelectorAll('#gTut a')].map(a=>a.innerText+' → '+a.getAttribute('href'))"), '| any search link:', await pg.evaluate("!!document.querySelector('a[href*=\"results\"]')"))
    print('approved videos:', await pg.evaluate('Tutorials.approvedCount()'), '| random video approved?', await pg.evaluate("Tutorials.isApproved('dQw4w9WgXcQ')"))
    await pg.click('#gTut a.main'); await pg.wait_for_timeout(300)
    print('plays in app:', await pg.is_visible('.yt-modal .yt-frame'), '| sandbox:', await pg.get_attribute('.yt-frame iframe','sandbox'))
    print('src params:', (await pg.get_attribute('.yt-frame iframe','src')).split('?')[1][:70], '| "Open on YouTube" button:', await pg.is_visible('.yt-open'))
    await pg.screenshot(path='yt_safe_player.png'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    await pg.evaluate("VideoPlayer.open('dQw4w9WgXcQ','','x')"); await pg.wait_for_timeout(200); print('unapproved video opens?', await pg.is_visible('.yt-modal'))
    await pg.evaluate("MY_VIDEOS.ohm='https://youtu.be/abcdefghijk'"); print('owner video approved?', await pg.evaluate("Tutorials.isApproved('abcdefghijk')"))
    # preview / file: no outbound YouTube for students
    pg2=await ctx.new_page(); pg2.on('pageerror',lambda e:errs.append(str(e))); await pg2.add_init_script(SEED); await pg2.goto('file://'+WEB+'/index.html'); await pg2.wait_for_timeout(600)
    await pg2.evaluate(PINJS); await pg2.evaluate("__arcade.openGame('ohm')"); await pg2.wait_for_timeout(200)
    pages_before=len(ctx.pages); await pg2.click('#gTut a.main'); await pg2.wait_for_timeout(400)
    print('preview → notice shown:', await pg2.is_visible('.yt-note'), '| new tab opened:', len(ctx.pages)>pages_before)
    await pg2.screenshot(path='yt_safe_notice.png')
    await pg2.click('.yt-nb summary'); await pg2.fill('.yt-pin','0000'); await pg2.click('.yt-go'); await pg2.wait_for_timeout(200); print('wrong PIN →', await pg2.inner_text('.yt-err'), '| tab opened:', len(ctx.pages)>pages_before)
    async with ctx.expect_page() as newp:
      await pg2.fill('.yt-pin','4321'); await pg2.click('.yt-go')
    np=await newp.value; print('correct PIN → opens', np.url[:45])
    print('errors',errs); await b.close()
asyncio.run(main())
