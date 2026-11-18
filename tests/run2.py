import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio, sys, json
from playwright.async_api import async_playwright
from seed import SEED
URL='file://'+WEB+'/index.html'
R={
 'eqmotion':[('set','a',4),('act','go'),('wait',6)],
 'energy':[('set','h',31),('act','go'),('wait',9)],
 'workenergy':[('set','F',400),('act','go'),('wait',4.5)],
 'vectors':[('set','th',37),('act','go'),('wait',5)],
 'projectile':[('set','th',60.5),('act','go'),('wait',3.5)],
 'friction':[('set','th',32),('act','go'),('wait',3)],
 'angmom':[('set','r',0.45),('act','go'),('wait',2.6)],
 'flotation':[('set','M',320),('act','go'),('wait',3.4)],
 'stokes':[('set','r',1.4),('act','go'),('wait',3.2)],
 'zeroth':[('act','aq'),('js',"__arcade.s.setVal('k',__arcade.s.data.T.indexOf(__arcade.s.data.aq))"),('act','tank'),('wait',1),('act','join')],
 'stefan':[('set','T',1150),('act','go')],
 'cooling':[('set','t',11),('act','go'),('wait',2.5)],
 'equipartition':[('js',"(()=>{const s=__arcade.s,g=__arcade.cur.GASES[s.data.gi];s.setVal('Q',Math.round(g.f/2*8.314*40/5)*5);return g.f})()"),('act','go')],
 'echo':[('act','ping'),('wait',1.6),('js',"__arcade.s.setVal('n',__arcade.s.data.depth)"),('act','drop'),('wait',3)],
 'shm':[('set','L',0.995),('set','m',3),('act','go'),('wait',3)],
 'doppler':[('set','v',31),('act','go'),('wait',3)],
 'tir':[('set','a',40),('act','go')],
 'prism':[('js',"__arcade.s.setVal('i',__arcade.s.data.iT)"),('act','go')],
 'interference':[('set','d',0.2),('act','go')],
 'diffraction':[('set','a',40),('act','go')],
 'brewster':[('set','th',53),('act','go')],
 'joule':[('set','R',28),('act','go'),('wait',4.6)],
 'fleming':[('set','B',0),('set','I',0),('act','go'),('wait',1.8),('set','I',1),('act','go')],
 'gauss':[('js',"__arcade.s.setVal('Q',__arcade.s.data.Q)"),('set','R',4.5),('act','go')],
 'wheatstone':[('js',"__arcade.s.setVal('R',__arcade.s.data.X/2)"),('js',"Math.abs(__arcade.cur.defl(__arcade.s))<0.02"),('js',"__arcade.s.setVal('X',__arcade.s.data.X)"),('act','go')],
 'potentiometer':[('js',"__arcade.s.setVal('l',(__arcade.s.data.E/0.02).toFixed(1))"),('js',"Math.abs(__arcade.cur.defl(__arcade.s))<0.02"),('js',"__arcade.s.setVal('E',__arcade.s.data.E)"),('act','go')],
 'biot':[('set','N',80),('set','I',2),('act','go')],
 'ampere':[('set','n',2),('set','I',4),('act','go')],
 'photoelectric':[('set','L',370),('set','B',8),('act','go')],
 'debroglie':[('set','V',600),('act','go')],
 'bohr':[('js',"(()=>{const s=__arcade.s,c=__arcade.cur;const u=c.LINES.find(l=>l[0]===s.data.tg[0])[1];s.setVal('hi',u);s.setVal('lo',2);})()"),('act','go'),('wait',1.8),('js',"(()=>{const s=__arcade.s,c=__arcade.cur;const u=c.LINES.find(l=>l[0]===s.data.tg[1])[1];s.setVal('hi',u);s.setVal('lo',2);})()"),('act','go')],
}
SHOT={}
FAIL={'photoelectric':[('set','L',600),('set','B',10),('act','go')],'bohr':[('set','hi',3),('set','lo',1),('act','go'),('wait',1.8)],'joule':[('set','R',20),('act','go')],'fleming':[('set','B',0),('set','I',1),('act','go'),('wait',1.4)],'ampere':[('set','n',1),('set','I',8),('act','go')],'tir':[('set','a',45),('act','go')],'prism':[('js',"__arcade.s.setVal('i',__arcade.s.data.iT+8)"),('act','go')],'flotation':[('set','M',330),('act','go'),('wait',3.4)],'zeroth':[('js',"__arcade.s.setVal('k',(__arcade.s.data.T.indexOf(__arcade.s.data.aq)+1)%4)"),('act','join'),('wait',1.8)],'eqmotion':[('set','a',3),('act','go'),('wait',6)],'projectile':[('set','th',29.5),('act','go'),('wait',3)],'friction':[('set','th',35),('act','go'),('wait',3)]}
async def run(pg,gid,steps,shot=0):
  shot_done=[False]
  await pg.evaluate(f"__arcade.openGame('{gid}')"); await pg.wait_for_timeout(300)
  out=[]
  for st in steps:
    if st[0]=='set': await pg.evaluate(f"__arcade.s.setVal('{st[1]}',{json.dumps(st[2])})")
    elif st[0]=='act':
      await pg.evaluate(f"__arcade.cur.action(__arcade.s,'{st[1]}')"); await pg.wait_for_timeout(150)
      if shot and not shot_done[0]: await pg.wait_for_timeout(int(shot*1000)); await pg.screenshot(path=OUT+f'/n_{gid}.png'); shot_done[0]=True
    elif st[0]=='wait': await pg.wait_for_timeout(int(st[1]*1000))
    elif st[0]=='js': out.append(await pg.evaluate(st[1]))
  await pg.wait_for_timeout(300)
  return await pg.evaluate('__arcade.s.done'), out, await pg.evaluate("document.getElementById('tip').innerText")
async def main():
  only=sys.argv[1:]
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1100,'height':1300}); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.add_init_script(SEED); await pg.goto(URL); await pg.wait_for_timeout(700)
    ok=0; ids=[k for k in R if not only or k in only]
    for gid in ids:
      if gid in FAIL:
        done,_,tip=await run(pg,gid,FAIL[gid]); print(' fail-path',gid,'won?' ,done,'|',tip[:110].replace('\n',' '))
      done,out,tip=await run(pg,gid,R[gid],SHOT.get(gid,0.8))
      print('WIN ' if done else 'FAIL',gid,out,'' if done else tip[:160]); ok+=done
    print('won',ok,'/',len(ids)); print('errors',errs[:8]); await b.close()
asyncio.run(main())
