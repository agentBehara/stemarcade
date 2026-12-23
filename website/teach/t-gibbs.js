// Entropy & Gibbs Free Energy (ΔG = ΔH − TΔS) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='gibbs', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.h1'),tx('gb.h2',{a:'AD'+GBJ+'P'})]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ if(pick([0,1])){ const g=pick([13.8,16.7,21]), t=g-30.5;
   return {q:tx('gb.hq1',{g,a:'AD'+GBJ+'P'}),steps:['ΔG = +'+g+' + (−30.5)','ΔG = '+fmt(t,1)+' kJ'],ans:tx(t<0?'gb.hy':'gb.hn',{g:fmt(t,1)})}; }
  const k=pick(['d','h','p']); return {q:tx('gb.hq2.'+k),steps:[tx('gb.hs1'),tx('gb.hs2')],ans:tx('gb.ha2')}; })()]; }
const F=(v,d)=>(v<0?'−':'')+fmt(Math.abs(v),d==null?(Math.abs(v)>=10?1:2):d);
function calc(p){ const n=(v,d)=>isFinite(+v)?+v:d, dh=n(p.dH,0), ds=n(p.dS,0), T=clamp(n(p.T,298),1,5000), dg=dh-T*ds/1000, ts=ds!==0?dh*1000/ds:NaN;
  const cs=dh<=0&&ds>=0&&!(dh===0&&ds===0)?'always':dh>=0&&ds<=0?'never':dh<0?'low':'high';
  return {dh,ds,T,dg,tds:T*ds/1000,ts,cs,st:dg<-0.05?'yes':dg>0.05?'no':'eq',C:T-273.15}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// equilibrium constant from ΔG° = −RT ln K, kept as log10 K so it never overflows
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹', supN=n=>(n<0?'⁻':'')+String(Math.abs(n)).split('').map(d=>SUPD[d]).join('');
const lgK=(dg,T)=>-dg*1000/(2.303*8.314*T);
const kS=lg=>{ if(!isFinite(lg)) return '—'; if(Math.abs(lg)<4) { const K=Math.pow(10,lg); return fmt(K,K<0.01?4:K<1?3:2); } let e=Math.floor(lg), m=Math.pow(10,lg-e); if(m>=9.95){ m=1; e++; } return fmt(m,1)+' × 10'+supN(e); };
const PAIRS=[[-92.2,-198.7],[178.3,160.6],[131.3,133.7],[-571.6,-326.6],[44,118.8],[-57.2,-175.8],[90.4,128.6],[-196,125.8]];
TB.topic({
id:ID, subj:'chem', ord:50, short:'ΔG = ΔH − TΔS',
hint:[],
route:[{re:'gibbs|free energy|entrop|spontane|feasib|δg|tδs|energ[ií]a libre|entrop[ií]a|espont[aá]ne|factib', kw:'gb', s:12}],   // beats Exothermic & Endothermic's "cold pack / ΔH" words
formula:'ΔG = ΔH − T × ΔS ÷ 1000 · T* = ΔH ÷ ΔS',
params:{ dH:{l:'p.dH',u:'kJ',min:-1000,max:1000,step:0.1}, dS:{l:'p.dS',u:'J/K',min:-500,max:500,step:0.1}, T:{l:'p.T',u:'K',min:100,max:2000,step:1} },
examples:[
  {id:'ice',set:{dH:6,dS:22,T:298}},
  {id:'rust',set:{dH:-824.2,dS:-275,T:298}},
  {id:'salt',set:{dH:3.9,dS:43.4,T:298}},
  {id:'cold',set:{dH:25.7,dS:108.7,T:298}},
  {id:'haber',set:{dH:-92.2,dS:-198.7,T:700}}
],
calc,
vals(p,r,ex){ return [['ΔH',F(r.dh)+' kJ'],['ΔS',F(r.ds)+' J/K'],['T',fmt(r.T)+' K ('+F(r.C)+' °C)'],['T × ΔS',F(r.tds)+' kJ'],['ΔG',F(r.dg)+' kJ'],
  [tx('v.st'),tx('w.'+r.st)],[tx('v.ts'),isFinite(r.ts)&&r.ts>0?fmt(r.ts)+' K':'—'],[tx('v.cs'),tx('k.'+r.cs)],['K',kS(lgK(r.dg,r.T))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pz=v=>v<0?'('+F(v)+')':F(v), N=t=>+String(t).replace('−','-').replace(/,/g,''), eq=(a,b,c)=>Math.abs(N(a)-N(b)-N(c))<1e-6?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=S(['ice','rust','salt','cold','haber'].includes(ex.id)?'st_'+ex.id:'st_def');
  out.push(st+' '+S('data',{dh:F(r.dh),ds:F(r.ds),T:fmt(r.T),C:F(r.C,0)}));
  out.push(S('two'));
  out.push(S('mess',{T:fmt(r.T),ds:pz(r.ds),tds:F(r.tds),dh:F(r.dh),tp:pz(r.tds),q:eq(F(r.dh),F(r.tds),F(r.dg)),dg:F(r.dg)}));
  out.push(S(r.st==='yes'?(ex.id==='rust'?'yesRust':'yes'):r.st==='no'?(ex.id==='haber'?'noHaber':'no'):'bal'));
  const ts=isFinite(r.ts)&&r.ts>0?fmt(r.ts):null;
  out.push(S({always:'always',never:'never',low:'low'}[r.cs]||'high',{ts}));
  out.push(r.cs==='low'||r.cs==='high'?S('tryCross',{ts}):S('tryNo'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){
  const k=tx('x.'+r.cs,{ts:isFinite(r.ts)?fmt(Math.abs(r.ts)):'—'});
  return [tx('t1',{dh:F(r.dh),T:fmt(r.T),ds:F(r.ds),dg:F(r.dg)}),tx('t2.'+r.st,{T:fmt(r.T),c:F(r.C)})+' '+k,tx('t3'),tx('t4.'+ex.id),tx(r.dg<-0.05?'t5f':r.dg>0.05?'t5r':'t5e',{dg:F(r.dg),T:fmt(r.T),K:kS(lgK(r.dg,r.T))}),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const fin=t>=999;
  c.fillStyle=THEME.panel; rr(c,16,16,588,384,14); c.fill(); rr(c,616,16,328,236,14); c.fill(); rr(c,616,264,328,136,14); c.fill();
  // ΔG against T: a straight line, ΔG = ΔH at T = 0, slope −ΔS
  const tsOk=isFinite(r.ts)&&r.ts>0, Tm=Math.ceil(clamp(Math.max(1.4*r.T,tsOk?1.3*r.ts:0,400),400,4000)/100)*100;
  const g=T=>r.dh-T*r.ds/1000, g0=g(0), gm=g(Tm), lo0=Math.min(0,g0,gm), hi0=Math.max(0,g0,gm), pad=Math.max((hi0-lo0)*0.1,1), lo=lo0-pad, hi=hi0+pad;
  const X=T=>80+T/Tm*490, Y=v=>370-(v-lo)/(hi-lo)*290, y0=Y(0);
  c.save(); c.beginPath(); c.rect(80,y0,490,380-y0); c.clip(); c.fillStyle='rgba(61,220,151,0.28)'; c.beginPath(); c.moveTo(X(0),y0); c.lineTo(X(0),Y(g0)); c.lineTo(X(Tm),Y(gm)); c.lineTo(X(Tm),y0); c.closePath(); c.fill(); c.restore();
  c.save(); c.beginPath(); c.rect(80,60,490,y0-60); c.clip(); c.fillStyle='rgba(255,95,168,0.22)'; c.beginPath(); c.moveTo(X(0),y0); c.lineTo(X(0),Y(g0)); c.lineTo(X(Tm),Y(gm)); c.lineTo(X(Tm),y0); c.closePath(); c.fill(); c.restore();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(80,64); c.lineTo(80,372); c.lineTo(574,372); c.stroke();
  c.setLineDash([6,5]); c.beginPath(); c.moveTo(80,y0); c.lineTo(574,y0); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<=4;i++) c.fillText(String(Tm*i/4),X(Tm*i/4),378);
  label(c,'T (K)',560,388,THEME.muted,12); label(c,'ΔG (kJ)',110,48,THEME.muted,12); label(c,'ΔG = 0',560,clamp(y0-14,70,360),THEME.muted,11,'right');
  c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(g0)); c.lineTo(X(Tm),Y(gm)); c.stroke();
  if(tsOk&&r.ts<=Tm){ c.setLineDash([4,4]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.ts),64); c.lineTo(X(r.ts),372); c.stroke(); c.setLineDash([]);
    label(c,'T* = '+fmt(r.ts)+' K',X(r.ts),80,THEME.gold,13); }
  const tm=fin?r.T:Math.min(r.T,r.T*((t%6)/3)), col=r.st==='yes'?THEME.good:r.st==='no'?THEME.force:THEME.gold;
  c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.T),64); c.lineTo(X(r.T),372); c.stroke();
  c.fillStyle=col; c.beginPath(); c.arc(X(tm),Y(g(tm)),9,0,7); c.fill();
  label(c,'T = '+fmt(r.T)+' K',X(r.T),104,col,13);
  label(c,tx('c.yes'),200,clamp(y0+22,80,360),THEME.good,13); label(c,tx('c.no'),450,clamp(y0-22,70,360),THEME.force,13);
  // the four sign cases
  const cells=[['always',0,0,THEME.good],['low',1,0,THEME.gold],['high',0,1,THEME.gold],['never',1,1,THEME.force]];
  label(c,'ΔS > 0',736,34,THEME.ink,12); label(c,'ΔS < 0',866,34,THEME.ink,12); label(c,'ΔH < 0',652,94,THEME.ink,11); label(c,'ΔH > 0',652,188,THEME.ink,11);
  cells.forEach(([k,i,j,cl])=>{ const x=680+i*130, y=54+j*94, on=k===r.cs; c.fillStyle=on?cl:'rgba(120,144,156,0.25)'; c.globalAlpha=on?(fin?0.9:0.7+0.2*Math.sin(t*4)):1; rr(c,x,y,120,84,10); c.fill(); c.globalAlpha=1;
    c.fillStyle=on?'#1e2240':THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('k.'+k),x+60,y+42,112); });
  // the everyday setting
  const vx=780, vy=340, ph=fin?1:((t%6)/6);
  if(ex.id==='ice'){ const s=1-0.5*ph; c.fillStyle='#b3e5fc'; rr(c,vx-30*s,vy+10-50*s,60*s,50*s,8); c.fill(); c.fillStyle='rgba(41,182,246,0.5)'; c.beginPath(); c.ellipse(vx,vy+14,40+40*ph,8,0,0,7); c.fill(); }
  else if(ex.id==='rust'){ c.fillStyle='#90a4ae'; c.fillRect(vx-90,vy-6,180,16); c.beginPath(); c.moveTo(vx+90,vy-6); c.lineTo(vx+110,vy+2); c.lineTo(vx+90,vy+10); c.fill(); c.fillStyle='#78909c'; c.fillRect(vx-100,vy-14,12,32);
    c.fillStyle='#bf5b21'; for(let k=0;k<8;k++){ const on=fin||k<ph*8; if(on){ c.beginPath(); c.arc(vx-70+k*20,vy+2+((k*7)%8)-4,5,0,7); c.fill(); } } }
  else if(ex.id==='salt'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(vx-40,vy-50); c.lineTo(vx-34,vy+40); c.lineTo(vx+34,vy+40); c.lineTo(vx+40,vy-50); c.stroke();
    c.fillStyle='rgba(129,212,250,0.45)'; c.fillRect(vx-36,vy-24,72,62); for(let k=0;k<10;k++){ const a=k*2.4, rad=8+28*ph*((k%5)/5+0.2); c.fillStyle=k%2?'#ffffff':'#a5d6a7'; c.fillRect(vx+rad*Math.cos(a)*0.9-3,vy+16+rad*Math.sin(a)*0.5-3,6,6); } }
  else if(ex.id==='cold'){ c.fillStyle='#4fc3f7'; rr(c,vx-60,vy-34,120,74,16); c.fill(); c.fillStyle='#e1f5fe'; c.font='900 30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('❄',vx,vy+2);
    for(let k=0;k<3;k++){ const u=fin?0.5:((t*0.5+k/3)%1); c.strokeStyle='rgba(179,229,252,'+(1-u)+')'; c.lineWidth=2; c.beginPath(); c.arc(vx,vy+2,40+u*30,0,7); c.stroke(); } }
  if(ex.id==='haber'){ c.fillStyle='#78909c'; c.fillRect(vx-70,vy-10,140,50); c.fillStyle='#546e7a'; c.fillRect(vx-50,vy-50,16,40); c.fillRect(vx+30,vy-60,16,50);
    c.fillStyle='#b0bec5'; rr(c,vx-20,vy-34,40,24,8); c.fill(); c.fillStyle='#263238'; c.font='800 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('NH₃',vx,vy-22);
    for(let k=0;k<3;k++){ const w=fin?0.5:((t*0.4+k/3)%1); c.fillStyle='rgba(236,239,241,'+(0.8-0.7*w)+')'; c.beginPath(); c.arc(vx+46+w*50,vy-58-w*8+3*Math.sin(t+k),4+6*w,0,7); c.fill(); } }
  label(c,tx('c.'+ex.id),vx,284,THEME.ink,12);
  label(c,'K ≈ '+kS(lgK(r.dg,r.T)),480,48,THEME.good,13);
  label(c,tx('ex.'+ex.id).replace(/^\S+\s/,''),vx,388,THEME.muted,12);
  // cards
  const cards=[['ΔH',F(r.dh)+' kJ',THEME.fric],['T × ΔS',F(r.tds)+' kJ',THEME.vel],['ΔG',F(r.dg)+' kJ',col],['T*',tsOk?fmt(r.ts)+' K':'—',THEME.gold]];
  cards.forEach(([A1,B1,cl],i)=>{ const x=16+i*234, w=222; c.fillStyle=THEME.panel; rr(c,x,412,w,112,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A1,x+w/2,438,w-16); c.fillStyle=cl; c.font='900 24px '+CF; c.fillText(B1,x+w/2,480,w-16); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const cur={from:true,q:tx('q1',{dh:F(r.dh),ds:F(r.ds),T:fmt(r.T)}),steps:[`ΔG = ${F(r.dh)} − ${fmt(r.T)} × (${F(r.ds)} ÷ 1000)`,`ΔG = ${F(r.dh)} − (${F(r.tds)}) = ${F(r.dg)} kJ`,tx('s.'+r.st)],
    ans:'ΔG = '+F(r.dg)+' kJ · '+tx('w.'+r.st)};
  const [h2,s2]=pick(PAIRS), T2=pick([298,500,1000,1200]), g2=h2-T2*s2/1000, st2=g2<-0.05?'yes':g2>0.05?'no':'eq';
  const q2={q:tx('q2',{dh:F(h2),ds:F(s2),T:T2}),steps:[`ΔG = ${F(h2)} − ${T2} × (${F(s2)} ÷ 1000)`,`ΔG = ${F(h2)} − (${F(T2*s2/1000)}) = ${F(g2)} kJ`],ans:'ΔG = '+F(g2)+' kJ · '+tx('w.'+st2)};
  const [h3,s3]=pick(PAIRS.filter(([a,b])=>a*b>0)), T3=h3*1000/s3, up=h3>0;
  const q3={q:tx('q3',{dh:F(h3),ds:F(s3)}),steps:['ΔG = 0 → T = ΔH ÷ ΔS',`T = ${F(h3*1000)} ÷ ${F(s3)} = ${fmt(T3)} K`],ans:'T = '+fmt(T3)+' K · '+tx(up?'a3.up':'a3.down')};
  const cs=pick(['always','low','high','never']), hs=cs==='always'||cs==='low'?'neg':'pos', ss=cs==='always'||cs==='high'?'pos':'neg';
  const q4={q:tx('q4',{h:tx('w.'+hs),s:tx('w.'+ss)}),steps:['ΔG = ΔH − TΔS',tx('s4.'+cs)],ans:tx('k.'+cs)};
  // equilibrium constant from ΔG°
  const g5=pick([-11.4,-5.7,-17.1,5.7,11.4,-22.8]), T5=298, l5=lgK(g5,T5);
  const q5={q:tx('q5',{g:F(g5),T:T5}),steps:['ΔG° = −RT ln K → log K = −ΔG° ÷ (2.303 RT)',`log K = ${fmt(-g5*1000)} ÷ (2.303 × 8.314 × ${T5}) = ${fmt(l5,2)}`],ans:'K ≈ '+kS(l5)};
  // ΔG° from K
  const e6=pick([1,2,3,-2,5,-1]), g6=-2.303*8.314*298*e6/1000;
  const q6={q:tx('q6',{K:kS(e6)}),steps:[`ΔG° = −2.303 RT log K = −2.303 × 8.314 × 298 × (${e6}) ÷ 1000`,`ΔG° = ${F(g6)} kJ`],ans:'ΔG° = '+F(g6)+' kJ · '+tx(g6<0?'a6.p':'a6.r')};
  // third law: absolute entropies give ΔS°
  const [e7,P7,R7]=pick([['N₂ + 3H₂ → 2NH₃',[2*192.5],[191.6,3*130.7]],['Ca\u2060CO₃ → Ca\u2060O + CO₂',[39.8,213.7],[92.9]],['H₂O (l) → H₂O (g)',[188.8],[69.9]],['2H₂ + O₂ → 2H₂O (l)',[2*69.9],[2*130.7,205.1]]]), sp=P7.reduce((a,b)=>a+b,0), sr=R7.reduce((a,b)=>a+b,0);
  const q7={q:tx('q7',{e:e7,p:P7.map(v=>fmt(v,1)).join(' + '),r:R7.map(v=>fmt(v,1)).join(' + ')}),steps:[tx('s7a'),`ΔS° = ${fmt(sp,1)} − ${fmt(sr,1)} = ${F(sp-sr)} J/K`],ans:'ΔS° = '+F(sp-sr)+' J/K'};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  nums.forEach(n=>{ const a=after(x,n), neg=/[−–]\s*$/.test(x.raw.slice(Math.max(0,n.at-2),n.at)), v=neg?-Math.abs(n.v):n.v;
    if(/^kj\b/.test(a)||has(a.slice(0,12),KW.kj)){ n.kind='used'; setP('dH',v); }
    else if(/^j\s*\/\s*\(?\s*k|^j\s+k\b|^j\s*k⁻¹/.test(a)){ n.kind='used'; setP('dS',v); }
    else if(/^(°\s*c\b|℃|degrees? c|deg c)/.test(a)||has(a.slice(0,16),KW.cel)){ n.kind='used'; setP('T',v+273.15,'T = '+fmt(v)+' °C = '+fmt(v+273.15)+' K'); }
    else if(/^(k\b|kelvin)/.test(a)||has(a.slice(0,10),KW.kel)){ n.kind='used'; setP('T',v); } });
  if(has(q,KW.room)&&!nums.some(n=>n.kind==='used'&&n.v>50&&n.v<2001)) setP('T',298,tx('und.room')); },
tests:[
  ["en","Gibbs free energy: ice melting at room temperature, 298 K","ice",{"T":298}],
  ["en","is the rusting of iron spontaneous? ΔH = -824.2 kJ, ΔS = -275 J/K","rust",{"dH":-824.2,"dS":-275}],
  ["en","entropy increase when salt dissolves in water at 25 °C","salt",{"T":298.15}],
  ["en","cold pack and Gibbs energy: ammonium nitrate dissolving, ΔH = 25.7 kJ, ΔS = 108.7 J/K, 300 K","cold",{"dH":25.7,"dS":108.7,"T":300}],
  ["es","energía libre de Gibbs: el hielo se funde a 298 K","ice",{"T":298}],
  ["es","entropía en una compresa fría instantánea","cold",{"dH":25.7}],
  ["hi","गिब्स मुक्त ऊर्जा: लोहे पर जंग लगना","rust",{"dH":-824.2}],
  ["te","గిబ్స్ స్వేచ్ఛా శక్తి: నీటిలో ఉప్పు కరగడం","salt",{"dS":43.4}],
  ["ta","கிப்ஸ் கட்டிலா ஆற்றல்: அறை வெப்பநிலையில் பனிக்கட்டி உருகுதல்","ice",{"T":298}],
  ["kn","ಗಿಬ್ಸ್ ಮುಕ್ತ ಶಕ್ತಿ: ಕೋಲ್ಡ್ ಪ್ಯಾಕ್","cold",{"dS":108.7}],
  ["en","Gibbs energy and ln K: ammonia synthesis at 700 K, ΔH = -92.2 kJ, ΔS = -198.7 J/K","haber",{"dH":-92.2,"dS":-198.7,"T":700}],
  ["es","energía libre de Gibbs y ln K: síntesis de amoníaco a 700 K","haber",{"T":700}],
  ["hi","गिब्स मुक्त ऊर्जा और ln K: अमोनिया संश्लेषण","haber",{"T":700}],
  ["te","గిబ్స్ స్వేచ్ఛా శక్తి, ln K: అమ్మోనియా సంశ్లేషణ","haber",{"T":700}],
  ["ta","கிப்ஸ் கட்டிலா ஆற்றல், ln K: அம்மோனியா தொகுப்பு","haber",{"T":700}],
  ["kn","ಗಿಬ್ಸ್ ಮುಕ್ತ ಶಕ್ತಿ ಮತ್ತು ln K: ಅಮೋನಿಯಾ ಸಂಶ್ಲೇಷಣೆ","haber",{"T":700}]
],
i18n:{
 en:{
   "sw.st_ice":"An ice cube sits in a room. Will it melt by itself?","sw.st_rust":"An iron nail sits in damp air. Will it rust by itself?","sw.st_salt":"Salt is stirred into water. Will it dissolve by itself?","sw.st_cold":"An instant cold pack is squeezed: a salt dissolves in water inside it. Will that happen by itself?","sw.st_haber":"A factory joins nitrogen and hydrogen into ammonia. Will that happen by itself?","sw.st_def":"Will this change happen by itself?","sw.data":"Heat change {dh} kJ (kilojoules; minus = heat given out), mess change {ds} J/K, temperature {T} K (kelvin; {C} °C).","sw.two":"Two things make a change go by itself: <b>giving out heat</b>, and getting <b>more spread out</b> (entropy, or \"mess\"). The hotter it is, the more mess counts.","sw.mess":"Mess part: {T} × {ds} ÷ 1000 = {tds} kJ. Score (Gibbs energy): {dh} − {tp} {q} <b>{dg} kJ</b>.","sw.yes":"The score is <b>below zero</b>, so it can happen by itself at this temperature.","sw.yesRust":"The score is <b>below zero</b>, so it can happen by itself at this temperature (though rusting is slow: \"by itself\" does not mean fast).","sw.no":"The score is <b>above zero</b>, so it will not happen by itself here; the opposite change will.","sw.noHaber":"The score is <b>above zero</b>, so it will not happen by itself here; the opposite change will. Factories still run hot for speed, with a catalyst and high pressure.","sw.bal":"The score is about zero: the change and its opposite are <b>balanced</b>.","sw.always":"Heat out and more mess both help, so this works at every temperature.","sw.never":"Heat in and less mess both work against it, so it never happens by itself at any temperature.","sw.low":"Heat helps but mess works against it, so it works only when cool: below about {ts} K.","sw.high":"It needs heat but makes more mess, so it works only when hot enough: above about {ts} K.","sw.tryCross":"Try it: move the temperature slider past {ts} K and watch the dot on the ΔG line cross the zero line.","sw.tryNo":"Try it: move the temperature slider: the dot on the ΔG line moves but never crosses zero. Then try the other sliders.",
  "gb.h1":"Thermodynamic vs kinetic control: ΔG tells whether a reaction can go, not how fast. Diamond → graphite has ΔG < 0 but a huge activation energy, so diamonds last for ever in practice; a mixture of hydrogen and oxygen waits for a spark.",
  "gb.h2":"Coupled reactions: an unfavourable step (ΔG > 0) can be driven by joining it to a very favourable one so the total ΔG is negative. Cells couple reactions to ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ per mole); smelters couple metal-oxide reduction to burning carbon.",
  "gb.hq1":"Glucose + phosphate → glucose 6-phosphate has ΔG = +{g} kJ per mole. The cell couples it to ATP → {a} + Pᵢ (ΔG = −30.5 kJ per mole). What is the overall ΔG?",
  "gb.hy":"ΔG = {g} kJ per mole: spontaneous when coupled",
  "gb.hn":"ΔG = {g} kJ per mole: still not spontaneous",
  "gb.hq2.d":"For diamond → graphite, ΔG = −2.9 kJ per mole. Why do diamonds not turn into graphite?",
  "gb.hq2.h":"For 2 H₂ + O₂ → 2 H₂O, ΔG is very negative. Why can the two gases sit mixed in a balloon for years?",
  "gb.hq2.p":"Burning paper has ΔG < 0. Why doesn't a book catch fire on its own?",
  "gb.hs1":"ΔG < 0 means the products are favoured (thermodynamics)",
  "gb.hs2":"But the rate depends on the activation energy (kinetics)",
  "gb.ha2":"the activation energy is too high: the reaction is under kinetic control",
  "ex.haber":"🏭 Ammonia plant (Haber process): ΔG and K",
  "c.haber":"N₂ + 3H₂ ⇌ 2NH₃ at 700 K",
  "t4.haber":"An ammonia plant (Haber process) makes N₂ + 3H₂ ⇌ 2NH₃ at about 700 K. ΔH < 0 but ΔS < 0, so ΔG turns positive when hot and K becomes small; factories still run hot for speed, with a catalyst and high pressure.",
  "t5f":"ΔG° = −RT ln K: here ΔG = {dg} kJ at {T} K gives K ≈ {K}. K > 1, so at equilibrium the products are favoured; at equilibrium itself ΔG = 0.",
  "t5r":"ΔG° = −RT ln K: here ΔG = {dg} kJ at {T} K gives K ≈ {K}. K < 1, so at equilibrium the reactants are favoured; at equilibrium itself ΔG = 0.",
  "t5e":"ΔG° = −RT ln K: here ΔG ≈ 0 at {T} K, so K ≈ {K}: reactants and products are balanced (ΔG = 0 at equilibrium).",
  "t6":"Third law of thermodynamics: the entropy of a perfect crystal at 0 K is zero. So absolute (standard molar) entropies S° can be measured, and ΔrS° = ΣS°(products) − ΣS°(reactants); gases have high S°, solids low.",
  "q5":"A reaction has ΔG° = {g} kJ/mol at {T} K. Find its equilibrium constant K. (R = 8.314 J/(mol K))",
  "q6":"At 298 K a reaction has K = {K}. Find ΔG°, and say whether products or reactants are favoured.",
  "a6.p":"products favoured",
  "a6.r":"reactants favoured",
  "q7":"Use standard molar entropies (third law) to find ΔrS° for {e}. S° (J/(mol K)): products {p}; reactants {r}.",
  "s7a":"ΔrS° = ΣS°(products) − ΣS°(reactants)",
  "name":"Entropy & Gibbs Free Energy (ΔG = ΔH − TΔS)",
  "fsub":"ΔH in kJ, ΔS in J/K (divide by 1000 to get kJ/K), T in kelvin; ΔG < 0 means the change can happen by itself (spontaneous); T* = ΔH ÷ ΔS is where ΔG = 0",
  "idea":"Two things decide whether a change happens by itself: giving out heat (ΔH < 0) and spreading out into more disorder (ΔS > 0, more entropy). ΔG = ΔH − TΔS weighs them: the hotter it is, the more the entropy term counts. If ΔG is negative, the change is spontaneous, though it may still be slow.",
  "p.dH":"ΔH (enthalpy change)","p.dS":"ΔS (entropy change)","p.T":"temperature T",
  "ex.ice":"🧊 Ice melting at room temperature","ex.rust":"🔩 Rusting of iron","ex.salt":"🧂 Salt dissolving in water","ex.cold":"❄️ Instant cold pack",
  "v.st":"at this T","v.ts":"switch temperature T*","v.cs":"sign case",
  "w.yes":"spontaneous","w.no":"not spontaneous","w.eq":"at equilibrium","w.neg":"negative","w.pos":"positive",
  "k.always":"spontaneous at all T","k.low":"spontaneous at low T","k.high":"spontaneous at high T","k.never":"never spontaneous",
  "x.always":"ΔH < 0 and ΔS > 0: spontaneous at every temperature.","x.never":"ΔH > 0 and ΔS < 0: never spontaneous; only the reverse is.",
  "x.low":"Both are negative: spontaneous only below T* = ΔH ÷ ΔS = {ts} K.","x.high":"Both are positive: spontaneous only above T* = ΔH ÷ ΔS = {ts} K.",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ.",
  "t2.yes":"ΔG < 0: at {T} K ({c} °C) the change can happen by itself (it is spontaneous).",
  "t2.no":"ΔG > 0: at {T} K ({c} °C) it does not happen by itself; the reverse change is spontaneous.",
  "t2.eq":"ΔG ≈ 0: at {T} K ({c} °C) the forward and reverse changes balance (equilibrium).",
  "t3":"Ask: melting ice takes in heat (ΔH > 0), so why does it melt at 25 °C but not at −10 °C? (Above 273 K the TΔS term is bigger than ΔH.)",
  "t4.ice":"Ice melting: ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K per mole. T* = 6000 ÷ 22 ≈ 273 K = 0 °C: above it ice melts, below it water freezes.",
  "t4.rust":"Rusting (4Fe + 3O₂ → 2Fe₂O₃) gives out a lot of heat, while the gas O₂ is used up (ΔS < 0). At room temperature ΔG is strongly negative, yet rusting is slow: spontaneous does not mean fast.",
  "t4.salt":"Dissolving salt takes in a little heat (ΔH ≈ +3.9 kJ), but the ions spread out through the water (ΔS ≈ +43 J/K), so ΔG < 0 and salt dissolves.",
  "t4.cold":"An instant cold pack dissolves ammonium nitrate: it takes in heat (ΔH ≈ +25.7 kJ) and feels cold, but the big entropy gain makes ΔG negative, so it dissolves by itself. Use packs as the label says; do not open them.",
  "c.yes":"ΔG < 0: spontaneous","c.no":"ΔG > 0: not spontaneous",
  "c.ice":"ice → water above 273 K","c.rust":"iron + oxygen → rust","c.salt":"ions spread out","c.cold":"takes in heat, still spontaneous",
  "q1":"On the board: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K. Find ΔG and say whether the change is spontaneous.",
  "s.yes":"ΔG < 0, so it is spontaneous","s.no":"ΔG > 0, so it is not spontaneous","s.eq":"ΔG ≈ 0, so it is at equilibrium",
  "q2":"A reaction has ΔH = {dh} kJ and ΔS = {ds} J/K. Find ΔG at {T} K. Is it spontaneous?",
  "q3":"A reaction has ΔH = {dh} kJ and ΔS = {ds} J/K. At what temperature is ΔG = 0, and on which side is it spontaneous?",
  "a3.up":"spontaneous above this temperature","a3.down":"spontaneous below this temperature",
  "q4":"For a change, ΔH is {h} and ΔS is {s}. At which temperatures is it spontaneous?",
  "s4.always":"−TΔS is negative and ΔH is negative: ΔG < 0 always","s4.low":"ΔH helps but −TΔS hurts: only when T is small","s4.high":"−TΔS helps but ΔH hurts: only when T is large","s4.never":"ΔH and −TΔS are both positive: ΔG > 0 always",
  "und.room":"room temperature → T = 298 K"
 },
 es:{
   "sw.st_ice":"Un cubito de hielo está en una habitación. ¿Se derretirá solo?","sw.st_rust":"Un clavo de hierro está en aire húmedo. ¿Se oxidará solo?","sw.st_salt":"Se remueve sal en agua. ¿Se disolverá sola?","sw.st_cold":"Se aprieta una bolsa de frío instantáneo: dentro, una sal se disuelve en agua. ¿Pasará eso solo?","sw.st_haber":"Una fábrica une nitrógeno e hidrógeno para hacer amoníaco. ¿Pasará eso solo?","sw.st_def":"¿Pasará este cambio solo?","sw.data":"Cambio de calor {dh} kJ (kilojulios; menos = calor que sale), cambio de desorden {ds} J/K, temperatura {T} K (kelvin; {C} °C).","sw.two":"Dos cosas hacen que un cambio ocurra solo: <b>soltar calor</b> y quedar <b>más repartido</b> (entropía, o \"desorden\"). Cuanto más calor hace, más cuenta el desorden.","sw.mess":"Parte del desorden: {T} × {ds} ÷ 1000 = {tds} kJ. Puntuación (energía de Gibbs): {dh} − {tp} {q} <b>{dg} kJ</b>.","sw.yes":"La puntuación está <b>por debajo de cero</b>, así que puede pasar solo a esta temperatura.","sw.yesRust":"La puntuación está <b>por debajo de cero</b>, así que puede pasar solo a esta temperatura (aunque oxidarse es lento: \"solo\" no quiere decir rápido).","sw.no":"La puntuación está <b>por encima de cero</b>, así que aquí no pasará solo; pasará el cambio contrario.","sw.noHaber":"La puntuación está <b>por encima de cero</b>, así que aquí no pasará solo; pasará el cambio contrario. Aun así las fábricas trabajan en caliente para ir rápido, con un catalizador y presión alta.","sw.bal":"La puntuación es casi cero: el cambio y su contrario están <b>equilibrados</b>.","sw.always":"Soltar calor y más desorden ayudan los dos, así que funciona a cualquier temperatura.","sw.never":"Tomar calor y menos desorden van los dos en contra, así que nunca pasa solo a ninguna temperatura.","sw.low":"El calor ayuda pero el desorden va en contra, así que solo funciona en frío: por debajo de unos {ts} K.","sw.high":"Necesita calor pero crea más desorden, así que solo funciona con bastante calor: por encima de unos {ts} K.","sw.tryCross":"Pruébalo: mueve el deslizador de temperatura más allá de {ts} K y mira cómo el punto de la línea ΔG cruza la línea del cero.","sw.tryNo":"Pruébalo: mueve el deslizador de temperatura: el punto de la línea ΔG se mueve pero nunca cruza el cero. Luego prueba los otros deslizadores.",
  "gb.h1":"Control termodinámico frente a cinético: ΔG dice si una reacción puede ocurrir, no a qué velocidad. Diamante → grafito tiene ΔG < 0 pero una energía de activación enorme, así que en la práctica los diamantes duran para siempre; una mezcla de hidrógeno y oxígeno espera una chispa.",
  "gb.h2":"Reacciones acopladas: un paso desfavorable (ΔG > 0) puede impulsarse uniéndolo a uno muy favorable para que el ΔG total sea negativo. Las células acoplan reacciones a ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ por mol); las fundiciones acoplan la reducción de óxidos metálicos a la combustión del carbono.",
  "gb.hq1":"Glucosa + fosfato → glucosa 6-fosfato tiene ΔG = +{g} kJ por mol. La célula la acopla a ATP → {a} + Pᵢ (ΔG = −30.5 kJ por mol). ¿Cuál es el ΔG total?",
  "gb.hy":"ΔG = {g} kJ por mol: espontánea al acoplarse",
  "gb.hn":"ΔG = {g} kJ por mol: aún no es espontánea",
  "gb.hq2.d":"Para diamante → grafito, ΔG = −2.9 kJ por mol. ¿Por qué los diamantes no se convierten en grafito?",
  "gb.hq2.h":"Para 2 H₂ + O₂ → 2 H₂O, ΔG es muy negativo. ¿Por qué los dos gases pueden estar mezclados en un globo durante años?",
  "gb.hq2.p":"Quemar papel tiene ΔG < 0. ¿Por qué un libro no se incendia solo?",
  "gb.hs1":"ΔG < 0 significa que se favorecen los productos (termodinámica)",
  "gb.hs2":"Pero la velocidad depende de la energía de activación (cinética)",
  "gb.ha2":"la energía de activación es demasiado alta: la reacción está bajo control cinético",
  "ex.haber":"🏭 Planta de amoníaco (proceso Haber): ΔG y K",
  "c.haber":"N₂ + 3H₂ ⇌ 2NH₃ a 700 K",
  "t4.haber":"Una planta de amoníaco (proceso Haber) produce N₂ + 3H₂ ⇌ 2NH₃ a unos 700 K. ΔH < 0 pero ΔS < 0, así que en caliente ΔG se vuelve positiva y K pequeña; aun así las fábricas trabajan en caliente por rapidez, con catalizador y alta presión.",
  "t5f":"ΔG° = −RT ln K: aquí ΔG = {dg} kJ a {T} K da K ≈ {K}. K > 1: en el equilibrio predominan los productos; en el propio equilibrio ΔG = 0.",
  "t5r":"ΔG° = −RT ln K: aquí ΔG = {dg} kJ a {T} K da K ≈ {K}. K < 1: en el equilibrio predominan los reactivos; en el propio equilibrio ΔG = 0.",
  "t5e":"ΔG° = −RT ln K: aquí ΔG ≈ 0 a {T} K, así que K ≈ {K}: reactivos y productos están equilibrados (ΔG = 0 en el equilibrio).",
  "t6":"Tercer principio de la termodinámica: la entropía de un cristal perfecto a 0 K es cero. Así se miden entropías absolutas (molares estándar) S°, y ΔrS° = ΣS°(productos) − ΣS°(reactivos); los gases tienen S° alta y los sólidos, baja.",
  "q5":"Una reacción tiene ΔG° = {g} kJ/mol a {T} K. Halla su constante de equilibrio K. (R = 8,314 J/(mol K))",
  "q6":"A 298 K una reacción tiene K = {K}. Halla ΔG° y di si predominan los productos o los reactivos.",
  "a6.p":"predominan los productos",
  "a6.r":"predominan los reactivos",
  "q7":"Usa las entropías molares estándar (tercer principio) para hallar ΔrS° de {e}. S° (J/(mol K)): productos {p}; reactivos {r}.",
  "s7a":"ΔrS° = ΣS°(productos) − ΣS°(reactivos)",
  "name":"Entropía y energía libre de Gibbs (ΔG = ΔH − TΔS)",
  "fsub":"ΔH en kJ, ΔS en J/K (divide entre 1000 para tener kJ/K), T en kelvin; ΔG < 0 significa que el cambio ocurre por sí solo (espontáneo); T* = ΔH ÷ ΔS es donde ΔG = 0",
  "idea":"Dos cosas deciden si un cambio ocurre por sí solo: desprender calor (ΔH < 0) y dispersarse en más desorden (ΔS > 0, más entropía). ΔG = ΔH − TΔS las pondera: cuanto más caliente, más cuenta el término de entropía. Si ΔG es negativo, el cambio es espontáneo, aunque puede ser lento.",
  "p.dH":"ΔH (variación de entalpía)","p.dS":"ΔS (variación de entropía)","p.T":"temperatura T",
  "ex.ice":"🧊 Hielo que se funde a temperatura ambiente","ex.rust":"🔩 Oxidación del hierro","ex.salt":"🧂 Sal que se disuelve en agua","ex.cold":"❄️ Compresa fría instantánea",
  "v.st":"a esta T","v.ts":"temperatura de cambio T*","v.cs":"caso de signos",
  "w.yes":"espontáneo","w.no":"no espontáneo","w.eq":"en equilibrio","w.neg":"negativo","w.pos":"positivo",
  "k.always":"espontáneo a toda T","k.low":"espontáneo a T baja","k.high":"espontáneo a T alta","k.never":"nunca espontáneo",
  "x.always":"ΔH < 0 y ΔS > 0: espontáneo a cualquier temperatura.","x.never":"ΔH > 0 y ΔS < 0: nunca espontáneo; solo lo es el inverso.",
  "x.low":"Ambos negativos: espontáneo solo por debajo de T* = ΔH ÷ ΔS = {ts} K.","x.high":"Ambos positivos: espontáneo solo por encima de T* = ΔH ÷ ΔS = {ts} K.",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ.",
  "t2.yes":"ΔG < 0: a {T} K ({c} °C) el cambio ocurre por sí solo (es espontáneo).",
  "t2.no":"ΔG > 0: a {T} K ({c} °C) no ocurre por sí solo; el cambio inverso es el espontáneo.",
  "t2.eq":"ΔG ≈ 0: a {T} K ({c} °C) el cambio directo y el inverso se equilibran.",
  "t3":"Pregunta: fundir hielo absorbe calor (ΔH > 0); ¿por qué se funde a 25 °C pero no a −10 °C? (Por encima de 273 K el término TΔS supera a ΔH.)",
  "t4.ice":"Fusión del hielo: ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K por mol. T* = 6000 ÷ 22 ≈ 273 K = 0 °C: por encima el hielo se funde, por debajo el agua se congela.",
  "t4.rust":"La oxidación del hierro (4Fe + 3O₂ → 2Fe₂O₃) desprende mucho calor, mientras se consume el gas O₂ (ΔS < 0). A temperatura ambiente ΔG es muy negativo, pero la oxidación es lenta: espontáneo no significa rápido.",
  "t4.salt":"Disolver sal absorbe un poco de calor (ΔH ≈ +3.9 kJ), pero los iones se dispersan por el agua (ΔS ≈ +43 J/K), así que ΔG < 0 y la sal se disuelve.",
  "t4.cold":"Una compresa fría instantánea disuelve nitrato de amonio: absorbe calor (ΔH ≈ +25.7 kJ) y se siente fría, pero la gran ganancia de entropía hace ΔG negativo, así que se disuelve sola. Usa las compresas como indica la etiqueta; no las abras.",
  "c.yes":"ΔG < 0: espontáneo","c.no":"ΔG > 0: no espontáneo",
  "c.ice":"hielo → agua sobre 273 K","c.rust":"hierro + oxígeno → óxido","c.salt":"los iones se dispersan","c.cold":"absorbe calor y aun así es espontáneo",
  "q1":"En la pizarra: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K. Halla ΔG y di si el cambio es espontáneo.",
  "s.yes":"ΔG < 0, así que es espontáneo","s.no":"ΔG > 0, así que no es espontáneo","s.eq":"ΔG ≈ 0, así que está en equilibrio",
  "q2":"Una reacción tiene ΔH = {dh} kJ y ΔS = {ds} J/K. Halla ΔG a {T} K. ¿Es espontánea?",
  "q3":"Una reacción tiene ΔH = {dh} kJ y ΔS = {ds} J/K. ¿A qué temperatura ΔG = 0 y de qué lado es espontánea?",
  "a3.up":"espontánea por encima de esa temperatura","a3.down":"espontánea por debajo de esa temperatura",
  "q4":"En un cambio, ΔH es {h} y ΔS es {s}. ¿A qué temperaturas es espontáneo?",
  "s4.always":"−TΔS es negativo y ΔH es negativo: ΔG < 0 siempre","s4.low":"ΔH ayuda pero −TΔS perjudica: solo con T pequeña","s4.high":"−TΔS ayuda pero ΔH perjudica: solo con T grande","s4.never":"ΔH y −TΔS son positivos: ΔG > 0 siempre",
  "und.room":"temperatura ambiente → T = 298 K"
 },
 hi:{
   "sw.st_ice":"एक कमरे में बर्फ़ का टुकड़ा रखा है। क्या यह अपने आप पिघलेगा?","sw.st_rust":"नम हवा में लोहे की कील रखी है। क्या इसमें अपने आप जंग लगेगी?","sw.st_salt":"पानी में नमक घोला जाता है। क्या यह अपने आप घुलेगा?","sw.st_cold":"इंस्टेंट कोल्ड पैक दबाया जाता है: उसके अंदर एक लवण पानी में घुलता है। क्या यह अपने आप होगा?","sw.st_haber":"एक कारखाना नाइट्रोजन और हाइड्रोजन को जोड़कर अमोनिया बनाता है। क्या यह अपने आप होगा?","sw.st_def":"क्या यह बदलाव अपने आप होगा?","sw.data":"ऊष्मा परिवर्तन {dh} kJ (किलोजूल; ऋण = ऊष्मा बाहर निकली), बिखराव परिवर्तन {ds} J/K, तापमान {T} K (केल्विन; {C} °C)।","sw.two":"दो चीज़ें बदलाव को अपने आप होने देती हैं: <b>ऊष्मा देना</b>, और <b>ज़्यादा बिखरना</b> (एन्ट्रॉपी, या \"बिखराव\")। जितनी ज़्यादा गरमी, बिखराव उतना ज़्यादा मायने रखता है।","sw.mess":"बिखराव वाला भाग: {T} × {ds} ÷ 1000 = {tds} kJ। अंक (गिब्स ऊर्जा): {dh} − {tp} {q} <b>{dg} kJ</b>।","sw.yes":"अंक <b>शून्य से कम</b> है, इसलिए इस तापमान पर यह अपने आप हो सकता है।","sw.yesRust":"अंक <b>शून्य से कम</b> है, इसलिए इस तापमान पर यह अपने आप हो सकता है (हालाँकि जंग धीरे लगती है: \"अपने आप\" का अर्थ तेज़ नहीं)।","sw.no":"अंक <b>शून्य से ज़्यादा</b> है, इसलिए यहाँ यह अपने आप नहीं होगा; उल्टा बदलाव होगा।","sw.noHaber":"अंक <b>शून्य से ज़्यादा</b> है, इसलिए यहाँ यह अपने आप नहीं होगा; उल्टा बदलाव होगा। फिर भी कारखाने तेज़ी के लिए उत्प्रेरक और ऊँचे दाब के साथ गरम पर चलते हैं।","sw.bal":"अंक लगभग शून्य है: बदलाव और उसका उल्टा <b>संतुलित</b> हैं।","sw.always":"ऊष्मा देना और ज़्यादा बिखराव दोनों मदद करते हैं, इसलिए यह हर तापमान पर होता है।","sw.never":"ऊष्मा लेना और कम बिखराव दोनों इसके ख़िलाफ़ हैं, इसलिए यह किसी भी तापमान पर अपने आप नहीं होता।","sw.low":"ऊष्मा मदद करती है पर बिखराव ख़िलाफ़ है, इसलिए यह केवल ठंडक में होता है: लगभग {ts} K से नीचे।","sw.high":"इसे ऊष्मा चाहिए पर यह बिखराव बढ़ाता है, इसलिए यह केवल काफ़ी गरम होने पर होता है: लगभग {ts} K से ऊपर।","sw.tryCross":"करके देखो: तापमान स्लाइडर को {ts} K से आगे ले जाओ और ΔG रेखा पर बिंदु को शून्य रेखा पार करते देखो।","sw.tryNo":"करके देखो: तापमान स्लाइडर खिसकाओ: ΔG रेखा पर बिंदु चलता है पर कभी शून्य पार नहीं करता। फिर दूसरे स्लाइडर आज़माओ।",
  "gb.h1":"ऊष्मागतिक बनाम गतिक नियंत्रण: ΔG बताता है कि अभिक्रिया हो सकती है या नहीं, यह नहीं कि कितनी तेज़। हीरा → ग्रेफ़ाइट का ΔG < 0 है पर सक्रियण ऊर्जा बहुत अधिक है, इसलिए हीरे व्यवहार में सदा बने रहते हैं; हाइड्रोजन और ऑक्सीजन का मिश्रण चिंगारी की प्रतीक्षा करता है।",
  "gb.h2":"युग्मित अभिक्रियाएँ: एक प्रतिकूल चरण (ΔG > 0) को बहुत अनुकूल चरण से जोड़कर चलाया जा सकता है ताकि कुल ΔG ऋणात्मक हो। कोशिकाएँ अभिक्रियाओं को ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ प्रति मोल) से जोड़ती हैं; प्रगलक धातु ऑक्साइड के अपचयन को कार्बन के दहन से जोड़ते हैं।",
  "gb.hq1":"ग्लूकोज़ + फॉस्फेट → ग्लूकोज़ 6-फॉस्फेट का ΔG = +{g} kJ प्रति मोल है। कोशिका इसे ATP → {a} + Pᵢ (ΔG = −30.5 kJ प्रति मोल) से जोड़ती है। कुल ΔG क्या है?",
  "gb.hy":"ΔG = {g} kJ प्रति मोल: जोड़ने पर स्वतः प्रवर्तित",
  "gb.hn":"ΔG = {g} kJ प्रति मोल: अब भी स्वतः प्रवर्तित नहीं",
  "gb.hq2.d":"हीरा → ग्रेफ़ाइट के लिए ΔG = −2.9 kJ प्रति मोल। हीरे ग्रेफ़ाइट क्यों नहीं बन जाते?",
  "gb.hq2.h":"2 H₂ + O₂ → 2 H₂O का ΔG बहुत ऋणात्मक है। दोनों गैसें गुब्बारे में वर्षों तक मिली क्यों रह सकती हैं?",
  "gb.hq2.p":"कागज़ जलने का ΔG < 0 है। किताब अपने आप आग क्यों नहीं पकड़ती?",
  "gb.hs1":"ΔG < 0 का अर्थ है उत्पाद अनुकूल हैं (ऊष्मागतिकी)",
  "gb.hs2":"पर दर सक्रियण ऊर्जा पर निर्भर है (गतिकी)",
  "gb.ha2":"सक्रियण ऊर्जा बहुत अधिक है: अभिक्रिया गतिक नियंत्रण में है",
  "ex.haber":"🏭 अमोनिया संयंत्र (हाबर प्रक्रम): ΔG और K",
  "c.haber":"N₂ + 3H₂ ⇌ 2NH₃, 700 K पर",
  "t4.haber":"अमोनिया संयंत्र (हाबर प्रक्रम) लगभग 700 K पर N₂ + 3H₂ ⇌ 2NH₃ बनाता है। ΔH < 0 पर ΔS < 0 भी, इसलिए गरम होने पर ΔG धनात्मक और K छोटा हो जाता है; फिर भी कारखाने गति के लिए उत्प्रेरक और उच्च दाब के साथ गरम ताप पर चलते हैं।",
  "t5f":"ΔG° = −RT ln K: यहाँ {T} K पर ΔG = {dg} kJ से K ≈ {K}। K > 1, इसलिए साम्य पर उत्पाद अधिक; साम्य पर स्वयं ΔG = 0।",
  "t5r":"ΔG° = −RT ln K: यहाँ {T} K पर ΔG = {dg} kJ से K ≈ {K}। K < 1, इसलिए साम्य पर अभिकारक अधिक; साम्य पर स्वयं ΔG = 0।",
  "t5e":"ΔG° = −RT ln K: यहाँ {T} K पर ΔG ≈ 0, इसलिए K ≈ {K}: अभिकारक और उत्पाद संतुलित हैं (साम्य पर ΔG = 0)।",
  "t6":"ऊष्मागतिकी का तृतीय नियम: 0 K पर पूर्ण क्रिस्टल की एन्ट्रॉपी शून्य होती है। इसलिए निरपेक्ष (मानक मोलर) एन्ट्रॉपी S° मापी जा सकती है, और ΔrS° = ΣS°(उत्पाद) − ΣS°(अभिकारक); गैसों की S° अधिक, ठोसों की कम।",
  "q5":"किसी अभिक्रिया का {T} K पर ΔG° = {g} kJ/मोल है। इसका साम्य स्थिरांक K ज्ञात कीजिए। (R = 8.314 J/(मोल K))",
  "q6":"298 K पर किसी अभिक्रिया का K = {K} है। ΔG° ज्ञात कीजिए और बताइए कि उत्पाद अधिक होंगे या अभिकारक।",
  "a6.p":"उत्पाद अधिक",
  "a6.r":"अभिकारक अधिक",
  "q7":"मानक मोलर एन्ट्रॉपी (तृतीय नियम) से {e} का ΔrS° ज्ञात कीजिए। S° (J/(मोल K)): उत्पाद {p}; अभिकारक {r}।",
  "s7a":"ΔrS° = ΣS°(उत्पाद) − ΣS°(अभिकारक)",
  "name":"एन्ट्रॉपी और गिब्स मुक्त ऊर्जा (ΔG = ΔH − TΔS)",
  "fsub":"ΔH kJ में, ΔS J/K में (kJ/K के लिए 1000 से भाग दें), T केल्विन में; ΔG < 0 का अर्थ है परिवर्तन अपने आप हो सकता है (स्वतः प्रवर्तित); T* = ΔH ÷ ΔS पर ΔG = 0",
  "idea":"कोई परिवर्तन अपने आप होगा या नहीं, यह दो बातें तय करती हैं: ऊष्मा निकलना (ΔH < 0) और अधिक अव्यवस्था में फैलना (ΔS > 0, अधिक एन्ट्रॉपी)। ΔG = ΔH − TΔS दोनों को तौलता है: जितना गरम, एन्ट्रॉपी पद उतना भारी। ΔG ऋणात्मक हो तो परिवर्तन स्वतः प्रवर्तित है, भले ही धीमा हो।",
  "p.dH":"ΔH (एन्थैल्पी परिवर्तन)","p.dS":"ΔS (एन्ट्रॉपी परिवर्तन)","p.T":"ताप T",
  "ex.ice":"🧊 कमरे के ताप पर बर्फ पिघलना","ex.rust":"🔩 लोहे पर जंग लगना","ex.salt":"🧂 पानी में नमक घुलना","ex.cold":"❄️ तुरंत ठंडा करने वाला पैक",
  "v.st":"इस ताप पर","v.ts":"बदलाव ताप T*","v.cs":"चिह्नों की स्थिति",
  "w.yes":"स्वतः प्रवर्तित","w.no":"स्वतः प्रवर्तित नहीं","w.eq":"साम्यावस्था में","w.neg":"ऋणात्मक","w.pos":"धनात्मक",
  "k.always":"हर ताप पर स्वतः","k.low":"कम ताप पर स्वतः","k.high":"ऊँचे ताप पर स्वतः","k.never":"कभी स्वतः नहीं",
  "x.always":"ΔH < 0 और ΔS > 0: हर ताप पर स्वतः प्रवर्तित।","x.never":"ΔH > 0 और ΔS < 0: कभी स्वतः प्रवर्तित नहीं; केवल उलटा परिवर्तन होता है।",
  "x.low":"दोनों ऋणात्मक: केवल T* = ΔH ÷ ΔS = {ts} K से नीचे स्वतः प्रवर्तित।","x.high":"दोनों धनात्मक: केवल T* = ΔH ÷ ΔS = {ts} K से ऊपर स्वतः प्रवर्तित।",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ।",
  "t2.yes":"ΔG < 0: {T} K ({c} °C) पर परिवर्तन अपने आप हो सकता है (स्वतः प्रवर्तित)।",
  "t2.no":"ΔG > 0: {T} K ({c} °C) पर यह अपने आप नहीं होता; उलटा परिवर्तन स्वतः प्रवर्तित है।",
  "t2.eq":"ΔG ≈ 0: {T} K ({c} °C) पर आगे और उलटे परिवर्तन संतुलित हैं (साम्यावस्था)।",
  "t3":"पूछिए: बर्फ पिघलने में ऊष्मा लगती है (ΔH > 0), फिर भी वह 25 °C पर पिघलती है पर −10 °C पर नहीं, क्यों? (273 K से ऊपर TΔS पद ΔH से बड़ा हो जाता है।)",
  "t4.ice":"बर्फ का पिघलना: प्रति मोल ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K। T* = 6000 ÷ 22 ≈ 273 K = 0 °C: इसके ऊपर बर्फ पिघलती है, नीचे पानी जमता है।",
  "t4.rust":"जंग लगना (4Fe + 3O₂ → 2Fe₂O₃) बहुत ऊष्मा देता है, जबकि O₂ गैस खर्च होती है (ΔS < 0)। कमरे के ताप पर ΔG बहुत ऋणात्मक है, फिर भी जंग धीरे लगती है: स्वतः प्रवर्तित का अर्थ तेज़ नहीं।",
  "t4.salt":"नमक घुलने में थोड़ी ऊष्मा लगती है (ΔH ≈ +3.9 kJ), पर आयन पानी में फैल जाते हैं (ΔS ≈ +43 J/K), इसलिए ΔG < 0 और नमक घुल जाता है।",
  "t4.cold":"तुरंत ठंडा करने वाले पैक में अमोनियम नाइट्रेट घुलता है: यह ऊष्मा लेता है (ΔH ≈ +25.7 kJ) और ठंडा लगता है, पर एन्ट्रॉपी की बड़ी बढ़त ΔG को ऋणात्मक बनाती है, इसलिए यह अपने आप घुलता है। पैक लेबल के अनुसार ही इस्तेमाल करें; उन्हें खोलें नहीं।",
  "c.yes":"ΔG < 0: स्वतः प्रवर्तित","c.no":"ΔG > 0: स्वतः नहीं",
  "c.ice":"273 K से ऊपर बर्फ → पानी","c.rust":"लोहा + ऑक्सीजन → जंग","c.salt":"आयन फैल जाते हैं","c.cold":"ऊष्मा लेता है, फिर भी स्वतः",
  "q1":"बोर्ड पर: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K। ΔG ज्ञात कीजिए और बताइए कि परिवर्तन स्वतः प्रवर्तित है या नहीं।",
  "s.yes":"ΔG < 0, इसलिए स्वतः प्रवर्तित","s.no":"ΔG > 0, इसलिए स्वतः प्रवर्तित नहीं","s.eq":"ΔG ≈ 0, इसलिए साम्यावस्था में",
  "q2":"एक अभिक्रिया का ΔH = {dh} kJ और ΔS = {ds} J/K है। {T} K पर ΔG ज्ञात कीजिए। क्या यह स्वतः प्रवर्तित है?",
  "q3":"एक अभिक्रिया का ΔH = {dh} kJ और ΔS = {ds} J/K है। किस ताप पर ΔG = 0 होगा, और किस ओर यह स्वतः प्रवर्तित है?",
  "a3.up":"इस ताप से ऊपर स्वतः प्रवर्तित","a3.down":"इस ताप से नीचे स्वतः प्रवर्तित",
  "q4":"किसी परिवर्तन में ΔH {h} और ΔS {s} है। यह किन तापों पर स्वतः प्रवर्तित है?",
  "s4.always":"−TΔS ऋणात्मक और ΔH ऋणात्मक: ΔG < 0 हमेशा","s4.low":"ΔH मदद करता है पर −TΔS विरोध करता है: केवल कम T पर","s4.high":"−TΔS मदद करता है पर ΔH विरोध करता है: केवल ऊँचे T पर","s4.never":"ΔH और −TΔS दोनों धनात्मक: ΔG > 0 हमेशा",
  "und.room":"कमरे का ताप → T = 298 K"
 },
 te:{
   "sw.st_ice":"ఒక గదిలో మంచు ముక్క ఉంది. అది తనంతట తానే కరుగుతుందా?","sw.st_rust":"తేమ గాలిలో ఇనుప మేకు ఉంది. అది తనంతట తానే తుప్పు పడుతుందా?","sw.st_salt":"నీటిలో ఉప్పు కలుపుతారు. అది తనంతట తానే కరుగుతుందా?","sw.st_cold":"ఇన్‌స్టంట్ కోల్డ్ ప్యాక్‌ను నొక్కుతారు: లోపల ఒక లవణం నీటిలో కరుగుతుంది. అది తనంతట తానే జరుగుతుందా?","sw.st_haber":"ఒక కర్మాగారం నైట్రోజన్, హైడ్రోజన్‌లను కలిపి అమ్మోనియా తయారుచేస్తుంది. అది తనంతట తానే జరుగుతుందా?","sw.st_def":"ఈ మార్పు తనంతట తానే జరుగుతుందా?","sw.data":"ఉష్ణ మార్పు {dh} kJ (కిలోజౌల్‌లు; మైనస్ = బయటకు వచ్చిన వేడి), చెదురు మార్పు {ds} J/K, ఉష్ణోగ్రత {T} K (కెల్విన్; {C} °C).","sw.two":"రెండు విషయాలు మార్పును తనంతట తానే జరిగేలా చేస్తాయి: <b>వేడిని వదలడం</b>, <b>ఎక్కువగా చెదిరిపోవడం</b> (ఎంట్రోపీ, లేదా \"చెదురు\"). ఎంత వేడిగా ఉంటే, చెదురు అంత ఎక్కువ లెక్కలోకి వస్తుంది.","sw.mess":"చెదురు భాగం: {T} × {ds} ÷ 1000 = {tds} kJ. స్కోరు (గిబ్స్ శక్తి): {dh} − {tp} {q} <b>{dg} kJ</b>.","sw.yes":"స్కోరు <b>సున్నా కంటే తక్కువ</b>, కాబట్టి ఈ ఉష్ణోగ్రత వద్ద ఇది తనంతట తానే జరగగలదు.","sw.yesRust":"స్కోరు <b>సున్నా కంటే తక్కువ</b>, కాబట్టి ఈ ఉష్ణోగ్రత వద్ద ఇది తనంతట తానే జరగగలదు (అయితే తుప్పు నెమ్మదిగా పడుతుంది: \"తనంతట తానే\" అంటే వేగంగా అని కాదు).","sw.no":"స్కోరు <b>సున్నా కంటే ఎక్కువ</b>, కాబట్టి ఇక్కడ ఇది తనంతట తానే జరగదు; వ్యతిరేక మార్పు జరుగుతుంది.","sw.noHaber":"స్కోరు <b>సున్నా కంటే ఎక్కువ</b>, కాబట్టి ఇక్కడ ఇది తనంతట తానే జరగదు; వ్యతిరేక మార్పు జరుగుతుంది. అయినా కర్మాగారాలు వేగం కోసం ఉత్ప్రేరకం, అధిక పీడనంతో వేడిగానే నడుస్తాయి.","sw.bal":"స్కోరు దాదాపు సున్నా: మార్పు, దాని వ్యతిరేకం <b>సమతుల్యంగా</b> ఉన్నాయి.","sw.always":"వేడి వదలడం, ఎక్కువ చెదురు రెండూ సాయపడతాయి, కాబట్టి ఇది ప్రతి ఉష్ణోగ్రత వద్దా జరుగుతుంది.","sw.never":"వేడి తీసుకోవడం, తక్కువ చెదురు రెండూ దానికి వ్యతిరేకం, కాబట్టి ఇది ఏ ఉష్ణోగ్రత వద్దా తనంతట తానే జరగదు.","sw.low":"వేడి సాయపడుతుంది కానీ చెదురు వ్యతిరేకం, కాబట్టి ఇది చల్లగా ఉన్నప్పుడే జరుగుతుంది: సుమారు {ts} K కంటే కింద.","sw.high":"దీనికి వేడి కావాలి కానీ చెదురు పెంచుతుంది, కాబట్టి తగినంత వేడిగా ఉన్నప్పుడే జరుగుతుంది: సుమారు {ts} K కంటే పైన.","sw.tryCross":"ప్రయత్నించు: ఉష్ణోగ్రత స్లైడర్‌ను {ts} K దాటించి, ΔG గీత మీది చుక్క సున్నా గీతను దాటడం చూడు.","sw.tryNo":"ప్రయత్నించు: ఉష్ణోగ్రత స్లైడర్ జరుపు: ΔG గీత మీది చుక్క కదులుతుంది కానీ ఎప్పుడూ సున్నాను దాటదు. తర్వాత మిగతా స్లైడర్లు ప్రయత్నించు.",
  "gb.h1":"ఉష్ణగతిక వర్సెస్ గతిక నియంత్రణ: చర్య జరగగలదా అని ΔG చెబుతుంది, ఎంత వేగంగా అని కాదు. వజ్రం → గ్రాఫైట్‌కు ΔG < 0 కానీ ఉత్తేజిత శక్తి చాలా ఎక్కువ, కాబట్టి ఆచరణలో వజ్రాలు శాశ్వతం; హైడ్రోజన్, ఆక్సిజన్ మిశ్రమం నిప్పురవ్వ కోసం ఎదురుచూస్తుంది.",
  "gb.h2":"యుగ్మ చర్యలు: అననుకూల దశను (ΔG > 0) చాలా అనుకూల దశతో జోడించి మొత్తం ΔG రుణాత్మకమయ్యేలా నడపవచ్చు. కణాలు చర్యలను ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ ప్రతి మోల్) తో జోడిస్తాయి; ద్రవీకరణ కర్మాగారాలు లోహ ఆక్సైడ్ క్షయకరణను కార్బన్ దహనంతో జోడిస్తాయి.",
  "gb.hq1":"గ్లూకోజ్ + ఫాస్ఫేట్ → గ్లూకోజ్ 6-ఫాస్ఫేట్‌కు ΔG = +{g} kJ ప్రతి మోల్. కణం దీన్ని ATP → {a} + Pᵢ (ΔG = −30.5 kJ ప్రతి మోల్) తో జోడిస్తుంది. మొత్తం ΔG ఎంత?",
  "gb.hy":"ΔG = {g} kJ ప్రతి మోల్: జోడిస్తే స్వయంచాలకం",
  "gb.hn":"ΔG = {g} kJ ప్రతి మోల్: ఇంకా స్వయంచాలకం కాదు",
  "gb.hq2.d":"వజ్రం → గ్రాఫైట్‌కు ΔG = −2.9 kJ ప్రతి మోల్. వజ్రాలు గ్రాఫైట్‌గా ఎందుకు మారవు?",
  "gb.hq2.h":"2 H₂ + O₂ → 2 H₂O కు ΔG చాలా రుణాత్మకం. రెండు వాయువులు బెలూన్‌లో సంవత్సరాలు ఎందుకు కలిసి ఉండగలవు?",
  "gb.hq2.p":"కాగితం మండడానికి ΔG < 0. పుస్తకం తనంతట తానే ఎందుకు మండదు?",
  "gb.hs1":"ΔG < 0 అంటే ఉత్పన్నాలు అనుకూలం (ఉష్ణగతికశాస్త్రం)",
  "gb.hs2":"కానీ వేగం ఉత్తేజిత శక్తిపై ఆధారపడుతుంది (గతికశాస్త్రం)",
  "gb.ha2":"ఉత్తేజిత శక్తి చాలా ఎక్కువ: చర్య గతిక నియంత్రణలో ఉంది",
  "ex.haber":"🏭 అమ్మోనియా కర్మాగారం (హేబర్ విధానం): ΔG, K",
  "c.haber":"700 K వద్ద N₂ + 3H₂ ⇌ 2NH₃",
  "t4.haber":"అమ్మోనియా కర్మాగారం (హేబర్ విధానం) సుమారు 700 K వద్ద N₂ + 3H₂ ⇌ 2NH₃ తయారుచేస్తుంది. ΔH < 0 అయినా ΔS < 0, కాబట్టి వేడిగా ఉన్నప్పుడు ΔG ధనాత్మకమై K చిన్నదవుతుంది; అయినా వేగం కోసం ఉత్ప్రేరకం, అధిక పీడనంతో వేడిగానే నడుపుతారు.",
  "t5f":"ΔG° = −RT ln K: ఇక్కడ {T} K వద్ద ΔG = {dg} kJ వల్ల K ≈ {K}. K > 1, కాబట్టి సమతాస్థితిలో ఉత్పన్నాలు ఎక్కువ; సమతాస్థితిలో ΔG = 0.",
  "t5r":"ΔG° = −RT ln K: ఇక్కడ {T} K వద్ద ΔG = {dg} kJ వల్ల K ≈ {K}. K < 1, కాబట్టి సమతాస్థితిలో క్రియాజనకాలు ఎక్కువ; సమతాస్థితిలో ΔG = 0.",
  "t5e":"ΔG° = −RT ln K: ఇక్కడ {T} K వద్ద ΔG ≈ 0, కాబట్టి K ≈ {K}: క్రియాజనకాలు, ఉత్పన్నాలు సమతుల్యంగా ఉంటాయి (సమతాస్థితిలో ΔG = 0).",
  "t6":"ఉష్ణగతిక శాస్త్ర మూడవ నియమం: 0 K వద్ద పరిపూర్ణ స్ఫటికం ఎంట్రోపీ సున్నా. కాబట్టి పరమ (ప్రమాణ మోలార్) ఎంట్రోపీలు S° కొలవవచ్చు, ΔrS° = ΣS°(ఉత్పన్నాలు) − ΣS°(క్రియాజనకాలు); వాయువులకు S° ఎక్కువ, ఘనాలకు తక్కువ.",
  "q5":"ఒక చర్యకు {T} K వద్ద ΔG° = {g} kJ/మోల్. దాని సమతాస్థితి స్థిరాంకం K కనుగొనండి. (R = 8.314 J/(మోల్ K))",
  "q6":"298 K వద్ద ఒక చర్యకు K = {K}. ΔG° కనుగొని, ఉత్పన్నాలు ఎక్కువా క్రియాజనకాలు ఎక్కువా చెప్పండి.",
  "a6.p":"ఉత్పన్నాలు ఎక్కువ",
  "a6.r":"క్రియాజనకాలు ఎక్కువ",
  "q7":"ప్రమాణ మోలార్ ఎంట్రోపీలతో (మూడవ నియమం) {e} కు ΔrS° కనుగొనండి. S° (J/(మోల్ K)): ఉత్పన్నాలు {p}; క్రియాజనకాలు {r}.",
  "s7a":"ΔrS° = ΣS°(ఉత్పన్నాలు) − ΣS°(క్రియాజనకాలు)",
  "name":"ఎంట్రోపీ, గిబ్స్ స్వేచ్ఛా శక్తి (ΔG = ΔH − TΔS)",
  "fsub":"ΔH kJ లో, ΔS J/K లో (kJ/K కోసం 1000 తో భాగించండి), T కెల్విన్‌లో; ΔG < 0 అంటే మార్పు తనంతట తానే జరగగలదు (అయత్నీకృతం); T* = ΔH ÷ ΔS వద్ద ΔG = 0",
  "idea":"ఒక మార్పు తనంతట తానే జరుగుతుందో లేదో రెండు అంశాలు నిర్ణయిస్తాయి: ఉష్ణం విడుదల (ΔH < 0), ఎక్కువ అస్తవ్యస్తతలోకి వ్యాపించడం (ΔS > 0, ఎక్కువ ఎంట్రోపీ). ΔG = ΔH − TΔS రెండింటినీ తూచుతుంది: ఎంత వేడిగా ఉంటే ఎంట్రోపీ పదం అంత బరువు. ΔG ఋణాత్మకమైతే మార్పు అయత్నీకృతం, అది నెమ్మదిగా జరిగినా సరే.",
  "p.dH":"ΔH (ఎంథాల్పీ మార్పు)","p.dS":"ΔS (ఎంట్రోపీ మార్పు)","p.T":"ఉష్ణోగ్రత T",
  "ex.ice":"🧊 గది ఉష్ణోగ్రత వద్ద మంచు కరగడం","ex.rust":"🔩 ఇనుము తుప్పు పట్టడం","ex.salt":"🧂 నీటిలో ఉప్పు కరగడం","ex.cold":"❄️ తక్షణ చల్లని ప్యాక్",
  "v.st":"ఈ T వద్ద","v.ts":"మారే ఉష్ణోగ్రత T*","v.cs":"గుర్తుల సందర్భం",
  "w.yes":"అయత్నీకృతం","w.no":"అయత్నీకృతం కాదు","w.eq":"సమతాస్థితిలో","w.neg":"ఋణాత్మకం","w.pos":"ధనాత్మకం",
  "k.always":"అన్ని T లలో అయత్నీకృతం","k.low":"తక్కువ T వద్ద అయత్నీకృతం","k.high":"ఎక్కువ T వద్ద అయత్నీకృతం","k.never":"ఎప్పుడూ అయత్నీకృతం కాదు",
  "x.always":"ΔH < 0, ΔS > 0: ప్రతి ఉష్ణోగ్రత వద్ద అయత్నీకృతం.","x.never":"ΔH > 0, ΔS < 0: ఎప్పుడూ అయత్నీకృతం కాదు; తిరోగమన మార్పు మాత్రమే.",
  "x.low":"రెండూ ఋణాత్మకం: T* = ΔH ÷ ΔS = {ts} K కంటే తక్కువ వద్ద మాత్రమే అయత్నీకృతం.","x.high":"రెండూ ధనాత్మకం: T* = ΔH ÷ ΔS = {ts} K కంటే ఎక్కువ వద్ద మాత్రమే అయత్నీకృతం.",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ.",
  "t2.yes":"ΔG < 0: {T} K ({c} °C) వద్ద మార్పు తనంతట తానే జరగగలదు (అయత్నీకృతం).",
  "t2.no":"ΔG > 0: {T} K ({c} °C) వద్ద ఇది తనంతట తానే జరగదు; తిరోగమన మార్పు అయత్నీకృతం.",
  "t2.eq":"ΔG ≈ 0: {T} K ({c} °C) వద్ద ముందుకు, వెనుకకు మార్పులు సమతుల్యంగా ఉంటాయి (సమతాస్థితి).",
  "t3":"అడగండి: మంచు కరగడానికి ఉష్ణం కావాలి (ΔH > 0), అయినా అది 25 °C వద్ద కరుగుతుంది కానీ −10 °C వద్ద కాదు, ఎందుకు? (273 K పైన TΔS పదం ΔH కంటే పెద్దది.)",
  "t4.ice":"మంచు కరగడం: మోల్‌కు ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K. T* = 6000 ÷ 22 ≈ 273 K = 0 °C: దీని పైన మంచు కరుగుతుంది, కింద నీరు గడ్డకడుతుంది.",
  "t4.rust":"తుప్పు పట్టడం (4Fe + 3O₂ → 2Fe₂O₃) చాలా ఉష్ణం ఇస్తుంది, O₂ వాయువు ఖర్చవుతుంది (ΔS < 0). గది ఉష్ణోగ్రత వద్ద ΔG బాగా ఋణాత్మకం, అయినా తుప్పు నెమ్మదిగా పడుతుంది: అయత్నీకృతం అంటే వేగం కాదు.",
  "t4.salt":"ఉప్పు కరగడానికి కొంచెం ఉష్ణం కావాలి (ΔH ≈ +3.9 kJ), కానీ అయాన్లు నీటిలో వ్యాపిస్తాయి (ΔS ≈ +43 J/K), కాబట్టి ΔG < 0, ఉప్పు కరుగుతుంది.",
  "t4.cold":"తక్షణ చల్లని ప్యాక్‌లో అమ్మోనియం నైట్రేట్ కరుగుతుంది: అది ఉష్ణం గ్రహిస్తుంది (ΔH ≈ +25.7 kJ), చల్లగా అనిపిస్తుంది, కానీ పెద్ద ఎంట్రోపీ పెరుగుదల ΔG ను ఋణాత్మకం చేస్తుంది, కాబట్టి తనంతట తానే కరుగుతుంది. ప్యాక్‌లను లేబుల్ ప్రకారమే వాడండి; వాటిని తెరవకండి.",
  "c.yes":"ΔG < 0: అయత్నీకృతం","c.no":"ΔG > 0: అయత్నీకృతం కాదు",
  "c.ice":"273 K పైన మంచు → నీరు","c.rust":"ఇనుము + ఆక్సిజన్ → తుప్పు","c.salt":"అయాన్లు వ్యాపిస్తాయి","c.cold":"ఉష్ణం గ్రహిస్తుంది, అయినా అయత్నీకృతం",
  "q1":"బోర్డుపై: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K. ΔG కనుగొని, మార్పు అయత్నీకృతమో కాదో చెప్పండి.",
  "s.yes":"ΔG < 0, కాబట్టి అయత్నీకృతం","s.no":"ΔG > 0, కాబట్టి అయత్నీకృతం కాదు","s.eq":"ΔG ≈ 0, కాబట్టి సమతాస్థితిలో",
  "q2":"ఒక చర్యకు ΔH = {dh} kJ, ΔS = {ds} J/K. {T} K వద్ద ΔG కనుగొనండి. అది అయత్నీకృతమా?",
  "q3":"ఒక చర్యకు ΔH = {dh} kJ, ΔS = {ds} J/K. ఏ ఉష్ణోగ్రత వద్ద ΔG = 0, ఏ వైపు అది అయత్నీకృతం?",
  "a3.up":"ఈ ఉష్ణోగ్రత పైన అయత్నీకృతం","a3.down":"ఈ ఉష్ణోగ్రత కింద అయత్నీకృతం",
  "q4":"ఒక మార్పులో ΔH {h}, ΔS {s}. అది ఏ ఉష్ణోగ్రతల వద్ద అయత్నీకృతం?",
  "s4.always":"−TΔS ఋణాత్మకం, ΔH ఋణాత్మకం: ఎప్పుడూ ΔG < 0","s4.low":"ΔH సహాయపడుతుంది కానీ −TΔS అడ్డుపడుతుంది: తక్కువ T వద్ద మాత్రమే","s4.high":"−TΔS సహాయపడుతుంది కానీ ΔH అడ్డుపడుతుంది: ఎక్కువ T వద్ద మాత్రమే","s4.never":"ΔH, −TΔS రెండూ ధనాత్మకం: ఎప్పుడూ ΔG > 0",
  "und.room":"గది ఉష్ణోగ్రత → T = 298 K"
 },
 ta:{
   "sw.st_ice":"ஒரு அறையில் பனிக்கட்டி உள்ளது. அது தானாக உருகுமா?","sw.st_rust":"ஈரக் காற்றில் இரும்பு ஆணி உள்ளது. அது தானாகத் துருப்பிடிக்குமா?","sw.st_salt":"நீரில் உப்பு கலக்கப்படுகிறது. அது தானாகக் கரையுமா?","sw.st_cold":"உடனடிக் குளிர்ப் பை அழுத்தப்படுகிறது: உள்ளே ஒரு உப்பு நீரில் கரைகிறது. அது தானாக நடக்குமா?","sw.st_haber":"ஒரு தொழிற்சாலை நைட்ரஜனையும் ஹைட்ரஜனையும் இணைத்து அம்மோனியா செய்கிறது. அது தானாக நடக்குமா?","sw.st_def":"இந்த மாற்றம் தானாக நடக்குமா?","sw.data":"வெப்ப மாற்றம் {dh} kJ (கிலோஜூல்; கழித்தல் = வெளியிடப்பட்ட வெப்பம்), சிதறல் மாற்றம் {ds} J/K, வெப்பநிலை {T} K (கெல்வின்; {C} °C).","sw.two":"இரண்டு விஷயங்கள் ஒரு மாற்றத்தைத் தானாக நடக்கச் செய்கின்றன: <b>வெப்பத்தை வெளியிடுவது</b>, <b>மேலும் சிதறுவது</b> (என்ட்ரோபி, அல்லது \"சிதறல்\"). வெப்பம் அதிகமாக அதிகமாக, சிதறல் அதிகம் கணக்கில் வரும்.","sw.mess":"சிதறல் பகுதி: {T} × {ds} ÷ 1000 = {tds} kJ. மதிப்பெண் (கிப்ஸ் ஆற்றல்): {dh} − {tp} {q} <b>{dg} kJ</b>.","sw.yes":"மதிப்பெண் <b>பூஜ்யத்துக்குக் கீழே</b>, எனவே இந்த வெப்பநிலையில் இது தானாக நடக்கலாம்.","sw.yesRust":"மதிப்பெண் <b>பூஜ்யத்துக்குக் கீழே</b>, எனவே இந்த வெப்பநிலையில் இது தானாக நடக்கலாம் (துருப்பிடித்தல் மெதுவானது என்றாலும்: \"தானாக\" என்றால் வேகமாக என்று பொருளல்ல).","sw.no":"மதிப்பெண் <b>பூஜ்யத்துக்கு மேலே</b>, எனவே இங்கே இது தானாக நடக்காது; எதிர் மாற்றம் நடக்கும்.","sw.noHaber":"மதிப்பெண் <b>பூஜ்யத்துக்கு மேலே</b>, எனவே இங்கே இது தானாக நடக்காது; எதிர் மாற்றம் நடக்கும். இருந்தாலும் தொழிற்சாலைகள் வேகத்துக்காக வினையூக்கி, உயர் அழுத்தத்துடன் சூடாகவே இயங்குகின்றன.","sw.bal":"மதிப்பெண் கிட்டத்தட்ட பூஜ்யம்: மாற்றமும் அதன் எதிர் மாற்றமும் <b>சமநிலையில்</b> உள்ளன.","sw.always":"வெப்பம் வெளியிடுவதும் அதிகச் சிதறலும் இரண்டுமே உதவுகின்றன, எனவே இது எல்லா வெப்பநிலையிலும் நடக்கும்.","sw.never":"வெப்பம் எடுப்பதும் குறைந்த சிதறலும் இரண்டுமே எதிராக உள்ளன, எனவே இது எந்த வெப்பநிலையிலும் தானாக நடக்காது.","sw.low":"வெப்பம் உதவுகிறது ஆனால் சிதறல் எதிராக உள்ளது, எனவே இது குளிர்ச்சியில் மட்டுமே நடக்கும்: சுமார் {ts} K-க்குக் கீழே.","sw.high":"இதற்கு வெப்பம் தேவை ஆனால் சிதறலைக் கூட்டுகிறது, எனவே போதுமான சூட்டில் மட்டுமே நடக்கும்: சுமார் {ts} K-க்கு மேலே.","sw.tryCross":"முயன்று பார்: வெப்பநிலை நழுவியை {ts} K-ஐத் தாண்டி நகர்த்தி, ΔG கோட்டின் மேலுள்ள புள்ளி பூஜ்யக் கோட்டைக் கடப்பதைப் பார்.","sw.tryNo":"முயன்று பார்: வெப்பநிலை நழுவியை நகர்த்து: ΔG கோட்டின் மேலுள்ள புள்ளி நகரும், ஆனால் ஒருபோதும் பூஜ்யத்தைக் கடக்காது. பிறகு மற்ற நழுவிகளை முயன்று பார்.",
  "gb.h1":"வெப்ப இயக்கவியல் எதிர் வினைவேகக் கட்டுப்பாடு: வினை நடக்க முடியுமா என்பதை ΔG சொல்கிறது, எவ்வளவு வேகமாக என்பதை அல்ல. வைரம் → கிராஃபைட்டுக்கு ΔG < 0, ஆனால் கிளர்வு ஆற்றல் மிகப் பெரியது, எனவே நடைமுறையில் வைரங்கள் நிலைக்கின்றன; ஹைட்ரஜன்-ஆக்சிஜன் கலவை ஒரு தீப்பொறிக்காகக் காத்திருக்கிறது.",
  "gb.h2":"இணை வினைகள்: சாதகமற்ற படியை (ΔG > 0) மிகச் சாதகமான படியுடன் இணைத்து மொத்த ΔG எதிர்மறையாக்கி நடத்தலாம். செல்கள் வினைகளை ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ ஒரு மோலுக்கு) உடன் இணைக்கின்றன; உருக்காலைகள் உலோக ஆக்சைடு ஒடுக்கத்தைக் கார்பன் எரிதலுடன் இணைக்கின்றன.",
  "gb.hq1":"குளுக்கோஸ் + பாஸ்பேட் → குளுக்கோஸ் 6-பாஸ்பேட்டுக்கு ΔG = +{g} kJ ஒரு மோலுக்கு. செல் இதை ATP → {a} + Pᵢ (ΔG = −30.5 kJ ஒரு மோலுக்கு) உடன் இணைக்கிறது. மொத்த ΔG என்ன?",
  "gb.hy":"ΔG = {g} kJ ஒரு மோலுக்கு: இணைத்தால் தன்னிச்சையானது",
  "gb.hn":"ΔG = {g} kJ ஒரு மோலுக்கு: இன்னும் தன்னிச்சையானது அல்ல",
  "gb.hq2.d":"வைரம் → கிராஃபைட்டுக்கு ΔG = −2.9 kJ ஒரு மோலுக்கு. வைரங்கள் ஏன் கிராஃபைட் ஆவதில்லை?",
  "gb.hq2.h":"2 H₂ + O₂ → 2 H₂O க்கு ΔG மிக எதிர்மறை. இரண்டு வாயுக்களும் ஒரு பலூனில் ஆண்டுக்கணக்கில் ஏன் கலந்திருக்கலாம்?",
  "gb.hq2.p":"காகிதம் எரிவதற்கு ΔG < 0. ஒரு புத்தகம் தானாக ஏன் தீப்பற்றுவதில்லை?",
  "gb.hs1":"ΔG < 0 என்றால் விளைபொருள்கள் சாதகம் (வெப்ப இயக்கவியல்)",
  "gb.hs2":"ஆனால் வேகம் கிளர்வு ஆற்றலைச் சார்ந்தது (வினைவேகவியல்)",
  "gb.ha2":"கிளர்வு ஆற்றல் மிக அதிகம்: வினை வேகக் கட்டுப்பாட்டில் உள்ளது",
  "ex.haber":"🏭 அம்மோனியா ஆலை (ஹேபர் முறை): ΔG, K",
  "c.haber":"700 K இல் N₂ + 3H₂ ⇌ 2NH₃",
  "t4.haber":"அம்மோனியா ஆலை (ஹேபர் முறை) சுமார் 700 K இல் N₂ + 3H₂ ⇌ 2NH₃ தயாரிக்கிறது. ΔH < 0 ஆனாலும் ΔS < 0, எனவே சூடாக இருக்கும்போது ΔG நேர்க்குறியாகி K சிறியதாகிறது; இருந்தும் வேகத்துக்காக வினையூக்கி, உயர் அழுத்தத்துடன் சூடாகவே இயக்குகின்றனர்.",
  "t5f":"ΔG° = −RT ln K: இங்கு {T} K இல் ΔG = {dg} kJ எனவே K ≈ {K}. K > 1, எனவே சமநிலையில் விளைபொருள்கள் அதிகம்; சமநிலையில் ΔG = 0.",
  "t5r":"ΔG° = −RT ln K: இங்கு {T} K இல் ΔG = {dg} kJ எனவே K ≈ {K}. K < 1, எனவே சமநிலையில் வினைபடு பொருள்கள் அதிகம்; சமநிலையில் ΔG = 0.",
  "t5e":"ΔG° = −RT ln K: இங்கு {T} K இல் ΔG ≈ 0, எனவே K ≈ {K}: வினைபடு பொருள்களும் விளைபொருள்களும் சமநிலையில் (சமநிலையில் ΔG = 0).",
  "t6":"வெப்ப இயக்கவியலின் மூன்றாம் விதி: 0 K இல் முழுமையான படிகத்தின் என்ட்ரோபி சுழி. எனவே தனி (திட்ட மோலார்) என்ட்ரோபிகள் S° அளக்க முடியும், ΔrS° = ΣS°(விளைபொருள்கள்) − ΣS°(வினைபடு பொருள்கள்); வாயுக்களுக்கு S° அதிகம், திண்மங்களுக்குக் குறைவு.",
  "q5":"ஒரு வினைக்கு {T} K இல் ΔG° = {g} kJ/மோல். அதன் சமநிலை மாறிலி K காண்க. (R = 8.314 J/(மோல் K))",
  "q6":"298 K இல் ஒரு வினைக்கு K = {K}. ΔG° காண்க; விளைபொருள்களா வினைபடு பொருள்களா அதிகம் எனக் கூறுக.",
  "a6.p":"விளைபொருள்கள் அதிகம்",
  "a6.r":"வினைபடு பொருள்கள் அதிகம்",
  "q7":"திட்ட மோலார் என்ட்ரோபிகளைக் கொண்டு (மூன்றாம் விதி) {e} க்கு ΔrS° காண்க. S° (J/(மோல் K)): விளைபொருள்கள் {p}; வினைபடு பொருள்கள் {r}.",
  "s7a":"ΔrS° = ΣS°(விளைபொருள்கள்) − ΣS°(வினைபடு பொருள்கள்)",
  "name":"என்ட்ரோபியும் கிப்ஸ் கட்டிலா ஆற்றலும் (ΔG = ΔH − TΔS)",
  "fsub":"ΔH kJ இல், ΔS J/K இல் (kJ/K பெற 1000 ஆல் வகுக்கவும்), T கெல்வினில்; ΔG < 0 என்றால் மாற்றம் தானாக நிகழும் (தன்னிச்சையானது); T* = ΔH ÷ ΔS இல் ΔG = 0",
  "idea":"ஒரு மாற்றம் தானாக நிகழுமா என்பதை இரண்டு விஷயங்கள் தீர்மானிக்கின்றன: வெப்பம் வெளியிடுதல் (ΔH < 0), அதிக ஒழுங்கின்மையில் பரவுதல் (ΔS > 0, அதிக என்ட்ரோபி). ΔG = ΔH − TΔS இரண்டையும் எடைபோடுகிறது: வெப்பம் கூடக்கூட என்ட்ரோபி உறுப்பின் எடை கூடும். ΔG எதிர்மமானால் மாற்றம் தன்னிச்சையானது, அது மெதுவாக நடந்தாலும் கூட.",
  "p.dH":"ΔH (என்தால்பி மாற்றம்)","p.dS":"ΔS (என்ட்ரோபி மாற்றம்)","p.T":"வெப்பநிலை T",
  "ex.ice":"🧊 அறை வெப்பநிலையில் பனிக்கட்டி உருகுதல்","ex.rust":"🔩 இரும்பு துருப்பிடித்தல்","ex.salt":"🧂 நீரில் உப்பு கரைதல்","ex.cold":"❄️ உடனடிக் குளிர் பொதி",
  "v.st":"இந்த T இல்","v.ts":"மாறும் வெப்பநிலை T*","v.cs":"குறிகளின் நிலை",
  "w.yes":"தன்னிச்சையானது","w.no":"தன்னிச்சையானது அல்ல","w.eq":"சமநிலையில்","w.neg":"எதிர்மம்","w.pos":"நேர்மம்",
  "k.always":"எல்லா T யிலும் தன்னிச்சை","k.low":"குறைந்த T யில் தன்னிச்சை","k.high":"உயர் T யில் தன்னிச்சை","k.never":"ஒருபோதும் தன்னிச்சை அல்ல",
  "x.always":"ΔH < 0, ΔS > 0: எல்லா வெப்பநிலையிலும் தன்னிச்சையானது.","x.never":"ΔH > 0, ΔS < 0: ஒருபோதும் தன்னிச்சையானது அல்ல; எதிர் மாற்றம் மட்டுமே.",
  "x.low":"இரண்டும் எதிர்மம்: T* = ΔH ÷ ΔS = {ts} K க்குக் கீழே மட்டுமே தன்னிச்சையானது.","x.high":"இரண்டும் நேர்மம்: T* = ΔH ÷ ΔS = {ts} K க்கு மேலே மட்டுமே தன்னிச்சையானது.",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ.",
  "t2.yes":"ΔG < 0: {T} K ({c} °C) இல் மாற்றம் தானாக நிகழும் (தன்னிச்சையானது).",
  "t2.no":"ΔG > 0: {T} K ({c} °C) இல் இது தானாக நிகழாது; எதிர் மாற்றமே தன்னிச்சையானது.",
  "t2.eq":"ΔG ≈ 0: {T} K ({c} °C) இல் முன்னோக்கு, பின்னோக்கு மாற்றங்கள் சமமாக உள்ளன (சமநிலை).",
  "t3":"கேளுங்கள்: பனி உருக வெப்பம் தேவை (ΔH > 0); ஆனாலும் அது 25 °C இல் உருகுகிறது, −10 °C இல் இல்லை, ஏன்? (273 K க்கு மேல் TΔS உறுப்பு ΔH ஐவிடப் பெரியது.)",
  "t4.ice":"பனி உருகுதல்: மோலுக்கு ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K. T* = 6000 ÷ 22 ≈ 273 K = 0 °C: அதற்கு மேல் பனி உருகும், கீழே நீர் உறையும்.",
  "t4.rust":"துருப்பிடித்தல் (4Fe + 3O₂ → 2Fe₂O₃) அதிக வெப்பம் தருகிறது, O₂ வாயு செலவாகிறது (ΔS < 0). அறை வெப்பநிலையில் ΔG மிக எதிர்மம், ஆனாலும் துரு மெதுவாகப் பிடிக்கிறது: தன்னிச்சை என்றால் வேகம் அல்ல.",
  "t4.salt":"உப்பு கரைய சிறிது வெப்பம் தேவை (ΔH ≈ +3.9 kJ), ஆனால் அயனிகள் நீரில் பரவுகின்றன (ΔS ≈ +43 J/K), எனவே ΔG < 0, உப்பு கரைகிறது.",
  "t4.cold":"உடனடிக் குளிர் பொதியில் அம்மோனியம் நைட்ரேட் கரைகிறது: அது வெப்பத்தை எடுத்துக்கொள்கிறது (ΔH ≈ +25.7 kJ), குளிராக உணரப்படுகிறது; ஆனால் பெரிய என்ட்ரோபி அதிகரிப்பு ΔG ஐ எதிர்மமாக்குவதால் தானாகக் கரைகிறது. பொதிகளை அதன் குறிப்பின்படியே பயன்படுத்துங்கள்; திறக்காதீர்கள்.",
  "c.yes":"ΔG < 0: தன்னிச்சை","c.no":"ΔG > 0: தன்னிச்சை அல்ல",
  "c.ice":"273 K மேல் பனி → நீர்","c.rust":"இரும்பு + ஆக்சிஜன் → துரு","c.salt":"அயனிகள் பரவுகின்றன","c.cold":"வெப்பம் எடுக்கும், ஆனாலும் தன்னிச்சை",
  "q1":"பலகையில்: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K. ΔG ஐக் கண்டு, மாற்றம் தன்னிச்சையானதா எனக் கூறுக.",
  "s.yes":"ΔG < 0, எனவே தன்னிச்சையானது","s.no":"ΔG > 0, எனவே தன்னிச்சையானது அல்ல","s.eq":"ΔG ≈ 0, எனவே சமநிலையில்",
  "q2":"ஒரு வினையின் ΔH = {dh} kJ, ΔS = {ds} J/K. {T} K இல் ΔG ஐக் காண்க. அது தன்னிச்சையானதா?",
  "q3":"ஒரு வினையின் ΔH = {dh} kJ, ΔS = {ds} J/K. எந்த வெப்பநிலையில் ΔG = 0, எந்தப் பக்கம் அது தன்னிச்சையானது?",
  "a3.up":"இந்த வெப்பநிலைக்கு மேல் தன்னிச்சையானது","a3.down":"இந்த வெப்பநிலைக்குக் கீழ் தன்னிச்சையானது",
  "q4":"ஒரு மாற்றத்தில் ΔH {h}, ΔS {s}. எந்த வெப்பநிலைகளில் அது தன்னிச்சையானது?",
  "s4.always":"−TΔS எதிர்மம், ΔH எதிர்மம்: எப்போதும் ΔG < 0","s4.low":"ΔH உதவுகிறது, −TΔS தடுக்கிறது: குறைந்த T யில் மட்டும்","s4.high":"−TΔS உதவுகிறது, ΔH தடுக்கிறது: உயர் T யில் மட்டும்","s4.never":"ΔH, −TΔS இரண்டும் நேர்மம்: எப்போதும் ΔG > 0",
  "und.room":"அறை வெப்பநிலை → T = 298 K"
 },
 kn:{
   "sw.st_ice":"ಒಂದು ಕೋಣೆಯಲ್ಲಿ ಮಂಜುಗಡ್ಡೆಯ ತುಂಡು ಇದೆ. ಅದು ತಾನಾಗಿಯೇ ಕರಗುತ್ತದೆಯೇ?","sw.st_rust":"ತೇವದ ಗಾಳಿಯಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ ಇದೆ. ಅದು ತಾನಾಗಿಯೇ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆಯೇ?","sw.st_salt":"ನೀರಿನಲ್ಲಿ ಉಪ್ಪು ಕಲಕಲಾಗುತ್ತದೆ. ಅದು ತಾನಾಗಿಯೇ ಕರಗುತ್ತದೆಯೇ?","sw.st_cold":"ತಕ್ಷಣದ ತಂಪು ಪ್ಯಾಕ್ ಅನ್ನು ಒತ್ತಲಾಗುತ್ತದೆ: ಒಳಗೆ ಒಂದು ಲವಣ ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ. ಅದು ತಾನಾಗಿಯೇ ನಡೆಯುತ್ತದೆಯೇ?","sw.st_haber":"ಒಂದು ಕಾರ್ಖಾನೆ ಸಾರಜನಕ ಮತ್ತು ಜಲಜನಕವನ್ನು ಸೇರಿಸಿ ಅಮೋನಿಯಾ ಮಾಡುತ್ತದೆ. ಅದು ತಾನಾಗಿಯೇ ನಡೆಯುತ್ತದೆಯೇ?","sw.st_def":"ಈ ಬದಲಾವಣೆ ತಾನಾಗಿಯೇ ನಡೆಯುತ್ತದೆಯೇ?","sw.data":"ಶಾಖ ಬದಲಾವಣೆ {dh} kJ (ಕಿಲೋಜೂಲ್; ಋಣ = ಹೊರಬಿಟ್ಟ ಶಾಖ), ಚದುರುವಿಕೆ ಬದಲಾವಣೆ {ds} J/K, ತಾಪಮಾನ {T} K (ಕೆಲ್ವಿನ್; {C} °C).","sw.two":"ಎರಡು ವಿಷಯಗಳು ಬದಲಾವಣೆಯನ್ನು ತಾನಾಗಿಯೇ ನಡೆಸುತ್ತವೆ: <b>ಶಾಖ ಹೊರಬಿಡುವುದು</b>, ಮತ್ತು <b>ಹೆಚ್ಚು ಚದುರುವುದು</b> (ಎಂಟ್ರೊಪಿ, ಅಥವಾ \"ಚದುರುವಿಕೆ\"). ಎಷ್ಟು ಬಿಸಿಯೋ, ಚದುರುವಿಕೆ ಅಷ್ಟು ಹೆಚ್ಚು ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.","sw.mess":"ಚದುರುವಿಕೆ ಭಾಗ: {T} × {ds} ÷ 1000 = {tds} kJ. ಅಂಕ (ಗಿಬ್ಸ್ ಶಕ್ತಿ): {dh} − {tp} {q} <b>{dg} kJ</b>.","sw.yes":"ಅಂಕ <b>ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ</b>, ಆದ್ದರಿಂದ ಈ ತಾಪಮಾನದಲ್ಲಿ ಇದು ತಾನಾಗಿಯೇ ನಡೆಯಬಹುದು.","sw.yesRust":"ಅಂಕ <b>ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ</b>, ಆದ್ದರಿಂದ ಈ ತಾಪಮಾನದಲ್ಲಿ ಇದು ತಾನಾಗಿಯೇ ನಡೆಯಬಹುದು (ತುಕ್ಕು ಹಿಡಿಯುವುದು ನಿಧಾನವಾದರೂ: \"ತಾನಾಗಿಯೇ\" ಎಂದರೆ ವೇಗವಾಗಿ ಎಂದಲ್ಲ).","sw.no":"ಅಂಕ <b>ಸೊನ್ನೆಗಿಂತ ಹೆಚ್ಚು</b>, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಇದು ತಾನಾಗಿಯೇ ನಡೆಯುವುದಿಲ್ಲ; ವಿರುದ್ಧ ಬದಲಾವಣೆ ನಡೆಯುತ್ತದೆ.","sw.noHaber":"ಅಂಕ <b>ಸೊನ್ನೆಗಿಂತ ಹೆಚ್ಚು</b>, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಇದು ತಾನಾಗಿಯೇ ನಡೆಯುವುದಿಲ್ಲ; ವಿರುದ್ಧ ಬದಲಾವಣೆ ನಡೆಯುತ್ತದೆ. ಆದರೂ ಕಾರ್ಖಾನೆಗಳು ವೇಗಕ್ಕಾಗಿ ವೇಗವರ್ಧಕ ಮತ್ತು ಹೆಚ್ಚಿನ ಒತ್ತಡದೊಂದಿಗೆ ಬಿಸಿಯಾಗಿಯೇ ನಡೆಯುತ್ತವೆ.","sw.bal":"ಅಂಕ ಬಹುತೇಕ ಸೊನ್ನೆ: ಬದಲಾವಣೆ ಮತ್ತು ಅದರ ವಿರುದ್ಧ <b>ಸಮತೋಲನದಲ್ಲಿವೆ</b>.","sw.always":"ಶಾಖ ಹೊರಬಿಡುವುದು ಮತ್ತು ಹೆಚ್ಚು ಚದುರುವಿಕೆ ಎರಡೂ ಸಹಾಯ ಮಾಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ಎಲ್ಲ ತಾಪಮಾನದಲ್ಲೂ ನಡೆಯುತ್ತದೆ.","sw.never":"ಶಾಖ ತೆಗೆದುಕೊಳ್ಳುವುದು ಮತ್ತು ಕಡಿಮೆ ಚದುರುವಿಕೆ ಎರಡೂ ವಿರುದ್ಧ, ಆದ್ದರಿಂದ ಇದು ಯಾವ ತಾಪಮಾನದಲ್ಲೂ ತಾನಾಗಿಯೇ ನಡೆಯುವುದಿಲ್ಲ.","sw.low":"ಶಾಖ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಆದರೆ ಚದುರುವಿಕೆ ವಿರುದ್ಧ, ಆದ್ದರಿಂದ ಇದು ತಂಪಾಗಿದ್ದಾಗ ಮಾತ್ರ ನಡೆಯುತ್ತದೆ: ಸುಮಾರು {ts} K ಗಿಂತ ಕೆಳಗೆ.","sw.high":"ಇದಕ್ಕೆ ಶಾಖ ಬೇಕು ಆದರೆ ಚದುರುವಿಕೆ ಹೆಚ್ಚಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಾಕಷ್ಟು ಬಿಸಿಯಾದಾಗ ಮಾತ್ರ ನಡೆಯುತ್ತದೆ: ಸುಮಾರು {ts} K ಗಿಂತ ಮೇಲೆ.","sw.tryCross":"ಪ್ರಯತ್ನಿಸು: ತಾಪಮಾನ ಸ್ಲೈಡರ್ ಅನ್ನು {ts} K ದಾಟಿಸಿ, ΔG ರೇಖೆಯ ಮೇಲಿನ ಚುಕ್ಕೆ ಸೊನ್ನೆ ರೇಖೆಯನ್ನು ದಾಟುವುದನ್ನು ನೋಡು.","sw.tryNo":"ಪ್ರಯತ್ನಿಸು: ತಾಪಮಾನ ಸ್ಲೈಡರ್ ಸರಿಸು: ΔG ರೇಖೆಯ ಮೇಲಿನ ಚುಕ್ಕೆ ಚಲಿಸುತ್ತದೆ ಆದರೆ ಎಂದೂ ಸೊನ್ನೆ ದಾಟುವುದಿಲ್ಲ. ನಂತರ ಇತರ ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಪ್ರಯತ್ನಿಸು.",
  "gb.h1":"ಉಷ್ಣಗತಿಕ ಮತ್ತು ಚಲನಶಾಸ್ತ್ರೀಯ ನಿಯಂತ್ರಣ: ಕ್ರಿಯೆ ನಡೆಯಬಲ್ಲದೇ ಎಂದು ΔG ಹೇಳುತ್ತದೆ, ಎಷ್ಟು ವೇಗವಾಗಿ ಎಂದಲ್ಲ. ವಜ್ರ → ಗ್ರಾಫೈಟ್‌ಗೆ ΔG < 0 ಆದರೆ ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿ ಬಹಳ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ವಾಸ್ತವದಲ್ಲಿ ವಜ್ರಗಳು ಶಾಶ್ವತ; ಹೈಡ್ರೋಜನ್–ಆಕ್ಸಿಜನ್ ಮಿಶ್ರಣ ಕಿಡಿಗಾಗಿ ಕಾಯುತ್ತದೆ.",
  "gb.h2":"ಜೋಡಿ ಕ್ರಿಯೆಗಳು: ಪ್ರತಿಕೂಲ ಹಂತವನ್ನು (ΔG > 0) ಬಹಳ ಅನುಕೂಲ ಹಂತದೊಂದಿಗೆ ಜೋಡಿಸಿ ಒಟ್ಟು ΔG ಋಣವಾಗುವಂತೆ ನಡೆಸಬಹುದು. ಕೋಶಗಳು ಕ್ರಿಯೆಗಳನ್ನು ATP → {a} + Pᵢ (ΔG ≈ −30.5 kJ ಪ್ರತಿ ಮೋಲ್) ಜೊತೆ ಜೋಡಿಸುತ್ತವೆ; ಕರಗಿಸುವ ಘಟಕಗಳು ಲೋಹ ಆಕ್ಸೈಡ್ ಅಪಕರ್ಷಣವನ್ನು ಕಾರ್ಬನ್ ದಹನದೊಂದಿಗೆ ಜೋಡಿಸುತ್ತವೆ.",
  "gb.hq1":"ಗ್ಲೂಕೋಸ್ + ಫಾಸ್ಫೇಟ್ → ಗ್ಲೂಕೋಸ್ 6-ಫಾಸ್ಫೇಟ್‌ಗೆ ΔG = +{g} kJ ಪ್ರತಿ ಮೋಲ್. ಕೋಶ ಇದನ್ನು ATP → {a} + Pᵢ (ΔG = −30.5 kJ ಪ್ರತಿ ಮೋಲ್) ಜೊತೆ ಜೋಡಿಸುತ್ತದೆ. ಒಟ್ಟು ΔG ಎಷ್ಟು?",
  "gb.hy":"ΔG = {g} kJ ಪ್ರತಿ ಮೋಲ್: ಜೋಡಿಸಿದಾಗ ಸ್ವಯಂಪ್ರೇರಿತ",
  "gb.hn":"ΔG = {g} kJ ಪ್ರತಿ ಮೋಲ್: ಇನ್ನೂ ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ",
  "gb.hq2.d":"ವಜ್ರ → ಗ್ರಾಫೈಟ್‌ಗೆ ΔG = −2.9 kJ ಪ್ರತಿ ಮೋಲ್. ವಜ್ರಗಳು ಗ್ರಾಫೈಟ್ ಆಗಿ ಏಕೆ ಬದಲಾಗುವುದಿಲ್ಲ?",
  "gb.hq2.h":"2 H₂ + O₂ → 2 H₂O ಗೆ ΔG ಬಹಳ ಋಣ. ಎರಡು ಅನಿಲಗಳು ಬಲೂನಿನಲ್ಲಿ ವರ್ಷಗಟ್ಟಲೆ ಏಕೆ ಬೆರೆತಿರಬಲ್ಲವು?",
  "gb.hq2.p":"ಕಾಗದ ಉರಿಯಲು ΔG < 0. ಪುಸ್ತಕ ತಾನಾಗಿಯೇ ಏಕೆ ಬೆಂಕಿ ಹೊತ್ತಿಕೊಳ್ಳುವುದಿಲ್ಲ?",
  "gb.hs1":"ΔG < 0 ಎಂದರೆ ಉತ್ಪನ್ನಗಳು ಅನುಕೂಲ (ಉಷ್ಣಗತಿಶಾಸ್ತ್ರ)",
  "gb.hs2":"ಆದರೆ ವೇಗ ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿಯನ್ನು ಅವಲಂಬಿಸಿದೆ (ಚಲನಶಾಸ್ತ್ರ)",
  "gb.ha2":"ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿ ತುಂಬಾ ಹೆಚ್ಚು: ಕ್ರಿಯೆ ಚಲನಶಾಸ್ತ್ರೀಯ ನಿಯಂತ್ರಣದಲ್ಲಿದೆ",
  "ex.haber":"🏭 ಅಮೋನಿಯಾ ಕಾರ್ಖಾನೆ (ಹೇಬರ್ ಪ್ರಕ್ರಿಯೆ): ΔG ಮತ್ತು K",
  "c.haber":"700 K ನಲ್ಲಿ N₂ + 3H₂ ⇌ 2NH₃",
  "t4.haber":"ಅಮೋನಿಯಾ ಕಾರ್ಖಾನೆ (ಹೇಬರ್ ಪ್ರಕ್ರಿಯೆ) ಸುಮಾರು 700 K ನಲ್ಲಿ N₂ + 3H₂ ⇌ 2NH₃ ತಯಾರಿಸುತ್ತದೆ. ΔH < 0 ಆದರೂ ΔS < 0, ಆದ್ದರಿಂದ ಬಿಸಿಯಲ್ಲಿ ΔG ಧನಾತ್ಮಕವಾಗಿ K ಚಿಕ್ಕದಾಗುತ್ತದೆ; ಆದರೂ ವೇಗಕ್ಕಾಗಿ ವೇಗವರ್ಧಕ ಮತ್ತು ಹೆಚ್ಚಿನ ಒತ್ತಡದೊಂದಿಗೆ ಬಿಸಿಯಲ್ಲೇ ನಡೆಸುತ್ತಾರೆ.",
  "t5f":"ΔG° = −RT ln K: ಇಲ್ಲಿ {T} K ನಲ್ಲಿ ΔG = {dg} kJ ನಿಂದ K ≈ {K}. K > 1, ಆದ್ದರಿಂದ ಸಮತೋಲನದಲ್ಲಿ ಉತ್ಪನ್ನಗಳು ಹೆಚ್ಚು; ಸಮತೋಲನದಲ್ಲಿ ΔG = 0.",
  "t5r":"ΔG° = −RT ln K: ಇಲ್ಲಿ {T} K ನಲ್ಲಿ ΔG = {dg} kJ ನಿಂದ K ≈ {K}. K < 1, ಆದ್ದರಿಂದ ಸಮತೋಲನದಲ್ಲಿ ಕ್ರಿಯಾಕಾರಕಗಳು ಹೆಚ್ಚು; ಸಮತೋಲನದಲ್ಲಿ ΔG = 0.",
  "t5e":"ΔG° = −RT ln K: ಇಲ್ಲಿ {T} K ನಲ್ಲಿ ΔG ≈ 0, ಆದ್ದರಿಂದ K ≈ {K}: ಕ್ರಿಯಾಕಾರಕಗಳು ಮತ್ತು ಉತ್ಪನ್ನಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ (ಸಮತೋಲನದಲ್ಲಿ ΔG = 0).",
  "t6":"ಉಷ್ಣಗತಿಶಾಸ್ತ್ರದ ಮೂರನೇ ನಿಯಮ: 0 K ನಲ್ಲಿ ಪರಿಪೂರ್ಣ ಸ್ಫಟಿಕದ ಎಂಟ್ರೊಪಿ ಶೂನ್ಯ. ಆದ್ದರಿಂದ ನಿರಪೇಕ್ಷ (ಪ್ರಮಾಣಿತ ಮೋಲಾರ್) ಎಂಟ್ರೊಪಿ S° ಅಳೆಯಬಹುದು, ΔrS° = ΣS°(ಉತ್ಪನ್ನಗಳು) − ΣS°(ಕ್ರಿಯಾಕಾರಕಗಳು); ಅನಿಲಗಳ S° ಹೆಚ್ಚು, ಘನಗಳದ್ದು ಕಡಿಮೆ.",
  "q5":"ಒಂದು ಕ್ರಿಯೆಗೆ {T} K ನಲ್ಲಿ ΔG° = {g} kJ/ಮೋಲ್. ಅದರ ಸಮತೋಲನ ಸ್ಥಿರಾಂಕ K ಕಂಡುಹಿಡಿಯಿರಿ. (R = 8.314 J/(ಮೋಲ್ K))",
  "q6":"298 K ನಲ್ಲಿ ಒಂದು ಕ್ರಿಯೆಗೆ K = {K}. ΔG° ಕಂಡುಹಿಡಿದು, ಉತ್ಪನ್ನಗಳು ಹೆಚ್ಚೋ ಕ್ರಿಯಾಕಾರಕಗಳು ಹೆಚ್ಚೋ ತಿಳಿಸಿ.",
  "a6.p":"ಉತ್ಪನ್ನಗಳು ಹೆಚ್ಚು",
  "a6.r":"ಕ್ರಿಯಾಕಾರಕಗಳು ಹೆಚ್ಚು",
  "q7":"ಪ್ರಮಾಣಿತ ಮೋಲಾರ್ ಎಂಟ್ರೊಪಿಗಳಿಂದ (ಮೂರನೇ ನಿಯಮ) {e} ಗೆ ΔrS° ಕಂಡುಹಿಡಿಯಿರಿ. S° (J/(ಮೋಲ್ K)): ಉತ್ಪನ್ನಗಳು {p}; ಕ್ರಿಯಾಕಾರಕಗಳು {r}.",
  "s7a":"ΔrS° = ΣS°(ಉತ್ಪನ್ನಗಳು) − ΣS°(ಕ್ರಿಯಾಕಾರಕಗಳು)",
  "name":"ಎಂಟ್ರೊಪಿ ಮತ್ತು ಗಿಬ್ಸ್ ಮುಕ್ತ ಶಕ್ತಿ (ΔG = ΔH − TΔS)",
  "fsub":"ΔH kJ ನಲ್ಲಿ, ΔS J/K ನಲ್ಲಿ (kJ/K ಗಾಗಿ 1000 ದಿಂದ ಭಾಗಿಸಿ), T ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ; ΔG < 0 ಎಂದರೆ ಬದಲಾವಣೆ ತಾನಾಗಿಯೇ ಆಗಬಹುದು (ಸ್ವಯಂಪ್ರೇರಿತ); T* = ΔH ÷ ΔS ನಲ್ಲಿ ΔG = 0",
  "idea":"ಒಂದು ಬದಲಾವಣೆ ತಾನಾಗಿಯೇ ಆಗುತ್ತದೆಯೇ ಎಂಬುದನ್ನು ಎರಡು ವಿಷಯಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ: ಉಷ್ಣ ಬಿಡುಗಡೆ (ΔH < 0) ಮತ್ತು ಹೆಚ್ಚು ಅವ್ಯವಸ್ಥೆಗೆ ಹರಡುವುದು (ΔS > 0, ಹೆಚ್ಚು ಎಂಟ್ರೊಪಿ). ΔG = ΔH − TΔS ಎರಡನ್ನೂ ತೂಗುತ್ತದೆ: ಹೆಚ್ಚು ಬಿಸಿಯಾದಂತೆ ಎಂಟ್ರೊಪಿ ಪದದ ತೂಕ ಹೆಚ್ಚು. ΔG ಋಣಾತ್ಮಕವಾದರೆ ಬದಲಾವಣೆ ಸ್ವಯಂಪ್ರೇರಿತ, ಅದು ನಿಧಾನವಾಗಿದ್ದರೂ ಸಹ.",
  "p.dH":"ΔH (ಎಂಥಾಲ್ಪಿ ಬದಲಾವಣೆ)","p.dS":"ΔS (ಎಂಟ್ರೊಪಿ ಬದಲಾವಣೆ)","p.T":"ತಾಪ T",
  "ex.ice":"🧊 ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ ಕರಗುವುದು","ex.rust":"🔩 ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿಯುವುದು","ex.salt":"🧂 ನೀರಿನಲ್ಲಿ ಉಪ್ಪು ಕರಗುವುದು","ex.cold":"❄️ ತಕ್ಷಣದ ತಣ್ಣನೆಯ ಪ್ಯಾಕ್",
  "v.st":"ಈ T ನಲ್ಲಿ","v.ts":"ಬದಲಾಗುವ ತಾಪ T*","v.cs":"ಚಿಹ್ನೆಗಳ ಸ್ಥಿತಿ",
  "w.yes":"ಸ್ವಯಂಪ್ರೇರಿತ","w.no":"ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ","w.eq":"ಸಮತೋಲನದಲ್ಲಿ","w.neg":"ಋಣಾತ್ಮಕ","w.pos":"ಧನಾತ್ಮಕ",
  "k.always":"ಎಲ್ಲ T ಯಲ್ಲೂ ಸ್ವಯಂಪ್ರೇರಿತ","k.low":"ಕಡಿಮೆ T ಯಲ್ಲಿ ಸ್ವಯಂಪ್ರೇರಿತ","k.high":"ಹೆಚ್ಚು T ಯಲ್ಲಿ ಸ್ವಯಂಪ್ರೇರಿತ","k.never":"ಎಂದಿಗೂ ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ",
  "x.always":"ΔH < 0 ಮತ್ತು ΔS > 0: ಎಲ್ಲ ತಾಪದಲ್ಲೂ ಸ್ವಯಂಪ್ರೇರಿತ.","x.never":"ΔH > 0 ಮತ್ತು ΔS < 0: ಎಂದಿಗೂ ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ; ಹಿಮ್ಮುಖ ಬದಲಾವಣೆ ಮಾತ್ರ.",
  "x.low":"ಎರಡೂ ಋಣಾತ್ಮಕ: T* = ΔH ÷ ΔS = {ts} K ಗಿಂತ ಕೆಳಗೆ ಮಾತ್ರ ಸ್ವಯಂಪ್ರೇರಿತ.","x.high":"ಎರಡೂ ಧನಾತ್ಮಕ: T* = ΔH ÷ ΔS = {ts} K ಗಿಂತ ಮೇಲೆ ಮಾತ್ರ ಸ್ವಯಂಪ್ರೇರಿತ.",
  "t1":"ΔG = ΔH − TΔS = {dh} − {T} × ({ds} ÷ 1000) = {dg} kJ.",
  "t2.yes":"ΔG < 0: {T} K ({c} °C) ನಲ್ಲಿ ಬದಲಾವಣೆ ತಾನಾಗಿಯೇ ಆಗಬಹುದು (ಸ್ವಯಂಪ್ರೇರಿತ).",
  "t2.no":"ΔG > 0: {T} K ({c} °C) ನಲ್ಲಿ ಇದು ತಾನಾಗಿ ಆಗುವುದಿಲ್ಲ; ಹಿಮ್ಮುಖ ಬದಲಾವಣೆ ಸ್ವಯಂಪ್ರೇರಿತ.",
  "t2.eq":"ΔG ≈ 0: {T} K ({c} °C) ನಲ್ಲಿ ಮುಮ್ಮುಖ ಮತ್ತು ಹಿಮ್ಮುಖ ಬದಲಾವಣೆಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ.",
  "t3":"ಕೇಳಿ: ಮಂಜುಗಡ್ಡೆ ಕರಗಲು ಉಷ್ಣ ಬೇಕು (ΔH > 0), ಆದರೂ ಅದು 25 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, −10 °C ನಲ್ಲಿ ಅಲ್ಲ, ಏಕೆ? (273 K ಮೇಲೆ TΔS ಪದ ΔH ಗಿಂತ ದೊಡ್ಡದು.)",
  "t4.ice":"ಮಂಜುಗಡ್ಡೆ ಕರಗುವಿಕೆ: ಮೋಲ್‌ಗೆ ΔH ≈ +6.0 kJ, ΔS ≈ +22 J/K. T* = 6000 ÷ 22 ≈ 273 K = 0 °C: ಅದರ ಮೇಲೆ ಮಂಜುಗಡ್ಡೆ ಕರಗುತ್ತದೆ, ಕೆಳಗೆ ನೀರು ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ.",
  "t4.rust":"ತುಕ್ಕು ಹಿಡಿಯುವುದು (4Fe + 3O₂ → 2Fe₂O₃) ಬಹಳ ಉಷ್ಣ ಕೊಡುತ್ತದೆ, O₂ ಅನಿಲ ಖರ್ಚಾಗುತ್ತದೆ (ΔS < 0). ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ΔG ತುಂಬಾ ಋಣಾತ್ಮಕ, ಆದರೂ ತುಕ್ಕು ನಿಧಾನವಾಗಿ ಹಿಡಿಯುತ್ತದೆ: ಸ್ವಯಂಪ್ರೇರಿತ ಎಂದರೆ ವೇಗವಲ್ಲ.",
  "t4.salt":"ಉಪ್ಪು ಕರಗಲು ಸ್ವಲ್ಪ ಉಷ್ಣ ಬೇಕು (ΔH ≈ +3.9 kJ), ಆದರೆ ಅಯಾನುಗಳು ನೀರಿನಲ್ಲಿ ಹರಡುತ್ತವೆ (ΔS ≈ +43 J/K), ಆದ್ದರಿಂದ ΔG < 0, ಉಪ್ಪು ಕರಗುತ್ತದೆ.",
  "t4.cold":"ತಕ್ಷಣದ ತಣ್ಣನೆಯ ಪ್ಯಾಕ್‌ನಲ್ಲಿ ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ ಕರಗುತ್ತದೆ: ಅದು ಉಷ್ಣ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ (ΔH ≈ +25.7 kJ), ತಣ್ಣಗೆ ಅನಿಸುತ್ತದೆ; ಆದರೆ ದೊಡ್ಡ ಎಂಟ್ರೊಪಿ ಹೆಚ್ಚಳ ΔG ಅನ್ನು ಋಣಾತ್ಮಕವಾಗಿಸುವುದರಿಂದ ತಾನಾಗಿ ಕರಗುತ್ತದೆ. ಪ್ಯಾಕ್‌ಗಳನ್ನು ಲೇಬಲ್ ಹೇಳಿದಂತೆ ಮಾತ್ರ ಬಳಸಿ; ತೆರೆಯಬೇಡಿ.",
  "c.yes":"ΔG < 0: ಸ್ವಯಂಪ್ರೇರಿತ","c.no":"ΔG > 0: ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ",
  "c.ice":"273 K ಮೇಲೆ ಮಂಜುಗಡ್ಡೆ → ನೀರು","c.rust":"ಕಬ್ಬಿಣ + ಆಮ್ಲಜನಕ → ತುಕ್ಕು","c.salt":"ಅಯಾನುಗಳು ಹರಡುತ್ತವೆ","c.cold":"ಉಷ್ಣ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದರೂ ಸ್ವಯಂಪ್ರೇರಿತ",
  "q1":"ಫಲಕದಲ್ಲಿ: ΔH = {dh} kJ, ΔS = {ds} J/K, T = {T} K. ΔG ಕಂಡುಹಿಡಿದು, ಬದಲಾವಣೆ ಸ್ವಯಂಪ್ರೇರಿತವೇ ಎಂದು ಹೇಳಿ.",
  "s.yes":"ΔG < 0, ಆದ್ದರಿಂದ ಸ್ವಯಂಪ್ರೇರಿತ","s.no":"ΔG > 0, ಆದ್ದರಿಂದ ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ","s.eq":"ΔG ≈ 0, ಆದ್ದರಿಂದ ಸಮತೋಲನದಲ್ಲಿ",
  "q2":"ಒಂದು ಕ್ರಿಯೆಯ ΔH = {dh} kJ, ΔS = {ds} J/K. {T} K ನಲ್ಲಿ ΔG ಕಂಡುಹಿಡಿಯಿರಿ. ಅದು ಸ್ವಯಂಪ್ರೇರಿತವೇ?",
  "q3":"ಒಂದು ಕ್ರಿಯೆಯ ΔH = {dh} kJ, ΔS = {ds} J/K. ಯಾವ ತಾಪದಲ್ಲಿ ΔG = 0, ಮತ್ತು ಯಾವ ಕಡೆ ಅದು ಸ್ವಯಂಪ್ರೇರಿತ?",
  "a3.up":"ಈ ತಾಪಕ್ಕಿಂತ ಮೇಲೆ ಸ್ವಯಂಪ್ರೇರಿತ","a3.down":"ಈ ತಾಪಕ್ಕಿಂತ ಕೆಳಗೆ ಸ್ವಯಂಪ್ರೇರಿತ",
  "q4":"ಒಂದು ಬದಲಾವಣೆಯಲ್ಲಿ ΔH {h} ಮತ್ತು ΔS {s}. ಯಾವ ತಾಪಗಳಲ್ಲಿ ಅದು ಸ್ವಯಂಪ್ರೇರಿತ?",
  "s4.always":"−TΔS ಋಣಾತ್ಮಕ, ΔH ಋಣಾತ್ಮಕ: ಯಾವಾಗಲೂ ΔG < 0","s4.low":"ΔH ಸಹಾಯ ಮಾಡುತ್ತದೆ, −TΔS ತಡೆಯುತ್ತದೆ: ಕಡಿಮೆ T ಯಲ್ಲಿ ಮಾತ್ರ","s4.high":"−TΔS ಸಹಾಯ ಮಾಡುತ್ತದೆ, ΔH ತಡೆಯುತ್ತದೆ: ಹೆಚ್ಚು T ಯಲ್ಲಿ ಮಾತ್ರ","s4.never":"ΔH ಮತ್ತು −TΔS ಎರಡೂ ಧನಾತ್ಮಕ: ಯಾವಾಗಲೂ ΔG > 0",
  "und.room":"ಕೋಣೆಯ ತಾಪ → T = 298 K"
 }
},
kw:{
  en:{law:["third law of thermodynamics","absolute entropy","standard molar entropy","gibbs","free energy","entropy","spontaneous","spontaneity","feasible","tδs","disorder"],
    ex:{haber:["ln k","ammonia synthesis","ammonia at 700"],ice:["ice melting","melting ice","ice melts","ice cube melts"],rust:["rusting","iron rusts"],salt:["salt dissolv","dissolving salt","salt in water"],cold:["cold pack","instant cold","ammonium nitrate"]},
    param:{T:["temperature"],dS:["entropy"],dH:["enthalpy"]},gb:[],kj:["kilojoule"],cel:["celsius"],kel:["kelvin"],room:["room temperature"]},
  es:{law:["tercer principio de la termodinámica","entropía absoluta","gibbs","energía libre","entropía","espontáne","factible","desorden"],
    ex:{haber:["ln k","síntesis de amoníaco"],ice:["hielo se funde","fusión del hielo","hielo derrit"],rust:["oxidación del hierro","herrumbre","hierro se oxida"],salt:["sal se disuelve","disolver sal","sal en agua"],cold:["compresa fría","bolsa de frío","nitrato de amonio"]},
    param:{T:["temperatura"],dS:["entropía"],dH:["entalpía"]},gb:[],kj:["kilojulio"],cel:["celsius","grados c"],kel:["kelvin"],room:["temperatura ambiente"]},
  hi:{law:["ऊष्मागतिकी का तृतीय नियम","निरपेक्ष एन्ट्रॉपी","गिब्स","मुक्त ऊर्जा","एन्ट्रॉपी","एंट्रॉपी","स्वतः प्रवर्तित","स्वतःप्रवर्तित","अव्यवस्था"],
    ex:{haber:["ln k","अमोनिया संश्लेषण"],ice:["बर्फ पिघल","बर्फ का पिघलना"],rust:["जंग लग","लोहे पर जंग"],salt:["नमक घुल","पानी में नमक"],cold:["ठंडा पैक","ठंडा करने वाला पैक","कोल्ड पैक","अमोनियम नाइट्रेट"]},
    param:{T:["ताप"],dS:["एन्ट्रॉपी"],dH:["एन्थैल्पी"]},gb:["गिब्स","मुक्त ऊर्जा","एन्ट्रॉपी","एंट्रॉपी","स्वतः प्रवर्तित"],kj:["किलोजूल"],cel:["सेल्सियस"],kel:["केल्विन"],room:["कमरे का ताप","कमरे के ताप"]},
  te:{law:["ఉష్ణగతిక శాస్త్ర మూడవ నియమ","పరమ ఎంట్రోపీ","గిబ్స్","స్వేచ్ఛా శక్తి","ఎంట్రోపీ","అయత్నీకృత","అస్తవ్యస్తత"],
    ex:{haber:["ln k","అమ్మోనియా సంశ్లేషణ"],ice:["మంచు కరగ","మంచు కరుగు"],rust:["తుప్పు పట్ట","ఇనుము తుప్పు"],salt:["ఉప్పు కరగ","నీటిలో ఉప్పు"],cold:["చల్లని ప్యాక్","కోల్డ్ ప్యాక్","అమ్మోనియం నైట్రేట్"]},
    param:{T:["ఉష్ణోగ్రత"],dS:["ఎంట్రోపీ"],dH:["ఎంథాల్పీ"]},gb:["గిబ్స్","స్వేచ్ఛా శక్తి","ఎంట్రోపీ","అయత్నీకృత"],kj:["కిలోజౌల్"],cel:["సెల్సియస్"],kel:["కెల్విన్"],room:["గది ఉష్ణోగ్రత"]},
  ta:{law:["வெப்ப இயக்கவியலின் மூன்றாம் விதி","தனி என்ட்ரோபி","கிப்ஸ்","கட்டிலா ஆற்றல்","என்ட்ரோபி","தன்னிச்சை","ஒழுங்கின்மை"],
    ex:{haber:["ln k","அம்மோனியா தொகுப்பு"],ice:["பனிக்கட்டி உருக","பனி உருக"],rust:["துருப்பிடி","இரும்பு துரு"],salt:["உப்பு கரை","நீரில் உப்பு"],cold:["குளிர் பொதி","கோல்ட் பேக்","அம்மோனியம் நைட்ரேட்"]},
    param:{T:["வெப்பநிலை"],dS:["என்ட்ரோபி"],dH:["என்தால்பி"]},gb:["கிப்ஸ்","கட்டிலா ஆற்றல்","என்ட்ரோபி","தன்னிச்சை"],kj:["கிலோஜூல்"],cel:["செல்சியஸ்"],kel:["கெல்வின்"],room:["அறை வெப்பநிலை"]},
  kn:{law:["ಉಷ್ಣಗತಿಶಾಸ್ತ್ರದ ಮೂರನೇ ನಿಯಮ","ನಿರಪೇಕ್ಷ ಎಂಟ್ರೊಪಿ","ಗಿಬ್ಸ್","ಮುಕ್ತ ಶಕ್ತಿ","ಎಂಟ್ರೊಪಿ","ಸ್ವಯಂಪ್ರೇರಿತ","ಅವ್ಯವಸ್ಥೆ"],
    ex:{haber:["ln k","ಅಮೋನಿಯಾ ಸಂಶ್ಲೇಷಣೆ"],ice:["ಮಂಜುಗಡ್ಡೆ ಕರಗ","ಐಸ್ ಕರಗ"],rust:["ತುಕ್ಕು ಹಿಡಿ","ಕಬ್ಬಿಣದ ತುಕ್ಕು"],salt:["ಉಪ್ಪು ಕರಗ","ನೀರಿನಲ್ಲಿ ಉಪ್ಪು"],cold:["ತಣ್ಣನೆಯ ಪ್ಯಾಕ್","ಕೋಲ್ಡ್ ಪ್ಯಾಕ್","ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್"]},
    param:{T:["ತಾಪ"],dS:["ಎಂಟ್ರೊಪಿ"],dH:["ಎಂಥಾಲ್ಪಿ"]},gb:["ಗಿಬ್ಸ್","ಮುಕ್ತ ಶಕ್ತಿ","ಎಂಟ್ರೊಪಿ","ಸ್ವಯಂಪ್ರೇರಿತ"],kj:["ಕಿಲೋಜೂಲ್"],cel:["ಸೆಲ್ಸಿಯಸ್"],kel:["ಕೆಲ್ವಿನ್"],room:["ಕೋಣೆಯ ತಾಪ"]}
}
});
})(window.TB);
