import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio,json
from playwright.async_api import async_playwright
from seed import SEED
URL='http://localhost:8765/index.html'
async def newpage(b,errs,tag):
  ctx=await b.new_context(viewport={'width':1280,'height':1000}); pg=await ctx.new_page()
  pg.on('pageerror',lambda e:errs.append(tag+': '+str(e))); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept('Grade 9 — Physics' if d.type=='prompt' else None)))
  await pg.add_init_script(SEED); await pg.goto(URL); await pg.wait_for_timeout(600); return pg
async def server(src,dst):
  # per-document sync, like a real database: every record from src is upserted into dst
  docs=await src.evaluate("JSON.parse(localStorage.getItem('pa_vault_db')||'{}').docs||{}")
  r=await dst.evaluate("d=>{const S=JSON.parse(localStorage.getItem('pa_vault_db')||'{}');S.docs=Object.assign(S.docs||{},d);localStorage.setItem('pa_vault_db',JSON.stringify(S));return [Object.keys(S.docs).length,(localStorage.getItem('pa_vault_db')||'').length,location.href]}",docs)
  await dst.wait_for_timeout(1500); before=await dst.evaluate("(localStorage.getItem('pa_vault_db')||'').length"); await dst.reload(); await dst.wait_for_timeout(600); after=await dst.evaluate("(localStorage.getItem('pa_vault_db')||'').length")
  print('   sync set',r,'before reload',before,'after reload',after)
  n=await dst.evaluate("Object.keys(JSON.parse(localStorage.getItem('pa_vault_db')).docs).filter(k=>k.startsWith('classes/')&&k.split('/').length==2).length"); print('   sync: src docs',len(docs),'classes in src',len([k for k in docs if k.startswith('classes/') and k.count('/')==1]),'→ dst classes',n)
async def signin(pg):
  await pg.goto(URL+'#teacher'); await pg.wait_for_timeout(600)
  if await pg.is_visible('#tdPin'): await pg.fill('#tdPin','1234'); await pg.click('#tdPinGo'); await pg.wait_for_timeout(500)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    # ---- admin creates a real school
    A=await newpage(b,errs,'ADMIN'); await signin(A)
    await A.fill('#gsName','Greenfield High School'); await A.fill('#gsMe','Mr. Jag'); await A.fill('#gsPass','short'); await A.fill('#gsPass2','short'); await A.click('#gsGo'); await A.wait_for_timeout(300)
    print('short passphrase →', await A.inner_text('#gErr'))
    await A.fill('#gsPass','correct horse battery'); await A.fill('#gsPass2','correct horse battery'); await A.click('#gsGo'); await A.wait_for_selector('.td-keys',timeout=20000)
    keys=await A.inner_text('.td-keys'); print('keys view:', keys[:300].replace('\n',' | '))
    await A.screenshot(path='sc_keys.png')
    invite=[l for l in keys.split('\n') if l.startswith('T-S')][0]; sid=[l for l in keys.split('\n') if l.startswith('S') and len(l)==8][0]
    await A.click('#kGo'); await A.wait_for_timeout(500)
    await A.click('#tdNew'); await A.wait_for_timeout(1200); jc=await A.inner_text('.td-join'); print('class join code', jc)
    # bank question + assignment with bank items
    await A.click('[data-tab="bank"]'); await A.wait_for_timeout(300); await A.set_input_files('#tdUp',WEB+'/samples/sample-forces-motion.csv'); await A.wait_for_timeout(300); await A.click('#uGo'); await A.wait_for_timeout(600)
    await A.click('[data-tab="assign"]'); await A.wait_for_timeout(300); await A.click('#asNew'); await A.wait_for_timeout(300); await A.fill('#bT','Ohm bank quiz')
    await A.select_option('#bBn','3'); await A.select_option('#bB','ohm'); await A.wait_for_timeout(200)
    qopt=await A.evaluate("[...document.querySelectorAll('#bQ option')].find(o=>/Free fall/.test(o.text)).value"); await A.select_option('#bQ',qopt); await A.wait_for_timeout(200)
    await A.click('#bSave'); await A.wait_for_timeout(600)
    # lock and unlock with the passphrase
    await A.click('#tdLockDev'); await A.wait_for_timeout(500); print('after lock: unlock panel shown:', await A.is_visible('#guGo'))
    await A.fill('#guPass','wrong passphrase!'); await A.click('#guGo'); await A.wait_for_timeout(1500); print('wrong pass →', await A.inner_text('#gErr'))
    await A.fill('#guPass','correct horse battery'); await A.click('#guGo'); await A.wait_for_timeout(1500); print('unlocked:', (await A.inner_text('.td-school')).split('\n')[0])
    # ---- second teacher joins with the invite code
    T=await newpage(b,errs,'TEACHER2'); await server(A,T); await signin(T)
    await T.fill('#gjCode',invite[:-5]); await T.fill('#gjMe','Ms. Lee'); await T.fill('#gjPass','another long pass'); await T.click('#gjGo'); await T.wait_for_timeout(800); print('truncated invite →', await T.inner_text('#gErr'))
    await T.fill('#gjCode',invite); await T.click('#gjGo'); await T.wait_for_timeout(1500)
    print('teacher2 sees school:', (await T.inner_text('.td-school')).split('\n')[0], '| tiles:', await T.evaluate("[...document.querySelectorAll('.td-tile')].map(t=>t.innerText.replace(/\\n/g,' '))"))
    await T.click('[data-tab="bank"]'); await T.wait_for_timeout(400); print('teacher2 bank:', await T.evaluate("[...document.querySelectorAll('h3')].map(h=>h.innerText).filter(t=>/School question bank/.test(t))"))
    # ---- a teacher from ANOTHER school cannot read it
    O=await newpage(b,errs,'OTHER'); await server(A,O); await signin(O); await O.fill('#gsName','Other School'); await O.fill('#gsMe','X'); await O.fill('#gsPass','other school pass'); await O.fill('#gsPass2','other school pass'); await O.click('#gsGo'); await O.wait_for_selector('.td-keys'); await O.click('#kGo'); await O.wait_for_timeout(500)
    print('other school sees classes:', await O.evaluate("[...document.querySelectorAll('#tdClass option')].map(o=>o.text)"), '| bank:', (await O.evaluate("ClassDB.bank()")).__len__())
    # ---- students join and solve; every set different
    S=[]
    for i,nick in enumerate(['Asha','Ben','Chen']):
      st=await newpage(b,errs,'STU'+nick); await server(A,st)
      await st.click('#crHubBtn'); await st.wait_for_timeout(300); await st.fill('#crCode',jc); await st.click('#crJoin')
      try: await st.wait_for_selector('[data-open]',timeout=8000)
      except Exception as ex:
        print('DEBUG',nick,'err=',await st.evaluate("(document.getElementById('crErr')||{}).textContent"),'| list=',await st.evaluate("(document.getElementById('crList')||{}).innerText"),'| myClasses',await st.evaluate("Score.myClasses()"),'| docs', await st.evaluate("c=>Object.keys(JSON.parse(localStorage.getItem('pa_vault_db')).docs).filter(k=>k.startsWith('classes/'+c)).length",jc[:6])); print('  url', st.url); print('  err', await st.evaluate("(document.getElementById('crErr')||{}).textContent")); print('  modal', await st.evaluate("(document.getElementById('crList')||{}).innerText")); raise
      if not await st.is_visible('[data-open]'): print('DEBUG', nick, 'err=',await st.inner_text('#crErr'),'list=',(await st.inner_text('#crList'))[:200]); print(await st.evaluate("Score.myClasses()"), await st.evaluate("localStorage.getItem('pa_keyring')")); break
      await st.click('[data-open]'); await st.wait_for_timeout(700); q=await st.inner_text('.ca-text'); S.append(q[:70]); 
      ans=await st.evaluate("(()=>{const t=document.querySelector('.ca-text').innerText.trim();const q=QBANK.get('ohm').find(x=>t.includes(x.text.slice(0,30))&&t.includes(x.text.slice(-20)));return q?q.answer:null})()")
      await st.fill('#caAns',str(round(ans,4))); await st.fill('#caWork','I = V/R'); await st.click('#caSubmit'); await st.wait_for_timeout(2500)
      print(nick,'Q1:',q[:70],'→',await st.inner_text('#caMsg'))
      await server(st,A)   # student's saved work reaches the "server"
    print('distinct first questions:', len(set(S)),'of',len(S))
    await A.reload(); await A.wait_for_timeout(500); await signin(A); await A.wait_for_timeout(300)
    await A.click('[data-tab="monitor"]'); await A.wait_for_timeout(800)
    print('monitor rows:', await A.evaluate("[...document.querySelectorAll('.td-hm tr')].slice(1).map(r=>r.cells[0].innerText+': '+r.cells[r.cells.length-1].innerText)"))
    print('uniq:', await A.inner_text('.td-uniq'))
    print('errors', errs); await b.close()
asyncio.run(main())
