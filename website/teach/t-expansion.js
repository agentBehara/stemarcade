// Thermal Expansion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='expansion', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const ease=u=>u*u*(3-2*u);
const sig=x=>Math.abs(x)>=1||x===0?fmt(x):fmt(x,Math.min(8,2-Math.floor(Math.log10(Math.abs(x)))));   // small lengths keep 2 significant digits
const MAT={steel:12,concrete:12,copper:17,brass:19,alu:23,glass:9};
// kind: linear ΔL = αLΔT · area ΔA = 2αAΔT (a square of side L) · volume ΔV = γVΔT (a cube of side L; the slider α is then γ)
const MO=['ΔL = αLΔT','ΔA = 2αAΔT','ΔV = γVΔT'], moi=v=>Math.max(0,MO.indexOf(v));
const af=m2=>{ const a=Math.abs(m2); return a>=1e-4?sig(m2*1e4)+' cm²':sig(m2*1e6)+' mm²'; };
const vf=m3=>{ const a=Math.abs(m3); return a>=1e-3?sig(m3*1000)+' L':a>=1e-6?sig(m3*1e6)+' mL':sig(m3*1e9)+' mm³'; };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// a thermometer: bulb at (x,yb), fill f (0…1)
function therm(c,x,yt,yb,f){ c.save(); c.fillStyle='rgba(255,255,255,0.85)'; rr(c,x-9,yt-6,18,yb-yt+6,9); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
  const y=yb-(yb-yt-8)*clamp(f,0,1); c.fillStyle='#e53935'; c.fillRect(x-4,y,8,yb-y); c.beginPath(); c.arc(x,yb+8,14,0,7); c.fill(); c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:8.7, short:"ΔL = α·L·ΔT",
hint:["length"],
route:[{re:'α\\s*=|coefficient of (linear )?expansion|thermal expansion|linear expansion|expansion joint|×\\s*10\\s*\\^?\\s*[-−⁻]\\s*6\\s*/', kw:'xb', s:8}],   // beats Charles's "heats up / expands" and the °C boost
formula:'ΔL = α · L · ΔT',
params:{ L:{l:'p.L',u:'m',min:0.01,max:2000,step:0.01,kind:'length'}, a:{l:'p.a',u:'× 10⁻⁶ /°C',min:1,max:4000,step:0.5}, dT:{l:'p.dT',u:'°C',min:1,max:150,step:1}, mo:{l:'p.mo',choice:MO} },
examples:[   // ref = this example's own ΔL (mm), used to scale the drawing
  {id:'rail',set:{L:13,a:12,dT:40,mo:MO[0]},ref:6.24},
  {id:'bridge',set:{L:100,a:12,dT:40,mo:MO[0]},ref:48},
  {id:'wire',set:{L:200,a:23,dT:30,mo:MO[0]},ref:138},
  {id:'jar',set:{L:0.08,a:23,dT:50,mo:MO[0]},ref:0.092},
  {id:'sheet',set:{L:2,a:12,dT:40,mo:MO[1]},ref:0.96},
  {id:'fuel',set:{L:0.4,a:950,dT:20,mo:MO[2]},ref:7.6},
  {id:'thermo',set:{L:0.01,a:182,dT:5,mo:MO[2]},ref:0.0091},
  {id:'lab',set:{L:0.01,a:182,dT:50,mo:MO[2]},ref:0.091}
],
calc(p){ const dL=p.a*1e-6*p.L*p.dT, A=p.L*p.L, V=A*p.L, dA=2*p.a*1e-6*A*p.dT, dV=p.a*1e-6*V*p.dT;
  return {dL,mm:dL*1000,Ln:p.L+dL,per:p.a*p.dT/1000,glass:9e-6*p.L*p.dT*1000,mo:moi(p.mo),A,V,dA,dV,dF:1.8*p.dT,rise:dV*1e9/0.05}; },
vals(p,r,ex){
  if(r.mo===1) return [[tx('v.A'),fmt(r.A,4)+' m²'],['β = 2α',fmt(2*p.a)+' × 10⁻⁶ /°C'],[tx('v.dA'),af(r.dA)],[tx('v.dF'),fmt(p.dT)+' °C = '+fmt(p.dT)+' K = '+fmt(r.dF)+' °F']];
  if(r.mo===2) return [[tx('v.V'),vf(r.V)],['γ',fmt(p.a)+' × 10⁻⁶ /°C'],[tx('v.dV'),vf(r.dV)],[tx('v.dF'),fmt(p.dT)+' °C = '+fmt(p.dT)+' K = '+fmt(r.dF)+' °F']].concat(ex.id==='thermo'||ex.id==='lab'?[[tx('v.rise'),fmt(r.rise,3)+' mm']]:[]);
  const v=[[tx('v.dL'),sig(r.mm)+' mm'],[tx('v.Ln'),fmt(r.Ln,r.Ln<1?5:r.Ln<100?4:2)+' m'],[tx('v.per'),sig(r.per)+' mm']];
  if(ex.id==='jar') v.push([tx('v.glass'),sig(r.glass)+' mm']); v.push([tx('v.dF'),fmt(p.dT)+' °C = '+fmt(p.dT)+' K = '+fmt(r.dF)+' °F']); return v; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const o=tx('o.'+ex.id), A1=(/^[aeiou]/i.test(o)?'An ':'A ')+o, L=fmt(p.L), dT=fmt(p.dT), a=fmt(p.a), out=[];
  if(r.mo===0){
    out.push(`${A1} ${L} m (metres) long warms up by ${dT} °C.`);
    out.push(`Most things get a tiny bit <b>bigger when they warm up</b>, because their particles jiggle more and push each other apart. This material grows by ${a} millionths of its length for each 1 °C.`);
    out.push(`Each metre grows: ${a} × ${dT} ÷ 1000 = ${sig(r.per)} mm (millimetres). For ${L} m: ${sig(r.per)} × ${L} = <b>${sig(r.mm)} mm</b>.`);
    out.push({rail:`So a small gap is left between rails, or they would push and bend on hot days.`,bridge:`So the bridge has an expansion joint with metal teeth that open and close.`,wire:`So power lines sag lower in summer. Never go near fallen power lines.`,jar:`The glass rim grows less, so the lid loosens by about ${sig(r.mm-r.glass)} mm and turns. Hold the hot jar with a cloth.`}[ex.id]||`Engineers leave room for this growth.`);
    out.push(`Try it: raise the temperature slider and watch the gold "ΔL" growth number (drawn much larger) increase.`); return out; }
  if(r.mo===1){
    out.push(`A square ${o}, ${L} m on each side (area ${fmt(r.A,4)} m²), warms up by ${dT} °C.`);
    out.push(`Warming makes things grow. A flat sheet grows both <b>longways and sideways</b>, so its area grows about twice as fast as its length does.`);
    out.push(`Area growth = 2 × ${a} millionths × ${fmt(r.A,4)} × ${dT} = <b>${af(r.dA)}</b>.`);
    out.push(`That is why roof sheets are fixed with room to slide, or they buckle and creak in the sun.`);
    out.push(`Try it: raise the temperature slider and watch the gold "ΔA" number grow.`); return out; }
  out.push({fuel:`A petrol tank is filled to the brim with ${vf(r.V)} of fuel, which then warms by ${dT} °C.`,thermo:`The bulb of a fever thermometer holds ${vf(r.V)} of mercury, which warms by ${dT} °C.`,lab:`The bulb of a lab thermometer holds ${vf(r.V)} of mercury, which warms by ${dT} °C.`}[ex.id]||`${A1} of ${vf(r.V)} warms by ${dT} °C.`);
  out.push(`Liquids <b>grow in volume</b> (the space they fill) when they warm, much more than solids do. This one grows by ${a} millionths of its volume for each 1 °C.`);
  out.push(`Volume growth = ${a} millionths × ${vf(r.V)} × ${dT} = <b>${vf(r.dV)}</b>`+(/mm³/.test(vf(r.dV))?` (cubic millimetres: tiny cubes 1 mm on each side).`:`.`));
  out.push(ex.id==='fuel'?`With no room left, that extra fuel spills out. So tanks are never filled right to the top.`:`The extra mercury is pushed up a very thin tube, so it rises ${fmt(r.rise,3)} mm: easy to see.`);
  out.push(`Try it: raise the temperature slider and watch the gold "ΔV" number grow.`);
  return out; },
talk(p,r,ex){ const o={a:fmt(p.a),L:fmt(p.L),dT:fmt(p.dT),mm:sig(r.mm),per:sig(r.per),mm2:sig(2*r.mm),g:sig(r.mm-r.glass),A:fmt(r.A,4),dA:af(r.dA),V:vf(r.V),dV:vf(r.dV),rise:fmt(r.rise,3),dF:fmt(r.dF),a3:fmt(3*p.a)};
  const t5=tx('t5',o);
  if(r.mo===1) return [tx('a1',o),tx('a2'),tx('a3'),tx('t4.'+ex.id,o),t5];
  if(r.mo===2) return [tx('b1',o),tx('b2'),tx('b3'),tx('t4.'+ex.id,o),t5].concat(ex.id==='thermo'||ex.id==='lab'?[tx('t7'),tx('t8')]:[]);
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o),t5,tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%7)/5,0,1)), k=clamp(r.mm/ex.ref,0,3)*e;   // k: growth on the drawing (1 = this example's own numbers)
  sky(c,W,H);
  if(id==='rail'){
    c.fillStyle='#8d8d8d'; c.fillRect(0,300,W,50); c.fillStyle='#795548'; for(let x=20;x<W;x+=46) c.fillRect(x,286,24,40);
    const g=Math.max(3,36-11*k), cx=480; c.fillStyle='#78909c';
    c.fillRect(40,270,cx-g/2-40,14); c.fillRect(cx+g/2,270,W-40-cx-g/2,14); c.fillStyle='#b0bec5'; c.fillRect(40,270,cx-g/2-40,4); c.fillRect(cx+g/2,270,W-40-cx-g/2,4);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cx-g/2,250); c.lineTo(cx-g/2,266); c.moveTo(cx+g/2,250); c.lineTo(cx+g/2,266); c.stroke();
    label(c,tx('c.gap'),cx,232,THEME.gold,15);
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(880,150,30+6*e,0,7); c.fill();
  } else if(id==='bridge'){
    c.fillStyle='#4fc3f7'; c.fillRect(0,320,W,40); c.fillStyle='#7cb342'; c.fillRect(0,300,70,60); c.fillRect(W-70,300,70,60);
    c.fillStyle='#9e9e9e'; [260,700].forEach(x=>c.fillRect(x-18,262,36,80));
    const g=Math.max(3,36-11*k), cx=480; c.fillStyle='#607d8b'; c.fillRect(40,240,cx-g/2-40,22); c.fillRect(cx+g/2,240,W-40-cx-g/2,22);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cx-g/2,222); c.lineTo(cx-g/2,238); c.moveTo(cx+g/2,222); c.lineTo(cx+g/2,238); c.stroke();
    const vx=done?300:(t*120)%(W+120)-60; c.fillStyle='#e53935'; rr(c,vx,214,60,26,6); c.fill(); c.fillStyle='#212121'; [vx+12,vx+48].forEach(x=>{ c.beginPath(); c.arc(x,240,7,0,7); c.fill(); });
    label(c,tx('c.joint'),cx,200,THEME.gold,15);
  } else if(id==='wire'){
    c.fillStyle='#7cb342'; c.fillRect(0,330,W,30); c.fillStyle='#6d4c41'; [140,820].forEach(x=>{ c.fillRect(x-7,130,14,200); c.fillRect(x-30,136,60,8); });
    const sag=30+40*Math.min(k,2.5); c.strokeStyle='#263238'; c.lineWidth=3; c.beginPath(); c.moveTo(140,140); c.quadraticCurveTo(480,140+2*sag,820,140); c.stroke();
    c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(140,140); c.quadraticCurveTo(480,200,820,140); c.stroke(); c.setLineDash([]);
    arrow(c,520,140,520,138+sag,THEME.gold,null,3); label(c,tx('c.sag'),600,140+sag/2,THEME.gold,15);
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(900,110,28+6*e,0,7); c.fill();
  } else if(id==='sheet'){ // a roof of metal sheets in the sun, screws in slotted holes
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(880,90,30+6*e,0,7); c.fill();
    c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(150,330); c.lineTo(480,150); c.lineTo(810,330); c.closePath(); c.fill();
    const g=1+0.04*Math.min(k,2); c.fillStyle='#b0bec5'; c.strokeStyle='#607d8b'; c.lineWidth=2;
    for(let i=0;i<4;i++){ const x=230+i*125, w=110*g; c.fillRect(x-w/2+55,190,w,120); c.strokeRect(x-w/2+55,190,w,120); for(let j=0;j<6;j++){ c.beginPath(); c.moveTo(x-w/2+55+j*w/6,190); c.lineTo(x-w/2+55+j*w/6,310); c.stroke(); } }
    label(c,tx('c.sheet'),480,140,THEME.gold,15);
  } else if(id==='fuel'){ // a tank filled to the brim: the warm petrol rises and spills
    c.fillStyle='#8d6e63'; c.fillRect(0,330,W,30); c.fillStyle='#fdd835'; c.beginPath(); c.arc(880,90,26+6*e,0,7); c.fill();
    c.fillStyle='#c62828'; rr(c,330,170,300,160,14); c.fill(); c.fillStyle='#ffca28'; c.fillRect(350,190,260,120); c.fillStyle='#424242'; c.fillRect(455,140,50,32);
    const sp=clamp(40*k,0,90); c.fillStyle='#ffca28'; c.fillRect(463,172-Math.min(sp,30),34,Math.min(sp,30)); if(sp>30){ c.beginPath(); c.moveTo(497,142); c.quadraticCurveTo(540,150,548,142+sp); c.lineTo(538,142+sp); c.quadraticCurveTo(530,160,497,152); c.fill(); }
    label(c,tx('c.spill'),640,150,THEME.force,15);
  } else if(id==='lab'){ // a laboratory thermometer in a beaker of water (range −10…110 °C, no kink) next to a clinical one (35…42 °C, kink)
    const T=Math.min(110,20+p.dT*e), X=420, yt=110, yb=318, yT=v=>yb-(yb-yt)*(v+10)/120;
    c.fillStyle='#8d6e63'; c.fillRect(0,360,W,20); c.fillStyle='#546e7a'; rr(c,330,340,180,20,4); c.fill();
    c.fillStyle=`rgba(${Math.round(100+130*e)},${Math.round(181-60*e)},${Math.round(246-160*e)},0.55)`; rr(c,345,240,150,98,10); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=3; c.stroke();
    for(let j=0;j<4;j++){ const ph=((done?0.4:t*0.6)+j/4)%1, a=clamp((T-40)/60,0,0.7)*(1-ph); c.strokeStyle='rgba(255,255,255,'+a+')'; c.lineWidth=3; c.beginPath(); const x0=365+j*34; c.moveTo(x0,236-50*ph); c.quadraticCurveTo(x0+10,224-50*ph,x0,212-50*ph); c.stroke(); }
    c.fillStyle='rgba(255,255,255,0.9)'; rr(c,X-8,yt-8,16,yb-yt+12,8); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.arc(X,yb+10,11,0,7); c.fill(); c.fillStyle='#78909c'; c.fillRect(X-2,yT(T),4,yb-yT(T)+4);
    c.save(); c.font='600 11px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink;
    for(let v=-10;v<=110;v+=10){ c.fillRect(X+8,yT(v),v%50?6:10,1.5); if(v%50===0||v===-10) c.fillText(String(v),X+22,yT(v)); } c.restore();
    label(c,fmt(T)+' °C',X,yt-26,THEME.force,15); label(c,tx('c.labt')+' −10…110 °C',245,150,THEME.vel,14); label(c,tx('c.nokink'),245,180,THEME.muted,13);
    const cx0=600, cy=250; c.fillStyle='rgba(255,255,255,0.9)'; rr(c,cx0,cy-14,300,28,14); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.arc(cx0+16,cy,16,0,7); c.fill(); c.strokeStyle='#e53935'; c.lineWidth=3; c.beginPath(); c.moveTo(cx0+40,cy-6); c.lineTo(cx0+46,cy); c.lineTo(cx0+40,cy+6); c.stroke();
    c.fillStyle='#78909c'; c.fillRect(cx0+30,cy-1.5,110+60*Math.sin(done?1:t*0.8)**2,3);
    for(let i=0;i<=7;i++){ c.fillStyle=THEME.ink; c.fillRect(cx0+70+i*30,cy+16,1.5,i%5?6:10); }
    label(c,tx('c.clin')+' 35…42 °C',750,200,THEME.vel,14); label(c,tx('c.kink'),660,300,THEME.gold,13);
  } else if(id==='thermo'){ // a clinical thermometer: a tiny bulb, a very thin bore, a long rise
    c.fillStyle='#8d6e63'; c.fillRect(0,330,W,30);
    c.fillStyle='rgba(255,255,255,0.9)'; rr(c,180,190,620,40,20); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.arc(200,210,26,0,7); c.fill();
    const len=clamp(80+120*Math.min(k,3),80,560); c.fillStyle='#78909c'; c.fillRect(220,207,len,6);
    for(let i=0;i<=10;i++){ c.fillStyle=THEME.ink; c.fillRect(300+i*48,232,2,i%5?8:14); }
    label(c,'35 °C',300,262,THEME.muted,13); label(c,'40 °C',540,262,THEME.muted,13); label(c,tx('c.bore'),560,170,THEME.gold,15);
  } else {
    c.fillStyle='#8d6e63'; c.fillRect(0,330,W,30);
    c.fillStyle='rgba(100,181,246,0.5)'; rr(c,300,250,360,80,14); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.stroke();
    for(let j=0;j<5;j++){ const ph=((done?0.4:t*0.6)+j/5)%1; c.strokeStyle='rgba(255,255,255,'+(0.7*(1-ph))+')'; c.lineWidth=3; c.beginPath(); const x0=330+j*70; c.moveTo(x0,250-60*ph); c.quadraticCurveTo(x0+10,236-60*ph,x0,222-60*ph); c.stroke(); }
    c.fillStyle='rgba(200,230,201,0.55)'; rr(c,400,150,160,170,16); c.fill(); c.strokeStyle='#a5d6a7'; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(255,183,77,0.9)'; rr(c,412,190,136,120,10); c.fill();
    const gw=120+4*Math.min(k*0.4,1.2), lw=126+14*Math.min(k,1.5); c.fillStyle='#b0bec5'; c.fillRect(480-gw/2,134,gw,12);
    c.fillStyle='#ffb300'; rr(c,480-lw/2,118,lw,26,6); c.fill(); c.strokeStyle='#ff8f00'; c.lineWidth=2; c.stroke();
    label(c,tx('c.lid'),480,96,THEME.ink,15);
  }
  if(r.mo){ // cold and hot square (area) or cube (volume), growth drawn much larger
    c.fillStyle=THEME.panel; rr(c,40,380,880,140,12); c.fill();
    const s0=90, s1=s0+clamp(28*k,0,60), y0=500;
    [[150,s0,'#64b5f6',tx('c.cold')],[420,s1,`rgb(${Math.round(150+105*e)},${Math.round(140-40*e)},${Math.round(120-60*e)})`,tx('c.hot')]].forEach(([x,sd,col,lb])=>{
      const h=sd*0.95; c.fillStyle=col; c.fillRect(x,y0-h,sd,h); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(x,y0-h,sd,h);
      if(r.mo===2){ const d=sd*0.3; c.beginPath(); c.moveTo(x,y0-h); c.lineTo(x+d,y0-h-d*0.6); c.lineTo(x+sd+d,y0-h-d*0.6); c.lineTo(x+sd,y0-h); c.moveTo(x+sd+d,y0-h-d*0.6); c.lineTo(x+sd+d,y0-d*0.6); c.lineTo(x+sd,y0); c.stroke(); }
      label(c,lb,x+sd/2,y0-h/2,THEME.ink,14); });
    label(c,(r.mo===1?'ΔA = ':'ΔV = ')+(r.mo===1?af(r.dA*e):vf(r.dV*e)),700,430,THEME.gold,16); label(c,tx('c.big'),700,470,THEME.muted,12);
    therm(c,880,396,486,0.15+0.8*e*clamp(p.dT/100,0.1,1)); label(c,'+'+fmt(p.dT*e)+' °C',880,372,THEME.force,15);
    readout(c,r.mo===1?['ΔA = 2α · A · ΔT','= 2 × '+fmt(p.a)+' × 10⁻⁶ × '+fmt(r.A,4)+' × '+fmt(p.dT),'= '+af(r.dA)]:['ΔV = γ · V · ΔT','= '+fmt(p.a)+' × 10⁻⁶ × '+vf(r.V)+' × '+fmt(p.dT),'= '+vf(r.dV)],14,12);
    return; }
  // the bar: cold length and hot length (growth drawn much larger)
  const bx=70, bw=560, grow=clamp(70*k,0,180);
  c.fillStyle=THEME.panel; rr(c,40,380,880,140,12); c.fill();
  c.fillStyle='#64b5f6'; c.fillRect(bx,404,bw,22); c.fillStyle=`rgb(${Math.round(150+105*e)},${Math.round(140-40*e)},${Math.round(120-60*e)})`; c.fillRect(bx,450,bw+grow,22);
  c.strokeStyle=THEME.ink; c.setLineDash([4,4]); c.lineWidth=1.5; c.beginPath(); c.moveTo(bx+bw,396); c.lineTo(bx+bw,480); c.stroke(); c.setLineDash([]);
  label(c,tx('c.cold')+' · '+fmt(p.L)+' m',bx+bw/2,415,THEME.ink,14); label(c,tx('c.hot'),bx+bw/2,461,THEME.ink,14);
  label(c,'ΔL = '+sig(r.mm*e)+' mm',bx+bw+grow/2+70,496,THEME.gold,15); label(c,tx('c.big'),bx+150,500,THEME.muted,12);
  therm(c,880,396,486,0.15+0.8*e*clamp(p.dT/100,0.1,1)); label(c,'+'+fmt(p.dT*e)+' °C',880,372,THEME.force,15);
  readout(c,['ΔL = α · L · ΔT','= '+fmt(p.a)+' × 10⁻⁶ × '+fmt(p.L)+' × '+fmt(p.dT),'= '+sig(r.mm)+' mm'],14,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{o:tx('o.'+ex.id),L:fmt(p.L),a:fmt(p.a),dT:fmt(p.dT)}),steps:['ΔL = α × L × ΔT',`ΔL = ${fmt(p.a)} × 10⁻⁶ × ${fmt(p.L)} × ${fmt(p.dT)} = ${sig(r.dL)} m`],ans:`ΔL = ${sig(r.mm)} mm`};
  const L2=pick([10,12,20,25]), d2=pick([20,25,30,50]);
  const q2={q:tx('q2',{L:L2,dT:d2}),steps:['ΔL = α × L × ΔT',`ΔL = 12 × 10⁻⁶ × ${L2} × ${d2} = ${fmt(12e-6*L2*d2,6)} m`],ans:`ΔL = ${fmt(12*L2*d2/1000)} mm`};
  const L3=pick([1,2,5]), T3=pick([50,100]), a3=pick([12,17,23]), d3=a3*L3*T3/1000;
  const q3={q:tx('q3',{L:L3,d:fmt(d3),dT:T3}),steps:['α = ΔL ÷ (L × ΔT)',`α = ${fmt(d3/1000,6)} ÷ (${L3} × ${T3})`],ans:`α = ${a3} × 10⁻⁶ /°C`};
  const L4=pick([50,100,200]), T4=pick([10,20,30,40]), d4=23*L4*T4/1000;
  const q4={q:tx('q4',{L:L4,d:fmt(d4)}),steps:['ΔT = ΔL ÷ (α × L)',`ΔT = ${fmt(d4/1000,6)} ÷ (23 × 10⁻⁶ × ${L4})`],ans:`ΔT = ${T4} °C`};
  if(r.mo===1){ cur.q=tx('q1a',{L:fmt(p.L),a:fmt(p.a),dT:fmt(p.dT)}); cur.steps=['ΔA = β × A × ΔT, β = 2α',`A = ${fmt(p.L)}² = ${fmt(r.A,4)} m²`,`ΔA = 2 × ${fmt(p.a)} × 10⁻⁶ × ${fmt(r.A,4)} × ${fmt(p.dT)}`]; cur.ans=`ΔA = ${af(r.dA)}`; }
  if(r.mo===2){ cur.q=tx('q1v',{V:vf(r.V),a:fmt(p.a),dT:fmt(p.dT)}); cur.steps=['ΔV = γ × V × ΔT',`ΔV = ${fmt(p.a)} × 10⁻⁶ × ${vf(r.V)} × ${fmt(p.dT)}`]; cur.ans=`ΔV = ${vf(r.dV)}`; }
  const c5=pick([37,100,-40,25,-10]);
  const q5={q:tx('q5',{c:c5}),steps:['°F = 9/5 × °C + 32',`°F = 1.8 × ${c5} + 32 = ${fmt(1.8*c5+32)}`,`K = °C + 273.15 = ${fmt(c5+273.15)}`],ans:`${fmt(1.8*c5+32)} °F, ${fmt(c5+273.15)} K`};
  const L6=pick([1,2,3]), T6=pick([50,100]), dA6=2*12e-6*L6*L6*T6;
  const q6={q:tx('q6',{L:L6,dT:T6}),steps:['ΔA = 2α × A × ΔT',`ΔA = 2 × 12 × 10⁻⁶ × ${L6*L6} × ${T6} = ${fmt(dA6,6)} m²`],ans:`ΔA = ${fmt(dA6*1e4)} cm²`};
  const V7=pick([40,50,60]), T7=pick([10,15,20]);
  const q7={q:tx('q7',{V:V7,dT:T7}),steps:['ΔV = γ × V × ΔT',`ΔV = 950 × 10⁻⁶ × ${V7} × ${T7} = ${fmt(950e-6*V7*T7,4)} L`],ans:`ΔV = ${fmt(950e-3*V7*T7)} mL`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const K=x.KW; let av=null, mo=moi(x.p.mo), vs=x.byKind('volume');
  if(x.has(q,K.marea||[])){ mo=1; setP('mo',MO[1],tx('und.area')); } else if(x.has(q,K.mvol||[])||vs.length){ mo=2; setP('mo',MO[2],tx('und.vol')); }
  const sci=/(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*10\s*\^?\s*[-−⁻]\s*6/.exec(q)||/(?:α|alpha)\s*=?\s*(\d+(?:\.\d+)?)/.exec(q);
  if(sci){ av=+sci[1]; nums.forEach(n=>{ if(!n.kind&&(n.v===av||n.v===10||Math.abs(n.v)===6)) n.kind='used'; }); setP('a',av); }
  else { let mat=null, at=1e9; Object.keys(MAT).forEach(k=>{ (K['m'+k]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&i<at){ at=i; mat=k; } }); });
    if(x.has(q,K.mpetrol||[])) setP('a',950,tx('und.petrol')); else if(x.has(q,K.mmerc||[])) setP('a',182,tx('und.merc'));
    else if(mat){ const a=mo===2?3*MAT[mat]:MAT[mat]; setP('a',a,tx('und.mat',{w:tx('mat.'+mat),a})); } }
  const temps=[];
  nums.forEach(n=>{ if(n.kind==='used') return; const a=after(x,n);
    if(/^(°\s*c|℃|celsius|grados)/.test(a)||n.kind==='angle'||x.has(a.slice(0,14),K.temp||[])){ temps.push(n.v); n.kind=n.kind||'used'; } });
  if(temps.length>=2) setP('dT',Math.abs(temps[1]-temps[0]),tx('und.dT',{T1:fmt(temps[0]),T2:fmt(temps[1]),d:fmt(Math.abs(temps[1]-temps[0]))}));
  else if(temps.length===1) setP('dT',temps[0]);
  const cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ|centímetro)/.exec(q), km=/(\d+(?:\.\d+)?)\s*(km|किमी|किलोमीटर|కి\.మీ|కిలోమీటర్|கி\.மீ|கிலோமீட்டர்|ಕಿ\.ಮೀ|ಕಿಲೋಮೀಟರ್|kilómetro)/.exec(q);
  if(cm){ setP('L',+cm[1]/100); nums.filter(n=>!n.kind&&n.v===+cm[1]).forEach(n=>n.kind='used'); }
  else if(km){ setP('L',+km[1]*1000); nums.filter(n=>n.v===+km[1]).forEach(n=>n.kind='used'); }
  else { const ls=x.byKind('length'); if(ls[0]) setP('L',ls[0].v*ls[0].f); }
  if(vs[0]){ const V=vs[0].v*vs[0].f*1e-6; setP('L',+Math.cbrt(V).toFixed(4),tx('und.V',{V:vf(V)})); }
},
tests:[
  ["en","railway track: 13 m steel rails, the temperature rises by 40 °C, thermal expansion","rail",{"L":13,"a":12,"dT":40}],
  ["en","bridge expansion joint: a 100 m steel deck heats up by 40 °C","bridge",{"L":100,"a":12,"dT":40}],
  ["en","an aluminium power line 200 m between poles sags as it warms by 30 °C in summer","wire",{"L":200,"a":23,"dT":30}],
  ["en","tight jar lid: an 8 cm aluminium lid in hot water, 50 °C warmer","jar",{"L":0.08,"a":23,"dT":50}],
  ["en","linear expansion of a 25 m steel train track from 10 °C to 50 °C","rail",{"L":25,"a":12,"dT":40}],
  ["es","vía del tren: rieles de acero de 13 m, la temperatura sube 40 °C, dilatación térmica","rail",{"L":13,"a":12,"dT":40}],
  ["es","tapa de frasco apretada: tapa de aluminio de 8 cm en agua caliente, 50 °C más","jar",{"L":0.08,"a":23,"dT":50}],
  ["hi","रेल की पटरी: 13 मीटर स्टील की पटरियाँ, ताप 40 डिग्री बढ़ता है, तापीय प्रसार","rail",{"L":13,"a":12,"dT":40}],
  ["hi","बिजली का तार 200 मीटर ऐलुमिनियम, गर्मी में 30 डिग्री गरम होकर झूलता है","wire",{"L":200,"a":23,"dT":30}],
  ["te","వంతెన విస్తరణ కీలు: 100 మీటర్ల ఉక్కు వంతెన 40 డిగ్రీలు వేడెక్కితే ఉష్ణ వ్యాకోచం","bridge",{"L":100,"a":12,"dT":40}],
  ["te","జాడీ మూత బిగుసుకుంది: 8 cm అల్యూమినియం మూత వేడి నీటిలో 50 డిగ్రీలు","jar",{"L":0.08,"a":23,"dT":50}],
  ["ta","200 மீட்டர் அலுமினிய மின்கம்பி கோடையில் 30 டிகிரி சூடாகி தொய்கிறது, வெப்ப விரிவு","wire",{"L":200,"a":23,"dT":30}],
  ["ta","ரயில் தண்டவாளம் 13 மீட்டர் எஃகு, வெப்பநிலை 40 டிகிரி உயர்கிறது","rail",{"L":13,"a":12,"dT":40}],
  ["kn","ಬಿಸಿ ನೀರಿನಲ್ಲಿ 8 cm ಅಲ್ಯೂಮಿನಿಯಂ ಜಾಡಿಯ ಮುಚ್ಚಳ 50 ಡಿಗ್ರಿ ಬಿಸಿಯಾಗುತ್ತದೆ","jar",{"L":0.08,"a":23,"dT":50}],
  ["kn","ಸೇತುವೆಯ ವಿಸ್ತರಣಾ ಕೀಲು: 100 ಮೀಟರ್ ಉಕ್ಕಿನ ಸೇತುವೆ 40 ಡಿಗ್ರಿ ಬಿಸಿಯಾಗುತ್ತದೆ","bridge",{"L":100,"a":12,"dT":40}],
  ["en","area expansion of a 2 m steel roof sheet heated by 40 °C in the sun","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["en","volume expansion: a 64 L fuel tank full of petrol warms by 20 °C","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["en","volume expansion of mercury in a clinical thermometer, 1 mL bulb, warms by 5 °C","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["es","dilatación superficial de una lámina de acero de 2 m del techo que se calienta 40 °C","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["es","dilatación cúbica: tanque de 64 L de gasolina que se calienta 20 °C","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["es","termómetro clínico de mercurio: bulbo de 1 mL que se calienta 5 °C, dilatación cúbica","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["hi","क्षेत्रीय प्रसार: 2 मीटर स्टील की छत की चादर धूप में 40 डिग्री गरम","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["hi","आयतन प्रसार: 64 L पेट्रोल की टंकी 20 डिग्री गरम होती है","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["hi","डॉक्टरी थर्मामीटर में पारे का आयतन प्रसार, 1 mL बल्ब, 5 डिग्री गरम","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["te","విస్తీర్ణ వ్యాకోచం: 2 మీటర్ ఉక్కు పైకప్పు రేకు ఎండలో 40 డిగ్రీలు వేడెక్కింది","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["te","ఘనపరిమాణ వ్యాకోచం: 64 L పెట్రోలు ట్యాంకు 20 డిగ్రీలు వేడెక్కింది","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["te","వైద్య ఉష్ణమాపకంలో పాదరసం ఘనపరిమాణ వ్యాకోచం, 1 mL బల్బు, 5 డిగ్రీలు","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["ta","பரப்பு விரிவு: 2 மீட்டர் எஃகுக் கூரைத் தகடு வெயிலில் 40 டிகிரி சூடாகிறது","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["ta","பரும விரிவு: 64 L பெட்ரோல் தொட்டி 20 டிகிரி சூடாகிறது","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["ta","மருத்துவ வெப்பநிலைமானியில் பாதரசத்தின் பரும விரிவு, 1 mL குமிழ், 5 டிகிரி","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["kn","ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ: 2 ಮೀಟರ್ ಉಕ್ಕಿನ ಚಾವಣಿ ಹಾಳೆ ಬಿಸಿಲಿನಲ್ಲಿ 40 ಡಿಗ್ರಿ ಬಿಸಿಯಾಗುತ್ತದೆ","sheet",{"L":2,"a":12,"dT":40,"mo":"ΔA = 2αAΔT"}],
  ["kn","ಗಾತ್ರ ವಿಸ್ತರಣೆ: 64 L ಪೆಟ್ರೋಲ್ ಟ್ಯಾಂಕ್ 20 ಡಿಗ್ರಿ ಬಿಸಿಯಾಗುತ್ತದೆ","fuel",{"L":0.4,"a":950,"dT":20,"mo":"ΔV = γVΔT"}],
  ["kn","ವೈದ್ಯಕೀಯ ಉಷ್ಣಮಾಪಕದಲ್ಲಿ ಪಾದರಸದ ಗಾತ್ರ ವಿಸ್ತರಣೆ, 1 mL ಬಲ್ಬ್, 5 ಡಿಗ್ರಿ","thermo",{"L":0.01,"a":182,"dT":5,"mo":"ΔV = γVΔT"}],
  ["en","laboratory thermometer in a beaker of water heated by 50 °C","lab",{"dT":50,"mo":"ΔV = γVΔT"}],
  ["es","termómetro de laboratorio en un vaso con agua que se calienta 50 °C","lab",{"dT":50,"mo":"ΔV = γVΔT"}],
  ["hi","प्रयोगशाला थर्मामीटर बीकर के पानी में, 50 डिग्री गरम","lab",{"dT":50,"mo":"ΔV = γVΔT"}],
  ["te","ప్రయోగశాల ఉష్ణమాపకం బీకరు నీటిలో, 50 డిగ్రీలు వేడి","lab",{"dT":50,"mo":"ΔV = γVΔT"}],
  ["ta","ஆய்வக வெப்பநிலைமானி முகவையில் உள்ள நீரில், 50 டிகிரி சூடு","lab",{"dT":50,"mo":"ΔV = γVΔT"}],
  ["kn","ಪ್ರಯೋಗಾಲಯದ ಉಷ್ಣಮಾಪಕ ಬೀಕರಿನ ನೀರಿನಲ್ಲಿ, 50 ಡಿಗ್ರಿ ಬಿಸಿ","lab",{"dT":50,"mo":"ΔV = γVΔT"}]
],
i18n:{
 en:{
  "name":"Thermal Expansion",
  "ex.lab":"🧪 Laboratory thermometer","o.lab":"mercury bulb","t4.lab":"A lab thermometer reads from about −10 °C to 110 °C and has no kink, so the liquid falls back at once; read it while it is still in the water, with your eye level with the top of the liquid. Here the mercury grows by {dV}.","t3.lab":"Ask: why can a lab thermometer not be used to take a fever reading, and why can a clinical thermometer not be put in boiling water?","t7":"Touch can mislead: put one hand in cold water and the other in hot water, then both in lukewarm water. The same water feels warm to one hand and cool to the other, so we use a thermometer.","t8":"Digital thermometers show the number on a screen, have no mercury and are safer. Mercury is poisonous: if a mercury thermometer breaks, do not touch the beads; tell an adult. Wash and dry a clinical thermometer before and after use.","c.labt":"lab thermometer","c.nokink":"no kink","c.clin":"clinical","c.kink":"kink keeps the reading",
  "fsub":"ΔL = increase in length · α = coefficient of linear expansion (per °C) · L = original length · ΔT = temperature rise (°C)",
  "idea":"Most solids get a little longer when they warm up, because their particles vibrate more and push each other slightly apart. The growth is tiny but adds up over long rails, bridges and wires, so engineers leave gaps.",
  "p.L":"original length L","p.a":"expansion coefficient α","p.dT":"temperature rise ΔT",
  "ex.rail":"🛤️ Gaps in railway tracks","ex.bridge":"🌉 Bridge expansion joints","ex.wire":"⚡ Power lines sagging in summer","ex.jar":"🫙 Tight jar lid in warm water",
  "o.rail":"steel rail","o.bridge":"steel bridge deck","o.wire":"aluminium power line","o.jar":"aluminium jar lid",
  "v.dL":"increase in length ΔL","v.Ln":"new length L + ΔL","v.per":"growth of each metre","v.glass":"growth of the glass rim (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm.",
  "t2":"Each metre grows by {per} mm. Twice the length, or twice the temperature rise, gives twice the growth: {mm2} mm.",
  "t3.rail":"Ask: what would happen to rails laid end to end with no gaps on a very hot afternoon?",
  "t3.bridge":"Ask: where on a flyover have you seen the metal teeth of a joint, and why are they there?",
  "t3.wire":"Ask: why are power lines put up with some slack in summer, and why do they look tighter in winter?",
  "t3.jar":"Ask: why does running hot water over a metal lid help to open a tight glass jar?",
  "t4.rail":"Each rail grows by {mm} mm, so a gap is left between rails. Many modern tracks are welded into long rails held so tightly that they cannot move; the stress is planned for.",
  "t4.bridge":"The deck grows by {mm} mm, so it sits on rollers or sliding bearings and the joint opens and closes with the seasons.",
  "t4.wire":"The wire grows by {mm} mm, so it sags lower in summer. Too tight in winter and it could snap; too loose in summer and it could touch trees. Never go near fallen power lines.",
  "t4.jar":"The metal lid grows by {mm} mm while the glass rim grows less, so the lid loosens by about {g} mm, just enough to turn. Hold the jar with a cloth: it is hot.",
  "q1":"On the board: a {o} {L} m long (α = {a} × 10⁻⁶ /°C) warms by {dT} °C. How much longer does it get?",
  "q2":"A steel rail is {L} m long (α = 12 × 10⁻⁶ /°C). On a hot day it warms by {dT} °C. How much does it grow?",
  "q3":"A {L} m metal rod grows by {d} mm when it is heated by {dT} °C. What is its coefficient of linear expansion α?",
  "q4":"An aluminium power line {L} m long (α = 23 × 10⁻⁶ /°C) grows by {d} mm. By how much did its temperature rise?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"steel","mat.concrete":"concrete","mat.copper":"copper","mat.brass":"brass","mat.alu":"aluminium","mat.glass":"glass",
  "c.gap":"gap","c.joint":"expansion joint","c.sag":"sag","c.lid":"metal lid","c.cold":"cold","c.hot":"hot","c.big":"growth drawn much larger",
  "p.mo":"kind of expansion","ex.sheet":"🏠 Metal roof sheets in the sun","ex.fuel":"⛽ Fuel tank filled to the brim","ex.thermo":"🌡️ Clinical thermometer","o.sheet":"steel roof sheet","o.fuel":"cube of petrol","o.thermo":"mercury bulb","v.A":"area A = L²","v.dA":"increase in area ΔA","v.dF":"temperature rise","v.V":"volume V = L³","v.dV":"increase in volume ΔV","v.rise":"rise in a 0.05 mm² bore","t5":"Thermometers use this expansion: mercury or alcohol rising in a thin tube. Scales: T(K) = T(°C) + 273.15 and T(°F) = 9/5 × T(°C) + 32, so a rise of {dT} °C is {dT} K or {dF} °F.","t6":"Heat is energy that flows because of a temperature difference; temperature tells how hot a body is. Things touching each other end up at the same temperature: that is what a thermometer reads.","a1":"Area expansion: ΔA = β × A × ΔT with β = 2α. The {L} m × {L} m sheet ({A} m²) grows by {dA}.","a2":"Every length grows by the same fraction, so a hole in a metal plate also gets bigger, just as if it were filled with the metal.","a3":"Ask: why is an iron ring heated before it is slipped onto a cart wheel? (It expands, slides on, then shrinks tight as it cools.)","b1":"Volume expansion: ΔV = γ × V × ΔT = {dV} for V = {V}. For a solid γ = 3α ({a3} × 10⁻⁶ /°C here); liquids expand 10 to 100 times more than solids.","b2":"Water is odd: from 0 °C to 4 °C it shrinks, so it is densest at 4 °C. Ponds freeze from the top and fish live on in the water below.","b3":"Gases expand the most: at constant pressure γ = 1/T, about 3660 × 10⁻⁶ /°C at 0 °C (Charles's law).","t3.sheet":"Ask: why are the screws of metal roof sheets put in slotted holes? (So a sheet can slide as it grows in the sun instead of buckling.)","t4.sheet":"In the midday sun each sheet's area grows by {dA}; over a whole roof that is why metal roofs creak as they warm and cool.","t3.fuel":"Ask: why should a fuel tank not be filled to the brim on a cold morning? (The petrol expands as it warms and spills.)","t4.fuel":"Petrol's γ is about 950 × 10⁻⁶ /°C, so {V} of fuel grows by {dV}, while the steel tank grows far less.","t3.thermo":"Ask: why is the tube of a thermometer so thin? (A tiny change in volume becomes a long rise that is easy to read.)","t4.thermo":"The mercury grows by only {dV}, but in a bore of 0.05 mm² it climbs {rise} mm: that is how a clinical thermometer measures temperature.","c.sheet":"sheets grow in the sun","c.spill":"overflow","c.bore":"thin bore","q1a":"On the board: a square sheet of side {L} m (α = {a} × 10⁻⁶ /°C) warms by {dT} °C. By how much does its area increase?","q1v":"On the board: a volume V = {V} (γ = {a} × 10⁻⁶ /°C) warms by {dT} °C. By how much does its volume increase?","q5":"Convert {c} °C to the Fahrenheit and Kelvin scales.","q6":"A square steel plate of side {L} m (α = 12 × 10⁻⁶ /°C) is heated by {dT} °C. Find the increase in its area.","q7":"A {V} L fuel tank is filled to the brim with petrol (γ = 950 × 10⁻⁶ /°C) at dawn. How much spills when it warms by {dT} °C? (Ignore the tank's own expansion.)","und.area":"area expansion","und.vol":"volume expansion","und.V":"V = {V}","und.petrol":"petrol → γ = 950 × 10⁻⁶ /°C","und.merc":"mercury → γ = 182 × 10⁻⁶ /°C"
 },
 es:{
  "name":"Dilatación térmica",
  "ex.lab":"🧪 Termómetro de laboratorio","o.lab":"bulbo de mercurio","t4.lab":"Un termómetro de laboratorio mide de unos −10 °C a 110 °C y no tiene estrangulamiento, así que el líquido baja enseguida; léelo dentro del agua, con el ojo a la altura del extremo del líquido. Aquí el mercurio crece {dV}.","t3.lab":"Pregunta: ¿por qué no sirve un termómetro de laboratorio para medir la fiebre, y por qué no se pone un termómetro clínico en agua hirviendo?","t7":"El tacto engaña: mete una mano en agua fría y la otra en agua caliente, y luego las dos en agua tibia. La misma agua se siente caliente en una mano y fría en la otra; por eso usamos un termómetro.","t8":"Los termómetros digitales muestran el número en una pantalla, no llevan mercurio y son más seguros. El mercurio es venenoso: si se rompe un termómetro de mercurio, no toques las gotitas y avisa a un adulto. Lava y seca el termómetro clínico antes y después de usarlo.","c.labt":"de laboratorio","c.nokink":"sin estrangulamiento","c.clin":"clínico","c.kink":"el estrangulamiento guarda la lectura",
  "fsub":"ΔL = aumento de longitud · α = coeficiente de dilatación lineal (por °C) · L = longitud inicial · ΔT = aumento de temperatura (°C)",
  "idea":"Casi todos los sólidos se alargan un poco al calentarse, porque sus partículas vibran más y se separan ligeramente. El aumento es muy pequeño, pero se nota en rieles, puentes y cables largos, por eso los ingenieros dejan juntas.",
  "p.L":"longitud inicial L","p.a":"coeficiente de dilatación α","p.dT":"aumento de temperatura ΔT",
  "ex.rail":"🛤️ Juntas en las vías del tren","ex.bridge":"🌉 Juntas de dilatación de un puente","ex.wire":"⚡ Cables eléctricos que cuelgan en verano","ex.jar":"🫙 Tapa de frasco apretada en agua tibia",
  "o.rail":"riel de acero","o.bridge":"tablero de puente de acero","o.wire":"cable eléctrico de aluminio","o.jar":"tapa de aluminio",
  "v.dL":"aumento de longitud ΔL","v.Ln":"nueva longitud L + ΔL","v.per":"aumento de cada metro","v.glass":"aumento del borde de vidrio (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm.",
  "t2":"Cada metro crece {per} mm. El doble de longitud, o el doble de aumento de temperatura, da el doble de dilatación: {mm2} mm.",
  "t3.rail":"Pregunta: ¿qué pasaría con rieles colocados sin juntas en una tarde muy calurosa?",
  "t3.bridge":"Pregunta: ¿dónde has visto los dientes metálicos de una junta en un puente, y para qué sirven?",
  "t3.wire":"Pregunta: ¿por qué los cables eléctricos se tienden algo flojos en verano, y por qué se ven más tensos en invierno?",
  "t3.jar":"Pregunta: ¿por qué ayuda echar agua caliente sobre una tapa de metal para abrir un frasco de vidrio?",
  "t4.rail":"Cada riel crece {mm} mm, por eso se deja una junta entre rieles. Muchas vías modernas se sueldan en rieles largos sujetos con tanta fuerza que no se pueden mover; la tensión está calculada.",
  "t4.bridge":"El tablero crece {mm} mm, así que se apoya en rodillos o apoyos deslizantes y la junta se abre y se cierra según la estación.",
  "t4.wire":"El cable crece {mm} mm, así que cuelga más en verano. Muy tenso en invierno podría romperse; muy flojo en verano podría tocar árboles. Nunca te acerques a cables caídos.",
  "t4.jar":"La tapa de metal crece {mm} mm y el borde de vidrio menos, así que la tapa se afloja unos {g} mm, lo justo para girarla. Sujeta el frasco con un paño: está caliente.",
  "q1":"En la pizarra: un {o} de {L} m (α = {a} × 10⁻⁶ /°C) se calienta {dT} °C. ¿Cuánto se alarga?",
  "q2":"Un riel de acero mide {L} m (α = 12 × 10⁻⁶ /°C). En un día caluroso se calienta {dT} °C. ¿Cuánto crece?",
  "q3":"Una barra de metal de {L} m crece {d} mm al calentarla {dT} °C. ¿Cuál es su coeficiente de dilatación lineal α?",
  "q4":"Un cable eléctrico de aluminio de {L} m (α = 23 × 10⁻⁶ /°C) crece {d} mm. ¿Cuánto subió su temperatura?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"acero","mat.concrete":"hormigón","mat.copper":"cobre","mat.brass":"latón","mat.alu":"aluminio","mat.glass":"vidrio",
  "c.gap":"junta","c.joint":"junta de dilatación","c.sag":"flecha","c.lid":"tapa de metal","c.cold":"frío","c.hot":"caliente","c.big":"dilatación dibujada mucho mayor",
  "p.mo":"tipo de dilatación","ex.sheet":"🏠 Láminas de techo al sol","ex.fuel":"⛽ Tanque de gasolina lleno hasta el borde","ex.thermo":"🌡️ Termómetro clínico","o.sheet":"lámina de acero del techo","o.fuel":"cubo de gasolina","o.thermo":"bulbo de mercurio","v.A":"área A = L²","v.dA":"aumento de área ΔA","v.dF":"subida de temperatura","v.V":"volumen V = L³","v.dV":"aumento de volumen ΔV","v.rise":"subida en un capilar de 0.05 mm²","t5":"Los termómetros usan esta dilatación: mercurio o alcohol que sube por un tubo fino. Escalas: T(K) = T(°C) + 273.15 y T(°F) = 9/5 × T(°C) + 32, así que una subida de {dT} °C es {dT} K o {dF} °F.","t6":"El calor es energía que fluye por una diferencia de temperatura; la temperatura dice cuán caliente está un cuerpo. Los cuerpos en contacto acaban a la misma temperatura: eso es lo que lee un termómetro.","a1":"Dilatación superficial: ΔA = β × A × ΔT con β = 2α. La lámina de {L} m × {L} m ({A} m²) crece {dA}.","a2":"Todas las longitudes crecen en la misma fracción, así que un agujero en una placa de metal también se agranda, como si estuviera lleno de metal.","a3":"Pregunta: ¿por qué se calienta un aro de hierro antes de colocarlo en la rueda de una carreta? (Se dilata, entra y luego se ajusta al enfriarse.)","b1":"Dilatación cúbica: ΔV = γ × V × ΔT = {dV} para V = {V}. En un sólido γ = 3α ({a3} × 10⁻⁶ /°C aquí); los líquidos se dilatan de 10 a 100 veces más que los sólidos.","b2":"El agua es rara: de 0 °C a 4 °C se contrae, así que es más densa a 4 °C. Los estanques se congelan por arriba y los peces viven en el agua de abajo.","b3":"Los gases se dilatan más: a presión constante γ = 1/T, unos 3660 × 10⁻⁶ /°C a 0 °C (ley de Charles).","t3.sheet":"Pregunta: ¿por qué los tornillos de las láminas de techo van en agujeros alargados? (Para que la lámina se deslice al crecer al sol en vez de doblarse.)","t4.sheet":"Con el sol del mediodía el área de cada lámina crece {dA}; en todo un techo, por eso crujen los techos de metal al calentarse y enfriarse.","t3.fuel":"Pregunta: ¿por qué no se debe llenar el tanque hasta el borde en una mañana fría? (La gasolina se dilata al calentarse y se derrama.)","t4.fuel":"La γ de la gasolina es unos 950 × 10⁻⁶ /°C, así que {V} de combustible crecen {dV}, mientras el tanque de acero crece mucho menos.","t3.thermo":"Pregunta: ¿por qué es tan fino el tubo de un termómetro? (Un cambio diminuto de volumen se vuelve una subida larga y fácil de leer.)","t4.thermo":"El mercurio crece solo {dV}, pero en un capilar de 0.05 mm² sube {rise} mm: así mide la temperatura un termómetro clínico.","c.sheet":"las láminas crecen al sol","c.spill":"se derrama","c.bore":"capilar fino","q1a":"En la pizarra: una lámina cuadrada de {L} m de lado (α = {a} × 10⁻⁶ /°C) se calienta {dT} °C. ¿Cuánto aumenta su área?","q1v":"En la pizarra: un volumen V = {V} (γ = {a} × 10⁻⁶ /°C) se calienta {dT} °C. ¿Cuánto aumenta su volumen?","q5":"Convierte {c} °C a las escalas Fahrenheit y Kelvin.","q6":"Una placa cuadrada de acero de {L} m de lado (α = 12 × 10⁻⁶ /°C) se calienta {dT} °C. Halla el aumento de su área.","q7":"Un tanque de {V} L se llena hasta el borde con gasolina (γ = 950 × 10⁻⁶ /°C) al amanecer. ¿Cuánto se derrama al calentarse {dT} °C? (Ignora la dilatación del tanque.)","und.area":"dilatación superficial","und.vol":"dilatación cúbica","und.V":"V = {V}","und.petrol":"gasolina → γ = 950 × 10⁻⁶ /°C","und.merc":"mercurio → γ = 182 × 10⁻⁶ /°C"
 },
 hi:{
  "name":"तापीय प्रसार",
  "ex.lab":"🧪 प्रयोगशाला तापमापी","o.lab":"पारे का बल्ब","t4.lab":"प्रयोगशाला तापमापी लगभग −10 °C से 110 °C तक पढ़ता है और इसमें मोड़ (किंक) नहीं होता, इसलिए द्रव तुरंत नीचे आ जाता है; इसे पानी में रखे-रखे ही पढ़िए, आँख द्रव के सिरे की सीध में रखकर। यहाँ पारा {dV} बढ़ता है।","t3.lab":"पूछिए: प्रयोगशाला तापमापी से बुखार क्यों नहीं नापते, और डॉक्टरी तापमापी को उबलते पानी में क्यों नहीं डालते?","t7":"छूकर पता करना धोखा दे सकता है: एक हाथ ठंडे पानी में और दूसरा गरम पानी में रखिए, फिर दोनों को गुनगुने पानी में डालिए। एक ही पानी एक हाथ को गरम और दूसरे को ठंडा लगता है; इसलिए हम तापमापी का उपयोग करते हैं।","t8":"अंकीय (डिजिटल) तापमापी पर्दे पर संख्या दिखाता है, उसमें पारा नहीं होता और वह अधिक सुरक्षित है। पारा ज़हरीला है: पारे वाला तापमापी टूट जाए तो बूँदों को मत छुइए, किसी बड़े को बताइए। डॉक्टरी तापमापी को उपयोग से पहले और बाद में धोकर सुखाइए।","c.labt":"प्रयोगशाला तापमापी","c.nokink":"मोड़ नहीं","c.clin":"डॉक्टरी","c.kink":"मोड़ पाठ्यांक रोकता है",
  "fsub":"ΔL = लंबाई में वृद्धि · α = रेखीय प्रसार गुणांक (प्रति °C) · L = प्रारंभिक लंबाई · ΔT = ताप में वृद्धि (°C)",
  "idea":"अधिकतर ठोस गरम होने पर थोड़े लंबे हो जाते हैं, क्योंकि उनके कण ज़्यादा कंपन करते हैं और एक-दूसरे को थोड़ा दूर धकेलते हैं। यह वृद्धि बहुत छोटी होती है, पर लंबी पटरियों, पुलों और तारों में जुड़कर बड़ी हो जाती है, इसलिए इंजीनियर जगह छोड़ते हैं।",
  "p.L":"प्रारंभिक लंबाई L","p.a":"प्रसार गुणांक α","p.dT":"ताप में वृद्धि ΔT",
  "ex.rail":"🛤️ रेल की पटरियों के बीच जगह","ex.bridge":"🌉 पुल के प्रसार जोड़","ex.wire":"⚡ गर्मी में झूलते बिजली के तार","ex.jar":"🫙 गरम पानी में कसा ढक्कन",
  "o.rail":"स्टील की पटरी","o.bridge":"स्टील का पुल","o.wire":"ऐलुमिनियम का बिजली का तार","o.jar":"ऐलुमिनियम का ढक्कन",
  "v.dL":"लंबाई में वृद्धि ΔL","v.Ln":"नई लंबाई L + ΔL","v.per":"हर मीटर की वृद्धि","v.glass":"काँच के मुँह की वृद्धि (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm।",
  "t2":"हर मीटर {per} mm बढ़ता है। दोगुनी लंबाई या दोगुनी ताप वृद्धि से दोगुना प्रसार होता है: {mm2} mm।",
  "t3.rail":"पूछिए: बहुत गरम दोपहर में बिना जगह छोड़े बिछाई पटरियों का क्या होगा?",
  "t3.bridge":"पूछिए: फ़्लाईओवर पर आपने धातु के दाँतों वाला जोड़ कहाँ देखा है, और वह क्यों है?",
  "t3.wire":"पूछिए: गर्मी में बिजली के तार ढीले क्यों लगाए जाते हैं, और सर्दी में वे कसे हुए क्यों दिखते हैं?",
  "t3.jar":"पूछिए: धातु के ढक्कन पर गरम पानी डालने से काँच का कसा डिब्बा क्यों खुल जाता है?",
  "t4.rail":"हर पटरी {mm} mm बढ़ती है, इसलिए पटरियों के बीच जगह छोड़ी जाती है। कई आधुनिक पटरियाँ वेल्ड करके इतनी कसकर बाँधी जाती हैं कि हिल न सकें; उनका तनाव पहले से गिना जाता है।",
  "t4.bridge":"पुल का ऊपरी भाग {mm} mm बढ़ता है, इसलिए वह रोलरों या सरकने वाले आधारों पर टिका होता है और जोड़ मौसम के साथ खुलता-बंद होता है।",
  "t4.wire":"तार {mm} mm बढ़ता है, इसलिए गर्मी में ज़्यादा झूलता है। सर्दी में बहुत कसा हो तो टूट सकता है; गर्मी में बहुत ढीला हो तो पेड़ों को छू सकता है। गिरे हुए बिजली के तारों के पास कभी न जाएँ।",
  "t4.jar":"धातु का ढक्कन {mm} mm बढ़ता है जबकि काँच का मुँह कम, इसलिए ढक्कन लगभग {g} mm ढीला हो जाता है, घुमाने भर को। डिब्बे को कपड़े से पकड़ें: वह गरम है।",
  "q1":"बोर्ड पर: {L} m लंबी {o} (α = {a} × 10⁻⁶ /°C) {dT} °C गरम होती है। वह कितनी लंबी हो जाती है?",
  "q2":"स्टील की एक पटरी {L} m लंबी है (α = 12 × 10⁻⁶ /°C)। गरम दिन में वह {dT} °C गरम होती है। वह कितनी बढ़ती है?",
  "q3":"{L} m की धातु की छड़ {dT} °C गरम करने पर {d} mm बढ़ती है। उसका रेखीय प्रसार गुणांक α कितना है?",
  "q4":"{L} m लंबा ऐलुमिनियम का बिजली का तार (α = 23 × 10⁻⁶ /°C) {d} mm बढ़ता है। उसका ताप कितना बढ़ा?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"स्टील","mat.concrete":"कंक्रीट","mat.copper":"ताँबा","mat.brass":"पीतल","mat.alu":"ऐलुमिनियम","mat.glass":"काँच",
  "c.gap":"खाली जगह","c.joint":"प्रसार जोड़","c.sag":"झोल","c.lid":"धातु का ढक्कन","c.cold":"ठंडा","c.hot":"गरम","c.big":"वृद्धि बहुत बड़ी करके दिखाई",
  "p.mo":"प्रसार का प्रकार","ex.sheet":"🏠 धूप में धातु की छत की चादरें","ex.fuel":"⛽ ऊपर तक भरी ईंधन टंकी","ex.thermo":"🌡️ डॉक्टरी थर्मामीटर","o.sheet":"स्टील की छत की चादर","o.fuel":"पेट्रोल का घन","o.thermo":"पारे का बल्ब","v.A":"क्षेत्रफल A = L²","v.dA":"क्षेत्रफल में वृद्धि ΔA","v.dF":"ताप में वृद्धि","v.V":"आयतन V = L³","v.dV":"आयतन में वृद्धि ΔV","v.rise":"0.05 mm² की नली में चढ़ाव","t5":"थर्मामीटर इसी प्रसार का उपयोग करते हैं: पतली नली में चढ़ता पारा या ऐल्कोहॉल। पैमाने: T(K) = T(°C) + 273.15 और T(°F) = 9/5 × T(°C) + 32, इसलिए {dT} °C की वृद्धि = {dT} K या {dF} °F।","t6":"ऊष्मा वह ऊर्जा है जो ताप के अंतर के कारण बहती है; ताप बताता है कि वस्तु कितनी गरम है। संपर्क में रखी वस्तुएँ अंत में एक ही ताप पर आ जाती हैं: थर्मामीटर यही पढ़ता है।","a1":"क्षेत्रीय प्रसार: ΔA = β × A × ΔT, जहाँ β = 2α। {L} m × {L} m की चादर ({A} m²) {dA} बढ़ती है।","a2":"हर लंबाई उसी अनुपात में बढ़ती है, इसलिए धातु की प्लेट का छेद भी बड़ा होता है, मानो वह धातु से भरा हो।","a3":"पूछिए: बैलगाड़ी के पहिये पर लोहे का छल्ला चढ़ाने से पहले उसे गरम क्यों करते हैं? (वह फैलकर चढ़ जाता है, फिर ठंडा होकर कसकर बैठ जाता है।)","b1":"आयतन प्रसार: V = {V} के लिए ΔV = γ × V × ΔT = {dV}। ठोस के लिए γ = 3α (यहाँ {a3} × 10⁻⁶ /°C); द्रव ठोसों से 10 से 100 गुना अधिक फैलते हैं।","b2":"पानी अनोखा है: 0 °C से 4 °C तक वह सिकुड़ता है, इसलिए 4 °C पर सबसे घना होता है। तालाब ऊपर से जमते हैं और नीचे के पानी में मछलियाँ जीवित रहती हैं।","b3":"गैसें सबसे अधिक फैलती हैं: स्थिर दाब पर γ = 1/T, 0 °C पर लगभग 3660 × 10⁻⁶ /°C (चार्ल्स का नियम)।","t3.sheet":"पूछिए: छत की धातु की चादरों के पेंच लंबे छेदों में क्यों लगाए जाते हैं? (ताकि धूप में बढ़ती चादर मुड़ने के बजाय खिसक सके।)","t4.sheet":"दोपहर की धूप में हर चादर का क्षेत्रफल {dA} बढ़ता है; पूरी छत पर यही कारण है कि धातु की छतें गरम-ठंडी होते समय चरमराती हैं।","t3.fuel":"पूछिए: ठंडी सुबह ईंधन टंकी ऊपर तक क्यों नहीं भरनी चाहिए? (गरम होने पर पेट्रोल फैलकर बह जाता है।)","t4.fuel":"पेट्रोल का γ लगभग 950 × 10⁻⁶ /°C है, इसलिए {V} ईंधन {dV} बढ़ता है, जबकि स्टील की टंकी बहुत कम बढ़ती है।","t3.thermo":"पूछिए: थर्मामीटर की नली इतनी पतली क्यों होती है? (आयतन का छोटा-सा परिवर्तन लंबे, आसानी से पढ़े जाने वाले चढ़ाव में बदल जाता है।)","t4.thermo":"पारा केवल {dV} बढ़ता है, पर 0.05 mm² की नली में वह {rise} mm चढ़ता है: डॉक्टरी थर्मामीटर ऐसे ही ताप मापता है।","c.sheet":"धूप में चादरें बढ़ती हैं","c.spill":"बहाव","c.bore":"पतली नली","q1a":"बोर्ड पर: {L} m भुजा की वर्गाकार चादर (α = {a} × 10⁻⁶ /°C) {dT} °C गरम होती है। उसका क्षेत्रफल कितना बढ़ेगा?","q1v":"बोर्ड पर: आयतन V = {V} (γ = {a} × 10⁻⁶ /°C) {dT} °C गरम होता है। आयतन कितना बढ़ेगा?","q5":"{c} °C को फ़ारेनहाइट और केल्विन पैमानों में बदलिए।","q6":"{L} m भुजा की स्टील की वर्गाकार प्लेट (α = 12 × 10⁻⁶ /°C) को {dT} °C गरम किया जाता है। उसके क्षेत्रफल में वृद्धि ज्ञात कीजिए।","q7":"{V} L की ईंधन टंकी सुबह पेट्रोल (γ = 950 × 10⁻⁶ /°C) से ऊपर तक भरी जाती है। {dT} °C गरम होने पर कितना पेट्रोल बहेगा? (टंकी का प्रसार छोड़ दीजिए।)","und.area":"क्षेत्रीय प्रसार","und.vol":"आयतन प्रसार","und.V":"V = {V}","und.petrol":"पेट्रोल → γ = 950 × 10⁻⁶ /°C","und.merc":"पारा → γ = 182 × 10⁻⁶ /°C"
 },
 te:{
  "name":"ఉష్ణ వ్యాకోచం",
  "ex.lab":"🧪 ప్రయోగశాల ఉష్ణమాపకం","o.lab":"పాదరసం బల్బు","t4.lab":"ప్రయోగశాల ఉష్ణమాపకం సుమారు −10 °C నుండి 110 °C వరకు చూపిస్తుంది, దానిలో వంపు (కింక్) ఉండదు, కాబట్టి ద్రవం వెంటనే కిందికి దిగుతుంది; దాన్ని నీటిలో ఉంచే చదవండి, కన్ను ద్రవం కొనకు సమానంగా ఉంచి. ఇక్కడ పాదరసం {dV} పెరుగుతుంది.","t3.lab":"అడగండి: ప్రయోగశాల ఉష్ణమాపకంతో జ్వరం ఎందుకు చూడరు, వైద్య ఉష్ణమాపకాన్ని మరిగే నీటిలో ఎందుకు పెట్టరు?","t7":"తాకి చూడటం మోసం చేయవచ్చు: ఒక చేతిని చల్లని నీటిలో, మరో చేతిని వేడి నీటిలో ఉంచి, తర్వాత రెండింటినీ గోరువెచ్చని నీటిలో పెట్టండి. ఒకే నీరు ఒక చేతికి వెచ్చగా, మరో చేతికి చల్లగా అనిపిస్తుంది; అందుకే ఉష్ణమాపకం వాడతాం.","t8":"అంకీయ (డిజిటల్) ఉష్ణమాపకం తెరపై సంఖ్య చూపిస్తుంది, దానిలో పాదరసం ఉండదు, అది సురక్షితం. పాదరసం విషపూరితం: పాదరసం ఉష్ణమాపకం పగిలితే ఆ బిందువులను తాకవద్దు, పెద్దవారికి చెప్పండి. వైద్య ఉష్ణమాపకాన్ని వాడే ముందు, తర్వాత కడిగి ఆరబెట్టండి.","c.labt":"ప్రయోగశాల ఉష్ణమాపకం","c.nokink":"వంపు లేదు","c.clin":"వైద్య","c.kink":"వంపు రీడింగ్‌ను ఆపుతుంది",
  "fsub":"ΔL = పొడవులో పెరుగుదల · α = దైర్ఘ్య వ్యాకోచ గుణకం (ప్రతి °C కి) · L = తొలి పొడవు · ΔT = ఉష్ణోగ్రత పెరుగుదల (°C)",
  "idea":"చాలా ఘనపదార్థాలు వేడెక్కినప్పుడు కొంచెం పొడవవుతాయి, ఎందుకంటే వాటి కణాలు ఎక్కువగా కంపించి ఒకదానినొకటి కొద్దిగా దూరం నెడతాయి. ఈ పెరుగుదల చాలా చిన్నది, కానీ పొడవైన పట్టాలు, వంతెనలు, తీగలలో కలిసి పెద్దదవుతుంది, అందుకే ఇంజనీర్లు ఖాళీలు వదులుతారు.",
  "p.L":"తొలి పొడవు L","p.a":"వ్యాకోచ గుణకం α","p.dT":"ఉష్ణోగ్రత పెరుగుదల ΔT",
  "ex.rail":"🛤️ రైలు పట్టాల మధ్య ఖాళీలు","ex.bridge":"🌉 వంతెన విస్తరణ కీళ్ళు","ex.wire":"⚡ వేసవిలో వేలాడే విద్యుత్ తీగలు","ex.jar":"🫙 వేడి నీటిలో బిగుసుకున్న మూత",
  "o.rail":"ఉక్కు పట్టా","o.bridge":"ఉక్కు వంతెన","o.wire":"అల్యూమినియం విద్యుత్ తీగ","o.jar":"అల్యూమినియం మూత",
  "v.dL":"పొడవులో పెరుగుదల ΔL","v.Ln":"కొత్త పొడవు L + ΔL","v.per":"ప్రతి మీటరు పెరుగుదల","v.glass":"గాజు అంచు పెరుగుదల (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm.",
  "t2":"ప్రతి మీటరు {per} mm పెరుగుతుంది. రెట్టింపు పొడవు లేదా రెట్టింపు ఉష్ణోగ్రత పెరుగుదల రెట్టింపు వ్యాకోచాన్ని ఇస్తుంది: {mm2} mm.",
  "t3.rail":"అడగండి: చాలా వేడి మధ్యాహ్నం ఖాళీలు లేకుండా వేసిన పట్టాలకు ఏమవుతుంది?",
  "t3.bridge":"అడగండి: ఫ్లైఓవర్‌పై లోహపు పళ్ళ కీలును మీరు ఎక్కడ చూశారు, అది ఎందుకు ఉంది?",
  "t3.wire":"అడగండి: వేసవిలో విద్యుత్ తీగలను కొంచెం వదులుగా ఎందుకు కడతారు, చలికాలంలో అవి బిగుతుగా ఎందుకు కనిపిస్తాయి?",
  "t3.jar":"అడగండి: లోహపు మూతపై వేడి నీళ్ళు పోస్తే బిగుసుకున్న గాజు జాడీ ఎందుకు తెరుచుకుంటుంది?",
  "t4.rail":"ప్రతి పట్టా {mm} mm పెరుగుతుంది, అందుకే పట్టాల మధ్య ఖాళీ వదులుతారు. చాలా ఆధునిక పట్టాలను వెల్డ్ చేసి కదలకుండా గట్టిగా బిగిస్తారు; ఆ ఒత్తిడిని ముందే లెక్కిస్తారు.",
  "t4.bridge":"వంతెన {mm} mm పెరుగుతుంది, అందుకే అది రోలర్లు లేదా జారే ఆధారాలపై ఉంటుంది, కీలు రుతువుతో పాటు తెరుచుకుని మూసుకుంటుంది.",
  "t4.wire":"తీగ {mm} mm పెరుగుతుంది, అందుకే వేసవిలో ఎక్కువగా వేలాడుతుంది. చలికాలంలో మరీ బిగుతుగా ఉంటే తెగవచ్చు; వేసవిలో మరీ వదులుగా ఉంటే చెట్లను తాకవచ్చు. తెగిపడిన విద్యుత్ తీగల దగ్గరికి ఎప్పుడూ వెళ్ళకండి.",
  "t4.jar":"లోహపు మూత {mm} mm పెరుగుతుంది, గాజు అంచు తక్కువగా పెరుగుతుంది, కాబట్టి మూత సుమారు {g} mm వదులై తిప్పడానికి వీలవుతుంది. జాడీని గుడ్డతో పట్టుకోండి: అది వేడిగా ఉంటుంది.",
  "q1":"బోర్డుపై: {L} m పొడవైన {o} (α = {a} × 10⁻⁶ /°C) {dT} °C వేడెక్కుతుంది. అది ఎంత పొడవు పెరుగుతుంది?",
  "q2":"ఒక ఉక్కు పట్టా పొడవు {L} m (α = 12 × 10⁻⁶ /°C). వేడి రోజున అది {dT} °C వేడెక్కుతుంది. అది ఎంత పెరుగుతుంది?",
  "q3":"{L} m లోహపు కడ్డీని {dT} °C వేడి చేస్తే {d} mm పెరుగుతుంది. దాని దైర్ఘ్య వ్యాకోచ గుణకం α ఎంత?",
  "q4":"{L} m పొడవైన అల్యూమినియం విద్యుత్ తీగ (α = 23 × 10⁻⁶ /°C) {d} mm పెరుగుతుంది. దాని ఉష్ణోగ్రత ఎంత పెరిగింది?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"ఉక్కు","mat.concrete":"కాంక్రీట్","mat.copper":"రాగి","mat.brass":"ఇత్తడి","mat.alu":"అల్యూమినియం","mat.glass":"గాజు",
  "c.gap":"ఖాళీ","c.joint":"విస్తరణ కీలు","c.sag":"వేలాడడం","c.lid":"లోహపు మూత","c.cold":"చల్లగా","c.hot":"వేడిగా","c.big":"పెరుగుదల పెద్దగా చూపబడింది",
  "p.mo":"వ్యాకోచ రకం","ex.sheet":"🏠 ఎండలో లోహపు పైకప్పు రేకులు","ex.fuel":"⛽ అంచుల వరకు నింపిన ఇంధన ట్యాంకు","ex.thermo":"🌡️ వైద్య ఉష్ణమాపకం","o.sheet":"ఉక్కు పైకప్పు రేకు","o.fuel":"పెట్రోలు ఘనం","o.thermo":"పాదరస బల్బు","v.A":"వైశాల్యం A = L²","v.dA":"వైశాల్యంలో పెరుగుదల ΔA","v.dF":"ఉష్ణోగ్రత పెరుగుదల","v.V":"ఘనపరిమాణం V = L³","v.dV":"ఘనపరిమాణంలో పెరుగుదల ΔV","v.rise":"0.05 mm² నాళంలో ఎక్కుదల","t5":"ఉష్ణమాపకాలు ఈ వ్యాకోచాన్నే వాడతాయి: సన్నని గొట్టంలో ఎక్కే పాదరసం లేదా ఆల్కహాలు. స్కేళ్ళు: T(K) = T(°C) + 273.15, T(°F) = 9/5 × T(°C) + 32, కాబట్టి {dT} °C పెరుగుదల = {dT} K లేదా {dF} °F.","t6":"ఉష్ణోగ్రత తేడా వల్ల ప్రవహించే శక్తి ఉష్ణం; వస్తువు ఎంత వేడిగా ఉందో ఉష్ణోగ్రత చెబుతుంది. తాకి ఉన్న వస్తువులు చివరకు ఒకే ఉష్ణోగ్రతకు వస్తాయి: ఉష్ణమాపకం చదివేది అదే.","a1":"విస్తీర్ణ వ్యాకోచం: ΔA = β × A × ΔT, β = 2α. {L} m × {L} m రేకు ({A} m²) {dA} పెరుగుతుంది.","a2":"ప్రతి పొడవూ అదే భాగంలో పెరుగుతుంది, కాబట్టి లోహపు పలకలోని రంధ్రం కూడా పెద్దదవుతుంది, అది లోహంతో నిండినట్లే.","a3":"అడగండి: ఎడ్లబండి చక్రానికి ఇనుప పట్టా తొడిగే ముందు దాన్ని ఎందుకు వేడి చేస్తారు? (అది వ్యాకోచించి జారి ఎక్కుతుంది, చల్లబడి బిగుతుగా కూర్చుంటుంది.)","b1":"ఘనపరిమాణ వ్యాకోచం: V = {V} కి ΔV = γ × V × ΔT = {dV}. ఘనపదార్థానికి γ = 3α (ఇక్కడ {a3} × 10⁻⁶ /°C); ద్రవాలు ఘనపదార్థాల కంటే 10 నుండి 100 రెట్లు ఎక్కువ వ్యాకోచిస్తాయి.","b2":"నీరు వింతైనది: 0 °C నుండి 4 °C వరకు అది సంకోచిస్తుంది, కాబట్టి 4 °C వద్ద అత్యధిక సాంద్రత. చెరువులు పైనుండి గడ్డకడతాయి, కింది నీటిలో చేపలు బతుకుతాయి.","b3":"వాయువులు అత్యధికంగా వ్యాకోచిస్తాయి: స్థిర పీడనం వద్ద γ = 1/T, 0 °C వద్ద దాదాపు 3660 × 10⁻⁶ /°C (చార్లెస్ నియమం).","t3.sheet":"అడగండి: పైకప్పు లోహపు రేకుల మేకులను పొడవాటి రంధ్రాల్లో ఎందుకు బిగిస్తారు? (ఎండలో పెరిగే రేకు వంగకుండా జారడానికి.)","t4.sheet":"మధ్యాహ్నపు ఎండలో ప్రతి రేకు వైశాల్యం {dA} పెరుగుతుంది; మొత్తం పైకప్పుపై అందుకే లోహపు పైకప్పులు వేడెక్కుతూ చల్లబడుతూ కిర్రుమంటాయి.","t3.fuel":"అడగండి: చల్లని ఉదయం ఇంధన ట్యాంకును అంచుల వరకు ఎందుకు నింపకూడదు? (వేడెక్కగానే పెట్రోలు వ్యాకోచించి పొర్లుతుంది.)","t4.fuel":"పెట్రోలు γ దాదాపు 950 × 10⁻⁶ /°C, కాబట్టి {V} ఇంధనం {dV} పెరుగుతుంది, ఉక్కు ట్యాంకు చాలా తక్కువ పెరుగుతుంది.","t3.thermo":"అడగండి: ఉష్ణమాపకం గొట్టం ఎందుకు అంత సన్నగా ఉంటుంది? (ఘనపరిమాణంలో చిన్న మార్పు సులభంగా చదవగలిగే పొడవైన ఎక్కుదలగా మారుతుంది.)","t4.thermo":"పాదరసం కేవలం {dV} పెరుగుతుంది, కానీ 0.05 mm² నాళంలో {rise} mm ఎక్కుతుంది: వైద్య ఉష్ణమాపకం ఇలాగే ఉష్ణోగ్రత కొలుస్తుంది.","c.sheet":"ఎండలో రేకులు పెరుగుతాయి","c.spill":"పొర్లుతుంది","c.bore":"సన్నని నాళం","q1a":"బోర్డుపై: భుజం {L} m ఉన్న చతురస్ర రేకు (α = {a} × 10⁻⁶ /°C) {dT} °C వేడెక్కుతుంది. దాని వైశాల్యం ఎంత పెరుగుతుంది?","q1v":"బోర్డుపై: ఘనపరిమాణం V = {V} (γ = {a} × 10⁻⁶ /°C) {dT} °C వేడెక్కుతుంది. ఘనపరిమాణం ఎంత పెరుగుతుంది?","q5":"{c} °C ను ఫారెన్‌హీట్, కెల్విన్ స్కేళ్ళలోకి మార్చండి.","q6":"భుజం {L} m ఉన్న ఉక్కు చతురస్ర పలక (α = 12 × 10⁻⁶ /°C) ను {dT} °C వేడి చేశారు. దాని వైశాల్యంలో పెరుగుదల కనుగొనండి.","q7":"{V} L ఇంధన ట్యాంకును తెల్లవారుజామున పెట్రోలుతో (γ = 950 × 10⁻⁶ /°C) అంచుల వరకు నింపారు. {dT} °C వేడెక్కితే ఎంత పొర్లుతుంది? (ట్యాంకు వ్యాకోచాన్ని వదిలేయండి.)","und.area":"విస్తీర్ణ వ్యాకోచం","und.vol":"ఘనపరిమాణ వ్యాకోచం","und.V":"V = {V}","und.petrol":"పెట్రోలు → γ = 950 × 10⁻⁶ /°C","und.merc":"పాదరసం → γ = 182 × 10⁻⁶ /°C"
 },
 ta:{
  "name":"வெப்ப விரிவு",
  "ex.lab":"🧪 ஆய்வக வெப்பநிலைமானி","o.lab":"பாதரசக் குமிழ்","t4.lab":"ஆய்வக வெப்பநிலைமானி சுமார் −10 °C முதல் 110 °C வரை காட்டும், அதில் வளைவு (கிங்க்) இல்லை, எனவே திரவம் உடனே கீழே இறங்கும்; அதை நீரில் வைத்தபடியே, கண்ணைத் திரவ முனைக்கு நேராக வைத்துப் படிக்கவும். இங்கே பாதரசம் {dV} பெருகுகிறது.","t3.lab":"கேளுங்கள்: ஆய்வக வெப்பநிலைமானியால் காய்ச்சலை ஏன் அளப்பதில்லை, மருத்துவ வெப்பநிலைமானியைக் கொதிநீரில் ஏன் வைப்பதில்லை?","t7":"தொட்டுப் பார்ப்பது ஏமாற்றலாம்: ஒரு கையைக் குளிர்நீரிலும் மற்றொன்றைச் சுடுநீரிலும் வைத்து, பிறகு இரண்டையும் வெதுவெதுப்பான நீரில் வைக்கவும். ஒரே நீர் ஒரு கைக்கு வெதுவெதுப்பாகவும் மற்றொரு கைக்குக் குளிராகவும் தோன்றும்; அதனால்தான் வெப்பநிலைமானி பயன்படுத்துகிறோம்.","t8":"எண்ணிலக்க (டிஜிட்டல்) வெப்பநிலைமானி திரையில் எண்ணைக் காட்டும், அதில் பாதரசம் இல்லை, அது பாதுகாப்பானது. பாதரசம் நச்சு: பாதரச வெப்பநிலைமானி உடைந்தால் அதன் துளிகளைத் தொடாதீர்கள், பெரியவரிடம் சொல்லுங்கள். மருத்துவ வெப்பநிலைமானியைப் பயன்படுத்தும் முன்பும் பின்பும் கழுவி உலர்த்தவும்.","c.labt":"ஆய்வக வெப்பநிலைமானி","c.nokink":"வளைவு இல்லை","c.clin":"மருத்துவ","c.kink":"வளைவு அளவீட்டை நிறுத்தும்",
  "fsub":"ΔL = நீள அதிகரிப்பு · α = நீள் விரிவுக் குணகம் (ஒவ்வொரு °C க்கும்) · L = தொடக்க நீளம் · ΔT = வெப்பநிலை உயர்வு (°C)",
  "idea":"பெரும்பாலான திடப்பொருள்கள் சூடாகும்போது சற்று நீளமாகின்றன; அவற்றின் துகள்கள் அதிகமாக அதிர்ந்து ஒன்றையொன்று சற்றுத் தள்ளுகின்றன. இந்த அதிகரிப்பு மிகச் சிறியது, ஆனால் நீளமான தண்டவாளங்கள், பாலங்கள், கம்பிகளில் கூடிப் பெரிதாகிறது; அதனால் பொறியாளர்கள் இடைவெளி விடுகிறார்கள்.",
  "p.L":"தொடக்க நீளம் L","p.a":"விரிவுக் குணகம் α","p.dT":"வெப்பநிலை உயர்வு ΔT",
  "ex.rail":"🛤️ ரயில் தண்டவாள இடைவெளிகள்","ex.bridge":"🌉 பால விரிவு இணைப்புகள்","ex.wire":"⚡ கோடையில் தொய்யும் மின்கம்பிகள்","ex.jar":"🫙 சூடான நீரில் இறுகிய மூடி",
  "o.rail":"எஃகுத் தண்டவாளம்","o.bridge":"எஃகுப் பாலம்","o.wire":"அலுமினிய மின்கம்பி","o.jar":"அலுமினிய மூடி",
  "v.dL":"நீள அதிகரிப்பு ΔL","v.Ln":"புதிய நீளம் L + ΔL","v.per":"ஒவ்வொரு மீட்டரின் அதிகரிப்பு","v.glass":"கண்ணாடி விளிம்பின் அதிகரிப்பு (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm.",
  "t2":"ஒவ்வொரு மீட்டரும் {per} mm நீள்கிறது. இரு மடங்கு நீளம் அல்லது இரு மடங்கு வெப்பநிலை உயர்வு இரு மடங்கு விரிவைத் தரும்: {mm2} mm.",
  "t3.rail":"கேளுங்கள்: மிகச் சூடான மதியம் இடைவெளி இல்லாமல் போட்ட தண்டவாளங்களுக்கு என்ன ஆகும்?",
  "t3.bridge":"கேளுங்கள்: மேம்பாலத்தில் உலோகப் பற்கள் கொண்ட இணைப்பை எங்கே பார்த்தீர்கள், அது ஏன் உள்ளது?",
  "t3.wire":"கேளுங்கள்: கோடையில் மின்கம்பிகளை ஏன் சற்றுத் தளர்வாகக் கட்டுகிறார்கள், குளிர்காலத்தில் அவை ஏன் இறுக்கமாகத் தெரிகின்றன?",
  "t3.jar":"கேளுங்கள்: உலோக மூடியின் மேல் சூடான நீர் ஊற்றினால் இறுகிய கண்ணாடி ஜாடி ஏன் திறக்கிறது?",
  "t4.rail":"ஒவ்வொரு தண்டவாளமும் {mm} mm நீள்கிறது, அதனால் தண்டவாளங்களுக்கு இடையே இடைவெளி விடப்படுகிறது. பல நவீன தண்டவாளங்கள் பற்றவைக்கப்பட்டு அசையாமல் இறுக்கப்படுகின்றன; அந்த அழுத்தம் முன்பே கணக்கிடப்படுகிறது.",
  "t4.bridge":"பாலத்தின் மேல்தளம் {mm} mm நீள்கிறது, அதனால் அது உருளைகள் அல்லது வழுக்கும் தாங்கிகள் மேல் அமர்ந்து, இணைப்பு பருவத்துக்கு ஏற்பத் திறந்து மூடுகிறது.",
  "t4.wire":"கம்பி {mm} mm நீள்கிறது, அதனால் கோடையில் அதிகமாகத் தொய்கிறது. குளிர்காலத்தில் மிக இறுக்கமாக இருந்தால் அறுந்துவிடலாம்; கோடையில் மிகத் தளர்வாக இருந்தால் மரங்களைத் தொடலாம். அறுந்து விழுந்த மின்கம்பிகள் அருகே ஒருபோதும் செல்லாதீர்கள்.",
  "t4.jar":"உலோக மூடி {mm} mm விரிகிறது, கண்ணாடி விளிம்பு குறைவாக விரிகிறது, அதனால் மூடி சுமார் {g} mm தளர்ந்து திருக முடிகிறது. ஜாடியைத் துணியால் பிடியுங்கள்: அது சூடாக இருக்கும்.",
  "q1":"பலகையில்: {L} m நீளமுள்ள {o} (α = {a} × 10⁻⁶ /°C) {dT} °C சூடாகிறது. அது எவ்வளவு நீள்கிறது?",
  "q2":"ஒரு எஃகுத் தண்டவாளம் {L} m நீளம் (α = 12 × 10⁻⁶ /°C). வெயில் நாளில் அது {dT} °C சூடாகிறது. அது எவ்வளவு நீள்கிறது?",
  "q3":"{L} m உலோகக் கம்பியை {dT} °C சூடாக்கினால் {d} mm நீள்கிறது. அதன் நீள் விரிவுக் குணகம் α என்ன?",
  "q4":"{L} m நீள அலுமினிய மின்கம்பி (α = 23 × 10⁻⁶ /°C) {d} mm நீள்கிறது. அதன் வெப்பநிலை எவ்வளவு உயர்ந்தது?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"எஃகு","mat.concrete":"கான்கிரீட்","mat.copper":"செம்பு","mat.brass":"பித்தளை","mat.alu":"அலுமினியம்","mat.glass":"கண்ணாடி",
  "c.gap":"இடைவெளி","c.joint":"விரிவு இணைப்பு","c.sag":"தொய்வு","c.lid":"உலோக மூடி","c.cold":"குளிர்","c.hot":"சூடு","c.big":"விரிவு பெரிதாகக் காட்டப்பட்டுள்ளது",
  "p.mo":"விரிவின் வகை","ex.sheet":"🏠 வெயிலில் உலோகக் கூரைத் தகடுகள்","ex.fuel":"⛽ விளிம்பு வரை நிரப்பிய எரிபொருள் தொட்டி","ex.thermo":"🌡️ மருத்துவ வெப்பநிலைமானி","o.sheet":"எஃகுக் கூரைத் தகடு","o.fuel":"பெட்ரோல் கனசதுரம்","o.thermo":"பாதரசக் குமிழ்","v.A":"பரப்பு A = L²","v.dA":"பரப்பு உயர்வு ΔA","v.dF":"வெப்பநிலை உயர்வு","v.V":"பருமன் V = L³","v.dV":"பரும உயர்வு ΔV","v.rise":"0.05 mm² துளையில் ஏற்றம்","t5":"வெப்பநிலைமானிகள் இந்த விரிவையே பயன்படுத்துகின்றன: மெல்லிய குழாயில் ஏறும் பாதரசம் அல்லது ஆல்கஹால். அளவுகோல்கள்: T(K) = T(°C) + 273.15, T(°F) = 9/5 × T(°C) + 32, எனவே {dT} °C உயர்வு = {dT} K அல்லது {dF} °F.","t6":"வெப்பநிலை வேறுபாட்டால் பாயும் ஆற்றலே வெப்பம்; பொருள் எவ்வளவு சூடாக உள்ளது என்பதை வெப்பநிலை சொல்கிறது. தொட்டுக்கொண்டிருக்கும் பொருள்கள் இறுதியில் ஒரே வெப்பநிலைக்கு வருகின்றன: வெப்பநிலைமானி படிப்பது அதையே.","a1":"பரப்பு விரிவு: ΔA = β × A × ΔT, β = 2α. {L} m × {L} m தகடு ({A} m²) {dA} வளர்கிறது.","a2":"ஒவ்வொரு நீளமும் அதே பங்கில் வளர்வதால் உலோகத் தகட்டிலுள்ள துளையும் பெரிதாகிறது, அது உலோகத்தால் நிரம்பியிருப்பது போலவே.","a3":"கேளுங்கள்: மாட்டு வண்டிச் சக்கரத்தில் இரும்பு வளையம் மாட்டும் முன் அதை ஏன் சூடாக்குகிறார்கள்? (அது விரிந்து நழுவி ஏறுகிறது, பிறகு குளிர்ந்து இறுக்கமாக அமர்கிறது.)","b1":"பரும விரிவு: V = {V} க்கு ΔV = γ × V × ΔT = {dV}. திண்மத்துக்கு γ = 3α (இங்கே {a3} × 10⁻⁶ /°C); திரவங்கள் திண்மங்களை விட 10 முதல் 100 மடங்கு அதிகம் விரிகின்றன.","b2":"நீர் விந்தையானது: 0 °C முதல் 4 °C வரை அது சுருங்குகிறது, எனவே 4 °C இல் அடர்த்தி மிக அதிகம். குளங்கள் மேலிருந்து உறைகின்றன, கீழே உள்ள நீரில் மீன்கள் வாழ்கின்றன.","b3":"வாயுக்கள் மிக அதிகம் விரிகின்றன: மாறா அழுத்தத்தில் γ = 1/T, 0 °C இல் சுமார் 3660 × 10⁻⁶ /°C (சார்லஸ் விதி).","t3.sheet":"கேளுங்கள்: கூரை உலோகத் தகடுகளின் திருகாணிகள் ஏன் நீள்துளைகளில் பொருத்தப்படுகின்றன? (வெயிலில் வளரும் தகடு வளையாமல் நழுவ.)","t4.sheet":"நண்பகல் வெயிலில் ஒவ்வொரு தகட்டின் பரப்பும் {dA} வளர்கிறது; கூரை முழுவதும் அதனால்தான் உலோகக் கூரைகள் சூடாகும்போதும் குளிரும்போதும் கிரீச்சிடுகின்றன.","t3.fuel":"கேளுங்கள்: குளிர்ந்த காலையில் எரிபொருள் தொட்டியை ஏன் விளிம்பு வரை நிரப்பக்கூடாது? (சூடானதும் பெட்ரோல் விரிந்து வழிகிறது.)","t4.fuel":"பெட்ரோலின் γ சுமார் 950 × 10⁻⁶ /°C, எனவே {V} எரிபொருள் {dV} வளர்கிறது, எஃகுத் தொட்டி மிகக் குறைவாகவே வளர்கிறது.","t3.thermo":"கேளுங்கள்: வெப்பநிலைமானியின் குழாய் ஏன் இவ்வளவு மெல்லியது? (பருமனில் சிறு மாற்றம் எளிதில் படிக்கக்கூடிய நீண்ட ஏற்றமாக மாறுகிறது.)","t4.thermo":"பாதரசம் வெறும் {dV} மட்டுமே வளர்கிறது, ஆனால் 0.05 mm² துளையில் {rise} mm ஏறுகிறது: மருத்துவ வெப்பநிலைமானி இப்படித்தான் வெப்பநிலையை அளக்கிறது.","c.sheet":"வெயிலில் தகடுகள் வளரும்","c.spill":"வழிதல்","c.bore":"மெல்லிய துளை","q1a":"பலகையில்: பக்கம் {L} m உள்ள சதுரத் தகடு (α = {a} × 10⁻⁶ /°C) {dT} °C சூடாகிறது. அதன் பரப்பு எவ்வளவு கூடும்?","q1v":"பலகையில்: பருமன் V = {V} (γ = {a} × 10⁻⁶ /°C) {dT} °C சூடாகிறது. பருமன் எவ்வளவு கூடும்?","q5":"{c} °C ஐ ஃபாரன்ஹீட், கெல்வின் அளவுகோல்களுக்கு மாற்றுக.","q6":"பக்கம் {L} m உள்ள எஃகுச் சதுரத் தகடு (α = 12 × 10⁻⁶ /°C) {dT} °C சூடாக்கப்படுகிறது. அதன் பரப்பு உயர்வைக் காண்க.","q7":"{V} L எரிபொருள் தொட்டி விடியலில் பெட்ரோலால் (γ = 950 × 10⁻⁶ /°C) விளிம்பு வரை நிரப்பப்படுகிறது. {dT} °C சூடானால் எவ்வளவு வழியும்? (தொட்டியின் விரிவைப் புறக்கணிக்கவும்.)","und.area":"பரப்பு விரிவு","und.vol":"பரும விரிவு","und.V":"V = {V}","und.petrol":"பெட்ரோல் → γ = 950 × 10⁻⁶ /°C","und.merc":"பாதரசம் → γ = 182 × 10⁻⁶ /°C"
 },
 kn:{
  "name":"ಉಷ್ಣ ವ್ಯಾಕೋಚನ",
  "ex.lab":"🧪 ಪ್ರಯೋಗಾಲಯದ ಉಷ್ಣಮಾಪಕ","o.lab":"ಪಾದರಸದ ಬಲ್ಬ್","t4.lab":"ಪ್ರಯೋಗಾಲಯದ ಉಷ್ಣಮಾಪಕ ಸುಮಾರು −10 °C ಇಂದ 110 °C ವರೆಗೆ ತೋರಿಸುತ್ತದೆ, ಅದರಲ್ಲಿ ಬಾಗು (ಕಿಂಕ್) ಇಲ್ಲ, ಆದ್ದರಿಂದ ದ್ರವ ತಕ್ಷಣ ಕೆಳಗಿಳಿಯುತ್ತದೆ; ಅದನ್ನು ನೀರಿನಲ್ಲೇ ಇಟ್ಟು, ಕಣ್ಣನ್ನು ದ್ರವದ ತುದಿಯ ನೇರಕ್ಕೆ ಇಟ್ಟು ಓದಿ. ಇಲ್ಲಿ ಪಾದರಸ {dV} ಹೆಚ್ಚುತ್ತದೆ.","t3.lab":"ಕೇಳಿ: ಪ್ರಯೋಗಾಲಯದ ಉಷ್ಣಮಾಪಕದಿಂದ ಜ್ವರ ಏಕೆ ನೋಡುವುದಿಲ್ಲ, ವೈದ್ಯಕೀಯ ಉಷ್ಣಮಾಪಕವನ್ನು ಕುದಿಯುವ ನೀರಿನಲ್ಲಿ ಏಕೆ ಇಡುವುದಿಲ್ಲ?","t7":"ಮುಟ್ಟಿ ನೋಡುವುದು ಮೋಸ ಮಾಡಬಹುದು: ಒಂದು ಕೈಯನ್ನು ತಣ್ಣೀರಿನಲ್ಲಿ, ಇನ್ನೊಂದನ್ನು ಬಿಸಿನೀರಿನಲ್ಲಿ ಇಟ್ಟು, ನಂತರ ಎರಡನ್ನೂ ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರಿನಲ್ಲಿ ಇಡಿ. ಒಂದೇ ನೀರು ಒಂದು ಕೈಗೆ ಬೆಚ್ಚಗೆ, ಇನ್ನೊಂದಕ್ಕೆ ತಣ್ಣಗೆ ಅನಿಸುತ್ತದೆ; ಅದಕ್ಕೇ ಉಷ್ಣಮಾಪಕ ಬಳಸುತ್ತೇವೆ.","t8":"ಅಂಕೀಯ (ಡಿಜಿಟಲ್) ಉಷ್ಣಮಾಪಕ ಪರದೆಯ ಮೇಲೆ ಸಂಖ್ಯೆ ತೋರಿಸುತ್ತದೆ, ಅದರಲ್ಲಿ ಪಾದರಸ ಇಲ್ಲ, ಅದು ಸುರಕ್ಷಿತ. ಪಾದರಸ ವಿಷಕಾರಿ: ಪಾದರಸದ ಉಷ್ಣಮಾಪಕ ಒಡೆದರೆ ಆ ಹನಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ, ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ. ವೈದ್ಯಕೀಯ ಉಷ್ಣಮಾಪಕವನ್ನು ಬಳಸುವ ಮೊದಲು ಮತ್ತು ನಂತರ ತೊಳೆದು ಒಣಗಿಸಿ.","c.labt":"ಪ್ರಯೋಗಾಲಯದ ಉಷ್ಣಮಾಪಕ","c.nokink":"ಬಾಗು ಇಲ್ಲ","c.clin":"ವೈದ್ಯಕೀಯ","c.kink":"ಬಾಗು ಓದನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ",
  "fsub":"ΔL = ಉದ್ದದಲ್ಲಿ ಹೆಚ್ಚಳ · α = ರೇಖೀಯ ವ್ಯಾಕೋಚನ ಗುಣಾಂಕ (ಪ್ರತಿ °C ಗೆ) · L = ಆರಂಭಿಕ ಉದ್ದ · ΔT = ತಾಪ ಏರಿಕೆ (°C)",
  "idea":"ಹೆಚ್ಚಿನ ಘನವಸ್ತುಗಳು ಬಿಸಿಯಾದಾಗ ಸ್ವಲ್ಪ ಉದ್ದವಾಗುತ್ತವೆ, ಏಕೆಂದರೆ ಅವುಗಳ ಕಣಗಳು ಹೆಚ್ಚು ಕಂಪಿಸಿ ಒಂದನ್ನೊಂದು ಸ್ವಲ್ಪ ದೂರ ತಳ್ಳುತ್ತವೆ. ಈ ಹೆಚ್ಚಳ ತುಂಬಾ ಚಿಕ್ಕದು, ಆದರೆ ಉದ್ದದ ಹಳಿಗಳು, ಸೇತುವೆಗಳು, ತಂತಿಗಳಲ್ಲಿ ಸೇರಿ ದೊಡ್ಡದಾಗುತ್ತದೆ; ಅದಕ್ಕೇ ಎಂಜಿನಿಯರ್‌ಗಳು ಅಂತರ ಬಿಡುತ್ತಾರೆ.",
  "p.L":"ಆರಂಭಿಕ ಉದ್ದ L","p.a":"ವ್ಯಾಕೋಚನ ಗುಣಾಂಕ α","p.dT":"ತಾಪ ಏರಿಕೆ ΔT",
  "ex.rail":"🛤️ ರೈಲು ಹಳಿಗಳ ನಡುವೆ ಅಂತರ","ex.bridge":"🌉 ಸೇತುವೆಯ ವಿಸ್ತರಣಾ ಕೀಲುಗಳು","ex.wire":"⚡ ಬೇಸಿಗೆಯಲ್ಲಿ ಜೋತುಬೀಳುವ ವಿದ್ಯುತ್ ತಂತಿಗಳು","ex.jar":"🫙 ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಬಿಗಿಯಾದ ಮುಚ್ಚಳ",
  "o.rail":"ಉಕ್ಕಿನ ಹಳಿ","o.bridge":"ಉಕ್ಕಿನ ಸೇತುವೆ","o.wire":"ಅಲ್ಯೂಮಿನಿಯಂ ವಿದ್ಯುತ್ ತಂತಿ","o.jar":"ಅಲ್ಯೂಮಿನಿಯಂ ಮುಚ್ಚಳ",
  "v.dL":"ಉದ್ದದಲ್ಲಿ ಹೆಚ್ಚಳ ΔL","v.Ln":"ಹೊಸ ಉದ್ದ L + ΔL","v.per":"ಪ್ರತಿ ಮೀಟರ್‌ನ ಹೆಚ್ಚಳ","v.glass":"ಗಾಜಿನ ಅಂಚಿನ ಹೆಚ್ಚಳ (α = 9 × 10⁻⁶)",
  "t1":"ΔL = α × L × ΔT = {a} × 10⁻⁶ × {L} m × {dT} °C = {mm} mm.",
  "t2":"ಪ್ರತಿ ಮೀಟರ್ {per} mm ಹೆಚ್ಚುತ್ತದೆ. ಎರಡರಷ್ಟು ಉದ್ದ ಅಥವಾ ಎರಡರಷ್ಟು ತಾಪ ಏರಿಕೆ ಎರಡರಷ್ಟು ವ್ಯಾಕೋಚನ ಕೊಡುತ್ತದೆ: {mm2} mm.",
  "t3.rail":"ಕೇಳಿ: ತುಂಬಾ ಬಿಸಿಯಾದ ಮಧ್ಯಾಹ್ನ ಅಂತರವಿಲ್ಲದೆ ಹಾಕಿದ ಹಳಿಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "t3.bridge":"ಕೇಳಿ: ಮೇಲ್ಸೇತುವೆಯಲ್ಲಿ ಲೋಹದ ಹಲ್ಲುಗಳಿರುವ ಕೀಲನ್ನು ಎಲ್ಲಿ ನೋಡಿದ್ದೀರಿ, ಅದು ಏಕೆ ಇದೆ?",
  "t3.wire":"ಕೇಳಿ: ಬೇಸಿಗೆಯಲ್ಲಿ ವಿದ್ಯುತ್ ತಂತಿಗಳನ್ನು ಏಕೆ ಸ್ವಲ್ಪ ಸಡಿಲವಾಗಿ ಕಟ್ಟುತ್ತಾರೆ, ಚಳಿಗಾಲದಲ್ಲಿ ಅವು ಏಕೆ ಬಿಗಿಯಾಗಿ ಕಾಣುತ್ತವೆ?",
  "t3.jar":"ಕೇಳಿ: ಲೋಹದ ಮುಚ್ಚಳದ ಮೇಲೆ ಬಿಸಿ ನೀರು ಸುರಿದರೆ ಬಿಗಿಯಾದ ಗಾಜಿನ ಜಾಡಿ ಏಕೆ ತೆರೆಯುತ್ತದೆ?",
  "t4.rail":"ಪ್ರತಿ ಹಳಿ {mm} mm ಹೆಚ್ಚುತ್ತದೆ, ಅದಕ್ಕೇ ಹಳಿಗಳ ನಡುವೆ ಅಂತರ ಬಿಡುತ್ತಾರೆ. ಅನೇಕ ಆಧುನಿಕ ಹಳಿಗಳನ್ನು ಬೆಸುಗೆ ಹಾಕಿ ಅಲುಗಾಡದಂತೆ ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತಾರೆ; ಆ ಒತ್ತಡವನ್ನು ಮೊದಲೇ ಲೆಕ್ಕ ಹಾಕುತ್ತಾರೆ.",
  "t4.bridge":"ಸೇತುವೆಯ ಮೇಲ್ಭಾಗ {mm} mm ಹೆಚ್ಚುತ್ತದೆ, ಅದಕ್ಕೇ ಅದು ಉರುಳೆಗಳು ಅಥವಾ ಜಾರುವ ಆಧಾರಗಳ ಮೇಲೆ ಕೂರುತ್ತದೆ ಮತ್ತು ಕೀಲು ಋತುವಿನೊಂದಿಗೆ ತೆರೆದು ಮುಚ್ಚುತ್ತದೆ.",
  "t4.wire":"ತಂತಿ {mm} mm ಹೆಚ್ಚುತ್ತದೆ, ಅದಕ್ಕೇ ಬೇಸಿಗೆಯಲ್ಲಿ ಹೆಚ್ಚು ಜೋತುಬೀಳುತ್ತದೆ. ಚಳಿಗಾಲದಲ್ಲಿ ತುಂಬಾ ಬಿಗಿಯಾಗಿದ್ದರೆ ಕಡಿಯಬಹುದು; ಬೇಸಿಗೆಯಲ್ಲಿ ತುಂಬಾ ಸಡಿಲವಾಗಿದ್ದರೆ ಮರಗಳನ್ನು ತಾಗಬಹುದು. ಬಿದ್ದ ವಿದ್ಯುತ್ ತಂತಿಗಳ ಹತ್ತಿರ ಎಂದಿಗೂ ಹೋಗಬೇಡಿ.",
  "t4.jar":"ಲೋಹದ ಮುಚ್ಚಳ {mm} mm ಹೆಚ್ಚುತ್ತದೆ, ಗಾಜಿನ ಅಂಚು ಕಡಿಮೆ ಹೆಚ್ಚುತ್ತದೆ, ಹಾಗಾಗಿ ಮುಚ್ಚಳ ಸುಮಾರು {g} mm ಸಡಿಲವಾಗಿ ತಿರುಗಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ. ಜಾಡಿಯನ್ನು ಬಟ್ಟೆಯಿಂದ ಹಿಡಿಯಿರಿ: ಅದು ಬಿಸಿಯಾಗಿರುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} m ಉದ್ದದ {o} (α = {a} × 10⁻⁶ /°C) {dT} °C ಬಿಸಿಯಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಉದ್ದವಾಗುತ್ತದೆ?",
  "q2":"ಒಂದು ಉಕ್ಕಿನ ಹಳಿ {L} m ಉದ್ದವಿದೆ (α = 12 × 10⁻⁶ /°C). ಬಿಸಿಲಿನ ದಿನ ಅದು {dT} °C ಬಿಸಿಯಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಹೆಚ್ಚುತ್ತದೆ?",
  "q3":"{L} m ಲೋಹದ ಸರಳನ್ನು {dT} °C ಬಿಸಿ ಮಾಡಿದಾಗ {d} mm ಹೆಚ್ಚುತ್ತದೆ. ಅದರ ರೇಖೀಯ ವ್ಯಾಕೋಚನ ಗುಣಾಂಕ α ಎಷ್ಟು?",
  "q4":"{L} m ಉದ್ದದ ಅಲ್ಯೂಮಿನಿಯಂ ವಿದ್ಯುತ್ ತಂತಿ (α = 23 × 10⁻⁶ /°C) {d} mm ಹೆಚ್ಚುತ್ತದೆ. ಅದರ ತಾಪ ಎಷ್ಟು ಏರಿತು?",
  "und.mat":"{w} → α = {a} × 10⁻⁶ /°C","und.dT":"{T1} °C → {T2} °C: ΔT = {d} °C",
  "mat.steel":"ಉಕ್ಕು","mat.concrete":"ಕಾಂಕ್ರೀಟ್","mat.copper":"ತಾಮ್ರ","mat.brass":"ಹಿತ್ತಾಳೆ","mat.alu":"ಅಲ್ಯೂಮಿನಿಯಂ","mat.glass":"ಗಾಜು",
  "c.gap":"ಅಂತರ","c.joint":"ವಿಸ್ತರಣಾ ಕೀಲು","c.sag":"ಜೋತು","c.lid":"ಲೋಹದ ಮುಚ್ಚಳ","c.cold":"ತಣ್ಣಗೆ","c.hot":"ಬಿಸಿ","c.big":"ಹೆಚ್ಚಳವನ್ನು ದೊಡ್ಡದಾಗಿ ತೋರಿಸಲಾಗಿದೆ",
  "p.mo":"ವಿಸ್ತರಣೆಯ ಬಗೆ","ex.sheet":"🏠 ಬಿಸಿಲಿನಲ್ಲಿ ಲೋಹದ ಚಾವಣಿ ಹಾಳೆಗಳು","ex.fuel":"⛽ ಅಂಚಿನವರೆಗೆ ತುಂಬಿದ ಇಂಧನ ಟ್ಯಾಂಕ್","ex.thermo":"🌡️ ವೈದ್ಯಕೀಯ ಉಷ್ಣಮಾಪಕ","o.sheet":"ಉಕ್ಕಿನ ಚಾವಣಿ ಹಾಳೆ","o.fuel":"ಪೆಟ್ರೋಲ್ ಘನ","o.thermo":"ಪಾದರಸದ ಬಲ್ಬ್","v.A":"ವಿಸ್ತೀರ್ಣ A = L²","v.dA":"ವಿಸ್ತೀರ್ಣದ ಏರಿಕೆ ΔA","v.dF":"ತಾಪದ ಏರಿಕೆ","v.V":"ಗಾತ್ರ V = L³","v.dV":"ಗಾತ್ರದ ಏರಿಕೆ ΔV","v.rise":"0.05 mm² ನಾಳದಲ್ಲಿ ಏರಿಕೆ","t5":"ಉಷ್ಣಮಾಪಕಗಳು ಇದೇ ವಿಸ್ತರಣೆಯನ್ನು ಬಳಸುತ್ತವೆ: ತೆಳು ಕೊಳವೆಯಲ್ಲಿ ಏರುವ ಪಾದರಸ ಅಥವಾ ಆಲ್ಕೋಹಾಲ್. ಮಾಪಕಗಳು: T(K) = T(°C) + 273.15, T(°F) = 9/5 × T(°C) + 32, ಆದ್ದರಿಂದ {dT} °C ಏರಿಕೆ = {dT} K ಅಥವಾ {dF} °F.","t6":"ತಾಪ ವ್ಯತ್ಯಾಸದಿಂದ ಹರಿಯುವ ಶಕ್ತಿಯೇ ಉಷ್ಣ; ವಸ್ತು ಎಷ್ಟು ಬಿಸಿಯಾಗಿದೆ ಎಂದು ತಾಪ ಹೇಳುತ್ತದೆ. ಸ್ಪರ್ಶದಲ್ಲಿರುವ ವಸ್ತುಗಳು ಕೊನೆಗೆ ಒಂದೇ ತಾಪಕ್ಕೆ ಬರುತ್ತವೆ: ಉಷ್ಣಮಾಪಕ ಓದುವುದು ಅದನ್ನೇ.","a1":"ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ: ΔA = β × A × ΔT, β = 2α. {L} m × {L} m ಹಾಳೆ ({A} m²) {dA} ಬೆಳೆಯುತ್ತದೆ.","a2":"ಪ್ರತಿ ಉದ್ದವೂ ಅದೇ ಪಾಲಿನಲ್ಲಿ ಬೆಳೆಯುವುದರಿಂದ ಲೋಹದ ತಟ್ಟೆಯ ರಂಧ್ರವೂ ದೊಡ್ಡದಾಗುತ್ತದೆ, ಅದು ಲೋಹದಿಂದ ತುಂಬಿದ್ದಂತೆಯೇ.","a3":"ಕೇಳಿ: ಎತ್ತಿನ ಗಾಡಿಯ ಚಕ್ರಕ್ಕೆ ಕಬ್ಬಿಣದ ಬಳೆ ತೊಡಿಸುವ ಮೊದಲು ಅದನ್ನು ಏಕೆ ಕಾಯಿಸುತ್ತಾರೆ? (ಅದು ಹಿಗ್ಗಿ ಜಾರಿ ಏರುತ್ತದೆ, ತಣ್ಣಗಾಗಿ ಬಿಗಿಯಾಗಿ ಕೂರುತ್ತದೆ.)","b1":"ಗಾತ್ರ ವಿಸ್ತರಣೆ: V = {V} ಗೆ ΔV = γ × V × ΔT = {dV}. ಘನಕ್ಕೆ γ = 3α (ಇಲ್ಲಿ {a3} × 10⁻⁶ /°C); ದ್ರವಗಳು ಘನಗಳಿಗಿಂತ 10 ರಿಂದ 100 ಪಟ್ಟು ಹೆಚ್ಚು ಹಿಗ್ಗುತ್ತವೆ.","b2":"ನೀರು ವಿಚಿತ್ರ: 0 °C ಯಿಂದ 4 °C ವರೆಗೆ ಅದು ಕುಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ 4 °C ನಲ್ಲಿ ಅತಿ ಸಾಂದ್ರ. ಕೊಳಗಳು ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತವೆ, ಕೆಳಗಿನ ನೀರಿನಲ್ಲಿ ಮೀನುಗಳು ಬದುಕುತ್ತವೆ.","b3":"ಅನಿಲಗಳು ಅತಿ ಹೆಚ್ಚು ಹಿಗ್ಗುತ್ತವೆ: ಸ್ಥಿರ ಒತ್ತಡದಲ್ಲಿ γ = 1/T, 0 °C ನಲ್ಲಿ ಸುಮಾರು 3660 × 10⁻⁶ /°C (ಚಾರ್ಲ್ಸ್ ನಿಯಮ).","t3.sheet":"ಕೇಳಿ: ಚಾವಣಿಯ ಲೋಹದ ಹಾಳೆಗಳ ತಿರುಪುಗಳನ್ನು ಉದ್ದ ರಂಧ್ರಗಳಲ್ಲಿ ಏಕೆ ಹಾಕುತ್ತಾರೆ? (ಬಿಸಿಲಿನಲ್ಲಿ ಬೆಳೆಯುವ ಹಾಳೆ ಬಾಗದೆ ಜಾರಲು.)","t4.sheet":"ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಪ್ರತಿ ಹಾಳೆಯ ವಿಸ್ತೀರ್ಣ {dA} ಬೆಳೆಯುತ್ತದೆ; ಇಡೀ ಚಾವಣಿಯಲ್ಲಿ ಅದಕ್ಕೇ ಲೋಹದ ಚಾವಣಿಗಳು ಬಿಸಿಯಾಗುವಾಗ ಮತ್ತು ತಣಿಯುವಾಗ ಕಿರುಗುಟ್ಟುತ್ತವೆ.","t3.fuel":"ಕೇಳಿ: ತಣ್ಣನೆಯ ಬೆಳಿಗ್ಗೆ ಇಂಧನ ಟ್ಯಾಂಕ್ ಅನ್ನು ಅಂಚಿನವರೆಗೆ ಏಕೆ ತುಂಬಬಾರದು? (ಬಿಸಿಯಾದಾಗ ಪೆಟ್ರೋಲ್ ಹಿಗ್ಗಿ ಚೆಲ್ಲುತ್ತದೆ.)","t4.fuel":"ಪೆಟ್ರೋಲ್‌ನ γ ಸುಮಾರು 950 × 10⁻⁶ /°C, ಆದ್ದರಿಂದ {V} ಇಂಧನ {dV} ಬೆಳೆಯುತ್ತದೆ, ಉಕ್ಕಿನ ಟ್ಯಾಂಕ್ ತುಂಬಾ ಕಡಿಮೆ ಬೆಳೆಯುತ್ತದೆ.","t3.thermo":"ಕೇಳಿ: ಉಷ್ಣಮಾಪಕದ ಕೊಳವೆ ಏಕೆ ಇಷ್ಟು ತೆಳು? (ಗಾತ್ರದ ಚಿಕ್ಕ ಬದಲಾವಣೆ ಸುಲಭವಾಗಿ ಓದಬಹುದಾದ ಉದ್ದ ಏರಿಕೆಯಾಗುತ್ತದೆ.)","t4.thermo":"ಪಾದರಸ ಕೇವಲ {dV} ಬೆಳೆಯುತ್ತದೆ, ಆದರೆ 0.05 mm² ನಾಳದಲ್ಲಿ {rise} mm ಏರುತ್ತದೆ: ವೈದ್ಯಕೀಯ ಉಷ್ಣಮಾಪಕ ಹೀಗೆಯೇ ತಾಪ ಅಳೆಯುತ್ತದೆ.","c.sheet":"ಬಿಸಿಲಿನಲ್ಲಿ ಹಾಳೆಗಳು ಬೆಳೆಯುತ್ತವೆ","c.spill":"ಚೆಲ್ಲುವಿಕೆ","c.bore":"ತೆಳು ನಾಳ","q1a":"ಫಲಕದಲ್ಲಿ: ಬಾಹು {L} m ಇರುವ ಚೌಕ ಹಾಳೆ (α = {a} × 10⁻⁶ /°C) {dT} °C ಬಿಸಿಯಾಗುತ್ತದೆ. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು ಹೆಚ್ಚುತ್ತದೆ?","q1v":"ಫಲಕದಲ್ಲಿ: ಗಾತ್ರ V = {V} (γ = {a} × 10⁻⁶ /°C) {dT} °C ಬಿಸಿಯಾಗುತ್ತದೆ. ಗಾತ್ರ ಎಷ್ಟು ಹೆಚ್ಚುತ್ತದೆ?","q5":"{c} °C ಅನ್ನು ಫ್ಯಾರನ್‌ಹೀಟ್ ಮತ್ತು ಕೆಲ್ವಿನ್ ಮಾಪಕಗಳಿಗೆ ಪರಿವರ್ತಿಸಿ.","q6":"ಬಾಹು {L} m ಇರುವ ಉಕ್ಕಿನ ಚೌಕ ತಟ್ಟೆಯನ್ನು (α = 12 × 10⁻⁶ /°C) {dT} °C ಕಾಯಿಸಲಾಗಿದೆ. ಅದರ ವಿಸ್ತೀರ್ಣದ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"{V} L ಇಂಧನ ಟ್ಯಾಂಕ್ ಅನ್ನು ಮುಂಜಾನೆ ಪೆಟ್ರೋಲ್‌ನಿಂದ (γ = 950 × 10⁻⁶ /°C) ಅಂಚಿನವರೆಗೆ ತುಂಬಲಾಗಿದೆ. {dT} °C ಬಿಸಿಯಾದರೆ ಎಷ್ಟು ಚೆಲ್ಲುತ್ತದೆ? (ಟ್ಯಾಂಕ್‌ನ ವಿಸ್ತರಣೆ ಬಿಡಿ.)","und.area":"ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ","und.vol":"ಗಾತ್ರ ವಿಸ್ತರಣೆ","und.V":"V = {V}","und.petrol":"ಪೆಟ್ರೋಲ್ → γ = 950 × 10⁻⁶ /°C","und.merc":"ಪಾದರಸ → γ = 182 × 10⁻⁶ /°C"
 }
},
kw:{
  en:{law:["thermal expansion","linear expansion","expansion","coefficient of linear","α =","grows when heated","gets longer","area expansion","volume expansion","superficial expansion","cubical expansion"],
    ex:{rail:["railway track","rail track","steel rails","rails","rail gap","train track"],bridge:["expansion joint","bridge joint","bridge deck","flyover","steel deck"],wire:["power line","power cable","overhead wire","sags","sagging","between poles"],jar:["jar lid","tight lid","jar","bottle cap"],sheet:["roof sheet","tin roof","metal roof"],fuel:["fuel tank","petrol","gasoline"],thermo:["clinical thermometer","mercury thermometer","thermometer"],lab:["laboratory thermometer","lab thermometer","laboratory","beaker"]},
    param:{L:["length"],dT:["temperature"]},xb:["thermal expansion","linear expansion","expansion joint","coefficient of linear","α =","sags","sagging","jar lid","rail gap","area expansion","volume expansion","superficial expansion","cubical expansion"],
    temp:["degree","deg c"],msteel:["steel","iron"],mconcrete:["concrete"],mcopper:["copper"],mbrass:["brass"],malu:["aluminium","aluminum"],mglass:["glass"],marea:["area expansion","superficial expansion","roof sheet","plate"],mvol:["volume expansion","cubical expansion","petrol","fuel tank","thermometer","liquid"],mpetrol:["petrol","gasoline"],mmerc:["mercury"]},
  es:{law:["dilatación","dilatacion","coeficiente de dilatación","se dilata","se alarga","dilatación superficial","dilatación cúbica","dilatación volumétrica"],
    ex:{rail:["vía del tren","vía de tren","rieles","riel"],bridge:["junta de dilatación","tablero del puente","puente de acero","juntas del puente"],wire:["cable eléctrico","cables eléctricos","tendido eléctrico","cuelga"],jar:["tapa de frasco","tapa del frasco","frasco"],sheet:["lámina","techo"],fuel:["tanque","gasolina"],thermo:["termómetro"],lab:["termómetro de laboratorio","laboratorio","vaso con agua"]},
    param:{L:["longitud"],dT:["temperatura"]},xb:["dilatación","dilatacion","se dilata","junta de dilatación","tapa de frasco","dilatación superficial","dilatación cúbica","dilatación volumétrica"],
    temp:["grados"],msteel:["acero","hierro"],mconcrete:["hormigón","concreto"],mcopper:["cobre"],mbrass:["latón"],malu:["aluminio"],mglass:["vidrio"],marea:["superficial","lámina","placa"],mvol:["cúbica","volumétrica","gasolina","termómetro","líquido"],mpetrol:["gasolina"],mmerc:["mercurio"]},
  hi:{law:["तापीय प्रसार","ऊष्मीय प्रसार","रेखीय प्रसार","प्रसार गुणांक","फैलाव","क्षेत्रीय प्रसार","आयतन प्रसार"],
    ex:{rail:["रेल की पटरी","पटरी","पटरियाँ","पटरियों"],bridge:["प्रसार जोड़","पुल का जोड़","फ़्लाईओवर","फ्लाईओवर"],wire:["बिजली का तार","बिजली के तार","झूलता","झोल"],jar:["ढक्कन","डिब्बे का ढक्कन","जार"],sheet:["छत की चादर","चादर"],fuel:["टंकी","पेट्रोल"],thermo:["थर्मामीटर","तापमापी"],lab:["प्रयोगशाला","बीकर"]},
    param:{L:["लंबाई"],dT:["ताप"]},xb:["तापीय प्रसार","ऊष्मीय प्रसार","रेखीय प्रसार","प्रसार जोड़","झूलता","ढक्कन","क्षेत्रीय प्रसार","आयतन प्रसार"],
    temp:["डिग्री","सेल्सियस"],msteel:["स्टील","इस्पात","लोहे","लोहा"],mconcrete:["कंक्रीट"],mcopper:["ताँबा","तांबा","ताँबे"],mbrass:["पीतल"],malu:["ऐलुमिनियम","एल्युमिनियम"],mglass:["काँच","कांच"],marea:["क्षेत्रीय प्रसार","चादर","प्लेट"],mvol:["आयतन प्रसार","पेट्रोल","थर्मामीटर","तापमापी"],mpetrol:["पेट्रोल"],mmerc:["पारा","पारे"]},
  te:{law:["ఉష్ణ వ్యాకోచ","దైర్ఘ్య వ్యాకోచ","వ్యాకోచ","వ్యాకోచ గుణక","విస్తీర్ణ వ్యాకోచ","ఘనపరిమాణ వ్యాకోచ"],
    ex:{rail:["రైలు పట్టా","పట్టాల","పట్టాలు"],bridge:["విస్తరణ కీలు","ఉక్కు వంతెన","వంతెన విస్తరణ","ఫ్లైఓవర"],wire:["విద్యుత్ తీగ","కరెంటు తీగ","వేలాడ"],jar:["జాడీ","మూత"],sheet:["పైకప్పు రేకు","రేకు"],fuel:["ట్యాంకు","పెట్రోలు"],thermo:["ఉష్ణమాపక","థర్మామీటర్"],lab:["ప్రయోగశాల","బీకరు"]},
    param:{L:["పొడవు"],dT:["ఉష్ణోగ్రత"]},xb:["వ్యాకోచ","విస్తరణ కీలు","వేలాడ","జాడీ మూత","విస్తీర్ణ వ్యాకోచ","ఘనపరిమాణ వ్యాకోచ"],
    temp:["డిగ్రీ","సెల్సియస"],msteel:["ఉక్కు","ఇనుప"],mconcrete:["కాంక్రీట"],mcopper:["రాగి"],mbrass:["ఇత్తడి"],malu:["అల్యూమినియం"],mglass:["గాజు"],marea:["విస్తీర్ణ వ్యాకోచ","రేకు","పలక"],mvol:["ఘనపరిమాణ వ్యాకోచ","పెట్రోలు","ఉష్ణమాపక"],mpetrol:["పెట్రోలు"],mmerc:["పాదరస"]},
  ta:{law:["வெப்ப விரிவு","நீள் விரிவு","விரிவுக் குணக","விரிவடை","பரப்பு விரிவு","பரும விரிவு"],
    ex:{rail:["தண்டவாள","ரயில் பாதை"],bridge:["விரிவு இணைப்பு","எஃகுப் பால","பால விரிவு","மேம்பால"],wire:["மின்கம்பி","மின் கம்பி","தொய்"],jar:["ஜாடி","மூடி"],sheet:["கூரைத் தகடு","தகடு"],fuel:["தொட்டி","பெட்ரோல்"],thermo:["வெப்பநிலைமானி"],lab:["ஆய்வக","முகவை"]},
    param:{L:["நீளம்"],dT:["வெப்பநிலை"]},xb:["வெப்ப விரிவு","நீள் விரிவு","விரிவு இணைப்பு","தொய்","ஜாடி மூடி","பரப்பு விரிவு","பரும விரிவு"],
    temp:["டிகிரி","செல்சியஸ்"],msteel:["எஃகு","இரும்பு"],mconcrete:["கான்கிரீட"],mcopper:["செம்பு"],mbrass:["பித்தளை"],malu:["அலுமினிய"],mglass:["கண்ணாடி"],marea:["பரப்பு விரிவு","தகடு"],mvol:["பரும விரிவு","பெட்ரோல்","வெப்பநிலைமானி"],mpetrol:["பெட்ரோல்"],mmerc:["பாதரச"]},
  kn:{law:["ಉಷ್ಣ ವ್ಯಾಕೋಚನ","ರೇಖೀಯ ವ್ಯಾಕೋಚನ","ವ್ಯಾಕೋಚನ","ಉಷ್ಣ ವಿಸ್ತರಣೆ","ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ","ಗಾತ್ರ ವಿಸ್ತರಣೆ"],
    ex:{rail:["ರೈಲು ಹಳಿ","ಹಳಿಗಳ","ಹಳಿಗಳು"],bridge:["ವಿಸ್ತರಣಾ ಕೀಲು","ಉಕ್ಕಿನ ಸೇತುವೆ","ಮೇಲ್ಸೇತುವೆ"],wire:["ವಿದ್ಯುತ್ ತಂತಿ","ಜೋತು"],jar:["ಜಾಡಿ","ಮುಚ್ಚಳ"],sheet:["ಚಾವಣಿ ಹಾಳೆ","ಹಾಳೆ"],fuel:["ಟ್ಯಾಂಕ್","ಪೆಟ್ರೋಲ್"],thermo:["ಉಷ್ಣಮಾಪಕ"],lab:["ಪ್ರಯೋಗಾಲಯ","ಬೀಕರ"]},
    param:{L:["ಉದ್ದ"],dT:["ತಾಪ"]},xb:["ವ್ಯಾಕೋಚನ","ಉಷ್ಣ ವಿಸ್ತರಣೆ","ವಿಸ್ತರಣಾ ಕೀಲು","ಜೋತು","ಮುಚ್ಚಳ","ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ","ಗಾತ್ರ ವಿಸ್ತರಣೆ"],
    temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],msteel:["ಉಕ್ಕು","ಉಕ್ಕಿನ","ಕಬ್ಬಿಣ"],mconcrete:["ಕಾಂಕ್ರೀಟ"],mcopper:["ತಾಮ್ರ"],mbrass:["ಹಿತ್ತಾಳೆ"],malu:["ಅಲ್ಯೂಮಿನಿಯ"],mglass:["ಗಾಜು","ಗಾಜಿನ"],marea:["ವಿಸ್ತೀರ್ಣ ವಿಸ್ತರಣೆ","ಹಾಳೆ","ತಟ್ಟೆ"],mvol:["ಗಾತ್ರ ವಿಸ್ತರಣೆ","ಪೆಟ್ರೋಲ್","ಉಷ್ಣಮಾಪಕ"],mpetrol:["ಪೆಟ್ರೋಲ್"],mmerc:["ಪಾದರಸ"]}
}
});
})(window.TB);
