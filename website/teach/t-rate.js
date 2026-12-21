// Rate of Reaction (collision theory) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='rate', tx=TB.tr(ID);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// school model: rate ∝ concentration × surface area × 2^((T − 20) / 10) × catalyst; living catalysts (enzymes, bacteria) stop working when too hot
const fr=v=>v<0.001?'< 0.001':fmt(v);
const live=T=>1/(1+Math.exp((T-58)/3));
// everything that depends on the example: tb = time at 20 °C, ×1 concentration, 1 piece, no catalyst; F = catalyst factor; bio = enzyme/bacteria
function full(p,r,ex){ const F=p.cat==='✓'?ex.F:1, Fe=ex.bio==='cat'?1+(F-1)*live(p.T):F, B=ex.bio==='all'?live(p.T):1, R=r.base*Fe*B, time=ex.tb/R;
  return {F:Fe,B,R,time,u:ex.u}; }
TB.topic({
id:ID, subj:'chem', ord:6,
hint:[],
route:[{re:'\\b(reaction|reacts?|how fast does|speeds? up)\\b', kw:'rb', s:3}],
formula:'rate ∝ c × A × 2^(ΔT ÷ 10)',
params:{ T:{l:'p.T',u:'°C',min:0,max:100,step:1}, c:{l:'p.c',u:'×',min:0.1,max:5,step:0.1}, n:{l:'p.n',u:'',min:1,max:1000,step:1}, cat:{l:'p.cat',choice:['✗','✓']} },
examples:[
  {id:'tablet',set:{T:20,c:1,n:1,cat:'✗'},tb:60,u:'s',F:1,bio:''},
  {id:'milk',set:{T:30,c:1,n:1,cat:'✗'},tb:24,u:'h',F:4,bio:'all'},
  {id:'converter',set:{T:100,c:1,n:1000,cat:'✓'},tb:3e5,u:'s',F:1e4,bio:''},
  {id:'enzyme',set:{T:40,c:1,n:1,cat:'✓'},tb:7200,u:'s',F:20,bio:'cat'}
],
calc(p){ const fT=2**((p.T-20)/10), fA=Math.cbrt(p.n); return {fT,fA,base:p.c*fA*fT}; },
vals(p,r,ex){ const f=full(p,r,ex); return [[tx('v.T'),fmt(p.T)+' °C → × '+fmt(r.fT)],[tx('v.c'),'× '+fmt(p.c)],[tx('v.n'),fmt(p.n)+' → × '+fmt(r.fA)],[tx('v.cat'),p.cat+' → × '+fmt(f.F)+(f.B<0.99?' · × '+fmt(f.B,3):'')],
  [tx('v.rate'),'× '+fr(f.R)],[tx('v.time'),'≈ '+fmt(f.time)+' '+f.u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=full(p,r,ex), T=fmt(p.T), S=(k,v)=>tx('sw.'+k,v), un=f.u==='s'||f.u==='h'?S('u.'+f.u):f.u, cat=p.cat==='✓', out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const fx=fr(f.R), o={T,n:fmt(p.n),fT:fmt(r.fT),c:fmt(p.c),fA:fmt(r.fA),F:fr(f.F*f.B),B:fmt(f.B,3),R:fx.startsWith('< ')?S('lt',{x:fx.slice(2)}):fx,time:fmt(f.time),un};
  out.push(S(ex.id==='tablet'?(p.n>1?'ex.tabletN':'ex.tablet'):ex.id==='enzyme'?(cat?'ex.enzymeC':'ex.enzyme'):'ex.'+ex.id,o));
  out.push(S('bump'));
  out.push(S('temp',o));
  out.push(S('crowd',Object.assign({pieces:S(p.n>1?'pieces':'one',o),cat:S(cat?'cat':f.B<0.01?'killed':f.B<0.99?'weak':'nocat',o)},o))+' '+S(Math.abs(f.R-1)<0.005?'same':'mult',o));
  if((ex.bio==='all'||(ex.bio==='cat'&&cat))&&p.T>50) out.push(S('hot'));
  out.push(S(f.R<0.01?'doneNo':'done',o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const f=full(p,r,ex);
  return [tx('t1',{R:fr(f.R),time:fmt(f.time),u:f.u}),tx('t2',{fT:fmt(r.fT),c:fmt(p.c),fA:fmt(r.fA),F:fr(f.F*f.B)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const f=full(p,r,ex), K=p.T+273, spd=Math.sqrt(K/293)*(0.6+0.4*clamp(r.fT,0.25,8)/2);
  const pr=clamp((t%6)/4,0,1); // progress of the clock on the graph (holds at the end)
  // everyday setting (left)
  if(ex.id==='tablet'){ c.fillStyle='rgba(120,190,255,0.35)'; c.fillRect(50,140,120,180); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(46,110); c.lineTo(50,320); c.lineTo(170,320); c.lineTo(174,110); c.stroke();
    c.fillStyle='#fff'; if(p.n<=1){ c.beginPath(); c.ellipse(110,312,30,7,0,0,7); c.fill(); } else for(let k=0;k<20;k++) c.fillRect(60+((k*37)%100),310+(k%3)*3,4,4);
    c.fillStyle='rgba(255,255,255,0.8)'; const nb=clamp(Math.round(3+3*Math.log2(f.R+1)),2,24); for(let k=0;k<nb;k++){ const y=310-((t*(40+20*Math.log2(f.R+1))+k*29)%170); c.beginPath(); c.arc(62+((k*41)%96),y,3+(k%3),0,7); c.fill(); } }
  else if(ex.id==='milk'){ if(p.T<12){ c.strokeStyle='#90caf9'; c.lineWidth=4; c.strokeRect(30,80,160,260); c.fillStyle='rgba(144,202,249,0.15)'; c.fillRect(30,80,160,260); } else { c.fillStyle='#8d6e63'; c.fillRect(20,318,180,10); }
    c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(70,170); c.lineTo(150,170); c.lineTo(145,315); c.lineTo(75,315); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke();
    c.fillStyle='#e0d8b0'; const cl=Math.round(pr*8*clamp(Math.log2(f.R+1),0.3,3)/3); for(let k=0;k<cl;k++){ c.beginPath(); c.arc(85+((k*23)%55),300-((k*17)%110),6,0,7); c.fill(); } }
  else if(ex.id==='converter'){ c.fillStyle='#616161'; c.fillRect(20,200,50,24); c.fillRect(150,200,60,24); c.fillStyle='#9e9e9e'; rr(c,60,170,100,84,10); c.fill();
    c.strokeStyle='#424242'; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(66+k*16,174); c.lineTo(66+k*16,250); c.stroke(); }
    for(let k=0;k<6;k++){ const x=((t*60+k*40)%240)-20, y=212+6*Math.sin(t*3+k), clean=x>160&&p.cat==='✓'&&f.R>50; c.fillStyle=x<60?'rgba(90,90,90,0.8)':clean?'rgba(220,240,255,0.7)':'rgba(120,120,120,0.7)'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); } }
  else { c.fillStyle='#90caf9'; c.beginPath(); c.moveTo(60,110); c.lineTo(160,110); c.lineTo(195,150); c.lineTo(172,170); c.lineTo(160,160); c.lineTo(160,320); c.lineTo(60,320); c.lineTo(60,160); c.lineTo(48,170); c.lineTo(25,150); c.closePath(); c.fill();
    const st=clamp(1-pr*clamp(Math.log2(f.R+1)/6,0.15,1),0.05,1); c.fillStyle='rgba(121,85,72,0.85)'; c.beginPath(); c.ellipse(110,230,40*st,28*st,0,0,7); c.fill(); }
  // particle view (middle)
  const bx=220, by=60, bw=340, bh=270; c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,14); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('c.box'),bx+bw/2,by+16,bw-20);
  const k=clamp(Math.round(Math.cbrt(p.n)),1,10), gap=k>1?4:0, sw=(bw-40-gap*(k-1))/k, sh=clamp(40/k,8,40), sy=by+bh-14-sh;
  c.fillStyle='#ffb347'; for(let i=0;i<k;i++) c.fillRect(bx+20+i*(sw+gap),sy,sw,sh);
  if(p.cat==='✓'&&ex.F>1){ c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([4,4]); c.beginPath(); c.moveTo(bx+16,sy-6); c.lineTo(bx+bw-16,sy-6); c.stroke(); c.setLineDash([]); }
  const np=clamp(Math.round(8*p.c),2,40); c.fillStyle=THEME.vel;
  for(let i=0;i<np;i++){ const sx=(i*0.618)%1, s2=(i*0.414)%1, vx=0.6+((i*13)%7)/7, vy=0.5+((i*29)%5)/5;
    const fx=Math.abs(((sx+t*vx*0.25*spd)%2+2)%2-1), fy=Math.abs(((s2+t*vy*0.25*spd)%2+2)%2-1);
    c.beginPath(); c.arc(bx+16+fx*(bw-32),by+34+fy*(sy-by-44),5,0,7); c.fill(); }
  const ns=clamp(Math.round(2+2*Math.log2(f.R+1)),1,16), tick=Math.floor(t*7);
  for(let i=0;i<ns;i++){ const q=((tick*7919+i*104729)%1000)/1000, x=bx+20+q*(bw-40), y=sy-3; c.strokeStyle=THEME.gold; c.lineWidth=2;
    for(let a=0;a<6;a++){ const an=a*Math.PI/3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(an)*9,y+Math.sin(an)*9); c.stroke(); } }
  if(p.cat==='✓'&&ex.F>1) label(c,tx('c.cat'),bx+bw/2,sy-24,THEME.good,13);
  // graph: amount reacted against time; dashed = the slow start (20 °C, ×1, one piece, no catalyst)
  const gx=610, gy=60, gw=320, gh=270, tmax=f.time*1.6, Xg=v=>gx+30+(gw-50)*v/tmax, Yg=v=>gy+gh-40-(gh-80)*v;
  c.fillStyle=THEME.panel; rr(c,gx,gy,gw,gh,14); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx+30,gy+30); c.lineTo(gx+30,gy+gh-40); c.lineTo(gx+gw-16,gy+gh-40); c.stroke();
  const curve=(T0,col,dash,upto)=>{ c.strokeStyle=col; c.lineWidth=3; c.setLineDash(dash); c.beginPath(); for(let j=0;j<=60;j++){ const v=tmax*upto*j/60; const y=1-Math.exp(-3*v/T0); j?c.lineTo(Xg(v),Yg(y)):c.moveTo(Xg(v),Yg(y)); } c.stroke(); c.setLineDash([]); };
  curve(ex.tb,THEME.muted,[6,6],1); curve(f.time,THEME.force,[],Math.max(0.02,pr));
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.time',{u:f.u}),gx+gw/2,gy+gh-18,gw-20);
  c.save(); c.translate(gx+16,gy+gh/2-10); c.rotate(-Math.PI/2); c.fillText(tx('c.done'),0,0,gh-80); c.restore();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.slow'),gx+gw/2,gy+16,gw-20);
  // factor bars (bottom)
  const rows=[[tx('v.T'),r.fT],[tx('v.c'),p.c],[tx('v.n'),r.fA],[tx('v.cat'),f.F*f.B]];
  c.fillStyle=THEME.panel; rr(c,20,348,560,180,14); c.fill();
  rows.forEach(([n,v],i)=>{ const y=374+i*40, w=clamp(50*(Math.log10(v)+1),4,240); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(n,36,y,180);
    c.fillStyle=v>=1?THEME.good:THEME.fric; c.fillRect(226,y-11,w,22); c.fillStyle=THEME.ink; c.fillText('× '+fr(v),236+w,y,100); });
  c.fillStyle=THEME.panel; rr(c,600,348,340,180,14); c.fill();
  c.fillStyle=THEME.gold; c.font='800 26px '+CF; c.textAlign='center'; c.fillText(tx('c.rate',{R:fr(f.R)}),770,400,320);
  c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.fillText('t ≈ '+fmt(f.time)+' '+f.u,770,450,320);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('c.ref',{t:fmt(ex.tb),u:f.u}),770,494,320);
},
problems(p,r,ex){ const f=full(p,r,ex), p2=Object.assign({},p,{T:p.T+10}), T2=p.T+10, r2=this.calc(p2), f2=full(p2,r2,ex);
  const cur={from:true,q:tx('q1',{T:fmt(p.T),c:fmt(p.c),n:fmt(p.n),k:p.cat,time:fmt(f.time),u:f.u,T2:fmt(T2)}),
    steps:[tx('s1a',{R:fr(f.R),time:fmt(f.time),u:f.u}),tx('s1b',{T2:fmt(T2),R:fr(f2.R)}),`t = ${fmt(f.time)} × ${fr(f.R)} ÷ ${fr(f2.R)}`],ans:`t ≈ ${fmt(f2.time)} ${f.u}`};
  const t0=pick([80,120,160,240]), Ta=pick([20,30]), dT=pick([10,20,30]), kk=dT/10;
  const q2={q:tx('q2',{t:t0,T1:Ta,T2:Ta+dT}),steps:[tx('s2a',{d:dT,k:kk,f:2**kk}),`t = ${t0} ÷ ${2**kk}`],ans:`t ≈ ${fmt(t0/2**kk)} s`};
  const t3=pick([60,90,120]), fc=pick([2,3,4]);
  const q3={q:tx('q3',{t:t3,f:fc}),steps:[tx('s3a',{f:fc}),`t = ${t3} ÷ ${fc}`],ans:`t ≈ ${fmt(t3/fc)} s`};
  const s=pick([2,3,4,5]);
  const q4={q:tx('q4',{s}),steps:[tx('s4a',{s,N:s**3}),tx('s4b',{s,N:s**3,A:6*s*s,B:6*s**3}),tx('s4c',{B:6*s**3,A:6*s*s,s})],ans:tx('a4',{N:s**3,s})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, temps=[];
  nums.forEach(n=>{ const a=after(x,n); if(/^(°\s*c|℃|celsius)/.test(a)||n.kind==='angle'||x.has(a.slice(0,14),KW.temp)){ temps.push(n.v); n.kind=n.kind||'used'; }
    else if(!n.kind&&(KW.pieces||[]).some(w=>a.startsWith(w))){ setP('n',n.v); n.kind='used'; } });
  if(temps.length) setP('T',temps[temps.length-1]);
  if(x.has(q,KW.crushed)) setP('n',1000,tx('und.crushed')); else if(x.has(q,KW.whole)) setP('n',1,tx('und.whole'));
  if(x.has(q,KW.nocat)) setP('cat','✗'); else if(x.has(q,KW.cat)) setP('cat','✓'); },
tests:[
  ["en","antacid tablet crushed into powder in water at 20 °C","tablet",{"n":1000,"T":20}],
  ["en","milk turning sour on the table at 30 °C","milk",{"T":30}],
  ["en","now the milk in the fridge at 4 °C","milk",{"T":4}],
  ["en","catalytic converter with a catalyst at 100 °C","converter",{"T":100,"cat":"✓"}],
  ["en","how fast does an enzyme detergent remove a stain at 40 °C","enzyme",{"T":40}],
  ["es","leche que se agria a 30 °C","milk",{"T":30}],
  ["es","pastilla efervescente triturada en agua a 20 °C","tablet",{"n":1000,"T":20}],
  ["hi","दूध 30 °C पर खट्टा होता है","milk",{"T":30}],
  ["hi","डिटर्जेंट से कपड़े का दाग 40 डिग्री पर","enzyme",{"T":40}],
  ["te","పాలు 4 °C ఫ్రిజ్‌లో పుల్లగా మారడం","milk",{"T":4}],
  ["te","మాత్రను పొడి చేసి 20 °C నీటిలో వేస్తే","tablet",{"n":1000,"T":20}],
  ["ta","கேட்டலிடிக் கன்வர்ட்டர் 100 °C, வினையூக்கியுடன்","converter",{"T":100,"cat":"✓"}],
  ["ta","பால் 30 °C இல் புளிக்கிறது","milk",{"T":30}],
  ["kn","ಡಿಟರ್ಜೆಂಟ್ ಕಲೆ ತೆಗೆಯುವ ಕ್ರಿಯೆಯ ದರ 40 °C","enzyme",{"T":40}],
  ["kn","ಮಾತ್ರೆ ಪುಡಿ ಮಾಡಿ 20 °C ನೀರಿನಲ್ಲಿ","tablet",{"n":1000,"T":20}]
],
i18n:{
 en:{
  "sw.u.s":"seconds","sw.u.h":"hours","sw.lt":"less than {x}","sw.ex.tablet":"A fizzy tablet goes into water at {T} °C.","sw.ex.tabletN":"A fizzy tablet, crushed into {n} pieces, goes into water at {T} °C.","sw.ex.milk":"Milk is left out at {T} °C. Tiny living things (bacteria) in it slowly make it sour.","sw.ex.converter":"Car exhaust gas at {T} °C passes through a catalytic converter, which cleans out poisonous gas.","sw.ex.enzyme":"A shirt with a food stain is washed at {T} °C.","sw.ex.enzymeC":"A shirt with a food stain is washed at {T} °C with enzyme detergent.","sw.bump":"Particles react only when they <b>bump</b> into each other hard enough. More bumps every second means a <b>faster</b> reaction.","sw.temp":"Temperature: every 10 °C warmer roughly doubles the speed, because particles move faster. At {T} °C that gives × {fT}.","sw.crowd":"Crowding (concentration) gives × {c}; {pieces}; {cat}","sw.pieces":"{n} pieces (more surface to hit) give × {fA}","sw.one":"one whole piece gives × 1","sw.cat":"a <b>catalyst</b> (a helper that is not used up) gives × {F}.","sw.killed":"the heat has killed the bacteria: almost × 0.","sw.weak":"the heat weakens the bacteria: × {B}.","sw.nocat":"no catalyst: × 1.","sw.same":"Multiply them: × 1, the same speed as the slow start.","sw.mult":"Multiply them: about <b>{R} times</b> as fast as the slow start.","sw.hot":"But above about 55 °C living helpers (bacteria and enzymes) are damaged by heat and stop working.","sw.done":"So it finishes in about <b>{time} {un}</b>.","sw.doneNo":"So it finishes in about <b>{time} {un}</b>: in practice it hardly happens at all.","sw.try":"Try it: raise the temperature and watch the particles in the box move faster and the curve climb sooner.",
  "name":"Rate of Reaction","short":"rate ∝ collisions",
  "fsub":"collision theory: c = concentration, A = surface area; the rate roughly doubles for every 10 °C; a catalyst speeds it up without being used up",
  "idea":"Particles react only when they collide with enough energy. Hotter, more concentrated, more finely divided, or with a catalyst: more successful collisions every second, so a faster reaction.",
  "p.T":"temperature","p.c":"concentration (× normal)","p.n":"number of pieces","p.cat":"catalyst",
  "ex.tablet":"🫧 Fizzy tablet: whole vs crushed","ex.milk":"🥛 Milk souring: fridge vs table","ex.converter":"🚗 Car catalytic converter","ex.enzyme":"👕 Enzyme detergent on a stain",
  "v.T":"temperature","v.c":"concentration","v.n":"pieces (surface)","v.cat":"catalyst","v.rate":"rate (vs slow start)","v.time":"time to finish",
  "t1":"Now the reaction is × {R} as fast as the slow start, so it finishes in about {time} {u}.",
  "t2":"Why: temperature gives × {fT} (faster, harder hits), concentration × {c} (more hits), smaller pieces × {fA} (more surface to hit), catalyst × {F} (an easier path).",
  "t3":"Ask: a crushed tablet has the same mass as a whole one. Why does it fizz faster? (More surface, so more collisions every second.)",
  "t4.tablet":"An effervescent tablet makes CO₂ bubbles in water. Warm water or a crushed tablet finishes much sooner.",
  "t4.milk":"In a fridge (about 4 °C) milk keeps for days; on a warm table it sours in hours. A spoon of curd adds bacteria (living catalysts) and sets curd faster; boiling kills them.",
  "t4.converter":"The converter's honeycomb is coated with platinum-group metals: a huge surface plus a catalyst turns CO into CO₂ in the split second the exhaust spends inside. It works only once hot.",
  "t4.enzyme":"Detergent enzymes are catalysts that break down stains. Above about 55 °C they denature and stop working, so warm (not hot) washes suit them best.",
  "c.box":"particles colliding","c.cat":"catalyst surface","c.time":"time ({u}) →","c.done":"amount reacted →","c.slow":"- - - slow start: 20 °C, × 1, one piece, no catalyst",
  "c.rate":"rate × {R}","c.ref":"slow start: {t} {u}",
  "und.crushed":"crushed → 1000 pieces","und.whole":"whole → 1 piece",
  "q1":"On the board: {T} °C, concentration × {c}, {n} pieces, catalyst {k}: the reaction takes about {time} {u}. About how long will it take at {T2} °C?",
  "s1a":"Now: rate × {R}, time ≈ {time} {u}",
  "s1b":"At {T2} °C the model gives rate × {R}",
  "q2":"A reaction takes {t} s at {T1} °C. Using \"the rate doubles for every 10 °C\", about how long will it take at {T2} °C?",
  "s2a":"{d} °C hotter = {k} doublings: rate × {f}",
  "q3":"A tablet takes {t} s to react in an acid. About how long will it take if the acid is {f} times as concentrated (same temperature)?",
  "s3a":"{f} times the concentration → about {f} times as many collisions every second",
  "q4":"A {s} cm cube of chalk is cut into 1 cm cubes. How many pieces are there, and how many times more surface area?",
  "s4a":"Pieces = {s} × {s} × {s} = {N}",
  "s4b":"Area before = 6 × {s}² = {A} cm²; after = {N} pieces × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} pieces, × {s} surface area (about × {s} faster)"
 },
 es:{
  "sw.u.s":"segundos","sw.u.h":"horas","sw.lt":"menos de {x}","sw.ex.tablet":"Una pastilla efervescente se echa en agua a {T} °C.","sw.ex.tabletN":"Una pastilla efervescente, triturada en {n} trozos, se echa en agua a {T} °C.","sw.ex.milk":"Se deja leche fuera a {T} °C. Unos seres vivos diminutos (bacterias) la van agriando poco a poco.","sw.ex.converter":"El gas de escape de un coche a {T} °C pasa por un convertidor catalítico, que elimina los gases venenosos.","sw.ex.enzyme":"Una camisa con una mancha de comida se lava a {T} °C.","sw.ex.enzymeC":"Una camisa con una mancha de comida se lava a {T} °C con detergente enzimático.","sw.bump":"Las partículas solo reaccionan cuando <b>chocan</b> entre sí con suficiente fuerza. Más choques por segundo significa una reacción <b>más rápida</b>.","sw.temp":"Temperatura: cada 10 °C más, la rapidez más o menos se duplica, porque las partículas se mueven más rápido. A {T} °C eso da × {fT}.","sw.crowd":"La concentración da × {c}; {pieces}; {cat}","sw.pieces":"{n} trozos (más superficie para chocar) dan × {fA}","sw.one":"un trozo entero da × 1","sw.cat":"un <b>catalizador</b> (un ayudante que no se gasta) da × {F}.","sw.killed":"el calor ha matado a las bacterias: casi × 0.","sw.weak":"el calor debilita a las bacterias: × {B}.","sw.nocat":"sin catalizador: × 1.","sw.same":"Multiplícalos: × 1, la misma rapidez que el inicio lento.","sw.mult":"Multiplícalos: unas <b>{R} veces</b> más rápido que el inicio lento.","sw.hot":"Pero por encima de unos 55 °C los ayudantes vivos (bacterias y enzimas) se dañan con el calor y dejan de funcionar.","sw.done":"Así que termina en unos <b>{time} {un}</b>.","sw.doneNo":"Así que termina en unos <b>{time} {un}</b>: en la práctica casi no ocurre.","sw.try":"Pruébalo: sube la temperatura y mira cómo las partículas de la caja se mueven más rápido y la curva sube antes.",
  "name":"Velocidad de reacción","short":"velocidad ∝ choques",
  "fsub":"teoría de colisiones: c = concentración, A = superficie; la velocidad casi se duplica cada 10 °C; un catalizador la acelera sin gastarse",
  "idea":"Las partículas solo reaccionan si chocan con suficiente energía. Más calor, más concentración, trozos más finos o un catalizador: más choques eficaces por segundo, así que la reacción es más rápida.",
  "p.T":"temperatura","p.c":"concentración (× normal)","p.n":"número de trozos","p.cat":"catalizador",
  "ex.tablet":"🫧 Pastilla efervescente: entera vs triturada","ex.milk":"🥛 Leche que se agria: refrigerador vs mesa","ex.converter":"🚗 Convertidor catalítico del auto","ex.enzyme":"👕 Detergente con enzimas en una mancha",
  "v.T":"temperatura","v.c":"concentración","v.n":"trozos (superficie)","v.cat":"catalizador","v.rate":"velocidad (vs inicio lento)","v.time":"tiempo en terminar",
  "t1":"Ahora la reacción va × {R} más rápido que el inicio lento, así que termina en unos {time} {u}.",
  "t2":"Por qué: la temperatura da × {fT} (choques más rápidos y fuertes), la concentración × {c} (más choques), los trozos pequeños × {fA} (más superficie), el catalizador × {F} (un camino más fácil).",
  "t3":"Pregunta: una pastilla triturada tiene la misma masa que una entera. ¿Por qué burbujea más rápido? (Más superficie, más choques por segundo.)",
  "t4.tablet":"Una pastilla efervescente produce burbujas de CO₂ en el agua. Con agua tibia o triturada termina mucho antes.",
  "t4.milk":"En el refrigerador (unos 4 °C) la leche dura días; en una mesa cálida se agria en horas. Una cucharada de yogur añade bacterias (catalizadores vivos) y cuaja antes; hervirla las mata.",
  "t4.converter":"El panal del convertidor está cubierto de metales del grupo del platino: mucha superficie más un catalizador convierten el CO en CO₂ en la fracción de segundo que el gas pasa dentro. Solo funciona caliente.",
  "t4.enzyme":"Las enzimas del detergente son catalizadores que rompen las manchas. Por encima de unos 55 °C se desnaturalizan y dejan de funcionar, así que les conviene el lavado tibio, no caliente.",
  "c.box":"partículas que chocan","c.cat":"superficie del catalizador","c.time":"tiempo ({u}) →","c.done":"cantidad que reaccionó →","c.slow":"- - - inicio lento: 20 °C, × 1, un trozo, sin catalizador",
  "c.rate":"velocidad × {R}","c.ref":"inicio lento: {t} {u}",
  "und.crushed":"triturada → 1000 trozos","und.whole":"entera → 1 trozo",
  "q1":"En la pizarra: {T} °C, concentración × {c}, {n} trozos, catalizador {k}: la reacción tarda unos {time} {u}. ¿Cuánto tardará a {T2} °C?",
  "s1a":"Ahora: velocidad × {R}, tiempo ≈ {time} {u}",
  "s1b":"A {T2} °C el modelo da velocidad × {R}",
  "q2":"Una reacción tarda {t} s a {T1} °C. Con la regla \"la velocidad se duplica cada 10 °C\", ¿cuánto tardará a {T2} °C?",
  "s2a":"{d} °C más = {k} duplicaciones: velocidad × {f}",
  "q3":"Una pastilla tarda {t} s en reaccionar en un ácido. ¿Cuánto tardará si el ácido es {f} veces más concentrado (misma temperatura)?",
  "s3a":"{f} veces la concentración → unas {f} veces más choques por segundo",
  "q4":"Un cubo de tiza de {s} cm se corta en cubos de 1 cm. ¿Cuántos trozos hay y cuántas veces más superficie?",
  "s4a":"Trozos = {s} × {s} × {s} = {N}",
  "s4b":"Superficie antes = 6 × {s}² = {A} cm²; después = {N} trozos × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} trozos, × {s} de superficie (unas {s} veces más rápido)"
 },
 hi:{
  "sw.u.s":"सेकंड","sw.u.h":"घंटे","sw.lt":"{x} से कम","sw.ex.tablet":"एक बुदबुदाती गोली {T} °C के पानी में डाली जाती है।","sw.ex.tabletN":"{n} टुकड़ों में पीसी गई एक बुदबुदाती गोली {T} °C के पानी में डाली जाती है।","sw.ex.milk":"दूध {T} °C पर बाहर छोड़ा गया है। उसमें छोटे-छोटे जीव (जीवाणु) धीरे-धीरे उसे खट्टा कर देते हैं।","sw.ex.converter":"{T} °C पर कार के धुएँ की गैस एक उत्प्रेरक परिवर्तक से गुज़रती है, जो ज़हरीली गैस साफ़ करता है।","sw.ex.enzyme":"खाने के दाग वाली एक कमीज़ {T} °C पर धोई जाती है।","sw.ex.enzymeC":"खाने के दाग वाली एक कमीज़ {T} °C पर एंज़ाइम वाले डिटर्जेंट से धोई जाती है।","sw.bump":"कण तभी अभिक्रिया करते हैं जब वे एक-दूसरे से काफ़ी ज़ोर से <b>टकराते</b> हैं। हर सेकंड ज़्यादा टक्कर मतलब <b>तेज़</b> अभिक्रिया।","sw.temp":"ताप: हर 10 °C ज़्यादा गरम होने पर चाल लगभग दोगुनी होती है, क्योंकि कण तेज़ चलते हैं। {T} °C पर इससे × {fT} मिलता है।","sw.crowd":"सांद्रता (भीड़) से × {c}; {pieces}; {cat}","sw.pieces":"{n} टुकड़ों (टकराने को ज़्यादा सतह) से × {fA}","sw.one":"एक साबुत टुकड़े से × 1","sw.cat":"<b>उत्प्रेरक</b> (एक सहायक जो खर्च नहीं होता) से × {F}।","sw.killed":"गर्मी ने जीवाणुओं को मार दिया: लगभग × 0।","sw.weak":"गर्मी जीवाणुओं को कमज़ोर करती है: × {B}।","sw.nocat":"कोई उत्प्रेरक नहीं: × 1।","sw.same":"इन्हें गुणा कीजिए: × 1, धीमी शुरुआत जितनी ही चाल।","sw.mult":"इन्हें गुणा कीजिए: धीमी शुरुआत से लगभग <b>{R} गुना</b> तेज़।","sw.hot":"पर लगभग 55 °C से ऊपर जीवित सहायक (जीवाणु और एंज़ाइम) गर्मी से खराब हो जाते हैं और काम करना बंद कर देते हैं।","sw.done":"इसलिए यह लगभग <b>{time} {un}</b> में पूरी होती है।","sw.doneNo":"इसलिए यह लगभग <b>{time} {un}</b> में पूरी होती है: असल में यह मुश्किल से ही होती है।","sw.try":"करके देखिए: ताप बढ़ाइए और डिब्बे में कणों को तेज़ चलते और वक्र को जल्दी चढ़ते देखिए।",
  "name":"अभिक्रिया की दर","short":"दर ∝ टक्करें",
  "fsub":"संघट्ट सिद्धांत: c = सांद्रता, A = पृष्ठ क्षेत्रफल; हर 10 °C पर दर लगभग दोगुनी; उत्प्रेरक दर बढ़ाता है पर स्वयं खर्च नहीं होता",
  "idea":"कण तभी अभिक्रिया करते हैं जब वे पर्याप्त ऊर्जा से टकराते हैं। अधिक ताप, अधिक सांद्रता, बारीक टुकड़े या उत्प्रेरक: हर सेकंड अधिक सफल टक्करें, इसलिए तेज़ अभिक्रिया।",
  "p.T":"ताप","p.c":"सांद्रता (× सामान्य)","p.n":"टुकड़ों की संख्या","p.cat":"उत्प्रेरक",
  "ex.tablet":"🫧 बुदबुदाती गोली: साबुत और पिसी","ex.milk":"🥛 दूध का खट्टा होना: फ्रिज और मेज़","ex.converter":"🚗 कार का उत्प्रेरक परिवर्तक","ex.enzyme":"👕 दाग पर एंज़ाइम वाला डिटर्जेंट",
  "v.T":"ताप","v.c":"सांद्रता","v.n":"टुकड़े (पृष्ठ)","v.cat":"उत्प्रेरक","v.rate":"दर (धीमी शुरुआत की तुलना में)","v.time":"पूरा होने का समय",
  "t1":"अभी अभिक्रिया धीमी शुरुआत से × {R} तेज़ है, इसलिए लगभग {time} {u} में पूरी होती है।",
  "t2":"क्यों: ताप से × {fT} (तेज़ और ज़ोरदार टक्करें), सांद्रता से × {c} (अधिक टक्करें), छोटे टुकड़ों से × {fA} (टक्कर के लिए अधिक पृष्ठ), उत्प्रेरक से × {F} (आसान रास्ता)।",
  "t3":"पूछिए: पिसी गोली का द्रव्यमान साबुत गोली जितना ही है। फिर वह तेज़ी से क्यों बुदबुदाती है? (अधिक पृष्ठ, इसलिए हर सेकंड अधिक टक्करें।)",
  "t4.tablet":"बुदबुदाने वाली गोली पानी में CO₂ के बुलबुले बनाती है। गुनगुना पानी या पिसी गोली बहुत जल्दी खत्म होती है।",
  "t4.milk":"फ्रिज में (लगभग 4 °C) दूध कई दिन चलता है; गर्म मेज़ पर कुछ घंटों में खट्टा हो जाता है। एक चम्मच दही जीवाणु (जीवित उत्प्रेरक) डालता है और दही जल्दी जमता है; उबालने से वे मर जाते हैं।",
  "t4.converter":"परिवर्तक का मधुकोश प्लैटिनम समूह की धातुओं से लेपित होता है: बड़ा पृष्ठ और उत्प्रेरक, धुएँ के भीतर बिताए पल भर में CO को CO₂ में बदल देते हैं। यह गरम होने पर ही काम करता है।",
  "t4.enzyme":"डिटर्जेंट के एंज़ाइम उत्प्रेरक हैं जो दाग तोड़ते हैं। लगभग 55 °C से ऊपर वे विकृत होकर काम करना बंद कर देते हैं, इसलिए गुनगुना (गरम नहीं) पानी उनके लिए अच्छा है।",
  "c.box":"टकराते कण","c.cat":"उत्प्रेरक पृष्ठ","c.time":"समय ({u}) →","c.done":"अभिक्रिया हुई मात्रा →","c.slow":"- - - धीमी शुरुआत: 20 °C, × 1, एक टुकड़ा, उत्प्रेरक नहीं",
  "c.rate":"दर × {R}","c.ref":"धीमी शुरुआत: {t} {u}",
  "und.crushed":"पिसी → 1000 टुकड़े","und.whole":"साबुत → 1 टुकड़ा",
  "q1":"बोर्ड पर: {T} °C, सांद्रता × {c}, {n} टुकड़े, उत्प्रेरक {k}: अभिक्रिया में लगभग {time} {u} लगते हैं। {T2} °C पर लगभग कितना समय लगेगा?",
  "s1a":"अभी: दर × {R}, समय ≈ {time} {u}",
  "s1b":"{T2} °C पर मॉडल से दर × {R}",
  "q2":"एक अभिक्रिया {T1} °C पर {t} s लेती है। \"हर 10 °C पर दर दोगुनी\" नियम से {T2} °C पर लगभग कितना समय लगेगा?",
  "s2a":"{d} °C अधिक = {k} बार दोगुना: दर × {f}",
  "q3":"एक गोली अम्ल में {t} s में अभिक्रिया करती है। अगर अम्ल {f} गुना सांद्र हो (ताप वही), तो लगभग कितना समय लगेगा?",
  "s3a":"{f} गुना सांद्रता → हर सेकंड लगभग {f} गुना टक्करें",
  "q4":"चॉक का {s} cm का घन 1 cm के घनों में काटा जाता है। कितने टुकड़े बनेंगे, और पृष्ठ क्षेत्रफल कितने गुना होगा?",
  "s4a":"टुकड़े = {s} × {s} × {s} = {N}",
  "s4b":"पहले क्षेत्रफल = 6 × {s}² = {A} cm²; बाद में = {N} टुकड़े × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} टुकड़े, पृष्ठ × {s} (लगभग × {s} तेज़)"
 },
 te:{
  "sw.u.s":"సెకన్లు","sw.u.h":"గంటలు","sw.lt":"{x} కంటే తక్కువ","sw.ex.tablet":"ఒక పొంగే మాత్ర {T} °C నీటిలో వేయబడుతుంది.","sw.ex.tabletN":"{n} ముక్కలుగా పొడి చేసిన ఒక పొంగే మాత్ర {T} °C నీటిలో వేయబడుతుంది.","sw.ex.milk":"పాలను {T} °C వద్ద బయట వదిలారు. దానిలోని చిన్న జీవులు (బ్యాక్టీరియా) నెమ్మదిగా దాన్ని పుల్లగా చేస్తాయి.","sw.ex.converter":"{T} °C వద్ద కారు పొగ వాయువు ఉత్ప్రేరక పరివర్తకం గుండా వెళ్తుంది, అది విష వాయువును శుభ్రం చేస్తుంది.","sw.ex.enzyme":"ఆహారపు మరక ఉన్న చొక్కాను {T} °C వద్ద ఉతుకుతారు.","sw.ex.enzymeC":"ఆహారపు మరక ఉన్న చొక్కాను {T} °C వద్ద ఎంజైమ్ డిటర్జెంట్‌తో ఉతుకుతారు.","sw.bump":"కణాలు ఒకదానికొకటి తగినంత గట్టిగా <b>ఢీకొన్నప్పుడే</b> చర్య జరుపుతాయి. ప్రతి సెకనుకు ఎక్కువ ఢీకొనడాలు అంటే <b>వేగమైన</b> చర్య.","sw.temp":"ఉష్ణోగ్రత: ప్రతి 10 °C వేడికి వేగం దాదాపు రెట్టింపవుతుంది, ఎందుకంటే కణాలు వేగంగా కదులుతాయి. {T} °C వద్ద అది × {fT} ఇస్తుంది.","sw.crowd":"గాఢత (రద్దీ) × {c} ఇస్తుంది; {pieces}; {cat}","sw.pieces":"{n} ముక్కలు (ఢీకొనడానికి ఎక్కువ ఉపరితలం) × {fA} ఇస్తాయి","sw.one":"ఒక పూర్తి ముక్క × 1 ఇస్తుంది","sw.cat":"ఒక <b>ఉత్ప్రేరకం</b> (ఖర్చు కాని సహాయకం) × {F} ఇస్తుంది.","sw.killed":"వేడి బ్యాక్టీరియాను చంపేసింది: దాదాపు × 0.","sw.weak":"వేడి బ్యాక్టీరియాను బలహీనపరుస్తుంది: × {B}.","sw.nocat":"ఉత్ప్రేరకం లేదు: × 1.","sw.same":"వాటిని గుణించండి: × 1, నెమ్మదైన మొదలు అంతే వేగం.","sw.mult":"వాటిని గుణించండి: నెమ్మదైన మొదలు కంటే సుమారు <b>{R} రెట్లు</b> వేగం.","sw.hot":"కానీ సుమారు 55 °C పైన జీవ సహాయకాలు (బ్యాక్టీరియా, ఎంజైములు) వేడికి దెబ్బతిని పనిచేయడం మానేస్తాయి.","sw.done":"కాబట్టి అది సుమారు <b>{time} {un}</b> లో పూర్తవుతుంది.","sw.doneNo":"కాబట్టి అది సుమారు <b>{time} {un}</b> లో పూర్తవుతుంది: ఆచరణలో అది దాదాపు జరగదు.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రత పెంచి పెట్టెలోని కణాలు వేగంగా కదలడం, వక్రరేఖ త్వరగా ఎక్కడం చూడండి.",
  "name":"చర్యా వేగం","short":"వేగం ∝ అభిఘాతాలు",
  "fsub":"అభిఘాత సిద్ధాంతం: c = గాఢత, A = ఉపరితల వైశాల్యం; ప్రతి 10 °C కి వేగం దాదాపు రెట్టింపు; ఉత్ప్రేరకం వేగం పెంచుతుంది, తాను ఖర్చు కాదు",
  "idea":"కణాలు తగినంత శక్తితో ఢీకొన్నప్పుడే చర్య జరుగుతుంది. ఎక్కువ ఉష్ణోగ్రత, ఎక్కువ గాఢత, చిన్న ముక్కలు లేదా ఉత్ప్రేరకం: ప్రతి సెకనుకు ఎక్కువ ఫలవంతమైన అభిఘాతాలు, కాబట్టి వేగవంతమైన చర్య.",
  "p.T":"ఉష్ణోగ్రత","p.c":"గాఢత (× సాధారణ)","p.n":"ముక్కల సంఖ్య","p.cat":"ఉత్ప్రేరకం",
  "ex.tablet":"🫧 పొంగే మాత్ర: మొత్తం మాత్ర, పొడి","ex.milk":"🥛 పాలు పుల్లబడటం: ఫ్రిజ్, బల్ల","ex.converter":"🚗 కారు ఉత్ప్రేరక పరివర్తకం","ex.enzyme":"👕 మరకపై ఎంజైమ్ డిటర్జెంట్",
  "v.T":"ఉష్ణోగ్రత","v.c":"గాఢత","v.n":"ముక్కలు (ఉపరితలం)","v.cat":"ఉత్ప్రేరకం","v.rate":"వేగం (నెమ్మది మొదలుతో పోలిస్తే)","v.time":"పూర్తయ్యే సమయం",
  "t1":"ఇప్పుడు చర్య నెమ్మది మొదలు కంటే × {R} వేగంగా ఉంది, కాబట్టి సుమారు {time} {u} లో పూర్తవుతుంది.",
  "t2":"ఎందుకు: ఉష్ణోగ్రత × {fT} (వేగమైన, బలమైన ఢీలు), గాఢత × {c} (ఎక్కువ ఢీలు), చిన్న ముక్కలు × {fA} (ఢీకొనడానికి ఎక్కువ ఉపరితలం), ఉత్ప్రేరకం × {F} (సులువైన దారి).",
  "t3":"అడగండి: పొడి చేసిన మాత్ర ద్రవ్యరాశి మొత్తం మాత్రకు సమానం. మరి అది ఎందుకు వేగంగా పొంగుతుంది? (ఎక్కువ ఉపరితలం, కాబట్టి సెకనుకు ఎక్కువ ఢీలు.)",
  "t4.tablet":"పొంగే మాత్ర నీటిలో CO₂ బుడగలు ఇస్తుంది. గోరువెచ్చని నీరు లేదా పొడి చేసిన మాత్ర చాలా త్వరగా అయిపోతుంది.",
  "t4.milk":"ఫ్రిజ్‌లో (సుమారు 4 °C) పాలు రోజుల పాటు ఉంటాయి; వెచ్చని బల్లపై గంటల్లో పుల్లబడతాయి. ఒక చెంచా పెరుగు బ్యాక్టీరియాను (జీవ ఉత్ప్రేరకాలు) కలిపి పెరుగును త్వరగా తోడుపెడుతుంది; కాచితే అవి చనిపోతాయి.",
  "t4.converter":"పరివర్తకంలోని తేనెపట్టు నిర్మాణంపై ప్లాటినం సమూహ లోహాల పూత ఉంటుంది: పెద్ద ఉపరితలం, ఉత్ప్రేరకం కలిసి పొగ లోపల గడిపే క్షణంలోనే CO ను CO₂ గా మారుస్తాయి. ఇది వేడెక్కాకే పనిచేస్తుంది.",
  "t4.enzyme":"డిటర్జెంట్‌లోని ఎంజైమ్‌లు మరకలను విడగొట్టే ఉత్ప్రేరకాలు. సుమారు 55 °C పైన అవి స్వభావం కోల్పోయి పనిచేయవు, కాబట్టి గోరువెచ్చని (వేడి కాని) నీరు వాటికి మంచిది.",
  "c.box":"ఢీకొనే కణాలు","c.cat":"ఉత్ప్రేరక ఉపరితలం","c.time":"సమయం ({u}) →","c.done":"చర్య జరిగిన పరిమాణం →","c.slow":"- - - నెమ్మది మొదలు: 20 °C, × 1, ఒక ముక్క, ఉత్ప్రేరకం లేదు",
  "c.rate":"వేగం × {R}","c.ref":"నెమ్మది మొదలు: {t} {u}",
  "und.crushed":"పొడి → 1000 ముక్కలు","und.whole":"మొత్తం → 1 ముక్క",
  "q1":"బోర్డుపై: {T} °C, గాఢత × {c}, {n} ముక్కలు, ఉత్ప్రేరకం {k}: చర్యకు సుమారు {time} {u} పడుతుంది. {T2} °C వద్ద సుమారు ఎంత సమయం పడుతుంది?",
  "s1a":"ఇప్పుడు: వేగం × {R}, సమయం ≈ {time} {u}",
  "s1b":"{T2} °C వద్ద నమూనా ప్రకారం వేగం × {R}",
  "q2":"ఒక చర్యకు {T1} °C వద్ద {t} s పడుతుంది. \"ప్రతి 10 °C కి వేగం రెట్టింపు\" నియమంతో {T2} °C వద్ద సుమారు ఎంత సమయం పడుతుంది?",
  "s2a":"{d} °C ఎక్కువ = {k} సార్లు రెట్టింపు: వేగం × {f}",
  "q3":"ఒక మాత్ర ఆమ్లంలో {t} s లో చర్య జరుపుతుంది. ఆమ్లం {f} రెట్లు గాఢంగా ఉంటే (అదే ఉష్ణోగ్రత) సుమారు ఎంత సమయం పడుతుంది?",
  "s3a":"{f} రెట్ల గాఢత → సెకనుకు సుమారు {f} రెట్ల ఢీలు",
  "q4":"{s} cm సుద్ద ఘనాన్ని 1 cm ఘనాలుగా కోశారు. ఎన్ని ముక్కలు వస్తాయి, ఉపరితల వైశాల్యం ఎన్ని రెట్లు అవుతుంది?",
  "s4a":"ముక్కలు = {s} × {s} × {s} = {N}",
  "s4b":"ముందు వైశాల్యం = 6 × {s}² = {A} cm²; తర్వాత = {N} ముక్కలు × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} ముక్కలు, ఉపరితలం × {s} (సుమారు × {s} వేగం)"
 },
 ta:{
  "sw.u.s":"விநாடி","sw.u.h":"மணி நேரம்","sw.lt":"{x} ஐ விடக் குறைவு","sw.ex.tablet":"ஒரு நுரைக்கும் மாத்திரை {T} °C நீரில் போடப்படுகிறது.","sw.ex.tabletN":"{n} துண்டுகளாகப் பொடித்த ஒரு நுரைக்கும் மாத்திரை {T} °C நீரில் போடப்படுகிறது.","sw.ex.milk":"பால் {T} °C இல் வெளியே வைக்கப்பட்டுள்ளது. அதிலுள்ள சிறு உயிரினங்கள் (பாக்டீரியா) மெதுவாக அதைப் புளிக்க வைக்கின்றன.","sw.ex.converter":"{T} °C இல் காரின் புகை வாயு வினையூக்க மாற்றி வழியே செல்கிறது, அது நச்சு வாயுவைச் சுத்தம் செய்கிறது.","sw.ex.enzyme":"உணவுக் கறையுள்ள ஒரு சட்டை {T} °C இல் துவைக்கப்படுகிறது.","sw.ex.enzymeC":"உணவுக் கறையுள்ள ஒரு சட்டை {T} °C இல் நொதிச் சலவைத்தூளால் துவைக்கப்படுகிறது.","sw.bump":"துகள்கள் ஒன்றோடொன்று போதுமான வலிமையுடன் <b>மோதும்போது</b> மட்டுமே வினைபுரிகின்றன. ஒவ்வொரு விநாடியும் அதிக மோதல்கள் என்றால் <b>வேகமான</b> வினை.","sw.temp":"வெப்பநிலை: ஒவ்வொரு 10 °C சூடாகும்போதும் வேகம் ஏறக்குறைய இரட்டிப்பாகிறது, ஏனெனில் துகள்கள் வேகமாக அசைகின்றன. {T} °C இல் அது × {fT} தருகிறது.","sw.crowd":"செறிவு (நெரிசல்) × {c} தருகிறது; {pieces}; {cat}","sw.pieces":"{n} துண்டுகள் (மோத அதிகப் பரப்பு) × {fA} தருகின்றன","sw.one":"ஒரு முழுத் துண்டு × 1 தருகிறது","sw.cat":"ஒரு <b>வினைவேக மாற்றி</b> (செலவாகாத உதவியாளர்) × {F} தருகிறது.","sw.killed":"வெப்பம் பாக்டீரியாவைக் கொன்றுவிட்டது: ஏறக்குறைய × 0.","sw.weak":"வெப்பம் பாக்டீரியாவை வலுவிழக்கச் செய்கிறது: × {B}.","sw.nocat":"வினைவேக மாற்றி இல்லை: × 1.","sw.same":"அவற்றைப் பெருக்குங்கள்: × 1, மெதுவான தொடக்கத்தின் அதே வேகம்.","sw.mult":"அவற்றைப் பெருக்குங்கள்: மெதுவான தொடக்கத்தை விடச் சுமார் <b>{R} மடங்கு</b> வேகம்.","sw.hot":"ஆனால் சுமார் 55 °C க்கு மேல் உயிருள்ள உதவியாளர்கள் (பாக்டீரியா, நொதிகள்) வெப்பத்தால் பாதிக்கப்பட்டு வேலை செய்வதை நிறுத்துகின்றன.","sw.done":"எனவே அது சுமார் <b>{time} {un}</b> இல் முடிகிறது.","sw.doneNo":"எனவே அது சுமார் <b>{time} {un}</b> இல் முடிகிறது: நடைமுறையில் அது நடப்பதே அரிது.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலையை உயர்த்தி, பெட்டியில் துகள்கள் வேகமாக அசைவதையும் வளைகோடு விரைவாக ஏறுவதையும் பாருங்கள்.",
  "name":"வினையின் வேகம்","short":"வேகம் ∝ மோதல்கள்",
  "fsub":"மோதல் கொள்கை: c = செறிவு, A = புறப்பரப்பு; ஒவ்வொரு 10 °C க்கும் வேகம் ஏறக்குறைய இரட்டிப்பு; வினைவேக மாற்றி வேகத்தைக் கூட்டும், தான் செலவாகாது",
  "idea":"போதுமான ஆற்றலுடன் மோதும்போது மட்டுமே துகள்கள் வினைபுரிகின்றன. அதிக வெப்பநிலை, அதிக செறிவு, சிறு துண்டுகள் அல்லது வினைவேக மாற்றி: ஒவ்வொரு நொடியும் அதிக பயனுள்ள மோதல்கள், எனவே வேகமான வினை.",
  "p.T":"வெப்பநிலை","p.c":"செறிவு (× இயல்பு)","p.n":"துண்டுகளின் எண்ணிக்கை","p.cat":"வினைவேக மாற்றி",
  "ex.tablet":"🫧 நுரைக்கும் மாத்திரை: முழுதும் பொடியும்","ex.milk":"🥛 பால் புளித்தல்: குளிர்சாதனப் பெட்டியும் மேசையும்","ex.converter":"🚗 காரின் வினையூக்க மாற்றி","ex.enzyme":"👕 கறையில் நொதிச் சலவைத்தூள்",
  "v.T":"வெப்பநிலை","v.c":"செறிவு","v.n":"துண்டுகள் (புறப்பரப்பு)","v.cat":"வினைவேக மாற்றி","v.rate":"வேகம் (மெதுவான தொடக்கத்துடன் ஒப்பிட)","v.time":"முடியும் நேரம்",
  "t1":"இப்போது வினை மெதுவான தொடக்கத்தைவிட × {R} வேகமாக உள்ளது, எனவே சுமார் {time} {u} இல் முடிகிறது.",
  "t2":"ஏன்: வெப்பநிலை × {fT} (வேகமான, வலுவான மோதல்கள்), செறிவு × {c} (அதிக மோதல்கள்), சிறு துண்டுகள் × {fA} (மோத அதிக பரப்பு), வினைவேக மாற்றி × {F} (எளிய பாதை).",
  "t3":"கேளுங்கள்: பொடித்த மாத்திரையின் நிறை முழு மாத்திரைக்குச் சமம். பின் ஏன் அது வேகமாக நுரைக்கிறது? (அதிக பரப்பு, எனவே நொடிக்கு அதிக மோதல்கள்.)",
  "t4.tablet":"நுரைக்கும் மாத்திரை நீரில் CO₂ குமிழ்களைத் தருகிறது. வெதுவெதுப்பான நீர் அல்லது பொடித்த மாத்திரை மிக விரைவில் முடியும்.",
  "t4.milk":"குளிர்சாதனப் பெட்டியில் (சுமார் 4 °C) பால் பல நாள் கெடாது; சூடான மேசையில் சில மணி நேரத்தில் புளிக்கும். ஒரு கரண்டி தயிர் பாக்டீரியாவை (உயிருள்ள வினைவேக மாற்றிகள்) சேர்த்துத் தயிரை விரைவில் உறைய வைக்கிறது; காய்ச்சினால் அவை இறக்கும்.",
  "t4.converter":"மாற்றியின் தேன்கூட்டு அமைப்பில் பிளாட்டினக் குழு உலோகப் பூச்சு உள்ளது: பெரிய பரப்பும் வினைவேக மாற்றியும் சேர்ந்து, புகை உள்ளே இருக்கும் கணநேரத்தில் CO ஐ CO₂ ஆக மாற்றுகின்றன. சூடானபின் மட்டுமே வேலை செய்யும்.",
  "t4.enzyme":"சலவைத்தூளிலுள்ள நொதிகள் கறைகளை உடைக்கும் வினைவேக மாற்றிகள். சுமார் 55 °C க்கு மேல் அவை இயல்பிழந்து வேலை செய்யாது, எனவே வெதுவெதுப்பான (சூடான அல்ல) நீர் அவற்றுக்கு ஏற்றது.",
  "c.box":"மோதும் துகள்கள்","c.cat":"வினைவேக மாற்றிப் பரப்பு","c.time":"நேரம் ({u}) →","c.done":"வினைபுரிந்த அளவு →","c.slow":"- - - மெதுவான தொடக்கம்: 20 °C, × 1, ஒரு துண்டு, வினைவேக மாற்றி இல்லை",
  "c.rate":"வேகம் × {R}","c.ref":"மெதுவான தொடக்கம்: {t} {u}",
  "und.crushed":"பொடித்தது → 1000 துண்டுகள்","und.whole":"முழுதும் → 1 துண்டு",
  "q1":"பலகையில்: {T} °C, செறிவு × {c}, {n} துண்டுகள், வினைவேக மாற்றி {k}: வினைக்கு சுமார் {time} {u} ஆகிறது. {T2} °C இல் சுமார் எவ்வளவு நேரம் ஆகும்?",
  "s1a":"இப்போது: வேகம் × {R}, நேரம் ≈ {time} {u}",
  "s1b":"{T2} °C இல் மாதிரியின்படி வேகம் × {R}",
  "q2":"ஒரு வினைக்கு {T1} °C இல் {t} s ஆகிறது. \"ஒவ்வொரு 10 °C க்கும் வேகம் இரட்டிப்பு\" விதிப்படி {T2} °C இல் சுமார் எவ்வளவு நேரம் ஆகும்?",
  "s2a":"{d} °C அதிகம் = {k} இரட்டிப்புகள்: வேகம் × {f}",
  "q3":"ஒரு மாத்திரை அமிலத்தில் {t} s இல் வினைபுரிகிறது. அமிலம் {f} மடங்கு செறிவாக இருந்தால் (அதே வெப்பநிலை) சுமார் எவ்வளவு நேரம் ஆகும்?",
  "s3a":"{f} மடங்கு செறிவு → நொடிக்கு சுமார் {f} மடங்கு மோதல்கள்",
  "q4":"{s} cm சுண்ணக்கட்டி கனசதுரம் 1 cm கனசதுரங்களாக வெட்டப்படுகிறது. எத்தனை துண்டுகள், புறப்பரப்பு எத்தனை மடங்கு?",
  "s4a":"துண்டுகள் = {s} × {s} × {s} = {N}",
  "s4b":"முன் பரப்பு = 6 × {s}² = {A} cm²; பின் = {N} துண்டுகள் × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} துண்டுகள், பரப்பு × {s} (சுமார் × {s} வேகம்)"
 },
 kn:{
  "sw.u.s":"ಸೆಕೆಂಡು","sw.u.h":"ಗಂಟೆ","sw.lt":"{x} ಗಿಂತ ಕಡಿಮೆ","sw.ex.tablet":"ಒಂದು ನೊರೆ ಮಾತ್ರೆಯನ್ನು {T} °C ನೀರಿಗೆ ಹಾಕಲಾಗುತ್ತದೆ.","sw.ex.tabletN":"{n} ತುಂಡುಗಳಾಗಿ ಪುಡಿಮಾಡಿದ ಒಂದು ನೊರೆ ಮಾತ್ರೆಯನ್ನು {T} °C ನೀರಿಗೆ ಹಾಕಲಾಗುತ್ತದೆ.","sw.ex.milk":"ಹಾಲನ್ನು {T} °C ನಲ್ಲಿ ಹೊರಗೆ ಇಡಲಾಗಿದೆ. ಅದರಲ್ಲಿನ ಸಣ್ಣ ಜೀವಿಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯಾ) ನಿಧಾನವಾಗಿ ಅದನ್ನು ಹುಳಿ ಮಾಡುತ್ತವೆ.","sw.ex.converter":"{T} °C ನಲ್ಲಿ ಕಾರಿನ ಹೊಗೆ ಅನಿಲ ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕದ ಮೂಲಕ ಹೋಗುತ್ತದೆ, ಅದು ವಿಷಾನಿಲವನ್ನು ಶುದ್ಧಗೊಳಿಸುತ್ತದೆ.","sw.ex.enzyme":"ಆಹಾರದ ಕಲೆಯಿರುವ ಅಂಗಿಯನ್ನು {T} °C ನಲ್ಲಿ ತೊಳೆಯಲಾಗುತ್ತದೆ.","sw.ex.enzymeC":"ಆಹಾರದ ಕಲೆಯಿರುವ ಅಂಗಿಯನ್ನು {T} °C ನಲ್ಲಿ ಕಿಣ್ವ ಡಿಟರ್ಜೆಂಟ್‌ನಿಂದ ತೊಳೆಯಲಾಗುತ್ತದೆ.","sw.bump":"ಕಣಗಳು ಒಂದಕ್ಕೊಂದು ಸಾಕಷ್ಟು ಬಲವಾಗಿ <b>ಡಿಕ್ಕಿ</b> ಹೊಡೆದಾಗ ಮಾತ್ರ ವರ್ತಿಸುತ್ತವೆ. ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಡಿಕ್ಕಿಗಳು ಎಂದರೆ <b>ವೇಗದ</b> ಕ್ರಿಯೆ.","sw.temp":"ತಾಪ: ಪ್ರತಿ 10 °C ಬಿಸಿಗೆ ವೇಗ ಸುಮಾರು ಎರಡರಷ್ಟಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಕಣಗಳು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ. {T} °C ನಲ್ಲಿ ಅದು × {fT} ನೀಡುತ್ತದೆ.","sw.crowd":"ಸಾರತೆ (ದಟ್ಟಣೆ) × {c} ನೀಡುತ್ತದೆ; {pieces}; {cat}","sw.pieces":"{n} ತುಂಡುಗಳು (ಡಿಕ್ಕಿಗೆ ಹೆಚ್ಚು ಮೇಲ್ಮೈ) × {fA} ನೀಡುತ್ತವೆ","sw.one":"ಒಂದು ಇಡೀ ತುಂಡು × 1 ನೀಡುತ್ತದೆ","sw.cat":"ಒಂದು <b>ವೇಗವರ್ಧಕ</b> (ಖರ್ಚಾಗದ ಸಹಾಯಕ) × {F} ನೀಡುತ್ತದೆ.","sw.killed":"ಬಿಸಿ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಂದಿದೆ: ಬಹುತೇಕ × 0.","sw.weak":"ಬಿಸಿ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ದುರ್ಬಲಗೊಳಿಸುತ್ತದೆ: × {B}.","sw.nocat":"ವೇಗವರ್ಧಕ ಇಲ್ಲ: × 1.","sw.same":"ಅವನ್ನು ಗುಣಿಸಿ: × 1, ನಿಧಾನ ಆರಂಭದಷ್ಟೇ ವೇಗ.","sw.mult":"ಅವನ್ನು ಗುಣಿಸಿ: ನಿಧಾನ ಆರಂಭಕ್ಕಿಂತ ಸುಮಾರು <b>{R} ಪಟ್ಟು</b> ವೇಗ.","sw.hot":"ಆದರೆ ಸುಮಾರು 55 °C ಗಿಂತ ಮೇಲೆ ಜೀವಂತ ಸಹಾಯಕರು (ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಕಿಣ್ವಗಳು) ಬಿಸಿಯಿಂದ ಹಾಳಾಗಿ ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತವೆ.","sw.done":"ಆದ್ದರಿಂದ ಅದು ಸುಮಾರು <b>{time} {un}</b> ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.","sw.doneNo":"ಆದ್ದರಿಂದ ಅದು ಸುಮಾರು <b>{time} {un}</b> ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ: ನಿಜದಲ್ಲಿ ಅದು ಬಹುತೇಕ ನಡೆಯುವುದೇ ಇಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪ ಏರಿಸಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿನ ಕಣಗಳು ವೇಗವಾಗಿ ಚಲಿಸುವುದನ್ನು ಮತ್ತು ವಕ್ರರೇಖೆ ಬೇಗ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕ್ರಿಯೆಯ ದರ","short":"ದರ ∝ ಘರ್ಷಣೆಗಳು",
  "fsub":"ಘರ್ಷಣ ಸಿದ್ಧಾಂತ: c = ಸಾರತೆ, A = ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ; ಪ್ರತಿ 10 °C ಗೆ ದರ ಸುಮಾರು ಇಮ್ಮಡಿ; ವೇಗವರ್ಧಕ ದರ ಹೆಚ್ಚಿಸುತ್ತದೆ, ತಾನು ಖರ್ಚಾಗದು",
  "idea":"ಸಾಕಷ್ಟು ಶಕ್ತಿಯಿಂದ ಘರ್ಷಿಸಿದಾಗ ಮಾತ್ರ ಕಣಗಳು ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ. ಹೆಚ್ಚು ತಾಪ, ಹೆಚ್ಚು ಸಾರತೆ, ಸಣ್ಣ ತುಂಡುಗಳು ಅಥವಾ ವೇಗವರ್ಧಕ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಯಶಸ್ವಿ ಘರ್ಷಣೆಗಳು, ಆದ್ದರಿಂದ ವೇಗದ ಕ್ರಿಯೆ.",
  "p.T":"ತಾಪ","p.c":"ಸಾರತೆ (× ಸಾಮಾನ್ಯ)","p.n":"ತುಂಡುಗಳ ಸಂಖ್ಯೆ","p.cat":"ವೇಗವರ್ಧಕ",
  "ex.tablet":"🫧 ನೊರೆ ಮಾತ್ರೆ: ಇಡೀ ಮತ್ತು ಪುಡಿ","ex.milk":"🥛 ಹಾಲು ಹುಳಿಯಾಗುವುದು: ಫ್ರಿಜ್ ಮತ್ತು ಮೇಜು","ex.converter":"🚗 ಕಾರಿನ ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ","ex.enzyme":"👕 ಕಲೆಯ ಮೇಲೆ ಕಿಣ್ವ ಡಿಟರ್ಜೆಂಟ್",
  "v.T":"ತಾಪ","v.c":"ಸಾರತೆ","v.n":"ತುಂಡುಗಳು (ಮೇಲ್ಮೈ)","v.cat":"ವೇಗವರ್ಧಕ","v.rate":"ದರ (ನಿಧಾನ ಆರಂಭಕ್ಕೆ ಹೋಲಿಸಿ)","v.time":"ಮುಗಿಯುವ ಸಮಯ",
  "t1":"ಈಗ ಕ್ರಿಯೆ ನಿಧಾನ ಆರಂಭಕ್ಕಿಂತ × {R} ವೇಗವಾಗಿದೆ, ಆದ್ದರಿಂದ ಸುಮಾರು {time} {u} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.",
  "t2":"ಏಕೆ: ತಾಪ × {fT} (ವೇಗದ, ಬಲವಾದ ಘರ್ಷಣೆ), ಸಾರತೆ × {c} (ಹೆಚ್ಚು ಘರ್ಷಣೆ), ಸಣ್ಣ ತುಂಡುಗಳು × {fA} (ಘರ್ಷಿಸಲು ಹೆಚ್ಚು ಮೇಲ್ಮೈ), ವೇಗವರ್ಧಕ × {F} (ಸುಲಭ ದಾರಿ).",
  "t3":"ಕೇಳಿ: ಪುಡಿ ಮಾಡಿದ ಮಾತ್ರೆಯ ರಾಶಿ ಇಡೀ ಮಾತ್ರೆಯಷ್ಟೇ. ಆದರೂ ಅದು ಏಕೆ ವೇಗವಾಗಿ ನೊರೆಯುತ್ತದೆ? (ಹೆಚ್ಚು ಮೇಲ್ಮೈ, ಆದ್ದರಿಂದ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಘರ್ಷಣೆ.)",
  "t4.tablet":"ನೊರೆ ಮಾತ್ರೆ ನೀರಿನಲ್ಲಿ CO₂ ಗುಳ್ಳೆಗಳನ್ನು ಕೊಡುತ್ತದೆ. ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರು ಅಥವಾ ಪುಡಿ ಮಾಡಿದ ಮಾತ್ರೆ ಬಹಳ ಬೇಗ ಮುಗಿಯುತ್ತದೆ.",
  "t4.milk":"ಫ್ರಿಜ್‌ನಲ್ಲಿ (ಸುಮಾರು 4 °C) ಹಾಲು ದಿನಗಟ್ಟಲೆ ಉಳಿಯುತ್ತದೆ; ಬೆಚ್ಚಗಿನ ಮೇಜಿನ ಮೇಲೆ ಕೆಲವು ಗಂಟೆಗಳಲ್ಲಿ ಹುಳಿಯಾಗುತ್ತದೆ. ಒಂದು ಚಮಚ ಮೊಸರು ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಜೀವಂತ ವೇಗವರ್ಧಕಗಳು) ಸೇರಿಸಿ ಮೊಸರನ್ನು ಬೇಗ ಹೆಪ್ಪುಗಟ್ಟಿಸುತ್ತದೆ; ಕುದಿಸಿದರೆ ಅವು ಸಾಯುತ್ತವೆ.",
  "t4.converter":"ಪರಿವರ್ತಕದ ಜೇನುಗೂಡು ರಚನೆಗೆ ಪ್ಲಾಟಿನಂ ಗುಂಪಿನ ಲೋಹಗಳ ಲೇಪನವಿದೆ: ದೊಡ್ಡ ಮೇಲ್ಮೈ ಮತ್ತು ವೇಗವರ್ಧಕ ಸೇರಿ, ಹೊಗೆ ಒಳಗಿರುವ ಕ್ಷಣದಲ್ಲೇ CO ಅನ್ನು CO₂ ಆಗಿ ಬದಲಿಸುತ್ತವೆ. ಬಿಸಿಯಾದ ನಂತರವೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t4.enzyme":"ಡಿಟರ್ಜೆಂಟ್‌ನ ಕಿಣ್ವಗಳು ಕಲೆಗಳನ್ನು ಒಡೆಯುವ ವೇಗವರ್ಧಕಗಳು. ಸುಮಾರು 55 °C ಮೇಲೆ ಅವು ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡು ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಉಗುರುಬೆಚ್ಚಗಿನ (ಬಿಸಿ ಅಲ್ಲದ) ನೀರು ಅವಕ್ಕೆ ಸೂಕ್ತ.",
  "c.box":"ಘರ್ಷಿಸುವ ಕಣಗಳು","c.cat":"ವೇಗವರ್ಧಕ ಮೇಲ್ಮೈ","c.time":"ಸಮಯ ({u}) →","c.done":"ಕ್ರಿಯೆಯಾದ ಪ್ರಮಾಣ →","c.slow":"- - - ನಿಧಾನ ಆರಂಭ: 20 °C, × 1, ಒಂದು ತುಂಡು, ವೇಗವರ್ಧಕ ಇಲ್ಲ",
  "c.rate":"ದರ × {R}","c.ref":"ನಿಧಾನ ಆರಂಭ: {t} {u}",
  "und.crushed":"ಪುಡಿ → 1000 ತುಂಡುಗಳು","und.whole":"ಇಡೀ → 1 ತುಂಡು",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C, ಸಾರತೆ × {c}, {n} ತುಂಡುಗಳು, ವೇಗವರ್ಧಕ {k}: ಕ್ರಿಯೆಗೆ ಸುಮಾರು {time} {u} ಬೇಕು. {T2} °C ನಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s1a":"ಈಗ: ದರ × {R}, ಸಮಯ ≈ {time} {u}",
  "s1b":"{T2} °C ನಲ್ಲಿ ಮಾದರಿಯ ಪ್ರಕಾರ ದರ × {R}",
  "q2":"ಒಂದು ಕ್ರಿಯೆಗೆ {T1} °C ನಲ್ಲಿ {t} s ಬೇಕು. \"ಪ್ರತಿ 10 °C ಗೆ ದರ ಇಮ್ಮಡಿ\" ನಿಯಮದಿಂದ {T2} °C ನಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s2a":"{d} °C ಹೆಚ್ಚು = {k} ಸಲ ಇಮ್ಮಡಿ: ದರ × {f}",
  "q3":"ಒಂದು ಮಾತ್ರೆ ಆಮ್ಲದಲ್ಲಿ {t} s ನಲ್ಲಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಆಮ್ಲ {f} ಪಟ್ಟು ಸಾರವಾಗಿದ್ದರೆ (ಅದೇ ತಾಪ) ಸುಮಾರು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s3a":"{f} ಪಟ್ಟು ಸಾರತೆ → ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {f} ಪಟ್ಟು ಘರ್ಷಣೆ",
  "q4":"{s} cm ಸೀಮೆಸುಣ್ಣದ ಘನವನ್ನು 1 cm ಘನಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ. ಎಷ್ಟು ತುಂಡುಗಳು, ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು ಪಟ್ಟು?",
  "s4a":"ತುಂಡುಗಳು = {s} × {s} × {s} = {N}",
  "s4b":"ಮೊದಲ ವಿಸ್ತೀರ್ಣ = 6 × {s}² = {A} cm²; ನಂತರ = {N} ತುಂಡುಗಳು × 6 cm² = {B} cm²",
  "s4c":"{B} ÷ {A} = {s}",
  "a4":"{N} ತುಂಡುಗಳು, ಮೇಲ್ಮೈ × {s} (ಸುಮಾರು × {s} ವೇಗ)"
 }
},
kw:{
  en:{law:["rate of reaction","reaction rate","collision theory","catalyst","catalytic","surface area","how fast","crushed","powdered"],
    ex:{tablet:["tablet","effervescent","fizz","crushed"],milk:["milk","sour","curd","yogurt","yoghurt","fridge","refrigerator"],converter:["catalytic converter","converter","exhaust"],enzyme:["detergent","stain","laundry","washing machine"]},
    param:{c:["concentration"],n:["pieces"]},
    temp:["celsius","degrees"],pieces:["pieces"],crushed:["crushed","powder"],whole:["whole tablet"],cat:["catalyst","with curd","starter"],nocat:["no catalyst","without catalyst","without a catalyst"],rb:[]},
  es:{law:["velocidad de reacción","rapidez de reacción","teoría de colisiones","catalizador","catalític","superficie de contacto","triturad","en polvo"],
    ex:{tablet:["pastilla","tableta","efervescente","triturad"],milk:["leche","agria","cuajada","yogur","refrigerador","nevera"],converter:["convertidor catalítico","convertidor","escape"],enzyme:["detergente","mancha","lavadora"]},
    param:{c:["concentración"],n:["trozos"]},
    temp:["grados"],pieces:["trozos","pedazos"],crushed:["triturad","en polvo"],whole:["entera"],cat:["catalizador","con yogur"],nocat:["sin catalizador"],rb:["velocidad de reacción","rapidez de reacción","qué tan rápido"]},
  hi:{law:["पिसी","अभिक्रिया की दर","अभिक्रिया का वेग","अभिक्रिया दर","संघट्ट","उत्प्रेरक","पृष्ठ क्षेत्रफल"],
    ex:{tablet:["गोली","टैबलेट","बुदबुद","पिसी"],milk:["दूध","खट्टा","दही","फ्रिज"],converter:["उत्प्रेरक परिवर्तक","कैटेलिटिक कनवर्टर","साइलेंसर"],enzyme:["डिटर्जेंट","दाग","कपड़े धो","वॉशिंग मशीन"]},
    param:{c:["सांद्रता"],n:["टुकड़"]},
    temp:["डिग्री","सेल्सियस"],pieces:["टुकड़"],crushed:["पिसी","पीसी","चूर्ण"],whole:["साबुत"],cat:["उत्प्रेरक"],nocat:["उत्प्रेरक के बिना","बिना उत्प्रेरक"],rb:["अभिक्रिया","उत्प्रेरक"]},
  te:{law:["పొడి చేసి","చర్యా వేగ","చర్య వేగ","అభిఘాత సిద్ధాంత","ఉత్ప్రేరక","ఉపరితల వైశాల్య"],
    ex:{tablet:["మాత్ర","టాబ్లెట్","పొంగు"],milk:["పాలు","పెరుగు","పుల్ల","ఫ్రిజ్"],converter:["ఉత్ప్రేరక పరివర్తక","కాటలిటిక్ కన్వర్టర్","సైలెన్సర్"],enzyme:["డిటర్జెంట్","మరక","బట్టలు ఉతక","వాషింగ్ మెషీన్"]},
    param:{c:["గాఢత"],n:["ముక్క"]},
    temp:["డిగ్రీ","సెల్సియస్"],pieces:["ముక్క"],crushed:["పొడి చేసి","పొడిగా","పొడి చే"],whole:["మొత్తం మాత్ర"],cat:["ఉత్ప్రేరక"],nocat:["ఉత్ప్రేరకం లేకుండా","ఉత్ప్రేరకం లేని"],rb:["చర్యా వేగ","ఉత్ప్రేరక"]},
  ta:{law:["பொடித்த","வினையின் வேக","வினைவேகம்","மோதல் கொள்கை","வினைவேக மாற்றி","வினையூக்கி","புறப்பரப்பு"],
    ex:{tablet:["மாத்திரை","நுரைக்கும்"],milk:["பால்","தயிர்","புளிக்","குளிர்சாதனப் பெட்டி","ஃப்ரிட்ஜ்"],converter:["வினையூக்க மாற்றி","கேட்டலிடிக் கன்வர்ட்டர்","சைலன்சர்"],enzyme:["சலவைத்தூள்","டிடர்ஜென்ட்","கறை","துணி துவை"]},
    param:{c:["செறிவு"],n:["துண்டு"]},
    temp:["டிகிரி","செல்சியஸ்"],pieces:["துண்டு"],crushed:["பொடித்த","பொடியாக்க"],whole:["முழு மாத்திரை"],cat:["வினையூக்கி","வினைவேக மாற்றி"],nocat:["வினையூக்கி இல்லாமல்","வினைவேக மாற்றி இல்லாமல்"],rb:["வினையின் வேக","வினைவேக","வினையூக்கி"]},
  kn:{law:["ಪುಡಿ","ಕ್ರಿಯೆಯ ದರ","ಕ್ರಿಯಾ ದರ","ಘರ್ಷಣ ಸಿದ್ಧಾಂತ","ವೇಗವರ್ಧಕ","ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ"],
    ex:{tablet:["ಮಾತ್ರೆ","ಟ್ಯಾಬ್ಲೆಟ್"],milk:["ಹಾಲು","ಮೊಸರು","ಹುಳಿ","ಫ್ರಿಜ್"],converter:["ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ","ಕ್ಯಾಟಲಿಟಿಕ್ ಕನ್ವರ್ಟರ್","ಸೈಲೆನ್ಸರ್"],enzyme:["ಡಿಟರ್ಜೆಂಟ್","ಕಲೆ","ಬಟ್ಟೆ ಒಗೆ","ವಾಷಿಂಗ್ ಮಷೀನ್"]},
    param:{c:["ಸಾರತೆ"],n:["ತುಂಡು"]},
    temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],pieces:["ತುಂಡು"],crushed:["ಪುಡಿ"],whole:["ಇಡೀ ಮಾತ್ರೆ"],cat:["ವೇಗವರ್ಧಕ"],nocat:["ವೇಗವರ್ಧಕ ಇಲ್ಲದೆ"],rb:["ಕ್ರಿಯೆಯ ದರ","ಕ್ರಿಯಾ ದರ","ವೇಗವರ್ಧಕ"]}
}
});
})(window.TB);
