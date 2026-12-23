// Radioactive Decay & Half-life (N = N₀ (½)^(t/T)) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='halflife', tx=TB.tr(ID);
const ISO=['C-14','Tc-99m','Am-241','U-238'], TH=[5730,6,432,4.5e9], TU=['y','h','y','y'], HRS={y:8766,d:24,h:1,min:1/60};
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const num=x=>{ if(!isFinite(x)) return fmt(x); const a=Math.abs(x); if(a===0||(a>=0.01&&a<1e7)) return fmt(x); let e=Math.floor(Math.log10(a)), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// each of the 100 drawn nuclei gets a fixed "decay time" (in half-lives) from a hash, so the grid decays the same way every loop
const DK=['b','g','a','a'], DEQ=['¹⁴C → ¹⁴N + e⁻ + ν̄','⁹⁹ᵐTc → ⁹⁹Tc + γ','²⁴¹Am → ²³⁷Np + ⁴He','²³⁸U → ²³⁴Th + ⁴He'];   // decay type (α/β/γ) and equation of each isotope
const TAU=Array.from({length:100},(_,k)=>{ const u=((Math.sin(k*12.9898+3.1)*43758.5453)%1+1)%1; return -Math.log2(1-u*0.999); });
TB.topic({
id:ID, subj:'chem', ord:21, short:"N = N₀ (½)^(t/T)",
hint:[],
route:[{re:'half[- ]?li(fe|ves)|radioactiv|radio-activ|decay|vida media|semivida|semidesintegraci|desintegraci|radiactiv', kw:'rb', s:10}],
formula:'N = N₀ × (½)<sup>t ÷ T</sup>',
params:{ iso:{l:'p.iso',choice:ISO}, N0:{l:'p.N0',u:'',min:100,max:100000,step:10}, n:{l:'p.n',u:'',min:0,max:10,step:0.05} },
examples:[
  {id:'wood',set:{iso:'C-14',N0:1000,n:2}},
  {id:'tracer',set:{iso:'Tc-99m',N0:800,n:4}},
  {id:'smoke',set:{iso:'Am-241',N0:1600,n:0.1}},
  {id:'rock',set:{iso:'U-238',N0:1200,n:1}}
],
calc(p){ const i=Math.max(0,ISO.indexOf(p.iso)), T=TH[i], f=Math.pow(0.5,p.n), N=p.N0*f; return {i,T,u:TU[i],t:p.n*T,f,N,D:p.N0-N}; },
vals(p,r){ const u=tx('u.'+r.u);
  return [[tx('v.iso'),tx('iso.'+r.i)+' ('+p.iso+')'],[tx('v.T'),num(r.T)+' '+u],['t = n × T',num(r.t)+' '+u],['(½)ⁿ',fmt(r.f*100,3)+' %'],
    ['N',fmt(r.N,r.N<10?2:0)],[tx('v.D'),fmt(r.D,r.D<10?2:0)],[tx('v.k'),tx('k.'+DK[r.i])],['τ = 1.44 T',num(r.T/Math.LN2)+' '+u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const iso=tx('iso.'+r.i), u=tx('u.'+r.u), S=(k,v)=>tx('sw.'+k,v), big=x=>x>=1e9?S('bil',{x:fmt(x/1e9)}):x>=1e6?S('mil',{x:fmt(x/1e6)}):fmt(x), N=fmt(r.N,r.N<10?2:0), out=[], id=['wood','tracer','smoke','rock'].includes(ex.id)?ex.id:'wood';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); "million"/"billion" and the plurals are keys too.
  out.push(S('ex_'+id)+' '+S('start',{n0:fmt(p.N0),iso,t:big(r.T),u}));
  out.push(S('idea'));
  if(p.n<1e-9){ out.push(S('none',{n0:fmt(p.N0)})); }
  else {
    out.push(S(Math.abs(p.n-1)<1e-9?'pass1':'passN',{n:fmt(p.n),t:big(r.T),tt:big(r.t),u})+(r.i===3&&r.t>13.8e9?' '+S('universe'):''));
    const k=Math.round(p.n), whole=Math.abs(p.n-k)<1e-9, chain=whole&&k<=4?[...Array(k)].map((_,j)=>fmt(p.N0/2**j)).join(' → ')+' → ':'';
    const rest=S('left',{nl:N,pc:fmt(r.f*100),d:fmt(r.D,r.D<10?2:0)});
    out.push((whole?S(k===1?'halve1':'halveN',{k,chain,rest}):p.n<1?S('less',{rest}):S('part',{rest}))
      +(r.N<1?' '+S('lt1'):r.N<10&&Math.abs(r.N-Math.round(r.N))>1e-9?' '+S('avg'):'')); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u=tx('u.'+r.u);
  return [tx('t1',{t:num(r.t),u,n:fmt(p.n),T:num(r.T)}),tx('t2',{N0:fmt(p.N0),n:fmt(p.n),N:fmt(r.N,r.N<10?2:0),pc:fmt(r.f*100,3)}),
    tx('t3',{N:fmt(p.N0/8,p.N0<800?1:0),t:num(3*r.T),u}),tx('t4.'+ex.id),
    tx('t5',{iso:tx('iso.'+r.i),k:tx('k.'+DK[r.i]),eq:DEQ[r.i]}),tx('t6',{T:num(r.T),tau:num(r.T/Math.LN2),lam:num(Math.LN2/r.T),u})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?1:(t%8)/8, prog=ease(ph/0.75), nt=p.n*prog, ft=Math.pow(0.5,nt), u=tx('u.'+r.u);
  // left top: the real-world object
  const ox=110, oy=110;
  if(ex.id==='wood'){ c.fillStyle='#795548'; rr(c,ox-70,oy-25,140,50,10); c.fill(); c.strokeStyle='#4e342e'; c.lineWidth=2; for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(ox+52,oy,6+k*6,8+k*6,0,0,7); c.stroke(); } }
  else if(ex.id==='tracer'){ c.fillStyle='#eceff1'; rr(c,ox-25,oy-45,50,90,8); c.fill(); c.fillStyle='rgba(76,175,80,'+(0.3+0.6*ft)+')'; c.fillRect(ox-20,oy-5,40,45); c.fillStyle='#90a4ae'; c.fillRect(ox-8,oy-65,16,22); }
  else if(ex.id==='smoke'){ c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(ox,oy,70,24,0,0,7); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2; c.stroke(); c.fillStyle=Math.sin(t*4)>0?'#e53935':'#7f0000'; c.beginPath(); c.arc(ox+40,oy-4,5,0,7); c.fill(); }
  else { c.fillStyle='#8d8d8d'; c.beginPath(); c.moveTo(ox-70,oy+25); c.lineTo(ox-40,oy-30); c.lineTo(ox+20,oy-38); c.lineTo(ox+70,oy+5); c.lineTo(ox+45,oy+30); c.closePath(); c.fill(); c.fillStyle='#c6a700'; for(let k=0;k<6;k++) c.fillRect(ox-40+k*15,oy-10+((k*7)%15),6,6); }
  label(c,tx('iso.'+r.i)+' ('+p.iso+')',ox,oy+52,THEME.gold,15);
  // the nuclei grid: 100 dots stand for N₀
  const gx=40, gy=200, sp=26;
  for(let k=0;k<100;k++){ const x=gx+(k%10)*sp+13, y=gy+Math.floor(k/10)*sp+13, dec=TAU[k]<nt, just=dec&&nt-TAU[k]<0.15;
    c.fillStyle=dec?'rgba(150,150,150,0.35)':'#ffb300'; c.beginPath(); c.arc(x,y,9,0,7); c.fill();
    if(!dec){ c.fillStyle='rgba(255,255,255,0.5)'; c.beginPath(); c.arc(x-3,y-3,3,0,7); c.fill(); }
    if(just){ c.strokeStyle=THEME.force; c.lineWidth=2; const a=k*2.4, d=12+(nt-TAU[k])*180; c.beginPath(); c.moveTo(x+Math.cos(a)*10,y+Math.sin(a)*10); c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d); c.stroke(); } }
  label(c,tx('c.left',{N:fmt(p.N0*ft,p.N0*ft<10?2:0)}),gx+130,gy+282,THEME.gold,15);
  // right: decay curve
  const cx=370, cy=470, cw=550, ch=270, nmax=Math.max(4,Math.ceil(p.n)), X=v=>cx+cw*v/nmax, Y=v=>cy-ch*v;
  c.fillStyle=THEME.panel; rr(c,cx-50,cy-ch-46,cw+70,ch+96,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let k=0;k<=nmax;k++){ c.beginPath(); c.moveTo(X(k),cy); c.lineTo(X(k),cy-ch); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; const st=Math.ceil(nmax/10); for(let k=0;k<=nmax;k+=st) c.fillText(String(k),X(k),cy+16);
  c.fillText(tx('c.xax'),cx+cw/2,cy+36,cw); c.textAlign='right'; ['N₀','N₀/2','N₀/4','N₀/8'].forEach((s,k)=>c.fillText(s,cx-6,Y(1/2**k)+4));
  c.strokeStyle=THEME.muted; c.setLineDash([4,4]); for(let k=1;k<=3&&k<=nmax;k++){ c.beginPath(); c.moveTo(cx,Y(1/2**k)); c.lineTo(X(k),Y(1/2**k)); c.lineTo(X(k),cy); c.stroke(); } c.setLineDash([]);
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let v=0;v<=nmax+1e-9;v+=nmax/120){ const xx=X(v), yy=Y(Math.pow(0.5,v)); v?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(nt),Y(ft),8,0,7); c.fill();
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(p.n),Y(r.f),5,0,7); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.T',{T:num(r.T),u}),cx-40,cy-ch-24,cw+40);
  readout(c,['N = N₀ × (½)^(t ÷ T)','t = '+num(r.t)+' '+u+' = '+fmt(p.n)+' × T','N = '+fmt(p.N0)+' × '+fmt(r.f,4)+' = '+fmt(r.N,r.N<10?2:0),DEQ[r.i]],560,14);
},
problems(p,r){ const u=tx('u.'+r.u);
  const cur={from:true,q:tx('q1',{N0:fmt(p.N0),iso:tx('iso.'+r.i),T:num(r.T),u,t:num(r.t)}),steps:[tx('s1a',{t:num(r.t),T:num(r.T),n:fmt(p.n)}),`N = ${fmt(p.N0)} × (½)^${fmt(p.n)} = ${fmt(r.N,r.N<10?2:0)}`],ans:`N = ${fmt(r.N,r.N<10?2:0)}`};
  const A=pick([400,800,1600]), h=pick([12,18,24,30]), n2=h/6, A2=A*Math.pow(0.5,n2);
  const q2={q:tx('q2',{A,h}),steps:[tx('s2a',{h,n:fmt(n2)}),`${A} × (½)^${fmt(n2)} = ${fmt(A2,1)}`],ans:tx('a2',{A:fmt(A2,1)})};
  const pc=pick([50,25,12.5,6.25]), n3=Math.log2(100/pc);
  const q3={q:tx('q3',{p:pc}),steps:[tx('s3a',{p:pc,n:fmt(n3)}),`t = ${fmt(n3)} × 5730 = ${fmt(n3*5730)}`],ans:tx('a3',{t:fmt(n3*5730)})};
  const a4=pick([800,960,1200,1600]), k4=pick([2,3,4]), d4=pick([2,3,5,8]), b4=a4/2**k4, t4=k4*d4;
  const q4={q:tx('q4',{a:a4,b:fmt(b4),t:t4}),steps:[tx('s4a',{a:a4,b:fmt(b4),f:2**k4,k:k4}),`T = ${t4} ÷ ${k4} = ${d4}`],ans:tx('a4',{T:d4})};
  const T5=pick([[5730,'y'],[8,'d'],[6,'h'],[30,'y'],[12,'h']]), u5=tx('u.'+T5[1]);
  const q5={q:tx('q5',{T:T5[0],u:u5}),steps:['λ = 0.693 ÷ T',`λ = 0.693 ÷ ${T5[0]} = ${num(0.693/T5[0])} /${u5}`,`τ = 1 ÷ λ = 1.44 × ${T5[0]} = ${fmt(1.4427*T5[0],3)} ${u5}`],ans:`λ = ${num(0.693/T5[0])} /${u5}, τ = ${fmt(1.4427*T5[0],3)} ${u5}`};
  const [Z6,A6,s6]=pick([[92,238,'U'],[90,232,'Th'],[88,226,'Ra'],[84,210,'Po'],[83,212,'Bi']]), a6=rint(1,3), b6=rint(0,2);
  const q6={q:tx('q6',{X:sup(A6)+s6+' (Z = '+Z6+')',a:a6,b:b6}),steps:[tx('s6'),`Z = ${Z6} − 2 × ${a6} + ${b6} = ${Z6-2*a6+b6}`,`A = ${A6} − 4 × ${a6} = ${A6-4*a6}`],ans:`Z = ${Z6-2*a6+b6}, A = ${A6-4*a6}`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const I=[['carbon',0],['tracer',1],['smoke',2],['uranium',3]].find(([g])=>x.has(q,KW[g]));
  if(I) setP('iso',ISO[I[1]],tx('v.iso')+': '+tx('iso.'+I[1])+' ('+ISO[I[1]]+')');
  const i=I?I[1]:Math.max(0,ISO.indexOf(x.p.iso)), Th=TH[i]*HRS[TU[i]];
  let done=false;
  const low=x.raw.toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; let a=after(x,n), v=n.v;
    if((KW.hlT||[]).some(w=>low.slice(Math.max(0,n.at-18),n.at).includes(w))){ n.kind='used'; return; }   // "half-life 6 hours" states T itself
    const big=[['bill',1e9],['mil millones',1e9],['अरब',1e9],['బిలియన',1e9],['பில்லியன',1e9],['ಬಿಲಿಯನ',1e9],['million',1e6],['millones',1e6]].find(([w])=>a.startsWith(w));
    if(big){ v*=big[1]; a=a.slice(big[0].length).replace(/^\S*\s*/,''); }
    const hl=(KW.hl||[]).some(w=>a.startsWith(w)), unit=['y','d','h','min'].find(k=>(KW['t'+k]||[]).some(w=>a.startsWith(w)));
    if(hl&&!done){ setP('n',v); n.kind='used'; done=true; }
    else if(unit&&!done){ setP('n',v*HRS[unit]/Th,tx('und.t',{t:num(v),u:tx('u.'+unit),n:fmt(v*HRS[unit]/Th)})); n.kind='used'; done=true; }
    else if(/^%/.test(a)&&!done&&v>0&&v<=100){ setP('n',Math.log2(100/v),tx('und.p',{p:fmt(v),n:fmt(Math.log2(100/v))})); n.kind='used'; done=true; }
    else if((KW.nuc||[]).some(w=>a.startsWith(w))){ setP('N0',v); n.kind='used'; } });
},
tests:[
  ["en","carbon dating with half-life: old wood that is 11460 years old","wood",{"iso":"C-14","n":2}],
  ["en","medical tracer technetium, half-life 6 hours: what is left of 800 nuclei after 24 hours","tracer",{"iso":"Tc-99m","N0":800,"n":4}],
  ["en","smoke detector americium source, radioactive decay over 43.2 years","smoke",{"iso":"Am-241","n":0.1}],
  ["en","rock dating with uranium-238: half-life 4.5 billion years, rock 4.5 billion years old","rock",{"iso":"U-238","n":1}],
  ["en","radioactive decay: 25% left after how many half-lives","rock",{"iso":"U-238","n":2}],
  ["es","datación de madera antigua, vida media del carbono: 11460 años","wood",{"iso":"C-14","n":2}],
  ["es","trazador médico de tecnecio, semivida de 6 horas, después de 24 horas","tracer",{"iso":"Tc-99m","n":4}],
  ["hi","पुरानी लकड़ी की आयु 11460 वर्ष, अर्ध-आयु से गणना","wood",{"iso":"C-14","n":2}],
  ["hi","धुआँ संसूचक में अमेरिशियम, रेडियोधर्मी क्षय 43.2 वर्ष","smoke",{"iso":"Am-241","n":0.1}],
  ["te","వైద్య ట్రేసర్ టెక్నీషియం అర్ధ జీవిత కాలం 6 గంటలు, 24 గంటల తర్వాత","tracer",{"iso":"Tc-99m","n":4}],
  ["te","యురేనియం శిలల వయస్సు, రేడియోధార్మిక క్షయం 50% మిగిలింది","rock",{"iso":"U-238","n":1}],
  ["ta","பழைய மரம் 11460 ஆண்டுகள், அரை ஆயுள் கணக்கு","wood",{"iso":"C-14","n":2}],
  ["ta","புகை கண்டறிவி அமெரிசியம் கதிரியக்கச் சிதைவு 43.2 ஆண்டுகள்","smoke",{"iso":"Am-241","n":0.1}],
  ["kn","ಯುರೇನಿಯಂ ಬಂಡೆಯ ವಯಸ್ಸು, ಅರ್ಧಾಯು, 50% ಉಳಿದಿದೆ","rock",{"iso":"U-238","n":1}],
  ["kn","ವೈದ್ಯಕೀಯ ಟ್ರೇಸರ್ ಟೆಕ್ನೀಷಿಯಂ ಅರ್ಧಾಯು 6 ಗಂಟೆ, 24 ಗಂಟೆಗಳ ನಂತರ","tracer",{"iso":"Tc-99m","n":4}]
],
i18n:{
 en:{
   "sw.mil":"{x} million","sw.bil":"{x} billion","sw.ex_wood":"How old is a piece of old wood?","sw.ex_tracer":"A hospital scan uses a radioactive tracer (only trained staff handle it).","sw.ex_smoke":"A smoke alarm holds a tiny sealed radioactive source (never open it).","sw.ex_rock":"How old is an old rock?","sw.start":"We start with {n0} atoms of {iso}. Its <b>half-life</b> is {t} {u}.","sw.idea":"Radioactive atoms are unstable: one by one they <b>decay</b> (break down into a different atom). The half-life is the time for half of them to decay, like cutting a pizza in half, then half again.","sw.none":"No time has passed yet, so all {n0} atoms are still there.","sw.pass1":"Time passed: {n} half-life, which is {n} × {t} = <b>{tt} {u}</b>.","sw.passN":"Time passed: {n} half-lives, which is {n} × {t} = <b>{tt} {u}</b>.","sw.universe":"That is longer than the universe has existed (about 13.8 billion years), so no real rock is that old.","sw.halve1":"Halve it once: {chain}{rest}","sw.halveN":"Halve it {k} times: {chain}{rest}","sw.less":"Less than one half-life has passed, so fewer than half have decayed: {rest}","sw.part":"Each half-life halves what is left, and part of a half-life counts as part of a halving: {rest}","sw.left":"<b>{nl} atoms left</b> ({pc}% of the start). {d} have decayed.","sw.lt1":"Less than one atom is not possible: by now the sample has most likely all decayed.","sw.avg":"(That is an average: real atoms only come whole.)","sw.try":"Try it: drag \"time passed\" and watch the orange dots turn grey while the pink dot slides down the gold curve.",
  "name":"Radioactive Decay & Half-life",
  "fsub":"N₀ = nuclei at the start, T = half-life, t = time passed; every half-life, half of the nuclei left decay",
  "idea":"Each unstable nucleus decays at random, but a large number follows a rule: after one half-life half are left, after two a quarter, after three an eighth. Heat, pressure or chemistry cannot change the half-life.",
  "p.iso":"isotope","p.N0":"nuclei at the start N₀","p.n":"time passed, in half-lives (t ÷ T)",
  "ex.wood":"🪵 Carbon dating of old wood","ex.tracer":"🏥 Medical tracer","ex.smoke":"🚨 Smoke detector (sealed source)","ex.rock":"🪨 Dating old rocks",
  "iso.0":"carbon-14","iso.1":"technetium-99m","iso.2":"americium-241","iso.3":"uranium-238",
  "u.y":"years","u.h":"hours","u.d":"days","u.min":"minutes",
  "v.iso":"isotope","v.T":"half-life T","v.D":"decayed",
  "und.t":"t = {t} {u} → {n} half-lives","und.p":"{p} % left → {n} half-lives",
  "t1":"{t} {u} have passed: that is {n} half-lives of {T} {u}.",
  "t2":"N = {N0} × (½)^{n} = {N} nuclei left ({pc} % of the start).",
  "t3":"Ask: after 3 half-lives ({t} {u}), how many are left? (An eighth: {N}.)",
  "t4.wood":"Living trees keep taking in carbon-14; after a tree dies it only decays. Measuring what is left dates wood up to about 50,000 years.",
  "t4.tracer":"A short half-life is chosen on purpose: the scan works for a few hours, then the dose fades quickly. Used only by trained hospital staff.",
  "t4.smoke":"The source is tiny and sealed inside the detector. A 432-year half-life means it hardly changes during the alarm's life. Never open it.",
  "t4.rock":"Uranium-238 slowly turns into lead. Comparing uranium and lead in a rock shows Earth is about 4.5 billion years old.",
  "c.left":"{N} nuclei left","c.xax":"time, in half-lives","c.T":"T = {T} {u}",
  "q1":"On the board: {N0} nuclei of {iso} (half-life {T} {u}). How many are left after {t} {u}?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} half-lives",
  "q2":"A hospital tracer has a half-life of 6 hours. A patient is given a dose of {A} units. How much is left after {h} hours?",
  "s2a":"n = {h} ÷ 6 = {n} half-lives",
  "a2":"{A} units",
  "q3":"Old wood has {p} % of the carbon-14 found in a living tree. How old is it (half-life 5730 years)?",
  "s3a":"{p} % = (½)ⁿ, so n = {n} half-lives",
  "a3":"about {t} years",
  "q4":"A sample's count rate falls from {a} to {b} counts per minute in {t} days. What is its half-life?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, so {k} half-lives passed",
  "a4":"T = {T} days",
  "v.k":"decay type",
  "k.a":"alpha (α) decay",
  "k.b":"beta (β⁻) decay",
  "k.g":"gamma (γ) decay",
  "t5":"{iso} undergoes {k}: {eq}. In α decay the nucleus loses ⁴He, so A drops by 4 and Z by 2. In β⁻ decay a neutron becomes a proton and emits an electron (and an antineutrino), so Z rises by 1 and A stays. In γ decay an excited nucleus gives out a photon, and Z and A do not change.",
  "t6":"Decay constant λ = 0.693 ÷ T = {lam} per {u}; activity R = λN falls with the same half-life. Mean life τ = 1 ÷ λ = 1.44 T = {tau} {u}: the average time a nucleus survives, longer than the half-life T = {T} {u}.",
  "q5":"A radioactive isotope has a half-life of {T} {u}. Find its decay constant and its mean life.",
  "q6":"The nucleus {X} emits {a} alpha particle(s) and {b} beta (β⁻) particle(s). Find the atomic number Z and the mass number A of the new nucleus.",
  "s6":"each α: Z − 2, A − 4; each β⁻: Z + 1, A unchanged"
 },
 es:{
   "sw.mil":"{x} millones","sw.bil":"{x} mil millones","sw.ex_wood":"¿Qué edad tiene un trozo de madera antigua?","sw.ex_tracer":"Un escáner del hospital usa un trazador radiactivo (solo lo maneja personal formado).","sw.ex_smoke":"Un detector de humo tiene una diminuta fuente radiactiva sellada (nunca lo abras).","sw.ex_rock":"¿Qué edad tiene una roca antigua?","sw.start":"Empezamos con {n0} átomos de {iso}. Su <b>vida media</b> es de {t} {u}.","sw.idea":"Los átomos radiactivos son inestables: uno a uno se <b>desintegran</b> (se transforman en un átomo distinto). La vida media es el tiempo que tarda en desintegrarse la mitad, como cortar una pizza por la mitad y luego otra vez por la mitad.","sw.none":"Todavía no ha pasado tiempo, así que los {n0} átomos siguen ahí.","sw.pass1":"Tiempo transcurrido: {n} vida media, es decir, {n} × {t} = <b>{tt} {u}</b>.","sw.passN":"Tiempo transcurrido: {n} vidas medias, es decir, {n} × {t} = <b>{tt} {u}</b>.","sw.universe":"Eso es más de lo que lleva existiendo el universo (unos 13.8 mil millones de años), así que ninguna roca real es tan antigua.","sw.halve1":"Divídelo por la mitad una vez: {chain}{rest}","sw.halveN":"Divídelo por la mitad {k} veces: {chain}{rest}","sw.less":"Ha pasado menos de una vida media, así que se ha desintegrado menos de la mitad: {rest}","sw.part":"Cada vida media divide por la mitad lo que queda, y una parte de vida media cuenta como parte de una división: {rest}","sw.left":"<b>quedan {nl} átomos</b> (el {pc}% del inicio). Se han desintegrado {d}.","sw.lt1":"Menos de un átomo no es posible: a estas alturas lo más probable es que toda la muestra se haya desintegrado.","sw.avg":"(Es una media: los átomos reales solo vienen enteros.)","sw.try":"Pruébalo: arrastra \"tiempo transcurrido\" y mira cómo los puntos naranjas se vuelven grises mientras el punto rosa baja por la curva dorada.",
  "name":"Desintegración radiactiva y vida media",
  "fsub":"N₀ = núcleos al inicio, T = vida media (semivida), t = tiempo transcurrido; en cada vida media se desintegra la mitad de los núcleos que quedan",
  "idea":"Cada núcleo inestable se desintegra al azar, pero un número grande sigue una regla: tras una vida media queda la mitad, tras dos un cuarto, tras tres un octavo. Ni el calor, ni la presión ni la química cambian la vida media.",
  "p.iso":"isótopo","p.N0":"núcleos al inicio N₀","p.n":"tiempo transcurrido, en vidas medias (t ÷ T)",
  "ex.wood":"🪵 Datación de madera antigua","ex.tracer":"🏥 Trazador médico","ex.smoke":"🚨 Detector de humo (fuente sellada)","ex.rock":"🪨 Datación de rocas",
  "iso.0":"carbono-14","iso.1":"tecnecio-99m","iso.2":"americio-241","iso.3":"uranio-238",
  "u.y":"años","u.h":"horas","u.d":"días","u.min":"minutos",
  "v.iso":"isótopo","v.T":"vida media T","v.D":"desintegrados",
  "und.t":"t = {t} {u} → {n} vidas medias","und.p":"queda {p} % → {n} vidas medias",
  "t1":"Han pasado {t} {u}: son {n} vidas medias de {T} {u}.",
  "t2":"N = {N0} × (½)^{n} = quedan {N} núcleos ({pc} % del inicio).",
  "t3":"Pregunta: tras 3 vidas medias ({t} {u}), ¿cuántos quedan? (Un octavo: {N}.)",
  "t4.wood":"Los árboles vivos toman carbono-14 sin parar; al morir solo se desintegra. Medir lo que queda data maderas de hasta unos 50,000 años.",
  "t4.tracer":"Se elige a propósito una vida media corta: el estudio funciona unas horas y luego la dosis se apaga rápido. Solo lo usa personal médico capacitado.",
  "t4.smoke":"La fuente es diminuta y está sellada dentro del detector. Con 432 años de vida media apenas cambia durante la vida de la alarma. Nunca lo abras.",
  "t4.rock":"El uranio-238 se convierte lentamente en plomo. Comparar uranio y plomo en una roca muestra que la Tierra tiene unos 4,500 millones de años.",
  "c.left":"quedan {N} núcleos","c.xax":"tiempo, en vidas medias","c.T":"T = {T} {u}",
  "q1":"En la pizarra: {N0} núcleos de {iso} (vida media {T} {u}). ¿Cuántos quedan después de {t} {u}?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} vidas medias",
  "q2":"Un trazador de hospital tiene una vida media de 6 horas. A un paciente se le da una dosis de {A} unidades. ¿Cuánto queda tras {h} horas?",
  "s2a":"n = {h} ÷ 6 = {n} vidas medias",
  "a2":"{A} unidades",
  "q3":"Una madera antigua tiene el {p} % del carbono-14 de un árbol vivo. ¿Qué edad tiene (vida media 5730 años)?",
  "s3a":"{p} % = (½)ⁿ, así que n = {n} vidas medias",
  "a3":"unos {t} años",
  "q4":"La actividad de una muestra baja de {a} a {b} cuentas por minuto en {t} días. ¿Cuál es su vida media?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, así que pasaron {k} vidas medias",
  "a4":"T = {T} días",
  "v.k":"tipo de desintegración",
  "k.a":"desintegración alfa (α)",
  "k.b":"desintegración beta (β⁻)",
  "k.g":"desintegración gamma (γ)",
  "t5":"El {iso} sufre una {k}: {eq}. En la desintegración α el núcleo pierde un ⁴He, así que A baja 4 y Z baja 2. En la β⁻ un neutrón se convierte en protón y emite un electrón (y un antineutrino), así que Z sube 1 y A no cambia. En la γ un núcleo excitado emite un fotón, y Z y A no cambian.",
  "t6":"Constante de desintegración λ = 0.693 ÷ T = {lam} por {u}; la actividad R = λN baja con la misma semivida. Vida media τ = 1 ÷ λ = 1.44 T = {tau} {u}: el tiempo medio que sobrevive un núcleo, mayor que la semivida T = {T} {u}.",
  "q5":"Un isótopo radiactivo tiene una semivida de {T} {u}. Halla su constante de desintegración y su vida media.",
  "q6":"El núcleo {X} emite {a} partícula(s) alfa y {b} partícula(s) beta (β⁻). Halla el número atómico Z y el número másico A del nuevo núcleo.",
  "s6":"cada α: Z − 2, A − 4; cada β⁻: Z + 1, A igual"
 },
 hi:{
   "sw.mil":"{x} मिलियन","sw.bil":"{x} बिलियन","sw.ex_wood":"पुरानी लकड़ी का एक टुकड़ा कितना पुराना है?","sw.ex_tracer":"अस्पताल का स्कैन एक रेडियोधर्मी ट्रेसर इस्तेमाल करता है (इसे सिर्फ़ प्रशिक्षित कर्मचारी छूते हैं)।","sw.ex_smoke":"धुएँ के अलार्म में एक छोटा बंद रेडियोधर्मी स्रोत होता है (इसे कभी मत खोलना)।","sw.ex_rock":"एक पुरानी चट्टान कितनी पुरानी है?","sw.start":"हम {iso} के {n0} परमाणुओं से शुरू करते हैं। इसकी <b>अर्ध-आयु</b> {t} {u} है।","sw.idea":"रेडियोधर्मी परमाणु अस्थिर होते हैं: एक-एक करके उनका <b>क्षय</b> होता है (वे दूसरे परमाणु में टूट जाते हैं)। अर्ध-आयु वह समय है जिसमें आधे परमाणुओं का क्षय होता है, जैसे पिज़्ज़ा को आधा काटना, फिर उसका भी आधा।","sw.none":"अभी कोई समय नहीं बीता, इसलिए सभी {n0} परमाणु अब भी मौजूद हैं।","sw.pass1":"बीता समय: {n} अर्ध-आयु, यानी {n} × {t} = <b>{tt} {u}</b>।","sw.passN":"बीता समय: {n} अर्ध-आयु, यानी {n} × {t} = <b>{tt} {u}</b>।","sw.universe":"यह ब्रह्मांड की उम्र (लगभग 13.8 बिलियन वर्ष) से भी ज़्यादा है, इसलिए कोई असली चट्टान इतनी पुरानी नहीं है।","sw.halve1":"एक बार आधा करो: {chain}{rest}","sw.halveN":"{k} बार आधा करो: {chain}{rest}","sw.less":"एक अर्ध-आयु से कम समय बीता है, इसलिए आधे से कम परमाणुओं का क्षय हुआ है: {rest}","sw.part":"हर अर्ध-आयु बचे हुए को आधा करती है, और अर्ध-आयु का एक हिस्सा आधा करने का एक हिस्सा गिना जाता है: {rest}","sw.left":"<b>{nl} परमाणु बचे</b> (शुरुआत का {pc}%)। {d} का क्षय हो चुका है।","sw.lt1":"एक से कम परमाणु संभव नहीं: अब तक शायद पूरा नमूना क्षय हो चुका है।","sw.avg":"(यह औसत है: असली परमाणु सिर्फ़ पूरे ही होते हैं।)","sw.try":"करके देखो: \"बीता समय\" खींचो और देखो कि नारंगी बिंदु धूसर होते हैं जबकि गुलाबी बिंदु सुनहरे वक्र पर नीचे फिसलता है।",
  "name":"रेडियोधर्मी क्षय और अर्ध-आयु",
  "fsub":"N₀ = आरंभ में नाभिक, T = अर्ध-आयु, t = बीता समय; हर अर्ध-आयु में बचे नाभिकों में से आधे क्षयित होते हैं",
  "idea":"हर अस्थिर नाभिक यादृच्छिक रूप से क्षयित होता है, पर बड़ी संख्या एक नियम मानती है: एक अर्ध-आयु बाद आधे बचते हैं, दो के बाद चौथाई, तीन के बाद आठवाँ भाग। ताप, दाब या रसायन अर्ध-आयु नहीं बदल सकते।",
  "p.iso":"समस्थानिक","p.N0":"आरंभ में नाभिक N₀","p.n":"बीता समय, अर्ध-आयु में (t ÷ T)",
  "ex.wood":"🪵 पुरानी लकड़ी का कार्बन काल-निर्धारण","ex.tracer":"🏥 चिकित्सा ट्रेसर","ex.smoke":"🚨 धुआँ संसूचक (बंद स्रोत)","ex.rock":"🪨 पुरानी चट्टानों की आयु",
  "iso.0":"कार्बन-14","iso.1":"टेक्नीशियम-99m","iso.2":"अमेरिशियम-241","iso.3":"यूरेनियम-238",
  "u.y":"वर्ष","u.h":"घंटे","u.d":"दिन","u.min":"मिनट",
  "v.iso":"समस्थानिक","v.T":"अर्ध-आयु T","v.D":"क्षयित",
  "und.t":"t = {t} {u} → {n} अर्ध-आयु","und.p":"{p} % बचा → {n} अर्ध-आयु",
  "t1":"{t} {u} बीत चुके हैं: यानी {T} {u} की {n} अर्ध-आयु।",
  "t2":"N = {N0} × (½)^{n} = {N} नाभिक बचे (आरंभ का {pc} %)।",
  "t3":"पूछिए: 3 अर्ध-आयु ({t} {u}) बाद कितने बचेंगे? (आठवाँ भाग: {N}।)",
  "t4.wood":"जीवित पेड़ लगातार कार्बन-14 लेते हैं; पेड़ मरने के बाद यह केवल क्षयित होता है। बचा भाग मापकर लगभग 50,000 वर्ष तक की लकड़ी की आयु निकलती है।",
  "t4.tracer":"छोटी अर्ध-आयु जानबूझकर चुनी जाती है: जाँच कुछ घंटे चलती है, फिर खुराक जल्दी घट जाती है। केवल प्रशिक्षित अस्पताल कर्मी उपयोग करते हैं।",
  "t4.smoke":"स्रोत बहुत छोटा है और संसूचक के अंदर बंद है। 432 वर्ष की अर्ध-आयु से अलार्म के जीवनकाल में यह लगभग नहीं बदलता। इसे कभी न खोलें।",
  "t4.rock":"यूरेनियम-238 धीरे-धीरे सीसे में बदलता है। चट्टान में यूरेनियम और सीसे की तुलना से पता चलता है कि पृथ्वी लगभग 4.5 अरब वर्ष पुरानी है।",
  "c.left":"{N} नाभिक बचे","c.xax":"समय, अर्ध-आयु में","c.T":"T = {T} {u}",
  "q1":"बोर्ड पर: {iso} के {N0} नाभिक (अर्ध-आयु {T} {u})। {t} {u} बाद कितने बचेंगे?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} अर्ध-आयु",
  "q2":"अस्पताल के एक ट्रेसर की अर्ध-आयु 6 घंटे है। रोगी को {A} इकाई की खुराक दी गई। {h} घंटे बाद कितनी बचेगी?",
  "s2a":"n = {h} ÷ 6 = {n} अर्ध-आयु",
  "a2":"{A} इकाई",
  "q3":"पुरानी लकड़ी में जीवित पेड़ के कार्बन-14 का {p} % है। यह कितनी पुरानी है (अर्ध-आयु 5730 वर्ष)?",
  "s3a":"{p} % = (½)ⁿ, इसलिए n = {n} अर्ध-आयु",
  "a3":"लगभग {t} वर्ष",
  "q4":"एक नमूने की गणना दर {t} दिनों में {a} से घटकर {b} प्रति मिनट हो जाती है। इसकी अर्ध-आयु क्या है?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, इसलिए {k} अर्ध-आयु बीतीं",
  "a4":"T = {T} दिन",
  "v.k":"क्षय का प्रकार",
  "k.a":"ऐल्फा (α) क्षय",
  "k.b":"बीटा (β⁻) क्षय",
  "k.g":"गामा (γ) क्षय",
  "t5":"{iso} में {k} होता है: {eq}। α क्षय में नाभिक ⁴He खोता है, इसलिए A 4 और Z 2 घटता है। β⁻ क्षय में एक न्यूट्रॉन प्रोटॉन बनता है और इलेक्ट्रॉन (तथा प्रतिन्यूट्रिनो) निकलता है, इसलिए Z 1 बढ़ता है और A वही रहता है। γ क्षय में उत्तेजित नाभिक फोटॉन देता है, Z और A नहीं बदलते।",
  "t6":"क्षय नियतांक λ = 0.693 ÷ T = {lam} प्रति {u}; सक्रियता R = λN भी उसी अर्धायु से घटती है। औसत आयु τ = 1 ÷ λ = 1.44 T = {tau} {u}: एक नाभिक का औसत जीवनकाल, जो अर्धायु T = {T} {u} से अधिक है।",
  "q5":"एक रेडियोसक्रिय समस्थानिक की अर्धायु {T} {u} है। उसका क्षय नियतांक और औसत आयु ज्ञात कीजिए।",
  "q6":"नाभिक {X} से {a} ऐल्फा कण और {b} बीटा (β⁻) कण निकलते हैं। नए नाभिक की परमाणु संख्या Z और द्रव्यमान संख्या A ज्ञात कीजिए।",
  "s6":"हर α: Z − 2, A − 4; हर β⁻: Z + 1, A वही"
 },
 te:{
   "sw.mil":"{x} మిలియన్","sw.bil":"{x} బిలియన్","sw.ex_wood":"పాత కర్ర ముక్క వయసు ఎంత?","sw.ex_tracer":"ఆసుపత్రి స్కాన్ ఒక రేడియోధార్మిక ట్రేసర్ వాడుతుంది (శిక్షణ పొందిన సిబ్బంది మాత్రమే దాన్ని పట్టుకుంటారు).","sw.ex_smoke":"పొగ అలారంలో చిన్న మూసివున్న రేడియోధార్మిక మూలం ఉంటుంది (దాన్ని ఎప్పుడూ తెరవకు).","sw.ex_rock":"ఒక పాత రాతి వయసు ఎంత?","sw.start":"మనం {n0} {iso} పరమాణువులతో మొదలుపెడతాం. దాని <b>అర్ధ జీవిత కాలం</b> {t} {u}.","sw.idea":"రేడియోధార్మిక పరమాణువులు అస్థిరం: ఒక్కొక్కటిగా అవి <b>క్షయం</b> చెందుతాయి (వేరే పరమాణువుగా విడిపోతాయి). సగం పరమాణువులు క్షయం చెందడానికి పట్టే కాలమే అర్ధ జీవిత కాలం, పిజ్జాను సగానికి, ఆ తర్వాత మళ్లీ సగానికి కోసినట్టు.","sw.none":"ఇంకా సమయం గడవలేదు, కాబట్టి మొత్తం {n0} పరమాణువులూ అలాగే ఉన్నాయి.","sw.pass1":"గడిచిన కాలం: {n} అర్ధ జీవిత కాలం, అంటే {n} × {t} = <b>{tt} {u}</b>.","sw.passN":"గడిచిన కాలం: {n} అర్ధ జీవిత కాలాలు, అంటే {n} × {t} = <b>{tt} {u}</b>.","sw.universe":"ఇది విశ్వం ఉన్న కాలం (సుమారు 13.8 బిలియన్ సంవత్సరాలు) కంటే ఎక్కువ, కాబట్టి ఏ నిజమైన రాయీ అంత పాతది కాదు.","sw.halve1":"ఒకసారి సగం చేయి: {chain}{rest}","sw.halveN":"{k} సార్లు సగం చేయి: {chain}{rest}","sw.less":"ఒక అర్ధ జీవిత కాలం కంటే తక్కువ గడిచింది, కాబట్టి సగం కంటే తక్కువ క్షయం చెందాయి: {rest}","sw.part":"ప్రతి అర్ధ జీవిత కాలం మిగిలినదాన్ని సగం చేస్తుంది, అర్ధ జీవిత కాలంలో కొంత భాగం సగం చేయడంలో కొంత భాగంగా లెక్కకు వస్తుంది: {rest}","sw.left":"<b>{nl} పరమాణువులు మిగిలాయి</b> (మొదటిదానిలో {pc}%). {d} క్షయం చెందాయి.","sw.lt1":"ఒక పరమాణువు కంటే తక్కువ సాధ్యం కాదు: ఈపాటికి నమూనా మొత్తం క్షయం చెంది ఉండే అవకాశమే ఎక్కువ.","sw.avg":"(ఇది సగటు: నిజమైన పరమాణువులు పూర్తిగానే ఉంటాయి.)","sw.try":"ప్రయత్నించు: \"గడిచిన కాలం\" లాగి, గులాబీ చుక్క బంగారు వక్రం వెంట జారుతుండగా నారింజ చుక్కలు బూడిదగా మారడం చూడు.",
  "name":"రేడియోధార్మిక క్షయం, అర్ధ జీవిత కాలం",
  "fsub":"N₀ = మొదట కేంద్రకాలు, T = అర్ధ జీవిత కాలం, t = గడిచిన కాలం; ప్రతి అర్ధ జీవిత కాలంలో మిగిలిన కేంద్రకాల్లో సగం క్షయిస్తాయి",
  "idea":"ప్రతి అస్థిర కేంద్రకం యాదృచ్ఛికంగా క్షయిస్తుంది, కానీ పెద్ద సంఖ్య ఒక నియమాన్ని పాటిస్తుంది: ఒక అర్ధ జీవిత కాలం తర్వాత సగం, రెండింటి తర్వాత నాలుగో వంతు, మూడింటి తర్వాత ఎనిమిదో వంతు మిగులుతాయి. ఉష్ణం, పీడనం, రసాయన చర్యలు దీన్ని మార్చలేవు.",
  "p.iso":"ఐసోటోప్","p.N0":"మొదట కేంద్రకాలు N₀","p.n":"గడిచిన కాలం, అర్ధ జీవిత కాలాల్లో (t ÷ T)",
  "ex.wood":"🪵 పాత కలప కార్బన్ డేటింగ్","ex.tracer":"🏥 వైద్య ట్రేసర్","ex.smoke":"🚨 పొగ గుర్తింపు పరికరం (మూసిన మూలం)","ex.rock":"🪨 పాత శిలల వయస్సు",
  "iso.0":"కార్బన్-14","iso.1":"టెక్నీషియం-99m","iso.2":"అమెరీషియం-241","iso.3":"యురేనియం-238",
  "u.y":"సంవత్సరాలు","u.h":"గంటలు","u.d":"రోజులు","u.min":"నిమిషాలు",
  "v.iso":"ఐసోటోప్","v.T":"అర్ధ జీవిత కాలం T","v.D":"క్షయించినవి",
  "und.t":"t = {t} {u} → {n} అర్ధ జీవిత కాలాలు","und.p":"{p} % మిగిలింది → {n} అర్ధ జీవిత కాలాలు",
  "t1":"{t} {u} గడిచాయి: అంటే {T} {u} చొప్పున {n} అర్ధ జీవిత కాలాలు.",
  "t2":"N = {N0} × (½)^{n} = {N} కేంద్రకాలు మిగిలాయి (మొదటిదానిలో {pc} %).",
  "t3":"అడగండి: 3 అర్ధ జీవిత కాలాల ({t} {u}) తర్వాత ఎన్ని మిగులుతాయి? (ఎనిమిదో వంతు: {N}.)",
  "t4.wood":"బతికున్న చెట్లు కార్బన్-14 ను తీసుకుంటూనే ఉంటాయి; చెట్టు చనిపోయాక అది క్షయిస్తుంది మాత్రమే. మిగిలినది కొలిచి సుమారు 50,000 సంవత్సరాల వరకు కలప వయస్సు తెలుసుకోవచ్చు.",
  "t4.tracer":"తక్కువ అర్ధ జీవిత కాలాన్ని కావాలనే ఎంచుకుంటారు: స్కాన్ కొన్ని గంటలు పనిచేసి, తర్వాత మోతాదు త్వరగా తగ్గుతుంది. శిక్షణ పొందిన ఆసుపత్రి సిబ్బంది మాత్రమే వాడతారు.",
  "t4.smoke":"మూలం చాలా చిన్నది, పరికరంలో మూసి ఉంటుంది. 432 సంవత్సరాల అర్ధ జీవిత కాలం వల్ల అలారం జీవితకాలంలో ఇది దాదాపు మారదు. దీన్ని ఎప్పుడూ తెరవకండి.",
  "t4.rock":"యురేనియం-238 నెమ్మదిగా సీసంగా మారుతుంది. శిలలో యురేనియం, సీసం పోల్చి భూమి వయస్సు సుమారు 450 కోట్ల సంవత్సరాలని తెలుసుకున్నారు.",
  "c.left":"{N} కేంద్రకాలు మిగిలాయి","c.xax":"కాలం, అర్ధ జీవిత కాలాల్లో","c.T":"T = {T} {u}",
  "q1":"బోర్డుపై: {iso} {N0} కేంద్రకాలు (అర్ధ జీవిత కాలం {T} {u}). {t} {u} తర్వాత ఎన్ని మిగులుతాయి?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} అర్ధ జీవిత కాలాలు",
  "q2":"ఆసుపత్రి ట్రేసర్ అర్ధ జీవిత కాలం 6 గంటలు. రోగికి {A} యూనిట్ల మోతాదు ఇచ్చారు. {h} గంటల తర్వాత ఎంత మిగులుతుంది?",
  "s2a":"n = {h} ÷ 6 = {n} అర్ధ జీవిత కాలాలు",
  "a2":"{A} యూనిట్లు",
  "q3":"పాత కలపలో బతికున్న చెట్టులోని కార్బన్-14 లో {p} % ఉంది. దాని వయస్సు ఎంత (అర్ధ జీవిత కాలం 5730 సంవత్సరాలు)?",
  "s3a":"{p} % = (½)ⁿ, కాబట్టి n = {n} అర్ధ జీవిత కాలాలు",
  "a3":"సుమారు {t} సంవత్సరాలు",
  "q4":"ఒక నమూనా లెక్కింపు రేటు {t} రోజుల్లో నిమిషానికి {a} నుండి {b} కి తగ్గింది. దాని అర్ధ జీవిత కాలం ఎంత?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, కాబట్టి {k} అర్ధ జీవిత కాలాలు గడిచాయి",
  "a4":"T = {T} రోజులు",
  "v.k":"క్షయ రకం",
  "k.a":"ఆల్ఫా (α) క్షయం",
  "k.b":"బీటా (β⁻) క్షయం",
  "k.g":"గామా (γ) క్షయం",
  "t5":"{iso} లో {k} జరుగుతుంది: {eq}. α క్షయంలో కేంద్రకం ⁴He ను కోల్పోతుంది, కాబట్టి A 4, Z 2 తగ్గుతాయి. β⁻ క్షయంలో ఒక న్యూట్రాన్ ప్రోటాన్‌గా మారి ఎలక్ట్రాన్‌ను (ప్రతిన్యూట్రినోను) విడుదల చేస్తుంది, కాబట్టి Z 1 పెరుగుతుంది, A మారదు. γ క్షయంలో ఉత్తేజిత కేంద్రకం ఫోటాన్‌ను ఇస్తుంది; Z, A మారవు.",
  "t6":"క్షయ స్థిరాంకం λ = 0.693 ÷ T = {lam} ప్రతి {u}; క్రియాశీలత R = λN కూడా అదే అర్ధ జీవితకాలంతో తగ్గుతుంది. సగటు జీవితకాలం τ = 1 ÷ λ = 1.44 T = {tau} {u}: ఒక కేంద్రకం సగటున బతికే కాలం, అర్ధ జీవితకాలం T = {T} {u} కన్నా ఎక్కువ.",
  "q5":"ఒక రేడియోధార్మిక సమస్థానీయం అర్ధ జీవితకాలం {T} {u}. దాని క్షయ స్థిరాంకం, సగటు జీవితకాలం కనుక్కోండి.",
  "q6":"కేంద్రకం {X} నుంచి {a} ఆల్ఫా కణాలు, {b} బీటా (β⁻) కణాలు వెలువడతాయి. కొత్త కేంద్రకం పరమాణు సంఖ్య Z, ద్రవ్యరాశి సంఖ్య A కనుక్కోండి.",
  "s6":"ప్రతి α: Z − 2, A − 4; ప్రతి β⁻: Z + 1, A మారదు"
 },
 ta:{
   "sw.mil":"{x} மில்லியன்","sw.bil":"{x} பில்லியன்","sw.ex_wood":"பழைய மரத்துண்டின் வயது என்ன?","sw.ex_tracer":"மருத்துவமனை ஸ்கேன் ஒரு கதிரியக்கச் சுவடுப்பொருளைப் பயன்படுத்துகிறது (பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே அதைக் கையாள்வார்கள்).","sw.ex_smoke":"புகை எச்சரிக்கைக் கருவியில் ஒரு சிறிய மூடிய கதிரியக்க மூலம் உள்ளது (அதை ஒருபோதும் திறக்காதே).","sw.ex_rock":"ஒரு பழைய பாறையின் வயது என்ன?","sw.start":"நாம் {n0} {iso} அணுக்களுடன் தொடங்குகிறோம். அதன் <b>அரை ஆயுள்</b> {t} {u}.","sw.idea":"கதிரியக்க அணுக்கள் நிலையற்றவை: ஒவ்வொன்றாக அவை <b>சிதைகின்றன</b> (வேறு அணுவாக உடைகின்றன). பாதி அணுக்கள் சிதைய ஆகும் நேரமே அரை ஆயுள், பீட்சாவைப் பாதியாக, பிறகு மீண்டும் பாதியாக வெட்டுவது போல.","sw.none":"இன்னும் நேரம் கடக்கவில்லை, எனவே {n0} அணுக்களும் அப்படியே உள்ளன.","sw.pass1":"கடந்த நேரம்: {n} அரை ஆயுள், அதாவது {n} × {t} = <b>{tt} {u}</b>.","sw.passN":"கடந்த நேரம்: {n} அரை ஆயுள்கள், அதாவது {n} × {t} = <b>{tt} {u}</b>.","sw.universe":"இது பிரபஞ்சம் இருந்துவரும் காலத்தை (சுமார் 13.8 பில்லியன் ஆண்டுகள்) விட அதிகம், எனவே எந்த உண்மையான பாறையும் அவ்வளவு பழையது அல்ல.","sw.halve1":"ஒரு முறை பாதியாக்கு: {chain}{rest}","sw.halveN":"{k} முறை பாதியாக்கு: {chain}{rest}","sw.less":"ஒரு அரை ஆயுளுக்கும் குறைவாகவே கடந்துள்ளது, எனவே பாதிக்கும் குறைவானவையே சிதைந்துள்ளன: {rest}","sw.part":"ஒவ்வொரு அரை ஆயுளும் மீதியைப் பாதியாக்குகிறது, அரை ஆயுளின் ஒரு பகுதி பாதியாக்கலின் ஒரு பகுதியாகக் கணக்கிடப்படுகிறது: {rest}","sw.left":"<b>{nl} அணுக்கள் மீதம்</b> (தொடக்கத்தின் {pc}%). {d} சிதைந்துவிட்டன.","sw.lt1":"ஒரு அணுவுக்கும் குறைவு சாத்தியமில்லை: இதற்குள் மாதிரி முழுவதும் சிதைந்திருக்கவே வாய்ப்பு அதிகம்.","sw.avg":"(இது சராசரி: உண்மையான அணுக்கள் முழுமையாக மட்டுமே இருக்கும்.)","sw.try":"செய்து பார்: \"கடந்த காலம்\" நழுவியை இழுத்து, இளஞ்சிவப்புப் புள்ளி பொன்னிற வளைவில் இறங்கும்போது ஆரஞ்சுப் புள்ளிகள் சாம்பலாவதைப் பார்.",
  "name":"கதிரியக்கச் சிதைவும் அரை ஆயுளும்",
  "fsub":"N₀ = தொடக்கத்தில் உட்கருக்கள், T = அரை ஆயுள், t = கடந்த காலம்; ஒவ்வொரு அரை ஆயுளிலும் மீதமுள்ள உட்கருக்களில் பாதி சிதையும்",
  "idea":"ஒவ்வொரு நிலையற்ற உட்கருவும் தற்செயலாகச் சிதைகிறது, ஆனால் பெரும் எண்ணிக்கை ஒரு விதியைப் பின்பற்றுகிறது: ஒரு அரை ஆயுளுக்குப் பின் பாதி, இரண்டுக்குப் பின் கால் பங்கு, மூன்றுக்குப் பின் எட்டில் ஒரு பங்கு மீதம். வெப்பம், அழுத்தம், வேதிவினை அரை ஆயுளை மாற்றாது.",
  "p.iso":"ஐசோடோப்பு","p.N0":"தொடக்க உட்கருக்கள் N₀","p.n":"கடந்த காலம், அரை ஆயுள்களில் (t ÷ T)",
  "ex.wood":"🪵 பழைய மரத்தின் கார்பன் காலக்கணிப்பு","ex.tracer":"🏥 மருத்துவ ட்ரேசர்","ex.smoke":"🚨 புகை கண்டறிவி (மூடிய மூலம்)","ex.rock":"🪨 பழைய பாறைகளின் வயது",
  "iso.0":"கார்பன்-14","iso.1":"டெக்னீசியம்-99m","iso.2":"அமெரிசியம்-241","iso.3":"யுரேனியம்-238",
  "u.y":"ஆண்டுகள்","u.h":"மணி நேரம்","u.d":"நாட்கள்","u.min":"நிமிடங்கள்",
  "v.iso":"ஐசோடோப்பு","v.T":"அரை ஆயுள் T","v.D":"சிதைந்தவை",
  "und.t":"t = {t} {u} → {n} அரை ஆயுள்கள்","und.p":"{p} % மீதம் → {n} அரை ஆயுள்கள்",
  "t1":"{t} {u} கடந்துவிட்டன: அதாவது {T} {u} அளவிலான {n} அரை ஆயுள்கள்.",
  "t2":"N = {N0} × (½)^{n} = {N} உட்கருக்கள் மீதம் (தொடக்கத்தின் {pc} %).",
  "t3":"கேளுங்கள்: 3 அரை ஆயுள்களுக்குப் பின் ({t} {u}) எத்தனை மீதமிருக்கும்? (எட்டில் ஒன்று: {N}.)",
  "t4.wood":"உயிருள்ள மரங்கள் கார்பன்-14 ஐ எடுத்துக்கொண்டே இருக்கின்றன; மரம் இறந்தபின் அது சிதைவது மட்டுமே. மீதியை அளந்து சுமார் 50,000 ஆண்டுகள் வரை மரத்தின் வயதைக் காணலாம்.",
  "t4.tracer":"குறுகிய அரை ஆயுள் வேண்டுமென்றே தேர்ந்தெடுக்கப்படுகிறது: ஸ்கேன் சில மணி நேரம் வேலை செய்து, பிறகு அளவு விரைவில் குறையும். பயிற்சி பெற்ற மருத்துவமனைப் பணியாளர்கள் மட்டுமே பயன்படுத்துவர்.",
  "t4.smoke":"மூலம் மிகச் சிறியது, கருவிக்குள் மூடப்பட்டுள்ளது. 432 ஆண்டு அரை ஆயுளால் அலாரத்தின் வாழ்நாளில் இது அரிதாகவே மாறும். அதை ஒருபோதும் திறக்காதீர்கள்.",
  "t4.rock":"யுரேனியம்-238 மெதுவாக ஈயமாக மாறுகிறது. பாறையில் யுரேனியமும் ஈயமும் ஒப்பிட்டு பூமியின் வயது சுமார் 450 கோடி ஆண்டுகள் எனக் கண்டனர்.",
  "c.left":"{N} உட்கருக்கள் மீதம்","c.xax":"காலம், அரை ஆயுள்களில்","c.T":"T = {T} {u}",
  "q1":"பலகையில்: {iso} இன் {N0} உட்கருக்கள் (அரை ஆயுள் {T} {u}). {t} {u} பிறகு எத்தனை மீதமிருக்கும்?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} அரை ஆயுள்கள்",
  "q2":"ஒரு மருத்துவமனை ட்ரேசரின் அரை ஆயுள் 6 மணி நேரம். நோயாளிக்கு {A} அலகு அளவு கொடுக்கப்பட்டது. {h} மணி நேரம் பிறகு எவ்வளவு மீதமிருக்கும்?",
  "s2a":"n = {h} ÷ 6 = {n} அரை ஆயுள்கள்",
  "a2":"{A} அலகுகள்",
  "q3":"பழைய மரத்தில் உயிருள்ள மரத்தின் கார்பன்-14 இல் {p} % உள்ளது. அதன் வயது என்ன (அரை ஆயுள் 5730 ஆண்டுகள்)?",
  "s3a":"{p} % = (½)ⁿ, எனவே n = {n} அரை ஆயுள்கள்",
  "a3":"சுமார் {t} ஆண்டுகள்",
  "q4":"ஒரு மாதிரியின் எண்ணிக்கை வீதம் {t} நாட்களில் நிமிடத்துக்கு {a} இலிருந்து {b} ஆகக் குறைகிறது. அதன் அரை ஆயுள் என்ன?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, எனவே {k} அரை ஆயுள்கள் கடந்தன",
  "a4":"T = {T} நாட்கள்",
  "v.k":"சிதைவு வகை",
  "k.a":"ஆல்பா (α) சிதைவு",
  "k.b":"பீட்டா (β⁻) சிதைவு",
  "k.g":"காமா (γ) சிதைவு",
  "t5":"{iso} இல் {k} நிகழ்கிறது: {eq}. α சிதைவில் அணுக்கரு ⁴He ஐ இழப்பதால் A 4 உம் Z 2 உம் குறைகின்றன. β⁻ சிதைவில் ஒரு நியூட்ரான் புரோட்டானாகி எலக்ட்ரானை (எதிர் நியூட்ரினோவுடன்) வெளியிடுவதால் Z 1 கூடுகிறது, A மாறாது. γ சிதைவில் கிளர்வுற்ற அணுக்கரு ஃபோட்டானை வெளியிடுகிறது; Z, A மாறாது.",
  "t6":"சிதைவு மாறிலி λ = 0.693 ÷ T = {lam} ஒவ்வொரு {u} க்கும்; செயல்பாடு R = λN அதே அரை ஆயுளுடன் குறைகிறது. சராசரி ஆயுள் τ = 1 ÷ λ = 1.44 T = {tau} {u}: ஒரு அணுக்கரு சராசரியாக நிலைக்கும் காலம், அரை ஆயுள் T = {T} {u} ஐவிட நீளமானது.",
  "q5":"ஒரு கதிரியக்க ஐசோடோப்பின் அரை ஆயுள் {T} {u}. அதன் சிதைவு மாறிலியையும் சராசரி ஆயுளையும் காண்க.",
  "q6":"அணுக்கரு {X} இலிருந்து {a} ஆல்பா துகள்களும் {b} பீட்டா (β⁻) துகள்களும் வெளிவருகின்றன. புதிய அணுக்கருவின் அணு எண் Z, நிறை எண் A காண்க.",
  "s6":"ஒவ்வொரு α: Z − 2, A − 4; ஒவ்வொரு β⁻: Z + 1, A மாறாது"
 },
 kn:{
   "sw.mil":"{x} ಮಿಲಿಯನ್","sw.bil":"{x} ಬಿಲಿಯನ್","sw.ex_wood":"ಹಳೆಯ ಮರದ ತುಂಡಿನ ವಯಸ್ಸು ಎಷ್ಟು?","sw.ex_tracer":"ಆಸ್ಪತ್ರೆಯ ಸ್ಕ್ಯಾನ್ ಒಂದು ವಿಕಿರಣಶೀಲ ಟ್ರೇಸರ್ ಬಳಸುತ್ತದೆ (ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ).","sw.ex_smoke":"ಹೊಗೆ ಅಲಾರಂನಲ್ಲಿ ಒಂದು ಸಣ್ಣ ಮುಚ್ಚಿದ ವಿಕಿರಣಶೀಲ ಮೂಲ ಇದೆ (ಅದನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡ).","sw.ex_rock":"ಒಂದು ಹಳೆಯ ಬಂಡೆಯ ವಯಸ್ಸು ಎಷ್ಟು?","sw.start":"ನಾವು {n0} {iso} ಪರಮಾಣುಗಳೊಂದಿಗೆ ಶುರುಮಾಡುತ್ತೇವೆ. ಅದರ <b>ಅರ್ಧಾಯು</b> {t} {u}.","sw.idea":"ವಿಕಿರಣಶೀಲ ಪರಮಾಣುಗಳು ಅಸ್ಥಿರ: ಒಂದೊಂದಾಗಿ ಅವು <b>ಕ್ಷಯಿಸುತ್ತವೆ</b> (ಬೇರೆ ಪರಮಾಣುವಾಗಿ ಒಡೆಯುತ್ತವೆ). ಅರ್ಧದಷ್ಟು ಪರಮಾಣುಗಳು ಕ್ಷಯಿಸಲು ಬೇಕಾದ ಸಮಯವೇ ಅರ್ಧಾಯು, ಪಿಜ್ಜಾವನ್ನು ಅರ್ಧ, ನಂತರ ಮತ್ತೆ ಅರ್ಧ ಕತ್ತರಿಸಿದಂತೆ.","sw.none":"ಇನ್ನೂ ಸಮಯ ಕಳೆದಿಲ್ಲ, ಆದ್ದರಿಂದ ಎಲ್ಲ {n0} ಪರಮಾಣುಗಳೂ ಹಾಗೆಯೇ ಇವೆ.","sw.pass1":"ಕಳೆದ ಸಮಯ: {n} ಅರ್ಧಾಯು, ಅಂದರೆ {n} × {t} = <b>{tt} {u}</b>.","sw.passN":"ಕಳೆದ ಸಮಯ: {n} ಅರ್ಧಾಯುಗಳು, ಅಂದರೆ {n} × {t} = <b>{tt} {u}</b>.","sw.universe":"ಇದು ವಿಶ್ವ ಇರುವ ಕಾಲಕ್ಕಿಂತ (ಸುಮಾರು 13.8 ಬಿಲಿಯನ್ ವರ್ಷ) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಯಾವ ನಿಜವಾದ ಬಂಡೆಯೂ ಅಷ್ಟು ಹಳೆಯದಲ್ಲ.","sw.halve1":"ಒಮ್ಮೆ ಅರ್ಧ ಮಾಡು: {chain}{rest}","sw.halveN":"{k} ಬಾರಿ ಅರ್ಧ ಮಾಡು: {chain}{rest}","sw.less":"ಒಂದು ಅರ್ಧಾಯುಗಿಂತ ಕಡಿಮೆ ಕಳೆದಿದೆ, ಆದ್ದರಿಂದ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಕ್ಷಯಿಸಿವೆ: {rest}","sw.part":"ಪ್ರತಿ ಅರ್ಧಾಯು ಉಳಿದದ್ದನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ, ಅರ್ಧಾಯುವಿನ ಒಂದು ಭಾಗ ಅರ್ಧ ಮಾಡುವುದರ ಒಂದು ಭಾಗವಾಗಿ ಎಣಿಕೆಯಾಗುತ್ತದೆ: {rest}","sw.left":"<b>{nl} ಪರಮಾಣುಗಳು ಉಳಿದಿವೆ</b> (ಆರಂಭದ {pc}%). {d} ಕ್ಷಯಿಸಿವೆ.","sw.lt1":"ಒಂದು ಪರಮಾಣುವಿಗಿಂತ ಕಡಿಮೆ ಸಾಧ್ಯವಿಲ್ಲ: ಈ ವೇಳೆಗೆ ಮಾದರಿ ಪೂರ್ತಿ ಕ್ಷಯಿಸಿರುವ ಸಾಧ್ಯತೆಯೇ ಹೆಚ್ಚು.","sw.avg":"(ಇದು ಸರಾಸರಿ: ನಿಜವಾದ ಪರಮಾಣುಗಳು ಪೂರ್ಣವಾಗಿ ಮಾತ್ರ ಇರುತ್ತವೆ.)","sw.try":"ಮಾಡಿ ನೋಡು: \"ಕಳೆದ ಕಾಲ\" ಸ್ಲೈಡರ್ ಎಳೆದು, ಗುಲಾಬಿ ಚುಕ್ಕೆ ಚಿನ್ನದ ವಕ್ರದ ಮೇಲೆ ಜಾರುವಾಗ ಕಿತ್ತಳೆ ಚುಕ್ಕೆಗಳು ಬೂದು ಆಗುವುದನ್ನು ನೋಡು.",
  "name":"ವಿಕಿರಣಶೀಲ ಕ್ಷಯ ಮತ್ತು ಅರ್ಧಾಯು",
  "fsub":"N₀ = ಆರಂಭದ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು, T = ಅರ್ಧಾಯು, t = ಕಳೆದ ಕಾಲ; ಪ್ರತಿ ಅರ್ಧಾಯುವಿನಲ್ಲಿ ಉಳಿದ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳಲ್ಲಿ ಅರ್ಧ ಕ್ಷಯಿಸುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ಅಸ್ಥಿರ ನ್ಯೂಕ್ಲಿಯಸ್ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಕ್ಷಯಿಸುತ್ತದೆ, ಆದರೆ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ: ಒಂದು ಅರ್ಧಾಯುವಿನ ನಂತರ ಅರ್ಧ, ಎರಡರ ನಂತರ ಕಾಲು ಭಾಗ, ಮೂರರ ನಂತರ ಎಂಟನೇ ಒಂದು ಭಾಗ ಉಳಿಯುತ್ತದೆ. ಶಾಖ, ಒತ್ತಡ, ರಾಸಾಯನಿಕ ಕ್ರಿಯೆ ಅರ್ಧಾಯುವನ್ನು ಬದಲಿಸಲಾರವು.",
  "p.iso":"ಸಮಸ್ಥಾನಿ","p.N0":"ಆರಂಭದ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು N₀","p.n":"ಕಳೆದ ಕಾಲ, ಅರ್ಧಾಯುಗಳಲ್ಲಿ (t ÷ T)",
  "ex.wood":"🪵 ಹಳೆಯ ಮರದ ಕಾರ್ಬನ್ ಕಾಲನಿರ್ಣಯ","ex.tracer":"🏥 ವೈದ್ಯಕೀಯ ಟ್ರೇಸರ್","ex.smoke":"🚨 ಹೊಗೆ ಪತ್ತೆಕಾರಕ (ಮುಚ್ಚಿದ ಮೂಲ)","ex.rock":"🪨 ಹಳೆಯ ಬಂಡೆಗಳ ವಯಸ್ಸು",
  "iso.0":"ಕಾರ್ಬನ್-14","iso.1":"ಟೆಕ್ನೀಷಿಯಂ-99m","iso.2":"ಅಮೆರಿಷಿಯಂ-241","iso.3":"ಯುರೇನಿಯಂ-238",
  "u.y":"ವರ್ಷಗಳು","u.h":"ಗಂಟೆಗಳು","u.d":"ದಿನಗಳು","u.min":"ನಿಮಿಷಗಳು",
  "v.iso":"ಸಮಸ್ಥಾನಿ","v.T":"ಅರ್ಧಾಯು T","v.D":"ಕ್ಷಯಿಸಿದವು",
  "und.t":"t = {t} {u} → {n} ಅರ್ಧಾಯುಗಳು","und.p":"{p} % ಉಳಿದಿದೆ → {n} ಅರ್ಧಾಯುಗಳು",
  "t1":"{t} {u} ಕಳೆದಿವೆ: ಅಂದರೆ {T} {u} ನ {n} ಅರ್ಧಾಯುಗಳು.",
  "t2":"N = {N0} × (½)^{n} = {N} ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು ಉಳಿದಿವೆ (ಆರಂಭದ {pc} %).",
  "t3":"ಕೇಳಿ: 3 ಅರ್ಧಾಯುಗಳ ({t} {u}) ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ? (ಎಂಟನೇ ಒಂದು ಭಾಗ: {N}.)",
  "t4.wood":"ಜೀವಂತ ಮರಗಳು ಕಾರ್ಬನ್-14 ಅನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತಲೇ ಇರುತ್ತವೆ; ಮರ ಸತ್ತ ನಂತರ ಅದು ಕ್ಷಯಿಸುತ್ತದೆ ಮಾತ್ರ. ಉಳಿದದ್ದನ್ನು ಅಳೆದು ಸುಮಾರು 50,000 ವರ್ಷಗಳವರೆಗಿನ ಮರದ ವಯಸ್ಸು ತಿಳಿಯಬಹುದು.",
  "t4.tracer":"ಕಡಿಮೆ ಅರ್ಧಾಯುವನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಆರಿಸಲಾಗುತ್ತದೆ: ಸ್ಕ್ಯಾನ್ ಕೆಲವು ಗಂಟೆ ಕೆಲಸ ಮಾಡಿ, ನಂತರ ಪ್ರಮಾಣ ಬೇಗ ಇಳಿಯುತ್ತದೆ. ತರಬೇತಿ ಪಡೆದ ಆಸ್ಪತ್ರೆ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ.",
  "t4.smoke":"ಮೂಲ ತುಂಬಾ ಚಿಕ್ಕದು ಮತ್ತು ಪತ್ತೆಕಾರಕದೊಳಗೆ ಮುಚ್ಚಿದೆ. 432 ವರ್ಷದ ಅರ್ಧಾಯುವಿನಿಂದ ಅಲಾರಂನ ಜೀವಿತಾವಧಿಯಲ್ಲಿ ಇದು ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ. ಅದನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ.",
  "t4.rock":"ಯುರೇನಿಯಂ-238 ನಿಧಾನವಾಗಿ ಸೀಸವಾಗುತ್ತದೆ. ಬಂಡೆಯಲ್ಲಿ ಯುರೇನಿಯಂ ಮತ್ತು ಸೀಸ ಹೋಲಿಸಿ ಭೂಮಿಯ ವಯಸ್ಸು ಸುಮಾರು 450 ಕೋಟಿ ವರ್ಷ ಎಂದು ಕಂಡುಕೊಂಡರು.",
  "c.left":"{N} ನ್ಯೂಕ್ಲಿಯಸ್ ಉಳಿದಿವೆ","c.xax":"ಕಾಲ, ಅರ್ಧಾಯುಗಳಲ್ಲಿ","c.T":"T = {T} {u}",
  "q1":"ಫಲಕದಲ್ಲಿ: {iso} ನ {N0} ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು (ಅರ್ಧಾಯು {T} {u}). {t} {u} ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?",
  "s1a":"n = t ÷ T = {t} ÷ {T} = {n} ಅರ್ಧಾಯುಗಳು",
  "q2":"ಆಸ್ಪತ್ರೆಯ ಒಂದು ಟ್ರೇಸರ್‌ನ ಅರ್ಧಾಯು 6 ಗಂಟೆ. ರೋಗಿಗೆ {A} ಘಟಕಗಳ ಪ್ರಮಾಣ ನೀಡಲಾಗಿದೆ. {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?",
  "s2a":"n = {h} ÷ 6 = {n} ಅರ್ಧಾಯುಗಳು",
  "a2":"{A} ಘಟಕಗಳು",
  "q3":"ಹಳೆಯ ಮರದಲ್ಲಿ ಜೀವಂತ ಮರದ ಕಾರ್ಬನ್-14 ನ {p} % ಇದೆ. ಅದರ ವಯಸ್ಸು ಎಷ್ಟು (ಅರ್ಧಾಯು 5730 ವರ್ಷ)?",
  "s3a":"{p} % = (½)ⁿ, ಆದ್ದರಿಂದ n = {n} ಅರ್ಧಾಯುಗಳು",
  "a3":"ಸುಮಾರು {t} ವರ್ಷಗಳು",
  "q4":"ಒಂದು ಮಾದರಿಯ ಎಣಿಕೆ ದರ {t} ದಿನಗಳಲ್ಲಿ ನಿಮಿಷಕ್ಕೆ {a} ರಿಂದ {b} ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ. ಅದರ ಅರ್ಧಾಯು ಎಷ್ಟು?",
  "s4a":"{a} ÷ {b} = {f} = 2^{k}, ಆದ್ದರಿಂದ {k} ಅರ್ಧಾಯುಗಳು ಕಳೆದಿವೆ",
  "a4":"T = {T} ದಿನಗಳು",
  "v.k":"ಕ್ಷಯದ ಬಗೆ",
  "k.a":"ಆಲ್ಫಾ (α) ಕ್ಷಯ",
  "k.b":"ಬೀಟಾ (β⁻) ಕ್ಷಯ",
  "k.g":"ಗಾಮಾ (γ) ಕ್ಷಯ",
  "t5":"{iso} ನಲ್ಲಿ {k} ನಡೆಯುತ್ತದೆ: {eq}. α ಕ್ಷಯದಲ್ಲಿ ಬೀಜಕೇಂದ್ರ ⁴He ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ A 4 ಮತ್ತು Z 2 ಕಡಿಮೆಯಾಗುತ್ತವೆ. β⁻ ಕ್ಷಯದಲ್ಲಿ ಒಂದು ನ್ಯೂಟ್ರಾನ್ ಪ್ರೋಟಾನ್ ಆಗಿ ಎಲೆಕ್ಟ್ರಾನ್ (ಮತ್ತು ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ) ಹೊರಸೂಸುತ್ತದೆ, ಆದ್ದರಿಂದ Z 1 ಹೆಚ್ಚುತ್ತದೆ, A ಬದಲಾಗದು. γ ಕ್ಷಯದಲ್ಲಿ ಉದ್ರಿಕ್ತ ಬೀಜಕೇಂದ್ರ ಫೋಟಾನ್ ನೀಡುತ್ತದೆ; Z ಮತ್ತು A ಬದಲಾಗವು.",
  "t6":"ಕ್ಷಯ ಸ್ಥಿರಾಂಕ λ = 0.693 ÷ T = {lam} ಪ್ರತಿ {u}; ಚಟುವಟಿಕೆ R = λN ಕೂಡ ಅದೇ ಅರ್ಧಾಯುಷ್ಯದಲ್ಲಿ ಇಳಿಯುತ್ತದೆ. ಸರಾಸರಿ ಆಯುಷ್ಯ τ = 1 ÷ λ = 1.44 T = {tau} {u}: ಒಂದು ಬೀಜಕೇಂದ್ರ ಸರಾಸರಿ ಉಳಿಯುವ ಕಾಲ, ಅರ್ಧಾಯುಷ್ಯ T = {T} {u} ಗಿಂತ ಹೆಚ್ಚು.",
  "q5":"ಒಂದು ವಿಕಿರಣಶೀಲ ಸಮಸ್ಥಾನಿಯ ಅರ್ಧಾಯುಷ್ಯ {T} {u}. ಅದರ ಕ್ಷಯ ಸ್ಥಿರಾಂಕ ಮತ್ತು ಸರಾಸರಿ ಆಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಬೀಜಕೇಂದ್ರ {X} ನಿಂದ {a} ಆಲ್ಫಾ ಕಣಗಳು ಮತ್ತು {b} ಬೀಟಾ (β⁻) ಕಣಗಳು ಹೊರಬರುತ್ತವೆ. ಹೊಸ ಬೀಜಕೇಂದ್ರದ ಪರಮಾಣು ಸಂಖ್ಯೆ Z ಮತ್ತು ರಾಶಿ ಸಂಖ್ಯೆ A ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"ಪ್ರತಿ α: Z − 2, A − 4; ಪ್ರತಿ β⁻: Z + 1, A ಬದಲಾಗದು"
 }
},
kw:{
  en:{law:["alpha decay","beta decay","gamma decay","mean life","decay constant","half-life","half life","half-lives","radioactive decay","radioactive","radioactivity","decay"],
    ex:{wood:["old wood","wood","charcoal","wooden"],tracer:["medical tracer","tracer","technetium","scan"],smoke:["smoke detector","smoke alarm","americium"],rock:["rock","uranium","age of the earth"]},
    param:{n:["time"],N0:["nuclei"]},
    carbon:["wood","charcoal","carbon"],tracer:["tracer","technetium","tc-99"],smoke:["smoke","americium","am-241"],uranium:["uranium","rock","u-238"],
    hlT:["half-life","half life"],hl:["half-li","half li"],ty:["year","yr"],td:["day"],th:["hour","hr","h "],tmin:["min"],nuc:["nuclei","atoms","counts"],rb:[]},
  es:{law:["desintegración alfa","desintegración beta","desintegración gamma","constante de desintegración","vida media","semivida","desintegración radiactiva","radiactiva","radiactividad"],
    ex:{wood:["madera antigua","madera","carbón vegetal"],tracer:["trazador médico","trazador","tecnecio"],smoke:["detector de humo","alarma de humo","americio"],rock:["roca","uranio","edad de la tierra"]},
    param:{n:["tiempo"],N0:["núcleos"]},
    carbon:["madera","carbón","carbono"],tracer:["trazador","tecnecio"],smoke:["humo","americio"],uranium:["uranio","roca"],
    hlT:["vida media","semivida"],hl:["vidas medias","semividas"],ty:["año"],td:["día"],th:["hora"],tmin:["minuto"],nuc:["núcleos","átomos","cuentas"],rb:["vida media","semivida"]},
  hi:{law:["ऐल्फा क्षय","बीटा क्षय","गामा क्षय","औसत आयु","क्षय नियतांक","अर्ध-आयु","अर्धायु","अर्ध आयु","रेडियोधर्मी","रेडियोधर्मिता","क्षय"],
    ex:{wood:["पुरानी लकड़ी","लकड़ी","कोयला"],tracer:["चिकित्सा ट्रेसर","ट्रेसर","टेक्नीशियम"],smoke:["धुआँ संसूचक","धुआं संसूचक","स्मोक डिटेक्टर","अमेरिशियम"],rock:["चट्टान","यूरेनियम"]},
    param:{n:["समय"],N0:["नाभिक"]},
    carbon:["लकड़ी","कोयला"],tracer:["ट्रेसर","टेक्नीशियम"],smoke:["धुआँ","धुआं","अमेरिशियम"],uranium:["यूरेनियम","चट्टान"],
    hlT:["अर्ध-आयु","अर्धायु","अर्ध आयु"],hl:["अर्ध-आयु","अर्धायु"],ty:["वर्ष","साल"],td:["दिन"],th:["घंटे","घंटा"],tmin:["मिनट"],nuc:["नाभिक","परमाणु"],rb:["अर्ध-आयु","अर्धायु","अर्ध आयु","रेडियोधर्मी"]},
  te:{law:["ఆల్ఫా క్షయ","బీటా క్షయ","గామా క్షయ","సగటు జీవితకాల","క్షయ స్థిరాంక","అర్ధ జీవిత కాలం","అర్ధాయువు","రేడియోధార్మిక"],
    ex:{wood:["పాత కలప","కలప","బొగ్గు"],tracer:["వైద్య ట్రేసర్","ట్రేసర్","టెక్నీషియం"],smoke:["పొగ గుర్తింపు","స్మోక్ డిటెక్టర్","అమెరీషియం"],rock:["శిల","యురేనియం"]},
    param:{n:["కాలం"],N0:["కేంద్రకాలు"]},
    carbon:["కలప","బొగ్గు"],tracer:["ట్రేసర్","టెక్నీషియం"],smoke:["పొగ","అమెరీషియం"],uranium:["యురేనియం","శిల"],
    hlT:["అర్ధ జీవిత","అర్ధాయువు"],hl:["అర్ధ జీవిత"],ty:["సంవత్సర","ఏళ్ల"],td:["రోజు","రోజుల"],th:["గంట"],tmin:["నిమిష"],nuc:["కేంద్రకాలు","పరమాణువులు"],rb:["అర్ధ జీవిత","అర్ధాయువు","రేడియోధార్మిక"]},
  ta:{law:["ஆல்பா சிதைவு","பீட்டா சிதைவு","காமா சிதைவு","சராசரி ஆயுள்","சிதைவு மாறிலி","அரை ஆயுள்","அரைஆயுள்","கதிரியக்க","சிதைவு"],
    ex:{wood:["பழைய மரம்","மரம்","கரி"],tracer:["மருத்துவ ட்ரேசர்","ட்ரேசர்","டெக்னீசியம்"],smoke:["புகை கண்டறிவி","புகை அலாரம்","அமெரிசியம்"],rock:["பாறை","யுரேனியம்"]},
    param:{n:["காலம்"],N0:["உட்கருக்கள்"]},
    carbon:["மரம்","கரி"],tracer:["ட்ரேசர்","டெக்னீசியம்"],smoke:["புகை","அமெரிசியம்"],uranium:["யுரேனியம்","பாறை"],
    hlT:["அரை ஆயுள்"],hl:["அரை ஆயுள்"],ty:["ஆண்டு","வருட"],td:["நாள்","நாட்கள்"],th:["மணி"],tmin:["நிமிட"],nuc:["உட்கருக்கள்","அணுக்கள்"],rb:["அரை ஆயுள்","கதிரியக்க"]},
  kn:{law:["ಆಲ್ಫಾ ಕ್ಷಯ","ಬೀಟಾ ಕ್ಷಯ","ಗಾಮಾ ಕ್ಷಯ","ಸರಾಸರಿ ಆಯುಷ್ಯ","ಕ್ಷಯ ಸ್ಥಿರಾಂಕ","ಅರ್ಧಾಯು","ಅರ್ಧ ಆಯು","ವಿಕಿರಣಶೀಲ","ಕ್ಷಯ"],
    ex:{wood:["ಹಳೆಯ ಮರ","ಮರದ","ಇದ್ದಿಲು"],tracer:["ವೈದ್ಯಕೀಯ ಟ್ರೇಸರ್","ಟ್ರೇಸರ್","ಟೆಕ್ನೀಷಿಯಂ"],smoke:["ಹೊಗೆ ಪತ್ತೆ","ಸ್ಮೋಕ್ ಡಿಟೆಕ್ಟರ್","ಅಮೆರಿಷಿಯಂ"],rock:["ಬಂಡೆ","ಯುರೇನಿಯಂ"]},
    param:{n:["ಕಾಲ"],N0:["ನ್ಯೂಕ್ಲಿಯಸ್"]},
    carbon:["ಮರ","ಇದ್ದಿಲು"],tracer:["ಟ್ರೇಸರ್","ಟೆಕ್ನೀಷಿಯಂ"],smoke:["ಹೊಗೆ","ಅಮೆರಿಷಿಯಂ"],uranium:["ಯುರೇನಿಯಂ","ಬಂಡೆ"],
    hlT:["ಅರ್ಧಾಯು"],hl:["ಅರ್ಧಾಯು"],ty:["ವರ್ಷ"],td:["ದಿನ"],th:["ಗಂಟೆ"],tmin:["ನಿಮಿಷ"],nuc:["ನ್ಯೂಕ್ಲಿಯಸ್","ಪರಮಾಣು"],rb:["ಅರ್ಧಾಯು","ವಿಕಿರಣಶೀಲ"]}
}
});
})(window.TB);
