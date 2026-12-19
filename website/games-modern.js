/* ================= MODERN PHYSICS ================= */

/* Photoelectric effect — Electron Launcher */
addGame({
  id:'photoelectric', cat:'modern', icon:'☀️', title:'Electron Launcher', law:"Einstein's Photoelectric Equation",
  chapter:'NCERT Class 12 · Dual Nature of Radiation and Matter',
  mission:'Shine light on a <b>sodium</b> plate (work function φ = <b>2.28 eV</b>). The knocked-out electrons must climb a <b>1.0 V</b> stopping voltage to reach the detector, and arrive with less than <b>0.2 eV</b> to spare (it\'s delicate). Choose the colour (wavelength) of light. Does brightness help?',
  hint:'Each photon has energy E = hc/λ = 1240 / λ(nm) eV. One photon frees one electron with KE<sub>max</sub> = E − φ. You need KE<sub>max</sub> between 1.0 and 1.2 eV. Brightness only changes <b>how many</b> electrons, not their energy.',
  learned:'<b>Einstein\'s photoelectric equation:</b> light comes in packets (photons) of energy hf. An electron absorbs one photon and escapes with KE<sub>max</sub> = hf − φ. Below a threshold frequency <b>no</b> electrons come out — however bright the light. This proved light behaves as particles too (Nobel Prize 1921).',
  formula:'K<sub>max</sub> = h·f − φ = hc/λ − φ      e·V<sub>stop</sub> = K<sub>max</sub>      hc ≈ 1240 eV·nm',
  controls:[{id:'L',label:'Wavelength λ',min:200,max:700,step:1,value:600,unit:' nm'},{id:'B',label:'Brightness',min:1,max:10,step:1,value:5,unit:''}],
  buttons:[{id:'go',label:'💡 Shine'}],
  K(s){ return 1240/s.p.L-2.28; },
  init(s){ s.data={on:0,el:[]}; },
  change(s){ s.data.on=0; s.data.el=[]; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.on=1; const K=this.K(s);
      if(K<=0){ s.toast('No electrons at all! 🚫'); s.say('Photon energy 1240/'+s.p.L+' = <b>'+(1240/s.p.L).toFixed(2)+' eV</b> is less than φ = 2.28 eV. Even super-bright light can\'t free electrons — each photon is too weak. Use shorter λ.'); }
      else if(K<1.0){ s.toast('Electrons turn back before the detector'); s.say('KE<sub>max</sub> = '+(1240/s.p.L).toFixed(2)+' − 2.28 = <b>'+K.toFixed(2)+' eV</b> — less than the 1.0 eV needed to climb the stopping voltage.'); }
      else if(K>1.2){ s.toast('Too energetic — detector damaged!'); s.say('KE<sub>max</sub> = <b>'+K.toFixed(2)+' eV</b>, which leaves '+(K-1).toFixed(2)+' eV extra. Use a longer wavelength.'); }
      else { s.toast('Perfect electron beam! ⚡',true); s.win(); } } },
  update(s,dt){ const d=s.data, K=this.K(s);
    if(d.on && K>0 && Math.random()<s.p.B*dt*3) d.el.push({x:300,y:180+Math.random()*160,v:Math.sqrt(K)*170,t:0});
    d.el.forEach(e=>{ e.t+=dt; const a=170*170/300; e.x+=e.v*dt; e.v-=a*dt; }); d.el=d.el.filter(e=>e.x>290&&e.x<760&&e.t<4);
    s.readout('<span class="k">Photon energy hc/λ:</span> <b>'+(1240/s.p.L).toFixed(2)+' eV</b><br><span class="k">KE<sub>max</sub> = E − φ:</span> '+(K>0?K.toFixed(2)+' eV':'none (below threshold)')+'<br><span class="k">Threshold λ₀ = 1240/φ:</span> '+(1240/2.28).toFixed(0)+' nm<br><span class="k">Brightness '+s.p.B+':</span> more electrons, same energy'); },
  draw(ctx,s){
    const d=s.data; ctx.fillStyle='#0a0d22'; ctx.fillRect(0,0,W,H); const col=s.p.L<380?'#b07bff':wlRGB(s.p.L);
    ctx.fillStyle='#9aa3b5'; ctx.fillRect(270,140,30,240); U.text(ctx,'Na plate',285,400,{align:'center',size:13,color:'#ccd'});
    ctx.fillStyle='#5b6378'; ctx.fillRect(760,140,30,240); U.text(ctx,'detector',775,400,{align:'center',size:13,color:'#ccd'});
    if(d.on){ ctx.globalAlpha=0.15+s.p.B*0.05; ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(60,60); ctx.lineTo(120,60); ctx.lineTo(300,250); ctx.lineTo(270,300); ctx.fill(); ctx.globalAlpha=1;
      for(let i=0;i<s.p.B*2;i++){ const f=((s.t*0.8+i/(s.p.B*2))%1), x=80+f*200, y=60+f*215; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); for(let k=0;k<20;k++) ctx.lineTo(x+k*1.5-15,y+k*1.5-15+Math.sin(k*(700/s.p.L)*1.2)*4); ctx.stroke(); } }
    ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.arc(80,60,26,0,7); ctx.fill(); U.text(ctx,'lamp',80,105,{align:'center',size:12,color:'#ccd'});
    d.el.forEach(e=>{ ctx.fillStyle='#3df5ff'; ctx.beginPath(); ctx.arc(e.x,e.y,4,0,7); ctx.fill(); });
    { const off=(ANIM_NOW()*20)%40; ctx.save(); ctx.beginPath(); ctx.rect(310,440,460,40); ctx.clip(); for(let x=280;x<760;x+=40) U.arrow(ctx,x+30-off,460,x-off,460,'rgba(255,79,109,.5)',2); ctx.restore(); } // the field's push on electrons, drifting back toward the plate U.text(ctx,'stopping voltage 1.0 V pushes electrons back',530,490,{align:'center',size:13,color:'#ff9aa8'});
    // spectrum strip
    for(let nm=200;nm<=700;nm+=2){ const x=360+(nm-200)*0.9; ctx.fillStyle=nm<380?'#4b2d73':wlRGB(nm); ctx.fillRect(x,30,2,16); } ctx.fillStyle='#fff'; ctx.fillRect(360+(s.p.L-200)*0.9-1,24,3,28); U.text(ctx,'UV',370,64,{size:11,color:'#ccd'}); U.text(ctx,'red',800,64,{size:11,color:'#ccd'});
  }
});

/* de Broglie — Electron Microscope */
addGame({
  id:'debroglie', cat:'modern', icon:'🔬', title:'Electron Microscope', law:"de Broglie's Matter Waves",
  chapter:'NCERT Class 12 · Dual Nature of Radiation and Matter',
  mission:'An electron microscope "sees" with electron waves. To image details <b>0.05 nm</b> apart, the electron wavelength must be <b>0.050 nm</b> (±0.002). Shorter waves would cook this delicate sample. Choose the accelerating voltage.',
  hint:'Every moving particle has a wavelength λ = h / p. For an electron accelerated through V volts, p = √(2meV), which works out to λ ≈ 1.226 / √V nm. Rearranged: V = (1.226 / λ)².',
  learned:'<b>de Broglie hypothesis:</b> matter behaves like a wave too, with λ = h/p. Faster (more momentum) means shorter wavelength. Electron waves are thousands of times shorter than light, so electron microscopes can see viruses and even rows of atoms.',
  formula:'λ = h / p = h / √(2·m·e·V)   ≈   1.226 / √V  nm',
  controls:[{id:'V',label:'Accelerating voltage V',min:10,max:2000,step:1,value:100,unit:' V'}],
  buttons:[{id:'go',label:'🔬 Take image'}],
  lam(s){ return 1.226/Math.sqrt(s.p.V); },
  init(s){ s.data={shot:0}; },
  change(s){ s.data.shot=0; },
  action(s,id){ if(id==='go'&&!s.done){ s.attempt(); s.data.shot=1; const l=this.lam(s);
      if(Math.abs(l-0.05)<=0.002){ s.toast('Atoms resolved! 🔬',true); s.win(); }
      else if(l>0.05){ s.toast('Too blurry'); s.say('λ = 1.226/√'+s.p.V+' = <b>'+l.toFixed(4)+' nm</b> — longer than the detail size, so it blurs. Increase V.'); }
      else { s.toast('Sample burnt! 🔥'); s.say('λ = <b>'+l.toFixed(4)+' nm</b> — the electrons are too energetic for this delicate sample. Lower V a little.'); } } },
  update(s){ const l=this.lam(s); s.readout('<span class="k">λ = 1.226/√V:</span> <b>'+l.toFixed(4)+' nm</b> (target 0.050)<br><span class="k">Electron speed:</span> '+(Math.sqrt(2*1.602e-19*s.p.V/9.11e-31)/1e6).toFixed(2)+' × 10⁶ m/s'); },
  draw(ctx,s){
    ctx.fillStyle='#07091a'; ctx.fillRect(0,0,W,H); const l=this.lam(s);
    ctx.fillStyle='#4a5168'; U.rr(ctx,40,220,90,80,10); ctx.fill(); U.text(ctx,'e⁻ gun',85,320,{align:'center',size:13,color:'#ccd'});
    const wl=U.clamp(l*700,6,140); ctx.strokeStyle='#3df5ff'; ctx.lineWidth=2.5; ctx.beginPath(); for(let x=130;x<520;x+=2){ const y=260+Math.sin((x-s.t*200)/wl*2*Math.PI)*16; x===130?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke();
    U.text(ctx,'λ = '+l.toFixed(4)+' nm',320,215,{align:'center',size:16,color:'#3df5ff'});
    ctx.fillStyle='#333a55'; ctx.fillRect(520,150,20,220); U.text(ctx,'sample',530,390,{align:'center',size:13,color:'#ccd'});
    // image panel: atoms lattice, blur depends on λ
    const blur=U.clamp((l-0.05)/0.05,0,1), burnt=l<0.048; ctx.fillStyle='#111'; ctx.fillRect(620,110,300,300); ctx.save(); ctx.beginPath(); ctx.rect(620,110,300,300); ctx.clip();
    for(let i=0;i<7;i++) for(let j=0;j<7;j++){ const x=650+i*40, y=140+j*40, r=8+blur*20; const g=ctx.createRadialGradient(x,y,1,x,y,r); g.addColorStop(0,'rgba(220,240,255,'+(1-blur*0.7)+')'); g.addColorStop(1,'rgba(220,240,255,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }
    if(burnt&&s.data.shot){ ctx.fillStyle='rgba(255,90,40,.55)'; ctx.fillRect(620,110,300,300); } ctx.restore();
    U.text(ctx,'microscope image',770,430,{align:'center',size:13,color:'#ccd'});
  }
});

/* Bohr model — Neon Sign Maker */
addGame({
  id:'bohr', cat:'modern', icon:'🎆', title:'Hydrogen Light Show', law:"Bohr's Atomic Model",
  chapter:'NCERT Class 12 · Atoms',
  mission:'Make the hydrogen lamp glow in exact colours! An electron falling from a higher orbit to a lower one gives off a photon. Choose the starting and ending orbits to make the target colour (±3 nm). Two colours to make!',
  hint:'In Bohr\'s model the energy levels are E<sub>n</sub> = −13.6 / n² eV. The photon carries the difference: ΔE = 13.6 (1/n<sub>low</sub>² − 1/n<sub>high</sub>²), and λ = 1240 / ΔE nm. Visible light comes from falls that end on n = 2.',
  learned:'<b>Bohr\'s model:</b> electrons orbit only at certain allowed energy levels (E<sub>n</sub> = −13.6/n² eV for hydrogen). Jumping down emits a photon of exactly the energy difference, so each element glows with its own fingerprint of colours — that\'s how we know what stars are made of.',
  formula:'E<sub>n</sub> = −13.6 / n² eV      h·f = E<sub>high</sub> − E<sub>low</sub>      λ = 1240 / ΔE nm',
  controls:[{id:'hi',label:'Start orbit n (high)',min:2,max:6,step:1,value:5,unit:''},{id:'lo',label:'End orbit n (low)',min:1,max:5,step:1,value:1,unit:''}],
  buttons:[{id:'go',label:'⚡ Make the jump'}],
  LINES:[[656,3],[486,4],[434,5],[410,6]],
  lam(h,l){ return 1240/(13.6*(1/(l*l)-1/(h*h))); },
  init(s){ const a=Math.floor(Math.random()*4); let b; do{ b=Math.floor(Math.random()*4); }while(b===a); s.data={tg:[this.LINES[a][0],this.LINES[b][0]],stage:0,jump:-1,ph:null,made:[]}; },
  action(s,id){ let d=s.data; if(id!=='go'||s.done||d.jump>=0) return; s.attempt();
    if(s.p.lo>=s.p.hi){ s.toast('The electron must fall DOWN'); s.say('To give off light the electron has to drop from a higher orbit to a lower one, so the start n must be bigger than the end n.'); return; }
    const l=this.lam(s.p.hi,s.p.lo), tg=d.tg[d.stage]; d.jump=0; d.ph=l;
    if(Math.abs(l-tg)<=3){ d.made.push(l); if(d.stage===0){ d.stage=1; s.toast('First colour made! Next one →',null); Music.sfx('good'); s.say('Now make <b>'+d.tg[1]+' nm</b>.'); } else { s.toast('Light show complete! 🎆',true); s.win(); } }
    else { s.toast(l<380?'Invisible ultraviolet!':l>750?'Invisible infrared!':'Wrong colour'); s.say('Jump '+s.p.hi+' → '+s.p.lo+': ΔE = 13.6 × (1/'+s.p.lo+'² − 1/'+s.p.hi+'²) = '+(1240/l).toFixed(2)+' eV → <b>λ = '+l.toFixed(0)+' nm</b>. Target '+tg+' nm.'); } },
  update(s,dt){ const d=s.data; if(d.jump>=0){ d.jump+=dt*1.2; if(d.jump>1.6) d.jump=-1; }
    const ok=s.p.hi>s.p.lo, l=ok?this.lam(s.p.hi,s.p.lo):0;
    s.readout('<span class="k">Target:</span> <b>'+s.data.tg[Math.min(1,d.stage)]+' nm</b> ('+(d.stage+(s.done?1:0))+'/2 done)<br><span class="k">E<sub>'+s.p.hi+'</sub> = '+(-13.6/s.p.hi**2).toFixed(2)+' eV → E<sub>'+s.p.lo+'</sub> = '+(-13.6/s.p.lo**2).toFixed(2)+' eV</span><br><span class="k">Photon:</span> '+(ok?(1240/l).toFixed(2)+' eV → '+l.toFixed(0)+' nm':'—')); },
  draw(ctx,s){
    const d=s.data, cx=300, cy=270; ctx.fillStyle='#06081a'; ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.arc(cx,cy,9,0,7); ctx.fill();
    for(let n=1;n<=6;n++){ const r=12*n*n*0.62+18; ctx.strokeStyle=n===s.p.hi||n===s.p.lo?'rgba(255,209,102,.9)':'rgba(140,160,255,.3)'; ctx.lineWidth=n===s.p.hi||n===s.p.lo?2.5:1.2; ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.stroke(); if(n>1) U.text(ctx,'n='+n,cx+r*0.71+4,cy-r*0.71,{size:11,color:'#9fb3ff'}); }
    const rH=12*s.p.hi**2*0.62+18, rL=12*s.p.lo**2*0.62+18, f=d.jump>=0?Math.min(1,d.jump):0, r=rH+(rL-rH)*f, a=s.t*1.5;
    ctx.fillStyle='#3df5ff'; ctx.beginPath(); ctx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,6,0,7); ctx.fill();
    if(d.jump>=0.8 && d.ph){ const col=d.ph<380?'#7a4cff':d.ph>750?'#7a1a1a':wlRGB(d.ph), k=(d.jump-0.8)/0.8; ctx.strokeStyle=col; ctx.lineWidth=3; ctx.beginPath(); for(let x=0;x<200;x+=2){ const X=cx+rL+k*300+x-100, Y=cy+Math.sin(x/12)*8; x?ctx.lineTo(X,Y):ctx.moveTo(X,Y); } ctx.stroke(); }
    // energy diagram
    const ex=640, Y=E=>100+Math.sqrt(-E/13.6)*340; for(let n=1;n<=6;n++){ const E=-13.6/n/n; ctx.strokeStyle='#9fb3ff'; ctx.lineWidth=n===s.p.hi||n===s.p.lo?3:1; ctx.beginPath(); ctx.moveTo(ex,Y(E)); ctx.lineTo(ex+180,Y(E)); ctx.stroke(); U.text(ctx,'n='+n+'  '+E.toFixed(2)+' eV',n>=5?ex-6:ex+186,Y(E)+4,{size:11,color:'#ccd',align:n>=5?'right':'left'}); }
    if(s.p.hi>s.p.lo) U.arrow(ctx,ex+90,Y(-13.6/s.p.hi**2),ex+90,Y(-13.6/s.p.lo**2),'#ffd166',3);
    // spectrum with targets
    for(let nm=380;nm<=750;nm+=2){ ctx.fillStyle=wlRGB(nm); ctx.globalAlpha=0.35; ctx.fillRect(560+(nm-380),480,2,20); } ctx.globalAlpha=1;
    d.tg.forEach((t,i)=>{ const x=560+(t-380); ctx.strokeStyle='#fff'; ctx.lineWidth=i===d.stage&&!s.done?3:1; ctx.strokeRect(x-4,474,8,32); });
    d.made.forEach(l=>{ ctx.fillStyle=wlRGB(l); ctx.fillRect(560+(l-380)-2,476,4,28); });
    U.text(ctx,'targets',530,494,{align:'right',size:12,color:'#ccd'});
  }
});
