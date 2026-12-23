// Solubility Product (Ksp) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='ksp', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.p1',{a:gbz('Mg(OH)₂'),b:gbz('CaCO₃'),c:gbz('AgCl')})]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const ph=pick([9,10,11]), oh=Math.pow(10,ph-14), s=5.6e-12/(oh*oh);
  return {q:tx('gb.pq',{ph,f:gbz('Mg(OH)₂')}),steps:['[OH⁻] = 10^('+ph+' − 14) = 10^'+(ph-14)+' M','s = Kₛₚ ÷ [OH⁻]² = 5.6 × 10⁻¹² ÷ 10^'+(2*(ph-14))],ans:'s = '+(s>=0.01?fmt(s,3):fmt(s*1e6,2)+' × 10⁻⁶')+' M'}; })()]; }
const J='⁠', AGCL='Ag'+J+'Cl', CACO3='Ca'+J+'CO₃', CASO4='Ca'+J+'SO₄', CAOX='Ca'+J+'C₂O₄', CAF2='Ca'+J+'F₂'; // word joiner: formulas, not English words
// salts MₐXᵦ: cation, anion, a, b, Ksp at 25 °C (textbook values), molar mass g/mol
const S={[AGCL]:{k:'agcl',cat:'Ag⁺',an:'Cl⁻',a:1,b:1,K:1.8e-10,Mr:143.3},[CACO3]:{k:'caco3',cat:'Ca²⁺',an:'CO₃²⁻',a:1,b:1,K:3.3e-9,Mr:100.1},
  [CASO4]:{k:'caso4',cat:'Ca²⁺',an:'SO₄²⁻',a:1,b:1,K:4.9e-5,Mr:136.1},[CAOX]:{k:'caox',cat:'Ca²⁺',an:'C₂O₄²⁻',a:1,b:1,K:2.3e-9,Mr:128.1},[CAF2]:{k:'caf2',cat:'Ca²⁺',an:'F⁻',a:1,b:2,K:3.9e-11,Mr:78.1}};
const SALTS=Object.keys(S);
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x<=0) return '0'; let e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(+m.toFixed(1)>=10){ m/=10; e++; }
  return (e>=-2&&e<=2)?fmt(x,e<0?3:2):fmt(m,m%1?1:0)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
const pw=n=>n===2?'²':'';
function calc(p){ const f=S[p.s]?p.s:AGCL, P=S[f], c1=clamp(+p.c1||0,0,20), c2=clamp(+p.c2||0,0,20), A=c1/1000, B=c2/1000;
  const Q=Math.pow(A,P.a)*Math.pow(B,P.b), ratio=Q/P.K, st=ratio<0.95?'u':ratio<=1.05?'s':'p';
  const s=Math.pow(P.K/(Math.pow(P.a,P.a)*Math.pow(P.b,P.b)),1/(P.a+P.b));
  let x=0; if(st==='p'){ let lo=0, hi=Math.min(A/P.a,B/P.b); for(let i=0;i<60;i++){ const m=(lo+hi)/2; if(Math.pow(A-P.a*m,P.a)*Math.pow(B-P.b*m,P.b)>P.K) lo=m; else hi=m; } x=lo; }
  return {f,P,c1,c2,A,B,Q,ratio,st,s,sg:s*P.Mr,x,mg:x*P.Mr*1000,qf:'Q = ['+P.cat+']'+pw(P.a)+'['+P.an+']'+pw(P.b)}; }
TB.topic({
id:ID, subj:'chem', ord:43, short:"Q > Kₛₚ ⇒ ↓",
hint:[],
route:[{re:'\\bksp\\b|kₛₚ|k_sp|k sp\\b|solubility product|ion(ic)? product|precipitates?\\b|precipitated|producto de solubilidad|producto i[oó]nico|precipitad', kw:'kp', s:16}],   // beats Solubility Curves' "solub/saturat" and Hard Water's "limescale"
formula:'Q = [M]ᵃ[X]ᵇ · Q < Kₛₚ ⇒ ↑ · Q > Kₛₚ ⇒ ↓',
params:{ s:{l:'p.s',choice:SALTS}, c1:{l:'p.c1',u:'mM',min:0,max:20,step:0.001}, c2:{l:'p.c2',u:'mM',min:0,max:20,step:0.001} },
examples:[
  {id:'kidney',set:{s:CAOX,c1:2.5,c2:0.3}},
  {id:'limescale',set:{s:CACO3,c1:2,c2:0.05}},
  {id:'chalk',set:{s:CASO4,c1:5,c2:5}},
  {id:'lab',set:{s:AGCL,c1:1,c2:1}}
],
calc,
vals(p,r,ex){ const u=tx('u.ml'), P=r.P; const v=[[tx('p.s'),r.f],['Kₛₚ',sci(P.K)],['['+P.cat+']',sci(r.A)+' '+u],['['+P.an+']',sci(r.B)+' '+u],['Q',sci(r.Q)],['Q ÷ Kₛₚ',sci(r.ratio)],[tx('v.st'),tx('st.'+r.st)],
  [tx('v.s'),sci(r.s)+' '+u+' = '+fmt(r.sg,2)+' g/L']]; if(r.st==='p') v.push([tx('v.solid'),fmt(r.mg)+' mg/L']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P=r.P, S=(k,v)=>tx('sw.'+k,v), NMK=['agcl','caco3','caso4','caox','caf2'], nm=NMK.includes(P.k)?S('nm.'+P.k):undefined,
    INK=['Ag⁺','Ca²⁺','Cl⁻','CO₃²⁻','SO₄²⁻','C₂O₄²⁻','F⁻'], IN=x=>INK.includes(x)?S('in.'+INK.indexOf(x)):undefined, big=x=>x<1e6?fmt(x,x<10?2:0):sci(x), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and numbers are filled in with {placeholders}.
  out.push((['kidney','limescale','chalk','lab'].includes(ex.id)?S('ex.'+ex.id):undefined)+' '+S('board',{c1:fmt(r.c1),cat:IN(P.cat),c2:fmt(r.c2),an:IN(P.an),nm}));
  out.push(S('idea'));
  out.push(r.Q<=0?S('noIon',{ion:r.A<=0?IN(P.cat):IN(P.an)}):S(P.b===2?'mulF':'mul',{x:big(r.ratio)}));
  if(r.Q>0) out.push(r.st==='u'?S('unsat'):r.st==='s'?S('sat'):S('ppt',{nm,mg:fmt(r.mg)}));
  out.push(S('pure',{amt:r.sg<1?fmt(r.sg*1000)+' mg':fmt(r.sg,2)+' g',nm})+(ex.id==='kidney'?' '+S('kidney'):ex.id==='limescale'?' '+S('lime'):''));
  out.push(S('try',{an:IN(P.an)}));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const P=r.P, u=tx('u.ml');
  const t2=r.st==='u'?tx('t2u'):r.st==='s'?tx('t2s'):tx('t2p',{x:sci(r.ratio),salt:r.f,m:fmt(r.mg)});
  return [tx('t1',{qf:r.qf,a:sci(r.A),b:sci(r.B),q:sci(r.Q),salt:r.f,k:sci(P.K)}),t2,tx('t3',{salt:r.f,s:sci(r.s),u,g:fmt(r.sg,2),an:P.an}),tx('t4.'+ex.id),
    r.B>0?tx('t5',{salt:r.f,an:P.an,b:sci(r.B),u,s:sci(r.s),sc:sci(Math.min(r.s,P.K/Math.pow(r.B,P.b)/P.a)),k:fmt(r.s/Math.min(r.s,P.K/Math.pow(r.B,P.b)/P.a))}):tx('t5z',{an:P.an})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/3,0,1), gg=g*g*(3-2*g), P=r.P;
  c.fillStyle=THEME.panel; rr(c,16,16,454,372,14); c.fill(); rr(c,486,16,458,180,14); c.fill(); rr(c,486,208,458,180,14); c.fill();
  // beaker with ions; extra ions settle as solid when Q > Ksp
  label(c,r.qf,243,40,THEME.ink,16);
  const bx=70, by=80, bw=346, bh=290; c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by); c.stroke();
  c.fillStyle='rgba(79,195,247,0.18)'; c.fillRect(bx+2,by+30,bw-4,bh-32);
  const cnt=v=>v<=0?0:clamp(Math.round(4+14*Math.log10(v/0.01)/3.3),1,24), n1=cnt(r.c1), n2=cnt(r.c2*(P.b===2?0.7:1)), pile=r.st==='p'?clamp(Math.log10(r.ratio)/4,0.15,1):0;
  const ion=(k,n,col,txt,rad)=>{ for(let i=0;i<n;i++){ const fx=((i*0.618+k*0.31)%1), fy=((i*i*0.1371+i*0.3119+k*0.71)%1); let x=bx+20+fx*(bw-40)+12*Math.sin(t*1.3+i*2+k), y=by+50+fy*(bh-110)+10*Math.cos(t*1.1+i*3+k);
      if(pile&&i%3===0){ const d=clamp(gg*1.2-(i%5)*0.05,0,1); y=y+(by+bh-30-y)*d; }
      c.fillStyle=col; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+1); } };
  ion(0,n1,'#ab47bc',P.cat==='Ag⁺'?'+':'2+',11); ion(1,n2,'#43a047',P.b===2||P.an==='Cl⁻'?'−':'2−',10);
  if(pile){ const hgt=8+26*pile*gg; c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(bx+40,by+bh-2); c.quadraticCurveTo(bx+bw/2,by+bh-2-2*hgt,bx+bw-40,by+bh-2); c.closePath(); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=2; c.stroke(); }
  else if(r.st==='u'){ const sz=34*(1-0.5*gg); c.fillStyle='#eceff1'; rr(c,bx+bw/2-sz,by+bh-2-sz*0.8,sz*2,sz*0.8,6); c.fill();
    for(let k=0;k<5;k++){ const ph=(t*0.6+k/5)%1; c.globalAlpha=1-ph; c.fillStyle='#eceff1'; c.beginPath(); c.arc(bx+bw/2-20+k*10,by+bh-30-ph*90,3,0,7); c.fill(); } c.globalAlpha=1; }
  else { c.fillStyle='#eceff1'; rr(c,bx+bw/2-30,by+bh-26,60,24,6); c.fill(); label(c,'⇌',bx+bw/2,by+bh-48,THEME.good,16); }
  label(c,tx('st.'+r.st),243,by+12,r.st==='p'?THEME.force:r.st==='s'?THEME.good:THEME.vel,15);
  // the everyday setting
  const vx=715, vy=106;
  if(ex.id==='kidney'){ c.fillStyle='#e57373'; c.beginPath(); c.ellipse(vx-60,vy,34,52,0.2,0,7); c.fill(); c.ellipse(vx+60,vy,34,52,-0.2,0,7); c.fill(); c.fillStyle=THEME.sky; c.beginPath(); c.ellipse(vx-36,vy,10,18,0,0,7); c.ellipse(vx+36,vy,10,18,0,0,7); c.fill();
    c.fillStyle='#fff8e1'; for(let k=0;k<5;k++){ const s2=3+2*Math.sin(t*2+k); c.beginPath(); c.moveTo(vx-66+k*3,vy-20+k*9); c.lineTo(vx-66+k*3+s2,vy-16+k*9); c.lineTo(vx-66+k*3,vy-12+k*9); c.lineTo(vx-66+k*3-s2,vy-16+k*9); c.fill(); } }
  else if(ex.id==='limescale'){ c.fillStyle='#90a4ae'; rr(c,vx-70,vy-40,140,96,22); c.fill(); c.fillRect(vx+60,vy-28,40,12); c.fillStyle='#546e7a'; rr(c,vx-30,vy-58,60,20,8); c.fill();
    c.fillStyle='#f5f5f5'; rr(c,vx-62,vy+34,124,16,6); c.fill(); for(let k=0;k<4;k++){ const ph=(t*0.5+k/4)%1; c.globalAlpha=0.8*(1-ph); c.fillStyle='#fff'; c.beginPath(); c.arc(vx+100+8*Math.sin(t+k),vy-34-ph*40,6+ph*8,0,7); c.fill(); } c.globalAlpha=1; }
  else if(ex.id==='chalk'){ c.fillStyle='rgba(129,212,250,0.35)'; c.beginPath(); c.moveTo(vx-50,vy-60); c.lineTo(vx+50,vy-60); c.lineTo(vx+42,vy+64); c.lineTo(vx-42,vy+64); c.closePath(); c.fill(); c.strokeStyle='#b3e5fc'; c.lineWidth=3; c.stroke();
    c.save(); c.translate(vx,vy+30); c.rotate(-0.5); c.fillStyle='#fafafa'; c.fillRect(-36,-8,72,16); c.restore(); for(let k=0;k<8;k++){ const ph=(t*0.4+k/8)%1; c.globalAlpha=1-ph; c.fillStyle='#fff'; c.beginPath(); c.arc(vx-30+k*8,vy+20-ph*70,2.5,0,7); c.fill(); } c.globalAlpha=1; }
  else { c.strokeStyle='#cfd8dc'; c.lineWidth=3; c.beginPath(); c.moveTo(vx-22,vy-50); c.lineTo(vx-22,vy+36); c.arc(vx,vy+36,22,Math.PI,0,true); c.lineTo(vx+22,vy-50); c.stroke();
    c.fillStyle='rgba(129,212,250,0.4)'; c.fillRect(vx-20,vy-6,40,42); if(r.st==='p'){ c.fillStyle='rgba(255,255,255,'+(0.25+0.65*gg)+')'; c.beginPath(); c.arc(vx,vy+26,15,0,7); c.fill(); }
    const dy=((t*1.2)%1)*44; c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(vx,vy-50+dy,4,0,7); c.fill(); c.fillStyle='#78909c'; c.fillRect(vx-5,vy-86,10,30); }
  label(c,tx('c.'+ex.id),vx,178,THEME.ink,14);
  // log scale: where Q sits against Ksp
  const L=-13, Rr=-1, X=e=>510+(clamp(e,L,Rr)-L)/(Rr-L)*410, ay=300, lk=Math.log10(P.K), lq=r.Q>0?Math.log10(r.Q):L;
  c.fillStyle='rgba(57,208,255,0.16)'; c.fillRect(510,ay-34,X(lk)-510,34); c.fillStyle='rgba(255,95,168,0.16)'; c.fillRect(X(lk),ay-34,920-X(lk),34);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(510,ay); c.lineTo(920,ay); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top';
  for(let e=-12;e<=-2;e+=2){ c.beginPath(); c.moveTo(X(e),ay); c.lineTo(X(e),ay+6); c.stroke(); c.fillText('10'+String(e).split('').map(d=>SUP[d]).join(''),X(e),ay+9); }
  label(c,tx('c.dis'),514,226,THEME.vel,13,'left'); label(c,tx('c.ppt'),916,226,THEME.force,13,'right');
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(X(lk),ay-44); c.lineTo(X(lk),ay+4); c.stroke(); label(c,'Kₛₚ',X(lk),ay-54,THEME.gold,14);
  const qx=510+(X(lq)-510)*gg; c.fillStyle=THEME.force; c.beginPath(); c.moveTo(qx,ay-4); c.lineTo(qx-9,ay-20); c.lineTo(qx+9,ay-20); c.closePath(); c.fill();
  label(c,'Q = '+sci(r.Q),qx,ay+44,THEME.force,14);
  // cards
  const cards=[['Q',sci(r.Q),16,300],['Kₛₚ ('+r.f+')',sci(P.K),328,300],[tx('v.st'),tx('st.'+r.st),640,304]];
  cards.forEach(([A,B,x,w])=>{ c.fillStyle=THEME.panel; rr(c,x,400,w,124,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A,x+w/2,428,w-16); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(B,x+w/2,474,w-16); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){ const u=tx('u.ml'), P=r.P, cmp=r.st==='u'?'<':r.st==='s'?'≈':'>';
  const cur={from:true,q:tx('q1',{cat:P.cat,an:P.an,c1:fmt(r.c1),c2:fmt(r.c2),salt:r.f,k:sci(P.K)}),
    steps:[`[${P.cat}] = ${sci(r.A)} ${u}, [${P.an}] = ${sci(r.B)} ${u}`,`${r.qf} = (${sci(r.A)})${pw(P.a)}(${sci(r.B)})${pw(P.b)} = ${sci(r.Q)}`,`Q ${cmp} Kₛₚ = ${sci(P.K)}`],ans:tx('st.'+r.st)};
  const s2=pick([1e-5,2e-5,3e-5,4e-4,5e-3]), k2=s2*s2;
  const q2={q:tx('q2',{k:sci(k2)}),steps:['Kₛₚ = s × s = s²',`s = √(${sci(k2)}) = ${sci(s2)} ${u}`],ans:'s = '+sci(s2)+' '+u};
  const s3=pick([1e-4,2e-4,3e-4,2e-3]), k3=4*s3*s3*s3;
  const q3={q:tx('q3',{s:sci(s3),u,caf:CAF2}),steps:[`[Ca²⁺] = s, [F⁻] = 2s`,`Kₛₚ = s(2s)² = 4s³ = 4 × (${sci(s3)})³ = ${sci(k3)}`],ans:'Kₛₚ = '+sci(k3)};
  const a4=pick([1e-3,1e-4,1e-5,1e-6]), b4=pick([1e-3,1e-4,1e-5,1e-6]), Q4=a4*b4, y4=Q4>1.8e-10;
  const q4={q:tx('q4',{a:sci(a4),b:sci(b4),u,agcl:AGCL}),steps:[`Q = [Ag⁺][Cl⁻] = (${sci(a4)})(${sci(b4)}) = ${sci(Q4)}`,`Q ${y4?'>':'<'} 1.8 × 10⁻¹⁰`],ans:tx(y4?'a4y':'a4n',{agcl:AGCL})};
  const [n5,K5,i5]=pick([[AGCL,1.8e-10,'Na'+J+'Cl'],['Ba'+J+'SO₄',1.1e-10,'Na₂SO₄']]), c5=pick([0.001,0.01,0.1]), s0=Math.sqrt(K5), s1=K5/c5;
  const q5={q:tx('q5',{s:n5,K:sci(K5),c:c5,i:i5,u:tx('u.ml')}),steps:[`s = √Kₛₚ = √(${sci(K5)}) = ${sci(s0)} ${tx('u.ml')}`,tx('s5b',{c:c5}),`s′ = ${sci(K5)} ÷ ${c5} = ${sci(s1)} ${tx('u.ml')}`],ans:tx('a5',{f:sci(s0/s1)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  SALTS.forEach(f=>{ (KW['s'+S[f].k]||[]).forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[f,w]; }); });
  const salt=best?best[0]:x.p.s; if(best) setP('s',best[0],tx('p.s')+': '+best[0]);
  const P=S[salt]||S[AGCL], conc=[];
  nums.forEach(n=>{ if(n.kind) return; const a=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(/^(mm\b|mmol|milli)/.test(a)||(KW.mm||[]).some(w=>a.startsWith(w))){ conc.push(n.v); n.kind='used'; }
    else if(/^(m\b|mol\s*\/\s*l|molar)/.test(a)||(KW.molar||[]).some(w=>a.startsWith(w))){ conc.push(n.v*1000); n.kind='used'; } });
  if(conc.length===1){ setP('c1',conc[0]); setP('c2',conc[0]*(P.b===2?2:1)); }
  else if(conc.length>=2){ setP('c1',conc[0]); setP('c2',conc[1]); } },
tests:[
  ["en","kidney stone salts: calcium oxalate, 2.5 mM calcium and 0.3 mM oxalate, solubility product","kidney",{"s":"Ca⁠C₂O₄","c1":2.5,"c2":0.3}],
  ["en","limescale in a kettle: Ksp of calcium carbonate with 2 mM Ca and 0.05 mM carbonate","limescale",{"s":"Ca⁠CO₃","c1":2,"c2":0.05}],
  ["en","chalk in water: 5 mM calcium sulphate, will more dissolve? Ksp","chalk",{"s":"Ca⁠SO₄","c1":5,"c2":5}],
  ["en","lab precipitation: 1 mM silver nitrate and 1 mM sodium chloride, does AgCl precipitate?","lab",{"s":"Ag⁠Cl","c1":1,"c2":1}],
  ["es","cálculos renales de oxalato de calcio: 2.5 mM de calcio y 0.3 mM de oxalato, producto de solubilidad","kidney",{"s":"Ca⁠C₂O₄","c1":2.5,"c2":0.3}],
  ["es","precipitado en el laboratorio: 1 mM de nitrato de plata y 1 mM de cloruro de sodio","lab",{"s":"Ag⁠Cl","c1":1,"c2":1}],
  ["hi","केतली में पपड़ी: कैल्शियम कार्बोनेट का विलेयता गुणनफल, 2 mM कैल्शियम और 0.05 mM कार्बोनेट","limescale",{"s":"Ca⁠CO₃","c1":2,"c2":0.05}],
  ["hi","गुर्दे की पथरी: कैल्शियम ऑक्सलेट का विलेयता गुणनफल, 2.5 mM कैल्शियम, 0.3 mM ऑक्सलेट","kidney",{"s":"Ca⁠C₂O₄","c1":2.5,"c2":0.3}],
  ["te","ప్రయోగశాలలో అవక్షేపం: 1 mM సిల్వర్ నైట్రేట్, 1 mM సోడియం క్లోరైడ్, ద్రావణీయతా లబ్ధం","lab",{"s":"Ag⁠Cl","c1":1,"c2":1}],
  ["te","నీటిలో సుద్ద: 5 mM కాల్షియం సల్ఫేట్, ద్రావణీయతా లబ్ధం","chalk",{"s":"Ca⁠SO₄","c1":5,"c2":5}],
  ["ta","தண்ணீரில் சாக்பீஸ்: 5 mM கால்சியம் சல்பேட், கரைதிறன் பெருக்கம்","chalk",{"s":"Ca⁠SO₄","c1":5,"c2":5}],
  ["ta","கெட்டிலில் உப்புப் படிவு: கால்சியம் கார்பனேட், 2 mM கால்சியம், 0.05 mM கார்பனேட், கரைதிறன் பெருக்கம்","limescale",{"s":"Ca⁠CO₃","c1":2,"c2":0.05}],
  ["kn","ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲು: ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸಲೇಟ್, 2.5 mM ಕ್ಯಾಲ್ಸಿಯಂ, 0.3 mM ಆಕ್ಸಲೇಟ್, ವಿಲೇಯತಾ ಗುಣಲಬ್ಧ","kidney",{"s":"Ca⁠C₂O₄","c1":2.5,"c2":0.3}],
  ["kn","ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅವಕ್ಷೇಪ: 1 mM ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್, 1 mM ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್","lab",{"s":"Ag⁠Cl","c1":1,"c2":1}]
],
i18n:{
 en:{
   "sw.ex.kidney":"Kidney stones are often calcium oxalate (general science only: strong back or side pain → see a doctor).","sw.ex.limescale":"White limescale builds up in kettles.","sw.ex.chalk":"A piece of chalk sits in water.","sw.ex.lab":"In the lab, a teacher tests for chloride with silver nitrate (gloves and goggles).","sw.board":"On the board: water holding {c1} mM of {cat} ions and {c2} mM of {an} ions (mM: millimoles per litre), and the salt is <b>{nm}</b>.","sw.idea":"Some salts barely dissolve. Water can only hold so much of their two ions together; that limit is the <b>solubility product</b>. Multiply the ion amounts: below the limit more can dissolve, above it solid comes out (a <b>precipitate</b>).","sw.noIon":"With no {ion} ions in the water, the salt cannot form at all.","sw.mul":"Multiply the ion amounts and compare with the limit: the product is <b>{x} ×</b> the limit.","sw.mulF":"Multiply the ion amounts (fluoride counts twice, so its amount is squared) and compare with the limit: the product is <b>{x} ×</b> the limit.","sw.unsat":"That is below 1, so the water is <b>unsaturated</b>: more solid could still dissolve.","sw.sat":"That is about 1: the water is <b>saturated</b>, just full. Solid dissolves and forms at the same rate.","sw.ppt":"That is above 1: too many ions, so solid {nm} comes out, about <b>{mg} mg in every litre</b>, until the product falls back to the limit.","sw.pure":"In pure water, at most {amt} of {nm} dissolves in a litre.","sw.kidney":"Drinking enough water helps keep it dissolved.","sw.lime":"Heating hard water makes carbonate, which pushes it over the limit.","sw.try":"Try it: raise the {an} slider and watch the white solid appear.","sw.nm.agcl":"silver chloride","sw.nm.caco3":"calcium carbonate","sw.nm.caso4":"calcium sulfate","sw.nm.caox":"calcium oxalate","sw.nm.caf2":"calcium fluoride","sw.in.0":"silver","sw.in.1":"calcium","sw.in.2":"chloride","sw.in.3":"carbonate","sw.in.4":"sulfate","sw.in.5":"oxalate","sw.in.6":"fluoride",
  "gb.p1":"Solubility and pH: salts whose anion is a base, like hydroxides ({a}) and carbonates ({b}), dissolve much more in acid, because H⁺ removes the anion and pulls the dissolving forward. Salts of strong acids, like {c}, hardly change.",
  "gb.pq":"{f} has Kₛₚ = 5.6 × 10⁻¹². What is its molar solubility in a solution buffered at pH {ph}?",
  "name":"Solubility Product (Kₛₚ)",
  "fsub":"for a salt MₐXᵦ in water: compare the ion product Q with Kₛₚ (25 °C); 1 mM = 0.001 mol/L",
  "idea":"A sparingly soluble salt dissolves until the ion product reaches Kₛₚ, and then the solution is saturated. Multiply the ion concentrations, each raised to its count in the formula: if Q is below Kₛₚ more solid dissolves; if Q is above Kₛₚ solid comes out as a precipitate.",
  "p.s":"salt","p.c1":"cation concentration","p.c2":"anion concentration",
  "ex.kidney":"🩺 Kidney-stone salts (general)","ex.limescale":"🫖 Limescale in a kettle","ex.chalk":"🧑‍🏫 Chalk in water","ex.lab":"🧪 Lab precipitation test",
  "u.ml":"mol/L","v.st":"what happens","v.s":"solubility in pure water","v.solid":"solid that forms",
  "st.u":"unsaturated: more dissolves","st.s":"saturated: balanced","st.p":"precipitate forms",
  "t1":"Ion product: {qf} with {a} and {b} gives Q = {q}. For {salt}, Kₛₚ = {k}.",
  "t2u":"Q < Kₛₚ: the solution is unsaturated, so more of the solid can still dissolve.",
  "t2s":"Q ≈ Kₛₚ: the solution is saturated; dissolving and precipitating go on at the same rate.",
  "t2p":"Q > Kₛₚ (about {x} times too big): solid {salt} comes out until Q falls back to Kₛₚ, about {m} mg in every litre.",
  "t3":"Ask: in pure water {salt} dissolves to s = {s} {u} ({g} g/L). Why does adding extra {an} make it dissolve even less? (Common-ion effect: Q rises, so solid comes out.)",
  "t4.kidney":"Kidney stones are often calcium oxalate. Urine is frequently above its Kₛₚ; natural inhibitors and drinking enough water usually stop crystals from growing. This is general science, not medical advice: anyone with strong back or side pain should see a doctor.",
  "t4.limescale":"Hard water carries Ca²⁺ and hydrogencarbonate. Heating turns hydrogencarbonate into carbonate and drives off CO₂, so Q for calcium carbonate jumps above Kₛₚ and white scale coats kettles, geysers and pipes.",
  "t4.chalk":"Blackboard chalk is mostly calcium sulphate. Its Kₛₚ is far larger than the others here, so a piece of chalk slowly dissolves until the water around it is saturated.",
  "t4.lab":"In the lab test for chloride, a few drops of silver nitrate solution give a white cloud of silver chloride at once: its Kₛₚ is so tiny that even 10⁻⁵ mol/L of each ion is enough. The teacher does this with gloves and goggles.",
  "c.kidney":"crystals can grow","c.limescale":"white scale","c.chalk":"chalk slowly dissolves","c.lab":"white cloud forms","c.dis":"dissolves","c.ppt":"precipitates",
  "q1":"On the board: [{cat}] = {c1} mM and [{an}] = {c2} mM. Kₛₚ of {salt} = {k}. Will a precipitate form?",
  "q2":"A salt AB has Kₛₚ = {k}. Find its molar solubility s in pure water.",
  "q3":"The solubility of {caf} in water is {s} {u}. Find its Kₛₚ.",
  "q4":"A solution has [Ag⁺] = {a} {u} and [Cl⁻] = {b} {u}. Kₛₚ of {agcl} = 1.8 × 10⁻¹⁰. Does {agcl} precipitate?",
  "a4y":"yes: {agcl} precipitates","a4n":"no: {agcl} stays dissolved",
  "t5":"Common ion effect, worked live: in pure water {salt} dissolves to {s} {u}; in this solution, which already holds {b} {u} of {an}, only about {sc} {u}, i.e. {k} times less. Water treatment uses this to remove unwanted ions.",
  "t5z":"Common ion effect: with no {an} in the water the salt dissolves fully up to s. Raise the second slider: the shared ion makes the salt far less soluble.",
  "q5":"Common ion effect: {s} has Kₛₚ = {K}. Find its solubility in pure water and in {c} {u} {i} solution.",
  "s5b":"In {c} M of the common ion: Kₛₚ = s′ × {c}, so s′ = Kₛₚ ÷ {c}",
  "a5":"{f} times less soluble in the salt solution"
 },
 es:{
   "sw.ex.kidney":"Los cálculos de riñón suelen ser de oxalato de calcio (solo ciencia general: dolor fuerte en la espalda o el costado → ve al médico).","sw.ex.limescale":"La cal blanca se acumula en los hervidores.","sw.ex.chalk":"Un trozo de tiza está en agua.","sw.ex.lab":"En el laboratorio, un profesor detecta cloruro con nitrato de plata (guantes y gafas).","sw.board":"En el tablero: agua con {c1} mM de iones de {cat} y {c2} mM de iones de {an} (mM: milimoles por litro), y la sal es <b>{nm}</b>.","sw.idea":"Algunas sales casi no se disuelven. El agua solo puede tener cierta cantidad de sus dos iones juntos; ese límite es el <b>producto de solubilidad</b>. Multiplica las cantidades de iones: por debajo del límite se puede disolver más, por encima sale sólido (un <b>precipitado</b>).","sw.noIon":"Sin iones de {ion} en el agua, la sal no puede formarse.","sw.mul":"Multiplica las cantidades de iones y compara con el límite: el producto es <b>{x} ×</b> el límite.","sw.mulF":"Multiplica las cantidades de iones (el fluoruro cuenta dos veces, así que su cantidad va al cuadrado) y compara con el límite: el producto es <b>{x} ×</b> el límite.","sw.unsat":"Eso es menos de 1, así que el agua está <b>insaturada</b>: todavía se podría disolver más sólido.","sw.sat":"Eso es más o menos 1: el agua está <b>saturada</b>, justo llena. El sólido se disuelve y se forma al mismo ritmo.","sw.ppt":"Eso es más de 1: demasiados iones, así que sale {nm} sólido, unos <b>{mg} mg en cada litro</b>, hasta que el producto vuelve al límite.","sw.pure":"En agua pura, como mucho se disuelven {amt} de {nm} por litro.","sw.kidney":"Beber suficiente agua ayuda a mantenerlo disuelto.","sw.lime":"Calentar agua dura produce carbonato, que la hace pasar el límite.","sw.try":"Pruébalo: sube el control de {an} y mira cómo aparece el sólido blanco.","sw.nm.agcl":"cloruro de plata","sw.nm.caco3":"carbonato de calcio","sw.nm.caso4":"sulfato de calcio","sw.nm.caox":"oxalato de calcio","sw.nm.caf2":"fluoruro de calcio","sw.in.0":"plata","sw.in.1":"calcio","sw.in.2":"cloruro","sw.in.3":"carbonato","sw.in.4":"sulfato","sw.in.5":"oxalato","sw.in.6":"fluoruro",
  "gb.p1":"Solubilidad y pH: las sales cuyo anión es una base, como los hidróxidos ({a}) y los carbonatos ({b}), se disuelven mucho más en ácido, porque el H⁺ retira el anión y empuja la disolución hacia delante. Las sales de ácidos fuertes, como {c}, casi no cambian.",
  "gb.pq":"El {f} tiene Kₛₚ = 5.6 × 10⁻¹². ¿Cuál es su solubilidad molar en una disolución amortiguada a pH {ph}?",
  "name":"Producto de solubilidad (Kₛₚ)",
  "fsub":"para una sal MₐXᵦ en agua: compara el producto iónico Q con Kₛₚ (25 °C); 1 mM = 0.001 mol/L",
  "idea":"Una sal poco soluble se disuelve hasta que el producto iónico llega a Kₛₚ; entonces la disolución está saturada. Multiplica las concentraciones de los iones, cada una elevada a su número en la fórmula: si Q es menor que Kₛₚ se disuelve más sólido; si Q es mayor, el sólido sale como precipitado.",
  "p.s":"sal","p.c1":"concentración del catión","p.c2":"concentración del anión",
  "ex.kidney":"🩺 Sales de los cálculos renales (general)","ex.limescale":"🫖 Sarro en un hervidor","ex.chalk":"🧑‍🏫 Tiza en agua","ex.lab":"🧪 Prueba de precipitación en el laboratorio",
  "u.ml":"mol·L⁻¹","v.st":"qué ocurre","v.s":"solubilidad en agua pura","v.solid":"sólido que se forma",
  "st.u":"insaturada: se disuelve más","st.s":"saturada: en equilibrio","st.p":"se forma precipitado",
  "t1":"Producto iónico: {qf} con {a} y {b} da Q = {q}. Para {salt}, Kₛₚ = {k}.",
  "t2u":"Q < Kₛₚ: la disolución está insaturada, así que aún puede disolverse más sólido.",
  "t2s":"Q ≈ Kₛₚ: la disolución está saturada; disolverse y precipitar ocurren a la misma velocidad.",
  "t2p":"Q > Kₛₚ (unas {x} veces más): sale {salt} sólido hasta que Q vuelve a Kₛₚ, unos {m} mg por cada litro.",
  "t3":"Pregunta: en agua pura el {salt} se disuelve hasta s = {s} {u} ({g} g/L). ¿Por qué se disuelve aún menos si se añade más {an}? (Efecto del ion común: Q sube y sale sólido.)",
  "t4.kidney":"Los cálculos renales suelen ser de oxalato de calcio. La orina a menudo supera su Kₛₚ; los inhibidores naturales y beber suficiente agua suelen impedir que crezcan los cristales. Esto es ciencia general, no consejo médico: quien tenga dolor fuerte en la espalda o el costado debe ver a un médico.",
  "t4.limescale":"El agua dura lleva Ca²⁺ e hidrogenocarbonato. Al calentar, el hidrogenocarbonato pasa a carbonato y se escapa CO₂, así que Q del carbonato de calcio supera Kₛₚ y el sarro blanco cubre hervidores, calentadores y tuberías.",
  "t4.chalk":"La tiza de pizarra es sobre todo sulfato de calcio. Su Kₛₚ es mucho mayor que el de las otras sales, así que un trozo de tiza se disuelve despacio hasta saturar el agua que lo rodea.",
  "t4.lab":"En la prueba de cloruros, unas gotas de disolución de nitrato de plata dan al instante una nube blanca de cloruro de plata: su Kₛₚ es tan pequeño que basta con 10⁻⁵ mol/L de cada ion. La profesora lo hace con guantes y gafas.",
  "c.kidney":"pueden crecer cristales","c.limescale":"sarro blanco","c.chalk":"la tiza se disuelve despacio","c.lab":"se forma una nube blanca","c.dis":"se disuelve","c.ppt":"precipita",
  "q1":"En la pizarra: [{cat}] = {c1} mM y [{an}] = {c2} mM. Kₛₚ del {salt} = {k}. ¿Se forma precipitado?",
  "q2":"Una sal AB tiene Kₛₚ = {k}. Halla su solubilidad molar s en agua pura.",
  "q3":"La solubilidad del {caf} en agua es {s} {u}. Halla su Kₛₚ.",
  "q4":"Una disolución tiene [Ag⁺] = {a} {u} y [Cl⁻] = {b} {u}. Kₛₚ del {agcl} = 1.8 × 10⁻¹⁰. ¿Precipita el {agcl}?",
  "a4y":"sí: el {agcl} precipita","a4n":"no: el {agcl} sigue disuelto",
  "t5":"Efecto del ion común, en vivo: en agua pura el {salt} se disuelve hasta {s} {u}; en esta disolución, que ya tiene {b} {u} de {an}, solo unos {sc} {u}, es decir, {k} veces menos. El tratamiento de aguas lo usa para quitar iones no deseados.",
  "t5z":"Efecto del ion común: sin {an} en el agua la sal se disuelve del todo hasta s. Sube el segundo control: el ion compartido hace la sal mucho menos soluble.",
  "q5":"Efecto del ion común: el {s} tiene Kₛₚ = {K}. Halla su solubilidad en agua pura y en una disolución {c} {u} de {i}.",
  "s5b":"Con {c} M del ion común: Kₛₚ = s′ × {c}, así que s′ = Kₛₚ ÷ {c}",
  "a5":"{f} veces menos soluble en la disolución salina"
 },
 hi:{
   "sw.ex.kidney":"गुर्दे की पथरी अक्सर कैल्शियम ऑक्सलेट होती है (केवल सामान्य विज्ञान: कमर या बगल में तेज़ दर्द → डॉक्टर को दिखाएँ)।","sw.ex.limescale":"केतली में सफ़ेद चूने की परत जमती है।","sw.ex.chalk":"चॉक का एक टुकड़ा पानी में पड़ा है।","sw.ex.lab":"प्रयोगशाला में शिक्षक सिल्वर नाइट्रेट से क्लोराइड की जाँच करते हैं (दस्ताने और चश्मा)।","sw.board":"बोर्ड पर: पानी में {c1} mM {cat} आयन और {c2} mM {an} आयन हैं (mM: मिलीमोल प्रति लीटर), और लवण <b>{nm}</b> है।","sw.idea":"कुछ लवण मुश्किल से घुलते हैं। पानी उनके दोनों आयनों को एक साथ एक सीमा तक ही रख सकता है; वह सीमा <b>विलेयता गुणनफल</b> है। आयनों की मात्राएँ गुणा करो: सीमा से नीचे और घुल सकता है, ऊपर होने पर ठोस निकलता है (<b>अवक्षेप</b>)।","sw.noIon":"पानी में {ion} आयन न होने से लवण बन ही नहीं सकता।","sw.mul":"आयनों की मात्राएँ गुणा करो और सीमा से तुलना करो: गुणनफल सीमा का <b>{x} ×</b> है।","sw.mulF":"आयनों की मात्राएँ गुणा करो (फ़्लोराइड दो बार गिना जाता है, इसलिए उसकी मात्रा का वर्ग होता है) और सीमा से तुलना करो: गुणनफल सीमा का <b>{x} ×</b> है।","sw.unsat":"यह 1 से कम है, इसलिए पानी <b>असंतृप्त</b> है: और ठोस अभी घुल सकता है।","sw.sat":"यह लगभग 1 है: पानी <b>संतृप्त</b> है, ठीक भरा हुआ। ठोस उसी दर से घुलता और बनता है।","sw.ppt":"यह 1 से ज़्यादा है: बहुत सारे आयन, इसलिए ठोस {nm} निकलता है, लगभग <b>हर लीटर में {mg} mg</b>, जब तक गुणनफल वापस सीमा तक न आ जाए।","sw.pure":"शुद्ध पानी में एक लीटर में अधिकतम {amt} {nm} घुलता है।","sw.kidney":"पर्याप्त पानी पीने से यह घुला रहता है।","sw.lime":"कठोर पानी गरम करने से कार्बोनेट बनता है, जो इसे सीमा के पार कर देता है।","sw.try":"करके देखो: {an} स्लाइडर बढ़ाओ और देखो सफ़ेद ठोस दिखता है।","sw.nm.agcl":"सिल्वर क्लोराइड","sw.nm.caco3":"कैल्शियम कार्बोनेट","sw.nm.caso4":"कैल्शियम सल्फ़ेट","sw.nm.caox":"कैल्शियम ऑक्सलेट","sw.nm.caf2":"कैल्शियम फ़्लोराइड","sw.in.0":"सिल्वर","sw.in.1":"कैल्शियम","sw.in.2":"क्लोराइड","sw.in.3":"कार्बोनेट","sw.in.4":"सल्फ़ेट","sw.in.5":"ऑक्सलेट","sw.in.6":"फ़्लोराइड",
  "gb.p1":"विलेयता और pH: जिन लवणों का ऋणायन क्षारक है, जैसे हाइड्रॉक्साइड ({a}) और कार्बोनेट ({b}), वे अम्ल में बहुत अधिक घुलते हैं, क्योंकि H⁺ ऋणायन को हटाकर घुलने को आगे खींचता है। प्रबल अम्लों के लवण, जैसे {c}, लगभग नहीं बदलते।",
  "gb.pq":"{f} का Kₛₚ = 5.6 × 10⁻¹² है। pH {ph} पर बफ़र किए गए विलयन में इसकी मोलर विलेयता क्या है?",
  "name":"विलेयता गुणनफल (Kₛₚ)",
  "fsub":"जल में लवण MₐXᵦ के लिए: आयनिक गुणनफल Q की तुलना Kₛₚ (25 °C) से करें; 1 mM = 0.001 मोल/L",
  "idea":"अल्प विलेय लवण तब तक घुलता है जब तक आयनिक गुणनफल Kₛₚ तक न पहुँच जाए; तब विलयन संतृप्त होता है। आयनों की सांद्रताओं को सूत्र में उनकी संख्या की घात देकर गुणा कीजिए: Q, Kₛₚ से कम हो तो और ठोस घुलता है; Q, Kₛₚ से अधिक हो तो ठोस अवक्षेप बनकर निकलता है।",
  "p.s":"लवण","p.c1":"धनायन की सांद्रता","p.c2":"ऋणायन की सांद्रता",
  "ex.kidney":"🩺 गुर्दे की पथरी के लवण (सामान्य)","ex.limescale":"🫖 केतली में जमी पपड़ी","ex.chalk":"🧑‍🏫 पानी में चॉक","ex.lab":"🧪 प्रयोगशाला में अवक्षेपण परीक्षण",
  "u.ml":"मोल/L","v.st":"क्या होता है","v.s":"शुद्ध जल में विलेयता","v.solid":"बनने वाला ठोस",
  "st.u":"असंतृप्त: और घुलता है","st.s":"संतृप्त: संतुलन","st.p":"अवक्षेप बनता है",
  "t1":"आयनिक गुणनफल: {qf}, जहाँ {a} और {b}, तो Q = {q}। {salt} के लिए Kₛₚ = {k}।",
  "t2u":"Q < Kₛₚ: विलयन असंतृप्त है, इसलिए अभी और ठोस घुल सकता है।",
  "t2s":"Q ≈ Kₛₚ: विलयन संतृप्त है; घुलना और अवक्षेपित होना एक ही दर से चलते हैं।",
  "t2p":"Q > Kₛₚ (लगभग {x} गुना अधिक): ठोस {salt} तब तक निकलता है जब तक Q फिर Kₛₚ तक न आ जाए, हर लीटर में लगभग {m} mg।",
  "t3":"पूछिए: शुद्ध जल में {salt} की विलेयता s = {s} {u} ({g} g/L) है। अतिरिक्त {an} डालने पर यह और कम क्यों घुलता है? (सम आयन प्रभाव: Q बढ़ता है, इसलिए ठोस निकलता है।)",
  "t4.kidney":"गुर्दे की पथरी प्रायः कैल्शियम ऑक्सलेट की होती है। मूत्र अक्सर इसके Kₛₚ से ऊपर होता है; शरीर के प्राकृतिक अवरोधक और पर्याप्त पानी पीना प्रायः क्रिस्टल बढ़ने से रोकते हैं। यह सामान्य विज्ञान है, चिकित्सा सलाह नहीं: पीठ या बगल में तेज़ दर्द हो तो डॉक्टर को दिखाएँ।",
  "t4.limescale":"कठोर जल में Ca²⁺ और हाइड्रोजनकार्बोनेट होते हैं। गरम करने पर हाइड्रोजनकार्बोनेट कार्बोनेट बनता है और CO₂ निकल जाती है, इसलिए कैल्शियम कार्बोनेट का Q, Kₛₚ से ऊपर चला जाता है और केतली, गीज़र व पाइपों पर सफ़ेद पपड़ी जमती है।",
  "t4.chalk":"बोर्ड का चॉक मुख्यतः कैल्शियम सल्फेट है। इसका Kₛₚ यहाँ के बाकी लवणों से बहुत बड़ा है, इसलिए चॉक का टुकड़ा धीरे-धीरे तब तक घुलता है जब तक आसपास का पानी संतृप्त न हो जाए।",
  "t4.lab":"क्लोराइड के प्रयोगशाला परीक्षण में सिल्वर नाइट्रेट विलयन की कुछ बूँदें तुरंत सिल्वर क्लोराइड का सफ़ेद बादल बना देती हैं: इसका Kₛₚ इतना छोटा है कि हर आयन का 10⁻⁵ मोल/L भी काफ़ी है। शिक्षक यह दस्ताने और चश्मा पहनकर करते हैं।",
  "c.kidney":"क्रिस्टल बढ़ सकते हैं","c.limescale":"सफ़ेद पपड़ी","c.chalk":"चॉक धीरे घुलता है","c.lab":"सफ़ेद बादल बनता है","c.dis":"घुलता है","c.ppt":"अवक्षेपित",
  "q1":"बोर्ड पर: [{cat}] = {c1} mM और [{an}] = {c2} mM। {salt} का Kₛₚ = {k}। क्या अवक्षेप बनेगा?",
  "q2":"एक लवण AB का Kₛₚ = {k} है। शुद्ध जल में उसकी मोलर विलेयता s ज्ञात कीजिए।",
  "q3":"जल में {caf} की विलेयता {s} {u} है। उसका Kₛₚ ज्ञात कीजिए।",
  "q4":"एक विलयन में [Ag⁺] = {a} {u} और [Cl⁻] = {b} {u} है। {agcl} का Kₛₚ = 1.8 × 10⁻¹⁰। क्या {agcl} अवक्षेपित होगा?",
  "a4y":"हाँ: {agcl} अवक्षेपित होता है","a4n":"नहीं: {agcl} घुला रहता है",
  "t5":"सम-आयन प्रभाव, सजीव: शुद्ध जल में {salt} की विलेयता {s} {u} है; इस विलयन में, जिसमें पहले से {b} {u} {an} है, केवल लगभग {sc} {u}, यानी {k} गुना कम। जल शोधन में अनचाहे आयन हटाने के लिए इसका उपयोग होता है।",
  "t5z":"सम-आयन प्रभाव: जल में {an} न हो तो लवण s तक पूरा घुलता है। दूसरा स्लाइडर बढ़ाइए: साझा आयन लवण को बहुत कम विलेय बना देता है।",
  "q5":"सम-आयन प्रभाव: {s} का Kₛₚ = {K} है। शुद्ध जल में और {c} {u} {i} विलयन में इसकी विलेयता ज्ञात कीजिए।",
  "s5b":"{c} M सम-आयन में: Kₛₚ = s′ × {c}, इसलिए s′ = Kₛₚ ÷ {c}",
  "a5":"लवण विलयन में {f} गुना कम विलेय"
 },
 te:{
   "sw.ex.kidney":"కిడ్నీ రాళ్లు తరచుగా కాల్షియం ఆక్సలేట్ (సాధారణ విజ్ఞానం మాత్రమే: వీపు లేదా పక్కలో తీవ్రమైన నొప్పి → డాక్టర్‌ను కలవండి).","sw.ex.limescale":"కెటిల్‌లలో తెల్లని సున్నపు పొర పేరుకుంటుంది.","sw.ex.chalk":"ఒక సుద్దముక్క నీటిలో ఉంది.","sw.ex.lab":"ప్రయోగశాలలో ఉపాధ్యాయుడు సిల్వర్ నైట్రేట్‌తో క్లోరైడ్‌ను పరీక్షిస్తారు (చేతి తొడుగులు, కళ్లద్దాలు).","sw.board":"బోర్డుపై: నీటిలో {c1} mM {cat} అయాన్లు, {c2} mM {an} అయాన్లు ఉన్నాయి (mM: లీటరుకు మిల్లీమోల్స్), లవణం <b>{nm}</b>.","sw.idea":"కొన్ని లవణాలు కొంచెమే కరుగుతాయి. నీరు వాటి రెండు అయాన్లను కలిపి ఒక హద్దు వరకే ఉంచగలదు; ఆ హద్దే <b>ద్రావణీయతా లబ్ధం</b>. అయాన్ల పరిమాణాలను గుణించు: హద్దు కంటే తక్కువైతే ఇంకా కరుగుతుంది, ఎక్కువైతే ఘనం బయటికి వస్తుంది (<b>అవక్షేపం</b>).","sw.noIon":"నీటిలో {ion} అయాన్లు లేకపోతే లవణం అసలు ఏర్పడదు.","sw.mul":"అయాన్ల పరిమాణాలను గుణించి హద్దుతో పోల్చు: లబ్ధం హద్దుకు <b>{x} ×</b>.","sw.mulF":"అయాన్ల పరిమాణాలను గుణించి (ఫ్లోరైడ్ రెండుసార్లు లెక్క, కాబట్టి దాని పరిమాణం వర్గం అవుతుంది) హద్దుతో పోల్చు: లబ్ధం హద్దుకు <b>{x} ×</b>.","sw.unsat":"అది 1 కంటే తక్కువ, కాబట్టి నీరు <b>అసంతృప్తం</b>: ఇంకా ఘనం కరగగలదు.","sw.sat":"అది సుమారు 1: నీరు <b>సంతృప్తం</b>, సరిగ్గా నిండింది. ఘనం అదే రేటుతో కరుగుతుంది, ఏర్పడుతుంది.","sw.ppt":"అది 1 కంటే ఎక్కువ: అయాన్లు చాలా ఎక్కువ, కాబట్టి ఘన {nm} బయటికి వస్తుంది, సుమారు <b>ప్రతి లీటరుకు {mg} mg</b>, లబ్ధం మళ్లీ హద్దుకు వచ్చే వరకు.","sw.pure":"శుద్ధ నీటిలో ఒక లీటరులో గరిష్ఠంగా {amt} {nm} కరుగుతుంది.","sw.kidney":"తగినంత నీరు తాగితే అది కరిగి ఉంటుంది.","sw.lime":"కఠిన జలాన్ని వేడి చేస్తే కార్బొనేట్ ఏర్పడి హద్దు దాటిస్తుంది.","sw.try":"ప్రయత్నించు: {an} స్లైడర్ పెంచి తెల్లని ఘనం కనిపించడం చూడు.","sw.nm.agcl":"సిల్వర్ క్లోరైడ్","sw.nm.caco3":"కాల్షియం కార్బొనేట్","sw.nm.caso4":"కాల్షియం సల్ఫేట్","sw.nm.caox":"కాల్షియం ఆక్సలేట్","sw.nm.caf2":"కాల్షియం ఫ్లోరైడ్","sw.in.0":"సిల్వర్","sw.in.1":"కాల్షియం","sw.in.2":"క్లోరైడ్","sw.in.3":"కార్బొనేట్","sw.in.4":"సల్ఫేట్","sw.in.5":"ఆక్సలేట్","sw.in.6":"ఫ్లోరైడ్",
  "gb.p1":"ద్రావణీయత, pH: ఆనయాన్ క్షారమైన లవణాలు, హైడ్రాక్సైడ్లు ({a}), కార్బొనేట్లు ({b}) వంటివి, ఆమ్లంలో చాలా ఎక్కువ కరుగుతాయి, ఎందుకంటే H⁺ ఆనయాన్‌ను తొలగించి కరగడాన్ని ముందుకు లాగుతుంది. బలమైన ఆమ్లాల లవణాలు, {c} వంటివి, దాదాపు మారవు.",
  "gb.pq":"{f} కు Kₛₚ = 5.6 × 10⁻¹². pH {ph} వద్ద బఫర్ చేసిన ద్రావణంలో దాని మోలార్ ద్రావణీయత ఎంత?",
  "name":"ద్రావణీయతా లబ్ధం (Kₛₚ)",
  "fsub":"నీటిలో లవణం MₐXᵦ కి: అయానిక లబ్ధం Q ను Kₛₚ (25 °C) తో పోల్చండి; 1 mM = 0.001 మోల్/L",
  "idea":"అల్ప ద్రావణీయ లవణం అయానిక లబ్ధం Kₛₚ కు చేరే వరకు కరుగుతుంది; అప్పుడు ద్రావణం సంతృప్తమవుతుంది. అయాన్ల గాఢతలను సూత్రంలోని వాటి సంఖ్య ఘాతంగా తీసుకుని గుణించండి: Q, Kₛₚ కంటే తక్కువైతే ఇంకా ఘనం కరుగుతుంది; ఎక్కువైతే ఘనం అవక్షేపంగా బయటకు వస్తుంది.",
  "p.s":"లవణం","p.c1":"కాటయాన్ గాఢత","p.c2":"ఆనయాన్ గాఢత",
  "ex.kidney":"🩺 మూత్రపిండాల్లో రాళ్ల లవణాలు (సాధారణ)","ex.limescale":"🫖 కెటిల్‌లో గార","ex.chalk":"🧑‍🏫 నీటిలో సుద్ద","ex.lab":"🧪 ప్రయోగశాలలో అవక్షేప పరీక్ష",
  "u.ml":"మోల్/L","v.st":"ఏం జరుగుతుంది","v.s":"శుద్ధ నీటిలో ద్రావణీయత","v.solid":"ఏర్పడే ఘనం",
  "st.u":"అసంతృప్తం: ఇంకా కరుగుతుంది","st.s":"సంతృప్తం: సమతాస్థితి","st.p":"అవక్షేపం ఏర్పడుతుంది",
  "t1":"అయానిక లబ్ధం: {qf}, ఇక్కడ {a}, {b}, కాబట్టి Q = {q}. {salt} కి Kₛₚ = {k}.",
  "t2u":"Q < Kₛₚ: ద్రావణం అసంతృప్తం, కాబట్టి ఇంకా ఘనం కరగగలదు.",
  "t2s":"Q ≈ Kₛₚ: ద్రావణం సంతృప్తం; కరగడం, అవక్షేపించడం ఒకే వేగంతో జరుగుతాయి.",
  "t2p":"Q > Kₛₚ (సుమారు {x} రెట్లు ఎక్కువ): Q తిరిగి Kₛₚ కు వచ్చే వరకు ఘన {salt} బయటకు వస్తుంది, ప్రతి లీటరులో సుమారు {m} mg.",
  "t3":"అడగండి: శుద్ధ నీటిలో {salt} ద్రావణీయత s = {s} {u} ({g} g/L). అదనంగా {an} కలిపితే అది ఇంకా తక్కువగా ఎందుకు కరుగుతుంది? (సమాన అయాన్ ప్రభావం: Q పెరిగి ఘనం బయటకు వస్తుంది.)",
  "t4.kidney":"మూత్రపిండాల్లో రాళ్లు తరచుగా కాల్షియం ఆక్సలేట్‌తో ఉంటాయి. మూత్రం తరచుగా దాని Kₛₚ కంటే ఎక్కువగా ఉంటుంది; శరీరంలోని సహజ నిరోధకాలు, తగినంత నీరు తాగడం సాధారణంగా స్ఫటికాలు పెరగకుండా ఆపుతాయి. ఇది సాధారణ విజ్ఞానం, వైద్య సలహా కాదు: వీపు లేదా పక్కలో తీవ్రమైన నొప్పి ఉంటే వైద్యుడిని సంప్రదించండి.",
  "t4.limescale":"కఠిన జలంలో Ca²⁺, హైడ్రోజన్ కార్బొనేట్ ఉంటాయి. వేడి చేస్తే హైడ్రోజన్ కార్బొనేట్ కార్బొనేట్‌గా మారి CO₂ బయటకు పోతుంది, కాబట్టి కాల్షియం కార్బొనేట్ Q, Kₛₚ ను దాటి కెటిల్, గీజర్, పైపులపై తెల్లని గార పేరుకుంటుంది.",
  "t4.chalk":"బోర్డు సుద్ద ముఖ్యంగా కాల్షియం సల్ఫేట్. దాని Kₛₚ ఇక్కడి ఇతర లవణాల కంటే చాలా పెద్దది, కాబట్టి సుద్ద ముక్క చుట్టూ ఉన్న నీరు సంతృప్తమయ్యే వరకు నెమ్మదిగా కరుగుతుంది.",
  "t4.lab":"క్లోరైడ్ ప్రయోగశాల పరీక్షలో సిల్వర్ నైట్రేట్ ద్రావణం కొన్ని చుక్కలు వెంటనే సిల్వర్ క్లోరైడ్ తెల్లని మబ్బును ఏర్పరుస్తాయి: దాని Kₛₚ ఎంత చిన్నదంటే ప్రతి అయాన్ 10⁻⁵ మోల్/L ఉన్నా చాలు. ఉపాధ్యాయులు చేతి తొడుగులు, కళ్లద్దాలతో దీన్ని చేస్తారు.",
  "c.kidney":"స్ఫటికాలు పెరగవచ్చు","c.limescale":"తెల్లని గార","c.chalk":"సుద్ద నెమ్మదిగా కరుగుతుంది","c.lab":"తెల్లని మబ్బు ఏర్పడుతుంది","c.dis":"కరుగుతుంది","c.ppt":"అవక్షేపిస్తుంది",
  "q1":"బోర్డుపై: [{cat}] = {c1} mM, [{an}] = {c2} mM. {salt} Kₛₚ = {k}. అవక్షేపం ఏర్పడుతుందా?",
  "q2":"ఒక లవణం AB యొక్క Kₛₚ = {k}. శుద్ధ నీటిలో దాని మోలార్ ద్రావణీయత s కనుగొనండి.",
  "q3":"నీటిలో {caf} ద్రావణీయత {s} {u}. దాని Kₛₚ కనుగొనండి.",
  "q4":"ఒక ద్రావణంలో [Ag⁺] = {a} {u}, [Cl⁻] = {b} {u}. {agcl} Kₛₚ = 1.8 × 10⁻¹⁰. {agcl} అవక్షేపిస్తుందా?",
  "a4y":"అవును: {agcl} అవక్షేపిస్తుంది","a4n":"లేదు: {agcl} కరిగే ఉంటుంది",
  "t5":"సామాన్య అయాన్ ప్రభావం, ప్రత్యక్షంగా: శుద్ధ నీటిలో {salt} ద్రావణీయత {s} {u}; ముందే {b} {u} {an} ఉన్న ఈ ద్రావణంలో సుమారు {sc} {u} మాత్రమే, అంటే {k} రెట్లు తక్కువ. నీటి శుద్ధిలో అవాంఛిత అయాన్లను తొలగించడానికి దీనిని వాడతారు.",
  "t5z":"సామాన్య అయాన్ ప్రభావం: నీటిలో {an} లేకపోతే లవణం s వరకు పూర్తిగా కరుగుతుంది. రెండో స్లైడర్ పెంచండి: పంచుకున్న అయాన్ లవణాన్ని చాలా తక్కువ ద్రావణీయం చేస్తుంది.",
  "q5":"సామాన్య అయాన్ ప్రభావం: {s} యొక్క Kₛₚ = {K}. శుద్ధ నీటిలో, {c} {u} {i} ద్రావణంలో దాని ద్రావణీయత కనుగొనండి.",
  "s5b":"{c} M సామాన్య అయాన్‌లో: Kₛₚ = s′ × {c}, కాబట్టి s′ = Kₛₚ ÷ {c}",
  "a5":"లవణ ద్రావణంలో {f} రెట్లు తక్కువ ద్రావణీయం"
 },
 ta:{
   "sw.ex.kidney":"சிறுநீரகக் கற்கள் பெரும்பாலும் கால்சியம் ஆக்சலேட் (பொது அறிவியல் மட்டும்: முதுகு அல்லது விலாவில் கடும் வலி → மருத்துவரைப் பாருங்கள்).","sw.ex.limescale":"கெட்டில்களில் வெள்ளைச் சுண்ணப் படிவு சேர்கிறது.","sw.ex.chalk":"ஒரு சாக்குத் துண்டு நீரில் உள்ளது.","sw.ex.lab":"ஆய்வகத்தில் ஆசிரியர் சில்வர் நைட்ரேட்டால் குளோரைடைச் சோதிக்கிறார் (கையுறைகள், கண்ணாடிகள்).","sw.board":"பலகையில்: நீரில் {c1} mM {cat} அயனிகளும் {c2} mM {an} அயனிகளும் உள்ளன (mM: லிட்டருக்கு மில்லிமோல்), உப்பு <b>{nm}</b>.","sw.idea":"சில உப்புகள் அரிதாகவே கரைகின்றன. நீர் அவற்றின் இரண்டு அயனிகளையும் சேர்த்து ஒரு வரம்பு வரையே வைத்திருக்க முடியும்; அந்த வரம்பே <b>கரைதிறன் பெருக்கம்</b>. அயனி அளவுகளைப் பெருக்கு: வரம்புக்குக் கீழ் என்றால் மேலும் கரையும், மேல் என்றால் திண்மம் வெளிவரும் (<b>வீழ்படிவு</b>).","sw.noIon":"நீரில் {ion} அயனிகள் இல்லாததால், உப்பு உருவாகவே முடியாது.","sw.mul":"அயனி அளவுகளைப் பெருக்கி வரம்புடன் ஒப்பிடு: பெருக்கம் வரம்பின் <b>{x} ×</b>.","sw.mulF":"அயனி அளவுகளைப் பெருக்கி (ஃபுளோரைடு இருமுறை எண்ணப்படும், எனவே அதன் அளவு வர்க்கமாகும்) வரம்புடன் ஒப்பிடு: பெருக்கம் வரம்பின் <b>{x} ×</b>.","sw.unsat":"அது 1 க்குக் குறைவு, எனவே நீர் <b>தெவிட்டாதது</b>: இன்னும் திண்மம் கரையலாம்.","sw.sat":"அது சுமார் 1: நீர் <b>தெவிட்டியது</b>, சரியாக நிரம்பியது. திண்மம் அதே வீதத்தில் கரைகிறது, உருவாகிறது.","sw.ppt":"அது 1 க்கு மேல்: அயனிகள் மிக அதிகம், எனவே திண்ம {nm} வெளிவருகிறது, சுமார் <b>ஒவ்வொரு லிட்டரிலும் {mg} mg</b>, பெருக்கம் மீண்டும் வரம்புக்கு வரும் வரை.","sw.pure":"தூய நீரில் ஒரு லிட்டரில் அதிகபட்சம் {amt} {nm} கரைகிறது.","sw.kidney":"போதுமான நீர் குடிப்பது அதைக் கரைந்த நிலையில் வைக்க உதவும்.","sw.lime":"கடின நீரைச் சூடாக்குவது கார்பனேட்டை உருவாக்கி, அதை வரம்புக்கு மேல் தள்ளுகிறது.","sw.try":"முயன்று பார்: {an} நகர்த்தியைக் கூட்டி வெள்ளைத் திண்மம் தோன்றுவதைப் பார்.","sw.nm.agcl":"சில்வர் குளோரைடு","sw.nm.caco3":"கால்சியம் கார்பனேட்","sw.nm.caso4":"கால்சியம் சல்பேட்","sw.nm.caox":"கால்சியம் ஆக்சலேட்","sw.nm.caf2":"கால்சியம் ஃபுளோரைடு","sw.in.0":"சில்வர்","sw.in.1":"கால்சியம்","sw.in.2":"குளோரைடு","sw.in.3":"கார்பனேட்","sw.in.4":"சல்பேட்","sw.in.5":"ஆக்சலேட்","sw.in.6":"ஃபுளோரைடு",
  "gb.p1":"கரைதிறனும் pH உம்: எதிர்அயனி காரமாக உள்ள உப்புகள், ஹைட்ராக்சைடுகள் ({a}), கார்பனேட்டுகள் ({b}) போன்றவை, அமிலத்தில் மிக அதிகமாகக் கரைகின்றன, ஏனெனில் H⁺ எதிர்அயனியை நீக்கிக் கரைதலை முன்னே இழுக்கிறது. வலிமையான அமிலங்களின் உப்புகள், {c} போன்றவை, மாறுவதில்லை.",
  "gb.pq":"{f} இன் Kₛₚ = 5.6 × 10⁻¹². pH {ph} இல் தாங்கல் செய்த கரைசலில் அதன் மோலார் கரைதிறன் என்ன?",
  "name":"கரைதிறன் பெருக்கம் (Kₛₚ)",
  "fsub":"நீரில் உப்பு MₐXᵦ க்கு: அயனிப் பெருக்கம் Q ஐ Kₛₚ (25 °C) உடன் ஒப்பிடுக; 1 mM = 0.001 மோல்/L",
  "idea":"குறைவாகக் கரையும் உப்பு, அயனிப் பெருக்கம் Kₛₚ ஐ அடையும் வரை கரைகிறது; அப்போது கரைசல் தெவிட்டியது. அயனிச் செறிவுகளை வாய்ப்பாட்டில் உள்ள அவற்றின் எண்ணிக்கையை அடுக்காகக் கொண்டு பெருக்குங்கள்: Q, Kₛₚ ஐவிடக் குறைவெனில் மேலும் திண்மம் கரையும்; அதிகமெனில் திண்மம் வீழ்படிவாக வெளிவரும்.",
  "p.s":"உப்பு","p.c1":"நேர் அயனிச் செறிவு","p.c2":"எதிர் அயனிச் செறிவு",
  "ex.kidney":"🩺 சிறுநீரகக் கல் உப்புகள் (பொது)","ex.limescale":"🫖 கெட்டிலில் உப்புப் படிவு","ex.chalk":"🧑‍🏫 தண்ணீரில் சாக்பீஸ்","ex.lab":"🧪 ஆய்வகத்தில் வீழ்படிவுச் சோதனை",
  "u.ml":"மோல்/L","v.st":"என்ன நடக்கிறது","v.s":"தூய நீரில் கரைதிறன்","v.solid":"உருவாகும் திண்மம்",
  "st.u":"தெவிட்டாதது: மேலும் கரையும்","st.s":"தெவிட்டியது: சமநிலை","st.p":"வீழ்படிவு உருவாகிறது",
  "t1":"அயனிப் பெருக்கம்: {qf}, இங்கு {a}, {b}, எனவே Q = {q}. {salt} க்கு Kₛₚ = {k}.",
  "t2u":"Q < Kₛₚ: கரைசல் தெவிட்டாதது, எனவே இன்னும் திண்மம் கரையலாம்.",
  "t2s":"Q ≈ Kₛₚ: கரைசல் தெவிட்டியது; கரைதலும் வீழ்படிதலும் ஒரே வேகத்தில் நடக்கின்றன.",
  "t2p":"Q > Kₛₚ (சுமார் {x} மடங்கு அதிகம்): Q மீண்டும் Kₛₚ ஆகும் வரை திண்ம {salt} வெளிவருகிறது, ஒவ்வொரு லிட்டரிலும் சுமார் {m} mg.",
  "t3":"கேளுங்கள்: தூய நீரில் {salt} இன் கரைதிறன் s = {s} {u} ({g} g/L). கூடுதலாக {an} சேர்த்தால் அது ஏன் இன்னும் குறைவாகக் கரைகிறது? (பொது அயனி விளைவு: Q உயர்ந்து திண்மம் வெளிவருகிறது.)",
  "t4.kidney":"சிறுநீரகக் கற்கள் பெரும்பாலும் கால்சியம் ஆக்சலேட்டால் ஆனவை. சிறுநீர் பல நேரம் அதன் Kₛₚ ஐவிட அதிகமாக இருக்கும்; இயற்கையான தடுப்பான்களும் போதுமான நீர் அருந்துவதும் பொதுவாகப் படிகங்கள் வளராமல் தடுக்கின்றன. இது பொது அறிவியல், மருத்துவ அறிவுரை அல்ல: முதுகு அல்லது விலாவில் கடும் வலி இருந்தால் மருத்துவரைப் பாருங்கள்.",
  "t4.limescale":"கடின நீரில் Ca²⁺ உம் ஹைட்ரஜன் கார்பனேட்டும் உள்ளன. சூடாக்கும்போது ஹைட்ரஜன் கார்பனேட் கார்பனேட்டாக மாறி CO₂ வெளியேறுகிறது, எனவே கால்சியம் கார்பனேட்டின் Q, Kₛₚ ஐத் தாண்டி கெட்டில், கீசர், குழாய்களில் வெள்ளைப் படிவு படிகிறது.",
  "t4.chalk":"கரும்பலகைச் சாக்பீஸ் பெரும்பாலும் கால்சியம் சல்பேட். அதன் Kₛₚ இங்குள்ள மற்ற உப்புகளைவிட மிகப் பெரியது, எனவே சாக்பீஸ் துண்டு சுற்றியுள்ள நீர் தெவிட்டும் வரை மெதுவாகக் கரைகிறது.",
  "t4.lab":"குளோரைடுக்கான ஆய்வகச் சோதனையில் சில்வர் நைட்ரேட் கரைசலின் சில துளிகள் உடனே சில்வர் குளோரைடின் வெள்ளை மேகத்தை உருவாக்குகின்றன: அதன் Kₛₚ மிகச் சிறியது, ஒவ்வோர் அயனியும் 10⁻⁵ மோல்/L இருந்தாலே போதும். ஆசிரியர் கையுறையும் கண்ணாடியும் அணிந்து இதைச் செய்வார்.",
  "c.kidney":"படிகங்கள் வளரலாம்","c.limescale":"வெள்ளைப் படிவு","c.chalk":"சாக்பீஸ் மெதுவாகக் கரைகிறது","c.lab":"வெள்ளை மேகம் உருவாகிறது","c.dis":"கரைகிறது","c.ppt":"வீழ்படிகிறது",
  "q1":"பலகையில்: [{cat}] = {c1} mM, [{an}] = {c2} mM. {salt} இன் Kₛₚ = {k}. வீழ்படிவு உருவாகுமா?",
  "q2":"ஓர் உப்பு AB இன் Kₛₚ = {k}. தூய நீரில் அதன் மோலார் கரைதிறன் s ஐக் காண்க.",
  "q3":"நீரில் {caf} இன் கரைதிறன் {s} {u}. அதன் Kₛₚ ஐக் காண்க.",
  "q4":"ஒரு கரைசலில் [Ag⁺] = {a} {u}, [Cl⁻] = {b} {u}. {agcl} இன் Kₛₚ = 1.8 × 10⁻¹⁰. {agcl} வீழ்படியுமா?",
  "a4y":"ஆம்: {agcl} வீழ்படிகிறது","a4n":"இல்லை: {agcl} கரைந்தே இருக்கிறது",
  "t5":"பொது அயனி விளைவு, நேரடியாக: தூய நீரில் {salt} இன் கரைதிறன் {s} {u}; ஏற்கனவே {b} {u} {an} உள்ள இந்தக் கரைசலில் சுமார் {sc} {u} மட்டுமே, அதாவது {k} மடங்கு குறைவு. நீர் சுத்திகரிப்பில் தேவையற்ற அயனிகளை நீக்க இது பயன்படுகிறது.",
  "t5z":"பொது அயனி விளைவு: நீரில் {an} இல்லையெனில் உப்பு s வரை முழுமையாகக் கரையும். இரண்டாவது நகர்த்தியை உயர்த்துங்கள்: பொது அயனி உப்பை மிகக் குறைவாகக் கரையச் செய்கிறது.",
  "q5":"பொது அயனி விளைவு: {s} இன் Kₛₚ = {K}. தூய நீரிலும் {c} {u} {i} கரைசலிலும் அதன் கரைதிறனைக் காண்க.",
  "s5b":"{c} M பொது அயனியில்: Kₛₚ = s′ × {c}, எனவே s′ = Kₛₚ ÷ {c}",
  "a5":"உப்புக் கரைசலில் {f} மடங்கு குறைவாகக் கரையும்"
 },
 kn:{
   "sw.ex.kidney":"ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲುಗಳು ಹೆಚ್ಚಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸಲೇಟ್ (ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ: ಬೆನ್ನು ಅಥವಾ ಪಕ್ಕೆಯಲ್ಲಿ ತೀವ್ರ ನೋವು → ವೈದ್ಯರನ್ನು ಕಾಣಿ).","sw.ex.limescale":"ಕೆಟಲ್‌ಗಳಲ್ಲಿ ಬಿಳಿ ಸುಣ್ಣದ ಪದರ ಕಟ್ಟುತ್ತದೆ.","sw.ex.chalk":"ಒಂದು ಸೀಮೆಸುಣ್ಣದ ತುಂಡು ನೀರಿನಲ್ಲಿದೆ.","sw.ex.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಶಿಕ್ಷಕರು ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನಿಂದ ಕ್ಲೋರೈಡ್ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ (ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ).","sw.board":"ಫಲಕದಲ್ಲಿ: ನೀರಿನಲ್ಲಿ {c1} mM {cat} ಅಯಾನುಗಳು ಮತ್ತು {c2} mM {an} ಅಯಾನುಗಳು ಇವೆ (mM: ಲೀಟರ್‌ಗೆ ಮಿಲಿಮೋಲ್), ಲವಣ <b>{nm}</b>.","sw.idea":"ಕೆಲವು ಲವಣಗಳು ಕಷ್ಟದಿಂದ ಕರಗುತ್ತವೆ. ನೀರು ಅವುಗಳ ಎರಡು ಅಯಾನುಗಳನ್ನು ಒಟ್ಟಿಗೆ ಒಂದು ಮಿತಿಯವರೆಗೆ ಮಾತ್ರ ಹಿಡಿಯಬಲ್ಲದು; ಆ ಮಿತಿಯೇ <b>ವಿಲೇಯತಾ ಗುಣಲಬ್ಧ</b>. ಅಯಾನುಗಳ ಪ್ರಮಾಣಗಳನ್ನು ಗುಣಿಸಿ: ಮಿತಿಗಿಂತ ಕೆಳಗಿದ್ದರೆ ಇನ್ನಷ್ಟು ಕರಗಬಹುದು, ಮೇಲಿದ್ದರೆ ಘನ ಹೊರಬರುತ್ತದೆ (<b>ಅವಕ್ಷೇಪ</b>).","sw.noIon":"ನೀರಿನಲ್ಲಿ {ion} ಅಯಾನುಗಳು ಇಲ್ಲದಿದ್ದರೆ ಲವಣ ಉಂಟಾಗುವುದೇ ಇಲ್ಲ.","sw.mul":"ಅಯಾನುಗಳ ಪ್ರಮಾಣಗಳನ್ನು ಗುಣಿಸಿ ಮಿತಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ: ಗುಣಲಬ್ಧ ಮಿತಿಯ <b>{x} ×</b>.","sw.mulF":"ಅಯಾನುಗಳ ಪ್ರಮಾಣಗಳನ್ನು ಗುಣಿಸಿ (ಫ್ಲೋರೈಡ್ ಎರಡು ಬಾರಿ ಎಣಿಕೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಪ್ರಮಾಣ ವರ್ಗವಾಗುತ್ತದೆ) ಮಿತಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ: ಗುಣಲಬ್ಧ ಮಿತಿಯ <b>{x} ×</b>.","sw.unsat":"ಅದು 1 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ನೀರು <b>ಅಸಂತೃಪ್ತ</b>: ಇನ್ನೂ ಘನ ಕರಗಬಹುದು.","sw.sat":"ಅದು ಸುಮಾರು 1: ನೀರು <b>ಸಂತೃಪ್ತ</b>, ಸರಿಯಾಗಿ ತುಂಬಿದೆ. ಘನ ಅದೇ ದರದಲ್ಲಿ ಕರಗುತ್ತದೆ ಮತ್ತು ಉಂಟಾಗುತ್ತದೆ.","sw.ppt":"ಅದು 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಅಯಾನುಗಳು ತುಂಬಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಘನ {nm} ಹೊರಬರುತ್ತದೆ, ಸುಮಾರು <b>ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ {mg} mg</b>, ಗುಣಲಬ್ಧ ಮತ್ತೆ ಮಿತಿಗೆ ಬರುವವರೆಗೆ.","sw.pure":"ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಒಂದು ಲೀಟರ್‌ನಲ್ಲಿ ಗರಿಷ್ಠ {amt} {nm} ಕರಗುತ್ತದೆ.","sw.kidney":"ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯುವುದು ಅದನ್ನು ಕರಗಿದ ಸ್ಥಿತಿಯಲ್ಲಿಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.","sw.lime":"ಗಡಸು ನೀರನ್ನು ಬಿಸಿಮಾಡಿದರೆ ಕಾರ್ಬೊನೇಟ್ ಉಂಟಾಗಿ ಅದನ್ನು ಮಿತಿಯಾಚೆ ತಳ್ಳುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: {an} ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಬಿಳಿ ಘನ ಕಾಣಿಸುವುದನ್ನು ನೋಡಿ.","sw.nm.agcl":"ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್","sw.nm.caco3":"ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್","sw.nm.caso4":"ಕ್ಯಾಲ್ಸಿಯಂ ಸಲ್ಫೇಟ್","sw.nm.caox":"ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸಲೇಟ್","sw.nm.caf2":"ಕ್ಯಾಲ್ಸಿಯಂ ಫ್ಲೋರೈಡ್","sw.in.0":"ಸಿಲ್ವರ್","sw.in.1":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.in.2":"ಕ್ಲೋರೈಡ್","sw.in.3":"ಕಾರ್ಬೊನೇಟ್","sw.in.4":"ಸಲ್ಫೇಟ್","sw.in.5":"ಆಕ್ಸಲೇಟ್","sw.in.6":"ಫ್ಲೋರೈಡ್",
  "gb.p1":"ದ್ರಾವ್ಯತೆ ಮತ್ತು pH: ಋಣಅಯಾನು ಪ್ರತ್ಯಾಮ್ಲವಾಗಿರುವ ಲವಣಗಳು, ಹೈಡ್ರಾಕ್ಸೈಡ್ ({a}) ಮತ್ತು ಕಾರ್ಬೊನೇಟ್ ({b}) ನಂತಹವು, ಆಮ್ಲದಲ್ಲಿ ಬಹಳ ಹೆಚ್ಚು ಕರಗುತ್ತವೆ, ಏಕೆಂದರೆ H⁺ ಋಣಅಯಾನನ್ನು ತೆಗೆದು ಕರಗುವಿಕೆಯನ್ನು ಮುಂದೆ ಎಳೆಯುತ್ತದೆ. ಪ್ರಬಲ ಆಮ್ಲಗಳ ಲವಣಗಳು, {c} ನಂತಹವು, ಬದಲಾಗುವುದಿಲ್ಲ.",
  "gb.pq":"{f} ನ Kₛₚ = 5.6 × 10⁻¹². pH {ph} ನಲ್ಲಿ ಬಫರ್ ಮಾಡಿದ ದ್ರಾವಣದಲ್ಲಿ ಅದರ ಮೋಲಾರ್ ದ್ರಾವ್ಯತೆ ಎಷ್ಟು?",
  "name":"ವಿಲೇಯತಾ ಗುಣಲಬ್ಧ (Kₛₚ)",
  "fsub":"ನೀರಿನಲ್ಲಿ ಲವಣ MₐXᵦ ಗೆ: ಅಯಾನಿಕ ಗುಣಲಬ್ಧ Q ಅನ್ನು Kₛₚ (25 °C) ಜೊತೆ ಹೋಲಿಸಿ; 1 mM = 0.001 ಮೋಲ್/L",
  "idea":"ಅಲ್ಪ ವಿಲೇಯ ಲವಣ ಅಯಾನಿಕ ಗುಣಲಬ್ಧ Kₛₚ ತಲುಪುವವರೆಗೆ ಕರಗುತ್ತದೆ; ಆಗ ದ್ರಾವಣ ಸಂತೃಪ್ತ. ಅಯಾನುಗಳ ಸಾರತೆಗಳನ್ನು ಸೂತ್ರದಲ್ಲಿನ ಅವುಗಳ ಸಂಖ್ಯೆಯ ಘಾತಕ್ಕೆ ಏರಿಸಿ ಗುಣಿಸಿ: Q, Kₛₚ ಗಿಂತ ಕಡಿಮೆಯಾದರೆ ಇನ್ನಷ್ಟು ಘನ ಕರಗುತ್ತದೆ; ಹೆಚ್ಚಾದರೆ ಘನ ಅವಕ್ಷೇಪವಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "p.s":"ಲವಣ","p.c1":"ಧನಅಯಾನಿನ ಸಾರತೆ","p.c2":"ಋಣಅಯಾನಿನ ಸಾರತೆ",
  "ex.kidney":"🩺 ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲಿನ ಲವಣಗಳು (ಸಾಮಾನ್ಯ)","ex.limescale":"🫖 ಕೆಟಲ್‌ನಲ್ಲಿ ಕಿಟ್ಟ","ex.chalk":"🧑‍🏫 ನೀರಿನಲ್ಲಿ ಸೀಮೆಸುಣ್ಣ","ex.lab":"🧪 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅವಕ್ಷೇಪ ಪರೀಕ್ಷೆ",
  "u.ml":"ಮೋಲ್/L","v.st":"ಏನಾಗುತ್ತದೆ","v.s":"ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ವಿಲೇಯತೆ","v.solid":"ಉಂಟಾಗುವ ಘನ",
  "st.u":"ಅಸಂತೃಪ್ತ: ಇನ್ನಷ್ಟು ಕರಗುತ್ತದೆ","st.s":"ಸಂತೃಪ್ತ: ಸಮತೋಲನ","st.p":"ಅವಕ್ಷೇಪ ಉಂಟಾಗುತ್ತದೆ",
  "t1":"ಅಯಾನಿಕ ಗುಣಲಬ್ಧ: {qf}, ಇಲ್ಲಿ {a}, {b}, ಆದ್ದರಿಂದ Q = {q}. {salt} ಗೆ Kₛₚ = {k}.",
  "t2u":"Q < Kₛₚ: ದ್ರಾವಣ ಅಸಂತೃಪ್ತ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಘನ ಕರಗಬಹುದು.",
  "t2s":"Q ≈ Kₛₚ: ದ್ರಾವಣ ಸಂತೃಪ್ತ; ಕರಗುವುದು ಮತ್ತು ಅವಕ್ಷೇಪಿಸುವುದು ಒಂದೇ ವೇಗದಲ್ಲಿ ನಡೆಯುತ್ತವೆ.",
  "t2p":"Q > Kₛₚ (ಸುಮಾರು {x} ಪಟ್ಟು ಹೆಚ್ಚು): Q ಮತ್ತೆ Kₛₚ ಆಗುವವರೆಗೆ ಘನ {salt} ಹೊರಬರುತ್ತದೆ, ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ ಸುಮಾರು {m} mg.",
  "t3":"ಕೇಳಿ: ಶುದ್ಧ ನೀರಿನಲ್ಲಿ {salt} ವಿಲೇಯತೆ s = {s} {u} ({g} g/L). ಹೆಚ್ಚುವರಿ {an} ಸೇರಿಸಿದರೆ ಅದು ಇನ್ನೂ ಕಡಿಮೆ ಏಕೆ ಕರಗುತ್ತದೆ? (ಸಮಾನ ಅಯಾನು ಪರಿಣಾಮ: Q ಏರಿ ಘನ ಹೊರಬರುತ್ತದೆ.)",
  "t4.kidney":"ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲುಗಳು ಹೆಚ್ಚಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸಲೇಟ್‌ನವು. ಮೂತ್ರ ಅನೇಕ ಬಾರಿ ಅದರ Kₛₚ ಗಿಂತ ಮೇಲಿರುತ್ತದೆ; ದೇಹದ ಸಹಜ ಪ್ರತಿಬಂಧಕಗಳು ಮತ್ತು ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯುವುದು ಸಾಮಾನ್ಯವಾಗಿ ಹರಳುಗಳು ಬೆಳೆಯದಂತೆ ತಡೆಯುತ್ತವೆ. ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ, ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ: ಬೆನ್ನು ಅಥವಾ ಪಕ್ಕೆಯಲ್ಲಿ ತೀವ್ರ ನೋವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.limescale":"ಗಡಸು ನೀರಿನಲ್ಲಿ Ca²⁺ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಇರುತ್ತವೆ. ಕಾಯಿಸಿದಾಗ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಕಾರ್ಬೊನೇಟ್ ಆಗಿ CO₂ ಹೊರಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್‌ನ Q, Kₛₚ ದಾಟಿ ಕೆಟಲ್, ಗೀಸರ್, ಕೊಳವೆಗಳ ಮೇಲೆ ಬಿಳಿ ಕಿಟ್ಟ ಕಟ್ಟುತ್ತದೆ.",
  "t4.chalk":"ಕಪ್ಪುಹಲಗೆಯ ಸೀಮೆಸುಣ್ಣ ಮುಖ್ಯವಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಸಲ್ಫೇಟ್. ಅದರ Kₛₚ ಇಲ್ಲಿನ ಇತರ ಲವಣಗಳಿಗಿಂತ ತುಂಬಾ ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಸೀಮೆಸುಣ್ಣದ ತುಂಡು ಸುತ್ತಲಿನ ನೀರು ಸಂತೃಪ್ತವಾಗುವವರೆಗೆ ನಿಧಾನವಾಗಿ ಕರಗುತ್ತದೆ.",
  "t4.lab":"ಕ್ಲೋರೈಡ್‌ನ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ದ್ರಾವಣದ ಕೆಲವು ಹನಿಗಳು ತಕ್ಷಣ ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್‌ನ ಬಿಳಿ ಮೋಡ ಉಂಟುಮಾಡುತ್ತವೆ: ಅದರ Kₛₚ ಎಷ್ಟು ಚಿಕ್ಕದೆಂದರೆ ಪ್ರತಿ ಅಯಾನು 10⁻⁵ ಮೋಲ್/L ಇದ್ದರೂ ಸಾಕು. ಶಿಕ್ಷಕರು ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ ಇದನ್ನು ಮಾಡುತ್ತಾರೆ.",
  "c.kidney":"ಹರಳುಗಳು ಬೆಳೆಯಬಹುದು","c.limescale":"ಬಿಳಿ ಕಿಟ್ಟ","c.chalk":"ಸೀಮೆಸುಣ್ಣ ನಿಧಾನವಾಗಿ ಕರಗುತ್ತದೆ","c.lab":"ಬಿಳಿ ಮೋಡ ಉಂಟಾಗುತ್ತದೆ","c.dis":"ಕರಗುತ್ತದೆ","c.ppt":"ಅವಕ್ಷೇಪಿಸುತ್ತದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: [{cat}] = {c1} mM ಮತ್ತು [{an}] = {c2} mM. {salt} ನ Kₛₚ = {k}. ಅವಕ್ಷೇಪ ಉಂಟಾಗುತ್ತದೆಯೇ?",
  "q2":"ಒಂದು ಲವಣ AB ಯ Kₛₚ = {k}. ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಅದರ ಮೋಲಾರ್ ವಿಲೇಯತೆ s ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ನೀರಿನಲ್ಲಿ {caf} ವಿಲೇಯತೆ {s} {u}. ಅದರ Kₛₚ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ದ್ರಾವಣದಲ್ಲಿ [Ag⁺] = {a} {u} ಮತ್ತು [Cl⁻] = {b} {u}. {agcl} ನ Kₛₚ = 1.8 × 10⁻¹⁰. {agcl} ಅವಕ್ಷೇಪಿಸುತ್ತದೆಯೇ?",
  "a4y":"ಹೌದು: {agcl} ಅವಕ್ಷೇಪಿಸುತ್ತದೆ","a4n":"ಇಲ್ಲ: {agcl} ಕರಗಿಯೇ ಇರುತ್ತದೆ",
  "t5":"ಸಾಮಾನ್ಯ ಅಯಾನು ಪರಿಣಾಮ, ನೇರವಾಗಿ: ಶುದ್ಧ ನೀರಿನಲ್ಲಿ {salt} ನ ವಿಲೇಯತೆ {s} {u}; ಮೊದಲೇ {b} {u} {an} ಇರುವ ಈ ದ್ರಾವಣದಲ್ಲಿ ಸುಮಾರು {sc} {u} ಮಾತ್ರ, ಅಂದರೆ {k} ಪಟ್ಟು ಕಡಿಮೆ. ನೀರಿನ ಶುದ್ಧೀಕರಣದಲ್ಲಿ ಬೇಡದ ಅಯಾನುಗಳನ್ನು ತೆಗೆಯಲು ಇದನ್ನು ಬಳಸುತ್ತಾರೆ.",
  "t5z":"ಸಾಮಾನ್ಯ ಅಯಾನು ಪರಿಣಾಮ: ನೀರಿನಲ್ಲಿ {an} ಇಲ್ಲದಿದ್ದರೆ ಲವಣ s ವರೆಗೆ ಪೂರ್ಣ ಕರಗುತ್ತದೆ. ಎರಡನೇ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ: ಹಂಚಿಕೊಂಡ ಅಯಾನು ಲವಣವನ್ನು ಬಹಳ ಕಡಿಮೆ ವಿಲೇಯವಾಗಿಸುತ್ತದೆ.",
  "q5":"ಸಾಮಾನ್ಯ ಅಯಾನು ಪರಿಣಾಮ: {s} ನ Kₛₚ = {K}. ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಮತ್ತು {c} {u} {i} ದ್ರಾವಣದಲ್ಲಿ ಅದರ ವಿಲೇಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5b":"{c} M ಸಾಮಾನ್ಯ ಅಯಾನಿನಲ್ಲಿ: Kₛₚ = s′ × {c}, ಆದ್ದರಿಂದ s′ = Kₛₚ ÷ {c}",
  "a5":"ಲವಣ ದ್ರಾವಣದಲ್ಲಿ {f} ಪಟ್ಟು ಕಡಿಮೆ ವಿಲೇಯ"
 }
},
kw:{
  en:{law:["solubility product","ksp","ion product","ionic product","precipitate","common ion","sparingly soluble"],
    ex:{kidney:["kidney stone","kidney","oxalate"],limescale:["limescale","kettle scale","scale in a kettle"],chalk:["chalk","gypsum"],lab:["silver nitrate","silver chloride","lab precipitation","test for chloride"]},
    param:{c1:["cation"],c2:["anion"]},kp:["solubility product","ion product","ionic product","precipitate"],mm:["mm","mmol","millimol"],molar:["mol/l","molar"],
    sagcl:["silver chloride","agcl","silver nitrate"],scaco3:["calcium carbonate","caco3","limescale"],scaso4:["calcium sulphate","calcium sulfate","caso4","gypsum","chalk"],scaox:["calcium oxalate","oxalate","kidney stone"],scaf2:["calcium fluoride","caf2","fluorite"]},
  es:{law:["producto de solubilidad","producto iónico","precipitado","ion común","poco soluble"],
    ex:{kidney:["cálculo renal","cálculos renales","riñón","oxalato"],limescale:["sarro","hervidor","cal en la tetera"],chalk:["tiza","yeso"],lab:["nitrato de plata","cloruro de plata","laboratorio"]},
    param:{c1:["catión"],c2:["anión"]},kp:["producto de solubilidad","producto iónico","precipitad"],mm:["mm","mmol"],molar:["mol/l","molar"],
    sagcl:["cloruro de plata","nitrato de plata"],scaco3:["carbonato de calcio","sarro"],scaso4:["sulfato de calcio","yeso","tiza"],scaox:["oxalato de calcio","oxalato"],scaf2:["fluoruro de calcio","fluorita"]},
  hi:{law:["विलेयता गुणनफल","आयनिक गुणनफल","अवक्षेप","सम आयन","अल्प विलेय"],
    ex:{kidney:["गुर्दे की पथरी","पथरी","ऑक्सलेट"],limescale:["पपड़ी","केतली"],chalk:["चॉक","खड़िया","जिप्सम"],lab:["सिल्वर नाइट्रेट","सिल्वर क्लोराइड","प्रयोगशाला"]},
    param:{c1:["धनायन"],c2:["ऋणायन"]},kp:["विलेयता गुणनफल","आयनिक गुणनफल","अवक्षेप"],mm:["मिलीमोल"],molar:["मोल/l","मोलर"],
    sagcl:["सिल्वर क्लोराइड","सिल्वर नाइट्रेट"],scaco3:["कैल्शियम कार्बोनेट","पपड़ी"],scaso4:["कैल्शियम सल्फेट","जिप्सम","चॉक","खड़िया"],scaox:["कैल्शियम ऑक्सलेट","ऑक्सलेट","पथरी"],scaf2:["कैल्शियम फ्लोराइड"]},
  te:{law:["ద్రావణీయతా లబ్ధ","అయానిక లబ్ధ","అవక్షేప","సమాన అయాన్"],
    ex:{kidney:["మూత్రపిండాల్లో రాళ్ల","కిడ్నీ రాళ్ల","ఆక్సలేట్"],limescale:["గార","కెటిల్"],chalk:["సుద్ద","జిప్సం"],lab:["సిల్వర్ నైట్రేట్","సిల్వర్ క్లోరైడ్","ప్రయోగశాల"]},
    param:{c1:["కాటయాన్"],c2:["ఆనయాన్"]},kp:["ద్రావణీయతా లబ్ధ","అయానిక లబ్ధ","అవక్షేప"],mm:["మిల్లీమోల్"],molar:["మోల్/l","మోలార్"],
    sagcl:["సిల్వర్ క్లోరైడ్","సిల్వర్ నైట్రేట్"],scaco3:["కాల్షియం కార్బొనేట్","కాల్షియం కార్బోనేట్","గార"],scaso4:["కాల్షియం సల్ఫేట్","జిప్సం","సుద్ద"],scaox:["కాల్షియం ఆక్సలేట్","ఆక్సలేట్"],scaf2:["కాల్షియం ఫ్లోరైడ్"]},
  ta:{law:["கரைதிறன் பெருக்க","அயனிப் பெருக்க","வீழ்படிவு","பொது அயனி"],
    ex:{kidney:["சிறுநீரகக் கல்","ஆக்சலேட்"],limescale:["உப்புப் படிவு","கெட்டில்"],chalk:["சாக்பீஸ்","சுண்ணக்கட்டி","ஜிப்சம்"],lab:["சில்வர் நைட்ரேட்","சில்வர் குளோரைடு","ஆய்வக"]},
    param:{c1:["நேர் அயனி"],c2:["எதிர் அயனி"]},kp:["கரைதிறன் பெருக்க","அயனிப் பெருக்க","வீழ்படிவு"],mm:["மில்லிமோல்"],molar:["மோல்/l","மோலார்"],
    sagcl:["சில்வர் குளோரைடு","சில்வர் நைட்ரேட்"],scaco3:["கால்சியம் கார்பனேட்","உப்புப் படிவு"],scaso4:["கால்சியம் சல்பேட்","ஜிப்சம்","சாக்பீஸ்","சுண்ணக்கட்டி"],scaox:["கால்சியம் ஆக்சலேட்","ஆக்சலேட்"],scaf2:["கால்சியம் புளோரைடு"]},
  kn:{law:["ವಿಲೇಯತಾ ಗುಣಲಬ್ಧ","ಅಯಾನಿಕ ಗುಣಲಬ್ಧ","ಅವಕ್ಷೇಪ","ಸಮಾನ ಅಯಾನು"],
    ex:{kidney:["ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲು","ಕಿಡ್ನಿ ಕಲ್ಲು","ಆಕ್ಸಲೇಟ್"],limescale:["ಕಿಟ್ಟ","ಕೆಟಲ್"],chalk:["ಸೀಮೆಸುಣ್ಣ","ಜಿಪ್ಸಂ"],lab:["ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್","ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್","ಪ್ರಯೋಗಾಲಯ"]},
    param:{c1:["ಧನಅಯಾನು"],c2:["ಋಣಅಯಾನು"]},kp:["ವಿಲೇಯತಾ ಗುಣಲಬ್ಧ","ಅಯಾನಿಕ ಗುಣಲಬ್ಧ","ಅವಕ್ಷೇಪ"],mm:["ಮಿಲಿಮೋಲ್"],molar:["ಮೋಲ್/l","ಮೋಲಾರ್"],
    sagcl:["ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್","ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್"],scaco3:["ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್","ಕಿಟ್ಟ"],scaso4:["ಕ್ಯಾಲ್ಸಿಯಂ ಸಲ್ಫೇಟ್","ಜಿಪ್ಸಂ","ಸೀಮೆಸುಣ್ಣ"],scaox:["ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸಲೇಟ್","ಆಕ್ಸಲೇಟ್"],scaf2:["ಕ್ಯಾಲ್ಸಿಯಂ ಫ್ಲೋರೈಡ್"]}
}
});
})(window.TB);
