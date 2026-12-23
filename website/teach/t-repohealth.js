// Reproductive Health (population stabilisation, birth-control categories, STI prevention, ART) — STEM Arcade Teacher Board topic. NCERT class 12
// level, neutral general education: charts and tables only, no images of bodies or devices; "consult a doctor". Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='repohealth', tx=TB.tr(ID);
const EXS=['census','methods','sti','ivf'];
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const exId=ex=>EXS.includes(ex&&ex.id)?ex.id:'census';
const CEN=[[1951,361],[1961,439],[1971,548],[1981,683],[1991,846],[2001,1029],[2011,1211]]; // India's census, million
const STI=[[0,'b'],[1,'b'],[2,'b'],[3,'v'],[4,'v'],[5,'v'],[6,'v'],[7,'p']];             // infection → bacterium / virus / protozoan
const IT=[[0,3],[1,1],[2,2],[3,5],[4,5],[5,0],[6,4],[7,0],[8,1]];                         // q3: item → method category
// text wrapped to at most n lines inside width w
function wrap(c,s,x,y,w,lh,n){ const words=String(s).split(' '); let line='', k=0;
  for(let i=0;i<words.length;i++){ const t2=line?line+' '+words[i]:words[i];
    if(c.measureText(t2).width>w&&line){ if(k===n-1){ c.fillText(line+' …',x,y+k*lh,w); return; } c.fillText(line,x,y+k*lh,w); k++; line=words[i]; } else line=t2; }
  if(line) c.fillText(line,x,y+k*lh,w); }
TB.topic({
id:ID, subj:'bio', ord:75, short:'r = (b − d) ÷ 1000',
hint:[],
// reproductive-health words beat population growth (logistic curves), disease and immunity
route:[{kw:'rh',s:16}],
formula:'r = (b − d) ÷ 1000;  P = P₀ (1 + r)ᵗ',
params:{ P0:{l:'p.P0',min:100,max:2000,step:10}, b:{l:'p.b',min:5,max:45,step:1}, d:{l:'p.d',min:3,max:30,step:1}, t:{l:'p.t',min:0,max:50,step:1} },
examples:[
  {id:'census',set:{P0:1210,b:22,d:7,t:20}},
  {id:'methods',set:{P0:1210,b:16,d:7,t:20}},
  {id:'sti',set:{P0:1400,b:19,d:7,t:10}},
  {id:'ivf',set:{P0:1400,b:14,d:8,t:30}}
],
calc(p){ const P0=N(p.P0,1210,1,1e5), b=N(p.b,20,0,100), d=N(p.d,7,0,100), t=N(p.t,20,0,500), r=(b-d)/1000, P=P0*Math.pow(1+r,t), dt=r>0?Math.log(2)/Math.log(1+r):Infinity;
  return {P0,b,d,t,r,P,dt,add:P0*r}; },
vals(p,r,ex){ return [[tx('p.b'),fmt(r.b)],[tx('p.d'),fmt(r.d)],[tx('v.r'),fmt(r.r*100,2)+' %'],[tx('v.add'),fmt(r.add,1)],[tx('v.P'),fmt(r.P,0)],
  [tx('v.dt'),r.r>0?fmt(r.dt,0):tx('c.nodbl')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], b=fmt(r.b), d=fmt(r.d), P0=fmt(r.P0), R=fmt(r.r*100,2), t=fmt(r.t), P=fmt(r.P,0), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('set_'+exId(ex),{P0})+' '+S('rates',{b,d}));
  out.push(S('idea'));
  out.push(r.b===r.d?S('g0',{b,d}):r.b>r.d?S('gPos',{b,d,x:fmt(r.b-r.d),R}):S('gNeg',{b,d,x:fmt(r.d-r.b),s:fmt(-r.r*100,2)}));
  out.push(r.t===0?S('t0',{P0}):S(r.r>=0?'aftG':'aftS',{t,R,s:fmt(-r.r*100,2),P})+(r.r>0?' '+S('dbl',{dt:fmt(r.dt,0)}):''));
  out.push(S('doctor'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2'),tx('g1t3')]); },
_talkG1(p,r,ex){ const id=exId(ex), o={b:fmt(r.b),d:fmt(r.d),r:fmt(r.r*100,2),P0:fmt(r.P0),P:fmt(r.P,0),t:fmt(r.t),dt:fmt(r.dt,0)};
  return [tx(r.r>0?'t1':'t1.z',o),tx('t2'),tx('t3.'+id),tx('t4',{d:fmt(r.d)}),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), T=fin?99:t%8, gr=fin?1:clamp(T/3,0,1);
  const BG={census:['#e3f2fd','#bbdefb'],methods:['#e8f5e9','#c8e6c9'],sti:['#fff3e0','#ffe0b2'],ivf:['#f3e5f5','#e1bee7']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),290,26,'#1e2240',15);
  c.fillStyle=THEME.panel; rr(c,12,48,556,484,14); c.fill();
  const txt=(s,x,y,col,f,al,mw)=>{ c.fillStyle=col; c.font=f+' '+CF; c.textAlign=al||'left'; c.textBaseline='middle'; c.fillText(s,x,y,mw||500); };
  if(id==='census'){ // census bar chart (real figures)
    label(c,tx('c.cen'),290,72,THEME.gold,13);
    const x0=60, y0=440, bw=56, mx=1500;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0-10,y0); c.lineTo(540,y0); c.stroke();
    CEN.forEach(([yr,v],i)=>{ const x=x0+i*68, h=300*v/mx*gr; c.fillStyle=i===CEN.length-1?THEME.gold:'#64b5f6'; rr(c,x,y0-h,bw,Math.max(2,h),6); c.fill();
      txt(String(v),x+bw/2,y0-300*v/mx-12,THEME.ink,'800 12px','center',66); txt(String(yr),x+bw/2,y0+16,THEME.muted,'700 11px','center',66); });
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; wrap(c,tx('c.cnote'),30,478,520,18,3); }
  else if(id==='methods'){ // classification table of method categories (text only)
    label(c,tx('c.mt'),290,72,THEME.gold,13);
    const cx=[24,168,330], cw=[138,156,226], y0=96, rh=58;
    ['m.h1','m.h2','m.h3'].forEach((k,i)=>txt(tx(k),cx[i],y0,THEME.gold,'800 12px','left',cw[i]));
    const hi=fin?-1:Math.floor(T/1.2)%6;
    for(let i=0;i<6;i++){ const y=y0+16+i*rh; c.fillStyle=i===hi?'rgba(255,201,77,0.22)':i%2?'rgba(128,128,128,0.12)':'rgba(128,128,128,0.22)'; rr(c,20,y,536,rh-4,8); c.fill();
      c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.font='800 12px '+CF; wrap(c,tx('m.c'+i),cx[0],y+16,cw[0],16,2);
      c.font='600 11px '+CF; wrap(c,tx('m.e'+i),cx[1],y+14,cw[1],15,3); c.fillStyle=THEME.muted; wrap(c,tx('m.w'+i),cx[2],y+14,cw[2],15,3); }
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; wrap(c,tx('m.note'),28,y0+16+6*rh+18,520,17,2); }
  else if(id==='sti'){ // common STIs by cause, and prevention facts
    label(c,tx('c.st'),290,72,THEME.gold,13);
    const col={b:'#64b5f6',v:'#ef9a9a',p:'#a5d6a7'};
    STI.forEach(([k,ty],i)=>{ const x=24+(i%2)*268, y=100+Math.floor(i/2)*34; c.fillStyle=col[ty]; rr(c,x,y,256,28,7); c.fill();
      txt(tx('s.n'+k),x+10,y+14,'#10233f','800 12px','left',160); txt(tx('s.'+ty),x+246,y+14,'#10233f','700 11px','right',90); });
    c.fillStyle='rgba(128,128,128,0.18)'; rr(c,24,246,532,230,10); c.fill();
    txt(tx('s.ph'),36,264,THEME.gold,'800 13px','left',500);
    for(let i=0;i<5;i++){ const y=292+i*34, on=!fin&&Math.floor(T/1.4)%5===i; txt('✔',38,y,on?THEME.gold:THEME.good,'900 13px'); c.fillStyle=on?THEME.gold:THEME.ink; c.font=(on?'800':'600')+' 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; wrap(c,tx('s.p'+i),58,y,490,15,2); }
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; wrap(c,tx('s.cure'),28,494,524,15,2); }
  else { // assisted reproductive technologies and the legal ban on sex determination
    label(c,tx('c.art'),290,72,THEME.gold,13);
    for(let i=0;i<5;i++){ const y=96+i*58, on=!fin&&Math.floor(T/1.5)%5===i; c.fillStyle=on?'rgba(255,201,77,0.22)':'rgba(128,128,128,0.16)'; rr(c,20,y,536,52,8); c.fill();
      txt(tx('a.n'+i),32,y+16,on?THEME.gold:THEME.ink,'800 12px','left',500); c.fillStyle=THEME.muted; c.font='600 11px '+CF; c.textAlign='left'; c.textBaseline='middle'; wrap(c,tx('a.w'+i),32,y+34,510,14,1); }
    c.fillStyle='rgba(239,83,80,0.22)'; rr(c,20,392,536,96,10); c.fill(); c.strokeStyle='#ef5350'; c.lineWidth=2; rr(c,20,392,536,96,10); c.stroke();
    txt('⚖ '+tx('a.bh'),32,410,'#ef5350','800 13px','left',510); c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; wrap(c,tx('a.ban'),32,434,510,17,3);
    txt(tx('a.note'),32,510,THEME.muted,'700 11px','left',510); }
  // ---- right: population P(t) with this birth and death rate, against zero growth
  c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill();
  label(c,tx('c.pop'),764,72,THEME.gold,13);
  const gx0=630, gx1=930, gy0=110, gy1=330, tm=Math.max(10,r.t), Pm=Math.max(r.P0,r.P)*1.15;
  const X=s=>gx0+(gx1-gx0)*s/tm, Y=v=>gy1-(gy1-gy0)*v/Pm;
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.moveTo(gx0,gy1-(gy1-gy0)*i/4); c.lineTo(gx1,gy1-(gy1-gy0)*i/4); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0-10); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(gx0,Y(r.P0)); c.lineTo(gx1,Y(r.P0)); c.stroke(); c.setLineDash([]);
  const te=r.t*gr; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const s=te*i/60, v=r.P0*Math.pow(1+r.r,s); i?c.lineTo(X(s),Y(v)):c.moveTo(X(s),Y(v)); } c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(te),Y(r.P0*Math.pow(1+r.r,te)),6,0,7); c.fill();
  txt('0',gx0,gy1+14,THEME.muted,'700 11px','center'); txt(fmt(tm),gx1,gy1+14,THEME.muted,'700 11px','center'); txt(tx('c.yrs'),(gx0+gx1)/2,gy1+14,THEME.muted,'700 11px','center',180);
  txt(fmt(r.P0),gx0-6,Y(r.P0),THEME.good,'800 11px','right',50);
  txt(tx('c.stable'),gx1,Y(r.P0)+(r.r>=0?14:-14),THEME.good,'700 11px','right',220);
  readout(c,[tx('c.r',{b:fmt(r.b),d:fmt(r.d),r:fmt(r.r*100,2)}),tx('c.P',{t:fmt(r.t),P:fmt(r.P,0)}),r.r>0?tx('c.dt',{dt:fmt(r.dt,0)}):tx('c.nodbl')],596,370);
  txt(tx('c.unit'),764,470,THEME.muted,'700 11px','center',350);
  txt(tx('c.note'),764,500,THEME.muted,'700 11px','center',350);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat([{q:tx('g1q'),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a')}]); },
_probG1(p,r,ex){
  const cur={from:true,q:tx('q1',{P0:fmt(r.P0),b:fmt(r.b),d:fmt(r.d),t:fmt(r.t)}),steps:['r = ('+fmt(r.b)+' − '+fmt(r.d)+') ÷ 1000 = '+fmt(r.r,4)+' = '+fmt(r.r*100,2)+' %','P = '+fmt(r.P0)+' × (1 + '+fmt(r.r,4)+')^'+fmt(r.t)+' ≈ '+fmt(r.P,0)],ans:tx('a1',{r:fmt(r.r*100,2),P:fmt(r.P,0)})};
  const b2=pick([20,24,28,35]), d2=pick([6,8,10]), r2=(b2-d2)/10;
  const q2={q:tx('q2',{b:b2,d:d2}),steps:['r = ('+b2+' − '+d2+') ÷ 1000 = '+fmt(r2,2)+' %','70 ÷ '+fmt(r2,2)+' ≈ '+fmt(70/r2,0)],ans:tx('a2',{r:fmt(r2,2),dt:fmt(70/r2,0)})};
  const [k3,c3]=IT[pick([0,1,2,3,4,5,6,7,8])];
  const q3={q:tx('q3',{it:tx('it.'+k3)}),steps:[tx('s3a',{w:tx('m.w'+c3)}),tx('s3b',{c:tx('m.c'+c3)})],ans:tx('m.c'+c3)};
  const P4=pick([500,800,1000,1400]), b4=pick([15,18,20]), d4=pick([6,7,8]), add=P4*(b4-d4)/1000;
  const q4={q:tx('q4',{P:P4,b:b4,d:d4}),steps:[P4+' × ('+b4+' − '+d4+') ÷ 1000 = '+fmt(add,1),tx('s4b',{d:d4})],ans:tx('a4',{x:fmt(add,1),d:d4})};
  const k5=pick([0,1,2,3,4,5]);
  const q5={q:tx('q5',{w:tx('aw.'+k5)}),steps:[tx('s5a'),tx('sw.'+k5)],ans:tx('an.'+k5)};
  const k6=pick([0,1,2,3]);
  const q6={q:tx('q6.'+k6),steps:[tx('s6a'),tx('s6.'+k6)],ans:tx('a6.'+k6)};
  return [cur,q2,q3,q4,q5,q6];
},
// "1210 million / 121 crore / 1.21 billion" → P0; "birth rate 22", "death rate 7 per 1000" → b, d; "20 years" → t
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach((n,i)=>{ if(n.kind) return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), prev=nums[i-1], st=prev?prev.at+String(prev.v).length:0, bf=raw.slice(Math.max(st,n.at-30),n.at);
    if(x.has(' '+a.slice(0,10),K.bil||[])){ setP('P0',n.v*1000); n.kind='used'; return; }
    if(x.has(' '+a.slice(0,10),K.cro||[])){ setP('P0',n.v*10); n.kind='used'; return; }
    if(x.has(' '+a.slice(0,12),K.mil||[])){ setP('P0',n.v); n.kind='used'; return; }
    if(x.has(' '+a.slice(0,10),K.yrs||[])){ setP('t',n.v); n.kind='used'; return; }
    if(n.v===1000){ n.kind='used'; return; } // "per 1000"
    if(x.has(bf,K.dth||[])){ setP('d',n.v); n.kind='used'; return; }
    if(x.has(bf,K.bth||[])){ setP('b',n.v); n.kind='used'; return; } }); },
tests:[
  ["en","population growth in India's census: 1210 million, birth rate 22 and death rate 7 per 1000, 20 years","census",{"P0":1210,"b":22,"d":7,"t":20}],
  ["en","family planning clinic: birth control methods as categories, birth rate 16, death rate 7","methods",{"b":16,"d":7}],
  ["en","preventing sexually transmitted infections: school awareness talk, 1400 million people, 10 years","sti",{"P0":1400,"t":10}],
  ["en","IVF and assisted reproductive technologies; amniocentesis ban for sex determination","ivf",{}],
  ["es","salud reproductiva y censo: tasa de natalidad 22 y de mortalidad 7 por 1000, 1210 millones","census",{"b":22,"d":7,"P0":1210}],
  ["es","métodos anticonceptivos por categorías en una clínica de planificación familiar","methods",{}],
  ["hi","जनसंख्या स्थिरीकरण और जनगणना: जन्म दर 22, मृत्यु दर 7 प्रति 1000, 121 करोड़","census",{"b":22,"d":7,"P0":1210}],
  ["te","కుటుంబ నియంత్రణ పద్ధతుల వర్గీకరణ, జనన రేటు 16","methods",{"b":16}],
  ["ta","பால்வினை நோய்கள் தடுப்பு விழிப்புணர்வு","sti",{}],
  ["kn","ಐವಿಎಫ್ ಮತ್ತು ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು","ivf",{}]
],
i18n:{
 en:{
   "sw.set_census":"The census office counts India's people: about {P0} million now.","sw.set_methods":"A family-planning centre shows a chart of birth-control method groups, next to a graph of {P0} million people.","sw.set_sti":"At a school health talk about preventing infections, the graph shows a population of {P0} million.","sw.set_ivf":"A hospital chart lists ways doctors help couples who cannot have a baby; the graph shows {P0} million people.","sw.rates":"Every year, for each 1000 people, {b} babies are born (birth rate) and {d} people die (death rate).","sw.idea":"A population grows only by the <b>difference</b> between births and deaths, like a tank with a tap filling it and a drain emptying it.","sw.g0":"{b} − {d} = 0, so the growth rate is <b>0 %</b>: zero growth, the population stays the same.","sw.gPos":"{b} − {d} = {x} more people per 1000, so the <b>growth rate</b> is {x} ÷ 1000 = <b>{R} %</b> a year.","sw.gNeg":"{d} − {b} = {x}: more people die than are born, so the population <b>shrinks</b> by {x} ÷ 1000 = {s} % a year.","sw.t0":"With 0 years ahead, the population is still {P0} million.","sw.aftG":"After {t} years, growing {R} % each year: about <b>{P} million</b>.","sw.aftS":"After {t} years, shrinking {s} % each year: about <b>{P} million</b>.","sw.dbl":"At this rate it doubles in about {dt} years.","sw.doctor":"For personal health questions, see a doctor.","sw.try":"Try it: set the birth rate equal to the death rate and watch the curve go flat along the \"zero growth\" line.",
  "g1t1":"Class 10 overview: ways to prevent pregnancy include barrier methods (condoms), hormone pills, devices such as the copper-T, and surgical methods. A doctor advises which method is safe for a person.","g1t2":"Some infections spread through sexual contact (STIs), such as gonorrhoea, syphilis and HIV-AIDS. Condoms lower the risk; anyone who is worried should see a doctor early.","g1t3":"Reproductive health also means respect and equality: finding the sex of an unborn baby to end a pregnancy is illegal in India, and a healthy society needs a balanced ratio of girls to boys.","g1q":"Which method of preventing pregnancy also lowers the risk of infections spread by sexual contact?","g1s1":"Hormone pills and devices act inside the body but do not block microbes","g1s2":"A barrier stops body fluids, and the microbes in them, from passing between people","g1a":"barrier method (condom)",
  "name":"Reproductive Health: Population, Birth Control, STIs & ART",
  "fsub":"b = birth rate, d = death rate (per 1000 people per year), r = growth rate, P₀ = population now (million), t = years; growth stops when b = d",
  "idea":"Reproductive health means total well-being in all aspects of reproduction. In India, death rates (and infant and maternal deaths) fell faster than birth rates, so the population grew from about 350 million at independence to 1.21 billion in 2011. Family-planning methods (natural, barrier, IUDs, hormonal and surgical), awareness, prevention of sexually transmitted infections (STIs) and medical help for infertility (assisted reproductive technologies) are parts of reproductive health. For personal health questions, consult a doctor.",
  "p.P0":"population now P₀ (million)","p.b":"birth rate b (per 1000 a year)","p.d":"death rate d (per 1000 a year)","p.t":"years ahead t",
  "ex.census":"📊 India's census and population growth","ex.methods":"🗂️ Birth-control methods by category","ex.sti":"🛡️ Preventing STIs (school awareness)","ex.ivf":"🏥 Assisted reproduction and the law",
  "v.r":"growth rate r","v.add":"people added this year (million)","v.P":"population after t years (million)","v.dt":"doubling time (years)",
  "t1":"Birth rate {b} and death rate {d} per 1000 give a growth rate of {r} % a year: {P0} million become about {P} million in {t} years (doubling in about {dt} years).",
  "t1.z":"Birth rate {b} and death rate {d} per 1000 give a growth rate of {r} % a year: the population of {P0} million stays level or falls (about {P} million after {t} years).",
  "t2":"Population stabilisation means birth rate ≈ death rate, so the population stops growing. Steps that help: education and awareness, a minimum legal age of marriage, care for mothers and babies, and easy access to family-planning services.",
  "t3.census":"Census figures every ten years show the growth: 361 million in 1951, 1029 million in 2001 and 1211 million in 2011. Better health care lowered death rates, especially of infants and mothers, while birth rates fell more slowly.",
  "t3.methods":"Birth-control methods are grouped into categories: natural, barrier, intra-uterine devices (IUDs), hormonal (pills, injectables, implants) and surgical (sterilisation). An ideal method is easy to use, effective, reversible and has few side effects. Which method suits a person is decided with a doctor.",
  "t3.sti":"Sexually transmitted infections spread mainly through sexual contact; some, such as HIV and hepatitis-B, also spread through shared needles, infected blood, or from mother to baby. Except hepatitis-B, genital herpes and HIV, they can be fully cured if found early and treated properly, so see a qualified doctor early.",
  "t3.ivf":"Assisted reproductive technologies help couples who cannot have children: in IVF the ovum is fertilised in a laboratory and the early embryo is transferred to the mother. These are done only by specialists. Amniocentesis, a test of the fluid around the foetus, is legally banned in India for finding the sex of the foetus, to stop female foeticide.",
  "t4":"Ask: at what birth rate would this population stop growing (death rate {d})? Why did a fall in infant deaths at first make the population grow faster?",
  "c.set.census":"Census office: India's population","c.set.methods":"Family-planning centre: a classification chart","c.set.sti":"School: a health awareness talk","c.set.ivf":"Hospital: assisted reproduction",
  "c.cen":"India's census population (million)","c.cnote":"About 350 million at independence (1947); over 1.2 billion by 2011. Growth slows only when birth rate falls towards death rate.",
  "c.mt":"birth-control methods: categories (textbook table)","m.h1":"category","m.h2":"examples","m.h3":"how it works",
  "m.c0":"natural methods","m.e0":"periodic abstinence, lactational amenorrhoea","m.w0":"avoid the fertile days around ovulation; no ovulation during full breastfeeding (up to about 6 months)",
  "m.c1":"barrier methods","m.e1":"condoms, diaphragms, cervical caps","m.w1":"stop the sperm and ovum from meeting; condoms also protect against STIs",
  "m.c2":"intra-uterine devices","m.e2":"copper-releasing, hormone-releasing IUDs","m.w2":"placed in the uterus by a doctor; reduce sperm movement or make the uterus unsuitable",
  "m.c3":"oral pills (hormonal)","m.e3":"progestogen or progestogen–estrogen pills","m.w3":"hormones stop ovulation and implantation",
  "m.c4":"injectables and implants","m.e4":"hormone injections, implants under the skin","m.w4":"the same hormones, acting for a longer time",
  "m.c5":"surgical methods","m.e5":"vasectomy (male), tubectomy (female)","m.w5":"permanent: blocks the path of the gametes",
  "m.note":"Emergency methods within 72 hours also exist. Every method is chosen with a doctor; none is used without medical advice.",
  "c.st":"common sexually transmitted infections","s.b":"bacterium","s.v":"virus","s.p":"protozoan",
  "s.n0":"gonorrhoea","s.n1":"syphilis","s.n2":"chlamydiasis","s.n3":"genital herpes","s.n4":"genital warts","s.n5":"hepatitis-B","s.n6":"HIV/AIDS","s.n7":"trichomoniasis",
  "s.ph":"prevention: what everyone should know","s.p0":"avoid unknown or multiple partners; use condoms","s.p1":"never share needles, syringes or razors","s.p2":"blood for transfusion must be tested","s.p3":"vaccination protects against hepatitis-B","s.p4":"for any doubt, go early to a qualified doctor and complete the treatment",
  "s.cure":"Many STIs show few early signs; untreated, they can cause infertility. Except hepatitis-B, genital herpes and HIV, they can be cured if treated early.",
  "c.art":"assisted reproductive technologies (ART)","a.n0":"IVF and embryo transfer (test-tube baby)","a.w0":"ovum fertilised in a laboratory dish; the early embryo is placed in the mother",
  "a.n1":"ZIFT","a.w1":"zygote or embryo of up to 8 cells transferred into the fallopian tube","a.n2":"IUT","a.w2":"embryo of more than 8 cells transferred into the uterus",
  "a.n3":"ICSI","a.w3":"a single sperm injected directly into the ovum in the laboratory","a.n4":"IUI (artificial insemination)","a.w4":"sperm placed into the uterus by a doctor when sperm count is low",
  "a.bh":"the law: no sex determination","a.ban":"Amniocentesis tests the fluid around the foetus for chromosomal disorders. Using it to find the sex of the foetus is banned by law in India, to prevent female foeticide.",
  "a.note":"ART is costly and done only by specialists; infertility can have causes in either partner.",
  "c.pop":"population (million)","c.yrs":"years","c.stable":"zero growth (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"after {t} years: {P} million","c.dt":"doubles in about {dt} years","c.nodbl":"no doubling: level or falling",
  "c.unit":"b and d: per 1000 people per year","c.note":"general education; for personal health questions, consult a doctor",
  "q1":"On the board: a population of {P0} million, birth rate {b} and death rate {d} per 1000 a year. Find the growth rate and the population after {t} years.",
  "a1":"r = {r} % a year; about {P} million",
  "q2":"A country has a birth rate of {b} and a death rate of {d} per 1000 a year. Find its growth rate and, using the rule of 70, its doubling time.",
  "a2":"{r} % a year; doubles in about {dt} years",
  "q3":"Into which category of birth-control methods does this fall: {it}?",
  "s3a":"How it works: {w}","s3b":"→ {c}",
  "q4":"A state has {P} million people, a birth rate of {b} and a death rate of {d} per 1000 a year. How many people are added in a year, and what birth rate would give zero growth?",
  "s4b":"zero growth when birth rate = death rate = {d}","a4":"about {x} million a year; birth rate {d} per 1000",
  "it.0":"oral pill","it.1":"condom","it.2":"copper-releasing IUD","it.3":"vasectomy","it.4":"tubectomy","it.5":"lactational amenorrhoea","it.6":"implant under the skin","it.7":"periodic abstinence","it.8":"diaphragm",
  "t5":"Medical termination of pregnancy (MTP): intentional or voluntary termination of pregnancy before full term. India legalised MTP in 1971 under strict conditions (amended in 2017) to prevent misuse such as female foeticide. It is used when continuing the pregnancy could harm the mother or the foetus, or after a contraceptive fails; it is considered relatively safe only in the first trimester (up to 12 weeks) and must be done by qualified doctors.","t6":"Infertility can have physical, congenital, disease, drug or psychological causes, in either partner; specialised clinics diagnose and treat it. ART: IVF with embryo transfer (ZIFT: up to 8 cells into the fallopian tube; IUT: more than 8 cells into the uterus), GIFT (a donor ovum into the fallopian tube), ICSI (a sperm injected into the ovum) and artificial insemination (IUI). Adoption is another option.",
  "t7":"Amniocentesis: a little amniotic fluid is taken to study the foetus's cells for genetic disorders and chromosomal abnormalities. Because it was misused to find the sex of the foetus, sex determination by this test is banned by law in India.","q5":"Assisted reproductive technologies: which method is this? {w}",
  "s5a":"Look at what is transferred (ovum, zygote, embryo or sperm) and where it goes.","aw.0":"An ovum is fertilised by sperm in a laboratory and the early embryo is transferred to the mother.",
  "aw.1":"A zygote or early embryo of up to 8 cells is transferred into the fallopian tube.","aw.2":"An embryo of more than 8 cells is transferred into the uterus.",
  "aw.3":"An ovum from a donor is transferred into the fallopian tube of a woman who cannot produce ova but can support fertilisation.","aw.4":"A single sperm is injected directly into the ovum in the laboratory.",
  "aw.5":"A doctor introduces semen artificially into the vagina or the uterus when the male partner has a low sperm count.","sw.0":"Fertilisation outside the body (in vitro), then embryo transfer.",
  "sw.1":"Zygote → fallopian tube, up to 8 cells.","sw.2":"More than 8 cells → uterus.",
  "sw.3":"Gamete (ovum) → fallopian tube.","sw.4":"Sperm injected into the cytoplasm of the ovum.",
  "sw.5":"Semen introduced artificially by a doctor.","an.0":"IVF with embryo transfer (test-tube baby)",
  "an.1":"ZIFT","an.2":"IUT",
  "an.3":"GIFT","an.4":"ICSI",
  "an.5":"artificial insemination (IUI)","s6a":"Answer in textbook terms; these are medical procedures done only by qualified doctors.",
  "q6.0":"What is medical termination of pregnancy (MTP), and in which period is it considered relatively safe?","s6.0":"Intentional or voluntary termination of pregnancy before full term; legalised in India in 1971 with strict conditions (amended in 2017).",
  "a6.0":"termination before full term; relatively safe in the first trimester (up to 12 weeks)","q6.1":"Why does the law put strict conditions on MTP?",
  "s6.1":"To prevent misuse, especially illegal female foeticide; it must be done by qualified medical professionals.","a6.1":"to stop misuse such as female foeticide and unsafe procedures",
  "q6.2":"What is amniocentesis used for in medicine?","s6.2":"A sample of amniotic fluid contains cells of the foetus.",
  "a6.2":"to check the foetus for genetic disorders and chromosomal abnormalities","q6.3":"Why is amniocentesis for sex determination banned in India?",
  "s6.3":"Misuse of the test led to female foeticide; the ban protects girls and the sex ratio.","a6.3":"to prevent female foeticide (statutory ban on sex determination)"
 },
 es:{
   "sw.set_census":"La oficina del censo cuenta la población de la India: unos {P0} millones ahora.","sw.set_methods":"Un centro de planificación familiar muestra un cuadro con los grupos de métodos anticonceptivos, junto a una gráfica de {P0} millones de personas.","sw.set_sti":"En una charla de salud en la escuela sobre cómo prevenir infecciones, la gráfica muestra una población de {P0} millones.","sw.set_ivf":"Un cuadro del hospital enumera las formas en que los médicos ayudan a las parejas que no pueden tener un bebé; la gráfica muestra {P0} millones de personas.","sw.rates":"Cada año, por cada 1000 personas, nacen {b} bebés (tasa de natalidad) y mueren {d} personas (tasa de mortalidad).","sw.idea":"Una población crece solo por la <b>diferencia</b> entre nacimientos y muertes, como un depósito con un grifo que lo llena y un desagüe que lo vacía.","sw.g0":"{b} − {d} = 0, así que la tasa de crecimiento es <b>0 %</b>: crecimiento cero, la población se queda igual.","sw.gPos":"{b} − {d} = {x} personas más por cada 1000, así que la <b>tasa de crecimiento</b> es {x} ÷ 1000 = <b>{R} %</b> al año.","sw.gNeg":"{d} − {b} = {x}: mueren más personas de las que nacen, así que la población se <b>reduce</b> en {x} ÷ 1000 = {s} % al año.","sw.t0":"Con 0 años por delante, la población sigue siendo de {P0} millones.","sw.aftG":"Después de {t} años, creciendo un {R} % cada año: unos <b>{P} millones</b>.","sw.aftS":"Después de {t} años, reduciéndose un {s} % cada año: unos <b>{P} millones</b>.","sw.dbl":"A este ritmo se duplica en unos {dt} años.","sw.doctor":"Para preguntas sobre tu propia salud, consulta a un médico.","sw.try":"Pruébalo: pon la tasa de natalidad igual a la de mortalidad y mira cómo la curva se aplana sobre la línea de \"crecimiento cero\".",
  "g1t1":"Resumen de 10.º: los métodos para evitar el embarazo incluyen los de barrera (preservativos), las píldoras hormonales, dispositivos como la T de cobre y los métodos quirúrgicos. Un médico aconseja qué método es seguro para cada persona.","g1t2":"Algunas infecciones se transmiten por contacto sexual (ITS), como la gonorrea, la sífilis y el VIH-sida. Los preservativos reducen el riesgo; quien esté preocupado debe ir pronto al médico.","g1t3":"La salud reproductiva también es respeto e igualdad: averiguar el sexo de un bebé por nacer para interrumpir el embarazo es ilegal en la India, y una sociedad sana necesita una proporción equilibrada de niñas y niños.","g1q":"¿Qué método para evitar el embarazo reduce también el riesgo de infecciones de transmisión sexual?","g1s1":"Las píldoras y los dispositivos actúan dentro del cuerpo, pero no bloquean microbios","g1s2":"Una barrera impide que los fluidos, y sus microbios, pasen entre personas","g1a":"método de barrera (preservativo)",
  "name":"Salud reproductiva: población, control de la natalidad, ITS y TRA",
  "fsub":"b = tasa de natalidad, d = tasa de mortalidad (por 1000 personas al año), r = tasa de crecimiento, P₀ = población actual (millones), t = años; el crecimiento se detiene cuando b = d",
  "idea":"La salud reproductiva es el bienestar completo en todos los aspectos de la reproducción. En la India, la mortalidad (sobre todo infantil y materna) bajó más rápido que la natalidad, y la población pasó de unos 350 millones en la independencia a 1210 millones en 2011. Los métodos de planificación familiar (naturales, de barrera, DIU, hormonales y quirúrgicos), la educación, la prevención de las infecciones de transmisión sexual (ITS) y la ayuda médica para la infertilidad (técnicas de reproducción asistida) forman parte de la salud reproductiva. Para dudas de salud personales, consulta a un médico.",
  "p.P0":"población actual P₀ (millones)","p.b":"tasa de natalidad b (por 1000 al año)","p.d":"tasa de mortalidad d (por 1000 al año)","p.t":"años hacia adelante t",
  "ex.census":"📊 El censo de la India y el crecimiento","ex.methods":"🗂️ Métodos anticonceptivos por categoría","ex.sti":"🛡️ Prevenir las ITS (charla escolar)","ex.ivf":"🏥 Reproducción asistida y la ley",
  "v.r":"tasa de crecimiento r","v.add":"personas añadidas este año (millones)","v.P":"población después de t años (millones)","v.dt":"tiempo de duplicación (años)",
  "t1":"Una natalidad de {b} y una mortalidad de {d} por 1000 dan un crecimiento de {r} % al año: {P0} millones pasan a unos {P} millones en {t} años (se duplica en unos {dt} años).",
  "t1.z":"Una natalidad de {b} y una mortalidad de {d} por 1000 dan un crecimiento de {r} % al año: la población de {P0} millones se mantiene o baja (unos {P} millones después de {t} años).",
  "t2":"Estabilizar la población significa natalidad ≈ mortalidad, de modo que la población deja de crecer. Ayudan la educación y la información, una edad legal mínima para casarse, la atención a madres y bebés y el acceso fácil a servicios de planificación familiar.",
  "t3.census":"Los censos de cada diez años muestran el crecimiento: 361 millones en 1951, 1029 millones en 2001 y 1211 millones en 2011. Una mejor atención sanitaria redujo la mortalidad, sobre todo de bebés y madres, mientras la natalidad bajaba más despacio.",
  "t3.methods":"Los métodos anticonceptivos se agrupan en categorías: naturales, de barrera, dispositivos intrauterinos (DIU), hormonales (píldoras, inyectables, implantes) y quirúrgicos (esterilización). El método ideal es fácil de usar, eficaz, reversible y con pocos efectos secundarios. El método adecuado para cada persona se decide con un médico.",
  "t3.sti":"Las infecciones de transmisión sexual se contagian sobre todo por contacto sexual; algunas, como el VIH y la hepatitis B, también por agujas compartidas, sangre infectada o de madre a bebé. Salvo la hepatitis B, el herpes genital y el VIH, se curan por completo si se detectan pronto y se tratan bien, así que hay que ir pronto a un médico.",
  "t3.ivf":"Las técnicas de reproducción asistida ayudan a parejas que no pueden tener hijos: en la FIV el óvulo se fecunda en un laboratorio y el embrión temprano se transfiere a la madre. Solo las realizan especialistas. En la India, la amniocentesis, una prueba del líquido que rodea al feto, está prohibida por ley para averiguar el sexo del feto, para evitar el feticidio femenino.",
  "t4":"Pregunta: ¿con qué natalidad dejaría de crecer esta población (mortalidad {d})? ¿Por qué, al bajar la mortalidad infantil, la población creció al principio más rápido?",
  "c.set.census":"Oficina del censo: la población de la India","c.set.methods":"Centro de planificación familiar: un cuadro de clasificación","c.set.sti":"Escuela: una charla de salud","c.set.ivf":"Hospital: reproducción asistida",
  "c.cen":"población de la India según el censo (millones)","c.cnote":"Unos 350 millones en la independencia (1947); más de 1200 millones en 2011. El crecimiento solo se frena cuando la natalidad baja hacia la mortalidad.",
  "c.mt":"métodos anticonceptivos: categorías (cuadro del libro)","m.h1":"categoría","m.h2":"ejemplos","m.h3":"cómo actúa",
  "m.c0":"métodos naturales","m.e0":"abstinencia periódica, amenorrea de la lactancia","m.w0":"evitar los días fértiles cerca de la ovulación; no hay ovulación durante la lactancia completa (hasta unos 6 meses)",
  "m.c1":"métodos de barrera","m.e1":"condones, diafragmas, capuchones cervicales","m.w1":"impiden que el espermatozoide y el óvulo se encuentren; el condón también protege de las ITS",
  "m.c2":"dispositivos intrauterinos","m.e2":"DIU que liberan cobre u hormonas","m.w2":"un médico los coloca en el útero; reducen el movimiento de los espermatozoides o hacen el útero inadecuado",
  "m.c3":"píldoras (hormonales)","m.e3":"píldoras de progestágeno o de progestágeno y estrógeno","m.w3":"las hormonas impiden la ovulación y la implantación",
  "m.c4":"inyectables e implantes","m.e4":"inyecciones de hormonas, implantes bajo la piel","m.w4":"las mismas hormonas, con efecto más largo",
  "m.c5":"métodos quirúrgicos","m.e5":"vasectomía (hombre), ligadura de trompas (mujer)","m.w5":"permanentes: cierran el camino de los gametos",
  "m.note":"También existen métodos de emergencia en las primeras 72 horas. Todo método se elige con un médico; ninguno se usa sin consejo médico.",
  "c.st":"infecciones de transmisión sexual frecuentes","s.b":"bacteria","s.v":"virus","s.p":"protozoo",
  "s.n0":"gonorrea","s.n1":"sífilis","s.n2":"clamidiasis","s.n3":"herpes genital","s.n4":"verrugas genitales","s.n5":"hepatitis B","s.n6":"VIH/sida","s.n7":"tricomoniasis",
  "s.ph":"prevención: lo que todos deben saber","s.p0":"evitar parejas desconocidas o múltiples; usar condón","s.p1":"no compartir nunca agujas, jeringas ni cuchillas","s.p2":"la sangre para transfusiones debe analizarse","s.p3":"la vacuna protege contra la hepatitis B","s.p4":"ante cualquier duda, ir pronto a un médico y completar el tratamiento",
  "s.cure":"Muchas ITS casi no dan señales al principio; sin tratamiento pueden causar infertilidad. Salvo la hepatitis B, el herpes genital y el VIH, se curan si se tratan pronto.",
  "c.art":"técnicas de reproducción asistida (TRA)","a.n0":"FIV y transferencia de embriones (bebé probeta)","a.w0":"el óvulo se fecunda en una placa de laboratorio; el embrión temprano se coloca en la madre",
  "a.n1":"ZIFT","a.w1":"cigoto o embrión de hasta 8 células transferido a la trompa de Falopio","a.n2":"IUT","a.w2":"embrión de más de 8 células transferido al útero",
  "a.n3":"ICSI","a.w3":"se inyecta un solo espermatozoide directamente en el óvulo en el laboratorio","a.n4":"IIU (inseminación artificial)","a.w4":"un médico coloca espermatozoides en el útero cuando hay pocos",
  "a.bh":"la ley: prohibido saber el sexo","a.ban":"La amniocentesis analiza el líquido que rodea al feto para detectar trastornos cromosómicos. Usarla para saber el sexo del feto está prohibido por ley en la India, para evitar el feticidio femenino.",
  "a.note":"Las TRA son caras y solo las hacen especialistas; la infertilidad puede deberse a cualquiera de los dos.",
  "c.pop":"población (millones)","c.yrs":"años","c.stable":"crecimiento cero (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"después de {t} años: {P} millones","c.dt":"se duplica en unos {dt} años","c.nodbl":"no se duplica: se mantiene o baja",
  "c.unit":"b y d: por cada 1000 personas al año","c.note":"educación general; para dudas de salud personales, consulta a un médico",
  "q1":"En la pizarra: una población de {P0} millones, natalidad {b} y mortalidad {d} por 1000 al año. Halla la tasa de crecimiento y la población después de {t} años.",
  "a1":"r = {r} % al año; unos {P} millones",
  "q2":"Un país tiene una natalidad de {b} y una mortalidad de {d} por 1000 al año. Halla su tasa de crecimiento y, con la regla del 70, su tiempo de duplicación.",
  "a2":"{r} % al año; se duplica en unos {dt} años",
  "q3":"¿En qué categoría de métodos anticonceptivos está: {it}?",
  "s3a":"Cómo actúa: {w}","s3b":"→ {c}",
  "q4":"Un estado tiene {P} millones de habitantes, natalidad {b} y mortalidad {d} por 1000 al año. ¿Cuántas personas se añaden en un año y qué natalidad daría crecimiento cero?",
  "s4b":"crecimiento cero cuando natalidad = mortalidad = {d}","a4":"unos {x} millones al año; natalidad de {d} por 1000",
  "it.0":"píldora oral","it.1":"condón","it.2":"DIU de cobre","it.3":"vasectomía","it.4":"ligadura de trompas","it.5":"amenorrea de la lactancia","it.6":"implante bajo la piel","it.7":"abstinencia periódica","it.8":"diafragma",
  "t5":"Interrupción médica del embarazo (MTP): terminación intencional o voluntaria del embarazo antes de término. India la legalizó en 1971 con condiciones estrictas (reformadas en 2017) para evitar abusos como el feticidio femenino. Se usa cuando continuar el embarazo podría dañar a la madre o al feto, o tras el fallo de un anticonceptivo; se considera relativamente segura solo en el primer trimestre (hasta 12 semanas) y la deben hacer médicos cualificados.","t6":"La infertilidad puede tener causas físicas, congénitas, de enfermedad, de fármacos o psicológicas, en cualquiera de los dos miembros de la pareja; las clínicas especializadas la diagnostican y tratan. TRA: FIV con transferencia de embriones (ZIFT: hasta 8 células a la trompa de Falopio; IUT: más de 8 células al útero), GIFT (un óvulo donado a la trompa), ICSI (un espermatozoide inyectado en el óvulo) e inseminación artificial (IUI). La adopción es otra opción.",
  "t7":"Amniocentesis: se toma un poco de líquido amniótico para estudiar las células del feto y buscar trastornos genéticos y anomalías cromosómicas. Como se usó mal para saber el sexo del feto, la determinación del sexo con esta prueba está prohibida por ley en India.","q5":"Técnicas de reproducción asistida: ¿qué método es este? {w}",
  "s5a":"Fíjate en qué se transfiere (óvulo, cigoto, embrión o espermatozoide) y adónde va.","aw.0":"Un óvulo se fecunda con espermatozoides en un laboratorio y el embrión temprano se transfiere a la madre.",
  "aw.1":"Un cigoto o embrión temprano de hasta 8 células se transfiere a la trompa de Falopio.","aw.2":"Un embrión de más de 8 células se transfiere al útero.",
  "aw.3":"Un óvulo de una donante se transfiere a la trompa de Falopio de una mujer que no produce óvulos pero puede permitir la fecundación.","aw.4":"Se inyecta un solo espermatozoide directamente en el óvulo en el laboratorio.",
  "aw.5":"Un médico introduce semen artificialmente en la vagina o el útero cuando el hombre tiene un recuento bajo de espermatozoides.","sw.0":"Fecundación fuera del cuerpo (in vitro) y luego transferencia del embrión.",
  "sw.1":"Cigoto → trompa de Falopio, hasta 8 células.","sw.2":"Más de 8 células → útero.",
  "sw.3":"Gameto (óvulo) → trompa de Falopio.","sw.4":"Espermatozoide inyectado en el citoplasma del óvulo.",
  "sw.5":"Semen introducido artificialmente por un médico.","an.0":"FIV con transferencia de embriones (bebé probeta)",
  "an.1":"ZIFT (transferencia de cigoto)","an.2":"IUT (transferencia intrauterina)",
  "an.3":"GIFT (transferencia de gametos)","an.4":"ICSI (inyección intracitoplasmática)",
  "an.5":"inseminación artificial (IUI)","s6a":"Responde con términos del libro; son procedimientos médicos que solo hacen médicos cualificados.",
  "q6.0":"¿Qué es la interrupción médica del embarazo (MTP) y en qué periodo se considera relativamente segura?","s6.0":"Terminación intencional o voluntaria del embarazo antes de término; legalizada en India en 1971 con condiciones estrictas (reformada en 2017).",
  "a6.0":"terminación antes de término; relativamente segura en el primer trimestre (hasta 12 semanas)","q6.1":"¿Por qué la ley pone condiciones estrictas a la MTP?",
  "s6.1":"Para evitar abusos, sobre todo el feticidio femenino ilegal; la deben hacer profesionales médicos cualificados.","a6.1":"para impedir abusos como el feticidio femenino y procedimientos inseguros",
  "q6.2":"¿Para qué se usa la amniocentesis en medicina?","s6.2":"Una muestra de líquido amniótico contiene células del feto.",
  "a6.2":"para buscar trastornos genéticos y anomalías cromosómicas en el feto","q6.3":"¿Por qué está prohibida en India la amniocentesis para determinar el sexo?",
  "s6.3":"El mal uso de la prueba llevó al feticidio femenino; la prohibición protege a las niñas y la proporción de sexos.","a6.3":"para evitar el feticidio femenino (prohibición legal de determinar el sexo)"
 },
 hi:{
   "sw.set_census":"जनगणना कार्यालय भारत के लोगों को गिनता है: अभी लगभग {P0} मिलियन।","sw.set_methods":"एक परिवार नियोजन केंद्र गर्भनिरोधक विधियों के समूहों का चार्ट दिखाता है, साथ में {P0} मिलियन लोगों का आलेख।","sw.set_sti":"संक्रमण से बचाव पर स्कूल की स्वास्थ्य वार्ता में आलेख {P0} मिलियन की जनसंख्या दिखाता है।","sw.set_ivf":"अस्पताल का एक चार्ट बताता है कि डॉक्टर उन दंपतियों की कैसे मदद करते हैं जिनके बच्चा नहीं हो पाता; आलेख {P0} मिलियन लोग दिखाता है।","sw.rates":"हर साल प्रति 1000 लोगों पर {b} बच्चे जन्म लेते हैं (जन्म दर) और {d} लोग मरते हैं (मृत्यु दर)।","sw.idea":"जनसंख्या केवल जन्म और मृत्यु के <b>अंतर</b> से बढ़ती है, जैसे एक टंकी जिसे नल भरता है और नाली खाली करती है।","sw.g0":"{b} − {d} = 0, इसलिए वृद्धि दर <b>0 %</b> है: शून्य वृद्धि, जनसंख्या उतनी ही रहती है।","sw.gPos":"{b} − {d} = प्रति 1000 पर {x} लोग ज़्यादा, इसलिए <b>वृद्धि दर</b> {x} ÷ 1000 = <b>{R} %</b> प्रति वर्ष है।","sw.gNeg":"{d} − {b} = {x}: जन्म से ज़्यादा लोग मरते हैं, इसलिए जनसंख्या हर साल {x} ÷ 1000 = {s} % <b>घटती</b> है।","sw.t0":"0 वर्ष आगे देखने पर जनसंख्या अब भी {P0} मिलियन है।","sw.aftG":"{t} वर्ष बाद, हर साल {R} % बढ़ते हुए: लगभग <b>{P} मिलियन</b>।","sw.aftS":"{t} वर्ष बाद, हर साल {s} % घटते हुए: लगभग <b>{P} मिलियन</b>।","sw.dbl":"इस दर से यह लगभग {dt} वर्षों में दोगुनी हो जाती है।","sw.doctor":"निजी स्वास्थ्य प्रश्नों के लिए डॉक्टर से मिलो।","sw.try":"करके देखो: जन्म दर को मृत्यु दर के बराबर करो और वक्र को \"शून्य वृद्धि\" रेखा के साथ सपाट होते देखो।",
  "g1t1":"कक्षा 10 का सार: गर्भधारण रोकने के उपायों में रोधक विधियाँ (कंडोम), हॉर्मोन वाली गोलियाँ, कॉपर-टी जैसी युक्तियाँ और शल्य विधियाँ हैं। डॉक्टर बताते हैं कि किसके लिए कौन-सी विधि सुरक्षित है।","g1t2":"कुछ संक्रमण यौन संपर्क से फैलते हैं (यौन संचारित रोग), जैसे गोनोरिया, सिफ़लिस और एचआईवी-एड्स। कंडोम जोखिम घटाता है; चिंता हो तो जल्दी डॉक्टर को दिखाओ।","g1t3":"जनन स्वास्थ्य का अर्थ सम्मान और समानता भी है: गर्भ समाप्त करने के लिए अजन्मे शिशु का लिंग पता करना भारत में अवैध है, और स्वस्थ समाज के लिए लड़कियों और लड़कों का संतुलित अनुपात ज़रूरी है।","g1q":"गर्भधारण रोकने की कौन-सी विधि यौन संपर्क से फैलने वाले संक्रमणों का जोखिम भी घटाती है?","g1s1":"गोलियाँ और युक्तियाँ शरीर के अंदर काम करती हैं पर सूक्ष्मजीवों को नहीं रोकतीं","g1s2":"रोधक शरीर के द्रवों और उनके सूक्ष्मजीवों को एक व्यक्ति से दूसरे तक जाने से रोकता है","g1a":"रोधक विधि (कंडोम)",
  "name":"जनन स्वास्थ्य: जनसंख्या, जन्म नियंत्रण, यौन संचारित रोग और सहायक जनन प्रौद्योगिकियाँ",
  "fsub":"b = जन्म दर, d = मृत्यु दर (प्रति 1000 व्यक्ति प्रति वर्ष), r = वृद्धि दर, P₀ = अभी की जनसंख्या (मिलियन), t = वर्ष; b = d होने पर वृद्धि रुकती है",
  "idea":"जनन स्वास्थ्य का अर्थ है जनन के सभी पहलुओं में संपूर्ण कल्याण। भारत में मृत्यु दर (विशेषकर शिशु और मातृ मृत्यु) जन्म दर से तेज़ी से घटी, इसलिए जनसंख्या स्वतंत्रता के समय लगभग 350 मिलियन से बढ़कर 2011 में 1210 मिलियन हो गई। परिवार नियोजन की विधियाँ (प्राकृतिक, रोध, अंतर्गर्भाशयी युक्तियाँ, हॉर्मोनी और शल्य), जागरूकता, यौन संचारित रोगों की रोकथाम और बंध्यता के लिए चिकित्सा सहायता (सहायक जनन प्रौद्योगिकियाँ) जनन स्वास्थ्य के अंग हैं। व्यक्तिगत स्वास्थ्य प्रश्नों के लिए डॉक्टर से परामर्श लीजिए।",
  "p.P0":"अभी की जनसंख्या P₀ (मिलियन)","p.b":"जन्म दर b (प्रति 1000 प्रति वर्ष)","p.d":"मृत्यु दर d (प्रति 1000 प्रति वर्ष)","p.t":"आगे के वर्ष t",
  "ex.census":"📊 भारत की जनगणना और जनसंख्या वृद्धि","ex.methods":"🗂️ जन्म नियंत्रण विधियाँ: श्रेणीवार","ex.sti":"🛡️ यौन संचारित रोगों से बचाव (विद्यालय जागरूकता)","ex.ivf":"🏥 सहायक जनन और क़ानून",
  "v.r":"वृद्धि दर r","v.add":"इस वर्ष जुड़े लोग (मिलियन)","v.P":"t वर्ष बाद जनसंख्या (मिलियन)","v.dt":"दोगुना होने का समय (वर्ष)",
  "t1":"प्रति 1000 पर जन्म दर {b} और मृत्यु दर {d} से वृद्धि दर {r} % प्रति वर्ष होती है: {P0} मिलियन {t} वर्षों में लगभग {P} मिलियन हो जाते हैं (लगभग {dt} वर्षों में दोगुने)।",
  "t1.z":"प्रति 1000 पर जन्म दर {b} और मृत्यु दर {d} से वृद्धि दर {r} % प्रति वर्ष होती है: {P0} मिलियन की जनसंख्या स्थिर रहती है या घटती है ({t} वर्ष बाद लगभग {P} मिलियन)।",
  "t2":"जनसंख्या स्थिरीकरण का अर्थ है जन्म दर ≈ मृत्यु दर, जिससे जनसंख्या बढ़ना रुक जाती है। सहायक उपाय: शिक्षा और जागरूकता, विवाह की न्यूनतम क़ानूनी आयु, माताओं और शिशुओं की देखभाल, और परिवार नियोजन सेवाओं तक आसान पहुँच।",
  "t3.census":"हर दस वर्ष की जनगणना वृद्धि दिखाती है: 1951 में 361 मिलियन, 2001 में 1029 मिलियन और 2011 में 1211 मिलियन। बेहतर स्वास्थ्य सेवाओं ने मृत्यु दर, विशेषकर शिशुओं और माताओं की, घटाई, जबकि जन्म दर धीरे-धीरे घटी।",
  "t3.methods":"जन्म नियंत्रण विधियाँ श्रेणियों में बाँटी जाती हैं: प्राकृतिक, रोध, अंतर्गर्भाशयी युक्तियाँ, हॉर्मोनी (गोलियाँ, अंतःक्षेप, रोपण) और शल्य (बंध्यकरण)। आदर्श विधि उपयोग में आसान, प्रभावी, उत्क्रमणीय और कम दुष्प्रभाव वाली होती है। किसके लिए कौन-सी विधि ठीक है, यह डॉक्टर के साथ तय होता है।",
  "t3.sti":"यौन संचारित रोग मुख्यतः यौन संपर्क से फैलते हैं; कुछ, जैसे एचआईवी और यकृतशोथ-बी, साझा सुइयों, संक्रमित रक्त या माँ से शिशु में भी फैलते हैं। यकृतशोथ-बी, जननिक परिसर्प और एचआईवी को छोड़कर, जल्दी पता चलने और ठीक उपचार से ये पूरी तरह ठीक हो सकते हैं, इसलिए जल्दी योग्य डॉक्टर से मिलिए।",
  "t3.ivf":"सहायक जनन प्रौद्योगिकियाँ उन दंपतियों की मदद करती हैं जिनके संतान नहीं हो पाती: पात्रे निषेचन में अंडाणु का निषेचन प्रयोगशाला में होता है और प्रारंभिक भ्रूण माँ में स्थानांतरित किया जाता है। ये केवल विशेषज्ञ करते हैं। भारत में उल्ववेधन (भ्रूण के चारों ओर के द्रव की जाँच) से भ्रूण का लिंग जानना क़ानूनन प्रतिबंधित है, ताकि मादा भ्रूण हत्या रोकी जा सके।",
  "t4":"पूछिए: किस जन्म दर पर यह जनसंख्या बढ़ना बंद करेगी (मृत्यु दर {d})? शिशु मृत्यु घटने पर शुरू में जनसंख्या तेज़ी से क्यों बढ़ी?",
  "c.set.census":"जनगणना कार्यालय: भारत की जनसंख्या","c.set.methods":"परिवार नियोजन केंद्र: वर्गीकरण चार्ट","c.set.sti":"विद्यालय: स्वास्थ्य जागरूकता वार्ता","c.set.ivf":"अस्पताल: सहायक जनन",
  "c.cen":"भारत की जनगणना जनसंख्या (मिलियन)","c.cnote":"स्वतंत्रता (1947) पर लगभग 350 मिलियन; 2011 तक 1200 मिलियन से अधिक। जन्म दर मृत्यु दर के पास आने पर ही वृद्धि धीमी होती है।",
  "c.mt":"जन्म नियंत्रण विधियाँ: श्रेणियाँ (पाठ्यपुस्तक तालिका)","m.h1":"श्रेणी","m.h2":"उदाहरण","m.h3":"कैसे काम करती है",
  "m.c0":"प्राकृतिक विधियाँ","m.e0":"आवधिक संयम, स्तनपान अनार्तव","m.w0":"अंडोत्सर्ग के आसपास के उर्वर दिनों से बचना; पूर्ण स्तनपान में (लगभग 6 महीने तक) अंडोत्सर्ग नहीं",
  "m.c1":"रोध विधियाँ","m.e1":"कंडोम, डायाफ्राम, गर्भाशय-ग्रीवा टोपी","m.w1":"शुक्राणु और अंडाणु को मिलने से रोकती हैं; कंडोम यौन संचारित रोगों से भी बचाता है",
  "m.c2":"अंतर्गर्भाशयी युक्तियाँ","m.e2":"कॉपर मोचक, हॉर्मोन मोचक युक्तियाँ","m.w2":"डॉक्टर गर्भाशय में लगाते हैं; शुक्राणु की गति घटाती हैं या गर्भाशय को अनुपयुक्त बनाती हैं",
  "m.c3":"मुखीय गोलियाँ (हॉर्मोनी)","m.e3":"प्रोजेस्टोजन या प्रोजेस्टोजन-एस्ट्रोजन गोलियाँ","m.w3":"हॉर्मोन अंडोत्सर्ग और अंतर्रोपण रोकते हैं",
  "m.c4":"अंतःक्षेप और रोपण","m.e4":"हॉर्मोन के इंजेक्शन, त्वचा के नीचे रोपण","m.w4":"वही हॉर्मोन, अधिक समय तक असर",
  "m.c5":"शल्य विधियाँ","m.e5":"शुक्रवाहक उच्छेदन (पुरुष), डिंबवाहिनी उच्छेदन (स्त्री)","m.w5":"स्थायी: युग्मकों का मार्ग बंद करती हैं",
  "m.note":"72 घंटे के भीतर आपातकालीन विधियाँ भी हैं। हर विधि डॉक्टर के साथ चुनी जाती है; कोई भी चिकित्सकीय सलाह के बिना नहीं।",
  "c.st":"सामान्य यौन संचारित रोग","s.b":"जीवाणु","s.v":"विषाणु","s.p":"प्रोटोज़ोआ",
  "s.n0":"सुजाक","s.n1":"सिफ़िलिस","s.n2":"क्लैमिडियता","s.n3":"जननिक परिसर्प","s.n4":"जननिक मस्से","s.n5":"यकृतशोथ-बी","s.n6":"एचआईवी/एड्स","s.n7":"ट्राइकोमोनसता",
  "s.ph":"रोकथाम: सबको क्या पता होना चाहिए","s.p0":"अनजान या कई साथियों से बचें; कंडोम का उपयोग करें","s.p1":"सुई, सिरिंज या रेज़र कभी साझा न करें","s.p2":"आधान के लिए रक्त की जाँच ज़रूरी है","s.p3":"टीकाकरण यकृतशोथ-बी से बचाता है","s.p4":"कोई भी संदेह हो तो जल्दी योग्य डॉक्टर से मिलें और पूरा उपचार लें",
  "s.cure":"कई यौन संचारित रोगों के शुरू में कम लक्षण होते हैं; उपचार न हो तो बंध्यता हो सकती है। यकृतशोथ-बी, जननिक परिसर्प और एचआईवी को छोड़कर, जल्दी उपचार से ये ठीक हो सकते हैं।",
  "c.art":"सहायक जनन प्रौद्योगिकियाँ","a.n0":"पात्रे निषेचन और भ्रूण स्थानांतरण (परखनली शिशु)","a.w0":"अंडाणु का निषेचन प्रयोगशाला की तश्तरी में; प्रारंभिक भ्रूण माँ में रखा जाता है",
  "a.n1":"युग्मनज अंतः डिंबवाहिनी स्थानांतरण","a.w1":"युग्मनज या 8 कोशिकाओं तक का भ्रूण डिंबवाहिनी में","a.n2":"अंतः गर्भाशयी स्थानांतरण","a.w2":"8 से अधिक कोशिकाओं वाला भ्रूण गर्भाशय में",
  "a.n3":"अंतः कोशिकाद्रव्यी शुक्राणु निक्षेपण","a.w3":"प्रयोगशाला में एक शुक्राणु सीधे अंडाणु में डाला जाता है","a.n4":"कृत्रिम वीर्यसेचन","a.w4":"शुक्राणुओं की संख्या कम होने पर डॉक्टर शुक्राणु गर्भाशय में रखते हैं",
  "a.bh":"क़ानून: लिंग निर्धारण नहीं","a.ban":"उल्ववेधन भ्रूण के चारों ओर के द्रव की गुणसूत्री विकारों के लिए जाँच है। भारत में इससे भ्रूण का लिंग जानना क़ानूनन प्रतिबंधित है, ताकि मादा भ्रूण हत्या रोकी जा सके।",
  "a.note":"ये तकनीकें महँगी हैं और केवल विशेषज्ञ करते हैं; बंध्यता का कारण किसी भी साथी में हो सकता है।",
  "c.pop":"जनसंख्या (मिलियन)","c.yrs":"वर्ष","c.stable":"शून्य वृद्धि (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"{t} वर्ष बाद: {P} मिलियन","c.dt":"लगभग {dt} वर्ष में दोगुनी","c.nodbl":"दोगुनी नहीं: स्थिर या घटती",
  "c.unit":"b और d: प्रति 1000 व्यक्ति प्रति वर्ष","c.note":"सामान्य शिक्षा; व्यक्तिगत स्वास्थ्य प्रश्नों के लिए डॉक्टर से परामर्श लीजिए",
  "q1":"बोर्ड पर: {P0} मिलियन की जनसंख्या, जन्म दर {b} और मृत्यु दर {d} प्रति 1000 प्रति वर्ष। वृद्धि दर और {t} वर्ष बाद की जनसंख्या ज्ञात कीजिए।",
  "a1":"r = {r} % प्रति वर्ष; लगभग {P} मिलियन",
  "q2":"एक देश की जन्म दर {b} और मृत्यु दर {d} प्रति 1000 प्रति वर्ष है। उसकी वृद्धि दर और 70 के नियम से दोगुना होने का समय ज्ञात कीजिए।",
  "a2":"{r} % प्रति वर्ष; लगभग {dt} वर्ष में दोगुनी",
  "q3":"यह जन्म नियंत्रण की किस श्रेणी में आती है: {it}?",
  "s3a":"कैसे काम करती है: {w}","s3b":"→ {c}",
  "q4":"एक राज्य में {P} मिलियन लोग हैं, जन्म दर {b} और मृत्यु दर {d} प्रति 1000 प्रति वर्ष। एक वर्ष में कितने लोग जुड़ते हैं, और किस जन्म दर पर वृद्धि शून्य होगी?",
  "s4b":"शून्य वृद्धि तब जब जन्म दर = मृत्यु दर = {d}","a4":"लगभग {x} मिलियन प्रति वर्ष; जन्म दर {d} प्रति 1000",
  "it.0":"मुखीय गोली","it.1":"कंडोम","it.2":"कॉपर मोचक युक्ति","it.3":"शुक्रवाहक उच्छेदन","it.4":"डिंबवाहिनी उच्छेदन","it.5":"स्तनपान अनार्तव","it.6":"त्वचा के नीचे रोपण","it.7":"आवधिक संयम","it.8":"डायाफ्राम",
  "t5":"चिकित्सीय सगर्भता समापन (एमटीपी): पूर्ण अवधि से पहले सगर्भता का जानबूझकर या स्वैच्छिक समापन। भारत ने 1971 में कड़ी शर्तों के साथ (2017 में संशोधित) इसे वैध बनाया ताकि कन्या भ्रूण हत्या जैसे दुरुपयोग रोके जा सकें। इसका उपयोग तब होता है जब सगर्भता जारी रखना माँ या भ्रूण के लिए हानिकारक हो, या गर्भनिरोधक विफल हो जाए; यह केवल पहली तिमाही (12 सप्ताह तक) में अपेक्षाकृत सुरक्षित माना जाता है और योग्य डॉक्टर ही करते हैं।","t6":"बंध्यता के कारण शारीरिक, जन्मजात, रोग, औषधि या मनोवैज्ञानिक हो सकते हैं, किसी भी साथी में; विशेष क्लिनिक इसकी पहचान और उपचार करते हैं। सहायक जनन प्रौद्योगिकियाँ: आईवीएफ और भ्रूण स्थानांतरण (ज़िफ़्ट: 8 कोशिकाओं तक अंडवाहिनी में; आईयूटी: 8 से अधिक कोशिकाएँ गर्भाशय में), गिफ़्ट (दाता का अंडाणु अंडवाहिनी में), इक्सी (शुक्राणु को अंडाणु में अंतःक्षेपित करना) और कृत्रिम वीर्यसेचन (आईयूआई)। गोद लेना भी एक विकल्प है।",
  "t7":"उल्बवेधन (एम्नियोसेंटेसिस): थोड़ा उल्ब द्रव लेकर भ्रूण की कोशिकाओं में आनुवंशिक विकार और गुणसूत्री असामान्यताएँ जाँची जाती हैं। भ्रूण का लिंग जानने के लिए इसका दुरुपयोग होने के कारण भारत में इस परीक्षण से लिंग निर्धारण कानूनन प्रतिबंधित है।","q5":"सहायक जनन प्रौद्योगिकी: यह कौन सी विधि है? {w}",
  "s5a":"देखिए क्या स्थानांतरित होता है (अंडाणु, युग्मनज, भ्रूण या शुक्राणु) और कहाँ जाता है।","aw.0":"प्रयोगशाला में अंडाणु का शुक्राणु से निषेचन होता है और आरंभिक भ्रूण माँ में स्थानांतरित किया जाता है।",
  "aw.1":"8 कोशिकाओं तक का युग्मनज या आरंभिक भ्रूण अंडवाहिनी में स्थानांतरित किया जाता है।","aw.2":"8 से अधिक कोशिकाओं वाला भ्रूण गर्भाशय में स्थानांतरित किया जाता है।",
  "aw.3":"दाता का अंडाणु ऐसी स्त्री की अंडवाहिनी में स्थानांतरित किया जाता है जो अंडाणु नहीं बना सकती पर निषेचन के लिए उपयुक्त वातावरण दे सकती है।","aw.4":"प्रयोगशाला में एक शुक्राणु सीधे अंडाणु में अंतःक्षेपित किया जाता है।",
  "aw.5":"पुरुष साथी में शुक्राणु संख्या कम होने पर डॉक्टर वीर्य को कृत्रिम रूप से योनि या गर्भाशय में डालते हैं।","sw.0":"शरीर के बाहर निषेचन (पात्रे), फिर भ्रूण स्थानांतरण।",
  "sw.1":"युग्मनज → अंडवाहिनी, 8 कोशिकाओं तक।","sw.2":"8 से अधिक कोशिकाएँ → गर्भाशय।",
  "sw.3":"युग्मक (अंडाणु) → अंडवाहिनी।","sw.4":"शुक्राणु अंडाणु के कोशिकाद्रव्य में अंतःक्षेपित।",
  "sw.5":"डॉक्टर द्वारा कृत्रिम रूप से वीर्य डाला गया।","an.0":"आईवीएफ और भ्रूण स्थानांतरण (परखनली शिशु)",
  "an.1":"ज़िफ़्ट","an.2":"आईयूटी",
  "an.3":"गिफ़्ट","an.4":"इक्सी",
  "an.5":"कृत्रिम वीर्यसेचन (आईयूआई)","s6a":"पाठ्यपुस्तक के शब्दों में उत्तर दीजिए; ये चिकित्सीय प्रक्रियाएँ केवल योग्य डॉक्टर करते हैं।",
  "q6.0":"चिकित्सीय सगर्भता समापन (एमटीपी) क्या है, और किस अवधि में इसे अपेक्षाकृत सुरक्षित माना जाता है?","s6.0":"पूर्ण अवधि से पहले सगर्भता का जानबूझकर या स्वैच्छिक समापन; भारत में 1971 में कड़ी शर्तों के साथ वैध (2017 में संशोधित)।",
  "a6.0":"पूर्ण अवधि से पहले समापन; पहली तिमाही (12 सप्ताह तक) में अपेक्षाकृत सुरक्षित","q6.1":"कानून एमटीपी पर कड़ी शर्तें क्यों लगाता है?",
  "s6.1":"दुरुपयोग, विशेषकर अवैध कन्या भ्रूण हत्या, रोकने के लिए; इसे योग्य चिकित्सा विशेषज्ञ ही करें।","a6.1":"कन्या भ्रूण हत्या और असुरक्षित प्रक्रियाओं जैसे दुरुपयोग रोकने के लिए",
  "q6.2":"चिकित्सा में उल्बवेधन का उपयोग किसलिए होता है?","s6.2":"उल्ब द्रव के नमूने में भ्रूण की कोशिकाएँ होती हैं।",
  "a6.2":"भ्रूण में आनुवंशिक विकार और गुणसूत्री असामान्यताएँ जाँचने के लिए","q6.3":"भारत में लिंग निर्धारण के लिए उल्बवेधन पर प्रतिबंध क्यों है?",
  "s6.3":"इस परीक्षण के दुरुपयोग से कन्या भ्रूण हत्या हुई; प्रतिबंध बालिकाओं और लिंगानुपात की रक्षा करता है।","a6.3":"कन्या भ्रूण हत्या रोकने के लिए (लिंग निर्धारण पर वैधानिक प्रतिबंध)"
 },
 te:{
   "sw.set_census":"జనగణన కార్యాలయం భారత ప్రజలను లెక్కిస్తుంది: ఇప్పుడు సుమారు {P0} మిలియన్లు.","sw.set_methods":"ఒక కుటుంబ నియంత్రణ కేంద్రం గర్భనిరోధక పద్ధతుల సమూహాల చార్టును చూపిస్తుంది, పక్కనే {P0} మిలియన్ల ప్రజల గ్రాఫ్.","sw.set_sti":"అంటువ్యాధుల నివారణపై బడిలో జరిగిన ఆరోగ్య ప్రసంగంలో గ్రాఫ్ {P0} మిలియన్ల జనాభాను చూపిస్తుంది.","sw.set_ivf":"పిల్లలు కలగని దంపతులకు వైద్యులు సహాయం చేసే మార్గాలను ఆసుపత్రి చార్టు చూపిస్తుంది; గ్రాఫ్ {P0} మిలియన్ల ప్రజలను చూపిస్తుంది.","sw.rates":"ప్రతి సంవత్సరం ప్రతి 1000 మందికి {b} మంది పిల్లలు పుడతారు (జనన రేటు), {d} మంది చనిపోతారు (మరణ రేటు).","sw.idea":"జనాభా జననాలు, మరణాల మధ్య <b>తేడా</b> వల్ల మాత్రమే పెరుగుతుంది, కుళాయి నింపుతూ, మోరీ ఖాళీ చేస్తూ ఉండే ట్యాంకులా.","sw.g0":"{b} − {d} = 0, కాబట్టి వృద్ధి రేటు <b>0 %</b>: శూన్య వృద్ధి, జనాభా అలాగే ఉంటుంది.","sw.gPos":"{b} − {d} = ప్రతి 1000 కి {x} మంది ఎక్కువ, కాబట్టి <b>వృద్ధి రేటు</b> {x} ÷ 1000 = సంవత్సరానికి <b>{R} %</b>.","sw.gNeg":"{d} − {b} = {x}: పుట్టేవారి కంటే చనిపోయేవారు ఎక్కువ, కాబట్టి జనాభా సంవత్సరానికి {x} ÷ 1000 = {s} % <b>తగ్గుతుంది</b>.","sw.t0":"0 సంవత్సరాలు ముందుకు చూస్తే జనాభా ఇంకా {P0} మిలియన్లే.","sw.aftG":"{t} సంవత్సరాల తర్వాత, ఏటా {R} % పెరుగుతూ: సుమారు <b>{P} మిలియన్లు</b>.","sw.aftS":"{t} సంవత్సరాల తర్వాత, ఏటా {s} % తగ్గుతూ: సుమారు <b>{P} మిలియన్లు</b>.","sw.dbl":"ఈ రేటుతో ఇది సుమారు {dt} సంవత్సరాల్లో రెట్టింపవుతుంది.","sw.doctor":"వ్యక్తిగత ఆరోగ్య ప్రశ్నలకు డాక్టర్‌ను కలువు.","sw.try":"ప్రయత్నించు: జనన రేటును మరణ రేటుకు సమానం చేసి, వక్రం \"శూన్య వృద్ధి\" రేఖ వెంట చదునవడం చూడు.",
  "g1t1":"10వ తరగతి సారాంశం: గర్భం రాకుండా చేసే పద్ధతుల్లో అవరోధ పద్ధతులు (కండోమ్), హార్మోన్ మాత్రలు, కాపర్-టి లాంటి పరికరాలు, శస్త్రచికిత్స పద్ధతులు ఉన్నాయి. ఎవరికి ఏది సురక్షితమో వైద్యుడు సలహా ఇస్తారు.","g1t2":"కొన్ని సంక్రమణలు లైంగిక సంపర్కం ద్వారా వ్యాపిస్తాయి (లైంగిక సంక్రమణ వ్యాధులు), గనేరియా, సిఫిలిస్, హెచ్‌ఐవీ-ఎయిడ్స్ వంటివి. కండోమ్ ప్రమాదాన్ని తగ్గిస్తుంది; ఆందోళన ఉంటే త్వరగా వైద్యుడిని కలవండి.","g1t3":"ప్రత్యుత్పత్తి ఆరోగ్యం అంటే గౌరవం, సమానత్వం కూడా: గర్భం తొలగించడానికి పుట్టబోయే శిశువు లింగం తెలుసుకోవడం భారతదేశంలో చట్టవిరుద్ధం; ఆరోగ్యకర సమాజానికి ఆడపిల్లలు, మగపిల్లల సమతుల నిష్పత్తి అవసరం.","g1q":"గర్భం రాకుండా చేసే ఏ పద్ధతి లైంగిక సంపర్కం ద్వారా వ్యాపించే సంక్రమణల ప్రమాదాన్ని కూడా తగ్గిస్తుంది?","g1s1":"మాత్రలు, పరికరాలు శరీరం లోపల పనిచేస్తాయి కానీ సూక్ష్మజీవులను ఆపవు","g1s2":"అవరోధం శరీర ద్రవాలు, వాటిలోని సూక్ష్మజీవులు ఒకరి నుంచి మరొకరికి వెళ్లకుండా ఆపుతుంది","g1a":"అవరోధ పద్ధతి (కండోమ్)",
  "name":"ప్రత్యుత్పత్తి ఆరోగ్యం: జనాభా, జనన నియంత్రణ, లైంగిక సంక్రమణ వ్యాధులు, సహాయక ప్రత్యుత్పత్తి సాంకేతికతలు",
  "fsub":"b = జనన రేటు, d = మరణ రేటు (ఏటా ప్రతి 1000 మందికి), r = వృద్ధి రేటు, P₀ = ప్రస్తుత జనాభా (మిలియన్లు), t = సంవత్సరాలు; b = d అయితే వృద్ధి ఆగుతుంది",
  "idea":"ప్రత్యుత్పత్తి ఆరోగ్యం అంటే ప్రత్యుత్పత్తి అన్ని అంశాలలో సంపూర్ణ శ్రేయస్సు. భారతదేశంలో మరణ రేటు (ముఖ్యంగా శిశు, ప్రసూతి మరణాలు) జనన రేటు కంటే వేగంగా తగ్గింది, కాబట్టి జనాభా స్వాతంత్ర్యం నాటి సుమారు 350 మిలియన్ల నుండి 2011 నాటికి 1210 మిలియన్లకు పెరిగింది. కుటుంబ నియంత్రణ పద్ధతులు (సహజ, అవరోధ, గర్భాశయాంతర పరికరాలు, హార్మోన్, శస్త్రచికిత్స), అవగాహన, లైంగిక సంక్రమణ వ్యాధుల నివారణ, వంధ్యత్వానికి వైద్య సహాయం (సహాయక ప్రత్యుత్పత్తి సాంకేతికతలు) ఇందులో భాగాలు. వ్యక్తిగత ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి.",
  "p.P0":"ప్రస్తుత జనాభా P₀ (మిలియన్లు)","p.b":"జనన రేటు b (ఏటా ప్రతి 1000కి)","p.d":"మరణ రేటు d (ఏటా ప్రతి 1000కి)","p.t":"ముందు సంవత్సరాలు t",
  "ex.census":"📊 భారత జనగణన, జనాభా పెరుగుదల","ex.methods":"🗂️ జనన నియంత్రణ పద్ధతుల వర్గాలు","ex.sti":"🛡️ లైంగిక సంక్రమణ వ్యాధుల నివారణ (పాఠశాల అవగాహన)","ex.ivf":"🏥 సహాయక ప్రత్యుత్పత్తి, చట్టం",
  "v.r":"వృద్ధి రేటు r","v.add":"ఈ ఏడాది చేరిన జనం (మిలియన్లు)","v.P":"t సంవత్సరాల తర్వాత జనాభా (మిలియన్లు)","v.dt":"రెట్టింపు కాలం (సంవత్సరాలు)",
  "t1":"ప్రతి 1000కి జనన రేటు {b}, మరణ రేటు {d} వల్ల ఏటా {r} % వృద్ధి: {P0} మిలియన్లు {t} సంవత్సరాల్లో సుమారు {P} మిలియన్లు అవుతాయి (సుమారు {dt} సంవత్సరాల్లో రెట్టింపు).",
  "t1.z":"ప్రతి 1000కి జనన రేటు {b}, మరణ రేటు {d} వల్ల ఏటా {r} % వృద్ధి: {P0} మిలియన్ల జనాభా స్థిరంగా ఉంటుంది లేదా తగ్గుతుంది ({t} సంవత్సరాల తర్వాత సుమారు {P} మిలియన్లు).",
  "t2":"జనాభా స్థిరీకరణ అంటే జనన రేటు ≈ మరణ రేటు, అప్పుడు జనాభా పెరగడం ఆగుతుంది. సహాయపడేవి: విద్య, అవగాహన, వివాహానికి కనీస చట్టబద్ధ వయస్సు, తల్లులు, శిశువుల సంరక్షణ, కుటుంబ నియంత్రణ సేవలు సులభంగా అందుబాటులో ఉండటం.",
  "t3.census":"ప్రతి పదేళ్ళ జనగణన పెరుగుదలను చూపుతుంది: 1951లో 361 మిలియన్లు, 2001లో 1029 మిలియన్లు, 2011లో 1211 మిలియన్లు. మెరుగైన ఆరోగ్య సేవలు మరణ రేటును, ముఖ్యంగా శిశువులు, తల్లులది, తగ్గించాయి; జనన రేటు నెమ్మదిగా తగ్గింది.",
  "t3.methods":"జనన నియంత్రణ పద్ధతులను వర్గాలుగా విభజిస్తారు: సహజ, అవరోధ, గర్భాశయాంతర పరికరాలు, హార్మోన్ (మాత్రలు, ఇంజెక్షన్లు, ఇంప్లాంట్లు), శస్త్రచికిత్స (వంధ్యీకరణ). ఆదర్శ పద్ధతి వాడటానికి సులభం, ప్రభావవంతం, తిరగమార్చగలిగేది, తక్కువ దుష్ప్రభావాలు కలది. ఎవరికి ఏ పద్ధతి సరిపోతుందో వైద్యుడితో నిర్ణయిస్తారు.",
  "t3.sti":"లైంగిక సంక్రమణ వ్యాధులు ప్రధానంగా లైంగిక సంపర్కం ద్వారా వ్యాపిస్తాయి; హెచ్ఐవి, హెపటైటిస్-బి వంటివి పంచుకున్న సూదులు, సంక్రమిత రక్తం, తల్లి నుండి శిశువుకు కూడా వ్యాపిస్తాయి. హెపటైటిస్-బి, జననాంగ హెర్పిస్, హెచ్ఐవి తప్ప, త్వరగా గుర్తించి సరిగ్గా చికిత్స చేస్తే ఇవి పూర్తిగా నయమవుతాయి; అందుకే త్వరగా అర్హత గల వైద్యుడిని కలవండి.",
  "t3.ivf":"సహాయక ప్రత్యుత్పత్తి సాంకేతికతలు సంతానం కలగని దంపతులకు సహాయపడతాయి: పాత్రలో ఫలదీకరణంలో అండం ప్రయోగశాలలో ఫలదీకరణం చెంది, తొలి పిండం తల్లిలోకి మార్చబడుతుంది. వీటిని నిపుణులు మాత్రమే చేస్తారు. భారతదేశంలో ఆమ్నియోసెంటెసిస్ (పిండం చుట్టూ ఉన్న ద్రవ పరీక్ష) ద్వారా పిండం లింగాన్ని తెలుసుకోవడం చట్టపరంగా నిషేధం; ఆడ భ్రూణహత్యలను ఆపడానికే.",
  "t4":"అడగండి: ఏ జనన రేటు వద్ద ఈ జనాభా పెరగడం ఆగుతుంది (మరణ రేటు {d})? శిశు మరణాలు తగ్గినప్పుడు మొదట జనాభా ఎందుకు వేగంగా పెరిగింది?",
  "c.set.census":"జనగణన కార్యాలయం: భారత జనాభా","c.set.methods":"కుటుంబ నియంత్రణ కేంద్రం: వర్గీకరణ పటం","c.set.sti":"పాఠశాల: ఆరోగ్య అవగాహన ప్రసంగం","c.set.ivf":"ఆసుపత్రి: సహాయక ప్రత్యుత్పత్తి",
  "c.cen":"భారత జనగణన జనాభా (మిలియన్లు)","c.cnote":"స్వాతంత్ర్యం (1947) నాటికి సుమారు 350 మిలియన్లు; 2011 నాటికి 1200 మిలియన్లకు పైగా. జనన రేటు మరణ రేటుకు దగ్గరైతేనే వృద్ధి తగ్గుతుంది.",
  "c.mt":"జనన నియంత్రణ పద్ధతులు: వర్గాలు (పాఠ్యపుస్తక పట్టిక)","m.h1":"వర్గం","m.h2":"ఉదాహరణలు","m.h3":"ఎలా పనిచేస్తుంది",
  "m.c0":"సహజ పద్ధతులు","m.e0":"ఆవర్తక సంయమనం, స్తన్యపాన ఋతురాహిత్యం","m.w0":"అండోత్సర్గం చుట్టూ ఉండే ఫలవంతమైన రోజులను తప్పించడం; పూర్తి స్తన్యపాన కాలంలో (సుమారు 6 నెలల వరకు) అండోత్సర్గం ఉండదు",
  "m.c1":"అవరోధ పద్ధతులు","m.e1":"కండోమ్‌లు, డయాఫ్రమ్‌లు, గర్భాశయ ముఖ టోపీలు","m.w1":"శుక్రకణం, అండం కలవకుండా ఆపుతాయి; కండోమ్ లైంగిక సంక్రమణ వ్యాధుల నుండి కూడా రక్షిస్తుంది",
  "m.c2":"గర్భాశయాంతర పరికరాలు","m.e2":"రాగి విడుదల, హార్మోన్ విడుదల పరికరాలు","m.w2":"వైద్యుడు గర్భాశయంలో అమరుస్తారు; శుక్రకణాల కదలికను తగ్గిస్తాయి లేదా గర్భాశయాన్ని అననుకూలం చేస్తాయి",
  "m.c3":"నోటి మాత్రలు (హార్మోన్)","m.e3":"ప్రొజెస్టోజెన్ లేదా ప్రొజెస్టోజెన్-ఈస్ట్రోజెన్ మాత్రలు","m.w3":"హార్మోన్లు అండోత్సర్గం, అంతఃస్థాపనను ఆపుతాయి",
  "m.c4":"ఇంజెక్షన్లు, ఇంప్లాంట్లు","m.e4":"హార్మోన్ ఇంజెక్షన్లు, చర్మం కింద ఇంప్లాంట్లు","m.w4":"అవే హార్మోన్లు, ఎక్కువ కాలం పనిచేస్తాయి",
  "m.c5":"శస్త్రచికిత్స పద్ధతులు","m.e5":"వ్యాసెక్టమీ (పురుషులు), ట్యూబెక్టమీ (స్త్రీలు)","m.w5":"శాశ్వతం: సంయోగబీజాల మార్గాన్ని మూసేస్తాయి",
  "m.note":"72 గంటలలోపు అత్యవసర పద్ధతులు కూడా ఉన్నాయి. ప్రతి పద్ధతిని వైద్యుడితో ఎంచుకుంటారు; వైద్య సలహా లేకుండా ఏదీ వాడరు.",
  "c.st":"సాధారణ లైంగిక సంక్రమణ వ్యాధులు","s.b":"బ్యాక్టీరియా","s.v":"వైరస్","s.p":"ప్రోటోజోవా",
  "s.n0":"గనేరియా","s.n1":"సిఫిలిస్","s.n2":"క్లామిడియాసిస్","s.n3":"జననాంగ హెర్పిస్","s.n4":"జననాంగ పులిపిర్లు","s.n5":"హెపటైటిస్-బి","s.n6":"హెచ్ఐవి/ఎయిడ్స్","s.n7":"ట్రైకోమోనియాసిస్",
  "s.ph":"నివారణ: అందరూ తెలుసుకోవలసినవి","s.p0":"తెలియని లేదా అనేక భాగస్వాములను నివారించండి; కండోమ్ వాడండి","s.p1":"సూదులు, సిరంజిలు, రేజర్లు ఎప్పుడూ పంచుకోవద్దు","s.p2":"రక్తమార్పిడికి రక్తాన్ని తప్పక పరీక్షించాలి","s.p3":"టీకా హెపటైటిస్-బి నుండి రక్షిస్తుంది","s.p4":"ఏ సందేహం ఉన్నా త్వరగా అర్హత గల వైద్యుడిని కలిసి పూర్తి చికిత్స తీసుకోండి",
  "s.cure":"చాలా వ్యాధుల్లో మొదట్లో లక్షణాలు తక్కువ; చికిత్స లేకపోతే వంధ్యత్వం రావచ్చు. హెపటైటిస్-బి, జననాంగ హెర్పిస్, హెచ్ఐవి తప్ప, త్వరగా చికిత్సతో ఇవి నయమవుతాయి.",
  "c.art":"సహాయక ప్రత్యుత్పత్తి సాంకేతికతలు","a.n0":"పాత్రలో ఫలదీకరణం, పిండ మార్పిడి (టెస్ట్ ట్యూబ్ బేబీ)","a.w0":"ప్రయోగశాల పళ్ళెంలో అండం ఫలదీకరణం; తొలి పిండాన్ని తల్లిలో ఉంచుతారు",
  "a.n1":"సంయుక్తబీజ నాళ మార్పిడి","a.w1":"సంయుక్తబీజం లేదా 8 కణాల వరకు ఉన్న పిండం ఫాలోపియన్ నాళంలోకి","a.n2":"గర్భాశయ మార్పిడి","a.w2":"8 కంటే ఎక్కువ కణాలున్న పిండం గర్భాశయంలోకి",
  "a.n3":"కణద్రవ్యంలోకి శుక్రకణ ప్రవేశం","a.w3":"ప్రయోగశాలలో ఒక శుక్రకణాన్ని నేరుగా అండంలోకి ఎక్కిస్తారు","a.n4":"కృత్రిమ వీర్యసేచనం","a.w4":"శుక్రకణాల సంఖ్య తక్కువగా ఉన్నప్పుడు వైద్యుడు శుక్రకణాలను గర్భాశయంలో ఉంచుతారు",
  "a.bh":"చట్టం: లింగ నిర్ధారణ నిషేధం","a.ban":"ఆమ్నియోసెంటెసిస్ పిండం చుట్టూ ఉన్న ద్రవాన్ని క్రోమోజోము లోపాల కోసం పరీక్షిస్తుంది. భారతదేశంలో దీనితో పిండం లింగాన్ని తెలుసుకోవడం చట్టపరంగా నిషేధం; ఆడ భ్రూణహత్యలను ఆపడానికే.",
  "a.note":"ఇవి ఖరీదైనవి, నిపుణులు మాత్రమే చేస్తారు; వంధ్యత్వానికి కారణం ఏ భాగస్వామిలోనైనా ఉండవచ్చు.",
  "c.pop":"జనాభా (మిలియన్లు)","c.yrs":"సంవత్సరాలు","c.stable":"శూన్య వృద్ధి (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"{t} సంవత్సరాల తర్వాత: {P} మిలియన్లు","c.dt":"సుమారు {dt} సంవత్సరాల్లో రెట్టింపు","c.nodbl":"రెట్టింపు కాదు: స్థిరం లేదా తగ్గుదల",
  "c.unit":"b, d: ఏటా ప్రతి 1000 మందికి","c.note":"సాధారణ విద్య; వ్యక్తిగత ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి",
  "q1":"బోర్డుపై: {P0} మిలియన్ల జనాభా, ఏటా ప్రతి 1000కి జనన రేటు {b}, మరణ రేటు {d}. వృద్ధి రేటు, {t} సంవత్సరాల తర్వాత జనాభా కనుక్కోండి.",
  "a1":"r = ఏటా {r} %; సుమారు {P} మిలియన్లు",
  "q2":"ఒక దేశంలో ఏటా ప్రతి 1000కి జనన రేటు {b}, మరణ రేటు {d}. దాని వృద్ధి రేటు, 70 నియమంతో రెట్టింపు కాలం కనుక్కోండి.",
  "a2":"ఏటా {r} %; సుమారు {dt} సంవత్సరాల్లో రెట్టింపు",
  "q3":"ఇది జనన నియంత్రణ పద్ధతుల్లో ఏ వర్గానికి చెందుతుంది: {it}?",
  "s3a":"ఎలా పనిచేస్తుంది: {w}","s3b":"→ {c}",
  "q4":"ఒక రాష్ట్రంలో {P} మిలియన్ల మంది ఉన్నారు, ఏటా ప్రతి 1000కి జనన రేటు {b}, మరణ రేటు {d}. ఏడాదిలో ఎంత మంది చేరుతారు, ఏ జనన రేటు వద్ద వృద్ధి శూన్యం?",
  "s4b":"జనన రేటు = మరణ రేటు = {d} అయితే శూన్య వృద్ధి","a4":"ఏటా సుమారు {x} మిలియన్లు; జనన రేటు ప్రతి 1000కి {d}",
  "it.0":"నోటి మాత్ర","it.1":"కండోమ్","it.2":"రాగి విడుదల చేసే పరికరం","it.3":"వ్యాసెక్టమీ","it.4":"ట్యూబెక్టమీ","it.5":"స్తన్యపాన ఋతురాహిత్యం","it.6":"చర్మం కింద ఇంప్లాంట్","it.7":"ఆవర్తక సంయమనం","it.8":"డయాఫ్రమ్",
  "t5":"వైద్యపరమైన గర్భ విచ్ఛిత్తి (ఎంటీపీ): పూర్తికాలం కాకముందే ఉద్దేశపూర్వకంగా లేదా స్వచ్ఛందంగా గర్భాన్ని ముగించడం. ఆడ భ్రూణహత్య వంటి దుర్వినియోగం ఆపడానికి భారతదేశం 1971లో కఠిన నిబంధనలతో (2017లో సవరణ) దీన్ని చట్టబద్ధం చేసింది. గర్భం కొనసాగితే తల్లికి లేదా పిండానికి హాని కలిగే సందర్భాల్లో, లేదా గర్భనిరోధకం విఫలమైనప్పుడు దీన్ని వాడతారు; మొదటి త్రైమాసికంలో (12 వారాల వరకు) మాత్రమే సాపేక్షంగా సురక్షితం, అర్హులైన వైద్యులే చేయాలి.","t6":"వంధ్యత్వానికి శారీరక, పుట్టుకతో వచ్చే, వ్యాధి, మందులు లేదా మానసిక కారణాలు ఉండవచ్చు, భాగస్వాముల్లో ఎవరిలోనైనా; ప్రత్యేక క్లినిక్‌లు దాన్ని గుర్తించి చికిత్స చేస్తాయి. సహాయక ప్రత్యుత్పత్తి సాంకేతికతలు: ఐవీఎఫ్, పిండ బదిలీ (జిఫ్ట్: 8 కణాల వరకు ఫాలోపియన్ నాళానికి; ఐయూటీ: 8 కంటే ఎక్కువ కణాలు గర్భాశయానికి), గిఫ్ట్ (దాత అండం ఫాలోపియన్ నాళానికి), ఇక్సీ (శుక్రకణాన్ని అండంలోకి ఎక్కించడం), కృత్రిమ గర్భధారణ (ఐయూఐ). దత్తత మరో మార్గం.",
  "t7":"ఉల్బద్రవ పరీక్ష (అమ్నియోసెంటెసిస్): కొద్దిగా ఉల్బ ద్రవం తీసి పిండ కణాలలో జన్యు రుగ్మతలు, క్రోమోజోమ్ అసాధారణతలు పరీక్షిస్తారు. పిండం లింగం తెలుసుకోవడానికి దుర్వినియోగం జరిగినందున, భారతదేశంలో ఈ పరీక్షతో లింగ నిర్ధారణ చట్టపరంగా నిషేధం.","q5":"సహాయక ప్రత్యుత్పత్తి సాంకేతికత: ఇది ఏ పద్ధతి? {w}",
  "s5a":"ఏది బదిలీ అవుతోంది (అండం, సంయుక్తబీజం, పిండం లేదా శుక్రకణం), ఎక్కడికి వెళ్తోంది అని చూడండి.","aw.0":"ప్రయోగశాలలో అండాన్ని శుక్రకణాలతో ఫలదీకరణ చేసి, తొలి పిండాన్ని తల్లికి బదిలీ చేస్తారు.",
  "aw.1":"8 కణాల వరకు ఉన్న సంయుక్తబీజం లేదా తొలి పిండాన్ని ఫాలోపియన్ నాళానికి బదిలీ చేస్తారు.","aw.2":"8 కంటే ఎక్కువ కణాలున్న పిండాన్ని గర్భాశయానికి బదిలీ చేస్తారు.",
  "aw.3":"అండాలు ఉత్పత్తి చేయలేని కానీ ఫలదీకరణకు అనుకూల వాతావరణం ఇవ్వగల స్త్రీ ఫాలోపియన్ నాళానికి దాత అండాన్ని బదిలీ చేస్తారు.","aw.4":"ప్రయోగశాలలో ఒక శుక్రకణాన్ని నేరుగా అండంలోకి ఎక్కిస్తారు.",
  "aw.5":"పురుష భాగస్వామిలో శుక్రకణాల సంఖ్య తక్కువగా ఉన్నప్పుడు వైద్యుడు వీర్యాన్ని కృత్రిమంగా యోనిలోకి లేదా గర్భాశయంలోకి ప్రవేశపెడతారు.","sw.0":"శరీరం బయట ఫలదీకరణ, తర్వాత పిండ బదిలీ.",
  "sw.1":"సంయుక్తబీజం → ఫాలోపియన్ నాళం, 8 కణాల వరకు.","sw.2":"8 కంటే ఎక్కువ కణాలు → గర్భాశయం.",
  "sw.3":"సంయోగబీజం (అండం) → ఫాలోపియన్ నాళం.","sw.4":"శుక్రకణం అండం కణద్రవ్యంలోకి ఎక్కింపు.",
  "sw.5":"వైద్యుడు కృత్రిమంగా వీర్యాన్ని ప్రవేశపెట్టారు.","an.0":"ఐవీఎఫ్, పిండ బదిలీ (టెస్ట్ ట్యూబ్ బేబీ)",
  "an.1":"జిఫ్ట్","an.2":"ఐయూటీ",
  "an.3":"గిఫ్ట్","an.4":"ఇక్సీ",
  "an.5":"కృత్రిమ గర్భధారణ (ఐయూఐ)","s6a":"పాఠ్యపుస్తక పదాలలో జవాబు ఇవ్వండి; ఇవి అర్హులైన వైద్యులు మాత్రమే చేసే వైద్య ప్రక్రియలు.",
  "q6.0":"వైద్యపరమైన గర్భ విచ్ఛిత్తి (ఎంటీపీ) అంటే ఏమిటి, ఏ కాలంలో సాపేక్షంగా సురక్షితం?","s6.0":"పూర్తికాలం కాకముందే ఉద్దేశపూర్వక లేదా స్వచ్ఛంద గర్భ ముగింపు; భారతదేశంలో 1971లో కఠిన నిబంధనలతో చట్టబద్ధం (2017లో సవరణ).",
  "a6.0":"పూర్తికాలం ముందే ముగింపు; మొదటి త్రైమాసికంలో (12 వారాల వరకు) సాపేక్షంగా సురక్షితం","q6.1":"చట్టం ఎంటీపీపై కఠిన నిబంధనలు ఎందుకు విధిస్తుంది?",
  "s6.1":"దుర్వినియోగం, ముఖ్యంగా చట్టవిరుద్ధ ఆడ భ్రూణహత్య, ఆపడానికి; అర్హులైన వైద్య నిపుణులే చేయాలి.","a6.1":"ఆడ భ్రూణహత్య, అసురక్షిత ప్రక్రియల వంటి దుర్వినియోగం ఆపడానికి",
  "q6.2":"వైద్యంలో ఉల్బద్రవ పరీక్షను దేనికి వాడతారు?","s6.2":"ఉల్బ ద్రవ నమూనాలో పిండ కణాలు ఉంటాయి.",
  "a6.2":"పిండంలో జన్యు రుగ్మతలు, క్రోమోజోమ్ అసాధారణతలు పరీక్షించడానికి","q6.3":"భారతదేశంలో లింగ నిర్ధారణ కోసం ఉల్బద్రవ పరీక్ష ఎందుకు నిషేధం?",
  "s6.3":"ఈ పరీక్ష దుర్వినియోగం ఆడ భ్రూణహత్యకు దారితీసింది; నిషేధం బాలికలను, లింగ నిష్పత్తిని కాపాడుతుంది.","a6.3":"ఆడ భ్రూణహత్యను ఆపడానికి (లింగ నిర్ధారణపై చట్టపరమైన నిషేధం)"
 },
 ta:{
   "sw.set_census":"கணக்கெடுப்பு அலுவலகம் இந்திய மக்களை எண்ணுகிறது: இப்போது சுமார் {P0} மில்லியன்.","sw.set_methods":"ஒரு குடும்பநல மையம் கருத்தடை முறைக் குழுக்களின் அட்டவணையைக் காட்டுகிறது, அருகில் {P0} மில்லியன் மக்களின் வரைபடம்.","sw.set_sti":"தொற்றுகளைத் தடுப்பது பற்றிய பள்ளி நலப் பேச்சில் வரைபடம் {P0} மில்லியன் மக்கள்தொகையைக் காட்டுகிறது.","sw.set_ivf":"குழந்தை பெற முடியாத தம்பதிகளுக்கு மருத்துவர்கள் உதவும் வழிகளை மருத்துவமனை அட்டவணை பட்டியலிடுகிறது; வரைபடம் {P0} மில்லியன் மக்களைக் காட்டுகிறது.","sw.rates":"ஒவ்வோர் ஆண்டும் ஒவ்வொரு 1000 பேருக்கும் {b} குழந்தைகள் பிறக்கின்றன (பிறப்பு வீதம்), {d} பேர் இறக்கின்றனர் (இறப்பு வீதம்).","sw.idea":"மக்கள்தொகை பிறப்புகளுக்கும் இறப்புகளுக்கும் இடையிலான <b>வேறுபாட்டால்</b> மட்டுமே வளர்கிறது, குழாய் நிரப்பி வடிகால் காலியாக்கும் தொட்டி போல.","sw.g0":"{b} − {d} = 0, எனவே வளர்ச்சி வீதம் <b>0 %</b>: பூஜ்ய வளர்ச்சி, மக்கள்தொகை அப்படியே இருக்கிறது.","sw.gPos":"{b} − {d} = ஒவ்வொரு 1000 க்கும் {x} பேர் கூடுதல், எனவே <b>வளர்ச்சி வீதம்</b> {x} ÷ 1000 = ஆண்டுக்கு <b>{R} %</b>.","sw.gNeg":"{d} − {b} = {x}: பிறப்பவர்களை விட இறப்பவர்கள் அதிகம், எனவே மக்கள்தொகை ஆண்டுக்கு {x} ÷ 1000 = {s} % <b>குறைகிறது</b>.","sw.t0":"0 ஆண்டுகள் முன்னோக்கிப் பார்த்தால் மக்கள்தொகை இன்னும் {P0} மில்லியன்.","sw.aftG":"{t} ஆண்டுகளுக்குப் பிறகு, ஒவ்வோர் ஆண்டும் {R} % வளர்ந்து: சுமார் <b>{P} மில்லியன்</b>.","sw.aftS":"{t} ஆண்டுகளுக்குப் பிறகு, ஒவ்வோர் ஆண்டும் {s} % குறைந்து: சுமார் <b>{P} மில்லியன்</b>.","sw.dbl":"இந்த வீதத்தில் இது சுமார் {dt} ஆண்டுகளில் இருமடங்காகிறது.","sw.doctor":"தனிப்பட்ட உடல்நலக் கேள்விகளுக்கு மருத்துவரைப் பார்.","sw.try":"செய்து பார்: பிறப்பு வீதத்தை இறப்பு வீதத்துக்குச் சமமாக்கி, வளைவரை \"பூஜ்ய வளர்ச்சி\" கோட்டின் வழியே தட்டையாவதைப் பார்.",
  "g1t1":"10ஆம் வகுப்புச் சுருக்கம்: கருத்தரிப்பைத் தடுக்கும் முறைகளில் தடுப்பு முறைகள் (ஆணுறை), ஹார்மோன் மாத்திரைகள், காப்பர்-டி போன்ற கருவிகள், அறுவை முறைகள் உள்ளன. யாருக்கு எது பாதுகாப்பானது என்று மருத்துவர் ஆலோசனை தருவார்.","g1t2":"சில தொற்றுகள் பாலியல் தொடர்பு மூலம் பரவுகின்றன (பால்வினை நோய்கள்), கொனோரியா, சிபிலிஸ், எச்ஐவி-எய்ட்ஸ் போன்றவை. ஆணுறை ஆபத்தைக் குறைக்கிறது; கவலை இருப்பவர் விரைவில் மருத்துவரைப் பார்க்க வேண்டும்.","g1t3":"இனப்பெருக்க நலம் என்பது மதிப்பும் சமத்துவமும் கூட: கருவைக் கலைக்கப் பிறக்காத குழந்தையின் பாலினத்தைக் கண்டறிவது இந்தியாவில் சட்டவிரோதம்; நலமான சமூகத்துக்குப் பெண், ஆண் குழந்தைகளின் சமநிலை விகிதம் தேவை.","g1q":"கருத்தரிப்பைத் தடுக்கும் எந்த முறை பாலியல் தொடர்பால் பரவும் தொற்றுகளின் ஆபத்தையும் குறைக்கிறது?","g1s1":"மாத்திரைகளும் கருவிகளும் உடலுக்குள் செயல்படுகின்றன, ஆனால் நுண்ணுயிரிகளைத் தடுப்பதில்லை","g1s2":"தடுப்பு உடல் திரவங்களும் அவற்றின் நுண்ணுயிரிகளும் ஒருவரிடமிருந்து மற்றவருக்குச் செல்வதைத் தடுக்கிறது","g1a":"தடுப்பு முறை (ஆணுறை)",
  "name":"இனப்பெருக்க நலம்: மக்கள்தொகை, பிறப்புக் கட்டுப்பாடு, பால்வினை நோய்கள், துணை இனப்பெருக்கத் தொழில்நுட்பம்",
  "fsub":"b = பிறப்பு வீதம், d = இறப்பு வீதம் (ஆண்டுக்கு 1000 பேருக்கு), r = வளர்ச்சி வீதம், P₀ = இப்போதைய மக்கள்தொகை (மில்லியன்), t = ஆண்டுகள்; b = d எனில் வளர்ச்சி நிற்கும்",
  "idea":"இனப்பெருக்க நலம் என்பது இனப்பெருக்கத்தின் எல்லா அம்சங்களிலும் முழுமையான நல்வாழ்வு. இந்தியாவில் இறப்பு வீதம் (குறிப்பாகக் குழந்தை, தாய் இறப்பு) பிறப்பு வீதத்தை விட வேகமாகக் குறைந்ததால், மக்கள்தொகை சுதந்திரத்தின்போது சுமார் 350 மில்லியனிலிருந்து 2011-இல் 1210 மில்லியன் ஆனது. குடும்ப நல முறைகள் (இயற்கை, தடுப்பு, கருப்பையக சாதனங்கள், ஹார்மோன், அறுவை), விழிப்புணர்வு, பால்வினை நோய்த் தடுப்பு, மலட்டுத்தன்மைக்கு மருத்துவ உதவி (துணை இனப்பெருக்கத் தொழில்நுட்பங்கள்) ஆகியவை இதன் பகுதிகள். தனிப்பட்ட உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகுங்கள்.",
  "p.P0":"இப்போதைய மக்கள்தொகை P₀ (மில்லியன்)","p.b":"பிறப்பு வீதம் b (ஆண்டுக்கு 1000-க்கு)","p.d":"இறப்பு வீதம் d (ஆண்டுக்கு 1000-க்கு)","p.t":"வரும் ஆண்டுகள் t",
  "ex.census":"📊 இந்திய மக்கள்தொகைக் கணக்கெடுப்பும் வளர்ச்சியும்","ex.methods":"🗂️ பிறப்புக் கட்டுப்பாட்டு முறைகள்: வகைகள்","ex.sti":"🛡️ பால்வினை நோய்த் தடுப்பு (பள்ளி விழிப்புணர்வு)","ex.ivf":"🏥 துணை இனப்பெருக்கமும் சட்டமும்",
  "v.r":"வளர்ச்சி வீதம் r","v.add":"இந்த ஆண்டு சேர்ந்தவர்கள் (மில்லியன்)","v.P":"t ஆண்டுகளுக்குப் பின் மக்கள்தொகை (மில்லியன்)","v.dt":"இருமடங்காகும் காலம் (ஆண்டுகள்)",
  "t1":"1000-க்கு பிறப்பு வீதம் {b}, இறப்பு வீதம் {d} எனில் ஆண்டு வளர்ச்சி {r} %: {P0} மில்லியன் {t} ஆண்டுகளில் சுமார் {P} மில்லியன் ஆகிறது (சுமார் {dt} ஆண்டுகளில் இருமடங்கு).",
  "t1.z":"1000-க்கு பிறப்பு வீதம் {b}, இறப்பு வீதம் {d} எனில் ஆண்டு வளர்ச்சி {r} %: {P0} மில்லியன் மக்கள்தொகை நிலையாக இருக்கும் அல்லது குறையும் ({t} ஆண்டுகளில் சுமார் {P} மில்லியன்).",
  "t2":"மக்கள்தொகை நிலைப்படுத்தல் என்றால் பிறப்பு வீதம் ≈ இறப்பு வீதம்; அப்போது மக்கள்தொகை வளர்வது நிற்கும். உதவுபவை: கல்வி, விழிப்புணர்வு, திருமணத்துக்கான குறைந்தபட்ச சட்ட வயது, தாய்-சேய் நலம், குடும்ப நலச் சேவைகள் எளிதில் கிடைத்தல்.",
  "t3.census":"பத்தாண்டுக்கு ஒருமுறை நடக்கும் கணக்கெடுப்பு வளர்ச்சியைக் காட்டுகிறது: 1951-இல் 361 மில்லியன், 2001-இல் 1029 மில்லியன், 2011-இல் 1211 மில்லியன். சிறந்த மருத்துவ வசதிகள் இறப்பு வீதத்தை, குறிப்பாகக் குழந்தைகள், தாய்மார்களுடையதை, குறைத்தன; பிறப்பு வீதம் மெதுவாகக் குறைந்தது.",
  "t3.methods":"பிறப்புக் கட்டுப்பாட்டு முறைகள் வகைகளாகப் பிரிக்கப்படுகின்றன: இயற்கை, தடுப்பு, கருப்பையக சாதனங்கள், ஹார்மோன் (மாத்திரைகள், ஊசிகள், உட்பதியங்கள்), அறுவை (கருத்தடை அறுவை). சிறந்த முறை எளிதானது, பயனுள்ளது, மீளக்கூடியது, குறைந்த பக்கவிளைவுகள் கொண்டது. யாருக்கு எந்த முறை பொருந்தும் என்பது மருத்துவருடன் முடிவு செய்யப்படுகிறது.",
  "t3.sti":"பால்வினை நோய்கள் முக்கியமாகப் பாலியல் தொடர்பால் பரவுகின்றன; ஹெச்ஐவி, ஹெபடைடிஸ்-பி போன்றவை பகிரப்பட்ட ஊசிகள், தொற்றுள்ள இரத்தம், தாயிடமிருந்து குழந்தைக்கும் பரவுகின்றன. ஹெபடைடிஸ்-பி, பிறப்புறுப்பு ஹெர்பிஸ், ஹெச்ஐவி தவிர, விரைவில் கண்டறிந்து சரியாகச் சிகிச்சை பெற்றால் இவை முழுமையாகக் குணமாகும்; எனவே விரைவில் தகுதியான மருத்துவரைப் பாருங்கள்.",
  "t3.ivf":"துணை இனப்பெருக்கத் தொழில்நுட்பங்கள் குழந்தைப்பேறு இல்லாத தம்பதிகளுக்கு உதவுகின்றன: சோதனைக் குழாய் கருவுறுதலில் அண்டம் ஆய்வகத்தில் கருவுற்று, தொடக்க நிலைக் கரு தாயிடம் மாற்றப்படுகிறது. இவற்றை வல்லுநர்கள் மட்டுமே செய்கின்றனர். இந்தியாவில் பனிக்குடத் துளைப்பு (கருவைச் சூழ்ந்த திரவச் சோதனை) மூலம் கருவின் பாலினத்தை அறிவது சட்டப்படி தடை; பெண் சிசுக் கொலையைத் தடுக்கவே.",
  "t4":"கேளுங்கள்: எந்தப் பிறப்பு வீதத்தில் இந்த மக்கள்தொகை வளர்வது நிற்கும் (இறப்பு வீதம் {d})? குழந்தை இறப்பு குறைந்தபோது தொடக்கத்தில் மக்கள்தொகை ஏன் வேகமாக வளர்ந்தது?",
  "c.set.census":"கணக்கெடுப்பு அலுவலகம்: இந்திய மக்கள்தொகை","c.set.methods":"குடும்ப நல மையம்: வகைப்பாட்டு அட்டவணை","c.set.sti":"பள்ளி: உடல்நல விழிப்புணர்வு உரை","c.set.ivf":"மருத்துவமனை: துணை இனப்பெருக்கம்",
  "c.cen":"இந்திய மக்கள்தொகைக் கணக்கெடுப்பு (மில்லியன்)","c.cnote":"சுதந்திரத்தின்போது (1947) சுமார் 350 மில்லியன்; 2011-க்குள் 1200 மில்லியனுக்கு மேல். பிறப்பு வீதம் இறப்பு வீதத்தை நெருங்கும்போதே வளர்ச்சி குறையும்.",
  "c.mt":"பிறப்புக் கட்டுப்பாட்டு முறைகள்: வகைகள் (பாடநூல் அட்டவணை)","m.h1":"வகை","m.h2":"எடுத்துக்காட்டுகள்","m.h3":"எப்படிச் செயல்படுகிறது",
  "m.c0":"இயற்கை முறைகள்","m.e0":"கால இடைவெளித் தவிர்ப்பு, பாலூட்டும் கால மாதவிடாயின்மை","m.w0":"அண்டம் விடுபடும் காலத்தின் கருவுறும் நாட்களைத் தவிர்த்தல்; முழுமையாகப் பாலூட்டும் காலத்தில் (சுமார் 6 மாதம் வரை) அண்டம் விடுபடாது",
  "m.c1":"தடுப்பு முறைகள்","m.e1":"ஆணுறை, உதரவிதானம், கருப்பைவாய் மூடி","m.w1":"விந்தணுவும் அண்டமும் சந்திப்பதைத் தடுக்கின்றன; ஆணுறை பால்வினை நோய்களிலிருந்தும் காக்கிறது",
  "m.c2":"கருப்பையக சாதனங்கள்","m.e2":"தாமிரம் வெளியிடும், ஹார்மோன் வெளியிடும் சாதனங்கள்","m.w2":"மருத்துவர் கருப்பையில் பொருத்துகிறார்; விந்தணு இயக்கத்தைக் குறைக்கின்றன அல்லது கருப்பையைப் பொருந்தாததாக்குகின்றன",
  "m.c3":"வாய்வழி மாத்திரைகள் (ஹார்மோன்)","m.e3":"புரோஜெஸ்டோஜன் அல்லது புரோஜெஸ்டோஜன்-ஈஸ்ட்ரோஜன் மாத்திரைகள்","m.w3":"ஹார்மோன்கள் அண்டம் விடுபடுதலையும் கருப்பதிவையும் தடுக்கின்றன",
  "m.c4":"ஊசிகள், உட்பதியங்கள்","m.e4":"ஹார்மோன் ஊசிகள், தோலுக்கு அடியில் உட்பதியங்கள்","m.w4":"அதே ஹார்மோன்கள், நீண்ட காலம் செயல்படும்",
  "m.c5":"அறுவை முறைகள்","m.e5":"வாசக்டமி (ஆண்), டியூபெக்டமி (பெண்)","m.w5":"நிரந்தரம்: இனச்செல்களின் பாதையை அடைக்கின்றன",
  "m.note":"72 மணி நேரத்துக்குள் அவசர முறைகளும் உள்ளன. ஒவ்வொரு முறையும் மருத்துவருடன் தேர்ந்தெடுக்கப்படுகிறது; மருத்துவ ஆலோசனையின்றி எதுவும் இல்லை.",
  "c.st":"பொதுவான பால்வினை நோய்கள்","s.b":"பாக்டீரியா","s.v":"வைரஸ்","s.p":"புரோட்டோசோவா",
  "s.n0":"கொனோரியா","s.n1":"சிஃபிலிஸ்","s.n2":"கிளமிடியாசிஸ்","s.n3":"பிறப்புறுப்பு ஹெர்பிஸ்","s.n4":"பிறப்புறுப்பு மருக்கள்","s.n5":"ஹெபடைடிஸ்-பி","s.n6":"ஹெச்ஐவி/எய்ட்ஸ்","s.n7":"டிரைக்கோமோனியாசிஸ்",
  "s.ph":"தடுப்பு: அனைவரும் அறிய வேண்டியவை","s.p0":"அறியாத அல்லது பல துணைகளைத் தவிருங்கள்; ஆணுறை பயன்படுத்துங்கள்","s.p1":"ஊசி, சிரிஞ்ச், சவரக்கத்தியை ஒருபோதும் பகிராதீர்கள்","s.p2":"இரத்த ஏற்றத்துக்கான இரத்தம் சோதிக்கப்பட வேண்டும்","s.p3":"தடுப்பூசி ஹெபடைடிஸ்-பி-யிலிருந்து காக்கிறது","s.p4":"எந்த ஐயம் இருந்தாலும் விரைவில் தகுதியான மருத்துவரைப் பார்த்து முழு சிகிச்சை பெறுங்கள்",
  "s.cure":"பல பால்வினை நோய்களுக்குத் தொடக்கத்தில் அறிகுறிகள் குறைவு; சிகிச்சையின்றி மலட்டுத்தன்மை வரலாம். ஹெபடைடிஸ்-பி, பிறப்புறுப்பு ஹெர்பிஸ், ஹெச்ஐவி தவிர, விரைவான சிகிச்சையால் இவை குணமாகும்.",
  "c.art":"துணை இனப்பெருக்கத் தொழில்நுட்பங்கள்","a.n0":"சோதனைக் குழாய் கருவுறுதலும் கரு மாற்றமும்","a.w0":"ஆய்வகத் தட்டில் அண்டம் கருவுறுகிறது; தொடக்க நிலைக் கரு தாயிடம் வைக்கப்படுகிறது",
  "a.n1":"கருமுட்டை அண்டநாள மாற்றம்","a.w1":"கருமுட்டை அல்லது 8 செல்கள் வரை உள்ள கரு அண்ட நாளத்துக்குள்","a.n2":"கருப்பை உள் மாற்றம்","a.w2":"8-க்கு மேற்பட்ட செல்கள் கொண்ட கரு கருப்பைக்குள்",
  "a.n3":"செல்லினுள் விந்து உட்செலுத்தல்","a.w3":"ஆய்வகத்தில் ஒரு விந்தணு நேரடியாக அண்டத்துக்குள் செலுத்தப்படுகிறது","a.n4":"செயற்கை விந்தூட்டம்","a.w4":"விந்தணு எண்ணிக்கை குறைவாக இருக்கும்போது மருத்துவர் விந்தணுக்களைக் கருப்பையில் வைக்கிறார்",
  "a.bh":"சட்டம்: பாலினம் அறிதல் தடை","a.ban":"பனிக்குடத் துளைப்பு கருவைச் சூழ்ந்த திரவத்தைக் குரோமோசோம் குறைபாடுகளுக்காகச் சோதிக்கிறது. இந்தியாவில் இதன் மூலம் கருவின் பாலினத்தை அறிவது சட்டப்படி தடை; பெண் சிசுக் கொலையைத் தடுக்கவே.",
  "a.note":"இவை செலவு மிக்கவை, வல்லுநர்கள் மட்டுமே செய்வர்; மலட்டுத்தன்மைக்கான காரணம் எந்தத் துணையிடமும் இருக்கலாம்.",
  "c.pop":"மக்கள்தொகை (மில்லியன்)","c.yrs":"ஆண்டுகள்","c.stable":"பூஜ்ய வளர்ச்சி (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"{t} ஆண்டுகளுக்குப் பின்: {P} மில்லியன்","c.dt":"சுமார் {dt} ஆண்டுகளில் இருமடங்கு","c.nodbl":"இருமடங்கு இல்லை: நிலை அல்லது குறைவு",
  "c.unit":"b, d: ஆண்டுக்கு 1000 பேருக்கு","c.note":"பொதுக் கல்வி; தனிப்பட்ட உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகுங்கள்",
  "q1":"பலகையில்: {P0} மில்லியன் மக்கள்தொகை, ஆண்டுக்கு 1000-க்கு பிறப்பு வீதம் {b}, இறப்பு வீதம் {d}. வளர்ச்சி வீதத்தையும் {t} ஆண்டுகளுக்குப் பின் மக்கள்தொகையையும் காண்க.",
  "a1":"r = ஆண்டுக்கு {r} %; சுமார் {P} மில்லியன்",
  "q2":"ஒரு நாட்டில் ஆண்டுக்கு 1000-க்கு பிறப்பு வீதம் {b}, இறப்பு வீதம் {d}. அதன் வளர்ச்சி வீதத்தையும், 70 விதிப்படி இருமடங்காகும் காலத்தையும் காண்க.",
  "a2":"ஆண்டுக்கு {r} %; சுமார் {dt} ஆண்டுகளில் இருமடங்கு",
  "q3":"இது பிறப்புக் கட்டுப்பாட்டு முறைகளில் எந்த வகையைச் சேர்ந்தது: {it}?",
  "s3a":"எப்படிச் செயல்படுகிறது: {w}","s3b":"→ {c}",
  "q4":"ஒரு மாநிலத்தில் {P} மில்லியன் மக்கள், ஆண்டுக்கு 1000-க்கு பிறப்பு வீதம் {b}, இறப்பு வீதம் {d}. ஓராண்டில் எத்தனை பேர் சேர்கிறார்கள், எந்தப் பிறப்பு வீதத்தில் வளர்ச்சி பூஜ்யம்?",
  "s4b":"பிறப்பு வீதம் = இறப்பு வீதம் = {d} எனில் பூஜ்ய வளர்ச்சி","a4":"ஆண்டுக்குச் சுமார் {x} மில்லியன்; பிறப்பு வீதம் 1000-க்கு {d}",
  "it.0":"வாய்வழி மாத்திரை","it.1":"ஆணுறை","it.2":"தாமிரம் வெளியிடும் சாதனம்","it.3":"வாசக்டமி","it.4":"டியூபெக்டமி","it.5":"பாலூட்டும் கால மாதவிடாயின்மை","it.6":"தோலுக்கு அடியில் உட்பதியம்","it.7":"கால இடைவெளித் தவிர்ப்பு","it.8":"உதரவிதானம்",
  "t5":"மருத்துவக் கருக்கலைப்பு (எம்டிபி): முழுக்காலத்துக்கு முன் வேண்டுமென்றோ தன்னார்வமாகவோ கர்ப்பத்தை முடித்தல். பெண் சிசுக்கொலை போன்ற தவறான பயன்பாட்டைத் தடுக்க இந்தியா 1971-இல் கடுமையான நிபந்தனைகளுடன் (2017-இல் திருத்தம்) இதைச் சட்டபூர்வமாக்கியது. கர்ப்பம் தொடர்ந்தால் தாய்க்கோ சிசுவுக்கோ தீங்கு நேரும்போது, அல்லது கருத்தடை தோல்வியடைந்தால் இது பயன்படுகிறது; முதல் மூன்று மாதங்களில் (12 வாரம் வரை) மட்டுமே ஒப்பீட்டளவில் பாதுகாப்பானது, தகுதியான மருத்துவர்களே செய்ய வேண்டும்.","t6":"மலட்டுத்தன்மைக்கு உடல், பிறவி, நோய், மருந்து அல்லது உளவியல் காரணங்கள் இருக்கலாம், இருவரில் எவரிடமும்; சிறப்பு மருத்துவமனைகள் அதைக் கண்டறிந்து சிகிச்சை அளிக்கின்றன. உதவி இனப்பெருக்கத் தொழில்நுட்பங்கள்: ஐவிஎஃப், கரு இடமாற்றம் (ஜிஃப்ட்: 8 செல்கள் வரை அண்டநாளத்துக்கு; ஐயுடி: 8-க்கு மேற்பட்ட செல்கள் கருப்பைக்கு), கிஃப்ட் (கொடையாளர் அண்டம் அண்டநாளத்துக்கு), இக்சி (விந்தணுவை அண்டத்துக்குள் செலுத்துதல்), செயற்கை விந்தூட்டல் (ஐயுஐ). தத்தெடுப்பு மற்றொரு வழி.",
  "t7":"பனிக்குடத் துளைப்புச் சோதனை (அம்னியோசென்டெசிஸ்): சிறிது பனிக்குட நீர் எடுத்து, சிசுவின் செல்களில் மரபியல் கோளாறுகளும் குரோமோசோம் பிறழ்வுகளும் ஆராயப்படுகின்றன. சிசுவின் பாலினத்தை அறிய இது தவறாகப் பயன்படுத்தப்பட்டதால், இந்தியாவில் இச்சோதனை மூலம் பாலினம் கண்டறிதல் சட்டப்படி தடை.","q5":"உதவி இனப்பெருக்கத் தொழில்நுட்பம்: இது எந்த முறை? {w}",
  "s5a":"எது மாற்றப்படுகிறது (அண்டம், கருமுட்டை, கரு அல்லது விந்தணு), எங்கே செல்கிறது எனப் பாருங்கள்.","aw.0":"ஆய்வகத்தில் அண்டம் விந்தணுக்களால் கருவுற்று, தொடக்கக் கரு தாய்க்கு மாற்றப்படுகிறது.",
  "aw.1":"8 செல்கள் வரையுள்ள கருமுட்டை அல்லது தொடக்கக் கரு அண்டநாளத்துக்கு மாற்றப்படுகிறது.","aw.2":"8-க்கு மேற்பட்ட செல்கள் கொண்ட கரு கருப்பைக்கு மாற்றப்படுகிறது.",
  "aw.3":"அண்டம் உருவாக்க இயலாத, ஆனால் கருவுறுதலுக்கு ஏற்ற சூழல் தரக்கூடிய பெண்ணின் அண்டநாளத்துக்குக் கொடையாளரின் அண்டம் மாற்றப்படுகிறது.","aw.4":"ஆய்வகத்தில் ஒரு விந்தணு நேரடியாக அண்டத்துக்குள் செலுத்தப்படுகிறது.",
  "aw.5":"ஆண் துணையின் விந்தணு எண்ணிக்கை குறைவாக இருக்கும்போது மருத்துவர் விந்துவைச் செயற்கையாகப் புணர்புழை அல்லது கருப்பைக்குள் செலுத்துகிறார்.","sw.0":"உடலுக்கு வெளியே கருவுறுதல், பின்னர் கரு இடமாற்றம்.",
  "sw.1":"கருமுட்டை → அண்டநாளம், 8 செல்கள் வரை.","sw.2":"8-க்கு மேற்பட்ட செல்கள் → கருப்பை.",
  "sw.3":"இனச்செல் (அண்டம்) → அண்டநாளம்.","sw.4":"விந்தணு அண்டத்தின் சைட்டோபிளாசத்துக்குள் செலுத்தப்படுகிறது.",
  "sw.5":"மருத்துவர் செயற்கையாக விந்துவைச் செலுத்துகிறார்.","an.0":"ஐவிஎஃப், கரு இடமாற்றம் (சோதனைக்குழாய்க் குழந்தை)",
  "an.1":"ஜிஃப்ட்","an.2":"ஐயுடி",
  "an.3":"கிஃப்ட்","an.4":"இக்சி",
  "an.5":"செயற்கை விந்தூட்டல் (ஐயுஐ)","s6a":"பாடநூல் சொற்களில் விடை தருக; இவை தகுதியான மருத்துவர்கள் மட்டுமே செய்யும் மருத்துவ முறைகள்.",
  "q6.0":"மருத்துவக் கருக்கலைப்பு (எம்டிபி) என்றால் என்ன, எந்தக் காலத்தில் ஒப்பீட்டளவில் பாதுகாப்பானது?","s6.0":"முழுக்காலத்துக்கு முன் வேண்டுமென்றோ தன்னார்வமாகவோ கர்ப்பத்தை முடித்தல்; இந்தியாவில் 1971-இல் கடுமையான நிபந்தனைகளுடன் சட்டபூர்வம் (2017-இல் திருத்தம்).",
  "a6.0":"முழுக்காலத்துக்கு முன் முடித்தல்; முதல் மூன்று மாதங்களில் (12 வாரம் வரை) ஒப்பீட்டளவில் பாதுகாப்பானது","q6.1":"எம்டிபி மீது சட்டம் ஏன் கடுமையான நிபந்தனைகளை விதிக்கிறது?",
  "s6.1":"தவறான பயன்பாட்டை, குறிப்பாகச் சட்டவிரோதப் பெண் சிசுக்கொலையைத் தடுக்க; தகுதியான மருத்துவ நிபுணர்களே செய்ய வேண்டும்.","a6.1":"பெண் சிசுக்கொலை, பாதுகாப்பற்ற முறைகள் போன்ற தவறான பயன்பாட்டைத் தடுக்க",
  "q6.2":"மருத்துவத்தில் பனிக்குடத் துளைப்புச் சோதனை எதற்குப் பயன்படுகிறது?","s6.2":"பனிக்குட நீர் மாதிரியில் சிசுவின் செல்கள் உள்ளன.",
  "a6.2":"சிசுவில் மரபியல் கோளாறுகள், குரோமோசோம் பிறழ்வுகளைச் சோதிக்க","q6.3":"இந்தியாவில் பாலினம் கண்டறியப் பனிக்குடத் துளைப்புச் சோதனை ஏன் தடை செய்யப்பட்டுள்ளது?",
  "s6.3":"இச்சோதனையின் தவறான பயன்பாடு பெண் சிசுக்கொலைக்கு வழிவகுத்தது; தடை பெண் குழந்தைகளையும் பாலின விகிதத்தையும் காக்கிறது.","a6.3":"பெண் சிசுக்கொலையைத் தடுக்க (பாலினம் கண்டறிதலுக்குச் சட்டப்படி தடை)"
 },
 kn:{
   "sw.set_census":"ಜನಗಣತಿ ಕಚೇರಿ ಭಾರತದ ಜನರನ್ನು ಎಣಿಸುತ್ತದೆ: ಈಗ ಸುಮಾರು {P0} ಮಿಲಿಯನ್.","sw.set_methods":"ಒಂದು ಕುಟುಂಬ ಯೋಜನಾ ಕೇಂದ್ರ ಗರ್ಭನಿರೋಧಕ ವಿಧಾನಗಳ ಗುಂಪುಗಳ ಚಾರ್ಟ್ ತೋರಿಸುತ್ತದೆ, ಪಕ್ಕದಲ್ಲಿ {P0} ಮಿಲಿಯನ್ ಜನರ ನಕ್ಷೆ.","sw.set_sti":"ಸೋಂಕು ತಡೆಯುವ ಬಗ್ಗೆ ಶಾಲೆಯ ಆರೋಗ್ಯ ಭಾಷಣದಲ್ಲಿ ನಕ್ಷೆ {P0} ಮಿಲಿಯನ್ ಜನಸಂಖ್ಯೆಯನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.set_ivf":"ಮಗು ಪಡೆಯಲಾಗದ ದಂಪತಿಗಳಿಗೆ ವೈದ್ಯರು ನೆರವಾಗುವ ವಿಧಾನಗಳನ್ನು ಆಸ್ಪತ್ರೆಯ ಚಾರ್ಟ್ ಪಟ್ಟಿಮಾಡುತ್ತದೆ; ನಕ್ಷೆ {P0} ಮಿಲಿಯನ್ ಜನರನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.rates":"ಪ್ರತಿ ವರ್ಷ ಪ್ರತಿ 1000 ಜನರಿಗೆ {b} ಮಕ್ಕಳು ಹುಟ್ಟುತ್ತಾರೆ (ಜನನ ದರ) ಮತ್ತು {d} ಜನರು ಸಾಯುತ್ತಾರೆ (ಮರಣ ದರ).","sw.idea":"ಜನಸಂಖ್ಯೆ ಜನನ ಮತ್ತು ಮರಣಗಳ <b>ವ್ಯತ್ಯಾಸದಿಂದ</b> ಮಾತ್ರ ಬೆಳೆಯುತ್ತದೆ, ನಲ್ಲಿ ತುಂಬಿಸುವ ಮತ್ತು ಚರಂಡಿ ಖಾಲಿ ಮಾಡುವ ಟ್ಯಾಂಕಿನಂತೆ.","sw.g0":"{b} − {d} = 0, ಆದ್ದರಿಂದ ಬೆಳವಣಿಗೆ ದರ <b>0 %</b>: ಶೂನ್ಯ ಬೆಳವಣಿಗೆ, ಜನಸಂಖ್ಯೆ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.","sw.gPos":"{b} − {d} = ಪ್ರತಿ 1000 ಕ್ಕೆ {x} ಜನರು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ <b>ಬೆಳವಣಿಗೆ ದರ</b> {x} ÷ 1000 = ವರ್ಷಕ್ಕೆ <b>{R} %</b>.","sw.gNeg":"{d} − {b} = {x}: ಹುಟ್ಟುವವರಿಗಿಂತ ಸಾಯುವವರು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಜನಸಂಖ್ಯೆ ವರ್ಷಕ್ಕೆ {x} ÷ 1000 = {s} % <b>ಕುಗ್ಗುತ್ತದೆ</b>.","sw.t0":"0 ವರ್ಷ ಮುಂದೆ ನೋಡಿದರೆ ಜನಸಂಖ್ಯೆ ಇನ್ನೂ {P0} ಮಿಲಿಯನ್.","sw.aftG":"{t} ವರ್ಷಗಳ ನಂತರ, ಪ್ರತಿ ವರ್ಷ {R} % ಬೆಳೆಯುತ್ತಾ: ಸುಮಾರು <b>{P} ಮಿಲಿಯನ್</b>.","sw.aftS":"{t} ವರ್ಷಗಳ ನಂತರ, ಪ್ರತಿ ವರ್ಷ {s} % ಕುಗ್ಗುತ್ತಾ: ಸುಮಾರು <b>{P} ಮಿಲಿಯನ್</b>.","sw.dbl":"ಈ ದರದಲ್ಲಿ ಇದು ಸುಮಾರು {dt} ವರ್ಷಗಳಲ್ಲಿ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತದೆ.","sw.doctor":"ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.try":"ಮಾಡಿ ನೋಡು: ಜನನ ದರವನ್ನು ಮರಣ ದರಕ್ಕೆ ಸಮ ಮಾಡಿ, ವಕ್ರ \"ಶೂನ್ಯ ಬೆಳವಣಿಗೆ\" ರೇಖೆಯ ಉದ್ದಕ್ಕೂ ಚಪ್ಪಟೆಯಾಗುವುದನ್ನು ನೋಡು.",
  "g1t1":"10ನೇ ತರಗತಿ ಸಾರಾಂಶ: ಗರ್ಭಧಾರಣೆ ತಡೆಯುವ ವಿಧಾನಗಳಲ್ಲಿ ತಡೆ ವಿಧಾನಗಳು (ಕಾಂಡೋಮ್), ಹಾರ್ಮೋನು ಮಾತ್ರೆಗಳು, ಕಾಪರ್-ಟಿಯಂತಹ ಸಾಧನಗಳು ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳಿವೆ. ಯಾರಿಗೆ ಯಾವುದು ಸುರಕ್ಷಿತ ಎಂದು ವೈದ್ಯರು ಸಲಹೆ ನೀಡುತ್ತಾರೆ.","g1t2":"ಕೆಲವು ಸೋಂಕುಗಳು ಲೈಂಗಿಕ ಸಂಪರ್ಕದಿಂದ ಹರಡುತ್ತವೆ (ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳು), ಗೊನೊರಿಯಾ, ಸಿಫಿಲಿಸ್, ಎಚ್‌ಐವಿ-ಏಡ್ಸ್‌ನಂತೆ. ಕಾಂಡೋಮ್ ಅಪಾಯ ತಗ್ಗಿಸುತ್ತದೆ; ಚಿಂತೆ ಇದ್ದವರು ಬೇಗ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.","g1t3":"ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ ಎಂದರೆ ಗೌರವ ಮತ್ತು ಸಮಾನತೆಯೂ ಹೌದು: ಗರ್ಭ ತೆಗೆಸಲು ಹುಟ್ಟದ ಮಗುವಿನ ಲಿಂಗ ಪತ್ತೆ ಮಾಡುವುದು ಭಾರತದಲ್ಲಿ ಕಾನೂನುಬಾಹಿರ; ಆರೋಗ್ಯಕರ ಸಮಾಜಕ್ಕೆ ಹುಡುಗಿಯರು ಮತ್ತು ಹುಡುಗರ ಸಮತೋಲಿತ ಅನುಪಾತ ಬೇಕು.","g1q":"ಗರ್ಭಧಾರಣೆ ತಡೆಯುವ ಯಾವ ವಿಧಾನ ಲೈಂಗಿಕ ಸಂಪರ್ಕದಿಂದ ಹರಡುವ ಸೋಂಕುಗಳ ಅಪಾಯವನ್ನೂ ತಗ್ಗಿಸುತ್ತದೆ?","g1s1":"ಮಾತ್ರೆಗಳು ಮತ್ತು ಸಾಧನಗಳು ದೇಹದೊಳಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ ಆದರೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ತಡೆಯುವುದಿಲ್ಲ","g1s2":"ತಡೆಯು ದೇಹದ ದ್ರವಗಳು ಮತ್ತು ಅವುಗಳ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಒಬ್ಬರಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಹೋಗದಂತೆ ತಡೆಯುತ್ತದೆ","g1a":"ತಡೆ ವಿಧಾನ (ಕಾಂಡೋಮ್)",
  "name":"ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ: ಜನಸಂಖ್ಯೆ, ಜನನ ನಿಯಂತ್ರಣ, ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳು, ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು",
  "fsub":"b = ಜನನ ದರ, d = ಮರಣ ದರ (ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000 ಜನಕ್ಕೆ), r = ಬೆಳವಣಿಗೆ ದರ, P₀ = ಈಗಿನ ಜನಸಂಖ್ಯೆ (ಮಿಲಿಯನ್), t = ವರ್ಷಗಳು; b = d ಆದಾಗ ಬೆಳವಣಿಗೆ ನಿಲ್ಲುತ್ತದೆ",
  "idea":"ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ ಎಂದರೆ ಸಂತಾನೋತ್ಪತ್ತಿಯ ಎಲ್ಲ ಅಂಶಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಸ್ವಾಸ್ಥ್ಯ. ಭಾರತದಲ್ಲಿ ಮರಣ ದರ (ವಿಶೇಷವಾಗಿ ಶಿಶು ಮತ್ತು ತಾಯಿಯ ಮರಣ) ಜನನ ದರಕ್ಕಿಂತ ವೇಗವಾಗಿ ಇಳಿಯಿತು, ಹಾಗಾಗಿ ಜನಸಂಖ್ಯೆ ಸ್ವಾತಂತ್ರ್ಯದ ವೇಳೆಯ ಸುಮಾರು 350 ಮಿಲಿಯನ್‌ನಿಂದ 2011 ರಲ್ಲಿ 1210 ಮಿಲಿಯನ್ ಆಯಿತು. ಕುಟುಂಬ ಯೋಜನೆಯ ವಿಧಾನಗಳು (ನೈಸರ್ಗಿಕ, ತಡೆ, ಗರ್ಭಾಶಯದೊಳಗಿನ ಸಾಧನಗಳು, ಹಾರ್ಮೋನು, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ), ಜಾಗೃತಿ, ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳ ತಡೆ ಮತ್ತು ಬಂಜೆತನಕ್ಕೆ ವೈದ್ಯಕೀಯ ನೆರವು (ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು) ಇದರ ಭಾಗಗಳು. ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  "p.P0":"ಈಗಿನ ಜನಸಂಖ್ಯೆ P₀ (ಮಿಲಿಯನ್)","p.b":"ಜನನ ದರ b (ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000)","p.d":"ಮರಣ ದರ d (ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000)","p.t":"ಮುಂದಿನ ವರ್ಷಗಳು t",
  "ex.census":"📊 ಭಾರತದ ಜನಗಣತಿ ಮತ್ತು ಜನಸಂಖ್ಯೆ ಬೆಳವಣಿಗೆ","ex.methods":"🗂️ ಜನನ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳ ವರ್ಗಗಳು","ex.sti":"🛡️ ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳ ತಡೆ (ಶಾಲಾ ಜಾಗೃತಿ)","ex.ivf":"🏥 ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ಮತ್ತು ಕಾನೂನು",
  "v.r":"ಬೆಳವಣಿಗೆ ದರ r","v.add":"ಈ ವರ್ಷ ಸೇರಿದ ಜನ (ಮಿಲಿಯನ್)","v.P":"t ವರ್ಷಗಳ ನಂತರ ಜನಸಂಖ್ಯೆ (ಮಿಲಿಯನ್)","v.dt":"ದ್ವಿಗುಣಗೊಳ್ಳುವ ಕಾಲ (ವರ್ಷಗಳು)",
  "t1":"ಪ್ರತಿ 1000 ಕ್ಕೆ ಜನನ ದರ {b}, ಮರಣ ದರ {d} ಇದ್ದರೆ ವರ್ಷಕ್ಕೆ {r} % ಬೆಳವಣಿಗೆ: {P0} ಮಿಲಿಯನ್ {t} ವರ್ಷಗಳಲ್ಲಿ ಸುಮಾರು {P} ಮಿಲಿಯನ್ ಆಗುತ್ತದೆ (ಸುಮಾರು {dt} ವರ್ಷಗಳಲ್ಲಿ ದ್ವಿಗುಣ).",
  "t1.z":"ಪ್ರತಿ 1000 ಕ್ಕೆ ಜನನ ದರ {b}, ಮರಣ ದರ {d} ಇದ್ದರೆ ವರ್ಷಕ್ಕೆ {r} % ಬೆಳವಣಿಗೆ: {P0} ಮಿಲಿಯನ್ ಜನಸಂಖ್ಯೆ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ ಅಥವಾ ಇಳಿಯುತ್ತದೆ ({t} ವರ್ಷಗಳ ನಂತರ ಸುಮಾರು {P} ಮಿಲಿಯನ್).",
  "t2":"ಜನಸಂಖ್ಯೆ ಸ್ಥಿರೀಕರಣ ಎಂದರೆ ಜನನ ದರ ≈ ಮರಣ ದರ; ಆಗ ಜನಸಂಖ್ಯೆ ಬೆಳೆಯುವುದು ನಿಲ್ಲುತ್ತದೆ. ನೆರವಾಗುವವು: ಶಿಕ್ಷಣ ಮತ್ತು ಜಾಗೃತಿ, ಮದುವೆಗೆ ಕನಿಷ್ಠ ಕಾನೂನುಬದ್ಧ ವಯಸ್ಸು, ತಾಯಿ-ಮಗುವಿನ ಆರೈಕೆ, ಕುಟುಂಬ ಯೋಜನೆ ಸೇವೆಗಳು ಸುಲಭವಾಗಿ ಸಿಗುವುದು.",
  "t3.census":"ಪ್ರತಿ ಹತ್ತು ವರ್ಷದ ಜನಗಣತಿ ಬೆಳವಣಿಗೆಯನ್ನು ತೋರಿಸುತ್ತದೆ: 1951 ರಲ್ಲಿ 361 ಮಿಲಿಯನ್, 2001 ರಲ್ಲಿ 1029 ಮಿಲಿಯನ್, 2011 ರಲ್ಲಿ 1211 ಮಿಲಿಯನ್. ಉತ್ತಮ ಆರೋಗ್ಯ ಸೇವೆಗಳು ಮರಣ ದರವನ್ನು, ವಿಶೇಷವಾಗಿ ಶಿಶುಗಳು ಮತ್ತು ತಾಯಂದಿರದ್ದನ್ನು, ಇಳಿಸಿದವು; ಜನನ ದರ ನಿಧಾನವಾಗಿ ಇಳಿಯಿತು.",
  "t3.methods":"ಜನನ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳನ್ನು ವರ್ಗಗಳಾಗಿ ವಿಂಗಡಿಸಲಾಗಿದೆ: ನೈಸರ್ಗಿಕ, ತಡೆ, ಗರ್ಭಾಶಯದೊಳಗಿನ ಸಾಧನಗಳು, ಹಾರ್ಮೋನು (ಮಾತ್ರೆಗಳು, ಚುಚ್ಚುಮದ್ದು, ಒಳನಾಟಿಗಳು), ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ (ಸಂತಾನಹರಣ). ಆದರ್ಶ ವಿಧಾನ ಬಳಸಲು ಸುಲಭ, ಪರಿಣಾಮಕಾರಿ, ಹಿಂತಿರುಗಿಸಬಹುದಾದ ಮತ್ತು ಕಡಿಮೆ ಅಡ್ಡಪರಿಣಾಮದ್ದು. ಯಾರಿಗೆ ಯಾವ ವಿಧಾನ ಸೂಕ್ತ ಎಂಬುದನ್ನು ವೈದ್ಯರೊಂದಿಗೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
  "t3.sti":"ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳು ಮುಖ್ಯವಾಗಿ ಲೈಂಗಿಕ ಸಂಪರ್ಕದಿಂದ ಹರಡುತ್ತವೆ; ಎಚ್‌ಐವಿ, ಹೆಪಟೈಟಿಸ್-ಬಿ ಮುಂತಾದವು ಹಂಚಿಕೊಂಡ ಸೂಜಿಗಳು, ಸೋಂಕಿತ ರಕ್ತ ಅಥವಾ ತಾಯಿಯಿಂದ ಮಗುವಿಗೂ ಹರಡುತ್ತವೆ. ಹೆಪಟೈಟಿಸ್-ಬಿ, ಜನನಾಂಗ ಹರ್ಪಿಸ್ ಮತ್ತು ಎಚ್‌ಐವಿ ಬಿಟ್ಟು, ಬೇಗ ಪತ್ತೆಯಾಗಿ ಸರಿಯಾದ ಚಿಕಿತ್ಸೆ ಪಡೆದರೆ ಇವು ಪೂರ್ಣವಾಗಿ ಗುಣವಾಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಬೇಗ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t3.ivf":"ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು ಮಕ್ಕಳಾಗದ ದಂಪತಿಗಳಿಗೆ ನೆರವಾಗುತ್ತವೆ: ಪ್ರನಾಳ ನಿಷೇಚನದಲ್ಲಿ ಅಂಡಾಣು ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನಿಷೇಚನಗೊಂಡು, ಆರಂಭಿಕ ಭ್ರೂಣವನ್ನು ತಾಯಿಗೆ ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ. ಇವನ್ನು ತಜ್ಞರು ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ. ಭಾರತದಲ್ಲಿ ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ (ಭ್ರೂಣದ ಸುತ್ತಲಿನ ದ್ರವದ ಪರೀಕ್ಷೆ) ಮೂಲಕ ಭ್ರೂಣದ ಲಿಂಗ ತಿಳಿಯುವುದು ಕಾನೂನಿನಂತೆ ನಿಷೇಧ; ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆ ತಡೆಯಲು.",
  "t4":"ಕೇಳಿ: ಯಾವ ಜನನ ದರದಲ್ಲಿ ಈ ಜನಸಂಖ್ಯೆ ಬೆಳೆಯುವುದು ನಿಲ್ಲುತ್ತದೆ (ಮರಣ ದರ {d})? ಶಿಶು ಮರಣ ಇಳಿದಾಗ ಮೊದಲು ಜನಸಂಖ್ಯೆ ಏಕೆ ವೇಗವಾಗಿ ಬೆಳೆಯಿತು?",
  "c.set.census":"ಜನಗಣತಿ ಕಚೇರಿ: ಭಾರತದ ಜನಸಂಖ್ಯೆ","c.set.methods":"ಕುಟುಂಬ ಯೋಜನಾ ಕೇಂದ್ರ: ವರ್ಗೀಕರಣ ಚಾರ್ಟ್","c.set.sti":"ಶಾಲೆ: ಆರೋಗ್ಯ ಜಾಗೃತಿ ಭಾಷಣ","c.set.ivf":"ಆಸ್ಪತ್ರೆ: ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ",
  "c.cen":"ಭಾರತದ ಜನಗಣತಿ ಜನಸಂಖ್ಯೆ (ಮಿಲಿಯನ್)","c.cnote":"ಸ್ವಾತಂತ್ರ್ಯದ ವೇಳೆ (1947) ಸುಮಾರು 350 ಮಿಲಿಯನ್; 2011 ರ ಹೊತ್ತಿಗೆ 1200 ಮಿಲಿಯನ್‌ಗಿಂತ ಹೆಚ್ಚು. ಜನನ ದರ ಮರಣ ದರದ ಹತ್ತಿರ ಬಂದಾಗ ಮಾತ್ರ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "c.mt":"ಜನನ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು: ವರ್ಗಗಳು (ಪಠ್ಯಪುಸ್ತಕ ಕೋಷ್ಟಕ)","m.h1":"ವರ್ಗ","m.h2":"ಉದಾಹರಣೆಗಳು","m.h3":"ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "m.c0":"ನೈಸರ್ಗಿಕ ವಿಧಾನಗಳು","m.e0":"ಆವರ್ತಕ ಸಂಯಮ, ಸ್ತನ್ಯಪಾನ ಋತುರಹಿತತೆ","m.w0":"ಅಂಡೋತ್ಸರ್ಜನೆಯ ಸುತ್ತಲಿನ ಫಲವತ್ತಾದ ದಿನಗಳನ್ನು ತಪ್ಪಿಸುವುದು; ಪೂರ್ಣ ಸ್ತನ್ಯಪಾನದ ವೇಳೆ (ಸುಮಾರು 6 ತಿಂಗಳವರೆಗೆ) ಅಂಡೋತ್ಸರ್ಜನೆ ಇಲ್ಲ",
  "m.c1":"ತಡೆ ವಿಧಾನಗಳು","m.e1":"ಕಾಂಡೋಮ್, ಡಯಾಫ್ರಮ್, ಗರ್ಭಕಂಠದ ಟೋಪಿ","m.w1":"ವೀರ್ಯಾಣು ಮತ್ತು ಅಂಡಾಣು ಸೇರದಂತೆ ತಡೆಯುತ್ತವೆ; ಕಾಂಡೋಮ್ ಲೈಂಗಿಕ ರೋಗಗಳಿಂದಲೂ ರಕ್ಷಿಸುತ್ತದೆ",
  "m.c2":"ಗರ್ಭಾಶಯದೊಳಗಿನ ಸಾಧನಗಳು","m.e2":"ತಾಮ್ರ ಬಿಡುಗಡೆ, ಹಾರ್ಮೋನು ಬಿಡುಗಡೆ ಸಾಧನಗಳು","m.w2":"ವೈದ್ಯರು ಗರ್ಭಾಶಯದಲ್ಲಿ ಇಡುತ್ತಾರೆ; ವೀರ್ಯಾಣುಗಳ ಚಲನೆ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ ಅಥವಾ ಗರ್ಭಾಶಯವನ್ನು ಅನನುಕೂಲವಾಗಿಸುತ್ತವೆ",
  "m.c3":"ಮಾತ್ರೆಗಳು (ಹಾರ್ಮೋನು)","m.e3":"ಪ್ರೊಜೆಸ್ಟೋಜೆನ್ ಅಥವಾ ಪ್ರೊಜೆಸ್ಟೋಜೆನ್-ಈಸ್ಟ್ರೋಜೆನ್ ಮಾತ್ರೆಗಳು","m.w3":"ಹಾರ್ಮೋನುಗಳು ಅಂಡೋತ್ಸರ್ಜನೆ ಮತ್ತು ಅಂತರ್ಸ್ಥಾಪನೆಯನ್ನು ತಡೆಯುತ್ತವೆ",
  "m.c4":"ಚುಚ್ಚುಮದ್ದು ಮತ್ತು ಒಳನಾಟಿಗಳು","m.e4":"ಹಾರ್ಮೋನು ಚುಚ್ಚುಮದ್ದು, ಚರ್ಮದಡಿ ಒಳನಾಟಿಗಳು","m.w4":"ಅದೇ ಹಾರ್ಮೋನುಗಳು, ಹೆಚ್ಚು ಕಾಲ ಪರಿಣಾಮ",
  "m.c5":"ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು","m.e5":"ವ್ಯಾಸೆಕ್ಟಮಿ (ಪುರುಷ), ಟ್ಯೂಬೆಕ್ಟಮಿ (ಸ್ತ್ರೀ)","m.w5":"ಶಾಶ್ವತ: ಲಿಂಗಾಣುಗಳ ದಾರಿಯನ್ನು ಮುಚ್ಚುತ್ತವೆ",
  "m.note":"72 ಗಂಟೆಗಳೊಳಗಿನ ತುರ್ತು ವಿಧಾನಗಳೂ ಇವೆ. ಪ್ರತಿ ವಿಧಾನವನ್ನು ವೈದ್ಯರೊಂದಿಗೆ ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತದೆ; ವೈದ್ಯಕೀಯ ಸಲಹೆಯಿಲ್ಲದೆ ಯಾವುದೂ ಇಲ್ಲ.",
  "c.st":"ಸಾಮಾನ್ಯ ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ರೋಗಗಳು","s.b":"ಬ್ಯಾಕ್ಟೀರಿಯಾ","s.v":"ವೈರಸ್","s.p":"ಪ್ರೊಟೊಜೋವಾ",
  "s.n0":"ಗೊನೊರಿಯಾ","s.n1":"ಸಿಫಿಲಿಸ್","s.n2":"ಕ್ಲಮೈಡಿಯಾಸಿಸ್","s.n3":"ಜನನಾಂಗ ಹರ್ಪಿಸ್","s.n4":"ಜನನಾಂಗ ನರಹುಲಿ","s.n5":"ಹೆಪಟೈಟಿಸ್-ಬಿ","s.n6":"ಎಚ್‌ಐವಿ/ಏಡ್ಸ್","s.n7":"ಟ್ರೈಕೊಮೋನಿಯಾಸಿಸ್",
  "s.ph":"ತಡೆ: ಎಲ್ಲರೂ ತಿಳಿಯಬೇಕಾದದ್ದು","s.p0":"ಅಪರಿಚಿತ ಅಥವಾ ಹಲವು ಸಂಗಾತಿಗಳನ್ನು ತಪ್ಪಿಸಿ; ಕಾಂಡೋಮ್ ಬಳಸಿ","s.p1":"ಸೂಜಿ, ಸಿರಿಂಜ್, ರೇಜರ್ ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ","s.p2":"ರಕ್ತ ವರ್ಗಾವಣೆಗೆ ರಕ್ತವನ್ನು ಪರೀಕ್ಷಿಸಲೇಬೇಕು","s.p3":"ಲಸಿಕೆ ಹೆಪಟೈಟಿಸ್-ಬಿ ಯಿಂದ ರಕ್ಷಿಸುತ್ತದೆ","s.p4":"ಯಾವುದೇ ಸಂದೇಹವಿದ್ದರೂ ಬೇಗ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಕಂಡು ಪೂರ್ಣ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ",
  "s.cure":"ಹಲವು ರೋಗಗಳಲ್ಲಿ ಆರಂಭದಲ್ಲಿ ಲಕ್ಷಣಗಳು ಕಡಿಮೆ; ಚಿಕಿತ್ಸೆ ಇಲ್ಲದಿದ್ದರೆ ಬಂಜೆತನ ಉಂಟಾಗಬಹುದು. ಹೆಪಟೈಟಿಸ್-ಬಿ, ಜನನಾಂಗ ಹರ್ಪಿಸ್, ಎಚ್‌ಐವಿ ಬಿಟ್ಟು, ಬೇಗ ಚಿಕಿತ್ಸೆಯಿಂದ ಇವು ಗುಣವಾಗುತ್ತವೆ.",
  "c.art":"ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು","a.n0":"ಪ್ರನಾಳ ನಿಷೇಚನ ಮತ್ತು ಭ್ರೂಣ ವರ್ಗಾವಣೆ (ಪ್ರನಾಳ ಶಿಶು)","a.w0":"ಪ್ರಯೋಗಾಲಯದ ತಟ್ಟೆಯಲ್ಲಿ ಅಂಡಾಣು ನಿಷೇಚನ; ಆರಂಭಿಕ ಭ್ರೂಣವನ್ನು ತಾಯಿಯಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ",
  "a.n1":"ಯುಗ್ಮಜ ಅಂಡನಾಳ ವರ್ಗಾವಣೆ","a.w1":"ಯುಗ್ಮಜ ಅಥವಾ 8 ಕೋಶಗಳವರೆಗಿನ ಭ್ರೂಣ ಅಂಡನಾಳಕ್ಕೆ","a.n2":"ಗರ್ಭಾಶಯದೊಳಗಿನ ವರ್ಗಾವಣೆ","a.w2":"8 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೋಶಗಳ ಭ್ರೂಣ ಗರ್ಭಾಶಯಕ್ಕೆ",
  "a.n3":"ಕೋಶದ್ರವ್ಯದೊಳಗೆ ವೀರ್ಯಾಣು ಚುಚ್ಚುವಿಕೆ","a.w3":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ವೀರ್ಯಾಣುವನ್ನು ನೇರವಾಗಿ ಅಂಡಾಣುವಿನೊಳಗೆ ಚುಚ್ಚಲಾಗುತ್ತದೆ","a.n4":"ಕೃತಕ ವೀರ್ಯಸೇಚನ","a.w4":"ವೀರ್ಯಾಣುಗಳ ಸಂಖ್ಯೆ ಕಡಿಮೆ ಇದ್ದಾಗ ವೈದ್ಯರು ವೀರ್ಯಾಣುಗಳನ್ನು ಗರ್ಭಾಶಯದಲ್ಲಿ ಇಡುತ್ತಾರೆ",
  "a.bh":"ಕಾನೂನು: ಲಿಂಗ ನಿರ್ಧಾರ ನಿಷೇಧ","a.ban":"ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ ಭ್ರೂಣದ ಸುತ್ತಲಿನ ದ್ರವವನ್ನು ವರ್ಣತಂತು ದೋಷಗಳಿಗಾಗಿ ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಭಾರತದಲ್ಲಿ ಇದರಿಂದ ಭ್ರೂಣದ ಲಿಂಗ ತಿಳಿಯುವುದು ಕಾನೂನಿನಂತೆ ನಿಷೇಧ; ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆ ತಡೆಯಲು.",
  "a.note":"ಇವು ದುಬಾರಿ, ತಜ್ಞರು ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ; ಬಂಜೆತನದ ಕಾರಣ ಯಾವ ಸಂಗಾತಿಯಲ್ಲೂ ಇರಬಹುದು.",
  "c.pop":"ಜನಸಂಖ್ಯೆ (ಮಿಲಿಯನ್)","c.yrs":"ವರ್ಷಗಳು","c.stable":"ಶೂನ್ಯ ಬೆಳವಣಿಗೆ (b = d)","c.r":"r = ({b} − {d}) ÷ 1000 = {r} %","c.P":"{t} ವರ್ಷಗಳ ನಂತರ: {P} ಮಿಲಿಯನ್","c.dt":"ಸುಮಾರು {dt} ವರ್ಷಗಳಲ್ಲಿ ದ್ವಿಗುಣ","c.nodbl":"ದ್ವಿಗುಣವಿಲ್ಲ: ಸ್ಥಿರ ಅಥವಾ ಇಳಿಕೆ",
  "c.unit":"b, d: ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000 ಜನಕ್ಕೆ","c.note":"ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ; ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {P0} ಮಿಲಿಯನ್ ಜನಸಂಖ್ಯೆ, ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000 ಕ್ಕೆ ಜನನ ದರ {b}, ಮರಣ ದರ {d}. ಬೆಳವಣಿಗೆ ದರ ಮತ್ತು {t} ವರ್ಷಗಳ ನಂತರದ ಜನಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"r = ವರ್ಷಕ್ಕೆ {r} %; ಸುಮಾರು {P} ಮಿಲಿಯನ್",
  "q2":"ಒಂದು ದೇಶದಲ್ಲಿ ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000 ಕ್ಕೆ ಜನನ ದರ {b}, ಮರಣ ದರ {d}. ಅದರ ಬೆಳವಣಿಗೆ ದರ ಮತ್ತು 70 ರ ನಿಯಮದಿಂದ ದ್ವಿಗುಣ ಕಾಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a2":"ವರ್ಷಕ್ಕೆ {r} %; ಸುಮಾರು {dt} ವರ್ಷಗಳಲ್ಲಿ ದ್ವಿಗುಣ",
  "q3":"ಇದು ಜನನ ನಿಯಂತ್ರಣದ ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರುತ್ತದೆ: {it}?",
  "s3a":"ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: {w}","s3b":"→ {c}",
  "q4":"ಒಂದು ರಾಜ್ಯದಲ್ಲಿ {P} ಮಿಲಿಯನ್ ಜನರಿದ್ದಾರೆ, ವರ್ಷಕ್ಕೆ ಪ್ರತಿ 1000 ಕ್ಕೆ ಜನನ ದರ {b}, ಮರಣ ದರ {d}. ಒಂದು ವರ್ಷದಲ್ಲಿ ಎಷ್ಟು ಜನ ಸೇರುತ್ತಾರೆ, ಯಾವ ಜನನ ದರದಲ್ಲಿ ಬೆಳವಣಿಗೆ ಶೂನ್ಯ?",
  "s4b":"ಜನನ ದರ = ಮರಣ ದರ = {d} ಆದಾಗ ಶೂನ್ಯ ಬೆಳವಣಿಗೆ","a4":"ವರ್ಷಕ್ಕೆ ಸುಮಾರು {x} ಮಿಲಿಯನ್; ಜನನ ದರ ಪ್ರತಿ 1000 ಕ್ಕೆ {d}",
  "it.0":"ಮಾತ್ರೆ","it.1":"ಕಾಂಡೋಮ್","it.2":"ತಾಮ್ರ ಬಿಡುಗಡೆ ಸಾಧನ","it.3":"ವ್ಯಾಸೆಕ್ಟಮಿ","it.4":"ಟ್ಯೂಬೆಕ್ಟಮಿ","it.5":"ಸ್ತನ್ಯಪಾನ ಋತುರಹಿತತೆ","it.6":"ಚರ್ಮದಡಿ ಒಳನಾಟಿ","it.7":"ಆವರ್ತಕ ಸಂಯಮ","it.8":"ಡಯಾಫ್ರಮ್",
  "t5":"ವೈದ್ಯಕೀಯ ಗರ್ಭಪಾತ (ಎಂಟಿಪಿ): ಪೂರ್ಣಾವಧಿಗೆ ಮೊದಲು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಅಥವಾ ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಗರ್ಭವನ್ನು ಕೊನೆಗೊಳಿಸುವುದು. ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆಯಂತಹ ದುರುಪಯೋಗ ತಡೆಯಲು ಭಾರತ 1971ರಲ್ಲಿ ಕಟ್ಟುನಿಟ್ಟಿನ ಷರತ್ತುಗಳೊಂದಿಗೆ (2017ರಲ್ಲಿ ತಿದ್ದುಪಡಿ) ಇದನ್ನು ಕಾನೂನುಬದ್ಧಗೊಳಿಸಿತು. ಗರ್ಭ ಮುಂದುವರಿದರೆ ತಾಯಿ ಅಥವಾ ಭ್ರೂಣಕ್ಕೆ ಹಾನಿಯಾಗುವಾಗ, ಅಥವಾ ಗರ್ಭನಿರೋಧಕ ವಿಫಲವಾದಾಗ ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ; ಮೊದಲ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ (12 ವಾರಗಳವರೆಗೆ) ಮಾತ್ರ ತುಲನಾತ್ಮಕವಾಗಿ ಸುರಕ್ಷಿತ, ಅರ್ಹ ವೈದ್ಯರೇ ಮಾಡಬೇಕು.","t6":"ಬಂಜೆತನಕ್ಕೆ ದೈಹಿಕ, ಜನ್ಮಜಾತ, ರೋಗ, ಔಷಧ ಅಥವಾ ಮಾನಸಿಕ ಕಾರಣಗಳಿರಬಹುದು, ಯಾವುದೇ ಸಂಗಾತಿಯಲ್ಲಿ; ವಿಶೇಷ ಚಿಕಿತ್ಸಾಲಯಗಳು ಅದನ್ನು ಪತ್ತೆಹಚ್ಚಿ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತವೆ. ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರಗಳು: ಐವಿಎಫ್ ಮತ್ತು ಭ್ರೂಣ ವರ್ಗಾವಣೆ (ಜಿಫ್ಟ್: 8 ಕೋಶಗಳವರೆಗೆ ಅಂಡನಾಳಕ್ಕೆ; ಐಯುಟಿ: 8ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೋಶಗಳು ಗರ್ಭಾಶಯಕ್ಕೆ), ಗಿಫ್ಟ್ (ದಾನಿಯ ಅಂಡಾಣು ಅಂಡನಾಳಕ್ಕೆ), ಇಕ್ಸಿ (ವೀರ್ಯಾಣುವನ್ನು ಅಂಡಾಣುವಿನೊಳಗೆ ಚುಚ್ಚುವುದು) ಮತ್ತು ಕೃತಕ ಗರ್ಭಧಾರಣೆ (ಐಯುಐ). ದತ್ತು ಇನ್ನೊಂದು ಆಯ್ಕೆ.",
  "t7":"ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್: ಸ್ವಲ್ಪ ಉಲ್ಬದ್ರವ ತೆಗೆದು ಭ್ರೂಣದ ಕೋಶಗಳಲ್ಲಿ ಆನುವಂಶಿಕ ಅಸ್ವಸ್ಥತೆ ಮತ್ತು ವರ್ಣತಂತು ಅಸಹಜತೆಗಳನ್ನು ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ. ಭ್ರೂಣದ ಲಿಂಗ ತಿಳಿಯಲು ಇದರ ದುರುಪಯೋಗವಾದ್ದರಿಂದ, ಭಾರತದಲ್ಲಿ ಈ ಪರೀಕ್ಷೆಯಿಂದ ಲಿಂಗ ನಿರ್ಧಾರ ಕಾನೂನಿನಡಿ ನಿಷೇಧ.","q5":"ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ ತಂತ್ರ: ಇದು ಯಾವ ವಿಧಾನ? {w}",
  "s5a":"ಏನು ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ (ಅಂಡಾಣು, ಯುಗ್ಮಜ, ಭ್ರೂಣ ಅಥವಾ ವೀರ್ಯಾಣು) ಮತ್ತು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ ಎಂದು ನೋಡಿ.","aw.0":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅಂಡಾಣುವನ್ನು ವೀರ್ಯಾಣುಗಳಿಂದ ಫಲೀಕರಿಸಿ, ಆರಂಭಿಕ ಭ್ರೂಣವನ್ನು ತಾಯಿಗೆ ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ.",
  "aw.1":"8 ಕೋಶಗಳವರೆಗಿನ ಯುಗ್ಮಜ ಅಥವಾ ಆರಂಭಿಕ ಭ್ರೂಣವನ್ನು ಅಂಡನಾಳಕ್ಕೆ ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ.","aw.2":"8ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೋಶಗಳ ಭ್ರೂಣವನ್ನು ಗರ್ಭಾಶಯಕ್ಕೆ ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ.",
  "aw.3":"ಅಂಡಾಣು ಉತ್ಪಾದಿಸಲಾಗದ ಆದರೆ ಫಲೀಕರಣಕ್ಕೆ ಸೂಕ್ತ ಪರಿಸರ ಒದಗಿಸಬಲ್ಲ ಮಹಿಳೆಯ ಅಂಡನಾಳಕ್ಕೆ ದಾನಿಯ ಅಂಡಾಣುವನ್ನು ವರ್ಗಾಯಿಸಲಾಗುತ್ತದೆ.","aw.4":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ವೀರ್ಯಾಣುವನ್ನು ನೇರವಾಗಿ ಅಂಡಾಣುವಿನೊಳಗೆ ಚುಚ್ಚಲಾಗುತ್ತದೆ.",
  "aw.5":"ಪುರುಷ ಸಂಗಾತಿಯಲ್ಲಿ ವೀರ್ಯಾಣು ಸಂಖ್ಯೆ ಕಡಿಮೆಯಿದ್ದಾಗ ವೈದ್ಯರು ವೀರ್ಯವನ್ನು ಕೃತಕವಾಗಿ ಯೋನಿ ಅಥವಾ ಗರ್ಭಾಶಯಕ್ಕೆ ಸೇರಿಸುತ್ತಾರೆ.","sw.0":"ದೇಹದ ಹೊರಗೆ ಫಲೀಕರಣ, ನಂತರ ಭ್ರೂಣ ವರ್ಗಾವಣೆ.",
  "sw.1":"ಯುಗ್ಮಜ → ಅಂಡನಾಳ, 8 ಕೋಶಗಳವರೆಗೆ.","sw.2":"8ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೋಶಗಳು → ಗರ್ಭಾಶಯ.",
  "sw.3":"ಲಿಂಗಾಣು (ಅಂಡಾಣು) → ಅಂಡನಾಳ.","sw.4":"ವೀರ್ಯಾಣುವನ್ನು ಅಂಡಾಣುವಿನ ಕೋಶದ್ರವ್ಯಕ್ಕೆ ಚುಚ್ಚಲಾಗಿದೆ.",
  "sw.5":"ವೈದ್ಯರು ಕೃತಕವಾಗಿ ವೀರ್ಯ ಸೇರಿಸಿದ್ದಾರೆ.","an.0":"ಐವಿಎಫ್ ಮತ್ತು ಭ್ರೂಣ ವರ್ಗಾವಣೆ (ಪ್ರನಾಳ ಶಿಶು)",
  "an.1":"ಜಿಫ್ಟ್","an.2":"ಐಯುಟಿ",
  "an.3":"ಗಿಫ್ಟ್","an.4":"ಇಕ್ಸಿ",
  "an.5":"ಕೃತಕ ಗರ್ಭಧಾರಣೆ (ಐಯುಐ)","s6a":"ಪಠ್ಯಪುಸ್ತಕದ ಪದಗಳಲ್ಲಿ ಉತ್ತರಿಸಿ; ಇವು ಅರ್ಹ ವೈದ್ಯರು ಮಾತ್ರ ಮಾಡುವ ವೈದ್ಯಕೀಯ ಪ್ರಕ್ರಿಯೆಗಳು.",
  "q6.0":"ವೈದ್ಯಕೀಯ ಗರ್ಭಪಾತ (ಎಂಟಿಪಿ) ಎಂದರೇನು, ಯಾವ ಅವಧಿಯಲ್ಲಿ ತುಲನಾತ್ಮಕವಾಗಿ ಸುರಕ್ಷಿತ?","s6.0":"ಪೂರ್ಣಾವಧಿಗೆ ಮೊದಲು ಉದ್ದೇಶಪೂರ್ವಕ ಅಥವಾ ಸ್ವಯಂಪ್ರೇರಿತ ಗರ್ಭ ಸಮಾಪ್ತಿ; ಭಾರತದಲ್ಲಿ 1971ರಲ್ಲಿ ಕಟ್ಟುನಿಟ್ಟಿನ ಷರತ್ತುಗಳೊಂದಿಗೆ ಕಾನೂನುಬದ್ಧ (2017ರಲ್ಲಿ ತಿದ್ದುಪಡಿ).",
  "a6.0":"ಪೂರ್ಣಾವಧಿಗೆ ಮೊದಲು ಸಮಾಪ್ತಿ; ಮೊದಲ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ (12 ವಾರಗಳವರೆಗೆ) ತುಲನಾತ್ಮಕವಾಗಿ ಸುರಕ್ಷಿತ","q6.1":"ಕಾನೂನು ಎಂಟಿಪಿಗೆ ಕಟ್ಟುನಿಟ್ಟಿನ ಷರತ್ತುಗಳನ್ನು ಏಕೆ ವಿಧಿಸುತ್ತದೆ?",
  "s6.1":"ದುರುಪಯೋಗ, ವಿಶೇಷವಾಗಿ ಅಕ್ರಮ ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆ ತಡೆಯಲು; ಅರ್ಹ ವೈದ್ಯಕೀಯ ತಜ್ಞರೇ ಮಾಡಬೇಕು.","a6.1":"ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆ ಮತ್ತು ಅಸುರಕ್ಷಿತ ಪ್ರಕ್ರಿಯೆಗಳಂತಹ ದುರುಪಯೋಗ ತಡೆಯಲು",
  "q6.2":"ವೈದ್ಯಕೀಯದಲ್ಲಿ ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ ಅನ್ನು ಯಾವುದಕ್ಕೆ ಬಳಸುತ್ತಾರೆ?","s6.2":"ಉಲ್ಬದ್ರವದ ಮಾದರಿಯಲ್ಲಿ ಭ್ರೂಣದ ಕೋಶಗಳಿರುತ್ತವೆ.",
  "a6.2":"ಭ್ರೂಣದಲ್ಲಿ ಆನುವಂಶಿಕ ಅಸ್ವಸ್ಥತೆ ಮತ್ತು ವರ್ಣತಂತು ಅಸಹಜತೆ ಪರೀಕ್ಷಿಸಲು","q6.3":"ಭಾರತದಲ್ಲಿ ಲಿಂಗ ನಿರ್ಧಾರಕ್ಕಾಗಿ ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ ಏಕೆ ನಿಷೇಧಿತ?",
  "s6.3":"ಈ ಪರೀಕ್ಷೆಯ ದುರುಪಯೋಗ ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆಗೆ ಕಾರಣವಾಯಿತು; ನಿಷೇಧ ಹೆಣ್ಣುಮಕ್ಕಳನ್ನು ಮತ್ತು ಲಿಂಗಾನುಪಾತವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.","a6.3":"ಹೆಣ್ಣು ಭ್ರೂಣಹತ್ಯೆ ತಡೆಯಲು (ಲಿಂಗ ನಿರ್ಧಾರಕ್ಕೆ ಶಾಸನಬದ್ಧ ನಿಷೇಧ)"
 }
},
kw:{
  en:{law:["reproductive health","population stabilisation","population stabilization","birth control","contracepti","family planning","sexually transmitted","assisted reproductive","amniocentesis","birth rate","death rate"],
    ex:{census:["census","india's population","population explosion"],methods:["birth control","contracepti","family planning","copper-t","copper t","iud","vasectomy","tubectomy"],sti:["sexually transmitted"," sti "," stis "," std "," stds ","hepatitis b","hiv/aids"],ivf:["ivf","test tube baby","test-tube baby","assisted reproductive","amniocentesis","icsi","zift","infertility","sex determination"]},
    param:{b:["birth"],d:["death"],t:["years"]},
    rh:["reproductive health","population stabili","population explosion","birth control","contracepti","family planning","sexually transmitted"," sti "," stis "," std "," stds ","ivf","in vitro fertili","test tube baby","test-tube baby","assisted reproductive","icsi","zift","amniocentesis","female foeticide","sex determination","birth rate","death rate","infertility","vasectomy","tubectomy"],
    bil:["billion"],cro:["crore"],mil:["million"],yrs:["year","yr"],bth:["birth"],dth:["death","mortality"],perw:["per"]},
  es:{law:["salud reproductiva","estabilización de la población","control de la natalidad","anticoncept","planificación familiar","transmisión sexual","reproducción asistida","amniocentesis","natalidad","mortalidad"],
    ex:{census:["censo","población de la india"],methods:["anticoncept","planificación familiar","diu","vasectomía","ligadura de trompas","métodos por categorías"],sti:["transmisión sexual","hepatitis b","vih"],ivf:["fiv","bebé probeta","reproducción asistida","amniocentesis","infertilidad","determinación del sexo"]},
    param:{b:["natalidad"],d:["mortalidad"],t:["años"]},
    rh:["salud reproductiva","estabilización de la población","control de la natalidad","anticoncept","planificación familiar","transmisión sexual","fiv","bebé probeta","reproducción asistida","amniocentesis","feticidio","determinación del sexo","natalidad","mortalidad","infertilidad","vasectomía"],
    bil:["mil millones"],cro:["crore"],mil:["millones","millón"],yrs:["año"],bth:["natalidad"],dth:["mortalidad"],perw:["por"]},
  hi:{law:["जनन स्वास्थ्य","जनसंख्या स्थिरीकरण","जन्म नियंत्रण","गर्भनिरोध","परिवार नियोजन","यौन संचारित","सहायक जनन","उल्ववेधन","जन्म दर","मृत्यु दर"],
    ex:{census:["जनगणना","जनसंख्या विस्फोट"],methods:["जन्म नियंत्रण","गर्भनिरोध","परिवार नियोजन","शुक्रवाहक उच्छेदन","डिंबवाहिनी उच्छेदन"],sti:["यौन संचारित","एचआईवी","एड्स"],ivf:["आईवीएफ","पात्रे निषेचन","परखनली शिशु","सहायक जनन","उल्ववेधन","बंध्यता","लिंग निर्धारण"]},
    param:{b:["जन्म"],d:["मृत्यु"],t:["वर्ष"]},
    rh:["जनन स्वास्थ्य","जनसंख्या स्थिरीकरण","जनसंख्या विस्फोट","जन्म नियंत्रण","गर्भनिरोध","परिवार नियोजन","यौन संचारित","आईवीएफ","पात्रे निषेचन","परखनली शिशु","सहायक जनन","उल्ववेधन","भ्रूण हत्या","लिंग निर्धारण","जन्म दर","मृत्यु दर","बंध्यता"],
    bil:["अरब"],cro:["करोड़","करोड"],mil:["मिलियन"],yrs:["वर्ष","साल"],bth:["जन्म"],dth:["मृत्यु"],perw:["प्रति"]},
  te:{law:["ప్రత్యుత్పత్తి ఆరోగ్య","జనాభా స్థిరీకరణ","జనన నియంత్రణ","గర్భనిరోధ","కుటుంబ నియంత్రణ","లైంగిక సంక్రమణ","సహాయక ప్రత్యుత్పత్తి","ఆమ్నియోసెంటెసిస్","జనన రేటు","మరణ రేటు"],
    ex:{census:["జనగణన","జనాభా విస్ఫోటనం"],methods:["జనన నియంత్రణ","గర్భనిరోధ","కుటుంబ నియంత్రణ","వ్యాసెక్టమీ","ట్యూబెక్టమీ"],sti:["లైంగిక సంక్రమణ","హెచ్ఐవి","ఎయిడ్స్"],ivf:["ఐవీఎఫ్","పాత్రలో ఫలదీకరణ","టెస్ట్ ట్యూబ్ బేబీ","సహాయక ప్రత్యుత్పత్తి","ఆమ్నియోసెంటెసిస్","వంధ్యత్వ","లింగ నిర్ధారణ"]},
    param:{b:["జనన"],d:["మరణ"],t:["సంవత్సరాలు"]},
    rh:["ప్రత్యుత్పత్తి ఆరోగ్య","జనాభా స్థిరీకరణ","జనన నియంత్రణ","గర్భనిరోధ","కుటుంబ నియంత్రణ","లైంగిక సంక్రమణ","ఐవీఎఫ్","పాత్రలో ఫలదీకరణ","టెస్ట్ ట్యూబ్ బేబీ","సహాయక ప్రత్యుత్పత్తి","ఆమ్నియోసెంటెసిస్","భ్రూణహత్య","లింగ నిర్ధారణ","జనన రేటు","మరణ రేటు","వంధ్యత్వ"],
    bil:["బిలియన్"],cro:["కోట్ల","కోటి"],mil:["మిలియన్"],yrs:["సంవత్సర","ఏళ్ళ"],bth:["జనన"],dth:["మరణ"],perw:["ప్రతి"]},
  ta:{law:["இனப்பெருக்க நலம்","மக்கள்தொகை நிலைப்படுத்தல்","பிறப்புக் கட்டுப்பாடு","கருத்தடை","குடும்ப நல","பால்வினை","துணை இனப்பெருக்க","பனிக்குடத் துளைப்பு","பிறப்பு வீதம்","இறப்பு வீதம்"],
    ex:{census:["கணக்கெடுப்பு","மக்கள்தொகை வெடிப்பு"],methods:["பிறப்புக் கட்டுப்பாடு","கருத்தடை","குடும்ப நல","வாசக்டமி","டியூபெக்டமி"],sti:["பால்வினை","ஹெச்ஐவி","எய்ட்ஸ்"],ivf:["ஐவிஎஃப்","சோதனைக் குழாய்","துணை இனப்பெருக்க","பனிக்குடத் துளைப்பு","மலட்டுத்தன்மை","பாலினம் அறி"]},
    param:{b:["பிறப்பு"],d:["இறப்பு"],t:["ஆண்டுகள்"]},
    rh:["இனப்பெருக்க நலம்","மக்கள்தொகை நிலைப்படுத்தல்","பிறப்புக் கட்டுப்பாடு","கருத்தடை","குடும்ப நல","பால்வினை","ஐவிஎஃப்","சோதனைக் குழாய்","துணை இனப்பெருக்க","பனிக்குடத் துளைப்பு","சிசுக் கொலை","பிறப்பு வீதம்","இறப்பு வீதம்","மலட்டுத்தன்மை"],
    bil:["பில்லியன்"],cro:["கோடி"],mil:["மில்லியன்"],yrs:["ஆண்டு"],bth:["பிறப்பு"],dth:["இறப்பு"],perw:["க்கு"]},
  kn:{law:["ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ","ಜನಸಂಖ್ಯೆ ಸ್ಥಿರೀಕರಣ","ಜನನ ನಿಯಂತ್ರಣ","ಗರ್ಭನಿರೋಧ","ಕುಟುಂಬ ಯೋಜನೆ","ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ","ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ","ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್","ಜನನ ದರ","ಮರಣ ದರ"],
    ex:{census:["ಜನಗಣತಿ","ಜನಸಂಖ್ಯಾ ಸ್ಫೋಟ"],methods:["ಜನನ ನಿಯಂತ್ರಣ","ಗರ್ಭನಿರೋಧ","ಕುಟುಂಬ ಯೋಜನೆ","ವ್ಯಾಸೆಕ್ಟಮಿ","ಟ್ಯೂಬೆಕ್ಟಮಿ"],sti:["ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ","ಎಚ್‌ಐವಿ","ಏಡ್ಸ್"],ivf:["ಐವಿಎಫ್","ಪ್ರನಾಳ","ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ","ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್","ಬಂಜೆತನ","ಲಿಂಗ ನಿರ್ಧಾರ"]},
    param:{b:["ಜನನ"],d:["ಮರಣ"],t:["ವರ್ಷ"]},
    rh:["ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ","ಜನಸಂಖ್ಯೆ ಸ್ಥಿರೀಕರಣ","ಜನನ ನಿಯಂತ್ರಣ","ಗರ್ಭನಿರೋಧ","ಕುಟುಂಬ ಯೋಜನೆ","ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ","ಐವಿಎಫ್","ಪ್ರನಾಳ","ನೆರವಿನ ಸಂತಾನೋತ್ಪತ್ತಿ","ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್","ಭ್ರೂಣಹತ್ಯೆ","ಲಿಂಗ ನಿರ್ಧಾರ","ಜನನ ದರ","ಮರಣ ದರ","ಬಂಜೆತನ"],
    bil:["ಬಿಲಿಯನ್"],cro:["ಕೋಟಿ"],mil:["ಮಿಲಿಯನ್"],yrs:["ವರ್ಷ"],bth:["ಜನನ"],dth:["ಮರಣ"],perw:["ಪ್ರತಿ"]}
}
});
})(window.TB);
