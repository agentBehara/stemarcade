// Electromagnets & Magnetic Fields — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='magnet', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const MU0=4*Math.PI*1e-7, CORE=200, SAT=2;   // soft iron multiplies the field about 200 times here, and saturates near 2 T
const TURNS_RE=/(\d+(?:\.\d+)?)\s*(turns?|vueltas|espiras|फेरे|फेरों|చుట్ల|చుట్టు|சுற்று|ಸುತ್ತು)/;
// a compass needle at (x,y) pointing at angle a (red end = north-seeking)
function needle(c,x,y,a,L){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='rgba(255,255,255,0.75)'; c.beginPath(); c.arc(0,0,L+3,0,7); c.fill();
  c.fillStyle='#e53935'; c.beginPath(); c.moveTo(L,0); c.lineTo(0,-4); c.lineTo(0,4); c.closePath(); c.fill(); c.fillStyle='#546e7a'; c.beginPath(); c.moveTo(-L,0); c.lineTo(0,-4); c.lineTo(0,4); c.closePath(); c.fill(); c.restore(); }
// field direction of a bar magnet (dipole along +x, N at +x) at (dx,dy) from its centre
const dip=(dx,dy)=>{ const r2=dx*dx+dy*dy, r=Math.sqrt(r2)||1, ux=dx/r, uy=dy/r, bx=3*ux*ux-1, by=3*ux*uy; return Math.atan2(by,bx); };
const BE=4e-5;   // horizontal part of the Earth's field used for the compass near a wire (T)
const fB=x=>!isFinite(x)?'—':x>=0.1?fmt(x,3)+' T':x>=1e-4?fmt(x*1000)+' mT':fmt(x*1e6)+' μT';
TB.topic({
id:ID, subj:'phy', ord:12.9, short:"B = μ₀NI ÷ L",
hint:["amp"],
route:[{kw:'mg6', s:16},{re:'electro-?magnet(?!ic)|electroim[aá]n|विद्युत[ -]?चुंबक(?!ीय)|ವಿದ್ಯುತ್ಕಾಂತ(?!ೀಯ)', kw:'mgb', s:12}],   // electromagnet words beat induction's "turns/coil" and the motor topic's tesla boost
formula:'B = μ₀ × N × I ÷ L',
params:{ N:{l:'p.N',u:'',min:10,max:5000,step:10}, I:{l:'p.I',u:'A',min:0.1,max:1000,step:0.1,kind:'amp'}, L:{l:'p.L',u:'m',min:0.02,max:2,step:0.01,kind:'length'}, core:{l:'p.core',choice:['Fe','—']} },
examples:[
  {id:'crane',set:{N:600,I:5,L:0.4,core:'Fe'}},
  {id:'bell',set:{N:200,I:0.3,L:0.04,core:'Fe'}},
  {id:'maglev',set:{N:200,I:5,L:0.25,core:'Fe'}},
  {id:'mri',set:{N:3000,I:400,L:1,core:'—'}},
  {id:'bar',set:{N:500,I:2,L:0.1,core:'Fe'}},
  {id:'wire',set:{N:10,I:5,L:0.05,core:'—'}}
],
calc(p){ const B0=MU0*p.N*p.I/p.L, fe=p.core==='Fe', Bx=B0*CORE, sat=fe&&Bx>SAT+B0, B=fe?Math.min(Bx,SAT+B0):B0; return {B0,B,Bx,fe,sat,NI:p.N*p.I}; },
vals(p,r,ex){ if(ex.id==='wire'){ const Bw=MU0*p.I/(2*Math.PI*p.L); return [[tx('v.Iw'),fmt(p.I)+' A'],[tx('v.r'),fmt(p.L)+' m'],[tx('v.Bw'),fB(Bw)],[tx('v.defl'),fmt(Math.atan(Bw/BE)/RAD,1)+'°']]; }
  return [[tx('v.NI'),fmt(r.NI)+' A'],[tx('v.B0'),fB(r.B0)],[tx('v.core'),r.fe?(r.sat?tx('v.sat'):'× '+CORE):'× 1'],[tx('v.B'),fB(r.B)],[tx('v.E'),'× '+fmt(r.B/5e-5)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const N=fmt(p.N), I=fmt(p.I), out=[];
  if(ex.id==='wire'){ const Bw=MU0*p.I/(2*Math.PI*p.L), d=fmt(Math.atan(Bw/BE)/RAD,1);
    out.push(`A straight wire carries a current of ${I} A (amperes: how much electricity flows). A compass sits ${fmt(p.L)} m away.`);
    out.push(`Electricity flowing in a wire makes a <b>magnetic field</b> around it, in circles. That field pushes the compass needle.`);
    out.push(`Here the field at the compass is ${fB(Bw)} (T, tesla, measures how strong a magnet is; μT is a millionth of that), so the needle turns <b>${d}°</b> away from north.`);
    out.push(`More current or a closer compass gives a bigger turn. Switch the current off and the needle swings back to north.`);
    out.push(`Try it: raise the current slider and watch the compass needle near the wire turn further.`); return out; }
  out.push({crane:`A scrapyard crane has a coil of wire with ${N} turns (loops) carrying ${I} A (amperes: how much electricity flows).`,
    bell:`An electric bell has a small coil with ${N} turns (loops) carrying ${I} A (amperes: how much electricity flows).`,
    maglev:`A maglev train uses coils with ${N} turns (loops) carrying ${I} A (amperes: how much electricity flows) to float above the track.`,
    mri:`An MRI scanner has a huge coil with ${N} turns (loops) carrying ${I} A (amperes: how much electricity flows).`,
    bar:`A coil of ${N} turns (loops) carrying ${I} A (amperes: how much electricity flows) acts just like a bar magnet.`}[ex.id]);
  out.push(ex.id==='bar'?`Each magnet has a <b>north</b> and a <b>south pole</b>, where the pull is strongest. Like poles push apart; unlike poles pull together.`:`Electricity flowing in a coil makes it a magnet, an <b>electromagnet</b>. Switch the electricity off and the magnet stops.`);
  out.push(`Turns × current = ${N} × ${I} = <b>${fmt(r.NI)}</b>. More turns, more current, or a shorter coil (here ${fmt(p.L)} m) make it stronger.`);
  out.push(!r.fe?`With no iron inside, the magnetic field (the strength of its pull) is <b>${fB(r.B)}</b> (T, tesla: how strong a magnet is). That is ${fmt(r.B/5e-5)} times the Earth's own magnetism.`:r.sat?`An iron core inside would make it 200 times stronger, but iron is full up near 2 T (tesla: how strong a magnet is), so the field is about <b>${fB(r.B)}</b>, ${fmt(r.B/5e-5)} times the Earth's.`:`An iron core inside makes its magnetic field (the strength of its pull) about 200 times stronger: <b>${fB(r.B)}</b> (T, tesla: how strong a magnet is). That is ${fmt(r.B/5e-5)} times the Earth's own magnetism.`);
  out.push(r.fe?`Try it: change the core to "—" (no iron) and watch the "B =" number on the meter drop.`:`Try it: change the core to "Fe" (soft iron) and watch the "B =" number on the meter jump up.`);
  return out; },
talk(p,r,ex){ const v={N:fmt(p.N),I:fmt(p.I),L:fmt(p.L),B0:fB(r.B0),B:fB(r.B),Bx:fB(r.Bx),E:fmt(r.B/5e-5)};
  if(ex.id==='wire'){ const Bw=MU0*p.I/(2*Math.PI*p.L), o={I:fmt(p.I),r:fmt(p.L),B:fB(Bw),d:fmt(Math.atan(Bw/BE)/RAD,1)}; return [tx('w1',o),tx('w2'),tx('w3'),tx('w4')]; }
  if(ex.id==='bar') return [tx('b1',v),tx('b2'),tx('b3'),tx('b4'),tx('b5'),tx('b6')];
  return [tx('t1',v), tx(r.fe?(r.sat?'t2s':'t2f'):'t2a',v), tx('t3'), tx('t4.'+ex.id,v)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, tt=done?0:t, ink=THEME.ink;
  if(ex.id==='bar'){   // bar magnet: field lines N → S, compass needles, filings at the poles, attract / repel, magnetic or not
    const cx=330, cy=230, hl=110, hh=26, k=done?1:clamp(tt/2.5,0,1), nl=clamp(Math.round(2+Math.log10(Math.max(r.B,1e-6)*1e4)),2,6);
    c.save(); c.setLineDash([9,9]); c.lineDashOffset=done?0:-tt*30; c.strokeStyle=THEME.vel; c.lineWidth=2; c.globalAlpha=0.8;
    for(let i=1;i<=nl;i++){ const ry=hh+14+i*22, ex2=30+i*30; [-1,1].forEach(sg=>{ c.beginPath(); c.moveTo(cx+hl,cy+sg*6); c.bezierCurveTo(cx+hl+ex2,cy+sg*(ry*0.4),cx+hl+ex2*0.6,cy+sg*ry,cx,cy+sg*ry); c.bezierCurveTo(cx-hl-ex2*0.6,cy+sg*ry,cx-hl-ex2,cy+sg*(ry*0.4),cx-hl,cy+sg*6); c.stroke(); }); }
    c.restore();
    c.strokeStyle='#8d6e63'; c.lineWidth=1.5; for(let j=0;j<46;j++){ const sd=(j*97)%360*RAD, rr2=8+((j*37)%34), sx=j%2?cx+hl:cx-hl, x=sx+Math.cos(sd)*rr2*(j%2?1:-1)*0.9, y=cy+Math.sin(sd)*rr2, a=dip(x-cx,y-cy); c.beginPath(); c.moveTo(x-4*Math.cos(a),y-4*Math.sin(a)); c.lineTo(x+4*Math.cos(a),y+4*Math.sin(a)); c.stroke(); }
    c.fillStyle='#1e88e5'; rr(c,cx-hl,cy-hh,hl,2*hh,4); c.fill(); c.fillStyle='#e53935'; rr(c,cx,cy-hh,hl,2*hh,4); c.fill();
    c.save(); c.font='800 22px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('S',cx-hl+20,cy); c.fillText('N',cx+hl-20,cy); c.restore();
    for(let j=0;j<10;j++){ const a0=j/10*2*Math.PI, x=cx+Math.cos(a0)*205, y=cy+Math.sin(a0)*120, fa=dip(x-cx,y-cy), ia=j*1.7, a=ia+(fa-ia+(Math.abs(fa-ia)>Math.PI?(fa>ia?-2:2)*Math.PI:0))*k; needle(c,x,y,a,13); }
    label(c,tx('c.strong'),cx,cy-hh-118,THEME.gold,13);
    // attract / repel
    const px=775, gap=done?20:20+22*Math.abs(Math.sin(tt*1.4));
    c.fillStyle=THEME.panel; rr(c,600,40,330,190,12); c.fill();
    const mag=(x,y,flip)=>{ c.fillStyle=flip?'#e53935':'#1e88e5'; c.fillRect(x,y,50,22); c.fillStyle=flip?'#1e88e5':'#e53935'; c.fillRect(x+50,y,50,22); c.save(); c.font='800 13px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(flip?'N':'S',x+12,y+11); c.fillText(flip?'S':'N',x+88,y+11); c.restore(); };
    const ga=done?6:6+14*Math.abs(Math.sin(tt*1.4)), gr=done?60:30+30*Math.abs(Math.sin(tt*1.4));
    mag(px-110-ga/2,80,false); mag(px+ga/2-10,80,false); label(c,tx('c.attract'),px,132,THEME.good,13);
    mag(px-110-gr/2,160,false); mag(px+gr/2-10,160,true); label(c,tx('c.repel'),px,206,THEME.force,13);
    // magnetic or not
    c.fillStyle=THEME.panel; rr(c,600,250,330,250,12); c.fill(); label(c,tx('c.test'),765,272,THEME.ink,13);
    c.fillStyle='#e53935'; rr(c,620,300,40,90,6); c.fill(); c.fillStyle='#1e88e5'; rr(c,620,390,40,90,6); c.fill();
    const items=[['📎',1],['🔩',1],['🔑',1],['🪵',0],['🧽',0],['✏️',0]];
    c.save(); c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle';
    items.forEach(([em,yes],j)=>{ const row=j%3, col=Math.floor(j/3), x0=740+col*110, y0=325+row*60, x=yes?x0-(x0-690)*k*0.85:x0; c.fillText(em,x,y0); }); c.restore();
    label(c,'← '+tx('c.yes'),760,480,THEME.good,12); label(c,tx('c.no'),860,300,THEME.muted,12); 
    readout(c,['B ≈ '+fB(r.B),tx('c.like')],14,12);
    return;
  }
  if(ex.id==='wire'){   // Oersted: a compass near a straight wire turns; circles of field, right-hand thumb rule
    const Bw=MU0*p.I/(2*Math.PI*p.L), on=done?1:clamp((tt%6)-1,0,1), defl=Math.atan(Bw/BE)*on, cx=360, cy=300;
    c.fillStyle='rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(100,cy-20); c.lineTo(620,cy-20); c.lineTo(700,cy+90); c.lineTo(20,cy+90); c.closePath(); c.fill();
    c.save(); c.translate(cx,cy+35); c.scale(1,0.38); c.setLineDash([8,8]); c.lineDashOffset=done?0:tt*30; c.strokeStyle=THEME.vel; c.lineWidth=4; c.globalAlpha=0.35+0.65*on;
    [60,110,170,240].forEach(R=>{ c.beginPath(); c.arc(0,0,R,0,7); c.stroke(); }); c.restore();
    c.strokeStyle='#ff9800'; c.lineWidth=8; c.beginPath(); c.moveTo(cx,40); c.lineTo(cx,500); c.stroke();
    if(on>0) arrow(c,cx+26,200,cx+26,110,THEME.force,'I',4);
    const dpx=clamp(40+Math.log10(p.L/0.02)*120,60,230); const dy=dpx*0.42; needle(c,cx,cy+35-dy,-Math.PI/2-defl,18); needle(c,cx,cy+35+dy,-Math.PI/2+defl,18);   // behind (north of) and in front of (south of) the wire
    label(c,'r = '+fmt(p.L)+' m',cx+90,cy+35+dy+8,ink,13);
    c.save(); c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('👍',cx-120,120); c.restore(); label(c,tx('c.thumb'),cx-120,170,THEME.gold,13);
    c.fillStyle='#37474f'; rr(c,700,380,120,60,8); c.fill(); c.fillStyle='#ffca28'; c.fillRect(700,380,30,60); label(c,tx('c.cell'),760,460,ink,12);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(cx,40); c.lineTo(760,40); c.lineTo(760,380); c.moveTo(cx,500); c.lineTo(900,500); c.lineTo(900,410); c.lineTo(820,410); c.stroke();
    label(c,tx(on>0?'c.swon':'c.swoff'),860,300,on>0?THEME.good:THEME.muted,13);
    label(c,tx('c.N'),cx+150,cy-40,THEME.muted,12);
    readout(c,['B = μ₀ I ÷ (2π r) = '+fB(Bw),tx('c.defl')+' '+fmt(defl/RAD,1)+'°'],520,90);
    return;
  }
  const len=clamp(140+Math.log10(p.L/0.02)*90,140,360), cx=410, cy=ex.id==='crane'?260:ex.id==='maglev'?250:290, x0=cx-len/2, x1=cx+len/2, hc=44;
  const nl=clamp(Math.round(2+Math.log10(Math.max(r.B,1e-6)*1e4)),1,6);   // field lines each side ∝ log B
  // setting behind the coil
  if(ex.id==='crane'){ c.strokeStyle='#f9a825'; c.lineWidth=10; c.beginPath(); c.moveTo(40,500); c.lineTo(40,60); c.lineTo(cx,60); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(40,120); c.lineTo(120,60); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(cx,60); c.lineTo(cx,cy-hc-20); c.stroke();
    c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(200,520); c.lineTo(300,440); c.lineTo(420,470); c.lineTo(560,430); c.lineTo(660,520); c.closePath(); c.fill();
    const lift=r.B>0.2?clamp(Math.log10(r.B*10)*0.6,0,1):0, ph=done?1:clamp((tt%4)/2,0,1);
    [[330,440,'#90a4ae'],[410,450,'#b0bec5'],[480,438,'#78909c']].forEach(([x,y,col],i)=>{ const yy=y-(y-cy-hc-30)*lift*ph*(0.7+i*0.15); c.fillStyle=col; c.save(); c.translate(x,yy); c.rotate(i-1); c.fillRect(-22,-9,44,18); c.restore(); }); }
  else if(ex.id==='bell'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(x1+150,cy,58,-Math.PI/2-1.2,-Math.PI/2+1.2); c.lineTo(x1+150+52,cy+20); c.lineTo(x1+150-52,cy+20); c.closePath(); c.fill();
    const sw=done?0:Math.max(0,Math.sin(tt*30))*16; c.strokeStyle='#8d6e63'; c.lineWidth=6; c.beginPath(); c.moveTo(x1+20,cy+hc+30); c.lineTo(x1+30+sw,cy-10); c.stroke(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(x1+34+sw*1.6,cy-22,10,0,7); c.fill(); }
  else if(ex.id==='maglev'){ const gap=clamp(8+r.B*14,8,40)+(done?0:Math.sin(tt*2)*2);
    c.fillStyle='#eceff1'; rr(c,x0-120,cy-hc-110,len+240,90,40); c.fill(); c.fillStyle='#1565c0'; c.fillRect(x0-110,cy-hc-50,len+220,10); c.fillStyle='#90caf9'; for(let x=x0-80;x<x1+80;x+=60) rr(c,x,cy-hc-96,40,26,6), c.fill();
    c.fillStyle='#607d8b'; c.fillRect(0,cy+hc+gap,960,22); c.fillStyle='#455a64'; c.fillRect(0,cy+hc+gap+22,960,60);
    label(c,tx('c.gap',{g:fmt(gap/40,2)}),x1+120,cy+hc+gap/2,THEME.good,13,'left'); }
  else { c.strokeStyle='#cfd8dc'; c.lineWidth=36; c.beginPath(); c.arc(cx,cy,170,0,7); c.stroke(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,190,0,7); c.stroke();
    c.fillStyle='#b0bec5'; c.fillRect(cx-280,cy+70,560,16); }
  // iron core, then field lines (dashes flow from N out and back into S)
  if(r.fe){ c.fillStyle='#78909c'; rr(c,x0-16,cy-hc+12,len+32,2*hc-24,6); c.fill(); }
  c.save(); c.setLineDash([10,10]); c.lineDashOffset=done?0:-tt*40; c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.globalAlpha=0.85;
  for(let i=1;i<=nl;i++){ const d=hc*0.75*i/(nl+1), ry=hc+18+i*26, ex2=40+i*26; [-1,1].forEach(sg=>{ const y=cy+sg*d, yo=cy+sg*ry;
    c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.bezierCurveTo(x1+ex2,y,x1+ex2,yo,cx,yo); c.bezierCurveTo(x0-ex2,yo,x0-ex2,y,x0,y); c.stroke(); }); }
  c.restore();
  // coil turns ∝ log N, with current dots
  const n=clamp(Math.round(3+Math.log10(p.N)*3),4,14), gap=len/n;
  c.strokeStyle='#e65100'; c.lineWidth=5; for(let i=0;i<n;i++){ const x=x0+gap*(i+0.5); c.beginPath(); c.ellipse(x,cy,8,hc,0,-Math.PI/2,Math.PI/2); c.stroke(); }
  c.globalAlpha=0.45; c.lineWidth=3; for(let i=0;i<n;i++){ const x=x0+gap*(i+0.5); c.beginPath(); c.ellipse(x,cy,8,hc,0,Math.PI/2,Math.PI*1.5); c.stroke(); } c.globalAlpha=1;
  c.fillStyle=THEME.gold; for(let i=0;i<n;i++){ const a=(done?0:tt*4)+i; c.beginPath(); c.arc(x0+gap*(i+0.5)+8*Math.cos(a),cy+hc*Math.sin(a),3,0,7); c.fill(); }
  label(c,'S',x0-30,cy,THEME.vel,18); label(c,'N',x1+30,cy,THEME.force,18);
  label(c,'N = '+fmt(p.N)+' · I = '+fmt(p.I)+' A',cx,cy+hc+(ex.id==='maglev'?70:40),THEME.gold,15);
  label(c,'L = '+fmt(p.L)+' m',cx,ex.id==='maglev'?cy+hc+100:cy-hc-26,ink,14);
  // field strength meter (log scale, 10 μT … 10 T)
  const mx=880, mt=120, mb=470, F=v=>mb-(mb-mt)*clamp((Math.log10(Math.max(v,1e-9))+5)/6,0,1), fill=done?1:clamp((tt%5)/1.5,0,1);
  c.fillStyle=THEME.panel; rr(c,mx-62,mt-44,124,mb-mt+80,12); c.fill(); c.fillStyle=THEME.grid; rr(c,mx-14,mt,28,mb-mt,8); c.fill();
  const yb=mb-(mb-F(r.B))*fill; c.fillStyle=r.sat?THEME.fric:THEME.good; rr(c,mx-14,yb,28,mb-yb,8); c.fill();
  c.save(); c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; c.textBaseline='middle'; [1e-4,1e-3,1e-2,0.1,1,10].forEach(v=>{ c.fillText(v>=1?v+' T':fB(v),mx-20,F(v)); }); c.restore();
  label(c,'B = '+fB(r.B),mx,mt-24,r.sat?THEME.fric:THEME.good,15);
  label(c,tx('c.earth'),mx,F(5e-5)+16,THEME.muted,11);
  if(r.sat) label(c,tx('c.sat'),cx,cy+hc+(ex.id==='maglev'?130:72),THEME.fric,14);
  readout(c,['B₀ = μ₀ × N × I ÷ L = '+fB(r.B0),r.fe?tx('c.core',{k:CORE})+' → B = '+fB(r.B):'B = '+fB(r.B)],12,12);
},
problems(p,r,ex){
  const Bw=MU0*p.I/(2*Math.PI*p.L);
  const cur=ex.id==='wire'?{from:true,q:tx('q1w',{I:fmt(p.I),r:fmt(p.L)}),steps:['B = μ₀ × I ÷ (2π × r)',`B = 4π × 10⁻⁷ × ${fmt(p.I)} ÷ (2π × ${fmt(p.L)}) = 2 × 10⁻⁷ × ${fmt(p.I)} ÷ ${fmt(p.L)}`],ans:'B = '+fB(Bw)}:{from:true,q:tx(r.fe?'q1f':'q1a',{N:fmt(p.N),I:fmt(p.I),L:fmt(p.L)}),steps:['B₀ = μ₀ × N × I ÷ L',`B₀ = 4π × 10⁻⁷ × ${fmt(p.N)} × ${fmt(p.I)} ÷ ${fmt(p.L)} = ${fB(r.B0)}`].concat(r.fe?[tx(r.sat?'s1s':'s1f',{B:fB(r.B),Bx:fB(r.Bx)})]:[]),ans:`B = ${fB(r.B)}`};
  const N1=pick([100,200,300]), I1=pick([2,3,4]), N2=pick([400,500,600]), I2=pick([0.5,1,1.5]), A=N1*I1, Bb=N2*I2;
  const q2={q:tx('q2',{N1,I1,N2,I2}),steps:[`A: N × I = ${N1} × ${I1} = ${A}`,`B: N × I = ${N2} × ${I2} = ${fmt(Bb)}`],ans:A===Bb?tx('a2eq'):tx('a2',{w:A>Bb?'A':'B',r:fmt(Math.max(A,Bb)/Math.min(A,Bb),3)})};
  const N3=pick([500,1000,2000]), I3=pick([1,2,5]), L3=pick([0.5,1]), B3=MU0*N3*I3/L3;
  const q3={q:tx('q3',{N:N3,I:I3,L:L3}),steps:['B = μ₀ × N × I ÷ L',`B = 4π × 10⁻⁷ × ${N3} × ${I3} ÷ ${L3}`],ans:`B = ${fB(B3)}`};
  const N4=pick([2000,3000,4000]), B4=pick([1.5,3]), I4=B4/(MU0*N4);
  const q4={q:tx('q4',{N:N4,B:B4}),steps:['I = B × L ÷ (μ₀ × N)',`I = ${B4} × 1 ÷ (4π × 10⁻⁷ × ${N4})`],ans:`I = ${fmt(I4)} A`};
  const P5=pick(['N','S']), P6=pick(['N','S']), same=P5===P6;
  const q5={q:tx('q5',{a:P5,b:P6}),steps:[tx('s5a'),tx(same?'s5s':'s5d',{a:P5,b:P6})],ans:tx(same?'a5r':'a5a')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const is=x.byKind('amp'), ls=x.byKind('length'), tm=TURNS_RE.exec(q);
  if(tm){ const v=+tm[1]; setP('N',v); const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; }
  if(is[0]) setP('I',is[0].v*is[0].f);
  if(ls[0]) setP('L',ls[0].v*ls[0].f);
  if(x.has(q,x.KW.air||[])) setP('core','—',tx('und.air')); else if(x.has(q,x.KW.iron||[])) setP('core','Fe',tx('und.fe'));
},
tests:[
  ["en","scrapyard crane electromagnet: 600 turns, 5 A, coil 0.4 m long, iron core","crane",{"N":600,"I":5,"L":0.4,"core":"Fe"}],
  ["en","electric bell electromagnet with 200 turns and 0.3 A","bell",{"N":200,"I":0.3,"L":0.04,"core":"Fe"}],
  ["en","maglev train electromagnet: 200 turns carrying 5 A on a 0.25 m soft iron core","maglev",{"N":200,"I":5,"L":0.25,"core":"Fe"}],
  ["en","like poles repel and unlike poles attract: poles of a magnet, iron filings, magnetic and non-magnetic materials","bar",{}],
  ["en","oersted experiment: compass needle deflects near a straight wire carrying 5 A, 0.05 m away","wire",{"I":5,"L":0.05}],
  ["es","polos iguales se repelen y polos opuestos se atraen: limaduras de hierro, materiales magnéticos y no magnéticos","bar",{}],
  ["es","experimento de oersted: la brújula se desvía junto a un cable recto con 5 A a 0.05 m","wire",{"I":5,"L":0.05}],
  ["hi","समान ध्रुव प्रतिकर्षित, असमान ध्रुव आकर्षित: चुंबक के ध्रुव, लोहे का बुरादा, चुंबकीय और अचुंबकीय पदार्थ","bar",{}],
  ["hi","ओर्स्टेड प्रयोग: 5 A धारा वाले सीधे तार के पास 0.05 m पर दिक्सूचक सुई विक्षेपित","wire",{"I":5,"L":0.05}],
  ["te","సజాతి ధ్రువాలు వికర్షిస్తాయి, విజాతి ధ్రువాలు ఆకర్షిస్తాయి: అయస్కాంత ధ్రువాలు, ఇనుప రజను, అయస్కాంత, అనయస్కాంత పదార్థాలు","bar",{}],
  ["te","ఆయర్స్టెడ్ ప్రయోగం: 5 A విద్యుత్ ఉన్న తిన్నని తీగ దగ్గర 0.05 m వద్ద దిక్సూచి ముల్లు తిరుగుతుంది","wire",{"I":5,"L":0.05}],
  ["ta","ஒத்த துருவங்கள் விலக்கும், எதிர் துருவங்கள் கவரும்: காந்தத் துருவங்கள், இரும்புத் தூள், காந்தத் தன்மையுள்ள, அற்ற பொருள்கள்","bar",{}],
  ["ta","ஆர்ஸ்டெட் சோதனை: 5 A மின்னோட்டம் உள்ள நேரான கம்பியின் அருகில் 0.05 m இல் திசைகாட்டி ஊசி விலகுகிறது","wire",{"I":5,"L":0.05}],
  ["kn","ಸಜಾತೀಯ ಧ್ರುವಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ, ವಿಜಾತೀಯ ಧ್ರುವಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ: ಕಾಂತದ ಧ್ರುವಗಳು, ಕಬ್ಬಿಣದ ಪುಡಿ, ಕಾಂತೀಯ ಮತ್ತು ಅಕಾಂತೀಯ ವಸ್ತುಗಳು","bar",{}],
  ["kn","ಆರ್ಸ್ಟೆಡ್ ಪ್ರಯೋಗ: 5 A ವಿದ್ಯುತ್ ಇರುವ ನೇರ ತಂತಿಯ ಬಳಿ 0.05 m ನಲ್ಲಿ ದಿಕ್ಸೂಚಿ ಸೂಜಿ ತಿರುಗುತ್ತದೆ","wire",{"I":5,"L":0.05}],
  ["en","MRI scanner solenoid: 3000 turns, 400 A, 1 m long, no iron core","mri",{"N":3000,"I":400,"L":1,"core":"—"}],
  ["es","electroimán de una grúa de chatarra: 600 vueltas, 5 A, núcleo de hierro","crane",{"N":600,"I":5,"core":"Fe"}],
  ["hi","कबाड़खाने की क्रेन का विद्युत चुंबक: 600 फेरे, 5 A, लोहे का क्रोड","crane",{"N":600,"I":5,"core":"Fe"}],
  ["te","విద్యుత్ గంటలో విద్యుదయస్కాంతం: 200 చుట్లు, 0.3 A","bell",{"N":200,"I":0.3}],
  ["ta","மேக்லெவ் ரயிலின் மின்காந்தம்: 200 சுற்றுகள், 5 A","maglev",{"N":200,"I":5}],
  ["kn","ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನರ್ ಸೊಲೆನಾಯ್ಡ್: 3000 ಸುತ್ತುಗಳು, 400 A","mri",{"N":3000,"I":400,"core":"—"}]
],
i18n:{
 en:{
  "name":"Electromagnets & Magnetic Fields",
  "c.no":"not pulled",
  "ex.bar":"🧲 Bar magnet: poles, compass, attract and repel","ex.wire":"🧭 Current in a straight wire (Oersted)","v.Iw":"current in the wire I","v.r":"distance from the wire r","v.Bw":"field at the compass B","v.defl":"compass turns by","b1":"A coil of {N} turns carrying {I} A behaves just like a bar magnet: one end is a north pole, the other a south pole, with B ≈ {B} near its ends.","b2":"The pull is strongest at the two ends, the poles: iron filings crowd there. Like poles repel, unlike poles attract. A magnet always has two poles; breaking it gives two smaller magnets.","b3":"A freely hanging bar magnet turns to point north–south; the end pointing north is its north pole. A compass is a small magnetised needle that does the same.","b4":"Magnetic materials (iron, steel, nickel, cobalt) are attracted: pins, clips, keys, nails. Non-magnetic materials (wood, plastic, rubber, paper, glass, copper, aluminium) are not.","b5":"Making a magnet: stroke an iron nail many times in one direction with one pole of a magnet. Magnets lose their magnetism if heated, hammered or dropped; store bar magnets in pairs with unlike poles side by side.","b6":"Field lines leave the N pole and enter the S pole outside the magnet; they never cross and are closest where the field is strongest. A magnet acts without touching: it is a non-contact force.","w1":"A current of {I} A in a straight wire makes B = μ₀I ÷ (2πr) = {B} at r = {r} m, so the compass turns by about {d}° from north.","w2":"The field lines are circles around the wire. Right-hand thumb rule: hold the wire with your right hand, thumb along the current; your fingers curl the way the field goes.","w3":"Reverse the current and the compass turns the other way; switch it off and the needle swings back to north. More current or a closer compass gives a bigger turn.","w4":"In 1820 Hans Christian Oersted saw a compass needle move near a wire carrying current: the first proof that electricity makes magnetism. Ask: why do compasses go wrong near power cables?","q1w":"On the board: a straight wire carries {I} A. Find the magnetic field {r} m from the wire (μ₀ = 4π × 10⁻⁷ T·m/A).","q5":"The {a} pole of one magnet is brought near the {b} pole of another. Do they attract or repel?","s5a":"Like poles repel; unlike poles attract.","s5s":"{a} and {b} are like poles","s5d":"{a} and {b} are unlike poles","a5r":"They repel","a5a":"They attract","c.strong":"strongest at the poles","c.attract":"unlike poles attract","c.repel":"like poles repel","c.test":"magnetic or not?","c.yes":"pulled: magnetic","c.like":"like poles repel, unlike attract","c.thumb":"right-hand thumb rule","c.cell":"cell","c.swon":"current on","c.swoff":"current off","c.N":"north ↑","c.defl":"compass turns",
  "fsub":"field inside a long coil (μ₀ = 4π × 10⁻⁷ T·m/A); a soft-iron core (Fe) makes it about 200 times stronger, up to about 2 T",
  "idea":"A current in a coil makes a magnetic field like a bar magnet's, with N and S poles. More turns, more current or a shorter coil make it stronger; an iron core makes it much stronger. Switch the current off and the magnetism goes.",
  "p.N":"number of turns N","p.I":"current I","p.L":"coil length L","p.core":"core (Fe = soft iron, — = none)",
  "ex.crane":"🏗️ Scrapyard crane magnet","ex.bell":"🔔 Electric bell","ex.maglev":"🚄 Maglev train","ex.mri":"🩻 MRI scanner (general idea)",
  "v.NI":"turns × current N × I","v.B0":"field without core B₀","v.core":"iron core effect","v.B":"magnetic field B","v.E":"compared with Earth's field","v.sat":"saturated",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (no core).",
  "t2f":"The soft-iron core multiplies the field about 200 times: B ≈ {B}. Soft iron is magnetised only while the current flows, so the magnet can be switched off.",
  "t2s":"With the iron core the field would be {Bx}, but iron saturates near 2 T, so B ≈ {B}. More current now adds very little.",
  "t2a":"No iron core: B = {B}. Strong coils without iron (like MRI magnets) need very large currents, often in superconducting wire.",
  "t3":"Ask: how can you make an electromagnet stronger? (More turns, more current, an iron core, or a shorter coil. Reverse the current and the N and S poles swap.)",
  "t4.crane":"A scrapyard crane switches the current on to lift steel and off to drop it. Aluminium and copper are not attracted, so the magnet also sorts the scrap.",
  "t4.bell":"In an electric bell the electromagnet pulls an iron strip, which breaks the circuit; the strip springs back, the circuit closes again, and the hammer strikes many times a second.",
  "t4.maglev":"Maglev trains use electromagnets (here B = {B}) to float about 1 cm above the track and to pull themselves along, so there is no wheel friction.",
  "t4.mri":"An MRI scanner (general idea) passes about {I} A through a large superconducting coil to make a steady {B} field, about {E} times Earth's field. That is why metal objects must stay outside the scanner room.",
  "q1f":"On the board: a coil {L} m long has {N} turns around a soft-iron core (× 200, at most about 2 T) and carries {I} A. What is the magnetic field?",
  "q1a":"On the board: a coil {L} m long has {N} turns, no core, and carries {I} A. What is the magnetic field inside?",
  "s1f":"iron core: B ≈ 200 × B₀ = {B}","s1s":"iron core: 200 × B₀ = {Bx}, but iron saturates: B ≈ {B}",
  "q2":"Two coils of the same length. Coil A: {N1} turns with {I1} A. Coil B: {N2} turns with {I2} A. Which is the stronger electromagnet, and how many times stronger?",
  "a2":"Coil {w} is {r} times stronger","a2eq":"They are equally strong",
  "q3":"A coil {L} m long has {N} turns and carries {I} A, with no core. What is the magnetic field inside? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"A large coil 1 m long with {N} turns and no iron must make a field of {B} T. What current is needed? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"core: soft iron (Fe)","und.air":"core: none",
  "c.gap":"gap ≈ {g} cm","c.earth":"Earth","c.sat":"iron saturated","c.core":"Fe × {k}"
 },
 es:{
  "name":"Electroimanes y campos magnéticos",
  "c.no":"no atraído",
  "ex.bar":"🧲 Imán de barra: polos, brújula, atracción y repulsión","ex.wire":"🧭 Corriente en un cable recto (Oersted)","v.Iw":"corriente en el cable I","v.r":"distancia al cable r","v.Bw":"campo en la brújula B","v.defl":"la brújula gira","b1":"Una bobina de {N} vueltas con {I} A se comporta igual que un imán de barra: un extremo es polo norte y el otro polo sur, con B ≈ {B} cerca de sus extremos.","b2":"La atracción es más fuerte en los dos extremos, los polos: allí se juntan las limaduras de hierro. Polos iguales se repelen, polos opuestos se atraen. Un imán siempre tiene dos polos; si se rompe, salen dos imanes más pequeños.","b3":"Un imán de barra colgado libremente gira hasta apuntar norte–sur; el extremo que apunta al norte es su polo norte. Una brújula es una aguja imantada que hace lo mismo.","b4":"Los materiales magnéticos (hierro, acero, níquel, cobalto) son atraídos: alfileres, clips, llaves, clavos. Los no magnéticos (madera, plástico, goma, papel, vidrio, cobre, aluminio) no.","b5":"Hacer un imán: frota un clavo de hierro muchas veces en un solo sentido con un polo de un imán. Los imanes pierden su magnetismo si se calientan, se golpean o se caen; guarda los imanes de barra en pares con polos opuestos juntos.","b6":"Fuera del imán las líneas de campo salen del polo N y entran en el S; nunca se cruzan y están más juntas donde el campo es más fuerte. Un imán actúa sin tocar: es una fuerza sin contacto.","w1":"Una corriente de {I} A en un cable recto crea B = μ₀I ÷ (2πr) = {B} a r = {r} m, así que la brújula gira unos {d}° respecto del norte.","w2":"Las líneas de campo son círculos alrededor del cable. Regla de la mano derecha: agarra el cable con la mano derecha, pulgar en el sentido de la corriente; los dedos se curvan en el sentido del campo.","w3":"Invierte la corriente y la brújula gira al otro lado; apágala y la aguja vuelve al norte. Más corriente o una brújula más cerca dan un giro mayor.","w4":"En 1820 Hans Christian Oersted vio moverse una brújula junto a un cable con corriente: la primera prueba de que la electricidad produce magnetismo. Pregunta: ¿por qué fallan las brújulas cerca de los cables eléctricos?","q1w":"En la pizarra: un cable recto lleva {I} A. Halla el campo magnético a {r} m del cable (μ₀ = 4π × 10⁻⁷ T·m/A).","q5":"Se acerca el polo {a} de un imán al polo {b} de otro. ¿Se atraen o se repelen?","s5a":"Polos iguales se repelen; polos opuestos se atraen.","s5s":"{a} y {b} son polos iguales","s5d":"{a} y {b} son polos opuestos","a5r":"Se repelen","a5a":"Se atraen","c.strong":"más fuerte en los polos","c.attract":"opuestos se atraen","c.repel":"iguales se repelen","c.test":"¿magnético o no?","c.yes":"atraído: magnético","c.like":"iguales se repelen, opuestos se atraen","c.thumb":"regla de la mano derecha","c.cell":"pila","c.swon":"corriente sí","c.swoff":"sin corriente","c.N":"norte ↑","c.defl":"la brújula gira",
  "fsub":"campo dentro de una bobina larga (μ₀ = 4π × 10⁻⁷ T·m/A); un núcleo de hierro dulce (Fe) lo hace unas 200 veces más fuerte, hasta unos 2 T",
  "idea":"Una corriente en una bobina crea un campo magnético como el de un imán de barra, con polos N y S. Más vueltas, más corriente o una bobina más corta lo hacen más fuerte; un núcleo de hierro, mucho más. Al cortar la corriente, el magnetismo desaparece.",
  "p.N":"número de vueltas N","p.I":"corriente I","p.L":"longitud de la bobina L","p.core":"núcleo (Fe = hierro dulce, — = ninguno)",
  "ex.crane":"🏗️ Grúa magnética de chatarra","ex.bell":"🔔 Timbre eléctrico","ex.maglev":"🚄 Tren de levitación magnética","ex.mri":"🩻 Resonancia magnética (idea general)",
  "v.NI":"vueltas × corriente N × I","v.B0":"campo sin núcleo B₀","v.core":"efecto del núcleo de hierro","v.B":"campo magnético B","v.E":"comparado con el campo terrestre","v.sat":"saturado",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (sin núcleo).",
  "t2f":"El núcleo de hierro dulce multiplica el campo unas 200 veces: B ≈ {B}. El hierro dulce solo se imanta mientras pasa corriente, así que el imán se puede apagar.",
  "t2s":"Con el núcleo de hierro el campo sería {Bx}, pero el hierro se satura cerca de 2 T, así que B ≈ {B}. Más corriente ya casi no ayuda.",
  "t2a":"Sin núcleo de hierro: B = {B}. Las bobinas fuertes sin hierro (como las de resonancia) necesitan corrientes enormes, a menudo en cable superconductor.",
  "t3":"Pregunta: ¿cómo se hace más fuerte un electroimán? (Más vueltas, más corriente, un núcleo de hierro o una bobina más corta. Si se invierte la corriente, los polos N y S se intercambian.)",
  "t4.crane":"La grúa de chatarra enciende la corriente para levantar acero y la apaga para soltarlo. El aluminio y el cobre no se atraen, así que el imán también separa la chatarra.",
  "t4.bell":"En un timbre eléctrico el electroimán atrae una lámina de hierro que abre el circuito; la lámina vuelve, el circuito se cierra otra vez y el martillo golpea muchas veces por segundo.",
  "t4.maglev":"Los trenes de levitación usan electroimanes (aquí B = {B}) para flotar a 1 cm de la vía y para avanzar, así que no hay fricción de ruedas.",
  "t4.mri":"Un equipo de resonancia (idea general) hace pasar unos {I} A por una gran bobina superconductora para crear un campo fijo de {B}, unas {E} veces el campo terrestre. Por eso los objetos metálicos se quedan fuera de la sala.",
  "q1f":"En la pizarra: una bobina de {L} m tiene {N} vueltas sobre un núcleo de hierro dulce (× 200, como mucho unos 2 T) y lleva {I} A. ¿Cuál es el campo magnético?",
  "q1a":"En la pizarra: una bobina de {L} m tiene {N} vueltas, sin núcleo, y lleva {I} A. ¿Cuál es el campo magnético dentro?",
  "s1f":"núcleo de hierro: B ≈ 200 × B₀ = {B}","s1s":"núcleo de hierro: 200 × B₀ = {Bx}, pero el hierro se satura: B ≈ {B}",
  "q2":"Dos bobinas de igual longitud. Bobina A: {N1} vueltas con {I1} A. Bobina B: {N2} vueltas con {I2} A. ¿Cuál es el electroimán más fuerte y cuántas veces más?",
  "a2":"La bobina {w} es {r} veces más fuerte","a2eq":"Son igual de fuertes",
  "q3":"Una bobina de {L} m de largo tiene {N} vueltas y lleva {I} A, sin núcleo. ¿Cuál es el campo magnético dentro? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"Una bobina grande de 1 m con {N} vueltas y sin hierro debe crear un campo de {B} T. ¿Qué corriente necesita? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"núcleo: hierro dulce (Fe)","und.air":"núcleo: ninguno",
  "c.gap":"separación ≈ {g} cm","c.earth":"Tierra","c.sat":"hierro saturado","c.core":"Fe × {k}"
 },
 hi:{
  "name":"विद्युत चुंबक और चुंबकीय क्षेत्र",
  "c.no":"नहीं खिंचा",
  "ex.bar":"🧲 छड़ चुंबक: ध्रुव, दिक्सूचक, आकर्षण और प्रतिकर्षण","ex.wire":"🧭 सीधे तार में धारा (ओर्स्टेड)","v.Iw":"तार में धारा I","v.r":"तार से दूरी r","v.Bw":"दिक्सूचक पर क्षेत्र B","v.defl":"दिक्सूचक का घुमाव","b1":"{N} फेरों वाली कुंडली में {I} A धारा हो तो वह बिल्कुल छड़ चुंबक जैसी बर्ताव करती है: एक सिरा उत्तर ध्रुव, दूसरा दक्षिण ध्रुव, और सिरों के पास B ≈ {B}।","b2":"खिंचाव दोनों सिरों, यानी ध्रुवों पर सबसे अधिक होता है: लोहे का बुरादा वहीं जमा होता है। समान ध्रुव प्रतिकर्षित करते हैं, असमान ध्रुव आकर्षित। चुंबक के हमेशा दो ध्रुव होते हैं; तोड़ने पर दो छोटे चुंबक बनते हैं।","b3":"स्वतंत्र रूप से लटकाया गया छड़ चुंबक उत्तर–दक्षिण दिशा में ठहरता है; उत्तर की ओर का सिरा उसका उत्तर ध्रुव है। दिक्सूचक एक छोटी चुंबकित सुई है जो यही करती है।","b4":"चुंबकीय पदार्थ (लोहा, इस्पात, निकल, कोबाल्ट) खिंचते हैं: पिन, क्लिप, चाबी, कील। अचुंबकीय पदार्थ (लकड़ी, प्लास्टिक, रबर, कागज़, काँच, ताँबा, एल्युमिनियम) नहीं खिंचते।","b5":"चुंबक बनाना: लोहे की कील पर चुंबक के एक ध्रुव को एक ही दिशा में कई बार रगड़िए। गरम करने, हथौड़ा मारने या गिराने पर चुंबक अपना चुंबकत्व खो देते हैं; छड़ चुंबकों को असमान ध्रुव पास रखकर जोड़ों में रखिए।","b6":"चुंबक के बाहर क्षेत्र रेखाएँ उत्तर ध्रुव से निकलकर दक्षिण ध्रुव में जाती हैं; वे कभी एक-दूसरे को नहीं काटतीं और जहाँ क्षेत्र प्रबल है वहाँ पास-पास होती हैं। चुंबक बिना छुए असर करता है: यह असंपर्क बल है।","w1":"सीधे तार में {I} A धारा r = {r} m पर B = μ₀I ÷ (2πr) = {B} बनाती है, इसलिए दिक्सूचक उत्तर से लगभग {d}° घूम जाता है।","w2":"क्षेत्र रेखाएँ तार के चारों ओर वृत्त हैं। दक्षिण-हस्त अंगुष्ठ नियम: तार को दाएँ हाथ से पकड़िए, अँगूठा धारा की दिशा में; उँगलियाँ क्षेत्र की दिशा में मुड़ती हैं।","w3":"धारा उलटिए तो दिक्सूचक दूसरी ओर घूमता है; धारा बंद करने पर सुई वापस उत्तर की ओर आ जाती है। अधिक धारा या पास रखा दिक्सूचक ज़्यादा घूमता है।","w4":"1820 में हंस क्रिश्चियन ओर्स्टेड ने धारा वाले तार के पास दिक्सूचक सुई को हिलते देखा: यह पहला प्रमाण था कि बिजली से चुंबकत्व बनता है। पूछिए: बिजली के तारों के पास दिक्सूचक गलत दिशा क्यों दिखाता है?","q1w":"बोर्ड पर: एक सीधे तार में {I} A धारा है। तार से {r} m पर चुंबकीय क्षेत्र निकालिए (μ₀ = 4π × 10⁻⁷ T·m/A)।","q5":"एक चुंबक का {a} ध्रुव दूसरे चुंबक के {b} ध्रुव के पास लाया जाता है। वे आकर्षित होंगे या प्रतिकर्षित?","s5a":"समान ध्रुव प्रतिकर्षित करते हैं; असमान ध्रुव आकर्षित करते हैं।","s5s":"{a} और {b} समान ध्रुव हैं","s5d":"{a} और {b} असमान ध्रुव हैं","a5r":"प्रतिकर्षित होंगे","a5a":"आकर्षित होंगे","c.strong":"ध्रुवों पर सबसे प्रबल","c.attract":"असमान ध्रुव आकर्षित","c.repel":"समान ध्रुव प्रतिकर्षित","c.test":"चुंबकीय या नहीं?","c.yes":"खिंचा: चुंबकीय","c.like":"समान प्रतिकर्षित, असमान आकर्षित","c.thumb":"दक्षिण-हस्त अंगुष्ठ नियम","c.cell":"सेल","c.swon":"धारा चालू","c.swoff":"धारा बंद","c.N":"उत्तर ↑","c.defl":"दिक्सूचक घूमा",
  "fsub":"लंबी कुंडली के अंदर का क्षेत्र (μ₀ = 4π × 10⁻⁷ T·m/A); नरम लोहे का क्रोड (Fe) इसे लगभग 200 गुना, अधिकतम लगभग 2 T तक, बढ़ाता है",
  "idea":"कुंडली में धारा छड़ चुंबक जैसा चुंबकीय क्षेत्र बनाती है, जिसके N और S ध्रुव होते हैं। अधिक फेरे, अधिक धारा या छोटी कुंडली उसे प्रबल बनाते हैं; लोहे का क्रोड उसे बहुत प्रबल बनाता है। धारा बंद करते ही चुंबकत्व चला जाता है।",
  "p.N":"फेरों की संख्या N","p.I":"धारा I","p.L":"कुंडली की लंबाई L","p.core":"क्रोड (Fe = नरम लोहा, — = कोई नहीं)",
  "ex.crane":"🏗️ कबाड़खाने की चुंबकीय क्रेन","ex.bell":"🔔 बिजली की घंटी","ex.maglev":"🚄 मैग्लेव ट्रेन","ex.mri":"🩻 एमआरआई स्कैनर (सामान्य जानकारी)",
  "v.NI":"फेरे × धारा N × I","v.B0":"क्रोड के बिना क्षेत्र B₀","v.core":"लोहे के क्रोड का प्रभाव","v.B":"चुंबकीय क्षेत्र B","v.E":"पृथ्वी के क्षेत्र की तुलना में","v.sat":"संतृप्त",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (क्रोड के बिना)।",
  "t2f":"नरम लोहे का क्रोड क्षेत्र को लगभग 200 गुना करता है: B ≈ {B}। नरम लोहा केवल धारा बहने तक चुंबक बनता है, इसलिए इस चुंबक को बंद किया जा सकता है।",
  "t2s":"लोहे के क्रोड से क्षेत्र {Bx} होना चाहिए था, पर लोहा लगभग 2 T पर संतृप्त हो जाता है, इसलिए B ≈ {B}। अब धारा बढ़ाने से बहुत कम लाभ होता है।",
  "t2a":"लोहे का क्रोड नहीं: B = {B}। बिना लोहे की प्रबल कुंडलियों (जैसे एमआरआई चुंबक) को बहुत बड़ी धारा चाहिए, प्रायः अतिचालक तार में।",
  "t3":"पूछिए: विद्युत चुंबक को प्रबल कैसे बनाएँ? (अधिक फेरे, अधिक धारा, लोहे का क्रोड, या छोटी कुंडली। धारा उलटने पर N और S ध्रुव बदल जाते हैं।)",
  "t4.crane":"कबाड़खाने की क्रेन इस्पात उठाने के लिए धारा चालू और गिराने के लिए बंद करती है। एल्युमिनियम और ताँबा आकर्षित नहीं होते, इसलिए चुंबक कबाड़ को छाँटता भी है।",
  "t4.bell":"बिजली की घंटी में विद्युत चुंबक लोहे की पत्ती को खींचता है, जिससे परिपथ टूटता है; पत्ती वापस आती है, परिपथ फिर जुड़ता है और हथौड़ा एक सेकंड में कई बार टकराता है।",
  "t4.maglev":"मैग्लेव ट्रेनें विद्युत चुंबकों (यहाँ B = {B}) से पटरी से लगभग 1 cm ऊपर तैरती हैं और आगे खिंचती हैं, इसलिए पहियों का घर्षण नहीं होता।",
  "t4.mri":"एमआरआई स्कैनर (सामान्य जानकारी) एक बड़ी अतिचालक कुंडली में लगभग {I} A धारा से {B} का स्थिर क्षेत्र बनाता है, जो पृथ्वी के क्षेत्र का लगभग {E} गुना है। इसीलिए धातु की वस्तुएँ स्कैनर कक्ष के बाहर रखी जाती हैं।",
  "q1f":"बोर्ड पर: {L} m लंबी कुंडली में नरम लोहे के क्रोड (× 200, अधिकतम लगभग 2 T) पर {N} फेरे हैं और उसमें {I} A धारा है। चुंबकीय क्षेत्र कितना है?",
  "q1a":"बोर्ड पर: {L} m लंबी कुंडली में {N} फेरे हैं, कोई क्रोड नहीं, और उसमें {I} A धारा है। अंदर चुंबकीय क्षेत्र कितना है?",
  "s1f":"लोहे का क्रोड: B ≈ 200 × B₀ = {B}","s1s":"लोहे का क्रोड: 200 × B₀ = {Bx}, पर लोहा संतृप्त: B ≈ {B}",
  "q2":"समान लंबाई की दो कुंडलियाँ। कुंडली A: {N1} फेरे, {I1} A। कुंडली B: {N2} फेरे, {I2} A। कौन-सा विद्युत चुंबक अधिक प्रबल है, और कितने गुना?",
  "a2":"कुंडली {w} {r} गुना प्रबल है","a2eq":"दोनों बराबर प्रबल हैं",
  "q3":"{L} m लंबी कुंडली में {N} फेरे हैं और {I} A धारा है, कोई क्रोड नहीं। अंदर चुंबकीय क्षेत्र कितना है? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"1 m लंबी, {N} फेरों वाली बिना लोहे की बड़ी कुंडली को {B} T का क्षेत्र बनाना है। कितनी धारा चाहिए? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"क्रोड: नरम लोहा (Fe)","und.air":"क्रोड: कोई नहीं",
  "c.gap":"अंतराल ≈ {g} cm","c.earth":"पृथ्वी","c.sat":"लोहा संतृप्त","c.core":"Fe × {k}"
 },
 te:{
  "name":"విద్యుదయస్కాంతాలు, అయస్కాంత క్షేత్రాలు",
  "c.no":"ఆకర్షించలేదు",
  "ex.bar":"🧲 దండ అయస్కాంతం: ధ్రువాలు, దిక్సూచి, ఆకర్షణ, వికర్షణ","ex.wire":"🧭 తిన్నని తీగలో విద్యుత్ (ఆయర్స్టెడ్)","v.Iw":"తీగలో విద్యుత్ I","v.r":"తీగ నుండి దూరం r","v.Bw":"దిక్సూచి వద్ద క్షేత్రం B","v.defl":"దిక్సూచి తిరిగే కోణం","b1":"{N} చుట్లు ఉన్న తీగ చుట్టలో {I} A విద్యుత్ ఉంటే అది అచ్చం దండ అయస్కాంతంలా పనిచేస్తుంది: ఒక చివర ఉత్తర ధ్రువం, మరో చివర దక్షిణ ధ్రువం, చివరల దగ్గర B ≈ {B}.","b2":"ఆకర్షణ రెండు చివరల్లో, అంటే ధ్రువాల వద్ద ఎక్కువ: ఇనుప రజను అక్కడే గుమిగూడుతుంది. సజాతి ధ్రువాలు వికర్షిస్తాయి, విజాతి ధ్రువాలు ఆకర్షిస్తాయి. అయస్కాంతానికి ఎప్పుడూ రెండు ధ్రువాలు; విరిస్తే రెండు చిన్న అయస్కాంతాలు వస్తాయి.","b3":"స్వేచ్ఛగా వేలాడదీసిన దండ అయస్కాంతం ఉత్తర–దక్షిణ దిశలో ఆగుతుంది; ఉత్తరం వైపు చూపే చివర దాని ఉత్తర ధ్రువం. దిక్సూచి అదే పని చేసే చిన్న అయస్కాంత ముల్లు.","b4":"అయస్కాంత పదార్థాలు (ఇనుము, ఉక్కు, నికెల్, కోబాల్ట్) ఆకర్షింపబడతాయి: గుండుసూదులు, క్లిప్పులు, తాళం చెవులు, మేకులు. అనయస్కాంత పదార్థాలు (చెక్క, ప్లాస్టిక్, రబ్బరు, కాగితం, గాజు, రాగి, అల్యూమినియం) ఆకర్షింపబడవు.","b5":"అయస్కాంతం తయారీ: ఇనుప మేకును అయస్కాంతం ఒక ధ్రువంతో ఒకే దిశలో చాలాసార్లు రుద్దండి. వేడి చేసినా, సుత్తితో కొట్టినా, కింద పడేసినా అయస్కాంతాలు తమ అయస్కాంతత్వాన్ని కోల్పోతాయి; దండ అయస్కాంతాలను విజాతి ధ్రువాలు పక్కపక్కన ఉండేలా జంటలుగా దాచండి.","b6":"అయస్కాంతం బయట బలరేఖలు ఉత్తర ధ్రువం నుండి బయలుదేరి దక్షిణ ధ్రువంలోకి వెళ్తాయి; అవి ఎప్పుడూ ఖండించుకోవు, క్షేత్రం బలంగా ఉన్నచోట దగ్గరగా ఉంటాయి. అయస్కాంతం తాకకుండానే పనిచేస్తుంది: ఇది స్పర్శరహిత బలం.","w1":"తిన్నని తీగలో {I} A విద్యుత్ r = {r} m వద్ద B = μ₀I ÷ (2πr) = {B} ఇస్తుంది, కాబట్టి దిక్సూచి ఉత్తరం నుండి సుమారు {d}° తిరుగుతుంది.","w2":"బలరేఖలు తీగ చుట్టూ వృత్తాలు. కుడిచేతి బొటనవేలు నియమం: తీగను కుడిచేతితో పట్టుకోండి, బొటనవేలు విద్యుత్ దిశలో; మిగతా వేళ్ళు క్షేత్ర దిశలో ముడుచుకుంటాయి.","w3":"విద్యుత్ దిశ మార్చితే దిక్సూచి అటువైపు తిరుగుతుంది; విద్యుత్ ఆపితే ముల్లు మళ్ళీ ఉత్తరానికి వస్తుంది. ఎక్కువ విద్యుత్ లేదా దగ్గరగా ఉన్న దిక్సూచి ఎక్కువ తిరుగుతుంది.","w4":"1820 లో హాన్స్ క్రిస్టియన్ ఆయర్స్టెడ్ విద్యుత్ ఉన్న తీగ దగ్గర దిక్సూచి ముల్లు కదలడం చూశాడు: విద్యుత్ అయస్కాంతత్వాన్ని పుట్టిస్తుందని మొదటి రుజువు. అడగండి: విద్యుత్ తీగల దగ్గర దిక్సూచి ఎందుకు తప్పు చూపిస్తుంది?","q1w":"బోర్డుపై: ఒక తిన్నని తీగలో {I} A విద్యుత్ ఉంది. తీగ నుండి {r} m వద్ద అయస్కాంత క్షేత్రం కనుక్కోండి (μ₀ = 4π × 10⁻⁷ T·m/A).","q5":"ఒక అయస్కాంతం {a} ధ్రువాన్ని మరో అయస్కాంతం {b} ధ్రువం దగ్గరకు తెచ్చారు. అవి ఆకర్షిస్తాయా, వికర్షిస్తాయా?","s5a":"సజాతి ధ్రువాలు వికర్షిస్తాయి; విజాతి ధ్రువాలు ఆకర్షిస్తాయి.","s5s":"{a}, {b} సజాతి ధ్రువాలు","s5d":"{a}, {b} విజాతి ధ్రువాలు","a5r":"వికర్షిస్తాయి","a5a":"ఆకర్షిస్తాయి","c.strong":"ధ్రువాల వద్ద బలమైనది","c.attract":"విజాతి ధ్రువాలు ఆకర్షణ","c.repel":"సజాతి ధ్రువాలు వికర్షణ","c.test":"అయస్కాంతమా కాదా?","c.yes":"ఆకర్షించింది: అయస్కాంత","c.like":"సజాతి వికర్షణ, విజాతి ఆకర్షణ","c.thumb":"కుడిచేతి బొటనవేలు నియమం","c.cell":"ఘటం","c.swon":"విద్యుత్ ఆన్","c.swoff":"విద్యుత్ ఆఫ్","c.N":"ఉత్తరం ↑","c.defl":"దిక్సూచి తిరిగింది",
  "fsub":"పొడవైన తీగచుట్ట లోపలి క్షేత్రం (μ₀ = 4π × 10⁻⁷ T·m/A); మెత్తని ఇనుప కోర్ (Fe) దాన్ని సుమారు 200 రెట్లు, గరిష్ఠంగా సుమారు 2 T వరకు, పెంచుతుంది",
  "idea":"తీగచుట్టలో విద్యుత్ ప్రవాహం దండాయస్కాంతం లాంటి క్షేత్రాన్ని N, S ధ్రువాలతో సృష్టిస్తుంది. ఎక్కువ చుట్లు, ఎక్కువ ప్రవాహం లేదా పొట్టి తీగచుట్ట దాన్ని బలంగా చేస్తాయి; ఇనుప కోర్ చాలా బలంగా చేస్తుంది. ప్రవాహం ఆపితే అయస్కాంతత్వం పోతుంది.",
  "p.N":"చుట్ల సంఖ్య N","p.I":"విద్యుత్ ప్రవాహం I","p.L":"తీగచుట్ట పొడవు L","p.core":"కోర్ (Fe = మెత్తని ఇనుము, — = లేదు)",
  "ex.crane":"🏗️ తుక్కు సామాను క్రేన్ అయస్కాంతం","ex.bell":"🔔 విద్యుత్ గంట","ex.maglev":"🚄 మ్యాగ్లెవ్ రైలు","ex.mri":"🩻 ఎంఆర్ఐ స్కానర్ (సాధారణ అవగాహన)",
  "v.NI":"చుట్లు × ప్రవాహం N × I","v.B0":"కోర్ లేని క్షేత్రం B₀","v.core":"ఇనుప కోర్ ప్రభావం","v.B":"అయస్కాంత క్షేత్రం B","v.E":"భూ క్షేత్రంతో పోలిస్తే","v.sat":"సంతృప్తం",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (కోర్ లేకుండా).",
  "t2f":"మెత్తని ఇనుప కోర్ క్షేత్రాన్ని సుమారు 200 రెట్లు పెంచుతుంది: B ≈ {B}. ప్రవాహం ఉన్నంత వరకే మెత్తని ఇనుము అయస్కాంతమవుతుంది, కాబట్టి ఈ అయస్కాంతాన్ని ఆపవచ్చు.",
  "t2s":"ఇనుప కోర్‌తో క్షేత్రం {Bx} కావాలి, కానీ ఇనుము సుమారు 2 T వద్ద సంతృప్తమవుతుంది, కాబట్టి B ≈ {B}. ఇప్పుడు ప్రవాహం పెంచినా లాభం చాలా తక్కువ.",
  "t2a":"ఇనుప కోర్ లేదు: B = {B}. ఇనుము లేని బలమైన తీగచుట్టలకు (ఎంఆర్ఐ అయస్కాంతాల్లా) చాలా పెద్ద ప్రవాహం కావాలి, తరచుగా అతివాహక తీగలో.",
  "t3":"అడగండి: విద్యుదయస్కాంతాన్ని ఇంకా బలంగా ఎలా చేయాలి? (ఎక్కువ చుట్లు, ఎక్కువ ప్రవాహం, ఇనుప కోర్ లేదా పొట్టి తీగచుట్ట. ప్రవాహాన్ని తిప్పితే N, S ధ్రువాలు మారతాయి.)",
  "t4.crane":"తుక్కు క్రేన్ ఉక్కును ఎత్తడానికి ప్రవాహాన్ని ఆన్ చేసి, వదలడానికి ఆఫ్ చేస్తుంది. అల్యూమినియం, రాగి ఆకర్షించబడవు, కాబట్టి అయస్కాంతం తుక్కును వేరు కూడా చేస్తుంది.",
  "t4.bell":"విద్యుత్ గంటలో విద్యుదయస్కాంతం ఇనుప పట్టీని లాగుతుంది, దాంతో వలయం తెగుతుంది; పట్టీ వెనక్కి వస్తుంది, వలయం మళ్లీ కలుస్తుంది, సుత్తి సెకనుకు చాలాసార్లు కొడుతుంది.",
  "t4.maglev":"మ్యాగ్లెవ్ రైళ్లు విద్యుదయస్కాంతాలతో (ఇక్కడ B = {B}) పట్టాలకు సుమారు 1 cm పైన తేలుతూ ముందుకు లాగబడతాయి, కాబట్టి చక్రాల ఘర్షణ ఉండదు.",
  "t4.mri":"ఎంఆర్ఐ స్కానర్ (సాధారణ అవగాహన) పెద్ద అతివాహక తీగచుట్టలో సుమారు {I} A ప్రవాహంతో {B} స్థిర క్షేత్రాన్ని సృష్టిస్తుంది, ఇది భూ క్షేత్రానికి సుమారు {E} రెట్లు. అందుకే లోహ వస్తువులను స్కానర్ గది బయటే ఉంచుతారు.",
  "q1f":"బోర్డుపై: {L} m పొడవైన తీగచుట్టలో మెత్తని ఇనుప కోర్ (× 200, గరిష్ఠంగా సుమారు 2 T) మీద {N} చుట్లు ఉన్నాయి, దానిలో {I} A ప్రవహిస్తోంది. అయస్కాంత క్షేత్రం ఎంత?",
  "q1a":"బోర్డుపై: {L} m పొడవైన తీగచుట్టలో {N} చుట్లు ఉన్నాయి, కోర్ లేదు, దానిలో {I} A ప్రవహిస్తోంది. లోపలి అయస్కాంత క్షేత్రం ఎంత?",
  "s1f":"ఇనుప కోర్: B ≈ 200 × B₀ = {B}","s1s":"ఇనుప కోర్: 200 × B₀ = {Bx}, కానీ ఇనుము సంతృప్తం: B ≈ {B}",
  "q2":"ఒకే పొడవున్న రెండు తీగచుట్టలు. తీగచుట్ట A: {N1} చుట్లు, {I1} A. తీగచుట్ట B: {N2} చుట్లు, {I2} A. ఏది బలమైన విద్యుదయస్కాంతం, ఎన్ని రెట్లు?",
  "a2":"తీగచుట్ట {w} {r} రెట్లు బలమైనది","a2eq":"రెండూ సమాన బలం",
  "q3":"{L} m పొడవైన తీగచుట్టలో {N} చుట్లు, {I} A ప్రవాహం ఉన్నాయి, కోర్ లేదు. లోపలి అయస్కాంత క్షేత్రం ఎంత? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"1 m పొడవు, {N} చుట్లు గల ఇనుము లేని పెద్ద తీగచుట్ట {B} T క్షేత్రాన్ని ఇవ్వాలి. ఎంత ప్రవాహం కావాలి? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"కోర్: మెత్తని ఇనుము (Fe)","und.air":"కోర్: లేదు",
  "c.gap":"ఖాళీ ≈ {g} cm","c.earth":"భూమి","c.sat":"ఇనుము సంతృప్తం","c.core":"Fe × {k}"
 },
 ta:{
  "name":"மின்காந்தங்களும் காந்தப்புலங்களும்",
  "c.no":"கவரப்படவில்லை",
  "ex.bar":"🧲 சட்டக் காந்தம்: துருவங்கள், திசைகாட்டி, கவர்தல், விலக்குதல்","ex.wire":"🧭 நேரான கம்பியில் மின்னோட்டம் (ஆர்ஸ்டெட்)","v.Iw":"கம்பியில் மின்னோட்டம் I","v.r":"கம்பியிலிருந்து தொலைவு r","v.Bw":"திசைகாட்டியில் புலம் B","v.defl":"திசைகாட்டி திரும்பும் கோணம்","b1":"{N} சுற்றுகள் கொண்ட சுருளில் {I} A மின்னோட்டம் இருந்தால் அது சட்டக் காந்தம் போலவே செயல்படுகிறது: ஒரு முனை வட துருவம், மறு முனை தென் துருவம், முனைகளின் அருகே B ≈ {B}.","b2":"கவர்ச்சி இரு முனைகளில், அதாவது துருவங்களில் அதிகம்: இரும்புத் தூள் அங்கேயே குவிகிறது. ஒத்த துருவங்கள் விலக்கும், எதிர் துருவங்கள் கவரும். காந்தத்திற்கு எப்போதும் இரண்டு துருவங்கள்; உடைத்தால் இரண்டு சிறிய காந்தங்கள் கிடைக்கும்.","b3":"தடையின்றித் தொங்கவிட்ட சட்டக் காந்தம் வடக்கு–தெற்காக நிற்கிறது; வடக்கைக் காட்டும் முனை அதன் வட துருவம். திசைகாட்டி இதையே செய்யும் சிறிய காந்த ஊசி.","b4":"காந்தத் தன்மையுள்ள பொருள்கள் (இரும்பு, எஃகு, நிக்கல், கோபால்ட்) கவரப்படுகின்றன: குண்டூசி, கிளிப், சாவி, ஆணி. காந்தத் தன்மையற்ற பொருள்கள் (மரம், நெகிழி, ரப்பர், காகிதம், கண்ணாடி, தாமிரம், அலுமினியம்) கவரப்படுவதில்லை.","b5":"காந்தம் செய்தல்: இரும்பு ஆணியை ஒரு காந்தத்தின் ஒரு துருவத்தால் ஒரே திசையில் பலமுறை தேய்க்கவும். சூடாக்கினால், சுத்தியால் அடித்தால், கீழே போட்டால் காந்தங்கள் காந்தத் தன்மையை இழக்கும்; சட்டக் காந்தங்களை எதிர் துருவங்கள் அருகருகே இருக்குமாறு இணைகளாக வைக்கவும்.","b6":"காந்தத்திற்கு வெளியே புலக் கோடுகள் வட துருவத்திலிருந்து வெளியேறி தென் துருவத்தில் நுழைகின்றன; அவை ஒருபோதும் வெட்டிக்கொள்வதில்லை, புலம் வலுவான இடத்தில் நெருக்கமாக இருக்கும். காந்தம் தொடாமலே செயல்படும்: இது தொடா விசை.","w1":"நேரான கம்பியில் {I} A மின்னோட்டம் r = {r} m இல் B = μ₀I ÷ (2πr) = {B} உண்டாக்குகிறது, எனவே திசைகாட்டி வடக்கிலிருந்து சுமார் {d}° திரும்புகிறது.","w2":"புலக் கோடுகள் கம்பியைச் சுற்றிய வட்டங்கள். வலக்கைக் கட்டைவிரல் விதி: கம்பியை வலக்கையால் பிடிக்கவும், கட்டைவிரல் மின்னோட்டத் திசையில்; மற்ற விரல்கள் புலத்தின் திசையில் சுருள்கின்றன.","w3":"மின்னோட்டத்தைத் திருப்பினால் திசைகாட்டி மறுபக்கம் திரும்பும்; நிறுத்தினால் ஊசி மீண்டும் வடக்கிற்கு வரும். அதிக மின்னோட்டம் அல்லது அருகிலுள்ள திசைகாட்டி அதிகம் திரும்பும்.","w4":"1820 இல் ஹான்ஸ் கிறிஸ்டியன் ஆர்ஸ்டெட் மின்னோட்டம் உள்ள கம்பியின் அருகே திசைகாட்டி ஊசி நகர்வதைக் கண்டார்: மின்சாரம் காந்தத்தை உண்டாக்கும் என்பதற்கான முதல் சான்று. கேளுங்கள்: மின் கம்பிகளின் அருகே திசைகாட்டி ஏன் தவறாகக் காட்டுகிறது?","q1w":"பலகையில்: ஒரு நேரான கம்பியில் {I} A மின்னோட்டம் உள்ளது. கம்பியிலிருந்து {r} m இல் காந்தப் புலத்தைக் காண்க (μ₀ = 4π × 10⁻⁷ T·m/A).","q5":"ஒரு காந்தத்தின் {a} துருவம் மற்றொரு காந்தத்தின் {b} துருவத்தின் அருகே கொண்டுவரப்படுகிறது. அவை கவருமா, விலக்குமா?","s5a":"ஒத்த துருவங்கள் விலக்கும்; எதிர் துருவங்கள் கவரும்.","s5s":"{a}, {b} ஒத்த துருவங்கள்","s5d":"{a}, {b} எதிர் துருவங்கள்","a5r":"விலக்கும்","a5a":"கவரும்","c.strong":"துருவங்களில் வலிமை அதிகம்","c.attract":"எதிர் துருவங்கள் கவரும்","c.repel":"ஒத்த துருவங்கள் விலக்கும்","c.test":"காந்தத் தன்மை உண்டா?","c.yes":"கவரப்பட்டது: காந்தப் பொருள்","c.like":"ஒத்தவை விலக்கும், எதிரானவை கவரும்","c.thumb":"வலக்கைக் கட்டைவிரல் விதி","c.cell":"மின்கலம்","c.swon":"மின்னோட்டம் உண்டு","c.swoff":"மின்னோட்டம் இல்லை","c.N":"வடக்கு ↑","c.defl":"திசைகாட்டி திரும்புகிறது",
  "fsub":"நீண்ட சுருளின் உள்ளே உள்ள புலம் (μ₀ = 4π × 10⁻⁷ T·m/A); தேனிரும்பு உள்ளகம் (Fe) அதைச் சுமார் 200 மடங்கு, அதிகபட்சம் சுமார் 2 T வரை, வலுவாக்கும்",
  "idea":"சுருளில் பாயும் மின்னோட்டம் சட்டக் காந்தம் போன்ற காந்தப்புலத்தை N, S முனைகளுடன் உருவாக்குகிறது. அதிகச் சுற்றுகள், அதிக மின்னோட்டம் அல்லது குட்டையான சுருள் அதை வலுவாக்கும்; இரும்பு உள்ளகம் மிக வலுவாக்கும். மின்னோட்டத்தை நிறுத்தினால் காந்தத்தன்மை போய்விடும்.",
  "p.N":"சுற்றுகளின் எண்ணிக்கை N","p.I":"மின்னோட்டம் I","p.L":"சுருளின் நீளம் L","p.core":"உள்ளகம் (Fe = தேனிரும்பு, — = இல்லை)",
  "ex.crane":"🏗️ பழைய இரும்புக் கிடங்கின் காந்தப் பாரந்தூக்கி","ex.bell":"🔔 மின் மணி","ex.maglev":"🚄 மேக்லெவ் ரயில்","ex.mri":"🩻 எம்ஆர்ஐ ஸ்கேனர் (பொது அறிவு)",
  "v.NI":"சுற்றுகள் × மின்னோட்டம் N × I","v.B0":"உள்ளகம் இல்லாத புலம் B₀","v.core":"இரும்பு உள்ளகத்தின் விளைவு","v.B":"காந்தப்புலம் B","v.E":"புவிப் புலத்துடன் ஒப்பிட","v.sat":"தெவிட்டியது",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (உள்ளகம் இல்லாமல்).",
  "t2f":"தேனிரும்பு உள்ளகம் புலத்தைச் சுமார் 200 மடங்கு பெருக்குகிறது: B ≈ {B}. மின்னோட்டம் பாயும் வரை மட்டுமே தேனிரும்பு காந்தமாகும், எனவே இந்தக் காந்தத்தை அணைக்கலாம்.",
  "t2s":"இரும்பு உள்ளகத்துடன் புலம் {Bx} ஆக வேண்டும், ஆனால் இரும்பு சுமார் 2 T இல் தெவிட்டுகிறது, எனவே B ≈ {B}. இனி மின்னோட்டத்தைக் கூட்டினாலும் பயன் மிகக் குறைவு.",
  "t2a":"இரும்பு உள்ளகம் இல்லை: B = {B}. இரும்பு இல்லாத வலுவான சுருள்களுக்கு (எம்ஆர்ஐ காந்தங்கள் போல) மிகப் பெரிய மின்னோட்டம் தேவை, பெரும்பாலும் மீக்கடத்திக் கம்பியில்.",
  "t3":"கேளுங்கள்: மின்காந்தத்தை எப்படி வலுவாக்கலாம்? (அதிகச் சுற்றுகள், அதிக மின்னோட்டம், இரும்பு உள்ளகம் அல்லது குட்டையான சுருள். மின்னோட்டத்தைத் திருப்பினால் N, S முனைகள் இடம் மாறும்.)",
  "t4.crane":"பழைய இரும்புக் கிடங்கின் பாரந்தூக்கி எஃகைத் தூக்க மின்னோட்டத்தை இயக்கி, போட அணைக்கிறது. அலுமினியமும் செம்பும் ஈர்க்கப்படுவதில்லை, எனவே காந்தம் பழைய பொருள்களைப் பிரிக்கவும் செய்கிறது.",
  "t4.bell":"மின் மணியில் மின்காந்தம் இரும்புப் பட்டையை இழுக்கிறது, அதனால் சுற்று துண்டிக்கப்படுகிறது; பட்டை திரும்புகிறது, சுற்று மீண்டும் இணைகிறது, சுத்தி வினாடிக்குப் பலமுறை அடிக்கிறது.",
  "t4.maglev":"மேக்லெவ் ரயில்கள் மின்காந்தங்களால் (இங்கே B = {B}) தண்டவாளத்துக்குச் சுமார் 1 cm மேலே மிதந்து முன்னே இழுக்கப்படுகின்றன, எனவே சக்கர உராய்வு இல்லை.",
  "t4.mri":"எம்ஆர்ஐ ஸ்கேனர் (பொது அறிவு) பெரிய மீக்கடத்திச் சுருளில் சுமார் {I} A மின்னோட்டத்தால் {B} நிலையான புலத்தை உருவாக்குகிறது, இது புவிப் புலத்தைவிடச் சுமார் {E} மடங்கு. அதனால்தான் உலோகப் பொருள்கள் ஸ்கேனர் அறைக்கு வெளியே வைக்கப்படுகின்றன.",
  "q1f":"பலகையில்: {L} m நீளச் சுருளில் தேனிரும்பு உள்ளகத்தின் (× 200, அதிகபட்சம் சுமார் 2 T) மீது {N} சுற்றுகள் உள்ளன, அதில் {I} A பாய்கிறது. காந்தப்புலம் என்ன?",
  "q1a":"பலகையில்: {L} m நீளச் சுருளில் {N} சுற்றுகள் உள்ளன, உள்ளகம் இல்லை, அதில் {I} A பாய்கிறது. உள்ளே காந்தப்புலம் என்ன?",
  "s1f":"இரும்பு உள்ளகம்: B ≈ 200 × B₀ = {B}","s1s":"இரும்பு உள்ளகம்: 200 × B₀ = {Bx}, ஆனால் இரும்பு தெவிட்டியது: B ≈ {B}",
  "q2":"ஒரே நீளமுள்ள இரு சுருள்கள். சுருள் A: {N1} சுற்றுகள், {I1} A. சுருள் B: {N2} சுற்றுகள், {I2} A. எது வலுவான மின்காந்தம், எத்தனை மடங்கு?",
  "a2":"சுருள் {w} {r} மடங்கு வலுவானது","a2eq":"இரண்டும் சம வலிமை",
  "q3":"{L} m நீளச் சுருளில் {N} சுற்றுகள், {I} A மின்னோட்டம், உள்ளகம் இல்லை. உள்ளே காந்தப்புலம் என்ன? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"1 m நீளம், {N} சுற்றுகள் கொண்ட இரும்பில்லாப் பெரிய சுருள் {B} T புலத்தைத் தர வேண்டும். எவ்வளவு மின்னோட்டம் தேவை? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"உள்ளகம்: தேனிரும்பு (Fe)","und.air":"உள்ளகம்: இல்லை",
  "c.gap":"இடைவெளி ≈ {g} cm","c.earth":"புவி","c.sat":"இரும்பு தெவிட்டியது","c.core":"Fe × {k}"
 },
 kn:{
  "name":"ವಿದ್ಯುತ್ಕಾಂತಗಳು ಮತ್ತು ಕಾಂತಕ್ಷೇತ್ರಗಳು",
  "c.no":"ಸೆಳೆಯಲಿಲ್ಲ",
  "ex.bar":"🧲 ದಂಡ ಕಾಂತ: ಧ್ರುವಗಳು, ದಿಕ್ಸೂಚಿ, ಆಕರ್ಷಣೆ ಮತ್ತು ವಿಕರ್ಷಣೆ","ex.wire":"🧭 ನೇರ ತಂತಿಯಲ್ಲಿ ವಿದ್ಯುತ್ (ಆರ್ಸ್ಟೆಡ್)","v.Iw":"ತಂತಿಯಲ್ಲಿ ವಿದ್ಯುತ್ I","v.r":"ತಂತಿಯಿಂದ ದೂರ r","v.Bw":"ದಿಕ್ಸೂಚಿಯಲ್ಲಿ ಕ್ಷೇತ್ರ B","v.defl":"ದಿಕ್ಸೂಚಿ ತಿರುಗುವ ಕೋನ","b1":"{N} ಸುತ್ತುಗಳ ಸುರುಳಿಯಲ್ಲಿ {I} A ವಿದ್ಯುತ್ ಇದ್ದರೆ ಅದು ಥೇಟ್ ದಂಡ ಕಾಂತದಂತೆ ವರ್ತಿಸುತ್ತದೆ: ಒಂದು ತುದಿ ಉತ್ತರ ಧ್ರುವ, ಇನ್ನೊಂದು ದಕ್ಷಿಣ ಧ್ರುವ, ತುದಿಗಳ ಬಳಿ B ≈ {B}.","b2":"ಸೆಳೆತ ಎರಡು ತುದಿಗಳಲ್ಲಿ, ಅಂದರೆ ಧ್ರುವಗಳಲ್ಲಿ ಹೆಚ್ಚು: ಕಬ್ಬಿಣದ ಪುಡಿ ಅಲ್ಲೇ ಗುಂಪಾಗುತ್ತದೆ. ಸಜಾತೀಯ ಧ್ರುವಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ, ವಿಜಾತೀಯ ಧ್ರುವಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ. ಕಾಂತಕ್ಕೆ ಯಾವಾಗಲೂ ಎರಡು ಧ್ರುವಗಳು; ಮುರಿದರೆ ಎರಡು ಚಿಕ್ಕ ಕಾಂತಗಳಾಗುತ್ತವೆ.","b3":"ಸ್ವತಂತ್ರವಾಗಿ ತೂಗುಹಾಕಿದ ದಂಡ ಕಾಂತ ಉತ್ತರ–ದಕ್ಷಿಣವಾಗಿ ನಿಲ್ಲುತ್ತದೆ; ಉತ್ತರಕ್ಕೆ ತೋರಿಸುವ ತುದಿ ಅದರ ಉತ್ತರ ಧ್ರುವ. ದಿಕ್ಸೂಚಿ ಇದನ್ನೇ ಮಾಡುವ ಚಿಕ್ಕ ಕಾಂತೀಯ ಸೂಜಿ.","b4":"ಕಾಂತೀಯ ವಸ್ತುಗಳು (ಕಬ್ಬಿಣ, ಉಕ್ಕು, ನಿಕ್ಕಲ್, ಕೋಬಾಲ್ಟ್) ಆಕರ್ಷಿತವಾಗುತ್ತವೆ: ಗುಂಡುಸೂಜಿ, ಕ್ಲಿಪ್, ಕೀಲಿ, ಮೊಳೆ. ಅಕಾಂತೀಯ ವಸ್ತುಗಳು (ಮರ, ಪ್ಲಾಸ್ಟಿಕ್, ರಬ್ಬರ್, ಕಾಗದ, ಗಾಜು, ತಾಮ್ರ, ಅಲ್ಯೂಮಿನಿಯಂ) ಆಕರ್ಷಿತವಾಗುವುದಿಲ್ಲ.","b5":"ಕಾಂತ ತಯಾರಿಕೆ: ಕಬ್ಬಿಣದ ಮೊಳೆಯನ್ನು ಕಾಂತದ ಒಂದು ಧ್ರುವದಿಂದ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಹಲವು ಬಾರಿ ಉಜ್ಜಿ. ಬಿಸಿ ಮಾಡಿದರೆ, ಸುತ್ತಿಗೆಯಿಂದ ಹೊಡೆದರೆ ಅಥವಾ ಬೀಳಿಸಿದರೆ ಕಾಂತಗಳು ಕಾಂತತ್ವ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ; ದಂಡ ಕಾಂತಗಳನ್ನು ವಿಜಾತೀಯ ಧ್ರುವಗಳು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿರುವಂತೆ ಜೋಡಿಯಾಗಿ ಇಡಿ.","b6":"ಕಾಂತದ ಹೊರಗೆ ಬಲರೇಖೆಗಳು ಉತ್ತರ ಧ್ರುವದಿಂದ ಹೊರಟು ದಕ್ಷಿಣ ಧ್ರುವಕ್ಕೆ ಸೇರುತ್ತವೆ; ಅವು ಎಂದಿಗೂ ಛೇದಿಸುವುದಿಲ್ಲ, ಕ್ಷೇತ್ರ ಬಲವಾದಲ್ಲಿ ಹತ್ತಿರ ಇರುತ್ತವೆ. ಕಾಂತ ಮುಟ್ಟದೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಇದು ಸಂಪರ್ಕರಹಿತ ಬಲ.","w1":"ನೇರ ತಂತಿಯಲ್ಲಿ {I} A ವಿದ್ಯುತ್ r = {r} m ನಲ್ಲಿ B = μ₀I ÷ (2πr) = {B} ಉಂಟುಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ದಿಕ್ಸೂಚಿ ಉತ್ತರದಿಂದ ಸುಮಾರು {d}° ತಿರುಗುತ್ತದೆ.","w2":"ಬಲರೇಖೆಗಳು ತಂತಿಯ ಸುತ್ತ ವೃತ್ತಗಳು. ಬಲಗೈ ಹೆಬ್ಬೆರಳಿನ ನಿಯಮ: ತಂತಿಯನ್ನು ಬಲಗೈಯಿಂದ ಹಿಡಿಯಿರಿ, ಹೆಬ್ಬೆರಳು ವಿದ್ಯುತ್ತಿನ ದಿಕ್ಕಿನಲ್ಲಿ; ಉಳಿದ ಬೆರಳುಗಳು ಕ್ಷೇತ್ರದ ದಿಕ್ಕಿನಲ್ಲಿ ಮಡಚುತ್ತವೆ.","w3":"ವಿದ್ಯುತ್ತಿನ ದಿಕ್ಕು ಬದಲಿಸಿದರೆ ದಿಕ್ಸೂಚಿ ಇನ್ನೊಂದು ಕಡೆ ತಿರುಗುತ್ತದೆ; ನಿಲ್ಲಿಸಿದರೆ ಸೂಜಿ ಮತ್ತೆ ಉತ್ತರಕ್ಕೆ ಬರುತ್ತದೆ. ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಅಥವಾ ಹತ್ತಿರದ ದಿಕ್ಸೂಚಿ ಹೆಚ್ಚು ತಿರುಗುತ್ತದೆ.","w4":"1820 ರಲ್ಲಿ ಹಾನ್ಸ್ ಕ್ರಿಶ್ಚಿಯನ್ ಆರ್ಸ್ಟೆಡ್ ವಿದ್ಯುತ್ ಇರುವ ತಂತಿಯ ಬಳಿ ದಿಕ್ಸೂಚಿ ಸೂಜಿ ಚಲಿಸುವುದನ್ನು ಕಂಡರು: ವಿದ್ಯುತ್ ಕಾಂತತ್ವ ಉಂಟುಮಾಡುತ್ತದೆ ಎಂಬುದಕ್ಕೆ ಮೊದಲ ಪುರಾವೆ. ಕೇಳಿ: ವಿದ್ಯುತ್ ತಂತಿಗಳ ಬಳಿ ದಿಕ್ಸೂಚಿ ಏಕೆ ತಪ್ಪು ತೋರಿಸುತ್ತದೆ?","q1w":"ಫಲಕದಲ್ಲಿ: ಒಂದು ನೇರ ತಂತಿಯಲ್ಲಿ {I} A ವಿದ್ಯುತ್ ಇದೆ. ತಂತಿಯಿಂದ {r} m ನಲ್ಲಿ ಕಾಂತ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ (μ₀ = 4π × 10⁻⁷ T·m/A).","q5":"ಒಂದು ಕಾಂತದ {a} ಧ್ರುವವನ್ನು ಇನ್ನೊಂದು ಕಾಂತದ {b} ಧ್ರುವದ ಬಳಿ ತರಲಾಗಿದೆ. ಅವು ಆಕರ್ಷಿಸುತ್ತವೆಯೇ, ವಿಕರ್ಷಿಸುತ್ತವೆಯೇ?","s5a":"ಸಜಾತೀಯ ಧ್ರುವಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ; ವಿಜಾತೀಯ ಧ್ರುವಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ.","s5s":"{a} ಮತ್ತು {b} ಸಜಾತೀಯ ಧ್ರುವಗಳು","s5d":"{a} ಮತ್ತು {b} ವಿಜಾತೀಯ ಧ್ರುವಗಳು","a5r":"ವಿಕರ್ಷಿಸುತ್ತವೆ","a5a":"ಆಕರ್ಷಿಸುತ್ತವೆ","c.strong":"ಧ್ರುವಗಳಲ್ಲಿ ಪ್ರಬಲ","c.attract":"ವಿಜಾತೀಯ ಧ್ರುವ ಆಕರ್ಷಣೆ","c.repel":"ಸಜಾತೀಯ ಧ್ರುವ ವಿಕರ್ಷಣೆ","c.test":"ಕಾಂತೀಯವೇ ಅಲ್ಲವೇ?","c.yes":"ಸೆಳೆಯಿತು: ಕಾಂತೀಯ","c.like":"ಸಜಾತೀಯ ವಿಕರ್ಷಣೆ, ವಿಜಾತೀಯ ಆಕರ್ಷಣೆ","c.thumb":"ಬಲಗೈ ಹೆಬ್ಬೆರಳಿನ ನಿಯಮ","c.cell":"ಕೋಶ","c.swon":"ವಿದ್ಯುತ್ ಚಾಲೂ","c.swoff":"ವಿದ್ಯುತ್ ಬಂದ್","c.N":"ಉತ್ತರ ↑","c.defl":"ದಿಕ್ಸೂಚಿ ತಿರುಗಿತು",
  "fsub":"ಉದ್ದದ ಸುರುಳಿಯ ಒಳಗಿನ ಕ್ಷೇತ್ರ (μ₀ = 4π × 10⁻⁷ T·m/A); ಮೆದು ಕಬ್ಬಿಣದ ತಿರುಳು (Fe) ಅದನ್ನು ಸುಮಾರು 200 ಪಟ್ಟು, ಗರಿಷ್ಠ ಸುಮಾರು 2 T ವರೆಗೆ, ಬಲಪಡಿಸುತ್ತದೆ",
  "idea":"ಸುರುಳಿಯಲ್ಲಿನ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ದಂಡಕಾಂತದಂತಹ ಕಾಂತಕ್ಷೇತ್ರವನ್ನು N ಮತ್ತು S ಧ್ರುವಗಳೊಂದಿಗೆ ಉಂಟುಮಾಡುತ್ತದೆ. ಹೆಚ್ಚು ಸುತ್ತುಗಳು, ಹೆಚ್ಚು ಪ್ರವಾಹ ಅಥವಾ ಗಿಡ್ಡ ಸುರುಳಿ ಅದನ್ನು ಬಲಪಡಿಸುತ್ತವೆ; ಕಬ್ಬಿಣದ ತಿರುಳು ಬಹಳ ಬಲಪಡಿಸುತ್ತದೆ. ಪ್ರವಾಹ ನಿಲ್ಲಿಸಿದರೆ ಕಾಂತತ್ವ ಹೋಗುತ್ತದೆ.",
  "p.N":"ಸುತ್ತುಗಳ ಸಂಖ್ಯೆ N","p.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","p.L":"ಸುರುಳಿಯ ಉದ್ದ L","p.core":"ತಿರುಳು (Fe = ಮೆದು ಕಬ್ಬಿಣ, — = ಇಲ್ಲ)",
  "ex.crane":"🏗️ ಗುಜರಿ ಅಂಗಳದ ಕಾಂತೀಯ ಕ್ರೇನ್","ex.bell":"🔔 ವಿದ್ಯುತ್ ಗಂಟೆ","ex.maglev":"🚄 ಮ್ಯಾಗ್ಲೆವ್ ರೈಲು","ex.mri":"🩻 ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನರ್ (ಸಾಮಾನ್ಯ ತಿಳಿವಳಿಕೆ)",
  "v.NI":"ಸುತ್ತುಗಳು × ಪ್ರವಾಹ N × I","v.B0":"ತಿರುಳು ಇಲ್ಲದ ಕ್ಷೇತ್ರ B₀","v.core":"ಕಬ್ಬಿಣದ ತಿರುಳಿನ ಪರಿಣಾಮ","v.B":"ಕಾಂತಕ್ಷೇತ್ರ B","v.E":"ಭೂಮಿಯ ಕ್ಷೇತ್ರಕ್ಕೆ ಹೋಲಿಸಿದರೆ","v.sat":"ಸಂತೃಪ್ತ",
  "t1":"B₀ = μ₀ N I ÷ L = 4π × 10⁻⁷ × {N} × {I} ÷ {L} = {B0} (ತಿರುಳು ಇಲ್ಲದೆ).",
  "t2f":"ಮೆದು ಕಬ್ಬಿಣದ ತಿರುಳು ಕ್ಷೇತ್ರವನ್ನು ಸುಮಾರು 200 ಪಟ್ಟು ಹೆಚ್ಚಿಸುತ್ತದೆ: B ≈ {B}. ಪ್ರವಾಹ ಹರಿಯುವವರೆಗೆ ಮಾತ್ರ ಮೆದು ಕಬ್ಬಿಣ ಕಾಂತವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ಕಾಂತವನ್ನು ಆರಿಸಬಹುದು.",
  "t2s":"ಕಬ್ಬಿಣದ ತಿರುಳಿನಿಂದ ಕ್ಷೇತ್ರ {Bx} ಆಗಬೇಕಿತ್ತು, ಆದರೆ ಕಬ್ಬಿಣ ಸುಮಾರು 2 T ನಲ್ಲಿ ಸಂತೃಪ್ತವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ B ≈ {B}. ಈಗ ಪ್ರವಾಹ ಹೆಚ್ಚಿಸಿದರೂ ಲಾಭ ಬಹಳ ಕಡಿಮೆ.",
  "t2a":"ಕಬ್ಬಿಣದ ತಿರುಳು ಇಲ್ಲ: B = {B}. ಕಬ್ಬಿಣ ಇಲ್ಲದ ಬಲವಾದ ಸುರುಳಿಗಳಿಗೆ (ಎಂಆರ್‌ಐ ಕಾಂತಗಳಂತೆ) ಬಹಳ ದೊಡ್ಡ ಪ್ರವಾಹ ಬೇಕು, ಹೆಚ್ಚಾಗಿ ಅತಿವಾಹಕ ತಂತಿಯಲ್ಲಿ.",
  "t3":"ಕೇಳಿ: ವಿದ್ಯುತ್ಕಾಂತವನ್ನು ಇನ್ನಷ್ಟು ಬಲಪಡಿಸುವುದು ಹೇಗೆ? (ಹೆಚ್ಚು ಸುತ್ತುಗಳು, ಹೆಚ್ಚು ಪ್ರವಾಹ, ಕಬ್ಬಿಣದ ತಿರುಳು ಅಥವಾ ಗಿಡ್ಡ ಸುರುಳಿ. ಪ್ರವಾಹದ ದಿಕ್ಕು ಬದಲಿಸಿದರೆ N ಮತ್ತು S ಧ್ರುವಗಳು ಅದಲುಬದಲಾಗುತ್ತವೆ.)",
  "t4.crane":"ಗುಜರಿ ಕ್ರೇನ್ ಉಕ್ಕನ್ನು ಎತ್ತಲು ಪ್ರವಾಹ ಹಾಕುತ್ತದೆ, ಬೀಳಿಸಲು ಆರಿಸುತ್ತದೆ. ಅಲ್ಯೂಮಿನಿಯಂ ಮತ್ತು ತಾಮ್ರ ಆಕರ್ಷಿತವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಾಂತ ಗುಜರಿಯನ್ನು ಬೇರ್ಪಡಿಸುತ್ತದೆ ಕೂಡ.",
  "t4.bell":"ವಿದ್ಯುತ್ ಗಂಟೆಯಲ್ಲಿ ವಿದ್ಯುತ್ಕಾಂತ ಕಬ್ಬಿಣದ ಪಟ್ಟಿಯನ್ನು ಎಳೆಯುತ್ತದೆ, ಆಗ ಮಂಡಲ ತುಂಡಾಗುತ್ತದೆ; ಪಟ್ಟಿ ಹಿಂದಕ್ಕೆ ಬರುತ್ತದೆ, ಮಂಡಲ ಮತ್ತೆ ಜೋಡಣೆಯಾಗುತ್ತದೆ, ಸುತ್ತಿಗೆ ಸೆಕೆಂಡಿಗೆ ಹಲವು ಬಾರಿ ಹೊಡೆಯುತ್ತದೆ.",
  "t4.maglev":"ಮ್ಯಾಗ್ಲೆವ್ ರೈಲುಗಳು ವಿದ್ಯುತ್ಕಾಂತಗಳಿಂದ (ಇಲ್ಲಿ B = {B}) ಹಳಿಯಿಂದ ಸುಮಾರು 1 cm ಮೇಲೆ ತೇಲುತ್ತಾ ಮುಂದಕ್ಕೆ ಎಳೆಯಲ್ಪಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಚಕ್ರಗಳ ಘರ್ಷಣೆ ಇಲ್ಲ.",
  "t4.mri":"ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನರ್ (ಸಾಮಾನ್ಯ ತಿಳಿವಳಿಕೆ) ದೊಡ್ಡ ಅತಿವಾಹಕ ಸುರುಳಿಯಲ್ಲಿ ಸುಮಾರು {I} A ಪ್ರವಾಹದಿಂದ {B} ಸ್ಥಿರ ಕ್ಷೇತ್ರ ಉಂಟುಮಾಡುತ್ತದೆ, ಇದು ಭೂಮಿಯ ಕ್ಷೇತ್ರದ ಸುಮಾರು {E} ಪಟ್ಟು. ಅದಕ್ಕೇ ಲೋಹದ ವಸ್ತುಗಳನ್ನು ಸ್ಕ್ಯಾನರ್ ಕೋಣೆಯ ಹೊರಗೇ ಇಡುತ್ತಾರೆ.",
  "q1f":"ಫಲಕದಲ್ಲಿ: {L} m ಉದ್ದದ ಸುರುಳಿಯಲ್ಲಿ ಮೆದು ಕಬ್ಬಿಣದ ತಿರುಳಿನ (× 200, ಗರಿಷ್ಠ ಸುಮಾರು 2 T) ಮೇಲೆ {N} ಸುತ್ತುಗಳಿವೆ, ಅದರಲ್ಲಿ {I} A ಹರಿಯುತ್ತದೆ. ಕಾಂತಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "q1a":"ಫಲಕದಲ್ಲಿ: {L} m ಉದ್ದದ ಸುರುಳಿಯಲ್ಲಿ {N} ಸುತ್ತುಗಳಿವೆ, ತಿರುಳು ಇಲ್ಲ, ಅದರಲ್ಲಿ {I} A ಹರಿಯುತ್ತದೆ. ಒಳಗಿನ ಕಾಂತಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "s1f":"ಕಬ್ಬಿಣದ ತಿರುಳು: B ≈ 200 × B₀ = {B}","s1s":"ಕಬ್ಬಿಣದ ತಿರುಳು: 200 × B₀ = {Bx}, ಆದರೆ ಕಬ್ಬಿಣ ಸಂತೃಪ್ತ: B ≈ {B}",
  "q2":"ಒಂದೇ ಉದ್ದದ ಎರಡು ಸುರುಳಿಗಳು. ಸುರುಳಿ A: {N1} ಸುತ್ತುಗಳು, {I1} A. ಸುರುಳಿ B: {N2} ಸುತ್ತುಗಳು, {I2} A. ಯಾವುದು ಬಲವಾದ ವಿದ್ಯುತ್ಕಾಂತ, ಎಷ್ಟು ಪಟ್ಟು?",
  "a2":"ಸುರುಳಿ {w} {r} ಪಟ್ಟು ಬಲವಾದದ್ದು","a2eq":"ಎರಡೂ ಸಮಬಲ",
  "q3":"{L} m ಉದ್ದದ ಸುರುಳಿಯಲ್ಲಿ {N} ಸುತ್ತುಗಳು, {I} A ಪ್ರವಾಹ, ತಿರುಳು ಇಲ್ಲ. ಒಳಗಿನ ಕಾಂತಕ್ಷೇತ್ರ ಎಷ್ಟು? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "q4":"1 m ಉದ್ದ, {N} ಸುತ್ತುಗಳ ಕಬ್ಬಿಣವಿಲ್ಲದ ದೊಡ್ಡ ಸುರುಳಿ {B} T ಕ್ಷೇತ್ರ ಕೊಡಬೇಕು. ಎಷ್ಟು ಪ್ರವಾಹ ಬೇಕು? (μ₀ = 4π × 10⁻⁷ T·m/A)",
  "und.fe":"ತಿರುಳು: ಮೆದು ಕಬ್ಬಿಣ (Fe)","und.air":"ತಿರುಳು: ಇಲ್ಲ",
  "c.gap":"ಅಂತರ ≈ {g} cm","c.earth":"ಭೂಮಿ","c.sat":"ಕಬ್ಬಿಣ ಸಂತೃಪ್ತ","c.core":"Fe × {k}"
 }
},
kw:{
  en:{law:["like poles","unlike poles","non-magnetic","iron filings","stroke method","poles of a magnet","oersted","compass needle deflect","solenoid","electromagnet ","electromagnets","ampere-turn","iron core","soft iron","field lines"],
    mg6:["like poles","unlike poles","non-magnetic","iron filings","stroke method","poles of a magnet","oersted","compass needle deflect"],ex:{bar:["like poles","unlike poles","iron filings","non-magnetic","bar magnet","stroke method","attract","repel"],wire:["oersted","straight wire","compass needle","deflect","thumb rule"],crane:["crane","scrapyard","scrap","junkyard"],bell:["electric bell","buzzer"],maglev:["maglev","levitat","floating train"],mri:["mri","scanner"]},
    param:{N:["turns"],I:["current"],L:["length"]},mgb:["solenoid","maglev","mri","scrapyard","electric bell"],iron:["iron core","soft iron","soft-iron"," iron"],air:["air core","air-core","no core","no iron","without a core","superconduct"]},
  es:{law:["polos iguales","polos opuestos","no magnético","limaduras de hierro","oersted","brújula se desvía","electroimán","electroimanes","solenoide","núcleo de hierro"],
    mg6:["polos iguales","polos opuestos","no magnético","limaduras de hierro","oersted","brújula se desvía"],ex:{bar:["polos iguales","polos opuestos","limaduras","no magnético","imán de barra"],wire:["oersted","cable recto","brújula","se desvía"],crane:["grúa","chatarra","desguace"],bell:["timbre eléctrico","campana eléctrica"],maglev:["maglev","levitación"],mri:["resonancia magnética","resonancia"]},
    param:{N:["vueltas"],I:["corriente"],L:["longitud"]},mgb:["electroimán","electroimanes","solenoide","levitación magnética","resonancia magnética"],iron:["hierro"],air:["sin núcleo","núcleo de aire","sin hierro"]},
  hi:{law:["समान ध्रुव","असमान ध्रुव","अचुंबकीय","लोहे का बुरादा","चुंबक के ध्रुव","ओर्स्टेड","दिक्सूचक सुई","परिनालिका","नरम लोहे","लोहे का क्रोड"],
    mg6:["समान ध्रुव","असमान ध्रुव","अचुंबकीय","लोहे का बुरादा","चुंबक के ध्रुव","ओर्स्टेड","दिक्सूचक सुई"],ex:{bar:["समान ध्रुव","असमान ध्रुव","बुरादा","अचुंबकीय","छड़ चुंबक"],wire:["ओर्स्टेड","सीधे तार","दिक्सूचक","विक्षेपित"],crane:["क्रेन","कबाड़"],bell:["बिजली की घंटी","विद्युत घंटी"],maglev:["मैग्लेव","चुंबकीय उत्तोलन"],mri:["एमआरआई"]},
    param:{N:["फेरे"],I:["धारा"],L:["लंबाई"]},mgb:["परिनालिका","मैग्लेव","एमआरआई"],iron:["लोहे","लोहा"],air:["बिना क्रोड","क्रोड नहीं","बिना लोहे"]},
  te:{law:["సజాతి ధ్రువ","విజాతి ధ్రువ","అనయస్కాంత","ఇనుప రజను","అయస్కాంత ధ్రువ","ఆయర్స్టెడ్","దిక్సూచి ముల్లు","విద్యుదయస్కాంతం","విద్యుదయస్కాంతాలు","సోలినాయిడ్","ఇనుప కోర్"],
    mg6:["సజాతి ధ్రువ","విజాతి ధ్రువ","అనయస్కాంత","ఇనుప రజను","అయస్కాంత ధ్రువ","ఆయర్స్టెడ్","దిక్సూచి ముల్లు"],ex:{bar:["సజాతి ధ్రువ","విజాతి ధ్రువ","రజను","అనయస్కాంత","దండ అయస్కాంత"],wire:["ఆయర్స్టెడ్","తిన్నని తీగ","దిక్సూచి","తిరుగుతుంది"],crane:["క్రేన్","తుక్కు"],bell:["విద్యుత్ గంట","కరెంటు గంట"],maglev:["మ్యాగ్లెవ్"],mri:["ఎంఆర్ఐ","ఎమ్మారై"]},
    param:{N:["చుట్లు"],I:["ప్రవాహం"],L:["పొడవు"]},mgb:["విద్యుదయస్కాంతం","విద్యుదయస్కాంతాలు","సోలినాయిడ్","మ్యాగ్లెవ్","ఎంఆర్ఐ"],iron:["ఇనుప","ఇనుము"],air:["కోర్ లేని","కోర్ లేదు","ఇనుము లేని"]},
  ta:{law:["ஒத்த துருவ","எதிர் துருவ","காந்தத் தன்மையற்ற","காந்தத் துருவ","ஆர்ஸ்டெட்","திசைகாட்டி ஊசி","மின்காந்தம்","மின்காந்தங்கள்","வரிச்சுருள்","இரும்பு உள்ளகம்"],
    mg6:["ஒத்த துருவ","எதிர் துருவ","காந்தத் தன்மையற்ற","காந்தத் துருவ","ஆர்ஸ்டெட்","திசைகாட்டி ஊசி"],ex:{bar:["ஒத்த துருவ","எதிர் துருவ","காந்தத் தன்மையற்ற","சட்டக் காந்த"],wire:["ஆர்ஸ்டெட்","நேரான கம்பி","திசைகாட்டி","விலகு"],crane:["பாரந்தூக்கி","கிரேன்","பழைய இரும்பு"],bell:["மின் மணி","மின்சார மணி"],maglev:["மேக்லெவ்","காந்த மிதவை"],mri:["எம்ஆர்ஐ"]},
    param:{N:["சுற்றுகள்"],I:["மின்னோட்டம்"],L:["நீளம்"]},mgb:["மின்காந்தம்","மின்காந்தங்கள்","வரிச்சுருள்","மேக்லெவ்","எம்ஆர்ஐ"],iron:["இரும்பு"],air:["உள்ளகம் இல்லா","இரும்பில்லா"]},
  kn:{law:["ಸಜಾತೀಯ ಧ್ರುವ","ವಿಜಾತೀಯ ಧ್ರುವ","ಅಕಾಂತೀಯ","ಕಬ್ಬಿಣದ ಪುಡಿ","ಕಾಂತದ ಧ್ರುವ","ಆರ್ಸ್ಟೆಡ್","ದಿಕ್ಸೂಚಿ ಸೂಜಿ","ವಿದ್ಯುತ್ಕಾಂತಗಳು","ಸೊಲೆನಾಯ್ಡ್","ಕಬ್ಬಿಣದ ತಿರುಳು"],
    mg6:["ಸಜಾತೀಯ ಧ್ರುವ","ವಿಜಾತೀಯ ಧ್ರುವ","ಅಕಾಂತೀಯ","ಕಬ್ಬಿಣದ ಪುಡಿ","ಕಾಂತದ ಧ್ರುವ","ಆರ್ಸ್ಟೆಡ್","ದಿಕ್ಸೂಚಿ ಸೂಜಿ"],ex:{bar:["ಸಜಾತೀಯ ಧ್ರುವ","ವಿಜಾತೀಯ ಧ್ರುವ","ಕಬ್ಬಿಣದ ಪುಡಿ","ಅಕಾಂತೀಯ","ದಂಡ ಕಾಂತ"],wire:["ಆರ್ಸ್ಟೆಡ್","ನೇರ ತಂತಿ","ದಿಕ್ಸೂಚಿ","ತಿರುಗು"],crane:["ಕ್ರೇನ್","ಗುಜರಿ"],bell:["ವಿದ್ಯುತ್ ಗಂಟೆ"],maglev:["ಮ್ಯಾಗ್ಲೆವ್"],mri:["ಎಂಆರ್‌ಐ","ಎಂಆರ್ಐ"]},
    param:{N:["ಸುತ್ತುಗಳು"],I:["ಪ್ರವಾಹ"],L:["ಉದ್ದ"]},mgb:["ಸೊಲೆನಾಯ್ಡ್","ಮ್ಯಾಗ್ಲೆವ್","ಎಂಆರ್‌ಐ","ಎಂಆರ್ಐ"],iron:["ಕಬ್ಬಿಣ"],air:["ತಿರುಳು ಇಲ್ಲ","ಕಬ್ಬಿಣವಿಲ್ಲದ"]}
}
});
})(window.TB);
