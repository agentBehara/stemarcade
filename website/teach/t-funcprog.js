// Functional Programming (functions as values, map, filter, fold, immutability, recursion over lists) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Code on the canvas is plain text, never run.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,rr,sky,readout,pick}=TB;
const ID='funcprog', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
// code stays code: in hi/te/ta/kn a word joiner (U+2060) sits inside Latin keywords so they are not read as untranslated English
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1\u2060');
const JA=s=>String(s).replace(/[A-Za-z]{3,}/g,WJ), JN=s=>NL()?JA(s):String(s);
// all=true marks code: joined in every language but English, so code identical to the English code is not read as untranslated text
const J=(s,all)=>all?(LG()==='en'?String(s):JA(s)):(NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s));
const tx=(k,v)=>J(tx0(k,v),/^k\./.test(k));
// every canvas text goes through J(…, true): code words stay code in every language
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(J(s,1),x,y,mw); };
const label=(c,s,...a)=>TB.label(c,J(s,1),...a);
const MODES=['ƒ ∘ g','↦ ↦ ↦','⧩ ✔ ✘','∑ ⟵ 0','[h | t]'], md=v=>Math.max(0,MODES.indexOf(v));
const T=[31,28,35,22,40,26,33,19,37,30], P=[40,25,60,15,80,35,50,20,70,45], MK=[72,58,91,46,84,39,77,95,63,51], R=[6,4,12,0,9,7,3,15,8,10], C=[48,52,60,45,72,38,64,50,56,41];
const IDN={en:{temps:'temps',toF:'toF',hot:'hot',count:'count',pipe:'pipeline',prices:'prices',addTax:'addTax',marks:'marks',passed:'passed',overs:'overs',train:'train',newTrain:'newTrain',len:'len',total:'total',acc:'acc'},
 es:{temps:'temps',toF:'aF',hot:'calor',count:'cuenta',pipe:'cadena',prices:'precios',addTax:'conImp',marks:'notas',passed:'aprobado',overs:'tandas',train:'tren',newTrain:'trenNuevo',len:'largo',total:'suma',acc:'acu'}};
const I=()=>IDN[LG()==='es'?'es':'en'];
const CODE=(m,r)=>{ const d=I(), k=r.k; return [
 [`${d.toF} c = c * 9 / 5 + 32`,`${d.hot} = filter (> ${k})`,`${d.count} = length`,`${d.pipe} = ${d.count} . ${d.hot} . map ${d.toF}`,`${d.pipe} ${d.temps}  =  ${r.hot}`],
 [`${d.addTax} x = x * (1 + ${k} / 100)`,`map ${d.addTax} ${d.prices}`,`map f [a, b, c] = [f a, f b, f c]`,`${d.prices}  =  [${P.slice(0,Math.min(r.n,4)).join(', ')}${r.n>4?', …':''}]`],
 [`${d.passed} m = m >= ${k}`,`filter ${d.passed} ${d.marks}`,`filter p [] = []`,`filter p (h:t) | p h = h : filter p t`,`               | otherwise = filter p t`],
 [`foldl (+) ${k} ${d.overs}`,`foldl f ${d.acc} [] = ${d.acc}`,`foldl f ${d.acc} (h:t) = foldl f (f ${d.acc} h) t`,`foldl max 0 ${d.overs}  =  ${r.mx}`],
 [`${d.len} [] = 0`,`${d.len} (h:t) = 1 + ${d.len} t`,`${d.total} [] = 0`,`${d.total} (h:t) = h + ${d.total} t`,`${d.newTrain} = ${k} : ${d.train}`]][m]; };
TB.topic({
id:ID, subj:'math', ord:151, short:'↦ · ⧩ · ∑ · f ∘ g · h : t',
hint:[],
route:[{re:'functional programming|higher[- ]order function|first[- ]class function|map,? filter,? (and )?(reduce|fold)|\\bfoldl\\b|\\bfoldr\\b|\\bfold (left|right)\\b|map and filter|map function|filter function|reduce function|function composition|immutab|pure function|lambda function|haskell|programaci[oó]n funcional|funci[oó]n de orden superior|फ़ंक्शनल प्रोग्रामिंग|फंक्शनल प्रोग्रामिंग|उच्च[- ]क्रम फ़ंक्शन|ఫంక్షనల్ ప్రోగ్రామింగ్|ఉన్నత క్రమ ఫంక్షన్|செயல்கூறு நிரலாக்க|உயர் வரிசைச் செயல்கூறு|ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್|ಉನ್ನತ ಕ್ರಮ ಫಂಕ್ಷನ್',s:22}],
formula:'map f [a, b] = [f a, f b] · filter p xs · foldl f acc xs · (f . g) x = f (g x) · h : t',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:1,max:10,step:1}, k:{l:'p.k',u:'',min:0,max:120,step:1} },
examples:[
  {id:'weather',set:{m:MODES[0],n:7,k:90}},
  {id:'market',set:{m:MODES[1],n:5,k:10}},
  {id:'school',set:{m:MODES[2],n:8,k:60}},
  {id:'cricket',set:{m:MODES[3],n:6,k:0}},
  {id:'train',set:{m:MODES[4],n:5,k:30}}
],
calc(p){ const m=md(p.m), n=Math.round(clamp(+p.n||1,1,10)), k=Math.round(clamp(+p.k||0,0,120));
  const tc=T.slice(0,n), tf=tc.map(c=>c*9/5+32), hot=tf.filter(f=>f>k).length;
  const pr=P.slice(0,n), out=pr.map(x=>x*(1+k/100)), mk=MK.slice(0,n), kept=mk.filter(x=>x>=k);
  const ov=R.slice(0,n), accs=[k]; ov.forEach(x=>accs.push(accs[accs.length-1]+x)); const mx=Math.max(...ov);
  const co=C.slice(0,n), tot=co.reduce((a,b)=>a+b,0);
  return {m,n,k,tc,tf,hot,pr,out,sumP:pr.reduce((a,b)=>a+b,0),sumO:out.reduce((a,b)=>a+b,0),mk,kept,ov,accs,total:accs[n],mx,co,tot}; },
vals(p,r,ex){ return this.vals0(p,r,ex).map(([a,b])=>[JN(a),JN(b)]); },
vals0(p,r,ex){ const m=r.m;
  if(m===0) return [[tx('v.in'),r.tc.join(', ')+' °C'],[tx('v.f'),r.tf.map(x=>fmt(x,1)).join(', ')],[tx('v.hot',{k:fmt(r.k)}),fmt(r.hot)]];
  if(m===1) return [[tx('v.old'),r.pr.join(', ')],[tx('v.new'),r.out.map(x=>fmt(x,2)).join(', ')],[tx('v.sum'),fmt(r.sumP)+' → '+fmt(r.sumO,2)]];
  if(m===2) return [[tx('v.marks'),r.mk.join(', ')],[tx('v.kept',{k:fmt(r.k)}),r.kept.join(', ')||'[ ]'],[tx('v.count'),fmt(r.kept.length)+' / '+fmt(r.n)]];
  if(m===3) return [[tx('v.overs'),r.ov.join(', ')],[tx('v.accs'),r.accs.join(' → ')],[tx('v.total'),fmt(r.total)],[J('max',1),fmt(r.mx)]];
  return [[tx('v.coach'),r.co.join(', ')],[tx('v.len'),fmt(r.n)],[tx('v.tot'),fmt(r.tot)],[tx('v.newl'),'['+r.k+', '+r.co.slice(0,3).join(', ')+(r.n>3?', …':'')+']']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=r.m, n=r.n, k=r.k, S=(key,v)=>tx('sw.'+key,v), P=(key,c,v)=>S(key+(c===1?'1':''),v), L=a=>{ const s=a.slice(0,5).map(x=>fmt(x,1)).join(', '); return a.length>5?S('more',{s}):s; }, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and lists are filled in with {placeholders}.
  const N=fmt(n), lst=[r.tc,r.pr,r.mk,r.ov,r.co][m];
  out.push(P('q'+m,n,{n:N,l:L(lst),k}));
  out.push(S('fp'));
  out.push(m===0?P('r0',r.hot,{h:fmt(r.hot)})
    :m===1?S('r1',{a:fmt(r.sumP),b:fmt(r.sumO,2)})
    :m===2?S(r.kept.length?'r2':'r2none',{c:fmt(r.kept.length),n,l:L(r.kept)})
    :m===3?S('r3',{k,t:r.ov.slice(0,4).join(' + ')+(n>4?' + …':''),tot:fmt(r.total),mx:fmt(r.mx)})
    :P('r4',n,{n:N,tot:fmt(r.tot),n1:n+1}));
  out.push(S('try'+m));
  return out; },
talk(p,r,ex){ const m=r.m, o={n:fmt(r.n),k:fmt(r.k),h:fmt(r.hot),a:fmt(r.sumP),b:fmt(r.sumO,2),c:fmt(r.kept.length),t:fmt(r.total),x:fmt(r.mx),l:fmt(r.n),s:fmt(r.tot),s2:fmt(r.tot+r.k),n1:fmt(r.n+1)};
  return [tx('t1.m'+m,o),tx('t2.m'+m,o),tx('t3.m'+m),tx('t4.'+ex.id),tx('t5')]; },
cell(c,x,y,w,s,col,fill){ c.fillStyle=fill||THEME.panel; rr(c,x,y,w,34,7); c.fill(); if(col){ c.strokeStyle=col; c.lineWidth=2.5; rr(c,x,y,w,34,7); c.stroke(); } txt(c,s,x+w/2,y+17,THEME.ink,13,'center',w-4); },
mach(c,x,y,w,s,on){ c.fillStyle=on?THEME.gold:THEME.vel; rr(c,x,y,w,40,10); c.fill(); txt(c,s,x+w/2,y+20,'#1e2240',14,'center',w-8); },
draw(c,W,H,p,r,t,ex){
  const m=r.m, done=t>=999, ink=THEME.ink, d=I(), n=r.n, cw=Math.min(54,560/n), x0=300-n*cw/2, K=s=>J(s,1);
  sky(c,W,H); label(c,tx('ex.'+ex.id),300,24,THEME.gold,17);
  const step=done?n:Math.floor(t*1.6)%(n+3);
  if(m===0){ txt(c,tx('c.list',{u:'°C'}),20,58,THEME.muted,12,'left',300);
    r.tc.forEach((v,i)=>this.cell(c,x0+i*cw,68,cw-4,v));
    const stage=done?3:Math.floor(t*0.8)%4;
    [['map '+K(d.toF),0],['filter (> '+r.k+')',1],['length',2]].forEach(([s,i])=>{ this.mach(c,40+i*190,140,170,K(s),stage===i); if(i<2) txt(c,'→',225+i*190,160,THEME.muted,18); });
    r.tf.forEach((v,i)=>this.cell(c,x0+i*cw,210,cw-4,fmt(v,1),stage>=1&&v>r.k?THEME.force:null));
    r.tf.forEach((v,i)=>{ if(stage>=1&&v<=r.k){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0+i*cw+4,214); c.lineTo(x0+i*cw+cw-8,240); c.stroke(); } });
    label(c,tx('c.hot',{h:fmt(r.hot),k:fmt(r.k)}),300,290,THEME.gold,16);
    txt(c,'('+K(d.count)+' . '+K(d.hot)+' . map '+K(d.toF)+') '+K(d.temps)+' = '+r.hot,300,340,THEME.vel,15,'center',570);
    label(c,tx('c.fv'),300,400,THEME.muted,13); label(c,tx('c.comp'),300,450,THEME.good,13);
  } else if(m===1){ txt(c,K(d.prices)+'  ('+tx('c.unch')+')',20,58,THEME.muted,12,'left',400);
    r.pr.forEach((v,i)=>this.cell(c,x0+i*cw,68,cw-4,v));
    this.mach(c,190,150,220,K(d.addTax)+' (+'+r.k+'%)',true);
    for(let i=0;i<Math.min(step,n);i++){ c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0+i*cw+cw/2-2,104); c.lineTo(x0+i*cw+cw/2-2,250); c.stroke(); this.cell(c,x0+i*cw,252,cw-4,fmt(r.out[i],2),THEME.good); }
    txt(c,'map '+K(d.addTax)+' '+K(d.prices),300,316,THEME.vel,15,'center',570);
    label(c,tx('c.sum',{a:fmt(r.sumP),b:fmt(r.sumO,2)}),300,370,THEME.gold,15); label(c,tx('c.same'),300,420,THEME.muted,13); label(c,tx('c.newl'),300,470,THEME.good,13);
  } else if(m===2){ txt(c,K(d.marks),20,58,THEME.muted,12,'left',300);
    r.mk.forEach((v,i)=>{ const ok=v>=r.k, seen=i<step; this.cell(c,x0+i*cw,68,cw-4,v,seen?(ok?THEME.good:THEME.force):null); if(seen) txt(c,ok?'✔':'✘',x0+i*cw+cw/2-2,118,ok?THEME.good:THEME.force,16); });
    this.mach(c,190,150,220,K(d.passed)+' (≥ '+r.k+')',true);
    const kept=r.mk.map((v,i)=>[v,i]).filter(([v,i])=>v>=r.k&&i<step), kw=Math.min(54,560/Math.max(1,r.kept.length)), kx=300-r.kept.length*kw/2;
    kept.forEach(([v],j)=>this.cell(c,kx+j*kw,252,kw-4,v,THEME.good));
    if(!r.kept.length&&step>=n) txt(c,'[ ]',300,270,THEME.force,18);
    label(c,tx('c.kept',{c:fmt(r.kept.length),n:fmt(r.n),k:fmt(r.k)}),300,330,THEME.gold,15); label(c,tx('c.pred'),300,390,THEME.muted,13);
  } else if(m===3){ const s=Math.min(step,n);
    r.ov.forEach((v,i)=>this.cell(c,x0+i*cw,90,cw-4,v,i<s?THEME.good:null));
    txt(c,tx('c.overs'),20,70,THEME.muted,12,'left',300);
    const ax=s<n?x0+s*cw+cw/2-2:x0+n*cw+10; c.fillStyle=THEME.gold; rr(c,ax-34,160,68,40,10); c.fill(); txt(c,String(r.accs[s]),ax,180,'#1e2240',17,'center',64); txt(c,K(d.acc),ax,214,THEME.gold,12);
    txt(c,r.accs.slice(0,s+1).join(' → '),300,270,THEME.vel,15,'center',570);
    label(c,tx('c.tot',{t:fmt(r.total)}),300,330,THEME.gold,16); label(c,tx('c.max',{x:fmt(r.mx)}),300,380,THEME.good,14); label(c,tx('c.fold'),300,440,THEME.muted,13);
  } else { const s=Math.min(step,n), y=110, ccw=Math.min(100,520/(n+1)), tx0_=50+ccw;
    for(let i=0;i<n;i++){ const x=tx0_+i*ccw; c.fillStyle=i<s?THEME.vel:THEME.panel; rr(c,x,y,ccw-10,44,8); c.fill(); txt(c,String(r.co[i]),x+(ccw-10)/2,y+22,i<s?'#1e2240':ink,14,'center',ccw-14); if(i<n-1){ c.fillStyle=THEME.muted; c.fillRect(x+ccw-10,y+20,10,4); } }
    txt(c,'🚂',tx0_-ccw/2+4,y+22,ink,26); txt(c,tx('c.old'),tx0_,y-16,THEME.muted,12,'left',300);
    // the new list shares the old one
    const ny=210; c.fillStyle=THEME.gold; rr(c,tx0_-ccw+10,ny,ccw-14,40,8); c.fill(); txt(c,String(r.k),tx0_-ccw/2+3,ny+20,'#1e2240',14);
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(tx0_-6,ny+12); c.lineTo(tx0_+12,y+48); c.stroke(); txt(c,tx('c.share'),tx0_+30,ny+20,THEME.gold,12,'left',380);
    for(let i=0;i<Math.min(s,6);i++) txt(c,(i?'  '.repeat(i):'')+K(d.len)+' '+(i===0?K(d.train):'t'+i)+' = 1 + '+K(d.len)+' t'+(i+1),40,290+i*24,ink,13,'left',540);
    if(s>=n) label(c,tx('c.len',{l:fmt(r.n),s:fmt(r.tot)}),300,450,THEME.gold,15);
    label(c,tx('c.imm',{n1:fmt(r.n+1)}),300,500,THEME.good,13); }
  c.fillStyle=THEME.panel; rr(c,612,56,336,262,12); c.fill(); txt(c,tx('c.code'),626,74,THEME.muted,13,'left',300);
  const L=CODE(m,r).map(s=>J(s,1)), hl=done?L.length-1:Math.floor(t*0.8)%L.length;
  L.forEach((s,i)=>{ if(i===hl){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,88+i*42,328,38); } txt(c,s,624,107+i*42,i===hl?THEME.gold:ink,13,'left',318); });
  readout(c,this.vals0(p,r,ex).map(a=>J(a[0]+': '+a[1],1)),612,336); },
problems(p,r,ex){ const m=r.m, k=fmt(r.k), n=fmt(r.n); let cur;
  if(m===0) cur={from:true,q:tx('q1.m0',{l:r.tc.join(', '),k}),steps:[tx('s1.m0b',{l:r.tf.map(x=>fmt(x,1)).join(', ')}),tx('s1.m0',{k,l:r.tf.filter(f=>f>r.k).map(x=>fmt(x,1)).join(', ')||'[ ]'})],ans:fmt(r.hot)};
  else if(m===1) cur={from:true,q:tx('q1.m1',{l:r.pr.join(', '),k}),steps:[tx('s1.m1a',{k,f:fmt(1+r.k/100,2)}),'['+r.out.map(x=>fmt(x,2)).join(', ')+']'],ans:'['+r.out.map(x=>fmt(x,2)).join(', ')+']'};
  else if(m===2) cur={from:true,q:tx('q1.m2',{l:r.mk.join(', '),k}),steps:[tx('s1.m2',{k}),'['+(r.kept.join(', '))+']'],ans:'['+r.kept.join(', ')+'] ('+r.kept.length+')'};
  else if(m===3) cur={from:true,q:tx('q1.m3',{l:r.ov.join(', '),k}),steps:[r.accs.join(' → '),tx('s1.m3',{x:fmt(r.mx)})],ans:fmt(r.total)};
  else cur={from:true,q:tx('q1.m4',{l:r.co.join(', '),k,n}),steps:[tx('s1.m4a',{n}),tx('s1.m4b',{s:fmt(r.tot)}),tx('s1.m4c',{k,n1:fmt(r.n+1)})],ans:tx('a1.m4',{n,s:fmt(r.tot),n1:fmt(r.n+1)})};
  const f2=pick([2,3,10]), l2=[pick([1,2,3]),pick([4,5,6]),pick([7,8,9])];
  const q2={q:tx('q2',{f:f2,l:l2.join(', ')}),steps:[`[${f2} × ${l2[0]}, ${f2} × ${l2[1]}, ${f2} × ${l2[2]}]`,tx('s2')],ans:'['+l2.map(x=>x*f2).join(', ')+']'};
  const l3=[pick([3,8,12]),pick([5,14,20]),pick([7,10,18]),pick([2,9,15])], th=pick([6,9,11]), kp=l3.filter(x=>x>th);
  const q3={q:tx('q3',{l:l3.join(', '),t:th}),steps:[l3.map(x=>x+(x>th?' ✔':' ✘')).join(', '),tx('s3')],ans:'['+kp.join(', ')+']'};
  const a=pick([1,2,3]), b=pick([4,5]), c3=pick([6,7,8]), fl=((0-a)-b)-c3, fr=a-(b-(c3-0));
  const q4={q:tx('q4',{a,b,c:c3}),steps:[tx('s4a',{a,b,c:c3,l:fl}),tx('s4b',{a,b,c:c3,r:fr})],ans:tx('a4',{l:fl,r:fr})};
  const pa=pick([2,3,5]), pb=pick([2,3,4]), px=pick([1,4,10]);
  const q5={q:tx('q5',{a:pa,b:pb,x:px}),steps:[`(f . g) ${px} = f (g ${px}) = f(${pb * px}) = ${pb*px+pa}`,`(g . f) ${px} = g (f ${px}) = g(${px+pa}) = ${pb*(px+pa)}`,tx('s5')],ans:`${pb*px+pa}; ${pb*(px+pa)}`};
  return [cur,q2,q3,q4,q5].map(o=>Object.assign(o,{q:JN(o.q),steps:o.steps.map(x=>JN(x)),ans:JN(o.ans)})); },
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  const a=bare.find(n=>n.v>=1&&n.v<=10&&Number.isInteger(n.v)); if(a){ setP('n',a.v); a.kind='used'; }
  const b=bare.find(n=>n.kind!=='used'&&n.v>=0&&n.v<=120); if(b){ setP('k',b.v); b.kind='used'; } },
tests:[
  ["en","functional programming: function composition on 7 temperatures, count days above 90 °F","weather",{"m":MODES[0],"n":7,"k":90}],
  ["en","map function: 5 market prices with 10 percent tax added","market",{"m":MODES[1],"n":5,"k":10}],
  ["en","filter function: 8 class marks, keep those at least 60","school",{"m":MODES[2],"n":8,"k":60}],
  ["en","fold left: total runs of a cricket team over 6 overs, starting from 0","cricket",{"m":MODES[3],"n":6,"k":0}],
  ["en","functional programming: recursion over a list of 5 train coaches, prepend 30, immutable","train",{"m":MODES[4],"n":5,"k":30}],
  ["es","programación funcional: map de 6 precios del mercado con 18 por ciento","market",{"m":MODES[1],"n":6,"k":18}],
  ["es","programación funcional: filter de 10 notas, mínimo 50","school",{"m":MODES[2],"n":10,"k":50}],
  ["hi","फ़ंक्शनल प्रोग्रामिंग: क्रिकेट के 8 ओवर के रन, फ़ोल्ड","cricket",{"m":MODES[3],"n":8}],
  ["hi","फ़ंक्शनल प्रोग्रामिंग: 6 डिब्बों की रेलगाड़ी सूची, पुनरावर्तन","train",{"m":MODES[4],"n":6}],
  ["te","ఫంక్షనల్ ప్రోగ్రామింగ్: 5 రోజుల ఉష్ణోగ్రతలు, ఫంక్షన్ సంయోగం","weather",{"m":MODES[0],"n":5}],
  ["te","ఫంక్షనల్ ప్రోగ్రామింగ్: 7 మార్కులు, ఫిల్టర్","school",{"m":MODES[2],"n":7}],
  ["ta","செயல்கூறு நிரலாக்கம்: 4 சந்தை விலைகள், வரைபடமாக்கல்","market",{"m":MODES[1],"n":4}],
  ["ta","செயல்கூறு நிரலாக்கம்: கிரிக்கெட் 9 ஓவர்கள், மடிப்பு","cricket",{"m":MODES[3],"n":9}],
  ["kn","ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: 3 ಬೋಗಿಗಳ ರೈಲು ಪಟ್ಟಿ, ಪುನರಾವರ್ತನೆ","train",{"m":MODES[4],"n":3}],
  ["kn","ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: 6 ದಿನಗಳ ತಾಪಮಾನ, ಫಂಕ್ಷನ್ ಸಂಯೋಜನೆ","weather",{"m":MODES[0],"n":6}]
],
i18n:{
 en:{
   "sw.q0":"{n} days of temperature readings in °C: {l}. How many days are hotter than {k} °F?","sw.q01":"{n} day of temperature readings in °C: {l}. How many days are hotter than {k} °F?","sw.q1":"{n} prices in a shop: {l}. Add {k} % tax to each.","sw.q11":"{n} price in a shop: {l}. Add {k} % tax to each.","sw.q2":"{n} marks: {l}. Keep only those of {k} or more.","sw.q21":"{n} mark: {l}. Keep only those of {k} or more.","sw.q3":"Runs in {n} overs of cricket: {l}. Find the total, starting from {k}.","sw.q31":"Runs in {n} over of cricket: {l}. Find the total, starting from {k}.","sw.q4":"A train has {n} coaches with {l} passengers. A new coach with {k} people joins at the front.","sw.q41":"A train has {n} coach with {l} passengers. A new coach with {k} people joins at the front.","sw.more":"{s} and more","sw.fp":"<b>Functional programming</b> builds programs from small functions that take a list and give back a <b>new</b> list or value, never changing the original.","sw.r0":"<b>map</b> turns each reading into °F, <b>filter</b> keeps the hot ones, <b>length</b> counts them: <b>{h} hot days</b>. Joining functions like this is called composition.","sw.r01":"<b>map</b> turns each reading into °F, <b>filter</b> keeps the hot ones, <b>length</b> counts them: <b>{h} hot day</b>. Joining functions like this is called composition.","sw.r1":"<b>map</b> applies the same rule to every item: the total goes from {a} to <b>{b}</b>. The old price list is unchanged.","sw.r2":"<b>filter</b> keeps the items that pass a test: <b>{c} of {n}</b> marks are kept: {l}.","sw.r2none":"<b>filter</b> keeps the items that pass a test: <b>{c} of {n}</b> marks are kept.","sw.r3":"<b>fold</b> walks along the list carrying a running total: {k} + {t} = <b>{tot}</b>. Folding with \"max\" instead gives the best over: {mx}.","sw.r4":"A list is a head (first item) plus a tail (the rest). Counting calls itself on the tail until the list is empty: {n} coaches, {tot} passengers. Adding at the front makes a new list of {n1} that shares the old coaches.","sw.r41":"A list is a head (first item) plus a tail (the rest). Counting calls itself on the tail until the list is empty: {n} coach, {tot} passengers. Adding at the front makes a new list of {n1} that shares the old coaches.","sw.try0":"Try it: change the °F limit and watch the gold result update.","sw.try1":"Try it: change the tax % and watch the gold result update.","sw.try2":"Try it: change the pass mark and watch the gold result update.","sw.try3":"Try it: change the starting total and watch the gold result update.","sw.try4":"Try it: change n and watch the gold result update.",
  "s1.m0b":"map toF: {l}","s4a":"foldl: ((0 − {a}) − {b}) − {c} = {l}","s4b":"foldr: {a} − ({b} − ({c} − 0)) = {r}",
  "name":"Functional Programming: Map, Filter, Fold and Immutable Lists",
  "fsub":"functions are values: pass them to map, filter and fold, compose them, and build new lists instead of changing old ones",
  "idea":"In functional programming a program is built from functions. Functions are first-class values: they can be stored, passed as arguments and returned, as in map f xs. Higher-order functions do common jobs on lists: map applies a function to every item, filter keeps the items that pass a test, and fold (reduce) combines all items into one value. Data is immutable — a function returns a new list and never changes the old one — and lists are processed by recursion on the head (first item) and tail (the rest).",
  "p.m":"idea shown","p.n":"list length n","p.k":"value (threshold, %, start, new item)",
  "ex.weather":"🌡️ Composition: hot days","ex.market":"🛒 map: prices with tax","ex.school":"🏫 filter: pass marks","ex.cricket":"🏏 fold: total runs","ex.train":"🚆 Recursion: train coaches",
  "v.in":"temperatures","v.f":"after map toF (°F)","v.hot":"days above {k} °F","v.old":"old list (unchanged)","v.new":"new list","v.sum":"sum","v.marks":"marks","v.kept":"kept (≥ {k})","v.count":"count","v.overs":"runs per over","v.accs":"accumulator","v.total":"total","v.coach":"passengers per coach","v.len":"length","v.tot":"total passengers","v.newl":"new list",
  "c.list":"list of temperatures ({u})","c.hot":"{h} days above {k} °F","c.fv":"functions are values: passed to map and filter","c.comp":"(f . g) x = f (g x): read right to left",
  "c.unch":"unchanged","c.sum":"sum {a} → {b}","c.same":"same function applied to every item","c.newl":"map returns a NEW list",
  "c.kept":"{c} of {n} kept (≥ {k})","c.pred":"the test (predicate) returns true or false",
  "c.overs":"runs in each over","c.tot":"total = {t}","c.max":"foldl max gives {x}","c.fold":"fold combines a list into one value",
  "c.old":"train: old list","c.share":"new list = value : train (the old coaches are shared, not copied)","c.len":"length {l} · total {s}","c.imm":"immutable: the old list still exists; the new one has {n1} items",
  "c.code":"code (shown, not run)",
  "t1.m0":"map toF turns {n} Celsius readings into Fahrenheit, filter keeps the {h} above {k} °F, and length counts them: one pipeline of three functions.",
  "t1.m1":"map adds {k}% to each of {n} prices: the total goes from {a} to {b}. The original list is untouched.",
  "t1.m2":"filter keeps {c} of the {n} marks that are at least {k}. The order of the kept items does not change.",
  "t1.m3":"foldl (+) starts at {k} and adds each over in turn: the total is {t}. With max instead of (+), the same fold gives {x}.",
  "t1.m4":"len calls itself on the tail until the list is empty: {l} coaches, {s} passengers. Putting {k} in front makes a new list of {n1} items that shares the old coaches.",
  "t2.m0":"Functions are first-class: toF is passed to map like any value. Composition (f . g) builds a new function, and (> {k}) is a partially applied function.",
  "t2.m1":"map is a higher-order function: it takes a function and a list and returns a new list of the same length.",
  "t2.m2":"filter takes a predicate (a function that returns true or false) and returns a new, possibly shorter, list.",
  "t2.m3":"fold (also called reduce) walks the list with an accumulator. foldl works from the left, foldr from the right; for (+) they agree, for (−) they do not.",
  "t2.m4":"A list is a head followed by a tail. A recursive function handles the empty list (base case) and then the head plus the result on the tail.",
  "t3.m0":"Ask: what would count . map toF give? Why does the order of composition matter?",
  "t3.m1":"Ask: after map, does the prices list still hold the old values? Why is that useful?",
  "t3.m2":"Ask: can filter ever return a longer list? What does it return if nothing passes?",
  "t3.m3":"Ask: which fold gives the highest single over? Which gives the number of overs?",
  "t3.m4":"Ask: what is the base case of len? What happens if we forget it?",
  "t4.weather":"Weather services chain small functions to clean, convert and count millions of readings.","t4.market":"Billing systems map a price rule over every item in a cart.","t4.school":"School report tools filter pupils who meet a target mark.","t4.cricket":"Score apps fold ball-by-ball data into totals, averages and records.","t4.train":"Railway systems store train layouts as lists and build new versions without changing the old ones.",
  "t5":"No side effects: a pure function always gives the same output for the same input and changes nothing else. That makes code easier to test and to run on many processors at once (as in map-reduce for big data).",
  "q1.m0":"On the board: temperatures [{l}] °C. Find (length . filter (> {k}) . map toF), where toF c = c × 9 ÷ 5 + 32.","s1.m0":"filter (> {k}): {l}",
  "q1.m1":"On the board: prices [{l}]. Find map addTax prices, where addTax x = x × (1 + {k} ÷ 100).","s1.m1a":"each item × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"On the board: marks [{l}]. Find filter (≥ {k}) marks and its length.","s1.m2":"keep each mark that is at least {k}",
  "q1.m3":"On the board: runs per over [{l}]. Find foldl (+) {k} over this list.","s1.m3":"foldl max 0 would give {x}",
  "q1.m4":"On the board: coaches with [{l}] passengers; len [] = 0, len (h:t) = 1 + len t. Find len and total of the list, and the length of {k} : train.","s1.m4a":"len unwinds {n} times to the base case","s1.m4b":"total = {s}","s1.m4c":"{k} : train has {n1} items; train itself is unchanged","a1.m4":"len {n}, total {s}, new list {n1} items",
  "q2":"Find map (* {f}) [{l}].","s2":"the list keeps its length; the old list is unchanged",
  "q3":"Find filter (> {t}) [{l}].","s3":"keep only the items that pass the test",
  "q4":"Compare foldl (−) 0 and foldr (−) 0 on the list [{a}, {b}, {c}].","a4":"foldl {l}, foldr {r}",
  "q5":"f x = x + {a} and g x = {b} × x. Find (f . g) {x} and (g . f) {x}.","s5":"composition order matters: (f . g) x = f (g x)"
 },
 es:{
   "sw.q0":"{n} días de lecturas de temperatura en °C: {l}. ¿Cuántos días pasan de {k} °F?","sw.q01":"{n} día de lecturas de temperatura en °C: {l}. ¿Cuántos días pasan de {k} °F?","sw.q1":"{n} precios en una tienda: {l}. Suma un {k} % de impuesto a cada uno.","sw.q11":"{n} precio en una tienda: {l}. Suma un {k} % de impuesto a cada uno.","sw.q2":"{n} notas: {l}. Quédate solo con las de {k} o más.","sw.q21":"{n} nota: {l}. Quédate solo con las de {k} o más.","sw.q3":"Carreras en {n} overs de críquet: {l}. Halla el total, empezando desde {k}.","sw.q31":"Carreras en {n} over de críquet: {l}. Halla el total, empezando desde {k}.","sw.q4":"Un tren tiene {n} vagones con {l} pasajeros. Un vagón nuevo con {k} personas se une por delante.","sw.q41":"Un tren tiene {n} vagón con {l} pasajeros. Un vagón nuevo con {k} personas se une por delante.","sw.more":"{s} y más","sw.fp":"La <b>programación funcional</b> construye programas con funciones pequeñas que reciben una lista y devuelven una lista o un valor <b>nuevo</b>, sin cambiar nunca el original.","sw.r0":"<b>map</b> pasa cada lectura a °F, <b>filter</b> se queda con las calurosas, <b>length</b> las cuenta: <b>{h} días calurosos</b>. Unir funciones así se llama composición.","sw.r01":"<b>map</b> pasa cada lectura a °F, <b>filter</b> se queda con las calurosas, <b>length</b> las cuenta: <b>{h} día caluroso</b>. Unir funciones así se llama composición.","sw.r1":"<b>map</b> aplica la misma regla a cada elemento: el total pasa de {a} a <b>{b}</b>. La lista de precios vieja no cambia.","sw.r2":"<b>filter</b> se queda con los elementos que pasan una prueba: se quedan <b>{c} de {n}</b> notas: {l}.","sw.r2none":"<b>filter</b> se queda con los elementos que pasan una prueba: se quedan <b>{c} de {n}</b> notas.","sw.r3":"<b>fold</b> recorre la lista llevando un total acumulado: {k} + {t} = <b>{tot}</b>. Si se pliega con \"max\" se obtiene el mejor over: {mx}.","sw.r4":"Una lista es una cabeza (el primer elemento) más una cola (el resto). Contar se llama a sí mismo sobre la cola hasta que la lista queda vacía: {n} vagones, {tot} pasajeros. Añadir por delante crea una lista nueva de {n1} que comparte los vagones viejos.","sw.r41":"Una lista es una cabeza (el primer elemento) más una cola (el resto). Contar se llama a sí mismo sobre la cola hasta que la lista queda vacía: {n} vagón, {tot} pasajeros. Añadir por delante crea una lista nueva de {n1} que comparte los vagones viejos.","sw.try0":"Pruébalo: cambia el límite en °F y mira cómo se actualiza el resultado dorado.","sw.try1":"Pruébalo: cambia el % de impuesto y mira cómo se actualiza el resultado dorado.","sw.try2":"Pruébalo: cambia la nota de aprobado y mira cómo se actualiza el resultado dorado.","sw.try3":"Pruébalo: cambia el total inicial y mira cómo se actualiza el resultado dorado.","sw.try4":"Pruébalo: cambia n y mira cómo se actualiza el resultado dorado.",
  "s1.m0b":"map aF: {l}","s4a":"foldl (desde la izquierda): ((0 − {a}) − {b}) − {c} = {l}","s4b":"foldr (desde la derecha): {a} − ({b} − ({c} − 0)) = {r}",
  "name":"Programación funcional: map, filter, fold y listas inmutables",
  "fsub":"las funciones son valores: se pasan a map, filter y fold, se componen y se crean listas nuevas en vez de cambiar las viejas",
  "idea":"En programación funcional un programa se construye con funciones. Las funciones son valores de primera clase: se guardan, se pasan como argumentos y se devuelven, como en map f xs. Las funciones de orden superior hacen tareas comunes con listas: map aplica una función a cada elemento, filter conserva los que pasan una prueba y fold (reduce) combina todos en un solo valor. Los datos son inmutables —una función devuelve una lista nueva y nunca cambia la vieja— y las listas se recorren por recursión sobre la cabeza (primer elemento) y la cola (el resto).",
  "p.m":"idea mostrada","p.n":"longitud de la lista n","p.k":"valor (umbral, %, inicio, elemento nuevo)",
  "ex.weather":"🌡️ Composición: días calurosos","ex.market":"🛒 map: precios con impuesto","ex.school":"🏫 filter: notas aprobadas","ex.cricket":"🏏 fold: total de carreras","ex.train":"🚆 Recursión: vagones de tren",
  "v.in":"temperaturas","v.f":"tras map aF (°F)","v.hot":"días por encima de {k} °F","v.old":"lista vieja (sin cambios)","v.new":"lista nueva","v.sum":"suma","v.marks":"notas","v.kept":"conservadas (≥ {k})","v.count":"cantidad","v.overs":"carreras por tanda","v.accs":"acumulador","v.total":"total","v.coach":"pasajeros por vagón","v.len":"longitud","v.tot":"total de pasajeros","v.newl":"lista nueva",
  "c.list":"lista de temperaturas ({u})","c.hot":"{h} días por encima de {k} °F","c.fv":"las funciones son valores: se pasan a map y filter","c.comp":"(f . g) x = f (g x): se lee de derecha a izquierda",
  "c.unch":"sin cambios","c.sum":"suma {a} → {b}","c.same":"la misma función en cada elemento","c.newl":"map devuelve una lista NUEVA",
  "c.kept":"{c} de {n} conservadas (≥ {k})","c.pred":"la prueba (predicado) devuelve verdadero o falso",
  "c.overs":"carreras en cada tanda","c.tot":"total = {t}","c.max":"foldl max da {x}","c.fold":"fold combina una lista en un solo valor",
  "c.old":"tren: lista vieja","c.share":"lista nueva = valor : tren (los vagones viejos se comparten, no se copian)","c.len":"longitud {l} · total {s}","c.imm":"inmutable: la lista vieja sigue existiendo; la nueva tiene {n1} elementos",
  "c.code":"código (se muestra, no se ejecuta)",
  "t1.m0":"map aF convierte {n} lecturas en Celsius a Fahrenheit, filter conserva las {h} por encima de {k} °F y length las cuenta: una cadena de tres funciones.",
  "t1.m1":"map suma un {k}% a cada uno de los {n} precios: el total pasa de {a} a {b}. La lista original no se toca.",
  "t1.m2":"filter conserva {c} de las {n} notas que son al menos {k}. El orden de las conservadas no cambia.",
  "t1.m3":"foldl (+) empieza en {k} y suma cada tanda por turno: el total es {t}. Con max en lugar de (+), el mismo fold da {x}.",
  "t1.m4":"largo se llama a sí misma sobre la cola hasta que la lista queda vacía: {l} vagones, {s} pasajeros. Poner {k} delante crea una lista nueva de {n1} elementos que comparte los vagones viejos.",
  "t2.m0":"Las funciones son de primera clase: aF se pasa a map como cualquier valor. La composición (f . g) crea una función nueva, y (> {k}) es una función aplicada parcialmente.",
  "t2.m1":"map es una función de orden superior: recibe una función y una lista y devuelve una lista nueva de la misma longitud.",
  "t2.m2":"filter recibe un predicado (una función que devuelve verdadero o falso) y devuelve una lista nueva, quizá más corta.",
  "t2.m3":"fold (también llamado reduce) recorre la lista con un acumulador. foldl trabaja desde la izquierda y foldr desde la derecha; con (+) coinciden, con (−) no.",
  "t2.m4":"Una lista es una cabeza seguida de una cola. Una función recursiva trata la lista vacía (caso base) y luego la cabeza más el resultado sobre la cola.",
  "t3.m0":"Pregunta: ¿qué daría cuenta . map aF? ¿Por qué importa el orden de la composición?",
  "t3.m1":"Pregunta: después de map, ¿la lista de precios conserva los valores viejos? ¿Por qué es útil?",
  "t3.m2":"Pregunta: ¿puede filter devolver una lista más larga? ¿Qué devuelve si nada pasa la prueba?",
  "t3.m3":"Pregunta: ¿qué fold da la tanda más alta? ¿Cuál da el número de tandas?",
  "t3.m4":"Pregunta: ¿cuál es el caso base de largo? ¿Qué pasa si lo olvidamos?",
  "t4.weather":"Los servicios meteorológicos encadenan funciones pequeñas para limpiar, convertir y contar millones de lecturas.","t4.market":"Los sistemas de cobro aplican con map una regla de precio a cada artículo del carrito.","t4.school":"Las herramientas de boletines filtran a los alumnos que alcanzan una nota objetivo.","t4.cricket":"Las apps de marcadores pliegan datos bola a bola en totales, medias y récords.","t4.train":"Los sistemas ferroviarios guardan la composición de los trenes como listas y crean versiones nuevas sin cambiar las viejas.",
  "t5":"Sin efectos secundarios: una función pura siempre da la misma salida para la misma entrada y no cambia nada más. Así el código es más fácil de probar y de ejecutar en muchos procesadores a la vez (como map-reduce en big data).",
  "q1.m0":"En la pizarra: temperaturas [{l}] °C. Halla (length . filter (> {k}) . map aF), con aF c = c × 9 ÷ 5 + 32.","s1.m0":"filter (> {k}) conserva: {l}",
  "q1.m1":"En la pizarra: precios [{l}]. Halla map conImp precios, con conImp x = x × (1 + {k} ÷ 100).","s1.m1a":"cada elemento × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"En la pizarra: notas [{l}]. Halla filter (≥ {k}) notas y su longitud.","s1.m2":"conserva cada nota que sea al menos {k}",
  "q1.m3":"En la pizarra: carreras por tanda [{l}]. Halla foldl (+) {k} sobre esta lista.","s1.m3":"foldl max 0 daría {x}",
  "q1.m4":"En la pizarra: vagones con [{l}] pasajeros; largo [] = 0, largo (h:t) = 1 + largo t. Halla la longitud y el total de la lista, y la longitud de {k} : tren.","s1.m4a":"largo se desenrolla {n} veces hasta el caso base","s1.m4b":"total = {s}","s1.m4c":"{k} : tren tiene {n1} elementos; tren no cambia","a1.m4":"longitud {n}, total {s}, lista nueva de {n1} elementos",
  "q2":"Halla map (* {f}) [{l}].","s2":"la lista conserva su longitud; la vieja no cambia",
  "q3":"Halla filter (> {t}) [{l}].","s3":"conserva solo los elementos que pasan la prueba",
  "q4":"Compara foldl (−) 0 y foldr (−) 0 sobre la lista [{a}, {b}, {c}].","a4":"izquierda {l}, derecha {r}",
  "q5":"f x = x + {a} y g x = {b} × x. Halla (f . g) {x} y (g . f) {x}.","s5":"el orden de composición importa: (f . g) x = f (g x)"
 },
 hi:{
   "sw.q0":"°C में {n} दिनों के तापमान: {l}। कितने दिन {k} °F से ज़्यादा गरम हैं?","sw.q01":"°C में {n} दिनों के तापमान: {l}। कितने दिन {k} °F से ज़्यादा गरम हैं?","sw.q1":"एक दुकान में {n} दाम: {l}। हर एक पर {k} % कर जोड़ो।","sw.q11":"एक दुकान में {n} दाम: {l}। हर एक पर {k} % कर जोड़ो।","sw.q2":"{n} अंक: {l}। केवल {k} या उससे ज़्यादा वाले रखो।","sw.q21":"{n} अंक: {l}। केवल {k} या उससे ज़्यादा वाले रखो।","sw.q3":"क्रिकेट के {n} ओवरों में रन: {l}। {k} से शुरू करके कुल जोड़ निकालो।","sw.q31":"क्रिकेट के {n} ओवरों में रन: {l}। {k} से शुरू करके कुल जोड़ निकालो।","sw.q4":"एक रेलगाड़ी में {n} डिब्बे हैं, जिनमें {l} यात्री हैं। {k} लोगों वाला एक नया डिब्बा आगे जुड़ता है।","sw.q41":"एक रेलगाड़ी में {n} डिब्बे हैं, जिनमें {l} यात्री हैं। {k} लोगों वाला एक नया डिब्बा आगे जुड़ता है।","sw.more":"{s} और आगे","sw.fp":"<b>फ़ंक्शनल प्रोग्रामिंग</b> छोटे फ़ंक्शनों से प्रोग्राम बनाती है जो एक सूची लेते हैं और एक <b>नई</b> सूची या मान लौटाते हैं, मूल को कभी नहीं बदलते।","sw.r0":"<b>map</b> हर तापमान को °F में बदलता है, <b>filter</b> गरम वाले रखता है, <b>length</b> उन्हें गिनता है: <b>{h} गरम दिन</b>। फ़ंक्शनों को ऐसे जोड़ना संयोजन कहलाता है।","sw.r01":"<b>map</b> हर तापमान को °F में बदलता है, <b>filter</b> गरम वाले रखता है, <b>length</b> उन्हें गिनता है: <b>{h} गरम दिन</b>। फ़ंक्शनों को ऐसे जोड़ना संयोजन कहलाता है।","sw.r1":"<b>map</b> हर चीज़ पर एक ही नियम लगाता है: कुल {a} से बढ़कर <b>{b}</b> हो जाता है। पुरानी दाम-सूची नहीं बदलती।","sw.r2":"<b>filter</b> परीक्षा पास करने वाली चीज़ें रखता है: <b>{n} में से {c}</b> अंक रखे गए: {l}।","sw.r2none":"<b>filter</b> परीक्षा पास करने वाली चीज़ें रखता है: <b>{n} में से {c}</b> अंक रखे गए।","sw.r3":"<b>fold</b> चलता जोड़ साथ लेकर सूची पर चलता है: {k} + {t} = <b>{tot}</b>। इसकी जगह \"max\" से fold करने पर सबसे अच्छा ओवर मिलता है: {mx}।","sw.r4":"सूची = एक सिर (पहली चीज़) और एक पूँछ (बाक़ी)। गिनती ख़ुद को पूँछ पर तब तक बुलाती है जब तक सूची ख़ाली न हो: {n} डिब्बे, {tot} यात्री। आगे जोड़ने से {n1} की एक नई सूची बनती है जो पुराने डिब्बे साझा करती है।","sw.r41":"सूची = एक सिर (पहली चीज़) और एक पूँछ (बाक़ी)। गिनती ख़ुद को पूँछ पर तब तक बुलाती है जब तक सूची ख़ाली न हो: {n} डिब्बे, {tot} यात्री। आगे जोड़ने से {n1} की एक नई सूची बनती है जो पुराने डिब्बे साझा करती है।","sw.try0":"करके देखो: °F की सीमा बदलो और सुनहरा परिणाम बदलते देखो।","sw.try1":"करके देखो: कर % बदलो और सुनहरा परिणाम बदलते देखो।","sw.try2":"करके देखो: पास होने के अंक बदलो और सुनहरा परिणाम बदलते देखो।","sw.try3":"करके देखो: शुरुआती जोड़ बदलो और सुनहरा परिणाम बदलते देखो।","sw.try4":"करके देखो: n बदलो और सुनहरा परिणाम बदलते देखो।",
  "a4":"बायाँ {l}, दायाँ {r}",
  "s1.m0b":"ma⁠p रूपांतरण: {l}","s4a":"बायाँ fo⁠ld: ((0 − {a}) − {b}) − {c} = {l}","s4b":"दायाँ fo⁠ld: {a} − ({b} − ({c} − 0)) = {r}",
  "name":"फ़ंक्शनल प्रोग्रामिंग: ma⁠p, fi⁠lt⁠er, fo⁠ld और अपरिवर्तनीय सूचियाँ",
  "fsub":"फ़ंक्शन भी मान हैं: उन्हें ma⁠p, fi⁠lt⁠er और fo⁠ld को दो, उन्हें जोड़ो, और पुरानी सूची बदलने के बजाय नई सूची बनाओ",
  "idea":"फ़ंक्शनल प्रोग्रामिंग में प्रोग्राम फ़ंक्शनों से बनता है। फ़ंक्शन प्रथम-श्रेणी मान हैं: उन्हें रखा जा सकता है, तर्क की तरह भेजा जा सकता है और लौटाया जा सकता है, जैसे ma⁠p f xs में। उच्च-क्रम फ़ंक्शन सूचियों पर आम काम करते हैं: ma⁠p हर वस्तु पर फ़ंक्शन लगाता है, fi⁠lt⁠er परीक्षा पास करने वाली वस्तुएँ रखता है, और fo⁠ld (re⁠du⁠ce) सभी वस्तुओं को एक मान में जोड़ता है। आँकड़े अपरिवर्तनीय हैं — फ़ंक्शन नई सूची लौटाता है, पुरानी कभी नहीं बदलता — और सूचियों को शीर्ष (पहली वस्तु) और पूँछ (बाकी) पर पुनरावर्तन से संसाधित किया जाता है।",
  "p.m":"दिखाया गया विचार","p.n":"सूची की लंबाई n","p.k":"मान (सीमा, %, आरंभ, नई वस्तु)",
  "ex.weather":"🌡️ संयोजन: गर्म दिन","ex.market":"🛒 ma⁠p: कर सहित दाम","ex.school":"🏫 fi⁠lt⁠er: पास अंक","ex.cricket":"🏏 fo⁠ld: कुल रन","ex.train":"🚆 पुनरावर्तन: रेल के डिब्बे",
  "v.in":"तापमान","v.f":"ma⁠p के बाद (°F)","v.hot":"{k} °F से ऊपर वाले दिन","v.old":"पुरानी सूची (अपरिवर्तित)","v.new":"नई सूची","v.sum":"योग","v.marks":"अंक","v.kept":"रखे गए (≥ {k})","v.count":"गिनती","v.overs":"हर ओवर के रन","v.accs":"संचायक","v.total":"कुल","v.coach":"हर डिब्बे के यात्री","v.len":"लंबाई","v.tot":"कुल यात्री","v.newl":"नई सूची",
  "c.list":"तापमानों की सूची ({u})","c.hot":"{k} °F से ऊपर {h} दिन","c.fv":"फ़ंक्शन मान हैं: ma⁠p और fi⁠lt⁠er को भेजे गए","c.comp":"(f . g) x = f (g x): दाएँ से बाएँ पढ़ो",
  "c.unch":"अपरिवर्तित","c.sum":"योग {a} → {b}","c.same":"हर वस्तु पर वही फ़ंक्शन","c.newl":"ma⁠p नई सूची लौटाता है",
  "c.kept":"{n} में से {c} रखे (≥ {k})","c.pred":"परीक्षा (विधेय) सत्य या असत्य लौटाती है",
  "c.overs":"हर ओवर के रन","c.tot":"कुल = {t}","c.max":"ma⁠x वाला fo⁠ld {x} देता है","c.fold":"fo⁠ld सूची को एक मान में जोड़ता है",
  "c.old":"रेल: पुरानी सूची","c.share":"नई सूची = मान : रेल (पुराने डिब्बे साझा, नकल नहीं)","c.len":"लंबाई {l} · कुल {s}","c.imm":"अपरिवर्तनीय: पुरानी सूची अब भी है; नई में {n1} वस्तुएँ हैं",
  "c.code":"कोड (केवल दिखाया, चलाया नहीं)",
  "t1.m0":"ma⁠p {n} सेल्सियस मानों को फ़ारेनहाइट में बदलता है, fi⁠lt⁠er {k} °F से ऊपर के {h} रखता है, और le⁠ng⁠th उन्हें गिनता है: तीन फ़ंक्शनों की एक शृंखला।",
  "t1.m1":"ma⁠p {n} दामों में से हर एक में {k}% जोड़ता है: कुल {a} से {b} हो जाता है। मूल सूची अछूती रहती है।",
  "t1.m2":"fi⁠lt⁠er {n} में से वे {c} अंक रखता है जो कम से कम {k} हैं। रखी गई वस्तुओं का क्रम नहीं बदलता।",
  "t1.m3":"बाएँ से fo⁠ld {k} से शुरू होकर हर ओवर बारी-बारी जोड़ता है: कुल {t}। (+) की जगह ma⁠x से वही fo⁠ld {x} देता है।",
  "t1.m4":"लंबाई फ़ंक्शन पूँछ पर स्वयं को तब तक बुलाता है जब तक सूची खाली न हो: {l} डिब्बे, {s} यात्री। आगे {k} लगाने से {n1} वस्तुओं की नई सूची बनती है जो पुराने डिब्बे साझा करती है।",
  "t2.m0":"फ़ंक्शन प्रथम-श्रेणी हैं: रूपांतरण फ़ंक्शन ma⁠p को किसी भी मान की तरह दिया जाता है। संयोजन (f . g) नया फ़ंक्शन बनाता है, और (> {k}) आंशिक रूप से लागू फ़ंक्शन है।",
  "t2.m1":"ma⁠p उच्च-क्रम फ़ंक्शन है: यह एक फ़ंक्शन और एक सूची लेकर उतनी ही लंबी नई सूची लौटाता है।",
  "t2.m2":"fi⁠lt⁠er एक विधेय (सत्य या असत्य लौटाने वाला फ़ंक्शन) लेकर नई, शायद छोटी, सूची लौटाता है।",
  "t2.m3":"fo⁠ld (re⁠du⁠ce भी कहते हैं) संचायक के साथ सूची पर चलता है। बायाँ fo⁠ld बाएँ से, दायाँ fo⁠ld दाएँ से; (+) पर दोनों बराबर, (−) पर नहीं।",
  "t2.m4":"सूची = शीर्ष + पूँछ। पुनरावर्ती फ़ंक्शन खाली सूची (आधार स्थिति) सँभालता है, फिर शीर्ष और पूँछ पर परिणाम जोड़ता है।",
  "t3.m0":"पूछें: गिनती . ma⁠p रूपांतरण क्या देगा? संयोजन का क्रम क्यों मायने रखता है?",
  "t3.m1":"पूछें: ma⁠p के बाद क्या दामों की सूची में पुराने मान हैं? यह क्यों उपयोगी है?",
  "t3.m2":"पूछें: क्या fi⁠lt⁠er कभी लंबी सूची लौटा सकता है? कुछ भी पास न हो तो क्या लौटाता है?",
  "t3.m3":"पूछें: कौन-सा fo⁠ld सबसे बड़ा एक ओवर देता है? कौन-सा ओवरों की संख्या देता है?",
  "t3.m4":"पूछें: लंबाई फ़ंक्शन की आधार स्थिति क्या है? उसे भूल जाएँ तो क्या होगा?",
  "t4.weather":"मौसम सेवाएँ लाखों मापों को साफ़ करने, बदलने और गिनने के लिए छोटे फ़ंक्शन जोड़ती हैं।","t4.market":"बिलिंग प्रणालियाँ टोकरी की हर वस्तु पर ma⁠p से दाम का नियम लगाती हैं।","t4.school":"स्कूल रिपोर्ट उपकरण लक्ष्य अंक पाने वाले विद्यार्थियों को fi⁠lt⁠er करते हैं।","t4.cricket":"स्कोर ऐप गेंद-दर-गेंद आँकड़ों को fo⁠ld करके कुल, औसत और रिकॉर्ड बनाते हैं।","t4.train":"रेल प्रणालियाँ डिब्बों की व्यवस्था सूची की तरह रखती हैं और पुरानी बदले बिना नए संस्करण बनाती हैं।",
  "t5":"कोई दुष्प्रभाव नहीं: शुद्ध फ़ंक्शन एक ही इनपुट पर हमेशा एक ही आउटपुट देता है और कुछ और नहीं बदलता। इससे कोड जाँचना और कई प्रोसेसरों पर एक साथ चलाना (बड़े आँकड़ों में ma⁠p-re⁠du⁠ce) आसान होता है।",
  "q1.m0":"बोर्ड पर: तापमान [{l}] °C। (le⁠ng⁠th . fi⁠lt⁠er (> {k}) . ma⁠p रूपांतरण) ज्ञात करो, जहाँ रूपांतरण c = c × 9 ÷ 5 + 32।","s1.m0":"fi⁠lt⁠er (> {k}): {l}",
  "q1.m1":"बोर्ड पर: दाम [{l}]। हर दाम पर x × (1 + {k} ÷ 100) वाला ma⁠p ज्ञात करो।","s1.m1a":"हर वस्तु × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"बोर्ड पर: अंक [{l}]। fi⁠lt⁠er (≥ {k}) और उसकी लंबाई ज्ञात करो।","s1.m2":"हर वह अंक रखो जो कम से कम {k} है",
  "q1.m3":"बोर्ड पर: हर ओवर के रन [{l}]। इस सूची पर (+) वाला बायाँ fo⁠ld, आरंभ {k}, ज्ञात करो।","s1.m3":"ma⁠x वाला fo⁠ld {x} देगा",
  "q1.m4":"बोर्ड पर: डिब्बों में [{l}] यात्री; लंबाई [] = 0, लंबाई (h:t) = 1 + लंबाई t। सूची की लंबाई और कुल ज्ञात करो, और {k} : रेल की लंबाई।","s1.m4a":"लंबाई {n} बार खुलकर आधार स्थिति तक पहुँचती है","s1.m4b":"कुल = {s}","s1.m4c":"{k} : रेल में {n1} वस्तुएँ; रेल स्वयं अपरिवर्तित","a1.m4":"लंबाई {n}, कुल {s}, नई सूची {n1} वस्तुएँ",
  "q2":"ma⁠p (* {f}) [{l}] ज्ञात करो।","s2":"सूची की लंबाई वही रहती है; पुरानी सूची अपरिवर्तित",
  "q3":"fi⁠lt⁠er (> {t}) [{l}] ज्ञात करो।","s3":"केवल परीक्षा पास करने वाली वस्तुएँ रखो",
  "q4":"[{a}, {b}, {c}] पर 0 से शुरू (−) वाले बाएँ fo⁠ld और दाएँ fo⁠ld की तुलना करो।",
  "q5":"f x = x + {a} और g x = {b} × x। (f . g) {x} और (g . f) {x} ज्ञात करो।","s5":"संयोजन का क्रम मायने रखता है: (f . g) x = f (g x)"
 },
 te:{
   "sw.q0":"°C లో రోజుల ఉష్ణోగ్రతలు (మొత్తం {n} రోజులు): {l}. {k} °F కంటే వేడిగా ఉన్న రోజులు ఎన్ని?","sw.q01":"°C లో రోజుల ఉష్ణోగ్రతలు (మొత్తం {n} రోజులు): {l}. {k} °F కంటే వేడిగా ఉన్న రోజులు ఎన్ని?","sw.q1":"ఒక దుకాణంలో ధరలు (మొత్తం {n}): {l}. ప్రతిదానికీ {k} % పన్ను కలుపు.","sw.q11":"ఒక దుకాణంలో ధరలు (మొత్తం {n}): {l}. ప్రతిదానికీ {k} % పన్ను కలుపు.","sw.q2":"మార్కులు (మొత్తం {n}): {l}. {k} లేదా అంతకంటే ఎక్కువ ఉన్నవే ఉంచు.","sw.q21":"మార్కులు (మొత్తం {n}): {l}. {k} లేదా అంతకంటే ఎక్కువ ఉన్నవే ఉంచు.","sw.q3":"క్రికెట్ ఓవర్లలో పరుగులు (మొత్తం {n} ఓవర్లు): {l}. {k} నుంచి మొదలుపెట్టి మొత్తం కనుక్కో.","sw.q31":"క్రికెట్ ఓవర్లలో పరుగులు (మొత్తం {n} ఓవర్లు): {l}. {k} నుంచి మొదలుపెట్టి మొత్తం కనుక్కో.","sw.q4":"ఒక రైలులో {n} బోగీలు, వాటిలో ప్రయాణికులు {l}. {k} మంది ఉన్న కొత్త బోగీ ముందు చేరుతుంది.","sw.q41":"ఒక రైలులో {n} బోగీలు, వాటిలో ప్రయాణికులు {l}. {k} మంది ఉన్న కొత్త బోగీ ముందు చేరుతుంది.","sw.more":"{s}, ఇంకా మరిన్ని","sw.fp":"<b>ఫంక్షనల్ ప్రోగ్రామింగ్</b> చిన్న ఫంక్షన్లతో ప్రోగ్రాములు కడుతుంది; అవి ఒక జాబితా తీసుకుని <b>కొత్త</b> జాబితా లేదా విలువను ఇస్తాయి, అసలుదాన్ని ఎప్పుడూ మార్చవు.","sw.r0":"<b>map</b> ప్రతి ఉష్ణోగ్రతను °F లోకి మారుస్తుంది, <b>filter</b> వేడి రోజులను ఉంచుతుంది, <b>length</b> వాటిని లెక్కిస్తుంది: <b>{h} వేడి రోజులు</b>. ఇలా ఫంక్షన్లను కలపడాన్ని సంయోజనం అంటారు.","sw.r01":"<b>map</b> ప్రతి ఉష్ణోగ్రతను °F లోకి మారుస్తుంది, <b>filter</b> వేడి రోజులను ఉంచుతుంది, <b>length</b> వాటిని లెక్కిస్తుంది: <b>{h} వేడి రోజులు</b>. ఇలా ఫంక్షన్లను కలపడాన్ని సంయోజనం అంటారు.","sw.r1":"<b>map</b> ప్రతి అంశానికీ ఒకే నియమం వర్తింపజేస్తుంది: మొత్తం {a} నుంచి <b>{b}</b> అవుతుంది. పాత ధరల జాబితా మారదు.","sw.r2":"<b>filter</b> పరీక్షలో నెగ్గిన అంశాలను ఉంచుతుంది: <b>{n} లో {c}</b> మార్కులు ఉంచబడ్డాయి: {l}.","sw.r2none":"<b>filter</b> పరీక్షలో నెగ్గిన అంశాలను ఉంచుతుంది: <b>{n} లో {c}</b> మార్కులు ఉంచబడ్డాయి.","sw.r3":"<b>fold</b> నడుస్తున్న మొత్తాన్ని మోస్తూ జాబితా వెంట నడుస్తుంది: {k} + {t} = <b>{tot}</b>. దానికి బదులు \"max\" తో fold చేస్తే అత్యుత్తమ ఓవర్ వస్తుంది: {mx}.","sw.r4":"జాబితా = తల (మొదటి అంశం) + తోక (మిగతావి). జాబితా ఖాళీ అయ్యేవరకు లెక్కింపు తోక మీద తనను తానే పిలుస్తుంది: {n} బోగీలు, {tot} ప్రయాణికులు. ముందు చేర్చితే {n1} అంశాల కొత్త జాబితా తయారవుతుంది, అది పాత బోగీలను పంచుకుంటుంది.","sw.r41":"జాబితా = తల (మొదటి అంశం) + తోక (మిగతావి). జాబితా ఖాళీ అయ్యేవరకు లెక్కింపు తోక మీద తనను తానే పిలుస్తుంది: {n} బోగీలు, {tot} ప్రయాణికులు. ముందు చేర్చితే {n1} అంశాల కొత్త జాబితా తయారవుతుంది, అది పాత బోగీలను పంచుకుంటుంది.","sw.try0":"ప్రయత్నించు: °F పరిమితి మార్చి, బంగారు రంగు ఫలితం మారడం చూడు.","sw.try1":"ప్రయత్నించు: పన్ను % మార్చి, బంగారు రంగు ఫలితం మారడం చూడు.","sw.try2":"ప్రయత్నించు: పాస్ మార్కు మార్చి, బంగారు రంగు ఫలితం మారడం చూడు.","sw.try3":"ప్రయత్నించు: మొదటి మొత్తం మార్చి, బంగారు రంగు ఫలితం మారడం చూడు.","sw.try4":"ప్రయత్నించు: n మార్చి, బంగారు రంగు ఫలితం మారడం చూడు.",
  "a4":"ఎడమ {l}, కుడి {r}",
  "s1.m0b":"ma⁠p మార్పిడి: {l}","s4a":"ఎడమ fo⁠ld: ((0 − {a}) − {b}) − {c} = {l}","s4b":"కుడి fo⁠ld: {a} − ({b} − ({c} − 0)) = {r}",
  "name":"ఫంక్షనల్ ప్రోగ్రామింగ్: ma⁠p, fi⁠lt⁠er, fo⁠ld, మార్చలేని జాబితాలు",
  "fsub":"ఫంక్షన్లూ విలువలే: వాటిని ma⁠p, fi⁠lt⁠er, fo⁠ld కు ఇవ్వండి, సంయోగం చేయండి, పాత జాబితాను మార్చకుండా కొత్తది నిర్మించండి",
  "idea":"ఫంక్షనల్ ప్రోగ్రామింగ్‌లో ప్రోగ్రామ్ ఫంక్షన్లతో నిర్మితమవుతుంది. ఫంక్షన్లు ప్రథమ శ్రేణి విలువలు: వాటిని నిల్వ చేయవచ్చు, ఆర్గ్యుమెంట్‌గా పంపవచ్చు, తిరిగి ఇవ్వవచ్చు, ma⁠p f xs లాగా. ఉన్నత క్రమ ఫంక్షన్లు జాబితాలపై సాధారణ పనులు చేస్తాయి: ma⁠p ప్రతి అంశానికి ఫంక్షన్ వర్తింపజేస్తుంది, fi⁠lt⁠er పరీక్షలో నెగ్గినవాటిని ఉంచుతుంది, fo⁠ld (re⁠du⁠ce) అన్నింటినీ ఒకే విలువగా కలుపుతుంది. దత్తాంశం మార్చలేనిది — ఫంక్షన్ కొత్త జాబితా ఇస్తుంది, పాతదాన్ని ఎప్పుడూ మార్చదు — జాబితాలను తల (మొదటి అంశం), తోక (మిగతావి) పై పునరావృతంతో నిర్వహిస్తారు.",
  "p.m":"చూపే భావన","p.n":"జాబితా పొడవు n","p.k":"విలువ (పరిమితి, %, ప్రారంభం, కొత్త అంశం)",
  "ex.weather":"🌡️ సంయోగం: వేడి రోజులు","ex.market":"🛒 ma⁠p: పన్నుతో ధరలు","ex.school":"🏫 fi⁠lt⁠er: ఉత్తీర్ణ మార్కులు","ex.cricket":"🏏 fo⁠ld: మొత్తం పరుగులు","ex.train":"🚆 పునరావృతం: రైలు బోగీలు",
  "v.in":"ఉష్ణోగ్రతలు","v.f":"ma⁠p తర్వాత (°F)","v.hot":"{k} °F పైన రోజులు","v.old":"పాత జాబితా (మారలేదు)","v.new":"కొత్త జాబితా","v.sum":"మొత్తం","v.marks":"మార్కులు","v.kept":"ఉంచినవి (≥ {k})","v.count":"లెక్క","v.overs":"ఓవర్‌కు పరుగులు","v.accs":"సంచయిని","v.total":"మొత్తం","v.coach":"బోగీకి ప్రయాణికులు","v.len":"పొడవు","v.tot":"మొత్తం ప్రయాణికులు","v.newl":"కొత్త జాబితా",
  "c.list":"ఉష్ణోగ్రతల జాబితా ({u})","c.hot":"{k} °F పైన {h} రోజులు","c.fv":"ఫంక్షన్లు విలువలు: ma⁠p, fi⁠lt⁠er కు పంపబడ్డాయి","c.comp":"(f . g) x = f (g x): కుడి నుంచి ఎడమకు చదవండి",
  "c.unch":"మారలేదు","c.sum":"మొత్తం {a} → {b}","c.same":"ప్రతి అంశానికీ అదే ఫంక్షన్","c.newl":"ma⁠p కొత్త జాబితా ఇస్తుంది",
  "c.kept":"{n} లో {c} ఉంచబడ్డాయి (≥ {k})","c.pred":"పరీక్ష (విధేయం) సత్యం లేదా అసత్యం ఇస్తుంది",
  "c.overs":"ప్రతి ఓవర్ పరుగులు","c.tot":"మొత్తం = {t}","c.max":"ma⁠x తో fo⁠ld {x} ఇస్తుంది","c.fold":"fo⁠ld జాబితాను ఒకే విలువగా కలుపుతుంది",
  "c.old":"రైలు: పాత జాబితా","c.share":"కొత్త జాబితా = విలువ : రైలు (పాత బోగీలు పంచుకుంటాయి, నకలు కాదు)","c.len":"పొడవు {l} · మొత్తం {s}","c.imm":"మార్చలేనిది: పాత జాబితా ఇంకా ఉంది; కొత్తదానిలో {n1} అంశాలు",
  "c.code":"కోడ్ (చూపడానికే, నడపం)",
  "t1.m0":"ma⁠p {n} సెల్సియస్ విలువలను ఫారెన్‌హీట్‌గా మారుస్తుంది, fi⁠lt⁠er {k} °F పైన ఉన్న {h} ని ఉంచుతుంది, le⁠ng⁠th వాటిని లెక్కిస్తుంది: మూడు ఫంక్షన్ల ఒకే గొలుసు.",
  "t1.m1":"ma⁠p {n} ధరల్లో ప్రతిదానికీ {k}% కలుపుతుంది: మొత్తం {a} నుంచి {b} అవుతుంది. అసలు జాబితా అలాగే ఉంటుంది.",
  "t1.m2":"fi⁠lt⁠er {n} మార్కుల్లో కనీసం {k} ఉన్న {c} ని ఉంచుతుంది. ఉంచిన అంశాల క్రమం మారదు.",
  "t1.m3":"ఎడమ fo⁠ld {k} తో మొదలై ప్రతి ఓవర్‌ను వరుసగా కలుపుతుంది: మొత్తం {t}. (+) బదులు ma⁠x తో అదే fo⁠ld {x} ఇస్తుంది.",
  "t1.m4":"పొడవు ఫంక్షన్ జాబితా ఖాళీ అయ్యే వరకు తోకపై తనను తానే పిలుస్తుంది: {l} బోగీలు, {s} ప్రయాణికులు. ముందు {k} పెడితే పాత బోగీలను పంచుకునే {n1} అంశాల కొత్త జాబితా వస్తుంది.",
  "t2.m0":"ఫంక్షన్లు ప్రథమ శ్రేణివి: మార్పిడి ఫంక్షన్‌ను ఏ విలువలాగానైనా ma⁠p కు ఇస్తాం. సంయోగం (f . g) కొత్త ఫంక్షన్ నిర్మిస్తుంది, (> {k}) పాక్షికంగా వర్తించిన ఫంక్షన్.",
  "t2.m1":"ma⁠p ఉన్నత క్రమ ఫంక్షన్: ఒక ఫంక్షన్, ఒక జాబితా తీసుకుని అంతే పొడవు కొత్త జాబితా ఇస్తుంది.",
  "t2.m2":"fi⁠lt⁠er ఒక విధేయం (సత్యం లేదా అసత్యం ఇచ్చే ఫంక్షన్) తీసుకుని కొత్త, బహుశా చిన్న, జాబితా ఇస్తుంది.",
  "t2.m3":"fo⁠ld (re⁠du⁠ce అని కూడా) సంచయినితో జాబితాపై నడుస్తుంది. ఎడమ fo⁠ld ఎడమ నుంచి, కుడి fo⁠ld కుడి నుంచి; (+) కు రెండూ సమానం, (−) కు కాదు.",
  "t2.m4":"జాబితా = తల + తోక. పునరావృత ఫంక్షన్ ఖాళీ జాబితాను (ప్రాథమిక సందర్భం) నిర్వహించి, తర్వాత తల, తోకపై ఫలితం కలుపుతుంది.",
  "t3.m0":"అడగండి: లెక్క . ma⁠p మార్పిడి ఏమి ఇస్తుంది? సంయోగ క్రమం ఎందుకు ముఖ్యం?",
  "t3.m1":"అడగండి: ma⁠p తర్వాత ధరల జాబితాలో పాత విలువలు ఉన్నాయా? అది ఎందుకు ఉపయోగకరం?",
  "t3.m2":"అడగండి: fi⁠lt⁠er ఎప్పుడైనా పొడవైన జాబితా ఇవ్వగలదా? ఏదీ నెగ్గకపోతే ఏమి ఇస్తుంది?",
  "t3.m3":"అడగండి: ఏ fo⁠ld అతిపెద్ద ఒక్క ఓవర్ ఇస్తుంది? ఏది ఓవర్ల సంఖ్య ఇస్తుంది?",
  "t3.m4":"అడగండి: పొడవు ఫంక్షన్ ప్రాథమిక సందర్భం ఏమిటి? దాన్ని మర్చిపోతే ఏమవుతుంది?",
  "t4.weather":"వాతావరణ సేవలు లక్షలాది కొలతలను శుభ్రపరచడానికి, మార్చడానికి, లెక్కించడానికి చిన్న ఫంక్షన్లను గొలుసుగా కలుపుతాయి.","t4.market":"బిల్లింగ్ వ్యవస్థలు బుట్టలోని ప్రతి వస్తువుపై ma⁠p తో ధర నియమం వర్తింపజేస్తాయి.","t4.school":"పాఠశాల నివేదిక సాధనాలు లక్ష్య మార్కు చేరిన విద్యార్థులను fi⁠lt⁠er చేస్తాయి.","t4.cricket":"స్కోర్ యాప్‌లు బంతి-బంతి దత్తాంశాన్ని fo⁠ld చేసి మొత్తాలు, సగటులు, రికార్డులు తయారు చేస్తాయి.","t4.train":"రైల్వే వ్యవస్థలు బోగీల అమరికను జాబితాలుగా ఉంచి, పాతది మార్చకుండా కొత్త రూపాలు నిర్మిస్తాయి.",
  "t5":"దుష్ప్రభావాలు లేవు: శుద్ధ ఫంక్షన్ ఒకే ఇన్‌పుట్‌కు ఎప్పుడూ ఒకే అవుట్‌పుట్ ఇస్తుంది, మరేదీ మార్చదు. దీనివల్ల కోడ్‌ను పరీక్షించడం, చాలా ప్రాసెసర్లపై ఒకేసారి నడపడం (పెద్ద దత్తాంశంలో ma⁠p-re⁠du⁠ce) సులభం.",
  "q1.m0":"బోర్డుపై: ఉష్ణోగ్రతలు [{l}] °C. (le⁠ng⁠th . fi⁠lt⁠er (> {k}) . ma⁠p మార్పిడి) కనుగొనండి, ఇక్కడ మార్పిడి c = c × 9 ÷ 5 + 32.","s1.m0":"fi⁠lt⁠er (> {k}): {l}",
  "q1.m1":"బోర్డుపై: ధరలు [{l}]. ప్రతి ధరపై x × (1 + {k} ÷ 100) తో ma⁠p కనుగొనండి.","s1.m1a":"ప్రతి అంశం × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"బోర్డుపై: మార్కులు [{l}]. fi⁠lt⁠er (≥ {k}) మరియు దాని పొడవు కనుగొనండి.","s1.m2":"కనీసం {k} ఉన్న ప్రతి మార్కును ఉంచండి",
  "q1.m3":"బోర్డుపై: ఓవర్‌కు పరుగులు [{l}]. ఈ జాబితాపై (+) తో ఎడమ fo⁠ld, ప్రారంభం {k}, కనుగొనండి.","s1.m3":"ma⁠x తో fo⁠ld {x} ఇస్తుంది",
  "q1.m4":"బోర్డుపై: బోగీల్లో [{l}] ప్రయాణికులు; పొడవు [] = 0, పొడవు (h:t) = 1 + పొడవు t. జాబితా పొడవు, మొత్తం, {k} : రైలు పొడవు కనుగొనండి.","s1.m4a":"పొడవు {n} సార్లు విప్పుకుని ప్రాథమిక సందర్భం చేరుతుంది","s1.m4b":"మొత్తం = {s}","s1.m4c":"{k} : రైలులో {n1} అంశాలు; రైలు అలాగే ఉంది","a1.m4":"పొడవు {n}, మొత్తం {s}, కొత్త జాబితా {n1} అంశాలు",
  "q2":"ma⁠p (* {f}) [{l}] కనుగొనండి.","s2":"జాబితా పొడవు అదే; పాత జాబితా మారదు",
  "q3":"fi⁠lt⁠er (> {t}) [{l}] కనుగొనండి.","s3":"పరీక్షలో నెగ్గిన అంశాలనే ఉంచండి",
  "q4":"[{a}, {b}, {c}] పై 0 తో మొదలయ్యే (−) ఎడమ fo⁠ld, కుడి fo⁠ld లను పోల్చండి.",
  "q5":"f x = x + {a}, g x = {b} × x. (f . g) {x}, (g . f) {x} కనుగొనండి.","s5":"సంయోగ క్రమం ముఖ్యం: (f . g) x = f (g x)"
 },
 ta:{
   "sw.q0":"°C இல் நாட்களின் வெப்பநிலைகள் (மொத்தம் {n} நாட்கள்): {l}. {k} °F-ஐவிட வெப்பமான நாட்கள் எத்தனை?","sw.q01":"°C இல் நாட்களின் வெப்பநிலைகள் (மொத்தம் {n} நாட்கள்): {l}. {k} °F-ஐவிட வெப்பமான நாட்கள் எத்தனை?","sw.q1":"ஒரு கடையில் விலைகள் (மொத்தம் {n}): {l}. ஒவ்வொன்றுக்கும் {k} % வரி சேர்.","sw.q11":"ஒரு கடையில் விலைகள் (மொத்தம் {n}): {l}. ஒவ்வொன்றுக்கும் {k} % வரி சேர்.","sw.q2":"மதிப்பெண்கள் (மொத்தம் {n}): {l}. {k} அல்லது அதற்கு மேல் உள்ளவற்றை மட்டும் வை.","sw.q21":"மதிப்பெண்கள் (மொத்தம் {n}): {l}. {k} அல்லது அதற்கு மேல் உள்ளவற்றை மட்டும் வை.","sw.q3":"கிரிக்கெட் ஓவர்களில் ஓட்டங்கள் (மொத்தம் {n} ஓவர்கள்): {l}. {k} இலிருந்து தொடங்கி மொத்தத்தைக் கண்டுபிடி.","sw.q31":"கிரிக்கெட் ஓவர்களில் ஓட்டங்கள் (மொத்தம் {n} ஓவர்கள்): {l}. {k} இலிருந்து தொடங்கி மொத்தத்தைக் கண்டுபிடி.","sw.q4":"ஒரு ரயிலில் {n} பெட்டிகள், அவற்றில் பயணிகள் {l}. {k} பேர் உள்ள புதிய பெட்டி முன்னால் சேர்கிறது.","sw.q41":"ஒரு ரயிலில் {n} பெட்டிகள், அவற்றில் பயணிகள் {l}. {k} பேர் உள்ள புதிய பெட்டி முன்னால் சேர்கிறது.","sw.more":"{s}, மேலும் பல","sw.fp":"<b>செயல்கூறு நிரலாக்கம்</b> சிறிய செயல்கூறுகளால் நிரல்களை உருவாக்குகிறது; அவை ஒரு பட்டியலை எடுத்து ஒரு <b>புதிய</b> பட்டியலையோ மதிப்பையோ தருகின்றன, மூலத்தை ஒருபோதும் மாற்றுவதில்லை.","sw.r0":"<b>map</b> ஒவ்வொரு வெப்பநிலையையும் °F ஆக மாற்றுகிறது, <b>filter</b> வெப்பமானவற்றை வைக்கிறது, <b>length</b> அவற்றை எண்ணுகிறது: <b>{h} வெப்ப நாட்கள்</b>. இப்படிச் செயல்கூறுகளை இணைப்பது தொகுப்பு எனப்படும்.","sw.r01":"<b>map</b> ஒவ்வொரு வெப்பநிலையையும் °F ஆக மாற்றுகிறது, <b>filter</b> வெப்பமானவற்றை வைக்கிறது, <b>length</b> அவற்றை எண்ணுகிறது: <b>{h} வெப்ப நாட்கள்</b>. இப்படிச் செயல்கூறுகளை இணைப்பது தொகுப்பு எனப்படும்.","sw.r1":"<b>map</b> ஒவ்வொரு உருப்படிக்கும் ஒரே விதியைப் பயன்படுத்துகிறது: மொத்தம் {a} இலிருந்து <b>{b}</b> ஆகிறது. பழைய விலைப் பட்டியல் மாறவில்லை.","sw.r2":"<b>filter</b> சோதனையில் தேறிய உருப்படிகளை வைக்கிறது: <b>{n}-இல் {c}</b> மதிப்பெண்கள் வைக்கப்பட்டன: {l}.","sw.r2none":"<b>filter</b> சோதனையில் தேறிய உருப்படிகளை வைக்கிறது: <b>{n}-இல் {c}</b> மதிப்பெண்கள் வைக்கப்பட்டன.","sw.r3":"<b>fold</b> ஓடும் மொத்தத்தைச் சுமந்துகொண்டு பட்டியல் வழியே நடக்கிறது: {k} + {t} = <b>{tot}</b>. பதிலாக \"max\" கொண்டு fold செய்தால் சிறந்த ஓவர் கிடைக்கிறது: {mx}.","sw.r4":"பட்டியல் = தலை (முதல் உருப்படி) + வால் (மீதி). பட்டியல் காலியாகும் வரை எண்ணுதல் வால் மீது தன்னைத்தானே அழைக்கிறது: {n} பெட்டிகள், {tot} பயணிகள். முன்னால் சேர்த்தால் {n1} உருப்படிகளின் புதிய பட்டியல் உருவாகிறது, அது பழைய பெட்டிகளைப் பகிர்கிறது.","sw.r41":"பட்டியல் = தலை (முதல் உருப்படி) + வால் (மீதி). பட்டியல் காலியாகும் வரை எண்ணுதல் வால் மீது தன்னைத்தானே அழைக்கிறது: {n} பெட்டிகள், {tot} பயணிகள். முன்னால் சேர்த்தால் {n1} உருப்படிகளின் புதிய பட்டியல் உருவாகிறது, அது பழைய பெட்டிகளைப் பகிர்கிறது.","sw.try0":"முயன்று பார்: °F வரம்பை மாற்றி, தங்க நிற முடிவு மாறுவதைப் பார்.","sw.try1":"முயன்று பார்: வரி % மாற்றி, தங்க நிற முடிவு மாறுவதைப் பார்.","sw.try2":"முயன்று பார்: தேர்ச்சி மதிப்பெண்ணை மாற்றி, தங்க நிற முடிவு மாறுவதைப் பார்.","sw.try3":"முயன்று பார்: தொடக்க மொத்தத்தை மாற்றி, தங்க நிற முடிவு மாறுவதைப் பார்.","sw.try4":"முயன்று பார்: n-ஐ மாற்றி, தங்க நிற முடிவு மாறுவதைப் பார்.",
  "a4":"இடது {l}, வலது {r}",
  "s1.m0b":"ma⁠p மாற்றம்: {l}","s4a":"இடது fo⁠ld: ((0 − {a}) − {b}) − {c} = {l}","s4b":"வலது fo⁠ld: {a} − ({b} − ({c} − 0)) = {r}",
  "name":"செயல்கூறு நிரலாக்கம்: ma⁠p, fi⁠lt⁠er, fo⁠ld, மாறாப் பட்டியல்கள்",
  "fsub":"செயல்கூறுகளும் மதிப்புகளே: அவற்றை ma⁠p, fi⁠lt⁠er, fo⁠ld க்குக் கொடு, இணைத்துக் கூட்டு, பழைய பட்டியலை மாற்றாமல் புதியதை உருவாக்கு",
  "idea":"செயல்கூறு நிரலாக்கத்தில் நிரல் செயல்கூறுகளால் கட்டப்படும். செயல்கூறுகள் முதல்தர மதிப்புகள்: அவற்றைச் சேமிக்கலாம், அளபுருவாக அனுப்பலாம், திருப்பித் தரலாம், ma⁠p f xs போல. உயர் வரிசைச் செயல்கூறுகள் பட்டியல்களில் பொதுவான வேலைகளைச் செய்கின்றன: ma⁠p ஒவ்வொரு உருப்படிக்கும் செயல்கூறைப் பயன்படுத்தும், fi⁠lt⁠er சோதனையில் தேறியவற்றை வைக்கும், fo⁠ld (re⁠du⁠ce) அனைத்தையும் ஒரே மதிப்பாக இணைக்கும். தரவு மாறாதது — செயல்கூறு புதிய பட்டியலைத் தரும், பழையதை ஒருபோதும் மாற்றாது — பட்டியல்கள் தலை (முதல் உருப்படி), வால் (மீதி) மீது தன்னழைப்பால் செயலாக்கப்படும்.",
  "p.m":"காட்டும் கருத்து","p.n":"பட்டியல் நீளம் n","p.k":"மதிப்பு (வரம்பு, %, தொடக்கம், புதிய உருப்படி)",
  "ex.weather":"🌡️ இணைப்பு: வெப்ப நாள்கள்","ex.market":"🛒 ma⁠p: வரியுடன் விலைகள்","ex.school":"🏫 fi⁠lt⁠er: தேர்ச்சி மதிப்பெண்கள்","ex.cricket":"🏏 fo⁠ld: மொத்த ஓட்டங்கள்","ex.train":"🚆 தன்னழைப்பு: ரயில் பெட்டிகள்",
  "v.in":"வெப்பநிலைகள்","v.f":"ma⁠p க்குப் பின் (°F)","v.hot":"{k} °F க்கு மேல் நாள்கள்","v.old":"பழைய பட்டியல் (மாறவில்லை)","v.new":"புதிய பட்டியல்","v.sum":"கூட்டுத்தொகை","v.marks":"மதிப்பெண்கள்","v.kept":"வைத்தவை (≥ {k})","v.count":"எண்ணிக்கை","v.overs":"ஓவருக்கு ஓட்டங்கள்","v.accs":"திரட்டி","v.total":"மொத்தம்","v.coach":"பெட்டிக்குப் பயணிகள்","v.len":"நீளம்","v.tot":"மொத்தப் பயணிகள்","v.newl":"புதிய பட்டியல்",
  "c.list":"வெப்பநிலைப் பட்டியல் ({u})","c.hot":"{k} °F க்கு மேல் {h} நாள்கள்","c.fv":"செயல்கூறுகள் மதிப்புகள்: ma⁠p, fi⁠lt⁠er க்கு அனுப்பப்பட்டன","c.comp":"(f . g) x = f (g x): வலமிருந்து இடமாகப் படி",
  "c.unch":"மாறவில்லை","c.sum":"கூட்டுத்தொகை {a} → {b}","c.same":"ஒவ்வொரு உருப்படிக்கும் அதே செயல்கூறு","c.newl":"ma⁠p புதிய பட்டியலைத் தரும்",
  "c.kept":"{n} இல் {c} வைக்கப்பட்டன (≥ {k})","c.pred":"சோதனை (பயனிலை) உண்மை அல்லது பொய் தரும்",
  "c.overs":"ஒவ்வொரு ஓவரின் ஓட்டங்கள்","c.tot":"மொத்தம் = {t}","c.max":"ma⁠x உடன் fo⁠ld {x} தரும்","c.fold":"fo⁠ld பட்டியலை ஒரே மதிப்பாக இணைக்கும்",
  "c.old":"ரயில்: பழைய பட்டியல்","c.share":"புதிய பட்டியல் = மதிப்பு : ரயில் (பழைய பெட்டிகள் பகிரப்படும், நகலெடுக்கப்படாது)","c.len":"நீளம் {l} · மொத்தம் {s}","c.imm":"மாறாதது: பழைய பட்டியல் இன்னும் உள்ளது; புதியதில் {n1} உருப்படிகள்",
  "c.code":"குறிமுறை (காட்ட மட்டும், இயக்கவில்லை)",
  "t1.m0":"ma⁠p {n} செல்சியஸ் அளவுகளை ஃபாரன்ஹீட்டாக மாற்றுகிறது, fi⁠lt⁠er {k} °F க்கு மேல் உள்ள {h} ஐ வைக்கிறது, le⁠ng⁠th அவற்றை எண்ணுகிறது: மூன்று செயல்கூறுகளின் ஒரே சங்கிலி.",
  "t1.m1":"ma⁠p {n} விலைகள் ஒவ்வொன்றிலும் {k}% சேர்க்கிறது: மொத்தம் {a} இலிருந்து {b} ஆகிறது. மூலப் பட்டியல் தொடப்படவில்லை.",
  "t1.m2":"fi⁠lt⁠er {n} மதிப்பெண்களில் குறைந்தது {k} உள்ள {c} ஐ வைக்கிறது. வைத்தவற்றின் வரிசை மாறாது.",
  "t1.m3":"இடது fo⁠ld {k} இல் தொடங்கி ஒவ்வொரு ஓவரையும் வரிசையாகக் கூட்டுகிறது: மொத்தம் {t}. (+) க்குப் பதில் ma⁠x உடன் அதே fo⁠ld {x} தரும்.",
  "t1.m4":"நீளச் செயல்கூறு பட்டியல் வெறுமையாகும் வரை வாலின் மீது தன்னையே அழைக்கிறது: {l} பெட்டிகள், {s} பயணிகள். முன்னால் {k} ஐ வைத்தால் பழைய பெட்டிகளைப் பகிரும் {n1} உருப்படிப் புதிய பட்டியல் வரும்.",
  "t2.m0":"செயல்கூறுகள் முதல்தரமானவை: மாற்றுச் செயல்கூறு எந்த மதிப்பையும் போல ma⁠p க்குத் தரப்படுகிறது. இணைப்பு (f . g) புதிய செயல்கூறை உருவாக்கும், (> {k}) பகுதியாகப் பயன்படுத்திய செயல்கூறு.",
  "t2.m1":"ma⁠p ஓர் உயர் வரிசைச் செயல்கூறு: ஒரு செயல்கூறையும் பட்டியலையும் பெற்று அதே நீளப் புதிய பட்டியலைத் தரும்.",
  "t2.m2":"fi⁠lt⁠er ஒரு பயனிலையை (உண்மை/பொய் தரும் செயல்கூறு) பெற்று, புதிய, ஒருவேளை சிறிய, பட்டியலைத் தரும்.",
  "t2.m3":"fo⁠ld (re⁠du⁠ce என்றும்) திரட்டியுடன் பட்டியலில் நடக்கும். இடது fo⁠ld இடமிருந்து, வலது fo⁠ld வலமிருந்து; (+) க்கு இரண்டும் ஒன்று, (−) க்கு அல்ல.",
  "t2.m4":"பட்டியல் = தலை + வால். தன்னழைப்புச் செயல்கூறு வெற்றுப் பட்டியலை (அடிப்படை நிலை) கையாண்டு, பின் தலையையும் வாலின் விடையையும் சேர்க்கும்.",
  "t3.m0":"கேளுங்கள்: எண்ணிக்கை . ma⁠p மாற்றம் என்ன தரும்? இணைப்பின் வரிசை ஏன் முக்கியம்?",
  "t3.m1":"கேளுங்கள்: ma⁠p க்குப் பின் விலைப் பட்டியலில் பழைய மதிப்புகள் உள்ளனவா? அது ஏன் பயனுள்ளது?",
  "t3.m2":"கேளுங்கள்: fi⁠lt⁠er எப்போதாவது நீளமான பட்டியலைத் தருமா? எதுவும் தேறவில்லை எனில் என்ன தரும்?",
  "t3.m3":"கேளுங்கள்: எந்த fo⁠ld மிகப் பெரிய ஒரு ஓவரைத் தரும்? எது ஓவர்களின் எண்ணிக்கையைத் தரும்?",
  "t3.m4":"கேளுங்கள்: நீளச் செயல்கூறின் அடிப்படை நிலை என்ன? அதை மறந்தால் என்ன ஆகும்?",
  "t4.weather":"வானிலைச் சேவைகள் கோடிக்கணக்கான அளவீடுகளைச் சுத்தம் செய்ய, மாற்ற, எண்ணச் சிறு செயல்கூறுகளைச் சங்கிலியாக்குகின்றன.","t4.market":"பட்டியலிடும் அமைப்புகள் கூடையின் ஒவ்வொரு பொருளுக்கும் ma⁠p மூலம் விலை விதியைப் பயன்படுத்துகின்றன.","t4.school":"பள்ளி அறிக்கைக் கருவிகள் இலக்கு மதிப்பெண் பெற்ற மாணவர்களை fi⁠lt⁠er செய்கின்றன.","t4.cricket":"மதிப்பெண் செயலிகள் பந்து-பந்து தரவை fo⁠ld செய்து மொத்தம், சராசரி, சாதனைகளை உருவாக்குகின்றன.","t4.train":"ரயில்வே அமைப்புகள் பெட்டி அமைப்பைப் பட்டியலாக வைத்து, பழையதை மாற்றாமல் புதிய பதிப்புகளை உருவாக்குகின்றன.",
  "t5":"பக்க விளைவுகள் இல்லை: தூய செயல்கூறு ஒரே உள்ளீட்டுக்கு எப்போதும் ஒரே வெளியீடு தரும், வேறெதையும் மாற்றாது. இதனால் குறிமுறையைச் சோதிப்பதும் பல செயலிகளில் ஒரே நேரத்தில் இயக்குவதும் (பெருந்தரவில் ma⁠p-re⁠du⁠ce) எளிது.",
  "q1.m0":"பலகையில்: வெப்பநிலைகள் [{l}] °C. (le⁠ng⁠th . fi⁠lt⁠er (> {k}) . ma⁠p மாற்றம்) காண்க, இங்கு மாற்றம் c = c × 9 ÷ 5 + 32.","s1.m0":"fi⁠lt⁠er (> {k}): {l}",
  "q1.m1":"பலகையில்: விலைகள் [{l}]. ஒவ்வொரு விலையிலும் x × (1 + {k} ÷ 100) உடன் ma⁠p காண்க.","s1.m1a":"ஒவ்வொரு உருப்படி × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"பலகையில்: மதிப்பெண்கள் [{l}]. fi⁠lt⁠er (≥ {k}), அதன் நீளம் காண்க.","s1.m2":"குறைந்தது {k} உள்ள ஒவ்வொரு மதிப்பெண்ணையும் வை",
  "q1.m3":"பலகையில்: ஓவருக்கு ஓட்டங்கள் [{l}]. இப்பட்டியலில் (+) உடன் இடது fo⁠ld, தொடக்கம் {k}, காண்க.","s1.m3":"ma⁠x உடன் fo⁠ld {x} தரும்",
  "q1.m4":"பலகையில்: பெட்டிகளில் [{l}] பயணிகள்; நீளம் [] = 0, நீளம் (h:t) = 1 + நீளம் t. பட்டியலின் நீளம், மொத்தம், {k} : ரயில் நீளம் காண்க.","s1.m4a":"நீளம் {n} முறை விரிந்து அடிப்படை நிலையை அடையும்","s1.m4b":"மொத்தம் = {s}","s1.m4c":"{k} : ரயிலில் {n1} உருப்படிகள்; ரயில் மாறவில்லை","a1.m4":"நீளம் {n}, மொத்தம் {s}, புதிய பட்டியல் {n1} உருப்படிகள்",
  "q2":"ma⁠p (* {f}) [{l}] காண்க.","s2":"பட்டியல் நீளம் அதே; பழைய பட்டியல் மாறாது",
  "q3":"fi⁠lt⁠er (> {t}) [{l}] காண்க.","s3":"சோதனையில் தேறியவற்றை மட்டும் வை",
  "q4":"[{a}, {b}, {c}] மீது 0 இல் தொடங்கும் (−) இடது fo⁠ld, வலது fo⁠ld ஐ ஒப்பிடுக.",
  "q5":"f x = x + {a}, g x = {b} × x. (f . g) {x}, (g . f) {x} காண்க.","s5":"இணைப்பு வரிசை முக்கியம்: (f . g) x = f (g x)"
 },
 kn:{
   "sw.q0":"°C ನಲ್ಲಿ ದಿನಗಳ ತಾಪಮಾನಗಳು (ಒಟ್ಟು {n} ದಿನ): {l}. {k} °F ಗಿಂತ ಬಿಸಿಯಾದ ದಿನಗಳು ಎಷ್ಟು?","sw.q01":"°C ನಲ್ಲಿ ದಿನಗಳ ತಾಪಮಾನಗಳು (ಒಟ್ಟು {n} ದಿನ): {l}. {k} °F ಗಿಂತ ಬಿಸಿಯಾದ ದಿನಗಳು ಎಷ್ಟು?","sw.q1":"ಒಂದು ಅಂಗಡಿಯ ಬೆಲೆಗಳು (ಒಟ್ಟು {n}): {l}. ಪ್ರತಿಯೊಂದಕ್ಕೂ {k} % ತೆರಿಗೆ ಸೇರಿಸು.","sw.q11":"ಒಂದು ಅಂಗಡಿಯ ಬೆಲೆಗಳು (ಒಟ್ಟು {n}): {l}. ಪ್ರತಿಯೊಂದಕ್ಕೂ {k} % ತೆರಿಗೆ ಸೇರಿಸು.","sw.q2":"ಅಂಕಗಳು (ಒಟ್ಟು {n}): {l}. {k} ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನವನ್ನು ಮಾತ್ರ ಇಡು.","sw.q21":"ಅಂಕಗಳು (ಒಟ್ಟು {n}): {l}. {k} ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನವನ್ನು ಮಾತ್ರ ಇಡು.","sw.q3":"ಕ್ರಿಕೆಟ್ ಓವರ್‌ಗಳಲ್ಲಿ ರನ್‌ಗಳು (ಒಟ್ಟು {n} ಓವರ್): {l}. {k} ರಿಂದ ಆರಂಭಿಸಿ ಒಟ್ಟು ಕಂಡುಹಿಡಿ.","sw.q31":"ಕ್ರಿಕೆಟ್ ಓವರ್‌ಗಳಲ್ಲಿ ರನ್‌ಗಳು (ಒಟ್ಟು {n} ಓವರ್): {l}. {k} ರಿಂದ ಆರಂಭಿಸಿ ಒಟ್ಟು ಕಂಡುಹಿಡಿ.","sw.q4":"ಒಂದು ರೈಲಿನಲ್ಲಿ {n} ಬೋಗಿಗಳು, ಅವುಗಳಲ್ಲಿ ಪ್ರಯಾಣಿಕರು {l}. {k} ಜನರಿರುವ ಹೊಸ ಬೋಗಿ ಮುಂದೆ ಸೇರುತ್ತದೆ.","sw.q41":"ಒಂದು ರೈಲಿನಲ್ಲಿ {n} ಬೋಗಿಗಳು, ಅವುಗಳಲ್ಲಿ ಪ್ರಯಾಣಿಕರು {l}. {k} ಜನರಿರುವ ಹೊಸ ಬೋಗಿ ಮುಂದೆ ಸೇರುತ್ತದೆ.","sw.more":"{s}, ಇನ್ನೂ ಹೆಚ್ಚು","sw.fp":"<b>ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್</b> ಸಣ್ಣ ಫಂಕ್ಷನ್‌ಗಳಿಂದ ಪ್ರೋಗ್ರಾಂ ಕಟ್ಟುತ್ತದೆ; ಅವು ಒಂದು ಪಟ್ಟಿ ತೆಗೆದುಕೊಂಡು <b>ಹೊಸ</b> ಪಟ್ಟಿ ಅಥವಾ ಮೌಲ್ಯ ಕೊಡುತ್ತವೆ, ಮೂಲವನ್ನು ಎಂದೂ ಬದಲಿಸುವುದಿಲ್ಲ.","sw.r0":"<b>map</b> ಪ್ರತಿ ತಾಪಮಾನವನ್ನು °F ಗೆ ಬದಲಿಸುತ್ತದೆ, <b>filter</b> ಬಿಸಿಯಾದವನ್ನು ಇಡುತ್ತದೆ, <b>length</b> ಅವನ್ನು ಎಣಿಸುತ್ತದೆ: <b>{h} ಬಿಸಿ ದಿನಗಳು</b>. ಹೀಗೆ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಜೋಡಿಸುವುದನ್ನು ಸಂಯೋಜನೆ ಎನ್ನುತ್ತಾರೆ.","sw.r01":"<b>map</b> ಪ್ರತಿ ತಾಪಮಾನವನ್ನು °F ಗೆ ಬದಲಿಸುತ್ತದೆ, <b>filter</b> ಬಿಸಿಯಾದವನ್ನು ಇಡುತ್ತದೆ, <b>length</b> ಅವನ್ನು ಎಣಿಸುತ್ತದೆ: <b>{h} ಬಿಸಿ ದಿನಗಳು</b>. ಹೀಗೆ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಜೋಡಿಸುವುದನ್ನು ಸಂಯೋಜನೆ ಎನ್ನುತ್ತಾರೆ.","sw.r1":"<b>map</b> ಪ್ರತಿ ಅಂಶಕ್ಕೂ ಒಂದೇ ನಿಯಮ ಅನ್ವಯಿಸುತ್ತದೆ: ಒಟ್ಟು {a} ಇಂದ <b>{b}</b> ಆಗುತ್ತದೆ. ಹಳೆಯ ಬೆಲೆ ಪಟ್ಟಿ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.r2":"<b>filter</b> ಪರೀಕ್ಷೆಯಲ್ಲಿ ತೇರ್ಗಡೆಯಾದ ಅಂಶಗಳನ್ನು ಇಡುತ್ತದೆ: <b>{n} ರಲ್ಲಿ {c}</b> ಅಂಕಗಳನ್ನು ಇಡಲಾಗಿದೆ: {l}.","sw.r2none":"<b>filter</b> ಪರೀಕ್ಷೆಯಲ್ಲಿ ತೇರ್ಗಡೆಯಾದ ಅಂಶಗಳನ್ನು ಇಡುತ್ತದೆ: <b>{n} ರಲ್ಲಿ {c}</b> ಅಂಕಗಳನ್ನು ಇಡಲಾಗಿದೆ.","sw.r3":"<b>fold</b> ಓಡುವ ಮೊತ್ತವನ್ನು ಹೊತ್ತು ಪಟ್ಟಿಯ ಉದ್ದಕ್ಕೂ ನಡೆಯುತ್ತದೆ: {k} + {t} = <b>{tot}</b>. ಬದಲಿಗೆ \"max\" ನಿಂದ fold ಮಾಡಿದರೆ ಅತ್ಯುತ್ತಮ ಓವರ್ ಸಿಗುತ್ತದೆ: {mx}.","sw.r4":"ಪಟ್ಟಿ = ತಲೆ (ಮೊದಲ ಅಂಶ) + ಬಾಲ (ಉಳಿದವು). ಪಟ್ಟಿ ಖಾಲಿಯಾಗುವವರೆಗೆ ಎಣಿಕೆ ಬಾಲದ ಮೇಲೆ ತನ್ನನ್ನೇ ಕರೆಯುತ್ತದೆ: {n} ಬೋಗಿಗಳು, {tot} ಪ್ರಯಾಣಿಕರು. ಮುಂದೆ ಸೇರಿಸಿದರೆ {n1} ಅಂಶಗಳ ಹೊಸ ಪಟ್ಟಿ ಆಗುತ್ತದೆ, ಅದು ಹಳೆಯ ಬೋಗಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ.","sw.r41":"ಪಟ್ಟಿ = ತಲೆ (ಮೊದಲ ಅಂಶ) + ಬಾಲ (ಉಳಿದವು). ಪಟ್ಟಿ ಖಾಲಿಯಾಗುವವರೆಗೆ ಎಣಿಕೆ ಬಾಲದ ಮೇಲೆ ತನ್ನನ್ನೇ ಕರೆಯುತ್ತದೆ: {n} ಬೋಗಿಗಳು, {tot} ಪ್ರಯಾಣಿಕರು. ಮುಂದೆ ಸೇರಿಸಿದರೆ {n1} ಅಂಶಗಳ ಹೊಸ ಪಟ್ಟಿ ಆಗುತ್ತದೆ, ಅದು ಹಳೆಯ ಬೋಗಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ.","sw.try0":"ಪ್ರಯತ್ನಿಸು: °F ಮಿತಿ ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.try1":"ಪ್ರಯತ್ನಿಸು: ತೆರಿಗೆ % ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.try2":"ಪ್ರಯತ್ನಿಸು: ತೇರ್ಗಡೆ ಅಂಕ ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.try3":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭಿಕ ಮೊತ್ತ ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.try4":"ಪ್ರಯತ್ನಿಸು: n ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "a4":"ಎಡ {l}, ಬಲ {r}",
  "s1.m0b":"ma⁠p ಪರಿವರ್ತನೆ: {l}","s4a":"ಎಡ fo⁠ld: ((0 − {a}) − {b}) − {c} = {l}","s4b":"ಬಲ fo⁠ld: {a} − ({b} − ({c} − 0)) = {r}",
  "name":"ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: ma⁠p, fi⁠lt⁠er, fo⁠ld, ಬದಲಾಗದ ಪಟ್ಟಿಗಳು",
  "fsub":"ಫಂಕ್ಷನ್‌ಗಳೂ ಮೌಲ್ಯಗಳೇ: ಅವನ್ನು ma⁠p, fi⁠lt⁠er, fo⁠ld ಗೆ ಕೊಡಿ, ಸಂಯೋಜಿಸಿ, ಹಳೆಯ ಪಟ್ಟಿ ಬದಲಿಸದೆ ಹೊಸದನ್ನು ರಚಿಸಿ",
  "idea":"ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್‌ನಲ್ಲಿ ಪ್ರೋಗ್ರಾಂ ಫಂಕ್ಷನ್‌ಗಳಿಂದ ರಚನೆಯಾಗುತ್ತದೆ. ಫಂಕ್ಷನ್‌ಗಳು ಪ್ರಥಮ ದರ್ಜೆಯ ಮೌಲ್ಯಗಳು: ಅವನ್ನು ಇಡಬಹುದು, ಆರ್ಗ್ಯುಮೆಂಟ್ ಆಗಿ ಕಳಿಸಬಹುದು, ಹಿಂತಿರುಗಿಸಬಹುದು, ma⁠p f xs ನಂತೆ. ಉನ್ನತ ಕ್ರಮ ಫಂಕ್ಷನ್‌ಗಳು ಪಟ್ಟಿಗಳ ಮೇಲೆ ಸಾಮಾನ್ಯ ಕೆಲಸ ಮಾಡುತ್ತವೆ: ma⁠p ಪ್ರತಿ ವಸ್ತುವಿಗೆ ಫಂಕ್ಷನ್ ಅನ್ವಯಿಸುತ್ತದೆ, fi⁠lt⁠er ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣವಾದವನ್ನು ಇಡುತ್ತದೆ, fo⁠ld (re⁠du⁠ce) ಎಲ್ಲವನ್ನೂ ಒಂದೇ ಮೌಲ್ಯವಾಗಿ ಸೇರಿಸುತ್ತದೆ. ದತ್ತಾಂಶ ಬದಲಾಗದ್ದು — ಫಂಕ್ಷನ್ ಹೊಸ ಪಟ್ಟಿ ಕೊಡುತ್ತದೆ, ಹಳೆಯದನ್ನು ಎಂದೂ ಬದಲಿಸದು — ಪಟ್ಟಿಗಳನ್ನು ತಲೆ (ಮೊದಲ ವಸ್ತು), ಬಾಲ (ಉಳಿದವು) ಮೇಲೆ ಪುನರಾವರ್ತನೆಯಿಂದ ಸಂಸ್ಕರಿಸುತ್ತಾರೆ.",
  "p.m":"ತೋರಿಸುವ ವಿಚಾರ","p.n":"ಪಟ್ಟಿಯ ಉದ್ದ n","p.k":"ಮೌಲ್ಯ (ಮಿತಿ, %, ಆರಂಭ, ಹೊಸ ವಸ್ತು)",
  "ex.weather":"🌡️ ಸಂಯೋಜನೆ: ಬಿಸಿ ದಿನಗಳು","ex.market":"🛒 ma⁠p: ತೆರಿಗೆ ಸಹಿತ ಬೆಲೆಗಳು","ex.school":"🏫 fi⁠lt⁠er: ಉತ್ತೀರ್ಣ ಅಂಕಗಳು","ex.cricket":"🏏 fo⁠ld: ಒಟ್ಟು ರನ್","ex.train":"🚆 ಪುನರಾವರ್ತನೆ: ರೈಲು ಬೋಗಿಗಳು",
  "v.in":"ತಾಪಮಾನಗಳು","v.f":"ma⁠p ನಂತರ (°F)","v.hot":"{k} °F ಗಿಂತ ಮೇಲಿನ ದಿನಗಳು","v.old":"ಹಳೆಯ ಪಟ್ಟಿ (ಬದಲಾಗಿಲ್ಲ)","v.new":"ಹೊಸ ಪಟ್ಟಿ","v.sum":"ಮೊತ್ತ","v.marks":"ಅಂಕಗಳು","v.kept":"ಇಟ್ಟವು (≥ {k})","v.count":"ಎಣಿಕೆ","v.overs":"ಓವರ್‌ಗೆ ರನ್","v.accs":"ಸಂಚಯಕ","v.total":"ಒಟ್ಟು","v.coach":"ಬೋಗಿಗೆ ಪ್ರಯಾಣಿಕರು","v.len":"ಉದ್ದ","v.tot":"ಒಟ್ಟು ಪ್ರಯಾಣಿಕರು","v.newl":"ಹೊಸ ಪಟ್ಟಿ",
  "c.list":"ತಾಪಮಾನಗಳ ಪಟ್ಟಿ ({u})","c.hot":"{k} °F ಗಿಂತ ಮೇಲೆ {h} ದಿನಗಳು","c.fv":"ಫಂಕ್ಷನ್‌ಗಳು ಮೌಲ್ಯಗಳು: ma⁠p, fi⁠lt⁠er ಗೆ ಕಳಿಸಲಾಗಿದೆ","c.comp":"(f . g) x = f (g x): ಬಲದಿಂದ ಎಡಕ್ಕೆ ಓದಿ",
  "c.unch":"ಬದಲಾಗಿಲ್ಲ","c.sum":"ಮೊತ್ತ {a} → {b}","c.same":"ಪ್ರತಿ ವಸ್ತುವಿಗೂ ಅದೇ ಫಂಕ್ಷನ್","c.newl":"ma⁠p ಹೊಸ ಪಟ್ಟಿ ಕೊಡುತ್ತದೆ",
  "c.kept":"{n} ರಲ್ಲಿ {c} ಇಡಲಾಗಿದೆ (≥ {k})","c.pred":"ಪರೀಕ್ಷೆ (ವಿಧೇಯ) ಸತ್ಯ ಅಥವಾ ಅಸತ್ಯ ಕೊಡುತ್ತದೆ",
  "c.overs":"ಪ್ರತಿ ಓವರ್‌ನ ರನ್","c.tot":"ಒಟ್ಟು = {t}","c.max":"ma⁠x ಜೊತೆ fo⁠ld {x} ಕೊಡುತ್ತದೆ","c.fold":"fo⁠ld ಪಟ್ಟಿಯನ್ನು ಒಂದೇ ಮೌಲ್ಯವಾಗಿ ಸೇರಿಸುತ್ತದೆ",
  "c.old":"ರೈಲು: ಹಳೆಯ ಪಟ್ಟಿ","c.share":"ಹೊಸ ಪಟ್ಟಿ = ಮೌಲ್ಯ : ರೈಲು (ಹಳೆಯ ಬೋಗಿಗಳು ಹಂಚಿಕೆ, ನಕಲು ಅಲ್ಲ)","c.len":"ಉದ್ದ {l} · ಒಟ್ಟು {s}","c.imm":"ಬದಲಾಗದ್ದು: ಹಳೆಯ ಪಟ್ಟಿ ಇನ್ನೂ ಇದೆ; ಹೊಸದರಲ್ಲಿ {n1} ವಸ್ತುಗಳು",
  "c.code":"ಕೋಡ್ (ತೋರಿಸಲು ಮಾತ್ರ, ಚಲಾಯಿಸಿಲ್ಲ)",
  "t1.m0":"ma⁠p {n} ಸೆಲ್ಸಿಯಸ್ ಮೌಲ್ಯಗಳನ್ನು ಫ್ಯಾರನ್‌ಹೀಟ್‌ಗೆ ಬದಲಿಸುತ್ತದೆ, fi⁠lt⁠er {k} °F ಗಿಂತ ಮೇಲಿನ {h} ಇಡುತ್ತದೆ, le⁠ng⁠th ಅವನ್ನು ಎಣಿಸುತ್ತದೆ: ಮೂರು ಫಂಕ್ಷನ್‌ಗಳ ಒಂದೇ ಸರಪಳಿ.",
  "t1.m1":"ma⁠p {n} ಬೆಲೆಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ {k}% ಸೇರಿಸುತ್ತದೆ: ಒಟ್ಟು {a} ರಿಂದ {b} ಆಗುತ್ತದೆ. ಮೂಲ ಪಟ್ಟಿ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.",
  "t1.m2":"fi⁠lt⁠er {n} ಅಂಕಗಳಲ್ಲಿ ಕನಿಷ್ಠ {k} ಇರುವ {c} ಇಡುತ್ತದೆ. ಇಟ್ಟವುಗಳ ಕ್ರಮ ಬದಲಾಗದು.",
  "t1.m3":"ಎಡ fo⁠ld {k} ಯಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಓವರ್ ಅನ್ನು ಸರದಿಯಲ್ಲಿ ಕೂಡಿಸುತ್ತದೆ: ಒಟ್ಟು {t}. (+) ಬದಲು ma⁠x ಜೊತೆ ಅದೇ fo⁠ld {x} ಕೊಡುತ್ತದೆ.",
  "t1.m4":"ಉದ್ದ ಫಂಕ್ಷನ್ ಪಟ್ಟಿ ಖಾಲಿಯಾಗುವವರೆಗೆ ಬಾಲದ ಮೇಲೆ ತನ್ನನ್ನೇ ಕರೆಯುತ್ತದೆ: {l} ಬೋಗಿಗಳು, {s} ಪ್ರಯಾಣಿಕರು. ಮುಂದೆ {k} ಇಟ್ಟರೆ ಹಳೆಯ ಬೋಗಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುವ {n1} ವಸ್ತುಗಳ ಹೊಸ ಪಟ್ಟಿ ಸಿಗುತ್ತದೆ.",
  "t2.m0":"ಫಂಕ್ಷನ್‌ಗಳು ಪ್ರಥಮ ದರ್ಜೆಯವು: ಪರಿವರ್ತನಾ ಫಂಕ್ಷನ್ ಅನ್ನು ಯಾವುದೇ ಮೌಲ್ಯದಂತೆ ma⁠p ಗೆ ಕೊಡುತ್ತೇವೆ. ಸಂಯೋಜನೆ (f . g) ಹೊಸ ಫಂಕ್ಷನ್ ರಚಿಸುತ್ತದೆ, (> {k}) ಭಾಗಶಃ ಅನ್ವಯಿಸಿದ ಫಂಕ್ಷನ್.",
  "t2.m1":"ma⁠p ಉನ್ನತ ಕ್ರಮ ಫಂಕ್ಷನ್: ಒಂದು ಫಂಕ್ಷನ್, ಒಂದು ಪಟ್ಟಿ ಪಡೆದು ಅಷ್ಟೇ ಉದ್ದದ ಹೊಸ ಪಟ್ಟಿ ಕೊಡುತ್ತದೆ.",
  "t2.m2":"fi⁠lt⁠er ಒಂದು ವಿಧೇಯ (ಸತ್ಯ/ಅಸತ್ಯ ಕೊಡುವ ಫಂಕ್ಷನ್) ಪಡೆದು ಹೊಸ, ಬಹುಶಃ ಚಿಕ್ಕ, ಪಟ್ಟಿ ಕೊಡುತ್ತದೆ.",
  "t2.m3":"fo⁠ld (re⁠du⁠ce ಎಂದೂ) ಸಂಚಯಕದೊಂದಿಗೆ ಪಟ್ಟಿಯ ಮೇಲೆ ಸಾಗುತ್ತದೆ. ಎಡ fo⁠ld ಎಡದಿಂದ, ಬಲ fo⁠ld ಬಲದಿಂದ; (+) ಗೆ ಎರಡೂ ಸಮ, (−) ಗೆ ಅಲ್ಲ.",
  "t2.m4":"ಪಟ್ಟಿ = ತಲೆ + ಬಾಲ. ಪುನರಾವರ್ತಿತ ಫಂಕ್ಷನ್ ಖಾಲಿ ಪಟ್ಟಿಯನ್ನು (ಮೂಲ ಸ್ಥಿತಿ) ನಿಭಾಯಿಸಿ, ನಂತರ ತಲೆ ಮತ್ತು ಬಾಲದ ಮೇಲಿನ ಫಲಿತಾಂಶ ಸೇರಿಸುತ್ತದೆ.",
  "t3.m0":"ಕೇಳಿ: ಎಣಿಕೆ . ma⁠p ಪರಿವರ್ತನೆ ಏನು ಕೊಡುತ್ತದೆ? ಸಂಯೋಜನೆಯ ಕ್ರಮ ಏಕೆ ಮುಖ್ಯ?",
  "t3.m1":"ಕೇಳಿ: ma⁠p ನಂತರ ಬೆಲೆ ಪಟ್ಟಿಯಲ್ಲಿ ಹಳೆಯ ಮೌಲ್ಯಗಳಿವೆಯೇ? ಅದು ಏಕೆ ಉಪಯುಕ್ತ?",
  "t3.m2":"ಕೇಳಿ: fi⁠lt⁠er ಎಂದಾದರೂ ಉದ್ದ ಪಟ್ಟಿ ಕೊಡಬಹುದೇ? ಏನೂ ಉತ್ತೀರ್ಣವಾಗದಿದ್ದರೆ ಏನು ಕೊಡುತ್ತದೆ?",
  "t3.m3":"ಕೇಳಿ: ಯಾವ fo⁠ld ಅತಿ ದೊಡ್ಡ ಒಂದು ಓವರ್ ಕೊಡುತ್ತದೆ? ಯಾವುದು ಓವರ್‌ಗಳ ಸಂಖ್ಯೆ ಕೊಡುತ್ತದೆ?",
  "t3.m4":"ಕೇಳಿ: ಉದ್ದ ಫಂಕ್ಷನ್‌ನ ಮೂಲ ಸ್ಥಿತಿ ಯಾವುದು? ಅದನ್ನು ಮರೆತರೆ ಏನಾಗುತ್ತದೆ?",
  "t4.weather":"ಹವಾಮಾನ ಸೇವೆಗಳು ಲಕ್ಷಾಂತರ ಅಳತೆಗಳನ್ನು ಶುದ್ಧಗೊಳಿಸಲು, ಬದಲಿಸಲು, ಎಣಿಸಲು ಚಿಕ್ಕ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಸರಪಳಿ ಮಾಡುತ್ತವೆ.","t4.market":"ಬಿಲ್ಲಿಂಗ್ ವ್ಯವಸ್ಥೆಗಳು ಬುಟ್ಟಿಯ ಪ್ರತಿ ವಸ್ತುವಿಗೆ ma⁠p ನಿಂದ ಬೆಲೆ ನಿಯಮ ಅನ್ವಯಿಸುತ್ತವೆ.","t4.school":"ಶಾಲಾ ವರದಿ ಸಾಧನಗಳು ಗುರಿ ಅಂಕ ತಲುಪಿದ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು fi⁠lt⁠er ಮಾಡುತ್ತವೆ.","t4.cricket":"ಸ್ಕೋರ್ ಆಪ್‌ಗಳು ಚೆಂಡು-ಚೆಂಡಿನ ದತ್ತಾಂಶವನ್ನು fo⁠ld ಮಾಡಿ ಒಟ್ಟು, ಸರಾಸರಿ, ದಾಖಲೆಗಳನ್ನು ಮಾಡುತ್ತವೆ.","t4.train":"ರೈಲ್ವೆ ವ್ಯವಸ್ಥೆಗಳು ಬೋಗಿ ಜೋಡಣೆಯನ್ನು ಪಟ್ಟಿಯಾಗಿಟ್ಟು, ಹಳೆಯದನ್ನು ಬದಲಿಸದೆ ಹೊಸ ಆವೃತ್ತಿ ರಚಿಸುತ್ತವೆ.",
  "t5":"ಅಡ್ಡ ಪರಿಣಾಮಗಳಿಲ್ಲ: ಶುದ್ಧ ಫಂಕ್ಷನ್ ಒಂದೇ ಇನ್‌ಪುಟ್‌ಗೆ ಯಾವಾಗಲೂ ಒಂದೇ ಔಟ್‌ಪುಟ್ ಕೊಡುತ್ತದೆ, ಬೇರೇನನ್ನೂ ಬದಲಿಸದು. ಇದರಿಂದ ಕೋಡ್ ಪರೀಕ್ಷಿಸುವುದು ಮತ್ತು ಹಲವು ಸಂಸ್ಕಾರಕಗಳಲ್ಲಿ ಒಟ್ಟಿಗೆ ಚಲಾಯಿಸುವುದು (ಬೃಹತ್ ದತ್ತಾಂಶದಲ್ಲಿ ma⁠p-re⁠du⁠ce) ಸುಲಭ.",
  "q1.m0":"ಫಲಕದಲ್ಲಿ: ತಾಪಮಾನಗಳು [{l}] °C. (le⁠ng⁠th . fi⁠lt⁠er (> {k}) . ma⁠p ಪರಿವರ್ತನೆ) ಕಂಡುಹಿಡಿಯಿರಿ, ಇಲ್ಲಿ ಪರಿವರ್ತನೆ c = c × 9 ÷ 5 + 32.","s1.m0":"fi⁠lt⁠er (> {k}): {l}",
  "q1.m1":"ಫಲಕದಲ್ಲಿ: ಬೆಲೆಗಳು [{l}]. ಪ್ರತಿ ಬೆಲೆಯ ಮೇಲೆ x × (1 + {k} ÷ 100) ಜೊತೆ ma⁠p ಕಂಡುಹಿಡಿಯಿರಿ.","s1.m1a":"ಪ್ರತಿ ವಸ್ತು × (1 + {k} ÷ 100) = × {f}",
  "q1.m2":"ಫಲಕದಲ್ಲಿ: ಅಂಕಗಳು [{l}]. fi⁠lt⁠er (≥ {k}) ಮತ್ತು ಅದರ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.","s1.m2":"ಕನಿಷ್ಠ {k} ಇರುವ ಪ್ರತಿ ಅಂಕ ಇಡಿ",
  "q1.m3":"ಫಲಕದಲ್ಲಿ: ಓವರ್‌ಗೆ ರನ್ [{l}]. ಈ ಪಟ್ಟಿಯ ಮೇಲೆ (+) ಜೊತೆ ಎಡ fo⁠ld, ಆರಂಭ {k}, ಕಂಡುಹಿಡಿಯಿರಿ.","s1.m3":"ma⁠x ಜೊತೆ fo⁠ld {x} ಕೊಡುತ್ತದೆ",
  "q1.m4":"ಫಲಕದಲ್ಲಿ: ಬೋಗಿಗಳಲ್ಲಿ [{l}] ಪ್ರಯಾಣಿಕರು; ಉದ್ದ [] = 0, ಉದ್ದ (h:t) = 1 + ಉದ್ದ t. ಪಟ್ಟಿಯ ಉದ್ದ, ಒಟ್ಟು, {k} : ರೈಲಿನ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.","s1.m4a":"ಉದ್ದ {n} ಬಾರಿ ಬಿಚ್ಚಿಕೊಂಡು ಮೂಲ ಸ್ಥಿತಿ ತಲುಪುತ್ತದೆ","s1.m4b":"ಒಟ್ಟು = {s}","s1.m4c":"{k} : ರೈಲಿನಲ್ಲಿ {n1} ವಸ್ತುಗಳು; ರೈಲು ಬದಲಾಗಿಲ್ಲ","a1.m4":"ಉದ್ದ {n}, ಒಟ್ಟು {s}, ಹೊಸ ಪಟ್ಟಿ {n1} ವಸ್ತುಗಳು",
  "q2":"ma⁠p (* {f}) [{l}] ಕಂಡುಹಿಡಿಯಿರಿ.","s2":"ಪಟ್ಟಿಯ ಉದ್ದ ಅದೇ; ಹಳೆಯ ಪಟ್ಟಿ ಬದಲಾಗದು",
  "q3":"fi⁠lt⁠er (> {t}) [{l}] ಕಂಡುಹಿಡಿಯಿರಿ.","s3":"ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣವಾದವನ್ನು ಮಾತ್ರ ಇಡಿ",
  "q4":"[{a}, {b}, {c}] ಮೇಲೆ 0 ಯಿಂದ ಆರಂಭವಾಗುವ (−) ಎಡ fo⁠ld, ಬಲ fo⁠ld ಹೋಲಿಸಿ.",
  "q5":"f x = x + {a}, g x = {b} × x. (f . g) {x}, (g . f) {x} ಕಂಡುಹಿಡಿಯಿರಿ.","s5":"ಸಂಯೋಜನೆಯ ಕ್ರಮ ಮುಖ್ಯ: (f . g) x = f (g x)"
 }
},
kw:{
  en:{law:["functional programming","higher-order function","first-class function","map function","filter function","fold left","foldl","foldr","reduce function","function composition","immutable","pure function"],
    ex:{weather:["temperatures","days above","composition"],market:["market prices","prices with","tax added"],school:["class marks","keep those","pass mark"],cricket:["cricket","runs","overs"],train:["train coaches","coaches","prepend"]},
    param:{n:["items"],k:["value"]}},
  es:{law:["programación funcional","orden superior","composición de funciones","inmutable","función pura"],
    ex:{weather:["temperaturas","días por encima"],market:["precios del mercado","precios"],school:["notas","mínimo"],cricket:["críquet","carreras","tandas"],train:["vagones","tren"]},
    param:{n:["elementos"],k:["valor"]}},
  hi:{law:["फ़ंक्शनल प्रोग्रामिंग","फंक्शनल प्रोग्रामिंग","उच्च-क्रम फ़ंक्शन","अपरिवर्तनीय","शुद्ध फ़ंक्शन"],
    ex:{weather:["तापमान","संयोजन"],market:["बाज़ार","दाम"],school:["अंक","पास"],cricket:["क्रिकेट","ओवर","फ़ोल्ड"],train:["डिब्बों","रेलगाड़ी","पुनरावर्तन"]},
    param:{n:["वस्तुएँ"],k:["मान"]}},
  te:{law:["ఫంక్షనల్ ప్రోగ్రామింగ్","ఉన్నత క్రమ ఫంక్షన్","మార్చలేని","శుద్ధ ఫంక్షన్"],
    ex:{weather:["ఉష్ణోగ్రత","సంయోగం"],market:["మార్కెట్ ధరలు","ధరలు"],school:["మార్కులు","ఫిల్టర్"],cricket:["క్రికెట్","ఓవర్","పరుగులు"],train:["బోగీల","రైలు"]},
    param:{n:["అంశాలు"],k:["విలువ"]}},
  ta:{law:["செயல்கூறு நிரலாக்க","உயர் வரிசைச் செயல்கூறு","மாறாத","தூய செயல்கூறு"],
    ex:{weather:["வெப்பநிலை","இணைப்பு"],market:["சந்தை விலை","விலைகள்"],school:["மதிப்பெண்","தேர்ச்சி"],cricket:["கிரிக்கெட்","ஓவர்","மடிப்பு"],train:["பெட்டிகள்","ரயில்"]},
    param:{n:["உருப்படிகள்"],k:["மதிப்பு"]}},
  kn:{law:["ಫಂಕ್ಷನಲ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್","ಉನ್ನತ ಕ್ರಮ ಫಂಕ್ಷನ್","ಬದಲಾಗದ","ಶುದ್ಧ ಫಂಕ್ಷನ್"],
    ex:{weather:["ತಾಪಮಾನ","ಸಂಯೋಜನೆ"],market:["ಮಾರುಕಟ್ಟೆ ಬೆಲೆ","ಬೆಲೆಗಳು"],school:["ಅಂಕಗಳು","ಉತ್ತೀರ್ಣ"],cricket:["ಕ್ರಿಕೆಟ್","ಓವರ್","ರನ್"],train:["ಬೋಗಿಗಳ","ರೈಲು"]},
    param:{n:["ವಸ್ತುಗಳು"],k:["ಮೌಲ್ಯ"]}}
}
});
})(window.TB);
