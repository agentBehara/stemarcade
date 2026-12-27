// node facts.js <id> [lang]  -> compact fact sheet of one Teacher Board topic for a local LLM.
// Every number in it is computed by the board's own calc()/vals()/talk(), so the model only has to write prose.
const fs=require('fs'), path=require('path'); const [id,LANG='en']=process.argv.slice(2); const TD=path.join(__dirname,'../../website/teach');
const fmt=(x,d)=>{ if(!isFinite(x)) return '—'; const a=Math.abs(x); if(d==null) d=a>=100?0:a>=10?1:a>=1?2:3; return (+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}); };
let TOP; const sub=(s,v)=>s==null?'':String(s).replace(/\{(\w+)\}/g,(m,k)=>v&&v[k]!=null?v[k]:m);
const str=(k,L=LANG)=>{ const d=TOP.i18n[L]||{}, E=TOP.i18n.en||{}; return d[k]!=null?d[k]:E[k]; };
const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:noop,apply:()=>noop});
const base={fmt,clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),RAD:Math.PI/180,THEME:{},pick:a=>a[0],rint:a=>a,
 tr:()=>(k,v)=>sub(str(k),v), topic:o=>{TOP=o;}, exName:(L,ex)=>str('ex.'+ex.id), exT:(L,ex)=>str('ex.'+ex.id)};
const TB=new Proxy(base,{get:(t,k)=>k in t?t[k]:noop}); global.window=global; global.document=noop; global.navigator={};
new Function('TB',fs.readFileSync(path.join(TD,'t-'+id+'.js'),'utf8').replace(/\}\)\(\s*window\.TB\s*\);?\s*$/,'})(TB);'))(TB);
const T=TOP, strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(), out=[];
const P0={}; for(const k in T.params) P0[k]=T.params[k].v!=null?T.params[k].v:T.params[k].min;
out.push('TOPIC: '+str('name')+'  (id '+id+', subject '+(T.tab||T.subj)+')');
out.push('FORMULA: '+strip(T.formula||'')+(str('fsub')?'  —  '+strip(str('fsub')):''));
if(str('idea')) out.push('KEY IDEA: '+strip(str('idea')));
out.push('SLIDERS / CONTROLS:'); for(const k in T.params){ const q=T.params[k]; out.push('  - '+(strip(str(q.l)||String(q.l||k).replace(/^p\./,'')))+(q.u?' ('+q.u+')':'')+(q.opts?' choices: '+q.opts.map(o=>strip(str(o.l||o)||o.l||o)).join(', '):' range '+q.min+' to '+q.max)); }
out.push('EXAMPLES (in board order):');
T.examples.forEach((ex,i)=>{ const p=Object.assign({},P0,ex.set||{}); let line='  '+(i+1)+'. '+strip(str('ex.'+ex.id)||ex.id);
  try{ const r=T.calc(p,ex); if(T.vals) line+='\n     readout: '+T.vals(p,r,ex).map(a=>a.map(strip).join(': ')).join(' | ');
    if(i===0&&T.talk) line+='\n     board talking points: '+T.talk(p,r,ex).map(strip).join(' / ');
    if(i===0&&T.simple) line+='\n     simple steps: '+T.simple(p,r,ex).map(strip).join(' / '); }catch(e){ line+='  (no readout)'; }
  out.push(line); });
const ex0=T.examples[0], p0=Object.assign({},P0,ex0.set||{});
out.push('WHAT EACH SLIDER DOES (first example, readout at slider min and max):');
for(const k in T.params){ const q=T.params[k]; if(q.opts||q.min==null) continue; const row=[];
  for(const v of [q.min,q.max]){ try{ const p=Object.assign({},p0,{[k]:v}), r=T.calc(p,ex0); row.push(k+'='+v+' → '+(T.vals?T.vals(p,r,ex0).map(a=>a.map(strip).join(': ')).slice(0,5).join(' | '):'')); }catch(e){} }
  if(row.length) out.push('  - '+strip(str(q.l)||k)+':\n      '+row.join('\n      ')); }
const I={L:{},en:{}}; global.I=I; for(const s of ['phy','chem','bio','math','earth']){ try{ new Function('window',fs.readFileSync(path.join(TD,'industry-en-'+s+'.js'),'utf8').replace(/\}\)\(([^)]*)\);?\s*$/,'})(I);').replace(/^\/\/.*\n/,'').replace('(function(I)','const I=window.I;(function(I)'))(global);}catch(e){} }
const ind=I.en[id]; if(ind) out.push('INDUSTRY & CAREERS (use only these facts): '+strip(JSON.stringify(ind)));
const gm=fs.readFileSync(path.join(TD,'games-map.js'),'utf8'); out.push('HAS GAME: '+(new RegExp('["\']?\\b'+id+'["\']?\\s*:\\s*\\[').test(gm)?'yes — end with "Play a game on this"':'no — end with "try the practice problems"'));
if(T.enOnly) out.push('ENGLISH ONLY: yes');
const terms={}; for(const L of ['es','hi','te','ta']){ const d=T.i18n[L]; if(!d) continue; terms[L]={name:d.name, sliders:Object.keys(T.params).map(k=>d[T.params[k].l]).filter(Boolean), examples:T.examples.map(e=>d['ex.'+e.id]).filter(Boolean)}; }
out.push('BOARD TERMS PER LANGUAGE (use these exact words for the topic, slider and example names): '+JSON.stringify(terms));
console.log(out.join('\n'));
