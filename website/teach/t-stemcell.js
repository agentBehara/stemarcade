// Stem Cells & Differentiation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='stemcell', tx=TB.tr(ID);
// A simple model of a tissue: each round every stem cell divides into one stem cell (kept: self-renewal) and one progenitor;
// each progenitor divides d more times and its 2^d daughters specialise. After n rounds: N = S × n × 2^d new cells, still S stem cells.
const TK={marrow:'marrow',skin:'skin',cutting:'cutting',cord:'marrow'};   // cord blood makes the same blood cell types as bone marrow
const SPLIT={marrow:[0.6,0.3,0.1],skin:[0.85,0.1,0.05],cutting:[0.5,0.3,0.2]};
const TCOL={marrow:['#e53935','#ab47bc','#eceff1'],skin:['#f8bbd0','#8d6e63','#4e342e'],cutting:['#c5a572','#aed581','#4fc3f7']};
TB.topic({
id:ID, subj:'bio', ord:39, short:'N = S × n × 2ᵈ',
hint:[],
route:[{kw:'sc',s:10}],
formula:'N = S × n × 2ᵈ',
params:{ S:{l:'p.S',u:'',min:1,max:50,step:1}, n:{l:'p.n',u:'',min:1,max:30,step:1}, d:{l:'p.d',u:'',min:0,max:12,step:1} },
examples:[
  {id:'marrow',set:{S:10,n:20,d:8}},
  {id:'skin',set:{S:20,n:7,d:4}},
  {id:'cutting',set:{S:8,n:12,d:5}},
  {id:'cord',set:{S:40,n:5,d:10}}
],
calc(p){ const S=clamp(Math.round(+p.S||1),1,1e4), n=clamp(Math.round(+p.n||1),1,1e4), d=clamp(Math.round(+p.d||0),0,30), m=Math.pow(2,d), P=S*n, N=P*m;
  return {S,n,d,m,P,N}; },
vals(p,r,ex){ const k=TK[ex.id]||'marrow', sp=SPLIT[k];
  return [[tx('p.S'),fmt(r.S)],[tx('v.P'),fmt(r.S)+' × '+fmt(r.n)+' = '+fmt(r.P)],[tx('v.m'),'2'+sup(r.d)+' = '+fmt(r.m)],[tx('v.N'),fmt(r.N)],[tx('v.keep'),fmt(r.S)],
    ...sp.map((f,j)=>[tx(k+'.k'+(j+1)),fmt(Math.round(r.N*f))+' ('+fmt(f*100,0)+' %)'])]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=fmt(r.S), n=fmt(r.n), W=(k,v)=>tx('sw.'+k,v), o=x=>x===1?'1':'N';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}; 1/N in a key picks singular or plural.
  out.push(W('ex_'+(['marrow','skin','cutting','cord'].includes(ex.id)?ex.id:'marrow')+o(r.S)+o(r.n),{S,n}));
  out.push(W('idea'));
  out.push(W('kept'+o(r.S),{S,P:fmt(r.P),n}));
  out.push(r.d===0?W('d0',{N:fmt(r.N)}):W(r.d>1?'dN':'d1',{d:r.d,m:fmt(r.m),P:fmt(r.P),N:fmt(r.N)}));
  if(ex.id==='marrow'||ex.id==='cord') out.push(W('docBlood'));
  else if(ex.id==='skin') out.push(W('docSkin'));
  out.push(W('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{S:fmt(r.S),n:fmt(r.n),P:fmt(r.P)}),tx('t2',{d:r.d,m:fmt(r.m),S:fmt(r.S),n:fmt(r.n),N:fmt(r.N)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, k=TK[id]||'marrow', sp=SPLIT[k], col=TCOL[k], fin=t>=999;
  sky(c,W,H0);
  // setting strip: bone with marrow, skin layers, a cutting in a glass of water, a cord blood bag
  if(id==='marrow'){ c.fillStyle='#efe3c8'; rr(c,20,440,580,80,40); c.fill(); c.fillStyle='#c62828'; rr(c,60,458,500,44,22); c.fill(); c.fillStyle='rgba(255,255,255,0.35)'; for(let i=0;i<14;i++){ c.beginPath(); c.arc(80+i*35,480+Math.sin(i+t)*6,5,0,7); c.fill(); } }
  else if(id==='skin'){ ['#ffccbc','#f8a99a','#e57373'].forEach((cl,i)=>{ c.fillStyle=cl; c.fillRect(20,440+i*27,580,27); }); c.fillStyle='#b71c1c'; c.beginPath(); c.moveTo(270,440); c.lineTo(310,440); c.lineTo(296,470); c.lineTo(284,470); c.fill();
    c.fillStyle='#f48fb1'; for(let i=0;i<4;i++){ const x=230+i*30+(fin?0:Math.sin(t*2+i)*4); c.beginPath(); c.arc(x,452,6,0,7); c.fill(); } }
  else if(id==='cutting'){ c.fillStyle='rgba(129,212,250,0.45)'; rr(c,30,400,120,120,10); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.stroke(); c.strokeStyle='#558b2f'; c.lineWidth=8; c.beginPath(); c.moveTo(90,335); c.lineTo(90,470); c.stroke();
    c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(108,345,16,7,-0.5,0,7); c.fill();
    c.strokeStyle='#d7ccc8'; c.lineWidth=2; const g=fin?1:clamp((t%6)/4,0.2,1); for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(90,470); c.quadraticCurveTo(90+(i-3)*8,490,90+(i-3)*16*g,470+40*g); c.stroke(); } }
  else { c.fillStyle='#b71c1c'; rr(c,30,420,110,96,16); c.fill(); c.fillStyle='rgba(255,255,255,0.8)'; rr(c,47,436,76,22,4); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=4; c.beginPath(); c.moveTo(85,420); c.lineTo(85,395); c.stroke(); }
  // the stem cell (kept every round) and the progenitor it makes, then the progenitor's tree of 2^d cells
  const sx=80, sy=250, pr=fin?1:(t%3)/3, pulse=1+0.06*Math.sin(t*4);
  c.fillStyle='#7e57c2'; c.beginPath(); c.arc(sx,sy,34*pulse,0,7); c.fill(); c.fillStyle='#4527a0'; c.beginPath(); c.arc(sx,sy,13,0,7); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(sx,sy-48,16,0.3,2*Math.PI-0.6); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(sx+14,sy-52); c.lineTo(sx+20,sy-42); c.lineTo(sx+8,sy-42); c.fill();
  label(c,tx('c.stem')+' × '+fmt(r.S),sx,sy+56,THEME.ink,13);
  const px=170, bx0=px, bx1=575, L=Math.min(r.d,6), lv=fin?L+1:Math.floor(((t%7)/6)*(L+2));
  // a new progenitor buds off the stem cell
  const bx=sx+(px-sx)*(fin?1:Math.min(1,pr*1.5)); c.fillStyle='#9575cd'; c.beginPath(); c.arc(bx,sy,20,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2;
  for(let l=1;l<=L&&l<lv;l++){ const n=1<<l, x=bx0+(bx1-bx0)*l/L, xp=bx0+(bx1-bx0)*(l-1)/L, h=Math.min(360,40*n);
    for(let i=0;i<n;i++){ const y=sy-h/2+(i+0.5)*h/n, hp=Math.min(360,40*(n/2)), yp=sy-hp/2+(Math.floor(i/2)+0.5)*hp/(n/2);
      c.beginPath(); c.moveTo(xp,yp); c.lineTo(x,y); c.stroke(); } }
  for(let l=1;l<=L&&l<lv;l++){ const n=1<<l, x=bx0+(bx1-bx0)*l/L, h=Math.min(360,40*n), rad=clamp(14-l*1.8,3,12), last=l===L;
    for(let i=0;i<n;i++){ const y=sy-h/2+(i+0.5)*h/n;
      if(last){ const f=(i+0.5)/n, ty=f<sp[0]?0:f<sp[0]+sp[1]?1:2; c.fillStyle=col[ty]; c.beginPath(); c.arc(x,y,rad+1,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; c.stroke(); c.strokeStyle=THEME.muted; c.lineWidth=2; }
      else { c.fillStyle='#b39ddb'; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); } } }
  label(c,tx('c.prog'),px,sy-38,THEME.ink,13);
  if(r.d>L&&lv>L) label(c,tx('c.more',{x:fmt(Math.pow(2,r.d-L))}),bx1-20,sy+200,THEME.gold,13);
  if(r.d===0) label(c,tx('c.none'),px+150,sy,THEME.muted,14);
  label(c,tx('c.round',{k:fmt(fin?r.n:Math.floor(t/3)%r.n+1),n:fmt(r.n)}),sx+40,92,THEME.vel,14);
  label(c,tx('c.ex.'+id),300,30,THEME.ink,16);
  // right: readout and the cell types made
  readout(c,['N = S × n × 2'+sup(r.d),'N = '+fmt(r.S)+' × '+fmt(r.n)+' × '+fmt(r.m),'N = '+fmt(r.N)],620,12);
  const qx=615, qy=130, qw=335, qh=400;
  c.fillStyle=THEME.panel; rr(c,qx,qy,qw,qh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.title'),qx+qw/2,qy+26,qw-20);
  const g=fin?1:clamp((t%7)/3,0,1);
  sp.forEach((f,j)=>{ const y=qy+60+j*100, w=Math.max(4,(qw-50)*f*g);
    c.fillStyle=col[j]; rr(c,qx+25,y+28,w,30,8); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; c.stroke();
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(tx(k+'.k'+(j+1)),qx+25,y+16,qw-50);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(fmt(Math.round(r.N*f))+' · '+fmt(f*100,0)+' %',qx+25,y+78,qw-50); });
  c.fillStyle=THEME.good; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.keep',{S:fmt(r.S)}),qx+qw/2,qy+qh-20,qw-20);
},
problems(p,r,ex){
  const k=TK[ex.id]||'marrow';
  const cur={from:true,q:tx('q1',{S:fmt(r.S),n:fmt(r.n),d:r.d}),steps:[tx('s1a',{S:fmt(r.S),n:fmt(r.n),P:fmt(r.P)}),`2${sup(r.d)} = ${fmt(r.m)}`,`N = ${fmt(r.P)} × ${fmt(r.m)} = ${fmt(r.N)}`],ans:tx('a1',{N:fmt(r.N),S:fmt(r.S)})};
  const d2=pick([3,4,5,6,8,10]), m2=Math.pow(2,d2);
  const q2={q:tx('q2',{d:d2}),steps:[tx('s2a'),`2${sup(d2)} = ${fmt(m2)}`],ans:tx('a2',{m:fmt(m2)})};
  const d3=pick([4,5,6]), m3=Math.pow(2,d3), R3=pick([5,8,10,12]), T3=R3*m3;
  const q3={q:tx('q3',{d:d3,T:fmt(T3)}),steps:[`2${sup(d3)} = ${m3}`,`${fmt(T3)} ÷ ${m3} = ${R3}`],ans:tx('a3',{R:R3})};
  const N4=pick([2000,5000,8000,10000]), p4=pick([50,60,70,80]), a4=N4*p4/100;
  const q4={q:tx('q4',{N:fmt(N4),p:p4}),steps:[`${fmt(N4)} × ${p4} ÷ 100 = ${fmt(a4)}`,`${fmt(N4)} − ${fmt(a4)} = ${fmt(N4-a4)}`],ans:tx('a4',{a:fmt(a4),b:fmt(N4-a4)})};
  return [cur,q2,q3,q4];
},
// "10 stem cells" → S; "20 rounds" → n; "divides 8 times" / "8 divisions" → d (a number with no such word is skipped)
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind) return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').replace(/^[\s-]+/,'');
    if(st(a,K.stemw)){ setP('S',n.v); n.kind='used'; }
    else if(st(a,K.roundw)){ setP('n',n.v); n.kind='used'; }
    else if(st(a,K.timesw)){ setP('d',n.v); n.kind='used'; } }); },
tests:[
  ["en","bone marrow stem cells making blood: 10 stem cells, 20 rounds, each progenitor divides 8 times","marrow",{"S":10,"n":20,"d":8}],
  ["en","new skin after a playground scrape: 20 stem cells in the skin layer, 7 rounds, progenitors divide 4 times, differentiation","skin",{"S":20,"n":7,"d":4}],
  ["en","plant cutting growing new roots: 8 stem cells, 12 rounds, 5 divisions each, cells differentiate","cutting",{"S":8,"n":12,"d":5}],
  ["en","umbilical cord blood bank: 40 stem cells, 5 rounds, progenitors divide 10 times","cord",{"S":40,"n":5,"d":10}],
  ["es","células madre de la médula ósea: 10 células madre, 20 rondas, cada progenitora se divide 8 veces","marrow",{"S":10,"n":20,"d":8}],
  ["hi","गर्भनाल रक्त बैंक: 40 स्टेम कोशिकाएँ, 5 चक्र, 10 बार विभाजन","cord",{"S":40,"n":5,"d":10}],
  ["te","మొక్క కొమ్మ నుండి కొత్త వేర్లు, మూల కణాలు విభేదనం: 8 మూల కణాలు, 12 రౌండ్లు, 5 సార్లు విభజన","cutting",{"S":8,"n":12,"d":5}],
  ["ta","தோல் புதிதாக வளர்தல், குருத்தணுக்கள்: 20 குருத்தணுக்கள், 7 சுற்றுகள், 4 முறை பகுப்பு","skin",{"S":20,"n":7,"d":4}],
  ["kn","ಮೂಳೆ ಮಜ್ಜೆಯ ಕಾಂಡಕೋಶಗಳು ರಕ್ತ ತಯಾರಿಸುತ್ತವೆ: 10 ಕಾಂಡಕೋಶಗಳು, 20 ಸುತ್ತುಗಳು, 8 ಬಾರಿ ವಿಭಜನೆ","marrow",{"S":10,"n":20,"d":8}]
],
i18n:{
 en:{
   "sw.ex_marrow11":"Inside a bone, the bone marrow has {S} stem cell that make new blood cells. They divide once.","sw.ex_marrow1N":"Inside a bone, the bone marrow has {S} stem cell that make new blood cells. They divide {n} times.","sw.ex_marrowN1":"Inside a bone, the bone marrow has {S} stem cells that make new blood cells. They divide once.","sw.ex_marrowNN":"Inside a bone, the bone marrow has {S} stem cells that make new blood cells. They divide {n} times.","sw.ex_skin11":"After a playground scrape, {S} skin stem cell make new skin. They divide once.","sw.ex_skin1N":"After a playground scrape, {S} skin stem cell make new skin. They divide {n} times.","sw.ex_skinN1":"After a playground scrape, {S} skin stem cells make new skin. They divide once.","sw.ex_skinNN":"After a playground scrape, {S} skin stem cells make new skin. They divide {n} times.","sw.ex_cutting11":"A plant cutting in water has {S} stem cell near its cut end that make new roots. They divide once.","sw.ex_cutting1N":"A plant cutting in water has {S} stem cell near its cut end that make new roots. They divide {n} times.","sw.ex_cuttingN1":"A plant cutting in water has {S} stem cells near its cut end that make new roots. They divide once.","sw.ex_cuttingNN":"A plant cutting in water has {S} stem cells near its cut end that make new roots. They divide {n} times.","sw.ex_cord11":"Blood saved from a baby's umbilical cord has {S} stem cell that can make blood cells. They divide once.","sw.ex_cord1N":"Blood saved from a baby's umbilical cord has {S} stem cell that can make blood cells. They divide {n} times.","sw.ex_cordN1":"Blood saved from a baby's umbilical cord has {S} stem cells that can make blood cells. They divide once.","sw.ex_cordNN":"Blood saved from a baby's umbilical cord has {S} stem cells that can make blood cells. They divide {n} times.","sw.idea":"A <b>stem cell</b> is a starter cell. Each time it divides, it keeps one stem cell and makes one <b>progenitor</b> (a cell on its way to becoming one special type).","sw.kept1":"Progenitors made: {S} × {n} = <b>{P}</b>. The {S} stem cell is still there, ready for next time.","sw.keptN":"Progenitors made: {S} × {n} = <b>{P}</b>. The {S} stem cells are still there, ready for next time.","sw.d0":"Here each progenitor does not divide again (0 extra divisions), so it becomes just 1 cell: <b>{N}</b> new special cells.","sw.d1":"Each progenitor then divides {d} more time, doubling each time: {m} cells. {P} × {m} = <b>{N}</b> new special cells.","sw.dN":"Each progenitor then divides {d} more times, doubling each time: 2 × 2 … ({d} times) = {m} cells. {P} × {m} = <b>{N}</b> new special cells.","sw.docBlood":"Doctors decide when stem cells are used to treat blood illnesses.","sw.docSkin":"Keep a scrape clean; see a doctor if it gets red, swollen or painful.","sw.try":"Try it: move the \"progenitor divisions d\" slider and watch the \"specialised cells made\" number jump.",
  "name":"Stem Cells & Differentiation",
  "fsub":"S = stem cells, n = rounds of division, d = divisions of each progenitor, N = new specialised cells (the S stem cells are kept)",
  "idea":"A stem cell can divide to make more stem cells (self-renewal) and cells that specialise (differentiate) into types such as red blood cells, skin cells or root cells. Every cell has the same DNA; a specialised cell switches on only the genes it needs.",
  "p.S":"stem cells S","p.n":"rounds of division n","p.d":"progenitor divisions d",
  "ex.marrow":"🦴 Bone marrow making blood","ex.skin":"🩹 New skin after a playground scrape","ex.cutting":"🌱 Plant cutting growing roots","ex.cord":"🏥 Umbilical cord blood bank",
  "marrow.k1":"red blood cells","marrow.k2":"platelets","marrow.k3":"white blood cells",
  "skin.k1":"outer skin cells","skin.k2":"hair root cells","skin.k3":"pigment cells",
  "cutting.k1":"root cells","cutting.k2":"root hair cells","cutting.k3":"water-carrying cells",
  "v.P":"progenitors made S × n","v.m":"cells from one progenitor","v.N":"new specialised cells N","v.keep":"stem cells kept",
  "c.ex.marrow":"inside a bone","c.ex.skin":"skin layers","c.ex.cutting":"cutting in water","c.ex.cord":"cord blood bag",
  "c.stem":"stem cell","c.prog":"progenitor","c.more":"each × {x} more","c.none":"d = 0: no extra divisions","c.round":"round {k} of {n}","c.title":"specialised cells made","c.keep":"stem cells kept: {S}",
  "t1":"Each round, each of the {S} stem cells divides into one stem cell (kept) and one progenitor. After {n} rounds there are {P} progenitors, and still {S} stem cells.",
  "t2":"Each progenitor divides {d} more times: 2^{d} = {m} cells, which specialise. In total N = {S} × {n} × {m} = {N} new cells.",
  "t3.marrow":"Stem cells in bone marrow make about 2 million new red blood cells every second, as well as white blood cells and platelets. Bone marrow transplants are used to treat some blood diseases.",
  "t3.skin":"Stem cells in the bottom layer of the skin keep making new cells, and the outer layer is replaced about once a month. After a scrape they make extra cells that close the gap.",
  "t3.cutting":"Many plant cells can still become other cell types. At the cut end of a stem, cells divide and form new roots, which is how gardeners grow new plants from cuttings.",
  "t3.cord":"Blood from the umbilical cord is rich in blood-forming stem cells. With the parents' consent it can be stored in a cord blood bank; doctors decide if it can help treat some blood disorders.",
  "t4":"Ask: why must a stem cell keep one daughter as a stem cell? Set d = 0, then d = 10, and see how a few progenitor divisions multiply the number of cells.",
  "q1":"On the board: {S} stem cells divide for {n} rounds, and each progenitor divides {d} times. How many specialised cells are made?",
  "s1a":"progenitors = {S} × {n} = {P}",
  "a1":"N = {N} specialised cells, and {S} stem cells remain",
  "q2":"A progenitor cell divides {d} times, and all its daughter cells keep dividing. How many cells does it give?",
  "s2a":"Each division doubles the number of cells: 1 → 2 → 4 → 8 …",
  "a2":"{m} cells",
  "q3":"Each round, one stem cell makes one progenitor that divides {d} times. How many rounds are needed to make {T} specialised cells?",
  "a3":"{R} rounds",
  "q4":"Of {N} new blood cells, {p} % are red blood cells. How many are red blood cells, and how many are other cells?",
  "a4":"{a} red blood cells and {b} other cells"
 },
 es:{
   "sw.ex_marrow11":"Dentro de un hueso, la médula ósea tiene {S} célula madre que fabrican nuevas células de la sangre. Se dividen una vez.","sw.ex_marrow1N":"Dentro de un hueso, la médula ósea tiene {S} célula madre que fabrican nuevas células de la sangre. Se dividen {n} veces.","sw.ex_marrowN1":"Dentro de un hueso, la médula ósea tiene {S} células madre que fabrican nuevas células de la sangre. Se dividen una vez.","sw.ex_marrowNN":"Dentro de un hueso, la médula ósea tiene {S} células madre que fabrican nuevas células de la sangre. Se dividen {n} veces.","sw.ex_skin11":"Tras un raspón en el patio, {S} célula madre de la piel fabrican piel nueva. Se dividen una vez.","sw.ex_skin1N":"Tras un raspón en el patio, {S} célula madre de la piel fabrican piel nueva. Se dividen {n} veces.","sw.ex_skinN1":"Tras un raspón en el patio, {S} células madre de la piel fabrican piel nueva. Se dividen una vez.","sw.ex_skinNN":"Tras un raspón en el patio, {S} células madre de la piel fabrican piel nueva. Se dividen {n} veces.","sw.ex_cutting11":"Un esqueje en agua tiene {S} célula madre cerca del extremo cortado que fabrican raíces nuevas. Se dividen una vez.","sw.ex_cutting1N":"Un esqueje en agua tiene {S} célula madre cerca del extremo cortado que fabrican raíces nuevas. Se dividen {n} veces.","sw.ex_cuttingN1":"Un esqueje en agua tiene {S} células madre cerca del extremo cortado que fabrican raíces nuevas. Se dividen una vez.","sw.ex_cuttingNN":"Un esqueje en agua tiene {S} células madre cerca del extremo cortado que fabrican raíces nuevas. Se dividen {n} veces.","sw.ex_cord11":"La sangre guardada del cordón umbilical de un bebé tiene {S} célula madre que pueden fabricar células de la sangre. Se dividen una vez.","sw.ex_cord1N":"La sangre guardada del cordón umbilical de un bebé tiene {S} célula madre que pueden fabricar células de la sangre. Se dividen {n} veces.","sw.ex_cordN1":"La sangre guardada del cordón umbilical de un bebé tiene {S} células madre que pueden fabricar células de la sangre. Se dividen una vez.","sw.ex_cordNN":"La sangre guardada del cordón umbilical de un bebé tiene {S} células madre que pueden fabricar células de la sangre. Se dividen {n} veces.","sw.idea":"Una <b>célula madre</b> es una célula de partida. Cada vez que se divide, conserva una célula madre y fabrica una <b>progenitora</b> (una célula en camino de convertirse en un tipo especial).","sw.kept1":"Progenitoras fabricadas: {S} × {n} = <b>{P}</b>. La {S} célula madre sigue ahí, lista para la próxima vez.","sw.keptN":"Progenitoras fabricadas: {S} × {n} = <b>{P}</b>. Las {S} células madre siguen ahí, listas para la próxima vez.","sw.d0":"Aquí cada progenitora no vuelve a dividirse (0 divisiones extra), así que se convierte en 1 sola célula: <b>{N}</b> células especiales nuevas.","sw.d1":"Después cada progenitora se divide {d} vez más, duplicándose cada vez: {m} células. {P} × {m} = <b>{N}</b> células especiales nuevas.","sw.dN":"Después cada progenitora se divide {d} veces más, duplicándose cada vez: 2 × 2 … ({d} veces) = {m} células. {P} × {m} = <b>{N}</b> células especiales nuevas.","sw.docBlood":"Los médicos deciden cuándo se usan células madre para tratar enfermedades de la sangre.","sw.docSkin":"Mantén limpio un raspón; ve al médico si se pone rojo, hinchado o duele.","sw.try":"Pruébalo: mueve el control \"divisiones de la progenitora d\" y mira cómo salta el número de \"células especializadas\".",
  "name":"Células madre y diferenciación",
  "fsub":"S = células madre, n = rondas de división, d = divisiones de cada progenitora, N = células especializadas nuevas (las S células madre se conservan)",
  "idea":"Una célula madre puede dividirse para dar más células madre (autorrenovación) y células que se especializan (se diferencian) en tipos como glóbulos rojos, células de la piel o de la raíz. Todas las células tienen el mismo ADN; una célula especializada activa solo los genes que necesita.",
  "p.S":"células madre S","p.n":"rondas de división n","p.d":"divisiones de la progenitora d",
  "ex.marrow":"🦴 La médula ósea fabrica sangre","ex.skin":"🩹 Piel nueva tras un raspón en el patio","ex.cutting":"🌱 Esqueje que echa raíces","ex.cord":"🏥 Banco de sangre de cordón umbilical",
  "marrow.k1":"glóbulos rojos","marrow.k2":"plaquetas","marrow.k3":"glóbulos blancos",
  "skin.k1":"células de piel externa","skin.k2":"células de la raíz del pelo","skin.k3":"células de pigmento",
  "cutting.k1":"células de raíz","cutting.k2":"pelos radicales","cutting.k3":"células que llevan agua",
  "v.P":"progenitoras S × n","v.m":"células de una progenitora","v.N":"células especializadas nuevas N","v.keep":"células madre conservadas",
  "c.ex.marrow":"dentro de un hueso","c.ex.skin":"capas de la piel","c.ex.cutting":"esqueje en agua","c.ex.cord":"bolsa de sangre de cordón",
  "c.stem":"célula madre","c.prog":"progenitora","c.more":"cada una × {x} más","c.none":"d = 0: sin divisiones extra","c.round":"ronda {k} de {n}","c.title":"células especializadas","c.keep":"células madre conservadas: {S}",
  "t1":"En cada ronda, cada una de las {S} células madre se divide en una célula madre (que se conserva) y una progenitora. Tras {n} rondas hay {P} progenitoras y siguen {S} células madre.",
  "t2":"Cada progenitora se divide {d} veces más: 2^{d} = {m} células, que se especializan. En total N = {S} × {n} × {m} = {N} células nuevas.",
  "t3.marrow":"Las células madre de la médula ósea fabrican unos 2 millones de glóbulos rojos por segundo, además de glóbulos blancos y plaquetas. Los trasplantes de médula ósea se usan para tratar algunas enfermedades de la sangre.",
  "t3.skin":"Las células madre de la capa más profunda de la piel fabrican células sin parar, y la capa externa se renueva más o menos cada mes. Tras un raspón fabrican células extra que cierran el hueco.",
  "t3.cutting":"Muchas células vegetales aún pueden convertirse en otros tipos. En el extremo cortado de un tallo, las células se dividen y forman raíces nuevas: así se sacan plantas nuevas de esquejes.",
  "t3.cord":"La sangre del cordón umbilical es rica en células madre que forman sangre. Con el permiso de los padres puede guardarse en un banco de sangre de cordón; los médicos deciden si puede ayudar a tratar algunos trastornos de la sangre.",
  "t4":"Pregunta: ¿por qué una célula madre debe conservar una hija como célula madre? Pon d = 0 y luego d = 10, y mira cómo unas pocas divisiones multiplican las células.",
  "q1":"En la pizarra: {S} células madre se dividen durante {n} rondas y cada progenitora se divide {d} veces. ¿Cuántas células especializadas se forman?",
  "s1a":"progenitoras = {S} × {n} = {P}",
  "a1":"N = {N} células especializadas, y quedan {S} células madre",
  "q2":"Una célula progenitora se divide {d} veces y todas sus hijas siguen dividiéndose. ¿Cuántas células da?",
  "s2a":"Cada división duplica el número de células: 1 → 2 → 4 → 8 …",
  "a2":"{m} células",
  "q3":"En cada ronda, una célula madre da una progenitora que se divide {d} veces. ¿Cuántas rondas hacen falta para formar {T} células especializadas?",
  "a3":"{R} rondas",
  "q4":"De {N} células sanguíneas nuevas, el {p} % son glóbulos rojos. ¿Cuántas son glóbulos rojos y cuántas son otras células?",
  "a4":"{a} glóbulos rojos y {b} otras células"
 },
 hi:{
   "sw.ex_marrow11":"हड्डी के अंदर अस्थि मज्जा में {S} स्टेम कोशिकाएँ हैं जो नई रक्त कोशिकाएँ बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_marrow1N":"हड्डी के अंदर अस्थि मज्जा में {S} स्टेम कोशिकाएँ हैं जो नई रक्त कोशिकाएँ बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_marrowN1":"हड्डी के अंदर अस्थि मज्जा में {S} स्टेम कोशिकाएँ हैं जो नई रक्त कोशिकाएँ बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_marrowNN":"हड्डी के अंदर अस्थि मज्जा में {S} स्टेम कोशिकाएँ हैं जो नई रक्त कोशिकाएँ बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_skin11":"खेल के मैदान में छिल जाने के बाद त्वचा की {S} स्टेम कोशिकाएँ नई त्वचा बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_skin1N":"खेल के मैदान में छिल जाने के बाद त्वचा की {S} स्टेम कोशिकाएँ नई त्वचा बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_skinN1":"खेल के मैदान में छिल जाने के बाद त्वचा की {S} स्टेम कोशिकाएँ नई त्वचा बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_skinNN":"खेल के मैदान में छिल जाने के बाद त्वचा की {S} स्टेम कोशिकाएँ नई त्वचा बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_cutting11":"पानी में रखी पौधे की कलम के कटे सिरे के पास {S} स्टेम कोशिकाएँ हैं जो नई जड़ें बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_cutting1N":"पानी में रखी पौधे की कलम के कटे सिरे के पास {S} स्टेम कोशिकाएँ हैं जो नई जड़ें बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_cuttingN1":"पानी में रखी पौधे की कलम के कटे सिरे के पास {S} स्टेम कोशिकाएँ हैं जो नई जड़ें बनाती हैं। वे एक बार विभाजित होती हैं।","sw.ex_cuttingNN":"पानी में रखी पौधे की कलम के कटे सिरे के पास {S} स्टेम कोशिकाएँ हैं जो नई जड़ें बनाती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_cord11":"शिशु की गर्भनाल से सहेजे रक्त में {S} स्टेम कोशिकाएँ हैं जो रक्त कोशिकाएँ बना सकती हैं। वे एक बार विभाजित होती हैं।","sw.ex_cord1N":"शिशु की गर्भनाल से सहेजे रक्त में {S} स्टेम कोशिकाएँ हैं जो रक्त कोशिकाएँ बना सकती हैं। वे {n} बार विभाजित होती हैं।","sw.ex_cordN1":"शिशु की गर्भनाल से सहेजे रक्त में {S} स्टेम कोशिकाएँ हैं जो रक्त कोशिकाएँ बना सकती हैं। वे एक बार विभाजित होती हैं।","sw.ex_cordNN":"शिशु की गर्भनाल से सहेजे रक्त में {S} स्टेम कोशिकाएँ हैं जो रक्त कोशिकाएँ बना सकती हैं। वे {n} बार विभाजित होती हैं।","sw.idea":"<b>स्टेम कोशिका</b> एक आरंभिक कोशिका है। हर बार विभाजित होने पर यह एक स्टेम कोशिका रखती है और एक <b>पूर्वज कोशिका</b> बनाती है (ऐसी कोशिका जो एक विशेष प्रकार बनने की राह पर है)।","sw.kept1":"बनी पूर्वज कोशिकाएँ: {S} × {n} = <b>{P}</b>। {S} स्टेम कोशिकाएँ अब भी वहीं हैं, अगली बार के लिए तैयार।","sw.keptN":"बनी पूर्वज कोशिकाएँ: {S} × {n} = <b>{P}</b>। {S} स्टेम कोशिकाएँ अब भी वहीं हैं, अगली बार के लिए तैयार।","sw.d0":"यहाँ हर पूर्वज कोशिका फिर विभाजित नहीं होती (0 अतिरिक्त विभाजन), इसलिए बस 1 कोशिका बनती है: <b>{N}</b> नई विशेष कोशिकाएँ।","sw.d1":"फिर हर पूर्वज कोशिका {d} बार और विभाजित होती है, हर बार दोगुनी होकर: {m} कोशिकाएँ। {P} × {m} = <b>{N}</b> नई विशेष कोशिकाएँ।","sw.dN":"फिर हर पूर्वज कोशिका {d} बार और विभाजित होती है, हर बार दोगुनी होकर: 2 × 2 … ({d} बार) = {m} कोशिकाएँ। {P} × {m} = <b>{N}</b> नई विशेष कोशिकाएँ।","sw.docBlood":"डॉक्टर तय करते हैं कि रक्त की बीमारियों के इलाज में स्टेम कोशिकाएँ कब उपयोग हों।","sw.docSkin":"छिली जगह साफ़ रखो; अगर वह लाल हो, सूज जाए या दर्द करे तो डॉक्टर को दिखाओ।","sw.try":"करके देखो: \"पूर्वज कोशिका के विभाजन d\" स्लाइडर खिसकाओ और \"बनी विशिष्ट कोशिकाएँ\" संख्या को उछलते देखो।",
  "name":"स्टेम कोशिकाएँ और विभेदन",
  "fsub":"S = स्टेम कोशिकाएँ, n = विभाजन के चक्र, d = हर पूर्वज कोशिका के विभाजन, N = नई विशिष्ट कोशिकाएँ (S स्टेम कोशिकाएँ बनी रहती हैं)",
  "idea":"स्टेम कोशिका विभाजित होकर और स्टेम कोशिकाएँ (स्व-नवीनीकरण) तथा ऐसी कोशिकाएँ बनाती है जो विशिष्ट (विभेदित) होकर लाल रक्त कोशिका, त्वचा कोशिका या जड़ कोशिका जैसी बनती हैं। हर कोशिका में एक ही डीएनए होता है; विशिष्ट कोशिका केवल ज़रूरी जीन चालू करती है।",
  "p.S":"स्टेम कोशिकाएँ S","p.n":"विभाजन के चक्र n","p.d":"पूर्वज कोशिका के विभाजन d",
  "ex.marrow":"🦴 अस्थि मज्जा में रक्त बनना","ex.skin":"🩹 खेल के मैदान की खरोंच के बाद नई त्वचा","ex.cutting":"🌱 कलम में नई जड़ें","ex.cord":"🏥 गर्भनाल रक्त बैंक",
  "marrow.k1":"लाल रक्त कोशिकाएँ","marrow.k2":"प्लेटलेट्स","marrow.k3":"श्वेत रक्त कोशिकाएँ",
  "skin.k1":"बाहरी त्वचा कोशिकाएँ","skin.k2":"बाल की जड़ की कोशिकाएँ","skin.k3":"वर्णक कोशिकाएँ",
  "cutting.k1":"जड़ कोशिकाएँ","cutting.k2":"मूल रोम कोशिकाएँ","cutting.k3":"जल ले जाने वाली कोशिकाएँ",
  "v.P":"बनी पूर्वज कोशिकाएँ S × n","v.m":"एक पूर्वज से कोशिकाएँ","v.N":"नई विशिष्ट कोशिकाएँ N","v.keep":"बची स्टेम कोशिकाएँ",
  "c.ex.marrow":"हड्डी के अंदर","c.ex.skin":"त्वचा की परतें","c.ex.cutting":"पानी में कलम","c.ex.cord":"गर्भनाल रक्त की थैली",
  "c.stem":"स्टेम कोशिका","c.prog":"पूर्वज कोशिका","c.more":"हर एक × {x} और","c.none":"d = 0: कोई अतिरिक्त विभाजन नहीं","c.round":"चक्र {k} / {n}","c.title":"बनी विशिष्ट कोशिकाएँ","c.keep":"बची स्टेम कोशिकाएँ: {S}",
  "t1":"हर चक्र में {S} स्टेम कोशिकाओं में से हर एक विभाजित होकर एक स्टेम कोशिका (बनी रहती है) और एक पूर्वज कोशिका बनाती है। {n} चक्रों के बाद {P} पूर्वज कोशिकाएँ हैं, और {S} स्टेम कोशिकाएँ अब भी हैं।",
  "t2":"हर पूर्वज कोशिका {d} बार और विभाजित होती है: 2^{d} = {m} कोशिकाएँ, जो विशिष्ट बनती हैं। कुल N = {S} × {n} × {m} = {N} नई कोशिकाएँ।",
  "t3.marrow":"अस्थि मज्जा की स्टेम कोशिकाएँ हर सेकंड लगभग 20 लाख नई लाल रक्त कोशिकाएँ बनाती हैं, साथ ही श्वेत रक्त कोशिकाएँ और प्लेटलेट्स भी। कुछ रक्त रोगों के उपचार में अस्थि मज्जा प्रत्यारोपण किया जाता है।",
  "t3.skin":"त्वचा की सबसे निचली परत की स्टेम कोशिकाएँ लगातार नई कोशिकाएँ बनाती हैं, और बाहरी परत लगभग हर महीने बदल जाती है। खरोंच के बाद वे अतिरिक्त कोशिकाएँ बनाकर खाली जगह भर देती हैं।",
  "t3.cutting":"कई पादप कोशिकाएँ अब भी दूसरे प्रकार की कोशिका बन सकती हैं। तने के कटे सिरे पर कोशिकाएँ विभाजित होकर नई जड़ें बनाती हैं; इसी से माली कलम से नए पौधे उगाते हैं।",
  "t3.cord":"गर्भनाल के रक्त में रक्त बनाने वाली स्टेम कोशिकाएँ भरपूर होती हैं। माता-पिता की सहमति से इसे गर्भनाल रक्त बैंक में रखा जा सकता है; डॉक्टर तय करते हैं कि यह कुछ रक्त विकारों में मदद कर सकता है या नहीं।",
  "t4":"पूछिए: स्टेम कोशिका को एक संतति कोशिका को स्टेम कोशिका क्यों रखना पड़ता है? d = 0 और फिर d = 10 करके देखिए कि कुछ विभाजन कोशिकाओं को कितना बढ़ाते हैं।",
  "q1":"बोर्ड पर: {S} स्टेम कोशिकाएँ {n} चक्रों तक विभाजित होती हैं, और हर पूर्वज कोशिका {d} बार विभाजित होती है। कितनी विशिष्ट कोशिकाएँ बनती हैं?",
  "s1a":"पूर्वज कोशिकाएँ = {S} × {n} = {P}",
  "a1":"N = {N} विशिष्ट कोशिकाएँ, और {S} स्टेम कोशिकाएँ बची रहती हैं",
  "q2":"एक पूर्वज कोशिका {d} बार विभाजित होती है, और उसकी सभी संतति कोशिकाएँ विभाजित होती रहती हैं। कितनी कोशिकाएँ बनती हैं?",
  "s2a":"हर विभाजन कोशिकाओं की संख्या दोगुनी करता है: 1 → 2 → 4 → 8 …",
  "a2":"{m} कोशिकाएँ",
  "q3":"हर चक्र में एक स्टेम कोशिका एक पूर्वज कोशिका बनाती है जो {d} बार विभाजित होती है। {T} विशिष्ट कोशिकाएँ बनाने के लिए कितने चक्र चाहिए?",
  "a3":"{R} चक्र",
  "q4":"{N} नई रक्त कोशिकाओं में से {p} % लाल रक्त कोशिकाएँ हैं। कितनी लाल रक्त कोशिकाएँ हैं, और कितनी अन्य कोशिकाएँ?",
  "a4":"{a} लाल रक्त कोशिकाएँ और {b} अन्य कोशिकाएँ"
 },
 te:{
   "sw.ex_marrow11":"ఎముక లోపల ఎముక మజ్జలో కొత్త రక్త కణాలను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_marrow1N":"ఎముక లోపల ఎముక మజ్జలో కొత్త రక్త కణాలను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_marrowN1":"ఎముక లోపల ఎముక మజ్జలో కొత్త రక్త కణాలను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_marrowNN":"ఎముక లోపల ఎముక మజ్జలో కొత్త రక్త కణాలను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_skin11":"ఆటస్థలంలో గీసుకుపోయిన తర్వాత చర్మంలోని {S} మూల కణాలు కొత్త చర్మాన్ని తయారుచేస్తాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_skin1N":"ఆటస్థలంలో గీసుకుపోయిన తర్వాత చర్మంలోని {S} మూల కణాలు కొత్త చర్మాన్ని తయారుచేస్తాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_skinN1":"ఆటస్థలంలో గీసుకుపోయిన తర్వాత చర్మంలోని {S} మూల కణాలు కొత్త చర్మాన్ని తయారుచేస్తాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_skinNN":"ఆటస్థలంలో గీసుకుపోయిన తర్వాత చర్మంలోని {S} మూల కణాలు కొత్త చర్మాన్ని తయారుచేస్తాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_cutting11":"నీటిలో ఉంచిన మొక్క కొమ్మ కోసిన చివర దగ్గర కొత్త వేర్లను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_cutting1N":"నీటిలో ఉంచిన మొక్క కొమ్మ కోసిన చివర దగ్గర కొత్త వేర్లను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_cuttingN1":"నీటిలో ఉంచిన మొక్క కొమ్మ కోసిన చివర దగ్గర కొత్త వేర్లను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_cuttingNN":"నీటిలో ఉంచిన మొక్క కొమ్మ కోసిన చివర దగ్గర కొత్త వేర్లను తయారుచేసే {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_cord11":"శిశువు బొడ్డు తాడు నుంచి భద్రపరిచిన రక్తంలో రక్త కణాలను తయారుచేయగల {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_cord1N":"శిశువు బొడ్డు తాడు నుంచి భద్రపరిచిన రక్తంలో రక్త కణాలను తయారుచేయగల {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.ex_cordN1":"శిశువు బొడ్డు తాడు నుంచి భద్రపరిచిన రక్తంలో రక్త కణాలను తయారుచేయగల {S} మూల కణాలు ఉన్నాయి. అవి ఒకసారి విభజన చెందుతాయి.","sw.ex_cordNN":"శిశువు బొడ్డు తాడు నుంచి భద్రపరిచిన రక్తంలో రక్త కణాలను తయారుచేయగల {S} మూల కణాలు ఉన్నాయి. అవి {n} సార్లు విభజన చెందుతాయి.","sw.idea":"<b>మూల కణం</b> అంటే ఒక ప్రారంభ కణం. ప్రతిసారి విభజన చెందినప్పుడు అది ఒక మూల కణాన్ని ఉంచుకుని ఒక <b>పూర్వగామి</b>ని తయారుచేస్తుంది (ఒక ప్రత్యేక రకంగా మారే దారిలో ఉన్న కణం).","sw.kept1":"తయారైన పూర్వగాములు: {S} × {n} = <b>{P}</b>. {S} మూల కణాలు ఇంకా అక్కడే ఉన్నాయి, తర్వాతి సారికి సిద్ధంగా.","sw.keptN":"తయారైన పూర్వగాములు: {S} × {n} = <b>{P}</b>. {S} మూల కణాలు ఇంకా అక్కడే ఉన్నాయి, తర్వాతి సారికి సిద్ధంగా.","sw.d0":"ఇక్కడ ప్రతి పూర్వగామి మళ్లీ విభజన చెందదు (0 అదనపు విభజనలు), కాబట్టి అది 1 కణం మాత్రమే అవుతుంది: <b>{N}</b> కొత్త ప్రత్యేక కణాలు.","sw.d1":"తర్వాత ప్రతి పూర్వగామి మరో {d} సార్లు విభజన చెందుతుంది, ప్రతిసారి రెట్టింపవుతూ: {m} కణాలు. {P} × {m} = <b>{N}</b> కొత్త ప్రత్యేక కణాలు.","sw.dN":"తర్వాత ప్రతి పూర్వగామి మరో {d} సార్లు విభజన చెందుతుంది, ప్రతిసారి రెట్టింపవుతూ: 2 × 2 … ({d} సార్లు) = {m} కణాలు. {P} × {m} = <b>{N}</b> కొత్త ప్రత్యేక కణాలు.","sw.docBlood":"రక్త వ్యాధుల చికిత్సకు మూల కణాలను ఎప్పుడు వాడాలో వైద్యులు నిర్ణయిస్తారు.","sw.docSkin":"గీసుకుపోయిన చోటును శుభ్రంగా ఉంచు; అది ఎర్రబడినా, వాచినా, నొప్పిగా ఉన్నా డాక్టర్‌ను కలువు.","sw.try":"ప్రయత్నించు: \"పూర్వగామి విభజనలు d\" స్లైడర్‌ను కదిలించి, \"తయారైన ప్రత్యేక కణాలు\" సంఖ్య ఎగరడం చూడు.",
  "name":"మూల కణాలు, విభేదనం",
  "fsub":"S = మూల కణాలు, n = విభజన రౌండ్లు, d = ఒక్కో పూర్వగామి కణం విభజనలు, N = కొత్త ప్రత్యేక కణాలు (S మూల కణాలు అలాగే ఉంటాయి)",
  "idea":"మూల కణం విభజన చెంది మరిన్ని మూల కణాలను (స్వీయ నవీకరణ), అలాగే ఎర్ర రక్త కణాలు, చర్మ కణాలు, వేరు కణాల వంటి రకాలుగా ప్రత్యేకత చెందే (విభేదనం చెందే) కణాలను ఇస్తుంది. ప్రతి కణంలో ఒకే డీఎన్ఏ ఉంటుంది; ప్రత్యేక కణం తనకు అవసరమైన జన్యువులను మాత్రమే పని చేయిస్తుంది.",
  "p.S":"మూల కణాలు S","p.n":"విభజన రౌండ్లు n","p.d":"పూర్వగామి విభజనలు d",
  "ex.marrow":"🦴 ఎముక మజ్జలో రక్తం తయారీ","ex.skin":"🩹 ఆట స్థలంలో గీసుకున్న తర్వాత కొత్త చర్మం","ex.cutting":"🌱 కొమ్మ ముక్కకు కొత్త వేర్లు","ex.cord":"🏥 బొడ్డు తాడు రక్త బ్యాంకు",
  "marrow.k1":"ఎర్ర రక్త కణాలు","marrow.k2":"రక్త ఫలకికలు","marrow.k3":"తెల్ల రక్త కణాలు",
  "skin.k1":"పై చర్మ కణాలు","skin.k2":"వెంట్రుక మూల కణాలు","skin.k3":"వర్ణక కణాలు",
  "cutting.k1":"వేరు కణాలు","cutting.k2":"మూలకేశ కణాలు","cutting.k3":"నీటిని మోసే కణాలు",
  "v.P":"తయారైన పూర్వగాములు S × n","v.m":"ఒక పూర్వగామి నుండి కణాలు","v.N":"కొత్త ప్రత్యేక కణాలు N","v.keep":"మిగిలిన మూల కణాలు",
  "c.ex.marrow":"ఎముక లోపల","c.ex.skin":"చర్మ పొరలు","c.ex.cutting":"నీటిలో కొమ్మ ముక్క","c.ex.cord":"బొడ్డు తాడు రక్త సంచి",
  "c.stem":"మూల కణం","c.prog":"పూర్వగామి","c.more":"ఒక్కొక్కటి × {x} ఇంకా","c.none":"d = 0: అదనపు విభజన లేదు","c.round":"రౌండ్ {k} / {n}","c.title":"తయారైన ప్రత్యేక కణాలు","c.keep":"మిగిలిన మూల కణాలు: {S}",
  "t1":"ప్రతి రౌండ్‌లో {S} మూల కణాల్లో ప్రతిదీ ఒక మూల కణం (ఉండిపోతుంది), ఒక పూర్వగామి కణంగా విభజన చెందుతుంది. {n} రౌండ్ల తర్వాత {P} పూర్వగాములు ఉంటాయి, {S} మూల కణాలు ఇంకా ఉంటాయి.",
  "t2":"ప్రతి పూర్వగామి ఇంకా {d} సార్లు విభజన చెందుతుంది: 2^{d} = {m} కణాలు, అవి ప్రత్యేకత పొందుతాయి. మొత్తం N = {S} × {n} × {m} = {N} కొత్త కణాలు.",
  "t3.marrow":"ఎముక మజ్జలోని మూల కణాలు ప్రతి సెకనుకు దాదాపు 20 లక్షల కొత్త ఎర్ర రక్త కణాలను, తెల్ల రక్త కణాలను, రక్త ఫలకికలను తయారు చేస్తాయి. కొన్ని రక్త వ్యాధుల చికిత్సకు ఎముక మజ్జ మార్పిడి చేస్తారు.",
  "t3.skin":"చర్మం అడుగు పొరలోని మూల కణాలు నిరంతరం కొత్త కణాలను తయారు చేస్తాయి; పై పొర దాదాపు నెలకోసారి మారుతుంది. గీసుకుపోయిన తర్వాత అవి అదనపు కణాలతో ఖాళీని మూసేస్తాయి.",
  "t3.cutting":"చాలా మొక్క కణాలు ఇంకా వేరే రకం కణాలుగా మారగలవు. కాండం కోసిన చివర కణాలు విభజన చెంది కొత్త వేర్లు ఏర్పడతాయి; అలా తోటమాలులు కొమ్మ ముక్కల నుండి కొత్త మొక్కలు పెంచుతారు.",
  "t3.cord":"బొడ్డు తాడు రక్తంలో రక్తాన్ని తయారుచేసే మూల కణాలు ఎక్కువగా ఉంటాయి. తల్లిదండ్రుల అనుమతితో దానిని బొడ్డు తాడు రక్త బ్యాంకులో దాచవచ్చు; కొన్ని రక్త రుగ్మతలకు అది ఉపయోగపడుతుందో లేదో వైద్యులు నిర్ణయిస్తారు.",
  "t4":"అడగండి: మూల కణం ఒక పిల్ల కణాన్ని మూల కణంగానే ఎందుకు ఉంచుకోవాలి? d = 0, తర్వాత d = 10 పెట్టి, కొన్ని విభజనలు కణాల సంఖ్యను ఎలా పెంచుతాయో చూడండి.",
  "q1":"బోర్డుపై: {S} మూల కణాలు {n} రౌండ్లు విభజన చెందుతాయి, ప్రతి పూర్వగామి {d} సార్లు విభజన చెందుతుంది. ఎన్ని ప్రత్యేక కణాలు తయారవుతాయి?",
  "s1a":"పూర్వగాములు = {S} × {n} = {P}",
  "a1":"N = {N} ప్రత్యేక కణాలు, {S} మూల కణాలు మిగిలి ఉంటాయి",
  "q2":"ఒక పూర్వగామి కణం {d} సార్లు విభజన చెందుతుంది, దాని పిల్ల కణాలన్నీ విభజన కొనసాగిస్తాయి. ఎన్ని కణాలు వస్తాయి?",
  "s2a":"ప్రతి విభజన కణాల సంఖ్యను రెట్టింపు చేస్తుంది: 1 → 2 → 4 → 8 …",
  "a2":"{m} కణాలు",
  "q3":"ప్రతి రౌండ్‌లో ఒక మూల కణం {d} సార్లు విభజన చెందే ఒక పూర్వగామిని ఇస్తుంది. {T} ప్రత్యేక కణాలకు ఎన్ని రౌండ్లు కావాలి?",
  "a3":"{R} రౌండ్లు",
  "q4":"{N} కొత్త రక్త కణాల్లో {p} % ఎర్ర రక్త కణాలు. ఎర్ర రక్త కణాలు ఎన్ని, ఇతర కణాలు ఎన్ని?",
  "a4":"{a} ఎర్ర రక్త కణాలు, {b} ఇతర కణాలు"
 },
 ta:{
   "sw.ex_marrow11":"எலும்புக்குள் எலும்பு மஜ்ஜையில் புதிய இரத்த செல்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_marrow1N":"எலும்புக்குள் எலும்பு மஜ்ஜையில் புதிய இரத்த செல்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.ex_marrowN1":"எலும்புக்குள் எலும்பு மஜ்ஜையில் புதிய இரத்த செல்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_marrowNN":"எலும்புக்குள் எலும்பு மஜ்ஜையில் புதிய இரத்த செல்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.ex_skin11":"விளையாட்டுத் திடலில் சிராய்ப்புக்குப் பின் தோலின் {S} குருத்தணுக்கள் புதிய தோலை உருவாக்குகின்றன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_skin1N":"விளையாட்டுத் திடலில் சிராய்ப்புக்குப் பின் தோலின் {S} குருத்தணுக்கள் புதிய தோலை உருவாக்குகின்றன. அவை {n} முறை பகுக்கின்றன.","sw.ex_skinN1":"விளையாட்டுத் திடலில் சிராய்ப்புக்குப் பின் தோலின் {S} குருத்தணுக்கள் புதிய தோலை உருவாக்குகின்றன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_skinNN":"விளையாட்டுத் திடலில் சிராய்ப்புக்குப் பின் தோலின் {S} குருத்தணுக்கள் புதிய தோலை உருவாக்குகின்றன. அவை {n} முறை பகுக்கின்றன.","sw.ex_cutting11":"நீரில் வைத்த தாவரத் தண்டுத் துண்டின் வெட்டிய முனை அருகே புதிய வேர்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_cutting1N":"நீரில் வைத்த தாவரத் தண்டுத் துண்டின் வெட்டிய முனை அருகே புதிய வேர்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.ex_cuttingN1":"நீரில் வைத்த தாவரத் தண்டுத் துண்டின் வெட்டிய முனை அருகே புதிய வேர்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_cuttingNN":"நீரில் வைத்த தாவரத் தண்டுத் துண்டின் வெட்டிய முனை அருகே புதிய வேர்களை உருவாக்கும் {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.ex_cord11":"குழந்தையின் தொப்புள்கொடியிலிருந்து சேமித்த இரத்தத்தில் இரத்த செல்களை உருவாக்கக்கூடிய {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_cord1N":"குழந்தையின் தொப்புள்கொடியிலிருந்து சேமித்த இரத்தத்தில் இரத்த செல்களை உருவாக்கக்கூடிய {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.ex_cordN1":"குழந்தையின் தொப்புள்கொடியிலிருந்து சேமித்த இரத்தத்தில் இரத்த செல்களை உருவாக்கக்கூடிய {S} குருத்தணுக்கள் உள்ளன. அவை ஒருமுறை பகுக்கின்றன.","sw.ex_cordNN":"குழந்தையின் தொப்புள்கொடியிலிருந்து சேமித்த இரத்தத்தில் இரத்த செல்களை உருவாக்கக்கூடிய {S} குருத்தணுக்கள் உள்ளன. அவை {n} முறை பகுக்கின்றன.","sw.idea":"<b>குருத்தணு</b> என்பது ஒரு தொடக்க செல். ஒவ்வொரு முறை பகுக்கும்போதும் அது ஒரு குருத்தணுவை வைத்துக்கொண்டு ஒரு <b>முன்னோடி செல்</b>லை உருவாக்குகிறது (ஒரு சிறப்பு வகையாக மாறும் வழியில் உள்ள செல்).","sw.kept1":"உருவான முன்னோடி செல்கள்: {S} × {n} = <b>{P}</b>. {S} குருத்தணுக்கள் இன்னும் அங்கேயே உள்ளன, அடுத்த முறைக்குத் தயாராக.","sw.keptN":"உருவான முன்னோடி செல்கள்: {S} × {n} = <b>{P}</b>. {S} குருத்தணுக்கள் இன்னும் அங்கேயே உள்ளன, அடுத்த முறைக்குத் தயாராக.","sw.d0":"இங்கே ஒவ்வொரு முன்னோடி செல்லும் மீண்டும் பகுப்பதில்லை (0 கூடுதல் பகுப்புகள்), எனவே 1 செல் மட்டுமே ஆகிறது: <b>{N}</b> புதிய சிறப்பு செல்கள்.","sw.d1":"பின்னர் ஒவ்வொரு முன்னோடி செல்லும் மேலும் {d} முறை பகுக்கிறது, ஒவ்வொரு முறையும் இரு மடங்காகி: {m} செல்கள். {P} × {m} = <b>{N}</b> புதிய சிறப்பு செல்கள்.","sw.dN":"பின்னர் ஒவ்வொரு முன்னோடி செல்லும் மேலும் {d} முறை பகுக்கிறது, ஒவ்வொரு முறையும் இரு மடங்காகி: 2 × 2 … ({d} முறை) = {m} செல்கள். {P} × {m} = <b>{N}</b> புதிய சிறப்பு செல்கள்.","sw.docBlood":"இரத்த நோய்களுக்குச் சிகிச்சையளிக்கக் குருத்தணுக்களை எப்போது பயன்படுத்துவது என்று மருத்துவர்கள் முடிவு செய்கின்றனர்.","sw.docSkin":"சிராய்ப்பைச் சுத்தமாக வை; அது சிவந்தாலோ, வீங்கினாலோ, வலித்தாலோ மருத்துவரைப் பார்.","sw.try":"செய்து பார்: \"முன்னோடி பகுப்புகள் d\" நகர்த்தியை நகர்த்தி, \"உருவான சிறப்பு செல்கள்\" எண் தாவுவதைப் பார்.",
  "name":"குருத்தணுக்களும் வேறுபாடடைதலும்",
  "fsub":"S = குருத்தணுக்கள், n = பகுப்புச் சுற்றுகள், d = ஒவ்வொரு முன்னோடி செல்லின் பகுப்புகள், N = புதிய சிறப்பு செல்கள் (S குருத்தணுக்கள் அப்படியே இருக்கும்)",
  "idea":"குருத்தணு பகுப்படைந்து மேலும் குருத்தணுக்களையும் (தற்புதுப்பித்தல்), சிவப்பு இரத்த செல், தோல் செல், வேர் செல் போன்ற வகைகளாகச் சிறப்படையும் (வேறுபாடடையும்) செல்களையும் தருகிறது. எல்லா செல்களிலும் ஒரே டிஎன்ஏ; சிறப்பு செல் தனக்குத் தேவையான மரபணுக்களை மட்டும் இயக்குகிறது.",
  "p.S":"குருத்தணுக்கள் S","p.n":"பகுப்புச் சுற்றுகள் n","p.d":"முன்னோடி பகுப்புகள் d",
  "ex.marrow":"🦴 எலும்பு மஜ்ஜையில் இரத்த உற்பத்தி","ex.skin":"🩹 விளையாட்டுத் திடலில் சிராய்ப்புக்குப் பின் புதிய தோல்","ex.cutting":"🌱 தண்டுத் துண்டில் புதிய வேர்கள்","ex.cord":"🏥 தொப்புள்கொடி இரத்த வங்கி",
  "marrow.k1":"சிவப்பு இரத்த செல்கள்","marrow.k2":"இரத்தத் தட்டுகள்","marrow.k3":"வெள்ளை இரத்த செல்கள்",
  "skin.k1":"வெளித்தோல் செல்கள்","skin.k2":"முடி வேர் செல்கள்","skin.k3":"நிறமி செல்கள்",
  "cutting.k1":"வேர் செல்கள்","cutting.k2":"வேர்த்தூவி செல்கள்","cutting.k3":"நீர் கடத்தும் செல்கள்",
  "v.P":"உருவான முன்னோடிகள் S × n","v.m":"ஒரு முன்னோடியிலிருந்து செல்கள்","v.N":"புதிய சிறப்பு செல்கள் N","v.keep":"எஞ்சிய குருத்தணுக்கள்",
  "c.ex.marrow":"எலும்பின் உள்ளே","c.ex.skin":"தோல் அடுக்குகள்","c.ex.cutting":"நீரில் தண்டுத் துண்டு","c.ex.cord":"தொப்புள்கொடி இரத்தப் பை",
  "c.stem":"குருத்தணு","c.prog":"முன்னோடி செல்","c.more":"ஒவ்வொன்றும் × {x} மேலும்","c.none":"d = 0: கூடுதல் பகுப்பு இல்லை","c.round":"சுற்று {k} / {n}","c.title":"உருவான சிறப்பு செல்கள்","c.keep":"எஞ்சிய குருத்தணுக்கள்: {S}",
  "t1":"ஒவ்வொரு சுற்றிலும் {S} குருத்தணுக்களில் ஒவ்வொன்றும் ஒரு குருத்தணு (அப்படியே இருக்கும்), ஒரு முன்னோடி செல் எனப் பகுப்படைகிறது. {n} சுற்றுகளுக்குப் பின் {P} முன்னோடிகள் உள்ளன, {S} குருத்தணுக்கள் இன்னும் உள்ளன.",
  "t2":"ஒவ்வொரு முன்னோடியும் மேலும் {d} முறை பகுப்படைகிறது: 2^{d} = {m} செல்கள், அவை சிறப்படைகின்றன. மொத்தம் N = {S} × {n} × {m} = {N} புதிய செல்கள்.",
  "t3.marrow":"எலும்பு மஜ்ஜையின் குருத்தணுக்கள் ஒவ்வொரு வினாடியும் ஏறக்குறைய 20 லட்சம் புதிய சிவப்பு இரத்த செல்களையும், வெள்ளை இரத்த செல்களையும் இரத்தத் தட்டுகளையும் உருவாக்குகின்றன. சில இரத்த நோய்களுக்குச் சிகிச்சையாக எலும்பு மஜ்ஜை மாற்று செய்யப்படுகிறது.",
  "t3.skin":"தோலின் அடி அடுக்கிலுள்ள குருத்தணுக்கள் தொடர்ந்து புதிய செல்களை உருவாக்குகின்றன; வெளி அடுக்கு ஏறக்குறைய மாதம் ஒருமுறை மாறுகிறது. சிராய்ப்புக்குப் பின் அவை கூடுதல் செல்களால் இடைவெளியை மூடுகின்றன.",
  "t3.cutting":"பல தாவர செல்கள் இன்னும் வேறு வகை செல்களாக மாற முடியும். தண்டின் வெட்டிய முனையில் செல்கள் பகுப்படைந்து புதிய வேர்கள் உருவாகின்றன; இப்படித்தான் தோட்டக்காரர்கள் தண்டுத் துண்டுகளிலிருந்து புதிய செடிகளை வளர்க்கிறார்கள்.",
  "t3.cord":"தொப்புள்கொடி இரத்தத்தில் இரத்தம் உருவாக்கும் குருத்தணுக்கள் நிறைந்துள்ளன. பெற்றோரின் ஒப்புதலுடன் அதைத் தொப்புள்கொடி இரத்த வங்கியில் சேமிக்கலாம்; சில இரத்தக் கோளாறுகளுக்கு அது உதவுமா என்பதை மருத்துவர்கள் முடிவு செய்கிறார்கள்.",
  "t4":"கேளுங்கள்: குருத்தணு ஏன் ஒரு மகள் செல்லைக் குருத்தணுவாகவே வைத்திருக்க வேண்டும்? d = 0, பிறகு d = 10 வைத்து, சில பகுப்புகள் செல் எண்ணிக்கையை எப்படிப் பெருக்குகின்றன என்று பாருங்கள்.",
  "q1":"பலகையில்: {S} குருத்தணுக்கள் {n} சுற்றுகள் பகுப்படைகின்றன, ஒவ்வொரு முன்னோடியும் {d} முறை பகுப்படைகிறது. எத்தனை சிறப்பு செல்கள் உருவாகின்றன?",
  "s1a":"முன்னோடிகள் = {S} × {n} = {P}",
  "a1":"N = {N} சிறப்பு செல்கள், {S} குருத்தணுக்கள் எஞ்சியுள்ளன",
  "q2":"ஒரு முன்னோடி செல் {d} முறை பகுப்படைகிறது, அதன் மகள் செல்கள் எல்லாம் தொடர்ந்து பகுப்படைகின்றன. எத்தனை செல்கள் கிடைக்கும்?",
  "s2a":"ஒவ்வொரு பகுப்பும் செல்களின் எண்ணிக்கையை இரட்டிப்பாக்குகிறது: 1 → 2 → 4 → 8 …",
  "a2":"{m} செல்கள்",
  "q3":"ஒவ்வொரு சுற்றிலும் ஒரு குருத்தணு {d} முறை பகுப்படையும் ஒரு முன்னோடியைத் தருகிறது. {T} சிறப்பு செல்களுக்கு எத்தனை சுற்றுகள் தேவை?",
  "a3":"{R} சுற்றுகள்",
  "q4":"{N} புதிய இரத்த செல்களில் {p} % சிவப்பு இரத்த செல்கள். சிவப்பு இரத்த செல்கள் எத்தனை, மற்ற செல்கள் எத்தனை?",
  "a4":"{a} சிவப்பு இரத்த செல்கள், {b} மற்ற செல்கள்"
 },
 kn:{
   "sw.ex_marrow11":"ಮೂಳೆಯೊಳಗೆ ಮೂಳೆ ಮಜ್ಜೆಯಲ್ಲಿ ಹೊಸ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_marrow1N":"ಮೂಳೆಯೊಳಗೆ ಮೂಳೆ ಮಜ್ಜೆಯಲ್ಲಿ ಹೊಸ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_marrowN1":"ಮೂಳೆಯೊಳಗೆ ಮೂಳೆ ಮಜ್ಜೆಯಲ್ಲಿ ಹೊಸ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_marrowNN":"ಮೂಳೆಯೊಳಗೆ ಮೂಳೆ ಮಜ್ಜೆಯಲ್ಲಿ ಹೊಸ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_skin11":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ತರಚಿದ ನಂತರ ಚರ್ಮದ {S} ಕಾಂಡಕೋಶಗಳು ಹೊಸ ಚರ್ಮ ತಯಾರಿಸುತ್ತವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_skin1N":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ತರಚಿದ ನಂತರ ಚರ್ಮದ {S} ಕಾಂಡಕೋಶಗಳು ಹೊಸ ಚರ್ಮ ತಯಾರಿಸುತ್ತವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_skinN1":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ತರಚಿದ ನಂತರ ಚರ್ಮದ {S} ಕಾಂಡಕೋಶಗಳು ಹೊಸ ಚರ್ಮ ತಯಾರಿಸುತ್ತವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_skinNN":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ತರಚಿದ ನಂತರ ಚರ್ಮದ {S} ಕಾಂಡಕೋಶಗಳು ಹೊಸ ಚರ್ಮ ತಯಾರಿಸುತ್ತವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cutting11":"ನೀರಿನಲ್ಲಿಟ್ಟ ಸಸ್ಯದ ಕಡ್ಡಿಯ ಕತ್ತರಿಸಿದ ತುದಿಯ ಬಳಿ ಹೊಸ ಬೇರುಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cutting1N":"ನೀರಿನಲ್ಲಿಟ್ಟ ಸಸ್ಯದ ಕಡ್ಡಿಯ ಕತ್ತರಿಸಿದ ತುದಿಯ ಬಳಿ ಹೊಸ ಬೇರುಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cuttingN1":"ನೀರಿನಲ್ಲಿಟ್ಟ ಸಸ್ಯದ ಕಡ್ಡಿಯ ಕತ್ತರಿಸಿದ ತುದಿಯ ಬಳಿ ಹೊಸ ಬೇರುಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cuttingNN":"ನೀರಿನಲ್ಲಿಟ್ಟ ಸಸ್ಯದ ಕಡ್ಡಿಯ ಕತ್ತರಿಸಿದ ತುದಿಯ ಬಳಿ ಹೊಸ ಬೇರುಗಳನ್ನು ತಯಾರಿಸುವ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cord11":"ಮಗುವಿನ ಹೊಕ್ಕುಳಬಳ್ಳಿಯಿಂದ ಉಳಿಸಿದ ರಕ್ತದಲ್ಲಿ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸಬಲ್ಲ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cord1N":"ಮಗುವಿನ ಹೊಕ್ಕುಳಬಳ್ಳಿಯಿಂದ ಉಳಿಸಿದ ರಕ್ತದಲ್ಲಿ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸಬಲ್ಲ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cordN1":"ಮಗುವಿನ ಹೊಕ್ಕುಳಬಳ್ಳಿಯಿಂದ ಉಳಿಸಿದ ರಕ್ತದಲ್ಲಿ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸಬಲ್ಲ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.ex_cordNN":"ಮಗುವಿನ ಹೊಕ್ಕುಳಬಳ್ಳಿಯಿಂದ ಉಳಿಸಿದ ರಕ್ತದಲ್ಲಿ ರಕ್ತಕೋಶಗಳನ್ನು ತಯಾರಿಸಬಲ್ಲ {S} ಕಾಂಡಕೋಶಗಳಿವೆ. ಅವು {n} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತವೆ.","sw.idea":"<b>ಕಾಂಡಕೋಶ</b> ಎಂದರೆ ಆರಂಭಿಕ ಕೋಶ. ಪ್ರತಿ ಬಾರಿ ವಿಭಜನೆಯಾದಾಗ ಅದು ಒಂದು ಕಾಂಡಕೋಶ ಇಟ್ಟುಕೊಂಡು ಒಂದು <b>ಪೂರ್ವಜ ಕೋಶ</b> ತಯಾರಿಸುತ್ತದೆ (ಒಂದು ವಿಶೇಷ ಬಗೆಯಾಗುವ ದಾರಿಯಲ್ಲಿರುವ ಕೋಶ).","sw.kept1":"ತಯಾರಾದ ಪೂರ್ವಜ ಕೋಶಗಳು: {S} × {n} = <b>{P}</b>. {S} ಕಾಂಡಕೋಶಗಳು ಇನ್ನೂ ಅಲ್ಲೇ ಇವೆ, ಮುಂದಿನ ಬಾರಿಗೆ ಸಿದ್ಧವಾಗಿ.","sw.keptN":"ತಯಾರಾದ ಪೂರ್ವಜ ಕೋಶಗಳು: {S} × {n} = <b>{P}</b>. {S} ಕಾಂಡಕೋಶಗಳು ಇನ್ನೂ ಅಲ್ಲೇ ಇವೆ, ಮುಂದಿನ ಬಾರಿಗೆ ಸಿದ್ಧವಾಗಿ.","sw.d0":"ಇಲ್ಲಿ ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶ ಮತ್ತೆ ವಿಭಜನೆಯಾಗುವುದಿಲ್ಲ (0 ಹೆಚ್ಚುವರಿ ವಿಭಜನೆ), ಆದ್ದರಿಂದ ಅದು 1 ಕೋಶ ಮಾತ್ರ ಆಗುತ್ತದೆ: <b>{N}</b> ಹೊಸ ವಿಶೇಷ ಕೋಶಗಳು.","sw.d1":"ನಂತರ ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶ ಇನ್ನೂ {d} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ, ಪ್ರತಿ ಬಾರಿ ದ್ವಿಗುಣವಾಗುತ್ತಾ: {m} ಕೋಶಗಳು. {P} × {m} = <b>{N}</b> ಹೊಸ ವಿಶೇಷ ಕೋಶಗಳು.","sw.dN":"ನಂತರ ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶ ಇನ್ನೂ {d} ಬಾರಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ, ಪ್ರತಿ ಬಾರಿ ದ್ವಿಗುಣವಾಗುತ್ತಾ: 2 × 2 … ({d} ಬಾರಿ) = {m} ಕೋಶಗಳು. {P} × {m} = <b>{N}</b> ಹೊಸ ವಿಶೇಷ ಕೋಶಗಳು.","sw.docBlood":"ರಕ್ತದ ಕಾಯಿಲೆಗಳ ಚಿಕಿತ್ಸೆಗೆ ಕಾಂಡಕೋಶಗಳನ್ನು ಯಾವಾಗ ಬಳಸಬೇಕು ಎಂದು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.","sw.docSkin":"ತರಚಿದ ಜಾಗವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡು; ಅದು ಕೆಂಪಾದರೆ, ಊದಿದರೆ ಅಥವಾ ನೋವಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಪೂರ್ವಜ ಕೋಶದ ವಿಭಜನೆಗಳು d\" ಸ್ಲೈಡರ್ ಸರಿಸಿ, \"ತಯಾರಾದ ವಿಶಿಷ್ಟ ಕೋಶಗಳು\" ಸಂಖ್ಯೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಕಾಂಡಕೋಶಗಳು ಮತ್ತು ವಿಭೇದನ",
  "fsub":"S = ಕಾಂಡಕೋಶಗಳು, n = ವಿಭಜನೆಯ ಸುತ್ತುಗಳು, d = ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶದ ವಿಭಜನೆಗಳು, N = ಹೊಸ ವಿಶಿಷ್ಟ ಕೋಶಗಳು (S ಕಾಂಡಕೋಶಗಳು ಉಳಿಯುತ್ತವೆ)",
  "idea":"ಕಾಂಡಕೋಶ ವಿಭಜನೆಗೊಂಡು ಇನ್ನಷ್ಟು ಕಾಂಡಕೋಶಗಳನ್ನು (ಸ್ವಯಂ ನವೀಕರಣ) ಮತ್ತು ಕೆಂಪು ರಕ್ತಕಣ, ಚರ್ಮ ಕೋಶ, ಬೇರು ಕೋಶದಂತಹ ಬಗೆಗಳಾಗಿ ವಿಶಿಷ್ಟಗೊಳ್ಳುವ (ವಿಭೇದನಗೊಳ್ಳುವ) ಕೋಶಗಳನ್ನು ನೀಡುತ್ತದೆ. ಎಲ್ಲ ಕೋಶಗಳಲ್ಲಿ ಒಂದೇ ಡಿಎನ್‌ಎ ಇದೆ; ವಿಶಿಷ್ಟ ಕೋಶ ತನಗೆ ಬೇಕಾದ ಜೀನ್‌ಗಳನ್ನು ಮಾತ್ರ ಚಾಲನೆ ಮಾಡುತ್ತದೆ.",
  "p.S":"ಕಾಂಡಕೋಶಗಳು S","p.n":"ವಿಭಜನೆಯ ಸುತ್ತುಗಳು n","p.d":"ಪೂರ್ವಜ ಕೋಶದ ವಿಭಜನೆಗಳು d",
  "ex.marrow":"🦴 ಮೂಳೆ ಮಜ್ಜೆಯಲ್ಲಿ ರಕ್ತ ತಯಾರಿಕೆ","ex.skin":"🩹 ಆಟದ ಮೈದಾನದ ತರಚಿನ ನಂತರ ಹೊಸ ಚರ್ಮ","ex.cutting":"🌱 ಗಿಡದ ಕಡ್ಡಿಗೆ ಹೊಸ ಬೇರುಗಳು","ex.cord":"🏥 ಹೊಕ್ಕುಳಬಳ್ಳಿ ರಕ್ತ ಬ್ಯಾಂಕ್",
  "marrow.k1":"ಕೆಂಪು ರಕ್ತಕಣಗಳು","marrow.k2":"ಕಿರುತಟ್ಟೆಗಳು","marrow.k3":"ಬಿಳಿ ರಕ್ತಕಣಗಳು",
  "skin.k1":"ಹೊರ ಚರ್ಮದ ಕೋಶಗಳು","skin.k2":"ಕೂದಲ ಬುಡದ ಕೋಶಗಳು","skin.k3":"ವರ್ಣಕ ಕೋಶಗಳು",
  "cutting.k1":"ಬೇರು ಕೋಶಗಳು","cutting.k2":"ಬೇರುಗೂದಲು ಕೋಶಗಳು","cutting.k3":"ನೀರು ಸಾಗಿಸುವ ಕೋಶಗಳು",
  "v.P":"ತಯಾರಾದ ಪೂರ್ವಜ ಕೋಶಗಳು S × n","v.m":"ಒಂದು ಪೂರ್ವಜದಿಂದ ಕೋಶಗಳು","v.N":"ಹೊಸ ವಿಶಿಷ್ಟ ಕೋಶಗಳು N","v.keep":"ಉಳಿದ ಕಾಂಡಕೋಶಗಳು",
  "c.ex.marrow":"ಮೂಳೆಯ ಒಳಗೆ","c.ex.skin":"ಚರ್ಮದ ಪದರಗಳು","c.ex.cutting":"ನೀರಿನಲ್ಲಿ ಗಿಡದ ಕಡ್ಡಿ","c.ex.cord":"ಹೊಕ್ಕುಳಬಳ್ಳಿ ರಕ್ತದ ಚೀಲ",
  "c.stem":"ಕಾಂಡಕೋಶ","c.prog":"ಪೂರ್ವಜ ಕೋಶ","c.more":"ಪ್ರತಿಯೊಂದೂ × {x} ಇನ್ನೂ","c.none":"d = 0: ಹೆಚ್ಚುವರಿ ವಿಭಜನೆ ಇಲ್ಲ","c.round":"ಸುತ್ತು {k} / {n}","c.title":"ತಯಾರಾದ ವಿಶಿಷ್ಟ ಕೋಶಗಳು","c.keep":"ಉಳಿದ ಕಾಂಡಕೋಶಗಳು: {S}",
  "t1":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ {S} ಕಾಂಡಕೋಶಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಕಾಂಡಕೋಶ (ಉಳಿಯುತ್ತದೆ) ಮತ್ತು ಒಂದು ಪೂರ್ವಜ ಕೋಶವಾಗಿ ವಿಭಜನೆಗೊಳ್ಳುತ್ತದೆ. {n} ಸುತ್ತುಗಳ ನಂತರ {P} ಪೂರ್ವಜ ಕೋಶಗಳಿವೆ, {S} ಕಾಂಡಕೋಶಗಳು ಇನ್ನೂ ಇವೆ.",
  "t2":"ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶ ಇನ್ನೂ {d} ಬಾರಿ ವಿಭಜನೆಗೊಳ್ಳುತ್ತದೆ: 2^{d} = {m} ಕೋಶಗಳು, ಅವು ವಿಶಿಷ್ಟಗೊಳ್ಳುತ್ತವೆ. ಒಟ್ಟು N = {S} × {n} × {m} = {N} ಹೊಸ ಕೋಶಗಳು.",
  "t3.marrow":"ಮೂಳೆ ಮಜ್ಜೆಯ ಕಾಂಡಕೋಶಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 20 ಲಕ್ಷ ಹೊಸ ಕೆಂಪು ರಕ್ತಕಣಗಳನ್ನು, ಜೊತೆಗೆ ಬಿಳಿ ರಕ್ತಕಣಗಳು ಮತ್ತು ಕಿರುತಟ್ಟೆಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ. ಕೆಲವು ರಕ್ತ ರೋಗಗಳ ಚಿಕಿತ್ಸೆಗೆ ಮೂಳೆ ಮಜ್ಜೆ ಕಸಿ ಮಾಡಲಾಗುತ್ತದೆ.",
  "t3.skin":"ಚರ್ಮದ ಕೆಳಗಿನ ಪದರದ ಕಾಂಡಕೋಶಗಳು ನಿರಂತರವಾಗಿ ಹೊಸ ಕೋಶಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ; ಹೊರ ಪದರ ಸುಮಾರು ತಿಂಗಳಿಗೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ. ತರಚಿದ ನಂತರ ಅವು ಹೆಚ್ಚುವರಿ ಕೋಶಗಳಿಂದ ಖಾಲಿ ಜಾಗ ಮುಚ್ಚುತ್ತವೆ.",
  "t3.cutting":"ಅನೇಕ ಸಸ್ಯ ಕೋಶಗಳು ಇನ್ನೂ ಬೇರೆ ಬಗೆಯ ಕೋಶಗಳಾಗಬಲ್ಲವು. ಕಾಂಡದ ಕತ್ತರಿಸಿದ ತುದಿಯಲ್ಲಿ ಕೋಶಗಳು ವಿಭಜನೆಗೊಂಡು ಹೊಸ ಬೇರುಗಳು ಮೂಡುತ್ತವೆ; ಹೀಗೆ ತೋಟಗಾರರು ಕಡ್ಡಿಗಳಿಂದ ಹೊಸ ಗಿಡ ಬೆಳೆಸುತ್ತಾರೆ.",
  "t3.cord":"ಹೊಕ್ಕುಳಬಳ್ಳಿ ರಕ್ತದಲ್ಲಿ ರಕ್ತ ತಯಾರಿಸುವ ಕಾಂಡಕೋಶಗಳು ಹೇರಳವಾಗಿವೆ. ಪೋಷಕರ ಒಪ್ಪಿಗೆಯಿಂದ ಅದನ್ನು ಹೊಕ್ಕುಳಬಳ್ಳಿ ರಕ್ತ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಇಡಬಹುದು; ಕೆಲವು ರಕ್ತ ತೊಂದರೆಗಳಿಗೆ ಅದು ನೆರವಾಗಬಹುದೇ ಎಂದು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "t4":"ಕೇಳಿ: ಕಾಂಡಕೋಶ ಒಂದು ಮರಿ ಕೋಶವನ್ನು ಕಾಂಡಕೋಶವಾಗಿಯೇ ಏಕೆ ಉಳಿಸಿಕೊಳ್ಳಬೇಕು? d = 0, ನಂತರ d = 10 ಇಟ್ಟು, ಕೆಲವು ವಿಭಜನೆಗಳು ಕೋಶಗಳನ್ನು ಹೇಗೆ ಹೆಚ್ಚಿಸುತ್ತವೆ ಎಂದು ನೋಡಿ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: {S} ಕಾಂಡಕೋಶಗಳು {n} ಸುತ್ತು ವಿಭಜನೆಗೊಳ್ಳುತ್ತವೆ, ಪ್ರತಿ ಪೂರ್ವಜ ಕೋಶ {d} ಬಾರಿ ವಿಭಜನೆಗೊಳ್ಳುತ್ತದೆ. ಎಷ್ಟು ವಿಶಿಷ್ಟ ಕೋಶಗಳು ತಯಾರಾಗುತ್ತವೆ?",
  "s1a":"ಪೂರ್ವಜ ಕೋಶಗಳು = {S} × {n} = {P}",
  "a1":"N = {N} ವಿಶಿಷ್ಟ ಕೋಶಗಳು, {S} ಕಾಂಡಕೋಶಗಳು ಉಳಿಯುತ್ತವೆ",
  "q2":"ಒಂದು ಪೂರ್ವಜ ಕೋಶ {d} ಬಾರಿ ವಿಭಜನೆಗೊಳ್ಳುತ್ತದೆ, ಅದರ ಎಲ್ಲ ಮರಿ ಕೋಶಗಳೂ ವಿಭಜನೆ ಮುಂದುವರಿಸುತ್ತವೆ. ಎಷ್ಟು ಕೋಶಗಳು ಸಿಗುತ್ತವೆ?",
  "s2a":"ಪ್ರತಿ ವಿಭಜನೆ ಕೋಶಗಳ ಸಂಖ್ಯೆಯನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ: 1 → 2 → 4 → 8 …",
  "a2":"{m} ಕೋಶಗಳು",
  "q3":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಒಂದು ಕಾಂಡಕೋಶ {d} ಬಾರಿ ವಿಭಜನೆಗೊಳ್ಳುವ ಒಂದು ಪೂರ್ವಜ ಕೋಶ ನೀಡುತ್ತದೆ. {T} ವಿಶಿಷ್ಟ ಕೋಶಗಳಿಗೆ ಎಷ್ಟು ಸುತ್ತು ಬೇಕು?",
  "a3":"{R} ಸುತ್ತುಗಳು",
  "q4":"{N} ಹೊಸ ರಕ್ತಕಣಗಳಲ್ಲಿ {p} % ಕೆಂಪು ರಕ್ತಕಣಗಳು. ಕೆಂಪು ರಕ್ತಕಣಗಳು ಎಷ್ಟು, ಇತರ ಕೋಶಗಳು ಎಷ್ಟು?",
  "a4":"{a} ಕೆಂಪು ರಕ್ತಕಣಗಳು, {b} ಇತರ ಕೋಶಗಳು"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, sc = route-boost words (stem-cell words beat the mitosis topic's
// healing / cell-division words); stemw / roundw / timesw = after a number: stem cells → S, rounds → n, times / divisions → d
kw:{
  en:{law:["stem cell","differentiation","differentiate","specialised cell","specialized cell","progenitor","self-renew","pluripotent"],
    ex:{marrow:["bone marrow","marrow"],skin:["new skin","skin layer","playground scrape","skin stem"],cutting:["plant cutting","cuttings","new roots","rooting"],cord:["umbilical","cord blood"]},
    param:{S:["stem"],n:["rounds"]},
    sc:["stem cell","differentiat","progenitor","pluripotent","totipotent","multipotent","specialised cell","specialized cell","cord blood","bone marrow"],
    stemw:["stem cell"],roundw:["round"],timesw:["times","more times","division","divisions"]},
  es:{law:["células madre","célula madre","diferenciación","diferencian","progenitora","especializada"],
    ex:{marrow:["médula ósea","médula"],skin:["piel nueva","raspón"],cutting:["esqueje","raíces nuevas","echa raíces"],cord:["cordón umbilical","sangre de cordón"]},
    param:{S:["células madre"],n:["rondas"]},
    sc:["célula madre","células madre","diferenciación","progenitora","sangre de cordón","médula ósea"],
    stemw:["células madre","célula madre"],roundw:["ronda"],timesw:["veces","divisiones"]},
  hi:{law:["स्टेम कोशिका","स्टेम कोशिकाएँ","विभेदन","पूर्वज कोशिका","विशिष्ट कोशिका"],
    ex:{marrow:["अस्थि मज्जा","मज्जा"],skin:["नई त्वचा","खरोंच"],cutting:["कलम","नई जड़"],cord:["गर्भनाल"]},
    param:{S:["स्टेम"],n:["चक्र"]},
    sc:["स्टेम कोशिका","स्टेम कोशिकाएँ","विभेदन","पूर्वज कोशिका","गर्भनाल रक्त","अस्थि मज्जा"],
    stemw:["स्टेम कोशिका","स्टेम"],roundw:["चक्र"],timesw:["बार"]},
  te:{law:["మూల కణ","స్టెమ్ సెల్","విభేదనం","పూర్వగామి కణ","ప్రత్యేక కణ"],
    ex:{marrow:["ఎముక మజ్జ","మజ్జ"],skin:["కొత్త చర్మం","గీసుకు"],cutting:["కొమ్మ ముక్క","మొక్క కొమ్మ","కొత్త వేర్లు"],cord:["బొడ్డు తాడు"]},
    param:{S:["మూల కణాలు"],n:["రౌండ్"]},
    sc:["మూల కణ","స్టెమ్ సెల్","విభేదన","పూర్వగామి","బొడ్డు తాడు రక్త","ఎముక మజ్జ"],
    stemw:["మూల కణ"],roundw:["రౌండ్"],timesw:["సార్లు"]},
  ta:{law:["குருத்தணு","வேறுபாடடை","முன்னோடி செல்","சிறப்பு செல்"],
    ex:{marrow:["எலும்பு மஜ்ஜை","மஜ்ஜை"],skin:["புதிய தோல்","தோல் புதிதாக","சிராய்ப்பு"],cutting:["தண்டுத் துண்டு","புதிய வேர்"],cord:["தொப்புள்கொடி"]},
    param:{S:["குருத்தணு"],n:["சுற்று"]},
    sc:["குருத்தணு","வேறுபாடடை","முன்னோடி செல்","தொப்புள்கொடி இரத்த","எலும்பு மஜ்ஜை"],
    stemw:["குருத்தணு"],roundw:["சுற்று"],timesw:["முறை"]},
  kn:{law:["ಕಾಂಡಕೋಶ","ಕಾಂಡ ಕೋಶ","ವಿಭೇದನ","ಪೂರ್ವಜ ಕೋಶ","ವಿಶಿಷ್ಟ ಕೋಶ"],
    ex:{marrow:["ಮೂಳೆ ಮಜ್ಜೆ","ಮಜ್ಜೆ"],skin:["ಹೊಸ ಚರ್ಮ","ತರಚು"],cutting:["ಗಿಡದ ಕಡ್ಡಿ","ಹೊಸ ಬೇರು"],cord:["ಹೊಕ್ಕುಳಬಳ್ಳಿ"]},
    param:{S:["ಕಾಂಡಕೋಶ"],n:["ಸುತ್ತು"]},
    sc:["ಕಾಂಡಕೋಶ","ಕಾಂಡ ಕೋಶ","ವಿಭೇದನ","ಪೂರ್ವಜ ಕೋಶ","ಹೊಕ್ಕುಳಬಳ್ಳಿ ರಕ್ತ","ಮೂಳೆ ಮಜ್ಜೆ"],
    stemw:["ಕಾಂಡಕೋಶ","ಕಾಂಡ ಕೋಶ"],roundw:["ಸುತ್ತು"],timesw:["ಬಾರಿ"]}
}
});
function sup(n){ const S={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}; return String(n).split('').map(d=>S[d]||d).join(''); }
})(window.TB);
