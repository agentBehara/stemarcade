/* ================= ELECTRICITY & MAGNETISM — part 2 ================= */
function galvo(ctx,x,y,defl,label='G'){ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x,y,34,0,7); ctx.fill(); ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.stroke();
  for(let k=-4;k<=4;k++){ const a=-Math.PI/2+k*0.18; ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*26,y+8+Math.sin(a)*26); ctx.lineTo(x+Math.cos(a)*30,y+8+Math.sin(a)*30); ctx.stroke(); }
  const a=-Math.PI/2+U.clamp(defl,-1,1)*0.75; ctx.strokeStyle=Math.abs(defl)<0.02?'#2f8f6b':'#e8573f'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x,y+8); ctx.lineTo(x+Math.cos(a)*28,y+8+Math.sin(a)*28); ctx.stroke(); U.text(ctx,label,x,y+26,{align:'center',size:12}); }
function dotCross(ctx,x,y,out,r=12,col='#ffd166'){ ctx.strokeStyle=col; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke(); if(out){ ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y,r*0.3,0,7); ctx.fill(); } else { ctx.beginPath(); ctx.moveTo(x-r*.6,y-r*.6); ctx.lineTo(x+r*.6,y+r*.6); ctx.moveTo(x+r*.6,y-r*.6); ctx.lineTo(x-r*.6,y+r*.6); ctx.stroke(); } }

const TAU_J=Math.PI*2;
/* Joule's law of heating — Kettle Design */
addGame({
  id:'joule', cat:'elec', icon:'🫖', title:'Kettle Designer', law:"Joule's Law of Heating",
  chapter:'NCERT Class 10 · Electricity',
  mission:'Design the heating coil for a 230 V kettle. It must bring <b>1 litre</b> of water from 20 °C to 100 °C in <b>3 minutes</b> (±10 s). Heating the water needs 336,000 J. Choose the coil resistance — and the house fuse blows above <b>10 A</b>.',
  hint:'Heat from a resistor: H = V²·t / R (or I²·R·t). You need H = 336,000 J in t = 180 s, so power P = H/t. Then R = V² / P.',
  learned:'<b>Joule\'s law:</b> current flowing through a resistance turns electrical energy into heat: H = I²Rt = V²t/R. At a fixed voltage, a <b>smaller</b> resistance draws more current and heats faster — which is why heaters use thick, low-resistance coils (and fuses protect the wiring).',
  formula:'H = I²·R·t = V²·t / R      P = V·I = V² / R',
  controls:[{id:'R',label:'Coil resistance R',min:10,max:100,step:0.5,value:50,unit:' Ω'}],
  buttons:[{id:'go',label:'🔌 Boil'}],
  init(s){ s.data={T:20,t:0,run:false,blown:false}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.attempt(); const I=230/s.p.R; if(I>10){ s.data.blown=true; s.toast('Fuse blown! 💥'); s.say('Current I = V/R = 230 / '+s.p.R+' = <b>'+I.toFixed(1)+' A</b> — more than the 10 A fuse. Use a bigger resistance.'); return; } s.data.run=true; } },
  update(s,dt){ const d=s.data, P=230*230/s.p.R;
    if(d.run){ const k=dt*45; d.t+=k; d.T=Math.min(100,20+P*d.t/4200); if(d.T>=100){ d.run=false; d.t=336000/P;
        if(Math.abs(d.t-180)<=10){ s.toast('Boiled in 3 minutes! ☕',true); s.win(); }
        else { s.toast(d.t<180?'Too fast':'Too slow'); s.say('P = V²/R = 230² / '+s.p.R+' = '+P.toFixed(0)+' W → time = 336,000 / '+P.toFixed(0)+' = <b>'+d.t.toFixed(0)+' s</b>. Target 180 s.'); } } }
    s.readout('<span class="k">Current I = V/R:</span> '+(230/s.p.R).toFixed(2)+' A (fuse 10 A)<br><span class="k">Power P = V²/R:</span> <b>'+P.toFixed(0)+' W</b><br><span class="k">Time to boil = 336,000 / P:</span> '+(336000/P).toFixed(0)+' s<br><span class="k">Water:</span> '+d.T.toFixed(1)+' °C · <span class="k">clock:</span> '+d.t.toFixed(0)+' s'); },
  draw(ctx,s){
    const d=s.data; U.lab(ctx); const kx=380, ky=300;
    ctx.fillStyle='#d0d6de'; U.rr(ctx,kx-120,ky-150,240,230,30); ctx.fill(); ctx.strokeStyle='#8a94a6'; ctx.lineWidth=4; ctx.stroke();
    const wf=(d.T-20)/80; ctx.fillStyle='rgba('+(80+150*wf|0)+',150,'+(230-170*wf|0)+',.7)'; U.rr(ctx,kx-105,ky-110,210,175,20); ctx.fill();
    { const tA=ANIM_NOW(), Tk=d.T+273, w=2.2*Math.sqrt(Tk/293), A=1.5+4*(d.T-20)/80; ctx.fillStyle='rgba(255,255,255,.55)'; for(let i=0;i<24;i++){ const r1=(Math.sin(i*127.1)*43758.5453)%1, r2=(Math.sin(i*311.7)*24634.6345)%1, x=kx-90+Math.abs(r1)*180+A*Math.sin(tA*w*(1+0.3*Math.abs(r2))+i), y=ky-95+Math.abs(r2)*120+A*Math.cos(tA*w*(1.2+0.3*Math.abs(r1))+i*2); ctx.beginPath(); ctx.arc(x,y,3,0,7); ctx.fill(); } } /* water molecules: jiggle grows with temperature */
    ctx.strokeStyle='#d0d6de'; ctx.lineWidth=14; ctx.beginPath(); ctx.arc(kx+140,ky-40,50,-1.3,1.3); ctx.stroke();
    const glow=d.run?Math.min(1,(230*230/s.p.R)/2500):0; ctx.strokeStyle=d.run?'rgb(255,'+(140-90*glow|0)+',40)':'#8a6a4a'; ctx.lineWidth=5; ctx.beginPath(); for(let i=0;i<=40;i++){ const x=kx-90+i*4.5, y=ky+40+Math.sin(i*0.9)*10; i?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke();
    if(d.run){ const tA=ANIM_NOW(), sw=Math.min(18,2*230/s.p.R)*Math.sin(tA*TAU_J/1.5); ctx.fillStyle='#3a8bd8'; for(let k=0;k<10;k++){ const x=kx-72+k*16+sw, i=(x-(kx-90))/4.5; ctx.beginPath(); ctx.arc(x,ky+40+Math.sin(i*0.9)*10,3,0,7); ctx.fill(); } } /* AC mains: electrons swing back and forth (slowed down), further for a bigger current */
    if(d.T>85){ for(let i=0;i<10;i++){ ctx.fillStyle='rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(kx-90+((i*37+s.t*80)%180),ky+30-((s.t*90+i*20)%140),4,0,7); ctx.fill(); } }
    if(d.T>=99){ ctx.strokeStyle='rgba(255,255,255,.8)'; ctx.lineWidth=5; for(let i=0;i<3;i++){ ctx.beginPath(); for(let y=0;y<70;y+=5) ctx.lineTo(kx-30+i*30+Math.sin((y+s.t*90)*0.1)*8,ky-160-y); ctx.stroke(); } }
    if(d.blown){ ctx.fillStyle='#2b2340'; ctx.fillRect(0,0,W,H); U.text(ctx,'⚡ FUSE BLOWN — power cut',W/2,H/2,{align:'center',size:28,color:'#ffd166',font:'Baloo 2'}); return; }
    thermo(ctx,680,ky+60,240,(d.T-15)/90,'#e8573f',d.T.toFixed(0)+' °C');
    U.text(ctx,'⏱ '+d.t.toFixed(0)+' s',830,120,{align:'center',size:30,font:'Baloo 2'}); U.text(ctx,'target 180 s',830,150,{align:'center',size:13});
    U.text(ctx,'230 V · R = '+s.p.R+' Ω',kx,ky+120,{align:'center',size:16});
  }
});

/* Fleming's left- and right-hand rules — Motor & Dynamo */
addGame({
  id:'fleming', cat:'elec', icon:'🖐️', title:'Motor & Dynamo', law:"Fleming's Left- and Right-Hand Rules",
  chapter:'NCERT Class 10 · Magnetic Effects of Electric Current',
  mission:'<b>Stage 1 — Motor:</b> the wire between the magnets must be pushed <b>UP</b> to lift the toy crane. Choose the magnet direction and the current direction, then test. <b>Stage 2 — Dynamo:</b> the wire is then pushed UP by hand — predict which way the induced current flows.',
  hint:'<b>Left hand (motors):</b> First finger = Field (N→S), seCond finger = Current, thuMb = Motion/force. <b>Right hand (generators):</b> same fingers, but thumb = motion you give it and second finger = the current produced. ⊙ means toward you, ⊗ means into the screen.',
  learned:'A current in a magnetic field feels a force — <b>Fleming\'s left-hand rule</b> gives its direction (electric motors). Moving a wire through a field induces a current — <b>Fleming\'s right-hand rule</b> gives its direction (generators/dynamos). Field, current and motion are always at right angles.',
  formula:'F = B·I·L (left hand: motor)      ε = B·L·v (right hand: dynamo)',
  controls:[{id:'B',label:'Magnetic field (N → S)',options:['→ to the right','← to the left'],value:1},{id:'I',label:'Current in the wire',options:['⊙ toward you','⊗ into the screen'],value:1}],
  buttons:[{id:'go',label:'⚡ Test'}],
  // screen axes: x right, y up, z toward viewer
  init(s){ s.data={stage:1,anim:0,dir:0}; s.say(this.hint); },
  action(s,id){ let d=s.data; if(id!=='go'||s.done||d.anim>0) return; s.attempt(); const Bx=s.p.B===0?1:-1, Iz=s.p.I===0?1:-1;
    if(d.stage===1){ const Fy=Iz*Bx; d.dir=Fy; d.anim=1; // F = I×B : z × x = y
      if(Fy>0){ s.toast('Crane lifts! Stage 2 →',null); Music.sfx('good'); setTimeout(()=>{ if(s.data===d){ d.stage=2; d.anim=0; s.say('<b>Stage 2 — Dynamo:</b> no battery now. You push the wire <b>UP</b> through the field. Use the <b>right-hand</b> rule: which way does the induced current flow? Set the current control to your prediction and test.'); } },1300); }
      else { s.toast('Pushed DOWN — wrong way!'); s.say('Left hand: point your First finger along the field, seCond finger along the current — your thuMb shows the force. It pointed down. Flip the current OR the field.'); setTimeout(()=>{ if(s.data===d) d.anim=0; },1200); } }
    else { const want=-Bx; // induced current = v × B with v = +y : y × x = −z
      d.anim=1; d.dir=1;
      if(Iz===want){ s.toast('Correct! The bulb lights 💡',true); s.win(); }
      else { s.toast('Wrong direction'); s.say('Right hand: thuMb along the motion (up), First finger along the field — the seCond finger shows the induced current. Notice: the answer is the opposite of the motor case!'); setTimeout(()=>{ if(s.data===d) d.anim=0; },1200); } } },
  update(s,dt){ const d=s.data; if(d.anim>0) d.anim=Math.min(3,d.anim+dt);
    s.readout('<span class="k">Stage:</span> <b>'+(d.stage===1?'1 · Motor (left hand)':'2 · Dynamo (right hand)')+'</b><br><span class="k">Field:</span> '+(s.p.B===0?'→ right':'← left')+' · <span class="k">current:</span> '+(s.p.I===0?'⊙ out':'⊗ in')); },
  draw(ctx,s){
    const d=s.data, cx=480, cy=270; ctx.fillStyle='#141a33'; ctx.fillRect(0,0,W,H);
    const right=s.p.B===0; [[cx-260,right?'N':'S'],[cx+150,right?'S':'N']].forEach(([x,p])=>{ ctx.fillStyle=p==='N'?'#e8573f':'#3a6fd8'; U.rr(ctx,x,cy-110,110,220,14); ctx.fill(); U.text(ctx,p,x+55,cy+14,{align:'center',size:44,color:'#fff',font:'Baloo 2'}); });
    for(let k=-3;k<=3;k++){ const y=cy+k*30; U.arrow(ctx,right?cx-140:cx+140,y,right?cx+140:cx-140,y,'rgba(150,180,255,.45)',2); }
    { const tA=ANIM_NOW(), sg=right?1:-1; ctx.fillStyle='rgba(190,210,255,.85)'; for(let k=-3;k<=3;k++){ const y=cy+k*30; for(let j=0;j<3;j++){ const u=(tA*0.22+j/3+(k+3)*0.09)%1, x=cx-sg*140+sg*270*u; if(Math.abs(x-cx)<34&&Math.abs(k)<=1) continue; ctx.beginPath(); ctx.moveTo(x+sg*6,y); ctx.lineTo(x-sg*4,y-5); ctx.lineTo(x-sg*4,y+5); ctx.closePath(); ctx.fill(); } } } /* field runs N → S */
    const off=d.anim>0?d.dir*Math.min(1,d.anim*1.5)*(d.stage===1?110:0):0, wy=d.stage===2&&d.anim>0?cy-Math.min(1,d.anim)*80:cy-off;
    ctx.fillStyle='#d4a017'; ctx.beginPath(); ctx.arc(cx,wy,24,0,7); ctx.fill(); dotCross(ctx,cx,wy,s.p.I===0,16,'#2b2340');
    if(d.stage===1 && d.anim>0) U.arrow(ctx,cx+60,cy,cx+60,cy-d.dir*90,d.dir>0?'#22f5c1':'#ff4f6d',5,'F');
    if(d.stage===2){ U.arrow(ctx,cx-60,cy+60,cx-60,cy-30,'#22f5c1',5,'push'); ctx.fillStyle=s.done?'#ffe066':'#444'; ctx.beginPath(); ctx.arc(820,90,24,0,7); ctx.fill(); U.text(ctx,'💡',808,98,{size:20}); }
    if(d.stage===1){ ctx.strokeStyle='#888'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx,wy-24); ctx.lineTo(cx,40); ctx.stroke(); ctx.fillStyle='#ffd166'; ctx.fillRect(cx-20,20,40,24); U.text(ctx,'crane',cx+30,36,{size:12,color:'#ccd'}); }
    U.text(ctx,d.stage===1?'🫲 LEFT hand · motor':'🫱 RIGHT hand · dynamo',cx,490,{align:'center',size:20,color:'#fff',font:'Baloo 2'});
    U.text(ctx,'⊙ = toward you   ⊗ = into the screen',120,40,{size:13,color:'#ccd'});
  }
});

/* Gauss's law — Mystery Box */
addGame({
  id:'gauss', cat:'elec', icon:'🎁', title:'Mystery Charge Box', law:"Gauss's Law",
  chapter:'NCERT Class 12 · Electric Charges and Fields',
  mission:'A sealed box hides some charged beads. You can\'t open it, but a <b>flux meter</b> on an imaginary surface around it measures the total electric flux Φ. Work out the <b>total charge</b> inside (in μC). Try resizing the surface — does the flux change?',
  hint:'Gauss\'s law: Φ = Q<sub>inside</sub> / ε₀, so Q = ε₀·Φ with ε₀ = 8.85 × 10⁻¹² C²/N·m². Multiply the flux reading by ε₀, then convert coulombs to microcoulombs (× 10⁶).',
  learned:'<b>Gauss\'s law:</b> the total electric flux out of any closed surface equals the charge enclosed divided by ε₀. The size and shape of the surface don\'t matter — only the charge inside. It\'s a powerful shortcut for finding fields of spheres, wires and sheets.',
  formula:'Φ = ∮ E · dA = Q<sub>enclosed</sub> / ε₀',
  controls:[{id:'Q',label:'Your answer: total charge',min:-15,max:15,step:1,value:0,unit:' μC'},{id:'R',label:'Gaussian surface size',min:1,max:5,step:0.1,value:3,unit:' (any)'}],
  buttons:[{id:'go',label:'📦 Submit answer'}],
  init(s){ let c; do{ c=[0,0,0].map(()=>Math.floor(Math.random()*11)-5); }while(c.reduce((a,b)=>a+b)===0 || c.some(x=>x===0)); s.data={c,Q:c.reduce((a,b)=>a+b),open:0}; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const d=s.data;
      if(s.p.Q===d.Q){ d.open=1; s.toast('Box opened — correct! 🎉',true); s.win(); }
      else { s.toast('Not quite'); s.say('Q = ε₀·Φ = 8.85×10⁻¹² × '+(d.Q/8.854e-12*1e-6).toExponential(3)+' C. Work it out and remember 1 μC = 10⁻⁶ C. Watch the sign: flux pointing <b>in</b> means negative charge.'); } } },
  update(s){ const d=s.data, phi=d.Q*1e-6/8.854e-12; s.readout('<span class="k">Flux meter Φ:</span> <b>'+phi.toExponential(3)+' N·m²/C</b><br><span class="k">Surface size:</span> '+s.p.R.toFixed(1)+' → flux unchanged!<br><span class="k">ε₀:</span> 8.85 × 10⁻¹² C²/N·m²'); },
  draw(ctx,s){
    const d=s.data, cx=420, cy=260; ctx.fillStyle='#0d1230'; ctx.fillRect(0,0,W,H);
    const n=Math.abs(d.Q)*4, out=d.Q>0; for(let k=0;k<n;k++){ const a=k/n*2*Math.PI+0.1; const r1=60, r2=240; const x1=cx+Math.cos(a)*r1, y1=cy+Math.sin(a)*r1, x2=cx+Math.cos(a)*r2, y2=cy+Math.sin(a)*r2; out?U.arrow(ctx,x1,y1,x2,y2,'rgba(255,209,102,.6)',2):U.arrow(ctx,x2,y2,x1,y1,'rgba(127,224,255,.6)',2); }
    { const tA=ANIM_NOW(); ctx.fillStyle=out?'rgba(255,209,102,.9)':'rgba(127,224,255,.9)'; for(let k=0;k<n;k++){ const a=k/n*2*Math.PI+0.1; for(let j=0;j<2;j++){ let u=(tA*0.15+j/2+k*0.137)%1; if(!out) u=1-u; const r=60+u*170; ctx.beginPath(); ctx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,3,0,7); ctx.fill(); } } } /* flux flows out through every surface for + charge, in for − */
    const R=40+s.p.R*40; ctx.strokeStyle='#22f5c1'; ctx.setLineDash([8,6]); ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle='rgba(34,245,193,.06)'; ctx.fill();
    ctx.fillStyle='#8b5a2b'; U.rr(ctx,cx-50,cy-40,100,80,10); ctx.fill(); ctx.strokeStyle='#5c3a1b'; ctx.lineWidth=3; ctx.stroke();
    if(d.open||s.done) d.c.forEach((q,i)=>{ const x=cx-30+i*30; ctx.fillStyle=q>0?'#e8573f':'#3a6fd8'; ctx.beginPath(); ctx.arc(x,cy,12,0,7); ctx.fill(); U.text(ctx,(q>0?'+':'')+q,x,cy+5,{align:'center',size:11,color:'#fff'}); });
    else U.text(ctx,'?',cx,cy+14,{align:'center',size:40,color:'#ffd166',font:'Baloo 2'});
    ctx.fillStyle='#1f2a55'; U.rr(ctx,700,180,220,110,14); ctx.fill(); U.text(ctx,'FLUX METER',810,208,{align:'center',size:13,color:'#9fb3ff'}); U.text(ctx,(d.Q*1e-6/8.854e-12).toExponential(2),810,250,{align:'center',size:26,color:'#22f5c1',font:'Baloo 2'}); U.text(ctx,'N·m²/C',810,276,{align:'center',size:12,color:'#9fb3ff'});
    U.text(ctx,'Gaussian surface',cx+R*0.7+6,cy-R*0.7,{size:13,color:'#22f5c1'});
  }
});

/* Wheatstone bridge — Bridge Balance */
addGame({
  id:'wheatstone', cat:'elec', icon:'💎', title:'Bridge Detective', law:'Wheatstone Bridge',
  chapter:'NCERT Class 12 · Current Electricity',
  mission:'Measure the unknown resistor X with a Wheatstone bridge. The ratio arms are P = <b>100 Ω</b> and Q = <b>200 Ω</b>. Turn the variable resistor R until the galvanometer reads zero, then enter X (±1 Ω).',
  hint:'At balance no current flows through the galvanometer, which happens when P/Q = R/X. So X = R·Q/P = 2R. The needle swings the other way when you pass the balance point.',
  learned:'A <b>Wheatstone bridge</b> is balanced when P/Q = R/S — then the middle points are at the same potential and no current flows through the galvanometer. Because it only looks for <b>zero</b>, it measures resistance very precisely (strain gauges and thermometers use it).',
  formula:'P / Q = R / X   →   X = R · Q / P',
  controls:[{id:'R',label:'Variable resistor R',min:0,max:100,step:0.5,value:20,unit:' Ω'},{id:'X',label:'Your answer X',min:10,max:200,step:1,value:50,unit:' Ω'}],
  buttons:[{id:'go',label:'🔍 Submit X'}],
  init(s){ s.data={X:30+Math.floor(Math.random()*111)}; },
  defl(s){ const X=s.data.X, R=s.p.R, va=100/(300), vb=R/(R+X); return (vb-va)*6; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const X=s.data.X;
      if(Math.abs(s.p.X-X)<=1){ s.toast('Resistance identified! 🔎',true); s.win(); }
      else { s.toast('Wrong value'); s.say('First find R where the needle sits at zero (now '+(Math.abs(this.defl(s))<0.02?'balanced ✔':'not balanced')+'). Then X = R × Q/P = R × 2.'); } } },
  update(s){ const f=this.defl(s); s.readout('<span class="k">P/Q:</span> 100/200 = 0.500<br><span class="k">R:</span> '+s.p.R.toFixed(1)+' Ω<br><span class="k">Galvanometer:</span> <b>'+(Math.abs(f)<0.02?'0 — BALANCED ✔':(f>0?'→ right':'← left'))+'</b>'); },
  draw(ctx,s){
    U.board(ctx); const A=[480,80], B=[220,260], C=[480,440], D=[740,260];
    wire(ctx,[A,B,C,D,A],'#d7c49e',4); wire(ctx,[B,D],'#d7c49e',3);
    const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
    [[A,B,'P = 100 Ω'],[A,D,'Q = 200 Ω'],[B,C,'R = '+s.p.R.toFixed(1)+' Ω'],[D,C,'X = ?']].forEach(([p,q,l])=>{ const m=mid(p,q); ctx.fillStyle='#1f3b34'; ctx.fillRect(m[0]-34,m[1]-14,68,28); ctx.strokeStyle='#e8b07a'; ctx.lineWidth=3; ctx.strokeRect(m[0]-30,m[1]-10,60,20); U.text(ctx,l,m[0]+(m[0]<480?-44:44),m[1]+5,{align:m[0]<480?'right':'left',size:15,color:'#fff'}); });
    galvo(ctx,480,250,this.defl(s));
    ctx.fillStyle='#ffd166'; [A,B,C,D].forEach(p=>{ ctx.beginPath(); ctx.arc(p[0],p[1],6,0,7); ctx.fill(); });
    battery(ctx,480,490,''); wire(ctx,[A,[480,40],[900,40],[900,490],[510,490]],'#d7c49e',3); wire(ctx,[C,[480,476]],'#d7c49e',3);
    U.text(ctx,'balanced when P/Q = R/X',120,480,{size:15,color:'#cfe'});
  }
});

/* Potentiometer — Cell Tester */
addGame({
  id:'potentiometer', cat:'elec', icon:'📏', title:'Cell Tester', law:'Potentiometer Principle',
  chapter:'NCERT Class 12 · Current Electricity',
  mission:'Find the EMF of the mystery cell with a 100 cm potentiometer wire. A standard cell of <b>1.018 V</b> balances at <b>50.9 cm</b>. Slide the jockey along the wire until the galvanometer reads zero for the mystery cell, then enter its EMF (±0.01 V).',
  hint:'With a steady current, the voltage along a uniform wire is proportional to length: E₁/E₂ = l₁/l₂. So E = 1.018 × (your balance length ÷ 50.9).',
  learned:'A <b>potentiometer</b> compares voltages by balancing them against the steady potential drop along a uniform wire (V ∝ l). At the balance point <b>no current</b> is drawn from the cell, so it measures the true EMF — something an ordinary voltmeter can\'t do.',
  formula:'V = k·l     E₁ / E₂ = l₁ / l₂',
  controls:[{id:'l',label:'Jockey position l',min:0,max:100,step:0.1,value:30,unit:' cm'},{id:'E',label:'Your answer E',min:0.5,max:2,step:0.01,value:1,unit:' V'}],
  buttons:[{id:'go',label:'🔋 Submit EMF'}],
  init(s){ s.data={E:(110+Math.floor(Math.random()*81))/100}; },
  defl(s){ return (s.data.E-0.02*s.p.l)*2.5; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const E=s.data.E;
      if(Math.abs(s.p.E-E)<=0.01){ s.toast('EMF measured! 🔋',true); s.win(); }
      else { s.toast('Not the right EMF'); s.say('Find the balance length first (needle at zero). Then E = 1.018 × l / 50.9. '+(Math.abs(this.defl(s))<0.02?'You are balanced at '+s.p.l.toFixed(1)+' cm — now compute!':'')); } } },
  update(s){ const f=this.defl(s); s.readout('<span class="k">Potential gradient:</span> 1.018 V / 50.9 cm = 0.0200 V/cm<br><span class="k">Jockey at:</span> '+s.p.l.toFixed(1)+' cm<br><span class="k">Galvanometer:</span> <b>'+(Math.abs(f)<0.02?'0 — BALANCED ✔':(f>0?'→':'←'))+'</b>'); },
  draw(ctx,s){
    U.board(ctx); const x0=120, x1=840, wy=300, X=l=>x0+(x1-x0)*l/100;
    ctx.fillStyle='#c79a52'; ctx.fillRect(x0-20,wy+10,x1-x0+40,40); for(let l=0;l<=100;l+=10){ ctx.fillStyle='#3b2a12'; ctx.fillRect(X(l)-1,wy+10,2,14); U.text(ctx,l,X(l),wy+42,{align:'center',size:12}); }
    ctx.strokeStyle='#e8e0c8'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x0,wy); ctx.lineTo(x1,wy); ctx.stroke();
    battery(ctx,480,90,'driver 2 V'); wire(ctx,[[x0,wy],[x0,90],[450,90]],'#d7c49e',3); wire(ctx,[[510,90],[x1,90],[x1,wy]],'#d7c49e',3);
    ctx.fillStyle='#f2b632'; ctx.fillRect(170,420,46,26); U.text(ctx,'E = ?',193,470,{align:'center',size:14,color:'#fff'});
    wire(ctx,[[x0,wy],[x0,433],[170,433]],'#d7c49e',3); wire(ctx,[[216,433],[380,433]],'#d7c49e',3); galvo(ctx,420,425,this.defl(s)); wire(ctx,[[454,433],[X(s.p.l),433],[X(s.p.l),wy+4]],'#d7c49e',3);
    ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(X(s.p.l),wy+2); ctx.lineTo(X(s.p.l)-10,wy-22); ctx.lineTo(X(s.p.l)+10,wy-22); ctx.fill(); U.text(ctx,'jockey',X(s.p.l),wy-28,{align:'center',size:12,color:'#fff'});
    ctx.fillStyle='rgba(34,245,193,.8)'; ctx.fillRect(X(50.9)-1,wy-14,2,14); U.text(ctx,'standard cell 1.018 V balances here',X(50.9),wy-60,{align:'center',size:12,color:'#22f5c1'});
  }
});

/* Biot–Savart law — Coil Designer */
addGame({
  id:'biot', cat:'elec', icon:'🌀', title:'Compass Coil', law:'Biot–Savart Law',
  chapter:'NCERT Class 12 · Moving Charges and Magnetism',
  mission:'A science museum needs a coil (radius <b>10 cm</b>) that makes exactly <b>1.00 mT</b> (±0.03) at its centre, to swing a compass needle for a display. Choose the number of turns and the current.',
  hint:'From the Biot–Savart law, the field at the centre of a circular coil is B = μ₀·N·I / 2R, with μ₀ = 4π × 10⁻⁷ T·m/A and R = 0.10 m. Many (N, I) pairs work — what matters is N × I.',
  learned:'The <b>Biot–Savart law</b> says every little piece of current-carrying wire makes a magnetic field proportional to the current and falling off with distance squared. Adding up all the pieces of a loop gives B = μ₀NI/2R at the centre — more turns or more current means a stronger field.',
  formula:'dB = (μ₀/4π) · I·dl·sin θ / r²      B<sub>centre</sub> = μ₀·N·I / 2R',
  controls:[{id:'N',label:'Number of turns N',min:10,max:200,step:1,value:40,unit:''},{id:'I',label:'Current I',min:0.5,max:5,step:0.1,value:1,unit:' A'}],
  buttons:[{id:'go',label:'⚡ Power the coil'}],
  B(s){ return 4*Math.PI*1e-7*s.p.N*s.p.I/(2*0.1)*1000; },
  init(s){ s.data={on:0}; },
  change(s){ s.data.on=0; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.on=1; const B=this.B(s);
      if(Math.abs(B-1)<=0.03){ s.toast('Exactly 1 mT! 🧭',true); s.win(); }
      else { s.toast(B<1?'Field too weak':'Field too strong'); s.say('B = μ₀NI/2R = 4π×10⁻⁷ × '+s.p.N+' × '+s.p.I+' / 0.2 = <b>'+B.toFixed(3)+' mT</b>. You need N × I ≈ '+(1e-3*0.2/(4*Math.PI*1e-7)).toFixed(0)+' A·turns.'); } } },
  update(s){ const B=this.B(s); s.readout('<span class="k">N × I:</span> '+(s.p.N*s.p.I).toFixed(0)+' A·turns<br><span class="k">B at centre:</span> <b>'+B.toFixed(3)+' mT</b> (target 1.000)'); },
  draw(ctx,s){
    const cx=420, cy=260, B=s.data.on?this.B(s):0; ctx.fillStyle='#10162e'; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#d98c3a'; for(let k=0;k<Math.min(14,2+s.p.N/15);k++){ ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(cx+k*2-12,cy,60,170,0,0,7); ctx.stroke(); }
    if(B>0){ for(let k=-3;k<=3;k++){ const h=30+Math.abs(k)*40, a=Math.min(1,B); ctx.strokeStyle='rgba(61,245,255,'+(0.25+0.4*a)+')'; ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(cx,cy+(k===0?0:0),180+Math.abs(k)*60,h,0,0,7); ctx.stroke(); } U.arrow(ctx,cx-120,cy,cx+140,cy,'#3df5ff',4,'B'); { const tA=ANIM_NOW(); ctx.fillStyle='rgba(61,245,255,.9)'; [[-60,70],[0,110],[60,70]].forEach(([dy,hw],j)=>{ for(let k=0;k<4;k++){ const u=(tA*0.25+k/4+j*0.13)%1, x=cx-hw+u*2*hw; ctx.beginPath(); ctx.arc(x,cy+dy,3.2,0,7); ctx.fill(); } }); } } /* inside the coil B runs along the axis */
    const ang=Math.atan2(B,0.05)-Math.PI/2+Math.PI/2; ctx.save(); ctx.translate(780,cy); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(0,0,70,0,7); ctx.fill(); ctx.rotate(Math.atan(B/0.05)+0.035*Math.sin(ANIM_NOW()*1.7)); /* north tip swings toward +B (to the right), with a gentle free-needle wobble */ ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(0,-56); ctx.lineTo(8,0); ctx.lineTo(-8,0); ctx.fill(); ctx.fillStyle='#3a6fd8'; ctx.beginPath(); ctx.moveTo(0,56); ctx.lineTo(8,0); ctx.lineTo(-8,0); ctx.fill(); ctx.restore();
    U.text(ctx,'museum compass',780,cy+100,{align:'center',size:13,color:'#ccd'}); U.text(ctx,'R = 10 cm · N = '+s.p.N,cx,cy+200,{align:'center',size:14,color:'#ffd166'}); U.text(ctx,B.toFixed(3)+' mT',cx,60,{align:'center',size:26,color:'#3df5ff',font:'Baloo 2'});
  }
});

/* Ampere's circuital law — Maglev Solenoid */
addGame({
  id:'ampere', cat:'elec', icon:'🚄', title:'Maglev Lift', law:"Ampère's Circuital Law",
  chapter:'NCERT Class 12 · Moving Charges and Magnetism',
  mission:'The maglev test sled floats when the field inside the solenoid is <b>0.050 T</b> (±0.002). Pick the winding density (turns per metre) and the current. The wire overheats above <b>5 A</b>!',
  hint:'Draw a rectangular Ampèrian loop half inside the solenoid. Ampère\'s law ∮B·dl = μ₀I<sub>enclosed</sub> gives B·L = μ₀·(nL)·I, so B = μ₀·n·I. Find n·I = B/μ₀ ≈ 39,800 A/m, then pick n so I stays below 5 A.',
  learned:'<b>Ampère\'s circuital law:</b> the line integral of B around any closed loop equals μ₀ times the current passing through the loop. For a long solenoid it gives a strong, <b>uniform</b> field inside, B = μ₀nI, and almost zero outside — the basis of electromagnets, MRI machines and maglev trains.',
  formula:'∮ B · dl = μ₀ · I<sub>enclosed</sub>      B<sub>solenoid</sub> = μ₀ · n · I',
  controls:[{id:'n',label:'Winding density n',options:['1,000 turns/m','5,000 turns/m','10,000 turns/m','20,000 turns/m'],value:1},{id:'I',label:'Current I',min:0,max:10,step:0.05,value:2,unit:' A'}],
  buttons:[{id:'go',label:'🧲 Energise'}],
  NV:[1000,5000,10000,20000],
  B(s){ return 4*Math.PI*1e-7*this.NV[s.p.n]*s.p.I; },
  init(s){ s.data={on:0,h:0}; },
  change(s){ s.data.on=0; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const B=this.B(s); s.data.on=1;
      if(s.p.I>5){ s.toast('Wire overheating! 🔥'); s.say('Current '+s.p.I+' A is above the 5 A limit. Use a denser winding (larger n) so you need less current.'); }
      else if(Math.abs(B-0.05)<=0.002){ s.toast('The sled floats! 🚄',true); s.win(); }
      else { s.toast(B<0.05?'Too weak — sled stays down':'Too strong — sled slams the roof'); s.say('B = μ₀nI = 4π×10⁻⁷ × '+this.NV[s.p.n].toLocaleString()+' × '+s.p.I+' = <b>'+B.toFixed(4)+' T</b>. Target 0.050 T.'); } } },
  update(s,dt){ const d=s.data, B=d.on?this.B(s):0, tgt=U.clamp(B/0.05,0,1.6); d.h+=(tgt-d.h)*Math.min(1,dt*3);
    s.readout('<span class="k">n·I:</span> '+(this.NV[s.p.n]*s.p.I).toFixed(0)+' A/m<br><span class="k">B = μ₀nI:</span> <b>'+this.B(s).toFixed(4)+' T</b> (target 0.050)<br><span class="k">Current:</span> '+s.p.I+' A '+(s.p.I>5?'⚠ over 5 A':'')); },
  draw(ctx,s){
    const d=s.data; ctx.fillStyle='#0f1430'; ctx.fillRect(0,0,W,H); const y0=200, y1=380, x0=120, x1=840;
    const nC=[8,14,22,32][s.p.n]; for(let k=0;k<nC;k++){ const x=x0+(x1-x0)*(k+0.5)/nC; dotCross(ctx,x,y0,true,8,'#d98c3a'); dotCross(ctx,x,y1,false,8,'#d98c3a'); }
    if(d.on){ for(let k=0;k<4;k++){ const y=y0+30+k*40; U.arrow(ctx,x0+20,y,x1-20,y,'rgba(61,245,255,'+(0.3+0.5*Math.min(1,this.B(s)/0.05))+')',2); }
      const tA=ANIM_NOW(); ctx.fillStyle='rgba(61,245,255,.85)'; for(let k=0;k<4;k++){ const y=y0+30+k*40; for(let j=0;j<5;j++){ const u=(tA*0.08+j/5+k*0.11)%1; ctx.beginPath(); ctx.arc(x0+20+u*(x1-x0-60),y,3,0,7); ctx.fill(); } } }
    ctx.strokeStyle='#ffd166'; ctx.setLineDash([6,5]); ctx.lineDashOffset=(ANIM_NOW()*14)%11; ctx.lineWidth=2; ctx.strokeRect(300,y0-90,240,150); ctx.setLineDash([]); ctx.lineDashOffset=0; /* dashes march anticlockwise round the loop */ U.text(ctx,'Ampèrian loop',420,y0-98,{align:'center',size:13,color:'#ffd166'});
    const sy=y1-30-d.h*80; ctx.fillStyle='#e8eef5'; U.rr(ctx,560,sy-30,220,36,10); ctx.fill(); ctx.fillStyle='#3a6fd8'; ctx.fillRect(560,sy-6,220,6); U.text(ctx,'sled',670,sy-8,{align:'center',size:14});
    U.text(ctx,this.B(s).toFixed(4)+' T',480,470,{align:'center',size:24,color:'#3df5ff',font:'Baloo 2'});
  }
});
