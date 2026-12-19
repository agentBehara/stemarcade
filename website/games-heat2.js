/* ================= FLUIDS & HEAT — part 2 ================= */
function bbColor(T){ // rough black-body colour for 600..6000 K
  const t=U.clamp((T-700)/1300,0,1), r=255, g=Math.round(40+215*Math.pow(t,0.8)), b=Math.round(Math.max(0,(T-1300)/2500)*255);
  return 'rgb('+r+','+g+','+Math.min(255,b)+')'; }
function thermo(ctx,x,y,h,frac,col='#e8573f',label){ ctx.fillStyle='#fff'; U.rr(ctx,x-9,y-h,18,h,9); ctx.fill(); ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y+6,14,0,7); ctx.fill(); ctx.stroke(); const fh=U.clamp(frac,0,1)*(h-14); ctx.fillRect(x-4,y-fh-4,8,fh+8); if(label) U.text(ctx,label,x,y-h-8,{align:'center',size:14,bg:'rgba(255,255,255,.85)'}); }

/* Laws of flotation — Barge Captain */
addGame({
  id:'flotation', cat:'fluid', icon:'🚢', title:'Barge Captain', law:'Laws of Flotation',
  chapter:'NCERT Class 9 · Gravitation (Floatation) · Class 11 · Mechanical Properties of Fluids',
  mission:'This barge (20 m × 8 m, empty mass <b>160 t</b>) is loaded at a <b>sea port</b>, then sails up the river to a <b>fresh-water</b> city. Load as much cargo as you can — but in fresh water the waterline must not go above the red safety mark <b>3 m</b> up the hull. Win: within 15 t of the maximum.',
  hint:'A floating ship sinks until it pushes aside its <b>own weight</b> of water. Depth = total mass ÷ (water density × 20 × 8). Sea water is 1.025 t/m³, fresh water only 1.000 t/m³ — so where does the barge sit deeper?',
  learned:'<b>Law of flotation:</b> a floating body displaces a weight of liquid equal to its own weight. It floats if its average density is less than the liquid\'s. Ships sit <b>deeper in fresh water</b> than in sea water — which is why real ships carry Plimsoll lines for different waters.',
  formula:'Weight of ship = Weight of liquid displaced   →   m = ρ<sub>liquid</sub> · A · depth',
  controls:[{id:'M',label:'Cargo loaded',min:0,max:500,step:5,value:200,unit:' t'}],
  buttons:[{id:'go',label:'⛵ Sail upriver'}],
  depth(M,rho){ return (160+M)/(rho*160); },
  init(s){ s.data={x:0,run:false,cur:1.025}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, M=s.p.M;
    if(d.run){ d.x+=dt*0.35; d.cur=d.x<0.45?1.025:d.x<0.65?1.025-(d.x-0.45)/0.2*0.025:1.0;
      if(this.depth(M,1.025)>4){ d.run=false; s.toast('It sank! 🫧'); s.say('Total mass '+(160+M)+' t is more than the water the whole hull can push aside (4 m deep → 656 t of sea water).'); }
      else if(d.x>=1){ d.run=false; const df=this.depth(M,1.0);
        if(df>3.0001){ s.toast('Waterline above the mark! ⚠️'); s.say('In fresh water: depth = '+(160+M)+' ÷ (1.000 × 160) = <b>'+df.toFixed(2)+' m</b>. It was fine in the sea ('+this.depth(M,1.025).toFixed(2)+' m) — fresh water is less dense, so the barge sinks deeper.'); }
        else if(M<305){ s.toast('Safe — but too much cargo left behind'); s.say('Depth in fresh water only <b>'+df.toFixed(2)+' m</b>. The mark is at 3 m, so you can load more: 3 m × 160 m² × 1.000 t/m³ = 480 t total.'); }
        else { s.toast('Maximum safe load! ⚓',true); s.win(); } } }
    const dep=this.depth(M,d.cur);
    s.readout('<span class="k">Total mass:</span> 160 + '+M+' = '+(160+M)+' t<br><span class="k">Water density now:</span> '+d.cur.toFixed(3)+' t/m³<br><span class="k">Depth = m ÷ (ρ·A):</span> <b>'+dep.toFixed(2)+' m</b> (mark 3.00 m)<br><span class="k">Sea:</span> '+this.depth(M,1.025).toFixed(2)+' m · <span class="k">fresh:</span> '+this.depth(M,1).toFixed(2)+' m');
  },
  draw(ctx,s){
    const d=s.data, wl=300, dep=Math.min(4.2,this.depth(s.p.M,d.cur)); U.sky(ctx,'#8fd3ff','#eaf7ff');
    const shore=W*(1-d.x*0.9); ctx.fillStyle='#6fb34a'; ctx.fillRect(0,wl-30,W,30);
    ctx.fillStyle='#1e6aa8'; ctx.fillRect(0,wl,shore,H-wl); ctx.fillStyle='#4a9a8a'; ctx.fillRect(shore,wl,W-shore,H-wl);
    U.text(ctx,'SEA  ρ = 1.025',Math.max(80,shore/2),wl+150,{align:'center',size:16,color:'rgba(255,255,255,.75)'});
    if(shore<W-80) U.text(ctx,'RIVER  ρ = 1.000',shore+(W-shore)/2,wl+150,{align:'center',size:16,color:'rgba(255,255,255,.75)'});
    const sc=40, bx=330, bw=300, bot=wl+dep*sc, top=bot-4*sc;
    ctx.fillStyle='#7b3f2b'; ctx.fillRect(bx,top,bw,4*sc); ctx.fillStyle='#5c2d1f'; ctx.fillRect(bx,top,bw,10);
    ctx.fillStyle='#c0392b'; ctx.fillRect(bx+bw-60,bot-3*sc-3,50,6); U.text(ctx,'3 m',bx+bw-4,bot-3*sc+18,{align:'right',size:12,color:'#fff'});
    const nBox=Math.round(s.p.M/25); for(let i=0;i<nBox;i++){ const c=i%10, r=Math.floor(i/10); ctx.fillStyle=['#e8a33a','#3a6fd8','#2f8f6b'][r%3]; ctx.fillRect(bx+8+c*29,top-22-r*20,26,18); }
    ctx.fillStyle='rgba(30,106,168,.35)'; ctx.fillRect(bx,wl,bw,bot-wl);
    ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); for(let x=0;x<W;x+=10) ctx.lineTo(x,wl+Math.sin(x*0.05+s.t*3)*2); ctx.stroke();
    U.arrow(ctx,bx+bw/2,bot+8,bx+bw/2,bot+70,'#2b2340',4,'weight'); U.arrow(ctx,bx+bw/2-60,bot+70,bx+bw/2-60,bot+8,'#2f8f6b',4,'buoyancy');
  }
});

/* Stokes' law — Syrup Timer */
addGame({
  id:'stokes', cat:'fluid', icon:'🫙', title:'Syrup Timer', law:"Stokes' Law (Viscous Drag)",
  chapter:'NCERT Class 11 · Mechanical Properties of Fluids',
  mission:'Build a falling-ball timer! A steel ball (ρ = 7800 kg/m³) dropped into glycerine (ρ = 1260 kg/m³, viscosity η = 1.4 Pa·s) should take <b>10 s ± 0.5 s</b> to fall the 20 cm between the two marks. Choose the ball\'s radius.',
  hint:'The ball quickly reaches terminal speed, where weight = buoyancy + drag (6πηrv). That gives v = 2r²(ρ<sub>ball</sub> − ρ<sub>liquid</sub>)g / 9η. You need v = 0.20 m ÷ 10 s = 0.02 m/s.',
  learned:'<b>Stokes\' law:</b> a small sphere moving slowly through a viscous fluid feels a drag force F = 6πηrv. The ball speeds up until drag + buoyancy balance its weight, then falls at a steady <b>terminal velocity</b> that grows with r² — double the radius, four times faster.',
  formula:'F<sub>drag</sub> = 6πηrv     v<sub>t</sub> = 2r²(ρ − σ)g / 9η',
  controls:[{id:'r',label:'Ball radius r',min:0.5,max:3,step:0.01,value:2,unit:' mm'}],
  buttons:[{id:'go',label:'🔵 Drop the ball'}],
  vt(s){ const r=s.p.r/1000; return 2*r*r*(7800-1260)*9.8/(9*1.4); },
  init(s){ s.data={y:-0.05,v:0,t:0,run:false,timing:false}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, vt=this.vt(s), k=dt*4;
    if(d.run){ d.v+=(vt-d.v)*Math.min(1,k*30); d.y+=d.v*k; if(d.y>=0) d.t+=k;
      if(d.y>=0.20 || d.t>14){ d.run=false; const T=0.2/vt;
        if(Math.abs(T-10)<=0.5){ s.toast('Perfect 10-second timer! ⏱',true); s.win(); }
        else { s.toast(T<10?'Too fast':'Too slow'); s.say('Terminal speed = <b>'+(vt*100).toFixed(2)+' cm/s</b>, so the fall takes <b>'+T.toFixed(1)+' s</b>. v grows with r² — '+(T<10?'use a smaller ball':'use a bigger ball')+'.'); } } }
    const r=s.p.r/1000, W_=4/3*Math.PI*r**3*7800*9.8;
    s.readout('<span class="k">Terminal speed v<sub>t</sub>:</span> <b>'+(vt*100).toFixed(2)+' cm/s</b> → time '+(0.2/vt).toFixed(1)+' s<br><span class="k">Weight:</span> '+(W_*1000).toFixed(3)+' mN · <span class="k">buoyancy:</span> '+(W_*1260/7800*1000).toFixed(3)+' mN<br><span class="k">Drag 6πηrv now:</span> '+(6*Math.PI*1.4*r*d.v*1000).toFixed(3)+' mN<br><span class="k">Stopwatch (×4 speed):</span> '+d.t.toFixed(1)+' s');
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx); const cx=480, top=60, Y=y=>110+y*1500;
    ctx.fillStyle='rgba(240,190,90,.55)'; ctx.fillRect(cx-70,90,140,H-110); ctx.strokeStyle='rgba(60,60,80,.6)'; ctx.lineWidth=4; ctx.strokeRect(cx-70,top,140,H-top-20);
    { const t=ANIM_NOW(); ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=1.5; [[-52,0,3],[-38,.31,2],[44,.57,2.5],[56,.12,2],[-58,.83,2.5],[34,.7,1.8]].forEach(([dx,ph,br])=>{ const f=(t/14+ph)%1, y=H-40-f*(H-140); // tiny air bubbles creep up slowly through the thick syrup
      ctx.beginPath(); ctx.arc(cx+dx+Math.sin(t*0.8+ph*9)*2,y,br,0,7); ctx.stroke(); }); }
    [0,0.2].forEach((m,i)=>{ ctx.strokeStyle='#c0392b'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(cx-90,Y(m)); ctx.lineTo(cx+90,Y(m)); ctx.stroke(); U.text(ctx,i?'STOP':'START',cx+96,Y(m)+5,{size:13,color:'#c0392b'}); });
    const r=Math.max(4,s.p.r*6), by=Y(Math.max(-0.05,Math.min(0.24,d.y)));
    const g=ctx.createRadialGradient(cx-r/3,by-r/3,1,cx,by,r); g.addColorStop(0,'#fff'); g.addColorStop(1,'#6b7a8f'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,by,r,0,7); ctx.fill();
    const vt=this.vt(s), f=d.v/vt||0; U.arrow(ctx,cx+r+30,by,cx+r+30,by+60,'#2b2340',3,'weight'); U.arrow(ctx,cx-r-30,by,cx-r-30,by-60*0.16,'#2f8f6b',3,'buoyancy'); U.arrow(ctx,cx-r-60,by,cx-r-60,by-60*0.84*f,'#e8573f',3,'drag');
    U.text(ctx,'⏱ '+d.t.toFixed(1)+' s',800,120,{align:'center',size:34,font:'Baloo 2'}); U.text(ctx,'target 10.0 s',800,150,{align:'center',size:14});
    U.text(ctx,'glycerine η = 1.4 Pa·s',cx,H-34,{align:'center',size:13,color:'#5b4320'});
  }
});

/* Zeroth law — Aquarium Match */
addGame({
  id:'zeroth', cat:'fluid', icon:'🐠', title:'Aquarium Match', law:'Zeroth Law of Thermodynamics',
  chapter:'NCERT Class 11 · Thermodynamics',
  mission:'The tropical fish are fragile: a new tank may only be joined to the aquarium if <b>no heat</b> will flow between them. You have one thermometer. Dip it in the aquarium and in the tanks, then connect the one right tank.',
  hint:'A thermometer reads its own temperature. When it stops changing it is in thermal equilibrium with the water. If the thermometer agrees with the aquarium AND with a tank, what does that tell you about the aquarium and that tank?',
  learned:'<b>Zeroth law:</b> if A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A and B are in equilibrium with each other — no heat flows between them. This is why thermometers work: the thermometer is "C", and equal readings mean equal <b>temperature</b>.',
  formula:'T<sub>A</sub> = T<sub>C</sub> and T<sub>B</sub> = T<sub>C</sub>   →   T<sub>A</sub> = T<sub>B</sub>   (no heat flow)',
  controls:[{id:'k',label:'Selected tank',options:['Tank A','Tank B','Tank C','Tank D'],value:0}],
  buttons:[{id:'aq',label:'🌡 Dip in aquarium'},{id:'tank',label:'🌡 Dip in selected tank'},{id:'join',label:'🔗 Connect selected tank'}],
  init(s){ const aq=24+Math.floor(Math.random()*5); const others=[aq-4,aq-2,aq+3].sort(()=>Math.random()-.5), k=Math.floor(Math.random()*4); const T=others.slice(); T.splice(k,0,aq);
    s.data={aq,T,th:20,target:20,at:-1,flow:0,joined:-1}; },
  action(s,id){ let d=s.data; if(s.done) return;
    if(id==='aq'){ d.target=d.aq; d.at=4; }
    if(id==='tank'){ d.target=d.T[s.p.k]; d.at=s.p.k; }
    if(id==='join'){ s.attempt(); d.joined=s.p.k; const dT=d.T[s.p.k]-d.aq;
      if(dT===0){ s.toast('No heat flow — fish are happy! 🐠',true); s.win(); }
      else { d.flow=dT; s.toast('Heat flowed! The fish got stressed 🥵'); s.say('Tank '+'ABCD'[s.p.k]+' is <b>'+d.T[s.p.k]+' °C</b> but the aquarium is <b>'+d.aq+' °C</b>. Heat flows from hot to cold until they match. Measure first!'); setTimeout(()=>{ if(s.data===d){ d.joined=-1; d.flow=0; } },1600); } } },
  update(s,dt){ const d=s.data; d.th+=(d.target-d.th)*Math.min(1,dt*1.8);
    s.readout('<span class="k">Thermometer:</span> <b>'+d.th.toFixed(1)+' °C</b> '+(Math.abs(d.th-d.target)<0.05?'(steady — in equilibrium)':'(still changing…)')+'<br><span class="k">Dipped in:</span> '+(d.at<0?'air':d.at===4?'aquarium':'Tank '+'ABCD'[d.at])); },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    const ax=300, ay=150; ctx.fillStyle='rgba(80,170,230,.55)'; ctx.fillRect(ax-160,ay,320,200); ctx.strokeStyle='#2b2340'; ctx.lineWidth=4; ctx.strokeRect(ax-160,ay-20,320,220);
    for(let i=0;i<5;i++){ const fx=ax-120+((s.t*30+i*70)%240), fy=ay+40+i*30+Math.sin(s.t*2+i)*8; ctx.fillStyle=['#ff8c42','#ffd23f','#ff4f6d','#3df5ff','#8b5cff'][i]; ctx.beginPath(); ctx.ellipse(fx,fy,14,8,0,0,7); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx-12,fy); ctx.lineTo(fx-22,fy-7); ctx.lineTo(fx-22,fy+7); ctx.fill(); }
    U.text(ctx,'AQUARIUM',ax,ay-28,{align:'center',size:16});
    const pos=i=>[600+(i%2)*170,140+Math.floor(i/2)*170];
    d.T.forEach((T,i)=>{ const [x,y]=pos(i); ctx.fillStyle=i===s.p.k?'rgba(255,209,102,.35)':'rgba(255,255,255,.4)'; ctx.fillRect(x-70,y-60,140,140);
      ctx.fillStyle='rgba(80,170,230,.5)'; ctx.fillRect(x-55,y-20,110,90); ctx.strokeStyle='#2b2340'; ctx.lineWidth=3; ctx.strokeRect(x-55,y-35,110,105); U.text(ctx,'Tank '+'ABCD'[i],x,y-42,{align:'center',size:15}); });
    if(d.joined>=0){ const [x,y]=pos(d.joined); ctx.strokeStyle='#7a8a9a'; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(ax+160,ay+150); ctx.lineTo(x-55,y+50); ctx.stroke();
      if(d.flow) U.arrow(ctx,(ax+160+x-55)/2+(d.flow>0?40:-40),(ay+150+y+50)/2-20,(ax+160+x-55)/2-(d.flow>0?40:-40),(ay+150+y+50)/2-20,'#e8573f',5,'heat'); }
    const tx=d.at===4?ax+120:d.at>=0?pos(d.at)[0]+30:520, ty=d.at===4?ay+120:d.at>=0?pos(d.at)[1]+40:460;
    thermo(ctx,tx,ty,150,(d.th-15)/20,'#e8573f',d.th.toFixed(1)+' °C');
  }
});

/* Stefan–Boltzmann law — Radiant Heater */
addGame({
  id:'stefan', cat:'fluid', icon:'🔆', title:'Radiant Heater', law:'Stefan–Boltzmann Law',
  chapter:'NCERT Class 11 · Thermal Properties of Matter',
  mission:'Design a radiant room heater. Its black-body element has an area of <b>100 cm²</b> (0.01 m²) and must radiate <b>1000 W ± 5%</b>. Set the element temperature (in kelvin).',
  hint:'Radiated power P = σ·A·T⁴ with σ = 5.67 × 10⁻⁸ W/m²K⁴. So T = (P ÷ σA)<sup>1/4</sup>. Notice how tiny changes in T make big changes in P — T is raised to the 4th power!',
  learned:'<b>Stefan–Boltzmann law:</b> every hot object radiates energy, and a black body radiates P = σAT⁴. Doubling the absolute temperature multiplies the radiated power by <b>16</b>. Hotter objects also glow with bluer light — from dull red to orange, yellow and white.',
  formula:'P = σ · A · T⁴      σ = 5.67 × 10⁻⁸ W·m⁻²·K⁻⁴',
  controls:[{id:'T',label:'Element temperature T',min:300,max:2000,step:5,value:800,unit:' K'}],
  buttons:[{id:'go',label:'🔌 Switch on'}],
  P(s){ return 5.67e-8*0.01*Math.pow(s.p.T,4); },
  init(s){ s.data={on:0}; },
  change(s){ s.data.on=0; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.on=1; const P=this.P(s);
      if(Math.abs(P-1000)<=50){ s.toast('Cosy 1 kW heater! 🔥',true); s.win(); }
      else { s.toast(P<1000?'Too weak':'Too hot — fire risk!'); s.say('P = σAT⁴ = 5.67×10⁻⁸ × 0.01 × '+s.p.T+'⁴ = <b>'+P.toFixed(0)+' W</b>. '+(P<1000?'Raise':'Lower')+' T a little — P changes very fast with T.'); } } },
  update(s){ const P=this.P(s); s.readout('<span class="k">T⁴:</span> '+(Math.pow(s.p.T,4)/1e12).toFixed(3)+' × 10¹²<br><span class="k">P = σAT⁴:</span> <b>'+P.toFixed(0)+' W</b> (target 950 – 1050)<br><span class="k">If T doubled:</span> '+(P*16).toFixed(0)+' W (×16!)'); },
  draw(ctx,s){
    const T=s.p.T, P=this.P(s); ctx.fillStyle='#1b1b2b'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#2a2440'; ctx.fillRect(0,380,W,140);
    const col=T<750?'#3a2a2a':bbColor(T), glow=U.clamp((T-650)/1000,0,1);
    if(glow>0){ const g=ctx.createRadialGradient(300,240,20,300,240,320); g.addColorStop(0,col.replace('rgb','rgba').replace(')',','+(0.55*glow)+')')); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
    ctx.fillStyle='#555'; U.rr(ctx,180,120,240,240,18); ctx.fill(); ctx.fillStyle=col; for(let i=0;i<6;i++){ U.rr(ctx,205,140+i*36,190,18,9); ctx.fill(); }
    ctx.fillStyle='#444'; ctx.fillRect(285,360,30,60);
    const n=Math.min(40,Math.round(P/40)); for(let i=0;i<n;i++){ const a=-0.9+i/n*1.8, r=(s.t*120+i*37)%300+150; ctx.strokeStyle=col; ctx.globalAlpha=0.5*(1-(r-150)/300); ctx.lineWidth=2; ctx.beginPath(); ctx.arc(300,240,r,a-0.03,a+0.03); ctx.stroke(); } ctx.globalAlpha=1;
    // P vs T curve
    const gx=620, gy=360, gw=300, gh=230; ctx.strokeStyle='#888'; ctx.lineWidth=1; ctx.strokeRect(gx,gy-gh,gw,gh); ctx.strokeStyle='#ffd166'; ctx.lineWidth=2; ctx.beginPath();
    for(let t=300;t<=2000;t+=20){ const p=5.67e-10*t**4, x=gx+(t-300)/1700*gw, y=gy-Math.min(1,p/2000)*gh; t===300?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke();
    ctx.setLineDash([4,4]); ctx.strokeStyle='#22f5c1'; ctx.beginPath(); ctx.moveTo(gx,gy-gh/2); ctx.lineTo(gx+gw,gy-gh/2); ctx.stroke(); ctx.setLineDash([]);
    const px=gx+(T-300)/1700*gw, py=gy-Math.min(1,P/2000)*gh; ctx.fillStyle='#ff4f6d'; ctx.beginPath(); ctx.arc(px,py,6,0,7); ctx.fill();
    U.text(ctx,'P (W)',gx,gy-gh-8,{size:12,color:'#ccd'}); U.text(ctx,'T (K) →',gx+gw-50,gy+18,{size:12,color:'#ccd'}); U.text(ctx,'1000 W',gx+gw+6,gy-gh/2+4,{size:12,color:'#22f5c1'});
    U.text(ctx,P.toFixed(0)+' W',300,460,{align:'center',size:30,color:'#fff',font:'Baloo 2'});
  }
});

/* Newton's law of cooling — Cocoa Alarm */
addGame({
  id:'cooling', cat:'fluid', icon:'☕', title:'Cocoa Alarm', law:"Newton's Law of Cooling",
  chapter:'NCERT Class 11 · Thermal Properties of Matter',
  mission:'Hot cocoa is poured at <b>90 °C</b> into a mug in a <b>20 °C</b> room. It cools with constant k = 0.05 per minute. Set the alarm so you drink it at <b>60 °C (± 1 °C)</b>.',
  hint:'The temperature difference with the room shrinks by the same fraction every minute: T − 20 = 70·e<sup>−0.05t</sup>. You need T − 20 = 40, so e<sup>−0.05t</sup> = 40/70. Take ln of both sides.',
  learned:'<b>Newton\'s law of cooling:</b> the rate of cooling is proportional to the temperature difference with the surroundings. So hot drinks cool fast at first and then more and more slowly — the difference decays exponentially.',
  formula:'dT/dt = −k(T − T<sub>s</sub>)   →   T = T<sub>s</sub> + (T₀ − T<sub>s</sub>)·e<sup>−kt</sup>',
  controls:[{id:'t',label:'Alarm after',min:1,max:30,step:0.5,value:5,unit:' min'}],
  buttons:[{id:'go',label:'⏰ Start the clock'}],
  T:t=>20+70*Math.exp(-0.05*t),
  init(s){ s.data={tm:0,run:false}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){ const d=s.data;
    if(d.run){ d.tm+=dt*6; if(d.tm>=s.p.t){ d.tm=s.p.t; d.run=false; const T=this.T(d.tm);
        if(Math.abs(T-60)<=1){ s.toast('Just right — sip! ☕',true); s.win(); }
        else { s.toast(T>60?'Ouch, too hot!':'Brr, too cold'); s.say('After '+s.p.t+' min: T = 20 + 70·e<sup>−0.05×'+s.p.t+'</sup> = <b>'+T.toFixed(1)+' °C</b>. Solve 70·e<sup>−0.05t</sup> = 40.'); } } }
    const T=this.T(d.tm); s.readout('<span class="k">Time:</span> '+d.tm.toFixed(1)+' min<br><span class="k">Cocoa:</span> <b>'+T.toFixed(1)+' °C</b> · <span class="k">difference with room:</span> '+(T-20).toFixed(1)+' °C<br><span class="k">Cooling rate now k(T−20):</span> '+(0.05*(T-20)).toFixed(2)+' °C/min'); },
  draw(ctx,s){
    const d=s.data, T=this.T(d.tm); U.lab(ctx);
    const mx=230, my=330; ctx.fillStyle='#e8573f'; U.rr(ctx,mx-90,my-140,180,160,20); ctx.fill(); ctx.strokeStyle='#e8573f'; ctx.lineWidth=14; ctx.beginPath(); ctx.arc(mx+95,my-60,36,-1.2,1.2); ctx.stroke();
    ctx.fillStyle='#6b3e26'; ctx.beginPath(); ctx.ellipse(mx,my-138,82,14,0,0,7); ctx.fill();
    const st=U.clamp((T-30)/60,0,1); ctx.strokeStyle='rgba(255,255,255,'+(0.7*st)+')'; ctx.lineWidth=4; for(let i=0;i<3;i++){ ctx.beginPath(); for(let y=0;y<90;y+=4) ctx.lineTo(mx-30+i*30+Math.sin((y+s.t*60)*0.08+i)*8,my-160-y); ctx.stroke(); }
    thermo(ctx,mx+170,my,200,(T-15)/80,'#e8573f',T.toFixed(1)+' °C');
    const gx=520, gy=430, gw=400, gh=330, X=t=>gx+t/30*gw, Y=v=>gy-(v-15)/80*gh;
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(gx,gy-gh); ctx.lineTo(gx,gy); ctx.lineTo(gx+gw,gy); ctx.stroke();
    ctx.strokeStyle='#3a6fd8'; ctx.lineWidth=3; ctx.beginPath(); for(let t=0;t<=30;t+=0.5){ t?ctx.lineTo(X(t),Y(this.T(t))):ctx.moveTo(X(t),Y(this.T(t))); } ctx.stroke();
    ctx.setLineDash([5,5]); ctx.strokeStyle='#2f8f6b'; ctx.beginPath(); ctx.moveTo(gx,Y(60)); ctx.lineTo(gx+gw,Y(60)); ctx.stroke(); ctx.strokeStyle='#999'; ctx.beginPath(); ctx.moveTo(gx,Y(20)); ctx.lineTo(gx+gw,Y(20)); ctx.stroke();
    ctx.strokeStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(X(s.p.t),gy); ctx.lineTo(X(s.p.t),gy-gh); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'60 °C',gx+gw+4,Y(60)+4,{size:12,color:'#2f8f6b'}); U.text(ctx,'room 20 °C',gx+gw-70,Y(20)-6,{size:12,color:'#777'}); U.text(ctx,'⏰',X(s.p.t)-8,gy-gh-4,{size:16}); U.text(ctx,'time (min) →',gx+gw-80,gy+18,{size:12});
    ctx.fillStyle='#ff4f6d'; ctx.beginPath(); ctx.arc(X(d.tm),Y(T),7,0,7); ctx.fill();
  }
});

/* Equipartition of energy — Gas Heater */
addGame({
  id:'equipartition', cat:'fluid', icon:'🫧', title:'Molecule Heater', law:'Law of Equipartition of Energy',
  chapter:'NCERT Class 11 · Kinetic Theory',
  mission:'Heat exactly <b>1 mole</b> of the gas in the sealed chamber by <b>40 K</b> (±2%). The gas changes every round — look at how its molecules can move before you choose the heat!',
  hint:'Each way a molecule can move (a degree of freedom, f) stores ½kT per molecule — ½RT per mole. Helium atoms only fly about (f = 3). Dumbbell N₂ also spins two ways (f = 5). Bent H₂O spins three ways (f = 6). Heat needed Q = (f/2)·R·ΔT.',
  learned:'<b>Equipartition of energy:</b> in thermal equilibrium every degree of freedom gets an equal share of energy, ½kT per molecule. Molecules with more ways to move need <b>more heat</b> for the same temperature rise — that\'s why their molar heat capacity C<sub>v</sub> = (f/2)R is larger.',
  formula:'E = (f/2)·k·T per molecule     C<sub>v</sub> = (f/2)·R     Q = n·C<sub>v</sub>·ΔT',
  controls:[{id:'Q',label:'Heat supplied Q',min:100,max:2000,step:5,value:600,unit:' J'}],
  buttons:[{id:'go',label:'🔥 Heat it'},{id:'swap',label:'🔄 New gas',sec:true}],
  GASES:[{n:'Helium (He)',f:3,k:'atom'},{n:'Nitrogen (N₂)',f:5,k:'line'},{n:'Water vapour (H₂O)',f:6,k:'bent'}],
  init(s){ const prev=s.data&&s.data.gi; let gi; do{ gi=Math.floor(Math.random()*3); }while(gi===prev); s.data={gi,dT:0,shown:0,mol:Array.from({length:22},()=>[Math.random()*380,Math.random()*300,Math.random()*6.28,Math.random()*6.28,Math.random()*6.28])}; },
  action(s,id){ let d=s.data; if(id==='swap'&&!s.done){ this.init(s); return; }
    if(id==='go'&&!s.done){ s.attempt(); const g=this.GASES[d.gi], dT=s.p.Q/(g.f/2*8.314); d.dT=dT;
      if(Math.abs(dT-40)<=0.8){ s.toast('Exactly +40 K! 🌡',true); s.win(); }
      else { s.toast(dT<40?'Not warm enough':'Overheated'); s.say(g.n+' has <b>f = '+g.f+'</b>, so C<sub>v</sub> = '+g.f+'/2 × 8.314 = '+(g.f/2*8.314).toFixed(2)+' J/K. ΔT = Q / C<sub>v</sub> = <b>'+dT.toFixed(1)+' K</b>.'); } } },
  update(s,dt){ const d=s.data; d.shown+=(d.dT-d.shown)*Math.min(1,dt*2); const sp=1+d.shown/25;
    d.mol.forEach(m=>{ m[0]=(m[0]+Math.cos(m[2])*60*sp*dt+380)%380; m[1]=(m[1]+Math.sin(m[2])*60*sp*dt+300)%300; m[3]+=dt*3*sp; m[4]+=dt*2*sp; });
    const g=this.GASES[d.gi]; s.readout('<span class="k">Gas:</span> '+g.n+'<br><span class="k">Degrees of freedom f:</span> '+(s.done||d.dT?g.f:'?')+'<br><span class="k">Temperature rise:</span> <b>'+d.shown.toFixed(1)+' K</b> (target 40 K)'); },
  draw(ctx,s){
    const d=s.data, g=this.GASES[d.gi], ox=90, oy=110; ctx.fillStyle='#10162e'; ctx.fillRect(0,0,W,H);
    const hot=U.clamp(d.shown/60,0,1); ctx.fillStyle='rgba('+(40+120*hot)+',50,'+(90-40*hot)+',.6)'; U.rr(ctx,ox-10,oy-10,400,320,16); ctx.fill(); ctx.strokeStyle='#8fa3ff'; ctx.lineWidth=3; ctx.stroke();
    d.mol.forEach(m=>{ const x=ox+m[0], y=oy+m[1];
      if(g.k==='atom'){ ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.arc(x,y,7,0,7); ctx.fill(); }
      else if(g.k==='line'){ const a=m[3], dx=Math.cos(a)*11, dy=Math.sin(a)*11*Math.cos(m[4]); ctx.strokeStyle='#9fb3ff'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x-dx,y-dy); ctx.lineTo(x+dx,y+dy); ctx.stroke(); ctx.fillStyle='#3a6fd8'; ctx.beginPath(); ctx.arc(x-dx,y-dy,7,0,7); ctx.arc(x+dx,y+dy,7,0,7); ctx.fill(); }
      else { const a=m[3], c=Math.cos(m[4]); ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.arc(x,y,8,0,7); ctx.fill(); ctx.fillStyle='#fff'; [a+0.9,a-0.9].forEach(b=>{ ctx.beginPath(); ctx.arc(x+Math.cos(b)*13,y+Math.sin(b)*13*c,5,0,7); ctx.fill(); }); } });
    U.text(ctx,g.n,ox+190,oy-22,{align:'center',size:20,color:'#fff',font:'Baloo 2'});
    const L=[['↔ ↕ ⤢','fly in 3 directions',3],['⟳ ⟲','spin (2 axes)',g.f>=5?2:0],['⟳','spin (3rd axis)',g.f>=6?1:0]];
    L.forEach(([ic,t,n],i)=>{ U.text(ctx,ic+'  '+t+(n?'':' — no'),560,150+i*44,{size:17,color:n?'#22f5c1':'#666'}); });
    U.text(ctx,'Each motion stores ½kT per molecule',560,300,{size:15,color:'#ccd'});
    thermo(ctx,880,440,260,d.shown/60,'#ff4f6d','+'+d.shown.toFixed(1)+' K');
  }
});
