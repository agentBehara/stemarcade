import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio, sys
from playwright.async_api import async_playwright
from seed import SEED
URL='file://'+WEB+'/index.html'
# (game, steps) ; step = ('set',id,val) | ('act',id) | ('wait',sec) | ('js',code)
R={
 'newton':[('js',"__arcade.s.data.x=79;__arcade.s.data.v=0.25"),('wait',5.5)],
 'fma':[('set','F',2000),('set','m',1000),('act','go'),('wait',7.5)],
 'momentum':[('set','m',5),('set','u',12),('act','throw'),('wait',7.5)],
 'gravity':[('set','pos',90),('act','go'),('wait',3)],
 'kepler':[('set','r',159),('act','go'),('wait',8.8)],
 'hooke':[('set','k',65),('act','jump'),('wait',5)],
 'archimedes':[('set','V',0.11),('act','go'),('wait',12)],
 'pascal':[('set','F',200),('set','A',0.75),('act','pump'),('wait',3.5)],
 'bernoulli':[('set','k',1.3),('set','vr',44),('act','go'),('wait',10)],
 'gaslaw':[('set','w',0),('set','T',340),('wait',3),('act','go')],
 'thermo':[('set','Th',600),('set','Tc',320),('act','go')],
 'coulomb':[('set','q',4.4),('act','go'),('wait',5)],
 'charge':[('act','AC'),('wait',1.5),('act','BC'),('wait',1.6)],
 'ohm':[('set','n',4),('set','R',8),('act','sw')],
 'kirchhoff':[('set','I',3.5),('act','go'),('set','R',6),('act','go')],
 'faraday':[('set','N',100),('set','w',30),('act','crank'),('wait',4)],
 'lenz':[('set','mat',2),('set','B',0.75),('act','go'),('wait',11)],
 'reflection':[('set','a1',55),('set','a2',51),('act','fire')],
 'snell':[('js',"""(()=>{const g=__arcade.cur,s=__arcade.s;for(let t=5;t<=80;t+=0.5){s.setVal('th',t);const r=g.ray(s);if(distToSeg(r.st.fish,r.e,r.end)<20)return t;}})()"""),('act','fire'),('wait',0.3),
          ('js',"""(()=>{const g=__arcade.cur,s=__arcade.s;for(let t=5;t<=80;t+=0.5){s.setVal('th',t);const r=g.ray(s);if(distToSeg(r.st.fish,r.e,r.end)<20)return t;}})()"""),('act','fire')],
 'superposition':[('set','A',1),('set','ph',180),('set','f',1),('act','test'),('set','ph',0),('act','test')],
 'decay':[('act','start'),('wait',2),('act','skip'),('set','age',17000),('act','submit')],
}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':1100,'height':1300})
    await pg.add_init_script(SEED)
    errs=[]
    pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(800)
    n=await pg.evaluate('GAMES.length'); print('games',n)
    await pg.screenshot(path=OUT+'/home.png',full_page=True)
    ok=0
    for gid,steps in R.items():
      await pg.evaluate(f"__arcade.openGame('{gid}')"); await pg.wait_for_timeout(400)
      await pg.screenshot(path=OUT+f'/{gid}_0.png')
      out=[]
      for st in steps:
        if st[0]=='set': await pg.evaluate(f"__arcade.s.setVal('{st[1]}',{st[2]})")
        elif st[0]=='act': await pg.evaluate(f"__arcade.cur.action(__arcade.s,'{st[1]}')"); await pg.wait_for_timeout(150)
        elif st[0]=='wait': await pg.wait_for_timeout(int(st[1]*1000))
        elif st[0]=='js': out.append(await pg.evaluate(st[1]))
      await pg.wait_for_timeout(300)
      await pg.screenshot(path=OUT+f'/{gid}_1.png')
      done=await pg.evaluate('__arcade.s.done'); tip=await pg.evaluate("document.getElementById('tip').innerText")
      print(('WIN ' if done else 'FAIL'),gid,out, '' if done else tip[:200])
      ok+=done
    print('won',ok,'/',len(R)); print('errors',errs[:10])
    await b.close()
asyncio.run(main())
