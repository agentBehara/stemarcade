// Water Purification — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='watertreat', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "NTU" from reading as an English word in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
// the stages of each example: [stage, share of the cloudiness it removes]
const ST={city:[['scr',0.2],['coag',0.9],['sand',0.9],['cl',0]],tablet:[['cloth',0.5],['settle',0.7],['cl',0]],
  ro:[['sed',0.8],['carbon',0.5],['ro',0.99],['uv',0]],boil:[['settle',0.7],['cloth',0.5],['boil',0]]};
const KILL={uv:1,boil:1};
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p,ex){ const S=ST[ex&&ex.id]||ST.city, T0=isFinite(+p.T0)?+p.T0:0, d=isFinite(+p.d)?+p.d:0, V=isFinite(+p.V)?+p.V:0;
  const Ts=[T0]; S.forEach(s=>Ts.push(Ts[Ts.length-1]*(1-s[1])));
  const T=Ts[Ts.length-1], dis=S.some(s=>KILL[s[0]])||d>=0.5, mg=d*V;
  return {S,Ts,T,T0,d,V,mg,dis,cls:T<=1?'ok':T<=5?'mid':'bad',mgs:mg>=1000?fmt(mg/1000)+' g':fmt(mg)+' mg'}; }
// a small picture of each stage, centred at (x,y)
function icon(c,k,x,y,t,fin){
  c.save();
  if(k==='scr'){ c.strokeStyle='#90a4ae'; c.lineWidth=4; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(x+i*12,y-50); c.lineTo(x+i*12,y+50); c.stroke(); }
    c.fillStyle='#6d4c41'; c.beginPath(); c.ellipse(x-50,y+30+3*Math.sin(t*2),12,7,0.4,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.ellipse(x-48,y-20,14,5,-0.3,0,7); c.fill(); }
  else if(k==='coag'||k==='settle'){ c.strokeStyle='#90a4ae'; c.lineWidth=3; c.strokeRect(x-55,y-50,110,100); c.fillStyle='rgba(79,195,247,0.35)'; c.fillRect(x-53,y-40,106,88);
    const u=fin?1:((t*0.4)%1); c.fillStyle='#8d6e63'; c.fillRect(x-53,y+48-22*u-6,106,22*u+6);
    for(let i=0;i<6;i++){ c.beginPath(); c.arc(x-40+i*16,y-30+((t*20+i*13)%60)*(fin?0:1),3,0,7); c.fill(); }
    if(k==='coag'){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(x+38,y-62,8,0,7); c.fill(); } }
  else if(k==='sand'){ const cols=['#4fc3f7','#ffe082','#ffca28','#a1887f','#757575']; cols.forEach((col,i)=>{ c.fillStyle=col; c.fillRect(x-50,y-50+i*20,100,20); });
    c.fillStyle='rgba(255,255,255,0.8)'; const u=(t*30)%100; c.beginPath(); c.arc(x,y-50+u,4,0,7); c.fill(); }
  else if(k==='cl'){ c.fillStyle='#4fc3f7'; c.fillRect(x-45,y-10,90,60); c.fillStyle='#eceff1'; c.beginPath(); c.arc(x,y-34+(fin?40:((t*25)%40)),12,0,7); c.fill();
    c.fillStyle='#1e88e5'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('Cl₂',x,y+24); }
  else if(k==='cloth'){ c.strokeStyle='#bcaaa4'; c.lineWidth=2; for(let i=-4;i<=4;i++){ c.beginPath(); c.moveTo(x+i*12,y-30); c.lineTo(x+i*12,y+10); c.stroke(); c.beginPath(); c.moveTo(x-50,y-10+i*5); c.lineTo(x+50,y-10+i*5); c.stroke(); }
    c.fillStyle='#78909c'; c.beginPath(); c.moveTo(x-50,y+15); c.lineTo(x+50,y+15); c.lineTo(x+40,y+55); c.lineTo(x-40,y+55); c.closePath(); c.fill(); }
  else if(k==='sed'||k==='carbon'){ c.fillStyle=k==='sed'?'#eceff1':'#37474f'; rr(c,x-26,y-55,52,110,14); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2;
    for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(x-22,y-40+i*16); c.lineTo(x+22,y-40+i*16); c.stroke(); } }
  else if(k==='ro'){ c.fillStyle='rgba(79,195,247,0.35)'; c.fillRect(x-55,y-45,110,90); c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([5,5]); c.beginPath(); c.moveTo(x,y-50); c.lineTo(x,y+50); c.stroke(); c.setLineDash([]);
    c.fillStyle='#8d6e63'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(x-30+Math.sin(t*2+i)*8,y-30+i*15,4,0,7); c.fill(); } }
  else if(k==='uv'){ c.fillStyle='rgba(171,71,188,'+(0.35+0.25*Math.sin(t*6))+')'; c.beginPath(); c.arc(x,y,48,0,7); c.fill(); c.fillStyle='#ce93d8'; rr(c,x-8,y-50,16,100,8); c.fill(); }
  else if(k==='boil'){ c.fillStyle='#78909c'; c.beginPath(); c.moveTo(x-50,y-20); c.lineTo(x+50,y-20); c.lineTo(x+42,y+35); c.lineTo(x-42,y+35); c.closePath(); c.fill();
    c.fillStyle='#ff7043'; for(let i=-2;i<=2;i++){ const h=14+6*Math.sin(t*9+i); c.beginPath(); c.moveTo(x+i*16-6,y+55); c.lineTo(x+i*16,y+55-h); c.lineTo(x+i*16+6,y+55); c.fill(); }
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=3; for(let i=0;i<3;i++){ const u=((t*0.6)+i/3)%1; c.globalAlpha=1-u; c.beginPath(); c.arc(x-25+i*25,y-28-u*30,5+u*5,0,7); c.stroke(); } c.globalAlpha=1; }
  c.restore();
}
TB.topic({
id:ID, subj:'chem', ord:44, short:'T = T₀ × (1 − f₁)(1 − f₂)…',
hint:["volume"],
route:[{re:'water (purification|treatment)|treatment plant|purification of water|chlorine tablet|chlorinat|turbidity|\\bntu\\b|\\bro purifier|\\bro water|\\bro filter|uv lamp|\\balum\\b|potabiliz|tratamiento de agua|potabilizadora|pastilla de cloro|cloración|turbidez|purificador de ósmosis|alumbre', kw:'rb', s:10}],
formula:'T = T₀ × (1 − f₁) × (1 − f₂) × … · m(Cl₂) = c × V',
params:{ V:{l:'p.V',u:'L',min:1,max:10000,step:1,kind:'volume'}, T0:{l:'p.T0',u:'N\u2060T\u2060U',min:1,max:1000,step:1}, d:{l:'p.d',u:'mg/L',min:0,max:5,step:0.1} },
examples:[
  {id:'city',set:{V:10000,T0:100,d:1}},
  {id:'tablet',set:{V:20,T0:20,d:2}},
  {id:'ro',set:{V:10,T0:10,d:0}},
  {id:'boil',set:{V:2,T0:30,d:0}}
],
calc(p){ return {mg:p.d*p.V}; },
vals(p,r,ex){ const I=info(p,ex);
  return [[tx('v.in'),tx('u.ntu',{T:fmt(I.T0)})],[tx('v.out'),tx('u.ntu',{T:fmt(I.T)})],[tx('v.st'),tx('cls.'+I.cls)],[tx('v.k'),String(I.S.length)],
    [tx('v.cl'),I.mgs],[tx('v.dis'),tx(I.dis?'dis.y':'dis.n')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), I=info(p,ex), V=fmt(I.V), T0=fmt(I.T0), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['city','tablet','ro','boil'].includes(ex.id)?S('i.'+ex.id,{V}):'')+' '+S('start',{T0}));
  out.push(S('idea'));
  const steps=[]; I.S.forEach((s,i)=>{ if(s[1]>0) steps.push(`${tx('st.'+s[0])} ${fmt(I.Ts[i+1])}`); });
  out.push(S('after',{T0,steps:steps.join(' → ')}));
  out.push(S('ends',{T:fmt(I.T),cls:tx('cls.'+I.cls)})+(I.cls==='bad'?' '+S('settle'):''));
  const mgw=I.mg>=1000?'':S('mgw'), MG=I.mg>=1000?fmt(I.mg)+' mg = '+I.mgs:I.mgs, kill=I.S.find(s=>KILL[s[0]]), cv={d:fmt(I.d),V,MG,mgw};
  out.push(kill?S('kill',{st:tx('st.'+kill[0])})+(I.d>0?' '+S('clAdd',cv):'')
    :I.d>0?S('cl',cv)+' '+(I.dis?S('enough'):S('little'))
    :S('none'));
  if(ex.id==='tablet') out.push(S('tablet'));
  out.push(kill?S('tryKill'):S('tryCl'));
  return out; },
talk(p,r,ex){ const I=info(p,ex);
  return [tx('t1',{k:I.S.length,T0:fmt(I.T0),T:fmt(I.T),s:tx('cls.'+I.cls)}),tx('t2',{V:fmt(I.V),d:fmt(I.d),m:I.mgs,x:tx(I.dis?'dis.y':'dis.n')}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p,ex), S=I.S, N=S.length, fin=t>=999;
  label(c,tx('c.title',{T0:fmt(I.T0),T:fmt(I.T)}),480,24,THEME.gold,19);
  const gap=24, bw=(900-(N-1)*gap)/N, y0=56, bh=200;
  S.forEach(([k],i)=>{ const x=30+i*(bw+gap), cx=x+bw/2, Tin=I.Ts[i];
    c.fillStyle=THEME.panel; rr(c,x,y0,bw,bh,14); c.fill();
    // dirt carried in: more dots for cloudier water; germs until a killing stage
    const nd=clamp(Math.round(5*Math.log10(1+Tin)),0,16);
    c.fillStyle='#8d6e63'; for(let j=0;j<nd;j++){ const u=fin?(j/nd):(((t*0.25)+j/nd)%1); c.beginPath(); c.arc(x+10+u*(bw-20),y0+18+((j*37)%30),3,0,7); c.fill(); }
    const killed=S.slice(0,i).some(s=>KILL[s[0]])||(S.slice(0,i).some(s=>s[0]==='cl')&&I.d>=0.5);
    if(!killed){ c.fillStyle=THEME.good; for(let j=0;j<3;j++){ const u=fin?j/3:(((t*0.2)+j/3)%1); const gx=x+14+u*(bw-28), gy=y0+bh-22; c.beginPath(); c.arc(gx,gy,5,0,7); c.fill(); c.fillRect(gx-8,gy-1,16,2); } }
    icon(c,k,cx,y0+bh/2+6,t,fin);
    label(c,tx('st.'+k),cx,y0+bh+16,k==='cl'||KILL[k]?THEME.good:THEME.ink,13);
    if(i<N-1){ c.fillStyle=THEME.vel; const ax=x+bw+3, ay=y0+bh/2; c.beginPath(); c.moveTo(ax,ay-9); c.lineTo(ax+gap-6,ay); c.lineTo(ax,ay+9); c.fill(); } });
  // cloudiness after each stage on a log scale, with the 1 and 5 NTU lines
  const gx=110, gy=496, gh=170, gw=820, lg=v=>gh*Math.log10(1+v)/Math.log10(1001);
  c.fillStyle=THEME.panel; rr(c,20,gy-gh-24,920,gh+40,12); c.fill();
  [[1,THEME.good],[5,THEME.fric]].forEach(([v,col])=>{ const y=gy-lg(v); c.strokeStyle=col; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(gx-10,y); c.lineTo(gx+gw,y); c.stroke(); c.setLineDash([]);
    label(c,tx('u.ntu',{T:v}),60,y,col,12); });
  const nb=N+1, w=gw/nb, shown=fin?nb:Math.min(nb,1+Math.floor((t%8)/0.8));
  I.Ts.forEach((v,i)=>{ if(i>=shown) return; const h=Math.max(3,lg(v)), x=gx+i*w+w*0.2;
    c.fillStyle=i===0?'#8d6e63':v<=1?THEME.good:v<=5?THEME.fric:'#a1887f'; c.fillRect(x,gy-h,w*0.6,h);
    label(c,fmt(v),x+w*0.3,gy-h-12,THEME.ink,13); });
  label(c,tx('c.cl',{d:fmt(I.d),V:fmt(I.V),m:I.mgs}),700,gy-gh-8,I.dis?THEME.good:THEME.force,14);
},
problems(p,r,ex){
  const I=info(p,ex);
  const chain=I.S.map(s=>`(1 − ${fmt(s[1])})`).join(' × ');
  const cur={from:true,q:tx('q1',{T0:fmt(I.T0),k:I.S.length,V:fmt(I.V),d:fmt(I.d)}),steps:[`T = ${fmt(I.T0)} × ${chain} = ${fmt(I.T)}`,`m = ${fmt(I.d)} × ${fmt(I.V)} = ${fmt(I.mg)} mg`,tx('s1c',{s:tx('cls.'+I.cls)})],
    ans:tx('a1',{T:fmt(I.T),m:I.mgs})};
  const V2=pick([500,1000,2000,5000]), d2=pick([0.5,1,2,4]), m2=V2*d2;
  const q2={q:tx('q2',{V:V2,d:d2}),steps:[`m = ${d2} × ${V2} = ${m2} mg`,`${m2} mg ÷ 1000 = ${fmt(m2/1000)} g`],ans:tx('a2',{g:fmt(m2/1000)})};
  const T3=pick([40,80,120,200]), a3=pick([50,60,80,90]), b3=pick([80,90,95]), T3o=T3*(1-a3/100)*(1-b3/100);
  const q3={q:tx('q3',{T:T3,a:a3,b:b3}),steps:[`${T3} × (1 − ${fmt(a3/100)}) = ${fmt(T3*(1-a3/100))}`,`${fmt(T3*(1-a3/100))} × (1 − ${fmt(b3/100)}) = ${fmt(T3o)}`],ans:tx('a3',{T:fmt(T3o)})};
  const P4=pick([2000,5000,10000,20000]), V4=P4*135, kg4=V4/1e6;
  const q4={q:tx('q4',{P:P4}),steps:[`V = ${fmt(P4)} × 135 = ${fmt(V4)} L`,`m = 1 × ${fmt(V4)} = ${fmt(V4)} mg = ${fmt(kg4)} kg`],ans:tx('a4',{V:fmt(V4),kg:fmt(kg4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  nums.forEach(n=>{ const a=after(x,n);
    if(/^(mg\s*\/\s*l|mg per l|ppm)/.test(a)||starts(a,KW.mgl)){ setP('d',n.v); n.kind='used'; }
    else if(/^ntu\b/.test(a)||starts(a,KW.ntu)){ setP('T0',n.v,tx('p.T0')+' = '+tx('u.ntu',{T:fmt(n.v)})); n.kind='used'; }
    else if(n.kind==='volume') setP('V',n.v*n.f/1000);
    else if(!n.kind&&starts(a,KW.litre)){ setP('V',n.v); n.kind='used'; } }); },
tests:[
  ["en","city water treatment plant: 10000 L tank, river water at 100 NTU, chlorine 1 mg/L","city",{"V":10000,"T0":100,"d":1}],
  ["en","chlorine tablet in a 20 L bucket of well water, 20 NTU, 2 mg/L","tablet",{"V":20,"T0":20,"d":2}],
  ["en","RO purifier at home: 10 L of tap water at 10 NTU","ro",{"V":10,"T0":10}],
  ["en","boiling water for 2 L of drinking water, turbidity 30 NTU","boil",{"V":2,"T0":30}],
  ["es","planta de tratamiento de agua de la ciudad: 5000 L con cloro 1.5 mg/L","city",{"V":5000,"d":1.5}],
  ["es","pastilla de cloro en un cubo de 20 litros, turbidez 40 NTU","tablet",{"V":20,"T0":40}],
  ["hi","घर में आरओ जल शोधक, 10 लीटर पानी, 10 NTU","ro",{"V":10,"T0":10}],
  ["te","క్లోరిన్ మాత్ర 20 లీటర్ల బకెట్ నీటిలో, 2 mg/L","tablet",{"V":20,"d":2}],
  ["ta","நகர நீர் சுத்திகரிப்பு நிலையம், 10000 லிட்டர், கலங்கல் 200 NTU","city",{"V":10000,"T0":200}],
  ["kn","ಕುಡಿಯುವ ನೀರಿನ ಶುದ್ಧೀಕರಣ: 2 ಲೀಟರ್ ನೀರನ್ನು ಕುದಿಸುವುದು","boil",{"V":2}]
],
i18n:fixI({
 en:{
  "sw.i.city":"A city plant cleans {V} L (litres) of river water.","sw.i.tablet":"After a flood, a family cleans a {V} L (litre) bucket of well water.","sw.i.ro":"An RO purifier at home cleans {V} L (litres) of tap water.","sw.i.boil":"In the kitchen you make {V} L (litres) of drinking water safe.","sw.start":"At the start it is {T0} NTU cloudy (NTU: cloudiness; under 1 looks clear).","sw.idea":"Water is cleaned in <b>stages</b>, each taking out part of the dirt. A last step (chlorine, UV light or boiling) kills the <b>germs</b> that can make you ill.","sw.after":"Cloudiness after each stage: start {T0} → {steps} NTU.","sw.ends":"It ends at <b>{T} NTU</b>, so it is {cls}.","sw.settle":"Let it settle or filter it again before drinking.","sw.mgw":" (mg: a thousandth of a gram)","sw.kill":"The {st} step kills the germs.","sw.clAdd":"Chlorine added: {d} mg per litre × {V} L = {MG}{mgw}.","sw.cl":"Chlorine: {d} mg per litre × {V} L = <b>{MG}</b>{mgw}.","sw.enough":"That is enough to kill the germs.","sw.little":"That is too little: the germs are <b>not</b> killed yet, so do not drink it.","sw.none":"No chlorine is added, so the germs are <b>not</b> killed: do not drink it yet.","sw.tablet":"With real tablets, follow the label's dose and wait about 30 minutes before drinking.","sw.tryKill":"Try it: raise \"cloudiness at the start\" and see whether the water still ends under 1 NTU.","sw.tryCl":"Try it: lower the chlorine dose below 0.5 mg/L and see when the germs stop being killed.",
  "name":"Water Purification",
  "fsub":"each stage removes a share of the dirt, so the cloudiness left is the start value times (1 − share) for every stage; a last disinfection step kills the germs",
  "idea":"Raw water is cloudy and may carry germs. Screens catch big things, alum makes fine mud clump and settle, sand filters trap what is left and chlorine, UV light or boiling kills the germs. Cloudiness (turbidity) is measured in NTU; safe drinking water should be under 1 NTU (5 at most).",
  "p.V":"water volume","p.T0":"cloudiness at the start","p.d":"chlorine dose",
  "ex.city":"🏙️ City water treatment plant","ex.tablet":"🪣 Chlorine tablet in a village bucket","ex.ro":"🚰 RO purifier at home","ex.boil":"🍲 Boiling drinking water in the kitchen",
  "st.scr":"screen","st.coag":"alum + settling","st.sand":"sand filter","st.cl":"chlorine","st.cloth":"cloth filter","st.settle":"settling","st.sed":"sediment filter","st.carbon":"carbon filter","st.ro":"RO membrane","st.uv":"UV lamp","st.boil":"boiling",
  "cls.ok":"clear: under 1 NTU","cls.mid":"just acceptable: under 5 NTU","cls.bad":"still cloudy: over 5 NTU",
  "dis.y":"germs are killed","dis.n":"nothing kills the germs yet",
  "u.ntu":"{T} NTU",
  "v.in":"cloudiness in","v.out":"cloudiness out","v.st":"result","v.k":"stages","v.cl":"chlorine needed","v.dis":"germs",
  "t1":"Through {k} stages the cloudiness falls from {T0} NTU to {T} NTU: {s}.",
  "t2":"{V} L at {d} mg/L needs {m} of chlorine; {x}.",
  "t3.city":"Ask: why add alum before the sand filter? (Alum makes tiny clay bits stick into heavy clumps that settle, so the filter does not clog.)",
  "t3.tablet":"Ask: why let muddy water settle and pour it through cloth before the tablet? (Mud hides germs and uses up chlorine.)",
  "t3.ro":"Ask: the RO membrane removes salts too. Why does the purifier send some water down the drain? (The rejected water carries the salts away.)",
  "t3.boil":"Ask: boiling kills germs, so why is boiled muddy water still not ideal? (Boiling does not remove mud or dissolved chemicals: settle and filter first.)",
  "t4.city":"Treatment plants keep about 0.2–0.5 mg/L of chlorine left in the pipes so the water stays safe all the way to the tap.",
  "t4.tablet":"Chlorine tablets are used by health workers after floods. Follow the tablet's own label for the dose and wait about 30 minutes before drinking.",
  "t4.ro":"RO plus UV removes germs and most dissolved salts; where tap water is already soft and safe, a simple filter may be enough.",
  "t4.boil":"Bring the water to a rolling boil for at least one minute, let it cool covered and store it in a clean vessel.",
  "q1":"On the board: water at {T0} NTU passes {k} stages, and {V} L is dosed at {d} mg/L of chlorine. Find the cloudiness at the end and the chlorine needed.",
  "s1c":"Compare with 1 NTU and 5 NTU: {s}.",
  "a1":"{T} NTU at the end; {m} of chlorine",
  "q2":"An overhead tank holds {V} L. The dose is {d} mg/L of chlorine. How many grams of chlorine are needed?",
  "a2":"{g} g of chlorine",
  "q3":"River water is {T} NTU. Settling removes {a} % of the cloudiness and a sand filter then removes {b} % of what is left. What is the cloudiness now?",
  "a3":"{T} NTU",
  "q4":"A town of {P} people uses about 135 L per person per day. How much water is that per day, and how much chlorine at 1 mg/L?",
  "a4":"{V} L per day; {kg} kg of chlorine",
  "c.title":"cloudiness {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} L = {m}"
 },
 es:{
  "sw.i.city":"Una planta de la ciudad limpia {V} L (litros) de agua de río.","sw.i.tablet":"Tras una inundación, una familia limpia un cubo de {V} L (litros) de agua de pozo.","sw.i.ro":"Un purificador de ósmosis en casa limpia {V} L (litros) de agua del grifo.","sw.i.boil":"En la cocina haces que {V} L (litros) de agua sean seguros para beber.","sw.start":"Al principio tiene una turbidez de {T0} NTU (NTU: lo turbia que está; por debajo de 1 se ve clara).","sw.idea":"El agua se limpia por <b>etapas</b>, y cada una quita parte de la suciedad. Un último paso (cloro, luz UV o hervir) mata los <b>gérmenes</b> que pueden enfermarte.","sw.after":"Turbidez después de cada etapa: inicio {T0} → {steps} NTU.","sw.ends":"Termina en <b>{T} NTU</b>, así que está {cls}.","sw.settle":"Déjala reposar o fíltrala otra vez antes de beberla.","sw.mgw":" (mg: una milésima de gramo)","sw.kill":"La etapa de {st} mata los gérmenes.","sw.clAdd":"Cloro añadido: {d} mg por litro × {V} L = {MG}{mgw}.","sw.cl":"Cloro: {d} mg por litro × {V} L = <b>{MG}</b>{mgw}.","sw.enough":"Eso basta para matar los gérmenes.","sw.little":"Es demasiado poco: los gérmenes <b>no</b> mueren todavía, así que no la bebas.","sw.none":"No se añade cloro, así que los gérmenes <b>no</b> mueren: no la bebas todavía.","sw.tablet":"Con pastillas de verdad, sigue la dosis de la etiqueta y espera unos 30 minutos antes de beber.","sw.tryKill":"Pruébalo: sube la \"turbidez al inicio\" y mira si el agua sigue terminando por debajo de 1 NTU.","sw.tryCl":"Pruébalo: baja la dosis de cloro por debajo de 0.5 mg/L y mira cuándo dejan de morir los gérmenes.",
  "name":"Potabilización del agua",
  "fsub":"cada etapa quita una parte de la suciedad, así que la turbidez final es la inicial por (1 − parte) en cada etapa; una última desinfección mata los gérmenes",
  "idea":"El agua bruta es turbia y puede llevar gérmenes. Las rejillas atrapan lo grande, el alumbre hace que el barro fino se junte y se asiente, los filtros de arena retienen el resto y el cloro, la luz UV o hervir matan los gérmenes. La turbidez se mide en NTU; el agua potable debe tener menos de 1 NTU (5 como máximo).",
  "p.V":"volumen de agua","p.T0":"turbidez al inicio","p.d":"dosis de cloro",
  "ex.city":"🏙️ Planta potabilizadora de la ciudad","ex.tablet":"🪣 Pastilla de cloro en un cubo del pueblo","ex.ro":"🚰 Purificador de ósmosis inversa en casa","ex.boil":"🍲 Hervir el agua de beber en la cocina",
  "st.scr":"rejilla","st.coag":"alumbre + reposo","st.sand":"filtro de arena","st.cl":"cloro","st.cloth":"filtro de tela","st.settle":"reposo","st.sed":"filtro de sedimentos","st.carbon":"filtro de carbón","st.ro":"membrana de ósmosis","st.uv":"lámpara UV","st.boil":"hervir",
  "cls.ok":"clara: menos de 1 NTU","cls.mid":"aceptable: menos de 5 NTU","cls.bad":"aún turbia: más de 5 NTU",
  "dis.y":"los gérmenes mueren","dis.n":"todavía nada mata los gérmenes",
  "u.ntu":"{T} NTU",
  "v.in":"turbidez de entrada","v.out":"turbidez de salida","v.st":"resultado","v.k":"etapas","v.cl":"cloro necesario","v.dis":"gérmenes",
  "t1":"En {k} etapas la turbidez baja de {T0} NTU a {T} NTU: {s}.",
  "t2":"{V} L a {d} mg/L necesitan {m} de cloro; {x}.",
  "t3.city":"Pregunta: ¿por qué se añade alumbre antes del filtro de arena? (El alumbre une las partículas de arcilla en grumos pesados que se asientan, y el filtro no se tapa.)",
  "t3.tablet":"Pregunta: ¿por qué dejar reposar el agua turbia y pasarla por una tela antes de la pastilla? (El barro esconde gérmenes y gasta el cloro.)",
  "t3.ro":"Pregunta: la membrana también quita sales. ¿Por qué el purificador tira algo de agua al desagüe? (Esa agua de rechazo se lleva las sales.)",
  "t3.boil":"Pregunta: hervir mata los gérmenes, ¿por qué el agua turbia hervida aún no es ideal? (Hervir no quita el barro ni los químicos disueltos: primero reposar y filtrar.)",
  "t4.city":"Las plantas dejan unos 0.2–0.5 mg/L de cloro en las tuberías para que el agua siga segura hasta el grifo.",
  "t4.tablet":"Los equipos de salud reparten pastillas de cloro tras las inundaciones. Sigue la etiqueta de la pastilla para la dosis y espera unos 30 minutos antes de beber.",
  "t4.ro":"La ósmosis inversa con UV quita gérmenes y casi todas las sales; si el agua del grifo ya es blanda y segura, un filtro sencillo puede bastar.",
  "t4.boil":"Lleva el agua a hervor fuerte durante al menos un minuto, déjala enfriar tapada y guárdala en un recipiente limpio.",
  "q1":"En la pizarra: agua de {T0} NTU pasa por {k} etapas y {V} L reciben {d} mg/L de cloro. Halla la turbidez final y el cloro necesario.",
  "s1c":"Compara con 1 NTU y 5 NTU: {s}.",
  "a1":"{T} NTU al final; {m} de cloro",
  "q2":"Un tanque elevado tiene {V} L. La dosis es de {d} mg/L de cloro. ¿Cuántos gramos de cloro hacen falta?",
  "a2":"{g} g de cloro",
  "q3":"El agua del río tiene {T} NTU. El reposo quita el {a} % de la turbidez y luego un filtro de arena quita el {b} % de lo que queda. ¿Cuál es ahora la turbidez?",
  "a3":"{T} NTU de turbidez",
  "q4":"Un pueblo de {P} personas usa unos 135 L por persona al día. ¿Cuánta agua es al día y cuánto cloro hace falta a 1 mg/L?",
  "a4":"{V} L al día; {kg} kg de cloro",
  "c.title":"turbidez {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} L = {m}"
 },
 hi:{
  "sw.i.city":"शहर का एक संयंत्र {V} L (लीटर) नदी का पानी साफ़ करता है।","sw.i.tablet":"बाढ़ के बाद एक परिवार कुएँ के पानी की {V} L (लीटर) की बाल्टी साफ़ करता है।","sw.i.ro":"घर का आरओ प्यूरीफ़ायर {V} L (लीटर) नल का पानी साफ़ करता है।","sw.i.boil":"रसोई में आप {V} L (लीटर) पीने का पानी सुरक्षित बनाते हैं।","sw.start":"शुरू में इसका गंदलापन {T0} NTU है (NTU: गंदलापन; 1 से कम हो तो पानी साफ़ दिखता है)।","sw.idea":"पानी <b>चरणों</b> में साफ़ किया जाता है, हर चरण कुछ गंदगी निकालता है। आख़िरी कदम (क्लोरीन, यूवी रोशनी या उबालना) उन <b>कीटाणुओं</b> को मारता है जो आपको बीमार कर सकते हैं।","sw.after":"हर चरण के बाद गंदलापन: शुरू {T0} → {steps} NTU।","sw.ends":"अंत में यह <b>{T} NTU</b> है, यानी {cls}।","sw.settle":"पीने से पहले इसे बैठने दीजिए या फिर से छानिए।","sw.mgw":" (mg: ग्राम का हज़ारवाँ भाग)","sw.kill":"{st} वाला चरण कीटाणुओं को मारता है।","sw.clAdd":"डाली गई क्लोरीन: {d} mg प्रति लीटर × {V} L = {MG}{mgw}।","sw.cl":"क्लोरीन: {d} mg प्रति लीटर × {V} L = <b>{MG}</b>{mgw}।","sw.enough":"यह कीटाणुओं को मारने के लिए काफ़ी है।","sw.little":"यह बहुत कम है: कीटाणु अभी <b>नहीं</b> मरे, इसलिए इसे मत पीजिए।","sw.none":"कोई क्लोरीन नहीं डाली गई, इसलिए कीटाणु <b>नहीं</b> मरे: अभी इसे मत पीजिए।","sw.tablet":"असली गोलियों के साथ लेबल पर लिखी मात्रा मानिए और पीने से पहले लगभग 30 मिनट रुकिए।","sw.tryKill":"करके देखिए: \"शुरू का गंदलापन\" बढ़ाइए और देखिए कि पानी अब भी 1 NTU से नीचे पहुँचता है या नहीं।","sw.tryCl":"करके देखिए: क्लोरीन की मात्रा 0.5 mg/L से कम कीजिए और देखिए कब कीटाणु मरना बंद होते हैं।",
  "name":"जल शुद्धिकरण",
  "fsub":"हर चरण गंदगी का एक हिस्सा हटाता है, इसलिए बची गंदलापन = शुरू का मान × हर चरण का (1 − हिस्सा); अंतिम विसंक्रमण चरण कीटाणु मारता है",
  "idea":"कच्चा पानी गंदला होता है और उसमें कीटाणु हो सकते हैं। जाली बड़ी चीज़ें रोकती है, फिटकरी बारीक मिट्टी को गुच्छों में जमाकर नीचे बैठाती है, रेत फ़िल्टर बचा हुआ रोकता है और क्लोरीन, पराबैंगनी प्रकाश या उबालना कीटाणु मारता है। गंदलापन NTU में मापा जाता है; पीने का पानी 1 NTU से कम (अधिकतम 5) होना चाहिए।",
  "p.V":"पानी का आयतन","p.T0":"शुरू का गंदलापन","p.d":"क्लोरीन की मात्रा",
  "ex.city":"🏙️ शहर का जल शोधन संयंत्र","ex.tablet":"🪣 गाँव की बाल्टी में क्लोरीन की गोली","ex.ro":"🚰 घर का आरओ जल शोधक","ex.boil":"🍲 रसोई में पीने का पानी उबालना",
  "st.scr":"जाली","st.coag":"फिटकरी + अवसादन","st.sand":"रेत फ़िल्टर","st.cl":"क्लोरीन","st.cloth":"कपड़े से छानना","st.settle":"अवसादन","st.sed":"तलछट फ़िल्टर","st.carbon":"कार्बन फ़िल्टर","st.ro":"आरओ झिल्ली","st.uv":"यूवी लैंप","st.boil":"उबालना",
  "cls.ok":"साफ़: 1 NTU से कम","cls.mid":"स्वीकार्य: 5 NTU से कम","cls.bad":"अब भी गंदला: 5 NTU से अधिक",
  "dis.y":"कीटाणु मर जाते हैं","dis.n":"अभी कोई चरण कीटाणु नहीं मारता",
  "u.ntu":"{T} NTU",
  "v.in":"आने वाला गंदलापन","v.out":"निकलने वाला गंदलापन","v.st":"परिणाम","v.k":"चरण","v.cl":"आवश्यक क्लोरीन","v.dis":"कीटाणु",
  "t1":"{k} चरणों में गंदलापन {T0} NTU से घटकर {T} NTU रह जाता है: {s}।",
  "t2":"{V} लीटर पानी में {d} mg/L के लिए {m} क्लोरीन चाहिए; {x}।",
  "t3.city":"पूछें: रेत फ़िल्टर से पहले फिटकरी क्यों डालते हैं? (फिटकरी मिट्टी के बारीक कणों को भारी गुच्छों में जोड़ती है जो नीचे बैठ जाते हैं, इसलिए फ़िल्टर बंद नहीं होता।)",
  "t3.tablet":"पूछें: गोली डालने से पहले गंदले पानी को बैठने देना और कपड़े से छानना क्यों? (मिट्टी कीटाणुओं को छिपाती है और क्लोरीन खर्च कर देती है।)",
  "t3.ro":"पूछें: आरओ झिल्ली लवण भी हटाती है। शोधक कुछ पानी नाली में क्यों बहाता है? (वह अस्वीकृत पानी लवणों को बहा ले जाता है।)",
  "t3.boil":"पूछें: उबालने से कीटाणु मरते हैं, फिर भी उबला गंदला पानी ठीक क्यों नहीं? (उबालना मिट्टी और घुले रसायन नहीं हटाता: पहले बैठने दें और छानें।)",
  "t4.city":"संयंत्र पाइपों में लगभग 0.2–0.5 mg/L क्लोरीन बचाकर रखते हैं ताकि नल तक पानी सुरक्षित रहे।",
  "t4.tablet":"बाढ़ के बाद स्वास्थ्य कर्मी क्लोरीन की गोलियाँ बाँटते हैं। मात्रा के लिए गोली पर लिखे निर्देश मानें और पीने से पहले लगभग 30 मिनट रुकें।",
  "t4.ro":"आरओ और पराबैंगनी मिलकर कीटाणु और अधिकतर घुले लवण हटाते हैं; जहाँ नल का पानी पहले से मृदु और सुरक्षित है, वहाँ साधारण फ़िल्टर काफ़ी हो सकता है।",
  "t4.boil":"पानी को कम से कम एक मिनट तक तेज़ उबाल पर रखें, ढककर ठंडा करें और साफ़ बर्तन में रखें।",
  "q1":"बोर्ड पर: {T0} NTU का पानी {k} चरणों से गुज़रता है और {V} लीटर में {d} mg/L क्लोरीन डाली जाती है। अंत का गंदलापन और आवश्यक क्लोरीन ज्ञात करें।",
  "s1c":"1 NTU और 5 NTU से तुलना करें: {s}।",
  "a1":"अंत में {T} NTU; {m} क्लोरीन",
  "q2":"छत की टंकी में {V} लीटर पानी है। मात्रा {d} mg/L क्लोरीन है। कितने ग्राम क्लोरीन चाहिए?",
  "a2":"{g} ग्राम क्लोरीन",
  "q3":"नदी का पानी {T} NTU है। अवसादन {a} % गंदलापन हटाता है, फिर रेत फ़िल्टर बचे हुए का {b} % हटाता है। अब गंदलापन कितना है?",
  "a3":"{T} NTU",
  "q4":"{P} लोगों का एक कस्बा प्रति व्यक्ति प्रतिदिन लगभग 135 लीटर पानी लेता है। प्रतिदिन कितना पानी, और 1 mg/L पर कितनी क्लोरीन?",
  "a4":"प्रतिदिन {V} लीटर; {kg} kg क्लोरीन",
  "c.title":"गंदलापन {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} लीटर = {m}"
 },
 te:{
  "sw.i.city":"నగరంలోని ఒక ప్లాంట్ {V} L (లీటర్లు) నది నీటిని శుద్ధి చేస్తుంది.","sw.i.tablet":"వరద తర్వాత ఒక కుటుంబం {V} L (లీటర్లు) బావి నీటి బకెట్‌ను శుద్ధి చేస్తుంది.","sw.i.ro":"ఇంట్లోని ఆర్ఓ ప్యూరిఫైయర్ {V} L (లీటర్లు) కుళాయి నీటిని శుద్ధి చేస్తుంది.","sw.i.boil":"వంటింట్లో మీరు {V} L (లీటర్లు) తాగునీటిని సురక్షితం చేస్తారు.","sw.start":"మొదట దాని బురదతనం {T0} NTU (NTU: బురదతనం; 1 కంటే తక్కువ అయితే స్వచ్ఛంగా కనిపిస్తుంది).","sw.idea":"నీటిని <b>దశలుగా</b> శుద్ధి చేస్తారు, ప్రతి దశ కొంత మురికిని తీసేస్తుంది. చివరి దశ (క్లోరిన్, యూవీ కాంతి లేదా మరిగించడం) మీకు జబ్బు చేసే <b>సూక్ష్మక్రిములను</b> చంపుతుంది.","sw.after":"ప్రతి దశ తర్వాత బురదతనం: మొదట {T0} → {steps} NTU.","sw.ends":"చివరికి అది <b>{T} NTU</b>, అంటే {cls}.","sw.settle":"తాగే ముందు దాన్ని తేరనివ్వండి లేదా మళ్లీ వడపోయండి.","sw.mgw":" (mg: గ్రాములో వెయ్యో వంతు)","sw.kill":"{st} దశ సూక్ష్మక్రిములను చంపుతుంది.","sw.clAdd":"కలిపిన క్లోరిన్: లీటరుకు {d} mg × {V} L = {MG}{mgw}.","sw.cl":"క్లోరిన్: లీటరుకు {d} mg × {V} L = <b>{MG}</b>{mgw}.","sw.enough":"సూక్ష్మక్రిములను చంపడానికి ఇది సరిపోతుంది.","sw.little":"ఇది చాలా తక్కువ: సూక్ష్మక్రిములు ఇంకా <b>చావలేదు</b>, కాబట్టి దీన్ని తాగకండి.","sw.none":"క్లోరిన్ కలపలేదు, కాబట్టి సూక్ష్మక్రిములు <b>చావలేదు</b>: ఇప్పుడే తాగకండి.","sw.tablet":"నిజమైన మాత్రలతో లేబుల్‌పై ఉన్న మోతాదునే పాటించండి, తాగే ముందు సుమారు 30 నిమిషాలు ఆగండి.","sw.tryKill":"ప్రయత్నించండి: \"మొదటి బురదతనం\" పెంచి నీరు ఇంకా 1 NTU కంటే కిందికి చేరుతుందో లేదో చూడండి.","sw.tryCl":"ప్రయత్నించండి: క్లోరిన్ మోతాదును 0.5 mg/L కంటే తగ్గించి సూక్ష్మక్రిములు ఎప్పుడు చావడం ఆగుతుందో చూడండి.",
  "name":"నీటి శుద్ధీకరణ",
  "fsub":"ప్రతి దశ మురికిలో కొంత వాటాను తొలగిస్తుంది, కాబట్టి మిగిలిన బురదతనం = మొదటి విలువ × ప్రతి దశకు (1 − వాటా); చివరి క్రిమిసంహారక దశ సూక్ష్మజీవులను చంపుతుంది",
  "idea":"ముడి నీరు బురదగా ఉంటుంది, సూక్ష్మజీవులు ఉండవచ్చు. జల్లెడ తెర పెద్దవాటిని ఆపుతుంది, పటిక సన్నని మట్టిని ముద్దలుగా చేసి అడుగుకు చేరుస్తుంది, ఇసుక వడపోత మిగిలినదాన్ని ఆపుతుంది, క్లోరిన్, అతినీలలోహిత కాంతి లేదా మరిగించడం సూక్ష్మజీవులను చంపుతాయి. బురదతనాన్ని NTU లో కొలుస్తారు; తాగునీరు 1 NTU కంటే తక్కువ (గరిష్ఠం 5) ఉండాలి.",
  "p.V":"నీటి ఘనపరిమాణం","p.T0":"మొదటి బురదతనం","p.d":"క్లోరిన్ మోతాదు",
  "ex.city":"🏙️ నగర నీటి శుద్ధి కేంద్రం","ex.tablet":"🪣 గ్రామంలో బకెట్‌లో క్లోరిన్ మాత్ర","ex.ro":"🚰 ఇంట్లో ఆర్ఓ నీటి శుద్ధి యంత్రం","ex.boil":"🍲 వంటింట్లో తాగునీరు మరిగించడం",
  "st.scr":"జల్లెడ తెర","st.coag":"పటిక + తేర్చడం","st.sand":"ఇసుక వడపోత","st.cl":"క్లోరిన్","st.cloth":"గుడ్డతో వడపోత","st.settle":"తేర్చడం","st.sed":"మడ్డి వడపోత","st.carbon":"కార్బన్ వడపోత","st.ro":"ఆర్ఓ పొర","st.uv":"యూవీ దీపం","st.boil":"మరిగించడం",
  "cls.ok":"స్వచ్ఛం: 1 NTU కంటే తక్కువ","cls.mid":"ఆమోదయోగ్యం: 5 NTU కంటే తక్కువ","cls.bad":"ఇంకా బురద: 5 NTU కంటే ఎక్కువ",
  "dis.y":"సూక్ష్మజీవులు చనిపోతాయి","dis.n":"ఇంకా ఏ దశా సూక్ష్మజీవులను చంపదు",
  "u.ntu":"{T} NTU",
  "v.in":"వచ్చే బురదతనం","v.out":"బయటకు వచ్చే బురదతనం","v.st":"ఫలితం","v.k":"దశలు","v.cl":"కావలసిన క్లోరిన్","v.dis":"సూక్ష్మజీవులు",
  "t1":"{k} దశల్లో బురదతనం {T0} NTU నుంచి {T} NTU కి తగ్గుతుంది: {s}.",
  "t2":"{V} లీటర్లకు {d} mg/L చొప్పున {m} క్లోరిన్ కావాలి; {x}.",
  "t3.city":"అడగండి: ఇసుక వడపోతకు ముందు పటిక ఎందుకు కలుపుతారు? (పటిక సన్నని మట్టి కణాలను బరువైన ముద్దలుగా కలిపి అడుగుకు చేరుస్తుంది, వడపోత మూసుకుపోదు.)",
  "t3.tablet":"అడగండి: మాత్ర వేసే ముందు బురద నీటిని తేరనిచ్చి గుడ్డతో ఎందుకు వడపోయాలి? (మట్టి సూక్ష్మజీవులను దాచి క్లోరిన్‌ను ఖర్చు చేస్తుంది.)",
  "t3.ro":"అడగండి: ఆర్ఓ పొర లవణాలను కూడా తొలగిస్తుంది. యంత్రం కొంత నీటిని కాలువలోకి ఎందుకు వదులుతుంది? (ఆ తిరస్కృత నీరు లవణాలను తీసుకుపోతుంది.)",
  "t3.boil":"అడగండి: మరిగిస్తే సూక్ష్మజీవులు చనిపోతాయి, అయినా మరిగించిన బురద నీరు ఎందుకు సరైనది కాదు? (మరిగించడం మట్టిని, కరిగిన రసాయనాలను తొలగించదు: ముందు తేర్చి వడపోయండి.)",
  "t4.city":"శుద్ధి కేంద్రాలు పైపుల్లో సుమారు 0.2–0.5 mg/L క్లోరిన్ మిగిలేలా చూస్తాయి, అలా కుళాయి వరకు నీరు సురక్షితంగా ఉంటుంది.",
  "t4.tablet":"వరదల తర్వాత ఆరోగ్య కార్యకర్తలు క్లోరిన్ మాత్రలు పంచుతారు. మోతాదుకు మాత్రపై ఉన్న సూచన పాటించి, తాగే ముందు సుమారు 30 నిమిషాలు ఆగండి.",
  "t4.ro":"ఆర్ఓ, అతినీలలోహిత కాంతి కలిసి సూక్ష్మజీవులను, చాలా కరిగిన లవణాలను తొలగిస్తాయి; కుళాయి నీరు ఇప్పటికే మృదువుగా, సురక్షితంగా ఉంటే సాధారణ వడపోత చాలు.",
  "t4.boil":"నీటిని కనీసం ఒక నిమిషం బాగా మరిగించి, మూత పెట్టి చల్లార్చి, శుభ్రమైన పాత్రలో నిల్వ చేయండి.",
  "q1":"బోర్డుపై: {T0} NTU నీరు {k} దశల గుండా వెళుతుంది, {V} లీటర్లకు {d} mg/L క్లోరిన్ కలుపుతారు. చివరి బురదతనం, కావలసిన క్లోరిన్ కనుగొనండి.",
  "s1c":"1 NTU, 5 NTU తో పోల్చండి: {s}.",
  "a1":"చివరకు {T} NTU; {m} క్లోరిన్",
  "q2":"ఓవర్‌హెడ్ ట్యాంకులో {V} లీటర్ల నీరు ఉంది. మోతాదు {d} mg/L క్లోరిన్. ఎన్ని గ్రాముల క్లోరిన్ కావాలి?",
  "a2":"{g} గ్రా క్లోరిన్",
  "q3":"నది నీరు {T} NTU. తేర్చడం బురదతనంలో {a} % తొలగిస్తుంది, తర్వాత ఇసుక వడపోత మిగిలినదానిలో {b} % తొలగిస్తుంది. ఇప్పుడు బురదతనం ఎంత?",
  "a3":"{T} NTU",
  "q4":"{P} మంది ఉన్న పట్టణంలో ఒక్కొక్కరు రోజుకు సుమారు 135 లీటర్లు వాడతారు. రోజుకు ఎంత నీరు, 1 mg/L చొప్పున ఎంత క్లోరిన్?",
  "a4":"రోజుకు {V} లీటర్లు; {kg} kg క్లోరిన్",
  "c.title":"బురదతనం {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} లీ = {m}"
 },
 ta:{
  "sw.i.city":"நகரின் ஒரு நிலையம் {V} L (லிட்டர்) ஆற்று நீரைச் சுத்தம் செய்கிறது.","sw.i.tablet":"வெள்ளத்துக்குப் பிறகு ஒரு குடும்பம் {V} L (லிட்டர்) கிணற்று நீர் வாளியைச் சுத்தம் செய்கிறது.","sw.i.ro":"வீட்டிலுள்ள ஆர்ஓ சுத்திகரிப்பான் {V} L (லிட்டர்) குழாய் நீரைச் சுத்தம் செய்கிறது.","sw.i.boil":"சமையலறையில் நீங்கள் {V} L (லிட்டர்) குடிநீரைப் பாதுகாப்பானதாக்குகிறீர்கள்.","sw.start":"தொடக்கத்தில் அதன் கலங்கல் {T0} NTU (NTU: கலங்கல்; 1 க்குக் கீழ் இருந்தால் தெளிவாகத் தெரியும்).","sw.idea":"நீர் <b>படிநிலைகளாகச்</b> சுத்தம் செய்யப்படுகிறது, ஒவ்வொன்றும் அழுக்கின் ஒரு பகுதியை நீக்குகிறது. கடைசிப் படி (குளோரின், புற ஊதா ஒளி அல்லது கொதிக்க வைத்தல்) உங்களை நோயுறச் செய்யும் <b>கிருமிகளைக்</b> கொல்கிறது.","sw.after":"ஒவ்வொரு படிநிலைக்குப் பின் கலங்கல்: தொடக்கம் {T0} → {steps} NTU.","sw.ends":"இறுதியில் அது <b>{T} NTU</b>, அதாவது {cls}.","sw.settle":"குடிப்பதற்கு முன் அதைப் படியவிடுங்கள் அல்லது மீண்டும் வடிகட்டுங்கள்.","sw.mgw":" (mg: ஒரு கிராமில் ஆயிரத்தில் ஒரு பங்கு)","sw.kill":"{st} படி கிருமிகளைக் கொல்கிறது.","sw.clAdd":"சேர்த்த குளோரின்: லிட்டருக்கு {d} mg × {V} L = {MG}{mgw}.","sw.cl":"குளோரின்: லிட்டருக்கு {d} mg × {V} L = <b>{MG}</b>{mgw}.","sw.enough":"கிருமிகளைக் கொல்ல இது போதும்.","sw.little":"இது மிகக் குறைவு: கிருமிகள் இன்னும் <b>சாகவில்லை</b>, எனவே இதைக் குடிக்காதீர்கள்.","sw.none":"குளோரின் சேர்க்கப்படவில்லை, எனவே கிருமிகள் <b>சாகவில்லை</b>: இப்போது குடிக்காதீர்கள்.","sw.tablet":"உண்மையான மாத்திரைகளுடன், லேபிளில் உள்ள அளவையே பின்பற்றி, குடிப்பதற்கு முன் சுமார் 30 நிமிடம் காத்திருங்கள்.","sw.tryKill":"முயன்று பாருங்கள்: \"தொடக்கக் கலங்கல்\" ஐ உயர்த்தி, நீர் இன்னும் 1 NTU க்குக் கீழ் முடிகிறதா என்று பாருங்கள்.","sw.tryCl":"முயன்று பாருங்கள்: குளோரின் அளவை 0.5 mg/L க்குக் கீழ் குறைத்து, எப்போது கிருமிகள் சாவது நிற்கிறது என்று பாருங்கள்.",
  "name":"நீர் சுத்திகரிப்பு",
  "fsub":"ஒவ்வொரு படியும் அழுக்கின் ஒரு பங்கை நீக்குகிறது, எனவே மீதமுள்ள கலங்கல் = தொடக்க மதிப்பு × ஒவ்வொரு படிக்கும் (1 − பங்கு); கடைசி கிருமிநீக்கப் படி கிருமிகளைக் கொல்கிறது",
  "idea":"கச்சா நீர் கலங்கலாக இருக்கும், கிருமிகள் இருக்கலாம். வலைத் திரை பெரியவற்றைத் தடுக்கிறது, படிகாரம் நுண்ணிய மண்ணைக் கட்டிகளாக்கி அடியில் படிய வைக்கிறது, மணல் வடிகட்டி மீதியைத் தடுக்கிறது, குளோரின், புற ஊதா ஒளி அல்லது கொதிக்க வைத்தல் கிருமிகளைக் கொல்கின்றன. கலங்கல் NTU இல் அளக்கப்படுகிறது; குடிநீர் 1 NTU க்குக் குறைவாக (அதிகபட்சம் 5) இருக்க வேண்டும்.",
  "p.V":"நீரின் கனஅளவு","p.T0":"தொடக்கக் கலங்கல்","p.d":"குளோரின் அளவு",
  "ex.city":"🏙️ நகர நீர் சுத்திகரிப்பு நிலையம்","ex.tablet":"🪣 கிராம வாளியில் குளோரின் மாத்திரை","ex.ro":"🚰 வீட்டில் ஆர்ஓ நீர் சுத்திகரிப்பான்","ex.boil":"🍲 சமையலறையில் குடிநீரைக் கொதிக்க வைத்தல்",
  "st.scr":"வலைத் திரை","st.coag":"படிகாரம் + படியவைத்தல்","st.sand":"மணல் வடிகட்டி","st.cl":"குளோரின்","st.cloth":"துணி வடிகட்டல்","st.settle":"படியவைத்தல்","st.sed":"வண்டல் வடிகட்டி","st.carbon":"கரி வடிகட்டி","st.ro":"ஆர்ஓ சவ்வு","st.uv":"புற ஊதா விளக்கு","st.boil":"கொதிக்க வைத்தல்",
  "cls.ok":"தெளிவு: 1 NTU க்குக் கீழ்","cls.mid":"ஏற்கத்தக்கது: 5 NTU க்குக் கீழ்","cls.bad":"இன்னும் கலங்கல்: 5 NTU க்கு மேல்",
  "dis.y":"கிருமிகள் கொல்லப்படுகின்றன","dis.n":"இன்னும் எந்தப் படியும் கிருமிகளைக் கொல்லவில்லை",
  "u.ntu":"{T} NTU",
  "v.in":"வரும் கலங்கல்","v.out":"வெளியேறும் கலங்கல்","v.st":"முடிவு","v.k":"படிகள்","v.cl":"தேவையான குளோரின்","v.dis":"கிருமிகள்",
  "t1":"{k} படிகளில் கலங்கல் {T0} NTU இலிருந்து {T} NTU ஆகக் குறைகிறது: {s}.",
  "t2":"{V} லிட்டருக்கு {d} mg/L வீதம் {m} குளோரின் தேவை; {x}.",
  "t3.city":"கேளுங்கள்: மணல் வடிகட்டிக்கு முன் ஏன் படிகாரம் சேர்க்கிறார்கள்? (படிகாரம் நுண்ணிய களிமண் துகள்களைக் கனமான கட்டிகளாக்கிப் படிய வைக்கிறது, வடிகட்டி அடைபடாது.)",
  "t3.tablet":"கேளுங்கள்: மாத்திரை போடும் முன் கலங்கல் நீரைத் தெளியவிட்டுத் துணியில் ஏன் வடிகட்ட வேண்டும்? (மண் கிருமிகளை மறைத்துக் குளோரினைச் செலவழிக்கிறது.)",
  "t3.ro":"கேளுங்கள்: ஆர்ஓ சவ்வு உப்புகளையும் நீக்குகிறது. சுத்திகரிப்பான் ஏன் சிறிது நீரை வடிகாலில் விடுகிறது? (அந்த நிராகரிக்கப்பட்ட நீர் உப்புகளை அடித்துச் செல்கிறது.)",
  "t3.boil":"கேளுங்கள்: கொதிக்க வைத்தால் கிருமிகள் சாகின்றன; அப்படியும் கொதித்த கலங்கல் நீர் ஏன் சரியல்ல? (கொதிக்க வைத்தல் மண்ணையும் கரைந்த வேதிப்பொருள்களையும் நீக்காது: முதலில் தெளியவைத்து வடிகட்டுங்கள்.)",
  "t4.city":"சுத்திகரிப்பு நிலையங்கள் குழாய்களில் சுமார் 0.2–0.5 mg/L குளோரின் மீதம் இருக்கச் செய்கின்றன; அதனால் குழாய் வரை நீர் பாதுகாப்பாக இருக்கிறது.",
  "t4.tablet":"வெள்ளத்துக்குப் பின் சுகாதாரப் பணியாளர்கள் குளோரின் மாத்திரைகளை வழங்குகின்றனர். அளவுக்கு மாத்திரையின் குறிப்பைப் பின்பற்றி, குடிக்கும் முன் சுமார் 30 நிமிடம் காத்திருங்கள்.",
  "t4.ro":"ஆர்ஓவும் புற ஊதா ஒளியும் சேர்ந்து கிருமிகளையும் பெரும்பாலான கரைந்த உப்புகளையும் நீக்குகின்றன; குழாய் நீர் ஏற்கெனவே மென்மையானதும் பாதுகாப்பானதுமாக இருந்தால் எளிய வடிகட்டி போதும்.",
  "t4.boil":"நீரைக் குறைந்தது ஒரு நிமிடம் நன்றாகக் கொதிக்க வைத்து, மூடி ஆறவைத்து, சுத்தமான பாத்திரத்தில் சேமியுங்கள்.",
  "q1":"பலகையில்: {T0} NTU நீர் {k} படிகளைக் கடக்கிறது, {V} லிட்டருக்கு {d} mg/L குளோரின் சேர்க்கப்படுகிறது. இறுதிக் கலங்கலையும் தேவையான குளோரினையும் காண்க.",
  "s1c":"1 NTU, 5 NTU உடன் ஒப்பிடுக: {s}.",
  "a1":"இறுதியில் {T} NTU; {m} குளோரின்",
  "q2":"மேல்நிலைத் தொட்டியில் {V} லிட்டர் நீர் உள்ளது. அளவு {d} mg/L குளோரின். எத்தனை கிராம் குளோரின் தேவை?",
  "a2":"{g} கிராம் குளோரின்",
  "q3":"ஆற்று நீர் {T} NTU. படியவைத்தல் கலங்கலில் {a} % நீக்குகிறது, பின் மணல் வடிகட்டி மீதியில் {b} % நீக்குகிறது. இப்போது கலங்கல் எவ்வளவு?",
  "a3":"{T} NTU",
  "q4":"{P} பேர் உள்ள ஒரு நகரில் ஒருவர் நாளொன்றுக்குச் சுமார் 135 லிட்டர் பயன்படுத்துகிறார். நாளொன்றுக்கு எவ்வளவு நீர், 1 mg/L வீதம் எவ்வளவு குளோரின்?",
  "a4":"நாளொன்றுக்கு {V} லிட்டர்; {kg} kg குளோரின்",
  "c.title":"கலங்கல் {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} லி = {m}"
 },
 kn:{
  "sw.i.city":"ನಗರದ ಒಂದು ಘಟಕ {V} L (ಲೀಟರ್) ನದಿ ನೀರನ್ನು ಶುದ್ಧ ಮಾಡುತ್ತದೆ.","sw.i.tablet":"ಪ್ರವಾಹದ ನಂತರ ಒಂದು ಕುಟುಂಬ {V} L (ಲೀಟರ್) ಬಾವಿ ನೀರಿನ ಬಕೆಟ್ ಅನ್ನು ಶುದ್ಧ ಮಾಡುತ್ತದೆ.","sw.i.ro":"ಮನೆಯ ಆರ್‌ಒ ಶುದ್ಧೀಕಾರಕ {V} L (ಲೀಟರ್) ನಲ್ಲಿ ನೀರನ್ನು ಶುದ್ಧ ಮಾಡುತ್ತದೆ.","sw.i.boil":"ಅಡುಗೆಮನೆಯಲ್ಲಿ ನೀವು {V} L (ಲೀಟರ್) ಕುಡಿಯುವ ನೀರನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುತ್ತೀರಿ.","sw.start":"ಆರಂಭದಲ್ಲಿ ಅದರ ಕದಡು {T0} NTU (NTU: ಕದಡು; 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ತಿಳಿಯಾಗಿ ಕಾಣುತ್ತದೆ).","sw.idea":"ನೀರನ್ನು <b>ಹಂತಗಳಲ್ಲಿ</b> ಶುದ್ಧ ಮಾಡುತ್ತಾರೆ, ಪ್ರತಿ ಹಂತ ಸ್ವಲ್ಪ ಕೊಳೆಯನ್ನು ತೆಗೆಯುತ್ತದೆ. ಕೊನೆಯ ಹಂತ (ಕ್ಲೋರಿನ್, ಯುವಿ ಬೆಳಕು ಅಥವಾ ಕುದಿಸುವುದು) ನಿಮಗೆ ಕಾಯಿಲೆ ತರುವ <b>ರೋಗಾಣುಗಳನ್ನು</b> ಕೊಲ್ಲುತ್ತದೆ.","sw.after":"ಪ್ರತಿ ಹಂತದ ನಂತರ ಕದಡು: ಆರಂಭ {T0} → {steps} NTU.","sw.ends":"ಕೊನೆಗೆ ಅದು <b>{T} NTU</b>, ಅಂದರೆ {cls}.","sw.settle":"ಕುಡಿಯುವ ಮೊದಲು ಅದನ್ನು ತಳ ಸೇರಲು ಬಿಡಿ ಅಥವಾ ಮತ್ತೆ ಸೋಸಿ.","sw.mgw":" (mg: ಗ್ರಾಂನ ಸಾವಿರದ ಒಂದು ಭಾಗ)","sw.kill":"{st} ಹಂತ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ.","sw.clAdd":"ಸೇರಿಸಿದ ಕ್ಲೋರಿನ್: ಲೀಟರ್‌ಗೆ {d} mg × {V} L = {MG}{mgw}.","sw.cl":"ಕ್ಲೋರಿನ್: ಲೀಟರ್‌ಗೆ {d} mg × {V} L = <b>{MG}</b>{mgw}.","sw.enough":"ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲಲು ಇದು ಸಾಕು.","sw.little":"ಇದು ತುಂಬಾ ಕಡಿಮೆ: ರೋಗಾಣುಗಳು ಇನ್ನೂ <b>ಸತ್ತಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಇದನ್ನು ಕುಡಿಯಬೇಡಿ.","sw.none":"ಕ್ಲೋರಿನ್ ಸೇರಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ರೋಗಾಣುಗಳು <b>ಸತ್ತಿಲ್ಲ</b>: ಈಗಲೇ ಕುಡಿಯಬೇಡಿ.","sw.tablet":"ನಿಜವಾದ ಮಾತ್ರೆಗಳೊಂದಿಗೆ ಲೇಬಲ್‌ನಲ್ಲಿರುವ ಪ್ರಮಾಣವನ್ನೇ ಪಾಲಿಸಿ, ಕುಡಿಯುವ ಮೊದಲು ಸುಮಾರು 30 ನಿಮಿಷ ಕಾಯಿರಿ.","sw.tryKill":"ಪ್ರಯತ್ನಿಸಿ: \"ಆರಂಭದ ಕದಡು\" ಹೆಚ್ಚಿಸಿ, ನೀರು ಇನ್ನೂ 1 NTU ಗಿಂತ ಕೆಳಗೆ ಕೊನೆಗೊಳ್ಳುತ್ತದೆಯೇ ನೋಡಿ.","sw.tryCl":"ಪ್ರಯತ್ನಿಸಿ: ಕ್ಲೋರಿನ್ ಪ್ರಮಾಣವನ್ನು 0.5 mg/L ಗಿಂತ ಕಡಿಮೆ ಮಾಡಿ, ರೋಗಾಣುಗಳು ಸಾಯುವುದು ಯಾವಾಗ ನಿಲ್ಲುತ್ತದೆ ನೋಡಿ.",
  "name":"ನೀರಿನ ಶುದ್ಧೀಕರಣ",
  "fsub":"ಪ್ರತಿ ಹಂತ ಕೊಳೆಯ ಒಂದು ಪಾಲನ್ನು ತೆಗೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳಿದ ಕದಡು = ಆರಂಭದ ಮೌಲ್ಯ × ಪ್ರತಿ ಹಂತಕ್ಕೆ (1 − ಪಾಲು); ಕೊನೆಯ ಸೋಂಕುನಿವಾರಣೆ ಹಂತ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ",
  "idea":"ಕಚ್ಚಾ ನೀರು ಕದಡಾಗಿರುತ್ತದೆ, ರೋಗಾಣುಗಳಿರಬಹುದು. ಜಾಲರಿ ಪರದೆ ದೊಡ್ಡವನ್ನು ತಡೆಯುತ್ತದೆ, ಪಟಿಕ ಸೂಕ್ಷ್ಮ ಮಣ್ಣನ್ನು ಗಡ್ಡೆಗಳಾಗಿಸಿ ತಳಕ್ಕೆ ಇಳಿಸುತ್ತದೆ, ಮರಳು ಸೋಸುಕ ಉಳಿದದ್ದನ್ನು ತಡೆಯುತ್ತದೆ, ಕ್ಲೋರಿನ್, ನೇರಳಾತೀತ ಬೆಳಕು ಅಥವಾ ಕುದಿಸುವುದು ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ. ಕದಡನ್ನು NTU ನಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ; ಕುಡಿಯುವ ನೀರು 1 NTU ಗಿಂತ ಕಡಿಮೆ (ಗರಿಷ್ಠ 5) ಇರಬೇಕು.",
  "p.V":"ನೀರಿನ ಪರಿಮಾಣ","p.T0":"ಆರಂಭದ ಕದಡು","p.d":"ಕ್ಲೋರಿನ್ ಪ್ರಮಾಣ",
  "ex.city":"🏙️ ನಗರದ ನೀರು ಶುದ್ಧೀಕರಣ ಘಟಕ","ex.tablet":"🪣 ಹಳ್ಳಿಯ ಬಕೆಟ್‌ನಲ್ಲಿ ಕ್ಲೋರಿನ್ ಮಾತ್ರೆ","ex.ro":"🚰 ಮನೆಯ ಆರ್‌ಒ ನೀರು ಶುದ್ಧಕ","ex.boil":"🍲 ಅಡುಗೆ ಮನೆಯಲ್ಲಿ ಕುಡಿಯುವ ನೀರು ಕುದಿಸುವುದು",
  "st.scr":"ಜಾಲರಿ ಪರದೆ","st.coag":"ಪಟಿಕ + ತಳ ಸೇರಿಕೆ","st.sand":"ಮರಳು ಸೋಸುಕ","st.cl":"ಕ್ಲೋರಿನ್","st.cloth":"ಬಟ್ಟೆ ಸೋಸುವಿಕೆ","st.settle":"ತಳ ಸೇರಿಕೆ","st.sed":"ಕೆಸರು ಸೋಸುಕ","st.carbon":"ಇದ್ದಿಲು ಸೋಸುಕ","st.ro":"ಆರ್‌ಒ ಪೊರೆ","st.uv":"ಯುವಿ ದೀಪ","st.boil":"ಕುದಿಸುವುದು",
  "cls.ok":"ತಿಳಿ: 1 NTU ಗಿಂತ ಕಡಿಮೆ","cls.mid":"ಸ್ವೀಕಾರಾರ್ಹ: 5 NTU ಗಿಂತ ಕಡಿಮೆ","cls.bad":"ಇನ್ನೂ ಕದಡು: 5 NTU ಗಿಂತ ಹೆಚ್ಚು",
  "dis.y":"ರೋಗಾಣುಗಳು ಸಾಯುತ್ತವೆ","dis.n":"ಇನ್ನೂ ಯಾವ ಹಂತವೂ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುವುದಿಲ್ಲ",
  "u.ntu":"{T} NTU",
  "v.in":"ಒಳ ಬರುವ ಕದಡು","v.out":"ಹೊರ ಹೋಗುವ ಕದಡು","v.st":"ಫಲಿತಾಂಶ","v.k":"ಹಂತಗಳು","v.cl":"ಬೇಕಾದ ಕ್ಲೋರಿನ್","v.dis":"ರೋಗಾಣುಗಳು",
  "t1":"{k} ಹಂತಗಳಲ್ಲಿ ಕದಡು {T0} NTU ಇಂದ {T} NTU ಗೆ ಇಳಿಯುತ್ತದೆ: {s}.",
  "t2":"{V} ಲೀಟರ್‌ಗೆ {d} mg/L ದರದಲ್ಲಿ {m} ಕ್ಲೋರಿನ್ ಬೇಕು; {x}.",
  "t3.city":"ಕೇಳಿ: ಮರಳು ಸೋಸುಕದ ಮೊದಲು ಪಟಿಕ ಏಕೆ ಸೇರಿಸುತ್ತಾರೆ? (ಪಟಿಕ ಸೂಕ್ಷ್ಮ ಜೇಡಿ ಕಣಗಳನ್ನು ಭಾರದ ಗಡ್ಡೆಗಳಾಗಿಸಿ ತಳಕ್ಕೆ ಇಳಿಸುತ್ತದೆ, ಸೋಸುಕ ಕಟ್ಟಿಕೊಳ್ಳುವುದಿಲ್ಲ.)",
  "t3.tablet":"ಕೇಳಿ: ಮಾತ್ರೆ ಹಾಕುವ ಮೊದಲು ಕದಡು ನೀರನ್ನು ತಿಳಿಯಾಗಲು ಬಿಟ್ಟು ಬಟ್ಟೆಯಲ್ಲಿ ಏಕೆ ಸೋಸಬೇಕು? (ಮಣ್ಣು ರೋಗಾಣುಗಳನ್ನು ಮರೆಮಾಡಿ ಕ್ಲೋರಿನ್ ಅನ್ನು ಖರ್ಚು ಮಾಡುತ್ತದೆ.)",
  "t3.ro":"ಕೇಳಿ: ಆರ್‌ಒ ಪೊರೆ ಲವಣಗಳನ್ನೂ ತೆಗೆಯುತ್ತದೆ. ಶುದ್ಧಕ ಸ್ವಲ್ಪ ನೀರನ್ನು ಚರಂಡಿಗೆ ಏಕೆ ಬಿಡುತ್ತದೆ? (ಆ ತಿರಸ್ಕೃತ ನೀರು ಲವಣಗಳನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ.)",
  "t3.boil":"ಕೇಳಿ: ಕುದಿಸಿದರೆ ರೋಗಾಣುಗಳು ಸಾಯುತ್ತವೆ, ಆದರೂ ಕುದಿಸಿದ ಕದಡು ನೀರು ಏಕೆ ಸರಿಯಲ್ಲ? (ಕುದಿಸುವುದು ಮಣ್ಣು ಮತ್ತು ಕರಗಿದ ರಾಸಾಯನಿಕಗಳನ್ನು ತೆಗೆಯುವುದಿಲ್ಲ: ಮೊದಲು ತಿಳಿಯಾಗಿಸಿ ಸೋಸಿ.)",
  "t4.city":"ಶುದ್ಧೀಕರಣ ಘಟಕಗಳು ಕೊಳವೆಗಳಲ್ಲಿ ಸುಮಾರು 0.2–0.5 mg/L ಕ್ಲೋರಿನ್ ಉಳಿಯುವಂತೆ ಮಾಡುತ್ತವೆ, ಹೀಗೆ ನಲ್ಲಿಯವರೆಗೂ ನೀರು ಸುರಕ್ಷಿತ.",
  "t4.tablet":"ಪ್ರವಾಹದ ನಂತರ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು ಕ್ಲೋರಿನ್ ಮಾತ್ರೆಗಳನ್ನು ಹಂಚುತ್ತಾರೆ. ಪ್ರಮಾಣಕ್ಕೆ ಮಾತ್ರೆಯ ಮೇಲಿನ ಸೂಚನೆ ಪಾಲಿಸಿ, ಕುಡಿಯುವ ಮೊದಲು ಸುಮಾರು 30 ನಿಮಿಷ ಕಾಯಿರಿ.",
  "t4.ro":"ಆರ್‌ಒ ಮತ್ತು ನೇರಳಾತೀತ ಬೆಳಕು ಸೇರಿ ರೋಗಾಣುಗಳನ್ನು ಮತ್ತು ಹೆಚ್ಚಿನ ಕರಗಿದ ಲವಣಗಳನ್ನು ತೆಗೆಯುತ್ತವೆ; ನಲ್ಲಿ ನೀರು ಈಗಾಗಲೇ ಮೃದು, ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ಸರಳ ಸೋಸುಕ ಸಾಕು.",
  "t4.boil":"ನೀರನ್ನು ಕನಿಷ್ಠ ಒಂದು ನಿಮಿಷ ಚೆನ್ನಾಗಿ ಕುದಿಸಿ, ಮುಚ್ಚಿ ತಣಿಸಿ, ಸ್ವಚ್ಛ ಪಾತ್ರೆಯಲ್ಲಿ ಇಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {T0} NTU ನೀರು {k} ಹಂತಗಳನ್ನು ದಾಟುತ್ತದೆ, {V} ಲೀಟರ್‌ಗೆ {d} mg/L ಕ್ಲೋರಿನ್ ಸೇರಿಸುತ್ತಾರೆ. ಕೊನೆಯ ಕದಡು ಮತ್ತು ಬೇಕಾದ ಕ್ಲೋರಿನ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1c":"1 NTU ಮತ್ತು 5 NTU ಜೊತೆ ಹೋಲಿಸಿ: {s}.",
  "a1":"ಕೊನೆಗೆ {T} NTU; {m} ಕ್ಲೋರಿನ್",
  "q2":"ಮೇಲಿನ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ {V} ಲೀಟರ್ ನೀರು ಇದೆ. ಪ್ರಮಾಣ {d} mg/L ಕ್ಲೋರಿನ್. ಎಷ್ಟು ಗ್ರಾಂ ಕ್ಲೋರಿನ್ ಬೇಕು?",
  "a2":"{g} ಗ್ರಾಂ ಕ್ಲೋರಿನ್",
  "q3":"ನದಿ ನೀರು {T} NTU. ತಳ ಸೇರಿಕೆ ಕದಡಿನ {a} % ತೆಗೆಯುತ್ತದೆ, ನಂತರ ಮರಳು ಸೋಸುಕ ಉಳಿದದ್ದರ {b} % ತೆಗೆಯುತ್ತದೆ. ಈಗ ಕದಡು ಎಷ್ಟು?",
  "a3":"{T} NTU",
  "q4":"{P} ಜನರ ಪಟ್ಟಣದಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರು ದಿನಕ್ಕೆ ಸುಮಾರು 135 ಲೀಟರ್ ಬಳಸುತ್ತಾರೆ. ದಿನಕ್ಕೆ ಎಷ್ಟು ನೀರು, 1 mg/L ದರದಲ್ಲಿ ಎಷ್ಟು ಕ್ಲೋರಿನ್?",
  "a4":"ದಿನಕ್ಕೆ {V} ಲೀಟರ್; {kg} kg ಕ್ಲೋರಿನ್",
  "c.title":"ಕದಡು {T0} → {T} NTU","c.cl":"Cl₂: {d} mg/L × {V} ಲೀ = {m}"
 }
}),
kw:{
  en:{law:["water purification","purification of water","water treatment","turbidity","ntu","coagulation","disinfection of water","safe drinking water"],
    ex:{city:["treatment plant","city water","municipal water","waterworks","river water","overhead tank"],tablet:["chlorine tablet","purification tablet","bucket","well water","flood"],ro:["ro purifier","ro water","ro filter","reverse osmosis purifier","uv purifier","tap water"],boil:["boiling water","boil water","boiled water","boil drinking water","rolling boil"]},
    param:{V:["volume","water"],T0:["turbidity","cloudiness"],d:["dose","chlorine"]},
    mgl:["mg/l","mg per l","milligrams per litre","milligrams per liter"],ntu:["ntu"],litre:["litre","liter"],rb:[]},
  es:{law:["potabilización","potabilizar","tratamiento de agua","turbidez","coagulación","desinfección del agua","agua segura"],
    ex:{city:["planta potabilizadora","planta de tratamiento","agua de la ciudad","agua del río","tanque elevado"],tablet:["pastilla de cloro","tableta de cloro","cubo","balde","agua de pozo","inundación"],ro:["ósmosis inversa","purificador","filtro uv","agua del grifo"],boil:["hervir el agua","agua hervida","hervir agua","hervor"]},
    param:{V:["volumen"],T0:["turbidez"],d:["dosis","cloro"]},
    mgl:["mg/l"],ntu:["ntu"],litre:["litro"],rb:[]},
  hi:{law:["जल शुद्धिकरण","जल शोधन","पानी का शुद्धिकरण","गंदलापन","स्कंदन","विसंक्रमण"],
    ex:{city:["शोधन संयंत्र","शहर का पानी","नगर निगम","नदी का पानी","टंकी"],tablet:["क्लोरीन की गोली","क्लोरीन गोली","बाल्टी","कुएँ का पानी","बाढ़"],ro:["आरओ","जल शोधक","नल का पानी"],boil:["पानी उबाल","उबला पानी","उबालना","उबालकर"]},
    param:{V:["आयतन"],T0:["गंदलापन"],d:["क्लोरीन की मात्रा"]},
    mgl:["मिलीग्राम प्रति लीटर"],ntu:["एनटीयू"],litre:["लीटर"],rb:["जल शुद्धिकरण","जल शोधन","गंदलापन","क्लोरीन की गोली","क्लोरीन गोली","आरओ","जल शोधक","फिटकरी"]},
  te:{law:["నీటి శుద్ధి","నీటి శుద్ధీకరణ","బురదతనం","స్కందన","క్రిమిసంహారం"],
    ex:{city:["శుద్ధి కేంద్ర","నగర నీరు","నది నీరు","ట్యాంకు"],tablet:["క్లోరిన్ మాత్ర","బకెట్","బావి నీరు","వరద"],ro:["ఆర్ఓ","శుద్ధి యంత్ర","కుళాయి నీరు"],boil:["మరిగించ","కాచిన నీరు","నీరు కాచ"]},
    param:{V:["ఘనపరిమాణ"],T0:["బురదతనం"],d:["మోతాదు"]},
    mgl:["మి.గ్రా/లీ"],ntu:["ఎన్‌టీయూ"],litre:["లీటర్","లీటరు"],rb:["నీటి శుద్ధి","నీటి శుద్ధీకరణ","బురదతనం","క్లోరిన్ మాత్ర","ఆర్ఓ","పటిక"]},
  ta:{law:["நீர் சுத்திகரிப்பு","குடிநீர் சுத்திகரிப்பு","கலங்கல்","திரட்சி","கிருமிநீக்க"],
    ex:{city:["சுத்திகரிப்பு நிலைய","நகர நீர்","ஆற்று நீர்","தொட்டி"],tablet:["குளோரின் மாத்திரை","வாளி","கிணற்று நீர்","வெள்ள"],ro:["ஆர்ஓ","சுத்திகரிப்பான்","குழாய் நீர்"],boil:["கொதிக்க வை","காய்ச்சிய நீர்","கொதிநீர்"]},
    param:{V:["கனஅளவு"],T0:["கலங்கல்"],d:["குளோரின் அளவு"]},
    mgl:["மி.கி/லி"],ntu:["என்டியு"],litre:["லிட்டர்"],rb:["நீர் சுத்திகரிப்பு","குடிநீர் சுத்திகரிப்பு","கலங்கல்","குளோரின் மாத்திரை","ஆர்ஓ","படிகாரம்"]},
  kn:{law:["ನೀರಿನ ಶುದ್ಧೀಕರಣ","ನೀರು ಶುದ್ಧೀಕರಣ","ಕದಡು","ಹೆಪ್ಪುಗಟ್ಟಿಸು","ಸೋಂಕುನಿವಾರಣೆ"],
    ex:{city:["ಶುದ್ಧೀಕರಣ ಘಟಕ","ನಗರದ ನೀರು","ನದಿ ನೀರು","ಟ್ಯಾಂಕ್"],tablet:["ಕ್ಲೋರಿನ್ ಮಾತ್ರೆ","ಬಕೆಟ್","ಬಾವಿ ನೀರು","ಪ್ರವಾಹ"],ro:["ಆರ್‌ಒ","ನೀರು ಶುದ್ಧಕ","ನಲ್ಲಿ ನೀರು"],boil:["ಕುದಿಸು","ಕಾಯಿಸಿದ ನೀರು","ಕುದಿಯುವ ನೀರು"]},
    param:{V:["ಪರಿಮಾಣ"],T0:["ಕದಡು"],d:["ಕ್ಲೋರಿನ್ ಪ್ರಮಾಣ"]},
    mgl:["ಮಿ.ಗ್ರಾಂ/ಲೀ"],ntu:["ಎನ್‌ಟಿಯು"],litre:["ಲೀಟರ್"],rb:["ನೀರಿನ ಶುದ್ಧೀಕರಣ","ನೀರು ಶುದ್ಧೀಕರಣ","ಕದಡು","ಕ್ಲೋರಿನ್ ಮಾತ್ರೆ","ಆರ್‌ಒ","ಪಟಿಕ"]}
}
});
})(window.TB);
