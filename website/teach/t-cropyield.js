// Crop Yield & Agriculture Practices — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='cropyield', tx=TB.tr(ID);
// Yield per hectare Y = Ymax × min(1, W·e ÷ Wneed, (N + Nsoil) ÷ Nneed): the input in shortest supply limits the crop (Liebig's barrel).
// W = water applied in a season (mm), e = share that reaches the roots (flooding ≈ 50 %, drip ≈ 90 %), N = fertiliser nitrogen (kg/ha).
// Typical round values for each crop; Nsoil = nitrogen left by the pulse crop grown before (crop rotation).
const CROP={rice:{Y:6,Wn:1200,Nn:120,Ns:0},rotate:{Y:5,Wn:450,Nn:120,Ns:40},tomato:{Y:150,Wn:600,Nn:250,Ns:0},drip:{Y:10,Wn:550,Nn:150,Ns:0}};
const crop=ex=>CROP[ex&&ex.id]||CROP.rice;
TB.topic({
id:ID, subj:'bio', ord:50, short:'Y = Yₘ × min(…)',
hint:[],
route:[{kw:'cy',s:14}],
formula:'Y = Y<sub>m</sub> × min(1, We ÷ W<sub>0</sub>, N ÷ N<sub>0</sub>)',
params:{ W:{l:'p.W',u:'mm',min:0,max:3000,step:50}, e:{l:'p.e',u:'%',min:30,max:95,step:5}, N:{l:'p.N',u:'kg/ha',min:0,max:300,step:10}, A:{l:'p.A',u:'ha',min:0.5,max:50,step:0.5} },
examples:[
  {id:'rice',set:{W:2400,e:50,N:100,A:2}},
  {id:'rotate',set:{W:800,e:60,N:80,A:1.5}},
  {id:'tomato',set:{W:700,e:90,N:200,A:0.5}},
  {id:'drip',set:{W:600,e:90,N:150,A:4}}
],
calc(p,ex){ const C=crop(ex||this&&this._ex), W=Math.max(0,+p.W||0), e=clamp(+p.e||0,1,100), N=Math.max(0,+p.N||0), A=Math.max(0.01,+p.A||0.01);
  const We=W*e/100, fw=We/C.Wn, Nt=N+C.Ns, fn=Nt/C.Nn, f=Math.min(1,fw,fn), Y=C.Y*f, lim=f>=1?'none':fw<=fn?'water':'nit';
  return {C,W,e,N,A,We,fw,Nt,fn,f,Y,tot:Y*A,lim,m3:W*10*A,per:Y*A>0?W*10*A/(Y*A):0,wasteW:Math.max(0,W-C.Wn/(e/100)),wasteN:Math.max(0,Nt-C.Nn)}; },
vals(p,r,ex){ r=this.calc(p,ex);
  return [[tx('v.We'),fmt(r.We,0)+' mm ('+tx('v.need',{n:fmt(r.C.Wn)})+')'],[tx('v.Nt'),fmt(r.Nt,0)+' kg/ha ('+tx('v.need',{n:fmt(r.C.Nn)})+')'],[tx('v.lim'),tx('l.'+r.lim)],[tx('v.Y'),fmt(r.Y,1)+' t/ha'],[tx('v.tot'),fmt(r.tot,1)+' t'],[tx('v.m3'),fmt(r.m3,0)+' m³'],[tx('v.per'),r.tot>0?fmt(r.per,0)+' m³':'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ r=this.calc(p,ex); const C=r.C, out=[], pc=x=>fmt(Math.min(x,9.99)*100,0)+' %', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={A:fmt(r.A),W:fmt(r.W),e:fmt(r.e),We:fmt(r.We,0),Wn:fmt(C.Wn),fw:pc(r.fw),N:fmt(r.N),Ns:fmt(C.Ns),Nt:fmt(r.Nt,0),Nn:fmt(C.Nn),fn:pc(r.fn),
    Y:fmt(r.Y,1),f:pc(r.f),CY:fmt(C.Y),tot:fmt(r.tot,1),eq:Math.abs(Math.round(r.Y*10)/10*r.A-r.tot)<0.005?'=':'≈'};
  out.push(S('s.'+ex.id)+' '+S('field',v));
  out.push(S('idea'));
  out.push(S('water',v));
  out.push(S(C.Ns?'nRot':'n',v));
  out.push(S(r.lim==='none'?'best':r.lim==='water'?'limW':'limN',v)+' '+S('harvest',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ r=this.calc(p,ex);
  return [tx('t1',{We:fmt(r.We,0),wp:fmt(Math.min(r.fw,9.99)*100,0),N:fmt(r.Nt,0),np:fmt(Math.min(r.fn,9.99)*100,0),Y:fmt(r.Y,1),A:fmt(r.A),T:fmt(r.tot,1)}),tx('w.'+r.lim),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r0,t,ex){
  const r=this.calc(p,ex), id=ex.id, fin=t>=999, g=fin?1:clamp((t%7)/4,0,1), k=r.f*g;
  sky(c,W,H);
  const gy=340;
  c.fillStyle='#6d4c41'; c.fillRect(0,gy,560,H-gy);
  // water and nitrogen supplied (drops and granules)
  const nd=clamp(Math.round(r.W/200),0,14), ng=clamp(Math.round(r.N/25),0,12);
  if(id==='rice'){ c.fillStyle='rgba(79,195,247,'+clamp(0.15+r.fw*0.4,0.15,0.6)+')'; c.fillRect(0,gy-14,560,18); }
  if(id==='tomato'){ c.strokeStyle='#cfd8dc'; c.lineWidth=4; c.fillStyle='rgba(178,235,242,0.18)'; c.beginPath(); c.moveTo(20,gy); c.lineTo(20,110); c.lineTo(280,40); c.lineTo(540,110); c.lineTo(540,gy); c.closePath(); c.fill(); c.stroke(); }
  for(let row=0;row<(id==='tomato'?4:5);row++){ for(let i=0;i<9;i++){ const x=40+i*58+(row%2)*12, base=gy+10+row*36;
    if(id==='rotate'&&i<3){ c.fillStyle='#8bc34a'; c.beginPath(); c.arc(x,base-6,7,0,7); c.fill(); continue; }
    const hh=(id==='tomato'?150:id==='drip'?100:id==='rice'?60:70)*(0.2+0.8*k)*(1-row*0.12);
    c.strokeStyle=id==='rice'?'#9ccc65':id==='drip'?'#558b2f':id==='rotate'?'#c0a060':'#33691e'; c.lineWidth=id==='tomato'?4:3;
    c.beginPath(); c.moveTo(x,base); c.quadraticCurveTo(x+Math.sin(t*1.5+i+row)*6,base-hh*0.6,x+Math.sin(t*1.5+i)*4,base-hh); c.stroke();
    if(id==='tomato'){ const nt=Math.round(r.f*4*g); c.fillStyle='#e53935'; for(let q=0;q<nt;q++){ c.beginPath(); c.arc(x+(q%2?7:-7),base-hh*(0.3+q*0.15),6,0,7); c.fill(); } }
    else if(r.f*g>0.4){ c.fillStyle=id==='drip'?'#fdd835':'#e6c35c'; c.beginPath(); c.ellipse(x+Math.sin(t*1.5+i)*4,base-hh,4,9*k,0.2,0,7); c.fill(); } }
    if(id==='drip'){ c.strokeStyle='#212121'; c.lineWidth=3; c.beginPath(); c.moveTo(20,gy+14+row*36); c.lineTo(540,gy+14+row*36); c.stroke(); } }
  if(id==='rotate') label(c,tx('c.pulse'),110,gy-60,'#8bc34a',12);
  for(let i=0;i<nd;i++){ const f=fin?0.5:((t*0.5+i/Math.max(1,nd))%1);
    const x=id==='drip'?50+(i%9)*58:30+((i*71)%500), y=id==='drip'?gy+16+(i%5)*36+f*10:20+f*(gy-30);
    c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x,y,id==='drip'?3:4,0,7); c.fill(); }
  for(let i=0;i<ng;i++){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(50+((i*89)%480),gy+6+((i*13)%10),3,0,7); c.fill(); }
  label(c,tx('c.ex.'+id),280,id==='tomato'?150:60,THEME.ink,15);
  label(c,tx('c.harvest',{Y:fmt(r.Y*g,1),T:fmt(r.tot*g,1)}),280,H-22,THEME.gold,15);
  readout(c,['Y = '+fmt(r.C.Y)+' × '+tx('mn')+'(1, '+fmt(r.We,0)+'/'+fmt(r.C.Wn)+', '+fmt(r.Nt,0)+'/'+fmt(r.C.Nn)+')','Y = '+fmt(r.Y,1)+' t/ha × '+fmt(r.A)+' ha = '+fmt(r.tot,1)+' t'],578,12);
  // right: the barrel of the minimum: each stave = share of the need supplied; the yield fills only to the shortest stave
  const bx=640, by=130, bw=180, bh=300, Yp=v=>by+bh-clamp(v,0,1.2)/1.2*bh;
  c.fillStyle=THEME.panel; rr(c,580,100,370,430,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.barrel'),765,120,350);
  c.strokeStyle=THEME.muted; c.setLineDash([5,4]); c.beginPath(); c.moveTo(bx-10,Yp(1)); c.lineTo(bx+bw+10,Yp(1)); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText('100 %',bx+bw+14,Yp(1)+4);
  const lvl=r.f*g; c.fillStyle='rgba(255,201,77,0.55)'; c.fillRect(bx,Yp(lvl),bw,by+bh-Yp(lvl));
  if(!fin&&r.f<1&&lvl>=r.f*0.98){ c.fillStyle='rgba(255,201,77,0.8)'; for(let i=0;i<3;i++){ const yy=Yp(lvl)+((t*60+i*20)%60); c.beginPath(); c.arc(bx+bw+4+((t*40+i*13)%20),yy,3,0,7); c.fill(); } }
  [[r.fw,'#4fc3f7','c.water'],[r.fn,'#aed581','c.nit']].forEach(([v,col,kk],i)=>{ const x=bx+10+i*90; c.fillStyle=col; rr(c,x,Yp(v),70,by+bh-Yp(v),6); c.fill(); c.globalAlpha=1;
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(fmt(Math.min(v,9.99)*100,0)+' %',x+35,Math.max(by-2,Yp(v)-8),70); c.font='700 12px '+CF; c.fillText(tx(kk),x+35,by+bh+18,86); });
  c.fillStyle='rgba(255,201,77,0.45)'; c.fillRect(bx,Yp(lvl),bw,by+bh-Yp(lvl)); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,bw,bh);
  c.fillStyle=r.lim==='none'?THEME.good:THEME.fric; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.lim',{l:tx('l.'+r.lim)}),765,by+bh+44,350);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.yield',{p:fmt(r.f*100,0)}),765,by+bh+66,350);
},
problems(p,r0,ex){
  const r=this.calc(p,ex), C=r.C;
  const cur={from:true,q:tx('q1',{W:fmt(r.W),e:fmt(r.e),N:fmt(r.Nt,0),A:fmt(r.A),Ym:fmt(C.Y),Wn:fmt(C.Wn),Nn:fmt(C.Nn)}),
    steps:[`W·e = ${fmt(r.W)} × ${fmt(r.e)} % = ${fmt(r.We,0)} mm → We ÷ W₀ = ${fmt(r.We,0)} ÷ ${fmt(C.Wn)} = ${fmt(r.fw,2)}`,`N ÷ N₀ = ${fmt(r.Nt,0)} ÷ ${fmt(C.Nn)} = ${fmt(r.fn,2)}`,`Y = ${fmt(C.Y)} × ${fmt(r.f,2)} = ${fmt(r.Y,1)} t/ha; × ${fmt(r.A)} ha = ${fmt(r.tot,1)} t`],ans:tx('a1',{Y:fmt(r.Y,1),T:fmt(r.tot,1),l:tx('l.'+r.lim)})};
  const n2=pick([450,600,900,1200]), e2=pick([75,80]);
  const q2={q:tx('q2',{n:n2,e:e2}),steps:[`${n2} ÷ 50 % = ${n2*2} mm`,`${n2} ÷ ${e2} % = ${fmt(n2*100/e2,0)} mm`],ans:tx('a2',{a:n2*2,b:fmt(n2*100/e2,0),s:fmt(n2*2-n2*100/e2,0)})};
  const Y3=pick([4,5,6,8]), a3=pick([60,80,100]), b3=pick([50,70,90]), f3=Math.min(1,a3/100,b3/100);
  const q3={q:tx('q3',{Y:Y3,a:a3,b:b3}),steps:[`${tx('mn')}(1, ${fmt(a3/100,2)}, ${fmt(b3/100,2)}) = ${fmt(f3,2)}`,`Y = ${Y3} × ${fmt(f3,2)} = ${fmt(Y3*f3,1)} t/ha`],ans:fmt(Y3*f3,1)+' t/ha'};
  const c4=pick([30,40,50]), A4=pick([2,3,5]);
  const q4={q:tx('q4',{c:c4,A:A4}),steps:[`120 − ${c4} = ${120-c4} kg/ha`,`${120-c4} × ${A4} = ${(120-c4)*A4} kg`],ans:tx('a4',{n:120-c4,t:(120-c4)*A4})};
  return [cur,q2,q3,q4];
},
// "2400 mm" → W; "50 %" → e; "100 kg nitrogen per hectare" → N; "2 ha" / "5 acres" → A
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind==='used') return; const a=aft(n);
    if(st(a,K.mmw)){ setP('W',n.v); n.kind='used'; return; }
    if(a[0]==='%'){ setP('e',n.v); n.kind='used'; return; }
    if(n.kind==='mass'){ setP('N',n.v*n.f); n.kind='used'; return; }
    if(st(a,K.haw)){ setP('A',n.v); n.kind='used'; return; }
    if(st(a,K.acw)){ setP('A',n.v*0.4047,tx('und.acre',{a:fmt(n.v),h:fmt(n.v*0.4047,1)})); n.kind='used'; } }); },
tests:[
  ["en","rice paddy field irrigation and crop yield: 2400 mm of water by flooding, 50 % reaches the roots, 100 kg nitrogen per hectare, 2 ha","rice",{"W":2400,"e":50,"N":100,"A":2}],
  ["en","crop rotation: wheat after pulses, crop yield with 800 mm water, 60 % efficient, 80 kg fertiliser nitrogen, 1.5 ha","rotate",{"W":800,"e":60,"N":80,"A":1.5}],
  ["en","greenhouse tomatoes crop yield: 700 mm of water, 90 % efficient, 200 kg nitrogen per hectare, 0.5 ha","tomato",{"W":700,"e":90,"N":200,"A":0.5}],
  ["en","drip irrigation on maize: 600 mm water, 90 % efficient, 150 kg nitrogen, 4 ha. what crop yield?","drip",{"W":600,"e":90,"N":150,"A":4}],
  ["es","riego por goteo en maíz: 600 mm de agua, 90 % de eficiencia, 150 kg de nitrógeno, 4 ha, rendimiento del cultivo","drip",{"W":600,"e":90,"N":150,"A":4}],
  ["hi","धान के खेत में सिंचाई और फसल उपज: 2400 मिमी पानी, 50 % जड़ों तक, 100 किलो नाइट्रोजन प्रति हेक्टेयर, 2 हेक्टेयर","rice",{"W":2400,"e":50,"N":100,"A":2}],
  ["te","పంట మార్పిడి: పప్పుధాన్యాల తర్వాత గోధుమ, పంట దిగుబడి 800 మి.మీ నీరు, 60 %, 80 కిలోల నత్రజని, 1.5 హెక్టార్లు","rotate",{"W":800,"e":60,"N":80,"A":1.5}],
  ["ta","பசுமைக் குடில் தக்காளி பயிர் மகசூல்: 700 மி.மீ நீர், 90 %, 200 கிலோ நைட்ரஜன், 0.5 ஹெக்டேர்","tomato",{"W":700,"e":90,"N":200,"A":0.5}],
  ["kn","ಹನಿ ನೀರಾವರಿ ಮೆಕ್ಕೆಜೋಳ ಬೆಳೆ ಇಳುವರಿ: 600 ಮಿ.ಮೀ ನೀರು, 90 %, 150 ಕೆ.ಜಿ ಸಾರಜನಕ, 4 ಹೆಕ್ಟೇರ್","drip",{"W":600,"e":90,"N":150,"A":4}]
],
i18n:{
 en:{
  "sw.s.rice":"A farmer floods a rice field.","sw.s.rotate":"A farmer sows wheat in a field where pulses (beans, lentils) grew last season.","sw.s.tomato":"Tomatoes grow in a glasshouse.","sw.s.drip":"Maize is watered by drip pipes that drip right at the roots.","sw.field":"The field is {A} ha (hectares; 1 ha is a square 100 m on each side).","sw.idea":"A crop needs enough water and nutrients. Like a barrel that holds water only up to its <b>shortest plank</b>, the input in shortest supply sets the harvest.","sw.water":"Water: {W} mm is given, and {e} % reaches the roots: {W} × {e} % = {We} mm. The crop needs {Wn} mm, so that is <b>{fw}</b> of its need.","sw.nRot":"Nitrogen (plant food): {N} kg/ha of fertiliser + {Ns} left by the pulses = {Nt} kg/ha. The crop needs {Nn}, so that is <b>{fn}</b>.","sw.n":"Nitrogen (plant food): {N} kg/ha (kilograms on each hectare). The crop needs {Nn}, so that is <b>{fn}</b>.","sw.best":"Both needs are met, so the crop gives its best: <b>{Y} t/ha</b> (tonnes per hectare). Adding more only wastes water and fertiliser.","sw.limW":"The shorter one is <b>water</b>, so the yield is {f} of {CY} = <b>{Y} t/ha</b> (tonnes per hectare). More fertiliser would not help.","sw.limN":"The shorter one is <b>nitrogen</b>, so the yield is {f} of {CY} = <b>{Y} t/ha</b> (tonnes per hectare). More water would not help.","sw.harvest":"Harvest: {Y} × {A} {eq} <b>{tot} t</b>.","sw.try":"Try it: change the \"water reaching roots\" slider (flooding about 50 %, drip about 90 %) and watch the yield and the barrel's shortest plank change.",
  "name":"Crop Yield & Agriculture Practices", "short":"Y = Yₘ × min(…)", "mn":"min",
  "fsub":"Y = yield (t/ha), Yₘ = the most the crop can give, W₀ and N₀ = what it needs, W = water applied (mm), e = share reaching the roots, N = nitrogen available (kg/ha); the input in shortest supply limits the crop",
  "idea":"A crop needs enough water, nutrients, sunlight and care. The yield rises as each input gets closer to what the crop needs, but the input in shortest supply sets the limit: extra fertiliser cannot make up for too little water. Good practices supply each input efficiently.",
  "p.W":"water applied W","p.e":"water reaching roots e","p.N":"nitrogen fertiliser N","p.A":"field area A",
  "ex.rice":"🌾 Irrigating a rice field","ex.rotate":"🔄 Crop rotation: wheat after pulses","ex.tomato":"🍅 Tomatoes in a glasshouse","ex.drip":"💧 Drip irrigation on maize",
  "v.We":"water reaching roots","v.need":"need {n}","v.Nt":"nitrogen available","v.lim":"limited by","v.Y":"yield per hectare Y","v.tot":"harvest","v.m3":"water used","v.per":"water per tonne",
  "l.water":"water","l.nit":"nitrogen","l.none":"nothing (needs met)",
  "t1":"{We} mm reaches the roots ({wp} % of the need) and {N} kg/ha of nitrogen is available ({np} %). Yield = {Y} t/ha, so {A} ha gives {T} tonnes.",
  "w.water":"Water is the shortest stave now: more fertiliser would be wasted until the crop gets more water, or the water is used more efficiently.",
  "w.nit":"Nitrogen is the shortest stave now: the crop has water to spare, so extra water is wasted until it gets more nitrogen (fertiliser, manure or a pulse crop).",
  "w.none":"Both needs are met: the crop reaches its maximum for these conditions. Adding more water or fertiliser now only wastes them and can wash nitrates into rivers and groundwater.",
  "t3.rice":"Rice is often grown in flooded fields, which use a lot of water: much soaks away or evaporates. Methods such as alternate wetting and drying save water while keeping yields.",
  "t3.rotate":"Pulses (gram, lentils, beans) have root nodules with bacteria that fix nitrogen from the air. Growing wheat after them needs less fertiliser, and changing crops each season also breaks pest cycles.",
  "t3.tomato":"A glasshouse keeps tomatoes warm and protected, and water and nutrients are fed carefully, so the yield per hectare is many times higher than in an open field.",
  "t3.drip":"Drip irrigation puts water right at the roots through pipes with small holes, so about 90 % reaches the crop compared with about 50 % for flooding. The same harvest needs far less water.",
  "t4":"Ask: set the efficiency from 50 % to 90 %. How much less water is needed for the same yield? Which farms near you could use this?",
  "q1":"On the board: {W} mm of water with {e} % reaching the roots, {N} kg/ha of nitrogen, {A} ha. The crop gives at most {Ym} t/ha and needs {Wn} mm and {Nn} kg/ha. Find the yield and the harvest.",
  "a1":"Y = {Y} t/ha; harvest {T} t (limited by {l})",
  "q2":"A crop needs {n} mm of water at its roots. Flooding gets 50 % of the water to the roots; drip irrigation gets {e} %. How much water must be applied each way?",
  "a2":"flooding {a} mm, drip {b} mm: drip saves {s} mm",
  "q3":"A crop can give at most {Y} t/ha. The water supplied is {a} % of its need and the nitrogen {b} % of its need. Using the rule \"the shortest supply limits\", find the yield.",
  "q4":"Wheat needs 120 kg of nitrogen per hectare. The pulse crop grown before it left {c} kg/ha in the soil. How much fertiliser nitrogen is needed per hectare, and for a {A} ha field?",
  "a4":"{n} kg/ha; {t} kg for the field",
  "und.acre":"{a} acres = {h} ha",
  "c.ex.rice":"flooded rice field","c.ex.rotate":"wheat after a pulse crop","c.ex.tomato":"tomatoes in a glasshouse","c.ex.drip":"maize with drip lines","c.pulse":"pulses left nitrogen",
  "c.harvest":"{Y} t/ha → harvest {T} t","c.barrel":"the shortest stave sets the yield","c.water":"water","c.nit":"nitrogen","c.lim":"limited by: {l}","c.yield":"yield = {p} % of the maximum"
 },
 es:{
  "sw.s.rice":"Un agricultor inunda un arrozal.","sw.s.rotate":"Un agricultor siembra trigo en un campo donde la temporada pasada crecieron legumbres (frijoles, lentejas).","sw.s.tomato":"Unos tomates crecen en un invernadero.","sw.s.drip":"El maíz se riega con tubos de goteo que gotean justo en las raíces.","sw.field":"El campo mide {A} ha (hectáreas; 1 ha es un cuadrado de 100 m de lado).","sw.idea":"Un cultivo necesita bastante agua y nutrientes. Como un barril que solo guarda agua hasta su <b>tabla más corta</b>, lo que más escasea decide la cosecha.","sw.water":"Agua: se dan {W} mm y el {e} % llega a las raíces: {W} × {e} % = {We} mm. El cultivo necesita {Wn} mm, así que eso es el <b>{fw}</b> de lo que necesita.","sw.nRot":"Nitrógeno (alimento de la planta): {N} kg/ha de fertilizante + {Ns} que dejaron las legumbres = {Nt} kg/ha. El cultivo necesita {Nn}, así que eso es el <b>{fn}</b>.","sw.n":"Nitrógeno (alimento de la planta): {N} kg/ha (kilogramos en cada hectárea). El cultivo necesita {Nn}, así que eso es el <b>{fn}</b>.","sw.best":"Las dos necesidades están cubiertas, así que el cultivo da lo máximo: <b>{Y} t/ha</b> (toneladas por hectárea). Añadir más solo desperdicia agua y fertilizante.","sw.limW":"Lo que más escasea es <b>el agua</b>, así que el rendimiento es el {f} de {CY} = <b>{Y} t/ha</b> (toneladas por hectárea). Más fertilizante no ayudaría.","sw.limN":"Lo que más escasea es <b>el nitrógeno</b>, así que el rendimiento es el {f} de {CY} = <b>{Y} t/ha</b> (toneladas por hectárea). Más agua no ayudaría.","sw.harvest":"Cosecha: {Y} × {A} {eq} <b>{tot} t</b>.","sw.try":"Pruébalo: cambia el control \"agua que llega a las raíces\" (inundación, un 50 %; goteo, un 90 %) y mira cómo cambian el rendimiento y la tabla más corta del barril.",
  "name":"Rendimiento de los cultivos y prácticas agrícolas", "short":"Y = Yₘ × mín(…)", "mn":"mín",
  "fsub":"Y = rendimiento (t/ha), Yₘ = lo máximo que da el cultivo, W₀ y N₀ = lo que necesita, W = agua aplicada (mm), e = parte que llega a las raíces, N = nitrógeno disponible (kg/ha); el recurso más escaso limita la cosecha",
  "idea":"Un cultivo necesita suficiente agua, nutrientes, luz y cuidados. El rendimiento sube a medida que cada recurso se acerca a lo que el cultivo necesita, pero el recurso más escaso pone el límite: más fertilizante no compensa la falta de agua. Las buenas prácticas aportan cada recurso de forma eficiente.",
  "p.W":"agua aplicada W","p.e":"agua que llega a las raíces e","p.N":"fertilizante nitrogenado N","p.A":"superficie del campo A",
  "ex.rice":"🌾 Riego de un arrozal","ex.rotate":"🔄 Rotación: trigo después de legumbres","ex.tomato":"🍅 Tomates en invernadero","ex.drip":"💧 Riego por goteo en maíz",
  "v.We":"agua que llega a las raíces","v.need":"necesita {n}","v.Nt":"nitrógeno disponible","v.lim":"limitado por","v.Y":"rendimiento por hectárea Y","v.tot":"cosecha","v.m3":"agua usada","v.per":"agua por tonelada",
  "l.water":"el agua","l.nit":"el nitrógeno","l.none":"nada (necesidades cubiertas)",
  "t1":"Llegan {We} mm a las raíces ({wp} % de lo necesario) y hay {N} kg/ha de nitrógeno ({np} %). Rendimiento = {Y} t/ha, así que {A} ha dan {T} toneladas.",
  "w.water":"El agua es ahora la duela más corta: más fertilizante se desperdiciaría hasta que el cultivo reciba más agua o se aproveche mejor.",
  "w.nit":"El nitrógeno es ahora la duela más corta: al cultivo le sobra agua, así que el agua extra se desperdicia hasta que reciba más nitrógeno (fertilizante, estiércol o una legumbre).",
  "w.none":"Ambas necesidades están cubiertas: el cultivo llega a su máximo en estas condiciones. Añadir más agua o fertilizante solo los desperdicia y puede arrastrar nitratos a ríos y aguas subterráneas.",
  "t3.rice":"El arroz suele cultivarse en campos inundados, que gastan mucha agua: gran parte se filtra o se evapora. Métodos como alternar humedecimiento y secado ahorran agua sin perder rendimiento.",
  "t3.rotate":"Las legumbres (garbanzos, lentejas, judías) tienen nódulos en las raíces con bacterias que fijan el nitrógeno del aire. El trigo que se siembra después necesita menos fertilizante, y cambiar de cultivo cada temporada también corta los ciclos de las plagas.",
  "t3.tomato":"Un invernadero mantiene los tomates calientes y protegidos, y el agua y los nutrientes se dan con cuidado, así que el rendimiento por hectárea es muchas veces mayor que al aire libre.",
  "t3.drip":"El riego por goteo lleva el agua justo a las raíces por tubos con pequeños agujeros, así que llega al cultivo cerca del 90 %, frente a cerca del 50 % al inundar. La misma cosecha necesita mucha menos agua.",
  "t4":"Pregunta: cambia la eficiencia del 50 % al 90 %. ¿Cuánta agua menos hace falta para el mismo rendimiento? ¿Qué granjas cercanas podrían usarlo?",
  "q1":"En la pizarra: {W} mm de agua con un {e} % que llega a las raíces, {N} kg/ha de nitrógeno, {A} ha. El cultivo da como máximo {Ym} t/ha y necesita {Wn} mm y {Nn} kg/ha. Halla el rendimiento y la cosecha.",
  "a1":"Y = {Y} t/ha; cosecha {T} t (limitada por {l})",
  "q2":"Un cultivo necesita {n} mm de agua en sus raíces. Al inundar llega a las raíces el 50 % del agua; con riego por goteo, el {e} %. ¿Cuánta agua hay que aplicar en cada caso?",
  "a2":"inundación {a} mm, goteo {b} mm: el goteo ahorra {s} mm",
  "q3":"Un cultivo puede dar como máximo {Y} t/ha. El agua aportada es el {a} % de lo que necesita y el nitrógeno el {b} %. Con la regla \"limita el recurso más escaso\", halla el rendimiento.",
  "q4":"El trigo necesita 120 kg de nitrógeno por hectárea. La legumbre cultivada antes dejó {c} kg/ha en el suelo. ¿Cuánto nitrógeno de fertilizante se necesita por hectárea, y para un campo de {A} ha?",
  "a4":"{n} kg/ha; {t} kg para el campo",
  "und.acre":"{a} acres = {h} ha",
  "c.ex.rice":"arrozal inundado","c.ex.rotate":"trigo después de una legumbre","c.ex.tomato":"tomates en invernadero","c.ex.drip":"maíz con goteo","c.pulse":"la legumbre dejó nitrógeno",
  "c.harvest":"{Y} t/ha → cosecha {T} t","c.barrel":"la duela más corta fija el rendimiento","c.water":"agua","c.nit":"nitrógeno","c.lim":"limitado por: {l}","c.yield":"rendimiento = {p} % del máximo"
 },
 hi:{
  "sw.s.rice":"एक किसान धान के खेत में पानी भर देता है।","sw.s.rotate":"एक किसान ऐसे खेत में गेहूँ बोता है जहाँ पिछले मौसम में दालें (सेम, मसूर) उगी थीं।","sw.s.tomato":"काँच-घर में टमाटर उग रहे हैं।","sw.s.drip":"मक्का को टपक पाइपों से पानी दिया जाता है जो ठीक जड़ों पर बूँद-बूँद पानी टपकाते हैं।","sw.field":"खेत {A} ha (हेक्टेयर; 1 ha यानी 100 m भुजा वाला एक वर्ग) का है।","sw.idea":"फसल को काफ़ी पानी और पोषक तत्व चाहिए। जैसे एक पीपा अपने <b>सबसे छोटे तख़्ते</b> तक ही पानी भर पाता है, वैसे ही जो चीज़ सबसे कम है वही उपज तय करती है।","sw.water":"पानी: {W} mm दिया जाता है, और उसका {e} % जड़ों तक पहुँचता है: {W} × {e} % = {We} mm। फसल को {Wn} mm चाहिए, इसलिए यह उसकी ज़रूरत का <b>{fw}</b> है।","sw.nRot":"नाइट्रोजन (पौधे का भोजन): {N} kg/ha उर्वरक + दालों से बचा {Ns} = {Nt} kg/ha। फसल को {Nn} चाहिए, इसलिए यह <b>{fn}</b> है।","sw.n":"नाइट्रोजन (पौधे का भोजन): {N} kg/ha (हर हेक्टेयर पर किलोग्राम)। फसल को {Nn} चाहिए, इसलिए यह <b>{fn}</b> है।","sw.best":"दोनों ज़रूरतें पूरी हैं, इसलिए फसल अपनी सबसे अच्छी उपज देती है: <b>{Y} t/ha</b> (टन प्रति हेक्टेयर)। और डालने से बस पानी और उर्वरक बर्बाद होते हैं।","sw.limW":"कम पड़ने वाली चीज़ <b>पानी</b> है, इसलिए उपज {CY} का {f} = <b>{Y} t/ha</b> (टन प्रति हेक्टेयर) है। और उर्वरक से कोई फ़ायदा नहीं होगा।","sw.limN":"कम पड़ने वाली चीज़ <b>नाइट्रोजन</b> है, इसलिए उपज {CY} का {f} = <b>{Y} t/ha</b> (टन प्रति हेक्टेयर) है। और पानी से कोई फ़ायदा नहीं होगा।","sw.harvest":"कुल फसल: {Y} × {A} {eq} <b>{tot} t</b>।","sw.try":"करके देखिए: \"जड़ों तक पानी\" वाला स्लाइडर बदलिए (खेत में पानी भरने पर लगभग 50 %, टपक सिंचाई में लगभग 90 %) और उपज और पीपे का सबसे छोटा तख़्ता बदलते देखिए।",
  "name":"फसल उपज और कृषि पद्धतियाँ", "short":"Y = Yₘ × न्यूनतम(…)", "mn":"न्यूनतम",
  "fsub":"Y = उपज (t/ha), Yₘ = फसल की अधिकतम उपज, W₀ और N₀ = उसकी ज़रूरत, W = दिया गया पानी (mm), e = जड़ों तक पहुँचा भाग, N = उपलब्ध नाइट्रोजन (kg/ha); जो साधन सबसे कम है वही फसल को सीमित करता है",
  "idea":"फसल को पर्याप्त पानी, पोषक तत्व, धूप और देखभाल चाहिए। हर साधन फसल की ज़रूरत के जितना पास पहुँचता है, उपज उतनी बढ़ती है, पर सबसे कम उपलब्ध साधन सीमा तय करता है: अधिक उर्वरक पानी की कमी पूरी नहीं कर सकता। अच्छी पद्धतियाँ हर साधन कुशलता से देती हैं।",
  "p.W":"दिया गया पानी W","p.e":"जड़ों तक पानी e","p.N":"नाइट्रोजन उर्वरक N","p.A":"खेत का क्षेत्रफल A",
  "ex.rice":"🌾 धान के खेत की सिंचाई","ex.rotate":"🔄 फसल चक्र: दालों के बाद गेहूँ","ex.tomato":"🍅 काँच-घर में टमाटर","ex.drip":"💧 मक्का में टपक सिंचाई",
  "v.We":"जड़ों तक पानी","v.need":"ज़रूरत {n}","v.Nt":"उपलब्ध नाइट्रोजन","v.lim":"सीमित करने वाला","v.Y":"प्रति हेक्टेयर उपज Y","v.tot":"कुल पैदावार","v.m3":"लगा पानी","v.per":"प्रति टन पानी",
  "l.water":"पानी","l.nit":"नाइट्रोजन","l.none":"कुछ नहीं (ज़रूरतें पूरी)",
  "t1":"{We} mm पानी जड़ों तक पहुँचता है (ज़रूरत का {wp} %) और {N} kg/ha नाइट्रोजन उपलब्ध है ({np} %)। उपज = {Y} t/ha, इसलिए {A} ha से {T} टन।",
  "w.water":"अभी पानी सबसे छोटी पट्टी है: जब तक फसल को अधिक पानी न मिले या पानी कुशलता से न लगे, अधिक उर्वरक बेकार जाएगा।",
  "w.nit":"अभी नाइट्रोजन सबसे छोटी पट्टी है: फसल के पास पानी बचा है, इसलिए अधिक नाइट्रोजन (उर्वरक, गोबर खाद या दलहनी फसल) मिलने तक अतिरिक्त पानी बेकार है।",
  "w.none":"दोनों ज़रूरतें पूरी हैं: इन परिस्थितियों में फसल अपनी अधिकतम उपज पर है। अब और पानी या उर्वरक देना केवल बर्बादी है और नाइट्रेट नदियों व भूजल में बह सकते हैं।",
  "t3.rice":"धान अक्सर पानी भरे खेतों में उगाया जाता है, जिसमें बहुत पानी लगता है: काफ़ी पानी रिसकर या भाप बनकर चला जाता है। बारी-बारी से गीला-सूखा करने जैसी विधियाँ उपज बनाए रखते हुए पानी बचाती हैं।",
  "t3.rotate":"दलहनों (चना, मसूर, सेम) की जड़ों में ग्रंथिकाएँ होती हैं जिनके जीवाणु हवा की नाइट्रोजन स्थिर करते हैं। उनके बाद गेहूँ बोने पर कम उर्वरक लगता है, और हर मौसम फसल बदलने से कीटों का चक्र भी टूटता है।",
  "t3.tomato":"काँच-घर टमाटरों को गर्म और सुरक्षित रखता है, और पानी व पोषक तत्व सावधानी से दिए जाते हैं, इसलिए प्रति हेक्टेयर उपज खुले खेत से कई गुना अधिक होती है।",
  "t3.drip":"टपक सिंचाई छोटे छेदों वाली नलियों से पानी सीधे जड़ों पर देती है, इसलिए लगभग 90 % पानी फसल तक पहुँचता है, जबकि पानी भरने में लगभग 50 %। उतनी ही पैदावार के लिए बहुत कम पानी लगता है।",
  "t4":"पूछिए: दक्षता 50 % से 90 % कीजिए। उतनी ही उपज के लिए कितना कम पानी चाहिए? आपके आसपास कौन-से खेत इसे अपना सकते हैं?",
  "q1":"बोर्ड पर: {W} mm पानी, जिसका {e} % जड़ों तक, {N} kg/ha नाइट्रोजन, {A} ha। फसल अधिकतम {Ym} t/ha देती है और उसे {Wn} mm व {Nn} kg/ha चाहिए। उपज और कुल पैदावार ज्ञात कीजिए।",
  "a1":"Y = {Y} t/ha; पैदावार {T} t ({l} से सीमित)",
  "q2":"एक फसल को जड़ों पर {n} mm पानी चाहिए। पानी भरने पर 50 % पानी जड़ों तक पहुँचता है; टपक सिंचाई में {e} %। दोनों तरीकों में कितना पानी देना होगा?",
  "a2":"पानी भरना {a} mm, टपक {b} mm: टपक से {s} mm की बचत",
  "q3":"एक फसल अधिकतम {Y} t/ha दे सकती है। दिया गया पानी ज़रूरत का {a} % और नाइट्रोजन {b} % है। \"सबसे कम साधन सीमित करता है\" नियम से उपज ज्ञात कीजिए।",
  "q4":"गेहूँ को प्रति हेक्टेयर 120 kg नाइट्रोजन चाहिए। पहले उगाई दलहनी फसल ने मिट्टी में {c} kg/ha छोड़ी। प्रति हेक्टेयर और {A} ha के खेत के लिए कितनी उर्वरक नाइट्रोजन चाहिए?",
  "a4":"{n} kg/ha; खेत के लिए {t} kg",
  "und.acre":"{a} एकड़ = {h} ha",
  "c.ex.rice":"पानी भरा धान का खेत","c.ex.rotate":"दलहन के बाद गेहूँ","c.ex.tomato":"काँच-घर में टमाटर","c.ex.drip":"टपक नलियों वाली मक्का","c.pulse":"दलहन ने नाइट्रोजन छोड़ी",
  "c.harvest":"{Y} t/ha → पैदावार {T} t","c.barrel":"सबसे छोटी पट्टी उपज तय करती है","c.water":"पानी","c.nit":"नाइट्रोजन","c.lim":"सीमित करने वाला: {l}","c.yield":"उपज = अधिकतम का {p} %"
 },
 te:{
  "sw.s.rice":"ఒక రైతు వరి పొలంలో నీళ్లు నింపుతాడు.","sw.s.rotate":"గత పంటకాలంలో పప్పుధాన్యాలు (చిక్కుళ్లు, కందులు) పండిన పొలంలో ఒక రైతు గోధుమ విత్తుతాడు.","sw.s.tomato":"గాజు గదిలో టమాటాలు పెరుగుతున్నాయి.","sw.s.drip":"మొక్కజొన్నకు బిందు గొట్టాల ద్వారా నీరు ఇస్తారు, అవి సరిగ్గా వేర్ల దగ్గర చుక్కలు చుక్కలుగా నీరు వదులుతాయి.","sw.field":"పొలం విస్తీర్ణం {A} ha (హెక్టార్లు; 1 ha అంటే ప్రతి వైపు 100 m ఉన్న చతురస్రం).","sw.idea":"పంటకు తగినంత నీరు, పోషకాలు కావాలి. పీపా తన <b>అతి చిన్న చెక్క</b> వరకే నీటిని పట్టుకున్నట్లు, అన్నిటికంటే తక్కువగా ఉన్నదే దిగుబడిని నిర్ణయిస్తుంది.","sw.water":"నీరు: {W} mm ఇస్తారు, అందులో {e} % వేర్లకు చేరుతుంది: {W} × {e} % = {We} mm. పంటకు {Wn} mm కావాలి, కాబట్టి ఇది దాని అవసరంలో <b>{fw}</b>.","sw.nRot":"నత్రజని (మొక్కకు ఆహారం): {N} kg/ha ఎరువు + పప్పుధాన్యాలు మిగిల్చినది {Ns} = {Nt} kg/ha. పంటకు {Nn} కావాలి, కాబట్టి ఇది <b>{fn}</b>.","sw.n":"నత్రజని (మొక్కకు ఆహారం): {N} kg/ha (ప్రతి హెక్టారుపై కిలోగ్రాములు). పంటకు {Nn} కావాలి, కాబట్టి ఇది <b>{fn}</b>.","sw.best":"రెండు అవసరాలూ తీరాయి, కాబట్టి పంట తన ఉత్తమ దిగుబడి ఇస్తుంది: <b>{Y} t/ha</b> (హెక్టారుకు టన్నులు). ఇంకా వేస్తే నీరు, ఎరువు వృథా అవుతాయి.","sw.limW":"తక్కువగా ఉన్నది <b>నీరు</b>, కాబట్టి దిగుబడి = {CY} × {f} = <b>{Y} t/ha</b> (హెక్టారుకు టన్నులు). ఇంకా ఎరువు వేసినా లాభం లేదు.","sw.limN":"తక్కువగా ఉన్నది <b>నత్రజని</b>, కాబట్టి దిగుబడి = {CY} × {f} = <b>{Y} t/ha</b> (హెక్టారుకు టన్నులు). ఇంకా నీరు పెట్టినా లాభం లేదు.","sw.harvest":"మొత్తం పంట: {Y} × {A} {eq} <b>{tot} t</b>.","sw.try":"ప్రయత్నించండి: \"వేర్లకు చేరే నీరు\" స్లైడర్‌ను మార్చి (పొలం నింపితే సుమారు 50 %, బిందు సేద్యంలో సుమారు 90 %), దిగుబడి, పీపా అతి చిన్న చెక్క మారడం చూడండి.",
  "name":"పంట దిగుబడి, వ్యవసాయ పద్ధతులు", "short":"Y = Yₘ × కనిష్ఠం(…)", "mn":"కనిష్ఠం",
  "fsub":"Y = దిగుబడి (t/ha), Yₘ = పంట గరిష్ఠ దిగుబడి, W₀, N₀ = దాని అవసరం, W = ఇచ్చిన నీరు (mm), e = వేర్లకు చేరే భాగం, N = లభించే నత్రజని (kg/ha); అతి తక్కువగా ఉన్న వనరే పంటను పరిమితం చేస్తుంది",
  "idea":"పంటకు తగినంత నీరు, పోషకాలు, సూర్యరశ్మి, సంరక్షణ కావాలి. ప్రతి వనరు పంట అవసరానికి దగ్గరయ్యే కొద్దీ దిగుబడి పెరుగుతుంది, కానీ అతి తక్కువగా ఉన్న వనరే పరిమితి: ఎక్కువ ఎరువు నీటి కొరతను తీర్చలేదు. మంచి పద్ధతులు ప్రతి వనరును సమర్థంగా అందిస్తాయి.",
  "p.W":"ఇచ్చిన నీరు W","p.e":"వేర్లకు చేరే నీరు e","p.N":"నత్రజని ఎరువు N","p.A":"పొలం విస్తీర్ణం A",
  "ex.rice":"🌾 వరి పొలానికి నీటిపారుదల","ex.rotate":"🔄 పంట మార్పిడి: పప్పుధాన్యాల తర్వాత గోధుమ","ex.tomato":"🍅 గాజు గదిలో టమాటాలు","ex.drip":"💧 మొక్కజొన్నకు బిందు సేద్యం",
  "v.We":"వేర్లకు చేరిన నీరు","v.need":"అవసరం {n}","v.Nt":"లభించే నత్రజని","v.lim":"పరిమితం చేసేది","v.Y":"హెక్టారుకు దిగుబడి Y","v.tot":"మొత్తం పంట","v.m3":"వాడిన నీరు","v.per":"టన్నుకు నీరు",
  "l.water":"నీరు","l.nit":"నత్రజని","l.none":"ఏదీ కాదు (అవసరాలు తీరాయి)",
  "t1":"{We} mm నీరు వేర్లకు చేరుతుంది (అవసరంలో {wp} %), {N} kg/ha నత్రజని లభిస్తుంది ({np} %). దిగుబడి = {Y} t/ha, కాబట్టి {A} ha నుండి {T} టన్నులు.",
  "w.water":"ఇప్పుడు నీరే అతి చిన్న పలక: పంటకు ఎక్కువ నీరు అందే వరకు లేదా నీటిని సమర్థంగా వాడే వరకు అదనపు ఎరువు వృథా.",
  "w.nit":"ఇప్పుడు నత్రజనే అతి చిన్న పలక: పంటకు నీరు సరిపడా ఉంది, కాబట్టి ఎక్కువ నత్రజని (ఎరువు, పశువుల ఎరువు లేదా పప్పుధాన్య పంట) అందే వరకు అదనపు నీరు వృథా.",
  "w.none":"రెండు అవసరాలూ తీరాయి: ఈ పరిస్థితుల్లో పంట గరిష్ఠ దిగుబడికి చేరింది. ఇంకా నీరు లేదా ఎరువు ఇస్తే వృథా మాత్రమే, నైట్రేట్లు నదుల్లోకి, భూగర్భ జలంలోకి కొట్టుకుపోవచ్చు.",
  "t3.rice":"వరిని తరచుగా నీరు నిలిపిన పొలాల్లో పండిస్తారు, దానికి చాలా నీరు పడుతుంది: చాలా భాగం ఇంకిపోతుంది లేదా ఆవిరవుతుంది. మార్చి మార్చి తడపడం, ఆరబెట్టడం వంటి పద్ధతులు దిగుబడి తగ్గకుండా నీటిని ఆదా చేస్తాయి.",
  "t3.rotate":"పప్పుధాన్యాల (శనగ, కంది, చిక్కుడు) వేర్లలో బొడిపెలు ఉంటాయి, వాటిలోని బ్యాక్టీరియా గాలిలోని నత్రజనిని స్థాపిస్తాయి. వాటి తర్వాత గోధుమ వేస్తే తక్కువ ఎరువు చాలు, ప్రతి కాలంలో పంట మార్చడం చీడపీడల చక్రాన్ని కూడా తెంచుతుంది.",
  "t3.tomato":"గాజు గది టమాటాలను వెచ్చగా, సురక్షితంగా ఉంచుతుంది, నీరు, పోషకాలు జాగ్రత్తగా అందిస్తారు, కాబట్టి హెక్టారుకు దిగుబడి బయటి పొలం కంటే చాలా రెట్లు ఎక్కువ.",
  "t3.drip":"బిందు సేద్యం చిన్న రంధ్రాల పైపుల ద్వారా నీటిని నేరుగా వేర్లకు అందిస్తుంది, కాబట్టి దాదాపు 90 % నీరు పంటకు చేరుతుంది, నీరు నిలిపితే దాదాపు 50 % మాత్రమే. అదే పంటకు చాలా తక్కువ నీరు చాలు.",
  "t4":"అడగండి: సామర్థ్యాన్ని 50 % నుండి 90 % కి మార్చండి. అదే దిగుబడికి ఎంత తక్కువ నీరు కావాలి? మీ దగ్గరి ఏ పొలాలు దీనిని వాడవచ్చు?",
  "q1":"బోర్డుపై: {W} mm నీరు, అందులో {e} % వేర్లకు, {N} kg/ha నత్రజని, {A} ha. పంట గరిష్ఠంగా {Ym} t/ha ఇస్తుంది, దానికి {Wn} mm, {Nn} kg/ha కావాలి. దిగుబడి, మొత్తం పంట కనుగొనండి.",
  "a1":"Y = {Y} t/ha; పంట {T} t ({l} వల్ల పరిమితం)",
  "q2":"ఒక పంటకు వేర్ల వద్ద {n} mm నీరు కావాలి. నీరు నిలిపితే 50 % వేర్లకు చేరుతుంది; బిందు సేద్యంలో {e} %. రెండు పద్ధతుల్లో ఎంత నీరు ఇవ్వాలి?",
  "a2":"నీరు నిలపడం {a} mm, బిందు {b} mm: బిందు సేద్యం {s} mm ఆదా",
  "q3":"ఒక పంట గరిష్ఠంగా {Y} t/ha ఇవ్వగలదు. ఇచ్చిన నీరు అవసరంలో {a} %, నత్రజని {b} %. \"అతి తక్కువ వనరే పరిమితి\" నియమంతో దిగుబడి కనుగొనండి.",
  "q4":"గోధుమకు హెక్టారుకు 120 kg నత్రజని కావాలి. ముందు వేసిన పప్పుధాన్య పంట మట్టిలో {c} kg/ha వదిలింది. హెక్టారుకు, {A} ha పొలానికి ఎంత ఎరువు నత్రజని కావాలి?",
  "a4":"{n} kg/ha; పొలానికి {t} kg",
  "und.acre":"{a} ఎకరాలు = {h} ha",
  "c.ex.rice":"నీరు నిలిపిన వరి పొలం","c.ex.rotate":"పప్పుధాన్యాల తర్వాత గోధుమ","c.ex.tomato":"గాజు గదిలో టమాటాలు","c.ex.drip":"బిందు పైపులతో మొక్కజొన్న","c.pulse":"పప్పుధాన్యాలు వదిలిన నత్రజని",
  "c.harvest":"{Y} t/ha → పంట {T} t","c.barrel":"అతి చిన్న పలకే దిగుబడిని నిర్ణయిస్తుంది","c.water":"నీరు","c.nit":"నత్రజని","c.lim":"పరిమితి: {l}","c.yield":"దిగుబడి = గరిష్ఠంలో {p} %"
 },
 ta:{
  "sw.s.rice":"ஒரு விவசாயி நெல் வயலில் நீர் தேக்குகிறார்.","sw.s.rotate":"சென்ற பருவத்தில் பயறு வகைகள் (அவரை, பருப்பு) விளைந்த வயலில் ஒரு விவசாயி கோதுமை விதைக்கிறார்.","sw.s.tomato":"கண்ணாடி இல்லத்தில் தக்காளி வளர்கிறது.","sw.s.drip":"மக்காச்சோளத்துக்குச் சொட்டுக் குழாய்கள் மூலம் நீர் பாய்ச்சப்படுகிறது; அவை வேர்களின் அருகிலேயே சொட்டுச் சொட்டாக நீர் விடுகின்றன.","sw.field":"வயலின் பரப்பு {A} ha (ஹெக்டேர்; 1 ha என்பது ஒவ்வொரு பக்கமும் 100 m உள்ள ஒரு சதுரம்).","sw.idea":"பயிருக்குப் போதுமான நீரும் ஊட்டச்சத்துகளும் தேவை. ஒரு பீப்பாய் அதன் <b>மிகக் குட்டையான பலகை</b> வரை மட்டுமே நீரைத் தாங்குவது போல, மிகக் குறைவாக உள்ளதே மகசூலைத் தீர்மானிக்கிறது.","sw.water":"நீர்: {W} mm பாய்ச்சப்படுகிறது, அதில் {e} % வேர்களை அடைகிறது: {W} × {e} % = {We} mm. பயிருக்கு {Wn} mm தேவை, எனவே இது அதன் தேவையில் <b>{fw}</b>.","sw.nRot":"நைட்ரஜன் (தாவர உணவு): {N} kg/ha உரம் + பயறு வகைகள் விட்டுச்சென்றது {Ns} = {Nt} kg/ha. பயிருக்கு {Nn} தேவை, எனவே இது <b>{fn}</b>.","sw.n":"நைட்ரஜன் (தாவர உணவு): {N} kg/ha (ஒவ்வொரு ஹெக்டேருக்கும் கிலோகிராம்). பயிருக்கு {Nn} தேவை, எனவே இது <b>{fn}</b>.","sw.best":"இரண்டு தேவைகளும் நிறைவாகின்றன, எனவே பயிர் தன் சிறந்த மகசூலைத் தருகிறது: <b>{Y} t/ha</b> (ஹெக்டேருக்கு டன்). மேலும் சேர்த்தால் நீரும் உரமும் வீணாகும்.","sw.limW":"குறைவாக உள்ளது <b>நீர்</b>, எனவே மகசூல் = {CY} × {f} = <b>{Y} t/ha</b> (ஹெக்டேருக்கு டன்). கூடுதல் உரம் உதவாது.","sw.limN":"குறைவாக உள்ளது <b>நைட்ரஜன்</b>, எனவே மகசூல் = {CY} × {f} = <b>{Y} t/ha</b> (ஹெக்டேருக்கு டன்). கூடுதல் நீர் உதவாது.","sw.harvest":"மொத்த அறுவடை: {Y} × {A} {eq} <b>{tot} t</b>.","sw.try":"முயன்று பாருங்கள்: \"வேரை அடையும் நீர்\" நகர்த்தியை மாற்றி (வயலில் நீர் தேக்கினால் ஏறக்குறைய 50 %, சொட்டு நீர்ப்பாசனத்தில் ஏறக்குறைய 90 %), மகசூலும் பீப்பாயின் குட்டையான பலகையும் மாறுவதைப் பாருங்கள்.",
  "name":"பயிர் மகசூலும் வேளாண் முறைகளும்", "short":"Y = Yₘ × சிறுமம்(…)", "mn":"சிறுமம்",
  "fsub":"Y = மகசூல் (t/ha), Yₘ = பயிரின் அதிகபட்ச மகசூல், W₀, N₀ = அதன் தேவை, W = பாய்ச்சிய நீர் (mm), e = வேர்களை அடையும் பங்கு, N = கிடைக்கும் நைட்ரஜன் (kg/ha); மிகக் குறைவாக உள்ள வளமே பயிரைக் கட்டுப்படுத்தும்",
  "idea":"பயிருக்குப் போதுமான நீர், ஊட்டச்சத்து, சூரிய ஒளி, பராமரிப்பு தேவை. ஒவ்வொரு வளமும் பயிரின் தேவையை நெருங்க நெருங்க மகசூல் உயர்கிறது, ஆனால் மிகக் குறைவான வளமே வரம்பை நிர்ணயிக்கிறது: அதிக உரம் நீர்ப் பற்றாக்குறையை ஈடு செய்யாது. நல்ல முறைகள் ஒவ்வொரு வளத்தையும் திறம்படத் தருகின்றன.",
  "p.W":"பாய்ச்சிய நீர் W","p.e":"வேரை அடையும் நீர் e","p.N":"நைட்ரஜன் உரம் N","p.A":"வயல் பரப்பு A",
  "ex.rice":"🌾 நெல் வயலுக்கு நீர்ப்பாசனம்","ex.rotate":"🔄 பயிர்ச் சுழற்சி: பயறுக்குப் பின் கோதுமை","ex.tomato":"🍅 கண்ணாடி இல்லத்தில் தக்காளி","ex.drip":"💧 மக்காச்சோளத்துக்குச் சொட்டு நீர்ப்பாசனம்",
  "v.We":"வேரை அடையும் நீர்","v.need":"தேவை {n}","v.Nt":"கிடைக்கும் நைட்ரஜன்","v.lim":"கட்டுப்படுத்துவது","v.Y":"ஹெக்டேருக்கு மகசூல் Y","v.tot":"அறுவடை","v.m3":"பயன்பட்ட நீர்","v.per":"டன்னுக்கு நீர்",
  "l.water":"நீர்","l.nit":"நைட்ரஜன்","l.none":"எதுவும் இல்லை (தேவைகள் நிறைவு)",
  "t1":"{We} mm நீர் வேர்களை அடைகிறது (தேவையில் {wp} %), {N} kg/ha நைட்ரஜன் கிடைக்கிறது ({np} %). மகசூல் = {Y} t/ha, எனவே {A} ha இலிருந்து {T} டன்.",
  "w.water":"இப்போது நீரே மிகச் சிறிய பலகை: பயிருக்கு அதிக நீர் கிடைக்கும் வரை அல்லது நீர் திறம்படப் பயன்படும் வரை கூடுதல் உரம் வீண்.",
  "w.nit":"இப்போது நைட்ரஜனே மிகச் சிறிய பலகை: பயிருக்கு நீர் போதுமானது, எனவே அதிக நைட்ரஜன் (உரம், எரு அல்லது பயறுப் பயிர்) கிடைக்கும் வரை கூடுதல் நீர் வீண்.",
  "w.none":"இரு தேவைகளும் நிறைவு: இந்நிலையில் பயிர் அதிகபட்ச மகசூலை அடைகிறது. இனி அதிக நீரோ உரமோ வீண்; நைட்ரேட்டுகள் ஆறுகளிலும் நிலத்தடி நீரிலும் கலக்கலாம்.",
  "t3.rice":"நெல் பெரும்பாலும் நீர் தேங்கிய வயல்களில் வளர்க்கப்படுகிறது, அதற்கு அதிக நீர் தேவை: பெரும் பகுதி கசிந்தோ ஆவியாகியோ போகிறது. மாற்றி மாற்றி நனைத்து உலர்த்தும் முறை மகசூல் குறையாமல் நீரைச் சேமிக்கிறது.",
  "t3.rotate":"பயறு வகைகளின் (கொண்டைக்கடலை, துவரை, அவரை) வேர் முடிச்சுகளில் உள்ள பாக்டீரியா காற்றின் நைட்ரஜனை நிலைநிறுத்துகின்றன. அவற்றுக்குப் பின் கோதுமை விதைத்தால் குறைந்த உரம் போதும்; ஒவ்வொரு பருவமும் பயிரை மாற்றுவது பூச்சிச் சுழற்சியையும் உடைக்கிறது.",
  "t3.tomato":"கண்ணாடி இல்லம் தக்காளியை வெதுவெதுப்பாகவும் பாதுகாப்பாகவும் வைக்கிறது; நீரும் ஊட்டச்சத்தும் கவனமாகத் தரப்படுகின்றன; எனவே ஹெக்டேருக்கு மகசூல் திறந்த வயலை விடப் பல மடங்கு அதிகம்.",
  "t3.drip":"சொட்டு நீர்ப்பாசனம் சிறு துளைகள் உள்ள குழாய்கள் வழியே நீரை நேரடியாக வேர்களுக்குத் தருகிறது; எனவே சுமார் 90 % நீர் பயிரை அடைகிறது, நீர் தேக்கினால் சுமார் 50 % மட்டுமே. அதே அறுவடைக்கு மிகக் குறைந்த நீர் போதும்.",
  "t4":"கேளுங்கள்: திறனை 50 % இலிருந்து 90 % ஆக்குங்கள். அதே மகசூலுக்கு எவ்வளவு குறைந்த நீர் தேவை? உங்கள் அருகிலுள்ள எந்த வயல்கள் இதைப் பயன்படுத்தலாம்?",
  "q1":"பலகையில்: {W} mm நீர், அதில் {e} % வேர்களுக்கு, {N} kg/ha நைட்ரஜன், {A} ha. பயிர் அதிகபட்சம் {Ym} t/ha தரும், அதற்கு {Wn} mm, {Nn} kg/ha தேவை. மகசூலையும் அறுவடையையும் கண்டுபிடி.",
  "a1":"Y = {Y} t/ha; அறுவடை {T} t ({l} கட்டுப்படுத்துகிறது)",
  "q2":"ஒரு பயிருக்கு வேர்களில் {n} mm நீர் தேவை. நீர் தேக்கினால் 50 % வேர்களை அடைகிறது; சொட்டு நீர்ப்பாசனத்தில் {e} %. இரு முறைகளிலும் எவ்வளவு நீர் பாய்ச்ச வேண்டும்?",
  "a2":"நீர் தேக்கல் {a} mm, சொட்டு {b} mm: சொட்டு முறை {s} mm சேமிக்கிறது",
  "q3":"ஒரு பயிர் அதிகபட்சம் {Y} t/ha தர முடியும். தந்த நீர் தேவையில் {a} %, நைட்ரஜன் {b} %. \"மிகக் குறைந்த வளமே கட்டுப்படுத்தும்\" விதிப்படி மகசூலைக் கண்டுபிடி.",
  "q4":"கோதுமைக்கு ஹெக்டேருக்கு 120 kg நைட்ரஜன் தேவை. முன்பு வளர்த்த பயறுப் பயிர் மண்ணில் {c} kg/ha விட்டுச் சென்றது. ஹெக்டேருக்கும் {A} ha வயலுக்கும் எவ்வளவு உர நைட்ரஜன் தேவை?",
  "a4":"{n} kg/ha; வயலுக்கு {t} kg",
  "und.acre":"{a} ஏக்கர் = {h} ha",
  "c.ex.rice":"நீர் தேங்கிய நெல் வயல்","c.ex.rotate":"பயறுக்குப் பின் கோதுமை","c.ex.tomato":"கண்ணாடி இல்லத்தில் தக்காளி","c.ex.drip":"சொட்டுக் குழாய்களுடன் மக்காச்சோளம்","c.pulse":"பயறு விட்ட நைட்ரஜன்",
  "c.harvest":"{Y} t/ha → அறுவடை {T} t","c.barrel":"மிகச் சிறிய பலகையே மகசூலை நிர்ணயிக்கும்","c.water":"நீர்","c.nit":"நைட்ரஜன்","c.lim":"கட்டுப்படுத்துவது: {l}","c.yield":"மகசூல் = அதிகபட்சத்தில் {p} %"
 },
 kn:{
  "sw.s.rice":"ಒಬ್ಬ ರೈತ ಭತ್ತದ ಗದ್ದೆಗೆ ನೀರು ತುಂಬಿಸುತ್ತಾನೆ.","sw.s.rotate":"ಹಿಂದಿನ ಹಂಗಾಮಿನಲ್ಲಿ ದ್ವಿದಳ ಧಾನ್ಯಗಳು (ಅವರೆ, ಬೇಳೆ) ಬೆಳೆದ ಹೊಲದಲ್ಲಿ ಒಬ್ಬ ರೈತ ಗೋಧಿ ಬಿತ್ತುತ್ತಾನೆ.","sw.s.tomato":"ಗಾಜಿನ ಮನೆಯಲ್ಲಿ ಟೊಮೆಟೊ ಬೆಳೆಯುತ್ತಿದೆ.","sw.s.drip":"ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ಹನಿ ಕೊಳವೆಗಳಿಂದ ನೀರು ಕೊಡಲಾಗುತ್ತದೆ; ಅವು ಬೇರುಗಳ ಬಳಿಯೇ ಹನಿ ಹನಿಯಾಗಿ ನೀರು ಬಿಡುತ್ತವೆ.","sw.field":"ಹೊಲದ ವಿಸ್ತೀರ್ಣ {A} ha (ಹೆಕ್ಟೇರ್; 1 ha ಎಂದರೆ ಪ್ರತಿ ಬದಿ 100 m ಇರುವ ಒಂದು ಚೌಕ).","sw.idea":"ಬೆಳೆಗೆ ಸಾಕಷ್ಟು ನೀರು ಮತ್ತು ಪೋಷಕಾಂಶಗಳು ಬೇಕು. ಪೀಪಾಯಿ ತನ್ನ <b>ಅತಿ ಚಿಕ್ಕ ಹಲಗೆಯ</b>ವರೆಗೆ ಮಾತ್ರ ನೀರು ಹಿಡಿಯುವಂತೆ, ಅತಿ ಕಡಿಮೆ ಇರುವುದೇ ಇಳುವರಿಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.water":"ನೀರು: {W} mm ಹಾಯಿಸಲಾಗುತ್ತದೆ, ಅದರಲ್ಲಿ {e} % ಬೇರುಗಳಿಗೆ ತಲುಪುತ್ತದೆ: {W} × {e} % = {We} mm. ಬೆಳೆಗೆ {Wn} mm ಬೇಕು, ಆದ್ದರಿಂದ ಇದು ಅದರ ಅಗತ್ಯದ <b>{fw}</b>.","sw.nRot":"ಸಾರಜನಕ (ಸಸ್ಯದ ಆಹಾರ): {N} kg/ha ರಸಗೊಬ್ಬರ + ದ್ವಿದಳ ಧಾನ್ಯಗಳು ಉಳಿಸಿದ್ದು {Ns} = {Nt} kg/ha. ಬೆಳೆಗೆ {Nn} ಬೇಕು, ಆದ್ದರಿಂದ ಇದು <b>{fn}</b>.","sw.n":"ಸಾರಜನಕ (ಸಸ್ಯದ ಆಹಾರ): {N} kg/ha (ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ ಕಿಲೋಗ್ರಾಂ). ಬೆಳೆಗೆ {Nn} ಬೇಕು, ಆದ್ದರಿಂದ ಇದು <b>{fn}</b>.","sw.best":"ಎರಡೂ ಅಗತ್ಯಗಳು ಪೂರೈಸಿವೆ, ಆದ್ದರಿಂದ ಬೆಳೆ ತನ್ನ ಅತ್ಯುತ್ತಮ ಇಳುವರಿ ಕೊಡುತ್ತದೆ: <b>{Y} t/ha</b> (ಹೆಕ್ಟೇರಿಗೆ ಟನ್). ಇನ್ನಷ್ಟು ಸೇರಿಸಿದರೆ ನೀರು ಮತ್ತು ರಸಗೊಬ್ಬರ ವ್ಯರ್ಥವಾಗುತ್ತದೆ.","sw.limW":"ಕಡಿಮೆ ಇರುವುದು <b>ನೀರು</b>, ಆದ್ದರಿಂದ ಇಳುವರಿ = {CY} × {f} = <b>{Y} t/ha</b> (ಹೆಕ್ಟೇರಿಗೆ ಟನ್). ಇನ್ನಷ್ಟು ರಸಗೊಬ್ಬರ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ.","sw.limN":"ಕಡಿಮೆ ಇರುವುದು <b>ಸಾರಜನಕ</b>, ಆದ್ದರಿಂದ ಇಳುವರಿ = {CY} × {f} = <b>{Y} t/ha</b> (ಹೆಕ್ಟೇರಿಗೆ ಟನ್). ಇನ್ನಷ್ಟು ನೀರು ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ.","sw.harvest":"ಒಟ್ಟು ಫಸಲು: {Y} × {A} {eq} <b>{tot} t</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಬೇರಿಗೆ ತಲುಪುವ ನೀರು\" ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ (ಗದ್ದೆಗೆ ನೀರು ತುಂಬಿಸಿದರೆ ಸುಮಾರು 50 %, ಹನಿ ನೀರಾವರಿಯಲ್ಲಿ ಸುಮಾರು 90 %), ಇಳುವರಿ ಮತ್ತು ಪೀಪಾಯಿಯ ಅತಿ ಚಿಕ್ಕ ಹಲಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಬೆಳೆ ಇಳುವರಿ ಮತ್ತು ಕೃಷಿ ಪದ್ಧತಿಗಳು", "short":"Y = Yₘ × ಕನಿಷ್ಠ(…)", "mn":"ಕನಿಷ್ಠ",
  "fsub":"Y = ಇಳುವರಿ (t/ha), Yₘ = ಬೆಳೆಯ ಗರಿಷ್ಠ ಇಳುವರಿ, W₀, N₀ = ಅದರ ಅಗತ್ಯ, W = ಹಾಯಿಸಿದ ನೀರು (mm), e = ಬೇರುಗಳಿಗೆ ತಲುಪುವ ಪಾಲು, N = ಲಭ್ಯ ಸಾರಜನಕ (kg/ha); ಅತಿ ಕಡಿಮೆ ಇರುವ ಸಂಪನ್ಮೂಲವೇ ಬೆಳೆಯನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ",
  "idea":"ಬೆಳೆಗೆ ಸಾಕಷ್ಟು ನೀರು, ಪೋಷಕಾಂಶ, ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಆರೈಕೆ ಬೇಕು. ಪ್ರತಿ ಸಂಪನ್ಮೂಲ ಬೆಳೆಯ ಅಗತ್ಯಕ್ಕೆ ಹತ್ತಿರವಾದಂತೆ ಇಳುವರಿ ಏರುತ್ತದೆ, ಆದರೆ ಅತಿ ಕಡಿಮೆ ಇರುವ ಸಂಪನ್ಮೂಲವೇ ಮಿತಿ: ಹೆಚ್ಚು ರಸಗೊಬ್ಬರ ನೀರಿನ ಕೊರತೆಯನ್ನು ತುಂಬಲಾರದು. ಉತ್ತಮ ಪದ್ಧತಿಗಳು ಪ್ರತಿ ಸಂಪನ್ಮೂಲವನ್ನು ದಕ್ಷವಾಗಿ ನೀಡುತ್ತವೆ.",
  "p.W":"ಹಾಯಿಸಿದ ನೀರು W","p.e":"ಬೇರಿಗೆ ತಲುಪುವ ನೀರು e","p.N":"ಸಾರಜನಕ ರಸಗೊಬ್ಬರ N","p.A":"ಹೊಲದ ವಿಸ್ತೀರ್ಣ A",
  "ex.rice":"🌾 ಭತ್ತದ ಗದ್ದೆಗೆ ನೀರಾವರಿ","ex.rotate":"🔄 ಬೆಳೆ ಸರದಿ: ದ್ವಿದಳದ ನಂತರ ಗೋಧಿ","ex.tomato":"🍅 ಗಾಜಿನ ಮನೆಯಲ್ಲಿ ಟೊಮೆಟೊ","ex.drip":"💧 ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ಹನಿ ನೀರಾವರಿ",
  "v.We":"ಬೇರಿಗೆ ತಲುಪಿದ ನೀರು","v.need":"ಅಗತ್ಯ {n}","v.Nt":"ಲಭ್ಯ ಸಾರಜನಕ","v.lim":"ಮಿತಿಗೊಳಿಸುವುದು","v.Y":"ಹೆಕ್ಟೇರಿಗೆ ಇಳುವರಿ Y","v.tot":"ಒಟ್ಟು ಫಸಲು","v.m3":"ಬಳಸಿದ ನೀರು","v.per":"ಟನ್ನಿಗೆ ನೀರು",
  "l.water":"ನೀರು","l.nit":"ಸಾರಜನಕ","l.none":"ಯಾವುದೂ ಇಲ್ಲ (ಅಗತ್ಯ ಪೂರೈಸಿದೆ)",
  "t1":"{We} mm ನೀರು ಬೇರುಗಳಿಗೆ ತಲುಪುತ್ತದೆ (ಅಗತ್ಯದ {wp} %), {N} kg/ha ಸಾರಜನಕ ಲಭ್ಯ ({np} %). ಇಳುವರಿ = {Y} t/ha, ಆದ್ದರಿಂದ {A} ha ನಿಂದ {T} ಟನ್.",
  "w.water":"ಈಗ ನೀರೇ ಅತಿ ಚಿಕ್ಕ ಹಲಗೆ: ಬೆಳೆಗೆ ಹೆಚ್ಚು ನೀರು ಸಿಗುವವರೆಗೆ ಅಥವಾ ನೀರನ್ನು ದಕ್ಷವಾಗಿ ಬಳಸುವವರೆಗೆ ಹೆಚ್ಚುವರಿ ರಸಗೊಬ್ಬರ ವ್ಯರ್ಥ.",
  "w.nit":"ಈಗ ಸಾರಜನಕವೇ ಅತಿ ಚಿಕ್ಕ ಹಲಗೆ: ಬೆಳೆಗೆ ನೀರು ಸಾಕಷ್ಟಿದೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಸಾರಜನಕ (ರಸಗೊಬ್ಬರ, ಗೊಬ್ಬರ ಅಥವಾ ದ್ವಿದಳ ಬೆಳೆ) ಸಿಗುವವರೆಗೆ ಹೆಚ್ಚುವರಿ ನೀರು ವ್ಯರ್ಥ.",
  "w.none":"ಎರಡೂ ಅಗತ್ಯಗಳು ಪೂರೈಸಿವೆ: ಈ ಸ್ಥಿತಿಯಲ್ಲಿ ಬೆಳೆ ಗರಿಷ್ಠ ಇಳುವರಿ ತಲುಪಿದೆ. ಇನ್ನಷ್ಟು ನೀರು ಅಥವಾ ರಸಗೊಬ್ಬರ ವ್ಯರ್ಥ ಮಾತ್ರ; ನೈಟ್ರೇಟ್‌ಗಳು ನದಿ ಮತ್ತು ಅಂತರ್ಜಲಕ್ಕೆ ಸೇರಬಹುದು.",
  "t3.rice":"ಭತ್ತವನ್ನು ಹೆಚ್ಚಾಗಿ ನೀರು ನಿಲ್ಲಿಸಿದ ಗದ್ದೆಗಳಲ್ಲಿ ಬೆಳೆಯುತ್ತಾರೆ, ಅದಕ್ಕೆ ತುಂಬಾ ನೀರು ಬೇಕು: ಹೆಚ್ಚಿನ ಭಾಗ ಇಂಗುತ್ತದೆ ಅಥವಾ ಆವಿಯಾಗುತ್ತದೆ. ಸರದಿಯಲ್ಲಿ ಒದ್ದೆ ಮಾಡಿ ಒಣಗಿಸುವ ವಿಧಾನ ಇಳುವರಿ ಕುಗ್ಗದೆ ನೀರು ಉಳಿಸುತ್ತದೆ.",
  "t3.rotate":"ದ್ವಿದಳ ಧಾನ್ಯಗಳ (ಕಡಲೆ, ತೊಗರಿ, ಅವರೆ) ಬೇರು ಗಂಟುಗಳಲ್ಲಿರುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಗಾಳಿಯ ಸಾರಜನಕವನ್ನು ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ. ಅವುಗಳ ನಂತರ ಗೋಧಿ ಬಿತ್ತಿದರೆ ಕಡಿಮೆ ರಸಗೊಬ್ಬರ ಸಾಕು; ಪ್ರತಿ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಬದಲಿಸುವುದು ಕೀಟಗಳ ಚಕ್ರವನ್ನೂ ಮುರಿಯುತ್ತದೆ.",
  "t3.tomato":"ಗಾಜಿನ ಮನೆ ಟೊಮೆಟೊಗಳನ್ನು ಬೆಚ್ಚಗೆ ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ; ನೀರು ಮತ್ತು ಪೋಷಕಾಂಶ ಎಚ್ಚರಿಕೆಯಿಂದ ನೀಡಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಹೆಕ್ಟೇರಿಗೆ ಇಳುವರಿ ತೆರೆದ ಹೊಲಕ್ಕಿಂತ ಹಲವು ಪಟ್ಟು ಹೆಚ್ಚು.",
  "t3.drip":"ಹನಿ ನೀರಾವರಿ ಸಣ್ಣ ರಂಧ್ರಗಳ ಕೊಳವೆಗಳ ಮೂಲಕ ನೀರನ್ನು ನೇರವಾಗಿ ಬೇರುಗಳಿಗೆ ನೀಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಸುಮಾರು 90 % ನೀರು ಬೆಳೆಗೆ ತಲುಪುತ್ತದೆ, ನೀರು ನಿಲ್ಲಿಸಿದರೆ ಸುಮಾರು 50 % ಮಾತ್ರ. ಅದೇ ಫಸಲಿಗೆ ತುಂಬಾ ಕಡಿಮೆ ನೀರು ಸಾಕು.",
  "t4":"ಕೇಳಿ: ದಕ್ಷತೆಯನ್ನು 50 % ರಿಂದ 90 % ಗೆ ಬದಲಿಸಿ. ಅದೇ ಇಳುವರಿಗೆ ಎಷ್ಟು ಕಡಿಮೆ ನೀರು ಬೇಕು? ನಿಮ್ಮ ಹತ್ತಿರದ ಯಾವ ಹೊಲಗಳು ಇದನ್ನು ಬಳಸಬಹುದು?",
  "q1":"ಫಲಕದಲ್ಲಿ: {W} mm ನೀರು, ಅದರಲ್ಲಿ {e} % ಬೇರುಗಳಿಗೆ, {N} kg/ha ಸಾರಜನಕ, {A} ha. ಬೆಳೆ ಗರಿಷ್ಠ {Ym} t/ha ನೀಡುತ್ತದೆ, ಅದಕ್ಕೆ {Wn} mm ಮತ್ತು {Nn} kg/ha ಬೇಕು. ಇಳುವರಿ ಮತ್ತು ಒಟ್ಟು ಫಸಲು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"Y = {Y} t/ha; ಫಸಲು {T} t ({l} ಮಿತಿ)",
  "q2":"ಒಂದು ಬೆಳೆಗೆ ಬೇರುಗಳಲ್ಲಿ {n} mm ನೀರು ಬೇಕು. ನೀರು ನಿಲ್ಲಿಸಿದರೆ 50 % ಬೇರುಗಳಿಗೆ ತಲುಪುತ್ತದೆ; ಹನಿ ನೀರಾವರಿಯಲ್ಲಿ {e} %. ಎರಡೂ ವಿಧಾನಗಳಲ್ಲಿ ಎಷ್ಟು ನೀರು ಹಾಯಿಸಬೇಕು?",
  "a2":"ನೀರು ನಿಲ್ಲಿಸುವುದು {a} mm, ಹನಿ {b} mm: ಹನಿ ನೀರಾವರಿ {s} mm ಉಳಿಸುತ್ತದೆ",
  "q3":"ಒಂದು ಬೆಳೆ ಗರಿಷ್ಠ {Y} t/ha ನೀಡಬಲ್ಲದು. ನೀಡಿದ ನೀರು ಅಗತ್ಯದ {a} %, ಸಾರಜನಕ {b} %. \"ಅತಿ ಕಡಿಮೆ ಸಂಪನ್ಮೂಲವೇ ಮಿತಿ\" ನಿಯಮದಿಂದ ಇಳುವರಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಗೋಧಿಗೆ ಹೆಕ್ಟೇರಿಗೆ 120 kg ಸಾರಜನಕ ಬೇಕು. ಹಿಂದೆ ಬೆಳೆದ ದ್ವಿದಳ ಬೆಳೆ ಮಣ್ಣಿನಲ್ಲಿ {c} kg/ha ಬಿಟ್ಟಿದೆ. ಹೆಕ್ಟೇರಿಗೆ ಮತ್ತು {A} ha ಹೊಲಕ್ಕೆ ಎಷ್ಟು ರಸಗೊಬ್ಬರ ಸಾರಜನಕ ಬೇಕು?",
  "a4":"{n} kg/ha; ಹೊಲಕ್ಕೆ {t} kg",
  "und.acre":"{a} ಎಕರೆ = {h} ha",
  "c.ex.rice":"ನೀರು ನಿಂತ ಭತ್ತದ ಗದ್ದೆ","c.ex.rotate":"ದ್ವಿದಳದ ನಂತರ ಗೋಧಿ","c.ex.tomato":"ಗಾಜಿನ ಮನೆಯಲ್ಲಿ ಟೊಮೆಟೊ","c.ex.drip":"ಹನಿ ಕೊಳವೆಗಳ ಮೆಕ್ಕೆಜೋಳ","c.pulse":"ದ್ವಿದಳ ಬಿಟ್ಟ ಸಾರಜನಕ",
  "c.harvest":"{Y} t/ha → ಫಸಲು {T} t","c.barrel":"ಅತಿ ಚಿಕ್ಕ ಹಲಗೆಯೇ ಇಳುವರಿ ನಿರ್ಧರಿಸುತ್ತದೆ","c.water":"ನೀರು","c.nit":"ಸಾರಜನಕ","c.lim":"ಮಿತಿ: {l}","c.yield":"ಇಳುವರಿ = ಗರಿಷ್ಠದ {p} %"
 }
},
kw:{
  en:{law:["crop yield","yield per hectare","tonnes per hectare","agricultural practice","agriculture practice","irrigation"],
    ex:{rice:["rice field","paddy field","flooded rice","rice paddy","rice yield"],rotate:["crop rotation","after pulses","wheat after","rotate crops"],tomato:["greenhouse tomato","glasshouse tomato","polyhouse tomato","tomato yield"],drip:["drip irrigation","drip line","drip system","sprinkler"]},
    param:{W:["water"],e:["efficiency"],N:["fertiliser","fertilizer"],A:["area"]},
    cy:["crop yield","yield per hectare","tonnes per hectare","t/ha","irrigation","crop rotation","drip irrigation","grain yield"],
    mmw:["mm","millimet","मिमी","मि.मी","మి.మీ","మిల్లీమీటర","மி.மீ","மில்லிமீட்டர","ಮಿ.ಮೀ","ಮಿಲಿಮೀಟರ"],
    haw:["ha","hectare","हेक्टेयर","హెక్టార","హెక్టేర","ஹெக்டேர","ಹೆಕ್ಟೇರ"],
    acw:["acre","एकड़","ఎకరా","ఎకరాల","ஏக்கர","ಎಕರೆ"]},
  es:{law:["rendimiento del cultivo","rendimiento de cultivos","rendimiento por hectárea","prácticas agrícolas","riego"],
    ex:{rice:["arrozal","campo de arroz","arroz inundado"],rotate:["rotación de cultivos","después de legumbres"],tomato:["tomates en invernadero","tomate en invernadero"],drip:["riego por goteo","goteo","aspersor"]},
    param:{W:["agua"],e:["eficiencia"],N:["fertilizante"],A:["superficie"]},
    cy:["rendimiento del cultivo","rendimiento por hectárea","riego","rotación de cultivos"],
    haw:["hectárea"],acw:["acres"]},
  hi:{law:["फसल उपज","फ़सल उपज","प्रति हेक्टेयर उपज","कृषि पद्धति","सिंचाई"],
    ex:{rice:["धान के खेत","धान का खेत","धान की सिंचाई"],rotate:["फसल चक्र","फ़सल चक्र","दालों के बाद"],tomato:["काँच-घर में टमाटर","पॉलीहाउस टमाटर","टमाटर की उपज"],drip:["टपक सिंचाई","ड्रिप सिंचाई","बूँद सिंचाई"]},
    param:{W:["पानी"],e:["दक्षता"],N:["उर्वरक"],A:["क्षेत्रफल"]},
    cy:["फसल उपज","फ़सल उपज","सिंचाई","फसल चक्र","फ़सल चक्र","टपक सिंचाई"]},
  te:{law:["పంట దిగుబడి","హెక్టారుకు దిగుబడి","వ్యవసాయ పద్ధతులు","నీటిపారుదల"],
    ex:{rice:["వరి పొలం","వరి పొలానికి","వరి సాగు"],rotate:["పంట మార్పిడి","పప్పుధాన్యాల తర్వాత"],tomato:["గాజు గదిలో టమాటా","పాలీహౌస్ టమాటా","టమాటా దిగుబడి"],drip:["బిందు సేద్యం","డ్రిప్ సేద్యం","తుంపర సేద్యం"]},
    param:{W:["నీరు"],e:["సామర్థ్యం"],N:["ఎరువు"],A:["విస్తీర్ణం"]},
    cy:["పంట దిగుబడి","నీటిపారుదల","పంట మార్పిడి","బిందు సేద్యం"]},
  ta:{law:["பயிர் மகசூல","மகசூல","வேளாண் முறை","நீர்ப்பாசனம"],
    ex:{rice:["நெல் வயல","நெல் சாகுபடி"],rotate:["பயிர்ச் சுழற்சி","பயிர் சுழற்சி","பயறுக்குப் பின"],tomato:["கண்ணாடி இல்லத் தக்காளி","பசுமைக் குடில் தக்காளி","தக்காளி மகசூல"],drip:["சொட்டு நீர்ப்பாசனம","சொட்டு நீர"]},
    param:{W:["நீர்"],e:["திறன்"],N:["உரம்"],A:["பரப்பு"]},
    cy:["பயிர் மகசூல","மகசூல","நீர்ப்பாசனம","பயிர்ச் சுழற்சி","சொட்டு நீர்ப்பாசனம"]},
  kn:{law:["ಬೆಳೆ ಇಳುವರಿ","ಹೆಕ್ಟೇರಿಗೆ ಇಳುವರಿ","ಕೃಷಿ ಪದ್ಧತಿ","ನೀರಾವರಿ"],
    ex:{rice:["ಭತ್ತದ ಗದ್ದೆ","ಭತ್ತದ ಕೃಷಿ"],rotate:["ಬೆಳೆ ಸರದಿ","ಬೆಳೆ ಪರಿವರ್ತನೆ","ದ್ವಿದಳದ ನಂತರ"],tomato:["ಗಾಜಿನ ಮನೆಯಲ್ಲಿ ಟೊಮೆಟೊ","ಟೊಮೆಟೊ ಇಳುವರಿ"],drip:["ಹನಿ ನೀರಾವರಿ","ತುಂತುರು ನೀರಾವರಿ"]},
    param:{W:["ನೀರು"],e:["ದಕ್ಷತೆ"],N:["ರಸಗೊಬ್ಬರ"],A:["ವಿಸ್ತೀರ್ಣ"]},
    cy:["ಬೆಳೆ ಇಳುವರಿ","ನೀರಾವರಿ","ಬೆಳೆ ಸರದಿ","ಹನಿ ನೀರಾವರಿ"]}
}
});
})(window.TB);
