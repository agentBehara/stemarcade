import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':1500}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.add_init_script(SEED); await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(600)
    P=lambda: pg.evaluate('Score.profile.points')
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.click('#study [data-tab="2"]')
    Q=lambda i: pg.locator(f'#study .st-q[data-q="{i}"]')
    async def ans(i,v): await Q(i).locator('input').fill(v); await Q(i).locator('[data-act=check]').click(); await pg.wait_for_timeout(80)
    print('start', await P(), '| badge:', await Q(0).locator('.st-pts').inner_text())
    await ans(0,'5'); print('wrong ->', await P(), await Q(0).locator('.st-res').inner_text())
    await ans(0,'5'); print('same wrong again ->', await P())
    await ans(0,'6'); print('different wrong ->', await P())
    await ans(0,'3'); print('correct ->', await P(), await Q(0).locator('.st-res').inner_text(), '| input disabled:', await Q(0).locator('input').is_disabled(), '| check disabled:', await Q(0).locator('[data-act=check]').is_disabled())
    print('force re-solve via API:', await pg.evaluate("JSON.stringify(Score.quizAnswer('ohm',0,true))"), await P())
    await pg.screenshot(path='quiz1.png',clip={'x':0,'y':900,'width':1100,'height':600})
    # peek on Q3
    await Q(2).locator('[data-act=sol]').click(); print('1st sol click ->', await Q(2).locator('[data-act=sol]').inner_text(), '| visible:', await Q(2).locator('.st-sol').is_visible())
    await Q(2).locator('[data-act=sol]').click(); print('2nd sol click visible:', await Q(2).locator('.st-sol').is_visible(), '| badge:', await Q(2).locator('.st-pts').inner_text())
    await ans(2,'3'); print('correct after peek ->', await P(), await Q(2).locator('.st-res').inner_text())
    await ans(1,'12'); print('Q2 correct ->', await P(), '| tab:', await pg.inner_text('#study [data-tab="2"]'))
    await pg.screenshot(path='quiz2.png',clip={'x':0,'y':900,'width':1100,'height':600})
    pts=await P()
    await pg.reload(); await pg.wait_for_timeout(600); await pg.evaluate("__arcade.openGame('ohm')"); await pg.click('#study [data-tab="2"]')
    print('after reload points', await P(), '== before', pts, '| Q1 locked:', await Q(0).locator('input').is_disabled(), '| tab:', await pg.inner_text('#study [data-tab="2"]'))
    # new player starts fresh
    await pg.evaluate("Score.askName(true)"); await pg.wait_for_timeout(200); await pg.fill('#nickIn','Ravi'); await pg.click('#nickGo'); await pg.wait_for_timeout(300)
    await pg.click('#study [data-tab="2"]'); print('new player', await pg.evaluate('Score.profile.nick'), await P(), '| Q1 locked:', await Q(0).locator('input').is_disabled(), '| tab:', await pg.inner_text('#study [data-tab="2"]'))
    await ans(0,'3'); print('Ravi solves Q1 ->', await P())
    print('errors',errs); await b.close()
asyncio.run(main())
