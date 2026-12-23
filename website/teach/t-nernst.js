// Nernst Equation & Cell Potential — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='nernst', tx=TB.tr(ID);
// E = E° − (2.303 RT ÷ nF)·log Q; at 25 °C the slope is 0.0592 ÷ n V per decade of Q; E = 0 at equilibrium (log K = nE° ÷ 0.0592); ΔG = −nFE
const num=(v,d)=>isFinite(+v)?+v:d, F=96485, K25=0.05916;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const pow10=e=>{ const k=Math.round(e*100)/100; if(Math.abs(k-Math.round(k))<1e-9) return '10'+String(Math.round(k)).split('').map(d=>SUP[d]||'').join('');
  const i=Math.floor(k), m=Math.pow(10,k-i); return fmt(m,2)+' × 10'+String(i).split('').map(d=>SUP[d]||'').join(''); };
const J='\u2060', NFE='nF'+J+'E';   // word joiner: a formula, not an English word
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=L[k].replace(/nFE/g,NFE); })); return o; };
const sg=v=>(v<0?'−':'')+fmt(Math.abs(v),3);
function calc(p){ const E0=clamp(num(p.E0,1.1),-3,3), n=clamp(Math.round(num(p.n,2)),1,4), lq=clamp(num(p.lq,0),-14,14), T=clamp(num(p.T,25),0,100), Tk=T+273.15;
  const s=2.303*8.314*Tk/(n*F), E=E0-s*lq, G=-n*F*E/1000, lk=E0/s;
  return {E0,n,lq,T,s,E,G,lk,dir:Math.abs(E)<0.0005?0:E>0?1:-1}; }
TB.topic({
id:ID, subj:'chem', ord:65, short:"E = E° − (0.0592/n) log Q",
hint:["volt"],
route:[{re:'nernst', kw:'nn', s:20},{re:'nernst|cell potential|concentration cell|reaction quotient|log\\s*q\\b|\\be\\s?°|e°\\s?cell|\\be\\s?cell\\b|\\becell\\b|ecuaci[oó]n de nernst|potencial de (la )?(celda|pila)|pila de concentraci|cociente de reacci', kw:'ne', s:16}],   // beats Electrochemical Cells' "lead-acid / electrode potential", pH Scale and Corrosion
formula:'E = E° − (2.303 RT ÷ nF) · log Q = E° − (0.0592 ÷ n) · log Q at 25 °C',
params:{ E0:{l:'p.E0',u:'V',min:-3,max:3,step:0.01,kind:'volt'}, n:{l:'p.n',u:'',min:1,max:4,step:1}, lq:{l:'p.lq',u:'',min:-14,max:14,step:0.1}, T:{l:'p.T',u:'°C',min:0,max:100,step:1} },
examples:[
  {id:'battery',set:{E0:2.05,n:2,lq:-2,T:25}},
  {id:'conc',set:{E0:0,n:2,lq:-2,T:25}},
  {id:'phmeter',set:{E0:0,n:1,lq:7,T:25}},
  {id:'rust',set:{E0:-0.44,n:2,lq:6,T:25}}
],
calc,
vals(p,r,ex){ return [['E°',sg(r.E0)+' V'],['n',String(r.n)],['log Q',fmt(r.lq,1)],[tx('v.s'),fmt(r.s,4)+' V'],['E',sg(r.E)+' V'],['ΔG',fmt(r.G,1)+' kJ'],
  [tx('v.k'),'log K = '+fmt(r.lk,1)],[tx('v.dir'),tx('d.'+r.dir)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], mv=fmt(r.s*1000,1), N=t=>+String(t).replace('−','-').replace(/,/g,''), lq=r.lq, m=v=>(v<0?'−':'')+fmt(Math.abs(v),1), shV=sg(r.s*lq), S=(k,v)=>tx('sw.'+k,v);
  const st=['battery','conc','phmeter','rust'].includes(ex.id)?S('st.'+ex.id):'';
  out.push(st+' '+S(r.n>1?'board':'board1',{E0:sg(r.E0),n:r.n,T:fmt(r.T,0)}));
  out.push(S('idea'));
  out.push(S('lq',{lq:m(lq)})+' '+(Math.abs(lq)<0.05?S('q1'):S(lq<0?'qs':'qp',{Q:pow10(lq)}))
    +' '+S('shift',{mv,l:lq<0?'('+m(lq)+')':m(lq),d:fmt(r.s*lq*1000,0).replace('-','−')}));
  const E3=sg(r.E), c=N(sg(r.E0))-N(shV);
  out.push(S('E',{E0:sg(r.E0),sh:r.s*lq<0?'('+shV+')':shV,e:Math.abs(c-N(E3))<0.0005?'=':'≈',E:E3})+' '
    +S(ex.id==='phmeter'?'v.ph':r.dir>0?'v.fwd':r.dir<0?(ex.id==='rust'?'v.rust':'v.back'):'v.zero'));
  if(ex.id==='rust') out.push(S('zinc'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{T:fmt(r.T,0),s:fmt(r.s,4),n:r.n}),tx('t2',{E0:sg(r.E0),s:fmt(r.s,4),lq:fmt(r.lq,1),E:sg(r.E)})+' '+tx('t2.'+r.dir,{G:fmt(r.G,1)}),tx('t3'),tx('t4.'+ex.id),
  tx('t5',{n:r.n,E:sg(r.E),G:fmt(r.G,1),G0:fmt(-r.n*F*r.E0/1000,1),lk:fmt(r.lk,1),T:fmt(r.T,0)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill();
  c.textBaseline='middle';
  // 1) E against log Q: a straight line of slope −0.0592/n through E° at log Q = 0
  label(c,tx('c.graph'),236,36,THEME.ink,15);
  const X0=70, X1=430, Y0=330, Y1=70, lo=r.E0-1.1, hi=r.E0+1.1, gx=q=>X0+(X1-X0)*(q+14)/28, gy=E=>Y0-(Y0-Y1)*(E-lo)/(hi-lo);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let q=-14;q<=14;q+=7){ c.beginPath(); c.moveTo(gx(q),Y1); c.lineTo(gx(q),Y0); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,Y1); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [-14,-7,0,7,14].forEach(q=>c.fillText(String(q),gx(q),Y0+14)); label(c,'log Q →',X1-6,Y0-14,THEME.muted,12,'right');
  c.textAlign='right'; c.fillText(sg(hi),X0-4,Y1); c.fillText(sg(lo),X0-4,Y0); c.textAlign='left'; c.fillText('E (V)',X0+4,Y1-10);
  if(lo<0&&hi>0){ c.setLineDash([5,5]); c.strokeStyle=THEME.good; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,gy(0)); c.lineTo(X1,gy(0)); c.stroke(); c.setLineDash([]); label(c,tx('c.eq'),X1-6,gy(0)+(gy(0)>Y0-50?-14:14),THEME.good,11,'right'); }
  const qa=-14, qb=-14+28*g; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(gx(qa),gy(r.E0-r.s*qa)); c.lineTo(gx(qb),gy(r.E0-r.s*qb)); c.stroke();
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(gx(0),gy(r.E0),5,0,7); c.fill(); label(c,'E° = '+sg(r.E0),gx(0)+8,gy(r.E0)-16,THEME.vel,12,'left');
  const px=gx(r.lq), py=gy(r.E); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+1.5*Math.sin(t*4),0,7); c.fill();
  label(c,'E = '+sg(r.E)+' V',clamp(px,X0+60,X1-60),py+(py<Y1+40?24:-22),THEME.force,14);
  label(c,tx('c.slope',{s:fmt(r.s*1000,1)}),236,374,THEME.muted,12);
  // 2) the cell: voltmeter, two half-cells, salt bridge; electrons flow while E ≠ 0
  label(c,tx('c.'+ex.id),707,36,THEME.ink,15);
  const L=560, R=850, by=230;
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(L,by-40); c.lineTo(L,96); c.lineTo(R,96); c.lineTo(R,by-40); c.stroke();
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(705,96,40,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.stroke();
  const ang=clamp(r.E/3,-1,1)*1.1*g; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(705,112); c.lineTo(705+30*Math.sin(ang),112-30*Math.cos(ang)); c.stroke();
  c.fillStyle=THEME.ink; c.font='900 15px '+CF; c.textAlign='center'; c.fillText(sg(r.E)+' V',705,150);
  if(r.dir){ const sp=Math.min(1,Math.abs(r.E))*0.6+0.15; for(let k=0;k<6;k++){ let f=((t*sp+k/6)%1); if(r.dir<0) f=1-f; const d=f*(2*(by-40-96)+(R-L)); let x,y;
      if(d<by-136){ x=L; y=by-40-d; } else if(d<by-136+(R-L)){ x=L+(d-(by-136)); y=96; } else { x=R; y=96+(d-(by-136)-(R-L)); }
      if(Math.abs(x-705)<42&&y<140) continue; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    label(c,'e⁻ '+(r.dir>0?'→':'←'),630,78,THEME.vel,12); }
  const ca=clamp(0.5+r.lq/28,0.08,0.92), cc=1-ca, tint=ex.id==='battery'?'255,213,79':ex.id==='conc'?'30,136,229':ex.id==='phmeter'?'239,83,80':'121,85,72';
  [[L,ca,'c.an'],[R,cc,'c.cat']].forEach(([x,a,k])=>{ c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.beginPath(); c.moveTo(x-60,by-20); c.lineTo(x-56,by+110); c.lineTo(x+56,by+110); c.lineTo(x+60,by-20); c.stroke();
    c.fillStyle='rgba('+tint+','+(0.12+0.6*a)+')'; c.fillRect(x-56,by+10,112,98); c.fillStyle=ex.id==='rust'&&x===L?'#8d6e63':'#90a4ae'; c.fillRect(x-7,by-40,14,120); label(c,tx(k),x,by+126,THEME.muted,11); });
  c.strokeStyle='#cfd8dc'; c.lineWidth=12; c.beginPath(); c.moveTo(L+30,by+40); c.lineTo(L+30,by-4); c.lineTo(R-30,by-4); c.lineTo(R-30,by+40); c.stroke();
  label(c,tx('c.bridge'),705,by-22,THEME.muted,11);
  label(c,'log Q = '+fmt(r.lq,1),705,by+60,THEME.gold,13);
  // 3) cards
  const cards=[['E°',sg(r.E0)+' V'],[tx('v.s'),fmt(r.s,4)+' V'],['E',sg(r.E)+' V'],['ΔG',fmt(r.G,1)+' kJ']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 26px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{E0:sg(r.E0),n:r.n,lq:fmt(r.lq,1),T:fmt(r.T,0)}),
    steps:[`2.303RT ÷ nF = 2.303 × 8.314 × ${fmt(r.T+273.15,1)} ÷ (${r.n} × 96485) = ${fmt(r.s,4)} V`,`E = ${sg(r.E0)} − ${fmt(r.s,4)} × (${fmt(r.lq,1)}) = ${sg(r.E)} V`,`ΔG = −${NFE} = −${r.n} × 96485 × ${sg(r.E)} = ${fmt(r.G,1)} kJ`],
    ans:'E = '+sg(r.E)+' V, ΔG = '+fmt(r.G,1)+' kJ'};
  const [zn,cu]=pick([[0.1,1],[1,0.01],[0.01,1],[0.5,0.05],[1,0.1]]), lq2=Math.log10(zn/cu), E2=1.10-K25/2*lq2;
  const q2={q:tx('q2',{zn,cu}),steps:[`Q = [Zn²⁺] ÷ [Cu²⁺] = ${zn} ÷ ${cu} → log Q = ${fmt(lq2,2)}`,`E = 1.10 − (0.0592 ÷ 2) × (${fmt(lq2,2)}) = ${sg(E2)} V`],ans:'E ≈ '+sg(E2)+' V'};
  const [c1,c2]=pick([[0.01,1],[0.001,0.1],[0.1,1],[0.05,0.5],[0.001,1]]), E3=K25/2*Math.log10(c2/c1);
  const q3={q:tx('q3',{a:c1,b:c2}),steps:[tx('s3a'),`E = (0.0592 ÷ 2) × log(${c2} ÷ ${c1}) = 0.0296 × ${fmt(Math.log10(c2/c1),0)} = ${sg(E3)} V`],ans:'E ≈ '+sg(E3)+' V'};
  const [n4,E4]=pick([[2,1.10],[1,0.46],[2,0.30],[2,0.0592],[1,0.0592],[3,0.2]]), lk4=n4*E4/K25;
  const q4={q:tx('q4',{n:n4,E:E4}),steps:[tx('s4a'),`log K = ${n4} × ${E4} ÷ 0.0592 = ${fmt(lk4,1)}`],ans:'K ≈ '+pow10(lk4)};
  const [E5,n5,c5]=pick([[1.10,2,'Zn | Zn²⁺ ‖ Cu²⁺ | Cu'],[0.46,2,'Cu | Cu²⁺ ‖ Ag⁺ | Ag'],[1.56,2,'Zn | Zn²⁺ ‖ Ag⁺ | Ag'],[2.71,2,'Mg | Mg²⁺ ‖ Cu²⁺ | Cu'],[0.78,2,'Ni | Ni²⁺ ‖ Ag⁺ | Ag']]), G5=-n5*F*E5/1000;
  const q5={q:tx('q5',{c:c5,E:fmt(E5,2),n:n5}),steps:[`ΔG° = −${NFE}° = −${n5} × 96485 × ${fmt(E5,2)} = ${fmt(G5*1000,0)} J`,`= ${fmt(G5,1)} kJ`,tx('s5c')],ans:'ΔG° = '+fmt(G5,1)+' kJ'};
  const [G6,n6]=pick([[-212.3,2],[-96.5,1],[-289.5,3],[-386,2],[-150,2]]), E6=-G6*1000/(n6*F);
  const q6={q:tx('q6',{G:fmt(G6,1),n:n6}),steps:[`E° = −ΔG° ÷ nF`,`E° = ${fmt(-G6*1000,0)} ÷ (${n6} × 96485) = ${fmt(E6,3)} V`],ans:'E° = '+fmt(E6,3)+' V'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw;
  const v=nums.filter(n=>n.kind==='volt'); if(v[0]) setP('E0',v[0].v*v[0].f,'E° = '+fmt(v[0].v*v[0].f,3)+' V');
  const ne=q.match(/(\d)\s*(?:electrons?|e⁻|e-|electrones|इलेक्ट्रॉन|ఎలక్ట్రాన్|எலக்ட்ரான்|ಇಲೆಕ್ಟ್ರಾನ್)/)||q.match(/(?:^|[^a-z])n\s*=\s*(\d)/);
  if(ne) setP('n',+ne[1]);
  const used=[]; if(ne) used.push(+ne[1]);
  const lg=q.match(/log\s*q\s*(?:=|:|is|es)?\s*([−-]?\s*\d+(?:\.\d+)?)/), qq=q.match(/(?:^|[^a-z])q\s*=\s*(\d+(?:\.\d+)?)(?:\s*(?:x|×)\s*10\s*\^?\s*([−-]?\d+)|e([−-]?\d+))?/);
  if(lg){ const vv=+lg[1].replace(/[−\s]/g,m=>m==='−'?'-':''); setP('lq',vv,'Q = '+pow10(vv)); used.push(Math.abs(vv),vv); }
  else if(qq){ const vv=(+qq[1])*Math.pow(10,+String(qq[2]||qq[3]||0).replace('−','-')); if(vv>0){ setP('lq',Math.log10(vv),'Q = '+pow10(Math.log10(vv))); used.push(+qq[1]); } }
  else { const ph=q.match(/ph\s*(?:=|:|of|is|de)?\s*(\d+(?:\.\d+)?)/); if(ph){ setP('lq',+ph[1],'pH '+ph[1]+' → Q = '+pow10(+ph[1])); used.push(+ph[1]); } }
  const mol=[]; nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''); if(/^(M(?![a-zA-Z])|mol\s*\/\s*l|molar)/i.test(a)&&!/^mm/i.test(a)){ mol.push(n.v); n.kind='used'; } });
  if(!lg&&!qq&&mol.length>=2&&mol[0]>0&&mol[1]>0) setP('lq',Math.log10(mol[0]/mol[1]),'Q = '+mol[0]+' ÷ '+mol[1]+' = '+pow10(Math.log10(mol[0]/mol[1])));
  const tc=raw.match(/(-?\d+(?:\.\d+)?)\s*°\s*C/i); if(tc){ setP('T',+tc[1]); used.push(+tc[1]); }
  nums.forEach(n=>{ if(!n.kind&&used.includes(n.v)) n.kind='used'; if(n.kind==='angle'&&tc&&n.v===+tc[1]) n.kind='used'; }); },
tests:[
  ["en","lead-acid car battery: cell potential with E° = 2.05 V, 2 electrons, log Q = -2","battery",{"E0":2.05,"n":2,"lq":-2,"T":25}],
  ["en","copper concentration cell in the lab: 0.01 M and 1 M, n = 2","conc",{"E0":0,"n":2,"lq":-2,"T":25}],
  ["en","Nernst equation for a pH meter electrode at pH 4, 1 electron","phmeter",{"E0":0,"n":1,"lq":4,"T":25}],
  ["en","corrosion potential of iron in sea water: Nernst, E° = -0.44 V, log Q = 6","rust",{"E0":-0.44,"n":2,"lq":6,"T":25}],
  ["en","Nernst equation for a car battery on a cold day at 0 °C","battery",{"E0":2.05,"n":2,"lq":-2,"T":0}],
  ["es","ecuación de Nernst en una batería de plomo de coche, log Q = -1","battery",{"E0":2.05,"n":2,"lq":-1,"T":25}],
  ["es","pila de concentración de cobre: 0.001 M y 0.1 M","conc",{"E0":0,"n":2,"lq":-2,"T":25}],
  ["hi","नेर्न्स्ट समीकरण: पीएच मीटर इलेक्ट्रोड, pH 9","phmeter",{"E0":0,"n":1,"lq":9,"T":25}],
  ["hi","कार की लेड-ऐसिड बैटरी का सेल विभव, नेर्न्स्ट","battery",{"E0":2.05,"n":2,"lq":-2,"T":25}],
  ["te","సముద్రపు నీటిలో ఇనుము క్షయం: నెర్న్‌స్ట్ సమీకరణం, log Q = 5","rust",{"E0":-0.44,"n":2,"lq":5,"T":25}],
  ["te","రాగి గాఢత ఘటం: 0.1 M, 1 M","conc",{"E0":0,"n":2,"lq":-1,"T":25}],
  ["ta","கார் ஈய-அமில மின்கலத்தின் மின்னழுத்தம்: நெர்ன்ஸ்ட் சமன்பாடு","battery",{"E0":2.05,"n":2,"lq":-2,"T":25}],
  ["ta","pH மீட்டர் மின்முனை: நெர்ன்ஸ்ட் சமன்பாடு, pH 7","phmeter",{"E0":0,"n":1,"lq":7,"T":25}],
  ["kn","ಕಡಲ ನೀರಿನಲ್ಲಿ ಕಬ್ಬಿಣದ ತುಕ್ಕು: ನರ್ನ್ಸ್ಟ್ ಸಮೀಕರಣ","rust",{"E0":-0.44,"n":2,"lq":6,"T":25}],
  ["kn","ತಾಮ್ರದ ಸಾರತೆ ಕೋಶ: ನರ್ನ್ಸ್ಟ್, 0.01 M ಮತ್ತು 1 M","conc",{"E0":0,"n":2,"lq":-2,"T":25}]
],
i18n:fixJ({
 en:{
   "sw.st.battery":"One cell of a car battery makes electricity from lead and acid.","sw.st.conc":"Two copper strips sit in copper solutions of different strength.","sw.st.phmeter":"A pH meter reads acidity as a tiny voltage.","sw.st.rust":"Iron on a ship slowly corrodes in sea water.","sw.board":"Board: E° = {E0} V (volts: the voltage at standard strength), {n} electrons moved each time, {T} °C.","sw.board1":"Board: E° = {E0} V (volts: the voltage at standard strength), {n} electron moved each time, {T} °C.","sw.idea":"Real voltage depends on what is left. Q compares products to reactants: lots of reactants (small Q) gives <b>more push</b>; products piling up (big Q) gives <b>less</b>. No push left means 0 V: a flat battery.","sw.lq":"log Q = {lq} counts tenfold steps:","sw.q1":"Q = 1, balanced.","sw.qs":"products are scarce (Q = {Q}).","sw.qp":"products have piled up (Q = {Q}).","sw.shift":"Each tenfold step shifts the voltage by {mv} mV (millivolts: thousandths of a volt), so the shift is {mv} × {l} ≈ {d} mV.","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>.","sw.v.ph":"The meter turns this voltage into a pH reading.","sw.v.fwd":"Positive: the reaction runs forward by itself, so current can flow.","sw.v.back":"Negative, so it runs backward instead.","sw.v.rust":"Negative, so it runs backward: iron dissolves (corrodes).","sw.v.zero":"Zero: balance (equilibrium), no current.","sw.zinc":"Zinc blocks on ship hulls corrode first and protect the steel.","sw.try":"Try it: move the log Q slider and watch the dot slide along the line; at E = 0 the battery is flat.",
  "name":"Nernst Equation & Cell Potential",
  "fsub":"a cell's voltage depends on concentrations through the reaction quotient Q: E falls by 0.0592/n V for every tenfold rise in Q (at 25 °C), and E = 0 at equilibrium",
  "idea":"E° is a cell's voltage when every concentration is 1 M. Real cells are not at standard conditions, so the Nernst equation corrects E° using Q, the ratio of products to reactants: more products (larger Q) lower the voltage, more reactants raise it. When the cell reaches equilibrium, Q = K and E = 0: the battery is flat. A positive E means the reaction runs forward on its own (ΔG = −nFE < 0).",
  "p.E0":"standard cell potential E°","p.n":"electrons transferred n","p.lq":"log Q (reaction quotient)","p.T":"temperature T",
  "ex.battery":"🚗 Lead-acid car battery","ex.conc":"🧪 Copper concentration cell","ex.phmeter":"🧫 pH meter electrode","ex.rust":"⚓ Corrosion of iron in the sea",
  "v.s":"slope 2.303RT ÷ nF","v.k":"equilibrium (E = 0)","v.dir":"reaction",
  "d.1":"runs forward","d.0":"at equilibrium","d.-1":"runs backward",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q. At {T} °C with n = {n}, E changes by {s} V for every tenfold change in Q.",
  "t2":"Here log Q = {lq}, so E = {E0} − {s} × ({lq}) = {E} V.",
  "t2.1":"E > 0: the reaction runs forward on its own (ΔG = −nFE = {G} kJ).",
  "t2.0":"E = 0: the cell is at equilibrium, Q = K, and no current flows (ΔG = {G} kJ).",
  "t2.-1":"E < 0: the forward reaction is not spontaneous; it runs backward (ΔG = {G} kJ).",
  "t3":"Ask: a battery's voltage stays almost steady for hours, then drops at the very end. Why? (E depends on log Q, so Q must change a hundredfold to move E by just a few hundredths of a volt.)",
  "t4.battery":"A charged car battery holds strong sulfuric acid, so Q is small and each cell gives a little over 2.05 V; six cells give about 12.6 V. As it discharges, the acid is used up, Q rises and the voltage slowly falls.",
  "t4.conc":"Two copper electrodes in Cu²⁺ solutions of different strength make a cell with E° = 0. Current flows only because the concentrations differ: E = (0.0592 ÷ 2)·log(strong ÷ weak), and it stops when they become equal.",
  "t4.phmeter":"A pH meter's glass electrode follows the Nernst equation: its voltage changes by about 59 mV per pH unit at 25 °C. The meter measures the voltage and shows it as pH, so it must be calibrated with buffers of known pH.",
  "t4.rust":"For iron, Fe²⁺ + 2e⁻ → Fe has E° = −0.44 V. In sea water [Fe²⁺] is tiny, so E is even more negative: iron gives up electrons easily and corrodes. Zinc blocks on ship hulls corrode instead, protecting the steel.",
  "c.graph":"E against log Q","c.eq":"E = 0: equilibrium","c.slope":"slope −{s} mV per decade of Q",
  "c.an":"anode (oxidation)","c.cat":"cathode (reduction)","c.bridge":"salt bridge",
  "c.battery":"one cell of a car battery","c.conc":"copper concentration cell","c.phmeter":"pH electrode vs reference","c.rust":"iron half-cell in the sea",
  "q1":"On the board: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C. Find the cell potential E and ΔG.",
  "q2":"A Daniell cell (E° = 1.10 V, n = 2) has [Zn²⁺] = {zn} M and [Cu²⁺] = {cu} M. Find E at 25 °C.",
  "q3":"A copper concentration cell has Cu²⁺ solutions of {a} M and {b} M. Find its voltage at 25 °C.",
  "s3a":"E° = 0; Q = weak ÷ strong, so E = (0.0592 ÷ 2)·log(strong ÷ weak)",
  "q4":"A cell has E° = {E} V and n = {n}. Find its equilibrium constant K at 25 °C.",
  "s4a":"at equilibrium E = 0, so log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE links the cell to energy: with n = {n} and E = {E} V, ΔG = {G} kJ per mole of reaction (F = 96485 C/mol). At standard conditions ΔG° = −nFE° = {G0} kJ, and because ΔG° = −2.303RT log K, log K = nE° ÷ (2.303RT/F) = {lk} at {T} °C.",
  "q5":"For the cell {c}, E° = {E} V and n = {n}. Find ΔG° and say whether the reaction is spontaneous.",
  "s5c":"ΔG° < 0, so the cell reaction is spontaneous (galvanic).",
  "q6":"A redox reaction has ΔG° = {G} kJ and transfers n = {n} electrons. What standard EMF E° would a cell based on it give?"
 },
 es:{
   "sw.st.battery":"Una celda de la batería de un coche produce electricidad con plomo y ácido.","sw.st.conc":"Dos tiras de cobre están en disoluciones de cobre de distinta concentración.","sw.st.phmeter":"Un pH-metro lee la acidez como un voltaje diminuto.","sw.st.rust":"El hierro de un barco se corroe poco a poco en el agua de mar.","sw.board":"Pizarra: E° = {E0} V (voltios: el voltaje a concentración estándar), {n} electrones transferidos cada vez, {T} °C.","sw.board1":"Pizarra: E° = {E0} V (voltios: el voltaje a concentración estándar), {n} electrón transferido cada vez, {T} °C.","sw.idea":"El voltaje real depende de lo que queda. Q compara productos con reactivos: muchos reactivos (Q pequeño) dan <b>más empuje</b>; si se acumulan productos (Q grande), dan <b>menos</b>. Sin empuje, 0 V: una batería agotada.","sw.lq":"log Q = {lq} cuenta pasos de diez en diez:","sw.q1":"Q = 1, equilibrado.","sw.qs":"hay pocos productos (Q = {Q}).","sw.qp":"se han acumulado productos (Q = {Q}).","sw.shift":"Cada paso de diez cambia el voltaje en {mv} mV (milivoltios: milésimas de voltio), así que el cambio es {mv} × {l} ≈ {d} mV.","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>.","sw.v.ph":"El aparato convierte este voltaje en una lectura de pH.","sw.v.fwd":"Positivo: la reacción avanza sola, así que puede circular corriente.","sw.v.back":"Negativo, así que retrocede.","sw.v.rust":"Negativo, así que retrocede: el hierro se disuelve (se corroe).","sw.v.zero":"Cero: equilibrio, no hay corriente.","sw.zinc":"Los bloques de zinc del casco del barco se corroen primero y protegen el acero.","sw.try":"Pruébalo: mueve el control de log Q y mira cómo el punto se desliza por la recta; en E = 0 la batería está agotada.",
  "name":"Ecuación de Nernst y potencial de celda",
  "fsub":"el voltaje de una pila depende de las concentraciones a través del cociente de reacción Q: E baja 0.0592/n V por cada aumento de diez veces en Q (a 25 °C) y E = 0 en el equilibrio",
  "idea":"E° es el voltaje de una pila con todas las concentraciones a 1 M. Las pilas reales no están en condiciones estándar, así que la ecuación de Nernst corrige E° con Q, el cociente productos/reactivos: más productos (Q mayor) bajan el voltaje y más reactivos lo suben. En el equilibrio Q = K y E = 0: la pila está agotada. Un E positivo indica que la reacción avanza sola (ΔG = −nFE < 0).",
  "p.E0":"potencial estándar de la pila E°","p.n":"electrones transferidos n","p.lq":"log Q (cociente de reacción)","p.T":"temperatura T",
  "ex.battery":"🚗 Batería de plomo y ácido del coche","ex.conc":"🧪 Pila de concentración de cobre","ex.phmeter":"🧫 Electrodo de un pH-metro","ex.rust":"⚓ Corrosión del hierro en el mar",
  "v.s":"pendiente 2.303RT ÷ nF","v.k":"equilibrio (E = 0)","v.dir":"reacción",
  "d.1":"avanza","d.0":"en equilibrio","d.-1":"retrocede",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q. A {T} °C con n = {n}, E cambia {s} V por cada cambio de diez veces en Q.",
  "t2":"Aquí log Q = {lq}, así que E = {E0} − {s} × ({lq}) = {E} V.",
  "t2.1":"E > 0: la reacción avanza sola (ΔG = −nFE = {G} kJ).",
  "t2.0":"E = 0: la pila está en equilibrio, Q = K, y no pasa corriente (ΔG = {G} kJ).",
  "t2.-1":"E < 0: la reacción directa no es espontánea; va hacia atrás (ΔG = {G} kJ).",
  "t3":"Pregunta: el voltaje de una batería se mantiene casi fijo durante horas y cae al final. ¿Por qué? (E depende de log Q: Q debe cambiar cien veces para mover E unas centésimas de voltio.)",
  "t4.battery":"Una batería cargada tiene ácido sulfúrico concentrado, así que Q es pequeño y cada celda da algo más de 2.05 V; seis celdas dan unos 12.6 V. Al descargarse se gasta el ácido, Q sube y el voltaje baja poco a poco.",
  "t4.conc":"Dos electrodos de cobre en disoluciones de Cu²⁺ de distinta concentración forman una pila con E° = 0. La corriente pasa solo porque las concentraciones difieren: E = (0.0592 ÷ 2)·log(concentrada ÷ diluida), y se detiene cuando se igualan.",
  "t4.phmeter":"El electrodo de vidrio de un pH-metro sigue la ecuación de Nernst: su voltaje cambia unos 59 mV por unidad de pH a 25 °C. El aparato mide el voltaje y lo muestra como pH, por eso se calibra con tampones de pH conocido.",
  "t4.rust":"Para el hierro, Fe²⁺ + 2e⁻ → Fe tiene E° = −0.44 V. En el mar [Fe²⁺] es diminuta, así que E es aún más negativo: el hierro cede electrones con facilidad y se corroe. Los bloques de zinc de los cascos se corroen en su lugar y protegen el acero.",
  "c.graph":"E frente a log Q","c.eq":"E = 0: equilibrio","c.slope":"pendiente −{s} mV por década de Q",
  "c.an":"ánodo (oxidación)","c.cat":"cátodo (reducción)","c.bridge":"puente salino",
  "c.battery":"una celda de la batería","c.conc":"pila de concentración","c.phmeter":"electrodo de pH y referencia","c.rust":"semipila de hierro en el mar",
  "q1":"En la pizarra: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C. Halla el potencial de la pila E y ΔG.",
  "q2":"Una pila Daniell (E° = 1.10 V, n = 2) tiene [Zn²⁺] = {zn} M y [Cu²⁺] = {cu} M. Halla E a 25 °C.",
  "q3":"Una pila de concentración de cobre tiene disoluciones de Cu²⁺ de {a} M y {b} M. Halla su voltaje a 25 °C.",
  "s3a":"E° = 0; Q = diluida ÷ concentrada, así que E = (0.0592 ÷ 2)·log(concentrada ÷ diluida)",
  "q4":"Una pila tiene E° = {E} V y n = {n}. Halla su constante de equilibrio K a 25 °C.",
  "s4a":"en el equilibrio E = 0, así que log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE une la pila con la energía: con n = {n} y E = {E} V, ΔG = {G} kJ por mol de reacción (F = 96485 C/mol). En condiciones estándar ΔG° = −nFE° = {G0} kJ, y como ΔG° = −2.303RT log K, log K = nE° ÷ (2.303RT/F) = {lk} a {T} °C.",
  "q5":"Para la pila {c}, E° = {E} V y n = {n}. Halla ΔG° y di si la reacción es espontánea.",
  "s5c":"ΔG° < 0: la reacción de la pila es espontánea (galvánica).",
  "q6":"Una reacción redox tiene ΔG° = {G} kJ y transfiere n = {n} electrones. ¿Qué FEM estándar E° daría una pila basada en ella?"
 },
 hi:{
   "sw.st.battery":"कार बैटरी का एक सेल सीसे और अम्ल से बिजली बनाता है।","sw.st.conc":"दो ताँबे की पट्टियाँ अलग-अलग सांद्रता के ताँबे के विलयनों में रखी हैं।","sw.st.phmeter":"pH मीटर अम्लता को एक बहुत छोटे वोल्टेज के रूप में पढ़ता है।","sw.st.rust":"जहाज़ का लोहा समुद्री पानी में धीरे-धीरे संक्षारित होता है।","sw.board":"बोर्ड: E° = {E0} V (वोल्ट: मानक सांद्रता पर वोल्टेज), हर बार {n} इलेक्ट्रॉन स्थानांतरित, {T} °C।","sw.board1":"बोर्ड: E° = {E0} V (वोल्ट: मानक सांद्रता पर वोल्टेज), हर बार {n} इलेक्ट्रॉन स्थानांतरित, {T} °C।","sw.idea":"असली वोल्टेज इस पर निर्भर है कि क्या बचा है। Q उत्पादों की तुलना अभिकारकों से करता है: बहुत अभिकारक (छोटा Q) <b>अधिक धक्का</b> देते हैं; उत्पाद जमा होने पर (बड़ा Q) <b>कम</b>। धक्का ख़त्म यानी 0 V: बैटरी ख़त्म।","sw.lq":"log Q = {lq} दस-गुना क़दम गिनता है:","sw.q1":"Q = 1, संतुलित।","sw.qs":"उत्पाद कम हैं (Q = {Q})।","sw.qp":"उत्पाद जमा हो गए हैं (Q = {Q})।","sw.shift":"हर दस-गुना क़दम वोल्टेज को {mv} mV (मिलीवोल्ट: वोल्ट का हज़ारवाँ भाग) खिसकाता है, इसलिए खिसकाव {mv} × {l} ≈ {d} mV है।","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>।","sw.v.ph":"मीटर इस वोल्टेज को pH पाठ्यांक में बदलता है।","sw.v.fwd":"धनात्मक: अभिक्रिया अपने आप आगे चलती है, इसलिए धारा बह सकती है।","sw.v.back":"ऋणात्मक, इसलिए यह उलटी दिशा में चलती है।","sw.v.rust":"ऋणात्मक, इसलिए यह उलटी दिशा में चलती है: लोहा घुलता है (संक्षारित होता है)।","sw.v.zero":"शून्य: संतुलन (साम्य), कोई धारा नहीं।","sw.zinc":"जहाज़ के पेंदे पर लगे जस्ते के टुकड़े पहले संक्षारित होकर स्टील को बचाते हैं।","sw.try":"करके देखिए: log Q स्लाइडर खिसकाइए और बिंदु को रेखा पर सरकते देखिए; E = 0 पर बैटरी ख़त्म है।",
  "name":"नेर्न्स्ट समीकरण और सेल विभव",
  "fsub":"सेल का वोल्टेज अभिक्रिया भागफल Q के द्वारा सांद्रताओं पर निर्भर है: Q दस गुना बढ़ने पर E 0.0592/n V घटता है (25 °C पर), और साम्य पर E = 0",
  "idea":"E° सेल का वोल्टेज है जब हर सांद्रता 1 M हो। वास्तविक सेल मानक अवस्था में नहीं होते, इसलिए नेर्न्स्ट समीकरण Q (उत्पाद ÷ अभिकारक) से E° को सुधारता है: अधिक उत्पाद (बड़ा Q) वोल्टेज घटाते हैं, अधिक अभिकारक बढ़ाते हैं। साम्य पर Q = K और E = 0: बैटरी खत्म। धनात्मक E का अर्थ है अभिक्रिया अपने आप आगे चलती है (ΔG = −nFE < 0)।",
  "p.E0":"मानक सेल विभव E°","p.n":"स्थानांतरित इलेक्ट्रॉन n","p.lq":"log Q (अभिक्रिया भागफल)","p.T":"ताप T",
  "ex.battery":"🚗 कार की लेड-ऐसिड बैटरी","ex.conc":"🧪 ताँबे का सांद्रता सेल","ex.phmeter":"🧫 पीएच मीटर इलेक्ट्रोड","ex.rust":"⚓ समुद्र में लोहे का संक्षारण",
  "v.s":"ढाल 2.303RT ÷ nF","v.k":"साम्य (E = 0)","v.dir":"अभिक्रिया",
  "d.1":"आगे चलती है","d.0":"साम्य पर","d.-1":"पीछे चलती है",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q। {T} °C पर n = {n} के लिए Q के हर दस गुना बदलाव पर E {s} V बदलता है।",
  "t2":"यहाँ log Q = {lq}, इसलिए E = {E0} − {s} × ({lq}) = {E} V।",
  "t2.1":"E > 0: अभिक्रिया अपने आप आगे चलती है (ΔG = −nFE = {G} kJ)।",
  "t2.0":"E = 0: सेल साम्य पर है, Q = K, और धारा नहीं बहती (ΔG = {G} kJ)।",
  "t2.-1":"E < 0: अग्र अभिक्रिया स्वतः नहीं होती; वह पीछे चलती है (ΔG = {G} kJ)।",
  "t3":"पूछिए: बैटरी का वोल्टेज घंटों लगभग स्थिर रहता है और अंत में अचानक गिरता है। क्यों? (E, log Q पर निर्भर है, इसलिए E को कुछ सौवें वोल्ट बदलने के लिए Q को सौ गुना बदलना पड़ता है।)",
  "t4.battery":"चार्ज कार बैटरी में सांद्र सल्फ़्यूरिक अम्ल होता है, इसलिए Q छोटा है और हर सेल 2.05 V से थोड़ा अधिक देता है; छह सेल लगभग 12.6 V देते हैं। डिस्चार्ज होने पर अम्ल खर्च होता है, Q बढ़ता है और वोल्टेज धीरे-धीरे घटता है।",
  "t4.conc":"अलग सांद्रता वाले Cu²⁺ विलयनों में ताँबे के दो इलेक्ट्रोड E° = 0 वाला सेल बनाते हैं। धारा केवल सांद्रताओं के अंतर से बहती है: E = (0.0592 ÷ 2)·log(सांद्र ÷ तनु), और बराबर होने पर रुक जाती है।",
  "t4.phmeter":"पीएच मीटर का काँच इलेक्ट्रोड नेर्न्स्ट समीकरण मानता है: 25 °C पर हर pH इकाई पर उसका वोल्टेज लगभग 59 mV बदलता है। मीटर वोल्टेज मापकर pH दिखाता है, इसलिए इसे ज्ञात pH वाले बफ़र से अंशांकित करना पड़ता है।",
  "t4.rust":"लोहे के लिए Fe²⁺ + 2e⁻ → Fe का E° = −0.44 V है। समुद्री पानी में [Fe²⁺] बहुत कम है, इसलिए E और ऋणात्मक है: लोहा आसानी से इलेक्ट्रॉन छोड़कर संक्षारित होता है। जहाज़ के पेंदे पर लगे जस्ते के टुकड़े स्वयं संक्षारित होकर इस्पात को बचाते हैं।",
  "c.graph":"E बनाम log Q","c.eq":"E = 0: साम्य","c.slope":"ढाल −{s} mV प्रति दस गुना Q",
  "c.an":"ऐनोड (ऑक्सीकरण)","c.cat":"कैथोड (अपचयन)","c.bridge":"लवण सेतु",
  "c.battery":"कार बैटरी का एक सेल","c.conc":"ताँबे का सांद्रता सेल","c.phmeter":"पीएच इलेक्ट्रोड और संदर्भ","c.rust":"समुद्र में लोहे का अर्ध-सेल",
  "q1":"बोर्ड पर: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C। सेल विभव E और ΔG ज्ञात कीजिए।",
  "q2":"एक डेनियल सेल (E° = 1.10 V, n = 2) में [Zn²⁺] = {zn} M और [Cu²⁺] = {cu} M है। 25 °C पर E ज्ञात कीजिए।",
  "q3":"ताँबे के एक सांद्रता सेल में {a} M और {b} M के Cu²⁺ विलयन हैं। 25 °C पर उसका वोल्टेज ज्ञात कीजिए।",
  "s3a":"E° = 0; Q = तनु ÷ सांद्र, इसलिए E = (0.0592 ÷ 2)·log(सांद्र ÷ तनु)",
  "q4":"एक सेल का E° = {E} V और n = {n} है। 25 °C पर उसका साम्य स्थिरांक K ज्ञात कीजिए।",
  "s4a":"साम्य पर E = 0, इसलिए log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE सेल को ऊर्जा से जोड़ता है: n = {n} और E = {E} V पर ΔG = {G} kJ प्रति मोल अभिक्रिया (F = 96485 C/मोल)। मानक अवस्था में ΔG° = −nFE° = {G0} kJ, और ΔG° = −2.303RT log K होने से log K = nE° ÷ (2.303RT/F) = {lk}, {T} °C पर।",
  "q5":"सेल {c} के लिए E° = {E} V और n = {n}। ΔG° ज्ञात कीजिए और बताइए कि अभिक्रिया स्वतः है या नहीं।",
  "s5c":"ΔG° < 0, इसलिए सेल अभिक्रिया स्वतः है (गैल्वेनी)।",
  "q6":"एक रेडॉक्स अभिक्रिया का ΔG° = {G} kJ है और n = {n} इलेक्ट्रॉन स्थानांतरित होते हैं। इस पर बने सेल का मानक विद्युत वाहक बल E° कितना होगा?"
 },
 te:{
   "sw.st.battery":"కారు బ్యాటరీలోని ఒక ఘటం సీసం, ఆమ్లం నుండి విద్యుత్ తయారు చేస్తుంది.","sw.st.conc":"రెండు రాగి పట్టీలు వేర్వేరు గాఢతల రాగి ద్రావణాల్లో ఉన్నాయి.","sw.st.phmeter":"pH మీటర్ ఆమ్లత్వాన్ని చాలా చిన్న వోల్టేజీగా చదువుతుంది.","sw.st.rust":"ఓడపై ఇనుము సముద్రపు నీటిలో నెమ్మదిగా క్షయం అవుతుంది.","sw.board":"బోర్డు: E° = {E0} V (వోల్ట్లు: ప్రామాణిక గాఢత వద్ద వోల్టేజీ), ప్రతిసారీ బదిలీ అయ్యే ఎలక్ట్రాన్లు {n}, {T} °C.","sw.board1":"బోర్డు: E° = {E0} V (వోల్ట్లు: ప్రామాణిక గాఢత వద్ద వోల్టేజీ), ప్రతిసారీ బదిలీ అయ్యే ఎలక్ట్రాన్ {n}, {T} °C.","sw.idea":"నిజమైన వోల్టేజీ మిగిలిన దానిపై ఆధారపడుతుంది. Q ఉత్పన్నాలను క్రియాజనకాలతో పోలుస్తుంది: క్రియాజనకాలు ఎక్కువైతే (చిన్న Q) <b>ఎక్కువ తోపు</b>; ఉత్పన్నాలు పేరుకుపోతే (పెద్ద Q) <b>తక్కువ</b>. తోపు లేకపోతే 0 V: ఖాళీ బ్యాటరీ.","sw.lq":"log Q = {lq} పది రెట్ల అడుగులను లెక్కిస్తుంది:","sw.q1":"Q = 1, సమతుల్యం.","sw.qs":"ఉత్పన్నాలు కొద్దిగా ఉన్నాయి (Q = {Q}).","sw.qp":"ఉత్పన్నాలు పేరుకుపోయాయి (Q = {Q}).","sw.shift":"ప్రతి పది రెట్ల అడుగు వోల్టేజీని {mv} mV (మిల్లీవోల్ట్లు: వోల్ట్‌లో వెయ్యో వంతు) జరుపుతుంది, కాబట్టి మార్పు {mv} × {l} ≈ {d} mV.","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>.","sw.v.ph":"మీటర్ ఈ వోల్టేజీని pH రీడింగ్‌గా మారుస్తుంది.","sw.v.fwd":"ధనాత్మకం: చర్య తనంతట తానే ముందుకు సాగుతుంది, కాబట్టి విద్యుత్ ప్రవహించగలదు.","sw.v.back":"ఋణాత్మకం, కాబట్టి అది వెనక్కి సాగుతుంది.","sw.v.rust":"ఋణాత్మకం, కాబట్టి అది వెనక్కి సాగుతుంది: ఇనుము కరుగుతుంది (క్షయం అవుతుంది).","sw.v.zero":"సున్నా: సమతాస్థితి, విద్యుత్ లేదు.","sw.zinc":"ఓడ అడుగుభాగంపై ఉన్న జింక్ దిమ్మెలు ముందుగా క్షయమై ఉక్కును కాపాడతాయి.","sw.try":"ప్రయత్నించండి: log Q స్లైడర్ జరిపి, చుక్క రేఖ వెంట జారడం చూడండి; E = 0 వద్ద బ్యాటరీ ఖాళీ.",
  "name":"నెర్న్‌స్ట్ సమీకరణం, ఘట పొటెన్షియల్",
  "fsub":"ఘటం వోల్టేజ్ చర్యా భాగఫలం Q ద్వారా గాఢతలపై ఆధారపడుతుంది: Q పది రెట్లు పెరిగితే E 0.0592/n V తగ్గుతుంది (25 °C వద్ద), సమతాస్థితిలో E = 0",
  "idea":"అన్ని గాఢతలు 1 M ఉన్నప్పుడు ఘటం వోల్టేజ్ E°. నిజమైన ఘటాలు ప్రమాణ స్థితిలో ఉండవు, కాబట్టి నెర్న్‌స్ట్ సమీకరణం Q (ఉత్పన్నాలు ÷ క్రియాజనకాలు) తో E° ను సవరిస్తుంది: ఎక్కువ ఉత్పన్నాలు (పెద్ద Q) వోల్టేజ్‌ను తగ్గిస్తాయి, ఎక్కువ క్రియాజనకాలు పెంచుతాయి. సమతాస్థితిలో Q = K, E = 0: బ్యాటరీ అయిపోయింది. ధన E అంటే చర్య తనంతట తానే ముందుకు సాగుతుంది (ΔG = −nFE < 0).",
  "p.E0":"ప్రమాణ ఘట పొటెన్షియల్ E°","p.n":"బదిలీ అయ్యే ఎలక్ట్రాన్లు n","p.lq":"log Q (చర్యా భాగఫలం)","p.T":"ఉష్ణోగ్రత T",
  "ex.battery":"🚗 కారు లెడ్-ఆమ్ల బ్యాటరీ","ex.conc":"🧪 రాగి గాఢత ఘటం","ex.phmeter":"🧫 పీహెచ్ మీటర్ ఎలక్ట్రోడ్","ex.rust":"⚓ సముద్రంలో ఇనుము క్షయం",
  "v.s":"వాలు 2.303RT ÷ nF","v.k":"సమతాస్థితి (E = 0)","v.dir":"చర్య",
  "d.1":"ముందుకు సాగుతుంది","d.0":"సమతాస్థితిలో","d.-1":"వెనక్కి సాగుతుంది",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q. {T} °C వద్ద n = {n} కి, Q లో ప్రతి పది రెట్ల మార్పుకు E {s} V మారుతుంది.",
  "t2":"ఇక్కడ log Q = {lq}, కాబట్టి E = {E0} − {s} × ({lq}) = {E} V.",
  "t2.1":"E > 0: చర్య తనంతట తానే ముందుకు సాగుతుంది (ΔG = −nFE = {G} kJ).",
  "t2.0":"E = 0: ఘటం సమతాస్థితిలో ఉంది, Q = K, విద్యుత్ ప్రవహించదు (ΔG = {G} kJ).",
  "t2.-1":"E < 0: ముందుకు చర్య స్వతఃసిద్ధం కాదు; అది వెనక్కి సాగుతుంది (ΔG = {G} kJ).",
  "t3":"అడగండి: బ్యాటరీ వోల్టేజ్ గంటల తరబడి దాదాపు స్థిరంగా ఉండి చివర్లో హఠాత్తుగా పడిపోతుంది. ఎందుకు? (E, log Q పై ఆధారపడుతుంది, కాబట్టి E కొన్ని వందవ వంతుల వోల్ట్ మారాలంటే Q వంద రెట్లు మారాలి.)",
  "t4.battery":"ఛార్జ్ అయిన కారు బ్యాటరీలో గాఢ సల్ఫ్యూరిక్ ఆమ్లం ఉంటుంది, కాబట్టి Q చిన్నది, ప్రతి ఘటం 2.05 V కంటే కొంచెం ఎక్కువ ఇస్తుంది; ఆరు ఘటాలు సుమారు 12.6 V. డిశ్చార్జ్ అవుతున్నప్పుడు ఆమ్లం ఖర్చై Q పెరుగుతుంది, వోల్టేజ్ నెమ్మదిగా తగ్గుతుంది.",
  "t4.conc":"వేర్వేరు గాఢతల Cu²⁺ ద్రావణాల్లో రెండు రాగి ఎలక్ట్రోడ్లు E° = 0 గల ఘటాన్ని చేస్తాయి. గాఢతలు వేరు కాబట్టే విద్యుత్ ప్రవహిస్తుంది: E = (0.0592 ÷ 2)·log(గాఢ ÷ విలీన), అవి సమానమైతే ఆగుతుంది.",
  "t4.phmeter":"పీహెచ్ మీటర్ గాజు ఎలక్ట్రోడ్ నెర్న్‌స్ట్ సమీకరణాన్ని పాటిస్తుంది: 25 °C వద్ద ప్రతి pH యూనిట్‌కు దాని వోల్టేజ్ సుమారు 59 mV మారుతుంది. మీటర్ వోల్టేజ్ కొలిచి pH గా చూపుతుంది, కాబట్టి తెలిసిన pH గల బఫర్లతో క్రమాంకనం చేయాలి.",
  "t4.rust":"ఇనుముకు Fe²⁺ + 2e⁻ → Fe కి E° = −0.44 V. సముద్రపు నీటిలో [Fe²⁺] చాలా తక్కువ, కాబట్టి E మరింత ఋణాత్మకం: ఇనుము సులభంగా ఎలక్ట్రాన్లు కోల్పోయి క్షయం చెందుతుంది. ఓడ అడుగున ఉండే జింక్ దిమ్మెలు తామే క్షయమై ఉక్కును కాపాడతాయి.",
  "c.graph":"E, log Q గ్రాఫ్","c.eq":"E = 0: సమతాస్థితి","c.slope":"వాలు −{s} mV ప్రతి పది రెట్ల Q కి",
  "c.an":"ఆనోడ్ (ఆక్సీకరణ)","c.cat":"కాథోడ్ (క్షయకరణ)","c.bridge":"లవణ వారధి",
  "c.battery":"కారు బ్యాటరీలో ఒక ఘటం","c.conc":"రాగి గాఢత ఘటం","c.phmeter":"పీహెచ్ ఎలక్ట్రోడ్, నిర్దేశ ఎలక్ట్రోడ్","c.rust":"సముద్రంలో ఇనుము అర్ధఘటం",
  "q1":"బోర్డుపై: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C. ఘట పొటెన్షియల్ E, ΔG కనుగొనండి.",
  "q2":"ఒక డేనియల్ ఘటం (E° = 1.10 V, n = 2) లో [Zn²⁺] = {zn} M, [Cu²⁺] = {cu} M. 25 °C వద్ద E కనుగొనండి.",
  "q3":"ఒక రాగి గాఢత ఘటంలో {a} M, {b} M Cu²⁺ ద్రావణాలు ఉన్నాయి. 25 °C వద్ద దాని వోల్టేజ్ కనుగొనండి.",
  "s3a":"E° = 0; Q = విలీన ÷ గాఢ, కాబట్టి E = (0.0592 ÷ 2)·log(గాఢ ÷ విలీన)",
  "q4":"ఒక ఘటానికి E° = {E} V, n = {n}. 25 °C వద్ద దాని సమతాస్థితి స్థిరాంకం K కనుగొనండి.",
  "s4a":"సమతాస్థితిలో E = 0, కాబట్టి log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE ఘటాన్ని శక్తితో కలుపుతుంది: n = {n}, E = {E} V అయితే ΔG = {G} kJ ఒక మోల్ చర్యకు (F = 96485 C/మోల్). ప్రమాణ స్థితిలో ΔG° = −nFE° = {G0} kJ; ΔG° = −2.303RT log K కాబట్టి log K = nE° ÷ (2.303RT/F) = {lk}, {T} °C వద్ద.",
  "q5":"ఘటం {c} కు E° = {E} V, n = {n}. ΔG° కనుగొని, చర్య స్వచ్ఛందమా కాదా చెప్పండి.",
  "s5c":"ΔG° < 0, కాబట్టి ఘట చర్య స్వచ్ఛందం (గాల్వానిక్).",
  "q6":"ఒక రెడాక్స్ చర్యకు ΔG° = {G} kJ, n = {n} ఎలక్ట్రాన్లు బదిలీ అవుతాయి. దాని ఆధారంగా చేసిన ఘటం ప్రమాణ విద్యుచ్చాలక బలం E° ఎంత?"
 },
 ta:{
   "sw.st.battery":"கார் மின்கலத்தின் ஒரு கலம் ஈயம், அமிலத்திலிருந்து மின்சாரம் தருகிறது.","sw.st.conc":"இரண்டு செப்புப் பட்டைகள் வெவ்வேறு செறிவுள்ள செப்புக் கரைசல்களில் உள்ளன.","sw.st.phmeter":"pH மானி அமிலத்தன்மையை மிகச் சிறிய மின்னழுத்தமாகப் படிக்கிறது.","sw.st.rust":"கப்பலின் இரும்பு கடல் நீரில் மெல்ல அரிக்கப்படுகிறது.","sw.board":"பலகை: E° = {E0} V (வோல்ட்: திட்டச் செறிவில் மின்னழுத்தம்), ஒவ்வொரு முறையும் பரிமாறும் எலக்ட்ரான்கள் {n}, {T} °C.","sw.board1":"பலகை: E° = {E0} V (வோல்ட்: திட்டச் செறிவில் மின்னழுத்தம்), ஒவ்வொரு முறையும் பரிமாறும் எலக்ட்ரான் {n}, {T} °C.","sw.idea":"உண்மையான மின்னழுத்தம் மீதமுள்ளதைப் பொறுத்தது. Q விளைபொருள்களை வினைபடுபொருள்களுடன் ஒப்பிடுகிறது: வினைபடுபொருள்கள் அதிகம் (சிறிய Q) என்றால் <b>அதிக உந்தல்</b>; விளைபொருள்கள் குவிந்தால் (பெரிய Q) <b>குறைவு</b>. உந்தல் இல்லையென்றால் 0 V: தீர்ந்த மின்கலம்.","sw.lq":"log Q = {lq} பத்து மடங்குப் படிகளை எண்ணுகிறது:","sw.q1":"Q = 1, சமநிலை.","sw.qs":"விளைபொருள்கள் குறைவு (Q = {Q}).","sw.qp":"விளைபொருள்கள் குவிந்துள்ளன (Q = {Q}).","sw.shift":"ஒவ்வொரு பத்து மடங்குப் படியும் மின்னழுத்தத்தை {mv} mV (மில்லிவோல்ட்: வோல்ட்டில் ஆயிரத்தில் ஒரு பங்கு) நகர்த்துகிறது, எனவே மாற்றம் {mv} × {l} ≈ {d} mV.","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>.","sw.v.ph":"மானி இந்த மின்னழுத்தத்தை pH அளவீடாக மாற்றுகிறது.","sw.v.fwd":"நேர்மம்: வினை தானாகவே முன்னோக்கிச் செல்கிறது, எனவே மின்னோட்டம் பாயலாம்.","sw.v.back":"எதிர்மம், எனவே அது பின்னோக்கிச் செல்கிறது.","sw.v.rust":"எதிர்மம், எனவே அது பின்னோக்கிச் செல்கிறது: இரும்பு கரைகிறது (அரிக்கப்படுகிறது).","sw.v.zero":"பூஜ்ஜியம்: சமநிலை, மின்னோட்டம் இல்லை.","sw.zinc":"கப்பலின் அடிப்பகுதியிலுள்ள துத்தநாகக் கட்டிகள் முதலில் அரிக்கப்பட்டு எஃகைக் காக்கின்றன.","sw.try":"செய்து பாருங்கள்: log Q நழுவியை நகர்த்தி, புள்ளி கோட்டின் வழியே நழுவுவதைப் பாருங்கள்; E = 0 ஆகும்போது மின்கலம் தீர்ந்துவிட்டது.",
  "name":"நெர்ன்ஸ்ட் சமன்பாடு, மின்கல மின்னழுத்தம்",
  "fsub":"மின்கலத்தின் மின்னழுத்தம் வினை ஈவு Q வழியாகச் செறிவுகளைப் பொறுத்தது: Q பத்து மடங்கு கூடினால் E 0.0592/n V குறையும் (25 °C இல்), சமநிலையில் E = 0",
  "idea":"எல்லாச் செறிவுகளும் 1 M ஆக இருக்கும்போது மின்கலத்தின் மின்னழுத்தம் E°. உண்மையான மின்கலங்கள் திட்ட நிலையில் இருப்பதில்லை; எனவே நெர்ன்ஸ்ட் சமன்பாடு Q (விளைபொருள் ÷ வினைபடுபொருள்) மூலம் E° ஐத் திருத்துகிறது: அதிக விளைபொருள்கள் (பெரிய Q) மின்னழுத்தத்தைக் குறைக்கும், அதிக வினைபடுபொருள்கள் கூட்டும். சமநிலையில் Q = K, E = 0: மின்கலம் தீர்ந்தது. நேர் E என்றால் வினை தானாக முன்னோக்கிச் செல்லும் (ΔG = −nFE < 0).",
  "p.E0":"திட்ட மின்கல மின்னழுத்தம் E°","p.n":"பரிமாறும் எலக்ட்ரான்கள் n","p.lq":"log Q (வினை ஈவு)","p.T":"வெப்பநிலை T",
  "ex.battery":"🚗 கார் ஈய-அமில மின்கலம்","ex.conc":"🧪 தாமிரச் செறிவு மின்கலம்","ex.phmeter":"🧫 pH மீட்டர் மின்முனை","ex.rust":"⚓ கடலில் இரும்பு அரிமானம்",
  "v.s":"சரிவு 2.303RT ÷ nF","v.k":"சமநிலை (E = 0)","v.dir":"வினை",
  "d.1":"முன்னோக்கிச் செல்லும்","d.0":"சமநிலையில்","d.-1":"பின்னோக்கிச் செல்லும்",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q. {T} °C இல் n = {n} க்கு, Q இன் ஒவ்வொரு பத்து மடங்கு மாற்றத்துக்கும் E {s} V மாறும்.",
  "t2":"இங்கு log Q = {lq}, எனவே E = {E0} − {s} × ({lq}) = {E} V.",
  "t2.1":"E > 0: வினை தானாக முன்னோக்கிச் செல்லும் (ΔG = −nFE = {G} kJ).",
  "t2.0":"E = 0: மின்கலம் சமநிலையில் உள்ளது, Q = K, மின்னோட்டம் இல்லை (ΔG = {G} kJ).",
  "t2.-1":"E < 0: முன்னோக்கு வினை தன்னிச்சையானது அல்ல; பின்னோக்கிச் செல்லும் (ΔG = {G} kJ).",
  "t3":"கேளுங்கள்: மின்கலத்தின் மின்னழுத்தம் மணிக்கணக்கில் ஏறக்குறைய நிலையாக இருந்து கடைசியில் திடீரென விழுகிறது. ஏன்? (E, log Q ஐப் பொறுத்தது; E சில நூறில் ஒரு வோல்ட் மாற Q நூறு மடங்கு மாற வேண்டும்.)",
  "t4.battery":"மின்னேற்றிய கார் மின்கலத்தில் செறிவான சல்பியூரிக் அமிலம் உள்ளது; எனவே Q சிறியது, ஒவ்வொரு கலமும் 2.05 V ஐ விடச் சற்று அதிகம் தரும்; ஆறு கலங்கள் சுமார் 12.6 V. மின்னிறங்கும்போது அமிலம் செலவாகி Q கூடுகிறது, மின்னழுத்தம் மெதுவாகக் குறைகிறது.",
  "t4.conc":"வெவ்வேறு செறிவுள்ள Cu²⁺ கரைசல்களில் இரண்டு தாமிர மின்முனைகள் E° = 0 உள்ள மின்கலத்தை உருவாக்குகின்றன. செறிவுகள் வேறுபடுவதால் மட்டுமே மின்னோட்டம் பாய்கிறது: E = (0.0592 ÷ 2)·log(செறிவு ÷ நீர்த்த), அவை சமமானதும் நின்றுவிடும்.",
  "t4.phmeter":"pH மீட்டரின் கண்ணாடி மின்முனை நெர்ன்ஸ்ட் சமன்பாட்டைப் பின்பற்றுகிறது: 25 °C இல் ஒவ்வொரு pH அலகுக்கும் அதன் மின்னழுத்தம் சுமார் 59 mV மாறும். மீட்டர் மின்னழுத்தத்தை அளந்து pH ஆகக் காட்டுவதால், தெரிந்த pH உள்ள தாங்கல் கரைசல்களால் அளவீடு சரிசெய்ய வேண்டும்.",
  "t4.rust":"இரும்புக்கு Fe²⁺ + 2e⁻ → Fe இன் E° = −0.44 V. கடல் நீரில் [Fe²⁺] மிகக் குறைவு; எனவே E இன்னும் எதிர்மறை: இரும்பு எளிதில் எலக்ட்ரான்களை இழந்து அரிக்கப்படுகிறது. கப்பலின் அடிப்பகுதியில் உள்ள துத்தநாகக் கட்டிகள் தாமே அரிக்கப்பட்டு எஃகைக் காக்கின்றன.",
  "c.graph":"E, log Q வரைபடம்","c.eq":"E = 0: சமநிலை","c.slope":"சரிவு −{s} mV ஒவ்வொரு பத்து மடங்கு Q க்கும்",
  "c.an":"நேர்மின்முனை (ஆக்சிஜனேற்றம்)","c.cat":"எதிர்மின்முனை (ஒடுக்கம்)","c.bridge":"உப்புப் பாலம்",
  "c.battery":"கார் மின்கலத்தின் ஒரு கலம்","c.conc":"தாமிரச் செறிவு மின்கலம்","c.phmeter":"pH மின்முனை, மேற்கோள் மின்முனை","c.rust":"கடலில் இரும்பு அரைக்கலம்",
  "q1":"பலகையில்: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C. மின்கல மின்னழுத்தம் E, ΔG காண்க.",
  "q2":"ஒரு டேனியல் மின்கலத்தில் (E° = 1.10 V, n = 2) [Zn²⁺] = {zn} M, [Cu²⁺] = {cu} M. 25 °C இல் E காண்க.",
  "q3":"ஒரு தாமிரச் செறிவு மின்கலத்தில் {a} M, {b} M Cu²⁺ கரைசல்கள் உள்ளன. 25 °C இல் அதன் மின்னழுத்தம் காண்க.",
  "s3a":"E° = 0; Q = நீர்த்த ÷ செறிவு, எனவே E = (0.0592 ÷ 2)·log(செறிவு ÷ நீர்த்த)",
  "q4":"ஒரு மின்கலத்தின் E° = {E} V, n = {n}. 25 °C இல் அதன் சமநிலை மாறிலி K காண்க.",
  "s4a":"சமநிலையில் E = 0, எனவே log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE மின்கலத்தை ஆற்றலுடன் இணைக்கிறது: n = {n}, E = {E} V எனில் ΔG = {G} kJ ஒரு மோல் வினைக்கு (F = 96485 C/மோல்). திட்ட நிலையில் ΔG° = −nFE° = {G0} kJ; ΔG° = −2.303RT log K என்பதால் log K = nE° ÷ (2.303RT/F) = {lk}, {T} °C இல்.",
  "q5":"மின்கலம் {c} க்கு E° = {E} V, n = {n}. ΔG° ஐக் கண்டு, வினை தன்னிச்சையானதா எனக் கூறுக.",
  "s5c":"ΔG° < 0, எனவே மின்கல வினை தன்னிச்சையானது (கால்வானிக்).",
  "q6":"ஒரு ஆக்சிஜனேற்ற-ஒடுக்க வினைக்கு ΔG° = {G} kJ, n = {n} எலக்ட்ரான்கள் மாற்றப்படுகின்றன. அதை அடிப்படையாகக் கொண்ட மின்கலத்தின் திட்ட மின்னியக்கு விசை E° என்ன?"
 },
 kn:{
   "sw.st.battery":"ಕಾರು ಬ್ಯಾಟರಿಯ ಒಂದು ಕೋಶ ಸೀಸ ಮತ್ತು ಆಮ್ಲದಿಂದ ವಿದ್ಯುತ್ ತಯಾರಿಸುತ್ತದೆ.","sw.st.conc":"ಎರಡು ತಾಮ್ರದ ಪಟ್ಟಿಗಳು ಬೇರೆ ಬೇರೆ ಸಾಂದ್ರತೆಯ ತಾಮ್ರದ ದ್ರಾವಣಗಳಲ್ಲಿವೆ.","sw.st.phmeter":"pH ಮೀಟರ್ ಆಮ್ಲೀಯತೆಯನ್ನು ಬಹಳ ಸಣ್ಣ ವೋಲ್ಟೇಜ್ ಆಗಿ ಓದುತ್ತದೆ.","sw.st.rust":"ಹಡಗಿನ ಕಬ್ಬಿಣ ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ನಿಧಾನವಾಗಿ ಸವೆಯುತ್ತದೆ.","sw.board":"ಫಲಕ: E° = {E0} V (ವೋಲ್ಟ್: ಪ್ರಮಾಣಿತ ಸಾಂದ್ರತೆಯಲ್ಲಿ ವೋಲ್ಟೇಜ್), ಪ್ರತಿ ಬಾರಿ ವರ್ಗಾವಣೆಯಾಗುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು {n}, {T} °C.","sw.board1":"ಫಲಕ: E° = {E0} V (ವೋಲ್ಟ್: ಪ್ರಮಾಣಿತ ಸಾಂದ್ರತೆಯಲ್ಲಿ ವೋಲ್ಟೇಜ್), ಪ್ರತಿ ಬಾರಿ ವರ್ಗಾವಣೆಯಾಗುವ ಇಲೆಕ್ಟ್ರಾನ್ {n}, {T} °C.","sw.idea":"ನಿಜವಾದ ವೋಲ್ಟೇಜ್ ಏನು ಉಳಿದಿದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. Q ಉತ್ಪನ್ನಗಳನ್ನು ಕ್ರಿಯಾಕಾರಿಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ: ಕ್ರಿಯಾಕಾರಿಗಳು ಹೆಚ್ಚು (ಸಣ್ಣ Q) ಎಂದರೆ <b>ಹೆಚ್ಚು ತಳ್ಳುವಿಕೆ</b>; ಉತ್ಪನ್ನಗಳು ಕೂಡಿದರೆ (ದೊಡ್ಡ Q) <b>ಕಡಿಮೆ</b>. ತಳ್ಳುವಿಕೆ ಇಲ್ಲದಿದ್ದರೆ 0 V: ಖಾಲಿ ಬ್ಯಾಟರಿ.","sw.lq":"log Q = {lq} ಹತ್ತು ಪಟ್ಟಿನ ಹೆಜ್ಜೆಗಳನ್ನು ಎಣಿಸುತ್ತದೆ:","sw.q1":"Q = 1, ಸಮತೋಲನ.","sw.qs":"ಉತ್ಪನ್ನಗಳು ಕಡಿಮೆ ಇವೆ (Q = {Q}).","sw.qp":"ಉತ್ಪನ್ನಗಳು ಕೂಡಿಕೊಂಡಿವೆ (Q = {Q}).","sw.shift":"ಪ್ರತಿ ಹತ್ತು ಪಟ್ಟಿನ ಹೆಜ್ಜೆ ವೋಲ್ಟೇಜ್ ಅನ್ನು {mv} mV (ಮಿಲಿವೋಲ್ಟ್: ವೋಲ್ಟ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ) ಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆ {mv} × {l} ≈ {d} mV.","sw.E":"E = {E0} − {sh} {e} <b>{E} V</b>.","sw.v.ph":"ಮೀಟರ್ ಈ ವೋಲ್ಟೇಜ್ ಅನ್ನು pH ಓದುವಿಕೆಯಾಗಿ ಬದಲಿಸುತ್ತದೆ.","sw.v.fwd":"ಧನಾತ್ಮಕ: ಕ್ರಿಯೆ ತಾನಾಗಿಯೇ ಮುಂದೆ ಸಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಹರಿಯಬಲ್ಲದು.","sw.v.back":"ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಅದು ಹಿಂದೆ ಸಾಗುತ್ತದೆ.","sw.v.rust":"ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಅದು ಹಿಂದೆ ಸಾಗುತ್ತದೆ: ಕಬ್ಬಿಣ ಕರಗುತ್ತದೆ (ಸವೆಯುತ್ತದೆ).","sw.v.zero":"ಸೊನ್ನೆ: ಸಮತೋಲನ, ವಿದ್ಯುತ್ ಇಲ್ಲ.","sw.zinc":"ಹಡಗಿನ ತಳಕ್ಕೆ ಹಾಕಿದ ಸತುವಿನ ತುಂಡುಗಳು ಮೊದಲು ಸವೆದು ಉಕ್ಕನ್ನು ರಕ್ಷಿಸುತ್ತವೆ.","sw.try":"ಮಾಡಿ ನೋಡಿ: log Q ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚುಕ್ಕೆ ರೇಖೆಯ ಉದ್ದಕ್ಕೂ ಜಾರುವುದನ್ನು ನೋಡಿ; E = 0 ಆದಾಗ ಬ್ಯಾಟರಿ ಖಾಲಿ.",
  "name":"ನರ್ನ್ಸ್ಟ್ ಸಮೀಕರಣ ಮತ್ತು ಕೋಶದ ವಿಭವ",
  "fsub":"ಕೋಶದ ವೋಲ್ಟೇಜ್ ಕ್ರಿಯಾ ಭಾಗಲಬ್ಧ Q ಮೂಲಕ ಸಾರತೆಗಳ ಮೇಲೆ ಅವಲಂಬಿತ: Q ಹತ್ತು ಪಟ್ಟು ಏರಿದರೆ E 0.0592/n V ಇಳಿಯುತ್ತದೆ (25 °C ನಲ್ಲಿ), ಸಮತೋಲನದಲ್ಲಿ E = 0",
  "idea":"ಎಲ್ಲ ಸಾರತೆಗಳು 1 M ಇದ್ದಾಗ ಕೋಶದ ವೋಲ್ಟೇಜ್ E°. ನಿಜವಾದ ಕೋಶಗಳು ಪ್ರಮಾಣಿತ ಸ್ಥಿತಿಯಲ್ಲಿ ಇರುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ನರ್ನ್ಸ್ಟ್ ಸಮೀಕರಣ Q (ಉತ್ಪನ್ನ ÷ ಕ್ರಿಯಾಕಾರಕ) ಬಳಸಿ E° ಅನ್ನು ತಿದ್ದುತ್ತದೆ: ಹೆಚ್ಚು ಉತ್ಪನ್ನಗಳು (ದೊಡ್ಡ Q) ವೋಲ್ಟೇಜ್ ಇಳಿಸುತ್ತವೆ, ಹೆಚ್ಚು ಕ್ರಿಯಾಕಾರಕಗಳು ಏರಿಸುತ್ತವೆ. ಸಮತೋಲನದಲ್ಲಿ Q = K, E = 0: ಬ್ಯಾಟರಿ ಖಾಲಿ. ಧನಾತ್ಮಕ E ಎಂದರೆ ಕ್ರಿಯೆ ತಾನಾಗಿಯೇ ಮುಂದೆ ಸಾಗುತ್ತದೆ (ΔG = −nFE < 0).",
  "p.E0":"ಪ್ರಮಾಣಿತ ಕೋಶ ವಿಭವ E°","p.n":"ವರ್ಗಾವಣೆಯಾಗುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು n","p.lq":"log Q (ಕ್ರಿಯಾ ಭಾಗಲಬ್ಧ)","p.T":"ತಾಪ T",
  "ex.battery":"🚗 ಕಾರಿನ ಸೀಸ-ಆಮ್ಲ ಬ್ಯಾಟರಿ","ex.conc":"🧪 ತಾಮ್ರದ ಸಾರತೆ ಕೋಶ","ex.phmeter":"🧫 ಪಿಎಚ್ ಮೀಟರ್ ವಿದ್ಯುದ್ವಾರ","ex.rust":"⚓ ಸಮುದ್ರದಲ್ಲಿ ಕಬ್ಬಿಣದ ಸವೆತ",
  "v.s":"ಇಳಿಜಾರು 2.303RT ÷ nF","v.k":"ಸಮತೋಲನ (E = 0)","v.dir":"ಕ್ರಿಯೆ",
  "d.1":"ಮುಂದೆ ಸಾಗುತ್ತದೆ","d.0":"ಸಮತೋಲನದಲ್ಲಿ","d.-1":"ಹಿಂದೆ ಸಾಗುತ್ತದೆ",
  "t1":"E = E° − (2.303RT ÷ nF)·log Q. {T} °C ನಲ್ಲಿ n = {n} ಗೆ, Q ನ ಪ್ರತಿ ಹತ್ತು ಪಟ್ಟು ಬದಲಾವಣೆಗೆ E {s} V ಬದಲಾಗುತ್ತದೆ.",
  "t2":"ಇಲ್ಲಿ log Q = {lq}, ಆದ್ದರಿಂದ E = {E0} − {s} × ({lq}) = {E} V.",
  "t2.1":"E > 0: ಕ್ರಿಯೆ ತಾನಾಗಿಯೇ ಮುಂದೆ ಸಾಗುತ್ತದೆ (ΔG = −nFE = {G} kJ).",
  "t2.0":"E = 0: ಕೋಶ ಸಮತೋಲನದಲ್ಲಿದೆ, Q = K, ವಿದ್ಯುತ್ ಹರಿಯುವುದಿಲ್ಲ (ΔG = {G} kJ).",
  "t2.-1":"E < 0: ಮುಂದಿನ ಕ್ರಿಯೆ ಸ್ವಯಂಪ್ರೇರಿತವಲ್ಲ; ಅದು ಹಿಂದೆ ಸಾಗುತ್ತದೆ (ΔG = {G} kJ).",
  "t3":"ಕೇಳಿ: ಬ್ಯಾಟರಿಯ ವೋಲ್ಟೇಜ್ ಗಂಟೆಗಟ್ಟಲೆ ಬಹುತೇಕ ಸ್ಥಿರವಾಗಿದ್ದು ಕೊನೆಯಲ್ಲಿ ಥಟ್ಟನೆ ಇಳಿಯುತ್ತದೆ. ಏಕೆ? (E, log Q ಮೇಲೆ ಅವಲಂಬಿತ; E ಕೆಲವು ನೂರನೇ ಒಂದು ವೋಲ್ಟ್ ಬದಲಾಗಲು Q ನೂರು ಪಟ್ಟು ಬದಲಾಗಬೇಕು.)",
  "t4.battery":"ಚಾರ್ಜ್ ಆದ ಕಾರು ಬ್ಯಾಟರಿಯಲ್ಲಿ ಸಾರೀಕೃತ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲವಿದೆ; ಆದ್ದರಿಂದ Q ಚಿಕ್ಕದು, ಪ್ರತಿ ಕೋಶ 2.05 V ಗಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಕೊಡುತ್ತದೆ; ಆರು ಕೋಶಗಳು ಸುಮಾರು 12.6 V. ಡಿಸ್ಚಾರ್ಜ್ ಆಗುವಾಗ ಆಮ್ಲ ಖರ್ಚಾಗಿ Q ಏರುತ್ತದೆ, ವೋಲ್ಟೇಜ್ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ.",
  "t4.conc":"ಬೇರೆ ಬೇರೆ ಸಾರತೆಯ Cu²⁺ ದ್ರಾವಣಗಳಲ್ಲಿ ಎರಡು ತಾಮ್ರದ ವಿದ್ಯುದ್ವಾರಗಳು E° = 0 ಇರುವ ಕೋಶ ರಚಿಸುತ್ತವೆ. ಸಾರತೆಗಳು ಬೇರೆಯಾಗಿರುವುದರಿಂದಲೇ ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ: E = (0.0592 ÷ 2)·log(ಸಾರ ÷ ದುರ್ಬಲ), ಅವು ಸಮವಾದಾಗ ನಿಲ್ಲುತ್ತದೆ.",
  "t4.phmeter":"ಪಿಎಚ್ ಮೀಟರ್‌ನ ಗಾಜಿನ ವಿದ್ಯುದ್ವಾರ ನರ್ನ್ಸ್ಟ್ ಸಮೀಕರಣ ಪಾಲಿಸುತ್ತದೆ: 25 °C ನಲ್ಲಿ ಪ್ರತಿ pH ಘಟಕಕ್ಕೆ ಅದರ ವೋಲ್ಟೇಜ್ ಸುಮಾರು 59 mV ಬದಲಾಗುತ್ತದೆ. ಮೀಟರ್ ವೋಲ್ಟೇಜ್ ಅಳೆದು pH ಆಗಿ ತೋರಿಸುವುದರಿಂದ, ತಿಳಿದ pH ಇರುವ ಬಫರ್‌ಗಳಿಂದ ಮಾಪನಾಂಕ ಮಾಡಬೇಕು.",
  "t4.rust":"ಕಬ್ಬಿಣಕ್ಕೆ Fe²⁺ + 2e⁻ → Fe ನ E° = −0.44 V. ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ [Fe²⁺] ಅತಿ ಕಡಿಮೆ; ಆದ್ದರಿಂದ E ಇನ್ನೂ ಋಣಾತ್ಮಕ: ಕಬ್ಬಿಣ ಸುಲಭವಾಗಿ ಇಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡು ಸವೆಯುತ್ತದೆ. ಹಡಗಿನ ತಳದ ಸತುವಿನ ತುಂಡುಗಳು ತಾವೇ ಸವೆದು ಉಕ್ಕನ್ನು ರಕ್ಷಿಸುತ್ತವೆ.",
  "c.graph":"E ಮತ್ತು log Q ನಕ್ಷೆ","c.eq":"E = 0: ಸಮತೋಲನ","c.slope":"ಇಳಿಜಾರು −{s} mV ಪ್ರತಿ ಹತ್ತು ಪಟ್ಟು Q ಗೆ",
  "c.an":"ಆನೋಡ್ (ಉತ್ಕರ್ಷಣ)","c.cat":"ಕ್ಯಾಥೋಡ್ (ಅಪಕರ್ಷಣ)","c.bridge":"ಲವಣ ಸೇತುವೆ",
  "c.battery":"ಕಾರು ಬ್ಯಾಟರಿಯ ಒಂದು ಕೋಶ","c.conc":"ತಾಮ್ರದ ಸಾರತೆ ಕೋಶ","c.phmeter":"ಪಿಎಚ್ ವಿದ್ಯುದ್ವಾರ, ಉಲ್ಲೇಖ ವಿದ್ಯುದ್ವಾರ","c.rust":"ಸಮುದ್ರದಲ್ಲಿ ಕಬ್ಬಿಣದ ಅರ್ಧಕೋಶ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: E° = {E0} V, n = {n}, log Q = {lq}, T = {T} °C. ಕೋಶದ ವಿಭವ E ಮತ್ತು ΔG ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಡೇನಿಯಲ್ ಕೋಶದಲ್ಲಿ (E° = 1.10 V, n = 2) [Zn²⁺] = {zn} M ಮತ್ತು [Cu²⁺] = {cu} M. 25 °C ನಲ್ಲಿ E ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ತಾಮ್ರದ ಸಾರತೆ ಕೋಶದಲ್ಲಿ {a} M ಮತ್ತು {b} M Cu²⁺ ದ್ರಾವಣಗಳಿವೆ. 25 °C ನಲ್ಲಿ ಅದರ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"E° = 0; Q = ದುರ್ಬಲ ÷ ಸಾರ, ಆದ್ದರಿಂದ E = (0.0592 ÷ 2)·log(ಸಾರ ÷ ದುರ್ಬಲ)",
  "q4":"ಒಂದು ಕೋಶದ E° = {E} V ಮತ್ತು n = {n}. 25 °C ನಲ್ಲಿ ಅದರ ಸಮತೋಲನ ಸ್ಥಿರಾಂಕ K ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಸಮತೋಲನದಲ್ಲಿ E = 0, ಆದ್ದರಿಂದ log K = nE° ÷ 0.0592",
  "t5":"ΔG = −nFE ಕೋಶವನ್ನು ಶಕ್ತಿಯೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ: n = {n}, E = {E} V ಆದರೆ ΔG = {G} kJ ಪ್ರತಿ ಮೋಲ್ ಕ್ರಿಯೆಗೆ (F = 96485 C/ಮೋಲ್). ಮಾನಕ ಸ್ಥಿತಿಯಲ್ಲಿ ΔG° = −nFE° = {G0} kJ; ΔG° = −2.303RT log K ಆಗಿರುವುದರಿಂದ log K = nE° ÷ (2.303RT/F) = {lk}, {T} °C ನಲ್ಲಿ.",
  "q5":"ಕೋಶ {c} ಗೆ E° = {E} V, n = {n}. ΔG° ಕಂಡುಹಿಡಿದು, ಕ್ರಿಯೆ ಸ್ವಯಂಪ್ರೇರಿತವೇ ಎಂದು ತಿಳಿಸಿ.",
  "s5c":"ΔG° < 0, ಆದ್ದರಿಂದ ಕೋಶ ಕ್ರಿಯೆ ಸ್ವಯಂಪ್ರೇರಿತ (ಗ್ಯಾಲ್ವಾನಿಕ್).",
  "q6":"ಒಂದು ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಗೆ ΔG° = {G} kJ, n = {n} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವರ್ಗಾವಣೆಯಾಗುತ್ತವೆ. ಅದರ ಮೇಲೆ ಮಾಡಿದ ಕೋಶದ ಮಾನಕ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E° ಎಷ್ಟು?"
 }
}),
kw:{
  en:{law:["nernst","cell potential","concentration cell","reaction quotient","log q","emf of the cell","electrode potential"],
    ex:{battery:["car battery","lead-acid","lead acid","battery"],conc:["concentration cell","copper concentration","copper"],phmeter:["ph meter","ph-meter","glass electrode","ph electrode"],rust:["corrosion potential","corrosion","sea water","ship hull"]},
    param:{E0:["potential"],T:["temperature"]},nn:["nernst"],ne:["nernst","cell potential","concentration cell","reaction quotient"]},
  es:{law:["nernst","potencial de la celda","potencial de la pila","pila de concentración","cociente de reacción"],
    ex:{battery:["batería de plomo","batería","coche"],conc:["pila de concentración","cobre"],phmeter:["ph-metro","phmetro","electrodo de vidrio","medidor de ph"],rust:["corrosión","agua de mar","casco del barco"]},
    param:{E0:["potencial"],T:["temperatura"]},nn:["nernst"],ne:["nernst","potencial de la celda","pila de concentración","cociente de reacción"]},
  hi:{law:["नेर्न्स्ट","सेल विभव","सांद्रता सेल","अभिक्रिया भागफल","इलेक्ट्रोड विभव"],
    ex:{battery:["कार की","लेड-ऐसिड","बैटरी"],conc:["सांद्रता सेल","ताँबे","तांबे"],phmeter:["पीएच मीटर","इलेक्ट्रोड"],rust:["संक्षारण","समुद्र"]},
    param:{E0:["मानक सेल विभव"],T:["ताप"]},nn:["नेर्न्स्ट"],ne:["नेर्न्स्ट","सेल विभव","सांद्रता सेल","अभिक्रिया भागफल"]},
  te:{law:["నెర్న్‌స్ట్","ఘట పొటెన్షియల్","గాఢత ఘట","చర్యా భాగఫల","ఎలక్ట్రోడ్ పొటెన్షియల్"],
    ex:{battery:["కారు","లెడ్-ఆమ్ల","బ్యాటరీ"],conc:["గాఢత ఘట","రాగి"],phmeter:["పీహెచ్ మీటర్","ఎలక్ట్రోడ్"],rust:["ఇనుము క్షయం","సముద్ర"]},
    param:{E0:["ప్రమాణ ఘట"],T:["ఉష్ణోగ్రత"]},nn:["నెర్న్‌స్ట్"],ne:["నెర్న్‌స్ట్","ఘట పొటెన్షియల్","గాఢత ఘట","చర్యా భాగఫల"]},
  ta:{law:["நெர்ன்ஸ்ட்","மின்கல மின்னழுத்த","செறிவு மின்கல","வினை ஈவு","மின்முனை மின்னழுத்த"],
    ex:{battery:["கார்","ஈய-அமில","மின்கலத்தின் மின்னழுத்தம்"],conc:["செறிவு மின்கல","தாமிர"],phmeter:["pH மீட்டர்","மின்முனை"],rust:["அரிமான","கடல்"]},
    param:{E0:["திட்ட மின்கல"],T:["வெப்பநிலை"]},nn:["நெர்ன்ஸ்ட்"],ne:["நெர்ன்ஸ்ட்","மின்கல மின்னழுத்த","செறிவு மின்கல","வினை ஈவு"]},
  kn:{law:["ನರ್ನ್ಸ್ಟ್","ಕೋಶದ ವಿಭವ","ಸಾರತೆ ಕೋಶ","ಕ್ರಿಯಾ ಭಾಗಲಬ್ಧ","ವಿದ್ಯುದ್ವಾರ ವಿಭವ"],
    ex:{battery:["ಕಾರಿನ","ಸೀಸ-ಆಮ್ಲ","ಬ್ಯಾಟರಿ"],conc:["ಸಾರತೆ ಕೋಶ","ತಾಮ್ರ"],phmeter:["ಪಿಎಚ್ ಮೀಟರ್","ವಿದ್ಯುದ್ವಾರ"],rust:["ಸವೆತ","ಸಮುದ್ರ","ಕಡಲ"]},
    param:{E0:["ಪ್ರಮಾಣಿತ ಕೋಶ"],T:["ತಾಪ"]},nn:["ನರ್ನ್ಸ್ಟ್"],ne:["ನರ್ನ್ಸ್ಟ್","ಕೋಶದ ವಿಭವ","ಸಾರತೆ ಕೋಶ","ಕ್ರಿಯಾ ಭಾಗಲಬ್ಧ"]}
}
});
})(window.TB);
