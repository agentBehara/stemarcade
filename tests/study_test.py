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
    print(await pg.evaluate("""(()=>{const bad=[];GAMES.forEach(g=>{const d=STUDY[g.id];if(!d){bad.push(g.id+':missing');return;}
      if(!(d.c&&d.c.length===3))bad.push(g.id+':c');if(!(d.f&&d.f.length>=2))bad.push(g.id+':f');if(!(d.q&&d.q.length===3&&d.q.every(q=>typeof q[1]==='number'&&q[3])))bad.push(g.id+':q');
      if(!(d.b&&d.b.length>=3&&d.w&&d.w.length>=3&&d.k&&d.ex&&d.v))bad.push(g.id+':bwk');});
      return {games:GAMES.length,study:Object.keys(STUDY).length,extra:Object.keys(STUDY).filter(k=>!GAMES.some(g=>g.id===k)),bad};})()"""))
    await pg.evaluate("__arcade.openGame('ohm')"); await pg.wait_for_timeout(300)
    await pg.click('#study [data-act=hint]'); await pg.click('#study [data-act=hint]')
    print('hints shown:', await pg.eval_on_selector_all('#study .st-hints li','e=>e.length'), '| done msg:', await pg.is_visible('#study .st-done'))
    await pg.screenshot(path='study_concept.png',clip={'x':0,'y':900,'width':1100,'height':600})
    await pg.click('#study [data-tab="1"]'); await pg.wait_for_timeout(100); await pg.screenshot(path='study_formula.png',clip={'x':0,'y':900,'width':1100,'height':600})
    await pg.click('#study [data-tab="2"]')
    q=pg.locator('#study .st-q').nth(0); await q.locator('input').fill('5'); await q.locator('[data-act=check]').click(); print('wrong ->', await q.locator('.st-res').inner_text())
    await q.locator('input').fill('3'); await q.locator('input').press('Enter'); await pg.wait_for_timeout(100)
    q=pg.locator('#study .st-q').nth(0); print('right ->', await q.locator('.st-res').inner_text(), '| tab label:', await pg.inner_text('#study [data-tab="2"]'))
    q2=pg.locator('#study .st-q').nth(2); await q2.locator('[data-act=sol]').click(); print('solution visible:', await q2.locator('.st-sol').is_visible())
    await pg.screenshot(path='study_practice.png',clip={'x':0,'y':900,'width':1100,'height':600})
    await pg.click('#study [data-tab="3"]'); await pg.fill('#study textarea','Idea: dimmer with a pencil-lead resistor'); await pg.wait_for_timeout(100)
    await pg.screenshot(path='study_brain.png',clip={'x':0,'y':900,'width':1100,'height':600})
    await pg.reload(); await pg.wait_for_timeout(600); await pg.evaluate("__arcade.openGame('ohm')"); await pg.click('#study [data-tab="3"]')
    print('notes persisted:', await pg.input_value('#study textarea')); await pg.click('#study [data-tab="2"]'); print('solved persisted:', await pg.inner_text('#study [data-tab="2"]'))
    await pg.select_option('#langSel','hi'); await pg.wait_for_timeout(300); print('hi tabs:', await pg.inner_text('#study .st-tabs')); print('teacher:', await pg.inner_text('#lOwl'))
    await pg.select_option('#langSel','en'); await pg.evaluate("localStorage.setItem('pa_theme','basic')"); await pg.reload(); await pg.wait_for_timeout(600); await pg.evaluate("__arcade.openGame('projectile')"); await pg.click('#study [data-tab="2"]')
    await pg.screenshot(path='study_basic.png',clip={'x':0,'y':900,'width':1100,'height':600})
    print('errors',errs); await b.close()
asyncio.run(main())
