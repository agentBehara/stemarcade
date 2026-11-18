import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED_LIMIT
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':1300}); await pg.add_init_script(SEED_LIMIT)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(1200)
    print('name dialog shown:', await pg.is_visible('#nickIn'))
    await pg.fill('#nickIn','Anvi'); await pg.click('#nickGo'); await pg.wait_for_timeout(300)
    P=lambda: pg.evaluate('Score.profile.points')
    print('start points', await P())
    # Ohm: blow bulb once (-25), then win (+150)
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(300)
    for k,v in [('n',8),('R',1)]: await pg.evaluate(f"__arcade.s.setVal('{k}',{v})")
    await pg.click('.gbtn[data-id=sw]'); await pg.wait_for_timeout(400)
    print('after miss', await P())
    await pg.screenshot(path='score_miss.png')
    await pg.click('.gbtn[data-id=fix]')
    for k,v in [('n',4),('R',8)]: await pg.evaluate(f"__arcade.s.setVal('{k}',{v})")
    await pg.wait_for_timeout(1000)
    await pg.click('.gbtn[data-id=sw]'); await pg.wait_for_timeout(1400)
    print('after win', await P(), await pg.evaluate("JSON.stringify(Score.profile.games)"))
    await pg.screenshot(path='score_win.png',full_page=True)
    # first-try win on charge (+150 +75)
    await pg.evaluate("__arcade.openGame('charge')"); await pg.wait_for_timeout(300)
    await pg.click('.gbtn[data-id=AC]'); await pg.wait_for_timeout(1400); await pg.click('.gbtn[data-id=BC]'); await pg.wait_for_timeout(1500)
    print('charge first-try', await P(), await pg.evaluate("Score.profile.games.charge.medal"))
    # replay ohm -> practice, failures cost nothing
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(300)
    for k,v in [('n',8),('R',1)]: await pg.evaluate(f"__arcade.s.setVal('{k}',{v})")
    await pg.click('.gbtn[data-id=sw]'); await pg.wait_for_timeout(400)
    print('practice miss', await P())
    # second & third player on device
    await pg.click('#backBtn'); await pg.wait_for_timeout(200)
    for nick,games in [('Ravi',[]),('Meena',['ohm'])]:
      await pg.evaluate("Score.switchPlayer()"); await pg.click('#plNew'); await pg.fill('#nickIn',nick); await pg.click('#nickGo'); await pg.wait_for_timeout(200)
      for gid in games:
        await pg.evaluate(f"__arcade.openGame('{gid}')"); await pg.wait_for_timeout(200)
        for k,v in [('n',4),('R',8)]: await pg.evaluate(f"__arcade.s.setVal('{k}',{v})")
        await pg.click('.gbtn[data-id=sw]'); await pg.wait_for_timeout(1300); await pg.click('#cHome'); await pg.wait_for_timeout(200)
      print(nick, await P(), await pg.evaluate("JSON.stringify(Score.standings().pct)"))
    await pg.evaluate("Score.showBoard()"); await pg.wait_for_timeout(300)
    await pg.screenshot(path='score_board.png',full_page=True)
    await pg.evaluate("Score.closeBoard()"); await pg.screenshot(path='score_home.png',full_page=True)
    await pg.select_option('#langSel','hi'); await pg.evaluate("Score.showBoard()"); await pg.wait_for_timeout(300); await pg.screenshot(path='score_board_hi.png')
    print('errors',errs[:5]); await b.close()
asyncio.run(main())
