import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':900})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(900)
    await pg.fill('#nickIn','Anvi'); await pg.click('#nickGo'); await pg.wait_for_timeout(200)
    print('chip before:', (await pg.inner_text('#timeBtn')).strip())
    await pg.evaluate('Timer.openSettings()'); await pg.select_option('#tmSel','30'); await pg.fill('#tmPin','12'); await pg.click('#tmSave')
    print('short pin err:', await pg.inner_text('#tmErr'))
    await pg.fill('#tmPin','1234'); await pg.click('#tmSave'); await pg.wait_for_timeout(300)
    await pg.screenshot(path='tm_chip.png', clip={'x':500,'y':0,'width':600,'height':120})
    S=lambda: pg.evaluate("Timer.state")
    u0=(await S())['used']
    for i in range(4): await pg.mouse.move(100+i,100); await pg.wait_for_timeout(1000)
    print('counted while active:', (await S())['used']-u0, 'chip:', (await pg.inner_text('#timeBtn')).strip())
    # idle: fake lastInput by advancing clock check -> simulate by patching Date? just verify chip shows pause after idle via evaluate
    # change limit needs PIN
    await pg.evaluate('Timer.openSettings()'); await pg.select_option('#tmSel','120'); await pg.fill('#tmPin','9999'); await pg.click('#tmSave')
    print('wrong pin blocks change:', await pg.inner_text('#tmErr'), (await S())['mins'])
    await pg.click('#tmClose')
    # play a game then jump to 3 s before limit
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(300)
    await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('pa_limit')); s.used=30*60-3; localStorage.setItem('pa_limit',JSON.stringify(s));})()")
    for i in range(6): await pg.mouse.move(200+i,200); await pg.wait_for_timeout(1000)
    st=await S(); print('locked:', await pg.evaluate("Timer.isLocked()"), 'left', st['left'], 'game screen visible:', await pg.is_visible('#game'))
    await pg.evaluate("__arcade.openGame('ohm')"); print('open blocked:', not await pg.is_visible('#game'))
    await pg.screenshot(path='tm_lock.png')
    await pg.click('.tm-parent summary'); await pg.fill('#tmPin2','0000'); await pg.click('#tmAdd'); print('wrong pin:', await pg.inner_text('#tmErr2'))
    await pg.fill('#tmPin2','1234'); await pg.click('#tmAdd'); await pg.wait_for_timeout(1200)
    print('after +15:', await pg.evaluate("Timer.isLocked()"), round((await S())['left']/60,1),'min left')
    # lock again then simulate next day
    await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('pa_limit')); s.used=99999; localStorage.setItem('pa_limit',JSON.stringify(s));})()")
    await pg.mouse.move(5,5); await pg.wait_for_timeout(1500); print('relocked:', await pg.evaluate("Timer.isLocked()"))
    await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('pa_limit')); s.day='2000-1-1'; localStorage.setItem('pa_limit',JSON.stringify(s));})()")
    await pg.wait_for_timeout(1500); st=await S(); print('next day unlocked:', not await pg.evaluate("Timer.isLocked()"), 'used', st['used'], 'bonus', st['bonus'])
    await pg.select_option('#langSel','te'); await pg.wait_for_timeout(1200); print('te chip:', (await pg.inner_text('#timeBtn')).strip())
    print('errors', errs[:5]); await b.close()
asyncio.run(main())
