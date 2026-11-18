import asyncio
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':1000}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
    await pg.add_init_script(SEED); await pg.goto('http://localhost:8765/index.html#teacher'); await pg.wait_for_timeout(700)
    await pg.fill('#tdPin','1234'); await pg.click('#tdPinGo'); await pg.wait_for_timeout(400)
    await pg.click('#tdDemo'); await pg.wait_for_selector('.td-tiles',timeout=60000); await pg.wait_for_timeout(400)
    print('school:', (await pg.inner_text('.td-school')).split('\n')[0], '| schools:', await pg.evaluate("[...document.querySelectorAll('#tdSchool option')].map(o=>o.text)"))
    await pg.click('#tdProbe'); await pg.wait_for_selector('.td-verdict',timeout=60000)
    print('RIVERSIDE probe:', (await pg.inner_text('#tdProbeOut')).replace('\n',' | ')[:500])
    await pg.evaluate("document.getElementById('tdProbeOut').scrollIntoView()"); await pg.screenshot(path='sc_probe.png')
    await pg.click('[data-tab="bank"]'); await pg.wait_for_timeout(400)
    rb=await pg.inner_text('#tdBody'); print('Riverside bank has LAKEVIEW questions?', 'LAKEVIEW' in rb, '|', [l for l in rb.split('\n') if 'School question bank' in l])
    # switch to Lakeview
    lv=await pg.evaluate("[...document.querySelectorAll('#tdSchool option')].find(o=>/Lakeview/.test(o.text)).value"); await pg.select_option('#tdSchool',lv); await pg.wait_for_timeout(800)
    await pg.click('[data-tab="school"]'); await pg.wait_for_timeout(800)
    print('LAKEVIEW tiles:', await pg.evaluate("[...document.querySelectorAll('.td-tile')].map(t=>t.innerText.replace(/\\n/g,' '))"))
    print('Lakeview class list:', await pg.evaluate("[...document.querySelectorAll('#tdClass option')].map(o=>o.text)"))
    await pg.click('[data-tab="bank"]'); await pg.wait_for_timeout(400); lb=await pg.inner_text('#tdBody')
    print('Lakeview school-bank items:', await pg.evaluate("[...document.querySelectorAll('.td-bq')].map(x=>x.innerText.replace(/\\n/g,' ').slice(0,70))"), '|', [l for l in lb.split('\n') if 'School question bank' in l])
    await pg.click('[data-tab="school"]'); await pg.wait_for_timeout(800); await pg.click('#tdProbe'); await pg.wait_for_selector('.td-verdict',timeout=60000)
    print('LAKEVIEW probe:', (await pg.inner_text('#tdProbeOut')).replace('\n',' | ')[:400])
    print('errors', errs); await b.close()
asyncio.run(main())
