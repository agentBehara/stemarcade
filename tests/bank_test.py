import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio,re
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':1000}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('dialog', lambda d: asyncio.ensure_future(d.accept('Class 8A Science' if d.type=='prompt' else None)))
    await pg.add_init_script(SEED); await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(700)
    # ---- STUDY CORNER: practice sets of 5
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(500)
    await pg.click('#study .st-tab[data-tab="2"]'); await pg.wait_for_timeout(200)
    head=await pg.inner_text('#study .st-bh'); print('bank header:', head.replace('\n',' '))
    qs=await pg.evaluate("[...document.querySelectorAll('#study [data-bq]')].map(d=>+d.dataset.bq)"); print('set 1 question ids:', qs)
    ans=await pg.evaluate("ids=>ids.map(i=>QBANK.get('ohm')[i].answer)", qs)
    pts0=await pg.evaluate("Score.profile.points")
    await pg.fill(f'#study [data-bq="{qs[0]}"] input','12345'); await pg.click(f'#study [data-bq="{qs[0]}"] [data-act=check]'); await pg.wait_for_timeout(150)
    print('wrong → points', pts0, '→', await pg.evaluate("Score.profile.points"))
    for i,(q,a) in enumerate(zip(qs,ans)):
      if i==4: print('before last answer, still set 1:', 'Set 1' in await pg.inner_text('#study .st-bh'))
      await pg.fill(f'#study [data-bq="{q}"] input',str(round(a,4))); await pg.click(f'#study [data-bq="{q}"] [data-act=check]'); await pg.wait_for_timeout(120)
    head2=await pg.inner_text('#study .st-bh'); qs2=await pg.evaluate("[...document.querySelectorAll('#study [data-bq]')].map(d=>+d.dataset.bq)")
    print('after 5 correct:', head2.replace('\n',' '), '| new set:', qs2, '| overlap with set 1:', set(qs)&set(qs2))
    print('message:', await pg.evaluate("(document.querySelector('#study .st-bank .st-done')||{}).innerText"), '| points now', await pg.evaluate("Score.profile.points"))
    await pg.screenshot(path='bank_study.png', full_page=False, clip={'x':0,'y':0,'width':1280,'height':1000})
    await pg.evaluate("document.getElementById('study').scrollIntoView()"); await pg.wait_for_timeout(200); await pg.screenshot(path='bank_study.png')
    # another learner gets a different first set
    other=await pg.evaluate("QBANK.order('ohm','someone-else').slice(0,5)"); print('other learner set 1:', other)
    print('errors', errs); await b.close()
asyncio.run(main())
