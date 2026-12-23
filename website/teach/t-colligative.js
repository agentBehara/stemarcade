// Boiling-point Elevation & Freezing-point Depression — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,arrow}=TB;
const ID='colligative', tx=TB.tr(ID);
const J='⁠', NACL='Na'+J+'Cl', CACL='Ca'+J+'Cl₂'; // word joiner: NaCl, CaCl₂ are formulas, not English words
const KF=1.86, KB=0.512; // water: K_f and K_b in °C·kg/mol
// solutes: M = molar mass g/mol, i = particles per formula unit (van 't Hoff factor, ideal)
const SOL=[NACL,CACL,'C₂H₆O₂','C₁₂H₂₂O₁₁'];
const S={[NACL]:{k:'nacl',M:58.5,i:2},[CACL]:{k:'cacl',M:111,i:3},'C₂H₆O₂':{k:'gly',M:62,i:1},'C₁₂H₂₂O₁₁':{k:'suc',M:342,i:1}};
const nice=d=>d<=1?1:d<=2?2:d<=5?5:d<=10?10:d<=20?20:d<=50?50:100;
TB.topic({
id:ID, subj:'chem', ord:29, short:"ΔT = i·K·m",
hint:[],
route:[{re:'freezing point|boiling point elevation|elevation of (the )?boiling|depression of (the )?freezing|antifreeze|anti-freeze|colligative|molality|molal\\b|van.t hoff|de-?ic|icy road|road salt|punto de congelaci|anticongelante|coligativ|molalidad|crioscóp|ebulloscóp', kw:'cg', s:10}],   // beats Latent Heat's "boiling point / melt" and the °C boosts
formula:'ΔT<sub>f</sub> = i·K<sub>f</sub>·m · ΔT<sub>b</sub> = i·K<sub>b</sub>·m',
params:{ s:{l:'p.s',choice:SOL}, g:{l:'p.g',u:'g',min:0,max:1000,step:1,kind:'mass'}, w:{l:'p.w',u:'kg',min:0.1,max:10,step:0.1,kind:'mass'} },
examples:[
  {id:'road',set:{s:NACL,g:100,w:1}},
  {id:'antifreeze',set:{s:'C₂H₆O₂',g:500,w:1}},
  {id:'pasta',set:{s:NACL,g:10,w:1}},
  {id:'icecream',set:{s:NACL,g:300,w:1}}
],
calc(p){ const P=S[p.s], n=p.g/P.M, b=n/p.w, dtf=P.i*KF*b, dtb=P.i*KB*b; return {P,n,b,dtf,dtb,fp:-dtf,bp:100+dtb}; },
vals(p,r,ex){ const u=tx('u.molal'); return [[tx('p.s'),tx('s.'+r.P.k)],[tx('v.n'),fmt(r.n)+' '+tx('u.mol')],[tx('v.b'),fmt(r.b)+' '+u],['i',String(r.P.i)],
  ['ΔTf',fmt(r.dtf,2)+' °C'],[tx('v.fp'),fmt(r.fp,2)+' °C'],['ΔTb',fmt(r.dtb,2)+' °C'],[tx('v.bp'),fmt(r.bp,2)+' °C']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], P=r.P, S=tx('s.'+P.k), N=t=>+String(t).replace('−','-').replace(/,/g,''), g=+p.g, w=+p.w, W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const eq=(v,s)=>Math.abs(v-N(s))<1e-9?'=':'≈', per100=g/(w*10), sol={nacl:36,cacl:74,suc:200}[P.k], m=v=>(v<0?'−':'')+fmt(Math.abs(v),2);
  const at=P.k===({antifreeze:'gly'}[ex.id]||'nacl');
  out.push((at&&['road','antifreeze','pasta','icecream'].includes(ex.id)?W(ex.id)+' ':'')+W('board',{g:fmt(g),S,w:fmt(w)}));
  if(g<=0){ out.push(W('zero')); out.push(W('try0')); return out; }
  out.push(W('idea'));
  if(sol&&per100>sol) out.push(W('sat',{sol,S,per:fmt(per100,0)}));
  out.push(W(P.i>1?'molesSplit':'molesWhole',{g:fmt(g),M:fmt(P.M),e:eq(r.n,fmt(r.n)),n:fmt(r.n),b:fmt(r.b),i:P.i}));
  out.push(W('fp',{i:P.i,b:fmt(r.b),e1:eq(r.dtf,fmt(r.dtf,2)),dtf:fmt(r.dtf,2),fp:m(r.fp),e2:eq(r.dtb,fmt(r.dtb,2)),dtb:fmt(r.dtb,2),bp:fmt(r.bp,2)})
    +(P.i*r.b>3&&!(sol&&per100>sol)?' '+W('rough'):''));
  if(at&&ex.id==='pasta') out.push(W('pastaT'));
  if(at&&ex.id==='antifreeze') out.push(W('antiT'));
  if(at&&ex.id==='icecream') out.push(W('iceT'));
  out.push(W('try'));
  return out; },
talk(p,r,ex){ const strong=r.P.i*r.b>3;
  return [tx('t1',{g:fmt(p.g),S:tx('s.'+r.P.k),w:fmt(p.w),n:fmt(r.n),b:fmt(r.b),i:r.P.i,u:tx('u.molal'),mol:tx('u.mol')}),
    tx('t2',{i:r.P.i,b:fmt(r.b),f:fmt(r.dtf,2),fp:fmt(r.fp,2),d:fmt(r.dtb,2),bp:fmt(r.bp,2)})+(strong?' '+tx('t2x'):''),tx('t3'),tx('t4.'+ex.id),
    tx('t5',{dtf:fmt(r.dtf,2),g:fmt(p.g),w:fmt(p.w),i:r.P.i,M:fmt(r.dtf>0?r.P.i*KF*p.g/(r.dtf*p.w):r.P.M),Mo:fmt(r.dtf>0?KF*p.g/(r.dtf*p.w):r.P.M)}),tx('t6',{nacl:NACL})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%7)/2,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,320,370,14); c.fill(); rr(c,352,16,142,370,14); c.fill(); rr(c,498,16,142,370,14); c.fill(); rr(c,656,16,288,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting
  if(ex.id==='road'){ c.fillStyle='#546e7a'; c.fillRect(30,220,292,110); c.strokeStyle='#fff'; c.lineWidth=4; c.setLineDash([22,16]); c.beginPath(); c.moveTo(30,275); c.lineTo(322,275); c.stroke(); c.setLineDash([]);
    const melt=r.fp<-2?gg:0.15*gg; c.fillStyle='rgba(225,245,254,0.9)'; [[80,245,40],[200,300,50],[270,240,30]].forEach(([x,y,s])=>{ c.beginPath(); c.ellipse(x,y,s*(1-0.8*melt),12*(1-0.6*melt),0,0,7); c.fill(); });
    c.fillStyle='#fff'; for(let k=0;k<14;k++){ const y=((t*70+k*23)%150)+60; c.fillRect(50+((k*97)%250),y,4,4); }
    const cx=40+((t*50)%300); c.fillStyle='#e53935'; rr(c,cx-30,180,60,26,6); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(cx-16,208,8,0,7); c.arc(cx+16,208,8,0,7); c.fill();
    label(c,tx('c.road'),176,50,THEME.ink,15); }
  else if(ex.id==='antifreeze'){ c.fillStyle='#1e88e5'; rr(c,50,150,250,130,18); c.fill(); c.fillStyle='#263238'; for(let k=0;k<6;k++) c.fillRect(80+k*34,175,22,80);
    c.fillStyle='#eceff1'; rr(c,240,90,50,70,8); c.fill(); c.fillStyle='#66bb6a'; const lv=40+8*Math.sin(t*1.5); c.fillRect(244,156-lv,42,lv);
    c.fillStyle='#fff'; for(let k=0;k<16;k++){ const y=((t*40+k*31)%300)+30, x=30+((k*67)%290)+6*Math.sin(t+k); c.font='14px '+CF; c.fillText('❄',x,y); }
    label(c,tx('c.coolant'),176,320,THEME.ink,15); }
  else if(ex.id==='pasta'){ c.fillStyle='#424242'; c.fillRect(70,300,210,16); c.fillStyle='#ff7043'; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(90+k*40,300); c.quadraticCurveTo(100+k*40,280-6*Math.sin(t*8+k),110+k*40,300); c.fill(); }
    c.fillStyle='#90a4ae'; c.fillRect(80,170,190,120); c.fillStyle='#81d4fa'; c.fillRect(88,186,174,100);
    c.fillStyle='rgba(255,255,255,0.85)'; for(let k=0;k<12;k++){ const y=280-((t*60+k*19)%95); c.beginPath(); c.arc(98+((k*37)%160),y,3+(k%3),0,7); c.fill(); }
    c.strokeStyle='#ffe082'; c.lineWidth=4; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(130+k*14,120); c.lineTo(150+k*10,240); c.stroke(); } label(c,tx('c.pasta'),176,60,THEME.ink,15); }
  else { c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(60,150); c.lineTo(290,150); c.lineTo(270,330); c.lineTo(80,330); c.closePath(); c.fill();
    c.fillStyle='#cfd8dc'; c.fillRect(135,130,80,190); c.fillStyle='#f8bbd0'; c.fillRect(141,150,68,164);
    c.fillStyle='rgba(225,245,254,0.95)'; for(let k=0;k<14;k++){ const x=k%2?95+((k*7)%30):235+((k*11)%30), y=165+((k*29)%150); c.fillRect(x,y,18,14); }
    c.fillStyle='#fff'; for(let k=0;k<10;k++){ c.fillRect(90+((k*53)%170),160+((k*37+t*20)%160),3,3); }
    const a=t*3; c.strokeStyle='#b0bec5'; c.lineWidth=6; c.beginPath(); c.moveTo(175,110); c.lineTo(175+40*Math.cos(a),110+12*Math.sin(a)); c.stroke(); label(c,tx('c.ice'),176,360,THEME.ink,15); }
  // thermometers: freezing point and boiling point, each on its own zoomed scale
  const therm=(x,title,base,dT,sgn,col)=>{ const S=nice(dT*1.15), lo=sgn<0?base-S:base-0.2*S, hi=sgn<0?base+0.2*S:base+S, Y=v=>330-240*(v-lo)/(hi-lo);
    label(c,title,x,40,THEME.ink,14); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x-20,90); c.lineTo(x-20,330); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; [lo,base,hi].forEach(v=>{ c.fillText(fmt(v),x-26,Y(v),60); c.beginPath(); c.moveTo(x-24,Y(v)); c.lineTo(x-16,Y(v)); c.stroke(); }); c.textAlign='center';
    const now=base+sgn*dT*gg; c.strokeStyle='#4fc3f7'; c.lineWidth=3; c.beginPath(); c.moveTo(x-20,Y(base)); c.lineTo(x+50,Y(base)); c.stroke();
    c.strokeStyle=col; c.beginPath(); c.moveTo(x-20,Y(now)); c.lineTo(x+50,Y(now)); c.stroke();
    if(dT*gg>0.02*S) arrow(c,x+30,Y(base),x+30,Y(now),col,null,3);
    label(c,fmt(base+sgn*dT,2)+' °C',x+10,sgn<0?352:72,col,14); label(c,(sgn<0?'ΔTf ':'ΔTb ')+fmt(dT,2),x+8,sgn<0?372:356,THEME.ink,13); };
  therm(423,tx('c.fp'),0,r.dtf,-1,'#ef5350'); therm(569,tx('c.bp'),100,r.dtb,1,'#ff9800');
  // particles in the water: solute splits into i particles
  label(c,tx('c.parts',{i:r.P.i}),800,40,THEME.ink,14);
  c.fillStyle='rgba(79,195,247,0.35)'; for(let k=0;k<60;k++){ const x=672+((k*0.618*256+t*14*(k%3+1))%256), y=64+((k*0.414*300+t*9*(k%2?1:-1))%300+300)%300; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  const units=Math.round(clamp(r.b*4,0,36)*gg); c.font='800 11px '+CF;
  for(let k=0;k<units;k++){ const bx=680+((k*0.6180339+t*0.04)%1)*232, by=74+(((k*k*0.1371+k*0.3119)%1+t*0.03*(k%2?1:-1))%1+1)%1*280;
    if(r.P.i===1){ c.fillStyle='#ffb74d'; c.beginPath(); c.ellipse(bx,by,12,8,0,0,7); c.fill(); }
    else { for(let j=0;j<r.P.i;j++){ const a=j*2.1+t, d=r.P.i>1?12*gg:0, x=bx+d*Math.cos(a), y=by+d*Math.sin(a), cat=j===0;
      c.fillStyle=cat?'#ab47bc':'#66bb6a'; c.beginPath(); c.arc(x,y,cat?8:7,0,7); c.fill(); c.fillStyle='#fff'; c.fillText(cat?(r.P.i===3?'2+':'+'):'−',x,y+1); } } }
  // cards
  const cards=[[tx('v.b'),fmt(r.b)+' '+tx('u.molal')],[tx('v.fp'),fmt(r.fp,2)+' °C'],[tx('v.bp'),fmt(r.bp,2)+' °C'],['i',String(r.P.i)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill();
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){ const mol=tx('u.mol'), u=tx('u.molal');
  const cur={from:true,q:tx('q1',{g:fmt(p.g),S:tx('s.'+r.P.k),M:r.P.M,i:r.P.i,w:fmt(p.w)}),
    steps:[`n = ${fmt(p.g)} ÷ ${r.P.M} = ${fmt(r.n)} ${mol}`,`m = ${fmt(r.n)} ÷ ${fmt(p.w)} = ${fmt(r.b)} ${u}`,`ΔTf = ${r.P.i} × 1.86 × ${fmt(r.b)} = ${fmt(r.dtf,2)} °C`,`ΔTb = ${r.P.i} × 0.512 × ${fmt(r.b)} = ${fmt(r.dtb,2)} °C`],
    ans:tx('a1',{fp:fmt(r.fp,2),bp:fmt(r.bp,2)})};
  const g2=pick([171,342,684]), w2=pick([0.5,1,2]), b2=g2/342/w2;
  const q2={q:tx('q2',{g:g2,w:w2}),steps:[`m = ${g2} ÷ 342 ÷ ${w2} = ${fmt(b2)} ${u}`,`ΔTf = 1 × 1.86 × ${fmt(b2)} = ${fmt(1.86*b2,2)} °C`],ans:tx('a2',{fp:fmt(-1.86*b2,2)})};
  const b3=pick([0.5,1,2,3]), d3=+(2*1.86*b3).toFixed(2);
  const q3={q:tx('q3',{d:fmt(d3,2)}),steps:[`m = ${fmt(d3,2)} ÷ (2 × 1.86) = ${fmt(b3)} ${u}`,tx('s3b',{b:fmt(b3),g:fmt(b3*58.5)})],ans:tx('a3',{g:fmt(b3*58.5)})};
  const n4=pick([0.1,0.2,0.5,1]);
  const q4={q:tx('q4',{n:n4,nacl:NACL,cacl:CACL}),steps:[tx('s4a',{nacl:NACL,cacl:CACL}),`1.86 × ${n4} × (1, 2, 3)`],ans:tx('a4',{a:fmt(1.86*n4,2),b:fmt(3.72*n4,2),c:fmt(5.58*n4,2),nacl:NACL,cacl:CACL})};
  // molar mass from the freezing-point depression
  const M5=pick([60,180,128,62]), g5=pick([6,9,12]), w5=pick([0.2,0.25,0.5]), d5=+(KF*g5/(M5*w5)).toFixed(3), Mc=KF*g5/(d5*w5);
  const q5={q:tx('q5',{g:g5,w:w5,d:fmt(d5,3)}),steps:['M = K_f × w₂ ÷ (ΔT_f × W)',`M = 1.86 × ${g5} ÷ (${fmt(d5,3)} × ${w5}) = ${fmt(Mc,1)} ${tx('u.gmol')}`],ans:'M ≈ '+fmt(Mc,0)+' '+tx('u.gmol')};
  // abnormal molar mass and van 't Hoff factor
  const [k6,Mn6,Mo6,n6]=pick([['aa',60,120,0],['ba',122,244,0],['kcl',74.5,40.3,2],['nacl',58.5,31.6,2],['cacl',111,40.2,3]]), i6=Mn6/Mo6;
  const q6={q:tx('q6.'+(n6?'d':'a'),{s:tx('s6.'+k6),Mn:Mn6,Mo:Mo6}),steps:[`i = M(${tx('w.norm')}) ÷ M(${tx('w.obs')}) = ${Mn6} ÷ ${Mo6} = ${fmt(i6,2)}`,n6?`α = (i − 1) ÷ (${n6} − 1) = ${fmt((i6-1)/(n6-1),2)}`:tx('s6x')],
    ans:'i = '+fmt(i6,2)+(n6?' · α = '+fmt((i6-1)/(n6-1),2):'')};
  // molar mass of a protein from osmotic pressure
  const w7=pick([1,1.26,2]), M7=pick([50000,60000,65000]), P7=+(w7*0.083*300/(M7*0.2)*1000).toFixed(2), Mx=w7*0.083*300/(P7/1000*0.2);
  const q7={q:tx('q7',{w:w7,P:fmt(P7,2)}),steps:['M = w R T ÷ (π V)',`M = ${w7} × 0.083 × 300 ÷ (${fmt(P7,2)} × 10⁻³ × 0.2) = ${fmt(Mx,0)} ${tx('u.gmol')}`],ans:'M ≈ '+fmt(Mx,0)+' '+tx('u.gmol')};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  SOL.forEach(s=>{ (KW['s'+S[s].k]||[]).forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[s,w]; }); });
  if(best) setP('s',best[0],tx('p.s')+': '+tx('s.'+S[best[0]].k));
  nums.forEach(n=>{ const a=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(n.kind==='mass'){ if(n.f>=1) setP('w',n.v*n.f); else setP('g',n.v*n.f*1000); }
    else if(n.kind==='volume') setP('w',n.v*n.f/1000,tx('und.w',{w:fmt(n.v*n.f/1000)}));
    else if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('g',n.v); n.kind='used'; }
    else if(!n.kind&&(KW.litre||[]).some(w=>a.startsWith(w))){ setP('w',n.v,tx('und.w',{w:fmt(n.v)})); n.kind='used'; } }); },
tests:[
  ["en","salt on an icy road: 100 g of salt in 1 kg of melted snow","road",{"s":"Na⁠Cl","g":100,"w":1}],
  ["en","antifreeze: 500 g of ethylene glycol in 1 kg of water in a car radiator","antifreeze",{"s":"C₂H₆O₂","g":500,"w":1}],
  ["en","salted pasta water: 10 g of salt in 1 kg of water, boiling point elevation","pasta",{"s":"Na⁠Cl","g":10,"w":1}],
  ["en","ice-cream maker with 300 g of rock salt in 1 kg of ice, freezing point","icecream",{"s":"Na⁠Cl","g":300,"w":1}],
  ["es","sal en una carretera helada: 100 g de sal en 1 kg de nieve","road",{"s":"Na⁠Cl","g":100,"w":1}],
  ["es","anticongelante: 500 g de etilenglicol en 1 kg de agua","antifreeze",{"s":"C₂H₆O₂","g":500,"w":1}],
  ["hi","बर्फीली सड़क पर नमक: 100 g नमक, 1 kg पानी","road",{"s":"Na⁠Cl","g":100,"w":1}],
  ["hi","आइसक्रीम मशीन में नमक: 300 g नमक, 1 kg बर्फ","icecream",{"s":"Na⁠Cl","g":300,"w":1}],
  ["te","కారు రేడియేటర్‌లో యాంటీఫ్రీజ్: 500 g గ్లైకాల్, 1 kg నీరు","antifreeze",{"s":"C₂H₆O₂","g":500,"w":1}],
  ["te","ఉప్పు నీటిలో పాస్తా: 10 g ఉప్పు, 1 kg నీరు","pasta",{"s":"Na⁠Cl","g":10,"w":1}],
  ["ta","பனி படர்ந்த சாலையில் உப்பு: 100 g உப்பு, 1 kg நீர்","road",{"s":"Na⁠Cl","g":100,"w":1}],
  ["ta","ஐஸ்கிரீம் இயந்திரம்: 300 g உப்பு, 1 kg பனிக்கட்டி","icecream",{"s":"Na⁠Cl","g":300,"w":1}],
  ["kn","ಕಾರಿನ ಆಂಟಿಫ್ರೀಜ್: 500 g ಗ್ಲೈಕಾಲ್, 1 kg ನೀರು","antifreeze",{"s":"C₂H₆O₂","g":500,"w":1}],
  ["kn","ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ಪಾಸ್ತಾ: 10 g ಉಪ್ಪು, 1 kg ನೀರು","pasta",{"s":"Na⁠Cl","g":10,"w":1}]
],
i18n:{
 en:{
  "sw.road":"Salt is spread on an icy road.","sw.antifreeze":"Antifreeze (ethylene glycol) is mixed into a car's cooling water.","sw.pasta":"Salt goes into pasta water.","sw.icecream":"An old ice-cream maker packs salt around ice.","sw.board":"Board: {g} g of {S} in {w} kg of water.","sw.zero":"Nothing is dissolved: pure water freezes at 0 °C and boils at 100 °C.","sw.try0":"Try it: add some solute with the mass slider and watch the freezing and boiling marks move apart.","sw.idea":"Dissolved particles get in the way of water molecules, so the water must get <b>colder to freeze</b> and <b>hotter to boil</b>. Only the number of particles counts.","sw.sat":"Careful: only about {sol} g of {S} dissolves in 100 g of water, but this is {per} g per 100 g. It cannot all dissolve, so treat the numbers as \"what if\".","sw.molesSplit":"{g} g ÷ {M} g per mole {e} {n} moles (a mole: a fixed count of particles), which is {b} moles per kg of water. Each unit splits into <b>{i}</b> particles.","sw.molesWhole":"{g} g ÷ {M} g per mole {e} {n} moles (a mole: a fixed count of particles), which is {b} moles per kg of water. Each molecule stays whole.","sw.fp":"Freezing point: {i} × 1.86 × {b} {e1} {dtf} °C lower, so <b>{fp} °C</b>. Boiling point: {i} × 0.512 × {b} {e2} {dtb} °C higher, so <b>{bp} °C</b>.","sw.rough":"(So strong a mix makes this rule only rough.)","sw.pastaT":"The boiling rise is tiny: the salt is for taste, not faster cooking.","sw.antiT":"Safety: antifreeze is poisonous; only mechanics handle it.","sw.iceT":"The salty ice gets colder than 0 °C and pulls heat out of the cream.","sw.try":"Try it: raise the mass slider and watch the freezing mark slide below 0 °C.",
  "name":"Boiling-point Elevation & Freezing-point Depression",
  "fsub":"water: Kf = 1.86, Kb = 0.512 °C·kg/mol · m = moles ÷ kg of water",
  "idea":"Dissolved particles get in the way of water molecules: the solution must get colder to freeze and hotter to boil. The change depends only on how many particles are dissolved, not on what they are.",
  "p.s":"solute","p.g":"mass of solute","p.w":"mass of water",
  "ex.road":"🛣️ Salt on an icy road","ex.antifreeze":"🚗 Antifreeze in a car","ex.pasta":"🍝 Salted pasta water","ex.icecream":"🍨 Ice-cream maker with salt",
  "s.nacl":"salt (sodium chloride)","s.cacl":"calcium chloride","s.gly":"ethylene glycol","s.suc":"sugar (sucrose)",
  "u.mol":"mol","u.molal":"mol/kg",
  "v.n":"moles of solute","v.b":"molality m","v.fp":"freezes at","v.bp":"boils at",
  "t1":"{g} g of {S} in {w} kg of water: n = {n} {mol}, molality m = {b} {u}, and each unit gives i = {i} particles.",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, so it freezes at {fp} °C; ΔTb = {i} × 0.512 × {b} = {d} °C, so it boils at {bp} °C.",
  "t2x":"(This simple formula is exact only for dilute solutions; at this strength the real change differs.)",
  "t3":"Ask: why does salt lower the freezing point about twice as much as the same number of moles of sugar? (Salt splits into 2 ions, so it makes twice as many particles.)",
  "t4.road":"Road crews spread salt on icy roads: the brine that forms stays liquid below 0 °C, so ice melts and tyres grip. Salt stops working well below about −10 °C, so very cold places use calcium chloride (i = 3).",
  "t4.antifreeze":"Car coolant is water mixed with ethylene glycol. It freezes far below 0 °C in winter and boils above 100 °C in summer. Glycol is poisonous: it is handled only by mechanics, never tasted.",
  "t4.pasta":"Salt in pasta water is for taste: the boiling point rises by only a fraction of a degree, far too little to cook faster.",
  "t4.icecream":"In an old-style ice-cream maker, salt on the ice makes a brine colder than 0 °C. That cold brine pulls heat out of the cream until it freezes.",
  "c.road":"salt melts the ice","c.coolant":"coolant stays liquid","c.pasta":"boils a little hotter","c.ice":"ice + salt: below 0 °C",
  "c.fp":"freezing point","c.bp":"boiling point","c.parts":"i = {i} particles per unit",
  "q1":"On the board: {g} g of {S} (M = {M} g/mol, i = {i}) in {w} kg of water. Find the new freezing point and boiling point.",
  "a1":"freezes at {fp} °C, boils at {bp} °C",
  "q2":"{g} g of sugar (M = 342 g/mol, i = 1) is dissolved in {w} kg of water. At what temperature does it freeze?",
  "a2":"at {fp} °C",
  "q3":"How many grams of salt (M = 58.5 g/mol, i = 2) must be dissolved in 1 kg of water to lower its freezing point by {d} °C?",
  "s3b":"mass = {b} × 58.5 = {g} g",
  "a3":"{g} g of salt",
  "q4":"{n} mol each of sugar, {nacl} and {cacl} are dissolved in separate 1 kg portions of water. Find ΔTf for each.",
  "s4a":"i: sugar 1, {nacl} 2, {cacl} 3",
  "a4":"sugar {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"water ≈ {w} kg",
  "u.gmol":"g/mol",
  "t5":"Molar mass from ΔT: measuring ΔTf = {dtf} °C for {g} g in {w} kg of water gives M = i·Kf·g ÷ (ΔTf·w) = {M} g/mol. If you ignore dissociation (take i = 1 when really i = {i}) you get the abnormal value {Mo} g/mol, too small by the factor i.",
  "t6":"Abnormal molar mass: dissociation ({nacl} → Na⁺ + Cl⁻) makes more particles, so ΔT is larger and the measured molar mass smaller; association (ethanoic acid pairs up in benzene, i ≈ 0.5) makes fewer particles and a larger molar mass. i = normal molar mass ÷ abnormal molar mass. For big molecules such as proteins, osmotic pressure is the best method: it is large enough to measure at room temperature.",
  "q5":"{g} g of an unknown non-electrolyte in {w} kg of water lowers the freezing point by {d} °C (Kf = 1.86 K kg/mol). Find its molar mass.",
  "q6.a":"{s} shows a molar mass of {Mo} g/mol, but its formula gives {Mn} g/mol. Find the van 't Hoff factor i and say what the molecules do.",
  "q6.d":"{s} shows a molar mass of {Mo} g/mol instead of {Mn} g/mol. Find i and the degree of dissociation α.",
  "s6.aa":"Ethanoic acid in benzene",
  "s6.ba":"Benzoic acid in benzene",
  "s6.kcl":"K⁠Cl in water",
  "s6.nacl":"Na⁠Cl in water",
  "s6.cacl":"Ca⁠Cl₂ in water",
  "s6x":"i < 1: the molecules associate (pair up), so there are fewer particles.",
  "w.norm":"normal",
  "w.obs":"observed",
  "q7":"{w} g of a protein in 200 m⁠L of water at 300 K gives an osmotic pressure of {P} × 10⁻³ bar (R = 0.083 L bar/(mol K)). Find its molar mass."
 },
 es:{
  "sw.road":"Se echa sal en una carretera helada.","sw.antifreeze":"Se mezcla anticongelante (etilenglicol) con el agua de refrigeración de un coche.","sw.pasta":"Se echa sal al agua de la pasta.","sw.icecream":"Una heladera antigua rodea el hielo con sal.","sw.board":"En la pizarra: {g} g de {S} en {w} kg de agua.","sw.zero":"No hay nada disuelto: el agua pura se congela a 0 °C y hierve a 100 °C.","sw.try0":"Pruébalo: añade algo de soluto con el control de masa y mira cómo se separan las marcas de congelación y de ebullición.","sw.idea":"Las partículas disueltas estorban a las moléculas de agua, así que el agua tiene que <b>enfriarse más para congelarse</b> y <b>calentarse más para hervir</b>. Solo cuenta el número de partículas.","sw.sat":"Cuidado: en 100 g de agua solo se disuelven unos {sol} g de {S}, pero aquí hay {per} g por cada 100 g. No puede disolverse todo, así que toma los números como un \"¿y si...?\".","sw.molesSplit":"{g} g ÷ {M} g por mol {e} {n} moles (un mol: un número fijo de partículas), es decir, {b} moles por kg de agua. Cada unidad se separa en <b>{i}</b> partículas.","sw.molesWhole":"{g} g ÷ {M} g por mol {e} {n} moles (un mol: un número fijo de partículas), es decir, {b} moles por kg de agua. Cada molécula se queda entera.","sw.fp":"Punto de congelación: {i} × 1.86 × {b} {e1} {dtf} °C más bajo, así que <b>{fp} °C</b>. Punto de ebullición: {i} × 0.512 × {b} {e2} {dtb} °C más alto, así que <b>{bp} °C</b>.","sw.rough":"(Con una mezcla tan concentrada esta regla solo es aproximada.)","sw.pastaT":"La subida del punto de ebullición es mínima: la sal es para el sabor, no para cocer más rápido.","sw.antiT":"Seguridad: el anticongelante es venenoso; solo lo manejan los mecánicos.","sw.iceT":"El hielo con sal se enfría por debajo de 0 °C y le quita calor a la crema.","sw.try":"Pruébalo: sube el control de masa y mira cómo la marca de congelación baja de 0 °C.",
  "name":"Aumento del punto de ebullición y descenso del punto de congelación",
  "fsub":"agua: Kf = 1.86, Kb = 0.512 °C·kg/mol · m = moles ÷ kg de agua",
  "idea":"Las partículas disueltas estorban a las moléculas de agua: la disolución debe enfriarse más para congelarse y calentarse más para hervir. El cambio depende solo de cuántas partículas hay disueltas, no de cuáles son.",
  "p.s":"soluto","p.g":"masa de soluto","p.w":"masa de agua",
  "ex.road":"🛣️ Sal en una carretera helada","ex.antifreeze":"🚗 Anticongelante en un coche","ex.pasta":"🍝 Agua salada para la pasta","ex.icecream":"🍨 Heladera con sal",
  "s.nacl":"sal (cloruro de sodio)","s.cacl":"cloruro de calcio","s.gly":"etilenglicol","s.suc":"azúcar (sacarosa)",
  "u.mol":"moles","u.molal":"moles/kg",
  "v.n":"moles de soluto","v.b":"molalidad m","v.fp":"se congela a","v.bp":"hierve a",
  "t1":"{g} g de {S} en {w} kg de agua: n = {n} {mol}, molalidad m = {b} {u}, y cada unidad da i = {i} partículas.",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, así que se congela a {fp} °C; ΔTb = {i} × 0.512 × {b} = {d} °C, así que hierve a {bp} °C.",
  "t2x":"(Esta fórmula sencilla solo es exacta en disoluciones diluidas; a esta concentración el cambio real es distinto.)",
  "t3":"Pregunta: ¿por qué la sal baja el punto de congelación casi el doble que el mismo número de moles de azúcar? (La sal se separa en 2 iones: forma el doble de partículas.)",
  "t4.road":"Las cuadrillas echan sal en las carreteras heladas: la salmuera sigue líquida bajo 0 °C, el hielo se funde y las llantas agarran. Bajo unos −10 °C la sal funciona mal; en lugares muy fríos usan cloruro de calcio (i = 3).",
  "t4.antifreeze":"El refrigerante del coche es agua con etilenglicol. Se congela muy por debajo de 0 °C en invierno y hierve por encima de 100 °C en verano. El glicol es venenoso: solo lo manejan mecánicos y nunca se prueba.",
  "t4.pasta":"La sal en el agua de la pasta es por el sabor: el punto de ebullición sube solo una fracción de grado, muy poco para cocinar más rápido.",
  "t4.icecream":"En una heladera antigua, la sal sobre el hielo forma una salmuera más fría que 0 °C. Esa salmuera fría saca el calor de la crema hasta que se congela.",
  "c.road":"la sal funde el hielo","c.coolant":"el refrigerante sigue líquido","c.pasta":"hierve un poco más caliente","c.ice":"hielo + sal: bajo 0 °C",
  "c.fp":"congelación","c.bp":"ebullición","c.parts":"i = {i} partículas por unidad",
  "q1":"En la pizarra: {g} g de {S} (M = {M} g/mol, i = {i}) en {w} kg de agua. Halla el nuevo punto de congelación y el de ebullición.",
  "a1":"se congela a {fp} °C, hierve a {bp} °C",
  "q2":"Se disuelven {g} g de azúcar (M = 342 g/mol, i = 1) en {w} kg de agua. ¿A qué temperatura se congela?",
  "a2":"a {fp} °C",
  "q3":"¿Cuántos gramos de sal (M = 58.5 g/mol, i = 2) hay que disolver en 1 kg de agua para bajar su punto de congelación {d} °C?",
  "s3b":"masa = {b} × 58.5 = {g} g",
  "a3":"{g} g de sal",
  "q4":"Se disuelven {n} moles de azúcar, de {nacl} y de {cacl}, cada uno en 1 kg de agua aparte. Halla ΔTf de cada uno.",
  "s4a":"i: azúcar 1, {nacl} 2, {cacl} 3",
  "a4":"azúcar {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"agua ≈ {w} kg",
  "u.gmol":"g mol⁻¹",
  "t5":"Masa molar a partir de ΔT: medir ΔTf = {dtf} °C para {g} g en {w} kg de agua da M = i·Kf·g ÷ (ΔTf·w) = {M} g/mol. Si se ignora la disociación (tomar i = 1 cuando en realidad i = {i}) se obtiene el valor anómalo {Mo} g/mol, menor por el factor i.",
  "t6":"Masa molar anómala: la disociación ({nacl} → Na⁺ + Cl⁻) da más partículas, así que ΔT es mayor y la masa molar medida menor; la asociación (el ácido etanoico forma pares en benceno, i ≈ 0.5) da menos partículas y una masa molar mayor. i = masa molar normal ÷ masa molar anómala. Para moléculas grandes como las proteínas, la presión osmótica es el mejor método: es lo bastante grande para medirla a temperatura ambiente.",
  "q5":"{g} g de un no electrolito desconocido en {w} kg de agua bajan el punto de congelación {d} °C (Kf = 1.86 K kg/mol). Halla su masa molar.",
  "q6.a":"{s} muestra una masa molar de {Mo} g/mol, pero su fórmula da {Mn} g/mol. Halla el factor de van 't Hoff i y di qué hacen las moléculas.",
  "q6.d":"{s} muestra una masa molar de {Mo} g/mol en lugar de {Mn} g/mol. Halla i y el grado de disociación α.",
  "s6.aa":"Ácido etanoico en benceno",
  "s6.ba":"Ácido benzoico en benceno",
  "s6.kcl":"K⁠Cl en agua",
  "s6.nacl":"Na⁠Cl en agua",
  "s6.cacl":"Ca⁠Cl₂ en agua",
  "s6x":"i < 1: las moléculas se asocian (forman pares), así que hay menos partículas.",
  "w.norm":"normal",
  "w.obs":"observada",
  "q7":"{w} g de una proteína en 200 m⁠L de agua a 300 K dan una presión osmótica de {P} × 10⁻³ bar (R = 0.083 L bar/(mol K)). Halla su masa molar."
 },
 hi:{
  "sw.road":"बर्फ़ जमी सड़क पर नमक छिड़का जाता है।","sw.antifreeze":"कार के ठंडा करने वाले पानी में एंटीफ़्रीज़ (एथिलीन ग्लाइकॉल) मिलाया जाता है।","sw.pasta":"पास्ता के पानी में नमक डाला जाता है।","sw.icecream":"पुरानी आइसक्रीम मशीन बर्फ़ के चारों ओर नमक भरती है।","sw.board":"बोर्ड पर: {w} kg पानी में {g} g विलेय ({S})।","sw.zero":"कुछ भी घुला नहीं है: शुद्ध पानी 0 °C पर जमता है और 100 °C पर उबलता है।","sw.try0":"करके देखिए: द्रव्यमान वाले स्लाइडर से थोड़ा विलेय मिलाइए और जमने व उबलने के निशानों को दूर होते देखिए।","sw.idea":"घुले कण पानी के अणुओं के रास्ते में आते हैं, इसलिए पानी को <b>जमने के लिए और ठंडा</b> और <b>उबलने के लिए और गरम</b> होना पड़ता है। केवल कणों की संख्या मायने रखती है।","sw.sat":"ध्यान दीजिए: 100 g पानी में इस विलेय ({S}) का केवल लगभग {sol} g ही घुलता है, पर यहाँ 100 g में {per} g है। सब नहीं घुल सकता, इसलिए इन अंकों को \"अगर ऐसा हो तो\" मानिए।","sw.molesSplit":"{g} g ÷ {M} g प्रति मोल {e} {n} मोल (एक मोल: कणों की एक तय गिनती), यानी प्रति kg पानी {b} मोल। हर इकाई <b>{i}</b> कणों में टूटती है।","sw.molesWhole":"{g} g ÷ {M} g प्रति मोल {e} {n} मोल (एक मोल: कणों की एक तय गिनती), यानी प्रति kg पानी {b} मोल। हर अणु पूरा का पूरा रहता है।","sw.fp":"हिमांक: {i} × 1.86 × {b} {e1} {dtf} °C कम, इसलिए <b>{fp} °C</b>। क्वथनांक: {i} × 0.512 × {b} {e2} {dtb} °C ज़्यादा, इसलिए <b>{bp} °C</b>।","sw.rough":"(इतने गाढ़े घोल के लिए यह नियम केवल अनुमान देता है।)","sw.pastaT":"क्वथनांक बहुत थोड़ा बढ़ता है: नमक स्वाद के लिए है, जल्दी पकाने के लिए नहीं।","sw.antiT":"सुरक्षा: एंटीफ़्रीज़ ज़हरीला है; इसे केवल मैकेनिक ही संभालते हैं।","sw.iceT":"नमक वाली बर्फ़ 0 °C से भी ठंडी हो जाती है और क्रीम से ऊष्मा खींच लेती है।","sw.try":"करके देखिए: द्रव्यमान वाला स्लाइडर बढ़ाइए और जमने के निशान को 0 °C से नीचे खिसकते देखिए।",
  "name":"क्वथनांक का उन्नयन और हिमांक का अवनमन",
  "fsub":"जल: Kf = 1.86, Kb = 0.512 °C·kg/मोल · m = मोल ÷ जल का kg",
  "idea":"घुले कण जल के अणुओं के रास्ते में आते हैं: विलयन को जमने के लिए अधिक ठंडा और उबलने के लिए अधिक गरम होना पड़ता है। यह परिवर्तन केवल घुले कणों की संख्या पर निर्भर है, उनके प्रकार पर नहीं।",
  "p.s":"विलेय","p.g":"विलेय का द्रव्यमान","p.w":"जल का द्रव्यमान",
  "ex.road":"🛣️ बर्फीली सड़क पर नमक","ex.antifreeze":"🚗 कार में प्रतिहिम","ex.pasta":"🍝 पास्ता का नमकीन पानी","ex.icecream":"🍨 नमक वाली आइसक्रीम मशीन",
  "s.nacl":"नमक (सोडियम क्लोराइड)","s.cacl":"कैल्शियम क्लोराइड","s.gly":"एथिलीन ग्लाइकॉल","s.suc":"चीनी (सुक्रोस)",
  "u.mol":"मोल","u.molal":"मोल/kg",
  "v.n":"विलेय के मोल","v.b":"मोललता m","v.fp":"जमता है","v.bp":"उबलता है",
  "t1":"{w} kg जल में {g} g {S}: n = {n} {mol}, मोललता m = {b} {u}, और हर इकाई से i = {i} कण बनते हैं।",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, इसलिए यह {fp} °C पर जमता है; ΔTb = {i} × 0.512 × {b} = {d} °C, इसलिए यह {bp} °C पर उबलता है।",
  "t2x":"(यह सरल सूत्र केवल तनु विलयनों के लिए सटीक है; इतनी सांद्रता पर वास्तविक परिवर्तन अलग होता है।)",
  "t3":"पूछिए: नमक हिमांक को उतने ही मोल चीनी से लगभग दोगुना क्यों घटाता है? (नमक 2 आयनों में टूटता है, इसलिए दोगुने कण बनाता है।)",
  "t4.road":"ठंडे देशों में बर्फीली सड़कों पर नमक डाला जाता है: बना लवण-जल 0 °C से नीचे भी द्रव रहता है, बर्फ पिघलती है और टायर पकड़ बनाते हैं। लगभग −10 °C से नीचे नमक ठीक काम नहीं करता, इसलिए बहुत ठंडी जगहों पर कैल्शियम क्लोराइड (i = 3) डालते हैं।",
  "t4.antifreeze":"कार का शीतलक जल और एथिलीन ग्लाइकॉल का मिश्रण है। यह सर्दी में 0 °C से बहुत नीचे जमता है और गर्मी में 100 °C से ऊपर उबलता है। ग्लाइकॉल विषैला है: इसे केवल मिस्त्री संभालते हैं, कभी चखा नहीं जाता।",
  "t4.pasta":"पास्ता के पानी में नमक स्वाद के लिए है: क्वथनांक केवल एक डिग्री के छोटे से भाग जितना बढ़ता है, जल्दी पकाने के लिए बहुत कम।",
  "t4.icecream":"पुरानी आइसक्रीम मशीन में बर्फ पर डाला नमक 0 °C से ठंडा लवण-जल बनाता है। यह ठंडा लवण-जल क्रीम की ऊष्मा खींचता है और वह जम जाती है।",
  "c.road":"नमक बर्फ पिघलाता है","c.coolant":"शीतलक द्रव रहता है","c.pasta":"थोड़ा अधिक ताप पर उबलता है","c.ice":"बर्फ + नमक: 0 °C से नीचे",
  "c.fp":"हिमांक","c.bp":"क्वथनांक","c.parts":"हर इकाई से i = {i} कण",
  "q1":"बोर्ड पर: {w} kg जल में {g} g {S} (M = {M} g/मोल, i = {i})। नया हिमांक और क्वथनांक ज्ञात कीजिए।",
  "a1":"{fp} °C पर जमता है, {bp} °C पर उबलता है",
  "q2":"{g} g चीनी (M = 342 g/मोल, i = 1) को {w} kg जल में घोला गया। यह किस ताप पर जमेगा?",
  "a2":"{fp} °C पर",
  "q3":"1 kg जल का हिमांक {d} °C घटाने के लिए कितने ग्राम नमक (M = 58.5 g/मोल, i = 2) घोलना होगा?",
  "s3b":"द्रव्यमान = {b} × 58.5 = {g} g",
  "a3":"{g} g नमक",
  "q4":"चीनी, {nacl} और {cacl} — हर एक के {n} मोल अलग-अलग 1 kg जल में घोले गए। हर एक का ΔTf ज्ञात कीजिए।",
  "s4a":"i: चीनी 1, {nacl} 2, {cacl} 3",
  "a4":"चीनी {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"जल ≈ {w} kg",
  "u.gmol":"g/मोल",
  "t5":"ΔT से मोलर द्रव्यमान: {w} kg पानी में {g} g के लिए ΔTf = {dtf} °C मापने पर M = i·Kf·g ÷ (ΔTf·w) = {M} g/मोल। वियोजन को अनदेखा करें (जब वास्तव में i = {i} हो, तब i = 1 मानें) तो असामान्य मान {Mo} g/मोल मिलता है, जो i गुना छोटा है।",
  "t6":"असामान्य मोलर द्रव्यमान: वियोजन ({nacl} → Na⁺ + Cl⁻) से कण बढ़ते हैं, इसलिए ΔT बड़ा और मापा गया मोलर द्रव्यमान छोटा होता है; संगुणन (बेंज़ीन में एथेनॉइक अम्ल जोड़े बनाता है, i ≈ 0.5) से कण घटते हैं और मोलर द्रव्यमान बड़ा। i = सामान्य मोलर द्रव्यमान ÷ असामान्य मोलर द्रव्यमान। प्रोटीन जैसे बड़े अणुओं के लिए परासरण दाब सबसे अच्छी विधि है: यह कमरे के ताप पर मापने योग्य बड़ा होता है।",
  "q5":"{w} kg पानी में किसी अज्ञात अविद्युत-अपघट्य के {g} g हिमांक को {d} °C घटाते हैं (Kf = 1.86 K kg/मोल)। इसका मोलर द्रव्यमान ज्ञात कीजिए।",
  "q6.a":"{s} का मोलर द्रव्यमान {Mo} g/मोल मिलता है, जबकि सूत्र से {Mn} g/मोल। वान्ट हॉफ गुणक i ज्ञात कीजिए और बताइए कि अणु क्या करते हैं।",
  "q6.d":"{s} का मोलर द्रव्यमान {Mn} g/मोल की जगह {Mo} g/मोल मिलता है। i और वियोजन की मात्रा α ज्ञात कीजिए।",
  "s6.aa":"बेंज़ीन में एथेनॉइक अम्ल",
  "s6.ba":"बेंज़ीन में बेंज़ोइक अम्ल",
  "s6.kcl":"पानी में K⁠Cl",
  "s6.nacl":"पानी में Na⁠Cl",
  "s6.cacl":"पानी में Ca⁠Cl₂",
  "s6x":"i < 1: अणु संगुणित होते हैं (जोड़े बनाते हैं), इसलिए कण कम होते हैं।",
  "w.norm":"सामान्य",
  "w.obs":"प्रेक्षित",
  "q7":"300 K पर 200 m⁠L पानी में {w} g प्रोटीन का परासरण दाब {P} × 10⁻³ बार है (R = 0.083 L बार/(मोल K))। इसका मोलर द्रव्यमान ज्ञात कीजिए।"
 },
 te:{
  "sw.road":"మంచు కప్పిన రోడ్డుపై ఉప్పు చల్లుతారు.","sw.antifreeze":"కారు చల్లబరిచే నీటిలో యాంటీఫ్రీజ్ (ఇథిలీన్ గ్లైకాల్) కలుపుతారు.","sw.pasta":"పాస్తా నీటిలో ఉప్పు వేస్తారు.","sw.icecream":"పాత ఐస్‌క్రీమ్ యంత్రం మంచు చుట్టూ ఉప్పు నింపుతుంది.","sw.board":"బోర్డుపై: {w} kg నీటిలో {g} g ద్రావితం ({S}).","sw.zero":"ఏమీ కరగలేదు: శుద్ధ నీరు 0 °C వద్ద గడ్డకడుతుంది, 100 °C వద్ద మరుగుతుంది.","sw.try0":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌తో కొంత ద్రావితం కలిపి, ఘనీభవన, బాష్పీభవన గుర్తులు దూరమవడం చూడండి.","sw.idea":"కరిగిన కణాలు నీటి అణువులకు అడ్డుపడతాయి, కాబట్టి నీరు <b>గడ్డకట్టడానికి ఇంకా చల్లబడాలి</b>, <b>మరగడానికి ఇంకా వేడెక్కాలి</b>. కణాల సంఖ్య ఒక్కటే ముఖ్యం.","sw.sat":"జాగ్రత్త: 100 g నీటిలో ఈ ద్రావితం ({S}) సుమారు {sol} g మాత్రమే కరుగుతుంది, కానీ ఇక్కడ 100 g కి {per} g ఉంది. అంతా కరగదు, కాబట్టి ఈ సంఖ్యలను ఒక ఊహగా మాత్రమే తీసుకోండి.","sw.molesSplit":"{g} g ÷ మోల్‌కు {M} g {e} {n} మోల్‌లు (ఒక మోల్: కణాల స్థిరమైన లెక్క), అంటే ప్రతి kg నీటికి {b} మోల్‌లు. ప్రతి యూనిట్ <b>{i}</b> కణాలుగా విడిపోతుంది.","sw.molesWhole":"{g} g ÷ మోల్‌కు {M} g {e} {n} మోల్‌లు (ఒక మోల్: కణాల స్థిరమైన లెక్క), అంటే ప్రతి kg నీటికి {b} మోల్‌లు. ప్రతి అణువు పూర్తిగానే ఉంటుంది.","sw.fp":"ఘనీభవన స్థానం: {i} × 1.86 × {b} {e1} {dtf} °C తక్కువ, కాబట్టి <b>{fp} °C</b>. బాష్పీభవన స్థానం: {i} × 0.512 × {b} {e2} {dtb} °C ఎక్కువ, కాబట్టి <b>{bp} °C</b>.","sw.rough":"(ఇంత గాఢమైన మిశ్రమానికి ఈ నియమం సుమారుగా మాత్రమే పనిచేస్తుంది.)","sw.pastaT":"బాష్పీభవన స్థానం పెరుగుదల చాలా చిన్నది: ఉప్పు రుచి కోసమే, త్వరగా ఉడకడానికి కాదు.","sw.antiT":"భద్రత: యాంటీఫ్రీజ్ విషపూరితం; మెకానిక్‌లు మాత్రమే దాన్ని వాడాలి.","sw.iceT":"ఉప్పు కలిసిన మంచు 0 °C కంటే చల్లగా మారి, క్రీమ్ నుంచి వేడిని లాగేస్తుంది.","sw.try":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌ను పెంచి, ఘనీభవన గుర్తు 0 °C కంటే కిందికి జారడం చూడండి.",
  "name":"బాష్పీభవన స్థానం పెరుగుదల, ఘనీభవన స్థానం తగ్గుదల",
  "fsub":"నీరు: Kf = 1.86, Kb = 0.512 °C·kg/మోల్ · m = మోల్‌లు ÷ నీటి kg",
  "idea":"కరిగిన కణాలు నీటి అణువులకు అడ్డుపడతాయి: ద్రావణం గడ్డకట్టడానికి ఇంకా చల్లబడాలి, మరగడానికి ఇంకా వేడెక్కాలి. ఈ మార్పు కరిగిన కణాల సంఖ్యపై మాత్రమే ఆధారపడుతుంది, అవి ఏవి అనే దానిపై కాదు.",
  "p.s":"ద్రావితం","p.g":"ద్రావితం ద్రవ్యరాశి","p.w":"నీటి ద్రవ్యరాశి",
  "ex.road":"🛣️ మంచు రోడ్డుపై ఉప్పు","ex.antifreeze":"🚗 కారులో యాంటీఫ్రీజ్","ex.pasta":"🍝 ఉప్పు నీటిలో పాస్తా","ex.icecream":"🍨 ఉప్పుతో ఐస్‌క్రీమ్ యంత్రం",
  "s.nacl":"ఉప్పు (సోడియం క్లోరైడ్)","s.cacl":"కాల్షియం క్లోరైడ్","s.gly":"ఇథిలీన్ గ్లైకాల్","s.suc":"చక్కెర (సుక్రోజ్)",
  "u.mol":"మోల్","u.molal":"మోల్/kg",
  "v.n":"ద్రావితం మోల్‌లు","v.b":"మొలాలిటీ m","v.fp":"గడ్డకట్టేది","v.bp":"మరిగేది",
  "t1":"{w} kg నీటిలో {g} g {S}: n = {n} {mol}, మొలాలిటీ m = {b} {u}, ప్రతి యూనిట్ i = {i} కణాలు ఇస్తుంది.",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, కాబట్టి {fp} °C వద్ద గడ్డకడుతుంది; ΔTb = {i} × 0.512 × {b} = {d} °C, కాబట్టి {bp} °C వద్ద మరుగుతుంది.",
  "t2x":"(ఈ సాధారణ సూత్రం విలీన ద్రావణాలకే ఖచ్చితం; ఈ గాఢత వద్ద నిజమైన మార్పు వేరుగా ఉంటుంది.)",
  "t3":"అడగండి: అన్నే మోల్‌ల చక్కెర కంటే ఉప్పు ఘనీభవన స్థానాన్ని దాదాపు రెట్టింపు ఎందుకు తగ్గిస్తుంది? (ఉప్పు 2 అయాన్లుగా విడిపోతుంది, కాబట్టి రెట్టింపు కణాలు.)",
  "t4.road":"చల్లని దేశాల్లో మంచు రోడ్లపై ఉప్పు చల్లుతారు: ఏర్పడిన ఉప్పు నీరు 0 °C కంటే తక్కువలోనూ ద్రవంగా ఉంటుంది, మంచు కరుగుతుంది, టైర్లు పట్టు పొందుతాయి. సుమారు −10 °C కంటే తక్కువలో ఉప్పు సరిగా పనిచేయదు, అందుకే చాలా చల్లని చోట్ల కాల్షియం క్లోరైడ్ (i = 3) వాడతారు.",
  "t4.antifreeze":"కారు శీతలకం నీరు, ఇథిలీన్ గ్లైకాల్ మిశ్రమం. ఇది చలికాలంలో 0 °C కంటే చాలా తక్కువలో గడ్డకడుతుంది, వేసవిలో 100 °C పైన మరుగుతుంది. గ్లైకాల్ విషపూరితం: మెకానిక్‌లు మాత్రమే వాడతారు, ఎప్పుడూ రుచి చూడరు.",
  "t4.pasta":"పాస్తా నీటిలో ఉప్పు రుచి కోసమే: బాష్పీభవన స్థానం ఒక డిగ్రీలో చిన్న భాగం మాత్రమే పెరుగుతుంది, త్వరగా ఉడకడానికి చాలా తక్కువ.",
  "t4.icecream":"పాత ఐస్‌క్రీమ్ యంత్రంలో మంచుపై వేసిన ఉప్పు 0 °C కంటే చల్లని ఉప్పు నీటిని చేస్తుంది. ఆ చల్లని ఉప్పు నీరు క్రీమ్ నుండి ఉష్ణం లాగి దాన్ని గడ్డకట్టిస్తుంది.",
  "c.road":"ఉప్పు మంచును కరిగిస్తుంది","c.coolant":"శీతలకం ద్రవంగానే","c.pasta":"కొంచెం ఎక్కువ వేడికి మరుగుతుంది","c.ice":"మంచు + ఉప్పు: 0 °C కంటే తక్కువ",
  "c.fp":"ఘనీభవన స్థానం","c.bp":"బాష్పీభవన స్థానం","c.parts":"యూనిట్‌కు i = {i} కణాలు",
  "q1":"బోర్డుపై: {w} kg నీటిలో {g} g {S} (M = {M} g/మోల్, i = {i}). కొత్త ఘనీభవన స్థానం, బాష్పీభవన స్థానం కనుగొనండి.",
  "a1":"{fp} °C వద్ద గడ్డకడుతుంది, {bp} °C వద్ద మరుగుతుంది",
  "q2":"{g} g చక్కెర (M = 342 g/మోల్, i = 1) ను {w} kg నీటిలో కరిగించారు. ఏ ఉష్ణోగ్రత వద్ద గడ్డకడుతుంది?",
  "a2":"{fp} °C వద్ద",
  "q3":"1 kg నీటి ఘనీభవన స్థానాన్ని {d} °C తగ్గించడానికి ఎన్ని గ్రాముల ఉప్పు (M = 58.5 g/మోల్, i = 2) కరిగించాలి?",
  "s3b":"ద్రవ్యరాశి = {b} × 58.5 = {g} g",
  "a3":"{g} g ఉప్పు",
  "q4":"చక్కెర, {nacl}, {cacl} ఒక్కొక్కటి {n} మోల్‌లను వేర్వేరు 1 kg నీటిలో కరిగించారు. ఒక్కొక్కదాని ΔTf కనుగొనండి.",
  "s4a":"i: చక్కెర 1, {nacl} 2, {cacl} 3",
  "a4":"చక్కెర {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"నీరు ≈ {w} kg",
  "u.gmol":"g/మోల్",
  "t5":"ΔT నుండి మోలార్ ద్రవ్యరాశి: {w} kg నీటిలో {g} g కు ΔTf = {dtf} °C కొలిస్తే M = i·Kf·g ÷ (ΔTf·w) = {M} g/మోల్. వియోజనాన్ని విస్మరిస్తే (నిజానికి i = {i} అయినప్పుడు i = 1 తీసుకుంటే) అసాధారణ విలువ {Mo} g/మోల్ వస్తుంది, i రెట్లు చిన్నది.",
  "t6":"అసాధారణ మోలార్ ద్రవ్యరాశి: వియోజనం ({nacl} → Na⁺ + Cl⁻) కణాలను పెంచుతుంది, కాబట్టి ΔT పెద్దది, కొలిచిన మోలార్ ద్రవ్యరాశి చిన్నది; సంగుణనం (బెంజీన్‌లో ఇథనోయిక్ ఆమ్లం జంటలు కడుతుంది, i ≈ 0.5) కణాలను తగ్గిస్తుంది, మోలార్ ద్రవ్యరాశి పెద్దది. i = సాధారణ మోలార్ ద్రవ్యరాశి ÷ అసాధారణ మోలార్ ద్రవ్యరాశి. ప్రోటీన్ల వంటి పెద్ద అణువులకు ద్రవాభిసరణ పీడనం ఉత్తమ పద్ధతి: గది ఉష్ణోగ్రత వద్ద కొలవగలిగేంత పెద్దది.",
  "q5":"{w} kg నీటిలో ఒక తెలియని అవిద్యుద్విశ్లేష్యం {g} g ఘనీభవన స్థానాన్ని {d} °C తగ్గిస్తుంది (Kf = 1.86 K kg/మోల్). దాని మోలార్ ద్రవ్యరాశి కనుగొనండి.",
  "q6.a":"{s} మోలార్ ద్రవ్యరాశి {Mo} g/మోల్ గా కనిపిస్తుంది, కానీ ఫార్ములా ప్రకారం {Mn} g/మోల్. వాంట్ హాఫ్ గుణకం i కనుగొని, అణువులు ఏమి చేస్తాయో చెప్పండి.",
  "q6.d":"{s} మోలార్ ద్రవ్యరాశి {Mn} g/మోల్ బదులు {Mo} g/మోల్ గా కనిపిస్తుంది. i, వియోజన మాత్ర α కనుగొనండి.",
  "s6.aa":"బెంజీన్‌లో ఇథనోయిక్ ఆమ్లం",
  "s6.ba":"బెంజీన్‌లో బెంజోయిక్ ఆమ్లం",
  "s6.kcl":"నీటిలో K⁠Cl",
  "s6.nacl":"నీటిలో Na⁠Cl",
  "s6.cacl":"నీటిలో Ca⁠Cl₂",
  "s6x":"i < 1: అణువులు సంగుణనం చెందుతాయి (జంటలు కడతాయి), కాబట్టి కణాలు తక్కువ.",
  "w.norm":"సాధారణ",
  "w.obs":"పరిశీలిత",
  "q7":"300 K వద్ద 200 m⁠L నీటిలో {w} g ప్రోటీన్ ద్రవాభిసరణ పీడనం {P} × 10⁻³ బార్ (R = 0.083 L బార్/(మోల్ K)). దాని మోలార్ ద్రవ్యరాశి కనుగొనండి."
 },
 ta:{
  "sw.road":"பனி படிந்த சாலையில் உப்பு தூவப்படுகிறது.","sw.antifreeze":"காரின் குளிர்விக்கும் நீரில் உறைதடுப்பான் (எத்திலீன் கிளைக்கால்) கலக்கப்படுகிறது.","sw.pasta":"பாஸ்தா நீரில் உப்பு சேர்க்கப்படுகிறது.","sw.icecream":"பழைய ஐஸ்கிரீம் இயந்திரம் பனிக்கட்டியைச் சுற்றி உப்பை நிரப்புகிறது.","sw.board":"பலகையில்: {w} kg நீரில் {g} g கரைபொருள் ({S}).","sw.zero":"எதுவும் கரையவில்லை: தூய நீர் 0 °C இல் உறைகிறது, 100 °C இல் கொதிக்கிறது.","sw.try0":"முயன்று பாருங்கள்: நிறை நகர்த்தியால் கொஞ்சம் கரைபொருளைச் சேர்த்து, உறைநிலை, கொதிநிலைக் குறிகள் விலகுவதைப் பாருங்கள்.","sw.idea":"கரைந்த துகள்கள் நீர் மூலக்கூறுகளுக்குத் தடையாகின்றன, எனவே நீர் <b>உறைய இன்னும் குளிர வேண்டும்</b>, <b>கொதிக்க இன்னும் சூடாக வேண்டும்</b>. துகள்களின் எண்ணிக்கை மட்டுமே முக்கியம்.","sw.sat":"கவனம்: 100 g நீரில் இந்தக் கரைபொருள் ({S}) சுமார் {sol} g மட்டுமே கரையும், ஆனால் இங்கே 100 g க்கு {per} g உள்ளது. எல்லாம் கரைய முடியாது, எனவே இந்த எண்களை ஒரு கற்பனையாக மட்டும் கொள்ளுங்கள்.","sw.molesSplit":"{g} g ÷ ஒரு மோலுக்கு {M} g {e} {n} மோல் (ஒரு மோல்: துகள்களின் நிலையான எண்ணிக்கை), அதாவது ஒரு kg நீருக்கு {b} மோல். ஒவ்வோர் அலகும் <b>{i}</b> துகள்களாகப் பிரிகிறது.","sw.molesWhole":"{g} g ÷ ஒரு மோலுக்கு {M} g {e} {n} மோல் (ஒரு மோல்: துகள்களின் நிலையான எண்ணிக்கை), அதாவது ஒரு kg நீருக்கு {b} மோல். ஒவ்வொரு மூலக்கூறும் முழுமையாகவே இருக்கிறது.","sw.fp":"உறைநிலை: {i} × 1.86 × {b} {e1} {dtf} °C குறைவு, எனவே <b>{fp} °C</b>. கொதிநிலை: {i} × 0.512 × {b} {e2} {dtb} °C அதிகம், எனவே <b>{bp} °C</b>.","sw.rough":"(இவ்வளவு செறிவான கலவைக்கு இந்த விதி தோராயமாக மட்டுமே பொருந்தும்.)","sw.pastaT":"கொதிநிலை உயர்வு மிகச் சிறியது: உப்பு சுவைக்காகத்தான், சீக்கிரம் வேக அல்ல.","sw.antiT":"பாதுகாப்பு: உறைதடுப்பான் நச்சு; இயந்திரப் பணியாளர்கள் மட்டுமே அதைக் கையாள வேண்டும்.","sw.iceT":"உப்புப் பனிக்கட்டி 0 °C ஐ விடக் குளிர்ந்து, கிரீமிலிருந்து வெப்பத்தை இழுக்கிறது.","sw.try":"முயன்று பாருங்கள்: நிறை நகர்த்தியை உயர்த்தி, உறைநிலைக் குறி 0 °C க்குக் கீழே நழுவுவதைப் பாருங்கள்.",
  "name":"கொதிநிலை உயர்வும் உறைநிலைத் தாழ்வும்",
  "fsub":"நீர்: Kf = 1.86, Kb = 0.512 °C·kg/மோல் · m = மோல் ÷ நீரின் kg",
  "idea":"கரைந்த துகள்கள் நீர் மூலக்கூறுகளுக்குத் தடையாகின்றன: கரைசல் உறைய இன்னும் குளிர வேண்டும், கொதிக்க இன்னும் சூடாக வேண்டும். இந்த மாற்றம் கரைந்த துகள்களின் எண்ணிக்கையை மட்டுமே சார்ந்தது, அவை எவை என்பதை அல்ல.",
  "p.s":"கரைபொருள்","p.g":"கரைபொருளின் நிறை","p.w":"நீரின் நிறை",
  "ex.road":"🛣️ பனிச் சாலையில் உப்பு","ex.antifreeze":"🚗 காரில் உறைவு எதிர்ப்பி","ex.pasta":"🍝 உப்பு நீரில் பாஸ்தா","ex.icecream":"🍨 உப்புடன் ஐஸ்கிரீம் இயந்திரம்",
  "s.nacl":"உப்பு (சோடியம் குளோரைடு)","s.cacl":"கால்சியம் குளோரைடு","s.gly":"எத்திலீன் கிளைக்கால்","s.suc":"சர்க்கரை (சுக்ரோஸ்)",
  "u.mol":"மோல்","u.molal":"மோல்/kg",
  "v.n":"கரைபொருளின் மோல்","v.b":"மோலாலிட்டி m","v.fp":"உறையும் வெப்பநிலை","v.bp":"கொதிக்கும் வெப்பநிலை",
  "t1":"{w} kg நீரில் {g} g {S}: n = {n} {mol}, மோலாலிட்டி m = {b} {u}, ஒவ்வோர் அலகும் i = {i} துகள்கள் தருகிறது.",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, எனவே {fp} °C இல் உறைகிறது; ΔTb = {i} × 0.512 × {b} = {d} °C, எனவே {bp} °C இல் கொதிக்கிறது.",
  "t2x":"(இந்த எளிய சூத்திரம் நீர்த்த கரைசல்களுக்கு மட்டுமே சரியானது; இந்தச் செறிவில் உண்மையான மாற்றம் வேறுபடும்.)",
  "t3":"கேளுங்கள்: அதே மோல் சர்க்கரையைவிட உப்பு உறைநிலையை ஏறக்குறைய இரு மடங்கு ஏன் குறைக்கிறது? (உப்பு 2 அயனிகளாகப் பிரிகிறது, எனவே இரு மடங்கு துகள்கள்.)",
  "t4.road":"குளிர் நாடுகளில் பனிச் சாலைகளில் உப்பு தூவுவர்: உருவாகும் உப்புநீர் 0 °C க்குக் கீழும் திரவமாக இருக்கும், பனி உருகும், டயர்கள் பிடிப்பு பெறும். சுமார் −10 °C க்குக் கீழ் உப்பு சரியாக வேலை செய்யாது, எனவே மிகக் குளிரான இடங்களில் கால்சியம் குளோரைடு (i = 3) பயன்படும்.",
  "t4.antifreeze":"காரின் குளிர்விப்பான் நீரும் எத்திலீன் கிளைக்காலும் கலந்தது. குளிர்காலத்தில் 0 °C க்கு மிகக் கீழே உறையும், கோடையில் 100 °C க்கு மேல் கொதிக்கும். கிளைக்கால் நச்சு: இயந்திரப் பணியாளர்கள் மட்டுமே கையாள்வர், ஒருபோதும் சுவைக்கக் கூடாது.",
  "t4.pasta":"பாஸ்தா நீரில் உப்பு சுவைக்காக மட்டுமே: கொதிநிலை ஒரு டிகிரியின் சிறு பகுதி மட்டுமே உயர்கிறது, விரைவாகச் சமைக்க மிகக் குறைவு.",
  "t4.icecream":"பழைய ஐஸ்கிரீம் இயந்திரத்தில் பனிக்கட்டி மீது தூவிய உப்பு 0 °C ஐவிடக் குளிரான உப்புநீரை உருவாக்குகிறது. அந்தக் குளிர் உப்புநீர் கிரீமிலிருந்து வெப்பத்தை இழுத்து அதை உறைய வைக்கிறது.",
  "c.road":"உப்பு பனியை உருக்குகிறது","c.coolant":"குளிர்விப்பான் திரவமாகவே","c.pasta":"சற்று அதிக வெப்பத்தில் கொதிக்கும்","c.ice":"பனிக்கட்டி + உப்பு: 0 °C க்குக் கீழ்",
  "c.fp":"உறைநிலை","c.bp":"கொதிநிலை","c.parts":"அலகுக்கு i = {i} துகள்கள்",
  "q1":"பலகையில்: {w} kg நீரில் {g} g {S} (M = {M} g/மோல், i = {i}). புதிய உறைநிலையையும் கொதிநிலையையும் காண்க.",
  "a1":"{fp} °C இல் உறைகிறது, {bp} °C இல் கொதிக்கிறது",
  "q2":"{g} g சர்க்கரை (M = 342 g/மோல், i = 1) {w} kg நீரில் கரைக்கப்பட்டது. எந்த வெப்பநிலையில் உறையும்?",
  "a2":"{fp} °C இல்",
  "q3":"1 kg நீரின் உறைநிலையை {d} °C குறைக்க எத்தனை கிராம் உப்பு (M = 58.5 g/மோல், i = 2) கரைக்க வேண்டும்?",
  "s3b":"நிறை = {b} × 58.5 = {g} g",
  "a3":"{g} g உப்பு",
  "q4":"சர்க்கரை, {nacl}, {cacl} ஒவ்வொன்றிலும் {n} மோல் தனித்தனி 1 kg நீரில் கரைக்கப்பட்டது. ஒவ்வொன்றின் ΔTf ஐக் காண்க.",
  "s4a":"i: சர்க்கரை 1, {nacl} 2, {cacl} 3",
  "a4":"சர்க்கரை {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"நீர் ≈ {w} kg",
  "u.gmol":"g/மோல்",
  "t5":"ΔT இலிருந்து மோலார் நிறை: {w} kg நீரில் {g} g க்கு ΔTf = {dtf} °C என அளந்தால் M = i·Kf·g ÷ (ΔTf·w) = {M} g/மோல். பிரிகையைப் புறக்கணித்தால் (உண்மையில் i = {i} ஆக இருக்கும்போது i = 1 எனக் கொண்டால்) இயல்பற்ற மதிப்பு {Mo} g/மோல் கிடைக்கிறது, i மடங்கு சிறியது.",
  "t6":"இயல்பற்ற மோலார் நிறை: பிரிகை ({nacl} → Na⁺ + Cl⁻) துகள்களைக் கூட்டுகிறது; எனவே ΔT பெரியது, அளந்த மோலார் நிறை சிறியது; இணைதல் (பென்சீனில் எத்தனாயிக் அமிலம் இணைகளாகிறது, i ≈ 0.5) துகள்களைக் குறைத்து மோலார் நிறையைப் பெரிதாக்குகிறது. i = இயல்பான மோலார் நிறை ÷ இயல்பற்ற மோலார் நிறை. புரதங்கள் போன்ற பெரிய மூலக்கூறுகளுக்கு சவ்வூடுபரவல் அழுத்தமே சிறந்த முறை: அறை வெப்பநிலையில் அளக்கக்கூடிய அளவு பெரியது.",
  "q5":"{w} kg நீரில் ஒரு தெரியாத மின்பகா பொருளின் {g} g உறைநிலையை {d} °C குறைக்கிறது (Kf = 1.86 K kg/மோல்). அதன் மோலார் நிறையைக் காண்க.",
  "q6.a":"{s} இன் மோலார் நிறை {Mo} g/மோல் எனக் காட்டுகிறது, ஆனால் வாய்பாட்டின்படி {Mn} g/மோல். வான்ட் ஹாஃப் காரணி i ஐக் கண்டு, மூலக்கூறுகள் என்ன செய்கின்றன எனக் கூறுக.",
  "q6.d":"{s} இன் மோலார் நிறை {Mn} g/மோல் க்குப் பதில் {Mo} g/மோல் எனக் காட்டுகிறது. i, பிரிகை அளவு α காண்க.",
  "s6.aa":"பென்சீனில் எத்தனாயிக் அமிலம்",
  "s6.ba":"பென்சீனில் பென்சாயிக் அமிலம்",
  "s6.kcl":"நீரில் K⁠Cl",
  "s6.nacl":"நீரில் Na⁠Cl",
  "s6.cacl":"நீரில் Ca⁠Cl₂",
  "s6x":"i < 1: மூலக்கூறுகள் இணைகின்றன (இணைகளாகின்றன); எனவே துகள்கள் குறைவு.",
  "w.norm":"இயல்பான",
  "w.obs":"அளந்த",
  "q7":"300 K இல் 200 m⁠L நீரில் {w} g புரதம் {P} × 10⁻³ பார் சவ்வூடுபரவல் அழுத்தம் தருகிறது (R = 0.083 L பார்/(மோல் K)). அதன் மோலார் நிறையைக் காண்க."
 },
 kn:{
  "sw.road":"ಹಿಮ ಕಟ್ಟಿದ ರಸ್ತೆಯ ಮೇಲೆ ಉಪ್ಪು ಚೆಲ್ಲಲಾಗುತ್ತದೆ.","sw.antifreeze":"ಕಾರಿನ ತಂಪುಗೊಳಿಸುವ ನೀರಿಗೆ ಆಂಟಿಫ್ರೀಜ್ (ಎಥಿಲೀನ್ ಗ್ಲೈಕಾಲ್) ಬೆರೆಸಲಾಗುತ್ತದೆ.","sw.pasta":"ಪಾಸ್ತಾ ನೀರಿಗೆ ಉಪ್ಪು ಹಾಕಲಾಗುತ್ತದೆ.","sw.icecream":"ಹಳೆಯ ಐಸ್‌ಕ್ರೀಮ್ ಯಂತ್ರ ಮಂಜುಗಡ್ಡೆಯ ಸುತ್ತ ಉಪ್ಪು ತುಂಬುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: {w} kg ನೀರಿನಲ್ಲಿ {g} g ದ್ರಾವ್ಯ ({S}).","sw.zero":"ಏನೂ ಕರಗಿಲ್ಲ: ಶುದ್ಧ ನೀರು 0 °C ನಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, 100 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: ರಾಶಿ ಸ್ಲೈಡರ್‌ನಿಂದ ಸ್ವಲ್ಪ ದ್ರಾವ್ಯ ಸೇರಿಸಿ, ಘನೀಭವನ ಮತ್ತು ಕುದಿಯುವ ಗುರುತುಗಳು ದೂರವಾಗುವುದನ್ನು ನೋಡಿ.","sw.idea":"ಕರಗಿದ ಕಣಗಳು ನೀರಿನ ಅಣುಗಳಿಗೆ ಅಡ್ಡಿಯಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ನೀರು <b>ಹೆಪ್ಪುಗಟ್ಟಲು ಇನ್ನಷ್ಟು ತಣ್ಣಗಾಗಬೇಕು</b>, <b>ಕುದಿಯಲು ಇನ್ನಷ್ಟು ಬಿಸಿಯಾಗಬೇಕು</b>. ಕಣಗಳ ಸಂಖ್ಯೆ ಮಾತ್ರ ಮುಖ್ಯ.","sw.sat":"ಎಚ್ಚರ: 100 g ನೀರಿನಲ್ಲಿ ಈ ದ್ರಾವ್ಯ ({S}) ಸುಮಾರು {sol} g ಮಾತ್ರ ಕರಗುತ್ತದೆ, ಆದರೆ ಇಲ್ಲಿ ಪ್ರತಿ 100 g ಗೆ {per} g ಇದೆ. ಎಲ್ಲವೂ ಕರಗಲಾರದು, ಆದ್ದರಿಂದ ಈ ಸಂಖ್ಯೆಗಳನ್ನು ಒಂದು ಕಲ್ಪನೆ ಎಂದು ಮಾತ್ರ ತಿಳಿಯಿರಿ.","sw.molesSplit":"{g} g ÷ ಪ್ರತಿ ಮೋಲ್‌ಗೆ {M} g {e} {n} ಮೋಲ್ (ಒಂದು ಮೋಲ್: ಕಣಗಳ ನಿಗದಿತ ಎಣಿಕೆ), ಅಂದರೆ ಪ್ರತಿ kg ನೀರಿಗೆ {b} ಮೋಲ್. ಪ್ರತಿ ಘಟಕ <b>{i}</b> ಕಣಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.molesWhole":"{g} g ÷ ಪ್ರತಿ ಮೋಲ್‌ಗೆ {M} g {e} {n} ಮೋಲ್ (ಒಂದು ಮೋಲ್: ಕಣಗಳ ನಿಗದಿತ ಎಣಿಕೆ), ಅಂದರೆ ಪ್ರತಿ kg ನೀರಿಗೆ {b} ಮೋಲ್. ಪ್ರತಿ ಅಣು ಪೂರ್ಣವಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ.","sw.fp":"ಘನೀಭವನ ಬಿಂದು: {i} × 1.86 × {b} {e1} {dtf} °C ಕಡಿಮೆ, ಆದ್ದರಿಂದ <b>{fp} °C</b>. ಕುದಿಯುವ ಬಿಂದು: {i} × 0.512 × {b} {e2} {dtb} °C ಹೆಚ್ಚು, ಆದ್ದರಿಂದ <b>{bp} °C</b>.","sw.rough":"(ಇಷ್ಟು ಸಾಂದ್ರ ಮಿಶ್ರಣಕ್ಕೆ ಈ ನಿಯಮ ಅಂದಾಜಾಗಿ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.)","sw.pastaT":"ಕುದಿಯುವ ಬಿಂದುವಿನ ಏರಿಕೆ ತುಂಬಾ ಚಿಕ್ಕದು: ಉಪ್ಪು ರುಚಿಗಾಗಿ, ಬೇಗ ಬೇಯಿಸಲು ಅಲ್ಲ.","sw.antiT":"ಸುರಕ್ಷತೆ: ಆಂಟಿಫ್ರೀಜ್ ವಿಷಕಾರಿ; ಮೆಕ್ಯಾನಿಕ್‌ಗಳು ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸಬೇಕು.","sw.iceT":"ಉಪ್ಪು ಬೆರೆತ ಮಂಜುಗಡ್ಡೆ 0 °C ಗಿಂತ ತಣ್ಣಗಾಗಿ, ಕ್ರೀಮ್‌ನಿಂದ ಶಾಖವನ್ನು ಎಳೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ರಾಶಿ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಘನೀಭವನ ಗುರುತು 0 °C ಗಿಂತ ಕೆಳಗೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕುದಿಯುವ ಬಿಂದುವಿನ ಏರಿಕೆ ಮತ್ತು ಘನೀಭವನ ಬಿಂದುವಿನ ಇಳಿಕೆ",
  "fsub":"ನೀರು: Kf = 1.86, Kb = 0.512 °C·kg/ಮೋಲ್ · m = ಮೋಲ್ ÷ ನೀರಿನ kg",
  "idea":"ಕರಗಿದ ಕಣಗಳು ನೀರಿನ ಅಣುಗಳಿಗೆ ಅಡ್ಡಿಯಾಗುತ್ತವೆ: ದ್ರಾವಣ ಹೆಪ್ಪುಗಟ್ಟಲು ಇನ್ನಷ್ಟು ತಣ್ಣಗಾಗಬೇಕು, ಕುದಿಯಲು ಇನ್ನಷ್ಟು ಬಿಸಿಯಾಗಬೇಕು. ಈ ಬದಲಾವಣೆ ಕರಗಿದ ಕಣಗಳ ಸಂಖ್ಯೆಯನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ, ಅವು ಯಾವುವು ಎಂಬುದನ್ನಲ್ಲ.",
  "p.s":"ದ್ರಾವ್ಯ","p.g":"ದ್ರಾವ್ಯದ ರಾಶಿ","p.w":"ನೀರಿನ ರಾಶಿ",
  "ex.road":"🛣️ ಹಿಮದ ರಸ್ತೆಯ ಮೇಲೆ ಉಪ್ಪು","ex.antifreeze":"🚗 ಕಾರಿನಲ್ಲಿ ಆಂಟಿಫ್ರೀಜ್","ex.pasta":"🍝 ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ಪಾಸ್ತಾ","ex.icecream":"🍨 ಉಪ್ಪಿನೊಂದಿಗೆ ಐಸ್‌ಕ್ರೀಮ್ ಯಂತ್ರ",
  "s.nacl":"ಉಪ್ಪು (ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್)","s.cacl":"ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್","s.gly":"ಎಥಿಲೀನ್ ಗ್ಲೈಕಾಲ್","s.suc":"ಸಕ್ಕರೆ (ಸುಕ್ರೋಸ್)",
  "u.mol":"ಮೋಲ್","u.molal":"ಮೋಲ್/kg",
  "v.n":"ದ್ರಾವ್ಯದ ಮೋಲ್","v.b":"ಮೊಲಾಲಿಟಿ m","v.fp":"ಹೆಪ್ಪುಗಟ್ಟುವುದು","v.bp":"ಕುದಿಯುವುದು",
  "t1":"{w} kg ನೀರಿನಲ್ಲಿ {g} g {S}: n = {n} {mol}, ಮೊಲಾಲಿಟಿ m = {b} {u}, ಪ್ರತಿ ಘಟಕವು i = {i} ಕಣಗಳನ್ನು ನೀಡುತ್ತದೆ.",
  "t2":"ΔTf = {i} × 1.86 × {b} = {f} °C, ಆದ್ದರಿಂದ {fp} °C ನಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ; ΔTb = {i} × 0.512 × {b} = {d} °C, ಆದ್ದರಿಂದ {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ.",
  "t2x":"(ಈ ಸರಳ ಸೂತ್ರ ಸಾರರಹಿತ ದ್ರಾವಣಗಳಿಗೆ ಮಾತ್ರ ನಿಖರ; ಈ ಸಾರತೆಯಲ್ಲಿ ನಿಜವಾದ ಬದಲಾವಣೆ ಬೇರೆ.)",
  "t3":"ಕೇಳಿ: ಅಷ್ಟೇ ಮೋಲ್ ಸಕ್ಕರೆಗಿಂತ ಉಪ್ಪು ಘನೀಭವನ ಬಿಂದುವನ್ನು ಸುಮಾರು ಎರಡರಷ್ಟು ಏಕೆ ಇಳಿಸುತ್ತದೆ? (ಉಪ್ಪು 2 ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಎರಡರಷ್ಟು ಕಣಗಳು.)",
  "t4.road":"ತಂಪು ದೇಶಗಳಲ್ಲಿ ಹಿಮದ ರಸ್ತೆಗಳ ಮೇಲೆ ಉಪ್ಪು ಹಾಕುತ್ತಾರೆ: ಆಗುವ ಉಪ್ಪುನೀರು 0 °C ಗಿಂತ ಕೆಳಗೂ ದ್ರವವಾಗಿರುತ್ತದೆ, ಹಿಮ ಕರಗುತ್ತದೆ, ಟೈರ್‌ಗಳಿಗೆ ಹಿಡಿತ ಸಿಗುತ್ತದೆ. ಸುಮಾರು −10 °C ಗಿಂತ ಕೆಳಗೆ ಉಪ್ಪು ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡದು, ಆದ್ದರಿಂದ ತುಂಬಾ ತಂಪು ಜಾಗಗಳಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್ (i = 3) ಬಳಸುತ್ತಾರೆ.",
  "t4.antifreeze":"ಕಾರಿನ ಶೀತಕ ನೀರು ಮತ್ತು ಎಥಿಲೀನ್ ಗ್ಲೈಕಾಲ್ ಮಿಶ್ರಣ. ಇದು ಚಳಿಗಾಲದಲ್ಲಿ 0 °C ಗಿಂತ ತುಂಬಾ ಕೆಳಗೆ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, ಬೇಸಿಗೆಯಲ್ಲಿ 100 °C ಮೇಲೆ ಕುದಿಯುತ್ತದೆ. ಗ್ಲೈಕಾಲ್ ವಿಷಕಾರಿ: ಮೆಕ್ಯಾನಿಕ್‌ಗಳು ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ, ಎಂದಿಗೂ ರುಚಿ ನೋಡಬಾರದು.",
  "t4.pasta":"ಪಾಸ್ತಾ ನೀರಿಗೆ ಉಪ್ಪು ರುಚಿಗಾಗಿ ಮಾತ್ರ: ಕುದಿಯುವ ಬಿಂದು ಒಂದು ಡಿಗ್ರಿಯ ಸಣ್ಣ ಭಾಗದಷ್ಟು ಮಾತ್ರ ಏರುತ್ತದೆ, ಬೇಗ ಬೇಯಿಸಲು ತುಂಬಾ ಕಡಿಮೆ.",
  "t4.icecream":"ಹಳೆಯ ಐಸ್‌ಕ್ರೀಮ್ ಯಂತ್ರದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಹಾಕಿದ ಉಪ್ಪು 0 °C ಗಿಂತ ತಣ್ಣನೆಯ ಉಪ್ಪುನೀರನ್ನು ಮಾಡುತ್ತದೆ. ಆ ತಣ್ಣನೆಯ ಉಪ್ಪುನೀರು ಕ್ರೀಮ್‌ನಿಂದ ಉಷ್ಣ ಎಳೆದು ಅದನ್ನು ಹೆಪ್ಪುಗಟ್ಟಿಸುತ್ತದೆ.",
  "c.road":"ಉಪ್ಪು ಹಿಮ ಕರಗಿಸುತ್ತದೆ","c.coolant":"ಶೀತಕ ದ್ರವವಾಗಿಯೇ","c.pasta":"ಸ್ವಲ್ಪ ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ","c.ice":"ಮಂಜುಗಡ್ಡೆ + ಉಪ್ಪು: 0 °C ಗಿಂತ ಕೆಳಗೆ",
  "c.fp":"ಘನೀಭವನ ಬಿಂದು","c.bp":"ಕುದಿಯುವ ಬಿಂದು","c.parts":"ಪ್ರತಿ ಘಟಕಕ್ಕೆ i = {i} ಕಣಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {w} kg ನೀರಿನಲ್ಲಿ {g} g {S} (M = {M} g/ಮೋಲ್, i = {i}). ಹೊಸ ಘನೀಭವನ ಬಿಂದು ಮತ್ತು ಕುದಿಯುವ ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"{fp} °C ನಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ",
  "q2":"{g} g ಸಕ್ಕರೆಯನ್ನು (M = 342 g/ಮೋಲ್, i = 1) {w} kg ನೀರಿನಲ್ಲಿ ಕರಗಿಸಲಾಗಿದೆ. ಯಾವ ತಾಪದಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ?",
  "a2":"{fp} °C ನಲ್ಲಿ",
  "q3":"1 kg ನೀರಿನ ಘನೀಭವನ ಬಿಂದುವನ್ನು {d} °C ಇಳಿಸಲು ಎಷ್ಟು ಗ್ರಾಂ ಉಪ್ಪು (M = 58.5 g/ಮೋಲ್, i = 2) ಕರಗಿಸಬೇಕು?",
  "s3b":"ರಾಶಿ = {b} × 58.5 = {g} g",
  "a3":"{g} g ಉಪ್ಪು",
  "q4":"ಸಕ್ಕರೆ, {nacl} ಮತ್ತು {cacl} ಪ್ರತಿಯೊಂದರ {n} ಮೋಲ್ ಅನ್ನು ಬೇರೆ ಬೇರೆ 1 kg ನೀರಿನಲ್ಲಿ ಕರಗಿಸಲಾಗಿದೆ. ಪ್ರತಿಯೊಂದರ ΔTf ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"i: ಸಕ್ಕರೆ 1, {nacl} 2, {cacl} 3",
  "a4":"ಸಕ್ಕರೆ {a} °C, {nacl} {b} °C, {cacl} {c} °C",
  "und.w":"ನೀರು ≈ {w} kg",
  "u.gmol":"g/ಮೋಲ್",
  "t5":"ΔT ಯಿಂದ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ: {w} kg ನೀರಿನಲ್ಲಿ {g} g ಗೆ ΔTf = {dtf} °C ಅಳೆದರೆ M = i·Kf·g ÷ (ΔTf·w) = {M} g/ಮೋಲ್. ವಿಯೋಜನೆಯನ್ನು ಕಡೆಗಣಿಸಿದರೆ (ನಿಜವಾಗಿ i = {i} ಇರುವಾಗ i = 1 ಎಂದುಕೊಂಡರೆ) ಅಸಾಮಾನ್ಯ ಮೌಲ್ಯ {Mo} g/ಮೋಲ್ ಸಿಗುತ್ತದೆ, i ಪಟ್ಟು ಚಿಕ್ಕದು.",
  "t6":"ಅಸಾಮಾನ್ಯ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ: ವಿಯೋಜನೆ ({nacl} → Na⁺ + Cl⁻) ಕಣಗಳನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ΔT ದೊಡ್ಡದು, ಅಳೆದ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ ಚಿಕ್ಕದು; ಸಂಯೋಜನೆ (ಬೆಂಜೀನ್‌ನಲ್ಲಿ ಎಥನೋಯಿಕ್ ಆಮ್ಲ ಜೋಡಿಯಾಗುತ್ತದೆ, i ≈ 0.5) ಕಣಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿಯನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತದೆ. i = ಸಾಮಾನ್ಯ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ ÷ ಅಸಾಮಾನ್ಯ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ. ಪ್ರೋಟೀನ್‌ಗಳಂಥ ದೊಡ್ಡ ಅಣುಗಳಿಗೆ ಅಭಿಸರಣ ಒತ್ತಡ ಉತ್ತಮ ವಿಧಾನ: ಕೊಠಡಿ ತಾಪದಲ್ಲಿ ಅಳೆಯುವಷ್ಟು ದೊಡ್ಡದು.",
  "q5":"{w} kg ನೀರಿನಲ್ಲಿ ಒಂದು ತಿಳಿಯದ ಅವಿದ್ಯುದ್ವಿಭಾಜ್ಯದ {g} g ಘನೀಭವನ ಬಿಂದುವನ್ನು {d} °C ಇಳಿಸುತ್ತದೆ (Kf = 1.86 K kg/ಮೋಲ್). ಅದರ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6.a":"{s} ನ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ {Mo} g/ಮೋಲ್ ಎಂದು ಕಾಣುತ್ತದೆ, ಆದರೆ ಸೂತ್ರದ ಪ್ರಕಾರ {Mn} g/ಮೋಲ್. ವಾಂಟ್ ಹಾಫ್ ಅಂಶ i ಕಂಡುಹಿಡಿದು, ಅಣುಗಳು ಏನು ಮಾಡುತ್ತವೆ ಎಂದು ತಿಳಿಸಿ.",
  "q6.d":"{s} ನ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ {Mn} g/ಮೋಲ್ ಬದಲು {Mo} g/ಮೋಲ್ ಎಂದು ಕಾಣುತ್ತದೆ. i ಮತ್ತು ವಿಯೋಜನಾ ಮಟ್ಟ α ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6.aa":"ಬೆಂಜೀನ್‌ನಲ್ಲಿ ಎಥನೋಯಿಕ್ ಆಮ್ಲ",
  "s6.ba":"ಬೆಂಜೀನ್‌ನಲ್ಲಿ ಬೆಂಜೋಯಿಕ್ ಆಮ್ಲ",
  "s6.kcl":"ನೀರಿನಲ್ಲಿ K⁠Cl",
  "s6.nacl":"ನೀರಿನಲ್ಲಿ Na⁠Cl",
  "s6.cacl":"ನೀರಿನಲ್ಲಿ Ca⁠Cl₂",
  "s6x":"i < 1: ಅಣುಗಳು ಸಂಯೋಜಿಸುತ್ತವೆ (ಜೋಡಿಯಾಗುತ್ತವೆ); ಆದ್ದರಿಂದ ಕಣಗಳು ಕಡಿಮೆ.",
  "w.norm":"ಸಾಮಾನ್ಯ",
  "w.obs":"ಅಳೆದ",
  "q7":"300 K ನಲ್ಲಿ 200 m⁠L ನೀರಿನಲ್ಲಿ {w} g ಪ್ರೋಟೀನ್ {P} × 10⁻³ ಬಾರ್ ಅಭಿಸರಣ ಒತ್ತಡ ಕೊಡುತ್ತದೆ (R = 0.083 L ಬಾರ್/(ಮೋಲ್ K)). ಅದರ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["freezing point","boiling point elevation","elevation of boiling point","depression of freezing point","freezing point depression","colligative","molality","van 't hoff","antifreeze","lowers the freezing","raises the boiling"],
    ex:{road:["icy road","road salt","de-icing","snow","icy"],antifreeze:["antifreeze","radiator","coolant"],pasta:["pasta","salted water","noodle"],icecream:["ice cream","ice-cream","kulfi","ice-cream maker","ice cream maker"]},
    param:{g:["solute","salt"],w:["water"]},cg:["antifreeze","icy road","road salt","freezing point","ice-cream maker","ice cream maker","pasta","colligative","molality"],
    gram:["gram"],litre:["litre","liter"],snacl:["salt","nacl","sodium chloride"],scacl:["calcium chloride","cacl2"],sgly:["glycol","antifreeze","coolant"],ssuc:["sugar","sucrose"]},
  es:{law:["punto de congelación","descenso crioscópico","aumento ebulloscópico","propiedades coligativas","molalidad","anticongelante"],
    ex:{road:["carretera helada","sal en la carretera","nieve","hielo en la carretera"],antifreeze:["anticongelante","radiador","refrigerante"],pasta:["pasta","agua salada","fideos"],icecream:["helado","heladera","máquina de helado"]},
    param:{g:["soluto","sal"],w:["agua"]},cg:["anticongelante","carretera helada","punto de congelación","heladera","máquina de helado","pasta","coligativ","molalidad"],
    gram:["gramo"],litre:["litro"],snacl:["sal ","cloruro de sodio","sal gruesa"],scacl:["cloruro de calcio"],sgly:["glicol","anticongelante"],ssuc:["azúcar","sacarosa"]},
  hi:{law:["हिमांक","क्वथनांक का उन्नयन","हिमांक का अवनमन","अणुसंख्य","मोललता","प्रतिहिम"],
    ex:{road:["बर्फीली सड़क","बर्फ़ीली सड़क","सड़क पर नमक","बर्फबारी"],antifreeze:["प्रतिहिम","एंटीफ्रीज","रेडिएटर","शीतलक"],pasta:["पास्ता","नमकीन पानी","नूडल"],icecream:["आइसक्रीम","कुल्फी","आइसक्रीम मशीन"]},
    param:{g:["विलेय","नमक"],w:["जल","पानी"]},cg:["हिमांक","उन्नयन","अवनमन","प्रतिहिम","एंटीफ्रीज","बर्फीली सड़क","बर्फ़ीली सड़क","आइसक्रीम मशीन","कुल्फी मशीन","पास्ता","मोललता"],
    gram:["ग्राम"],litre:["लीटर"],snacl:["नमक","सोडियम क्लोराइड"],scacl:["कैल्शियम क्लोराइड"],sgly:["ग्लाइकॉल","प्रतिहिम","एंटीफ्रीज"],ssuc:["चीनी","शक्कर","सुक्रोस"]},
  te:{law:["ఘనీభవన స్థాన","బాష్పీభవన స్థానం పెరుగ","ఘనీభవన స్థానం తగ్గ","సంఖ్యాత్మక ధర్మ","మొలాలిటీ","యాంటీఫ్రీజ్"],
    ex:{road:["మంచు రోడ్డు","రోడ్డుపై ఉప్పు","మంచు కురి"],antifreeze:["యాంటీఫ్రీజ్","రేడియేటర్","శీతలకం"],pasta:["పాస్తా","ఉప్పు నీట","నూడుల్"],icecream:["ఐస్‌క్రీమ్","ఐస్ క్రీమ్","కుల్ఫీ","ఐస్‌క్రీమ్ యంత్ర"]},
    param:{g:["ద్రావితం","ఉప్పు"],w:["నీరు","నీటి"]},cg:["ఘనీభవన స్థాన","బాష్పీభవన స్థానం పెరుగ","యాంటీఫ్రీజ్","మంచు రోడ్డు","ఐస్‌క్రీమ్ యంత్ర","ఐస్ క్రీమ్ యంత్ర","పాస్తా","మొలాలిటీ"],
    gram:["గ్రాము","గ్రాం"],litre:["లీటర్","లీటరు"],snacl:["ఉప్పు","సోడియం క్లోరైడ్"],scacl:["కాల్షియం క్లోరైడ్"],sgly:["గ్లైకాల్","యాంటీఫ్రీజ్"],ssuc:["చక్కెర","సుక్రోజ్"]},
  ta:{law:["உறைநிலை","கொதிநிலை உயர்வு","உறைநிலைத் தாழ்வு","கூட்டுச் சார்பு","மோலாலிட்டி","உறைவு எதிர்ப்பி"],
    ex:{road:["பனிச் சாலை","பனி படர்ந்த சாலை","சாலையில் உப்பு"],antifreeze:["உறைவு எதிர்ப்பி","ரேடியேட்டர்","குளிர்விப்பான்"],pasta:["பாஸ்தா","உப்பு நீரில்","நூடுல்"],icecream:["ஐஸ்கிரீம்","குல்பி","ஐஸ்கிரீம் இயந்திர"]},
    param:{g:["கரைபொருள்","உப்பு"],w:["நீர்"]},cg:["உறைநிலை","கொதிநிலை உயர்வு","உறைவு எதிர்ப்பி","பனிச் சாலை","பனி படர்ந்த சாலை","ஐஸ்கிரீம் இயந்திர","பாஸ்தா","மோலாலிட்டி"],
    gram:["கிராம்"],litre:["லிட்டர்"],snacl:["உப்பு","சோடியம் குளோரைடு"],scacl:["கால்சியம் குளோரைடு"],sgly:["கிளைக்கால்","உறைவு எதிர்ப்பி"],ssuc:["சர்க்கரை","சுக்ரோஸ்"]},
  kn:{law:["ಘನೀಭವನ ಬಿಂದು","ಕುದಿಯುವ ಬಿಂದುವಿನ ಏರಿಕೆ","ಘನೀಭವನ ಬಿಂದುವಿನ ಇಳಿಕೆ","ಸಂಖ್ಯಾತ್ಮಕ ಗುಣ","ಮೊಲಾಲಿಟಿ","ಆಂಟಿಫ್ರೀಜ್"],
    ex:{road:["ಹಿಮದ ರಸ್ತೆ","ರಸ್ತೆಗೆ ಉಪ್ಪು"],antifreeze:["ಆಂಟಿಫ್ರೀಜ್","ರೇಡಿಯೇಟರ್","ಶೀತಕ"],pasta:["ಪಾಸ್ತಾ","ಉಪ್ಪು ನೀರಿನ","ನೂಡಲ್"],icecream:["ಐಸ್‌ಕ್ರೀಮ್","ಐಸ್ ಕ್ರೀಮ್","ಕುಲ್ಫಿ","ಐಸ್‌ಕ್ರೀಮ್ ಯಂತ್ರ"]},
    param:{g:["ದ್ರಾವ್ಯ","ಉಪ್ಪು"],w:["ನೀರು"]},cg:["ಘನೀಭವನ ಬಿಂದು","ಕುದಿಯುವ ಬಿಂದುವಿನ ಏರಿಕೆ","ಆಂಟಿಫ್ರೀಜ್","ಹಿಮದ ರಸ್ತೆ","ಐಸ್‌ಕ್ರೀಮ್ ಯಂತ್ರ","ಐಸ್ ಕ್ರೀಮ್ ಯಂತ್ರ","ಪಾಸ್ತಾ","ಮೊಲಾಲಿಟಿ"],
    gram:["ಗ್ರಾಂ"],litre:["ಲೀಟರ್"],snacl:["ಉಪ್ಪು","ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"],scacl:["ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್"],sgly:["ಗ್ಲೈಕಾಲ್","ಆಂಟಿಫ್ರೀಜ್"],ssuc:["ಸಕ್ಕರೆ","ಸುಕ್ರೋಸ್"]}
}

});
})(window.TB);
