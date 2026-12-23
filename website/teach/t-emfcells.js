// Cells: EMF, Internal Resistance & Potentiometer — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='emfcells', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const IDS=['torch','car','toy','pot'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'torch';
const KPOT=0.5, LPOT=4;   // potentiometer: 4 m wire, 0.5 V per metre (2 V driver cell)
const OHM=/(\d+(?:\.\d+)?)\s*(ω|ohms?|ohmios?|ओम|ఓమ్|ఓం|ஓம்|ಓಮ್)/g;
const NW={two:2,three:3,four:4,five:5,six:6,dos:2,tres:3,cuatro:4,cinco:5,seis:6};
TB.topic({
id:ID, subj:'phy', ord:13.7, short:"V = E − Ir",
hint:[],
route:[{re:'internal resistance|terminal (voltage|potential difference|p\\.?d)|lost volts|potentiometer|e\\.?m\\.?f\\.? and internal|resistencia interna|potenci[oó]metro|tensi[oó]n (en|entre) (los )?bornes|voltios perdidos', kw:'eb', s:34}],   // beats Kirchhoff (torch, car battery), Electrochemical Cells (EMF) and Ohm (torch, bulb)
formula:'I = nE ÷ (R + nr) · V = nE − I·nr',
params:{ E:{l:'p.E',u:'V',min:0.5,max:24,step:0.1,kind:'volt'}, r:{l:'p.r',u:'Ω',min:0.01,max:5,step:0.01}, R:{l:'p.R',u:'Ω',min:0.01,max:100,step:0.01,kind:'ohm'}, n:{l:'p.n',u:'',min:1,max:6,step:1} },
examples:[
  {id:'torch',set:{E:1.5,r:1.2,R:3,n:2}},
  {id:'car',set:{E:12.6,r:0.02,R:0.06,n:1}},
  {id:'toy',set:{E:1.5,r:0.5,R:6,n:4}},
  {id:'pot',set:{E:1.5,r:0.5,R:5,n:1}}
],
calc(p){ const n=clamp(Math.round(+p.n||1),1,6), E=Math.max(+p.E||0.5,0.01), r1=Math.max(+p.r||0.01,0.01), R=Math.max(+p.R||0.01,0.01);
  const Et=n*E, rt=n*r1, I=Et/(R+rt), V=I*R, lost=I*rt;
  return {n,Et,rt,I,V,lost,P:I*I*R,Pin:I*I*rt,Isc:Et/rt,eff:100*R/(R+rt),l1:Et/KPOT,l2:V/KPOT,Ipar:E/(R+r1/n)}; },
vals(p,r,ex){ const v=[[tx('v.Et'),fmt(r.Et)+' V'],[tx('v.rt'),fmt(r.rt,3)+' Ω'],[tx('v.I'),fmt(r.I)+' A'],[tx('v.V'),fmt(r.V)+' V'],[tx('v.lost'),fmt(r.lost)+' V'],[tx('v.P'),fmt(r.P)+' W'],[tx('v.eff'),fmt(r.eff,1)+' %'],[tx('v.Isc'),fmt(r.Isc)+' A']];
  if(idOf(ex)==='pot') v.push([tx('v.l1'),r.l1<=LPOT?fmt(r.l1,3)+' m':tx('c.off')],[tx('v.l2'),r.l2<=LPOT?fmt(r.l2,3)+' m':tx('c.off')]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const n=r.n, E=fmt(p.E), ri=fmt(p.r,3), R=fmt(p.R), Et=fmt(r.Et), rt=fmt(r.rt,3), I=fmt(r.I), V=fmt(r.V), L=fmt(r.lost);
  const cells=n===1?(id==='car'?S('c1car',{E}):S('c1',{E})):S('cn',{n,E}), load=S('ld_'+id);
  const v={cells,load,n,E,ri,R,Et,rt,I,V,L,e1:eq(n*p.E,Et),e2:eq(n*p.r,rt),e3:eq(pr(Et)/(p.R+pr(rt)),I),e4:eq(pr(I)*pr(rt),L),e5:eq(pr(Et)-pr(L),V)};
  out.push(S('in_'+id,v));
  out.push(S('emf',v));
  out.push((n>1?S('add',v)+' ':'')+S('cur',v));
  out.push(S('lost',v)+' '+(r.eff<50?S('poor',v):r.eff>95?S('most',v):''));
  if(id==='torch') out.push(S('dimTorch'));
  else if(id==='car') out.push(S('dimCar'));
  else if(id==='pot') out.push(r.l1<=LPOT?S('bal',{Et,l1:fmt(r.l1,3),l2:fmt(r.l2,3),V3:fmt(r.V,3),q1:eq(pr(Et)/0.5,fmt(r.l1,3)),q2:eq(r.V/0.5,fmt(r.l2,3))}):S('offEnd',{Et}));
  if(r.Et>50) out.push(S('safe50'));
  else if(id==='car') out.push(S('safeCar'));
  out.push(S(id==='pot'?'tryPot':'tryR'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), a={n:r.n,E:fmt(r.Et),r:fmt(r.rt,3),R:fmt(p.R),I:fmt(r.I),V:fmt(r.V),L:fmt(r.lost),eff:fmt(r.eff,1),Isc:fmt(r.Isc),l1:fmt(r.l1,3),l2:fmt(r.l2,3),Ip:fmt(r.Ipar),Ec:fmt(p.E)};
  return [tx('t1',a),tx('t2',a),tx('t3',a),tx(id==='pot'&&r.l1>LPOT?'t4.potoff':'t4.'+id,a)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, L=70, Rt=540, T=150, B=id==='pot'?380:410;
  sky(c,W,H);
  // wires
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(L,T); c.lineTo(Rt,T); c.lineTo(Rt,B); c.lineTo(L,B); c.closePath(); c.stroke();
  // cells + internal resistance in a dashed box on the bottom wire
  const cw=26, w=r.n*cw+56, x0=305-w/2;
  c.fillStyle=THEME.sky; c.fillRect(x0-4,B-30,w+8,60);
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(x0-4,B-34,w+8,68); c.restore();
  for(let k=0;k<r.n;k++){ const x=x0+6+k*cw; c.fillStyle=ink; c.fillRect(x,B-22,4,44); c.fillRect(x+12,B-12,4,24); c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(x+16,B); c.lineTo(x+cw+2,B); c.stroke(); }
  const zx=x0+6+r.n*cw; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(zx,B); for(let k=0;k<6;k++) c.lineTo(zx+4+k*7,B+(k%2?8:-8)); c.lineTo(zx+46,B); c.stroke();
  label(c,'nE = '+fmt(r.Et)+' V · nr = '+fmt(r.rt,3)+' Ω',305,B+48,THEME.gold,13);
  // the load on the right wire
  const ly=(T+B)/2, glow=clamp(0.15+0.28*Math.log10(1+r.P),0.08,1);
  c.fillStyle=THEME.sky; c.fillRect(Rt-36,ly-46,72,92);
  if(id==='torch'||id==='car'){ const g=c.createRadialGradient(Rt,ly,4,Rt,ly,70); g.addColorStop(0,'rgba(255,236,130,'+glow+')'); g.addColorStop(1,'rgba(255,236,130,0)'); c.fillStyle=g; c.beginPath(); c.arc(Rt,ly,70,0,7); c.fill();
    c.fillStyle='rgba(255,245,200,'+(0.35+0.6*glow)+')'; c.beginPath(); c.arc(Rt,ly-6,22,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); c.fillStyle='#90a4ae'; c.fillRect(Rt-11,ly+14,22,16);
    if(id==='car'){ c.fillStyle='#455a64'; rr(c,Rt-120,ly-22,64,44,8); c.fill(); label(c,'M',Rt-88,ly,'#fff',16); const a=done?0:t*clamp(r.I/20,0.5,12); c.strokeStyle='#cfd8dc'; c.lineWidth=3; c.beginPath(); c.moveTo(Rt-88,ly); c.lineTo(Rt-88+16*Math.cos(a),ly+16*Math.sin(a)); c.stroke(); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(Rt-56,ly); c.lineTo(Rt,ly); c.stroke(); } }
  else if(id==='toy'){ c.fillStyle='#1e88e5'; rr(c,Rt-34,ly-24,68,34,8); c.fill(); c.fillStyle='#212121'; const a=done?0:t*clamp(r.I*4,0.5,15); [Rt-20,Rt+20].forEach(x=>{ c.beginPath(); c.arc(x,ly+18,11,0,7); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2; c.beginPath(); c.moveTo(x,ly+18); c.lineTo(x+9*Math.cos(a),ly+18+9*Math.sin(a)); c.stroke(); }); }
  else { c.strokeStyle=THEME.fric; c.lineWidth=3; c.beginPath(); c.moveTo(Rt,ly-40); for(let k=0;k<8;k++) c.lineTo(Rt+(k%2?10:-10),ly-30+k*9); c.lineTo(Rt,ly+40); c.stroke(); }
  label(c,'R = '+fmt(p.R)+' Ω',Rt-60,id==='car'?ly+58:ly-58,THEME.fric,14);
  // ammeter on the top wire, voltmeter across the cell terminals
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(305,T,22,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); label(c,'A',305,T,ink,15);
  label(c,'I = '+fmt(r.I)+' A',305,T-40,THEME.vel,16);
  c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(x0-4,B); c.lineTo(x0-4,B-70); c.lineTo(x0+w+4,B-70); c.lineTo(x0+w+4,B); c.stroke();
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(305,B-70,18,0,7); c.fill(); c.strokeStyle=THEME.good; c.stroke(); label(c,'V',305,B-70,THEME.good,14);
  label(c,'V = '+fmt(r.V)+' V',190,B-70,THEME.good,15);
  // current: dots round the loop (clockwise from the + terminal), faster for more current
  const per=2*(Rt-L)+2*(B-T), sp=clamp(0.04+0.06*Math.log10(1+r.I*5),0.03,0.25);
  c.fillStyle=THEME.gold; for(let k=0;k<16;k++){ let s=((done?0.5:t*sp)+k/16)%1*per, x,y; if(s<B-T){ x=L; y=B-s; } else if((s-=B-T)<Rt-L){ x=L+s; y=T; } else if((s-=Rt-L)<B-T){ x=Rt; y=T+s; } else { s-=B-T; x=Rt-s; y=B; }
    if(!(y===B&&x>x0-8&&x<x0+w+8)){ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }
  label(c,tx('c.ex.'+id),305,40,ink,15);
  // graph: terminal voltage V against current I (V = E − Ir), with this circuit's point
  const gx=650, gy=140, gw=250, gh=160, Im=r.Isc*1.05, Vm=r.Et*1.15;
  c.fillStyle=THEME.panel; rr(c,gx-40,gy-30,gw+70,gh+70,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  const grow=done?1:clamp(t/1.2,0,1); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy+gh-gh*r.Et/Vm); c.lineTo(gx+gw*grow*r.Isc/Im,gy+gh-gh*r.Et*(1-grow)/Vm); c.stroke();
  const mx=gx+gw*r.I/Im, my=gy+gh-gh*r.V/Vm; c.fillStyle=THEME.gold; c.beginPath(); c.arc(mx,my,6,0,7); c.fill();
  label(c,'E',gx-18,gy+gh-gh*r.Et/Vm,THEME.vel,13); label(c,'E/r',gx+gw*r.Isc/Im,gy+gh+16,THEME.vel,12);
  label(c,'V',gx-18,gy-12,THEME.muted,12); label(c,'I',gx+gw+12,gy+gh,THEME.muted,12);
  label(c,tx('c.graph'),gx+gw/2,gy-14,THEME.muted,12);
  // lower right: E split into V and Ir, or the potentiometer wire
  const bx=650, by=420, bw=250;
  c.fillStyle=THEME.panel; rr(c,bx-40,by-50,bw+70,140,12); c.fill();
  if(id==='pot'){ c.fillStyle='#b0bec5'; c.fillRect(bx,by,bw,6); c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText('0',bx,by+22); c.fillText(LPOT+' m',bx+bw,by+22); c.restore();
    const j1=bx+bw*clamp(r.l1/LPOT,0,1), j2=bx+bw*clamp(r.l2/LPOT,0,1), jy=done?0:4*Math.sin(t*3);
    arrow(c,j1,by-30+jy,j1,by-2,THEME.vel,null,3); arrow(c,j2,by+44-jy,j2,by+8,THEME.good,null,3);
    label(c,'l₁ = '+(r.l1<=LPOT?fmt(r.l1,3)+' m':tx('c.off')),clamp(j1,bx+40,bx+bw-30),by-38,THEME.vel,12);
    label(c,'l₂ = '+(r.l2<=LPOT?fmt(r.l2,3)+' m':tx('c.off')),clamp(j2,bx+40,bx+bw-30),by+56,THEME.good,12);
    label(c,tx('c.pot'),bx+bw/2,by+78,THEME.muted,11); }
  else { const fV=r.V/r.Et; c.fillStyle=THEME.good; c.fillRect(bx,by-14,bw*fV,26); c.fillStyle=THEME.force; c.fillRect(bx+bw*fV,by-14,bw*(1-fV),26);
    label(c,'V = '+fmt(r.V)+' V',bx+20,by+36,THEME.good,12,'left'); label(c,'Ir = '+fmt(r.lost)+' V',bx+bw,by+36,THEME.force,12,'right');
    label(c,tx('c.split'),bx+bw/2,by-34,THEME.muted,12); }
  readout(c,['I = nE ÷ (R + nr) = '+fmt(r.I)+' A','V = nE − I·nr = '+fmt(r.V)+' V'],600,12);
},
problems(p,r,ex){
  const id=idOf(ex);
  const cur=id==='pot'&&r.l1<=LPOT?{from:true,q:tx('q1p',{l1:fmt(r.l1,3),l2:fmt(r.l2,3),R:fmt(p.R)}),steps:['r = R (l₁ − l₂) ÷ l₂',`r = ${fmt(p.R)} × (${fmt(r.l1,3)} − ${fmt(r.l2,3)}) ÷ ${fmt(r.l2,3)}`],ans:'r = '+fmt(r.rt,3)+' Ω'}
    :{from:true,q:tx('q1',{n:r.n,E:fmt(p.E),r:fmt(p.r,3),R:fmt(p.R)}),steps:['I = nE ÷ (R + nr)',`I = ${fmt(r.Et)} ÷ (${fmt(p.R)} + ${fmt(r.rt,3)}) = ${fmt(r.I)} A`,`V = IR = ${fmt(r.I)} × ${fmt(p.R)}`],ans:'I = '+fmt(r.I)+' A · V = '+fmt(r.V)+' V · Ir = '+fmt(r.lost)+' V'};
  const E2=pick([1.5,2,9,12]), I2=pick([0.5,1,2]), r2=pick([0.1,0.2,0.5]);
  const q2={q:tx('q2',{E:E2,I:I2,r:r2}),steps:['V = E − Ir',`V = ${E2} − ${I2} × ${r2}`],ans:'V = '+fmt(E2-I2*r2)+' V'};
  const r3=pick([0.5,1]), R3=pick([2,4,5]), V3=+(1.5*R3/(R3+r3)).toFixed(3);
  const q3={q:tx('q3',{R:R3,V:fmt(V3,3)}),steps:['r = R (E − V) ÷ V',`r = ${R3} × (1.5 − ${fmt(V3,3)}) ÷ ${fmt(V3,3)}`],ans:'r ≈ '+fmt(r3)+' Ω'};
  const n4=pick([2,3,4]), r4=pick([0.6,0.9,1.2]), R4=pick([1,2]);
  const q4={q:tx('q4',{n:n4,r:r4,R:R4}),steps:[tx('s4'),`I = 1.5 ÷ (${R4} + ${r4} ÷ ${n4})`],ans:'I = '+fmt(1.5/(R4+r4/n4),3)+' A'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{}, use=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  // number of cells: "4 cells", "two cells", native "4 సెల్"
  const cm=q.match(/(\d)\s*(?:identical\s+)?(?:cells?|batter(?:y|ies)|pilas?|celdas?|सेल|ఘట|సెల్|மின்கல|செல்|ಕೋಶ|ಸೆಲ್)/)||q.match(/\b(two|three|four|five|six|dos|tres|cuatro|cinco|seis)\s+(?:identical\s+)?(?:cells|batteries|pilas|celdas)/);
  if(cm){ const n=/\d/.test(cm[1])?+cm[1]:NW[cm[1]]; if(n>=1&&n<=6){ if(/\d/.test(cm[1])) use(n); setP('n',n); } }
  const V=x.byKind('volt'); if(V.length){ V[0].kind='used'; setP('E',V[0].v*V[0].f); }
  // resistances: the one next to an "internal" word is r, the other is R
  const iw=(K.int||[]).map(w=>q.indexOf(w)).filter(i=>i>=0), om=[...q.matchAll(OHM)].map(m=>({v:+m[1],at:m.index}));
  let ri=-1; if(iw.length&&om.length){ let best=1e9; om.forEach((o,i)=>{ const d=Math.min(...iw.map(w=>Math.abs(w-o.at))); if(d<best&&d<40){ best=d; ri=i; } }); }
  om.forEach((o,i)=>{ use(o.v); if(i===ri) setP('r',o.v,'r = '+fmt(o.v)+' Ω'); else setP('R',o.v,'R = '+fmt(o.v)+' Ω'); });
  if(!om.length){ const A=x.byKind('amp'); if(A.length){ A[0].kind='used'; const pr=Object.assign({},x.p); const I=A[0].v*A[0].f, n=clamp(Math.round(+pr.n||1),1,6), R=n*(+pr.E||1.5)/I-n*(+pr.r||0.1); if(R>0) setP('R',R,'I = '+fmt(I)+' A → R = '+fmt(R)+' Ω'); } }
},
tests:[
  ["en","old torch battery: two cells of 1.5 V, internal resistance 1.2 Ω each, bulb of 3 Ω","torch",{"E":1.5,"r":1.2,"R":3,"n":2}],
  ["en","car starter motor dims the headlights: 12.6 V battery, internal resistance 0.02 Ω, starter 0.06 Ω","car",{"E":12.6,"r":0.02,"R":0.06}],
  ["en","toy car with 4 cells in series, each 1.5 V with 0.5 Ω internal resistance, motor of 6 Ω","toy",{"n":4,"E":1.5,"r":0.5,"R":6}],
  ["en","potentiometer in the school lab: cell of EMF 1.5 V, internal resistance 0.5 Ω, 5 Ω resistor","pot",{"E":1.5,"r":0.5,"R":5}],
  ["es","pila vieja de linterna: fem 1.5 V, resistencia interna 1.2 Ω, bombilla de 3 Ω","torch",{"E":1.5,"r":1.2,"R":3}],
  ["es","potenciómetro del laboratorio: resistencia interna de una pila","pot",{}],
  ["hi","टॉर्च का पुराना सेल: आंतरिक प्रतिरोध 1.2 ओम","torch",{"r":1.2}],
  ["te","కారు స్టార్టర్ మోటార్: బ్యాటరీ అంతర్గత నిరోధం 0.02 ఓమ్","car",{"r":0.02}],
  ["ta","மின்னழுத்தமானி: மின்கலத்தின் அக மின்தடை","pot",{}],
  ["kn","ಆಟಿಕೆ ಕಾರು: ಸರಣಿಯಲ್ಲಿ 4 ಕೋಶಗಳು, ಆಂತರಿಕ ರೋಧ","toy",{"n":4}]
],
i18n:{
 en:{
   "sw.c1car":"a {E} V battery","sw.c1":"one {E} V cell","sw.cn":"{n} cells of {E} V each","sw.ld_torch":"bulb","sw.ld_car":"starter motor","sw.ld_toy":"motor","sw.ld_pot":"resistor","sw.in_torch":"An old torch uses {cells} (V, volts: the push). Each cell has {ri} Ω inside (Ω, ohms: slows the flow). The bulb is {R} Ω.","sw.in_car":"A car has {cells} (V, volts: the push) with {ri} Ω inside (Ω, ohms: slows the flow). The starter motor is only {R} Ω.","sw.in_toy":"A toy car runs on {cells} (V, volts: the push), each with {ri} Ω inside (Ω, ohms: slows the flow). Its motor is {R} Ω.","sw.in_pot":"In the lab, {cells} (V, volts: the push), with {ri} Ω inside (Ω, ohms: slows the flow), is tested on a long wire and a {R} Ω resistor.","sw.emf":"A cell's full push is its <b>EMF</b>. But each cell has some resistance <b>inside</b>, which uses up part of the push before it reaches the {load}.","sw.add":"In a line the cells add up: push {n} × {E} {e1} {Et} V, inside resistance {n} × {ri} {e2} {rt} Ω.","sw.cur":"Current = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (amperes: the flow).","sw.lost":"Lost inside = {I} × {rt} {e4} {L} V, so the {load} gets only {Et} − {L} {e5} <b>{V} V</b>.","sw.poor":"More push is lost inside than used: the {load} gets a poor share.","sw.most":"Almost all the push reaches the {load}.","sw.dimTorch":"That is why an old cell makes the bulb glow <b>dim</b>: its inside resistance has grown.","sw.dimCar":"The huge current makes the lights <b>dim</b> while the engine cranks.","sw.bal":"The wire has 0.5 V on every metre. The cell alone balances at {Et} ÷ 0.5 {q1} <b>{l1} m</b>; with the resistor on, at {V3} ÷ 0.5 {q2} {l2} m.","sw.offEnd":"The wire holds only 2 V over 4 m, less than {Et} V, so the balance point falls off the end of the wire. Use one cell or a stronger driver cell.","sw.safe50":"Above 50 V a shock can kill: only a licensed electrician should work with it.","sw.safeCar":"A car battery can push hundreds of amperes: a spanner across it can burn. Leave it to a mechanic.","sw.tryPot":"Try it: lower the resistor and watch the green balance mark l₂ slide left.","sw.tryR":"Try it: raise the inside resistance and watch the green V on the meter fall.",
  "name":"Cells: EMF, Internal Resistance & Potentiometer",
  "fsub":"a cell of EMF E and internal resistance r drives I = E/(R + r) through a load R; the terminal voltage V = E − Ir falls as the current grows; n cells in series give nE and nr",
  "idea":"Every real cell has some resistance inside it. When current flows, part of the cell's EMF is used up inside (the 'lost volts' Ir), so the voltage at its terminals is less than the EMF. A potentiometer draws no current at balance, so it measures the true EMF.",
  "p.E":"EMF of one cell E","p.r":"internal resistance of one cell r","p.R":"load resistance R","p.n":"number of cells in series n",
  "ex.torch":"🔦 Old torch battery","ex.car":"🚗 Car starter dims the lights","ex.toy":"🧸 Toy car with cells in series","ex.pot":"📏 School potentiometer",
  "v.Et":"total EMF nE","v.rt":"total internal resistance nr","v.I":"current I","v.V":"terminal voltage V","v.lost":"lost volts Ir","v.P":"power to the load","v.eff":"share of energy reaching the load","v.Isc":"short-circuit current E/r",
  "v.l1":"balance length with the cell alone l₁","v.l2":"balance length with R connected l₂",
  "t1":"With {n} cell(s): nE = {E} V and nr = {r} Ω. I = {E} ÷ ({R} + {r}) = {I} A, so the terminals give V = {V} V and {L} V is lost inside.",
  "t2":"V = E − Ir: the more current you draw, the lower the terminal voltage. Only {eff}% of the energy reaches the load; a short circuit would draw {Isc} A and heat the cell.",
  "t3":"Ask: why does a voltmeter across a new cell read almost the full EMF, but less when a bulb is switched on? Would the same cells in parallel give more or less current? (Here: {Ip} A.)",
  "t4.torch":"An old cell's internal resistance rises (here {r} Ω in total), so the bulb gets only {V} V and glows dim. A new cell has r ≈ 0.1 Ω and keeps V close to the EMF.",
  "t4.car":"The starter motor draws about {I} A, so even 0.02 Ω inside drops {L} V: the headlights dim while the engine cranks. In cold weather r rises and the battery may fail to start the car.",
  "t4.toy":"{n} cells in series give {E} V, but their internal resistances also add up to {r} Ω. Weak cells in a pack slow the toy for everyone.",
  "t4.pot":"At balance no current flows from the cell, so l₁ = {l1} m measures the EMF. With R connected the balance moves to l₂ = {l2} m. Then r = R(l₁ − l₂)/l₂.",
  "t4.potoff":"The total EMF {E} V is more than the 2 V across the 4 m wire, so no balance point exists. Use one cell or a stronger driver cell.",
  "q1":"On the board: {n} cell(s) in series, each of EMF {E} V and internal resistance {r} Ω, drive a {R} Ω load. Find the current, the terminal voltage and the lost volts.",
  "q1p":"On the board: on a potentiometer the cell balances at {l1} m on open circuit and at {l2} m when a {R} Ω resistor is connected across it. Find the internal resistance.",
  "q2":"A cell of EMF {E} V and internal resistance {r} Ω gives a current of {I} A. Find its terminal voltage.",
  "q3":"A cell of EMF 1.5 V gives a terminal voltage of {V} V when connected to a {R} Ω resistor. Find its internal resistance.",
  "q4":"{n} identical cells, each 1.5 V with internal resistance {r} Ω, are joined in parallel across a {R} Ω resistor. Find the current.",
  "s4":"in parallel: EMF stays E, internal resistance becomes r ÷ n; I = E ÷ (R + r/n)",
  "c.graph":"terminal voltage V against current I","c.split":"EMF = V + Ir","c.pot":"potentiometer wire, 0.5 V per metre","c.off":"beyond the wire",
  "c.ex.torch":"old torch battery","c.ex.car":"starter motor and headlights","c.ex.toy":"toy car battery pack","c.ex.pot":"potentiometer"
 },
 es:{
   "sw.c1car":"una batería de {E} V","sw.c1":"una pila de {E} V","sw.cn":"{n} pilas de {E} V cada una","sw.ld_torch":"la bombilla","sw.ld_car":"el motor de arranque","sw.ld_toy":"el motor","sw.ld_pot":"la resistencia","sw.in_torch":"Una linterna vieja usa {cells} (V, voltios: el empuje). Cada pila tiene {ri} Ω por dentro (Ω, ohmios: frenan el flujo). La bombilla tiene {R} Ω.","sw.in_car":"Un coche tiene {cells} (V, voltios: el empuje) con {ri} Ω por dentro (Ω, ohmios: frenan el flujo). El motor de arranque tiene solo {R} Ω.","sw.in_toy":"Un coche de juguete funciona con {cells} (V, voltios: el empuje), cada una con {ri} Ω por dentro (Ω, ohmios: frenan el flujo). Su motor tiene {R} Ω.","sw.in_pot":"En el laboratorio se prueba {cells} (V, voltios: el empuje), con {ri} Ω por dentro (Ω, ohmios: frenan el flujo), en un hilo largo y una resistencia de {R} Ω.","sw.emf":"El empuje completo de una pila es su <b>fem</b>. Pero cada pila tiene algo de resistencia <b>por dentro</b>, que gasta parte del empuje antes de llegar a {load}.","sw.add":"En fila las pilas se suman: empuje {n} × {E} {e1} {Et} V, resistencia interna {n} × {ri} {e2} {rt} Ω.","sw.cur":"Corriente = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (amperios: el flujo).","sw.lost":"Perdido por dentro = {I} × {rt} {e4} {L} V, así que a {load} solo le llegan {Et} − {L} {e5} <b>{V} V</b>.","sw.poor":"Se pierde más empuje por dentro del que se usa: a {load} le llega poca parte.","sw.most":"Casi todo el empuje llega a {load}.","sw.dimTorch":"Por eso una pila vieja hace que la bombilla brille <b>débil</b>: su resistencia interna ha crecido.","sw.dimCar":"La enorme corriente hace que las luces se pongan <b>débiles</b> mientras arranca el motor.","sw.bal":"El hilo tiene 0.5 V en cada metro. La pila sola se equilibra en {Et} ÷ 0.5 {q1} <b>{l1} m</b>; con la resistencia puesta, en {V3} ÷ 0.5 {q2} {l2} m.","sw.offEnd":"El hilo solo tiene 2 V en 4 m, menos que {Et} V, así que el punto de equilibrio se sale del final del hilo. Usa una sola pila o una pila impulsora más fuerte.","sw.safe50":"Por encima de 50 V una descarga puede matar: solo un electricista autorizado debe trabajar con ello.","sw.safeCar":"Una batería de coche puede empujar cientos de amperios: una llave inglesa cruzada sobre ella puede quemar. Déjaselo a un mecánico.","sw.tryPot":"Pruébalo: baja la resistencia y mira cómo la marca verde de equilibrio l₂ se desliza a la izquierda.","sw.tryR":"Pruébalo: sube la resistencia interna y mira cómo baja la V verde del medidor.",
  "name":"Pilas: fem, resistencia interna y potenciómetro",
  "fsub":"una pila de fem E y resistencia interna r hace circular I = E/(R + r) por una carga R; la tensión en bornes V = E − Ir baja al aumentar la corriente; n pilas en serie dan nE y nr",
  "idea":"Toda pila real tiene algo de resistencia dentro. Cuando circula corriente, parte de su fem se gasta dentro (los «voltios perdidos» Ir), así que la tensión en sus bornes es menor que la fem. Un potenciómetro no toma corriente en el equilibrio, por eso mide la fem verdadera.",
  "p.E":"fem de una pila E","p.r":"resistencia interna de una pila r","p.R":"resistencia de carga R","p.n":"número de pilas en serie n",
  "ex.torch":"🔦 Pila vieja de linterna","ex.car":"🚗 El arranque del coche atenúa las luces","ex.toy":"🧸 Coche de juguete con pilas en serie","ex.pot":"📏 Potenciómetro escolar",
  "v.Et":"fem total nE","v.rt":"resistencia interna total nr","v.I":"corriente I","v.V":"tensión en bornes V","v.lost":"voltios perdidos Ir","v.P":"potencia en la carga","v.eff":"parte de la energía que llega a la carga","v.Isc":"corriente de cortocircuito E/r",
  "v.l1":"longitud de equilibrio solo con la pila l₁","v.l2":"longitud de equilibrio con R conectada l₂",
  "t1":"Con {n} pila(s): nE = {E} V y nr = {r} Ω. I = {E} ÷ ({R} + {r}) = {I} A, así que los bornes dan V = {V} V y se pierden {L} V dentro.",
  "t2":"V = E − Ir: cuanta más corriente pides, menor es la tensión en bornes. Solo el {eff} % de la energía llega a la carga; un cortocircuito pediría {Isc} A y calentaría la pila.",
  "t3":"Pregunta: ¿por qué un voltímetro en una pila nueva marca casi toda la fem, pero menos al encender una bombilla? ¿Las mismas pilas en paralelo darían más o menos corriente? (Aquí: {Ip} A.)",
  "t4.torch":"En una pila vieja la resistencia interna sube (aquí {r} Ω en total), así que la bombilla recibe solo {V} V y alumbra poco. Una pila nueva tiene r ≈ 0,1 Ω y mantiene V cerca de la fem.",
  "t4.car":"El motor de arranque pide unos {I} A, así que incluso 0,02 Ω internos hacen perder {L} V: los faros bajan mientras arranca el motor. Con frío r sube y la batería puede no arrancar el coche.",
  "t4.toy":"{n} pilas en serie dan {E} V, pero sus resistencias internas también se suman: {r} Ω. Una pila débil en el paquete frena el juguete para todas.",
  "t4.pot":"En el equilibrio no sale corriente de la pila, así que l₁ = {l1} m mide la fem. Con R conectada el equilibrio pasa a l₂ = {l2} m. Entonces r = R(l₁ − l₂)/l₂.",
  "t4.potoff":"La fem total de {E} V supera los 2 V del hilo de 4 m, así que no hay punto de equilibrio. Usa una sola pila o una pila impulsora más fuerte.",
  "q1":"En la pizarra: {n} pila(s) en serie, cada una de fem {E} V y resistencia interna {r} Ω, alimentan una carga de {R} Ω. Halla la corriente, la tensión en bornes y los voltios perdidos.",
  "q1p":"En la pizarra: en un potenciómetro la pila se equilibra a {l1} m en circuito abierto y a {l2} m al conectarle una resistencia de {R} Ω. Halla la resistencia interna.",
  "q2":"Una pila de fem {E} V y resistencia interna {r} Ω da una corriente de {I} A. Halla su tensión en bornes.",
  "q3":"Una pila de fem 1,5 V da una tensión en bornes de {V} V conectada a una resistencia de {R} Ω. Halla su resistencia interna.",
  "q4":"{n} pilas iguales, cada una de 1,5 V y resistencia interna {r} Ω, se conectan en paralelo a una resistencia de {R} Ω. Halla la corriente.",
  "s4":"en paralelo: la fem sigue siendo E, la resistencia interna pasa a r ÷ n; I = E ÷ (R + r/n)",
  "c.graph":"tensión en bornes V frente a la corriente I","c.split":"fem = V + Ir","c.pot":"hilo del potenciómetro, 0,5 V por metro","c.off":"fuera del hilo",
  "c.ex.torch":"pila vieja de linterna","c.ex.car":"motor de arranque y faros","c.ex.toy":"pilas del coche de juguete","c.ex.pot":"potenciómetro"
 },
 hi:{
   "sw.c1car":"{E} V की एक बैटरी","sw.c1":"{E} V का एक सेल","sw.cn":"{E} V के {n} सेल","sw.ld_torch":"बल्ब","sw.ld_car":"स्टार्टर मोटर","sw.ld_toy":"मोटर","sw.ld_pot":"प्रतिरोधक","sw.in_torch":"एक पुरानी टॉर्च में {cells} हैं (V, वोल्ट: धक्का)। हर सेल के अंदर {ri} Ω है (Ω, ओम: बहाव धीमा करता है)। बल्ब {R} Ω का है।","sw.in_car":"एक कार में {cells} है (V, वोल्ट: धक्का), अंदर {ri} Ω के साथ (Ω, ओम: बहाव धीमा करता है)। स्टार्टर मोटर केवल {R} Ω की है।","sw.in_toy":"एक खिलौना कार {cells} से चलती है (V, वोल्ट: धक्का), हर एक के अंदर {ri} Ω (Ω, ओम: बहाव धीमा करता है)। उसकी मोटर {R} Ω की है।","sw.in_pot":"प्रयोगशाला में {cells} (V, वोल्ट: धक्का), अंदर {ri} Ω के साथ (Ω, ओम: बहाव धीमा करता है), एक लंबे तार और {R} Ω के प्रतिरोधक पर जाँचा जाता है।","sw.emf":"सेल का पूरा धक्का उसका <b>विद्युत वाहक बल</b> है। पर हर सेल के <b>अंदर</b> कुछ प्रतिरोध होता है, जो धक्के का कुछ हिस्सा {load} तक पहुँचने से पहले ही खा जाता है।","sw.add":"एक कतार में सेल जुड़ जाते हैं: धक्का {n} × {E} {e1} {Et} V, आंतरिक प्रतिरोध {n} × {ri} {e2} {rt} Ω।","sw.cur":"धारा = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (ऐम्पियर: बहाव)।","sw.lost":"अंदर खोया = {I} × {rt} {e4} {L} V, इसलिए {load} को केवल {Et} − {L} {e5} <b>{V} V</b> मिलता है।","sw.poor":"जितना धक्का काम आता है उससे ज़्यादा अंदर खो जाता है: {load} को कम हिस्सा मिलता है।","sw.most":"लगभग पूरा धक्का {load} तक पहुँचता है।","sw.dimTorch":"इसीलिए पुराना सेल बल्ब को <b>मंद</b> जलाता है: उसका आंतरिक प्रतिरोध बढ़ गया है।","sw.dimCar":"इंजन स्टार्ट होते समय भारी धारा से बत्तियाँ <b>मंद</b> हो जाती हैं।","sw.bal":"तार के हर मीटर पर 0.5 V है। अकेला सेल {Et} ÷ 0.5 {q1} <b>{l1} m</b> पर संतुलित होता है; प्रतिरोधक लगाने पर {V3} ÷ 0.5 {q2} {l2} m पर।","sw.offEnd":"तार में 4 m पर केवल 2 V है, जो {Et} V से कम है, इसलिए संतुलन बिंदु तार के सिरे से बाहर चला जाता है। एक ही सेल या ज़्यादा ताक़तवर चालक सेल लगाओ।","sw.safe50":"50 V से ऊपर झटका जान ले सकता है: इस पर केवल लाइसेंसधारी बिजली मिस्त्री ही काम करे।","sw.safeCar":"कार की बैटरी सैकड़ों ऐम्पियर भेज सकती है: उस पर रखा पाना जलकर चोट दे सकता है। यह मैकेनिक पर छोड़ दो।","sw.tryPot":"करके देखो: प्रतिरोधक घटाओ और हरा संतुलन निशान l₂ बाईं ओर खिसकते देखो।","sw.tryR":"करके देखो: आंतरिक प्रतिरोध बढ़ाओ और मीटर पर हरा V गिरते देखो।",
  "name":"सेल: विद्युत वाहक बल, आंतरिक प्रतिरोध और विभवमापी",
  "fsub":"विद्युत वाहक बल E और आंतरिक प्रतिरोध r वाला सेल लोड R में I = E/(R + r) धारा भेजता है; टर्मिनल वोल्टता V = E − Ir धारा बढ़ने पर घटती है; श्रेणी में n सेल nE और nr देते हैं",
  "idea":"हर वास्तविक सेल के भीतर कुछ प्रतिरोध होता है। धारा बहने पर सेल के विद्युत वाहक बल का कुछ भाग भीतर ही खर्च हो जाता है (Ir), इसलिए उसके सिरों की वोल्टता उससे कम होती है। संतुलन पर विभवमापी कोई धारा नहीं लेता, इसलिए वह सही विद्युत वाहक बल मापता है।",
  "p.E":"एक सेल का विद्युत वाहक बल E","p.r":"एक सेल का आंतरिक प्रतिरोध r","p.R":"लोड प्रतिरोध R","p.n":"श्रेणी में सेलों की संख्या n",
  "ex.torch":"🔦 टॉर्च की पुरानी बैटरी","ex.car":"🚗 कार का स्टार्टर बत्तियाँ मंद करता है","ex.toy":"🧸 श्रेणी में सेलों वाली खिलौना कार","ex.pot":"📏 विद्यालय का विभवमापी",
  "v.Et":"कुल विद्युत वाहक बल nE","v.rt":"कुल आंतरिक प्रतिरोध nr","v.I":"धारा I","v.V":"टर्मिनल वोल्टता V","v.lost":"भीतर खोई वोल्टता Ir","v.P":"लोड को शक्ति","v.eff":"लोड तक पहुँचने वाली ऊर्जा का भाग","v.Isc":"लघुपथ धारा E/r",
  "v.l1":"केवल सेल के साथ संतुलन लंबाई l₁","v.l2":"R जोड़ने पर संतुलन लंबाई l₂",
  "t1":"{n} सेल के साथ: nE = {E} V और nr = {r} Ω। I = {E} ÷ ({R} + {r}) = {I} A, इसलिए सिरों पर V = {V} V मिलता है और {L} V भीतर खो जाता है।",
  "t2":"V = E − Ir: जितनी अधिक धारा लें, टर्मिनल वोल्टता उतनी कम। केवल {eff}% ऊर्जा लोड तक पहुँचती है; लघुपथ होने पर {Isc} A बहेगी और सेल गर्म होगा।",
  "t3":"पूछिए: नए सेल पर वोल्टमीटर लगभग पूरा विद्युत वाहक बल क्यों दिखाता है, पर बल्ब जलाने पर कम? यही सेल पार्श्वक्रम में अधिक धारा देंगे या कम? (यहाँ: {Ip} A।)",
  "t4.torch":"पुराने सेल का आंतरिक प्रतिरोध बढ़ जाता है (यहाँ कुल {r} Ω), इसलिए बल्ब को केवल {V} V मिलता है और वह मंद जलता है। नए सेल में r ≈ 0.1 Ω होता है और V लगभग पूरा रहता है।",
  "t4.car":"स्टार्टर मोटर लगभग {I} A लेता है, इसलिए भीतर का 0.02 Ω भी {L} V घटा देता है: इंजन चालू करते समय हेडलाइट मंद हो जाती हैं। ठंड में r बढ़ता है और बैटरी कार चालू न कर पाए ऐसा हो सकता है।",
  "t4.toy":"श्रेणी में {n} सेल {E} V देते हैं, पर उनके आंतरिक प्रतिरोध भी जुड़कर {r} Ω हो जाते हैं। एक कमज़ोर सेल पूरे खिलौने को धीमा कर देता है।",
  "t4.pot":"संतुलन पर सेल से कोई धारा नहीं बहती, इसलिए l₁ = {l1} m विद्युत वाहक बल मापता है। R जोड़ने पर संतुलन l₂ = {l2} m पर आता है। तब r = R(l₁ − l₂)/l₂।",
  "t4.potoff":"कुल विद्युत वाहक बल {E} V, 4 m तार के 2 V से अधिक है, इसलिए संतुलन बिंदु नहीं मिलता। एक ही सेल लें या प्रबल चालक सेल लगाएँ।",
  "q1":"बोर्ड पर: श्रेणी में {n} सेल, हर एक का विद्युत वाहक बल {E} V और आंतरिक प्रतिरोध {r} Ω, {R} Ω के लोड को चलाते हैं। धारा, टर्मिनल वोल्टता और भीतर खोई वोल्टता ज्ञात करें।",
  "q1p":"बोर्ड पर: विभवमापी पर सेल खुले परिपथ में {l1} m पर और {R} Ω प्रतिरोध जोड़ने पर {l2} m पर संतुलित होता है। आंतरिक प्रतिरोध ज्ञात करें।",
  "q2":"{E} V विद्युत वाहक बल और {r} Ω आंतरिक प्रतिरोध वाला सेल {I} A धारा देता है। उसकी टर्मिनल वोल्टता ज्ञात करें।",
  "q3":"1.5 V विद्युत वाहक बल वाला सेल {R} Ω प्रतिरोध से जोड़ने पर {V} V टर्मिनल वोल्टता देता है। उसका आंतरिक प्रतिरोध ज्ञात करें।",
  "q4":"{n} समान सेल, हर एक 1.5 V और आंतरिक प्रतिरोध {r} Ω, पार्श्वक्रम में {R} Ω प्रतिरोध से जुड़े हैं। धारा ज्ञात करें।",
  "s4":"पार्श्वक्रम में: विद्युत वाहक बल E ही रहता है, आंतरिक प्रतिरोध r ÷ n हो जाता है; I = E ÷ (R + r/n)",
  "c.graph":"धारा I के साथ टर्मिनल वोल्टता V","c.split":"विद्युत वाहक बल = V + Ir","c.pot":"विभवमापी का तार, 0.5 V प्रति मीटर","c.off":"तार से बाहर",
  "c.ex.torch":"टॉर्च की पुरानी बैटरी","c.ex.car":"स्टार्टर मोटर और हेडलाइट","c.ex.toy":"खिलौना कार के सेल","c.ex.pot":"विभवमापी"
 },
 te:{
   "sw.c1car":"{E} V బ్యాటరీ ఒకటి","sw.c1":"{E} V ఘటం ఒకటి","sw.cn":"ఒక్కొక్కటి {E} V గల ఘటాలు {n}","sw.ld_torch":"బల్బు","sw.ld_car":"స్టార్టర్ మోటారు","sw.ld_toy":"మోటారు","sw.ld_pot":"నిరోధకం","sw.in_torch":"పాత టార్చిలో ఉన్నవి: {cells} (V, వోల్టులు: నెట్టే బలం). ప్రతి ఘటం లోపల {ri} Ω ఉంది (Ω, ఓమ్‌లు: ప్రవాహాన్ని నెమ్మదిస్తాయి). బల్బు {R} Ω.","sw.in_car":"కారులో ఉన్నది: {cells} (V, వోల్టులు: నెట్టే బలం), లోపల {ri} Ω (Ω, ఓమ్‌లు: ప్రవాహాన్ని నెమ్మదిస్తాయి). స్టార్టర్ మోటారు కేవలం {R} Ω.","sw.in_toy":"బొమ్మ కారు నడిచేది వీటితో: {cells} (V, వోల్టులు: నెట్టే బలం), ఒక్కోదాని లోపల {ri} Ω (Ω, ఓమ్‌లు: ప్రవాహాన్ని నెమ్మదిస్తాయి). దాని మోటారు {R} Ω.","sw.in_pot":"ప్రయోగశాలలో పరీక్షించేది: {cells} (V, వోల్టులు: నెట్టే బలం), లోపల {ri} Ω (Ω, ఓమ్‌లు: ప్రవాహాన్ని నెమ్మదిస్తాయి); ఒక పొడవైన తీగ, {R} Ω నిరోధకం మీద.","sw.emf":"ఘటం యొక్క పూర్తి నెట్టే బలమే దాని <b>విద్యుచ్ఛాలక బలం</b>. కానీ ప్రతి ఘటం <b>లోపల</b> కొంత నిరోధం ఉంటుంది; అది నెట్టే బలంలో కొంత భాగాన్ని ముందే వాడేస్తుంది. తర్వాత మిగిలినది చేరేది: {load}.","sw.add":"వరుసలో ఘటాలు కలుస్తాయి: నెట్టే బలం {n} × {E} {e1} {Et} V, అంతర్గత నిరోధం {n} × {ri} {e2} {rt} Ω.","sw.cur":"ప్రవాహం = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (ఆంపియర్లు: ప్రవాహం).","sw.lost":"లోపల పోయినది = {I} × {rt} {e4} {L} V, కాబట్టి {load} అందుకునేది కేవలం {Et} − {L} {e5} <b>{V} V</b>.","sw.poor":"వాడినదానికంటే లోపల పోయే నెట్టే బలం ఎక్కువ: {load} అందుకునే వాటా తక్కువ.","sw.most":"దాదాపు మొత్తం నెట్టే బలాన్ని అందుకుంటుంది: {load}.","sw.dimTorch":"అందుకే పాత ఘటం వల్ల బల్బు <b>మసకగా</b> వెలుగుతుంది: దాని అంతర్గత నిరోధం పెరిగింది.","sw.dimCar":"ఇంజను తిరుగుతున్నప్పుడు భారీ ప్రవాహం వల్ల లైట్లు <b>మసకబారతాయి</b>.","sw.bal":"తీగ మీద ప్రతి మీటరుకు 0.5 V ఉంది. ఘటం ఒక్కటే ఉంటే సంతులనం {Et} ÷ 0.5 {q1} <b>{l1} m</b> వద్ద; నిరోధకం కలిపితే {V3} ÷ 0.5 {q2} {l2} m వద్ద.","sw.offEnd":"తీగ మీద 4 m కు కేవలం 2 V ఉంది, ఇది {Et} V కంటే తక్కువ, కాబట్టి సంతులన బిందువు తీగ చివర దాటిపోతుంది. ఒకే ఘటం వాడు, లేదా మరింత బలమైన డ్రైవర్ ఘటం వాడు.","sw.safe50":"50 V పైన షాక్ ప్రాణం తీయగలదు: లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే దానితో పని చేయాలి.","sw.safeCar":"కారు బ్యాటరీ వందల ఆంపియర్లను నెట్టగలదు: దాని మీద అడ్డంగా పడిన స్పానర్ కాలిపోయి గాయం చేయగలదు. అది మెకానిక్‌కు వదిలేయి.","sw.tryPot":"ప్రయత్నించు: నిరోధకాన్ని తగ్గించి, ఆకుపచ్చ సంతులన గుర్తు l₂ ఎడమకు జరగడం చూడు.","sw.tryR":"ప్రయత్నించు: అంతర్గత నిరోధాన్ని పెంచి, మీటరు మీది ఆకుపచ్చ V తగ్గడం చూడు.",
  "name":"ఘటాలు: విద్యుచ్ఛాలక బలం, అంతర్గత నిరోధం, పొటెన్షియోమీటర్",
  "fsub":"విద్యుచ్ఛాలక బలం E, అంతర్గత నిరోధం r గల ఘటం లోడ్ R ద్వారా I = E/(R + r) ప్రవాహాన్ని పంపుతుంది; టెర్మినల్ వోల్టేజి V = E − Ir ప్రవాహం పెరిగితే తగ్గుతుంది; శ్రేణిలో n ఘటాలు nE, nr ఇస్తాయి",
  "idea":"ప్రతి నిజమైన ఘటంలో కొంత నిరోధం ఉంటుంది. ప్రవాహం ఉన్నప్పుడు విద్యుచ్ఛాలక బలంలో కొంత భాగం లోపలే ఖర్చవుతుంది (Ir), కాబట్టి టెర్మినళ్ల వద్ద వోల్టేజి దానికంటే తక్కువ. సమతుల్యం వద్ద పొటెన్షియోమీటర్ ప్రవాహం తీసుకోదు, కాబట్టి అది నిజమైన విద్యుచ్ఛాలక బలాన్ని కొలుస్తుంది.",
  "p.E":"ఒక ఘటం విద్యుచ్ఛాలక బలం E","p.r":"ఒక ఘటం అంతర్గత నిరోధం r","p.R":"లోడ్ నిరోధం R","p.n":"శ్రేణిలో ఘటాల సంఖ్య n",
  "ex.torch":"🔦 పాత టార్చి బ్యాటరీ","ex.car":"🚗 కారు స్టార్టర్ దీపాలను మసకబారుస్తుంది","ex.toy":"🧸 శ్రేణిలో ఘటాలతో బొమ్మ కారు","ex.pot":"📏 పాఠశాల పొటెన్షియోమీటర్",
  "v.Et":"మొత్తం విద్యుచ్ఛాలక బలం nE","v.rt":"మొత్తం అంతర్గత నిరోధం nr","v.I":"ప్రవాహం I","v.V":"టెర్మినల్ వోల్టేజి V","v.lost":"లోపల పోయే వోల్టులు Ir","v.P":"లోడ్‌కు సామర్థ్యం","v.eff":"లోడ్‌కు చేరే శక్తి భాగం","v.Isc":"లఘు వలయ ప్రవాహం E/r",
  "v.l1":"ఘటం మాత్రమే ఉన్నప్పుడు సమతుల్య పొడవు l₁","v.l2":"R కలిపినప్పుడు సమతుల్య పొడవు l₂",
  "t1":"{n} ఘటం(లు) తో: nE = {E} V, nr = {r} Ω. I = {E} ÷ ({R} + {r}) = {I} A, కాబట్టి టెర్మినళ్ల వద్ద V = {V} V, లోపల {L} V పోతుంది.",
  "t2":"V = E − Ir: ఎక్కువ ప్రవాహం తీసుకుంటే టెర్మినల్ వోల్టేజి తక్కువ. శక్తిలో {eff}% మాత్రమే లోడ్‌కు చేరుతుంది; లఘు వలయం అయితే {Isc} A ప్రవహించి ఘటం వేడెక్కుతుంది.",
  "t3":"అడగండి: కొత్త ఘటంపై వోల్ట్‌మీటర్ దాదాపు పూర్తి విద్యుచ్ఛాలక బలాన్ని ఎందుకు చూపుతుంది, బల్బు వెలిగిస్తే తక్కువ ఎందుకు? అవే ఘటాలు సమాంతరంగా ఎక్కువ ప్రవాహం ఇస్తాయా, తక్కువా? (ఇక్కడ: {Ip} A.)",
  "t4.torch":"పాత ఘటం అంతర్గత నిరోధం పెరుగుతుంది (ఇక్కడ మొత్తం {r} Ω), కాబట్టి బల్బుకు {V} V మాత్రమే అంది మసకగా వెలుగుతుంది. కొత్త ఘటానికి r ≈ 0.1 Ω, V దాదాపు పూర్తిగా ఉంటుంది.",
  "t4.car":"స్టార్టర్ మోటార్ సుమారు {I} A తీసుకుంటుంది, కాబట్టి లోపలి 0.02 Ω కూడా {L} V తగ్గిస్తుంది: ఇంజిన్ తిప్పేటప్పుడు హెడ్‌లైట్లు మసకబారతాయి. చలిలో r పెరిగి బ్యాటరీ కారును ప్రారంభించలేకపోవచ్చు.",
  "t4.toy":"శ్రేణిలో {n} ఘటాలు {E} V ఇస్తాయి, కానీ వాటి అంతర్గత నిరోధాలు కూడా కలిసి {r} Ω అవుతాయి. ఒక బలహీన ఘటం మొత్తం బొమ్మను నెమ్మదిస్తుంది.",
  "t4.pot":"సమతుల్యం వద్ద ఘటం నుండి ప్రవాహం ఉండదు, కాబట్టి l₁ = {l1} m విద్యుచ్ఛాలక బలాన్ని కొలుస్తుంది. R కలిపితే సమతుల్యం l₂ = {l2} m కు జరుగుతుంది. అప్పుడు r = R(l₁ − l₂)/l₂.",
  "t4.potoff":"మొత్తం విద్యుచ్ఛాలక బలం {E} V, 4 m తీగపై ఉన్న 2 V కంటే ఎక్కువ, కాబట్టి సమతుల్య బిందువు లేదు. ఒకే ఘటం వాడండి లేదా బలమైన చోదక ఘటం వాడండి.",
  "q1":"బోర్డుపై: శ్రేణిలో {n} ఘటం(లు), ఒక్కొక్కటి విద్యుచ్ఛాలక బలం {E} V, అంతర్గత నిరోధం {r} Ω, {R} Ω లోడ్‌ను నడుపుతాయి. ప్రవాహం, టెర్మినల్ వోల్టేజి, లోపల పోయే వోల్టులు కనుగొనండి.",
  "q1p":"బోర్డుపై: పొటెన్షియోమీటర్‌పై ఘటం తెరచిన వలయంలో {l1} m వద్ద, {R} Ω నిరోధం కలిపినప్పుడు {l2} m వద్ద సమతుల్యమవుతుంది. అంతర్గత నిరోధం కనుగొనండి.",
  "q2":"విద్యుచ్ఛాలక బలం {E} V, అంతర్గత నిరోధం {r} Ω గల ఘటం {I} A ప్రవాహం ఇస్తుంది. దాని టెర్మినల్ వోల్టేజి కనుగొనండి.",
  "q3":"1.5 V విద్యుచ్ఛాలక బలం గల ఘటం {R} Ω నిరోధానికి కలిపినప్పుడు టెర్మినల్ వోల్టేజి {V} V. దాని అంతర్గత నిరోధం కనుగొనండి.",
  "q4":"{n} సర్వసమాన ఘటాలు, ఒక్కొక్కటి 1.5 V, అంతర్గత నిరోధం {r} Ω, సమాంతరంగా {R} Ω నిరోధానికి కలిపారు. ప్రవాహం కనుగొనండి.",
  "s4":"సమాంతరంగా: విద్యుచ్ఛాలక బలం E గానే ఉంటుంది, అంతర్గత నిరోధం r ÷ n అవుతుంది; I = E ÷ (R + r/n)",
  "c.graph":"ప్రవాహం I తో టెర్మినల్ వోల్టేజి V","c.split":"విద్యుచ్ఛాలక బలం = V + Ir","c.pot":"పొటెన్షియోమీటర్ తీగ, మీటరుకు 0.5 V","c.off":"తీగ దాటి",
  "c.ex.torch":"పాత టార్చి బ్యాటరీ","c.ex.car":"స్టార్టర్ మోటార్, హెడ్‌లైట్లు","c.ex.toy":"బొమ్మ కారు ఘటాలు","c.ex.pot":"పొటెన్షియోమీటర్"
 },
 ta:{
   "sw.c1car":"{E} V மின்கலத்தொகுப்பு ஒன்று","sw.c1":"{E} V மின்கலம் ஒன்று","sw.cn":"ஒவ்வொன்றும் {E} V கொண்ட மின்கலங்கள் {n}","sw.ld_torch":"விளக்கு","sw.ld_car":"தொடக்க மோட்டார்","sw.ld_toy":"மோட்டார்","sw.ld_pot":"மின்தடையி","sw.in_torch":"பழைய டார்ச்சில் உள்ளவை: {cells} (V, வோல்ட்: தள்ளும் வலு). ஒவ்வொரு மின்கலத்தின் உள்ளேயும் {ri} Ω உள்ளது (Ω, ஓம்: ஓட்டத்தை மெதுவாக்கும்). விளக்கு {R} Ω.","sw.in_car":"காரில் உள்ளது: {cells} (V, வோல்ட்: தள்ளும் வலு), உள்ளே {ri} Ω (Ω, ஓம்: ஓட்டத்தை மெதுவாக்கும்). தொடக்க மோட்டார் வெறும் {R} Ω.","sw.in_toy":"பொம்மைக் கார் ஓடுவது இவற்றால்: {cells} (V, வோல்ட்: தள்ளும் வலு), ஒவ்வொன்றின் உள்ளேயும் {ri} Ω (Ω, ஓம்: ஓட்டத்தை மெதுவாக்கும்). அதன் மோட்டார் {R} Ω.","sw.in_pot":"ஆய்வகத்தில் சோதிக்கப்படுவது: {cells} (V, வோல்ட்: தள்ளும் வலு), உள்ளே {ri} Ω (Ω, ஓம்: ஓட்டத்தை மெதுவாக்கும்); ஒரு நீண்ட கம்பி, {R} Ω மின்தடையி மீது.","sw.emf":"மின்கலத்தின் முழுத் தள்ளும் வலுவே அதன் <b>மின்னியக்கு விசை</b>. ஆனால் ஒவ்வொரு மின்கலத்தின் <b>உள்ளேயும்</b> சிறிது மின்தடை உண்டு; அது தள்ளும் வலுவில் ஒரு பகுதியை முன்பே செலவழிக்கிறது. பிறகு மீதி சென்றடைவது: {load}.","sw.add":"வரிசையில் மின்கலங்கள் கூடுகின்றன: தள்ளும் வலு {n} × {E} {e1} {Et} V, அக மின்தடை {n} × {ri} {e2} {rt} Ω.","sw.cur":"மின்னோட்டம் = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (ஆம்பியர்: ஓட்டம்).","sw.lost":"உள்ளே இழந்தது = {I} × {rt} {e4} {L} V, எனவே {load} பெறுவது வெறும் {Et} − {L} {e5} <b>{V} V</b>.","sw.poor":"பயன்படுவதைவிட உள்ளே இழக்கும் தள்ளும் வலு அதிகம்: {load} பெறும் பங்கு குறைவு.","sw.most":"கிட்டத்தட்ட முழுத் தள்ளும் வலுவையும் பெறுவது: {load}.","sw.dimTorch":"அதனால்தான் பழைய மின்கலம் விளக்கை <b>மங்கலாக</b> ஒளிரச் செய்கிறது: அதன் அக மின்தடை கூடிவிட்டது.","sw.dimCar":"இன்ஜின் சுழலும்போது பெரும் மின்னோட்டத்தால் விளக்குகள் <b>மங்குகின்றன</b>.","sw.bal":"கம்பியின் ஒவ்வொரு மீட்டரிலும் 0.5 V உள்ளது. மின்கலம் மட்டும் இருந்தால் சமநிலை {Et} ÷ 0.5 {q1} <b>{l1} m</b> இல்; மின்தடையியைச் சேர்த்தால் {V3} ÷ 0.5 {q2} {l2} m இல்.","sw.offEnd":"கம்பியில் 4 m-க்கு வெறும் 2 V தான் உள்ளது, இது {Et} V-ஐவிடக் குறைவு, எனவே சமநிலைப் புள்ளி கம்பியின் முனையைத் தாண்டிவிடுகிறது. ஒரே மின்கலம் அல்லது வலிமையான இயக்கு மின்கலம் பயன்படுத்து.","sw.safe50":"50 V-க்கு மேல் மின்னதிர்ச்சி உயிரைப் பறிக்கலாம்: உரிமம் பெற்ற மின்பணியாளர் மட்டுமே அதைக் கையாள வேண்டும்.","sw.safeCar":"கார் மின்கலத்தொகுப்பு நூற்றுக்கணக்கான ஆம்பியர்களைத் தள்ளும்: அதன் குறுக்கே விழும் ஸ்பானர் சுட்டுக் காயப்படுத்தலாம். அதை மெக்கானிக்கிடம் விடு.","sw.tryPot":"முயன்று பார்: மின்தடையியைக் குறைத்து, பச்சைச் சமநிலைக் குறி l₂ இடப்பக்கம் நகர்வதைப் பார்.","sw.tryR":"முயன்று பார்: அக மின்தடையைக் கூட்டி, மீட்டரில் பச்சை V குறைவதைப் பார்.",
  "name":"மின்கலங்கள்: மின்னியக்கு விசை, அக மின்தடை, மின்னழுத்தமானி",
  "fsub":"மின்னியக்கு விசை E, அக மின்தடை r உள்ள மின்கலம் சுமை R வழியே I = E/(R + r) மின்னோட்டத்தை அனுப்புகிறது; முனை மின்னழுத்தம் V = E − Ir மின்னோட்டம் கூடினால் குறையும்; தொடராக n மின்கலங்கள் nE, nr தரும்",
  "idea":"ஒவ்வொரு உண்மையான மின்கலத்திலும் சிறிது மின்தடை உள்ளே உண்டு. மின்னோட்டம் பாயும்போது மின்னியக்கு விசையின் ஒரு பகுதி உள்ளேயே செலவாகிறது (Ir), எனவே முனைகளில் மின்னழுத்தம் குறைவு. சமநிலையில் மின்னழுத்தமானி மின்னோட்டம் எடுப்பதில்லை, எனவே அது உண்மையான மின்னியக்கு விசையை அளக்கிறது.",
  "p.E":"ஒரு மின்கலத்தின் மின்னியக்கு விசை E","p.r":"ஒரு மின்கலத்தின் அக மின்தடை r","p.R":"சுமை மின்தடை R","p.n":"தொடரில் மின்கலங்களின் எண்ணிக்கை n",
  "ex.torch":"🔦 பழைய டார்ச் மின்கலம்","ex.car":"🚗 கார் தொடக்கி விளக்குகளை மங்கச் செய்கிறது","ex.toy":"🧸 தொடர் மின்கலங்களுடன் பொம்மைக் கார்","ex.pot":"📏 பள்ளி மின்னழுத்தமானி",
  "v.Et":"மொத்த மின்னியக்கு விசை nE","v.rt":"மொத்த அக மின்தடை nr","v.I":"மின்னோட்டம் I","v.V":"முனை மின்னழுத்தம் V","v.lost":"உள்ளே இழக்கும் வோல்ட் Ir","v.P":"சுமைக்கான திறன்","v.eff":"சுமையை அடையும் ஆற்றல் பங்கு","v.Isc":"குறுக்குச் சுற்று மின்னோட்டம் E/r",
  "v.l1":"மின்கலம் மட்டும் இருக்கும்போது சமநிலை நீளம் l₁","v.l2":"R இணைத்தபோது சமநிலை நீளம் l₂",
  "t1":"{n} மின்கலம்(கள்) உடன்: nE = {E} V, nr = {r} Ω. I = {E} ÷ ({R} + {r}) = {I} A, எனவே முனைகளில் V = {V} V, உள்ளே {L} V இழக்கப்படுகிறது.",
  "t2":"V = E − Ir: அதிக மின்னோட்டம் எடுத்தால் முனை மின்னழுத்தம் குறையும். ஆற்றலில் {eff}% மட்டுமே சுமையை அடைகிறது; குறுக்குச் சுற்றானால் {Isc} A பாய்ந்து மின்கலம் சூடாகும்.",
  "t3":"கேளுங்கள்: புதிய மின்கலத்தின் மீது வோல்ட்மீட்டர் ஏறக்குறைய முழு மின்னியக்கு விசையைக் காட்டுவது ஏன், பல்பை எரிய விட்டால் குறைவது ஏன்? அதே மின்கலங்கள் பக்க இணைப்பில் அதிக மின்னோட்டம் தருமா, குறைவா? (இங்கு: {Ip} A.)",
  "t4.torch":"பழைய மின்கலத்தின் அக மின்தடை அதிகரிக்கும் (இங்கு மொத்தம் {r} Ω), எனவே பல்புக்கு {V} V மட்டுமே கிடைத்து மங்கலாக எரிகிறது. புதிய மின்கலத்தில் r ≈ 0.1 Ω, V ஏறக்குறைய முழுமையாக இருக்கும்.",
  "t4.car":"தொடக்கி மோட்டார் சுமார் {I} A எடுக்கிறது, எனவே உள்ளே உள்ள 0.02 Ω கூட {L} V குறைக்கிறது: இயந்திரம் சுழலும்போது முகப்பு விளக்குகள் மங்குகின்றன. குளிரில் r அதிகரித்து மின்கலம் காரைத் தொடங்க முடியாமல் போகலாம்.",
  "t4.toy":"தொடராக {n} மின்கலங்கள் {E} V தருகின்றன, ஆனால் அவற்றின் அக மின்தடைகளும் கூடி {r} Ω ஆகின்றன. ஒரு பலவீனமான மின்கலம் முழுப் பொம்மையையும் மெதுவாக்கும்.",
  "t4.pot":"சமநிலையில் மின்கலத்திலிருந்து மின்னோட்டம் பாயாது, எனவே l₁ = {l1} m மின்னியக்கு விசையை அளக்கிறது. R இணைத்தால் சமநிலை l₂ = {l2} m க்கு நகரும். அப்போது r = R(l₁ − l₂)/l₂.",
  "t4.potoff":"மொத்த மின்னியக்கு விசை {E} V, 4 m கம்பியின் 2 V ஐ விட அதிகம், எனவே சமநிலைப் புள்ளி இல்லை. ஒரு மின்கலத்தை மட்டும் பயன்படுத்துங்கள் அல்லது வலிய இயக்கு மின்கலத்தைப் பயன்படுத்துங்கள்.",
  "q1":"பலகையில்: தொடராக {n} மின்கலம்(கள்), ஒவ்வொன்றும் மின்னியக்கு விசை {E} V, அக மின்தடை {r} Ω, {R} Ω சுமையை இயக்குகின்றன. மின்னோட்டம், முனை மின்னழுத்தம், உள்ளே இழக்கும் வோல்ட் ஆகியவற்றைக் காண்க.",
  "q1p":"பலகையில்: மின்னழுத்தமானியில் மின்கலம் திறந்த சுற்றில் {l1} m இலும், {R} Ω மின்தடை இணைத்தபோது {l2} m இலும் சமநிலை அடைகிறது. அக மின்தடையைக் காண்க.",
  "q2":"மின்னியக்கு விசை {E} V, அக மின்தடை {r} Ω உள்ள மின்கலம் {I} A மின்னோட்டம் தருகிறது. அதன் முனை மின்னழுத்தத்தைக் காண்க.",
  "q3":"1.5 V மின்னியக்கு விசை உள்ள மின்கலம் {R} Ω மின்தடையுடன் இணைக்கப்படும்போது முனை மின்னழுத்தம் {V} V. அதன் அக மின்தடையைக் காண்க.",
  "q4":"{n} ஒத்த மின்கலங்கள், ஒவ்வொன்றும் 1.5 V, அக மின்தடை {r} Ω, பக்க இணைப்பில் {R} Ω மின்தடையுடன் இணைக்கப்பட்டுள்ளன. மின்னோட்டத்தைக் காண்க.",
  "s4":"பக்க இணைப்பில்: மின்னியக்கு விசை E ஆகவே இருக்கும், அக மின்தடை r ÷ n ஆகும்; I = E ÷ (R + r/n)",
  "c.graph":"மின்னோட்டம் I உடன் முனை மின்னழுத்தம் V","c.split":"மின்னியக்கு விசை = V + Ir","c.pot":"மின்னழுத்தமானிக் கம்பி, மீட்டருக்கு 0.5 V","c.off":"கம்பிக்கு அப்பால்",
  "c.ex.torch":"பழைய டார்ச் மின்கலம்","c.ex.car":"தொடக்கி மோட்டார், முகப்பு விளக்குகள்","c.ex.toy":"பொம்மைக் கார் மின்கலங்கள்","c.ex.pot":"மின்னழுத்தமானி"
 },
 kn:{
   "sw.c1car":"{E} V ಬ್ಯಾಟರಿ ಒಂದು","sw.c1":"{E} V ಕೋಶ ಒಂದು","sw.cn":"ಪ್ರತಿಯೊಂದೂ {E} V ಇರುವ ಕೋಶಗಳು {n}","sw.ld_torch":"ಬಲ್ಬ್","sw.ld_car":"ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರ್","sw.ld_toy":"ಮೋಟಾರ್","sw.ld_pot":"ರೋಧಕ","sw.in_torch":"ಹಳೆಯ ಟಾರ್ಚ್‌ನಲ್ಲಿರುವುದು: {cells} (V, ವೋಲ್ಟ್: ತಳ್ಳುವ ಬಲ). ಪ್ರತಿ ಕೋಶದ ಒಳಗೆ {ri} Ω ಇದೆ (Ω, ಓಮ್: ಹರಿವನ್ನು ನಿಧಾನಿಸುತ್ತದೆ). ಬಲ್ಬ್ {R} Ω.","sw.in_car":"ಕಾರಿನಲ್ಲಿರುವುದು: {cells} (V, ವೋಲ್ಟ್: ತಳ್ಳುವ ಬಲ), ಒಳಗೆ {ri} Ω (Ω, ಓಮ್: ಹರಿವನ್ನು ನಿಧಾನಿಸುತ್ತದೆ). ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರ್ ಕೇವಲ {R} Ω.","sw.in_toy":"ಆಟಿಕೆ ಕಾರು ಓಡುವುದು ಇವುಗಳಿಂದ: {cells} (V, ವೋಲ್ಟ್: ತಳ್ಳುವ ಬಲ), ಪ್ರತಿಯೊಂದರ ಒಳಗೆ {ri} Ω (Ω, ಓಮ್: ಹರಿವನ್ನು ನಿಧಾನಿಸುತ್ತದೆ). ಅದರ ಮೋಟಾರ್ {R} Ω.","sw.in_pot":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಪರೀಕ್ಷಿಸುವುದು: {cells} (V, ವೋಲ್ಟ್: ತಳ್ಳುವ ಬಲ), ಒಳಗೆ {ri} Ω (Ω, ಓಮ್: ಹರಿವನ್ನು ನಿಧಾನಿಸುತ್ತದೆ); ಒಂದು ಉದ್ದ ತಂತಿ ಮತ್ತು {R} Ω ರೋಧಕದ ಮೇಲೆ.","sw.emf":"ಕೋಶದ ಪೂರ್ಣ ತಳ್ಳುವ ಬಲವೇ ಅದರ <b>ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ</b>. ಆದರೆ ಪ್ರತಿ ಕೋಶದ <b>ಒಳಗೆ</b> ಸ್ವಲ್ಪ ರೋಧ ಇರುತ್ತದೆ; ಅದು ತಳ್ಳುವ ಬಲದ ಸ್ವಲ್ಪ ಭಾಗವನ್ನು ಮೊದಲೇ ಬಳಸುತ್ತದೆ. ನಂತರ ಉಳಿದದ್ದು ತಲುಪುವುದು: {load}.","sw.add":"ಸಾಲಿನಲ್ಲಿ ಕೋಶಗಳು ಕೂಡುತ್ತವೆ: ತಳ್ಳುವ ಬಲ {n} × {E} {e1} {Et} V, ಆಂತರಿಕ ರೋಧ {n} × {ri} {e2} {rt} Ω.","sw.cur":"ಪ್ರವಾಹ = {Et} ÷ ({R} + {rt}) {e3} <b>{I} A</b> (ಆಂಪಿಯರ್: ಹರಿವು).","sw.lost":"ಒಳಗೆ ಕಳೆದದ್ದು = {I} × {rt} {e4} {L} V, ಆದ್ದರಿಂದ {load} ಪಡೆಯುವುದು ಕೇವಲ {Et} − {L} {e5} <b>{V} V</b>.","sw.poor":"ಬಳಸಿದ್ದಕ್ಕಿಂತ ಒಳಗೆ ಕಳೆಯುವ ತಳ್ಳುವ ಬಲ ಹೆಚ್ಚು: {load} ಪಡೆಯುವ ಪಾಲು ಕಡಿಮೆ.","sw.most":"ಬಹುತೇಕ ಪೂರ್ಣ ತಳ್ಳುವ ಬಲವನ್ನು ಪಡೆಯುವುದು: {load}.","sw.dimTorch":"ಅದಕ್ಕೇ ಹಳೆಯ ಕೋಶ ಬಲ್ಬನ್ನು <b>ಮಂದವಾಗಿ</b> ಉರಿಸುತ್ತದೆ: ಅದರ ಆಂತರಿಕ ರೋಧ ಹೆಚ್ಚಾಗಿದೆ.","sw.dimCar":"ಎಂಜಿನ್ ತಿರುಗುವಾಗ ಭಾರಿ ಪ್ರವಾಹದಿಂದ ದೀಪಗಳು <b>ಮಂದವಾಗುತ್ತವೆ</b>.","sw.bal":"ತಂತಿಯ ಪ್ರತಿ ಮೀಟರ್‌ನಲ್ಲಿ 0.5 V ಇದೆ. ಕೋಶ ಒಂದೇ ಇದ್ದರೆ ಸಮತೋಲನ {Et} ÷ 0.5 {q1} <b>{l1} m</b> ನಲ್ಲಿ; ರೋಧಕ ಸೇರಿಸಿದರೆ {V3} ÷ 0.5 {q2} {l2} m ನಲ್ಲಿ.","sw.offEnd":"ತಂತಿಯಲ್ಲಿ 4 m ಗೆ ಕೇವಲ 2 V ಇದೆ, ಇದು {Et} V ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಸಮತೋಲನ ಬಿಂದು ತಂತಿಯ ತುದಿಯನ್ನು ದಾಟುತ್ತದೆ. ಒಂದೇ ಕೋಶ ಅಥವಾ ಬಲವಾದ ಚಾಲಕ ಕೋಶ ಬಳಸು.","sw.safe50":"50 V ಗಿಂತ ಹೆಚ್ಚಿನಲ್ಲಿ ಶಾಕ್ ಜೀವ ತೆಗೆಯಬಹುದು: ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್ ಮಾತ್ರ ಅದರೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಬೇಕು.","sw.safeCar":"ಕಾರಿನ ಬ್ಯಾಟರಿ ನೂರಾರು ಆಂಪಿಯರ್ ತಳ್ಳಬಲ್ಲದು: ಅದರ ಮೇಲೆ ಅಡ್ಡ ಬಿದ್ದ ಸ್ಪ್ಯಾನರ್ ಸುಟ್ಟು ಗಾಯ ಮಾಡಬಹುದು. ಅದನ್ನು ಮೆಕ್ಯಾನಿಕ್‌ಗೆ ಬಿಡು.","sw.tryPot":"ಪ್ರಯತ್ನಿಸು: ರೋಧಕವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಹಸಿರು ಸಮತೋಲನ ಗುರುತು l₂ ಎಡಕ್ಕೆ ಸರಿಯುವುದನ್ನು ನೋಡು.","sw.tryR":"ಪ್ರಯತ್ನಿಸು: ಆಂತರಿಕ ರೋಧವನ್ನು ಹೆಚ್ಚಿಸಿ, ಮೀಟರ್‌ನ ಹಸಿರು V ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಕೋಶಗಳು: ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ, ಆಂತರಿಕ ರೋಧ, ವಿಭವಮಾಪಕ",
  "fsub":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E, ಆಂತರಿಕ ರೋಧ r ಇರುವ ಕೋಶ ಹೊರೆ R ಮೂಲಕ I = E/(R + r) ಪ್ರವಾಹ ಕಳುಹಿಸುತ್ತದೆ; ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ V = E − Ir ಪ್ರವಾಹ ಹೆಚ್ಚಾದಂತೆ ಇಳಿಯುತ್ತದೆ; ಸರಣಿಯಲ್ಲಿ n ಕೋಶಗಳು nE, nr ನೀಡುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ನಿಜವಾದ ಕೋಶದೊಳಗೂ ಸ್ವಲ್ಪ ರೋಧವಿದೆ. ಪ್ರವಾಹ ಹರಿಯುವಾಗ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲದ ಒಂದು ಭಾಗ ಒಳಗೇ ವ್ಯಯವಾಗುತ್ತದೆ (Ir), ಆದ್ದರಿಂದ ಟರ್ಮಿನಲ್‌ಗಳಲ್ಲಿ ವೋಲ್ಟೇಜ್ ಕಡಿಮೆ. ಸಮತೋಲನದಲ್ಲಿ ವಿಭವಮಾಪಕ ಪ್ರವಾಹ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ನಿಜವಾದ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲವನ್ನು ಅಳೆಯುತ್ತದೆ.",
  "p.E":"ಒಂದು ಕೋಶದ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E","p.r":"ಒಂದು ಕೋಶದ ಆಂತರಿಕ ರೋಧ r","p.R":"ಹೊರೆ ರೋಧ R","p.n":"ಸರಣಿಯಲ್ಲಿ ಕೋಶಗಳ ಸಂಖ್ಯೆ n",
  "ex.torch":"🔦 ಹಳೆಯ ಟಾರ್ಚ್ ಬ್ಯಾಟರಿ","ex.car":"🚗 ಕಾರಿನ ಸ್ಟಾರ್ಟರ್ ದೀಪಗಳನ್ನು ಮಂದಗೊಳಿಸುತ್ತದೆ","ex.toy":"🧸 ಸರಣಿ ಕೋಶಗಳ ಆಟಿಕೆ ಕಾರು","ex.pot":"📏 ಶಾಲೆಯ ವಿಭವಮಾಪಕ",
  "v.Et":"ಒಟ್ಟು ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ nE","v.rt":"ಒಟ್ಟು ಆಂತರಿಕ ರೋಧ nr","v.I":"ಪ್ರವಾಹ I","v.V":"ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ V","v.lost":"ಒಳಗೆ ಕಳೆದುಹೋದ ವೋಲ್ಟ್ Ir","v.P":"ಹೊರೆಗೆ ಸಾಮರ್ಥ್ಯ","v.eff":"ಹೊರೆಗೆ ತಲುಪುವ ಶಕ್ತಿಯ ಪಾಲು","v.Isc":"ಕಿರು ಮಂಡಲ ಪ್ರವಾಹ E/r",
  "v.l1":"ಕೋಶ ಮಾತ್ರ ಇರುವಾಗ ಸಮತೋಲನ ಉದ್ದ l₁","v.l2":"R ಜೋಡಿಸಿದಾಗ ಸಮತೋಲನ ಉದ್ದ l₂",
  "t1":"{n} ಕೋಶ(ಗಳು) ಜೊತೆ: nE = {E} V, nr = {r} Ω. I = {E} ÷ ({R} + {r}) = {I} A, ಆದ್ದರಿಂದ ಟರ್ಮಿನಲ್‌ಗಳಲ್ಲಿ V = {V} V, ಒಳಗೆ {L} V ಕಳೆದುಹೋಗುತ್ತದೆ.",
  "t2":"V = E − Ir: ಹೆಚ್ಚು ಪ್ರವಾಹ ತೆಗೆದುಕೊಂಡಷ್ಟೂ ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ ಕಡಿಮೆ. ಶಕ್ತಿಯ {eff}% ಮಾತ್ರ ಹೊರೆಗೆ ತಲುಪುತ್ತದೆ; ಕಿರು ಮಂಡಲವಾದರೆ {Isc} A ಹರಿದು ಕೋಶ ಬಿಸಿಯಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಹೊಸ ಕೋಶದ ಮೇಲೆ ವೋಲ್ಟ್‌ಮೀಟರ್ ಬಹುತೇಕ ಪೂರ್ಣ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ತೋರಿಸುವುದು ಏಕೆ, ಬಲ್ಬ್ ಹಚ್ಚಿದಾಗ ಕಡಿಮೆ ಏಕೆ? ಅದೇ ಕೋಶಗಳು ಸಮಾಂತರವಾಗಿ ಹೆಚ್ಚು ಪ್ರವಾಹ ನೀಡುತ್ತವೆಯೇ, ಕಡಿಮೆಯೇ? (ಇಲ್ಲಿ: {Ip} A.)",
  "t4.torch":"ಹಳೆಯ ಕೋಶದ ಆಂತರಿಕ ರೋಧ ಹೆಚ್ಚುತ್ತದೆ (ಇಲ್ಲಿ ಒಟ್ಟು {r} Ω), ಆದ್ದರಿಂದ ಬಲ್ಬ್‌ಗೆ {V} V ಮಾತ್ರ ಸಿಕ್ಕು ಮಂದವಾಗಿ ಉರಿಯುತ್ತದೆ. ಹೊಸ ಕೋಶದಲ್ಲಿ r ≈ 0.1 Ω, V ಬಹುತೇಕ ಪೂರ್ಣವಾಗಿರುತ್ತದೆ.",
  "t4.car":"ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರ್ ಸುಮಾರು {I} A ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಳಗಿನ 0.02 Ω ಕೂಡ {L} V ಇಳಿಸುತ್ತದೆ: ಎಂಜಿನ್ ತಿರುಗಿಸುವಾಗ ಹೆಡ್‌ಲೈಟ್‌ಗಳು ಮಂದವಾಗುತ್ತವೆ. ಚಳಿಯಲ್ಲಿ r ಹೆಚ್ಚಿ ಬ್ಯಾಟರಿ ಕಾರನ್ನು ಚಾಲೂ ಮಾಡಲಾಗದಿರಬಹುದು.",
  "t4.toy":"ಸರಣಿಯಲ್ಲಿ {n} ಕೋಶಗಳು {E} V ನೀಡುತ್ತವೆ, ಆದರೆ ಅವುಗಳ ಆಂತರಿಕ ರೋಧಗಳೂ ಕೂಡಿ {r} Ω ಆಗುತ್ತವೆ. ಒಂದು ದುರ್ಬಲ ಕೋಶ ಇಡೀ ಆಟಿಕೆಯನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ.",
  "t4.pot":"ಸಮತೋಲನದಲ್ಲಿ ಕೋಶದಿಂದ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ l₁ = {l1} m ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲವನ್ನು ಅಳೆಯುತ್ತದೆ. R ಜೋಡಿಸಿದರೆ ಸಮತೋಲನ l₂ = {l2} m ಗೆ ಸರಿಯುತ್ತದೆ. ಆಗ r = R(l₁ − l₂)/l₂.",
  "t4.potoff":"ಒಟ್ಟು ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ {E} V, 4 m ತಂತಿಯ 2 V ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಸಮತೋಲನ ಬಿಂದು ಇಲ್ಲ. ಒಂದೇ ಕೋಶ ಬಳಸಿ ಅಥವಾ ಬಲವಾದ ಚಾಲಕ ಕೋಶ ಬಳಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸರಣಿಯಲ್ಲಿ {n} ಕೋಶ(ಗಳು), ಪ್ರತಿಯೊಂದರ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ {E} V, ಆಂತರಿಕ ರೋಧ {r} Ω, {R} Ω ಹೊರೆಯನ್ನು ನಡೆಸುತ್ತವೆ. ಪ್ರವಾಹ, ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್, ಒಳಗೆ ಕಳೆದುಹೋದ ವೋಲ್ಟ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1p":"ಫಲಕದಲ್ಲಿ: ವಿಭವಮಾಪಕದಲ್ಲಿ ಕೋಶ ತೆರೆದ ಮಂಡಲದಲ್ಲಿ {l1} m ನಲ್ಲಿ, {R} Ω ರೋಧ ಜೋಡಿಸಿದಾಗ {l2} m ನಲ್ಲಿ ಸಮತೋಲನಗೊಳ್ಳುತ್ತದೆ. ಆಂತರಿಕ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ {E} V, ಆಂತರಿಕ ರೋಧ {r} Ω ಇರುವ ಕೋಶ {I} A ಪ್ರವಾಹ ನೀಡುತ್ತದೆ. ಅದರ ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"1.5 V ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲದ ಕೋಶವನ್ನು {R} Ω ರೋಧಕ್ಕೆ ಜೋಡಿಸಿದಾಗ ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ {V} V. ಅದರ ಆಂತರಿಕ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{n} ಸಮಾನ ಕೋಶಗಳು, ಪ್ರತಿಯೊಂದೂ 1.5 V, ಆಂತರಿಕ ರೋಧ {r} Ω, ಸಮಾಂತರವಾಗಿ {R} Ω ರೋಧಕ್ಕೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ಸಮಾಂತರದಲ್ಲಿ: ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E ಆಗಿಯೇ ಇರುತ್ತದೆ, ಆಂತರಿಕ ರೋಧ r ÷ n ಆಗುತ್ತದೆ; I = E ÷ (R + r/n)",
  "c.graph":"ಪ್ರವಾಹ I ಜೊತೆ ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್ V","c.split":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ = V + Ir","c.pot":"ವಿಭವಮಾಪಕ ತಂತಿ, ಮೀಟರ್‌ಗೆ 0.5 V","c.off":"ತಂತಿಯಾಚೆ",
  "c.ex.torch":"ಹಳೆಯ ಟಾರ್ಚ್ ಬ್ಯಾಟರಿ","c.ex.car":"ಸ್ಟಾರ್ಟರ್ ಮೋಟಾರ್, ಹೆಡ್‌ಲೈಟ್‌ಗಳು","c.ex.toy":"ಆಟಿಕೆ ಕಾರಿನ ಕೋಶಗಳು","c.ex.pot":"ವಿಭವಮಾಪಕ"
 }
},
kw:{
  en:{law:["internal resistance","terminal voltage","lost volts","potentiometer","emf of a cell","cells in series"],
    ex:{torch:["old torch","old battery","old cell","dim torch"],car:["starter motor","starter","dims the headlights","cranking"],toy:["toy car","remote control car","battery pack"],pot:["potentiometer","balance length","balancing length","jockey"]},
    param:{E:["emf"],R:["load"]},
    eb:["internal resistance","terminal voltage","lost volts","potentiometer"],
    int:["internal","r ="]},
  es:{law:["resistencia interna","tensión en bornes","potenciómetro","fem de una pila"],
    ex:{torch:["pila vieja","linterna vieja"],car:["motor de arranque","arranque","faros"],toy:["coche de juguete","carrito de juguete"],pot:["potenciómetro","longitud de equilibrio"]},
    param:{E:["fem"],R:["carga"]},
    eb:["resistencia interna","tensión en bornes","potenciómetro"],
    int:["interna"]},
  hi:{law:["आंतरिक प्रतिरोध","आन्तरिक प्रतिरोध","टर्मिनल वोल्टता","विभवमापी"],
    ex:{torch:["पुराना सेल","पुरानी बैटरी","टॉर्च का पुराना"],car:["स्टार्टर","हेडलाइट"],toy:["खिलौना कार"],pot:["विभवमापी","संतुलन लंबाई"]},
    param:{E:["विद्युत वाहक बल"],R:["लोड"]},
    eb:["आंतरिक प्रतिरोध","आन्तरिक प्रतिरोध","टर्मिनल वोल्टता","विभवमापी"],
    int:["आंतरिक","आन्तरिक"]},
  te:{law:["అంతర్గత నిరోధ","టెర్మినల్ వోల్టేజ","పొటెన్షియోమీటర్"],
    ex:{torch:["పాత టార్చి","పాత ఘట","పాత బ్యాటరీ"],car:["స్టార్టర్","హెడ్‌లైట్"],toy:["బొమ్మ కారు"],pot:["పొటెన్షియోమీటర్","సమతుల్య పొడవు"]},
    param:{E:["విద్యుచ్ఛాలక బలం"],R:["లోడ్"]},
    eb:["అంతర్గత నిరోధ","టెర్మినల్ వోల్టేజ","పొటెన్షియోమీటర్"],
    int:["అంతర్గత"]},
  ta:{law:["அக மின்தடை","முனை மின்னழுத்த","மின்னழுத்தமானி","பொட்டென்ஷியோமீட்டர்"],
    ex:{torch:["பழைய டார்ச்","பழைய மின்கல"],car:["தொடக்கி","முகப்பு விளக்கு"],toy:["பொம்மைக் கார்"],pot:["மின்னழுத்தமானி","பொட்டென்ஷியோமீட்டர்","சமநிலை நீள"]},
    param:{E:["மின்னியக்கு விசை"],R:["சுமை"]},
    eb:["அக மின்தடை","முனை மின்னழுத்த","மின்னழுத்தமானி","பொட்டென்ஷியோமீட்டர்"],
    int:["அக மின்தடை"]},
  kn:{law:["ಆಂತರಿಕ ರೋಧ","ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್","ವಿಭವಮಾಪಕ"],
    ex:{torch:["ಹಳೆಯ ಟಾರ್ಚ್","ಹಳೆಯ ಬ್ಯಾಟರಿ"],car:["ಸ್ಟಾರ್ಟರ್","ಹೆಡ್‌ಲೈಟ್"],toy:["ಆಟಿಕೆ ಕಾರು"],pot:["ವಿಭವಮಾಪಕ","ಸಮತೋಲನ ಉದ್ದ"]},
    param:{E:["ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ"],R:["ಹೊರೆ"]},
    eb:["ಆಂತರಿಕ ರೋಧ","ಟರ್ಮಿನಲ್ ವೋಲ್ಟೇಜ್","ವಿಭವಮಾಪಕ"],
    int:["ಆಂತರಿಕ"]}
}
});
})(window.TB);
