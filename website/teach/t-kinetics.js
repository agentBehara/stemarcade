// Rate Laws & Order of Reaction — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='kinetics', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.k1'),tx('gb.k2')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ if(pick([0,1])){ const k=pick([0.01,0.02,0.05,0.1]); return {q:tx('gb.kq1',{k}),steps:[tx('gb.ks1'),'t½ = 0.693 ÷ '+k+' = '+fmt(0.693/k,1)],ans:tx('gb.ka1',{k,h:fmt(0.693/k,1)})}; }
  const s=pick([['A + B → C','C + B → D','A','B','C'],['A + A → C','C + B → D','A','A','C'],['A → C','C + B → D','A','','C']]);
  return {q:tx('gb.kq2',{s1:s[0],s2:s[1]}),steps:[tx('gb.ks2'),tx('gb.ks3',{c:s[4]})],ans:'rate = k['+s[2]+']'+(s[3]==='A'?'²':s[3]?'['+s[3]+']':'')+' · '+tx('gb.ka2',{c:s[4]})}; })()]; }
const ORD=['0','1','2'], LN2=Math.LN2, TMAX=60;
const At=(o,A0,k,t)=>o===0?Math.max(0,A0-k*t):o===1?A0*Math.exp(-k*t):A0/(1+A0*k*t);
const half=(o,A0,k)=>o===0?A0/(2*k):o===1?LN2/k:1/(k*A0);
function calc(p){ const o=ORD.includes(String(p.o))?+p.o:1, A0=clamp(+p.A0||1,0.1,2), k=clamp(+p.k||0.1,0.001,1), t=clamp(+p.t||0,0,TMAX);
  const A=At(o,A0,k,t), rate=A>0?k*Math.pow(A,o):0, h=half(o,A0,k);
  return {o,A0,k,t,A,rate,h,f:A/A0,te:o===0?A0/k:Infinity,avg:t>0?(A0-A)/t:rate}; }
const ku=(o,u)=>o===0?'M/'+u:o===1?'1/'+u:'1/(M·'+u+')';
TB.topic({
id:ID, subj:'chem', ord:45, short:"r = k[A]ⁿ",
hint:[],
route:[{re:'rate law|rate equation|rate constant|order of (the )?reaction|reaction order|zero[- ]?(th )?order|first[- ]order|second[- ]order|integrated rate|ley de velocidad|constante de velocidad|orden de (la )?reacci[oó]n|orden cero|primer orden|segundo orden|cin[eé]tica', kw:'ki', s:16}],   // beats Rate of Reaction (milk) and Half-life (radioactive)
formula:'r = k[A]ⁿ · n = 0: [A] = [A]₀ − kt · n = 1: [A] = [A]₀e<sup>−kt</sup> · n = 2: 1/[A] = 1/[A]₀ + kt',
params:{ o:{l:'p.o',choice:ORD}, A0:{l:'p.A0',u:'M',min:0.1,max:2,step:0.01}, k:{l:'p.k',u:'',min:0.001,max:1,step:0.001}, t:{l:'p.t',u:'',min:0,max:TMAX,step:0.5} },
examples:[
  {id:'medicine',set:{o:'1',A0:1,k:0.173,t:12},tu:'h',ic:'💊'},
  {id:'milk',set:{o:'1',A0:1,k:0.05,t:24},tu:'h',ic:'🥛'},
  {id:'peroxide',set:{o:'0',A0:1,k:0.04,t:10},tu:'min',ic:'🧪'},
  {id:'radio',set:{o:'1',A0:1,k:0.087,t:24},tu:'d',ic:'☢️'},
  {id:'jam',set:{o:'1',A0:0.5,k:0.03,t:30},tu:'min',ic:'🍯'}
],
calc,
vals(p,r,ex){ const u=tx('tu.'+(ex.tu||'min')); return [[tx('p.o'),String(r.o)],['[A]₀',fmt(r.A0)+' M'],['k',fmt(r.k,3)+' '+ku(r.o,u)],[tx('p.t'),fmt(r.t)+' '+u],
  ['[A]',fmt(r.A,3)+' M'],[tx('v.left'),fmt(100*r.f,1)+' %'],[tx('v.rate'),fmt(r.rate,4)+' M/'+u],['t½',fmt(r.h)+' '+u],[tx('v.avg'),fmt(r.avg,4)+' M/'+u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], u=tx('tu.'+(ex.tu||'min')), S=(k,v)=>tx('sw.'+k,v), tu=['h','min','d'].includes(ex.tu||'min')?(ex.tu||'min'):'min', uw=S('uw.'+tu), N=t=>+String(t).replace(/,/g,''), o=r.o;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and units are filled in with {placeholders}.
  const st=['medicine','milk','peroxide','radio','jam'].includes(ex.id)?S('st.'+ex.id):'';
  const v={A0:fmt(r.A0),t:fmt(r.t),uw,u1:S('u1.'+tu),k:fmt(r.k,3),te:fmt(r.te),A:fmt(r.A,3),f:fmt(100*r.f,1),h:fmt(r.h),n:fmt(r.t/r.h,1)};
  out.push(st+' '+S('start',v));
  out.push(S(o===0?'o0':o===1?'o1':'o2'));
  if(r.t<=0) out.push(S('t0'));
  else if(o===0) out.push(r.A<=0?S('z0out',v):S('z0',Object.assign({eq:Math.abs(r.A0-r.k*r.t-N(fmt(r.A,3)))<1e-9?'=':'≈'},v)));
  else if(o===1) out.push(S('f1',Object.assign({eq:Math.abs(0.693/N(fmt(r.k,3))-N(fmt(r.h)))<1e-9?'=':'≈'},v)));
  else out.push(S('s2',Object.assign({eq:Math.abs(r.h-N(fmt(r.h)))<1e-9?'=':'≈'},v)));
  if(ex.id==='medicine') out.push(S('safeMed'));
  if(ex.id==='peroxide') out.push(S('safePer'));
  if(ex.id==='jam') out.push(S('safeJam'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const u=tx('tu.'+(ex.tu||'min'));
  const t2=r.o===0?tx('t2o0',{k:fmt(r.k,3),u,te:fmt(r.te)}):r.o===1?tx('t2o1',{u,h:fmt(r.h)}):tx('t2o2',{u,h:fmt(r.h)});
  return [tx('t1',{o:r.o,t:fmt(r.t),u,A:fmt(r.A,3),f:fmt(100*r.f,1),A0:fmt(r.A0)}),t2,tx('t3'),tx('t4.'+ex.id),
    tx('t5',{t:fmt(r.t),u,avg:fmt(r.avg,4),inst:fmt(r.rate,4),A0:fmt(r.A0),A:fmt(r.A,3)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/3,0,1), gg=g*g*(3-2*g), u=tx('tu.'+(ex.tu||'min')), tn=r.t*gg;
  c.fillStyle=THEME.panel; rr(c,16,16,584,372,14); c.fill(); rr(c,616,16,328,180,14); c.fill(); rr(c,616,208,328,180,14); c.fill();
  // [A] against time: all three orders faint, this order bold
  const X=s=>80+500*s/TMAX, Y=A=>336-260*A/r.A0;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(80,70); c.lineTo(80,336); c.lineTo(584,336); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let s=0;s<=TMAX;s+=10) c.fillText(String(s),X(s),342);
  c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(r.A0),74,Y(r.A0)); c.fillText(fmt(r.A0/2),74,Y(r.A0/2)); c.fillText('0',74,336);
  label(c,tx('c.time',{u}),332,370,THEME.muted,13); label(c,'[A] (M)',100,44,THEME.muted,13);
  [0,1,2].forEach(o=>{ const cur=o===r.o; c.strokeStyle=cur?THEME.vel:THEME.muted; c.globalAlpha=cur?1:0.35; c.lineWidth=cur?4:2; c.beginPath();
    for(let i=0;i<=100;i++){ const s=TMAX*i/100, y=Y(At(o,r.A0,r.k,s)); i?c.lineTo(X(s),y):c.moveTo(X(s),y); } c.stroke(); c.globalAlpha=1;
    if(!cur){ const sx=TMAX*(0.4+0.22*o), ye=Y(At(o,r.A0,r.k,sx)); c.fillStyle=THEME.muted; c.font='800 12px '+CF; c.textAlign='center'; c.fillText('n = '+o,X(sx),clamp(ye-12,80,324)); } });
  if(r.h<=TMAX){ c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(80,Y(r.A0/2)); c.lineTo(X(r.h),Y(r.A0/2)); c.lineTo(X(r.h),336); c.stroke(); c.setLineDash([]); label(c,'t½ = '+fmt(r.h),X(r.h),318,THEME.gold,13); }
  const An=At(r.o,r.A0,r.k,tn); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(tn),336); c.lineTo(X(tn),Y(An)); c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(tn),Y(An),8,0,7); c.fill(); label(c,'[A] = '+fmt(An,3),clamp(X(tn)+60,120,540),clamp(Y(An)-20,64,300),THEME.force,14);
  label(c,'n = '+r.o+' · k = '+fmt(r.k,3),452,40,THEME.ink,15);
  // average rate (chord from t = 0) and instantaneous rate (tangent) at the moving point
  if(tn>0.5){ c.setLineDash([5,5]); c.strokeStyle=THEME.fric; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(0),Y(r.A0)); c.lineTo(X(tn),Y(An)); c.stroke(); c.setLineDash([]); }
  const sl=An>0?-r.k*Math.pow(An,r.o):0, d=8; c.strokeStyle=THEME.good; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(Math.max(0,tn-d)),Y(clamp(An-sl*Math.min(d,tn),-0.1*r.A0,1.2*r.A0))); c.lineTo(X(Math.min(TMAX,tn+d)),Y(clamp(An+sl*Math.min(d,TMAX-tn),-0.1*r.A0,1.2*r.A0))); c.stroke();
  label(c,tx('c.avg',{v:fmt(tn>0?(r.A0-An)/tn:r.k*Math.pow(r.A0,r.o),3)}),440,70,THEME.fric,13,'left'); label(c,tx('c.inst',{v:fmt(-sl,3)}),440,92,THEME.good,13,'left');
  // molecules: A (red) turning into product (green)
  c.font='30px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(ex.ic||'🧪',630,44);
  const left=Math.round(32*An/r.A0);
  for(let i=0;i<32;i++){ const col=i%8, row=Math.floor(i/8), x=700+col*28+4*Math.sin(t*3+i), y=72+row*30+4*Math.cos(t*2.6+i*1.7); c.fillStyle=i<left?'#ef5350':'#66bb6a'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
  label(c,tx('c.mol',{n:left}),780,180,THEME.ink,13);
  // straight-line test for this order
  const tr=A=>r.o===0?A:r.o===1?Math.log(Math.max(A,1e-12)):1/Math.max(A,1e-12), v0=tr(At(r.o,r.A0,r.k,0)), v1=tr(At(r.o,r.A0,r.k,r.o===0?Math.min(TMAX,r.te):TMAX));
  const lo=Math.min(v0,v1), hi=Math.max(v0,v1)+(Math.abs(v1-v0)<1e-9?1:0), Yl=v=>360-100*(v-lo)/(hi-lo), Xl=s=>648+272*s/TMAX, Tl=r.o===0?Math.min(TMAX,r.te):TMAX;
  label(c,tx('c.lin'+r.o),780,226,THEME.ink,13);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(648,250); c.lineTo(648,360); c.lineTo(924,360); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); for(let i=0;i<=40;i++){ const s=Tl*i/40, y=Yl(tr(At(r.o,r.A0,r.k,s))); i?c.lineTo(Xl(s),y):c.moveTo(Xl(s),y); } c.stroke();
  const tl=Math.min(tn,Tl); c.fillStyle=THEME.force; c.beginPath(); c.arc(Xl(tl),Yl(tr(At(r.o,r.A0,r.k,tl))),6,0,7); c.fill();
  // cards
  const cards=[['[A] ('+fmt(r.t)+' '+u+')',fmt(r.A,3)+' M',16,300],[tx('v.rate'),fmt(r.rate,4)+' M/'+u,328,300],['t½',fmt(r.h)+' '+u,640,304]];
  cards.forEach(([A,B,x,w])=>{ c.fillStyle=THEME.panel; rr(c,x,400,w,124,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A,x+w/2,428,w-16); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(B,x+w/2,474,w-16); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){ const u=tx('tu.'+(ex.tu||'min')), mn=tx('tu.min');
  const s1=r.o===0?`[A] = ${fmt(r.A0)} − ${fmt(r.k,3)} × ${fmt(r.t)} = ${fmt(r.A0-r.k*r.t,3)}`+(r.A0-r.k*r.t<0?' → 0':'')+' M':r.o===1?`[A] = ${fmt(r.A0)} × e^(−${fmt(r.k,3)} × ${fmt(r.t)}) = ${fmt(r.A,3)} M`:`1/[A] = 1/${fmt(r.A0)} + ${fmt(r.k,3)} × ${fmt(r.t)} = ${fmt(1/r.A,3)} → [A] = ${fmt(r.A,3)} M`;
  const s2=r.o===0?`t½ = [A]₀ ÷ 2k = ${fmt(r.A0)} ÷ ${fmt(2*r.k,3)} = ${fmt(r.h)} ${u}`:r.o===1?`t½ = 0.693 ÷ ${fmt(r.k,3)} = ${fmt(r.h)} ${u}`:`t½ = 1 ÷ (${fmt(r.k,3)} × ${fmt(r.A0)}) = ${fmt(r.h)} ${u}`;
  const cur={from:true,q:tx('q1',{o:r.o,A0:fmt(r.A0),k:fmt(r.k,3),ku:ku(r.o,u),t:fmt(r.t),u}),steps:[s1,s2],ans:'[A] = '+fmt(r.A,3)+' M · t½ = '+fmt(r.h)+' '+u};
  const k2=pick([0.0693,0.1,0.2,0.35,0.05]), h2=LN2/k2;
  const q2={q:tx('q2',{k:k2,u:mn}),steps:['t½ = ln 2 ÷ k = 0.693 ÷ k',`t½ = 0.693 ÷ ${k2} = ${fmt(h2)} ${mn}`],ans:'t½ = '+fmt(h2)+' '+mn};
  const A3=pick([0.8,1.6,2.4]), n3=pick([1,2,3,4]), h3=pick([5,10,20]);
  const q3={q:tx('q3',{A0:A3,h:h3,T:n3*h3,u:mn}),steps:[`n = ${n3*h3} ÷ ${h3} = ${n3}`,`[A] = ${A3} × (½)^${n3} = ${fmt(A3/Math.pow(2,n3),3)} M`],ans:fmt(A3/Math.pow(2,n3),3)+' M'};
  const o4=pick([0,1,2]), f4=Math.pow(2,o4);
  const q4={q:tx('q4',{f:f4}),steps:[`r ∝ [A]ⁿ → 2ⁿ = ${f4}`,`n = ${o4}`],ans:tx('a4',{o:o4})};
  // average and instantaneous rate
  const [A51,A52]=pick([[0.8,0.6],[1,0.7],[0.5,0.35],[2,1.6]]), t5=pick([10,20,40]), k5=pick([0.02,0.05,0.1]);
  const q5={q:tx('q5',{a:A51,b:A52,t:t5,u:mn,k:k5}),steps:[`r̄ = −Δ[A] ÷ Δt = (${A51} − ${A52}) ÷ ${t5} = ${fmt((A51-A52)/t5,4)} M/${mn}`,`r = k[A] = ${k5} × ${A52} = ${fmt(k5*A52,4)} M/${mn}`],ans:`${fmt((A51-A52)/t5,4)} · ${fmt(k5*A52,4)} M/${mn}`};
  // molecularity of an elementary step
  const [e6,m6,law6]=pick([['N₂O₅ → NO₂ + NO₃',1,'k[N₂O₅]'],['2HI → H₂ + I₂',2,'k[HI]²'],['NO + O₃ → NO₂ + O₂',2,'k[NO][O₃]'],['2NO + O₂ → 2NO₂',3,'k[NO]²[O₂]'],['O₃ → O₂ + O',1,'k[O₃]']]);
  const q6={q:tx('q6',{e:e6}),steps:[tx('s6a',{m:m6}),'r = '+law6],ans:tx('a6',{m:m6})+' · r = '+law6};
  // pseudo first order: k′ = k[H₂O]
  const kp=pick([0.0021,0.0042,0.0063]), W7=55.5, k7=kp/W7, h7=LN2/kp;
  const q7={q:tx('q7',{kp:kp,u:mn,W:W7}),steps:[tx('s7a'),`k = k′ ÷ [H₂O] = ${kp} ÷ ${W7} = ${fmt(k7*1e5,3)} × 10⁻⁵ 1/(M·${mn})`,`t½ = 0.693 ÷ k′ = ${fmt(h7)} ${mn}`],ans:`k = ${fmt(k7*1e5,3)} × 10⁻⁵ 1/(M·${mn}) · t½ = ${fmt(h7)} ${mn}`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  let o=null; ['0','1','2'].forEach(k=>{ if(has(q,KW['o'+k])) o=k; }); if(o!=null) setP('o',o,tx('p.o')+' = '+o);
  const ord=o!=null?+o:(ORD.includes(String(x.p.o))?+x.p.o:1);
  const km=q.match(/\bk\s*[=:]\s*(\d+(?:\.\d+)?)/); if(km){ setP('k',+km[1]); nums.forEach(n=>{ if(!n.kind&&n.v===+km[1]) n.kind='used'; }); }
  nums.forEach((n,i)=>{ if(n.kind==='length'&&n.u==='m'){ setP('A0',n.v); n.kind='used'; return; } if(n.kind) return;
    const pv=nums[i-1], from=pv?pv.at+String(Math.abs(pv.v)).length+1:0;
    const rest=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,''), before=x.raw.slice(Math.max(0,from,n.at-26),n.at).toLowerCase();
    if(/^mol\s*\/\s*l/.test(rest)){ setP('A0',n.v); n.kind='used'; return; }
    if(!(/^(h\b|hr|hour|min|day|d\b|s\b|sec)/.test(rest)||has(rest.slice(0,10),KW.tw))) return; n.kind='used';
    if(has(before,KW.hl)){ const A0=x.p.A0||1, k=ord===0?A0/(2*n.v):ord===1?LN2/n.v:1/(n.v*A0); setP('k',k,tx('und.h',{h:fmt(n.v),k:fmt(k,4)})); }
    else setP('t',n.v); }); },
tests:[
  ["en","medicine breaking down in the body: first order, half-life 4 h, after 12 h","medicine",{"o":"1","k":0.1733,"t":12}],
  ["en","milk souring: first-order rate constant k = 0.05 per hour, after 24 hours","milk",{"o":"1","k":0.05,"t":24}],
  ["en","hydrogen peroxide decomposing with catalase: zero order, 1 M, k = 0.04, after 10 min","peroxide",{"o":"0","A0":1,"k":0.04,"t":10}],
  ["en","radioactive decay as a first-order rate law: iodine-131 half-life 8 days, after 24 days","radio",{"o":"1","k":0.0866,"t":24}],
  ["es","descomposición del agua oxigenada: orden cero, 1 M, k = 0.04, tras 10 min","peroxide",{"o":"0","A0":1,"k":0.04,"t":10}],
  ["es","medicamento en el cuerpo: primer orden, vida media 4 h, después de 12 h","medicine",{"o":"1","k":0.1733,"t":12}],
  ["hi","शरीर में दवा का टूटना: प्रथम कोटि अभिक्रिया, अर्धायु 4 घंटे, 12 घंटे बाद","medicine",{"o":"1","k":0.1733,"t":12}],
  ["hi","दूध का खट्टा होना: प्रथम कोटि, वेग स्थिरांक k = 0.05, 24 घंटे बाद","milk",{"o":"1","k":0.05,"t":24}],
  ["te","పాలు పులవడం: ప్రథమ క్రమ చర్య, k = 0.05, 24 గంటల తర్వాత","milk",{"o":"1","k":0.05,"t":24}],
  ["te","రేడియోధార్మిక క్షయం ఉపమానం: ప్రథమ క్రమ చర్య, అయోడిన్-131 అర్ధ జీవిత కాలం 8 రోజులు, 24 రోజుల తర్వాత","radio",{"o":"1","k":0.0866,"t":24}],
  ["ta","ஹைட்ரஜன் பெராக்சைடு சிதைவு: பூஜ்ய வகை வினை, 1 M, k = 0.04, 10 நிமிடம்","peroxide",{"o":"0","A0":1,"k":0.04,"t":10}],
  ["ta","பால் புளித்தல்: முதல் வகை வினை, k = 0.05, 24 மணி நேரம்","milk",{"o":"1","k":0.05,"t":24}],
  ["kn","ಔಷಧಿ ದೇಹದಲ್ಲಿ ವಿಭಜನೆ: ಪ್ರಥಮ ಕ್ರಮ ಕ್ರಿಯೆ, ಅರ್ಧಾಯುಷ್ಯ 4 ಗಂಟೆ, 12 ಗಂಟೆಗಳ ನಂತರ","medicine",{"o":"1","k":0.1733,"t":12}],
  ["kn","ಹೈಡ್ರೋಜನ್ ಪೆರಾಕ್ಸೈಡ್ ವಿಭಜನೆ: ಶೂನ್ಯ ಕ್ರಮ ಕ್ರಿಯೆ, 1 M, k = 0.04, 10 ನಿಮಿಷ","peroxide",{"o":"0","A0":1,"k":0.04,"t":10}],
  ["en","pseudo first order: inversion of cane sugar in jam making, k = 0.03 per min, after 30 min","jam",{"o":"1","k":0.03,"t":30}],
  ["es","pseudo primer orden: inversión del azúcar de caña al hacer mermelada, k = 0.03, tras 30 min","jam",{"o":"1","k":0.03,"t":30}],
  ["hi","छद्म प्रथम कोटि: जैम बनाते समय इक्षु शर्करा का प्रतीपन, k = 0.03, 30 मिनट बाद","jam",{"o":"1","k":0.03,"t":30}],
  ["te","మిథ్యా ప్రథమ క్రమ చర్య: జామ్ తయారీలో చెరకు చక్కెర విలోమనం, k = 0.03, 30 నిమిషాల తర్వాత","jam",{"o":"1","k":0.03,"t":30}],
  ["ta","போலி முதல் வகை வினை: ஜாம் தயாரிப்பில் கரும்புச் சர்க்கரை தலைகீழாதல், k = 0.03, 30 நிமிடம்","jam",{"o":"1","k":0.03,"t":30}],
  ["kn","ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ ಕ್ರಿಯೆ: ಜಾಮ್ ತಯಾರಿಕೆಯಲ್ಲಿ ಕಬ್ಬಿನ ಸಕ್ಕರೆ ವಿಲೋಮನ, k = 0.03, 30 ನಿಮಿಷ","jam",{"o":"1","k":0.03,"t":30}]
],
i18n:{
 en:{
   "sw.uw.h":"hours","sw.uw.min":"minutes","sw.uw.d":"days","sw.u1.h":"hour","sw.u1.min":"minute","sw.u1.d":"day","sw.st.medicine":"A dose of medicine slowly leaves the body.","sw.st.milk":"Milk slowly turns sour.","sw.st.peroxide":"In a teacher demo, hydrogen peroxide breaks down into water and oxygen.","sw.st.radio":"A radioactive substance, like the iodine used in medicine, slowly decays.","sw.st.jam":"Cooking jam with lemon juice slowly splits the cane sugar.","sw.start":"We start at {A0} M (moles per litre: how concentrated it is) and look after {t} {uw}.","sw.o0":"This is <b>zero order</b>: it goes at one steady speed, like a tap dripping, no matter how much is left.","sw.o1":"This is <b>first order</b>: the same fraction goes in each stretch of time, so losing half always takes the same time (the <b>half-life</b>).","sw.o2":"This is <b>second order</b>: it slows down a lot as the stuff runs low, so each half takes longer than the one before.","sw.t0":"At time 0 nothing has reacted yet: 100 % is left.","sw.z0out":"It drops {k} M every {u1}, so it runs out at {A0} ÷ {k} = {te} {uw}. By {t} {uw} <b>nothing is left</b>.","sw.z0":"It drops {k} M every {u1}: {A0} − {k} × {t} {eq} <b>{A} M</b> left, which is {f} %.","sw.f1":"Half-life = 0.693 ÷ {k} {eq} {h} {uw}. So {t} {uw} is about {n} half-lives, and <b>{f} %</b> is left ({A} M).","sw.s2":"The first half-life is 1 ÷ ({k} × {A0}) {eq} {h} {uw}, and later ones get longer. After {t} {uw}, <b>{f} %</b> is left ({A} M).","sw.safeMed":"Always take medicine exactly as a doctor or pharmacist says.","sw.safePer":"Safety: teacher demo with gloves and goggles.","sw.safeJam":"Safety: hot syrup is handled by adults.","sw.try":"Try it: move the time slider and watch the dot slide down the curve.",
  "gb.k1":"Finding the order from a graph: plot [A], ln[A] and 1/[A] against time. Whichever is a straight line gives the order: [A] → zero order (slope −k), ln[A] → first order (slope −k, t½ = 0.693 ÷ k, constant), 1/[A] → second order (slope +k).",
  "gb.k2":"Mechanisms: a reaction happens in elementary steps; an intermediate is made in one step and used up in a later one. The slowest step (rate-determining) sets the rate law, read from its own reactants.",
  "gb.kq1":"A graph of ln[A] against time is a straight line with slope −{k} per minute. What is the order, the rate constant and the half-life?",
  "gb.ks1":"ln[A] linear → first order, k = −slope",
  "gb.ka1":"first order; k = {k} per min; t½ = {h} min",
  "gb.kq2":"A mechanism has step 1 (slow): {s1}, then step 2 (fast): {s2}. Write the rate law and name the intermediate.",
  "gb.ks2":"The slow step decides the rate: use its reactants and coefficients",
  "gb.ks3":"{c} is made in step 1 and used in step 2: an intermediate",
  "gb.ka2":"intermediate {c}",
  "name":"Rate Laws & Order of Reaction",
  "fsub":"n = order of reaction; k = rate constant; [A]₀ = starting concentration (M = mol/L)",
  "idea":"The rate law tells how the speed of a reaction depends on concentration: rate = k[A]ⁿ. In zero order the speed never changes, in first order it is proportional to what is left (a constant half-life), and in second order it drops sharply as the reactant runs low.",
  "p.o":"order of reaction n","p.A0":"starting concentration [A]₀","p.k":"rate constant k","p.t":"time",
  "ex.medicine":"💊 Medicine leaving the body (general)","ex.milk":"🥛 Milk turning sour","ex.peroxide":"🧪 Hydrogen peroxide breaking down (lab)","ex.radio":"☢️ Radioactive decay as a model",
  "tu.h":"h","tu.min":"min","tu.d":"days",
  "v.left":"fraction left","v.rate":"rate now",
  "t1":"Order {o}: after {t} {u}, [A] = {A} M ({f}% of the starting {A0} M is left).",
  "t2o0":"Zero order: the rate stays k = {k} M/{u} however much is left, so [A] falls in a straight line and runs out at {te} {u}.",
  "t2o1":"First order: rate = k[A], so the same fraction reacts in each {u}; the half-life 0.693 ÷ k = {h} {u} is the same at any concentration.",
  "t2o2":"Second order: rate = k[A]², so the reaction slows sharply as A runs low; the half-life 1 ÷ (k[A]₀) = {h} {u} gets longer each time.",
  "t3":"Ask: if you double [A], what happens to the rate in zero, first and second order? (×1, ×2, ×4.)",
  "t4.medicine":"Most medicines leave the body by first-order kinetics: the same fraction is removed every hour, so doses are spaced using the half-life. This is general science; always take medicine as a doctor or pharmacist directs.",
  "t4.milk":"Milk turns sour as bacteria turn lactose into lactic acid. Here it is modelled as first order with a small k; in a fridge k is far smaller, so milk keeps for days.",
  "t4.peroxide":"Hydrogen peroxide breaks down into water and oxygen. With the enzyme catalase and plenty of peroxide, every enzyme molecule is busy, so the rate stays constant: zero order. The teacher shows this with a dilute solution, gloves and goggles.",
  "t4.radio":"Radioactive decay is the classic first-order process: iodine-131, used in medicine, has a half-life of about 8 days whatever the amount.",
  "c.time":"time ({u})","c.mol":"{n} of 32 molecules of A left","c.lin0":"straight line: [A] vs t","c.lin1":"straight line: ln[A] vs t","c.lin2":"straight line: 1/[A] vs t",
  "q1":"On the board: order {o}, [A]₀ = {A0} M, k = {k} {ku}. Find [A] after {t} {u} and the half-life.",
  "q2":"A first-order reaction has k = {k} per {u}. Find its half-life.",
  "q3":"A first-order reaction starts at {A0} M and has a half-life of {h} {u}. How much is left after {T} {u}?",
  "q4":"Doubling [A] multiplies the rate by {f}. What is the order of reaction?",
  "a4":"order {o}",
  "und.h":"half-life {h} → k = {k}",
  "ex.jam":"🍯 Cane sugar splitting in jam (pseudo first order)",
  "t4.jam":"When jam or syrup is cooked with a little lemon juice, cane sugar splits into glucose and fructose: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆. Water is in such huge excess that its concentration hardly changes, so rate = k′[sucrose] with k′ = k[H₂O]: pseudo first order. Hot syrup is handled by adults.",
  "v.avg":"average rate from 0 to t",
  "t5":"Average rate from 0 to {t} {u}: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (dashed chord). Instantaneous rate at {t} {u}: slope of the tangent, k[A]ⁿ = {inst} M/{u} (green line). As Δt → 0 the average becomes the instantaneous rate.",
  "t6":"Molecularity is the number of particles that collide in one elementary step: 1 (unimolecular, N₂O₅ → NO₂ + NO₃), 2 (bimolecular, 2HI → H₂ + I₂) or rarely 3. Order is found by experiment and can be 0 or a fraction; molecularity is always a whole number and applies only to elementary steps.",
  "t7":"Pseudo first order: when one reactant is in huge excess (water in the hydrolysis of ethyl acetate or the inversion of cane sugar), its concentration stays almost constant, so a second-order reaction behaves as first order: rate = k′[A] with k′ = k[H₂O].",
  "c.avg":"average: {v}",
  "c.inst":"instantaneous: {v}",
  "q5":"[A] falls from {a} M to {b} M in {t} {u}. Find the average rate. If the reaction is first order with k = {k} per {u}, what is the instantaneous rate when [A] = {b} M?",
  "q6":"For the elementary step {e}, what is the molecularity and the rate law?",
  "s6a":"{m} particle(s) collide in this single step",
  "a6":"molecularity {m}",
  "q7":"In a teacher's lab, ethyl acetate is hydrolysed in a large excess of water ([H₂O] ≈ {W} M) with k′ = {kp} per {u}. Find the true second-order rate constant k and the half-life.",
  "s7a":"Water hardly changes, so rate = k′[ester] with k′ = k[H₂O] (pseudo first order)"
 },
 es:{
   "sw.uw.h":"horas","sw.uw.min":"minutos","sw.uw.d":"días","sw.u1.h":"hora","sw.u1.min":"minuto","sw.u1.d":"día","sw.st.medicine":"Una dosis de medicina sale poco a poco del cuerpo.","sw.st.milk":"La leche se agria poco a poco.","sw.st.peroxide":"En una demostración del profesor, el agua oxigenada se descompone en agua y oxígeno.","sw.st.radio":"Una sustancia radiactiva, como el yodo que se usa en medicina, se desintegra poco a poco.","sw.st.jam":"Cocinar mermelada con zumo de limón rompe poco a poco el azúcar de caña.","sw.start":"Empezamos con {A0} M (moles por litro: lo concentrado que está) y miramos tras {t} {uw}.","sw.o0":"Esto es <b>orden cero</b>: va a una velocidad constante, como un grifo que gotea, quede lo que quede.","sw.o1":"Esto es <b>primer orden</b>: en cada tramo de tiempo se va la misma fracción, así que perder la mitad siempre tarda lo mismo (el <b>periodo de semidesintegración</b>, o vida media).","sw.o2":"Esto es <b>segundo orden</b>: se frena mucho cuando queda poca sustancia, así que cada mitad tarda más que la anterior.","sw.t0":"En el tiempo 0 todavía no ha reaccionado nada: queda el 100 %.","sw.z0out":"Baja {k} M cada {u1}, así que se acaba en {A0} ÷ {k} = {te} {uw}. A los {t} {uw} <b>no queda nada</b>.","sw.z0":"Baja {k} M cada {u1}: {A0} − {k} × {t} {eq} <b>{A} M</b> que quedan, es decir, el {f} %.","sw.f1":"Vida media = 0.693 ÷ {k} {eq} {h} {uw}. Así que {t} {uw} son unas {n} vidas medias, y queda el <b>{f} %</b> ({A} M).","sw.s2":"La primera vida media es 1 ÷ ({k} × {A0}) {eq} {h} {uw}, y las siguientes son más largas. Tras {t} {uw}, queda el <b>{f} %</b> ({A} M).","sw.safeMed":"Toma siempre las medicinas exactamente como diga el médico o el farmacéutico.","sw.safePer":"Seguridad: demostración del profesor con guantes y gafas.","sw.safeJam":"Seguridad: el almíbar caliente lo manejan los adultos.","sw.try":"Pruébalo: mueve el control del tiempo y mira cómo el punto baja por la curva.",
  "gb.k1":"Hallar el orden con una gráfica: representa [A], ln[A] y 1/[A] frente al tiempo. La que sea recta da el orden: [A] → orden cero (pendiente −k), ln[A] → primer orden (pendiente −k, t½ = 0.693 ÷ k, constante), 1/[A] → segundo orden (pendiente +k).",
  "gb.k2":"Mecanismos: una reacción ocurre en pasos elementales; un intermedio se forma en un paso y se consume en otro posterior. El paso más lento (determinante) fija la ley de velocidad, según sus propios reactivos.",
  "gb.kq1":"Una gráfica de ln[A] frente al tiempo es una recta de pendiente −{k} por minuto. ¿Cuál es el orden, la constante de velocidad y la vida media?",
  "gb.ks1":"ln[A] lineal → primer orden, k = −pendiente",
  "gb.ka1":"primer orden; k = {k} por min; t½ = {h} min",
  "gb.kq2":"Un mecanismo tiene el paso 1 (lento): {s1} y el paso 2 (rápido): {s2}. Escribe la ley de velocidad y nombra el intermedio.",
  "gb.ks2":"El paso lento decide la velocidad: usa sus reactivos y coeficientes",
  "gb.ks3":"{c} se forma en el paso 1 y se gasta en el paso 2: es un intermedio",
  "gb.ka2":"intermedio {c}",
  "name":"Leyes de velocidad y orden de reacción",
  "fsub":"n = orden de reacción; k = constante de velocidad; [A]₀ = concentración inicial (M = mol/L)",
  "idea":"La ley de velocidad dice cómo depende la rapidez de una reacción de la concentración: velocidad = k[A]ⁿ. En orden cero la rapidez no cambia, en primer orden es proporcional a lo que queda (vida media constante) y en segundo orden cae bruscamente cuando se acaba el reactivo.",
  "p.o":"orden de reacción n","p.A0":"concentración inicial [A]₀","p.k":"constante de velocidad k","p.t":"tiempo",
  "ex.medicine":"💊 Un medicamento saliendo del cuerpo (general)","ex.milk":"🥛 La leche que se agria","ex.peroxide":"🧪 Agua oxigenada descomponiéndose (laboratorio)","ex.radio":"☢️ La desintegración radiactiva como modelo",
  "tu.h":"h","tu.min":"minutos","tu.d":"días",
  "v.left":"fracción que queda","v.rate":"velocidad ahora",
  "t1":"Orden {o}: tras {t} {u}, [A] = {A} M (queda el {f}% de los {A0} M iniciales).",
  "t2o0":"Orden cero: la velocidad sigue siendo k = {k} M/{u} quede lo que quede, así que [A] baja en línea recta y se acaba a los {te} {u}.",
  "t2o1":"Primer orden: velocidad = k[A], así que en cada {u} reacciona la misma fracción; la vida media 0.693 ÷ k = {h} {u} es igual a cualquier concentración.",
  "t2o2":"Segundo orden: velocidad = k[A]², así que la reacción se frena mucho cuando queda poco A; la vida media 1 ÷ (k[A]₀) = {h} {u} se alarga cada vez.",
  "t3":"Pregunta: si duplicas [A], ¿qué pasa con la velocidad en orden cero, primero y segundo? (×1, ×2, ×4.)",
  "t4.medicine":"La mayoría de los medicamentos salen del cuerpo con cinética de primer orden: cada hora se elimina la misma fracción, por eso las dosis se espacian según la vida media. Esto es ciencia general; toma siempre los medicamentos como indique un médico o farmacéutico.",
  "t4.milk":"La leche se agria cuando las bacterias convierten la lactosa en ácido láctico. Aquí se modela como primer orden con una k pequeña; en la nevera k es mucho menor y la leche dura días.",
  "t4.peroxide":"El agua oxigenada se descompone en agua y oxígeno. Con la enzima catalasa y mucho peróxido, todas las enzimas están ocupadas, así que la velocidad es constante: orden cero. La profesora lo muestra con disolución diluida, guantes y gafas.",
  "t4.radio":"La desintegración radiactiva es el ejemplo clásico de primer orden: el yodo-131, usado en medicina, tiene una vida media de unos 8 días sea cual sea la cantidad.",
  "c.time":"tiempo ({u})","c.mol":"quedan {n} de 32 moléculas de A","c.lin0":"recta: [A] frente a t","c.lin1":"recta: ln[A] frente a t","c.lin2":"recta: 1/[A] frente a t",
  "q1":"En la pizarra: orden {o}, [A]₀ = {A0} M, k = {k} {ku}. Halla [A] tras {t} {u} y la vida media.",
  "q2":"Una reacción de primer orden tiene k = {k} por {u}. Halla su vida media.",
  "q3":"Una reacción de primer orden empieza con {A0} M y tiene una vida media de {h} {u}. ¿Cuánto queda tras {T} {u}?",
  "q4":"Al duplicar [A], la velocidad se multiplica por {f}. ¿Cuál es el orden de reacción?",
  "a4":"orden {o}",
  "und.h":"vida media {h} → k = {k}",
  "ex.jam":"🍯 Azúcar de caña que se divide en la mermelada (pseudo primer orden)",
  "t4.jam":"Al cocinar mermelada o almíbar con un poco de limón, el azúcar de caña se divide en glucosa y fructosa: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆. El agua está en tan gran exceso que su concentración casi no cambia, así que velocidad = k′[sacarosa] con k′ = k[H₂O]: pseudo primer orden. El almíbar caliente lo manejan adultos.",
  "v.avg":"velocidad media de 0 a t",
  "t5":"Velocidad media de 0 a {t} {u}: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (cuerda discontinua). Velocidad instantánea en {t} {u}: pendiente de la tangente, k[A]ⁿ = {inst} M/{u} (línea verde). Cuando Δt → 0 la media se convierte en la instantánea.",
  "t6":"La molecularidad es el número de partículas que chocan en un paso elemental: 1 (unimolecular, N₂O₅ → NO₂ + NO₃), 2 (bimolecular, 2HI → H₂ + I₂) o, rara vez, 3. El orden se halla por experimento y puede ser 0 o fraccionario; la molecularidad siempre es un número entero y solo vale para pasos elementales.",
  "t7":"Pseudo primer orden: si un reactivo está en enorme exceso (el agua en la hidrólisis del acetato de etilo o en la inversión del azúcar de caña), su concentración casi no cambia, y una reacción de segundo orden se comporta como de primer orden: velocidad = k′[A] con k′ = k[H₂O].",
  "c.avg":"media: {v}",
  "c.inst":"instantánea: {v}",
  "q5":"[A] baja de {a} M a {b} M en {t} {u}. Halla la velocidad media. Si la reacción es de primer orden con k = {k} por {u}, ¿cuál es la velocidad instantánea cuando [A] = {b} M?",
  "q6":"Para el paso elemental {e}, ¿cuál es la molecularidad y la ley de velocidad?",
  "s6a":"en este único paso chocan {m} partícula(s)",
  "a6":"molecularidad {m}",
  "q7":"En el laboratorio del docente se hidroliza acetato de etilo con un gran exceso de agua ([H₂O] ≈ {W} M) y k′ = {kp} por {u}. Halla la constante verdadera de segundo orden k y la vida media.",
  "s7a":"El agua casi no cambia: velocidad = k′[éster] con k′ = k[H₂O] (pseudo primer orden)"
 },
 hi:{
   "sw.uw.h":"घंटे","sw.uw.min":"मिनट","sw.uw.d":"दिन","sw.u1.h":"घंटे","sw.u1.min":"मिनट","sw.u1.d":"दिन","sw.st.medicine":"दवा की एक खुराक धीरे-धीरे शरीर से निकलती है।","sw.st.milk":"दूध धीरे-धीरे खट्टा हो जाता है।","sw.st.peroxide":"शिक्षक के प्रदर्शन में, हाइड्रोजन परॉक्साइड टूटकर पानी और ऑक्सीजन बनता है।","sw.st.radio":"एक रेडियोधर्मी पदार्थ, जैसे दवा में इस्तेमाल होने वाली आयोडीन, धीरे-धीरे क्षय होता है।","sw.st.jam":"नींबू के रस के साथ जैम पकाने से गन्ने की चीनी धीरे-धीरे टूटती है।","sw.start":"हम {A0} M (मोल प्रति लीटर: यह कितना सांद्र है) से शुरू करते हैं और {t} {uw} बाद देखते हैं।","sw.o0":"यह <b>शून्य कोटि</b> है: यह एक स्थिर गति से चलता है, टपकते नल की तरह, चाहे कितना भी बचा हो।","sw.o1":"यह <b>प्रथम कोटि</b> है: हर समय-अंतराल में वही भिन्न खत्म होता है, इसलिए आधा खोने में हमेशा उतना ही समय लगता है (<b>अर्धायु</b>)।","sw.o2":"यह <b>द्वितीय कोटि</b> है: पदार्थ कम होने पर यह बहुत धीमा हो जाता है, इसलिए हर अगला आधा पिछले से ज़्यादा समय लेता है।","sw.t0":"समय 0 पर अभी कुछ भी अभिक्रिया नहीं हुई: 100 % बचा है।","sw.z0out":"यह हर {u1} में {k} M घटता है, इसलिए {A0} ÷ {k} = {te} {uw} में खत्म हो जाता है। {t} {uw} तक <b>कुछ नहीं बचता</b>।","sw.z0":"यह हर {u1} में {k} M घटता है: {A0} − {k} × {t} {eq} <b>{A} M</b> बचा, यानी {f} %।","sw.f1":"अर्धायु = 0.693 ÷ {k} {eq} {h} {uw}। तो {t} {uw} लगभग {n} अर्धायु हैं, और <b>{f} %</b> बचा है ({A} M)।","sw.s2":"पहली अर्धायु 1 ÷ ({k} × {A0}) {eq} {h} {uw} है, और बाद वाली लंबी होती जाती हैं। {t} {uw} बाद <b>{f} %</b> बचा है ({A} M)।","sw.safeMed":"दवा हमेशा ठीक वैसे ही लें जैसे डॉक्टर या फ़ार्मासिस्ट कहें।","sw.safePer":"सुरक्षा: दस्ताने और चश्मे के साथ शिक्षक का प्रदर्शन।","sw.safeJam":"सुरक्षा: गरम चाशनी बड़े ही संभालें।","sw.try":"करके देखो: समय स्लाइडर खिसकाओ और देखो बिंदु वक्र पर नीचे फिसलता है।",
  "gb.k1":"आलेख से कोटि ज्ञात करना: [A], ln[A] और 1/[A] को समय के विरुद्ध आलेखित कीजिए। जो सरल रेखा हो वही कोटि बताता है: [A] → शून्य कोटि (ढाल −k), ln[A] → प्रथम कोटि (ढाल −k, t½ = 0.693 ÷ k, स्थिर), 1/[A] → द्वितीय कोटि (ढाल +k)।",
  "gb.k2":"क्रियाविधि: अभिक्रिया प्राथमिक चरणों में होती है; मध्यवर्ती एक चरण में बनता है और बाद के चरण में खर्च होता है। सबसे धीमा चरण (दर-निर्धारक) अपने अभिकारकों से दर नियम तय करता है।",
  "gb.kq1":"समय के विरुद्ध ln[A] का आलेख सरल रेखा है, ढाल −{k} प्रति मिनट। कोटि, दर स्थिरांक और अर्धायु क्या हैं?",
  "gb.ks1":"ln[A] रैखिक → प्रथम कोटि, k = −ढाल",
  "gb.ka1":"प्रथम कोटि; k = {k} प्रति मिनट; t½ = {h} मिनट",
  "gb.kq2":"एक क्रियाविधि में चरण 1 (धीमा): {s1}, फिर चरण 2 (तेज़): {s2}। दर नियम लिखिए और मध्यवर्ती का नाम बताइए।",
  "gb.ks2":"धीमा चरण दर तय करता है: उसके अभिकारक और गुणांक लीजिए",
  "gb.ks3":"{c} चरण 1 में बनता है और चरण 2 में खर्च होता है: मध्यवर्ती",
  "gb.ka2":"मध्यवर्ती {c}",
  "name":"वेग नियम और अभिक्रिया की कोटि",
  "fsub":"n = अभिक्रिया की कोटि; k = वेग स्थिरांक; [A]₀ = प्रारंभिक सांद्रता (M = मोल/L)",
  "idea":"वेग नियम बताता है कि अभिक्रिया की चाल सांद्रता पर कैसे निर्भर है: वेग = k[A]ⁿ। शून्य कोटि में चाल कभी नहीं बदलती, प्रथम कोटि में वह बचे हुए पदार्थ के अनुपात में होती है (अर्धायु स्थिर), और द्वितीय कोटि में अभिकारक कम होते ही चाल तेज़ी से घटती है।",
  "p.o":"अभिक्रिया की कोटि n","p.A0":"प्रारंभिक सांद्रता [A]₀","p.k":"वेग स्थिरांक k","p.t":"समय",
  "ex.medicine":"💊 शरीर से निकलती दवा (सामान्य)","ex.milk":"🥛 दूध का खट्टा होना","ex.peroxide":"🧪 हाइड्रोजन पेरॉक्साइड का अपघटन (प्रयोगशाला)","ex.radio":"☢️ रेडियोधर्मी क्षय एक मॉडल के रूप में",
  "tu.h":"घंटे","tu.min":"मिनट","tu.d":"दिन",
  "v.left":"बचा हुआ भाग","v.rate":"अभी का वेग",
  "t1":"कोटि {o}: {t} {u} बाद [A] = {A} M (प्रारंभिक {A0} M का {f}% बचा है)।",
  "t2o0":"शून्य कोटि: कितना भी बचा हो, वेग k = {k} M/{u} ही रहता है, इसलिए [A] सीधी रेखा में घटता है और {te} {u} पर खत्म हो जाता है।",
  "t2o1":"प्रथम कोटि: वेग = k[A], इसलिए हर {u} में उतना ही भाग अभिक्रिया करता है; अर्धायु 0.693 ÷ k = {h} {u} किसी भी सांद्रता पर एक-सी रहती है।",
  "t2o2":"द्वितीय कोटि: वेग = k[A]², इसलिए A कम होते ही अभिक्रिया बहुत धीमी हो जाती है; अर्धायु 1 ÷ (k[A]₀) = {h} {u} हर बार लंबी होती जाती है।",
  "t3":"पूछिए: [A] दोगुना करने पर शून्य, प्रथम और द्वितीय कोटि में वेग का क्या होगा? (×1, ×2, ×4।)",
  "t4.medicine":"अधिकांश दवाएँ प्रथम कोटि गतिकी से शरीर से निकलती हैं: हर घंटे उतना ही भाग हटता है, इसलिए खुराकों के बीच का समय अर्धायु से तय होता है। यह सामान्य विज्ञान है; दवा हमेशा डॉक्टर या फार्मासिस्ट के बताए अनुसार लें।",
  "t4.milk":"जीवाणु लैक्टोस को लैक्टिक अम्ल में बदलते हैं, तो दूध खट्टा होता है। यहाँ इसे छोटे k वाली प्रथम कोटि मानकर दिखाया है; फ्रिज में k बहुत छोटा हो जाता है, इसलिए दूध कई दिन चलता है।",
  "t4.peroxide":"हाइड्रोजन पेरॉक्साइड जल और ऑक्सीजन में टूटता है। कैटेलेज़ एंजाइम और भरपूर पेरॉक्साइड हो तो हर एंजाइम अणु व्यस्त रहता है, इसलिए वेग स्थिर रहता है: शून्य कोटि। शिक्षक इसे तनु विलयन, दस्ताने और चश्मे के साथ दिखाते हैं।",
  "t4.radio":"रेडियोधर्मी क्षय प्रथम कोटि का प्रसिद्ध उदाहरण है: चिकित्सा में प्रयुक्त आयोडीन-131 की अर्धायु लगभग 8 दिन है, मात्रा चाहे जितनी हो।",
  "c.time":"समय ({u})","c.mol":"A के 32 में से {n} अणु बचे","c.lin0":"सीधी रेखा: [A] बनाम t","c.lin1":"सीधी रेखा: ln[A] बनाम t","c.lin2":"सीधी रेखा: 1/[A] बनाम t",
  "q1":"बोर्ड पर: कोटि {o}, [A]₀ = {A0} M, k = {k} {ku}। {t} {u} बाद [A] और अर्धायु ज्ञात कीजिए।",
  "q2":"एक प्रथम कोटि अभिक्रिया का k = {k} प्रति {u} है। उसकी अर्धायु ज्ञात कीजिए।",
  "q3":"एक प्रथम कोटि अभिक्रिया {A0} M से शुरू होती है और उसकी अर्धायु {h} {u} है। {T} {u} बाद कितना बचेगा?",
  "q4":"[A] दोगुना करने पर वेग {f} गुना हो जाता है। अभिक्रिया की कोटि क्या है?",
  "a4":"कोटि {o}",
  "und.h":"अर्धायु {h} → k = {k}",
  "ex.jam":"🍯 जैम में इक्षु शर्करा का टूटना (छद्म प्रथम कोटि)",
  "t4.jam":"जैम या चाशनी को थोड़े नींबू रस के साथ पकाने पर इक्षु शर्करा ग्लूकोस और फ्रक्टोस में टूटती है: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆। पानी इतना अधिक है कि उसकी सांद्रता लगभग नहीं बदलती, इसलिए वेग = k′[सुक्रोस], जहाँ k′ = k[H₂O]: छद्म प्रथम कोटि। गरम चाशनी वयस्क ही संभालते हैं।",
  "v.avg":"0 से t तक औसत वेग",
  "t5":"0 से {t} {u} तक औसत वेग: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (बिंदुदार जीवा)। {t} {u} पर तात्क्षणिक वेग: स्पर्शरेखा की ढाल, k[A]ⁿ = {inst} M/{u} (हरी रेखा)। Δt → 0 होने पर औसत वेग तात्क्षणिक वेग बन जाता है।",
  "t6":"आण्विकता किसी प्राथमिक पद में टकराने वाले कणों की संख्या है: 1 (एकाणुक, N₂O₅ → NO₂ + NO₃), 2 (द्विअणुक, 2HI → H₂ + I₂) या कभी-कभी 3। कोटि प्रयोग से मिलती है और 0 या भिन्न भी हो सकती है; आण्विकता सदा पूर्ण संख्या होती है और केवल प्राथमिक पदों पर लागू होती है।",
  "t7":"छद्म प्रथम कोटि: जब एक अभिकारक बहुत अधिक मात्रा में हो (एथिल ऐसीटेट के जल-अपघटन या इक्षु शर्करा के प्रतीपन में पानी), उसकी सांद्रता लगभग स्थिर रहती है, इसलिए द्वितीय कोटि की अभिक्रिया प्रथम कोटि जैसी चलती है: वेग = k′[A], जहाँ k′ = k[H₂O]।",
  "c.avg":"औसत: {v}",
  "c.inst":"तात्क्षणिक: {v}",
  "q5":"{t} {u} में [A] {a} M से घटकर {b} M हो जाता है। औसत वेग ज्ञात कीजिए। यदि अभिक्रिया प्रथम कोटि की है और k = {k} प्रति {u}, तो [A] = {b} M पर तात्क्षणिक वेग क्या है?",
  "q6":"प्राथमिक पद {e} की आण्विकता और वेग नियम क्या है?",
  "s6a":"इस एक पद में {m} कण टकराते हैं",
  "a6":"आण्विकता {m}",
  "q7":"शिक्षक की प्रयोगशाला में एथिल ऐसीटेट का जल-अपघटन बहुत अधिक पानी ([H₂O] ≈ {W} M) में होता है, k′ = {kp} प्रति {u}। वास्तविक द्वितीय कोटि वेग स्थिरांक k और अर्धायु ज्ञात कीजिए।",
  "s7a":"पानी लगभग नहीं बदलता, इसलिए वेग = k′[एस्टर], जहाँ k′ = k[H₂O] (छद्म प्रथम कोटि)"
 },
 te:{
   "sw.uw.h":"గంటలు","sw.uw.min":"నిమిషాలు","sw.uw.d":"రోజులు","sw.u1.h":"గంట","sw.u1.min":"నిమిషం","sw.u1.d":"రోజు","sw.st.medicine":"ఒక మందు మోతాదు నెమ్మదిగా శరీరం నుంచి వెళ్లిపోతుంది.","sw.st.milk":"పాలు నెమ్మదిగా పుల్లబడతాయి.","sw.st.peroxide":"ఉపాధ్యాయుడి ప్రదర్శనలో, హైడ్రోజన్ పెరాక్సైడ్ నీరు, ఆక్సిజన్‌గా విడిపోతుంది.","sw.st.radio":"ఒక రేడియోధార్మిక పదార్థం, మందుల్లో వాడే అయోడిన్ లాంటిది, నెమ్మదిగా క్షయిస్తుంది.","sw.st.jam":"నిమ్మరసంతో జామ్ వండితే చెరకు చక్కెర నెమ్మదిగా విడిపోతుంది.","sw.start":"మనం {A0} M (లీటరుకు మోల్స్: అది ఎంత గాఢంగా ఉందో) తో మొదలుపెట్టి {t} {uw} తర్వాత చూస్తాం.","sw.o0":"ఇది <b>శూన్య క్రమాంకం</b>: ఎంత మిగిలినా, కారే కుళాయిలా ఒకే స్థిర వేగంతో సాగుతుంది.","sw.o1":"ఇది <b>ప్రథమ క్రమాంకం</b>: ప్రతి కాల వ్యవధిలో అదే భిన్నం పోతుంది, కాబట్టి సగం పోవడానికి ఎప్పుడూ అదే సమయం పడుతుంది (<b>అర్ధ జీవిత కాలం</b>).","sw.o2":"ఇది <b>ద్వితీయ క్రమాంకం</b>: పదార్థం తగ్గే కొద్దీ ఇది చాలా నెమ్మదిస్తుంది, కాబట్టి ప్రతి సగానికి ముందుదాని కంటే ఎక్కువ సమయం పడుతుంది.","sw.t0":"సమయం 0 వద్ద ఇంకా ఏదీ చర్య జరపలేదు: 100 % మిగిలి ఉంది.","sw.z0out":"ఇది ప్రతి {u1} కి {k} M తగ్గుతుంది, కాబట్టి {A0} ÷ {k} = {te} {uw} లో అయిపోతుంది. {t} {uw} కల్లా <b>ఏమీ మిగలదు</b>.","sw.z0":"ఇది ప్రతి {u1} కి {k} M తగ్గుతుంది: {A0} − {k} × {t} {eq} <b>{A} M</b> మిగిలింది, అంటే {f} %.","sw.f1":"అర్ధ జీవిత కాలం = 0.693 ÷ {k} {eq} {h} {uw}. కాబట్టి {t} {uw} అంటే సుమారు {n} అర్ధ జీవిత కాలాలు, <b>{f} %</b> మిగిలింది ({A} M).","sw.s2":"మొదటి అర్ధ జీవిత కాలం 1 ÷ ({k} × {A0}) {eq} {h} {uw}, తర్వాతివి పొడవవుతాయి. {t} {uw} తర్వాత <b>{f} %</b> మిగిలింది ({A} M).","sw.safeMed":"మందును ఎప్పుడూ డాక్టర్ లేదా ఫార్మసిస్ట్ చెప్పినట్లే వేసుకోండి.","sw.safePer":"భద్రత: చేతి తొడుగులు, కళ్లద్దాలతో ఉపాధ్యాయుడి ప్రదర్శన.","sw.safeJam":"భద్రత: వేడి పాకాన్ని పెద్దలే పట్టుకోవాలి.","sw.try":"ప్రయత్నించు: సమయం స్లైడర్‌ను కదిలించి బిందువు వక్రం మీద కిందికి జారడం చూడు.",
  "gb.k1":"గ్రాఫ్ నుండి క్రమాంకం: [A], ln[A], 1/[A] లను కాలంతో గీయండి. ఏది సరళరేఖైతే అదే క్రమాంకం: [A] → శూన్య క్రమాంకం (వాలు −k), ln[A] → ప్రథమ క్రమాంకం (వాలు −k, t½ = 0.693 ÷ k, స్థిరం), 1/[A] → ద్వితీయ క్రమాంకం (వాలు +k).",
  "gb.k2":"చర్యా విధానం: చర్య ప్రాథమిక దశల్లో జరుగుతుంది; మధ్యస్థం ఒక దశలో ఏర్పడి తర్వాతి దశలో వినియోగమవుతుంది. అతి నెమ్మది దశ (రేటు నిర్ణాయక) తన చర్యాజనకాలతో రేటు నియమాన్ని నిర్ణయిస్తుంది.",
  "gb.kq1":"కాలంతో ln[A] గ్రాఫ్ సరళరేఖ, వాలు నిమిషానికి −{k}. క్రమాంకం, రేటు స్థిరాంకం, అర్ధ జీవిత కాలం ఎంత?",
  "gb.ks1":"ln[A] రేఖీయం → ప్రథమ క్రమాంకం, k = −వాలు",
  "gb.ka1":"ప్రథమ క్రమాంకం; k = నిమిషానికి {k}; t½ = {h} నిమిషాలు",
  "gb.kq2":"ఒక విధానంలో దశ 1 (నెమ్మది): {s1}, తర్వాత దశ 2 (వేగం): {s2}. రేటు నియమం రాసి మధ్యస్థాన్ని పేర్కొనండి.",
  "gb.ks2":"నెమ్మది దశ రేటును నిర్ణయిస్తుంది: దాని చర్యాజనకాలు, గుణకాలు వాడండి",
  "gb.ks3":"{c} దశ 1 లో ఏర్పడి దశ 2 లో వినియోగమవుతుంది: మధ్యస్థం",
  "gb.ka2":"మధ్యస్థం {c}",
  "name":"వేగ నియమాలు, చర్యా క్రమం",
  "fsub":"n = చర్యా క్రమం; k = వేగ స్థిరాంకం; [A]₀ = ప్రారంభ గాఢత (M = మోల్/L)",
  "idea":"వేగ నియమం చర్య వేగం గాఢతపై ఎలా ఆధారపడుతుందో చెబుతుంది: వేగం = k[A]ⁿ. శూన్య క్రమంలో వేగం ఎప్పుడూ మారదు, ప్రథమ క్రమంలో మిగిలిన దానికి అనులోమానుపాతంలో ఉంటుంది (అర్ధ జీవిత కాలం స్థిరం), ద్వితీయ క్రమంలో క్రియాజనకం తగ్గగానే వేగం బాగా పడిపోతుంది.",
  "p.o":"చర్యా క్రమం n","p.A0":"ప్రారంభ గాఢత [A]₀","p.k":"వేగ స్థిరాంకం k","p.t":"సమయం",
  "ex.medicine":"💊 శరీరం నుండి వెళ్లే ఔషధం (సాధారణ)","ex.milk":"🥛 పాలు పులవడం","ex.peroxide":"🧪 హైడ్రోజన్ పెరాక్సైడ్ విఘటనం (ప్రయోగశాల)","ex.radio":"☢️ నమూనాగా రేడియోధార్మిక క్షయం",
  "tu.h":"గంటలు","tu.min":"నిమిషాలు","tu.d":"రోజులు",
  "v.left":"మిగిలిన భాగం","v.rate":"ఇప్పటి వేగం",
  "t1":"క్రమం {o}: {t} {u} తర్వాత [A] = {A} M (ప్రారంభ {A0} M లో {f}% మిగిలింది).",
  "t2o0":"శూన్య క్రమం: ఎంత మిగిలినా వేగం k = {k} M/{u} గానే ఉంటుంది, కాబట్టి [A] సరళ రేఖలో తగ్గి {te} {u} వద్ద అయిపోతుంది.",
  "t2o1":"ప్రథమ క్రమం: వేగం = k[A], కాబట్టి ప్రతి {u} లో అదే భాగం చర్య జరుపుతుంది; అర్ధ జీవిత కాలం 0.693 ÷ k = {h} {u} ఏ గాఢత వద్దనైనా ఒకటే.",
  "t2o2":"ద్వితీయ క్రమం: వేగం = k[A]², కాబట్టి A తగ్గగానే చర్య బాగా నెమ్మదిస్తుంది; అర్ధ జీవిత కాలం 1 ÷ (k[A]₀) = {h} {u} ప్రతిసారీ పెరుగుతుంది.",
  "t3":"అడగండి: [A] ని రెట్టింపు చేస్తే శూన్య, ప్రథమ, ద్వితీయ క్రమాల్లో వేగం ఏమవుతుంది? (×1, ×2, ×4.)",
  "t4.medicine":"చాలా ఔషధాలు ప్రథమ క్రమ గతికశాస్త్రంతో శరీరం నుండి వెళ్తాయి: ప్రతి గంటకు అదే భాగం తొలగుతుంది, అందుకే మోతాదుల మధ్య వ్యవధిని అర్ధ జీవిత కాలంతో నిర్ణయిస్తారు. ఇది సాధారణ విజ్ఞానం; ఔషధాలను ఎప్పుడూ వైద్యుడు లేదా ఫార్మసిస్ట్ చెప్పినట్లే వాడండి.",
  "t4.milk":"బ్యాక్టీరియా లాక్టోజ్‌ను లాక్టిక్ ఆమ్లంగా మార్చడంతో పాలు పులుస్తాయి. ఇక్కడ దాన్ని చిన్న k తో ప్రథమ క్రమంగా చూపించాం; ఫ్రిజ్‌లో k చాలా చిన్నది, కాబట్టి పాలు రోజుల పాటు నిలుస్తాయి.",
  "t4.peroxide":"హైడ్రోజన్ పెరాక్సైడ్ నీరు, ఆక్సిజన్‌గా విడిపోతుంది. కాటలేజ్ ఎంజైమ్, సమృద్ధిగా పెరాక్సైడ్ ఉంటే ప్రతి ఎంజైమ్ అణువు పనిలో ఉంటుంది, కాబట్టి వేగం స్థిరం: శూన్య క్రమం. ఉపాధ్యాయులు దీన్ని విలీన ద్రావణం, చేతి తొడుగులు, కళ్లద్దాలతో చూపిస్తారు.",
  "t4.radio":"రేడియోధార్మిక క్షయం ప్రథమ క్రమానికి ప్రసిద్ధ ఉదాహరణ: వైద్యంలో వాడే అయోడిన్-131 అర్ధ జీవిత కాలం సుమారు 8 రోజులు, పరిమాణం ఎంతైనా.",
  "c.time":"సమయం ({u})","c.mol":"32 లో {n} A అణువులు మిగిలాయి","c.lin0":"సరళ రేఖ: [A], t","c.lin1":"సరళ రేఖ: ln[A], t","c.lin2":"సరళ రేఖ: 1/[A], t",
  "q1":"బోర్డుపై: క్రమం {o}, [A]₀ = {A0} M, k = {k} {ku}. {t} {u} తర్వాత [A], అర్ధ జీవిత కాలం కనుగొనండి.",
  "q2":"ఒక ప్రథమ క్రమ చర్య k = {k} ప్రతి {u}. దాని అర్ధ జీవిత కాలం కనుగొనండి.",
  "q3":"ఒక ప్రథమ క్రమ చర్య {A0} M తో మొదలై అర్ధ జీవిత కాలం {h} {u}. {T} {u} తర్వాత ఎంత మిగులుతుంది?",
  "q4":"[A] ని రెట్టింపు చేస్తే వేగం {f} రెట్లు అవుతుంది. చర్యా క్రమం ఎంత?",
  "a4":"క్రమం {o}",
  "und.h":"అర్ధ జీవిత కాలం {h} → k = {k}",
  "ex.jam":"🍯 జామ్‌లో చెరకు చక్కెర విడిపోవడం (మిథ్యా ప్రథమ క్రమ)",
  "t4.jam":"జామ్ లేదా పాకాన్ని కొంచెం నిమ్మరసంతో వండినప్పుడు చెరకు చక్కెర గ్లూకోజ్, ఫ్రక్టోజ్‌గా విడిపోతుంది: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆. నీరు చాలా ఎక్కువగా ఉండటంతో దాని గాఢత దాదాపు మారదు, కాబట్టి వేగం = k′[సుక్రోజ్], k′ = k[H₂O]: మిథ్యా ప్రథమ క్రమ చర్య. వేడి పాకాన్ని పెద్దలే చూసుకుంటారు.",
  "v.avg":"0 నుండి t వరకు సగటు వేగం",
  "t5":"0 నుండి {t} {u} వరకు సగటు వేగం: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (చుక్కల జ్యా). {t} {u} వద్ద తక్షణ వేగం: స్పర్శరేఖ వాలు, k[A]ⁿ = {inst} M/{u} (ఆకుపచ్చ రేఖ). Δt → 0 అయినప్పుడు సగటు వేగం తక్షణ వేగం అవుతుంది.",
  "t6":"అణుకత అంటే ఒక ప్రాథమిక దశలో ఢీకొనే కణాల సంఖ్య: 1 (ఏకాణుక, N₂O₅ → NO₂ + NO₃), 2 (ద్వి అణుక, 2HI → H₂ + I₂) లేదా అరుదుగా 3. క్రమాన్ని ప్రయోగంతో కనుగొంటారు, అది 0 లేదా భిన్నం కావచ్చు; అణుకత ఎప్పుడూ పూర్ణ సంఖ్య, ప్రాథమిక దశలకు మాత్రమే వర్తిస్తుంది.",
  "t7":"మిథ్యా ప్రథమ క్రమ చర్య: ఒక క్రియాజనకం చాలా ఎక్కువగా ఉంటే (ఇథైల్ ఎసిటేట్ జలవిశ్లేషణ లేదా చెరకు చక్కెర విలోమనంలో నీరు), దాని గాఢత దాదాపు స్థిరం; కాబట్టి ద్వితీయ క్రమ చర్య ప్రథమ క్రమంలా ప్రవర్తిస్తుంది: వేగం = k′[A], k′ = k[H₂O].",
  "c.avg":"సగటు: {v}",
  "c.inst":"తక్షణ: {v}",
  "q5":"{t} {u} లో [A] {a} M నుండి {b} M కి తగ్గుతుంది. సగటు వేగం కనుగొనండి. చర్య ప్రథమ క్రమం, k = {k} ప్రతి {u} అయితే, [A] = {b} M వద్ద తక్షణ వేగం ఎంత?",
  "q6":"ప్రాథమిక దశ {e} అణుకత, వేగ నియమం ఏమిటి?",
  "s6a":"ఈ ఒక్క దశలో {m} కణాలు ఢీకొంటాయి",
  "a6":"అణుకత {m}",
  "q7":"ఉపాధ్యాయుని ప్రయోగశాలలో ఇథైల్ ఎసిటేట్‌ను చాలా ఎక్కువ నీటిలో ([H₂O] ≈ {W} M) జలవిశ్లేషణ చేస్తారు, k′ = {kp} ప్రతి {u}. నిజమైన ద్వితీయ క్రమ వేగ స్థిరాంకం k, అర్ధ జీవిత కాలం కనుగొనండి.",
  "s7a":"నీరు దాదాపు మారదు, కాబట్టి వేగం = k′[ఎస్టర్], k′ = k[H₂O] (మిథ్యా ప్రథమ క్రమ)"
 },
 ta:{
   "sw.uw.h":"மணி நேரம்","sw.uw.min":"நிமிடங்கள்","sw.uw.d":"நாட்கள்","sw.u1.h":"மணி நேரத்துக்கும்","sw.u1.min":"நிமிடத்துக்கும்","sw.u1.d":"நாளுக்கும்","sw.st.medicine":"ஒரு மருந்து அளவு மெதுவாக உடலை விட்டு வெளியேறுகிறது.","sw.st.milk":"பால் மெதுவாகப் புளிக்கிறது.","sw.st.peroxide":"ஆசிரியர் செய்துகாட்டலில், ஹைட்ரஜன் பெராக்சைடு நீராகவும் ஆக்சிஜனாகவும் சிதைகிறது.","sw.st.radio":"ஒரு கதிரியக்கப் பொருள், மருத்துவத்தில் பயன்படும் அயோடின் போல, மெதுவாகச் சிதைகிறது.","sw.st.jam":"எலுமிச்சைச் சாறுடன் ஜாம் சமைப்பது கரும்புச் சர்க்கரையை மெதுவாகப் பிரிக்கிறது.","sw.start":"நாம் {A0} M (லிட்டருக்கு மோல்: அது எவ்வளவு செறிவானது) இல் தொடங்கி {t} {uw} கழித்துப் பார்க்கிறோம்.","sw.o0":"இது <b>பூஜ்ய வகை</b>: எவ்வளவு மீதி இருந்தாலும், சொட்டும் குழாய் போல ஒரே நிலையான வேகத்தில் நடக்கிறது.","sw.o1":"இது <b>முதல் வகை</b>: ஒவ்வொரு கால இடைவெளியிலும் அதே பின்னம் போகிறது, எனவே பாதி இழக்க எப்போதும் அதே நேரம் ஆகிறது (<b>அரை ஆயுள்</b>).","sw.o2":"இது <b>இரண்டாம் வகை</b>: பொருள் குறையக் குறைய அது மிகவும் மெதுவாகிறது, எனவே ஒவ்வொரு பாதியும் முந்தையதைவிட அதிக நேரம் எடுக்கிறது.","sw.t0":"நேரம் 0 இல் இன்னும் எதுவும் வினைபுரியவில்லை: 100 % மீதி உள்ளது.","sw.z0out":"அது ஒவ்வொரு {u1} {k} M குறைகிறது, எனவே {A0} ÷ {k} = {te} {uw} இல் தீர்ந்துவிடுகிறது. {t} {uw} ஆகும்போது <b>எதுவும் மீதி இல்லை</b>.","sw.z0":"அது ஒவ்வொரு {u1} {k} M குறைகிறது: {A0} − {k} × {t} {eq} <b>{A} M</b> மீதி, அதாவது {f} %.","sw.f1":"அரை ஆயுள் = 0.693 ÷ {k} {eq} {h} {uw}. எனவே {t} {uw} என்பது சுமார் {n} அரை ஆயுள்கள், <b>{f} %</b> மீதி உள்ளது ({A} M).","sw.s2":"முதல் அரை ஆயுள் 1 ÷ ({k} × {A0}) {eq} {h} {uw}, பிந்தையவை நீளமாகின்றன. {t} {uw} கழித்து <b>{f} %</b> மீதி உள்ளது ({A} M).","sw.safeMed":"மருந்தை எப்போதும் மருத்துவர் அல்லது மருந்தாளர் சொல்வதுபோலவே எடுங்கள்.","sw.safePer":"பாதுகாப்பு: கையுறைகளும் கண்ணாடிகளும் அணிந்து ஆசிரியர் செய்துகாட்டல்.","sw.safeJam":"பாதுகாப்பு: சூடான பாகைப் பெரியவர்களே கையாள வேண்டும்.","sw.try":"முயன்று பார்: நேர நகர்த்தியை நகர்த்தி, புள்ளி வளைவின் வழியே கீழே சறுக்குவதைப் பார்.",
  "gb.k1":"வரைபடத்திலிருந்து வினைவகை: [A], ln[A], 1/[A] ஐ நேரத்துக்கு எதிராக வரைக. நேர்கோடாக வருவதே வினைவகை: [A] → பூஜ்ய வகை (சாய்வு −k), ln[A] → முதல் வகை (சாய்வு −k, t½ = 0.693 ÷ k, மாறிலி), 1/[A] → இரண்டாம் வகை (சாய்வு +k).",
  "gb.k2":"வினை வழிமுறை: வினை அடிப்படைப் படிகளில் நடக்கிறது; இடைநிலை ஒரு படியில் உருவாகி அடுத்த படியில் செலவாகிறது. மிக மெதுவான படி (வேகம் தீர்மானிக்கும் படி) தன் வினைபடுபொருள்களால் வேக விதியை அமைக்கிறது.",
  "gb.kq1":"நேரத்துக்கு எதிரான ln[A] வரைபடம் நேர்கோடு, சாய்வு நிமிடத்துக்கு −{k}. வினைவகை, வேக மாறிலி, அரை ஆயுள் என்ன?",
  "gb.ks1":"ln[A] நேர்கோடு → முதல் வகை, k = −சாய்வு",
  "gb.ka1":"முதல் வகை; k = நிமிடத்துக்கு {k}; t½ = {h} நிமிடம்",
  "gb.kq2":"ஒரு வழிமுறையில் படி 1 (மெதுவானது): {s1}, பின் படி 2 (விரைவானது): {s2}. வேக விதியை எழுதி இடைநிலையைக் குறிப்பிடுக.",
  "gb.ks2":"மெதுவான படியே வேகத்தைத் தீர்மானிக்கிறது: அதன் வினைபடுபொருள்கள், கெழுக்களைப் பயன்படுத்துக",
  "gb.ks3":"{c} படி 1 இல் உருவாகி படி 2 இல் செலவாகிறது: இடைநிலை",
  "gb.ka2":"இடைநிலை {c}",
  "name":"வினைவேக விதிகளும் வினை வகையும்",
  "fsub":"n = வினை வகை; k = வினைவேக மாறிலி; [A]₀ = தொடக்கச் செறிவு (M = மோல்/L)",
  "idea":"வினைவேக விதி, வினையின் வேகம் செறிவைப் பொறுத்து எப்படி மாறுகிறது என்பதைக் கூறுகிறது: வேகம் = k[A]ⁿ. பூஜ்ய வகையில் வேகம் மாறுவதே இல்லை, முதல் வகையில் மீதமுள்ளதற்கு நேர்விகிதத்தில் இருக்கும் (அரை ஆயுள் காலம் மாறாதது), இரண்டாம் வகையில் வினைபடுபொருள் குறையக் குறைய வேகம் வேகமாக விழும்.",
  "p.o":"வினை வகை n","p.A0":"தொடக்கச் செறிவு [A]₀","p.k":"வினைவேக மாறிலி k","p.t":"நேரம்",
  "ex.medicine":"💊 உடலிலிருந்து வெளியேறும் மருந்து (பொது)","ex.milk":"🥛 பால் புளித்தல்","ex.peroxide":"🧪 ஹைட்ரஜன் பெராக்சைடு சிதைவு (ஆய்வகம்)","ex.radio":"☢️ மாதிரியாகக் கதிரியக்கச் சிதைவு",
  "tu.h":"மணி","tu.min":"நிமிடம்","tu.d":"நாள்",
  "v.left":"மீதமுள்ள பங்கு","v.rate":"இப்போதைய வேகம்",
  "t1":"வகை {o}: {t} {u} பிறகு [A] = {A} M (தொடக்க {A0} M இல் {f}% மீதம்).",
  "t2o0":"பூஜ்ய வகை: எவ்வளவு மீதமிருந்தாலும் வேகம் k = {k} M/{u} ஆகவே இருக்கும், எனவே [A] நேர்கோட்டில் குறைந்து {te} {u} இல் தீர்ந்துவிடும்.",
  "t2o1":"முதல் வகை: வேகம் = k[A], எனவே ஒவ்வொரு {u} இலும் அதே பங்கு வினைபுரிகிறது; அரை ஆயுள் காலம் 0.693 ÷ k = {h} {u} எந்தச் செறிவிலும் ஒன்றே.",
  "t2o2":"இரண்டாம் வகை: வேகம் = k[A]², எனவே A குறையும்போது வினை மிகவும் மெதுவாகிறது; அரை ஆயுள் காலம் 1 ÷ (k[A]₀) = {h} {u} ஒவ்வொரு முறையும் நீள்கிறது.",
  "t3":"கேளுங்கள்: [A] ஐ இரு மடங்காக்கினால் பூஜ்ய, முதல், இரண்டாம் வகைகளில் வேகம் என்னவாகும்? (×1, ×2, ×4.)",
  "t4.medicine":"பெரும்பாலான மருந்துகள் முதல் வகை வினைவேகத்தில் உடலிலிருந்து வெளியேறுகின்றன: ஒவ்வொரு மணி நேரமும் அதே பங்கு நீங்குகிறது, எனவே அளவுகளுக்கு இடையிலான இடைவெளி அரை ஆயுள் காலத்தால் முடிவாகிறது. இது பொது அறிவியல்; மருந்தை எப்போதும் மருத்துவர் அல்லது மருந்தாளுநர் சொன்னபடியே எடுங்கள்.",
  "t4.milk":"பாக்டீரியா லாக்டோஸை லாக்டிக் அமிலமாக மாற்றுவதால் பால் புளிக்கிறது. இங்கு அது சிறிய k கொண்ட முதல் வகையாகக் காட்டப்படுகிறது; குளிர்சாதனப் பெட்டியில் k மிகச் சிறியது, எனவே பால் பல நாள் கெடாது.",
  "t4.peroxide":"ஹைட்ரஜன் பெராக்சைடு நீராகவும் ஆக்ஸிஜனாகவும் சிதைகிறது. கேட்டலேஸ் நொதியும் நிறைய பெராக்சைடும் இருந்தால் ஒவ்வொரு நொதி மூலக்கூறும் வேலையில் இருக்கும், எனவே வேகம் மாறாது: பூஜ்ய வகை. ஆசிரியர் நீர்த்த கரைசல், கையுறை, கண்ணாடியுடன் இதைக் காட்டுவார்.",
  "t4.radio":"கதிரியக்கச் சிதைவு முதல் வகைக்குச் சிறந்த எடுத்துக்காட்டு: மருத்துவத்தில் பயன்படும் அயோடின்-131 இன் அரை ஆயுள் காலம் சுமார் 8 நாள், அளவு எவ்வளவாக இருந்தாலும்.",
  "c.time":"நேரம் ({u})","c.mol":"32 இல் {n} A மூலக்கூறுகள் மீதம்","c.lin0":"நேர்கோடு: [A], t","c.lin1":"நேர்கோடு: ln[A], t","c.lin2":"நேர்கோடு: 1/[A], t",
  "q1":"பலகையில்: வகை {o}, [A]₀ = {A0} M, k = {k} {ku}. {t} {u} பிறகு [A] ஐயும் அரை ஆயுள் காலத்தையும் காண்க.",
  "q2":"ஒரு முதல் வகை வினையின் k = {k} ஒவ்வொரு {u} க்கும். அதன் அரை ஆயுள் காலத்தைக் காண்க.",
  "q3":"ஒரு முதல் வகை வினை {A0} M இல் தொடங்குகிறது, அரை ஆயுள் காலம் {h} {u}. {T} {u} பிறகு எவ்வளவு மீதமிருக்கும்?",
  "q4":"[A] ஐ இரு மடங்காக்கினால் வேகம் {f} மடங்காகிறது. வினை வகை என்ன?",
  "a4":"வகை {o}",
  "und.h":"அரை ஆயுள் காலம் {h} → k = {k}",
  "ex.jam":"🍯 ஜாமில் கரும்புச் சர்க்கரை பிரிதல் (போலி முதல் வகை)",
  "t4.jam":"ஜாம் அல்லது பாகைச் சிறிது எலுமிச்சைச் சாறுடன் சமைக்கும்போது கரும்புச் சர்க்கரை குளுக்கோஸ், ஃப்ரக்டோஸ் ஆகப் பிரிகிறது: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆. நீர் மிக அதிகமாக இருப்பதால் அதன் செறிவு கிட்டத்தட்ட மாறாது; எனவே வினைவேகம் = k′[சுக்ரோஸ்], k′ = k[H₂O]: போலி முதல் வகை. சூடான பாகைப் பெரியவர்களே கையாள்வர்.",
  "v.avg":"0 முதல் t வரை சராசரி வினைவேகம்",
  "t5":"0 முதல் {t} {u} வரை சராசரி வினைவேகம்: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (புள்ளி நாண்). {t} {u} இல் கணநேர வினைவேகம்: தொடுகோட்டின் சாய்வு, k[A]ⁿ = {inst} M/{u} (பச்சைக் கோடு). Δt → 0 ஆகும்போது சராசரி கணநேர வினைவேகமாகிறது.",
  "t6":"மூலக்கூறு எண் என்பது ஒரு அடிப்படைப் படியில் மோதும் துகள்களின் எண்ணிக்கை: 1 (ஒற்றை மூலக்கூறு, N₂O₅ → NO₂ + NO₃), 2 (இரு மூலக்கூறு, 2HI → H₂ + I₂) அல்லது அரிதாக 3. வினை வகை சோதனையால் அறியப்படுகிறது, அது 0 அல்லது பின்னமாகவும் இருக்கலாம்; மூலக்கூறு எண் எப்போதும் முழு எண், அடிப்படைப் படிகளுக்கு மட்டுமே பொருந்தும்.",
  "t7":"போலி முதல் வகை: ஒரு வினைபடுபொருள் மிக அதிகமாக இருந்தால் (எத்தில் அசிட்டேட் நீராற்பகுப்பு அல்லது கரும்புச் சர்க்கரை தலைகீழாதலில் நீர்), அதன் செறிவு கிட்டத்தட்ட மாறாது; எனவே இரண்டாம் வகை வினை முதல் வகை போல நடக்கிறது: வினைவேகம் = k′[A], k′ = k[H₂O].",
  "c.avg":"சராசரி: {v}",
  "c.inst":"கணநேர: {v}",
  "q5":"{t} {u} இல் [A] {a} M இலிருந்து {b} M ஆகக் குறைகிறது. சராசரி வினைவேகம் காண்க. வினை முதல் வகை, k = {k} ஒரு {u} க்கு எனில், [A] = {b} M இல் கணநேர வினைவேகம் என்ன?",
  "q6":"அடிப்படைப் படி {e} இன் மூலக்கூறு எண்ணும் வினைவேக விதியும் என்ன?",
  "s6a":"இந்த ஒரே படியில் {m} துகள்கள் மோதுகின்றன",
  "a6":"மூலக்கூறு எண் {m}",
  "q7":"ஆசிரியரின் ஆய்வகத்தில் எத்தில் அசிட்டேட் மிக அதிக நீரில் ([H₂O] ≈ {W} M) நீராற்பகுக்கப்படுகிறது, k′ = {kp} ஒரு {u} க்கு. உண்மையான இரண்டாம் வகை வினைவேக மாறிலி k, அரை ஆயுள் காண்க.",
  "s7a":"நீர் கிட்டத்தட்ட மாறாது; எனவே வினைவேகம் = k′[எஸ்டர்], k′ = k[H₂O] (போலி முதல் வகை)"
 },
 kn:{
   "sw.uw.h":"ಗಂಟೆಗಳು","sw.uw.min":"ನಿಮಿಷಗಳು","sw.uw.d":"ದಿನಗಳು","sw.u1.h":"ಗಂಟೆಗೆ","sw.u1.min":"ನಿಮಿಷಕ್ಕೆ","sw.u1.d":"ದಿನಕ್ಕೆ","sw.st.medicine":"ಒಂದು ಔಷಧ ಡೋಸ್ ನಿಧಾನವಾಗಿ ದೇಹದಿಂದ ಹೊರಹೋಗುತ್ತದೆ.","sw.st.milk":"ಹಾಲು ನಿಧಾನವಾಗಿ ಹುಳಿಯಾಗುತ್ತದೆ.","sw.st.peroxide":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ, ಹೈಡ್ರೋಜನ್ ಪೆರಾಕ್ಸೈಡ್ ನೀರು ಮತ್ತು ಆಕ್ಸಿಜನ್ ಆಗಿ ಒಡೆಯುತ್ತದೆ.","sw.st.radio":"ಒಂದು ವಿಕಿರಣಶೀಲ ವಸ್ತು, ಔಷಧದಲ್ಲಿ ಬಳಸುವ ಅಯೋಡಿನ್‌ನಂತೆ, ನಿಧಾನವಾಗಿ ಕ್ಷಯಿಸುತ್ತದೆ.","sw.st.jam":"ನಿಂಬೆರಸದೊಂದಿಗೆ ಜಾಮ್ ಬೇಯಿಸಿದರೆ ಕಬ್ಬಿನ ಸಕ್ಕರೆ ನಿಧಾನವಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.start":"ನಾವು {A0} M (ಲೀಟರ್‌ಗೆ ಮೋಲ್: ಅದು ಎಷ್ಟು ಸಾಂದ್ರ) ನಿಂದ ಶುರುಮಾಡಿ {t} {uw} ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.o0":"ಇದು <b>ಶೂನ್ಯ ಕ್ರಮಾಂಕ</b>: ಎಷ್ಟು ಉಳಿದಿದ್ದರೂ, ತೊಟ್ಟಿಕ್ಕುವ ನಲ್ಲಿಯಂತೆ ಒಂದೇ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ.","sw.o1":"ಇದು <b>ಪ್ರಥಮ ಕ್ರಮಾಂಕ</b>: ಪ್ರತಿ ಕಾಲಾವಧಿಯಲ್ಲಿ ಅದೇ ಭಿನ್ನರಾಶಿ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅರ್ಧ ಕಳೆದುಕೊಳ್ಳಲು ಯಾವಾಗಲೂ ಅದೇ ಸಮಯ ಬೇಕು (<b>ಅರ್ಧಾಯುಷ್ಯ</b>).","sw.o2":"ಇದು <b>ದ್ವಿತೀಯ ಕ್ರಮಾಂಕ</b>: ವಸ್ತು ಕಡಿಮೆಯಾದಂತೆ ಇದು ತುಂಬಾ ನಿಧಾನವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಅರ್ಧಕ್ಕೆ ಹಿಂದಿನದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಮಯ ಬೇಕು.","sw.t0":"ಸಮಯ 0 ನಲ್ಲಿ ಇನ್ನೂ ಏನೂ ಕ್ರಿಯೆ ನಡೆಸಿಲ್ಲ: 100 % ಉಳಿದಿದೆ.","sw.z0out":"ಇದು ಪ್ರತಿ {u1} {k} M ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ {A0} ÷ {k} = {te} {uw} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ. {t} {uw} ಹೊತ್ತಿಗೆ <b>ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ</b>.","sw.z0":"ಇದು ಪ್ರತಿ {u1} {k} M ಕಡಿಮೆಯಾಗುತ್ತದೆ: {A0} − {k} × {t} {eq} <b>{A} M</b> ಉಳಿದಿದೆ, ಅಂದರೆ {f} %.","sw.f1":"ಅರ್ಧಾಯುಷ್ಯ = 0.693 ÷ {k} {eq} {h} {uw}. ಆದ್ದರಿಂದ {t} {uw} ಎಂದರೆ ಸುಮಾರು {n} ಅರ್ಧಾಯುಷ್ಯಗಳು, <b>{f} %</b> ಉಳಿದಿದೆ ({A} M).","sw.s2":"ಮೊದಲ ಅರ್ಧಾಯುಷ್ಯ 1 ÷ ({k} × {A0}) {eq} {h} {uw}, ನಂತರದವು ಉದ್ದವಾಗುತ್ತವೆ. {t} {uw} ನಂತರ <b>{f} %</b> ಉಳಿದಿದೆ ({A} M).","sw.safeMed":"ಔಷಧವನ್ನು ಯಾವಾಗಲೂ ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ಹೇಳಿದಂತೆಯೇ ತೆಗೆದುಕೊಳ್ಳಿ.","sw.safePer":"ಸುರಕ್ಷತೆ: ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕದೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ.","sw.safeJam":"ಸುರಕ್ಷತೆ: ಬಿಸಿ ಪಾಕವನ್ನು ದೊಡ್ಡವರೇ ನಿರ್ವಹಿಸಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬಿಂದು ವಕ್ರದ ಮೇಲೆ ಕೆಳಗೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "gb.k1":"ಆಲೇಖದಿಂದ ಕ್ರಮಾಂಕ: [A], ln[A], 1/[A] ಅನ್ನು ಸಮಯದ ವಿರುದ್ಧ ಎಳೆಯಿರಿ. ಯಾವುದು ಸರಳರೇಖೆಯೋ ಅದೇ ಕ್ರಮಾಂಕ: [A] → ಶೂನ್ಯ ಕ್ರಮಾಂಕ (ಇಳಿಜಾರು −k), ln[A] → ಪ್ರಥಮ ಕ್ರಮಾಂಕ (ಇಳಿಜಾರು −k, t½ = 0.693 ÷ k, ಸ್ಥಿರ), 1/[A] → ದ್ವಿತೀಯ ಕ್ರಮಾಂಕ (ಇಳಿಜಾರು +k).",
  "gb.k2":"ಕ್ರಿಯಾವಿಧಾನ: ಕ್ರಿಯೆ ಪ್ರಾಥಮಿಕ ಹಂತಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ; ಮಧ್ಯಂತರ ಒಂದು ಹಂತದಲ್ಲಿ ಉಂಟಾಗಿ ನಂತರದ ಹಂತದಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತದೆ. ಅತಿ ನಿಧಾನ ಹಂತ (ದರ ನಿರ್ಧಾರಕ) ತನ್ನ ಕ್ರಿಯಾಕಾರಿಗಳಿಂದ ದರ ನಿಯಮ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "gb.kq1":"ಸಮಯದ ವಿರುದ್ಧ ln[A] ಆಲೇಖ ಸರಳರೇಖೆ, ಇಳಿಜಾರು ನಿಮಿಷಕ್ಕೆ −{k}. ಕ್ರಮಾಂಕ, ದರ ಸ್ಥಿರಾಂಕ, ಅರ್ಧಾಯುಷ್ಯ ಎಷ್ಟು?",
  "gb.ks1":"ln[A] ರೇಖೀಯ → ಪ್ರಥಮ ಕ್ರಮಾಂಕ, k = −ಇಳಿಜಾರು",
  "gb.ka1":"ಪ್ರಥಮ ಕ್ರಮಾಂಕ; k = ನಿಮಿಷಕ್ಕೆ {k}; t½ = {h} ನಿಮಿಷ",
  "gb.kq2":"ಒಂದು ಕ್ರಿಯಾವಿಧಾನದಲ್ಲಿ ಹಂತ 1 (ನಿಧಾನ): {s1}, ನಂತರ ಹಂತ 2 (ವೇಗ): {s2}. ದರ ನಿಯಮ ಬರೆದು ಮಧ್ಯಂತರವನ್ನು ಹೆಸರಿಸಿ.",
  "gb.ks2":"ನಿಧಾನ ಹಂತ ದರ ನಿರ್ಧರಿಸುತ್ತದೆ: ಅದರ ಕ್ರಿಯಾಕಾರಿಗಳು ಮತ್ತು ಗುಣಾಂಕಗಳನ್ನು ಬಳಸಿ",
  "gb.ks3":"{c} ಹಂತ 1 ರಲ್ಲಿ ಉಂಟಾಗಿ ಹಂತ 2 ರಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತದೆ: ಮಧ್ಯಂತರ",
  "gb.ka2":"ಮಧ್ಯಂತರ {c}",
  "name":"ದರ ನಿಯಮಗಳು ಮತ್ತು ಕ್ರಿಯೆಯ ಕ್ರಮ",
  "fsub":"n = ಕ್ರಿಯೆಯ ಕ್ರಮ; k = ದರ ಸ್ಥಿರಾಂಕ; [A]₀ = ಆರಂಭಿಕ ಸಾರತೆ (M = ಮೋಲ್/L)",
  "idea":"ದರ ನಿಯಮವು ಕ್ರಿಯೆಯ ವೇಗ ಸಾರತೆಯ ಮೇಲೆ ಹೇಗೆ ಅವಲಂಬಿಸಿದೆ ಎಂದು ಹೇಳುತ್ತದೆ: ದರ = k[A]ⁿ. ಶೂನ್ಯ ಕ್ರಮದಲ್ಲಿ ವೇಗ ಬದಲಾಗುವುದೇ ಇಲ್ಲ, ಪ್ರಥಮ ಕ್ರಮದಲ್ಲಿ ಉಳಿದದ್ದಕ್ಕೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ (ಅರ್ಧಾಯುಷ್ಯ ಸ್ಥಿರ), ದ್ವಿತೀಯ ಕ್ರಮದಲ್ಲಿ ಕ್ರಿಯಾಕಾರಿ ಕಡಿಮೆಯಾದಂತೆ ವೇಗ ತೀವ್ರವಾಗಿ ಇಳಿಯುತ್ತದೆ.",
  "p.o":"ಕ್ರಿಯೆಯ ಕ್ರಮ n","p.A0":"ಆರಂಭಿಕ ಸಾರತೆ [A]₀","p.k":"ದರ ಸ್ಥಿರಾಂಕ k","p.t":"ಸಮಯ",
  "ex.medicine":"💊 ದೇಹದಿಂದ ಹೊರಹೋಗುವ ಔಷಧಿ (ಸಾಮಾನ್ಯ)","ex.milk":"🥛 ಹಾಲು ಹುಳಿಯಾಗುವುದು","ex.peroxide":"🧪 ಹೈಡ್ರೋಜನ್ ಪೆರಾಕ್ಸೈಡ್ ವಿಭಜನೆ (ಪ್ರಯೋಗಾಲಯ)","ex.radio":"☢️ ಮಾದರಿಯಾಗಿ ವಿಕಿರಣಶೀಲ ಕ್ಷಯ",
  "tu.h":"ಗಂಟೆ","tu.min":"ನಿಮಿಷ","tu.d":"ದಿನ",
  "v.left":"ಉಳಿದ ಭಾಗ","v.rate":"ಈಗಿನ ದರ",
  "t1":"ಕ್ರಮ {o}: {t} {u} ನಂತರ [A] = {A} M (ಆರಂಭದ {A0} M ನಲ್ಲಿ {f}% ಉಳಿದಿದೆ).",
  "t2o0":"ಶೂನ್ಯ ಕ್ರಮ: ಎಷ್ಟು ಉಳಿದರೂ ದರ k = {k} M/{u} ಆಗಿಯೇ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ [A] ನೇರ ರೇಖೆಯಲ್ಲಿ ಇಳಿದು {te} {u} ಗೆ ಮುಗಿಯುತ್ತದೆ.",
  "t2o1":"ಪ್ರಥಮ ಕ್ರಮ: ದರ = k[A], ಆದ್ದರಿಂದ ಪ್ರತಿ {u} ನಲ್ಲಿ ಅದೇ ಭಾಗ ಕ್ರಿಯೆಗೊಳ್ಳುತ್ತದೆ; ಅರ್ಧಾಯುಷ್ಯ 0.693 ÷ k = {h} {u} ಯಾವುದೇ ಸಾರತೆಯಲ್ಲೂ ಒಂದೇ.",
  "t2o2":"ದ್ವಿತೀಯ ಕ್ರಮ: ದರ = k[A]², ಆದ್ದರಿಂದ A ಕಡಿಮೆಯಾದಂತೆ ಕ್ರಿಯೆ ತುಂಬಾ ನಿಧಾನವಾಗುತ್ತದೆ; ಅರ್ಧಾಯುಷ್ಯ 1 ÷ (k[A]₀) = {h} {u} ಪ್ರತಿ ಬಾರಿ ಉದ್ದವಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: [A] ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಶೂನ್ಯ, ಪ್ರಥಮ, ದ್ವಿತೀಯ ಕ್ರಮಗಳಲ್ಲಿ ದರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (×1, ×2, ×4.)",
  "t4.medicine":"ಹೆಚ್ಚಿನ ಔಷಧಿಗಳು ಪ್ರಥಮ ಕ್ರಮದ ಚಲನಶಾಸ್ತ್ರದಿಂದ ದೇಹದಿಂದ ಹೊರಹೋಗುತ್ತವೆ: ಪ್ರತಿ ಗಂಟೆ ಅದೇ ಭಾಗ ತೆಗೆಯಲ್ಪಡುತ್ತದೆ, ಅದಕ್ಕೇ ಡೋಸ್‌ಗಳ ನಡುವಿನ ಅಂತರವನ್ನು ಅರ್ಧಾಯುಷ್ಯದಿಂದ ನಿರ್ಧರಿಸುತ್ತಾರೆ. ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ; ಔಷಧಿಯನ್ನು ಯಾವಾಗಲೂ ವೈದ್ಯರು ಅಥವಾ ಔಷಧ ವಿತರಕರು ಹೇಳಿದಂತೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
  "t4.milk":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಲ್ಯಾಕ್ಟೋಸ್ ಅನ್ನು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲವಾಗಿ ಬದಲಾಯಿಸುವುದರಿಂದ ಹಾಲು ಹುಳಿಯಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದನ್ನು ಚಿಕ್ಕ k ಇರುವ ಪ್ರಥಮ ಕ್ರಮವಾಗಿ ತೋರಿಸಲಾಗಿದೆ; ಫ್ರಿಜ್‌ನಲ್ಲಿ k ತುಂಬಾ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಹಾಲು ಹಲವು ದಿನ ಉಳಿಯುತ್ತದೆ.",
  "t4.peroxide":"ಹೈಡ್ರೋಜನ್ ಪೆರಾಕ್ಸೈಡ್ ನೀರು ಮತ್ತು ಆಮ್ಲಜನಕವಾಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ. ಕ್ಯಾಟಲೇಸ್ ಕಿಣ್ವ ಮತ್ತು ಸಾಕಷ್ಟು ಪೆರಾಕ್ಸೈಡ್ ಇದ್ದರೆ ಪ್ರತಿ ಕಿಣ್ವ ಅಣು ಕೆಲಸದಲ್ಲಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ದರ ಸ್ಥಿರ: ಶೂನ್ಯ ಕ್ರಮ. ಶಿಕ್ಷಕರು ಇದನ್ನು ದುರ್ಬಲ ದ್ರಾವಣ, ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕದೊಂದಿಗೆ ತೋರಿಸುತ್ತಾರೆ.",
  "t4.radio":"ವಿಕಿರಣಶೀಲ ಕ್ಷಯ ಪ್ರಥಮ ಕ್ರಮದ ಪ್ರಸಿದ್ಧ ಉದಾಹರಣೆ: ವೈದ್ಯಕೀಯದಲ್ಲಿ ಬಳಸುವ ಅಯೋಡಿನ್-131 ರ ಅರ್ಧಾಯುಷ್ಯ ಸುಮಾರು 8 ದಿನ, ಪ್ರಮಾಣ ಎಷ್ಟೇ ಇರಲಿ.",
  "c.time":"ಸಮಯ ({u})","c.mol":"32 ರಲ್ಲಿ {n} A ಅಣುಗಳು ಉಳಿದಿವೆ","c.lin0":"ನೇರ ರೇಖೆ: [A], t","c.lin1":"ನೇರ ರೇಖೆ: ln[A], t","c.lin2":"ನೇರ ರೇಖೆ: 1/[A], t",
  "q1":"ಫಲಕದಲ್ಲಿ: ಕ್ರಮ {o}, [A]₀ = {A0} M, k = {k} {ku}. {t} {u} ನಂತರ [A] ಮತ್ತು ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಪ್ರಥಮ ಕ್ರಮ ಕ್ರಿಯೆಯ k = {k} ಪ್ರತಿ {u}. ಅದರ ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಪ್ರಥಮ ಕ್ರಮ ಕ್ರಿಯೆ {A0} M ನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ, ಅರ್ಧಾಯುಷ್ಯ {h} {u}. {T} {u} ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?",
  "q4":"[A] ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ದರ {f} ಪಟ್ಟಾಗುತ್ತದೆ. ಕ್ರಿಯೆಯ ಕ್ರಮ ಎಷ್ಟು?",
  "a4":"ಕ್ರಮ {o}",
  "und.h":"ಅರ್ಧಾಯುಷ್ಯ {h} → k = {k}",
  "ex.jam":"🍯 ಜಾಮ್‌ನಲ್ಲಿ ಕಬ್ಬಿನ ಸಕ್ಕರೆ ಒಡೆಯುವಿಕೆ (ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ)",
  "t4.jam":"ಜಾಮ್ ಅಥವಾ ಪಾಕವನ್ನು ಸ್ವಲ್ಪ ನಿಂಬೆರಸದೊಂದಿಗೆ ಬೇಯಿಸಿದಾಗ ಕಬ್ಬಿನ ಸಕ್ಕರೆ ಗ್ಲೂಕೋಸ್ ಮತ್ತು ಫ್ರಕ್ಟೋಸ್ ಆಗಿ ಒಡೆಯುತ್ತದೆ: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆. ನೀರು ತುಂಬಾ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಅದರ ಸಾರತೆ ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ದರ = k′[ಸುಕ್ರೋಸ್], k′ = k[H₂O]: ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ. ಬಿಸಿ ಪಾಕವನ್ನು ವಯಸ್ಕರೇ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "v.avg":"0 ಯಿಂದ t ವರೆಗೆ ಸರಾಸರಿ ದರ",
  "t5":"0 ಯಿಂದ {t} {u} ವರೆಗೆ ಸರಾಸರಿ ದರ: −Δ[A] ÷ Δt = ({A0} − {A}) ÷ {t} = {avg} M/{u} (ಚುಕ್ಕೆ ಜ್ಯಾ). {t} {u} ನಲ್ಲಿ ತತ್‌ಕ್ಷಣದ ದರ: ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು, k[A]ⁿ = {inst} M/{u} (ಹಸಿರು ರೇಖೆ). Δt → 0 ಆದಾಗ ಸರಾಸರಿ ದರ ತತ್‌ಕ್ಷಣದ ದರವಾಗುತ್ತದೆ.",
  "t6":"ಅಣುಕತೆ ಎಂದರೆ ಒಂದು ಮೂಲಭೂತ ಹಂತದಲ್ಲಿ ಡಿಕ್ಕಿ ಹೊಡೆಯುವ ಕಣಗಳ ಸಂಖ್ಯೆ: 1 (ಏಕಾಣುಕ, N₂O₅ → NO₂ + NO₃), 2 (ದ್ವಿಅಣುಕ, 2HI → H₂ + I₂) ಅಥವಾ ಅಪರೂಪಕ್ಕೆ 3. ಕ್ರಮವನ್ನು ಪ್ರಯೋಗದಿಂದ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ, ಅದು 0 ಅಥವಾ ಭಿನ್ನರಾಶಿ ಆಗಿರಬಹುದು; ಅಣುಕತೆ ಯಾವಾಗಲೂ ಪೂರ್ಣಾಂಕ, ಮೂಲಭೂತ ಹಂತಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯ.",
  "t7":"ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ: ಒಂದು ಪ್ರತಿಕಾರಕ ತುಂಬಾ ಹೆಚ್ಚಾಗಿದ್ದರೆ (ಈಥೈಲ್ ಅಸಿಟೇಟ್ ಜಲವಿಭಜನೆ ಅಥವಾ ಕಬ್ಬಿನ ಸಕ್ಕರೆ ವಿಲೋಮನದಲ್ಲಿ ನೀರು), ಅದರ ಸಾರತೆ ಬಹುತೇಕ ಸ್ಥಿರ; ಆದ್ದರಿಂದ ದ್ವಿತೀಯ ಕ್ರಮ ಕ್ರಿಯೆ ಪ್ರಥಮ ಕ್ರಮದಂತೆ ವರ್ತಿಸುತ್ತದೆ: ದರ = k′[A], k′ = k[H₂O].",
  "c.avg":"ಸರಾಸರಿ: {v}",
  "c.inst":"ತತ್‌ಕ್ಷಣ: {v}",
  "q5":"{t} {u} ನಲ್ಲಿ [A] {a} M ನಿಂದ {b} M ಗೆ ಇಳಿಯುತ್ತದೆ. ಸರಾಸರಿ ದರ ಕಂಡುಹಿಡಿಯಿರಿ. ಕ್ರಿಯೆ ಪ್ರಥಮ ಕ್ರಮ, k = {k} ಪ್ರತಿ {u} ಆದರೆ, [A] = {b} M ನಲ್ಲಿ ತತ್‌ಕ್ಷಣದ ದರ ಎಷ್ಟು?",
  "q6":"ಮೂಲಭೂತ ಹಂತ {e} ನ ಅಣುಕತೆ ಮತ್ತು ದರ ನಿಯಮ ಏನು?",
  "s6a":"ಈ ಒಂದೇ ಹಂತದಲ್ಲಿ {m} ಕಣಗಳು ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತವೆ",
  "a6":"ಅಣುಕತೆ {m}",
  "q7":"ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಈಥೈಲ್ ಅಸಿಟೇಟ್ ಅನ್ನು ತುಂಬಾ ಹೆಚ್ಚು ನೀರಿನಲ್ಲಿ ([H₂O] ≈ {W} M) ಜಲವಿಭಜಿಸುತ್ತಾರೆ, k′ = {kp} ಪ್ರತಿ {u}. ನಿಜವಾದ ದ್ವಿತೀಯ ಕ್ರಮ ದರ ಸ್ಥಿರಾಂಕ k ಮತ್ತು ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7a":"ನೀರು ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ದರ = k′[ಎಸ್ಟರ್], k′ = k[H₂O] (ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ)"
 }
},
kw:{
  en:{law:["rate law","rate equation","rate constant","order of reaction","order of the reaction","reaction order","zero order","first order","first-order","second order","integrated rate","kinetics","pseudo first order","pseudo-first-order","molecularity","average rate","instantaneous rate"],
    ex:{medicine:["medicine","drug","tablet in the body"],milk:["milk souring","milk turning sour","sour milk"],peroxide:["hydrogen peroxide","peroxide","catalase"],radio:["radioactive analogy","decay analogy","iodine-131","iodine 131","radioactive decay as"],jam:["jam", "cane sugar", "inversion of sugar", "sucrose inversion"]},
    param:{A0:["concentration"],k:["constant"],t:["time"]},ki:["rate law","rate constant","order of reaction","reaction order","zero order","first order","second order","kinetics"],
    o0:["zero order","zero-order","zeroth order"],o1:["first order","first-order"],o2:["second order","second-order"],
    hl:["half-life","half life","halflife"],tw:["hour","minute","day"]},
  es:{law:["ley de velocidad","constante de velocidad","orden de reacción","orden cero","primer orden","segundo orden","cinética","pseudo primer orden","molecularidad"],
    ex:{medicine:["medicamento","medicina","fármaco"],milk:["leche agria","se agria","leche"],peroxide:["agua oxigenada","peróxido","catalasa"],radio:["yodo-131","desintegración radiactiva como"],jam:["mermelada", "azúcar de caña", "inversión del azúcar"]},
    param:{A0:["concentración"],k:["constante"],t:["tiempo"]},ki:["ley de velocidad","constante de velocidad","orden de reacción","orden cero","primer orden","segundo orden","cinética"],
    o0:["orden cero"],o1:["primer orden"],o2:["segundo orden"],hl:["vida media","semivida"],tw:["hora","minuto","día","dia"]},
  hi:{law:["वेग नियम","वेग स्थिरांक","अभिक्रिया की कोटि","शून्य कोटि","प्रथम कोटि","द्वितीय कोटि","रासायनिक बलगतिकी","छद्म प्रथम कोटि","आण्विकता"],
    ex:{medicine:["दवा","औषधि"],milk:["दूध का खट्टा","खट्टा दूध"],peroxide:["हाइड्रोजन पेरॉक्साइड","पेरॉक्साइड","कैटेलेज़"],radio:["आयोडीन-131","रेडियोधर्मी क्षय"],jam:["जैम", "इक्षु शर्करा", "चीनी का प्रतीपन", "शर्करा का प्रतीपन"]},
    param:{A0:["सांद्रता"],k:["स्थिरांक"],t:["समय"]},ki:["वेग नियम","वेग स्थिरांक","कोटि","बलगतिकी"],
    o0:["शून्य कोटि"],o1:["प्रथम कोटि"],o2:["द्वितीय कोटि"],hl:["अर्धायु","अर्ध-आयु","अर्धआयु"],tw:["घंट","मिनट","दिन"]},
  te:{law:["వేగ నియమ","వేగ స్థిరాంక","చర్యా క్రమ","శూన్య క్రమ","ప్రథమ క్రమ","ద్వితీయ క్రమ","రసాయన గతిక","మిథ్యా ప్రథమ క్రమ","అణుకత"],
    ex:{medicine:["ఔషధ","మందు"],milk:["పాలు పుల","పులిసిన పాలు"],peroxide:["హైడ్రోజన్ పెరాక్సైడ్","పెరాక్సైడ్","కాటలేజ్"],radio:["అయోడిన్-131","రేడియోధార్మిక క్షయం ఉపమాన"],jam:["జామ్", "చెరకు చక్కెర", "చక్కెర విలోమన"]},
    param:{A0:["గాఢత"],k:["స్థిరాంకం"],t:["సమయం"]},ki:["వేగ నియమ","వేగ స్థిరాంక","చర్యా క్రమ","శూన్య క్రమ","ప్రథమ క్రమ","ద్వితీయ క్రమ"],
    o0:["శూన్య క్రమ"],o1:["ప్రథమ క్రమ"],o2:["ద్వితీయ క్రమ"],hl:["అర్ధ జీవిత కాల","అర్ధాయువు"],tw:["గంట","నిమిష","రోజు"]},
  ta:{law:["வினைவேக விதி","வினைவேக மாறிலி","வினை வகை","பூஜ்ய வகை","முதல் வகை வினை","இரண்டாம் வகை வினை","போலி முதல் வகை","மூலக்கூறு எண்"],
    ex:{medicine:["மருந்து"],milk:["பால் புளி","புளித்த பால்"],peroxide:["ஹைட்ரஜன் பெராக்சைடு","பெராக்சைடு","கேட்டலேஸ்"],radio:["அயோடின்-131","கதிரியக்கச் சிதைவு மாதிரி"],jam:["ஜாம்", "கரும்புச் சர்க்கரை", "சர்க்கரை தலைகீழ"]},
    param:{A0:["செறிவு"],k:["மாறிலி"],t:["நேரம்"]},ki:["வினைவேக விதி","வினைவேக மாறிலி","வினை வகை","பூஜ்ய வகை","முதல் வகை","இரண்டாம் வகை"],
    o0:["பூஜ்ய வகை"],o1:["முதல் வகை"],o2:["இரண்டாம் வகை"],hl:["அரை ஆயுள்"],tw:["மணி","நிமிட","நாள்"]},
  kn:{law:["ದರ ನಿಯಮ","ದರ ಸ್ಥಿರಾಂಕ","ಕ್ರಿಯೆಯ ಕ್ರಮ","ಶೂನ್ಯ ಕ್ರಮ","ಪ್ರಥಮ ಕ್ರಮ","ದ್ವಿತೀಯ ಕ್ರಮ","ರಾಸಾಯನಿಕ ಚಲನಶಾಸ್ತ್ರ","ಹುಸಿ ಪ್ರಥಮ ಕ್ರಮ","ಅಣುಕತೆ"],
    ex:{medicine:["ಔಷಧ"],milk:["ಹಾಲು ಹುಳಿ","ಹುಳಿ ಹಾಲು"],peroxide:["ಹೈಡ್ರೋಜನ್ ಪೆರಾಕ್ಸೈಡ್","ಪೆರಾಕ್ಸೈಡ್","ಕ್ಯಾಟಲೇಸ್"],radio:["ಅಯೋಡಿನ್-131","ವಿಕಿರಣಶೀಲ ಕ್ಷಯ ಮಾದರಿ"],jam:["ಜಾಮ್", "ಕಬ್ಬಿನ ಸಕ್ಕರೆ", "ಸಕ್ಕರೆ ವಿಲೋಮನ"]},
    param:{A0:["ಸಾರತೆ"],k:["ಸ್ಥಿರಾಂಕ"],t:["ಸಮಯ"]},ki:["ದರ ನಿಯಮ","ದರ ಸ್ಥಿರಾಂಕ","ಕ್ರಿಯೆಯ ಕ್ರಮ","ಶೂನ್ಯ ಕ್ರಮ","ಪ್ರಥಮ ಕ್ರಮ","ದ್ವಿತೀಯ ಕ್ರಮ"],
    o0:["ಶೂನ್ಯ ಕ್ರಮ"],o1:["ಪ್ರಥಮ ಕ್ರಮ"],o2:["ದ್ವಿತೀಯ ಕ್ರಮ"],hl:["ಅರ್ಧಾಯುಷ್ಯ","ಅರ್ಧ ಆಯುಷ್ಯ"],tw:["ಗಂಟೆ","ನಿಮಿಷ","ದಿನ"]}
}
});
})(window.TB);
