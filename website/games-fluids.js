/* ================= FLUIDS & HEAT ================= */

/* 7. Archimedes — Treasure Lift */
addGame({
  id:'archimedes', cat:'fluid', icon:'💰', title:'Treasure Lift', law:"Archimedes' Principle",
  chapter:'NCERT Class 9 Ch. 10 (Floatation) · Class 11 Ch. 10 · NGSS HS-PS2-1',
  mission:'A treasure chest (120 kg, 0.04 m³) lies 20 m down on the seabed. Tie a lift balloon to it. Make it <b>rise</b> — but reach the surface <b>slower than 1.5 m/s</b>, or it smashes into your boat!',
  hint:'The water pushes UP with a force equal to the weight of the water the chest + balloon push aside. Bigger balloon = more water pushed aside = bigger push up.',
  learned:'Any object in a fluid gets an <b>upward buoyant force equal to the weight of fluid it displaces</b>. If buoyancy beats weight, it rises; the extra force decides how fast. That\'s why ships float and submarines can sink or rise by changing their volume of air.',
  formula:'F<sub>buoyant</sub> = ρ<sub>fluid</sub> · V<sub>displaced</sub> · g',
  controls:[{id:'V',label:'Balloon volume',min:0,max:0.2,step:0.005,value:0.03,unit:' m³',dec:3}],
  buttons:[{id:'go',label:'🎈 Inflate & release'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={depth:20,v:0,run:false,stuck:0}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.run && !s.done){ s.attempt(); this.init(s); d=s.data; d.run=true; d.V=s.p.V; }
    if(id==='reset') this.init(s); },
  fb(V){ return 1025*9.8*(V+0.04); },
  update(s,dt){
    const d=s.data, V=d.run?d.V:s.p.V, Fb=this.fb(V), W=120*9.8;
    if(d.run && !d.end){
      const h=dt*1.5, drag=200*d.v*Math.abs(d.v);
      let a=(Fb-W-drag)/120; if(d.depth>=20 && a<0){ a=0; d.v=0; d.stuck+=dt; }
      d.v+=a*h; d.depth-=d.v*h; if(d.depth>20) d.depth=20; if(Math.random()<.35) Theme.emit(480+(Math.random()-.5)*50,90+d.depth*18.5-30,{n:1,angle:-Math.PI/2,spread:.4,speed:70,life:1.3,drag:.3,colors:['rgba(220,245,255,.9)'],size:3,glow:false});
      if(d.stuck>1.5){ d.end=true; s.toast('It won\'t budge!'); s.say('Buoyant force <b>'+Fb.toFixed(0)+' N</b> is less than the weight <b>'+W.toFixed(0)+' N</b>. You need a bigger balloon to push aside more water.'); }
      if(d.depth<=0.5){ d.end=true; d.depth=0.5;
        if(d.v<=1.5){ s.toast('TREASURE SAFE! 💰',true); s.win(); }
        else { s.toast('SMASH! '+d.v.toFixed(1)+' m/s'); s.say('Too fast! Extra upward force was <b>'+(Fb-W).toFixed(0)+' N</b>. Make the balloon smaller so buoyancy only just beats the weight.'); }
      }
    }
    s.readout('<span class="k">Water displaced:</span> '+U.f(V+0.04,3)+' m³<br><span class="k">Buoyant force ρVg:</span> 1025 × '+U.f(V+0.04,3)+' × 9.8 = <b>'+U.f(Fb,0)+' N</b><br><span class="k">Weight:</span> <b>'+U.f(W,0)+' N</b><br><span class="k">Net:</span> '+(Fb>W?'<b style="color:#2f8f6b">'+U.f(Fb-W,0)+' N up</b>':'<b style="color:#c0392b">'+U.f(W-Fb,0)+' N down</b>')+'<br><span class="k">Rising speed:</span> '+U.f(d.v,2)+' m/s');
  },
  draw(ctx,s){
    const d=s.data, V=d.run?d.V:s.p.V;
    U.sky(ctx,'#8fd3ff','#cdeeff');
    const sea=90, py=m=>sea+m*18.5;
    const g=ctx.createLinearGradient(0,sea,0,H); g.addColorStop(0,'#2a8fcf'); g.addColorStop(1,'#0b2f57'); ctx.fillStyle=g; ctx.fillRect(0,sea,W,H-sea);
    ctx.fillStyle='#c2a46b'; ctx.fillRect(0,py(20)+16,W,H);
    // boat
    ctx.fillStyle='#8b5a2b'; ctx.beginPath(); ctx.moveTo(380,sea-20); ctx.lineTo(580,sea-20); ctx.lineTo(550,sea+10); ctx.lineTo(410,sea+10); ctx.fill();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(480,sea-24); ctx.lineTo(480,sea-90); ctx.lineTo(530,sea-30); ctx.fill();
    // depth marks
    for(let m=0;m<=20;m+=5) U.text(ctx,m+' m',20,py(m)+4,{color:'rgba(255,255,255,.7)',size:12});
    // chest + balloon
    const cy=py(d.depth), cx=480, br=12+Math.cbrt(V)*120;
    ctx.strokeStyle='#ddd'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx,cy-30); ctx.stroke();
    if(V>0){ ctx.fillStyle='#ff6b5b'; ctx.beginPath(); ctx.ellipse(cx,cy-30-br,br*0.85,br,0,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(cx-br*.3,cy-30-br*1.3,br*.2,br*.3,0,0,7); ctx.fill(); }
    ctx.fillStyle='#8b5a2b'; U.rr(ctx,cx-26,cy,52,32,5); ctx.fill(); ctx.fillStyle='#f2b632'; ctx.fillRect(cx-26,cy+12,52,5); ctx.fillRect(cx-4,cy+8,8,12);
    // bubbles
    for(let i=0;i<6;i++){ const by=(cy-60-((s.t*60+i*50)%300)); if(by>sea) { ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(cx+Math.sin(i*3+s.t)*30,by,3+i%3,0,7); ctx.stroke(); } }
    // force arrows
    const Fb=this.fb(V), Wt=1176;
    U.arrow(ctx,cx+70,cy+10,cx+70,cy+10-Math.min(200,Fb/10),'#5ee08a',5,'buoyancy '+U.f(Fb,0)+' N');
    U.arrow(ctx,cx-70,cy+10,cx-70,cy+10+Wt/10,'#ffb347',5,'weight '+Wt+' N');
  }
});

/* 8. Pascal — Hydraulic Lift */
addGame({
  id:'pascal', cat:'fluid', icon:'🚗', title:'Hydraulic Lift', law:"Pascal's Principle",
  chapter:'NCERT Class 11 Ch. 10 (Mechanical Properties of Fluids) · NGSS HS-PS2-1',
  mission:'Lift a <b>1500 kg car (14,700 N)</b> with your own hands! You can push at most <b>200 N</b>, and the garage pit fits a big piston of up to <b>1.2 m²</b>. The small piston is 0.01 m². Design the lift and pump!',
  hint:'Your push makes pressure P = F/A in the oil. That <b>same pressure</b> pushes on every part of the big piston. More area under the car → more total force.',
  learned:'Pressure applied to a trapped fluid is passed on <b>equally everywhere</b> in the fluid. A small force on a small piston becomes a huge force on a big piston. The catch: you must push the small piston much farther than the big one rises.',
  formula:'F₁ / A₁ = F₂ / A₂   →   F₂ = F₁ · A₂ / A₁',
  controls:[{id:'F',label:'Your push F₁',min:50,max:300,step:10,value:100,unit:' N'},{id:'A',label:'Big piston area A₂',min:0.1,max:1.5,step:0.05,value:0.3,unit:' m²'}],
  buttons:[{id:'pump',label:'💪 PUMP!'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={lift:0,go:false,push:0}; },
  action(s,id){ let d=s.data;
    if(id==='reset'){ this.init(s); return; }
    if(id==='pump' && !d.go && !s.done){
      s.attempt(); const F1=s.p.F, A2=s.p.A, F2=F1*A2/0.01; d.push=1;
      if(F1>200){ s.toast('Ouch! Max 200 N'); s.say('You can only push 200 N. Use a bigger piston under the car instead of pushing harder.'); return; }
      if(A2>1.2){ s.toast('Doesn\'t fit the pit!'); s.say('The pit only fits a 1.2 m² piston. Try a smaller piston with a stronger push (up to 200 N).'); return; }
      if(F2>=14700){ d.go=true; s.toast('UP IT GOES! 🚗',true); }
      else { s.toast('Car didn\'t move'); s.say('Upward force F₂ = '+F1+' × '+A2.toFixed(2)+' / 0.01 = <b>'+F2.toFixed(0)+' N</b>, but the car weighs <b>14,700 N</b>. You need A₂/A₁ × F₁ ≥ 14,700.'); }
    }
  },
  update(s,dt){
    const d=s.data; d.push=Math.max(0,d.push-dt*2);
    if(d.go && d.lift<1){ d.lift=Math.min(1,d.lift+dt*0.4); if(d.lift>=1) s.win(); }
    const P=s.p.F/0.01;
    s.readout('<span class="k">Pressure P = F₁/A₁:</span> '+s.p.F+' / 0.01 = <b>'+U.f(P,0)+' Pa</b><br><span class="k">Same pressure on big piston → F₂ = P·A₂:</span> <b>'+U.f(P*s.p.A,0)+' N</b><br><span class="k">Car weight:</span> 14,700 N<br><span class="k">To raise the car 1 m, you push:</span> '+U.f(s.p.A/0.01,0)+' m of strokes 😅');
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    const base=440, smW=30, bigW=Math.min(380,60+Math.sqrt(s.p.A)*300), bigX=560, smX=170;
    const lift=d.lift*120, smDrop=d.push*20;
    // oil body
    ctx.fillStyle='#e0a83a';
    ctx.fillRect(smX-smW/2,300+smDrop,smW,base-300-smDrop); // small column
    ctx.fillRect(smX-smW/2,base-40,bigX+bigW/2-(smX-smW/2),40); // bottom pipe
    ctx.fillRect(bigX-bigW/2,340-lift,bigW,base-340+lift);
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=4;
    ctx.strokeRect(smX-smW/2-2,240,smW+4,base-238); ctx.strokeRect(bigX-bigW/2-2,200,bigW+4,base-198); ctx.strokeRect(smX-smW/2-2,base-42,bigX-smX,44);
    // pistons
    ctx.fillStyle='#555'; ctx.fillRect(smX-smW/2,288+smDrop,smW,12); ctx.fillRect(bigX-bigW/2,328-lift,bigW,12);
    // pressure dots
    ctx.fillStyle='rgba(255,255,255,.6)';
    for(let i=0;i<40;i++){ const x=(i*97)%(bigX+bigW/2-smX)+smX, y=base-20+Math.sin(s.t*3+i)*8; ctx.beginPath(); ctx.arc(x,y,2,0,7); ctx.fill(); }
    // hand
    U.arrow(ctx,smX,220+smDrop,smX,284+smDrop,s.p.F>200?'#c0392b':'#e8573f',5);
    U.text(ctx,'F₁ = '+s.p.F+' N',smX,206,{align:'center',size:15});
    U.text(ctx,'A₁ = 0.01 m²',smX,base+24,{align:'center',size:13,color:'#6b6280'});
    U.text(ctx,'A₂ = '+s.p.A.toFixed(2)+' m²',bigX,base+24,{align:'center',size:13,color:'#6b6280'});
    // car
    const cy=326-lift;
    ctx.fillStyle='#3a6fd8'; U.rr(ctx,bigX-90,cy-54,180,40,12); ctx.fill(); U.rr(ctx,bigX-50,cy-84,100,34,10); ctx.fill();
    ctx.fillStyle='#bfe3ff'; ctx.fillRect(bigX-40,cy-78,36,22); ctx.fillRect(bigX+4,cy-78,36,22);
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(bigX-55,cy-14,14,0,7); ctx.arc(bigX+55,cy-14,14,0,7); ctx.fill();
    U.text(ctx,'14,700 N',bigX,cy-94,{align:'center',size:13,bg:'#fff'});
    const F2=s.p.F*s.p.A/0.01; U.arrow(ctx,bigX+bigW/2+30,cy+60,bigX+bigW/2+30,cy+60-Math.min(170,F2/100),F2>=14700?'#2f8f6b':'#c0392b',5,'F₂ = '+U.f(F2,0)+' N');
    // pit limit
    ctx.strokeStyle='rgba(192,57,43,.5)'; ctx.setLineDash([6,6]); ctx.lineWidth=2; const lw=60+Math.sqrt(1.2)*300; ctx.strokeRect(bigX-lw/2,195,lw,250); ctx.setLineDash([]);
    U.text(ctx,'pit limit 1.2 m²',bigX+lw/2-4,190,{align:'right',size:11,color:'#c0392b'});
  }
});

/* 9. Bernoulli — Take Off */
addGame({
  id:'bernoulli', cat:'fluid', icon:'✈️', title:'Take Off!', law:"Bernoulli's Principle",
  chapter:'NCERT Class 11 Ch. 10 · NGSS HS-PS2-1',
  mission:'Design the wing and choose your take-off speed. The 1200 kg plane needs <b>lift ≥ 11,760 N</b>, and the runway is only <b>400 m</b> long (you reach about 49 m/s by the end). Get airborne before the runway ends!',
  hint:'A more curved wing makes air rush faster over the top. <b>Faster air = lower pressure.</b> Higher pressure underneath pushes the wing up. Watch the streamlines in the wing view.',
  learned:'Where a fluid flows <b>faster, its pressure is lower</b>. Air over a curved wing moves faster than air under it, so pressure below is higher and the wing is pushed up. Lift grows with speed² — that\'s why planes need a long runway.',
  formula:'P + ½ρv² = constant   →   Lift ≈ ½ρ(v<sub>top</sub>² − v<sub>bottom</sub>²)·A',
  controls:[{id:'k',label:'Wing curve (top-air speed ÷ bottom)',min:1,max:1.3,step:0.01,value:1.1,unit:'×'},{id:'vr',label:'Pull-up speed',min:20,max:70,step:1,value:35,unit:' m/s'}],
  buttons:[{id:'go',label:'🛫 Start take-off'},{id:'reset',label:'↺ Reset',sec:true}],
  lift(k,v){ return 0.5*1.2*(k*k-1)*v*v*16; },
  init(s){ s.data={x:0,v:0,alt:0,run:false,state:'ground'}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.run && !s.done){ s.attempt(); this.init(s); d=s.data; d.run=true; d.k=s.p.k; d.vr=s.p.vr; }
    if(id==='reset') this.init(s); },
  update(s,dt){
    const d=s.data, h=dt*2.5;
    if(d.run && !d.end){
      if(d.state==='ground'){ d.v+=3*h; d.x+=d.v*h;
        if(d.v>=d.vr){ const L=this.lift(d.k,d.v);
          if(L>=11760){ d.state='air'; Theme.emit(40+Math.min(d.x,450)*2,420,{n:30,angle:Math.PI,spread:1.2,speed:160,life:1,shape:'smoke',colors:['#e9eef7'],size:8,glow:false}); s.toast('LIFT-OFF! ✈️',true); }
          else if(!d.warned){ d.warned=true; s.say('At '+d.vr+' m/s the lift was only <b>'+L.toFixed(0)+' N</b> — less than the weight (11,760 N). More wing curve or more speed!'); }
        }
        if(d.x>=400 && d.state==='ground'){ d.end=true; s.toast('Ran out of runway!'); if(!d.warned) s.say('Your pull-up speed ('+d.vr+' m/s) is faster than you can reach on 400 m (≈49 m/s). Use a more curved wing so you can lift off slower.'); }
      } else { d.v+=1*h; d.x+=d.v*h; d.alt+=12*h; if(d.alt>80){ d.end=true; s.win(); } }
    }
    const v=d.run?d.v:s.p.vr, k=d.run?d.k:s.p.k, L=this.lift(k,v);
    s.readout('<span class="k">Speed under wing:</span> '+U.f(v,1)+' m/s<br><span class="k">Speed over wing:</span> '+U.f(k*v,1)+' m/s<br><span class="k">Pressure difference ½ρ(v<sub>top</sub>²−v<sub>bot</sub>²):</span> '+U.f(0.6*(k*k-1)*v*v,0)+' Pa<br><span class="k">Lift (wing area 16 m²):</span> <b>'+U.f(L,0)+' N</b> vs weight 11,760 N'+(d.run?'':' (at pull-up speed)')+'<br><span class="k">Runway used:</span> '+U.f(Math.min(400,d.x),0)+' / 400 m');
  },
  draw(ctx,s){
    const d=s.data; U.sky(ctx);
    ctx.fillStyle='#7fbf5f'; ctx.fillRect(0,420,W,100);
    ctx.fillStyle='#555'; ctx.fillRect(40,430,800,30); ctx.fillStyle='#fff'; for(let x=60;x<840;x+=50) ctx.fillRect(x,443,26,4);
    ctx.fillStyle='#c0392b'; ctx.fillRect(838,425,8,40); U.text(ctx,'END',842,485,{align:'center',size:12,color:'#c0392b'});
    for(let m=0;m<=400;m+=100) U.text(ctx,m+' m',40+m*2,505,{align:'center',size:11,color:'#2b2340'});
    // plane
    const px=40+Math.min(d.x,450)*2, py=420-d.alt*3.2;
    ctx.save(); ctx.translate(px,py); if(d.state==='air') ctx.rotate(-0.15);
    ctx.fillStyle='#f2f2f2'; U.rr(ctx,-70,-22,90,20,10); ctx.fill(); ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(-70,-22); ctx.lineTo(-84,-48); ctx.lineTo(-58,-22); ctx.fill();
    ctx.fillStyle='#3a6fd8'; ctx.beginPath(); ctx.ellipse(-28,-10,26,5,0,0,7); ctx.fill();
    ctx.fillStyle='#9fd3ff'; ctx.fillRect(4,-18,10,7);
    if(d.state!=='air'){ ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(-40,0,5,0,7); ctx.arc(8,0,5,0,7); ctx.fill(); }
    ctx.restore();
    // wing cross-section inset
    const ix=470, iy=40, iw=460, ih=250;
    ctx.fillStyle='rgba(255,255,255,.93)'; U.rr(ctx,ix,iy,iw,ih,14); ctx.fill();
    U.text(ctx,'Wing view (side)',ix+14,iy+24,{size:14});
    const k=d.run?d.k:s.p.k, cx=ix+iw/2, cy=iy+150, curve=(k-1)*260+8;
    // streamlines
    const sp=(d.run?Math.max(8,d.v):30);
    for(let row=0;row<4;row++){
      const top=row<2, yy=top? cy-curve-22-row*22 : cy+18+(row-2)*22;
      ctx.fillStyle=top?'#e8573f':'#3a6fd8';
      const speed=(top?k:1)*sp*3;
      for(let i=0;i<14;i++){ const x=ix+20+((i*34+s.t*speed)%(iw-40)); const bump= top? -Math.max(0,Math.sin((x-(cx-140))/280*Math.PI))*curve*(row?0.5:0.85) : 0;
        ctx.beginPath(); ctx.arc(x,yy+bump+ (top?curve:0),2.4,0,7); ctx.fill(); }
    }
    // airfoil
    ctx.fillStyle='#2b2340'; ctx.beginPath(); ctx.moveTo(cx-140,cy);
    ctx.bezierCurveTo(cx-100,cy-curve*1.4,cx+40,cy-curve*1.2,cx+140,cy+4); ctx.bezierCurveTo(cx+40,cy+12,cx-100,cy+14,cx-140,cy); ctx.fill();
    U.text(ctx,'fast air → LOW pressure',cx,iy+48,{align:'center',size:13,color:'#e8573f'});
    U.text(ctx,'slow air → HIGH pressure',cx,iy+ih-14,{align:'center',size:13,color:'#3a6fd8'});
    const L=this.lift(k,d.run?d.v:s.p.vr);
    U.arrow(ctx,cx,cy+50,cx,cy+50-Math.min(110,L/120),L>=11760?'#2f8f6b':'#f2b632',5,'lift');
  }
});

/* 10. Ideal gas law — Piston Elevator */
addGame({
  id:'gaslaw', cat:'fluid', icon:'🎈', title:'Piston Elevator', law:'Ideal Gas Law',
  chapter:'NCERT Class 11 Ch. 13 (Kinetic Theory) · NGSS HS-PS3-2',
  mission:'A gas-powered elevator must lift a package to the shelf at exactly <b>10.0 L</b> (±0.25 L). Heat or cool the gas and add weights. The package already presses down with 140 kPa; each weight adds 20 kPa. Then hit <b>Deliver</b>.',
  hint:'Hot gas molecules move faster and hit the piston harder → gas expands. More weight squeezes the gas → it shrinks. Watch the PV/T number — it never changes!',
  learned:'For a gas: <b>hotter → expands</b> (Charles\'s law), <b>more pressure → shrinks</b> (Boyle\'s law). Both are one rule: PV/T stays constant for a fixed amount of gas. The molecules\' speed IS the temperature.',
  formula:'P·V = n·R·T',
  controls:[{id:'T',label:'Gas temperature T',min:200,max:600,step:10,value:300,unit:' K'},{id:'w',label:'Extra weights',min:0,max:5,step:1,value:0,unit:' × 20 kPa'}],
  buttons:[{id:'go',label:'📦 Deliver'}],
  vol(s){ const P=140+20*s.p.w; return {P,V:0.5*8.314*s.p.T/P}; },
  init(s){ s.data={Vd:this.vol(s).V, parts:Array.from({length:46},()=>({x:Math.random(),y:Math.random(),a:Math.random()*6.28}))}; },
  action(s,id){
    if(id==='go' && !s.done){ const {V}=this.vol(s);
      if(Math.abs(s.data.Vd-V)>0.2){ s.toast('Wait for the piston to settle',null); return; }
      if(Math.abs(V-10)<=0.25){ s.data.deliver=0.01; s.toast('DELIVERED! 📦',true); s.win(); }
      else { s.toast(V<10?'Too low!':'Too high!'); s.say('Volume is <b>'+V.toFixed(2)+' L</b>. Using V = nRT/P: with P = '+(140+20*s.p.w)+' kPa you need T = 10 × P / (0.5×8.314) ≈ <b>'+(10*(140+20*s.p.w)/4.157).toFixed(0)+' K</b>.'); }
    }
  },
  update(s,dt){
    const d=s.data, {P,V}=this.vol(s); d.Vd+=(V-d.Vd)*Math.min(1,dt*2.5);
    if(d.deliver) d.deliver=Math.min(1,d.deliver+dt);
    const sp=Math.sqrt(s.p.T)/14; d.parts.forEach(p=>{ p.x+=Math.cos(p.a)*sp*dt; p.y+=Math.sin(p.a)*sp*dt; if(p.x<0||p.x>1){p.a=Math.PI-p.a; p.x=U.clamp(p.x,0,1);} if(p.y<0||p.y>1){p.a=-p.a; p.y=U.clamp(p.y,0,1);} });
    s.readout('<span class="k">Pressure P:</span> 140 + '+(20*s.p.w)+' = <b>'+P+' kPa</b><br><span class="k">Temperature T:</span> <b>'+s.p.T+' K</b> ('+(s.p.T-273)+' °C)<br><span class="k">Volume V = nRT/P:</span> <b>'+U.f(V,2)+' L</b> (target 10.0)<br><span class="k">PV/T:</span> '+U.f(P*V/s.p.T,2)+' ← never changes (= nR)');
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    const cx=380, cw=220, base=480, sc=24, top=base-d.Vd*sc;
    // shelf
    const shelfY=base-10*sc;
    ctx.fillStyle='#8b5a2b'; ctx.fillRect(cx+cw/2+4,shelfY-8,260,14); ctx.fillStyle='rgba(47,143,107,.25)'; ctx.fillRect(cx-cw/2,base-10.25*sc,cw,0.5*sc);
    U.text(ctx,'shelf (10.0 L)',cx+cw/2+140,shelfY+28,{align:'center',size:13});
    // cylinder
    const hot=(s.p.T-200)/400; ctx.fillStyle='rgba('+(120+hot*135|0)+','+(170-hot*60|0)+','+(255-hot*180|0)+',.35)'; ctx.fillRect(cx-cw/2,top,cw,base-top);
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(cx-cw/2-3,40); ctx.lineTo(cx-cw/2-3,base+3); ctx.lineTo(cx+cw/2+3,base+3); ctx.lineTo(cx+cw/2+3,40); ctx.stroke();
    for(let l=0;l<=18;l+=2){ const y=base-l*sc; ctx.fillStyle='#6b6280'; ctx.fillRect(cx-cw/2-14,y-1,8,2); U.text(ctx,l+' L',cx-cw/2-20,y+4,{size:11,align:'right',color:'#6b6280'}); }
    // molecules
    d.parts.forEach(p=>{ ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.arc(cx-cw/2+8+p.x*(cw-16),top+8+p.y*Math.max(1,base-top-16),4,0,7); ctx.fill(); });
    // piston + package + weights
    ctx.fillStyle='#555'; ctx.fillRect(cx-cw/2,top-16,cw,16);
    const pkX=cx-30+(d.deliver||0)*230;
    ctx.fillStyle='#c79a5b'; ctx.fillRect(pkX,top-62-(d.deliver?0:0),60,46); ctx.strokeStyle='#8b5a2b'; ctx.lineWidth=2; ctx.strokeRect(pkX,top-62,60,46); ctx.beginPath(); ctx.moveTo(pkX+30,top-62); ctx.lineTo(pkX+30,top-16); ctx.stroke();
    for(let i=0;i<s.p.w;i++){ ctx.fillStyle='#444'; U.rr(ctx,cx-cw/2+8+(i%2)*30,top-30-Math.floor(i/2)*16-(i>=0?0:0),26,14,3); ctx.fill(); U.text(ctx,'20',cx-cw/2+21+(i%2)*30,top-19-Math.floor(i/2)*16,{size:9,color:'#fff',align:'center'}); }
    // flame / ice
    if(s.p.T>320){ for(let i=0;i<5;i++){ ctx.fillStyle='rgba(255,'+(120+i*20)+',40,.9)'; ctx.beginPath(); ctx.ellipse(cx-80+i*40,base+20,8,10+Math.random()*(s.p.T-300)/30,0,0,7); ctx.fill(); } }
    if(s.p.T<260) U.text(ctx,'❄️ ❄️ ❄️ ❄️',cx,base+30,{align:'center',size:16});
    // gauge
    ctx.fillStyle='rgba(255,255,255,.9)'; U.rr(ctx,700,40,230,110,12); ctx.fill();
    U.text(ctx,'Molecule speed',716,66,{size:13});
    ctx.fillStyle='#eee'; ctx.fillRect(716,78,196,14); ctx.fillStyle='#e8573f'; ctx.fillRect(716,78,196*Math.sqrt(s.p.T/600),14);
    U.text(ctx,'∝ √T  (hotter = faster)',716,112,{size:12,color:'#6b6280'});
    U.text(ctx,'V = '+U.f(d.Vd,2)+' L',716,138,{size:18,font:'Baloo 2'});
  }
});

/* 11. Thermodynamics — Steam Engine */
addGame({
  id:'thermo', cat:'fluid', icon:'🚂', title:'Steam Engine', law:'Laws of Thermodynamics',
  chapter:'NCERT Class 11 Ch. 12 (Thermodynamics) · NGSS HS-PS3-4',
  mission:'Each cycle your engine takes <b>1000 J of heat</b> from the boiler. The train needs <b>at least 450 J of work</b> per cycle. The boiler is only safe up to <b>600 K</b>, and river water can cool down to 290 K. Set the hot and cold temperatures, then run!',
  hint:'Watch the energy bars: heat in = work out + heat thrown away. Try setting the cold side equal to the hot side — what happens? An engine only works when heat can flow from <b>hot to cold</b>.',
  learned:'<b>1st law:</b> energy is never created or destroyed — heat in = work done + heat out. <b>2nd law:</b> heat flows from hot to cold, and no engine can turn ALL heat into work; the best possible efficiency is 1 − T<sub>cold</sub>/T<sub>hot</sub>. A bigger temperature gap = a better engine.',
  formula:'Q<sub>in</sub> = W + Q<sub>out</sub>     η<sub>max</sub> = 1 − T<sub>c</sub> / T<sub>h</sub>',
  controls:[{id:'Th',label:'Boiler (hot) T<sub>h</sub>',min:350,max:700,step:10,value:450,unit:' K'},{id:'Tc',label:'Cooler (cold) T<sub>c</sub>',min:290,max:400,step:5,value:350,unit:' K'}],
  buttons:[{id:'go',label:'🔥 Run engine'}],
  calc(s){ const e=Math.max(0,1-s.p.Tc/s.p.Th); return {e,W:1000*e,Q:1000*(1-e)}; },
  init(s){ s.data={ang:0,boom:0}; },
  action(s,id){
    if(id==='go' && !s.done){ s.attempt(); const {e,W}=this.calc(s);
      if(s.p.Th>600){ s.data.boom=1; Theme.emit(140,210,{n:70,colors:['#ffe08a', '#ffb347', '#ff4f2d'],speed:420,life:1,size:4}); s.toast('BOILER BURST! 💥'); s.say('600 K is the safety limit. Keep the boiler at 600 K or less and make the <b>cold side colder</b> instead.'); return; }
      if(W>=450){ s.toast('FULL STEAM AHEAD! 🚂',true); s.data.running=true; s.win(); }
      else { s.toast('Only '+W.toFixed(0)+' J of work'); s.say('Efficiency η = 1 − '+s.p.Tc+'/'+s.p.Th+' = <b>'+(e*100).toFixed(1)+'%</b>. You need 45%. That means T<sub>c</sub>/T<sub>h</sub> ≤ 0.55 — widen the temperature gap!'); }
    }
  },
  update(s,dt){
    const d=s.data, c=this.calc(s); d.ang+=dt*c.W/80; d.boom=Math.max(0,d.boom-dt*.6);
    s.readout('<span class="k">Max efficiency η = 1 − T<sub>c</sub>/T<sub>h</sub>:</span> <b>'+U.f(c.e*100,1)+'%</b><br><span class="k">Heat in Q<sub>in</sub>:</span> 1000 J<br><span class="k">Work out W:</span> <b>'+U.f(c.W,0)+' J</b> (need 450)<br><span class="k">Heat dumped Q<sub>out</sub>:</span> '+U.f(c.Q,0)+' J<br><span class="k">Check 1st law:</span> '+U.f(c.W,0)+' + '+U.f(c.Q,0)+' = 1000 ✓');
  },
  draw(ctx,s){
    const d=s.data, c=this.calc(s); U.lab(ctx); if(Math.random()<c.W/1400) Theme.emit(480,128,{n:1,angle:-Math.PI/2,spread:.7,speed:70,life:1.6,drag:.5,shape:'smoke',colors:['#ffffff'],size:9,glow:false});
    const hot=(s.p.Th-350)/350, cold=(400-s.p.Tc)/110;
    // boiler
    ctx.fillStyle='rgb('+(200+55*hot|0)+','+(90-50*hot|0)+',50)'; U.rr(ctx,40,90,200,240,20); ctx.fill();
    U.text(ctx,'HOT  '+s.p.Th+' K',140,80,{align:'center',size:16});
    for(let i=0;i<6;i++){ ctx.fillStyle='rgba(255,'+(160+i*10)+',60,.9)'; ctx.beginPath(); ctx.ellipse(70+i*30,350,9,14+Math.random()*10,0,0,7); ctx.fill(); }
    if(s.p.Th>600){ U.text(ctx,'⚠ over 600 K!',140,220,{align:'center',size:16,color:'#fff'}); }
    // cooler
    ctx.fillStyle='rgb(60,'+(120+80*cold|0)+','+(200+55*cold|0)+')'; U.rr(ctx,720,90,200,240,20); ctx.fill();
    U.text(ctx,'COLD  '+s.p.Tc+' K',820,80,{align:'center',size:16});
    // heat flow particles
    for(let i=0;i<12;i++){ const p=((s.t*0.4+i/12)%1); const x=240+p*480, y=200+Math.sin(p*9+i)*30;
      const w=p<0.5?1:(1-c.e); ctx.fillStyle='rgba(232,87,63,'+(0.8*w)+')'; ctx.beginPath(); ctx.arc(x,y,6,0,7); ctx.fill(); }
    // engine wheel
    const ex=480, ey=210;
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=8; ctx.beginPath(); ctx.arc(ex,ey,70,0,7); ctx.stroke();
    ctx.lineWidth=5; for(let i=0;i<6;i++){ const a=d.ang+i*Math.PI/3; ctx.beginPath(); ctx.moveTo(ex,ey); ctx.lineTo(ex+Math.cos(a)*68,ey+Math.sin(a)*68); ctx.stroke(); }
    ctx.fillStyle='#f2b632'; ctx.beginPath(); ctx.arc(ex,ey,12,0,7); ctx.fill();
    U.text(ctx,'ENGINE',ex,ey+100,{align:'center',size:14});
    if(d.boom>0){ ctx.fillStyle='rgba(255,140,40,'+d.boom+')'; ctx.beginPath(); ctx.arc(140,200,160*(1.2-d.boom),0,7); ctx.fill(); }
    // energy bars (Sankey-ish)
    const bx=120, by=420, bw=720;
    ctx.fillStyle='#e8573f'; ctx.fillRect(bx,by,bw,22); U.text(ctx,'Heat in: 1000 J',bx+8,by+16,{color:'#fff',size:13});
    ctx.fillStyle='#2f8f6b'; ctx.fillRect(bx,by+30,bw*c.e,22); ctx.fillStyle='#3a8bd8'; ctx.fillRect(bx+bw*c.e,by+30,bw*(1-c.e),22);
    if(c.e>0.12) U.text(ctx,'Work '+U.f(c.W,0)+' J',bx+8,by+46,{color:'#fff',size:13});
    U.text(ctx,'Wasted heat '+U.f(c.Q,0)+' J',bx+bw-8,by+46,{color:'#fff',size:13,align:'right'});
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.setLineDash([5,4]); ctx.beginPath(); ctx.moveTo(bx+bw*.45,by-6); ctx.lineTo(bx+bw*.45,by+58); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'goal 450 J',bx+bw*.45,by+74,{align:'center',size:12});
  }
});
