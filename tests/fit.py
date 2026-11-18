import os as _os
ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'..'))
WEB=_os.path.join(ROOT,'website')
OUT=_os.path.join(ROOT,'tests','out'); _os.makedirs(OUT,exist_ok=True)
import asyncio,sys,json
from playwright.async_api import async_playwright
from seed import SEED
SIZES=[('phone-p',390,844,True),('phone-l',844,390,True),('tablet-p',820,1180,True),('tablet-l',1180,820,True),('laptop',1366,768,False),('desktop',1920,1080,False)]
tag=sys.argv[1] if len(sys.argv)>1 else 'before'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for name,w,h,touch in SIZES:
      ctx=await b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch and w<900,device_scale_factor=1)
      pg=await ctx.new_page(); await pg.add_init_script(SEED)
      await pg.goto('file://'+WEB+'/index.html'); await pg.wait_for_timeout(900)
      await pg.evaluate("window.__arcade.openGame('ohm')"); await pg.wait_for_timeout(900)
      m=await pg.evaluate("""()=>{const c=document.querySelector('#gameView canvas')||document.querySelector('canvas');const r=c.getBoundingClientRect();
        return {docH:document.documentElement.scrollHeight,vh:innerHeight,docW:document.documentElement.scrollWidth,vw:innerWidth,canvas:[Math.round(r.top),Math.round(r.width),Math.round(r.height)],stageBot:Math.round(document.querySelector('.stage').getBoundingClientRect().bottom),btnBot:Math.round(document.getElementById('buttons').getBoundingClientRect().bottom),ctlBot:Math.round(document.getElementById('controls').getBoundingClientRect().bottom)}}""")
      print(name,json.dumps(m))
      await pg.screenshot(path=f'fit_{tag}_{name}.png',full_page=False); await ctx.close()
    await b.close()
asyncio.run(main())
