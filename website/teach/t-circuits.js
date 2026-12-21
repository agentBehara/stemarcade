// Series & Parallel Circuits — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='circuits', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SER='R₁ + R₂', PAR='R₁ ∥ R₂', MCB=16;   // MCB rating (A) in the home-wiring example
const A=I=>I<0.1?fmt(I*1000)+' mA':fmt(I)+' A', Wt=P=>P<1?fmt(P*1000)+' mW':fmt(P)+' W';
// a point at arc length s along a closed polyline
function along(pts,s){ let tot=0; const seg=[]; for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); seg.push([a,b,l]); tot+=l; }
  s=((s%tot)+tot)%tot; for(const [a,b,l] of seg){ if(s<=l){ const k=l?s/l:0; return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,tot]; } s-=l; } return [pts[0][0],pts[0][1],tot]; }
function charges(c,pts,I,t,col){ const sp=clamp(30+60*Math.log10(1+I*100),18,320), n=14; const tot=along(pts,0)[2];
  c.fillStyle=col; for(let k=0;k<n;k++){ const [x,y]=along(pts,t*sp+k*tot/n); c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
// one load (lamp, mini bulbs, charger or fan), centred at x,y; g = glow 0..1
function load(c,x,y,kind,g,t){
  c.save(); c.fillStyle=THEME.sky; c.fillRect(x-30,y-30,60,60);
  if(kind==='bulb'||kind==='mini'){ const gr=c.createRadialGradient(x,y,3,x,y,26+60*g); gr.addColorStop(0,'rgba(255,225,120,'+(0.25+0.7*g).toFixed(2)+')'); gr.addColorStop(1,'rgba(255,200,80,0)'); c.fillStyle=gr; c.beginPath(); c.arc(x,y,26+60*g,0,7); c.fill(); }
  if(kind==='bulb'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(x,y,20,0,7); c.stroke(); c.beginPath(); c.moveTo(x-14,y-14); c.lineTo(x+14,y+14); c.moveTo(x+14,y-14); c.lineTo(x-14,y+14); c.stroke(); }
  else if(kind==='mini'){ ['#ff5252','#69f0ae','#40c4ff'].forEach((col,i)=>{ const on=(Math.floor(t*2)+i)%3!==0||t>=999; c.fillStyle=on?col:'#555'; c.beginPath(); c.arc(x-18+i*18,y+(i%2?6:-6),7,0,7); c.fill(); }); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x-28,y-16,56,32); }
  else if(kind==='charger'){ c.fillStyle='#eceff1'; rr(c,x-20,y-24,40,48,6); c.fill(); c.fillStyle='#37474f'; c.beginPath(); c.moveTo(x+3,y-16); c.lineTo(x-8,y+3); c.lineTo(x,y+3); c.lineTo(x-4,y+16); c.lineTo(x+9,y-4); c.lineTo(x+1,y-4); c.closePath(); c.fill(); }
  else { const a=t*(2+14*g); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(x,y,26,0,7); c.stroke(); c.fillStyle='#90caf9'; for(let i=0;i<3;i++){ const b=a+i*2.094; c.beginPath(); c.ellipse(x+12*Math.cos(b),y+12*Math.sin(b),12,5,b,0,7); c.fill(); } c.fillStyle=THEME.ink; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:9, short:"R = R₁ + R₂ · 1/R = 1/R₁ + 1/R₂",
hint:["volt","ohm"],
route:[{re:'\\b(series|parallel)\\b', kw:'sp', s:8}],   // "series"/"parallel" (any language) beats Ohm's single-resistor words
formula:'R = R₁ + R₂ · 1/R = 1/R₁ + 1/R₂',
params:{ V:{l:'p.V',u:'V',min:1,max:240,step:0.5,kind:'volt'}, R1:{l:'p.R1',u:'Ω',min:1,max:6000,step:1,kind:'ohm'}, R2:{l:'p.R2',u:'Ω',min:1,max:6000,step:1,kind:'ohm'},
  m:{l:'p.m',choice:[SER,PAR]} },
examples:[   // src = what powers it, k1/k2 = how each load is drawn
  {id:'house',set:{V:230,R1:529,R2:882,m:PAR},src:'mains',k1:'bulb',k2:'bulb'},
  {id:'fairy',set:{V:12,R1:24,R2:24,m:SER},src:'cell',k1:'mini',k2:'mini'},
  {id:'torch',set:{V:3,R1:12,R2:12,m:PAR},src:'cells',k1:'bulb',k2:'bulb'},
  {id:'socket',set:{V:230,R1:5290,R2:882,m:PAR},src:'mains',k1:'charger',k2:'fan'},
  {id:'wiring',set:{V:230,R1:26.5,R2:529,m:PAR},src:'mains',k1:'bulb',k2:'bulb'}
],
calc(p){ const ser=p.m!==PAR, R=ser?p.R1+p.R2:p.R1*p.R2/(p.R1+p.R2), I=p.V/R;
  const I1=ser?I:p.V/p.R1, I2=ser?I:p.V/p.R2, V1=ser?I*p.R1:p.V, V2=ser?I*p.R2:p.V;
  return {ser,R,I,I1,I2,V1,V2,P1:V1*I1,P2:V2*I2,P:p.V*I}; },
vals(p,r){ return [[tx('v.how'),tx(r.ser?'w.ser':'w.par')],[tx('v.R'),fmt(r.R)+' Ω'],[tx('v.I'),A(r.I)],['V₁ · V₂',fmt(r.V1)+' V · '+fmt(r.V2)+' V'],['I₁ · I₂',A(r.I1)+' · '+A(r.I2)],['P₁ · P₂',Wt(r.P1)+' · '+Wt(r.P2)],[tx('v.P'),Wt(r.P)]]; },
simple(p,r,ex){ const V=fmt(p.V), R1=fmt(p.R1), R2=fmt(p.R2), out=[];
  // one unit for a sum, so the parts and the total can be read together; "≈" if rounding makes them disagree in the last digit
  const mA=Math.max(r.I1,r.I2,r.I)<0.1, Af=x=>mA?fmt(x*1000):fmt(x,x<0.01?4:undefined), Au=mA?' mA':' A';
  const sumEq=(a,b,t,f)=>{ const n=s=>+s.replace(/,/g,''); return Math.abs(n(f(a))+n(f(b))-n(f(t)))<1e-9?' = ':' ≈ '; };
  out.push({house:`A house has ${V} V mains (volts: how hard the electricity is pushed). Two lamps are on it: ${R1} Ω and ${R2} Ω (ohms: how much each holds the flow back).`,
    fairy:`A string of fairy lights runs on ${V} V (volts: the push of the battery). Two groups of bulbs have ${R1} Ω and ${R2} Ω (ohms: how much each holds the flow back).`,
    torch:`A torch has ${V} V from its cells (volts: their push) and two bulbs of ${R1} Ω and ${R2} Ω (ohms: how much each holds the flow back).`,
    socket:`A phone charger (${R1} Ω) and a fan (${R2} Ω) share one ${V} V socket. Ohms (Ω) say how much each holds the flow back; volts (V) say how hard it is pushed.`,
    wiring:`A home's ${V} V mains feeds two appliances of ${R1} Ω and ${R2} Ω (ohms: how much each holds the flow back). An <b>MCB</b> (a safety switch) cuts the power if more than ${MCB} A flows.`}[ex.id]);
  if(r.ser){
    out.push(`They are in <b>series</b>: one single path, like beads on one string. The same current goes through both, and the resistances add up.`);
    out.push(`Total resistance = ${R1} + ${R2} = ${fmt(r.R)} Ω. Current = volts ÷ ohms = ${V} ÷ ${fmt(r.R)} = <b>${A(r.I)}</b>, through both of them.`);
    out.push(`The ${V} V is shared: ${fmt(r.V1)} V + ${fmt(r.V2)} V${sumEq(r.V1,r.V2,p.V,fmt)}${V} V. `+(Math.abs(p.R1-p.R2)<1e-9?'Equal resistances share it equally.':'The bigger resistance gets the bigger share.')+` If one part breaks, the path is cut and <b>both</b> go off.`);
  } else {
    out.push(`They are in <b>parallel</b>: each has its own path, like two roads side by side. Each one gets the full ${V} V, and the currents add up.`);
    out.push(`Current = volts ÷ ohms. First: ${V} ÷ ${R1} = ${Af(r.I1)}${Au}. Second: ${V} ÷ ${R2} = ${Af(r.I2)}${Au}.`);
    out.push(`Total current = ${Af(r.I1)} + ${Af(r.I2)}${sumEq(r.I1,r.I2,r.I,Af)}<b>${Af(r.I)}${Au}</b>.`+(ex.id==='wiring'?'':' If one part breaks, the other keeps working.'));
  }
  if(ex.id==='wiring') out.push(r.I>MCB?`${A(r.I)} is more than ${MCB} A: an <b>overload</b>, so the MCB trips and cuts the power before the wires get too hot.`:`${A(r.I)} is below ${MCB} A, so the MCB stays on.`);
  if(p.V>50) out.push(`Mains electricity can kill: only a licensed electrician works on it.`);
  out.push(`Try it: switch the connection between series and parallel and watch the bulbs' glow and the moving dots (the current) change.`);
  return out; },
talk(p,r,ex){ if(ex.id==='wiring'){ const trip=r.I>MCB; return [tx(trip?'w1t':'w1',{I:A(r.I),P:Wt(r.P)}),tx(r.ser?'w2s':'w2'),tx('w3'),tx('w4'),tx('w5')]; }
  const o={V:fmt(p.V),R:fmt(r.R),I:A(r.I),I1:A(r.I1),I2:A(r.I2),V1:fmt(r.V1),V2:fmt(r.V2),P1:Wt(r.P1),P2:Wt(r.P2)};
  return [tx(r.ser?'t1s':'t1p',o),tx(r.ser?'t2s':'t2p',o),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const ser=r.ser, L=300, T0=150, B=440, ym=(T0+B)/2;
  if(ex.id==='wiring'){   // a home circuit (schematic): meter → MCB → live, neutral and earth to two sockets in parallel; the MCB trips above 16 A
    const trip=r.I>MCB, k=trip?0:1, YL=170, YN=230, YE=290, xs=[560,780], done=t>=999;
    c.fillStyle='#eceff1'; rr(c,110,130,90,120,10); c.fill(); c.fillStyle='#37474f'; rr(c,122,150,66,30,4); c.fill(); label(c,tx('c.meter'),155,262,THEME.ink,13);
    c.fillStyle=trip?'#ef5350':'#eceff1'; rr(c,240,140,80,90,8); c.fill(); c.fillStyle='#263238'; c.fillRect(272,trip?196:160,16,22); label(c,tx('c.mcb')+' '+MCB+' A',280,118,THEME.ink,13); label(c,tx(trip?'c.trip':'c.on'),280,252,trip?THEME.force:THEME.good,13);
    const wire=(y,col,lab2,x0)=>{ c.strokeStyle=col; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y); c.lineTo(880,y); c.stroke(); label(c,lab2,410,y-16,col,12); };
    wire(YL,'#e53935',tx('c.live')+' 230 V',320); wire(YN,'#1e88e5',tx('c.neutral')+' 0 V',200); wire(YE,'#43a047',tx('c.earth'),200);
    c.strokeStyle='#e53935'; c.lineWidth=5; c.beginPath(); c.moveTo(200,YL); c.lineTo(240,YL); c.stroke();
    c.strokeStyle='#43a047'; c.beginPath(); c.moveTo(200,YE); c.lineTo(200,420); c.stroke(); for(let j=0;j<3;j++){ c.beginPath(); c.moveTo(184+j*6,420+j*8); c.lineTo(216-j*6,420+j*8); c.stroke(); } label(c,tx('c.pit'),200,460,'#43a047',12);
    [[xs[0],p.R1,r.I1,'R₁','I₁'],[xs[1],p.R2,r.I2,'R₂','I₂']].forEach(([x,R,I,n,inn],j)=>{
      c.strokeStyle='#e53935'; c.lineWidth=4; c.beginPath(); c.moveTo(x-20,YL); c.lineTo(x-20,350); c.stroke(); c.strokeStyle='#1e88e5'; c.beginPath(); c.moveTo(x+20,YN); c.lineTo(x+20,350); c.stroke();
      c.strokeStyle='#43a047'; c.beginPath(); c.moveTo(x+46,YE); c.lineTo(x+46,370); c.lineTo(x+30,370); c.stroke();
      c.fillStyle='#b0bec5'; rr(c,x-44,350,88,70,10); c.fill(); const g=k*clamp(Math.log10(1+V(I))/3.4,0.1,1); c.fillStyle='rgba(255,213,79,'+(0.2+0.8*g)+')'; c.beginPath(); c.arc(x,385,18,0,7); c.fill();
      label(c,n+' = '+fmt(R)+' Ω',x,440,THEME.ink,13); label(c,inn+' = '+A(I*k),x,468,THEME.vel,13); });
    function V(I){ return I*p.V; }
    if(k){ charges(c,[[200,YL],[540,YL],[540,350],[580,350],[580,YN],[200,YN]],r.I1,t,'#ffca28'); charges(c,[[200,YL],[760,YL],[760,350],[800,350],[800,YN],[200,YN]],r.I2,t+0.3,'#ffe082'); }
    label(c,'I = I₁ + I₂ = '+A(r.I*k)+(trip?' (I > '+MCB+' A)':''),640,90,trip?THEME.force:THEME.vel,15);
    label(c,'⚠ '+tx('c.elec'),480,515,THEME.gold,14);
    readout(c,['I₁ = V ÷ R₁ = '+A(r.I1),'I₂ = V ÷ R₂ = '+A(r.I2),'I = '+A(r.I)+(trip?' > ':' ≤ ')+MCB+' A'],16,16);
    return;
  }
  // the setting
  if(ex.id==='house'){ c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(250,118); c.lineTo(580,40); c.lineTo(910,118); c.stroke(); c.fillStyle='rgba(160,110,70,0.25)'; c.fillRect(0,500,W,40); }
  else if(ex.id==='fairy'){ for(let i=0;i<24;i++){ const x=270+i*28, y=104+10*Math.sin(i*0.9); c.fillStyle=['#ff5252','#ffd740','#69f0ae','#40c4ff'][i%4]; c.globalAlpha=r.I>0?(0.35+0.65*((Math.floor(t*3)+i)%4?1:0.2)):0.2; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } c.globalAlpha=1; }
  else if(ex.id==='torch'){ c.fillStyle='rgba(120,130,150,0.35)'; rr(c,L-46,T0-20,92,B-T0+40,20); c.fill(); c.fillStyle='rgba(255,236,150,'+(0.15+0.3*clamp(r.P/3,0,1)).toFixed(2)+')'; c.beginPath(); c.moveTo(L-30,T0-20); c.lineTo(L-90,20); c.lineTo(L+90,20); c.lineTo(L+30,T0-20); c.fill(); }
  else { c.fillStyle='rgba(120,120,120,0.25)'; rr(c,40,470,260,50,10); c.fill(); c.fillStyle=THEME.muted; [80,150,220].forEach(x=>{ c.beginPath(); c.arc(x-6,495,4,0,7); c.arc(x+6,495,4,0,7); c.fill(); }); }
  // wires and moving charges (conventional current)
  c.strokeStyle=THEME.ink; c.lineWidth=5; c.lineJoin='round';
  const X1=ser?480:560, X2=ser?680:780, Rr=ser?840:X2;
  if(ser){ rr(c,L,T0,Rr-L,B-T0,18); c.stroke(); charges(c,[[L,B],[L,T0],[Rr,T0],[Rr,B]],r.I,t,THEME.vel); }
  else { c.beginPath(); c.moveTo(X1,T0); c.lineTo(L,T0); c.lineTo(L,B); c.lineTo(X2,B); c.lineTo(X2,T0); c.lineTo(X1,T0); c.lineTo(X1,B); c.stroke();
    charges(c,[[L,B],[L,T0],[X1,T0],[X1,B]],r.I1,t,THEME.vel); charges(c,[[L,B],[L,T0],[X2,T0],[X2,B]],r.I2,t+0.37,THEME.good);
    c.fillStyle=THEME.ink; [[X1,T0],[X1,B]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,8,0,7); c.fill(); }); }
  // the source
  c.fillStyle=THEME.sky; c.fillRect(L-34,ym-58,68,116);
  if(ex.src==='mains'){ c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(L,ym,30,0,7); c.stroke(); c.beginPath(); c.moveTo(L-16,ym); for(let i=0;i<=16;i++) c.lineTo(L-16+i*2,ym-9*Math.sin(i/16*6.283)); c.stroke(); }
  else { const n=ex.src==='cells'?2:1; for(let k=0;k<n;k++){ const y=ym+(n===2?(k?24:-24):0); c.fillStyle=THEME.ink; c.fillRect(L-30,y-12,60,5); c.fillRect(L-16,y+5,32,5); } }
  label(c,fmt(p.V)+' V',L-84,ym,THEME.gold,20);
  // the loads and their numbers
  const P=Math.max(r.P1,r.P2,1e-9), gl=P1=>clamp((0.25+0.75*Math.log10(1+P1)/2.3)*(0.35+0.65*P1/P),0.04,1);
  const pos=ser?[[X1,T0],[X2,T0]]:[[X1,ym],[X2,ym]];
  [[pos[0],ex.k1,r.P1,'R₁',p.R1,r.V1,r.I1,'V₁','I₁'],[pos[1],ex.k2,r.P2,'R₂',p.R2,r.V2,r.I2,'V₂','I₂']].forEach(([[x,y],k,Pi,n,R,V,I,vn,inn])=>{
    load(c,x,y,k,gl(Pi),t);
    if(ser){ label(c,n+' = '+fmt(R)+' Ω',x,y-56,THEME.ink,16); label(c,vn+' = '+fmt(V)+' V',x,y+56,THEME.gold,16); }
    else { label(c,n+' = '+fmt(R)+' Ω',x+40,y-24,THEME.ink,16,'left'); label(c,inn+' = '+A(I),x+40,y+24,THEME.vel,16,'left'); } });
  arrow(c,L+50,B+44,L+190,B+44,THEME.vel,tx('c.I',{I:A(r.I)}),4);
  label(c,tx(ser?'c.ser':'c.par'),ser?660:640,ser?40:96,THEME.gold,20);
  readout(c,[(ser?'R = R₁ + R₂ = ':'R = R₁R₂ ÷ (R₁ + R₂) = ')+fmt(r.R)+' Ω','I = V ÷ R = '+A(r.I),ser?'V₁ + V₂ = '+fmt(r.V1+r.V2)+' V':'I₁ + I₂ = '+A(r.I1+r.I2)],16,16);
},
problems(p,r,ex){
  const R=fmt(r.R,2), how=tx(r.ser?'w.ser':'w.par');
  const cur=ex&&ex.id==='wiring'?{from:true,q:tx('q1w',{V:fmt(p.V),R1:fmt(p.R1),R2:fmt(p.R2),M:MCB}),steps:[`I₁ = V ÷ R₁ = ${fmt(p.V)} ÷ ${fmt(p.R1)} = ${A(p.V/p.R1)}`,`I₂ = V ÷ R₂ = ${fmt(p.V)} ÷ ${fmt(p.R2)} = ${A(p.V/p.R2)}`,`I = I₁ + I₂ = ${A(p.V/p.R1+p.V/p.R2)}`],ans:'I = '+A(p.V/p.R1+p.V/p.R2)+' → '+tx(p.V/p.R1+p.V/p.R2>MCB?'a.trip':'a.ok')}:{from:true,q:tx('q1',{V:fmt(p.V),R1:fmt(p.R1),R2:fmt(p.R2),how}),
    steps:r.ser?['R = R₁ + R₂',`R = ${fmt(p.R1)} + ${fmt(p.R2)} = ${R} Ω`,`I = V ÷ R = ${fmt(p.V)} ÷ ${R} = ${fmt(r.I,3)} A`]
      :['1/R = 1/R₁ + 1/R₂','R = R₁ × R₂ ÷ (R₁ + R₂)',`R = ${fmt(p.R1)} × ${fmt(p.R2)} ÷ ${fmt(p.R1+p.R2)} = ${R} Ω`,`I = V ÷ R = ${fmt(p.V)} ÷ ${R} = ${fmt(r.I,3)} A`],
    ans:`R = ${R} Ω, I = ${fmt(r.I,3)} A`};
  const [a2,b2]=pick([[2,4],[1,5],[4,8],[3,9]]), V2=pick([6,12,24]), I2=V2/(a2+b2);
  const q2={q:tx('q2',{V:V2,R1:a2,R2:b2}),steps:[`R = ${a2} + ${b2} = ${a2+b2} Ω`,`I = ${V2} ÷ ${a2+b2} = ${fmt(I2)} A`,`V₁ = ${fmt(I2)} × ${a2} = ${fmt(I2*a2)} V, V₂ = ${fmt(I2)} × ${b2} = ${fmt(I2*b2)} V`],ans:`I = ${fmt(I2)} A, V₁ = ${fmt(I2*a2)} V, V₂ = ${fmt(I2*b2)} V`};
  const [a3,b3]=pick([[6,3],[12,6],[12,4],[6,6],[20,5]]), V3=pick([6,12]), R3=a3*b3/(a3+b3);
  const q3={q:tx('q3',{V:V3,R1:a3,R2:b3}),steps:[`R = ${a3} × ${b3} ÷ (${a3} + ${b3}) = ${fmt(R3)} Ω`,`I₁ = ${V3} ÷ ${a3} = ${fmt(V3/a3)} A, I₂ = ${V3} ÷ ${b3} = ${fmt(V3/b3)} A`,`I = I₁ + I₂ = ${fmt(V3/a3+V3/b3)} A`],ans:`R = ${fmt(R3)} Ω, I = ${fmt(V3/R3)} A`};
  const n4=rint(3,6), P4=pick([40,60,100]), PT=n4*P4;
  const q4={q:tx('q4',{n:n4,P:P4}),steps:[tx('s4a',{n:n4,P:P4,PT}),`I = P ÷ V = ${PT} ÷ 230 = ${fmt(PT/230,2)} A`],ans:`I = ${fmt(PT/230,2)} A`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, p=x.p, Vs=x.byKind('volt'), Rs=x.byKind('ohm');
  if(x.has(q,K.par)) setP('m',PAR,tx('und.par')); else if(x.has(q,K.ser)) setP('m',SER,tx('und.ser'));
  const two=x.has(q,K.two);
  if(Vs[0]){ const v=Vs[0].v*Vs[0].f; if(two&&x.has(q,K.cell)&&v<=2) setP('V',2*v,tx('und.cells',{v:fmt(v),V:fmt(2*v)})); else setP('V',v); }
  // watts (lamps, fans, chargers): R = V² ÷ P
  const Ps=[]; const re=/(\d+(?:\.\d+)?)\s*(?:w|watts?|वाट|వాట్|வாட்|ವ್ಯಾಟ್)(?![a-z])/g; let m;
  while((m=re.exec(q))){ const v=+m[1]; Ps.push(v); const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; }
  const Rv=Rs.map(n=>n.v*n.f), Pv=Ps.filter(v=>v>0).map(P=>({P,R:Math.round(p.V*p.V/P)}));
  const set=(k,R,P)=>setP(k,R,P?tx('und.w',{P:fmt(P),V:fmt(p.V),R:fmt(R)}):null);
  if(Rv.length>=2){ set('R1',Rv[0]); set('R2',Rv[1]); }
  else if(Pv.length>=2){ set('R1',Pv[0].R,Pv[0].P); set('R2',Pv[1].R,Pv[1].P); }
  else if(Rv.length||Pv.length){ const R=Rv.length?Rv[0]:Pv[0].R, P=Rv.length?0:Pv[0].P; set('R1',R,P); if(two) setP('R2',R,tx('und.same',{R:fmt(R)})); }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","house wiring: a 100 W lamp and a 60 W lamp in parallel on 230 V","house",{"V":230,"R1":529,"R2":882,"m":"R₁ ∥ R₂"}],
  ["en","fairy lights on 12 V: two halves of 24 Ω each in series","fairy",{"V":12,"R1":24,"R2":24,"m":"R₁ + R₂"}],
  ["en","torch with two 1.5 V cells and two 12 ohm bulbs in parallel","torch",{"V":3,"R1":12,"R2":12,"m":"R₁ ∥ R₂"}],
  ["en","domestic wiring with fuse, MCB and earth wire: geyser 26.5 ohm and lamp 529 ohm on 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["es","instalación doméstica con fusible, interruptor automático y toma de tierra: 26.5 Ω y 529 Ω a 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["hi","घरेलू विद्युत परिपथ, फ़्यूज़, एमसीबी और भूसंपर्क तार: 26.5 Ω और 529 Ω, 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["te","గృహ విద్యుత్ వలయం, ఫ్యూజ్, ఎంసీబీ, భూ తీగ: 26.5 Ω మరియు 529 Ω, 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["ta","வீட்டு மின்சுற்று, உருகி, எம்சிபி, புவித் தொடுப்புக் கம்பி: 26.5 Ω மற்றும் 529 Ω, 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["kn","ಗೃಹ ವಿದ್ಯುತ್ ಮಂಡಲ, ಫ್ಯೂಸ್, ಎಂಸಿಬಿ, ಭೂ ಸಂಪರ್ಕ ತಂತಿ: 26.5 Ω ಮತ್ತು 529 Ω, 230 V","wiring",{"V":230,"R1":26.5,"R2":529}],
  ["en","a 10 W phone charger and a 60 W fan in parallel on one extension socket","socket",{"V":230,"R1":5290,"R2":882,"m":"R₁ ∥ R₂"}],
  ["en","now connect them in series","socket",{"R1":5290,"R2":882,"m":"R₁ + R₂"}],
  ["es","luces de navidad en serie con 12 V: dos mitades de 24 Ω cada una","fairy",{"V":12,"R1":24,"R2":24,"m":"R₁ + R₂"}],
  ["es","instalación de la casa: focos de 100 W y 60 W en paralelo a 230 V","house",{"V":230,"R1":529,"R2":882,"m":"R₁ ∥ R₂"}],
  ["hi","घर की वायरिंग: 230 V पर 100 W और 60 W के बल्ब पार्श्वक्रम में","house",{"V":230,"R1":529,"R2":882,"m":"R₁ ∥ R₂"}],
  ["hi","टॉर्च में 1.5 V के दो सेल और 12 ओम के दो बल्ब पार्श्वक्रम में","torch",{"V":3,"R1":12,"R2":12,"m":"R₁ ∥ R₂"}],
  ["te","సీరియల్ లైట్లు శ్రేణిలో 12 V, ఒక్కొక్కటి 24 Ω ఉన్న రెండు భాగాలు","fairy",{"V":12,"R1":24,"R2":24,"m":"R₁ + R₂"}],
  ["te","ఇంటి వైరింగ్: 230 V పై 100 W, 60 W బల్బులు సమాంతరంగా","house",{"V":230,"R1":529,"R2":882,"m":"R₁ ∥ R₂"}],
  ["ta","நீட்டிப்புப் பலகையில் 10 W சார்ஜர், 60 W மின்விசிறி பக்க இணைப்பில், 230 V","socket",{"V":230,"R1":5290,"R2":882,"m":"R₁ ∥ R₂"}],
  ["ta","சீரியல் விளக்குகள் தொடர் இணைப்பில் 12 V, ஒவ்வொன்றும் 24 Ω இரண்டு பகுதிகள்","fairy",{"V":12,"R1":24,"R2":24,"m":"R₁ + R₂"}],
  ["kn","ಮನೆಯ ವೈರಿಂಗ್: 230 V ನಲ್ಲಿ 100 W ಮತ್ತು 60 W ಬಲ್ಬ್‌ಗಳು ಸಮಾಂತರವಾಗಿ","house",{"V":230,"R1":529,"R2":882,"m":"R₁ ∥ R₂"}],
  ["kn","ಟಾರ್ಚ್‌ನಲ್ಲಿ 1.5 V ನ ಎರಡು ಕೋಶಗಳು, 12 ಓಮ್ ನ ಎರಡು ಬಲ್ಬ್ ಸಮಾಂತರವಾಗಿ","torch",{"V":3,"R1":12,"R2":12,"m":"R₁ ∥ R₂"}]
],
// every string, by language; keys are written without the "circuits." prefix
i18n:{
 en:{
  "name":"Series & Parallel Circuits",
  "ex.wiring":"🏠 Home wiring: fuse, MCB and earth","w1":"Live wire (red or brown) is at 230 V, neutral (black or blue) at 0 V, earth (green). The appliances draw {I} in total ({P}); the MCB is rated 16 A, so it stays on.","w1t":"Overload! The appliances would draw {I} in total, more than the 16 A rating, so the MCB trips (or the fuse melts) and cuts off the live wire before the wires overheat.","w2":"Each appliance is in parallel, so each gets the full 230 V and can be switched on and off by itself.","w2s":"Houses never wire appliances in series: each would get only part of the 230 V and one switch would turn everything off.","w3":"Earth wire: it joins the metal body of an iron, geyser or fridge to a plate deep in the ground. If a live wire touches the body, the current rushes to earth, the fuse or MCB trips, and nobody gets a shock. A short circuit (live touching neutral) makes R almost 0, so a huge current flows.","w4":"Safety: mains electricity can kill. Wiring, fuses and MCBs are installed and repaired only by a licensed electrician. Never touch switches with wet hands or push things into sockets.","w5":"Ask: why does plugging a heater, an iron and a kettle into one extension board trip the MCB? (Overload: the currents add up.)","q1w":"On the board: two appliances of {R1} Ω and {R2} Ω are used together on {V} V through a {M} A MCB. What is the total current? Does the MCB trip?","a.trip":"more than the rating: the MCB trips","a.ok":"within the rating: the MCB stays on","c.meter":"meter","c.trip":"tripped","c.on":"on","c.live":"live","c.neutral":"neutral","c.earth":"earth","c.pit":"earth plate","c.elec":"licensed electrician only","c.mcb":"MCB",
  "fsub":"series: one path, same current; parallel: same voltage, currents add",
  "idea":"In series the resistances add and the current is shared by every part; in parallel each branch gets the full voltage and the branch currents add up.",
  "p.V":"supply voltage V","p.R1":"resistance R₁","p.R2":"resistance R₂","p.m":"connection",
  "ex.house":"🏠 House wiring","ex.fairy":"✨ Fairy lights","ex.torch":"🔦 Torch with two cells","ex.socket":"🔌 Charger + fan on one socket",
  "w.ser":"series","w.par":"parallel",
  "v.how":"connection","v.R":"total resistance R","v.I":"current from the supply","v.P":"total power",
  "t1s":"Series: there is one path, so the same {I} flows through both. R = R₁ + R₂ = {R} Ω, and the {V} V splits: {V1} V + {V2} V.",
  "t1p":"Parallel: each branch gets the full {V} V. I₁ = {I1}, I₂ = {I2}, total {I}. R = {R} Ω, less than either resistor.",
  "t2s":"In series the bigger resistance takes the bigger share of the voltage: P₁ = {P1}, P₂ = {P2}. If one lamp breaks, both go out.",
  "t2p":"In parallel the smaller resistance takes more current and more power: P₁ = {P1}, P₂ = {P2}. If one lamp breaks, the other stays on.",
  "t3":"Ask: we add a third identical lamp. Does the total current go up or down in series? In parallel? (Down in series, up in parallel.)",
  "t4.house":"Homes are wired in parallel, so every lamp gets the full mains voltage and has its own switch. Mains wiring is work for a licensed electrician only: never touch it.",
  "t4.fairy":"Simple fairy lights are in series: one dead bulb breaks the only path, and the whole string goes dark.",
  "t4.torch":"The two 1.5 V cells are in series (they add to 3 V); the two bulbs are in parallel, so each gets the full 3 V.",
  "t4.socket":"A charger and a fan on one extension board are in parallel: their currents add. Never overload a board with many heavy appliances.",
  "c.ser":"Series: one path","c.par":"Parallel: two paths","c.I":"current {I}",
  "q1":"On the board: {V} V across R₁ = {R1} Ω and R₂ = {R2} Ω in {how}. Find the total resistance and the current.",
  "q2":"A {V} V battery drives R₁ = {R1} Ω and R₂ = {R2} Ω in series. Find the current and the voltage across each.",
  "q3":"R₁ = {R1} Ω and R₂ = {R2} Ω are in parallel on {V} V. Find the total resistance and the current in each branch.",
  "q4":"A room has {n} lamps of {P} W each in parallel on 230 V. What current flows from the mains?",
  "s4a":"Total power: {n} × {P} = {PT} W",
  "und.ser":"series: R = R₁ + R₂","und.par":"parallel: 1/R = 1/R₁ + 1/R₂","und.w":"{P} W at {V} V → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"two cells: {v} V + {v} V = {V} V"
 },
 es:{
  "name":"Circuitos en serie y en paralelo",
  "ex.wiring":"🏠 Instalación de casa: fusible, interruptor automático y tierra","w1":"El cable de fase (rojo o marrón) está a 230 V, el neutro (negro o azul) a 0 V, y la tierra es verde. Los aparatos toman {I} en total ({P}); el interruptor automático es de 16 A, así que sigue conectado.","w1t":"¡Sobrecarga! Los aparatos tomarían {I} en total, más de los 16 A, así que el interruptor automático salta (o el fusible se funde) y corta la fase antes de que los cables se calienten demasiado.","w2":"Cada aparato está en paralelo, así que cada uno recibe los 230 V completos y se enciende y apaga por separado.","w2s":"En las casas nunca se conectan aparatos en serie: cada uno recibiría solo una parte de los 230 V y un interruptor apagaría todo.","w3":"Cable de tierra: une el cuerpo metálico de una plancha, un calentador o una nevera con una placa enterrada. Si la fase toca el cuerpo, la corriente se va a tierra, el fusible o el automático saltan y nadie recibe una descarga. Un cortocircuito (fase tocando neutro) hace R casi 0 y pasa una corriente enorme.","w4":"Seguridad: la corriente de la red puede matar. La instalación, los fusibles y los interruptores automáticos los coloca y repara solo un electricista autorizado. Nunca toques interruptores con las manos mojadas ni metas objetos en los enchufes.","w5":"Pregunta: ¿por qué salta el automático al enchufar un calefactor, una plancha y un hervidor en la misma regleta? (Sobrecarga: las corrientes se suman.)","q1w":"En la pizarra: dos aparatos de {R1} Ω y {R2} Ω se usan a la vez a {V} V con un interruptor automático de {M} A. ¿Cuál es la corriente total? ¿Salta el automático?","a.trip":"más que el valor: el automático salta","a.ok":"dentro del valor: el automático sigue conectado","c.meter":"contador","c.trip":"saltó","c.on":"conectado","c.live":"fase","c.neutral":"neutro","c.earth":"tierra","c.pit":"placa de tierra","c.elec":"solo electricista autorizado","c.mcb":"automático",
  "fsub":"serie: un solo camino, la misma corriente; paralelo: el mismo voltaje, las corrientes se suman",
  "idea":"En serie las resistencias se suman y la corriente es la misma en cada parte; en paralelo cada rama recibe todo el voltaje y las corrientes de las ramas se suman.",
  "p.V":"voltaje de la fuente V","p.R1":"resistencia R₁","p.R2":"resistencia R₂","p.m":"conexión",
  "ex.house":"🏠 Instalación de la casa","ex.fairy":"✨ Luces de navidad","ex.torch":"🔦 Linterna con dos pilas","ex.socket":"🔌 Cargador + ventilador en un enchufe",
  "w.ser":"serie","w.par":"paralelo",
  "v.how":"conexión","v.R":"resistencia total R","v.I":"corriente de la fuente","v.P":"potencia total",
  "t1s":"Serie: hay un solo camino, así que la misma {I} pasa por los dos. R = R₁ + R₂ = {R} Ω, y los {V} V se reparten: {V1} V + {V2} V.",
  "t1p":"Paralelo: cada rama recibe los {V} V completos. I₁ = {I1}, I₂ = {I2}, total {I}. R = {R} Ω, menor que cada resistencia.",
  "t2s":"En serie la resistencia mayor se lleva la mayor parte del voltaje: P₁ = {P1}, P₂ = {P2}. Si un foco se rompe, se apagan los dos.",
  "t2p":"En paralelo la resistencia menor recibe más corriente y más potencia: P₁ = {P1}, P₂ = {P2}. Si un foco se rompe, el otro sigue encendido.",
  "t3":"Pregunta: añadimos un tercer foco igual. ¿La corriente total sube o baja en serie? ¿Y en paralelo? (Baja en serie, sube en paralelo.)",
  "t4.house":"Las casas se conectan en paralelo: cada foco recibe todo el voltaje de la red y tiene su propio interruptor. La instalación eléctrica es trabajo de un electricista autorizado: nunca la toques.",
  "t4.fairy":"Las luces de navidad sencillas están en serie: un foco fundido corta el único camino y se apaga toda la tira.",
  "t4.torch":"Las dos pilas de 1.5 V están en serie (suman 3 V); los dos focos están en paralelo, así que cada uno recibe los 3 V.",
  "t4.socket":"Un cargador y un ventilador en la misma regleta están en paralelo: sus corrientes se suman. Nunca sobrecargues una regleta con muchos aparatos potentes.",
  "c.ser":"Serie: un camino","c.par":"Paralelo: dos caminos","c.I":"corriente {I}",
  "q1":"En la pizarra: {V} V aplicados a R₁ = {R1} Ω y R₂ = {R2} Ω en {how}. Halla la resistencia total y la corriente.",
  "q2":"Una batería de {V} V alimenta R₁ = {R1} Ω y R₂ = {R2} Ω en serie. Halla la corriente y el voltaje en cada una.",
  "q3":"R₁ = {R1} Ω y R₂ = {R2} Ω están en paralelo con {V} V. Halla la resistencia total y la corriente en cada rama.",
  "q4":"Un cuarto tiene {n} focos de {P} W cada uno en paralelo a 230 V. ¿Qué corriente sale de la red?",
  "s4a":"Potencia total: {n} × {P} = {PT} W",
  "und.ser":"serie: R = R₁ + R₂","und.par":"paralelo: 1/R = 1/R₁ + 1/R₂","und.w":"{P} W a {V} V → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"dos pilas: {v} V + {v} V = {V} V"
 },
 hi:{
  "name":"श्रेणीक्रम और पार्श्वक्रम परिपथ",
  "ex.wiring":"🏠 घर की वायरिंग: फ़्यूज़, एमसीबी और भूसंपर्क","w1":"विद्युन्मय तार (लाल या भूरा) 230 V पर है, उदासीन तार (काला या नीला) 0 V पर, भूसंपर्क तार हरा है। उपकरण कुल {I} ({P}) लेते हैं; एमसीबी 16 A का है, इसलिए वह चालू रहता है।","w1t":"अतिभारण! उपकरण कुल {I} लेते, जो 16 A से अधिक है, इसलिए तार ज़्यादा गरम होने से पहले एमसीबी गिर जाता है (या फ़्यूज़ पिघल जाता है) और विद्युन्मय तार काट देता है।","w2":"हर उपकरण पार्श्वक्रम में है, इसलिए हर एक को पूरे 230 V मिलते हैं और उसे अलग से चालू-बंद किया जा सकता है।","w2s":"घरों में उपकरण कभी श्रेणीक्रम में नहीं जोड़े जाते: हर एक को 230 V का केवल हिस्सा मिलेगा और एक स्विच सब बंद कर देगा।","w3":"भूसंपर्क तार: यह इस्त्री, गीज़र या फ्रिज के धातु के ढाँचे को ज़मीन में गहरी गड़ी प्लेट से जोड़ता है। यदि विद्युन्मय तार ढाँचे को छू जाए तो धारा ज़मीन में चली जाती है, फ़्यूज़ या एमसीबी गिर जाता है और किसी को झटका नहीं लगता। लघुपथन (विद्युन्मय और उदासीन तार का छूना) में R लगभग 0 हो जाता है, इसलिए बहुत बड़ी धारा बहती है।","w4":"सुरक्षा: बिजली की मुख्य आपूर्ति जान ले सकती है। वायरिंग, फ़्यूज़ और एमसीबी केवल लाइसेंसधारी बिजली मिस्त्री ही लगाए और ठीक करे। गीले हाथों से स्विच कभी न छुएँ और सॉकेट में कुछ न डालें।","w5":"पूछिए: एक ही एक्सटेंशन बोर्ड में हीटर, इस्त्री और केतली लगाने पर एमसीबी क्यों गिर जाता है? (अतिभारण: धाराएँ जुड़ जाती हैं।)","q1w":"बोर्ड पर: {R1} Ω और {R2} Ω के दो उपकरण {V} V पर {M} A के एमसीबी के साथ एक साथ चलते हैं। कुल धारा कितनी है? क्या एमसीबी गिरेगा?","a.trip":"क्षमता से अधिक: एमसीबी गिरता है","a.ok":"क्षमता के भीतर: एमसीबी चालू रहता है","c.meter":"मीटर","c.trip":"गिरा","c.on":"चालू","c.live":"विद्युन्मय","c.neutral":"उदासीन","c.earth":"भूसंपर्क","c.pit":"भूसंपर्क प्लेट","c.elec":"केवल लाइसेंसधारी बिजली मिस्त्री","c.mcb":"एमसीबी",
  "fsub":"श्रेणीक्रम: एक ही पथ, समान धारा; पार्श्वक्रम: समान विभवांतर, धाराएँ जुड़ती हैं",
  "idea":"श्रेणीक्रम में प्रतिरोध जुड़ते हैं और हर भाग में एक ही धारा बहती है; पार्श्वक्रम में हर शाखा को पूरा विभवांतर मिलता है और शाखाओं की धाराएँ जुड़ जाती हैं।",
  "p.V":"स्रोत का विभवांतर V","p.R1":"प्रतिरोध R₁","p.R2":"प्रतिरोध R₂","p.m":"संयोजन",
  "ex.house":"🏠 घर की वायरिंग","ex.fairy":"✨ सजावटी झालर","ex.torch":"🔦 दो सेल वाली टॉर्च","ex.socket":"🔌 एक सॉकेट पर चार्जर + पंखा",
  "w.ser":"श्रेणीक्रम","w.par":"पार्श्वक्रम",
  "v.how":"संयोजन","v.R":"तुल्य प्रतिरोध R","v.I":"स्रोत से धारा","v.P":"कुल शक्ति",
  "t1s":"श्रेणीक्रम: एक ही पथ है, इसलिए दोनों में वही {I} धारा बहती है। R = R₁ + R₂ = {R} Ω, और {V} V बँट जाता है: {V1} V + {V2} V।",
  "t1p":"पार्श्वक्रम: हर शाखा को पूरा {V} V मिलता है। I₁ = {I1}, I₂ = {I2}, कुल {I}। R = {R} Ω, जो हर प्रतिरोध से कम है।",
  "t2s":"श्रेणीक्रम में बड़ा प्रतिरोध विभवांतर का बड़ा भाग लेता है: P₁ = {P1}, P₂ = {P2}। एक बल्ब फ्यूज़ हो जाए तो दोनों बुझ जाते हैं।",
  "t2p":"पार्श्वक्रम में छोटा प्रतिरोध अधिक धारा और अधिक शक्ति लेता है: P₁ = {P1}, P₂ = {P2}। एक बल्ब फ्यूज़ हो जाए तो दूसरा जलता रहता है।",
  "t3":"पूछिए: एक तीसरा वैसा ही बल्ब जोड़ें। श्रेणीक्रम में कुल धारा बढ़ेगी या घटेगी? पार्श्वक्रम में? (श्रेणीक्रम में घटेगी, पार्श्वक्रम में बढ़ेगी।)",
  "t4.house":"घरों में वायरिंग पार्श्वक्रम में होती है, इसलिए हर बल्ब को पूरा मेन्स विभवांतर मिलता है और उसका अपना स्विच होता है। मेन्स की वायरिंग केवल लाइसेंसधारी बिजली मिस्त्री का काम है: उसे कभी न छुएँ।",
  "t4.fairy":"साधारण झालर के बल्ब श्रेणीक्रम में होते हैं: एक बल्ब खराब होते ही एकमात्र पथ टूट जाता है और पूरी लड़ी बुझ जाती है।",
  "t4.torch":"1.5 V के दो सेल श्रेणीक्रम में हैं (मिलकर 3 V); दोनों बल्ब पार्श्वक्रम में हैं, इसलिए हर बल्ब को पूरे 3 V मिलते हैं।",
  "t4.socket":"एक एक्सटेंशन बोर्ड पर चार्जर और पंखा पार्श्वक्रम में हैं: उनकी धाराएँ जुड़ती हैं। एक बोर्ड पर बहुत से भारी उपकरण लगाकर उसे कभी अतिभारित न करें।",
  "c.ser":"श्रेणीक्रम: एक पथ","c.par":"पार्श्वक्रम: दो पथ","c.I":"धारा {I}",
  "q1":"बोर्ड पर: R₁ = {R1} Ω और R₂ = {R2} Ω {how} में, {V} V पर। तुल्य प्रतिरोध और धारा ज्ञात कीजिए।",
  "q2":"{V} V की बैटरी से R₁ = {R1} Ω और R₂ = {R2} Ω श्रेणीक्रम में जुड़े हैं। धारा और हर एक के सिरों पर विभवांतर ज्ञात कीजिए।",
  "q3":"R₁ = {R1} Ω और R₂ = {R2} Ω पार्श्वक्रम में {V} V पर जुड़े हैं। तुल्य प्रतिरोध और हर शाखा की धारा ज्ञात कीजिए।",
  "q4":"एक कमरे में {P} W के {n} बल्ब 230 V पर पार्श्वक्रम में जुड़े हैं। मेन्स से कितनी धारा आती है?",
  "s4a":"कुल शक्ति: {n} × {P} = {PT} W",
  "und.ser":"श्रेणीक्रम: R = R₁ + R₂","und.par":"पार्श्वक्रम: 1/R = 1/R₁ + 1/R₂","und.w":"{V} V पर {P} W → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"दो सेल: {v} V + {v} V = {V} V"
 },
 te:{
  "name":"శ్రేణి, సమాంతర సంధాన వలయాలు",
  "ex.wiring":"🏠 ఇంటి వైరింగ్: ఫ్యూజ్, ఎంసీబీ, భూ తీగ","w1":"విద్యుత్ తీగ (ఎరుపు లేదా గోధుమ) 230 V వద్ద, తటస్థ తీగ (నలుపు లేదా నీలం) 0 V వద్ద, భూ తీగ ఆకుపచ్చ. ఉపకరణాలు మొత్తం {I} ({P}) తీసుకుంటాయి; ఎంసీబీ 16 A దానిది, కాబట్టి అది ఆన్‌లోనే ఉంటుంది.","w1t":"అధిక భారం! ఉపకరణాలు మొత్తం {I} తీసుకుంటాయి, ఇది 16 A కంటే ఎక్కువ, కాబట్టి తీగలు బాగా వేడెక్కే ముందే ఎంసీబీ పడిపోతుంది (లేదా ఫ్యూజ్ కరుగుతుంది), విద్యుత్ తీగను తెంపుతుంది.","w2":"ప్రతి ఉపకరణం సమాంతరంగా ఉంది, కాబట్టి ప్రతిదానికీ పూర్తి 230 V అందుతుంది, దాన్ని విడిగా ఆన్, ఆఫ్ చేయవచ్చు.","w2s":"ఇళ్ళలో ఉపకరణాలను ఎప్పుడూ శ్రేణిలో కలపరు: ప్రతిదానికీ 230 V లో కొంత భాగమే అందుతుంది, ఒక స్విచ్ అన్నింటినీ ఆపేస్తుంది.","w3":"భూ తీగ: ఇది ఇస్త్రీ పెట్టె, గీజర్ లేదా ఫ్రిజ్ లోహపు శరీరాన్ని భూమిలో లోతుగా పాతిన పలకకు కలుపుతుంది. విద్యుత్ తీగ శరీరాన్ని తాకితే విద్యుత్ భూమిలోకి పోతుంది, ఫ్యూజ్ లేదా ఎంసీబీ పడిపోతుంది, ఎవరికీ షాక్ తగలదు. లఘు వలయంలో (విద్యుత్, తటస్థ తీగలు తాకడం) R దాదాపు 0, కాబట్టి చాలా పెద్ద విద్యుత్ ప్రవహిస్తుంది.","w4":"భద్రత: ప్రధాన విద్యుత్ ప్రాణాలు తీయగలదు. వైరింగ్, ఫ్యూజ్‌లు, ఎంసీబీలను లైసెన్సు ఉన్న ఎలక్ట్రీషియన్ మాత్రమే అమర్చాలి, మరమ్మతు చేయాలి. తడి చేతులతో స్విచ్‌లను ఎప్పుడూ తాకవద్దు, సాకెట్లలో ఏమీ పెట్టవద్దు.","w5":"అడగండి: ఒకే ఎక్స్‌టెన్షన్ బోర్డులో హీటర్, ఇస్త్రీ పెట్టె, కెటిల్ పెడితే ఎంసీబీ ఎందుకు పడిపోతుంది? (అధిక భారం: విద్యుత్ ప్రవాహాలు కలుస్తాయి.)","q1w":"బోర్డుపై: {R1} Ω, {R2} Ω ఉన్న రెండు ఉపకరణాలు {V} V పై {M} A ఎంసీబీతో కలిసి పనిచేస్తాయి. మొత్తం విద్యుత్ ఎంత? ఎంసీబీ పడిపోతుందా?","a.trip":"సామర్థ్యం కంటే ఎక్కువ: ఎంసీబీ పడిపోతుంది","a.ok":"సామర్థ్యం లోపల: ఎంసీబీ ఆన్‌లోనే ఉంటుంది","c.meter":"మీటరు","c.trip":"పడిపోయింది","c.on":"ఆన్","c.live":"విద్యుత్ తీగ","c.neutral":"తటస్థ","c.earth":"భూ తీగ","c.pit":"భూ పలక","c.elec":"లైసెన్సు ఎలక్ట్రీషియన్ మాత్రమే","c.mcb":"ఎంసీబీ",
  "fsub":"శ్రేణి: ఒకే మార్గం, ఒకే ప్రవాహం; సమాంతరం: ఒకే పొటెన్షియల్ భేదం, ప్రవాహాలు కలుస్తాయి",
  "idea":"శ్రేణి సంధానంలో నిరోధాలు కలుస్తాయి, ప్రతి భాగం గుండా ఒకే ప్రవాహం వెళ్తుంది; సమాంతర సంధానంలో ప్రతి శాఖకు పూర్తి పొటెన్షియల్ భేదం అందుతుంది, శాఖల ప్రవాహాలు కలుస్తాయి.",
  "p.V":"జనకం పొటెన్షియల్ భేదం V","p.R1":"నిరోధం R₁","p.R2":"నిరోధం R₂","p.m":"సంధానం",
  "ex.house":"🏠 ఇంటి వైరింగ్","ex.fairy":"✨ సీరియల్ లైట్లు","ex.torch":"🔦 రెండు ఘటాల టార్చి","ex.socket":"🔌 ఒకే సాకెట్‌పై ఛార్జర్ + ఫ్యాన్",
  "w.ser":"శ్రేణి","w.par":"సమాంతర",
  "v.how":"సంధానం","v.R":"ఫలిత నిరోధం R","v.I":"జనకం నుండి ప్రవాహం","v.P":"మొత్తం సామర్థ్యం",
  "t1s":"శ్రేణి: ఒకే మార్గం ఉంది, కాబట్టి రెండింటి గుండా అదే {I} ప్రవహిస్తుంది. R = R₁ + R₂ = {R} Ω, {V} V విడిపోతుంది: {V1} V + {V2} V.",
  "t1p":"సమాంతరం: ప్రతి శాఖకు పూర్తి {V} V అందుతుంది. I₁ = {I1}, I₂ = {I2}, మొత్తం {I}. R = {R} Ω, ప్రతి నిరోధం కంటే తక్కువ.",
  "t2s":"శ్రేణిలో పెద్ద నిరోధం పొటెన్షియల్ భేదంలో పెద్ద భాగం తీసుకుంటుంది: P₁ = {P1}, P₂ = {P2}. ఒక బల్బు పాడైతే రెండూ ఆరిపోతాయి.",
  "t2p":"సమాంతరంలో చిన్న నిరోధం ఎక్కువ ప్రవాహం, ఎక్కువ సామర్థ్యం తీసుకుంటుంది: P₁ = {P1}, P₂ = {P2}. ఒక బల్బు పాడైనా రెండోది వెలుగుతూనే ఉంటుంది.",
  "t3":"అడగండి: అలాంటిదే మూడో బల్బు కలిపితే, శ్రేణిలో మొత్తం ప్రవాహం పెరుగుతుందా తగ్గుతుందా? సమాంతరంలో? (శ్రేణిలో తగ్గుతుంది, సమాంతరంలో పెరుగుతుంది.)",
  "t4.house":"ఇళ్లలో వైరింగ్ సమాంతరంగా ఉంటుంది, కాబట్టి ప్రతి బల్బుకు పూర్తి మెయిన్స్ పొటెన్షియల్ భేదం అందుతుంది, దానికి సొంత స్విచ్ ఉంటుంది. మెయిన్స్ వైరింగ్ లైసెన్సు ఉన్న ఎలక్ట్రీషియన్ పని మాత్రమే: దాన్ని ఎప్పుడూ తాకవద్దు.",
  "t4.fairy":"సాధారణ సీరియల్ లైట్లు శ్రేణిలో ఉంటాయి: ఒక బల్బు పాడైతే ఉన్న ఒకే మార్గం తెగిపోయి, వరుస మొత్తం ఆరిపోతుంది.",
  "t4.torch":"1.5 V రెండు ఘటాలు శ్రేణిలో ఉన్నాయి (కలిపి 3 V); రెండు బల్బులు సమాంతరంగా ఉన్నాయి, కాబట్టి ప్రతిదానికీ పూర్తి 3 V అందుతుంది.",
  "t4.socket":"ఒకే ఎక్స్‌టెన్షన్ బోర్డుపై ఛార్జర్, ఫ్యాన్ సమాంతరంగా ఉంటాయి: వాటి ప్రవాహాలు కలుస్తాయి. ఒకే బోర్డుపై ఎన్నో భారీ ఉపకరణాలు పెట్టి దాన్ని ఎప్పుడూ ఓవర్‌లోడ్ చేయవద్దు.",
  "c.ser":"శ్రేణి: ఒకే మార్గం","c.par":"సమాంతరం: రెండు మార్గాలు","c.I":"ప్రవాహం {I}",
  "q1":"బోర్డుపై: R₁ = {R1} Ω, R₂ = {R2} Ω {how} సంధానంలో, {V} V వద్ద. ఫలిత నిరోధం, ప్రవాహం కనుగొనండి.",
  "q2":"{V} V బ్యాటరీకి R₁ = {R1} Ω, R₂ = {R2} Ω శ్రేణిలో కలిపారు. ప్రవాహం, ప్రతి దాని చివరల పొటెన్షియల్ భేదం కనుగొనండి.",
  "q3":"R₁ = {R1} Ω, R₂ = {R2} Ω లను {V} V వద్ద సమాంతరంగా కలిపారు. ఫలిత నిరోధం, ప్రతి శాఖలో ప్రవాహం కనుగొనండి.",
  "q4":"ఒక గదిలో {P} W ఉన్న {n} బల్బులు 230 V వద్ద సమాంతరంగా ఉన్నాయి. మెయిన్స్ నుండి ఎంత ప్రవాహం వస్తుంది?",
  "s4a":"మొత్తం సామర్థ్యం: {n} × {P} = {PT} W",
  "und.ser":"శ్రేణి: R = R₁ + R₂","und.par":"సమాంతరం: 1/R = 1/R₁ + 1/R₂","und.w":"{V} V వద్ద {P} W → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"రెండు ఘటాలు: {v} V + {v} V = {V} V"
 },
 ta:{
  "name":"தொடர் மற்றும் பக்க இணைப்பு மின்சுற்றுகள்",
  "ex.wiring":"🏠 வீட்டு மின் இணைப்பு: உருகி, எம்சிபி, புவித் தொடுப்பு","w1":"மின்னோட்டக் கம்பி (சிவப்பு அல்லது பழுப்பு) 230 V இல், நடுநிலைக் கம்பி (கருப்பு அல்லது நீலம்) 0 V இல், புவிக் கம்பி பச்சை. கருவிகள் மொத்தம் {I} ({P}) எடுக்கின்றன; எம்சிபி 16 A தாங்கும், எனவே அது இயக்கத்திலேயே இருக்கிறது.","w1t":"அதிக பளு! கருவிகள் மொத்தம் {I} எடுக்கும், இது 16 A ஐ விட அதிகம்; எனவே கம்பிகள் அதிகம் சூடாகும் முன் எம்சிபி விழுகிறது (அல்லது உருகி உருகுகிறது), மின்னோட்டக் கம்பியைத் துண்டிக்கிறது.","w2":"ஒவ்வொரு கருவியும் பக்க இணைப்பில் உள்ளது, எனவே ஒவ்வொன்றுக்கும் முழு 230 V கிடைக்கிறது, அதைத் தனியாக இயக்கி நிறுத்தலாம்.","w2s":"வீடுகளில் கருவிகளை ஒருபோதும் தொடர் இணைப்பில் இணைப்பதில்லை: ஒவ்வொன்றுக்கும் 230 V இல் ஒரு பகுதியே கிடைக்கும், ஒரு சுவிட்ச் எல்லாவற்றையும் நிறுத்திவிடும்.","w3":"புவிக் கம்பி: இஸ்திரிப் பெட்டி, கீசர் அல்லது குளிர்சாதனப் பெட்டியின் உலோக உடலை நிலத்தில் ஆழமாகப் புதைத்த தகட்டுடன் இணைக்கிறது. மின்னோட்டக் கம்பி உடலைத் தொட்டால் மின்னோட்டம் நிலத்திற்குச் செல்கிறது, உருகி அல்லது எம்சிபி விழுகிறது, யாருக்கும் அதிர்ச்சி ஏற்படாது. குறுக்குச் சுற்றில் (மின்னோட்ட, நடுநிலைக் கம்பிகள் தொடுதல்) R கிட்டத்தட்ட 0, எனவே மிகப் பெரிய மின்னோட்டம் பாய்கிறது.","w4":"பாதுகாப்பு: முதன்மை மின்சாரம் உயிரைப் பறிக்கும். மின் இணைப்பு, உருகிகள், எம்சிபி ஆகியவற்றை உரிமம் பெற்ற மின் பணியாளர் மட்டுமே பொருத்தவும் பழுது பார்க்கவும் வேண்டும். ஈரக் கைகளால் சுவிட்சுகளைத் தொடாதீர்கள், பிளக் துளைகளில் எதையும் நுழைக்காதீர்கள்.","w5":"கேளுங்கள்: ஒரே நீட்டிப்புப் பலகையில் சூடாக்கி, இஸ்திரிப் பெட்டி, கெட்டில் மூன்றையும் இணைத்தால் எம்சிபி ஏன் விழுகிறது? (அதிக பளு: மின்னோட்டங்கள் கூடுகின்றன.)","q1w":"பலகையில்: {R1} Ω, {R2} Ω உள்ள இரண்டு கருவிகள் {V} V இல் {M} A எம்சிபி வழியாக ஒன்றாக இயங்குகின்றன. மொத்த மின்னோட்டம் என்ன? எம்சிபி விழுமா?","a.trip":"தாங்குதிறனை விட அதிகம்: எம்சிபி விழுகிறது","a.ok":"தாங்குதிறனுக்குள்: எம்சிபி இயக்கத்தில் இருக்கும்","c.meter":"மீட்டர்","c.trip":"விழுந்தது","c.on":"இயக்கம்","c.live":"மின்னோட்டம்","c.neutral":"நடுநிலை","c.earth":"புவி","c.pit":"புவித் தகடு","c.elec":"உரிமம் பெற்ற மின் பணியாளர் மட்டும்","c.mcb":"எம்சிபி",
  "fsub":"தொடர்: ஒரே பாதை, ஒரே மின்னோட்டம்; பக்கம்: ஒரே மின்னழுத்தம், மின்னோட்டங்கள் கூடும்",
  "idea":"தொடர் இணைப்பில் மின்தடைகள் கூடுகின்றன, ஒவ்வொரு பகுதியிலும் ஒரே மின்னோட்டம் பாய்கிறது; பக்க இணைப்பில் ஒவ்வொரு கிளைக்கும் முழு மின்னழுத்தம் கிடைக்கிறது, கிளை மின்னோட்டங்கள் கூடுகின்றன.",
  "p.V":"மூல மின்னழுத்தம் V","p.R1":"மின்தடை R₁","p.R2":"மின்தடை R₂","p.m":"இணைப்பு",
  "ex.house":"🏠 வீட்டு மின் இணைப்பு","ex.fairy":"✨ சீரியல் விளக்குகள்","ex.torch":"🔦 இரண்டு மின்கல டார்ச்","ex.socket":"🔌 ஒரே சாக்கெட்டில் சார்ஜர் + மின்விசிறி",
  "w.ser":"தொடர்","w.par":"பக்க",
  "v.how":"இணைப்பு","v.R":"தொகுபயன் மின்தடை R","v.I":"மூலத்திலிருந்து மின்னோட்டம்","v.P":"மொத்தத் திறன்",
  "t1s":"தொடர்: ஒரே பாதை உள்ளது, எனவே இரண்டின் வழியாகவும் அதே {I} பாய்கிறது. R = R₁ + R₂ = {R} Ω, {V} V பிரிகிறது: {V1} V + {V2} V.",
  "t1p":"பக்க இணைப்பு: ஒவ்வொரு கிளைக்கும் முழு {V} V கிடைக்கிறது. I₁ = {I1}, I₂ = {I2}, மொத்தம் {I}. R = {R} Ω, ஒவ்வொரு மின்தடையையும் விடக் குறைவு.",
  "t2s":"தொடர் இணைப்பில் பெரிய மின்தடை மின்னழுத்தத்தின் பெரிய பங்கை எடுக்கிறது: P₁ = {P1}, P₂ = {P2}. ஒரு விளக்கு பழுதானால் இரண்டும் அணைந்துவிடும்.",
  "t2p":"பக்க இணைப்பில் சிறிய மின்தடை அதிக மின்னோட்டமும் அதிகத் திறனும் எடுக்கிறது: P₁ = {P1}, P₂ = {P2}. ஒரு விளக்கு பழுதானாலும் மற்றொன்று எரிந்துகொண்டே இருக்கும்.",
  "t3":"கேளுங்கள்: அதே போன்ற மூன்றாவது விளக்கைச் சேர்த்தால், தொடர் இணைப்பில் மொத்த மின்னோட்டம் கூடுமா குறையுமா? பக்க இணைப்பில்? (தொடரில் குறையும், பக்கத்தில் கூடும்.)",
  "t4.house":"வீடுகளில் மின் இணைப்பு பக்க இணைப்பாக உள்ளது, எனவே ஒவ்வொரு விளக்குக்கும் முழு மின்னழுத்தம் கிடைக்கிறது, தனி சுவிட்சும் உள்ளது. வீட்டு மின் இணைப்பு உரிமம் பெற்ற மின் பணியாளரின் வேலை மட்டுமே: அதை ஒருபோதும் தொடாதீர்கள்.",
  "t4.fairy":"எளிய சீரியல் விளக்குகள் தொடர் இணைப்பில் உள்ளன: ஒரு விளக்கு பழுதானால் ஒரே பாதை துண்டிக்கப்பட்டு, வரிசை முழுவதும் அணைந்துவிடும்.",
  "t4.torch":"1.5 V இரண்டு மின்கலங்கள் தொடர் இணைப்பில் உள்ளன (மொத்தம் 3 V); இரண்டு விளக்குகளும் பக்க இணைப்பில் உள்ளன, எனவே ஒவ்வொன்றுக்கும் முழு 3 V கிடைக்கிறது.",
  "t4.socket":"ஒரே நீட்டிப்புப் பலகையில் சார்ஜரும் மின்விசிறியும் பக்க இணைப்பில் உள்ளன: அவற்றின் மின்னோட்டங்கள் கூடுகின்றன. ஒரே பலகையில் பல கனமான சாதனங்களை இணைத்து அதிக சுமை ஏற்றாதீர்கள்.",
  "c.ser":"தொடர்: ஒரே பாதை","c.par":"பக்கம்: இரு பாதைகள்","c.I":"மின்னோட்டம் {I}",
  "q1":"பலகையில்: R₁ = {R1} Ω, R₂ = {R2} Ω {how} இணைப்பில், {V} V இல். தொகுபயன் மின்தடையையும் மின்னோட்டத்தையும் காண்க.",
  "q2":"{V} V மின்கலத்துடன் R₁ = {R1} Ω, R₂ = {R2} Ω தொடர் இணைப்பில் உள்ளன. மின்னோட்டத்தையும் ஒவ்வொன்றின் மின்னழுத்தத்தையும் காண்க.",
  "q3":"R₁ = {R1} Ω, R₂ = {R2} Ω {V} V இல் பக்க இணைப்பில் உள்ளன. தொகுபயன் மின்தடையையும் ஒவ்வொரு கிளையின் மின்னோட்டத்தையும் காண்க.",
  "q4":"ஓர் அறையில் {P} W உடைய {n} விளக்குகள் 230 V இல் பக்க இணைப்பில் உள்ளன. மின் இணைப்பிலிருந்து எவ்வளவு மின்னோட்டம் வருகிறது?",
  "s4a":"மொத்தத் திறன்: {n} × {P} = {PT} W",
  "und.ser":"தொடர்: R = R₁ + R₂","und.par":"பக்கம்: 1/R = 1/R₁ + 1/R₂","und.w":"{V} V இல் {P} W → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"இரண்டு மின்கலங்கள்: {v} V + {v} V = {V} V"
 },
 kn:{
  "name":"ಸರಣಿ ಮತ್ತು ಸಮಾಂತರ ಮಂಡಲಗಳು",
  "ex.wiring":"🏠 ಮನೆಯ ವೈರಿಂಗ್: ಫ್ಯೂಸ್, ಎಂಸಿಬಿ ಮತ್ತು ಭೂ ಸಂಪರ್ಕ","w1":"ಜೀವಂತ ತಂತಿ (ಕೆಂಪು ಅಥವಾ ಕಂದು) 230 V ನಲ್ಲಿ, ತಟಸ್ಥ ತಂತಿ (ಕಪ್ಪು ಅಥವಾ ನೀಲಿ) 0 V ನಲ್ಲಿ, ಭೂ ಸಂಪರ್ಕ ತಂತಿ ಹಸಿರು. ಉಪಕರಣಗಳು ಒಟ್ಟು {I} ({P}) ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ; ಎಂಸಿಬಿ 16 A ನದು, ಆದ್ದರಿಂದ ಅದು ಚಾಲೂ ಇರುತ್ತದೆ.","w1t":"ಅತಿಭಾರ! ಉಪಕರಣಗಳು ಒಟ್ಟು {I} ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಇದು 16 A ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ತಂತಿಗಳು ಹೆಚ್ಚು ಬಿಸಿಯಾಗುವ ಮೊದಲೇ ಎಂಸಿಬಿ ಬೀಳುತ್ತದೆ (ಅಥವಾ ಫ್ಯೂಸ್ ಕರಗುತ್ತದೆ) ಮತ್ತು ಜೀವಂತ ತಂತಿಯನ್ನು ಕತ್ತರಿಸುತ್ತದೆ.","w2":"ಪ್ರತಿ ಉಪಕರಣ ಸಮಾಂತರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದಕ್ಕೂ ಪೂರ್ಣ 230 V ಸಿಗುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಚಾಲೂ, ಬಂದ್ ಮಾಡಬಹುದು.","w2s":"ಮನೆಗಳಲ್ಲಿ ಉಪಕರಣಗಳನ್ನು ಎಂದಿಗೂ ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸುವುದಿಲ್ಲ: ಪ್ರತಿಯೊಂದಕ್ಕೂ 230 V ನ ಒಂದು ಭಾಗ ಮಾತ್ರ ಸಿಗುತ್ತದೆ, ಒಂದು ಸ್ವಿಚ್ ಎಲ್ಲವನ್ನೂ ಆರಿಸುತ್ತದೆ.","w3":"ಭೂ ಸಂಪರ್ಕ ತಂತಿ: ಇದು ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ, ಗೀಸರ್ ಅಥವಾ ಫ್ರಿಜ್‌ನ ಲೋಹದ ದೇಹವನ್ನು ನೆಲದಲ್ಲಿ ಆಳವಾಗಿ ಹೂತ ಫಲಕಕ್ಕೆ ಜೋಡಿಸುತ್ತದೆ. ಜೀವಂತ ತಂತಿ ದೇಹವನ್ನು ಮುಟ್ಟಿದರೆ ವಿದ್ಯುತ್ ನೆಲಕ್ಕೆ ಹರಿಯುತ್ತದೆ, ಫ್ಯೂಸ್ ಅಥವಾ ಎಂಸಿಬಿ ಬೀಳುತ್ತದೆ, ಯಾರಿಗೂ ಆಘಾತವಾಗುವುದಿಲ್ಲ. ಶಾರ್ಟ್ ಸರ್ಕ್ಯೂಟ್‌ನಲ್ಲಿ (ಜೀವಂತ ಮತ್ತು ತಟಸ್ಥ ತಂತಿ ಮುಟ್ಟುವುದು) R ಬಹುತೇಕ 0, ಆದ್ದರಿಂದ ಅತಿ ದೊಡ್ಡ ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ.","w4":"ಸುರಕ್ಷತೆ: ಮುಖ್ಯ ವಿದ್ಯುತ್ ಪ್ರಾಣ ತೆಗೆಯಬಲ್ಲದು. ವೈರಿಂಗ್, ಫ್ಯೂಸ್ ಮತ್ತು ಎಂಸಿಬಿಗಳನ್ನು ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಅಳವಡಿಸಬೇಕು ಮತ್ತು ದುರಸ್ತಿ ಮಾಡಬೇಕು. ಒದ್ದೆ ಕೈಗಳಿಂದ ಸ್ವಿಚ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಮುಟ್ಟಬೇಡಿ, ಸಾಕೆಟ್‌ಗಳಲ್ಲಿ ಏನನ್ನೂ ತುರುಕಬೇಡಿ.","w5":"ಕೇಳಿ: ಒಂದೇ ಎಕ್ಸ್‌ಟೆನ್ಶನ್ ಬೋರ್ಡ್‌ಗೆ ಹೀಟರ್, ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ ಮತ್ತು ಕೆಟಲ್ ಹಾಕಿದರೆ ಎಂಸಿಬಿ ಏಕೆ ಬೀಳುತ್ತದೆ? (ಅತಿಭಾರ: ವಿದ್ಯುತ್ ಪ್ರವಾಹಗಳು ಕೂಡುತ್ತವೆ.)","q1w":"ಫಲಕದಲ್ಲಿ: {R1} Ω ಮತ್ತು {R2} Ω ಇರುವ ಎರಡು ಉಪಕರಣಗಳು {V} V ನಲ್ಲಿ {M} A ಎಂಸಿಬಿ ಮೂಲಕ ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಒಟ್ಟು ವಿದ್ಯುತ್ ಎಷ್ಟು? ಎಂಸಿಬಿ ಬೀಳುತ್ತದೆಯೇ?","a.trip":"ಸಾಮರ್ಥ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು: ಎಂಸಿಬಿ ಬೀಳುತ್ತದೆ","a.ok":"ಸಾಮರ್ಥ್ಯದೊಳಗೆ: ಎಂಸಿಬಿ ಚಾಲೂ ಇರುತ್ತದೆ","c.meter":"ಮೀಟರ್","c.trip":"ಬಿದ್ದಿದೆ","c.on":"ಚಾಲೂ","c.live":"ಜೀವಂತ","c.neutral":"ತಟಸ್ಥ","c.earth":"ಭೂ ಸಂಪರ್ಕ","c.pit":"ಭೂ ಫಲಕ","c.elec":"ಪರವಾನಗಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ","c.mcb":"ಎಂಸಿಬಿ",
  "fsub":"ಸರಣಿ: ಒಂದೇ ಮಾರ್ಗ, ಒಂದೇ ಪ್ರವಾಹ; ಸಮಾಂತರ: ಒಂದೇ ವಿಭವಾಂತರ, ಪ್ರವಾಹಗಳು ಕೂಡುತ್ತವೆ",
  "idea":"ಸರಣಿ ಜೋಡಣೆಯಲ್ಲಿ ರೋಧಗಳು ಕೂಡುತ್ತವೆ, ಪ್ರತಿ ಭಾಗದಲ್ಲೂ ಒಂದೇ ಪ್ರವಾಹ ಹರಿಯುತ್ತದೆ; ಸಮಾಂತರ ಜೋಡಣೆಯಲ್ಲಿ ಪ್ರತಿ ಕವಲಿಗೂ ಪೂರ್ಣ ವಿಭವಾಂತರ ಸಿಗುತ್ತದೆ, ಕವಲುಗಳ ಪ್ರವಾಹಗಳು ಕೂಡುತ್ತವೆ.",
  "p.V":"ಮೂಲದ ವಿಭವಾಂತರ V","p.R1":"ರೋಧ R₁","p.R2":"ರೋಧ R₂","p.m":"ಜೋಡಣೆ",
  "ex.house":"🏠 ಮನೆಯ ವೈರಿಂಗ್","ex.fairy":"✨ ಸೀರಿಯಲ್ ಲೈಟ್‌ಗಳು","ex.torch":"🔦 ಎರಡು ಕೋಶಗಳ ಟಾರ್ಚ್","ex.socket":"🔌 ಒಂದೇ ಸಾಕೆಟ್‌ನಲ್ಲಿ ಚಾರ್ಜರ್ + ಫ್ಯಾನ್",
  "w.ser":"ಸರಣಿ","w.par":"ಸಮಾಂತರ",
  "v.how":"ಜೋಡಣೆ","v.R":"ಒಟ್ಟು ರೋಧ R","v.I":"ಮೂಲದಿಂದ ಪ್ರವಾಹ","v.P":"ಒಟ್ಟು ಸಾಮರ್ಥ್ಯ",
  "t1s":"ಸರಣಿ: ಒಂದೇ ಮಾರ್ಗವಿದೆ, ಆದ್ದರಿಂದ ಎರಡರ ಮೂಲಕವೂ ಅದೇ {I} ಹರಿಯುತ್ತದೆ. R = R₁ + R₂ = {R} Ω, {V} V ಹಂಚಿಹೋಗುತ್ತದೆ: {V1} V + {V2} V.",
  "t1p":"ಸಮಾಂತರ: ಪ್ರತಿ ಕವಲಿಗೂ ಪೂರ್ಣ {V} V ಸಿಗುತ್ತದೆ. I₁ = {I1}, I₂ = {I2}, ಒಟ್ಟು {I}. R = {R} Ω, ಪ್ರತಿಯೊಂದು ರೋಧಕ್ಕಿಂತ ಕಡಿಮೆ.",
  "t2s":"ಸರಣಿಯಲ್ಲಿ ದೊಡ್ಡ ರೋಧವು ವಿಭವಾಂತರದ ದೊಡ್ಡ ಪಾಲು ಪಡೆಯುತ್ತದೆ: P₁ = {P1}, P₂ = {P2}. ಒಂದು ಬಲ್ಬ್ ಕೆಟ್ಟರೆ ಎರಡೂ ಆರಿಹೋಗುತ್ತವೆ.",
  "t2p":"ಸಮಾಂತರದಲ್ಲಿ ಚಿಕ್ಕ ರೋಧವು ಹೆಚ್ಚು ಪ್ರವಾಹ ಮತ್ತು ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯ ಪಡೆಯುತ್ತದೆ: P₁ = {P1}, P₂ = {P2}. ಒಂದು ಬಲ್ಬ್ ಕೆಟ್ಟರೂ ಇನ್ನೊಂದು ಉರಿಯುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಅಂಥದೇ ಮೂರನೇ ಬಲ್ಬ್ ಸೇರಿಸಿದರೆ, ಸರಣಿಯಲ್ಲಿ ಒಟ್ಟು ಪ್ರವಾಹ ಹೆಚ್ಚುತ್ತದೆಯೇ ಕಡಿಮೆಯಾಗುತ್ತದೆಯೇ? ಸಮಾಂತರದಲ್ಲಿ? (ಸರಣಿಯಲ್ಲಿ ಕಡಿಮೆ, ಸಮಾಂತರದಲ್ಲಿ ಹೆಚ್ಚು.)",
  "t4.house":"ಮನೆಗಳ ವೈರಿಂಗ್ ಸಮಾಂತರವಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಬಲ್ಬ್‌ಗೂ ಪೂರ್ಣ ಮುಖ್ಯ ವಿಭವಾಂತರ ಸಿಗುತ್ತದೆ, ತನ್ನದೇ ಸ್ವಿಚ್ ಇರುತ್ತದೆ. ಮುಖ್ಯ ವೈರಿಂಗ್ ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್‌ನ ಕೆಲಸ ಮಾತ್ರ: ಅದನ್ನು ಎಂದಿಗೂ ಮುಟ್ಟಬೇಡಿ.",
  "t4.fairy":"ಸಾಧಾರಣ ಸೀರಿಯಲ್ ಲೈಟ್‌ಗಳು ಸರಣಿಯಲ್ಲಿರುತ್ತವೆ: ಒಂದು ಬಲ್ಬ್ ಕೆಟ್ಟರೆ ಇರುವ ಒಂದೇ ಮಾರ್ಗ ತುಂಡಾಗಿ, ಇಡೀ ಸಾಲು ಆರಿಹೋಗುತ್ತದೆ.",
  "t4.torch":"1.5 V ನ ಎರಡು ಕೋಶಗಳು ಸರಣಿಯಲ್ಲಿವೆ (ಒಟ್ಟು 3 V); ಎರಡು ಬಲ್ಬ್‌ಗಳು ಸಮಾಂತರವಾಗಿವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದಕ್ಕೂ ಪೂರ್ಣ 3 V ಸಿಗುತ್ತದೆ.",
  "t4.socket":"ಒಂದೇ ಎಕ್ಸ್‌ಟೆನ್ಶನ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಚಾರ್ಜರ್ ಮತ್ತು ಫ್ಯಾನ್ ಸಮಾಂತರವಾಗಿವೆ: ಅವುಗಳ ಪ್ರವಾಹಗಳು ಕೂಡುತ್ತವೆ. ಒಂದೇ ಬೋರ್ಡ್‌ಗೆ ಅನೇಕ ಭಾರೀ ಉಪಕರಣಗಳನ್ನು ಜೋಡಿಸಿ ಅತಿಭಾರ ಮಾಡಬೇಡಿ.",
  "c.ser":"ಸರಣಿ: ಒಂದೇ ಮಾರ್ಗ","c.par":"ಸಮಾಂತರ: ಎರಡು ಮಾರ್ಗ","c.I":"ಪ್ರವಾಹ {I}",
  "q1":"ಫಲಕದಲ್ಲಿ: R₁ = {R1} Ω ಮತ್ತು R₂ = {R2} Ω {how} ಜೋಡಣೆಯಲ್ಲಿ, {V} V ನಲ್ಲಿ. ಒಟ್ಟು ರೋಧ ಮತ್ತು ಪ್ರವಾಹವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{V} V ಬ್ಯಾಟರಿಗೆ R₁ = {R1} Ω ಮತ್ತು R₂ = {R2} Ω ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ. ಪ್ರವಾಹ ಮತ್ತು ಪ್ರತಿಯೊಂದರ ವಿಭವಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"R₁ = {R1} Ω ಮತ್ತು R₂ = {R2} Ω ಗಳನ್ನು {V} V ನಲ್ಲಿ ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ. ಒಟ್ಟು ರೋಧ ಮತ್ತು ಪ್ರತಿ ಕವಲಿನ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಕೋಣೆಯಲ್ಲಿ ತಲಾ {P} W ನ {n} ಬಲ್ಬ್‌ಗಳು 230 V ನಲ್ಲಿ ಸಮಾಂತರವಾಗಿವೆ. ಮುಖ್ಯ ಸರಬರಾಜಿನಿಂದ ಎಷ್ಟು ಪ್ರವಾಹ ಬರುತ್ತದೆ?",
  "s4a":"ಒಟ್ಟು ಸಾಮರ್ಥ್ಯ: {n} × {P} = {PT} W",
  "und.ser":"ಸರಣಿ: R = R₁ + R₂","und.par":"ಸಮಾಂತರ: 1/R = 1/R₁ + 1/R₂","und.w":"{V} V ನಲ್ಲಿ {P} W → R = {R} Ω","und.same":"R₂ = R₁ = {R} Ω","und.cells":"ಎರಡು ಕೋಶಗಳು: {v} V + {v} V = {V} V"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["domestic circuit","domestic wiring","electric fuse","mcb","earth wire","earthing","short circuit","overload","series","parallel","in series","in parallel","combined resistance","equivalent resistance","total resistance","branch"],
    ex:{wiring:["domestic","fuse","mcb","circuit breaker","earth wire","earthing","live wire","neutral wire","short circuit","overload"],house:["house","home","wiring","room","lamps"],fairy:["fairy","string lights","serial light","decoration","diwali","christmas"],torch:["torch","flashlight","two cells","headlamp"],socket:["socket","extension","multi-plug","fan"]},
    param:{V:["voltage"]},sp:[],ser:["series"],par:["parallel"],two:["two ","both","each"],cell:["cell"]},
  es:{law:["circuito doméstico","instalación doméstica","fusible","cortocircuito","sobrecarga","toma de tierra","serie","paralelo","resistencia equivalente","resistencia total"],
    ex:{wiring:["doméstica","fusible","interruptor automático","toma de tierra","cortocircuito","sobrecarga"],house:["casa","instalación","cuarto","habitación"],fairy:["luces de navidad","guirnalda","luces decorativas"],torch:["linterna","dos pilas"],socket:["enchufe","regleta","multicontacto","ventilador"]},
    param:{V:["voltaje"]},sp:["serie","paralelo"],ser:["serie"],par:["paralelo"],two:["dos ","cada"],cell:["pila"]},
  hi:{law:["घरेलू विद्युत परिपथ","फ़्यूज़","एमसीबी","भूसंपर्क","लघुपथन","अतिभारण","श्रेणीक्रम","पार्श्वक्रम","तुल्य प्रतिरोध","कुल प्रतिरोध","समांतर"],
    ex:{wiring:["घरेलू विद्युत","फ़्यूज़","फ्यूज","एमसीबी","भूसंपर्क","लघुपथन","अतिभारण"],house:["घर","वायरिंग","कमरे"],fairy:["झालर","सजावटी","दिवाली","लड़ी","सीरियल लाइट"],torch:["टॉर्च","सेल"],socket:["सॉकेट","एक्सटेंशन","पंखा","प्लग"]},
    param:{V:["विभवांतर"]},sp:["श्रेणीक्रम","पार्श्वक्रम","श्रेणी में","पार्श्व में","समांतर"],ser:["श्रेणी"],par:["पार्श्व","समांतर"],two:["दो ","दोनों","प्रत्येक"],cell:["सेल"]},
  te:{law:["గృహ విద్యుత్ వలయ","ఫ్యూజ్","ఎంసీబీ","భూ తీగ","లఘు వలయ","శ్రేణి","సమాంతర","ఫలిత నిరోధం","మొత్తం నిరోధం"],
    ex:{wiring:["గృహ విద్యుత","ఫ్యూజ్","ఎంసీబీ","భూ తీగ","లఘు వలయ","అధిక భార"],house:["ఇంటి","ఇల్లు","వైరింగ్","గది"],fairy:["సీరియల్ లైట","దీపాల వరుస","అలంకరణ","దీపావళి"],torch:["టార్చి","టార్చ్","ఘటాలు"],socket:["సాకెట్","ఎక్స్‌టెన్షన్","ఫ్యాన్","ప్లగ్"]},
    param:{V:["పొటెన్షియల్"]},sp:["శ్రేణి","సమాంతర"],ser:["శ్రేణి"],par:["సమాంతర"],two:["రెండు","ఒక్కొక్క"],cell:["ఘట"]},
  ta:{law:["வீட்டு மின்சுற்று","உருகி","எம்சிபி","புவித் தொடுப்பு","குறுக்குச் சுற்று","தொடர் இணைப்ப","பக்க இணைப்ப","தொகுபயன் மின்தடை","மொத்த மின்தடை"],
    ex:{wiring:["வீட்டு மின்சுற்று","உருகி","எம்சிபி","புவித் தொடுப்பு","குறுக்குச் சுற்று","அதிக பளு"],house:["வீட்டு","வீடு","வயரிங்","அறை"],fairy:["சீரியல் விளக்கு","அலங்கார விளக்கு","தீபாவளி"],torch:["டார்ச்","மின்கலங்கள்"],socket:["சாக்கெட்","நீட்டிப்பு","மின்விசிறி","பிளக்"]},
    param:{V:["மின்னழுத்த"]},sp:["தொடர் இணைப்ப","பக்க இணைப்ப","தொடராக","பக்கமாக"],ser:["தொடர் இணைப்ப","தொடராக"],par:["பக்க இணைப்ப","பக்கமாக"],two:["இரண்டு","ஒவ்வொன்"],cell:["மின்கல"]},
  kn:{law:["ಗೃಹ ವಿದ್ಯುತ್ ಮಂಡಲ","ಫ್ಯೂಸ್","ಎಂಸಿಬಿ","ಭೂ ಸಂಪರ್ಕ","ಅತಿಭಾರ","ಸರಣಿ","ಸಮಾಂತರ","ಒಟ್ಟು ರೋಧ","ಸಮಾನ ರೋಧ"],
    ex:{wiring:["ಗೃಹ ವಿದ್ಯುತ","ಫ್ಯೂಸ್","ಎಂಸಿಬಿ","ಭೂ ಸಂಪರ್ಕ","ಶಾರ್ಟ್ ಸರ್ಕ್ಯೂಟ್","ಅತಿಭಾರ"],house:["ಮನೆಯ","ಮನೆ","ವೈರಿಂಗ್","ಕೋಣೆ"],fairy:["ಸೀರಿಯಲ್ ಲೈಟ್","ಅಲಂಕಾರ ದೀಪ","ದೀಪಾವಳಿ"],torch:["ಟಾರ್ಚ್","ಕೋಶಗಳು"],socket:["ಸಾಕೆಟ್","ಎಕ್ಸ್‌ಟೆನ್ಶನ್","ಫ್ಯಾನ್","ಪ್ಲಗ್"]},
    param:{V:["ವಿಭವಾಂತರ"]},sp:["ಸರಣಿ","ಸಮಾಂತರ"],ser:["ಸರಣಿ"],par:["ಸಮಾಂತರ"],two:["ಎರಡು","ಪ್ರತಿಯೊಂದ","ತಲಾ"],cell:["ಕೋಶ"]}
}
});
})(window.TB);
