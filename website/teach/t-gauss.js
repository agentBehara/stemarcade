// Electric Flux & Gauss's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='gauss', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const K=8.99e9, E0=8.85e-12, RS=0.1, RC=1.5;   // sphere radius 0.1 m, car (hollow conductor) about 1.5 m
const IDS=['sphere','wire','sheet','cage'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'sphere';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
// field (V/m, signed: + = outward) at distance r for each shape, charge Q in coulombs (per metre for the wire, per m² for the sheet)
const field=(id,Q,r)=>id==='wire'?2*K*Q/r:id==='sheet'?Q/(2*E0):id==='cage'?(r<RC?0:K*Q/(r*r)):(r<RS?0:K*Q/(r*r));
const encl=(id,Q,r)=>(id==='sphere'&&r<RS)||(id==='cage'&&r<RC)?0:Q;
const Q_RE=/([+−-]?\d+(?:\.\d+)?)\s*(nc|µc|μc|uc|mc|c|nano ?coulombs?|micro ?coulombs?|coulombs?|culombios?|कूलॉम|కూలుంబ్|கூலூம்|ಕೂಲಮ್)(?![a-z])/;
const D_RE=/(\d+(?:\.\d+)?)\s*(cm|mm|सेमी|से\.मी|సెం\.మీ|సెంటీమీ|செ\.மீ|சென்டிமீ|ಸೆಂ\.ಮೀ|ಸೆಂಟಿಮೀ)(?![a-z])/;
TB.topic({
id:ID, subj:'phy', ord:13.5, short:"Φ = q/ε₀",
hint:[],
route:[{re:'gauss\'?s? (law|theorem)|gaussian (surface|sphere|cylinder|pillbox)|electric flux|enclosed charge|charge enclosed|pillbox|charged (long )?wire|line charge|linear charge density|surface charge density|charged (plane )?sheet|sheet of charge|infinite (plane|sheet)|faraday cage|hollow conductor|inside a (hollow |metal )?conductor|car in (a )?(lightning|thunderstorm)|ley de gauss|superficie gaussiana|flujo el[eé]ctrico|carga encerrada|jaula de faraday|l[aá]mina cargada|hilo cargado|conductor hueco', kw:'gb', s:40}],   // Gauss words beat Electric Field & Potential (field) and Coulomb (µC)
formula:'Φ = ∮E·dA = qᵢₙ ÷ ε₀',
params:{ q:{l:'p.q',u:'µC',min:-100,max:100,step:0.01}, r:{l:'p.r',u:'m',min:0.01,max:10,step:0.01,kind:'length'} },
examples:[
  {id:'sphere',set:{q:0.5,r:0.3}},
  {id:'wire',set:{q:2,r:0.5}},
  {id:'sheet',set:{q:1,r:0.2}},
  {id:'cage',set:{q:80,r:0.8}}
],
calc(p){ const Q=(+p.q||0)*1e-6, r=Math.max(+p.r||0.01,0.01), o={Q,r};
  IDS.forEach(id=>{ o['E_'+id]=field(id,Q,r); o['F_'+id]=encl(id,Q,r)/E0; }); return o; },
vals(p,r,ex){ const id=idOf(ex), E=r['E_'+id], u=id==='wire'?' µC/m':id==='sheet'?' µC/m²':' µC';
  return [[tx('v.q.'+id),fmt(p.q)+u],[tx('v.enc'),sci(encl(id,r.Q,r.r)*1e6)+(id==='wire'?' µC (1 m)':id==='sheet'?' µC (1 m²)':' µC')],[tx('v.flux'),sci(r['F_'+id])+' N·m²/C'],
    [tx('v.E'),sci(Math.abs(E))+' V/m'],[tx('v.dir'),tx(E>0?'c.out':E<0?'c.in':'c.none')],[tx('v.F'),sci(Math.abs(E)*1e-9)+' N']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', E=r['E_'+id], aE=Math.abs(E), q=fmt(Math.abs(p.q)), R=fmt(p.r), S=(k,v)=>tx('sw.'+k,v), sg=S(p.q<0?'neg':'pos');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const pl=x=>fmt(x>=1e5?+x.toPrecision(3):x), Es=pl(aE), vm=S('vm');
  out.push(S('in_'+id,{q,sg,R}));
  out.push(S('bubble'));
  if(p.q===0) out.push(S('none'));
  else if((id==='sphere'&&r.r<RS)||(id==='cage'&&r.r<RC)) out.push(S(id==='cage'?'inCage':'inBall',{R}));
  else if(id==='wire') out.push(S('wire',{q,R,e:eq(17980*pr(q)/pr(R),Es),E:Es,vm}));
  else if(id==='sheet') out.push(S('sheet',{q,e:eq(56497*pr(q),Es),E:Es,vm}));
  else out.push(S('point',{q,R,e:eq(8990*pr(q)/pr(R)/pr(R),Es),E:Es,vm}));
  if(aE>3e6) out.push(S('spark'));
  else if(aE>0) out.push(S(E>0?'outw':'inw',{sg}));
  if(id==='cage') out.push(S('storm'));
  out.push(S(id==='sheet'?'trySheet':'tryD'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), E=r['E_'+id], a={q:fmt(p.q),r:fmt(p.r),E:sci(Math.abs(E)),F:sci(r['F_'+id])};
  const k=(id==='sphere'||id==='cage')?(E===0?'t1.in':'t1.pt'):'t1.'+id;
  return [tx(k,a),tx('t2',a),tx('t3'),tx('t4.'+id,a)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, E=r['E_'+id], sg=Math.sign(r.Q), tt=done?0.5:t, cx=270, cy=300;
  sky(c,W,H);
  const sc=v=>30+60*(Math.log10(clamp(v,0.01,10))+2), rp=sc(r.r);   // radius on screen (log scale)
  if(id==='cage'){ c.fillStyle='#37474f'; c.fillRect(0,470,560,70); }
  // the charged object
  if(id==='sphere'){ const R=sc(RS); const g=c.createRadialGradient(cx-R/3,cy-R/3,4,cx,cy,R); g.addColorStop(0,'#eceff1'); g.addColorStop(1,'#78909c'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
    c.save(); c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=sg<0?'#1e88e5':'#e53935'; for(let k=0;k<10;k++){ const a=k*Math.PI/5; c.fillText(sg<0?'−':'+',cx+(R-9)*Math.cos(a),cy+(R-9)*Math.sin(a)); } c.restore(); }
  if(id==='wire'){ c.fillStyle='#8d6e63'; c.fillRect(cx-4,70,8,450); c.save(); c.font='800 14px '+CF; c.textAlign='center'; c.fillStyle=sg<0?'#1e88e5':'#e53935'; for(let y=95;y<520;y+=38) c.fillText(sg<0?'−':'+',cx-12,y); c.restore(); }
  if(id==='sheet'){ c.fillStyle='rgba(176,190,197,0.9)'; c.fillRect(cx-7,80,14,440); c.save(); c.font='800 14px '+CF; c.textAlign='center'; c.fillStyle=sg<0?'#1e88e5':'#e53935'; for(let y=100;y<520;y+=34) c.fillText(sg<0?'−':'+',cx,y); c.restore(); }
  if(id==='cage'){ const R=sc(RC); c.fillStyle='#c62828'; c.beginPath(); c.moveTo(cx-R,cy+50); c.lineTo(cx-R,cy-5); c.lineTo(cx-R*0.55,cy-10); c.lineTo(cx-R*0.35,cy-70); c.lineTo(cx+R*0.4,cy-70); c.lineTo(cx+R*0.6,cy-10); c.lineTo(cx+R,cy-5); c.lineTo(cx+R,cy+50); c.closePath(); c.fill();
    c.fillStyle='rgba(144,202,249,0.8)'; c.fillRect(cx-R*0.3,cy-62,R*0.62,46); c.fillStyle='#212121'; c.beginPath(); c.arc(cx-R*0.6,cy+52,22,0,7); c.arc(cx+R*0.6,cy+52,22,0,7); c.fill();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(cx,cy-38,9,0,7); c.fill();
    if(!done&&Math.floor(t*1.5)%3===0||done){ c.strokeStyle='#fff176'; c.lineWidth=4; c.beginPath(); c.moveTo(cx+30,60); c.lineTo(cx+10,110); c.lineTo(cx+34,118); c.lineTo(cx+6,cy-74); c.stroke(); } }
  // field lines with moving dots (outside the conductor only)
  c.strokeStyle=THEME.path; c.lineWidth=2;
  if(id==='sphere'||id==='cage'){ const R0=id==='sphere'?sc(RS):sc(RC)+6; for(let k=0;k<12;k++){ const a=k*Math.PI/6+0.13, a1=R0+4, a2=250; c.beginPath(); c.moveTo(cx+a1*Math.cos(a),cy+a1*Math.sin(a)); c.lineTo(cx+a2*Math.cos(a),cy+a2*Math.sin(a)); c.stroke();
      if(sg){ const f=(tt*0.3+k*0.17)%1, d=sg>0?a1+f*(a2-a1):a2-f*(a2-a1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx+d*Math.cos(a),cy+d*Math.sin(a),3.5,0,7); c.fill(); } } }
  else { for(let k=0;k<7;k++){ const y=110+k*62; [-1,1].forEach(s=>{ const x1=cx+s*10, x2=cx+s*250; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
      if(sg){ const f=(tt*0.3+k*0.13)%1, x=sg>0?x1+(x2-x1)*f:x2-(x2-x1)*f; c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); } }); } }
  // the Gaussian surface (dashed, pulsing)
  c.save(); c.setLineDash([8,6]); c.lineDashOffset=done?0:-t*20; c.strokeStyle=THEME.gold; c.lineWidth=3;
  if(id==='sphere'||id==='cage'){ c.beginPath(); c.arc(cx,cy,rp,0,7); c.stroke(); }
  else if(id==='wire'){ c.beginPath(); c.ellipse(cx,cy-110,rp,rp*0.25,0,0,7); c.stroke(); c.beginPath(); c.ellipse(cx,cy+110,rp,rp*0.25,0,0,7); c.stroke(); c.beginPath(); c.moveTo(cx-rp,cy-110); c.lineTo(cx-rp,cy+110); c.moveTo(cx+rp,cy-110); c.lineTo(cx+rp,cy+110); c.stroke(); }
  else { c.strokeRect(cx-rp,cy-60,2*rp,120); c.beginPath(); c.ellipse(cx-rp,cy,14,60,0,0,7); c.stroke(); c.beginPath(); c.ellipse(cx+rp,cy,14,60,0,0,7); c.stroke(); }
  c.restore();
  if(E!==0&&sg){ const L=clamp(10*Math.log10(Math.abs(E)+10),26,70), x=cx+rp; arrow(c,x,cy,x+sg*L,cy,THEME.force); }
  label(c,'r = '+fmt(p.r)+' m',cx+rp/2,cy+(id==='sheet'?84:id==='wire'?140:24),THEME.fric,14);
  label(c,'Φ = '+sci(r['F_'+id])+' N·m²/C',cx,id==='sheet'||id==='wire'?520:cy-rp-20<64?64:cy-rp-20,THEME.gold,15);
  if(E===0) label(c,tx('c.zero'),cx,id==='cage'?cy+100:cy+20,THEME.good,13);
  const gl=id==='wire'?[cx+rp,cy-150]:id==='sheet'?[cx+rp,cy-84]:[cx,Math.min(cy+rp+20,505)]; label(c,tx('c.gs'),gl[0],gl[1],THEME.gold,13);
  label(c,tx('c.ex.'+id),cx,32,ink,15);
  // graph: E against r for this shape, current point marked
  const gx=640, gy=160, gw=270, gh=220, rmax=Math.max(2*r.r,id==='cage'?2.5*RC:id==='sphere'?2.5*RS:0.05), Rr=id==='cage'?RC:id==='sphere'?RS:0;
  let ym=0; for(let k=1;k<=60;k++){ const rr2=rmax*k/60; if(rr2>=0.25*rmax||rr2>=Rr) ym=Math.max(ym,Math.abs(field(id,r.Q||1e-9,Math.max(rr2,0.25*rmax)))); }
  ym=Math.max(ym,Math.abs(E),1e-30)*1.15;
  c.fillStyle=THEME.panel; rr(c,gx-36,gy-56,gw+60,gh+120,12); c.fill();
  label(c,tx('c.graph'),gx+gw/2,gy-32,THEME.muted,12);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  const grow=done?1:clamp(t/1.5,0,1); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath();
  for(let k=0;k<=Math.round(80*grow);k++){ const rr2=Math.max(rmax*k/80,1e-3), y=gy+gh-gh*clamp(Math.abs(field(id,r.Q||1e-9,rr2))/ym,0,1); k?c.lineTo(gx+gw*k/80,y):c.moveTo(gx,y); } c.stroke();
  const mx=gx+gw*r.r/rmax, my=gy+gh-gh*clamp(Math.abs(E)/ym,0,1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(mx,my,6,0,7); c.fill();
  label(c,sci(Math.abs(E))+' V/m',clamp(mx,gx+40,gx+gw-30),Math.max(my-22,gy-8),THEME.gold,12);
  label(c,'r',gx+gw+10,gy+gh+16,THEME.muted,13); label(c,'E',gx-16,gy,THEME.muted,13);
  if(Rr) label(c,'R',gx+gw*Rr/rmax,gy+gh+16,THEME.muted,12);
  readout(c,[{sphere:'E = kq ÷ r² (r > R), 0 inside',wire:'E = λ ÷ (2πε₀r)',sheet:'E = σ ÷ (2ε₀)',cage:'E = 0 inside the metal shell'}[id].replace('inside the metal shell',tx('c.inside')).replace('0 inside','0 '+tx('c.in0')),'E = '+sci(Math.abs(E))+' V/m'],600,12);
},
problems(p,r,ex){
  const id=idOf(ex), E=r['E_'+id];
  const f={sphere:['E = kq ÷ r²',`E = 8.99 × 10⁹ × ${sci(r.Q)} ÷ ${fmt(p.r)}²`],cage:['E = kq ÷ r²',`E = 8.99 × 10⁹ × ${sci(r.Q)} ÷ ${fmt(p.r)}²`],wire:['E = λ ÷ (2πε₀r) = 2kλ ÷ r',`E = 2 × 8.99 × 10⁹ × ${sci(r.Q)} ÷ ${fmt(p.r)}`],sheet:['E = σ ÷ (2ε₀)',`E = ${sci(r.Q)} ÷ (2 × 8.85 × 10⁻¹²)`]}[id];
  const steps=E===0?[tx('s1in'),'qᵢₙ = 0 → Φ = 0 → E = 0']:[tx('s1'),...f];
  const cur={from:true,q:tx('q1.'+id,{q:fmt(p.q),r:fmt(p.r)}),steps,ans:'E = '+sci(Math.abs(E))+' V/m'};
  const q2v=pick([1,2,5,10]), q2={q:tx('q2',{q:q2v}),steps:['Φ = q ÷ ε₀',`Φ = ${q2v} × 10⁻⁶ ÷ 8.85 × 10⁻¹²`],ans:'Φ = '+sci(q2v*1e-6/E0)+' N·m²/C'};
  const l3=pick([1,2,3]), r3=pick([0.1,0.2,0.5]), q3={q:tx('q3',{l:l3,r:r3}),steps:['E = 2kλ ÷ r',`E = 2 × 8.99 × 10⁹ × ${l3} × 10⁻⁶ ÷ ${r3}`],ans:'E = '+sci(2*K*l3*1e-6/r3)+' V/m'};
  const s4=pick([1,2,5]), q4={q:tx('q4',{s:s4}),steps:['E = σ ÷ (2ε₀)',`E = ${s4} × 10⁻⁶ ÷ (2 × 8.85 × 10⁻¹²)`],ans:'E = '+sci(s4*1e-6/(2*E0))+' V/m'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v||n.v===-v).forEach(n=>n.kind='used');
  const qm=Q_RE.exec(q); if(qm){ const v=+qm[1].replace('−','-'), u=qm[2]; use(Math.abs(v)); const f=/^n/.test(u)?1e-3:/^(µ|μ|u|micro)/.test(u)?1:/^mc/.test(u)?1000:1e6; setP('q',v*f,'q = '+fmt(v*f)+' µC'); }
  const dm=D_RE.exec(q); if(dm){ const v=+dm[1]; use(v); const m=v*(/^mm/.test(dm[2])?0.001:0.01); setP('r',m,'r = '+fmt(m)+' m'); }
  else { const L=x.byKind('length'); if(L.length){ L[0].kind='used'; setP('r',L[0].v*L[0].f); } }
},
tests:[
  ["en","Gauss's law for a charged sphere in the school lab: 0.5 µC, field at 0.3 m","sphere",{"q":0.5,"r":0.3}],
  ["en","electric field of a long charged wire with 2 µC per metre at 50 cm, Gauss's law","wire",{"q":2,"r":0.5}],
  ["en","charged sheet with 1 µC/m², Gaussian pillbox, field at 20 cm","sheet",{"q":1,"r":0.2}],
  ["en","why is a car in lightning safe? field inside a hollow conductor, 80 µC, at 0.8 m","cage",{"q":80,"r":0.8}],
  ["es","ley de Gauss: esfera cargada de 0.5 µC, campo a 0.3 m","sphere",{"q":0.5,"r":0.3}],
  ["es","flujo eléctrico de una lámina cargada de 2 µC por m²","sheet",{"q":2}],
  ["hi","गाउस का नियम: आवेशित गोला, 0.5 µC","sphere",{"q":0.5}],
  ["te","గాస్ నియమం: పిడుగు పడినప్పుడు కారు లోపల విద్యుత్ క్షేత్రం","cage",{}],
  ["ta","காஸ் விதி: நீண்ட மின்னூட்டக் கம்பி, 2 µC","wire",{"q":2}],
  ["kn","ಗಾಸ್ ನಿಯಮ: ಆವೇಶಿತ ಹಾಳೆ, 0.2 ಮೀಟರ್ ದೂರದಲ್ಲಿ ಕ್ಷೇತ್ರ","sheet",{"r":0.2}]
],
i18n:{
 en:{
   "sw.neg":"negative","sw.pos":"positive","sw.vm":"V/m (volts per metre: how hard the electric push is at that spot)","sw.in_sphere":"A metal ball 0.1 m in radius holds {q} µC (microcoulombs: millionths of a coulomb, the unit of charge) of {sg} charge. We check the field {R} m from its centre.","sw.in_wire":"A long wire holds {q} µC (microcoulombs: millionths of a coulomb, the unit of charge) of {sg} charge on every metre. We check the field {R} m from it.","sw.in_sheet":"A big flat sheet holds {q} µC (microcoulombs: millionths of a coulomb, the unit of charge) of {sg} charge on every square metre. We check {R} m away.","sw.in_cage":"Lightning dumps {q} µC (microcoulombs: millionths of a coulomb, the unit of charge) on a car's metal shell (about 1.5 m from the car's centre). We check {R} m from the centre.","sw.bubble":"Imagine a closed <b>bubble</b> (the gold Gaussian surface) around the spot. <b>Gauss's law</b>: the field lines poking out of it depend only on the charge <b>inside</b> the bubble.","sw.none":"With no charge there are no field lines: the field is 0.","sw.inBall":"{R} m is <b>inside</b> the metal ball. The charge all sits on the outer skin, so a bubble here holds none: the field inside is <b>0</b>.","sw.inCage":"{R} m is <b>inside</b> the metal shell. The charge all sits on the outer skin, so a bubble here holds none: the field inside is <b>0</b>. That is why people inside the car are safe.","sw.wire":"Field = 17,980 × charge per metre ÷ distance = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>. Twice as far away gives half.","sw.sheet":"Field = 56,497 × charge per square metre = 56,497 × {q} {e} <b>{E} {vm}</b>. It is the <b>same at any distance</b>, because the lines run straight and never spread.","sw.point":"Outside, it acts as if all the charge sat at the centre. Field = 8,990 × charge ÷ (distance × distance) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>.","sw.spark":"Air sparks above about 3,000,000 V/m, so this much charge would leak away as sparks: just a what-if.","sw.outw":"The field points <b>outward</b>, because the charge is {sg}.","sw.inw":"The field points <b>inward</b>, because the charge is {sg}.","sw.storm":"In a thunderstorm, shelter in a car or a building, never under a tree, and don't touch metal parts.","sw.trySheet":"Try it: move the distance slider and see that the gold V/m value on the graph stays the same.","sw.tryD":"Try it: move the distance slider and watch the gold V/m value on the graph change.",
  "name":"Electric Flux & Gauss's Law",
  "fsub":"the total electric flux out of any closed surface equals the charge inside divided by ε₀ (ε₀ = 8.85 × 10⁻¹² C²/N·m²); with a symmetric surface this gives E for a sphere, a long wire and a large sheet",
  "idea":"Draw an imaginary closed surface (a Gaussian surface) around some charge. Count the field lines going out: that total, the flux, depends only on the charge inside, not on the size or shape of the surface. Choose a surface that matches the symmetry and E falls out in one line.",
  "p.q":"charge q (per metre for a wire, per m² for a sheet)","p.r":"distance r from the centre (or from the wire or sheet)",
  "ex.sphere":"⚪ Charged metal sphere (school lab)","ex.wire":"〰️ Long charged wire","ex.sheet":"📄 Large charged sheet","ex.cage":"🚗 Car in lightning (hollow conductor)",
  "v.q.sphere":"charge on the sphere","v.q.wire":"charge per metre λ","v.q.sheet":"charge per m² σ","v.q.cage":"charge on the car body",
  "v.enc":"charge inside the Gaussian surface","v.flux":"electric flux Φ","v.E":"field strength E at r","v.dir":"direction of the field","v.F":"force on a 1 nC test charge",
  "c.out":"outward","c.in":"inward","c.none":"no field",
  "t1.pt":"Outside, the field is as if all {q} µC sat at the centre: E = kq/r² = {E} V/m at r = {r} m.",
  "t1.in":"At r = {r} m the Gaussian surface is inside the metal: the charge sits on the outer surface, none is enclosed, so Φ = 0 and E = 0.",
  "t1.wire":"For a long wire with λ = {q} µC/m: E = λ/(2πε₀r) = {E} V/m at r = {r} m. Double r and E halves.",
  "t1.sheet":"A large sheet with σ = {q} µC/m² gives E = σ/(2ε₀) = {E} V/m, the same at any distance (r = {r} m here).",
  "t2":"Gauss's law: the flux out of the closed surface is Φ = qᵢₙ/ε₀ = {F} N·m²/C. A bigger surface catches the same field lines, so the flux does not change.",
  "t3":"Ask: if a Gaussian surface encloses no charge, must E be zero everywhere on it? (No. Only the total flux is zero: lines going in must also come out.)",
  "t4.sphere":"A charged metal sphere keeps all its charge on the outside. Inside, E = 0 at every point; outside, it acts like a point charge at its centre.",
  "t4.wire":"Around a long charged wire the field lines spread out in a flat circle, so E ∝ 1/r, not 1/r². The same idea gives the field near a charged rod in the lab.",
  "t4.sheet":"Near a large charged sheet the lines are parallel, so E does not fall with distance. Two opposite sheets make a capacitor with E = σ/ε₀ between them.",
  "t4.cage":"The car's metal body is a hollow conductor: lightning charge stays on the outside and E = 0 inside, so people inside are protected. Keep the windows shut and don't touch metal parts. In a storm, stay in a car or a building, never under a tree.",
  "q1.sphere":"On the board: a metal sphere of radius 0.1 m carries {q} µC. Find the field at {r} m from its centre.",
  "q1.cage":"On the board: a car body (radius about 1.5 m) carries {q} µC from lightning. Find the field at {r} m from its centre.",
  "q1.wire":"On the board: a long wire carries {q} µC per metre. Find the field at {r} m from it.",
  "q1.sheet":"On the board: a large sheet carries {q} µC per m². Find the field at {r} m from it.",
  "q2":"A charge of {q} µC sits inside a closed box. Find the total electric flux out of the box.",
  "q3":"A long straight wire carries {l} µC per metre. Find the field at {r} m from it.",
  "q4":"A large flat sheet carries {s} µC per m². Find the field near it.",
  "s1":"choose a Gaussian surface with the same symmetry: E is the same all over it",
  "s1in":"the Gaussian surface lies inside the metal, where no charge is enclosed",
  "c.gs":"Gaussian surface","c.zero":"E = 0 inside","c.graph":"field E against distance r","c.inside":"inside the metal shell","c.in0":"inside",
  "c.ex.sphere":"charged sphere","c.ex.wire":"long charged wire","c.ex.sheet":"charged sheet","c.ex.cage":"car in lightning"
 },
 es:{
   "sw.neg":"negativa","sw.pos":"positiva","sw.vm":"V/m (voltios por metro: lo fuerte que es el empuje eléctrico en ese punto)","sw.in_sphere":"Una bola de metal de 0.1 m de radio tiene {q} µC (microculombios: millonésimas de culombio, la unidad de carga) de carga {sg}. Miramos el campo a {R} m de su centro.","sw.in_wire":"Un hilo largo tiene {q} µC (microculombios: millonésimas de culombio, la unidad de carga) de carga {sg} en cada metro. Miramos el campo a {R} m de él.","sw.in_sheet":"Una lámina plana grande tiene {q} µC (microculombios: millonésimas de culombio, la unidad de carga) de carga {sg} en cada metro cuadrado. Miramos a {R} m.","sw.in_cage":"Un rayo descarga {q} µC (microculombios: millonésimas de culombio, la unidad de carga) sobre la carrocería metálica de un coche (a unos 1.5 m del centro del coche). Miramos a {R} m del centro.","sw.bubble":"Imagina una <b>burbuja</b> cerrada (la superficie gaussiana dorada) alrededor del punto. <b>Ley de Gauss</b>: las líneas de campo que salen de ella dependen solo de la carga que hay <b>dentro</b> de la burbuja.","sw.none":"Sin carga no hay líneas de campo: el campo es 0.","sw.inBall":"{R} m está <b>dentro</b> de la bola de metal. Toda la carga está en la piel de fuera, así que una burbuja aquí no encierra nada: el campo dentro es <b>0</b>.","sw.inCage":"{R} m está <b>dentro</b> de la carrocería metálica. Toda la carga está en la piel de fuera, así que una burbuja aquí no encierra nada: el campo dentro es <b>0</b>. Por eso las personas dentro del coche están a salvo.","sw.wire":"Campo = 17,980 × carga por metro ÷ distancia = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>. El doble de lejos da la mitad.","sw.sheet":"Campo = 56,497 × carga por metro cuadrado = 56,497 × {q} {e} <b>{E} {vm}</b>. Es <b>igual a cualquier distancia</b>, porque las líneas van rectas y nunca se abren.","sw.point":"Fuera, actúa como si toda la carga estuviera en el centro. Campo = 8,990 × carga ÷ (distancia × distancia) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>.","sw.spark":"El aire hace chispas por encima de unos 3,000,000 V/m, así que tanta carga se escaparía en chispas: es solo un \"¿y si…?\".","sw.outw":"El campo apunta <b>hacia fuera</b>, porque la carga es {sg}.","sw.inw":"El campo apunta <b>hacia dentro</b>, porque la carga es {sg}.","sw.storm":"En una tormenta eléctrica, refúgiate en un coche o un edificio, nunca bajo un árbol, y no toques partes metálicas.","sw.trySheet":"Pruébalo: mueve el deslizador de distancia y mira que el valor dorado en V/m del gráfico no cambia.","sw.tryD":"Pruébalo: mueve el deslizador de distancia y mira cómo cambia el valor dorado en V/m del gráfico.",
  "name":"Flujo eléctrico y ley de Gauss",
  "fsub":"el flujo eléctrico total que sale de cualquier superficie cerrada es la carga interior dividida por ε₀ (ε₀ = 8,85 × 10⁻¹² C²/N·m²); con una superficie simétrica da E para una esfera, un hilo largo y una lámina grande",
  "idea":"Dibuja una superficie cerrada imaginaria (superficie gaussiana) alrededor de una carga. Cuenta las líneas de campo que salen: ese total, el flujo, depende solo de la carga interior, no del tamaño ni de la forma de la superficie. Elige una superficie con la misma simetría y E sale en una línea.",
  "p.q":"carga q (por metro en un hilo, por m² en una lámina)","p.r":"distancia r al centro (o al hilo o a la lámina)",
  "ex.sphere":"⚪ Esfera metálica cargada (laboratorio escolar)","ex.wire":"〰️ Hilo largo cargado","ex.sheet":"📄 Lámina grande cargada","ex.cage":"🚗 Coche bajo un rayo (conductor hueco)",
  "v.q.sphere":"carga de la esfera","v.q.wire":"carga por metro λ","v.q.sheet":"carga por m² σ","v.q.cage":"carga en la carrocería",
  "v.enc":"carga dentro de la superficie gaussiana","v.flux":"flujo eléctrico Φ","v.E":"intensidad del campo E en r","v.dir":"sentido del campo","v.F":"fuerza sobre una carga de prueba de 1 nC",
  "c.out":"hacia fuera","c.in":"hacia dentro","c.none":"no hay campo",
  "t1.pt":"Fuera, el campo es como si los {q} µC estuvieran en el centro: E = kq/r² = {E} V/m a r = {r} m.",
  "t1.in":"A r = {r} m la superficie gaussiana está dentro del metal: la carga está en la superficie exterior, no hay carga encerrada, así que Φ = 0 y E = 0.",
  "t1.wire":"Para un hilo largo con λ = {q} µC/m: E = λ/(2πε₀r) = {E} V/m a r = {r} m. Si r se duplica, E se reduce a la mitad.",
  "t1.sheet":"Una lámina grande con σ = {q} µC/m² da E = σ/(2ε₀) = {E} V/m, igual a cualquier distancia (aquí r = {r} m).",
  "t2":"Ley de Gauss: el flujo que sale de la superficie cerrada es Φ = qᵢₙ/ε₀ = {F} N·m²/C. Una superficie mayor atrapa las mismas líneas, así que el flujo no cambia.",
  "t3":"Pregunta: si una superficie gaussiana no encierra carga, ¿E debe ser cero en todos sus puntos? (No. Solo el flujo total es cero: las líneas que entran también salen.)",
  "t4.sphere":"Una esfera metálica cargada guarda toda su carga en el exterior. Dentro, E = 0 en todos los puntos; fuera, actúa como una carga puntual en su centro.",
  "t4.wire":"Alrededor de un hilo largo cargado las líneas se abren en un círculo plano, así que E ∝ 1/r, no 1/r². La misma idea da el campo cerca de una varilla cargada del laboratorio.",
  "t4.sheet":"Cerca de una lámina grande cargada las líneas son paralelas, así que E no disminuye con la distancia. Dos láminas opuestas forman un condensador con E = σ/ε₀ entre ellas.",
  "t4.cage":"La carrocería metálica es un conductor hueco: la carga del rayo queda fuera y E = 0 dentro, así que quienes van dentro están protegidos. Mantén las ventanas cerradas y no toques partes metálicas. En una tormenta, quédate en un coche o un edificio, nunca bajo un árbol.",
  "q1.sphere":"En la pizarra: una esfera metálica de 0,1 m de radio tiene {q} µC. Halla el campo a {r} m de su centro.",
  "q1.cage":"En la pizarra: la carrocería de un coche (radio de unos 1,5 m) recibe {q} µC de un rayo. Halla el campo a {r} m de su centro.",
  "q1.wire":"En la pizarra: un hilo largo tiene {q} µC por metro. Halla el campo a {r} m de él.",
  "q1.sheet":"En la pizarra: una lámina grande tiene {q} µC por m². Halla el campo a {r} m de ella.",
  "q2":"Una carga de {q} µC está dentro de una caja cerrada. Halla el flujo eléctrico total que sale de la caja.",
  "q3":"Un hilo recto y largo tiene {l} µC por metro. Halla el campo a {r} m de él.",
  "q4":"Una lámina plana y grande tiene {s} µC por m². Halla el campo cerca de ella.",
  "s1":"elige una superficie gaussiana con la misma simetría: E es igual en toda ella",
  "s1in":"la superficie gaussiana está dentro del metal, donde no hay carga encerrada",
  "c.gs":"superficie gaussiana","c.zero":"E = 0 dentro","c.graph":"campo E frente a la distancia r","c.inside":"dentro de la carcasa metálica","c.in0":"dentro",
  "c.ex.sphere":"esfera cargada","c.ex.wire":"hilo largo cargado","c.ex.sheet":"lámina cargada","c.ex.cage":"coche bajo un rayo"
 },
 hi:{
   "sw.neg":"ऋण","sw.pos":"धन","sw.vm":"V/m (वोल्ट प्रति मीटर: उस जगह विद्युत धक्का कितना ज़ोरदार है)","sw.in_sphere":"0.1 m त्रिज्या की एक धातु की गेंद पर {q} µC (माइक्रोकूलॉम: कूलॉम का दस लाखवाँ भाग, आवेश की इकाई) {sg} आवेश है। हम उसके केंद्र से {R} m पर क्षेत्र जाँचते हैं।","sw.in_wire":"एक लंबे तार के हर मीटर पर {q} µC (माइक्रोकूलॉम: कूलॉम का दस लाखवाँ भाग, आवेश की इकाई) {sg} आवेश है। हम उससे {R} m पर क्षेत्र जाँचते हैं।","sw.in_sheet":"एक बड़ी समतल चादर के हर वर्ग मीटर पर {q} µC (माइक्रोकूलॉम: कूलॉम का दस लाखवाँ भाग, आवेश की इकाई) {sg} आवेश है। हम {R} m दूर जाँचते हैं।","sw.in_cage":"बिजली कार के धातु के ढाँचे पर {q} µC (माइक्रोकूलॉम: कूलॉम का दस लाखवाँ भाग, आवेश की इकाई) गिराती है (कार के केंद्र से लगभग 1.5 m)। हम केंद्र से {R} m पर जाँचते हैं।","sw.bubble":"उस जगह के चारों ओर एक बंद <b>बुलबुले</b> (सुनहरा गाउसीय पृष्ठ) की कल्पना करो। <b>गाउस का नियम</b>: उससे बाहर निकलती क्षेत्र रेखाएँ केवल बुलबुले के <b>अंदर</b> के आवेश पर निर्भर करती हैं।","sw.none":"आवेश न हो तो क्षेत्र रेखाएँ नहीं होतीं: क्षेत्र 0 है।","sw.inBall":"{R} m धातु की गेंद के <b>अंदर</b> है। सारा आवेश बाहरी सतह पर रहता है, इसलिए यहाँ का बुलबुला कोई आवेश नहीं घेरता: अंदर क्षेत्र <b>0</b> है।","sw.inCage":"{R} m धातु के ढाँचे के <b>अंदर</b> है। सारा आवेश बाहरी सतह पर रहता है, इसलिए यहाँ का बुलबुला कोई आवेश नहीं घेरता: अंदर क्षेत्र <b>0</b> है। इसीलिए कार के अंदर लोग सुरक्षित रहते हैं।","sw.wire":"क्षेत्र = 17,980 × प्रति मीटर आवेश ÷ दूरी = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>। दोगुनी दूरी पर आधा।","sw.sheet":"क्षेत्र = 56,497 × प्रति वर्ग मीटर आवेश = 56,497 × {q} {e} <b>{E} {vm}</b>। यह <b>हर दूरी पर समान</b> है, क्योंकि रेखाएँ सीधी चलती हैं और कभी नहीं फैलतीं।","sw.point":"बाहर यह ऐसे काम करता है मानो सारा आवेश केंद्र पर हो। क्षेत्र = 8,990 × आवेश ÷ (दूरी × दूरी) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>।","sw.spark":"लगभग 3,000,000 V/m से ऊपर हवा में चिंगारियाँ निकलती हैं, इसलिए इतना आवेश चिंगारियों में बह जाएगा: यह बस एक \"अगर ऐसा हो तो\" है।","sw.outw":"क्षेत्र <b>बाहर की ओर</b> है, क्योंकि आवेश {sg} है।","sw.inw":"क्षेत्र <b>अंदर की ओर</b> है, क्योंकि आवेश {sg} है।","sw.storm":"आँधी-तूफ़ान में कार या इमारत में शरण लो, पेड़ के नीचे कभी नहीं, और धातु के हिस्से न छुओ।","sw.trySheet":"करके देखो: दूरी का स्लाइडर खिसकाओ और देखो कि ग्राफ़ पर सुनहरा V/m मान वही रहता है।","sw.tryD":"करके देखो: दूरी का स्लाइडर खिसकाओ और ग्राफ़ पर सुनहरा V/m मान बदलते देखो।",
  "name":"वैद्युत फ्लक्स और गाउस का नियम",
  "fsub":"किसी भी बंद पृष्ठ से निकलने वाला कुल वैद्युत फ्लक्स भीतर के आवेश को ε₀ से भाग देने के बराबर है (ε₀ = 8.85 × 10⁻¹² C²/N·m²); सममित पृष्ठ लेकर गोले, लंबे तार और बड़ी चादर का E मिलता है",
  "idea":"किसी आवेश के चारों ओर एक काल्पनिक बंद पृष्ठ (गाउसीय पृष्ठ) बनाइए। बाहर जाती क्षेत्र रेखाएँ गिनिए: यह कुल, यानी फ्लक्स, केवल भीतर के आवेश पर निर्भर है, पृष्ठ के आकार या आकृति पर नहीं। सममिति से मेल खाता पृष्ठ चुनें तो E एक पंक्ति में निकल आता है।",
  "p.q":"आवेश q (तार में प्रति मीटर, चादर में प्रति m²)","p.r":"केंद्र (या तार या चादर) से दूरी r",
  "ex.sphere":"⚪ आवेशित धातु का गोला (विद्यालय प्रयोगशाला)","ex.wire":"〰️ लंबा आवेशित तार","ex.sheet":"📄 बड़ी आवेशित चादर","ex.cage":"🚗 बिजली गिरने पर कार (खोखला चालक)",
  "v.q.sphere":"गोले पर आवेश","v.q.wire":"प्रति मीटर आवेश λ","v.q.sheet":"प्रति m² आवेश σ","v.q.cage":"कार की बॉडी पर आवेश",
  "v.enc":"गाउसीय पृष्ठ के भीतर आवेश","v.flux":"वैद्युत फ्लक्स Φ","v.E":"r पर क्षेत्र की तीव्रता E","v.dir":"क्षेत्र की दिशा","v.F":"1 nC परीक्षण आवेश पर बल",
  "c.out":"बाहर की ओर","c.in":"भीतर की ओर","c.none":"कोई क्षेत्र नहीं",
  "t1.pt":"बाहर क्षेत्र ऐसा है मानो पूरा {q} µC केंद्र पर हो: r = {r} m पर E = kq/r² = {E} V/m।",
  "t1.in":"r = {r} m पर गाउसीय पृष्ठ धातु के भीतर है: आवेश बाहरी सतह पर रहता है, भीतर कोई आवेश नहीं, इसलिए Φ = 0 और E = 0।",
  "t1.wire":"λ = {q} µC/m वाले लंबे तार के लिए: r = {r} m पर E = λ/(2πε₀r) = {E} V/m। r दोगुना करें तो E आधा।",
  "t1.sheet":"σ = {q} µC/m² वाली बड़ी चादर E = σ/(2ε₀) = {E} V/m देती है, हर दूरी पर वही (यहाँ r = {r} m)।",
  "t2":"गाउस का नियम: बंद पृष्ठ से निकलने वाला फ्लक्स Φ = qᵢₙ/ε₀ = {F} N·m²/C है। बड़ा पृष्ठ वही क्षेत्र रेखाएँ पकड़ता है, इसलिए फ्लक्स नहीं बदलता।",
  "t3":"पूछिए: यदि गाउसीय पृष्ठ के भीतर कोई आवेश नहीं है, तो क्या उस पर हर जगह E शून्य होगा? (नहीं। केवल कुल फ्लक्स शून्य है: जो रेखाएँ भीतर आती हैं वे बाहर भी जाती हैं।)",
  "t4.sphere":"आवेशित धातु का गोला सारा आवेश बाहरी सतह पर रखता है। भीतर हर बिंदु पर E = 0; बाहर वह केंद्र पर रखे बिंदु आवेश जैसा व्यवहार करता है।",
  "t4.wire":"लंबे आवेशित तार के चारों ओर क्षेत्र रेखाएँ एक समतल वृत्त में फैलती हैं, इसलिए E ∝ 1/r, न कि 1/r²। यही विचार प्रयोगशाला की आवेशित छड़ के पास का क्षेत्र देता है।",
  "t4.sheet":"बड़ी आवेशित चादर के पास रेखाएँ समांतर होती हैं, इसलिए E दूरी से नहीं घटता। दो विपरीत चादरें मिलकर संधारित्र बनाती हैं, जिनके बीच E = σ/ε₀।",
  "t4.cage":"कार की धातु की बॉडी एक खोखला चालक है: बिजली का आवेश बाहर रहता है और भीतर E = 0, इसलिए भीतर बैठे लोग सुरक्षित रहते हैं। खिड़कियाँ बंद रखें और धातु के भाग न छुएँ। तूफ़ान में कार या भवन में रहें, पेड़ के नीचे कभी नहीं।",
  "q1.sphere":"बोर्ड पर: 0.1 m त्रिज्या के धातु के गोले पर {q} µC आवेश है। उसके केंद्र से {r} m पर क्षेत्र ज्ञात करें।",
  "q1.cage":"बोर्ड पर: कार की बॉडी (त्रिज्या लगभग 1.5 m) पर बिजली से {q} µC आवेश आता है। उसके केंद्र से {r} m पर क्षेत्र ज्ञात करें।",
  "q1.wire":"बोर्ड पर: एक लंबे तार पर प्रति मीटर {q} µC आवेश है। उससे {r} m पर क्षेत्र ज्ञात करें।",
  "q1.sheet":"बोर्ड पर: एक बड़ी चादर पर प्रति m² {q} µC आवेश है। उससे {r} m पर क्षेत्र ज्ञात करें।",
  "q2":"{q} µC का आवेश एक बंद डिब्बे के भीतर है। डिब्बे से निकलने वाला कुल वैद्युत फ्लक्स ज्ञात करें।",
  "q3":"एक लंबे सीधे तार पर प्रति मीटर {l} µC आवेश है। उससे {r} m पर क्षेत्र ज्ञात करें।",
  "q4":"एक बड़ी समतल चादर पर प्रति m² {s} µC आवेश है। उसके पास क्षेत्र ज्ञात करें।",
  "s1":"वही सममिति वाला गाउसीय पृष्ठ चुनें: उस पर हर जगह E समान है",
  "s1in":"गाउसीय पृष्ठ धातु के भीतर है, जहाँ कोई आवेश घिरा नहीं है",
  "c.gs":"गाउसीय पृष्ठ","c.zero":"भीतर E = 0","c.graph":"दूरी r के साथ क्षेत्र E","c.inside":"धातु के खोल के भीतर","c.in0":"भीतर",
  "c.ex.sphere":"आवेशित गोला","c.ex.wire":"लंबा आवेशित तार","c.ex.sheet":"आवेशित चादर","c.ex.cage":"बिजली में कार"
 },
 te:{
   "sw.neg":"ఋణ","sw.pos":"ధన","sw.vm":"V/m (మీటరుకు వోల్టులు: ఆ చోట విద్యుత్ నెట్టుడు ఎంత బలంగా ఉంది)","sw.in_sphere":"0.1 m వ్యాసార్థం గల లోహపు బంతి మీద {q} µC (మైక్రోకూలుంబులు: కూలుంబ్‌లో పది లక్షల వంతు, ఆవేశ ప్రమాణం) {sg} ఆవేశం ఉంది. దాని కేంద్రం నుంచి {R} m దూరంలో క్షేత్రాన్ని చూస్తాం.","sw.in_wire":"పొడవైన తీగ ప్రతి మీటరు మీద {q} µC (మైక్రోకూలుంబులు: కూలుంబ్‌లో పది లక్షల వంతు, ఆవేశ ప్రమాణం) {sg} ఆవేశం ఉంది. దాని నుంచి {R} m దూరంలో క్షేత్రాన్ని చూస్తాం.","sw.in_sheet":"పెద్ద చదునైన పలక ప్రతి చదరపు మీటరు మీద {q} µC (మైక్రోకూలుంబులు: కూలుంబ్‌లో పది లక్షల వంతు, ఆవేశ ప్రమాణం) {sg} ఆవేశం ఉంది. {R} m దూరంలో చూస్తాం.","sw.in_cage":"పిడుగు కారు లోహపు కవచం మీద {q} µC (మైక్రోకూలుంబులు: కూలుంబ్‌లో పది లక్షల వంతు, ఆవేశ ప్రమాణం) పడేస్తుంది (కారు కేంద్రం నుంచి సుమారు 1.5 m). కేంద్రం నుంచి {R} m దూరంలో చూస్తాం.","sw.bubble":"ఆ చోటు చుట్టూ మూసిన ఒక <b>బుడగ</b> (బంగారు రంగు గాసియన్ ఉపరితలం) ఊహించుకో. <b>గాస్ నియమం</b>: దాని నుంచి బయటకు వచ్చే క్షేత్ర రేఖలు బుడగ <b>లోపల</b> ఉన్న ఆవేశం మీద మాత్రమే ఆధారపడతాయి.","sw.none":"ఆవేశం లేకపోతే క్షేత్ర రేఖలు ఉండవు: క్షేత్రం 0.","sw.inBall":"{R} m అనేది లోహపు బంతి <b>లోపల</b> ఉంది. ఆవేశం అంతా బయటి పొర మీదే ఉంటుంది, కాబట్టి ఇక్కడి బుడగలో ఆవేశం ఉండదు: లోపల క్షేత్రం <b>0</b>.","sw.inCage":"{R} m అనేది లోహపు కవచం <b>లోపల</b> ఉంది. ఆవేశం అంతా బయటి పొర మీదే ఉంటుంది, కాబట్టి ఇక్కడి బుడగలో ఆవేశం ఉండదు: లోపల క్షేత్రం <b>0</b>. అందుకే కారు లోపల ఉన్నవాళ్లు సురక్షితంగా ఉంటారు.","sw.wire":"క్షేత్రం = 17,980 × మీటరుకు ఆవేశం ÷ దూరం = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>. రెట్టింపు దూరంలో సగం.","sw.sheet":"క్షేత్రం = 56,497 × చదరపు మీటరుకు ఆవేశం = 56,497 × {q} {e} <b>{E} {vm}</b>. ఇది <b>ఏ దూరంలోనైనా ఒకటే</b>, ఎందుకంటే రేఖలు నేరుగా వెళ్తాయి, ఎప్పుడూ విస్తరించవు.","sw.point":"బయట, ఆవేశం అంతా కేంద్రంలో ఉన్నట్టే పనిచేస్తుంది. క్షేత్రం = 8,990 × ఆవేశం ÷ (దూరం × దూరం) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>.","sw.spark":"సుమారు 3,000,000 V/m పైన గాలిలో నిప్పురవ్వలు వస్తాయి, కాబట్టి ఇంత ఆవేశం నిప్పురవ్వలుగా కారిపోతుంది: ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.outw":"క్షేత్రం <b>బయటి వైపు</b> చూపిస్తుంది, ఎందుకంటే ఆవేశం {sg}.","sw.inw":"క్షేత్రం <b>లోపలి వైపు</b> చూపిస్తుంది, ఎందుకంటే ఆవేశం {sg}.","sw.storm":"ఉరుములతో కూడిన వానలో కారులో లేదా భవనంలో తలదాచుకో, చెట్టు కింద ఎప్పుడూ వద్దు, లోహపు భాగాలను తాకవద్దు.","sw.trySheet":"ప్రయత్నించు: దూరం స్లైడర్‌ను జరిపి, గ్రాఫ్‌లోని బంగారు V/m విలువ మారకుండా ఉండటం చూడు.","sw.tryD":"ప్రయత్నించు: దూరం స్లైడర్‌ను జరిపి, గ్రాఫ్‌లోని బంగారు V/m విలువ మారడం చూడు.",
  "name":"విద్యుత్ అభివాహం, గాస్ నియమం",
  "fsub":"ఏ సంవృత ఉపరితలం నుండైనా బయటికి వచ్చే మొత్తం విద్యుత్ అభివాహం = లోపలి ఆవేశం ÷ ε₀ (ε₀ = 8.85 × 10⁻¹² C²/N·m²); సౌష్ఠవ ఉపరితలంతో గోళం, పొడవాటి తీగ, పెద్ద పలకకు E వస్తుంది",
  "idea":"ఆవేశం చుట్టూ ఒక ఊహాత్మక సంవృత ఉపరితలం (గాసియన్ ఉపరితలం) గీయండి. బయటికి వెళ్ళే క్షేత్ర రేఖలను లెక్కించండి: ఆ మొత్తం, అంటే అభివాహం, లోపలి ఆవేశంపైనే ఆధారపడుతుంది, ఉపరితల పరిమాణం లేదా ఆకారంపై కాదు. సౌష్ఠవానికి సరిపోయే ఉపరితలం ఎంచుకుంటే E ఒక్క వాక్యంలో వస్తుంది.",
  "p.q":"ఆవేశం q (తీగకు మీటరుకు, పలకకు m² కు)","p.r":"కేంద్రం (లేదా తీగ, పలక) నుండి దూరం r",
  "ex.sphere":"⚪ ఆవేశిత లోహ గోళం (పాఠశాల ప్రయోగశాల)","ex.wire":"〰️ పొడవాటి ఆవేశిత తీగ","ex.sheet":"📄 పెద్ద ఆవేశిత పలక","ex.cage":"🚗 పిడుగులో కారు (బోలు వాహకం)",
  "v.q.sphere":"గోళంపై ఆవేశం","v.q.wire":"మీటరుకు ఆవేశం λ","v.q.sheet":"m² కు ఆవేశం σ","v.q.cage":"కారు బాడీపై ఆవేశం",
  "v.enc":"గాసియన్ ఉపరితలం లోపలి ఆవేశం","v.flux":"విద్యుత్ అభివాహం Φ","v.E":"r వద్ద క్షేత్ర తీవ్రత E","v.dir":"క్షేత్ర దిశ","v.F":"1 nC పరీక్ష ఆవేశంపై బలం",
  "c.out":"బయటికి","c.in":"లోపలికి","c.none":"క్షేత్రం లేదు",
  "t1.pt":"బయట క్షేత్రం మొత్తం {q} µC కేంద్రంలోనే ఉన్నట్లు ఉంటుంది: r = {r} m వద్ద E = kq/r² = {E} V/m.",
  "t1.in":"r = {r} m వద్ద గాసియన్ ఉపరితలం లోహం లోపల ఉంది: ఆవేశం బయటి ఉపరితలంపై ఉంటుంది, లోపల ఆవేశం లేదు, కాబట్టి Φ = 0, E = 0.",
  "t1.wire":"λ = {q} µC/m గల పొడవాటి తీగకు: r = {r} m వద్ద E = λ/(2πε₀r) = {E} V/m. r రెట్టింపైతే E సగం.",
  "t1.sheet":"σ = {q} µC/m² గల పెద్ద పలక E = σ/(2ε₀) = {E} V/m ఇస్తుంది, ఏ దూరంలోనైనా అదే (ఇక్కడ r = {r} m).",
  "t2":"గాస్ నియమం: సంవృత ఉపరితలం నుండి బయటికి వచ్చే అభివాహం Φ = qᵢₙ/ε₀ = {F} N·m²/C. పెద్ద ఉపరితలం అవే క్షేత్ర రేఖలను పట్టుకుంటుంది, కాబట్టి అభివాహం మారదు.",
  "t3":"అడగండి: గాసియన్ ఉపరితలం లోపల ఆవేశం లేకపోతే, దానిపై అన్నిచోట్లా E సున్నా కావాలా? (కాదు. మొత్తం అభివాహం మాత్రమే సున్నా: లోపలికి వచ్చిన రేఖలు బయటికీ వెళ్తాయి.)",
  "t4.sphere":"ఆవేశిత లోహ గోళం తన ఆవేశం మొత్తాన్ని బయటి ఉపరితలంపై ఉంచుతుంది. లోపల ప్రతి బిందువు వద్ద E = 0; బయట కేంద్రంలో ఉన్న బిందు ఆవేశంలా పనిచేస్తుంది.",
  "t4.wire":"పొడవాటి ఆవేశిత తీగ చుట్టూ క్షేత్ర రేఖలు సమతల వృత్తంలో విస్తరిస్తాయి, కాబట్టి E ∝ 1/r, 1/r² కాదు. ఇదే ఆలోచన ప్రయోగశాలలోని ఆవేశిత కడ్డీ దగ్గర క్షేత్రాన్ని ఇస్తుంది.",
  "t4.sheet":"పెద్ద ఆవేశిత పలక దగ్గర రేఖలు సమాంతరంగా ఉంటాయి, కాబట్టి దూరంతో E తగ్గదు. వ్యతిరేక ఆవేశాల రెండు పలకలు కెపాసిటర్ అవుతాయి, వాటి మధ్య E = σ/ε₀.",
  "t4.cage":"కారు లోహపు బాడీ బోలు వాహకం: పిడుగు ఆవేశం బయటే ఉంటుంది, లోపల E = 0, కాబట్టి లోపలి వారు సురక్షితం. కిటికీలు మూసి ఉంచండి, లోహ భాగాలను తాకకండి. తుఫానులో కారు లేదా భవనంలో ఉండండి, చెట్టు కింద ఎప్పుడూ వద్దు.",
  "q1.sphere":"బోర్డుపై: 0.1 m వ్యాసార్థం గల లోహ గోళంపై {q} µC ఆవేశం ఉంది. దాని కేంద్రం నుండి {r} m వద్ద క్షేత్రం కనుగొనండి.",
  "q1.cage":"బోర్డుపై: కారు బాడీ (వ్యాసార్థం సుమారు 1.5 m) పై పిడుగు వల్ల {q} µC ఆవేశం వచ్చింది. దాని కేంద్రం నుండి {r} m వద్ద క్షేత్రం కనుగొనండి.",
  "q1.wire":"బోర్డుపై: పొడవాటి తీగపై మీటరుకు {q} µC ఆవేశం ఉంది. దాని నుండి {r} m వద్ద క్షేత్రం కనుగొనండి.",
  "q1.sheet":"బోర్డుపై: పెద్ద పలకపై m² కు {q} µC ఆవేశం ఉంది. దాని నుండి {r} m వద్ద క్షేత్రం కనుగొనండి.",
  "q2":"{q} µC ఆవేశం ఒక మూసిన పెట్టె లోపల ఉంది. పెట్టె నుండి బయటికి వచ్చే మొత్తం విద్యుత్ అభివాహం కనుగొనండి.",
  "q3":"పొడవాటి సరళ తీగపై మీటరుకు {l} µC ఆవేశం ఉంది. దాని నుండి {r} m వద్ద క్షేత్రం కనుగొనండి.",
  "q4":"పెద్ద సమతల పలకపై m² కు {s} µC ఆవేశం ఉంది. దాని దగ్గర క్షేత్రం కనుగొనండి.",
  "s1":"అదే సౌష్ఠవం గల గాసియన్ ఉపరితలం ఎంచుకోండి: దానిపై అన్నిచోట్లా E సమానం",
  "s1in":"గాసియన్ ఉపరితలం లోహం లోపల ఉంది, అక్కడ ఆవేశం ఆవరించబడలేదు",
  "c.gs":"గాసియన్ ఉపరితలం","c.zero":"లోపల E = 0","c.graph":"దూరం r తో క్షేత్రం E","c.inside":"లోహ కవచం లోపల","c.in0":"లోపల",
  "c.ex.sphere":"ఆవేశిత గోళం","c.ex.wire":"పొడవాటి ఆవేశిత తీగ","c.ex.sheet":"ఆవేశిత పలక","c.ex.cage":"పిడుగులో కారు"
 },
 ta:{
   "sw.neg":"எதிர்","sw.pos":"நேர்","sw.vm":"V/m (மீட்டருக்கு வோல்ட்: அந்த இடத்தில் மின் தள்ளல் எவ்வளவு வலுவானது)","sw.in_sphere":"0.1 m ஆரம் கொண்ட உலோகப் பந்தில் {q} µC (மைக்ரோகூலூம்: கூலூமில் பத்து லட்சத்தில் ஒரு பங்கு, மின்னூட்டத்தின் அலகு) {sg} மின்னூட்டம் உள்ளது. அதன் மையத்திலிருந்து {R} m தொலைவில் புலத்தைச் சோதிக்கிறோம்.","sw.in_wire":"நீண்ட கம்பியின் ஒவ்வொரு மீட்டரிலும் {q} µC (மைக்ரோகூலூம்: கூலூமில் பத்து லட்சத்தில் ஒரு பங்கு, மின்னூட்டத்தின் அலகு) {sg} மின்னூட்டம் உள்ளது. அதிலிருந்து {R} m தொலைவில் புலத்தைச் சோதிக்கிறோம்.","sw.in_sheet":"பெரிய தட்டையான தகட்டின் ஒவ்வொரு சதுர மீட்டரிலும் {q} µC (மைக்ரோகூலூம்: கூலூமில் பத்து லட்சத்தில் ஒரு பங்கு, மின்னூட்டத்தின் அலகு) {sg} மின்னூட்டம் உள்ளது. {R} m தொலைவில் சோதிக்கிறோம்.","sw.in_cage":"மின்னல் காரின் உலோக உடலின் மீது {q} µC (மைக்ரோகூலூம்: கூலூமில் பத்து லட்சத்தில் ஒரு பங்கு, மின்னூட்டத்தின் அலகு) கொட்டுகிறது (காரின் மையத்திலிருந்து சுமார் 1.5 m). மையத்திலிருந்து {R} m தொலைவில் சோதிக்கிறோம்.","sw.bubble":"அந்த இடத்தைச் சுற்றி மூடிய ஒரு <b>குமிழியை</b> (தங்க நிற காஸ் பரப்பு) கற்பனை செய். <b>காஸ் விதி</b>: அதிலிருந்து வெளியே நீளும் புலக் கோடுகள் குமிழியின் <b>உள்ளே</b> உள்ள மின்னூட்டத்தை மட்டுமே சார்ந்தவை.","sw.none":"மின்னூட்டம் இல்லையென்றால் புலக் கோடுகள் இல்லை: புலம் 0.","sw.inBall":"{R} m என்பது உலோகப் பந்தின் <b>உள்ளே</b> உள்ளது. மின்னூட்டம் முழுவதும் வெளித்தோலில் இருக்கிறது, எனவே இங்குள்ள குமிழியில் மின்னூட்டம் இல்லை: உள்ளே புலம் <b>0</b>.","sw.inCage":"{R} m என்பது உலோக உடலின் <b>உள்ளே</b> உள்ளது. மின்னூட்டம் முழுவதும் வெளித்தோலில் இருக்கிறது, எனவே இங்குள்ள குமிழியில் மின்னூட்டம் இல்லை: உள்ளே புலம் <b>0</b>. அதனால்தான் காருக்குள் இருப்பவர்கள் பாதுகாப்பாக இருக்கிறார்கள்.","sw.wire":"புலம் = 17,980 × மீட்டருக்கு மின்னூட்டம் ÷ தொலைவு = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>. இருமடங்கு தொலைவில் பாதி.","sw.sheet":"புலம் = 56,497 × சதுர மீட்டருக்கு மின்னூட்டம் = 56,497 × {q} {e} <b>{E} {vm}</b>. இது <b>எந்தத் தொலைவிலும் ஒன்றே</b>, ஏனெனில் கோடுகள் நேராகச் செல்கின்றன, ஒருபோதும் விரிவதில்லை.","sw.point":"வெளியே, மின்னூட்டம் முழுவதும் மையத்தில் இருப்பது போலச் செயல்படுகிறது. புலம் = 8,990 × மின்னூட்டம் ÷ (தொலைவு × தொலைவு) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>.","sw.spark":"சுமார் 3,000,000 V/m-க்கு மேல் காற்றில் தீப்பொறிகள் எழும், எனவே இவ்வளவு மின்னூட்டம் தீப்பொறிகளாகக் கசிந்துவிடும்: இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.outw":"புலம் <b>வெளிநோக்கி</b> உள்ளது, ஏனெனில் மின்னூட்டம் {sg}.","sw.inw":"புலம் <b>உள்நோக்கி</b> உள்ளது, ஏனெனில் மின்னூட்டம் {sg}.","sw.storm":"இடியுடன் கூடிய புயலில் காரிலோ கட்டடத்திலோ தஞ்சம் புகு, மரத்தின் கீழ் ஒருபோதும் வேண்டாம், உலோகப் பாகங்களைத் தொடாதே.","sw.trySheet":"முயன்று பார்: தொலைவு நழுவியை நகர்த்தி, வரைபடத்தில் தங்க நிற V/m மதிப்பு மாறாமல் இருப்பதைப் பார்.","sw.tryD":"முயன்று பார்: தொலைவு நழுவியை நகர்த்தி, வரைபடத்தில் தங்க நிற V/m மதிப்பு மாறுவதைப் பார்.",
  "name":"மின்பாயம், காஸ் விதி",
  "fsub":"எந்த மூடிய பரப்பிலிருந்தும் வெளியேறும் மொத்த மின்பாயம் = உள்ளே உள்ள மின்னூட்டம் ÷ ε₀ (ε₀ = 8.85 × 10⁻¹² C²/N·m²); சமச்சீர் பரப்பைக் கொண்டு கோளம், நீண்ட கம்பி, பெரிய தகடு ஆகியவற்றின் E கிடைக்கிறது",
  "idea":"ஒரு மின்னூட்டத்தைச் சுற்றி கற்பனையான மூடிய பரப்பு (காஸியன் பரப்பு) வரையுங்கள். வெளியே செல்லும் புலக்கோடுகளை எண்ணுங்கள்: அந்த மொத்தம், அதாவது பாயம், உள்ளே உள்ள மின்னூட்டத்தை மட்டுமே சார்ந்தது, பரப்பின் அளவோ வடிவமோ அல்ல. சமச்சீருக்குப் பொருந்தும் பரப்பைத் தேர்ந்தால் E ஒரே வரியில் கிடைக்கும்.",
  "p.q":"மின்னூட்டம் q (கம்பிக்கு மீட்டருக்கு, தகட்டுக்கு m² க்கு)","p.r":"மையம் (அல்லது கம்பி, தகடு) இலிருந்து தொலைவு r",
  "ex.sphere":"⚪ மின்னூட்டம் பெற்ற உலோகக் கோளம் (பள்ளி ஆய்வகம்)","ex.wire":"〰️ நீண்ட மின்னூட்டக் கம்பி","ex.sheet":"📄 பெரிய மின்னூட்டத் தகடு","ex.cage":"🚗 மின்னலில் கார் (உள்ளீடற்ற கடத்தி)",
  "v.q.sphere":"கோளத்தின் மின்னூட்டம்","v.q.wire":"மீட்டருக்கு மின்னூட்டம் λ","v.q.sheet":"m² க்கு மின்னூட்டம் σ","v.q.cage":"கார் உடலின் மின்னூட்டம்",
  "v.enc":"காஸியன் பரப்புக்குள் உள்ள மின்னூட்டம்","v.flux":"மின்பாயம் Φ","v.E":"r இல் புல வலிமை E","v.dir":"புலத்தின் திசை","v.F":"1 nC சோதனை மின்னூட்டத்தின் மீது விசை",
  "c.out":"வெளிநோக்கி","c.in":"உள்நோக்கி","c.none":"புலம் இல்லை",
  "t1.pt":"வெளியே, மொத்த {q} µC உம் மையத்தில் இருப்பது போலப் புலம் அமையும்: r = {r} m இல் E = kq/r² = {E} V/m.",
  "t1.in":"r = {r} m இல் காஸியன் பரப்பு உலோகத்துக்குள் உள்ளது: மின்னூட்டம் வெளிப் பரப்பில் இருக்கும், உள்ளே மின்னூட்டம் இல்லை, எனவே Φ = 0, E = 0.",
  "t1.wire":"λ = {q} µC/m உள்ள நீண்ட கம்பிக்கு: r = {r} m இல் E = λ/(2πε₀r) = {E} V/m. r இரட்டிப்பானால் E பாதி.",
  "t1.sheet":"σ = {q} µC/m² உள்ள பெரிய தகடு E = σ/(2ε₀) = {E} V/m தருகிறது, எந்தத் தொலைவிலும் அதே (இங்கு r = {r} m).",
  "t2":"காஸ் விதி: மூடிய பரப்பிலிருந்து வெளியேறும் பாயம் Φ = qᵢₙ/ε₀ = {F} N·m²/C. பெரிய பரப்பு அதே புலக்கோடுகளைப் பிடிக்கும், எனவே பாயம் மாறாது.",
  "t3":"கேளுங்கள்: காஸியன் பரப்புக்குள் மின்னூட்டம் இல்லையென்றால் அதன் மீது எல்லா இடத்திலும் E சுழியா? (இல்லை. மொத்தப் பாயம் மட்டுமே சுழி: உள்ளே வரும் கோடுகள் வெளியேயும் செல்லும்.)",
  "t4.sphere":"மின்னூட்டம் பெற்ற உலோகக் கோளம் தன் மின்னூட்டம் முழுவதையும் வெளிப் பரப்பில் வைக்கிறது. உள்ளே எல்லாப் புள்ளியிலும் E = 0; வெளியே மையத்தில் உள்ள புள்ளி மின்னூட்டம் போலச் செயல்படுகிறது.",
  "t4.wire":"நீண்ட மின்னூட்டக் கம்பியைச் சுற்றிப் புலக்கோடுகள் தட்டையான வட்டத்தில் பரவுகின்றன, எனவே E ∝ 1/r, 1/r² அல்ல. இதே கருத்து ஆய்வகத்தில் மின்னூட்டம் பெற்ற கோலின் அருகே உள்ள புலத்தைத் தருகிறது.",
  "t4.sheet":"பெரிய மின்னூட்டத் தகட்டின் அருகே கோடுகள் இணையாக இருக்கும், எனவே தொலைவுடன் E குறையாது. எதிர் மின்னூட்டம் கொண்ட இரு தகடுகள் மின்தேக்கி ஆகும், அவற்றுக்கு இடையே E = σ/ε₀.",
  "t4.cage":"காரின் உலோக உடல் ஓர் உள்ளீடற்ற கடத்தி: மின்னலின் மின்னூட்டம் வெளியே இருக்கும், உள்ளே E = 0, எனவே உள்ளே இருப்பவர்கள் பாதுகாப்பாக இருப்பர். சன்னல்களை மூடி வையுங்கள், உலோகப் பகுதிகளைத் தொடாதீர்கள். புயலில் காரில் அல்லது கட்டடத்தில் இருங்கள், மரத்தடியில் ஒருபோதும் வேண்டாம்.",
  "q1.sphere":"பலகையில்: 0.1 m ஆரமுள்ள உலோகக் கோளத்தில் {q} µC மின்னூட்டம் உள்ளது. அதன் மையத்திலிருந்து {r} m இல் புலத்தைக் காண்க.",
  "q1.cage":"பலகையில்: கார் உடல் (ஆரம் சுமார் 1.5 m) மின்னலால் {q} µC மின்னூட்டம் பெறுகிறது. அதன் மையத்திலிருந்து {r} m இல் புலத்தைக் காண்க.",
  "q1.wire":"பலகையில்: நீண்ட கம்பியில் மீட்டருக்கு {q} µC மின்னூட்டம் உள்ளது. அதிலிருந்து {r} m இல் புலத்தைக் காண்க.",
  "q1.sheet":"பலகையில்: பெரிய தகட்டில் m² க்கு {q} µC மின்னூட்டம் உள்ளது. அதிலிருந்து {r} m இல் புலத்தைக் காண்க.",
  "q2":"{q} µC மின்னூட்டம் ஒரு மூடிய பெட்டிக்குள் உள்ளது. பெட்டியிலிருந்து வெளியேறும் மொத்த மின்பாயத்தைக் காண்க.",
  "q3":"நீண்ட நேரான கம்பியில் மீட்டருக்கு {l} µC மின்னூட்டம் உள்ளது. அதிலிருந்து {r} m இல் புலத்தைக் காண்க.",
  "q4":"பெரிய தட்டையான தகட்டில் m² க்கு {s} µC மின்னூட்டம் உள்ளது. அதன் அருகே புலத்தைக் காண்க.",
  "s1":"அதே சமச்சீர் உள்ள காஸியன் பரப்பைத் தேர்ந்தெடுங்கள்: அதன் மீது எங்கும் E சமம்",
  "s1in":"காஸியன் பரப்பு உலோகத்துக்குள் உள்ளது, அங்கு மின்னூட்டம் அடைக்கப்படவில்லை",
  "c.gs":"காஸியன் பரப்பு","c.zero":"உள்ளே E = 0","c.graph":"தொலைவு r உடன் புலம் E","c.inside":"உலோக ஓட்டுக்குள்","c.in0":"உள்ளே",
  "c.ex.sphere":"மின்னூட்டக் கோளம்","c.ex.wire":"நீண்ட மின்னூட்டக் கம்பி","c.ex.sheet":"மின்னூட்டத் தகடு","c.ex.cage":"மின்னலில் கார்"
 },
 kn:{
   "sw.neg":"ಋಣ","sw.pos":"ಧನ","sw.vm":"V/m (ಪ್ರತಿ ಮೀಟರ್‌ಗೆ ವೋಲ್ಟ್: ಆ ಸ್ಥಳದಲ್ಲಿ ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ)","sw.in_sphere":"0.1 m ತ್ರಿಜ್ಯದ ಲೋಹದ ಚೆಂಡಿನ ಮೇಲೆ {q} µC (ಮೈಕ್ರೋಕೂಲಂ: ಕೂಲಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ, ಆವೇಶದ ಏಕಮಾನ) {sg} ಆವೇಶ ಇದೆ. ಅದರ ಕೇಂದ್ರದಿಂದ {R} m ದೂರದಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.in_wire":"ಉದ್ದ ತಂತಿಯ ಪ್ರತಿ ಮೀಟರ್ ಮೇಲೆ {q} µC (ಮೈಕ್ರೋಕೂಲಂ: ಕೂಲಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ, ಆವೇಶದ ಏಕಮಾನ) {sg} ಆವೇಶ ಇದೆ. ಅದರಿಂದ {R} m ದೂರದಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.in_sheet":"ದೊಡ್ಡ ಚಪ್ಪಟೆ ಹಾಳೆಯ ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಮೇಲೆ {q} µC (ಮೈಕ್ರೋಕೂಲಂ: ಕೂಲಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ, ಆವೇಶದ ಏಕಮಾನ) {sg} ಆವೇಶ ಇದೆ. {R} m ದೂರದಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.in_cage":"ಸಿಡಿಲು ಕಾರಿನ ಲೋಹದ ಕವಚದ ಮೇಲೆ {q} µC (ಮೈಕ್ರೋಕೂಲಂ: ಕೂಲಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ, ಆವೇಶದ ಏಕಮಾನ) ಸುರಿಯುತ್ತದೆ (ಕಾರಿನ ಕೇಂದ್ರದಿಂದ ಸುಮಾರು 1.5 m). ಕೇಂದ್ರದಿಂದ {R} m ದೂರದಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.bubble":"ಆ ಸ್ಥಳದ ಸುತ್ತ ಮುಚ್ಚಿದ ಒಂದು <b>ಗುಳ್ಳೆ</b> (ಚಿನ್ನದ ಬಣ್ಣದ ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ) ಕಲ್ಪಿಸಿಕೊ. <b>ಗಾಸ್ ನಿಯಮ</b>: ಅದರಿಂದ ಹೊರಬರುವ ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ಗುಳ್ಳೆಯ <b>ಒಳಗಿನ</b> ಆವೇಶವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸುತ್ತವೆ.","sw.none":"ಆವೇಶ ಇಲ್ಲದಿದ್ದರೆ ಕ್ಷೇತ್ರ ರೇಖೆಗಳಿಲ್ಲ: ಕ್ಷೇತ್ರ 0.","sw.inBall":"{R} m ಎಂಬುದು ಲೋಹದ ಚೆಂಡಿನ <b>ಒಳಗೆ</b> ಇದೆ. ಆವೇಶವೆಲ್ಲ ಹೊರಗಿನ ಪದರದ ಮೇಲೆ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿನ ಗುಳ್ಳೆಯಲ್ಲಿ ಆವೇಶವಿಲ್ಲ: ಒಳಗೆ ಕ್ಷೇತ್ರ <b>0</b>.","sw.inCage":"{R} m ಎಂಬುದು ಲೋಹದ ಕವಚದ <b>ಒಳಗೆ</b> ಇದೆ. ಆವೇಶವೆಲ್ಲ ಹೊರಗಿನ ಪದರದ ಮೇಲೆ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿನ ಗುಳ್ಳೆಯಲ್ಲಿ ಆವೇಶವಿಲ್ಲ: ಒಳಗೆ ಕ್ಷೇತ್ರ <b>0</b>. ಅದಕ್ಕೇ ಕಾರಿನೊಳಗಿನ ಜನರು ಸುರಕ್ಷಿತ.","sw.wire":"ಕ್ಷೇತ್ರ = 17,980 × ಪ್ರತಿ ಮೀಟರ್ ಆವೇಶ ÷ ದೂರ = 17,980 × {q} ÷ {R} {e} <b>{E} {vm}</b>. ಎರಡು ಪಟ್ಟು ದೂರದಲ್ಲಿ ಅರ್ಧ.","sw.sheet":"ಕ್ಷೇತ್ರ = 56,497 × ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಆವೇಶ = 56,497 × {q} {e} <b>{E} {vm}</b>. ಇದು <b>ಯಾವ ದೂರದಲ್ಲೂ ಒಂದೇ</b>, ಏಕೆಂದರೆ ರೇಖೆಗಳು ನೇರವಾಗಿ ಹೋಗುತ್ತವೆ, ಎಂದೂ ಹರಡುವುದಿಲ್ಲ.","sw.point":"ಹೊರಗೆ, ಆವೇಶವೆಲ್ಲ ಕೇಂದ್ರದಲ್ಲಿ ಇರುವಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಕ್ಷೇತ್ರ = 8,990 × ಆವೇಶ ÷ (ದೂರ × ದೂರ) = 8,990 × {q} ÷ ({R} × {R}) {e} <b>{E} {vm}</b>.","sw.spark":"ಸುಮಾರು 3,000,000 V/m ಗಿಂತ ಹೆಚ್ಚಿನಲ್ಲಿ ಗಾಳಿಯಲ್ಲಿ ಕಿಡಿಗಳು ಹಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಇಷ್ಟು ಆವೇಶ ಕಿಡಿಗಳಾಗಿ ಸೋರಿಹೋಗುತ್ತದೆ: ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.outw":"ಕ್ಷೇತ್ರ <b>ಹೊರಮುಖವಾಗಿ</b> ಇದೆ, ಏಕೆಂದರೆ ಆವೇಶ {sg}.","sw.inw":"ಕ್ಷೇತ್ರ <b>ಒಳಮುಖವಾಗಿ</b> ಇದೆ, ಏಕೆಂದರೆ ಆವೇಶ {sg}.","sw.storm":"ಗುಡುಗು ಸಹಿತ ಮಳೆಯಲ್ಲಿ ಕಾರಿನಲ್ಲಿ ಅಥವಾ ಕಟ್ಟಡದಲ್ಲಿ ಆಶ್ರಯ ಪಡೆ, ಮರದ ಕೆಳಗೆ ಎಂದೂ ಬೇಡ, ಲೋಹದ ಭಾಗಗಳನ್ನು ಮುಟ್ಟಬೇಡ.","sw.trySheet":"ಪ್ರಯತ್ನಿಸು: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗ್ರಾಫ್‌ನ ಚಿನ್ನದ V/m ಮೌಲ್ಯ ಬದಲಾಗದೆ ಇರುವುದನ್ನು ನೋಡು.","sw.tryD":"ಪ್ರಯತ್ನಿಸು: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗ್ರಾಫ್‌ನ ಚಿನ್ನದ V/m ಮೌಲ್ಯ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ವಿದ್ಯುತ್ ಅಭಿವಾಹ ಮತ್ತು ಗಾಸ್ ನಿಯಮ",
  "fsub":"ಯಾವುದೇ ಮುಚ್ಚಿದ ಮೇಲ್ಮೈಯಿಂದ ಹೊರಬರುವ ಒಟ್ಟು ವಿದ್ಯುತ್ ಅಭಿವಾಹ = ಒಳಗಿನ ಆವೇಶ ÷ ε₀ (ε₀ = 8.85 × 10⁻¹² C²/N·m²); ಸಮಮಿತಿಯ ಮೇಲ್ಮೈಯಿಂದ ಗೋಳ, ಉದ್ದ ತಂತಿ, ದೊಡ್ಡ ಹಾಳೆಯ E ಸಿಗುತ್ತದೆ",
  "idea":"ಆವೇಶದ ಸುತ್ತ ಒಂದು ಕಾಲ್ಪನಿಕ ಮುಚ್ಚಿದ ಮೇಲ್ಮೈ (ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ) ಎಳೆಯಿರಿ. ಹೊರಹೋಗುವ ಕ್ಷೇತ್ರ ರೇಖೆಗಳನ್ನು ಎಣಿಸಿ: ಆ ಒಟ್ಟು, ಅಂದರೆ ಅಭಿವಾಹ, ಒಳಗಿನ ಆವೇಶವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸುತ್ತದೆ, ಮೇಲ್ಮೈಯ ಗಾತ್ರ ಅಥವಾ ಆಕಾರವನ್ನಲ್ಲ. ಸಮಮಿತಿಗೆ ಹೊಂದುವ ಮೇಲ್ಮೈ ಆರಿಸಿದರೆ E ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ಸಿಗುತ್ತದೆ.",
  "p.q":"ಆವೇಶ q (ತಂತಿಗೆ ಪ್ರತಿ ಮೀಟರ್, ಹಾಳೆಗೆ ಪ್ರತಿ m²)","p.r":"ಕೇಂದ್ರದಿಂದ (ಅಥವಾ ತಂತಿ, ಹಾಳೆಯಿಂದ) ದೂರ r",
  "ex.sphere":"⚪ ಆವೇಶಿತ ಲೋಹದ ಗೋಳ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.wire":"〰️ ಉದ್ದವಾದ ಆವೇಶಿತ ತಂತಿ","ex.sheet":"📄 ದೊಡ್ಡ ಆವೇಶಿತ ಹಾಳೆ","ex.cage":"🚗 ಸಿಡಿಲಿನಲ್ಲಿ ಕಾರು (ಟೊಳ್ಳು ವಾಹಕ)",
  "v.q.sphere":"ಗೋಳದ ಮೇಲಿನ ಆವೇಶ","v.q.wire":"ಪ್ರತಿ ಮೀಟರ್ ಆವೇಶ λ","v.q.sheet":"ಪ್ರತಿ m² ಆವೇಶ σ","v.q.cage":"ಕಾರಿನ ದೇಹದ ಮೇಲಿನ ಆವೇಶ",
  "v.enc":"ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ ಒಳಗಿನ ಆವೇಶ","v.flux":"ವಿದ್ಯುತ್ ಅಭಿವಾಹ Φ","v.E":"r ನಲ್ಲಿ ಕ್ಷೇತ್ರದ ತೀವ್ರತೆ E","v.dir":"ಕ್ಷೇತ್ರದ ದಿಕ್ಕು","v.F":"1 nC ಪರೀಕ್ಷಾ ಆವೇಶದ ಮೇಲೆ ಬಲ",
  "c.out":"ಹೊರಮುಖವಾಗಿ","c.in":"ಒಳಮುಖವಾಗಿ","c.none":"ಕ್ಷೇತ್ರವಿಲ್ಲ",
  "t1.pt":"ಹೊರಗೆ, ಒಟ್ಟು {q} µC ಕೇಂದ್ರದಲ್ಲೇ ಇದ್ದಂತೆ ಕ್ಷೇತ್ರವಿರುತ್ತದೆ: r = {r} m ನಲ್ಲಿ E = kq/r² = {E} V/m.",
  "t1.in":"r = {r} m ನಲ್ಲಿ ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ ಲೋಹದ ಒಳಗಿದೆ: ಆವೇಶ ಹೊರಮೇಲ್ಮೈಯಲ್ಲಿರುತ್ತದೆ, ಒಳಗೆ ಆವೇಶವಿಲ್ಲ, ಆದ್ದರಿಂದ Φ = 0, E = 0.",
  "t1.wire":"λ = {q} µC/m ಇರುವ ಉದ್ದ ತಂತಿಗೆ: r = {r} m ನಲ್ಲಿ E = λ/(2πε₀r) = {E} V/m. r ಎರಡರಷ್ಟಾದರೆ E ಅರ್ಧ.",
  "t1.sheet":"σ = {q} µC/m² ಇರುವ ದೊಡ್ಡ ಹಾಳೆ E = σ/(2ε₀) = {E} V/m ನೀಡುತ್ತದೆ, ಯಾವ ದೂರದಲ್ಲೂ ಅದೇ (ಇಲ್ಲಿ r = {r} m).",
  "t2":"ಗಾಸ್ ನಿಯಮ: ಮುಚ್ಚಿದ ಮೇಲ್ಮೈಯಿಂದ ಹೊರಬರುವ ಅಭಿವಾಹ Φ = qᵢₙ/ε₀ = {F} N·m²/C. ದೊಡ್ಡ ಮೇಲ್ಮೈ ಅದೇ ಕ್ಷೇತ್ರ ರೇಖೆಗಳನ್ನು ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಭಿವಾಹ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ ಒಳಗೆ ಆವೇಶವಿಲ್ಲದಿದ್ದರೆ ಅದರ ಮೇಲೆ ಎಲ್ಲೆಡೆ E ಸೊನ್ನೆಯೇ? (ಇಲ್ಲ. ಒಟ್ಟು ಅಭಿವಾಹ ಮಾತ್ರ ಸೊನ್ನೆ: ಒಳಬರುವ ರೇಖೆಗಳು ಹೊರಗೂ ಹೋಗುತ್ತವೆ.)",
  "t4.sphere":"ಆವೇಶಿತ ಲೋಹದ ಗೋಳ ತನ್ನ ಎಲ್ಲ ಆವೇಶವನ್ನು ಹೊರಮೇಲ್ಮೈಯಲ್ಲಿ ಇಡುತ್ತದೆ. ಒಳಗೆ ಪ್ರತಿ ಬಿಂದುವಿನಲ್ಲಿ E = 0; ಹೊರಗೆ ಕೇಂದ್ರದಲ್ಲಿರುವ ಬಿಂದು ಆವೇಶದಂತೆ ವರ್ತಿಸುತ್ತದೆ.",
  "t4.wire":"ಉದ್ದ ಆವೇಶಿತ ತಂತಿಯ ಸುತ್ತ ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ಸಮತಲ ವೃತ್ತದಲ್ಲಿ ಹರಡುತ್ತವೆ, ಆದ್ದರಿಂದ E ∝ 1/r, 1/r² ಅಲ್ಲ. ಇದೇ ಕಲ್ಪನೆ ಪ್ರಯೋಗಾಲಯದ ಆವೇಶಿತ ಸರಳಿನ ಬಳಿಯ ಕ್ಷೇತ್ರವನ್ನು ನೀಡುತ್ತದೆ.",
  "t4.sheet":"ದೊಡ್ಡ ಆವೇಶಿತ ಹಾಳೆಯ ಬಳಿ ರೇಖೆಗಳು ಸಮಾಂತರ, ಆದ್ದರಿಂದ ದೂರದೊಂದಿಗೆ E ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ. ವಿರುದ್ಧ ಆವೇಶದ ಎರಡು ಹಾಳೆಗಳು ಧಾರಕವಾಗುತ್ತವೆ, ಅವುಗಳ ನಡುವೆ E = σ/ε₀.",
  "t4.cage":"ಕಾರಿನ ಲೋಹದ ದೇಹ ಟೊಳ್ಳು ವಾಹಕ: ಸಿಡಿಲಿನ ಆವೇಶ ಹೊರಗೇ ಇರುತ್ತದೆ, ಒಳಗೆ E = 0, ಆದ್ದರಿಂದ ಒಳಗಿರುವವರು ಸುರಕ್ಷಿತ. ಕಿಟಕಿಗಳನ್ನು ಮುಚ್ಚಿಡಿ, ಲೋಹದ ಭಾಗಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ. ಬಿರುಗಾಳಿಯಲ್ಲಿ ಕಾರು ಅಥವಾ ಕಟ್ಟಡದಲ್ಲಿರಿ, ಮರದ ಕೆಳಗೆ ಎಂದಿಗೂ ಬೇಡ.",
  "q1.sphere":"ಫಲಕದಲ್ಲಿ: 0.1 m ತ್ರಿಜ್ಯದ ಲೋಹದ ಗೋಳದಲ್ಲಿ {q} µC ಆವೇಶವಿದೆ. ಅದರ ಕೇಂದ್ರದಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cage":"ಫಲಕದಲ್ಲಿ: ಕಾರಿನ ದೇಹ (ತ್ರಿಜ್ಯ ಸುಮಾರು 1.5 m) ಸಿಡಿಲಿನಿಂದ {q} µC ಆವೇಶ ಪಡೆಯುತ್ತದೆ. ಅದರ ಕೇಂದ್ರದಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.wire":"ಫಲಕದಲ್ಲಿ: ಉದ್ದ ತಂತಿಯಲ್ಲಿ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ {q} µC ಆವೇಶವಿದೆ. ಅದರಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.sheet":"ಫಲಕದಲ್ಲಿ: ದೊಡ್ಡ ಹಾಳೆಯಲ್ಲಿ ಪ್ರತಿ m² ಗೆ {q} µC ಆವೇಶವಿದೆ. ಅದರಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{q} µC ಆವೇಶ ಒಂದು ಮುಚ್ಚಿದ ಪೆಟ್ಟಿಗೆಯೊಳಗಿದೆ. ಪೆಟ್ಟಿಗೆಯಿಂದ ಹೊರಬರುವ ಒಟ್ಟು ವಿದ್ಯುತ್ ಅಭಿವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಉದ್ದ ನೇರ ತಂತಿಯಲ್ಲಿ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ {l} µC ಆವೇಶವಿದೆ. ಅದರಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ದೊಡ್ಡ ಸಮತಟ್ಟಾದ ಹಾಳೆಯಲ್ಲಿ ಪ್ರತಿ m² ಗೆ {s} µC ಆವೇಶವಿದೆ. ಅದರ ಬಳಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1":"ಅದೇ ಸಮಮಿತಿಯ ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ ಆರಿಸಿ: ಅದರ ಮೇಲೆ ಎಲ್ಲೆಡೆ E ಸಮ",
  "s1in":"ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ ಲೋಹದ ಒಳಗಿದೆ, ಅಲ್ಲಿ ಯಾವ ಆವೇಶವೂ ಆವರಿಸಿಲ್ಲ",
  "c.gs":"ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ","c.zero":"ಒಳಗೆ E = 0","c.graph":"ದೂರ r ನೊಂದಿಗೆ ಕ್ಷೇತ್ರ E","c.inside":"ಲೋಹದ ಕವಚದ ಒಳಗೆ","c.in0":"ಒಳಗೆ",
  "c.ex.sphere":"ಆವೇಶಿತ ಗೋಳ","c.ex.wire":"ಉದ್ದ ಆವೇಶಿತ ತಂತಿ","c.ex.sheet":"ಆವೇಶಿತ ಹಾಳೆ","c.ex.cage":"ಸಿಡಿಲಿನಲ್ಲಿ ಕಾರು"
 }
},
kw:{
  en:{law:["gauss's law","gauss law","gaussian surface","electric flux","enclosed charge","flux of the electric field"],
    ex:{sphere:["charged sphere","metal sphere","charged ball"],wire:["long charged wire","charged wire","line charge"],sheet:["charged sheet","pillbox","plane of charge","sheet of charge"],cage:["car in lightning","faraday cage","hollow conductor","inside a car","lightning strikes a car"]},
    param:{q:["charge"],r:["distance"]},
    gb:["gauss's law","gauss law","gaussian","electric flux","faraday cage","hollow conductor"]},
  es:{law:["ley de gauss","superficie gaussiana","flujo eléctrico","carga encerrada"],
    ex:{sphere:["esfera cargada","esfera metálica"],wire:["hilo largo cargado","hilo cargado"],sheet:["lámina cargada","plano cargado"],cage:["coche bajo un rayo","jaula de faraday","conductor hueco","dentro de un coche"]},
    param:{q:["carga"],r:["distancia"]},
    gb:["ley de gauss","superficie gaussiana","flujo eléctrico","jaula de faraday","conductor hueco"]},
  hi:{law:["गाउस का नियम","गॉस का नियम","गाउसीय पृष्ठ","वैद्युत फ्लक्स","विद्युत फ्लक्स"],
    ex:{sphere:["आवेशित गोला","धातु का गोला","आवेशित गोले"],wire:["आवेशित तार","लंबा तार","लंबे तार"],sheet:["आवेशित चादर","आवेशित समतल"],cage:["बिजली गिरने","कार के भीतर","खोखला चालक","फैराडे पिंजरा"]},
    param:{q:["आवेश"],r:["दूरी"]},
    gb:["गाउस का नियम","गॉस का नियम","गाउस नियम","गाउसीय","वैद्युत फ्लक्स","विद्युत फ्लक्स","फैराडे पिंजरा","खोखला चालक"]},
  te:{law:["గాస్ నియమ","గాసియన్ ఉపరితల","విద్యుత్ అభివాహ"],
    ex:{sphere:["ఆవేశిత గోళ","లోహ గోళ"],wire:["ఆవేశిత తీగ","పొడవాటి తీగ"],sheet:["ఆవేశిత పలక","ఆవేశిత తలం"],cage:["పిడుగు","కారు లోపల","బోలు వాహక","ఫారడే పంజర"]},
    param:{q:["ఆవేశం"],r:["దూరం"]},
    gb:["గాస్ నియమ","గాసియన్","విద్యుత్ అభివాహ","ఫారడే పంజర","బోలు వాహక"]},
  ta:{law:["காஸ் விதி","காஸியன் பரப்பு","மின்பாய"],
    ex:{sphere:["மின்னூட்டக் கோள","உலோகக் கோள"],wire:["மின்னூட்டக் கம்பி","நீண்ட கம்பி"],sheet:["மின்னூட்டத் தகடு","மின்னூட்டத் தளம்"],cage:["மின்னலில் கார்","காருக்குள்","உள்ளீடற்ற கடத்தி","ஃபாரடே கூண்டு"]},
    param:{q:["மின்னூட்டம்"],r:["தொலைவு"]},
    gb:["காஸ் விதி","காஸியன்","மின்பாய","ஃபாரடே கூண்டு","உள்ளீடற்ற கடத்தி"]},
  kn:{law:["ಗಾಸ್ ನಿಯಮ","ಗಾಸಿಯನ್ ಮೇಲ್ಮೈ","ವಿದ್ಯುತ್ ಅಭಿವಾಹ"],
    ex:{sphere:["ಆವೇಶಿತ ಗೋಳ","ಲೋಹದ ಗೋಳ"],wire:["ಆವೇಶಿತ ತಂತಿ","ಉದ್ದ ತಂತಿ"],sheet:["ಆವೇಶಿತ ಹಾಳೆ","ಆವೇಶಿತ ಸಮತಲ"],cage:["ಸಿಡಿಲಿನಲ್ಲಿ ಕಾರು","ಕಾರಿನೊಳಗೆ","ಟೊಳ್ಳು ವಾಹಕ","ಫ್ಯಾರಡೆ ಪಂಜರ"]},
    param:{q:["ಆವೇಶ"],r:["ದೂರ"]},
    gb:["ಗಾಸ್ ನಿಯಮ","ಗಾಸಿಯನ್","ವಿದ್ಯುತ್ ಅಭಿವಾಹ","ಫ್ಯಾರಡೆ ಪಂಜರ","ಟೊಳ್ಳು ವಾಹಕ"]}
}
});
})(window.TB);
