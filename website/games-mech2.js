/* ================= MOTION & FORCES — part 2 ================= */
const P2 = {
  g: 9.8,
  ground(ctx, y, col='#5c8f3a'){ ctx.fillStyle=col; ctx.fillRect(0,y,W,H-y); ctx.fillStyle='rgba(0,0,0,.08)'; for(let x=0;x<W;x+=24) ctx.fillRect(x,y,12,4); },
  bar(ctx,x,y,w,h,f,col,label){ ctx.fillStyle='rgba(0,0,0,.25)'; U.rr(ctx,x,y,w,h,6); ctx.fill(); const fh=U.clamp(f,0,1)*h; ctx.fillStyle=col; U.rr(ctx,x,y+h-fh,w,fh,6); ctx.fill(); U.text(ctx,label,x+w/2,y+h+16,{align:'center',size:12,color:'#fff',bg:'rgba(0,0,0,.45)'}); },
  // smooth (cosine) interpolation through knots [[u,y],...]
  prof(K,u){ for(let i=0;i<K.length-1;i++){ const [u0,y0]=K[i],[u1,y1]=K[i+1]; if(u<=u1||i===K.length-2){ const f=U.clamp((u-u0)/(u1-u0),0,1); return y0+(y1-y0)*(1-Math.cos(Math.PI*f))/2; } } return K[K.length-1][1]; },
  person(ctx,x,y,s=1,col='#2b2340'){ ctx.strokeStyle=col; ctx.lineWidth=3*s; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(x,y-34*s,7*s,0,7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x,y-27*s); ctx.lineTo(x,y-10*s); ctx.lineTo(x-7*s,y); ctx.moveTo(x,y-10*s); ctx.lineTo(x+7*s,y); ctx.moveTo(x-9*s,y-22*s); ctx.lineTo(x+9*s,y-22*s); ctx.stroke(); }
};

/* Equations of motion — Stop at the Platform */
addGame({
  id:'eqmotion', cat:'mech', icon:'🚆', title:'Stop at the Platform', law:'Equations of Motion',
  chapter:'NCERT Class 9 · Motion',
  mission:'The metro train arrives at <b>20 m/s</b>. The brakes switch on when its nose passes the yellow marker, <b>50 m</b> before the buffer stop. Choose a steady braking deceleration so the train stops in the <b>last 3 m</b> before the buffer — without hitting it!',
  hint:'With steady braking the train ends at v = 0, so v² = u² + 2·a·s gives the braking distance s = u² ÷ (2a). Which a makes s just a little under 50 m?',
  learned:'For steady (uniform) acceleration, three equations link speed, time and distance: <b>v = u + at</b>, <b>s = ut + ½at²</b> and <b>v² = u² + 2as</b>. Braking distance grows with the <b>square</b> of speed — twice as fast needs four times the distance.',
  formula:'v = u + a·t     s = u·t + ½·a·t²     v² = u² + 2·a·s',
  controls:[{id:'a',label:'Braking deceleration a',min:1,max:10,step:0.05,value:2.5,unit:' m/s²'}],
  buttons:[{id:'go',label:'🚆 Run the train'}],
  init(s){ s.data={x:-60,v:20,run:false,t:0}; },
  action(s,id){ if(id==='go' && !s.data.run && !s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, a=s.p.a, k=dt*1.6;
    if(d.run){
      if(d.x<0){ d.x+=d.v*k; }
      else { d.t+=k; if(d.v-a*k<=0){ d.x+=d.v*d.v/(2*a); d.v=0; } else { d.x+=d.v*k-0.5*a*k*k; d.v-=a*k; } }
      if(d.x>50){ d.x=50; }
      if(d.v===0 || d.x>=50){ d.run=false; const stop=Math.min(d.x,50), over=20*20/(2*a);
        if(over>50.001){ s.toast('CRASH into the buffer! 💥'); Theme.emit(px(50),360,{n:40,colors:['#ffb347','#fff'],speed:280,life:.6}); s.say('Braking distance s = u²/2a = 400 / (2×'+a.toFixed(2)+') = <b>'+over.toFixed(1)+' m</b> — longer than 50 m. Brake harder.'); }
        else if(stop<47){ s.toast('Stopped too early'); s.say('Stopped after <b>'+stop.toFixed(1)+' m</b>. Passengers at the front can\'t reach the platform! s = u²/2a, so a smaller a → longer s.'); }
        else { s.toast('PERFECT STOP! 🚉',true); s.win(); } } }
    function px(x){ return 500+x*7; }
    const pred=400/(2*a);
    s.readout('<span class="k">Start speed u:</span> 20 m/s<br><span class="k">Braking a:</span> '+a.toFixed(2)+' m/s²<br><span class="k">Predicted s = u²/2a:</span> <b>'+pred.toFixed(1)+' m</b><br><span class="k">Speed now:</span> '+d.v.toFixed(1)+' m/s · <span class="k">time braking:</span> '+d.t.toFixed(1)+' s');
  },
  draw(ctx,s){
    const d=s.data, px=x=>500+x*7; U.sky(ctx,'#8fd3ff','#e8f6ff'); P2.ground(ctx,420,'#7a8a7a');
    ctx.fillStyle='#c9c2b2'; ctx.fillRect(px(10),372,px(50)-px(10),48); ctx.fillStyle='#ffd23f'; ctx.fillRect(px(47),372,px(50)-px(47),10);
    U.text(ctx,'PLATFORM',px(30),400,{align:'center',size:16,color:'#5b5348'});
    ctx.fillStyle='#555'; ctx.fillRect(0,416,W,6); for(let x=0;x<W;x+=22){ ctx.fillStyle='#6b4b2f'; ctx.fillRect(x,421,14,6); }
    ctx.fillStyle='#ffd23f'; ctx.fillRect(px(0)-3,330,6,90); U.text(ctx,'brakes ON',px(0),322,{align:'center',size:12,bg:'rgba(255,255,255,.8)'});
    ctx.fillStyle='#c0392b'; ctx.fillRect(px(50)+2,370,16,48); ctx.fillStyle='#fff'; ctx.fillRect(px(50)+4,380,12,6);
    U.text(ctx,'50 m',px(25),306,{align:'center',size:13,color:'#2b2340'}); U.arrow(ctx,px(0),312,px(50),312,'#2b2340',2);
    // train (nose at x)
    const nx=px(d.x), L=210; const g=ctx.createLinearGradient(0,330,0,412); g.addColorStop(0,'#e8eef5'); g.addColorStop(1,'#9fb3c8');
    ctx.fillStyle=g; U.rr(ctx,nx-L,336,L,72,14); ctx.fill(); ctx.fillStyle='#2f6fd8'; ctx.fillRect(nx-L,384,L,8);
    ctx.fillStyle='#1d2f4a'; for(let i=0;i<5;i++) U.rr(ctx,nx-L+14+i*38,348,28,22,4), ctx.fill();
    ctx.fillStyle='#ffef9a'; ctx.beginPath(); ctx.arc(nx-6,394,5,0,7); ctx.fill();
    ctx.fillStyle='#222'; [40,80,140,180].forEach(o=>{ ctx.beginPath(); ctx.arc(nx-L+o,412,8,0,7); ctx.fill(); });
    if(d.run && d.x>=0 && d.v>0){ Theme.emit(nx-L+40,414,{n:1,colors:['#ffd27a','#fff'],speed:80,life:.3,size:2}); }
    U.arrow(ctx,nx+8,360,nx+8+d.v*4,360,'#2f8f6b',4,'v');
  }
});

/* Conservation of energy — Coaster Station */
addGame({
  id:'energy', cat:'mech', icon:'🎢', title:'Coaster Station', law:'Law of Conservation of Energy',
  chapter:'NCERT Class 9 · Work and Energy',
  mission:'No engine, no friction! Release the car from the top of the first hill. It must get over the <b>30 m</b> hill and roll into the station on top of the <b>28 m</b> tower at a gentle <b>5 – 9 m/s</b>. Choose the starting height.',
  hint:'Height energy turns into speed energy and back: g·h<sub>start</sub> = g·h + ½v². To clear a hill you need more height than the hill. At the station ½v² = g·(h<sub>start</sub> − 28).',
  learned:'Energy is <b>never created or destroyed</b>, only changed from one form to another. On the coaster, potential energy (mgh) turns into kinetic energy (½mv²) going down and back again going up — the total stays the same.',
  formula:'m·g·h<sub>start</sub> = m·g·h + ½·m·v²   →   v = √(2g(h<sub>start</sub> − h))',
  controls:[{id:'h',label:'Starting height',min:10,max:50,step:0.5,value:40,unit:' m'}],
  buttons:[{id:'go',label:'🎢 Release'}],
  K(s){ return [[0,s.p.h],[1,0],[2,30],[3,0],[4,28]]; },
  init(s){ s.data={u:0.02,run:false,dir:1,v:0}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, K=this.K(s), h0=s.p.h;
    if(d.run){ for(let i=0;i<8;i++){ const st=dt*1.8/8, y=P2.prof(K,d.u), v=Math.sqrt(Math.max(0,2*P2.g*(h0-y))); d.v=v;
        const du=(v+0.6)*st/45*d.dir, yn=P2.prof(K,d.u+du);
        if(yn>=h0-0.02 && d.u>0.5){ d.run=false; s.toast('Rolled back! Not enough energy'); s.say('The car only had energy to climb back to <b>'+h0+' m</b>. The middle hill is 30 m — start higher!'); break; }
        d.u+=du; if(d.u>=4){ d.u=4; d.run=false; const ve=Math.sqrt(2*P2.g*(h0-28));
          if(ve>9){ s.toast('Too fast — through the station! 💥'); Theme.emit(860,170,{n:40,colors:['#ff4f6d','#ffd166'],speed:300,life:.6}); s.say('Arrived at <b>'+ve.toFixed(1)+' m/s</b>. ½v² = g(h<sub>start</sub> − 28), so the extra height became extra speed. Start a bit lower.'); }
          else { s.toast('Smooth arrival! 🎉',true); s.win(); } break; } } }
    const y=P2.prof(K,d.u), pe=P2.g*y, ke=0.5*d.v*d.v;
    s.readout('<span class="k">Height now:</span> '+y.toFixed(1)+' m · <span class="k">speed:</span> '+d.v.toFixed(1)+' m/s<br><span class="k">PE per kg (g·h):</span> '+pe.toFixed(0)+' J · <span class="k">KE per kg (½v²):</span> '+ke.toFixed(0)+' J<br><span class="k">Total per kg:</span> <b>'+(pe+ke).toFixed(0)+' J</b> (always g·h<sub>start</sub> = '+(P2.g*s.p.h).toFixed(0)+' J)');
  },
  draw(ctx,s){
    const d=s.data, K=this.K(s), X=u=>70+u*190, Y=y=>470-y*8;
    U.sky(ctx,'#ffb37a','#ffe7c8'); P2.ground(ctx,470);
    ctx.strokeStyle='#b05b2c'; ctx.lineWidth=3; for(let u=0;u<=4;u+=0.1){ const y=P2.prof(K,u); ctx.beginPath(); ctx.moveTo(X(u),Y(y)); ctx.lineTo(X(u),470); ctx.stroke(); }
    ctx.strokeStyle='#3a2b6a'; ctx.lineWidth=7; ctx.beginPath(); for(let u=0;u<=4;u+=0.01){ const y=P2.prof(K,u); u?ctx.lineTo(X(u),Y(y)):ctx.moveTo(X(u),Y(y)); } ctx.stroke();
    ctx.fillStyle='#2f8f6b'; ctx.fillRect(X(4)-20,Y(28)-60,90,60); U.text(ctx,'STATION',X(4)+25,Y(28)-30,{align:'center',size:13,color:'#fff'});
    U.text(ctx,'30 m',X(2),Y(30)-14,{align:'center',size:13,bg:'rgba(255,255,255,.8)'});
    ctx.setLineDash([6,6]); ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(0,Y(s.p.h)); ctx.lineTo(W,Y(s.p.h)); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'energy line: start '+s.p.h+' m',560,Y(s.p.h)-6,{size:12,bg:'rgba(255,255,255,.7)'});
    const y=P2.prof(K,d.u), dy=(P2.prof(K,d.u+0.01)-y)*8, a=Math.atan2(-dy,1.9);
    ctx.save(); ctx.translate(X(d.u),Y(y)); ctx.rotate(a); ctx.fillStyle='#e8573f'; U.rr(ctx,-20,-24,40,20,6); ctx.fill(); ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(-12,-3,5,0,7); ctx.arc(12,-3,5,0,7); ctx.fill(); ctx.restore();
    const tot=P2.g*s.p.h; P2.bar(ctx,440,24,26,110,P2.g*y/tot,'#3a6fd8','PE'); P2.bar(ctx,474,24,26,110,0.5*d.v*d.v/tot,'#e8573f','KE');
  }
});

/* Work-energy theorem — Carrier Landing */
addGame({
  id:'workenergy', cat:'mech', icon:'🛬', title:'Carrier Landing', law:'Work-Energy Theorem',
  chapter:'NCERT Class 9 · Work and Energy · Class 11 · Work, Energy and Power',
  mission:'A <b>20,000 kg</b> jet lands on the aircraft carrier at <b>60 m/s</b>. The arresting cable pulls back with a steady force. The jet must stop within the <b>100 m</b> deck — but the pilot can take at most <b>2.5 g</b> (24.5 m/s²). Set the cable force.',
  hint:'The work done by the cable (F × distance) removes all the kinetic energy: F·d = ½mv². With ½mv² = 36,000,000 J, which force stops it in 100 m? Then check a = F/m.',
  learned:'The <b>net work done on an object equals its change in kinetic energy</b>: W = ΔKE. A bigger braking force does the same work over a shorter distance — but also means a bigger deceleration (F = ma).',
  formula:'W = F·d = ½·m·v² − ½·m·u²   →   d = ½mu² / F',
  controls:[{id:'F',label:'Cable force F',min:100,max:800,step:10,value:200,unit:' kN'}],
  buttons:[{id:'go',label:'🛬 Land'}],
  init(s){ s.data={x:-40,v:60,run:false}; },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, a=s.p.F*1000/20000;
    if(d.run){ const k=dt*1.3; if(d.x<0) d.x+=d.v*k; else { if(d.v-a*k<=0){ d.x+=d.v*d.v/(2*a); d.v=0; } else { d.x+=d.v*k-0.5*a*k*k; d.v-=a*k; } }
      if(d.x>=100 && d.v>0){ d.run=false; s.toast('Off the deck into the sea! 🌊'); Theme.emit(880,330,{n:50,colors:['#7fd3ff','#fff'],speed:300,life:.8}); s.say('Stopping distance = ½mv²/F = 36,000,000 J ÷ '+(s.p.F*1000).toLocaleString()+' N = <b>'+(36e6/(s.p.F*1000)).toFixed(0)+' m</b>. Need more force.'); }
      else if(d.v===0){ d.run=false; if(a>24.5+1e-9){ s.toast('Pilot blacked out! 😵'); s.say('Deceleration a = F/m = '+a.toFixed(1)+' m/s² = <b>'+(a/9.8).toFixed(1)+' g</b>. Too harsh — use a smaller force that still stops the jet in 100 m.'); } else { s.toast('Safe trap landing! ✈️',true); s.win(); } } }
    const ke=0.5*20000*d.v*d.v;
    s.readout('<span class="k">KE now:</span> '+(ke/1e6).toFixed(1)+' MJ (start 36.0 MJ)<br><span class="k">Work done by cable F·d:</span> '+(s.p.F*Math.max(0,d.x)/1000).toFixed(1)+' MJ<br><span class="k">Stopping distance ½mv²/F:</span> <b>'+(36e6/(s.p.F*1000)).toFixed(0)+' m</b><br><span class="k">Deceleration F/m:</span> '+a.toFixed(1)+' m/s² ('+(a/9.8).toFixed(2)+' g)');
  },
  draw(ctx,s){
    const d=s.data, px=x=>140+x*6.6;
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#9ed8ff'); g.addColorStop(.55,'#d9f1ff'); g.addColorStop(.56,'#1d6fa5'); g.addColorStop(1,'#0b3d63'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    { const tA=ANIM_NOW(); ctx.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<3;k++){ const x=((k*380+tA*12)%(W+260))-130, y=130+k*34; [[0,0,34],[28,-12,26],[54,2,30],[26,10,24]].forEach(([dx,dy,r])=>{ ctx.beginPath(); ctx.arc(x+dx,y+dy,r*0.7,0,7); ctx.fill(); }); } /* clouds drift by */
      ctx.strokeStyle='rgba(255,255,255,.3)'; ctx.lineWidth=2; for(let r=0;r<7;r++){ const y=304+r*32, sp=14+r*4; for(let k=0;k<7;k++){ const x=((k*170+r*61+tA*sp)%(W+120))-60; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+15,y-5,x+30,y); ctx.stroke(); } } } /* waves roll across the sea */
    ctx.fillStyle='#596273'; ctx.beginPath(); ctx.moveTo(60,330); ctx.lineTo(px(100)+10,330); ctx.lineTo(px(100)-30,410); ctx.lineTo(100,410); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#3d4452'; ctx.fillRect(60,318,px(100)-50,14); ctx.strokeStyle='#ffd23f'; ctx.setLineDash([16,12]); ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(70,325); ctx.lineTo(px(100),325); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#c0392b'; ctx.fillRect(px(100)-4,300,8,22); U.text(ctx,'deck end (100 m)',px(100),292,{align:'center',size:12,bg:'rgba(255,255,255,.8)'});
    ctx.fillStyle='#7b8494'; ctx.fillRect(px(55),250,60,70); ctx.fillRect(px(62),220,22,30);
    // cable
    const hx=px(Math.max(0,d.x)); ctx.strokeStyle='#222'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(px(0),300); ctx.lineTo(d.x>0?hx-40:px(0),318); ctx.lineTo(px(0),336); ctx.stroke();
    // jet
    const jx=px(d.x), jy=d.x<0?318-(-d.x)*0.9:318;
    ctx.save(); ctx.translate(jx,jy-14); ctx.fillStyle='#8a94a6'; ctx.beginPath(); ctx.moveTo(30,0); ctx.lineTo(-40,-8); ctx.lineTo(-50,-26); ctx.lineTo(-56,-26); ctx.lineTo(-52,4); ctx.lineTo(-40,8); ctx.closePath(); ctx.fill(); ctx.fillStyle='#5d6676'; ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(-26,16); ctx.lineTo(-34,16); ctx.lineTo(-24,0); ctx.fill(); ctx.fillStyle='#9fe3ff'; ctx.beginPath(); ctx.ellipse(10,-4,10,5,0,0,7); ctx.fill(); ctx.restore();
    if(d.x>=0 && d.v>0) U.arrow(ctx,jx-30,280,jx-30-Math.min(160,s.p.F/4),280,'#e8573f',4,'F');
    P2.bar(ctx,880,40,30,150,(0.5*d.v*d.v)/1800,'#e8573f','KE');
  }
});

/* Vector addition — River Crossing */
addGame({
  id:'vectors', cat:'mech', icon:'🛶', title:'River Crossing', law:'Vector Addition (Triangle Law)',
  chapter:'NCERT Class 11 · Motion in a Plane',
  mission:'Your boat moves at <b>5 m/s</b> through the water. The river flows at <b>3 m/s</b> to the right. Point the boat upstream at the right angle so it lands at the dock <b>straight across</b> the 80 m river (within 4 m).',
  hint:'The boat\'s real velocity is the vector sum of its own velocity and the river\'s. To cancel the river, the upstream part of the boat\'s velocity, 5·sin θ, must equal 3 m/s.',
  learned:'Velocities add like arrows: put them <b>head to tail</b> and the resultant goes from the first tail to the last head. Split a vector into parts (components) along x and y to add them: v<sub>x</sub> = v·sin θ, v<sub>y</sub> = v·cos θ.',
  formula:'<b>v</b><sub>ground</sub> = <b>v</b><sub>boat</sub> + <b>v</b><sub>river</sub>     5·sin θ = 3  →  θ = 36.9°',
  controls:[{id:'th',label:'Heading upstream θ',min:0,max:80,step:0.5,value:10,unit:'°'}],
  buttons:[{id:'go',label:'🛶 Paddle across'}],
  init(s){ s.data={x:0,y:0,run:false,trail:[]}; },
  vel(s){ const t=s.p.th*Math.PI/180; return [3-5*Math.sin(t),5*Math.cos(t)]; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data, [vx,vy]=this.vel(s);
    if(d.run){ const k=dt*5; d.x+=vx*k; d.y+=vy*k; if(d.trail.length<400) d.trail.push([d.x,d.y]);
      if(d.y>=80){ d.run=false; const drift=d.x-(d.y-80)*vx/vy; d.x=drift; d.y=80;
        if(Math.abs(drift)<=4){ s.toast('Docked! ⚓',true); s.win(); }
        else { s.toast(drift>0?'Swept downstream':'Too far upstream'); s.say('You landed <b>'+Math.abs(drift).toFixed(1)+' m</b> '+(drift>0?'downstream':'upstream')+'. Sideways speed = 3 − 5·sin θ = <b>'+vx.toFixed(2)+' m/s</b>. Make it zero!'); } } }
    s.readout('<span class="k">Boat (in water):</span> 5 m/s at '+s.p.th+'° upstream<br><span class="k">Sideways:</span> 3 − 5·sin θ = <b>'+vx.toFixed(2)+' m/s</b><br><span class="k">Across:</span> 5·cos θ = '+vy.toFixed(2)+' m/s<br><span class="k">Resultant speed:</span> '+Math.hypot(vx,vy).toFixed(2)+' m/s');
  },
  draw(ctx,s){
    const d=s.data, X=x=>480+x*4.2, Y=y=>440-y*4.2, [vx,vy]=this.vel(s), t=s.t;
    ctx.fillStyle='#6fb34a'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#2b86c5'; ctx.fillRect(0,Y(80),W,Y(0)-Y(80));
    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2; for(let i=0;i<14;i++){ const yy=Y(6+i*5.4), off=(t*60+i*53)%120; for(let x=-120+off;x<W;x+=120){ ctx.beginPath(); ctx.moveTo(x,yy); ctx.lineTo(x+40,yy); ctx.stroke(); } }
    ctx.fillStyle='#8b5a2b'; ctx.fillRect(X(-6),Y(80)-26,X(6)-X(-6),26); U.text(ctx,'DOCK',X(0),Y(80)-8,{align:'center',size:13,color:'#fff'});
    ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.setLineDash([5,6]); ctx.beginPath(); ctx.moveTo(X(0),Y(0)); ctx.lineTo(X(0),Y(80)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle='#ffd166'; ctx.lineWidth=2; ctx.beginPath(); d.trail.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y))); ctx.stroke();
    const bx=X(d.x), by=Y(d.y), th=s.p.th*Math.PI/180;
    ctx.save(); ctx.translate(bx,by); ctx.rotate(-th); ctx.fillStyle='#c0392b'; ctx.beginPath(); ctx.moveTo(0,-22); ctx.quadraticCurveTo(12,0,8,18); ctx.lineTo(-8,18); ctx.quadraticCurveTo(-12,0,0,-22); ctx.fill(); ctx.restore();
    // vector triangle
    const o=[120,490], sc=26; U.arrow(ctx,o[0],o[1],o[0]-5*Math.sin(th)*sc,o[1]-5*Math.cos(th)*sc,'#ff4f6d',4,'boat');
    const hx=o[0]-5*Math.sin(th)*sc, hy=o[1]-5*Math.cos(th)*sc; U.arrow(ctx,hx,hy,hx+3*sc,hy,'#3df5ff',4,'river');
    U.arrow(ctx,o[0],o[1],o[0]+vx*sc,o[1]-vy*sc,'#ffd166',5,'resultant');
    U.text(ctx,'→ 3 m/s',W-90,Y(40),{size:14,color:'#fff'});
  }
});

/* Projectile motion — Over the Wall */
addGame({
  id:'projectile', cat:'mech', icon:'🎈', title:'Water Balloon Lob', law:'Projectile Motion',
  chapter:'NCERT Class 11 · Motion in a Plane',
  mission:'Lob the water balloon <b>over the 8 m wall</b> (15 m away) and splash the target <b>35 m</b> away (±1.5 m). The launcher always fires at <b>20 m/s</b> — you choose the angle.',
  hint:'Range R = v²·sin 2θ / g. Two angles give the same range (θ and 90° − θ), but only one of them clears the wall. Horizontal speed stays constant; vertical speed changes by g every second.',
  learned:'A projectile moves <b>sideways at constant speed</b> and <b>up-and-down with constant acceleration g</b> at the same time. Together they make a parabola. Complementary angles (like 30° and 60°) land at the same range — 45° goes farthest.',
  formula:'x = v·cos θ·t     y = v·sin θ·t − ½·g·t²     R = v²·sin 2θ / g',
  controls:[{id:'th',label:'Launch angle θ',min:5,max:85,step:0.5,value:45,unit:'°'}],
  buttons:[{id:'go',label:'🎈 Launch'}],
  init(s){ s.data={t:0,run:false,trail:[],hit:null}; },
  pos(s,t){ const a=s.p.th*Math.PI/180; return [20*Math.cos(a)*t, 20*Math.sin(a)*t-4.9*t*t]; },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); } },
  update(s,dt){
    const d=s.data;
    if(d.run){ d.t+=dt*1.3; let [x,y]=this.pos(s,d.t); d.trail.push([x,y]);
      const [xp,yp]=d.trail.length>1?d.trail[d.trail.length-2]:[0,0];
      if(xp<15 && x>=15 && (yp+(y-yp)*(15-xp)/(x-xp))<8){ d.run=false; d.hit=[15,yp+(y-yp)*(15-xp)/(x-xp)]; s.toast('SPLAT on the wall!'); Theme.emit(60+15*20,460-d.hit[1]*20,{n:40,colors:['#7fd3ff','#fff'],speed:240,life:.6}); s.say('Height at the wall: <b>'+d.hit[1].toFixed(1)+' m</b>. You need more than 8 m — try the other angle that gives the same range.'); }
      else if(y<0 && d.t>0.1){ d.run=false; const R=400*Math.sin(2*s.p.th*Math.PI/180)/9.8; d.hit=[R,0];
        if(Math.abs(R-35)<=1.5){ s.toast('BULLSEYE SPLASH! 💦',true); Theme.emit(60+R*20,460,{n:60,colors:['#7fd3ff','#3df5ff','#fff'],speed:300,life:.8}); s.win(); }
        else { s.toast(R<35?'Too short':'Too long'); s.say('Range R = v²·sin 2θ / g = 400 × sin '+(2*s.p.th)+'° / 9.8 = <b>'+R.toFixed(1)+' m</b>. Target is 35 m.'); } } }
    const a=s.p.th*Math.PI/180;
    s.readout('<span class="k">vₓ = 20·cos θ:</span> '+(20*Math.cos(a)).toFixed(1)+' m/s (constant)<br><span class="k">v<sub>y</sub> start = 20·sin θ:</span> '+(20*Math.sin(a)).toFixed(1)+' m/s<br><span class="k">Max height:</span> '+(400*Math.sin(a)**2/19.6).toFixed(1)+' m · <span class="k">range:</span> '+(400*Math.sin(2*a)/9.8).toFixed(1)+' m');
  },
  draw(ctx,s){
    const d=s.data, X=x=>60+x*20, Y=y=>460-y*20; U.sky(ctx); P2.ground(ctx,460);
    ctx.fillStyle='#9c6b4a'; ctx.fillRect(X(15)-10,Y(8),20,Y(0)-Y(8)); ctx.fillStyle='rgba(0,0,0,.15)'; for(let y=0;y<8;y++) ctx.fillRect(X(15)-10,Y(y+1),20,2);
    U.text(ctx,'8 m',X(15)+16,Y(8)+14,{size:13,bg:'rgba(255,255,255,.8)'});
    ['#c0392b','#fff','#c0392b'].forEach((c,i)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(X(35),462,48-i*15,10-i*3,0,0,7); ctx.fill(); });
    ctx.strokeStyle='rgba(0,0,0,.25)'; ctx.setLineDash([4,6]); ctx.beginPath(); for(let t=0;t<4.2;t+=0.05){ const [x,y]=this.pos(s,t); if(y<-0.5) break; t?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)); } ctx.stroke(); ctx.setLineDash([]);
    const a=s.p.th*Math.PI/180; ctx.save(); ctx.translate(X(0),Y(0)); ctx.rotate(-a); ctx.fillStyle='#3a2b6a'; ctx.fillRect(0,-8,46,16); ctx.restore(); ctx.fillStyle='#2b2340'; ctx.beginPath(); ctx.arc(X(0),Y(0),14,0,7); ctx.fill();
    ctx.strokeStyle='#3a6fd8'; ctx.lineWidth=3; ctx.beginPath(); d.trail.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y))); ctx.stroke();
    if(d.run && d.trail.length){ const [x,y]=d.trail[d.trail.length-1]; ctx.fillStyle='#3df5ff'; ctx.beginPath(); ctx.arc(X(x),Y(y),10,0,7); ctx.fill();
      const vx=20*Math.cos(a), vy=20*Math.sin(a)-9.8*d.t; U.arrow(ctx,X(x),Y(y),X(x)+vx*3,Y(y),'#2f8f6b',3,'vₓ'); U.arrow(ctx,X(x),Y(y),X(x),Y(y)-vy*3,'#e8573f',3,'vᵧ'); }
  }
});

/* Laws of friction — Ramp Delivery */
addGame({
  id:'friction', cat:'mech', icon:'📦', title:'Ramp Delivery', law:'Laws of Friction',
  chapter:'NCERT Class 11 · Laws of Motion',
  mission:'Slide the crate down the <b>4 m</b> ramp into the truck. It sticks until the ramp is steep enough (static friction μ<sub>s</sub> = 0.60), then slides with kinetic friction μ<sub>k</sub> = 0.40. It must reach the bottom slower than <b>4 m/s</b> or the vase inside breaks! Choose the ramp angle.',
  hint:'The crate starts sliding when tan θ > μ<sub>s</sub>. Once sliding, a = g(sin θ − μ<sub>k</sub>·cos θ) and v² = 2·a·4. Does the crate\'s mass change anything? Try it!',
  learned:'Friction ≈ <b>μ × normal force</b>. Static friction (before sliding) is larger than kinetic friction (while sliding). Friction does <b>not</b> depend on the contact area — and on a ramp, the mass cancels out of the motion completely.',
  formula:'f ≤ μ<sub>s</sub>·N     f<sub>k</sub> = μ<sub>k</sub>·N     slides when tan θ > μ<sub>s</sub>     a = g(sin θ − μ<sub>k</sub> cos θ)',
  controls:[{id:'th',label:'Ramp angle θ',min:5,max:60,step:0.5,value:20,unit:'°'},{id:'m',label:'Crate mass',min:5,max:60,step:5,value:20,unit:' kg'}],
  buttons:[{id:'go',label:'📦 Let go'}],
  init(s){ s.data={x:0,v:0,run:false,stuck:false}; },
  change(s){ if(!s.data.run) this.init(s); },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); const d=s.data; s.attempt(); const t=s.p.th*Math.PI/180;
      if(Math.tan(t)<=0.6){ d.stuck=true; s.toast('It won\'t budge'); s.say('Static friction can hold up to μ<sub>s</sub>·N. Pulling force down the ramp m·g·sin θ is smaller, because tan '+s.p.th+'° = <b>'+Math.tan(t).toFixed(2)+'</b> ≤ 0.60.'); }
      else d.run=true; } },
  update(s,dt){
    const d=s.data, t=s.p.th*Math.PI/180, a=P2.g*(Math.sin(t)-0.4*Math.cos(t));
    if(d.run){ const k=dt; d.v+=a*k; d.x+=d.v*k; if(d.x>=4){ d.x=4; d.run=false; const vf=Math.sqrt(2*a*4);
        if(vf>4){ s.toast('CRASH! The vase broke 💔'); Theme.emit(820,420,{n:40,colors:['#f2e6d9','#c49a6c'],speed:260,life:.6,shape:'rect'}); s.say('Arrival speed √(2·a·L) = <b>'+vf.toFixed(2)+' m/s</b>. Use a gentler slope — but steep enough that it starts sliding.'); }
        else { s.toast('Safe delivery! 🚚',true); s.win(); } } }
    const N=s.p.m*P2.g*Math.cos(t);
    s.readout('<span class="k">tan θ:</span> '+Math.tan(t).toFixed(3)+' (slides if > 0.600)<br><span class="k">Normal force N:</span> '+N.toFixed(0)+' N · <span class="k">max static friction:</span> '+(0.6*N).toFixed(0)+' N<br><span class="k">Pull down ramp:</span> '+(s.p.m*P2.g*Math.sin(t)).toFixed(0)+' N<br><span class="k">Sliding a:</span> '+(Math.tan(t)>0.6?a.toFixed(2)+' m/s²':'—')+' · <span class="k">speed:</span> '+d.v.toFixed(2)+' m/s');
  },
  draw(ctx,s){
    const d=s.data, t=s.p.th*Math.PI/180, L=4*90, bx=760, by=440, tx=bx-L*Math.cos(t), ty=by-L*Math.sin(t);
    U.lab(ctx); ctx.fillStyle='#c9a46a'; ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(bx,by); ctx.lineTo(tx,by); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#8b6a3a'; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle='#3a6fd8'; ctx.fillRect(bx+10,360,180,90); ctx.fillStyle='#2b2340'; ctx.beginPath(); ctx.arc(bx+50,456,16,0,7); ctx.arc(bx+150,456,16,0,7); ctx.fill(); U.text(ctx,'TRUCK',bx+100,410,{align:'center',size:16,color:'#fff'});
    { const tA=ANIM_NOW(); ctx.fillStyle='#555'; ctx.fillRect(bx+164,330,8,30); for(let k=0;k<4;k++){ const u=(tA*0.35+k/4)%1; ctx.fillStyle='rgba(120,120,130,'+(0.45*(1-u))+')'; ctx.beginPath(); ctx.arc(bx+168-u*10+Math.sin(u*6+k)*3,326-u*70,4+u*9,0,7); ctx.fill(); } } /* the waiting truck idles: exhaust puffs rise */
    ctx.strokeStyle='#2b2340'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(bx,by,50,Math.PI,Math.PI+t); ctx.stroke(); U.text(ctx,s.p.th+'°',bx-70,by-8,{size:14});
    const sz=26+s.p.m*0.4, cx=tx+(bx-tx)*d.x/4, cy=ty+(by-ty)*d.x/4;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(t); ctx.fillStyle='#b5793c'; ctx.fillRect(-sz/2,-sz,sz,sz); ctx.strokeStyle='#6b4423'; ctx.lineWidth=2; ctx.strokeRect(-sz/2,-sz,sz,sz); ctx.beginPath(); ctx.moveTo(-sz/2,-sz); ctx.lineTo(sz/2,0); ctx.stroke(); U.text(ctx,'⚱',0,-sz/2+6,{align:'center',size:14}); ctx.restore();
    const mx=cx-Math.sin(t)*sz/2, my=cy-Math.cos(t)*sz/2;
    U.arrow(ctx,mx,my,mx,my+70,'#2b2340',3,'mg'); U.arrow(ctx,mx,my,mx-Math.sin(t)*60,my-Math.cos(t)*60,'#2f8f6b',3,'N');
    U.arrow(ctx,mx,my,mx-Math.cos(t)*50,my-Math.sin(t)*50,'#e8573f',3,'f');
  }
});

/* Conservation of angular momentum — Skater Spin */
addGame({
  id:'angmom', cat:'mech', icon:'⛸️', title:'Quad Jump', law:'Conservation of Angular Momentum',
  chapter:'NCERT Class 11 · System of Particles and Rotational Motion',
  mission:'The skater takes off spinning <b>1.5 turns/s</b> with arms wide (0.9 m). She is in the air for exactly <b>1 s</b> and needs <b>4 turns</b> (±0.2) for a clean quad. Choose how far to pull her arms in during the jump.',
  hint:'In the air nothing twists her, so L = I·ω stays the same. Her moment of inertia is I = 1 + 6·r² (kg·m²). At the start L = 5.86 × 1.5 = 8.79. For ω = 4 turns/s, what I — and what r — do you need?',
  learned:'With no outside twisting force (torque), <b>angular momentum L = I·ω is conserved</b>. Pulling mass closer to the spin axis lowers I, so ω must rise. That\'s why skaters, divers and cats spin faster when they tuck in.',
  formula:'I₁·ω₁ = I₂·ω₂     I = I<sub>body</sub> + Σ m·r²',
  controls:[{id:'r',label:'Arm reach in the air',min:0.2,max:0.9,step:0.01,value:0.7,unit:' m'}],
  buttons:[{id:'go',label:'⛸️ Jump!'}],
  I:r=>1+6*r*r, L:(1+6*0.81)*1.5,
  init(s){ s.data={ang:0,air:-1,turns:0,r:0.9}; },
  action(s,id){ if(id==='go'&&s.data.air<0&&!s.done){ s.data.air=0; s.data.turns=0; s.attempt(); } },
  update(s,dt){
    const d=s.data; let w=1.5;
    if(d.air>=0){ d.air+=dt*0.5; d.r+=(s.p.r-d.r)*Math.min(1,dt*20); w=this.L/this.I(s.p.r); d.turns=w*Math.min(1,d.air); d.ang+=w*2*Math.PI*dt*0.5;
      if(d.air>=1){ d.air=-1; d.r=0.9; const T=this.L/this.I(s.p.r);
        if(Math.abs(T-4)<=0.2){ s.toast('CLEAN QUAD! 🏅',true); Theme.emit(480,260,{n:60,colors:['#9fe3ff','#fff','#ffd166'],speed:280,life:.8}); s.win(); }
        else { s.toast(T<4?'Under-rotated — fell!':'Over-rotated — fell!'); s.say('ω = L / I = 8.79 / (1 + 6×'+s.p.r.toFixed(2)+'²) = 8.79 / '+this.I(s.p.r).toFixed(2)+' = <b>'+T.toFixed(2)+' turns/s</b>. You need 4.'); } } }
    else { d.ang+=1.5*2*Math.PI*dt*0.5; }
    const r=d.air>=0?s.p.r:0.9, I=this.I(r), om=this.L/I;
    s.readout('<span class="k">Arm reach:</span> '+r.toFixed(2)+' m · <span class="k">I = 1 + 6r²:</span> '+I.toFixed(2)+' kg·m²<br><span class="k">ω = L/I:</span> <b>'+om.toFixed(2)+' turns/s</b><br><span class="k">L = I·ω:</span> '+(I*om).toFixed(2)+' (constant)<br><span class="k">Turns so far:</span> '+d.turns.toFixed(2));
  },
  draw(ctx,s){
    const d=s.data, cx=480, cy=270; const g=ctx.createRadialGradient(cx,cy,40,cx,cy,520); g.addColorStop(0,'#f4fbff'); g.addColorStop(1,'#a9d3f0'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(120,170,210,.35)'; ctx.lineWidth=2; for(let i=1;i<6;i++){ ctx.beginPath(); ctx.arc(cx,cy,i*45,0,7); ctx.stroke(); }
    const sc=1+(d.air>=0?Math.sin(Math.PI*d.air)*0.25:0), arm=(d.air>=0?d.r:0.9)*170*sc;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(d.ang);
    ctx.fillStyle='rgba(0,0,0,.12)'; ctx.beginPath(); ctx.ellipse(0,0,arm+10,30,0,0,7); ctx.fill();
    ctx.strokeStyle='#8e44ad'; ctx.lineWidth=12*sc; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-arm,0); ctx.lineTo(arm,0); ctx.stroke();
    ctx.fillStyle='#8e44ad'; ctx.beginPath(); ctx.ellipse(0,0,34*sc,24*sc,0,0,7); ctx.fill(); ctx.fillStyle='#f1c27d'; ctx.beginPath(); ctx.arc(0,0,16*sc,0,7); ctx.fill(); ctx.fillStyle='#5b3a1a'; ctx.beginPath(); ctx.arc(-4*sc,0,12*sc,Math.PI/2,Math.PI*1.5); ctx.fill();
    ctx.fillStyle='#f1c27d'; ctx.beginPath(); ctx.arc(-arm,0,8*sc,0,7); ctx.arc(arm,0,8*sc,0,7); ctx.fill(); ctx.restore();
    U.text(ctx,d.air>=0?'IN THE AIR · '+d.turns.toFixed(1)+' turns':'spinning on the ice (top view)',cx,40,{align:'center',size:18,color:'#2b2340',bg:'rgba(255,255,255,.75)'});
    if(d.air>=0){ ctx.fillStyle='#3a6fd8'; ctx.fillRect(330,480,300*Math.min(1,d.air),10); ctx.strokeStyle='#3a6fd8'; ctx.strokeRect(330,480,300,10); }
  }
});
