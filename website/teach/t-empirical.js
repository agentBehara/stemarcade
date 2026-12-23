// Percentage Composition & Empirical Formula — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='empirical', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.e1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const m=pick([10,20,25]), pu=pick([80,85,90,95]), c=+(m*pu/100/100*44).toFixed(2), n=c/44;
  return {q:tx('gb.eq',{m,c,f:gbz('CaCO₃ → CaO + CO₂')}),steps:[tx('gb.es1',{c,n:fmt(n,4)}),tx('gb.es2',{n:fmt(n,4),g:fmt(n*100,2),f:gbz('CaCO₃')}),fmt(n*100,2)+' ÷ '+m+' × 100'],ans:fmt(100*n*100/m,1)+' %'}; })()]; }
const WJ='⁠';   // invisible word joiner: keeps "NaHCO₃" from reading as an English word in the language checks
const EL=['C','H','N','Na','Fe','Mg','Ca','S'], NONE='—';
const AM={C:12,H:1,N:14,Na:23,Fe:56,Mg:24,Ca:40,S:32,O:16};
const COL={C:'#607d8b',H:'#e0e0e0',N:'#5c6bc0',Na:'#ab47bc',Fe:'#c0703a',Mg:'#9ccc65',Ca:'#ffca28',S:'#fdd835',O:'#ef5350'};
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=k=>String(k).replace(/\d/g,d=>SUB[d]);
const F=s=>s.replace(/([A-Za-z₀-₉])(?=[A-Z])/g,'$1'+WJ);           // put a word joiner between element symbols
const form=parts=>parts.map(q=>q.e+(q.k>1?sub(q.k):'')).join(WJ);
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// moles → divide by the smallest → find the smallest whole-number multiplier
function solve(list){ const parts=list.map(q=>({e:q.e,m:q.m,n:q.m/AM[q.e]}));
  const mn=Math.min(...parts.map(q=>q.n)); parts.forEach(q=>{ q.r=q.n/mn; });
  let k=0; for(let j=1;j<=6&&!k;j++) if(parts.every(q=>Math.abs(q.r*j-Math.round(q.r*j))<0.1)) k=j;
  const exact=!!k; if(!k) k=1; parts.forEach(q=>{ q.k=Math.max(1,Math.round(q.r*k)); });
  return {parts,mn,k,exact,f:form(parts),E:parts.reduce((s,q)=>s+q.k*AM[q.e],0)}; }
const lst=(parts,f)=>parts.map(f).join(', ');
TB.topic({
id:ID, subj:'chem', ord:17, short:"% → C : H : O",
hint:[],
route:[{re:'empiric|empír|simplest (whole[- ]number )?ratio|simplest formula|percentage composition|percent composition|% by mass|by mass percent|composición porcentual', kw:'rb', s:6},{re:'\\d\\s*%[^\\d%]{0,5}(carbon|hydrogen|oxygen|iron|sodium|nitrogen|magnesium|calcium|sulph|sulfur|carbono|hidrógeno|oxígeno|hierro|sodio|nitrógeno|magnesio|calcio|azufre|कार्बन|हाइड्रोजन|ऑक्सीजन|लोह|सोडियम|नाइट्रोजन|కార్బన్|హైడ్రోజన్|ఆక్సిజన్|ఇనుము|సోడియం|கார்பன்|ஹைட்ரஜன்|ஆக்சிஜன்|இரும்பு|சோடியம்|ಇಂಗಾಲ|ಕಾರ್ಬನ್|ಹೈಡ್ರೋಜನ್|ಆಮ್ಲಜನಕ|ಕಬ್ಬಿಣ|ಸೋಡಿಯಂ)|(carbon|hydrogen|oxygen|iron|sodium|nitrogen|magnesium|calcium|sulph|sulfur|carbono|hidrógeno|oxígeno|hierro|sodio|nitrógeno|magnesio|calcio|azufre|कार्बन|हाइड्रोजन|ऑक्सीजन|लोह|सोडियम|नाइट्रोजन|కార్బన్|హైడ్రోజన్|ఆక్సిజన్|ఇనుము|సోడియం|கார்பன்|ஹைட்ரஜன்|ஆக்சிஜன்|இரும்பு|சோடியம்|ಇಂಗಾಲ|ಕಾರ್ಬನ್|ಹೈಡ್ರೋಜನ್|ಆಮ್ಲಜನಕ|ಕಬ್ಬಿಣ|ಸೋಡಿಯಂ)[^\\d%]{0,3}\\d+(\\.\\d+)?\\s*%', s:8}],
formula:'n = m ÷ Aᵣ  →  n₁ : n₂ : n₃',
params:{ e1:{l:'p.e1',choice:EL}, p1:{l:'p.p1',u:'%',min:0.1,max:95,step:0.1},
         e2:{l:'p.e2',choice:[NONE,...EL]}, p2:{l:'p.p2',u:'%',min:0,max:95,step:0.1},
         e3:{l:'p.e3',choice:[NONE,...EL]}, p3:{l:'p.p3',u:'%',min:0,max:95,step:0.1} },
examples:[
  {id:'glucose',set:{e1:'C',p1:40,e2:'H',p2:6.7,e3:NONE,p3:0},mol:'C₆H₁₂O₆',M:180},
  {id:'water',set:{e1:'H',p1:11.1,e2:NONE,p2:0,e3:NONE,p3:0},mol:'H₂O',M:18},
  {id:'rust',set:{e1:'Fe',p1:69.9,e2:NONE,p2:0,e3:NONE,p3:0},mol:'Fe₂O₃',M:160},
  {id:'soda',set:{e1:'Na',p1:27.4,e2:'H',p2:1.2,e3:'C',p3:14.3},mol:F('NaHCO₃'),M:84}
],
calc(p){ const L=[]; const add=(e,m)=>{ if(e&&e!==NONE&&m>0){ const f=L.find(q=>q.e===e); if(f) f.m+=m; else L.push({e,m}); } };
  add(p.e1,p.p1); add(p.e2,p.p2); add(p.e3,p.p3);
  const sum=L.reduce((s,q)=>s+q.m,0), O=100-sum; if(O>0.05) L.push({e:'O',m:O});
  const r=solve(L); r.sum=sum; r.O=Math.max(0,O); r.over=sum>100.05; return r; },
vals(p,r){ const mol=tx('u.mol');
  return [[tx('v.mass'),lst(r.parts,q=>q.e+' '+fmt(q.m)+' g')],[tx('v.mol'),lst(r.parts,q=>q.e+' '+fmt(q.n,3))+' '+tx('u.n')],
    [tx('v.ratio'),r.parts.map(q=>fmt(q.r,2)).join(' : ')],[tx('v.k'),'× '+r.k],[tx('v.emp'),r.f],[tx('v.E'),fmt(r.E)+' g/'+mol]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P=r.parts, el=e=>tx('el.'+e), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const list=P.filter(q=>q.e!=='O'||r.O<=0.05).map(q=>`${el(q.e)} ${fmt(q.m)}%`).join(', ');
  out.push(S(ex.id)+' '+S(r.O>0.05?'labO':'lab',{list,o:fmt(r.O)}));
  out.push(S('idea'));
  out.push(S('moles',{calc:P.map(q=>`${q.e}: ${fmt(q.m)} ÷ ${AM[q.e]} = ${fmt(q.n,3)}`).join('; ')}));
  out.push(P.length<2?S('one',{f:r.f})
    :S('div',{mn:fmt(r.mn,3),ratio:P.map(q=>fmt(q.r,2)).join(' : ')})+(r.exact?(r.k>1?' '+S('mult',{k:r.k,ints:P.map(q=>q.k).join(' : ')}):'')+' '+S('formula',{f:r.f})
      :' '+S('notclose',{f:r.f})));
  if(r.over) out.push(S('over',{sum:fmt(r.sum)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{m:lst(r.parts,q=>fmt(q.m)+' g '+tx('el.'+q.e)),n:lst(r.parts,q=>fmt(q.n,3)+' '+q.e)}),
    tx(r.exact?'t2':'t2x',{mn:fmt(r.mn,3),ra:r.parts.map(q=>fmt(q.r,2)).join(' : '),k:r.k,f:r.f})+(r.over?' '+tx('t2o',{s:fmt(r.sum)}):''),
    tx('t3',{E:fmt(r.E),E3:fmt(r.E*3)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?1:(t%8)/8, sB=ease((ph-0.12)/0.25), sC=ease((ph-0.45)/0.25), P=r.parts, np=P.length, mol=tx('u.mol');
  // the real-world object (left)
  const ox=110, oy=300;
  if(ex.id==='glucose'){ c.fillStyle='#fafafa'; rr(c,ox-55,oy-70,110,140,12); c.fill(); c.fillStyle='#ff7043'; c.fillRect(ox-55,oy-30,110,40);
    c.fillStyle='#fff'; c.font='800 22px '+CF; c.textAlign='center'; c.fillText('C₆H₁₂O₆',ox,oy-3,100);
    for(let k=0;k<6;k++){ const y=oy+80+((t*30+k*17)%50); c.fillStyle='#fff'; c.fillRect(ox-30+k*11,y,5,5); } }
  else if(ex.id==='water'){ const w=1+0.05*Math.sin(t*3); c.fillStyle='rgba(57,160,255,0.8)'; c.beginPath(); c.moveTo(ox,oy-80*w); c.bezierCurveTo(ox+60,oy-10,ox+55,oy+60,ox,oy+60); c.bezierCurveTo(ox-55,oy+60,ox-60,oy-10,ox,oy-80*w); c.fill();
    c.fillStyle='rgba(255,255,255,0.6)'; c.beginPath(); c.arc(ox-18,oy+10,9,0,7); c.fill(); }
  else if(ex.id==='rust'){ c.fillStyle='#78909c'; for(let k=0;k<5;k++) c.fillRect(ox-70+k*32,oy-90,12,180); c.fillRect(ox-80,oy-90,160,12); c.fillRect(ox-80,oy+78,160,12);
    c.fillStyle='#b5562b'; for(let k=0;k<14;k++){ const a=(k*0.618)%1, b=(k*0.414)%1; c.globalAlpha=0.5+0.4*Math.sin(t*1.5+k); c.beginPath(); c.arc(ox-70+a*140,oy-80+b*160,6+4*b,0,7); c.fill(); } c.globalAlpha=1; }
  else { c.fillStyle='#ff8f00'; rr(c,ox-50,oy-80,100,150,8); c.fill(); c.fillStyle='#fff'; rr(c,ox-38,oy-40,76,50,6); c.fill();
    c.fillStyle='#ff8f00'; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(F('NaHCO₃'),ox,oy-8,70);
    for(let k=0;k<4;k++){ c.fillStyle='rgba(255,255,255,0.9)'; c.beginPath(); c.arc(ox-20+k*14,oy-95-((t*25+k*9)%30),3,0,7); c.fill(); } }
  label(c,ex.mol+' · '+ex.M+' g/'+mol,ox,oy+120,THEME.gold,15);
  // working (always visible)
  readout(c,[P.map(q=>q.e).join(' : ')+' = '+P.map(q=>fmt(q.n,2)).join(' : '),'= '+P.map(q=>fmt(q.r,2)).join(' : ')+(r.k>1?'  (× '+r.k+')':''),'→ '+r.f],560,14);
  const x0=250, x1=930, colW=(x1-x0)/Math.max(np,1);
  const title=(s,y)=>{ c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(s,x0,y,300); };
  // row A: masses in 100 g as one stacked bar
  title(tx('c.mass'),150); let ax=x0; const tot=Math.max(100,r.sum);
  P.forEach(q=>{ const w=(x1-x0)*q.m/tot; c.fillStyle=COL[q.e]; c.fillRect(ax,160,Math.max(1,w-2),40); ax+=w; });
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,160,x1-x0,40);
  P.forEach((q,i)=>label(c,q.e+' '+fmt(q.m)+' g',x0+colW*(i+0.5),222,THEME.ink,14));
  // row B: moles (mass ÷ atomic mass)
  title(tx('c.mol')+' (÷ Aᵣ)',262); const nmax=Math.max(...P.map(q=>q.n));
  P.forEach((q,i)=>{ const cx=x0+colW*i+10, w=(colW-20)*q.n/nmax*sB; c.fillStyle=THEME.grid; c.fillRect(cx,272,colW-20,30); c.fillStyle=COL[q.e]; c.fillRect(cx,272,Math.max(2,w),30);
    label(c,fmt(q.m)+' ÷ '+AM[q.e]+' = '+fmt(q.n,2),cx+(colW-20)/2,322,THEME.vel,13); });
  // row C: atoms in the simplest whole-number ratio
  title(tx('c.atoms'),362);
  P.forEach((q,i)=>{ const cx=x0+colW*(i+0.5), nb=Math.min(q.k,8), shown=Math.ceil(nb*sC-1e-9);
    for(let j=0;j<shown;j++){ const col=j%4, row=Math.floor(j/4), bx=cx-45+col*30+(q.k===1?45:0), by=390+row*28+2*Math.sin(t*4+j);
      c.fillStyle=COL[q.e]; c.beginPath(); c.arc(bx,by,12,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1.5; c.stroke(); }
    label(c,q.e+' × '+q.k+(q.k>8?' (…)':''),cx,468,COL[q.e]==='#e0e0e0'?THEME.ink:COL[q.e],15); });
  label(c,tx('c.emp')+': '+r.f,x0+(x1-x0)/2,510,THEME.good,18);
  if(r.over) label(c,'⚠️ '+fmt(r.sum)+' % > 100 %',ox,40,THEME.force,15);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){ const mol=tx('u.mol');
  const steps=(s)=>[tx('s1a',{n:lst(s.parts,q=>q.e+': '+fmt(q.m)+' ÷ '+AM[q.e]+' = '+fmt(q.n,3))}),tx('s1b',{mn:fmt(s.mn,3),ra:s.parts.map(q=>fmt(q.r,2)).join(' : ')}),tx('s1c',{k:s.k,f:s.f})];
  const cur={from:true,q:tx('q1',{m:lst(r.parts,q=>fmt(q.m)+' % '+tx('el.'+q.e))}),steps:steps(r),ans:tx('a1',{f:r.f})};
  const c2=pick([['CO₂',44,'C',1],['H₂O',18,'H',2],['CH₄',16,'C',1],['NH₃',17,'N',1],['Mg'+WJ+'O',40,'Mg',1],['Fe₂O₃',160,'Fe',2],['SO₂',64,'S',1]]), pc=c2[3]*AM[c2[2]]/c2[1]*100;
  const q2={q:tx('q2',{e:tx('el.'+c2[2]),f:c2[0]}),steps:[tx('s2a',{f:c2[0],M:c2[1]}),`% = ${c2[3]} × ${AM[c2[2]]} ÷ ${c2[1]} × 100 = ${fmt(pc,1)} %`],ans:`${fmt(pc,1)} %`};
  const c3=pick([['Mg',60],['C',75,'H'],['N',82.4,'H'],['C',27.3],['S',50],['Fe',70],['Ca',71.4]]), o3=c3[2]||'O', s3=solve([{e:c3[0],m:c3[1]},{e:o3,m:100-c3[1]}]);
  const q3={q:tx('q3',{a:c3[1],A:tx('el.'+c3[0]),b:fmt(100-c3[1]),B:tx('el.'+o3)}),steps:steps(s3),ans:tx('a1',{f:s3.f})};
  const c4=pick([['CH₂O',30,180,'C₆H₁₂O₆'],['CH',13,78,'C₆H₆'],['CH₂',14,28,'C₂H₄'],['HO',17,34,'H₂O₂'],['CH₂O',30,60,'C₂H₄O₂'],['NO₂',46,92,'N₂O₄'],['CH₂',14,42,'C₃H₆']]);
  const q4={q:tx('q4',{e:c4[0],M:c4[2]}),steps:[tx('s4a',{e:c4[0],E:c4[1]}),`n = ${c4[2]} ÷ ${c4[1]} = ${c4[2]/c4[1]}`,tx('s4c',{n:c4[2]/c4[1],e:c4[0],f:c4[3]})],ans:c4[3]};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, low=x.raw.toLowerCase(), ELS=[...EL,'O'];
  const pcs=nums.filter(n=>/^(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)/.test(low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'')));
  if(!pcs.length) return;
  const elAt=s=>{ let best=null, bi=1e9; ELS.forEach(e=>(KW['e'+e]||[]).forEach(w=>{ const i=s.indexOf(w); if(i>=0&&i<bi){ bi=i; best=e; } })); return best; };
  const elLast=s=>{ let best=null, bi=-1; ELS.forEach(e=>(KW['e'+e]||[]).forEach(w=>{ const i=s.lastIndexOf(w); if(i>bi){ bi=i; best=e; } })); return best; };
  const seg=i=>low.slice(pcs[i].at,i+1<pcs.length?pcs[i+1].at:low.length).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const assign=mode=>{ const got=[]; pcs.forEach((n,i)=>{ const e=mode?elLast(low.slice(i?pcs[i-1].at:0,n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'')):elAt(seg(i));
    if(e&&e!=='O'&&!got.some(g=>g.e===e)) got.push({e,v:n.v}); }); return got; };
  const A=assign(0), B=assign(1), got=B.length>A.length?B:A; pcs.forEach(n=>{ n.kind='used'; });
  if(!got.length) return;
  [1,2,3].forEach(j=>{ const g=got[j-1]; if(g){ setP('e'+j,g.e,tx('el.'+g.e)+' ('+g.e+')'); setP('p'+j,g.v); } else { x.p['e'+j]=NONE; x.p['p'+j]=0; } });
},
tests:[
  ["en","glucose is 40% carbon, 6.7% hydrogen and the rest oxygen: empirical formula","glucose",{"e1":"C","p1":40,"e2":"H","p2":6.7,"e3":"—"}],
  ["en","water: 11.1% hydrogen by mass, rest oxygen","water",{"e1":"H","p1":11.1,"e2":"—"}],
  ["en","rust is 69.9% iron and 30.1% oxygen, find the empirical formula","rust",{"e1":"Fe","p1":69.9,"e2":"—"}],
  ["en","baking soda: 27.4% sodium, 1.2% hydrogen, 14.3% carbon, rest oxygen","soda",{"e1":"Na","p1":27.4,"e2":"H","p2":1.2,"e3":"C","p3":14.3}],
  ["en","empirical formula of a compound with 75% carbon and 25% hydrogen","soda",{"e1":"C","p1":75,"e2":"H","p2":25,"e3":"—"}],
  ["es","la glucosa tiene 40% de carbono y 6.7% de hidrógeno, el resto oxígeno","glucose",{"e1":"C","p1":40,"e2":"H","p2":6.7}],
  ["es","el óxido de hierro (herrumbre) tiene 69.9% de hierro","rust",{"e1":"Fe","p1":69.9}],
  ["hi","ग्लूकोज़ में 40% कार्बन, 6.7% हाइड्रोजन, शेष ऑक्सीजन: मूलानुपाती सूत्र","glucose",{"e1":"C","p1":40,"e2":"H","p2":6.7}],
  ["hi","लोहे का जंग: 69.9% लोहा, 30.1% ऑक्सीजन","rust",{"e1":"Fe","p1":69.9}],
  ["te","నీటిలో హైడ్రోజన్ 11.1%, మిగతా ఆక్సిజన్: అనుభావిక సూత్రం","water",{"e1":"H","p1":11.1}],
  ["te","వంట సోడా: సోడియం 27.4%, హైడ్రోజన్ 1.2%, కార్బన్ 14.3%","soda",{"e1":"Na","p1":27.4,"e2":"H","p2":1.2,"e3":"C","p3":14.3}],
  ["ta","துருவில் 69.9% இரும்பு, 30.1% ஆக்சிஜன்: எளிய விகித வாய்பாடு","rust",{"e1":"Fe","p1":69.9}],
  ["ta","குளுக்கோஸ் 40% கார்பன், 6.7% ஹைட்ரஜன்","glucose",{"e1":"C","p1":40,"e2":"H","p2":6.7}],
  ["kn","ಅಡುಗೆ ಸೋಡಾ: ಸೋಡಿಯಂ 27.4%, ಹೈಡ್ರೋಜನ್ 1.2%, ಇಂಗಾಲ 14.3%","soda",{"e1":"Na","p1":27.4,"e2":"H","p2":1.2,"e3":"C","p3":14.3}],
  ["kn","ನೀರಿನಲ್ಲಿ ಹೈಡ್ರೋಜನ್ 11.1%, ಉಳಿದದ್ದು ಆಮ್ಲಜನಕ: ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ","water",{"e1":"H","p1":11.1}]
],
i18n:{
 en:{
  "sw.glucose":"Glucose is the sugar in energy drinks.","sw.water":"Water: what is it made of?","sw.rust":"Rust forms on an iron gate.","sw.soda":"Baking soda makes cakes rise.","sw.lab":"A lab measures what share of the mass each element makes: {list}.","sw.labO":"A lab measures what share of the mass each element makes: {list}, and oxygen is the rest, {o}%.","sw.idea":"The <b>empirical formula</b> is the simplest whole-number recipe of atoms, like \"2 of these for every 1 of those\". Trick: imagine 100 g of it, so each % becomes grams.","sw.moles":"Count the atoms in moles (a mole is a big, fixed pack of atoms): grams ÷ the mass of one mole. {calc}.","sw.one":"There is only one element, so the formula is just <b>{f}</b>.","sw.div":"Divide each by the smallest ({mn}): {ratio}.","sw.mult":"Not all whole, so multiply by {k}: {ints}.","sw.formula":"The formula is <b>{f}</b>.","sw.notclose":"These are not close to whole numbers, even times 6, so the closest the board can give is {f}. Real data would not look like this: check the percentages.","sw.over":"Careful: the percentages add up to {sum}%, more than 100%. That is impossible for a real sample.","sw.try":"Try it: change a percentage and watch the atom picture under \"simplest whole-number ratio\" change.",
  "gb.e1":"Purity of a mixture: % of a compound = its mass ÷ mass of the whole sample × 100. Find the compound's mass from a product only it forms (for example the CO₂ given off when limestone is heated).",
  "gb.eq":"Heating {m} g of impure limestone gives {c} g of CO₂ ({f}; the impurities give no gas). What percentage of the sample is calcium carbonate?",
  "gb.es1":"moles of CO₂ = {c} ÷ 44 = {n} mol",
  "gb.es2":"1 mol CO₂ comes from 1 mol {f}: mass = {n} × 100 = {g} g",
  "name":"Percentage Composition & Empirical Formula",
  "fsub":"mass % in 100 g → moles of each element → divide by the smallest → whole-number ratio (oxygen = the rest)",
  "idea":"The empirical formula is the simplest whole-number ratio of atoms. Take 100 g, so each % becomes grams; divide by atomic mass to get moles; divide by the smallest number of moles.",
  "p.e1":"element 1","p.p1":"element 1 by mass","p.e2":"element 2","p.p2":"element 2 by mass","p.e3":"element 3","p.p3":"element 3 by mass",
  "ex.glucose":"🍬 Glucose (energy drink)","ex.water":"💧 Water","ex.rust":"🚪 Rust on an iron gate","ex.soda":"🧁 Baking soda",
  "el.C":"carbon","el.H":"hydrogen","el.N":"nitrogen","el.Na":"sodium","el.Fe":"iron","el.Mg":"magnesium","el.Ca":"calcium","el.S":"sulphur","el.O":"oxygen",
  "u.mol":"mol","u.n":"mol","v.mass":"mass in 100 g","v.mol":"moles","v.ratio":"÷ smallest","v.k":"multiplier","v.emp":"empirical formula","v.E":"empirical formula mass",
  "t1":"In 100 g there are {m}. Dividing each by its atomic mass gives moles: {n}.",
  "t2":"Divide by the smallest ({mn} mol): {ra}. Multiply by {k} to get whole numbers: {f}.",
  "t2x":"Divide by the smallest ({mn} mol): {ra}. These are not close to whole numbers even after × 6, so the nearest ratio is {f}; check the data ({k}).",
  "t2o":"Careful: the percentages add up to {s} %, more than 100 %.",
  "t3":"Ask: the empirical formula mass is {E} g/mol. If the real molar mass were {E3} g/mol, what would the molecular formula be?",
  "t4.glucose":"Glucose in drinks and drips is C₆H₁₂O₆ (180 g/mol): six times CH₂O. Many sugars share the same 40 % carbon.",
  "t4.water":"Hydrogen atoms are so light that 2 of them make only 11 % of water's mass, even though they are 2 out of 3 atoms.",
  "t4.rust":"Iron(Ⅲ) oxide: the ratio 1 : 1.5 has to be doubled to 2 : 3. A ratio ending in .5 always means × 2.",
  "t4.soda":"Baking soda (sodium hydrogen carbonate) is the raising agent in cakes and an antacid. Its formula has four elements.",
  "c.mass":"grams in 100 g","c.mol":"moles","c.atoms":"simplest whole-number ratio","c.emp":"empirical formula",
  "q1":"On the board: a compound contains {m} by mass (the rest, if any, is oxygen). Find its empirical formula.",
  "s1a":"Moles in 100 g: {n}",
  "s1b":"Divide by the smallest ({mn}): {ra}",
  "s1c":"Multiply by {k} to get whole numbers: {f}",
  "a1":"Empirical formula: {f}",
  "q2":"What is the percentage by mass of {e} in {f}?",
  "s2a":"Molar mass of {f} = {M} g/mol",
  "q3":"A compound has {a} % {A} and {b} % {B} by mass. Find its empirical formula.",
  "q4":"A compound has the empirical formula {e} and a molar mass of {M} g/mol. Find its molecular formula.",
  "s4a":"Empirical formula mass of {e} = {E} g/mol",
  "s4c":"Molecular formula = ({e}) × {n} = {f}"
 },
 es:{
  "sw.glucose":"La glucosa es el azúcar de las bebidas energéticas.","sw.water":"El agua: ¿de qué está hecha?","sw.rust":"Se forma óxido en una verja de hierro.","sw.soda":"El bicarbonato hace que los pasteles suban.","sw.lab":"Un laboratorio mide qué parte de la masa aporta cada elemento: {list}.","sw.labO":"Un laboratorio mide qué parte de la masa aporta cada elemento: {list}, y el oxígeno es el resto, {o}%.","sw.idea":"La <b>fórmula empírica</b> es la receta de átomos más simple en números enteros, como \"2 de estos por cada 1 de aquellos\". Truco: imagina 100 g de la sustancia, así cada % se convierte en gramos.","sw.moles":"Cuenta los átomos en moles (un mol es un paquete grande y fijo de átomos): gramos ÷ la masa de un mol. {calc}.","sw.one":"Solo hay un elemento, así que la fórmula es simplemente <b>{f}</b>.","sw.div":"Divide cada uno entre el menor ({mn}): {ratio}.","sw.mult":"No todos son enteros, así que multiplica por {k}: {ints}.","sw.formula":"La fórmula es <b>{f}</b>.","sw.notclose":"Estos números no se acercan a enteros, ni siquiera multiplicando por 6, así que lo más cercano que puede dar la pizarra es {f}. Unos datos reales no saldrían así: revisa los porcentajes.","sw.over":"Cuidado: los porcentajes suman {sum}%, más del 100%. Eso es imposible en una muestra real.","sw.try":"Pruébalo: cambia un porcentaje y mira cómo cambia el dibujo de átomos bajo \"razón entera más simple\".",
  "gb.e1":"Pureza de una mezcla: % de un compuesto = su masa ÷ masa de toda la muestra × 100. Su masa se halla a partir de un producto que solo él forma (por ejemplo, el CO₂ que libera la caliza al calentarla).",
  "gb.eq":"Al calentar {m} g de caliza impura se obtienen {c} g de CO₂ ({f}; las impurezas no dan gas). ¿Qué porcentaje de la muestra es carbonato de calcio?",
  "gb.es1":"moles de CO₂ = {c} ÷ 44 = {n} mol",
  "gb.es2":"1 mol de CO₂ viene de 1 mol de {f}: masa = {n} × 100 = {g} g",
  "name":"Composición porcentual y fórmula empírica",
  "fsub":"% en masa en 100 g → moles de cada elemento → dividir entre el menor → razón de números enteros (oxígeno = el resto)",
  "idea":"La fórmula empírica es la razón más simple de átomos en números enteros. Toma 100 g, así cada % son gramos; divide entre la masa atómica para obtener moles; divide entre el menor número de moles.",
  "p.e1":"elemento 1","p.p1":"elemento 1 en masa","p.e2":"elemento 2","p.p2":"elemento 2 en masa","p.e3":"elemento 3","p.p3":"elemento 3 en masa",
  "ex.glucose":"🍬 Glucosa (bebida energética)","ex.water":"💧 Agua","ex.rust":"🚪 Óxido en una reja de hierro","ex.soda":"🧁 Bicarbonato de sodio",
  "el.C":"carbono","el.H":"hidrógeno","el.N":"nitrógeno","el.Na":"sodio","el.Fe":"hierro","el.Mg":"magnesio","el.Ca":"calcio","el.S":"azufre","el.O":"oxígeno",
  "u.mol":"mol","u.n":"moles","v.mass":"masa en 100 g","v.mol":"moles","v.ratio":"÷ el menor","v.k":"multiplicador","v.emp":"fórmula empírica","v.E":"masa de la fórmula empírica",
  "t1":"En 100 g hay {m}. Al dividir cada uno entre su masa atómica se obtienen moles: {n}.",
  "t2":"Divide entre el menor ({mn} mol): {ra}. Multiplica por {k} para tener enteros: {f}.",
  "t2x":"Divide entre el menor ({mn} mol): {ra}. No se acercan a enteros ni con × 6, así que la razón más cercana es {f}; revisa los datos ({k}).",
  "t2o":"Cuidado: los porcentajes suman {s} %, más de 100 %.",
  "t3":"Pregunta: la masa de la fórmula empírica es {E} g/mol. Si la masa molar real fuera {E3} g/mol, ¿cuál sería la fórmula molecular?",
  "t4.glucose":"La glucosa de bebidas y sueros es C₆H₁₂O₆ (180 g/mol): seis veces CH₂O. Muchos azúcares tienen el mismo 40 % de carbono.",
  "t4.water":"Los átomos de hidrógeno son tan ligeros que 2 de ellos son solo el 11 % de la masa del agua, aunque sean 2 de cada 3 átomos.",
  "t4.rust":"Óxido de hierro(Ⅲ): la razón 1 : 1.5 se duplica a 2 : 3. Una razón que termina en .5 siempre pide × 2.",
  "t4.soda":"El bicarbonato de sodio (hidrogenocarbonato de sodio) hace subir los pasteles y sirve de antiácido. Su fórmula tiene cuatro elementos.",
  "c.mass":"gramos en 100 g","c.mol":"moles","c.atoms":"razón entera más simple","c.emp":"fórmula empírica",
  "q1":"En la pizarra: un compuesto contiene {m} en masa (el resto, si lo hay, es oxígeno). Halla su fórmula empírica.",
  "s1a":"Moles en 100 g: {n}",
  "s1b":"Divide entre el menor ({mn}): {ra}",
  "s1c":"Multiplica por {k} para tener enteros: {f}",
  "a1":"Fórmula empírica: {f}",
  "q2":"¿Cuál es el porcentaje en masa de {e} en {f}?",
  "s2a":"Masa molar de {f} = {M} g/mol",
  "q3":"Un compuesto tiene {a} % de {A} y {b} % de {B} en masa. Halla su fórmula empírica.",
  "q4":"Un compuesto tiene la fórmula empírica {e} y una masa molar de {M} g/mol. Halla su fórmula molecular.",
  "s4a":"Masa de la fórmula empírica {e} = {E} g/mol",
  "s4c":"Fórmula molecular = ({e}) × {n} = {f}"
 },
 hi:{
  "sw.glucose":"ग्लूकोज़ एनर्जी ड्रिंक में मिलने वाली शक्कर है।","sw.water":"पानी: यह किससे बना है?","sw.rust":"लोहे के गेट पर जंग लगती है।","sw.soda":"खाने का सोडा केक को फुलाता है।","sw.lab":"एक प्रयोगशाला मापती है कि कुल द्रव्यमान में हर तत्व का कितना हिस्सा है: {list}।","sw.labO":"एक प्रयोगशाला मापती है कि कुल द्रव्यमान में हर तत्व का कितना हिस्सा है: {list}, और बाकी ऑक्सीजन है: {o}%।","sw.idea":"<b>मूलानुपाती सूत्र</b> परमाणुओं की सबसे सरल पूर्ण संख्या वाली विधि है, जैसे \"उसके हर 1 के लिए इसके 2\"। तरकीब: मान लीजिए आपके पास इसका 100 g है, तो हर % ग्राम बन जाता है।","sw.moles":"परमाणुओं को मोल में गिनिए (एक मोल परमाणुओं का एक बड़ा, तय पैकेट है): ग्राम ÷ एक मोल का द्रव्यमान। {calc}।","sw.one":"यहाँ केवल एक ही तत्व है, इसलिए सूत्र बस यह है: <b>{f}</b>।","sw.div":"हर एक को सबसे छोटे से भाग दीजिए ({mn}): {ratio}।","sw.mult":"सभी पूर्ण संख्याएँ नहीं हैं, इसलिए इस संख्या से गुणा कीजिए: {k}। मिलता है: {ints}।","sw.formula":"सूत्र है: <b>{f}</b>।","sw.notclose":"ये संख्याएँ 6 से गुणा करने पर भी पूर्ण संख्याओं के पास नहीं आतीं, इसलिए बोर्ड जो सबसे पास का सूत्र दे सकता है वह है: {f}। असली आँकड़े ऐसे नहीं दिखते: प्रतिशत जाँचिए।","sw.over":"ध्यान दीजिए: प्रतिशतों का जोड़ {sum}% है, जो 100% से ज़्यादा है। असली नमूने में ऐसा होना असंभव है।","sw.try":"करके देखिए: कोई प्रतिशत बदलिए और \"सरलतम पूर्ण अनुपात\" के नीचे परमाणुओं का चित्र बदलते देखिए।",
  "gb.e1":"मिश्रण की शुद्धता: किसी यौगिक का % = उसका द्रव्यमान ÷ पूरे नमूने का द्रव्यमान × 100। यौगिक का द्रव्यमान उस उत्पाद से निकालिए जो केवल वही बनाता है (जैसे चूना पत्थर गरम करने पर निकली CO₂)।",
  "gb.eq":"{m} g अशुद्ध चूना पत्थर गरम करने पर {c} g CO₂ मिलती है ({f}; अशुद्धियाँ गैस नहीं देतीं)। नमूने का कितना प्रतिशत कैल्शियम कार्बोनेट है?",
  "gb.es1":"CO₂ के मोल = {c} ÷ 44 = {n} मोल",
  "gb.es2":"1 मोल CO₂, 1 मोल {f} से बनती है: द्रव्यमान = {n} × 100 = {g} g",
  "name":"प्रतिशत संघटन और मूलानुपाती सूत्र",
  "fsub":"100 g में द्रव्यमान % → हर तत्व के मोल → सबसे छोटे से भाग → पूर्ण संख्या अनुपात (ऑक्सीजन = शेष)",
  "idea":"मूलानुपाती सूत्र परमाणुओं का सरलतम पूर्ण संख्या अनुपात है। 100 g लें, तो हर % ग्राम बन जाता है; परमाणु द्रव्यमान से भाग देकर मोल निकालें; फिर सबसे छोटे मोल से भाग दें।",
  "p.e1":"तत्व 1","p.p1":"तत्व 1 द्रव्यमान से","p.e2":"तत्व 2","p.p2":"तत्व 2 द्रव्यमान से","p.e3":"तत्व 3","p.p3":"तत्व 3 द्रव्यमान से",
  "ex.glucose":"🍬 ग्लूकोज़ (ऊर्जा पेय)","ex.water":"💧 पानी","ex.rust":"🚪 लोहे के गेट पर जंग","ex.soda":"🧁 खाने का सोडा",
  "el.C":"कार्बन","el.H":"हाइड्रोजन","el.N":"नाइट्रोजन","el.Na":"सोडियम","el.Fe":"लोहा","el.Mg":"मैग्नीशियम","el.Ca":"कैल्शियम","el.S":"सल्फर","el.O":"ऑक्सीजन",
  "u.mol":"मोल","u.n":"मोल","v.mass":"100 g में द्रव्यमान","v.mol":"मोल","v.ratio":"÷ सबसे छोटा","v.k":"गुणक","v.emp":"मूलानुपाती सूत्र","v.E":"मूलानुपाती सूत्र द्रव्यमान",
  "t1":"100 g में {m} है। हर एक को उसके परमाणु द्रव्यमान से भाग देने पर मोल: {n}।",
  "t2":"सबसे छोटे ({mn} मोल) से भाग दें: {ra}। पूर्ण संख्याओं के लिए {k} से गुणा करें: {f}।",
  "t2x":"सबसे छोटे ({mn} मोल) से भाग दें: {ra}। × 6 तक भी ये पूर्ण संख्याओं के पास नहीं आते, इसलिए निकटतम अनुपात {f} है; आँकड़े जाँचें ({k})।",
  "t2o":"ध्यान दें: प्रतिशतों का योग {s} % है, 100 % से अधिक।",
  "t3":"पूछिए: मूलानुपाती सूत्र द्रव्यमान {E} g/मोल है। यदि वास्तविक मोलर द्रव्यमान {E3} g/मोल हो, तो आणविक सूत्र क्या होगा?",
  "t4.glucose":"पेय और ड्रिप में ग्लूकोज़ C₆H₁₂O₆ (180 g/मोल) है: CH₂O का छह गुना। कई शर्कराओं में यही 40 % कार्बन होता है।",
  "t4.water":"हाइड्रोजन परमाणु इतने हल्के हैं कि 3 में से 2 परमाणु होकर भी वे पानी के द्रव्यमान का केवल 11 % हैं।",
  "t4.rust":"आयरन(Ⅲ) ऑक्साइड: अनुपात 1 : 1.5 को दोगुना करके 2 : 3 बनाते हैं। .5 पर खत्म होने वाला अनुपात हमेशा × 2 माँगता है।",
  "t4.soda":"खाने का सोडा (सोडियम हाइड्रोजन कार्बोनेट) केक फुलाता है और एंटासिड भी है। इसके सूत्र में चार तत्व हैं।",
  "c.mass":"100 g में ग्राम","c.mol":"मोल","c.atoms":"सरलतम पूर्ण अनुपात","c.emp":"मूलानुपाती सूत्र",
  "q1":"बोर्ड पर: एक यौगिक में द्रव्यमान से {m} है (शेष, यदि हो, ऑक्सीजन है)। इसका मूलानुपाती सूत्र ज्ञात कीजिए।",
  "s1a":"100 g में मोल: {n}",
  "s1b":"सबसे छोटे ({mn}) से भाग: {ra}",
  "s1c":"पूर्ण संख्याओं के लिए {k} से गुणा: {f}",
  "a1":"मूलानुपाती सूत्र: {f}",
  "q2":"{f} में {e} का द्रव्यमान प्रतिशत कितना है?",
  "s2a":"{f} का मोलर द्रव्यमान = {M} g/मोल",
  "q3":"एक यौगिक में द्रव्यमान से {a} % {A} और {b} % {B} है। इसका मूलानुपाती सूत्र ज्ञात कीजिए।",
  "q4":"एक यौगिक का मूलानुपाती सूत्र {e} और मोलर द्रव्यमान {M} g/मोल है। इसका आणविक सूत्र ज्ञात कीजिए।",
  "s4a":"{e} का मूलानुपाती सूत्र द्रव्यमान = {E} g/मोल",
  "s4c":"आणविक सूत्र = ({e}) × {n} = {f}"
 },
 te:{
  "sw.glucose":"గ్లూకోజ్ అంటే ఎనర్జీ డ్రింక్‌లలో ఉండే చక్కెర.","sw.water":"నీరు: ఇది దేనితో తయారైంది?","sw.rust":"ఇనుప గేటుపై తుప్పు పడుతుంది.","sw.soda":"వంట సోడా కేకులను పొంగేలా చేస్తుంది.","sw.lab":"ప్రతి మూలకం మొత్తం ద్రవ్యరాశిలో ఎంత భాగం ఉందో ఒక ప్రయోగశాల కొలుస్తుంది: {list}.","sw.labO":"ప్రతి మూలకం మొత్తం ద్రవ్యరాశిలో ఎంత భాగం ఉందో ఒక ప్రయోగశాల కొలుస్తుంది: {list}. మిగిలినది ఆక్సిజన్: {o}%.","sw.idea":"<b>అనుభావిక సూత్రం</b> అంటే పరమాణువుల అతి సరళమైన పూర్ణ సంఖ్యా వంటకం, \"ప్రతి 1 దానికి ఇవి 2\" లాగా. చిట్కా: దాని 100 g ఉందని ఊహించుకోండి, అప్పుడు ప్రతి % గ్రాములవుతుంది.","sw.moles":"పరమాణువులను మోల్‌లలో లెక్కించండి (ఒక మోల్ అంటే పరమాణువుల పెద్ద, స్థిరమైన ప్యాకెట్): గ్రాములు ÷ ఒక మోల్ ద్రవ్యరాశి. {calc}.","sw.one":"ఇక్కడ ఒకే ఒక మూలకం ఉంది, కాబట్టి సూత్రం ఇదే: <b>{f}</b>.","sw.div":"ప్రతిదాన్ని అతి చిన్న సంఖ్యతో భాగించండి ({mn}): {ratio}.","sw.mult":"అన్నీ పూర్ణ సంఖ్యలు కావు, కాబట్టి ఈ సంఖ్యతో గుణించండి: {k}. వచ్చేది: {ints}.","sw.formula":"సూత్రం: <b>{f}</b>.","sw.notclose":"ఈ సంఖ్యలు 6తో గుణించినా పూర్ణ సంఖ్యలకు దగ్గరగా రావు, కాబట్టి బోర్డు ఇవ్వగల దగ్గరి సూత్రం ఇది: {f}. నిజమైన కొలతలు ఇలా ఉండవు: శాతాలను సరిచూడండి.","sw.over":"జాగ్రత్త: శాతాల మొత్తం {sum}%, అంటే 100% కంటే ఎక్కువ. నిజమైన నమూనాలో ఇది అసాధ్యం.","sw.try":"ప్రయత్నించండి: ఒక శాతాన్ని మార్చి, \"సరళమైన పూర్ణ నిష్పత్తి\" కింద పరమాణువుల బొమ్మ మారడం చూడండి.",
  "gb.e1":"మిశ్రమ శుద్ధత: ఒక సమ్మేళనం % = దాని ద్రవ్యరాశి ÷ మొత్తం నమూనా ద్రవ్యరాశి × 100. అది మాత్రమే ఇచ్చే ఉత్పన్నం నుండి దాని ద్రవ్యరాశి కనుగొనండి (ఉదా. సున్నపురాయిని వేడి చేస్తే వచ్చే CO₂).",
  "gb.eq":"{m} g అశుద్ధ సున్నపురాయిని వేడి చేస్తే {c} g CO₂ వస్తుంది ({f}; మలినాలు వాయువు ఇవ్వవు). నమూనాలో కాల్షియం కార్బోనేట్ శాతం ఎంత?",
  "gb.es1":"CO₂ మోల్‌లు = {c} ÷ 44 = {n} మోల్",
  "gb.es2":"1 మోల్ CO₂, 1 మోల్ {f} నుండి వస్తుంది: ద్రవ్యరాశి = {n} × 100 = {g} g",
  "name":"శాతం సంఘటనం, అనుభావిక సూత్రం",
  "fsub":"100 g లో ద్రవ్యరాశి % → ప్రతి మూలకం మోల్‌లు → అతి చిన్నదానితో భాగించు → పూర్ణ సంఖ్యల నిష్పత్తి (ఆక్సిజన్ = మిగిలినది)",
  "idea":"అనుభావిక సూత్రం పరమాణువుల సరళమైన పూర్ణ సంఖ్యా నిష్పత్తి. 100 g తీసుకుంటే ప్రతి % గ్రాములవుతుంది; పరమాణు ద్రవ్యరాశితో భాగిస్తే మోల్‌లు; తర్వాత అతి చిన్న మోల్ సంఖ్యతో భాగించాలి.",
  "p.e1":"మూలకం 1","p.p1":"మూలకం 1 ద్రవ్యరాశి","p.e2":"మూలకం 2","p.p2":"మూలకం 2 ద్రవ్యరాశి","p.e3":"మూలకం 3","p.p3":"మూలకం 3 ద్రవ్యరాశి",
  "ex.glucose":"🍬 గ్లూకోజ్ (శక్తి పానీయం)","ex.water":"💧 నీరు","ex.rust":"🚪 ఇనుప గేటుపై తుప్పు","ex.soda":"🧁 వంట సోడా",
  "el.C":"కార్బన్","el.H":"హైడ్రోజన్","el.N":"నైట్రోజన్","el.Na":"సోడియం","el.Fe":"ఇనుము","el.Mg":"మెగ్నీషియం","el.Ca":"కాల్షియం","el.S":"సల్ఫర్","el.O":"ఆక్సిజన్",
  "u.mol":"మోల్","u.n":"మోల్","v.mass":"100 g లో ద్రవ్యరాశి","v.mol":"మోల్‌లు","v.ratio":"÷ అతి చిన్నది","v.k":"గుణకం","v.emp":"అనుభావిక సూత్రం","v.E":"అనుభావిక సూత్ర ద్రవ్యరాశి",
  "t1":"100 g లో {m} ఉన్నాయి. ప్రతిదాన్ని దాని పరమాణు ద్రవ్యరాశితో భాగిస్తే మోల్‌లు: {n}.",
  "t2":"అతి చిన్నదానితో ({mn} మోల్) భాగించండి: {ra}. పూర్ణ సంఖ్యల కోసం {k} తో గుణించండి: {f}.",
  "t2x":"అతి చిన్నదానితో ({mn} మోల్) భాగించండి: {ra}. × 6 వరకు కూడా ఇవి పూర్ణ సంఖ్యలకు దగ్గరగా రావు, కాబట్టి దగ్గరి నిష్పత్తి {f}; దత్తాంశం సరిచూడండి ({k}).",
  "t2o":"జాగ్రత్త: శాతాల మొత్తం {s} %, ఇది 100 % కంటే ఎక్కువ.",
  "t3":"అడగండి: అనుభావిక సూత్ర ద్రవ్యరాశి {E} g/మోల్. నిజమైన మోలార్ ద్రవ్యరాశి {E3} g/మోల్ అయితే అణు సూత్రం ఏమిటి?",
  "t4.glucose":"పానీయాలు, డ్రిప్‌లలోని గ్లూకోజ్ C₆H₁₂O₆ (180 g/మోల్): CH₂O కు ఆరు రెట్లు. చాలా చక్కెరలలో ఇదే 40 % కార్బన్ ఉంటుంది.",
  "t4.water":"హైడ్రోజన్ పరమాణువులు ఎంత తేలిక అంటే, 3 లో 2 పరమాణువులైనా నీటి ద్రవ్యరాశిలో 11 % మాత్రమే.",
  "t4.rust":"ఐరన్(Ⅲ) ఆక్సైడ్: 1 : 1.5 నిష్పత్తిని రెట్టింపు చేసి 2 : 3 చేస్తాం. .5 తో ముగిసే నిష్పత్తికి ఎప్పుడూ × 2.",
  "t4.soda":"వంట సోడా (సోడియం హైడ్రోజన్ కార్బొనేట్) కేకులను పొంగిస్తుంది, ఆమ్ల నివారిణిగా కూడా పనిచేస్తుంది. దీని సూత్రంలో నాలుగు మూలకాలు.",
  "c.mass":"100 g లో గ్రాములు","c.mol":"మోల్‌లు","c.atoms":"సరళమైన పూర్ణ నిష్పత్తి","c.emp":"అనుభావిక సూత్రం",
  "q1":"బోర్డుపై: ఒక సమ్మేళనంలో ద్రవ్యరాశి ప్రకారం {m} ఉన్నాయి (మిగిలినది ఉంటే ఆక్సిజన్). దాని అనుభావిక సూత్రం కనుగొనండి.",
  "s1a":"100 g లో మోల్‌లు: {n}",
  "s1b":"అతి చిన్నదానితో ({mn}) భాగించండి: {ra}",
  "s1c":"పూర్ణ సంఖ్యల కోసం {k} తో గుణించండి: {f}",
  "a1":"అనుభావిక సూత్రం: {f}",
  "q2":"{f} లో {e} ద్రవ్యరాశి శాతం ఎంత?",
  "s2a":"{f} మోలార్ ద్రవ్యరాశి = {M} g/మోల్",
  "q3":"ఒక సమ్మేళనంలో ద్రవ్యరాశి ప్రకారం {a} % {A}, {b} % {B} ఉన్నాయి. దాని అనుభావిక సూత్రం కనుగొనండి.",
  "q4":"ఒక సమ్మేళనం అనుభావిక సూత్రం {e}, మోలార్ ద్రవ్యరాశి {M} g/మోల్. దాని అణు సూత్రం కనుగొనండి.",
  "s4a":"{e} అనుభావిక సూత్ర ద్రవ్యరాశి = {E} g/మోల్",
  "s4c":"అణు సూత్రం = ({e}) × {n} = {f}"
 },
 ta:{
  "sw.glucose":"குளுக்கோஸ் என்பது ஆற்றல் பானங்களில் உள்ள சர்க்கரை.","sw.water":"நீர்: இது எதனால் ஆனது?","sw.rust":"இரும்புக் கதவில் துரு உண்டாகிறது.","sw.soda":"சமையல் சோடா கேக்கை உப்பச் செய்கிறது.","sw.lab":"மொத்த நிறையில் ஒவ்வொரு தனிமமும் எவ்வளவு பங்கு என்று ஓர் ஆய்வகம் அளக்கிறது: {list}.","sw.labO":"மொத்த நிறையில் ஒவ்வொரு தனிமமும் எவ்வளவு பங்கு என்று ஓர் ஆய்வகம் அளக்கிறது: {list}. மீதி ஆக்சிஜன்: {o}%.","sw.idea":"<b>எளிய விகித வாய்பாடு</b> என்பது அணுக்களின் மிக எளிய முழு எண் செய்முறை, \"அதில் 1 க்கு இதில் 2\" என்பது போல. உத்தி: அதில் 100 g இருப்பதாகக் கற்பனை செய்யுங்கள், அப்போது ஒவ்வொரு % உம் கிராம் ஆகும்.","sw.moles":"அணுக்களை மோலில் எண்ணுங்கள் (ஒரு மோல் என்பது அணுக்களின் பெரிய, நிலையான பொட்டலம்): கிராம் ÷ ஒரு மோலின் நிறை. {calc}.","sw.one":"இங்கே ஒரே ஒரு தனிமம் தான், எனவே வாய்பாடு இதுவே: <b>{f}</b>.","sw.div":"ஒவ்வொன்றையும் மிகச் சிறிய எண்ணால் வகுங்கள் ({mn}): {ratio}.","sw.mult":"எல்லாம் முழு எண்கள் அல்ல, எனவே இந்த எண்ணால் பெருக்குங்கள்: {k}. கிடைப்பது: {ints}.","sw.formula":"வாய்பாடு: <b>{f}</b>.","sw.notclose":"இந்த எண்கள் 6 ஆல் பெருக்கினாலும் முழு எண்களுக்கு அருகில் வரவில்லை, எனவே பலகை தரக்கூடிய மிக அருகிலான வாய்பாடு இது: {f}. உண்மையான தரவு இப்படி இருக்காது: சதவீதங்களைச் சரிபாருங்கள்.","sw.over":"கவனம்: சதவீதங்களின் கூட்டுத்தொகை {sum}%, அதாவது 100% ஐ விட அதிகம். உண்மையான மாதிரியில் இது சாத்தியமில்லை.","sw.try":"முயன்று பாருங்கள்: ஒரு சதவீதத்தை மாற்றி, \"எளிய முழு எண் விகிதம்\" என்பதன் கீழ் அணுப் படம் மாறுவதைப் பாருங்கள்.",
  "gb.e1":"கலவையின் தூய்மை: ஒரு சேர்மத்தின் % = அதன் நிறை ÷ முழு மாதிரியின் நிறை × 100. அது மட்டுமே தரும் விளைபொருளிலிருந்து அதன் நிறையைக் காண்க (எ.கா. சுண்ணாம்புக்கல்லைச் சூடாக்கும்போது வெளிவரும் CO₂).",
  "gb.eq":"{m} g தூய்மையற்ற சுண்ணாம்புக்கல்லைச் சூடாக்கினால் {c} g CO₂ கிடைக்கிறது ({f}; மாசுகள் வாயு தராது). மாதிரியில் கால்சியம் கார்பனேட் எத்தனை சதவீதம்?",
  "gb.es1":"CO₂ மோல்கள் = {c} ÷ 44 = {n} மோல்",
  "gb.es2":"1 மோல் CO₂, 1 மோல் {f} இலிருந்து வருகிறது: நிறை = {n} × 100 = {g} g",
  "name":"சதவீத இயைபு மற்றும் எளிய விகித வாய்பாடு",
  "fsub":"100 g இல் நிறை % → ஒவ்வொரு தனிமத்தின் மோல் → மிகச் சிறியதால் வகு → முழு எண் விகிதம் (ஆக்சிஜன் = மீதி)",
  "idea":"எளிய விகித வாய்பாடு என்பது அணுக்களின் மிக எளிய முழு எண் விகிதம். 100 g எடுத்தால் ஒவ்வொரு % உம் கிராம் ஆகும்; அணு நிறையால் வகுத்தால் மோல்; பிறகு மிகச் சிறிய மோல் எண்ணால் வகுக்கவும்.",
  "p.e1":"தனிமம் 1","p.p1":"தனிமம் 1 நிறைப்படி","p.e2":"தனிமம் 2","p.p2":"தனிமம் 2 நிறைப்படி","p.e3":"தனிமம் 3","p.p3":"தனிமம் 3 நிறைப்படி",
  "ex.glucose":"🍬 குளுக்கோஸ் (ஆற்றல் பானம்)","ex.water":"💧 நீர்","ex.rust":"🚪 இரும்பு வாயிலில் துரு","ex.soda":"🧁 சமையல் சோடா",
  "el.C":"கார்பன்","el.H":"ஹைட்ரஜன்","el.N":"நைட்ரஜன்","el.Na":"சோடியம்","el.Fe":"இரும்பு","el.Mg":"மெக்னீசியம்","el.Ca":"கால்சியம்","el.S":"கந்தகம்","el.O":"ஆக்சிஜன்",
  "u.mol":"மோல்","u.n":"மோல்","v.mass":"100 g இல் நிறை","v.mol":"மோல்","v.ratio":"÷ மிகச் சிறியது","v.k":"பெருக்கி","v.emp":"எளிய விகித வாய்பாடு","v.E":"எளிய வாய்பாட்டு நிறை",
  "t1":"100 g இல் {m} உள்ளன. ஒவ்வொன்றையும் அதன் அணு நிறையால் வகுத்தால் மோல்: {n}.",
  "t2":"மிகச் சிறியதால் ({mn} மோல்) வகுக்கவும்: {ra}. முழு எண்களுக்கு {k} ஆல் பெருக்கவும்: {f}.",
  "t2x":"மிகச் சிறியதால் ({mn} மோல்) வகுக்கவும்: {ra}. × 6 வரையிலும் இவை முழு எண்களுக்கு அருகில் வரவில்லை, எனவே அருகிலுள்ள விகிதம் {f}; தரவைச் சரிபார்க்கவும் ({k}).",
  "t2o":"கவனம்: சதவீதங்களின் கூட்டுத்தொகை {s} %, 100 % ஐ விட அதிகம்.",
  "t3":"கேளுங்கள்: எளிய வாய்பாட்டு நிறை {E} g/மோல். உண்மையான மோலார் நிறை {E3} g/மோல் என்றால் மூலக்கூறு வாய்பாடு என்ன?",
  "t4.glucose":"பானங்கள், டிரிப்பில் உள்ள குளுக்கோஸ் C₆H₁₂O₆ (180 g/மோல்): CH₂O இன் ஆறு மடங்கு. பல சர்க்கரைகளில் இதே 40 % கார்பன் உள்ளது.",
  "t4.water":"ஹைட்ரஜன் அணுக்கள் மிக இலேசானவை: 3 அணுக்களில் 2 ஆக இருந்தும் நீரின் நிறையில் 11 % மட்டுமே.",
  "t4.rust":"இரும்பு(Ⅲ) ஆக்சைடு: 1 : 1.5 விகிதத்தை இரட்டித்து 2 : 3 ஆக்குகிறோம். .5 இல் முடியும் விகிதத்துக்கு எப்போதும் × 2.",
  "t4.soda":"சமையல் சோடா (சோடியம் ஹைட்ரஜன் கார்பனேட்) கேக்கை உப்பச் செய்கிறது, அமில நீக்கியாகவும் பயன்படுகிறது. இதன் வாய்பாட்டில் நான்கு தனிமங்கள்.",
  "c.mass":"100 g இல் கிராம்","c.mol":"மோல்","c.atoms":"எளிய முழு எண் விகிதம்","c.emp":"எளிய விகித வாய்பாடு",
  "q1":"பலகையில்: ஒரு சேர்மத்தில் நிறைப்படி {m} உள்ளன (மீதி இருந்தால் ஆக்சிஜன்). அதன் எளிய விகித வாய்பாட்டைக் காண்க.",
  "s1a":"100 g இல் மோல்: {n}",
  "s1b":"மிகச் சிறியதால் ({mn}) வகுக்க: {ra}",
  "s1c":"முழு எண்களுக்கு {k} ஆல் பெருக்க: {f}",
  "a1":"எளிய விகித வாய்பாடு: {f}",
  "q2":"{f} இல் {e} இன் நிறை சதவீதம் என்ன?",
  "s2a":"{f} இன் மோலார் நிறை = {M} g/மோல்",
  "q3":"ஒரு சேர்மத்தில் நிறைப்படி {a} % {A}, {b} % {B} உள்ளன. அதன் எளிய விகித வாய்பாட்டைக் காண்க.",
  "q4":"ஒரு சேர்மத்தின் எளிய விகித வாய்பாடு {e}, மோலார் நிறை {M} g/மோல். அதன் மூலக்கூறு வாய்பாட்டைக் காண்க.",
  "s4a":"{e} இன் எளிய வாய்பாட்டு நிறை = {E} g/மோல்",
  "s4c":"மூலக்கூறு வாய்பாடு = ({e}) × {n} = {f}"
 },
 kn:{
  "sw.glucose":"ಗ್ಲೂಕೋಸ್ ಎಂದರೆ ಎನರ್ಜಿ ಡ್ರಿಂಕ್‌ಗಳಲ್ಲಿರುವ ಸಕ್ಕರೆ.","sw.water":"ನೀರು: ಇದು ಯಾವುದರಿಂದ ಆಗಿದೆ?","sw.rust":"ಕಬ್ಬಿಣದ ಗೇಟಿನ ಮೇಲೆ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ.","sw.soda":"ಅಡುಗೆ ಸೋಡಾ ಕೇಕನ್ನು ಉಬ್ಬುವಂತೆ ಮಾಡುತ್ತದೆ.","sw.lab":"ಒಟ್ಟು ರಾಶಿಯಲ್ಲಿ ಪ್ರತಿ ಧಾತುವಿನ ಪಾಲು ಎಷ್ಟು ಎಂದು ಒಂದು ಪ್ರಯೋಗಾಲಯ ಅಳೆಯುತ್ತದೆ: {list}.","sw.labO":"ಒಟ್ಟು ರಾಶಿಯಲ್ಲಿ ಪ್ರತಿ ಧಾತುವಿನ ಪಾಲು ಎಷ್ಟು ಎಂದು ಒಂದು ಪ್ರಯೋಗಾಲಯ ಅಳೆಯುತ್ತದೆ: {list}. ಉಳಿದದ್ದು ಆಮ್ಲಜನಕ: {o}%.","sw.idea":"<b>ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ</b> ಎಂದರೆ ಪರಮಾಣುಗಳ ಅತ್ಯಂತ ಸರಳ ಪೂರ್ಣಾಂಕ ಪಾಕವಿಧಾನ, \"ಅದರ ಪ್ರತಿ 1 ಕ್ಕೆ ಇವು 2\" ಎಂಬಂತೆ. ಉಪಾಯ: ಅದರ 100 g ಇದೆ ಎಂದು ಕಲ್ಪಿಸಿಕೊಳ್ಳಿ, ಆಗ ಪ್ರತಿ % ಗ್ರಾಂ ಆಗುತ್ತದೆ.","sw.moles":"ಪರಮಾಣುಗಳನ್ನು ಮೋಲ್‌ಗಳಲ್ಲಿ ಎಣಿಸಿ (ಒಂದು ಮೋಲ್ ಎಂದರೆ ಪರಮಾಣುಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ): ಗ್ರಾಂ ÷ ಒಂದು ಮೋಲ್‌ನ ರಾಶಿ. {calc}.","sw.one":"ಇಲ್ಲಿ ಒಂದೇ ಒಂದು ಧಾತು ಇದೆ, ಆದ್ದರಿಂದ ಸೂತ್ರ ಇದೇ: <b>{f}</b>.","sw.div":"ಪ್ರತಿಯೊಂದನ್ನು ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ ({mn}): {ratio}.","sw.mult":"ಎಲ್ಲವೂ ಪೂರ್ಣಾಂಕಗಳಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿ: {k}. ಸಿಗುವುದು: {ints}.","sw.formula":"ಸೂತ್ರ: <b>{f}</b>.","sw.notclose":"ಈ ಸಂಖ್ಯೆಗಳು 6 ರಿಂದ ಗುಣಿಸಿದರೂ ಪೂರ್ಣಾಂಕಗಳ ಹತ್ತಿರ ಬರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಫಲಕ ಕೊಡಬಲ್ಲ ಅತಿ ಹತ್ತಿರದ ಸೂತ್ರ ಇದು: {f}. ನಿಜವಾದ ದತ್ತಾಂಶ ಹೀಗೆ ಇರುವುದಿಲ್ಲ: ಶೇಕಡಾಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.","sw.over":"ಎಚ್ಚರ: ಶೇಕಡಾಗಳ ಮೊತ್ತ {sum}%, ಅಂದರೆ 100% ಕ್ಕಿಂತ ಹೆಚ್ಚು. ನಿಜವಾದ ಮಾದರಿಯಲ್ಲಿ ಇದು ಅಸಾಧ್ಯ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಶೇಕಡಾವನ್ನು ಬದಲಾಯಿಸಿ, \"ಸರಳ ಪೂರ್ಣಾಂಕ ಅನುಪಾತ\" ಕೆಳಗಿನ ಪರಮಾಣು ಚಿತ್ರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.e1":"ಮಿಶ್ರಣದ ಶುದ್ಧತೆ: ಸಂಯುಕ್ತದ % = ಅದರ ದ್ರವ್ಯರಾಶಿ ÷ ಇಡೀ ಮಾದರಿಯ ದ್ರವ್ಯರಾಶಿ × 100. ಅದು ಮಾತ್ರ ನೀಡುವ ಉತ್ಪನ್ನದಿಂದ ಅದರ ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ (ಉದಾ. ಸುಣ್ಣದಕಲ್ಲು ಕಾಯಿಸಿದಾಗ ಬರುವ CO₂).",
  "gb.eq":"{m} g ಅಶುದ್ಧ ಸುಣ್ಣದಕಲ್ಲು ಕಾಯಿಸಿದಾಗ {c} g CO₂ ಸಿಗುತ್ತದೆ ({f}; ಕಲ್ಮಶಗಳು ಅನಿಲ ನೀಡುವುದಿಲ್ಲ). ಮಾದರಿಯ ಎಷ್ಟು ಶೇಕಡಾ ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್?",
  "gb.es1":"CO₂ ಮೋಲ್‌ಗಳು = {c} ÷ 44 = {n} ಮೋಲ್",
  "gb.es2":"1 ಮೋಲ್ CO₂, 1 ಮೋಲ್ {f} ನಿಂದ ಬರುತ್ತದೆ: ದ್ರವ್ಯರಾಶಿ = {n} × 100 = {g} g",
  "name":"ಶೇಕಡಾ ಸಂಯೋಜನೆ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ",
  "fsub":"100 g ನಲ್ಲಿ ರಾಶಿ % → ಪ್ರತಿ ಧಾತುವಿನ ಮೋಲ್ → ಅತಿ ಚಿಕ್ಕದರಿಂದ ಭಾಗಿಸು → ಪೂರ್ಣಾಂಕ ಅನುಪಾತ (ಆಮ್ಲಜನಕ = ಉಳಿದದ್ದು)",
  "idea":"ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಎಂದರೆ ಪರಮಾಣುಗಳ ಅತ್ಯಂತ ಸರಳ ಪೂರ್ಣಾಂಕ ಅನುಪಾತ. 100 g ತೆಗೆದುಕೊಂಡರೆ ಪ್ರತಿ % ಗ್ರಾಂ ಆಗುತ್ತದೆ; ಪರಮಾಣು ರಾಶಿಯಿಂದ ಭಾಗಿಸಿದರೆ ಮೋಲ್; ನಂತರ ಅತಿ ಚಿಕ್ಕ ಮೋಲ್ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.",
  "p.e1":"ಧಾತು 1","p.p1":"ಧಾತು 1 ರಾಶಿಯಲ್ಲಿ","p.e2":"ಧಾತು 2","p.p2":"ಧಾತು 2 ರಾಶಿಯಲ್ಲಿ","p.e3":"ಧಾತು 3","p.p3":"ಧಾತು 3 ರಾಶಿಯಲ್ಲಿ",
  "ex.glucose":"🍬 ಗ್ಲೂಕೋಸ್ (ಶಕ್ತಿ ಪಾನೀಯ)","ex.water":"💧 ನೀರು","ex.rust":"🚪 ಕಬ್ಬಿಣದ ಗೇಟಿನ ತುಕ್ಕು","ex.soda":"🧁 ಅಡುಗೆ ಸೋಡಾ",
  "el.C":"ಇಂಗಾಲ","el.H":"ಹೈಡ್ರೋಜನ್","el.N":"ಸಾರಜನಕ","el.Na":"ಸೋಡಿಯಂ","el.Fe":"ಕಬ್ಬಿಣ","el.Mg":"ಮೆಗ್ನೀಸಿಯಂ","el.Ca":"ಕ್ಯಾಲ್ಸಿಯಂ","el.S":"ಗಂಧಕ","el.O":"ಆಮ್ಲಜನಕ",
  "u.mol":"ಮೋಲ್","u.n":"ಮೋಲ್","v.mass":"100 g ನಲ್ಲಿ ರಾಶಿ","v.mol":"ಮೋಲ್","v.ratio":"÷ ಅತಿ ಚಿಕ್ಕದು","v.k":"ಗುಣಕ","v.emp":"ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ","v.E":"ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ರಾಶಿ",
  "t1":"100 g ನಲ್ಲಿ {m} ಇವೆ. ಪ್ರತಿಯೊಂದನ್ನು ಅದರ ಪರಮಾಣು ರಾಶಿಯಿಂದ ಭಾಗಿಸಿದರೆ ಮೋಲ್: {n}.",
  "t2":"ಅತಿ ಚಿಕ್ಕದರಿಂದ ({mn} ಮೋಲ್) ಭಾಗಿಸಿ: {ra}. ಪೂರ್ಣಾಂಕಗಳಿಗಾಗಿ {k} ರಿಂದ ಗುಣಿಸಿ: {f}.",
  "t2x":"ಅತಿ ಚಿಕ್ಕದರಿಂದ ({mn} ಮೋಲ್) ಭಾಗಿಸಿ: {ra}. × 6 ವರೆಗೂ ಇವು ಪೂರ್ಣಾಂಕಗಳ ಹತ್ತಿರ ಬರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಹತ್ತಿರದ ಅನುಪಾತ {f}; ದತ್ತಾಂಶ ಪರಿಶೀಲಿಸಿ ({k}).",
  "t2o":"ಎಚ್ಚರ: ಶೇಕಡಾಗಳ ಮೊತ್ತ {s} %, 100 % ಕ್ಕಿಂತ ಹೆಚ್ಚು.",
  "t3":"ಕೇಳಿ: ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ರಾಶಿ {E} g/ಮೋಲ್. ನಿಜವಾದ ಮೋಲಾರ್ ರಾಶಿ {E3} g/ಮೋಲ್ ಆಗಿದ್ದರೆ ಅಣು ಸೂತ್ರ ಯಾವುದು?",
  "t4.glucose":"ಪಾನೀಯ ಮತ್ತು ಡ್ರಿಪ್‌ನ ಗ್ಲೂಕೋಸ್ C₆H₁₂O₆ (180 g/ಮೋಲ್): CH₂O ನ ಆರು ಪಟ್ಟು. ಅನೇಕ ಸಕ್ಕರೆಗಳಲ್ಲಿ ಇದೇ 40 % ಇಂಗಾಲ ಇದೆ.",
  "t4.water":"ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳು ತುಂಬಾ ಹಗುರ: 3 ರಲ್ಲಿ 2 ಪರಮಾಣುಗಳಾಗಿದ್ದರೂ ನೀರಿನ ರಾಶಿಯ 11 % ಮಾತ್ರ.",
  "t4.rust":"ಕಬ್ಬಿಣ(Ⅲ) ಆಕ್ಸೈಡ್: 1 : 1.5 ಅನುಪಾತವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ 2 : 3. .5 ರಲ್ಲಿ ಮುಗಿಯುವ ಅನುಪಾತಕ್ಕೆ ಯಾವಾಗಲೂ × 2.",
  "t4.soda":"ಅಡುಗೆ ಸೋಡಾ (ಸೋಡಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್) ಕೇಕ್ ಉಬ್ಬಿಸುತ್ತದೆ, ಆಮ್ಲಶಾಮಕವೂ ಹೌದು. ಇದರ ಸೂತ್ರದಲ್ಲಿ ನಾಲ್ಕು ಧಾತುಗಳು.",
  "c.mass":"100 g ನಲ್ಲಿ ಗ್ರಾಂ","c.mol":"ಮೋಲ್","c.atoms":"ಸರಳ ಪೂರ್ಣಾಂಕ ಅನುಪಾತ","c.emp":"ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸಂಯುಕ್ತದಲ್ಲಿ ರಾಶಿಯ ಪ್ರಕಾರ {m} ಇವೆ (ಉಳಿದದ್ದು ಇದ್ದರೆ ಆಮ್ಲಜನಕ). ಅದರ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"100 g ನಲ್ಲಿ ಮೋಲ್: {n}",
  "s1b":"ಅತಿ ಚಿಕ್ಕದರಿಂದ ({mn}) ಭಾಗಿಸಿ: {ra}",
  "s1c":"ಪೂರ್ಣಾಂಕಗಳಿಗಾಗಿ {k} ರಿಂದ ಗುಣಿಸಿ: {f}",
  "a1":"ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ: {f}",
  "q2":"{f} ನಲ್ಲಿ {e} ನ ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು?",
  "s2a":"{f} ನ ಮೋಲಾರ್ ರಾಶಿ = {M} g/ಮೋಲ್",
  "q3":"ಒಂದು ಸಂಯುಕ್ತದಲ್ಲಿ ರಾಶಿಯ ಪ್ರಕಾರ {a} % {A} ಮತ್ತು {b} % {B} ಇವೆ. ಅದರ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಸಂಯುಕ್ತದ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ {e}, ಮೋಲಾರ್ ರಾಶಿ {M} g/ಮೋಲ್. ಅದರ ಅಣು ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"{e} ನ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ರಾಶಿ = {E} g/ಮೋಲ್",
  "s4c":"ಅಣು ಸೂತ್ರ = ({e}) × {n} = {f}"
 }
},
kw:{
  en:{law:["empirical formula","empirical","percentage composition","percent composition","percent by mass","% by mass","simplest ratio","simplest formula","molecular formula"],
    ex:{glucose:["glucose","energy drink","dextrose"],water:["water is","water:","water has","water contains"],rust:["rust","iron oxide","iron gate"],soda:["baking soda","sodium bicarbonate","bicarbonate","sodium hydrogen carbonate"]},
    param:{p1:["percentage"]},
    eC:["carbon"],eH:["hydrogen"],eN:["nitrogen"],eNa:["sodium"],eFe:["iron"],eMg:["magnesium"],eCa:["calcium"],eS:["sulphur","sulfur"],eO:["oxygen"],rb:[]},
  es:{law:["fórmula empírica","empírica","composición porcentual","porcentaje en masa","razón más simple","fórmula molecular"],
    ex:{glucose:["glucosa","bebida energética","dextrosa"],water:["el agua tiene","agua:","el agua contiene"],rust:["herrumbre","óxido de hierro","reja de hierro"],soda:["bicarbonato","bicarbonato de sodio"]},
    param:{p1:["porcentaje"]},
    eC:["carbono"],eH:["hidrógeno","hidrogeno"],eN:["nitrógeno"],eNa:["sodio"],eFe:["hierro"],eMg:["magnesio"],eCa:["calcio"],eS:["azufre"],eO:["oxígeno","oxigeno"],rb:["empírica"]},
  hi:{law:["मूलानुपाती","प्रतिशत संघटन","द्रव्यमान प्रतिशत","सरलतम अनुपात","आणविक सूत्र"],
    ex:{glucose:["ग्लूकोज़","ग्लूकोज","ऊर्जा पेय"],water:["पानी में हाइड्रोजन","जल में हाइड्रोजन"],rust:["जंग","आयरन ऑक्साइड"],soda:["खाने का सोडा","बेकिंग सोडा","सोडियम बाइकार्बोनेट"]},
    param:{p1:["प्रतिशत"]},
    eC:["कार्बन"],eH:["हाइड्रोजन"],eN:["नाइट्रोजन"],eNa:["सोडियम"],eFe:["लोहा","लोहे","आयरन"],eMg:["मैग्नीशियम"],eCa:["कैल्शियम"],eS:["सल्फर","गंधक"],eO:["ऑक्सीजन"],rb:["मूलानुपाती","प्रतिशत संघटन"]},
  te:{law:["అనుభావిక సూత్ర","శాతం సంఘటన","ద్రవ్యరాశి శాతం","సరళ నిష్పత్తి","అణు సూత్రం"],
    ex:{glucose:["గ్లూకోజ్","శక్తి పానీయ"],water:["నీటిలో హైడ్రోజన్"],rust:["తుప్పు","ఐరన్ ఆక్సైడ్"],soda:["వంట సోడా","బేకింగ్ సోడా","సోడియం బైకార్బొనేట్"]},
    param:{p1:["శాతం"]},
    eC:["కార్బన్"],eH:["హైడ్రోజన్"],eN:["నైట్రోజన్"],eNa:["సోడియం"],eFe:["ఇనుము","ఇనుప","ఐరన్"],eMg:["మెగ్నీషియం"],eCa:["కాల్షియం"],eS:["సల్ఫర్","గంధకం"],eO:["ఆక్సిజన్"],rb:["అనుభావిక","శాతం సంఘటన"]},
  ta:{law:["எளிய விகித வாய்பாடு","சதவீத இயைபு","நிறை சதவீதம்","மூலக்கூறு வாய்பாடு"],
    ex:{glucose:["குளுக்கோஸ்","ஆற்றல் பானம்"],water:["நீரில் ஹைட்ரஜன்"],rust:["துரு","இரும்பு ஆக்சைடு"],soda:["சமையல் சோடா","பேக்கிங் சோடா","சோடியம் பைகார்பனேட்"]},
    param:{p1:["சதவீதம்"]},
    eC:["கார்பன்"],eH:["ஹைட்ரஜன்"],eN:["நைட்ரஜன்"],eNa:["சோடியம்"],eFe:["இரும்பு"],eMg:["மெக்னீசியம்"],eCa:["கால்சியம்"],eS:["கந்தகம்","சல்பர்"],eO:["ஆக்சிஜன்"],rb:["எளிய விகித","சதவீத இயைபு"]},
  kn:{law:["ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ","ಶೇಕಡಾ ಸಂಯೋಜನೆ","ರಾಶಿ ಶೇಕಡಾ","ಅಣು ಸೂತ್ರ"],
    ex:{glucose:["ಗ್ಲೂಕೋಸ್","ಶಕ್ತಿ ಪಾನೀಯ"],water:["ನೀರಿನಲ್ಲಿ ಹೈಡ್ರೋಜನ್"],rust:["ತುಕ್ಕು","ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್"],soda:["ಅಡುಗೆ ಸೋಡಾ","ಬೇಕಿಂಗ್ ಸೋಡಾ","ಸೋಡಿಯಂ ಬೈಕಾರ್ಬೊನೇಟ್"]},
    param:{p1:["ಶೇಕಡಾ"]},
    eC:["ಇಂಗಾಲ","ಕಾರ್ಬನ್"],eH:["ಹೈಡ್ರೋಜನ್","ಜಲಜನಕ"],eN:["ಸಾರಜನಕ","ನೈಟ್ರೋಜನ್"],eNa:["ಸೋಡಿಯಂ"],eFe:["ಕಬ್ಬಿಣ"],eMg:["ಮೆಗ್ನೀಸಿಯಂ"],eCa:["ಕ್ಯಾಲ್ಸಿಯಂ"],eS:["ಗಂಧಕ"],eO:["ಆಮ್ಲಜನಕ","ಆಕ್ಸಿಜನ್"],rb:["ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ","ಶೇಕಡಾ ಸಂಯೋಜನೆ"]}
}
});
})(window.TB);
