// Biot–Savart & Ampère's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,exName}=TB;
const ID='biotsavart', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MU=4*Math.PI*1e-7, EARTH=50e-6;
const SH=['μ₀I ÷ 2πr','μ₀NI ÷ 2R','μ₀nI','μ₀NI ÷ 2πr (◎)','F/L = μ₀I² ÷ 2πd'], shOf=p=>Math.max(0,SH.indexOf(p&&p.shape));   // wire, loop, solenoid, toroid, two parallel wires   // unknown shape → straight wire
const IDS=['cable','speaker','bell','mri','toroid','busbar'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'cable';
const fN=F=>!isFinite(F)?'—':F>=0.01?fmt(F,3)+' N/m':F>=1e-5?fmt(F*1e3,3)+' mN/m':fmt(F*1e6,3)+' µN/m';
const fB=b=>{ const a=Math.abs(b); return !isFinite(b)?'—':a>=1?fmt(b)+' T':a>=1e-3?fmt(b*1e3)+' mT':fmt(b*1e6)+' µT'; };
const LEN=/(\d+(?:\.\d+)?)\s*(cm|mm|km|सेमी|से\.मी|मिमी|సెం\.?మీ|సెంటీమీ|మి\.?మీ|செ\.?மீ|சென்டிமீ|மி\.?மீ|ಸೆಂ\.?ಮೀ|ಸೆಂಟಿಮೀ|ಮಿ\.?ಮೀ|centímetros?|milímetros?)(?![a-z])/g;
const TURNS=/(\d+)\s*(turns?|vueltas|espiras|फेरे|फेरों|చుట్ల|చుట్టు|சுற்று|ಸುತ್ತು)/;
TB.topic({
id:ID, subj:'phy', ord:12.95, short:"B = μ₀I ÷ 2πr",
hint:["amp"],
route:[{re:'\\bbiot\\b|savart|amp[eè]re.?s? (circuital )?law|circuital|ley de amp[eè]re|μ₀|μ0|\\bmu ?0|4\\s*π\\s*[×x*]\\s*10|field (due to|of|at|near|around|inside|from|produced by) (a |an |the )?(long |straight |circular |current[- ]carrying |single )*(wire|cable|loop|conductor|power line)|cent(re|er) of (a |the )?(circular )?(loop|coil)|right[- ]hand (thumb|grip)|\\d\\s*(µt|μt)(?![a-z])|microtesla|magnetic field (under|below|near|beside|from) (an? |the )?(overhead )?power (line|cable)|campo (magnético )?(de|en el centro de|alrededor de|cerca de) (un|una|el|la) (cable|espira|conductor)', kw:'bsb', s:30}],   // Biot–Savart / Ampère words beat Electromagnets (solenoid, bell, MRI) and the motor topic's tesla boost
formula:'B = μ₀I ÷ 2πr · B = μ₀NI ÷ 2R · B = μ₀nI',
params:{ shape:{l:'p.shape',choice:SH}, I:{l:'p.I',u:'A',min:0.1,max:1000,step:0.1,kind:'amp'}, r:{l:'p.r',u:'m',min:0.005,max:20,step:0.005,kind:'length'},
         N:{l:'p.N',u:'',min:1,max:5000,step:1}, L:{l:'p.L',u:'m',min:0.02,max:3,step:0.01} },
examples:[
  {id:'cable',set:{shape:SH[0],I:200,r:10,N:1,L:1}},
  {id:'speaker',set:{shape:SH[1],I:0.5,r:0.02,N:50,L:0.02}},
  {id:'bell',set:{shape:SH[2],I:0.5,r:0.01,N:500,L:0.05}},
  {id:'mri',set:{shape:SH[2],I:600,r:0.5,N:3000,L:1.5}},
  {id:'toroid',set:{shape:SH[3],I:2,r:0.03,N:200,L:0.2}},
  {id:'busbar',set:{shape:SH[4],I:1000,r:0.1,N:1,L:1}}
],
calc(p){ const k=shOf(p), I=+p.I||0, r=Math.max(+p.r||0.005,0.005), N=Math.max(+p.N||1,1), L=Math.max(+p.L||0.02,0.02), n=N/L;
  const B=k===0||k===4?MU*I/(2*Math.PI*r):k===1?MU*N*I/(2*r):k===3?MU*N*I/(2*Math.PI*r):MU*n*I;
  return {k,B,n,E:B/EARTH,B2:k===0||k===4?B/2:2*B,F:B*I,m:N*I*Math.PI*r*r}; },
vals(p,r,ex){ const rows=[[tx('v.B'),fB(r.B)],[tx('v.E'),fmt(r.E)+' ×']];
  if(r.k===2) rows.push([tx('v.n'),fmt(r.n)+' /m']);
  if(r.k===1) rows.push([tx('v.m'),fmt(r.m,4)+' A·m²']);
  if(r.k===4) rows.push([tx('v.F'),fN(r.F)],[tx('v.att'),tx('v.attY')]);
  rows.push([tx('v.dir'),tx(r.k===0||r.k===4?'v.circ':r.k===3?'v.ring':'v.axis')]); return rows; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=idOf(ex), k=r.k, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const I=fmt(p.I), R=fmt(p.r,3), N=fmt(p.N), L=fmt(p.L), n=fmt(r.n), Bu=r.B*1e6, Bs=fmt(Bu>=1000?+Bu.toPrecision(3):Bu), Bb=fB(r.B), E=fmt(r.E);
  const home=[0,1,2,2,3,4][IDS.indexOf(id)], dev=home===k&&IDS.includes(id)?S('d'+id):S('dThis'), amp=S('amp',{I});
  const v={dev,amp,I,R,N,L,n,Bs,Bb,E};
  out.push(S('s'+k+(k>=1&&k<=3?(p.N==1?'1':'N'):''),v));
  out.push(S('field')+(k===1||k===2||k===3?' '+S('turns'):''));
  const sh=(f,x)=>S('sh',{f,eq:eq(x,Bs),Bs,bb:Bb!==Bs+' µT'?' = '+Bb:'',note:/mT/.test(Bb)?'; 1 mT = 1,000 µT':/ T$/.test(Bb)?S('noteT'):''});
  if(k===0||k===4) out.push(S('wire',{sh:sh(`0.2 × ${I} ÷ ${R}`,0.2*p.I/pr(R))})+(k===0?' '+S('twice'):''));
  else if(k===1) out.push(S('loop',{sh:sh(`0.628 × ${N} × ${I} ÷ ${R}`,0.628*p.N*p.I/pr(R))}));
  else if(k===2) out.push(S('sol',{N,L,n,e:eq(p.N/p.L,n),sh:sh(`1.26 × ${n} × ${I}`,1.26*pr(n)*p.I)}));
  else out.push(S('tor',{sh:sh(`0.2 × ${N} × ${I} ÷ ${R}`,0.2*p.N*p.I/pr(R))})+' '+S('outside'));
  if(k===4){ const F=fN(r.F); out.push(S('force',{Bs,I,F,e:eq(r.F/({'N/m':1,'mN/m':1e-3,'µN/m':1e-6}[F.split(' ')[1]]),F.split(' ')[0]),note:/mN/.test(F)?S('noteMN'):/µN/.test(F)?S('noteUN'):''})); }
  else if(r.B>50) out.push(S('strong',v));
  else out.push(S(r.E<0.01?'e0':r.E<1?'e1':'e2',v));
  if(id==='cable'||id==='busbar') out.push(S('safeCable'));
  else if(id==='mri') out.push(S('safeMri'));
  out.push(S(k===4?'tryF':k===2?'tryN':'tryI'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), o={I:fmt(p.I),r:fmt(p.r,3),N:fmt(p.N),L:fmt(p.L),n:fmt(r.n),B:fB(r.B),E:fmt(r.E),B2:fB(r.B2)};
  o.F=fN(r.F); o.m=fmt(r.m,4);
  const out=[tx(['t1w','t1l','t1s','t1t','t1p'][r.k],o),tx(['t2w','t2l','t2s','t2t','t2p'][r.k],o),tx('t3.'+id),tx('t4.'+id,o)];
  if(r.k===1) out.push(tx('t5m',o)); return out; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), k=r.k, done=t>=999, tt=done?0.8:t, sp=clamp(0.4+0.25*Math.log10(1+r.B*1e6),0.3,2.2), ink=THEME.ink;
  sky(c,W,H);
  const cx=290, cy=300;
  if(k===0){
    // straight wire seen end-on: current out of the page, circular field lines
    const rp=clamp(70+45*Math.log10(Math.max(p.r,0.005)/0.005),70,230);
    [50,95,140,185,230].forEach((R,j)=>{ c.strokeStyle=THEME.path; c.lineWidth=2; c.globalAlpha=1-j*0.12; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
      for(let m=0;m<3;m++){ const a=-(tt*sp*(1.6-j*0.2))-m*2.09-j*0.5; const x=cx+R*Math.cos(a), y=cy+R*Math.sin(a), u=Math.sin(a), v=-Math.cos(a);
        c.fillStyle=THEME.vel; c.beginPath(); c.moveTo(x+8*u,y+8*v); c.lineTo(x-6*u-6*v,y-6*v+6*u); c.lineTo(x-6*u+6*v,y-6*v-6*u); c.closePath(); c.fill(); } });
    c.globalAlpha=1;
    c.fillStyle='#ffb300'; c.beginPath(); c.arc(cx,cy,22,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=3; c.stroke();
    c.fillStyle='#3e2723'; c.beginPath(); c.arc(cx,cy,6,0,7); c.fill();
    const px=cx+rp*Math.cos(-0.5), py=cy+rp*Math.sin(-0.5);
    c.strokeStyle=THEME.fric; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(px,py); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,7,0,7); c.fill();
    arrow(c,px,py,px+48*Math.sin(-0.5),py-48*Math.cos(-0.5),THEME.force,null,5);
    label(c,'P · B = '+fB(r.B),px+20,py-62,THEME.force,15,'left');
    label(c,'r = '+fmt(p.r,3)+' m',(cx+px)/2+10,(cy+py)/2+26,THEME.fric,14);
    label(c,'I = '+fmt(p.I)+' A · '+tx('c.out'),cx,cy+262>H-14?H-24:cy+262,THEME.gold,14);
  } else if(k===1){
    // circular loop seen edge-on: current out at the top, into the page at the bottom, field along the axis
    const R=clamp(60+30*Math.log10(Math.max(p.r,0.005)/0.005),60,150), y1=cy-R, y2=cy+R;
    c.strokeStyle='#ff8f00'; c.lineWidth=5; c.beginPath(); c.ellipse(cx,cy,26,R,0,0,7); c.stroke();
    [[y1,1],[y2,-1]].forEach(([y,s])=>{ [34,62].forEach((rr2,j)=>{ c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); c.arc(cx,y,rr2,0,7); c.stroke();
      const a=-s*(tt*sp*1.5)+j; c.fillStyle=THEME.vel; c.beginPath(); c.arc(cx+rr2*Math.cos(a),y+rr2*Math.sin(a),5,0,7); c.fill(); }); });
    for(const [y,s] of [[y1,1],[y2,-1]]){ c.fillStyle='#ffb300'; c.beginPath(); c.arc(cx,y,15,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=3; c.stroke();
      c.strokeStyle='#3e2723'; c.fillStyle='#3e2723'; if(s>0){ c.beginPath(); c.arc(cx,y,4,0,7); c.fill(); } else { c.lineWidth=3; c.beginPath(); c.moveTo(cx-7,y-7); c.lineTo(cx+7,y+7); c.moveTo(cx+7,y-7); c.lineTo(cx-7,y+7); c.stroke(); } }
    const off=(tt*sp*60)%60;
    for(let x=cx-230+off;x<cx+200;x+=60){ arrow(c,x,cy,x+34,cy,THEME.vel,null,4); }
    arrow(c,cx-10,cy,cx+70,cy,THEME.force,null,7);
    label(c,'B = '+fB(r.B),cx+60,cy-34,THEME.force,15,'left');
    label(c,'R = '+fmt(p.r,3)+' m',cx-120,cy-R/2,THEME.fric,14);
    label(c,'N = '+fmt(p.N)+' · I = '+fmt(p.I)+' A',cx,y2+90>H-20?H-24:y2+90,THEME.gold,14);
  } else if(k===3){
    // toroid: a ring wound all round; the field runs in circles inside the core, (almost) none outside
    const R=150, w=46; c.strokeStyle='#8d6e63'; c.lineWidth=w; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    c.save(); c.setLineDash([8,6]); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.restore();
    for(let m=0;m<6;m++){ const a=(done?0.4:tt*sp*0.8)+m*Math.PI/3, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a), u=-Math.sin(a), v=Math.cos(a);
      c.fillStyle=THEME.vel; c.beginPath(); c.moveTo(x+9*u,y+9*v); c.lineTo(x-6*u-6*v,y-6*v+6*u); c.lineTo(x-6*u+6*v,y-6*v-6*u); c.closePath(); c.fill(); }
    const turns=clamp(Math.round(10+Math.log10(p.N)*8),12,40); c.strokeStyle='#ff8f00'; c.lineWidth=3;
    for(let j=0;j<turns;j++){ const a=j*2*Math.PI/turns, ca=Math.cos(a), sa=Math.sin(a); c.beginPath(); c.moveTo(cx+(R-w/2-4)*ca,cy+(R-w/2-4)*sa); c.lineTo(cx+(R+w/2+4)*ca,cy+(R+w/2+4)*sa); c.stroke(); }
    label(c,'B = '+fB(r.B),cx,cy-14,THEME.force,16); label(c,'B ≈ 0',cx,cy+22,THEME.muted,14);
    label(c,'r = '+fmt(p.r,3)+' m',cx+R+40>560?cx:cx,cy+R+46,THEME.fric,14); label(c,'N = '+fmt(p.N)+' · I = '+fmt(p.I)+' A',cx,cy-R-46,THEME.gold,14);
  } else if(k===4){
    // two long parallel wires seen end-on, currents in the same direction: each sits in the other's field and they attract
    const g=clamp(60+40*Math.log10(Math.max(p.r,0.005)/0.005),60,200), x1=cx-g, x2=cx+g;
    [x1,x2].forEach(xw=>{ [40,80,120].forEach((R,j)=>{ c.strokeStyle=THEME.path; c.lineWidth=2; c.globalAlpha=1-j*0.2; c.beginPath(); c.arc(xw,cy,R,0,7); c.stroke(); }); c.globalAlpha=1;
      c.fillStyle='#ffb300'; c.beginPath(); c.arc(xw,cy,20,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=3; c.stroke(); c.fillStyle='#3e2723'; c.beginPath(); c.arc(xw,cy,5,0,7); c.fill(); });
    const pull=done?1:0.6+0.4*Math.abs(Math.sin(tt*2)), L2=clamp(20+14*Math.log10(1+r.F*1e4),24,Math.min(90,g-26))*pull;
    arrow(c,x1+24,cy,x1+24+L2,cy,THEME.force,null,5); arrow(c,x2-24,cy,x2-24-L2,cy,THEME.force,null,5);
    label(c,'F/L = '+fN(r.F),cx,cy-150,THEME.force,16); label(c,'d = '+fmt(p.r,3)+' m',cx,cy+150,THEME.fric,14);
    label(c,'I₁ = I₂ = '+fmt(p.I)+' A · '+tx('c.out'),cx,cy+190,THEME.gold,14);
  } else {
    // solenoid: many turns, nearly uniform field inside, weak outside
    const len=clamp(180+90*Math.log10(Math.max(p.L,0.02)/0.02),180,420), x0=cx-len/2, x1=cx+len/2, h=90, turns=clamp(Math.round(6+Math.log10(p.N)*4),6,22);
    c.strokeStyle=THEME.path; c.lineWidth=2; for(const s of [-1,1]){ c.beginPath(); c.moveTo(x1+10,cy+s*20); c.bezierCurveTo(x1+120,cy+s*150,x0-120,cy+s*150,x0-10,cy+s*20); c.stroke(); }
    const off=(tt*sp*70)%50; for(let j=-2;j<=2;j++){ const y=cy+j*16; c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); c.moveTo(x0-30,y); c.lineTo(x1+30,y); c.stroke();
      for(let x=x0-30+off;x<x1+20;x+=50){ c.fillStyle=THEME.vel; c.beginPath(); c.moveTo(x+10,y); c.lineTo(x,y-6); c.lineTo(x,y+6); c.closePath(); c.fill(); } }
    c.strokeStyle='#ff8f00'; c.lineWidth=4; for(let j=0;j<turns;j++){ const x=x0+(j+0.5)*len/turns; c.beginPath(); c.ellipse(x,cy,10,h/2+10,0,-Math.PI/2,Math.PI/2); c.stroke(); }
    c.strokeStyle='#e65100'; c.lineWidth=4; for(let j=0;j<turns;j++){ const x=x0+(j+0.5)*len/turns; c.beginPath(); c.ellipse(x,cy,10,h/2+10,0,Math.PI/2,Math.PI*1.5); c.globalAlpha=0.45; c.stroke(); c.globalAlpha=1; }
    label(c,'B = '+fB(r.B),cx,cy-h/2-40,THEME.force,16);
    label(c,'N = '+fmt(p.N)+' · L = '+fmt(p.L)+' m',cx,cy+h/2+44,THEME.fric,14);
    label(c,'n = '+fmt(r.n)+' /m · I = '+fmt(p.I)+' A',cx,cy+h/2+76,THEME.gold,14);
    label(c,'S',x0-44,cy,ink,16); label(c,'N',x1+44,cy,ink,16);
  }
  // the example, drawn small in a panel
  const ox=760, oy=230; c.fillStyle=THEME.panel; rr(c,600,110,340,250,14); c.fill();
  if(id==='cable'){
    c.strokeStyle='#607d8b'; c.lineWidth=4; [650,870].forEach(x=>{ c.beginPath(); c.moveTo(x-25,330); c.lineTo(x,150); c.lineTo(x+25,330); c.moveTo(x-30,175); c.lineTo(x+30,175); c.stroke(); });
    c.strokeStyle='#37474f'; c.lineWidth=2; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(650+d,175); c.quadraticCurveTo(760,205,870+d,175); c.stroke(); }
    const a=done?0.25:0.25+0.06*Math.sin(t*3)*clamp(r.E,0,1); c.fillStyle='#eceff1'; c.beginPath(); c.arc(ox,300,26,0,7); c.fill(); c.strokeStyle='#455a64'; c.lineWidth=2; c.stroke();
    c.save(); c.translate(ox,300); c.rotate(a); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(0,-20); c.lineTo(5,0); c.lineTo(-5,0); c.closePath(); c.fill(); c.fillStyle='#1e88e5'; c.beginPath(); c.moveTo(0,20); c.lineTo(5,0); c.lineTo(-5,0); c.closePath(); c.fill(); c.restore();
  } else if(id==='speaker'){
    const d=done?0:4*Math.sin(t*20); c.fillStyle='#37474f'; rr(c,640,170,60,120,8); c.fill();
    c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(700+d,200); c.lineTo(800+d,140); c.lineTo(800+d,320); c.lineTo(700+d,260); c.closePath(); c.fill();
    c.strokeStyle='#ff8f00'; c.lineWidth=3; for(let j=0;j<5;j++){ c.beginPath(); c.ellipse(712+d+j*6,230,4,26,0,0,7); c.stroke(); }
    c.strokeStyle=THEME.vel; c.lineWidth=3; for(let j=0;j<3;j++){ const ph=((done?0.3:t*1.2)+j/3)%1; c.globalAlpha=1-ph; c.beginPath(); c.arc(810,230,20+80*ph,-0.6,0.6); c.stroke(); } c.globalAlpha=1;
  } else if(id==='bell'){
    const hit=done?1:Math.abs(Math.sin(t*9)); c.fillStyle='#fbc02d'; c.beginPath(); c.arc(840,200,48,Math.PI,0); c.lineTo(888,215); c.lineTo(792,215); c.closePath(); c.fill();
    c.fillStyle='#8d6e63'; rr(c,640,250,120,40,6); c.fill(); c.strokeStyle='#ff8f00'; c.lineWidth=3; for(let j=0;j<8;j++){ c.beginPath(); c.moveTo(650+j*13,250); c.lineTo(656+j*13,290); c.stroke(); }
    c.strokeStyle='#455a64'; c.lineWidth=5; c.beginPath(); c.moveTo(770,300); c.lineTo(800+18*hit,230-10*hit); c.stroke(); c.fillStyle='#455a64'; c.beginPath(); c.arc(800+18*hit,230-10*hit,9,0,7); c.fill();
  } else if(id==='toroid'){
    c.fillStyle='#37474f'; rr(c,640,150,260,170,10); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=22; c.beginPath(); c.arc(720,235,48,0,7); c.stroke();
    c.strokeStyle='#ff8f00'; c.lineWidth=2; for(let j=0;j<24;j++){ const a=j*Math.PI/12; c.beginPath(); c.moveTo(720+36*Math.cos(a),235+36*Math.sin(a)); c.lineTo(720+60*Math.cos(a),235+60*Math.sin(a)); c.stroke(); }
    c.fillStyle='#1b5e20'; rr(c,800,190,80,90,6); c.fill(); c.fillStyle='#ffd54f'; for(let j=0;j<4;j++) c.fillRect(812+j*16,200,8,20);
  } else if(id==='busbar'){
    c.fillStyle='#90a4ae'; rr(c,640,140,260,200,8); c.fill(); c.fillStyle='#b87333'; [690,760,830].forEach(x=>c.fillRect(x,160,22,160));
    const z=done?0:1.5*Math.sin(t*20); c.fillStyle='#ffeb3b'; c.beginPath(); c.moveTo(870,150+z); c.lineTo(890,150+z); c.lineTo(880,170+z); c.closePath(); c.fill();
  } else {
    c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(ox,225,95,0,7); c.fill(); c.fillStyle=THEME.panel; c.beginPath(); c.arc(ox,225,50,0,7); c.fill();
    c.strokeStyle='#ff8f00'; c.lineWidth=2; for(let j=0;j<6;j++){ c.beginPath(); c.arc(ox,225,58+j*6,0,7); c.stroke(); }
    c.fillStyle='#90caf9'; rr(c,640,232,240,14,5); c.fill();
    const pulse=done?0.6:0.5+0.5*Math.sin(t*2); c.strokeStyle=THEME.vel; c.globalAlpha=0.3+0.5*pulse; c.lineWidth=3; c.beginPath(); c.moveTo(ox-40,212); c.lineTo(ox+40,212); c.stroke(); c.globalAlpha=1;
  }
  label(c,exName(this,ex),770,340,ink,14);
  // compare with Earth's field
  const bw=clamp(Math.log10(Math.max(r.E,1e-3))+3,0.05,8)/8*300;
  label(c,tx('c.earth'),600,398,THEME.muted,13,'left');
  c.fillStyle=THEME.grid; rr(c,610,418,300,18,6); c.fill(); c.fillStyle=THEME.vel; rr(c,610,418,Math.max(6,bw*(done?1:clamp(t/1.5,0.2,1))),18,6); c.fill();
  c.fillStyle=THEME.gold; c.fillRect(610+300*3/8-1,412,3,30);
  label(c,fmt(r.E)+' × '+tx('c.earthB'),760,462,THEME.ink,14);
  label(c,'👍 '+tx('c.rule'),600,500,THEME.muted,13,'left');
  readout(c,k===4?['F/L = μ₀I₁I₂ ÷ 2πd','= '+fN(r.F)]:[k===0?'B = μ₀I ÷ 2πr':k===1?'B = μ₀NI ÷ 2R':k===3?'B = μ₀NI ÷ 2πr':'B = μ₀nI  (n = N ÷ L)','= '+fB(r.B)],14,12);
},
problems(p,r,ex){
  const k=r.k, ans='B = '+fB(r.B);
  const cur=k===0?{from:true,q:tx('q1w',{I:fmt(p.I),r:fmt(p.r,3)}),steps:['B = μ₀I ÷ 2πr = 2 × 10⁻⁷ × I ÷ r',`B = 2 × 10⁻⁷ × ${fmt(p.I)} ÷ ${fmt(p.r,3)}`],ans}
    :k===1?{from:true,q:tx('q1l',{N:fmt(p.N),I:fmt(p.I),r:fmt(p.r,3)}),steps:['B = μ₀NI ÷ 2R',`B = 4π × 10⁻⁷ × ${fmt(p.N)} × ${fmt(p.I)} ÷ (2 × ${fmt(p.r,3)})`],ans}
    :k===3?{from:true,q:tx('q1t',{N:fmt(p.N),I:fmt(p.I),r:fmt(p.r,3)}),steps:['B = μ₀NI ÷ 2πr',`B = 4π × 10⁻⁷ × ${fmt(p.N)} × ${fmt(p.I)} ÷ (2π × ${fmt(p.r,3)})`],ans}
    :k===4?{from:true,q:tx('q1p',{I:fmt(p.I),r:fmt(p.r,3)}),steps:['F/L = μ₀I₁I₂ ÷ 2πd = 2 × 10⁻⁷ × I₁I₂ ÷ d',`F/L = 2 × 10⁻⁷ × ${fmt(p.I)} × ${fmt(p.I)} ÷ ${fmt(p.r,3)}`,tx('s1p')],ans:'F/L = '+fN(r.F)}
    :{from:true,q:tx('q1s',{N:fmt(p.N),L:fmt(p.L),I:fmt(p.I)}),steps:[`n = N ÷ L = ${fmt(p.N)} ÷ ${fmt(p.L)} = ${fmt(r.n)} /m`,`B = μ₀nI = 4π × 10⁻⁷ × ${fmt(r.n)} × ${fmt(p.I)}`],ans};
  const I2=pick([2,5,10,20]), r2=pick([0.01,0.02,0.05,0.1]);
  const q2={q:tx('q2',{I:I2,r:r2*100}),steps:['B = 2 × 10⁻⁷ × I ÷ r',`B = 2 × 10⁻⁷ × ${I2} ÷ ${r2}`],ans:'B = '+fB(2e-7*I2/r2)};
  const N3=pick([10,20,50,100]), I3=pick([0.5,1,2]), R3=pick([0.05,0.1]);
  const q3={q:tx('q3',{N:N3,I:I3,r:R3*100}),steps:['B = μ₀NI ÷ 2R',`B = 4π × 10⁻⁷ × ${N3} × ${I3} ÷ (2 × ${R3})`],ans:'B = '+fB(MU*N3*I3/(2*R3))};
  const N4=pick([200,500,1000]), L4=pick([0.2,0.25,0.5]), I4=pick([1,2,4]);
  const q4={q:tx('q4',{N:N4,L:L4*100,I:I4}),steps:[`n = ${N4} ÷ ${L4} = ${fmt(N4/L4)} /m`,`B = 4π × 10⁻⁷ × ${fmt(N4/L4)} × ${I4}`],ans:'B = '+fB(MU*N4/L4*I4)};
  const N5=pick([500,1000,2000]), I5=pick([1,2,5]), r5=pick([0.1,0.2,0.25]);
  const q5={q:tx('q5',{N:N5,I:I5,r:r5*100}),steps:['B = μ₀NI ÷ 2πr = 2 × 10⁻⁷ × NI ÷ r',`B = 2 × 10⁻⁷ × ${N5} × ${I5} ÷ ${r5}`],ans:'B = '+fB(2e-7*N5*I5/r5)};
  const a6=pick([5,10,20]), b6=pick([2,4,5]), d6=pick([0.02,0.05,0.1]), F6=2e-7*a6*b6/d6;
  const q6={q:tx('q6',{a:a6,b:b6,d:d6*100}),steps:['F/L = 2 × 10⁻⁷ × I₁I₂ ÷ d',`F/L = 2 × 10⁻⁷ × ${a6} × ${b6} ÷ ${d6}`,tx('s6')],ans:'F/L = '+fmt(F6*1e5,3)+' × 10⁻⁵ N/m'};
  const N7=pick([10,50,100]), I7=pick([0.5,1,2]), r7=pick([0.02,0.05]), m7=N7*I7*Math.PI*r7*r7;
  const q7={q:tx('q7',{N:N7,I:I7,r:r7*100}),steps:['m = N·I·A = NI × πr²',`m = ${N7} × ${I7} × π × ${r7}²`],ans:'m = '+fmt(m7,4)+' A·m²'};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}, has=(l)=>x.has(q,l||[]);
  let k=SH.indexOf(x.ex&&x.ex.set&&x.ex.set.shape); if(k<0) k=shOf(x.p);
  if(has(KW.tor)) k=3; else if(has(KW.pw)) k=4; else if(has(KW.sol)) k=2; else if(has(KW.loop)) k=1; else if(has(KW.wire)) k=0;
  setP('shape',SH[k],tx('p.shape')+' = '+SH[k]);
  const use=v=>nums.filter(n=>n.v===v&&n.kind!=='amp').forEach(n=>n.kind='used');
  const as=x.byKind('amp'); if(as[0]) setP('I',as[0].v*as[0].f);
  const tm=TURNS.exec(q); if(tm){ use(+tm[1]); setP('N',+tm[1]); }
  const lens=[]; let m; LEN.lastIndex=0;
  while((m=LEN.exec(q))){ const u=m[2], f=/^(km)/.test(u)?1000:/^(mm|मिमी|మి|மி|ಮಿ|milí)/.test(u)?0.001:0.01; lens.push(+m[1]*f); use(+m[1]); }
  x.byKind('length').forEach(n=>{ lens.push(n.v*n.f); n.kind='used'; });
  if(k===2){ if(lens.length>1){ setP('r',Math.min(...lens)); setP('L',Math.max(...lens)); } else if(lens[0]!=null) setP('L',lens[0]); }
  else if(lens[0]!=null) setP('r',lens[0]);
},
tests:[
  ["en","Biot-Savart: field of a long straight wire carrying 10 A at 5 cm","cable",{"shape":"μ₀I ÷ 2πr","I":10,"r":0.05}],
  ["en","magnetic field under an overhead power line carrying 200 A, 10 m below","cable",{"shape":"μ₀I ÷ 2πr","I":200,"r":10}],
  ["en","loudspeaker coil: field at the centre of a circular loop of 50 turns, radius 2 cm, 0.5 A","speaker",{"shape":"μ₀NI ÷ 2R","N":50,"I":0.5,"r":0.02}],
  ["en","electric bell coil by Ampère's law: 500 turns over 5 cm, 0.5 A","bell",{"shape":"μ₀nI","N":500,"L":0.05,"I":0.5}],
  ["en","MRI scanner coil by Ampère's circuital law: 3000 turns over 1.5 m carrying 600 A","mri",{"shape":"μ₀nI","N":3000,"L":1.5,"I":600}],
  ["es","ley de Biot-Savart: campo de un cable de alta tensión con 300 A a 15 m","cable",{"shape":"μ₀I ÷ 2πr","I":300,"r":15}],
  ["es","bobina de altavoz: campo en el centro de una espira circular de 40 vueltas, radio 2 cm, 1 A","speaker",{"shape":"μ₀NI ÷ 2R","N":40,"I":1,"r":0.02}],
  ["hi","बायो-सावर्ट नियम: 10 A धारा वाले लंबे सीधे तार से 5 सेमी दूरी पर चुंबकीय क्षेत्र","cable",{"shape":"μ₀I ÷ 2πr","I":10,"r":0.05}],
  ["hi","बिजली की घंटी की कुंडली, ऐम्पियर का परिपथीय नियम: 400 फेरे, लंबाई 5 सेमी, 0.5 A","bell",{"shape":"μ₀nI","N":400,"L":0.05,"I":0.5}],
  ["te","బయో-సవర్ట్ నియమం: లౌడ్‌స్పీకర్ వృత్తాకార తీగచుట్ట కేంద్రం వద్ద క్షేత్రం, 50 చుట్లు, వ్యాసార్ధం 2 సెం.మీ, 0.5 A","speaker",{"shape":"μ₀NI ÷ 2R","N":50,"r":0.02,"I":0.5}],
  ["te","బయో-సవర్ట్ నియమం: విద్యుత్ లైన్ తీగ 100 A, 20 మీటర్ల దూరంలో క్షేత్రం","cable",{"shape":"μ₀I ÷ 2πr","I":100,"r":20}],
  ["ta","ஆம்பியர் சுற்று விதி: மருத்துவமனை ஸ்கேனர் வரிச்சுருள் 3000 சுற்றுகள், நீளம் 1.5 மீட்டர், 600 A","mri",{"shape":"μ₀nI","N":3000,"L":1.5,"I":600}],
  ["ta","பயோ-சவார்ட் விதி: 20 A நீண்ட நேரான கம்பியிலிருந்து 4 செ.மீ தொலைவில் காந்தப்புலம்","cable",{"shape":"μ₀I ÷ 2πr","I":20,"r":0.04}],
  ["kn","ಬಯೋ-ಸಾವರ್ಟ್ ನಿಯಮ: ಧ್ವನಿವರ್ಧಕದ ವೃತ್ತಾಕಾರದ ಸುರುಳಿ 50 ಸುತ್ತುಗಳು, ತ್ರಿಜ್ಯ 2 ಸೆಂ.ಮೀ, 0.5 A","speaker",{"shape":"μ₀NI ÷ 2R","N":50,"r":0.02,"I":0.5}],
  ["kn","ಆಂಪಿಯರ್ ಸುತ್ತು ನಿಯಮ: ವಿದ್ಯುತ್ ಗಂಟೆಯ ಸೊಲೆನಾಯ್ಡ್ 500 ಸುತ್ತುಗಳು, ಉದ್ದ 5 ಸೆಂ.ಮೀ, 0.5 A","bell",{"shape":"μ₀nI","N":500,"L":0.05,"I":0.5}],
  ["en","toroid choke with 200 turns carrying 2 A, mean radius 3 cm","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["en","force between two parallel wires 10 cm apart each carrying 1000 A in a factory bus bar","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}],
  ["es","toroide de 200 vueltas con 2 A, radio medio 3 cm","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["es","fuerza entre dos cables paralelos a 10 cm con 1000 A cada uno, barras colectoras","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}],
  ["hi","टोरॉइड में 200 फेरे, 2 A धारा, माध्य त्रिज्या 3 सेमी","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["hi","10 सेमी दूर दो समांतर तारों में 1000 A, बस-बार पर बल","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}],
  ["te","టొరాయిడ్ 200 చుట్లు, 2 A, సగటు వ్యాసార్ధం 3 సెం.మీ","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["te","10 సెం.మీ దూరంలో రెండు సమాంతర తీగల్లో 1000 A, బస్ బార్లపై బలం","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}],
  ["ta","டொராய்டு 200 சுற்றுகள், 2 A, சராசரி ஆரம் 3 செ.மீ","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["ta","10 செ.மீ இடைவெளியில் இரு இணைக் கம்பிகளில் 1000 A, பஸ் பட்டைகள் மீது விசை","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}],
  ["kn","ಟೊರಾಯ್ಡ್ 200 ಸುತ್ತುಗಳು, 2 A, ಸರಾಸರಿ ತ್ರಿಜ್ಯ 3 ಸೆಂ.ಮೀ","toroid",{"shape":"μ₀NI ÷ 2πr (◎)","N":200,"I":2,"r":0.03}],
  ["kn","10 ಸೆಂ.ಮೀ ಅಂತರದ ಎರಡು ಸಮಾಂತರ ತಂತಿಗಳಲ್ಲಿ 1000 A, ಬಸ್ ಬಾರ್‌ಗಳ ಮೇಲಿನ ಬಲ","busbar",{"shape":"F/L = μ₀I² ÷ 2πd","I":1000,"r":0.1}]
],
i18n:{
 en:{
  "sw.dcable":"An overhead power cable","sw.dspeaker":"A loudspeaker coil","sw.dbell":"A school bell's coil","sw.dmri":"A hospital scanner's coil","sw.dtoroid":"A charger's choke","sw.dbusbar":"A factory switchboard","sw.dThis":"This circuit","sw.amp":"{I} A (amperes: how much electricity flows)","sw.s0":"{dev} carries {amp} in a straight line. We check the magnetic field {R} m away.","sw.s11":"{dev} is a loop of {N} turn, {R} m in radius, carrying {amp}. We check the field at its centre.","sw.s1N":"{dev} is a loop of {N} turns, {R} m in radius, carrying {amp}. We check the field at its centre.","sw.s21":"{dev} is a long coil of {N} turn packed into {L} m, carrying {amp}. We check the field inside.","sw.s2N":"{dev} is a long coil of {N} turns packed into {L} m, carrying {amp}. We check the field inside.","sw.s31":"{dev} is a ring-shaped coil (a doughnut) of {N} turn, {R} m from its centre, carrying {amp}.","sw.s3N":"{dev} is a ring-shaped coil (a doughnut) of {N} turns, {R} m from its centre, carrying {amp}.","sw.s4":"{dev} has two long bars {R} m apart, each carrying {amp} the same way.","sw.field":"An electric current makes a <b>magnetic field</b>: invisible rings circling the wire (right thumb along the current, fingers curl the way the field goes).","sw.turns":"Wind the wire into turns and the rings <b>add up</b>.","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, microteslas: units of magnetic strength{note}).","sw.noteT":"; 1 T, tesla = 1,000,000 µT","sw.wire":"For a straight wire, field = 0.2 × current ÷ distance: {sh}","sw.twice":"Twice as far away, it is half as strong.","sw.loop":"At a loop's centre, field = 0.628 × turns × current ÷ radius: {sh}","sw.sol":"Turns per metre = {N} ÷ {L} {e} {n}. Field inside = 1.26 × turns per metre × current: {sh}","sw.tor":"Inside the ring, field = 0.2 × turns × current ÷ radius: {sh}","sw.outside":"Outside the ring it is almost 0.","sw.force":"Each bar sits in the other's field, so every metre is pulled with {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (newtons: units of force, per metre of bar{note}). Same-way currents <b>attract</b>.","sw.noteMN":"; mN = thousandths of a newton","sw.noteUN":"; µN = millionths of a newton","sw.strong":"{Bb} is far stronger than the best lab magnets: just a what-if.","sw.e0":"That is less than a hundredth of Earth's field (50 µT): a compass would not notice it.","sw.e1":"That is only {E} times Earth's field (50 µT), too weak to swing a compass much.","sw.e2":"That is <b>{E} times</b> Earth's field (50 µT), so a compass nearby would swing to follow it.","sw.safeCable":"Power cables and switchboards carry deadly voltages: keep away; only licensed electricians work on them.","sw.safeMri":"Scanner magnets pull metal hard: only trained staff decide what goes near them.","sw.tryF":"Try it: double the distance and watch the pink force arrows shrink to half.","sw.tryN":"Try it: double the turns and watch the blue bar (compared with Earth) grow twice as long.","sw.tryI":"Try it: double the current and watch the pink field value double.",
  "ex.toroid":"🔌 Toroid choke in a charger","ex.busbar":"🏭 Parallel bus bars in a factory switchboard","v.m":"magnetic moment m = N·I·A","v.F":"force on each metre of wire","v.att":"the wires","v.attY":"attract (currents in the same direction)","v.ring":"round the ring, inside the core","t1t":"Inside a toroid of {N} turns carrying {I} A, at mean radius {r} m: B = μ₀NI ÷ 2πr = {B}, running round the ring.","t2t":"Ampère's law: a circle inside the core links all N turns, so B × 2πr = μ₀NI. A circle outside links no net current, so B ≈ 0 outside: the field stays in the ring. Double I and B doubles to {B2}.","t1p":"Each wire sits in the other's field, B = μ₀I ÷ 2πd = {B}, so each metre feels F = B·I·L = {F}. Currents in the same direction attract; opposite directions repel.","t2p":"Definition of the ampere: two long straight wires 1 m apart, each carrying 1 A, pull on each other with 2 × 10⁻⁷ N on every metre. Twice as far apart halves the force.","t3.toroid":"Ask: why does a toroid leak almost no field outside, unlike a solenoid?","t3.busbar":"Ask: what happens to the force between the bars if a short circuit makes the current ten times larger? (The force becomes 100 times larger.)","t4.toroid":"Ring-shaped (toroidal) chokes and transformers in chargers and amplifiers keep their field inside the core, so they disturb nearby circuits less. Here B = {B}.","t4.busbar":"Copper bus bars in a factory switchboard carry huge currents side by side: {F} on every metre here, and far more in a short circuit, so they are clamped firmly. Only licensed electricians work inside switchboards.","t5m":"A current loop is a magnetic dipole: its magnetic moment is m = N·I·A = {m} A·m². Far away its field looks like a bar magnet's, with the north face where the current runs anticlockwise.","q1t":"On the board: a toroid has {N} turns and carries {I} A. Find the field inside it at mean radius {r} m.","q1p":"On the board: two long parallel wires {r} m apart each carry {I} A in the same direction. Find the force on each metre of wire.","s1p":"same direction → the wires attract","q5":"A toroid of mean radius {r} cm has {N} turns carrying {I} A. Find the field inside its core.","q6":"Two long parallel wires {d} cm apart carry {a} A and {b} A in opposite directions. Find the force on each metre and say whether they attract or repel.","s6":"opposite directions → the wires repel","q7":"A circular coil of {N} turns and radius {r} cm carries {I} A. Find its magnetic moment.",
  "name":"Biot–Savart & Ampère's Law",
  "fsub":"field of a long straight wire at distance r · at the centre of a circular coil of N turns and radius R · inside a long solenoid with n = N ÷ L turns per metre; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"Every current makes a magnetic field around it. The Biot–Savart law adds up the field from each small piece of wire; Ampère's circuital law gives the same answers quickly for symmetric shapes. Field lines circle a straight wire (right-hand thumb rule), pass straight through a loop, and run almost uniformly inside a solenoid.",
  "p.shape":"shape","p.I":"current I","p.r":"distance r or radius R","p.N":"number of turns N","p.L":"solenoid length L",
  "ex.cable":"🔌 Overhead power cable","ex.speaker":"🔊 Loudspeaker coil","ex.bell":"🔔 School electric bell","ex.mri":"🏥 Hospital scanner coil",
  "v.B":"magnetic field B","v.E":"compared with Earth's field (50 µT)","v.n":"turns per metre n","v.dir":"field direction","v.circ":"circles round the wire","v.axis":"along the axis",
  "t1w":"A straight wire with {I} A makes B = μ₀I ÷ 2πr = {B} at {r} m away, in circles round the wire.",
  "t1l":"At the centre of a loop of {N} turns, radius {r} m, carrying {I} A: B = μ₀NI ÷ 2R = {B}, along the axis.",
  "t1s":"Inside the solenoid n = {N} ÷ {L} m = {n} turns per metre, so B = μ₀nI = {B}, nearly the same everywhere inside.",
  "t2w":"The field falls as 1 ÷ r: twice as far away it halves to {B2}. Right now it is {E} times Earth's field.",
  "t2l":"Twice the turns or twice the current doubles the field to {B2}; a bigger loop gives a weaker field at its centre. It is {E} times Earth's field.",
  "t2s":"Only turns per metre and current matter, not the radius: double n or I and B doubles to {B2}. It is {E} times Earth's field.",
  "t3.cable":"Ask: why does a compass near a busy power cable hardly move, even with hundreds of amps?",
  "t3.speaker":"Ask: what happens to the coil's field when the music signal reverses the current?",
  "t3.bell":"Ask: why does the bell's coil have so many turns of thin wire?",
  "t3.mri":"Ask: how can a scanner reach such a strong field without an iron core?",
  "t4.cable":"At this distance the cable's field is {B}, about {E} times Earth's field. Mains is AC, so the field also reverses 50 times a second.",
  "t4.speaker":"The coil's field of {B} pushes against the permanent magnet, moving the cone in and out to make sound.",
  "t4.bell":"The coil's field of {B} pulls the iron hammer to the gong; a contact breaks the circuit and the hammer springs back, again and again.",
  "t4.mri":"Large hospital scanners use superconducting solenoids with huge currents and no resistance, giving about {B} inside.",
  "q1w":"On the board: a long straight wire carries {I} A. What is the magnetic field {r} m from it?",
  "q1l":"On the board: a circular coil of {N} turns and radius {r} m carries {I} A. What is the field at its centre?",
  "q1s":"On the board: a solenoid has {N} turns over a length of {L} m and carries {I} A. What is the field inside?",
  "q2":"A long straight wire carries {I} A. Find the magnetic field {r} cm from it.",
  "q3":"A circular coil of {N} turns and radius {r} cm carries {I} A. Find the field at its centre.",
  "q4":"A solenoid {L} cm long has {N} turns and carries {I} A. Find the field inside it.",
  "c.out":"out of the page","c.earth":"compared with Earth's field","c.earthB":"Earth's field","c.rule":"right-hand thumb rule"
 },
 es:{
  "sw.dcable":"Un cable eléctrico aéreo","sw.dspeaker":"La bobina de un altavoz","sw.dbell":"La bobina del timbre de la escuela","sw.dmri":"La bobina de un escáner de hospital","sw.dtoroid":"El estrangulador (bobina de choque) de un cargador","sw.dbusbar":"Un cuadro eléctrico de fábrica","sw.dThis":"Este circuito","sw.amp":"{I} A (amperios: cuánta electricidad pasa)","sw.s0":"{dev} lleva {amp} en línea recta. Medimos el campo magnético a {R} m.","sw.s11":"{dev} es una espira de {N} vuelta, de {R} m de radio, que lleva {amp}. Medimos el campo en su centro.","sw.s1N":"{dev} es una espira de {N} vueltas, de {R} m de radio, que lleva {amp}. Medimos el campo en su centro.","sw.s21":"{dev} es una bobina larga de {N} vuelta en {L} m, que lleva {amp}. Medimos el campo dentro.","sw.s2N":"{dev} es una bobina larga de {N} vueltas en {L} m, que lleva {amp}. Medimos el campo dentro.","sw.s31":"{dev} es una bobina en forma de anillo (una rosquilla) de {N} vuelta, a {R} m de su centro, que lleva {amp}.","sw.s3N":"{dev} es una bobina en forma de anillo (una rosquilla) de {N} vueltas, a {R} m de su centro, que lleva {amp}.","sw.s4":"{dev} tiene dos barras largas separadas {R} m, cada una con {amp} en el mismo sentido.","sw.field":"Una corriente eléctrica crea un <b>campo magnético</b>: anillos invisibles alrededor del cable (pulgar derecho en el sentido de la corriente; los dedos se curvan como va el campo).","sw.turns":"Enrolla el cable en vueltas y los anillos <b>se suman</b>.","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, microteslas: unidades de fuerza magnética{note}).","sw.noteT":"; 1 T, tesla = 1,000,000 µT","sw.wire":"Para un cable recto, campo = 0.2 × corriente ÷ distancia: {sh}","sw.twice":"Al doble de distancia, es la mitad de fuerte.","sw.loop":"En el centro de una espira, campo = 0.628 × vueltas × corriente ÷ radio: {sh}","sw.sol":"Vueltas por metro = {N} ÷ {L} {e} {n}. Campo dentro = 1.26 × vueltas por metro × corriente: {sh}","sw.tor":"Dentro del anillo, campo = 0.2 × vueltas × corriente ÷ radio: {sh}","sw.outside":"Fuera del anillo es casi 0.","sw.force":"Cada barra está en el campo de la otra, así que cada metro es atraído con {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (newtons: unidades de fuerza, por metro de barra{note}). Las corrientes en el mismo sentido se <b>atraen</b>.","sw.noteMN":"; mN = milésimas de newton","sw.noteUN":"; µN = millonésimas de newton","sw.strong":"{Bb} es mucho más fuerte que los mejores imanes de laboratorio: solo un caso imaginario.","sw.e0":"Eso es menos de una centésima del campo de la Tierra (50 µT): una brújula ni lo notaría.","sw.e1":"Eso es solo {E} veces el campo de la Tierra (50 µT), demasiado débil para mover mucho una brújula.","sw.e2":"Eso es <b>{E} veces</b> el campo de la Tierra (50 µT), así que una brújula cercana giraría para seguirlo.","sw.safeCable":"Los cables eléctricos y los cuadros llevan voltajes mortales: mantente lejos; solo trabajan en ellos electricistas autorizados.","sw.safeMri":"Los imanes de los escáneres atraen el metal con fuerza: solo el personal capacitado decide qué se acerca.","sw.tryF":"Pruébalo: duplica la distancia y mira cómo las flechas rosas de fuerza se reducen a la mitad.","sw.tryN":"Pruébalo: duplica las vueltas y mira cómo la barra azul (comparada con la Tierra) se hace el doble de larga.","sw.tryI":"Pruébalo: duplica la corriente y mira cómo se duplica el valor rosa del campo.",
  "ex.toroid":"🔌 Bobina toroidal de un cargador","ex.busbar":"🏭 Barras colectoras paralelas en un cuadro eléctrico de fábrica","v.m":"momento magnético m = N·I·A","v.F":"fuerza en cada metro de cable","v.att":"los cables","v.attY":"se atraen (corrientes en el mismo sentido)","v.ring":"en círculo, dentro del núcleo","t1t":"Dentro de un toroide de {N} vueltas con {I} A, en el radio medio {r} m: B = μ₀NI ÷ 2πr = {B}, girando por el anillo.","t2t":"Ley de Ampère: un círculo dentro del núcleo abraza las N vueltas, así que B × 2πr = μ₀NI. Un círculo exterior no abraza corriente neta, así que fuera B ≈ 0: el campo se queda en el anillo. Si I se duplica, B pasa a {B2}.","t1p":"Cada cable está en el campo del otro, B = μ₀I ÷ 2πd = {B}, así que cada metro siente F = B·I·L = {F}. Corrientes en el mismo sentido se atraen; en sentidos opuestos se repelen.","t2p":"Definición del amperio: dos cables largos y rectos a 1 m, cada uno con 1 A, se atraen con 2 × 10⁻⁷ N en cada metro. Al doble de distancia la fuerza se reduce a la mitad.","t3.toroid":"Pregunta: ¿por qué un toroide casi no deja escapar campo hacia fuera, a diferencia de un solenoide?","t3.busbar":"Pregunta: ¿qué pasa con la fuerza entre las barras si un cortocircuito multiplica la corriente por diez? (La fuerza se multiplica por 100.)","t4.toroid":"Las bobinas y transformadores en forma de anillo (toroidales) de cargadores y amplificadores guardan su campo dentro del núcleo y molestan menos a los circuitos cercanos. Aquí B = {B}.","t4.busbar":"Las barras de cobre de un cuadro eléctrico de fábrica llevan corrientes enormes una al lado de otra: {F} en cada metro aquí, y mucho más en un cortocircuito, por eso van bien sujetas. Solo electricistas autorizados trabajan dentro de los cuadros.","t5m":"Una espira con corriente es un dipolo magnético: su momento magnético es m = N·I·A = {m} A·m². De lejos su campo se parece al de un imán de barra, con la cara norte donde la corriente gira en sentido antihorario.","q1t":"En la pizarra: un toroide tiene {N} vueltas y lleva {I} A. Halla el campo dentro en el radio medio {r} m.","q1p":"En la pizarra: dos cables largos y paralelos a {r} m llevan cada uno {I} A en el mismo sentido. Halla la fuerza en cada metro de cable.","s1p":"mismo sentido → los cables se atraen","q5":"Un toroide de radio medio {r} cm tiene {N} vueltas con {I} A. Halla el campo dentro de su núcleo.","q6":"Dos cables largos y paralelos a {d} cm llevan {a} A y {b} A en sentidos opuestos. Halla la fuerza en cada metro y di si se atraen o se repelen.","s6":"sentidos opuestos → los cables se repelen","q7":"Una bobina circular de {N} vueltas y radio {r} cm lleva {I} A. Halla su momento magnético.",
  "name":"Ley de Biot–Savart y ley de Ampère",
  "fsub":"campo de un cable recto largo a la distancia r · en el centro de una bobina circular de N vueltas y radio R · dentro de un solenoide largo con n = N ÷ L vueltas por metro; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"Toda corriente crea un campo magnético a su alrededor. La ley de Biot–Savart suma el campo de cada trocito de cable; la ley circuital de Ampère da los mismos resultados rápido en formas simétricas. Las líneas rodean un cable recto (regla del pulgar derecho), atraviesan una espira y son casi uniformes dentro de un solenoide.",
  "p.shape":"forma","p.I":"corriente I","p.r":"distancia r o radio R","p.N":"número de vueltas N","p.L":"longitud del solenoide L",
  "ex.cable":"🔌 Cable eléctrico aéreo","ex.speaker":"🔊 Bobina de altavoz","ex.bell":"🔔 Timbre eléctrico de la escuela","ex.mri":"🏥 Bobina de un escáner de hospital",
  "v.B":"campo magnético B","v.E":"comparado con el campo terrestre (50 µT)","v.n":"vueltas por metro n","v.dir":"dirección del campo","v.circ":"en círculos alrededor del cable","v.axis":"a lo largo del eje",
  "t1w":"Un cable recto con {I} A crea B = μ₀I ÷ 2πr = {B} a {r} m, en círculos alrededor del cable.",
  "t1l":"En el centro de una espira de {N} vueltas, radio {r} m, con {I} A: B = μ₀NI ÷ 2R = {B}, a lo largo del eje.",
  "t1s":"Dentro del solenoide n = {N} ÷ {L} m = {n} vueltas por metro, así que B = μ₀nI = {B}, casi igual en todo el interior.",
  "t2w":"El campo baja como 1 ÷ r: al doble de distancia se reduce a la mitad, {B2}. Ahora es {E} veces el campo terrestre.",
  "t2l":"El doble de vueltas o de corriente duplica el campo a {B2}; una espira más grande da menos campo en su centro. Es {E} veces el campo terrestre.",
  "t2s":"Solo importan las vueltas por metro y la corriente, no el radio: duplica n o I y B sube a {B2}. Es {E} veces el campo terrestre.",
  "t3.cable":"Pregunta: ¿por qué una brújula junto a un cable con cientos de amperios casi no se mueve?",
  "t3.speaker":"Pregunta: ¿qué le pasa al campo de la bobina cuando la señal de música invierte la corriente?",
  "t3.bell":"Pregunta: ¿por qué la bobina del timbre tiene tantas vueltas de hilo fino?",
  "t3.mri":"Pregunta: ¿cómo logra un escáner un campo tan fuerte sin núcleo de hierro?",
  "t4.cable":"A esta distancia el campo del cable es {B}, unas {E} veces el terrestre. La red es alterna, así que el campo también se invierte 50 veces por segundo.",
  "t4.speaker":"El campo de la bobina, {B}, empuja contra el imán permanente y mueve el cono hacia dentro y hacia fuera para hacer sonido.",
  "t4.bell":"El campo de la bobina, {B}, atrae el martillo de hierro hacia la campana; un contacto corta el circuito y el martillo vuelve, una y otra vez.",
  "t4.mri":"Los grandes escáneres de hospital usan solenoides superconductores con corrientes enormes y sin resistencia, con unos {B} dentro.",
  "q1w":"En la pizarra: un cable recto largo lleva {I} A. ¿Cuál es el campo magnético a {r} m de él?",
  "q1l":"En la pizarra: una bobina circular de {N} vueltas y radio {r} m lleva {I} A. ¿Cuál es el campo en su centro?",
  "q1s":"En la pizarra: un solenoide tiene {N} vueltas en {L} m y lleva {I} A. ¿Cuál es el campo dentro?",
  "q2":"Un cable recto largo lleva {I} A. Halla el campo magnético a {r} cm de él.",
  "q3":"Una bobina circular de {N} vueltas y radio {r} cm lleva {I} A. Halla el campo en su centro.",
  "q4":"Un solenoide de {L} cm de largo tiene {N} vueltas y lleva {I} A. Halla el campo en su interior.",
  "c.out":"saliendo de la página","c.earth":"comparado con el campo terrestre","c.earthB":"campo terrestre","c.rule":"regla del pulgar derecho"
 },
 hi:{
  "sw.dcable":"ऊपर लगी एक बिजली की केबल","sw.dspeaker":"लाउडस्पीकर की एक कुंडली","sw.dbell":"स्कूल की घंटी की कुंडली","sw.dmri":"अस्पताल के स्कैनर की कुंडली","sw.dtoroid":"चार्जर का चोक","sw.dbusbar":"कारखाने का स्विचबोर्ड","sw.dThis":"यह परिपथ","sw.amp":"{I} A (एम्पियर: कितनी बिजली बहती है)","sw.s0":"{dev}: सीधी रेखा में धारा {amp}। हम {R} m दूर चुंबकीय क्षेत्र जाँचते हैं।","sw.s11":"{dev}: {N} फेरे का लूप, त्रिज्या {R} m, धारा {amp}। हम इसके केंद्र पर क्षेत्र जाँचते हैं।","sw.s1N":"{dev}: {N} फेरों का लूप, त्रिज्या {R} m, धारा {amp}। हम इसके केंद्र पर क्षेत्र जाँचते हैं।","sw.s21":"{dev}: {L} m में कसे {N} फेरे की लंबी कुंडली, धारा {amp}। हम अंदर का क्षेत्र जाँचते हैं।","sw.s2N":"{dev}: {L} m में कसे {N} फेरों की लंबी कुंडली, धारा {amp}। हम अंदर का क्षेत्र जाँचते हैं।","sw.s31":"{dev}: {N} फेरे की छल्लेदार कुंडली (डोनट जैसी), केंद्र से {R} m पर, धारा {amp}।","sw.s3N":"{dev}: {N} फेरों की छल्लेदार कुंडली (डोनट जैसी), केंद्र से {R} m पर, धारा {amp}।","sw.s4":"{dev}: {R} m दूर दो लंबी छड़ें, हर एक में एक ही दिशा में धारा {amp}।","sw.field":"विद्युत धारा <b>चुंबकीय क्षेत्र</b> बनाती है: तार के चारों ओर अदृश्य छल्ले (दाएँ हाथ का अँगूठा धारा की दिशा में, उँगलियाँ क्षेत्र की दिशा में मुड़ती हैं)।","sw.turns":"तार को फेरों में लपेटें तो छल्ले <b>जुड़ जाते हैं</b>।","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, माइक्रोटेस्ला: चुंबकीय प्रबलता की इकाई{note})।","sw.noteT":"; 1 T, टेस्ला = 1,000,000 µT","sw.wire":"सीधे तार के लिए, क्षेत्र = 0.2 × धारा ÷ दूरी: {sh}","sw.twice":"दोगुनी दूरी पर यह आधा प्रबल होता है।","sw.loop":"लूप के केंद्र पर, क्षेत्र = 0.628 × फेरे × धारा ÷ त्रिज्या: {sh}","sw.sol":"प्रति मीटर फेरे = {N} ÷ {L} {e} {n}। अंदर क्षेत्र = 1.26 × प्रति मीटर फेरे × धारा: {sh}","sw.tor":"छल्ले के अंदर, क्षेत्र = 0.2 × फेरे × धारा ÷ त्रिज्या: {sh}","sw.outside":"छल्ले के बाहर यह लगभग 0 है।","sw.force":"हर छड़ दूसरी के क्षेत्र में है, इसलिए हर मीटर पर खिंचाव {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (न्यूटन: बल की इकाई, छड़ के प्रति मीटर{note})। एक ही दिशा वाली धाराएँ <b>आकर्षित</b> करती हैं।","sw.noteMN":"; mN = न्यूटन का हज़ारवाँ भाग","sw.noteUN":"; µN = न्यूटन का दस लाखवाँ भाग","sw.strong":"{Bb} प्रयोगशाला के सबसे अच्छे चुंबकों से भी बहुत ज़्यादा है: बस एक काल्पनिक स्थिति।","sw.e0":"यह पृथ्वी के क्षेत्र (50 µT) के सौवें भाग से भी कम है: कंपास पर इसका असर नहीं दिखेगा।","sw.e1":"यह पृथ्वी के क्षेत्र (50 µT) का केवल {E} गुना है, कंपास को ज़्यादा घुमाने के लिए बहुत कमज़ोर।","sw.e2":"यह पृथ्वी के क्षेत्र (50 µT) का <b>{E} गुना</b> है, इसलिए पास का कंपास घूमकर इसकी दिशा में आ जाएगा।","sw.safeCable":"बिजली की केबलों और स्विचबोर्डों में जानलेवा वोल्टता होती है: दूर रहें; इन पर केवल लाइसेंस वाले बिजली मिस्त्री काम करते हैं।","sw.safeMri":"स्कैनर के चुंबक धातु को ज़ोर से खींचते हैं: उनके पास क्या जाएगा, यह केवल प्रशिक्षित कर्मचारी तय करते हैं।","sw.tryF":"करके देखें: दूरी दोगुनी करें और गुलाबी बल तीरों को आधा होते देखें।","sw.tryN":"करके देखें: फेरे दोगुने करें और नीली पट्टी (पृथ्वी से तुलना) को दोगुनी लंबी होते देखें।","sw.tryI":"करके देखें: धारा दोगुनी करें और गुलाबी क्षेत्र मान को दोगुना होते देखें।",
  "ex.toroid":"🔌 चार्जर में टोरॉइड चोक","ex.busbar":"🏭 फ़ैक्टरी स्विचबोर्ड में समांतर बस-बार","v.m":"चुंबकीय आघूर्ण m = N·I·A","v.F":"तार के हर मीटर पर बल","v.att":"तार","v.attY":"आकर्षित करते हैं (धाराएँ एक ही दिशा में)","v.ring":"वलय के चारों ओर, क्रोड के अंदर","t1t":"{N} फेरों वाले टोरॉइड में {I} A धारा पर, माध्य त्रिज्या {r} m पर: B = μ₀NI ÷ 2πr = {B}, वलय के चारों ओर।","t2t":"ऐम्पियर का नियम: क्रोड के भीतर का वृत्त सभी N फेरों को घेरता है, इसलिए B × 2πr = μ₀NI। बाहर का वृत्त कोई नेट धारा नहीं घेरता, इसलिए बाहर B ≈ 0: क्षेत्र वलय में ही रहता है। I दोगुनी करें तो B दोगुना होकर {B2}।","t1p":"हर तार दूसरे के क्षेत्र B = μ₀I ÷ 2πd = {B} में है, इसलिए हर मीटर पर F = B·I·L = {F}। एक ही दिशा की धाराएँ आकर्षित करती हैं; विपरीत दिशा की प्रतिकर्षित।","t2p":"ऐम्पियर की परिभाषा: 1 m दूर रखे दो लंबे सीधे तार, जिनमें हर एक में 1 A हो, हर मीटर पर 2 × 10⁻⁷ N से एक-दूसरे को खींचते हैं। दूरी दोगुनी करने पर बल आधा।","t3.toroid":"पूछिए: परिनालिका के विपरीत, टोरॉइड से बाहर लगभग कोई क्षेत्र क्यों नहीं निकलता?","t3.busbar":"पूछिए: लघुपथन से धारा दस गुनी हो जाए तो बारों के बीच बल का क्या होगा? (बल 100 गुना हो जाएगा।)","t4.toroid":"चार्जर और एम्प्लिफ़ायर के वलयाकार (टोरॉइडी) चोक और ट्रांसफ़ॉर्मर अपना क्षेत्र क्रोड में ही रखते हैं, इसलिए पास के परिपथों को कम बाधा देते हैं। यहाँ B = {B}।","t4.busbar":"फ़ैक्टरी स्विचबोर्ड में ताँबे के बस-बार पास-पास बहुत बड़ी धाराएँ ले जाते हैं: यहाँ हर मीटर पर {F}, और लघुपथन में इससे बहुत अधिक, इसलिए उन्हें मज़बूती से कसा जाता है। स्विचबोर्ड के अंदर केवल लाइसेंसधारी बिजली मिस्त्री काम करें।","t5m":"धारा वाला लूप एक चुंबकीय द्विध्रुव है: उसका चुंबकीय आघूर्ण m = N·I·A = {m} A·m²। दूर से उसका क्षेत्र छड़ चुंबक जैसा दिखता है; जिस फलक पर धारा वामावर्त बहती है वह उत्तरी ध्रुव है।","q1t":"बोर्ड पर: एक टोरॉइड में {N} फेरे हैं और {I} A धारा है। माध्य त्रिज्या {r} m पर उसके अंदर क्षेत्र ज्ञात करें।","q1p":"बोर्ड पर: {r} m दूर दो लंबे समांतर तारों में से हर एक में एक ही दिशा में {I} A धारा है। तार के हर मीटर पर बल ज्ञात करें।","s1p":"एक ही दिशा → तार आकर्षित करते हैं","q5":"{r} cm माध्य त्रिज्या वाले टोरॉइड में {N} फेरे हैं और {I} A धारा है। उसके क्रोड में क्षेत्र ज्ञात करें।","q6":"{d} cm दूर दो लंबे समांतर तारों में विपरीत दिशाओं में {a} A और {b} A धारा है। हर मीटर पर बल ज्ञात करें और बताइए कि वे आकर्षित करते हैं या प्रतिकर्षित।","s6":"विपरीत दिशाएँ → तार प्रतिकर्षित करते हैं","q7":"{N} फेरों और {r} cm त्रिज्या वाली वृत्ताकार कुंडली में {I} A धारा है। उसका चुंबकीय आघूर्ण ज्ञात करें।",
  "name":"बायो–सावर्ट नियम और ऐम्पियर का नियम",
  "fsub":"लंबे सीधे तार से r दूरी पर क्षेत्र · N फेरों और R त्रिज्या वाली वृत्ताकार कुंडली के केंद्र पर · लंबी परिनालिका के भीतर, जहाँ n = N ÷ L प्रति मीटर फेरे; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"हर विद्युत धारा अपने चारों ओर चुंबकीय क्षेत्र बनाती है। बायो–सावर्ट नियम तार के हर छोटे टुकड़े के क्षेत्र को जोड़ता है; ऐम्पियर का परिपथीय नियम सममित आकृतियों के लिए वही उत्तर जल्दी देता है। क्षेत्र रेखाएँ सीधे तार को घेरती हैं (दक्षिण-हस्त अंगुष्ठ नियम), कुंडली के बीच से सीधी निकलती हैं और परिनालिका के भीतर लगभग एकसमान होती हैं।",
  "p.shape":"आकृति","p.I":"धारा I","p.r":"दूरी r या त्रिज्या R","p.N":"फेरों की संख्या N","p.L":"परिनालिका की लंबाई L",
  "ex.cable":"🔌 ऊपर का बिजली का तार","ex.speaker":"🔊 लाउडस्पीकर की कुंडली","ex.bell":"🔔 विद्यालय की बिजली की घंटी","ex.mri":"🏥 अस्पताल के स्कैनर की कुंडली",
  "v.B":"चुंबकीय क्षेत्र B","v.E":"पृथ्वी के क्षेत्र (50 µT) की तुलना में","v.n":"प्रति मीटर फेरे n","v.dir":"क्षेत्र की दिशा","v.circ":"तार के चारों ओर वृत्तों में","v.axis":"अक्ष के अनुदिश",
  "t1w":"{I} A धारा वाला सीधा तार {r} m दूरी पर B = μ₀I ÷ 2πr = {B} बनाता है, तार के चारों ओर वृत्तों में।",
  "t1l":"{N} फेरों, {r} m त्रिज्या और {I} A धारा वाली कुंडली के केंद्र पर: B = μ₀NI ÷ 2R = {B}, अक्ष के अनुदिश।",
  "t1s":"परिनालिका में n = {N} ÷ {L} m = {n} फेरे प्रति मीटर, इसलिए B = μ₀nI = {B}, भीतर लगभग हर जगह समान।",
  "t2w":"क्षेत्र 1 ÷ r के अनुसार घटता है: दोगुनी दूरी पर आधा होकर {B2} रह जाता है। अभी यह पृथ्वी के क्षेत्र का {E} गुना है।",
  "t2l":"फेरे या धारा दोगुनी करने पर क्षेत्र दोगुना होकर {B2} हो जाता है; बड़ी कुंडली के केंद्र पर क्षेत्र कम होता है। यह पृथ्वी के क्षेत्र का {E} गुना है।",
  "t2s":"केवल प्रति मीटर फेरे और धारा मायने रखते हैं, त्रिज्या नहीं: n या I दोगुना करें तो B दोगुना होकर {B2} हो जाता है। यह पृथ्वी के क्षेत्र का {E} गुना है।",
  "t3.cable":"पूछिए: सैकड़ों ऐम्पियर वाले बिजली के तार के पास भी कंपास की सुई लगभग क्यों नहीं हिलती?",
  "t3.speaker":"पूछिए: जब संगीत का संकेत धारा उलटता है तो कुंडली के क्षेत्र का क्या होता है?",
  "t3.bell":"पूछिए: घंटी की कुंडली में पतले तार के इतने फेरे क्यों होते हैं?",
  "t3.mri":"पूछिए: लोहे के क्रोड के बिना स्कैनर इतना प्रबल क्षेत्र कैसे बनाता है?",
  "t4.cable":"इस दूरी पर तार का क्षेत्र {B} है, पृथ्वी के क्षेत्र का लगभग {E} गुना। घरों की बिजली प्रत्यावर्ती है, इसलिए क्षेत्र भी एक सेकंड में 50 बार उलटता है।",
  "t4.speaker":"कुंडली का {B} क्षेत्र स्थायी चुंबक से धक्का खाता है और शंकु को आगे-पीछे करके ध्वनि बनाता है।",
  "t4.bell":"कुंडली का {B} क्षेत्र लोहे की हथौड़ी को घंटे की ओर खींचता है; संपर्क टूटता है और हथौड़ी लौट आती है, बार-बार।",
  "t4.mri":"अस्पताल के बड़े स्कैनर अतिचालक परिनालिका में बहुत बड़ी धारा बिना प्रतिरोध के चलाते हैं, जिससे भीतर लगभग {B} क्षेत्र बनता है।",
  "q1w":"बोर्ड पर: एक लंबे सीधे तार में {I} A धारा है। उससे {r} m दूरी पर चुंबकीय क्षेत्र कितना है?",
  "q1l":"बोर्ड पर: {N} फेरों और {r} m त्रिज्या वाली वृत्ताकार कुंडली में {I} A धारा है। उसके केंद्र पर क्षेत्र कितना है?",
  "q1s":"बोर्ड पर: एक परिनालिका में {L} m लंबाई पर {N} फेरे हैं और {I} A धारा है। भीतर क्षेत्र कितना है?",
  "q2":"एक लंबे सीधे तार में {I} A धारा है। उससे {r} cm दूरी पर चुंबकीय क्षेत्र ज्ञात कीजिए।",
  "q3":"{N} फेरों और {r} cm त्रिज्या वाली वृत्ताकार कुंडली में {I} A धारा है। केंद्र पर क्षेत्र ज्ञात कीजिए।",
  "q4":"{L} cm लंबी परिनालिका में {N} फेरे हैं और {I} A धारा है। भीतर क्षेत्र ज्ञात कीजिए।",
  "c.out":"पृष्ठ से बाहर","c.earth":"पृथ्वी के क्षेत्र से तुलना","c.earthB":"पृथ्वी का क्षेत्र","c.rule":"दक्षिण-हस्त अंगुष्ठ नियम"
 },
 te:{
  "sw.dcable":"పైన వేలాడే విద్యుత్ తీగ","sw.dspeaker":"లౌడ్‌స్పీకర్ కాయిల్","sw.dbell":"బడి గంట కాయిల్","sw.dmri":"ఆసుపత్రి స్కానర్ కాయిల్","sw.dtoroid":"ఛార్జర్ చోక్","sw.dbusbar":"కర్మాగార స్విచ్‌బోర్డు","sw.dThis":"ఈ వలయం","sw.amp":"{I} A (ఆంపియర్‌లు: ఎంత విద్యుత్ ప్రవహిస్తుంది)","sw.s0":"{dev}: సరళ రేఖలో ప్రవాహం {amp}. {R} m దూరంలో అయస్కాంత క్షేత్రాన్ని తనిఖీ చేస్తాం.","sw.s11":"{dev}: {N} చుట్టు ఉన్న లూప్, వ్యాసార్ధం {R} m, ప్రవాహం {amp}. దాని కేంద్రం వద్ద క్షేత్రాన్ని తనిఖీ చేస్తాం.","sw.s1N":"{dev}: {N} చుట్లు ఉన్న లూప్, వ్యాసార్ధం {R} m, ప్రవాహం {amp}. దాని కేంద్రం వద్ద క్షేత్రాన్ని తనిఖీ చేస్తాం.","sw.s21":"{dev}: {L} m లో {N} చుట్టు ఉన్న పొడవైన కాయిల్, ప్రవాహం {amp}. లోపలి క్షేత్రాన్ని తనిఖీ చేస్తాం.","sw.s2N":"{dev}: {L} m లో {N} చుట్లు ఉన్న పొడవైన కాయిల్, ప్రవాహం {amp}. లోపలి క్షేత్రాన్ని తనిఖీ చేస్తాం.","sw.s31":"{dev}: {N} చుట్టు ఉన్న ఉంగరం ఆకార కాయిల్ (డోనట్ లాగా), కేంద్రం నుంచి {R} m, ప్రవాహం {amp}.","sw.s3N":"{dev}: {N} చుట్లు ఉన్న ఉంగరం ఆకార కాయిల్ (డోనట్ లాగా), కేంద్రం నుంచి {R} m, ప్రవాహం {amp}.","sw.s4":"{dev}: {R} m దూరంలో రెండు పొడవైన కడ్డీలు, ఒక్కోదానిలో ఒకే దిశలో ప్రవాహం {amp}.","sw.field":"విద్యుత్ ప్రవాహం <b>అయస్కాంత క్షేత్రాన్ని</b> ఏర్పరుస్తుంది: తీగ చుట్టూ కనిపించని వలయాలు (కుడి బొటనవేలు ప్రవాహం దిశలో, వేళ్ళు క్షేత్రం దిశలో ముడుచుకుంటాయి).","sw.turns":"తీగను చుట్లుగా చుడితే వలయాలు <b>కూడతాయి</b>.","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, మైక్రోటెస్లాలు: అయస్కాంత బలం ప్రమాణాలు{note}).","sw.noteT":"; 1 T, టెస్లా = 1,000,000 µT","sw.wire":"సరళ తీగకు, క్షేత్రం = 0.2 × ప్రవాహం ÷ దూరం: {sh}","sw.twice":"రెట్టింపు దూరంలో అది సగం బలం.","sw.loop":"లూప్ కేంద్రం వద్ద, క్షేత్రం = 0.628 × చుట్లు × ప్రవాహం ÷ వ్యాసార్ధం: {sh}","sw.sol":"మీటరుకు చుట్లు = {N} ÷ {L} {e} {n}. లోపలి క్షేత్రం = 1.26 × మీటరుకు చుట్లు × ప్రవాహం: {sh}","sw.tor":"ఉంగరం లోపల, క్షేత్రం = 0.2 × చుట్లు × ప్రవాహం ÷ వ్యాసార్ధం: {sh}","sw.outside":"ఉంగరం బయట అది దాదాపు 0.","sw.force":"ప్రతి కడ్డీ మరోదాని క్షేత్రంలో ఉంది, కాబట్టి ప్రతి మీటరుపై ఆకర్షణ {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (న్యూటన్‌లు: బల ప్రమాణాలు, కడ్డీ ప్రతి మీటరుకు{note}). ఒకే దిశ ప్రవాహాలు <b>ఆకర్షించుకుంటాయి</b>.","sw.noteMN":"; mN = న్యూటన్‌లో వెయ్యో వంతు","sw.noteUN":"; µN = న్యూటన్‌లో పది లక్షల వంతు","sw.strong":"{Bb} ప్రయోగశాలలోని అత్యుత్తమ అయస్కాంతాల కంటే చాలా బలమైనది: కేవలం ఊహ.","sw.e0":"ఇది భూమి క్షేత్రం (50 µT) లో వందో వంతు కంటే తక్కువ: దిక్సూచి దాన్ని గమనించదు.","sw.e1":"ఇది భూమి క్షేత్రానికి (50 µT) కేవలం {E} రెట్లు, దిక్సూచిని ఎక్కువగా తిప్పలేనంత బలహీనం.","sw.e2":"ఇది భూమి క్షేత్రానికి (50 µT) <b>{E} రెట్లు</b>, కాబట్టి దగ్గర్లోని దిక్సూచి దాన్ని అనుసరించి తిరుగుతుంది.","sw.safeCable":"విద్యుత్ తీగలు, స్విచ్‌బోర్డుల్లో ప్రాణాంతక వోల్టేజి ఉంటుంది: దూరంగా ఉండండి; లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్లు మాత్రమే వాటిపై పనిచేస్తారు.","sw.safeMri":"స్కానర్ అయస్కాంతాలు లోహాన్ని గట్టిగా లాగుతాయి: వాటి దగ్గరికి ఏం వెళ్ళాలో శిక్షణ పొందిన సిబ్బందే నిర్ణయిస్తారు.","sw.tryF":"ప్రయత్నించండి: దూరాన్ని రెట్టింపు చేసి, గులాబీ బల బాణాలు సగానికి తగ్గడం చూడండి.","sw.tryN":"ప్రయత్నించండి: చుట్లను రెట్టింపు చేసి, నీలి పట్టీ (భూమితో పోలిక) రెట్టింపు పొడవు కావడం చూడండి.","sw.tryI":"ప్రయత్నించండి: ప్రవాహాన్ని రెట్టింపు చేసి, గులాబీ క్షేత్ర విలువ రెట్టింపు కావడం చూడండి.",
  "ex.toroid":"🔌 ఛార్జర్‌లో టొరాయిడ్ చోక్","ex.busbar":"🏭 కర్మాగార స్విచ్‌బోర్డులో సమాంతర బస్ బార్లు","v.m":"అయస్కాంత భ్రామకం m = N·I·A","v.F":"తీగ ప్రతి మీటరుపై బలం","v.att":"తీగలు","v.attY":"ఆకర్షించుకుంటాయి (ఒకే దిశలో ప్రవాహాలు)","v.ring":"వలయం చుట్టూ, కోర్ లోపల","t1t":"{N} చుట్ల టొరాయిడ్‌లో {I} A ప్రవాహం ఉంటే, సగటు వ్యాసార్ధం {r} m వద్ద: B = μ₀NI ÷ 2πr = {B}, వలయం చుట్టూ.","t2t":"ఆంపియర్ నియమం: కోర్ లోపలి వృత్తం అన్ని N చుట్లను చుట్టుకుంటుంది, కాబట్టి B × 2πr = μ₀NI. బయటి వృత్తం నికర ప్రవాహాన్ని చుట్టుకోదు, కాబట్టి బయట B ≈ 0: క్షేత్రం వలయంలోనే ఉంటుంది. I రెట్టింపైతే B రెట్టింపై {B2}.","t1p":"ప్రతి తీగ మరొకదాని క్షేత్రం B = μ₀I ÷ 2πd = {B} లో ఉంటుంది, కాబట్టి ప్రతి మీటరుపై F = B·I·L = {F}. ఒకే దిశ ప్రవాహాలు ఆకర్షించుకుంటాయి; వ్యతిరేక దిశలు వికర్షించుకుంటాయి.","t2p":"ఆంపియర్ నిర్వచనం: 1 m దూరంలోని రెండు పొడవైన తిన్నని తీగల్లో ఒక్కొక్కదానిలో 1 A ఉంటే, అవి ప్రతి మీటరుపై 2 × 10⁻⁷ N తో ఆకర్షించుకుంటాయి. దూరం రెట్టింపైతే బలం సగం.","t3.toroid":"అడగండి: సోలినాయిడ్‌లా కాకుండా, టొరాయిడ్ బయటికి దాదాపు క్షేత్రాన్ని ఎందుకు వదలదు?","t3.busbar":"అడగండి: షార్ట్ సర్క్యూట్ వల్ల ప్రవాహం పది రెట్లయితే బార్ల మధ్య బలం ఏమవుతుంది? (బలం 100 రెట్లవుతుంది.)","t4.toroid":"ఛార్జర్లు, యాంప్లిఫైయర్లలోని వలయాకార (టొరాయిడల్) చోక్‌లు, ట్రాన్స్‌ఫార్మర్లు తమ క్షేత్రాన్ని కోర్‌లోనే ఉంచుతాయి, కాబట్టి దగ్గరి వలయాలకు తక్కువ ఆటంకం. ఇక్కడ B = {B}.","t4.busbar":"కర్మాగార స్విచ్‌బోర్డులో రాగి బస్ బార్లు పక్కపక్కనే భారీ ప్రవాహాలను మోస్తాయి: ఇక్కడ ప్రతి మీటరుపై {F}, షార్ట్ సర్క్యూట్‌లో ఇంకా చాలా ఎక్కువ, అందుకే వాటిని గట్టిగా బిగిస్తారు. స్విచ్‌బోర్డుల లోపల లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్లు మాత్రమే పని చేయాలి.","t5m":"ప్రవాహం ఉన్న లూప్ ఒక అయస్కాంత ద్విధ్రువం: దాని అయస్కాంత భ్రామకం m = N·I·A = {m} A·m². దూరం నుండి దాని క్షేత్రం దండ అయస్కాంతం లాగే ఉంటుంది; ప్రవాహం అపసవ్య దిశలో తిరిగే ముఖం ఉత్తర ధ్రువం.","q1t":"బోర్డుపై: ఒక టొరాయిడ్‌కు {N} చుట్లు, ప్రవాహం {I} A. సగటు వ్యాసార్ధం {r} m వద్ద దాని లోపలి క్షేత్రం కనుగొనండి.","q1p":"బోర్డుపై: {r} m దూరంలోని రెండు పొడవైన సమాంతర తీగల్లో ఒక్కొక్కదానిలో ఒకే దిశలో {I} A. తీగ ప్రతి మీటరుపై బలం కనుగొనండి.","s1p":"ఒకే దిశ → తీగలు ఆకర్షించుకుంటాయి","q5":"{r} cm సగటు వ్యాసార్ధం గల టొరాయిడ్‌కు {N} చుట్లు, ప్రవాహం {I} A. దాని కోర్ లోపలి క్షేత్రం కనుగొనండి.","q6":"{d} cm దూరంలోని రెండు పొడవైన సమాంతర తీగల్లో వ్యతిరేక దిశల్లో {a} A, {b} A. ప్రతి మీటరుపై బలం కనుగొని, ఆకర్షణా వికర్షణా చెప్పండి.","s6":"వ్యతిరేక దిశలు → తీగలు వికర్షించుకుంటాయి","q7":"{N} చుట్లు, {r} cm వ్యాసార్ధం గల వృత్తాకార తీగచుట్టలో {I} A. దాని అయస్కాంత భ్రామకం కనుగొనండి.",
  "name":"బయో–సవర్ట్ నియమం & ఆంపియర్ నియమం",
  "fsub":"పొడవైన తిన్నని తీగ నుండి r దూరంలో క్షేత్రం · N చుట్లు, R వ్యాసార్ధం గల వృత్తాకార తీగచుట్ట కేంద్రం వద్ద · పొడవైన సోలినాయిడ్ లోపల, n = N ÷ L మీటరుకు చుట్లు; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"ప్రతి విద్యుత్ ప్రవాహం తన చుట్టూ అయస్కాంత క్షేత్రాన్ని ఏర్పరుస్తుంది. బయో–సవర్ట్ నియమం తీగలోని ప్రతి చిన్న ముక్క క్షేత్రాన్ని కలుపుతుంది; సౌష్ఠవ ఆకారాలకు ఆంపియర్ వలయ నియమం అదే సమాధానాన్ని త్వరగా ఇస్తుంది. క్షేత్ర రేఖలు తిన్నని తీగ చుట్టూ వృత్తాలుగా (కుడిచేతి బొటనవేలు నియమం), తీగచుట్ట మధ్య నుండి నేరుగా, సోలినాయిడ్ లోపల దాదాపు సమానంగా ఉంటాయి.",
  "p.shape":"ఆకారం","p.I":"విద్యుత్ ప్రవాహం I","p.r":"దూరం r లేదా వ్యాసార్ధం R","p.N":"చుట్ల సంఖ్య N","p.L":"సోలినాయిడ్ పొడవు L",
  "ex.cable":"🔌 పైన ఉన్న విద్యుత్ తీగ","ex.speaker":"🔊 లౌడ్‌స్పీకర్ తీగచుట్ట","ex.bell":"🔔 పాఠశాల విద్యుత్ గంట","ex.mri":"🏥 ఆసుపత్రి స్కానర్ తీగచుట్ట",
  "v.B":"అయస్కాంత క్షేత్రం B","v.E":"భూమి క్షేత్రం (50 µT) తో పోలిస్తే","v.n":"మీటరుకు చుట్లు n","v.dir":"క్షేత్ర దిశ","v.circ":"తీగ చుట్టూ వృత్తాలుగా","v.axis":"అక్షం వెంట",
  "t1w":"{I} A ప్రవాహం ఉన్న తిన్నని తీగ {r} m దూరంలో B = μ₀I ÷ 2πr = {B} ఇస్తుంది, తీగ చుట్టూ వృత్తాలుగా.",
  "t1l":"{N} చుట్లు, {r} m వ్యాసార్ధం, {I} A ప్రవాహం గల తీగచుట్ట కేంద్రం వద్ద: B = μ₀NI ÷ 2R = {B}, అక్షం వెంట.",
  "t1s":"సోలినాయిడ్‌లో n = {N} ÷ {L} m = {n} చుట్లు మీటరుకు, కాబట్టి B = μ₀nI = {B}, లోపల దాదాపు అంతటా ఒకేలా.",
  "t2w":"క్షేత్రం 1 ÷ r గా తగ్గుతుంది: రెట్టింపు దూరంలో సగమై {B2} అవుతుంది. ఇప్పుడు ఇది భూమి క్షేత్రానికి {E} రెట్లు.",
  "t2l":"చుట్లు లేదా ప్రవాహం రెట్టింపైతే క్షేత్రం {B2} కి రెట్టింపు అవుతుంది; పెద్ద తీగచుట్ట కేంద్రం వద్ద క్షేత్రం తక్కువ. ఇది భూమి క్షేత్రానికి {E} రెట్లు.",
  "t2s":"మీటరుకు చుట్లు, ప్రవాహం మాత్రమే ముఖ్యం, వ్యాసార్ధం కాదు: n లేదా I రెట్టింపైతే B {B2} అవుతుంది. ఇది భూమి క్షేత్రానికి {E} రెట్లు.",
  "t3.cable":"అడగండి: వందల ఆంపియర్ల విద్యుత్ తీగ దగ్గర కూడా దిక్సూచి సూది ఎందుకు దాదాపు కదలదు?",
  "t3.speaker":"అడగండి: సంగీత సంకేతం ప్రవాహాన్ని తిప్పినప్పుడు తీగచుట్ట క్షేత్రానికి ఏమవుతుంది?",
  "t3.bell":"అడగండి: గంట తీగచుట్టలో సన్నని తీగ ఇన్ని చుట్లు ఎందుకు ఉంటాయి?",
  "t3.mri":"అడగండి: ఇనుప కోర్ లేకుండా స్కానర్ ఇంత బలమైన క్షేత్రాన్ని ఎలా పొందుతుంది?",
  "t4.cable":"ఈ దూరంలో తీగ క్షేత్రం {B}, భూమి క్షేత్రానికి సుమారు {E} రెట్లు. ఇంటి విద్యుత్ ఏకాంతర ప్రవాహం, కాబట్టి క్షేత్రం కూడా సెకనుకు 50 సార్లు తిరుగుతుంది.",
  "t4.speaker":"తీగచుట్ట {B} క్షేత్రం శాశ్వత అయస్కాంతాన్ని నెడుతుంది, శంకువును ముందుకు వెనక్కు కదిలించి శబ్దం చేస్తుంది.",
  "t4.bell":"తీగచుట్ట {B} క్షేత్రం ఇనుప సుత్తిని గంట వైపు లాగుతుంది; సంబంధం తెగి సుత్తి వెనక్కు వస్తుంది, మళ్ళీ మళ్ళీ.",
  "t4.mri":"ఆసుపత్రి పెద్ద స్కానర్లు నిరోధం లేని అతివాహక సోలినాయిడ్‌లో చాలా పెద్ద ప్రవాహం పంపి లోపల సుమారు {B} క్షేత్రం పొందుతాయి.",
  "q1w":"బోర్డుపై: పొడవైన తిన్నని తీగలో {I} A ప్రవాహం ఉంది. దాని నుండి {r} m దూరంలో అయస్కాంత క్షేత్రం ఎంత?",
  "q1l":"బోర్డుపై: {N} చుట్లు, {r} m వ్యాసార్ధం గల వృత్తాకార తీగచుట్టలో {I} A ప్రవాహం ఉంది. కేంద్రం వద్ద క్షేత్రం ఎంత?",
  "q1s":"బోర్డుపై: ఒక సోలినాయిడ్‌కు {L} m పొడవులో {N} చుట్లు ఉన్నాయి, {I} A ప్రవాహం ఉంది. లోపల క్షేత్రం ఎంత?",
  "q2":"పొడవైన తిన్నని తీగలో {I} A ప్రవాహం ఉంది. దాని నుండి {r} cm దూరంలో అయస్కాంత క్షేత్రం కనుగొనండి.",
  "q3":"{N} చుట్లు, {r} cm వ్యాసార్ధం గల వృత్తాకార తీగచుట్టలో {I} A ప్రవాహం ఉంది. కేంద్రం వద్ద క్షేత్రం కనుగొనండి.",
  "q4":"{L} cm పొడవైన సోలినాయిడ్‌కు {N} చుట్లు ఉన్నాయి, {I} A ప్రవాహం ఉంది. లోపల క్షేత్రం కనుగొనండి.",
  "c.out":"పేజీ నుండి బయటకు","c.earth":"భూమి క్షేత్రంతో పోలిక","c.earthB":"భూమి క్షేత్రం","c.rule":"కుడిచేతి బొటనవేలు నియమం"
 },
 ta:{
  "sw.dcable":"மேலே செல்லும் மின் கம்பிவடம்","sw.dspeaker":"ஒலிபெருக்கிச் சுருள்","sw.dbell":"பள்ளி மணியின் சுருள்","sw.dmri":"மருத்துவமனை வருடியின் சுருள்","sw.dtoroid":"மின்னேற்றியின் அடைப்புச் சுருள்","sw.dbusbar":"தொழிற்சாலை மின்பலகை","sw.dThis":"இந்தச் சுற்று","sw.amp":"{I} A (ஆம்பியர்: எவ்வளவு மின்சாரம் பாய்கிறது)","sw.s0":"{dev}: நேர்கோட்டில் மின்னோட்டம் {amp}. {R} m தொலைவில் காந்தப்புலத்தைச் சரிபார்க்கிறோம்.","sw.s11":"{dev}: {N} சுற்று கொண்ட வளையம், ஆரம் {R} m, மின்னோட்டம் {amp}. அதன் மையத்தில் புலத்தைச் சரிபார்க்கிறோம்.","sw.s1N":"{dev}: {N} சுற்றுகள் கொண்ட வளையம், ஆரம் {R} m, மின்னோட்டம் {amp}. அதன் மையத்தில் புலத்தைச் சரிபார்க்கிறோம்.","sw.s21":"{dev}: {L} m நீளத்தில் {N} சுற்று கொண்ட நீண்ட சுருள், மின்னோட்டம் {amp}. உள்ளே புலத்தைச் சரிபார்க்கிறோம்.","sw.s2N":"{dev}: {L} m நீளத்தில் {N} சுற்றுகள் கொண்ட நீண்ட சுருள், மின்னோட்டம் {amp}. உள்ளே புலத்தைச் சரிபார்க்கிறோம்.","sw.s31":"{dev}: {N} சுற்று கொண்ட வளைய வடிவச் சுருள் (டோனட் போல), மையத்திலிருந்து {R} m, மின்னோட்டம் {amp}.","sw.s3N":"{dev}: {N} சுற்றுகள் கொண்ட வளைய வடிவச் சுருள் (டோனட் போல), மையத்திலிருந்து {R} m, மின்னோட்டம் {amp}.","sw.s4":"{dev}: {R} m இடைவெளியில் இரண்டு நீண்ட கம்பிகள், ஒவ்வொன்றிலும் ஒரே திசையில் மின்னோட்டம் {amp}.","sw.field":"மின்னோட்டம் <b>காந்தப்புலத்தை</b> உருவாக்குகிறது: கம்பியைச் சுற்றிக் கண்ணுக்குத் தெரியாத வளையங்கள் (வலக் கட்டைவிரல் மின்னோட்டத் திசையில், விரல்கள் புலத்தின் திசையில் மடங்குகின்றன).","sw.turns":"கம்பியைச் சுற்றுகளாகச் சுற்றினால் வளையங்கள் <b>கூடுகின்றன</b>.","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, மைக்ரோடெஸ்லா: காந்த வலிமையின் அலகு{note}).","sw.noteT":"; 1 T, டெஸ்லா = 1,000,000 µT","sw.wire":"நேரான கம்பிக்கு, புலம் = 0.2 × மின்னோட்டம் ÷ தொலைவு: {sh}","sw.twice":"இரு மடங்கு தொலைவில் அது பாதி வலிமை.","sw.loop":"வளையத்தின் மையத்தில், புலம் = 0.628 × சுற்றுகள் × மின்னோட்டம் ÷ ஆரம்: {sh}","sw.sol":"மீட்டருக்குச் சுற்றுகள் = {N} ÷ {L} {e} {n}. உள்ளே புலம் = 1.26 × மீட்டருக்குச் சுற்றுகள் × மின்னோட்டம்: {sh}","sw.tor":"வளையத்துக்குள், புலம் = 0.2 × சுற்றுகள் × மின்னோட்டம் ÷ ஆரம்: {sh}","sw.outside":"வளையத்துக்கு வெளியே அது ஏறக்குறைய 0.","sw.force":"ஒவ்வொரு கம்பியும் மற்றதன் புலத்தில் உள்ளது, எனவே ஒவ்வொரு மீட்டரும் ஈர்க்கப்படும் விசை {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (நியூட்டன்: விசையின் அலகு, கம்பியின் ஒவ்வொரு மீட்டருக்கும்{note}). ஒரே திசை மின்னோட்டங்கள் <b>ஈர்க்கின்றன</b>.","sw.noteMN":"; mN = நியூட்டனின் ஆயிரத்தில் ஒரு பங்கு","sw.noteUN":"; µN = நியூட்டனின் பத்து லட்சத்தில் ஒரு பங்கு","sw.strong":"{Bb} ஆய்வகத்தின் சிறந்த காந்தங்களை விட மிக வலிமையானது: ஒரு கற்பனை மட்டுமே.","sw.e0":"இது புவியின் புலத்தில் (50 µT) நூற்றில் ஒரு பங்கை விடக் குறைவு: திசைகாட்டி இதைக் கவனிக்காது.","sw.e1":"இது புவியின் புலத்தின் (50 µT) {E} மடங்கு மட்டுமே, திசைகாட்டியை அதிகம் திருப்ப முடியாத அளவு வலிமை குறைவு.","sw.e2":"இது புவியின் புலத்தின் (50 µT) <b>{E} மடங்கு</b>, எனவே அருகிலுள்ள திசைகாட்டி அதைப் பின்தொடர்ந்து திரும்பும்.","sw.safeCable":"மின் கம்பிவடங்களிலும் மின்பலகைகளிலும் உயிரைப் பறிக்கும் மின்னழுத்தம் உள்ளது: தள்ளி இருங்கள்; உரிமம் பெற்ற மின் பணியாளர்கள் மட்டுமே அவற்றில் வேலை செய்கிறார்கள்.","sw.safeMri":"வருடிக் காந்தங்கள் உலோகத்தை வலுவாக இழுக்கின்றன: அவற்றின் அருகே எது போகலாம் என்பதைப் பயிற்சி பெற்ற பணியாளர்களே முடிவு செய்கிறார்கள்.","sw.tryF":"முயன்று பாருங்கள்: தொலைவை இருமடங்காக்கி, இளஞ்சிவப்பு விசை அம்புகள் பாதியாவதைப் பாருங்கள்.","sw.tryN":"முயன்று பாருங்கள்: சுற்றுகளை இருமடங்காக்கி, நீலப் பட்டை (புவியுடன் ஒப்பீடு) இருமடங்கு நீளமாவதைப் பாருங்கள்.","sw.tryI":"முயன்று பாருங்கள்: மின்னோட்டத்தை இருமடங்காக்கி, இளஞ்சிவப்புப் புல மதிப்பு இருமடங்காவதைப் பாருங்கள்.",
  "ex.toroid":"🔌 மின்னேற்றியில் வளையச் சுருள்","ex.busbar":"🏭 தொழிற்சாலை சுவிட்ச்பலகையில் இணையான பஸ் பட்டைகள்","v.m":"காந்தத் திருப்புத்திறன் m = N·I·A","v.F":"கம்பியின் ஒவ்வொரு மீட்டர் மீதும் விசை","v.att":"கம்பிகள்","v.attY":"ஈர்க்கின்றன (ஒரே திசை மின்னோட்டங்கள்)","v.ring":"வளையத்தைச் சுற்றி, உள்ளகத்துக்குள்","t1t":"{N} சுற்றுகள் உள்ள வளையச் சுருளில் {I} A பாயும்போது, சராசரி ஆரம் {r} m இல்: B = μ₀NI ÷ 2πr = {B}, வளையத்தைச் சுற்றி.","t2t":"ஆம்பியர் விதி: உள்ளகத்துக்குள் உள்ள வட்டம் எல்லா N சுற்றுகளையும் சூழ்கிறது, எனவே B × 2πr = μ₀NI. வெளி வட்டம் நிகர மின்னோட்டம் எதையும் சூழ்வதில்லை, எனவே வெளியே B ≈ 0: புலம் வளையத்துக்குள்ளேயே இருக்கும். I இரட்டித்தால் B இரட்டித்து {B2}.","t1p":"ஒவ்வொரு கம்பியும் மற்றதன் புலம் B = μ₀I ÷ 2πd = {B} இல் உள்ளது, எனவே ஒவ்வொரு மீட்டரும் F = B·I·L = {F} உணர்கிறது. ஒரே திசை மின்னோட்டங்கள் ஈர்க்கின்றன; எதிர்த் திசைகள் விலக்குகின்றன.","t2p":"ஆம்பியரின் வரையறை: 1 m இடைவெளியில் உள்ள இரு நீண்ட நேரான கம்பிகளில் ஒவ்வொன்றிலும் 1 A பாய்ந்தால், ஒவ்வொரு மீட்டரிலும் 2 × 10⁻⁷ N விசையுடன் ஈர்க்கின்றன. இடைவெளி இரட்டித்தால் விசை பாதி.","t3.toroid":"கேளுங்கள்: வரிச்சுருளைப் போலல்லாமல், வளையச் சுருள் ஏன் வெளியே ஏறத்தாழ புலத்தைக் கசியவிடுவதில்லை?","t3.busbar":"கேளுங்கள்: குறுக்குச் சுற்றால் மின்னோட்டம் பத்து மடங்கானால் பட்டைகளுக்கு இடையிலான விசைக்கு என்ன ஆகும்? (விசை 100 மடங்காகும்.)","t4.toroid":"மின்னேற்றிகள், பெருக்கிகளில் உள்ள வளைய வடிவ சுருள்களும் மின்மாற்றிகளும் தங்கள் புலத்தை உள்ளகத்துக்குள் வைத்திருக்கின்றன; எனவே அருகிலுள்ள சுற்றுகளைக் குறைவாகவே பாதிக்கின்றன. இங்கு B = {B}.","t4.busbar":"தொழிற்சாலை சுவிட்ச்பலகையில் செப்பு பஸ் பட்டைகள் அருகருகே பெரும் மின்னோட்டங்களைச் சுமக்கின்றன: இங்கு ஒவ்வொரு மீட்டரிலும் {F}, குறுக்குச் சுற்றில் இன்னும் மிக அதிகம்; எனவே அவை உறுதியாகப் பொருத்தப்படுகின்றன. சுவிட்ச்பலகைகளுக்குள் உரிமம் பெற்ற மின்பணியாளர்கள் மட்டுமே வேலை செய்ய வேண்டும்.","t5m":"மின்னோட்டம் பாயும் வளையம் ஒரு காந்த இருமுனை: அதன் காந்தத் திருப்புத்திறன் m = N·I·A = {m} A·m². தொலைவிலிருந்து அதன் புலம் சட்டக்காந்தத்தின் புலம் போலவே தெரியும்; மின்னோட்டம் இடஞ்சுழியாகச் சுற்றும் முகம் வடமுனை.","q1t":"பலகையில்: ஒரு வளையச் சுருளில் {N} சுற்றுகள், மின்னோட்டம் {I} A. சராசரி ஆரம் {r} m இல் அதன் உள்ளே புலத்தைக் காண்க.","q1p":"பலகையில்: {r} m இடைவெளியில் உள்ள இரு நீண்ட இணைக் கம்பிகளில் ஒவ்வொன்றிலும் ஒரே திசையில் {I} A பாய்கிறது. கம்பியின் ஒவ்வொரு மீட்டர் மீதும் விசையைக் காண்க.","s1p":"ஒரே திசை → கம்பிகள் ஈர்க்கின்றன","q5":"சராசரி ஆரம் {r} cm உள்ள வளையச் சுருளில் {N} சுற்றுகள், மின்னோட்டம் {I} A. அதன் உள்ளகத்தில் புலத்தைக் காண்க.","q6":"{d} cm இடைவெளியில் உள்ள இரு நீண்ட இணைக் கம்பிகளில் எதிர்த் திசைகளில் {a} A, {b} A பாய்கின்றன. ஒவ்வொரு மீட்டர் மீதும் விசையைக் கண்டு, ஈர்க்கின்றனவா விலக்குகின்றனவா எனக் கூறுக.","s6":"எதிர்த் திசைகள் → கம்பிகள் விலக்குகின்றன","q7":"{N} சுற்றுகள், ஆரம் {r} cm உள்ள வட்டச் சுருளில் {I} A பாய்கிறது. அதன் காந்தத் திருப்புத்திறனைக் காண்க.",
  "name":"பயோ–சவார்ட் விதி & ஆம்பியர் விதி",
  "fsub":"நீண்ட நேரான கம்பியிலிருந்து r தொலைவில் புலம் · N சுற்றுகள், R ஆரம் கொண்ட வட்டக் கம்பிச்சுருளின் மையத்தில் · நீண்ட வரிச்சுருளின் உள்ளே, n = N ÷ L மீட்டருக்குச் சுற்றுகள்; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"ஒவ்வொரு மின்னோட்டமும் தன்னைச் சுற்றி காந்தப்புலத்தை உருவாக்குகிறது. பயோ–சவார்ட் விதி கம்பியின் ஒவ்வொரு சிறு பகுதியின் புலத்தையும் கூட்டுகிறது; சமச்சீர் வடிவங்களுக்கு ஆம்பியர் சுற்று விதி அதே விடையை விரைவாகத் தருகிறது. புலக்கோடுகள் நேரான கம்பியைச் சுற்றி வட்டமாகவும் (வலக்கை கட்டைவிரல் விதி), சுருளின் நடுவே நேராகவும், வரிச்சுருளின் உள்ளே ஏறக்குறைய சீராகவும் செல்கின்றன.",
  "p.shape":"வடிவம்","p.I":"மின்னோட்டம் I","p.r":"தொலைவு r அல்லது ஆரம் R","p.N":"சுற்றுகளின் எண்ணிக்கை N","p.L":"வரிச்சுருளின் நீளம் L",
  "ex.cable":"🔌 மேலே செல்லும் மின்கம்பி","ex.speaker":"🔊 ஒலிபெருக்கிச் சுருள்","ex.bell":"🔔 பள்ளி மின் மணி","ex.mri":"🏥 மருத்துவமனை ஸ்கேனர் சுருள்",
  "v.B":"காந்தப்புலம் B","v.E":"புவியின் புலத்துடன் (50 µT) ஒப்பிட","v.n":"மீட்டருக்குச் சுற்றுகள் n","v.dir":"புலத்தின் திசை","v.circ":"கம்பியைச் சுற்றி வட்டமாக","v.axis":"அச்சின் வழியே",
  "t1w":"{I} A மின்னோட்டம் உள்ள நேரான கம்பி {r} m தொலைவில் B = μ₀I ÷ 2πr = {B} தருகிறது, கம்பியைச் சுற்றி வட்டமாக.",
  "t1l":"{N} சுற்றுகள், {r} m ஆரம், {I} A மின்னோட்டம் கொண்ட சுருளின் மையத்தில்: B = μ₀NI ÷ 2R = {B}, அச்சின் வழியே.",
  "t1s":"வரிச்சுருளில் n = {N} ÷ {L} m = {n} சுற்றுகள் மீட்டருக்கு, எனவே B = μ₀nI = {B}, உள்ளே ஏறக்குறைய எங்கும் ஒரே அளவு.",
  "t2w":"புலம் 1 ÷ r ஆகக் குறைகிறது: இரு மடங்கு தொலைவில் பாதியாகி {B2} ஆகிறது. இப்போது இது புவிப் புலத்தின் {E} மடங்கு.",
  "t2l":"சுற்றுகளையோ மின்னோட்டத்தையோ இரு மடங்காக்கினால் புலம் {B2} ஆக இரு மடங்காகும்; பெரிய சுருளின் மையத்தில் புலம் குறைவு. இது புவிப் புலத்தின் {E} மடங்கு.",
  "t2s":"மீட்டருக்குச் சுற்றுகளும் மின்னோட்டமும் மட்டுமே முக்கியம், ஆரம் அல்ல: n அல்லது I இரு மடங்கானால் B {B2} ஆகும். இது புவிப் புலத்தின் {E} மடங்கு.",
  "t3.cable":"கேளுங்கள்: நூற்றுக்கணக்கான ஆம்பியர் செல்லும் மின்கம்பி அருகிலும் திசைகாட்டி ஏன் அதிகம் அசைவதில்லை?",
  "t3.speaker":"கேளுங்கள்: இசைச் சமிக்ஞை மின்னோட்டத்தைத் திருப்பும்போது சுருளின் புலத்துக்கு என்ன ஆகிறது?",
  "t3.bell":"கேளுங்கள்: மணியின் சுருளில் மெல்லிய கம்பி ஏன் இத்தனை சுற்றுகள் உள்ளது?",
  "t3.mri":"கேளுங்கள்: இரும்பு உள்ளகம் இல்லாமல் ஸ்கேனர் இவ்வளவு வலிய புலத்தை எப்படிப் பெறுகிறது?",
  "t4.cable":"இந்தத் தொலைவில் கம்பியின் புலம் {B}, புவிப் புலத்தின் ஏறக்குறைய {E} மடங்கு. வீட்டு மின்சாரம் மாறுதிசை மின்னோட்டம், எனவே புலமும் வினாடிக்கு 50 முறை திரும்புகிறது.",
  "t4.speaker":"சுருளின் {B} புலம் நிலைக்காந்தத்தைத் தள்ளி, கூம்பை முன்னும் பின்னும் நகர்த்தி ஒலியை உருவாக்குகிறது.",
  "t4.bell":"சுருளின் {B} புலம் இரும்புச் சுத்தியலை மணியை நோக்கி இழுக்கிறது; தொடர்பு அறுந்து சுத்தியல் திரும்புகிறது, மீண்டும் மீண்டும்.",
  "t4.mri":"மருத்துவமனையின் பெரிய ஸ்கேனர்கள் மின்தடை இல்லாத மீக்கடத்தி வரிச்சுருளில் மிகப் பெரிய மின்னோட்டம் செலுத்தி உள்ளே ஏறக்குறைய {B} புலம் பெறுகின்றன.",
  "q1w":"பலகையில்: நீண்ட நேரான கம்பியில் {I} A மின்னோட்டம் உள்ளது. அதிலிருந்து {r} m தொலைவில் காந்தப்புலம் எவ்வளவு?",
  "q1l":"பலகையில்: {N} சுற்றுகள், {r} m ஆரம் கொண்ட வட்டச் சுருளில் {I} A மின்னோட்டம் உள்ளது. மையத்தில் புலம் எவ்வளவு?",
  "q1s":"பலகையில்: ஒரு வரிச்சுருளில் {L} m நீளத்தில் {N} சுற்றுகள், {I} A மின்னோட்டம் உள்ளது. உள்ளே புலம் எவ்வளவு?",
  "q2":"நீண்ட நேரான கம்பியில் {I} A மின்னோட்டம் உள்ளது. அதிலிருந்து {r} cm தொலைவில் காந்தப்புலத்தைக் காண்க.",
  "q3":"{N} சுற்றுகள், {r} cm ஆரம் கொண்ட வட்டச் சுருளில் {I} A மின்னோட்டம் உள்ளது. மையத்தில் புலத்தைக் காண்க.",
  "q4":"{L} cm நீள வரிச்சுருளில் {N} சுற்றுகள், {I} A மின்னோட்டம் உள்ளது. உள்ளே புலத்தைக் காண்க.",
  "c.out":"பக்கத்திலிருந்து வெளியே","c.earth":"புவிப் புலத்துடன் ஒப்பீடு","c.earthB":"புவிப் புலம்","c.rule":"வலக்கை கட்டைவிரல் விதி"
 },
 kn:{
  "sw.dcable":"ಮೇಲೆ ಹಾದುಹೋಗುವ ವಿದ್ಯುತ್ ಕೇಬಲ್","sw.dspeaker":"ಧ್ವನಿವರ್ಧಕದ ಸುರುಳಿ","sw.dbell":"ಶಾಲಾ ಗಂಟೆಯ ಸುರುಳಿ","sw.dmri":"ಆಸ್ಪತ್ರೆಯ ಸ್ಕ್ಯಾನರ್‌ನ ಸುರುಳಿ","sw.dtoroid":"ಚಾರ್ಜರ್‌ನ ಚೋಕ್","sw.dbusbar":"ಕಾರ್ಖಾನೆಯ ಸ್ವಿಚ್‌ಬೋರ್ಡ್","sw.dThis":"ಈ ಮಂಡಲ","sw.amp":"{I} A (ಆಂಪಿಯರ್: ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ)","sw.s0":"{dev}: ನೇರ ರೇಖೆಯಲ್ಲಿ ಪ್ರವಾಹ {amp}. {R} m ದೂರದಲ್ಲಿ ಕಾಂತಕ್ಷೇತ್ರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.","sw.s11":"{dev}: {N} ಸುತ್ತಿನ ಕುಣಿಕೆ, ತ್ರಿಜ್ಯ {R} m, ಪ್ರವಾಹ {amp}. ಅದರ ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.","sw.s1N":"{dev}: {N} ಸುತ್ತುಗಳ ಕುಣಿಕೆ, ತ್ರಿಜ್ಯ {R} m, ಪ್ರವಾಹ {amp}. ಅದರ ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.","sw.s21":"{dev}: {L} m ಉದ್ದದಲ್ಲಿ {N} ಸುತ್ತಿನ ಉದ್ದ ಸುರುಳಿ, ಪ್ರವಾಹ {amp}. ಒಳಗಿನ ಕ್ಷೇತ್ರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.","sw.s2N":"{dev}: {L} m ಉದ್ದದಲ್ಲಿ {N} ಸುತ್ತುಗಳ ಉದ್ದ ಸುರುಳಿ, ಪ್ರವಾಹ {amp}. ಒಳಗಿನ ಕ್ಷೇತ್ರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.","sw.s31":"{dev}: {N} ಸುತ್ತಿನ ಉಂಗುರಾಕಾರದ ಸುರುಳಿ (ಡೋನಟ್‌ನಂತೆ), ಕೇಂದ್ರದಿಂದ {R} m, ಪ್ರವಾಹ {amp}.","sw.s3N":"{dev}: {N} ಸುತ್ತುಗಳ ಉಂಗುರಾಕಾರದ ಸುರುಳಿ (ಡೋನಟ್‌ನಂತೆ), ಕೇಂದ್ರದಿಂದ {R} m, ಪ್ರವಾಹ {amp}.","sw.s4":"{dev}: {R} m ಅಂತರದಲ್ಲಿ ಎರಡು ಉದ್ದ ಸರಳುಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಪ್ರವಾಹ {amp}.","sw.field":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ <b>ಕಾಂತಕ್ಷೇತ್ರ</b>ವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ: ತಂತಿಯ ಸುತ್ತ ಕಾಣದ ಉಂಗುರಗಳು (ಬಲಗೈ ಹೆಬ್ಬೆರಳು ಪ್ರವಾಹದ ದಿಕ್ಕಿನಲ್ಲಿ, ಬೆರಳುಗಳು ಕ್ಷೇತ್ರದ ದಿಕ್ಕಿನಲ್ಲಿ ಬಾಗುತ್ತವೆ).","sw.turns":"ತಂತಿಯನ್ನು ಸುತ್ತುಗಳಾಗಿ ಸುತ್ತಿದರೆ ಉಂಗುರಗಳು <b>ಕೂಡುತ್ತವೆ</b>.","sw.sh":"{f} {eq} <b>{Bs} µT</b>{bb} (µT, ಮೈಕ್ರೋಟೆಸ್ಲಾ: ಕಾಂತ ಬಲದ ಏಕಮಾನ{note}).","sw.noteT":"; 1 T, ಟೆಸ್ಲಾ = 1,000,000 µT","sw.wire":"ನೇರ ತಂತಿಗೆ, ಕ್ಷೇತ್ರ = 0.2 × ಪ್ರವಾಹ ÷ ದೂರ: {sh}","sw.twice":"ಎರಡು ಪಟ್ಟು ದೂರದಲ್ಲಿ ಅದು ಅರ್ಧ ಬಲ.","sw.loop":"ಕುಣಿಕೆಯ ಕೇಂದ್ರದಲ್ಲಿ, ಕ್ಷೇತ್ರ = 0.628 × ಸುತ್ತುಗಳು × ಪ್ರವಾಹ ÷ ತ್ರಿಜ್ಯ: {sh}","sw.sol":"ಮೀಟರಿಗೆ ಸುತ್ತುಗಳು = {N} ÷ {L} {e} {n}. ಒಳಗಿನ ಕ್ಷೇತ್ರ = 1.26 × ಮೀಟರಿಗೆ ಸುತ್ತುಗಳು × ಪ್ರವಾಹ: {sh}","sw.tor":"ಉಂಗುರದ ಒಳಗೆ, ಕ್ಷೇತ್ರ = 0.2 × ಸುತ್ತುಗಳು × ಪ್ರವಾಹ ÷ ತ್ರಿಜ್ಯ: {sh}","sw.outside":"ಉಂಗುರದ ಹೊರಗೆ ಅದು ಸುಮಾರು 0.","sw.force":"ಪ್ರತಿ ಸರಳು ಇನ್ನೊಂದರ ಕ್ಷೇತ್ರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಮೀಟರ್ ಮೇಲಿನ ಎಳೆತ {Bs} ÷ 1,000,000 × {I} {e} <b>{F}</b> (ನ್ಯೂಟನ್: ಬಲದ ಏಕಮಾನ, ಸರಳಿನ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ{note}). ಒಂದೇ ದಿಕ್ಕಿನ ಪ್ರವಾಹಗಳು <b>ಆಕರ್ಷಿಸುತ್ತವೆ</b>.","sw.noteMN":"; mN = ನ್ಯೂಟನ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ","sw.noteUN":"; µN = ನ್ಯೂಟನ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ","sw.strong":"{Bb} ಪ್ರಯೋಗಾಲಯದ ಅತ್ಯುತ್ತಮ ಆಯಸ್ಕಾಂತಗಳಿಗಿಂತ ತುಂಬಾ ಬಲಶಾಲಿ: ಕೇವಲ ಕಲ್ಪನೆ.","sw.e0":"ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ (50 µT) ನೂರನೇ ಒಂದು ಭಾಗಕ್ಕಿಂತ ಕಡಿಮೆ: ದಿಕ್ಸೂಚಿ ಇದನ್ನು ಗಮನಿಸುವುದಿಲ್ಲ.","sw.e1":"ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ (50 µT) ಕೇವಲ {E} ಪಟ್ಟು, ದಿಕ್ಸೂಚಿಯನ್ನು ಹೆಚ್ಚು ತಿರುಗಿಸಲಾಗದಷ್ಟು ದುರ್ಬಲ.","sw.e2":"ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ (50 µT) <b>{E} ಪಟ್ಟು</b>, ಆದ್ದರಿಂದ ಹತ್ತಿರದ ದಿಕ್ಸೂಚಿ ಅದನ್ನು ಅನುಸರಿಸಿ ತಿರುಗುತ್ತದೆ.","sw.safeCable":"ವಿದ್ಯುತ್ ಕೇಬಲ್‌ಗಳು ಮತ್ತು ಸ್ವಿಚ್‌ಬೋರ್ಡ್‌ಗಳಲ್ಲಿ ಪ್ರಾಣಾಂತಕ ವೋಲ್ಟೇಜ್ ಇರುತ್ತದೆ: ದೂರವಿರಿ; ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳು ಮಾತ್ರ ಅವುಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.","sw.safeMri":"ಸ್ಕ್ಯಾನರ್ ಆಯಸ್ಕಾಂತಗಳು ಲೋಹವನ್ನು ಬಲವಾಗಿ ಎಳೆಯುತ್ತವೆ: ಅವುಗಳ ಹತ್ತಿರ ಏನು ಹೋಗಬೇಕು ಎಂದು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತಾರೆ.","sw.tryF":"ಪ್ರಯತ್ನಿಸಿ: ದೂರವನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿ, ಗುಲಾಬಿ ಬಲದ ಬಾಣಗಳು ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryN":"ಪ್ರಯತ್ನಿಸಿ: ಸುತ್ತುಗಳನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿ, ನೀಲಿ ಪಟ್ಟಿ (ಭೂಮಿಯೊಂದಿಗೆ ಹೋಲಿಕೆ) ಎರಡು ಪಟ್ಟು ಉದ್ದವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryI":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರವಾಹವನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿ, ಗುಲಾಬಿ ಕ್ಷೇತ್ರ ಮೌಲ್ಯ ದ್ವಿಗುಣವಾಗುವುದನ್ನು ನೋಡಿ.",
  "ex.toroid":"🔌 ಚಾರ್ಜರ್‌ನಲ್ಲಿ ಟೊರಾಯ್ಡ್ ಚೋಕ್","ex.busbar":"🏭 ಕಾರ್ಖಾನೆಯ ಸ್ವಿಚ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಸಮಾಂತರ ಬಸ್ ಬಾರ್‌ಗಳು","v.m":"ಕಾಂತೀಯ ಭ್ರಾಮಕ m = N·I·A","v.F":"ತಂತಿಯ ಪ್ರತಿ ಮೀಟರ್ ಮೇಲಿನ ಬಲ","v.att":"ತಂತಿಗಳು","v.attY":"ಆಕರ್ಷಿಸುತ್ತವೆ (ಒಂದೇ ದಿಕ್ಕಿನ ಪ್ರವಾಹಗಳು)","v.ring":"ಉಂಗುರದ ಸುತ್ತ, ಕೋರ್ ಒಳಗೆ","t1t":"{N} ಸುತ್ತುಗಳ ಟೊರಾಯ್ಡ್‌ನಲ್ಲಿ {I} A ಹರಿದಾಗ, ಸರಾಸರಿ ತ್ರಿಜ್ಯ {r} m ನಲ್ಲಿ: B = μ₀NI ÷ 2πr = {B}, ಉಂಗುರದ ಸುತ್ತ.","t2t":"ಆಂಪಿಯರ್ ನಿಯಮ: ಕೋರ್ ಒಳಗಿನ ವೃತ್ತ ಎಲ್ಲ N ಸುತ್ತುಗಳನ್ನು ಸುತ್ತುವರಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ B × 2πr = μ₀NI. ಹೊರಗಿನ ವೃತ್ತ ಯಾವುದೇ ನಿವ್ವಳ ಪ್ರವಾಹವನ್ನು ಸುತ್ತುವರಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಹೊರಗೆ B ≈ 0: ಕ್ಷೇತ್ರ ಉಂಗುರದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. I ಎರಡರಷ್ಟಾದರೆ B ಎರಡರಷ್ಟಾಗಿ {B2}.","t1p":"ಪ್ರತಿ ತಂತಿಯೂ ಇನ್ನೊಂದರ ಕ್ಷೇತ್ರ B = μ₀I ÷ 2πd = {B} ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಮೀಟರ್ F = B·I·L = {F} ಅನುಭವಿಸುತ್ತದೆ. ಒಂದೇ ದಿಕ್ಕಿನ ಪ್ರವಾಹಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ; ವಿರುದ್ಧ ದಿಕ್ಕಿನವು ವಿಕರ್ಷಿಸುತ್ತವೆ.","t2p":"ಆಂಪಿಯರ್‌ನ ವ್ಯಾಖ್ಯೆ: 1 m ಅಂತರದ ಎರಡು ಉದ್ದ ನೇರ ತಂತಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರಲ್ಲೂ 1 A ಇದ್ದರೆ, ಅವು ಪ್ರತಿ ಮೀಟರ್‌ಗೆ 2 × 10⁻⁷ N ಬಲದಿಂದ ಆಕರ್ಷಿಸುತ್ತವೆ. ಅಂತರ ಎರಡರಷ್ಟಾದರೆ ಬಲ ಅರ್ಧ.","t3.toroid":"ಕೇಳಿ: ಸೊಲೆನಾಯ್ಡ್‌ನಂತಲ್ಲದೆ, ಟೊರಾಯ್ಡ್ ಹೊರಗೆ ಬಹುತೇಕ ಕ್ಷೇತ್ರ ಸೋರಿಸುವುದಿಲ್ಲ ಏಕೆ?","t3.busbar":"ಕೇಳಿ: ಶಾರ್ಟ್ ಸರ್ಕ್ಯೂಟ್‌ನಿಂದ ಪ್ರವಾಹ ಹತ್ತು ಪಟ್ಟಾದರೆ ಬಾರ್‌ಗಳ ನಡುವಿನ ಬಲಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ಬಲ 100 ಪಟ್ಟಾಗುತ್ತದೆ.)","t4.toroid":"ಚಾರ್ಜರ್ ಮತ್ತು ವರ್ಧಕಗಳ ಉಂಗುರಾಕಾರದ (ಟೊರಾಯ್ಡಲ್) ಚೋಕ್‌ಗಳು ಮತ್ತು ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್‌ಗಳು ತಮ್ಮ ಕ್ಷೇತ್ರವನ್ನು ಕೋರ್‌ನಲ್ಲೇ ಇಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಹತ್ತಿರದ ಮಂಡಲಗಳಿಗೆ ಕಡಿಮೆ ತೊಂದರೆ. ಇಲ್ಲಿ B = {B}.","t4.busbar":"ಕಾರ್ಖಾನೆಯ ಸ್ವಿಚ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ತಾಮ್ರದ ಬಸ್ ಬಾರ್‌ಗಳು ಅಕ್ಕಪಕ್ಕ ಭಾರಿ ಪ್ರವಾಹ ಒಯ್ಯುತ್ತವೆ: ಇಲ್ಲಿ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ {F}, ಶಾರ್ಟ್ ಸರ್ಕ್ಯೂಟ್‌ನಲ್ಲಿ ಇನ್ನೂ ಹೆಚ್ಚು; ಅದಕ್ಕೇ ಅವನ್ನು ಗಟ್ಟಿಯಾಗಿ ಬಿಗಿಯಲಾಗುತ್ತದೆ. ಸ್ವಿಚ್‌ಬೋರ್ಡ್‌ಗಳೊಳಗೆ ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳು ಮಾತ್ರ ಕೆಲಸ ಮಾಡಬೇಕು.","t5m":"ಪ್ರವಾಹವಿರುವ ಕುಣಿಕೆ ಒಂದು ಕಾಂತೀಯ ದ್ವಿಧ್ರುವ: ಅದರ ಕಾಂತೀಯ ಭ್ರಾಮಕ m = N·I·A = {m} A·m². ದೂರದಿಂದ ಅದರ ಕ್ಷೇತ್ರ ದಂಡಕಾಂತದಂತೆಯೇ ಕಾಣುತ್ತದೆ; ಪ್ರವಾಹ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಹರಿಯುವ ಮುಖ ಉತ್ತರ ಧ್ರುವ.","q1t":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಟೊರಾಯ್ಡ್‌ಗೆ {N} ಸುತ್ತುಗಳು, ಪ್ರವಾಹ {I} A. ಸರಾಸರಿ ತ್ರಿಜ್ಯ {r} m ನಲ್ಲಿ ಅದರೊಳಗಿನ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.","q1p":"ಫಲಕದಲ್ಲಿ: {r} m ಅಂತರದ ಎರಡು ಉದ್ದ ಸಮಾಂತರ ತಂತಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ {I} A. ತಂತಿಯ ಪ್ರತಿ ಮೀಟರ್ ಮೇಲಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","s1p":"ಒಂದೇ ದಿಕ್ಕು → ತಂತಿಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ","q5":"{r} cm ಸರಾಸರಿ ತ್ರಿಜ್ಯದ ಟೊರಾಯ್ಡ್‌ಗೆ {N} ಸುತ್ತುಗಳು, ಪ್ರವಾಹ {I} A. ಅದರ ಕೋರ್ ಒಳಗಿನ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"{d} cm ಅಂತರದ ಎರಡು ಉದ್ದ ಸಮಾಂತರ ತಂತಿಗಳಲ್ಲಿ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ {a} A ಮತ್ತು {b} A. ಪ್ರತಿ ಮೀಟರ್ ಮೇಲಿನ ಬಲ ಕಂಡುಹಿಡಿದು, ಆಕರ್ಷಣೆಯೋ ವಿಕರ್ಷಣೆಯೋ ತಿಳಿಸಿ.","s6":"ವಿರುದ್ಧ ದಿಕ್ಕುಗಳು → ತಂತಿಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ","q7":"{N} ಸುತ್ತುಗಳ, {r} cm ತ್ರಿಜ್ಯದ ವೃತ್ತಾಕಾರದ ಸುರುಳಿಯಲ್ಲಿ {I} A. ಅದರ ಕಾಂತೀಯ ಭ್ರಾಮಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಬಯೋ–ಸಾವರ್ಟ್ ನಿಯಮ ಮತ್ತು ಆಂಪಿಯರ್ ನಿಯಮ",
  "fsub":"ಉದ್ದವಾದ ನೇರ ತಂತಿಯಿಂದ r ದೂರದಲ್ಲಿ ಕ್ಷೇತ್ರ · N ಸುತ್ತುಗಳು, R ತ್ರಿಜ್ಯದ ವೃತ್ತಾಕಾರದ ಸುರುಳಿಯ ಕೇಂದ್ರದಲ್ಲಿ · ಉದ್ದವಾದ ಸೊಲೆನಾಯ್ಡ್ ಒಳಗೆ, n = N ÷ L ಮೀಟರಿಗೆ ಸುತ್ತುಗಳು; μ₀ = 4π × 10⁻⁷ T·m/A",
  "idea":"ಪ್ರತಿಯೊಂದು ವಿದ್ಯುತ್ ಪ್ರವಾಹವೂ ತನ್ನ ಸುತ್ತ ಕಾಂತಕ್ಷೇತ್ರವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ. ಬಯೋ–ಸಾವರ್ಟ್ ನಿಯಮ ತಂತಿಯ ಪ್ರತಿ ಸಣ್ಣ ತುಂಡಿನ ಕ್ಷೇತ್ರವನ್ನು ಕೂಡಿಸುತ್ತದೆ; ಸಮಮಿತ ಆಕಾರಗಳಿಗೆ ಆಂಪಿಯರ್ ಸುತ್ತು ನಿಯಮ ಅದೇ ಉತ್ತರವನ್ನು ಬೇಗ ಕೊಡುತ್ತದೆ. ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ನೇರ ತಂತಿಯ ಸುತ್ತ ವೃತ್ತಗಳಾಗಿ (ಬಲಗೈ ಹೆಬ್ಬೆರಳು ನಿಯಮ), ಸುರುಳಿಯ ಮಧ್ಯದಲ್ಲಿ ನೇರವಾಗಿ, ಸೊಲೆನಾಯ್ಡ್ ಒಳಗೆ ಬಹುತೇಕ ಏಕರೂಪವಾಗಿ ಇರುತ್ತವೆ.",
  "p.shape":"ಆಕಾರ","p.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","p.r":"ದೂರ r ಅಥವಾ ತ್ರಿಜ್ಯ R","p.N":"ಸುತ್ತುಗಳ ಸಂಖ್ಯೆ N","p.L":"ಸೊಲೆನಾಯ್ಡ್ ಉದ್ದ L",
  "ex.cable":"🔌 ಮೇಲಿನ ವಿದ್ಯುತ್ ತಂತಿ","ex.speaker":"🔊 ಧ್ವನಿವರ್ಧಕದ ಸುರುಳಿ","ex.bell":"🔔 ಶಾಲೆಯ ವಿದ್ಯುತ್ ಗಂಟೆ","ex.mri":"🏥 ಆಸ್ಪತ್ರೆಯ ಸ್ಕ್ಯಾನರ್ ಸುರುಳಿ",
  "v.B":"ಕಾಂತಕ್ಷೇತ್ರ B","v.E":"ಭೂಮಿಯ ಕ್ಷೇತ್ರಕ್ಕೆ (50 µT) ಹೋಲಿಸಿದರೆ","v.n":"ಮೀಟರಿಗೆ ಸುತ್ತುಗಳು n","v.dir":"ಕ್ಷೇತ್ರದ ದಿಕ್ಕು","v.circ":"ತಂತಿಯ ಸುತ್ತ ವೃತ್ತಗಳಾಗಿ","v.axis":"ಅಕ್ಷದ ಉದ್ದಕ್ಕೂ",
  "t1w":"{I} A ಪ್ರವಾಹದ ನೇರ ತಂತಿ {r} m ದೂರದಲ್ಲಿ B = μ₀I ÷ 2πr = {B} ಕೊಡುತ್ತದೆ, ತಂತಿಯ ಸುತ್ತ ವೃತ್ತಗಳಾಗಿ.",
  "t1l":"{N} ಸುತ್ತುಗಳು, {r} m ತ್ರಿಜ್ಯ, {I} A ಪ್ರವಾಹದ ಸುರುಳಿಯ ಕೇಂದ್ರದಲ್ಲಿ: B = μ₀NI ÷ 2R = {B}, ಅಕ್ಷದ ಉದ್ದಕ್ಕೂ.",
  "t1s":"ಸೊಲೆನಾಯ್ಡ್‌ನಲ್ಲಿ n = {N} ÷ {L} m = {n} ಸುತ್ತುಗಳು ಮೀಟರಿಗೆ, ಆದ್ದರಿಂದ B = μ₀nI = {B}, ಒಳಗೆ ಬಹುತೇಕ ಎಲ್ಲೆಡೆ ಒಂದೇ.",
  "t2w":"ಕ್ಷೇತ್ರ 1 ÷ r ಆಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ: ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ ಅರ್ಧವಾಗಿ {B2} ಆಗುತ್ತದೆ. ಈಗ ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ {E} ಪಟ್ಟು.",
  "t2l":"ಸುತ್ತುಗಳು ಅಥವಾ ಪ್ರವಾಹ ಎರಡರಷ್ಟಾದರೆ ಕ್ಷೇತ್ರ {B2} ಆಗಿ ಎರಡರಷ್ಟಾಗುತ್ತದೆ; ದೊಡ್ಡ ಸುರುಳಿಯ ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಡಿಮೆ. ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ {E} ಪಟ್ಟು.",
  "t2s":"ಮೀಟರಿಗೆ ಸುತ್ತುಗಳು ಮತ್ತು ಪ್ರವಾಹ ಮಾತ್ರ ಮುಖ್ಯ, ತ್ರಿಜ್ಯವಲ್ಲ: n ಅಥವಾ I ಎರಡರಷ್ಟಾದರೆ B {B2} ಆಗುತ್ತದೆ. ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ {E} ಪಟ್ಟು.",
  "t3.cable":"ಕೇಳಿ: ನೂರಾರು ಆಂಪಿಯರ್ ಹರಿಯುವ ವಿದ್ಯುತ್ ತಂತಿಯ ಹತ್ತಿರವೂ ದಿಕ್ಸೂಚಿ ಏಕೆ ಹೆಚ್ಚು ಅಲುಗಾಡುವುದಿಲ್ಲ?",
  "t3.speaker":"ಕೇಳಿ: ಸಂಗೀತದ ಸಂಕೇತ ಪ್ರವಾಹವನ್ನು ತಿರುಗಿಸಿದಾಗ ಸುರುಳಿಯ ಕ್ಷೇತ್ರಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "t3.bell":"ಕೇಳಿ: ಗಂಟೆಯ ಸುರುಳಿಯಲ್ಲಿ ತೆಳುವಾದ ತಂತಿಯ ಇಷ್ಟು ಸುತ್ತುಗಳು ಏಕೆ?",
  "t3.mri":"ಕೇಳಿ: ಕಬ್ಬಿಣದ ತಿರುಳು ಇಲ್ಲದೆ ಸ್ಕ್ಯಾನರ್ ಇಷ್ಟು ಬಲವಾದ ಕ್ಷೇತ್ರವನ್ನು ಹೇಗೆ ಪಡೆಯುತ್ತದೆ?",
  "t4.cable":"ಈ ದೂರದಲ್ಲಿ ತಂತಿಯ ಕ್ಷೇತ್ರ {B}, ಭೂಮಿಯ ಕ್ಷೇತ್ರದ ಸುಮಾರು {E} ಪಟ್ಟು. ಮನೆಯ ವಿದ್ಯುತ್ ಪರ್ಯಾಯ ಪ್ರವಾಹ, ಆದ್ದರಿಂದ ಕ್ಷೇತ್ರವೂ ಸೆಕೆಂಡಿಗೆ 50 ಬಾರಿ ತಿರುಗುತ್ತದೆ.",
  "t4.speaker":"ಸುರುಳಿಯ {B} ಕ್ಷೇತ್ರ ಶಾಶ್ವತ ಕಾಂತವನ್ನು ತಳ್ಳಿ, ಶಂಕುವನ್ನು ಮುಂದೆ ಹಿಂದೆ ಚಲಿಸಿ ಶಬ್ದ ಮಾಡುತ್ತದೆ.",
  "t4.bell":"ಸುರುಳಿಯ {B} ಕ್ಷೇತ್ರ ಕಬ್ಬಿಣದ ಸುತ್ತಿಗೆಯನ್ನು ಗಂಟೆಯ ಕಡೆಗೆ ಎಳೆಯುತ್ತದೆ; ಸಂಪರ್ಕ ಕಡಿದು ಸುತ್ತಿಗೆ ಹಿಂದಿರುಗುತ್ತದೆ, ಮತ್ತೆ ಮತ್ತೆ.",
  "t4.mri":"ಆಸ್ಪತ್ರೆಯ ದೊಡ್ಡ ಸ್ಕ್ಯಾನರ್‌ಗಳು ರೋಧವಿಲ್ಲದ ಅತಿವಾಹಕ ಸೊಲೆನಾಯ್ಡ್‌ನಲ್ಲಿ ಬಹಳ ದೊಡ್ಡ ಪ್ರವಾಹ ಹರಿಸಿ ಒಳಗೆ ಸುಮಾರು {B} ಕ್ಷೇತ್ರ ಪಡೆಯುತ್ತವೆ.",
  "q1w":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಉದ್ದವಾದ ನೇರ ತಂತಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹವಿದೆ. ಅದರಿಂದ {r} m ದೂರದಲ್ಲಿ ಕಾಂತಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "q1l":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {N} ಸುತ್ತುಗಳು, {r} m ತ್ರಿಜ್ಯದ ವೃತ್ತಾಕಾರದ ಸುರುಳಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹವಿದೆ. ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "q1s":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಒಂದು ಸೊಲೆನಾಯ್ಡ್‌ಗೆ {L} m ಉದ್ದದಲ್ಲಿ {N} ಸುತ್ತುಗಳಿವೆ, {I} A ಪ್ರವಾಹವಿದೆ. ಒಳಗೆ ಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "q2":"ಉದ್ದವಾದ ನೇರ ತಂತಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹವಿದೆ. ಅದರಿಂದ {r} cm ದೂರದಲ್ಲಿ ಕಾಂತಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{N} ಸುತ್ತುಗಳು, {r} cm ತ್ರಿಜ್ಯದ ವೃತ್ತಾಕಾರದ ಸುರುಳಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹವಿದೆ. ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{L} cm ಉದ್ದದ ಸೊಲೆನಾಯ್ಡ್‌ಗೆ {N} ಸುತ್ತುಗಳಿವೆ, {I} A ಪ್ರವಾಹವಿದೆ. ಒಳಗೆ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.out":"ಪುಟದಿಂದ ಹೊರಕ್ಕೆ","c.earth":"ಭೂಮಿಯ ಕ್ಷೇತ್ರದೊಂದಿಗೆ ಹೋಲಿಕೆ","c.earthB":"ಭೂಮಿಯ ಕ್ಷೇತ್ರ","c.rule":"ಬಲಗೈ ಹೆಬ್ಬೆರಳು ನಿಯಮ"
 }
},
kw:{
  en:{pw:["parallel wires","parallel conductors","two parallel","bus bar","busbar","definition of the ampere"],tor:["toroid","toroidal"],law:["toroid","force between two parallel","parallel currents","magnetic moment of a loop","magnetic moment of a coil","biot-savart","biot savart","savart","ampere's law","ampère's law","circuital law","magnetic field of a wire","field due to a current","right-hand thumb rule","μ₀"],
    ex:{toroid:["toroid","toroidal","ring core","choke"],busbar:["bus bar","busbar","switchboard","parallel wires","two parallel wires","parallel conductors","definition of the ampere"],cable:["power cable","power line","overhead line","overhead cable","long straight wire","straight wire"],speaker:["speaker coil","loudspeaker coil","circular loop","circular coil","centre of a loop","center of a loop"],bell:["electric bell","bell coil","doorbell"],mri:["mri","scanner coil","hospital scanner"]},
    param:{I:["current"],r:["distance"],N:["turns"],L:["length"]},
    bsb:["toroid","force between two parallel","two parallel wires","parallel conductors","definition of the ampere","bus bar","busbar","magnetic moment of a loop","magnetic moment of a coil","biot-savart","biot savart","savart","ampere's law","ampère's law","circuital law","field due to a current","right-hand thumb rule"],
    wire:["straight wire","long wire","cable","power line","conductor"],loop:["loop","circular coil","circular loop"],sol:["solenoid","turns over","ampère's law","ampere's law","circuital"]},
  es:{pw:["cables paralelos","conductores paralelos","barras colectoras","definición del amperio"],tor:["toroide","toroidal"],law:["toroide","fuerza entre dos cables paralelos","momento magnético de una espira","biot-savart","biot savart","savart","ley de ampère","ley de ampere","ley circuital","campo de un cable","regla del pulgar derecho"],
    ex:{toroid:["toroide","toroidal"],busbar:["barras colectoras","cuadro eléctrico","cables paralelos","conductores paralelos","definición del amperio"],cable:["cable de alta tensión","tendido eléctrico","cable eléctrico","cable recto"],speaker:["bobina de altavoz","espira circular","centro de una espira"],bell:["timbre eléctrico","timbre"],mri:["resonancia","escáner de hospital"]},
    param:{I:["corriente"],r:["distancia"],N:["vueltas"],L:["longitud"]},
    bsb:["toroide","cables paralelos","conductores paralelos","definición del amperio","barras colectoras","biot-savart","biot savart","savart","ley de ampère","ley de ampere","ley circuital","pulgar derecho"],
    wire:["cable"],loop:["espira","bobina circular"],sol:["solenoide","ley de ampère","ley circuital"]},
  hi:{pw:["समांतर तार","बस-बार","बस बार","ऐम्पियर की परिभाषा"],tor:["टोरॉइड","वलयाकार"],law:["टोरॉइड","समांतर धारावाही तारों के बीच बल","कुंडली का चुंबकीय आघूर्ण","बायो-सावर्ट","बायो सावर्ट","सावर्ट","ऐम्पियर का परिपथीय","ऐम्पियर का नियम","एम्पियर का नियम","दक्षिण-हस्त अंगुष्ठ"],
    ex:{toroid:["टोरॉइड","वलयाकार"],busbar:["बस-बार","बस बार","समांतर तार","ऐम्पियर की परिभाषा"],cable:["बिजली का तार","बिजली की लाइन","सीधे तार","सीधा तार"],speaker:["लाउडस्पीकर","वृत्ताकार कुंडली"],bell:["बिजली की घंटी","घंटी की कुंडली"],mri:["स्कैनर"]},
    param:{I:["धारा"],r:["दूरी"],N:["फेरे"],L:["लंबाई"]},
    bsb:["टोरॉइड","समांतर तार","ऐम्पियर की परिभाषा","बस-बार","बायो-सावर्ट","बायो सावर्ट","सावर्ट","ऐम्पियर","एम्पियर का नियम","परिपथीय नियम"],
    wire:["सीधे तार","सीधा तार","बिजली का तार"],loop:["वृत्ताकार कुंडली","लूप"],sol:["परिनालिका","परिपथीय"]},
  te:{pw:["సమాంతర తీగ","బస్ బార","ఆంపియర్ నిర్వచన"],tor:["టొరాయిడ","వలయాకార"],law:["టొరాయిడ","సమాంతర తీగల మధ్య బలం","బయో-సవర్ట","బయో సవర్ట","సవర్ట","ఆంపియర్ నియమ","ఆంపియర్ వలయ","కుడిచేతి బొటనవేలు"],
    ex:{toroid:["టొరాయిడ","వలయాకార"],busbar:["బస్ బార","సమాంతర తీగ","ఆంపియర్ నిర్వచన"],cable:["విద్యుత్ లైన","విద్యుత్ తీగ","తిన్నని తీగ"],speaker:["లౌడ్‌స్పీకర","వృత్తాకార తీగచుట్ట"],bell:["విద్యుత్ గంట"],mri:["స్కానర"]},
    param:{I:["ప్రవాహం"],r:["దూరం"],N:["చుట్లు"],L:["పొడవు"]},
    bsb:["టొరాయిడ","సమాంతర తీగ","ఆంపియర్ నిర్వచన","బస్ బార","బయో-సవర్ట","బయో సవర్ట","సవర్ట","ఆంపియర్"],
    wire:["తిన్నని తీగ","విద్యుత్ లైన","విద్యుత్ తీగ"],loop:["వృత్తాకార"],sol:["సోలినాయిడ","వలయ నియమ"]},
  ta:{pw:["இணைக் கம்பி","பஸ் பட்டை","ஆம்பியரின் வரையறை"],tor:["டொராய்டு","வளையச் சுருள"],law:["வளையச் சுருள","இணைக் கம்பிகளுக்கு இடையே விசை","பயோ-சவார்ட","பயோ சவார்ட","சவார்ட","ஆம்பியர் விதி","ஆம்பியர் சுற்று","வலக்கை கட்டைவிரல்"],
    ex:{toroid:["வளையச் சுருள","டொராய்டு"],busbar:["பஸ் பட்டை","இணைக் கம்பி","ஆம்பியரின் வரையறை"],cable:["மின்கம்பி","மின் கம்பி","நேரான கம்பி"],speaker:["ஒலிபெருக்கி","வட்டச் சுருள்"],bell:["மின் மணி","மின்மணி"],mri:["ஸ்கேனர"]},
    param:{I:["மின்னோட்டம்"],r:["தொலைவு"],N:["சுற்றுகள்"],L:["நீளம்"]},
    bsb:["டொராய்டு","வளையச் சுருள","இணைக் கம்பி","ஆம்பியரின் வரையறை","பஸ் பட்டை","பயோ-சவார்ட","பயோ சவார்ட","சவார்ட","ஆம்பியர்"],
    wire:["நேரான கம்பி","மின்கம்பி"],loop:["வட்டச் சுருள்","வட்டக் கம்பிச்சுருள்"],sol:["வரிச்சுருள","சுற்று விதி"]},
  kn:{pw:["ಸಮಾಂತರ ತಂತಿ","ಬಸ್ ಬಾರ","ಆಂಪಿಯರ್‌ನ ವ್ಯಾಖ್ಯ"],tor:["ಟೊರಾಯ್ಡ","ಉಂಗುರಾಕಾರ"],law:["ಟೊರಾಯ್ಡ","ಸಮಾಂತರ ತಂತಿಗಳ ನಡುವಿನ ಬಲ","ಬಯೋ-ಸಾವರ್ಟ","ಬಯೋ ಸಾವರ್ಟ","ಸಾವರ್ಟ","ಆಂಪಿಯರ್ ನಿಯಮ","ಆಂಪಿಯರ್ ಸುತ್ತು","ಬಲಗೈ ಹೆಬ್ಬೆರಳು"],
    ex:{toroid:["ಟೊರಾಯ್ಡ","ಉಂಗುರಾಕಾರ"],busbar:["ಬಸ್ ಬಾರ","ಸಮಾಂತರ ತಂತಿ","ಆಂಪಿಯರ್‌ನ ವ್ಯಾಖ್ಯ"],cable:["ವಿದ್ಯುತ್ ತಂತಿ","ವಿದ್ಯುತ್ ಲೈನ","ನೇರ ತಂತಿ"],speaker:["ಧ್ವನಿವರ್ಧಕ","ವೃತ್ತಾಕಾರದ ಸುರುಳಿ"],bell:["ವಿದ್ಯುತ್ ಗಂಟೆ"],mri:["ಸ್ಕ್ಯಾನರ"]},
    param:{I:["ಪ್ರವಾಹ"],r:["ದೂರ"],N:["ಸುತ್ತುಗಳು"],L:["ಉದ್ದ"]},
    bsb:["ಟೊರಾಯ್ಡ","ಸಮಾಂತರ ತಂತಿ","ಆಂಪಿಯರ್‌ನ ವ್ಯಾಖ್ಯ","ಬಸ್ ಬಾರ","ಬಯೋ-ಸಾವರ್ಟ","ಬಯೋ ಸಾವರ್ಟ","ಸಾವರ್ಟ","ಆಂಪಿಯರ್"],
    wire:["ನೇರ ತಂತಿ","ವಿದ್ಯುತ್ ತಂತಿ","ವಿದ್ಯುತ್ ಲೈನ"],loop:["ವೃತ್ತಾಕಾರ"],sol:["ಸೊಲೆನಾಯ್ಡ","ಸುತ್ತು ನಿಯಮ"]}
}
});
})(window.TB);
