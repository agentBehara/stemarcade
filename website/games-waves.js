/* ================= LIGHT, WAVES & ATOMS ================= */

function segHit(o,d,a,b){ // ray o + t d vs segment a-b → t or null
  const ex=b[0]-a[0], ey=b[1]-a[1], den=d[0]*ey-d[1]*ex; if(Math.abs(den)<1e-9) return null;
  const t=((a[0]-o[0])*ey-(a[1]-o[1])*ex)/den, u=((a[0]-o[0])*d[1]-(a[1]-o[1])*d[0])/den;
  return (t>1e-6 && u>=0 && u<=1)?t:null; }
// light pulses moving along a polyline at a steady speed (sp px/s, gap px apart); speeds[i] scales segment i (e.g. 1/n in glass)
function pulses(ctx,pts,col,sp=160,gap=110,r=3.5,speeds){ const t=ANIM_NOW(); let tt=0; const seg=[]; for(let i=1;i<pts.length;i++){ const L=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]), v=sp*(speeds?speeds[i-1]:1); seg.push([tt,L/v,i]); tt+=L/v; }
  const per=gap/sp; ctx.save(); ctx.fillStyle=col; for(let k=-1;k*per<tt+per;k++){ const tau=(t%per)+k*per; if(tau<0||tau>tt) continue; const sg=seg.find(q=>tau>=q[0]&&tau<=q[0]+q[1]); if(!sg) continue; const f=(tau-sg[0])/(sg[1]||1), a=pts[sg[2]-1], b=pts[sg[2]];
    ctx.globalAlpha=0.9; ctx.beginPath(); ctx.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,r,0,7); ctx.fill(); } ctx.restore(); }
function distToSeg(p,a,b){ const vx=b[0]-a[0], vy=b[1]-a[1], l2=vx*vx+vy*vy, t=U.clamp(((p[0]-a[0])*vx+(p[1]-a[1])*vy)/l2,0,1); return Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy); }

/* 18. Law of reflection — Laser Heist */
addGame({
  id:'reflection', cat:'wave', icon:'💎', title:'Laser Heist', law:'Law of Reflection',
  chapter:'NCERT Class 10 Ch. 10 (Light) · NGSS HS-PS4-1',
  mission:'Unlock the vault! Steer the laser into the <b>diamond sensor</b> by turning the two mirrors. A steel wall blocks the direct path. You only see the beam up to the first mirror — <b>predict</b> where it goes, then fire.',
  hint:'At a mirror, the beam leaves at the <b>same angle</b> it arrived, measured from the dashed normal line. Mirror 1 must send the beam up to Mirror 2.',
  learned:'When light bounces off a mirror, <b>the angle of incidence equals the angle of reflection</b> — both measured from the normal (the line perpendicular to the mirror). That\'s why turning a mirror by 10° turns the reflected beam by 20°!',
  formula:'∠i = ∠r',
  controls:[{id:'a1',label:'Mirror 1 angle',min:0,max:180,step:1,value:90,unit:'°'},{id:'a2',label:'Mirror 2 angle',min:0,max:180,step:1,value:120,unit:'°'}],
  buttons:[{id:'fire',label:'🔴 Fire laser'}],
  geo:{laser:[60,440],m:[[420,440],[300,110]],target:[860,190],walls:[[600,250,50,270],[0,0,960,6]]},
  init(s){ s.data={show:0}; },
  trace(s,full){
    const G=this.geo, mirrors=G.m.map((c,i)=>{ const a=(i?s.p.a2:s.p.a1)*Math.PI/180, ux=Math.cos(a)*55, uy=-Math.sin(a)*55; return {a:[c[0]-ux,c[1]-uy],b:[c[0]+ux,c[1]+uy],n:[Math.sin(a),Math.cos(a)]}; });
    const segs=[]; mirrors.forEach((m,i)=>segs.push({a:m.a,b:m.b,mirror:i}));
    G.walls.forEach(([x,y,w,h])=>{ [[[x,y],[x+w,y]],[[x+w,y],[x+w,y+h]],[[x+w,y+h],[x,y+h]],[[x,y+h],[x,y]]].forEach(([a,b])=>segs.push({a,b})); });
    [[[0,0],[W,0]],[[W,0],[W,H]],[[W,H],[0,H]],[[0,H],[0,0]]].forEach(([a,b])=>segs.push({a,b}));
    let o=G.laser.slice(), d=[1,0]; const path=[o.slice()], bounces=[]; let hit=false, last=-1;
    for(let k=0;k<8;k++){
      let best=null; segs.forEach((sg,i)=>{ if(sg.mirror!=null && sg.mirror===last) return; const t=segHit(o,d,sg.a,sg.b); if(t!=null && (!best||t<best.t)) best={t,sg}; });
      if(!best) break;
      const p=[o[0]+d[0]*best.t,o[1]+d[1]*best.t];
      if(distToSeg(G.target,o,p)<24){ hit=true; const tt=(G.target[0]-o[0])*d[0]+(G.target[1]-o[1])*d[1]; path.push([o[0]+d[0]*tt,o[1]+d[1]*tt]); break; }
      path.push(p);
      if(best.sg.mirror==null || (!full && k===0 && false)) break;
      const n=mirrors[best.sg.mirror].n, dn=d[0]*n[0]+d[1]*n[1];
      bounces.push({p,n,ang:Math.acos(Math.min(1,Math.abs(dn)))*180/Math.PI,din:d.slice()});
      d=[d[0]-2*dn*n[0], d[1]-2*dn*n[1]]; o=p; last=best.sg.mirror;
      if(!full) break;
    }
    return {path,bounces,hit,mirrors};
  },
  action(s,id){
    if(id==='fire' && !s.done){ s.attempt(); s.data.show=3; const r=this.trace(s,true);
      if(r.hit){ Theme.emit(this.geo.target[0],this.geo.target[1],{n:60,colors:['#8be9ff','#ffffff','#ff4fd8'],speed:260,life:.9,size:3}); s.toast('VAULT OPEN! 💎',true); s.win(); }
      else { s.toast('Missed!'); s.say('Look at the angle labels: at each mirror the beam leaves at the same angle it came in. Rotating a mirror by 1° moves the outgoing beam by <b>2°</b> — make small changes!'); } } },
  update(s,dt){ s.data.show=Math.max(s.done?3:0,s.data.show-dt);
    const r=this.trace(s,false), b=r.bounces[0];
    s.readout('<span class="k">Mirror 1:</span> '+s.p.a1+'° &nbsp; <span class="k">Mirror 2:</span> '+s.p.a2+'°<br><span class="k">Angle of incidence at Mirror 1:</span> '+(b?'<b>'+b.ang.toFixed(1)+'°</b>':'—')+'<br><span class="k">So angle of reflection is:</span> '+(b?'<b>'+b.ang.toFixed(1)+'°</b>':'—')+'<br><span class="k">Attempts:</span> '+s.attempts); },
  draw(ctx,s){
    const G=this.geo; ctx.fillStyle='#14121f'; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(255,255,255,.04)'; for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    // walls
    ctx.fillStyle='#5b6070'; G.walls.forEach(([x,y,w,h])=>ctx.fillRect(x,y,w,h)); U.text(ctx,'STEEL',625,390,{align:'center',size:12,color:'#ccc'});
    // target
    const [tx,ty]=G.target; ctx.fillStyle='rgba(120,220,255,.15)'; ctx.beginPath(); ctx.arc(tx,ty,24,0,7); ctx.fill();
    ctx.fillStyle='#8be9ff'; ctx.beginPath(); ctx.moveTo(tx,ty-18); ctx.lineTo(tx+16,ty-4); ctx.lineTo(tx,ty+18); ctx.lineTo(tx-16,ty-4); ctx.closePath(); ctx.fill();
    U.text(ctx,'SENSOR',tx,ty+42,{align:'center',size:12,color:'#8be9ff'});
    // laser gun
    ctx.fillStyle='#c0392b'; U.rr(ctx,20,428,46,24,6); ctx.fill();
    const full=s.data.show>0, r=this.trace(s,full);
    // beam
    ctx.strokeStyle='rgba(255,40,40,.95)'; ctx.lineWidth=3; ctx.shadowColor='#ff3030'; ctx.shadowBlur=12;
    ctx.beginPath(); r.path.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.shadowBlur=0; pulses(ctx,r.path,'#ffd0d0',170,90,3);
    // mirrors
    r.mirrors.forEach((m,i)=>{ ctx.strokeStyle='#dfe8ff'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(m.a[0],m.a[1]); ctx.lineTo(m.b[0],m.b[1]); ctx.stroke();
      const c=G.m[i]; U.text(ctx,'M'+(i+1),c[0]+(i?-70:20),c[1]+(i?-10:40),{size:14,color:'#dfe8ff'}); });
    // normals + angle labels
    r.bounces.forEach(b=>{ ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=1.5; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(b.p[0]-b.n[0]*70,b.p[1]-b.n[1]*70); ctx.lineTo(b.p[0]+b.n[0]*70,b.p[1]+b.n[1]*70); ctx.stroke(); ctx.setLineDash([]);
      U.text(ctx,'i = r = '+b.ang.toFixed(0)+'°',b.p[0]+12,b.p[1]-12,{size:13,color:'#ffd27f',bg:'rgba(0,0,0,.5)'}); });
    if(!full) U.text(ctx,'Beam beyond Mirror 1 hidden — predict, then FIRE!',480,30,{align:'center',size:15,color:'#ffd27f'});
  }
});

/* 19. Snell — Light Fishing */
addGame({
  id:'snell', cat:'wave', icon:'🐟', title:'Light Fishing', law:"Snell's Law of Refraction",
  chapter:'NCERT Class 10 Ch. 10 · Class 12 Ch. 9 (Ray Optics) · NGSS HS-PS4-1',
  mission:'Tag the fish with your laser! Light <b>bends</b> when it enters water, so aiming straight at the fish won\'t work. Set the angle, then fire. Stage 1: water. Stage 2: a glass tank — it bends light even more!',
  hint:'The dashed line shows where the beam would go if light didn\'t bend. In water, light bends <b>toward the normal</b> (the vertical line). Aim a bit farther than you think!',
  learned:'Light changes speed when it moves into a new material, so it <b>bends</b>. Going into a denser material (higher n), it bends toward the normal. That\'s why a straw looks broken in water and fish look shallower than they really are.',
  formula:'n₁ · sin θ₁ = n₂ · sin θ₂',
  controls:[{id:'th',label:'Laser angle from vertical θ₁',min:5,max:80,step:0.5,value:40,unit:'°'}],
  buttons:[{id:'fire',label:'🔴 Fire!'}],
  stages:[{n:1.33,name:'Water',fish:[640,450],col:'rgba(40,140,210,'},{n:1.5,name:'Glass',fish:[520,460],col:'rgba(150,220,210,'}],
  init(s){ s.data={stage:0,show:0}; },
  ray(s){ const st=this.stages[s.data.stage], th=s.p.th*Math.PI/180, L=[140,90], surf=230;
    const xe=L[0]+(surf-L[1])*Math.tan(th), t2=Math.asin(Math.sin(th)/st.n), end=[xe+(500-surf)*Math.tan(t2),500];
    return {L,e:[xe,surf],end,t2:t2*180/Math.PI,st,straight:[xe+(500-surf)*Math.tan(th),500]}; },
  action(s,id){ if(id!=='fire' || s.done) return; s.attempt(); s.data.show=2.5;
    const r=this.ray(s), hit=distToSeg(r.st.fish,r.e,r.end)<24;
    if(hit){ Theme.emit(r.st.fish[0],r.st.fish[1],{n:40,colors:['#ff9f43','#ffffff','#3df5ff'],speed:220,life:.8,size:3}); if(s.data.stage===0){ s.toast('TAGGED! 🐟 Now: glass tank',true); s.data.stage=1; s.say('Stage 2: glass has n = 1.50 — bigger than water (1.33). Will the beam bend <b>more</b> or less?'); }
      else { s.toast('TAGGED AGAIN! 🎉',true); s.win(); } }
    else { s.toast('Missed!'); s.say('Your beam entered at '+s.p.th+'° and bent to <b>'+r.t2.toFixed(1)+'°</b> inside the '+r.st.name.toLowerCase()+'. Use n₁ sin θ₁ = n₂ sin θ₂: 1.00 × sin('+s.p.th+'°) = '+r.st.n+' × sin(θ₂).'); } },
  update(s,dt){ s.data.show=Math.max(0,s.data.show-dt); const r=this.ray(s);
    s.readout('<span class="k">Air:</span> n₁ = 1.00, θ₁ = '+s.p.th+'°<br><span class="k">'+r.st.name+':</span> n₂ = '+r.st.n+', θ₂ = '+(s.data.show>0||s.done?'<b>'+r.t2.toFixed(1)+'°</b>':'? (fire to see)')+'<br><span class="k">n₁ sin θ₁ =</span> '+Math.sin(s.p.th*Math.PI/180).toFixed(3)+'<br><span class="k">Stage:</span> '+(s.data.stage+1)+' / 2'); },
  draw(ctx,s){
    const r=this.ray(s), st=r.st, [fx,fy]=st.fish; U.sky(ctx,'#ffe6b3','#fff6e0');
    ctx.fillStyle=st.col+'.75)'; ctx.fillRect(0,230,W,H-230);
    ctx.fillStyle='#d8c08a'; ctx.fillRect(0,490,W,30);
    U.text(ctx,st.name+'  n = '+st.n,20,260,{size:16,color:'#fff'}); U.text(ctx,'Air  n = 1.00',20,215,{size:16});
    // boat & laser
    ctx.fillStyle='#8b5a2b'; ctx.beginPath(); ctx.moveTo(60,220); ctx.lineTo(200,220); ctx.lineTo(185,236); ctx.lineTo(75,236); ctx.fill();
    ctx.save(); ctx.translate(r.L[0],r.L[1]); ctx.rotate(Math.PI/2-s.p.th*Math.PI/180); ctx.fillStyle='#c0392b'; U.rr(ctx,-30,-8,36,16,4); ctx.fill(); ctx.restore();
    ctx.fillStyle='#2b2340'; ctx.fillRect(r.L[0]-3,r.L[1],6,130);
    // apparent fish
    const ay=230+(fy-230)/st.n; ctx.globalAlpha=.3; drawFish(ctx,fx,ay); ctx.globalAlpha=1;
    U.text(ctx,'looks like it\'s here',fx+34,ay-10,{size:12,color:'#2b2340'});
    drawFish(ctx,fx,fy); U.text(ctx,'real fish',fx+34,fy+4,{size:12,color:'#fff'});
    // normal
    ctx.strokeStyle='rgba(0,0,0,.4)'; ctx.setLineDash([5,5]); ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(r.e[0],140); ctx.lineTo(r.e[0],340); ctx.stroke();
    // incident
    ctx.strokeStyle='#ff2020'; ctx.lineWidth=3; ctx.shadowColor='#f00'; ctx.shadowBlur=8; ctx.beginPath(); ctx.moveTo(r.L[0],r.L[1]); ctx.lineTo(r.e[0],r.e[1]); ctx.stroke();
    if(s.data.show>0 || s.done){ ctx.beginPath(); ctx.moveTo(r.e[0],r.e[1]); ctx.lineTo(r.end[0],r.end[1]); ctx.stroke(); }
    ctx.shadowBlur=0;
    ctx.strokeStyle='rgba(255,40,40,.45)'; ctx.setLineDash([8,6]); ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(r.e[0],r.e[1]); ctx.lineTo(r.straight[0],r.straight[1]); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'θ₁ = '+s.p.th+'°',r.e[0]-10,200,{size:14,align:'right',bg:'rgba(255,255,255,.8)'});
    if(s.data.show>0||s.done) U.text(ctx,'θ₂ = '+r.t2.toFixed(1)+'°',r.e[0]+10,280,{size:14,bg:'rgba(255,255,255,.8)'});
    function drawFish(c,x,y){ c.fillStyle='#ff9f43'; c.beginPath(); c.ellipse(x,y,26,13,0,0,7); c.fill(); c.beginPath(); c.moveTo(x+22,y); c.lineTo(x+40,y-12); c.lineTo(x+40,y+12); c.fill(); c.fillStyle='#222'; c.beginPath(); c.arc(x-14,y-3,3,0,7); c.fill(); }
  }
});

/* 20. Superposition — Noise Cancel */
addGame({
  id:'superposition', cat:'wave', icon:'🎧', title:'Noise Cancel', law:'Principle of Superposition',
  chapter:'NCERT Class 11 Ch. 15 (Waves) · NGSS HS-PS4-1',
  mission:'You\'re designing noise-cancelling headphones! <b>Stage 1:</b> make a wave that turns the engine noise into total <b>silence</b>. <b>Stage 2:</b> now make the music <b>twice as loud</b> by adding your wave.',
  hint:'When two waves meet, they simply <b>add up</b> point by point. Where a crest meets a trough, they cancel. Try shifting your wave by half a cycle (180°).',
  learned:'When waves overlap, the result is just the <b>sum</b> of the individual waves. In step (0°) they build up — <b>constructive interference</b>. Half a cycle apart (180°) they cancel — <b>destructive interference</b>. Your headphones do this hundreds of times a second!',
  formula:'y<sub>total</sub> = y₁ + y₂',
  controls:[{id:'A',label:'Your wave amplitude',min:0,max:2,step:0.1,value:0.5,unit:''},{id:'ph',label:'Phase shift',min:0,max:345,step:15,value:90,unit:'°'},{id:'f',label:'Frequency (× noise)',min:0.5,max:2,step:0.5,value:1.5,unit:'×'}],
  buttons:[{id:'test',label:'🎧 Test it'}],
  init(s){ s.data={stage:1}; },
  err(s){ let e=0; const tgt=s.data.stage===1?0:2; for(let i=0;i<400;i++){ const x=i/400*Math.PI*4; const y=Math.sin(x)+s.p.A*Math.sin(s.p.f*x+s.p.ph*Math.PI/180); e+=(y-tgt*Math.sin(x))**2; } return Math.sqrt(e/400); },
  action(s,id){ if(id!=='test'||s.done) return; s.attempt(); const e=this.err(s);
    if(e<0.08){ if(s.data.stage===1){ s.toast('SILENCE! 🤫',true); s.data.stage=2; s.say('Stage 2: now make the sound <b>twice as loud</b> (amplitude 2). Which phase makes crests line up with crests?'); }
      else { s.toast('DOUBLE LOUD! 🔊',true); s.win(); } }
    else { s.toast('Not quite!'); s.say(s.data.stage===1?'Still hearing noise. For perfect cancelling, your wave needs the <b>same size</b> and <b>same frequency</b>, but flipped upside-down (crest where noise has a trough).':'Not double yet. Crests must line up with crests: same frequency, same size, <b>no phase shift</b>.'); } },
  update(s){ const e=this.err(s); s.readout('<span class="k">Noise wave:</span> amplitude 1, frequency 1×, phase 0°<br><span class="k">Your wave:</span> amplitude '+s.p.A.toFixed(1)+', '+s.p.f+'×, phase '+s.p.ph+'°<br><span class="k">Distance from goal:</span> <b>'+e.toFixed(2)+'</b> (need < 0.08)<br><span class="k">Goal:</span> '+(s.data.stage===1?'flat line (silence)':'amplitude 2 (double)')); },
  draw(ctx,s){
    U.board(ctx); const t=s.t*2, x0=150, w=780;
    const rows=[{y:95,lab:s.data.stage===1?'Engine noise':'Music',c:'#ffb347',fn:x=>Math.sin(x-t)},{y:245,lab:'Your wave',c:'#7fe0ff',fn:x=>s.p.A*Math.sin(s.p.f*(x-t)+s.p.ph*Math.PI/180)},{y:410,lab:'What you hear (sum)',c:'#e3a6ff',fn:x=>Math.sin(x-t)+s.p.A*Math.sin(s.p.f*(x-t)+s.p.ph*Math.PI/180)}];
    rows.forEach((r,i)=>{ ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x0,r.y); ctx.lineTo(x0+w,r.y); ctx.stroke();
      U.text(ctx,r.lab,20,r.y+5,{size:14,color:r.c});
      if(i===2 && s.data.stage===2){ ctx.strokeStyle='rgba(255,255,255,.25)'; ctx.setLineDash([4,4]); ctx.beginPath(); for(let px=0;px<=w;px+=4){ const y=r.y-2*Math.sin(px/w*Math.PI*4-t)*35; px?ctx.lineTo(x0+px,y):ctx.moveTo(x0+px,y);} ctx.stroke(); ctx.setLineDash([]); U.text(ctx,'goal',x0+w-30,r.y-78,{size:11,color:'#aaa'}); }
      ctx.strokeStyle=r.c; ctx.lineWidth=i===2?4:3; ctx.beginPath();
      for(let px=0;px<=w;px+=3){ const y=r.y-r.fn(px/w*Math.PI*4)*35; px?ctx.lineTo(x0+px,y):ctx.moveTo(x0+px,y); } ctx.stroke(); });
    U.text(ctx,'+',x0-30,175,{size:30,color:'#fff'}); U.text(ctx,'=',x0-30,335,{size:30,color:'#fff'});
    // loudness meter
    let rms=0; for(let i=0;i<200;i++){ const x=i/200*Math.PI*4; const y=Math.sin(x)+s.p.A*Math.sin(s.p.f*x+s.p.ph*Math.PI/180); rms+=y*y; } rms=Math.sqrt(rms/200);
    ctx.fillStyle='rgba(255,255,255,.1)'; U.rr(ctx,20,470,200,36,8); ctx.fill(); ctx.fillStyle=rms<0.06?'#5ee08a':'#e3a6ff'; ctx.fillRect(26,478,Math.min(188,rms*90),20);
    U.text(ctx,'🔊 loudness',230,494,{size:13,color:'#fff'}); U.text(ctx,'Stage '+s.data.stage+' / 2',W-16,26,{align:'right',size:14,color:'#cfe'});
  }
});

/* 21. Radioactive decay — Fossil Detective */
addGame({
  id:'decay', cat:'wave', icon:'🦴', title:'Fossil Detective', law:'Law of Radioactive Decay',
  chapter:'NCERT Class 12 Ch. 13 (Nuclei) · NGSS HS-PS1-8',
  mission:'<b>Step 1 – Lab:</b> start the clock and watch 400 carbon-14 atoms decay. Notice what happens every 5,730 years. <b>Step 2 – Case:</b> a mammoth bone has only <b>12.5%</b> of its carbon-14 left. How old is it?',
  hint:'Each atom decays randomly — you can\'t predict which one. But the <b>group</b> behaves perfectly: watch how many are left after each 5,730 years.',
  learned:'Radioactive atoms decay at random, but in a big group <b>half of them decay every half-life</b> — no matter how many you start with. 100% → 50% → 25% → 12.5%. Scientists use this "atomic clock" to date fossils, rocks and ancient art.',
  formula:'N = N₀ · (½)<sup>t / T½</sup>      (carbon-14: T½ = 5,730 years)',
  controls:[{id:'age',label:'Your age estimate',min:0,max:30000,step:500,value:5000,unit:' years',dec:0}],
  buttons:[{id:'start',label:'⏱ Start the clock'},{id:'submit',label:'🔎 Submit age'},{id:'skip',label:'Skip to the case →',sec:true}],
  init(s){ s.data={stage:1,atoms:Array(400).fill(1),t:0,run:false,pts:[[0,400]]}; s.show('age',false); s.show('submit',false); },
  toStage2(s){ const d=s.data; d.stage=2; d.run=false; s.show('age',true); s.show('submit',true); s.show('start',false); s.show('skip',false);
    s.say('Case time! 100% → 50% → 25% → <b>12.5%</b>. How many half-lives is that? Each one is 5,730 years.'); },
  action(s,id){ let d=s.data;
    if(id==='start' && !d.run){ d.atoms.fill(1); d.t=0; d.pts=[[0,400]]; d.run=true; }
    if(id==='skip') this.toStage2(s);
    if(id==='submit' && !s.done){ s.attempt(); const real=17190;
      if(Math.abs(s.p.age-real)<=600){ s.toast('CASE SOLVED! 🦴',true); s.win(); }
      else { s.toast(s.p.age<real?'Too young!':'Too old!'); s.say('At '+s.p.age+' years, (½)^('+s.p.age+'/5730) = <b>'+(100*Math.pow(.5,s.p.age/5730)).toFixed(1)+'%</b> would be left. We need 12.5%.'); } } },
  update(s,dt){
    const d=s.data, Th=2; // 2 s of game time = one half-life
    if(d.run){ d.t+=dt; const p=1-Math.pow(.5,dt/Th); for(let i=0;i<400;i++) if(d.atoms[i] && Math.random()<p){ d.atoms[i]=0; Theme.emit(50+(i%20)*19,60+Math.floor(i/20)*19,{n:5,colors:['#ffd166','#ffffff'],speed:70,life:.45,size:2}); }
      const n=d.atoms.reduce((a,b)=>a+b,0); d.pts.push([d.t,n]);
      if(d.t>=4*Th){ d.run=false; s.toast('4 half-lives done!',true); setTimeout(()=>{ if(s.data===d && d.stage===1) this.toStage2(s); },1600); } }
    const n=d.atoms.reduce((a,b)=>a+b,0);
    s.readout(d.stage===1?'<span class="k">Time:</span> <b>'+U.f(d.t/Th*5730,0)+' years</b> ('+U.f(d.t/Th,2)+' half-lives)<br><span class="k">C-14 atoms left:</span> <b>'+n+'</b> / 400 ('+U.f(n/4,1)+'%)':'<span class="k">Bone sample:</span> 12.5% of C-14 left<br><span class="k">Your estimate:</span> '+s.p.age+' years → would leave <b>'+(100*Math.pow(.5,s.p.age/5730)).toFixed(1)+'%</b>');
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    if(d.stage===1){
      for(let i=0;i<400;i++){ const x=50+(i%20)*19, y=60+Math.floor(i/20)*19; const j=d.atoms[i]?1.2*Math.sin(ANIM_NOW()*5+i*2.39):0, k=d.atoms[i]?1.2*Math.cos(ANIM_NOW()*4.3+i*1.71):0; ctx.fillStyle=d.atoms[i]?'#2f8f6b':'#d5cdbd'; ctx.beginPath(); ctx.arc(x+j,y+k,7,0,7); ctx.fill(); }
      U.text(ctx,'🟢 carbon-14   ⚪ decayed to nitrogen-14',50,470,{size:13});
      const gx=470, gy=60, gw=450, gh=340, Th=2;
      ctx.fillStyle='#fff'; U.rr(ctx,gx-50,gy-30,gw+70,gh+80,12); ctx.fill();
      ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(gx,gy); ctx.lineTo(gx,gy+gh); ctx.lineTo(gx+gw,gy+gh); ctx.stroke();
      const X=t=>gx+t/(4*Th)*gw, Y=n=>gy+gh-n/400*gh;
      [400,200,100,50].forEach((n,i)=>{ ctx.strokeStyle='rgba(232,87,63,.35)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(gx,Y(n)); ctx.lineTo(X(i*Th),Y(n)); ctx.lineTo(X(i*Th),gy+gh); ctx.stroke(); ctx.setLineDash([]);
        U.text(ctx,n,gx-8,Y(n)+4,{size:11,align:'right',color:'#e8573f'}); U.text(ctx,(i*5730).toLocaleString(),X(i*Th),gy+gh+18,{size:11,align:'center',color:'#6b6280'}); });
      U.text(ctx,'years',gx+gw-10,gy+gh+36,{size:11,color:'#6b6280',align:'right'}); U.text(ctx,'atoms left',gx-40,gy-12,{size:11,color:'#6b6280'});
      ctx.strokeStyle='#2f8f6b'; ctx.lineWidth=3; ctx.beginPath(); d.pts.forEach((p,i)=>i?ctx.lineTo(X(p[0]),Y(p[1])):ctx.moveTo(X(p[0]),Y(p[1]))); ctx.stroke();
    } else {
      // bone + bar
      ctx.fillStyle='#efe6d2'; ctx.beginPath(); ctx.ellipse(250,250,150,34,-.2,0,7); ctx.fill(); ctx.beginPath(); ctx.arc(110,290,36,0,7); ctx.arc(130,240,34,0,7); ctx.arc(375,225,36,0,7); ctx.arc(390,270,32,0,7); ctx.fill();
      U.text(ctx,'Mammoth bone',250,340,{align:'center',size:18,font:'Baloo 2'});
      { const t=ANIM_NOW(); [[150,262],[210,252],[270,246],[330,238],[120,288],[380,250]].forEach(([x,y],i)=>{ const f=((t/2.4)+i/6)%1, a=-2.6+i*0.95; ctx.globalAlpha=0.7*Math.sin(Math.PI*f); ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.arc(x+Math.cos(a)*(20+f*70),y+Math.sin(a)*(20+f*70)*0.8,2.5,0,7); ctx.fill(); }); ctx.globalAlpha=1; } // a few C-14 nuclei still decaying (beta particles)
      const bars=[100,50,25,12.5]; bars.forEach((p,i)=>{ const x=520+i*100, h=p*2.6; ctx.fillStyle=i===3?'#e8573f':'#cfc5b2'; ctx.fillRect(x,400-h,60,h); U.text(ctx,p+'%',x+30,392-h,{align:'center',size:14}); U.text(ctx,i===0?'alive':'?',x+30,424,{align:'center',size:13,color:'#6b6280'}); });
      U.text(ctx,'This bone →',870,140,{align:'right',size:13,color:'#e8573f'});
      const pct=100*Math.pow(.5,s.p.age/5730); ctx.strokeStyle='#2f8f6b'; ctx.lineWidth=3; ctx.setLineDash([6,4]); ctx.beginPath(); ctx.moveTo(510,400-pct*2.6); ctx.lineTo(900,400-pct*2.6); ctx.stroke(); ctx.setLineDash([]);
      U.text(ctx,'your guess leaves '+pct.toFixed(1)+'%',905,400-pct*2.6+4,{size:12,color:'#2f8f6b',align:'right'});
    }
  }
});
