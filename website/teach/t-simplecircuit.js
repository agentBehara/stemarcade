// Simple Electric Circuits: Cell, Bulb, Switch, Conductors — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after editing.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='simplecircuit', tx=TB.tr(ID);
// what closes the gap in the circuit: a copper wire, or a material under test (metal ones conduct)
const MATS=['🔗','🔩','🪙','📎','🪵','🎈','🧵'], COND={'🔗':1,'🔩':1,'🪙':1,'📎':1}, MK={'🔗':'wire','🔩':'nail','🪙':'coin','📎':'clip','🪵':'wood','🎈':'rubber','🧵':'thread'};
const VIEWS=['🖼️','⎓'], RB=5;   // picture or circuit-diagram symbols; torch-bulb resistance (Ω)
TB.topic({
id:ID, subj:'phy', ord:8.95, short:"🔋 → 💡",
hint:[],
route:[{kw:'scb', s:12}],   // switch / bulb / conductor / circuit-symbol words beat series-parallel circuits and Ohm's law
formula:'🔋 + ⎯ 💡 ⎯ 🔘 = ✓',
params:{ n:{l:'p.n',u:'',min:1,max:4,step:1}, sw:{l:'p.sw',choice:['✓','✗']}, mat:{l:'p.mat',choice:MATS}, view:{l:'p.view',choice:VIEWS} },
examples:[
  {id:'torch',set:{n:2,sw:'✓',mat:'🔗',view:'🖼️'},src:'cell'},
  {id:'tester',set:{n:1,sw:'✓',mat:'🔩',view:'🖼️'},src:'cell'},
  {id:'diagram',set:{n:2,sw:'✗',mat:'🔗',view:'⎓'},src:'cell'},
  {id:'solar',set:{n:4,sw:'✓',mat:'🔗',view:'🖼️'},src:'solar'},
  {id:'room',set:{n:2,sw:'✗',mat:'🔗',view:'🖼️'},src:'cell'}
],
calc(p){ const n=clamp(Math.round(+p.n||1),1,4), closed=p.sw!=='✗', cond=!!COND[p.mat], on=closed&&cond, V=1.5*n; return {n,closed,cond,on,V,I:on?V/RB:0,P:on?V*V/RB:0}; },
vals(p,r,ex){ const sol=ex.src==='solar', V=sol?0.5*r.n:r.V, I=r.on?V/RB:0;
  return [[tx(sol?'v.panels':'v.cells'),String(r.n)],[tx('v.V'),fmt(V)+' V'],[tx('v.sw'),tx(r.closed?'w.closed':'w.open')],[tx('v.gap'),tx('m.'+MK[p.mat])+' · '+tx(r.cond?'w.cond':'w.ins')],[tx('v.bulb'),tx(r.on?'w.on':'w.off')],[tx('v.I'),fmt(I,2)+' A']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const sol=ex.src==='solar', V=fmt(sol?0.5*r.n:r.V), m=tx('m.'+MK[p.mat]), out=[], S=(k,v)=>tx('sw.'+k,v), v={n:r.n,V,m};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex.id==='torch'||ex.id==='solar') out.push(S(ex.id+(r.n>1?'N':'1'),v));
  else if(['tester','diagram','room'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S(sol?'volSolar':'volCell',v));
  out.push(S(!r.closed?'open':!r.cond?'insul':'cond',v));
  out.push(S('try'));
  out.push(S('safety'));
  return out; },
talk(p,r,ex){ const sol=ex.src==='solar', o={n:r.n,V:fmt(sol?0.5*r.n:r.V),m:tx('m.'+MK[p.mat])};
  return [tx(r.on?'t1on':r.closed?'t1ins':'t1open',o),tx('t2'),tx('t3'),tx('t4.'+ex.id,o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, sym=p.view==='⎓', sol=ex.src==='solar', ink=THEME.ink, L=150, R=620, T=120, B=420, glow=r.on?clamp(0.35+0.65*(sol?0.5*r.n:r.V)/6,0.3,1):0;
  sky(c,W,H);
  if(ex.id==='room'){ c.fillStyle='rgba(255,224,178,0.15)'; c.fillRect(0,0,W,H); }
  if(sol){ c.fillStyle='#fdd835'; c.beginPath(); c.arc(860,70,40,0,7); c.fill(); c.strokeStyle='rgba(253,216,53,0.6)'; c.lineWidth=3; for(let k=0;k<5;k++){ const ph=((done?0.5:t*0.6)+k/5)%1; c.beginPath(); c.moveTo(820-60*ph-k*12,100+70*ph); c.lineTo(800-60*ph-k*12,116+70*ph); c.stroke(); } }
  // wires: a loop
  c.strokeStyle=sym?ink:'#c62828'; c.lineWidth=sym?3:6; c.lineJoin='round';
  c.beginPath(); if(sym){ const yl=195+(r.n-1)*44+18; c.moveTo(L,B); c.lineTo(L,yl); for(let k=r.n-1;k>0;k--){ c.moveTo(L,195+k*44); c.lineTo(L,195+(k-1)*44+18); } c.moveTo(L,195); c.lineTo(L,T); } else { c.moveTo(L,B); c.lineTo(L,T); } c.lineTo(R,T); c.lineTo(R,250); c.moveTo(R,330); c.lineTo(R,B); c.lineTo(450,B); c.moveTo(330,B); c.lineTo(L,B); c.stroke();
  // the source (left side)
  if(sym){ for(let k=0;k<r.n;k++){ const y=195+k*44; c.fillStyle=ink; c.fillRect(L-26,y,52,4); c.fillRect(L-14,y+14,28,4); } label(c,'+',L+44,192,THEME.force,14); label(c,'−',L+44,195+r.n*44-24,THEME.vel,14); }
  else if(sol){ c.fillStyle='#1a237e'; c.save(); c.translate(L,270); c.rotate(-0.25); rr(c,-50,-70,100,140,6); c.fill(); c.strokeStyle='#90caf9'; c.lineWidth=1.5; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-50+k*25,-70); c.lineTo(-50+k*25,70); c.stroke(); } for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-50,-70+k*35); c.lineTo(50,-70+k*35); c.stroke(); } c.restore(); }
  else for(let k=0;k<r.n;k++){ const y=180+k*46; c.fillStyle='#37474f'; rr(c,L-22,y,44,42,6); c.fill(); c.fillStyle='#ffca28'; c.fillRect(L-22,y,44,10); c.fillStyle='#90a4ae'; c.fillRect(L-6,y-5,12,5); }
  label(c,fmt(sol?0.5*r.n:r.V)+' V',L-90,270,THEME.gold,17);
  // the bulb (top)
  const bx=385, by=T;
  if(sym){ if(glow){ c.fillStyle='rgba(255,224,130,'+glow*0.6+')'; c.beginPath(); c.arc(bx,by,40,0,7); c.fill(); } c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.arc(bx,by,22,0,7); c.stroke(); c.beginPath(); c.moveTo(bx-15,by-15); c.lineTo(bx+15,by+15); c.moveTo(bx+15,by-15); c.lineTo(bx-15,by+15); c.stroke(); }
  else { if(glow){ const fl=done?1:0.92+0.08*Math.sin(t*20); const g=c.createRadialGradient(bx,by-20,4,bx,by-20,110*glow*fl); g.addColorStop(0,'rgba(255,245,180,0.95)'); g.addColorStop(1,'rgba(255,224,130,0)'); c.fillStyle=g; c.beginPath(); c.arc(bx,by-20,120,0,7); c.fill(); }
    c.fillStyle=glow?'#fff59d':'rgba(220,230,240,0.85)'; c.beginPath(); c.arc(bx,by-30,30,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); c.fillStyle='#9e9e9e'; c.fillRect(bx-14,by-4,28,16);
    c.strokeStyle=glow?'#ff6f00':'#6d4c41'; c.lineWidth=2; c.beginPath(); c.moveTo(bx-8,by-4); c.lineTo(bx-6,by-34); c.lineTo(bx+6,by-34); c.lineTo(bx+8,by-4); c.stroke(); }
  label(c,tx(r.on?'w.on':'w.off'),bx,by-82,r.on?THEME.gold:THEME.muted,15);
  // the switch (right side)
  const sy=250, open=!r.closed, ang=open?(done?0.7:0.7):0;
  c.fillStyle=ink; c.beginPath(); c.arc(R,sy,5,0,7); c.arc(R,sy+80,5,0,7); c.fill();
  c.strokeStyle=sym?ink:'#455a64'; c.lineWidth=sym?3:7; c.beginPath(); c.moveTo(R,sy+80); c.lineTo(R+80*Math.sin(-ang)*(-1)*0.7,sy+80-80*Math.cos(ang)); c.stroke();
  label(c,tx(r.closed?'w.closed':'w.open'),R+40,sy+40,r.closed?THEME.good:THEME.fric,14,'left');
  // the gap (bottom): wire or material under test
  if(sym&&p.mat==='🔗'){ c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(330,B); c.lineTo(450,B); c.stroke(); }
  else { c.fillStyle='#90a4ae'; c.beginPath(); c.arc(335,B,6,0,7); c.arc(445,B,6,0,7); c.fill();
    if(p.mat==='🔗'){ c.strokeStyle='#c62828'; c.lineWidth=6; c.beginPath(); c.moveTo(335,B); c.lineTo(445,B); c.stroke(); }
    else { c.save(); c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(p.mat,390,B); c.restore(); label(c,tx(r.cond?'w.cond':'w.ins'),390,B+46,r.cond?THEME.good:THEME.force,14); } }
  // moving charges when the bulb is on (from + round to −)
  if(r.on&&!done){ const pts=[[L,170],[L,T],[R,T],[R,B],[L,B]]; let tot=0; const seg=[]; for(let i=0;i<pts.length-1;i++){ const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); seg.push(l); tot+=l; }
    c.fillStyle=THEME.vel; for(let k=0;k<16;k++){ let s=((t*120+k*tot/16)%tot); for(let i=0;i<seg.length;i++){ if(s<=seg[i]){ const a=pts[i], b=pts[i+1], q=s/seg[i]; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,4,0,7); c.fill(); break; } s-=seg[i]; } } }
  // symbol key (right panel)
  c.fillStyle=THEME.panel; rr(c,700,170,240,250,12); c.fill(); label(c,tx('c.key'),820,192,ink,13);
  const key=[[tx('c.cell'),'cell'],[tx('c.lamp'),'lamp'],[tx('c.swo'),'swo'],[tx('c.swc'),'swc'],[tx('c.wire'),'wire']];
  key.forEach(([nm,k],j)=>{ const y=228+j*40, x=740; c.strokeStyle=ink; c.fillStyle=ink; c.lineWidth=2.5; c.beginPath();
    if(k==='cell'){ c.moveTo(x-22,y); c.lineTo(x-4,y); c.moveTo(x+4,y); c.lineTo(x+22,y); c.stroke(); c.fillRect(x-4,y-12,3,24); c.fillRect(x+3,y-6,3,12); }
    else if(k==='lamp'){ c.moveTo(x-22,y); c.lineTo(x-10,y); c.moveTo(x+10,y); c.lineTo(x+22,y); c.stroke(); c.beginPath(); c.arc(x,y,10,0,7); c.stroke(); c.beginPath(); c.moveTo(x-7,y-7); c.lineTo(x+7,y+7); c.moveTo(x+7,y-7); c.lineTo(x-7,y+7); c.stroke(); }
    else if(k==='swo'){ c.moveTo(x-22,y); c.lineTo(x-8,y); c.lineTo(x+8,y-10); c.moveTo(x+10,y); c.lineTo(x+22,y); c.stroke(); }
    else if(k==='swc'){ c.moveTo(x-22,y); c.lineTo(x+22,y); c.stroke(); c.beginPath(); c.arc(x-8,y,3,0,7); c.arc(x+10,y,3,0,7); c.fill(); }
    else { c.moveTo(x-22,y); c.lineTo(x+22,y); c.stroke(); }
    c.save(); c.font='700 13px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(nm,x+34,y,160); c.restore(); });
  if(!r.on){ const bx2=r.closed?390:R+20, by2=r.closed?B:sy+40, ph=done?0.5:(t%1.5)/1.5; c.strokeStyle=THEME.fric; c.globalAlpha=1-ph; c.lineWidth=3; c.beginPath(); c.arc(bx2,by2,30+30*ph,0,7); c.stroke(); c.globalAlpha=1; label(c,tx('c.break'),bx2,by2+(r.closed?74:-74),THEME.fric,13); }
  readout(c,[tx('c.path')+': '+tx(r.on?'w.yes':'w.no'),(sol?'0.5 V × ':'1.5 V × ')+r.n+' = '+fmt(sol?0.5*r.n:r.V)+' V'],14,12);
},
problems(p,r,ex){
  const sol=ex.src==='solar';
  const cur={from:true,q:tx('q1',{n:r.n,s:tx(r.closed?'w.closed':'w.open'),m:tx('m.'+MK[p.mat]),u:sol?'0.5':'1.5'}),steps:[tx(r.closed?'s1c':'s1o'),tx(r.cond?'s1k':'s1i',{m:tx('m.'+MK[p.mat])}),`V = ${sol?'0.5':'1.5'} × ${r.n} = ${fmt(sol?0.5*r.n:r.V)} V`],ans:tx(r.on?'a1on':'a1off',{V:fmt(sol?0.5*r.n:r.V)})};
  const k2=pick(['wire','nail','coin','clip','wood','rubber','thread','eraser','spoon','glass']), c2=['wire','nail','coin','clip','spoon'].includes(k2);
  const q2={q:tx('q2',{x:tx('m.'+k2)}),steps:[tx('s2a'),tx(c2?'s2c':'s2i')],ans:tx(c2?'w.cond':'w.ins')};
  const V3=pick([3,4.5,6,9]);
  const q3={q:tx('q3',{V:fmt(V3)}),steps:[tx('s3a'),`${fmt(V3)} ÷ 1.5 = ${fmt(V3/1.5)}`],ans:tx('a3',{n:fmt(V3/1.5)})};
  const f4=pick([1,2,3,4]);
  const q4={q:tx('q4',{f:tx('f'+f4)}),steps:[tx('s4a'),tx('s4'+f4)],ans:tx('a4'+f4)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{}, m=q.match(/(\d)\s*(cells?|batter|pilas?|bater|सेल|बैटरी|ఘటా|బ్యాటరీ|మిన్కల|மின்கல|பேட்டரி|ಕೋಶ|ಬ್ಯಾಟರಿ|panel|paneles|पैनल|ప్యానెల్|பேனல்|ಪ್ಯಾನಲ್)/);
  if(m){ setP('n',+m[1]); nums.filter(n=>n.v===+m[1]).forEach(n=>n.kind='used'); }
  if(x.has(q,K.open||[])) setP('sw','✗',tx('w.open')); else if(x.has(q,K.closed||[])) setP('sw','✓',tx('w.closed'));
  const mk=Object.keys(MK).find(e=>e!=='🔗'&&x.has(q,K['m'+MK[e]]||[])); if(mk) setP('mat',mk,tx('m.'+MK[mk]));
  if(x.has(q,K.symb||[])) setP('view','⎓',tx('c.key'));
},
tests:[
  ["en","torch with 2 cells, switch closed: the bulb glows","torch",{"n":2,"sw":"✓"}],
  ["en","conductor or insulator? test an iron nail with a cell and bulb tester","tester",{"mat":"🔩"}],
  ["en","circuit diagram symbols: 2 cells, open switch and a bulb","diagram",{"n":2,"sw":"✗","view":"⎓"}],
  ["en","solar cell garden light with 4 solar panels","solar",{"n":4}],
  ["en","room light with the switch open: open circuit","room",{"sw":"✗"}],
  ["es","¿conductor o aislante? probar una goma con el probador de pila y bombilla","tester",{"mat":"🎈"}],
  ["es","linterna con 2 pilas e interruptor cerrado","torch",{"n":2,"sw":"✓"}],
  ["hi","चालक या विद्युतरोधी? सेल और बल्ब वाले परीक्षित्र से लकड़ी की जाँच","tester",{"mat":"🪵"}],
  ["hi","टॉर्च में 2 सेल, स्विच बंद: बल्ब जलता है","torch",{"n":2,"sw":"✓"}],
  ["te","వాహకమా బంధకమా? ఘటం, బల్బు పరీక్షకంతో నాణెం పరీక్ష","tester",{"mat":"🪙"}],
  ["te","విద్యుత్ వలయ పటం గుర్తులు: 2 ఘటాలు, తెరచిన స్విచ్","diagram",{"n":2,"sw":"✗","view":"⎓"}],
  ["ta","கடத்தியா காப்பானா? மின்கலம், விளக்கு சோதிப்பான் மூலம் நூலைச் சோதித்தல்","tester",{"mat":"🧵"}],
  ["ta","4 சூரிய மின்கலப் பேனல் கொண்ட தோட்ட விளக்கு","solar",{"n":4}],
  ["kn","ವಾಹಕವೇ ನಿರೋಧಕವೇ? ಕೋಶ ಮತ್ತು ಬಲ್ಬ್ ಪರೀಕ್ಷಕದಿಂದ ಕ್ಲಿಪ್ ಪರೀಕ್ಷೆ","tester",{"mat":"📎"}],
  ["kn","ಕೋಣೆಯ ದೀಪ, ಸ್ವಿಚ್ ತೆರೆದಿದೆ: ತೆರೆದ ಮಂಡಲ","room",{"sw":"✗"}]
],
i18n:{
 en:{
  "sw.torch1":"A torch has {n} cell (small batteries), a switch and a bulb, joined by wires.","sw.torchN":"A torch has {n} cells (small batteries), a switch and a bulb, joined by wires.","sw.tester":"A tester is a cell, a bulb and two loose wire ends. We touch the ends to the {m} to test it.","sw.diagram":"This is a circuit drawn with symbols: cells, a switch, a bulb and wires.","sw.solar1":"A garden light uses {n} solar cell: they turn sunlight into electricity.","sw.solarN":"A garden light uses {n} solar cells: they turn sunlight into electricity.","sw.room":"A room light has its own switch on the wall. Here a cell stands in for the mains, so it is safe to try.","sw.idea":"A bulb glows only when there is a <b>complete path</b>: a loop from the cell, through the bulb, and back. A break anywhere stops the electricity.","sw.volSolar":"Each solar cell gives 0.5 V (volts: how hard the cells push the electricity): {n} × 0.5 = <b>{V} V</b>.","sw.volCell":"Each cell gives 1.5 V (volts: how hard the cell pushes the electricity): {n} × 1.5 = <b>{V} V</b>.","sw.open":"The switch is <b>open</b>, so the path is broken: the bulb stays dark.","sw.insul":"The switch is closed, but the {m} is an <b>insulator</b> (it does not let electricity through), so the bulb stays dark.","sw.cond":"The switch is closed and the {m} is a <b>conductor</b> (it lets electricity through), so the path is complete and the bulb glows.","sw.try":"Try it: flip the switch or change what fills the gap, and watch the bulb label change.","sw.safety":"Safety: try circuits only with cells. Never touch sockets or mains wires.",
  "name":"Simple Electric Circuits: Cell, Bulb, Switch",
  "fsub":"🔋 cell · 💡 bulb · 🔘 switch · ⎯ wire: a closed path lets current flow","c.break":"the path is broken here",
  "idea":"A bulb glows only when there is a complete, closed path from one terminal of the cell, through the bulb, and back to the other terminal. A switch opens or closes the path; conductors let current through, insulators do not.",
  "p.n":"number of cells","p.sw":"switch closed ✓ / open ✗","p.mat":"what fills the gap","p.view":"picture 🖼️ / symbols ⎓",
  "ex.torch":"🔦 Torch: cells, switch, bulb","ex.tester":"🔩 Conductor or insulator? A tester","ex.diagram":"⎓ Circuit diagram symbols","ex.solar":"☀️ Solar garden light","ex.room":"💡 Room light and its switch",
  "v.cells":"cells (1.5 V each)","v.panels":"solar cells (0.5 V each)","v.V":"voltage","v.sw":"switch","v.gap":"in the gap","v.bulb":"bulb","v.I":"current",
  "w.closed":"closed","w.open":"open","w.cond":"conductor","w.ins":"insulator","w.on":"glows","w.off":"does not glow","w.yes":"complete","w.no":"broken",
  "m.wire":"copper wire","m.nail":"iron nail","m.coin":"steel coin","m.clip":"paper clip","m.wood":"wooden stick","m.rubber":"rubber balloon","m.thread":"cotton thread","m.eraser":"rubber eraser","m.spoon":"steel spoon","m.glass":"glass",
  "t1on":"{n} cell(s) give {V} V. The switch is closed and the {m} is a conductor, so the path is complete and the bulb glows.",
  "t1open":"The switch is open, so the path is broken (an open circuit) and no current flows: the bulb stays dark.",
  "t1ins":"The switch is closed, but the {m} is an insulator: no current can pass, so the bulb stays dark.",
  "t2":"Current flows only around a closed circuit: from the + terminal, through the bulb's filament, back to the − terminal. A loose wire, a broken filament or an open switch stops it.",
  "t3":"Conductors: metals such as copper, iron, aluminium, and graphite (pencil lead). Insulators: plastic, rubber, wood, glass, cotton. Wires are copper inside and plastic outside so we can hold them safely.",
  "t4.torch":"A torch has two cells joined + to −, a switch and a small bulb. If one cell is put in the wrong way round, the bulb does not glow.",
  "t4.tester":"A tester is a cell, a bulb and two free wire ends. Touch the ends to an object: if the bulb glows, the object is a conductor.",
  "t4.diagram":"Circuit diagrams use symbols: a cell is a long line (+) and a short line (−); a bulb is a circle with a cross; a switch is a gap that a lever closes.",
  "t4.solar":"A solar cell turns sunlight into electricity, a renewable source. Each small cell gives about 0.5 V; panels join many cells. Here {n} cells give {V} V.",
  "t4.room":"Every lamp and fan at home has its own switch, so each can be turned on and off by itself.",
  "t5":"Safety: do experiments only with cells. Never touch sockets or mains wires: mains electricity can kill. Wiring at home is done only by a licensed electrician.",
  "q1":"On the board: {n} cell(s) of {u} V, the switch is {s} and a {m} fills the gap. Does the bulb glow? What voltage do the cells give?",
  "s1c":"The switch is closed","s1o":"The switch is open: the path is broken","s1k":"The {m} is a conductor","s1i":"The {m} is an insulator: no current","a1on":"Yes, it glows ({V} V)","a1off":"No, it does not glow",
  "q2":"Is a {x} a conductor or an insulator?","s2a":"Metals conduct; plastic, rubber, wood, glass and cotton do not.","s2c":"It is made of metal","s2i":"It is not a metal",
  "q3":"How many 1.5 V cells must be joined + to − to make {V} V?","s3a":"cells = total voltage ÷ 1.5","a3":"{n} cells",
  "q4":"A torch does not glow: {f}. Why?","s4a":"A bulb glows only in a complete circuit with a working cell.",
  "f1":"the bulb's filament is broken","f2":"its two cells are put in facing the same terminals (+ to +)","f3":"the cells are very old","f4":"the switch is left open",
  "s41":"A broken filament breaks the path","s42":"The two cells push against each other","s43":"Used-up cells give almost no voltage","s44":"An open switch breaks the path",
  "a41":"Change the bulb","a42":"Turn one cell so + meets −","a43":"Put in new cells","a44":"Close the switch",
  "c.key":"circuit symbols","c.cell":"cell","c.lamp":"bulb","c.swo":"switch open","c.swc":"switch closed","c.wire":"wire","c.path":"path"
 },
 es:{
  "sw.torch1":"Una linterna tiene {n} pila (batería pequeña), un interruptor y una bombilla, unidos por cables.","sw.torchN":"Una linterna tiene {n} pilas (baterías pequeñas), un interruptor y una bombilla, unidos por cables.","sw.tester":"Un comprobador es una pila, una bombilla y dos puntas de cable sueltas. Tocamos con las puntas el material ({m}) para probarlo.","sw.diagram":"Este es un circuito dibujado con símbolos: pilas, un interruptor, una bombilla y cables.","sw.solar1":"Una luz de jardín usa {n} célula solar: convierte la luz del Sol en electricidad.","sw.solarN":"Una luz de jardín usa {n} células solares: convierten la luz del Sol en electricidad.","sw.room":"La luz de una habitación tiene su propio interruptor en la pared. Aquí una pila sustituye a la red eléctrica, así que es seguro probar.","sw.idea":"Una bombilla solo se enciende cuando hay un <b>camino completo</b>: un circuito cerrado desde la pila, por la bombilla, y de vuelta. Un corte en cualquier punto detiene la electricidad.","sw.volSolar":"Cada célula solar da 0,5 V (voltios: cuánto empujan las células la electricidad): {n} × 0,5 = <b>{V} V</b>.","sw.volCell":"Cada pila da 1,5 V (voltios: cuánto empuja la pila la electricidad): {n} × 1,5 = <b>{V} V</b>.","sw.open":"El interruptor está <b>abierto</b>, así que el camino está cortado: la bombilla sigue apagada.","sw.insul":"El interruptor está cerrado, pero el material ({m}) es <b>aislante</b> (no deja pasar la electricidad), así que la bombilla sigue apagada.","sw.cond":"El interruptor está cerrado y el material ({m}) es <b>conductor</b> (deja pasar la electricidad), así que el camino está completo y la bombilla se enciende.","sw.try":"Pruébalo: cambia el interruptor o lo que hay en el hueco y mira cómo cambia la etiqueta de la bombilla.","sw.safety":"Seguridad: prueba circuitos solo con pilas. Nunca toques enchufes ni cables de la red eléctrica.",
  "name":"Circuitos eléctricos simples: pila, bombilla, interruptor",
  "fsub":"🔋 pila · 💡 bombilla · 🔘 interruptor · ⎯ cable: un camino cerrado deja pasar la corriente","c.break":"aquí se corta el camino",
  "idea":"Una bombilla solo se enciende si hay un camino completo y cerrado desde un borne de la pila, a través de la bombilla, hasta el otro borne. Un interruptor abre o cierra el camino; los conductores dejan pasar la corriente, los aislantes no.",
  "p.n":"número de pilas","p.sw":"interruptor cerrado ✓ / abierto ✗","p.mat":"qué hay en el hueco","p.view":"dibujo 🖼️ / símbolos ⎓",
  "ex.torch":"🔦 Linterna: pilas, interruptor, bombilla","ex.tester":"🔩 ¿Conductor o aislante? Un probador","ex.diagram":"⎓ Símbolos de circuitos","ex.solar":"☀️ Luz solar de jardín","ex.room":"💡 La luz del cuarto y su interruptor",
  "v.cells":"pilas (1.5 V cada una)","v.panels":"celdas solares (0.5 V cada una)","v.V":"voltaje","v.sw":"interruptor","v.gap":"en el hueco","v.bulb":"bombilla","v.I":"corriente",
  "w.closed":"cerrado","w.open":"abierto","w.cond":"material conductor","w.ins":"aislante","w.on":"se enciende","w.off":"no se enciende","w.yes":"completo","w.no":"cortado",
  "m.wire":"cable de cobre","m.nail":"clavo de hierro","m.coin":"moneda de acero","m.clip":"clip","m.wood":"palito de madera","m.rubber":"globo de goma","m.thread":"hilo de algodón","m.eraser":"goma de borrar","m.spoon":"cuchara de acero","m.glass":"vidrio",
  "t1on":"{n} pila(s) dan {V} V. El interruptor está cerrado y el {m} es conductor, así que el camino está completo y la bombilla se enciende.",
  "t1open":"El interruptor está abierto, así que el camino está cortado (circuito abierto) y no pasa corriente: la bombilla sigue apagada.",
  "t1ins":"El interruptor está cerrado, pero el {m} es aislante: no pasa corriente, así que la bombilla sigue apagada.",
  "t2":"La corriente solo circula por un circuito cerrado: del borne +, por el filamento de la bombilla, de vuelta al borne −. Un cable suelto, un filamento roto o un interruptor abierto la detienen.",
  "t3":"Conductores: metales como cobre, hierro, aluminio, y el grafito (la mina del lápiz). Aislantes: plástico, goma, madera, vidrio, algodón. Los cables son de cobre por dentro y plástico por fuera para tocarlos sin peligro.",
  "t4.torch":"Una linterna tiene dos pilas unidas + con −, un interruptor y una bombilla pequeña. Si una pila se pone al revés, la bombilla no se enciende.",
  "t4.tester":"Un probador es una pila, una bombilla y dos puntas de cable libres. Toca un objeto con las puntas: si la bombilla se enciende, el objeto es conductor.",
  "t4.diagram":"Los esquemas usan símbolos: una pila es una línea larga (+) y una corta (−); una bombilla es un círculo con una cruz; un interruptor es un hueco que cierra una palanca.",
  "t4.solar":"Una celda solar convierte la luz del Sol en electricidad, una fuente renovable. Cada celda da unos 0.5 V; los paneles unen muchas celdas. Aquí {n} celdas dan {V} V.",
  "t4.room":"Cada lámpara y ventilador de la casa tiene su propio interruptor, así se puede encender y apagar por separado.",
  "t5":"Seguridad: haz los experimentos solo con pilas. Nunca toques enchufes ni cables de la red: la corriente de la red puede matar. La instalación de casa la hace solo un electricista autorizado.",
  "q1":"En la pizarra: {n} pila(s) de {u} V, el interruptor está {s} y un {m} llena el hueco. ¿Se enciende la bombilla? ¿Qué voltaje dan las pilas?",
  "s1c":"El interruptor está cerrado","s1o":"El interruptor está abierto: el camino está cortado","s1k":"El {m} es conductor","s1i":"El {m} es aislante: no hay corriente","a1on":"Sí, se enciende ({V} V)","a1off":"No, no se enciende",
  "q2":"¿Un {x} es conductor o aislante?","s2a":"Los metales conducen; el plástico, la goma, la madera, el vidrio y el algodón no.","s2c":"Es de metal","s2i":"No es un metal",
  "q3":"¿Cuántas pilas de 1.5 V hay que unir + con − para tener {V} V?","s3a":"pilas = voltaje total ÷ 1.5","a3":"{n} pilas",
  "q4":"Una linterna no se enciende: {f}. ¿Por qué?","s4a":"Una bombilla solo se enciende en un circuito completo con una pila que funcione.",
  "f1":"el filamento de la bombilla está roto","f2":"sus dos pilas están puestas + con +","f3":"las pilas son muy viejas","f4":"el interruptor quedó abierto",
  "s41":"Un filamento roto corta el camino","s42":"Las dos pilas empujan una contra la otra","s43":"Las pilas gastadas casi no dan voltaje","s44":"Un interruptor abierto corta el camino",
  "a41":"Cambia la bombilla","a42":"Gira una pila para que + toque −","a43":"Pon pilas nuevas","a44":"Cierra el interruptor",
  "c.key":"símbolos del circuito","c.cell":"pila","c.lamp":"bombilla","c.swo":"interruptor abierto","c.swc":"interruptor cerrado","c.wire":"cable","c.path":"camino"
 },
 hi:{
  "sw.torch1":"एक टॉर्च में {n} सेल (छोटी बैटरी), एक स्विच और एक बल्ब हैं, जो तारों से जुड़े हैं।","sw.torchN":"एक टॉर्च में {n} सेल (छोटी बैटरियाँ), एक स्विच और एक बल्ब हैं, जो तारों से जुड़े हैं।","sw.tester":"परीक्षित्र एक सेल, एक बल्ब और तार के दो खुले सिरे होते हैं। जाँचने के लिए हम सिरों को {m} से छुआते हैं।","sw.diagram":"यह प्रतीकों से बना परिपथ है: सेल, एक स्विच, एक बल्ब और तार।","sw.solar1":"एक बगीचे की लाइट {n} सौर सेल का उपयोग करती है: वह धूप को बिजली में बदलता है।","sw.solarN":"एक बगीचे की लाइट {n} सौर सेलों का उपयोग करती है: वे धूप को बिजली में बदलते हैं।","sw.room":"कमरे की लाइट का दीवार पर अपना स्विच होता है। यहाँ मेन बिजली की जगह एक सेल है, इसलिए करके देखना सुरक्षित है।","sw.idea":"बल्ब तभी जलता है जब <b>पूरा रास्ता</b> हो: सेल से बल्ब होते हुए वापस सेल तक एक घेरा। कहीं भी टूटन हो तो बिजली रुक जाती है।","sw.volSolar":"हर सौर सेल 0.5 V (वोल्ट: सेल बिजली को कितनी ज़ोर से धकेलते हैं) देता है: {n} × 0.5 = <b>{V} V</b>।","sw.volCell":"हर सेल 1.5 V (वोल्ट: सेल बिजली को कितनी ज़ोर से धकेलता है) देता है: {n} × 1.5 = <b>{V} V</b>।","sw.open":"स्विच <b>खुला</b> है, इसलिए रास्ता टूटा है: बल्ब बुझा रहता है।","sw.insul":"स्विच बंद है, पर {m} <b>विद्युतरोधी</b> है (बिजली को जाने नहीं देता), इसलिए बल्ब बुझा रहता है।","sw.cond":"स्विच बंद है और {m} <b>चालक</b> है (बिजली को जाने देता है), इसलिए रास्ता पूरा है और बल्ब जलता है।","sw.try":"करके देखिए: स्विच बदलिए या खाली जगह में रखी चीज़ बदलिए, और बल्ब का लेबल बदलते देखिए।","sw.safety":"सुरक्षा: परिपथ केवल सेलों से बनाकर देखिए। सॉकेट या मेन बिजली के तारों को कभी मत छुइए।",
  "name":"सरल विद्युत परिपथ: सेल, बल्ब, स्विच",
  "fsub":"🔋 सेल · 💡 बल्ब · 🔘 स्विच · ⎯ तार: बंद रास्ते में धारा बहती है","c.break":"यहाँ रास्ता टूटा है",
  "idea":"बल्ब तभी जलता है जब सेल के एक सिरे से बल्ब होते हुए दूसरे सिरे तक पूरा, बंद रास्ता हो। स्विच रास्ता खोलता या बंद करता है; चालक धारा को जाने देते हैं, विद्युतरोधी नहीं।",
  "p.n":"सेलों की संख्या","p.sw":"स्विच बंद ✓ / खुला ✗","p.mat":"खाली जगह में क्या है","p.view":"चित्र 🖼️ / प्रतीक ⎓",
  "ex.torch":"🔦 टॉर्च: सेल, स्विच, बल्ब","ex.tester":"🔩 चालक या विद्युतरोधी? परीक्षित्र","ex.diagram":"⎓ परिपथ आरेख के प्रतीक","ex.solar":"☀️ सौर बगीचा बत्ती","ex.room":"💡 कमरे की बत्ती और उसका स्विच",
  "v.cells":"सेल (हर एक 1.5 V)","v.panels":"सौर सेल (हर एक 0.5 V)","v.V":"वोल्टता","v.sw":"स्विच","v.gap":"खाली जगह में","v.bulb":"बल्ब","v.I":"धारा",
  "w.closed":"बंद","w.open":"खुला","w.cond":"चालक","w.ins":"विद्युतरोधी","w.on":"जलता है","w.off":"नहीं जलता","w.yes":"पूरा","w.no":"टूटा",
  "m.wire":"ताँबे का तार","m.nail":"लोहे की कील","m.coin":"स्टील का सिक्का","m.clip":"पेपर क्लिप","m.wood":"लकड़ी की छड़ी","m.rubber":"रबर का गुब्बारा","m.thread":"सूती धागा","m.eraser":"रबड़","m.spoon":"स्टील का चम्मच","m.glass":"काँच",
  "t1on":"{n} सेल {V} V देते हैं। स्विच बंद है और {m} चालक है, इसलिए रास्ता पूरा है और बल्ब जलता है।",
  "t1open":"स्विच खुला है, इसलिए रास्ता टूटा है (खुला परिपथ) और धारा नहीं बहती: बल्ब बुझा रहता है।",
  "t1ins":"स्विच बंद है, पर {m} विद्युतरोधी है: धारा नहीं जा सकती, इसलिए बल्ब बुझा रहता है।",
  "t2":"धारा केवल बंद परिपथ में बहती है: धन (+) सिरे से, बल्ब के तंतु से होकर, ऋण (−) सिरे तक। ढीला तार, टूटा तंतु या खुला स्विच उसे रोक देता है।",
  "t3":"चालक: ताँबा, लोहा, एल्युमिनियम जैसी धातुएँ और ग्रेफ़ाइट (पेंसिल की लीड)। विद्युतरोधी: प्लास्टिक, रबर, लकड़ी, काँच, सूत। तार अंदर से ताँबे के और बाहर प्लास्टिक के होते हैं ताकि उन्हें सुरक्षित पकड़ सकें।",
  "t4.torch":"टॉर्च में दो सेल + से − जुड़े होते हैं, एक स्विच और छोटा बल्ब। एक सेल उल्टा लगा दें तो बल्ब नहीं जलता।",
  "t4.tester":"परीक्षित्र में एक सेल, एक बल्ब और तार के दो खुले सिरे होते हैं। सिरों को किसी वस्तु से छुआइए: बल्ब जले तो वस्तु चालक है।",
  "t4.diagram":"परिपथ आरेख प्रतीकों से बनते हैं: सेल एक लंबी (+) और एक छोटी (−) रेखा है; बल्ब क्रॉस वाला वृत्त है; स्विच एक खाली जगह है जिसे लीवर बंद करता है।",
  "t4.solar":"सौर सेल धूप को बिजली में बदलता है, यह नवीकरणीय स्रोत है। हर छोटा सेल लगभग 0.5 V देता है; पैनल में कई सेल जुड़े होते हैं। यहाँ {n} सेल {V} V देते हैं।",
  "t4.room":"घर की हर बत्ती और पंखे का अपना स्विच होता है, ताकि हर एक को अलग से चालू-बंद किया जा सके।",
  "t5":"सुरक्षा: प्रयोग केवल सेल से कीजिए। सॉकेट या मुख्य बिजली के तारों को कभी न छुएँ: मुख्य बिजली जान ले सकती है। घर की वायरिंग केवल लाइसेंसधारी बिजली मिस्त्री करता है।",
  "q1":"बोर्ड पर: {u} V के {n} सेल, स्विच {s} है और खाली जगह में {m} है। क्या बल्ब जलेगा? सेल कितनी वोल्टता देते हैं?",
  "s1c":"स्विच बंद है","s1o":"स्विच खुला है: रास्ता टूटा है","s1k":"{m} चालक है","s1i":"{m} विद्युतरोधी है: धारा नहीं","a1on":"हाँ, जलेगा ({V} V)","a1off":"नहीं, नहीं जलेगा",
  "q2":"{x} चालक है या विद्युतरोधी?","s2a":"धातुएँ चालक हैं; प्लास्टिक, रबर, लकड़ी, काँच और सूत नहीं।","s2c":"यह धातु का बना है","s2i":"यह धातु नहीं है",
  "q3":"{V} V पाने के लिए 1.5 V के कितने सेल + से − जोड़ने होंगे?","s3a":"सेल = कुल वोल्टता ÷ 1.5","a3":"{n} सेल",
  "q4":"टॉर्च नहीं जलती: {f}। क्यों?","s4a":"बल्ब केवल पूरे परिपथ में ठीक सेल के साथ जलता है।",
  "f1":"बल्ब का तंतु टूटा है","f2":"दोनों सेल + से + लगे हैं","f3":"सेल बहुत पुराने हैं","f4":"स्विच खुला छोड़ा है",
  "s41":"टूटा तंतु रास्ता तोड़ देता है","s42":"दोनों सेल एक-दूसरे के विरुद्ध धकेलते हैं","s43":"खत्म हुए सेल लगभग वोल्टता नहीं देते","s44":"खुला स्विच रास्ता तोड़ देता है",
  "a41":"बल्ब बदलिए","a42":"एक सेल पलटिए ताकि + से − मिले","a43":"नए सेल लगाइए","a44":"स्विच बंद कीजिए",
  "c.key":"परिपथ प्रतीक","c.cell":"सेल","c.lamp":"बल्ब","c.swo":"खुला स्विच","c.swc":"बंद स्विच","c.wire":"तार","c.path":"रास्ता"
 },
 te:{
  "sw.torch1":"ఒక టార్చిలో {n} ఘటం (చిన్న బ్యాటరీ), ఒక స్విచ్, ఒక బల్బు ఉన్నాయి, తీగలతో కలిపి ఉన్నాయి.","sw.torchN":"ఒక టార్చిలో {n} ఘటాలు (చిన్న బ్యాటరీలు), ఒక స్విచ్, ఒక బల్బు ఉన్నాయి, తీగలతో కలిపి ఉన్నాయి.","sw.tester":"పరీక్షకం అంటే ఒక ఘటం, ఒక బల్బు, రెండు వదులు తీగ చివర్లు. పరీక్షించడానికి చివర్లను {m} కు తాకిస్తాం.","sw.diagram":"ఇది గుర్తులతో గీసిన వలయం: ఘటాలు, ఒక స్విచ్, ఒక బల్బు, తీగలు.","sw.solar1":"ఒక తోట దీపం {n} సౌర ఘటాన్ని వాడుతుంది: అది సూర్యకాంతిని విద్యుత్తుగా మారుస్తుంది.","sw.solarN":"ఒక తోట దీపం {n} సౌర ఘటాలను వాడుతుంది: అవి సూర్యకాంతిని విద్యుత్తుగా మారుస్తాయి.","sw.room":"గది దీపానికి గోడపై దాని సొంత స్విచ్ ఉంటుంది. ఇక్కడ మెయిన్ విద్యుత్ బదులు ఒక ఘటం ఉంది, కాబట్టి ప్రయత్నించడం సురక్షితం.","sw.idea":"<b>పూర్తి మార్గం</b> ఉన్నప్పుడే బల్బు వెలుగుతుంది: ఘటం నుంచి బల్బు గుండా తిరిగి ఘటానికి ఒక వలయం. ఎక్కడ తెగినా విద్యుత్ ఆగిపోతుంది.","sw.volSolar":"ప్రతి సౌర ఘటం 0.5 V (వోల్టులు: ఘటాలు విద్యుత్తును ఎంత గట్టిగా నెడతాయి) ఇస్తుంది: {n} × 0.5 = <b>{V} V</b>.","sw.volCell":"ప్రతి ఘటం 1.5 V (వోల్టులు: ఘటం విద్యుత్తును ఎంత గట్టిగా నెడుతుంది) ఇస్తుంది: {n} × 1.5 = <b>{V} V</b>.","sw.open":"స్విచ్ <b>తెరచి</b> ఉంది, కాబట్టి మార్గం తెగింది: బల్బు చీకటిగానే ఉంటుంది.","sw.insul":"స్విచ్ మూసి ఉంది, కానీ {m} ఒక <b>బంధకం</b> (విద్యుత్తును పోనివ్వదు), కాబట్టి బల్బు చీకటిగానే ఉంటుంది.","sw.cond":"స్విచ్ మూసి ఉంది, {m} ఒక <b>వాహకం</b> (విద్యుత్తును పోనిస్తుంది), కాబట్టి మార్గం పూర్తయి బల్బు వెలుగుతుంది.","sw.try":"ప్రయత్నించండి: స్విచ్‌ను మార్చండి లేదా ఖాళీలో ఉన్నదాన్ని మార్చి, బల్బు లేబుల్ మారడం చూడండి.","sw.safety":"భద్రత: వలయాలను ఘటాలతో మాత్రమే ప్రయత్నించండి. సాకెట్లను, మెయిన్ విద్యుత్ తీగలను ఎప్పుడూ తాకకండి.",
  "name":"సరళ విద్యుత్ వలయాలు: ఘటం, బల్బు, స్విచ్",
  "fsub":"🔋 ఘటం · 💡 బల్బు · 🔘 స్విచ్ · ⎯ తీగ: మూసిన మార్గంలో విద్యుత్ ప్రవహిస్తుంది","c.break":"ఇక్కడ మార్గం తెగింది",
  "idea":"ఘటం ఒక చివర నుండి బల్బు గుండా మరో చివర వరకు పూర్తి, మూసిన మార్గం ఉన్నప్పుడే బల్బు వెలుగుతుంది. స్విచ్ మార్గాన్ని తెరుస్తుంది లేదా మూస్తుంది; వాహకాలు విద్యుత్‌ను పోనిస్తాయి, బంధకాలు పోనివ్వవు.",
  "p.n":"ఘటాల సంఖ్య","p.sw":"స్విచ్ మూసి ✓ / తెరచి ✗","p.mat":"ఖాళీలో ఏముంది","p.view":"బొమ్మ 🖼️ / గుర్తులు ⎓",
  "ex.torch":"🔦 టార్చి: ఘటాలు, స్విచ్, బల్బు","ex.tester":"🔩 వాహకమా బంధకమా? పరీక్షకం","ex.diagram":"⎓ వలయ పటం గుర్తులు","ex.solar":"☀️ సౌర తోట దీపం","ex.room":"💡 గది దీపం, దాని స్విచ్",
  "v.cells":"ఘటాలు (ఒక్కొక్కటి 1.5 V)","v.panels":"సౌర ఘటాలు (ఒక్కొక్కటి 0.5 V)","v.V":"వోల్టేజి","v.sw":"స్విచ్","v.gap":"ఖాళీలో","v.bulb":"బల్బు","v.I":"విద్యుత్",
  "w.closed":"మూసి ఉంది","w.open":"తెరచి ఉంది","w.cond":"వాహకం","w.ins":"బంధకం","w.on":"వెలుగుతుంది","w.off":"వెలగదు","w.yes":"పూర్తి","w.no":"తెగింది",
  "m.wire":"రాగి తీగ","m.nail":"ఇనుప మేకు","m.coin":"ఉక్కు నాణెం","m.clip":"కాగితం క్లిప్పు","m.wood":"చెక్క పుల్ల","m.rubber":"రబ్బరు బుడగ","m.thread":"నూలు దారం","m.eraser":"రబ్బరు","m.spoon":"ఉక్కు చెంచా","m.glass":"గాజు",
  "t1on":"{n} ఘటాలు {V} V ఇస్తాయి. స్విచ్ మూసి ఉంది, {m} వాహకం, కాబట్టి మార్గం పూర్తి, బల్బు వెలుగుతుంది.",
  "t1open":"స్విచ్ తెరచి ఉంది, కాబట్టి మార్గం తెగింది (తెరచిన వలయం), విద్యుత్ ప్రవహించదు: బల్బు ఆరిపోయి ఉంటుంది.",
  "t1ins":"స్విచ్ మూసి ఉంది, కానీ {m} బంధకం: విద్యుత్ పోదు, కాబట్టి బల్బు వెలగదు.",
  "t2":"విద్యుత్ మూసిన వలయంలోనే ప్రవహిస్తుంది: ధన (+) కొన నుండి, బల్బు ఫిలమెంట్ గుండా, ఋణ (−) కొనకు. వదులైన తీగ, తెగిన ఫిలమెంట్ లేదా తెరచిన స్విచ్ దాన్ని ఆపుతాయి.",
  "t3":"వాహకాలు: రాగి, ఇనుము, అల్యూమినియం వంటి లోహాలు, గ్రాఫైట్ (పెన్సిల్ ముల్లు). బంధకాలు: ప్లాస్టిక్, రబ్బరు, చెక్క, గాజు, నూలు. తీగలు లోపల రాగి, బయట ప్లాస్టిక్, కాబట్టి సురక్షితంగా పట్టుకోవచ్చు.",
  "t4.torch":"టార్చిలో రెండు ఘటాలు + నుండి − కి కలిపి ఉంటాయి, ఒక స్విచ్, ఒక చిన్న బల్బు. ఒక ఘటాన్ని తలకిందులుగా పెడితే బల్బు వెలగదు.",
  "t4.tester":"పరీక్షకంలో ఒక ఘటం, ఒక బల్బు, తీగ రెండు స్వేచ్ఛా చివరలు ఉంటాయి. చివరలను ఒక వస్తువుకు తాకించండి: బల్బు వెలిగితే అది వాహకం.",
  "t4.diagram":"వలయ పటాలు గుర్తులు వాడతాయి: ఘటం ఒక పొడవు (+), ఒక పొట్టి (−) గీత; బల్బు అడ్డగీతలున్న వృత్తం; స్విచ్ ఒక మీట మూసే ఖాళీ.",
  "t4.solar":"సౌర ఘటం సూర్యకాంతిని విద్యుత్తుగా మారుస్తుంది, ఇది పునరుత్పాదక వనరు. ప్రతి చిన్న ఘటం సుమారు 0.5 V ఇస్తుంది; ప్యానెల్‌లో చాలా ఘటాలు కలుపుతారు. ఇక్కడ {n} ఘటాలు {V} V ఇస్తాయి.",
  "t4.room":"ఇంట్లో ప్రతి దీపానికీ, ఫ్యానుకీ దాని స్విచ్ ఉంటుంది, కాబట్టి ఒక్కొక్కటి విడిగా ఆన్, ఆఫ్ చేయవచ్చు.",
  "t5":"భద్రత: ప్రయోగాలు ఘటాలతోనే చేయండి. సాకెట్లను, ప్రధాన విద్యుత్ తీగలను ఎప్పుడూ తాకవద్దు: ప్రధాన విద్యుత్ ప్రాణం తీయగలదు. ఇంటి వైరింగ్ లైసెన్సు ఉన్న ఎలక్ట్రీషియన్ మాత్రమే చేస్తారు.",
  "q1":"బోర్డుపై: {u} V ఉన్న {n} ఘటాలు, స్విచ్ {s}, ఖాళీలో {m} ఉంది. బల్బు వెలుగుతుందా? ఘటాలు ఎంత వోల్టేజి ఇస్తాయి?",
  "s1c":"స్విచ్ మూసి ఉంది","s1o":"స్విచ్ తెరచి ఉంది: మార్గం తెగింది","s1k":"{m} వాహకం","s1i":"{m} బంధకం: విద్యుత్ లేదు","a1on":"అవును, వెలుగుతుంది ({V} V)","a1off":"లేదు, వెలగదు",
  "q2":"{x} వాహకమా, బంధకమా?","s2a":"లోహాలు వాహకాలు; ప్లాస్టిక్, రబ్బరు, చెక్క, గాజు, నూలు కావు.","s2c":"ఇది లోహంతో చేసింది","s2i":"ఇది లోహం కాదు",
  "q3":"{V} V కోసం 1.5 V ఘటాలు ఎన్ని + నుండి − కి కలపాలి?","s3a":"ఘటాలు = మొత్తం వోల్టేజి ÷ 1.5","a3":"{n} ఘటాలు",
  "q4":"టార్చి వెలగడం లేదు: {f}. ఎందుకు?","s4a":"పనిచేసే ఘటంతో పూర్తి వలయంలోనే బల్బు వెలుగుతుంది.",
  "f1":"బల్బు ఫిలమెంట్ తెగింది","f2":"రెండు ఘటాలు + కి + ఎదురుగా పెట్టారు","f3":"ఘటాలు చాలా పాతవి","f4":"స్విచ్ తెరచి వదిలేశారు",
  "s41":"తెగిన ఫిలమెంట్ మార్గాన్ని తెంపుతుంది","s42":"రెండు ఘటాలు ఒకదానికొకటి వ్యతిరేకంగా నెడతాయి","s43":"అయిపోయిన ఘటాలు దాదాపు వోల్టేజి ఇవ్వవు","s44":"తెరచిన స్విచ్ మార్గాన్ని తెంపుతుంది",
  "a41":"బల్బు మార్చండి","a42":"+ కి − కలిసేలా ఒక ఘటాన్ని తిప్పండి","a43":"కొత్త ఘటాలు వేయండి","a44":"స్విచ్ మూయండి",
  "c.key":"వలయ గుర్తులు","c.cell":"ఘటం","c.lamp":"బల్బు","c.swo":"తెరచిన స్విచ్","c.swc":"మూసిన స్విచ్","c.wire":"తీగ","c.path":"మార్గం"
 },
 ta:{
  "sw.torch1":"ஒரு டார்ச்சில் {n} மின்கலம் (சிறிய பேட்டரி), ஒரு சாவி, ஒரு விளக்கு உள்ளன, கம்பிகளால் இணைக்கப்பட்டுள்ளன.","sw.torchN":"ஒரு டார்ச்சில் {n} மின்கலங்கள் (சிறிய பேட்டரிகள்), ஒரு சாவி, ஒரு விளக்கு உள்ளன, கம்பிகளால் இணைக்கப்பட்டுள்ளன.","sw.tester":"சோதனைக் கருவி என்பது ஒரு மின்கலம், ஒரு விளக்கு, இரண்டு தளர்வான கம்பி முனைகள். சோதிக்க முனைகளை {m} மீது தொடுகிறோம்.","sw.diagram":"இது குறியீடுகளால் வரைந்த மின்சுற்று: மின்கலங்கள், ஒரு சாவி, ஒரு விளக்கு, கம்பிகள்.","sw.solar1":"ஒரு தோட்ட விளக்கு {n} சூரிய மின்கலத்தைப் பயன்படுத்துகிறது: அது சூரிய ஒளியை மின்சாரமாக மாற்றுகிறது.","sw.solarN":"ஒரு தோட்ட விளக்கு {n} சூரிய மின்கலங்களைப் பயன்படுத்துகிறது: அவை சூரிய ஒளியை மின்சாரமாக மாற்றுகின்றன.","sw.room":"அறை விளக்குக்குச் சுவரில் தனிச் சாவி உள்ளது. இங்கே வீட்டு மின்சாரத்துக்குப் பதிலாக ஒரு மின்கலம் உள்ளது, எனவே முயன்று பார்ப்பது பாதுகாப்பானது.","sw.idea":"<b>முழுமையான பாதை</b> இருந்தால் மட்டுமே விளக்கு ஒளிரும்: மின்கலத்திலிருந்து விளக்கு வழியாக மீண்டும் மின்கலம் வரை ஒரு சுற்று. எங்கே துண்டிப்பு இருந்தாலும் மின்சாரம் நின்றுவிடும்.","sw.volSolar":"ஒவ்வொரு சூரிய மின்கலமும் 0.5 V (வோல்ட்: மின்கலங்கள் மின்சாரத்தை எவ்வளவு வலுவாகத் தள்ளுகின்றன) தருகிறது: {n} × 0.5 = <b>{V} V</b>.","sw.volCell":"ஒவ்வொரு மின்கலமும் 1.5 V (வோல்ட்: மின்கலம் மின்சாரத்தை எவ்வளவு வலுவாகத் தள்ளுகிறது) தருகிறது: {n} × 1.5 = <b>{V} V</b>.","sw.open":"சாவி <b>திறந்துள்ளது</b>, எனவே பாதை துண்டிக்கப்பட்டுள்ளது: விளக்கு இருட்டாகவே இருக்கிறது.","sw.insul":"சாவி மூடியுள்ளது, ஆனால் {m} ஒரு <b>காப்பான்</b> (மின்சாரத்தை விடாது), எனவே விளக்கு இருட்டாகவே இருக்கிறது.","sw.cond":"சாவி மூடியுள்ளது, {m} ஒரு <b>கடத்தி</b> (மின்சாரத்தை விடும்), எனவே பாதை முழுமையாகி விளக்கு ஒளிர்கிறது.","sw.try":"முயன்று பாருங்கள்: சாவியை மாற்றுங்கள் அல்லது இடைவெளியில் உள்ளதை மாற்றி, விளக்கின் குறிப்பு மாறுவதைப் பாருங்கள்.","sw.safety":"பாதுகாப்பு: மின்சுற்றுகளை மின்கலங்களுடன் மட்டுமே முயலுங்கள். பிளக் துளைகளையோ வீட்டு மின் கம்பிகளையோ ஒருபோதும் தொடாதீர்கள்.",
  "name":"எளிய மின்சுற்றுகள்: மின்கலம், விளக்கு, சாவி",
  "fsub":"🔋 மின்கலம் · 💡 விளக்கு · 🔘 சாவி · ⎯ கம்பி: மூடிய பாதையில் மின்னோட்டம் பாயும்","c.break":"இங்கே பாதை துண்டிப்பு",
  "idea":"மின்கலத்தின் ஒரு முனையிலிருந்து விளக்கு வழியாக மறு முனை வரை முழுமையான மூடிய பாதை இருந்தால் மட்டுமே விளக்கு ஒளிரும். சாவி பாதையைத் திறக்கும் அல்லது மூடும்; கடத்திகள் மின்னோட்டத்தை விடும், காப்பான்கள் விடாது.",
  "p.n":"மின்கலங்களின் எண்ணிக்கை","p.sw":"சாவி மூடியது ✓ / திறந்தது ✗","p.mat":"இடைவெளியில் என்ன","p.view":"படம் 🖼️ / குறியீடுகள் ⎓",
  "ex.torch":"🔦 கைவிளக்கு: மின்கலம், சாவி, விளக்கு","ex.tester":"🔩 கடத்தியா காப்பானா? சோதிப்பான்","ex.diagram":"⎓ மின்சுற்றுப் படக் குறியீடுகள்","ex.solar":"☀️ சூரியத் தோட்ட விளக்கு","ex.room":"💡 அறை விளக்கும் அதன் சாவியும்",
  "v.cells":"மின்கலங்கள் (ஒவ்வொன்றும் 1.5 V)","v.panels":"சூரிய மின்கலங்கள் (ஒவ்வொன்றும் 0.5 V)","v.V":"மின்னழுத்தம்","v.sw":"சாவி","v.gap":"இடைவெளியில்","v.bulb":"விளக்கு","v.I":"மின்னோட்டம்",
  "w.closed":"மூடியது","w.open":"திறந்தது","w.cond":"கடத்தி","w.ins":"காப்பான்","w.on":"ஒளிர்கிறது","w.off":"ஒளிரவில்லை","w.yes":"முழுமை","w.no":"துண்டிப்பு",
  "m.wire":"தாமிரக் கம்பி","m.nail":"இரும்பு ஆணி","m.coin":"எஃகு நாணயம்","m.clip":"காகிதக் கிளிப்","m.wood":"மரக் குச்சி","m.rubber":"ரப்பர் பலூன்","m.thread":"பருத்தி நூல்","m.eraser":"அழிப்பான்","m.spoon":"எஃகுக் கரண்டி","m.glass":"கண்ணாடி",
  "t1on":"{n} மின்கலம் {V} V தருகிறது. சாவி மூடியுள்ளது, {m} கடத்தி, எனவே பாதை முழுமை, விளக்கு ஒளிர்கிறது.",
  "t1open":"சாவி திறந்துள்ளது, எனவே பாதை துண்டிக்கப்பட்டது (திறந்த சுற்று), மின்னோட்டம் பாயவில்லை: விளக்கு அணைந்திருக்கிறது.",
  "t1ins":"சாவி மூடியுள்ளது, ஆனால் {m} காப்பான்: மின்னோட்டம் செல்ல முடியாது, எனவே விளக்கு அணைந்திருக்கிறது.",
  "t2":"மின்னோட்டம் மூடிய சுற்றில் மட்டுமே பாயும்: நேர் (+) முனையிலிருந்து, விளக்கின் இழை வழியாக, எதிர் (−) முனைக்கு. தளர்ந்த கம்பி, உடைந்த இழை அல்லது திறந்த சாவி அதை நிறுத்தும்.",
  "t3":"கடத்திகள்: தாமிரம், இரும்பு, அலுமினியம் போன்ற உலோகங்கள், கிராஃபைட் (பென்சில் முனை). காப்பான்கள்: நெகிழி, ரப்பர், மரம், கண்ணாடி, பருத்தி. கம்பிகள் உள்ளே தாமிரம், வெளியே நெகிழி; அதனால் பாதுகாப்பாகப் பிடிக்கலாம்.",
  "t4.torch":"கைவிளக்கில் இரண்டு மின்கலங்கள் + இலிருந்து − க்கு இணைக்கப்பட்டுள்ளன, ஒரு சாவி, ஒரு சிறிய விளக்கு. ஒரு மின்கலத்தைத் தலைகீழாக வைத்தால் விளக்கு ஒளிராது.",
  "t4.tester":"சோதிப்பானில் ஒரு மின்கலம், ஒரு விளக்கு, கம்பியின் இரண்டு திறந்த முனைகள் உள்ளன. முனைகளை ஒரு பொருளில் தொடவும்: விளக்கு ஒளிர்ந்தால் அது கடத்தி.",
  "t4.diagram":"மின்சுற்றுப் படங்கள் குறியீடுகளைப் பயன்படுத்துகின்றன: மின்கலம் ஒரு நீண்ட (+), ஒரு குட்டை (−) கோடு; விளக்கு பெருக்கல் குறியுள்ள வட்டம்; சாவி ஒரு நெம்புகோல் மூடும் இடைவெளி.",
  "t4.solar":"சூரிய மின்கலம் சூரிய ஒளியை மின்சாரமாக மாற்றுகிறது, இது புதுப்பிக்கத்தக்க ஆற்றல். ஒவ்வொரு சிறிய மின்கலமும் சுமார் 0.5 V தரும்; பேனல்களில் பல மின்கலங்கள் இணைக்கப்படும். இங்கே {n} மின்கலங்கள் {V} V தருகின்றன.",
  "t4.room":"வீட்டில் ஒவ்வொரு விளக்குக்கும் மின்விசிறிக்கும் தனிச் சாவி உண்டு; எனவே ஒவ்வொன்றையும் தனியாக இயக்கி நிறுத்தலாம்.",
  "t5":"பாதுகாப்பு: சோதனைகளை மின்கலங்களுடன் மட்டுமே செய்யுங்கள். பிளக் துளைகளையோ முதன்மை மின் கம்பிகளையோ ஒருபோதும் தொடாதீர்கள்: முதன்மை மின்சாரம் உயிரைப் பறிக்கும். வீட்டு மின் இணைப்பை உரிமம் பெற்ற மின் பணியாளர் மட்டுமே செய்வார்.",
  "q1":"பலகையில்: {u} V உள்ள {n} மின்கலம், சாவி {s}, இடைவெளியில் {m} உள்ளது. விளக்கு ஒளிருமா? மின்கலங்கள் தரும் மின்னழுத்தம் என்ன?",
  "s1c":"சாவி மூடியுள்ளது","s1o":"சாவி திறந்துள்ளது: பாதை துண்டிப்பு","s1k":"{m} கடத்தி","s1i":"{m} காப்பான்: மின்னோட்டம் இல்லை","a1on":"ஆம், ஒளிரும் ({V} V)","a1off":"இல்லை, ஒளிராது",
  "q2":"{x} கடத்தியா, காப்பானா?","s2a":"உலோகங்கள் கடத்தும்; நெகிழி, ரப்பர், மரம், கண்ணாடி, பருத்தி கடத்தாது.","s2c":"இது உலோகத்தால் ஆனது","s2i":"இது உலோகம் அல்ல",
  "q3":"{V} V பெற 1.5 V மின்கலங்கள் எத்தனையை + இலிருந்து − க்கு இணைக்க வேண்டும்?","s3a":"மின்கலங்கள் = மொத்த மின்னழுத்தம் ÷ 1.5","a3":"{n} மின்கலங்கள்",
  "q4":"கைவிளக்கு ஒளிரவில்லை: {f}. ஏன்?","s4a":"வேலை செய்யும் மின்கலத்துடன் முழுமையான சுற்றில் மட்டுமே விளக்கு ஒளிரும்.",
  "f1":"விளக்கின் இழை உடைந்துள்ளது","f2":"இரண்டு மின்கலங்களும் + க்கு + ஆக வைக்கப்பட்டுள்ளன","f3":"மின்கலங்கள் மிகப் பழையவை","f4":"சாவி திறந்தே விடப்பட்டுள்ளது",
  "s41":"உடைந்த இழை பாதையைத் துண்டிக்கிறது","s42":"இரண்டு மின்கலங்களும் ஒன்றுக்கொன்று எதிராகத் தள்ளுகின்றன","s43":"தீர்ந்த மின்கலங்கள் கிட்டத்தட்ட மின்னழுத்தம் தருவதில்லை","s44":"திறந்த சாவி பாதையைத் துண்டிக்கிறது",
  "a41":"விளக்கை மாற்றவும்","a42":"+ உடன் − சேருமாறு ஒரு மின்கலத்தைத் திருப்பவும்","a43":"புதிய மின்கலங்கள் போடவும்","a44":"சாவியை மூடவும்",
  "c.key":"சுற்றுக் குறியீடுகள்","c.cell":"மின்கலம்","c.lamp":"விளக்கு","c.swo":"திறந்த சாவி","c.swc":"மூடிய சாவி","c.wire":"கம்பி","c.path":"பாதை"
 },
 kn:{
  "sw.torch1":"ಒಂದು ಟಾರ್ಚ್‌ನಲ್ಲಿ {n} ಕೋಶ (ಸಣ್ಣ ಬ್ಯಾಟರಿ), ಒಂದು ಸ್ವಿಚ್ ಮತ್ತು ಒಂದು ಬಲ್ಬ್ ಇವೆ, ತಂತಿಗಳಿಂದ ಜೋಡಿಸಲಾಗಿದೆ.","sw.torchN":"ಒಂದು ಟಾರ್ಚ್‌ನಲ್ಲಿ {n} ಕೋಶಗಳು (ಸಣ್ಣ ಬ್ಯಾಟರಿಗಳು), ಒಂದು ಸ್ವಿಚ್ ಮತ್ತು ಒಂದು ಬಲ್ಬ್ ಇವೆ, ತಂತಿಗಳಿಂದ ಜೋಡಿಸಲಾಗಿದೆ.","sw.tester":"ಪರೀಕ್ಷಕ ಎಂದರೆ ಒಂದು ಕೋಶ, ಒಂದು ಬಲ್ಬ್ ಮತ್ತು ಎರಡು ಸಡಿಲ ತಂತಿ ತುದಿಗಳು. ಪರೀಕ್ಷಿಸಲು ತುದಿಗಳನ್ನು {m} ಗೆ ತಾಗಿಸುತ್ತೇವೆ.","sw.diagram":"ಇದು ಸಂಕೇತಗಳಿಂದ ಎಳೆದ ಮಂಡಲ: ಕೋಶಗಳು, ಒಂದು ಸ್ವಿಚ್, ಒಂದು ಬಲ್ಬ್ ಮತ್ತು ತಂತಿಗಳು.","sw.solar1":"ಒಂದು ತೋಟದ ದೀಪ {n} ಸೌರ ಕೋಶವನ್ನು ಬಳಸುತ್ತದೆ: ಅದು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತದೆ.","sw.solarN":"ಒಂದು ತೋಟದ ದೀಪ {n} ಸೌರ ಕೋಶಗಳನ್ನು ಬಳಸುತ್ತದೆ: ಅವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತವೆ.","sw.room":"ಕೋಣೆಯ ದೀಪಕ್ಕೆ ಗೋಡೆಯ ಮೇಲೆ ತನ್ನದೇ ಸ್ವಿಚ್ ಇರುತ್ತದೆ. ಇಲ್ಲಿ ಮುಖ್ಯ ವಿದ್ಯುತ್ ಬದಲು ಒಂದು ಕೋಶ ಇದೆ, ಆದ್ದರಿಂದ ಪ್ರಯತ್ನಿಸುವುದು ಸುರಕ್ಷಿತ.","sw.idea":"<b>ಪೂರ್ಣ ಮಾರ್ಗ</b> ಇದ್ದಾಗ ಮಾತ್ರ ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ: ಕೋಶದಿಂದ ಬಲ್ಬ್ ಮೂಲಕ ಮತ್ತೆ ಕೋಶಕ್ಕೆ ಒಂದು ಸುತ್ತು. ಎಲ್ಲಿ ತುಂಡಾದರೂ ವಿದ್ಯುತ್ ನಿಲ್ಲುತ್ತದೆ.","sw.volSolar":"ಪ್ರತಿ ಸೌರ ಕೋಶ 0.5 V (ವೋಲ್ಟ್: ಕೋಶಗಳು ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತವೆ) ನೀಡುತ್ತದೆ: {n} × 0.5 = <b>{V} V</b>.","sw.volCell":"ಪ್ರತಿ ಕೋಶ 1.5 V (ವೋಲ್ಟ್: ಕೋಶ ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ) ನೀಡುತ್ತದೆ: {n} × 1.5 = <b>{V} V</b>.","sw.open":"ಸ್ವಿಚ್ <b>ತೆರೆದಿದೆ</b>, ಆದ್ದರಿಂದ ಮಾರ್ಗ ತುಂಡಾಗಿದೆ: ಬಲ್ಬ್ ಕತ್ತಲಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.insul":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ, ಆದರೆ {m} ಒಂದು <b>ನಿರೋಧಕ</b> (ವಿದ್ಯುತ್ತನ್ನು ಬಿಡುವುದಿಲ್ಲ), ಆದ್ದರಿಂದ ಬಲ್ಬ್ ಕತ್ತಲಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.cond":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ ಮತ್ತು {m} ಒಂದು <b>ವಾಹಕ</b> (ವಿದ್ಯುತ್ತನ್ನು ಬಿಡುತ್ತದೆ), ಆದ್ದರಿಂದ ಮಾರ್ಗ ಪೂರ್ಣವಾಗಿ ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ವಿಚ್ ಬದಲಿಸಿ ಅಥವಾ ಖಾಲಿ ಜಾಗದಲ್ಲಿರುವುದನ್ನು ಬದಲಿಸಿ, ಬಲ್ಬ್‌ನ ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.safety":"ಸುರಕ್ಷತೆ: ಮಂಡಲಗಳನ್ನು ಕೋಶಗಳಿಂದ ಮಾತ್ರ ಪ್ರಯತ್ನಿಸಿ. ಸಾಕೆಟ್‌ಗಳನ್ನು ಅಥವಾ ಮುಖ್ಯ ವಿದ್ಯುತ್ ತಂತಿಗಳನ್ನು ಎಂದಿಗೂ ಮುಟ್ಟಬೇಡಿ.",
  "name":"ಸರಳ ವಿದ್ಯುತ್ ಮಂಡಲಗಳು: ಕೋಶ, ಬಲ್ಬ್, ಸ್ವಿಚ್",
  "fsub":"🔋 ಕೋಶ · 💡 ಬಲ್ಬ್ · 🔘 ಸ್ವಿಚ್ · ⎯ ತಂತಿ: ಮುಚ್ಚಿದ ಮಾರ್ಗದಲ್ಲಿ ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ","c.break":"ಇಲ್ಲಿ ಮಾರ್ಗ ತುಂಡಾಗಿದೆ",
  "idea":"ಕೋಶದ ಒಂದು ತುದಿಯಿಂದ ಬಲ್ಬಿನ ಮೂಲಕ ಇನ್ನೊಂದು ತುದಿಯವರೆಗೆ ಪೂರ್ಣ, ಮುಚ್ಚಿದ ಮಾರ್ಗ ಇದ್ದಾಗ ಮಾತ್ರ ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ. ಸ್ವಿಚ್ ಮಾರ್ಗವನ್ನು ತೆರೆಯುತ್ತದೆ ಅಥವಾ ಮುಚ್ಚುತ್ತದೆ; ವಾಹಕಗಳು ವಿದ್ಯುತ್ತನ್ನು ಬಿಡುತ್ತವೆ, ನಿರೋಧಕಗಳು ಬಿಡುವುದಿಲ್ಲ.",
  "p.n":"ಕೋಶಗಳ ಸಂಖ್ಯೆ","p.sw":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ ✓ / ತೆರೆದಿದೆ ✗","p.mat":"ಖಾಲಿ ಜಾಗದಲ್ಲಿ ಏನಿದೆ","p.view":"ಚಿತ್ರ 🖼️ / ಸಂಕೇತಗಳು ⎓",
  "ex.torch":"🔦 ಟಾರ್ಚ್: ಕೋಶಗಳು, ಸ್ವಿಚ್, ಬಲ್ಬ್","ex.tester":"🔩 ವಾಹಕವೇ ನಿರೋಧಕವೇ? ಪರೀಕ್ಷಕ","ex.diagram":"⎓ ಮಂಡಲ ನಕ್ಷೆಯ ಸಂಕೇತಗಳು","ex.solar":"☀️ ಸೌರ ತೋಟದ ದೀಪ","ex.room":"💡 ಕೋಣೆಯ ದೀಪ ಮತ್ತು ಅದರ ಸ್ವಿಚ್",
  "v.cells":"ಕೋಶಗಳು (ಪ್ರತಿಯೊಂದೂ 1.5 V)","v.panels":"ಸೌರ ಕೋಶಗಳು (ಪ್ರತಿಯೊಂದೂ 0.5 V)","v.V":"ವೋಲ್ಟೇಜ್","v.sw":"ಸ್ವಿಚ್","v.gap":"ಖಾಲಿ ಜಾಗದಲ್ಲಿ","v.bulb":"ಬಲ್ಬ್","v.I":"ವಿದ್ಯುತ್",
  "w.closed":"ಮುಚ್ಚಿದೆ","w.open":"ತೆರೆದಿದೆ","w.cond":"ವಾಹಕ","w.ins":"ನಿರೋಧಕ","w.on":"ಉರಿಯುತ್ತದೆ","w.off":"ಉರಿಯುವುದಿಲ್ಲ","w.yes":"ಪೂರ್ಣ","w.no":"ತುಂಡಾಗಿದೆ",
  "m.wire":"ತಾಮ್ರದ ತಂತಿ","m.nail":"ಕಬ್ಬಿಣದ ಮೊಳೆ","m.coin":"ಉಕ್ಕಿನ ನಾಣ್ಯ","m.clip":"ಕಾಗದದ ಕ್ಲಿಪ್","m.wood":"ಮರದ ಕಡ್ಡಿ","m.rubber":"ರಬ್ಬರ್ ಬಲೂನು","m.thread":"ಹತ್ತಿ ದಾರ","m.eraser":"ರಬ್ಬರ್","m.spoon":"ಉಕ್ಕಿನ ಚಮಚ","m.glass":"ಗಾಜು",
  "t1on":"{n} ಕೋಶಗಳು {V} V ನೀಡುತ್ತವೆ. ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ ಮತ್ತು {m} ವಾಹಕ, ಆದ್ದರಿಂದ ಮಾರ್ಗ ಪೂರ್ಣ, ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ.",
  "t1open":"ಸ್ವಿಚ್ ತೆರೆದಿದೆ, ಆದ್ದರಿಂದ ಮಾರ್ಗ ತುಂಡಾಗಿದೆ (ತೆರೆದ ಮಂಡಲ), ವಿದ್ಯುತ್ ಹರಿಯುವುದಿಲ್ಲ: ಬಲ್ಬ್ ಆರಿರುತ್ತದೆ.",
  "t1ins":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ, ಆದರೆ {m} ನಿರೋಧಕ: ವಿದ್ಯುತ್ ಹೋಗಲಾರದು, ಆದ್ದರಿಂದ ಬಲ್ಬ್ ಆರಿರುತ್ತದೆ.",
  "t2":"ವಿದ್ಯುತ್ ಮುಚ್ಚಿದ ಮಂಡಲದಲ್ಲಿ ಮಾತ್ರ ಹರಿಯುತ್ತದೆ: ಧನ (+) ತುದಿಯಿಂದ, ಬಲ್ಬಿನ ತಂತುವಿನ ಮೂಲಕ, ಋಣ (−) ತುದಿಗೆ. ಸಡಿಲ ತಂತಿ, ತುಂಡಾದ ತಂತು ಅಥವಾ ತೆರೆದ ಸ್ವಿಚ್ ಅದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.",
  "t3":"ವಾಹಕಗಳು: ತಾಮ್ರ, ಕಬ್ಬಿಣ, ಅಲ್ಯೂಮಿನಿಯಂನಂತಹ ಲೋಹಗಳು ಮತ್ತು ಗ್ರಾಫೈಟ್ (ಪೆನ್ಸಿಲ್ ಮೊನೆ). ನಿರೋಧಕಗಳು: ಪ್ಲಾಸ್ಟಿಕ್, ರಬ್ಬರ್, ಮರ, ಗಾಜು, ಹತ್ತಿ. ತಂತಿಗಳು ಒಳಗೆ ತಾಮ್ರ, ಹೊರಗೆ ಪ್ಲಾಸ್ಟಿಕ್; ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಹಿಡಿಯಬಹುದು.",
  "t4.torch":"ಟಾರ್ಚಿನಲ್ಲಿ ಎರಡು ಕೋಶಗಳು + ಇಂದ − ಗೆ ಜೋಡಿಸಲ್ಪಟ್ಟಿವೆ, ಒಂದು ಸ್ವಿಚ್, ಒಂದು ಚಿಕ್ಕ ಬಲ್ಬ್. ಒಂದು ಕೋಶವನ್ನು ತಲೆಕೆಳಗಾಗಿ ಇಟ್ಟರೆ ಬಲ್ಬ್ ಉರಿಯುವುದಿಲ್ಲ.",
  "t4.tester":"ಪರೀಕ್ಷಕದಲ್ಲಿ ಒಂದು ಕೋಶ, ಒಂದು ಬಲ್ಬ್ ಮತ್ತು ತಂತಿಯ ಎರಡು ಮುಕ್ತ ತುದಿಗಳಿವೆ. ತುದಿಗಳನ್ನು ಒಂದು ವಸ್ತುವಿಗೆ ತಾಕಿಸಿ: ಬಲ್ಬ್ ಉರಿದರೆ ಅದು ವಾಹಕ.",
  "t4.diagram":"ಮಂಡಲ ನಕ್ಷೆಗಳು ಸಂಕೇತಗಳನ್ನು ಬಳಸುತ್ತವೆ: ಕೋಶ ಒಂದು ಉದ್ದ (+) ಮತ್ತು ಒಂದು ಗಿಡ್ಡ (−) ಗೆರೆ; ಬಲ್ಬ್ ಗುಣಾಕಾರ ಚಿಹ್ನೆಯ ವೃತ್ತ; ಸ್ವಿಚ್ ಒಂದು ಸನ್ನೆ ಮುಚ್ಚುವ ಖಾಲಿ ಜಾಗ.",
  "t4.solar":"ಸೌರ ಕೋಶ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತದೆ, ಇದು ನವೀಕರಿಸಬಹುದಾದ ಮೂಲ. ಪ್ರತಿ ಚಿಕ್ಕ ಕೋಶ ಸುಮಾರು 0.5 V ನೀಡುತ್ತದೆ; ಪ್ಯಾನಲ್‌ಗಳಲ್ಲಿ ಹಲವು ಕೋಶಗಳಿರುತ್ತವೆ. ಇಲ್ಲಿ {n} ಕೋಶಗಳು {V} V ನೀಡುತ್ತವೆ.",
  "t4.room":"ಮನೆಯ ಪ್ರತಿ ದೀಪ ಮತ್ತು ಫ್ಯಾನಿಗೆ ತನ್ನದೇ ಸ್ವಿಚ್ ಇದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದನ್ನೂ ಪ್ರತ್ಯೇಕವಾಗಿ ಚಾಲೂ, ಬಂದ್ ಮಾಡಬಹುದು.",
  "t5":"ಸುರಕ್ಷತೆ: ಪ್ರಯೋಗಗಳನ್ನು ಕೋಶಗಳಿಂದ ಮಾತ್ರ ಮಾಡಿ. ಸಾಕೆಟ್ ಅಥವಾ ಮುಖ್ಯ ವಿದ್ಯುತ್ ತಂತಿಗಳನ್ನು ಎಂದಿಗೂ ಮುಟ್ಟಬೇಡಿ: ಮುಖ್ಯ ವಿದ್ಯುತ್ ಪ್ರಾಣ ತೆಗೆಯಬಲ್ಲದು. ಮನೆಯ ವೈರಿಂಗ್ ಅನ್ನು ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಮಾಡುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {u} V ನ {n} ಕೋಶಗಳು, ಸ್ವಿಚ್ {s}, ಖಾಲಿ ಜಾಗದಲ್ಲಿ {m} ಇದೆ. ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆಯೇ? ಕೋಶಗಳು ಎಷ್ಟು ವೋಲ್ಟೇಜ್ ನೀಡುತ್ತವೆ?",
  "s1c":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ","s1o":"ಸ್ವಿಚ್ ತೆರೆದಿದೆ: ಮಾರ್ಗ ತುಂಡಾಗಿದೆ","s1k":"{m} ವಾಹಕ","s1i":"{m} ನಿರೋಧಕ: ವಿದ್ಯುತ್ ಇಲ್ಲ","a1on":"ಹೌದು, ಉರಿಯುತ್ತದೆ ({V} V)","a1off":"ಇಲ್ಲ, ಉರಿಯುವುದಿಲ್ಲ",
  "q2":"{x} ವಾಹಕವೇ, ನಿರೋಧಕವೇ?","s2a":"ಲೋಹಗಳು ವಾಹಕಗಳು; ಪ್ಲಾಸ್ಟಿಕ್, ರಬ್ಬರ್, ಮರ, ಗಾಜು, ಹತ್ತಿ ಅಲ್ಲ.","s2c":"ಇದು ಲೋಹದಿಂದ ಮಾಡಿದ್ದು","s2i":"ಇದು ಲೋಹವಲ್ಲ",
  "q3":"{V} V ಪಡೆಯಲು 1.5 V ನ ಎಷ್ಟು ಕೋಶಗಳನ್ನು + ಇಂದ − ಗೆ ಜೋಡಿಸಬೇಕು?","s3a":"ಕೋಶಗಳು = ಒಟ್ಟು ವೋಲ್ಟೇಜ್ ÷ 1.5","a3":"{n} ಕೋಶಗಳು",
  "q4":"ಟಾರ್ಚ್ ಉರಿಯುತ್ತಿಲ್ಲ: {f}. ಏಕೆ?","s4a":"ಕೆಲಸ ಮಾಡುವ ಕೋಶದೊಂದಿಗೆ ಪೂರ್ಣ ಮಂಡಲದಲ್ಲಿ ಮಾತ್ರ ಬಲ್ಬ್ ಉರಿಯುತ್ತದೆ.",
  "f1":"ಬಲ್ಬಿನ ತಂತು ತುಂಡಾಗಿದೆ","f2":"ಎರಡೂ ಕೋಶಗಳನ್ನು + ಗೆ + ಆಗಿ ಇಡಲಾಗಿದೆ","f3":"ಕೋಶಗಳು ಬಹಳ ಹಳೆಯವು","f4":"ಸ್ವಿಚ್ ತೆರೆದೇ ಬಿಡಲಾಗಿದೆ",
  "s41":"ತುಂಡಾದ ತಂತು ಮಾರ್ಗವನ್ನು ತುಂಡರಿಸುತ್ತದೆ","s42":"ಎರಡು ಕೋಶಗಳು ಪರಸ್ಪರ ವಿರುದ್ಧವಾಗಿ ತಳ್ಳುತ್ತವೆ","s43":"ಮುಗಿದ ಕೋಶಗಳು ಬಹುತೇಕ ವೋಲ್ಟೇಜ್ ನೀಡುವುದಿಲ್ಲ","s44":"ತೆರೆದ ಸ್ವಿಚ್ ಮಾರ್ಗವನ್ನು ತುಂಡರಿಸುತ್ತದೆ",
  "a41":"ಬಲ್ಬ್ ಬದಲಿಸಿ","a42":"+ ಗೆ − ಸೇರುವಂತೆ ಒಂದು ಕೋಶವನ್ನು ತಿರುಗಿಸಿ","a43":"ಹೊಸ ಕೋಶಗಳನ್ನು ಹಾಕಿ","a44":"ಸ್ವಿಚ್ ಮುಚ್ಚಿ",
  "c.key":"ಮಂಡಲ ಸಂಕೇತಗಳು","c.cell":"ಕೋಶ","c.lamp":"ಬಲ್ಬ್","c.swo":"ತೆರೆದ ಸ್ವಿಚ್","c.swc":"ಮುಚ್ಚಿದ ಸ್ವಿಚ್","c.wire":"ತಂತಿ","c.path":"ಮಾರ್ಗ"
 }
},
kw:{
  en:{law:["electric circuit","simple circuit","closed circuit","open circuit","conductor or insulator","conductors and insulators","circuit diagram","circuit symbol","bulb glow","switch","tester","solar cell"],
    ex:{torch:["torch","flashlight"],tester:["tester","conductor or insulator","test"],diagram:["diagram","symbol"],solar:["solar","garden light","sunlight"],room:["room light","room","switch open","switch on"]},
    param:{n:["cells"]},
    scb:["simple circuit","closed circuit","open circuit","conductor or insulator","circuit diagram","circuit symbol","solar cell","bulb glow","tester"],
    open:["switch open","open switch","switch is open","switched off","open circuit"],closed:["switch closed","closed switch","switch is closed","switched on","closed circuit"],symb:["symbol","diagram"],
    mnail:["nail"],mcoin:["coin"],mclip:["clip"],mwood:["wood","wooden","stick"],mrubber:["rubber","eraser","balloon"],mthread:["thread","cotton"]},
  es:{law:["circuito eléctrico","circuito simple","circuito cerrado","circuito abierto","conductor o aislante","conductores y aislantes","esquema de circuito","símbolos de circuito","interruptor","probador","celda solar"],
    ex:{torch:["linterna"],tester:["probador","conductor o aislante"],diagram:["esquema","símbolo"],solar:["solar","luz de jardín"],room:["luz del cuarto","cuarto"]},
    param:{n:["pilas"]},
    scb:["circuito simple","circuito cerrado","circuito abierto","conductor o aislante","esquema de circuito","símbolos de circuito","celda solar","probador","pilas"],
    open:["interruptor abierto","circuito abierto","apagado"],closed:["interruptor cerrado","circuito cerrado","encendido"],symb:["símbolo","esquema"],
    mnail:["clavo"],mcoin:["moneda"],mclip:["clip"],mwood:["madera","palito"],mrubber:["goma","globo"],mthread:["hilo","algodón"]},
  hi:{law:["विद्युत परिपथ","सरल परिपथ","बंद परिपथ","खुला परिपथ","चालक","विद्युतरोधी","परिपथ आरेख","परिपथ प्रतीक","स्विच","परीक्षित्र","सौर सेल"],
    ex:{torch:["टॉर्च"],tester:["परीक्षित्र","चालक या विद्युतरोधी"],diagram:["आरेख","प्रतीक"],solar:["सौर","बगीचा"],room:["कमरे की बत्ती","कमरे"]},
    param:{n:["सेल"]},
    scb:["सरल परिपथ","बंद परिपथ","खुला परिपथ","चालक या विद्युतरोधी","परिपथ आरेख","सौर सेल","परीक्षित्र","सेल"],
    open:["स्विच खुला","खुला परिपथ"],closed:["स्विच बंद","बंद परिपथ"],symb:["प्रतीक","आरेख"],
    mnail:["कील"],mcoin:["सिक्क"],mclip:["क्लिप"],mwood:["लकड़ी"],mrubber:["रबड़","रबर","गुब्बार"],mthread:["धागा","सूती"]},
  te:{law:["విద్యుత్ వలయ","సరళ వలయ","మూసిన వలయ","తెరచిన వలయ","వాహక","బంధక","వలయ పటం","స్విచ్","పరీక్షకం","సౌర ఘట"],
    ex:{torch:["టార్చి","టార్చ్"],tester:["పరీక్షకం","వాహకమా బంధకమా"],diagram:["పటం","గుర్తులు"],solar:["సౌర","తోట దీపం"],room:["గది దీపం","గది"]},
    param:{n:["ఘటాలు"]},
    scb:["సరళ వలయ","మూసిన వలయ","తెరచిన వలయ","వాహకమా బంధకమా","వలయ పటం","సౌర ఘట","పరీక్షకం","ఘటాలు","ఘటం"],
    open:["తెరచిన స్విచ్","స్విచ్ తెరచి","తెరచిన వలయ"],closed:["మూసిన స్విచ్","స్విచ్ మూసి","మూసిన వలయ"],symb:["గుర్తులు","పటం"],
    mnail:["మేకు"],mcoin:["నాణెం","నాణెం"],mclip:["క్లిప్"],mwood:["చెక్క"],mrubber:["రబ్బరు","బుడగ"],mthread:["దారం","నూలు"]},
  ta:{law:["எளிய மின்சுற்று","எளிய சுற்று","மூடிய சுற்று","திறந்த சுற்று","கடத்தி","காப்பான்","சுற்றுப் படம்","சுற்றுக் குறியீடு","சோதிப்பான்","சூரிய மின்கல"],
    ex:{torch:["கைவிளக்கு","டார்ச்"],tester:["சோதிப்பான்","கடத்தியா காப்பானா"],diagram:["படக் குறியீடு","குறியீடுகள்"],solar:["சூரிய","தோட்ட விளக்கு"],room:["அறை விளக்கு","அறை"]},
    param:{n:["மின்கலங்கள்"]},
    scb:["எளிய சுற்று","மூடிய சுற்று","திறந்த சுற்று","கடத்தியா காப்பானா","சுற்றுப் படம்","சூரிய மின்கல","சோதிப்பான்","மின்கலம்"],
    open:["திறந்த சாவி","சாவி திறந்த","திறந்த சுற்று"],closed:["மூடிய சாவி","சாவி மூடிய","மூடிய சுற்று"],symb:["குறியீடு"],
    mnail:["ஆணி"],mcoin:["நாணய"],mclip:["கிளிப்"],mwood:["மர"],mrubber:["ரப்பர்","பலூன்","அழிப்பான்"],mthread:["நூல்","பருத்தி"]},
  kn:{law:["ವಿದ್ಯುತ್ ಮಂಡಲ","ಸರಳ ಮಂಡಲ","ಮುಚ್ಚಿದ ಮಂಡಲ","ತೆರೆದ ಮಂಡಲ","ವಾಹಕ","ನಿರೋಧಕ","ಮಂಡಲ ನಕ್ಷೆ","ಸ್ವಿಚ್","ಪರೀಕ್ಷಕ","ಸೌರ ಕೋಶ"],
    ex:{torch:["ಟಾರ್ಚ"],tester:["ಪರೀಕ್ಷಕ","ವಾಹಕವೇ ನಿರೋಧಕವೇ"],diagram:["ನಕ್ಷೆ","ಸಂಕೇತ"],solar:["ಸೌರ","ತೋಟದ ದೀಪ"],room:["ಕೋಣೆಯ ದೀಪ","ಕೋಣೆ"]},
    param:{n:["ಕೋಶಗಳ ಸಂಖ್ಯೆ"]},
    scb:["ಸರಳ ಮಂಡಲ","ಮುಚ್ಚಿದ ಮಂಡಲ","ತೆರೆದ ಮಂಡಲ","ವಾಹಕವೇ ನಿರೋಧಕವೇ","ಮಂಡಲ ನಕ್ಷೆ","ಸೌರ ಕೋಶ","ಪರೀಕ್ಷಕ"],
    open:["ಸ್ವಿಚ್ ತೆರೆದ","ತೆರೆದ ಮಂಡಲ"],closed:["ಸ್ವಿಚ್ ಮುಚ್ಚಿದ","ಮುಚ್ಚಿದ ಮಂಡಲ"],symb:["ಸಂಕೇತ","ನಕ್ಷೆ"],
    mnail:["ಮೊಳೆ"],mcoin:["ನಾಣ್ಯ"],mclip:["ಕ್ಲಿಪ್"],mwood:["ಮರ"],mrubber:["ರಬ್ಬರ್","ಬಲೂನ"],mthread:["ದಾರ","ಹತ್ತಿ"]}
}
});
})(window.TB);
