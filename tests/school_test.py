import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio,json,re
from playwright.async_api import async_playwright
from seed import SEED
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1280,'height':1000}); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('dialog', lambda d: asyncio.ensure_future(d.accept('Grade 7C — Science' if d.type=='prompt' else None)))
    await pg.add_init_script(SEED); await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(700)
    await pg.click('.cr-tlink'); await pg.wait_for_timeout(300); await pg.fill('#tdPin','1234'); await pg.click('#tdPinGo'); await pg.wait_for_timeout(400)
    print('gate shown:', await pg.is_visible('#tdDemo'), await pg.is_visible('#gsGo'), await pg.is_visible('#gjGo'))
    await pg.screenshot(path='sc_gate.png', full_page=True)
    import time; t=time.time(); await pg.click('#tdDemo'); await pg.wait_for_selector('.td-tiles', timeout=60000); print('demo built in %.1fs'%(time.time()-t))
    await pg.wait_for_timeout(500)
    print('school:', (await pg.inner_text('.td-school')).replace('\n',' '))
    print('tiles:', await pg.evaluate("[...document.querySelectorAll('.td-tile')].map(t=>t.innerText.replace(/\\n/g,' '))"))
    print('classes:', await pg.evaluate("[...document.querySelectorAll('.td-table')[0].rows].slice(1).map(r=>[...r.cells].map(c=>c.innerText.replace(/\\n/g,' ')).join(' | '))"))
    print('alerts:', await pg.evaluate("[...document.querySelectorAll('.td-alerts p')].map(d=>d.innerText)"))
    print('invite starts:', (await pg.inner_text('#tdInv'))[:30])
    await pg.click('#tdRaw'); await pg.wait_for_timeout(300); print('server view:\n', (await pg.inner_text('#tdRawOut'))[:600])
    await pg.screenshot(path='sc_school.png', full_page=True)
    raw=await pg.evaluate("localStorage.getItem('pa_vault_db')")
    import json as _j; _d=_j.loads(raw); _txt=_j.dumps(_d,ensure_ascii=False); _plain=re.sub(r'"(ct|iv|salt)": "[^"]*"','',_txt)
    leaks=[n for n in ['Aarav','Riverside','Anitha','Grade 8A','Forces & motion','Ohm','ship','Clark','Magnetism'] if n in _plain]
    print('stored bytes:', len(raw), '| plaintext leaks in server data:', leaks)
    # monitor for a class
    await pg.click('[data-cls]'); await pg.wait_for_timeout(600)
    print('monitor tiles:', await pg.evaluate("[...document.querySelectorAll('.td-tile')].map(t=>t.innerText.replace(/\\n/g,' '))"))
    await pg.screenshot(path='sc_monitor.png', full_page=True)
    # bank + upload
    await pg.click('[data-tab="bank"]'); await pg.wait_for_timeout(400)
    print('bank header:', await pg.inner_text('.td-gbank') if False else (await pg.evaluate("[...document.querySelectorAll('h3')].map(h=>h.innerText).filter(t=>/School question bank/.test(t))")))
    await pg.set_input_files('#tdUp',WEB+'/samples/sample-electricity.csv'); await pg.wait_for_timeout(400)
    print('upload preview:', (await pg.inner_text('#tdDrawer'))[:200].replace('\n',' | '))
    await pg.screenshot(path='sc_upload.png')
    await pg.click('#uGo'); await pg.wait_for_timeout(800)
    print('bank after upload:', await pg.evaluate("[...document.querySelectorAll('h3')].map(h=>h.innerText).filter(t=>/School question bank/.test(t))"))
    # class tab join code
    await pg.click('[data-tab="class"]'); await pg.wait_for_timeout(400); jc=await pg.inner_text('.td-join'); print('join code:', jc)
    await pg.screenshot(path='sc_class.png')
    # new class via prompt
    await pg.click('#tdNew'); await pg.wait_for_timeout(1200); print('new class join code:', await pg.inner_text('.td-join'))
    # ---- STUDENT in a separate browser (no school key)
    ctx2=await b.new_context(viewport={'width':1280,'height':900}); st=await ctx2.new_page(); st.on('pageerror',lambda e:errs.append('STU '+str(e)))
    await st.add_init_script(SEED); await st.goto('file://'+WEB+'/index.html'); await st.wait_for_timeout(600)
    # copy the teacher's storage (= the "server") into the student browser, without the teacher's keyring
    await st.evaluate("s=>localStorage.setItem('pa_vault_db',s)", await pg.evaluate("localStorage.getItem('pa_vault_db')"))
    await st.click('#crHubBtn'); await st.wait_for_timeout(300)
    await st.fill('#crCode', jc.replace('-','')[:6]+'-WRONG-CODE-XX'); await st.click('#crJoin'); await st.wait_for_timeout(1200); print('wrong code →', await st.inner_text('#crErr'))
    await st.fill('#crCode', jc.lower()); await st.click('#crJoin'); await st.wait_for_timeout(1500)
    print('student hub:', (await st.inner_text('#crList'))[:200].replace('\n',' | '))
    await st.click('[data-open]'); await st.wait_for_timeout(600); print('student sees:', (await st.inner_text('.ca-text'))[:100])
    await st.screenshot(path='sc_student.png')
    print('student keyring has school key?', 'schools' in (await st.evaluate("localStorage.getItem('pa_keyring')")) and 'key' in json.dumps(json.loads(await st.evaluate("localStorage.getItem('pa_keyring')")).get('schools',{})))
    # ---- lock + unlock with passphrase on teacher device
    print('errors', errs); await b.close()
asyncio.run(main())
