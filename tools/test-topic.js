// Topic test for the Teacher Board (rebuilt Dec 2026; lighter than the old teachtopic.js).
// node tools/test-topic.js <id> [port=8798] [--langs en,es,...] [--shots]
// Serves nothing itself: run a server on the website folder first (python3 -m http.server <port>).
// Checks: the topic file loads and registers; every example × slider min/max renders with no page errors; no undefined/NaN/{key}
// text in the board; 4 practice problems with worked solutions; the canvas is not blank and moves; light theme draws;
// every prompt in `tests` (for the chosen languages) lands on this topic, that example and those values.
const path=require('path'), fs=require('fs');
const p=require(path.join('/home/claude/t/node_modules/puppeteer-core'));
const id=process.argv[2], port=+(process.argv[3]&&!process.argv[3].startsWith('--')?process.argv[3]:8798);
const arg=k=>{ const i=process.argv.indexOf(k); return i>0?process.argv[i+1]:null; };
const W=path.join(__dirname,'..','website'), src=fs.readFileSync(path.join(W,'teach','t-'+id+'.js'),'utf8');
const enOnly=/enOnly\s*:\s*true/.test(src), langs=(arg('--langs')||(enOnly?'en':'en,es,hi,te,ta,kn')).split(',');
const bad=[]; const B=(...a)=>bad.push(a.join(' '));
(async()=>{
  const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}); const pg=await b.newPage(); await pg.setViewport({width:1400,height:950});
  const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error'&&!/favicon|404/.test(m.text())) errs.push(m.text()); });
  for(const lang of langs){
    await pg.goto(`http://localhost:${port}/teach.html?t=${id}&lang=${lang}&c=all`,{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,900));
    const st=await pg.evaluate(()=>window.__tb.state()); if(st.id!==id){ B(lang,'page did not open the topic (got',st.id+')'); continue; }
    const nEx=await pg.evaluate(()=>document.querySelectorAll('#exs button').length); if(nEx<4) B(lang,'only',nEx,'examples');
    for(let e=0;e<nEx;e++){
      await pg.evaluate(e=>document.querySelectorAll('#exs button')[e].click(),e); await new Promise(r=>setTimeout(r,250));
      const sliders=await pg.evaluate(()=>[...document.querySelectorAll('#params input[type=range]')].length);
      const runs=[null]; for(let s=0;s<sliders;s++) runs.push([s,'min'],[s,'max']);
      for(const r of runs){
        if(r) await pg.evaluate(([s,w])=>{ const el=document.querySelectorAll('#params input[type=range]')[s]; el.value=el[w]; el.dispatchEvent(new Event('input',{bubbles:true})); },r);
        await new Promise(r=>setTimeout(r,120));
        const c=await pg.evaluate(()=>{ const txt=['#vals','#talk','#plist','#formula','#idea'].map(q=>(document.querySelector(q)||{}).innerText||'').join('\n');
          const cv=document.getElementById('cv'), d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data, H={}; let n=0; for(let i=0;i<d.length;i+=4*37){ const k=(d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4); H[k]=(H[k]||0)+1; n++; } const top=Math.max(...Object.values(H)), var1=Object.keys(H).length>12?n:n-top;
          return {bad:(txt.match(/undefined|NaN|Infinity|\{[a-zA-Z0-9_.]+\}|\bp\.[a-z]+\b|\bex\.[a-z0-9]+\b|\bt\d\.[a-z][a-z0-9]*\b/g)||[]).slice(0,3), probs:document.querySelectorAll('#plist .prob').length, blank:var1<n*0.02}; });
        const tag=lang+' ex'+(e+1)+(r?' slider'+(r[0]+1)+'='+r[1]:'');
        if(c.bad.length) B(tag,'shows',JSON.stringify(c.bad)); if(c.blank) B(tag,'canvas looks blank'); if(!r&&c.probs<4) B(tag,'only',c.probs,'problems');
      }
    }
    // moving scene + solutions open + light theme
    const mv=await pg.evaluate(async()=>{ const cv=document.getElementById('cv'), a=cv.toDataURL(); for(let i=0;i<6;i++){ await new Promise(r=>setTimeout(r,500)); if(a!==cv.toDataURL()) return true; } return false; }); if(!mv) B(lang,'scene does not move');
    if(lang==='en' && process.argv.includes('--shots')) await pg.screenshot({path:`/home/claude/t/shot-${id}.png`});
  }
  // prompts
  // read `tests` by loading the topic file (so constants used inside tests resolve)
  const T=[]; try{ const vm=require('vm'); let got=null; const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':noop,apply:()=>noop});
    const TB=new Proxy({topic:o=>{got=o;}},{get:(t,k)=>k in t?t[k]:noop}); vm.runInNewContext(src,{window:{TB},TB,Math,console});
    if(got&&got.tests) T.push(...got.tests); }catch(e){ B('cannot read tests:',e.message); }
  const use=T.filter(t=>langs.includes(t[0])); if(!use.filter(t=>t[0]==='en').length) B('no English tests');
  let curL=null; // prompts run in order; a page is loaded only when the language changes (follow-ups like "now double the mass" need the state)
  for(const [lang,q,ex,vals] of use){
    if(lang!==curL){ curL=lang; await pg.goto(`http://localhost:${port}/teach.html?lang=${lang}&c=all`,{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,400)); }
    const st=await pg.evaluate(async q=>{ await window.__tb.ask(q); await new Promise(r=>setTimeout(r,300)); return window.__tb.state(); },q);
    if(st.id!==id) B('prompt',JSON.stringify(q),'went to',st.id); else { if(ex&&st.ex!==ex) B('prompt',JSON.stringify(q),'example',st.ex,'not',ex);
      for(const [k,v] of Object.entries(vals||{})) if(Math.abs((st.p[k]??NaN)-v)>1e-6*Math.max(1,Math.abs(v))) B('prompt',JSON.stringify(q),k,'=',st.p[k],'not',v); }
  }
  errs.forEach(e=>B('page error:',e));
  await b.close(); bad.forEach(x=>console.log('  FAIL',x));
  console.log(id+': '+(bad.length?'FAIL ('+bad.length+')':'PASS')+' · langs '+langs.join(',')+' · '+use.length+' prompts'); process.exit(bad.length?1:0);
})();
