// Electromagnetic Induction (Faraday & Lenz) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='induction', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>(n<0?'⁻':'')+String(Math.abs(n)).split('').map(d=>SUP[+d]).join('');
const sci=x=>{ if(!isFinite(x)||x===0) return fmt(x); const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const s3=x=>fmt(x,clamp(2-Math.floor(Math.log10(Math.abs(x)||1)),0,6));   // 3 significant figures, small numbers too
const MU0=4*Math.PI*1e-7;
const Es=E=>E>=1000?fmt(E/1000)+' kV':E<1?fmt(E*1000)+' mV':fmt(E)+' V';
// motional EMF (an aircraft wing cutting Earth's vertical field) and self-induction (a coil flashing a neon lamp when the switch opens)
function drawNew(c,W,H,p,r,t,ex){
  const done=t>=999, ink=THEME.ink; sky(c,W,H);
  if(ex.mot){
    for(let i=0;i<8;i++) for(let j=0;j<5;j++){ const x=60+i*70, y=110+j*80; c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(x-6,y-6); c.lineTo(x+6,y+6); c.moveTo(x+6,y-6); c.lineTo(x-6,y+6); c.stroke(); }
    label(c,'B ⊗ = '+s3(p.B)+' mT',300,500,THEME.vel,15);
    const px=done?300:180+((t*40)%240), py=290, span=clamp(60+30*Math.log10(p.l),40,230);
    c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(px+70,py); c.lineTo(px-60,py-14); c.lineTo(px-60,py+14); c.closePath(); c.fill();
    c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(px+10,py); c.lineTo(px-20,py-span); c.lineTo(px-36,py-span); c.lineTo(px-20,py); c.lineTo(px-36,py+span); c.lineTo(px-20,py+span); c.closePath(); c.fill();
    c.fillStyle='#ef5350'; c.beginPath(); c.arc(px-28,py-span,8,0,7); c.fill(); c.fillStyle='#42a5f5'; c.beginPath(); c.arc(px-28,py+span,8,0,7); c.fill();
    label(c,'+',px-28,py-span-22,'#ef5350',18); label(c,'−',px-28,py+span+22,'#42a5f5',18);
    arrow(c,px+80,py,px+150,py,THEME.good,null,4); label(c,'v = '+fmt(p.v)+' m/s',px+120,py-24,THEME.good,14);
    label(c,'ℓ = '+fmt(p.l)+' m',px+40,py-span/2,THEME.fric,14);
    c.fillStyle=THEME.panel; rr(c,620,120,310,250,14); c.fill(); label(c,'E = Bℓv',775,160,ink,18); label(c,'= '+Es(r.Em),775,200,THEME.force,20);
    label(c,'F = q·v·B',775,260,THEME.muted,15); label(c,tx('c.push'),775,295,THEME.muted,13);
    readout(c,['E = Bℓv','= '+s3(p.B/1000)+' × '+fmt(p.l)+' × '+fmt(p.v),'= '+Es(r.Em)],W,16);
  } else {
    // coil, cell and switch; a neon lamp across the coil flashes when the switch opens
    const ph=done?0.7:(t%4)/4, open=ph>0.5, flash=open&&ph<0.62, x0=200, x1=460, cy=230;
    for(let i=0;i<12;i++){ const x=x0+(x1-x0)*i/11; c.strokeStyle='#d98c3a'; c.lineWidth=4; c.beginPath(); c.ellipse(x,cy,12,50,0,-Math.PI/2,Math.PI/2); c.stroke(); }
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(x0,cy+50); c.lineTo(x0,400); c.lineTo(290,400); c.moveTo(330,400); c.lineTo(370,400); c.moveTo(x1,cy+50); c.lineTo(x1,400); c.lineTo(420,400); c.stroke();
    c.fillStyle=ink; c.fillRect(290,385,5,30); c.fillRect(305,392,5,16); label(c,'1.5 V',300,432,ink,13);
    c.beginPath(); c.moveTo(370,400); c.lineTo(open?405:420,open?380:400); c.stroke(); c.fillStyle=ink; c.beginPath(); c.arc(370,400,4,0,7); c.arc(420,400,4,0,7); c.fill();
    label(c,tx(open?'c.open':'c.closed'),395,365,open?THEME.force:THEME.good,13);
    c.strokeStyle=ink; c.beginPath(); c.moveTo(x0,cy-50); c.lineTo(x0,130); c.lineTo(305,130); c.moveTo(355,130); c.lineTo(x1,130); c.lineTo(x1,cy-50); c.stroke();
    c.fillStyle=flash?'#ff7043':THEME.panel; rr(c,305,112,50,36,16); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
    if(flash){ c.fillStyle='rgba(255,112,67,0.35)'; c.beginPath(); c.arc(330,130,50,0,7); c.fill(); }
    label(c,tx('c.neon'),330,92,ink,13); label(c,'L = '+s3(r.L*1000)+' mH',330,cy,THEME.vel,15);
    // current and EMF against time
    const gx=600, gy=330, gw=320, gh=120; c.fillStyle=THEME.panel; rr(c,gx-20,gy-gh-30,gw+40,gh*2+50,12); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy-gh*0.6); c.lineTo(gx+gw*0.5,gy-gh*0.6); c.lineTo(gx+gw*0.53,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw*0.5,gy); c.lineTo(gx+gw*0.51,gy+gh*0.95); c.lineTo(gx+gw*0.56,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(gx+gw*ph,gy-gh); c.lineTo(gx+gw*ph,gy+gh); c.stroke();
    label(c,'I = '+fmt(p.I)+' A',gx+70,gy-gh*0.6-18,THEME.vel,13); label(c,'E = '+Es(r.Es),gx+gw*0.75,gy+gh*0.7,THEME.force,14);
    readout(c,['L = μ₀N²A ÷ ℓ = '+s3(r.L*1000)+' mH','E = L × ΔI ÷ Δt = '+Es(r.Es)],W,16);
  }
  label(c,exName(this,ex),300,40,ink,15);
}
TB.topic({
id:ID, subj:'phy', ord:13, short:"E = N·ΔΦ ÷ Δt",
hint:[],
route:[{re:'\\b(induc|faraday|lenz|dynamo|generator|turns|coil|flux)', kw:'ib', s:6},{kw:'ib2', s:45}],   // ib2: motional EMF, self/mutual inductance, eddy currents beat LCR's "inductance"   // induction words (any language) beat Ohm's "charger"/"electric"
formula:'E = N × ΔΦ ÷ Δt',
params:{ N:{l:'p.N',u:'',min:1,max:2000,step:1}, B:{l:'p.B',u:'mT',min:0.01,max:2000,step:0.01}, A:{l:'p.A',u:'cm²',min:1,max:5000,step:1}, dt:{l:'p.dt',u:'ms',min:0.0001,max:1000,step:0.0001},
  l:{l:'p.l',u:'m',min:0.01,max:60,step:0.01,kind:'length'}, v:{l:'p.v',u:'m/s',min:0.1,max:300,step:0.1,kind:'speed'}, I:{l:'p.I',u:'A',min:0.01,max:20,step:0.01,kind:'amp'} },
examples:[   // src = what makes the flux change: a turning magnet or an AC coil
  {id:'dynamo',set:{N:1200,B:250,A:5,dt:25,l:0.1,v:1,I:1},src:'magnet'},
  {id:'generator',set:{N:275,B:1000,A:2000,dt:5,l:0.1,v:1,I:1},src:'magnet'},
  {id:'cooktop',set:{N:1,B:10,A:300,dt:0.01,l:0.1,v:1,I:1},src:'ac'},
  {id:'charger',set:{N:15,B:0.5,A:10,dt:0.0015,l:0.1,v:1,I:1},src:'ac'},
  {id:'wing',set:{N:1,B:0.04,A:1,dt:1,l:40,v:250,I:1},src:'move',mot:true},
  {id:'neon',set:{N:1000,B:1,A:10,dt:0.05,l:0.1,v:1,I:0.5},src:'self',self:true}
],
calc(p){ const Phi=(p.B/1000)*(p.A/1e4), rate=Phi/(p.dt/1000), l=Math.max(+p.l||0.1,0.01), v=Math.max(+p.v||1,0.1), I=Math.max(+p.I||1,0.01);
  const w=2*Math.PI/(4*p.dt/1000), L=MU0*p.N*p.N*(p.A/1e4)/l;
  return {Phi,rate,E:p.N*rate,w,E0:p.N*Phi*w,Em:(p.B/1000)*l*v,L,Es:L*I/(p.dt/1000),U:0.5*L*I*I}; },
vals(p,r,ex){
  if(ex&&ex.mot) return [[tx('v.B'),s3(p.B)+' mT'],[tx('v.l'),fmt(p.l)+' m'],[tx('v.v'),fmt(p.v)+' m/s'],[tx('v.E'),Es(r.Em)]];
  if(ex&&ex.self) return [[tx('v.N'),fmt(p.N)],[tx('v.L'),s3(r.L*1000)+' mH'],[tx('v.I'),fmt(p.I)+' A'],[tx('v.dt'),s3(p.dt)+' ms'],[tx('v.E'),Es(r.Es)],[tx('v.U'),s3(r.U*1000)+' mJ']];
  return [[tx('v.N'),fmt(p.N)],[tx('v.Phi'),sci(r.Phi)+' Wb'],[tx('v.dt'),s3(p.dt)+' ms'],[tx('v.rate'),sci(r.rate)+' Wb/s'],[tx('v.E'),Es(r.E)]]; },
simple(p,r,ex){ const out=[];
  if(ex.mot){
    out.push(`A plane's metal wing, ${fmt(p.l)} m long, flies at ${fmt(p.v)} m/s through the Earth's weak magnetic field (${s3(p.B)} mT, millitesla: a unit of magnet strength).`);
    out.push(`When a metal rod <b>moves through</b> a magnetic field, it sweeps across the field and a <b>voltage</b> appears between its ends: <b>induction</b>.`);
    out.push(`Voltage = field × length × speed ÷ 1,000 = ${s3(p.B)} × ${fmt(p.l)} × ${fmt(p.v)} ÷ 1,000 = <b>${Es(r.Em)}</b>${r.Em<1?' (mV: thousandths of a volt)':''}.`);
    out.push(`Earth's field is so weak that even a big fast wing makes only a tiny voltage. In a strong lab magnet, a sliding rod makes much more.`);
    out.push(`Try it: double the speed slider and watch the voltage double.`); return out; }
  if(ex.self){
    out.push(`A coil of ${fmt(p.N)} turns carries ${fmt(p.I)} A from one small cell. When the switch opens, the current stops in ${s3(p.dt)} ms (thousandths of a second).`);
    out.push(`A coil <b>fights any change</b> in its own current. Stop the current suddenly and the coil makes a big voltage, trying to keep it flowing: <b>self-induction</b>.`);
    out.push(`Here that jump is about <b>${Es(r.Es)}</b>${r.Es>=1000?' (kV: thousands of volts)':r.Es<1?' (mV: thousandths of a volt)':''}. `+(r.Es>=80?`That is far more than the small cell's own voltage, enough to make the neon lamp flash.`:`That is not enough to light a neon lamp (it needs about 80 V).`)+` The energy stored in the coil is ${s3(r.U*1000)} mJ (thousandths of a joule).`);
    out.push(`The faster the switch-off, the bigger the jump. Car spark plugs use this idea. In school, use only one small cell for this.`);
    out.push(`Try it: make the switch-off time shorter and watch the voltage jump grow.`); return out; }
  out.push({dynamo:`A bicycle dynamo spins a magnet next to a coil of ${fmt(p.N)} turns.`,generator:`A power-station generator spins a huge coil of ${fmt(p.N)} turns in a strong magnet.`,cooktop:`An induction cooktop's coil makes a magnetic field that changes very fast under the pan.`,charger:`A wireless charger pad makes a changing magnetic field; the phone's coil of ${fmt(p.N)} turns picks it up.`}[ex.id]
    +` The field is ${s3(p.B)} mT (millitesla: magnet strength) over ${fmt(p.A)} cm², and it changes in ${s3(p.dt)} ms (thousandths of a second).`);
  out.push(`A <b>changing</b> magnetic field through a coil makes a <b>voltage</b> in it: <b>induction</b>. More turns, a stronger field, a bigger coil or a <b>faster</b> change all give more voltage.`);
  out.push(`Voltage = turns × field × area ÷ time ÷ 10,000 (that number just fixes the units) = ${fmt(p.N)} × ${s3(p.B)} × ${fmt(p.A)} ÷ ${s3(p.dt)} ÷ 10,000 = <b>${Es(r.E)}</b>`+(r.E<1?' (mV: thousandths of a volt).':r.E>=1000?' (kV: thousands of volts).':'.'));
  out.push(`The current it drives pushes <b>against</b> the change. That is why a dynamo gets harder to pedal when its lamp is on.`
    +{dynamo:'',generator:` Power lines from a generator can kill: keep away.`,cooktop:` The pan heats up, but only iron or steel pans work.`,charger:` The coils must be close and lined up.`}[ex.id]);
  out.push(`Try it: make the time slider shorter (a faster change) and watch the voltage grow.`);
  return out; },
talk(p,r,ex){
  if(ex&&ex.mot) return [tx('t1m',{l:fmt(p.l),v:fmt(p.v),B:s3(p.B),E:Es(r.Em)}),tx('t2m'),tx('t3m'),tx('t4.wing',{E:Es(r.Em)}),tx('t6')];
  if(ex&&ex.self) return [tx('t1s',{L:s3(r.L*1000),I:fmt(p.I),dt:s3(p.dt),E:Es(r.Es)}),tx('t2s'),tx('t3.neon'),tx('t4.neon',{U:s3(r.U*1000)}),tx('t7')];
  const out=[tx('t1',{N:fmt(p.N),Phi:sci(r.Phi),dt:sci(p.dt/1000),E:Es(r.E)}),tx('t2'),tx('t3'),tx('t4.'+ex.id,{E:Es(r.E)})];
  if(ex&&ex.src==='magnet') out.push(tx('t5',{w:fmt(r.w),E0:Es(r.E0)})); out.push(tx('t6')); if(ex&&ex.id==='charger') out.push(tx('t7'));
  return out; },
draw(c,W,H,p,r,t,ex){
  if(ex&&(ex.mot||ex.self)) return drawNew.call(this,c,W,H,p,r,t,ex);
  sky(c,W,H); const done=t>=999, w=clamp(1.2+0.5*Math.log10(1000/p.dt),1,8), th=done?Math.PI/3:t*w, cs=Math.cos(th), sn=Math.sin(th);
  // the setting (left column)
  if(ex.id==='dynamo'){ const wx=160, wy=300; c.strokeStyle='#37474f'; c.lineWidth=10; c.beginPath(); c.arc(wx,wy,100,0,7); c.stroke(); c.lineWidth=2; c.strokeStyle=THEME.muted;
    for(let i=0;i<12;i++){ const a=th*0.5+i*Math.PI/6; c.beginPath(); c.moveTo(wx,wy); c.lineTo(wx+95*Math.cos(a),wy+95*Math.sin(a)); c.stroke(); }
    c.save(); c.translate(wx+74,wy-74); c.rotate(-Math.PI/4); c.fillStyle='#b0bec5'; rr(c,-12,-40,24,52,6); c.fill(); c.restore();
    const g=c.createRadialGradient(270,150,2,270,150,40); g.addColorStop(0,'rgba(255,240,150,'+(0.3+0.7*Math.abs(sn)).toFixed(2)+')'); g.addColorStop(1,'rgba(255,240,150,0)'); c.fillStyle=g; c.beginPath(); c.arc(270,150,40,0,7); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(270,150,10,0,7); c.fill(); }
  else if(ex.id==='generator'){ c.fillStyle='rgba(120,130,150,0.45)'; c.fillRect(30,210,260,250); c.fillRect(200,130,40,80); c.fillStyle='rgba(220,220,220,0.4)'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(220+k*14,110-k*22-((t*20)%22),12+k*4,0,7); c.fill(); }
    c.strokeStyle=THEME.ink; c.lineWidth=4; for(let i=0;i<6;i++){ const a=th+i*Math.PI/3; c.beginPath(); c.moveTo(160,335); c.lineTo(160+60*Math.cos(a),335+60*Math.sin(a)); c.stroke(); } c.beginPath(); c.arc(160,335,64,0,7); c.stroke(); }
  else if(ex.id==='cooktop'){ c.fillStyle='#212121'; c.fillRect(30,370,270,18); for(let k=1;k<=4;k++){ c.strokeStyle='rgba(255,120,40,'+(0.2+0.5*Math.abs(cs)).toFixed(2)+')'; c.lineWidth=3; c.beginPath(); c.ellipse(165,400,k*28,8,0,0,7); c.stroke(); }
    c.fillStyle='#455a64'; c.beginPath(); c.moveTo(70,300); c.lineTo(260,300); c.lineTo(245,368); c.lineTo(85,368); c.closePath(); c.fill(); c.fillRect(260,306,50,10);
    c.strokeStyle='rgba(255,170,90,0.7)'; c.lineWidth=2; for(let k=0;k<4;k++){ const x=100+k*40, y0=290-((t*30+k*12)%50); c.beginPath(); for(let y=0;y<30;y+=3) c.lineTo(x+5*Math.sin((y0+y)*0.3),y0-y); c.stroke(); } }
  else { c.fillStyle='#eceff1'; rr(c,50,390,230,34,16); c.fill(); for(let k=1;k<=3;k++){ c.strokeStyle='rgba(255,152,0,'+(0.3+0.5*Math.abs(cs)).toFixed(2)+')'; c.lineWidth=2; c.beginPath(); c.ellipse(165,407,k*30,7,0,0,7); c.stroke(); }
    c.fillStyle='#212121'; rr(c,95,220,140,160,16); c.fill(); c.fillStyle='#263238'; c.fillRect(105,232,120,136); c.fillStyle=THEME.good; c.fillRect(140,290,60*(done?1:(t*0.15)%1),18); c.strokeStyle=THEME.good; c.lineWidth=2; c.strokeRect(138,288,64,22); }
  // the source of the changing field
  const sx=385, cy=240;
  if(ex.src==='magnet'){ c.save(); c.translate(sx,cy); c.rotate(th); c.fillStyle='#e53935'; c.fillRect(0,-16,58,32); c.fillStyle='#1e88e5'; c.fillRect(-58,-16,58,32); c.fillStyle='#fff'; c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',38,0); c.fillText('S',-38,0); c.restore(); }
  else { for(let k=0;k<5;k++){ c.strokeStyle=cs>=0?'#ef6c00':'#6a1b9a'; c.lineWidth=4; c.beginPath(); c.ellipse(sx-24+k*12,cy,8,52,0,0,7); c.stroke(); } }
  label(c,'B = '+s3(p.B)+' mT',sx,cy-104,THEME.vel,16);
  // the coil (back halves, field arrows, front halves)
  const n=clamp(Math.round(3+3*Math.log10(p.N)),3,13), x0=470, x1=650, col='#d98c3a';
  for(let i=0;i<n;i++){ const x=x0+(x1-x0)*i/(n-1); c.strokeStyle='rgba(217,140,58,0.45)'; c.lineWidth=3; c.beginPath(); c.ellipse(x,cy,14,70,0,Math.PI/2,Math.PI*1.5); c.stroke(); }
  const bl=10+150*Math.abs(cs); [-30,0,30].forEach(dy=>{ if(cs>=0) arrow(c,560-bl/2,cy+dy,560+bl/2,cy+dy,THEME.vel,null,3); else arrow(c,560+bl/2,cy+dy,560-bl/2,cy+dy,THEME.vel,null,3); });
  for(let i=0;i<n;i++){ const x=x0+(x1-x0)*i/(n-1); c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.ellipse(x,cy,14,70,0,-Math.PI/2,Math.PI/2); c.stroke(); }
  label(c,'N = '+fmt(p.N)+' · A = '+fmt(p.A)+' cm²',560,cy-104,THEME.ink,16);
  // induced current (Lenz): its direction flips as the flux grows or shrinks
  const il=12+90*Math.abs(sn); if(sn>=0) arrow(c,560-il/2,cy+90,560+il/2,cy+90,THEME.force,null,4); else arrow(c,560+il/2,cy+90,560-il/2,cy+90,THEME.force,null,4);
  label(c,tx('c.lenz'),560,cy+118,THEME.force,15);
  // wires to the meter
  const mx=830, my=290; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x0,cy+70); c.lineTo(x0,375); c.lineTo(mx-64,375); c.lineTo(mx-64,my); c.moveTo(x1,cy+70); c.lineTo(x1,360); c.lineTo(mx+64,360); c.lineTo(mx+64,my); c.stroke();
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(mx,my,82,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke();
  for(let i=-4;i<=4;i++){ const a=-Math.PI/2+i*0.3; c.beginPath(); c.moveTo(mx+66*Math.cos(a),my+66*Math.sin(a)); c.lineTo(mx+76*Math.cos(a),my+76*Math.sin(a)); c.stroke(); }
  const amp=clamp(0.3+0.13*Math.log10(1+r.E),0.3,1.15), na=-Math.PI/2+amp*sn; c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx+70*Math.cos(na),my+70*Math.sin(na)); c.stroke();
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(mx,my,6,0,7); c.fill();
  label(c,'E = '+Es(r.E),mx,my+30,THEME.force,18);
  // Φ and E over one turn: E is biggest where Φ changes fastest
  const gx=380, gw=540, gy=470, gh=50; c.fillStyle=THEME.panel; rr(c,gx-14,gy-gh-14,gw+28,2*gh+28,10); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  [[Math.cos,THEME.vel,'Φ'],[Math.sin,THEME.force,'E']].forEach(([fn,cl,nm],j)=>{ c.strokeStyle=cl; c.lineWidth=3; c.beginPath(); for(let i=0;i<=90;i++){ const a=i/90*2*Math.PI, x=gx+gw*i/90, y=gy-gh*0.9*fn(a); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle=cl; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(nm,gx-10,gy-gh*0.9*fn(0)+(j?14:-12)); });
  const cx=gx+gw*(((th%(2*Math.PI))+2*Math.PI)%(2*Math.PI))/(2*Math.PI); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cx,gy-gh); c.lineTo(cx,gy+gh); c.stroke();
  readout(c,['E = N × ΔΦ ÷ Δt','ΔΦ = B × A = '+sci(r.Phi)+' Wb','Δt = '+s3(p.dt)+' ms','E = '+Es(r.E)],W,16);
},
problems(p,r,ex){
  const cur=ex&&ex.mot?{from:true,q:tx('q1m',{l:fmt(p.l),v:fmt(p.v),B:s3(p.B)}),steps:['E = Bℓv',`E = ${s3(p.B/1000)} T × ${fmt(p.l)} m × ${fmt(p.v)} m/s`],ans:`E = ${Es(r.Em)}`}
    :ex&&ex.self?{from:true,q:tx('q1s',{N:fmt(p.N),A:fmt(p.A),l:fmt(p.l),I:fmt(p.I),dt:s3(p.dt)}),steps:['L = μ₀N²A ÷ ℓ',`L = 4π × 10⁻⁷ × ${fmt(p.N)}² × ${s3(p.A/1e4)} ÷ ${fmt(p.l)} = ${s3(r.L*1000)} mH`,`E = L × ΔI ÷ Δt = ${s3(r.L)} × ${fmt(p.I)} ÷ ${sci(p.dt/1000)}`],ans:`L = ${s3(r.L*1000)} mH · E = ${Es(r.Es)}`}
    :{from:true,q:tx('q1',{N:fmt(p.N),B:s3(p.B),A:fmt(p.A),dt:s3(p.dt)}),steps:[`ΔΦ = B × A = ${s3(p.B/1000)} T × ${s3(p.A/1e4)} m² = ${sci(r.Phi)} Wb`,`Δt = ${s3(p.dt)} ms = ${sci(p.dt/1000)} s`,`E = N × ΔΦ ÷ Δt = ${fmt(p.N)} × ${sci(r.Phi)} ÷ ${sci(p.dt/1000)}`],ans:`E = ${Es(r.E)}`};
  const N2=pick([50,100,200]), P2=pick([0.01,0.02,0.05]), t2=pick([0.1,0.2,0.5]);
  const q2={q:tx('q2',{N:N2,P:P2,t:t2}),steps:['E = N × ΔΦ ÷ Δt',`E = ${N2} × ${P2} ÷ ${t2}`],ans:`E = ${fmt(N2*P2/t2)} V`};
  const N3=pick([100,200,500]), P3=pick([0.002,0.005,0.01]), E3=pick([1,2,5]);
  const q3={q:tx('q3',{N:N3,P:P3,E:E3}),steps:['Δt = N × ΔΦ ÷ E',`Δt = ${N3} × ${P3} ÷ ${E3}`],ans:`Δt = ${fmt(N3*P3/E3)} s`};
  const E4=pick([3,6,12]), a4=pick([2,3]), b4=pick([2,4]);
  const q4={q:tx('q4',{E:E4,a:a4,b:b4}),steps:['E ∝ N ÷ Δt',`E₂ = ${E4} × ${a4} × ${b4}`],ans:`E₂ = ${E4*a4*b4} V`};
  const N5=pick([50,100,200]), A5=pick([100,200,500]), f5=50, B5=pick([0.1,0.2,0.5]), E5=N5*B5*A5/1e4*2*Math.PI*f5;
  const q5={q:tx('q5',{N:N5,A:A5,f:f5,B:B5}),steps:['E₀ = N·B·A·ω,  ω = 2πf = 314 s⁻¹',`E₀ = ${N5} × ${B5} × ${A5/1e4} × 314`],ans:'E₀ = '+fmt(E5,1)+' V'};
  const l6=pick([10,20,50]), v6=pick([2,4,5]), B6=pick([0.2,0.5,1]);
  const q6={q:tx('q6',{l:l6,v:v6,B:B6}),steps:['E = Bℓv',`E = ${B6} × ${l6/100} × ${v6}`],ans:'E = '+fmt(B6*l6/100*v6,3)+' V'};
  const N7=pick([200,500]), M7=pick([1000,2000]), A7=pick([10,20]), l7=pick([0.2,0.5]), I7=pick([2,4]), t7=pick([0.01,0.02]), Mi=MU0*N7*M7*A7/1e4/l7;
  const q7={q:tx('q7',{N1:N7,N2:M7,A:A7,l:l7,I:I7,t:t7}),steps:['M = μ₀N₁N₂A ÷ ℓ',`M = 4π × 10⁻⁷ × ${N7} × ${M7} × ${A7/1e4} ÷ ${l7} = ${s3(Mi*1000)} mH`,`E₂ = M × ΔI ÷ Δt = ${s3(Mi)} × ${I7} ÷ ${t7}`],ans:`M = ${s3(Mi*1000)} mH · E₂ = ${fmt(Mi*I7/t7,3)} V`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  let m; const use=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  if((m=/(\d+)\s*(turns?|vueltas|espiras|फेरे|फेरों|చుట్ల|చుట్టు|சுற்றுகள்|சுற்று|ಸುತ್ತು)/.exec(q))){ setP('N',+m[1]); use(+m[1]); }
  if((m=/(\d+(?:\.\d+)?)\s*(mt|millitesla|t|tesla|टेस्ला|టెస్లా|டெஸ்லா|ಟೆಸ್ಲಾ)(?![a-z])/.exec(q))){ setP('B',+m[1]*(/^m/.test(m[2])?1:1000)); use(+m[1]); }
  if((m=/(\d+(?:\.\d+)?)\s*(cm²|cm2|sq ?cm|m²|m2)/.exec(q))){ setP('A',+m[1]*(/^(cm|sq)/.test(m[2])?1:1e4)); use(+m[1]); }
  if((m=/(\d+(?:\.\d+)?)\s*(khz|hz|hertz|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/.exec(q))&&+m[1]>0){ const f=+m[1]*(m[2]==='khz'?1000:1), d=1000/(4*f); setP('dt',d,tx('und.f',{f:fmt(f),dt:s3(d)})); use(+m[1]); }
  else if((m=/(\d+(?:\.\d+)?)\s*(ms|millisec\w*|मिलीसेकंड|మిల్లీసెకను|மில்லிவினாடி|ಮಿಲಿಸೆಕೆಂಡ್|µs|us|s|secs?|seconds?|segundos?|सेकंड|సెకను|వినాడి|வினாடி|ಸೆಕೆಂಡ್)(?![a-z])/.exec(q))){
    const u=m[2], d=+m[1]*(/^(ms|milli|मिली|మిల్లీ|மில்லி|ಮಿಲಿ)/.test(u)?1:/^(µs|us)$/.test(u)?0.001:1000); setP('dt',d); use(+m[1]); }
  const ls=x.byKind('length'); if(ls[0]){ setP('l',ls[0].v*ls[0].f); ls[0].kind='used'; }
  const vs=x.byKind('speed'); if(vs[0]){ setP('v',vs[0].v*vs[0].f); vs[0].kind='used'; }
  const as=x.byKind('amp'); if(as[0]){ setP('I',as[0].v*as[0].f); as[0].kind='used'; }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","bicycle dynamo: coil of 1200 turns, 5 cm², field 250 mT, a quarter turn takes 25 ms","dynamo",{"N":1200,"A":5,"B":250,"dt":25}],
  ["en","power station generator: 275 turns, area 2000 cm², 1 T field, 50 Hz","generator",{"N":275,"A":2000,"B":1000,"dt":5}],
  ["en","induction cooktop at 25 kHz, 10 mT field through a pan base of 300 cm²","cooktop",{"N":1,"B":10,"A":300,"dt":0.01}],
  ["en","wireless phone charger: 15 turns, 10 cm², 0.5 mT, quarter cycle 0.0015 ms","charger",{"N":15,"A":10,"B":0.5,"dt":0.0015}],
  ["en","now double the turns","charger",{"N":30}],
  ["es","dinamo de bicicleta: bobina de 1200 vueltas, 5 cm², campo de 250 mT, un cuarto de vuelta en 25 ms","dynamo",{"N":1200,"A":5,"B":250,"dt":25}],
  ["es","placa de inducción a 25 kHz, 10 mT en la base de una sartén de 300 cm²","cooktop",{"B":10,"A":300,"dt":0.01}],
  ["hi","साइकिल डायनेमो: 1200 फेरों की कुंडली, 5 cm², 250 mT, 25 ms","dynamo",{"N":1200,"A":5,"B":250,"dt":25}],
  ["hi","इंडक्शन चूल्हा 25 kHz, 10 mT, कड़ाही का तला 300 cm²","cooktop",{"B":10,"A":300,"dt":0.01}],
  ["te","విద్యుత్ కేంద్రం జనరేటర్: 275 చుట్లు, 2000 cm², 1 T, 50 Hz","generator",{"N":275,"A":2000,"B":1000,"dt":5}],
  ["te","సైకిల్ డైనమో: 1200 చుట్లు, 5 cm², 250 mT, 25 ms","dynamo",{"N":1200,"A":5,"B":250,"dt":25}],
  ["ta","இண்டக்ஷன் அடுப்பு 25 kHz, 10 mT, பாத்திர அடிப்பகுதி 300 cm²","cooktop",{"B":10,"A":300,"dt":0.01}],
  ["ta","மிதிவண்டி டைனமோ கம்பிச்சுருள்: 1200 சுற்றுகள், 5 cm², 250 mT, 25 ms","dynamo",{"N":1200,"A":5,"B":250,"dt":25}],
  ["kn","ವೈರ್‌ಲೆಸ್ ಫೋನ್ ಚಾರ್ಜರ್: 15 ಸುತ್ತುಗಳು, 10 cm², 0.5 mT, 0.0015 ms","charger",{"N":15,"A":10,"B":0.5,"dt":0.0015}],
  ["kn","ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಜನರೇಟರ್: 275 ಸುತ್ತುಗಳು, 2000 cm², 1 T, 50 Hz","generator",{"N":275,"A":2000,"B":1000,"dt":5}],
  ["en","motional emf: aircraft wing 40 m long flying at 250 m/s through Earth's vertical field of 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["en","self-inductance: coil of 1000 turns, 10 cm², 0.1 m long, 0.5 A switched off in 0.05 ms flashes a neon lamp","neon",{"N":1000,"A":10,"l":0.1,"I":0.5,"dt":0.05}],
  ["es","fem de movimiento: ala de avión de 40 m a 250 m/s en el campo terrestre de 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["es","autoinductancia: bobina de 1000 vueltas, 10 cm², 0.5 A cortada en 0.05 ms enciende un neón","neon",{"N":1000,"A":10,"I":0.5,"dt":0.05}],
  ["hi","गतिक विद्युत वाहक बल: 40 मीटर का हवाई जहाज़ का पंख 250 m/s पर, 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["hi","स्वप्रेरकत्व: 1000 फेरों की कुंडली, 10 cm², 0.5 A को 0.05 ms में बंद करने पर नियॉन चमकता है","neon",{"N":1000,"A":10,"I":0.5,"dt":0.05}],
  ["te","చలన విద్యుచ్ఛాలక బలం: 40 మీటర్ల విమానం రెక్క 250 m/s, 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["te","స్వయం ప్రేరకత్వం: 1000 చుట్ల తీగచుట్ట, 10 cm², 0.5 A ను 0.05 ms లో ఆపితే నియాన్ వెలుగుతుంది","neon",{"N":1000,"A":10,"I":0.5,"dt":0.05}],
  ["ta","இயக்க மின்னியக்கு விசை: 40 மீட்டர் விமான இறக்கை 250 m/s, 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["ta","தன் மின்தூண்டல்: 1000 சுற்றுகள் சுருள், 10 cm², 0.5 A ஐ 0.05 ms இல் நிறுத்த நியான் ஒளிர்கிறது","neon",{"N":1000,"A":10,"I":0.5,"dt":0.05}],
  ["kn","ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ: 40 ಮೀಟರ್ ವಿಮಾನದ ರೆಕ್ಕೆ 250 m/s, 0.04 mT","wing",{"l":40,"v":250,"B":0.04}],
  ["kn","ಸ್ವಪ್ರೇರಕತೆ: 1000 ಸುತ್ತುಗಳ ಸುರುಳಿ, 10 cm², 0.5 A ಅನ್ನು 0.05 ms ನಲ್ಲಿ ನಿಲ್ಲಿಸಿದರೆ ನಿಯಾನ್ ಮಿನುಗುತ್ತದೆ","neon",{"N":1000,"A":10,"I":0.5,"dt":0.05}]
],
// every string, by language; keys are written without the "induction." prefix
i18n:{
 en:{
  "p.l":"rod or coil length ℓ","p.v":"speed v (moving rod)","p.I":"current I (self-induction)","ex.wing":"✈️ Aircraft wing cutting Earth's field (motional EMF)","ex.neon":"💡 Coil flashes a neon lamp (self-induction)","v.B":"field B","v.l":"length ℓ","v.v":"speed v","v.L":"self-inductance L = μ₀N²A ÷ ℓ","v.I":"current switched off","v.U":"energy stored ½LI²","t1m":"A conductor ℓ = {l} m long moving at v = {v} m/s across B = {B} mT sweeps out flux at the rate Bℓv, so E = Bℓv = {E}.","t2m":"The free charges in the moving metal feel the magnetic force F = q·v·B, which pushes them to one end: that separated charge is the motional EMF. No coil and no changing field are needed, just motion across the field.","t3m":"Ask: why can't a pilot light a bulb from this EMF? (Any wire joined to the wingtips moves with the plane and picks up the same EMF, so they cancel.)","t4.wing":"Earth's vertical field is about 40 µT; a 40 m wing at 250 m/s gives only about {E}. A metal rod sliding on rails in a lab magnet, or a train axle, works the same way.","t1s":"Self-inductance of this coil: L = μ₀N²A ÷ ℓ = {L} mH. Cutting {I} A off in {dt} ms induces E = L × ΔI ÷ Δt = {E}.","t2s":"By Lenz's law the coil tries to keep the current flowing, so the voltage leaps up the moment the switch opens: enough to flash a neon lamp from one small cell.","t3.neon":"Ask: why does the neon flash only when the switch is opened, not when it is closed?","t4.neon":"The energy stored in the coil, ½LI² = {U} mJ, goes into the flash. Car spark plugs and electric fences use the same idea. Use only one small cell for this school demonstration.","t5":"AC generator: a coil turning at angular speed ω in a field gives e = N·B·A·ω sin ωt. Here ω = 2π ÷ (4Δt) = {w} s⁻¹, so the peak EMF is E₀ = N·B·A·ω = {E0}.","t6":"Eddy currents: a changing field also drives swirling currents inside solid metal. They heat an induction-cooktop pan, brake trains and power metal detectors; transformer cores are built from thin insulated sheets to stop them wasting energy.","t7":"Mutual inductance: when the current in one coil changes, a nearby coil gets an EMF E₂ = M × ΔI₁ ÷ Δt. For two coils on one core, M = μ₀N₁N₂A ÷ ℓ. Wireless chargers and transformers work this way.","q1m":"On the board: a conductor {l} m long moves at {v} m/s at right angles to a field of {B} mT. Find the EMF between its ends.","q1s":"On the board: an air-cored coil has {N} turns, area {A} cm² and length {l} m. A current of {I} A in it is switched off in {dt} ms. Find its self-inductance and the induced EMF.","q5":"An AC generator coil has {N} turns of area {A} cm² and turns at {f} Hz in a field of {B} T. Find the peak EMF.","q6":"A metal rod {l} cm long slides along rails at {v} m/s across a field of {B} T. Find the EMF across it.","q7":"Two coils are wound on one core of area {A} cm² and length {l} m, with N₁ = {N1} and N₂ = {N2} turns. Find their mutual inductance and the EMF in coil 2 when the current in coil 1 falls by {I} A in {t} s.","c.push":"pushes charges to the wingtips","c.open":"switch opened","c.closed":"switch closed","c.neon":"neon lamp",
  "name":"Electromagnetic Induction",
  "fsub":"Faraday: induced EMF = turns × rate of change of magnetic flux (Φ = B × A); Lenz: the induced current opposes the change",
  "idea":"A changing magnetic field through a coil makes a voltage (EMF) in it. The faster the flux changes and the more turns there are, the bigger the EMF.",
  "p.N":"turns in the coil N","p.B":"magnetic field B","p.A":"coil area A","p.dt":"time for the flux to change Δt",
  "ex.dynamo":"🚲 Bicycle dynamo","ex.generator":"🏭 Power-station generator","ex.cooktop":"🍳 Induction cooktop","ex.charger":"📱 Wireless phone charger",
  "v.N":"turns N","v.Phi":"flux change ΔΦ = B × A","v.dt":"time Δt","v.rate":"rate of change ΔΦ ÷ Δt","v.E":"induced EMF E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}.",
  "t2":"Lenz's law: the induced current flows so that its own magnetism opposes the change. That is why a dynamo is harder to turn when the lamp is on.",
  "t3":"Ask: name three ways to get a bigger EMF. (More turns, a stronger field or a bigger coil, a faster change.)",
  "t4.dynamo":"Pedal faster and each quarter turn takes less time, so E rises and the lamp glows brighter. Here E = {E}.",
  "t4.generator":"Power stations spin huge coils 50 times a second (60 in the US), giving about {E}; transformers then raise the voltage for the power lines.",
  "t4.cooktop":"The field changes 25 000 times a second and drives currents in the steel pan base (about {E} around it), so the pan heats while the glass top stays cool. Only iron or steel pans work.",
  "t4.charger":"The pad's coil makes a changing field; the phone's coil picks it up as about {E}. No wire is needed, but the coils must be close and lined up.",
  "c.lenz":"induced current",
  "q1":"On the board: a coil of {N} turns and area {A} cm² sits in a field of {B} mT that falls to zero in {dt} ms. Find the induced EMF.",
  "q2":"The flux through a coil of {N} turns changes by {P} Wb in {t} s. Find the induced EMF.",
  "q3":"A magnet pushed into a coil of {N} turns changes the flux by {P} Wb. How quickly must it move to give {E} V?",
  "q4":"A dynamo gives {E} V. You use a coil with {a} times as many turns and turn it {b} times as fast. What EMF do you get now?",
  "und.f":"{f} Hz: a quarter cycle takes Δt = {dt} ms"
 },
 es:{
  "p.l":"longitud ℓ de la barra o bobina","p.v":"rapidez v (barra en movimiento)","p.I":"corriente I (autoinducción)","ex.wing":"✈️ Ala de avión que corta el campo terrestre (FEM de movimiento)","ex.neon":"💡 Una bobina enciende una lámpara de neón (autoinducción)","v.B":"campo B","v.l":"longitud ℓ","v.v":"rapidez v","v.L":"autoinductancia L = μ₀N²A ÷ ℓ","v.I":"corriente que se corta","v.U":"energía almacenada ½LI²","t1m":"Un conductor de ℓ = {l} m que se mueve a v = {v} m/s a través de B = {B} mT barre flujo al ritmo Bℓv, así que E = Bℓv = {E}.","t2m":"Las cargas libres del metal en movimiento sienten la fuerza magnética F = q·v·B, que las empuja hacia un extremo: esa carga separada es la FEM de movimiento. No hace falta bobina ni campo variable, solo moverse a través del campo.","t3m":"Pregunta: ¿por qué un piloto no puede encender una bombilla con esta FEM? (Cualquier cable unido a las puntas de las alas se mueve con el avión y recoge la misma FEM, así que se anulan.)","t4.wing":"El campo vertical terrestre es de unos 40 µT; un ala de 40 m a 250 m/s da solo unos {E}. Una barra metálica que se desliza sobre rieles en un imán de laboratorio, o el eje de un tren, funcionan igual.","t1s":"Autoinductancia de esta bobina: L = μ₀N²A ÷ ℓ = {L} mH. Cortar {I} A en {dt} ms induce E = L × ΔI ÷ Δt = {E}.","t2s":"Por la ley de Lenz la bobina intenta mantener la corriente, así que la tensión salta en el instante en que se abre el interruptor: basta para encender un neón con una sola pila pequeña.","t3.neon":"Pregunta: ¿por qué el neón destella solo al abrir el interruptor y no al cerrarlo?","t4.neon":"La energía guardada en la bobina, ½LI² = {U} mJ, va al destello. Las bujías de los coches y las cercas eléctricas usan la misma idea. Usa solo una pila pequeña en esta demostración escolar.","t5":"Generador de CA: una bobina que gira con velocidad angular ω en un campo da e = N·B·A·ω sen ωt. Aquí ω = 2π ÷ (4Δt) = {w} s⁻¹, así que la FEM máxima es E₀ = N·B·A·ω = {E0}.","t6":"Corrientes de Foucault: un campo variable también crea corrientes en remolino dentro del metal macizo. Calientan la sartén de una placa de inducción, frenan trenes y hacen funcionar detectores de metales; los núcleos de los transformadores se hacen de chapas finas aisladas para que no desperdicien energía.","t7":"Inductancia mutua: cuando cambia la corriente en una bobina, una bobina cercana recibe una FEM E₂ = M × ΔI₁ ÷ Δt. Para dos bobinas en un mismo núcleo, M = μ₀N₁N₂A ÷ ℓ. Los cargadores inalámbricos y los transformadores funcionan así.","q1m":"En la pizarra: un conductor de {l} m se mueve a {v} m/s perpendicular a un campo de {B} mT. Halla la FEM entre sus extremos.","q1s":"En la pizarra: una bobina con núcleo de aire tiene {N} vueltas, área {A} cm² y longitud {l} m. Una corriente de {I} A se corta en {dt} ms. Halla su autoinductancia y la FEM inducida.","q5":"La bobina de un generador de CA tiene {N} vueltas de {A} cm² y gira a {f} Hz en un campo de {B} T. Halla la FEM máxima.","q6":"Una barra metálica de {l} cm se desliza sobre rieles a {v} m/s a través de un campo de {B} T. Halla la FEM entre sus extremos.","q7":"Dos bobinas están en un mismo núcleo de {A} cm² de área y {l} m de longitud, con N₁ = {N1} y N₂ = {N2} vueltas. Halla su inductancia mutua y la FEM en la bobina 2 cuando la corriente de la bobina 1 baja {I} A en {t} s.","c.push":"empuja cargas a las puntas","c.open":"interruptor abierto","c.closed":"interruptor cerrado","c.neon":"lámpara de neón",
  "name":"Inducción electromagnética",
  "fsub":"Faraday: fem inducida = número de vueltas × rapidez de cambio del flujo magnético (Φ = B × A); Lenz: la corriente inducida se opone al cambio",
  "idea":"Un campo magnético que cambia dentro de una bobina produce en ella un voltaje (fem). Cuanto más rápido cambia el flujo y más vueltas hay, mayor es la fem.",
  "p.N":"vueltas de la bobina N","p.B":"campo magnético B","p.A":"área de la bobina A","p.dt":"tiempo del cambio de flujo Δt",
  "ex.dynamo":"🚲 Dinamo de bicicleta","ex.generator":"🏭 Generador de una central eléctrica","ex.cooktop":"🍳 Cocina de inducción","ex.charger":"📱 Cargador inalámbrico",
  "v.N":"vueltas N","v.Phi":"cambio de flujo ΔΦ = B × A","v.dt":"tiempo Δt","v.rate":"rapidez de cambio ΔΦ ÷ Δt","v.E":"fem inducida E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}.",
  "t2":"Ley de Lenz: la corriente inducida circula de modo que su propio magnetismo se opone al cambio. Por eso cuesta más girar una dinamo cuando el foco está encendido.",
  "t3":"Pregunta: di tres maneras de obtener una fem mayor. (Más vueltas, un campo más fuerte o una bobina más grande, un cambio más rápido.)",
  "t4.dynamo":"Si pedaleas más rápido, cada cuarto de vuelta dura menos, E aumenta y el foco brilla más. Aquí E = {E}.",
  "t4.generator":"Las centrales giran bobinas enormes 50 veces por segundo (60 en EE. UU.) y dan unos {E}; luego los transformadores elevan el voltaje para las líneas.",
  "t4.cooktop":"El campo cambia 25 000 veces por segundo e induce corrientes en la base de acero de la sartén (unos {E} a su alrededor): la sartén se calienta y el vidrio no. Solo sirven sartenes de hierro o acero.",
  "t4.charger":"La bobina de la base crea un campo que cambia; la bobina del teléfono lo recoge como unos {E}. No hace falta cable, pero las bobinas deben estar cerca y alineadas.",
  "c.lenz":"corriente inducida",
  "q1":"En la pizarra: una bobina de {N} vueltas y {A} cm² de área está en un campo de {B} mT que baja a cero en {dt} ms. Halla la fem inducida.",
  "q2":"El flujo en una bobina de {N} vueltas cambia {P} Wb en {t} s. Halla la fem inducida.",
  "q3":"Un imán que entra en una bobina de {N} vueltas cambia el flujo en {P} Wb. ¿En cuánto tiempo debe entrar para dar {E} V?",
  "q4":"Una dinamo da {E} V. Usas una bobina con {a} veces más vueltas y la giras {b} veces más rápido. ¿Qué fem obtienes ahora?",
  "und.f":"{f} Hz: un cuarto de ciclo dura Δt = {dt} ms"
 },
 hi:{
  "p.l":"छड़ या कुंडली की लंबाई ℓ","p.v":"चाल v (गतिमान छड़)","p.I":"धारा I (स्वप्रेरण)","ex.wing":"✈️ पृथ्वी के क्षेत्र को काटता हवाई जहाज़ का पंख (गतिक विद्युत वाहक बल)","ex.neon":"💡 कुंडली से नियॉन लैंप चमकना (स्वप्रेरण)","v.B":"क्षेत्र B","v.l":"लंबाई ℓ","v.v":"चाल v","v.L":"स्वप्रेरकत्व L = μ₀N²A ÷ ℓ","v.I":"बंद की गई धारा","v.U":"संचित ऊर्जा ½LI²","t1m":"ℓ = {l} m लंबा चालक B = {B} mT के आर-पार v = {v} m/s से चलते हुए Bℓv की दर से फ़्लक्स काटता है, इसलिए E = Bℓv = {E}।","t2m":"गतिमान धातु के मुक्त आवेशों पर चुंबकीय बल F = q·v·B लगता है, जो उन्हें एक सिरे की ओर धकेलता है: यही अलग हुआ आवेश गतिक विद्युत वाहक बल है। न कुंडली चाहिए न बदलता क्षेत्र, केवल क्षेत्र के आर-पार गति।","t3m":"पूछिए: पायलट इस विद्युत वाहक बल से बल्ब क्यों नहीं जला सकता? (पंख के सिरों से जुड़ा कोई भी तार विमान के साथ चलता है और वही विद्युत वाहक बल पाता है, इसलिए दोनों निरस्त हो जाते हैं।)","t4.wing":"पृथ्वी का ऊर्ध्वाधर क्षेत्र लगभग 40 µT है; 250 m/s पर 40 m का पंख केवल लगभग {E} देता है। प्रयोगशाला के चुंबक में पटरियों पर फिसलती धातु की छड़, या रेल का धुरा, इसी तरह काम करते हैं।","t1s":"इस कुंडली का स्वप्रेरकत्व: L = μ₀N²A ÷ ℓ = {L} mH। {I} A धारा को {dt} ms में बंद करने पर E = L × ΔI ÷ Δt = {E} प्रेरित होता है।","t2s":"लेंज़ के नियम से कुंडली धारा को बहते रखना चाहती है, इसलिए स्विच खुलते ही वोल्टता उछल जाती है: एक छोटे सेल से नियॉन लैंप चमकाने के लिए काफ़ी।","t3.neon":"पूछिए: नियॉन केवल स्विच खोलने पर क्यों चमकता है, बंद करने पर क्यों नहीं?","t4.neon":"कुंडली में संचित ऊर्जा ½LI² = {U} mJ चमक में जाती है। कार के स्पार्क प्लग और बिजली की बाड़ इसी विचार पर चलते हैं। विद्यालय के इस प्रदर्शन में केवल एक छोटा सेल लें।","t5":"प्रत्यावर्ती धारा जनित्र: कोणीय चाल ω से क्षेत्र में घूमती कुंडली e = N·B·A·ω sin ωt देती है। यहाँ ω = 2π ÷ (4Δt) = {w} s⁻¹, इसलिए शिखर विद्युत वाहक बल E₀ = N·B·A·ω = {E0}।","t6":"भँवर धाराएँ: बदलता क्षेत्र ठोस धातु के अंदर भी घूमती धाराएँ चलाता है। ये इंडक्शन चूल्हे के बर्तन को गरम करती हैं, रेलगाड़ियों को ब्रेक लगाती हैं और धातु संसूचक चलाती हैं; ट्रांसफ़ॉर्मर के क्रोड पतली विद्युतरोधी पट्टियों से बनते हैं ताकि ऊर्जा व्यर्थ न हो।","t7":"अन्योन्य प्रेरकत्व: एक कुंडली की धारा बदलने पर पास की कुंडली में विद्युत वाहक बल E₂ = M × ΔI₁ ÷ Δt आता है। एक ही क्रोड पर दो कुंडलियों के लिए M = μ₀N₁N₂A ÷ ℓ। बेतार चार्जर और ट्रांसफ़ॉर्मर ऐसे ही काम करते हैं।","q1m":"बोर्ड पर: {l} m लंबा चालक {B} mT के क्षेत्र के लंबवत {v} m/s से चलता है। उसके सिरों के बीच विद्युत वाहक बल ज्ञात करें।","q1s":"बोर्ड पर: वायु क्रोड वाली कुंडली में {N} फेरे हैं, क्षेत्रफल {A} cm² और लंबाई {l} m। उसमें {I} A धारा {dt} ms में बंद की जाती है। स्वप्रेरकत्व और प्रेरित विद्युत वाहक बल ज्ञात करें।","q5":"प्रत्यावर्ती धारा जनित्र की कुंडली में {A} cm² क्षेत्रफल के {N} फेरे हैं और वह {B} T के क्षेत्र में {f} Hz पर घूमती है। शिखर विद्युत वाहक बल ज्ञात करें।","q6":"{l} cm लंबी धातु की छड़ {B} T के क्षेत्र के आर-पार पटरियों पर {v} m/s से फिसलती है। उसके सिरों के बीच विद्युत वाहक बल ज्ञात करें।","q7":"{A} cm² क्षेत्रफल और {l} m लंबाई के एक क्रोड पर दो कुंडलियाँ हैं, N₁ = {N1} और N₂ = {N2} फेरे। उनका अन्योन्य प्रेरकत्व और कुंडली 1 की धारा {t} s में {I} A घटने पर कुंडली 2 में विद्युत वाहक बल ज्ञात करें।","c.push":"आवेशों को पंख के सिरों की ओर धकेलता है","c.open":"स्विच खुला","c.closed":"स्विच बंद","c.neon":"नियॉन लैंप",
  "name":"विद्युत चुंबकीय प्रेरण",
  "fsub":"फैराडे: प्रेरित विद्युत वाहक बल = फेरों की संख्या × चुंबकीय फ्लक्स के परिवर्तन की दर (Φ = B × A); लेंज: प्रेरित धारा परिवर्तन का विरोध करती है",
  "idea":"कुंडली से गुजरता बदलता चुंबकीय क्षेत्र उसमें विभवांतर (विद्युत वाहक बल) उत्पन्न करता है। फ्लक्स जितनी तेज़ी से बदले और फेरे जितने अधिक हों, यह उतना ही बड़ा होता है।",
  "p.N":"कुंडली के फेरे N","p.B":"चुंबकीय क्षेत्र B","p.A":"कुंडली का क्षेत्रफल A","p.dt":"फ्लक्स बदलने का समय Δt",
  "ex.dynamo":"🚲 साइकिल का डायनेमो","ex.generator":"🏭 बिजलीघर का जनित्र","ex.cooktop":"🍳 इंडक्शन चूल्हा","ex.charger":"📱 वायरलेस फ़ोन चार्जर",
  "v.N":"फेरे N","v.Phi":"फ्लक्स परिवर्तन ΔΦ = B × A","v.dt":"समय Δt","v.rate":"परिवर्तन की दर ΔΦ ÷ Δt","v.E":"प्रेरित विद्युत वाहक बल E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}।",
  "t2":"लेंज का नियम: प्रेरित धारा ऐसी दिशा में बहती है कि उसका अपना चुंबकत्व परिवर्तन का विरोध करे। इसीलिए बल्ब जलने पर डायनेमो घुमाना कठिन लगता है।",
  "t3":"पूछिए: बड़ा विद्युत वाहक बल पाने के तीन तरीके बताइए। (अधिक फेरे, प्रबल क्षेत्र या बड़ी कुंडली, तेज़ परिवर्तन।)",
  "t4.dynamo":"तेज़ पैडल चलाने पर हर चौथाई चक्कर कम समय लेता है, इसलिए E बढ़ता है और बल्ब तेज़ जलता है। यहाँ E = {E}।",
  "t4.generator":"बिजलीघरों में विशाल कुंडलियाँ प्रति सेकंड 50 बार (अमेरिका में 60) घूमती हैं और लगभग {E} देती हैं; फिर ट्रांसफ़ॉर्मर लाइनों के लिए विभवांतर बढ़ाते हैं।",
  "t4.cooktop":"क्षेत्र प्रति सेकंड 25 000 बार बदलता है और स्टील के बर्तन के तले में धाराएँ बहाता है (उसके चारों ओर लगभग {E}): बर्तन गर्म होता है, काँच की सतह नहीं। केवल लोहे या स्टील के बर्तन चलते हैं।",
  "t4.charger":"पैड की कुंडली बदलता क्षेत्र बनाती है; फ़ोन की कुंडली उसे लगभग {E} के रूप में ग्रहण करती है। तार नहीं चाहिए, पर कुंडलियाँ पास और सीध में होनी चाहिए।",
  "c.lenz":"प्रेरित धारा",
  "q1":"बोर्ड पर: {N} फेरों और {A} cm² क्षेत्रफल की कुंडली {B} mT के क्षेत्र में है, जो {dt} ms में शून्य हो जाता है। प्रेरित विद्युत वाहक बल ज्ञात कीजिए।",
  "q2":"{N} फेरों की कुंडली से गुजरता फ्लक्स {t} s में {P} Wb बदलता है। प्रेरित विद्युत वाहक बल ज्ञात कीजिए।",
  "q3":"{N} फेरों की कुंडली में धकेला गया चुंबक फ्लक्स को {P} Wb बदलता है। {E} V पाने के लिए यह कितने समय में होना चाहिए?",
  "q4":"एक डायनेमो {E} V देता है। आप {a} गुने फेरों की कुंडली लेते हैं और उसे {b} गुना तेज़ घुमाते हैं। अब कितना विद्युत वाहक बल मिलेगा?",
  "und.f":"{f} Hz: चौथाई चक्र में Δt = {dt} ms"
 },
 te:{
  "p.l":"కడ్డీ లేదా తీగచుట్ట పొడవు ℓ","p.v":"వేగం v (కదిలే కడ్డీ)","p.I":"ప్రవాహం I (స్వయం ప్రేరణ)","ex.wing":"✈️ భూ క్షేత్రాన్ని ఖండించే విమానం రెక్క (చలన విద్యుచ్ఛాలక బలం)","ex.neon":"💡 తీగచుట్ట నియాన్ దీపాన్ని వెలిగిస్తుంది (స్వయం ప్రేరణ)","v.B":"క్షేత్రం B","v.l":"పొడవు ℓ","v.v":"వేగం v","v.L":"స్వయం ప్రేరకత్వం L = μ₀N²A ÷ ℓ","v.I":"ఆపిన ప్రవాహం","v.U":"నిల్వ శక్తి ½LI²","t1m":"ℓ = {l} m పొడవైన వాహకం B = {B} mT గుండా v = {v} m/s తో కదులుతూ Bℓv రేటుతో అభివాహాన్ని ఖండిస్తుంది, కాబట్టి E = Bℓv = {E}.","t2m":"కదిలే లోహంలోని స్వేచ్ఛా ఆవేశాలపై అయస్కాంత బలం F = q·v·B పనిచేసి వాటిని ఒక కొనకు నెడుతుంది: ఆ వేరైన ఆవేశమే చలన విద్యుచ్ఛాలక బలం. తీగచుట్ట గానీ మారే క్షేత్రం గానీ అవసరం లేదు, క్షేత్రం గుండా కదలిక చాలు.","t3m":"అడగండి: పైలట్ ఈ విద్యుచ్ఛాలక బలంతో బల్బు ఎందుకు వెలిగించలేడు? (రెక్క కొనలకు కలిపిన ఏ తీగైనా విమానంతో కదిలి అదే బలాన్ని పొందుతుంది, కాబట్టి రద్దవుతాయి.)","t4.wing":"భూమి నిలువు క్షేత్రం సుమారు 40 µT; 250 m/s వద్ద 40 m రెక్క సుమారు {E} మాత్రమే ఇస్తుంది. ప్రయోగశాల అయస్కాంతంలో పట్టాలపై జారే లోహపు కడ్డీ, రైలు ఇరుసు కూడా ఇలాగే పనిచేస్తాయి.","t1s":"ఈ తీగచుట్ట స్వయం ప్రేరకత్వం: L = μ₀N²A ÷ ℓ = {L} mH. {I} A ప్రవాహాన్ని {dt} ms లో ఆపితే E = L × ΔI ÷ Δt = {E} ప్రేరితమవుతుంది.","t2s":"లెంజ్ నియమం ప్రకారం తీగచుట్ట ప్రవాహాన్ని కొనసాగించాలని ప్రయత్నిస్తుంది, కాబట్టి స్విచ్ తెరిచిన క్షణం వోల్టేజి ఎగబాకుతుంది: ఒక చిన్న ఘటంతోనే నియాన్ దీపం వెలగడానికి చాలు.","t3.neon":"అడగండి: స్విచ్ తెరిచినప్పుడే నియాన్ ఎందుకు మెరుస్తుంది, మూసినప్పుడు ఎందుకు కాదు?","t4.neon":"తీగచుట్టలో నిల్వ శక్తి ½LI² = {U} mJ మెరుపులోకి వెళ్తుంది. కారు స్పార్క్ ప్లగ్‌లు, విద్యుత్ కంచెలు ఇదే ఆలోచనతో పనిచేస్తాయి. ఈ పాఠశాల ప్రదర్శనకు ఒక చిన్న ఘటాన్ని మాత్రమే వాడండి.","t5":"ఏసీ జనరేటర్: క్షేత్రంలో కోణీయ వేగం ω తో తిరిగే తీగచుట్ట e = N·B·A·ω sin ωt ఇస్తుంది. ఇక్కడ ω = 2π ÷ (4Δt) = {w} s⁻¹, కాబట్టి గరిష్ఠ విద్యుచ్ఛాలక బలం E₀ = N·B·A·ω = {E0}.","t6":"ఎడ్డీ ప్రవాహాలు: మారే క్షేత్రం ఘన లోహం లోపల సుడి తిరిగే ప్రవాహాలను కూడా నడుపుతుంది. అవి ఇండక్షన్ స్టవ్ పాత్రను వేడి చేస్తాయి, రైళ్లకు బ్రేక్ వేస్తాయి, లోహ శోధకాలను నడుపుతాయి; శక్తి వృథా కాకుండా ట్రాన్స్‌ఫార్మర్ కోర్లను పలుచని రోధక పొరలతో చేస్తారు.","t7":"అన్యోన్య ప్రేరకత్వం: ఒక తీగచుట్టలో ప్రవాహం మారితే దగ్గరి తీగచుట్టలో E₂ = M × ΔI₁ ÷ Δt వస్తుంది. ఒకే కోర్‌పై రెండు తీగచుట్టలకు M = μ₀N₁N₂A ÷ ℓ. వైర్‌లెస్ ఛార్జర్లు, ట్రాన్స్‌ఫార్మర్లు ఇలాగే పనిచేస్తాయి.","q1m":"బోర్డుపై: {l} m పొడవైన వాహకం {B} mT క్షేత్రానికి లంబంగా {v} m/s తో కదులుతుంది. దాని కొనల మధ్య విద్యుచ్ఛాలక బలం కనుగొనండి.","q1s":"బోర్డుపై: గాలి కోర్ గల తీగచుట్టకు {N} చుట్లు, వైశాల్యం {A} cm², పొడవు {l} m. దానిలోని {I} A ప్రవాహాన్ని {dt} ms లో ఆపారు. స్వయం ప్రేరకత్వం, ప్రేరిత విద్యుచ్ఛాలక బలం కనుగొనండి.","q5":"ఏసీ జనరేటర్ తీగచుట్టకు {A} cm² వైశాల్యం గల {N} చుట్లు, అది {B} T క్షేత్రంలో {f} Hz తో తిరుగుతుంది. గరిష్ఠ విద్యుచ్ఛాలక బలం కనుగొనండి.","q6":"{l} cm పొడవైన లోహపు కడ్డీ {B} T క్షేత్రం గుండా పట్టాలపై {v} m/s తో జారుతుంది. దాని కొనల మధ్య విద్యుచ్ఛాలక బలం కనుగొనండి.","q7":"{A} cm² వైశాల్యం, {l} m పొడవు గల ఒకే కోర్‌పై రెండు తీగచుట్టలు ఉన్నాయి, N₁ = {N1}, N₂ = {N2} చుట్లు. వాటి అన్యోన్య ప్రేరకత్వం, తీగచుట్ట 1 ప్రవాహం {t} s లో {I} A తగ్గినప్పుడు తీగచుట్ట 2 లో విద్యుచ్ఛాలక బలం కనుగొనండి.","c.push":"ఆవేశాలను రెక్క కొనలకు నెడుతుంది","c.open":"స్విచ్ తెరిచారు","c.closed":"స్విచ్ మూసారు","c.neon":"నియాన్ దీపం",
  "name":"విద్యుదయస్కాంత ప్రేరణ",
  "fsub":"ఫారడే: ప్రేరిత విద్యుచ్ఛాలక బలం = చుట్ల సంఖ్య × అయస్కాంత అభివాహం మారే రేటు (Φ = B × A); లెంజ్: ప్రేరిత విద్యుత్ ప్రవాహం మార్పును వ్యతిరేకిస్తుంది",
  "idea":"తీగచుట్ట గుండా మారుతున్న అయస్కాంత క్షేత్రం దానిలో పొటెన్షియల్ భేదాన్ని (విద్యుచ్ఛాలక బలం) కలిగిస్తుంది. అభివాహం ఎంత వేగంగా మారితే, చుట్లు ఎన్ని ఎక్కువైతే అది అంత పెద్దది.",
  "p.N":"తీగచుట్టలో చుట్లు N","p.B":"అయస్కాంత క్షేత్రం B","p.A":"తీగచుట్ట వైశాల్యం A","p.dt":"అభివాహం మారే కాలం Δt",
  "ex.dynamo":"🚲 సైకిల్ డైనమో","ex.generator":"🏭 విద్యుత్ కేంద్రం జనరేటర్","ex.cooktop":"🍳 ఇండక్షన్ పొయ్యి","ex.charger":"📱 వైర్‌లెస్ ఫోన్ ఛార్జర్",
  "v.N":"చుట్లు N","v.Phi":"అభివాహ మార్పు ΔΦ = B × A","v.dt":"కాలం Δt","v.rate":"మార్పు రేటు ΔΦ ÷ Δt","v.E":"ప్రేరిత విద్యుచ్ఛాలక బలం E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}.",
  "t2":"లెంజ్ నియమం: ప్రేరిత ప్రవాహం తన అయస్కాంతత్వం మార్పును వ్యతిరేకించే దిశలో ప్రవహిస్తుంది. అందుకే బల్బు వెలుగుతున్నప్పుడు డైనమో తిప్పడం కష్టం.",
  "t3":"అడగండి: ఎక్కువ విద్యుచ్ఛాలక బలం పొందడానికి మూడు మార్గాలు చెప్పండి. (ఎక్కువ చుట్లు, బలమైన క్షేత్రం లేదా పెద్ద తీగచుట్ట, వేగవంతమైన మార్పు.)",
  "t4.dynamo":"వేగంగా తొక్కితే ప్రతి పావు భ్రమణానికి తక్కువ కాలం పడుతుంది, కాబట్టి E పెరిగి బల్బు ప్రకాశవంతంగా వెలుగుతుంది. ఇక్కడ E = {E}.",
  "t4.generator":"విద్యుత్ కేంద్రాల్లో పెద్ద తీగచుట్టలు సెకనుకు 50 సార్లు (అమెరికాలో 60) తిరుగుతూ దాదాపు {E} ఇస్తాయి; తర్వాత ట్రాన్స్‌ఫార్మర్లు లైన్ల కోసం వోల్టేజిని పెంచుతాయి.",
  "t4.cooktop":"క్షేత్రం సెకనుకు 25 000 సార్లు మారి ఉక్కు పాత్ర అడుగుభాగంలో ప్రవాహాలను కలిగిస్తుంది (దాని చుట్టూ దాదాపు {E}): పాత్ర వేడెక్కుతుంది, గాజు పైభాగం వేడెక్కదు. ఇనుము లేదా ఉక్కు పాత్రలే పనిచేస్తాయి.",
  "t4.charger":"ప్యాడ్‌లోని తీగచుట్ట మారే క్షేత్రాన్ని సృష్టిస్తుంది; ఫోన్‌లోని తీగచుట్ట దాన్ని దాదాపు {E} గా అందుకుంటుంది. తీగ అవసరం లేదు, కానీ తీగచుట్టలు దగ్గరగా, సరిగ్గా ఎదురెదురుగా ఉండాలి.",
  "c.lenz":"ప్రేరిత ప్రవాహం",
  "q1":"బోర్డుపై: {N} చుట్లు, {A} cm² వైశాల్యం ఉన్న తీగచుట్ట {B} mT క్షేత్రంలో ఉంది, అది {dt} ms లో సున్నా అవుతుంది. ప్రేరిత విద్యుచ్ఛాలక బలం కనుగొనండి.",
  "q2":"{N} చుట్ల తీగచుట్ట గుండా అభివాహం {t} s లో {P} Wb మారుతుంది. ప్రేరిత విద్యుచ్ఛాలక బలం కనుగొనండి.",
  "q3":"{N} చుట్ల తీగచుట్టలోకి నెట్టిన అయస్కాంతం అభివాహాన్ని {P} Wb మారుస్తుంది. {E} V రావాలంటే ఇది ఎంత కాలంలో జరగాలి?",
  "q4":"ఒక డైనమో {E} V ఇస్తుంది. మీరు {a} రెట్లు చుట్లు ఉన్న తీగచుట్ట వాడి దాన్ని {b} రెట్లు వేగంగా తిప్పుతారు. ఇప్పుడు ఎంత విద్యుచ్ఛాలక బలం వస్తుంది?",
  "und.f":"{f} Hz: పావు చక్రానికి Δt = {dt} ms"
 },
 ta:{
  "p.l":"கம்பி அல்லது சுருளின் நீளம் ℓ","p.v":"வேகம் v (நகரும் கம்பி)","p.I":"மின்னோட்டம் I (தன் மின்தூண்டல்)","ex.wing":"✈️ புவிப் புலத்தை வெட்டும் விமான இறக்கை (இயக்க மின்னியக்கு விசை)","ex.neon":"💡 சுருள் நியான் விளக்கை ஒளிரச் செய்கிறது (தன் மின்தூண்டல்)","v.B":"புலம் B","v.l":"நீளம் ℓ","v.v":"வேகம் v","v.L":"தன் மின்தூண்டல் எண் L = μ₀N²A ÷ ℓ","v.I":"நிறுத்தப்படும் மின்னோட்டம்","v.U":"சேமிக்கப்பட்ட ஆற்றல் ½LI²","t1m":"ℓ = {l} m நீளக் கடத்தி B = {B} mT புலத்தின் குறுக்கே v = {v} m/s இல் நகர்ந்து Bℓv வீதத்தில் பாயத்தை வெட்டுகிறது; எனவே E = Bℓv = {E}.","t2m":"நகரும் உலோகத்தின் கட்டற்ற மின்னூட்டங்கள் காந்த விசை F = q·v·B ஐ உணர்ந்து ஒரு முனைக்குத் தள்ளப்படுகின்றன: அந்தப் பிரிந்த மின்னூட்டமே இயக்க மின்னியக்கு விசை. சுருளும் மாறும் புலமும் தேவையில்லை, புலத்தின் குறுக்கே இயக்கம் போதும்.","t3m":"கேளுங்கள்: விமானி இந்த மின்னியக்கு விசையால் விளக்கை ஏன் எரிய வைக்க முடியாது? (இறக்கை முனைகளுடன் இணைக்கும் எந்தக் கம்பியும் விமானத்துடன் நகர்ந்து அதே விசையைப் பெறுவதால் இரண்டும் சமன் ஆகின்றன.)","t4.wing":"புவியின் செங்குத்துப் புலம் சுமார் 40 µT; 250 m/s இல் 40 m இறக்கை சுமார் {E} மட்டுமே தருகிறது. ஆய்வகக் காந்தத்தில் தண்டவாளங்களில் நழுவும் உலோகக் கம்பி, ரயில் அச்சு ஆகியவையும் இப்படியே வேலை செய்கின்றன.","t1s":"இந்தச் சுருளின் தன் மின்தூண்டல் எண்: L = μ₀N²A ÷ ℓ = {L} mH. {I} A மின்னோட்டத்தை {dt} ms இல் நிறுத்தினால் E = L × ΔI ÷ Δt = {E} தூண்டப்படுகிறது.","t2s":"லென்ஸ் விதிப்படி சுருள் மின்னோட்டத்தைத் தொடர்ந்து ஓட வைக்க முயல்கிறது; எனவே சுவிட்ச் திறந்த கணமே மின்னழுத்தம் தாவுகிறது: ஒரு சிறிய மின்கலத்திலிருந்தே நியான் விளக்கை ஒளிர வைக்கப் போதுமானது.","t3.neon":"கேளுங்கள்: சுவிட்சைத் திறக்கும்போது மட்டும் நியான் ஏன் ஒளிர்கிறது, மூடும்போது ஏன் இல்லை?","t4.neon":"சுருளில் சேமிக்கப்பட்ட ஆற்றல் ½LI² = {U} mJ ஒளிர்வுக்குச் செல்கிறது. கார் தீப்பொறிச் செருகிகளும் மின்வேலிகளும் இதே கருத்தில் வேலை செய்கின்றன. இந்தப் பள்ளிச் செய்முறைக்கு ஒரு சிறிய மின்கலம் மட்டும் பயன்படுத்துங்கள்.","t5":"மாறுதிசை மின்னியற்றி: புலத்தில் கோண வேகம் ω இல் சுழலும் சுருள் e = N·B·A·ω sin ωt தருகிறது. இங்கு ω = 2π ÷ (4Δt) = {w} s⁻¹, எனவே பெரும மின்னியக்கு விசை E₀ = N·B·A·ω = {E0}.","t6":"சுழல் மின்னோட்டங்கள்: மாறும் புலம் திட உலோகத்துக்குள்ளும் சுழலும் மின்னோட்டங்களை இயக்குகிறது. அவை இண்டக்ஷன் அடுப்புப் பாத்திரத்தைச் சூடாக்குகின்றன, ரயில்களைத் தடுத்து நிறுத்துகின்றன, உலோகக் கண்டறிவிகளை இயக்குகின்றன; ஆற்றல் வீணாகாமல் இருக்க மின்மாற்றி உள்ளகங்கள் மெல்லிய காப்பிட்ட தகடுகளால் செய்யப்படுகின்றன.","t7":"பரிமாற்று மின்தூண்டல்: ஒரு சுருளில் மின்னோட்டம் மாறும்போது அருகிலுள்ள சுருளில் E₂ = M × ΔI₁ ÷ Δt தூண்டப்படுகிறது. ஒரே உள்ளகத்தில் இரு சுருள்களுக்கு M = μ₀N₁N₂A ÷ ℓ. கம்பியில்லா மின்னேற்றிகளும் மின்மாற்றிகளும் இப்படியே வேலை செய்கின்றன.","q1m":"பலகையில்: {l} m நீளக் கடத்தி {B} mT புலத்துக்குச் செங்குத்தாக {v} m/s இல் நகர்கிறது. அதன் முனைகளுக்கு இடையே மின்னியக்கு விசையைக் காண்க.","q1s":"பலகையில்: காற்று உள்ளகச் சுருளுக்கு {N} சுற்றுகள், பரப்பு {A} cm², நீளம் {l} m. அதில் {I} A மின்னோட்டம் {dt} ms இல் நிறுத்தப்படுகிறது. தன் மின்தூண்டல் எண்ணையும் தூண்டப்பட்ட மின்னியக்கு விசையையும் காண்க.","q5":"மாறுதிசை மின்னியற்றிச் சுருளுக்கு {A} cm² பரப்புள்ள {N} சுற்றுகள்; அது {B} T புலத்தில் {f} Hz இல் சுழல்கிறது. பெரும மின்னியக்கு விசையைக் காண்க.","q6":"{l} cm நீள உலோகக் கம்பி {B} T புலத்தின் குறுக்கே தண்டவாளங்களில் {v} m/s இல் நழுவுகிறது. அதன் முனைகளுக்கு இடையே மின்னியக்கு விசையைக் காண்க.","q7":"{A} cm² பரப்பும் {l} m நீளமும் உள்ள ஒரே உள்ளகத்தில் இரு சுருள்கள், N₁ = {N1}, N₂ = {N2} சுற்றுகள். அவற்றின் பரிமாற்று மின்தூண்டல் எண்ணையும், சுருள் 1 இன் மின்னோட்டம் {t} s இல் {I} A குறையும்போது சுருள் 2 இல் மின்னியக்கு விசையையும் காண்க.","c.push":"மின்னூட்டங்களை இறக்கை முனைகளுக்குத் தள்ளுகிறது","c.open":"சுவிட்ச் திறந்தது","c.closed":"சுவிட்ச் மூடியது","c.neon":"நியான் விளக்கு",
  "name":"மின்காந்தத் தூண்டல்",
  "fsub":"ஃபாரடே: தூண்டப்பட்ட மின்னியக்கு விசை = சுற்றுகளின் எண்ணிக்கை × காந்தப்பாயம் மாறும் வீதம் (Φ = B × A); லென்ஸ்: தூண்டப்பட்ட மின்னோட்டம் மாற்றத்தை எதிர்க்கும்",
  "idea":"கம்பிச்சுருள் வழியே மாறும் காந்தப்புலம் அதில் மின்னழுத்தத்தை (மின்னியக்கு விசை) உண்டாக்குகிறது. காந்தப்பாயம் எவ்வளவு வேகமாக மாறுகிறதோ, சுற்றுகள் எவ்வளவு அதிகமோ அவ்வளவு பெரிதாகும்.",
  "p.N":"கம்பிச்சுருளின் சுற்றுகள் N","p.B":"காந்தப்புலம் B","p.A":"கம்பிச்சுருளின் பரப்பு A","p.dt":"காந்தப்பாயம் மாறும் நேரம் Δt",
  "ex.dynamo":"🚲 மிதிவண்டி டைனமோ","ex.generator":"🏭 மின் நிலைய மின்னியற்றி","ex.cooktop":"🍳 இண்டக்ஷன் அடுப்பு","ex.charger":"📱 வயர்லெஸ் கைப்பேசி மின்னேற்றி",
  "v.N":"சுற்றுகள் N","v.Phi":"காந்தப்பாய மாற்றம் ΔΦ = B × A","v.dt":"நேரம் Δt","v.rate":"மாற்ற வீதம் ΔΦ ÷ Δt","v.E":"தூண்டப்பட்ட மின்னியக்கு விசை E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}.",
  "t2":"லென்ஸ் விதி: தூண்டப்பட்ட மின்னோட்டம் தன் காந்தத்தன்மை மாற்றத்தை எதிர்க்கும் திசையில் பாய்கிறது. அதனால்தான் விளக்கு எரியும்போது டைனமோவைச் சுழற்றுவது கடினம்.",
  "t3":"கேளுங்கள்: பெரிய மின்னியக்கு விசை பெற மூன்று வழிகளைச் சொல்லுங்கள். (அதிகச் சுற்றுகள், வலுவான புலம் அல்லது பெரிய சுருள், வேகமான மாற்றம்.)",
  "t4.dynamo":"வேகமாக மிதித்தால் ஒவ்வொரு கால் சுற்றுக்கும் குறைந்த நேரம் ஆகிறது, எனவே E கூடி விளக்கு பிரகாசமாக எரிகிறது. இங்கே E = {E}.",
  "t4.generator":"மின் நிலையங்களில் பெரிய சுருள்கள் வினாடிக்கு 50 முறை (அமெரிக்காவில் 60) சுழன்று சுமார் {E} தருகின்றன; பின்னர் மின்மாற்றிகள் கம்பிகளுக்காக மின்னழுத்தத்தை உயர்த்துகின்றன.",
  "t4.cooktop":"புலம் வினாடிக்கு 25 000 முறை மாறி எஃகுப் பாத்திரத்தின் அடிப்பகுதியில் மின்னோட்டங்களை உண்டாக்குகிறது (அதைச் சுற்றி சுமார் {E}): பாத்திரம் சூடாகிறது, கண்ணாடி மேற்பரப்பு சூடாவதில்லை. இரும்பு அல்லது எஃகுப் பாத்திரங்கள் மட்டுமே வேலை செய்யும்.",
  "t4.charger":"பேடின் சுருள் மாறும் புலத்தை உண்டாக்குகிறது; கைப்பேசியின் சுருள் அதைச் சுமார் {E} ஆகப் பெறுகிறது. கம்பி தேவையில்லை, ஆனால் சுருள்கள் அருகிலும் நேராகவும் இருக்க வேண்டும்.",
  "c.lenz":"தூண்டப்பட்ட மின்னோட்டம்",
  "q1":"பலகையில்: {N} சுற்றுகள், {A} cm² பரப்புள்ள கம்பிச்சுருள் {B} mT புலத்தில் உள்ளது; புலம் {dt} ms இல் சுழியாகிறது. தூண்டப்பட்ட மின்னியக்கு விசையைக் காண்க.",
  "q2":"{N} சுற்றுகள் கொண்ட சுருள் வழியே காந்தப்பாயம் {t} s இல் {P} Wb மாறுகிறது. தூண்டப்பட்ட மின்னியக்கு விசையைக் காண்க.",
  "q3":"{N} சுற்றுகள் கொண்ட சுருளுக்குள் தள்ளப்படும் காந்தம் காந்தப்பாயத்தை {P} Wb மாற்றுகிறது. {E} V பெற இது எவ்வளவு நேரத்தில் நடக்க வேண்டும்?",
  "q4":"ஒரு டைனமோ {E} V தருகிறது. {a} மடங்கு சுற்றுகள் கொண்ட சுருளைப் பயன்படுத்தி அதை {b} மடங்கு வேகமாகச் சுழற்றுகிறீர்கள். இப்போது எவ்வளவு மின்னியக்கு விசை கிடைக்கும்?",
  "und.f":"{f} Hz: கால் சுழற்சிக்கு Δt = {dt} ms"
 },
 kn:{
  "p.l":"ಸರಳು ಅಥವಾ ಸುರುಳಿಯ ಉದ್ದ ℓ","p.v":"ವೇಗ v (ಚಲಿಸುವ ಸರಳು)","p.I":"ಪ್ರವಾಹ I (ಸ್ವಪ್ರೇರಣೆ)","ex.wing":"✈️ ಭೂ ಕ್ಷೇತ್ರವನ್ನು ಕತ್ತರಿಸುವ ವಿಮಾನದ ರೆಕ್ಕೆ (ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ)","ex.neon":"💡 ಸುರುಳಿ ನಿಯಾನ್ ದೀಪವನ್ನು ಮಿನುಗಿಸುತ್ತದೆ (ಸ್ವಪ್ರೇರಣೆ)","v.B":"ಕ್ಷೇತ್ರ B","v.l":"ಉದ್ದ ℓ","v.v":"ವೇಗ v","v.L":"ಸ್ವಪ್ರೇರಕತೆ L = μ₀N²A ÷ ℓ","v.I":"ನಿಲ್ಲಿಸಿದ ಪ್ರವಾಹ","v.U":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ½LI²","t1m":"ℓ = {l} m ಉದ್ದದ ವಾಹಕ B = {B} mT ಅಡ್ಡಲಾಗಿ v = {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಾ Bℓv ದರದಲ್ಲಿ ಅಭಿವಾಹವನ್ನು ಕತ್ತರಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ E = Bℓv = {E}.","t2m":"ಚಲಿಸುವ ಲೋಹದ ಮುಕ್ತ ಆವೇಶಗಳು ಕಾಂತೀಯ ಬಲ F = q·v·B ಅನುಭವಿಸಿ ಒಂದು ತುದಿಗೆ ತಳ್ಳಲ್ಪಡುತ್ತವೆ: ಆ ಬೇರ್ಪಟ್ಟ ಆವೇಶವೇ ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ. ಸುರುಳಿಯಾಗಲಿ ಬದಲಾಗುವ ಕ್ಷೇತ್ರವಾಗಲಿ ಬೇಡ, ಕ್ಷೇತ್ರದ ಅಡ್ಡಲಾಗಿ ಚಲನೆ ಸಾಕು.","t3m":"ಕೇಳಿ: ಪೈಲಟ್ ಈ ಬಲದಿಂದ ಬಲ್ಬ್ ಏಕೆ ಬೆಳಗಿಸಲಾರ? (ರೆಕ್ಕೆ ತುದಿಗಳಿಗೆ ಜೋಡಿಸಿದ ಯಾವುದೇ ತಂತಿ ವಿಮಾನದೊಂದಿಗೆ ಚಲಿಸಿ ಅದೇ ಬಲ ಪಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ರದ್ದಾಗುತ್ತವೆ.)","t4.wing":"ಭೂಮಿಯ ಲಂಬ ಕ್ಷೇತ್ರ ಸುಮಾರು 40 µT; 250 m/s ನಲ್ಲಿ 40 m ರೆಕ್ಕೆ ಕೇವಲ ಸುಮಾರು {E} ಕೊಡುತ್ತದೆ. ಪ್ರಯೋಗಾಲಯದ ಕಾಂತದಲ್ಲಿ ಹಳಿಗಳ ಮೇಲೆ ಜಾರುವ ಲೋಹದ ಸರಳು, ರೈಲಿನ ಅಚ್ಚು ಕೂಡ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","t1s":"ಈ ಸುರುಳಿಯ ಸ್ವಪ್ರೇರಕತೆ: L = μ₀N²A ÷ ℓ = {L} mH. {I} A ಪ್ರವಾಹವನ್ನು {dt} ms ನಲ್ಲಿ ನಿಲ್ಲಿಸಿದರೆ E = L × ΔI ÷ Δt = {E} ಪ್ರೇರಿತವಾಗುತ್ತದೆ.","t2s":"ಲೆನ್ಜ್ ನಿಯಮದಂತೆ ಸುರುಳಿ ಪ್ರವಾಹವನ್ನು ಮುಂದುವರಿಸಲು ಯತ್ನಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಸ್ವಿಚ್ ತೆರೆದ ಕ್ಷಣವೇ ವೋಲ್ಟೇಜ್ ಜಿಗಿಯುತ್ತದೆ: ಒಂದು ಚಿಕ್ಕ ಕೋಶದಿಂದಲೇ ನಿಯಾನ್ ದೀಪ ಮಿನುಗಲು ಸಾಕು.","t3.neon":"ಕೇಳಿ: ಸ್ವಿಚ್ ತೆರೆದಾಗ ಮಾತ್ರ ನಿಯಾನ್ ಏಕೆ ಮಿನುಗುತ್ತದೆ, ಮುಚ್ಚಿದಾಗ ಏಕೆ ಇಲ್ಲ?","t4.neon":"ಸುರುಳಿಯಲ್ಲಿ ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ½LI² = {U} mJ ಮಿನುಗಿಗೆ ಹೋಗುತ್ತದೆ. ಕಾರಿನ ಸ್ಪಾರ್ಕ್ ಪ್ಲಗ್‌ಗಳು ಮತ್ತು ವಿದ್ಯುತ್ ಬೇಲಿಗಳು ಇದೇ ಕಲ್ಪನೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಈ ಶಾಲಾ ಪ್ರದರ್ಶನಕ್ಕೆ ಒಂದು ಚಿಕ್ಕ ಕೋಶ ಮಾತ್ರ ಬಳಸಿ.","t5":"ಎಸಿ ಜನಕ: ಕ್ಷೇತ್ರದಲ್ಲಿ ಕೋನೀಯ ವೇಗ ω ನಲ್ಲಿ ತಿರುಗುವ ಸುರುಳಿ e = N·B·A·ω sin ωt ಕೊಡುತ್ತದೆ. ಇಲ್ಲಿ ω = 2π ÷ (4Δt) = {w} s⁻¹, ಆದ್ದರಿಂದ ಗರಿಷ್ಠ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E₀ = N·B·A·ω = {E0}.","t6":"ಸುಳಿ ಪ್ರವಾಹಗಳು: ಬದಲಾಗುವ ಕ್ಷೇತ್ರ ಘನ ಲೋಹದೊಳಗೂ ಸುಳಿಯುವ ಪ್ರವಾಹಗಳನ್ನು ಓಡಿಸುತ್ತದೆ. ಅವು ಇಂಡಕ್ಷನ್ ಒಲೆಯ ಪಾತ್ರೆಯನ್ನು ಬಿಸಿ ಮಾಡುತ್ತವೆ, ರೈಲುಗಳಿಗೆ ಬ್ರೇಕ್ ಹಾಕುತ್ತವೆ, ಲೋಹ ಶೋಧಕಗಳನ್ನು ನಡೆಸುತ್ತವೆ; ಶಕ್ತಿ ವ್ಯರ್ಥವಾಗದಂತೆ ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕೋರ್‌ಗಳನ್ನು ತೆಳು ನಿರೋಧಕ ಹಾಳೆಗಳಿಂದ ಮಾಡುತ್ತಾರೆ.","t7":"ಪರಸ್ಪರ ಪ್ರೇರಕತೆ: ಒಂದು ಸುರುಳಿಯ ಪ್ರವಾಹ ಬದಲಾದಾಗ ಹತ್ತಿರದ ಸುರುಳಿಯಲ್ಲಿ E₂ = M × ΔI₁ ÷ Δt ಬರುತ್ತದೆ. ಒಂದೇ ಕೋರ್ ಮೇಲಿನ ಎರಡು ಸುರುಳಿಗಳಿಗೆ M = μ₀N₁N₂A ÷ ℓ. ವೈರ್‌ಲೆಸ್ ಚಾರ್ಜರ್‌ಗಳು ಮತ್ತು ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್‌ಗಳು ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","q1m":"ಫಲಕದಲ್ಲಿ: {l} m ಉದ್ದದ ವಾಹಕ {B} mT ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿ {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದರ ತುದಿಗಳ ನಡುವಿನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","q1s":"ಫಲಕದಲ್ಲಿ: ಗಾಳಿ ಕೋರ್‌ನ ಸುರುಳಿಗೆ {N} ಸುತ್ತುಗಳು, ವಿಸ್ತೀರ್ಣ {A} cm², ಉದ್ದ {l} m. ಅದರ {I} A ಪ್ರವಾಹವನ್ನು {dt} ms ನಲ್ಲಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ. ಸ್ವಪ್ರೇರಕತೆ ಮತ್ತು ಪ್ರೇರಿತ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"ಎಸಿ ಜನಕದ ಸುರುಳಿಗೆ {A} cm² ವಿಸ್ತೀರ್ಣದ {N} ಸುತ್ತುಗಳು; ಅದು {B} T ಕ್ಷೇತ್ರದಲ್ಲಿ {f} Hz ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ. ಗರಿಷ್ಠ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"{l} cm ಉದ್ದದ ಲೋಹದ ಸರಳು {B} T ಕ್ಷೇತ್ರದ ಅಡ್ಡಲಾಗಿ ಹಳಿಗಳ ಮೇಲೆ {v} m/s ನಲ್ಲಿ ಜಾರುತ್ತದೆ. ಅದರ ತುದಿಗಳ ನಡುವಿನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"{A} cm² ವಿಸ್ತೀರ್ಣ, {l} m ಉದ್ದದ ಒಂದೇ ಕೋರ್ ಮೇಲೆ ಎರಡು ಸುರುಳಿಗಳು, N₁ = {N1}, N₂ = {N2} ಸುತ್ತುಗಳು. ಅವುಗಳ ಪರಸ್ಪರ ಪ್ರೇರಕತೆ ಮತ್ತು ಸುರುಳಿ 1 ರ ಪ್ರವಾಹ {t} s ನಲ್ಲಿ {I} A ಇಳಿದಾಗ ಸುರುಳಿ 2 ರಲ್ಲಿ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","c.push":"ಆವೇಶಗಳನ್ನು ರೆಕ್ಕೆ ತುದಿಗಳಿಗೆ ತಳ್ಳುತ್ತದೆ","c.open":"ಸ್ವಿಚ್ ತೆರೆದಿದೆ","c.closed":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದೆ","c.neon":"ನಿಯಾನ್ ದೀಪ",
  "name":"ವಿದ್ಯುತ್ಕಾಂತೀಯ ಪ್ರೇರಣೆ",
  "fsub":"ಫ್ಯಾರಡೆ: ಪ್ರೇರಿತ ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ = ಸುತ್ತುಗಳ ಸಂಖ್ಯೆ × ಕಾಂತೀಯ ಅಭಿವಾಹ ಬದಲಾಗುವ ದರ (Φ = B × A); ಲೆನ್ಜ್: ಪ್ರೇರಿತ ಪ್ರವಾಹವು ಬದಲಾವಣೆಯನ್ನು ವಿರೋಧಿಸುತ್ತದೆ",
  "idea":"ಸುರುಳಿಯ ಮೂಲಕ ಬದಲಾಗುವ ಕಾಂತಕ್ಷೇತ್ರವು ಅದರಲ್ಲಿ ವಿಭವಾಂತರವನ್ನು (ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ) ಉಂಟುಮಾಡುತ್ತದೆ. ಅಭಿವಾಹ ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೋ, ಸುತ್ತುಗಳು ಎಷ್ಟು ಹೆಚ್ಚೋ ಅಷ್ಟು ದೊಡ್ಡದು.",
  "p.N":"ಸುರುಳಿಯ ಸುತ್ತುಗಳು N","p.B":"ಕಾಂತಕ್ಷೇತ್ರ B","p.A":"ಸುರುಳಿಯ ವಿಸ್ತೀರ್ಣ A","p.dt":"ಅಭಿವಾಹ ಬದಲಾಗುವ ಸಮಯ Δt",
  "ex.dynamo":"🚲 ಸೈಕಲ್ ಡೈನಮೋ","ex.generator":"🏭 ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ವಿದ್ಯುಜ್ಜನಕ","ex.cooktop":"🍳 ಇಂಡಕ್ಷನ್ ಒಲೆ","ex.charger":"📱 ವೈರ್‌ಲೆಸ್ ಫೋನ್ ಚಾರ್ಜರ್",
  "v.N":"ಸುತ್ತುಗಳು N","v.Phi":"ಅಭಿವಾಹ ಬದಲಾವಣೆ ΔΦ = B × A","v.dt":"ಸಮಯ Δt","v.rate":"ಬದಲಾವಣೆಯ ದರ ΔΦ ÷ Δt","v.E":"ಪ್ರೇರಿತ ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ E",
  "t1":"E = N × ΔΦ ÷ Δt = {N} × {Phi} Wb ÷ {dt} s = {E}.",
  "t2":"ಲೆನ್ಜ್‌ನ ನಿಯಮ: ಪ್ರೇರಿತ ಪ್ರವಾಹವು ತನ್ನ ಕಾಂತತ್ವ ಬದಲಾವಣೆಯನ್ನು ವಿರೋಧಿಸುವ ದಿಕ್ಕಿನಲ್ಲಿ ಹರಿಯುತ್ತದೆ. ಅದಕ್ಕೇ ಬಲ್ಬ್ ಉರಿಯುವಾಗ ಡೈನಮೋ ತಿರುಗಿಸುವುದು ಕಷ್ಟ.",
  "t3":"ಕೇಳಿ: ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ ಪಡೆಯಲು ಮೂರು ದಾರಿಗಳನ್ನು ಹೇಳಿ. (ಹೆಚ್ಚು ಸುತ್ತುಗಳು, ಪ್ರಬಲ ಕ್ಷೇತ್ರ ಅಥವಾ ದೊಡ್ಡ ಸುರುಳಿ, ವೇಗದ ಬದಲಾವಣೆ.)",
  "t4.dynamo":"ವೇಗವಾಗಿ ತುಳಿದರೆ ಪ್ರತಿ ಕಾಲು ಸುತ್ತಿಗೆ ಕಡಿಮೆ ಸಮಯ ಬೇಕು, ಆದ್ದರಿಂದ E ಹೆಚ್ಚಿ ಬಲ್ಬ್ ಪ್ರಕಾಶಮಾನವಾಗಿ ಉರಿಯುತ್ತದೆ. ಇಲ್ಲಿ E = {E}.",
  "t4.generator":"ವಿದ್ಯುತ್ ಸ್ಥಾವರಗಳಲ್ಲಿ ದೊಡ್ಡ ಸುರುಳಿಗಳು ಸೆಕೆಂಡಿಗೆ 50 ಬಾರಿ (ಅಮೆರಿಕದಲ್ಲಿ 60) ತಿರುಗಿ ಸುಮಾರು {E} ನೀಡುತ್ತವೆ; ನಂತರ ಪರಿವರ್ತಕಗಳು ತಂತಿಗಳಿಗಾಗಿ ವಿಭವಾಂತರವನ್ನು ಏರಿಸುತ್ತವೆ.",
  "t4.cooktop":"ಕ್ಷೇತ್ರ ಸೆಕೆಂಡಿಗೆ 25 000 ಬಾರಿ ಬದಲಾಗಿ ಉಕ್ಕಿನ ಪಾತ್ರೆಯ ತಳದಲ್ಲಿ ಪ್ರವಾಹಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ (ಅದರ ಸುತ್ತ ಸುಮಾರು {E}): ಪಾತ್ರೆ ಬಿಸಿಯಾಗುತ್ತದೆ, ಗಾಜಿನ ಮೇಲ್ಭಾಗ ಬಿಸಿಯಾಗುವುದಿಲ್ಲ. ಕಬ್ಬಿಣ ಅಥವಾ ಉಕ್ಕಿನ ಪಾತ್ರೆಗಳು ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "t4.charger":"ಪ್ಯಾಡ್‌ನ ಸುರುಳಿ ಬದಲಾಗುವ ಕ್ಷೇತ್ರವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ; ಫೋನ್‌ನ ಸುರುಳಿ ಅದನ್ನು ಸುಮಾರು {E} ಆಗಿ ಪಡೆಯುತ್ತದೆ. ತಂತಿ ಬೇಡ, ಆದರೆ ಸುರುಳಿಗಳು ಹತ್ತಿರ ಮತ್ತು ನೇರವಾಗಿ ಇರಬೇಕು.",
  "c.lenz":"ಪ್ರೇರಿತ ಪ್ರವಾಹ",
  "q1":"ಫಲಕದಲ್ಲಿ: {N} ಸುತ್ತುಗಳ, {A} cm² ವಿಸ್ತೀರ್ಣದ ಸುರುಳಿ {B} mT ಕ್ಷೇತ್ರದಲ್ಲಿದೆ; ಕ್ಷೇತ್ರ {dt} ms ನಲ್ಲಿ ಶೂನ್ಯವಾಗುತ್ತದೆ. ಪ್ರೇರಿತ ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{N} ಸುತ್ತುಗಳ ಸುರುಳಿಯ ಮೂಲಕ ಅಭಿವಾಹ {t} s ನಲ್ಲಿ {P} Wb ಬದಲಾಗುತ್ತದೆ. ಪ್ರೇರಿತ ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{N} ಸುತ್ತುಗಳ ಸುರುಳಿಯೊಳಗೆ ತಳ್ಳಿದ ಕಾಂತವು ಅಭಿವಾಹವನ್ನು {P} Wb ಬದಲಿಸುತ್ತದೆ. {E} V ಪಡೆಯಲು ಇದು ಎಷ್ಟು ಸಮಯದಲ್ಲಿ ಆಗಬೇಕು?",
  "q4":"ಒಂದು ಡೈನಮೋ {E} V ನೀಡುತ್ತದೆ. {a} ರಷ್ಟು ಸುತ್ತುಗಳ ಸುರುಳಿ ಬಳಸಿ ಅದನ್ನು {b} ರಷ್ಟು ವೇಗವಾಗಿ ತಿರುಗಿಸುತ್ತೀರಿ. ಈಗ ಎಷ್ಟು ವಿದ್ಯುತ್ ಚಾಲಕ ಬಲ ಸಿಗುತ್ತದೆ?",
  "und.f":"{f} Hz: ಕಾಲು ಆವರ್ತಕ್ಕೆ Δt = {dt} ms"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, ib = route-boost words
kw:{
  en:{ib2:["motional emf","self-inductance","self inductance","self-induction","self induction","mutual inductance","mutual induction","eddy current","back emf","ac generator","nbaω"],law:["motional emf","self-inductance","mutual inductance","eddy current","ac generator","induction","induced","faraday","lenz","emf","magnetic flux","coil","turns"],
    ex:{wing:["motional emf","motional","wingspan","aircraft wing","wing of a plane","rod moving","sliding rod","rod slides","rails"],neon:["self-inductance","self inductance","self-induction","self induction","neon","switch opens","back emf"],dynamo:["dynamo","bicycle"],generator:["generator","power station","power plant"],cooktop:["cooktop","induction stove","induction cooker","hob"," pan "],charger:["wireless","charging pad","qi ","phone on a pad"]},
    param:{N:["turns"],B:["field"],A:["area"],dt:["time"]},ib:[]},
  es:{ib2:["fem de movimiento","autoinductancia","autoinducción","inductancia mutua","inducción mutua","corrientes de foucault","generador de corriente alterna"],law:["fem de movimiento","autoinductancia","inductancia mutua","corrientes de foucault","generador de corriente alterna","inducción","inducida","faraday","lenz","flujo magnético","bobina","vueltas","espiras"],
    ex:{wing:["fem de movimiento","fem inducida por movimiento","ala de avión","envergadura","barra que se desliza","rieles"],neon:["autoinductancia","autoinducción","neón"],dynamo:["dinamo","bicicleta"],generator:["generador","central eléctrica"],cooktop:["cocina de inducción","placa de inducción","sartén"],charger:["inalámbric","base de carga"]},
    param:{N:["vueltas"],B:["campo"],A:["área"]},ib:["inducción","faraday","lenz","dinamo","generador","vueltas","espiras","bobina","flujo"]},
  hi:{ib2:["गतिक विद्युत वाहक बल","स्वप्रेरकत्व","स्वप्रेरण","अन्योन्य प्रेरकत्व","अन्योन्य प्रेरण","भँवर धारा"],law:["गतिक विद्युत वाहक बल","स्वप्रेरकत्व","अन्योन्य प्रेरकत्व","भँवर धारा","विद्युत चुंबकीय प्रेरण","प्रेरण","प्रेरित","फैराडे","लेंज","चुंबकीय फ्लक्स","कुंडली","फेरे","फेरों"],
    ex:{wing:["गतिक विद्युत वाहक बल","हवाई जहाज़ का पंख","विमान का पंख","फिसलती छड़"],neon:["स्वप्रेरकत्व","स्वप्रेरण","नियॉन"],dynamo:["डायनेमो","साइकिल"],generator:["जनित्र","जनरेटर","बिजलीघर"],cooktop:["इंडक्शन","चूल्हा","कड़ाही"],charger:["वायरलेस","चार्जिंग पैड"]},
    param:{N:["फेरे","फेरों"],B:["क्षेत्र"]},ib:["प्रेरण","फैराडे","लेंज","डायनेमो","जनित्र","जनरेटर","फेरे","फेरों","कुंडली","फ्लक्स","इंडक्शन"]},
  te:{ib2:["చలన విద్యుచ్ఛాలక","స్వయం ప్రేరకత్వ","స్వయం ప్రేరణ","అన్యోన్య ప్రేరకత్వ","అన్యోన్య ప్రేరణ","ఎడ్డీ ప్రవాహ"],law:["చలన విద్యుచ్ఛాలక","స్వయం ప్రేరకత్వ","అన్యోన్య ప్రేరకత్వ","ఎడ్డీ ప్రవాహ","విద్యుదయస్కాంత ప్రేరణ","ప్రేరణ","ప్రేరిత","ఫారడే","లెంజ్","అభివాహ","తీగచుట్ట","చుట్లు"],
    ex:{wing:["చలన విద్యుచ్ఛాలక","విమానం రెక్క","జారే కడ్డీ"],neon:["స్వయం ప్రేరకత్వ","స్వయం ప్రేరణ","నియాన్"],dynamo:["డైనమో","సైకిల్"],generator:["జనరేటర్","విద్యుత్ కేంద్రం","విద్యుత్ జనకం"],cooktop:["ఇండక్షన్","పొయ్యి","పెనం","బాణలి"],charger:["వైర్‌లెస్","ఛార్జింగ్ ప్యాడ్"]},
    param:{N:["చుట్లు"],B:["క్షేత్రం"]},ib:["ప్రేరణ","ఫారడే","లెంజ్","డైనమో","జనరేటర్","చుట్లు","తీగచుట్ట","అభివాహ","ఇండక్షన్"]},
  ta:{ib2:["இயக்க மின்னியக்கு","தன் மின்தூண்டல்","பரிமாற்று மின்தூண்டல்","சுழல் மின்னோட்ட"],law:["இயக்க மின்னியக்கு","தன் மின்தூண்டல்","பரிமாற்று மின்தூண்டல்","சுழல் மின்னோட்ட","மின்காந்தத் தூண்டல்","தூண்டல்","தூண்டப்பட்ட","ஃபாரடே","காந்தப்பாய","கம்பிச்சுருள்"],
    ex:{wing:["இயக்க மின்னியக்கு","விமான இறக்கை","நழுவும் கம்பி"],neon:["தன் மின்தூண்டல்","நியான்"],dynamo:["டைனமோ","மிதிவண்டி","சைக்கிள்"],generator:["மின்னியற்றி","ஜெனரேட்டர்","மின் நிலைய"],cooktop:["இண்டக்ஷன்","அடுப்பு","பாத்திர"],charger:["வயர்லெஸ்","சார்ஜிங் பேட்"]},
    param:{N:["சுற்றுகள்"],B:["புலம்"]},ib:["தூண்டல்","ஃபாரடே","டைனமோ","மின்னியற்றி","ஜெனரேட்டர்","கம்பிச்சுருள்","காந்தப்பாய","இண்டக்ஷன்"]},
  kn:{ib2:["ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ","ಸ್ವಪ್ರೇರಕತೆ","ಸ್ವಪ್ರೇರಣೆ","ಪರಸ್ಪರ ಪ್ರೇರಕತೆ","ಸುಳಿ ಪ್ರವಾಹ"],law:["ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ","ಸ್ವಪ್ರೇರಕತೆ","ಪರಸ್ಪರ ಪ್ರೇರಕತೆ","ಸುಳಿ ಪ್ರವಾಹ","ವಿದ್ಯುತ್ಕಾಂತೀಯ ಪ್ರೇರಣೆ","ಪ್ರೇರಣೆ","ಪ್ರೇರಿತ","ಫ್ಯಾರಡೆ","ಲೆನ್ಜ್","ಅಭಿವಾಹ","ಸುರುಳಿ","ಸುತ್ತುಗಳ"],
    ex:{wing:["ಚಲನ ವಿದ್ಯುಚ್ಚಾಲಕ","ವಿಮಾನದ ರೆಕ್ಕೆ","ಜಾರುವ ಸರಳು"],neon:["ಸ್ವಪ್ರೇರಕತೆ","ಸ್ವಪ್ರೇರಣೆ","ನಿಯಾನ್"],dynamo:["ಡೈನಮೋ","ಸೈಕಲ್","ಬೈಸಿಕಲ್"],generator:["ವಿದ್ಯುಜ್ಜನಕ","ಜನರೇಟರ್","ವಿದ್ಯುತ್ ಸ್ಥಾವರ"],cooktop:["ಇಂಡಕ್ಷನ್","ಒಲೆ","ಪಾತ್ರೆ"],charger:["ವೈರ್‌ಲೆಸ್","ಚಾರ್ಜಿಂಗ್ ಪ್ಯಾಡ್"]},
    param:{N:["ಸುತ್ತುಗಳ"],B:["ಕ್ಷೇತ್ರ"]},ib:["ಪ್ರೇರಣೆ","ಫ್ಯಾರಡೆ","ಲೆನ್ಜ್","ಡೈನಮೋ","ವಿದ್ಯುಜ್ಜನಕ","ಜನರೇಟರ್","ಸುರುಳಿ","ಸುತ್ತುಗಳ","ಅಭಿವಾಹ","ಇಂಡಕ್ಷನ್"]}
}
});
})(window.TB);
