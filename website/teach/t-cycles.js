// Carbon & Nitrogen Cycles — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='cycles', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// per hectare per year. Carbon: change in the air = respiration & decay + burning − photosynthesis (12 t of carbon = 44 t of CO₂).
// Nitrogen: what plants take up − what bacteria fix = what must come from decay or fertiliser (urea is 46 % nitrogen).
const sgn=x=>(x>0.004?'+':x<-0.004?'−':'')+fmt(Math.abs(x),1);
const dots=(c,x1,y1,x2,y2,n,t,col,sp)=>{ c.fillStyle=col; for(let i=0;i<n;i++){ const f=(t*sp+i/n)%1; c.beginPath(); c.arc(x1+(x2-x1)*f,y1+(y2-y1)*f,4,0,7); c.fill(); } };
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:10, short:'ΔC = R + B − P',
hint:[],
route:[{kw:'cyc', s:6}],   // the word for 'cycle' also means 'wheel' in Telugu/Kannada: keep these phrases here
formula:'ΔC<sub>air</sub> = R + B − P',
params:{ ph:{l:'p.ph',u:'t/ha',min:0,max:30,step:0.5}, rs:{l:'p.rs',u:'t/ha',min:0,max:30,step:0.5}, bu:{l:'p.bu',u:'t/ha',min:0,max:80,step:1},
  nf:{l:'p.nf',u:'kg/ha',min:0,max:300,step:5}, nn:{l:'p.nn',u:'kg/ha',min:0,max:300,step:5} },
examples:[
  {id:'forest',set:{ph:12,rs:9,bu:0,nf:15,nn:60}},
  {id:'farm',set:{ph:6,rs:5,bu:0.5,nf:100,nn:150}},
  {id:'city',set:{ph:1,rs:2,bu:50,nf:5,nn:10}},
  {id:'ocean',set:{ph:4,rs:3,bu:0,nf:20,nn:30}}
],
calc(p){ const out=p.rs+p.bu, net=out-p.ph, rest=Math.max(0,p.nn-p.nf);
  return {out,net,co2:net*44/12,ret:p.ph>0?out/p.ph*100:Infinity,store:p.ph-p.rs,rest,urea:rest/0.46,nshare:p.nn>0?Math.min(1,p.nf/p.nn)*100:100}; },
vals(p,r){ return [[tx('v.net'),sgn(r.net)+' t'],[tx('v.co2'),sgn(r.co2)+' t'],[tx('v.ret'),p.ph>0?fmt(r.ret,0)+' %':'—'],[tx('v.store'),sgn(r.store)+' t'],[tx('p.nf'),fmt(p.nf)+' kg'],[tx('v.rest'),fmt(r.rest)+' kg'],[tx('v.urea'),fmt(r.urea,0)+' kg']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), P=fmt(p.ph), R=fmt(p.rs), B=fmt(p.bu), n=fmt(Math.abs(r.net),1), co2=fmt(Math.abs(r.co2),1), out=[], V={P,R,B,n,co2,nf:fmt(p.nf),nn:fmt(p.nn),rest:fmt(r.rest),u:fmt(r.urea,0)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('i_'+(['forest','farm','city','ocean'].includes(ex.id)?ex.id:'forest'),V));
  out.push(S('cyc'));
  out.push(Math.abs(r.net)<0.005?S('bal',V):r.net>0?S('gain',V):S(ex.id==='ocean'?'sinkO':'sinkL',V));
  out.push(S(r.rest<=0?'nOk':'nNeed',V));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const a={P:fmt(p.ph),R:fmt(r.out),n:fmt(Math.abs(r.net),1),co2:fmt(Math.abs(r.co2),1)};
  return [tx(r.net>0?'t1a':'t1b',a),tx('t2',{f:fmt(p.nf),u:fmt(p.nn),x:fmt(r.rest),urea:fmt(r.urea,0)}),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, T=fin?0:t, gy=420;
  // ---- left: the place, with carbon going down into living things and back up into the air
  c.save(); c.beginPath(); c.rect(0,0,440,540); c.clip();
  if(id==='ocean'){ c.fillStyle='#0d47a1'; c.fillRect(0,250,440,290); c.strokeStyle='#90caf9'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=440;x+=10) c.lineTo(x,250+Math.sin(x/30+T*2)*6); c.stroke();
    c.fillStyle='#69f0ae'; for(let i=0;i<40;i++){ const x=(i*53+T*8)%440, y=270+(i*37)%90; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); }
    c.fillStyle='#ffca28'; [[100,400],[300,460]].forEach(([x,y],i)=>{ const fx=(x+T*30*(i?-1:1)+440)%440; c.beginPath(); c.ellipse(fx,y,18,8,0,0,7); c.fill(); }); }
  else { c.fillStyle=id==='city'?'#616161':id==='farm'?'#8d6e63':'#4e7d3a'; c.fillRect(0,gy,440,120); }
  const tree=(x,s)=>{ c.fillStyle='#6d4c41'; c.fillRect(x-5*s,gy-60*s,10*s,60*s); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x,gy-80*s,34*s,0,7); c.arc(x-22*s,gy-62*s,24*s,0,7); c.arc(x+22*s,gy-62*s,24*s,0,7); c.fill(); };
  if(id==='forest'){ [60,150,250,350,410].forEach((x,i)=>tree(x,0.9+(i%2)*0.3)); c.fillStyle='#795548'; c.beginPath(); c.ellipse(200,gy+40,40,10,0,0,7); c.fill(); }
  else if(id==='farm'){ for(let x=30;x<300;x+=34){ c.strokeStyle='#558b2f'; c.lineWidth=3; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-50); c.stroke(); c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(x-8,gy-40,9,5,-0.5,0,7); c.ellipse(x+8,gy-30,9,5,0.5,0,7); c.fill(); c.fillStyle='#c5e1a5'; c.fillRect(x+3,gy-52,4,12); }
    c.fillStyle='#ffecb3'; c.beginPath(); c.arc(360,gy+50,58,0,7); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=3; c.stroke();
    c.strokeStyle='#efebe9'; c.lineWidth=4; c.beginPath(); c.moveTo(360,gy); c.lineTo(352,gy+100); c.moveTo(356,gy+40); c.lineTo(320,gy+80); c.moveTo(355,gy+50); c.lineTo(395,gy+85); c.stroke();
    c.fillStyle='#f48fb1'; [[336,gy+62],[330,gy+74],[378,gy+68],[388,gy+78],[352,gy+80]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,6,0,7); c.fill(); });
    label(c,tx('c.nod'),360,gy-14,THEME.ink,13); dots(c,360,250,360,gy+60,Math.round(1+p.nf/40),T,'#90caf9',0.3); }
  else if(id==='city'){ [[20,200],[90,150],[170,230],[250,120],[330,190]].forEach(([x,h],i)=>{ c.fillStyle=i%2?'#546e7a':'#78909c'; c.fillRect(x,gy-h,70,h); c.fillStyle='#ffe082'; for(let y=gy-h+12;y<gy-10;y+=24) for(let k=0;k<3;k++) c.fillRect(x+8+k*20,y,10,12); });
    c.fillStyle='#424242'; c.fillRect(395,gy-170,22,170);
    [['#e53935',0],['#1e88e5',150],['#fdd835',290]].forEach(([col,o])=>{ const x=(o+T*80)%480-40; c.fillStyle=col; rr(c,x,gy+40,60,22,6); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(x+14,gy+64,7,0,7); c.arc(x+46,gy+64,7,0,7); c.fill(); });
    tree(400,0.5); }
  // carbon atoms: down into plants (photosynthesis), up from living things and fuels
  const nP=Math.round(clamp(p.ph,0,30)/3), nR=Math.round(clamp(p.rs,0,30)/3), nB=Math.round(clamp(p.bu,0,80)/5);
  c.font='800 11px '+CF; c.textAlign='center';
  for(let i=0;i<nP;i++){ const f=(T*0.25+i/Math.max(1,nP))%1, x=40+(i*67)%360; c.fillStyle=THEME.good; c.fillText('CO₂',x,90+f*(gy-180)); }
  for(let i=0;i<nR;i++){ const f=(T*0.22+i/Math.max(1,nR))%1, x=60+(i*89)%340; c.fillStyle=THEME.muted; c.fillText('CO₂',x,gy-10-f*(gy-120)); }
  for(let i=0;i<nB;i++){ const f=(T*0.3+i/Math.max(1,nB))%1, x=id==='city'?406+Math.sin(f*6+i)*14:30+(i*47)%380; c.fillStyle='#ef5350'; c.fillText('CO₂',x,(id==='city'?gy-180:gy+30)-f*(id==='city'?120:gy-100)); }
  c.restore();
  readout(c,['ΔC = R + B − P',`= ${fmt(p.rs)} + ${fmt(p.bu)} − ${fmt(p.ph)} = ${sgn(r.net)} t`],14,14);
  label(c,r.net>0?tx('c.gain',{n:fmt(r.net,1)}):tx('c.sink',{n:fmt(-r.net,1)}),220,520,r.net>0?'#ef5350':THEME.good,15);
  // ---- right top: the carbon cycle
  c.fillStyle=THEME.panel; rr(c,452,8,500,292,14); c.fill();
  const box=(x,y,k,col)=>{ label(c,tx(k),x,y,col,14); };
  const A=[700,42], P=[540,180], D=[700,262], F=[880,180];
  arrow(c,640,58,560,160,THEME.good,null,3+p.ph/6); arrow(c,690,240,690,62,THEME.muted,null,3+p.rs/6); arrow(c,860,160,760,58,'#ef5350',null,3+p.bu/16); arrow(c,575,196,650,248,'#a1887f',null,3);
  dots(c,640,58,560,160,Math.round(1+p.ph/4),T,THEME.good,0.35); dots(c,690,240,690,62,Math.round(1+p.rs/4),T,THEME.muted,0.35); dots(c,860,160,760,58,Math.round(1+p.bu/10),T,'#ef5350',0.35);
  box(A[0],A[1],'c.air',THEME.ink); box(P[0],P[1],'c.plants','#81c784'); box(D[0],D[1],'c.dec','#bcaaa4'); box(F[0],F[1],'c.fuel','#ef9a9a');
  label(c,tx('c.P',{v:fmt(p.ph)}),560,100,THEME.good,13); label(c,tx('c.R',{v:fmt(p.rs)}),760,150,THEME.ink,13); label(c,tx('c.B',{v:fmt(p.bu)}),880,100,'#ef5350',13);
  label(c,sgn(r.net)+' t',806,40,r.net>0?'#ef5350':THEME.good,14);
  // ---- right bottom: the nitrogen cycle
  c.fillStyle=THEME.panel; rr(c,452,310,500,222,14); c.fill();
  arrow(c,598,350,648,368,'#90caf9',null,3+p.nf/60); arrow(c,752,368,802,350,'#81c784',null,3+p.nn/60);
  c.strokeStyle='#bcaaa4'; c.lineWidth=2.5; c.setLineDash([6,5]); c.beginPath(); c.moveTo(880,352); c.quadraticCurveTo(840,400,762,384); c.stroke(); c.setLineDash([]);
  dots(c,598,350,648,368,Math.round(1+p.nf/50),T,'#90caf9',0.4); dots(c,752,368,802,350,Math.round(1+p.nn/50),T,'#81c784',0.4);
  label(c,tx('c.n2'),468,336,'#90caf9',13,'left'); label(c,tx('c.nit'),700,374,'#ffcc80',13); label(c,tx('c.prot'),940,336,'#81c784',13,'right');
  label(c,tx('c.fix'),540,374,THEME.muted,12); label(c,tx('c.decay'),872,400,'#bcaaa4',12);
  const bx=600, bw=240; c.font='800 13px '+CF; c.textAlign='left';
  [['c.fixed',p.nf,'#90caf9'],['c.need',p.nn,'#81c784'],['c.rest',r.rest,THEME.gold]].forEach(([k,v,col],i)=>{ const y=428+i*32; c.fillStyle=THEME.ink; c.fillText(tx(k),462,y+13,134);
    c.fillStyle=THEME.grid; c.fillRect(bx,y,bw,18); c.fillStyle=col; c.fillRect(bx,y,bw*clamp(v/300,0,1)*(fin?1:clamp(t/1.2,0.3,1)),18); c.fillStyle=THEME.ink; c.fillText(fmt(v)+' kg',bx+bw+8,y+14,100); });
},
problems(p,r){
  const cur={from:true,q:tx('q1',{P:fmt(p.ph),R:fmt(p.rs),B:fmt(p.bu)}),steps:[tx('s1a',{P:fmt(p.ph),R:fmt(p.rs),B:fmt(p.bu),n:sgn(r.net)}),`${sgn(r.net)} × 44 ÷ 12 = ${sgn(r.co2)} t CO₂`],ans:tx(r.net>0?'a1a':'a1b',{n:fmt(Math.abs(r.net),1),co2:fmt(Math.abs(r.co2),1)})};
  const x2=pick([0.6,3,6,12]);
  const q2={q:tx('q2',{x:x2}),steps:[tx('s2a'),`${x2} × 44 ÷ 12 = ${fmt(x2*44/12)} t`],ans:tx('a2',{y:fmt(x2*44/12)})};
  const f3=pick([40,60,80]), u3=pick([120,140,160]), d3=u3-f3;
  const q3={q:tx('q3',{f:f3,u:u3}),steps:[tx('s3a',{u:u3,f:f3,d:d3}),`${d3} ÷ 0.46 = ${fmt(d3/0.46,0)} kg`],ans:tx('a3',{y:fmt(d3/0.46,0)})};
  const a4=pick([10,50,100]), p4=pick([10,12,15]), r4=pick([7,8,9]);
  const q4={q:tx('q4',{a:a4,p:p4,r:r4}),steps:[tx('s4a',{p:p4,r:r4,d:p4-r4}),`${p4-r4} × ${a4} = ${(p4-r4)*a4} t`],ans:tx('a4',{s:(p4-r4)*a4})};
  const k5=pick(['soil','clim','hab']), p5={soil:50,clim:6,hab:6}[k5], v5=p5/100*33;
  const q5={q:tx('q5',{svc:tx('svc.'+k5),p:p5}),steps:[tx('s5a',{p:p5}),`= ${fmt(v5,2)}`],ans:tx('a5',{v:fmt(v5,2)})};
  const r6=pick([20,25,30,40]), w6=pick([1,2,5]), d6=r6-w6, y6=d6*pick([10,20,40,50]);
  const q6={q:tx('q6',{S:y6,r:r6,w:w6}),steps:[tx('s6a',{r:r6,w:w6,d:d6}),`${y6} ÷ ${d6} = ${y6/d6}`],ans:tx('a6',{y:y6/d6})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw, low=raw.toLowerCase();
  const len=n=>raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/)[0].length;
  const last=(s,groups)=>{ let best=null, bi=-1; for(const k of groups) for(const w of K[k]||[]){ const i=s.lastIndexOf(w); if(i>bi){ bi=i; best=k; } } return best; };
  const MAP={gP:'ph',gR:'rs',gB:'bu',gF:'nf',gU:'nn'}, done=new Set();
  nums.forEach((n,i)=>{ const a=low.slice(n.at+len(n)).trim(); let v=null, isC=false;
    if(n.kind==='mass'){ const kg=n.v*n.f; if(n.u.startsWith('t')){ v=kg/1000; isC=true; } else v=kg; }
    else if(!n.kind&&(/^(t|tonnes?|tons?)\b/.test(a)||x.has(a.slice(0,10),K.tonne))){ v=n.v; isC=true; }
    if(v==null) return;
    const seg=low.slice(i>0?nums[i-1].at+len(nums[i-1]):0,n.at), g=last(seg,isC?['gP','gR','gB']:['gF','gU']);
    let k=g?MAP[g]:null; if(!k||done.has(k)) k=(isC?['ph','rs','bu']:['nf','nn']).find(z=>!done.has(z));
    if(k){ setP(k,v); done.add(k); n.kind='used'; } }); },
tests:[
  ["en","forest carbon cycle: trees take in 12 t of carbon by photosynthesis per hectare, respiration and decay give back 9 t","forest",{"ph":12,"rs":9,"bu":0,"nf":15,"nn":60}],
  ["en","farm with legumes in the nitrogen cycle: root nodules fix 100 kg of nitrogen per hectare, the crop needs 150 kg","farm",{"ph":6,"rs":5,"bu":0.5,"nf":100,"nn":150}],
  ["en","city traffic emissions in the carbon cycle: burning fuels adds 50 t of carbon per hectare","city",{"ph":1,"rs":2,"bu":50,"nf":5,"nn":10}],
  ["en","ocean in the carbon cycle: plankton and dissolving take in 4 t of carbon per hectare, respiration gives back 3 t","ocean",{"ph":4,"rs":3,"bu":0,"nf":20,"nn":30}],
  ["es","ciclo del nitrógeno en una granja con leguminosas: los nódulos fijan 100 kg de nitrógeno por hectárea y el cultivo necesita 150 kg","farm",{"ph":6,"rs":5,"bu":0.5,"nf":100,"nn":150}],
  ["hi","शहर का यातायात और कार्बन चक्र: ईंधन जलने से प्रति हेक्टेयर 50 टन कार्बन","city",{"ph":1,"rs":2,"bu":50,"nf":5,"nn":10}],
  ["te","అడవిలో కార్బన్ చక్రం: చెట్లు కిరణజన్య సంయోగక్రియతో 12 టన్నుల కార్బన్ తీసుకుంటాయి, శ్వాసక్రియ, కుళ్ళిపోవడం 9 టన్నులు తిరిగి ఇస్తాయి","forest",{"ph":12,"rs":9,"bu":0,"nf":15,"nn":60}],
  ["ta","கடலில் கார்பன் சுழற்சி: மிதவை உயிரிகள் 4 டன் கார்பனை எடுத்துக்கொள்கின்றன, சுவாசம் 3 டன் திருப்பித் தருகிறது","ocean",{"ph":4,"rs":3,"bu":0,"nf":20,"nn":30}],
  ["kn","ಹೊಲದಲ್ಲಿ ದ್ವಿದಳ ಸಸ್ಯಗಳು: ಬೇರು ಗಂಟುಗಳು ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ 100 ಕೆ.ಜಿ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ, ಬೆಳೆಗೆ 150 ಕೆ.ಜಿ ಬೇಕು","farm",{"ph":6,"rs":5,"bu":0.5,"nf":100,"nn":150}]
],
i18n:{
 en:{
  "sw.i_forest":"Each year, on one hectare of forest (100 m × 100 m): plants take in {P} t of carbon (t: tonnes), breathing and rotting give back {R} t, and burning adds {B} t.","sw.i_farm":"Each year, on one hectare of farm with beans or peas (100 m × 100 m): plants take in {P} t of carbon (t: tonnes), breathing and rotting give back {R} t, and burning adds {B} t.","sw.i_city":"Each year, on one hectare of busy city (100 m × 100 m): plants take in {P} t of carbon (t: tonnes), breathing and rotting give back {R} t, and burning adds {B} t.","sw.i_ocean":"Each year, on one hectare of ocean (100 m × 100 m): plankton (tiny sea plants) take in {P} t of carbon (t: tonnes), breathing and rotting give back {R} t, and burning adds {B} t.","sw.cyc":"Carbon goes round in a <b>cycle</b>: plants take it from the air by <b>photosynthesis</b> (making food with sunlight); breathing, rotting and burning put it back.","sw.bal":"Change in the air = {R} + {B} − {P} = <b>0</b>. What goes out is exactly taken back: the air stays balanced.","sw.gain":"Change in the air = {R} + {B} − {P} = <b>+{n} t</b> of carbon. The air gains carbon, which is {co2} t of carbon dioxide.","sw.sinkO":"Change in the air = {R} + {B} − {P} = <b>−{n} t</b>. This place takes carbon out of the air and stores it in the sea: a <b>carbon sink</b>, removing {co2} t of carbon dioxide.","sw.sinkL":"Change in the air = {R} + {B} − {P} = <b>−{n} t</b>. This place takes carbon out of the air and stores it in plants and soil: a <b>carbon sink</b>, removing {co2} t of carbon dioxide.","sw.nOk":"Nitrogen: bacteria <b>fix</b> (turn air nitrogen into plant food) {nf} kg; plants need {nn} kg. That is enough: <b>no fertiliser</b> is needed.","sw.nNeed":"Nitrogen: bacteria <b>fix</b> (turn air nitrogen into plant food) {nf} kg; plants need {nn} kg. {nn} − {nf} = <b>{rest} kg</b> must come from rot or fertiliser (about {u} kg of urea).","sw.try":"Try it: raise the burning slider and watch the \"air gains\" label grow in the carbon picture.",
  "t5":"Phosphorus cycle: its reservoir is rock, not the air. Weathering releases phosphate into the soil; plants absorb it, animals get it by eating plants, and decomposers return it to the soil when they die; some washes into the sea and settles as sediment. Unlike the carbon cycle there is no real gaseous phase, so phosphorus returns to land only very slowly.",
  "t6":"Ecosystem services: healthy ecosystems purify air and water, reduce droughts and floods, cycle nutrients, build fertile soil, give wildlife habitat, pollinate crops and store carbon. Robert Constanza and colleagues valued them at about 33 trillion US dollars a year; soil formation is about 50 % of that, climate regulation and habitat about 6 % each.",
  "q5":"Nature's services are valued at about 33 trillion US dollars a year. {svc} is about {p} % of this. What is it worth?",
  "svc.soil":"Soil formation",
  "svc.clim":"Climate regulation",
  "svc.hab":"Habitat for wildlife",
  "s5a":"{p} % of 33 = {p} ÷ 100 × 33",
  "a5":"about {v} trillion US dollars a year",
  "q6":"A farm soil holds {S} kg of usable phosphorus per hectare. Crops remove {r} kg a year and rock weathering adds back only {w} kg. With no fertiliser, how many years until it runs out?",
  "s6a":"Net loss each year = {r} − {w} = {d} kg",
  "a6":"about {y} years",
  "name":"Carbon & Nitrogen Cycles",
  "fsub":"change of carbon in the air = R (respiration and decay) + B (burning fuels) − P (photosynthesis), per hectare per year",
  "idea":"Atoms are used again and again. Plants take carbon dioxide from the air; living things and burning fuels put it back. Bacteria in soil and root nodules turn nitrogen gas into nitrates that plants use to make proteins; decay returns it.",
  "p.ph":"carbon taken in (photosynthesis)","p.rs":"carbon given back (respiration, decay)","p.bu":"carbon from burning fuels","p.nf":"nitrogen fixed by bacteria","p.nn":"nitrogen taken up by plants",
  "ex.forest":"🌳 Forest","ex.farm":"🌱 Farm with legumes (root nodules)","ex.city":"🚗 City traffic and chimneys","ex.ocean":"🌊 Ocean",
  "v.net":"carbon added to the air","v.co2":"as carbon dioxide","v.ret":"given back for each 100 taken in","v.store":"carbon kept in plants and soil","v.rest":"nitrogen still needed","v.urea":"as urea fertiliser",
  "c.air":"air: CO₂","c.plants":"plants","c.dec":"animals, decomposers","c.fuel":"fuels, burning","c.P":"photosynthesis {v} t","c.R":"respiration, decay {v} t","c.B":"burning {v} t",
  "c.n2":"N₂ in the air","c.nit":"nitrates in soil","c.prot":"plant proteins","c.fix":"bacteria fix","c.decay":"decay","c.nod":"root nodules","c.fixed":"fixed","c.need":"taken up","c.rest":"still needed",
  "c.gain":"air gains {n} t of carbon","c.sink":"stores {n} t of carbon",
  "t1a":"Each year {R} t of carbon goes into the air but plants take in only {P} t: the air gains {n} t of carbon ({co2} t of CO₂).",
  "t1b":"Plants take in {P} t of carbon and only {R} t goes back: this place stores {n} t of carbon a year ({co2} t of CO₂ removed).",
  "t2":"Bacteria fix {f} kg of nitrogen and the plants take up {u} kg, so {x} kg must come from decay or fertiliser (about {urea} kg of urea).",
  "t3.forest":"A growing forest is a carbon sink: wood and soil hold the carbon. Ask: what happens to that carbon if the forest is burnt?",
  "t3.farm":"Bacteria in the root nodules of legumes (gram, peas, beans) fix nitrogen, so farmers grow them between other crops and need less fertiliser.",
  "t3.city":"Burning petrol, diesel and coal releases carbon that was locked away for millions of years; a city's few trees cannot take it all back.",
  "t3.ocean":"The ocean takes in carbon dioxide: it dissolves in sea water and tiny plankton use it for photosynthesis.",
  "t4":"The same atoms go round: carbon by photosynthesis → food chains → respiration and decay; nitrogen by fixation → nitrates → proteins → decay.",
  "q1":"On the board (per hectare per year): photosynthesis takes in {P} t of carbon, respiration and decay give back {R} t, and burning adds {B} t. What is the change of carbon in the air, and how much CO₂ is that?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"the air gains {n} t of carbon = {co2} t of CO₂",
  "a1b":"the air loses {n} t of carbon = {co2} t of CO₂ taken out",
  "q2":"Burning fuel puts {x} t of carbon into the air. How many tonnes of carbon dioxide is that?",
  "s2a":"12 t of carbon → 44 t of CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t of CO₂",
  "q3":"A legume crop fixes {f} kg of nitrogen per hectare. The next wheat crop needs {u} kg. How much urea (46 % nitrogen) is still needed?",
  "s3a":"Nitrogen still needed = {u} − {f} = {d} kg",
  "a3":"{y} kg of urea per hectare",
  "q4":"A forest of {a} hectares takes in {p} t of carbon per hectare each year and gives back {r} t. How much carbon does the whole forest store each year?",
  "s4a":"Stored per hectare = {p} − {r} = {d} t",
  "a4":"{s} t of carbon per year"
 },
 es:{
  "sw.i_forest":"Cada año, en una hectárea de bosque (100 m × 100 m): las plantas toman {P} t de carbono (t: toneladas), la respiración y la descomposición devuelven {R} t, y las quemas añaden {B} t.","sw.i_farm":"Cada año, en una hectárea de granja con frijoles o guisantes (100 m × 100 m): las plantas toman {P} t de carbono (t: toneladas), la respiración y la descomposición devuelven {R} t, y las quemas añaden {B} t.","sw.i_city":"Cada año, en una hectárea de ciudad con mucho movimiento (100 m × 100 m): las plantas toman {P} t de carbono (t: toneladas), la respiración y la descomposición devuelven {R} t, y las quemas añaden {B} t.","sw.i_ocean":"Cada año, en una hectárea de océano (100 m × 100 m): el plancton (plantas marinas diminutas) toma {P} t de carbono (t: toneladas), la respiración y la descomposición devuelven {R} t, y las quemas añaden {B} t.","sw.cyc":"El carbono da vueltas en un <b>ciclo</b>: las plantas lo toman del aire por <b>fotosíntesis</b> (fabricar alimento con la luz del sol); la respiración, la descomposición y las quemas lo devuelven.","sw.bal":"Cambio en el aire = {R} + {B} − {P} = <b>0</b>. Lo que sale se recupera exactamente: el aire queda en equilibrio.","sw.gain":"Cambio en el aire = {R} + {B} − {P} = <b>+{n} t</b> de carbono. El aire gana carbono, que son {co2} t de dióxido de carbono.","sw.sinkO":"Cambio en el aire = {R} + {B} − {P} = <b>−{n} t</b>. Este lugar saca carbono del aire y lo guarda en el mar: un <b>sumidero de carbono</b>, que retira {co2} t de dióxido de carbono.","sw.sinkL":"Cambio en el aire = {R} + {B} − {P} = <b>−{n} t</b>. Este lugar saca carbono del aire y lo guarda en las plantas y el suelo: un <b>sumidero de carbono</b>, que retira {co2} t de dióxido de carbono.","sw.nOk":"Nitrógeno: las bacterias <b>fijan</b> (convierten el nitrógeno del aire en alimento para plantas) {nf} kg; las plantas necesitan {nn} kg. Es suficiente: <b>no hace falta fertilizante</b>.","sw.nNeed":"Nitrógeno: las bacterias <b>fijan</b> (convierten el nitrógeno del aire en alimento para plantas) {nf} kg; las plantas necesitan {nn} kg. {nn} − {nf} = <b>{rest} kg</b> deben venir de la descomposición o de fertilizante (unos {u} kg de urea).","sw.try":"Pruébalo: sube el control de las quemas y mira cómo crece la etiqueta \"el aire gana\" en el dibujo del carbono.",
  "t5":"Ciclo del fósforo: su reserva son las rocas, no el aire. La meteorización libera fosfato al suelo; las plantas lo absorben, los animales lo obtienen al comerlas y los descomponedores lo devuelven al suelo cuando mueren; parte llega al mar y se deposita como sedimento. A diferencia del ciclo del carbono no tiene una fase gaseosa real, así que el fósforo vuelve a tierra muy despacio.",
  "t6":"Servicios de los ecosistemas: los ecosistemas sanos purifican el aire y el agua, reducen sequías e inundaciones, reciclan nutrientes, forman suelo fértil, dan hábitat a la fauna, polinizan cultivos y almacenan carbono. Robert Constanza y sus colegas los valoraron en unos 33 billones de dólares al año; la formación del suelo es cerca del 50 %, y la regulación del clima y el hábitat, un 6 % cada uno.",
  "q5":"Los servicios de la naturaleza se valoran en unos 33 billones de dólares al año. {svc} supone un {p} %. ¿Cuánto vale?",
  "svc.soil":"La formación del suelo",
  "svc.clim":"La regulación del clima",
  "svc.hab":"El hábitat para la fauna",
  "s5a":"{p} % de 33 = {p} ÷ 100 × 33",
  "a5":"unos {v} billones de dólares al año",
  "q6":"El suelo de una granja tiene {S} kg de fósforo aprovechable por hectárea. Los cultivos se llevan {r} kg al año y la meteorización de las rocas solo devuelve {w} kg. Sin abono, ¿en cuántos años se agota?",
  "s6a":"Pérdida neta cada año = {r} − {w} = {d} kg",
  "a6":"unos {y} años",
  "name":"Ciclos del carbono y del nitrógeno",
  "fsub":"cambio del carbono en el aire = R (respiración y descomposición) + B (quema de combustibles) − P (fotosíntesis), por hectárea y año",
  "idea":"Los átomos se usan una y otra vez. Las plantas toman dióxido de carbono del aire; los seres vivos y la quema de combustibles lo devuelven. Las bacterias del suelo y de los nódulos de las raíces convierten el nitrógeno del aire en nitratos que las plantas usan para fabricar proteínas; la descomposición lo devuelve.",
  "p.ph":"carbono absorbido (fotosíntesis)","p.rs":"carbono devuelto (respiración, descomposición)","p.bu":"carbono de la quema de combustibles","p.nf":"nitrógeno fijado por bacterias","p.nn":"nitrógeno absorbido por las plantas",
  "ex.forest":"🌳 Bosque","ex.farm":"🌱 Granja con leguminosas (nódulos)","ex.city":"🚗 Tráfico y chimeneas de la ciudad","ex.ocean":"🌊 Océano",
  "v.net":"carbono añadido al aire","v.co2":"como dióxido de carbono","v.ret":"devuelto por cada 100 absorbidos","v.store":"carbono guardado en plantas y suelo","v.rest":"nitrógeno que aún falta","v.urea":"como abono de urea",
  "c.air":"aire: CO₂","c.plants":"plantas","c.dec":"animales, descomponedores","c.fuel":"combustibles, quema","c.P":"fotosíntesis {v} t","c.R":"respiración, descomposición {v} t","c.B":"quema {v} t",
  "c.n2":"N₂ del aire","c.nit":"nitratos del suelo","c.prot":"proteínas vegetales","c.fix":"las bacterias fijan","c.decay":"descomposición","c.nod":"nódulos de la raíz","c.fixed":"fijado","c.need":"absorbido","c.rest":"aún falta",
  "c.gain":"el aire gana {n} t de carbono","c.sink":"guarda {n} t de carbono",
  "t1a":"Cada año van al aire {R} t de carbono, pero las plantas solo absorben {P} t: el aire gana {n} t de carbono ({co2} t de CO₂).",
  "t1b":"Las plantas absorben {P} t de carbono y solo vuelven {R} t: este lugar guarda {n} t de carbono al año ({co2} t de CO₂ retiradas).",
  "t2":"Las bacterias fijan {f} kg de nitrógeno y las plantas absorben {u} kg, así que {x} kg deben venir de la descomposición o del abono (unos {urea} kg de urea).",
  "t3.forest":"Un bosque en crecimiento es un sumidero de carbono: la madera y el suelo lo guardan. Pregunta: ¿qué pasa con ese carbono si el bosque se quema?",
  "t3.farm":"Las bacterias de los nódulos de las leguminosas (garbanzo, guisante, frijol) fijan nitrógeno; por eso los agricultores las alternan con otros cultivos y usan menos abono.",
  "t3.city":"Quemar gasolina, diésel y carbón libera carbono guardado durante millones de años; los pocos árboles de una ciudad no pueden absorberlo todo.",
  "t3.ocean":"El océano absorbe dióxido de carbono: se disuelve en el agua de mar y el plancton lo usa en la fotosíntesis.",
  "t4":"Los mismos átomos dan vueltas: el carbono por fotosíntesis → cadenas alimentarias → respiración y descomposición; el nitrógeno por fijación → nitratos → proteínas → descomposición.",
  "q1":"En la pizarra (por hectárea y año): la fotosíntesis absorbe {P} t de carbono, la respiración y la descomposición devuelven {R} t y la quema añade {B} t. ¿Cuánto cambia el carbono del aire y cuánto CO₂ es?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"el aire gana {n} t de carbono = {co2} t de CO₂",
  "a1b":"el aire pierde {n} t de carbono = {co2} t de CO₂ retiradas",
  "q2":"Quemar combustible envía {x} t de carbono al aire. ¿Cuántas toneladas de dióxido de carbono son?",
  "s2a":"12 t de carbono → 44 t de CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t de CO₂",
  "q3":"Un cultivo de leguminosas fija {f} kg de nitrógeno por hectárea. El siguiente cultivo de trigo necesita {u} kg. ¿Cuánta urea (46 % de nitrógeno) falta?",
  "s3a":"Nitrógeno que falta = {u} − {f} = {d} kg",
  "a3":"{y} kg de urea por hectárea",
  "q4":"Un bosque de {a} hectáreas absorbe {p} t de carbono por hectárea al año y devuelve {r} t. ¿Cuánto carbono guarda todo el bosque cada año?",
  "s4a":"Guardado por hectárea = {p} − {r} = {d} t",
  "a4":"{s} t de carbono al año"
 },
 hi:{
  "sw.i_forest":"हर साल, एक हेक्टेयर वन (100 m × 100 m) पर: पौधे {P} t कार्बन लेते हैं (t: टन), साँस लेना और सड़ना {R} t लौटाते हैं, और जलाना {B} t जोड़ता है।","sw.i_farm":"हर साल, सेम या मटर वाले एक हेक्टेयर खेत (100 m × 100 m) पर: पौधे {P} t कार्बन लेते हैं (t: टन), साँस लेना और सड़ना {R} t लौटाते हैं, और जलाना {B} t जोड़ता है।","sw.i_city":"हर साल, एक हेक्टेयर भीड़भाड़ वाले शहर (100 m × 100 m) पर: पौधे {P} t कार्बन लेते हैं (t: टन), साँस लेना और सड़ना {R} t लौटाते हैं, और जलाना {B} t जोड़ता है।","sw.i_ocean":"हर साल, एक हेक्टेयर महासागर (100 m × 100 m) पर: प्लवक (समुद्र के बहुत छोटे पौधे) {P} t कार्बन लेते हैं (t: टन), साँस लेना और सड़ना {R} t लौटाते हैं, और जलाना {B} t जोड़ता है।","sw.cyc":"कार्बन एक <b>चक्र</b> में घूमता है: पौधे <b>प्रकाश संश्लेषण</b> (धूप से भोजन बनाना) से इसे हवा से लेते हैं; साँस लेना, सड़ना और जलाना इसे वापस लौटाते हैं।","sw.bal":"हवा में बदलाव = {R} + {B} − {P} = <b>0</b>। जितना बाहर जाता है, ठीक उतना वापस लिया जाता है: हवा संतुलित रहती है।","sw.gain":"हवा में बदलाव = {R} + {B} − {P} = <b>+{n} t</b> कार्बन। हवा में कार्बन बढ़ता है, जो {co2} t कार्बन डाइऑक्साइड है।","sw.sinkO":"हवा में बदलाव = {R} + {B} − {P} = <b>−{n} t</b>। यह जगह हवा से कार्बन निकालकर समुद्र में जमा करती है: एक <b>कार्बन अवशोषक</b>, जो {co2} t कार्बन डाइऑक्साइड हटाता है।","sw.sinkL":"हवा में बदलाव = {R} + {B} − {P} = <b>−{n} t</b>। यह जगह हवा से कार्बन निकालकर पौधों और मिट्टी में जमा करती है: एक <b>कार्बन अवशोषक</b>, जो {co2} t कार्बन डाइऑक्साइड हटाता है।","sw.nOk":"नाइट्रोजन: जीवाणु {nf} kg नाइट्रोजन का <b>स्थिरीकरण</b> करते हैं (हवा की नाइट्रोजन को पौधों के भोजन में बदलते हैं); पौधों को {nn} kg चाहिए। यह काफ़ी है: <b>उर्वरक की ज़रूरत नहीं</b>।","sw.nNeed":"नाइट्रोजन: जीवाणु {nf} kg नाइट्रोजन का <b>स्थिरीकरण</b> करते हैं (हवा की नाइट्रोजन को पौधों के भोजन में बदलते हैं); पौधों को {nn} kg चाहिए। {nn} − {nf} = <b>{rest} kg</b> सड़न या उर्वरक से आना चाहिए (लगभग {u} kg यूरिया)।","sw.try":"करके देखो: जलाने वाला स्लाइडर बढ़ाओ और कार्बन वाले चित्र में \"वायु को कार्बन मिला\" लेबल को बढ़ते देखो।",
  "t5":"फ़ॉस्फ़ोरस चक्र: इसका भंडार चट्टानें हैं, वायु नहीं। अपक्षय से फ़ॉस्फ़ेट मिट्टी में आता है; पौधे उसे सोखते हैं, जंतु पौधे खाकर पाते हैं, और मरने पर अपघटक उसे मिट्टी में लौटाते हैं; कुछ बहकर समुद्र में जाता है और अवसाद बनकर बैठ जाता है। कार्बन चक्र के विपरीत इसमें वास्तविक गैसीय प्रावस्था नहीं है, इसलिए फ़ॉस्फ़ोरस ज़मीन पर बहुत धीरे लौटता है।",
  "t6":"पारितंत्र सेवाएँ: स्वस्थ पारितंत्र वायु और जल शुद्ध करते हैं, सूखा और बाढ़ घटाते हैं, पोषकों का चक्रण करते हैं, उपजाऊ मिट्टी बनाते हैं, वन्यजीवों को आवास देते हैं, फ़सलों का परागण करते हैं और कार्बन संचित करते हैं। रॉबर्ट कॉन्स्टैंज़ा और साथियों ने इनका मूल्य लगभग 33 ट्रिलियन अमेरिकी डॉलर प्रति वर्ष आँका; इसमें मृदा निर्माण लगभग 50 %, जलवायु नियमन और आवास लगभग 6 % प्रत्येक।",
  "q5":"प्रकृति की सेवाओं का मूल्य लगभग 33 ट्रिलियन अमेरिकी डॉलर प्रति वर्ष है। {svc} इसका लगभग {p} % है। इसका मूल्य कितना है?",
  "svc.soil":"मृदा निर्माण",
  "svc.clim":"जलवायु नियमन",
  "svc.hab":"वन्यजीव आवास",
  "s5a":"33 का {p} % = {p} ÷ 100 × 33",
  "a5":"लगभग {v} ट्रिलियन अमेरिकी डॉलर प्रति वर्ष",
  "q6":"एक खेत की मिट्टी में प्रति हेक्टेयर {S} kg उपयोगी फ़ॉस्फ़ोरस है। फ़सलें हर वर्ष {r} kg ले जाती हैं और चट्टानों का अपक्षय केवल {w} kg लौटाता है। उर्वरक के बिना कितने वर्षों में यह खत्म हो जाएगा?",
  "s6a":"हर वर्ष शुद्ध हानि = {r} − {w} = {d} kg",
  "a6":"लगभग {y} वर्ष",
  "name":"कार्बन और नाइट्रोजन चक्र",
  "fsub":"वायु में कार्बन का परिवर्तन = R (श्वसन और अपघटन) + B (ईंधन का दहन) − P (प्रकाश संश्लेषण), प्रति हेक्टेयर प्रति वर्ष",
  "idea":"परमाणु बार-बार उपयोग होते हैं। पौधे वायु से कार्बन डाइऑक्साइड लेते हैं; जीव और ईंधन का दहन उसे लौटाते हैं। मिट्टी और मूल ग्रंथिकाओं के जीवाणु नाइट्रोजन गैस को नाइट्रेट में बदलते हैं, जिनसे पौधे प्रोटीन बनाते हैं; अपघटन उसे लौटाता है।",
  "p.ph":"लिया गया कार्बन (प्रकाश संश्लेषण)","p.rs":"लौटाया गया कार्बन (श्वसन, अपघटन)","p.bu":"ईंधन जलने से कार्बन","p.nf":"जीवाणुओं द्वारा स्थिर नाइट्रोजन","p.nn":"पौधों द्वारा ली गई नाइट्रोजन",
  "ex.forest":"🌳 वन","ex.farm":"🌱 फलीदार फसल वाला खेत (मूल ग्रंथिकाएँ)","ex.city":"🚗 शहर का यातायात और चिमनियाँ","ex.ocean":"🌊 महासागर",
  "v.net":"वायु में जुड़ा कार्बन","v.co2":"कार्बन डाइऑक्साइड के रूप में","v.ret":"हर 100 लिए पर लौटाया","v.store":"पौधों और मिट्टी में रखा कार्बन","v.rest":"अभी चाहिए नाइट्रोजन","v.urea":"यूरिया उर्वरक के रूप में",
  "c.air":"वायु: CO₂","c.plants":"पौधे","c.dec":"जंतु, अपघटक","c.fuel":"ईंधन, दहन","c.P":"प्रकाश संश्लेषण {v} t","c.R":"श्वसन, अपघटन {v} t","c.B":"दहन {v} t",
  "c.n2":"वायु में N₂","c.nit":"मिट्टी में नाइट्रेट","c.prot":"पौधों के प्रोटीन","c.fix":"जीवाणु स्थिर करते हैं","c.decay":"अपघटन","c.nod":"मूल ग्रंथिकाएँ","c.fixed":"स्थिर","c.need":"लिया गया","c.rest":"अभी चाहिए",
  "c.gain":"वायु को {n} t कार्बन मिला","c.sink":"{n} t कार्बन संग्रहित",
  "t1a":"हर वर्ष {R} t कार्बन वायु में जाता है पर पौधे केवल {P} t लेते हैं: वायु में {n} t कार्बन ({co2} t CO₂) बढ़ता है।",
  "t1b":"पौधे {P} t कार्बन लेते हैं और केवल {R} t लौटता है: यह स्थान हर वर्ष {n} t कार्बन संग्रहित करता है ({co2} t CO₂ हटती है)।",
  "t2":"जीवाणु {f} kg नाइट्रोजन स्थिर करते हैं और पौधे {u} kg लेते हैं, इसलिए {x} kg अपघटन या उर्वरक से आनी चाहिए (लगभग {urea} kg यूरिया)।",
  "t3.forest":"बढ़ता वन कार्बन का भंडार है: लकड़ी और मिट्टी कार्बन रखते हैं। पूछिए: वन जलने पर उस कार्बन का क्या होगा?",
  "t3.farm":"फलीदार पौधों (चना, मटर, सेम) की मूल ग्रंथिकाओं के जीवाणु नाइट्रोजन स्थिर करते हैं, इसलिए किसान इन्हें दूसरी फसलों के बीच उगाते हैं और कम उर्वरक लगता है।",
  "t3.city":"पेट्रोल, डीज़ल और कोयला जलाने से लाखों वर्षों से बंद कार्बन निकलता है; शहर के थोड़े पेड़ उसे पूरा वापस नहीं ले सकते।",
  "t3.ocean":"महासागर कार्बन डाइऑक्साइड लेता है: वह समुद्री जल में घुलती है और सूक्ष्म प्लवक उसे प्रकाश संश्लेषण में उपयोग करते हैं।",
  "t4":"वही परमाणु घूमते रहते हैं: कार्बन प्रकाश संश्लेषण → खाद्य श्रृंखला → श्वसन और अपघटन से; नाइट्रोजन स्थिरीकरण → नाइट्रेट → प्रोटीन → अपघटन से।",
  "q1":"बोर्ड पर (प्रति हेक्टेयर प्रति वर्ष): प्रकाश संश्लेषण {P} t कार्बन लेता है, श्वसन और अपघटन {R} t लौटाते हैं और दहन {B} t जोड़ता है। वायु में कार्बन कितना बदलता है, और वह कितनी CO₂ है?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"वायु में {n} t कार्बन बढ़ता है = {co2} t CO₂",
  "a1b":"वायु से {n} t कार्बन घटता है = {co2} t CO₂ हटती है",
  "q2":"ईंधन जलने से {x} t कार्बन वायु में जाता है। वह कितने टन कार्बन डाइऑक्साइड है?",
  "s2a":"12 t कार्बन → 44 t CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t CO₂",
  "q3":"एक फलीदार फसल प्रति हेक्टेयर {f} kg नाइट्रोजन स्थिर करती है। अगली गेहूँ की फसल को {u} kg चाहिए। कितना यूरिया (46 % नाइट्रोजन) और चाहिए?",
  "s3a":"अभी चाहिए नाइट्रोजन = {u} − {f} = {d} kg",
  "a3":"प्रति हेक्टेयर {y} kg यूरिया",
  "q4":"{a} हेक्टेयर का एक वन हर वर्ष प्रति हेक्टेयर {p} t कार्बन लेता है और {r} t लौटाता है। पूरा वन हर वर्ष कितना कार्बन संग्रहित करता है?",
  "s4a":"प्रति हेक्टेयर संग्रह = {p} − {r} = {d} t",
  "a4":"हर वर्ष {s} t कार्बन"
 },
 te:{
  "sw.i_forest":"ప్రతి సంవత్సరం, ఒక హెక్టారు అడవిలో (100 m × 100 m): మొక్కలు {P} t కార్బన్ తీసుకుంటాయి (t: టన్నులు), శ్వాసక్రియ, కుళ్ళడం {R} t తిరిగి ఇస్తాయి, కాల్చడం {B} t కలుపుతుంది.","sw.i_farm":"ప్రతి సంవత్సరం, చిక్కుడు లేదా బఠానీలున్న ఒక హెక్టారు పొలంలో (100 m × 100 m): మొక్కలు {P} t కార్బన్ తీసుకుంటాయి (t: టన్నులు), శ్వాసక్రియ, కుళ్ళడం {R} t తిరిగి ఇస్తాయి, కాల్చడం {B} t కలుపుతుంది.","sw.i_city":"ప్రతి సంవత్సరం, రద్దీగా ఉండే నగరంలో ఒక హెక్టారులో (100 m × 100 m): మొక్కలు {P} t కార్బన్ తీసుకుంటాయి (t: టన్నులు), శ్వాసక్రియ, కుళ్ళడం {R} t తిరిగి ఇస్తాయి, కాల్చడం {B} t కలుపుతుంది.","sw.i_ocean":"ప్రతి సంవత్సరం, ఒక హెక్టారు సముద్రంలో (100 m × 100 m): ప్లవకాలు (చిన్న సముద్ర మొక్కలు) {P} t కార్బన్ తీసుకుంటాయి (t: టన్నులు), శ్వాసక్రియ, కుళ్ళడం {R} t తిరిగి ఇస్తాయి, కాల్చడం {B} t కలుపుతుంది.","sw.cyc":"కార్బన్ ఒక <b>చక్రంలో</b> తిరుగుతుంది: మొక్కలు <b>కిరణజన్య సంయోగక్రియ</b> (సూర్యకాంతితో ఆహారం తయారీ) ద్వారా దాన్ని గాలి నుంచి తీసుకుంటాయి; శ్వాసక్రియ, కుళ్ళడం, కాల్చడం దాన్ని తిరిగి పంపుతాయి.","sw.bal":"గాలిలో మార్పు = {R} + {B} − {P} = <b>0</b>. బయటికి వెళ్ళింది సరిగ్గా తిరిగి తీసుకోబడుతుంది: గాలి సమతుల్యంగా ఉంటుంది.","sw.gain":"గాలిలో మార్పు = {R} + {B} − {P} = <b>+{n} t</b> కార్బన్. గాలిలో కార్బన్ పెరుగుతుంది, అది {co2} t కార్బన్ డయాక్సైడ్.","sw.sinkO":"గాలిలో మార్పు = {R} + {B} − {P} = <b>−{n} t</b>. ఈ చోటు గాలి నుంచి కార్బన్ తీసి సముద్రంలో నిల్వ చేస్తుంది: ఒక <b>కార్బన్ శోషకం</b>, {co2} t కార్బన్ డయాక్సైడ్‌ను తొలగిస్తుంది.","sw.sinkL":"గాలిలో మార్పు = {R} + {B} − {P} = <b>−{n} t</b>. ఈ చోటు గాలి నుంచి కార్బన్ తీసి మొక్కల్లో, మట్టిలో నిల్వ చేస్తుంది: ఒక <b>కార్బన్ శోషకం</b>, {co2} t కార్బన్ డయాక్సైడ్‌ను తొలగిస్తుంది.","sw.nOk":"నత్రజని: బ్యాక్టీరియా {nf} kg నత్రజనిని <b>స్థాపన</b> చేస్తాయి (గాలి నత్రజనిని మొక్కల ఆహారంగా మారుస్తాయి); మొక్కలకు {nn} kg కావాలి. అది సరిపోతుంది: <b>ఎరువు అక్కర్లేదు</b>.","sw.nNeed":"నత్రజని: బ్యాక్టీరియా {nf} kg నత్రజనిని <b>స్థాపన</b> చేస్తాయి (గాలి నత్రజనిని మొక్కల ఆహారంగా మారుస్తాయి); మొక్కలకు {nn} kg కావాలి. {nn} − {nf} = <b>{rest} kg</b> కుళ్ళిన పదార్థం లేదా ఎరువు నుంచి రావాలి (సుమారు {u} kg యూరియా).","sw.try":"ప్రయత్నించండి: కాల్చడం స్లైడర్‌ను పెంచి, కార్బన్ చిత్రంలో \"గాలికి కార్బన్ చేరింది\" గుర్తు పెరగడం చూడండి.",
  "t5":"భాస్వరం వలయం: దీని నిల్వ శిలలు, గాలి కాదు. శైథిల్యం వల్ల ఫాస్ఫేట్ నేలలోకి వస్తుంది; మొక్కలు దానిని గ్రహిస్తాయి, జంతువులు మొక్కలను తిని పొందుతాయి, చనిపోయాక విచ్ఛిన్నకారులు దానిని నేలకు తిరిగి ఇస్తాయి; కొంత సముద్రంలోకి కొట్టుకుపోయి అవక్షేపంగా స్థిరపడుతుంది. కార్బన్ వలయంలా దీనికి నిజమైన వాయు దశ లేదు, కాబట్టి భాస్వరం నేలకు చాలా నెమ్మదిగా తిరిగి వస్తుంది.",
  "t6":"పర్యావరణ వ్యవస్థ సేవలు: ఆరోగ్యకరమైన పర్యావరణ వ్యవస్థలు గాలి, నీటిని శుద్ధి చేస్తాయి, కరవులు, వరదలు తగ్గిస్తాయి, పోషకాలను చక్రీయం చేస్తాయి, సారవంతమైన నేలను ఏర్పరుస్తాయి, వన్యప్రాణులకు ఆవాసం ఇస్తాయి, పంటలకు పరాగసంపర్కం చేస్తాయి, కార్బన్ నిల్వ చేస్తాయి. రాబర్ట్ కాన్‌స్టాంజా బృందం వీటి విలువను ఏటా సుమారు 33 ట్రిలియన్ అమెరికా డాలర్లుగా అంచనా వేసింది; నేల ఏర్పాటు సుమారు 50 %, వాతావరణ నియంత్రణ, ఆవాసం ఒక్కొక్కటి సుమారు 6 %.",
  "q5":"ప్రకృతి సేవల విలువ ఏటా సుమారు 33 ట్రిలియన్ అమెరికా డాలర్లు. {svc} దీనిలో సుమారు {p} %. దాని విలువ ఎంత?",
  "svc.soil":"నేల ఏర్పాటు",
  "svc.clim":"వాతావరణ నియంత్రణ",
  "svc.hab":"వన్యప్రాణుల ఆవాసం",
  "s5a":"33 లో {p} % = {p} ÷ 100 × 33",
  "a5":"ఏటా సుమారు {v} ట్రిలియన్ అమెరికా డాలర్లు",
  "q6":"ఒక పొలం నేలలో హెక్టారుకు {S} kg వినియోగయోగ్య భాస్వరం ఉంది. పంటలు ఏటా {r} kg తీసుకుంటాయి, శిలల శైథిల్యం {w} kg మాత్రమే తిరిగి ఇస్తుంది. ఎరువు లేకుండా ఎన్ని సంవత్సరాల్లో అది అయిపోతుంది?",
  "s6a":"ఏటా నికర నష్టం = {r} − {w} = {d} kg",
  "a6":"సుమారు {y} సంవత్సరాలు",
  "name":"కార్బన్, నత్రజని చక్రాలు",
  "fsub":"గాలిలో కార్బన్ మార్పు = R (శ్వాసక్రియ, కుళ్ళిపోవడం) + B (ఇంధనాల దహనం) − P (కిరణజన్య సంయోగక్రియ), హెక్టారుకు సంవత్సరానికి",
  "idea":"పరమాణువులు మళ్లీ మళ్లీ వాడబడతాయి. మొక్కలు గాలి నుండి కార్బన్ డై ఆక్సైడ్ తీసుకుంటాయి; జీవులు, ఇంధనాల దహనం దాన్ని తిరిగి ఇస్తాయి. నేలలోని, వేరు బుడిపెలలోని బ్యాక్టీరియా నత్రజని వాయువును నైట్రేట్లుగా మారుస్తాయి; వాటితో మొక్కలు ప్రోటీన్లు తయారుచేస్తాయి; కుళ్ళిపోవడం దాన్ని తిరిగి ఇస్తుంది.",
  "p.ph":"తీసుకున్న కార్బన్ (కిరణజన్య సంయోగక్రియ)","p.rs":"తిరిగి ఇచ్చిన కార్బన్ (శ్వాసక్రియ, కుళ్ళిపోవడం)","p.bu":"ఇంధనాల దహనం నుండి కార్బన్","p.nf":"బ్యాక్టీరియా స్థాపించిన నత్రజని","p.nn":"మొక్కలు తీసుకున్న నత్రజని",
  "ex.forest":"🌳 అడవి","ex.farm":"🌱 పప్పుధాన్యపు పంట పొలం (వేరు బుడిపెలు)","ex.city":"🚗 నగర వాహనాల రద్దీ, పొగగొట్టాలు","ex.ocean":"🌊 సముద్రం",
  "v.net":"గాలికి చేరిన కార్బన్","v.co2":"కార్బన్ డై ఆక్సైడ్‌గా","v.ret":"ప్రతి 100 కు తిరిగి ఇచ్చింది","v.store":"మొక్కల్లో, నేలలో నిల్వ కార్బన్","v.rest":"ఇంకా కావలసిన నత్రజని","v.urea":"యూరియా ఎరువుగా",
  "c.air":"గాలి: CO₂","c.plants":"మొక్కలు","c.dec":"జంతువులు, విచ్ఛిన్నకారులు","c.fuel":"ఇంధనాలు, దహనం","c.P":"కిరణజన్య సంయోగక్రియ {v} t","c.R":"శ్వాసక్రియ, కుళ్ళిపోవడం {v} t","c.B":"దహనం {v} t",
  "c.n2":"గాలిలో N₂","c.nit":"నేలలో నైట్రేట్లు","c.prot":"మొక్కల ప్రోటీన్లు","c.fix":"బ్యాక్టీరియా స్థాపన","c.decay":"కుళ్ళిపోవడం","c.nod":"వేరు బుడిపెలు","c.fixed":"స్థాపించింది","c.need":"తీసుకుంది","c.rest":"ఇంకా కావాలి",
  "c.gain":"గాలికి {n} t కార్బన్ చేరింది","c.sink":"{n} t కార్బన్ నిల్వ",
  "t1a":"ప్రతి సంవత్సరం {R} t కార్బన్ గాలిలోకి వెళ్తుంది, కానీ మొక్కలు {P} t మాత్రమే తీసుకుంటాయి: గాలిలో {n} t కార్బన్ ({co2} t CO₂) పెరుగుతుంది.",
  "t1b":"మొక్కలు {P} t కార్బన్ తీసుకుంటాయి, {R} t మాత్రమే తిరిగి వెళ్తుంది: ఈ ప్రదేశం సంవత్సరానికి {n} t కార్బన్ నిల్వ చేస్తుంది ({co2} t CO₂ తొలగుతుంది).",
  "t2":"బ్యాక్టీరియా {f} kg నత్రజనిని స్థాపిస్తాయి, మొక్కలు {u} kg తీసుకుంటాయి, కాబట్టి {x} kg కుళ్ళిపోవడం లేదా ఎరువు నుండి రావాలి (సుమారు {urea} kg యూరియా).",
  "t3.forest":"పెరుగుతున్న అడవి కార్బన్ నిల్వ: కలప, నేల కార్బన్‌ను పట్టి ఉంచుతాయి. అడగండి: అడవిని కాల్చేస్తే ఆ కార్బన్ ఏమవుతుంది?",
  "t3.farm":"పప్పుధాన్యపు మొక్కల (శనగ, బఠాణీ, చిక్కుడు) వేరు బుడిపెలలోని బ్యాక్టీరియా నత్రజనిని స్థాపిస్తాయి; అందుకే రైతులు వాటిని ఇతర పంటల మధ్య వేసి తక్కువ ఎరువు వాడతారు.",
  "t3.city":"పెట్రోల్, డీజిల్, బొగ్గు మండిస్తే లక్షల సంవత్సరాలుగా దాగిన కార్బన్ విడుదలవుతుంది; నగరంలోని కొద్ది చెట్లు దాన్నంతా తిరిగి తీసుకోలేవు.",
  "t3.ocean":"సముద్రం కార్బన్ డై ఆక్సైడ్‌ను తీసుకుంటుంది: అది సముద్ర నీటిలో కరుగుతుంది, సూక్ష్మ ప్లవకాలు దాన్ని కిరణజన్య సంయోగక్రియకు వాడతాయి.",
  "t4":"అవే పరమాణువులు తిరుగుతాయి: కార్బన్ కిరణజన్య సంయోగక్రియ → ఆహార గొలుసులు → శ్వాసక్రియ, కుళ్ళిపోవడం ద్వారా; నత్రజని స్థాపన → నైట్రేట్లు → ప్రోటీన్లు → కుళ్ళిపోవడం ద్వారా.",
  "q1":"బోర్డుపై (హెక్టారుకు సంవత్సరానికి): కిరణజన్య సంయోగక్రియ {P} t కార్బన్ తీసుకుంటుంది, శ్వాసక్రియ, కుళ్ళిపోవడం {R} t తిరిగి ఇస్తాయి, దహనం {B} t కలుపుతుంది. గాలిలో కార్బన్ ఎంత మారుతుంది, అది ఎంత CO₂?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"గాలికి {n} t కార్బన్ చేరుతుంది = {co2} t CO₂",
  "a1b":"గాలి నుండి {n} t కార్బన్ తగ్గుతుంది = {co2} t CO₂ తొలగుతుంది",
  "q2":"ఇంధనం మండించడం వల్ల {x} t కార్బన్ గాలిలోకి వెళ్తుంది. అది ఎన్ని టన్నుల కార్బన్ డై ఆక్సైడ్?",
  "s2a":"12 t కార్బన్ → 44 t CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t CO₂",
  "q3":"ఒక పప్పుధాన్యపు పంట హెక్టారుకు {f} kg నత్రజనిని స్థాపిస్తుంది. తర్వాతి గోధుమ పంటకు {u} kg కావాలి. ఇంకా ఎంత యూరియా (46 % నత్రజని) కావాలి?",
  "s3a":"ఇంకా కావలసిన నత్రజని = {u} − {f} = {d} kg",
  "a3":"హెక్టారుకు {y} kg యూరియా",
  "q4":"{a} హెక్టార్ల అడవి ప్రతి సంవత్సరం హెక్టారుకు {p} t కార్బన్ తీసుకుని {r} t తిరిగి ఇస్తుంది. మొత్తం అడవి సంవత్సరానికి ఎంత కార్బన్ నిల్వ చేస్తుంది?",
  "s4a":"హెక్టారుకు నిల్వ = {p} − {r} = {d} t",
  "a4":"సంవత్సరానికి {s} t కార్బన్"
 },
 ta:{
  "sw.i_forest":"ஒவ்வோர் ஆண்டும், ஒரு ஹெக்டேர் காட்டில் (100 m × 100 m): தாவரங்கள் {P} t கார்பனை எடுத்துக்கொள்கின்றன (t: டன்), சுவாசமும் அழுகலும் {R} t திருப்பித் தருகின்றன, எரித்தல் {B} t சேர்க்கிறது.","sw.i_farm":"ஒவ்வோர் ஆண்டும், அவரை அல்லது பட்டாணி உள்ள ஒரு ஹெக்டேர் வயலில் (100 m × 100 m): தாவரங்கள் {P} t கார்பனை எடுத்துக்கொள்கின்றன (t: டன்), சுவாசமும் அழுகலும் {R} t திருப்பித் தருகின்றன, எரித்தல் {B} t சேர்க்கிறது.","sw.i_city":"ஒவ்வோர் ஆண்டும், நெரிசலான நகரத்தின் ஒரு ஹெக்டேரில் (100 m × 100 m): தாவரங்கள் {P} t கார்பனை எடுத்துக்கொள்கின்றன (t: டன்), சுவாசமும் அழுகலும் {R} t திருப்பித் தருகின்றன, எரித்தல் {B} t சேர்க்கிறது.","sw.i_ocean":"ஒவ்வோர் ஆண்டும், ஒரு ஹெக்டேர் கடலில் (100 m × 100 m): மிதவை உயிரிகள் (சிறு கடல் தாவரங்கள்) {P} t கார்பனை எடுத்துக்கொள்கின்றன (t: டன்), சுவாசமும் அழுகலும் {R} t திருப்பித் தருகின்றன, எரித்தல் {B} t சேர்க்கிறது.","sw.cyc":"கார்பன் ஒரு <b>சுழற்சியில்</b> சுற்றுகிறது: தாவரங்கள் <b>ஒளிச்சேர்க்கை</b> (சூரிய ஒளியால் உணவு தயாரித்தல்) மூலம் அதைக் காற்றிலிருந்து எடுக்கின்றன; சுவாசம், அழுகல், எரித்தல் அதைத் திருப்பி அனுப்புகின்றன.","sw.bal":"காற்றில் மாற்றம் = {R} + {B} − {P} = <b>0</b>. வெளியே போனது சரியாகத் திரும்ப எடுக்கப்படுகிறது: காற்று சமநிலையில் உள்ளது.","sw.gain":"காற்றில் மாற்றம் = {R} + {B} − {P} = <b>+{n} t</b> கார்பன். காற்றில் கார்பன் கூடுகிறது, அது {co2} t கார்பன் டைஆக்சைடு.","sw.sinkO":"காற்றில் மாற்றம் = {R} + {B} − {P} = <b>−{n} t</b>. இந்த இடம் காற்றிலிருந்து கார்பனை எடுத்துக் கடலில் சேமிக்கிறது: ஒரு <b>கார்பன் உறிஞ்சி</b>, {co2} t கார்பன் டைஆக்சைடை நீக்குகிறது.","sw.sinkL":"காற்றில் மாற்றம் = {R} + {B} − {P} = <b>−{n} t</b>. இந்த இடம் காற்றிலிருந்து கார்பனை எடுத்துத் தாவரங்களிலும் மண்ணிலும் சேமிக்கிறது: ஒரு <b>கார்பன் உறிஞ்சி</b>, {co2} t கார்பன் டைஆக்சைடை நீக்குகிறது.","sw.nOk":"நைட்ரஜன்: பாக்டீரியாக்கள் {nf} kg நைட்ரஜனை <b>நிலைநிறுத்துகின்றன</b> (காற்று நைட்ரஜனைத் தாவர உணவாக மாற்றுகின்றன); தாவரங்களுக்கு {nn} kg தேவை. அது போதும்: <b>உரம் தேவையில்லை</b>.","sw.nNeed":"நைட்ரஜன்: பாக்டீரியாக்கள் {nf} kg நைட்ரஜனை <b>நிலைநிறுத்துகின்றன</b> (காற்று நைட்ரஜனைத் தாவர உணவாக மாற்றுகின்றன); தாவரங்களுக்கு {nn} kg தேவை. {nn} − {nf} = <b>{rest} kg</b> அழுகலிலிருந்தோ உரத்திலிருந்தோ வர வேண்டும் (சுமார் {u} kg யூரியா).","sw.try":"முயன்று பாருங்கள்: எரித்தல் நகர்த்தியை உயர்த்தி, கார்பன் படத்தில் \"காற்றுக்கு கார்பன் சேர்ந்தது\" குறி வளர்வதைப் பாருங்கள்.",
  "t5":"பாஸ்பரஸ் சுழற்சி: இதன் சேமிப்பகம் பாறைகள், காற்று அல்ல. சிதைவுறுதலால் பாஸ்பேட் மண்ணுக்கு வருகிறது; தாவரங்கள் அதை உறிஞ்சுகின்றன, விலங்குகள் தாவரங்களை உண்டு பெறுகின்றன, இறந்தபின் சிதைப்பவைகள் அதை மண்ணுக்குத் திருப்புகின்றன; சில கடலுக்கு அடித்துச் செல்லப்பட்டுப் படிவாகப் படிகின்றன. கார்பன் சுழற்சியைப் போல் இதற்கு உண்மையான வாயு நிலை இல்லை, எனவே பாஸ்பரஸ் நிலத்துக்கு மிக மெதுவாகத் திரும்புகிறது.",
  "t6":"சூழல்மண்டலச் சேவைகள்: ஆரோக்கியமான சூழல்மண்டலங்கள் காற்றையும் நீரையும் தூய்மையாக்குகின்றன, வறட்சி, வெள்ளத்தைக் குறைக்கின்றன, ஊட்டச்சத்துகளைச் சுழற்றுகின்றன, வளமான மண்ணை உருவாக்குகின்றன, வனவிலங்குகளுக்கு வாழிடம் தருகின்றன, பயிர்களில் மகரந்தச் சேர்க்கை செய்கின்றன, கார்பனைச் சேமிக்கின்றன. ராபர்ட் கான்ஸ்டான்சாவும் குழுவும் இவற்றின் மதிப்பை ஆண்டுக்குச் சுமார் 33 டிரில்லியன் அமெரிக்க டாலர் என மதிப்பிட்டனர்; மண் உருவாக்கம் சுமார் 50 %, காலநிலை ஒழுங்குபடுத்தலும் வாழிடமும் தலா சுமார் 6 %.",
  "q5":"இயற்கையின் சேவைகளின் மதிப்பு ஆண்டுக்குச் சுமார் 33 டிரில்லியன் அமெரிக்க டாலர். {svc} இதில் சுமார் {p} %. அதன் மதிப்பு என்ன?",
  "svc.soil":"மண் உருவாக்கம்",
  "svc.clim":"காலநிலை ஒழுங்குபடுத்தல்",
  "svc.hab":"வனவிலங்கு வாழிடம்",
  "s5a":"33 இல் {p} % = {p} ÷ 100 × 33",
  "a5":"ஆண்டுக்குச் சுமார் {v} டிரில்லியன் அமெரிக்க டாலர்",
  "q6":"ஒரு பண்ணை மண்ணில் ஹெக்டேருக்கு {S} kg பயன்படும் பாஸ்பரஸ் உள்ளது. பயிர்கள் ஆண்டுக்கு {r} kg எடுக்கின்றன, பாறைச் சிதைவு {w} kg மட்டுமே திருப்புகிறது. உரம் இல்லாமல் எத்தனை ஆண்டுகளில் தீர்ந்துவிடும்?",
  "s6a":"ஆண்டுதோறும் நிகர இழப்பு = {r} − {w} = {d} kg",
  "a6":"சுமார் {y} ஆண்டுகள்",
  "name":"கார்பன் மற்றும் நைட்ரஜன் சுழற்சிகள்",
  "fsub":"காற்றில் கார்பன் மாற்றம் = R (சுவாசம், சிதைவு) + B (எரிபொருள் எரிதல்) − P (ஒளிச்சேர்க்கை), ஹெக்டேருக்கு ஆண்டுக்கு",
  "idea":"அணுக்கள் மீண்டும் மீண்டும் பயன்படுகின்றன. தாவரங்கள் காற்றிலிருந்து கார்பன் டைஆக்சைடை எடுக்கின்றன; உயிரினங்களும் எரிபொருள் எரிதலும் அதைத் திருப்பித் தருகின்றன. மண்ணிலும் வேர் முடிச்சுகளிலும் உள்ள பாக்டீரியா நைட்ரஜன் வாயுவை நைட்ரேட்டுகளாக மாற்றுகின்றன; அவற்றால் தாவரங்கள் புரதம் உருவாக்குகின்றன; சிதைவு அதைத் திருப்புகிறது.",
  "p.ph":"எடுக்கப்பட்ட கார்பன் (ஒளிச்சேர்க்கை)","p.rs":"திருப்பிய கார்பன் (சுவாசம், சிதைவு)","p.bu":"எரிபொருள் எரிப்பால் கார்பன்","p.nf":"பாக்டீரியா நிலைநிறுத்திய நைட்ரஜன்","p.nn":"தாவரங்கள் எடுத்த நைட்ரஜன்",
  "ex.forest":"🌳 காடு","ex.farm":"🌱 பயறு வகைப் பயிர் வயல் (வேர் முடிச்சுகள்)","ex.city":"🚗 நகரப் போக்குவரத்து, புகைபோக்கிகள்","ex.ocean":"🌊 கடல்",
  "v.net":"காற்றில் சேர்ந்த கார்பன்","v.co2":"கார்பன் டைஆக்சைடாக","v.ret":"ஒவ்வொரு 100 க்கும் திருப்பியது","v.store":"தாவரம், மண்ணில் சேமித்த கார்பன்","v.rest":"இன்னும் தேவையான நைட்ரஜன்","v.urea":"யூரியா உரமாக",
  "c.air":"காற்று: CO₂","c.plants":"தாவரங்கள்","c.dec":"விலங்குகள், சிதைப்பவைகள்","c.fuel":"எரிபொருள், எரிதல்","c.P":"ஒளிச்சேர்க்கை {v} t","c.R":"சுவாசம், சிதைவு {v} t","c.B":"எரிதல் {v} t",
  "c.n2":"காற்றில் N₂","c.nit":"மண்ணில் நைட்ரேட்டுகள்","c.prot":"தாவரப் புரதங்கள்","c.fix":"பாக்டீரியா நிலைநிறுத்தம்","c.decay":"சிதைவு","c.nod":"வேர் முடிச்சுகள்","c.fixed":"நிலைநிறுத்தியது","c.need":"எடுத்தது","c.rest":"இன்னும் தேவை",
  "c.gain":"காற்றுக்கு {n} t கார்பன் சேர்ந்தது","c.sink":"{n} t கார்பன் சேமிப்பு",
  "t1a":"ஒவ்வோர் ஆண்டும் {R} t கார்பன் காற்றில் சேர்கிறது, ஆனால் தாவரங்கள் {P} t மட்டுமே எடுக்கின்றன: காற்றில் {n} t கார்பன் ({co2} t CO₂) கூடுகிறது.",
  "t1b":"தாவரங்கள் {P} t கார்பனை எடுக்கின்றன, {R} t மட்டுமே திரும்புகிறது: இந்த இடம் ஆண்டுக்கு {n} t கார்பனைச் சேமிக்கிறது ({co2} t CO₂ நீக்கப்படுகிறது).",
  "t2":"பாக்டீரியா {f} kg நைட்ரஜனை நிலைநிறுத்துகின்றன, தாவரங்கள் {u} kg எடுக்கின்றன; எனவே {x} kg சிதைவிலிருந்தோ உரத்திலிருந்தோ வர வேண்டும் (சுமார் {urea} kg யூரியா).",
  "t3.forest":"வளரும் காடு கார்பன் சேமிப்பகம்: மரமும் மண்ணும் கார்பனைத் தக்கவைக்கின்றன. கேளுங்கள்: காடு எரிந்தால் அந்தக் கார்பன் என்னவாகும்?",
  "t3.farm":"பயறு வகைத் தாவரங்களின் (கடலை, பட்டாணி, அவரை) வேர் முடிச்சுகளில் உள்ள பாக்டீரியா நைட்ரஜனை நிலைநிறுத்துகின்றன; அதனால் விவசாயிகள் அவற்றை மற்ற பயிர்களுக்கு இடையே பயிரிட்டு குறைந்த உரம் பயன்படுத்துகின்றனர்.",
  "t3.city":"பெட்ரோல், டீசல், நிலக்கரியை எரிப்பதால் பல லட்சம் ஆண்டுகளாகப் புதைந்திருந்த கார்பன் வெளியேறுகிறது; நகரின் சில மரங்களால் அதை முழுவதும் திரும்ப எடுக்க முடியாது.",
  "t3.ocean":"கடல் கார்பன் டைஆக்சைடை எடுக்கிறது: அது கடல் நீரில் கரைகிறது, நுண்ணிய மிதவை உயிரிகள் அதை ஒளிச்சேர்க்கைக்குப் பயன்படுத்துகின்றன.",
  "t4":"அதே அணுக்கள் சுற்றி வருகின்றன: கார்பன் ஒளிச்சேர்க்கை → உணவுச் சங்கிலி → சுவாசம், சிதைவு வழியாக; நைட்ரஜன் நிலைநிறுத்தம் → நைட்ரேட்டுகள் → புரதம் → சிதைவு வழியாக.",
  "q1":"பலகையில் (ஹெக்டேருக்கு ஆண்டுக்கு): ஒளிச்சேர்க்கை {P} t கார்பனை எடுக்கிறது, சுவாசமும் சிதைவும் {R} t திருப்புகின்றன, எரிதல் {B} t சேர்க்கிறது. காற்றில் கார்பன் எவ்வளவு மாறுகிறது, அது எவ்வளவு CO₂?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"காற்றில் {n} t கார்பன் கூடுகிறது = {co2} t CO₂",
  "a1b":"காற்றிலிருந்து {n} t கார்பன் குறைகிறது = {co2} t CO₂ நீக்கம்",
  "q2":"எரிபொருள் எரிப்பதால் {x} t கார்பன் காற்றில் சேர்கிறது. அது எத்தனை டன் கார்பன் டைஆக்சைடு?",
  "s2a":"12 t கார்பன் → 44 t CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t CO₂",
  "q3":"ஒரு பயறு வகைப் பயிர் ஹெக்டேருக்கு {f} kg நைட்ரஜனை நிலைநிறுத்துகிறது. அடுத்த கோதுமைப் பயிருக்கு {u} kg தேவை. இன்னும் எவ்வளவு யூரியா (46 % நைட்ரஜன்) தேவை?",
  "s3a":"இன்னும் தேவையான நைட்ரஜன் = {u} − {f} = {d} kg",
  "a3":"ஹெக்டேருக்கு {y} kg யூரியா",
  "q4":"{a} ஹெக்டேர் காடு ஆண்டுதோறும் ஹெக்டேருக்கு {p} t கார்பனை எடுத்து {r} t திருப்புகிறது. முழுக் காடும் ஆண்டுக்கு எவ்வளவு கார்பனைச் சேமிக்கிறது?",
  "s4a":"ஹெக்டேருக்குச் சேமிப்பு = {p} − {r} = {d} t",
  "a4":"ஆண்டுக்கு {s} t கார்பன்"
 },
 kn:{
  "sw.i_forest":"ಪ್ರತಿ ವರ್ಷ, ಒಂದು ಹೆಕ್ಟೇರ್ ಕಾಡಿನಲ್ಲಿ (100 m × 100 m): ಸಸ್ಯಗಳು {P} t ಇಂಗಾಲವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ (t: ಟನ್), ಉಸಿರಾಟ ಮತ್ತು ಕೊಳೆಯುವಿಕೆ {R} t ಹಿಂದಿರುಗಿಸುತ್ತವೆ, ಸುಡುವಿಕೆ {B} t ಸೇರಿಸುತ್ತದೆ.","sw.i_farm":"ಪ್ರತಿ ವರ್ಷ, ಅವರೆ ಅಥವಾ ಬಟಾಣಿ ಇರುವ ಒಂದು ಹೆಕ್ಟೇರ್ ಹೊಲದಲ್ಲಿ (100 m × 100 m): ಸಸ್ಯಗಳು {P} t ಇಂಗಾಲವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ (t: ಟನ್), ಉಸಿರಾಟ ಮತ್ತು ಕೊಳೆಯುವಿಕೆ {R} t ಹಿಂದಿರುಗಿಸುತ್ತವೆ, ಸುಡುವಿಕೆ {B} t ಸೇರಿಸುತ್ತದೆ.","sw.i_city":"ಪ್ರತಿ ವರ್ಷ, ಜನನಿಬಿಡ ನಗರದ ಒಂದು ಹೆಕ್ಟೇರ್‌ನಲ್ಲಿ (100 m × 100 m): ಸಸ್ಯಗಳು {P} t ಇಂಗಾಲವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ (t: ಟನ್), ಉಸಿರಾಟ ಮತ್ತು ಕೊಳೆಯುವಿಕೆ {R} t ಹಿಂದಿರುಗಿಸುತ್ತವೆ, ಸುಡುವಿಕೆ {B} t ಸೇರಿಸುತ್ತದೆ.","sw.i_ocean":"ಪ್ರತಿ ವರ್ಷ, ಒಂದು ಹೆಕ್ಟೇರ್ ಸಾಗರದಲ್ಲಿ (100 m × 100 m): ಪ್ಲವಕಗಳು (ಸಣ್ಣ ಸಮುದ್ರ ಸಸ್ಯಗಳು) {P} t ಇಂಗಾಲವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ (t: ಟನ್), ಉಸಿರಾಟ ಮತ್ತು ಕೊಳೆಯುವಿಕೆ {R} t ಹಿಂದಿರುಗಿಸುತ್ತವೆ, ಸುಡುವಿಕೆ {B} t ಸೇರಿಸುತ್ತದೆ.","sw.cyc":"ಇಂಗಾಲ ಒಂದು <b>ಚಕ್ರ</b>ದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ: ಸಸ್ಯಗಳು <b>ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ</b>ಯಿಂದ (ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಕೆ) ಅದನ್ನು ಗಾಳಿಯಿಂದ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ; ಉಸಿರಾಟ, ಕೊಳೆಯುವಿಕೆ ಮತ್ತು ಸುಡುವಿಕೆ ಅದನ್ನು ಹಿಂದಿರುಗಿಸುತ್ತವೆ.","sw.bal":"ಗಾಳಿಯಲ್ಲಿ ಬದಲಾವಣೆ = {R} + {B} − {P} = <b>0</b>. ಹೊರಹೋದದ್ದು ಸರಿಯಾಗಿ ಮರಳಿ ತೆಗೆದುಕೊಳ್ಳಲ್ಪಡುತ್ತದೆ: ಗಾಳಿ ಸಮತೋಲನದಲ್ಲಿರುತ್ತದೆ.","sw.gain":"ಗಾಳಿಯಲ್ಲಿ ಬದಲಾವಣೆ = {R} + {B} − {P} = <b>+{n} t</b> ಇಂಗಾಲ. ಗಾಳಿಗೆ ಇಂಗಾಲ ಸೇರುತ್ತದೆ, ಅದು {co2} t ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್.","sw.sinkO":"ಗಾಳಿಯಲ್ಲಿ ಬದಲಾವಣೆ = {R} + {B} − {P} = <b>−{n} t</b>. ಈ ಸ್ಥಳ ಗಾಳಿಯಿಂದ ಇಂಗಾಲ ತೆಗೆದು ಸಮುದ್ರದಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ: ಒಂದು <b>ಇಂಗಾಲ ಹೀರಿಕೆ ತಾಣ</b>, {co2} t ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆಯುತ್ತದೆ.","sw.sinkL":"ಗಾಳಿಯಲ್ಲಿ ಬದಲಾವಣೆ = {R} + {B} − {P} = <b>−{n} t</b>. ಈ ಸ್ಥಳ ಗಾಳಿಯಿಂದ ಇಂಗಾಲ ತೆಗೆದು ಸಸ್ಯಗಳು ಮತ್ತು ಮಣ್ಣಿನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ: ಒಂದು <b>ಇಂಗಾಲ ಹೀರಿಕೆ ತಾಣ</b>, {co2} t ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆಯುತ್ತದೆ.","sw.nOk":"ಸಾರಜನಕ: ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು {nf} kg ಸಾರಜನಕವನ್ನು <b>ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ</b> (ಗಾಳಿಯ ಸಾರಜನಕವನ್ನು ಸಸ್ಯದ ಆಹಾರವಾಗಿ ಬದಲಿಸುತ್ತವೆ); ಸಸ್ಯಗಳಿಗೆ {nn} kg ಬೇಕು. ಅದು ಸಾಕು: <b>ರಸಗೊಬ್ಬರ ಬೇಡ</b>.","sw.nNeed":"ಸಾರಜನಕ: ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು {nf} kg ಸಾರಜನಕವನ್ನು <b>ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ</b> (ಗಾಳಿಯ ಸಾರಜನಕವನ್ನು ಸಸ್ಯದ ಆಹಾರವಾಗಿ ಬದಲಿಸುತ್ತವೆ); ಸಸ್ಯಗಳಿಗೆ {nn} kg ಬೇಕು. {nn} − {nf} = <b>{rest} kg</b> ಕೊಳೆತ ವಸ್ತು ಅಥವಾ ರಸಗೊಬ್ಬರದಿಂದ ಬರಬೇಕು (ಸುಮಾರು {u} kg ಯೂರಿಯಾ).","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸುಡುವಿಕೆಯ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಇಂಗಾಲದ ಚಿತ್ರದಲ್ಲಿ \"ಗಾಳಿಗೆ ಇಂಗಾಲ ಸೇರಿತು\" ಗುರುತು ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "t5":"ರಂಜಕ ಚಕ್ರ: ಇದರ ಸಂಗ್ರಹ ಬಂಡೆಗಳು, ಗಾಳಿಯಲ್ಲ. ಶಿಥಿಲೀಕರಣದಿಂದ ಫಾಸ್ಫೇಟ್ ಮಣ್ಣಿಗೆ ಬರುತ್ತದೆ; ಸಸ್ಯಗಳು ಅದನ್ನು ಹೀರುತ್ತವೆ, ಪ್ರಾಣಿಗಳು ಸಸ್ಯ ತಿಂದು ಪಡೆಯುತ್ತವೆ, ಸತ್ತಾಗ ವಿಘಟಕಗಳು ಅದನ್ನು ಮಣ್ಣಿಗೆ ಮರಳಿಸುತ್ತವೆ; ಸ್ವಲ್ಪ ಸಮುದ್ರಕ್ಕೆ ಕೊಚ್ಚಿಹೋಗಿ ಕೆಸರಾಗಿ ತಳ ಸೇರುತ್ತದೆ. ಕಾರ್ಬನ್ ಚಕ್ರದಂತೆ ಇದಕ್ಕೆ ನಿಜವಾದ ಅನಿಲ ಹಂತವಿಲ್ಲ, ಆದ್ದರಿಂದ ರಂಜಕ ನೆಲಕ್ಕೆ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಮರಳುತ್ತದೆ.",
  "t6":"ಪರಿಸರ ವ್ಯವಸ್ಥೆಯ ಸೇವೆಗಳು: ಆರೋಗ್ಯಕರ ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳು ಗಾಳಿ, ನೀರನ್ನು ಶುದ್ಧೀಕರಿಸುತ್ತವೆ, ಬರ, ಪ್ರವಾಹ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ, ಪೋಷಕಾಂಶ ಚಕ್ರೀಕರಿಸುತ್ತವೆ, ಫಲವತ್ತಾದ ಮಣ್ಣು ಮಾಡುತ್ತವೆ, ವನ್ಯಜೀವಿಗಳಿಗೆ ಆವಾಸ ನೀಡುತ್ತವೆ, ಬೆಳೆಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತವೆ, ಕಾರ್ಬನ್ ಸಂಗ್ರಹಿಸುತ್ತವೆ. ರಾಬರ್ಟ್ ಕಾನ್‌ಸ್ಟಾಂಜಾ ಮತ್ತು ಸಹೋದ್ಯೋಗಿಗಳು ಇವುಗಳ ಮೌಲ್ಯವನ್ನು ವರ್ಷಕ್ಕೆ ಸುಮಾರು 33 ಟ್ರಿಲಿಯನ್ ಅಮೆರಿಕನ್ ಡಾಲರ್ ಎಂದು ಅಂದಾಜಿಸಿದರು; ಮಣ್ಣು ರಚನೆ ಸುಮಾರು 50 %, ಹವಾಮಾನ ನಿಯಂತ್ರಣ ಮತ್ತು ಆವಾಸ ತಲಾ ಸುಮಾರು 6 %.",
  "q5":"ಪ್ರಕೃತಿಯ ಸೇವೆಗಳ ಮೌಲ್ಯ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 33 ಟ್ರಿಲಿಯನ್ ಅಮೆರಿಕನ್ ಡಾಲರ್. {svc} ಇದರ ಸುಮಾರು {p} %. ಅದರ ಮೌಲ್ಯ ಎಷ್ಟು?",
  "svc.soil":"ಮಣ್ಣು ರಚನೆ",
  "svc.clim":"ಹವಾಮಾನ ನಿಯಂತ್ರಣ",
  "svc.hab":"ವನ್ಯಜೀವಿ ಆವಾಸ",
  "s5a":"33 ರ {p} % = {p} ÷ 100 × 33",
  "a5":"ವರ್ಷಕ್ಕೆ ಸುಮಾರು {v} ಟ್ರಿಲಿಯನ್ ಅಮೆರಿಕನ್ ಡಾಲರ್",
  "q6":"ಒಂದು ಹೊಲದ ಮಣ್ಣಿನಲ್ಲಿ ಹೆಕ್ಟೇರ್‌ಗೆ {S} kg ಬಳಸಬಹುದಾದ ರಂಜಕವಿದೆ. ಬೆಳೆಗಳು ವರ್ಷಕ್ಕೆ {r} kg ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಬಂಡೆ ಶಿಥಿಲೀಕರಣ {w} kg ಮಾತ್ರ ಮರಳಿಸುತ್ತದೆ. ಗೊಬ್ಬರವಿಲ್ಲದೆ ಎಷ್ಟು ವರ್ಷಗಳಲ್ಲಿ ಅದು ಮುಗಿಯುತ್ತದೆ?",
  "s6a":"ಪ್ರತಿ ವರ್ಷ ನಿವ್ವಳ ನಷ್ಟ = {r} − {w} = {d} kg",
  "a6":"ಸುಮಾರು {y} ವರ್ಷಗಳು",
  "name":"ಇಂಗಾಲ ಮತ್ತು ಸಾರಜನಕ ಚಕ್ರಗಳು",
  "fsub":"ಗಾಳಿಯಲ್ಲಿ ಇಂಗಾಲದ ಬದಲಾವಣೆ = R (ಉಸಿರಾಟ, ಕೊಳೆಯುವಿಕೆ) + B (ಇಂಧನ ದಹನ) − P (ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ), ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ವರ್ಷಕ್ಕೆ",
  "idea":"ಪರಮಾಣುಗಳು ಮತ್ತೆ ಮತ್ತೆ ಬಳಕೆಯಾಗುತ್ತವೆ. ಸಸ್ಯಗಳು ಗಾಳಿಯಿಂದ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ; ಜೀವಿಗಳು ಮತ್ತು ಇಂಧನ ದಹನ ಅದನ್ನು ಮರಳಿಸುತ್ತವೆ. ಮಣ್ಣು ಮತ್ತು ಬೇರು ಗಂಟುಗಳ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಾರಜನಕ ಅನಿಲವನ್ನು ನೈಟ್ರೇಟ್‌ಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ; ಅವುಗಳಿಂದ ಸಸ್ಯಗಳು ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತವೆ; ಕೊಳೆಯುವಿಕೆ ಅದನ್ನು ಮರಳಿಸುತ್ತದೆ.",
  "p.ph":"ತೆಗೆದುಕೊಂಡ ಇಂಗಾಲ (ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ)","p.rs":"ಮರಳಿಸಿದ ಇಂಗಾಲ (ಉಸಿರಾಟ, ಕೊಳೆಯುವಿಕೆ)","p.bu":"ಇಂಧನ ದಹನದಿಂದ ಇಂಗಾಲ","p.nf":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸ್ಥಿರೀಕರಿಸಿದ ಸಾರಜನಕ","p.nn":"ಸಸ್ಯಗಳು ತೆಗೆದುಕೊಂಡ ಸಾರಜನಕ",
  "ex.forest":"🌳 ಕಾಡು","ex.farm":"🌱 ದ್ವಿದಳ ಸಸ್ಯಗಳ ಹೊಲ (ಬೇರು ಗಂಟುಗಳು)","ex.city":"🚗 ನಗರದ ವಾಹನ ಸಂಚಾರ, ಹೊಗೆಕೊಳವೆಗಳು","ex.ocean":"🌊 ಸಾಗರ",
  "v.net":"ಗಾಳಿಗೆ ಸೇರಿದ ಇಂಗಾಲ","v.co2":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಆಗಿ","v.ret":"ಪ್ರತಿ 100 ಕ್ಕೆ ಮರಳಿಸಿದ್ದು","v.store":"ಸಸ್ಯ, ಮಣ್ಣಿನಲ್ಲಿ ಉಳಿದ ಇಂಗಾಲ","v.rest":"ಇನ್ನೂ ಬೇಕಾದ ಸಾರಜನಕ","v.urea":"ಯೂರಿಯಾ ಗೊಬ್ಬರವಾಗಿ",
  "c.air":"ಗಾಳಿ: CO₂","c.plants":"ಸಸ್ಯಗಳು","c.dec":"ಪ್ರಾಣಿಗಳು, ವಿಘಟಕಗಳು","c.fuel":"ಇಂಧನ, ದಹನ","c.P":"ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ {v} t","c.R":"ಉಸಿರಾಟ, ಕೊಳೆಯುವಿಕೆ {v} t","c.B":"ದಹನ {v} t",
  "c.n2":"ಗಾಳಿಯಲ್ಲಿ N₂","c.nit":"ಮಣ್ಣಿನಲ್ಲಿ ನೈಟ್ರೇಟ್","c.prot":"ಸಸ್ಯ ಪ್ರೋಟೀನ್","c.fix":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸ್ಥಿರೀಕರಣ","c.decay":"ಕೊಳೆಯುವಿಕೆ","c.nod":"ಬೇರು ಗಂಟುಗಳು","c.fixed":"ಸ್ಥಿರೀಕರಿಸಿದ್ದು","c.need":"ತೆಗೆದುಕೊಂಡದ್ದು","c.rest":"ಇನ್ನೂ ಬೇಕು",
  "c.gain":"ಗಾಳಿಗೆ {n} t ಇಂಗಾಲ ಸೇರಿತು","c.sink":"{n} t ಇಂಗಾಲ ಸಂಗ್ರಹ",
  "t1a":"ಪ್ರತಿ ವರ್ಷ {R} t ಇಂಗಾಲ ಗಾಳಿಗೆ ಹೋಗುತ್ತದೆ, ಆದರೆ ಸಸ್ಯಗಳು {P} t ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ: ಗಾಳಿಯಲ್ಲಿ {n} t ಇಂಗಾಲ ({co2} t CO₂) ಹೆಚ್ಚುತ್ತದೆ.",
  "t1b":"ಸಸ್ಯಗಳು {P} t ಇಂಗಾಲ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, {R} t ಮಾತ್ರ ಮರಳುತ್ತದೆ: ಈ ಜಾಗ ವರ್ಷಕ್ಕೆ {n} t ಇಂಗಾಲ ಸಂಗ್ರಹಿಸುತ್ತದೆ ({co2} t CO₂ ತೆಗೆಯಲ್ಪಡುತ್ತದೆ).",
  "t2":"ಬ್ಯಾಕ್ಟೀರಿಯಾ {f} kg ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ, ಸಸ್ಯಗಳು {u} kg ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ; ಆದ್ದರಿಂದ {x} kg ಕೊಳೆಯುವಿಕೆ ಅಥವಾ ಗೊಬ್ಬರದಿಂದ ಬರಬೇಕು (ಸುಮಾರು {urea} kg ಯೂರಿಯಾ).",
  "t3.forest":"ಬೆಳೆಯುತ್ತಿರುವ ಕಾಡು ಇಂಗಾಲದ ಸಂಗ್ರಹಾಗಾರ: ಮರ ಮತ್ತು ಮಣ್ಣು ಇಂಗಾಲ ಹಿಡಿದಿಡುತ್ತವೆ. ಕೇಳಿ: ಕಾಡು ಸುಟ್ಟರೆ ಆ ಇಂಗಾಲ ಏನಾಗುತ್ತದೆ?",
  "t3.farm":"ದ್ವಿದಳ ಸಸ್ಯಗಳ (ಕಡಲೆ, ಬಟಾಣಿ, ಅವರೆ) ಬೇರು ಗಂಟುಗಳ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ರೈತರು ಅವನ್ನು ಬೇರೆ ಬೆಳೆಗಳ ನಡುವೆ ಬೆಳೆದು ಕಡಿಮೆ ಗೊಬ್ಬರ ಬಳಸುತ್ತಾರೆ.",
  "t3.city":"ಪೆಟ್ರೋಲ್, ಡೀಸೆಲ್, ಕಲ್ಲಿದ್ದಲು ಸುಟ್ಟಾಗ ಲಕ್ಷಾಂತರ ವರ್ಷಗಳಿಂದ ಹೂತಿದ್ದ ಇಂಗಾಲ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ; ನಗರದ ಕೆಲವೇ ಮರಗಳು ಅದನ್ನೆಲ್ಲಾ ಮರಳಿ ತೆಗೆದುಕೊಳ್ಳಲಾರವು.",
  "t3.ocean":"ಸಾಗರ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಅದು ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಸೂಕ್ಷ್ಮ ಪ್ಲವಕಗಳು ಅದನ್ನು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಗೆ ಬಳಸುತ್ತವೆ.",
  "t4":"ಅದೇ ಪರಮಾಣುಗಳು ಸುತ್ತುತ್ತವೆ: ಇಂಗಾಲ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ → ಆಹಾರ ಸರಪಳಿ → ಉಸಿರಾಟ, ಕೊಳೆಯುವಿಕೆ ಮೂಲಕ; ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣ → ನೈಟ್ರೇಟ್ → ಪ್ರೋಟೀನ್ → ಕೊಳೆಯುವಿಕೆ ಮೂಲಕ.",
  "q1":"ಫಲಕದಲ್ಲಿ (ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ವರ್ಷಕ್ಕೆ): ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ {P} t ಇಂಗಾಲ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಉಸಿರಾಟ ಮತ್ತು ಕೊಳೆಯುವಿಕೆ {R} t ಮರಳಿಸುತ್ತವೆ, ದಹನ {B} t ಸೇರಿಸುತ್ತದೆ. ಗಾಳಿಯಲ್ಲಿ ಇಂಗಾಲ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ, ಅದು ಎಷ್ಟು CO₂?",
  "s1a":"ΔC = R + B − P = {R} + {B} − {P} = {n} t",
  "a1a":"ಗಾಳಿಗೆ {n} t ಇಂಗಾಲ ಸೇರುತ್ತದೆ = {co2} t CO₂",
  "a1b":"ಗಾಳಿಯಿಂದ {n} t ಇಂಗಾಲ ಕಡಿಮೆಯಾಗುತ್ತದೆ = {co2} t CO₂ ತೆಗೆಯಲ್ಪಡುತ್ತದೆ",
  "q2":"ಇಂಧನ ಸುಡುವುದರಿಂದ {x} t ಇಂಗಾಲ ಗಾಳಿಗೆ ಸೇರುತ್ತದೆ. ಅದು ಎಷ್ಟು ಟನ್ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್?",
  "s2a":"12 t ಇಂಗಾಲ → 44 t CO₂ (C + O₂ → CO₂)",
  "a2":"{y} t CO₂",
  "q3":"ಒಂದು ದ್ವಿದಳ ಬೆಳೆ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ {f} kg ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತದೆ. ಮುಂದಿನ ಗೋಧಿ ಬೆಳೆಗೆ {u} kg ಬೇಕು. ಇನ್ನೂ ಎಷ್ಟು ಯೂರಿಯಾ (46 % ಸಾರಜನಕ) ಬೇಕು?",
  "s3a":"ಇನ್ನೂ ಬೇಕಾದ ಸಾರಜನಕ = {u} − {f} = {d} kg",
  "a3":"ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ {y} kg ಯೂರಿಯಾ",
  "q4":"{a} ಹೆಕ್ಟೇರ್ ಕಾಡು ಪ್ರತಿ ವರ್ಷ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ {p} t ಇಂಗಾಲ ತೆಗೆದುಕೊಂಡು {r} t ಮರಳಿಸುತ್ತದೆ. ಇಡೀ ಕಾಡು ವರ್ಷಕ್ಕೆ ಎಷ್ಟು ಇಂಗಾಲ ಸಂಗ್ರಹಿಸುತ್ತದೆ?",
  "s4a":"ಪ್ರತಿ ಹೆಕ್ಟೇರ್ ಸಂಗ್ರಹ = {p} − {r} = {d} t",
  "a4":"ವರ್ಷಕ್ಕೆ {s} t ಇಂಗಾಲ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["carbon cycle","nitrogen cycle","nitrogen fixation","fixes nitrogen","fix nitrogen","rhizobium","root nodule","nitrate","denitrif","decomposer","fossil fuel","carbon sink"],
    ex:{forest:["forest","trees","woodland","jungle"],farm:["legume","nodule","pulses","gram crop","urea"],city:["city","traffic","exhaust","emission","chimney","burning fuel"],ocean:["ocean","plankton","dissolv","seawater","sea water"]},
    param:{ph:["photosynthesis"],bu:["burning"],nf:["fixation"]},
    tonne:["tonne","ton"],gP:["photosynthes","take in","takes in","absorb","dissolv"],gR:["respiration","decay","give back","gives back","breath"],gB:["burn","fuel","traffic","vehicle","exhaust","emission","adds"],gF:["fix","nodule","lightning","rhizobium","bacteria"],gU:["need","take up","takes up","uptake","crop"],cyc:["carbon cycle","nitrogen cycle"]},
  es:{law:["ciclo del carbono","ciclo del nitrógeno","ciclo del nitrogeno","fijación del nitrógeno","fijan nitrógeno","rhizobium","nódulo","nitrato","descomponedor","combustible fósil","combustibles fósiles","sumidero de carbono"],
    ex:{forest:["bosque","árboles","selva"],farm:["leguminosa","granja","legumbre","abono","urea"],city:["ciudad","tráfico","escape","emisiones","chimenea"],ocean:["océano","plancton","disuelv","agua de mar"]},
    tonne:["tonelada"],gP:["fotosíntesis","absorbe","toman","disuelv"],gR:["respiración","descompos","devuelve"],gB:["quema","combustible","tráfico","añade"],gF:["fija","nódulo","bacteria","rayo"],gU:["necesita","absorbe","cultivo"],cyc:["ciclo del carbono","ciclo del nitrógeno","ciclo del nitrogeno"]},
  hi:{law:["कार्बन चक्र","नाइट्रोजन चक्र","नाइट्रोजन स्थिरीकरण","मूल ग्रंथिका","राइजोबियम","नाइट्रेट","अपघटक","जीवाश्म ईंधन"],
    ex:{forest:["जंगल","वनों","वन में","पेड़ों"],farm:["फलीदार","दलहन","खेत","यूरिया","उर्वरक"],city:["शहर","यातायात","धुआँ","चिमनी","वाहन"],ocean:["महासागर","समुद्र","प्लवक"]},
    tonne:["टन"],gP:["प्रकाश संश्लेषण","लेते","सोख"],gR:["श्वसन","अपघटन","सड़","लौटा"],gB:["जल","ईंधन","दहन","यातायात"],gF:["स्थिर","ग्रंथिका","जीवाणु"],gU:["चाहिए","फसल","लेती","लेते"],cyc:["कार्बन चक्र","नाइट्रोजन चक्र"]},
  te:{law:["కార్బన్ చక్రం","నత్రజని చక్రం","నత్రజని స్థాపన","వేరు బుడిపె","రైజోబియం","నైట్రేట్","విచ్ఛిన్నకారు","శిలాజ ఇంధన"],
    ex:{forest:["అడవి","చెట్లు","అరణ్య"],farm:["పప్పుధాన్య","లెగ్యూమ్","పొలం","యూరియా","ఎరువు"],city:["నగర","వాహనాల","రద్దీ","పొగ"],ocean:["సముద్ర","ప్లవక"]},
    tonne:["టన్ను","టన్నుల"],gP:["కిరణజన్య","తీసుకుం","శోషి"],gR:["శ్వాసక్రియ","కుళ్ళ","తిరిగి ఇస్త"],gB:["మండ","ఇంధన","దహన","వాహన"],gF:["స్థాపి","బుడిపె","బ్యాక్టీరియా"],gU:["కావాలి","పంట","తీసుకుం"],cyc:["కార్బన్ చక్ర","నత్రజని చక్ర"]},
  ta:{law:["கார்பன் சுழற்சி","நைட்ரஜன் சுழற்சி","நைட்ரஜன் நிலைநிறுத்த","வேர் முடிச்சு","ரைசோபியம்","நைட்ரேட்","சிதைப்பவை","புதைபடிவ எரிபொருள்"],
    ex:{forest:["காடு","காட்டில்","மரங்கள்"],farm:["பயறு வகை","பருப்பு வகை","வயல்","யூரியா","உரம்"],city:["நகர","போக்குவரத்து","புகை"],ocean:["கடல்","மிதவை உயிரி"]},
    tonne:["டன்"],gP:["ஒளிச்சேர்க்கை","எடுத்துக்கொள்","உறிஞ்சு"],gR:["சுவாச","சிதைவு","திருப்பி"],gB:["எரி","எரிபொருள்","போக்குவரத்து"],gF:["நிலைநிறுத்","முடிச்சு","பாக்டீரியா"],gU:["தேவை","பயிர்","எடுக்கின்ற"],cyc:["கார்பன் சுழற்சி","நைட்ரஜன் சுழற்சி"]},
  kn:{law:["ಇಂಗಾಲದ ಚಕ್ರ","ಇಂಗಾಲ ಚಕ್ರ","ಸಾರಜನಕ ಚಕ್ರ","ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣ","ಬೇರು ಗಂಟು","ರೈಜೋಬಿಯಂ","ನೈಟ್ರೇಟ್","ವಿಘಟಕ","ಪಳೆಯುಳಿಕೆ ಇಂಧನ"],
    ex:{forest:["ಕಾಡು","ಅರಣ್ಯ","ಮರಗಳು"],farm:["ದ್ವಿದಳ","ಹೊಲ","ಯೂರಿಯಾ","ಗೊಬ್ಬರ"],city:["ನಗರ","ವಾಹನ","ಸಂಚಾರ","ಹೊಗೆ"],ocean:["ಸಾಗರ","ಸಮುದ್ರ","ಪ್ಲವಕ"]},
    tonne:["ಟನ್"],gP:["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","ತೆಗೆದುಕೊ","ಹೀರಿ"],gR:["ಉಸಿರಾಟ","ಕೊಳೆ","ಮರಳಿಸು"],gB:["ಸುಡು","ಇಂಧನ","ದಹನ","ವಾಹನ"],gF:["ಸ್ಥಿರೀಕರ","ಗಂಟು","ಬ್ಯಾಕ್ಟೀರಿಯಾ"],gU:["ಬೇಕು","ಬೆಳೆಗೆ","ಬೆಳೆ"],cyc:["ಇಂಗಾಲದ ಚಕ್ರ","ಇಂಗಾಲ ಚಕ್ರ","ಸಾರಜನಕ ಚಕ್ರ"]}
}
});
})(window.TB);
