// Electrochemical Cells (EMF) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='galvanic', tx=TB.tr(ID);
const WJ='⁠';   // word joiner: keeps formulas such as Mn⁠O₂ from reading as one word
// per example: electrode symbols, electrode potentials E₋ (anode) and E₊ (cathode) in V, internal resistance per cell (Ω), colours
const D={aa:{an:'Zn',ca:'Mn'+WJ+'O₂',ea:-1.25,ec:0.25,r:0.15,c1:'#9e9e9e',c2:'#3e2723'},lead:{an:'Pb',ca:'Pb'+WJ+'O₂',ea:-0.36,ec:1.69,r:0.005,c1:'#78909c',c2:'#5d4037'},
  lemon:{an:'Zn',ca:'Cu',ea:-0.76,ec:0.34,r:300,c1:'#b0bec5',c2:'#e67e22'},liion:{an:'Li'+WJ+'C₆',ca:'Li'+WJ+'Co'+WJ+'O₂',ea:-2.9,ec:0.8,r:0.05,c1:'#424242',c2:'#1e88e5'},
  fuel:{an:'H₂',ca:'O₂',ea:0,ec:1.23,r:0.01,c1:'#90a4ae',c2:'#90a4ae'},clock:{an:'Zn',ca:'Mn'+WJ+'O₂',ea:-0.76,ec:0.74,r:0.3,c1:'#9e9e9e',c2:'#212121'}};
const jf=f=>f.replace(/([A-Za-z])(?=[A-Z])/g,'$1'+WJ);
// cell notation: anode | electrolyte | cathode (| = phase boundary, ‖ = salt bridge)
const CN={aa:jf('Zn(s) | ZnO(s) | KOH(aq) | MnO₂(s) | C(s)'),lead:jf('Pb(s) | PbSO₄(s) | H₂SO₄(aq) | PbO₂(s) | Pb(s)'),lemon:'Zn(s) | Zn²⁺(aq) ‖ H⁺(aq) | H₂(g) | Cu(s)',
  liion:jf('C₆Li(s) | Li⁺ (electrolyte) | LiCoO₂(s)').replace('electrolyte','…'),fuel:jf('Pt | H₂(g) | KOH(aq) | O₂(g) | Pt'),clock:jf('Zn(s) | NH₄Cl(aq), ZnCl₂(aq) | MnO₂(s) | C(s)')};
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const amp=I=>I<0.1?fmt(I*1000)+' mA':fmt(I)+' A';
function info(p,ex){ const d=D[ex.id]||D.aa, E=d.ec-d.ea, Et=p.n*E, rt=p.n*d.r, I=Et/(p.R+rt), V=I*p.R; return {d,E,Et,rt,I,V,W:V*I}; }
TB.topic({
id:ID, subj:'chem', ord:35,
hint:["ohm"],
route:[{kw:'fc', s:14},{re:'galvanic|voltaic|electrochemical cell|electrode potential|lemon (cell|batter)|lemons?\\b.{0,20}series|lead[- ]acid|li-?ion|lithium[- ]ion|\\baa (cell|batter)|emf of (a|the|one) (cell|batter)|cell emf|battery emf|pila de limón|plomo[- ]ácido|iones de litio|celda (galvánica|electroquímica)|pila galvánica|potencial de electrodo', kw:'rb', s:10}],
formula:'E = E₊ − E₋ · I = E ÷ (R + r)',
params:{ n:{l:'p.n',u:'',min:1,max:12,step:1}, R:{l:'p.R',u:'Ω',min:0.5,max:1000,step:0.5,kind:'ohm'} },
examples:[
  {id:'aa',set:{n:2,R:10}},
  {id:'lead',set:{n:6,R:2}},
  {id:'lemon',set:{n:4,R:1000}},
  {id:'liion',set:{n:1,R:5}},
  {id:'fuel',set:{n:10,R:2}},
  {id:'clock',set:{n:1,R:100}}
],
calc(p){ return {n:p.n,R:p.R}; },
vals(p,r,ex){ const I=info(p,ex), d=I.d;
  return [[tx('v.an'),tx(ex.id+'.an')],[tx('v.ca'),tx(ex.id+'.ca')],['E₊ − E₋',fmt(d.ec)+' − ('+fmt(d.ea)+') = '+fmt(I.E)+' V'],[tx('v.Et',{n:p.n}),fmt(I.Et)+' V'],
    [tx('v.r'),fmt(I.rt)+' Ω'],[tx('v.I'),amp(I.I)],[tx('v.V'),fmt(I.V)+' V'],[tx('v.W'),fmt(I.W)+' W'],[tx('v.cn'),CN[ex.id]||CN.aa]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p,ex), d=I.d, n=p.n, R=fmt(p.R), an=tx(ex.id+'.an'), ca=tx(ex.id+'.ca'), out=[], S=(k,v)=>tx('sw.'+k,v), id=['aa','lead','lemon','liion','fuel','clock'].includes(ex.id)?ex.id:'aa';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); electrode names come from the topic's *.an / *.ca keys.
  out.push(S('ex_'+id)+' '+S(n>1?'boardN':'board1',{n,r:R}));
  out.push(S('idea',{an,ca}));
  out.push(S('emf',{ec:fmt(d.ec),ea:fmt(d.ea).replace('-','−'),e:fmt(I.E)})+(n>1?' '+S('series',{n,e:fmt(I.E),et:fmt(I.Et)}):''));
  out.push(S(I.I<0.1?'curM':'cur',{et:fmt(I.Et),r:R,rt:fmt(I.rt),i:amp(I.I),v:fmt(I.V)})+(I.rt>p.R?' '+S('waste'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p,ex), d=I.d;
  return [tx('t1',{an:tx(ex.id+'.an'),ca:tx(ex.id+'.ca')}),tx('t2',{ec:fmt(d.ec),ea:fmt(d.ea),E:fmt(I.E),n:p.n,Et:fmt(I.Et)}),
    tx('t3',{R:fmt(p.R),rt:fmt(I.rt),Et:fmt(I.Et),I:amp(I.I),V:fmt(I.V)}),tx('t4.'+ex.id),tx('t5',{cn:CN[ex.id]||CN.aa,E:fmt(I.E)}),tx('t6',{E:fmt(I.E)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p,ex), d=I.d;
  label(c,'E = '+fmt(d.ec)+' − ('+fmt(d.ea)+') = '+fmt(I.E)+' V',300,28,THEME.gold,19);
  // the cell body, styled per example
  const bx=250, by=250, bw=420, bh=210, ax=bx+90, cx=bx+bw-90;
  if(ex.id==='aa'){ c.fillStyle='#37474f'; rr(c,bx,by,bw,bh,40); c.fill(); c.fillStyle='#c0a060'; c.fillRect(bx+bw,by+bh/2-24,16,48); c.fillStyle='rgba(255,193,7,0.25)'; rr(c,bx+14,by+14,bw-28,bh-28,30); c.fill(); }
  else if(ex.id==='lead'){ c.fillStyle='#263238'; rr(c,bx,by,bw,bh,10); c.fill(); for(let i=0;i<6;i++){ c.fillStyle='#455a64'; c.fillRect(bx+20+i*66,by-14,40,14); }
    c.fillStyle='rgba(144,202,249,0.25)'; rr(c,bx+14,by+20,bw-28,bh-34,6); c.fill(); }
  else if(ex.id==='lemon'){ c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(bx+bw/2,by+bh/2+10,bw/2,bh/2,0,0,7); c.fill(); c.fillStyle='#f9a825'; c.beginPath(); c.ellipse(bx+bw-10,by+bh/2+10,18,12,0,0,7); c.fill(); }
  else if(ex.id==='fuel'){ c.fillStyle='#455a64'; rr(c,bx,by,bw,bh,16); c.fill(); c.fillStyle='rgba(129,212,250,0.3)'; rr(c,bx+120,by+14,bw-240,bh-28,8); c.fill();
    [[ax-50,'H₂'],[cx+50,'O₂']].forEach(([x,g])=>{ c.fillStyle='#cfd8dc'; c.fillRect(x-8,by-26,16,26); for(let k=0;k<4;k++){ const u=t>=999?0.5:((t*0.7+k/4)%1); c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(x+(k%2?5:-5),by+bh-u*(bh-30),5,0,7); c.fill(); } label(c,g,x,by-40,THEME.ink,13); }); }
  else if(ex.id==='clock'){ c.fillStyle='#5d4037'; rr(c,bx,by,bw,bh,40); c.fill(); c.fillStyle='#8d6e63'; rr(c,bx+14,by+14,bw-28,bh-28,30); c.fill(); c.fillStyle='#212121'; c.fillRect(cx-6,by-10,12,20); }
  else { c.fillStyle='#b0bec5'; rr(c,bx,by,bw,bh,22); c.fill(); c.fillStyle='rgba(30,136,229,0.2)'; rr(c,bx+14,by+14,bw-28,bh-28,16); c.fill(); }
  // electrodes
  c.fillStyle=d.c1; c.fillRect(ax-14,by+20,28,bh-40); c.fillStyle=d.c2; c.fillRect(cx-14,by+20,28,bh-40);
  c.fillStyle='#fff'; c.font='900 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('−',ax,by+34); c.fillText('+',cx,by+34);
  label(c,d.an,ax,by+bh/2,THEME.ink,15); label(c,d.ca,cx,by+bh/2,THEME.ink,15);
  label(c,tx('c.an'),ax,by+bh-26,THEME.vel,13); label(c,tx('c.ca'),cx,by+bh-26,THEME.force,13);
  // ions drifting in the electrolyte (positive ions toward the cathode)
  for(let i=0;i<6;i++){ const u=((t*0.3+i/6)%1); c.fillStyle=THEME.good; c.globalAlpha=0.8; c.beginPath(); c.arc(ax+30+u*(cx-ax-60),by+70+i*16,5,0,7); c.fill(); }
  c.globalAlpha=1;
  // wire, load and electrons from the anode round to the cathode
  const top=118, pts=[[ax,by+20],[ax,top],[cx,top],[cx,by+20]], seg=[], Ls=[0];
  for(let i=1;i<pts.length;i++){ const L=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(L); Ls.push(Ls[i-1]+L); }
  c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach(q=>c.lineTo(...q)); c.stroke();
  const lx=(ax+cx)/2, glow=clamp(I.W/3,0.15,1);
  if(ex.id==='lemon'||ex.id==='aa'){ c.fillStyle='rgba(255,235,59,'+glow+')'; c.beginPath(); c.arc(lx,top,26,0,7); c.fill(); c.fillStyle=ex.id==='lemon'?'#e53935':'#fffde7'; c.beginPath(); c.arc(lx,top,13,0,7); c.fill(); }
  else if(ex.id==='lead'){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(lx,top,24,0,7); c.fill(); c.fillStyle='rgba(255,253,231,'+glow+')'; c.beginPath(); c.moveTo(lx+20,top-14); c.lineTo(lx+110,top-40); c.lineTo(lx+110,top+40); c.lineTo(lx+20,top+14); c.fill(); }
  else if(ex.id==='fuel'){ const a=t>=999?0.4:t*(2+8*glow); c.fillStyle='#eceff1'; c.beginPath(); c.arc(lx,top,26,0,7); c.fill(); c.strokeStyle='#1565c0'; c.lineWidth=5;
    for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(lx,top); c.lineTo(lx+22*Math.cos(a+k*2.09),top+22*Math.sin(a+k*2.09)); c.stroke(); } }
  else if(ex.id==='clock'){ const a=t>=999?1:t*0.8; c.fillStyle='#fffde7'; c.beginPath(); c.arc(lx,top,28,0,7); c.fill(); c.strokeStyle='#212121'; c.lineWidth=3; c.beginPath(); c.arc(lx,top,28,0,7); c.stroke();
    c.beginPath(); c.moveTo(lx,top); c.lineTo(lx+20*Math.sin(a),top-20*Math.cos(a)); c.moveTo(lx,top); c.lineTo(lx+12*Math.sin(a/12),top-12*Math.cos(a/12)); c.stroke(); }
  else { c.fillStyle='#212121'; rr(c,lx-24,top-40,48,80,8); c.fill(); c.fillStyle='rgba(100,181,246,'+(0.4+0.6*glow)+')'; rr(c,lx-19,top-33,38,62,4); c.fill(); }
  const sp=clamp(0.15+0.12*Math.log10(1+I.I*1000),0.05,0.6), tot=Ls[Ls.length-1];
  for(let k=0;k<10;k++){ let s=((t*sp+k/10)%1)*tot, i=0; while(i<seg.length-1&&s>Ls[i+1]) i++; const f=(s-Ls[i])/seg[i];
    const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*f, y=pts[i][1]+(pts[i+1][1]-pts[i][1])*f; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  label(c,tx('c.e'),ax-10,(top+by)/2,THEME.vel,14,'right');
  label(c,'R = '+fmt(p.R)+' Ω',lx,top-56,THEME.ink,15);
  // cells in series along the bottom
  const n=p.n, w=Math.min(56,620/n); for(let i=0;i<n;i++){ const x=30+i*w, on=t>=999||i<=Math.floor((t*2)%(n+2)); c.fillStyle=on?THEME.good:THEME.muted; rr(c,x,494,w-8,26,6); c.fill(); c.fillStyle=THEME.ink; c.fillRect(x+w-8,500,4,14); }
  label(c,CN[ex.id]||CN.aa,460,477,THEME.muted,13);
  label(c,tx('c.series',{n,Et:fmt(I.Et)}),30+Math.min(n*w,620)+14,507,THEME.good,14,'left');
  readout(c,[tx('c.Et',{Et:fmt(I.Et)}),tx('c.r',{rt:fmt(I.rt)}),'I = '+amp(I.I),'V = '+fmt(I.V)+' V'],700,250);
},
problems(p,r,ex){
  const I=info(p,ex), d=I.d;
  const cur={from:true,q:tx('q1',{n:p.n,ec:fmt(d.ec),ea:fmt(d.ea),r:fmt(d.r),R:fmt(p.R)}),
    steps:[`E = ${fmt(d.ec)} − (${fmt(d.ea)}) = ${fmt(I.E)} V`,`${p.n} × ${fmt(I.E)} = ${fmt(I.Et)} V`,`I = ${fmt(I.Et)} ÷ (${fmt(p.R)} + ${fmt(I.rt)}) = ${amp(I.I)}`,`V = I × R = ${fmt(I.V)} V`],
    ans:tx('a1',{Et:fmt(I.Et),I:amp(I.I),V:fmt(I.V)})};
  const pr=pick([['Mg',-2.37,'Cu',0.34],['Zn',-0.76,'Ag',0.80],['Fe',-0.44,'Cu',0.34],['Zn',-0.76,'Cu',0.34]]), E2=pr[3]-pr[1];
  const q2={q:tx('q2',{a:pr[0],ea:fmt(pr[1]),b:pr[2],eb:fmt(pr[3])}),steps:[tx('s2a',{a:pr[0]}),`E = ${fmt(pr[3])} − (${fmt(pr[1])}) = ${fmt(E2)} V`],ans:tx('a2',{E:fmt(E2),a:pr[0]})};
  const V3=pick([3,4.5,6,9]);
  const q3={q:tx('q3',{V:fmt(V3)}),steps:[`n = ${fmt(V3)} ÷ 1.5`,`n = ${fmt(V3/1.5)}`],ans:tx('a3',{n:fmt(V3/1.5)})};
  const R4=pick([0.04,0.06,0.1]);
  const q4={q:tx('q4',{R:fmt(R4)}),steps:[`I = 12 ÷ (${fmt(R4)} + 0.02)`,`I = 12 ÷ ${fmt(R4+0.02)} = ${fmt(12/(R4+0.02))} A`],ans:fmt(12/(R4+0.02))+' A'};
  // cell notation
  const c5=pick([['Zn',-0.76,'Cu',0.34],['Mg',-2.37,'Ag',0.80],['Fe',-0.44,'Ag',0.80],['Ni',-0.25,'Cu',0.34],['Zn',-0.76,'Ag',0.80]]), z5={Zn:2,Mg:2,Fe:2,Ni:2,Cu:2,Ag:1};
  const n5=`${c5[0]}(s) | ${c5[0]}²⁺(aq) ‖ ${c5[2]}${z5[c5[2]]>1?'²⁺':'⁺'}(aq) | ${c5[2]}(s)`;
  const q5={q:tx('q5',{a:c5[0],ea:fmt(c5[1]),b:c5[2],eb:fmt(c5[3])}),steps:[tx('s5a',{a:c5[0],b:c5[2]}),n5,`E = E₊ − E₋ = ${fmt(c5[3])} − (${fmt(c5[1])}) = ${fmt(c5[3]-c5[1])} V`],ans:n5+' · '+fmt(c5[3]-c5[1])+' V'};
  // galvanic vs electrolytic: recharging needs more than the EMF
  const n6=pick([3,6]), E6=2.05*n6;
  const q6={q:tx('q6',{n:n6}),steps:[`E = ${n6} × 2.05 = ${fmt(E6)} V`,tx('s6b',{E:fmt(E6)})],ans:tx('a6',{E:fmt(E6)})};
  // fuel cell stack
  const V7=pick([12,24,48]), nc=Math.ceil(V7/0.7);
  const q7={q:tx('q7',{V:V7}),steps:['2H₂ + O₂ → 2H₂O · E° = 1.23 V',tx('s7b',{V:V7,n:nc})],ans:tx('a7',{n:nc})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW, d=D[x.ex.id]||D.aa, E=d.ec-d.ea; let gotN=false;
  nums.forEach(n=>{ const a=after(x,n); if(!n.kind&&starts(a,KW.cells)){ setP('n',n.v); n.kind='used'; gotN=true; } });
  nums.forEach(n=>{ if(n.kind==='ohm') setP('R',n.v*n.f);
    else if(n.kind==='volt'&&!gotN){ const k=clamp(Math.round(n.v*n.f/E),1,12); setP('n',k,tx('und.n',{V:fmt(n.v*n.f),n:k})); gotN=true; } }); },
tests:[
  ["en","2 AA batteries in a torch with a 10 ohm bulb","aa",{"n":2,"R":10}],
  ["en","12 V lead-acid car battery powering 2 ohm headlights","lead",{"n":6,"R":2}],
  ["en","lemon cell school demo: 4 lemons in series lighting an LED of 1000 ohm","lemon",{"n":4,"R":1000}],
  ["en","phone Li-ion battery 3.7 V into a 5 ohm load","liion",{"n":1,"R":5}],
  ["es","pila de limón: 4 limones en serie, demostración en clase","lemon",{"n":4}],
  ["hi","मोबाइल की लिथियम-आयन बैटरी 3.7 वोल्ट, विद्युत रासायनिक सेल","liion",{"n":1}],
  ["te","కారు సీస-ఆమ్ల బ్యాటరీ 12 వోల్ట్","lead",{"n":6}],
  ["ta","எலுமிச்சை மின்கலம்: 4 எலுமிச்சைகள், பள்ளிச் செய்முறை","lemon",{"n":4}],
  ["kn","ಟಾರ್ಚ್‌ನಲ್ಲಿ 2 AA ಸೆಲ್‌ಗಳು, ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಕೋಶ","aa",{"n":2}],
  ["en","hydrogen fuel cell bus: 10 cells in series driving a 2 ohm motor","fuel",{"n":10,"R":2}],
  ["en","Leclanche dry cell in a wall clock, 100 ohm, cell notation","clock",{"n":1,"R":100}],
  ["es","autobús con pila de combustible de hidrógeno: 10 celdas en serie","fuel",{"n":10}],
  ["es","pila seca de Leclanché en un reloj de pared","clock",{"n":1}],
  ["hi","हाइड्रोजन ईंधन सेल बस: श्रेणी में 10 सेल","fuel",{"n":10}],
  ["hi","दीवार घड़ी में शुष्क सेल, सेल का निरूपण","clock",{"n":1}],
  ["te","హైడ్రోజన్ ఇంధన ఘటం బస్సు: శ్రేణిలో 10 ఘటాలు","fuel",{"n":10}],
  ["te","గోడ గడియారంలో పొడి ఘటం","clock",{"n":1}],
  ["ta","ஹைட்ரஜன் எரிபொருள் மின்கலப் பேருந்து: தொடரில் 10 மின்கலங்கள்","fuel",{"n":10}],
  ["ta","சுவர்க் கடிகாரத்தில் உலர் மின்கலம்","clock",{"n":1}],
  ["kn","ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶದ ಬಸ್: ಸರಣಿಯಲ್ಲಿ 10 ಕೋಶಗಳು","fuel",{"n":10}],
  ["kn","ಗೋಡೆ ಗಡಿಯಾರದಲ್ಲಿ ಒಣ ಕೋಶ","clock",{"n":1}]
],
i18n:{
 en:{
   "sw.ex_aa":"A torch runs on AA cells.","sw.ex_lead":"A car starts with a lead–acid battery (it holds acid: only trained people open it).","sw.ex_lemon":"A lemon cell, set up by a teacher (never eat the lemon afterwards).","sw.ex_liion":"A phone runs on a lithium-ion battery (a swollen battery goes to an adult, never pressed).","sw.ex_fuel":"A city bus runs on hydrogen fuel cells.","sw.ex_clock":"A wall clock runs on a dry cell.","sw.board1":"On the board: 1 cell, powering a load of {r} Ω (ohms: how hard it is for current to flow).","sw.boardN":"On the board: {n} cells in a row, powering a load of {r} Ω (ohms: how hard it is for current to flow).","sw.idea":"A <b>cell</b> turns a chemical reaction into electricity. The {an} side gives away electrons (tiny charged particles); they flow through the wire to the {ca} side, powering the device on the way.","sw.emf":"Each cell pushes {ec} − ({ea}) = <b>{e} V</b> (volts: the electric push).","sw.series":"Cells in a row add up: {n} × {e} = <b>{et} V</b>.","sw.waste":"The cells' own resistance is bigger than the load's, so most of the push is wasted inside them.","sw.try":"Try it: add more cells in a row and watch the voltage and the current grow.","sw.cur":"Current = push ÷ all the resistance: {et} ÷ ({r} + {rt} inside the cells) = <b>{i}</b>, and the load gets {v} V.","sw.curM":"Current = push ÷ all the resistance: {et} ÷ ({r} + {rt} inside the cells) = <b>{i}</b> (milliamps: thousandths of an amp), and the load gets {v} V.",
  "name":"Electrochemical Cells (EMF)","short":"E = E₊ − E₋",
  "fsub":"a cell turns a redox reaction into electricity: the anode (−) is oxidised and gives electrons, they flow through the wire to the cathode (+); cells in series add their EMFs",
  "idea":"Two different electrodes in an electrolyte make a cell. The more reactive one gives up electrons (oxidation at the anode); they travel through the outside circuit to the other electrode (reduction at the cathode) while ions move inside. The EMF is the difference of the two electrode potentials; the cell's own internal resistance takes a share of the voltage.",
  "p.n":"cells in series","p.R":"load resistance",
  "ex.aa":"🔦 AA cells in a torch","ex.lead":"🚗 Car lead–acid battery","ex.lemon":"🍋 Lemon cell (school demo only)","ex.liion":"📱 Phone Li-ion battery",
  "aa.an":"zinc","aa.ca":"manganese dioxide","lead.an":"lead","lead.ca":"lead dioxide","lemon.an":"zinc","lemon.ca":"copper","liion.an":"graphite with lithium","liion.ca":"lithium cobalt oxide",
  "v.an":"anode (−), oxidised","v.ca":"cathode (+), reduced","v.Et":"EMF of {n} cells","v.r":"internal resistance","v.I":"current","v.V":"voltage across the load","v.W":"power to the load",
  "t1":"Electrons leave the {an} anode (−), which is oxidised, and flow through the wire to the {ca} cathode (+), where reduction happens.",
  "t2":"EMF of one cell = E₊ − E₋ = {ec} − ({ea}) = {E} V; {n} in series give {Et} V.",
  "t3":"With a {R} Ω load and {rt} Ω inside the cells: I = {Et} ÷ ({R} + {rt}) = {I}, so the load gets {V} V.",
  "t4.aa":"An alkaline AA cell gives 1.5 V; two in series make 3 V for a torch. Recycle used cells and never throw them in a fire.",
  "t4.lead":"A car battery is six 2 V lead–acid cells in series = 12 V. Its tiny internal resistance lets it give hundreds of amps to the starter motor. It holds acid: only trained people open or refill it.",
  "t4.lemon":"School demo only, set up by the teacher: zinc and copper strips in a lemon give about 0.9 V. The lemon's large internal resistance allows only a tiny current, enough for an LED or a clock, never a bulb. Do not eat the lemon afterwards.",
  "t4.liion":"A phone Li-ion cell gives about 3.7 V. Lithium ions move inside while electrons go round the circuit, and charging pushes them back. A swollen or damaged battery must be given to an adult, never pressed or pierced.",
  "q1":"On the board: {n} cells, each with E₊ = {ec} V and E₋ = {ea} V and {r} Ω inside, drive a {R} Ω load. Find the EMF, the current and the voltage across the load.",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"A cell is made from {a} (E = {ea} V) and {b} (E = {eb} V). What is its EMF, and which metal is the anode (−)?",
  "s2a":"The more negative metal, {a}, gives up electrons: it is the anode.",
  "a2":"{E} V; {a} is the anode",
  "q3":"A toy needs {V} V. How many 1.5 V cells must be joined in series?",
  "a3":"{n} cells",
  "q4":"A 12 V car battery has an internal resistance of 0.02 Ω. The starter motor has a resistance of {R} Ω. What current flows?",
  "und.n":"{V} V → {n} cells",
  "c.an":"anode (−) · oxidation","c.ca":"cathode (+) · reduction","c.e":"e⁻ ↑","c.series":"{n} in series = {Et} V","c.Et":"EMF: {Et} V","c.r":"inside: {rt} Ω",
  "ex.fuel":"🚌 Hydrogen fuel cell bus",
  "ex.clock":"🕰️ Dry cell in a wall clock",
  "fuel.an":"hydrogen on platinum",
  "fuel.ca":"oxygen on platinum",
  "clock.an":"zinc can",
  "clock.ca":"manganese dioxide round a carbon rod",
  "v.cn":"cell notation",
  "t5":"Cell notation: {cn}. The anode goes on the left and the cathode on the right; | marks a phase boundary and ‖ a salt bridge. E(cell) = E(right) − E(left) = {E} V.",
  "t6":"Galvanic or electrolytic? Here a spontaneous redox reaction (ΔG < 0) makes {E} V of electricity: a galvanic cell. In an electrolytic cell an outside supply bigger than the E⁠M⁠F forces the reaction backwards, as when a battery is charged or a spoon is silver-plated.",
  "t4.fuel":"A fuel cell is fed all the time: hydrogen at the anode, oxygen from air at the cathode, with K⁠O⁠H solution or a polymer membrane between. 2H₂ + O₂ → 2H₂O gives 1.23 V per cell (about 0.7 V while working) and only water comes out. Apollo spacecraft used them; some city buses do today. Hydrogen is handled only by trained engineers.",
  "t4.clock":"The Leclanché dry cell: a zinc can (anode), a moist paste of N⁠H₄Cl and Zn⁠Cl₂, and a carbon rod packed in Mn⁠O₂ (cathode) give about 1.5 V. It is called dry because the electrolyte is a paste that cannot spill. It cannot be recharged: recycle it.",
  "q5":"Write the cell notation for a cell made from {a} (E° = {ea} V) and {b} (E° = {eb} V), and find its E⁠M⁠F.",
  "s5a":"{a} is more negative, so it is the anode and goes on the left; {b} is the cathode on the right",
  "q6":"A lead–acid battery has {n} cells of 2.05 V each. What must the charger do to recharge it?",
  "s6b":"Charging is electrolysis: the charger must push more than {E} V the opposite way",
  "a6":"more than {E} V, in reverse (electrolytic cell)",
  "q7":"A hydrogen fuel cell gives about 0.7 V per cell while working. How many cells in series does a {V} V bus system need?",
  "s7b":"n = {V} ÷ 0.7 → round up to {n}",
  "a7":"{n} cells"
 },
 es:{
   "sw.ex_aa":"Una linterna funciona con pilas AA.","sw.ex_lead":"Un coche arranca con una batería de plomo-ácido (contiene ácido: solo personas formadas la abren).","sw.ex_lemon":"Una pila de limón, montada por un profesor (nunca te comas el limón después).","sw.ex_liion":"Un teléfono funciona con una batería de iones de litio (una batería hinchada se entrega a un adulto, nunca se aprieta).","sw.ex_fuel":"Un autobús urbano funciona con pilas de combustible de hidrógeno.","sw.ex_clock":"Un reloj de pared funciona con una pila seca.","sw.board1":"En la pizarra: 1 pila, que alimenta una carga de {r} Ω (ohmios: lo difícil que es para la corriente pasar).","sw.boardN":"En la pizarra: {n} pilas en fila, que alimentan una carga de {r} Ω (ohmios: lo difícil que es para la corriente pasar).","sw.idea":"Una <b>pila</b> convierte una reacción química en electricidad. El lado de {an} cede electrones (partículas diminutas con carga); fluyen por el cable hasta el lado de {ca} y alimentan el aparato por el camino.","sw.emf":"Cada pila empuja {ec} − ({ea}) = <b>{e} V</b> (voltios: el empuje eléctrico).","sw.series":"Las pilas en fila se suman: {n} × {e} = <b>{et} V</b>.","sw.waste":"La resistencia propia de las pilas es mayor que la de la carga, así que la mayor parte del empuje se pierde dentro de ellas.","sw.try":"Pruébalo: añade más pilas en fila y mira cómo crecen el voltaje y la corriente.","sw.cur":"Corriente = empuje ÷ toda la resistencia: {et} ÷ ({r} + {rt} dentro de las pilas) = <b>{i}</b>, y la carga recibe {v} V.","sw.curM":"Corriente = empuje ÷ toda la resistencia: {et} ÷ ({r} + {rt} dentro de las pilas) = <b>{i}</b> (miliamperios: milésimas de amperio), y la carga recibe {v} V.",
  "name":"Pilas electroquímicas (FEM)","short":"E = E₊ − E₋",
  "fsub":"una pila convierte una reacción redox en electricidad: el ánodo (−) se oxida y cede electrones, que van por el cable al cátodo (+); las pilas en serie suman sus FEM",
  "idea":"Dos electrodos distintos en un electrolito forman una pila. El más reactivo cede electrones (oxidación en el ánodo); viajan por el circuito exterior hasta el otro electrodo (reducción en el cátodo) mientras los iones se mueven dentro. La FEM es la diferencia de los dos potenciales de electrodo; la resistencia interna de la pila se queda con parte del voltaje.",
  "p.n":"pilas en serie","p.R":"resistencia de la carga",
  "ex.aa":"🔦 Pilas AA en una linterna","ex.lead":"🚗 Batería de plomo-ácido del coche","ex.lemon":"🍋 Pila de limón (solo demostración en clase)","ex.liion":"📱 Batería de iones de litio del teléfono",
  "aa.an":"zinc","aa.ca":"dióxido de manganeso","lead.an":"plomo","lead.ca":"dióxido de plomo","lemon.an":"zinc","lemon.ca":"cobre","liion.an":"grafito con litio","liion.ca":"óxido de litio y cobalto",
  "v.an":"ánodo (−), se oxida","v.ca":"cátodo (+), se reduce","v.Et":"FEM de {n} pilas","v.r":"resistencia interna","v.I":"corriente","v.V":"voltaje en la carga","v.W":"potencia en la carga",
  "t1":"Los electrones salen del ánodo de {an} (−), que se oxida, y van por el cable al cátodo de {ca} (+), donde ocurre la reducción.",
  "t2":"FEM de una pila = E₊ − E₋ = {ec} − ({ea}) = {E} V; {n} en serie dan {Et} V.",
  "t3":"Con una carga de {R} Ω y {rt} Ω dentro de las pilas: I = {Et} ÷ ({R} + {rt}) = {I}, y la carga recibe {V} V.",
  "t4.aa":"Una pila alcalina AA da 1.5 V; dos en serie dan 3 V para una linterna. Recicla las pilas usadas y nunca las tires al fuego.",
  "t4.lead":"La batería del coche son seis celdas de plomo-ácido de 2 V en serie = 12 V. Su resistencia interna tan pequeña le permite dar cientos de amperios al motor de arranque. Tiene ácido: solo personal capacitado la abre o rellena.",
  "t4.lemon":"Solo como demostración en clase, preparada por el docente: tiras de zinc y cobre en un limón dan unos 0.9 V. Su gran resistencia interna solo deja pasar una corriente diminuta, suficiente para un LED o un reloj, nunca para una bombilla. No comas el limón después.",
  "t4.liion":"Una celda de iones de litio de teléfono da unos 3.7 V. Los iones de litio se mueven dentro mientras los electrones recorren el circuito, y al cargar vuelven atrás. Una batería hinchada o dañada se entrega a un adulto; nunca se aprieta ni se perfora.",
  "q1":"En la pizarra: {n} pilas, cada una con E₊ = {ec} V, E₋ = {ea} V y {r} Ω internos, alimentan una carga de {R} Ω. Halla la FEM, la corriente y el voltaje en la carga.",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"Una pila se forma con {a} (E = {ea} V) y {b} (E = {eb} V). ¿Cuál es su FEM y qué metal es el ánodo (−)?",
  "s2a":"El metal más negativo, {a}, cede electrones: es el ánodo.",
  "a2":"{E} V; el ánodo es {a}",
  "q3":"Un juguete necesita {V} V. ¿Cuántas pilas de 1.5 V hay que poner en serie?",
  "a3":"{n} pilas",
  "q4":"Una batería de coche de 12 V tiene una resistencia interna de 0.02 Ω. El motor de arranque tiene {R} Ω. ¿Qué corriente circula?",
  "und.n":"{V} V → {n} pilas",
  "c.an":"ánodo (−) · oxidación","c.ca":"cátodo (+) · reducción","c.e":"e⁻ ↑","c.series":"{n} en serie = {Et} V","c.Et":"FEM: {Et} V","c.r":"interna: {rt} Ω",
  "ex.fuel":"🚌 Autobús con pila de combustible de hidrógeno",
  "ex.clock":"🕰️ Pila seca en un reloj de pared",
  "fuel.an":"hidrógeno sobre platino",
  "fuel.ca":"oxígeno sobre platino",
  "clock.an":"vaso de cinc",
  "clock.ca":"dióxido de manganeso alrededor de una barra de carbono",
  "v.cn":"notación de la pila",
  "t5":"Notación de la pila: {cn}. El ánodo va a la izquierda y el cátodo a la derecha; | marca un límite de fase y ‖ un puente salino. E(pila) = E(derecha) − E(izquierda) = {E} V.",
  "t6":"¿Galvánica o electrolítica? Aquí una reacción redox espontánea (ΔG < 0) produce {E} V de electricidad: una pila galvánica. En una celda electrolítica una fuente externa mayor que la F⁠E⁠M obliga a la reacción a ir al revés, como al cargar una batería o platear una cuchara.",
  "t4.fuel":"Una pila de combustible se alimenta todo el tiempo: hidrógeno en el ánodo y oxígeno del aire en el cátodo, con disolución de K⁠O⁠H o una membrana de polímero entre ellos. 2H₂ + O₂ → 2H₂O da 1.23 V por celda (unos 0.7 V en marcha) y solo sale agua. Las naves Apolo las usaban; hoy algunos autobuses también. El hidrógeno solo lo manejan ingenieros formados.",
  "t4.clock":"La pila seca de Leclanché: un vaso de cinc (ánodo), una pasta húmeda de N⁠H₄Cl y Zn⁠Cl₂ y una barra de carbono rodeada de Mn⁠O₂ (cátodo) dan unos 1.5 V. Se llama seca porque el electrolito es una pasta que no se derrama. No se puede recargar: recíclala.",
  "q5":"Escribe la notación de una pila hecha con {a} (E° = {ea} V) y {b} (E° = {eb} V) y halla su F⁠E⁠M.",
  "s5a":"{a} es más negativo: es el ánodo y va a la izquierda; {b} es el cátodo, a la derecha",
  "q6":"Una batería de plomo-ácido tiene {n} celdas de 2.05 V cada una. ¿Qué debe hacer el cargador para recargarla?",
  "s6b":"Cargar es una electrólisis: el cargador debe empujar más de {E} V en sentido contrario",
  "a6":"más de {E} V, al revés (celda electrolítica)",
  "q7":"Una pila de combustible de hidrógeno da unos 0.7 V por celda en marcha. ¿Cuántas celdas en serie necesita un sistema de {V} V de un autobús?",
  "s7b":"n = {V} ÷ 0.7 → redondea hacia arriba: {n}",
  "a7":"{n} celdas"
 },
 hi:{
   "sw.ex_aa":"एक टॉर्च AA सेलों से चलती है।","sw.ex_lead":"कार सीसा-अम्ल बैटरी से चालू होती है (इसमें अम्ल होता है: इसे सिर्फ़ प्रशिक्षित लोग खोलते हैं)।","sw.ex_lemon":"शिक्षक द्वारा बनाया गया नींबू सेल (बाद में नींबू कभी मत खाना)।","sw.ex_liion":"फ़ोन लिथियम-आयन बैटरी से चलता है (फूली हुई बैटरी किसी बड़े को दो, उसे कभी दबाओ मत)।","sw.ex_fuel":"एक शहरी बस हाइड्रोजन ईंधन सेलों से चलती है।","sw.ex_clock":"दीवार घड़ी एक शुष्क सेल से चलती है।","sw.board1":"बोर्ड पर: 1 सेल, जो {r} Ω (ओम: धारा के बहने में कितनी कठिनाई है) के लोड को चलाता है।","sw.boardN":"बोर्ड पर: एक कतार में {n} सेल, जो {r} Ω (ओम: धारा के बहने में कितनी कठिनाई है) के लोड को चलाते हैं।","sw.idea":"<b>सेल</b> रासायनिक अभिक्रिया को बिजली में बदलता है। {an} वाली तरफ़ इलेक्ट्रॉन (छोटे आवेशित कण) छोड़ती है; वे तार से होकर {ca} वाली तरफ़ बहते हैं और रास्ते में उपकरण को चलाते हैं।","sw.emf":"हर सेल {ec} − ({ea}) = <b>{e} V</b> (वोल्ट: विद्युत धक्का) से धकेलता है।","sw.series":"कतार में लगे सेल जुड़ जाते हैं: {n} × {e} = <b>{et} V</b>।","sw.waste":"सेलों का अपना प्रतिरोध लोड से ज़्यादा है, इसलिए ज़्यादातर धक्का उनके अंदर ही बेकार हो जाता है।","sw.try":"करके देखो: कतार में और सेल जोड़ो और वोल्टता और धारा को बढ़ते देखो।","sw.cur":"धारा = धक्का ÷ कुल प्रतिरोध: {et} ÷ ({r} + सेलों के अंदर {rt}) = <b>{i}</b>, और लोड को {v} V मिलते हैं।","sw.curM":"धारा = धक्का ÷ कुल प्रतिरोध: {et} ÷ ({r} + सेलों के अंदर {rt}) = <b>{i}</b> (मिलीऐम्पियर: ऐम्पियर का हज़ारवाँ भाग), और लोड को {v} V मिलते हैं।",
  "name":"विद्युत रासायनिक सेल (विद्युत वाहक बल)","short":"E = E₊ − E₋",
  "fsub":"सेल रेडॉक्स अभिक्रिया को बिजली में बदलता है: ऐनोड (−) का ऑक्सीकरण होता है और वह इलेक्ट्रॉन देता है, जो तार से कैथोड (+) तक जाते हैं; श्रेणी में जुड़े सेलों के विद्युत वाहक बल जुड़ जाते हैं",
  "idea":"विद्युत-अपघट्य में दो अलग इलेक्ट्रोड से सेल बनता है। अधिक क्रियाशील इलेक्ट्रोड इलेक्ट्रॉन छोड़ता है (ऐनोड पर ऑक्सीकरण); वे बाहरी परिपथ से दूसरे इलेक्ट्रोड तक जाते हैं (कैथोड पर अपचयन) और अंदर आयन चलते हैं। विद्युत वाहक बल दोनों इलेक्ट्रोड विभवों का अंतर है; सेल का आंतरिक प्रतिरोध वोल्टता का कुछ भाग ले लेता है।",
  "p.n":"श्रेणी में सेल","p.R":"लोड का प्रतिरोध",
  "ex.aa":"🔦 टॉर्च में AA सेल","ex.lead":"🚗 कार की सीसा-अम्ल बैटरी","ex.lemon":"🍋 नींबू सेल (केवल कक्षा प्रदर्शन)","ex.liion":"📱 फ़ोन की लिथियम-आयन बैटरी",
  "aa.an":"जस्ता","aa.ca":"मैंगनीज़ डाइऑक्साइड","lead.an":"सीसा","lead.ca":"लेड डाइऑक्साइड","lemon.an":"जस्ता","lemon.ca":"ताँबा","liion.an":"लिथियम युक्त ग्रेफ़ाइट","liion.ca":"लिथियम कोबाल्ट ऑक्साइड",
  "v.an":"ऐनोड (−), ऑक्सीकृत","v.ca":"कैथोड (+), अपचयित","v.Et":"{n} सेलों का विद्युत वाहक बल","v.r":"आंतरिक प्रतिरोध","v.I":"धारा","v.V":"लोड पर वोल्टता","v.W":"लोड को शक्ति",
  "t1":"इलेक्ट्रॉन {an} के ऐनोड (−) से निकलते हैं, जिसका ऑक्सीकरण होता है, और तार से {ca} के कैथोड (+) तक जाते हैं, जहाँ अपचयन होता है।",
  "t2":"एक सेल का विद्युत वाहक बल = E₊ − E₋ = {ec} − ({ea}) = {E} V; श्रेणी में {n} सेल {Et} V देते हैं।",
  "t3":"{R} Ω लोड और सेलों के अंदर {rt} Ω के साथ: I = {Et} ÷ ({R} + {rt}) = {I}, इसलिए लोड को {V} V मिलता है।",
  "t4.aa":"एक क्षारीय AA सेल 1.5 V देता है; श्रेणी में दो सेल टॉर्च के लिए 3 V देते हैं। पुराने सेल पुनर्चक्रण में दें, आग में कभी न डालें।",
  "t4.lead":"कार की बैटरी में 2 V के छह सीसा-अम्ल सेल श्रेणी में हैं = 12 V। बहुत कम आंतरिक प्रतिरोध से यह स्टार्टर मोटर को सैकड़ों ऐम्पियर देती है। इसमें अम्ल है: केवल प्रशिक्षित लोग इसे खोलें या भरें।",
  "t4.lemon":"केवल कक्षा प्रदर्शन, शिक्षक द्वारा: नींबू में जस्ते और ताँबे की पट्टियाँ लगभग 0.9 V देती हैं। नींबू का अधिक आंतरिक प्रतिरोध बहुत कम धारा देता है, जो LED या घड़ी के लिए काफ़ी है, बल्ब के लिए नहीं। बाद में नींबू न खाएँ।",
  "t4.liion":"फ़ोन का लिथियम-आयन सेल लगभग 3.7 V देता है। अंदर लिथियम आयन चलते हैं और इलेक्ट्रॉन परिपथ में घूमते हैं; चार्ज करने पर वे वापस जाते हैं। फूली या टूटी बैटरी किसी बड़े को दें, उसे कभी न दबाएँ या छेदें।",
  "q1":"बोर्ड पर: {n} सेल, हर एक में E₊ = {ec} V, E₋ = {ea} V और अंदर {r} Ω, {R} Ω के लोड को चलाते हैं। विद्युत वाहक बल, धारा और लोड पर वोल्टता ज्ञात करें।",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"एक सेल {a} (E = {ea} V) और {b} (E = {eb} V) से बना है। इसका विद्युत वाहक बल क्या है, और कौन-सी धातु ऐनोड (−) है?",
  "s2a":"अधिक ऋणात्मक धातु {a} इलेक्ट्रॉन देती है: वही ऐनोड है।",
  "a2":"{E} V; ऐनोड {a} है",
  "q3":"एक खिलौने को {V} V चाहिए। 1.5 V के कितने सेल श्रेणी में जोड़ने होंगे?",
  "a3":"{n} सेल",
  "q4":"12 V की कार बैटरी का आंतरिक प्रतिरोध 0.02 Ω है। स्टार्टर मोटर का प्रतिरोध {R} Ω है। कितनी धारा बहती है?",
  "und.n":"{V} V → {n} सेल",
  "c.an":"ऐनोड (−) · ऑक्सीकरण","c.ca":"कैथोड (+) · अपचयन","c.e":"e⁻ ↑","c.series":"श्रेणी में {n} = {Et} V","c.Et":"विद्युत वाहक बल: {Et} V","c.r":"अंदर: {rt} Ω",
  "ex.fuel":"🚌 हाइड्रोजन ईंधन सेल बस",
  "ex.clock":"🕰️ दीवार घड़ी में शुष्क सेल",
  "fuel.an":"प्लैटिनम पर हाइड्रोजन",
  "fuel.ca":"प्लैटिनम पर ऑक्सीजन",
  "clock.an":"जिंक का पात्र",
  "clock.ca":"कार्बन छड़ के चारों ओर मैंगनीज़ डाइऑक्साइड",
  "v.cn":"सेल का निरूपण",
  "t5":"सेल का निरूपण: {cn}। ऐनोड बाईं ओर और कैथोड दाईं ओर लिखा जाता है; | प्रावस्था सीमा और ‖ लवण सेतु दिखाता है। E(सेल) = E(दायाँ) − E(बायाँ) = {E} V।",
  "t6":"गैल्वेनी या विद्युत-अपघटनी? यहाँ एक स्वतः रेडॉक्स अभिक्रिया (ΔG < 0) {E} V बिजली बनाती है: गैल्वेनी सेल। विद्युत-अपघटनी सेल में E⁠M⁠F से बड़ा बाहरी स्रोत अभिक्रिया को उलटा चलाता है, जैसे बैटरी चार्ज करते समय या चम्मच पर चाँदी चढ़ाते समय।",
  "t4.fuel":"ईंधन सेल को लगातार ईंधन मिलता है: ऐनोड पर हाइड्रोजन, कैथोड पर वायु की ऑक्सीजन, बीच में K⁠O⁠H विलयन या बहुलक झिल्ली। 2H₂ + O₂ → 2H₂O से प्रति सेल 1.23 V (चलते समय लगभग 0.7 V) मिलता है और केवल पानी निकलता है। अपोलो अंतरिक्ष यान इन्हें उपयोग करते थे; आज कुछ बसें भी। हाइड्रोजन केवल प्रशिक्षित इंजीनियर संभालते हैं।",
  "t4.clock":"लेक्लांशे शुष्क सेल: जिंक का पात्र (ऐनोड), N⁠H₄Cl और Zn⁠Cl₂ का नम लेप, और Mn⁠O₂ से घिरी कार्बन छड़ (कैथोड) लगभग 1.5 V देते हैं। इसे शुष्क इसलिए कहते हैं कि विद्युत-अपघट्य लेप है, जो बहता नहीं। यह दोबारा चार्ज नहीं होता: इसे पुनर्चक्रण में दें।",
  "q5":"{a} (E° = {ea} V) और {b} (E° = {eb} V) से बने सेल का निरूपण लिखिए और उसका E⁠M⁠F ज्ञात कीजिए।",
  "s5a":"{a} अधिक ऋणात्मक है, इसलिए वह ऐनोड है और बाईं ओर; {b} कैथोड है, दाईं ओर",
  "q6":"एक सीसा-अम्ल बैटरी में 2.05 V के {n} सेल हैं। इसे फिर से चार्ज करने के लिए चार्जर को क्या करना होगा?",
  "s6b":"चार्ज करना विद्युत-अपघटन है: चार्जर को उलटी दिशा में {E} V से अधिक लगाना होगा",
  "a6":"{E} V से अधिक, उलटी दिशा में (विद्युत-अपघटनी सेल)",
  "q7":"हाइड्रोजन ईंधन सेल चलते समय प्रति सेल लगभग 0.7 V देता है। {V} V की बस प्रणाली के लिए श्रेणी में कितने सेल चाहिए?",
  "s7b":"n = {V} ÷ 0.7 → ऊपर की ओर पूर्णांक: {n}",
  "a7":"{n} सेल"
 },
 te:{
   "sw.ex_aa":"ఒక టార్చి AA ఘటాలతో పనిచేస్తుంది.","sw.ex_lead":"కారు సీస-ఆమ్ల బ్యాటరీతో స్టార్ట్ అవుతుంది (అందులో ఆమ్లం ఉంటుంది: శిక్షణ పొందినవారు మాత్రమే దాన్ని తెరుస్తారు).","sw.ex_lemon":"ఉపాధ్యాయుడు అమర్చిన నిమ్మకాయ ఘటం (తర్వాత ఆ నిమ్మకాయను ఎప్పుడూ తినకు).","sw.ex_liion":"ఫోన్ లిథియం-అయాన్ బ్యాటరీతో పనిచేస్తుంది (ఉబ్బిన బ్యాటరీని పెద్దవారికి ఇవ్వు, ఎప్పుడూ నొక్కకు).","sw.ex_fuel":"ఒక నగర బస్సు హైడ్రోజన్ ఇంధన ఘటాలతో నడుస్తుంది.","sw.ex_clock":"గోడ గడియారం ఒక పొడి ఘటంతో నడుస్తుంది.","sw.board1":"బోర్డుపై: 1 ఘటం, {r} Ω (ఓమ్‌లు: ప్రవాహం సాగడం ఎంత కష్టమో) లోడ్‌ను నడుపుతుంది.","sw.boardN":"బోర్డుపై: వరుసగా {n} ఘటాలు, {r} Ω (ఓమ్‌లు: ప్రవాహం సాగడం ఎంత కష్టమో) లోడ్‌ను నడుపుతాయి.","sw.idea":"<b>ఘటం</b> రసాయన చర్యను విద్యుత్తుగా మారుస్తుంది. {an} వైపు ఎలక్ట్రాన్‌లను (ఆవేశం ఉన్న చిన్న కణాలు) వదులుతుంది; అవి తీగ ద్వారా {ca} వైపుకు ప్రవహిస్తూ దారిలో పరికరాన్ని నడుపుతాయి.","sw.emf":"ప్రతి ఘటం {ec} − ({ea}) = <b>{e} V</b> (వోల్ట్‌లు: విద్యుత్ తోపు) తోస్తుంది.","sw.series":"వరుసలోని ఘటాలు కలిసిపోతాయి: {n} × {e} = <b>{et} V</b>.","sw.waste":"ఘటాల సొంత నిరోధం లోడ్ నిరోధం కంటే ఎక్కువ, కాబట్టి తోపులో ఎక్కువ భాగం వాటి లోపలే వృథా అవుతుంది.","sw.try":"ప్రయత్నించు: వరుసలో మరిన్ని ఘటాలు జోడించి, వోల్టేజి, ప్రవాహం పెరగడం చూడు.","sw.cur":"ప్రవాహం = తోపు ÷ మొత్తం నిరోధం: {et} ÷ ({r} + ఘటాల లోపల {rt}) = <b>{i}</b>, లోడ్‌కు {v} V అందుతుంది.","sw.curM":"ప్రవాహం = తోపు ÷ మొత్తం నిరోధం: {et} ÷ ({r} + ఘటాల లోపల {rt}) = <b>{i}</b> (మిల్లీఆంపియర్: ఆంపియర్‌లో వెయ్యో వంతు), లోడ్‌కు {v} V అందుతుంది.",
  "name":"విద్యుత్ రసాయన ఘటాలు (విద్యుచ్చాలక బలం)","short":"E = E₊ − E₋",
  "fsub":"ఘటం రెడాక్స్ చర్యను విద్యుత్తుగా మారుస్తుంది: ఆనోడ్ (−) ఆక్సీకరణం చెంది ఎలక్ట్రాన్లు ఇస్తుంది, అవి తీగ ద్వారా కాథోడ్ (+) కు వెళ్తాయి; శ్రేణిలోని ఘటాల విద్యుచ్చాలక బలాలు కలుస్తాయి",
  "idea":"విద్యుద్విశ్లేష్యంలో రెండు వేర్వేరు ఎలక్ట్రోడ్లు ఒక ఘటం. ఎక్కువ చర్యాశీలత గలది ఎలక్ట్రాన్లు వదులుతుంది (ఆనోడ్ వద్ద ఆక్సీకరణం); అవి బయటి వలయం ద్వారా రెండో ఎలక్ట్రోడ్‌కు వెళ్తాయి (కాథోడ్ వద్ద క్షయకరణం), లోపల అయాన్లు కదులుతాయి. విద్యుచ్చాలక బలం రెండు ఎలక్ట్రోడ్ పొటెన్షియల్‌ల తేడా; ఘటం అంతర్నిరోధం వోల్టేజిలో కొంత తీసుకుంటుంది.",
  "p.n":"శ్రేణిలో ఘటాలు","p.R":"లోడ్ నిరోధం",
  "ex.aa":"🔦 టార్చిలో AA ఘటాలు","ex.lead":"🚗 కారు సీస-ఆమ్ల బ్యాటరీ","ex.lemon":"🍋 నిమ్మకాయ ఘటం (తరగతి ప్రదర్శన మాత్రమే)","ex.liion":"📱 ఫోన్ లిథియం-అయాన్ బ్యాటరీ",
  "aa.an":"జింక్","aa.ca":"మాంగనీస్ డయాక్సైడ్","lead.an":"సీసం","lead.ca":"లెడ్ డయాక్సైడ్","lemon.an":"జింక్","lemon.ca":"రాగి","liion.an":"లిథియం గల గ్రాఫైట్","liion.ca":"లిథియం కోబాల్ట్ ఆక్సైడ్",
  "v.an":"ఆనోడ్ (−), ఆక్సీకరణం","v.ca":"కాథోడ్ (+), క్షయకరణం","v.Et":"{n} ఘటాల విద్యుచ్చాలక బలం","v.r":"అంతర్నిరోధం","v.I":"విద్యుత్ ప్రవాహం","v.V":"లోడ్ పై వోల్టేజి","v.W":"లోడ్ కు సామర్థ్యం",
  "t1":"ఎలక్ట్రాన్లు {an} ఆనోడ్ (−) నుంచి బయలుదేరుతాయి (అది ఆక్సీకరణం చెందుతుంది), తీగ ద్వారా {ca} కాథోడ్ (+) కు వెళ్తాయి; అక్కడ క్షయకరణం జరుగుతుంది.",
  "t2":"ఒక ఘటం విద్యుచ్చాలక బలం = E₊ − E₋ = {ec} − ({ea}) = {E} V; శ్రేణిలో {n} ఘటాలు {Et} V ఇస్తాయి.",
  "t3":"{R} Ω లోడ్, ఘటాల లోపల {rt} Ω తో: I = {Et} ÷ ({R} + {rt}) = {I}, కాబట్టి లోడ్‌కు {V} V అందుతుంది.",
  "t4.aa":"ఒక క్షార AA ఘటం 1.5 V ఇస్తుంది; శ్రేణిలో రెండు టార్చికి 3 V ఇస్తాయి. వాడిన ఘటాలను రీసైక్లింగ్‌కు ఇవ్వండి, మంటలో ఎప్పుడూ వేయకండి.",
  "t4.lead":"కారు బ్యాటరీలో 2 V గల ఆరు సీస-ఆమ్ల ఘటాలు శ్రేణిలో ఉంటాయి = 12 V. చాలా తక్కువ అంతర్నిరోధం వల్ల స్టార్టర్ మోటారుకు వందల ఆంపియర్లు ఇవ్వగలదు. అందులో ఆమ్లం ఉంటుంది: శిక్షణ పొందినవారే తెరవాలి లేదా నింపాలి.",
  "t4.lemon":"ఉపాధ్యాయుడు ఏర్పాటు చేసే తరగతి ప్రదర్శన మాత్రమే: నిమ్మకాయలో జింక్, రాగి పట్టీలు సుమారు 0.9 V ఇస్తాయి. ఎక్కువ అంతర్నిరోధం వల్ల చాలా చిన్న ప్రవాహమే వస్తుంది; LED లేదా గడియారానికి సరిపోతుంది, బల్బుకు కాదు. తర్వాత ఆ నిమ్మకాయను తినకండి.",
  "t4.liion":"ఫోన్ లిథియం-అయాన్ ఘటం సుమారు 3.7 V ఇస్తుంది. లోపల లిథియం అయాన్లు కదులుతాయి, ఎలక్ట్రాన్లు వలయంలో తిరుగుతాయి; ఛార్జ్ చేస్తే అవి వెనక్కి వెళ్తాయి. ఉబ్బిన లేదా పాడైన బ్యాటరీని పెద్దవారికి ఇవ్వాలి; ఎప్పుడూ నొక్కకూడదు, గుచ్చకూడదు.",
  "q1":"బోర్డుపై: {n} ఘటాలు, ఒక్కోదానికి E₊ = {ec} V, E₋ = {ea} V, లోపల {r} Ω; ఇవి {R} Ω లోడ్‌ను నడుపుతాయి. విద్యుచ్చాలక బలం, ప్రవాహం, లోడ్ పై వోల్టేజి కనుగొనండి.",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"ఒక ఘటం {a} (E = {ea} V), {b} (E = {eb} V) లతో తయారైంది. దాని విద్యుచ్చాలక బలం ఎంత, ఏ లోహం ఆనోడ్ (−)?",
  "s2a":"ఎక్కువ ఋణాత్మక లోహం {a} ఎలక్ట్రాన్లు ఇస్తుంది: అదే ఆనోడ్.",
  "a2":"{E} V; ఆనోడ్ {a}",
  "q3":"ఒక బొమ్మకు {V} V కావాలి. 1.5 V ఘటాలు ఎన్ని శ్రేణిలో కలపాలి?",
  "a3":"{n} ఘటాలు",
  "q4":"12 V కారు బ్యాటరీ అంతర్నిరోధం 0.02 Ω. స్టార్టర్ మోటారు నిరోధం {R} Ω. ఎంత ప్రవాహం ప్రవహిస్తుంది?",
  "und.n":"{V} V → {n} ఘటాలు",
  "c.an":"ఆనోడ్ (−) · ఆక్సీకరణం","c.ca":"కాథోడ్ (+) · క్షయకరణం","c.e":"e⁻ ↑","c.series":"శ్రేణిలో {n} = {Et} V","c.Et":"విద్యుచ్చాలక బలం: {Et} V","c.r":"లోపల: {rt} Ω",
  "ex.fuel":"🚌 హైడ్రోజన్ ఇంధన ఘటం బస్సు",
  "ex.clock":"🕰️ గోడ గడియారంలో పొడి ఘటం",
  "fuel.an":"ప్లాటినంపై హైడ్రోజన్",
  "fuel.ca":"ప్లాటినంపై ఆక్సిజన్",
  "clock.an":"జింక్ డబ్బా",
  "clock.ca":"కార్బన్ కడ్డీ చుట్టూ మాంగనీస్ డైఆక్సైడ్",
  "v.cn":"ఘట సంకేతం",
  "t5":"ఘట సంకేతం: {cn}. ఆనోడ్ ఎడమవైపు, కాథోడ్ కుడివైపు; | దశా సరిహద్దు, ‖ లవణ వారధి. E(ఘటం) = E(కుడి) − E(ఎడమ) = {E} V.",
  "t6":"గాల్వానిక్ లేదా విద్యుద్విశ్లేషణ? ఇక్కడ స్వచ్ఛంద రెడాక్స్ చర్య (ΔG < 0) {E} V విద్యుత్ ఇస్తుంది: గాల్వానిక్ ఘటం. విద్యుద్విశ్లేషణ ఘటంలో E⁠M⁠F కంటే పెద్ద బయటి సరఫరా చర్యను వెనక్కి నడుపుతుంది, బ్యాటరీ ఛార్జ్ చేసినప్పుడు లేదా చెంచాకు వెండి పూత వేసినప్పుడు లాగా.",
  "t4.fuel":"ఇంధన ఘటానికి నిరంతరం ఇంధనం అందుతుంది: ఆనోడ్ వద్ద హైడ్రోజన్, కాథోడ్ వద్ద గాలిలోని ఆక్సిజన్, మధ్యలో K⁠O⁠H ద్రావణం లేదా పాలిమర్ పొర. 2H₂ + O₂ → 2H₂O ఒక్కో ఘటానికి 1.23 V (పనిచేసేటప్పుడు సుమారు 0.7 V) ఇస్తుంది, నీరు మాత్రమే బయటకు వస్తుంది. అపోలో అంతరిక్ష నౌకలు వీటిని వాడాయి; నేడు కొన్ని బస్సులు కూడా. హైడ్రోజన్‌ను శిక్షణ పొందిన ఇంజనీర్లే నిర్వహిస్తారు.",
  "t4.clock":"లెక్లాంచె పొడి ఘటం: జింక్ డబ్బా (ఆనోడ్), N⁠H₄Cl, Zn⁠Cl₂ తడి ముద్ద, Mn⁠O₂ లో ఉన్న కార్బన్ కడ్డీ (కాథోడ్) సుమారు 1.5 V ఇస్తాయి. విద్యుద్విశ్లేష్యం ముద్ద కాబట్టి ఒలకదు, అందుకే పొడి ఘటం. దీన్ని మళ్లీ ఛార్జ్ చేయలేం: పునర్వినియోగానికి ఇవ్వండి.",
  "q5":"{a} (E° = {ea} V), {b} (E° = {eb} V) తో చేసిన ఘటం సంకేతం రాసి, దాని E⁠M⁠F కనుగొనండి.",
  "s5a":"{a} ఎక్కువ ఋణాత్మకం, కాబట్టి అది ఆనోడ్, ఎడమవైపు; {b} కాథోడ్, కుడివైపు",
  "q6":"ఒక సీస-ఆమ్ల బ్యాటరీలో 2.05 V గల {n} ఘటాలు ఉన్నాయి. దాన్ని మళ్లీ ఛార్జ్ చేయడానికి ఛార్జర్ ఏమి చేయాలి?",
  "s6b":"ఛార్జ్ చేయడం విద్యుద్విశ్లేషణ: ఛార్జర్ వ్యతిరేక దిశలో {E} V కంటే ఎక్కువ నెట్టాలి",
  "a6":"{E} V కంటే ఎక్కువ, వ్యతిరేక దిశలో (విద్యుద్విశ్లేషణ ఘటం)",
  "q7":"హైడ్రోజన్ ఇంధన ఘటం పనిచేసేటప్పుడు ఒక్కో ఘటానికి సుమారు 0.7 V ఇస్తుంది. {V} V బస్సు వ్యవస్థకు శ్రేణిలో ఎన్ని ఘటాలు కావాలి?",
  "s7b":"n = {V} ÷ 0.7 → పైకి పూర్ణాంకం: {n}",
  "a7":"{n} ఘటాలు"
 },
 ta:{
   "sw.ex_aa":"ஒரு டார்ச் AA கலங்களால் இயங்குகிறது.","sw.ex_lead":"கார் ஈய-அமில மின்கலத்தால் இயக்கம் பெறுகிறது (அதில் அமிலம் உள்ளது: பயிற்சி பெற்றவர்கள் மட்டுமே அதைத் திறப்பார்கள்).","sw.ex_lemon":"ஆசிரியர் அமைத்த எலுமிச்சைக் கலம் (பிறகு அந்த எலுமிச்சையை ஒருபோதும் சாப்பிடாதே).","sw.ex_liion":"கைபேசி லித்தியம்-அயனி மின்கலத்தால் இயங்குகிறது (வீங்கிய மின்கலத்தைப் பெரியவரிடம் கொடு, ஒருபோதும் அழுத்தாதே).","sw.ex_fuel":"ஒரு நகரப் பேருந்து ஹைட்ரஜன் எரிபொருள் கலங்களால் இயங்குகிறது.","sw.ex_clock":"சுவர்க் கடிகாரம் ஒரு உலர் கலத்தால் இயங்குகிறது.","sw.board1":"பலகையில்: 1 கலம், {r} Ω (ஓம்: மின்னோட்டம் பாய்வது எவ்வளவு கடினம்) சுமையை இயக்குகிறது.","sw.boardN":"பலகையில்: வரிசையாக {n} கலங்கள், {r} Ω (ஓம்: மின்னோட்டம் பாய்வது எவ்வளவு கடினம்) சுமையை இயக்குகின்றன.","sw.idea":"<b>கலம்</b> ஒரு வேதிவினையை மின்சாரமாக மாற்றுகிறது. {an} பக்கம் எலக்ட்ரான்களை (மின்னூட்டம் உள்ள சிறு துகள்கள்) விடுகிறது; அவை கம்பி வழியே {ca} பக்கம் பாய்ந்து, வழியில் கருவியை இயக்குகின்றன.","sw.emf":"ஒவ்வொரு கலமும் {ec} − ({ea}) = <b>{e} V</b> (வோல்ட்: மின் உந்துதல்) தள்ளுகிறது.","sw.series":"வரிசையில் உள்ள கலங்கள் கூடுகின்றன: {n} × {e} = <b>{et} V</b>.","sw.waste":"கலங்களின் சொந்த மின்தடை சுமையின் மின்தடையை விட அதிகம், எனவே உந்துதலின் பெரும்பகுதி அவற்றுக்குள்ளேயே வீணாகிறது.","sw.try":"செய்து பார்: வரிசையில் மேலும் கலங்களைச் சேர்த்து, மின்னழுத்தமும் மின்னோட்டமும் வளர்வதைப் பார்.","sw.cur":"மின்னோட்டம் = உந்துதல் ÷ மொத்த மின்தடை: {et} ÷ ({r} + கலங்களுக்குள் {rt}) = <b>{i}</b>, சுமைக்கு {v} V கிடைக்கிறது.","sw.curM":"மின்னோட்டம் = உந்துதல் ÷ மொத்த மின்தடை: {et} ÷ ({r} + கலங்களுக்குள் {rt}) = <b>{i}</b> (மில்லிஆம்பியர்: ஆம்பியரில் ஆயிரத்தில் ஒரு பங்கு), சுமைக்கு {v} V கிடைக்கிறது.",
  "name":"மின்வேதிக் கலங்கள் (மின்னியக்கு விசை)","short":"E = E₊ − E₋",
  "fsub":"கலம் ஆக்சிஜனேற்ற-ஒடுக்க வினையை மின்சாரமாக மாற்றுகிறது: ஆனோடு (−) ஆக்சிஜனேற்றம் அடைந்து எலக்ட்ரான்களைத் தருகிறது; அவை கம்பி வழியே கேத்தோடுக்கு (+) செல்கின்றன; தொடரில் இணைந்த கலங்களின் மின்னியக்கு விசைகள் கூடுகின்றன",
  "idea":"மின்பகுளியில் இரண்டு வேறுபட்ட மின்முனைகள் ஒரு கலம். அதிக வினைத்திறன் உடையது எலக்ட்ரான்களை விடுகிறது (எதிர்மின்வாயில் ஆக்சிஜனேற்றம்); அவை வெளிச் சுற்று வழியே மற்ற மின்முனைக்குச் செல்கின்றன (நேர்மின்வாயில் ஒடுக்கம்), உள்ளே அயனிகள் நகர்கின்றன. மின்னியக்கு விசை இரண்டு மின்முனை மின்னழுத்தங்களின் வேறுபாடு; கலத்தின் அக மின்தடை மின்னழுத்தத்தில் ஒரு பங்கை எடுக்கிறது.",
  "p.n":"தொடரில் கலங்கள்","p.R":"சுமை மின்தடை",
  "ex.aa":"🔦 டார்ச்சில் AA கலங்கள்","ex.lead":"🚗 கார் ஈய-அமில மின்கலம்","ex.lemon":"🍋 எலுமிச்சை மின்கலம் (வகுப்புச் செய்முறை மட்டும்)","ex.liion":"📱 கைபேசி லித்தியம்-அயனி மின்கலம்",
  "aa.an":"துத்தநாகம்","aa.ca":"மாங்கனீசு டைஆக்சைடு","lead.an":"ஈயம்","lead.ca":"ஈய டைஆக்சைடு","lemon.an":"துத்தநாகம்","lemon.ca":"தாமிரம்","liion.an":"லித்தியம் உள்ள கிராஃபைட்","liion.ca":"லித்தியம் கோபால்ட் ஆக்சைடு",
  "v.an":"ஆனோடு (−), ஆக்சிஜனேற்றம்","v.ca":"கேத்தோடு (+), ஒடுக்கம்","v.Et":"{n} கலங்களின் மின்னியக்கு விசை","v.r":"அக மின்தடை","v.I":"மின்னோட்டம்","v.V":"சுமையின் மின்னழுத்தம்","v.W":"சுமைக்குத் திறன்",
  "t1":"எலக்ட்ரான்கள் {an} எதிர்மின்வாயிலிருந்து (−) புறப்படுகின்றன (அது ஆக்சிஜனேற்றம் அடைகிறது), கம்பி வழியே {ca} கேத்தோடுக்கு (+) செல்கின்றன; அங்கே ஒடுக்கம் நடக்கிறது.",
  "t2":"ஒரு கலத்தின் மின்னியக்கு விசை = E₊ − E₋ = {ec} − ({ea}) = {E} V; தொடரில் {n} கலங்கள் {Et} V தருகின்றன.",
  "t3":"{R} Ω சுமையும் கலங்களுக்குள் {rt} Ω உம் இருக்க: I = {Et} ÷ ({R} + {rt}) = {I}; எனவே சுமைக்கு {V} V கிடைக்கிறது.",
  "t4.aa":"ஒரு கார AA கலம் 1.5 V தருகிறது; தொடரில் இரண்டு டார்ச்சுக்கு 3 V தருகின்றன. பயன்படுத்திய கலங்களை மறுசுழற்சிக்குக் கொடுங்கள்; தீயில் ஒருபோதும் போடாதீர்கள்.",
  "t4.lead":"கார் மின்கலத்தில் 2 V உடைய ஆறு ஈய-அமிலக் கலங்கள் தொடரில் = 12 V. மிகக் குறைந்த அக மின்தடையால் ஸ்டார்ட்டர் மோட்டாருக்கு நூற்றுக்கணக்கான ஆம்பியர் தர முடிகிறது. அதில் அமிலம் உள்ளது: பயிற்சி பெற்றவர்கள் மட்டுமே திறக்கவோ நிரப்பவோ வேண்டும்.",
  "t4.lemon":"ஆசிரியர் அமைக்கும் வகுப்புச் செய்முறை மட்டும்: எலுமிச்சையில் துத்தநாக, தாமிரப் பட்டைகள் சுமார் 0.9 V தருகின்றன. பெரிய அக மின்தடையால் மிகச் சிறிய மின்னோட்டமே வரும்; LED அல்லது கடிகாரத்துக்குப் போதும், விளக்குக்கு அல்ல. பின்னர் அந்த எலுமிச்சையைச் சாப்பிடாதீர்கள்.",
  "t4.liion":"கைபேசி லித்தியம்-அயனி கலம் சுமார் 3.7 V தருகிறது. உள்ளே லித்தியம் அயனிகள் நகர்கின்றன, எலக்ட்ரான்கள் சுற்றில் ஓடுகின்றன; மின்னேற்றும்போது அவை திரும்புகின்றன. உப்பிய அல்லது சேதமான மின்கலத்தை பெரியவரிடம் கொடுங்கள்; அழுத்தவோ துளைக்கவோ கூடாது.",
  "q1":"பலகையில்: {n} கலங்கள், ஒவ்வொன்றும் E₊ = {ec} V, E₋ = {ea} V, உள்ளே {r} Ω உடன் {R} Ω சுமையை இயக்குகின்றன. மின்னியக்கு விசை, மின்னோட்டம், சுமையின் மின்னழுத்தம் காண்க.",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"ஒரு கலம் {a} (E = {ea} V), {b} (E = {eb} V) கொண்டு செய்யப்பட்டது. அதன் மின்னியக்கு விசை என்ன, எந்த உலோகம் ஆனோடு (−)?",
  "s2a":"அதிக எதிர்மறை உலோகம் {a} எலக்ட்ரான்களைத் தருகிறது: அதுவே ஆனோடு.",
  "a2":"{E} V; ஆனோடு {a}",
  "q3":"ஒரு பொம்மைக்கு {V} V தேவை. 1.5 V கலங்கள் எத்தனை தொடரில் இணைக்க வேண்டும்?",
  "a3":"{n} கலங்கள்",
  "q4":"12 V கார் மின்கலத்தின் அக மின்தடை 0.02 Ω. ஸ்டார்ட்டர் மோட்டாரின் மின்தடை {R} Ω. எவ்வளவு மின்னோட்டம் பாயும்?",
  "und.n":"{V} V → {n} கலங்கள்",
  "c.an":"ஆனோடு (−) · ஆக்சிஜனேற்றம்","c.ca":"கேத்தோடு (+) · ஒடுக்கம்","c.e":"e⁻ ↑","c.series":"தொடரில் {n} = {Et} V","c.Et":"மின்னியக்கு விசை: {Et} V","c.r":"உள்ளே: {rt} Ω",
  "ex.fuel":"🚌 ஹைட்ரஜன் எரிபொருள் மின்கலப் பேருந்து",
  "ex.clock":"🕰️ சுவர்க் கடிகாரத்தில் உலர் மின்கலம்",
  "fuel.an":"பிளாட்டினத்தின் மேல் ஹைட்ரஜன்",
  "fuel.ca":"பிளாட்டினத்தின் மேல் ஆக்சிஜன்",
  "clock.an":"துத்தநாகக் குவளை",
  "clock.ca":"கார்பன் தண்டைச் சுற்றி மாங்கனீசு டைஆக்சைடு",
  "v.cn":"மின்கலக் குறியீடு",
  "t5":"மின்கலக் குறியீடு: {cn}. ஆனோடு இடப்புறம், கேத்தோடு வலப்புறம்; | நிலை எல்லை, ‖ உப்புப் பாலம். E(மின்கலம்) = E(வலம்) − E(இடம்) = {E} V.",
  "t6":"கால்வானிக் அல்லது மின்னாற்பகுப்பு? இங்கு தன்னிச்சையான ஆக்சிஜனேற்ற-ஒடுக்க வினை (ΔG < 0) {E} V மின்சாரம் தருகிறது: கால்வானிக் மின்கலம். மின்னாற்பகுப்புக் கலத்தில் E⁠M⁠F ஐவிடப் பெரிய வெளி மூலம் வினையைப் பின்னோக்கி நடத்துகிறது, மின்கலத்தை மின்னேற்றும்போதும் கரண்டிக்கு வெள்ளி முலாம் பூசும்போதும் போல.",
  "t4.fuel":"எரிபொருள் மின்கலத்துக்குத் தொடர்ந்து எரிபொருள் தரப்படுகிறது: ஆனோடில் ஹைட்ரஜன், கேத்தோடில் காற்றின் ஆக்சிஜன், இடையில் K⁠O⁠H கரைசல் அல்லது பலபடிச் சவ்வு. 2H₂ + O₂ → 2H₂O ஒவ்வொரு கலத்துக்கும் 1.23 V (இயங்கும்போது சுமார் 0.7 V) தருகிறது; நீர் மட்டுமே வெளியேறுகிறது. அப்போலோ விண்கலங்கள் இவற்றைப் பயன்படுத்தின; இன்று சில பேருந்துகளும். ஹைட்ரஜனைப் பயிற்சி பெற்ற பொறியாளர்களே கையாள்வர்.",
  "t4.clock":"லெக்லாஞ்சே உலர் மின்கலம்: துத்தநாகக் குவளை (ஆனோடு), N⁠H₄Cl, Zn⁠Cl₂ ஈரக் களிம்பு, Mn⁠O₂ இல் உள்ள கார்பன் தண்டு (கேத்தோடு) சுமார் 1.5 V தருகின்றன. மின்பகுளி களிம்பாக இருப்பதால் சிந்தாது; அதனால் உலர் மின்கலம். இதை மீண்டும் மின்னேற்ற முடியாது: மறுசுழற்சிக்குக் கொடுங்கள்.",
  "q5":"{a} (E° = {ea} V), {b} (E° = {eb} V) கொண்டு செய்த மின்கலத்தின் குறியீட்டை எழுதி, அதன் E⁠M⁠F ஐக் காண்க.",
  "s5a":"{a} அதிக எதிர்மறை, எனவே அது ஆனோடு, இடப்புறம்; {b} கேத்தோடு, வலப்புறம்",
  "q6":"ஒரு ஈய-அமில மின்கலத் தொகுப்பில் 2.05 V கொண்ட {n} கலங்கள் உள்ளன. அதை மீண்டும் மின்னேற்ற மின்னேற்றி என்ன செய்ய வேண்டும்?",
  "s6b":"மின்னேற்றம் என்பது மின்னாற்பகுப்பு: மின்னேற்றி எதிர்த் திசையில் {E} V ஐவிட அதிகம் தள்ள வேண்டும்",
  "a6":"{E} V ஐவிட அதிகம், எதிர்த் திசையில் (மின்னாற்பகுப்புக் கலம்)",
  "q7":"ஹைட்ரஜன் எரிபொருள் மின்கலம் இயங்கும்போது ஒவ்வொரு கலத்துக்கும் சுமார் 0.7 V தருகிறது. {V} V பேருந்து அமைப்புக்குத் தொடரில் எத்தனை கலங்கள் தேவை?",
  "s7b":"n = {V} ÷ 0.7 → மேல் முழு எண்: {n}",
  "a7":"{n} கலங்கள்"
 },
 kn:{
   "sw.ex_aa":"ಒಂದು ಟಾರ್ಚ್ AA ಕೋಶಗಳಿಂದ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.ex_lead":"ಕಾರು ಸೀಸ-ಆಮ್ಲ ಬ್ಯಾಟರಿಯಿಂದ ಚಾಲೂ ಆಗುತ್ತದೆ (ಅದರಲ್ಲಿ ಆಮ್ಲ ಇದೆ: ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಅದನ್ನು ತೆರೆಯುತ್ತಾರೆ).","sw.ex_lemon":"ಶಿಕ್ಷಕರು ಜೋಡಿಸಿದ ನಿಂಬೆ ಕೋಶ (ನಂತರ ಆ ನಿಂಬೆಯನ್ನು ಎಂದಿಗೂ ತಿನ್ನಬೇಡ).","sw.ex_liion":"ಫೋನ್ ಲಿಥಿಯಂ-ಅಯಾನ್ ಬ್ಯಾಟರಿಯಿಂದ ಕೆಲಸ ಮಾಡುತ್ತದೆ (ಉಬ್ಬಿದ ಬ್ಯಾಟರಿಯನ್ನು ದೊಡ್ಡವರಿಗೆ ಕೊಡು, ಎಂದಿಗೂ ಒತ್ತಬೇಡ).","sw.ex_fuel":"ಒಂದು ನಗರ ಬಸ್ ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶಗಳಿಂದ ಓಡುತ್ತದೆ.","sw.ex_clock":"ಗೋಡೆ ಗಡಿಯಾರ ಒಂದು ಒಣ ಕೋಶದಿಂದ ನಡೆಯುತ್ತದೆ.","sw.board1":"ಫಲಕದಲ್ಲಿ: 1 ಕೋಶ, {r} Ω (ಓಮ್: ಪ್ರವಾಹ ಹರಿಯುವುದು ಎಷ್ಟು ಕಷ್ಟ) ಹೊರೆಯನ್ನು ನಡೆಸುತ್ತದೆ.","sw.boardN":"ಫಲಕದಲ್ಲಿ: ಸಾಲಾಗಿ {n} ಕೋಶಗಳು, {r} Ω (ಓಮ್: ಪ್ರವಾಹ ಹರಿಯುವುದು ಎಷ್ಟು ಕಷ್ಟ) ಹೊರೆಯನ್ನು ನಡೆಸುತ್ತವೆ.","sw.idea":"<b>ಕೋಶ</b> ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಯನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತದೆ. {an} ಬದಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು (ಆವೇಶವಿರುವ ಸಣ್ಣ ಕಣಗಳು) ಬಿಟ್ಟುಕೊಡುತ್ತದೆ; ಅವು ತಂತಿಯ ಮೂಲಕ {ca} ಬದಿಗೆ ಹರಿಯುತ್ತಾ ದಾರಿಯಲ್ಲಿ ಸಾಧನವನ್ನು ನಡೆಸುತ್ತವೆ.","sw.emf":"ಪ್ರತಿ ಕೋಶ {ec} − ({ea}) = <b>{e} V</b> (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ತಳ್ಳುತ್ತದೆ.","sw.series":"ಸಾಲಿನ ಕೋಶಗಳು ಕೂಡುತ್ತವೆ: {n} × {e} = <b>{et} V</b>.","sw.waste":"ಕೋಶಗಳ ಸ್ವಂತ ರೋಧ ಹೊರೆಯ ರೋಧಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ತಳ್ಳುವಿಕೆಯ ಹೆಚ್ಚಿನ ಭಾಗ ಅವುಗಳೊಳಗೇ ವ್ಯರ್ಥವಾಗುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಸಾಲಿನಲ್ಲಿ ಇನ್ನಷ್ಟು ಕೋಶಗಳನ್ನು ಸೇರಿಸಿ, ವೋಲ್ಟೇಜ್ ಮತ್ತು ಪ್ರವಾಹ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.cur":"ಪ್ರವಾಹ = ತಳ್ಳುವಿಕೆ ÷ ಒಟ್ಟು ರೋಧ: {et} ÷ ({r} + ಕೋಶಗಳ ಒಳಗೆ {rt}) = <b>{i}</b>, ಹೊರೆಗೆ {v} V ಸಿಗುತ್ತದೆ.","sw.curM":"ಪ್ರವಾಹ = ತಳ್ಳುವಿಕೆ ÷ ಒಟ್ಟು ರೋಧ: {et} ÷ ({r} + ಕೋಶಗಳ ಒಳಗೆ {rt}) = <b>{i}</b> (ಮಿಲಿಆಂಪಿಯರ್: ಆಂಪಿಯರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ), ಹೊರೆಗೆ {v} V ಸಿಗುತ್ತದೆ.",
  "name":"ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಕೋಶಗಳು (ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ)","short":"E = E₊ − E₋",
  "fsub":"ಕೋಶ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಯನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತದೆ: ಆನೋಡ್ (−) ಉತ್ಕರ್ಷಣಗೊಂಡು ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ, ಅವು ತಂತಿಯ ಮೂಲಕ ಕ್ಯಾಥೋಡ್ (+) ಗೆ ಹೋಗುತ್ತವೆ; ಸರಣಿಯಲ್ಲಿನ ಕೋಶಗಳ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲಗಳು ಕೂಡುತ್ತವೆ",
  "idea":"ವಿದ್ಯುದ್ವಿಭಾಜ್ಯದಲ್ಲಿ ಎರಡು ಬೇರೆ ವಿದ್ಯುದ್ವಾರಗಳು ಒಂದು ಕೋಶ. ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲವಾದದ್ದು ಎಲೆಕ್ಟ್ರಾನ್ ಬಿಡುತ್ತದೆ (ಆನೋಡ್‌ನಲ್ಲಿ ಉತ್ಕರ್ಷಣ); ಅವು ಹೊರಗಿನ ಮಂಡಲದ ಮೂಲಕ ಇನ್ನೊಂದು ವಿದ್ಯುದ್ವಾರಕ್ಕೆ ಹೋಗುತ್ತವೆ (ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಅಪಕರ್ಷಣ), ಒಳಗೆ ಅಯಾನುಗಳು ಚಲಿಸುತ್ತವೆ. ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಎರಡು ವಿದ್ಯುದ್ವಾರ ವಿಭವಗಳ ವ್ಯತ್ಯಾಸ; ಕೋಶದ ಆಂತರಿಕ ರೋಧ ವೋಲ್ಟೇಜಿನ ಒಂದು ಭಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "p.n":"ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳು","p.R":"ಹೊರೆ ರೋಧ",
  "ex.aa":"🔦 ಟಾರ್ಚ್‌ನಲ್ಲಿ AA ಕೋಶಗಳು","ex.lead":"🚗 ಕಾರಿನ ಸೀಸ-ಆಮ್ಲ ಬ್ಯಾಟರಿ","ex.lemon":"🍋 ನಿಂಬೆ ಕೋಶ (ತರಗತಿ ಪ್ರದರ್ಶನ ಮಾತ್ರ)","ex.liion":"📱 ಫೋನ್ ಲಿಥಿಯಂ-ಅಯಾನ್ ಬ್ಯಾಟರಿ",
  "aa.an":"ಸತು","aa.ca":"ಮ್ಯಾಂಗನೀಸ್ ಡೈಆಕ್ಸೈಡ್","lead.an":"ಸೀಸ","lead.ca":"ಸೀಸದ ಡೈಆಕ್ಸೈಡ್","lemon.an":"ಸತು","lemon.ca":"ತಾಮ್ರ","liion.an":"ಲಿಥಿಯಂ ಇರುವ ಗ್ರಾಫೈಟ್","liion.ca":"ಲಿಥಿಯಂ ಕೋಬಾಲ್ಟ್ ಆಕ್ಸೈಡ್",
  "v.an":"ಆನೋಡ್ (−), ಉತ್ಕರ್ಷಣ","v.ca":"ಕ್ಯಾಥೋಡ್ (+), ಅಪಕರ್ಷಣ","v.Et":"{n} ಕೋಶಗಳ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ","v.r":"ಆಂತರಿಕ ರೋಧ","v.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ","v.V":"ಹೊರೆಯ ಮೇಲಿನ ವೋಲ್ಟೇಜ್","v.W":"ಹೊರೆಗೆ ಸಾಮರ್ಥ್ಯ",
  "t1":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {an} ಆನೋಡ್ (−) ನಿಂದ ಹೊರಡುತ್ತವೆ (ಅದು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ), ತಂತಿಯ ಮೂಲಕ {ca} ಕ್ಯಾಥೋಡ್ (+) ಗೆ ಹೋಗುತ್ತವೆ; ಅಲ್ಲಿ ಅಪಕರ್ಷಣ ನಡೆಯುತ್ತದೆ.",
  "t2":"ಒಂದು ಕೋಶದ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ = E₊ − E₋ = {ec} − ({ea}) = {E} V; ಸರಣಿಯಲ್ಲಿ {n} ಕೋಶಗಳು {Et} V ಕೊಡುತ್ತವೆ.",
  "t3":"{R} Ω ಹೊರೆ ಮತ್ತು ಕೋಶಗಳ ಒಳಗೆ {rt} Ω ಇದ್ದಾಗ: I = {Et} ÷ ({R} + {rt}) = {I}; ಆದ್ದರಿಂದ ಹೊರೆಗೆ {V} V ಸಿಗುತ್ತದೆ.",
  "t4.aa":"ಒಂದು ಕ್ಷಾರೀಯ AA ಕೋಶ 1.5 V ಕೊಡುತ್ತದೆ; ಸರಣಿಯಲ್ಲಿ ಎರಡು ಟಾರ್ಚ್‌ಗೆ 3 V ಕೊಡುತ್ತವೆ. ಬಳಸಿದ ಕೋಶಗಳನ್ನು ಮರುಬಳಕೆಗೆ ಕೊಡಿ; ಬೆಂಕಿಗೆ ಎಂದೂ ಹಾಕಬೇಡಿ.",
  "t4.lead":"ಕಾರಿನ ಬ್ಯಾಟರಿಯಲ್ಲಿ 2 V ನ ಆರು ಸೀಸ-ಆಮ್ಲ ಕೋಶಗಳು ಸರಣಿಯಲ್ಲಿವೆ = 12 V. ತುಂಬಾ ಕಡಿಮೆ ಆಂತರಿಕ ರೋಧದಿಂದ ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರಿಗೆ ನೂರಾರು ಆಂಪಿಯರ್ ಕೊಡಬಲ್ಲದು. ಅದರಲ್ಲಿ ಆಮ್ಲ ಇದೆ: ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ತೆರೆಯಬೇಕು ಅಥವಾ ತುಂಬಬೇಕು.",
  "t4.lemon":"ಶಿಕ್ಷಕರು ಮಾಡುವ ತರಗತಿ ಪ್ರದರ್ಶನ ಮಾತ್ರ: ನಿಂಬೆಯಲ್ಲಿ ಸತು ಮತ್ತು ತಾಮ್ರದ ಪಟ್ಟಿಗಳು ಸುಮಾರು 0.9 V ಕೊಡುತ್ತವೆ. ದೊಡ್ಡ ಆಂತರಿಕ ರೋಧದಿಂದ ತುಂಬಾ ಸಣ್ಣ ಪ್ರವಾಹ ಮಾತ್ರ ಬರುತ್ತದೆ; LED ಅಥವಾ ಗಡಿಯಾರಕ್ಕೆ ಸಾಕು, ಬಲ್ಬಿಗೆ ಅಲ್ಲ. ನಂತರ ಆ ನಿಂಬೆಯನ್ನು ತಿನ್ನಬೇಡಿ.",
  "t4.liion":"ಫೋನ್ ಲಿಥಿಯಂ-ಅಯಾನ್ ಕೋಶ ಸುಮಾರು 3.7 V ಕೊಡುತ್ತದೆ. ಒಳಗೆ ಲಿಥಿಯಂ ಅಯಾನುಗಳು ಚಲಿಸುತ್ತವೆ, ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮಂಡಲದಲ್ಲಿ ಸುತ್ತುತ್ತವೆ; ಚಾರ್ಜ್ ಮಾಡಿದಾಗ ಅವು ಹಿಂದಿರುಗುತ್ತವೆ. ಊದಿಕೊಂಡ ಅಥವಾ ಹಾಳಾದ ಬ್ಯಾಟರಿಯನ್ನು ಹಿರಿಯರಿಗೆ ಕೊಡಿ; ಎಂದೂ ಒತ್ತಬೇಡಿ, ಚುಚ್ಚಬೇಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಕೋಶಗಳು, ಪ್ರತಿಯೊಂದಕ್ಕೂ E₊ = {ec} V, E₋ = {ea} V ಮತ್ತು ಒಳಗೆ {r} Ω; ಇವು {R} Ω ಹೊರೆಯನ್ನು ನಡೆಸುತ್ತವೆ. ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ, ಪ್ರವಾಹ ಮತ್ತು ಹೊರೆಯ ಮೇಲಿನ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"E = {Et} V, I = {I}, V = {V} V",
  "q2":"ಒಂದು ಕೋಶ {a} (E = {ea} V) ಮತ್ತು {b} (E = {eb} V) ಯಿಂದ ಮಾಡಲಾಗಿದೆ. ಅದರ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಎಷ್ಟು, ಯಾವ ಲೋಹ ಆನೋಡ್ (−)?",
  "s2a":"ಹೆಚ್ಚು ಋಣಾತ್ಮಕ ಲೋಹ {a} ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುತ್ತದೆ: ಅದೇ ಆನೋಡ್.",
  "a2":"{E} V; ಆನೋಡ್ {a}",
  "q3":"ಒಂದು ಆಟಿಕೆಗೆ {V} V ಬೇಕು. 1.5 V ಕೋಶಗಳನ್ನು ಎಷ್ಟು ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಬೇಕು?",
  "a3":"{n} ಕೋಶಗಳು",
  "q4":"12 V ಕಾರ್ ಬ್ಯಾಟರಿಯ ಆಂತರಿಕ ರೋಧ 0.02 Ω. ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರಿನ ರೋಧ {R} Ω. ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯುತ್ತದೆ?",
  "und.n":"{V} V → {n} ಕೋಶಗಳು",
  "c.an":"ಆನೋಡ್ (−) · ಉತ್ಕರ್ಷಣ","c.ca":"ಕ್ಯಾಥೋಡ್ (+) · ಅಪಕರ್ಷಣ","c.e":"e⁻ ↑","c.series":"ಸರಣಿಯಲ್ಲಿ {n} = {Et} V","c.Et":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ: {Et} V","c.r":"ಒಳಗೆ: {rt} Ω",
  "ex.fuel":"🚌 ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶದ ಬಸ್",
  "ex.clock":"🕰️ ಗೋಡೆ ಗಡಿಯಾರದಲ್ಲಿ ಒಣ ಕೋಶ",
  "fuel.an":"ಪ್ಲಾಟಿನಂ ಮೇಲೆ ಹೈಡ್ರೋಜನ್",
  "fuel.ca":"ಪ್ಲಾಟಿನಂ ಮೇಲೆ ಆಮ್ಲಜನಕ",
  "clock.an":"ಸತುವಿನ ಡಬ್ಬಿ",
  "clock.ca":"ಕಾರ್ಬನ್ ಸರಳಿನ ಸುತ್ತ ಮ್ಯಾಂಗನೀಸ್ ಡೈಆಕ್ಸೈಡ್",
  "v.cn":"ಕೋಶ ಸಂಕೇತ",
  "t5":"ಕೋಶ ಸಂಕೇತ: {cn}. ಆನೋಡ್ ಎಡಕ್ಕೆ, ಕ್ಯಾಥೋಡ್ ಬಲಕ್ಕೆ; | ಹಂತದ ಗಡಿ, ‖ ಲವಣ ಸೇತುವೆ. E(ಕೋಶ) = E(ಬಲ) − E(ಎಡ) = {E} V.",
  "t6":"ಗ್ಯಾಲ್ವಾನಿಕ್ ಅಥವಾ ವಿದ್ಯುದ್ವಿಭಜನಾ? ಇಲ್ಲಿ ಸ್ವಯಂಪ್ರೇರಿತ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ (ΔG < 0) {E} V ವಿದ್ಯುತ್ ಕೊಡುತ್ತದೆ: ಗ್ಯಾಲ್ವಾನಿಕ್ ಕೋಶ. ವಿದ್ಯುದ್ವಿಭಜನಾ ಕೋಶದಲ್ಲಿ E⁠M⁠F ಗಿಂತ ದೊಡ್ಡ ಹೊರಗಿನ ಮೂಲ ಕ್ರಿಯೆಯನ್ನು ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಸುತ್ತದೆ, ಬ್ಯಾಟರಿ ಚಾರ್ಜ್ ಮಾಡುವಾಗ ಅಥವಾ ಚಮಚಕ್ಕೆ ಬೆಳ್ಳಿ ಲೇಪಿಸುವಾಗಿನಂತೆ.",
  "t4.fuel":"ಇಂಧನ ಕೋಶಕ್ಕೆ ನಿರಂತರ ಇಂಧನ ಬರುತ್ತದೆ: ಆನೋಡ್‌ನಲ್ಲಿ ಹೈಡ್ರೋಜನ್, ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಗಾಳಿಯ ಆಮ್ಲಜನಕ, ನಡುವೆ K⁠O⁠H ದ್ರಾವಣ ಅಥವಾ ಪಾಲಿಮರ್ ಪೊರೆ. 2H₂ + O₂ → 2H₂O ಪ್ರತಿ ಕೋಶಕ್ಕೆ 1.23 V (ಕೆಲಸ ಮಾಡುವಾಗ ಸುಮಾರು 0.7 V) ಕೊಡುತ್ತದೆ; ನೀರು ಮಾತ್ರ ಹೊರಬರುತ್ತದೆ. ಅಪೊಲೊ ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಗಳು ಇವನ್ನು ಬಳಸಿದವು; ಇಂದು ಕೆಲವು ಬಸ್‌ಗಳೂ. ಹೈಡ್ರೋಜನ್ ಅನ್ನು ತರಬೇತಿ ಪಡೆದ ಎಂಜಿನಿಯರ್‌ಗಳೇ ನಿರ್ವಹಿಸುತ್ತಾರೆ.",
  "t4.clock":"ಲೆಕ್ಲಾಂಶೆ ಒಣ ಕೋಶ: ಸತುವಿನ ಡಬ್ಬಿ (ಆನೋಡ್), N⁠H₄Cl ಮತ್ತು Zn⁠Cl₂ ತೇವದ ಲೇಪ, Mn⁠O₂ ನಲ್ಲಿರುವ ಕಾರ್ಬನ್ ಸರಳು (ಕ್ಯಾಥೋಡ್) ಸುಮಾರು 1.5 V ಕೊಡುತ್ತವೆ. ವಿದ್ಯುದ್ವಿಭಾಜ್ಯ ಲೇಪವಾಗಿರುವುದರಿಂದ ಚೆಲ್ಲುವುದಿಲ್ಲ; ಅದಕ್ಕೇ ಒಣ ಕೋಶ. ಇದನ್ನು ಮತ್ತೆ ಚಾರ್ಜ್ ಮಾಡಲಾಗದು: ಮರುಬಳಕೆಗೆ ಕೊಡಿ.",
  "q5":"{a} (E° = {ea} V) ಮತ್ತು {b} (E° = {eb} V) ಯಿಂದ ಮಾಡಿದ ಕೋಶದ ಸಂಕೇತ ಬರೆದು, ಅದರ E⁠M⁠F ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"{a} ಹೆಚ್ಚು ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಅದು ಆನೋಡ್, ಎಡಕ್ಕೆ; {b} ಕ್ಯಾಥೋಡ್, ಬಲಕ್ಕೆ",
  "q6":"ಒಂದು ಸೀಸ-ಆಮ್ಲ ಬ್ಯಾಟರಿಯಲ್ಲಿ 2.05 V ಯ {n} ಕೋಶಗಳಿವೆ. ಅದನ್ನು ಮರುಚಾರ್ಜ್ ಮಾಡಲು ಚಾರ್ಜರ್ ಏನು ಮಾಡಬೇಕು?",
  "s6b":"ಚಾರ್ಜ್ ಮಾಡುವುದು ವಿದ್ಯುದ್ವಿಭಜನೆ: ಚಾರ್ಜರ್ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ {E} V ಗಿಂತ ಹೆಚ್ಚು ತಳ್ಳಬೇಕು",
  "a6":"{E} V ಗಿಂತ ಹೆಚ್ಚು, ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ (ವಿದ್ಯುದ್ವಿಭಜನಾ ಕೋಶ)",
  "q7":"ಹೈಡ್ರೋಜನ್ ಇಂಧನ ಕೋಶ ಕೆಲಸ ಮಾಡುವಾಗ ಪ್ರತಿ ಕೋಶಕ್ಕೆ ಸುಮಾರು 0.7 V ಕೊಡುತ್ತದೆ. {V} V ಬಸ್ ವ್ಯವಸ್ಥೆಗೆ ಸರಣಿಯಲ್ಲಿ ಎಷ್ಟು ಕೋಶಗಳು ಬೇಕು?",
  "s7b":"n = {V} ÷ 0.7 → ಮೇಲಿನ ಪೂರ್ಣಾಂಕ: {n}",
  "a7":"{n} ಕೋಶಗಳು"
 }
},
kw:{
  en:{law:["electrochemical cell","galvanic cell","voltaic cell","emf","electrode potential","anode","cathode","cell voltage"],
    ex:{aa:["aa batter","aa cell","alkaline","torch","flashlight"],lead:["lead-acid","lead acid","car battery","headlight"],lemon:["lemon cell","lemon batter","lemons","fruit battery","potato battery"],liion:["li-ion","lithium","phone battery","mobile battery","power bank"],fuel:["fuel cell", "hydrogen bus", "fuel-cell"],clock:["dry cell", "leclanche", "leclanché", "wall clock"]},
    param:{n:["cells"],R:["load"]},
    cells:["aa ","cell","batter","lemon","lithium","li-ion"],fc:["fuel cell", "dry cell", "leclanch", "cell notation"],rb:["fuel cell","dry cell","cell notation"]},
  es:{law:["pila electroquímica","pila galvánica","celda galvánica","fuerza electromotriz","fem","potencial de electrodo","ánodo","cátodo"],
    ex:{aa:["pilas aa","pila aa","alcalina","linterna"],lead:["plomo-ácido","plomo ácido","batería del coche","faros"],lemon:["pila de limón","limones","batería de fruta"],liion:["iones de litio","litio","batería del teléfono","batería del celular"],fuel:["pila de combustible", "autobús de hidrógeno"],clock:["pila seca", "leclanché", "reloj de pared"]},
    param:{n:["pilas"],R:["carga"]},
    cells:["pila","limon","limón","batería","celda"],fc:["pila de combustible", "pila seca", "leclanché"],rb:["pila de combustible","pila seca","pila de limón","plomo-ácido","iones de litio"]},
  hi:{law:["विद्युत रासायनिक सेल","विद्युत वाहक बल","इलेक्ट्रोड विभव","ऐनोड","कैथोड","गैल्वेनी सेल"],
    ex:{aa:["aa सेल","टॉर्च","क्षारीय सेल"],lead:["सीसा-अम्ल","लेड-एसिड","कार की बैटरी"],lemon:["नींबू सेल","नींबू की बैटरी","नींबू"],liion:["लिथियम-आयन","लिथियम","मोबाइल की बैटरी","फ़ोन की बैटरी"],fuel:["ईंधन सेल", "हाइड्रोजन बस"],clock:["शुष्क सेल", "दीवार घड़ी", "लेक्लांशे"]},
    param:{n:["सेल"],R:["लोड"]},
    cells:["सेल","नींबू","बैटरी"],fc:["ईंधन सेल", "शुष्क सेल", "सेल का निरूपण"],rb:["ईंधन सेल","शुष्क सेल","सेल का निरूपण","विद्युत रासायनिक सेल","विद्युत वाहक बल","सीसा-अम्ल","नींबू सेल","लिथियम-आयन"]},
  te:{law:["విద్యుత్ రసాయన ఘటం","విద్యుచ్చాలక బలం","ఎలక్ట్రోడ్ పొటెన్షియల్","ఆనోడ్","కాథోడ్","గాల్వానిక్ ఘటం"],
    ex:{aa:["aa ఘట","టార్చి","క్షార ఘటం"],lead:["సీస-ఆమ్ల","లెడ్-యాసిడ్","కారు బ్యాటరీ"],lemon:["నిమ్మకాయ ఘటం","నిమ్మకాయ"],liion:["లిథియం-అయాన్","లిథియం","ఫోన్ బ్యాటరీ","మొబైల్ బ్యాటరీ"],fuel:["ఇంధన ఘట", "హైడ్రోజన్ బస్సు"],clock:["పొడి ఘట", "గోడ గడియార", "లెక్లాంచె"]},
    param:{n:["ఘటాల"],R:["లోడ్"]},
    cells:["ఘట","నిమ్మకాయ","బ్యాటరీ"],fc:["ఇంధన ఘట", "పొడి ఘట"],rb:["ఇంధన ఘట","పొడి ఘట","విద్యుత్ రసాయన ఘట","విద్యుచ్చాలక బలం","సీస-ఆమ్ల","నిమ్మకాయ ఘటం","లిథియం-అయాన్"]},
  ta:{law:["மின்வேதிக் கலம்","மின்னியக்கு விசை","மின்முனை மின்னழுத்தம்","ஆனோடு","கேத்தோடு","கால்வானிக் கலம்"],
    ex:{aa:["aa கல","டார்ச்","கார மின்கலம்"],lead:["ஈய-அமில","கார் மின்கலம்","கார் பேட்டரி"],lemon:["எலுமிச்சை மின்கல","எலுமிச்சை"],liion:["லித்தியம்-அயனி","லித்தியம்","கைபேசி மின்கலம்","மொபைல் பேட்டரி"],fuel:["எரிபொருள் மின்கல", "ஹைட்ரஜன் பேருந்து"],clock:["உலர் மின்கல", "சுவர்க் கடிகார", "லெக்லாஞ்சே"]},
    param:{n:["கலங்க"],R:["சுமை"]},
    cells:["கல","எலுமிச்சை","மின்கல","பேட்டரி"],fc:["எரிபொருள் மின்கல", "உலர் மின்கல"],rb:["எரிபொருள் மின்கல","உலர் மின்கல","மின்வேதிக் கல","மின்னியக்கு விசை","ஈய-அமில","எலுமிச்சை மின்கல","லித்தியம்-அயனி"]},
  kn:{law:["ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಕೋಶ","ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ","ವಿದ್ಯುದ್ವಾರ ವಿಭವ","ಆನೋಡ್","ಕ್ಯಾಥೋಡ್","ಗ್ಯಾಲ್ವಾನಿಕ್ ಕೋಶ"],
    ex:{aa:["aa ಸೆಲ್","aa ಕೋಶ","ಟಾರ್ಚ್"],lead:["ಸೀಸ-ಆಮ್ಲ","ಕಾರಿನ ಬ್ಯಾಟರಿ","ಕಾರ್ ಬ್ಯಾಟರಿ"],lemon:["ನಿಂಬೆ ಕೋಶ","ನಿಂಬೆ"],liion:["ಲಿಥಿಯಂ-ಅಯಾನ್","ಲಿಥಿಯಂ","ಫೋನ್ ಬ್ಯಾಟರಿ","ಮೊಬೈಲ್ ಬ್ಯಾಟರಿ"],fuel:["ಇಂಧನ ಕೋಶ", "ಹೈಡ್ರೋಜನ್ ಬಸ್"],clock:["ಒಣ ಕೋಶ", "ಗೋಡೆ ಗಡಿಯಾರ", "ಲೆಕ್ಲಾಂಶೆ"]},
    param:{n:["ಕೋಶಗಳ"],R:["ಹೊರೆ"]},
    cells:["aa ","ಸೆಲ್","ಕೋಶ","ನಿಂಬೆ","ಬ್ಯಾಟರಿ"],fc:["ಇಂಧನ ಕೋಶ", "ಒಣ ಕೋಶ"],rb:["ಇಂಧನ ಕೋಶ","ಒಣ ಕೋಶ","ವಿದ್ಯುತ್ ರಾಸಾಯನಿಕ ಕೋಶ","ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ","ಸೀಸ-ಆಮ್ಲ","ನಿಂಬೆ ಕೋಶ","ಲಿಥಿಯಂ-ಅಯಾನ್"]}
}
});
})(window.TB);
