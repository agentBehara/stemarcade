// Algorithm Complexity (Big-O growth race, tractable vs intractable, heuristics) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='complexity', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1⁠');
const J=s=>NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s);
const tx=(k,v)=>J(tx0(k,v));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const CL=['1','log n','n','n log n','n²','2ⁿ'], ci=v=>Math.max(0,CL.indexOf(v));
const sup=s=>String(s).replace(/[-\d]/g,d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
// numbers from their log10, so 2¹⁰⁰ and 99! stay finite
const bigL=l=>{ if(!isFinite(l)) return '∞'; if(l<7) return fmt(Math.round(Math.pow(10,l))); const e=Math.floor(l), m=Math.pow(10,l-e); return fmt(m,2)+' × 10'+sup(e); };
const lg2=n=>Math.log2(Math.max(1,n));
const l10=(k,n)=>k===0?0:k===1?Math.log10(Math.max(1,lg2(n))):k===2?Math.log10(n):k===3?Math.log10(Math.max(1,n*lg2(n))):k===4?2*Math.log10(n):n*Math.log10(2);
const lfact=n=>{ let s=0; for(let i=2;i<=n;i++) s+=Math.log10(i); return s; };
// time for 10^l operations at 10^9 per second
const tstr=l=>{ const s=Math.pow(10,l-9); if(s<1e-6) return fmt(s*1e9,3)+' ns'; if(s<1e-3) return fmt(s*1e6,3)+' µs'; if(s<1) return fmt(s*1e3,3)+' ms'; if(s<60) return fmt(s,3)+' s';
  if(s<3600) return fmt(s/60,3)+' '+tx('u.min'); if(s<86400) return fmt(s/3600,3)+' '+tx('u.h'); if(s<3.156e7) return fmt(s/86400,3)+' '+tx('u.d'); return bigL(l-9-Math.log10(3.156e7))+' '+tx('u.y'); };
const PTS=[[0.08,0.3],[0.9,0.2],[0.35,0.85],[0.62,0.12],[0.2,0.6],[0.78,0.7],[0.5,0.45],[0.95,0.9],[0.12,0.05],[0.4,0.25],[0.7,0.95],[0.28,0.4]];
TB.topic({
id:ID, subj:'math', ord:149, short:'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
hint:[],
route:[{re:'big[- ]?o\\b|big o notation|time complexity|algorithm(ic)? complexity|order of growth|growth rate of algorithms|tractable|intractable|travel?ling salesman|heuristic|o\\(n\\)|o\\(n log n\\)|o\\(log n\\)|o\\(n²\\)|o\\(n\\^2\\)|o\\(2\\^n\\)|notaci[oó]n o grande|complejidad (de|del) algoritmo|problema del viajante|bigo|समय जटिलता|बिग[- ]ओ|ट्रैवलिंग सेल्समैन|కాల సంక్లిష్టత|బిగ్[- ]ఓ|ప్రయాణ విక్రేత|நேரச் சிக்கலான|பிக்[- ]ஓ|பயண விற்பனையாளர்|ಸಮಯ ಸಂಕೀರ್ಣತೆ|ಬಿಗ್[- ]ಓ|ಪ್ರಯಾಣ ಮಾರಾಟಗಾರ',s:18}],
formula:'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
params:{ m:{l:'p.m',choice:CL}, n:{l:'p.n',u:'',min:1,max:100,step:1} },
examples:[
  {id:'race',set:{m:CL[4],n:20}},
  {id:'contacts',set:{m:CL[1],n:64}},
  {id:'sort',set:{m:CL[3],n:32}},
  {id:'delivery',set:{m:CL[4],n:8}},
  {id:'password',set:{m:CL[5],n:40}}
],
calc(p){ const k=ci(p.m), n=Math.round(clamp(+p.n||1,1,100)), L=CL.map((_,i)=>l10(i,n));
  const bin=Math.ceil(Math.log2(n+1)), bub=n*(n-1)/2, mer=Math.max(1,n*Math.ceil(lg2(n))), rt=n<3?0:lfact(n-1)-Math.log10(2);
  return {k,n,L,bin,bub,mer,rt,nn:n*n}; },
vals(p,r,ex){ const id=ex.id, o=[[tx('v.steps',{c:'O('+CL[r.k]+')'}),bigL(r.L[r.k])],[tx('v.time'),tstr(r.L[r.k])]];
  if(id==='contacts') o.push([tx('v.lin'),fmt(r.n)],[tx('v.bin'),fmt(r.bin)]);
  else if(id==='sort') o.push([tx('v.bub'),fmt(r.bub)],[tx('v.mer'),fmt(r.mer)]);
  else if(id==='delivery') o.push([tx('v.routes'),r.n<3?'1':bigL(r.rt)],[tx('v.all'),r.n<3?'—':tstr(r.rt)],[tx('v.nn'),fmt(r.nn)]);
  else if(id==='password') o.push([tx('v.keys'),'2'+sup(r.n)+' = '+bigL(r.L[5])],[tx('v.all'),tstr(r.L[5])]);
  else o.push(['n²',fmt(r.n*r.n)],['2ⁿ',bigL(r.L[5])]);
  return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, n=r.n, S=(k,v)=>tx('sw.'+k,v), B=l=>l<7?bigL(l):S('digits',{d:fmt(Math.floor(l)+1)}), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(['race','contacts','sort','delivery','password'].includes(id)?id:'race',{n}));
  out.push(S('idea'));
  out.push(id==='race'?S('raceC',{n,nn:fmt(n*n),B:B(r.L[5]),t:tstr(r.L[5])})
    :id==='contacts'?S('contactsC',{n,b:r.bin})
    :id==='sort'?S('sortC',{u:fmt(r.bub),m:fmt(r.mer)})
    :id==='delivery'?(n<3?S('delivery1'):S('deliveryC',{B:B(r.rt),t:tstr(r.rt),q:fmt(r.nn)}))
    :S('passwordC',{B:B(r.L[5]),t:tstr(r.L[5])}));
  out.push(id==='delivery'?S('explStops'):id==='password'?S('explBits'):S('bigwin'));
  out.push(S(id==='race'?'tryRace':'tryNum'));
  return out; },
talk(p,r,ex){ const id=ex.id, o={n:fmt(r.n),b:fmt(r.bin),u:fmt(r.bub),m:fmt(r.mer),r:r.n<3?'1':bigL(r.rt),a:r.n<3?'—':tstr(r.rt),q:fmt(r.nn),k:bigL(r.L[5]),t:tstr(r.L[5]),s2:fmt(r.n*r.n),c:'O('+CL[r.k]+')',x:bigL(r.L[r.k]),y:tstr(r.L[r.k])};
  return [tx('t1.'+id,o),tx('t2.'+r.k,o),tx('t3.'+id),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, n=r.n, grow=done?1:Math.min(1,(t%6)/3);
  sky(c,W,H); label(c,tx('ex.'+id),300,24,THEME.gold,17);
  if(id==='race'){ const x0=110, x1=570, top=12;
    txt(c,tx('c.scale'),x0,58,THEME.muted,12,'left',460);
    for(let i=0;i<6;i++){ const y=86+i*66, l=r.L[i], f=Math.min(1,l/top), on=i===r.k;
      c.fillStyle=THEME.panel; rr(c,x0,y,x1-x0,40,8); c.fill();
      const bw=Math.max(8,(x1-x0)*f*grow); c.fillStyle=on?THEME.gold:['#4db6ac','#4fc3f7','#aed581','#ffd54f','#ff8a65','#f06292'][i]; rr(c,x0,y,bw,40,8); c.fill();
      txt(c,'O('+CL[i]+')',x0-8,y+20,on?THEME.gold:ink,15,'right',100);
      txt(c,bigL(l),bw>150?x0+12:x0+bw+10,y+20,bw>150?'#1e2240':ink,14,'left',300);
      if(l>top&&grow>=1) txt(c,'⇢ 🔥',x1+4,y+20,THEME.force,16,'left',40); }
    label(c,tx('c.tract'),300,500,THEME.good,14);
  } else if(id==='contacts'){ const cols=10, cw=46, ch=26, x0=70, y0=66, steps=done?r.n:Math.floor(t*8)%(r.n+8), bs=done?r.bin:Math.floor(t*1.2)%(r.bin+3);
    let lo=0, hi=r.n-1; for(let s=0;s<Math.min(bs,r.bin);s++){ const mid=(lo+hi)>>1; if(mid<r.n-1) lo=mid+1; else break; }
    for(let i=0;i<r.n;i++){ const x=x0+(i%cols)*cw, y=y0+Math.floor(i/cols)*ch*1.15, seen=i<Math.min(steps,r.n), inr=i>=lo&&i<=hi;
      c.fillStyle=seen?'rgba(255,95,168,0.35)':THEME.panel; rr(c,x,y,cw-4,ch,5); c.fill(); if(inr){ c.strokeStyle=THEME.good; c.lineWidth=2; rr(c,x,y,cw-4,ch,5); c.stroke(); }
      txt(c,String(i+1),x+(cw-4)/2,y+ch/2,i===r.n-1?THEME.gold:ink,11); }
    label(c,'🔍 '+tx('c.lin',{s:fmt(Math.min(steps,r.n)),n:fmt(r.n)}),300,410,THEME.force,15);
    label(c,'✂️ '+tx('c.bin',{s:fmt(Math.min(bs,r.bin)),b:fmt(r.bin)}),300,450,THEME.good,15);
    label(c,tx('c.target'),300,490,THEME.muted,13);
  } else if(id==='sort'){ const rows=Math.max(1,r.n-1), lv=Math.max(1,Math.ceil(lg2(r.n)));
    const fr=done?rows:Math.floor(grow*rows);
    const bw=260, bh=260, x0=30, y0=90;
    for(let i=0;i<rows;i++){ const w=bw*(rows-i)/rows, h=bh/rows; c.fillStyle=i<fr?'#ff8a65':THEME.panel; c.fillRect(x0,y0+i*h,w,Math.max(1,h-0.5)); }
    txt(c,tx('c.bub'),x0+bw/2,y0-18,'#ff8a65',14,'center',260);
    const x1=320, lh=Math.min(48,bh/lv), fl=done?lv:Math.floor(grow*lv);
    for(let i=0;i<lv;i++){ const parts=Math.pow(2,i+1), pw=bw/Math.min(parts,64); c.fillStyle=i<fl?THEME.good:THEME.panel; for(let j=0;j<Math.min(parts,64);j++) c.fillRect(x1+j*pw,y0+i*lh,Math.max(1,pw-1.5),lh-4); }
    txt(c,tx('c.mer'),x1+bw/2,y0-18,THEME.good,14,'center',260);
    label(c,tx('c.cmp',{u:fmt(r.bub),m:fmt(r.mer)}),300,420,THEME.gold,15);
    label(c,tx('c.lv',{l:fmt(lv),n:fmt(r.n)}),300,465,THEME.muted,13);
  } else if(id==='delivery'){ const N=Math.min(r.n,12), X=i=>50+PTS[i][0]*500, Y=i=>80+PTS[i][1]*300;
    // nearest-neighbour tour from city 0
    const tour=[0], used=new Set([0]); while(tour.length<N){ const a=tour[tour.length-1]; let b=-1, bd=1e9; for(let j=0;j<N;j++) if(!used.has(j)){ const d=Math.hypot(X(a)-X(j),Y(a)-Y(j)); if(d<bd){ bd=d; b=j; } } tour.push(b); used.add(b); }
    const sh=done?N:Math.floor(t*2)%(N+3); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath();
    for(let i=0;i<Math.min(sh,N);i++){ const a=tour[i]; i?c.lineTo(X(a),Y(a)):c.moveTo(X(a),Y(a)); } if(sh>=N&&N>1) c.lineTo(X(0),Y(0)); c.stroke();
    for(let i=0;i<N;i++){ c.fillStyle=i===0?THEME.force:THEME.vel; c.beginPath(); c.arc(X(i),Y(i),i===0?11:8,0,7); c.fill(); }
    txt(c,'🏭',X(0),Y(0)-22,ink,18); if(r.n>N) txt(c,tx('c.moreC',{k:fmt(r.n-N)}),300,396,THEME.muted,13);
    label(c,tx('c.routes',{r:r.n<3?'1':bigL(r.rt)}),300,430,THEME.force,15); label(c,tx('c.nn',{q:fmt(r.nn)}),300,472,THEME.good,15);
  } else { const sh=Math.min(r.n,100), cols=20, cs=22, x0=300-cols*cs/2, on=done?sh:Math.floor(t*14)%(sh+10);
    txt(c,'🔒',300,70,ink,34);
    for(let i=0;i<sh;i++){ const x=x0+(i%cols)*cs, y=104+Math.floor(i/cols)*cs; c.fillStyle=i<on?THEME.vel:THEME.panel; c.fillRect(x,y,cs-3,cs-3); txt(c,i<on?((i*7+3)%2?'1':'0'):'',x+(cs-3)/2,y+(cs-3)/2,'#1e2240',10); }
    label(c,tx('c.bits',{n:fmt(r.n),k:bigL(r.L[5])}),300,260,THEME.gold,16);
    label(c,tx('c.alltime',{t:tstr(r.L[5])}),300,310,THEME.force,15);
    label(c,tx('c.plus1'),300,360,THEME.muted,13); label(c,tx('c.safe'),300,410,THEME.good,13); }
  // right: the growth table at this n
  c.fillStyle=THEME.panel; rr(c,612,56,336,300,12); c.fill();
  txt(c,tx('c.tab',{n:fmt(n)}),626,76,THEME.muted,13,'left',300);
  for(let i=0;i<6;i++){ const y=110+i*40, on=i===r.k; if(on){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,y-17,328,34); }
    txt(c,'O('+CL[i]+')',626,y,on?THEME.gold:ink,14,'left',90); txt(c,bigL(r.L[i]),812,y,on?THEME.gold:ink,13,'right',100); txt(c,tstr(r.L[i]),940,y,i>4?THEME.force:THEME.good,12,'right',124); }
  txt(c,tx('c.speed'),626,346,THEME.muted,11,'left',300);
  readout(c,this.vals(p,r,ex).map(a=>a[0]+': '+a[1]),612,370); },
problems(p,r,ex){ const id=ex.id, n=fmt(r.n); let cur;
  if(id==='contacts') cur={from:true,q:tx('q1.contacts',{n}),steps:[tx('s1.lin',{n}),tx('s1.bin',{n,b:fmt(r.bin)})],ans:tx('a1.contacts',{n,b:fmt(r.bin)})};
  else if(id==='sort') cur={from:true,q:tx('q1.sort',{n}),steps:[`${n} × ${fmt(r.n-1)} ÷ 2 = ${fmt(r.bub)}`,`${n} × ⌈log₂ ${n}⌉ = ${fmt(r.mer)}`],ans:tx('a1.sort',{u:fmt(r.bub),m:fmt(r.mer)})};
  else if(id==='delivery') cur={from:true,q:tx('q1.delivery',{n}),steps:[`(${n} − 1)! ÷ 2 = ${r.n<3?'1':bigL(r.rt)}`,tx('s1.del',{a:r.n<3?'—':tstr(r.rt)}),tx('s1.nn',{q:fmt(r.nn)})],ans:tx('a1.delivery',{r:r.n<3?'1':bigL(r.rt),q:fmt(r.nn)})};
  else if(id==='password') cur={from:true,q:tx('q1.password',{n}),steps:[`2${sup(r.n)} = ${bigL(r.L[5])}`,`${bigL(r.L[5])} ÷ 10⁹ /s = ${tstr(r.L[5])}`],ans:tstr(r.L[5])};
  else cur={from:true,q:tx('q1.race',{n,c:'O('+CL[r.k]+')'}),steps:[tx('s1.race',{c:'O('+CL[r.k]+')',x:bigL(r.L[r.k])}),`${bigL(r.L[r.k])} ÷ 10⁹ /s = ${tstr(r.L[r.k])}`],ans:tstr(r.L[r.k])};
  const E=pick([['5n² + 3n + 7','5n²','O(n²)'],['2n + 100','2n','O(n)'],['n³ ÷ 2 + 40n²','n³ ÷ 2','O(n³)'],['4 · 2ⁿ + n⁵','4 · 2ⁿ','O(2ⁿ)'],['3n log n + 9n','3n log n','O(n log n)']]);
  const q2={q:tx('q2',{e:E[0]}),steps:[tx('s2a',{t:E[1]}),tx('s2b')],ans:E[2]};
  const cl=pick([['n',2],['n²',4],['n³',8]]), t0=pick([2,3,5]);
  const q3={q:tx('q3',{c:'O('+cl[0]+')',t:t0}),steps:[tx('s3a',{c:cl[0],f:cl[1]}),`${t0} × ${cl[1]} = ${t0*cl[1]} s`],ans:(t0*cl[1])+' s'};
  const N4=pick([50,1000,1000000,4000]), b4=Math.ceil(Math.log2(N4+1));
  const q4={q:tx('q4',{n:fmt(N4)}),steps:[tx('s4a'),`2${sup(b4-1)} = ${fmt(Math.pow(2,b4-1))} < ${fmt(N4+1)} ≤ 2${sup(b4)} = ${fmt(Math.pow(2,b4))}`],ans:tx('a4',{b:b4})};
  const k5=pick([5,6,8,10]), f5=Math.round(Math.pow(10,lfact(k5-1))/2);
  const q5={q:tx('q5',{k:k5}),steps:[`(${k5} − 1)! ÷ 2 = ${fmt(f5)}`,tx('s5')],ans:tx('a5',{r:fmt(f5)})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase();
  const m=low.match(/o\(\s*(n\s*log\s*n|log\s*n|n\^?2|n²|2\^n|2ⁿ|n|1)\s*\)/); if(m){ const s=m[1].replace(/\s+/g,' '); const v=/n log n/.test(s)?CL[3]:/log/.test(s)?CL[1]:/2\^n|2ⁿ/.test(s)?CL[5]:/n\^?2|n²/.test(s)?CL[4]:s==='1'?CL[0]:CL[2]; setP('m',v,'O('+v+')'); }
  const bare=nums.filter(n=>!n.kind&&n.v>=1&&n.v<=100&&!(m&&(n.v===2||n.v===1))); if(bare.length){ const b=bare[bare.length-1]; setP('n',b.v); b.kind='used'; } },
tests:[
  ["en","big o growth race: n = 20, highlight O(n²)","race",{"m":CL[4],"n":20}],
  ["en","time complexity of searching 64 phone contacts: linear vs binary, O(log n)","contacts",{"m":CL[1],"n":64}],
  ["en","time complexity: bubble sort vs merge sort for 32 class marks","sort",{"m":CL[3],"n":32}],
  ["en","brute force vs heuristic: delivery van with 8 shops, how many routes","delivery",{"n":8}],
  ["en","brute force a 40-bit password key, intractable O(2^n)","password",{"m":CL[5],"n":40}],
  ["es","notación o grande: buscar en 50 contactos del teléfono","contacts",{"n":50}],
  ["es","complejidad: ruta de entregas con 10 tiendas, fuerza bruta o heurística","delivery",{"n":10}],
  ["hi","समय जटिलता: 30 अंकों की बबल छँटाई और मर्ज छँटाई","sort",{"n":30}],
  ["hi","समय जटिलता: 48 बिट पासवर्ड को आज़माना","password",{"n":48}],
  ["te","కాల సంక్లిష్టత: 100 ఫోన్ కాంటాక్టుల శోధన","contacts",{"n":100}],
  ["te","కాల సంక్లిష్టత: 9 దుకాణాలకు డెలివరీ వ్యాన్","delivery",{"n":9}],
  ["ta","நேரச் சிக்கலான தன்மை: வளர்ச்சிப் பந்தயம், n = 25","race",{"n":25}],
  ["ta","நேரச் சிக்கலான தன்மை: 56 பிட் கடவுச்சொல்","password",{"n":56}],
  ["kn","ಸಮಯ ಸಂಕೀರ್ಣತೆ: 16 ಅಂಕಗಳ ಬಬಲ್ ವಿಂಗಡಣೆ ಮತ್ತು ಮರ್ಜ್ ವಿಂಗಡಣೆ","sort",{"n":16}],
  ["kn","ಸಮಯ ಸಂಕೀರ್ಣತೆ: ಬೆಳವಣಿಗೆ ಓಟ, n = 12","race",{"n":12}]
],
i18n:{
 en:{
  "sw.digits":"a {d}-digit number","sw.race":"Six ways of working race as the input size n grows. We look at n = {n}.","sw.contacts":"You search {n} phone contacts for one name.","sw.sort":"A teacher sorts {n} marks into order.","sw.delivery":"A delivery van must visit {n} stops and come back.","sw.password":"A lock uses a {n}-bit key ({n} on/off switches). A thief tries every key.","sw.idea":"<b>Big-O</b> describes how fast the work grows as the problem gets bigger: steady (1), slow (log n), in step (n), faster (n²) or explosive (2ⁿ).","sw.raceC":"At n = {n}: n × n = {nn} steps, but 2ⁿ = <b>{B}</b> steps ({t} on a fast computer).","sw.contactsC":"Checking one by one may take all {n} steps. Halving a sorted list each time (binary search) needs at most <b>{b}</b>.","sw.sortC":"Bubble sort (compare neighbours, repeat) uses up to {u} comparisons; merge sort (split, sort, merge) about <b>{m}</b>.","sw.delivery1":"With so few stops there is only 1 route.","sw.deliveryC":"There are {B} different round trips ({t} to check them all). A quick rule, \"always go to the nearest stop\", takes only about <b>{q}</b> steps but may not be the best route.","sw.passwordC":"The number of possible keys is 2ⁿ: <b>{B}</b>. Trying them all at a billion per second takes {t}. Each extra bit doubles the time, which is why long keys keep data safe.","sw.explStops":"Growth like this is explosive: a few more stops make it far too slow even for computers (<b>intractable</b>).","sw.explBits":"Growth like this is explosive: a few more bits make it far too slow even for computers (<b>intractable</b>).","sw.bigwin":"For big n, the slower-growing method wins by a huge margin.","sw.tryRace":"Try it: move n up and watch the 2ⁿ lane leave the chart.","sw.tryNum":"Try it: move n up and watch the numbers grow.",
  "name":"Algorithm Complexity: Big-O, Tractable and Intractable Problems",
  "fsub":"Big-O tells how the number of steps grows with the input size n; polynomial growth is tractable, exponential growth is not",
  "idea":"Big-O notation describes how an algorithm's work grows as the input size n grows, ignoring constants and smaller terms: 5n² + 3n + 7 is O(n²). From slowest-growing to fastest: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Problems solvable in polynomial time are called tractable; for intractable problems such as checking every route of a travelling salesman, we use heuristics that give a good answer quickly but not always the best one.",
  "p.m":"growth class O(…)","p.n":"input size n",
  "ex.race":"🏁 Growth race of six classes","ex.contacts":"📱 Searching phone contacts","ex.sort":"📊 Sorting class marks","ex.delivery":"🚚 Delivery route (travelling salesman)","ex.password":"🔒 Trying every password key",
  "v.steps":"steps for {c}","v.time":"time at 10⁹ steps/s","v.lin":"linear search, worst case","v.bin":"binary search, worst case","v.bub":"bubble sort comparisons","v.mer":"merge sort ≈ comparisons","v.routes":"routes to check","v.all":"time to try all","v.nn":"nearest-neighbour steps ≈ n²","v.keys":"keys",
  "u.min":"minutes","u.h":"hours","u.d":"days","u.y":"years",
  "c.scale":"steps (log scale: each mark ×10)","c.tract":"polynomial = tractable · exponential = intractable","c.lin":"linear: {s} of {n} checks","c.bin":"binary: {s} of {b} halvings","c.target":"worst case: the last contact",
  "c.bub":"bubble sort ≈ n²/2","c.mer":"merge sort ≈ n log₂ n","c.cmp":"bubble {u} vs merge {m} comparisons","c.lv":"{l} levels of halving for n = {n}",
  "c.moreC":"+ {k} more stops","c.routes":"exact: {r} routes to check","c.nn":"heuristic: always go to the nearest ≈ {q} steps",
  "c.bits":"{n} bits → {k} keys","c.alltime":"all keys at 10⁹/s: {t}","c.plus1":"each extra bit doubles the work","c.safe":"long keys are safe because 2ⁿ is intractable",
  "c.tab":"growth table at n = {n}","c.speed":"time at 10⁹ steps per second",
  "t1.race":"At n = {n}: n² = {s2} steps but 2ⁿ = {k} steps ({t}). The exponential lane leaves the chart.",
  "t1.contacts":"Among {n} contacts, linear search may check all {n}; binary search on the sorted list needs at most {b} checks.",
  "t1.sort":"Sorting {n} marks: bubble sort makes up to {u} comparisons, merge sort about {m}.",
  "t1.delivery":"With {n} stops there are {r} different round trips ({a} to try them all). The nearest-neighbour heuristic needs only about {q} steps.",
  "t1.password":"A {n}-bit key has {k} possible values: trying them all at 10⁹ per second takes {t}.",
  "t2.0":"O(1): the same few steps whatever n is, like reading a[0] from a list.","t2.1":"O(log n): each step halves the problem, as in binary search. Doubling n adds just one step.","t2.2":"O(n): one pass over the data, as in linear search. Doubling n doubles the time.",
  "t2.3":"O(n log n): the best general sorting algorithms, such as merge sort. Slightly more than linear.","t2.4":"O(n²): a loop inside a loop, as in bubble sort. Doubling n makes it 4 times slower — still tractable.","t2.5":"O(2ⁿ): try every subset or every key. Adding one item doubles the time — intractable for large n.",
  "t3.race":"Ask: a computer gets 1000 times faster. How much bigger can n be for O(n)? For O(2ⁿ)? (×1000 vs only +10)",
  "t3.contacts":"Ask: why must the list be sorted before binary search can work?",
  "t3.sort":"Ask: for 10 marks bubble sort is fine. When does merge sort's advantage really matter?",
  "t3.delivery":"Ask: the heuristic route is quick, but is it always the shortest? Can you find a better one on the map?",
  "t3.password":"Ask: which helps more against guessing, a faster computer or one more character in the password?",
  "t4":"Big-O keeps only the fastest-growing term and drops constants: 3n² + 100n + 7 is O(n²), because for large n the n² term wins.",
  "t5":"Tractable: solvable in polynomial time (n, n², n³ …). Intractable: only exponential or factorial algorithms are known, so we use heuristics. Some problems, like the halting problem, cannot be solved at all.",
  "q1.race":"On the board: n = {n}. How many steps does an {c} algorithm take, and how long at 10⁹ steps per second?","s1.race":"{c} at this n: {x} steps",
  "q1.contacts":"On the board: {n} sorted contacts. Worst-case checks for linear search and for binary search?","s1.lin":"linear: check every contact, up to {n}","s1.bin":"binary: halve until one is left: ⌈log₂({n} + 1)⌉ = {b}","a1.contacts":"linear {n}, binary {b}",
  "q1.sort":"On the board: {n} marks. Compare the comparisons made by bubble sort (n(n − 1)/2) and merge sort (≈ n⌈log₂ n⌉).","a1.sort":"bubble {u}, merge ≈ {m}",
  "q1.delivery":"On the board: a van leaves the depot and visits {n} − 1 shops, then returns. How many different round trips must brute force check?","s1.del":"at 10⁹ routes per second: {a}","s1.nn":"heuristic (nearest neighbour): about n² = {q} steps","a1.delivery":"{r} routes; heuristic ≈ {q} steps",
  "q1.password":"On the board: a {n}-bit key. How long does trying every key take at 10⁹ keys per second?",
  "q2":"Give the Big-O of an algorithm that takes {e} steps.","s2a":"fastest-growing term: {t}","s2b":"drop the constant factor",
  "q3":"An {c} program takes {t} s for some input. About how long for an input twice as big?","s3a":"doubling n multiplies {c} by {f}",
  "q4":"Binary search on {n} sorted items: what is the largest number of checks?","s4a":"each check halves what is left","a4":"{b} checks",
  "q5":"A delivery van must visit {k} places (start included) and return. How many different round trips are there? Why do real apps use a heuristic?","s5":"factorial growth is intractable: a heuristic gives a good route fast","a5":"{r} round trips"
 },
 es:{
  "sw.digits":"un número de {d} cifras","sw.race":"Seis formas de trabajar compiten a medida que crece el tamaño de la entrada n. Miramos n = {n}.","sw.contacts":"Buscas un nombre entre {n} contactos del teléfono.","sw.sort":"Un docente ordena {n} notas.","sw.delivery":"Una furgoneta de reparto debe visitar {n} paradas y volver.","sw.password":"Una cerradura usa una clave de {n} bits ({n} interruptores de encendido/apagado). Un ladrón prueba todas las claves.","sw.idea":"La <b>O grande</b> describe lo rápido que crece el trabajo cuando el problema se hace más grande: constante (1), lento (log n), al mismo paso (n), más rápido (n²) o explosivo (2ⁿ).","sw.raceC":"Con n = {n}: n × n = {nn} pasos, pero 2ⁿ = <b>{B}</b> pasos ({t} en un ordenador rápido).","sw.contactsC":"Mirar uno a uno puede llevar los {n} pasos. Partiendo por la mitad una lista ordenada cada vez (búsqueda binaria) hacen falta como mucho <b>{b}</b>.","sw.sortC":"El método de la burbuja (comparar vecinos, repetir) usa hasta {u} comparaciones; el de mezcla (dividir, ordenar, juntar) unas <b>{m}</b>.","sw.delivery1":"Con tan pocas paradas solo hay 1 ruta.","sw.deliveryC":"Hay {B} recorridos de ida y vuelta distintos ({t} para revisarlos todos). Una regla rápida, \"ir siempre a la parada más cercana\", solo lleva unos <b>{q}</b> pasos, pero puede que no dé la mejor ruta.","sw.passwordC":"El número de claves posibles es 2ⁿ: <b>{B}</b>. Probarlas todas a mil millones por segundo lleva {t}. Cada bit más duplica el tiempo; por eso las claves largas protegen los datos.","sw.explStops":"Un crecimiento así es explosivo: unas pocas paradas más lo hacen demasiado lento incluso para los ordenadores (<b>intratable</b>).","sw.explBits":"Un crecimiento así es explosivo: unos pocos bits más lo hacen demasiado lento incluso para los ordenadores (<b>intratable</b>).","sw.bigwin":"Para n grande, el método que crece más despacio gana por muchísimo.","sw.tryRace":"Pruébalo: sube n y mira cómo la calle de 2ⁿ se sale del gráfico.","sw.tryNum":"Pruébalo: sube n y mira cómo crecen los números.",
  "name":"Complejidad de algoritmos: O grande, problemas tratables e intratables",
  "fsub":"la O grande dice cómo crece el número de pasos con el tamaño n de la entrada; el crecimiento polinómico es tratable, el exponencial no",
  "idea":"La notación O grande describe cómo crece el trabajo de un algoritmo al crecer el tamaño n de la entrada, sin constantes ni términos menores: 5n² + 3n + 7 es O(n²). Del crecimiento más lento al más rápido: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Los problemas que se resuelven en tiempo polinómico son tratables; para los intratables, como revisar todas las rutas del problema del viajante, se usan heurísticas que dan una buena respuesta rápido, aunque no siempre la mejor.",
  "p.m":"clase de crecimiento O(…)","p.n":"tamaño de la entrada n",
  "ex.race":"🏁 Carrera de seis clases de crecimiento","ex.contacts":"📱 Buscar contactos del teléfono","ex.sort":"📊 Ordenar notas de la clase","ex.delivery":"🚚 Ruta de reparto (viajante)","ex.password":"🔒 Probar todas las claves",
  "v.steps":"pasos de {c}","v.time":"tiempo a 10⁹ pasos/s","v.lin":"búsqueda lineal, peor caso","v.bin":"búsqueda binaria, peor caso","v.bub":"comparaciones de burbuja","v.mer":"comparaciones de mezcla ≈","v.routes":"rutas a revisar","v.all":"tiempo para probar todas","v.nn":"pasos del vecino más cercano ≈ n²","v.keys":"claves",
  "u.min":"minutos","u.h":"horas","u.d":"días","u.y":"años",
  "c.scale":"pasos (escala logarítmica: cada marca ×10)","c.tract":"polinómico = tratable · exponencial = intratable","c.lin":"lineal: {s} de {n} revisiones","c.bin":"binaria: {s} de {b} mitades","c.target":"peor caso: el último contacto",
  "c.bub":"burbuja ≈ n²/2","c.mer":"mezcla ≈ n log₂ n","c.cmp":"burbuja {u} frente a mezcla {m} comparaciones","c.lv":"{l} niveles de división para n = {n}",
  "c.moreC":"+ {k} paradas más","c.routes":"exacto: {r} rutas a revisar","c.nn":"heurística: ir siempre a la más cercana ≈ {q} pasos",
  "c.bits":"{n} bits → {k} claves","c.alltime":"todas las claves a 10⁹/s: {t}","c.plus1":"cada bit extra duplica el trabajo","c.safe":"las claves largas son seguras porque 2ⁿ es intratable",
  "c.tab":"tabla de crecimiento con n = {n}","c.speed":"tiempo a 10⁹ pasos por segundo",
  "t1.race":"Con n = {n}: n² = {s2} pasos, pero 2ⁿ = {k} pasos ({t}). El carril exponencial se sale del gráfico.",
  "t1.contacts":"Entre {n} contactos, la búsqueda lineal puede revisar los {n}; la binaria en la lista ordenada necesita como máximo {b}.",
  "t1.sort":"Ordenar {n} notas: el método burbuja hace hasta {u} comparaciones, la mezcla unas {m}.",
  "t1.delivery":"Con {n} paradas hay {r} recorridos distintos ({a} para probarlos todos). La heurística del vecino más cercano necesita solo unos {q} pasos.",
  "t1.password":"Una clave de {n} bits tiene {k} valores posibles: probarlos todos a 10⁹ por segundo lleva {t}.",
  "t2.0":"O(1): los mismos pocos pasos sea cual sea n, como leer a[0] de una lista.","t2.1":"O(log n): cada paso parte el problema por la mitad, como la búsqueda binaria. Duplicar n añade un solo paso.","t2.2":"O(n): una pasada por los datos, como la búsqueda lineal. Duplicar n duplica el tiempo.",
  "t2.3":"O(n log n): los mejores algoritmos generales de ordenación, como la mezcla. Algo más que lineal.","t2.4":"O(n²): un bucle dentro de otro, como el método burbuja. Duplicar n lo hace 4 veces más lento; sigue siendo tratable.","t2.5":"O(2ⁿ): probar cada subconjunto o cada clave. Un elemento más duplica el tiempo: intratable para n grande.",
  "t3.race":"Pregunta: una computadora es 1000 veces más rápida. ¿Cuánto mayor puede ser n con O(n)? ¿Y con O(2ⁿ)? (×1000 frente a solo +10)",
  "t3.contacts":"Pregunta: ¿por qué la lista debe estar ordenada para usar la búsqueda binaria?",
  "t3.sort":"Pregunta: con 10 notas el método burbuja basta. ¿Cuándo importa de verdad la ventaja de la mezcla?",
  "t3.delivery":"Pregunta: la ruta heurística es rápida, pero ¿es siempre la más corta? ¿Encuentras una mejor en el mapa?",
  "t3.password":"Pregunta: ¿qué ayuda más contra los intentos, una computadora más rápida o un carácter más en la contraseña?",
  "t4":"La O grande conserva solo el término que crece más rápido y quita las constantes: 3n² + 100n + 7 es O(n²), porque para n grande gana el término n².",
  "t5":"Tratable: se resuelve en tiempo polinómico (n, n², n³ …). Intratable: solo se conocen algoritmos exponenciales o factoriales, así que se usan heurísticas. Algunos problemas, como el de la parada, no tienen solución.",
  "q1.race":"En la pizarra: n = {n}. ¿Cuántos pasos da un algoritmo {c} y cuánto tarda a 10⁹ pasos por segundo?","s1.race":"{c} con esta n: {x} pasos",
  "q1.contacts":"En la pizarra: {n} contactos ordenados. ¿Revisiones en el peor caso con búsqueda lineal y con binaria?","s1.lin":"lineal: revisar cada contacto, hasta {n}","s1.bin":"binaria: dividir a la mitad hasta que quede uno: ⌈log₂({n} + 1)⌉ = {b}","a1.contacts":"lineal {n}, binaria {b}",
  "q1.sort":"En la pizarra: {n} notas. Compara las comparaciones del método burbuja (n(n − 1)/2) y de la mezcla (≈ n⌈log₂ n⌉).","a1.sort":"burbuja {u}, mezcla ≈ {m}",
  "q1.delivery":"En la pizarra: una furgoneta sale del almacén, visita {n} − 1 tiendas y vuelve. ¿Cuántos recorridos distintos debe revisar la fuerza bruta?","s1.del":"a 10⁹ rutas por segundo: {a}","s1.nn":"heurística (vecino más cercano): unos n² = {q} pasos","a1.delivery":"{r} rutas; heurística ≈ {q} pasos",
  "q1.password":"En la pizarra: una clave de {n} bits. ¿Cuánto tarda probar todas las claves a 10⁹ por segundo?",
  "q2":"Da la O grande de un algoritmo que hace {e} pasos.","s2a":"término que crece más rápido: {t}","s2b":"quita el factor constante",
  "q3":"Un programa {c} tarda {t} s con cierta entrada. ¿Cuánto tarda aproximadamente con una entrada el doble de grande?","s3a":"duplicar n multiplica {c} por {f}",
  "q4":"Búsqueda binaria en {n} elementos ordenados: ¿cuál es el máximo de revisiones?","s4a":"cada revisión parte por la mitad lo que queda","a4":"{b} revisiones",
  "q5":"Una furgoneta debe visitar {k} lugares (incluido el inicio) y volver. ¿Cuántos recorridos distintos hay? ¿Por qué las apps reales usan una heurística?","s5":"el crecimiento factorial es intratable: una heurística da una buena ruta rápido","a5":"{r} recorridos"
 },
 hi:{
  "sw.digits":"{d} अंकों वाली एक संख्या","sw.race":"इनपुट का आकार n बढ़ने पर काम करने के छह तरीकों की दौड़ होती है। हम n = {n} देखते हैं।","sw.contacts":"आप फ़ोन के {n} संपर्कों में एक नाम खोजते हैं।","sw.sort":"एक शिक्षक {n} अंकों को क्रम से लगाते हैं।","sw.delivery":"एक डिलीवरी वैन को {n} पड़ावों पर जाकर वापस आना है।","sw.password":"एक ताला {n}-बिट कुंजी ({n} ऑन/ऑफ़ स्विच) इस्तेमाल करता है। एक चोर हर कुंजी आज़माता है।","sw.idea":"<b>बिग-ओ</b> बताता है कि समस्या बड़ी होने पर काम कितनी तेज़ी से बढ़ता है: स्थिर (1), धीमा (log n), साथ-साथ (n), तेज़ (n²) या विस्फोटक (2ⁿ)।","sw.raceC":"n = {n} पर: n × n = {nn} चरण, पर 2ⁿ = <b>{B}</b> चरण (तेज़ कंप्यूटर पर {t})।","sw.contactsC":"एक-एक करके जाँचने में पूरे {n} चरण लग सकते हैं। क्रम वाली सूची को हर बार आधा करने (द्विभाजन खोज) में ज़्यादा से ज़्यादा <b>{b}</b> चरण लगते हैं।","sw.sortC":"बबल छँटाई (पड़ोसियों की तुलना, बार-बार) में {u} तक तुलनाएँ होती हैं; मर्ज छँटाई (बाँटो, छाँटो, जोड़ो) में लगभग <b>{m}</b>।","sw.delivery1":"इतने कम पड़ावों के साथ केवल 1 मार्ग है।","sw.deliveryC":"{B} अलग-अलग चक्कर वाले मार्ग हैं (सब जाँचने में {t})। एक तेज़ नियम, \"हमेशा सबसे पास वाले पड़ाव पर जाओ\", में केवल लगभग <b>{q}</b> चरण लगते हैं, पर ज़रूरी नहीं कि वह सबसे अच्छा मार्ग हो।","sw.passwordC":"संभव कुंजियों की संख्या 2ⁿ है: <b>{B}</b>। एक अरब प्रति सेकंड की दर से सब आज़माने में {t} लगते हैं। हर अतिरिक्त बिट समय दोगुना कर देता है, इसीलिए लंबी कुंजियाँ डेटा सुरक्षित रखती हैं।","sw.explStops":"ऐसी वृद्धि विस्फोटक है: कुछ और पड़ाव इसे कंप्यूटरों के लिए भी बहुत धीमा बना देते हैं (<b>असाध्य</b>)।","sw.explBits":"ऐसी वृद्धि विस्फोटक है: कुछ और बिट इसे कंप्यूटरों के लिए भी बहुत धीमा बना देते हैं (<b>असाध्य</b>)।","sw.bigwin":"बड़े n के लिए धीमी बढ़त वाला तरीका बहुत भारी अंतर से जीतता है।","sw.tryRace":"करके देखिए: n बढ़ाइए और 2ⁿ वाली पट्टी को चार्ट से बाहर जाते देखिए।","sw.tryNum":"करके देखिए: n बढ़ाइए और संख्याओं को बढ़ते देखिए।",
  "name":"एल्गोरिदम जटिलता: बिग-ओ, सुसाध्य और असाध्य समस्याएँ",
  "fsub":"बिग-ओ बताता है कि इनपुट आकार n बढ़ने पर चरणों की संख्या कैसे बढ़ती है; बहुपद वृद्धि सुसाध्य है, घातांकी वृद्धि नहीं",
  "idea":"बिग-ओ संकेतन बताता है कि इनपुट आकार n बढ़ने पर एल्गोरिदम का काम कैसे बढ़ता है; स्थिरांक और छोटे पद छोड़ दिए जाते हैं: 5n² + 3n + 7 = O(n²)। सबसे धीमी से सबसे तेज़ वृद्धि: O(1), O(lo⁠g n), O(n), O(n lo⁠g n), O(n²), O(2ⁿ)। बहुपद समय में हल होने वाली समस्याएँ सुसाध्य कहलाती हैं; ट्रैवलिंग सेल्समैन के हर रास्ते की जाँच जैसी असाध्य समस्याओं के लिए अनुमानी (ह्यूरिस्टिक) विधियाँ जल्दी अच्छा, पर हमेशा सबसे अच्छा नहीं, उत्तर देती हैं।",
  "p.m":"वृद्धि वर्ग O(…)","p.n":"इनपुट आकार n",
  "ex.race":"🏁 छह वृद्धि वर्गों की दौड़","ex.contacts":"📱 फ़ोन संपर्कों में खोज","ex.sort":"📊 कक्षा के अंक छाँटना","ex.delivery":"🚚 डिलीवरी मार्ग (ट्रैवलिंग सेल्समैन)","ex.password":"🔒 हर पासवर्ड कुंजी आज़माना",
  "v.steps":"{c} के चरण","v.time":"10⁹ चरण/s पर समय","v.lin":"रैखिक खोज, सबसे बुरी स्थिति","v.bin":"द्विभाजन खोज, सबसे बुरी स्थिति","v.bub":"बबल छँटाई की तुलनाएँ","v.mer":"मर्ज छँटाई ≈ तुलनाएँ","v.routes":"जाँचने वाले मार्ग","v.all":"सब आज़माने का समय","v.nn":"निकटतम पड़ोसी के चरण ≈ n²","v.keys":"कुंजियाँ",
  "u.min":"मिनट","u.h":"घंटे","u.d":"दिन","u.y":"वर्ष",
  "c.scale":"चरण (लघुगणकीय पैमाना: हर निशान ×10)","c.tract":"बहुपद = सुसाध्य · घातांकी = असाध्य","c.lin":"रैखिक: {n} में से {s} जाँचें","c.bin":"द्विभाजन: {b} में से {s} आधे","c.target":"सबसे बुरी स्थिति: अंतिम संपर्क",
  "c.bub":"बबल छँटाई ≈ n²/2","c.mer":"मर्ज छँटाई ≈ n lo⁠g₂ n","c.cmp":"बबल {u} बनाम मर्ज {m} तुलनाएँ","c.lv":"n = {n} के लिए आधा करने के {l} स्तर",
  "c.moreC":"+ {k} और पड़ाव","c.routes":"सटीक: {r} मार्ग जाँचने हैं","c.nn":"अनुमानी: सदा निकटतम पर जाओ ≈ {q} चरण",
  "c.bits":"{n} बिट → {k} कुंजियाँ","c.alltime":"10⁹/s पर सब कुंजियाँ: {t}","c.plus1":"हर अतिरिक्त बिट काम दोगुना करता है","c.safe":"लंबी कुंजियाँ सुरक्षित हैं क्योंकि 2ⁿ असाध्य है",
  "c.tab":"n = {n} पर वृद्धि तालिका","c.speed":"10⁹ चरण प्रति सेकंड पर समय",
  "t1.race":"n = {n} पर: n² = {s2} चरण, पर 2ⁿ = {k} चरण ({t})। घातांकी लेन चार्ट से बाहर निकल जाती है।",
  "t1.contacts":"{n} संपर्कों में रैखिक खोज सभी {n} जाँच सकती है; क्रमबद्ध सूची पर द्विभाजन खोज को अधिकतम {b} जाँचें चाहिए।",
  "t1.sort":"{n} अंक छाँटना: बबल छँटाई {u} तक तुलनाएँ करती है, मर्ज छँटाई लगभग {m}।",
  "t1.delivery":"{n} पड़ावों के {r} अलग-अलग चक्कर हैं (सब आज़माने में {a})। निकटतम पड़ोसी अनुमानी विधि को लगभग {q} चरण ही चाहिए।",
  "t1.password":"{n} बिट कुंजी के {k} संभव मान हैं: 10⁹ प्रति सेकंड पर सब आज़माने में {t} लगते हैं।",
  "t2.0":"O(1): n कुछ भी हो, वही कुछ चरण, जैसे सूची से a[0] पढ़ना।","t2.1":"O(lo⁠g n): हर चरण समस्या को आधा करता है, जैसे द्विभाजन खोज। n दोगुना करने पर बस एक चरण बढ़ता है।","t2.2":"O(n): आँकड़ों पर एक बार चलना, जैसे रैखिक खोज। n दोगुना तो समय दोगुना।",
  "t2.3":"O(n lo⁠g n): मर्ज छँटाई जैसी सबसे अच्छी सामान्य छँटाई। रैखिक से थोड़ा अधिक।","t2.4":"O(n²): लूप के भीतर लूप, जैसे बबल छँटाई। n दोगुना करने पर 4 गुना धीमा — फिर भी सुसाध्य।","t2.5":"O(2ⁿ): हर उपसमुच्चय या हर कुंजी आज़माना। एक वस्तु जोड़ने पर समय दोगुना — बड़े n पर असाध्य।",
  "t3.race":"पूछें: कंप्यूटर 1000 गुना तेज़ हो जाए। O(n) के लिए n कितना बड़ा हो सकता है? O(2ⁿ) के लिए? (×1000 बनाम केवल +10)",
  "t3.contacts":"पूछें: द्विभाजन खोज से पहले सूची क्रमबद्ध क्यों होनी चाहिए?",
  "t3.sort":"पूछें: 10 अंकों के लिए बबल छँटाई ठीक है। मर्ज छँटाई का लाभ सचमुच कब मायने रखता है?",
  "t3.delivery":"पूछें: अनुमानी मार्ग जल्दी मिलता है, पर क्या वह हमेशा सबसे छोटा है? क्या नक्शे पर बेहतर मार्ग मिल सकता है?",
  "t3.password":"पूछें: अनुमान लगाने के विरुद्ध क्या अधिक मदद करता है, तेज़ कंप्यूटर या पासवर्ड में एक और अक्षर?",
  "t4":"बिग-ओ केवल सबसे तेज़ बढ़ने वाला पद रखता है और स्थिरांक हटाता है: 3n² + 100n + 7 = O(n²), क्योंकि बड़े n पर n² पद जीतता है।",
  "t5":"सुसाध्य: बहुपद समय (n, n², n³ …) में हल। असाध्य: केवल घातांकी या क्रमगुणित एल्गोरिदम ज्ञात हैं, इसलिए अनुमानी विधियाँ। रुकने की समस्या जैसी कुछ समस्याएँ हल ही नहीं हो सकतीं।",
  "q1.race":"बोर्ड पर: n = {n}। {c} एल्गोरिदम कितने चरण लेता है, और 10⁹ चरण प्रति सेकंड पर कितना समय?","s1.race":"इस n पर {c}: {x} चरण",
  "q1.contacts":"बोर्ड पर: {n} क्रमबद्ध संपर्क। रैखिक और द्विभाजन खोज में सबसे बुरी स्थिति की जाँचें?","s1.lin":"रैखिक: हर संपर्क जाँचो, {n} तक","s1.bin":"द्विभाजन: एक बचने तक आधा करो: ⌈lo⁠g₂({n} + 1)⌉ = {b}","a1.contacts":"रैखिक {n}, द्विभाजन {b}",
  "q1.sort":"बोर्ड पर: {n} अंक। बबल छँटाई (n(n − 1)/2) और मर्ज छँटाई (≈ n⌈lo⁠g₂ n⌉) की तुलनाओं की तुलना करो।","a1.sort":"बबल {u}, मर्ज ≈ {m}",
  "q1.delivery":"बोर्ड पर: एक वैन गोदाम से निकलकर {n} − 1 दुकानों पर जाती है और लौटती है। बल-प्रयोग (हर विकल्प) से कितने चक्कर जाँचने होंगे?","s1.del":"10⁹ मार्ग प्रति सेकंड पर: {a}","s1.nn":"अनुमानी (निकटतम पड़ोसी): लगभग n² = {q} चरण","a1.delivery":"{r} मार्ग; अनुमानी ≈ {q} चरण",
  "q1.password":"बोर्ड पर: {n} बिट कुंजी। 10⁹ कुंजियाँ प्रति सेकंड पर हर कुंजी आज़माने में कितना समय?",
  "q2":"{e} चरण लेने वाले एल्गोरिदम का बिग-ओ बताओ।","s2a":"सबसे तेज़ बढ़ने वाला पद: {t}","s2b":"स्थिर गुणक हटाओ",
  "q3":"एक {c} प्रोग्राम किसी इनपुट पर {t} s लेता है। दोगुने बड़े इनपुट पर लगभग कितना?","s3a":"n दोगुना करने पर {c} {f} गुना होता है",
  "q4":"{n} क्रमबद्ध वस्तुओं पर द्विभाजन खोज: अधिकतम कितनी जाँचें?","s4a":"हर जाँच बचे हुए को आधा करती है","a4":"{b} जाँचें",
  "q5":"एक डिलीवरी वैन को {k} स्थानों (आरंभ सहित) पर जाकर लौटना है। कितने अलग चक्कर हैं? असली ऐप अनुमानी विधि क्यों अपनाते हैं?","s5":"क्रमगुणित वृद्धि असाध्य है: अनुमानी विधि जल्दी अच्छा मार्ग देती है","a5":"{r} चक्कर"
 },
 te:{
  "sw.digits":"{d} అంకెల సంఖ్య","sw.race":"ఇన్‌పుట్ పరిమాణం n పెరిగే కొద్దీ ఆరు పని పద్ధతులు పోటీ పడతాయి. n = {n} చూద్దాం.","sw.contacts":"మీరు ఫోన్‌లోని {n} కాంటాక్ట్‌లలో ఒక పేరు వెతుకుతారు.","sw.sort":"ఒక ఉపాధ్యాయుడు {n} మార్కులను క్రమంలో అమరుస్తారు.","sw.delivery":"ఒక డెలివరీ వ్యాన్ {n} స్టాప్‌లకు వెళ్లి తిరిగి రావాలి.","sw.password":"ఒక తాళం {n}-బిట్ కీని ({n} ఆన్/ఆఫ్ స్విచ్‌లు) వాడుతుంది. ఒక దొంగ ప్రతి కీని ప్రయత్నిస్తాడు.","sw.idea":"సమస్య పెద్దదయ్యే కొద్దీ పని ఎంత వేగంగా పెరుగుతుందో <b>బిగ్-ఓ</b> చెబుతుంది: స్థిరం (1), నెమ్మది (log n), సమానంగా (n), వేగంగా (n²) లేదా విస్ఫోటకంగా (2ⁿ).","sw.raceC":"n = {n} వద్ద: n × n = {nn} దశలు, కానీ 2ⁿ = <b>{B}</b> దశలు (వేగవంతమైన కంప్యూటర్‌లో {t}).","sw.contactsC":"ఒక్కొక్కటిగా చూస్తే మొత్తం {n} దశలు పట్టవచ్చు. క్రమంలో ఉన్న జాబితాను ప్రతిసారి సగం చేస్తే (ద్విభాగ శోధన) గరిష్ఠంగా <b>{b}</b> దశలు చాలు.","sw.sortC":"బబుల్ క్రమీకరణ (పక్కపక్కవి పోల్చడం, మళ్లీ మళ్లీ) {u} వరకు పోలికలు చేస్తుంది; మెర్జ్ క్రమీకరణ (విడదీసి, క్రమపరిచి, కలపడం) సుమారు <b>{m}</b>.","sw.delivery1":"ఇంత తక్కువ స్టాప్‌లతో ఒకే ఒక్క మార్గం ఉంది.","sw.deliveryC":"వేర్వేరు తిరుగు ప్రయాణాల సంఖ్య: {B} (అన్నిటినీ సరిచూడడానికి {t}). \"ఎప్పుడూ దగ్గరి స్టాప్‌కు వెళ్లు\" అనే త్వరిత నియమానికి సుమారు <b>{q}</b> దశలే పడతాయి, కానీ అది అత్యుత్తమ మార్గం కాకపోవచ్చు.","sw.passwordC":"సాధ్యమైన కీల సంఖ్య 2ⁿ: <b>{B}</b>. సెకనుకు వంద కోట్ల వేగంతో అన్నిటినీ ప్రయత్నించడానికి {t} పడుతుంది. ప్రతి అదనపు బిట్ సమయాన్ని రెట్టింపు చేస్తుంది, అందుకే పొడవైన కీలు డేటాను సురక్షితంగా ఉంచుతాయి.","sw.explStops":"ఇలాంటి పెరుగుదల విస్ఫోటకం: మరికొన్ని స్టాప్‌లు దాన్ని కంప్యూటర్లకు కూడా చాలా నెమ్మదిగా చేస్తాయి (<b>అసాధ్యమైనది</b>).","sw.explBits":"ఇలాంటి పెరుగుదల విస్ఫోటకం: మరికొన్ని బిట్‌లు దాన్ని కంప్యూటర్లకు కూడా చాలా నెమ్మదిగా చేస్తాయి (<b>అసాధ్యమైనది</b>).","sw.bigwin":"పెద్ద n కి, నెమ్మదిగా పెరిగే పద్ధతి చాలా పెద్ద తేడాతో గెలుస్తుంది.","sw.tryRace":"ప్రయత్నించండి: n ని పెంచి, 2ⁿ దారి చార్ట్ బయటకు వెళ్లడం చూడండి.","sw.tryNum":"ప్రయత్నించండి: n ని పెంచి, సంఖ్యలు పెరగడం చూడండి.",
  "name":"అల్గారిథం సంక్లిష్టత: బిగ్-ఓ, సాధ్యమైన, అసాధ్యమైన సమస్యలు",
  "fsub":"ఇన్‌పుట్ పరిమాణం n పెరిగితే దశల సంఖ్య ఎలా పెరుగుతుందో బిగ్-ఓ చెబుతుంది; బహుపది వృద్ధి సాధ్యం, ఘాతీయ వృద్ధి కాదు",
  "idea":"ఇన్‌పుట్ పరిమాణం n పెరిగినప్పుడు అల్గారిథం పని ఎలా పెరుగుతుందో బిగ్-ఓ సంకేతం వర్ణిస్తుంది; స్థిరాంకాలు, చిన్న పదాలు వదిలేస్తాం: 5n² + 3n + 7 = O(n²). నెమ్మది నుంచి వేగవంతమైన వృద్ధి: O(1), O(lo⁠g n), O(n), O(n lo⁠g n), O(n²), O(2ⁿ). బహుపది కాలంలో పరిష్కరించగల సమస్యలు సాధ్యమైనవి; ప్రయాణ విక్రేత సమస్యలో ప్రతి మార్గం తనిఖీ వంటి అసాధ్యమైన వాటికి అనుమాన పద్ధతులు (హ్యూరిస్టిక్) త్వరగా మంచి జవాబు ఇస్తాయి, కానీ ఎప్పుడూ ఉత్తమం కాదు.",
  "p.m":"వృద్ధి తరగతి O(…)","p.n":"ఇన్‌పుట్ పరిమాణం n",
  "ex.race":"🏁 ఆరు వృద్ధి తరగతుల పందెం","ex.contacts":"📱 ఫోన్ కాంటాక్టుల్లో శోధన","ex.sort":"📊 తరగతి మార్కుల క్రమీకరణ","ex.delivery":"🚚 డెలివరీ మార్గం (ప్రయాణ విక్రేత)","ex.password":"🔒 ప్రతి పాస్‌వర్డ్ కీ ప్రయత్నం",
  "v.steps":"{c} దశలు","v.time":"10⁹ దశలు/s వద్ద కాలం","v.lin":"రేఖీయ శోధన, చెత్త స్థితి","v.bin":"ద్విభాగ శోధన, చెత్త స్థితి","v.bub":"బబుల్ క్రమీకరణ పోలికలు","v.mer":"మెర్జ్ క్రమీకరణ ≈ పోలికలు","v.routes":"తనిఖీ చేయాల్సిన మార్గాలు","v.all":"అన్నీ ప్రయత్నించే కాలం","v.nn":"సమీప పొరుగు దశలు ≈ n²","v.keys":"కీలు",
  "u.min":"నిమిషాలు","u.h":"గంటలు","u.d":"రోజులు","u.y":"సంవత్సరాలు",
  "c.scale":"దశలు (సంవర్గమాన మాపనం: ప్రతి గుర్తు ×10)","c.tract":"బహుపది = సాధ్యం · ఘాతీయ = అసాధ్యం","c.lin":"రేఖీయ: {n} లో {s} తనిఖీలు","c.bin":"ద్విభాగ: {b} లో {s} సగాలు","c.target":"చెత్త స్థితి: చివరి కాంటాక్ట్",
  "c.bub":"బబుల్ ≈ n²/2","c.mer":"మెర్జ్ ≈ n lo⁠g₂ n","c.cmp":"బబుల్ {u} vs మెర్జ్ {m} పోలికలు","c.lv":"n = {n} కి సగం చేసే {l} స్థాయిలు",
  "c.moreC":"+ మరో {k} మజిలీలు","c.routes":"ఖచ్చితం: {r} మార్గాలు తనిఖీ","c.nn":"అనుమాన పద్ధతి: ఎప్పుడూ దగ్గరిదానికి ≈ {q} దశలు",
  "c.bits":"{n} బిట్లు → {k} కీలు","c.alltime":"10⁹/s వద్ద అన్ని కీలు: {t}","c.plus1":"ప్రతి అదనపు బిట్ పనిని రెట్టింపు చేస్తుంది","c.safe":"2ⁿ అసాధ్యం కాబట్టి పొడవైన కీలు సురక్షితం",
  "c.tab":"n = {n} వద్ద వృద్ధి పట్టిక","c.speed":"సెకనుకు 10⁹ దశల వద్ద కాలం",
  "t1.race":"n = {n} వద్ద: n² = {s2} దశలు, కానీ 2ⁿ = {k} దశలు ({t}). ఘాతీయ దారి పటం దాటి పోతుంది.",
  "t1.contacts":"{n} కాంటాక్టుల్లో రేఖీయ శోధన అన్నీ {n} తనిఖీ చేయవచ్చు; క్రమ జాబితాపై ద్విభాగ శోధనకు గరిష్ఠంగా {b} తనిఖీలు చాలు.",
  "t1.sort":"{n} మార్కుల క్రమీకరణ: బబుల్ {u} వరకు పోలికలు, మెర్జ్ సుమారు {m}.",
  "t1.delivery":"{n} మజిలీలకు {r} వేర్వేరు చుట్టు ప్రయాణాలు (అన్నీ ప్రయత్నించడానికి {a}). సమీప పొరుగు అనుమాన పద్ధతికి సుమారు {q} దశలే.",
  "t1.password":"{n} బిట్ కీకి {k} సాధ్య విలువలు: సెకనుకు 10⁹ చొప్పున అన్నీ ప్రయత్నించడానికి {t}.",
  "t2.0":"O(1): n ఎంతైనా అవే కొన్ని దశలు, జాబితా నుంచి a[0] చదవడం లాగా.","t2.1":"O(lo⁠g n): ప్రతి దశ సమస్యను సగం చేస్తుంది, ద్విభాగ శోధన లాగా. n రెట్టింపైతే ఒక్క దశే పెరుగుతుంది.","t2.2":"O(n): దత్తాంశంపై ఒకసారి నడక, రేఖీయ శోధన లాగా. n రెట్టింపైతే కాలం రెట్టింపు.",
  "t2.3":"O(n lo⁠g n): మెర్జ్ వంటి ఉత్తమ సాధారణ క్రమీకరణలు. రేఖీయం కంటే కొద్దిగా ఎక్కువ.","t2.4":"O(n²): లూప్ లోపల లూప్, బబుల్ లాగా. n రెట్టింపైతే 4 రెట్లు నెమ్మది — అయినా సాధ్యమే.","t2.5":"O(2ⁿ): ప్రతి ఉపసమితి లేదా ప్రతి కీ ప్రయత్నం. ఒక అంశం పెరిగితే కాలం రెట్టింపు — పెద్ద n కి అసాధ్యం.",
  "t3.race":"అడగండి: కంప్యూటర్ 1000 రెట్లు వేగమైతే O(n) కి n ఎంత పెరగవచ్చు? O(2ⁿ) కి? (×1000 vs కేవలం +10)",
  "t3.contacts":"అడగండి: ద్విభాగ శోధనకు ముందు జాబితా ఎందుకు క్రమంలో ఉండాలి?",
  "t3.sort":"అడగండి: 10 మార్కులకు బబుల్ చాలు. మెర్జ్ లాభం నిజంగా ఎప్పుడు ముఖ్యం?",
  "t3.delivery":"అడగండి: అనుమాన మార్గం త్వరగా వస్తుంది, కానీ ఎప్పుడూ అతి చిన్నదేనా? పటంలో మెరుగైనది కనుగొనగలరా?",
  "t3.password":"అడగండి: ఊహించి ప్రయత్నించడాన్ని ఆపడానికి ఏది ఎక్కువ సహాయం, వేగమైన కంప్యూటరా లేక పాస్‌వర్డ్‌లో మరో అక్షరమా?",
  "t4":"బిగ్-ఓ అతి వేగంగా పెరిగే పదాన్నే ఉంచి స్థిరాంకాలను వదిలేస్తుంది: 3n² + 100n + 7 = O(n²), ఎందుకంటే పెద్ద n కి n² పదం గెలుస్తుంది.",
  "t5":"సాధ్యం: బహుపది కాలంలో (n, n², n³ …) పరిష్కారం. అసాధ్యం: ఘాతీయ లేదా క్రమగుణిత అల్గారిథంలే తెలుసు, కాబట్టి అనుమాన పద్ధతులు. ఆగే సమస్య వంటి కొన్నింటికి పరిష్కారమే లేదు.",
  "q1.race":"బోర్డుపై: n = {n}. {c} అల్గారిథం ఎన్ని దశలు తీసుకుంటుంది, సెకనుకు 10⁹ దశల వద్ద ఎంత కాలం?","s1.race":"ఈ n వద్ద {c}: {x} దశలు",
  "q1.contacts":"బోర్డుపై: {n} క్రమ కాంటాక్టులు. రేఖీయ, ద్విభాగ శోధనల్లో చెత్త స్థితి తనిఖీలు?","s1.lin":"రేఖీయ: ప్రతి కాంటాక్ట్ తనిఖీ, {n} వరకు","s1.bin":"ద్విభాగ: ఒకటి మిగిలే వరకు సగం: ⌈lo⁠g₂({n} + 1)⌉ = {b}","a1.contacts":"రేఖీయ {n}, ద్విభాగ {b}",
  "q1.sort":"బోర్డుపై: {n} మార్కులు. బబుల్ (n(n − 1)/2), మెర్జ్ (≈ n⌈lo⁠g₂ n⌉) పోలికలను సరిపోల్చండి.","a1.sort":"బబుల్ {u}, మెర్జ్ ≈ {m}",
  "q1.delivery":"బోర్డుపై: ఒక వ్యాన్ గోదాము నుంచి {n} − 1 దుకాణాలకు వెళ్లి తిరిగి వస్తుంది. బలప్రయోగం ఎన్ని చుట్టు ప్రయాణాలు తనిఖీ చేయాలి?","s1.del":"సెకనుకు 10⁹ మార్గాల వద్ద: {a}","s1.nn":"అనుమాన పద్ధతి (సమీప పొరుగు): సుమారు n² = {q} దశలు","a1.delivery":"{r} మార్గాలు; అనుమాన పద్ధతి ≈ {q} దశలు",
  "q1.password":"బోర్డుపై: {n} బిట్ కీ. సెకనుకు 10⁹ కీల చొప్పున ప్రతి కీ ప్రయత్నించడానికి ఎంత కాలం?",
  "q2":"{e} దశలు తీసుకునే అల్గారిథం బిగ్-ఓ చెప్పండి.","s2a":"అతి వేగంగా పెరిగే పదం: {t}","s2b":"స్థిర గుణకాన్ని వదిలేయండి",
  "q3":"ఒక {c} ప్రోగ్రామ్ ఒక ఇన్‌పుట్‌కు {t} s తీసుకుంటుంది. రెట్టింపు పెద్ద ఇన్‌పుట్‌కు సుమారు ఎంత?","s3a":"n రెట్టింపైతే {c} {f} రెట్లు అవుతుంది",
  "q4":"{n} క్రమ అంశాలపై ద్విభాగ శోధన: గరిష్ఠ తనిఖీలు ఎన్ని?","s4a":"ప్రతి తనిఖీ మిగిలిన దాన్ని సగం చేస్తుంది","a4":"{b} తనిఖీలు",
  "q5":"ఒక డెలివరీ వ్యాన్ {k} స్థలాలకు (ప్రారంభంతో కలిపి) వెళ్లి తిరిగి రావాలి. ఎన్ని వేర్వేరు చుట్టు ప్రయాణాలు? నిజమైన యాప్‌లు అనుమాన పద్ధతి ఎందుకు వాడతాయి?","s5":"క్రమగుణిత వృద్ధి అసాధ్యం: అనుమాన పద్ధతి త్వరగా మంచి మార్గం ఇస్తుంది","a5":"{r} చుట్టు ప్రయాణాలు"
 },
 ta:{
  "sw.digits":"{d} இலக்க எண்","sw.race":"உள்ளீட்டு அளவு n வளர வளர ஆறு வேலை முறைகள் போட்டியிடுகின்றன. n = {n} ஐப் பார்க்கிறோம்.","sw.contacts":"நீங்கள் தொலைபேசியின் {n} தொடர்புகளில் ஒரு பெயரைத் தேடுகிறீர்கள்.","sw.sort":"ஓர் ஆசிரியர் {n} மதிப்பெண்களை வரிசைப்படுத்துகிறார்.","sw.delivery":"ஒரு டெலிவரி வேன் {n} நிறுத்தங்களுக்குச் சென்று திரும்ப வேண்டும்.","sw.password":"ஒரு பூட்டு {n}-பிட் சாவியைப் ({n} ஆன்/ஆஃப் சுவிட்சுகள்) பயன்படுத்துகிறது. ஒரு திருடன் ஒவ்வொரு சாவியையும் முயல்கிறான்.","sw.idea":"சிக்கல் பெரிதாகும்போது வேலை எவ்வளவு வேகமாக வளர்கிறது என்பதை <b>பிக்-ஓ</b> சொல்கிறது: நிலையானது (1), மெதுவானது (log n), சம அளவில் (n), வேகமாக (n²) அல்லது வெடிப்பாக (2ⁿ).","sw.raceC":"n = {n} இல்: n × n = {nn} படிகள், ஆனால் 2ⁿ = <b>{B}</b> படிகள் (வேகமான கணினியில் {t}).","sw.contactsC":"ஒவ்வொன்றாகச் சரிபார்த்தால் மொத்தம் {n} படிகள் ஆகலாம். வரிசைப்படுத்திய பட்டியலை ஒவ்வொரு முறையும் பாதியாக்கினால் (இருமத் தேடல்) அதிகபட்சம் <b>{b}</b> படிகள் போதும்.","sw.sortC":"குமிழி வரிசைப்படுத்தல் (அண்டைகளை ஒப்பிட்டு, மீண்டும் மீண்டும்) {u} வரை ஒப்பீடுகள் செய்கிறது; ஒன்றிணைப்பு வரிசைப்படுத்தல் (பிரி, வரிசைப்படுத்து, இணை) சுமார் <b>{m}</b>.","sw.delivery1":"இவ்வளவு குறைந்த நிறுத்தங்களுடன் ஒரே ஒரு வழி உள்ளது.","sw.deliveryC":"வெவ்வேறு சுற்றுப் பயணங்களின் எண்ணிக்கை: {B} (அனைத்தையும் சரிபார்க்க {t}). \"எப்போதும் அருகிலுள்ள நிறுத்தத்துக்குச் செல்\" என்ற விரைவு விதிக்குச் சுமார் <b>{q}</b> படிகளே ஆகும், ஆனால் அது சிறந்த வழியாக இல்லாமல் போகலாம்.","sw.passwordC":"சாத்தியமான சாவிகளின் எண்ணிக்கை 2ⁿ: <b>{B}</b>. விநாடிக்கு நூறு கோடி என்ற வேகத்தில் அனைத்தையும் முயல {t} ஆகும். ஒவ்வொரு கூடுதல் பிட்டும் நேரத்தை இரட்டிப்பாக்குகிறது, அதனால்தான் நீண்ட சாவிகள் தரவைப் பாதுகாக்கின்றன.","sw.explStops":"இப்படிப்பட்ட வளர்ச்சி வெடிப்பானது: இன்னும் சில நிறுத்தங்கள் அதைக் கணினிகளுக்கும் மிக மெதுவாக்குகின்றன (<b>தீர்க்க இயலாதது</b>).","sw.explBits":"இப்படிப்பட்ட வளர்ச்சி வெடிப்பானது: இன்னும் சில பிட்டுகள் அதைக் கணினிகளுக்கும் மிக மெதுவாக்குகின்றன (<b>தீர்க்க இயலாதது</b>).","sw.bigwin":"பெரிய n க்கு, மெதுவாக வளரும் முறை மிகப் பெரிய வித்தியாசத்தில் வெல்கிறது.","sw.tryRace":"முயன்று பாருங்கள்: n ஐ உயர்த்தி, 2ⁿ பாதை வரைபடத்தை விட்டு வெளியேறுவதைப் பாருங்கள்.","sw.tryNum":"முயன்று பாருங்கள்: n ஐ உயர்த்தி, எண்கள் வளர்வதைப் பாருங்கள்.",
  "name":"படிமுறைச் சிக்கலான தன்மை: பிக்-ஓ, தீர்க்கக்கூடிய, தீர்க்க இயலாத சிக்கல்கள்",
  "fsub":"உள்ளீட்டு அளவு n வளரும்போது படிகளின் எண்ணிக்கை எப்படி வளர்கிறது என்று பிக்-ஓ சொல்லும்; பல்லுறுப்பு வளர்ச்சி தீர்க்கக்கூடியது, அடுக்கு வளர்ச்சி அல்ல",
  "idea":"உள்ளீட்டு அளவு n வளரும்போது படிமுறையின் வேலை எப்படி வளர்கிறது என்பதைப் பிக்-ஓ குறியீடு விவரிக்கிறது; மாறிலிகளும் சிறிய உறுப்புகளும் விடப்படும்: 5n² + 3n + 7 = O(n²). மெதுவானதிலிருந்து வேகமான வளர்ச்சி: O(1), O(lo⁠g n), O(n), O(n lo⁠g n), O(n²), O(2ⁿ). பல்லுறுப்பு நேரத்தில் தீர்க்கக்கூடியவை தீர்க்கக்கூடிய சிக்கல்கள்; பயண விற்பனையாளரின் ஒவ்வொரு வழியையும் சோதிப்பது போன்ற தீர்க்க இயலாதவற்றுக்கு, ஊகமுறைகள் (ஹியூரிஸ்டிக்) விரைவில் நல்ல விடை தரும், ஆனால் எப்போதும் சிறந்தது அல்ல.",
  "p.m":"வளர்ச்சி வகை O(…)","p.n":"உள்ளீட்டு அளவு n",
  "ex.race":"🏁 ஆறு வளர்ச்சி வகைகளின் பந்தயம்","ex.contacts":"📱 தொலைபேசித் தொடர்புகளில் தேடல்","ex.sort":"📊 வகுப்பு மதிப்பெண்களை வரிசைப்படுத்தல்","ex.delivery":"🚚 விநியோக வழி (பயண விற்பனையாளர்)","ex.password":"🔒 ஒவ்வொரு கடவுச்சொல் சாவியையும் முயல்தல்",
  "v.steps":"{c} படிகள்","v.time":"10⁹ படிகள்/s இல் நேரம்","v.lin":"நேரியல் தேடல், மோசமான நிலை","v.bin":"இருமத் தேடல், மோசமான நிலை","v.bub":"குமிழி வரிசை ஒப்பீடுகள்","v.mer":"ஒன்றிணைப்பு வரிசை ≈ ஒப்பீடுகள்","v.routes":"சோதிக்க வேண்டிய வழிகள்","v.all":"எல்லாம் முயல நேரம்","v.nn":"அருகிலுள்ள அண்டை படிகள் ≈ n²","v.keys":"சாவிகள்",
  "u.min":"நிமிடங்கள்","u.h":"மணிநேரம்","u.d":"நாள்கள்","u.y":"ஆண்டுகள்",
  "c.scale":"படிகள் (மடக்கை அளவு: ஒவ்வொரு குறியும் ×10)","c.tract":"பல்லுறுப்பு = தீர்க்கக்கூடியது · அடுக்கு = இயலாதது","c.lin":"நேரியல்: {n} இல் {s} சோதனைகள்","c.bin":"இருமம்: {b} இல் {s} பாதிகள்","c.target":"மோசமான நிலை: கடைசித் தொடர்பு",
  "c.bub":"குமிழி ≈ n²/2","c.mer":"ஒன்றிணைப்பு ≈ n lo⁠g₂ n","c.cmp":"குமிழி {u} vs ஒன்றிணைப்பு {m} ஒப்பீடுகள்","c.lv":"n = {n} க்குப் பாதியாக்கும் {l} நிலைகள்",
  "c.moreC":"+ இன்னும் {k} நிறுத்தங்கள்","c.routes":"துல்லியம்: {r} வழிகள் சோதிக்க","c.nn":"ஊகமுறை: எப்போதும் அருகிலுள்ளதற்கு ≈ {q} படிகள்",
  "c.bits":"{n} பிட் → {k} சாவிகள்","c.alltime":"10⁹/s இல் எல்லாச் சாவிகளும்: {t}","c.plus1":"ஒவ்வொரு கூடுதல் பிட்டும் வேலையை இரட்டிக்கும்","c.safe":"2ⁿ இயலாதது என்பதால் நீண்ட சாவிகள் பாதுகாப்பானவை",
  "c.tab":"n = {n} இல் வளர்ச்சி அட்டவணை","c.speed":"வினாடிக்கு 10⁹ படிகளில் நேரம்",
  "t1.race":"n = {n} இல்: n² = {s2} படிகள், ஆனால் 2ⁿ = {k} படிகள் ({t}). அடுக்குத் தடம் வரைபடத்தை விட்டு வெளியேறும்.",
  "t1.contacts":"{n} தொடர்புகளில் நேரியல் தேடல் எல்லா {n} ஐயும் சோதிக்கலாம்; வரிசைப் பட்டியலில் இருமத் தேடலுக்கு அதிகபட்சம் {b} சோதனைகள் போதும்.",
  "t1.sort":"{n} மதிப்பெண்களை வரிசைப்படுத்தல்: குமிழி {u} வரை ஒப்பீடுகள், ஒன்றிணைப்பு ஏறத்தாழ {m}.",
  "t1.delivery":"{n} நிறுத்தங்களுக்கு {r} வெவ்வேறு சுற்றுப் பயணங்கள் (எல்லாம் முயல {a}). அருகிலுள்ள அண்டை ஊகமுறைக்கு ஏறத்தாழ {q} படிகளே.",
  "t1.password":"{n} பிட் சாவிக்கு {k} சாத்திய மதிப்புகள்: வினாடிக்கு 10⁹ என எல்லாம் முயல {t} ஆகும்.",
  "t2.0":"O(1): n எதுவானாலும் அதே சில படிகள், பட்டியலிலிருந்து a[0] படிப்பது போல.","t2.1":"O(lo⁠g n): ஒவ்வொரு படியும் சிக்கலைப் பாதியாக்கும், இருமத் தேடல் போல. n இரட்டித்தால் ஒரு படி மட்டும் கூடும்.","t2.2":"O(n): தரவின் மீது ஒருமுறை செல்லல், நேரியல் தேடல் போல. n இரட்டித்தால் நேரம் இரட்டிக்கும்.",
  "t2.3":"O(n lo⁠g n): ஒன்றிணைப்பு போன்ற சிறந்த பொது வரிசைப்படுத்தல்கள். நேரியலை விடச் சற்று அதிகம்.","t2.4":"O(n²): சுழற்சிக்குள் சுழற்சி, குமிழி போல. n இரட்டித்தால் 4 மடங்கு மெதுவு — இருந்தும் தீர்க்கக்கூடியது.","t2.5":"O(2ⁿ): ஒவ்வொரு உட்கணத்தையும் அல்லது சாவியையும் முயல்தல். ஒன்று கூடினால் நேரம் இரட்டிக்கும் — பெரிய n க்கு இயலாதது.",
  "t3.race":"கேளுங்கள்: கணினி 1000 மடங்கு வேகமானால் O(n) க்கு n எவ்வளவு பெரிதாகலாம்? O(2ⁿ) க்கு? (×1000 vs வெறும் +10)",
  "t3.contacts":"கேளுங்கள்: இருமத் தேடலுக்கு முன் பட்டியல் ஏன் வரிசையில் இருக்க வேண்டும்?",
  "t3.sort":"கேளுங்கள்: 10 மதிப்பெண்களுக்குக் குமிழி போதும். ஒன்றிணைப்பின் நன்மை உண்மையில் எப்போது முக்கியம்?",
  "t3.delivery":"கேளுங்கள்: ஊகமுறை வழி விரைவாகக் கிடைக்கும், ஆனால் எப்போதும் மிகக் குறுகியதா? வரைபடத்தில் சிறந்ததைக் காண முடியுமா?",
  "t3.password":"கேளுங்கள்: ஊகித்து முயல்வதைத் தடுக்க எது அதிகம் உதவும், வேகமான கணினியா, கடவுச்சொல்லில் இன்னொரு எழுத்தா?",
  "t4":"பிக்-ஓ வேகமாக வளரும் உறுப்பை மட்டும் வைத்து மாறிலிகளை நீக்கும்: 3n² + 100n + 7 = O(n²), ஏனெனில் பெரிய n இல் n² உறுப்பே வெல்லும்.",
  "t5":"தீர்க்கக்கூடியது: பல்லுறுப்பு நேரத்தில் (n, n², n³ …) தீர்வு. இயலாதது: அடுக்கு அல்லது தொடர்பெருக்கப் படிமுறைகள் மட்டுமே தெரியும், எனவே ஊகமுறைகள். நிறுத்தல் சிக்கல் போன்ற சிலவற்றுக்குத் தீர்வே இல்லை.",
  "q1.race":"பலகையில்: n = {n}. {c} படிமுறை எத்தனை படிகள் எடுக்கும், வினாடிக்கு 10⁹ படிகளில் எவ்வளவு நேரம்?","s1.race":"இந்த n இல் {c}: {x} படிகள்",
  "q1.contacts":"பலகையில்: {n} வரிசைத் தொடர்புகள். நேரியல், இருமத் தேடல்களில் மோசமான நிலைச் சோதனைகள்?","s1.lin":"நேரியல்: ஒவ்வொரு தொடர்பையும் சோதி, {n} வரை","s1.bin":"இருமம்: ஒன்று மீதமாகும் வரை பாதியாக்கு: ⌈lo⁠g₂({n} + 1)⌉ = {b}","a1.contacts":"நேரியல் {n}, இருமம் {b}",
  "q1.sort":"பலகையில்: {n} மதிப்பெண்கள். குமிழி (n(n − 1)/2), ஒன்றிணைப்பு (≈ n⌈lo⁠g₂ n⌉) ஒப்பீடுகளை ஒப்பிடுக.","a1.sort":"குமிழி {u}, ஒன்றிணைப்பு ≈ {m}",
  "q1.delivery":"பலகையில்: ஒரு வேன் கிடங்கிலிருந்து {n} − 1 கடைகளுக்குச் சென்று திரும்புகிறது. முழு முயற்சி முறை எத்தனை சுற்றுப் பயணங்களைச் சோதிக்க வேண்டும்?","s1.del":"வினாடிக்கு 10⁹ வழிகளில்: {a}","s1.nn":"ஊகமுறை (அருகிலுள்ள அண்டை): ஏறத்தாழ n² = {q} படிகள்","a1.delivery":"{r} வழிகள்; ஊகமுறை ≈ {q} படிகள்",
  "q1.password":"பலகையில்: {n} பிட் சாவி. வினாடிக்கு 10⁹ சாவிகள் என ஒவ்வொன்றையும் முயல எவ்வளவு நேரம்?",
  "q2":"{e} படிகள் எடுக்கும் படிமுறையின் பிக்-ஓ என்ன?","s2a":"வேகமாக வளரும் உறுப்பு: {t}","s2b":"மாறிலிக் காரணியை நீக்கு",
  "q3":"ஒரு {c} நிரல் ஓர் உள்ளீட்டுக்கு {t} s எடுக்கிறது. இரு மடங்கு பெரிய உள்ளீட்டுக்கு ஏறத்தாழ எவ்வளவு?","s3a":"n இரட்டித்தால் {c} {f} மடங்காகும்",
  "q4":"{n} வரிசை உருப்படிகளில் இருமத் தேடல்: அதிகபட்சச் சோதனைகள் எத்தனை?","s4a":"ஒவ்வொரு சோதனையும் மீதியைப் பாதியாக்கும்","a4":"{b} சோதனைகள்",
  "q5":"ஒரு விநியோக வேன் {k} இடங்களுக்கு (தொடக்கம் உட்பட) சென்று திரும்ப வேண்டும். எத்தனை வெவ்வேறு சுற்றுப் பயணங்கள்? உண்மையான செயலிகள் ஏன் ஊகமுறையைப் பயன்படுத்துகின்றன?","s5":"தொடர்பெருக்க வளர்ச்சி இயலாதது: ஊகமுறை விரைவில் நல்ல வழி தரும்","a5":"{r} சுற்றுப் பயணங்கள்"
 },
 kn:{
  "sw.digits":"{d} ಅಂಕಿಯ ಸಂಖ್ಯೆ","sw.race":"ಇನ್‌ಪುಟ್ ಗಾತ್ರ n ಬೆಳೆದಂತೆ ಆರು ಕೆಲಸದ ವಿಧಾನಗಳು ಸ್ಪರ್ಧಿಸುತ್ತವೆ. n = {n} ನೋಡೋಣ.","sw.contacts":"ನೀವು ಫೋನ್‌ನ {n} ಸಂಪರ್ಕಗಳಲ್ಲಿ ಒಂದು ಹೆಸರನ್ನು ಹುಡುಕುತ್ತೀರಿ.","sw.sort":"ಒಬ್ಬ ಶಿಕ್ಷಕರು {n} ಅಂಕಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸುತ್ತಾರೆ.","sw.delivery":"ಒಂದು ಡೆಲಿವರಿ ವ್ಯಾನ್ {n} ನಿಲ್ದಾಣಗಳಿಗೆ ಹೋಗಿ ಹಿಂತಿರುಗಬೇಕು.","sw.password":"ಒಂದು ಬೀಗ {n}-ಬಿಟ್ ಕೀಲಿಯನ್ನು ({n} ಆನ್/ಆಫ್ ಸ್ವಿಚ್‌ಗಳು) ಬಳಸುತ್ತದೆ. ಒಬ್ಬ ಕಳ್ಳ ಪ್ರತಿ ಕೀಲಿಯನ್ನೂ ಪ್ರಯತ್ನಿಸುತ್ತಾನೆ.","sw.idea":"ಸಮಸ್ಯೆ ದೊಡ್ಡದಾದಂತೆ ಕೆಲಸ ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ ಎಂಬುದನ್ನು <b>ಬಿಗ್-ಓ</b> ಹೇಳುತ್ತದೆ: ಸ್ಥಿರ (1), ನಿಧಾನ (log n), ಸಮನಾಗಿ (n), ವೇಗವಾಗಿ (n²) ಅಥವಾ ಸ್ಫೋಟಕ (2ⁿ).","sw.raceC":"n = {n} ನಲ್ಲಿ: n × n = {nn} ಹಂತಗಳು, ಆದರೆ 2ⁿ = <b>{B}</b> ಹಂತಗಳು (ವೇಗದ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ {t}).","sw.contactsC":"ಒಂದೊಂದಾಗಿ ಪರಿಶೀಲಿಸಿದರೆ ಎಲ್ಲಾ {n} ಹಂತಗಳು ಬೇಕಾಗಬಹುದು. ಕ್ರಮದಲ್ಲಿರುವ ಪಟ್ಟಿಯನ್ನು ಪ್ರತಿ ಬಾರಿ ಅರ್ಧ ಮಾಡಿದರೆ (ದ್ವಿಭಾಗ ಹುಡುಕಾಟ) ಗರಿಷ್ಠ <b>{b}</b> ಹಂತಗಳು ಸಾಕು.","sw.sortC":"ಬಬಲ್ ವಿಂಗಡಣೆ (ನೆರೆಯವನ್ನು ಹೋಲಿಸಿ, ಮತ್ತೆ ಮತ್ತೆ) {u} ವರೆಗೆ ಹೋಲಿಕೆಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಮರ್ಜ್ ವಿಂಗಡಣೆ (ವಿಭಜಿಸಿ, ವಿಂಗಡಿಸಿ, ಸೇರಿಸಿ) ಸುಮಾರು <b>{m}</b>.","sw.delivery1":"ಇಷ್ಟು ಕಡಿಮೆ ನಿಲ್ದಾಣಗಳಿರುವಾಗ ಒಂದೇ ಒಂದು ಮಾರ್ಗವಿದೆ.","sw.deliveryC":"ಬೇರೆ ಬೇರೆ ಸುತ್ತು ಪ್ರಯಾಣಗಳ ಸಂಖ್ಯೆ: {B} (ಎಲ್ಲವನ್ನೂ ಪರಿಶೀಲಿಸಲು {t}). \"ಯಾವಾಗಲೂ ಹತ್ತಿರದ ನಿಲ್ದಾಣಕ್ಕೆ ಹೋಗು\" ಎಂಬ ತ್ವರಿತ ನಿಯಮಕ್ಕೆ ಸುಮಾರು <b>{q}</b> ಹಂತಗಳು ಮಾತ್ರ ಬೇಕು, ಆದರೆ ಅದು ಅತ್ಯುತ್ತಮ ಮಾರ್ಗವಾಗದಿರಬಹುದು.","sw.passwordC":"ಸಾಧ್ಯವಿರುವ ಕೀಲಿಗಳ ಸಂಖ್ಯೆ 2ⁿ: <b>{B}</b>. ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ವೇಗದಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು {t} ಬೇಕು. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ ಸಮಯವನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ, ಅದಕ್ಕೇ ಉದ್ದದ ಕೀಲಿಗಳು ದತ್ತಾಂಶವನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತವೆ.","sw.explStops":"ಇಂಥ ಬೆಳವಣಿಗೆ ಸ್ಫೋಟಕ: ಇನ್ನೂ ಕೆಲವು ನಿಲ್ದಾಣಗಳು ಅದನ್ನು ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗೂ ತುಂಬಾ ನಿಧಾನವಾಗಿಸುತ್ತವೆ (<b>ಅಸಾಧ್ಯ ಸಮಸ್ಯೆ</b>).","sw.explBits":"ಇಂಥ ಬೆಳವಣಿಗೆ ಸ್ಫೋಟಕ: ಇನ್ನೂ ಕೆಲವು ಬಿಟ್‌ಗಳು ಅದನ್ನು ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗೂ ತುಂಬಾ ನಿಧಾನವಾಗಿಸುತ್ತವೆ (<b>ಅಸಾಧ್ಯ ಸಮಸ್ಯೆ</b>).","sw.bigwin":"ದೊಡ್ಡ n ಗೆ, ನಿಧಾನವಾಗಿ ಬೆಳೆಯುವ ವಿಧಾನ ಭಾರೀ ಅಂತರದಿಂದ ಗೆಲ್ಲುತ್ತದೆ.","sw.tryRace":"ಪ್ರಯತ್ನಿಸಿ: n ಹೆಚ್ಚಿಸಿ, 2ⁿ ಪಥ ಚಾರ್ಟ್‌ನಿಂದ ಹೊರಹೋಗುವುದನ್ನು ನೋಡಿ.","sw.tryNum":"ಪ್ರಯತ್ನಿಸಿ: n ಹೆಚ್ಚಿಸಿ, ಸಂಖ್ಯೆಗಳು ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅಲ್ಗಾರಿದಮ್ ಸಂಕೀರ್ಣತೆ: ಬಿಗ್-ಓ, ಸಾಧ್ಯ ಮತ್ತು ಅಸಾಧ್ಯ ಸಮಸ್ಯೆಗಳು",
  "fsub":"ಇನ್‌ಪುಟ್ ಗಾತ್ರ n ಬೆಳೆದಂತೆ ಹಂತಗಳ ಸಂಖ್ಯೆ ಹೇಗೆ ಬೆಳೆಯುತ್ತದೆ ಎಂದು ಬಿಗ್-ಓ ಹೇಳುತ್ತದೆ; ಬಹುಪದ ಬೆಳವಣಿಗೆ ಸಾಧ್ಯ, ಘಾತೀಯ ಬೆಳವಣಿಗೆ ಅಲ್ಲ",
  "idea":"ಇನ್‌ಪುಟ್ ಗಾತ್ರ n ಬೆಳೆದಂತೆ ಅಲ್ಗಾರಿದಮ್‌ನ ಕೆಲಸ ಹೇಗೆ ಬೆಳೆಯುತ್ತದೆ ಎಂದು ಬಿಗ್-ಓ ಸಂಕೇತ ವಿವರಿಸುತ್ತದೆ; ಸ್ಥಿರಾಂಕಗಳು, ಚಿಕ್ಕ ಪದಗಳನ್ನು ಬಿಡುತ್ತೇವೆ: 5n² + 3n + 7 = O(n²). ನಿಧಾನದಿಂದ ವೇಗದ ಬೆಳವಣಿಗೆ: O(1), O(lo⁠g n), O(n), O(n lo⁠g n), O(n²), O(2ⁿ). ಬಹುಪದ ಕಾಲದಲ್ಲಿ ಬಗೆಹರಿಯುವವು ಸಾಧ್ಯ ಸಮಸ್ಯೆಗಳು; ಪ್ರಯಾಣ ಮಾರಾಟಗಾರನ ಪ್ರತಿ ಮಾರ್ಗ ಪರಿಶೀಲನೆಯಂತಹ ಅಸಾಧ್ಯವಾದವುಗಳಿಗೆ ಅಂದಾಜು ವಿಧಾನಗಳು (ಹ್ಯೂರಿಸ್ಟಿಕ್) ಬೇಗ ಒಳ್ಳೆಯ ಉತ್ತರ ಕೊಡುತ್ತವೆ, ಆದರೆ ಯಾವಾಗಲೂ ಅತ್ಯುತ್ತಮವಲ್ಲ.",
  "p.m":"ಬೆಳವಣಿಗೆ ವರ್ಗ O(…)","p.n":"ಇನ್‌ಪುಟ್ ಗಾತ್ರ n",
  "ex.race":"🏁 ಆರು ಬೆಳವಣಿಗೆ ವರ್ಗಗಳ ಓಟ","ex.contacts":"📱 ಫೋನ್ ಸಂಪರ್ಕಗಳಲ್ಲಿ ಹುಡುಕಾಟ","ex.sort":"📊 ತರಗತಿ ಅಂಕಗಳ ವಿಂಗಡಣೆ","ex.delivery":"🚚 ವಿತರಣಾ ಮಾರ್ಗ (ಪ್ರಯಾಣ ಮಾರಾಟಗಾರ)","ex.password":"🔒 ಪ್ರತಿ ಪಾಸ್‌ವರ್ಡ್ ಕೀಲಿ ಪ್ರಯತ್ನ",
  "v.steps":"{c} ಹಂತಗಳು","v.time":"10⁹ ಹಂತ/s ನಲ್ಲಿ ಸಮಯ","v.lin":"ರೇಖೀಯ ಹುಡುಕಾಟ, ಕೆಟ್ಟ ಸ್ಥಿತಿ","v.bin":"ದ್ವಿಭಾಗ ಹುಡುಕಾಟ, ಕೆಟ್ಟ ಸ್ಥಿತಿ","v.bub":"ಬಬಲ್ ವಿಂಗಡಣೆ ಹೋಲಿಕೆಗಳು","v.mer":"ಮರ್ಜ್ ವಿಂಗಡಣೆ ≈ ಹೋಲಿಕೆಗಳು","v.routes":"ಪರಿಶೀಲಿಸಬೇಕಾದ ಮಾರ್ಗಗಳು","v.all":"ಎಲ್ಲ ಪ್ರಯತ್ನಿಸುವ ಸಮಯ","v.nn":"ಹತ್ತಿರದ ನೆರೆ ಹಂತಗಳು ≈ n²","v.keys":"ಕೀಲಿಗಳು",
  "u.min":"ನಿಮಿಷಗಳು","u.h":"ಗಂಟೆಗಳು","u.d":"ದಿನಗಳು","u.y":"ವರ್ಷಗಳು",
  "c.scale":"ಹಂತಗಳು (ಲಘುಗಣಕ ಮಾಪನ: ಪ್ರತಿ ಗುರುತು ×10)","c.tract":"ಬಹುಪದ = ಸಾಧ್ಯ · ಘಾತೀಯ = ಅಸಾಧ್ಯ","c.lin":"ರೇಖೀಯ: {n} ರಲ್ಲಿ {s} ಪರಿಶೀಲನೆಗಳು","c.bin":"ದ್ವಿಭಾಗ: {b} ರಲ್ಲಿ {s} ಅರ್ಧಗಳು","c.target":"ಕೆಟ್ಟ ಸ್ಥಿತಿ: ಕೊನೆಯ ಸಂಪರ್ಕ",
  "c.bub":"ಬಬಲ್ ≈ n²/2","c.mer":"ಮರ್ಜ್ ≈ n lo⁠g₂ n","c.cmp":"ಬಬಲ್ {u} vs ಮರ್ಜ್ {m} ಹೋಲಿಕೆಗಳು","c.lv":"n = {n} ಗೆ ಅರ್ಧ ಮಾಡುವ {l} ಹಂತಗಳು",
  "c.moreC":"+ ಇನ್ನೂ {k} ನಿಲುಗಡೆಗಳು","c.routes":"ನಿಖರ: {r} ಮಾರ್ಗಗಳ ಪರಿಶೀಲನೆ","c.nn":"ಅಂದಾಜು ವಿಧಾನ: ಯಾವಾಗಲೂ ಹತ್ತಿರದ್ದಕ್ಕೆ ≈ {q} ಹಂತಗಳು",
  "c.bits":"{n} ಬಿಟ್ → {k} ಕೀಲಿಗಳು","c.alltime":"10⁹/s ನಲ್ಲಿ ಎಲ್ಲ ಕೀಲಿಗಳು: {t}","c.plus1":"ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ ಕೆಲಸವನ್ನು ದ್ವಿಗುಣಿಸುತ್ತದೆ","c.safe":"2ⁿ ಅಸಾಧ್ಯವಾದ್ದರಿಂದ ಉದ್ದ ಕೀಲಿಗಳು ಸುರಕ್ಷಿತ",
  "c.tab":"n = {n} ನಲ್ಲಿ ಬೆಳವಣಿಗೆ ಕೋಷ್ಟಕ","c.speed":"ಸೆಕೆಂಡಿಗೆ 10⁹ ಹಂತಗಳಲ್ಲಿ ಸಮಯ",
  "t1.race":"n = {n} ನಲ್ಲಿ: n² = {s2} ಹಂತಗಳು, ಆದರೆ 2ⁿ = {k} ಹಂತಗಳು ({t}). ಘಾತೀಯ ಹಾದಿ ಚಿತ್ರದಿಂದ ಹೊರಹೋಗುತ್ತದೆ.",
  "t1.contacts":"{n} ಸಂಪರ್ಕಗಳಲ್ಲಿ ರೇಖೀಯ ಹುಡುಕಾಟ ಎಲ್ಲ {n} ಪರಿಶೀಲಿಸಬಹುದು; ಕ್ರಮಬದ್ಧ ಪಟ್ಟಿಯಲ್ಲಿ ದ್ವಿಭಾಗ ಹುಡುಕಾಟಕ್ಕೆ ಗರಿಷ್ಠ {b} ಸಾಕು.",
  "t1.sort":"{n} ಅಂಕಗಳ ವಿಂಗಡಣೆ: ಬಬಲ್ {u} ವರೆಗೆ ಹೋಲಿಕೆಗಳು, ಮರ್ಜ್ ಸುಮಾರು {m}.",
  "t1.delivery":"{n} ನಿಲುಗಡೆಗಳಿಗೆ {r} ಬೇರೆ ಬೇರೆ ಸುತ್ತು ಪ್ರಯಾಣಗಳು (ಎಲ್ಲ ಪ್ರಯತ್ನಿಸಲು {a}). ಹತ್ತಿರದ ನೆರೆ ಅಂದಾಜು ವಿಧಾನಕ್ಕೆ ಸುಮಾರು {q} ಹಂತಗಳು ಮಾತ್ರ.",
  "t1.password":"{n} ಬಿಟ್ ಕೀಲಿಗೆ {k} ಸಾಧ್ಯ ಮೌಲ್ಯಗಳು: ಸೆಕೆಂಡಿಗೆ 10⁹ ರಂತೆ ಎಲ್ಲ ಪ್ರಯತ್ನಿಸಲು {t}.",
  "t2.0":"O(1): n ಎಷ್ಟೇ ಇರಲಿ ಅದೇ ಕೆಲವು ಹಂತಗಳು, ಪಟ್ಟಿಯಿಂದ a[0] ಓದುವಂತೆ.","t2.1":"O(lo⁠g n): ಪ್ರತಿ ಹಂತ ಸಮಸ್ಯೆಯನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ, ದ್ವಿಭಾಗ ಹುಡುಕಾಟದಂತೆ. n ದ್ವಿಗುಣವಾದರೆ ಒಂದೇ ಹಂತ ಹೆಚ್ಚು.","t2.2":"O(n): ದತ್ತಾಂಶದ ಮೇಲೆ ಒಮ್ಮೆ ಸಾಗುವುದು, ರೇಖೀಯ ಹುಡುಕಾಟದಂತೆ. n ದ್ವಿಗುಣವಾದರೆ ಸಮಯ ದ್ವಿಗುಣ.",
  "t2.3":"O(n lo⁠g n): ಮರ್ಜ್‌ನಂತಹ ಅತ್ಯುತ್ತಮ ಸಾಮಾನ್ಯ ವಿಂಗಡಣೆಗಳು. ರೇಖೀಯಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು.","t2.4":"O(n²): ಲೂಪ್ ಒಳಗೆ ಲೂಪ್, ಬಬಲ್‌ನಂತೆ. n ದ್ವಿಗುಣವಾದರೆ 4 ಪಟ್ಟು ನಿಧಾನ — ಆದರೂ ಸಾಧ್ಯ.","t2.5":"O(2ⁿ): ಪ್ರತಿ ಉಪಗಣ ಅಥವಾ ಪ್ರತಿ ಕೀಲಿ ಪ್ರಯತ್ನ. ಒಂದು ಹೆಚ್ಚಾದರೆ ಸಮಯ ದ್ವಿಗುಣ — ದೊಡ್ಡ n ಗೆ ಅಸಾಧ್ಯ.",
  "t3.race":"ಕೇಳಿ: ಕಂಪ್ಯೂಟರ್ 1000 ಪಟ್ಟು ವೇಗವಾದರೆ O(n) ಗೆ n ಎಷ್ಟು ದೊಡ್ಡದಾಗಬಹುದು? O(2ⁿ) ಗೆ? (×1000 vs ಕೇವಲ +10)",
  "t3.contacts":"ಕೇಳಿ: ದ್ವಿಭಾಗ ಹುಡುಕಾಟದ ಮೊದಲು ಪಟ್ಟಿ ಏಕೆ ಕ್ರಮದಲ್ಲಿರಬೇಕು?",
  "t3.sort":"ಕೇಳಿ: 10 ಅಂಕಗಳಿಗೆ ಬಬಲ್ ಸಾಕು. ಮರ್ಜ್‌ನ ಲಾಭ ನಿಜವಾಗಿ ಯಾವಾಗ ಮುಖ್ಯ?",
  "t3.delivery":"ಕೇಳಿ: ಅಂದಾಜು ಮಾರ್ಗ ಬೇಗ ಸಿಗುತ್ತದೆ, ಆದರೆ ಯಾವಾಗಲೂ ಅತಿ ಚಿಕ್ಕದೇ? ನಕ್ಷೆಯಲ್ಲಿ ಉತ್ತಮವಾದುದನ್ನು ಹುಡುಕಬಲ್ಲಿರಾ?",
  "t3.password":"ಕೇಳಿ: ಊಹೆಯ ಪ್ರಯತ್ನಗಳ ವಿರುದ್ಧ ಯಾವುದು ಹೆಚ್ಚು ಸಹಾಯ, ವೇಗದ ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ನಲ್ಲಿ ಇನ್ನೊಂದು ಅಕ್ಷರ?",
  "t4":"ಬಿಗ್-ಓ ಅತಿ ವೇಗವಾಗಿ ಬೆಳೆಯುವ ಪದವನ್ನು ಮಾತ್ರ ಇಟ್ಟು ಸ್ಥಿರಾಂಕಗಳನ್ನು ಬಿಡುತ್ತದೆ: 3n² + 100n + 7 = O(n²), ಏಕೆಂದರೆ ದೊಡ್ಡ n ನಲ್ಲಿ n² ಪದ ಗೆಲ್ಲುತ್ತದೆ.",
  "t5":"ಸಾಧ್ಯ: ಬಹುಪದ ಕಾಲದಲ್ಲಿ (n, n², n³ …) ಪರಿಹಾರ. ಅಸಾಧ್ಯ: ಘಾತೀಯ ಅಥವಾ ಕ್ರಮಗುಣಿತ ಅಲ್ಗಾರಿದಮ್‌ಗಳು ಮಾತ್ರ ಗೊತ್ತು, ಆದ್ದರಿಂದ ಅಂದಾಜು ವಿಧಾನಗಳು. ನಿಲುಗಡೆ ಸಮಸ್ಯೆಯಂತಹ ಕೆಲವಕ್ಕೆ ಪರಿಹಾರವೇ ಇಲ್ಲ.",
  "q1.race":"ಫಲಕದಲ್ಲಿ: n = {n}. {c} ಅಲ್ಗಾರಿದಮ್ ಎಷ್ಟು ಹಂತಗಳು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಸೆಕೆಂಡಿಗೆ 10⁹ ಹಂತಗಳಲ್ಲಿ ಎಷ್ಟು ಸಮಯ?","s1.race":"ಈ n ನಲ್ಲಿ {c}: {x} ಹಂತಗಳು",
  "q1.contacts":"ಫಲಕದಲ್ಲಿ: {n} ಕ್ರಮಬದ್ಧ ಸಂಪರ್ಕಗಳು. ರೇಖೀಯ, ದ್ವಿಭಾಗ ಹುಡುಕಾಟಗಳಲ್ಲಿ ಕೆಟ್ಟ ಸ್ಥಿತಿಯ ಪರಿಶೀಲನೆಗಳು?","s1.lin":"ರೇಖೀಯ: ಪ್ರತಿ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸು, {n} ವರೆಗೆ","s1.bin":"ದ್ವಿಭಾಗ: ಒಂದು ಉಳಿಯುವವರೆಗೆ ಅರ್ಧ: ⌈lo⁠g₂({n} + 1)⌉ = {b}","a1.contacts":"ರೇಖೀಯ {n}, ದ್ವಿಭಾಗ {b}",
  "q1.sort":"ಫಲಕದಲ್ಲಿ: {n} ಅಂಕಗಳು. ಬಬಲ್ (n(n − 1)/2) ಮತ್ತು ಮರ್ಜ್ (≈ n⌈lo⁠g₂ n⌉) ಹೋಲಿಕೆಗಳನ್ನು ಹೋಲಿಸಿ.","a1.sort":"ಬಬಲ್ {u}, ಮರ್ಜ್ ≈ {m}",
  "q1.delivery":"ಫಲಕದಲ್ಲಿ: ಒಂದು ವ್ಯಾನ್ ಗೋದಾಮಿನಿಂದ {n} − 1 ಅಂಗಡಿಗಳಿಗೆ ಹೋಗಿ ಮರಳುತ್ತದೆ. ಎಲ್ಲ ಆಯ್ಕೆಗಳ ವಿಧಾನ ಎಷ್ಟು ಸುತ್ತು ಪ್ರಯಾಣಗಳನ್ನು ಪರಿಶೀಲಿಸಬೇಕು?","s1.del":"ಸೆಕೆಂಡಿಗೆ 10⁹ ಮಾರ್ಗಗಳಲ್ಲಿ: {a}","s1.nn":"ಅಂದಾಜು ವಿಧಾನ (ಹತ್ತಿರದ ನೆರೆ): ಸುಮಾರು n² = {q} ಹಂತಗಳು","a1.delivery":"{r} ಮಾರ್ಗಗಳು; ಅಂದಾಜು ≈ {q} ಹಂತಗಳು",
  "q1.password":"ಫಲಕದಲ್ಲಿ: {n} ಬಿಟ್ ಕೀಲಿ. ಸೆಕೆಂಡಿಗೆ 10⁹ ಕೀಲಿಗಳಂತೆ ಪ್ರತಿ ಕೀಲಿ ಪ್ರಯತ್ನಿಸಲು ಎಷ್ಟು ಸಮಯ?",
  "q2":"{e} ಹಂತಗಳ ಅಲ್ಗಾರಿದಮ್‌ನ ಬಿಗ್-ಓ ಹೇಳಿ.","s2a":"ಅತಿ ವೇಗವಾಗಿ ಬೆಳೆಯುವ ಪದ: {t}","s2b":"ಸ್ಥಿರ ಅಪವರ್ತನ ಬಿಡಿ",
  "q3":"ಒಂದು {c} ಪ್ರೋಗ್ರಾಂ ಒಂದು ಇನ್‌ಪುಟ್‌ಗೆ {t} s ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಎರಡು ಪಟ್ಟು ದೊಡ್ಡ ಇನ್‌ಪುಟ್‌ಗೆ ಸುಮಾರು ಎಷ್ಟು?","s3a":"n ದ್ವಿಗುಣವಾದರೆ {c} {f} ಪಟ್ಟು",
  "q4":"{n} ಕ್ರಮಬದ್ಧ ವಸ್ತುಗಳಲ್ಲಿ ದ್ವಿಭಾಗ ಹುಡುಕಾಟ: ಗರಿಷ್ಠ ಪರಿಶೀಲನೆಗಳು ಎಷ್ಟು?","s4a":"ಪ್ರತಿ ಪರಿಶೀಲನೆ ಉಳಿದುದನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ","a4":"{b} ಪರಿಶೀಲನೆಗಳು",
  "q5":"ಒಂದು ವಿತರಣಾ ವ್ಯಾನ್ {k} ಸ್ಥಳಗಳಿಗೆ (ಆರಂಭ ಸೇರಿ) ಹೋಗಿ ಮರಳಬೇಕು. ಎಷ್ಟು ಬೇರೆ ಸುತ್ತು ಪ್ರಯಾಣಗಳು? ನಿಜವಾದ ಆಪ್‌ಗಳು ಅಂದಾಜು ವಿಧಾನ ಏಕೆ ಬಳಸುತ್ತವೆ?","s5":"ಕ್ರಮಗುಣಿತ ಬೆಳವಣಿಗೆ ಅಸಾಧ್ಯ: ಅಂದಾಜು ವಿಧಾನ ಬೇಗ ಒಳ್ಳೆಯ ಮಾರ್ಗ ಕೊಡುತ್ತದೆ","a5":"{r} ಸುತ್ತು ಪ್ರಯಾಣಗಳು"
 }
},
kw:{
  en:{law:["big o","big-o","time complexity","algorithm complexity","order of growth","tractable","intractable","travelling salesman","traveling salesman","heuristic","brute force"],
    ex:{race:["growth race","race"],contacts:["phone contacts","contacts","linear vs binary"],sort:["bubble sort vs merge","merge sort","class marks"],delivery:["delivery","van","shops","salesman"],password:["password key","bit key","40-bit","every key"]},
    param:{n:["input"]}},
  es:{law:["o grande","notación o grande","complejidad","problema del viajante","heurística","fuerza bruta","tratable"],
    ex:{race:["carrera de crecimiento","carrera"],contacts:["contactos del teléfono","contactos"],sort:["burbuja","mezcla","notas"],delivery:["reparto","furgoneta","tiendas"],password:["contraseña","clave de"]},
    param:{n:["entrada"]}},
  hi:{law:["बिग-ओ","बिग ओ","समय जटिलता","एल्गोरिदम जटिलता","ट्रैवलिंग सेल्समैन","असाध्य","अनुमानी"],
    ex:{race:["वृद्धि दौड़","दौड़"],contacts:["फ़ोन संपर्क","संपर्क"],sort:["बबल छँटाई","मर्ज छँटाई","अंकों की"],delivery:["डिलीवरी","वैन","दुकान"],password:["पासवर्ड","बिट"]},
    param:{n:["इनपुट"]}},
  te:{law:["బిగ్-ఓ","బిగ్ ఓ","కాల సంక్లిష్టత","అల్గారిథం సంక్లిష్టత","ప్రయాణ విక్రేత","అనుమాన పద్ధతి"],
    ex:{race:["వృద్ధి పందెం","పందెం"],contacts:["ఫోన్ కాంటాక్ట","కాంటాక్టుల"],sort:["బబుల్","మెర్జ్","మార్కుల"],delivery:["డెలివరీ","వ్యాన్","దుకాణాల"],password:["పాస్‌వర్డ్","బిట్"]},
    param:{n:["ఇన్‌పుట్"]}},
  ta:{law:["பிக்-ஓ","பிக் ஓ","நேரச் சிக்கலான","படிமுறைச் சிக்கலான","பயண விற்பனையாளர்","ஊகமுறை"],
    ex:{race:["வளர்ச்சிப் பந்தயம்","பந்தயம்"],contacts:["தொலைபேசித் தொடர்பு","தொடர்புகள்"],sort:["குமிழி","ஒன்றிணைப்பு","மதிப்பெண்"],delivery:["விநியோக","வேன்","கடைகள்"],password:["கடவுச்சொல்","பிட்"]},
    param:{n:["உள்ளீடு"]}},
  kn:{law:["ಬಿಗ್-ಓ","ಬಿಗ್ ಓ","ಸಮಯ ಸಂಕೀರ್ಣತೆ","ಅಲ್ಗಾರಿದಮ್ ಸಂಕೀರ್ಣತೆ","ಪ್ರಯಾಣ ಮಾರಾಟಗಾರ","ಅಂದಾಜು ವಿಧಾನ"],
    ex:{race:["ಬೆಳವಣಿಗೆ ಓಟ","ಓಟ"],contacts:["ಫೋನ್ ಸಂಪರ್ಕ","ಸಂಪರ್ಕಗಳ"],sort:["ಬಬಲ್","ಮರ್ಜ್","ಅಂಕಗಳ"],delivery:["ವಿತರಣಾ","ವ್ಯಾನ್","ಅಂಗಡಿ"],password:["ಪಾಸ್‌ವರ್ಡ್","ಬಿಟ್"]},
    param:{n:["ಇನ್‌ಪುಟ್"]}}
}
});
})(window.TB);
