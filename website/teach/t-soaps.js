// Soaps & Detergents (micelles) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='soaps', tx=TB.tr(ID);
const SOAP='🧼', DET='🧴';
// soap = sodium stearate (306 g/mol); detergent = sodium dodecyl sulfate (288 g/mol); about 60 molecules per micelle
// in hard water each Ca²⁺ ion (40 g/mol) takes 2 soap ions out as scum; a detergent forms no scum
const NA=6.022e23, AGG=60;
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sci=x=>{ if(!isFinite(x)||x<=0) return '0'; if(x<1e4) return fmt(x); let e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[+d]).join(''); };
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ const det=p.k===DET, m=Math.max(0,num(p.m,0)), V=Math.max(0,num(p.V,0)), ca=Math.max(0,num(p.ca,0)), M=det?288:306;
  const need=det?0:2*(ca/40)*V*306/1000, lost=Math.min(m,need), eff=m-lost, N=eff/M*NA;
  return {det,m,V,ca,M,need,lost,eff,mol:eff/M,N,mic:N/AGG,all:!det&&m>0&&eff<=1e-9}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:54, short:"🧼 + 🛢️ → 🫧",
hint:["volume"],
route:[{re:'micell|surfactant|saponif|emulsif|greas|oily (plate|dish|hand)|washing[- ]up|dish ?wash|soap scum|soaps? and detergents?|soap molecule|hydrophob|hydrophil|shampoo|micela|tensioactiv|saponific|lavavajillas|platos? grasient|jabones y detergentes|champú', kw:'sd', s:12}],   // beats hard water (soap, scum) and enzymes (detergent)
formula:'N = (m ÷ M) × Nₐ · 🫧 ≈ N ÷ 60',
params:{ m:{l:'p.m',u:'g',min:0.5,max:100,step:0.5}, V:{l:'p.V',u:'L',min:0.5,max:50,step:0.5}, ca:{l:'p.ca',u:'mg/L',min:0,max:300,step:1}, k:{l:'p.k',choice:[SOAP,DET]} },
examples:[
  {id:'plates',set:{m:5,V:5,ca:40,k:DET}},
  {id:'scum',set:{m:10,V:10,ca:60,k:SOAP}},
  {id:'shampoo',set:{m:10,V:2,ca:100,k:DET}},
  {id:'laundry',set:{m:40,V:20,ca:100,k:DET}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('p.k'),tx(r.det?'w.det':'w.soap')],[tx('v.lost'),fmt(r.lost)+' g'],[tx('v.eff'),fmt(r.eff)+' g'],[tx('v.n'),sci(r.N)],[tx('v.mic'),sci(r.mic)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(r.m), V=fmt(r.V), ca=fmt(r.ca), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+(['plates','scum','shampoo','laundry'].includes(ex.id)?ex.id:'scum'))+' '+S(r.det?'boardDet':'boardSoap',{m,V,ca}));
  out.push(S('idea'));
  out.push(r.det?S('det',{m}):r.ca<=0?S('noCa'):r.all?S('allScum',{need:fmt(r.need),m}):S('scum',{lost:fmt(r.lost),eff:fmt(r.eff)}));
  if(r.eff>0) out.push(S('count',{eff:fmt(r.eff),M:r.M,N:sci(r.N),mic:sci(r.mic)}));
  out.push(S(r.det?'tryDet':'trySoap'));
  return out; },
talk(p,r,ex){ return [tx(r.det?'t1d':'t1s',{m:fmt(r.m),v:fmt(r.V),n:sci(r.N),k:sci(r.mic)}),
  r.det?tx('t2d',{ca:fmt(r.ca)}):r.all?tx('t2all',{l:fmt(r.need)}):r.lost>0?tx('t2s',{ca:fmt(r.ca),l:fmt(r.lost)}):tx('t2soft'),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), clean=r.eff>0;
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,420,370,14); c.fill(); rr(c,734,16,210,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const foam=(x,y,w,n)=>{ c.fillStyle='rgba(255,255,255,0.9)'; for(let k=0;k<n;k++){ c.beginPath(); c.arc(x+((k*41)%w),y-((k*17)%26)-3*Math.sin(t*3+k),4+(k%3)*2,0,7); c.fill(); } };
  const nFoam=clean?Math.round(4+18*clamp(r.eff/r.m,0,1)*g):0;
  // the everyday setting
  if(ex.id==='plates'){ c.fillStyle='#b0bec5'; rr(c,40,200,220,110,10); c.fill(); c.fillStyle='#4fc3f7'; rr(c,52,214,196,84,8); c.fill();
    for(let k=0;k<3;k++){ const x=95+k*55; c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(x,170-k*6,40,12,0,0,7); c.fill(); c.fillStyle='rgba(255,193,7,'+(clean?0.9*(1-g):0.9)+')'; c.beginPath(); c.ellipse(x+8,168-k*6,12,5,0,0,7); c.fill(); }
    foam(56,214,190,nFoam); c.fillStyle='#ab47bc'; rr(c,212,90,30,60,8); c.fill(); label(c,tx('c.plates'),151,350,THEME.ink,15); }
  else if(ex.id==='scum'){ c.fillStyle='#1e88e5'; c.beginPath(); c.moveTo(60,170); c.lineTo(240,170); c.lineTo(220,320); c.lineTo(80,320); c.closePath(); c.fill(); c.fillStyle='#64b5f6'; c.fillRect(66,170,168,14);
    const ns=Math.round(clamp(r.lost/1.5,0,14)*g); c.fillStyle='#9e9e9e'; for(let k=0;k<ns;k++){ c.beginPath(); c.ellipse(72+(k*29)%156,176+(k%2)*4+2*Math.sin(t+k),9,4,0,0,7); c.fill(); }
    foam(70,172,160,nFoam); c.fillStyle='#f8bbd0'; rr(c,120+30*Math.sin(t),110,60,32,10); c.fill(); label(c,tx('c.bucket'),151,350,THEME.ink,15); }
  else if(ex.id==='shampoo'){ c.fillStyle='#ffcc80'; c.beginPath(); c.arc(140,210,52,0,7); c.fill(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(140,195,56,Math.PI,0); c.fill(); c.fillRect(84,190,20,60);
    foam(92,170,100,nFoam); for(let k=0;k<5;k++){ const y=(t*60+k*40)%160; c.fillStyle='rgba(79,195,247,0.8)'; c.beginPath(); c.arc(110+k*14,60+y*0.4,3,0,7); c.fill(); }
    c.fillStyle='#26a69a'; rr(c,220,180,36,90,10); c.fill(); c.fillStyle='#00796b'; c.fillRect(228,164,20,18); label(c,tx('c.hair'),151,350,THEME.ink,15); }
  else { c.fillStyle='#eceff1'; rr(c,60,80,180,240,14); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(70,92,160,24); c.fillStyle='#37474f'; c.beginPath(); c.arc(150,220,70,0,7); c.fill();
    c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(150,220,60,0,7); c.fill(); for(let k=0;k<4;k++){ const a=t*2+k*1.57; c.fillStyle=['#ef5350','#fdd835','#66bb6a','#ab47bc'][k]; rr(c,150+34*Math.cos(a)-14,220+34*Math.sin(a)-10,28,20,5); c.fill(); }
    foam(100,214,100,Math.round(nFoam/2)); label(c,tx('c.machine'),151,350,THEME.ink,15); }
  // the micelle up close: tails in the oil, heads in the water
  label(c,tx('c.close'),510,36,THEME.ink,15);
  const cx=510, cy=196, head=r.det?'#ab47bc':'#29b6f6';
  if(clean){ const R=86, spin=t*0.4;
    c.fillStyle='#ffca28'; c.beginPath(); c.arc(cx,cy,44,0,7); c.fill(); c.fillStyle='#5d4037'; c.font='800 15px '+CF; c.fillText(tx('c.oil'),cx,cy,80);
    for(let k=0;k<18;k++){ const a=spin+k*0.349, rin=50+8*(1-g), hx=cx+R*Math.cos(a), hy=cy+R*Math.sin(a);
      c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); for(let s=0;s<=5;s++){ const rr2=R-8-s*(R-8-rin)/5, w=(s%2?4:-4); c.lineTo(cx+rr2*Math.cos(a)-w*Math.sin(a),cy+rr2*Math.sin(a)+w*Math.cos(a)); } c.stroke();
      c.fillStyle=head; c.beginPath(); c.arc(hx,hy,9,0,7); c.fill(); }
    const more=clamp(Math.round(Math.log10(r.mic+1)/4),0,5); for(let k=0;k<more;k++){ const x=350+k*52, y=330+5*Math.sin(t*2+k); c.fillStyle='#ffca28'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.strokeStyle=head; c.lineWidth=4; c.beginPath(); c.arc(x,y,15,0,7); c.stroke(); }
    label(c,'≈ '+sci(r.mic),660,330,THEME.gold,15); }
  else { c.fillStyle='rgba(79,195,247,0.3)'; c.fillRect(330,120,360,230); c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(cx,112+4*Math.sin(t*2),70,16,0,0,7); c.fill();
    for(let k=0;k<10;k++){ const x=360+k*34, y=300+6*Math.sin(t+k); c.fillStyle='#9e9e9e'; c.beginPath(); c.ellipse(x,y,15,8,0,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    label(c,tx(r.m>0?'c.allscum':'c.none'),cx,210,THEME.fric,15); }
  // one soap molecule + where the soap went
  const mx=760; c.fillStyle=head; c.beginPath(); c.arc(mx+20,80,14,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); for(let s=0;s<9;s++) c.lineTo(mx+20+(s%2?7:-7),98+s*16); c.stroke();
  label(c,tx('c.head'),870,80,head,13); label(c,tx('c.tail'),870,170,THEME.fric,13); label(c,r.det?'–SO₃⁻ Na⁺':'–C⁠O⁠O⁻ Na⁺',870,112,THEME.ink,13);
  const bx=760, by=262, bw=170, fl=r.m>0?r.lost/r.m:0; c.fillStyle='#9e9e9e'; c.fillRect(bx,by,bw*fl*g,26); c.fillStyle=head; c.fillRect(bx+bw*fl*g,by,bw*(1-fl*g),26); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,bw,26);
  label(c,tx('c.scum')+' '+fmt(r.lost)+' g',845,312,THEME.muted,13); label(c,tx('c.cleans')+' '+fmt(r.eff)+' g',845,350,head,13);
  // cards
  const cards=[[tx('v.n'),sci(r.N)],[tx('v.mic'),sci(r.mic)],[tx('v.lost'),fmt(r.lost)+' g'],[tx('v.eff'),fmt(r.eff)+' g']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2&&r.lost>0?THEME.fric:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const st=[]; if(r.det) st.push(tx('s1d')); else st.push(`2 × (${fmt(r.ca)} ÷ 40) × ${fmt(r.V)} × 306 ÷ 1000 = ${fmt(r.need)} g → ${fmt(r.m)} − ${fmt(r.lost)} = ${fmt(r.eff)} g`);
  st.push(`n = ${fmt(r.eff)} ÷ ${r.M} = `+tx('u.mol',{n:sci(r.mol)}),`N = ${sci(r.mol)} × 6.02 × 10²³ = ${sci(r.N)}`,`${sci(r.N)} ÷ 60 ≈ ${sci(r.mic)}`);
  const cur={from:true,q:tx(r.det?'q1d':'q1s',{m:fmt(r.m),v:fmt(r.V),ca:fmt(r.ca)}),steps:st,ans:tx('a1',{n:sci(r.N),k:sci(r.mic)})};
  const m2=pick([3.06,30.6,0.306,61.2]), n2=m2/306;
  const q2={q:tx('q2',{m:m2}),steps:[`n = ${m2} ÷ 306 = `+tx('u.mol',{n:fmt(n2,3)}),`N = ${fmt(n2,3)} × 6.02 × 10²³ = ${sci(n2*6.02e23)}`],ans:sci(n2*6.02e23)};
  const c3=pick([40,80,120]), v3=pick([5,10,20]), l3=2*(c3/40)*v3*306/1000;
  const q3={q:tx('q3',{ca:c3,v:v3}),steps:[tx('s3a',{ca:c3,n:c3/40,s:2*c3/40}),`${2*c3/40} × ${v3} × 306 = ${fmt(l3*1000)} mg`],ans:fmt(l3)+' g'};
  const N4=pick([[1.2,21],[3,20],[6,22],[1.8,21]]), mic4=N4[0]/60*Math.pow(10,N4[1]);
  const q4={q:tx('q4',{n:sci(N4[0]*Math.pow(10,N4[1]))}),steps:[tx('s4a'),`${sci(N4[0]*Math.pow(10,N4[1]))} ÷ 60 = ${sci(mic4)}`],ans:sci(mic4)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  if(x.has(q,KW.detw)) setP('k',DET,tx('p.k')+': '+tx('w.det')); else if(x.has(q,KW.soapw)) setP('k',SOAP,tx('p.k')+': '+tx('w.soap'));
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(n.kind==='volume') setP('V',n.v*n.f/1000);
    else if(!n.kind&&/^mg/.test(a)){ setP('ca',n.v); n.kind='used'; }
    else if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; }
    else if(!n.kind&&(KW.litre||[]).some(w=>a.startsWith(w))){ setP('V',n.v); n.kind='used'; } }); },
tests:[
  ["en","washing greasy plates: 5 g of washing-up liquid in 5 L of water, 40 mg/L calcium","plates",{"m":5,"V":5,"ca":40,"k":"🧴"}],
  ["en","soap scum in a bucket: 10 g soap bar in 10 L of water with 60 mg/L calcium","scum",{"m":10,"V":10,"ca":60,"k":"🧼"}],
  ["en","shampoo: 10 g in 2 L of water, 100 mg/L calcium","shampoo",{"m":10,"V":2,"ca":100,"k":"🧴"}],
  ["en","laundry detergent micelles: 40 g in 20 L washing machine, 100 mg/L calcium","laundry",{"m":40,"V":20,"ca":100,"k":"🧴"}],
  ["es","lavar platos grasientos: 5 g de lavavajillas en 5 L de agua, 40 mg/L de calcio","plates",{"m":5,"V":5,"ca":40,"k":"🧴"}],
  ["es","champú: 10 g en 2 L de agua, 100 mg/L de calcio","shampoo",{"m":10,"V":2,"ca":100,"k":"🧴"}],
  ["hi","चिकने बर्तन धोना: 5 ग्राम बर्तन धोने का द्रव, 5 लीटर पानी, कैल्शियम 40 mg/L","plates",{"m":5,"V":5,"ca":40,"k":"🧴"}],
  ["hi","बाल्टी में साबुन का मैल और मिसेल: 10 ग्राम साबुन, 10 लीटर पानी, कैल्शियम 60 mg/L","scum",{"m":10,"V":10,"ca":60,"k":"🧼"}],
  ["te","షాంపూ: 10 గ్రాములు, 2 లీటర్ల నీరు, కాల్షియం 100 mg/L","shampoo",{"m":10,"V":2,"ca":100,"k":"🧴"}],
  ["te","వాషింగ్ మెషిన్ డిటర్జెంట్ మిసెల్: 40 గ్రాములు, 20 లీటర్లు, కాల్షియం 100 mg/L","laundry",{"m":40,"V":20,"ca":100,"k":"🧴"}],
  ["ta","எண்ணெய்ப் பசை பாத்திரங்கள் கழுவுதல்: 5 கிராம் பாத்திரம் கழுவும் திரவம், 5 லிட்டர் நீர், கால்சியம் 40 mg/L","plates",{"m":5,"V":5,"ca":40,"k":"🧴"}],
  ["ta","சலவை இயந்திரம் சோப்புத்தூள் மைசெல்: 40 கிராம், 20 லிட்டர், கால்சியம் 100 mg/L","laundry",{"m":40,"V":20,"ca":100,"k":"🧴"}],
  ["kn","ಬಕೆಟ್‌ನಲ್ಲಿ ಸಾಬೂನಿನ ಕಲ್ಮಶ ಮತ್ತು ಮಿಸೆಲ್: 10 ಗ್ರಾಂ ಸಾಬೂನು, 10 ಲೀಟರ್ ನೀರು, ಕ್ಯಾಲ್ಸಿಯಂ 60 mg/L","scum",{"m":10,"V":10,"ca":60,"k":"🧼"}],
  ["kn","ಶಾಂಪೂ: 10 ಗ್ರಾಂ, 2 ಲೀಟರ್ ನೀರು, ಕ್ಯಾಲ್ಸಿಯಂ 100 mg/L","shampoo",{"m":10,"V":2,"ca":100,"k":"🧴"}]
],
i18n:{
 en:{
   "sw.ex_plates":"Washing greasy plates.","sw.ex_scum":"Washing with soap in a bucket.","sw.ex_shampoo":"Washing hair with shampoo.","sw.ex_laundry":"Washing clothes in a machine.","sw.boardDet":"On the board: {m} g of detergent in {V} L of water that holds {ca} mg (milligrams) of calcium per litre.","sw.boardSoap":"On the board: {m} g of soap in {V} L of water that holds {ca} mg (milligrams) of calcium per litre.","sw.idea":"Oil and water do not mix, so water alone cannot wash grease away. A soap or detergent molecule has an oil-loving <b>tail</b> and a water-loving <b>head</b>. About 60 of them wrap an oil drop, tails in, heads out, into a ball called a <b>micelle</b> that rinses away.","sw.det":"A detergent does not react with calcium, so <b>none is wasted</b>: all {m} g can clean, even in hard water.","sw.noCa":"There is no calcium in this water, so no soap is wasted: all of it can clean.","sw.allScum":"Calcium turns soap into grey <b>scum</b>. This water could waste {need} g, more than the {m} g we have, so <b>all the soap becomes scum</b> and nothing is left to clean. Use more soap or softer water.","sw.scum":"Calcium turns soap into grey <b>scum</b>: each calcium takes 2 soap molecules. Here <b>{lost} g</b> is wasted, leaving {eff} g to clean.","sw.count":"{eff} g ÷ {M} g per mole × 6 × 10²³ (molecules in a mole, a fixed pack) ≈ <b>{N} cleaning molecules</b>, and ÷ 60 ≈ {mic} micelles.","sw.tryDet":"Try it: switch the cleaner to soap 🧼 and watch grey scum appear in the water.","sw.trySoap":"Try it: drag the calcium down to 0 and watch the grey scum disappear.",
  "name":"Soaps & Detergents (micelles)",
  "fsub":"a soap molecule has a water-loving head and an oil-loving tail; about 60 of them wrap an oil drop into a micelle",
  "idea":"Oil and water do not mix, so water alone cannot wash grease away. A soap or detergent molecule has a long hydrocarbon tail that dissolves in oil and a charged head that stays in water. The tails dig into the oil drop and the heads face out, forming a ball called a micelle that rinses away. Soap is wasted in hard water: Ca²⁺ ions turn it into scum. Detergents do not form scum.",
  "p.m":"mass of soap or detergent","p.V":"water","p.ca":"calcium Ca²⁺ in the water","p.k":"cleaner",
  "ex.plates":"🍽️ Washing greasy plates","ex.scum":"🪣 Soap scum in a bucket","ex.shampoo":"💇 Shampoo at the hair salon","ex.laundry":"👕 Detergent in a washing machine",
  "w.soap":"soap 🧼","w.det":"detergent 🧴",
  "v.lost":"lost as scum","v.eff":"left to clean","v.n":"cleaning molecules","v.mic":"micelles (about)",
  "t1s":"{m} g of soap in {v} L of water: the soap left for cleaning holds about {n} molecules, enough for about {k} micelles.",
  "t1d":"{m} g of detergent in {v} L of water holds about {n} molecules, enough for about {k} micelles.",
  "t2s":"With {ca} mg/L of Ca²⁺, each Ca²⁺ ion takes 2 soap ions out as grey scum: {l} g of soap is wasted before any cleaning starts.",
  "t2all":"All the soap turned into scum (the water could waste {l} g): no micelles are left to lift grease. More soap or softer water is needed.",
  "t2soft":"There is no Ca²⁺ in this water, so no soap is lost as scum: all of it can clean.",
  "t2d":"A detergent's head (–SO₃⁻) does not form scum with Ca²⁺, so it cleans just as well with {ca} mg/L of calcium.",
  "t3":"Ask: why can't plain water wash oil off a plate? (Oil and water do not mix. Soap tails dissolve in the oil and heads stay in the water, so the oil is carried away inside micelles.)",
  "t4.plates":"Washing-up liquid is a detergent: it cuts grease even in hard water. Warm water helps because grease softens and micelles form faster.",
  "t4.scum":"The grey ring in a bucket or bathtub is scum: calcium stearate, made when soap meets Ca²⁺. It wastes soap and is hard to rinse off.",
  "t4.shampoo":"Shampoo is a mild detergent, so it lathers even in hard water. The micelles lift oil and dirt from hair; then it is rinsed away with water.",
  "t4.laundry":"Laundry detergent lathers in hard water and also holds dirt in micelles so it does not settle back on clothes. Using more than needed only wastes it.",
  "c.plates":"greasy plates","c.bucket":"soap in a bucket","c.hair":"shampoo on hair","c.machine":"washing machine",
  "c.close":"a micelle up close","c.oil":"oil","c.allscum":"all soap → scum","c.none":"no soap",
  "c.head":"head: loves water","c.tail":"tail: loves oil","c.scum":"scum","c.cleans":"cleans",
  "q1s":"On the board: {m} g of soap (sodium stearate, M = 306 g/mol) in {v} L of water with {ca} mg/L of Ca²⁺. How many soap molecules are left to clean, and about how many micelles (60 each) can they make?",
  "q1d":"On the board: {m} g of detergent (M = 288 g/mol) in {v} L of water with {ca} mg/L of Ca²⁺. How many molecules is that, and about how many micelles (60 each) can they make?",
  "s1d":"A detergent forms no scum with Ca²⁺: nothing is lost",
  "a1":"about {n} molecules → about {k} micelles",
  "q2":"How many molecules are in {m} g of sodium stearate soap (M = 306 g/mol)?",
  "q3":"Water with {ca} mg/L of Ca²⁺ is used to wash with soap. Each Ca²⁺ ion takes 2 soap ions out as scum. How much soap (306 g/mol) is wasted in {v} L?",
  "s3a":"{ca} mg/L ÷ 40 = {n} mmol/L of Ca²⁺ → 2 × {n} = {s} mmol/L of soap lost",
  "q4":"A wash has {n} detergent molecules. If about 60 molecules make one micelle, how many micelles can form?",
  "u.mol":"{n} mol","s4a":"micelles = molecules ÷ 60"
 },
 es:{
   "sw.ex_plates":"Lavar platos grasientos.","sw.ex_scum":"Lavar con jabón en un cubo.","sw.ex_shampoo":"Lavarse el pelo con champú.","sw.ex_laundry":"Lavar ropa en la lavadora.","sw.boardDet":"En la pizarra: {m} g de detergente en {V} L de agua que tiene {ca} mg (miligramos) de calcio por litro.","sw.boardSoap":"En la pizarra: {m} g de jabón en {V} L de agua que tiene {ca} mg (miligramos) de calcio por litro.","sw.idea":"El aceite y el agua no se mezclan, así que el agua sola no puede quitar la grasa. Una molécula de jabón o detergente tiene una <b>cola</b> que ama el aceite y una <b>cabeza</b> que ama el agua. Unas 60 de ellas envuelven una gota de aceite, colas dentro y cabezas fuera, en una bola llamada <b>micela</b> que se aclara con el agua.","sw.det":"Un detergente no reacciona con el calcio, así que <b>no se desperdicia nada</b>: los {m} g pueden limpiar, incluso en agua dura.","sw.noCa":"Esta agua no tiene calcio, así que no se desperdicia jabón: todo puede limpiar.","sw.allScum":"El calcio convierte el jabón en <b>grumos</b> grises. Esta agua podría desperdiciar {need} g, más que los {m} g que tenemos, así que <b>todo el jabón se vuelve grumos</b> y no queda nada para limpiar. Usa más jabón o agua más blanda.","sw.scum":"El calcio convierte el jabón en <b>grumos</b> grises: cada calcio se lleva 2 moléculas de jabón. Aquí se desperdician <b>{lost} g</b> y quedan {eff} g para limpiar.","sw.count":"{eff} g ÷ {M} g por mol × 6 × 10²³ (moléculas en un mol, un paquete fijo) ≈ <b>{N} moléculas limpiadoras</b>, y ÷ 60 ≈ {mic} micelas.","sw.tryDet":"Pruébalo: cambia el limpiador a jabón 🧼 y mira cómo aparecen grumos grises en el agua.","sw.trySoap":"Pruébalo: baja el calcio hasta 0 y mira cómo desaparecen los grumos grises.",
  "name":"Jabones y detergentes (micelas)",
  "fsub":"una molécula de jabón tiene una cabeza que ama el agua y una cola que ama el aceite; unas 60 envuelven una gota de aceite en una micela",
  "idea":"El aceite y el agua no se mezclan, así que el agua sola no quita la grasa. Una molécula de jabón o detergente tiene una cola larga de hidrocarburo que se disuelve en el aceite y una cabeza con carga que queda en el agua. Las colas se meten en la gota y las cabezas miran hacia fuera: forman una bola llamada micela que se enjuaga. En agua dura el jabón se pierde: los iones Ca²⁺ lo convierten en grumos. Los detergentes no forman grumos.",
  "p.m":"masa de jabón o detergente","p.V":"agua","p.ca":"calcio Ca²⁺ en el agua","p.k":"limpiador",
  "ex.plates":"🍽️ Lavar platos grasientos","ex.scum":"🪣 Grumos de jabón en una cubeta","ex.shampoo":"💇 Champú en la peluquería","ex.laundry":"👕 Detergente en la lavadora",
  "w.soap":"jabón 🧼","w.det":"detergente 🧴",
  "v.lost":"perdido en grumos","v.eff":"queda para limpiar","v.n":"moléculas que limpian","v.mic":"micelas (aprox.)",
  "t1s":"{m} g de jabón en {v} L de agua: el jabón que queda para limpiar tiene unas {n} moléculas, suficientes para unas {k} micelas.",
  "t1d":"{m} g de detergente en {v} L de agua tienen unas {n} moléculas, suficientes para unas {k} micelas.",
  "t2s":"Con {ca} mg/L de Ca²⁺, cada ion Ca²⁺ saca 2 iones de jabón como grumos grises: se pierden {l} g de jabón antes de empezar a limpiar.",
  "t2all":"Todo el jabón se volvió grumos (el agua podría gastar {l} g): no quedan micelas para quitar la grasa. Hace falta más jabón o agua más blanda.",
  "t2soft":"Esta agua no tiene Ca²⁺, así que no se pierde jabón en grumos: todo puede limpiar.",
  "t2d":"La cabeza del detergente (–SO₃⁻) no forma grumos con el Ca²⁺, así que limpia igual de bien con {ca} mg/L de calcio.",
  "t3":"Pregunta: ¿por qué el agua sola no quita el aceite de un plato? (El aceite y el agua no se mezclan. Las colas del jabón se disuelven en el aceite y las cabezas quedan en el agua: el aceite se va dentro de las micelas.)",
  "t4.plates":"El lavavajillas líquido es un detergente: quita la grasa incluso en agua dura. El agua tibia ayuda porque la grasa se ablanda y las micelas se forman más rápido.",
  "t4.scum":"El anillo gris en una cubeta o bañera son grumos de estearato de calcio, que se forman cuando el jabón encuentra Ca²⁺. Gastan jabón y cuesta enjuagarlos.",
  "t4.shampoo":"El champú es un detergente suave, por eso hace espuma incluso en agua dura. Las micelas levantan la grasa y la suciedad del pelo y el agua se las lleva.",
  "t4.laundry":"El detergente de ropa hace espuma en agua dura y además mantiene la suciedad dentro de micelas para que no vuelva a la ropa. Usar más de lo necesario solo lo desperdicia.",
  "c.plates":"platos grasientos","c.bucket":"jabón en una cubeta","c.hair":"champú en el pelo","c.machine":"lavadora",
  "c.close":"una micela de cerca","c.oil":"aceite","c.allscum":"todo el jabón → grumos","c.none":"sin jabón",
  "c.head":"cabeza: ama el agua","c.tail":"cola: ama el aceite","c.scum":"grumos","c.cleans":"limpia",
  "q1s":"En la pizarra: {m} g de jabón (estearato de sodio, M = 306 g/mol) en {v} L de agua con {ca} mg/L de Ca²⁺. ¿Cuántas moléculas de jabón quedan para limpiar y cuántas micelas (de 60) pueden formar?",
  "q1d":"En la pizarra: {m} g de detergente (M = 288 g/mol) en {v} L de agua con {ca} mg/L de Ca²⁺. ¿Cuántas moléculas son y cuántas micelas (de 60) pueden formar?",
  "s1d":"Un detergente no forma grumos con el Ca²⁺: no se pierde nada",
  "a1":"unas {n} moléculas → unas {k} micelas",
  "q2":"¿Cuántas moléculas hay en {m} g de jabón de estearato de sodio (M = 306 g/mol)?",
  "q3":"Se lava con jabón en agua con {ca} mg/L de Ca²⁺. Cada ion Ca²⁺ saca 2 iones de jabón como grumos. ¿Cuánto jabón (306 g/mol) se pierde en {v} L?",
  "s3a":"{ca} mg/L ÷ 40 = {n} mmol/L de Ca²⁺ → 2 × {n} = {s} mmol/L de jabón perdido",
  "q4":"Un lavado tiene {n} moléculas de detergente. Si unas 60 moléculas forman una micela, ¿cuántas micelas se pueden formar?",
  "u.mol":"{n} moles","s4a":"micelas = moléculas ÷ 60"
 },
 hi:{
   "sw.ex_plates":"चिकनी प्लेटें धोना।","sw.ex_scum":"बाल्टी में साबुन से धोना।","sw.ex_shampoo":"शैम्पू से बाल धोना।","sw.ex_laundry":"मशीन में कपड़े धोना।","sw.boardDet":"बोर्ड पर: {V} L पानी में {m} g अपमार्जक, जिस पानी में प्रति लीटर {ca} mg (मिलीग्राम) कैल्शियम है।","sw.boardSoap":"बोर्ड पर: {V} L पानी में {m} g साबुन, जिस पानी में प्रति लीटर {ca} mg (मिलीग्राम) कैल्शियम है।","sw.idea":"तेल और पानी नहीं मिलते, इसलिए अकेला पानी चिकनाई नहीं धो सकता। साबुन या अपमार्जक के अणु की एक तेल-प्रेमी <b>पूँछ</b> और एक जल-प्रेमी <b>सिर</b> होता है। लगभग 60 अणु तेल की बूँद को घेरकर, पूँछ अंदर और सिर बाहर, एक गोला बनाते हैं जिसे <b>मिसेल</b> कहते हैं, और वह धुल जाता है।","sw.det":"अपमार्जक कैल्शियम से क्रिया नहीं करता, इसलिए <b>कुछ भी बेकार नहीं जाता</b>: पूरे {m} g सफ़ाई कर सकते हैं, कठोर जल में भी।","sw.noCa":"इस पानी में कैल्शियम नहीं है, इसलिए साबुन बेकार नहीं जाता: सारा सफ़ाई कर सकता है।","sw.allScum":"कैल्शियम साबुन को धूसर <b>मैल</b> में बदल देता है। यह पानी {need} g बर्बाद कर सकता है, हमारे {m} g से ज़्यादा, इसलिए <b>सारा साबुन मैल बन जाता है</b> और सफ़ाई के लिए कुछ नहीं बचता। ज़्यादा साबुन या मृदु जल लो।","sw.scum":"कैल्शियम साबुन को धूसर <b>मैल</b> में बदल देता है: हर कैल्शियम साबुन के 2 अणु लेता है। यहाँ <b>{lost} g</b> बर्बाद होता है, सफ़ाई के लिए {eff} g बचता है।","sw.count":"{eff} g ÷ {M} g प्रति मोल × 6 × 10²³ (एक मोल में अणु, एक तय पैकेट) ≈ <b>{N} सफ़ाई करने वाले अणु</b>, और ÷ 60 ≈ {mic} मिसेल।","sw.tryDet":"करके देखो: सफ़ाई वाले पदार्थ को साबुन 🧼 में बदलो और पानी में धूसर मैल बनते देखो।","sw.trySoap":"करके देखो: कैल्शियम को 0 तक घटाओ और धूसर मैल को गायब होते देखो।",
  "name":"साबुन और अपमार्जक (मिसेल)",
  "fsub":"साबुन के अणु का सिर जल-प्रेमी और पूँछ तेल-प्रेमी होती है; लगभग 60 अणु तेल की बूँद को घेरकर मिसेल बनाते हैं",
  "idea":"तेल और जल नहीं मिलते, इसलिए केवल जल से चिकनाई नहीं धुलती। साबुन या अपमार्जक के अणु की लंबी हाइड्रोकार्बन पूँछ तेल में घुलती है और आवेशित सिर जल में रहता है। पूँछें तेल की बूँद में धँसती हैं और सिर बाहर की ओर रहते हैं: इस गेंद को मिसेल कहते हैं, जो धुलकर निकल जाती है। कठोर जल में साबुन व्यर्थ होता है: Ca²⁺ आयन उसे मैल में बदल देते हैं। अपमार्जक मैल नहीं बनाते।",
  "p.m":"साबुन या अपमार्जक का द्रव्यमान","p.V":"जल","p.ca":"जल में कैल्शियम Ca²⁺","p.k":"सफ़ाई का पदार्थ",
  "ex.plates":"🍽️ चिकने बर्तन धोना","ex.scum":"🪣 बाल्टी में साबुन का मैल","ex.shampoo":"💇 सैलून में शैम्पू","ex.laundry":"👕 वॉशिंग मशीन में अपमार्जक",
  "w.soap":"साबुन 🧼","w.det":"अपमार्जक 🧴",
  "v.lost":"मैल में व्यर्थ","v.eff":"सफ़ाई के लिए बचा","v.n":"सफ़ाई करने वाले अणु","v.mic":"मिसेल (लगभग)",
  "t1s":"{v} L जल में {m} g साबुन: सफ़ाई के लिए बचे साबुन में लगभग {n} अणु हैं, जो लगभग {k} मिसेल बनाने को पर्याप्त हैं।",
  "t1d":"{v} L जल में {m} g अपमार्जक में लगभग {n} अणु हैं, जो लगभग {k} मिसेल बनाने को पर्याप्त हैं।",
  "t2s":"{ca} mg/L Ca²⁺ के साथ हर Ca²⁺ आयन साबुन के 2 आयन धूसर मैल के रूप में निकाल लेता है: सफ़ाई शुरू होने से पहले {l} g साबुन व्यर्थ जाता है।",
  "t2all":"सारा साबुन मैल बन गया (यह जल {l} g तक व्यर्थ कर सकता है): चिकनाई हटाने को कोई मिसेल नहीं बचा। अधिक साबुन या मृदु जल चाहिए।",
  "t2soft":"इस जल में Ca²⁺ नहीं है, इसलिए साबुन मैल में व्यर्थ नहीं जाता: सारा सफ़ाई कर सकता है।",
  "t2d":"अपमार्जक का सिर (–SO₃⁻) Ca²⁺ के साथ मैल नहीं बनाता, इसलिए {ca} mg/L कैल्शियम में भी वह उतनी ही अच्छी सफ़ाई करता है।",
  "t3":"पूछिए: केवल जल से थाली का तेल क्यों नहीं धुलता? (तेल और जल नहीं मिलते। साबुन की पूँछ तेल में घुलती है और सिर जल में रहता है, इसलिए तेल मिसेल के अंदर बहकर निकल जाता है।)",
  "t4.plates":"बर्तन धोने का द्रव एक अपमार्जक है: यह कठोर जल में भी चिकनाई हटाता है। गुनगुना जल मदद करता है क्योंकि चिकनाई नरम होती है और मिसेल जल्दी बनते हैं।",
  "t4.scum":"बाल्टी या टब का धूसर घेरा मैल है: कैल्शियम स्टीयरेट, जो साबुन और Ca²⁺ के मिलने से बनता है। यह साबुन बर्बाद करता है और कठिनाई से धुलता है।",
  "t4.shampoo":"शैम्पू एक हल्का अपमार्जक है, इसलिए कठोर जल में भी झाग देता है। मिसेल बालों से तेल और धूल उठाते हैं, फिर जल उन्हें बहा ले जाता है।",
  "t4.laundry":"कपड़े धोने का अपमार्जक कठोर जल में झाग देता है और मैल को मिसेल में पकड़े रखता है ताकि वह कपड़ों पर वापस न बैठे। ज़रूरत से ज़्यादा डालना केवल बर्बादी है।",
  "c.plates":"चिकने बर्तन","c.bucket":"बाल्टी में साबुन","c.hair":"बालों में शैम्पू","c.machine":"कपड़े धोने की मशीन",
  "c.close":"मिसेल पास से","c.oil":"तेल","c.allscum":"सारा साबुन → मैल","c.none":"साबुन नहीं",
  "c.head":"सिर: जल-प्रेमी","c.tail":"पूँछ: तेल-प्रेमी","c.scum":"मैल","c.cleans":"सफ़ाई",
  "q1s":"बोर्ड पर: {v} L जल में {m} g साबुन (सोडियम स्टीयरेट, M = 306 ग्राम/मोल), जल में {ca} mg/L Ca²⁺। सफ़ाई के लिए साबुन के कितने अणु बचे, और वे लगभग कितने मिसेल (60 अणु प्रति मिसेल) बना सकते हैं?",
  "q1d":"बोर्ड पर: {v} L जल में {m} g अपमार्जक (M = 288 ग्राम/मोल), जल में {ca} mg/L Ca²⁺। ये कितने अणु हैं, और लगभग कितने मिसेल (60 अणु प्रति मिसेल) बना सकते हैं?",
  "s1d":"अपमार्जक Ca²⁺ के साथ मैल नहीं बनाता: कुछ व्यर्थ नहीं",
  "a1":"लगभग {n} अणु → लगभग {k} मिसेल",
  "q2":"{m} g सोडियम स्टीयरेट साबुन (M = 306 ग्राम/मोल) में कितने अणु हैं?",
  "q3":"{ca} mg/L Ca²⁺ वाले जल में साबुन से धुलाई होती है। हर Ca²⁺ आयन साबुन के 2 आयन मैल में बदलता है। {v} L में कितना साबुन (306 ग्राम/मोल) व्यर्थ जाता है?",
  "s3a":"{ca} mg/L ÷ 40 = {n} मिलीमोल/L Ca²⁺ → 2 × {n} = {s} मिलीमोल/L साबुन व्यर्थ",
  "q4":"एक धुलाई में अपमार्जक के {n} अणु हैं। यदि लगभग 60 अणु एक मिसेल बनाते हैं, तो कितने मिसेल बन सकते हैं?",
  "u.mol":"{n} मोल","s4a":"मिसेल = अणु ÷ 60"
 },
 te:{
   "sw.ex_plates":"జిడ్డు పళ్లాలు కడగడం.","sw.ex_scum":"బకెట్‌లో సబ్బుతో కడగడం.","sw.ex_shampoo":"షాంపూతో జుట్టు కడగడం.","sw.ex_laundry":"యంత్రంలో బట్టలు ఉతకడం.","sw.boardDet":"బోర్డుపై: లీటరుకు {ca} mg (మిల్లీగ్రాములు) కాల్షియం ఉన్న {V} L నీటిలో {m} g డిటర్జెంట్.","sw.boardSoap":"బోర్డుపై: లీటరుకు {ca} mg (మిల్లీగ్రాములు) కాల్షియం ఉన్న {V} L నీటిలో {m} g సబ్బు.","sw.idea":"నూనె, నీరు కలవవు, కాబట్టి నీరు ఒక్కటే జిడ్డును కడగలేదు. సబ్బు లేదా డిటర్జెంట్ అణువుకు నూనెను ఇష్టపడే <b>తోక</b>, నీటిని ఇష్టపడే <b>తల</b> ఉంటాయి. సుమారు 60 అణువులు ఒక నూనె బిందువును చుట్టి, తోకలు లోపల, తలలు బయట ఉండేలా <b>మిసెల్</b> అనే బంతిగా చేస్తాయి, అది కడిగేటప్పుడు పోతుంది.","sw.det":"డిటర్జెంట్ కాల్షియంతో చర్య జరపదు, కాబట్టి <b>ఏదీ వృథా కాదు</b>: మొత్తం {m} g కఠిన జలంలో కూడా శుభ్రం చేయగలవు.","sw.noCa":"ఈ నీటిలో కాల్షియం లేదు, కాబట్టి సబ్బు వృథా కాదు: అంతా శుభ్రం చేయగలదు.","sw.allScum":"కాల్షియం సబ్బును బూడిద రంగు <b>మడ్డి</b>గా మారుస్తుంది. ఈ నీరు {need} g వృథా చేయగలదు, మన దగ్గరి {m} g కంటే ఎక్కువ, కాబట్టి <b>సబ్బు అంతా మడ్డి అవుతుంది</b>, శుభ్రం చేయడానికి ఏమీ మిగలదు. ఎక్కువ సబ్బు లేదా మృదు జలం వాడు.","sw.scum":"కాల్షియం సబ్బును బూడిద రంగు <b>మడ్డి</b>గా మారుస్తుంది: ప్రతి కాల్షియం 2 సబ్బు అణువులను తీసుకుంటుంది. ఇక్కడ <b>{lost} g</b> వృథా అవుతుంది, శుభ్రం చేయడానికి {eff} g మిగులుతుంది.","sw.count":"{eff} g ÷ మోల్‌కు {M} g × 6 × 10²³ (ఒక మోల్‌లోని అణువులు, ఒక స్థిర పొట్లం) ≈ <b>{N} శుభ్రపరిచే అణువులు</b>, ÷ 60 ≈ {mic} మిసెల్లు.","sw.tryDet":"ప్రయత్నించు: శుభ్రపరిచే దాన్ని సబ్బు 🧼 కి మార్చి, నీటిలో బూడిద రంగు మడ్డి రావడం చూడు.","sw.trySoap":"ప్రయత్నించు: కాల్షియంను 0 కి లాగి, బూడిద రంగు మడ్డి మాయమవడం చూడు.",
  "name":"సబ్బులు, డిటర్జెంట్లు (మిసెల్లు)",
  "fsub":"సబ్బు అణువుకు నీటిని ఇష్టపడే తల, నూనెను ఇష్టపడే తోక ఉంటాయి; సుమారు 60 అణువులు నూనె బిందువును చుట్టి మిసెల్ ఏర్పరుస్తాయి",
  "idea":"నూనె, నీరు కలవవు, అందుకే నీటితో మాత్రమే జిడ్డు పోదు. సబ్బు లేదా డిటర్జెంట్ అణువుకు నూనెలో కరిగే పొడవైన హైడ్రోకార్బన్ తోక, నీటిలో ఉండే ఆవేశిత తల ఉంటాయి. తోకలు నూనె బిందువులోకి చొచ్చుకుపోతాయి, తలలు బయటకు చూస్తాయి: ఈ బంతిని మిసెల్ అంటారు, అది కడిగితే పోతుంది. కఠిన జలంలో సబ్బు వృథా అవుతుంది: Ca²⁺ అయాన్లు దాన్ని మడ్డిగా మారుస్తాయి. డిటర్జెంట్లు మడ్డి చేయవు.",
  "p.m":"సబ్బు లేదా డిటర్జెంట్ ద్రవ్యరాశి","p.V":"నీరు","p.ca":"నీటిలో కాల్షియం Ca²⁺","p.k":"శుభ్రపరిచే పదార్థం",
  "ex.plates":"🍽️ జిడ్డు పళ్లాలు కడగడం","ex.scum":"🪣 బకెట్‌లో సబ్బు మడ్డి","ex.shampoo":"💇 సెలూన్‌లో షాంపూ","ex.laundry":"👕 వాషింగ్ మెషిన్‌లో డిటర్జెంట్",
  "w.soap":"సబ్బు 🧼","w.det":"డిటర్జెంట్ 🧴",
  "v.lost":"మడ్డిగా వృథా","v.eff":"శుభ్రతకు మిగిలింది","v.n":"శుభ్రపరిచే అణువులు","v.mic":"మిసెల్లు (సుమారు)",
  "t1s":"{v} L నీటిలో {m} g సబ్బు: శుభ్రతకు మిగిలిన సబ్బులో సుమారు {n} అణువులు, సుమారు {k} మిసెల్లకు సరిపోతాయి.",
  "t1d":"{v} L నీటిలో {m} g డిటర్జెంట్‌లో సుమారు {n} అణువులు, సుమారు {k} మిసెల్లకు సరిపోతాయి.",
  "t2s":"{ca} mg/L Ca²⁺ తో, ప్రతి Ca²⁺ అయాన్ 2 సబ్బు అయాన్లను బూడిద మడ్డిగా తీసేస్తుంది: శుభ్రత మొదలయ్యే ముందే {l} g సబ్బు వృథా.",
  "t2all":"సబ్బంతా మడ్డిగా మారింది (ఈ నీరు {l} g వరకు వృథా చేయగలదు): జిడ్డు తీయడానికి మిసెల్లు మిగల్లేదు. ఎక్కువ సబ్బు లేదా మృదు జలం కావాలి.",
  "t2soft":"ఈ నీటిలో Ca²⁺ లేదు, కాబట్టి సబ్బు మడ్డిగా వృథా కాదు: అంతా శుభ్రం చేయగలదు.",
  "t2d":"డిటర్జెంట్ తల (–SO₃⁻) Ca²⁺ తో మడ్డి చేయదు, కాబట్టి {ca} mg/L కాల్షియంలో కూడా అంతే బాగా శుభ్రం చేస్తుంది.",
  "t3":"అడగండి: నీటితో మాత్రమే పళ్లెంలోని నూనె ఎందుకు పోదు? (నూనె, నీరు కలవవు. సబ్బు తోకలు నూనెలో కరుగుతాయి, తలలు నీటిలో ఉంటాయి, కాబట్టి నూనె మిసెల్లలో కొట్టుకుపోతుంది.)",
  "t4.plates":"పాత్రలు కడిగే ద్రవం ఒక డిటర్జెంట్: కఠిన జలంలోనూ జిడ్డు తీస్తుంది. గోరువెచ్చని నీరు సహాయపడుతుంది, జిడ్డు మెత్తబడి మిసెల్లు త్వరగా ఏర్పడతాయి.",
  "t4.scum":"బకెట్ లేదా తొట్టిలో బూడిద రంగు వలయం మడ్డి: సబ్బు Ca²⁺ ను కలిసినప్పుడు ఏర్పడే కాల్షియం స్టియరేట్. ఇది సబ్బును వృథా చేస్తుంది, కడగడం కష్టం.",
  "t4.shampoo":"షాంపూ తేలికపాటి డిటర్జెంట్, అందుకే కఠిన జలంలోనూ నురుగు ఇస్తుంది. మిసెల్లు జుట్టు నుండి నూనె, మురికి తీస్తాయి; నీరు వాటిని కొట్టుకుపోతుంది.",
  "t4.laundry":"బట్టల డిటర్జెంట్ కఠిన జలంలో నురుగు ఇస్తుంది, మురికిని మిసెల్లలో పట్టి ఉంచి బట్టలపై తిరిగి పడనివ్వదు. అవసరానికి మించి వేస్తే వృథానే.",
  "c.plates":"జిడ్డు పళ్లాలు","c.bucket":"బకెట్‌లో సబ్బు","c.hair":"జుట్టుకు షాంపూ","c.machine":"బట్టలు ఉతికే యంత్రం",
  "c.close":"మిసెల్ దగ్గరగా","c.oil":"నూనె","c.allscum":"సబ్బంతా → మడ్డి","c.none":"సబ్బు లేదు",
  "c.head":"తల: నీటి ప్రియం","c.tail":"తోక: నూనె ప్రియం","c.scum":"మడ్డి","c.cleans":"శుభ్రత",
  "q1s":"బోర్డుపై: {v} L నీటిలో {m} g సబ్బు (సోడియం స్టియరేట్, M = 306 గ్రా/మోల్), నీటిలో {ca} mg/L Ca²⁺. శుభ్రతకు ఎన్ని సబ్బు అణువులు మిగిలాయి, అవి సుమారు ఎన్ని మిసెల్లు (ఒక్కోదానికి 60) ఏర్పరుస్తాయి?",
  "q1d":"బోర్డుపై: {v} L నీటిలో {m} g డిటర్జెంట్ (M = 288 గ్రా/మోల్), నీటిలో {ca} mg/L Ca²⁺. ఇవి ఎన్ని అణువులు, సుమారు ఎన్ని మిసెల్లు (ఒక్కోదానికి 60) ఏర్పరుస్తాయి?",
  "s1d":"డిటర్జెంట్ Ca²⁺ తో మడ్డి చేయదు: ఏమీ వృథా కాదు",
  "a1":"సుమారు {n} అణువులు → సుమారు {k} మిసెల్లు",
  "q2":"{m} g సోడియం స్టియరేట్ సబ్బులో (M = 306 గ్రా/మోల్) ఎన్ని అణువులు ఉంటాయి?",
  "q3":"{ca} mg/L Ca²⁺ ఉన్న నీటితో సబ్బుతో ఉతుకుతారు. ప్రతి Ca²⁺ అయాన్ 2 సబ్బు అయాన్లను మడ్డిగా తీసేస్తుంది. {v} L లో ఎంత సబ్బు (306 గ్రా/మోల్) వృథా?",
  "s3a":"{ca} mg/L ÷ 40 = {n} మిల్లీమోల్/L Ca²⁺ → 2 × {n} = {s} మిల్లీమోల్/L సబ్బు వృథా",
  "q4":"ఒక ఉతుకులో {n} డిటర్జెంట్ అణువులు ఉన్నాయి. సుమారు 60 అణువులు ఒక మిసెల్ చేస్తే, ఎన్ని మిసెల్లు ఏర్పడగలవు?",
  "u.mol":"{n} మోల్","s4a":"మిసెల్లు = అణువులు ÷ 60"
 },
 ta:{
   "sw.ex_plates":"பிசுக்கான தட்டுகளைக் கழுவுதல்.","sw.ex_scum":"வாளியில் சோப்புடன் கழுவுதல்.","sw.ex_shampoo":"ஷாம்பூவால் தலைமுடியைக் கழுவுதல்.","sw.ex_laundry":"இயந்திரத்தில் துணி துவைத்தல்.","sw.boardDet":"பலகையில்: லிட்டருக்கு {ca} mg (மில்லிகிராம்) கால்சியம் உள்ள {V} L நீரில் {m} g சலவைத்தூள்.","sw.boardSoap":"பலகையில்: லிட்டருக்கு {ca} mg (மில்லிகிராம்) கால்சியம் உள்ள {V} L நீரில் {m} g சோப்பு.","sw.idea":"எண்ணெயும் நீரும் கலப்பதில்லை, எனவே நீர் மட்டும் பிசுக்கைக் கழுவ முடியாது. சோப்பு அல்லது சலவைத்தூள் மூலக்கூறுக்கு எண்ணெயை விரும்பும் <b>வால்</b>, நீரை விரும்பும் <b>தலை</b> உண்டு. சுமார் 60 மூலக்கூறுகள் ஓர் எண்ணெய்த் துளியைச் சூழ்ந்து, வால்கள் உள்ளே, தலைகள் வெளியே, <b>மைசெல்</b> என்ற பந்தாக்கி, அது அலசும்போது போய்விடுகிறது.","sw.det":"சலவைத்தூள் கால்சியத்துடன் வினைபுரிவதில்லை, எனவே <b>எதுவும் வீணாவதில்லை</b>: முழு {m} g உம் கடின நீரிலும் சுத்தம் செய்யும்.","sw.noCa":"இந்த நீரில் கால்சியம் இல்லை, எனவே சோப்பு வீணாவதில்லை: முழுவதும் சுத்தம் செய்யும்.","sw.allScum":"கால்சியம் சோப்பைச் சாம்பல் நிறக் <b>கசடாக</b> மாற்றுகிறது. இந்த நீர் {need} g ஐ வீணாக்கக்கூடும், நம்மிடம் உள்ள {m} g ஐ விட அதிகம், எனவே <b>முழுச் சோப்பும் கசடாகிறது</b>, சுத்தம் செய்ய எதுவும் மிஞ்சாது. அதிகச் சோப்பு அல்லது மென்னீர் பயன்படுத்து.","sw.scum":"கால்சியம் சோப்பைச் சாம்பல் நிறக் <b>கசடாக</b> மாற்றுகிறது: ஒவ்வொரு கால்சியமும் 2 சோப்பு மூலக்கூறுகளை எடுக்கிறது. இங்கே <b>{lost} g</b> வீணாகிறது, சுத்தம் செய்ய {eff} g மிஞ்சுகிறது.","sw.count":"{eff} g ÷ மோலுக்கு {M} g × 6 × 10²³ (ஒரு மோலில் உள்ள மூலக்கூறுகள், நிலையான பொதி) ≈ <b>{N} சுத்தம் செய்யும் மூலக்கூறுகள்</b>, ÷ 60 ≈ {mic} மைசெல்கள்.","sw.tryDet":"செய்து பார்: சுத்தம் செய்யும் பொருளைச் சோப்பு 🧼 ஆக மாற்றி, நீரில் சாம்பல் நிறக் கசடு தோன்றுவதைப் பார்.","sw.trySoap":"செய்து பார்: கால்சியத்தை 0 வரை இழுத்து, சாம்பல் நிறக் கசடு மறைவதைப் பார்.",
  "name":"சோப்புகளும் சலவைத்தூள்களும் (மைசெல்கள்)",
  "fsub":"சோப்பு மூலக்கூறுக்கு நீரை விரும்பும் தலையும் எண்ணெயை விரும்பும் வாலும் உண்டு; சுமார் 60 மூலக்கூறுகள் எண்ணெய்த் துளியைச் சூழ்ந்து மைசெல் ஆகின்றன",
  "idea":"எண்ணெயும் நீரும் கலக்காது, எனவே நீரால் மட்டும் பிசுக்கு போகாது. சோப்பு அல்லது சலவைத்தூள் மூலக்கூறின் நீண்ட ஹைட்ரோகார்பன் வால் எண்ணெயில் கரைகிறது, மின்னூட்டத் தலை நீரில் இருக்கிறது. வால்கள் எண்ணெய்த் துளிக்குள் புகுகின்றன, தலைகள் வெளியே நோக்குகின்றன: இந்தப் பந்து மைசெல் எனப்படும், அது அலசினால் போய்விடும். கடின நீரில் சோப்பு வீணாகிறது: Ca²⁺ அயனிகள் அதைக் கசடாக மாற்றுகின்றன. சலவைத்தூள்கள் கசடு உருவாக்காது.",
  "p.m":"சோப்பு அல்லது சலவைத்தூளின் நிறை","p.V":"நீர்","p.ca":"நீரில் கால்சியம் Ca²⁺","p.k":"சுத்தப்படுத்தி",
  "ex.plates":"🍽️ பிசுக்கான தட்டுகள் கழுவுதல்","ex.scum":"🪣 வாளியில் சோப்புக் கசடு","ex.shampoo":"💇 முடிதிருத்தகத்தில் ஷாம்பு","ex.laundry":"👕 சலவை இயந்திரத்தில் சலவைத்தூள்",
  "w.soap":"சோப்பு 🧼","w.det":"சலவைத்தூள் 🧴",
  "v.lost":"கசடாக வீண்","v.eff":"சுத்தம் செய்ய மீதம்","v.n":"சுத்தம் செய்யும் மூலக்கூறுகள்","v.mic":"மைசெல்கள் (சுமார்)",
  "t1s":"{v} L நீரில் {m} g சோப்பு: சுத்தம் செய்ய மீதமுள்ள சோப்பில் சுமார் {n} மூலக்கூறுகள், சுமார் {k} மைசெல்களுக்குப் போதும்.",
  "t1d":"{v} L நீரில் {m} g சலவைத்தூளில் சுமார் {n} மூலக்கூறுகள், சுமார் {k} மைசெல்களுக்குப் போதும்.",
  "t2s":"{ca} mg/L Ca²⁺ உடன், ஒவ்வொரு Ca²⁺ அயனியும் 2 சோப்பு அயனிகளைச் சாம்பல் கசடாக எடுத்துவிடுகிறது: சுத்தம் தொடங்கும் முன்பே {l} g சோப்பு வீண்.",
  "t2all":"சோப்பு முழுவதும் கசடாகிவிட்டது (இந்த நீர் {l} g வரை வீணாக்கும்): பிசுக்கை நீக்க மைசெல் எதுவும் இல்லை. அதிக சோப்பு அல்லது மென் நீர் தேவை.",
  "t2soft":"இந்த நீரில் Ca²⁺ இல்லை, எனவே சோப்பு கசடாக வீணாவதில்லை: முழுவதும் சுத்தம் செய்யும்.",
  "t2d":"சலவைத்தூளின் தலை (–SO₃⁻) Ca²⁺ உடன் கசடு உருவாக்காது, எனவே {ca} mg/L கால்சியத்திலும் அதே அளவு நன்றாகச் சுத்தம் செய்யும்.",
  "t3":"கேளுங்கள்: நீரால் மட்டும் தட்டிலுள்ள எண்ணெய் ஏன் போவதில்லை? (எண்ணெயும் நீரும் கலக்காது. சோப்பு வால்கள் எண்ணெயில் கரைகின்றன, தலைகள் நீரில் இருக்கின்றன, எனவே எண்ணெய் மைசெல்களுக்குள் அடித்துச் செல்லப்படுகிறது.)",
  "t4.plates":"பாத்திரம் கழுவும் திரவம் ஒரு சலவைத்தூள் வகை: கடின நீரிலும் பிசுக்கை நீக்கும். வெதுவெதுப்பான நீர் உதவும், பிசுக்கு மென்மையாகி மைசெல்கள் விரைவில் உருவாகும்.",
  "t4.scum":"வாளி அல்லது தொட்டியில் உள்ள சாம்பல் வளையம் கசடு: சோப்பு Ca²⁺ ஐச் சந்திக்கும்போது உருவாகும் கால்சியம் ஸ்டியரேட். இது சோப்பை வீணாக்கும், அலசுவது கடினம்.",
  "t4.shampoo":"ஷாம்பு மென்மையான சலவைத்தூள் வகை, எனவே கடின நீரிலும் நுரைக்கும். மைசெல்கள் முடியிலிருந்து எண்ணெயையும் அழுக்கையும் எடுக்கின்றன; நீர் அவற்றை அடித்துச் செல்கிறது.",
  "t4.laundry":"துணி சலவைத்தூள் கடின நீரில் நுரைக்கும், அழுக்கை மைசெல்களில் பிடித்து வைத்துத் துணியில் மீண்டும் படியவிடாது. தேவைக்கு மேல் போடுவது வீண்.",
  "c.plates":"பிசுக்கான தட்டுகள்","c.bucket":"வாளியில் சோப்பு","c.hair":"முடியில் ஷாம்பு","c.machine":"சலவை இயந்திரம்",
  "c.close":"மைசெல் அருகில்","c.oil":"எண்ணெய்","c.allscum":"சோப்பு முழுதும் → கசடு","c.none":"சோப்பு இல்லை",
  "c.head":"தலை: நீர் விருப்பம்","c.tail":"வால்: எண்ணெய் விருப்பம்","c.scum":"கசடு","c.cleans":"சுத்தம்",
  "q1s":"பலகையில்: {v} L நீரில் {m} g சோப்பு (சோடியம் ஸ்டியரேட், M = 306 கி/மோல்), நீரில் {ca} mg/L Ca²⁺. சுத்தம் செய்ய எத்தனை சோப்பு மூலக்கூறுகள் மீதம், அவை சுமார் எத்தனை மைசெல்கள் (ஒவ்வொன்றும் 60) உருவாக்கும்?",
  "q1d":"பலகையில்: {v} L நீரில் {m} g சலவைத்தூள் (M = 288 கி/மோல்), நீரில் {ca} mg/L Ca²⁺. இவை எத்தனை மூலக்கூறுகள், சுமார் எத்தனை மைசெல்கள் (ஒவ்வொன்றும் 60) உருவாக்கும்?",
  "s1d":"சலவைத்தூள் Ca²⁺ உடன் கசடு உருவாக்காது: எதுவும் வீணாகாது",
  "a1":"சுமார் {n} மூலக்கூறுகள் → சுமார் {k} மைசெல்கள்",
  "q2":"{m} g சோடியம் ஸ்டியரேட் சோப்பில் (M = 306 கி/மோல்) எத்தனை மூலக்கூறுகள் உள்ளன?",
  "q3":"{ca} mg/L Ca²⁺ உள்ள நீரில் சோப்பால் துவைக்கிறார்கள். ஒவ்வொரு Ca²⁺ அயனியும் 2 சோப்பு அயனிகளைக் கசடாக்குகிறது. {v} L இல் எவ்வளவு சோப்பு (306 கி/மோல்) வீண்?",
  "s3a":"{ca} mg/L ÷ 40 = {n} மில்லிமோல்/L Ca²⁺ → 2 × {n} = {s} மில்லிமோல்/L சோப்பு வீண்",
  "q4":"ஒரு சலவையில் {n} சலவைத்தூள் மூலக்கூறுகள் உள்ளன. சுமார் 60 மூலக்கூறுகள் ஒரு மைசெல் ஆனால், எத்தனை மைசெல்கள் உருவாகும்?",
  "u.mol":"{n} மோல்","s4a":"மைசெல்கள் = மூலக்கூறுகள் ÷ 60"
 },
 kn:{
   "sw.ex_plates":"ಜಿಡ್ಡಿನ ತಟ್ಟೆಗಳನ್ನು ತೊಳೆಯುವುದು.","sw.ex_scum":"ಬಕೆಟ್‌ನಲ್ಲಿ ಸಾಬೂನಿನಿಂದ ತೊಳೆಯುವುದು.","sw.ex_shampoo":"ಶಾಂಪೂವಿನಿಂದ ಕೂದಲು ತೊಳೆಯುವುದು.","sw.ex_laundry":"ಯಂತ್ರದಲ್ಲಿ ಬಟ್ಟೆ ಒಗೆಯುವುದು.","sw.boardDet":"ಫಲಕದಲ್ಲಿ: ಲೀಟರ್‌ಗೆ {ca} mg (ಮಿಲಿಗ್ರಾಂ) ಕ್ಯಾಲ್ಸಿಯಂ ಇರುವ {V} L ನೀರಿನಲ್ಲಿ {m} g ಮಾರ್ಜಕ.","sw.boardSoap":"ಫಲಕದಲ್ಲಿ: ಲೀಟರ್‌ಗೆ {ca} mg (ಮಿಲಿಗ್ರಾಂ) ಕ್ಯಾಲ್ಸಿಯಂ ಇರುವ {V} L ನೀರಿನಲ್ಲಿ {m} g ಸಾಬೂನು.","sw.idea":"ಎಣ್ಣೆ ಮತ್ತು ನೀರು ಬೆರೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನೀರು ಮಾತ್ರ ಜಿಡ್ಡನ್ನು ತೊಳೆಯಲಾರದು. ಸಾಬೂನು ಅಥವಾ ಮಾರ್ಜಕದ ಅಣುವಿಗೆ ಎಣ್ಣೆ ಪ್ರಿಯ <b>ಬಾಲ</b> ಮತ್ತು ನೀರು ಪ್ರಿಯ <b>ತಲೆ</b> ಇದೆ. ಸುಮಾರು 60 ಅಣುಗಳು ಒಂದು ಎಣ್ಣೆ ಹನಿಯನ್ನು ಸುತ್ತಿ, ಬಾಲ ಒಳಗೆ, ತಲೆ ಹೊರಗೆ, <b>ಮಿಸೆಲ್</b> ಎಂಬ ಚೆಂಡಾಗಿ ಮಾಡುತ್ತವೆ, ಅದು ತೊಳೆದಾಗ ಹೋಗುತ್ತದೆ.","sw.det":"ಮಾರ್ಜಕ ಕ್ಯಾಲ್ಸಿಯಂ ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಏನೂ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ</b>: ಎಲ್ಲ {m} g ಗಡಸು ನೀರಿನಲ್ಲೂ ಸ್ವಚ್ಛಗೊಳಿಸಬಲ್ಲದು.","sw.noCa":"ಈ ನೀರಿನಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸಾಬೂನು ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ: ಎಲ್ಲವೂ ಸ್ವಚ್ಛಗೊಳಿಸಬಲ್ಲದು.","sw.allScum":"ಕ್ಯಾಲ್ಸಿಯಂ ಸಾಬೂನನ್ನು ಬೂದು <b>ಕಲ್ಮಶ</b>ವಾಗಿಸುತ್ತದೆ. ಈ ನೀರು {need} g ವ್ಯರ್ಥ ಮಾಡಬಹುದು, ನಮ್ಮ ಬಳಿಯ {m} g ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ <b>ಎಲ್ಲ ಸಾಬೂನು ಕಲ್ಮಶವಾಗುತ್ತದೆ</b>, ಸ್ವಚ್ಛಗೊಳಿಸಲು ಏನೂ ಉಳಿಯದು. ಹೆಚ್ಚು ಸಾಬೂನು ಅಥವಾ ಮೃದು ನೀರು ಬಳಸು.","sw.scum":"ಕ್ಯಾಲ್ಸಿಯಂ ಸಾಬೂನನ್ನು ಬೂದು <b>ಕಲ್ಮಶ</b>ವಾಗಿಸುತ್ತದೆ: ಪ್ರತಿ ಕ್ಯಾಲ್ಸಿಯಂ 2 ಸಾಬೂನು ಅಣುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಇಲ್ಲಿ <b>{lost} g</b> ವ್ಯರ್ಥವಾಗುತ್ತದೆ, ಸ್ವಚ್ಛಗೊಳಿಸಲು {eff} g ಉಳಿಯುತ್ತದೆ.","sw.count":"{eff} g ÷ ಮೋಲ್‌ಗೆ {M} g × 6 × 10²³ (ಒಂದು ಮೋಲ್‌ನ ಅಣುಗಳು, ನಿಗದಿತ ಪೊಟ್ಟಣ) ≈ <b>{N} ಸ್ವಚ್ಛಗೊಳಿಸುವ ಅಣುಗಳು</b>, ÷ 60 ≈ {mic} ಮಿಸೆಲ್‌ಗಳು.","sw.tryDet":"ಮಾಡಿ ನೋಡು: ಸ್ವಚ್ಛಕವನ್ನು ಸಾಬೂನು 🧼 ಗೆ ಬದಲಿಸಿ, ನೀರಿನಲ್ಲಿ ಬೂದು ಕಲ್ಮಶ ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡು.","sw.trySoap":"ಮಾಡಿ ನೋಡು: ಕ್ಯಾಲ್ಸಿಯಂ ಅನ್ನು 0 ಗೆ ಎಳೆದು, ಬೂದು ಕಲ್ಮಶ ಮಾಯವಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸಾಬೂನುಗಳು ಮತ್ತು ಮಾರ್ಜಕಗಳು (ಮಿಸೆಲ್‌ಗಳು)",
  "fsub":"ಸಾಬೂನು ಅಣುವಿಗೆ ನೀರನ್ನು ಇಷ್ಟಪಡುವ ತಲೆ ಮತ್ತು ಎಣ್ಣೆಯನ್ನು ಇಷ್ಟಪಡುವ ಬಾಲ ಇದೆ; ಸುಮಾರು 60 ಅಣುಗಳು ಎಣ್ಣೆಯ ಹನಿಯನ್ನು ಸುತ್ತಿ ಮಿಸೆಲ್ ಆಗುತ್ತವೆ",
  "idea":"ಎಣ್ಣೆ ಮತ್ತು ನೀರು ಬೆರೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನೀರಿನಿಂದಲೇ ಜಿಡ್ಡು ಹೋಗುವುದಿಲ್ಲ. ಸಾಬೂನು ಅಥವಾ ಮಾರ್ಜಕದ ಅಣುವಿನ ಉದ್ದ ಹೈಡ್ರೋಕಾರ್ಬನ್ ಬಾಲ ಎಣ್ಣೆಯಲ್ಲಿ ಕರಗುತ್ತದೆ, ಆವೇಶಿತ ತಲೆ ನೀರಿನಲ್ಲಿ ಇರುತ್ತದೆ. ಬಾಲಗಳು ಎಣ್ಣೆಯ ಹನಿಯೊಳಗೆ ತೂರುತ್ತವೆ, ತಲೆಗಳು ಹೊರಗೆ ನೋಡುತ್ತವೆ: ಈ ಚೆಂಡನ್ನು ಮಿಸೆಲ್ ಎನ್ನುತ್ತಾರೆ, ಅದು ತೊಳೆದರೆ ಹೋಗುತ್ತದೆ. ಗಡಸು ನೀರಿನಲ್ಲಿ ಸಾಬೂನು ವ್ಯರ್ಥ: Ca²⁺ ಅಯಾನುಗಳು ಅದನ್ನು ಕಲ್ಮಶವಾಗಿಸುತ್ತವೆ. ಮಾರ್ಜಕಗಳು ಕಲ್ಮಶ ಮಾಡುವುದಿಲ್ಲ.",
  "p.m":"ಸಾಬೂನು ಅಥವಾ ಮಾರ್ಜಕದ ರಾಶಿ","p.V":"ನೀರು","p.ca":"ನೀರಿನಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ Ca²⁺","p.k":"ಶುಚಿಕಾರಕ",
  "ex.plates":"🍽️ ಜಿಡ್ಡಿನ ತಟ್ಟೆ ತೊಳೆಯುವುದು","ex.scum":"🪣 ಬಕೆಟ್‌ನಲ್ಲಿ ಸಾಬೂನಿನ ಕಲ್ಮಶ","ex.shampoo":"💇 ಸಲೂನ್‌ನಲ್ಲಿ ಶಾಂಪೂ","ex.laundry":"👕 ವಾಷಿಂಗ್ ಮೆಷಿನ್‌ನಲ್ಲಿ ಮಾರ್ಜಕ",
  "w.soap":"ಸಾಬೂನು 🧼","w.det":"ಮಾರ್ಜಕ 🧴",
  "v.lost":"ಕಲ್ಮಶವಾಗಿ ವ್ಯರ್ಥ","v.eff":"ಶುಚಿಗೆ ಉಳಿದದ್ದು","v.n":"ಶುಚಿಗೊಳಿಸುವ ಅಣುಗಳು","v.mic":"ಮಿಸೆಲ್‌ಗಳು (ಸುಮಾರು)",
  "t1s":"{v} L ನೀರಿನಲ್ಲಿ {m} g ಸಾಬೂನು: ಶುಚಿಗೆ ಉಳಿದ ಸಾಬೂನಿನಲ್ಲಿ ಸುಮಾರು {n} ಅಣುಗಳು, ಸುಮಾರು {k} ಮಿಸೆಲ್‌ಗಳಿಗೆ ಸಾಕು.",
  "t1d":"{v} L ನೀರಿನಲ್ಲಿ {m} g ಮಾರ್ಜಕದಲ್ಲಿ ಸುಮಾರು {n} ಅಣುಗಳು, ಸುಮಾರು {k} ಮಿಸೆಲ್‌ಗಳಿಗೆ ಸಾಕು.",
  "t2s":"{ca} mg/L Ca²⁺ ಇದ್ದಾಗ, ಪ್ರತಿ Ca²⁺ ಅಯಾನು 2 ಸಾಬೂನು ಅಯಾನುಗಳನ್ನು ಬೂದು ಕಲ್ಮಶವಾಗಿ ತೆಗೆಯುತ್ತದೆ: ಶುಚಿ ಆರಂಭವಾಗುವ ಮೊದಲೇ {l} g ಸಾಬೂನು ವ್ಯರ್ಥ.",
  "t2all":"ಎಲ್ಲಾ ಸಾಬೂನು ಕಲ್ಮಶವಾಯಿತು (ಈ ನೀರು {l} g ವರೆಗೆ ವ್ಯರ್ಥ ಮಾಡಬಹುದು): ಜಿಡ್ಡು ತೆಗೆಯಲು ಮಿಸೆಲ್ ಉಳಿದಿಲ್ಲ. ಹೆಚ್ಚು ಸಾಬೂನು ಅಥವಾ ಮೃದು ನೀರು ಬೇಕು.",
  "t2soft":"ಈ ನೀರಿನಲ್ಲಿ Ca²⁺ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸಾಬೂನು ಕಲ್ಮಶವಾಗಿ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ: ಎಲ್ಲವೂ ಶುಚಿಗೊಳಿಸಬಹುದು.",
  "t2d":"ಮಾರ್ಜಕದ ತಲೆ (–SO₃⁻) Ca²⁺ ಜೊತೆ ಕಲ್ಮಶ ಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ {ca} mg/L ಕ್ಯಾಲ್ಸಿಯಂನಲ್ಲೂ ಅಷ್ಟೇ ಚೆನ್ನಾಗಿ ಶುಚಿಗೊಳಿಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ನೀರಿನಿಂದಲೇ ತಟ್ಟೆಯ ಎಣ್ಣೆ ಏಕೆ ಹೋಗುವುದಿಲ್ಲ? (ಎಣ್ಣೆ ಮತ್ತು ನೀರು ಬೆರೆಯುವುದಿಲ್ಲ. ಸಾಬೂನಿನ ಬಾಲಗಳು ಎಣ್ಣೆಯಲ್ಲಿ ಕರಗುತ್ತವೆ, ತಲೆಗಳು ನೀರಿನಲ್ಲಿ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಣ್ಣೆ ಮಿಸೆಲ್‌ಗಳೊಳಗೆ ಕೊಚ್ಚಿಹೋಗುತ್ತದೆ.)",
  "t4.plates":"ಪಾತ್ರೆ ತೊಳೆಯುವ ದ್ರವ ಒಂದು ಮಾರ್ಜಕ: ಗಡಸು ನೀರಿನಲ್ಲೂ ಜಿಡ್ಡು ತೆಗೆಯುತ್ತದೆ. ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರು ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಜಿಡ್ಡು ಮೆತ್ತಗಾಗಿ ಮಿಸೆಲ್‌ಗಳು ಬೇಗ ಆಗುತ್ತವೆ.",
  "t4.scum":"ಬಕೆಟ್ ಅಥವಾ ತೊಟ್ಟಿಯ ಬೂದು ಬಳೆ ಕಲ್ಮಶ: ಸಾಬೂನು Ca²⁺ ಅನ್ನು ಸೇರಿದಾಗ ಆಗುವ ಕ್ಯಾಲ್ಸಿಯಂ ಸ್ಟಿಯರೇಟ್. ಇದು ಸಾಬೂನನ್ನು ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ, ತೊಳೆಯುವುದು ಕಷ್ಟ.",
  "t4.shampoo":"ಶಾಂಪೂ ಸೌಮ್ಯ ಮಾರ್ಜಕ, ಆದ್ದರಿಂದ ಗಡಸು ನೀರಿನಲ್ಲೂ ನೊರೆ ಕೊಡುತ್ತದೆ. ಮಿಸೆಲ್‌ಗಳು ಕೂದಲಿನಿಂದ ಎಣ್ಣೆ ಮತ್ತು ಕೊಳೆ ತೆಗೆಯುತ್ತವೆ; ನೀರು ಅವನ್ನು ಕೊಚ್ಚಿಕೊಂಡು ಹೋಗುತ್ತದೆ.",
  "t4.laundry":"ಬಟ್ಟೆಯ ಮಾರ್ಜಕ ಗಡಸು ನೀರಿನಲ್ಲಿ ನೊರೆ ಕೊಡುತ್ತದೆ, ಕೊಳೆಯನ್ನು ಮಿಸೆಲ್‌ಗಳಲ್ಲಿ ಹಿಡಿದು ಬಟ್ಟೆಯ ಮೇಲೆ ಮತ್ತೆ ಕೂರಲು ಬಿಡುವುದಿಲ್ಲ. ಅಗತ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಹಾಕಿದರೆ ವ್ಯರ್ಥ.",
  "c.plates":"ಜಿಡ್ಡಿನ ತಟ್ಟೆಗಳು","c.bucket":"ಬಕೆಟ್‌ನಲ್ಲಿ ಸಾಬೂನು","c.hair":"ಕೂದಲಿಗೆ ಶಾಂಪೂ","c.machine":"ಬಟ್ಟೆ ಒಗೆಯುವ ಯಂತ್ರ",
  "c.close":"ಮಿಸೆಲ್ ಹತ್ತಿರದಿಂದ","c.oil":"ಎಣ್ಣೆ","c.allscum":"ಎಲ್ಲಾ ಸಾಬೂನು → ಕಲ್ಮಶ","c.none":"ಸಾಬೂನು ಇಲ್ಲ",
  "c.head":"ತಲೆ: ನೀರು ಪ್ರಿಯ","c.tail":"ಬಾಲ: ಎಣ್ಣೆ ಪ್ರಿಯ","c.scum":"ಕಲ್ಮಶ","c.cleans":"ಶುಚಿ",
  "q1s":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {v} L ನೀರಿನಲ್ಲಿ {m} g ಸಾಬೂನು (ಸೋಡಿಯಂ ಸ್ಟಿಯರೇಟ್, M = 306 ಗ್ರಾಂ/ಮೋಲ್), ನೀರಿನಲ್ಲಿ {ca} mg/L Ca²⁺. ಶುಚಿಗೆ ಎಷ್ಟು ಸಾಬೂನು ಅಣುಗಳು ಉಳಿದಿವೆ, ಅವು ಸುಮಾರು ಎಷ್ಟು ಮಿಸೆಲ್‌ಗಳನ್ನು (ಪ್ರತಿಯೊಂದಕ್ಕೆ 60) ಮಾಡಬಲ್ಲವು?",
  "q1d":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {v} L ನೀರಿನಲ್ಲಿ {m} g ಮಾರ್ಜಕ (M = 288 ಗ್ರಾಂ/ಮೋಲ್), ನೀರಿನಲ್ಲಿ {ca} mg/L Ca²⁺. ಇವು ಎಷ್ಟು ಅಣುಗಳು, ಸುಮಾರು ಎಷ್ಟು ಮಿಸೆಲ್‌ಗಳನ್ನು (ಪ್ರತಿಯೊಂದಕ್ಕೆ 60) ಮಾಡಬಲ್ಲವು?",
  "s1d":"ಮಾರ್ಜಕ Ca²⁺ ಜೊತೆ ಕಲ್ಮಶ ಮಾಡುವುದಿಲ್ಲ: ಏನೂ ವ್ಯರ್ಥವಿಲ್ಲ",
  "a1":"ಸುಮಾರು {n} ಅಣುಗಳು → ಸುಮಾರು {k} ಮಿಸೆಲ್‌ಗಳು",
  "q2":"{m} g ಸೋಡಿಯಂ ಸ್ಟಿಯರೇಟ್ ಸಾಬೂನಿನಲ್ಲಿ (M = 306 ಗ್ರಾಂ/ಮೋಲ್) ಎಷ್ಟು ಅಣುಗಳಿವೆ?",
  "q3":"{ca} mg/L Ca²⁺ ಇರುವ ನೀರಿನಲ್ಲಿ ಸಾಬೂನಿನಿಂದ ಒಗೆಯುತ್ತಾರೆ. ಪ್ರತಿ Ca²⁺ ಅಯಾನು 2 ಸಾಬೂನು ಅಯಾನುಗಳನ್ನು ಕಲ್ಮಶವಾಗಿಸುತ್ತದೆ. {v} L ನಲ್ಲಿ ಎಷ್ಟು ಸಾಬೂನು (306 ಗ್ರಾಂ/ಮೋಲ್) ವ್ಯರ್ಥ?",
  "s3a":"{ca} mg/L ÷ 40 = {n} ಮಿಲಿಮೋಲ್/L Ca²⁺ → 2 × {n} = {s} ಮಿಲಿಮೋಲ್/L ಸಾಬೂನು ವ್ಯರ್ಥ",
  "q4":"ಒಂದು ಒಗೆತದಲ್ಲಿ {n} ಮಾರ್ಜಕ ಅಣುಗಳಿವೆ. ಸುಮಾರು 60 ಅಣುಗಳು ಒಂದು ಮಿಸೆಲ್ ಆದರೆ, ಎಷ್ಟು ಮಿಸೆಲ್‌ಗಳು ಆಗಬಹುದು?",
  "u.mol":"{n} ಮೋಲ್","s4a":"ಮಿಸೆಲ್‌ಗಳು = ಅಣುಗಳು ÷ 60"
 }
},
kw:{
  en:{law:["soaps and detergents","soap and detergent","micelle","surfactant","saponification","cleansing action","emulsif","hydrophobic","hydrophilic"],
    ex:{plates:["greasy plates","plates","dishes","washing-up","dishwashing","washing up liquid","kitchen sink"],scum:["soap scum","bucket","soap bar","bathtub"],shampoo:["shampoo","hair","salon"],laundry:["washing machine","laundry detergent","washing powder","clothes"]},
    param:{m:["soap"],V:["water"],ca:["calcium"]},sd:["micelle","surfactant","saponification","soaps and detergents","greasy","washing-up"],
    detw:["detergent","shampoo","washing-up","washing up liquid","dishwashing","washing powder"],soapw:["soap"],gram:["gram"],litre:["litre","liter"]},
  es:{law:["jabones y detergentes","micela","tensioactivo","saponificación","acción limpiadora"],
    ex:{plates:["platos grasientos","platos","lavavajillas","fregadero","vajilla"],scum:["grumos de jabón","cubeta","balde","pastilla de jabón","bañera"],shampoo:["champú","pelo","peluquería"],laundry:["lavadora","detergente de ropa","ropa"]},
    param:{m:["jabón"],V:["agua"],ca:["calcio"]},sd:["micela","tensioactivo","saponificación","jabones y detergentes","grasiento","lavavajillas"],
    detw:["detergente","champú","lavavajillas"],soapw:["jabón"],gram:["gramo"],litre:["litro"]},
  hi:{law:["साबुन और अपमार्जक","अपमार्जक","मिसेल","साबुनीकरण","सफ़ाई की क्रिया","डिटर्जेंट"],
    ex:{plates:["चिकने बर्तन","बर्तन","थाली","बर्तन धोने"],scum:["साबुन का मैल","बाल्टी","साबुन की टिकिया"],shampoo:["शैम्पू","बाल","सैलून"],laundry:["वॉशिंग मशीन","कपड़े धोने की मशीन","कपड़े"]},
    param:{m:["साबुन"],V:["पानी","जल"],ca:["कैल्शियम"]},sd:["मिसेल","साबुनीकरण","चिकने बर्तन","साबुन का मैल","शैम्पू"],
    detw:["अपमार्जक","डिटर्जेंट","शैम्पू","बर्तन धोने का द्रव"],soapw:["साबुन"],gram:["ग्राम"],litre:["लीटर"]},
  te:{law:["సబ్బులు, డిటర్జెంట్","డిటర్జెంట్","మిసెల్","సబ్బు తయారీ","శుభ్రపరిచే చర్య"],
    ex:{plates:["జిడ్డు పళ్లాలు","పళ్లాలు","గిన్నెలు","పాత్రలు కడ"],scum:["సబ్బు మడ్డి","బకెట్","సబ్బు బిళ్ల"],shampoo:["షాంపూ","జుట్టు","సెలూన్"],laundry:["వాషింగ్ మెషిన్","బట్టలు ఉతికే యంత్ర","బట్టల"]},
    param:{m:["సబ్బు"],V:["నీరు","నీటి"],ca:["కాల్షియం"]},sd:["మిసెల్","జిడ్డు","సబ్బు మడ్డి","షాంపూ"],
    detw:["డిటర్జెంట్","షాంపూ","పాత్రలు కడిగే ద్రవ"],soapw:["సబ్బు"],gram:["గ్రా"],litre:["లీటర్","లీటరు"]},
  ta:{law:["சோப்புகளும் சலவைத்தூள்","சலவைத்தூள்","மைசெல்","சோப்பாக்கல்","சுத்தம் செய்யும் செயல்"],
    ex:{plates:["பிசுக்கான தட்டு","தட்டுகள்","பாத்திரங்கள்","பாத்திரம் கழுவ"],scum:["சோப்புக் கசடு","வாளி","சோப்புக் கட்டி"],shampoo:["ஷாம்பு","முடி","முடிதிருத்தக"],laundry:["சலவை இயந்திர","துணி துவைக்கும் இயந்திர","துணிகள்"]},
    param:{m:["சோப்பு"],V:["நீர்"],ca:["கால்சியம்"]},sd:["மைசெல்","பிசுக்கு","எண்ணெய்ப் பசை","சோப்புக் கசடு","ஷாம்பு"],
    detw:["சலவைத்தூள்","சோப்புத்தூள்","ஷாம்பு","பாத்திரம் கழுவும் திரவ"],soapw:["சோப்பு"],gram:["கிராம்"],litre:["லிட்டர்"]},
  kn:{law:["ಸಾಬೂನು ಮತ್ತು ಮಾರ್ಜಕ","ಮಾರ್ಜಕ","ಮಿಸೆಲ್","ಸಾಬೂನೀಕರಣ","ಶುಚಿಗೊಳಿಸುವ ಕ್ರಿಯೆ","ಡಿಟರ್ಜೆಂಟ್"],
    ex:{plates:["ಜಿಡ್ಡಿನ ತಟ್ಟೆ","ತಟ್ಟೆಗಳು","ಪಾತ್ರೆ"],scum:["ಸಾಬೂನಿನ ಕಲ್ಮಶ","ಬಕೆಟ್","ಸಾಬೂನಿನ ಬಿಲ್ಲೆ"],shampoo:["ಶಾಂಪೂ","ಕೂದಲು","ಸಲೂನ್"],laundry:["ವಾಷಿಂಗ್ ಮೆಷಿನ್","ಬಟ್ಟೆ ಒಗೆಯುವ ಯಂತ್ರ","ಬಟ್ಟೆಗಳು"]},
    param:{m:["ಸಾಬೂನು"],V:["ನೀರು"],ca:["ಕ್ಯಾಲ್ಸಿಯಂ"]},sd:["ಮಿಸೆಲ್","ಜಿಡ್ಡು","ಸಾಬೂನಿನ ಕಲ್ಮಶ","ಶಾಂಪೂ"],
    detw:["ಮಾರ್ಜಕ","ಡಿಟರ್ಜೆಂಟ್","ಶಾಂಪೂ","ಪಾತ್ರೆ ತೊಳೆಯುವ ದ್ರವ"],soapw:["ಸಾಬೂನು"],gram:["ಗ್ರಾಂ"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
