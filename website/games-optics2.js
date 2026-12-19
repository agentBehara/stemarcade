/* ================= LIGHT & OPTICS — part 2 ================= */
const D2R=Math.PI/180;
function wlRGB(nm){ let r=0,g=0,b=0; if(nm<440){ r=(440-nm)/60; b=1; } else if(nm<490){ g=(nm-440)/50; b=1; } else if(nm<510){ g=1; b=(510-nm)/20; } else if(nm<580){ r=(nm-510)/70; g=1; } else if(nm<645){ r=1; g=(645-nm)/65; } else r=1;
  const f=nm<420?0.35+0.65*(nm-380)/40:nm>700?0.35+0.65*(780-nm)/80:1, k=x=>Math.round(255*Math.pow(U.clamp(x*f,0,1),0.8)); return 'rgb('+k(r)+','+k(g)+','+k(b)+')'; }
function beam(ctx,pts,col,w=4){ ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=w; ctx.shadowColor=col; ctx.shadowBlur=0; ctx.globalAlpha=0.35; ctx.lineWidth=w*3; ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.globalAlpha=1; ctx.lineWidth=w; ctx.stroke(); ctx.restore(); }

/* Total internal reflection — Fibre Link */
addGame({
  id:'tir', cat:'wave', icon:'📡', title:'Fibre Link', law:'Total Internal Reflection',
  chapter:'NCERT Class 12 · Ray Optics and Optical Instruments',
  mission:'Light carries internet data through glass fibres. The fibre core has n = <b>1.60</b>, the cladding around it n = <b>1.46</b>. Aim the laser into the fibre end at the <b>widest angle α</b> that still keeps the light trapped (within 3° of the limit). Too wide and light leaks out of the sides.',
  hint:'Inside, light stays trapped only if it hits the core wall at more than the critical angle: sin θ<sub>c</sub> = 1.46 / 1.60. Entering from air, Snell\'s law gives sin α = 1.60 · sin(90° − θ<sub>c</sub>) = √(1.60² − 1.46²).',
  learned:'<b>Total internal reflection</b> happens when light goes from a denser medium toward a less dense one at more than the <b>critical angle</b> (sin θ<sub>c</sub> = n₂/n₁): 100% of it reflects back. Optical fibres, diamonds\' sparkle and mirages all use it.',
  formula:'sin θ<sub>c</sub> = n₂ / n₁      max entry angle: sin α = √(n₁² − n₂²)',
  controls:[{id:'a',label:'Entry angle α',min:0,max:80,step:0.5,value:20,unit:'°'}],
  buttons:[{id:'go',label:'🔴 Send signal'}],
  amax:Math.asin(Math.sqrt(1.6*1.6-1.46*1.46))/D2R, thc:Math.asin(1.46/1.6)/D2R,
  init(s){ s.data={sent:0,res:null}; },
  change(s){ s.data.sent=0; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.sent=1; const a=s.p.a, m=this.amax;
      if(a>m){ s.toast('Light leaks out! 📉'); s.say('At α = '+a+'° the ray hits the core wall at '+(90-Math.asin(Math.sin(a*D2R)/1.6)/D2R).toFixed(1)+'° — below the critical angle '+this.thc.toFixed(1)+'°, so part of it escapes at every bounce.'); }
      else if(a<m-3){ s.toast('Trapped — but the cone is too narrow'); s.say('Light is trapped, but you can open up wider. The limit is sin α = √(1.60² − 1.46²) = '+Math.sin(m*D2R).toFixed(3)+'.'); }
      else { s.toast('Signal received! 📶',true); s.win(); } } },
  update(s){ const r=Math.asin(Math.sin(s.p.a*D2R)/1.6)/D2R, inc=90-r;
    s.readout('<span class="k">Refracted angle inside:</span> '+r.toFixed(1)+'°<br><span class="k">Angle at core wall:</span> <b>'+inc.toFixed(1)+'°</b> (critical θ<sub>c</sub> = '+this.thc.toFixed(1)+'°)<br>'+(inc>this.thc?'<span style="color:#2f8f6b">✔ total internal reflection</span>':'<span style="color:#c0392b">✘ partial escape</span>')); },
  draw(ctx,s){
    ctx.fillStyle='#0b1028'; ctx.fillRect(0,0,W,H); const y0=200, y1=320, x0=200, x1=900;
    ctx.fillStyle='rgba(120,160,255,.18)'; ctx.fillRect(x0,y0-40,x1-x0,y1-y0+80); ctx.fillStyle='rgba(140,220,255,.28)'; ctx.fillRect(x0,y0,x1-x0,y1-y0);
    U.text(ctx,'cladding n = 1.46',x1-10,y0-14,{align:'right',size:13,color:'#9fb3ff'}); U.text(ctx,'core n = 1.60',x1-10,y0+20,{align:'right',size:13,color:'#bfefff'});
    const a=s.p.a*D2R, r=Math.asin(Math.sin(a)/1.6), inc=90-r/D2R, trapped=inc>this.thc, ym=(y0+y1)/2;
    const src=[x0-160*Math.cos(a),ym+160*Math.sin(a)]; ctx.fillStyle='#ff4f6d'; ctx.beginPath(); ctx.arc(src[0],src[1],10,0,7); ctx.fill();
    const pts=[src,[x0,ym]]; let x=x0, y=ym, dy=-1; const leaks=[];
    while(x<x1){ const yt=dy<0?y0:y1, dx=Math.abs(yt-y)/Math.tan(r||1e-6); if(x+dx>x1){ pts.push([x1,y+dy*(x1-x)*Math.tan(r)]); break; } x+=dx; y=yt; pts.push([x,y]); if(!trapped) leaks.push([x,y,dy]); dy=-dy; if(pts.length>60) break; }
    beam(ctx,pts,'#ff4f6d',3); pulses(ctx,pts,'#ffe0e6',170,100,3,pts.map((p,i)=>i?1/1.6:1)); // slower in the core (v = c/n)
    leaks.forEach(([lx,ly,d],i)=>{ const out=Math.asin(Math.min(1,1.6*Math.sin((90-inc)*D2R)/1.46)); ctx.globalAlpha=Math.max(0.15,0.7-i*0.1); beam(ctx,[[lx,ly],[lx+60*Math.cos(Math.PI/2-out),ly+d*60]],'#ff4f6d',2); ctx.globalAlpha=1; });
    ctx.setLineDash([4,4]); ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(x0-120,ym); ctx.lineTo(x0,ym); ctx.stroke(); ctx.setLineDash([]);
    U.text(ctx,'α = '+s.p.a+'°',x0-70,ym-12,{size:14,color:'#fff'});
    ctx.fillStyle=s.data.sent&&trapped?'#22f5c1':'#334'; ctx.beginPath(); ctx.arc(x1+30,ym,18,0,7); ctx.fill(); U.text(ctx,'📶',x1+20,ym+6,{size:16});
    // acceptance cone
    const m=this.amax*D2R; ctx.fillStyle='rgba(34,245,193,.12)'; ctx.beginPath(); ctx.moveTo(x0,ym); ctx.arc(x0,ym,150,Math.PI-m,Math.PI+m); ctx.closePath(); ctx.fill();
  }
});

/* Dispersion — Rainbow Splitter */
addGame({
  id:'prism', cat:'wave', icon:'🌈', title:'Rainbow Splitter', law:'Dispersion of Light by a Prism',
  chapter:'NCERT Class 10 · The Human Eye and the Colourful World',
  mission:'White light is a mix of colours, and glass bends each one by a different amount. Turn the prism (change the angle of incidence) until the colour the plant needs — shown under its sensor — lands right on the sensor. The colour changes each round!',
  hint:'Violet slows down most in glass (largest n), so it bends the most; red bends the least. The total bend (deviation) is δ = i + e − A. Rotate slowly and watch which way the rainbow sweeps.',
  learned:'<b>Dispersion:</b> the refractive index of glass depends on colour (wavelength) — violet has the largest n and bends most, red the least. A prism therefore fans white light into a spectrum (VIBGYOR). Raindrops do the same thing to make rainbows.',
  formula:'δ = i + e − A      n<sub>violet</sub> > n<sub>blue</sub> > … > n<sub>red</sub>',
  controls:[{id:'i',label:'Angle of incidence i',min:30,max:80,step:0.5,value:62,unit:'°'}],
  buttons:[{id:'go',label:'🌱 Check sensor'}],
  COL:[['red',680,1.613],['orange',610,1.618],['yellow',580,1.622],['green',530,1.630],['blue',470,1.642],['violet',410,1.656]],
  dev(i,n){ const A=60*D2R, r1=Math.asin(Math.sin(i*D2R)/n), r2=A-r1, s2=n*Math.sin(r2); if(Math.abs(s2)>=1) return null; return (i*D2R+Math.asin(s2)-A)/D2R; },
  init(s){ const k=1+Math.floor(Math.random()*5); let iT; do{ iT=40+Math.round(Math.random()*50)/2; }while(Math.abs(iT-62)<4); s.data={k,iT,ds:this.dev(iT,this.COL[k][2])}; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const d=s.data, ds=this.COL.map(c=>this.dev(s.p.i,c[2])), dk=ds[d.k];
      const best=ds.reduce((b,v,i)=>v!=null&&Math.abs(v-d.ds)<Math.abs((ds[b]??999)-d.ds)?i:b,0);
      if(dk!=null && best===d.k && Math.abs(dk-d.ds)<0.45){ s.toast('The plant loves it! 🌱',true); s.win(); }
      else { s.toast('Wrong colour on the sensor'); s.say('Now <b>'+this.COL[best][0]+'</b> is landing on the sensor. Violet bends most, red least — turn the prism so the rainbow shifts toward '+this.COL[d.k][0]+'.'); } } },
  update(s){ const d=s.data, ds=this.dev(s.p.i,this.COL[d.k][2]);
    s.readout('<span class="k">Target colour:</span> <b>'+this.COL[d.k][0]+'</b> (n = '+this.COL[d.k][2]+')<br><span class="k">Its deviation now:</span> '+(ds==null?'—':ds.toFixed(2)+'°')+'<br><span class="k">Red δ:</span> '+(this.dev(s.p.i,1.613)||0).toFixed(2)+'° · <span class="k">violet δ:</span> '+(this.dev(s.p.i,1.656)||0).toFixed(2)+'°'); },
  P:[[340,110],[230,330],[450,330]],
  geo(i){ const P=this.P, m1=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2], nIn=Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0])-Math.PI/2, inDir=nIn-i*D2R; return {m1,nIn,inDir}; },
  ray(i,n){ const {m1,nIn,inDir}=this.geo(i), dv=this.dev(i,n); if(dv==null) return null; const r1=Math.asin(Math.sin(i*D2R)/n), din=nIn-r1, t=segHit(m1,[Math.cos(din),Math.sin(din)],this.P[0],this.P[2]); if(t==null) return null;
    return {ex:[m1[0]+Math.cos(din)*t,m1[1]+Math.sin(din)*t], od:inDir+dv*D2R}; },
  draw(ctx,s){
    const d=s.data, P=this.P; ctx.fillStyle='#070b1f'; ctx.fillRect(0,0,W,H);
    if(!d.sensor){ const r=this.ray(d.iT,this.COL[d.k][2]); d.sensor=[r.ex[0]+Math.cos(r.od)*400,r.ex[1]+Math.sin(r.od)*400]; }
    const {m1,inDir}=this.geo(s.p.i), src=[m1[0]-Math.cos(inDir)*300,m1[1]-Math.sin(inDir)*300];
    beam(ctx,[src,m1],'#fff',5);
    ctx.fillStyle='rgba(180,220,255,.22)'; ctx.strokeStyle='rgba(200,230,255,.8)'; ctx.lineWidth=2; ctx.beginPath(); P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fill(); ctx.stroke();
    this.COL.forEach(([nm,wl,n])=>{ const r=this.ray(s.p.i,n); if(!r) return; ctx.globalAlpha=0.75; beam(ctx,[m1,r.ex],wlRGB(wl),2); beam(ctx,[r.ex,[r.ex[0]+Math.cos(r.od)*700,r.ex[1]+Math.sin(r.od)*700]],wlRGB(wl),3); ctx.globalAlpha=1; });
    const [sx,sy]=d.sensor; ctx.fillStyle='#2f8f6b'; ctx.beginPath(); ctx.arc(sx,sy,16,0,7); ctx.fill(); U.text(ctx,'🌱',sx-9,sy+6,{size:16}); U.text(ctx,'needs '+this.COL[d.k][0],sx,sy+34,{align:'center',size:14,color:wlRGB(this.COL[d.k][1])});
    pulses(ctx,[src,m1],'#fff',150,120,3.5); const per=120/150, tIn=300/150;
    this.COL.forEach(([nm,wl,n])=>{ const r=this.ray(s.p.i,n); if(!r) return; const far=[r.ex[0]+Math.cos(r.od)*700,r.ex[1]+Math.sin(r.od)*700], dIn=Math.hypot(r.ex[0]-m1[0],r.ex[1]-m1[1]);
      const t=ANIM_NOW(); ctx.fillStyle=wlRGB(wl); for(let k=0;k<12;k++){ const tau=(t%per)+k*per-tIn; if(tau<0) continue; const tg=dIn/(150/n); let x,y; // inside the glass light travels at c/n
        if(tau<tg){ const f=tau/tg; x=m1[0]+(r.ex[0]-m1[0])*f; y=m1[1]+(r.ex[1]-m1[1])*f; } else { const L=(tau-tg)*150; if(L>700) continue; x=r.ex[0]+Math.cos(r.od)*L; y=r.ex[1]+Math.sin(r.od)*L; }
        ctx.beginPath(); ctx.arc(x,y,2.8,0,7); ctx.fill(); } });
    U.text(ctx,'i = '+s.p.i+'°',m1[0]-90,m1[1]-14,{size:14,color:'#fff'});
  }
});

/* Young's double slit — Fringe Lab */
addGame({
  id:'interference', cat:'wave', icon:'〰️', title:'Fringe Lab', law:"Young's Double-Slit Interference",
  chapter:'NCERT Class 12 · Wave Optics',
  mission:'Red laser light (λ = <b>600 nm</b>) passes through two narrow slits and makes bright and dark stripes on a screen <b>1.0 m</b> away. The light detectors are spaced <b>3.0 mm</b> apart. Set the slit separation so a bright stripe lands on every detector.',
  hint:'Bright stripes appear where the path difference is a whole number of wavelengths. Their spacing is β = λ·D / d. Solve for d with β = 3.0 mm (careful with units: 600 nm = 6 × 10⁻⁷ m).',
  learned:'Light from two slits <b>interferes</b>: where crests meet crests the light is bright (constructive), where crests meet troughs it\'s dark (destructive). Thomas Young\'s 1801 experiment proved light is a wave. Fringe spacing β = λD/d — closer slits give wider fringes.',
  formula:'path difference = d·sin θ = mλ (bright)     β = λ·D / d',
  controls:[{id:'d',label:'Slit separation d',min:0.05,max:0.5,step:0.005,value:0.3,unit:' mm',dec:3}],
  buttons:[{id:'go',label:'🔦 Check detectors'}],
  beta(s){ return 600e-9*1.0/(s.p.d*1e-3)*1e3; },
  init(s){ s.data={}; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const b=this.beta(s);
      if(Math.abs(b-3)<=0.05){ s.toast('Every detector lit! ✨',true); s.win(); }
      else { s.toast(b>3?'Stripes too wide':'Stripes too narrow'); s.say('β = λD/d = 6×10⁻⁷ × 1.0 / '+(s.p.d/1000).toExponential(2)+' = <b>'+b.toFixed(2)+' mm</b>. '+(b>3?'Move the slits farther apart.':'Move the slits closer together.')); } } },
  update(s){ s.readout('<span class="k">Fringe spacing β = λD/d:</span> <b>'+this.beta(s).toFixed(3)+' mm</b> (detectors every 3.000 mm)<br><span class="k">Slits:</span> d = '+s.p.d.toFixed(3)+' mm'); },
  draw(ctx,s){
    ctx.fillStyle='#05070f'; ctx.fillRect(0,0,W,H); const cy=260, bx=200, sx=720, b=this.beta(s), sep=10+s.p.d*90;
    ctx.fillStyle='#ff4f6d'; ctx.fillRect(30,cy-12,60,24); beam(ctx,[[90,cy],[bx,cy]],'#ff3b3b',3);
    ctx.fillStyle='#889'; ctx.fillRect(bx-4,40,8,cy-sep-4-40); ctx.fillRect(bx-4,cy-sep+4,8,2*sep-8); ctx.fillRect(bx-4,cy+sep+4,8,H-40-cy-sep-4);
    // circular waves from slits
    ctx.lineWidth=1.5; for(const yy of [cy-sep,cy+sep]) for(let r=(s.t*40)%16;r<sx-bx;r+=16){ ctx.strokeStyle='rgba(255,80,80,'+(0.35*(1-r/(sx-bx)))+')'; ctx.beginPath(); ctx.arc(bx,yy,r,-1.2,1.2); ctx.stroke(); }
    // screen intensity (±12 mm over 440 px)
    const pxmm=440/24; for(let y=40;y<480;y+=2){ const mm=(y-cy)/pxmm, I=Math.cos(Math.PI*mm/b)**2; ctx.fillStyle='rgba(255,'+(40+60*I|0)+','+(40+40*I|0)+','+I+')'; ctx.fillRect(sx,y,26,2); ctx.fillRect(sx+40+I*120,y,3,2); }
    for(let k=-4;k<=4;k++){ const y=cy+k*3*pxmm; ctx.fillStyle='#22f5c1'; ctx.fillRect(sx-18,y-4,12,8); }
    U.text(ctx,'detectors every 3 mm',sx-20,30,{align:'right',size:13,color:'#22f5c1'}); U.text(ctx,'screen 1.0 m away',sx+90,500,{align:'center',size:13,color:'#ccd'}); U.text(ctx,'d = '+s.p.d.toFixed(3)+' mm',bx+14,cy+4,{size:13,color:'#fff'});
  }
});

/* Huygens + diffraction — Harbour Design */
addGame({
  id:'diffraction', cat:'wave', icon:'⚓', title:'Calm Harbour', law:"Huygens' Principle & Diffraction",
  chapter:'NCERT Class 12 · Wave Optics',
  mission:'Ocean waves (wavelength <b>20 m</b>) pass through the gap in the harbour wall. The boats are moored at <b>30°</b> to the side behind the wall. Choose the gap width so the boats sit in the first <b>calm zone</b> (the first diffraction minimum, ±2°).',
  hint:'By Huygens\' principle every point across the gap sends out its own little circular wave. Waves from the two halves of the gap cancel where sin θ = λ / a. You need θ = 30°, and sin 30° = 0.5.',
  learned:'<b>Huygens\' principle:</b> every point on a wavefront acts as a source of new wavelets; the new wavefront is the curve touching them all. This explains <b>diffraction</b> — waves bending around obstacles and spreading through gaps — with dark minima at a·sin θ = mλ. Spreading is strongest when the gap is close to the wavelength.',
  formula:'first minimum: a · sin θ = λ     I(θ) ∝ [sin β / β]²,  β = πa·sin θ / λ',
  controls:[{id:'a',label:'Gap width a',min:10,max:100,step:1,value:70,unit:' m'}],
  buttons:[{id:'go',label:'🌊 Let the waves in'}],
  th1(s){ const v=20/s.p.a; return v>=1?90:Math.asin(v)/D2R; },
  I(s,th){ const b=Math.PI*s.p.a*Math.sin(th)/20; return b===0?1:(Math.sin(b)/b)**2; },
  init(s){ s.data={}; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); const t=this.th1(s);
      if(Math.abs(t-30)<=2){ s.toast('Boats rocking gently — calm harbour! ⚓',true); s.win(); }
      else { s.toast('The boats are getting tossed!'); s.say('First calm zone at sin θ = λ/a = 20/'+s.p.a+' → <b>θ = '+t.toFixed(1)+'°</b>. You need 30°. '+(t>30?'Widen the gap.':'Narrow the gap.')); } } },
  update(s){ const t=this.th1(s); s.readout('<span class="k">λ / a:</span> '+(20/s.p.a).toFixed(3)+'<br><span class="k">First calm angle:</span> <b>'+(t>=90?'none (wave spreads everywhere)':t.toFixed(1)+'°')+'</b><br><span class="k">Wave height at the boats (30°):</span> '+(100*this.I(s,30*D2R)).toFixed(1)+'% of the centre'); },
  draw(ctx,s){
    const wy=180, cx=480, gap=s.p.a*3; ctx.fillStyle='#0e4f7a'; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(200,240,255,.5)'; ctx.lineWidth=3; for(let y=(s.t*30)%30;y<wy;y+=30){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    for(let r=(s.t*30)%30;r<520;r+=30){ for(let k=-60;k<=60;k++){ const th=k/60*Math.PI/2, I=this.I(s,th); ctx.strokeStyle='rgba(200,240,255,'+(0.75*I*(1-r/560))+')'; ctx.beginPath(); ctx.arc(cx,wy,r,Math.PI/2-th-0.014,Math.PI/2-th+0.014); ctx.stroke(); } }
    ctx.fillStyle='#8a8f98'; ctx.fillRect(0,wy-10,cx-gap/2,22); ctx.fillRect(cx+gap/2,wy-10,W,22);
    ctx.fillStyle='rgba(255,209,102,.9)'; for(let i=0;i<=6;i++){ const x=cx-gap/2+i*gap/6; ctx.beginPath(); ctx.arc(x,wy,3,0,7); ctx.fill(); ctx.strokeStyle='rgba(255,209,102,.5)'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(x,wy,12+(s.t*20)%14,0,Math.PI); ctx.stroke(); }
    U.text(ctx,'Huygens wavelets from every point of the gap',cx,wy-22,{align:'center',size:13,color:'#ffd166'});
    [-1,1].forEach(sg=>{ const th=30*D2R, bx=cx+sg*Math.sin(th)*300, by=wy+Math.cos(th)*300, rock=Math.sin(s.t*4)*this.I(s,th)*0.6;
      ctx.save(); ctx.translate(bx,by); ctx.rotate(rock); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(-24,0); ctx.lineTo(24,0); ctx.lineTo(16,12); ctx.lineTo(-16,12); ctx.fill(); ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(0,-30); ctx.lineTo(0,0); ctx.lineTo(18,-4); ctx.fill(); ctx.restore(); });
    ctx.setLineDash([5,6]); ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=1.5; [-30,0,30].forEach(a=>{ ctx.beginPath(); ctx.moveTo(cx,wy); ctx.lineTo(cx+Math.sin(a*D2R)*480,wy+Math.cos(a*D2R)*480); ctx.stroke(); }); ctx.setLineDash([]);
    U.text(ctx,'30°',cx+70,wy+150,{size:14,color:'#fff'}); U.text(ctx,'a = '+s.p.a+' m',cx,wy+34,{align:'center',size:14,color:'#fff'}); U.text(ctx,'λ = 20 m',60,40,{size:14,color:'#fff'});
  }
});

/* Brewster's law — Glare-Free Photo */
addGame({
  id:'brewster', cat:'wave', icon:'📷', title:'Glare-Free Photo', law:"Brewster's Law of Polarization",
  chapter:'NCERT Class 12 · Wave Optics',
  mission:'Photograph the fish under the lake! Sunlight reflecting off the water makes glare. Your camera has a polarizing filter — at one special angle the reflected light becomes completely polarized and the filter blocks it. Set the viewing angle (measured from the vertical normal), ±1.5°. Water n = 1.33.',
  hint:'At Brewster\'s angle the reflected and refracted rays are at 90° to each other, which gives tan θ<sub>B</sub> = n. Use your calculator: θ = tan⁻¹(1.33).',
  learned:'<b>Brewster\'s law:</b> when light reflects at the angle where tan θ<sub>B</sub> = n, the reflected light is completely polarized (it vibrates in one direction only). A polarizing filter turned the right way blocks it — that\'s how polarized sunglasses and camera filters cut glare from water and roads.',
  formula:'tan θ<sub>B</sub> = n₂ / n₁      θ<sub>B</sub> + θ<sub>r</sub> = 90°',
  controls:[{id:'th',label:'Camera angle from vertical',min:10,max:85,step:0.5,value:30,unit:'°'}],
  buttons:[{id:'go',label:'📸 Take photo'}],
  Rp(th){ const t=th*D2R, r=Math.asin(Math.sin(t)/1.33); return (Math.tan(t-r)/Math.tan(t+r))**2; },
  Rs(th){ const t=th*D2R, r=Math.asin(Math.sin(t)/1.33); return (Math.sin(t-r)/Math.sin(t+r))**2; },
  init(s){ s.data={flash:0}; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.flash=1; const thB=Math.atan(1.33)/D2R;
      if(Math.abs(s.p.th-thB)<=1.5){ s.toast('Crystal-clear fish photo! 🐟',true); s.win(); }
      else { s.toast('Too much glare'); s.say('Glare left after the filter: <b>'+(this.Rp(s.p.th)/this.Rs(s.p.th)*100).toFixed(1)+'%</b> of the unfiltered glare. It vanishes completely only where tan θ = 1.33.'); } } },
  update(s,dt){ s.data.flash=Math.max(0,s.data.flash-dt*2); const rp=this.Rp(s.p.th), rs=this.Rs(s.p.th);
    s.readout('<span class="k">tan θ:</span> '+Math.tan(s.p.th*D2R).toFixed(3)+' (target 1.330)<br><span class="k">Reflected glare (blocked part):</span> '+(rs*100).toFixed(2)+'%<br><span class="k">Glare through filter:</span> <b>'+(rp*100).toFixed(3)+'%</b> of the light'); },
  draw(ctx,s){
    const wy=280, px=520, th=s.p.th*D2R; U.sky(ctx,'#7ec3ff','#e3f4ff'); ctx.fillStyle='#2a7fb8'; ctx.fillRect(0,wy,W,H-wy);
    const glare=Math.min(1,Math.sqrt(this.Rp(s.p.th)/this.Rs(s.p.th))*2.5);
    for(let i=0;i<4;i++){ const fx=px-60+((s.t*20+i*50)%140), fy=wy+90+i*25; ctx.globalAlpha=0.35+0.65*(1-glare); ctx.fillStyle=['#ff8c42','#ffd23f','#ff4f6d','#8b5cff'][i]; ctx.beginPath(); ctx.ellipse(fx,fy,18,9,0,0,7); ctx.fill(); ctx.globalAlpha=1; }
    const sun=[px-Math.sin(th)*300,wy-Math.cos(th)*300], cam=[px+Math.sin(th)*300,wy-Math.cos(th)*300];
    ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.arc(sun[0],sun[1],26,0,7); ctx.fill(); beam(ctx,[sun,[px,wy],cam],'#fff6b0',3);
    const r=Math.asin(Math.sin(th)/1.33); beam(ctx,[[px,wy],[px+Math.sin(r)*200,wy+Math.cos(r)*200]],'#fff6b0',2);
    ctx.setLineDash([5,5]); ctx.strokeStyle='rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(px,wy-200); ctx.lineTo(px,wy+150); ctx.stroke(); ctx.setLineDash([]);
    ctx.save(); ctx.translate(cam[0],cam[1]); ctx.rotate(-th+Math.PI); ctx.fillStyle='#2b2340'; U.rr(ctx,-26,-18,52,36,8); ctx.fill(); ctx.fillStyle='#5a6b8a'; ctx.beginPath(); ctx.arc(0,18,13,0,7); ctx.fill(); ctx.restore();
    ctx.fillStyle='rgba(255,255,255,'+(0.85*glare)+')'; ctx.beginPath(); ctx.ellipse(px,wy,90,10,0,0,7); ctx.fill();
    U.text(ctx,'θ = '+s.p.th+'°',px+20,wy-110,{size:15,color:'#2b2340',bg:'rgba(255,255,255,.8)'});
    // photo preview
    ctx.fillStyle='#fff'; ctx.fillRect(760,30,180,140); ctx.fillStyle='#2a7fb8'; ctx.fillRect(770,40,160,120); for(let i=0;i<3;i++){ ctx.fillStyle=['#ff8c42','#ffd23f','#ff4f6d'][i]; ctx.beginPath(); ctx.ellipse(800+i*45,95+i*10,16,8,0,0,7); ctx.fill(); }
    ctx.fillStyle='rgba(255,255,255,'+(0.95*glare)+')'; ctx.fillRect(770,40,160,120); U.text(ctx,'camera view',850,188,{align:'center',size:12});
    if(s.data.flash){ ctx.fillStyle='rgba(255,255,255,'+s.data.flash+')'; ctx.fillRect(0,0,W,H); }
  }
});
