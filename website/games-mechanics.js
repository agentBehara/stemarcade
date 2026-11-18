/* ================= MOTION & FORCES ================= */

/* 1. Newton's laws — Space Dock */
addGame({
  id:'newton', cat:'mech', icon:'🚀', title:'Space Dock', law:"Newton's Laws of Motion",
  chapter:'NCERT Class 9 Ch. 9 · Class 11 Ch. 5 · NGSS HS-PS2-1',
  mission:'Fly your cargo ship to the space station and <b>dock gently — slower than 0.3 m/s</b>. Hold a thruster button to fire it. Careful: in space nothing slows you down!',
  hint:'Give a short push with <b>Thrust right ▶</b>, then let go. Does the ship stop when the engine stops? 🤔',
  learned:'<b>1st law:</b> a moving object keeps moving until a force stops it — the ship coasted with engines off.<br><b>2nd law:</b> a heavier ship speeds up more slowly with the same force.<br><b>3rd law:</b> the engine pushes gas backward, so the gas pushes the ship forward.',
  formula:'F = m·a      action = − reaction',
  controls:[{id:'m',label:'Ship + cargo mass',min:1000,max:4000,step:500,value:2000,unit:' kg'}],
  buttons:[{id:'left',label:'◀ Thrust left',hold:true},{id:'right',label:'Thrust right ▶',hold:true},{id:'reset',label:'↺ Restart',sec:true}],
  init(s){ s.data={x:5,v:0,fuel:100,a:0,f:0,coastNote:false}; },
  action(s,id){ if(id==='reset'){ s.attempt(); this.init(s); } },
  update(s,dt){
    const d=s.data; if(s.done) return;
    let f=0; const F=2000;
    if(d.fuel>0){ if(s.held.right) f+=F; if(s.held.left) f-=F; }
    if(f!==0) d.fuel=Math.max(0,d.fuel-12*dt);
    d.f=f; if(f!==0 && Math.random()<.9){ const px=60+d.x*10; Theme.emit(f>0?px-36:px+26,270,{n:2,angle:f>0?Math.PI:0,spread:.5,speed:170,life:.45,colors:['#ffe08a', '#ffb347', '#ff4f2d'],size:4}); } d.a=f/s.p.m; d.v+=d.a*dt; d.x+=d.v*dt;
    if(f===0 && Math.abs(d.v)>0.2 && !d.coastNote){ d.coastNote=true; s.say('See? The engine is <b>off</b> but the ship keeps moving at the same speed. That\'s <b>Newton\'s 1st law</b> (inertia). To stop, you need a force the other way — fire <b>◀ Thrust left</b> before you arrive.'); }
    if(d.x<0){ d.x=0; d.v=0; }
    if(d.x>=80){
      if(Math.abs(d.v)<0.3){ d.x=80; d.v=0; s.toast('DOCKED! 🎉',true); s.win(); }
      else { s.toast('CRASH! '+d.v.toFixed(2)+' m/s'); s.attempt(); s.say('You hit the station at <b>'+d.v.toFixed(2)+' m/s</b>. Fire the opposite thruster <i>before</i> you arrive to slow down. Heavier ship? It takes longer to stop (2nd law: a = F/m).'); this.init(s); }
    }
    s.readout('<span class="k">Distance to dock:</span> '+U.f(80-d.x)+' m<br><span class="k">Speed v:</span> <b>'+U.f(d.v,2)+' m/s</b><br><span class="k">Thrust force F:</span> '+d.f+' N<br><span class="k">Acceleration a = F/m:</span> '+d.f+' / '+s.p.m+' = <b>'+U.f(d.a,2)+' m/s²</b><br><span class="k">Fuel:</span> '+U.f(d.fuel,0)+'%');
  },
  draw(ctx,s){
    const d=s.data; U.space(ctx,s.t);
    const px=x=>60+x*10, y=270;
    // station
    ctx.fillStyle='#8e98b8'; ctx.fillRect(px(80)+30,150,140,240); ctx.fillStyle='#6b7596'; ctx.fillRect(px(80)+10,240,30,60);
    ctx.fillStyle='#3a8bd8'; for(let i=0;i<5;i++) ctx.fillRect(px(80)+48+i*22,170,14,40);
    ctx.fillStyle='#ffd23f'; ctx.fillRect(px(80)+6,262,6,16);
    U.text(ctx,'STATION',px(80)+100,140,{color:'#cfd6f0',align:'center',size:13});
    // dock zone
    ctx.strokeStyle='rgba(255,210,63,.5)'; ctx.setLineDash([6,6]); ctx.beginPath(); ctx.moveTo(px(80),180); ctx.lineTo(px(80),360); ctx.stroke(); ctx.setLineDash([]);
    // ruler
    for(let m=0;m<=80;m+=10){ U.text(ctx,(80-m)+' m',px(m),470,{color:'#9aa3c7',size:11,align:'center'}); ctx.fillStyle='#9aa3c7'; ctx.fillRect(px(m)-1,450,2,8); }
    // ship
    const x=px(d.x)-30;
    ctx.save(); ctx.translate(x,y);
    if(d.f>0){ ctx.fillStyle='#ff8c32'; ctx.beginPath(); ctx.moveTo(-6,-10); ctx.lineTo(-30-Math.random()*16,0); ctx.lineTo(-6,10); ctx.fill(); }
    if(d.f<0){ ctx.fillStyle='#ff8c32'; ctx.beginPath(); ctx.moveTo(56,-8); ctx.lineTo(78+Math.random()*16,0); ctx.lineTo(56,8); ctx.fill(); }
    ctx.fillStyle='#e9ecf5'; U.rr(ctx,-6,-18,52,36,10); ctx.fill();
    ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(46,-14); ctx.lineTo(62,0); ctx.lineTo(46,14); ctx.fill();
    ctx.fillStyle='#4aa3df'; ctx.beginPath(); ctx.arc(30,-2,7,0,7); ctx.fill();
    ctx.fillStyle='#c9a227'; ctx.fillRect(2,-12,18,24);
    ctx.restore();
    // force arrows (3rd law)
    if(d.f!==0){
      const dir=Math.sign(d.f), cx=px(d.x);
      U.arrow(ctx,cx,y-40,cx+dir*70,y-40,'#5ee08a',4,'ship pushed');
      U.arrow(ctx,cx-dir*40,y+40,cx-dir*110,y+40,'#ff8c32',4,'gas pushed');
    }
    // speedometer
    ctx.fillStyle='rgba(255,255,255,.1)'; U.rr(ctx,20,20,210,60,12); ctx.fill();
    U.text(ctx,'SPEED',34,44,{color:'#9aa3c7',size:12});
    U.text(ctx,U.f(d.v,2)+' m/s',34,70,{color:Math.abs(d.v)<0.3?'#5ee08a':'#ffb347',size:24,font:'Baloo 2'});
    U.text(ctx,'dock below 0.3',140,44,{color:'#9aa3c7',size:11});
    ctx.fillStyle='rgba(255,255,255,.15)'; ctx.fillRect(250,30,160,14); ctx.fillStyle=d.fuel>25?'#5ee08a':'#ff6b5b'; ctx.fillRect(250,30,1.6*d.fuel,14);
    U.text(ctx,'FUEL',250,62,{color:'#9aa3c7',size:12});
  }
});

/* 2. F = ma, kinematics — Rocket Car Relay */
addGame({
  id:'fma', cat:'mech', icon:'🏎️', title:'Rocket Car Relay', law:'Force, Mass, Acceleration & Velocity',
  chapter:'NCERT Class 9 Ch. 8–9 · Class 11 Ch. 3 · NGSS HS-PS2-1',
  mission:'Your teammate is waiting at the 100 m line and will grab the baton at <b>exactly 10.0 seconds</b> (±0.3 s). Pick the rocket force and the car mass so your car arrives right on time.',
  hint:'Bigger force → faster speed-up. Heavier car → slower speed-up. Try a run and watch the <b>speed-time graph</b> — it\'s a straight line! Why?',
  learned:'A constant force gives a constant <b>acceleration</b> a = F/m. Speed grows steadily (v = a·t) and distance grows even faster (d = ½·a·t²). To cover 100 m in 10 s you need a = 2 m/s² — any F and m with F/m = 2 works!',
  formula:'a = F/m    v = a·t    d = ½·a·t²',
  controls:[{id:'F',label:'Rocket force F',min:500,max:6000,step:250,value:3000,unit:' N'},{id:'m',label:'Car mass m',min:500,max:3000,step:250,value:1000,unit:' kg'}],
  buttons:[{id:'go',label:'🏁 GO!'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={x:0,v:0,t:0,run:false,pts:[],fin:null}; },
  action(s,id){
    if(id==='go' && !s.data.run && !s.done){ s.attempt(); this.init(s); s.data.run=true; }
    if(id==='reset') this.init(s);
  },
  update(s,dt){
    const d=s.data, a=s.p.F/s.p.m;
    if(d.run){
      const h=dt*1.5; d.v+=a*h; d.x+=d.v*h; d.t+=h; if(Math.random()<.9){ const ex=60+d.x*8.2-56; Theme.emit(ex,380,{n:2,angle:Math.PI,spread:.35,speed:220,life:.35,colors:['#ffe08a', '#ffb347', '#ff4f2d'],size:3}); if(Math.random()<.3) Theme.emit(ex-10,382,{n:1,angle:Math.PI,spread:.6,speed:60,life:1,shape:'smoke',colors:['#cfd6e6'],size:6,glow:false}); }
      if(!d.pts.length || d.t-d.pts[d.pts.length-1][0]>0.08) d.pts.push([d.t,d.v]);
      if(d.x>=100){ // interpolate finish time
        d.run=false; d.fin=Math.sqrt(200/a); d.x=100;
        if(Math.abs(d.fin-10)<=0.3){ s.toast('PERFECT HANDOFF! '+d.fin.toFixed(2)+' s',true); s.win(); }
        else { s.toast((d.fin<10?'Too early! ':'Too late! ')+d.fin.toFixed(2)+' s'); s.say('You arrived at <b>'+d.fin.toFixed(2)+' s</b>. Your acceleration was a = F/m = '+s.p.F+'/'+s.p.m+' = <b>'+a.toFixed(2)+' m/s²</b>. Using d = ½·a·t², to cover 100 m in 10 s you need a = 2×100/10² = <b>2 m/s²</b>.'); }
      }
      if(d.t>25){ d.run=false; s.toast('Too slow!'); }
    }
    s.readout('<span class="k">a = F/m =</span> '+s.p.F+' / '+s.p.m+' = <b>'+a.toFixed(2)+' m/s²</b><br><span class="k">Time:</span> '+U.f(d.t,2)+' s<br><span class="k">Speed v = a·t:</span> '+U.f(d.v,1)+' m/s<br><span class="k">Distance:</span> '+U.f(d.x,1)+' m'+(d.fin?'<br><b>Finish time: '+d.fin.toFixed(2)+' s</b>':''));
  },
  draw(ctx,s){
    const d=s.data; U.sky(ctx);
    ctx.fillStyle='#5aa845'; ctx.fillRect(0,330,W,190);
    ctx.fillStyle='#555'; ctx.fillRect(0,350,W,90); ctx.strokeStyle='#fff'; ctx.setLineDash([24,18]); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(0,395); ctx.lineTo(W,395); ctx.stroke(); ctx.setLineDash([]);
    const px=x=>60+x*8.2;
    for(let m=0;m<=100;m+=10){ ctx.fillStyle='#fff'; ctx.fillRect(px(m)-1,440,2,10); U.text(ctx,m+' m',px(m),468,{align:'center',size:12,color:'#fff'}); }
    // finish & teammate
    ctx.fillStyle='#fff'; for(let i=0;i<9;i++){ ctx.fillStyle=i%2?'#222':'#fff'; ctx.fillRect(px(100)-4,350+i*10,8,10); }
    const tx=px(100)+30; ctx.fillStyle='#2f8f6b'; ctx.beginPath(); ctx.arc(tx,300,12,0,7); ctx.fill(); ctx.fillRect(tx-8,312,16,30);
    U.text(ctx,'Ready at 10.0 s!',tx,280,{align:'center',size:13,bg:'#fff'});
    // car
    const cx=px(d.x);
    if(d.run){ ctx.fillStyle='#ff8c32'; ctx.beginPath(); ctx.moveTo(cx-52,372); ctx.lineTo(cx-80-Math.random()*20,380); ctx.lineTo(cx-52,388); ctx.fill(); }
    ctx.fillStyle='#e8573f'; U.rr(ctx,cx-55,360,60,26,8); ctx.fill();
    ctx.fillStyle='#9fd3ff'; ctx.fillRect(cx-28,364,18,10);
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(cx-42,388,8,0,7); ctx.arc(cx-8,388,8,0,7); ctx.fill();
    if(d.run) U.arrow(ctx,cx-25,345,cx-25+Math.min(120,s.p.F/40),345,'#e8573f',4,'F');
    // v-t graph
    const gx=560,gy=30,gw=370,gh=200;
    ctx.fillStyle='rgba(255,255,255,.92)'; U.rr(ctx,gx-40,gy-10,gw+60,gh+50,12); ctx.fill();
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(gx,gy); ctx.lineTo(gx,gy+gh); ctx.lineTo(gx+gw,gy+gh); ctx.stroke();
    U.text(ctx,'speed (m/s)',gx-34,gy+4,{size:11,color:'#6b6280'}); U.text(ctx,'time (s)',gx+gw-40,gy+gh+30,{size:11,color:'#6b6280'});
    const tx_=t=>gx+t/15*gw, vy_=v=>gy+gh-v/40*gh;
    for(let t=0;t<=15;t+=5){ U.text(ctx,t,tx_(t),gy+gh+16,{size:11,align:'center',color:'#6b6280'}); }
    for(let v=0;v<=40;v+=20){ U.text(ctx,v,gx-6,vy_(v)+4,{size:11,align:'right',color:'#6b6280'}); }
    ctx.strokeStyle='rgba(47,143,107,.6)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(tx_(10),gy); ctx.lineTo(tx_(10),gy+gh); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'10 s',tx_(10)+4,gy+12,{size:11,color:'#2f8f6b'});
    ctx.strokeStyle='#e8573f'; ctx.lineWidth=3; ctx.beginPath(); d.pts.forEach((p,i)=>i?ctx.lineTo(tx_(p[0]),vy_(p[1])):ctx.moveTo(tx_(p[0]),vy_(p[1]))); ctx.stroke();
    // clock
    ctx.fillStyle='rgba(255,255,255,.92)'; U.rr(ctx,20,20,170,56,12); ctx.fill();
    U.text(ctx,'⏱ '+U.f(d.fin||d.t,2)+' s',36,58,{size:26,font:'Baloo 2'});
  }
});

/* 3. Conservation of momentum — Space Rescue */
addGame({
  id:'momentum', cat:'mech', icon:'👩‍🚀', title:'Space Rescue', law:'Conservation of Momentum',
  chapter:'NCERT Class 9 Ch. 9 · Class 11 Ch. 5 · NGSS HS-PS2-2',
  mission:'Your safety line snapped! You (80 kg) are floating 20 m from the ship with only <b>30 seconds of oxygen</b>. The only way back: <b>throw your toolbox away from the ship</b>. Reach the ship in time — but slower than 1.5 m/s or you\'ll crash into it.',
  hint:'There\'s nothing to push against in space… except the toolbox. When you throw it right, which way do <b>you</b> move? How fast depends on its mass × throw speed.',
  learned:'Before the throw, total momentum = 0. After, the box\'s momentum (m·v) and yours (M·V) must still add to zero — so you fly backward. This is how rockets work: they throw gas out the back!',
  formula:'m·v + M·V = 0   →   V = m·v / M',
  controls:[{id:'m',label:'Toolbox mass m',min:1,max:10,step:1,value:2,unit:' kg'},{id:'u',label:'Throw speed v',min:2,max:15,step:1,value:5,unit:' m/s'}],
  buttons:[{id:'throw',label:'💪 THROW!'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={x:20,V:0,bx:20,bu:0,t:0,thrown:false}; },
  action(s,id){
    const d=s.data;
    if(id==='throw' && !d.thrown && !s.done){ s.attempt(); d.thrown=true; d.bu=s.p.u; d.V=-s.p.m*s.p.u/80; Theme.emit(110+20*30+20,265,{n:24,colors:['#3df5ff','#ffffff','#ff4fd8'],speed:180,life:.6,size:3}); }
    if(id==='reset') this.init(s);
  },
  update(s,dt){
    const d=s.data;
    if(d.thrown && !d.end){
      const h=dt*4; d.t+=h; d.x+=d.V*h; d.bx+=d.bu*h;
      if(d.x<=1){ d.end=true;
        if(Math.abs(d.V)<=1.5){ s.toast('SAFE! 🎉',true); s.win(); }
        else { s.toast('OUCH! Hit at '+Math.abs(d.V).toFixed(2)+' m/s'); s.say('Too fast! Your speed was V = m·v/M = '+s.p.m+'×'+s.p.u+'/80 = <b>'+Math.abs(d.V).toFixed(2)+' m/s</b>. Throw lighter or slower.'); }
      } else if(d.t>30){ d.end=true; s.toast('Out of oxygen!'); s.say('You only drifted at <b>'+Math.abs(d.V).toFixed(2)+' m/s</b>. To cover 20 m in 30 s you need at least 0.67 m/s. Your speed V = m·v/80 — make m·v bigger!'); }
    }
    const pb=s.p.m*(d.thrown?d.bu:0), pa=80*d.V;
    s.readout('<span class="k">Box momentum m·v:</span> '+s.p.m+' × '+(d.thrown?d.bu:0)+' = <b>'+U.f(pb,0)+'</b> kg·m/s<br><span class="k">Your momentum M·V:</span> 80 × '+U.f(d.V,2)+' = <b>'+U.f(pa,0)+'</b> kg·m/s<br><span class="k">Total:</span> <b>'+U.f(pb+pa,0)+'</b> (always zero!)<br><span class="k">Oxygen left:</span> '+U.f(Math.max(0,30-d.t),1)+' s');
  },
  draw(ctx,s){
    const d=s.data; U.space(ctx,s.t);
    const px=x=>110+x*30;
    // ship
    ctx.fillStyle='#d6dbea'; U.rr(ctx,-60,170,170,170,30); ctx.fill(); ctx.fillStyle='#4aa3df'; ctx.beginPath(); ctx.arc(60,220,16,0,7); ctx.fill();
    ctx.fillStyle='#2b2340'; ctx.fillRect(100,240,14,50); U.text(ctx,'HATCH',90,360,{color:'#cfd6f0',size:12});
    // broken tether
    ctx.strokeStyle='#ffd23f'; ctx.lineWidth=2; ctx.setLineDash([3,4]); ctx.beginPath(); ctx.moveTo(114,265); ctx.quadraticCurveTo(180,300,230,280); ctx.stroke(); ctx.setLineDash([]);
    // astronaut
    const ax=px(d.x), ay=265+Math.sin(s.t*1.5)*4;
    ctx.save(); ctx.translate(ax,ay); ctx.rotate(Math.sin(s.t)*.1);
    ctx.fillStyle='#f2f2f2'; U.rr(ctx,-16,-10,32,40,10); ctx.fill(); ctx.beginPath(); ctx.arc(0,-22,16,0,7); ctx.fill();
    ctx.fillStyle='#2b6cb0'; ctx.beginPath(); ctx.arc(0,-22,10,0,7); ctx.fill();
    ctx.fillStyle='#ccc'; ctx.fillRect(-22,-6,8,26); ctx.fillRect(-12,30,8,16); ctx.fillRect(4,30,8,16);
    ctx.restore();
    // box
    if(d.bx<35){ const bx=px(d.bx)+(d.thrown?0:24), by=ay+(d.thrown?0:4); ctx.fillStyle='#e8573f'; ctx.fillRect(bx-10,by-8,20+s.p.m*1.5,16); ctx.fillStyle='#2b2340'; ctx.fillRect(bx-4,by-12,10,4); }
    if(d.thrown && !d.end){
      U.arrow(ctx,ax,ay-60,ax+d.V*60,ay-60,'#5ee08a',4,'you: V = '+U.f(Math.abs(d.V),2)+' m/s');
      if(d.bx<32) U.arrow(ctx,px(d.bx),ay+50,px(d.bx)+Math.min(150,d.bu*10),ay+50,'#ff8c32',4,'box');
    }
    // momentum bars
    const pb=s.p.m*(d.thrown?d.bu:0), pa=80*d.V, cx=480, by=440;
    ctx.fillStyle='rgba(255,255,255,.08)'; U.rr(ctx,250,405,460,90,12); ctx.fill();
    ctx.fillStyle='#fff'; ctx.fillRect(cx-1,412,2,60);
    ctx.fillStyle='#ff8c32'; ctx.fillRect(cx,422,pb*1.4,16); ctx.fillStyle='#5ee08a'; ctx.fillRect(cx,446,pa*1.4,16);
    U.text(ctx,'box →',cx+pb*1.4+6,435,{color:'#ff8c32',size:12}); U.text(ctx,'← you',cx+pa*1.4-6,459,{color:'#5ee08a',size:12,align:'right'});
    U.text(ctx,'MOMENTUM  (total = '+U.f(pb+pa,0)+')',cx,488,{color:'#cfd6f0',size:12,align:'center'});
    // oxygen
    ctx.fillStyle='rgba(255,255,255,.1)'; U.rr(ctx,720,20,220,50,12); ctx.fill();
    const ox=Math.max(0,30-d.t); U.text(ctx,'O₂ '+U.f(ox,1)+' s',736,54,{color:ox>10?'#5ee08a':'#ff6b5b',size:24,font:'Baloo 2'});
    U.text(ctx,U.f(Math.max(0,d.x),1)+' m to hatch',850,50,{color:'#cfd6f0',size:12});
  }
});

/* 4. Gravitation — Balance Point */
addGame({
  id:'gravity', cat:'mech', icon:'🌍', title:'Balance Point', law:"Newton's Law of Universal Gravitation",
  chapter:'NCERT Class 9 Ch. 10 · Class 11 Ch. 8 · NGSS HS-PS2-4',
  mission:'Park a 1000 kg space station between Earth and the Moon at the <b>exact spot where their pulls cancel</b>. Release it there and it will float still. Anywhere else, it falls!',
  hint:'Earth is 81 times heavier than the Moon, so the balance point is NOT in the middle. Watch the two arrows as you slide — gravity gets weaker very fast with distance (1/r²).',
  learned:'Every mass pulls every other mass. The pull gets stronger with more mass and <b>4 times weaker when the distance doubles</b>. The balance point is about 90% of the way to the Moon, because the Moon\'s smaller mass must be much closer to match Earth\'s pull.',
  formula:'F = G · m₁ · m₂ / r²',
  controls:[{id:'pos',label:'Distance from Earth (% of the way to Moon)',min:50,max:99,step:0.5,value:70,unit:' %'}],
  buttons:[{id:'go',label:'🛰️ Release station'},{id:'reset',label:'↺ Reset',sec:true}],
  forces(p){ const G=6.674e-11, ME=5.972e24, MM=7.35e22, D=3.844e8, m=1000, r=p/100*D;
    return {FE:G*ME*m/(r*r), FM:G*MM*m/((D-r)*(D-r)), r}; },
  init(s){ s.data={rel:false,x:null,v:0,t:0}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.rel && !s.done){ s.attempt(); d.rel=true; d.x=s.p.pos; d.v=0; d.t=0; }
    if(id==='reset') this.init(s); },
  change(s){ if(!s.data.rel) s.data.x=null; },
  update(s,dt){
    const d=s.data, pos=d.rel?d.x:s.p.pos, F=this.forces(pos), net=F.FM-F.FE;
    if(d.rel && !d.end){
      d.t+=dt; d.v+=net*0.9*dt; d.x+=d.v*dt;
      if(Math.abs(net)<0.4 && d.t>2){ d.end=true; s.toast('PERFECT BALANCE! 🎉',true); s.win(); }
      if(d.x<8 || d.x>98.5){ d.end=true; s.toast(d.x<8?'Fell to Earth!':'Crashed on the Moon!'); s.say('Net pull was <b>'+Math.abs(F.FM-F.FE).toFixed(2)+' N</b> toward the '+(net<0?'Earth':'Moon')+'. Find where both arrows are equal. Hint: the Moon has 1/81 of Earth\'s mass, so its distance must be √81 = 9 times smaller.'); }
    }
    s.readout('<span class="k">Earth pull:</span> G·M<sub>E</sub>·m/r² = <b>'+F.FE.toFixed(2)+' N</b><br><span class="k">Moon pull:</span> G·M<sub>M</sub>·m/r² = <b>'+F.FM.toFixed(2)+' N</b><br><span class="k">Net force:</span> <b>'+Math.abs(net).toFixed(2)+' N</b> toward '+(Math.abs(net)<0.05?'—':(net<0?'Earth':'Moon'))+'<br><span class="k">Distance from Earth:</span> '+U.f(F.r/1000,0)+' km');
  },
  draw(ctx,s){
    const d=s.data; U.space(ctx,s.t);
    const pos=d.rel?d.x:s.p.pos, F=this.forces(pos), px=p=>100+p/100*770, y=270;
    // earth
    ctx.fillStyle='#2f78d4'; ctx.beginPath(); ctx.arc(100,y,70,0,7); ctx.fill();
    ctx.fillStyle='#45b36b'; ctx.beginPath(); ctx.ellipse(80,250,30,20,.5,0,7); ctx.fill(); ctx.beginPath(); ctx.ellipse(120,300,20,14,-.3,0,7); ctx.fill();
    U.text(ctx,'EARTH (81 × Moon)',100,370,{color:'#cfd6f0',align:'center',size:13});
    // moon
    ctx.fillStyle='#c9c9d4'; ctx.beginPath(); ctx.arc(870,y,22,0,7); ctx.fill(); ctx.fillStyle='#a5a5b3'; ctx.beginPath(); ctx.arc(864,264,5,0,7); ctx.arc(878,278,4,0,7); ctx.fill();
    U.text(ctx,'MOON',870,320,{color:'#cfd6f0',align:'center',size:13});
    // line
    ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.setLineDash([4,6]); ctx.beginPath(); ctx.moveTo(170,y); ctx.lineTo(848,y); ctx.stroke(); ctx.setLineDash([]);
    for(let p=50;p<=100;p+=10){ U.text(ctx,p+'%',px(p),y+60,{color:'#7d86ad',size:11,align:'center'}); }
    // station
    const sx=px(pos);
    ctx.fillStyle='#e9ecf5'; ctx.fillRect(sx-10,y-10,20,20); ctx.fillStyle='#3a8bd8'; ctx.fillRect(sx-36,y-6,22,12); ctx.fillRect(sx+14,y-6,22,12);
    const L=f=>Math.min(230,60*f/3.3);
    U.arrow(ctx,sx,y-30,sx-L(F.FE),y-30,'#4aa3ff',5,'Earth '+F.FE.toFixed(2)+' N');
    U.arrow(ctx,sx,y+30,sx+L(F.FM),y+30,'#e0e0ea',5,'Moon '+F.FM.toFixed(2)+' N');
  }
});

/* 5. Kepler's laws — Satellite Sync */
addGame({
  id:'kepler', cat:'mech', icon:'🛰️', title:'Satellite Sync', law:"Kepler's Laws of Planetary Motion",
  chapter:'NCERT Class 11 Ch. 8 · NGSS HS-ESS1-4',
  mission:'Your relay satellite must meet the Moon at the same spot <b>every time the Moon goes around twice</b> — so its orbit must take <b>exactly 2× as long</b>. Choose the orbit radius, launch, and watch.',
  hint:'Is "twice the radius" the answer? Try it and see! Check the <b>T²/r³</b> column after each try — something stays the same…',
  learned:'<b>Kepler\'s 3rd law:</b> for anything orbiting the same planet, T² ÷ r³ is the same number. To double the time, the radius grows by 2<sup>2/3</sup> ≈ 1.59, not 2. (Also: <b>1st law</b> — orbits are ellipses; <b>2nd law</b> — planets move faster when closer.)',
  formula:'T² ∝ r³   →   r = r₀ · (T/T₀)^(2/3)',
  controls:[{id:'r',label:'Satellite orbit radius',min:110,max:230,step:1,value:200,unit:' (Moon = 100)'}],
  buttons:[{id:'go',label:'🚀 Launch & watch'},{id:'reset',label:'↺ Reset',sec:true}],
  T0:4,
  init(s){ s.data={run:false,t:0,log:s.data&&s.data.log||[]}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.run && !s.done){ s.attempt(); d.run=true; d.t=0; d.r=s.p.r; d.T=this.T0*Math.pow(d.r/100,1.5); }
    if(id==='reset'){ d.run=false; d.t=0; } },
  update(s,dt){
    const d=s.data;
    if(d.run && !d.end){
      d.t+=dt;
      if(d.t>=2*this.T0){ d.run=false; d.end=false;
        const ratio=d.T/this.T0; d.log.push({r:d.r,T:d.T,ratio}); if(d.log.length>5) d.log.shift();
        if(Math.abs(ratio-2)<0.04){ d.end=true; s.toast('RENDEZVOUS! 🎉',true); s.win(); }
        else { s.toast('Missed! Period ratio = '+ratio.toFixed(2)); s.say('Your satellite took <b>'+ratio.toFixed(2)+'×</b> the Moon\'s time. '+(ratio>2?'Too far out — move closer.':'Too close — move out.')+' Look at the T²/r³ column: it never changes! Use it to find r where T = 2 T₀.'); }
      }
    }
    const T=this.T0*Math.pow((d.run?d.r:s.p.r)/100,1.5);
    s.readout('<span class="k">Moon:</span> r₀ = 100, T₀ = 1 month<br><span class="k">Satellite:</span> r = '+(d.run?d.r:s.p.r)+'<br><span class="k">Its period:</span> T = '+(d.run?'<b>'+(T/this.T0).toFixed(2)+' months</b>':'? (launch to find out)')+'<br><span class="k">Goal:</span> T = 2.00 months');
  },
  draw(ctx,s){
    const d=s.data; U.space(ctx,s.t);
    const cx=480, cy=270, R=s.p.r, r=d.run||d.r?(d.run?d.r:s.p.r):R;
    // orbits
    ctx.strokeStyle='rgba(200,200,220,.35)'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(cx,cy,100,0,7); ctx.stroke();
    ctx.strokeStyle='rgba(255,180,70,.6)'; ctx.setLineDash([6,6]); ctx.beginPath(); ctx.arc(cx,cy,d.run?d.r:R,0,7); ctx.stroke(); ctx.setLineDash([]);
    // planet
    const g=ctx.createRadialGradient(cx-10,cy-10,5,cx,cy,36); g.addColorStop(0,'#7fc8ff'); g.addColorStop(1,'#1f5fa8'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,34,0,7); ctx.fill();
    // meeting marker
    ctx.fillStyle='rgba(94,224,138,.3)'; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,240,-.05,.05); ctx.fill();
    const t=d.run?d.t:0, am=-2*Math.PI*t/this.T0, as=d.run?-2*Math.PI*t/d.T:0;
    ctx.fillStyle='#d4d4de'; ctx.beginPath(); ctx.arc(cx+100*Math.cos(am),cy+100*Math.sin(am),10,0,7); ctx.fill();
    const rs=d.run?d.r:R, sx=cx+rs*Math.cos(as), sy=cy+rs*Math.sin(as);
    if(d.run) Theme.emit(sx,sy,{n:1,speed:4,life:1.4,colors:['#ffb347','#ffd166'],size:2.2,drag:0}); ctx.fillStyle='#ffb347'; ctx.fillRect(sx-6,sy-6,12,12); ctx.fillStyle='#3a8bd8'; ctx.fillRect(sx-18,sy-3,10,6); ctx.fillRect(sx+8,sy-3,10,6);
    U.text(ctx,'Moon',cx+100*Math.cos(am)+14,cy+100*Math.sin(am)+4,{color:'#ccc',size:12});
    // laps
    if(d.run){ U.text(ctx,'Moon laps: '+(d.t/this.T0).toFixed(2),cx,40,{color:'#fff',size:16,align:'center'}); U.text(ctx,'Satellite laps: '+(d.t/d.T).toFixed(2),cx,62,{color:'#ffb347',size:16,align:'center'}); }
    // log table
    ctx.fillStyle='rgba(255,255,255,.08)'; U.rr(ctx,16,16,250,40+Math.max(1,d.log.length)*22,12); ctx.fill();
    U.text(ctx,'r      T/T₀     T²/r³ (×10⁶)',30,40,{color:'#9aa3c7',size:12});
    d.log.forEach((L,i)=>U.text(ctx,L.r+'     '+L.ratio.toFixed(2)+'       '+(Math.pow(L.ratio,2)/Math.pow(L.r,3)*1e6).toFixed(2),30,64+i*22,{color:Math.abs(L.ratio-2)<0.04?'#5ee08a':'#fff',size:13,font:'ui-monospace,monospace',weight:600}));
    if(!d.log.length) U.text(ctx,'(launch to record)',30,64,{color:'#7d86ad',size:12});
    U.text(ctx,'Moon r₀ = 100 · T₀ = 1 month (here 1 month = '+this.T0+' s)',W-20,H-16,{color:'#7d86ad',size:12,align:'right'});
  }
});

/* 6. Hooke's law — Bungee Jump */
addGame({
  id:'hooke', cat:'mech', icon:'🪢', title:'Bungee Jump', law:"Hooke's Law",
  chapter:'NCERT Class 11 Ch. 9 (Elasticity) · NGSS HS-PS3-2',
  mission:'Design the bungee cord! The bridge is <b>50 m above the river</b>. The cord is 15 m long before it stretches. Pick its stiffness <b>k</b> so the 70 kg jumper\'s lowest point is <b>44–48.5 m down</b>: close enough to touch the water with their hands, but no splash!',
  hint:'A stiff cord (big k) pulls hard even with a small stretch. A soft cord (small k) stretches a lot. Watch the force arrow: F = k × stretch.',
  learned:'A spring or cord pulls back with a force <b>proportional to how much it is stretched</b>. Double the stretch → double the force. The cord stores energy (½·k·x²) as it stretches, and that energy stops the fall.',
  formula:'F = k · x     Energy = ½ · k · x²',
  controls:[{id:'k',label:'Cord stiffness k',min:30,max:250,step:1,value:150,unit:' N/m'}],
  buttons:[{id:'jump',label:'🤸 JUMP!'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={y:0,v:0,run:false,max:0,judged:false}; },
  action(s,id){ let d=s.data;
    if(id==='jump' && !d.run && !s.done){ s.attempt(); this.init(s); d=s.data; d.run=true; }
    if(id==='reset') this.init(s); },
  update(s,dt){
    const d=s.data, k=s.p.k, m=70, L0=15, g=9.8;
    if(d.run){
      const h=dt*1.6/6;
      for(let i=0;i<6;i++){
        const x=Math.max(0,d.y-L0), F=k*x;
        const a=g-F/m-(d.judged?0.6:0.05)*d.v; d.v+=a*h; d.y+=d.v*h; if(d.y>d.max) d.max=d.y;
        if(d.y>=50 && !d.judged){ d.judged=true; d.splash=true; Theme.emit(420,50+50*8.6,{n:46,angle:-Math.PI/2,spread:1.7,speed:280,gravity:520,drag:.4,life:1.1,colors:['#bfe9ff','#ffffff','#5ab3ff'],size:3}); d.y=50; d.v=-d.v*0.2; s.toast('SPLASH! 💦'); s.say('The cord was too soft — the jumper went <b>under water</b>. A bigger k pulls back harder for the same stretch.'); }
        if(!d.judged && d.v<0 && d.y>L0){ d.judged=true;
          if(d.max>=44 && d.max<=48.5){ s.toast('PERFECT DIP! '+d.max.toFixed(1)+' m',true); s.win(); }
          else { s.toast('Only '+d.max.toFixed(1)+' m down'); s.say('Lowest point: <b>'+d.max.toFixed(1)+' m</b> (cord stretched '+(d.max-15).toFixed(1)+' m). Too stiff — try a smaller k so the cord stretches more.'); }
        }
      }
    }
    const x=Math.max(0,d.y-15);
    s.readout('<span class="k">Depth below bridge:</span> '+U.f(d.y)+' m<br><span class="k">Cord stretch x:</span> '+U.f(x)+' m<br><span class="k">Cord force F = k·x:</span> '+k+' × '+U.f(x)+' = <b>'+U.f(k*x,0)+' N</b><br><span class="k">Weight mg:</span> 686 N<br><span class="k">Lowest point so far:</span> '+U.f(d.max)+' m');
  },
  draw(ctx,s){
    const d=s.data; U.sky(ctx,'#9fd8ff','#e8f6ff');
    const py=m=>50+m*8.6, bx=420;
    // cliffs + bridge
    ctx.fillStyle='#8d6e4c'; ctx.fillRect(0,40,260,480); ctx.fillRect(700,40,260,480);
    ctx.fillStyle='#6b4f33'; ctx.fillRect(250,36,460,16);
    ctx.fillStyle='#4a3726'; for(let x=260;x<700;x+=40) ctx.fillRect(x,52,4,20);
    // water + target zone
    ctx.fillStyle='#2e86c1'; ctx.fillRect(260,py(50),440,H-py(50));
    ctx.fillStyle='rgba(94,224,138,.25)'; ctx.fillRect(260,py(44),440,py(48.5)-py(44));
    U.text(ctx,'target zone 44–48.5 m',690,py(46.3)+5,{size:12,align:'right',color:'#1d6b44'});
    for(let m=0;m<=50;m+=10){ U.text(ctx,m+' m',276,py(m)+4,{size:11,color:'#fff'}); }
    // cord
    const jy=py(d.y);
    ctx.strokeStyle=d.y>15?'#e8573f':'#ffb347'; ctx.lineWidth=d.y>15?Math.max(1.5,4-(d.y-15)/12):4;
    ctx.beginPath(); ctx.moveTo(bx,52); if(d.y<15 && d.run){ ctx.quadraticCurveTo(bx+40,(52+jy)/2+40,bx,jy-14); } else ctx.lineTo(bx,jy-14); ctx.stroke();
    // jumper (upside down when falling)
    ctx.save(); ctx.translate(bx,jy); if(d.run) ctx.rotate(Math.PI);
    ctx.fillStyle='#e8573f'; ctx.fillRect(-7,-14,14,22); ctx.fillStyle='#f2c38b'; ctx.beginPath(); ctx.arc(0,-20,8,0,7); ctx.fill();
    ctx.fillStyle='#2b2340'; ctx.fillRect(-7,8,5,14); ctx.fillRect(2,8,5,14);
    ctx.restore();
    if(d.splash){ ctx.fillStyle='rgba(255,255,255,.8)'; for(let i=0;i<8;i++){ ctx.beginPath(); ctx.arc(bx-40+i*11,py(50)-6-Math.random()*12,4,0,7); ctx.fill(); } }
    // force arrows
    const x=Math.max(0,d.y-15), F=s.p.k*x;
    U.arrow(ctx,bx+30,jy,bx+30,jy+686/12,'#2b2340',4,'weight 686 N');
    if(F>0) U.arrow(ctx,bx-30,jy,bx-30,jy-Math.min(220,F/12),'#e8573f',4,'cord '+U.f(F,0)+' N');
    // spring tester inset
    ctx.fillStyle='rgba(255,255,255,.92)'; U.rr(ctx,730,70,210,170,12); ctx.fill();
    U.text(ctx,'Spring tester',746,94,{size:14});
    const st=686/s.p.k; ctx.strokeStyle='#e8573f'; ctx.lineWidth=2; ctx.beginPath();
    for(let i=0;i<=24;i++){ const yy=106+i*(Math.min(110,10+st*3)/24); ctx.lineTo(790+(i%2?10:-10),yy); } ctx.stroke();
    ctx.fillStyle='#2b2340'; ctx.fillRect(776,106+Math.min(110,10+st*3),28,18);
    U.text(ctx,'70 kg hanging still',820,130,{size:11,color:'#6b6280'});
    U.text(ctx,'stretch = mg/k',820,152,{size:11,color:'#6b6280'});
    U.text(ctx,'= '+U.f(st,1)+' m',820,172,{size:15,color:'#e8573f'});
  }
});
