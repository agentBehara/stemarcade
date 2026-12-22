// Biotechnology Process: Competent Hosts, DNA Transfer, Bioreactors & Downstream Processing — STEM Arcade Teacher Board topic (NCERT class 12).
// Restriction enzymes, vectors and gels live in t-biotechtools.js; this topic follows the rDNA after it is made. One file = one topic, 6 languages.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='biotech', tx=TB.tr(ID);
// how the recombinant DNA gets into the host (language-neutral options): heat shock, microinjection, gene gun, disarmed Agrobacterium
const MT=['🧪 Ca²⁺ 42 °C','💉','🎯','🦠 → 🌿'], MK=['heat','micro','gun','agro'];
const fixM=p=>{ if(!MT.includes(p.m)) p.m=MT[0]; return MK[MT.indexOf(p.m)]; };
const N0=1e6, NMAX=1e10;   // cells per mL at the start and at the most (then growth stops: stationary phase); 1 g of product per litre at NMAX
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sci=x=>{ if(!isFinite(x)||x<=0) return '0'; const e=Math.floor(Math.log10(x)+1e-9), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
const EXS=['flask','tank','yeast','gun','cell'];
const exId=ex=>EXS.includes(ex&&ex.id)?ex.id:'flask';
TB.topic({
id:ID, subj:'bio', ord:83, short:'n = n₀ × 2^(t ÷ t_d)',
hint:[],
// competent host / heat shock / gene gun / bioreactor / downstream words beat restriction-enzyme tools, fermentation and PCR
route:[{kw:'bx',s:16}],
formula:'n = n₀ × 2<sup>t ÷ t<sub>d</sub></sup>,  P = V × (n ÷ 10¹⁰) g/L × R<sup>s</sup>',
params:{ m:{l:'p.m',choice:MT}, V:{l:'p.V',u:'L',min:1,max:10000,step:1}, td:{l:'p.td',min:20,max:1440,step:1}, t:{l:'p.t',u:'h',min:1,max:72,step:1},
  R:{l:'p.R',u:'%',min:50,max:99,step:1}, s:{l:'p.s',min:1,max:6,step:1} },
examples:[
  {id:'flask',set:{m:'🧪 Ca²⁺ 42 °C',V:1,td:20,t:6,R:90,s:2}},
  {id:'tank',set:{m:'🧪 Ca²⁺ 42 °C',V:1000,td:30,t:12,R:85,s:5}},
  {id:'yeast',set:{m:'🧪 Ca²⁺ 42 °C',V:2000,td:90,t:30,R:85,s:5}},
  {id:'gun',set:{m:'🎯',V:100,td:1440,t:72,R:80,s:4}},
  {id:'cell',set:{m:'💉',V:500,td:1200,t:72,R:85,s:6}}
],
calc(p){ const mk=fixM(p), V=N(p.V,1,0.001,1e6), td=N(p.td,30,1,1e5), t=N(p.t,6,0,1000), R=N(p.R,90,1,100), s=Math.round(N(p.s,3,0,20));
  const g=t*60/td, nr=N0*Math.pow(2,Math.min(g,60)), n=Math.min(NMAX,nr), full=nr>=NMAX, crude=V*n/NMAX, rec=Math.pow(R/100,s), fin=crude*rec;
  return {mk,V,td,t,R,s,g,n,full,crude,rec,fin,steps:[...Array(s+1).keys()].map(i=>crude*Math.pow(R/100,i))}; },
vals(p,r,ex){ return [[tx('p.m'),tx('m.'+r.mk)],[tx('v.g'),fmt(r.g,1)],[tx('v.n'),sci(r.n)+(r.full?' · '+tx('c.stat'):'')],[tx('v.crude'),fmt(r.crude,2)+' g'],
  [tx('v.rec'),fmt(r.rec*100,1)+' %'],[tx('v.fin'),fmt(r.fin,2)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=exId(ex), out=[], S=(k,v)=>tx('sw.'+k,v), G=v=>v>=1?fmt(v,2)+' g':v>=0.001?fmt(v*1000,2)+' mg':v>=1e-6?fmt(v*1e6,2)+' µg':S('g0');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={V:fmt(r.V),td:fmt(r.td),t:fmt(r.t),g:fmt(r.g,1),crude:G(r.crude),s:r.s,R:fmt(r.R),rec:fmt(r.rec*100,1),fin:G(r.fin)};
  out.push(S(['flask','tank','yeast','gun','cell'].includes(id)?id:'flask',v)+' '+S('copy'));
  out.push(S('double',v));
  out.push(S(r.full?'dblFull':'dbl',v));
  out.push(S(r.s===1?'clean1':'cleanN',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=exId(ex);
  return [tx(r.full?'t1.full':'t1',{t:fmt(r.t),td:fmt(r.td),g:fmt(r.g,1),n:sci(r.n),V:fmt(r.V),c:fmt(r.crude,2),s:r.s,R:fmt(r.R),f:fmt(r.fin,2),rec:fmt(r.rec*100,1)}),
    tx('t2'),tx('t3.'+id),tx('t4'),tx('t5'),tx('t6'),tx('t7.'+r.mk)]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), T=fin?99:t%8, mk=r.mk;
  const BG={flask:['#e3f2fd','#bbdefb'],tank:['#eceff1','#cfd8dc'],yeast:['#fff8e1','#ffecb3'],gun:['#e8f5e9','#c8e6c9'],cell:['#fce4ec','#f8bbd0']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),300,24,'#1e2240',15);
  const txt=(s,x,y,col,f,al,mw)=>{ c.fillStyle=col; c.font=f+' '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw||520); };
  // ---- top left: getting the rDNA into the host
  c.fillStyle=THEME.panel; rr(c,12,44,588,200,14); c.fill();
  txt(tx('c.in')+': '+tx('m.'+mk),300,62,THEME.gold,'800 13px','center',560);
  const k=fin?1:clamp((T%4)/2.5,0,1);
  if(mk==='heat'){ // ice → 42 °C → ice; plasmid rings slip into the bacteria
    [['❄️',90],['🔥 42 °C',300],['❄️',510]].forEach(([e,x],i)=>{ const on=fin?i===1:Math.floor(T/1.4)%3===i; c.fillStyle=on?'rgba(255,183,77,0.35)':'rgba(144,202,249,0.25)'; rr(c,x-80,82,160,140,12); c.fill(); txt(e,x,98,THEME.ink,'700 14px'); });
    for(let i=0;i<5;i++){ const x=230+i*30, y=170+(i%2)*18; c.fillStyle='#8bc34a'; rr(c,x-14,y-8,28,16,8); c.fill(); }
    for(let i=0;i<3;i++){ const x=232+i*44, y=124+k*44; c.strokeStyle='#ffb300'; c.lineWidth=3; c.beginPath(); c.arc(x,y,7,0,7); c.stroke(); } }
  else if(mk==='micro'){ // a fine glass needle injects DNA straight into the nucleus of an animal cell
    c.fillStyle='rgba(206,147,216,0.35)'; c.beginPath(); c.arc(300,150,70,0,7); c.fill(); c.strokeStyle='#ab47bc'; c.lineWidth=3; c.stroke(); c.fillStyle='rgba(171,71,188,0.5)'; c.beginPath(); c.arc(300,150,24,0,7); c.fill();
    const nx=470-k*150; c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(nx,150); c.lineTo(nx+150,110); c.stroke(); c.fillStyle='#ffb300'; c.beginPath(); c.arc(nx+6,150,4,0,7); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.arc(140,150,40,-1.2,1.2); c.stroke(); }
  else if(mk==='gun'){ // gold particles coated with DNA fired into plant cells
    for(let i=0;i<6;i++){ const x=260+(i%3)*90, y=110+Math.floor(i/3)*70; c.fillStyle='rgba(129,199,132,0.35)'; c.fillRect(x,y,84,64); c.strokeStyle='#2e7d32'; c.lineWidth=3; c.strokeRect(x,y,84,64); }
    c.fillStyle='#546e7a'; rr(c,40,130,120,36,8); c.fill(); rr(c,60,160,28,40,6); c.fill();
    for(let i=0;i<8;i++){ const kk=fin?1:(k+i*0.13)%1, x=165+kk*(220+(i%3)*80), y=146+(i%4-1.5)*22*kk; c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }
  else { // disarmed Agrobacterium passes its T-DNA (carrying the gene) into a plant cell
    c.fillStyle='rgba(129,199,132,0.35)'; c.fillRect(330,96,180,124); c.strokeStyle='#2e7d32'; c.lineWidth=3; c.strokeRect(330,96,180,124);
    c.fillStyle='#8bc34a'; rr(c,120,140,110,40,20); c.fill(); c.strokeStyle='#ffb300'; c.lineWidth=3; c.beginPath(); c.arc(170,160,10,0,7); c.stroke();
    const x=230+k*140; c.strokeStyle='#ffb300'; c.lineWidth=4; c.beginPath(); c.moveTo(x-20,160); c.lineTo(x+20,160); c.stroke(); }
  // ---- bottom left: a stirred-tank bioreactor; cell density fills up
  c.fillStyle=THEME.panel; rr(c,12,256,588,272,14); c.fill();
  const bx=110, by=290, bw=180, bh=210, fill=r.n/NMAX, sh=fin?fill:fill*clamp(T/4,0.1,1);
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+bh-30); c.quadraticCurveTo(bx,by+bh,bx+30,by+bh); c.lineTo(bx+bw-30,by+bh); c.quadraticCurveTo(bx+bw,by+bh,bx+bw,by+bh-30); c.lineTo(bx+bw,by); c.stroke();
  c.fillStyle=`rgba(255,193,7,${0.15+0.6*sh})`; c.fillRect(bx+3,by+30,bw-6,bh-34);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx+bw/2,by-20); c.lineTo(bx+bw/2,by+bh-40); c.stroke();
  const ang=fin?0:t*8; [0,1].forEach(j=>{ const y=by+80+j*70; c.beginPath(); c.moveTo(bx+bw/2-30*Math.cos(ang),y); c.lineTo(bx+bw/2+30*Math.cos(ang),y); c.stroke(); });
  for(let i=0;i<10;i++){ const kk=fin?i/10:((t*0.5+i/10)%1); c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(bx+40+(i*37)%100,by+bh-14-kk*(bh-60),3,0,7); c.fill(); }
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(bx-30,by+bh-12); c.lineTo(bx+bw/2,by+bh-12); c.stroke();
  txt(tx('c.stir'),bx+bw+16,by+92,THEME.ink,'700 12px','left',260); txt(tx('c.sparg'),bx+bw+16,by+bh-12,THEME.vel,'700 12px','left',260);
  txt(tx('c.probe'),bx+bw+16,by+40,THEME.muted,'700 12px','left',260); txt(fmt(r.V)+' L',bx+bw/2,by+bh+16,THEME.ink,'800 13px');
  txt(tx('c.dens',{n:sci(r.n)}),bx+bw+16,by+150,THEME.gold,'800 13px','left',270); if(r.full) txt(tx('c.stat'),bx+bw+16,by+174,THEME.force,'700 12px','left',270);
  // ---- right: readout and the downstream chain (each step keeps R % of the product)
  readout(c,[`2^(${fmt(r.t)} × 60 ÷ ${fmt(r.td)}) → ${sci(r.n)} /mL`,tx('c.crude',{c:fmt(r.crude,2)}),`× ${fmt(r.R/100,2)}^${r.s} = ${fmt(r.fin,2)} g`],614,12);
  c.fillStyle=THEME.panel; rr(c,612,110,338,418,12); c.fill(); label(c,tx('c.down'),781,130,THEME.gold,12);
  const nS=r.s+1, gx=640, gw=290, bwid=Math.min(40,gw/nS-6), base=430, mx=Math.max(1e-9,r.crude), shown=fin?nS:Math.min(nS,1+Math.floor(T*1.3));
  r.steps.forEach((v,i)=>{ if(i>=shown) return; const h=Math.max(2,250*v/mx), x=gx+i*(gw/nS); c.fillStyle=i===0?THEME.vel:i===r.s?THEME.good:'#90a4ae'; rr(c,x,base-h,bwid,h,4); c.fill();
    txt(i===0?tx('c.c0'):String(i),x+bwid/2,base+14,THEME.muted,'700 11px','center',gw/nS); });
  txt(tx('c.fin',{f:fmt(r.fin,2),p:fmt(r.rec*100,1)}),781,470,THEME.good,'800 13px','center',320);
  txt(tx('c.qc'),781,500,THEME.muted,'700 11px','center',320);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{V:fmt(r.V),td:fmt(r.td),t:fmt(r.t),R:fmt(r.R),s:r.s}),steps:[`${fmt(r.t)} × 60 ÷ ${fmt(r.td)} = ${fmt(r.g,1)}`,`n = 10⁶ × 2^${fmt(r.g,1)} → ${sci(r.n)} /mL`,tx('s1c',{V:fmt(r.V),c:fmt(r.crude,2)}),`${fmt(r.crude,2)} × ${fmt(r.R/100,2)}^${r.s} = ${fmt(r.fin,2)} g`],ans:tx('a1',{c:fmt(r.crude,2),f:fmt(r.fin,2)})};
  const [td2,t2]=pick([[20,2],[30,3],[20,3],[30,5],[60,6]]), g2=t2*60/td2;
  const q2={q:tx('q2',{td:td2,t:t2}),steps:[`${t2} × 60 ÷ ${td2} = ${g2}`,`2^${g2} = ${fmt(Math.pow(2,g2))}`],ans:tx('a2',{x:fmt(Math.pow(2,g2))})};
  const c3=pick([10,20,50,100]), R3=pick([80,90]), s3=pick([2,3,4]), f3=c3*Math.pow(R3/100,s3);
  const q3={q:tx('q3',{c:c3,R:R3,s:s3}),steps:[`${R3/100}^${s3} = ${fmt(Math.pow(R3/100,s3),3)}`,`${c3} × ${fmt(Math.pow(R3/100,s3),3)} = ${fmt(f3,2)} g`],ans:tx('a3',{f:fmt(f3,2)})};
  const k4=pick([0,1,2,3]);
  const q4={q:tx('q4.'+k4),steps:[tx('s4a'),tx('s4.'+k4)],ans:tx('m.'+MK[k4])};
  const k5=pick([0,1,2,3,4,5]), up=k5<3;
  const q5={q:tx('q5',{x:tx('ud.'+k5)}),steps:[tx('s5a'),tx(up?'s5.up':'s5.dn')],ans:tx(up?'a5.up':'a5.dn')};
  const m6=pick([5,20,50]), V6=pick([100,500,1000]);
  const q6={q:tx('q6',{m:m6,V:V6}),steps:[`${m6} mg × ${V6} = ${fmt(m6*V6)} mg`,`= ${fmt(m6*V6/1000,1)} g`],ans:tx('a6',{g:fmt(m6*V6/1000,1)})};
  return [cur,q2,q3,q4,q5,q6];
},
// "1000 L" → V (volume); "doubling every 30 min" → td; "12 hours" → t; "85 %" → R; "5 steps" → s; method words → m
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  x.byKind('volume').forEach(n=>{ setP('V',n.v*n.f/1000); n.kind='used'; });
  nums.forEach(n=>{ if(n.kind) return; const a=' '+raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').replace(/^[\s-]+/,'').slice(0,16);
    if(a.trim()[0]==='%'||x.has(a,K.pctw||[])){ setP('R',n.v); n.kind='used'; }
    else if(x.has(a,K.minw||[])){ setP('td',n.v); n.kind='used'; }
    else if(x.has(a,K.hrw||[])){ setP('t',n.v); n.kind='used'; }
    else if(x.has(a,K.stepw||[])){ setP('s',n.v); n.kind='used'; }
    else if(x.has(a,K.litw||[])){ setP('V',n.v); n.kind='used'; } });
  const mw=[['mgun',2],['mmicro',1],['magro',3],['mheat',0]].find(([k])=>x.has(q,K[k]||[])); if(mw) setP('m',MT[mw[1]],tx('und.m',{m:tx('m.'+MK[mw[1]])})); },
tests:[
  ["en","competent E. coli by heat shock in a 1 L school flask: doubling every 20 min for 6 hours, 2 purification steps at 90 %","flask",{"V":1,"td":20,"t":6,"s":2,"R":90,"m":"🧪 Ca²⁺ 42 °C"}],
  ["en","stirred-tank bioreactor of 1000 L in a factory: doubling every 30 min, 12 hours, downstream processing 5 steps at 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["en","recombinant yeast making a vaccine protein in a 2000 L bioreactor: doubling every 90 min, 30 hours, 5 steps at 85 %","yeast",{"V":2000,"td":90,"t":30,"s":5,"R":85}],
  ["en","gene gun (biolistics) on a farm research station, then a 100 L bioreactor: doubling every 1440 min, 72 hours, 4 steps at 80 %","gun",{"V":100,"td":1440,"t":72,"s":4,"R":80,"m":"🎯"}],
  ["en","microinjection of DNA into animal cells grown in a 500 L bioreactor: doubling every 1200 min, 72 hours, 6 steps at 85 %","cell",{"V":500,"td":1200,"t":72,"s":6,"R":85,"m":"💉"}],
  ["es","bacterias competentes por choque térmico en un matraz de 1 L: se duplican cada 20 min durante 6 horas, 2 pasos al 90 %","flask",{"V":1,"td":20,"t":6,"s":2,"R":90}],
  ["es","biorreactor de tanque agitado de 1000 L: duplicación cada 30 min, 12 horas, procesamiento posterior de 5 pasos al 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["es","levadura recombinante que fabrica una proteína de vacuna en un biorreactor de 2000 L: 90 min, 30 horas","yeast",{"V":2000,"td":90,"t":30}],
  ["es","pistola de genes (biolística) en una estación agrícola, biorreactor de 100 L, 72 horas","gun",{"V":100,"t":72,"m":"🎯"}],
  ["es","microinyección de DNA en células animales, biorreactor de 500 L, 72 horas","cell",{"V":500,"t":72,"m":"💉"}],
  ["hi","ऊष्मा आघात से सक्षम जीवाणु, 1 लीटर फ्लास्क: हर 20 मिनट में दोगुना, 6 घंटे","flask",{"V":1,"td":20,"t":6}],
  ["hi","1000 लीटर का विलोडित टंकी जैव रिएक्टर: हर 30 मिनट में दोगुना, 12 घंटे, अनुप्रवाह संसाधन के 5 चरण, 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["hi","टीका प्रोटीन बनाने वाला पुनर्योगज यीस्ट, 2000 लीटर जैव रिएक्टर, 30 घंटे","yeast",{"V":2000,"t":30}],
  ["hi","जीन गन (बायोलिस्टिक्स), 100 लीटर जैव रिएक्टर, 72 घंटे","gun",{"V":100,"t":72,"m":"🎯"}],
  ["hi","जंतु कोशिकाओं में डीएनए का सूक्ष्म अंतःक्षेपण, 500 लीटर जैव रिएक्टर, 72 घंटे","cell",{"V":500,"t":72,"m":"💉"}],
  ["te","ఉష్ణ ఆఘాతంతో సమర్థ బ్యాక్టీరియా, 1 లీటర్ ఫ్లాస్క్: ప్రతి 20 నిమిషాలకు రెట్టింపు, 6 గంటలు","flask",{"V":1,"td":20,"t":6}],
  ["te","1000 లీటర్ల కలియబెట్టే ట్యాంక్ బయోరియాక్టర్: 30 నిమిషాలకు రెట్టింపు, 12 గంటలు, దిగువ ప్రక్రియ 5 దశలు, 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["te","టీకా ప్రోటీన్ తయారుచేసే పునఃసంయోజక ఈస్ట్, 2000 లీటర్ల బయోరియాక్టర్, 30 గంటలు","yeast",{"V":2000,"t":30}],
  ["te","జీన్ గన్ (బయోలిస్టిక్స్), 100 లీటర్ల బయోరియాక్టర్, 72 గంటలు","gun",{"V":100,"t":72,"m":"🎯"}],
  ["te","జంతు కణాలలో డీఎన్ఏ సూక్ష్మ సూదిమందు, 500 లీటర్ల బయోరియాక్టర్, 72 గంటలు","cell",{"V":500,"t":72,"m":"💉"}],
  ["ta","வெப்ப அதிர்ச்சியால் தகுதியான பாக்டீரியா, 1 லிட்டர் குடுவை: ஒவ்வொரு 20 நிமிடத்துக்கும் இரட்டிப்பு, 6 மணி நேரம்","flask",{"V":1,"td":20,"t":6}],
  ["ta","1000 லிட்டர் கலக்கும் தொட்டி உயிர் உலை: 30 நிமிடத்தில் இரட்டிப்பு, 12 மணி நேரம், கீழ்நிலைச் செயலாக்கம் 5 படிகள், 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["ta","தடுப்பூசிப் புரதம் தயாரிக்கும் மறுசேர்க்கை ஈஸ்ட், 2000 லிட்டர் உயிர் உலை, 30 மணி நேரம்","yeast",{"V":2000,"t":30}],
  ["ta","மரபணுத் துப்பாக்கி (பயோலிஸ்டிக்ஸ்), 100 லிட்டர் உயிர் உலை, 72 மணி நேரம்","gun",{"V":100,"t":72,"m":"🎯"}],
  ["ta","விலங்கு செல்களில் டிஎன்ஏ நுண் ஊசிச் செலுத்தல், 500 லிட்டர் உயிர் உலை, 72 மணி நேரம்","cell",{"V":500,"t":72,"m":"💉"}],
  ["kn","ಉಷ್ಣ ಆಘಾತದಿಂದ ಸಮರ್ಥ ಬ್ಯಾಕ್ಟೀರಿಯಾ, 1 ಲೀಟರ್ ಫ್ಲಾಸ್ಕ್: ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣ, 6 ಗಂಟೆ","flask",{"V":1,"td":20,"t":6}],
  ["kn","1000 ಲೀಟರ್ ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್: 30 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣ, 12 ಗಂಟೆ, ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ 5 ಹಂತ, 85 %","tank",{"V":1000,"td":30,"t":12,"s":5,"R":85}],
  ["kn","ಲಸಿಕೆ ಪ್ರೋಟೀನ್ ಮಾಡುವ ಪುನಸ್ಸಂಯೋಜಿತ ಯೀಸ್ಟ್, 2000 ಲೀಟರ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್, 30 ಗಂಟೆ","yeast",{"V":2000,"t":30}],
  ["kn","ಜೀನ್ ಗನ್ (ಬಯೋಲಿಸ್ಟಿಕ್ಸ್), 100 ಲೀಟರ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್, 72 ಗಂಟೆ","gun",{"V":100,"t":72,"m":"🎯"}],
  ["kn","ಪ್ರಾಣಿ ಕೋಶಗಳಿಗೆ ಡಿಎನ್ಎ ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ, 500 ಲೀಟರ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್, 72 ಗಂಟೆ","cell",{"V":500,"t":72,"m":"💉"}]
],
i18n:{
 en:{
  "sw.g0":"almost 0 g","sw.flask":"A school lab puts a new gene into E. coli bacteria and grows them in a {V} L flask.","sw.tank":"A factory grows bacteria with a new gene in a {V} L steel tank (a bioreactor).","sw.yeast":"A factory grows yeast with a new gene in a {V} L tank to make a vaccine protein.","sw.gun":"Researchers shoot a new gene into plant cells with a \"gene gun\", then grow the cells in {V} L.","sw.cell":"A tiny needle puts a new gene into animal cells, which then grow in {V} L.","sw.copy":"The cells copy the gene and make a useful product, like a medicine.","sw.double":"Cells <b>double</b>: 1 becomes 2, then 4, then 8… Here they double every {td} minutes.","sw.dbl":"In {t} h: {t} × 60 ÷ {td} = <b>{g} doublings</b>. That makes about <b>{crude}</b> of rough (crude) product.","sw.dblFull":"In {t} h: {t} × 60 ÷ {td} = <b>{g} doublings</b>. That is so many that the cells run out of room and food, so growth stops. That makes about <b>{crude}</b> of rough (crude) product.","sw.clean1":"Cleaning it takes {s} step, and each step keeps only {R} %. In the end {rec} % is kept: <b>{fin}</b> of pure product.","sw.cleanN":"Cleaning it takes {s} steps, and each step keeps only {R} %. In the end {rec} % is kept: <b>{fin}</b> of pure product.","sw.try":"Try it: make the doubling time shorter and watch the cell count in the bioreactor shoot up.",
  "name":"Biotechnology Process: Competent Hosts, Bioreactors & Downstream Processing",
  "fsub":"after the recombinant DNA is made: put it into a competent host, grow the host in a bioreactor (cells double every t_d), then recover the product step by step (R kept per step)","idea":"A recombinant DNA is useless until a host cell takes it in and makes the product. The host is made competent, transformed, selected and grown in large bioreactors; the product is then separated, purified and formulated. Each doubling multiplies the cells by 2, and each purification step keeps only part of the product.",
  "p.m":"how DNA enters the host","p.V":"culture volume",
  "p.td":"doubling time (min)","p.t":"growth time (h)",
  "p.R":"recovery per step","p.s":"downstream steps",
  "m.heat":"Ca²⁺ treatment + heat shock (competent cells)","m.micro":"microinjection",
  "m.gun":"biolistics (gene gun)","m.agro":"disarmed pathogen vector (Agrobacterium)",
  "ex.flask":"🧫 Competent E. coli in a school flask","ex.tank":"🏭 Stirred-tank bioreactor (factory)",
  "ex.yeast":"💉 Recombinant yeast for a vaccine","ex.gun":"🌱 Gene gun at a farm research station",
  "ex.cell":"🧬 Microinjected animal cells","c.set.flask":"school lab: a 1 L flask",
  "c.set.tank":"factory: stirred-tank bioreactor","c.set.yeast":"vaccine plant: recombinant yeast",
  "c.set.gun":"farm research station: plant cells","c.set.cell":"biotech lab: animal cells",
  "v.g":"doublings","v.n":"cells per mL",
  "v.crude":"crude product","v.rec":"kept after downstream",
  "v.fin":"pure product","c.stat":"stationary phase: growth stops",
  "t1":"In {t} h with a doubling time of {td} min the cells double {g} times: {n} cells per mL. In {V} L that gives about {c} g of crude product; after {s} downstream steps at {R} % each, {rec} % is left: {f} g.","t1.full":"In {t} h ({g} doublings) the culture reaches its limit, {n} cells per mL, and growth stops (stationary phase). In {V} L that gives about {c} g of crude product; after {s} steps at {R} % each, {rec} % is left: {f} g.",
  "t2":"Competent host: DNA is hydrophilic and cannot pass through cell membranes. Bacteria are made competent by treating them with a divalent cation such as calcium, kept on ice, given a brief heat shock at 42 °C and put back on ice, so the rDNA enters. Other ways: microinjection into an animal cell's nucleus, biolistics (gene gun) for plants, and disarmed pathogen vectors.","t3.flask":"A school-scale run: E. coli made competent with Ca²⁺ and heat shock, then spread on a plate with an antibiotic so only transformed cells grow. A 1 L flask gives only small amounts of product.",
  "t3.tank":"Industry needs large volumes: stirred-tank bioreactors of 100–1000 L or more keep the temperature, pH, substrate, salts, vitamins and oxygen at their best, so the cells keep making the product.","t3.yeast":"Yeast is a eukaryotic host: it can fold and process human proteins better than bacteria. Recombinant yeast grown in bioreactors makes vaccine proteins; the product then goes through downstream processing and quality checks.",
  "t3.gun":"Plant cells have a tough cell wall, so DNA is fired in on gold or tungsten particles (biolistics). The transformed cells can grow into whole plants or be grown as a cell culture in a bioreactor.","t3.cell":"Animal cells take DNA by microinjection straight into the nucleus. Animal cells grow slowly (they double in about a day), so bioreactor runs are long and each downstream step must lose little product.",
  "t4":"A stirred-tank bioreactor is a vessel with a curved base for good mixing; the stirrer mixes the culture and spreads oxygen, a sparger bubbles sterile air, and there are systems for foam control, temperature and pH control, and sampling ports to withdraw small volumes.","t5":"Downstream processing: once made, the product is separated and purified, then formulated with suitable preservatives. Medicines must pass clinical trials and strict quality control before they reach people.",
  "t6":"Only some cells take up the rDNA, so they are selected: an antibiotic-resistance marker lets transformed cells grow on antibiotic plates, and insertional inactivation of the β-galactosidase gene makes recombinant colonies stay white while the others turn blue on a chromogenic substrate.","t7.heat":"Mode: heat shock. Cold → 42 °C → cold makes the membrane let the plasmid in; it works for bacteria and yeast.",
  "t7.micro":"Mode: microinjection. A fine glass needle puts DNA straight into the nucleus of an animal cell, for example a fertilised egg.","t7.gun":"Mode: gene gun. High-velocity micro-particles of gold or tungsten coated with DNA are shot into plant cells.",
  "t7.agro":"Mode: disarmed pathogen. Agrobacterium tumefaciens normally gives plants tumours; with its harmful genes removed it delivers useful genes into plant cells.","c.in":"into the host",
  "c.stir":"stirrer (mixes, spreads oxygen)","c.sparg":"sparger: sterile air",
  "c.probe":"pH, temperature and oxygen probes","c.dens":"{n} cells per mL",
  "c.crude":"crude: {c} g","c.down":"downstream: separation → purification → formulation",
  "c.c0":"crude","c.fin":"pure: {f} g ({p} % kept)",
  "c.qc":"medicines: clinical trials and quality control","q1":"On the board: a {V} L bioreactor starts with 10⁶ cells per mL, doubling every {td} min for {t} h (at most 10¹⁰ per mL, giving 1 g per L). Then {s} downstream steps each keep {R} %. How much crude and how much pure product?",
  "s1c":"crude = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"crude about {c} g; pure about {f} g",
  "q2":"Bacteria double every {td} min. By how many times do they multiply in {t} hours (if nothing runs out)?","a2":"{x} times",
  "q3":"A run gives {c} g of crude product. Each of {s} downstream steps keeps {R} %. How much pure product is left?","a3":"about {f} g",
  "q4.0":"Which method? Cells are treated with calcium ions, kept on ice, warmed briefly to 42 °C and put back on ice so they take up a plasmid.","q4.1":"Which method? DNA must go straight into the nucleus of an animal cell.",
  "q4.2":"Which method? Plant cells are bombarded with gold or tungsten particles coated with DNA.","q4.3":"Which method? A plant tumour-causing bacterium, made harmless, carries the gene into plant cells.",
  "s4a":"Ask what the host is (bacterium, animal cell or plant cell) and how the DNA gets past the membrane or wall.","s4.0":"Ca²⁺ and the cold–hot–cold shock make bacteria competent.",
  "s4.1":"A micro-needle places the DNA in the nucleus.","s4.2":"Particles carry the DNA through the cell wall.",
  "s4.3":"The pathogen's natural gene-transfer system is used as a vector.","q5":"Upstream or downstream? {x}",
  "s5a":"Upstream is everything before and during growth in the bioreactor; downstream is everything after the product is made.","s5.up":"It happens before or during growth.",
  "s5.dn":"It happens after the product is made.","a5.up":"upstream (before and during growth)",
  "a5.dn":"downstream processing","ud.0":"a sterile medium with sugars, salts and vitamins is prepared",
  "ud.1":"the transformed host strain is added to the bioreactor","ud.2":"pH, temperature and oxygen are kept right while the cells grow",
  "ud.3":"the product is separated from the cells and purified","ud.4":"the product is formulated with preservatives",
  "ud.5":"a medicine goes through clinical trials and quality control","q6":"A 1 L flask gives {m} mg of product. About how much would a {V} L stirred-tank bioreactor give under the same conditions?",
  "a6":"about {g} g","und.m":"method: {m}"
 },
 es:{
  "sw.g0":"casi 0 g","sw.flask":"Un laboratorio escolar mete un gen nuevo en bacterias E. coli y las cultiva en un matraz de {V} L.","sw.tank":"Una fábrica cultiva bacterias con un gen nuevo en un tanque de acero de {V} L (un biorreactor).","sw.yeast":"Una fábrica cultiva levaduras con un gen nuevo en un tanque de {V} L para hacer una proteína de vacuna.","sw.gun":"Unos investigadores disparan un gen nuevo dentro de células de planta con una \"pistola de genes\" y luego las cultivan en {V} L.","sw.cell":"Una aguja diminuta mete un gen nuevo en células animales, que luego crecen en {V} L.","sw.copy":"Las células copian el gen y fabrican un producto útil, como un medicamento.","sw.double":"Las células se <b>duplican</b>: 1 se vuelve 2, luego 4, luego 8… Aquí se duplican cada {td} minutos.","sw.dbl":"En {t} h: {t} × 60 ÷ {td} = <b>{g} duplicaciones</b>. Eso da unos <b>{crude}</b> de producto bruto (sin limpiar).","sw.dblFull":"En {t} h: {t} × 60 ÷ {td} = <b>{g} duplicaciones</b>. Son tantas que las células se quedan sin espacio ni alimento, así que dejan de crecer. Eso da unos <b>{crude}</b> de producto bruto (sin limpiar).","sw.clean1":"Limpiarlo lleva {s} paso, y cada paso conserva solo el {R} %. Al final se conserva el {rec} %: <b>{fin}</b> de producto puro.","sw.cleanN":"Limpiarlo lleva {s} pasos, y cada paso conserva solo el {R} %. Al final se conserva el {rec} %: <b>{fin}</b> de producto puro.","sw.try":"Pruébalo: acorta el tiempo de duplicación y mira cómo se dispara el número de células en el biorreactor.",
  "name":"Proceso biotecnológico: huéspedes competentes, biorreactores y procesamiento posterior",
  "fsub":"después de fabricar el DNA recombinante: meterlo en un huésped competente, cultivar el huésped en un biorreactor (las células se duplican cada t_d) y recuperar el producto paso a paso (se conserva R en cada paso)","idea":"Un DNA recombinante no sirve hasta que una célula huésped lo toma y fabrica el producto. El huésped se hace competente, se transforma, se selecciona y se cultiva en grandes biorreactores; después el producto se separa, purifica y formula. Cada duplicación multiplica las células por 2, y cada paso de purificación conserva solo parte del producto.",
  "p.m":"cómo entra el DNA en el huésped","p.V":"volumen de cultivo",
  "p.td":"tiempo de duplicación (min)","p.t":"tiempo de cultivo (h)",
  "p.R":"recuperación por paso","p.s":"pasos posteriores",
  "m.heat":"tratamiento con Ca²⁺ + choque térmico (células competentes)","m.micro":"microinyección",
  "m.gun":"biolística (pistola de genes)","m.agro":"vector patógeno desarmado (Agrobacterium)",
  "ex.flask":"🧫 E. coli competente en un matraz escolar","ex.tank":"🏭 Biorreactor de tanque agitado (fábrica)",
  "ex.yeast":"💉 Levadura recombinante para una vacuna","ex.gun":"🌱 Pistola de genes en una estación agrícola",
  "ex.cell":"🧬 Células animales microinyectadas","c.set.flask":"laboratorio escolar: matraz de 1 L",
  "c.set.tank":"fábrica: biorreactor de tanque agitado","c.set.yeast":"planta de vacunas: levadura recombinante",
  "c.set.gun":"estación agrícola: células vegetales","c.set.cell":"laboratorio de biotecnología: células animales",
  "v.g":"duplicaciones","v.n":"células por mL",
  "v.crude":"producto bruto","v.rec":"conservado tras el procesamiento",
  "v.fin":"producto puro","c.stat":"fase estacionaria: el crecimiento se detiene",
  "t1":"En {t} h, con un tiempo de duplicación de {td} min, las células se duplican {g} veces: {n} células por mL. En {V} L eso da unos {c} g de producto bruto; tras {s} pasos posteriores al {R} % cada uno queda el {rec} %: {f} g.","t1.full":"En {t} h ({g} duplicaciones) el cultivo llega a su límite, {n} células por mL, y el crecimiento se detiene (fase estacionaria). En {V} L eso da unos {c} g de producto bruto; tras {s} pasos al {R} % queda el {rec} %: {f} g.",
  "t2":"Huésped competente: el DNA es hidrófilo y no atraviesa las membranas. Las bacterias se hacen competentes tratándolas con un catión divalente como el calcio, en hielo, con un breve choque térmico a 42 °C y otra vez en hielo, y así entra el rDNA. Otras vías: microinyección en el núcleo de una célula animal, biolística (pistola de genes) para plantas y vectores de patógenos desarmados.","t3.flask":"Una prueba a escala escolar: E. coli hecha competente con Ca²⁺ y choque térmico, luego sembrada en una placa con antibiótico para que solo crezcan las células transformadas. Un matraz de 1 L da muy poco producto.",
  "t3.tank":"La industria necesita grandes volúmenes: los biorreactores de tanque agitado de 100–1000 L o más mantienen óptimos la temperatura, el pH, el sustrato, las sales, las vitaminas y el oxígeno, para que las células sigan fabricando el producto.","t3.yeast":"La levadura es un huésped eucariota: pliega y procesa las proteínas humanas mejor que las bacterias. La levadura recombinante cultivada en biorreactores fabrica proteínas de vacunas; luego el producto pasa por el procesamiento posterior y controles de calidad.",
  "t3.gun":"Las células vegetales tienen una pared dura, así que el DNA se dispara sobre partículas de oro o tungsteno (biolística). Las células transformadas pueden formar plantas enteras o cultivarse en un biorreactor.","t3.cell":"Las células animales reciben el DNA por microinyección directa en el núcleo. Crecen despacio (se duplican en un día más o menos), así que los cultivos son largos y cada paso posterior debe perder poco producto.",
  "t4":"Un biorreactor de tanque agitado es un recipiente de fondo curvo para mezclar bien; el agitador mezcla el cultivo y reparte el oxígeno, un difusor burbujea aire estéril, y hay sistemas de control de espuma, temperatura y pH, y puertos para sacar pequeñas muestras.","t5":"Procesamiento posterior: una vez fabricado, el producto se separa y purifica, y luego se formula con conservantes adecuados. Los medicamentos deben superar ensayos clínicos y un estricto control de calidad antes de llegar a la gente.",
  "t6":"Solo algunas células toman el rDNA, así que se seleccionan: un marcador de resistencia a antibióticos deja crecer las transformadas en placas con antibiótico, y la inactivación por inserción del gen de la β-galactosidasa hace que las colonias recombinantes queden blancas y las demás se vuelvan azules con un sustrato cromogénico.","t7.heat":"Modo: choque térmico. Frío → 42 °C → frío hace que la membrana deje pasar el plásmido; sirve para bacterias y levaduras.",
  "t7.micro":"Modo: microinyección. Una aguja de vidrio finísima pone el DNA directamente en el núcleo de una célula animal, por ejemplo un óvulo fecundado.","t7.gun":"Modo: pistola de genes. Micropartículas de oro o tungsteno cubiertas de DNA se disparan a gran velocidad contra células vegetales.",
  "t7.agro":"Modo: patógeno desarmado. Agrobacterium tumefaciens causa tumores en las plantas; sin sus genes dañinos, lleva genes útiles a las células vegetales.","c.in":"hacia el huésped",
  "c.stir":"agitador (mezcla, reparte oxígeno)","c.sparg":"difusor: aire estéril",
  "c.probe":"sondas de pH, temperatura y oxígeno","c.dens":"{n} células por mL",
  "c.crude":"bruto: {c} g","c.down":"posterior: separación → purificación → formulación",
  "c.c0":"bruto","c.fin":"puro: {f} g ({p} % conservado)",
  "c.qc":"medicamentos: ensayos clínicos y control de calidad","q1":"En la pizarra: un biorreactor de {V} L empieza con 10⁶ células por mL, que se duplican cada {td} min durante {t} h (como mucho 10¹⁰ por mL, que dan 1 g por L). Después {s} pasos posteriores conservan el {R} % cada uno. ¿Cuánto producto bruto y cuánto puro hay?",
  "s1c":"bruto = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"bruto unos {c} g; puro unos {f} g",
  "q2":"Unas bacterias se duplican cada {td} min. ¿Cuántas veces se multiplican en {t} horas (si no se acaba nada)?","a2":"{x} veces",
  "q3":"Un cultivo da {c} g de producto bruto. Cada uno de {s} pasos posteriores conserva el {R} %. ¿Cuánto producto puro queda?","a3":"unos {f} g",
  "q4.0":"¿Qué método? Las células se tratan con iones de calcio, se ponen en hielo, se calientan un momento a 42 °C y vuelven al hielo para que tomen un plásmido.","q4.1":"¿Qué método? El DNA debe ir directamente al núcleo de una célula animal.",
  "q4.2":"¿Qué método? Se bombardean células vegetales con partículas de oro o tungsteno cubiertas de DNA.","q4.3":"¿Qué método? Una bacteria que causa tumores en plantas, hecha inofensiva, lleva el gen a las células vegetales.",
  "s4a":"Pregunta qué es el huésped (bacteria, célula animal o vegetal) y cómo atraviesa el DNA la membrana o la pared.","s4.0":"El Ca²⁺ y el choque frío–calor–frío hacen competentes a las bacterias.",
  "s4.1":"Una microaguja coloca el DNA en el núcleo.","s4.2":"Las partículas llevan el DNA a través de la pared celular.",
  "s4.3":"Se usa como vector el sistema natural de transferencia de genes del patógeno.","q5":"¿Previo o posterior? {x}",
  "s5a":"Lo previo es todo lo de antes y durante el cultivo en el biorreactor; lo posterior es todo lo de después de fabricar el producto.","s5.up":"Ocurre antes o durante el cultivo.",
  "s5.dn":"Ocurre después de fabricar el producto.","a5.up":"previo (antes y durante el cultivo)",
  "a5.dn":"procesamiento posterior","ud.0":"se prepara un medio estéril con azúcares, sales y vitaminas",
  "ud.1":"se añade al biorreactor la cepa huésped transformada","ud.2":"se mantienen el pH, la temperatura y el oxígeno mientras crecen las células",
  "ud.3":"el producto se separa de las células y se purifica","ud.4":"el producto se formula con conservantes",
  "ud.5":"un medicamento pasa ensayos clínicos y control de calidad","q6":"Un matraz de 1 L da {m} mg de producto. ¿Cuánto daría, más o menos, un biorreactor de tanque agitado de {V} L en las mismas condiciones?",
  "a6":"unos {g} g","und.m":"método: {m}"
 },
 hi:{
  "sw.g0":"लगभग 0 g","sw.flask":"स्कूल की एक प्रयोगशाला ई. कोलाई जीवाणुओं में एक नया जीन डालती है और उन्हें {V} L के फ़्लास्क में उगाती है।","sw.tank":"एक कारखाना नए जीन वाले जीवाणुओं को {V} L के स्टील टैंक (जैव रिएक्टर) में उगाता है।","sw.yeast":"एक कारखाना टीके का प्रोटीन बनाने के लिए नए जीन वाले यीस्ट को {V} L के टैंक में उगाता है।","sw.gun":"शोधकर्ता \"जीन गन\" से पौधे की कोशिकाओं में नया जीन दागते हैं, फिर कोशिकाओं को {V} L में उगाते हैं।","sw.cell":"एक बहुत बारीक सुई जंतु कोशिकाओं में नया जीन डालती है, जो फिर {V} L में बढ़ती हैं।","sw.copy":"कोशिकाएँ जीन की प्रतियाँ बनाती हैं और एक उपयोगी उत्पाद बनाती हैं, जैसे कोई दवा।","sw.double":"कोशिकाएँ <b>दोगुनी</b> होती हैं: 1 से 2, फिर 4, फिर 8… यहाँ वे हर {td} मिनट में दोगुनी होती हैं।","sw.dbl":"{t} h में: {t} × 60 ÷ {td} = <b>{g} बार दोगुना होना</b>। इससे लगभग <b>{crude}</b> कच्चा (अशुद्ध) उत्पाद बनता है।","sw.dblFull":"{t} h में: {t} × 60 ÷ {td} = <b>{g} बार दोगुना होना</b>। यह इतना ज़्यादा है कि कोशिकाओं के लिए जगह और भोजन ख़त्म हो जाता है, इसलिए बढ़ना रुक जाता है। इससे लगभग <b>{crude}</b> कच्चा (अशुद्ध) उत्पाद बनता है।","sw.clean1":"इसे साफ़ करने में {s} चरण लगता है, और हर चरण केवल {R} % बचाता है। अंत में {rec} % बचता है: <b>{fin}</b> शुद्ध उत्पाद।","sw.cleanN":"इसे साफ़ करने में {s} चरण लगते हैं, और हर चरण केवल {R} % बचाता है। अंत में {rec} % बचता है: <b>{fin}</b> शुद्ध उत्पाद।","sw.try":"करके देखें: दोगुना होने का समय कम करें और जैव रिएक्टर में कोशिकाओं की गिनती को तेज़ी से बढ़ते देखें।",
  "name":"जैव प्रौद्योगिकी प्रक्रम: सक्षम परपोषी, जैव रिएक्टर और अनुप्रवाह संसाधन",
  "fsub":"पुनर्योगज डीएनए बनने के बाद: इसे सक्षम परपोषी में डालिए, परपोषी को जैव रिएक्टर में उगाइए (कोशिकाएँ हर t_d में दोगुनी), फिर उत्पाद को चरण दर चरण निकालिए (हर चरण में R बचता है)","idea":"पुनर्योगज डीएनए तब तक बेकार है जब तक कोई परपोषी कोशिका इसे लेकर उत्पाद न बनाए। परपोषी को सक्षम बनाया जाता है, रूपांतरित किया जाता है, चुना जाता है और बड़े जैव रिएक्टरों में उगाया जाता है; फिर उत्पाद को पृथक, शुद्ध और सूत्रित किया जाता है। हर बार दोगुना होने पर कोशिकाएँ 2 गुना होती हैं, और हर शोधन चरण उत्पाद का कुछ भाग ही बचाता है।",
  "p.m":"डीएनए परपोषी में कैसे जाता है","p.V":"संवर्धन का आयतन",
  "p.td":"दोगुना होने का समय (मिनट)","p.t":"वृद्धि का समय (घंटे)",
  "p.R":"हर चरण में प्राप्ति","p.s":"अनुप्रवाह चरण",
  "m.heat":"Ca²⁺ उपचार + ऊष्मा आघात (सक्षम कोशिकाएँ)","m.micro":"सूक्ष्म अंतःक्षेपण",
  "m.gun":"बायोलिस्टिक्स (जीन गन)","m.agro":"निरस्त्रीकृत रोगजनक वाहक (एग्रोबैक्टीरियम)",
  "ex.flask":"🧫 विद्यालय फ्लास्क में सक्षम ई. कोलाई","ex.tank":"🏭 विलोडित टंकी जैव रिएक्टर (कारखाना)",
  "ex.yeast":"💉 टीके के लिए पुनर्योगज यीस्ट","ex.gun":"🌱 कृषि अनुसंधान केंद्र पर जीन गन",
  "ex.cell":"🧬 सूक्ष्म अंतःक्षेपित जंतु कोशिकाएँ","c.set.flask":"विद्यालय प्रयोगशाला: 1 लीटर फ्लास्क",
  "c.set.tank":"कारखाना: विलोडित टंकी जैव रिएक्टर","c.set.yeast":"टीका संयंत्र: पुनर्योगज यीस्ट",
  "c.set.gun":"कृषि अनुसंधान केंद्र: पादप कोशिकाएँ","c.set.cell":"जैव प्रौद्योगिकी प्रयोगशाला: जंतु कोशिकाएँ",
  "v.g":"दोगुना होने की संख्या","v.n":"प्रति mL कोशिकाएँ",
  "v.crude":"कच्चा उत्पाद","v.rec":"अनुप्रवाह के बाद बचा",
  "v.fin":"शुद्ध उत्पाद","c.stat":"स्थिर प्रावस्था: वृद्धि रुकती है",
  "t1":"{t} घंटे में, {td} मिनट के दोगुना होने के समय से, कोशिकाएँ {g} बार दोगुनी होती हैं: प्रति mL {n} कोशिकाएँ। {V} लीटर में इससे लगभग {c} g कच्चा उत्पाद मिलता है; {R} % वाले {s} अनुप्रवाह चरणों के बाद {rec} % बचता है: {f} g।","t1.full":"{t} घंटे ({g} बार दोगुना) में संवर्धन अपनी सीमा, प्रति mL {n} कोशिकाएँ, तक पहुँचता है और वृद्धि रुक जाती है (स्थिर प्रावस्था)। {V} लीटर में लगभग {c} g कच्चा उत्पाद; {R} % वाले {s} चरणों के बाद {rec} % बचता है: {f} g।",
  "t2":"सक्षम परपोषी: डीएनए जलस्नेही है और कोशिका झिल्ली पार नहीं कर सकता। जीवाणुओं को कैल्शियम जैसे द्विसंयोजी धनायन से उपचारित कर, बर्फ़ पर रखकर, 42 °C पर क्षणिक ऊष्मा आघात देकर और फिर बर्फ़ पर रखकर सक्षम बनाया जाता है, जिससे पुनर्योगज डीएनए भीतर जाता है। दूसरे तरीके: जंतु कोशिका के केंद्रक में सूक्ष्म अंतःक्षेपण, पौधों के लिए बायोलिस्टिक्स (जीन गन), और निरस्त्रीकृत रोगजनक वाहक।","t3.flask":"विद्यालय स्तर का प्रयोग: Ca²⁺ और ऊष्मा आघात से सक्षम बनाए गए ई. कोलाई को प्रतिजैविक वाली प्लेट पर फैलाया जाता है ताकि केवल रूपांतरित कोशिकाएँ उगें। 1 लीटर फ्लास्क से बहुत कम उत्पाद मिलता है।",
  "t3.tank":"उद्योग को बड़े आयतन चाहिए: 100–1000 लीटर या अधिक के विलोडित टंकी जैव रिएक्टर ताप, pH, क्रियाधार, लवण, विटामिन और ऑक्सीजन को सर्वोत्तम रखते हैं, ताकि कोशिकाएँ उत्पाद बनाती रहें।","t3.yeast":"यीस्ट यूकैरियोटी परपोषी है: यह मानव प्रोटीनों को जीवाणुओं से बेहतर मोड़ और संसाधित कर सकता है। जैव रिएक्टरों में उगाया पुनर्योगज यीस्ट टीका प्रोटीन बनाता है; फिर उत्पाद अनुप्रवाह संसाधन और गुणवत्ता जाँच से गुज़रता है।",
  "t3.gun":"पादप कोशिकाओं में कठोर कोशिका भित्ति होती है, इसलिए डीएनए को सोने या टंगस्टन के कणों पर दागा जाता है (बायोलिस्टिक्स)। रूपांतरित कोशिकाएँ पूरे पौधे बन सकती हैं या जैव रिएक्टर में संवर्धित की जा सकती हैं।","t3.cell":"जंतु कोशिकाओं में डीएनए सीधे केंद्रक में सूक्ष्म अंतःक्षेपण से जाता है। जंतु कोशिकाएँ धीरे बढ़ती हैं (लगभग एक दिन में दोगुनी), इसलिए जैव रिएक्टर में संवर्धन लंबा चलता है और हर अनुप्रवाह चरण में कम उत्पाद खोना चाहिए।",
  "t4":"विलोडित टंकी जैव रिएक्टर अच्छे मिश्रण के लिए वक्र तल वाला पात्र है; विलोडक संवर्धन को मिलाता और ऑक्सीजन फैलाता है, स्पार्जर निर्जीवाणु हवा के बुलबुले देता है, और झाग नियंत्रण, ताप व pH नियंत्रण तथा थोड़ा नमूना निकालने के द्वार होते हैं।","t5":"अनुप्रवाह संसाधन: बनने के बाद उत्पाद को पृथक और शुद्ध किया जाता है, फिर उपयुक्त परिरक्षकों के साथ सूत्रित किया जाता है। औषधियों को लोगों तक पहुँचने से पहले नैदानिक परीक्षणों और कड़े गुणवत्ता नियंत्रण से गुज़रना होता है।",
  "t6":"केवल कुछ कोशिकाएँ पुनर्योगज डीएनए लेती हैं, इसलिए उन्हें चुना जाता है: प्रतिजैविक प्रतिरोध चिह्नक से रूपांतरित कोशिकाएँ प्रतिजैविक प्लेटों पर उगती हैं, और β-गैलेक्टोसाइडेज़ जीन के निवेशी निष्क्रियण से वर्णोत्पादक क्रियाधार पर पुनर्योगज कॉलोनियाँ सफ़ेद रहती हैं और बाकी नीली हो जाती हैं।","t7.heat":"विधि: ऊष्मा आघात। ठंडा → 42 °C → ठंडा करने से झिल्ली प्लाज्मिड को भीतर जाने देती है; यह जीवाणुओं और यीस्ट के लिए काम करता है।",
  "t7.micro":"विधि: सूक्ष्म अंतःक्षेपण। काँच की बहुत पतली सुई डीएनए को सीधे जंतु कोशिका, जैसे निषेचित अंडे, के केंद्रक में डालती है।","t7.gun":"विधि: जीन गन। डीएनए से लिपटे सोने या टंगस्टन के सूक्ष्म कण तेज़ गति से पादप कोशिकाओं में दागे जाते हैं।",
  "t7.agro":"विधि: निरस्त्रीकृत रोगजनक। एग्रोबैक्टीरियम ट्यूमीफ़ेशियंस सामान्यतः पौधों में अर्बुद बनाता है; हानिकारक जीन हटाने पर यह उपयोगी जीन पादप कोशिकाओं तक पहुँचाता है।","c.in":"परपोषी में",
  "c.stir":"विलोडक (मिलाता, ऑक्सीजन फैलाता)","c.sparg":"स्पार्जर: निर्जीवाणु हवा",
  "c.probe":"pH, ताप और ऑक्सीजन जाँच","c.dens":"प्रति mL {n} कोशिकाएँ",
  "c.crude":"कच्चा: {c} g","c.down":"अनुप्रवाह: पृथक्करण → शोधन → सूत्रण",
  "c.c0":"कच्चा","c.fin":"शुद्ध: {f} g ({p} % बचा)",
  "c.qc":"औषधियाँ: नैदानिक परीक्षण और गुणवत्ता नियंत्रण","q1":"बोर्ड पर: {V} लीटर जैव रिएक्टर प्रति mL 10⁶ कोशिकाओं से शुरू होता है, जो {t} घंटे तक हर {td} मिनट में दोगुनी होती हैं (अधिकतम प्रति mL 10¹⁰, जिससे प्रति लीटर 1 g)। फिर {s} अनुप्रवाह चरण हर एक में {R} % बचाते हैं। कितना कच्चा और कितना शुद्ध उत्पाद?",
  "s1c":"कच्चा = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"कच्चा लगभग {c} g; शुद्ध लगभग {f} g",
  "q2":"जीवाणु हर {td} मिनट में दोगुने होते हैं। {t} घंटे में वे कितने गुना हो जाते हैं (यदि कुछ खत्म न हो)?","a2":"{x} गुना",
  "q3":"एक संवर्धन से {c} g कच्चा उत्पाद मिलता है। {s} अनुप्रवाह चरणों में से हर एक {R} % बचाता है। कितना शुद्ध उत्पाद बचता है?","a3":"लगभग {f} g",
  "q4.0":"कौन सी विधि? कोशिकाओं को कैल्शियम आयनों से उपचारित कर बर्फ़ पर रखा, क्षण भर 42 °C पर गर्म किया और फिर बर्फ़ पर रखा ताकि वे प्लाज्मिड ले लें।","q4.1":"कौन सी विधि? डीएनए को सीधे जंतु कोशिका के केंद्रक में जाना है।",
  "q4.2":"कौन सी विधि? पादप कोशिकाओं पर डीएनए से लिपटे सोने या टंगस्टन के कणों की बौछार की जाती है।","q4.3":"कौन सी विधि? पौधों में अर्बुद बनाने वाला जीवाणु, हानिरहित बनाकर, जीन को पादप कोशिकाओं में ले जाता है।",
  "s4a":"पूछिए कि परपोषी क्या है (जीवाणु, जंतु कोशिका या पादप कोशिका) और डीएनए झिल्ली या भित्ति कैसे पार करता है।","s4.0":"Ca²⁺ और ठंडा–गर्म–ठंडा आघात जीवाणुओं को सक्षम बनाते हैं।",
  "s4.1":"सूक्ष्म सुई डीएनए को केंद्रक में रखती है।","s4.2":"कण डीएनए को कोशिका भित्ति के पार ले जाते हैं।",
  "s4.3":"रोगजनक के प्राकृतिक जीन स्थानांतरण तंत्र को वाहक बनाया जाता है।","q5":"उर्ध्वप्रवाह या अनुप्रवाह? {x}",
  "s5a":"उर्ध्वप्रवाह वह सब है जो जैव रिएक्टर में वृद्धि से पहले और दौरान होता है; अनुप्रवाह वह सब जो उत्पाद बनने के बाद होता है।","s5.up":"यह वृद्धि से पहले या दौरान होता है।",
  "s5.dn":"यह उत्पाद बनने के बाद होता है।","a5.up":"उर्ध्वप्रवाह (वृद्धि से पहले और दौरान)",
  "a5.dn":"अनुप्रवाह संसाधन","ud.0":"शर्करा, लवण और विटामिन वाला निर्जीवाणु माध्यम तैयार किया जाता है",
  "ud.1":"रूपांतरित परपोषी उपभेद जैव रिएक्टर में डाला जाता है","ud.2":"कोशिकाओं के बढ़ते समय pH, ताप और ऑक्सीजन ठीक रखे जाते हैं",
  "ud.3":"उत्पाद को कोशिकाओं से अलग कर शुद्ध किया जाता है","ud.4":"उत्पाद को परिरक्षकों के साथ सूत्रित किया जाता है",
  "ud.5":"औषधि नैदानिक परीक्षणों और गुणवत्ता नियंत्रण से गुज़रती है","q6":"1 लीटर फ्लास्क से {m} mg उत्पाद मिलता है। समान परिस्थितियों में {V} लीटर का विलोडित टंकी जैव रिएक्टर लगभग कितना देगा?",
  "a6":"लगभग {g} g","und.m":"विधि: {m}"
 },
 te:{
  "sw.g0":"దాదాపు 0 g","sw.flask":"బడి ప్రయోగశాల ఒకటి ఈ. కోలై బ్యాక్టీరియాలోకి కొత్త జన్యువును ప్రవేశపెట్టి, వాటిని {V} L ఫ్లాస్క్‌లో పెంచుతుంది.","sw.tank":"ఒక కర్మాగారం కొత్త జన్యువు ఉన్న బ్యాక్టీరియాను {V} L ఉక్కు ట్యాంకులో (బయోరియాక్టర్) పెంచుతుంది.","sw.yeast":"టీకా ప్రోటీన్ తయారీకి ఒక కర్మాగారం కొత్త జన్యువు ఉన్న ఈస్ట్‌ను {V} L ట్యాంకులో పెంచుతుంది.","sw.gun":"పరిశోధకులు \"జీన్ గన్\" తో మొక్క కణాల్లోకి కొత్త జన్యువును కాలుస్తారు, తర్వాత కణాలను {V} L లో పెంచుతారు.","sw.cell":"ఒక చిన్న సూది జంతు కణాల్లోకి కొత్త జన్యువును ప్రవేశపెడుతుంది, తర్వాత అవి {V} L లో పెరుగుతాయి.","sw.copy":"కణాలు జన్యువును నకలు చేసి, ఒక మందు లాంటి ఉపయోగకరమైన ఉత్పత్తిని తయారు చేస్తాయి.","sw.double":"కణాలు <b>రెట్టింపు</b> అవుతాయి: 1 నుంచి 2, తర్వాత 4, తర్వాత 8… ఇక్కడ అవి ప్రతి {td} నిమిషాలకు రెట్టింపు అవుతాయి.","sw.dbl":"{t} h లో: {t} × 60 ÷ {td} = <b>{g} రెట్టింపులు</b>. దాంతో సుమారు <b>{crude}</b> ముడి (శుద్ధి చేయని) ఉత్పత్తి వస్తుంది.","sw.dblFull":"{t} h లో: {t} × 60 ÷ {td} = <b>{g} రెట్టింపులు</b>. అవి ఎంత ఎక్కువంటే కణాలకు చోటు, ఆహారం అయిపోతాయి, కాబట్టి పెరుగుదల ఆగిపోతుంది. దాంతో సుమారు <b>{crude}</b> ముడి (శుద్ధి చేయని) ఉత్పత్తి వస్తుంది.","sw.clean1":"దాన్ని శుద్ధి చేయడానికి పట్టే దశలు: {s}; ప్రతి దశ {R} % మాత్రమే నిలుపుతుంది. చివరికి {rec} % మిగులుతుంది: <b>{fin}</b> స్వచ్ఛమైన ఉత్పత్తి.","sw.cleanN":"దాన్ని శుద్ధి చేయడానికి పట్టే దశలు: {s}; ప్రతి దశ {R} % మాత్రమే నిలుపుతుంది. చివరికి {rec} % మిగులుతుంది: <b>{fin}</b> స్వచ్ఛమైన ఉత్పత్తి.","sw.try":"ప్రయత్నించండి: రెట్టింపు సమయాన్ని తగ్గించి, బయోరియాక్టర్‌లో కణాల సంఖ్య దూసుకుపోవడం చూడండి.",
  "name":"జీవసాంకేతిక ప్రక్రియ: సమర్థ అతిథేయి, బయోరియాక్టర్లు, దిగువ ప్రక్రియ",
  "fsub":"పునఃసంయోజక డీఎన్ఏ తయారైన తర్వాత: దాన్ని సమర్థ అతిథేయిలోకి చేర్చండి, అతిథేయిని బయోరియాక్టర్‌లో పెంచండి (కణాలు ప్రతి t_d కి రెట్టింపు), తర్వాత ఉత్పత్తిని దశలవారీగా తిరిగి పొందండి (ప్రతి దశలో R మిగులుతుంది)","idea":"అతిథేయి కణం తీసుకుని ఉత్పత్తి చేసే వరకు పునఃసంయోజక డీఎన్ఏ నిరుపయోగం. అతిథేయిని సమర్థంగా చేసి, పరివర్తన చేసి, ఎంపిక చేసి, పెద్ద బయోరియాక్టర్లలో పెంచుతారు; తర్వాత ఉత్పత్తిని వేరుచేసి, శుద్ధి చేసి, సూత్రీకరిస్తారు. ప్రతి రెట్టింపు కణాలను 2 రెట్లు చేస్తుంది, ప్రతి శుద్ధి దశ ఉత్పత్తిలో కొంత భాగాన్నే నిలుపుతుంది.",
  "p.m":"డీఎన్ఏ అతిథేయిలోకి ఎలా వెళ్తుంది","p.V":"వర్ధన ఘనపరిమాణం",
  "p.td":"రెట్టింపు సమయం (నిమిషాలు)","p.t":"పెరుగుదల సమయం (గంటలు)",
  "p.R":"ప్రతి దశలో పునఃప్రాప్తి","p.s":"దిగువ దశలు",
  "m.heat":"Ca²⁺ చికిత్స + ఉష్ణ ఆఘాతం (సమర్థ కణాలు)","m.micro":"సూక్ష్మ సూదిమందు",
  "m.gun":"బయోలిస్టిక్స్ (జీన్ గన్)","m.agro":"నిరాయుధ వ్యాధికారక వాహకం (అగ్రోబ్యాక్టీరియం)",
  "ex.flask":"🧫 పాఠశాల ఫ్లాస్క్‌లో సమర్థ ఈ. కోలై","ex.tank":"🏭 కలియబెట్టే ట్యాంక్ బయోరియాక్టర్ (కర్మాగారం)",
  "ex.yeast":"💉 టీకా కోసం పునఃసంయోజక ఈస్ట్","ex.gun":"🌱 వ్యవసాయ పరిశోధన కేంద్రంలో జీన్ గన్",
  "ex.cell":"🧬 సూక్ష్మ సూదిమందు ఇచ్చిన జంతు కణాలు","c.set.flask":"పాఠశాల ప్రయోగశాల: 1 లీటర్ ఫ్లాస్క్",
  "c.set.tank":"కర్మాగారం: కలియబెట్టే ట్యాంక్ బయోరియాక్టర్","c.set.yeast":"టీకా కర్మాగారం: పునఃసంయోజక ఈస్ట్",
  "c.set.gun":"వ్యవసాయ పరిశోధన కేంద్రం: మొక్క కణాలు","c.set.cell":"జీవసాంకేతిక ప్రయోగశాల: జంతు కణాలు",
  "v.g":"రెట్టింపుల సంఖ్య","v.n":"ప్రతి mL కి కణాలు",
  "v.crude":"ముడి ఉత్పత్తి","v.rec":"దిగువ ప్రక్రియ తర్వాత మిగిలింది",
  "v.fin":"శుద్ధ ఉత్పత్తి","c.stat":"స్థిర దశ: పెరుగుదల ఆగుతుంది",
  "t1":"{t} గంటల్లో, {td} నిమిషాల రెట్టింపు సమయంతో కణాలు {g} సార్లు రెట్టింపవుతాయి: ప్రతి mL కి {n} కణాలు. {V} లీటర్లలో అది సుమారు {c} g ముడి ఉత్పత్తి; {R} % చొప్పున {s} దిగువ దశల తర్వాత {rec} % మిగులుతుంది: {f} g.","t1.full":"{t} గంటల్లో ({g} రెట్టింపులు) వర్ధనం తన పరిమితి, ప్రతి mL కి {n} కణాలు, చేరి పెరుగుదల ఆగుతుంది (స్థిర దశ). {V} లీటర్లలో సుమారు {c} g ముడి ఉత్పత్తి; {R} % చొప్పున {s} దశల తర్వాత {rec} % మిగులుతుంది: {f} g.",
  "t2":"సమర్థ అతిథేయి: డీఎన్ఏ జలప్రియం, కణత్వచాన్ని దాటలేదు. బ్యాక్టీరియాను కాల్షియం వంటి ద్విసంయోజక ధన అయాన్‌తో చికిత్స చేసి, మంచుపై ఉంచి, 42 °C వద్ద క్షణిక ఉష్ణ ఆఘాతం ఇచ్చి, మళ్లీ మంచుపై ఉంచితే సమర్థమై పునఃసంయోజక డీఎన్ఏ లోపలికి వెళ్తుంది. ఇతర మార్గాలు: జంతు కణ కేంద్రకంలోకి సూక్ష్మ సూదిమందు, మొక్కలకు బయోలిస్టిక్స్ (జీన్ గన్), నిరాయుధ వ్యాధికారక వాహకాలు.","t3.flask":"పాఠశాల స్థాయి ప్రయోగం: Ca²⁺, ఉష్ణ ఆఘాతంతో సమర్థం చేసిన ఈ. కోలైని యాంటీబయోటిక్ ఉన్న ప్లేట్‌పై పరుస్తారు, పరివర్తన చెందిన కణాలే పెరుగుతాయి. 1 లీటర్ ఫ్లాస్క్ చాలా తక్కువ ఉత్పత్తి ఇస్తుంది.",
  "t3.tank":"పరిశ్రమకు పెద్ద ఘనపరిమాణాలు కావాలి: 100–1000 లీటర్లు లేదా అంతకంటే పెద్ద కలియబెట్టే ట్యాంక్ బయోరియాక్టర్లు ఉష్ణోగ్రత, pH, అధఃస్తరం, లవణాలు, విటమిన్లు, ఆక్సిజన్‌ను ఉత్తమంగా ఉంచుతాయి, దాంతో కణాలు ఉత్పత్తిని తయారుచేస్తూనే ఉంటాయి.","t3.yeast":"ఈస్ట్ నిజకేంద్రక అతిథేయి: ఇది మానవ ప్రోటీన్లను బ్యాక్టీరియా కంటే బాగా మడిచి ప్రాసెస్ చేయగలదు. బయోరియాక్టర్లలో పెంచిన పునఃసంయోజక ఈస్ట్ టీకా ప్రోటీన్లను తయారుచేస్తుంది; తర్వాత ఉత్పత్తి దిగువ ప్రక్రియ, నాణ్యత తనిఖీల గుండా వెళ్తుంది.",
  "t3.gun":"మొక్క కణాలకు గట్టి కణకవచం ఉంటుంది, అందుకే డీఎన్ఏ ను బంగారం లేదా టంగ్‌స్టన్ కణాలపై పేలుస్తారు (బయోలిస్టిక్స్). పరివర్తన చెందిన కణాలు పూర్తి మొక్కలుగా పెరగవచ్చు లేదా బయోరియాక్టర్‌లో వర్ధనం చేయవచ్చు.","t3.cell":"జంతు కణాలకు డీఎన్ఏ నేరుగా కేంద్రకంలోకి సూక్ష్మ సూదిమందుతో చేరుతుంది. జంతు కణాలు నెమ్మదిగా పెరుగుతాయి (సుమారు ఒక రోజులో రెట్టింపు), కాబట్టి బయోరియాక్టర్ వర్ధనం ఎక్కువ కాలం, ప్రతి దిగువ దశ తక్కువ ఉత్పత్తి కోల్పోవాలి.",
  "t4":"కలియబెట్టే ట్యాంక్ బయోరియాక్టర్ బాగా కలవడానికి వంపు అడుగున్న పాత్ర; కలియబెట్టేది వర్ధనాన్ని కలిపి ఆక్సిజన్‌ను వ్యాపింపజేస్తుంది, స్పార్జర్ నిర్జీవాణు గాలి బుడగలు పంపుతుంది, నురుగు నియంత్రణ, ఉష్ణోగ్రత, pH నియంత్రణ, కొద్ది నమూనా తీసే ద్వారాలు ఉంటాయి.","t5":"దిగువ ప్రక్రియ: తయారైన తర్వాత ఉత్పత్తిని వేరుచేసి శుద్ధి చేసి, తగిన సంరక్షకాలతో సూత్రీకరిస్తారు. మందులు ప్రజలను చేరే ముందు వైద్య పరీక్షలు, కఠిన నాణ్యత నియంత్రణను దాటాలి.",
  "t6":"కొన్ని కణాలే పునఃసంయోజక డీఎన్ఏ తీసుకుంటాయి, కాబట్టి వాటిని ఎంపిక చేస్తారు: యాంటీబయోటిక్ నిరోధక గుర్తు పరివర్తన కణాలను యాంటీబయోటిక్ ప్లేట్లపై పెరగనిస్తుంది; β-గెలాక్టోసిడేజ్ జన్యువు చొప్పింపు నిష్క్రియతతో వర్ణజనక అధఃస్తరంపై పునఃసంయోజక కాలనీలు తెల్లగా ఉంటాయి, మిగతావి నీలం అవుతాయి.","t7.heat":"విధానం: ఉష్ణ ఆఘాతం. చల్లని → 42 °C → చల్లని చేయడం వల్ల త్వచం ప్లాస్మిడ్‌ను లోపలికి రానిస్తుంది; ఇది బ్యాక్టీరియా, ఈస్ట్‌కు పనిచేస్తుంది.",
  "t7.micro":"విధానం: సూక్ష్మ సూదిమందు. చాలా సన్నని గాజు సూది డీఎన్ఏ ను నేరుగా జంతు కణం, ఉదాహరణకు ఫలదీకరణ అండం, కేంద్రకంలోకి చేరుస్తుంది.","t7.gun":"విధానం: జీన్ గన్. డీఎన్ఏ పూసిన బంగారం లేదా టంగ్‌స్టన్ సూక్ష్మ కణాలను అధిక వేగంతో మొక్క కణాలలోకి పేలుస్తారు.",
  "t7.agro":"విధానం: నిరాయుధ వ్యాధికారకం. అగ్రోబ్యాక్టీరియం ట్యూమిఫేసియన్స్ సాధారణంగా మొక్కలకు కంతులు కలిగిస్తుంది; హానికర జన్యువులు తొలగిస్తే ఉపయోగకర జన్యువులను మొక్క కణాలకు చేరుస్తుంది.","c.in":"అతిథేయిలోకి",
  "c.stir":"కలియబెట్టేది (కలుపుతుంది, ఆక్సిజన్ వ్యాపింపజేస్తుంది)","c.sparg":"స్పార్జర్: నిర్జీవాణు గాలి",
  "c.probe":"pH, ఉష్ణోగ్రత, ఆక్సిజన్ సూచికలు","c.dens":"ప్రతి mL కి {n} కణాలు",
  "c.crude":"ముడి: {c} g","c.down":"దిగువ: వేరుచేయడం → శుద్ధి → సూత్రీకరణ",
  "c.c0":"ముడి","c.fin":"శుద్ధం: {f} g ({p} % మిగిలింది)",
  "c.qc":"మందులు: వైద్య పరీక్షలు, నాణ్యత నియంత్రణ","q1":"బోర్డుపై: {V} లీటర్ల బయోరియాక్టర్ ప్రతి mL కి 10⁶ కణాలతో మొదలవుతుంది, అవి {t} గంటల పాటు ప్రతి {td} నిమిషాలకు రెట్టింపవుతాయి (గరిష్ఠంగా ప్రతి mL కి 10¹⁰, లీటరుకు 1 g). తర్వాత {s} దిగువ దశల్లో ప్రతిదీ {R} % నిలుపుతుంది. ఎంత ముడి, ఎంత శుద్ధ ఉత్పత్తి?",
  "s1c":"ముడి = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"ముడి సుమారు {c} g; శుద్ధం సుమారు {f} g",
  "q2":"బ్యాక్టీరియా ప్రతి {td} నిమిషాలకు రెట్టింపవుతాయి. {t} గంటల్లో అవి ఎన్ని రెట్లు అవుతాయి (ఏదీ అయిపోకపోతే)?","a2":"{x} రెట్లు",
  "q3":"ఒక వర్ధనం {c} g ముడి ఉత్పత్తి ఇస్తుంది. {s} దిగువ దశల్లో ప్రతిదీ {R} % నిలుపుతుంది. ఎంత శుద్ధ ఉత్పత్తి మిగులుతుంది?","a3":"సుమారు {f} g",
  "q4.0":"ఏ విధానం? కణాలను కాల్షియం అయాన్లతో చికిత్స చేసి, మంచుపై ఉంచి, క్షణం 42 °C కి వేడిచేసి, మళ్లీ మంచుపై ఉంచుతారు, అవి ప్లాస్మిడ్ తీసుకుంటాయి.","q4.1":"ఏ విధానం? డీఎన్ఏ నేరుగా జంతు కణ కేంద్రకంలోకి వెళ్లాలి.",
  "q4.2":"ఏ విధానం? డీఎన్ఏ పూసిన బంగారం లేదా టంగ్‌స్టన్ కణాలతో మొక్క కణాలపై దాడి చేస్తారు.","q4.3":"ఏ విధానం? మొక్కలకు కంతులు కలిగించే బ్యాక్టీరియాను హానిరహితం చేసి, అది జన్యువును మొక్క కణాలకు తీసుకెళ్తుంది.",
  "s4a":"అతిథేయి ఏమిటో (బ్యాక్టీరియా, జంతు కణం లేదా మొక్క కణం), డీఎన్ఏ త్వచాన్ని లేదా కవచాన్ని ఎలా దాటుతుందో అడగండి.","s4.0":"Ca²⁺, చల్లని–వేడి–చల్లని ఆఘాతం బ్యాక్టీరియాను సమర్థం చేస్తాయి.",
  "s4.1":"సూక్ష్మ సూది డీఎన్ఏ ను కేంద్రకంలో ఉంచుతుంది.","s4.2":"కణాలు డీఎన్ఏ ను కణకవచం దాటించి తీసుకెళ్తాయి.",
  "s4.3":"వ్యాధికారకం సహజ జన్యు బదిలీ వ్యవస్థను వాహకంగా వాడతారు.","q5":"ఎగువ ప్రక్రియా లేక దిగువ ప్రక్రియా? {x}",
  "s5a":"బయోరియాక్టర్‌లో పెరుగుదలకు ముందు, పెరుగుదల సమయంలో జరిగేదంతా ఎగువ; ఉత్పత్తి తయారైన తర్వాత జరిగేదంతా దిగువ.","s5.up":"ఇది పెరుగుదలకు ముందు లేదా సమయంలో జరుగుతుంది.",
  "s5.dn":"ఇది ఉత్పత్తి తయారైన తర్వాత జరుగుతుంది.","a5.up":"ఎగువ ప్రక్రియ (పెరుగుదలకు ముందు, సమయంలో)",
  "a5.dn":"దిగువ ప్రక్రియ","ud.0":"చక్కెరలు, లవణాలు, విటమిన్లు ఉన్న నిర్జీవాణు యానకం తయారుచేస్తారు",
  "ud.1":"పరివర్తన చెందిన అతిథేయి జాతిని బయోరియాక్టర్‌లో కలుపుతారు","ud.2":"కణాలు పెరుగుతున్నప్పుడు pH, ఉష్ణోగ్రత, ఆక్సిజన్ సరిగా ఉంచుతారు",
  "ud.3":"ఉత్పత్తిని కణాల నుంచి వేరుచేసి శుద్ధి చేస్తారు","ud.4":"ఉత్పత్తిని సంరక్షకాలతో సూత్రీకరిస్తారు",
  "ud.5":"మందు వైద్య పరీక్షలు, నాణ్యత నియంత్రణ గుండా వెళ్తుంది","q6":"1 లీటర్ ఫ్లాస్క్ {m} mg ఉత్పత్తి ఇస్తుంది. అవే పరిస్థితుల్లో {V} లీటర్ల కలియబెట్టే ట్యాంక్ బయోరియాక్టర్ సుమారు ఎంత ఇస్తుంది?",
  "a6":"సుమారు {g} g","und.m":"విధానం: {m}"
 },
 ta:{
  "sw.g0":"ஏறக்குறைய 0 g","sw.flask":"ஒரு பள்ளி ஆய்வகம் ஈ. கோலை பாக்டீரியாவுக்குள் புதிய மரபணுவைச் செலுத்தி, அவற்றை {V} L குடுவையில் வளர்க்கிறது.","sw.tank":"ஒரு தொழிற்சாலை புதிய மரபணு கொண்ட பாக்டீரியாவை {V} L எஃகுத் தொட்டியில் (உயிர் உலை) வளர்க்கிறது.","sw.yeast":"தடுப்பூசிப் புரதம் தயாரிக்க ஒரு தொழிற்சாலை புதிய மரபணு கொண்ட ஈஸ்டை {V} L தொட்டியில் வளர்க்கிறது.","sw.gun":"ஆய்வாளர்கள் \"மரபணுத் துப்பாக்கி\" மூலம் தாவர செல்களுக்குள் புதிய மரபணுவைச் சுடுகிறார்கள், பிறகு செல்களை {V} L இல் வளர்க்கிறார்கள்.","sw.cell":"ஒரு மிகச் சிறிய ஊசி விலங்கு செல்களுக்குள் புதிய மரபணுவைச் செலுத்துகிறது; பிறகு அவை {V} L இல் வளர்கின்றன.","sw.copy":"செல்கள் மரபணுவை நகலெடுத்து, மருந்து போன்ற பயனுள்ள பொருளை உருவாக்குகின்றன.","sw.double":"செல்கள் <b>இரட்டிப்பாகின்றன</b>: 1 இலிருந்து 2, பிறகு 4, பிறகு 8… இங்கே அவை ஒவ்வொரு {td} நிமிடத்துக்கும் இரட்டிப்பாகின்றன.","sw.dbl":"{t} h இல்: {t} × 60 ÷ {td} = <b>{g} இரட்டிப்புகள்</b>. அதனால் ஏறக்குறைய <b>{crude}</b> கச்சா (தூய்மையாக்காத) பொருள் கிடைக்கிறது.","sw.dblFull":"{t} h இல்: {t} × 60 ÷ {td} = <b>{g} இரட்டிப்புகள்</b>. இவ்வளவு அதிகம் என்பதால் செல்களுக்கு இடமும் உணவும் தீர்ந்து, வளர்ச்சி நின்றுவிடுகிறது. அதனால் ஏறக்குறைய <b>{crude}</b> கச்சா (தூய்மையாக்காத) பொருள் கிடைக்கிறது.","sw.clean1":"அதைத் தூய்மையாக்கத் தேவையான படிகள்: {s}; ஒவ்வொரு படியும் {R} % மட்டுமே காக்கிறது. இறுதியில் {rec} % மீதமாகிறது: <b>{fin}</b> தூய பொருள்.","sw.cleanN":"அதைத் தூய்மையாக்கத் தேவையான படிகள்: {s}; ஒவ்வொரு படியும் {R} % மட்டுமே காக்கிறது. இறுதியில் {rec} % மீதமாகிறது: <b>{fin}</b> தூய பொருள்.","sw.try":"முயன்று பாருங்கள்: இரட்டிப்பு நேரத்தைக் குறைத்து, உயிர் உலையில் செல் எண்ணிக்கை சீறிப் பாய்வதைப் பாருங்கள்.",
  "name":"உயிரித் தொழில்நுட்பச் செயல்முறை: தகுதியான ஓம்புயிர், உயிர் உலைகள், கீழ்நிலைச் செயலாக்கம்",
  "fsub":"மறுசேர்க்கை டிஎன்ஏ உருவான பின்: அதைத் தகுதியான ஓம்புயிரில் செலுத்தி, ஓம்புயிரை உயிர் உலையில் வளர்த்து (செல்கள் ஒவ்வொரு t_d இலும் இரட்டிப்பு), பின்னர் பொருளைப் படிப்படியாக மீட்கவும் (ஒவ்வொரு படியிலும் R மீதம்)","idea":"ஓம்புயிர் செல் ஏற்றுப் பொருளை உருவாக்கும் வரை மறுசேர்க்கை டிஎன்ஏ பயனற்றது. ஓம்புயிர் தகுதியாக்கப்பட்டு, உருமாற்றப்பட்டு, தேர்ந்தெடுக்கப்பட்டு, பெரிய உயிர் உலைகளில் வளர்க்கப்படுகிறது; பின்னர் பொருள் பிரிக்கப்பட்டு, தூய்மையாக்கப்பட்டு, வடிவமைக்கப்படுகிறது. ஒவ்வொரு இரட்டிப்பும் செல்களை 2 மடங்காக்குகிறது; ஒவ்வொரு தூய்மையாக்கல் படியும் பொருளின் ஒரு பகுதியையே காக்கிறது.",
  "p.m":"டிஎன்ஏ ஓம்புயிருக்குள் எப்படிச் செல்கிறது","p.V":"வளர்ப்புக் கனஅளவு",
  "p.td":"இரட்டிப்பு நேரம் (நிமிடம்)","p.t":"வளர்ச்சி நேரம் (மணி)",
  "p.R":"ஒவ்வொரு படியிலும் மீட்பு","p.s":"கீழ்நிலைப் படிகள்",
  "m.heat":"Ca²⁺ சிகிச்சை + வெப்ப அதிர்ச்சி (தகுதியான செல்கள்)","m.micro":"நுண் ஊசிச் செலுத்தல்",
  "m.gun":"பயோலிஸ்டிக்ஸ் (மரபணுத் துப்பாக்கி)","m.agro":"செயலிழக்கப்பட்ட நோய்க்கிருமிக் கடத்தி (அக்ரோபாக்டீரியம்)",
  "ex.flask":"🧫 பள்ளிக் குடுவையில் தகுதியான ஈ. கோலை","ex.tank":"🏭 கலக்கும் தொட்டி உயிர் உலை (தொழிற்சாலை)",
  "ex.yeast":"💉 தடுப்பூசிக்கான மறுசேர்க்கை ஈஸ்ட்","ex.gun":"🌱 வேளாண் ஆய்வு நிலையத்தில் மரபணுத் துப்பாக்கி",
  "ex.cell":"🧬 நுண் ஊசி செலுத்திய விலங்கு செல்கள்","c.set.flask":"பள்ளி ஆய்வகம்: 1 லிட்டர் குடுவை",
  "c.set.tank":"தொழிற்சாலை: கலக்கும் தொட்டி உயிர் உலை","c.set.yeast":"தடுப்பூசி ஆலை: மறுசேர்க்கை ஈஸ்ட்",
  "c.set.gun":"வேளாண் ஆய்வு நிலையம்: தாவர செல்கள்","c.set.cell":"உயிரித் தொழில்நுட்ப ஆய்வகம்: விலங்கு செல்கள்",
  "v.g":"இரட்டிப்புகள்","v.n":"ஒரு mL இல் செல்கள்",
  "v.crude":"கச்சாப் பொருள்","v.rec":"கீழ்நிலைக்குப் பின் மீதம்",
  "v.fin":"தூய பொருள்","c.stat":"நிலைப் பருவம்: வளர்ச்சி நிற்கிறது",
  "t1":"{t} மணி நேரத்தில், {td} நிமிட இரட்டிப்பு நேரத்துடன் செல்கள் {g} முறை இரட்டிக்கின்றன: ஒரு mL இல் {n} செல்கள். {V} லிட்டரில் இது சுமார் {c} g கச்சாப் பொருள்; ஒவ்வொன்றும் {R} % கொண்ட {s} கீழ்நிலைப் படிகளுக்குப் பின் {rec} % மீதம்: {f} g.","t1.full":"{t} மணி நேரத்தில் ({g} இரட்டிப்புகள்) வளர்ப்பு தன் வரம்பான ஒரு mL இல் {n} செல்களை அடைந்து வளர்ச்சி நிற்கிறது (நிலைப் பருவம்). {V} லிட்டரில் சுமார் {c} g கச்சாப் பொருள்; {R} % கொண்ட {s} படிகளுக்குப் பின் {rec} % மீதம்: {f} g.",
  "t2":"தகுதியான ஓம்புயிர்: டிஎன்ஏ நீர்விரும்பி, செல் சவ்வைக் கடக்க முடியாது. பாக்டீரியாவைக் கால்சியம் போன்ற இருஇணைதிற நேர்அயனியுடன் சிகிச்சை செய்து, பனிக்கட்டியில் வைத்து, 42 °C இல் சிறு வெப்ப அதிர்ச்சி தந்து, மீண்டும் பனிக்கட்டியில் வைத்தால் தகுதியாகி மறுசேர்க்கை டிஎன்ஏ உள்ளே செல்கிறது. பிற வழிகள்: விலங்கு செல் உட்கருவில் நுண் ஊசிச் செலுத்தல், தாவரங்களுக்குப் பயோலிஸ்டிக்ஸ் (மரபணுத் துப்பாக்கி), செயலிழக்கப்பட்ட நோய்க்கிருமிக் கடத்திகள்.","t3.flask":"பள்ளி அளவுச் சோதனை: Ca²⁺, வெப்ப அதிர்ச்சியால் தகுதியாக்கப்பட்ட ஈ. கோலை நுண்ணுயிர் எதிர்ப்பி உள்ள தட்டில் பரப்பப்படுகிறது; உருமாறிய செல்கள் மட்டுமே வளர்கின்றன. 1 லிட்டர் குடுவை மிகக் குறைந்த பொருளே தரும்.",
  "t3.tank":"தொழிற்சாலைக்குப் பெரிய கனஅளவுகள் தேவை: 100–1000 லிட்டர் அல்லது அதற்கு மேற்பட்ட கலக்கும் தொட்டி உயிர் உலைகள் வெப்பநிலை, pH, அடிப்பொருள், உப்புகள், வைட்டமின்கள், ஆக்ஸிஜனைச் சிறப்பாக வைக்கின்றன; இதனால் செல்கள் பொருளைத் தொடர்ந்து உருவாக்குகின்றன.","t3.yeast":"ஈஸ்ட் ஒரு உண்மைக்கரு ஓம்புயிர்: மனிதப் புரதங்களைப் பாக்டீரியாவை விட நன்றாக மடித்துச் செயலாக்கும். உயிர் உலைகளில் வளர்க்கப்படும் மறுசேர்க்கை ஈஸ்ட் தடுப்பூசிப் புரதங்களை உருவாக்குகிறது; பின்னர் பொருள் கீழ்நிலைச் செயலாக்கம், தரச் சோதனைகளைக் கடக்கிறது.",
  "t3.gun":"தாவர செல்களுக்குக் கடினமான செல் சுவர் உள்ளது; எனவே டிஎன்ஏ தங்கம் அல்லது டங்ஸ்டன் துகள்களில் சுடப்படுகிறது (பயோலிஸ்டிக்ஸ்). உருமாறிய செல்கள் முழுத் தாவரங்களாக வளரலாம் அல்லது உயிர் உலையில் வளர்க்கப்படலாம்.","t3.cell":"விலங்கு செல்களில் டிஎன்ஏ நேரடியாக உட்கருவுக்குள் நுண் ஊசியால் செலுத்தப்படுகிறது. விலங்கு செல்கள் மெதுவாக வளர்கின்றன (சுமார் ஒரு நாளில் இரட்டிப்பு); எனவே உயிர் உலை வளர்ப்பு நீண்டது, ஒவ்வொரு கீழ்நிலைப் படியும் குறைவான பொருளையே இழக்க வேண்டும்.",
  "t4":"கலக்கும் தொட்டி உயிர் உலை நன்றாகக் கலக்க வளைந்த அடி கொண்ட கலம்; கலக்கி வளர்ப்பைக் கலந்து ஆக்ஸிஜனைப் பரப்புகிறது, ஸ்பார்ஜர் நுண்ணுயிரற்ற காற்றுக் குமிழ்களை அனுப்புகிறது; நுரைக் கட்டுப்பாடு, வெப்பநிலை, pH கட்டுப்பாடு, சிறு மாதிரி எடுக்கும் வாயில்கள் உள்ளன.","t5":"கீழ்நிலைச் செயலாக்கம்: உருவான பின் பொருள் பிரிக்கப்பட்டுத் தூய்மையாக்கப்பட்டு, தகுந்த பாதுகாப்புப் பொருள்களுடன் வடிவமைக்கப்படுகிறது. மருந்துகள் மக்களைச் சென்றடையும் முன் மருத்துவச் சோதனைகளையும் கடுமையான தரக் கட்டுப்பாட்டையும் கடக்க வேண்டும்.",
  "t6":"சில செல்களே மறுசேர்க்கை டிஎன்ஏ ஐ ஏற்கின்றன; எனவே அவை தேர்ந்தெடுக்கப்படுகின்றன: நுண்ணுயிர் எதிர்ப்பி எதிர்ப்புக் குறிப்பான் உருமாறிய செல்களை எதிர்ப்பித் தட்டுகளில் வளர விடுகிறது; β-கேலக்டோசிடேஸ் மரபணுவின் செருகல் செயலிழப்பால் நிறம் தரும் அடிப்பொருளில் மறுசேர்க்கைக் குடியிருப்புகள் வெண்மையாக இருக்க, மற்றவை நீலமாகின்றன.","t7.heat":"முறை: வெப்ப அதிர்ச்சி. குளிர் → 42 °C → குளிர் சவ்வைப் பிளாஸ்மிட் உள்ளே செல்ல விடுகிறது; இது பாக்டீரியா, ஈஸ்டுக்குப் பயன்படுகிறது.",
  "t7.micro":"முறை: நுண் ஊசிச் செலுத்தல். மிக மெல்லிய கண்ணாடி ஊசி டிஎன்ஏ ஐ நேரடியாக விலங்கு செல்லின், எ.கா. கருவுற்ற முட்டையின், உட்கருவில் வைக்கிறது.","t7.gun":"முறை: மரபணுத் துப்பாக்கி. டிஎன்ஏ பூசிய தங்கம் அல்லது டங்ஸ்டன் நுண்துகள்கள் அதிவேகத்தில் தாவர செல்களுக்குள் சுடப்படுகின்றன.",
  "t7.agro":"முறை: செயலிழக்கப்பட்ட நோய்க்கிருமி. அக்ரோபாக்டீரியம் டியூமிஃபேசியன்ஸ் பொதுவாகத் தாவரங்களில் கழலைகளை உண்டாக்கும்; தீங்கு மரபணுக்களை நீக்கினால் பயனுள்ள மரபணுக்களைத் தாவர செல்களுக்குக் கொண்டு செல்கிறது.","c.in":"ஓம்புயிருக்குள்",
  "c.stir":"கலக்கி (கலக்கும், ஆக்ஸிஜன் பரப்பும்)","c.sparg":"ஸ்பார்ஜர்: நுண்ணுயிரற்ற காற்று",
  "c.probe":"pH, வெப்பநிலை, ஆக்ஸிஜன் உணரிகள்","c.dens":"ஒரு mL இல் {n} செல்கள்",
  "c.crude":"கச்சா: {c} g","c.down":"கீழ்நிலை: பிரித்தல் → தூய்மையாக்கல் → வடிவமைத்தல்",
  "c.c0":"கச்சா","c.fin":"தூய: {f} g ({p} % மீதம்)",
  "c.qc":"மருந்துகள்: மருத்துவச் சோதனை, தரக் கட்டுப்பாடு","q1":"பலகையில்: {V} லிட்டர் உயிர் உலை ஒரு mL இல் 10⁶ செல்களுடன் தொடங்குகிறது; அவை {t} மணி நேரம் ஒவ்வொரு {td} நிமிடத்துக்கும் இரட்டிக்கின்றன (அதிகபட்சம் ஒரு mL இல் 10¹⁰, லிட்டருக்கு 1 g). பின்னர் {s} கீழ்நிலைப் படிகள் ஒவ்வொன்றும் {R} % காக்கின்றன. எவ்வளவு கச்சா, எவ்வளவு தூய பொருள்?",
  "s1c":"கச்சா = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"கச்சா சுமார் {c} g; தூய சுமார் {f} g",
  "q2":"பாக்டீரியா ஒவ்வொரு {td} நிமிடத்துக்கும் இரட்டிக்கின்றன. {t} மணி நேரத்தில் அவை எத்தனை மடங்கு பெருகும் (எதுவும் தீராவிட்டால்)?","a2":"{x} மடங்கு",
  "q3":"ஒரு வளர்ப்பு {c} g கச்சாப் பொருள் தருகிறது. {s} கீழ்நிலைப் படிகளில் ஒவ்வொன்றும் {R} % காக்கிறது. எவ்வளவு தூய பொருள் மீதம்?","a3":"சுமார் {f} g",
  "q4.0":"எந்த முறை? செல்கள் கால்சியம் அயனிகளால் சிகிச்சை செய்யப்பட்டு, பனிக்கட்டியில் வைக்கப்பட்டு, சிறிது நேரம் 42 °C க்குச் சூடாக்கப்பட்டு, மீண்டும் பனிக்கட்டியில் வைக்கப்படுகின்றன; அவை பிளாஸ்மிடை ஏற்கின்றன.","q4.1":"எந்த முறை? டிஎன்ஏ நேரடியாக விலங்கு செல்லின் உட்கருவுக்குள் செல்ல வேண்டும்.",
  "q4.2":"எந்த முறை? டிஎன்ஏ பூசிய தங்கம் அல்லது டங்ஸ்டன் துகள்களால் தாவர செல்கள் தாக்கப்படுகின்றன.","q4.3":"எந்த முறை? தாவரங்களில் கழலை உண்டாக்கும் பாக்டீரியம், தீங்கற்றதாக்கப்பட்டு, மரபணுவைத் தாவர செல்களுக்குக் கொண்டு செல்கிறது.",
  "s4a":"ஓம்புயிர் எது (பாக்டீரியம், விலங்கு செல், தாவர செல்), டிஎன்ஏ சவ்வை அல்லது சுவரை எப்படிக் கடக்கிறது எனக் கேளுங்கள்.","s4.0":"Ca²⁺ உம் குளிர்–சூடு–குளிர் அதிர்ச்சியும் பாக்டீரியாவைத் தகுதியாக்குகின்றன.",
  "s4.1":"நுண் ஊசி டிஎன்ஏ ஐ உட்கருவில் வைக்கிறது.","s4.2":"துகள்கள் டிஎன்ஏ ஐச் செல் சுவரைக் கடந்து கொண்டு செல்கின்றன.",
  "s4.3":"நோய்க்கிருமியின் இயற்கையான மரபணு கடத்தும் அமைப்பு கடத்தியாகப் பயன்படுகிறது.","q5":"மேல்நிலையா கீழ்நிலையா? {x}",
  "s5a":"உயிர் உலையில் வளர்ச்சிக்கு முன்பும் வளர்ச்சியின்போதும் நடப்பது மேல்நிலை; பொருள் உருவான பின் நடப்பது கீழ்நிலை.","s5.up":"இது வளர்ச்சிக்கு முன்போ வளர்ச்சியின்போதோ நடக்கிறது.",
  "s5.dn":"இது பொருள் உருவான பின் நடக்கிறது.","a5.up":"மேல்நிலைச் செயலாக்கம் (வளர்ச்சிக்கு முன், வளர்ச்சியின்போது)",
  "a5.dn":"கீழ்நிலைச் செயலாக்கம்","ud.0":"சர்க்கரைகள், உப்புகள், வைட்டமின்கள் கொண்ட நுண்ணுயிரற்ற ஊடகம் தயாரிக்கப்படுகிறது",
  "ud.1":"உருமாறிய ஓம்புயிர் வகை உயிர் உலையில் சேர்க்கப்படுகிறது","ud.2":"செல்கள் வளரும்போது pH, வெப்பநிலை, ஆக்ஸிஜன் சரியாக வைக்கப்படுகின்றன",
  "ud.3":"பொருள் செல்களிலிருந்து பிரிக்கப்பட்டுத் தூய்மையாக்கப்படுகிறது","ud.4":"பொருள் பாதுகாப்புப் பொருள்களுடன் வடிவமைக்கப்படுகிறது",
  "ud.5":"மருந்து மருத்துவச் சோதனைகளையும் தரக் கட்டுப்பாட்டையும் கடக்கிறது","q6":"1 லிட்டர் குடுவை {m} mg பொருள் தருகிறது. அதே நிலைகளில் {V} லிட்டர் கலக்கும் தொட்டி உயிர் உலை சுமார் எவ்வளவு தரும்?",
  "a6":"சுமார் {g} g","und.m":"முறை: {m}"
 },
 kn:{
  "sw.g0":"ಸುಮಾರು 0 g","sw.flask":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯ ಒಂದು ಇ. ಕೋಲೈ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳಿಗೆ ಹೊಸ ಜೀನ್ ಸೇರಿಸಿ, ಅವುಗಳನ್ನು {V} L ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಬೆಳೆಸುತ್ತದೆ.","sw.tank":"ಒಂದು ಕಾರ್ಖಾನೆ ಹೊಸ ಜೀನ್ ಇರುವ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳನ್ನು {V} L ಉಕ್ಕಿನ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ (ಜೈವಿಕ ರಿಯಾಕ್ಟರ್) ಬೆಳೆಸುತ್ತದೆ.","sw.yeast":"ಲಸಿಕೆಯ ಪ್ರೋಟೀನ್ ಮಾಡಲು ಒಂದು ಕಾರ್ಖಾನೆ ಹೊಸ ಜೀನ್ ಇರುವ ಯೀಸ್ಟ್ ಅನ್ನು {V} L ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆಳೆಸುತ್ತದೆ.","sw.gun":"ಸಂಶೋಧಕರು \"ಜೀನ್ ಗನ್\" ಬಳಸಿ ಸಸ್ಯ ಕೋಶಗಳಿಗೆ ಹೊಸ ಜೀನ್ ಹಾರಿಸುತ್ತಾರೆ, ನಂತರ ಕೋಶಗಳನ್ನು {V} L ನಲ್ಲಿ ಬೆಳೆಸುತ್ತಾರೆ.","sw.cell":"ಒಂದು ಸಣ್ಣ ಸೂಜಿ ಪ್ರಾಣಿ ಕೋಶಗಳಿಗೆ ಹೊಸ ಜೀನ್ ಸೇರಿಸುತ್ತದೆ; ನಂತರ ಅವು {V} L ನಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ.","sw.copy":"ಕೋಶಗಳು ಜೀನ್ ಅನ್ನು ನಕಲು ಮಾಡಿ, ಔಷಧದಂತಹ ಉಪಯುಕ್ತ ಉತ್ಪನ್ನವನ್ನು ತಯಾರಿಸುತ್ತವೆ.","sw.double":"ಕೋಶಗಳು <b>ದ್ವಿಗುಣ</b>ಗೊಳ್ಳುತ್ತವೆ: 1 ರಿಂದ 2, ನಂತರ 4, ನಂತರ 8… ಇಲ್ಲಿ ಅವು ಪ್ರತಿ {td} ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ.","sw.dbl":"{t} h ನಲ್ಲಿ: {t} × 60 ÷ {td} = <b>{g} ದ್ವಿಗುಣಗಳು</b>. ಇದರಿಂದ ಸುಮಾರು <b>{crude}</b> ಕಚ್ಚಾ (ಶುದ್ಧೀಕರಿಸದ) ಉತ್ಪನ್ನ ಸಿಗುತ್ತದೆ.","sw.dblFull":"{t} h ನಲ್ಲಿ: {t} × 60 ÷ {td} = <b>{g} ದ್ವಿಗುಣಗಳು</b>. ಇಷ್ಟು ಹೆಚ್ಚಾದ್ದರಿಂದ ಕೋಶಗಳಿಗೆ ಜಾಗ ಮತ್ತು ಆಹಾರ ಮುಗಿದು, ಬೆಳವಣಿಗೆ ನಿಲ್ಲುತ್ತದೆ. ಇದರಿಂದ ಸುಮಾರು <b>{crude}</b> ಕಚ್ಚಾ (ಶುದ್ಧೀಕರಿಸದ) ಉತ್ಪನ್ನ ಸಿಗುತ್ತದೆ.","sw.clean1":"ಅದನ್ನು ಶುದ್ಧೀಕರಿಸಲು ಬೇಕಾದ ಹಂತಗಳು: {s}; ಪ್ರತಿ ಹಂತ {R} % ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ. ಕೊನೆಗೆ {rec} % ಉಳಿಯುತ್ತದೆ: <b>{fin}</b> ಶುದ್ಧ ಉತ್ಪನ್ನ.","sw.cleanN":"ಅದನ್ನು ಶುದ್ಧೀಕರಿಸಲು ಬೇಕಾದ ಹಂತಗಳು: {s}; ಪ್ರತಿ ಹಂತ {R} % ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ. ಕೊನೆಗೆ {rec} % ಉಳಿಯುತ್ತದೆ: <b>{fin}</b> ಶುದ್ಧ ಉತ್ಪನ್ನ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ವಿಗುಣಗೊಳ್ಳುವ ಸಮಯವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಕೋಶಗಳ ಸಂಖ್ಯೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಪ್ರಕ್ರಿಯೆ: ಸಮರ್ಥ ಆತಿಥೇಯ, ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ ಮತ್ತು ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ",
  "fsub":"ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್ಎ ತಯಾರಾದ ನಂತರ: ಅದನ್ನು ಸಮರ್ಥ ಆತಿಥೇಯಕ್ಕೆ ಸೇರಿಸಿ, ಆತಿಥೇಯವನ್ನು ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಬೆಳೆಸಿ (ಕೋಶಗಳು ಪ್ರತಿ t_d ಗೆ ದ್ವಿಗುಣ), ನಂತರ ಉತ್ಪನ್ನವನ್ನು ಹಂತ ಹಂತವಾಗಿ ಪಡೆಯಿರಿ (ಪ್ರತಿ ಹಂತದಲ್ಲಿ R ಉಳಿಯುತ್ತದೆ)","idea":"ಆತಿಥೇಯ ಕೋಶ ಅದನ್ನು ತೆಗೆದುಕೊಂಡು ಉತ್ಪನ್ನ ಮಾಡುವವರೆಗೆ ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್ಎ ನಿಷ್ಪ್ರಯೋಜಕ. ಆತಿಥೇಯವನ್ನು ಸಮರ್ಥಗೊಳಿಸಿ, ರೂಪಾಂತರಿಸಿ, ಆಯ್ಕೆಮಾಡಿ, ದೊಡ್ಡ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ಗಳಲ್ಲಿ ಬೆಳೆಸಲಾಗುತ್ತದೆ; ನಂತರ ಉತ್ಪನ್ನವನ್ನು ಬೇರ್ಪಡಿಸಿ, ಶುದ್ಧೀಕರಿಸಿ, ಸೂತ್ರೀಕರಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿ ದ್ವಿಗುಣ ಕೋಶಗಳನ್ನು 2 ಪಟ್ಟು ಮಾಡುತ್ತದೆ, ಪ್ರತಿ ಶುದ್ಧೀಕರಣ ಹಂತ ಉತ್ಪನ್ನದ ಒಂದು ಭಾಗವನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ.",
  "p.m":"ಡಿಎನ್ಎ ಆತಿಥೇಯಕ್ಕೆ ಹೇಗೆ ಹೋಗುತ್ತದೆ","p.V":"ಸಂವರ್ಧನೆಯ ಗಾತ್ರ",
  "p.td":"ದ್ವಿಗುಣ ಸಮಯ (ನಿಮಿಷ)","p.t":"ಬೆಳವಣಿಗೆಯ ಸಮಯ (ಗಂಟೆ)",
  "p.R":"ಪ್ರತಿ ಹಂತದ ಮರುಪಡೆಯುವಿಕೆ","p.s":"ಕೆಳಹರಿವಿನ ಹಂತಗಳು",
  "m.heat":"Ca²⁺ ಚಿಕಿತ್ಸೆ + ಉಷ್ಣ ಆಘಾತ (ಸಮರ್ಥ ಕೋಶಗಳು)","m.micro":"ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ",
  "m.gun":"ಬಯೋಲಿಸ್ಟಿಕ್ಸ್ (ಜೀನ್ ಗನ್)","m.agro":"ನಿಶ್ಶಸ್ತ್ರ ರೋಗಕಾರಕ ವಾಹಕ (ಅಗ್ರೋಬ್ಯಾಕ್ಟೀರಿಯಂ)",
  "ex.flask":"🧫 ಶಾಲಾ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಸಮರ್ಥ ಇ. ಕೋಲೈ","ex.tank":"🏭 ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ (ಕಾರ್ಖಾನೆ)",
  "ex.yeast":"💉 ಲಸಿಕೆಗಾಗಿ ಪುನಸ್ಸಂಯೋಜಿತ ಯೀಸ್ಟ್","ex.gun":"🌱 ಕೃಷಿ ಸಂಶೋಧನಾ ಕೇಂದ್ರದಲ್ಲಿ ಜೀನ್ ಗನ್",
  "ex.cell":"🧬 ಸೂಕ್ಷ್ಮ ಚುಚ್ಚಿದ ಪ್ರಾಣಿ ಕೋಶಗಳು","c.set.flask":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: 1 ಲೀಟರ್ ಫ್ಲಾಸ್ಕ್",
  "c.set.tank":"ಕಾರ್ಖಾನೆ: ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್","c.set.yeast":"ಲಸಿಕೆ ಘಟಕ: ಪುನಸ್ಸಂಯೋಜಿತ ಯೀಸ್ಟ್",
  "c.set.gun":"ಕೃಷಿ ಸಂಶೋಧನಾ ಕೇಂದ್ರ: ಸಸ್ಯ ಕೋಶಗಳು","c.set.cell":"ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ: ಪ್ರಾಣಿ ಕೋಶಗಳು",
  "v.g":"ದ್ವಿಗುಣಗಳ ಸಂಖ್ಯೆ","v.n":"ಪ್ರತಿ mL ಕೋಶಗಳು",
  "v.crude":"ಕಚ್ಚಾ ಉತ್ಪನ್ನ","v.rec":"ಕೆಳಹರಿವಿನ ನಂತರ ಉಳಿದದ್ದು",
  "v.fin":"ಶುದ್ಧ ಉತ್ಪನ್ನ","c.stat":"ಸ್ಥಿರ ಹಂತ: ಬೆಳವಣಿಗೆ ನಿಲ್ಲುತ್ತದೆ",
  "t1":"{t} ಗಂಟೆಗಳಲ್ಲಿ, {td} ನಿಮಿಷದ ದ್ವಿಗುಣ ಸಮಯದಿಂದ ಕೋಶಗಳು {g} ಬಾರಿ ದ್ವಿಗುಣವಾಗುತ್ತವೆ: ಪ್ರತಿ mL ಗೆ {n} ಕೋಶಗಳು. {V} ಲೀಟರ್‌ನಲ್ಲಿ ಅದು ಸುಮಾರು {c} g ಕಚ್ಚಾ ಉತ್ಪನ್ನ; ತಲಾ {R} % ಇರುವ {s} ಕೆಳಹರಿವಿನ ಹಂತಗಳ ನಂತರ {rec} % ಉಳಿಯುತ್ತದೆ: {f} g.","t1.full":"{t} ಗಂಟೆಗಳಲ್ಲಿ ({g} ದ್ವಿಗುಣಗಳು) ಸಂವರ್ಧನೆ ತನ್ನ ಮಿತಿ, ಪ್ರತಿ mL ಗೆ {n} ಕೋಶಗಳು, ತಲುಪಿ ಬೆಳವಣಿಗೆ ನಿಲ್ಲುತ್ತದೆ (ಸ್ಥಿರ ಹಂತ). {V} ಲೀಟರ್‌ನಲ್ಲಿ ಸುಮಾರು {c} g ಕಚ್ಚಾ ಉತ್ಪನ್ನ; ತಲಾ {R} % ಇರುವ {s} ಹಂತಗಳ ನಂತರ {rec} % ಉಳಿಯುತ್ತದೆ: {f} g.",
  "t2":"ಸಮರ್ಥ ಆತಿಥೇಯ: ಡಿಎನ್ಎ ಜಲಪ್ರಿಯ, ಕೋಶಪೊರೆಯನ್ನು ದಾಟಲಾರದು. ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕ್ಯಾಲ್ಸಿಯಂನಂತಹ ದ್ವಿವೇಲೆನ್ಸೀಯ ಧನಅಯಾನಿನಿಂದ ಚಿಕಿತ್ಸೆ ಮಾಡಿ, ಮಂಜುಗಡ್ಡೆಯ ಮೇಲಿಟ್ಟು, 42 °C ನಲ್ಲಿ ಕ್ಷಣಿಕ ಉಷ್ಣ ಆಘಾತ ಕೊಟ್ಟು, ಮತ್ತೆ ಮಂಜುಗಡ್ಡೆಯ ಮೇಲಿಟ್ಟರೆ ಸಮರ್ಥವಾಗಿ ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್ಎ ಒಳಹೋಗುತ್ತದೆ. ಇತರ ವಿಧಾನಗಳು: ಪ್ರಾಣಿ ಕೋಶದ ಕೋಶಕೇಂದ್ರಕ್ಕೆ ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ, ಸಸ್ಯಗಳಿಗೆ ಬಯೋಲಿಸ್ಟಿಕ್ಸ್ (ಜೀನ್ ಗನ್), ನಿಶ್ಶಸ್ತ್ರ ರೋಗಕಾರಕ ವಾಹಕಗಳು.","t3.flask":"ಶಾಲಾ ಮಟ್ಟದ ಪ್ರಯೋಗ: Ca²⁺ ಮತ್ತು ಉಷ್ಣ ಆಘಾತದಿಂದ ಸಮರ್ಥಗೊಳಿಸಿದ ಇ. ಕೋಲೈಯನ್ನು ಪ್ರತಿಜೀವಕವಿರುವ ತಟ್ಟೆಯ ಮೇಲೆ ಹರಡಲಾಗುತ್ತದೆ, ರೂಪಾಂತರಗೊಂಡ ಕೋಶಗಳು ಮಾತ್ರ ಬೆಳೆಯುತ್ತವೆ. 1 ಲೀಟರ್ ಫ್ಲಾಸ್ಕ್ ತುಂಬಾ ಕಡಿಮೆ ಉತ್ಪನ್ನ ಕೊಡುತ್ತದೆ.",
  "t3.tank":"ಉದ್ಯಮಕ್ಕೆ ದೊಡ್ಡ ಗಾತ್ರ ಬೇಕು: 100–1000 ಲೀಟರ್ ಅಥವಾ ಹೆಚ್ಚಿನ ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ಗಳು ತಾಪಮಾನ, pH, ಆಧಾರವಸ್ತು, ಲವಣಗಳು, ಜೀವಸತ್ವಗಳು ಮತ್ತು ಆಮ್ಲಜನಕವನ್ನು ಅತ್ಯುತ್ತಮವಾಗಿಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಕೋಶಗಳು ಉತ್ಪನ್ನ ಮಾಡುತ್ತಲೇ ಇರುತ್ತವೆ.","t3.yeast":"ಯೀಸ್ಟ್ ನೈಜಕೋಶಕೇಂದ್ರಿ ಆತಿಥೇಯ: ಮಾನವ ಪ್ರೋಟೀನ್‌ಗಳನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕಿಂತ ಚೆನ್ನಾಗಿ ಮಡಿಸಿ ಸಂಸ್ಕರಿಸಬಲ್ಲದು. ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ಗಳಲ್ಲಿ ಬೆಳೆಸಿದ ಪುನಸ್ಸಂಯೋಜಿತ ಯೀಸ್ಟ್ ಲಸಿಕೆ ಪ್ರೋಟೀನ್ ಮಾಡುತ್ತದೆ; ನಂತರ ಉತ್ಪನ್ನ ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ ಮತ್ತು ಗುಣಮಟ್ಟ ತಪಾಸಣೆಗೆ ಒಳಗಾಗುತ್ತದೆ.",
  "t3.gun":"ಸಸ್ಯ ಕೋಶಗಳಿಗೆ ಗಟ್ಟಿ ಕೋಶಭಿತ್ತಿ ಇದೆ, ಆದ್ದರಿಂದ ಡಿಎನ್ಎ ಅನ್ನು ಚಿನ್ನ ಅಥವಾ ಟಂಗ್‌ಸ್ಟನ್ ಕಣಗಳ ಮೇಲೆ ಹಾರಿಸಲಾಗುತ್ತದೆ (ಬಯೋಲಿಸ್ಟಿಕ್ಸ್). ರೂಪಾಂತರಗೊಂಡ ಕೋಶಗಳು ಪೂರ್ಣ ಸಸ್ಯಗಳಾಗಿ ಬೆಳೆಯಬಹುದು ಅಥವಾ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಸಂವರ್ಧಿಸಬಹುದು.","t3.cell":"ಪ್ರಾಣಿ ಕೋಶಗಳಿಗೆ ಡಿಎನ್ಎ ನೇರವಾಗಿ ಕೋಶಕೇಂದ್ರಕ್ಕೆ ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆಯಿಂದ ಸೇರುತ್ತದೆ. ಪ್ರಾಣಿ ಕೋಶಗಳು ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತವೆ (ಸುಮಾರು ಒಂದು ದಿನದಲ್ಲಿ ದ್ವಿಗುಣ), ಆದ್ದರಿಂದ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ ಸಂವರ್ಧನೆ ದೀರ್ಘ, ಪ್ರತಿ ಕೆಳಹರಿವಿನ ಹಂತ ಕಡಿಮೆ ಉತ್ಪನ್ನ ಕಳೆದುಕೊಳ್ಳಬೇಕು.",
  "t4":"ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ ಚೆನ್ನಾಗಿ ಬೆರೆಸಲು ಬಾಗಿದ ತಳದ ಪಾತ್ರೆ; ಕಲಕುವ ಯಂತ್ರ ಸಂವರ್ಧನೆಯನ್ನು ಬೆರೆಸಿ ಆಮ್ಲಜನಕ ಹರಡುತ್ತದೆ, ಸ್ಪಾರ್ಜರ್ ನಿರ್ಜಂತುಕ ಗಾಳಿಯ ಗುಳ್ಳೆ ಕಳುಹಿಸುತ್ತದೆ, ನೊರೆ ನಿಯಂತ್ರಣ, ತಾಪಮಾನ ಮತ್ತು pH ನಿಯಂತ್ರಣ ಹಾಗೂ ಸ್ವಲ್ಪ ಮಾದರಿ ತೆಗೆಯುವ ದ್ವಾರಗಳಿವೆ.","t5":"ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ: ತಯಾರಾದ ನಂತರ ಉತ್ಪನ್ನವನ್ನು ಬೇರ್ಪಡಿಸಿ ಶುದ್ಧೀಕರಿಸಿ, ಸೂಕ್ತ ಸಂರಕ್ಷಕಗಳೊಂದಿಗೆ ಸೂತ್ರೀಕರಿಸಲಾಗುತ್ತದೆ. ಔಷಧಗಳು ಜನರನ್ನು ತಲುಪುವ ಮೊದಲು ಚಿಕಿತ್ಸಾ ಪ್ರಯೋಗ ಮತ್ತು ಕಟ್ಟುನಿಟ್ಟಿನ ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ ದಾಟಬೇಕು.",
  "t6":"ಕೆಲವು ಕೋಶಗಳು ಮಾತ್ರ ಪುನಸ್ಸಂಯೋಜಿತ ಡಿಎನ್ಎ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವನ್ನು ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತದೆ: ಪ್ರತಿಜೀವಕ ನಿರೋಧಕ ಗುರುತು ರೂಪಾಂತರಿತ ಕೋಶಗಳನ್ನು ಪ್ರತಿಜೀವಕ ತಟ್ಟೆಗಳಲ್ಲಿ ಬೆಳೆಯಲು ಬಿಡುತ್ತದೆ; β-ಗ್ಯಾಲಕ್ಟೋಸಿಡೇಸ್ ಜೀನ್‌ನ ಒಳಸೇರಿಕೆ ನಿಷ್ಕ್ರಿಯತೆಯಿಂದ ವರ್ಣೋತ್ಪಾದಕ ಆಧಾರವಸ್ತುವಿನಲ್ಲಿ ಪುನಸ್ಸಂಯೋಜಿತ ವಸಾಹತುಗಳು ಬಿಳಿಯಾಗಿ ಉಳಿದು ಉಳಿದವು ನೀಲಿಯಾಗುತ್ತವೆ.","t7.heat":"ವಿಧಾನ: ಉಷ್ಣ ಆಘಾತ. ತಣ್ಣಗೆ → 42 °C → ತಣ್ಣಗೆ ಮಾಡುವುದರಿಂದ ಪೊರೆ ಪ್ಲಾಸ್ಮಿಡ್ ಅನ್ನು ಒಳಬಿಡುತ್ತದೆ; ಇದು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಯೀಸ್ಟ್‌ಗೆ ಕೆಲಸಮಾಡುತ್ತದೆ.",
  "t7.micro":"ವಿಧಾನ: ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ. ತುಂಬಾ ತೆಳು ಗಾಜಿನ ಸೂಜಿ ಡಿಎನ್ಎ ಅನ್ನು ನೇರವಾಗಿ ಪ್ರಾಣಿ ಕೋಶದ, ಉದಾ. ಫಲೀಕೃತ ಅಂಡದ, ಕೋಶಕೇಂದ್ರಕ್ಕೆ ಸೇರಿಸುತ್ತದೆ.","t7.gun":"ವಿಧಾನ: ಜೀನ್ ಗನ್. ಡಿಎನ್ಎ ಲೇಪಿತ ಚಿನ್ನ ಅಥವಾ ಟಂಗ್‌ಸ್ಟನ್ ಸೂಕ್ಷ್ಮ ಕಣಗಳನ್ನು ಅತಿ ವೇಗದಲ್ಲಿ ಸಸ್ಯ ಕೋಶಗಳಿಗೆ ಹಾರಿಸಲಾಗುತ್ತದೆ.",
  "t7.agro":"ವಿಧಾನ: ನಿಶ್ಶಸ್ತ್ರ ರೋಗಕಾರಕ. ಅಗ್ರೋಬ್ಯಾಕ್ಟೀರಿಯಂ ಟ್ಯೂಮಿಫೇಸಿಯನ್ಸ್ ಸಾಮಾನ್ಯವಾಗಿ ಸಸ್ಯಗಳಿಗೆ ಗಡ್ಡೆ ಉಂಟುಮಾಡುತ್ತದೆ; ಹಾನಿಕರ ಜೀನ್ ತೆಗೆದರೆ ಉಪಯುಕ್ತ ಜೀನ್‌ಗಳನ್ನು ಸಸ್ಯ ಕೋಶಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ.","c.in":"ಆತಿಥೇಯಕ್ಕೆ",
  "c.stir":"ಕಲಕುವ ಯಂತ್ರ (ಬೆರೆಸುತ್ತದೆ, ಆಮ್ಲಜನಕ ಹರಡುತ್ತದೆ)","c.sparg":"ಸ್ಪಾರ್ಜರ್: ನಿರ್ಜಂತುಕ ಗಾಳಿ",
  "c.probe":"pH, ತಾಪಮಾನ, ಆಮ್ಲಜನಕ ಸಂವೇದಕಗಳು","c.dens":"ಪ್ರತಿ mL ಗೆ {n} ಕೋಶಗಳು",
  "c.crude":"ಕಚ್ಚಾ: {c} g","c.down":"ಕೆಳಹರಿವು: ಬೇರ್ಪಡಿಕೆ → ಶುದ್ಧೀಕರಣ → ಸೂತ್ರೀಕರಣ",
  "c.c0":"ಕಚ್ಚಾ","c.fin":"ಶುದ್ಧ: {f} g ({p} % ಉಳಿದಿದೆ)",
  "c.qc":"ಔಷಧಗಳು: ಚಿಕಿತ್ಸಾ ಪ್ರಯೋಗ ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ","q1":"ಫಲಕದಲ್ಲಿ: {V} ಲೀಟರ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ ಪ್ರತಿ mL ಗೆ 10⁶ ಕೋಶಗಳಿಂದ ಆರಂಭವಾಗುತ್ತದೆ, ಅವು {t} ಗಂಟೆ ಪ್ರತಿ {td} ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣವಾಗುತ್ತವೆ (ಗರಿಷ್ಠ ಪ್ರತಿ mL ಗೆ 10¹⁰, ಲೀಟರ್‌ಗೆ 1 g). ನಂತರ {s} ಕೆಳಹರಿವಿನ ಹಂತಗಳು ತಲಾ {R} % ಉಳಿಸುತ್ತವೆ. ಎಷ್ಟು ಕಚ್ಚಾ ಮತ್ತು ಎಷ್ಟು ಶುದ್ಧ ಉತ್ಪನ್ನ?",
  "s1c":"ಕಚ್ಚಾ = {V} L × (n ÷ 10¹⁰) × 1 g/L = {c} g","a1":"ಕಚ್ಚಾ ಸುಮಾರು {c} g; ಶುದ್ಧ ಸುಮಾರು {f} g",
  "q2":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ {td} ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣವಾಗುತ್ತವೆ. {t} ಗಂಟೆಗಳಲ್ಲಿ ಅವು ಎಷ್ಟು ಪಟ್ಟು ಆಗುತ್ತವೆ (ಏನೂ ಮುಗಿಯದಿದ್ದರೆ)?","a2":"{x} ಪಟ್ಟು",
  "q3":"ಒಂದು ಸಂವರ್ಧನೆ {c} g ಕಚ್ಚಾ ಉತ್ಪನ್ನ ಕೊಡುತ್ತದೆ. {s} ಕೆಳಹರಿವಿನ ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {R} % ಉಳಿಸುತ್ತದೆ. ಎಷ್ಟು ಶುದ್ಧ ಉತ್ಪನ್ನ ಉಳಿಯುತ್ತದೆ?","a3":"ಸುಮಾರು {f} g",
  "q4.0":"ಯಾವ ವಿಧಾನ? ಕೋಶಗಳನ್ನು ಕ್ಯಾಲ್ಸಿಯಂ ಅಯಾನುಗಳಿಂದ ಚಿಕಿತ್ಸೆ ಮಾಡಿ, ಮಂಜುಗಡ್ಡೆಯ ಮೇಲಿಟ್ಟು, ಕ್ಷಣ 42 °C ಗೆ ಬಿಸಿಮಾಡಿ, ಮತ್ತೆ ಮಂಜುಗಡ್ಡೆಯ ಮೇಲಿಡಲಾಗುತ್ತದೆ; ಅವು ಪ್ಲಾಸ್ಮಿಡ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.","q4.1":"ಯಾವ ವಿಧಾನ? ಡಿಎನ್ಎ ನೇರವಾಗಿ ಪ್ರಾಣಿ ಕೋಶದ ಕೋಶಕೇಂದ್ರಕ್ಕೆ ಹೋಗಬೇಕು.",
  "q4.2":"ಯಾವ ವಿಧಾನ? ಡಿಎನ್ಎ ಲೇಪಿತ ಚಿನ್ನ ಅಥವಾ ಟಂಗ್‌ಸ್ಟನ್ ಕಣಗಳಿಂದ ಸಸ್ಯ ಕೋಶಗಳ ಮೇಲೆ ದಾಳಿ ಮಾಡಲಾಗುತ್ತದೆ.","q4.3":"ಯಾವ ವಿಧಾನ? ಸಸ್ಯಗಳಲ್ಲಿ ಗಡ್ಡೆ ಉಂಟುಮಾಡುವ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಹಾನಿರಹಿತಗೊಳಿಸಿ, ಅದು ಜೀನ್ ಅನ್ನು ಸಸ್ಯ ಕೋಶಗಳಿಗೆ ಒಯ್ಯುತ್ತದೆ.",
  "s4a":"ಆತಿಥೇಯ ಯಾವುದು (ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಪ್ರಾಣಿ ಕೋಶ ಅಥವಾ ಸಸ್ಯ ಕೋಶ) ಮತ್ತು ಡಿಎನ್ಎ ಪೊರೆ ಅಥವಾ ಭಿತ್ತಿಯನ್ನು ಹೇಗೆ ದಾಟುತ್ತದೆ ಎಂದು ಕೇಳಿ.","s4.0":"Ca²⁺ ಮತ್ತು ತಣ್ಣಗೆ–ಬಿಸಿ–ತಣ್ಣಗೆ ಆಘಾತ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಸಮರ್ಥಗೊಳಿಸುತ್ತವೆ.",
  "s4.1":"ಸೂಕ್ಷ್ಮ ಸೂಜಿ ಡಿಎನ್ಎ ಅನ್ನು ಕೋಶಕೇಂದ್ರದಲ್ಲಿ ಇಡುತ್ತದೆ.","s4.2":"ಕಣಗಳು ಡಿಎನ್ಎ ಅನ್ನು ಕೋಶಭಿತ್ತಿಯ ಆಚೆ ಒಯ್ಯುತ್ತವೆ.",
  "s4.3":"ರೋಗಕಾರಕದ ಸಹಜ ಜೀನ್ ವರ್ಗಾವಣೆ ವ್ಯವಸ್ಥೆಯನ್ನು ವಾಹಕವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.","q5":"ಮೇಲ್ಹರಿವೇ ಕೆಳಹರಿವೇ? {x}",
  "s5a":"ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಬೆಳವಣಿಗೆಗೆ ಮೊದಲು ಮತ್ತು ಸಮಯದಲ್ಲಿ ನಡೆಯುವುದೆಲ್ಲ ಮೇಲ್ಹರಿವು; ಉತ್ಪನ್ನ ತಯಾರಾದ ನಂತರ ನಡೆಯುವುದೆಲ್ಲ ಕೆಳಹರಿವು.","s5.up":"ಇದು ಬೆಳವಣಿಗೆಗೆ ಮೊದಲು ಅಥವಾ ಸಮಯದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.",
  "s5.dn":"ಇದು ಉತ್ಪನ್ನ ತಯಾರಾದ ನಂತರ ನಡೆಯುತ್ತದೆ.","a5.up":"ಮೇಲ್ಹರಿವಿನ ಸಂಸ್ಕರಣೆ (ಬೆಳವಣಿಗೆಗೆ ಮೊದಲು, ಸಮಯದಲ್ಲಿ)",
  "a5.dn":"ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ","ud.0":"ಸಕ್ಕರೆ, ಲವಣ, ಜೀವಸತ್ವಗಳಿರುವ ನಿರ್ಜಂತುಕ ಮಾಧ್ಯಮ ತಯಾರಿಸಲಾಗುತ್ತದೆ",
  "ud.1":"ರೂಪಾಂತರಿತ ಆತಿಥೇಯ ತಳಿಯನ್ನು ಜೈವಿಕ ರಿಯಾಕ್ಟರ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ","ud.2":"ಕೋಶಗಳು ಬೆಳೆಯುವಾಗ pH, ತಾಪಮಾನ, ಆಮ್ಲಜನಕ ಸರಿಯಾಗಿಡಲಾಗುತ್ತದೆ",
  "ud.3":"ಉತ್ಪನ್ನವನ್ನು ಕೋಶಗಳಿಂದ ಬೇರ್ಪಡಿಸಿ ಶುದ್ಧೀಕರಿಸಲಾಗುತ್ತದೆ","ud.4":"ಉತ್ಪನ್ನವನ್ನು ಸಂರಕ್ಷಕಗಳೊಂದಿಗೆ ಸೂತ್ರೀಕರಿಸಲಾಗುತ್ತದೆ",
  "ud.5":"ಔಷಧ ಚಿಕಿತ್ಸಾ ಪ್ರಯೋಗ ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ ದಾಟುತ್ತದೆ","q6":"1 ಲೀಟರ್ ಫ್ಲಾಸ್ಕ್ {m} mg ಉತ್ಪನ್ನ ಕೊಡುತ್ತದೆ. ಅದೇ ಸ್ಥಿತಿಯಲ್ಲಿ {V} ಲೀಟರ್ ಕಲಕುವ ಟ್ಯಾಂಕ್ ಜೈವಿಕ ರಿಯಾಕ್ಟರ್ ಸುಮಾರು ಎಷ್ಟು ಕೊಡುತ್ತದೆ?",
  "a6":"ಸುಮಾರು {g} g","und.m":"ವಿಧಾನ: {m}"
 }
},
kw:{
  en:{law:["competent host","competent cell","heat shock","microinjection","biolistic","gene gun","bioreactor","stirred-tank","stirred tank","downstream processing","upstream processing","agrobacterium","disarmed pathogen","sparger","insertional inactivation","blue-white"],
    ex:{flask:["competent e. coli","school flask","heat shock"],tank:["stirred-tank","stirred tank","factory"],yeast:["recombinant yeast","vaccine protein"],gun:["gene gun","biolistic","farm research"],cell:["animal cells","microinjection"]},
    param:{V:["volume"],s:["steps"]},
    bx:["competent","heat shock","microinjection","biolistic","gene gun","bioreactor","stirred-tank","stirred tank","downstream processing","agrobacterium","disarmed pathogen","biorreactor","choque térmico","microinyección","pistola de genes","procesamiento posterior"],
    pctw:["percent","per cent"],minw:["min"],hrw:["hour","hr","h "],stepw:["step"],litw:["l ","litre","liter"],
    mgun:["gene gun","biolistic"],mmicro:["microinjection"],magro:["agrobacterium","disarmed"],mheat:["heat shock","competent e"]},
  es:{law:["huésped competente","choque térmico","microinyección","biolística","pistola de genes","biorreactor","tanque agitado","procesamiento posterior","agrobacterium","patógeno desarmado"],
    ex:{flask:["bacterias competentes","matraz de 1 l","choque térmico"],tank:["tanque agitado"],yeast:["levadura recombinante","proteína de vacuna"],gun:["pistola de genes","biolística"],cell:["células animales","microinyección"]},
    pctw:["por ciento"],minw:["min"],hrw:["hora"],stepw:["paso"],litw:["litro"],
    mgun:["pistola de genes","biolística"],mmicro:["microinyección"],magro:["agrobacterium","desarmado"],mheat:["choque térmico","competentes"]},
  hi:{law:["सक्षम परपोषी","ऊष्मा आघात","सूक्ष्म अंतःक्षेपण","जीन गन","बायोलिस्टिक","जैव रिएक्टर","विलोडित टंकी","अनुप्रवाह संसाधन","एग्रोबैक्टीरियम"],
    ex:{flask:["सक्षम जीवाणु","ऊष्मा आघात","फ्लास्क"],tank:["विलोडित टंकी"],yeast:["पुनर्योगज यीस्ट","टीका प्रोटीन"],gun:["जीन गन","बायोलिस्टिक"],cell:["जंतु कोशिका","सूक्ष्म अंतःक्षेपण"]},
    bx:["सक्षम परपोषी","सक्षम जीवाणु","ऊष्मा आघात","सूक्ष्म अंतःक्षेपण","जीन गन","जैव रिएक्टर","विलोडित टंकी","अनुप्रवाह संसाधन"],
    pctw:["प्रतिशत"],minw:["मिनट"],hrw:["घंटे","घंटा"],stepw:["चरण"],litw:["लीटर"],
    mgun:["जीन गन","बायोलिस्टिक"],mmicro:["सूक्ष्म अंतःक्षेपण"],magro:["एग्रोबैक्टीरियम"],mheat:["ऊष्मा आघात"]},
  te:{law:["సమర్థ అతిథేయి","ఉష్ణ ఆఘాత","సూక్ష్మ సూదిమందు","జీన్ గన్","బయోలిస్టిక్","బయోరియాక్టర్","కలియబెట్టే ట్యాంక్","దిగువ ప్రక్రియ","అగ్రోబ్యాక్టీరియం"],
    ex:{flask:["సమర్థ బ్యాక్టీరియా","ఉష్ణ ఆఘాత","ఫ్లాస్క్"],tank:["కలియబెట్టే ట్యాంక్"],yeast:["పునఃసంయోజక ఈస్ట్","టీకా ప్రోటీన్"],gun:["జీన్ గన్","బయోలిస్టిక్"],cell:["జంతు కణాల","సూక్ష్మ సూదిమందు"]},
    bx:["సమర్థ అతిథేయి","సమర్థ బ్యాక్టీరియా","ఉష్ణ ఆఘాత","సూక్ష్మ సూదిమందు","జీన్ గన్","బయోరియాక్టర్","కలియబెట్టే ట్యాంక్","దిగువ ప్రక్రియ"],
    pctw:["శాతం"],minw:["నిమిష"],hrw:["గంట"],stepw:["దశ"],litw:["లీటర్"],
    mgun:["జీన్ గన్","బయోలిస్టిక్"],mmicro:["సూక్ష్మ సూదిమందు"],magro:["అగ్రోబ్యాక్టీరియం"],mheat:["ఉష్ణ ఆఘాత"]},
  ta:{law:["தகுதியான ஓம்புயிர்","வெப்ப அதிர்ச்சி","நுண் ஊசிச் செலுத்தல்","மரபணுத் துப்பாக்கி","பயோலிஸ்டிக்","உயிர் உலை","கலக்கும் தொட்டி","கீழ்நிலைச் செயலாக்கம்","அக்ரோபாக்டீரியம்"],
    ex:{flask:["தகுதியான பாக்டீரியா","வெப்ப அதிர்ச்சி","குடுவை"],tank:["கலக்கும் தொட்டி"],yeast:["மறுசேர்க்கை ஈஸ்ட்","தடுப்பூசிப் புரதம்"],gun:["மரபணுத் துப்பாக்கி","பயோலிஸ்டிக்"],cell:["விலங்கு செல்","நுண் ஊசிச் செலுத்தல்"]},
    bx:["தகுதியான ஓம்புயிர்","தகுதியான பாக்டீரியா","வெப்ப அதிர்ச்சி","நுண் ஊசிச் செலுத்தல்","மரபணுத் துப்பாக்கி","உயிர் உலை","கலக்கும் தொட்டி","கீழ்நிலைச் செயலாக்கம்"],
    pctw:["சதவீத"],minw:["நிமிட"],hrw:["மணி நேர"],stepw:["படி"],litw:["லிட்டர்"],
    mgun:["மரபணுத் துப்பாக்கி","பயோலிஸ்டிக்"],mmicro:["நுண் ஊசி"],magro:["அக்ரோபாக்டீரியம்"],mheat:["வெப்ப அதிர்ச்சி"]},
  kn:{law:["ಸಮರ್ಥ ಆತಿಥೇಯ","ಉಷ್ಣ ಆಘಾತ","ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ","ಜೀನ್ ಗನ್","ಬಯೋಲಿಸ್ಟಿಕ್","ಜೈವಿಕ ರಿಯಾಕ್ಟರ್","ಕಲಕುವ ಟ್ಯಾಂಕ್","ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ","ಅಗ್ರೋಬ್ಯಾಕ್ಟೀರಿಯಂ"],
    ex:{flask:["ಸಮರ್ಥ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ಉಷ್ಣ ಆಘಾತ","ಫ್ಲಾಸ್ಕ್"],tank:["ಕಲಕುವ ಟ್ಯಾಂಕ್"],yeast:["ಪುನಸ್ಸಂಯೋಜಿತ ಯೀಸ್ಟ್","ಲಸಿಕೆ ಪ್ರೋಟೀನ್"],gun:["ಜೀನ್ ಗನ್","ಬಯೋಲಿಸ್ಟಿಕ್"],cell:["ಪ್ರಾಣಿ ಕೋಶ","ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ"]},
    bx:["ಸಮರ್ಥ ಆತಿಥೇಯ","ಸಮರ್ಥ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ಉಷ್ಣ ಆಘಾತ","ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ","ಜೀನ್ ಗನ್","ಜೈವಿಕ ರಿಯಾಕ್ಟರ್","ಕಲಕುವ ಟ್ಯಾಂಕ್","ಕೆಳಹರಿವಿನ ಸಂಸ್ಕರಣೆ"],
    pctw:["ಶೇಕಡ"],minw:["ನಿಮಿಷ"],hrw:["ಗಂಟೆ"],stepw:["ಹಂತ"],litw:["ಲೀಟರ್"],
    mgun:["ಜೀನ್ ಗನ್","ಬಯೋಲಿಸ್ಟಿಕ್"],mmicro:["ಸೂಕ್ಷ್ಮ ಚುಚ್ಚುವಿಕೆ"],magro:["ಅಗ್ರೋಬ್ಯಾಕ್ಟೀರಿಯಂ"],mheat:["ಉಷ್ಣ ಆಘಾತ"]}
}
});
})(window.TB);
