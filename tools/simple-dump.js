// Prints a topic's "In simple words" steps for every example, at default values and each slider's min and max.
// node tools/simple-dump.js <id> [port=8798] [--lang=te]
const p=require('/home/claude/t/node_modules/puppeteer-core'); const id=process.argv[2], port=(process.argv[3]&&!process.argv[3].startsWith('--'))?process.argv[3]:8798, LANG=(process.argv.find(a=>a.startsWith('--lang='))||'--lang=en').slice(7);
(async()=>{ const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}); const pg=await b.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(`http://localhost:${port}/teach.html?t=${id}&lang=${LANG}&c=all`,{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,700));
  const n=await pg.evaluate(()=>document.querySelectorAll('#exs button').length);
  for(let e=0;e<n;e++){ await pg.evaluate(e=>document.querySelectorAll('#exs button')[e].click(),e); await new Promise(r=>setTimeout(r,250));
    const k=await pg.evaluate(()=>document.querySelectorAll('#params input[type=range]').length);
    const runs=[null]; for(let s=0;s<k;s++) runs.push([s,'min'],[s,'max']);
    for(const r of runs){ if(r){ await pg.evaluate(e=>document.querySelectorAll('#exs button')[e].click(),e); await new Promise(r=>setTimeout(r,150));
        await pg.evaluate(([s,w])=>{ const el=document.querySelectorAll('#params input[type=range]')[s]; el.value=el[w]; el.dispatchEvent(new Event('input',{bubbles:true})); },r); }
      await new Promise(r=>setTimeout(r,150));
      const t=await pg.evaluate(()=>{ const s=document.getElementById('simple'); return s&&!s.hidden?[...s.querySelectorAll('ol>li')].map(li=>li.textContent).join('\n'):'(no simple box)'; });
      const ex=await pg.evaluate(e=>document.querySelectorAll('#exs button')[e].textContent.trim(),e);
      const bad=/NaN|undefined|Infinity|\d\.\d{4,}/.test(t)?'  <<< CHECK':'';
      console.log(`\n== ${ex}${r?' · slider '+(r[0]+1)+' '+r[1]:' · default'}${bad}\n${t}`); } }
  if(errs.length) console.log('PAGE ERRORS',errs); await b.close(); })();
