// Diffusion & Osmosis — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='osmosis', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// classroom model (potato-strip experiment): mass change ≈ 1.2 × (inside − outside) %, limited to −50 … +100 % by the cell wall
const K=1.2, chg=d=>clamp(K*d,-50,100);
const sgn=x=>(x>0?'+':'')+fmt(x);
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };   // fixed pseudo-random positions
TB.topic({
id:ID, subj:'bio', ord:3, short:'Δm ≈ 1.2 × ΔC',
hint:[],
route:[{kw:'osm',s:12}],   // osmosis words beat flood/salt-water words of other topics
formula:'Δm % ≈ 1.2 × (C<sub>in</sub> − C<sub>out</sub>)',
params:{ ci:{l:'p.ci',u:'%',min:0,max:70,step:0.1}, co:{l:'p.co',u:'%',min:0,max:70,step:0.1}, m:{l:'p.m',u:'g',min:1,max:500,step:1} },
examples:[
  {id:'raisin',set:{ci:60,co:0,m:10}},
  {id:'pickle',set:{ci:2,co:10,m:100}},
  {id:'plant',set:{ci:1.5,co:5,m:50}},
  {id:'ors',set:{ci:0.9,co:0.7,m:100}}
],
calc(p){ const d=p.ci-p.co, ch=chg(d), raw=K*d; return {d,ch,cap:Math.abs(raw-ch)>1e-9,m1:p.m*(1+ch/100),dir:Math.abs(d)<0.05?'none':d>0?'in':'out'}; },
vals(p,r){ return [[tx('p.ci'),fmt(p.ci)+' %'],[tx('p.co'),fmt(p.co)+' %'],[tx('v.ty'),tx('ty.'+r.dir)],[tx('v.dir'),tx('d.'+r.dir)],[tx('v.ch'),sgn(r.ch)+' %'],[tx('v.m1'),fmt(p.m)+' g → '+fmt(r.m1)+' g']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const out=[], ci=fmt(p.ci), co=fmt(p.co);
  const S={raisin:`A ${fmt(p.m)} g raisin (${ci} % sugar inside) is dropped into water with ${co} % sugar.`,pickle:`A ${fmt(p.m)} g cucumber (${ci} % dissolved stuff inside) sits in ${co} % salt water to make pickles.`,
    plant:`Plant roots weighing ${fmt(p.m)} g (sap ${ci} % dissolved stuff) sit in soil water with ${co} % salt from too much fertiliser.`,ors:`${fmt(p.m)} g of gut cells (${ci} % salt inside) take in a drink of ORS with ${co} % salt and sugar.`};
  out.push(S[ex.id]||`A ${fmt(p.m)} g cell (${ci} % inside) sits in a ${co} % solution.`);
  out.push('<b>Osmosis</b>: water moves through a thin skin (a <b>membrane</b>) from the more watery side to the saltier or sweeter side. The membrane lets water through but stops sugar and salt.');
  out.push(r.dir==='none'?`Inside ${ci} % and outside ${co} % are (almost) the same, so water moves both ways equally: <b>no change</b>.`
    :`Inside ${ci} % vs outside ${co} %: the ${r.dir==='in'?'inside':'outside'} is stronger, so water moves <b>${tx('d.'+r.dir)}</b> and it ${r.dir==='in'?'swells':'shrinks'}.`);
  out.push(`Rule of thumb: mass change ≈ 1.2 × (${ci} − ${co}) ${r.cap?`would be ${sgn(K*r.d)} %, but the cell wall stops it at <b>${sgn(r.ch)} %</b>`:`= <b>${sgn(r.ch)} %</b>`}. So ${fmt(p.m)} g ${fmt(r.m1)===fmt(p.m)&&r.ch!==0?'barely changes: about':'becomes'} <b>${fmt(r.m1)} g</b>.`);
  if(ex.id==='ors') out.push('ORS is a little weaker than body fluids, so the gut takes water in. For bad diarrhoea or dehydration, see a doctor.');
  out.push(r.dir==='none'?'Try it: raise the "solute outside" slider and watch the green water arrow point out of the cell.':'Try it: move the "solute outside" slider until it equals the inside and watch the arrow change to "no net movement".');
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{ci:fmt(p.ci),co:fmt(p.co),dir:tx('d.'+r.dir)}),tx('t2',{d:fmt(r.d),ch:sgn(r.ch),m:fmt(p.m),m1:fmt(r.m1)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, e=clamp((t%8)/5,0,1), sc=1+r.ch*e/100, gy=480;
  c.fillStyle=id==='plant'?'#7b5e3b':'#8d6e63'; c.fillRect(0,gy,420,H-gy);
  // ---- left: the real-world setting
  if(id==='raisin'||id==='pickle'){ const x0=id==='raisin'?90:110, w=id==='raisin'?240:200, top=id==='raisin'?270:240;
    c.fillStyle=id==='raisin'?'rgba(120,190,255,0.35)':'rgba(230,220,140,0.40)'; c.fillRect(x0,top+20,w,gy-top-20);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x0,top); c.lineTo(x0,gy); c.lineTo(x0+w,gy); c.lineTo(x0+w,top); c.stroke();
    if(id==='raisin'){ const rr0=13*Math.sqrt(sc); for(let i=0;i<6;i++){ const x=x0+40+(i%3)*80, y=gy-40-Math.floor(i/3)*70+Math.sin(t+i)*4;
        c.fillStyle='#5b2c6f'; c.beginPath(); c.ellipse(x,y,rr0*1.3,rr0,0.3,0,7); c.fill(); if(sc<1.4){ c.strokeStyle='#3b1a4a'; c.lineWidth=2; c.beginPath(); c.moveTo(x-rr0*0.8,y-2); c.quadraticCurveTo(x,y+5,x+rr0*0.8,y-3); c.stroke(); } } }
    else { const cw=46*Math.sqrt(sc); c.fillStyle='#558b2f'; rr(c,x0+w/2-cw/2,top+50,cw,gy-top-70,cw/2); c.fill(); c.fillStyle='#7cb342'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(x0+w/2+(i%2?cw*0.25:-cw*0.25),top+80+i*24,3,0,7); c.fill(); }
      c.fillStyle='#ffffff'; for(let i=0;i<10;i++){ const y=top-60+((t*60+i*37)%90); c.fillRect(x0+20+(i*53)%(w-40),y,5,5); } } }
  else if(id==='plant'){ const px=210, droop=clamp(-r.ch/10,0,1)*e;
    c.fillStyle='#c0623b'; c.beginPath(); c.moveTo(px-55,gy); c.lineTo(px-65,gy-80); c.lineTo(px+65,gy-80); c.lineTo(px+55,gy); c.closePath(); c.fill();
    c.fillStyle='#5d4037'; c.fillRect(px-62,gy-86,124,10); c.fillStyle='#ffffff'; for(let i=0;i<9;i++) c.fillRect(px-55+i*13,gy-90+(i%2)*3,5,5);
    c.strokeStyle='#2e7d32'; c.lineWidth=6; c.beginPath(); c.moveTo(px,gy-86); const tipx=px+90*droop, tipy=gy-260+150*droop; c.quadraticCurveTo(px,gy-200,tipx,tipy); c.stroke();
    for(let i=1;i<=4;i++){ const f=i/4.6, lx=px+(tipx-px)*f*f, ly=gy-86+(tipy-gy+86)*f; [-1,1].forEach(sd=>{ c.save(); c.translate(lx,ly); c.rotate(sd*(0.6+droop*1.2)+(sd<0?Math.PI:0)); c.fillStyle=droop>0.5?'#9e9d24':'#43a047'; c.beginPath(); c.ellipse(24,0,24,9,0,0,7); c.fill(); c.restore(); }); } }
  else { // ORS: glass and the gut lining
    c.fillStyle='rgba(255,240,200,0.55)'; c.fillRect(80,300,120,gy-300); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(75,280); c.lineTo(85,gy); c.lineTo(195,gy); c.lineTo(205,280); c.stroke();
    label(c,tx('c.ors'),140,250,THEME.ink,14);
    for(let i=0;i<5;i++){ const x=240+i*34; c.fillStyle='#f4a7a7'; rr(c,x,380,30,100,14); c.fill(); c.fillStyle='#c2185b'; c.beginPath(); c.arc(x+15,440,5,0,7); c.fill(); }
    if(r.dir!=='none') for(let i=0;i<6;i++){ const f=(t*0.5+i/6)%1, x=230+f*(r.dir==='in'?1:-1)*0+((i*29)%170)+10, y=r.dir==='in'?330+f*50:430-f*80; c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x+20,y,4,0,7); c.fill(); } }
  // ---- right: the membrane (inside | outside), solute particles stay, water crosses
  const bx=440, by=50, bw=490, bh=270, mx=bx+bw/2;
  c.fillStyle='rgba(255,170,90,0.10)'; c.fillRect(bx,by,bw/2,bh); c.fillStyle='rgba(120,190,255,0.12)'; c.fillRect(mx,by,bw/2,bh);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(bx,by,bw,bh); c.setLineDash([10,8]); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(mx,by); c.lineTo(mx,by+bh); c.stroke(); c.setLineDash([]);
  const nS=v=>Math.round(1+18*Math.sqrt(v/70));
  [[p.ci,bx],[p.co,mx]].forEach(([v,x0],s)=>{ const n=v>0?nS(v):0; for(let i=0;i<n;i++){ const x=x0+22+hs(i+s*50)*(bw/2-44)+Math.sin(t*1.3+i)*3, y=by+40+hs(i+s*50+7)*(bh-60)+Math.cos(t*1.1+i)*3; c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); } });
  for(let i=0;i<24;i++){ const s=i%2, x=(s?mx:bx)+12+hs(i+90)*(bw/2-24)+Math.sin(t*2.2+i)*6, y=by+20+hs(i+130)*(bh-30)+Math.cos(t*1.7+i)*6; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
  const nF=r.dir==='none'?0:clamp(Math.round(Math.abs(r.ch)/4)+2,2,12);
  for(let i=0;i<nF;i++){ const f=(t*0.35+i/nF)%1, dx=(r.dir==='in'?-1:1)*(f-0.5)*bw*0.7, y=by+30+hs(i+200)*(bh-60); c.fillStyle=THEME.vel; c.beginPath(); c.arc(mx+dx,y,4.5,0,7); c.fill(); }
  label(c,tx('c.in',{c:fmt(p.ci)}),bx+bw/4,by+bh+20,THEME.ink,15); label(c,tx('c.out',{c:fmt(p.co)}),mx+bw/4,by+bh+20,THEME.ink,15);
  label(c,tx('c.mem'),mx,by-16,THEME.muted,13);
  if(r.dir==='none') label(c,tx('d.none'),mx,by+bh/2,THEME.good,16);
  else { const L=60+Math.min(80,Math.abs(r.d)*3), s=r.dir==='in'?-1:1; arrow(c,mx-s*L,by+bh/2,mx+s*L,by+bh/2,THEME.good,null,7); label(c,tx('c.water'),mx,by+bh/2-30,THEME.good,15); }
  // ---- bottom right: the cell before / after, and the numbers
  const cx=560, cy=440, R0=40, R=R0*Math.sqrt(sc);
  c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R0,0,7); c.stroke(); c.setLineDash([]);
  c.fillStyle='rgba(76,175,80,0.35)'; c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.stroke();
  readout(c,[`Δ = ${fmt(p.ci)} − ${fmt(p.co)} = ${fmt(r.d)} %`,`1.2 × Δ → ${sgn(r.ch)} %`+(r.cap?' ⚠':''),`${fmt(p.m)} g → ${fmt(r.m1)} g`],650,380);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const ci=pick([2,3,4]), co=pick([0,1,2,3,4,6,10]), k=co>ci?'hyper':co<ci?'hypo':'iso'; return [{q:tx('g1q',{ci,co}),steps:[tx('g1s1'),tx('g1s.'+k)],ans:tx('g1a.'+k)}]; })()); },
_probG1(p,r){
  const d=fmt(r.d), sign=r.ch>=0?'+':'−';
  const cur={from:true,q:tx('q1',{ci:fmt(p.ci),co:fmt(p.co),m:fmt(p.m)}),steps:[`Δ = ${fmt(p.ci)} − ${fmt(p.co)} = ${d} %`,r.cap?tx('s1cap',{ch:sgn(r.ch)}):tx('s1b',{d,ch:sgn(r.ch)}),`${fmt(p.m)} × (1 ${sign} ${fmt(Math.abs(r.ch))} ÷ 100) = ${fmt(r.m1)} g`],ans:tx('a1',{dir:tx('d.'+r.dir),m1:fmt(r.m1)})};
  const co=pick([0,0.3,0.9,2,3]), k=co<0.9?'in':co>0.9?'out':'none';
  const q2={q:tx('q2',{co}),steps:[tx('s2a',{co}),tx('s2.'+k)],ans:tx('a2.'+k)};
  const ci=pick([3,4,5]), cc=pick([10,12]), g=+(K*ci).toFixed(2), l=+(K*(cc-ci)).toFixed(2), s=+(g+l).toFixed(2);
  const q3={q:tx('q3',{g,l,c:cc}),steps:[tx('s3a',{g,l,s,c:cc}),`${g} ÷ ${s} × ${cc} = ${fmt(g/s*cc)} %`],ans:tx('a3',{ci})};
  const m1=pick([8,10,12,16,20]), f=pick([0.25,0.5,0.75]), m2=m1*(1+f);
  const q4={q:tx('q4',{m1,m2}),steps:[`${m2} − ${m1} = ${fmt(m2-m1)} g`,`${fmt(m2-m1)} ÷ ${m1} × 100 = ${f*100} %`],ans:tx('a4',{p:f*100})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase(), bef=n=>' '+x.raw.slice(Math.max(0,n.at-28),n.at).toLowerCase();
  const pc=[];
  nums.forEach(n=>{ if(n.kind==='mass'){ setP('m',n.v*n.f*1000); n.kind='used'; return; } if(n.kind) return; const a=aft(n);
    if(/^%/.test(a)||x.has(a.slice(0,12),x.KW.pct)) pc.push(n); else if(/^(g\b|gm|gram)/.test(a)||x.has(a.slice(0,10),x.KW.gram)){ setP('m',n.v); n.kind='used'; } });
  if(pc.length>=2){ setP('ci',pc[0].v); setP('co',pc[1].v); }
  else if(pc.length===1){ setP(x.has(bef(pc[0]),x.KW.inw)?'ci':'co',pc[0].v); }
  pc.forEach(n=>n.kind='used');
  if(!pc.length&&x.has(q,x.KW.pure)) setP('co',0); },
tests:[
  ["en","raisins soaked in pure water, 10 g, osmosis","raisin",{"ci":60,"co":0,"m":10}],
  ["en","cucumber 2 % inside, in 10 % brine for pickles, 100 g","pickle",{"ci":2,"co":10,"m":100}],
  ["en","plant wilting after too much fertiliser, soil water 5 %, osmosis","plant",{"ci":1.5,"co":5,"m":50}],
  ["en","ORS of 0.7 % for diarrhoea: osmosis in the gut","ors",{"ci":0.9,"co":0.7,"m":100}],
  ["es","pasas remojadas en agua pura, 10 g, ósmosis","raisin",{"ci":60,"co":0,"m":10}],
  ["hi","किशमिश को सादे पानी में भिगोया, 10 ग्राम, परासरण","raisin",{"ci":60,"co":0,"m":10}],
  ["hi","अचार के लिए खीरा 2 % से 10 % नमक के घोल में, परासरण","pickle",{"ci":2,"co":10,"m":100}],
  ["te","ఎరువు ఎక్కువై మొక్క వాడిపోయింది, నేల నీరు 5 %, ద్రవాభిసరణ","plant",{"ci":1.5,"co":5,"m":50}],
  ["te","ఎండు ద్రాక్ష మంచి నీటిలో, 10 గ్రాములు, ద్రవాభిసరణ","raisin",{"ci":60,"co":0,"m":10}],
  ["ta","வயிற்றுப்போக்குக்கு ஓஆர்எஸ் 0.7 %, சவ்வூடுபரவல்","ors",{"ci":0.9,"co":0.7,"m":100}],
  ["ta","ஊறுகாய்க்கு வெள்ளரி 2 % இலிருந்து 10 % உப்பு நீரில், சவ்வூடுபரவல்","pickle",{"ci":2,"co":10,"m":100}],
  ["kn","ಒಣದ್ರಾಕ್ಷಿ ಶುದ್ಧ ನೀರಿನಲ್ಲಿ, 10 ಗ್ರಾಂ, ಅಭಿಸರಣೆ","raisin",{"ci":60,"co":0,"m":10}],
  ["kn","ಅತಿಸಾರಕ್ಕೆ ಒಆರ್‌ಎಸ್ 0.7 %, ಅಭಿಸರಣೆ","ors",{"ci":0.9,"co":0.7,"m":100}]
],
i18n:{
 en:{
  "g1t1":"Three names for the outside solution: hypotonic (weaker, the cell gains water and swells), isotonic (equal, no net change) and hypertonic (stronger, the cell loses water). A plant cell in a hypertonic solution shrinks away from its cell wall: plasmolysis. Put back in water, it recovers.","g1q":"A plant cell whose sap is {ci} % sugar is placed in a {co} % sugar solution. Is the solution hypotonic, isotonic or hypertonic, and what happens to the cell?","g1s1":"Water moves by osmosis towards the stronger (more concentrated) solution","g1s.hyper":"Outside is stronger than the sap: water leaves the cell","g1s.hypo":"Outside is weaker than the sap: water enters the cell","g1s.iso":"Both are equal: no net movement of water","g1a.hyper":"hypertonic: the cell shrinks (plasmolysis)","g1a.hypo":"hypotonic: the cell swells and becomes firm (turgid)","g1a.iso":"isotonic: no change",
  "name":"Diffusion & Osmosis",
  "fsub":"water crosses a membrane from the weaker solution to the stronger one",
  "idea":"Particles spread from where they are crowded to where they are fewer (diffusion); water does the same through a membrane that stops bigger solute particles (osmosis).",
  "p.ci":"solute inside the cell","p.co":"solute outside","p.m":"starting mass",
  "ex.raisin":"🍇 Raisins in water","ex.pickle":"🥒 Salting cucumbers for pickles","ex.plant":"🥀 Plant wilting in salty soil","ex.ors":"💧 Oral rehydration (ORS)",
  "v.ty":"outside solution","v.dir":"water moves","v.ch":"mass change","v.m1":"mass",
  "ty.in":"weaker (hypotonic)","ty.out":"stronger (hypertonic)","ty.none":"equal (isotonic)",
  "d.in":"into the cell","d.out":"out of the cell","d.none":"no net movement",
  "t1":"Inside {ci} %, outside {co} %: water moves {dir}.",
  "t2":"Model: mass change ≈ 1.2 × ({d}) = {ch} %, so {m} g becomes {m1} g.",
  "t3.raisin":"Ask: why do raisins swell in plain water but shrink back in thick sugar syrup?",
  "t3.pickle":"Salt pulls water out of the cucumber, so the jar fills with liquid; microbes lose water the same way, which helps pickles keep.",
  "t3.plant":"Too much fertiliser makes the soil water stronger than the root sap: roots lose water and the plant wilts.",
  "t3.ors":"ORS is a little weaker than body fluids, so the gut takes water in; a very sugary drink would pull water out instead.",
  "t4":"The membrane lets small water molecules through but not the bigger solute particles, so water moves towards the stronger solution.",
  "c.in":"inside {c} %","c.out":"outside {c} %","c.mem":"membrane","c.water":"water","c.ors":"ORS",
  "q1":"On the board: a cell with {ci} % solute is put in a {co} % solution. It weighs {m} g. Which way does water move, and what is the new mass? (Use change ≈ 1.2 × difference.)",
  "s1b":"Change = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × difference is past the limit, so the cell wall stops the change at {ch} %",
  "a1":"Water moves {dir}; new mass {m1} g",
  "q2":"A red blood cell (0.9 % salt inside) is placed in {co} % salt solution. What happens to it?",
  "s2a":"Compare: outside {co} %, inside 0.9 %",
  "s2.in":"Outside is weaker (hypotonic): water moves in",
  "s2.out":"Outside is stronger (hypertonic): water moves out",
  "s2.none":"Both are equal (isotonic): no net movement",
  "a2.in":"It swells and may burst","a2.out":"It shrinks","a2.none":"It stays the same — this is why drips use 0.9 % saline",
  "q3":"Potato strips gain {g} % in mass in pure water and lose {l} % in a {c} % sugar solution. Estimate the potato's own concentration.",
  "s3a":"The change falls by {g} + {l} = {s} % over {c} %; it is 0 a fraction {g} ÷ {s} of the way",
  "a3":"about {ci} % (no change there: isotonic)",
  "q4":"Raisins weighing {m1} g are soaked overnight and then weigh {m2} g. What is the percentage change in mass?",
  "a4":"+{p} % (water moved in)"
 },
 es:{
  "g1t1":"Tres nombres para la disolución exterior: hipotónica (más diluida, la célula gana agua y se hincha), isotónica (igual, sin cambio neto) e hipertónica (más concentrada, la célula pierde agua). Una célula vegetal en disolución hipertónica se separa de su pared: plasmólisis. Si vuelve al agua, se recupera.","g1q":"Una célula vegetal cuya savia tiene {ci} % de azúcar se pone en una disolución con {co} % de azúcar. ¿La disolución es hipotónica, isotónica o hipertónica, y qué le pasa a la célula?","g1s1":"El agua se mueve por ósmosis hacia la disolución más concentrada","g1s.hyper":"Fuera está más concentrado que la savia: el agua sale de la célula","g1s.hypo":"Fuera está más diluido que la savia: el agua entra en la célula","g1s.iso":"Son iguales: no hay movimiento neto de agua","g1a.hyper":"hipertónica: la célula se encoge (plasmólisis)","g1a.hypo":"hipotónica: la célula se hincha y queda firme (turgente)","g1a.iso":"isotónica: sin cambio",
  "name":"Difusión y ósmosis",
  "fsub":"el agua atraviesa una membrana de la disolución más diluida a la más concentrada",
  "idea":"Las partículas se reparten de donde hay muchas a donde hay pocas (difusión); el agua hace lo mismo a través de una membrana que no deja pasar las partículas de soluto grandes (ósmosis).",
  "p.ci":"soluto dentro de la célula","p.co":"soluto fuera","p.m":"masa inicial",
  "ex.raisin":"🍇 Pasas en agua","ex.pickle":"🥒 Pepinos en salmuera","ex.plant":"🥀 Planta marchita en suelo salino","ex.ors":"💧 Suero oral (SRO)",
  "v.ty":"disolución exterior","v.dir":"el agua se mueve","v.ch":"cambio de masa","v.m1":"masa",
  "ty.in":"más diluida (hipotónica)","ty.out":"más concentrada (hipertónica)","ty.none":"igual (isotónica)",
  "d.in":"hacia dentro de la célula","d.out":"hacia fuera de la célula","d.none":"sin movimiento neto",
  "t1":"Dentro {ci} %, fuera {co} %: el agua se mueve {dir}.",
  "t2":"Modelo: cambio de masa ≈ 1.2 × ({d}) = {ch} %, así que {m} g pasan a {m1} g.",
  "t3.raisin":"Pregunta: ¿por qué las pasas se hinchan en agua pero se arrugan en un almíbar espeso?",
  "t3.pickle":"La sal saca agua del pepino y el frasco se llena de líquido; los microbios también pierden agua, por eso los encurtidos se conservan.",
  "t3.plant":"Demasiado fertilizante hace el agua del suelo más concentrada que la savia de la raíz: la raíz pierde agua y la planta se marchita.",
  "t3.ors":"El suero oral es un poco más diluido que los líquidos del cuerpo, así que el intestino absorbe agua; una bebida muy azucarada la sacaría.",
  "t4":"La membrana deja pasar las moléculas pequeñas de agua pero no las partículas de soluto grandes, así que el agua va hacia la disolución más concentrada.",
  "c.in":"dentro {c} %","c.out":"fuera {c} %","c.mem":"membrana","c.water":"agua","c.ors":"SRO",
  "q1":"En la pizarra: una célula con {ci} % de soluto se pone en una disolución de {co} %. Pesa {m} g. ¿Hacia dónde va el agua y cuál es la nueva masa? (Usa cambio ≈ 1.2 × diferencia.)",
  "s1b":"Cambio = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × diferencia supera el límite: la pared celular detiene el cambio en {ch} %",
  "a1":"El agua va {dir}; nueva masa {m1} g",
  "q2":"Un glóbulo rojo (0.9 % de sal dentro) se pone en una disolución salina de {co} %. ¿Qué le pasa?",
  "s2a":"Compara: fuera {co} %, dentro 0.9 %",
  "s2.in":"Fuera es más diluida (hipotónica): el agua entra",
  "s2.out":"Fuera es más concentrada (hipertónica): el agua sale",
  "s2.none":"Son iguales (isotónica): no hay movimiento neto",
  "a2.in":"Se hincha y puede reventar","a2.out":"Se encoge","a2.none":"Queda igual: por eso los sueros intravenosos usan solución salina al 0.9 %",
  "q3":"Unas tiras de papa ganan {g} % de masa en agua pura y pierden {l} % en una disolución de azúcar al {c} %. Estima la concentración propia de la papa.",
  "s3a":"El cambio baja {g} + {l} = {s} % a lo largo de {c} %; vale 0 a una fracción {g} ÷ {s} del camino",
  "a3":"cerca de {ci} % (ahí no cambia: isotónica)",
  "q4":"Unas pasas de {m1} g se dejan en remojo toda la noche y luego pesan {m2} g. ¿Cuál es el cambio porcentual de masa?",
  "a4":"+{p} % (entró agua)"
 },
 hi:{
  "g1t1":"बाहरी विलयन के तीन नाम: अल्पपरासरी (हल्का, कोशिका पानी लेकर फूलती है), समपरासरी (बराबर, कोई कुल बदलाव नहीं) और अतिपरासरी (गाढ़ा, कोशिका पानी खोती है)। अतिपरासरी विलयन में पादप कोशिका अपनी भित्ति से सिकुड़कर अलग हो जाती है: जीवद्रव्यकुंचन। पानी में वापस रखने पर वह सामान्य हो जाती है।","g1q":"एक पादप कोशिका का रस {ci} % शर्करा है; उसे {co} % शर्करा विलयन में रखा गया। विलयन अल्पपरासरी, समपरासरी या अतिपरासरी है, और कोशिका का क्या होगा?","g1s1":"परासरण में पानी अधिक सांद्र विलयन की ओर जाता है","g1s.hyper":"बाहर रस से अधिक सांद्र है: पानी कोशिका से बाहर जाता है","g1s.hypo":"बाहर रस से कम सांद्र है: पानी कोशिका में आता है","g1s.iso":"दोनों बराबर: पानी की कोई कुल गति नहीं","g1a.hyper":"अतिपरासरी: कोशिका सिकुड़ती है (जीवद्रव्यकुंचन)","g1a.hypo":"अल्पपरासरी: कोशिका फूलकर कड़ी (स्फीत) हो जाती है","g1a.iso":"समपरासरी: कोई बदलाव नहीं",
  "name":"विसरण और परासरण",
  "fsub":"जल झिल्ली के पार तनु विलयन से सांद्र विलयन की ओर जाता है",
  "idea":"कण अधिक भीड़ वाली जगह से कम भीड़ वाली जगह फैलते हैं (विसरण); जल भी ऐसी झिल्ली के पार यही करता है जो बड़े विलेय कणों को रोक देती है (परासरण)।",
  "p.ci":"कोशिका के अंदर विलेय","p.co":"बाहर विलेय","p.m":"प्रारंभिक द्रव्यमान",
  "ex.raisin":"🍇 पानी में किशमिश","ex.pickle":"🥒 अचार के लिए खीरे में नमक","ex.plant":"🥀 खारी मिट्टी में मुरझाता पौधा","ex.ors":"💧 जीवन रक्षक घोल (ओआरएस)",
  "v.ty":"बाहर का विलयन","v.dir":"जल की गति","v.ch":"द्रव्यमान में बदलाव","v.m1":"द्रव्यमान",
  "ty.in":"तनु (अल्पपरासरी)","ty.out":"सांद्र (अतिपरासरी)","ty.none":"बराबर (समपरासरी)",
  "d.in":"कोशिका के अंदर","d.out":"कोशिका से बाहर","d.none":"कोई कुल गति नहीं",
  "t1":"अंदर {ci} %, बाहर {co} %: जल {dir} जाता है।",
  "t2":"मॉडल: द्रव्यमान में बदलाव ≈ 1.2 × ({d}) = {ch} %, इसलिए {m} g से {m1} g हो जाता है।",
  "t3.raisin":"पूछिए: किशमिश सादे पानी में क्यों फूल जाती है, पर गाढ़ी चाशनी में फिर सिकुड़ जाती है?",
  "t3.pickle":"नमक खीरे से जल बाहर खींचता है, इसलिए बरनी में पानी भर जाता है; सूक्ष्मजीव भी इसी तरह जल खोते हैं, इसलिए अचार टिकता है।",
  "t3.plant":"बहुत अधिक उर्वरक से मिट्टी का जल जड़ के रस से अधिक सांद्र हो जाता है: जड़ें जल खोती हैं और पौधा मुरझा जाता है।",
  "t3.ors":"ओआरएस शरीर के द्रवों से थोड़ा तनु होता है, इसलिए आँत जल सोखती है; बहुत मीठा पेय उल्टा जल बाहर खींचेगा।",
  "t4":"झिल्ली जल के छोटे अणुओं को जाने देती है पर बड़े विलेय कणों को नहीं, इसलिए जल सांद्र विलयन की ओर जाता है।",
  "c.in":"अंदर {c} %","c.out":"बाहर {c} %","c.mem":"झिल्ली","c.water":"जल","c.ors":"ओआरएस",
  "q1":"बोर्ड पर: {ci} % विलेय वाली कोशिका को {co} % विलयन में रखा गया है। उसका द्रव्यमान {m} g है। जल किस ओर जाएगा और नया द्रव्यमान क्या होगा? (बदलाव ≈ 1.2 × अंतर लीजिए।)",
  "s1b":"बदलाव = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × अंतर सीमा से बाहर है, इसलिए कोशिका भित्ति बदलाव को {ch} % पर रोक देती है",
  "a1":"जल {dir} जाता है; नया द्रव्यमान {m1} g",
  "q2":"एक लाल रक्त कणिका (अंदर 0.9 % नमक) को {co} % नमक के विलयन में रखा गया। उसका क्या होगा?",
  "s2a":"तुलना कीजिए: बाहर {co} %, अंदर 0.9 %",
  "s2.in":"बाहर तनु है (अल्पपरासरी): जल अंदर जाता है",
  "s2.out":"बाहर सांद्र है (अतिपरासरी): जल बाहर आता है",
  "s2.none":"दोनों बराबर हैं (समपरासरी): कोई कुल गति नहीं",
  "a2.in":"वह फूल जाती है और फट भी सकती है","a2.out":"वह सिकुड़ जाती है","a2.none":"वह वैसी ही रहती है — इसीलिए ड्रिप में 0.9 % लवण घोल होता है",
  "q3":"आलू की पट्टियों का द्रव्यमान शुद्ध जल में {g} % बढ़ता है और {c} % चीनी के घोल में {l} % घटता है। आलू की अपनी सांद्रता का अनुमान लगाइए।",
  "s3a":"{c} % में बदलाव {g} + {l} = {s} % घटता है; यह {g} ÷ {s} भाग पर 0 होता है",
  "a3":"लगभग {ci} % (वहाँ कोई बदलाव नहीं: समपरासरी)",
  "q4":"{m1} g किशमिश को रात भर भिगोने पर उनका द्रव्यमान {m2} g हो जाता है। द्रव्यमान में प्रतिशत बदलाव कितना है?",
  "a4":"+{p} % (जल अंदर गया)"
 },
 te:{
  "g1t1":"బయటి ద్రావణానికి మూడు పేర్లు: అల్పగాఢత (హైపోటానిక్, కణం నీరు గ్రహించి ఉబ్బుతుంది), సమగాఢత (ఐసోటానిక్, మార్పు లేదు), అధికగాఢత (హైపర్‌టానిక్, కణం నీరు కోల్పోతుంది). అధికగాఢత ద్రావణంలో మొక్క కణం కణకవచం నుంచి ముడుచుకుంటుంది: ప్లాస్మాలైసిస్. మళ్లీ నీటిలో ఉంచితే కోలుకుంటుంది.","g1q":"రసంలో {ci} % చక్కెర ఉన్న మొక్క కణాన్ని {co} % చక్కెర ద్రావణంలో ఉంచారు. ద్రావణం అల్పగాఢతా, సమగాఢతా, అధికగాఢతా? కణానికి ఏమవుతుంది?","g1s1":"ద్రవాభిసరణలో నీరు ఎక్కువ గాఢత ఉన్న ద్రావణం వైపు కదులుతుంది","g1s.hyper":"బయట రసం కంటే గాఢత ఎక్కువ: నీరు కణం నుంచి బయటకు","g1s.hypo":"బయట రసం కంటే గాఢత తక్కువ: నీరు కణంలోకి","g1s.iso":"రెండూ సమానం: నికర నీటి కదలిక లేదు","g1a.hyper":"అధికగాఢత: కణం ముడుచుకుంటుంది (ప్లాస్మాలైసిస్)","g1a.hypo":"అల్పగాఢత: కణం ఉబ్బి బిగుతుగా (స్ఫీతంగా) అవుతుంది","g1a.iso":"సమగాఢత: మార్పు లేదు",
  "name":"విసరణ, ద్రవాభిసరణం",
  "fsub":"నీరు పొర ద్వారా తక్కువ గాఢత ద్రావణం నుండి ఎక్కువ గాఢత ద్రావణం వైపు వెళ్తుంది",
  "idea":"కణాలు ఎక్కువగా ఉన్న చోటు నుండి తక్కువగా ఉన్న చోటుకు వ్యాపిస్తాయి (విసరణ); పెద్ద ద్రావిత కణాలను ఆపే పొర ద్వారా నీరు కూడా అలాగే కదులుతుంది (ద్రవాభిసరణం).",
  "p.ci":"కణం లోపల ద్రావితం","p.co":"బయట ద్రావితం","p.m":"మొదటి ద్రవ్యరాశి",
  "ex.raisin":"🍇 నీటిలో ఎండు ద్రాక్ష","ex.pickle":"🥒 ఊరగాయ కోసం దోసకాయకు ఉప్పు","ex.plant":"🥀 ఉప్పు నేలలో వాడిన మొక్క","ex.ors":"💧 ఓఆర్ఎస్ ద్రావణం",
  "v.ty":"బయటి ద్రావణం","v.dir":"నీటి కదలిక","v.ch":"ద్రవ్యరాశి మార్పు","v.m1":"ద్రవ్యరాశి",
  "ty.in":"తక్కువ గాఢత (అల్పగాఢత)","ty.out":"ఎక్కువ గాఢత (అధిక గాఢత)","ty.none":"సమానం (సమగాఢత)",
  "d.in":"కణం లోపలికి","d.out":"కణం బయటికి","d.none":"నికర కదలిక లేదు",
  "t1":"లోపల {ci} %, బయట {co} %: నీరు {dir} కదులుతుంది.",
  "t2":"నమూనా: ద్రవ్యరాశి మార్పు ≈ 1.2 × ({d}) = {ch} %, కాబట్టి {m} g {m1} g అవుతుంది.",
  "t3.raisin":"అడగండి: ఎండు ద్రాక్ష మంచి నీటిలో ఎందుకు ఉబ్బుతుంది, కానీ చిక్కటి పాకంలో మళ్లీ ఎందుకు ముడుచుకుంటుంది?",
  "t3.pickle":"ఉప్పు దోసకాయ నుండి నీటిని బయటకు లాగుతుంది, అందుకే జాడీలో ద్రవం చేరుతుంది; సూక్ష్మజీవులు కూడా ఇలాగే నీరు కోల్పోతాయి, కాబట్టి ఊరగాయ నిల్వ ఉంటుంది.",
  "t3.plant":"ఎరువు ఎక్కువైతే నేలలోని నీరు వేరు రసం కంటే గాఢమవుతుంది: వేర్లు నీరు కోల్పోయి మొక్క వాడిపోతుంది.",
  "t3.ors":"ఓఆర్ఎస్ శరీర ద్రవాల కంటే కొంచెం పలుచన, కాబట్టి పేగు నీటిని పీల్చుకుంటుంది; చాలా తీపి పానీయం దానికి భిన్నంగా నీటిని బయటకు లాగుతుంది.",
  "t4":"పొర చిన్న నీటి అణువులను పోనిస్తుంది కానీ పెద్ద ద్రావిత కణాలను కాదు, కాబట్టి నీరు ఎక్కువ గాఢత ద్రావణం వైపు కదులుతుంది.",
  "c.in":"లోపల {c} %","c.out":"బయట {c} %","c.mem":"పొర","c.water":"నీరు","c.ors":"ఓఆర్ఎస్",
  "q1":"బోర్డుపై: {ci} % ద్రావితం ఉన్న కణాన్ని {co} % ద్రావణంలో ఉంచారు. దాని ద్రవ్యరాశి {m} g. నీరు ఏ వైపు కదులుతుంది, కొత్త ద్రవ్యరాశి ఎంత? (మార్పు ≈ 1.2 × తేడా తీసుకోండి.)",
  "s1b":"మార్పు = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × తేడా పరిమితి దాటింది, కాబట్టి కణ కవచం మార్పును {ch} % వద్ద ఆపుతుంది",
  "a1":"నీరు {dir} కదులుతుంది; కొత్త ద్రవ్యరాశి {m1} g",
  "q2":"ఒక ఎర్ర రక్త కణాన్ని (లోపల 0.9 % ఉప్పు) {co} % ఉప్పు ద్రావణంలో ఉంచారు. దానికి ఏమవుతుంది?",
  "s2a":"పోల్చండి: బయట {co} %, లోపల 0.9 %",
  "s2.in":"బయట తక్కువ గాఢత (అల్పగాఢత): నీరు లోపలికి వెళ్తుంది",
  "s2.out":"బయట ఎక్కువ గాఢత (అధిక గాఢత): నీరు బయటికి వస్తుంది",
  "s2.none":"రెండూ సమానం (సమగాఢత): నికర కదలిక లేదు",
  "a2.in":"అది ఉబ్బుతుంది, పగలవచ్చు కూడా","a2.out":"అది ముడుచుకుంటుంది","a2.none":"అది అలాగే ఉంటుంది — అందుకే సెలైన్ డ్రిప్‌లో 0.9 % ఉప్పు ఉంటుంది",
  "q3":"బంగాళాదుంప ముక్కల ద్రవ్యరాశి శుద్ధ నీటిలో {g} % పెరుగుతుంది, {c} % చక్కెర ద్రావణంలో {l} % తగ్గుతుంది. బంగాళాదుంప సొంత గాఢతను అంచనా వేయండి.",
  "s3a":"{c} % పరిధిలో మార్పు {g} + {l} = {s} % తగ్గుతుంది; {g} ÷ {s} భాగం వద్ద అది 0",
  "a3":"సుమారు {ci} % (అక్కడ మార్పు లేదు: సమగాఢత)",
  "q4":"{m1} g ఎండు ద్రాక్షను రాత్రంతా నానబెడితే {m2} g అయ్యాయి. ద్రవ్యరాశిలో శాతం మార్పు ఎంత?",
  "a4":"+{p} % (నీరు లోపలికి వెళ్ళింది)"
 },
 ta:{
  "g1t1":"வெளிக் கரைசலுக்கு மூன்று பெயர்கள்: குறை செறிவு (ஹைப்போடானிக், செல் நீரை ஏற்று வீங்கும்), சம செறிவு (ஐசோடானிக், மாற்றமில்லை), மிகை செறிவு (ஹைப்பர்டானிக், செல் நீரை இழக்கும்). மிகை செறிவுக் கரைசலில் தாவர செல் தன் சுவரிலிருந்து சுருங்கி விலகும்: பிளாஸ்மா சிதைவு. மீண்டும் நீரில் வைத்தால் மீளும்.","g1q":"சாற்றில் {ci} % சர்க்கரை உள்ள தாவர செல் {co} % சர்க்கரைக் கரைசலில் வைக்கப்படுகிறது. கரைசல் குறை, சம அல்லது மிகை செறிவா? செல்லுக்கு என்ன ஆகும்?","g1s1":"சவ்வூடுபரவலில் நீர் அதிகச் செறிவுள்ள கரைசலை நோக்கி நகரும்","g1s.hyper":"வெளியே சாற்றை விடச் செறிவு அதிகம்: நீர் செல்லை விட்டு வெளியேறும்","g1s.hypo":"வெளியே சாற்றை விடச் செறிவு குறைவு: நீர் செல்லுக்குள் நுழையும்","g1s.iso":"இரண்டும் சமம்: நிகர நீர் நகர்வு இல்லை","g1a.hyper":"மிகை செறிவு: செல் சுருங்கும் (பிளாஸ்மா சிதைவு)","g1a.hypo":"குறை செறிவு: செல் வீங்கி விறைப்பாகும்","g1a.iso":"சம செறிவு: மாற்றமில்லை",
  "name":"பரவல் மற்றும் சவ்வூடுபரவல்",
  "fsub":"நீர் சவ்வின் வழியே குறைந்த செறிவுக் கரைசலிலிருந்து அதிக செறிவுக் கரைசலுக்குச் செல்கிறது",
  "idea":"துகள்கள் நெருக்கமாக உள்ள இடத்திலிருந்து குறைவாக உள்ள இடத்துக்குப் பரவுகின்றன (பரவல்); பெரிய கரைபொருள் துகள்களைத் தடுக்கும் சவ்வின் வழியே நீரும் அப்படியே நகர்கிறது (சவ்வூடுபரவல்).",
  "p.ci":"செல்லின் உள்ளே கரைபொருள்","p.co":"வெளியே கரைபொருள்","p.m":"தொடக்க நிறை",
  "ex.raisin":"🍇 நீரில் உலர் திராட்சை","ex.pickle":"🥒 ஊறுகாய்க்கு வெள்ளரியில் உப்பு","ex.plant":"🥀 உவர் மண்ணில் வாடும் செடி","ex.ors":"💧 ஓஆர்எஸ் கரைசல்",
  "v.ty":"வெளிக் கரைசல்","v.dir":"நீர் நகர்வு","v.ch":"நிறை மாற்றம்","v.m1":"நிறை",
  "ty.in":"குறைந்த செறிவு (குறை செறிவுக் கரைசல்)","ty.out":"அதிக செறிவு (மிகை செறிவுக் கரைசல்)","ty.none":"சமம் (சம செறிவுக் கரைசல்)",
  "d.in":"செல்லுக்குள்","d.out":"செல்லிலிருந்து வெளியே","d.none":"நிகர நகர்வு இல்லை",
  "t1":"உள்ளே {ci} %, வெளியே {co} %: நீர் {dir} நகர்கிறது.",
  "t2":"மாதிரி: நிறை மாற்றம் ≈ 1.2 × ({d}) = {ch} %, எனவே {m} g {m1} g ஆகிறது.",
  "t3.raisin":"கேளுங்கள்: உலர் திராட்சை நீரில் ஏன் உப்புகிறது, ஆனால் கெட்டியான பாகில் மீண்டும் ஏன் சுருங்குகிறது?",
  "t3.pickle":"உப்பு வெள்ளரியிலிருந்து நீரை வெளியே இழுக்கிறது, அதனால் ஜாடியில் நீர் சேர்கிறது; நுண்ணுயிரிகளும் இவ்வாறே நீரை இழப்பதால் ஊறுகாய் கெடாமல் இருக்கிறது.",
  "t3.plant":"அதிக உரம் மண்ணின் நீரை வேர்ச் சாற்றைவிட அதிக செறிவாக்குகிறது: வேர்கள் நீரை இழந்து செடி வாடுகிறது.",
  "t3.ors":"ஓஆர்எஸ் உடல் திரவங்களைவிடச் சற்றுக் குறைந்த செறிவு கொண்டது, எனவே குடல் நீரை உறிஞ்சுகிறது; மிக இனிப்பான பானம் மாறாக நீரை வெளியே இழுக்கும்.",
  "t4":"சவ்வு சிறிய நீர் மூலக்கூறுகளை அனுமதிக்கிறது, பெரிய கரைபொருள் துகள்களை அல்ல; எனவே நீர் அதிக செறிவுக் கரைசலை நோக்கி நகர்கிறது.",
  "c.in":"உள்ளே {c} %","c.out":"வெளியே {c} %","c.mem":"சவ்வு","c.water":"நீர்","c.ors":"ஓஆர்எஸ்",
  "q1":"பலகையில்: {ci} % கரைபொருள் கொண்ட செல் {co} % கரைசலில் வைக்கப்படுகிறது. அதன் நிறை {m} g. நீர் எந்தப் பக்கம் நகரும், புதிய நிறை என்ன? (மாற்றம் ≈ 1.2 × வேறுபாடு எனக் கொள்க.)",
  "s1b":"மாற்றம் = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × வேறுபாடு வரம்பைத் தாண்டுகிறது, எனவே செல் சுவர் மாற்றத்தை {ch} % இல் நிறுத்துகிறது",
  "a1":"நீர் {dir} நகர்கிறது; புதிய நிறை {m1} g",
  "q2":"ஓர் இரத்த சிவப்பணு (உள்ளே 0.9 % உப்பு) {co} % உப்புக் கரைசலில் வைக்கப்படுகிறது. அதற்கு என்ன ஆகும்?",
  "s2a":"ஒப்பிடுக: வெளியே {co} %, உள்ளே 0.9 %",
  "s2.in":"வெளியே குறைந்த செறிவு (குறை செறிவுக் கரைசல்): நீர் உள்ளே செல்கிறது",
  "s2.out":"வெளியே அதிக செறிவு (மிகை செறிவுக் கரைசல்): நீர் வெளியேறுகிறது",
  "s2.none":"இரண்டும் சமம் (சம செறிவுக் கரைசல்): நிகர நகர்வு இல்லை",
  "a2.in":"அது உப்பி வெடிக்கவும் கூடும்","a2.out":"அது சுருங்குகிறது","a2.none":"அது மாறாது — அதனால்தான் சலைன் ஏற்றலில் 0.9 % உப்பு உள்ளது",
  "q3":"உருளைக்கிழங்குத் துண்டுகளின் நிறை தூய நீரில் {g} % கூடுகிறது, {c} % சர்க்கரைக் கரைசலில் {l} % குறைகிறது. உருளைக்கிழங்கின் சொந்தச் செறிவை மதிப்பிடுக.",
  "s3a":"{c} % வரம்பில் மாற்றம் {g} + {l} = {s} % குறைகிறது; {g} ÷ {s} பங்கில் அது 0",
  "a3":"சுமார் {ci} % (அங்கே மாற்றம் இல்லை: சம செறிவு)",
  "q4":"{m1} g உலர் திராட்சையை இரவு முழுவதும் ஊறவைத்தால் {m2} g ஆகிறது. நிறையில் சதவீத மாற்றம் என்ன?",
  "a4":"+{p} % (நீர் உள்ளே சென்றது)"
 },
 kn:{
  "g1t1":"ಹೊರಗಿನ ದ್ರಾವಣಕ್ಕೆ ಮೂರು ಹೆಸರುಗಳು: ಅಲ್ಪಸಾರೀಯ (ಹೈಪೋಟಾನಿಕ್, ಜೀವಕೋಶ ನೀರು ಪಡೆದು ಉಬ್ಬುತ್ತದೆ), ಸಮಸಾರೀಯ (ಐಸೋಟಾನಿಕ್, ಬದಲಾವಣೆ ಇಲ್ಲ), ಅಧಿಕಸಾರೀಯ (ಹೈಪರ್‌ಟಾನಿಕ್, ಜೀವಕೋಶ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ). ಅಧಿಕಸಾರೀಯ ದ್ರಾವಣದಲ್ಲಿ ಸಸ್ಯ ಜೀವಕೋಶ ಭಿತ್ತಿಯಿಂದ ಕುಗ್ಗಿ ದೂರ ಸರಿಯುತ್ತದೆ: ಜೀವದ್ರವ್ಯ ಸಂಕೋಚನ. ಮತ್ತೆ ನೀರಿನಲ್ಲಿಟ್ಟರೆ ಸರಿಯಾಗುತ್ತದೆ.","g1q":"ರಸದಲ್ಲಿ {ci} % ಸಕ್ಕರೆ ಇರುವ ಸಸ್ಯ ಜೀವಕೋಶವನ್ನು {co} % ಸಕ್ಕರೆ ದ್ರಾವಣದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ದ್ರಾವಣ ಅಲ್ಪಸಾರೀಯ, ಸಮಸಾರೀಯ ಅಥವಾ ಅಧಿಕಸಾರೀಯವೇ? ಜೀವಕೋಶಕ್ಕೆ ಏನಾಗುತ್ತದೆ?","g1s1":"ಅಭಿಸರಣದಲ್ಲಿ ನೀರು ಹೆಚ್ಚು ಸಾರತೆಯ ದ್ರಾವಣದ ಕಡೆ ಚಲಿಸುತ್ತದೆ","g1s.hyper":"ಹೊರಗೆ ರಸಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಾರತೆ: ನೀರು ಜೀವಕೋಶದಿಂದ ಹೊರಗೆ","g1s.hypo":"ಹೊರಗೆ ರಸಕ್ಕಿಂತ ಕಡಿಮೆ ಸಾರತೆ: ನೀರು ಜೀವಕೋಶದೊಳಗೆ","g1s.iso":"ಎರಡೂ ಸಮ: ನೀರಿನ ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ","g1a.hyper":"ಅಧಿಕಸಾರೀಯ: ಜೀವಕೋಶ ಕುಗ್ಗುತ್ತದೆ (ಜೀವದ್ರವ್ಯ ಸಂಕೋಚನ)","g1a.hypo":"ಅಲ್ಪಸಾರೀಯ: ಜೀವಕೋಶ ಉಬ್ಬಿ ಬಿಗಿಯಾಗುತ್ತದೆ","g1a.iso":"ಸಮಸಾರೀಯ: ಬದಲಾವಣೆ ಇಲ್ಲ",
  "name":"ವಿಸರಣೆ ಮತ್ತು ಅಭಿಸರಣೆ",
  "fsub":"ನೀರು ಪೊರೆಯ ಮೂಲಕ ಕಡಿಮೆ ಸಾರತೆಯ ದ್ರಾವಣದಿಂದ ಹೆಚ್ಚು ಸಾರತೆಯ ದ್ರಾವಣದ ಕಡೆಗೆ ಚಲಿಸುತ್ತದೆ",
  "idea":"ಕಣಗಳು ಹೆಚ್ಚು ಇರುವ ಕಡೆಯಿಂದ ಕಡಿಮೆ ಇರುವ ಕಡೆಗೆ ಹರಡುತ್ತವೆ (ವಿಸರಣೆ); ದೊಡ್ಡ ದ್ರಾವ್ಯ ಕಣಗಳನ್ನು ತಡೆಯುವ ಪೊರೆಯ ಮೂಲಕ ನೀರೂ ಹಾಗೆಯೇ ಚಲಿಸುತ್ತದೆ (ಅಭಿಸರಣೆ).",
  "p.ci":"ಜೀವಕೋಶದ ಒಳಗಿನ ದ್ರಾವ್ಯ","p.co":"ಹೊರಗಿನ ದ್ರಾವ್ಯ","p.m":"ಆರಂಭದ ರಾಶಿ",
  "ex.raisin":"🍇 ನೀರಿನಲ್ಲಿ ಒಣದ್ರಾಕ್ಷಿ","ex.pickle":"🥒 ಉಪ್ಪಿನಕಾಯಿಗೆ ಸೌತೆಕಾಯಿಗೆ ಉಪ್ಪು","ex.plant":"🥀 ಉಪ್ಪು ಮಣ್ಣಿನಲ್ಲಿ ಬಾಡಿದ ಗಿಡ","ex.ors":"💧 ಒಆರ್‌ಎಸ್ ದ್ರಾವಣ",
  "v.ty":"ಹೊರಗಿನ ದ್ರಾವಣ","v.dir":"ನೀರಿನ ಚಲನೆ","v.ch":"ರಾಶಿಯ ಬದಲಾವಣೆ","v.m1":"ರಾಶಿ",
  "ty.in":"ಕಡಿಮೆ ಸಾರತೆ (ಅಲ್ಪ ಸಾರತೆಯ ದ್ರಾವಣ)","ty.out":"ಹೆಚ್ಚು ಸಾರತೆ (ಅಧಿಕ ಸಾರತೆಯ ದ್ರಾವಣ)","ty.none":"ಸಮ (ಸಮ ಸಾರತೆಯ ದ್ರಾವಣ)",
  "d.in":"ಜೀವಕೋಶದ ಒಳಗೆ","d.out":"ಜೀವಕೋಶದಿಂದ ಹೊರಗೆ","d.none":"ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ",
  "t1":"ಒಳಗೆ {ci} %, ಹೊರಗೆ {co} %: ನೀರು {dir} ಚಲಿಸುತ್ತದೆ.",
  "t2":"ಮಾದರಿ: ರಾಶಿಯ ಬದಲಾವಣೆ ≈ 1.2 × ({d}) = {ch} %, ಆದ್ದರಿಂದ {m} g {m1} g ಆಗುತ್ತದೆ.",
  "t3.raisin":"ಕೇಳಿ: ಒಣದ್ರಾಕ್ಷಿ ನೀರಿನಲ್ಲಿ ಏಕೆ ಉಬ್ಬುತ್ತದೆ, ಆದರೆ ದಪ್ಪ ಪಾಕದಲ್ಲಿ ಮತ್ತೆ ಏಕೆ ಮುದುಡುತ್ತದೆ?",
  "t3.pickle":"ಉಪ್ಪು ಸೌತೆಕಾಯಿಯಿಂದ ನೀರನ್ನು ಹೊರಗೆ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಜಾಡಿಯಲ್ಲಿ ದ್ರವ ತುಂಬುತ್ತದೆ; ಸೂಕ್ಷ್ಮಜೀವಿಗಳೂ ಹೀಗೆಯೇ ನೀರು ಕಳೆದುಕೊಳ್ಳುವುದರಿಂದ ಉಪ್ಪಿನಕಾಯಿ ಕೆಡುವುದಿಲ್ಲ.",
  "t3.plant":"ಅತಿಯಾದ ಗೊಬ್ಬರ ಮಣ್ಣಿನ ನೀರನ್ನು ಬೇರಿನ ರಸಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಾರವಾಗಿಸುತ್ತದೆ: ಬೇರುಗಳು ನೀರು ಕಳೆದುಕೊಂಡು ಗಿಡ ಬಾಡುತ್ತದೆ.",
  "t3.ors":"ಒಆರ್‌ಎಸ್ ದೇಹದ ದ್ರವಗಳಿಗಿಂತ ಸ್ವಲ್ಪ ತೆಳು, ಆದ್ದರಿಂದ ಕರುಳು ನೀರನ್ನು ಹೀರುತ್ತದೆ; ಅತಿ ಸಿಹಿಯಾದ ಪಾನೀಯ ಇದಕ್ಕೆ ವಿರುದ್ಧವಾಗಿ ನೀರನ್ನು ಹೊರಗೆ ಎಳೆಯುತ್ತದೆ.",
  "t4":"ಪೊರೆ ಸಣ್ಣ ನೀರಿನ ಅಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ, ದೊಡ್ಡ ದ್ರಾವ್ಯ ಕಣಗಳನ್ನಲ್ಲ; ಆದ್ದರಿಂದ ನೀರು ಹೆಚ್ಚು ಸಾರತೆಯ ದ್ರಾವಣದ ಕಡೆಗೆ ಚಲಿಸುತ್ತದೆ.",
  "c.in":"ಒಳಗೆ {c} %","c.out":"ಹೊರಗೆ {c} %","c.mem":"ಪೊರೆ","c.water":"ನೀರು","c.ors":"ಒಆರ್‌ಎಸ್",
  "q1":"ಫಲಕದಲ್ಲಿ: {ci} % ದ್ರಾವ್ಯ ಇರುವ ಜೀವಕೋಶವನ್ನು {co} % ದ್ರಾವಣದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಅದರ ರಾಶಿ {m} g. ನೀರು ಯಾವ ಕಡೆ ಚಲಿಸುತ್ತದೆ, ಹೊಸ ರಾಶಿ ಎಷ್ಟು? (ಬದಲಾವಣೆ ≈ 1.2 × ವ್ಯತ್ಯಾಸ ಎಂದು ತೆಗೆದುಕೊಳ್ಳಿ.)",
  "s1b":"ಬದಲಾವಣೆ = 1.2 × {d} = {ch} %",
  "s1cap":"1.2 × ವ್ಯತ್ಯಾಸ ಮಿತಿಯನ್ನು ಮೀರಿದೆ, ಆದ್ದರಿಂದ ಕೋಶಭಿತ್ತಿ ಬದಲಾವಣೆಯನ್ನು {ch} % ನಲ್ಲಿ ನಿಲ್ಲಿಸುತ್ತದೆ",
  "a1":"ನೀರು {dir} ಚಲಿಸುತ್ತದೆ; ಹೊಸ ರಾಶಿ {m1} g",
  "q2":"ಒಂದು ಕೆಂಪು ರಕ್ತ ಕಣವನ್ನು (ಒಳಗೆ 0.9 % ಉಪ್ಪು) {co} % ಉಪ್ಪಿನ ದ್ರಾವಣದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಅದಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "s2a":"ಹೋಲಿಸಿ: ಹೊರಗೆ {co} %, ಒಳಗೆ 0.9 %",
  "s2.in":"ಹೊರಗೆ ಕಡಿಮೆ ಸಾರತೆ: ನೀರು ಒಳಗೆ ಹೋಗುತ್ತದೆ",
  "s2.out":"ಹೊರಗೆ ಹೆಚ್ಚು ಸಾರತೆ: ನೀರು ಹೊರಗೆ ಬರುತ್ತದೆ",
  "s2.none":"ಎರಡೂ ಸಮ (ಸಮ ಸಾರತೆ): ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ",
  "a2.in":"ಅದು ಉಬ್ಬುತ್ತದೆ, ಒಡೆಯಲೂಬಹುದು","a2.out":"ಅದು ಮುದುಡುತ್ತದೆ","a2.none":"ಅದು ಹಾಗೆಯೇ ಇರುತ್ತದೆ — ಆದ್ದರಿಂದಲೇ ಸಲೈನ್ ಡ್ರಿಪ್‌ನಲ್ಲಿ 0.9 % ಉಪ್ಪು ಇರುತ್ತದೆ",
  "q3":"ಆಲೂಗಡ್ಡೆ ಪಟ್ಟಿಗಳ ರಾಶಿ ಶುದ್ಧ ನೀರಿನಲ್ಲಿ {g} % ಹೆಚ್ಚುತ್ತದೆ ಮತ್ತು {c} % ಸಕ್ಕರೆ ದ್ರಾವಣದಲ್ಲಿ {l} % ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಆಲೂಗಡ್ಡೆಯ ಸ್ವಂತ ಸಾರತೆಯನ್ನು ಅಂದಾಜು ಮಾಡಿ.",
  "s3a":"{c} % ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಬದಲಾವಣೆ {g} + {l} = {s} % ಇಳಿಯುತ್ತದೆ; {g} ÷ {s} ಭಾಗದಲ್ಲಿ ಅದು 0",
  "a3":"ಸುಮಾರು {ci} % (ಅಲ್ಲಿ ಬದಲಾವಣೆ ಇಲ್ಲ: ಸಮ ಸಾರತೆ)",
  "q4":"{m1} g ಒಣದ್ರಾಕ್ಷಿಯನ್ನು ರಾತ್ರಿಯಿಡೀ ನೆನೆಸಿದಾಗ {m2} g ಆಗುತ್ತದೆ. ರಾಶಿಯಲ್ಲಿ ಶೇಕಡಾ ಬದಲಾವಣೆ ಎಷ್ಟು?",
  "a4":"+{p} % (ನೀರು ಒಳಗೆ ಹೋಯಿತು)"
 }
},
kw:{
  en:{osm:["osmosis","osmotic","plasmolysis"],law:["osmosis","osmotic","diffusion","semi-permeable","semipermeable","partially permeable","hypotonic","hypertonic","isotonic","water potential"],
    ex:{raisin:["raisin","kishmish","soaked"],pickle:["pickle","cucumber","brine","salting"],plant:["wilt","fertiliser","fertilizer","salty soil","droop"],ors:["ors ","rehydration","diarrhoea","diarrhea","dehydrat"]},
    param:{ci:["inside"],co:["outside"],m:["mass"]},
    pct:["percent","per cent"],gram:["gram"],inw:["inside","cell sap","cell has","cell of"],pure:["pure water","plain water","fresh water","tap water"]},
  es:{osm:["ósmosis","osmosis","plasmólisis"],law:["ósmosis","osmosis","difusión","semipermeable","hipotónic","hipertónic","isotónic"],
    ex:{raisin:["pasas","uvas pasas"],pickle:["pepinillo","pepino","encurtido","salmuera"],plant:["marchit","fertilizante","suelo salino"],ors:["suero oral","rehidratación","diarrea","sro "]},
    param:{ci:["dentro"],co:["fuera"],m:["masa"]},
    pct:["por ciento"],gram:["gramo"],inw:["dentro","interior"],pure:["agua pura","agua del grifo","agua dulce"]},
  hi:{osm:["परासरण","जीवद्रव्यकुंचन"],law:["परासरण","विसरण","अर्धपारगम्य","अल्पपरासरी","अतिपरासरी","समपरासरी"],
    ex:{raisin:["किशमिश"],pickle:["अचार","खीरा","खीरे","नमक के घोल"],plant:["मुरझा","उर्वरक","खारी मिट्टी"],ors:["ओआरएस","जीवन रक्षक घोल","दस्त","निर्जलीकरण"]},
    param:{ci:["अंदर"],co:["बाहर"],m:["द्रव्यमान"]},
    pct:["प्रतिशत"],gram:["ग्राम"],inw:["अंदर","कोशिका में"],pure:["सादे पानी","सादा पानी","शुद्ध जल","साफ़ पानी"]},
  te:{osm:["ద్రవాభిసరణ","ప్లాస్మాలైసిస్"],law:["ద్రవాభిసరణ","విసరణ","అర్ధ పారగమ్య","అల్పగాఢత","సమగాఢత"],
    ex:{raisin:["ఎండు ద్రాక్ష","ఎండుద్రాక్ష","కిస్‌మిస్"],pickle:["ఊరగాయ","దోసకాయ","ఉప్పు నీటి"],plant:["వాడిపో","ఎరువు","ఉప్పు నేల"],ors:["ఓఆర్ఎస్","విరేచన","నిర్జలీకరణ"]},
    param:{ci:["లోపల"],co:["బయట"],m:["ద్రవ్యరాశి"]},
    pct:["శాతం"],gram:["గ్రాము","గ్రాం"],inw:["లోపల"],pure:["మంచి నీటి","శుద్ధ నీటి","మామూలు నీటి"]},
  ta:{osm:["சவ்வூடுபரவல்","பிளாஸ்மா சிதைவு"],law:["சவ்வூடுபரவல்","சவ்வூடு பரவல்","அரைகடத்து","குறை செறிவுக் கரைசல்","மிகை செறிவுக் கரைசல்"],
    ex:{raisin:["உலர் திராட்சை"],pickle:["ஊறுகாய்","வெள்ளரி","உப்பு நீர்"],plant:["வாடு","உரம்","உவர் மண்"],ors:["ஓஆர்எஸ்","வயிற்றுப்போக்கு","நீரிழப்பு"]},
    param:{ci:["உள்ளே"],co:["வெளியே"],m:["நிறை"]},
    pct:["சதவீத","விழுக்காடு"],gram:["கிராம்"],inw:["உள்ளே"],pure:["தூய நீர்","சாதாரண நீர்","நல்ல நீர்"]},
  kn:{osm:["ಅಭಿಸರಣ","ಜೀವದ್ರವ್ಯ ಸಂಕೋಚನ"],law:["ಅಭಿಸರಣ","ವಿಸರಣೆ","ಅರೆವ್ಯಾಪ್ಯ","ಸಾರತೆಯ ದ್ರಾವಣ"],
    ex:{raisin:["ಒಣದ್ರಾಕ್ಷಿ"],pickle:["ಉಪ್ಪಿನಕಾಯಿ","ಸೌತೆಕಾಯಿ","ಉಪ್ಪು ನೀರು"],plant:["ಬಾಡು","ಗೊಬ್ಬರ","ಉಪ್ಪು ಮಣ್ಣು"],ors:["ಒಆರ್‌ಎಸ್","ಅತಿಸಾರ","ನಿರ್ಜಲೀಕರಣ"]},
    param:{ci:["ಒಳಗೆ"],co:["ಹೊರಗೆ"],m:["ರಾಶಿ"]},
    pct:["ಶೇಕಡ"],gram:["ಗ್ರಾಂ"],inw:["ಒಳಗೆ"],pure:["ಶುದ್ಧ ನೀರು","ಶುದ್ಧ ನೀರಿನ","ಸಾಮಾನ್ಯ ನೀರು"]}
}
});
})(window.TB);
