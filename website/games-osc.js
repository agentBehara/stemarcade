/* ================= SOUND & OSCILLATIONS ================= */
const Tone = (() => { let A=null; const ctx=()=>{ try{ A=A||new (window.AudioContext||window.webkitAudioContext)(); if(A.state==='suspended') A.resume(); }catch(e){ A=null; } return A; };
  return { play(segs){ const a=ctx(); if(!a) return; try{ const o=a.createOscillator(), g=a.createGain(); o.type='sawtooth'; let t=a.currentTime; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.06,t+0.03);
      segs.forEach(([f,dur])=>{ o.frequency.setValueAtTime(f,t); t+=dur; }); g.gain.setValueAtTime(0.06,t-0.05); g.gain.linearRampToValueAtTime(0,t);
      const lp=a.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2500; o.connect(lp).connect(g).connect(a.destination); o.start(); o.stop(t+0.02); }catch(e){} } }; })();

/* Reflection of sound — Sonar Fishing */
addGame({
  id:'echo', cat:'osc', icon:'🐟', title:'Sonar Fishing', law:'Reflection of Sound (Echo)',
  chapter:'NCERT Class 9 · Sound',
  mission:'Find the fish! Press <b>PING</b>: a sound pulse travels down through sea water at <b>1500 m/s</b>, bounces off the fish school and comes back. Read the echo time, then lower the net to the fish depth (±10 m). Pinging is free.',
  hint:'The echo travels <b>down and back up</b>, so it covers twice the depth. Depth = speed × time ÷ 2.',
  learned:'Sound reflects from surfaces just like light, with angle of incidence = angle of reflection. An <b>echo</b> returns after t = 2d / v. Ships (sonar), bats and dolphins (echolocation) and doctors (ultrasound) all measure distance this way. Sound is faster in water (≈1500 m/s) than in air (≈343 m/s).',
  formula:'d = v · t / 2',
  controls:[{id:'n',label:'Net depth',min:0,max:400,step:5,value:100,unit:' m'}],
  buttons:[{id:'ping',label:'📡 PING',sec:true},{id:'drop',label:'🎣 Drop the net'}],
  init(s){ s.data={depth:60+Math.floor(Math.random()*65)*5,p:-1,echo:null,net:-1,reveal:0}; },
  action(s,id){ let d=s.data; if(s.done) return;
    if(id==='ping'&&d.p<0){ d.p=0; Music.sfx('click'); }
    if(id==='drop'&&d.net<0){ s.attempt(); d.net=0; } },
  update(s,dt){ const d=s.data, T=2*d.depth/1500;
    if(d.p>=0){ d.p+=dt/ (T*3); if(d.p>=1){ d.p=-1; d.echo=T; Music.sfx('good'); } }
    if(d.net>=0){ d.net=Math.min(s.p.n,d.net+dt*160); if(d.net>=s.p.n){ const off=s.p.n-d.depth; d.net=-1;
        if(Math.abs(off)<=10){ d.reveal=1; s.toast('Big catch! 🐟🐟🐟',true); s.win(); }
        else { s.toast(off<0?'Net too shallow':'Net too deep'); s.say('The net was at '+s.p.n+' m. '+(d.echo?'Echo time '+d.echo.toFixed(3)+' s → depth = 1500 × '+d.echo.toFixed(3)+' ÷ 2 = <b>'+(1500*d.echo/2).toFixed(0)+' m</b>.':'Ping first to measure the echo time!')); } } }
    s.readout('<span class="k">Speed of sound in sea water:</span> 1500 m/s<br><span class="k">Echo time:</span> <b>'+(d.echo?d.echo.toFixed(3)+' s':'— press PING')+'</b><br><span class="k">Net depth:</span> '+s.p.n+' m'); },
  draw(ctx,s){
    const d=s.data, Y=m=>110+m*0.95; const g=ctx.createLinearGradient(0,90,0,H); g.addColorStop(0,'#2a8fd0'); g.addColorStop(1,'#04203d'); ctx.fillStyle='#9ed8ff'; ctx.fillRect(0,0,W,110); ctx.fillStyle=g; ctx.fillRect(0,110,W,H);
    ctx.fillStyle='#c0392b'; ctx.beginPath(); ctx.moveTo(380,80); ctx.lineTo(580,80); ctx.lineTo(555,112); ctx.lineTo(405,112); ctx.closePath(); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(450,48,50,32);
    for(let m=0;m<=400;m+=50){ ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(40,Y(m),14,2); U.text(ctx,m+' m',60,Y(m)+5,{size:12,color:'rgba(255,255,255,.7)'}); }
    const fy=Y(d.depth); ctx.globalAlpha=d.reveal?1:0.18; for(let i=0;i<9;i++){ const fx=620+((s.t*25+i*41)%160)-80, yy=fy+Math.sin(i*2.1+s.t)*14; ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.ellipse(fx,yy,12,6,0,0,7); ctx.fill(); } ctx.globalAlpha=1;
    if(d.p>=0){ const down=d.p<0.5, f=down?d.p*2:(1-d.p)*2, y=110+(fy-110)*f; ctx.strokeStyle=down?'#3df5ff':'#ffd166'; ctx.lineWidth=3; for(let k=0;k<3;k++){ ctx.beginPath(); ctx.arc(480,y-k*10,60+k*12,0.3*Math.PI+(down?0:Math.PI),0.7*Math.PI+(down?0:Math.PI)); ctx.stroke(); } }
    const ny=d.net>=0?Y(d.net):Y(s.p.n); ctx.strokeStyle='#ddd'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(560,100); ctx.lineTo(620,ny-20); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.8)'; for(let i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(620+i*12,ny-20); ctx.lineTo(620+i*16,ny+20); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(572,ny+20); ctx.lineTo(668,ny+20); ctx.stroke();
    if(d.echo) U.text(ctx,'echo: '+d.echo.toFixed(3)+' s',820,60,{align:'center',size:20,font:'Baloo 2',bg:'rgba(255,255,255,.85)'});
  }
});

/* Simple harmonic motion — Seconds Pendulum */
addGame({
  id:'shm', cat:'osc', icon:'🕰️', title:'Grandfather Clock', law:'Simple Harmonic Motion (Pendulum)',
  chapter:'NCERT Class 11 · Oscillations',
  mission:'Build a <b>seconds pendulum</b>: each swing (one tick) takes 1 s, so a full back-and-forth takes <b>T = 2 s</b>. Set the length so the clock loses or gains less than 0.6 s in a minute. Does the mass of the bob matter? Try it!',
  hint:'For small swings T = 2π√(L/g), with g = 9.8 m/s². Square both sides: L = g·T² / 4π². The mass doesn\'t appear in the formula at all!',
  learned:'In <b>simple harmonic motion</b> the restoring force is proportional to the displacement, so the object swings back and forth with a fixed period. For a pendulum T = 2π√(L/g): only the <b>length</b> and <b>gravity</b> matter — not the mass, and (for small swings) not how far it swings.',
  formula:'T = 2π √(L / g)      x(t) = A·sin(2πt / T)',
  controls:[{id:'L',label:'Pendulum length L',min:0.2,max:2,step:0.005,value:0.6,unit:' m',dec:3},{id:'m',label:'Bob mass',min:0.1,max:5,step:0.1,value:1,unit:' kg'}],
  buttons:[{id:'go',label:'⏱ Test for 1 minute'}],
  T(s){ return 2*Math.PI*Math.sqrt(s.p.L/9.8); },
  init(s){ s.data={ph:0,test:-1}; },
  action(s,id){ if(id==='go'&&s.data.test<0&&!s.done){ s.data.test=0; s.attempt(); } },
  update(s,dt){ const d=s.data, T=this.T(s); d.ph+=dt/T;
    if(d.test>=0){ d.test+=dt/2.5; if(d.test>=1){ d.test=-1; const clock=60*2/T;
        if(Math.abs(clock-60)<0.6){ s.toast('Keeps perfect time! 🕰',true); s.win(); }
        else { s.toast(clock>60?'Clock runs fast':'Clock runs slow'); s.say('T = 2π√('+s.p.L.toFixed(3)+'/9.8) = <b>'+T.toFixed(3)+' s</b>, so in 60 real seconds the clock counts '+clock.toFixed(1)+' s. '+(clock>60?'Make the pendulum longer.':'Make it shorter.')); } } }
    s.readout('<span class="k">Period T = 2π√(L/g):</span> <b>'+T.toFixed(3)+' s</b> (target 2.000 s)<br><span class="k">One tick (½T):</span> '+(T/2).toFixed(3)+' s<br><span class="k">Bob mass:</span> '+s.p.m+' kg — changes nothing!'); },
  draw(ctx,s){
    const d=s.data, T=this.T(s), ox=330, oy=50; ctx.fillStyle='#3b2416'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#5a3620'; U.rr(ctx,200,20,260,490,20); ctx.fill(); ctx.fillStyle='#2a170c'; ctx.fillRect(225,170,210,320);
    const Lpx=60+s.p.L*190, a=0.32*Math.sin(2*Math.PI*d.ph), bx=ox+Math.sin(a)*Lpx, by=oy+Math.cos(a)*Lpx+100;
    ctx.fillStyle='#f3e3c3'; ctx.beginPath(); ctx.arc(ox,110,70,0,7); ctx.fill(); ctx.strokeStyle='#2b2340'; ctx.lineWidth=3; ctx.stroke();
    const secs=d.test>=0?d.test*60*2/T:0; const ha=secs/60*2*Math.PI-Math.PI/2; ctx.strokeStyle='#c0392b'; ctx.beginPath(); ctx.moveTo(ox,110); ctx.lineTo(ox+Math.cos(ha)*58,110+Math.sin(ha)*58); ctx.stroke();
    for(let i=0;i<12;i++){ const q=i/12*2*Math.PI; ctx.fillStyle='#2b2340'; ctx.fillRect(ox+Math.cos(q)*60-2,110+Math.sin(q)*60-2,4,4); }
    ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(ox,oy+100); ctx.lineTo(bx,by); ctx.stroke();
    const r=10+Math.sqrt(s.p.m)*9; const g=ctx.createRadialGradient(bx-r/3,by-r/3,2,bx,by,r); g.addColorStop(0,'#fff3b0'); g.addColorStop(1,'#b8860b'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(bx,by,r,0,7); ctx.fill();
    // real stopwatch vs clock
    U.text(ctx,'Real stopwatch',720,120,{align:'center',size:16,color:'#f3e3c3'}); U.text(ctx,(d.test>=0?d.test*60:0).toFixed(1)+' s',720,170,{align:'center',size:40,color:'#fff',font:'Baloo 2'});
    U.text(ctx,'Pendulum clock',720,260,{align:'center',size:16,color:'#f3e3c3'}); U.text(ctx,secs.toFixed(1)+' s',720,310,{align:'center',size:40,color:'#ffd166',font:'Baloo 2'});
    // x-t trace
    ctx.strokeStyle='#22f5c1'; ctx.lineWidth=2; ctx.beginPath(); for(let i=0;i<300;i++){ const tt=d.ph*T-(300-i)/100, x=Math.sin(2*Math.PI*tt/T); i?ctx.lineTo(560+i,430-x*40):ctx.moveTo(560+i,430-x*40); } ctx.stroke(); U.text(ctx,'x(t) = A sin(2πt/T)',570,490,{size:13,color:'#ccd'});
  }
});

/* Doppler effect — Horn Tuner */
addGame({
  id:'doppler', cat:'osc', icon:'🚗', title:'Doppler DJ', law:'Doppler Effect',
  chapter:'NCERT Class 11 · Waves',
  mission:'The sports car\'s horn plays <b>800 Hz</b>. The DJ standing by the road wants it to sound exactly like the note A<sub>5</sub> = <b>880 Hz</b> (±5 Hz) as the car drives toward her. Choose the car\'s speed. (Sound travels at 343 m/s.) Turn on your sound!',
  hint:'A source moving toward you squashes the waves together: f\' = f · v / (v − v<sub>s</sub>). Rearranged: v<sub>s</sub> = v·(1 − f/f\').',
  learned:'<b>Doppler effect:</b> when a sound source moves toward you, the wave crests bunch up — you hear a <b>higher</b> pitch. As it moves away they spread out — a <b>lower</b> pitch. Police radar, weather radar and astronomers measuring star speeds all use the Doppler effect.',
  formula:'f\' = f · v / (v − v<sub>s</sub>)  (approaching)      f\' = f · v / (v + v<sub>s</sub>)  (leaving)',
  controls:[{id:'v',label:'Car speed vₛ',min:0,max:60,step:0.5,value:15,unit:' m/s'}],
  buttons:[{id:'go',label:'🚗 Drive past'}],
  fa(s){ return 800*343/(343-s.p.v); }, fr(s){ return 800*343/(343+s.p.v); },
  init(s){ s.data={x:-0.12,run:false,waves:[],em:0}; },
  action(s,id){ if(id==='go'&&!s.data.run&&!s.done){ this.init(s); s.data.run=true; s.attempt(); Tone.play([[this.fa(s),1.3],[this.fr(s),1.0]]); } },
  update(s,dt){ const d=s.data;
    if(d.run){ d.x+=dt*0.5; d.em+=dt; if(d.em>0.07){ d.em=0; d.waves.push([d.x,0]); } d.waves.forEach(w=>w[1]+=dt);
      if(d.x>1.2){ d.run=false; const f=this.fa(s);
        if(Math.abs(f-880)<=5){ s.toast('Perfect A! 🎵',true); s.win(); }
        else { s.toast(f<880?'Pitch too low':'Pitch too high'); s.say('Approaching pitch f\' = 800 × 343 / (343 − '+s.p.v+') = <b>'+f.toFixed(0)+' Hz</b>. '+(f<880?'Drive faster.':'Drive slower.')); } } }
    else d.waves.forEach(w=>w[1]+=dt);
    d.waves=d.waves.filter(w=>w[1]<1.6);
    s.readout('<span class="k">Horn (in the car):</span> 800 Hz<br><span class="k">Heard approaching:</span> <b>'+this.fa(s).toFixed(0)+' Hz</b> (target 880)<br><span class="k">Heard leaving:</span> '+this.fr(s).toFixed(0)+' Hz'); },
  draw(ctx,s){
    const d=s.data, X=x=>80+x*720, roadY=360; U.sky(ctx,'#2b2f6b','#e88aa5'); ctx.fillStyle='#3a3a48'; ctx.fillRect(0,roadY,W,100); ctx.fillStyle='#ffd166'; for(let x=0;x<W;x+=60) ctx.fillRect(x,roadY+48,30,4); ctx.fillStyle='#4a6b3a'; ctx.fillRect(0,roadY+100,W,H);
    const vs=s.p.v, k=vs/343;
    d.waves.forEach(([x0,age])=>{ const r=age*343*0.9; ctx.strokeStyle='rgba(255,255,255,'+(0.6*(1-age/1.6))+')'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(X(x0),roadY+20,r,0,7); ctx.stroke(); });
    const cx=X(d.x); ctx.fillStyle='#e8573f'; U.rr(ctx,cx-50,roadY+2,100,30,10); ctx.fill(); ctx.fillStyle='#ff8a6b'; U.rr(ctx,cx-26,roadY-18,52,24,8); ctx.fill(); ctx.fillStyle='#9fe3ff'; ctx.fillRect(cx-18,roadY-14,36,14); ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(cx-30,roadY+34,10,0,7); ctx.arc(cx+30,roadY+34,10,0,7); ctx.fill();
    const lx=X(0.55); P2.person(ctx,lx,roadY-4,1.3,'#fff'); U.text(ctx,'🎧 DJ',lx,roadY-64,{align:'center',size:15,color:'#fff'});
    U.text(ctx,'squashed waves ahead → higher pitch',X(0.55)+60,90,{size:14,color:'#fff'}); U.text(ctx,'vₛ / v = '+k.toFixed(3),20,40,{size:14,color:'#fff'});
    U.text(ctx,(d.run&&d.x>0.55?this.fr(s):this.fa(s)).toFixed(0)+' Hz',lx,roadY-90,{align:'center',size:24,color:'#ffd166',font:'Baloo 2'});
  }
});
