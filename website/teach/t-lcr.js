// AC Circuits: LCR & Resonance — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='lcr', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const CIRS=['R–L–C','R','L','C'], cirOf=p=>Math.max(0,CIRS.indexOf(p&&p.cir));   // series LCR, or a pure R, L or C on AC
const TAU=2*Math.PI, IDS=['radio','cooktop','choke','detector','heater','regulator','tank'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'radio';
const fA=i=>{ const a=Math.abs(i); return !isFinite(i)?'—':a>=1?fmt(i,2)+' A':a>=1e-3?fmt(i*1000,1)+' mA':fmt(i*1e6,1)+' µA'; };
const fO=x=>!isFinite(x)?'—':fmt(x,x<10?2:undefined)+' Ω';
const F_RE=/(\d+(?:\.\d+)?)\s*(mhz|khz|hz|hertz|हर्ट्ज़|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/, L_RE=/(\d+(?:\.\d+)?)\s*(µh|μh|uh|mh|henry|henries|h)(?![a-z])/, C_RE=/(\d+(?:\.\d+)?)\s*(pf|nf|µf|μf|uf)(?![a-z])/;
// LC oscillations: a charged capacitor empties through the coil and refills the other way; energy swaps between E (in C) and B (in L)
function drawTank(c,W,H,p,r,t,done){
  const ink=THEME.ink, ph=done?0.6:(t*0.5)%(2*Math.PI), q=Math.cos(ph), i=-Math.sin(ph);
  const x0=120, y0=120, x1=420, y1=360; c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.fillStyle=THEME.sky; c.fillRect(x0-20,(y0+y1)/2-30,40,60); c.strokeStyle=THEME.vel; c.lineWidth=5; c.beginPath(); c.moveTo(x0-24,(y0+y1)/2-8); c.lineTo(x0+24,(y0+y1)/2-8); c.moveTo(x0-24,(y0+y1)/2+8); c.lineTo(x0+24,(y0+y1)/2+8); c.stroke();
  c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; const n=Math.round(5*Math.abs(q));
  for(let k=0;k<n;k++){ c.fillStyle=q>0?'#ef5350':'#42a5f5'; c.fillText(q>0?'+':'−',x0-34+k*17,(y0+y1)/2-24); c.fillStyle=q>0?'#42a5f5':'#ef5350'; c.fillText(q>0?'−':'+',x0-34+k*17,(y0+y1)/2+24); }
  c.fillStyle=THEME.sky; c.fillRect(x1-20,(y0+y1)/2-60,40,120); c.strokeStyle='#ef6c00'; c.lineWidth=3; c.beginPath(); for(let k=0;k<6;k++) c.arc(x1,(y0+y1)/2-50+k*20,10,-Math.PI/2,Math.PI/2); c.stroke();
  const glow=Math.abs(i); c.strokeStyle=`rgba(255,152,0,${0.2+0.6*glow})`; c.lineWidth=2; for(let k=1;k<=3;k++){ c.beginPath(); c.ellipse(x1,(y0+y1)/2,20+k*12,60+k*8,0,0,7); c.stroke(); }
  const per=2*(x1-x0)+2*(y1-y0), at=s=>{ s=((s%per)+per)%per; const w=x1-x0, h=y1-y0; return s<w?[x0+s,y0]:s<w+h?[x1,y0+s-w]:s<2*w+h?[x1-(s-w-h),y1]:[x0,y1-(s-2*w-h)]; };
  const sh=40*q; c.fillStyle=THEME.gold; for(let k=0;k<per;k+=48){ const [xx,yy]=at(k+sh); c.beginPath(); c.arc(xx,yy,4,0,7); c.fill(); }
  label(c,'C',x0-50,(y0+y1)/2,THEME.vel,15); label(c,'L',x1+56,(y0+y1)/2,'#ef6c00',15);
  label(c,'q = q₀ cos ω₀t',(x0+x1)/2,y0-30,ink,15); label(c,'f₀ = '+fmt(r.f0)+' Hz',(x0+x1)/2,(y0+y1)/2,THEME.gold,17);
  // energy bars: electric (in C) and magnetic (in L), always adding to the same total
  const bx=600, by=420, bh=260; c.fillStyle=THEME.panel; rr(c,bx-40,by-bh-60,340,bh+110,12); c.fill();
  const UE=q*q, UB=i*i; [[UE,THEME.vel,'U_E = q²/2C'],[UB,'#ef6c00','U_B = LI²/2'],[1,THEME.good,'U = '+fmt(r.U*1e6,2)+' µJ']].forEach(([v,col,lab],k)=>{ const h=bh*v, x=bx+k*95; c.fillStyle=col; rr(c,x,by-h,60,Math.max(h,2),6); c.fill(); label(c,lab,x+30,by+22,col,12); });
  readout(c,['f₀ = 1 ÷ (2π√(LC))','I₀ = q₀ω₀ = '+fA(r.Im)],W-380,12);
  label(c,tx('ex.tank'),300,40,ink,15);
}
TB.topic({
id:ID, subj:'phy', ord:16.6, short:"f₀ = 1/(2π√(LC))",
hint:[],
route:[{kw:'lb', s:35},{re:'\\d\\s*(µ|μ|u|m)h(?![a-z])', s:20}],   // LCR words beat Standing Waves ("resonan"), AC vs DC ("rms"), Capacitors, Induction (cooktop, coil) and Transformers
formula:'Z = √(R² + (X_L − X_C)²) · f₀ = 1 ÷ (2π√(LC))',
params:{ R:{l:'p.R',u:'Ω',min:0.1,max:1000,step:0.1,kind:'ohm'}, L:{l:'p.L',u:'mH',min:0.001,max:2000,step:0.001}, C:{l:'p.C',u:'µF',min:0.0001,max:1000,step:0.0001},
         f:{l:'p.f',u:'Hz',min:1,max:2000000,step:1}, V:{l:'p.V',u:'V',min:0.1,max:240,step:0.1,kind:'volt'}, cir:{l:'p.cir',choice:CIRS} },
examples:[
  {id:'radio',set:{R:10,L:0.2,C:0.0003,f:650000,V:1,cir:CIRS[0]}},
  {id:'cooktop',set:{R:0.5,L:0.05,C:0.8,f:25000,V:100,cir:CIRS[0]}},
  {id:'choke',set:{R:150,L:1000,C:4,f:50,V:230,cir:CIRS[0]}},
  {id:'detector',set:{R:5,L:1,C:0.1,f:15900,V:5,cir:CIRS[0]}},
  {id:'heater',set:{R:50,L:1,C:1,f:50,V:230,cir:CIRS[1]}},
  {id:'regulator',set:{R:1,L:640,C:1,f:50,V:230,cir:CIRS[2]}},
  {id:'tank',set:{R:0.1,L:10,C:1,f:1592,V:5,cir:CIRS[0]},osc:true}
],
calc(p){ const R=Math.max(p.R,1e-3), L=Math.max(p.L,1e-6)/1000, C=Math.max(p.C,1e-7)*1e-6, f=Math.max(p.f,1e-3), V=Math.max(p.V,0), w=TAU*f;
  const m=cirOf(p), XL=w*L, XC=1/(w*C), f0=1/(TAU*Math.sqrt(L*C)), Q=Math.sqrt(L/C)/R, w0=TAU*f0, q0=C*V;
  const osc={w0,T:1/f0,q0,Im:q0*w0,U:0.5*C*V*V};
  if(m>0){ const Z=m===1?R:m===2?XL:XC, I=V/Z, ph=m===1?0:m===2?90:-90;
    return Object.assign({m,XL,XC,X:m===2?XL:m===3?-XC:0,Z,I,ph,f0,Q,bw:f0/Q,P:m===1?I*I*R:0,VR:m===1?V:0,VL:m===2?V:0,VC:m===3?V:0,Imax:I,pf:m===1?1:0},osc); }
  const X=XL-XC, Z=Math.sqrt(R*R+X*X), I=V/Z, ph=Math.atan2(X,R)*180/Math.PI;
  return Object.assign({m,XL,XC,X,Z,I,ph,f0,Q,bw:f0/Q,P:I*I*R,VR:I*R,VL:I*XL,VC:I*XC,Imax:V/R,pf:R/Z},osc); },
vals(p,r,ex){
  if(ex&&ex.osc) return [[tx('v.f0'),fmt(r.f0)+' Hz'],[tx('v.T'),fmt(r.T*1000,3)+' ms'],[tx('v.q0'),fmt(r.q0*1e6,2)+' µC'],[tx('v.Im'),fA(r.Im)],[tx('v.U'),fmt(r.U*1e6,2)+' µJ']];
  if(r.m>0) return [[tx('v.Z'),fO(r.Z)],[tx('v.I'),fA(r.I)],[tx('v.ph'),fmt(r.ph,1)+'° · '+tx(r.ph>0.5?'c.lag':r.ph<-0.5?'c.lead':'c.step')],[tx('v.pf'),fmt(r.pf,2)],[tx('v.P'),fmt(r.P,r.P<1?4:2)+' W']];
  return [[tx('v.pf'),fmt(r.pf,2)],[tx('v.XL'),fO(r.XL)],[tx('v.XC'),fO(r.XC)],[tx('v.Z'),fO(r.Z)],[tx('v.I'),fA(r.I)],[tx('v.ph'),fmt(r.ph,1)+'° · '+tx(r.ph>0.5?'c.lag':r.ph<-0.5?'c.lead':'c.step')],
  [tx('v.f0'),fmt(r.f0)+' Hz'],[tx('v.Q'),fmt(r.Q,1)],[tx('v.P'),fmt(r.P,r.P<1?4:2)+' W']]; },
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const R=fmt(p.R), L=fmt(p.L,3), C=fmt(p.C,4), F=fmt(p.f), V=fmt(p.V,1), of=x=>x>=100?fmt(x):x>=0.01?fmt(x,2):fmt(+x.toPrecision(2),8), xl=of(r.XL), xc=of(r.XC), Z=of(r.Z), f0=fmt(r.f0);
  const n=s=>pr(s), I=fA(r.I);
  if(ex.osc){ out.push(`A coil (${L} mH, millihenries: how strongly it resists changes in current) and a capacitor (${C} µF, microfarads: how much charge it stores) are joined in a loop. The capacitor starts charged to ${V} V.`);
    out.push(`The capacitor empties through the coil, then the coil's push refills it the <b>other way</b>, again and again, like a swing. Energy keeps swapping between the blue and orange bars; the green total stays ${fmt(r.U*1e6,2)} µJ (millionths of a joule).`);
    out.push(`Swings per second = 5,033 ÷ √(${L} × ${C}) ≈ <b>${f0} Hz</b> (hertz: times per second). (√ is the calculator's square-root button.)`);
    out.push(`Radio transmitters and metal detectors use such a loop, topping it up each swing because the resistance slowly drains it.`);
    out.push(`Try it: make the capacitor 4 times bigger and watch the gold f₀ halve.`); return out; }
  const what={radio:"A radio's tuning circuit",cooktop:"An induction cooktop's coil circuit",choke:"A tube light with its choke",detector:"A metal detector's coil circuit",heater:"A room heater element",regulator:"An old fan regulator's choke"}[id]||'A circuit';
  out.push(`${what} runs on AC at ${F} Hz (the current swings back and forth ${p.f==1?'once':F+' times'} a second) and ${V} V (volts: the push). `
    +['In a line: R = '+R+' Ω (ohms: slows the flow), a '+L+' mH coil and a '+C+' µF capacitor (mH, µF: their sizes).',`Here it acts as a pure resistor of ${R} Ω (ohms: slows the flow).`,`Here it acts as a pure coil of ${L} mH (millihenries).`,`Here it acts as a pure capacitor of ${C} µF (microfarads).`][r.m]);
  out.push(`On AC, a <b>coil</b> blocks fast swings and a <b>capacitor</b> blocks slow ones.`);
  if(r.m===0){ out.push(`Coil blocks 6.28 × ${F} × ${L} ÷ 1,000 ≈ ${xl} Ω; capacitor 1,000,000 ÷ (6.28 × ${F} × ${C}) ≈ ${xc} Ω. They partly cancel: total = √(${R}² + (${xl} − ${xc})²) ≈ <b>${Z} Ω</b> (√: square-root button).`);
    out.push(`Current = ${V} ÷ ${Z} ≈ <b>${I}</b> (${/mA/.test(I)?'mA: thousandths of an ampere':/µA/.test(I)?'µA: millionths of an ampere':'A, amperes: the flow'}). `+(Math.abs(r.ph)<0.5?`Coil and capacitor cancel: this is <b>resonance</b>, the biggest current.`:`The biggest current comes at <b>resonance</b>, ${f0} Hz, where they cancel fully.`)); }
  else if(r.m===1) out.push(`A resistor blocks the same at every frequency. Current = ${V} ÷ ${R} ≈ <b>${I}</b> (A, amperes: the flow), in step with the push, and all ${fmt(r.P,r.P<1?4:2)} W turns to <b>heat</b>.`);
  else if(r.m===2) out.push(`Coil: 6.28 × ${F} × ${L} ÷ 1,000 ≈ ${xl} Ω, so current = ${V} ÷ ${xl} ≈ <b>${I}</b>. The coil stores energy and gives it back each swing: almost <b>no power is used</b>.`);
  else out.push(`Capacitor: 1,000,000 ÷ (6.28 × ${F} × ${C}) ≈ ${xc} Ω, so current = ${V} ÷ ${xc} ≈ <b>${I}</b>. It fills and empties each swing: almost <b>no power is used</b>.`);
  if(r.I>1000) out.push(`${I} would melt wires or blow fuses first: just a what-if.`);
  if(p.V>50) out.push(`Above 50 V AC can kill: only a licensed electrician opens mains circuits.`);
  out.push(r.m===0?`Try it: slide the frequency to ${f0} Hz and watch the gold current peak on the curve.`:`Try it: raise the frequency and watch the gold current ${r.m===1?'stay the same':r.m===2?'fall':'rise'}.`);
  return out; },
talk(p,r,ex){ const id=idOf(ex), t5=tx('t5',{tan:Math.abs(r.ph)>=89.9?'∞':fmt(Math.tan(r.ph*Math.PI/180),2),ph:fmt(r.ph,1)}), t6=tx('t6',{pf:fmt(r.pf,2),P:fmt(r.P,r.P<1?4:2)});
  if(ex&&ex.osc) return [tx('t1o',{f0:fmt(r.f0),T:fmt(r.T*1000,3)}),tx('t2o',{U:fmt(r.U*1e6,2),Im:fA(r.Im)}),tx('t3o'),tx('t4.tank')];
  if(r.m>0) return [tx(['','tR','tL','tC'][r.m],{XL:fmt(r.XL,2),XC:fmt(r.XC,2),I:fA(r.I),P:fmt(r.P,r.P<1?4:2),f:fmt(p.f)}),t6,t5,tx('t4.'+id,{f0:fmt(r.f0),Q:fmt(r.Q,1),XL:fmt(r.XL),I:fA(r.I),pf:fmt(r.pf,2)})];
  return [tx('t1',{f:fmt(p.f),XL:fmt(r.XL,2),XC:fmt(r.XC,2),Z:fmt(r.Z,2),I:fA(r.I)}), tx('t2',{f0:fmt(r.f0),R:fmt(p.R,1),Im:fA(r.Imax)}),
    tx('t3',{VL:fmt(r.VL,1),VC:fmt(r.VC,1),V:fmt(p.V,1)}), tx('t4.'+id,{f0:fmt(r.f0),Q:fmt(r.Q,1),XL:fmt(r.XL),I:fA(r.I),pf:fmt(r.pf,2)}),t5,t6]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  if(ex&&ex.osc) return drawTank(c,W,H,p,r,t,done);
  // the series circuit: source, R, L, C round a rectangle; dots swing back and forth (AC), more swing for more current
  const x0=60, y0=80, x1=430, y1=250;
  c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.fillStyle=THEME.sky; c.fillRect(x0-20,(y0+y1)/2-24,40,48); c.beginPath(); c.arc(x0,(y0+y1)/2,22,0,7); c.stroke();
  c.beginPath(); for(let k=0;k<=20;k++){ const xx=x0-12+k*1.2, yy=(y0+y1)/2-8*Math.sin(k/20*TAU); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
  const hasR=r.m<=1, hasL=r.m===0||r.m===2, hasC=r.m===0||r.m===3;
  if(hasR){ c.fillStyle=THEME.sky; c.fillRect(120,y0-12,70,24); c.fillStyle='#a1887f'; c.fillRect(125,y0-10,60,20); c.strokeRect(125,y0-10,60,20); }
  if(hasL){ c.fillStyle=THEME.sky; c.fillRect(230,y0-14,110,28); c.strokeStyle='#ef6c00'; c.lineWidth=3; c.beginPath(); for(let k=0;k<6;k++) c.arc(240+k*18,y0,9,Math.PI,0); c.stroke(); }
  if(hasC){ c.fillStyle=THEME.sky; c.fillRect(x1-14,(y0+y1)/2-12,28,24); c.strokeStyle=THEME.vel; c.lineWidth=5; c.beginPath(); c.moveTo(x1-18,(y0+y1)/2-6); c.lineTo(x1+18,(y0+y1)/2-6); c.moveTo(x1-18,(y0+y1)/2+6); c.lineTo(x1+18,(y0+y1)/2+6); c.stroke(); }
  const per=2*(x1-x0)+2*(y1-y0), amp=clamp(18*Math.log10(r.I*1e4+1),3,60), sh=done?amp*0.7:amp*Math.sin(t*3);
  const at=s=>{ s=((s%per)+per)%per; const w=x1-x0, h=y1-y0; return s<w?[x0+s,y0]:s<w+h?[x1,y0+s-w]:s<2*w+h?[x1-(s-w-h),y1]:[x0,y1-(s-2*w-h)]; };
  c.fillStyle=THEME.gold; for(let k=0;k<per;k+=40){ const [xx,yy]=at(k+sh); c.beginPath(); c.arc(xx,yy,4,0,7); c.fill(); }
  if(hasR) label(c,'R',155,y0-28,ink,13); if(hasL) label(c,'L',285,y0-30,'#ef6c00',13); if(hasC) label(c,'C',x1+34,(y0+y1)/2,THEME.vel,13); label(c,'~ '+fmt(p.V,1)+' V',x0+30,y1+24,ink,13,'left');
  label(c,'I = '+fA(r.I),(x0+x1)/2,(y0+y1)/2,THEME.gold,16);
  label(c,tx('c.ex.'+id),(x0+x1)/2,30,ink,15);
  // phasors: V_R along the current, V_L up, V_C down, all turning together
  const px=150, py=410, a=done?0.5:-t*1.2, mxV=Math.max(r.VR,r.VL,r.VC,1e-9), s=86/mxV;
  const ux=Math.cos(a), uy=Math.sin(a), vx=-uy, vy=ux;
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.arc(px,py,92,0,7); c.stroke();
  arrow(c,px,py,px+ux*86,py+uy*86,THEME.gold,null,2); label(c,'I',px+ux*100,py+uy*100,THEME.gold,13);
  if(r.VR>0) arrow(c,px,py,px+ux*r.VR*s,py+uy*r.VR*s,THEME.good,null,4);
  if(r.VL>0){ arrow(c,px,py,px-vx*r.VL*s,py-vy*r.VL*s,'#ef6c00',null,4); label(c,'V_L',px-vx*(r.VL*s+16),py-vy*(r.VL*s+16),'#ef6c00',12); }
  if(r.VC>0){ arrow(c,px,py,px+vx*r.VC*s,py+vy*r.VC*s,THEME.vel,null,4); label(c,'V_C',px+vx*(r.VC*s+16),py+vy*(r.VC*s+16),THEME.vel,12); }
  arrow(c,px,py,px+(ux*r.VR-vx*(r.VL-r.VC))*s,py+(uy*r.VR-vy*(r.VL-r.VC))*s,THEME.force,null,3);
  label(c,tx('c.ph'),px,py-108,THEME.muted,12);
  // the example's own object
  const dx=330, dy=420;
  if(id==='radio'){ c.fillStyle='#6d4c41'; rr(c,dx-60,dy-40,120,80,10); c.fill(); c.fillStyle='#ffe0b2'; c.fillRect(dx-50,dy-30,100,22); c.fillStyle='#d32f2f'; c.fillRect(dx-50+100*clamp(Math.log10(p.f/5e5+0.1)+0.5,0,1),dy-32,3,26);
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(dx+40,dy-40); c.lineTo(dx+70,dy-110); c.stroke(); }
  else if(id==='cooktop'){ c.fillStyle='#37474f'; c.fillRect(dx-80,dy+10,160,20); c.strokeStyle='#ef6c00'; c.lineWidth=2; for(let k=1;k<5;k++){ c.beginPath(); c.ellipse(dx,dy+20,k*16,5,0,0,7); c.stroke(); }
    const heat=clamp(r.P/500,0,1); c.fillStyle=`rgb(${90+Math.round(150*heat)},${90-Math.round(40*heat)},${90-Math.round(40*heat)})`; c.fillRect(dx-60,dy-14,120,18); c.fillRect(dx+60,dy-10,40,6); }
  else if(id==='choke'){ const glow=clamp(r.P/40,0,1); c.fillStyle=`rgba(255,255,255,${0.15+0.85*glow})`; rr(c,dx-90,dy-50,180,18,9); c.fill(); c.strokeStyle=ink; c.lineWidth=2; rr(c,dx-90,dy-50,180,18,9); c.stroke();
    c.fillStyle='#455a64'; c.fillRect(dx-30,dy,60,40); }
  else if(id==='heater'){ const g=done?1:0.8+0.2*Math.sin(t*4); c.fillStyle='#8d6e63'; rr(c,dx-70,dy-40,140,80,10); c.fill(); c.strokeStyle=`rgba(255,${Math.round(120+40*g)},40,${g})`; c.lineWidth=4;
    for(let k=0;k<3;k++){ c.beginPath(); for(let xx=dx-55;xx<=dx+55;xx+=5) c.lineTo(xx,dy-20+k*20+4*Math.sin(xx*0.3)); c.stroke(); } }
  else if(id==='regulator'){ c.fillStyle='#eceff1'; rr(c,dx-40,dy-50,80,100,10); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); c.fillStyle='#455a64'; c.beginPath(); c.arc(dx,dy,24,0,7); c.fill();
    const a=done?0.8:0.8+0.3*Math.sin(t); c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(dx,dy); c.lineTo(dx+20*Math.cos(a),dy+20*Math.sin(a)); c.stroke(); }
  else { c.strokeStyle='#90a4ae'; c.lineWidth=8; c.beginPath(); c.ellipse(dx,dy+20,70,20,0,0,7); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(dx+60,dy+10); c.lineTo(dx+100,dy-70); c.stroke();
    c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(dx-10+(done?0:20*Math.sin(t)),dy+50,14,5,0,0,7); c.fill(); }
  // resonance curve: current against frequency (log scale, f₀/10 … 10·f₀), with the board's frequency marked
  const gx=520, gy=130, gw=390, gh=270, grow=done?1:clamp(t/1.5,0,1), lo=Math.log10(r.m?p.f:r.f0)-1, Ifor=f=>{ if(r.m===1) return 0.6; if(r.m===2) return clamp(0.1*p.f/f,0,1); if(r.m===3) return clamp(0.1*f/p.f,0,1); const w=TAU*f, X=w*p.L/1000-1/(w*p.C*1e-6); return 1/Math.sqrt(1+X*X/(Math.max(p.R,1e-3)**2)); };
  c.fillStyle=THEME.panel; rr(c,gx-30,gy-50,gw+60,gh+110,12); c.fill();
  label(c,tx('c.curve'),gx+gw/2,gy-28,THEME.muted,12);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let k=0;k<=Math.round(120*grow);k++){ const f=Math.pow(10,lo+2*k/120), y=gy+gh-gh*0.92*Ifor(f); k?c.lineTo(gx+gw*k/120,y):c.moveTo(gx,y); } c.stroke();
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(gx+gw/2,gy+gh); c.lineTo(gx+gw/2,gy+8); c.stroke(); c.restore();
  label(c,r.m?'f = '+fmt(p.f)+' Hz':'f₀ = '+fmt(r.f0)+' Hz',gx+gw/2,gy+gh+22,THEME.gold,13);
  const u=clamp((Math.log10(p.f)-lo)/2,0,1), mx=gx+gw*u, my=r.m?gy+gh-gh*0.92*Ifor(p.f):gy+gh-gh*0.92*clamp(r.I/Math.max(r.Imax,1e-12),0,1);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(mx,my,7,0,7); c.fill(); label(c,'f = '+fmt(p.f)+' Hz',mx,my-22,THEME.force,13);
  label(c,tx('c.fax'),gx+gw/2,gy+gh+48,THEME.muted,12);
  readout(c,r.m===1?['Z = R = '+fO(r.Z),'P = V·I = '+fmt(r.P,2)+' W']:r.m===2?['X_L = 2πfL = '+fO(r.XL),'P = V·I cos 90° = 0']:r.m===3?['X_C = 1 ÷ (2πfC) = '+fO(r.XC),'P = V·I cos 90° = 0']:['X_L = 2πfL = '+fO(r.XL),'X_C = 1 ÷ (2πfC) = '+fO(r.XC)],W-380,12);
},
problems(p,r,ex){
  const cur=ex&&ex.osc?{from:true,q:tx('q1o',{L:fmt(p.L,3),C:fmt(p.C,4),V:fmt(p.V,1)}),steps:['f₀ = 1 ÷ (2π√(LC))',`f₀ = 1 ÷ (2π × √(${fmt(p.L/1000,6)} × ${fmt(p.C,4)} × 10⁻⁶)) = ${fmt(r.f0)} Hz`,`q₀ = CV = ${fmt(r.q0*1e6,2)} µC,  I₀ = q₀ω₀ = ${fA(r.Im)}`],ans:'f₀ = '+fmt(r.f0)+' Hz · I₀ = '+fA(r.Im)}
    :r.m===1?{from:true,q:tx('q1R',{R:fmt(p.R,1),V:fmt(p.V,1),f:fmt(p.f)}),steps:['I = V ÷ R',`I = ${fmt(p.V,1)} ÷ ${fmt(p.R,1)} = ${fA(r.I)}`,`P = V·I = ${fmt(r.P,2)} W`],ans:'I = '+fA(r.I)+' · P = '+fmt(r.P,2)+' W'}
    :r.m===2?{from:true,q:tx('q1L',{L:fmt(p.L,3),V:fmt(p.V,1),f:fmt(p.f)}),steps:[`X_L = 2πfL = 2π × ${fmt(p.f)} × ${fmt(p.L/1000,6)} = ${fmt(r.XL,2)} Ω`,`I = V ÷ X_L = ${fA(r.I)}`,tx('s0')],ans:'I = '+fA(r.I)+' · P = 0'}
    :r.m===3?{from:true,q:tx('q1C',{C:fmt(p.C,4),V:fmt(p.V,1),f:fmt(p.f)}),steps:[`X_C = 1 ÷ (2πfC) = ${fmt(r.XC,2)} Ω`,`I = V ÷ X_C = ${fA(r.I)}`,tx('s0')],ans:'I = '+fA(r.I)+' · P = 0'}
    :{from:true,q:tx('q1',{R:fmt(p.R,1),L:fmt(p.L,3),C:fmt(p.C,4),f:fmt(p.f),V:fmt(p.V,1)}),steps:[`X_L = 2π × ${fmt(p.f)} × ${fmt(p.L/1000,6)} = ${fmt(r.XL,2)} Ω`,`X_C = 1 ÷ (2π × ${fmt(p.f)} × ${fmt(p.C,4)} × 10⁻⁶) = ${fmt(r.XC,2)} Ω`,`Z = √(${fmt(p.R,1)}² + (${fmt(r.XL,2)} − ${fmt(r.XC,2)})²) = ${fmt(r.Z,2)} Ω`],ans:'Z = '+fO(r.Z)+' · I = '+fA(r.I)};
  const lc=pick([[100,10],[10,1],[50,20],[1,1],[20,5]]), f2=1/(TAU*Math.sqrt(lc[0]/1000*lc[1]*1e-6));
  const q2={q:tx('q2',{L:lc[0],C:lc[1]}),steps:['f₀ = 1 ÷ (2π√(LC))',`f₀ = 1 ÷ (2π × √(${lc[0]/1000} × ${lc[1]} × 10⁻⁶))`],ans:'f₀ = '+fmt(f2)+' Hz'};
  const V3=pick([10,20,50,230]), R3=pick([5,10,20,50]);
  const q3={q:tx('q3',{V:V3,R:R3}),steps:[tx('s3'),`I = ${V3} ÷ ${R3}`],ans:'I = '+fmt(V3/R3,2)+' A'};
  const q4v=pick([[0.1,10,5],[0.4,10,10],[0.1,1,20],[1,100,25]]), Q4=Math.sqrt(q4v[0]/(q4v[1]*1e-6))/q4v[2];
  const q4={q:tx('q4',{L:q4v[0],C:q4v[1],R:q4v[2]}),steps:['Q = (1 ÷ R) × √(L ÷ C)',`Q = (1 ÷ ${q4v[2]}) × √(${q4v[0]} ÷ ${q4v[1]} × 10⁻⁶)`],ans:'Q = '+fmt(Q4,1)};
  const L5=pick([0.5,1,2]), f5=50, V5=230, X5=TAU*f5*L5;
  const q5={q:tx('q5',{L:L5,V:V5,f:f5}),steps:['X_L = 2πfL',`X_L = 2π × ${f5} × ${L5} = ${fmt(X5,1)} Ω`,`I = ${V5} ÷ ${fmt(X5,1)}`,tx('s0')],ans:'I = '+fmt(V5/X5,3)+' A · P = 0'};
  const C6=pick([10,20,50]), X6=1/(TAU*50*C6*1e-6);
  const q6={q:tx('q6',{C:C6}),steps:['X_C = 1 ÷ (2πfC)',`X_C = 1 ÷ (2π × 50 × ${C6} × 10⁻⁶) = ${fmt(X6,1)} Ω`,`I = 230 ÷ ${fmt(X6,1)}`],ans:'I = '+fmt(230/X6,2)+' A'};
  const L7=pick([1,10,20]), C7=pick([1,4,10]), V7=pick([5,10]), f7=1/(TAU*Math.sqrt(L7/1000*C7*1e-6)), I7=C7*1e-6*V7*TAU*f7;
  const q7={q:tx('q7',{L:L7,C:C7,V:V7}),steps:['f₀ = 1 ÷ (2π√(LC))',`f₀ = 1 ÷ (2π√(${L7/1000} × ${C7} × 10⁻⁶)) = ${fmt(f7)} Hz`,`I₀ = q₀ω₀ = CV × 2πf₀`],ans:'f₀ = '+fmt(f7)+' Hz · I₀ = '+fA(I7)};
  const z8=pick([[30,40],[60,80],[50,120]]), Z8=Math.hypot(z8[0],z8[1]), V8=pick([100,200]), I8=V8/Z8;
  const q8={q:tx('q8',{R:z8[0],X:z8[1],V:V8}),steps:[`Z = √(${z8[0]}² + ${z8[1]}²) = ${fmt(Z8)} Ω`,`cos φ = R ÷ Z = ${fmt(z8[0]/Z8,2)}`,`P = V·I cos φ = ${V8} × ${fmt(I8,2)} × ${fmt(z8[0]/Z8,2)}`],ans:'cos φ = '+fmt(z8[0]/Z8,2)+' · P = '+fmt(V8*I8*z8[0]/Z8,1)+' W'};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v).forEach(n=>n.kind='used');
  const fm=F_RE.exec(q); if(fm){ const v=+fm[1], u=fm[2]; use(v); setP('f',v*(u==='mhz'?1e6:u==='khz'?1000:1)); }
  const lm=L_RE.exec(q); if(lm){ const v=+lm[1], u=lm[2]; use(v); setP('L',v*(u==='mh'?1:/^(µ|μ|u)/.test(u)?0.001:1000)); }
  const cm=C_RE.exec(q); if(cm){ const v=+cm[1], u=cm[2]; use(v); setP('C',v*(u==='pf'?1e-6:u==='nf'?1e-3:1)); }
  const O=x.byKind('ohm'); if(O[0]){ O[0].kind='used'; setP('R',O[0].v*O[0].f); }
  const V=x.byKind('volt'); if(V[0]){ V[0].kind='used'; setP('V',V[0].v*V[0].f); }
  const KW=x.KW||{}, k=x.has(q,KW.pR||[])?1:x.has(q,KW.pL||[])?2:x.has(q,KW.pC||[])?3:x.has(q,KW.lcr3||[])?0:-1; if(k>=0) setP('cir',CIRS[k],tx('p.cir')+' = '+CIRS[k]);
},
tests:[
  ["en","LCR resonance in radio tuning: L = 0.2 mH, C = 300 pF, station at 650 kHz","radio",{"L":0.2,"C":0.0003,"f":650000}],
  ["en","resonant circuit in an induction cooktop, 50 µH coil and 0.8 µF capacitor at 25 kHz","cooktop",{"L":0.05,"C":0.8,"f":25000}],
  ["en","tube light choke: impedance at 50 Hz with 1 H and 150 Ω on 230 V","choke",{"L":1000,"f":50,"R":150,"V":230}],
  ["en","metal detector LC circuit: 1 mH coil, 0.1 µF, resonant frequency","detector",{"L":1,"C":0.1}],
  ["es","resonancia en un circuito LCR de una radio, 650 kHz","radio",{"f":650000}],
  ["es","impedancia del balasto de un tubo fluorescente a 50 Hz","choke",{"f":50}],
  ["hi","रेडियो ट्यूनिंग में L-C-R परिपथ का अनुनाद","radio",{}],
  ["te","మెటల్ డిటెక్టర్‌లో L-C-R వలయ అనునాదం","detector",{}],
  ["ta","குழல் விளக்கின் மூச்சுத்திணறி சுருளின் மின்மறுப்பு, 50 ஹெர்ட்ஸ்","choke",{"f":50}],
  ["kn","ಇಂಡಕ್ಷನ್ ಒಲೆಯಲ್ಲಿ L-C-R ಮಂಡಲದ ಅನುರಣನ","cooktop",{}],
  ["en","room heater element of 50 Ω on 230 V AC at 50 Hz: a pure resistor","heater",{"R":50,"V":230,"f":50,"cir":"R"}],
  ["en","fan regulator choke of 640 mH on 230 V, 50 Hz: wattless current in a pure inductor","regulator",{"L":640,"V":230,"f":50,"cir":"L"}],
  ["en","LC oscillation: 10 mH coil and 1 µF capacitor charged to 5 V, tank circuit","tank",{"L":10,"C":1,"V":5}],
  ["es","estufa eléctrica de 50 Ω a 230 V de CA, 50 Hz: resistencia pura","heater",{"R":50,"V":230,"f":50,"cir":"R"}],
  ["es","regulador del ventilador: inductor puro de 640 mH a 230 V, corriente sin vatios","regulator",{"L":640,"V":230,"cir":"L"}],
  ["es","oscilaciones LC en un circuito tanque: bobina de 10 mH y condensador de 1 µF","tank",{"L":10,"C":1}],
  ["hi","रूम हीटर 50 Ω, 230 V प्रत्यावर्ती धारा, शुद्ध प्रतिरोध","heater",{"R":50,"V":230,"cir":"R"}],
  ["hi","पंखे का रेगुलेटर: शुद्ध प्रेरक 640 mH, 230 V, वाटहीन धारा","regulator",{"L":640,"V":230,"cir":"L"}],
  ["hi","एल-सी दोलन: 10 mH कुंडली और 1 µF संधारित्र, टैंक परिपथ","tank",{"L":10,"C":1}],
  ["te","రూమ్ హీటర్ 50 Ω, 230 V ఏసీ, శుద్ధ నిరోధం","heater",{"R":50,"V":230,"cir":"R"}],
  ["te","ఫ్యాన్ రెగ్యులేటర్: శుద్ధ ప్రేరకం 640 mH, 230 V, వాట్‌రహిత ప్రవాహం","regulator",{"L":640,"V":230,"cir":"L"}],
  ["te","ఎల్-సి డోలనాలు: 10 mH తీగచుట్ట, 1 µF కెపాసిటర్","tank",{"L":10,"C":1}],
  ["ta","அறை சூடாக்கி 50 Ω, 230 V, தூய மின்தடை","heater",{"R":50,"V":230,"cir":"R"}],
  ["ta","மின்விசிறி சீராக்கி: தூய மின்தூண்டி 640 mH, 230 V, திறனற்ற மின்னோட்டம்","regulator",{"L":640,"V":230,"cir":"L"}],
  ["ta","எல்-சி அலைவுகள்: 10 mH சுருள், 1 µF மின்தேக்கி","tank",{"L":10,"C":1}],
  ["kn","ರೂಮ್ ಹೀಟರ್ 50 Ω, 230 V ಎಸಿ, ಶುದ್ಧ ರೋಧ","heater",{"R":50,"V":230,"cir":"R"}],
  ["kn","ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್: ಶುದ್ಧ ಪ್ರೇರಕ 640 mH, 230 V, ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹ","regulator",{"L":640,"V":230,"cir":"L"}],
  ["kn","ಎಲ್-ಸಿ ಆಂದೋಲನಗಳು: 10 mH ಸುರುಳಿ, 1 µF ಧಾರಕ","tank",{"L":10,"C":1}]
],
i18n:{
 en:{
  "p.cir":"circuit: series L–C–R, or only R, L or C","ex.heater":"🔥 Room heater on AC (pure R)","ex.regulator":"🌀 Fan regulator choke (pure L, wattless)","ex.tank":"📡 LC tank circuit oscillating","c.ex.heater":"room heater element","c.ex.regulator":"fan regulator choke","v.pf":"power factor cos φ","v.T":"period T","v.q0":"starting charge q₀ = CV","v.Im":"largest current I₀ = q₀ω₀","v.U":"energy in the circuit ½CV²","tR":"Pure resistor: V and I rise and fall together (φ = 0). I = {I}, and the power P = V·I = {P} W all turns into heat.","tL":"Pure inductor: X_L = 2πfL = {XL} Ω at {f} Hz, so I = {I}. The current lags the voltage by 90° and the average power is zero: energy goes into the coil's field and comes back every cycle.","tC":"Pure capacitor: X_C = 1 ÷ (2πfC) = {XC} Ω at {f} Hz, so I = {I}. The current leads the voltage by 90° and the average power is zero.","t5":"Phasor diagram: V_R is in step with I, V_L is 90° ahead and V_C 90° behind. The supply voltage is their vector sum, so Z = √(R² + (X_L − X_C)²) and tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°).","t6":"Power factor cos φ = {pf}: average power P = V·I cos φ = {P} W. In a pure L or C, φ = ±90° and cos φ = 0: current flows but no average power is used. This is a wattless current.","t1o":"LC oscillations: the charge sloshes between the capacitor and the coil at f₀ = 1 ÷ (2π√(LC)) = {f0} Hz, one cycle every {T} ms, like a mass on a spring.","t2o":"Energy swaps between the capacitor's electric field (U_E = q² ÷ 2C) and the coil's magnetic field (U_B = LI² ÷ 2); the total stays {U} µJ. The current peaks at {Im} when the capacitor is empty.","t3o":"Ask: which part plays the spring and which the mass? (C stores energy like a stretched spring; L resists changes in current like inertia.) Real circuits lose energy in R, so the swing dies away unless it is topped up.","t4.tank":"Radio transmitters and metal detectors keep an LC tank oscillating at its own f₀, topping it up every cycle to make up for the losses.","t4.heater":"A room heater's element is almost pure resistance: on AC its current stays in step with the voltage and all the power becomes heat. Never open mains wiring; only a licensed electrician works on it.","t4.regulator":"Old fan regulators put a choke (inductor) in series: it drops the voltage with a wattless current, so it wastes far less power than a resistor would. Here X_L = {XL} Ω and I = {I}. Only a licensed electrician should open a regulator.","q1o":"On the board: a {C} µF capacitor charged to {V} V is connected across a {L} mH coil. Find the frequency of the LC oscillations and the largest current.","q1R":"On the board: a {R} Ω heater element is connected to {V} V AC at {f} Hz. Find the current and the power.","q1L":"On the board: a {L} mH inductor (with no resistance) is connected to {V} V AC at {f} Hz. Find the current and the average power.","q1C":"On the board: a {C} µF capacitor is connected to {V} V AC at {f} Hz. Find the current and the average power.","s0":"φ = 90°, so cos φ = 0 and the average power is zero (wattless current)","q5":"A pure inductor of {L} H is connected to {V} V, {f} Hz mains. Find the current and the power used.","q6":"A {C} µF capacitor is connected to 230 V, 50 Hz mains. Find its reactance and the current.","q7":"A {C} µF capacitor charged to {V} V is connected across a {L} mH coil. Find the frequency of oscillation and the largest current.","q8":"A coil has resistance {R} Ω and reactance {X} Ω and is connected to {V} V AC. Find the power factor and the average power.",
  "name":"AC Circuits: LCR & Resonance",
  "fsub":"in a series LCR circuit X_L = 2πfL and X_C = 1/(2πfC); the current is largest at the resonant frequency f₀, where X_L = X_C and Z = R",
  "idea":"An inductor resists fast changes and a capacitor resists slow ones, and their effects cancel at one frequency. There the circuit 'rings' like a tuned bell: the current peaks. Radios, induction cooktops and metal detectors all use this.",
  "p.R":"resistance R","p.L":"inductance L","p.C":"capacitance C","p.f":"supply frequency f","p.V":"supply voltage V (rms)",
  "ex.radio":"📻 Tuning a radio","ex.cooktop":"🍳 Induction cooktop coil","ex.choke":"💡 Tube-light choke","ex.detector":"🔍 Metal detector",
  "v.XL":"inductive reactance X_L","v.XC":"capacitive reactance X_C","v.Z":"impedance Z","v.I":"current I (rms)","v.ph":"phase of V ahead of I, φ","v.f0":"resonant frequency f₀","v.Q":"quality factor Q","v.P":"average power, I²R",
  "c.lag":"current lags","c.lead":"current leads","c.step":"in step (resonance)",
  "t1":"At {f} Hz: X_L = {XL} Ω and X_C = {XC} Ω, so Z = {Z} Ω and the current is {I}.",
  "t2":"Resonance comes at f₀ = 1 ÷ (2π√(LC)) = {f0} Hz, where X_L = X_C and Z falls to R = {R} Ω: the current peaks at {Im}.",
  "t3":"Ask: the voltage across L alone is {VL} V and across C {VC} V. How can each be bigger than the {V} V supply? (They are half a cycle out of step and cancel.)",
  "t4.radio":"Turning the tuning knob changes C. Only the station near f₀ = {f0} Hz drives a big current; Q = {Q} sets how sharply nearby stations are shut out.",
  "t4.cooktop":"The coil and capacitor are driven near f₀ = {f0} Hz. The large current in the coil makes a fast-changing magnetic field that heats the metal base of the pan.",
  "t4.choke":"The choke's reactance of {XL} Ω limits the current to {I} without wasting much energy as heat. The capacitor raises the power factor cos φ, now {pf}.",
  "t4.detector":"Metal near the coil changes L, so f₀ (now {f0} Hz) shifts and the current at the fixed frequency changes: the detector beeps.",
  "q1":"On the board: a series circuit has R = {R} Ω, L = {L} mH and C = {C} µF on a {V} V supply at {f} Hz. Find the impedance and the current.",
  "q2":"Find the resonant frequency of a circuit with L = {L} mH and C = {C} µF.",
  "q3":"A series LCR circuit with R = {R} Ω is connected to a {V} V supply at its resonant frequency. Find the current.",
  "s3":"at resonance X_L = X_C, so Z = R and I = V ÷ R",
  "q4":"Find the quality factor of a series circuit with L = {L} H, C = {C} µF and R = {R} Ω.",
  "c.ph":"phasors","c.curve":"current against frequency","c.fax":"frequency (log scale)",
  "c.ex.radio":"radio tuning circuit","c.ex.cooktop":"cooktop coil circuit","c.ex.choke":"tube light with choke","c.ex.detector":"metal detector coil"
 },
 es:{
  "p.cir":"circuito: L–C–R en serie, o solo R, L o C","ex.heater":"🔥 Estufa eléctrica en CA (R pura)","ex.regulator":"🌀 Bobina del regulador de un ventilador (L pura, corriente sin vatios)","ex.tank":"📡 Circuito tanque LC oscilando","c.ex.heater":"resistencia de la estufa","c.ex.regulator":"bobina del regulador","v.pf":"factor de potencia cos φ","v.T":"periodo T","v.q0":"carga inicial q₀ = CV","v.Im":"corriente máxima I₀ = q₀ω₀","v.U":"energía en el circuito ½CV²","tR":"Resistencia pura: V e I suben y bajan a la vez (φ = 0). I = {I}, y la potencia P = V·I = {P} W se convierte toda en calor.","tL":"Inductor puro: X_L = 2πfL = {XL} Ω a {f} Hz, así que I = {I}. La corriente va 90° detrás de la tensión y la potencia media es cero: la energía entra en el campo de la bobina y vuelve en cada ciclo.","tC":"Condensador puro: X_C = 1 ÷ (2πfC) = {XC} Ω a {f} Hz, así que I = {I}. La corriente va 90° por delante de la tensión y la potencia media es cero.","t5":"Diagrama de fasores: V_R va en fase con I, V_L va 90° por delante y V_C 90° por detrás. La tensión de la fuente es su suma vectorial, así que Z = √(R² + (X_L − X_C)²) y tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°).","t6":"Factor de potencia cos φ = {pf}: potencia media P = V·I cos φ = {P} W. En una L o una C puras, φ = ±90° y cos φ = 0: circula corriente pero no se consume potencia media. Es una corriente sin vatios.","t1o":"Oscilaciones LC: la carga va y viene entre el condensador y la bobina a f₀ = 1 ÷ (2π√(LC)) = {f0} Hz, un ciclo cada {T} ms, como una masa en un resorte.","t2o":"La energía pasa del campo eléctrico del condensador (U_E = q² ÷ 2C) al campo magnético de la bobina (U_B = LI² ÷ 2) y vuelve; el total sigue siendo {U} µJ. La corriente es máxima, {Im}, cuando el condensador está vacío.","t3o":"Pregunta: ¿qué parte hace de resorte y cuál de masa? (C guarda energía como un resorte estirado; L se opone a los cambios de corriente como la inercia.) Los circuitos reales pierden energía en R, así que la oscilación se apaga si no se alimenta.","t4.tank":"Los transmisores de radio y los detectores de metales mantienen un tanque LC oscilando a su propia f₀, reponiendo en cada ciclo la energía perdida.","t4.heater":"La resistencia de una estufa es casi pura: en CA su corriente va en fase con la tensión y toda la potencia se vuelve calor. Nunca abras la instalación eléctrica; solo un electricista autorizado trabaja en ella.","t4.regulator":"Los reguladores antiguos de ventilador ponen una bobina en serie: baja la tensión con una corriente sin vatios, así que desperdicia mucha menos potencia que una resistencia. Aquí X_L = {XL} Ω e I = {I}. Solo un electricista autorizado debe abrir un regulador.","q1o":"En la pizarra: un condensador de {C} µF cargado a {V} V se conecta a una bobina de {L} mH. Halla la frecuencia de las oscilaciones LC y la corriente máxima.","q1R":"En la pizarra: una resistencia de estufa de {R} Ω se conecta a {V} V de CA a {f} Hz. Halla la corriente y la potencia.","q1L":"En la pizarra: un inductor de {L} mH (sin resistencia) se conecta a {V} V de CA a {f} Hz. Halla la corriente y la potencia media.","q1C":"En la pizarra: un condensador de {C} µF se conecta a {V} V de CA a {f} Hz. Halla la corriente y la potencia media.","s0":"φ = 90°, así que cos φ = 0 y la potencia media es cero (corriente sin vatios)","q5":"Un inductor puro de {L} H se conecta a la red de {V} V y {f} Hz. Halla la corriente y la potencia consumida.","q6":"Un condensador de {C} µF se conecta a la red de 230 V y 50 Hz. Halla su reactancia y la corriente.","q7":"Un condensador de {C} µF cargado a {V} V se conecta a una bobina de {L} mH. Halla la frecuencia de oscilación y la corriente máxima.","q8":"Una bobina tiene resistencia de {R} Ω y reactancia de {X} Ω y se conecta a {V} V de CA. Halla el factor de potencia y la potencia media.",
  "name":"Circuitos de alterna: LCR y resonancia",
  "fsub":"en un circuito LCR en serie X_L = 2πfL y X_C = 1/(2πfC); la corriente es máxima a la frecuencia de resonancia f₀, donde X_L = X_C y Z = R",
  "idea":"Una bobina se opone a los cambios rápidos y un condensador a los lentos, y sus efectos se anulan a una frecuencia. Allí el circuito 'vibra' como una campana afinada: la corriente es máxima. Radios, placas de inducción y detectores de metales lo usan.",
  "p.R":"resistencia R","p.L":"inductancia L","p.C":"capacidad C","p.f":"frecuencia de la fuente f","p.V":"tensión de la fuente V (eficaz)",
  "ex.radio":"📻 Sintonizar una radio","ex.cooktop":"🍳 Bobina de una placa de inducción","ex.choke":"💡 Balasto de un tubo fluorescente","ex.detector":"🔍 Detector de metales",
  "v.XL":"reactancia inductiva X_L","v.XC":"reactancia capacitiva X_C","v.Z":"impedancia Z","v.I":"corriente I (eficaz)","v.ph":"desfase de V respecto a I, φ","v.f0":"frecuencia de resonancia f₀","v.Q":"factor de calidad Q","v.P":"potencia media, I²R",
  "c.lag":"la corriente se retrasa","c.lead":"la corriente se adelanta","c.step":"en fase (resonancia)",
  "t1":"A {f} Hz: X_L = {XL} Ω y X_C = {XC} Ω, así que Z = {Z} Ω y la corriente es {I}.",
  "t2":"La resonancia llega en f₀ = 1 ÷ (2π√(LC)) = {f0} Hz, donde X_L = X_C y Z baja a R = {R} Ω: la corriente llega a {Im}.",
  "t3":"Pregunta: la tensión en L sola es {VL} V y en C {VC} V. ¿Cómo puede cada una superar los {V} V de la fuente? (Están desfasadas medio ciclo y se anulan.)",
  "t4.radio":"Al girar el dial cambia C. Solo la emisora cercana a f₀ = {f0} Hz produce una corriente grande; Q = {Q} decide cuánto se rechazan las emisoras vecinas.",
  "t4.cooktop":"La bobina y el condensador trabajan cerca de f₀ = {f0} Hz. La gran corriente en la bobina crea un campo magnético que cambia rápido y calienta la base metálica de la sartén.",
  "t4.choke":"La reactancia del balasto, {XL} Ω, limita la corriente a {I} sin perder mucha energía en calor. El condensador sube el factor de potencia cos φ, ahora {pf}.",
  "t4.detector":"Un metal cerca de la bobina cambia L, así que f₀ (ahora {f0} Hz) se desplaza y cambia la corriente a la frecuencia fija: el detector pita.",
  "q1":"En la pizarra: un circuito en serie tiene R = {R} Ω, L = {L} mH y C = {C} µF con una fuente de {V} V a {f} Hz. Halla la impedancia y la corriente.",
  "q2":"Halla la frecuencia de resonancia de un circuito con L = {L} mH y C = {C} µF.",
  "q3":"Un circuito LCR en serie con R = {R} Ω se conecta a una fuente de {V} V a su frecuencia de resonancia. Halla la corriente.",
  "s3":"en resonancia X_L = X_C, así que Z = R e I = V ÷ R",
  "q4":"Halla el factor de calidad de un circuito en serie con L = {L} H, C = {C} µF y R = {R} Ω.",
  "c.ph":"fasores","c.curve":"corriente frente a frecuencia","c.fax":"frecuencia (escala logarítmica)",
  "c.ex.radio":"circuito de sintonía","c.ex.cooktop":"bobina de la placa","c.ex.choke":"tubo con balasto","c.ex.detector":"bobina del detector"
 },
 hi:{
  "p.cir":"परिपथ: श्रेणी एल-सी-आर, या केवल R, L या C","ex.heater":"🔥 प्रत्यावर्ती धारा पर रूम हीटर (शुद्ध R)","ex.regulator":"🌀 पंखे के रेगुलेटर का चोक (शुद्ध L, वाटहीन धारा)","ex.tank":"📡 दोलन करता एल-सी टैंक परिपथ","c.ex.heater":"रूम हीटर का तत्व","c.ex.regulator":"पंखे के रेगुलेटर का चोक","v.pf":"शक्ति गुणांक cos φ","v.T":"आवर्तकाल T","v.q0":"आरंभिक आवेश q₀ = CV","v.Im":"अधिकतम धारा I₀ = q₀ω₀","v.U":"परिपथ में ऊर्जा ½CV²","tR":"शुद्ध प्रतिरोध: V और I साथ-साथ बढ़ते-घटते हैं (φ = 0)। I = {I}, और शक्ति P = V·I = {P} W पूरी ऊष्मा में बदलती है।","tL":"शुद्ध प्रेरक: {f} Hz पर X_L = 2πfL = {XL} Ω, इसलिए I = {I}। धारा वोल्टता से 90° पीछे रहती है और औसत शक्ति शून्य: ऊर्जा कुंडली के क्षेत्र में जाती है और हर चक्र में लौट आती है।","tC":"शुद्ध संधारित्र: {f} Hz पर X_C = 1 ÷ (2πfC) = {XC} Ω, इसलिए I = {I}। धारा वोल्टता से 90° आगे रहती है और औसत शक्ति शून्य।","t5":"फेज़र आरेख: V_R धारा I के साथ कला में है, V_L 90° आगे और V_C 90° पीछे। स्रोत की वोल्टता इनका सदिश योग है, इसलिए Z = √(R² + (X_L − X_C)²) और tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°)।","t6":"शक्ति गुणांक cos φ = {pf}: औसत शक्ति P = V·I cos φ = {P} W। शुद्ध L या C में φ = ±90° और cos φ = 0: धारा बहती है पर औसत शक्ति खर्च नहीं होती। यह वाटहीन धारा है।","t1o":"एल-सी दोलन: आवेश संधारित्र और कुंडली के बीच f₀ = 1 ÷ (2π√(LC)) = {f0} Hz पर आता-जाता है, हर {T} ms में एक चक्र, स्प्रिंग पर लटके द्रव्यमान की तरह।","t2o":"ऊर्जा संधारित्र के विद्युत क्षेत्र (U_E = q² ÷ 2C) और कुंडली के चुंबकीय क्षेत्र (U_B = LI² ÷ 2) के बीच अदला-बदली करती है; कुल {U} µJ ही रहती है। संधारित्र खाली होने पर धारा अधिकतम, {Im}, होती है।","t3o":"पूछिए: कौन-सा भाग स्प्रिंग जैसा है और कौन-सा द्रव्यमान जैसा? (C खिंची स्प्रिंग की तरह ऊर्जा रखता है; L जड़त्व की तरह धारा के बदलाव का विरोध करता है।) असली परिपथ R में ऊर्जा खोते हैं, इसलिए ऊर्जा न दी जाए तो दोलन थम जाता है।","t4.tank":"रेडियो प्रेषित्र और धातु संसूचक एल-सी टैंक को उसकी अपनी f₀ पर दोलन कराते रहते हैं और हर चक्र में हानि की भरपाई करते हैं।","t4.heater":"रूम हीटर का तत्व लगभग शुद्ध प्रतिरोध है: प्रत्यावर्ती धारा पर उसकी धारा वोल्टता के साथ कला में रहती है और पूरी शक्ति ऊष्मा बनती है। मेन वायरिंग कभी न खोलें; उस पर केवल लाइसेंसधारी बिजली मिस्त्री काम करें।","t4.regulator":"पुराने पंखा रेगुलेटर श्रेणी में चोक (प्रेरक) लगाते हैं: वह वाटहीन धारा से वोल्टता घटाता है, इसलिए प्रतिरोध से बहुत कम शक्ति बर्बाद होती है। यहाँ X_L = {XL} Ω और I = {I}। रेगुलेटर केवल लाइसेंसधारी बिजली मिस्त्री खोलें।","q1o":"बोर्ड पर: {V} V तक आवेशित {C} µF का संधारित्र {L} mH की कुंडली से जोड़ा जाता है। एल-सी दोलनों की आवृत्ति और अधिकतम धारा ज्ञात करें।","q1R":"बोर्ड पर: {R} Ω का हीटर तत्व {f} Hz पर {V} V प्रत्यावर्ती धारा से जोड़ा गया है। धारा और शक्ति ज्ञात करें।","q1L":"बोर्ड पर: {L} mH का प्रेरक (बिना प्रतिरोध) {f} Hz पर {V} V प्रत्यावर्ती धारा से जोड़ा गया है। धारा और औसत शक्ति ज्ञात करें।","q1C":"बोर्ड पर: {C} µF का संधारित्र {f} Hz पर {V} V प्रत्यावर्ती धारा से जोड़ा गया है। धारा और औसत शक्ति ज्ञात करें।","s0":"φ = 90°, इसलिए cos φ = 0 और औसत शक्ति शून्य (वाटहीन धारा)","q5":"{L} H का शुद्ध प्रेरक {V} V, {f} Hz की मेन आपूर्ति से जोड़ा गया है। धारा और खर्च हुई शक्ति ज्ञात करें।","q6":"{C} µF का संधारित्र 230 V, 50 Hz की मेन आपूर्ति से जोड़ा गया है। उसका प्रतिघात और धारा ज्ञात करें।","q7":"{V} V तक आवेशित {C} µF का संधारित्र {L} mH की कुंडली के सिरों से जोड़ा जाता है। दोलन की आवृत्ति और अधिकतम धारा ज्ञात करें।","q8":"एक कुंडली का प्रतिरोध {R} Ω और प्रतिघात {X} Ω है और वह {V} V प्रत्यावर्ती धारा से जुड़ी है। शक्ति गुणांक और औसत शक्ति ज्ञात करें।",
  "name":"प्रत्यावर्ती धारा परिपथ: L-C-R और अनुनाद",
  "fsub":"श्रेणी L-C-R परिपथ में X_L = 2πfL और X_C = 1/(2πfC); अनुनादी आवृत्ति f₀ पर धारा अधिकतम होती है, जहाँ X_L = X_C और Z = R",
  "idea":"प्रेरक तेज़ परिवर्तनों का विरोध करता है और संधारित्र धीमे परिवर्तनों का, और एक आवृत्ति पर दोनों के प्रभाव कट जाते हैं। वहाँ परिपथ स्वर मिलाई घंटी की तरह 'गूँजता' है: धारा शिखर पर होती है। रेडियो, इंडक्शन चूल्हे और धातु संसूचक यही उपयोग करते हैं।",
  "p.R":"प्रतिरोध R","p.L":"प्रेरकत्व L","p.C":"धारिता C","p.f":"स्रोत की आवृत्ति f","p.V":"स्रोत वोल्टता V (वर्ग माध्य मूल)",
  "ex.radio":"📻 रेडियो का समस्वरण","ex.cooktop":"🍳 इंडक्शन चूल्हे की कुंडली","ex.choke":"💡 ट्यूबलाइट का चोक","ex.detector":"🔍 धातु संसूचक",
  "v.XL":"प्रेरकीय प्रतिघात X_L","v.XC":"धारितीय प्रतिघात X_C","v.Z":"प्रतिबाधा Z","v.I":"धारा I (वर्ग माध्य मूल)","v.ph":"I से V का कलांतर φ","v.f0":"अनुनादी आवृत्ति f₀","v.Q":"गुणता गुणांक Q","v.P":"औसत शक्ति, I²R",
  "c.lag":"धारा पीछे","c.lead":"धारा आगे","c.step":"समान कला (अनुनाद)",
  "t1":"{f} Hz पर: X_L = {XL} Ω और X_C = {XC} Ω, इसलिए Z = {Z} Ω और धारा {I} है।",
  "t2":"अनुनाद f₀ = 1 ÷ (2π√(LC)) = {f0} Hz पर होता है, जहाँ X_L = X_C और Z घटकर R = {R} Ω हो जाता है: धारा {Im} तक पहुँचती है।",
  "t3":"पूछिए: अकेले L के सिरों पर वोल्टता {VL} V और C के सिरों पर {VC} V है। हर एक {V} V के स्रोत से अधिक कैसे हो सकती है? (वे आधे चक्र के अंतर पर हैं और एक-दूसरे को काटती हैं।)",
  "t4.radio":"समस्वरण घुंडी घुमाने से C बदलता है। केवल f₀ = {f0} Hz के पास वाला स्टेशन बड़ी धारा देता है; Q = {Q} तय करता है कि पास के स्टेशन कितनी तीक्ष्णता से हटते हैं।",
  "t4.cooktop":"कुंडली और संधारित्र f₀ = {f0} Hz के पास चलाए जाते हैं। कुंडली की बड़ी धारा तेज़ी से बदलता चुंबकीय क्षेत्र बनाती है जो बर्तन के धातु तले को गरम करता है।",
  "t4.choke":"चोक का {XL} Ω प्रतिघात धारा को {I} तक सीमित करता है, बिना अधिक ऊर्जा ऊष्मा में गँवाए। संधारित्र शक्ति गुणांक cos φ बढ़ाता है, अभी {pf}।",
  "t4.detector":"कुंडली के पास धातु आने पर L बदलता है, इसलिए f₀ (अभी {f0} Hz) खिसकती है और स्थिर आवृत्ति पर धारा बदल जाती है: संसूचक बीप करता है।",
  "q1":"बोर्ड पर: एक श्रेणी परिपथ में R = {R} Ω, L = {L} mH और C = {C} µF है, स्रोत {V} V, {f} Hz। प्रतिबाधा और धारा ज्ञात करें।",
  "q2":"L = {L} mH और C = {C} µF वाले परिपथ की अनुनादी आवृत्ति ज्ञात करें।",
  "q3":"R = {R} Ω वाला श्रेणी L-C-R परिपथ अपनी अनुनादी आवृत्ति पर {V} V के स्रोत से जुड़ा है। धारा ज्ञात करें।",
  "s3":"अनुनाद पर X_L = X_C, इसलिए Z = R और I = V ÷ R",
  "q4":"L = {L} H, C = {C} µF और R = {R} Ω वाले श्रेणी परिपथ का गुणता गुणांक ज्ञात करें।",
  "c.ph":"कलासदिश","c.curve":"आवृत्ति के साथ धारा","c.fax":"आवृत्ति (लघुगणकीय पैमाना)",
  "c.ex.radio":"रेडियो समस्वरण परिपथ","c.ex.cooktop":"चूल्हे की कुंडली","c.ex.choke":"चोक वाली ट्यूबलाइट","c.ex.detector":"संसूचक की कुंडली"
 },
 te:{
  "p.cir":"వలయం: శ్రేణి ఎల్-సి-ఆర్, లేదా R, L, C లో ఒక్కటే","ex.heater":"🔥 ఏసీపై రూమ్ హీటర్ (శుద్ధ R)","ex.regulator":"🌀 ఫ్యాన్ రెగ్యులేటర్ చోక్ (శుద్ధ L, వాట్‌రహిత ప్రవాహం)","ex.tank":"📡 డోలనం చేసే ఎల్-సి ట్యాంక్ వలయం","c.ex.heater":"రూమ్ హీటర్ మూలకం","c.ex.regulator":"ఫ్యాన్ రెగ్యులేటర్ చోక్","v.pf":"సామర్థ్య కారకం cos φ","v.T":"ఆవర్తన కాలం T","v.q0":"మొదటి ఆవేశం q₀ = CV","v.Im":"గరిష్ఠ ప్రవాహం I₀ = q₀ω₀","v.U":"వలయంలో శక్తి ½CV²","tR":"శుద్ధ నిరోధం: V, I కలిసి పెరుగుతూ తగ్గుతాయి (φ = 0). I = {I}, సామర్థ్యం P = V·I = {P} W మొత్తం వేడిగా మారుతుంది.","tL":"శుద్ధ ప్రేరకం: {f} Hz వద్ద X_L = 2πfL = {XL} Ω, కాబట్టి I = {I}. ప్రవాహం వోల్టేజి కంటే 90° వెనకబడుతుంది, సగటు సామర్థ్యం సున్నా: శక్తి తీగచుట్ట క్షేత్రంలోకి వెళ్లి ప్రతి చక్రంలో తిరిగి వస్తుంది.","tC":"శుద్ధ కెపాసిటర్: {f} Hz వద్ద X_C = 1 ÷ (2πfC) = {XC} Ω, కాబట్టి I = {I}. ప్రవాహం వోల్టేజి కంటే 90° ముందుంటుంది, సగటు సామర్థ్యం సున్నా.","t5":"ఫేజర్ పటం: V_R ప్రవాహం I తో ఒకే దశలో, V_L 90° ముందు, V_C 90° వెనక. జనక వోల్టేజి వాటి సదిశ మొత్తం, కాబట్టి Z = √(R² + (X_L − X_C)²), tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°).","t6":"సామర్థ్య కారకం cos φ = {pf}: సగటు సామర్థ్యం P = V·I cos φ = {P} W. శుద్ధ L లేదా C లో φ = ±90°, cos φ = 0: ప్రవాహం ఉన్నా సగటు సామర్థ్యం వినియోగం కాదు. ఇదే వాట్‌రహిత ప్రవాహం.","t1o":"ఎల్-సి డోలనాలు: ఆవేశం కెపాసిటర్, తీగచుట్ట మధ్య f₀ = 1 ÷ (2π√(LC)) = {f0} Hz తో అటూ ఇటూ కదులుతుంది, ప్రతి {T} ms కు ఒక చక్రం, స్ప్రింగ్‌కు వేలాడే ద్రవ్యరాశి లాగా.","t2o":"శక్తి కెపాసిటర్ విద్యుత్ క్షేత్రం (U_E = q² ÷ 2C), తీగచుట్ట అయస్కాంత క్షేత్రం (U_B = LI² ÷ 2) మధ్య మారుతూ ఉంటుంది; మొత్తం {U} µJ గానే ఉంటుంది. కెపాసిటర్ ఖాళీ అయినప్పుడు ప్రవాహం గరిష్ఠం, {Im}.","t3o":"అడగండి: ఏ భాగం స్ప్రింగ్ పాత్ర, ఏది ద్రవ్యరాశి పాత్ర? (C సాగిన స్ప్రింగ్‌లా శక్తిని దాచుకుంటుంది; L జడత్వంలా ప్రవాహ మార్పును ఎదిరిస్తుంది.) నిజమైన వలయాలు R లో శక్తిని కోల్పోతాయి, కాబట్టి శక్తి ఇవ్వకపోతే డోలనం ఆగిపోతుంది.","t4.tank":"రేడియో ప్రసారిణులు, లోహ శోధకాలు ఎల్-సి ట్యాంక్‌ను దాని సొంత f₀ వద్ద డోలనం చేయిస్తూ, ప్రతి చక్రంలో నష్టాన్ని భర్తీ చేస్తాయి.","t4.heater":"రూమ్ హీటర్ మూలకం దాదాపు శుద్ధ నిరోధం: ఏసీపై దాని ప్రవాహం వోల్టేజితో ఒకే దశలో ఉండి, మొత్తం సామర్థ్యం వేడిగా మారుతుంది. మెయిన్స్ వైరింగ్‌ను ఎప్పుడూ తెరవకండి; దానిపై లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే పని చేయాలి.","t4.regulator":"పాత ఫ్యాన్ రెగ్యులేటర్లు శ్రేణిలో చోక్ (ప్రేరకం) పెడతాయి: అది వాట్‌రహిత ప్రవాహంతో వోల్టేజిని తగ్గిస్తుంది, కాబట్టి నిరోధం కంటే చాలా తక్కువ సామర్థ్యం వృథా అవుతుంది. ఇక్కడ X_L = {XL} Ω, I = {I}. రెగ్యులేటర్‌ను లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే తెరవాలి.","q1o":"బోర్డుపై: {V} V కి ఆవేశపరిచిన {C} µF కెపాసిటర్‌ను {L} mH తీగచుట్టకు కలిపారు. ఎల్-సి డోలనాల పౌనఃపున్యం, గరిష్ఠ ప్రవాహం కనుగొనండి.","q1R":"బోర్డుపై: {R} Ω హీటర్ మూలకాన్ని {f} Hz వద్ద {V} V ఏసీకి కలిపారు. ప్రవాహం, సామర్థ్యం కనుగొనండి.","q1L":"బోర్డుపై: {L} mH ప్రేరకం (నిరోధం లేదు) {f} Hz వద్ద {V} V ఏసీకి కలిపారు. ప్రవాహం, సగటు సామర్థ్యం కనుగొనండి.","q1C":"బోర్డుపై: {C} µF కెపాసిటర్‌ను {f} Hz వద్ద {V} V ఏసీకి కలిపారు. ప్రవాహం, సగటు సామర్థ్యం కనుగొనండి.","s0":"φ = 90°, కాబట్టి cos φ = 0, సగటు సామర్థ్యం సున్నా (వాట్‌రహిత ప్రవాహం)","q5":"{L} H శుద్ధ ప్రేరకాన్ని {V} V, {f} Hz మెయిన్స్‌కు కలిపారు. ప్రవాహం, వినియోగమైన సామర్థ్యం కనుగొనండి.","q6":"{C} µF కెపాసిటర్‌ను 230 V, 50 Hz మెయిన్స్‌కు కలిపారు. దాని ప్రతిరోధం, ప్రవాహం కనుగొనండి.","q7":"{V} V కి ఆవేశపరిచిన {C} µF కెపాసిటర్‌ను {L} mH తీగచుట్ట కొనలకు కలిపారు. డోలన పౌనఃపున్యం, గరిష్ఠ ప్రవాహం కనుగొనండి.","q8":"ఒక తీగచుట్టకు నిరోధం {R} Ω, ప్రతిరోధం {X} Ω, అది {V} V ఏసీకి కలిపి ఉంది. సామర్థ్య కారకం, సగటు సామర్థ్యం కనుగొనండి.",
  "name":"ఏకాంతర విద్యుత్ వలయాలు: L-C-R, అనునాదం",
  "fsub":"శ్రేణి L-C-R వలయంలో X_L = 2πfL, X_C = 1/(2πfC); అనునాద పౌనఃపున్యం f₀ వద్ద ప్రవాహం గరిష్ఠం, అక్కడ X_L = X_C, Z = R",
  "idea":"ప్రేరకం వేగవంతమైన మార్పులను, కెపాసిటర్ నెమ్మదైన మార్పులను వ్యతిరేకిస్తాయి; ఒక పౌనఃపున్యం వద్ద వాటి ప్రభావాలు రద్దవుతాయి. అక్కడ వలయం శ్రుతి చేసిన గంటలా 'మోగుతుంది': ప్రవాహం శిఖరానికి చేరుతుంది. రేడియోలు, ఇండక్షన్ పొయ్యిలు, లోహ శోధకాలు దీన్నే వాడతాయి.",
  "p.R":"నిరోధం R","p.L":"ప్రేరకత్వం L","p.C":"కెపాసిటెన్స్ C","p.f":"జనక పౌనఃపున్యం f","p.V":"జనక వోల్టేజి V (వర్గ మధ్యమ మూల)",
  "ex.radio":"📻 రేడియో శ్రుతి చేయడం","ex.cooktop":"🍳 ఇండక్షన్ పొయ్యి తీగచుట్ట","ex.choke":"💡 ట్యూబ్‌లైట్ చోక్","ex.detector":"🔍 లోహ శోధకం",
  "v.XL":"ప్రేరక ప్రతిఘాతం X_L","v.XC":"కెపాసిటివ్ ప్రతిఘాతం X_C","v.Z":"ప్రతిబాధకం Z","v.I":"ప్రవాహం I (వర్గ మధ్యమ మూల)","v.ph":"I కంటే V ముందున్న దశ φ","v.f0":"అనునాద పౌనఃపున్యం f₀","v.Q":"నాణ్యతా కారకం Q","v.P":"సగటు సామర్థ్యం, I²R",
  "c.lag":"ప్రవాహం వెనుక","c.lead":"ప్రవాహం ముందు","c.step":"ఒకే దశ (అనునాదం)",
  "t1":"{f} Hz వద్ద: X_L = {XL} Ω, X_C = {XC} Ω, కాబట్టి Z = {Z} Ω, ప్రవాహం {I}.",
  "t2":"అనునాదం f₀ = 1 ÷ (2π√(LC)) = {f0} Hz వద్ద, అక్కడ X_L = X_C, Z తగ్గి R = {R} Ω అవుతుంది: ప్రవాహం {Im} కు చేరుతుంది.",
  "t3":"అడగండి: L ఒక్కదాని మీద వోల్టేజి {VL} V, C మీద {VC} V. ఒక్కొక్కటి {V} V జనకం కంటే ఎలా ఎక్కువ? (అవి సగం చక్రం తేడాతో ఉండి ఒకదాన్నొకటి రద్దు చేసుకుంటాయి.)",
  "t4.radio":"శ్రుతి గుండీని తిప్పితే C మారుతుంది. f₀ = {f0} Hz దగ్గరి కేంద్రం మాత్రమే పెద్ద ప్రవాహం ఇస్తుంది; Q = {Q} పక్క కేంద్రాలను ఎంత పదునుగా తొలగిస్తుందో నిర్ణయిస్తుంది.",
  "t4.cooktop":"తీగచుట్ట, కెపాసిటర్ f₀ = {f0} Hz దగ్గర నడుస్తాయి. తీగచుట్టలోని పెద్ద ప్రవాహం వేగంగా మారే అయస్కాంత క్షేత్రాన్ని సృష్టించి పాత్ర లోహ అడుగును వేడి చేస్తుంది.",
  "t4.choke":"చోక్ {XL} Ω ప్రతిఘాతం ఎక్కువ శక్తిని ఉష్ణంగా వృథా చేయకుండా ప్రవాహాన్ని {I} కు పరిమితం చేస్తుంది. కెపాసిటర్ సామర్థ్య కారకం cos φ ను పెంచుతుంది, ఇప్పుడు {pf}.",
  "t4.detector":"తీగచుట్ట దగ్గర లోహం వస్తే L మారుతుంది, కాబట్టి f₀ (ఇప్పుడు {f0} Hz) జరుగుతుంది, స్థిర పౌనఃపున్యం వద్ద ప్రవాహం మారుతుంది: శోధకం బీప్ చేస్తుంది.",
  "q1":"బోర్డుపై: ఒక శ్రేణి వలయంలో R = {R} Ω, L = {L} mH, C = {C} µF, జనకం {V} V, {f} Hz. ప్రతిబాధకం, ప్రవాహం కనుగొనండి.",
  "q2":"L = {L} mH, C = {C} µF గల వలయ అనునాద పౌనఃపున్యం కనుగొనండి.",
  "q3":"R = {R} Ω గల శ్రేణి L-C-R వలయం దాని అనునాద పౌనఃపున్యం వద్ద {V} V జనకానికి కలపబడింది. ప్రవాహం కనుగొనండి.",
  "s3":"అనునాదంలో X_L = X_C, కాబట్టి Z = R, I = V ÷ R",
  "q4":"L = {L} H, C = {C} µF, R = {R} Ω గల శ్రేణి వలయ నాణ్యతా కారకం కనుగొనండి.",
  "c.ph":"దశ సదిశలు","c.curve":"పౌనఃపున్యంతో ప్రవాహం","c.fax":"పౌనఃపున్యం (సంవర్గమాన స్కేలు)",
  "c.ex.radio":"రేడియో శ్రుతి వలయం","c.ex.cooktop":"పొయ్యి తీగచుట్ట","c.ex.choke":"చోక్‌తో ట్యూబ్‌లైట్","c.ex.detector":"శోధకం తీగచుట్ట"
 },
 ta:{
  "p.cir":"சுற்று: தொடர் எல்-சி-ஆர், அல்லது R, L, C இல் ஒன்று மட்டும்","ex.heater":"🔥 மாறுதிசை மின்னோட்டத்தில் அறை சூடாக்கி (தூய R)","ex.regulator":"🌀 மின்விசிறி சீராக்கியின் மூச்சுத்திணறிச் சுருள் (தூய L, திறனற்ற மின்னோட்டம்)","ex.tank":"📡 அலைவுறும் எல்-சி தொட்டிச் சுற்று","c.ex.heater":"அறை சூடாக்கியின் இழை","c.ex.regulator":"சீராக்கியின் சுருள்","v.pf":"திறன் காரணி cos φ","v.T":"அலைவு நேரம் T","v.q0":"தொடக்க மின்னூட்டம் q₀ = CV","v.Im":"பெரும மின்னோட்டம் I₀ = q₀ω₀","v.U":"சுற்றில் ஆற்றல் ½CV²","tR":"தூய மின்தடை: V உம் I உம் ஒன்றாக ஏறி இறங்குகின்றன (φ = 0). I = {I}, திறன் P = V·I = {P} W முழுதும் வெப்பமாகிறது.","tL":"தூய மின்தூண்டி: {f} Hz இல் X_L = 2πfL = {XL} Ω, எனவே I = {I}. மின்னோட்டம் மின்னழுத்தத்தை விட 90° பின்தங்குகிறது, சராசரித் திறன் சுழி: ஆற்றல் சுருளின் புலத்துக்குள் சென்று ஒவ்வொரு சுற்றிலும் திரும்புகிறது.","tC":"தூய மின்தேக்கி: {f} Hz இல் X_C = 1 ÷ (2πfC) = {XC} Ω, எனவே I = {I}. மின்னோட்டம் மின்னழுத்தத்தை விட 90° முந்துகிறது, சராசரித் திறன் சுழி.","t5":"கட்ட வெக்டர் படம்: V_R மின்னோட்டம் I உடன் ஒரே கட்டத்தில், V_L 90° முன்னால், V_C 90° பின்னால். மூல மின்னழுத்தம் அவற்றின் வெக்டர் கூடுதல், எனவே Z = √(R² + (X_L − X_C)²), tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°).","t6":"திறன் காரணி cos φ = {pf}: சராசரித் திறன் P = V·I cos φ = {P} W. தூய L அல்லது C இல் φ = ±90°, cos φ = 0: மின்னோட்டம் பாய்ந்தாலும் சராசரித் திறன் செலவாவதில்லை. இதுவே திறனற்ற மின்னோட்டம்.","t1o":"எல்-சி அலைவுகள்: மின்னூட்டம் மின்தேக்கிக்கும் சுருளுக்கும் இடையே f₀ = 1 ÷ (2π√(LC)) = {f0} Hz இல் முன்னும் பின்னும் செல்கிறது, ஒவ்வொரு {T} ms க்கும் ஒரு சுற்று, சுருள்வில்லில் தொங்கும் நிறை போல.","t2o":"ஆற்றல் மின்தேக்கியின் மின்புலத்துக்கும் (U_E = q² ÷ 2C) சுருளின் காந்தப்புலத்துக்கும் (U_B = LI² ÷ 2) இடையே மாறுகிறது; மொத்தம் {U} µJ ஆகவே இருக்கும். மின்தேக்கி காலியாகும்போது மின்னோட்டம் பெருமம், {Im}.","t3o":"கேளுங்கள்: எந்தப் பகுதி சுருள்வில்லாகவும் எது நிறையாகவும் செயல்படுகிறது? (C நீட்டிய சுருள்வில் போல ஆற்றலைச் சேமிக்கிறது; L நிலைமம் போல மின்னோட்ட மாற்றத்தை எதிர்க்கிறது.) உண்மைச் சுற்றுகள் R இல் ஆற்றலை இழப்பதால், ஆற்றல் சேர்க்காவிட்டால் அலைவு நின்றுவிடும்.","t4.tank":"வானொலி அலைபரப்பிகளும் உலோகக் கண்டறிவிகளும் எல்-சி தொட்டியை அதன் சொந்த f₀ இல் அலைவுற வைத்து, ஒவ்வொரு சுற்றிலும் இழப்பை ஈடுசெய்கின்றன.","t4.heater":"அறை சூடாக்கியின் இழை ஏறத்தாழ தூய மின்தடை: மாறுதிசை மின்னோட்டத்தில் அதன் மின்னோட்டம் மின்னழுத்தத்துடன் ஒரே கட்டத்தில் இருந்து முழுத் திறனும் வெப்பமாகிறது. வீட்டு மின்வடத்தை ஒருபோதும் திறக்காதீர்கள்; உரிமம் பெற்ற மின்பணியாளர் மட்டுமே அதில் வேலை செய்ய வேண்டும்.","t4.regulator":"பழைய மின்விசிறி சீராக்கிகள் தொடரில் ஒரு சுருளை (மின்தூண்டி) வைக்கின்றன: அது திறனற்ற மின்னோட்டத்தால் மின்னழுத்தத்தைக் குறைப்பதால், மின்தடையை விட மிகக் குறைந்த திறனே வீணாகிறது. இங்கு X_L = {XL} Ω, I = {I}. சீராக்கியை உரிமம் பெற்ற மின்பணியாளர் மட்டுமே திறக்க வேண்டும்.","q1o":"பலகையில்: {V} V க்கு மின்னேற்றப்பட்ட {C} µF மின்தேக்கி {L} mH சுருளுடன் இணைக்கப்படுகிறது. எல்-சி அலைவுகளின் அதிர்வெண்ணையும் பெரும மின்னோட்டத்தையும் காண்க.","q1R":"பலகையில்: {R} Ω சூடாக்கி இழை {f} Hz இல் {V} V மாறுதிசை மின்னோட்டத்துடன் இணைக்கப்பட்டுள்ளது. மின்னோட்டத்தையும் திறனையும் காண்க.","q1L":"பலகையில்: {L} mH மின்தூண்டி (மின்தடை இல்லை) {f} Hz இல் {V} V மாறுதிசை மின்னோட்டத்துடன் இணைக்கப்பட்டுள்ளது. மின்னோட்டத்தையும் சராசரித் திறனையும் காண்க.","q1C":"பலகையில்: {C} µF மின்தேக்கி {f} Hz இல் {V} V மாறுதிசை மின்னோட்டத்துடன் இணைக்கப்பட்டுள்ளது. மின்னோட்டத்தையும் சராசரித் திறனையும் காண்க.","s0":"φ = 90°, எனவே cos φ = 0, சராசரித் திறன் சுழி (திறனற்ற மின்னோட்டம்)","q5":"{L} H தூய மின்தூண்டி {V} V, {f} Hz மின்வழங்கலுடன் இணைக்கப்பட்டுள்ளது. மின்னோட்டத்தையும் செலவான திறனையும் காண்க.","q6":"{C} µF மின்தேக்கி 230 V, 50 Hz மின்வழங்கலுடன் இணைக்கப்பட்டுள்ளது. அதன் மின்மறுப்பையும் மின்னோட்டத்தையும் காண்க.","q7":"{V} V க்கு மின்னேற்றப்பட்ட {C} µF மின்தேக்கி {L} mH சுருளின் குறுக்கே இணைக்கப்படுகிறது. அலைவு அதிர்வெண்ணையும் பெரும மின்னோட்டத்தையும் காண்க.","q8":"ஒரு சுருளின் மின்தடை {R} Ω, மின்மறுப்பு {X} Ω; அது {V} V மாறுதிசை மின்னோட்டத்துடன் இணைக்கப்பட்டுள்ளது. திறன் காரணியையும் சராசரித் திறனையும் காண்க.",
  "name":"மாறுதிசை மின்சுற்றுகள்: L-C-R, ஒத்ததிர்வு",
  "fsub":"தொடர் L-C-R சுற்றில் X_L = 2πfL, X_C = 1/(2πfC); ஒத்ததிர்வு அதிர்வெண் f₀ இல் மின்னோட்டம் பெருமம், அங்கு X_L = X_C, Z = R",
  "idea":"மின்தூண்டி வேகமான மாற்றங்களையும் மின்தேக்கி மெதுவான மாற்றங்களையும் எதிர்க்கின்றன; ஓர் அதிர்வெண்ணில் இவற்றின் விளைவுகள் ஒன்றையொன்று நீக்குகின்றன. அங்கு சுற்று சுருதி சேர்த்த மணியைப் போல 'ஒலிக்கிறது': மின்னோட்டம் உச்சத்தை அடைகிறது. வானொலி, தூண்டல் அடுப்பு, உலோகக் கண்டுபிடிப்பான் இதையே பயன்படுத்துகின்றன.",
  "p.R":"மின்தடை R","p.L":"மின்தூண்டல் எண் L","p.C":"மின்தேக்குத்திறன் C","p.f":"மூல அதிர்வெண் f","p.V":"மூல மின்னழுத்தம் V (இருமடி மூலச் சராசரி)",
  "ex.radio":"📻 வானொலியைச் சுருதி சேர்த்தல்","ex.cooktop":"🍳 தூண்டல் அடுப்புச் சுருள்","ex.choke":"💡 குழல் விளக்கின் மூச்சுத்திணறி சுருள்","ex.detector":"🔍 உலோகக் கண்டுபிடிப்பான்",
  "v.XL":"மின்தூண்டு மின்மறுப்பு X_L","v.XC":"மின்தேக்கு மின்மறுப்பு X_C","v.Z":"மின்மறுப்பு Z","v.I":"மின்னோட்டம் I (இருமடி மூலச் சராசரி)","v.ph":"I ஐ விட V முந்தும் கட்டம் φ","v.f0":"ஒத்ததிர்வு அதிர்வெண் f₀","v.Q":"தரக் காரணி Q","v.P":"சராசரித் திறன், I²R",
  "c.lag":"மின்னோட்டம் பிந்துகிறது","c.lead":"மின்னோட்டம் முந்துகிறது","c.step":"ஒரே கட்டம் (ஒத்ததிர்வு)",
  "t1":"{f} Hz இல்: X_L = {XL} Ω, X_C = {XC} Ω, எனவே Z = {Z} Ω, மின்னோட்டம் {I}.",
  "t2":"ஒத்ததிர்வு f₀ = 1 ÷ (2π√(LC)) = {f0} Hz இல் நிகழ்கிறது; அங்கு X_L = X_C, Z குறைந்து R = {R} Ω ஆகிறது: மின்னோட்டம் {Im} ஐ அடைகிறது.",
  "t3":"கேளுங்கள்: L இன் குறுக்கே மட்டும் மின்னழுத்தம் {VL} V, C இன் குறுக்கே {VC} V. ஒவ்வொன்றும் {V} V மூலத்தை விட எப்படி அதிகமாகும்? (அவை அரைச் சுழற்சி வேறுபாட்டில் இருந்து ஒன்றையொன்று நீக்குகின்றன.)",
  "t4.radio":"சுருதிக் குமிழைத் திருப்பினால் C மாறுகிறது. f₀ = {f0} Hz அருகிலுள்ள நிலையம் மட்டுமே பெரிய மின்னோட்டம் தருகிறது; Q = {Q} அருகிலுள்ள நிலையங்கள் எவ்வளவு கூர்மையாக நீக்கப்படும் என்பதைத் தீர்மானிக்கிறது.",
  "t4.cooktop":"சுருளும் மின்தேக்கியும் f₀ = {f0} Hz அருகில் இயக்கப்படுகின்றன. சுருளின் பெரிய மின்னோட்டம் வேகமாக மாறும் காந்தப்புலத்தை உருவாக்கி பாத்திரத்தின் உலோக அடிப்பகுதியைச் சூடாக்குகிறது.",
  "t4.choke":"மூச்சுத்திணறி சுருளின் {XL} Ω மின்மறுப்பு அதிக ஆற்றலை வெப்பமாக வீணாக்காமல் மின்னோட்டத்தை {I} ஆகக் கட்டுப்படுத்துகிறது. மின்தேக்கி திறன் காரணி cos φ ஐ உயர்த்துகிறது, இப்போது {pf}.",
  "t4.detector":"சுருளின் அருகே உலோகம் வந்தால் L மாறுகிறது; எனவே f₀ (இப்போது {f0} Hz) நகர்ந்து, நிலையான அதிர்வெண்ணில் மின்னோட்டம் மாறுகிறது: கண்டுபிடிப்பான் ஒலிக்கிறது.",
  "q1":"பலகையில்: ஒரு தொடர் சுற்றில் R = {R} Ω, L = {L} mH, C = {C} µF, மூலம் {V} V, {f} Hz. மின்மறுப்பையும் மின்னோட்டத்தையும் காண்க.",
  "q2":"L = {L} mH, C = {C} µF உள்ள சுற்றின் ஒத்ததிர்வு அதிர்வெண்ணைக் காண்க.",
  "q3":"R = {R} Ω உள்ள தொடர் L-C-R சுற்று அதன் ஒத்ததிர்வு அதிர்வெண்ணில் {V} V மூலத்துடன் இணைக்கப்பட்டுள்ளது. மின்னோட்டத்தைக் காண்க.",
  "s3":"ஒத்ததிர்வில் X_L = X_C, எனவே Z = R, I = V ÷ R",
  "q4":"L = {L} H, C = {C} µF, R = {R} Ω உள்ள தொடர் சுற்றின் தரக் காரணியைக் காண்க.",
  "c.ph":"கட்ட வெக்டர்கள்","c.curve":"அதிர்வெண்ணுடன் மின்னோட்டம்","c.fax":"அதிர்வெண் (மடக்கை அளவு)",
  "c.ex.radio":"வானொலிச் சுருதிச் சுற்று","c.ex.cooktop":"அடுப்புச் சுருள்","c.ex.choke":"குழல் விளக்கும் சுருளும்","c.ex.detector":"கண்டுபிடிப்பான் சுருள்"
 },
 kn:{
  "p.cir":"ಮಂಡಲ: ಸರಣಿ ಎಲ್-ಸಿ-ಆರ್, ಅಥವಾ R, L, C ಯಲ್ಲಿ ಒಂದೇ","ex.heater":"🔥 ಎಸಿ ಮೇಲೆ ರೂಮ್ ಹೀಟರ್ (ಶುದ್ಧ R)","ex.regulator":"🌀 ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್ ಚೋಕ್ (ಶುದ್ಧ L, ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹ)","ex.tank":"📡 ಆಂದೋಲಿಸುವ ಎಲ್-ಸಿ ಟ್ಯಾಂಕ್ ಮಂಡಲ","c.ex.heater":"ರೂಮ್ ಹೀಟರ್ ಅಂಶ","c.ex.regulator":"ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್ ಚೋಕ್","v.pf":"ಸಾಮರ್ಥ್ಯ ಅಂಶ cos φ","v.T":"ಆವರ್ತ ಕಾಲ T","v.q0":"ಆರಂಭಿಕ ಆವೇಶ q₀ = CV","v.Im":"ಗರಿಷ್ಠ ಪ್ರವಾಹ I₀ = q₀ω₀","v.U":"ಮಂಡಲದಲ್ಲಿ ಶಕ್ತಿ ½CV²","tR":"ಶುದ್ಧ ರೋಧ: V ಮತ್ತು I ಒಟ್ಟಿಗೆ ಏರಿಳಿಯುತ್ತವೆ (φ = 0). I = {I}, ಸಾಮರ್ಥ್ಯ P = V·I = {P} W ಸಂಪೂರ್ಣ ಉಷ್ಣವಾಗುತ್ತದೆ.","tL":"ಶುದ್ಧ ಪ್ರೇರಕ: {f} Hz ನಲ್ಲಿ X_L = 2πfL = {XL} Ω, ಆದ್ದರಿಂದ I = {I}. ಪ್ರವಾಹ ವೋಲ್ಟೇಜ್‌ಗಿಂತ 90° ಹಿಂದಿರುತ್ತದೆ, ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಸೊನ್ನೆ: ಶಕ್ತಿ ಸುರುಳಿಯ ಕ್ಷೇತ್ರಕ್ಕೆ ಹೋಗಿ ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಹಿಂತಿರುಗುತ್ತದೆ.","tC":"ಶುದ್ಧ ಧಾರಕ: {f} Hz ನಲ್ಲಿ X_C = 1 ÷ (2πfC) = {XC} Ω, ಆದ್ದರಿಂದ I = {I}. ಪ್ರವಾಹ ವೋಲ್ಟೇಜ್‌ಗಿಂತ 90° ಮುಂದಿರುತ್ತದೆ, ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಸೊನ್ನೆ.","t5":"ಫೇಸರ್ ರೇಖಾಚಿತ್ರ: V_R ಪ್ರವಾಹ I ಯೊಂದಿಗೆ ಒಂದೇ ಹಂತದಲ್ಲಿ, V_L 90° ಮುಂದೆ, V_C 90° ಹಿಂದೆ. ಆಕರ ವೋಲ್ಟೇಜ್ ಅವುಗಳ ಸದಿಶ ಮೊತ್ತ, ಆದ್ದರಿಂದ Z = √(R² + (X_L − X_C)²), tan φ = (X_L − X_C) ÷ R = {tan} (φ = {ph}°).","t6":"ಸಾಮರ್ಥ್ಯ ಅಂಶ cos φ = {pf}: ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ P = V·I cos φ = {P} W. ಶುದ್ಧ L ಅಥವಾ C ಯಲ್ಲಿ φ = ±90°, cos φ = 0: ಪ್ರವಾಹ ಹರಿದರೂ ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ. ಇದೇ ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹ.","t1o":"ಎಲ್-ಸಿ ಆಂದೋಲನಗಳು: ಆವೇಶ ಧಾರಕ ಮತ್ತು ಸುರುಳಿಯ ನಡುವೆ f₀ = 1 ÷ (2π√(LC)) = {f0} Hz ನಲ್ಲಿ ಹಿಂದೆ ಮುಂದೆ ಸಾಗುತ್ತದೆ, ಪ್ರತಿ {T} ms ಗೆ ಒಂದು ಚಕ್ರ, ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತೂಗುಹಾಕಿದ ರಾಶಿಯಂತೆ.","t2o":"ಶಕ್ತಿ ಧಾರಕದ ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ (U_E = q² ÷ 2C) ಮತ್ತು ಸುರುಳಿಯ ಕಾಂತೀಯ ಕ್ಷೇತ್ರ (U_B = LI² ÷ 2) ನಡುವೆ ಬದಲಾಗುತ್ತದೆ; ಒಟ್ಟು {U} µJ ಆಗಿಯೇ ಇರುತ್ತದೆ. ಧಾರಕ ಖಾಲಿಯಾದಾಗ ಪ್ರವಾಹ ಗರಿಷ್ಠ, {Im}.","t3o":"ಕೇಳಿ: ಯಾವ ಭಾಗ ಸ್ಪ್ರಿಂಗ್‌ನಂತೆ, ಯಾವುದು ರಾಶಿಯಂತೆ? (C ಎಳೆದ ಸ್ಪ್ರಿಂಗ್‌ನಂತೆ ಶಕ್ತಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ; L ಜಡತ್ವದಂತೆ ಪ್ರವಾಹದ ಬದಲಾವಣೆಯನ್ನು ವಿರೋಧಿಸುತ್ತದೆ.) ನಿಜವಾದ ಮಂಡಲಗಳು R ನಲ್ಲಿ ಶಕ್ತಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಶಕ್ತಿ ಕೊಡದಿದ್ದರೆ ಆಂದೋಲನ ನಿಲ್ಲುತ್ತದೆ.","t4.tank":"ರೇಡಿಯೋ ಪ್ರಸಾರಕಗಳು ಮತ್ತು ಲೋಹ ಶೋಧಕಗಳು ಎಲ್-ಸಿ ಟ್ಯಾಂಕ್ ಅನ್ನು ಅದರದೇ f₀ ನಲ್ಲಿ ಆಂದೋಲಿಸುವಂತೆ ಮಾಡಿ, ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ನಷ್ಟವನ್ನು ತುಂಬುತ್ತವೆ.","t4.heater":"ರೂಮ್ ಹೀಟರ್ ಅಂಶ ಬಹುತೇಕ ಶುದ್ಧ ರೋಧ: ಎಸಿ ಮೇಲೆ ಅದರ ಪ್ರವಾಹ ವೋಲ್ಟೇಜ್‌ನೊಂದಿಗೆ ಒಂದೇ ಹಂತದಲ್ಲಿದ್ದು ಎಲ್ಲ ಸಾಮರ್ಥ್ಯ ಉಷ್ಣವಾಗುತ್ತದೆ. ಮುಖ್ಯ ವೈರಿಂಗ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ; ಅದರ ಮೇಲೆ ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಕೆಲಸ ಮಾಡಬೇಕು.","t4.regulator":"ಹಳೆಯ ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್‌ಗಳು ಸರಣಿಯಲ್ಲಿ ಚೋಕ್ (ಪ್ರೇರಕ) ಇಡುತ್ತವೆ: ಅದು ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹದಿಂದ ವೋಲ್ಟೇಜ್ ಇಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ರೋಧಕಕ್ಕಿಂತ ಬಹಳ ಕಡಿಮೆ ಸಾಮರ್ಥ್ಯ ವ್ಯರ್ಥವಾಗುತ್ತದೆ. ಇಲ್ಲಿ X_L = {XL} Ω, I = {I}. ರೆಗ್ಯುಲೇಟರ್ ಅನ್ನು ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ತೆರೆಯಬೇಕು.","q1o":"ಫಲಕದಲ್ಲಿ: {V} V ಗೆ ಆವೇಶಗೊಳಿಸಿದ {C} µF ಧಾರಕವನ್ನು {L} mH ಸುರುಳಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಎಲ್-ಸಿ ಆಂದೋಲನಗಳ ಆವೃತ್ತಿ ಮತ್ತು ಗರಿಷ್ಠ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.","q1R":"ಫಲಕದಲ್ಲಿ: {R} Ω ಹೀಟರ್ ಅಂಶವನ್ನು {f} Hz ನಲ್ಲಿ {V} V ಎಸಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಮತ್ತು ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","q1L":"ಫಲಕದಲ್ಲಿ: {L} mH ಪ್ರೇರಕವನ್ನು (ರೋಧವಿಲ್ಲ) {f} Hz ನಲ್ಲಿ {V} V ಎಸಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಮತ್ತು ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","q1C":"ಫಲಕದಲ್ಲಿ: {C} µF ಧಾರಕವನ್ನು {f} Hz ನಲ್ಲಿ {V} V ಎಸಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಮತ್ತು ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","s0":"φ = 90°, ಆದ್ದರಿಂದ cos φ = 0, ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಸೊನ್ನೆ (ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹ)","q5":"{L} H ಶುದ್ಧ ಪ್ರೇರಕವನ್ನು {V} V, {f} Hz ಮುಖ್ಯ ಸರಬರಾಜಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಮತ್ತು ಬಳಕೆಯಾದ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"{C} µF ಧಾರಕವನ್ನು 230 V, 50 Hz ಮುಖ್ಯ ಸರಬರಾಜಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಅದರ ಪ್ರತಿಘಾತ ಮತ್ತು ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"{V} V ಗೆ ಆವೇಶಗೊಳಿಸಿದ {C} µF ಧಾರಕವನ್ನು {L} mH ಸುರುಳಿಯ ತುದಿಗಳಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಆಂದೋಲನ ಆವೃತ್ತಿ ಮತ್ತು ಗರಿಷ್ಠ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.","q8":"ಒಂದು ಸುರುಳಿಯ ರೋಧ {R} Ω, ಪ್ರತಿಘಾತ {X} Ω; ಅದು {V} V ಎಸಿಗೆ ಜೋಡಿಸಲ್ಪಟ್ಟಿದೆ. ಸಾಮರ್ಥ್ಯ ಅಂಶ ಮತ್ತು ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ಮಂಡಲಗಳು: L-C-R, ಅನುರಣನ",
  "fsub":"ಶ್ರೇಣಿ L-C-R ಮಂಡಲದಲ್ಲಿ X_L = 2πfL, X_C = 1/(2πfC); ಅನುರಣನ ಆವೃತ್ತಿ f₀ ನಲ್ಲಿ ಪ್ರವಾಹ ಗರಿಷ್ಠ, ಅಲ್ಲಿ X_L = X_C, Z = R",
  "idea":"ಪ್ರೇರಕ ವೇಗದ ಬದಲಾವಣೆಗಳನ್ನು, ಧಾರಕ ನಿಧಾನ ಬದಲಾವಣೆಗಳನ್ನು ವಿರೋಧಿಸುತ್ತವೆ; ಒಂದು ಆವೃತ್ತಿಯಲ್ಲಿ ಅವುಗಳ ಪರಿಣಾಮಗಳು ರದ್ದಾಗುತ್ತವೆ. ಅಲ್ಲಿ ಮಂಡಲ ಶ್ರುತಿ ಮಾಡಿದ ಗಂಟೆಯಂತೆ 'ಮೊಳಗುತ್ತದೆ': ಪ್ರವಾಹ ಶಿಖರ ತಲುಪುತ್ತದೆ. ರೇಡಿಯೋ, ಇಂಡಕ್ಷನ್ ಒಲೆ, ಲೋಹ ಶೋಧಕಗಳು ಇದನ್ನೇ ಬಳಸುತ್ತವೆ.",
  "p.R":"ರೋಧ R","p.L":"ಪ್ರೇರಕತ್ವ L","p.C":"ಧಾರಕತ್ವ C","p.f":"ಆಕರದ ಆವೃತ್ತಿ f","p.V":"ಆಕರದ ವೋಲ್ಟೇಜ್ V (ವರ್ಗ ಸರಾಸರಿ ಮೂಲ)",
  "ex.radio":"📻 ರೇಡಿಯೋ ಶ್ರುತಿಗೊಳಿಸುವುದು","ex.cooktop":"🍳 ಇಂಡಕ್ಷನ್ ಒಲೆಯ ಸುರುಳಿ","ex.choke":"💡 ಟ್ಯೂಬ್‌ಲೈಟ್ ಚೋಕ್","ex.detector":"🔍 ಲೋಹ ಶೋಧಕ",
  "v.XL":"ಪ್ರೇರಕ ಪ್ರತಿಘಾತ X_L","v.XC":"ಧಾರಕ ಪ್ರತಿಘಾತ X_C","v.Z":"ಪ್ರತಿಬಾಧೆ Z","v.I":"ಪ್ರವಾಹ I (ವರ್ಗ ಸರಾಸರಿ ಮೂಲ)","v.ph":"I ಗಿಂತ V ಮುಂದಿರುವ ಹಂತ φ","v.f0":"ಅನುರಣನ ಆವೃತ್ತಿ f₀","v.Q":"ಗುಣಮಟ್ಟ ಅಂಶ Q","v.P":"ಸರಾಸರಿ ಸಾಮರ್ಥ್ಯ, I²R",
  "c.lag":"ಪ್ರವಾಹ ಹಿಂದೆ","c.lead":"ಪ್ರವಾಹ ಮುಂದೆ","c.step":"ಒಂದೇ ಹಂತ (ಅನುರಣನ)",
  "t1":"{f} Hz ನಲ್ಲಿ: X_L = {XL} Ω, X_C = {XC} Ω, ಆದ್ದರಿಂದ Z = {Z} Ω, ಪ್ರವಾಹ {I}.",
  "t2":"ಅನುರಣನ f₀ = 1 ÷ (2π√(LC)) = {f0} Hz ನಲ್ಲಿ; ಅಲ್ಲಿ X_L = X_C, Z ಇಳಿದು R = {R} Ω ಆಗುತ್ತದೆ: ಪ್ರವಾಹ {Im} ತಲುಪುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: L ಒಂದರ ಮೇಲೆ ವೋಲ್ಟೇಜ್ {VL} V, C ಮೇಲೆ {VC} V. ಪ್ರತಿಯೊಂದೂ {V} V ಆಕರಕ್ಕಿಂತ ಹೇಗೆ ಹೆಚ್ಚು? (ಅವು ಅರ್ಧ ಚಕ್ರ ಅಂತರದಲ್ಲಿದ್ದು ಪರಸ್ಪರ ರದ್ದುಗೊಳಿಸುತ್ತವೆ.)",
  "t4.radio":"ಶ್ರುತಿ ಗುಬ್ಬಿ ತಿರುಗಿಸಿದರೆ C ಬದಲಾಗುತ್ತದೆ. f₀ = {f0} Hz ಬಳಿಯ ಕೇಂದ್ರ ಮಾತ್ರ ದೊಡ್ಡ ಪ್ರವಾಹ ನೀಡುತ್ತದೆ; ಪಕ್ಕದ ಕೇಂದ್ರಗಳನ್ನು ಎಷ್ಟು ತೀಕ್ಷ್ಣವಾಗಿ ದೂರವಿಡುತ್ತದೆ ಎಂಬುದನ್ನು Q = {Q} ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t4.cooktop":"ಸುರುಳಿ ಮತ್ತು ಧಾರಕವನ್ನು f₀ = {f0} Hz ಬಳಿ ನಡೆಸಲಾಗುತ್ತದೆ. ಸುರುಳಿಯ ದೊಡ್ಡ ಪ್ರವಾಹ ವೇಗವಾಗಿ ಬದಲಾಗುವ ಕಾಂತಕ್ಷೇತ್ರ ಉಂಟುಮಾಡಿ ಪಾತ್ರೆಯ ಲೋಹದ ತಳವನ್ನು ಬಿಸಿಮಾಡುತ್ತದೆ.",
  "t4.choke":"ಚೋಕ್‌ನ {XL} Ω ಪ್ರತಿಘಾತ ಹೆಚ್ಚು ಶಕ್ತಿಯನ್ನು ಉಷ್ಣವಾಗಿ ವ್ಯರ್ಥ ಮಾಡದೆ ಪ್ರವಾಹವನ್ನು {I} ಗೆ ಮಿತಿಗೊಳಿಸುತ್ತದೆ. ಧಾರಕ ಸಾಮರ್ಥ್ಯ ಅಂಶ cos φ ಏರಿಸುತ್ತದೆ, ಈಗ {pf}.",
  "t4.detector":"ಸುರುಳಿ ಬಳಿ ಲೋಹ ಬಂದರೆ L ಬದಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ f₀ (ಈಗ {f0} Hz) ಸರಿದು, ಸ್ಥಿರ ಆವೃತ್ತಿಯಲ್ಲಿ ಪ್ರವಾಹ ಬದಲಾಗುತ್ತದೆ: ಶೋಧಕ ಬೀಪ್ ಮಾಡುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಶ್ರೇಣಿ ಮಂಡಲದಲ್ಲಿ R = {R} Ω, L = {L} mH, C = {C} µF, ಆಕರ {V} V, {f} Hz. ಪ್ರತಿಬಾಧೆ ಮತ್ತು ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"L = {L} mH, C = {C} µF ಇರುವ ಮಂಡಲದ ಅನುರಣನ ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"R = {R} Ω ಇರುವ ಶ್ರೇಣಿ L-C-R ಮಂಡಲವನ್ನು ಅದರ ಅನುರಣನ ಆವೃತ್ತಿಯಲ್ಲಿ {V} V ಆಕರಕ್ಕೆ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"ಅನುರಣನದಲ್ಲಿ X_L = X_C, ಆದ್ದರಿಂದ Z = R, I = V ÷ R",
  "q4":"L = {L} H, C = {C} µF, R = {R} Ω ಇರುವ ಶ್ರೇಣಿ ಮಂಡಲದ ಗುಣಮಟ್ಟ ಅಂಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.ph":"ಹಂತ ಸದಿಶಗಳು","c.curve":"ಆವೃತ್ತಿಯೊಂದಿಗೆ ಪ್ರವಾಹ","c.fax":"ಆವೃತ್ತಿ (ಲಘುಗಣಕ ಮಾಪಕ)",
  "c.ex.radio":"ರೇಡಿಯೋ ಶ್ರುತಿ ಮಂಡಲ","c.ex.cooktop":"ಒಲೆಯ ಸುರುಳಿ","c.ex.choke":"ಚೋಕ್ ಇರುವ ಟ್ಯೂಬ್‌ಲೈಟ್","c.ex.detector":"ಶೋಧಕದ ಸುರುಳಿ"
 }
},
kw:{
  en:{lcr3:["lcr","rlc","l-c-r","series resonance"],pC:["pure capacitor","only a capacitor","capacitive circuit"],pL:["pure inductor","only an inductor","inductive circuit","wattless","fan regulator"],pR:["pure resistor","only a resistor","resistive circuit","room heater"],law:["lc oscillation","wattless current","power factor","lcr","rlc","l-c-r","impedance","reactance","resonant frequency","series resonance","tuned circuit","tuning circuit","lc circuit","quality factor"],
    ex:{heater:["room heater","heater element","pure resistor","resistive circuit"],regulator:["fan regulator","regulator","wattless","pure inductor","inductive circuit"],tank:["lc oscillation","tank circuit","oscillating lc"],radio:["radio","station","tuning"],cooktop:["cooktop","induction cooker","hob"],choke:["choke","tube light","tubelight","fluorescent","ballast"],detector:["metal detector","detector"]},
    param:{R:["resistance"],L:["inductance"],C:["capacitance"],f:["frequency"],V:["voltage"]},
    lb:["lc oscillation","tank circuit","wattless","power factor","pure inductor","pure capacitor","pure resistor","lcr","rlc","l-c-r","impedance","reactance","resonant frequency","resonant circuit","inductor and capacitor","inductance","series resonance","tuned circuit","tuning circuit","lc circuit","quality factor","choke","metal detector"]},
  es:{lcr3:["lcr","rlc"],pC:["condensador puro","solo un condensador"],pL:["inductor puro","bobina pura","corriente sin vatios","regulador del ventilador"],pR:["resistencia pura","solo una resistencia","estufa eléctrica"],law:["oscilaciones lc","corriente sin vatios","factor de potencia","lcr","rlc","impedancia","reactancia","frecuencia de resonancia","circuito sintonizado","factor de calidad"],
    ex:{heater:["estufa eléctrica","calefactor","resistencia pura"],regulator:["regulador del ventilador","corriente sin vatios","inductor puro"],tank:["oscilaciones lc","oscilación lc","circuito tanque"],radio:["radio","emisora","sintoniz"],cooktop:["placa de inducción","cocina de inducción"],choke:["balasto","tubo fluorescente"],detector:["detector de metales","detector"]},
    param:{R:["resistencia"],L:["inductancia"],C:["capacidad"],f:["frecuencia"],V:["tensión"]},
    lb:["oscilaciones lc","circuito tanque","corriente sin vatios","factor de potencia","inductor puro","condensador puro","resistencia pura","lcr","rlc","impedancia","reactancia","frecuencia de resonancia","circuito resonante","inductancia","circuito sintonizado","factor de calidad","balasto","detector de metales"]},
  hi:{lcr3:["एल-सी-आर"],pC:["शुद्ध संधारित्र","केवल संधारित्र"],pL:["शुद्ध प्रेरक","केवल प्रेरक","वाटहीन","पंखे का रेगुलेटर"],pR:["शुद्ध प्रतिरोध","केवल प्रतिरोध","रूम हीटर"],law:["एल-सी दोलन","वाटहीन धारा","शक्ति गुणांक","l-c-r","प्रतिबाधा","प्रतिघात","अनुनादी आवृत्ति","गुणता गुणांक"],
    ex:{heater:["रूम हीटर","हीटर","शुद्ध प्रतिरोध"],regulator:["पंखे का रेगुलेटर","रेगुलेटर","वाटहीन","शुद्ध प्रेरक"],tank:["एल-सी दोलन","टैंक परिपथ"],radio:["रेडियो","समस्वरण","ट्यूनिंग"],cooktop:["इंडक्शन चूल्हा","इंडक्शन चूल्हे"],choke:["चोक","ट्यूबलाइट"],detector:["धातु संसूचक","मेटल डिटेक्टर"]},
    param:{R:["प्रतिरोध"],L:["प्रेरकत्व"],C:["धारिता"],f:["आवृत्ति"],V:["वोल्टता"]},
    lb:["एल-सी दोलन","टैंक परिपथ","वाटहीन","शक्ति गुणांक","शुद्ध प्रेरक","शुद्ध संधारित्र","शुद्ध प्रतिरोध","l-c-r","प्रतिबाधा","प्रतिघात","अनुनादी आवृत्ति","गुणता गुणांक","चोक","धातु संसूचक","मेटल डिटेक्टर"]},
  te:{lcr3:["ఎల్-సి-ఆర"],pC:["శుద్ధ కెపాసిటర"],pL:["శుద్ధ ప్రేరక","వాట్‌రహిత","ఫ్యాన్ రెగ్యులేటర"],pR:["శుద్ధ నిరోధ","రూమ్ హీటర"],law:["ఎల్-సి డోలన","వాట్‌రహిత ప్రవాహ","సామర్థ్య కారకం","l-c-r","ప్రతిబాధకం","ప్రతిఘాతం","అనునాద పౌనఃపున్యం","నాణ్యతా కారకం"],
    ex:{heater:["రూమ్ హీటర","హీటర","శుద్ధ నిరోధ"],regulator:["ఫ్యాన్ రెగ్యులేటర","రెగ్యులేటర","వాట్‌రహిత","శుద్ధ ప్రేరక"],tank:["ఎల్-సి డోలన","ట్యాంక్ వలయ"],radio:["రేడియో","శ్రుతి"],cooktop:["ఇండక్షన్ పొయ్యి","ఇండక్షన్ స్టవ్"],choke:["చోక్","ట్యూబ్‌లైట్"],detector:["లోహ శోధకం","మెటల్ డిటెక్టర్"]},
    param:{R:["నిరోధం"],L:["ప్రేరకత్వం"],C:["కెపాసిటెన్స్"],f:["పౌనఃపున్యం"],V:["వోల్టేజి"]},
    lb:["ఎల్-సి డోలన","ట్యాంక్ వలయ","వాట్‌రహిత","సామర్థ్య కారకం","శుద్ధ ప్రేరక","శుద్ధ కెపాసిటర","శుద్ధ నిరోధ","l-c-r","ప్రతిబాధకం","ప్రతిఘాతం","అనునాద పౌనఃపున్యం","నాణ్యతా కారకం","చోక్","లోహ శోధకం","మెటల్ డిటెక్టర్"]},
  ta:{lcr3:["எல்-சி-ஆர்"],pC:["தூய மின்தேக்கி"],pL:["தூய மின்தூண்டி","திறனற்ற மின்னோட்ட","மின்விசிறி சீராக்கி"],pR:["தூய மின்தடை","அறை சூடாக்கி"],law:["எல்-சி அலைவு","திறனற்ற மின்னோட்ட","திறன் காரணி","l-c-r","மின்மறுப்பு","ஒத்ததிர்வு அதிர்வெண்","தரக் காரணி"],
    ex:{heater:["அறை சூடாக்கி","சூடாக்கி","தூய மின்தடை"],regulator:["மின்விசிறி சீராக்கி","சீராக்கி","திறனற்ற மின்னோட்ட","தூய மின்தூண்டி"],tank:["எல்-சி அலைவு","தொட்டிச் சுற்று"],radio:["வானொலி","ரேடியோ","சுருதி"],cooktop:["தூண்டல் அடுப்பு","இண்டக்ஷன் அடுப்பு"],choke:["மூச்சுத்திணறி","சோக்","குழல் விளக்கு"],detector:["உலோகக் கண்டுபிடிப்பான்","மெட்டல் டிடெக்டர்"]},
    param:{R:["மின்தடை"],L:["மின்தூண்டல்"],C:["மின்தேக்குத்திறன்"],f:["அதிர்வெண்"],V:["மின்னழுத்தம்"]},
    lb:["எல்-சி அலைவு","தொட்டிச் சுற்று","திறனற்ற மின்னோட்ட","திறன் காரணி","தூய மின்தூண்டி","தூய மின்தேக்கி","தூய மின்தடை","l-c-r","மின்மறுப்பு","ஒத்ததிர்வு அதிர்வெண்","தரக் காரணி","மூச்சுத்திணறி","உலோகக் கண்டுபிடிப்பான்"]},
  kn:{lcr3:["ಎಲ್-ಸಿ-ಆರ"],pC:["ಶುದ್ಧ ಧಾರಕ"],pL:["ಶುದ್ಧ ಪ್ರೇರಕ","ವ್ಯಾಟ್‌ರಹಿತ","ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ"],pR:["ಶುದ್ಧ ರೋಧ","ರೂಮ್ ಹೀಟರ"],law:["ಎಲ್-ಸಿ ಆಂದೋಲನ","ವ್ಯಾಟ್‌ರಹಿತ ಪ್ರವಾಹ","ಸಾಮರ್ಥ್ಯ ಅಂಶ","l-c-r","ಪ್ರತಿಬಾಧೆ","ಪ್ರತಿಘಾತ","ಅನುರಣನ ಆವೃತ್ತಿ","ಗುಣಮಟ್ಟ ಅಂಶ"],
    ex:{heater:["ರೂಮ್ ಹೀಟರ","ಹೀಟರ","ಶುದ್ಧ ರೋಧ"],regulator:["ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ","ರೆಗ್ಯುಲೇಟರ","ವ್ಯಾಟ್‌ರಹಿತ","ಶುದ್ಧ ಪ್ರೇರಕ"],tank:["ಎಲ್-ಸಿ ಆಂದೋಲನ","ಟ್ಯಾಂಕ್ ಮಂಡಲ"],radio:["ರೇಡಿಯೋ","ಶ್ರುತಿ"],cooktop:["ಇಂಡಕ್ಷನ್ ಒಲೆ","ಇಂಡಕ್ಷನ್ ಸ್ಟೌ"],choke:["ಚೋಕ್","ಟ್ಯೂಬ್‌ಲೈಟ್"],detector:["ಲೋಹ ಶೋಧಕ","ಮೆಟಲ್ ಡಿಟೆಕ್ಟರ್"]},
    param:{R:["ರೋಧ"],L:["ಪ್ರೇರಕತ್ವ"],C:["ಧಾರಕತ್ವ"],f:["ಆವೃತ್ತಿ"],V:["ವೋಲ್ಟೇಜ್"]},
    lb:["ಎಲ್-ಸಿ ಆಂದೋಲನ","ಟ್ಯಾಂಕ್ ಮಂಡಲ","ವ್ಯಾಟ್‌ರಹಿತ","ಸಾಮರ್ಥ್ಯ ಅಂಶ","ಶುದ್ಧ ಪ್ರೇರಕ","ಶುದ್ಧ ಧಾರಕ","ಶುದ್ಧ ರೋಧ","l-c-r","ಪ್ರತಿಬಾಧೆ","ಪ್ರತಿಘಾತ","ಅನುರಣನ ಆವೃತ್ತಿ","ಗುಣಮಟ್ಟ ಅಂಶ","ಚೋಕ್","ಲೋಹ ಶೋಧಕ","ಮೆಟಲ್ ಡಿಟೆಕ್ಟರ್"]}
}
});
})(window.TB);
