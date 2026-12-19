/* ================= ELECTRICITY & MAGNETISM ================= */

function wire(ctx,pts,color='#2b2340',w=4){ ctx.strokeStyle=color; ctx.lineWidth=w; ctx.lineJoin='round'; ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); }
function pathPoint(pts,f){ // point at fraction f along a closed polyline
  let L=0; const seg=[]; for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); seg.push([a,b,l]); L+=l; }
  let t=((f%1)+1)%1*L; for(const [a,b,l] of seg){ if(t<=l) return [a[0]+(b[0]-a[0])*t/l, a[1]+(b[1]-a[1])*t/l]; t-=l; } return pts[0]; }
function resistorZig(ctx,x1,y,x2,color='#2b2340'){ ctx.strokeStyle=color; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x1,y); const n=8, w=(x2-x1)/n; for(let i=0;i<n;i++) ctx.lineTo(x1+w*(i+.5),y+(i%2?10:-10)); ctx.lineTo(x2,y); ctx.stroke(); }
function battery(ctx,x,y,label){ ctx.fillStyle='#2b2340'; ctx.fillRect(x-22,y-4,44,8); ctx.fillRect(x-12,y+10,24,8); ctx.fillStyle='#fdf6e9'; ctx.fillRect(x-30,y-14,60,10); ctx.fillStyle='#2b2340'; ctx.fillRect(x-28,y-4,56,6); ctx.fillRect(x-16,y+8,32,6); U.text(ctx,'+',x+34,y+4,{size:16,color:'#e8573f'}); if(label) U.text(ctx,label,x-40,y+8,{size:15,align:'right'}); }

/* 12. Coulomb — Floating Bead */
addGame({
  id:'coulomb', cat:'elec', icon:'🧲', title:'Floating Bead', law:"Coulomb's Law",
  chapter:'NCERT Class 12 Ch. 1 (Electric Charges & Fields) · NGSS HS-PS2-4',
  mission:'A charge of <b>+5 μC</b> is fixed on the table. Give a tiny 2 g bead the right electric charge so it <b>floats in mid-air inside the green ring at 10 cm</b> — no strings, no magic, just electric force vs gravity.',
  hint:'Like charges repel, opposite charges attract. The repulsion must exactly balance the bead\'s weight (0.0196 N) at 10 cm. Watch the two arrows when the bead settles.',
  learned:'Two charges push or pull each other with a force that grows with <b>both charges</b> and gets <b>4 times weaker when the distance doubles</b> — just like gravity, but it can also repel! The bead floats where electric push = weight.',
  formula:'F = k · q₁ · q₂ / r²     (k = 8.99 × 10⁹ N·m²/C²)',
  controls:[{id:'q',label:'Bead charge q₂',min:-10,max:10,step:0.1,value:2,unit:' nC'}],
  buttons:[{id:'go',label:'✋ Release bead'},{id:'reset',label:'↺ Reset',sec:true}],
  F(q,h){ return 8.99e9*5e-6*q*1e-9/(h*h); },
  init(s){ s.data={h:0.22,v:0,run:false,calm:0}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.run && !s.done){ s.attempt(); this.init(s); d=s.data; d.run=true; d.q=s.p.q; }
    if(id==='reset') this.init(s); },
  update(s,dt){
    const d=s.data, q=d.run?d.q:s.p.q;
    if(d.run && !d.end){
      const n=30, h=dt/n;
      for(let i=0;i<n;i++){ const a=this.F(q,d.h)/0.002-9.8-6*d.v; d.v+=a*h; d.h+=d.v*h;
        if(d.h<0.014){ d.h=0.014; d.end=true; Theme.emit(480,452,{n:44,colors:['#ffe066','#3df5ff','#ffffff'],speed:320,life:.5,size:3}); s.toast('ZAP! ⚡'); s.say(q<0?'A <b>negative</b> bead is <b>attracted</b> to the + charge! Use a positive charge so they repel.':'The push was too weak to hold it up. Increase the charge.'); break; }
        if(d.h>0.3){ d.h=0.3; d.v=0; } }
      if(Math.abs(d.v)<0.003) d.calm+=dt; else d.calm=0;
      if(d.calm>1 && !d.end){ d.end=true;
        if(Math.abs(d.h-0.1)<=0.005){ s.toast('FLOATING! ✨',true); s.win(); }
        else { s.toast('Floats at '+(d.h*100).toFixed(1)+' cm'); s.say('It balanced at <b>'+(d.h*100).toFixed(1)+' cm</b>. '+(d.h>0.1?'Too high — the push is too strong; lower the charge.':'Too low — raise the charge.')+' At 10 cm you need k·q₁·q₂/(0.1)² = 0.0196 N → q₂ = ?'); }
      }
    }
    const Fe=this.F(q,d.h);
    s.readout('<span class="k">Height r:</span> '+U.f(d.h*100,1)+' cm<br><span class="k">Electric force kq₁q₂/r²:</span> <b>'+(Fe*1000).toFixed(1)+' mN</b> '+(Fe>=0?'(repel ↑)':'(attract ↓)')+'<br><span class="k">Weight mg:</span> <b>19.6 mN</b> ↓<br><span class="k">Net:</span> '+((Fe-0.0196)*1000).toFixed(1)+' mN');
  },
  draw(ctx,s){
    const d=s.data, q=d.run?d.q:s.p.q; U.lab(ctx);
    const bx=480, base=470, py=h=>base-h*1500;
    // ring
    ctx.strokeStyle='rgba(47,143,107,.8)'; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(bx,py(0.1),46,12,0,0,7); ctx.stroke();
    ctx.fillStyle='rgba(47,143,107,.12)'; ctx.fillRect(bx-60,py(0.105),120,py(0.095)-py(0.105));
    U.text(ctx,'10 cm',bx+70,py(0.1)+5,{size:13,color:'#2f8f6b'});
    for(let c=0;c<=30;c+=5){ ctx.fillStyle='#6b6280'; ctx.fillRect(280,py(c/100)-1,12,2); U.text(ctx,c+' cm',272,py(c/100)+4,{size:11,align:'right',color:'#6b6280'}); }
    // table + fixed charge
    ctx.fillStyle='#8b5a2b'; ctx.fillRect(300,base+16,360,14);
    ctx.fillStyle='#e8573f'; ctx.beginPath(); ctx.arc(bx,base,16,0,7); ctx.fill(); U.text(ctx,'+',bx,base+6,{align:'center',size:20,color:'#fff'});
    U.text(ctx,'+5 μC',bx+24,base+6,{size:13});
    // field lines faint
    ctx.strokeStyle='rgba(232,87,63,.15)'; ctx.lineWidth=1; for(let i=0;i<10;i++){ const a=Math.PI+i*Math.PI/9; ctx.beginPath(); ctx.moveTo(bx,base); ctx.lineTo(bx+Math.cos(a)*400,base+Math.sin(a)*400); ctx.stroke(); }
    { const tA=ANIM_NOW(); ctx.fillStyle='rgba(232,87,63,.45)'; for(let i=0;i<10;i++){ const a=Math.PI+i*Math.PI/9; for(let k=0;k<3;k++){ const u=((tA*0.12+k/3+i*0.07)%1), r=24+u*370; ctx.beginPath(); ctx.arc(bx+Math.cos(a)*r,base+Math.sin(a)*r,2.6,0,7); ctx.fill(); } } } /* field points away from the + charge: markers drift outward along each line */
    // bead
    const y=py(d.h);
    if(!d.run){ ctx.strokeStyle='#999'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(bx,0); ctx.lineTo(bx,y-10); ctx.stroke(); U.text(ctx,'✋ holding',bx+16,y-20,{size:12,color:'#6b6280'}); }
    ctx.fillStyle=q>=0?'#f2b632':'#3a8bd8'; ctx.beginPath(); ctx.arc(bx,y,10,0,7); ctx.fill();
    U.text(ctx,q>=0?'+':'−',bx,y+5,{align:'center',size:15,color:'#fff'});
    const Fe=this.F(q,d.h)*1000;
    U.arrow(ctx,bx+26,y,bx+26,y-U.clamp(Fe*3,-150,150),Fe>=0?'#e8573f':'#3a8bd8',4,'electric '+Math.abs(Fe).toFixed(1)+' mN');
    U.arrow(ctx,bx-26,y,bx-26,y+19.6*3,'#2b2340',4,'weight 19.6 mN');
  }
});

/* 13. Conservation of charge — Charge Sharing */
addGame({
  id:'charge', cat:'elec', icon:'🔮', title:'Charge Sharing', law:'Conservation of Charge',
  chapter:'NCERT Class 12 Ch. 1 · Class 8 Ch. 12 · NGSS HS-PS1-8',
  mission:'Three identical metal spheres: <b>A = +8, B = −2, C = 0</b> (charge units). When two identical spheres touch, they <b>share their charge equally</b>. Make sphere <b>C exactly +1</b> using as few touches as possible.',
  hint:'When two spheres touch, add their charges and split in half. Can you get C to +4 first? Then what could bring it down to +1?',
  learned:'Charge is never created or destroyed — it only moves from one object to another. Watch the total: it stayed <b>+6 the whole time</b>, no matter how many touches. That\'s conservation of charge.',
  formula:'Total charge before = Total charge after   (q₁ + q₂ = q₁′ + q₂′)',
  controls:[],
  buttons:[{id:'AB',label:'Touch A + B'},{id:'BC',label:'Touch B + C'},{id:'AC',label:'Touch A + C'},{id:'reset',label:'↺ Reset',sec:true}],
  init(s){ s.data={q:{A:8,B:-2,C:0},touches:0,anim:null}; s.say(this.hint); },
  action(s,id){ let d=s.data;
    if(id==='reset'){ this.init(s); return; }
    if(d.anim || s.done) return;
    d.anim={pair:id.split(''),t:0,shared:false};
  },
  update(s,dt){
    const d=s.data;
    if(d.anim){ d.anim.t+=dt;
      if(d.anim.t>0.6 && !d.anim.shared){ const [a,b]=d.anim.pair, avg=(d.q[a]+d.q[b])/2; d.q[a]=avg; d.q[b]=avg; { const X={A:200,B:480,C:760}; Theme.emit((X[a]+X[b])/2,260,{n:34,colors:['#3df5ff','#ffffff','#8b5cff'],speed:230,life:.6,size:3}); } d.anim.shared=true; d.touches++; }
      if(d.anim.t>1.2){ d.anim=null;
        if(Math.abs(d.q.C-1)<1e-9){ s.toast('C = +1! 🎉',true); s.win(d.touches<=2?3:d.touches<=4?2:1); }
        else { if(d.touches>2) s.miss(); if(d.touches>=6) s.say('Tip: touch <b>A + C</b> first (C becomes +4), then <b>B + C</b>. What do you get?'); }
      }
    }
    const tot=d.q.A+d.q.B+d.q.C;
    s.readout('<span class="k">A:</span> <b>'+fmtQ(d.q.A)+'</b> &nbsp; <span class="k">B:</span> <b>'+fmtQ(d.q.B)+'</b> &nbsp; <span class="k">C:</span> <b>'+fmtQ(d.q.C)+'</b><br><span class="k">Total charge:</span> <b>'+fmtQ(tot)+'</b> ← watch this!<br><span class="k">Touches used:</span> '+d.touches+' (best: 2)');
    function fmtQ(v){ return (v>0?'+':'')+(+v.toFixed(3)); }
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    const base={A:200,B:480,C:760}, y=260;
    const pos={...base};
    if(d.anim){ const [a,b]=d.anim.pair, mid=(base[a]+base[b])/2, k=Math.sin(Math.min(1,d.anim.t/1.2)*Math.PI);
      const L=base[a]<base[b]?a:b, R=L===a?b:a;
      pos[L]=base[L]+(mid-72-base[L])*k; pos[R]=base[R]+(mid+72-base[R])*k;
      // electron flow
      if(d.anim.t>0.35 && d.anim.t<0.85){ ctx.fillStyle='#3a8bd8'; for(let i=0;i<6;i++){ const f=(d.anim.t*3+i/6)%1; ctx.beginPath(); ctx.arc(mid-60+f*120,y+Math.sin(i)*20,4,0,7); ctx.fill(); } }
    }
    ['A','B','C'].forEach(n=>{
      const q=d.q[n], x=pos[n];
      ctx.fillStyle='#8a8f99'; ctx.fillRect(x-4,y+75,8,110); ctx.fillStyle='#5a5f69'; ctx.fillRect(x-40,y+180,80,12);
      const g=ctx.createRadialGradient(x-20,y-20,10,x,y,75); g.addColorStop(0,'#f4f4f8'); g.addColorStop(1,q>0?'#f0a090':q<0?'#90b8f0':'#b8bcc6');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,72,0,7); ctx.fill();
      const n_=Math.min(16,Math.round(Math.abs(q)*2));
      for(let i=0;i<n_;i++){ const a=i/n_*Math.PI*2+s.t*.3; U.text(ctx,q>0?'+':'−',x+Math.cos(a)*52,y+Math.sin(a)*52+5,{align:'center',size:16,color:q>0?'#c0392b':'#1f5fa8'}); }
      U.text(ctx,n,x,y-88,{align:'center',size:22,font:'Baloo 2'});
      U.text(ctx,(q>0?'+':'')+(+q.toFixed(3)),x,y+10,{align:'center',size:26,font:'Baloo 2',color:'#2b2340'});
    });
    // total bar
    const tot=d.q.A+d.q.B+d.q.C;
    ctx.fillStyle='rgba(255,255,255,.9)'; U.rr(ctx,330,30,300,46,12); ctx.fill();
    U.text(ctx,'TOTAL CHARGE = '+(tot>0?'+':'')+(+tot.toFixed(3)),480,61,{align:'center',size:22,font:'Baloo 2',color:'#2f8f6b'});
    U.text(ctx,'Goal: C = +1',480,500,{align:'center',size:16});
  }
});

/* 14. Ohm's law — Light the Lamp */
addGame({
  id:'ohm', cat:'elec', icon:'💡', title:'Light the Lamp', law:"Ohm's Law",
  chapter:'NCERT Class 10 Ch. 12 (Electricity) · NGSS HS-PS3-5',
  mission:'This lamp glows perfectly at <b>0.5 A</b> (±0.05 A). More than <b>0.8 A</b> and it burns out! Choose how many 1.5 V cells and which resistor to use. The lamp itself has 4 Ω of resistance. Then flip the switch.',
  hint:'More cells → more voltage → more current. More resistance → less current. Find a pair where V ÷ (R + 4 Ω) = 0.5 A.',
  learned:'Current through a conductor equals <b>voltage divided by resistance</b>. Double the voltage → double the current. Double the resistance → half the current. Resistors in a line simply add up.',
  formula:'V = I · R    →    I = V / R<sub>total</sub>',
  controls:[{id:'n',label:'Number of 1.5 V cells',min:1,max:8,step:1,value:2,unit:''},{id:'R',label:'Resistor R',min:1,max:40,step:1,value:20,unit:' Ω'}],
  buttons:[{id:'sw',label:'🔌 Switch ON'},{id:'fix',label:'🔧 New bulb',sec:true}],
  calc(s){ const V=1.5*s.p.n, Rt=s.p.R+4; return {V,Rt,I:V/Rt}; },
  init(s){ s.data={on:false,blown:false,flow:0}; },
  change(s){ s.data.on=false; },
  action(s,id){ let d=s.data;
    if(id==='fix'){ d.blown=false; d.on=false; return; }
    if(id==='sw' && !d.blown && !s.done){ s.attempt(); d.on=true; const {V,Rt,I}=this.calc(s);
      if(I>0.8){ d.blown=true; d.on=false; Theme.emit(800,262,{n:50,colors:['#fff6b0','#ffb347','#ffffff'],speed:300,life:.6,size:3}); s.toast('POP! Bulb blown 💥'); s.say('Current was V/R = '+V+'/'+Rt+' = <b>'+I.toFixed(2)+' A</b> — way too much! Add resistance or use fewer cells. Then get a new bulb.'); }
      else if(Math.abs(I-0.5)<=0.05){ s.toast('PERFECT GLOW! 💡',true); s.win(); }
      else { s.toast(I<0.5?'Too dim':'Too bright'); s.say('I = V / R<sub>total</sub> = '+V+' / '+Rt+' = <b>'+I.toFixed(2)+' A</b>. You need 0.5 A, so R<sub>total</sub> should be V ÷ 0.5 = <b>'+(V/0.5).toFixed(0)+' Ω</b> (resistor = '+(V/0.5-4).toFixed(0)+' Ω).'); }
    } },
  update(s,dt){
    const d=s.data, c=this.calc(s); if(d.on) d.flow+=dt*c.I*1.2;
    s.readout('<span class="k">Voltage V:</span> '+s.p.n+' × 1.5 = <b>'+U.f(c.V,1)+' V</b><br><span class="k">Total resistance:</span> '+s.p.R+' + 4 = <b>'+c.Rt+' Ω</b><br><span class="k">Current I = V/R:</span> '+(d.on?'<b>'+c.I.toFixed(2)+' A</b>':'(switch off)')+'<br><span class="k">Lamp needs:</span> 0.45 – 0.55 A');
  },
  draw(ctx,s){
    const d=s.data, c=this.calc(s); U.board(ctx);
    const pts=[[160,120],[800,120],[800,420],[160,420]];
    wire(ctx,pts.concat([pts[0]]),'#d7c49e',5);
    // battery cells
    ctx.fillStyle='#1f3b34'; ctx.fillRect(140,190,40,160);
    for(let i=0;i<s.p.n;i++){ const y=200+i*18; ctx.fillStyle='#f2b632'; ctx.fillRect(146,y,28,12); ctx.fillStyle='#2b2340'; ctx.fillRect(152,y-3,16,3); }
    U.text(ctx,U.f(c.V,1)+' V',130,280,{align:'right',size:20,color:'#fff',font:'Baloo 2'});
    // resistor
    ctx.fillStyle='#1f3b34'; ctx.fillRect(380,100,200,40); resistorZig(ctx,390,120,570,'#e8b07a');
    U.text(ctx,s.p.R+' Ω',480,90,{align:'center',size:18,color:'#fff',font:'Baloo 2'});
    // bulb
    const bx=800, by=270, I=d.on?c.I:0, glow=U.clamp(I/0.5,0,1.6);
    ctx.fillStyle='#1f3b34'; ctx.fillRect(780,220,40,100);
    if(glow>0){ const g=ctx.createRadialGradient(bx,by,5,bx,by,60+glow*60); g.addColorStop(0,'rgba(255,240,150,'+Math.min(1,glow*.9)+')'); g.addColorStop(1,'rgba(255,240,150,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(bx,by,60+glow*60,0,7); ctx.fill(); }
    ctx.fillStyle=d.blown?'#555':glow>0?'rgb(255,'+(230-40*Math.max(0,glow-1)|0)+',120)':'#e8eef2'; ctx.beginPath(); ctx.arc(bx,by-10,30,0,7); ctx.fill();
    ctx.fillStyle='#999'; ctx.fillRect(bx-14,by+16,28,22);
    if(d.blown){ ctx.strokeStyle='#222'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(bx-20,by-30); ctx.lineTo(bx+5,by-5); ctx.lineTo(bx-5,by+5); ctx.stroke(); }
    U.text(ctx,'lamp 4 Ω',bx+40,by+4,{size:13,color:'#cfe'});
    // switch
    ctx.fillStyle='#1f3b34'; ctx.fillRect(440,400,80,40);
    ctx.strokeStyle='#d7c49e'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(440,420); ctx.lineTo(d.on?520:510,d.on?420:390); ctx.stroke();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(440,420,5,0,7); ctx.arc(520,420,5,0,7); ctx.fill();
    // ammeter
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(300,420,30,0,7); ctx.fill(); ctx.strokeStyle='#2b2340'; ctx.lineWidth=2; ctx.stroke();
    const a=-Math.PI*0.9+Math.min(1,I/1)*Math.PI*0.8; ctx.strokeStyle='#e8573f'; ctx.beginPath(); ctx.moveTo(300,428); ctx.lineTo(300+Math.cos(a)*24,428+Math.sin(a)*24); ctx.stroke();
    U.text(ctx,'A',300,446,{align:'center',size:11}); U.text(ctx,U.f(I,2)+' A',300,476,{align:'center',size:16,color:'#fff',font:'Baloo 2'});
    // electrons
    if(d.on){ ctx.fillStyle='#7fe0ff'; for(let i=0;i<30;i++){ const p=pathPoint(pts,i/30+d.flow*0.15); ctx.beginPath(); ctx.arc(p[0],p[1],4,0,7); ctx.fill(); } }
  }
});

/* 15. Kirchhoff — City Grid */
addGame({
  id:'kirchhoff', cat:'elec', icon:'🏙️', title:'City Power Grid', law:"Kirchhoff's Circuit Laws",
  chapter:'NCERT Class 12 Ch. 3 (Current Electricity) · NGSS HS-PS3-5',
  mission:'<b>Stage 1 – Junction:</b> 3 A and 2 A flow into a junction. 1.5 A flows out to the school. Set the current going to the hospital so nothing piles up. <br><b>Stage 2 – Loop:</b> a 12 V battery powers a lamp (4 Ω), a fan (2 Ω) and a water-pump motor. Choose the motor\'s resistance so it gets <b>exactly 6 V</b>.',
  hint:'Stage 1: think of current like water in pipes — what flows IN must flow OUT.',
  learned:'<b>Junction law (KCL):</b> total current into a junction = total current out (charge doesn\'t pile up).<br><b>Loop law (KVL):</b> going around any closed loop, the voltage drops add up to the battery voltage (energy is conserved).',
  formula:'ΣI<sub>in</sub> = ΣI<sub>out</sub>      ΣV around a loop = 0',
  controls:[{id:'I',label:'Current to hospital I',min:0,max:8,step:0.5,value:1,unit:' A'},{id:'R',label:'Motor resistance R₃',min:1,max:20,step:1,value:12,unit:' Ω'}],
  buttons:[{id:'go',label:'⚡ Power on'}],
  init(s){ s.data={stage:1,flow:0,spark:0}; s.show('R',false); s.show('I',true); },
  action(s,id){ let d=s.data; if(id!=='go' || s.done) return; s.attempt();
    if(d.stage===1){
      if(s.p.I===3.5){ s.toast('BALANCED! ✅',true); d.stage=2; s.show('I',false); s.show('R',true); s.say('Stage 2! Notice the voltmeters: lamp + fan + motor voltages always add up to <b>12 V</b>. Make the motor\'s share exactly 6 V.'); }
      else { d.spark=1; Theme.emit(480,270,{n:40,colors:['#ffe066','#3df5ff'],speed:300,life:.5,size:3}); s.toast('Overload! ⚡'); s.say('In: 3 + 2 = <b>5 A</b>. Out: 1.5 + '+s.p.I+' = <b>'+(1.5+s.p.I)+' A</b>. '+(1.5+s.p.I>5?'More is leaving than arriving — impossible!':'Charge is piling up at the junction!')+' Make them equal.'); }
    } else {
      const I=12/(6+s.p.R), V3=I*s.p.R;
      if(Math.abs(V3-6)<0.05){ s.toast('PUMP RUNNING! 💧',true); s.win(); }
      else { s.toast('Motor gets '+V3.toFixed(2)+' V'); s.say('Current I = 12 / (4 + 2 + '+s.p.R+') = '+I.toFixed(2)+' A. Motor voltage = I × R₃ = <b>'+V3.toFixed(2)+' V</b>. The lamp + fan share the rest. For an even split, R₃ must equal the other two resistors combined.'); }
    } },
  update(s,dt){
    const d=s.data; d.flow+=dt; d.spark=Math.max(0,d.spark-dt);
    if(d.stage===1){ s.readout('<span class="k">Into junction:</span> 3 + 2 = <b>5 A</b><br><span class="k">Out of junction:</span> 1.5 + '+s.p.I+' = <b>'+(1.5+s.p.I)+' A</b>'); }
    else { const I=12/(6+s.p.R); s.readout('<span class="k">Loop current I = 12/(4+2+R₃):</span> <b>'+I.toFixed(2)+' A</b><br><span class="k">Lamp:</span> '+(I*4).toFixed(2)+' V &nbsp; <span class="k">Fan:</span> '+(I*2).toFixed(2)+' V &nbsp; <span class="k">Motor:</span> <b>'+(I*s.p.R).toFixed(2)+' V</b><br><span class="k">Sum:</span> <b>'+(I*(6+s.p.R)).toFixed(2)+' V</b> = battery ✓'); }
  },
  draw(ctx,s){
    const d=s.data; U.board(ctx);
    if(d.stage===1){
      const jx=480, jy=270;
      const lines=[[[80,270],[jx,jy],3,'in','Power plant 1'],[[jx,40],[jx,jy],2,'in','Power plant 2'],[[jx,jy],[880,270],1.5,'out','School'],[[jx,jy],[jx,490],s.p.I,'out','Hospital']];
      lines.forEach(([a,b,I,dir,name])=>{ wire(ctx,[a,b],'#d7c49e',5);
        ctx.fillStyle='#7fe0ff'; const n=6; for(let i=0;i<n;i++){ const f=((d.flow*I*0.25)+i/n)%1; ctx.beginPath(); ctx.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,4,0,7); ctx.fill(); }
        const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2;
        U.text(ctx,(dir==='out'&&name==='Hospital'?'I = ':'')+I+' A',mx+(a[0]===b[0]?16:0),my+(a[1]===b[1]?-14:4),{size:18,color:'#fff',font:'Baloo 2',align:a[0]===b[0]?'left':'center'});
        const ex=dir==='in'?a:b; U.text(ctx,name,ex[0]+(ex[0]>800?-10:ex[0]<100?10:14),ex[1]+(ex[1]<60?20:ex[1]>480?-6:-24),{size:13,color:'#cfe',align:ex[0]>800?'right':'left'});
      });
      ctx.fillStyle=d.spark>0?'#ffeb3b':'#f2b632'; ctx.beginPath(); ctx.arc(jx,jy,16+d.spark*20,0,7); ctx.fill();
      U.text(ctx,'JUNCTION',jx+24,jy-24,{size:12,color:'#f2b632'});
      const inn=5, out=1.5+s.p.I; ctx.fillStyle='rgba(255,255,255,.1)'; U.rr(ctx,620,360,300,90,12); ctx.fill();
      U.text(ctx,'IN  = 5 A',640,394,{size:20,color:'#7fe0ff',font:'Baloo 2'}); U.text(ctx,'OUT = '+out+' A',640,428,{size:20,color:out===inn?'#5ee08a':'#ff8a80',font:'Baloo 2'});
    } else {
      const pts=[[140,110],[820,110],[820,420],[140,420]], I=12/(6+s.p.R);
      wire(ctx,pts.concat([pts[0]]),'#d7c49e',5);
      ctx.fillStyle='#1f3b34'; ctx.fillRect(120,200,40,130); battery(ctx,140,265,'12 V');
      const parts=[[300,'Lamp 4 Ω',4],[520,'Fan 2 Ω',2]];
      parts.forEach(([x,name,R])=>{ ctx.fillStyle='#1f3b34'; ctx.fillRect(x-70,90,140,40); resistorZig(ctx,x-60,110,x+60,'#e8b07a'); U.text(ctx,name,x,80,{align:'center',size:14,color:'#fff'}); U.text(ctx,(I*R).toFixed(2)+' V',x,160,{align:'center',size:18,color:'#ffd27f',font:'Baloo 2'}); });
      ctx.fillStyle='#1f3b34'; ctx.fillRect(800,190,40,140); ctx.fillStyle='#3a8bd8'; ctx.beginPath(); ctx.arc(820,260,30,0,7); ctx.fill(); U.text(ctx,'M',820,268,{align:'center',size:20,color:'#fff'});
      const a=d.flow*I*8; ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(820+Math.cos(a)*20,260+Math.sin(a)*20); ctx.lineTo(820-Math.cos(a)*20,260-Math.sin(a)*20); ctx.stroke();
      U.text(ctx,'Motor R₃ = '+s.p.R+' Ω',780,240,{align:'right',size:14,color:'#fff'}); U.text(ctx,(I*s.p.R).toFixed(2)+' V',780,290,{align:'right',size:22,color:Math.abs(I*s.p.R-6)<0.05?'#5ee08a':'#ffd27f',font:'Baloo 2'});
      ctx.fillStyle='#7fe0ff'; for(let i=0;i<28;i++){ const p=pathPoint(pts,i/28+d.flow*I*0.08); ctx.beginPath(); ctx.arc(p[0],p[1],4,0,7); ctx.fill(); }
      ctx.fillStyle='rgba(255,255,255,.1)'; U.rr(ctx,250,330,470,70,12); ctx.fill();
      U.text(ctx,(I*4).toFixed(2)+' + '+(I*2).toFixed(2)+' + '+(I*s.p.R).toFixed(2)+' = '+(12).toFixed(2)+' V',485,374,{align:'center',size:22,color:'#fff',font:'Baloo 2'});
      U.text(ctx,'lamp + fan + motor = battery',485,394,{align:'center',size:12,color:'#cfe'});
    }
    U.text(ctx,'Stage '+d.stage+' / 2',W-16,26,{align:'right',size:14,color:'#cfe'});
  }
});

/* 16. Faraday — Crank Charger */
addGame({
  id:'faraday', cat:'elec', icon:'🔋', title:'Crank Charger', law:"Faraday's Law of Induction",
  chapter:'NCERT Class 12 Ch. 6 (Electromagnetic Induction) · NGSS HS-PS3-3',
  mission:'Build a hand-crank phone charger: a magnet spins inside a coil of wire. The phone needs <b>5–7 V</b> (peak). Above 7 V it gets fried! Choose the number of coil turns and how fast to crank, then <b>start cranking</b> and keep it going until the phone is charged.',
  hint:'Try this first: stop cranking. The magnet is still right there, inside the coil… is there any voltage? Voltage only appears while the magnetic field is <b>changing</b>.',
  learned:'A <b>changing</b> magnetic field through a coil creates a voltage. More turns of wire and faster changes make more voltage. A still magnet makes nothing! This is how every power station and generator on Earth makes electricity.',
  formula:'ε = −N · ΔΦ/Δt     (peak ε = N·B·A·ω)',
  controls:[{id:'N',label:'Coil turns N',min:10,max:200,step:10,value:50,unit:''},{id:'w',label:'Crank speed ω',min:1,max:30,step:1,value:10,unit:' rad/s'}],
  buttons:[{id:'crank',label:'🔄 Start cranking'},{id:'reset',label:'↺ New phone',sec:true}],
  init(s){ s.data={ang:0,on:false,charge:0,fried:false,over:0,hist:[]}; },
  action(s,id){ let d=s.data;
    if(id==='reset'){ const h=d.hist; this.init(s); s.data.hist=h; s.attempt(); return; }
    if(id==='crank'){ d.on=!d.on; document.querySelector('[data-id="crank"]').textContent=d.on?tb('faraday','crank_stop','⏸ Stop cranking'):tb('faraday','crank','🔄 Start cranking'); } },
  update(s,dt){
    const d=s.data, peak=0.002*s.p.N*s.p.w, w=d.on?s.p.w:0;
    d.ang+=w*dt*0.35;
    const emf=d.on?peak*Math.sin(d.ang/0.35*0.35*1):0, flux=Math.cos(d.ang);
    d.hist.push([flux, d.on?peak*Math.sin(d.ang):0]); if(d.hist.length>240) d.hist.shift();
    if(d.on && !d.fried && !s.done){
      if(peak>7){ d.over+=dt; if(d.over>0.6){ d.fried=true; Theme.emit(650,280,{n:50,colors:['#ffe066','#ff4f2d','#ffffff'],speed:300,life:.6,size:3}); d.on=false; s.toast('PHONE FRIED! 🔥'); s.say('Peak voltage was <b>'+peak.toFixed(1)+' V</b> — too much! Fewer turns or slower cranking. Then grab a new phone.'); document.querySelector('[data-id="crank"]').textContent=tb('faraday','crank','🔄 Start cranking'); } }
      else if(peak>=5){ d.charge=Math.min(1,d.charge+dt/3); if(Math.random()<.25) Theme.emit(650,250+Math.random()*60,{n:1,angle:-Math.PI/2,spread:.6,speed:60,life:.8,colors:['#22f5c1','#3df5ff'],size:2.5}); if(d.charge>=1){ s.toast('FULLY CHARGED! 🔋',true); s.win(); } }
      else if(!d.lowSaid && d.charge===0 && s.t>1){ d.lowSaid=true; s.say('Only <b>'+peak.toFixed(1)+' V</b> — not enough to charge. Peak voltage = N × B × A × ω = N × 0.2 × 0.01 × ω. More turns or crank faster!'); }
    }
    s.readout('<span class="k">Peak voltage ε = N·B·A·ω:</span> '+s.p.N+' × 0.2 × 0.01 × '+s.p.w+' = <b>'+U.f(peak,2)+' V</b><br><span class="k">Right now:</span> '+(d.on?U.f(peak*Math.sin(d.ang),2)+' V':'<b>0 V</b> — field not changing!')+'<br><span class="k">Phone needs:</span> 5 – 7 V<br><span class="k">Charge:</span> '+U.f(d.charge*100,0)+'%');
  },
  draw(ctx,s){
    const d=s.data; U.lab(ctx);
    const cx=260, cy=260, peak=0.002*s.p.N*s.p.w;
    // coil
    const turns=Math.max(3,Math.round(s.p.N/10));
    ctx.strokeStyle='#c8742f'; ctx.lineWidth=3;
    for(let i=0;i<turns;i++){ const x=cx-110+i*(220/turns); ctx.beginPath(); ctx.ellipse(x,cy,10,110,0,0,7); ctx.stroke(); }
    // magnet
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(d.ang);
    ctx.fillStyle='#e8573f'; ctx.fillRect(-8,-80,16,80); ctx.fillStyle='#3a6fd8'; ctx.fillRect(-8,0,16,80);
    U.text(ctx,'N',0,-60,{align:'center',size:14,color:'#fff'}); U.text(ctx,'S',0,70,{align:'center',size:14,color:'#fff'});
    ctx.restore();
    // crank
    ctx.strokeStyle='#555'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(d.ang)*40,cy+Math.sin(d.ang)*40); ctx.stroke();
    U.text(ctx,N_label(s.p.N),cx,cy+150,{align:'center',size:14});
    function N_label(n){ return n+' turns of wire'; }
    // wires to phone
    wire(ctx,[[cx+110,cy-60],[620,cy-60],[620,200]],'#c8742f',3); wire(ctx,[[cx+110,cy+60],[680,cy+60],[680,320]],'#c8742f',3);
    // phone
    ctx.fillStyle=d.fried?'#444':'#2b2340'; U.rr(ctx,600,190,100,180,14); ctx.fill(); ctx.fillStyle=d.fried?'#222':'#cfe9ff'; ctx.fillRect(610,204,80,140);
    if(!d.fried){ ctx.fillStyle='#ddd'; ctx.fillRect(630,240,40,70); ctx.fillStyle=d.charge>=1?'#2f8f6b':'#5ee08a'; ctx.fillRect(632,308-66*d.charge,36,66*d.charge); ctx.fillStyle='#ddd'; ctx.fillRect(642,234,16,6); U.text(ctx,U.f(d.charge*100,0)+'%',650,330,{align:'center',size:14}); }
    else { ctx.fillStyle='rgba(120,120,120,.6)'; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.arc(640+i*8,180-((s.t*40+i*20)%80),10,0,7); ctx.fill(); } }
    // voltmeter
    ctx.fillStyle='#fff'; U.rr(ctx,740,40,190,120,12); ctx.fill();
    U.text(ctx,'Peak voltage',756,64,{size:13}); U.text(ctx,U.f(peak,1)+' V',756,104,{size:32,font:'Baloo 2',color:peak>7?'#c0392b':peak>=5?'#2f8f6b':'#e3772c'});
    U.text(ctx,'phone: 5 – 7 V',756,140,{size:12,color:'#6b6280'});
    // graphs
    const gx=740, gy=200, gw=190, gh=200;
    ctx.fillStyle='#fff'; U.rr(ctx,gx,gy,gw,gh+60,12); ctx.fill();
    U.text(ctx,'Flux Φ',gx+10,gy+20,{size:12,color:'#3a6fd8'}); U.text(ctx,'Voltage ε',gx+10,gy+130,{size:12,color:'#e8573f'});
    const plot=(idx,base,amp,color)=>{ ctx.strokeStyle=color; ctx.lineWidth=2; ctx.beginPath(); d.hist.forEach((h,i)=>{ const x=gx+5+i*(gw-10)/240, y=base-h[idx]*amp; i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); };
    plot(0,gy+70,35,'#3a6fd8'); plot(1,gy+190,4.5,'#e8573f');
    ctx.strokeStyle='#eee'; ctx.beginPath(); ctx.moveTo(gx+5,gy+190); ctx.lineTo(gx+gw-5,gy+190); ctx.stroke();
  }
});

/* 17. Lenz — Coaster Brakes */
addGame({
  id:'lenz', cat:'elec', icon:'🎢', title:'Magnetic Coaster Brakes', law:"Lenz's Law",
  chapter:'NCERT Class 12 Ch. 6 (Eddy currents) · NGSS HS-PS2-5',
  mission:'Real roller coasters stop with <b>magnets — no touching, no friction pads</b>. The coaster enters a 40 m braking zone at 25 m/s. It must leave the zone between <b>1 and 4 m/s</b> to roll gently into the station. Pick the fin metal and magnet strength.',
  hint:'Moving metal past a magnet creates swirling currents (eddy currents) in the metal. Those currents make their OWN magnetic field… which way do you think it pushes?',
  learned:'An induced current always flows in the direction that <b>opposes the change that created it</b>. The eddy currents in the fins push back against the motion — a brake with no contact! Better conductors (copper) and stronger magnets brake harder. Plastic can\'t carry current, so it doesn\'t brake at all.',
  formula:'ε = −N · ΔΦ/Δt      (the minus sign is Lenz\'s law)',
  controls:[{id:'mat',label:'Brake fin metal',options:['Plastic (no current)','Aluminium (good conductor)','Copper (best conductor)'],value:0},{id:'B',label:'Magnet strength B',min:0.1,max:1,step:0.05,value:0.5,unit:' T'}],
  buttons:[{id:'go',label:'🎢 Launch coaster'},{id:'reset',label:'↺ Reset',sec:true}],
  sig:[0,0.6,1],
  init(s){ s.data={x:0,v:25,run:false,ex:null}; },
  action(s,id){ let d=s.data;
    if(id==='go' && !d.run && !s.done){ s.attempt(); this.init(s); d=s.data; d.run=true; d.k=this.sig[s.p.mat]*s.p.B*s.p.B; }
    if(id==='reset') this.init(s); },
  update(s,dt){
    const d=s.data;
    if(d.run && !d.end){
      const h=dt*0.9, inZone=d.x>=30 && d.x<=70;
      if(inZone) d.v-=d.k*d.v*h; // dv/dt = -k v  ⇒ dv/dx = -k
      d.x+=d.v*h;
      if(inZone && d.v<0.4){ d.end=true; s.toast('Stuck in the brakes!'); s.say('Braking too strong — the coaster stopped inside the zone and riders must walk out. Weaker magnet or a weaker conductor.'); }
      if(d.x>70 && d.ex==null){ d.ex=d.v;
        if(d.v>=1 && d.v<=4){ s.toast('SMOOTH STOP! 🎉',true); }
        else if(d.v<1){ d.end=true; s.toast('Too slow to reach the station'); s.say('Exit speed only <b>'+d.v.toFixed(1)+' m/s</b> — riders are stuck before the station. Slightly weaker braking.'); }
        else { s.toast('Exit speed '+d.v.toFixed(1)+' m/s — too fast!'); s.say(s.p.mat===0?'Plastic doesn\'t conduct, so <b>no eddy currents</b> → no braking at all! Pick a metal.':'Exit speed <b>'+d.v.toFixed(1)+' m/s</b>. Braking grows with conductivity × B². Try a stronger magnet or copper.'); }
      }
      if(d.ex!=null && d.ex>=1 && d.ex<=4){ d.v=Math.max(0,d.v-1.2*h); if(d.v<=0){ d.end=true; s.win(); } }
      if(d.x>95){ d.end=true; d.v=0; if(!(d.ex>=1&&d.ex<=4)) s.toast('CRASH into buffer!',null); }
    }
    const inZone=d.x>=30&&d.x<=70, F=inZone?this.sig[s.p.mat]*s.p.B*s.p.B*d.v*600:0;
    s.readout('<span class="k">Coaster speed:</span> <b>'+U.f(d.v,1)+' m/s</b><br><span class="k">Fin conductivity:</span> '+['zero','medium','high'][s.p.mat]+'<br><span class="k">Braking force ∝ σ·B²·v:</span> '+U.f(F,0)+' N (opposes motion ←)<br><span class="k">Exit speed:</span> '+(d.ex!=null?'<b>'+d.ex.toFixed(1)+' m/s</b>':'—')+' (need 1–4)');
  },
  draw(ctx,s){
    const d=s.data; U.sky(ctx,'#ffd8a8','#fff3e0');
    const px=x=>170+x*8, ty=360;
    // track
    ctx.fillStyle='#6b4f33'; for(let x=0;x<W;x+=40) ctx.fillRect(x+10,ty+12,8,150);
    ctx.fillStyle='#444'; ctx.fillRect(0,ty,W,12);
    // brake zone fins
    const metal=['#e0e0e0','#b8c4d0','#d27d3e'][s.p.mat];
    ctx.fillStyle='rgba(232,87,63,.08)'; ctx.fillRect(px(30),ty-90,px(70)-px(30),90);
    for(let x=30;x<=70;x+=2){ ctx.fillStyle=metal; ctx.fillRect(px(x),ty-16,10,16); }
    U.text(ctx,'MAGNETIC BRAKE ZONE (40 m)',px(50),ty-100,{align:'center',size:14,color:'#c0392b'});
    // station
    ctx.fillStyle='#2f8f6b'; ctx.fillRect(px(75),ty-110,px(95)-px(75),20); ctx.fillStyle='#e9f6ef'; ctx.fillRect(px(75),ty-90,px(95)-px(75),90);
    U.text(ctx,'STATION',px(85),ty-50,{align:'center',size:16,color:'#2f8f6b'});
    ctx.fillStyle='#c0392b'; ctx.fillRect(px(95),ty-40,10,40);
    // coaster
    const cx=px(d.x);
    ctx.fillStyle='#e8573f'; U.rr(ctx,cx-70,ty-46,70,34,8); ctx.fill(); ctx.fillStyle='#3a6fd8'; U.rr(ctx,cx-146,ty-46,70,34,8); ctx.fill();
    ctx.fillStyle='#ffd54f'; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.arc(cx-130+i*36,ty-54,8,0,7); ctx.fill(); }
    // magnets under cars
    ctx.fillStyle='#555'; ctx.fillRect(cx-140,ty-12,130,6);
    const inZone=d.x>=30&&d.x<=70;
    if(inZone && s.p.mat>0 && d.run){
      for(let i=0;i<4;i++){ const ex=cx-120+i*30; ctx.strokeStyle='rgba(58,139,216,.85)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(ex,ty-8,10,s.t*10+i,s.t*10+i+4.5); ctx.stroke(); }
      const F=this.sig[s.p.mat]*s.p.B*s.p.B*d.v; U.arrow(ctx,cx-20,ty-80,cx-20-Math.min(140,F*30),ty-80,'#c0392b',5,'opposing force');
      if(Math.random()<.6) Theme.emit(cx-125+Math.random()*130,ty-8,{n:1,colors:['#3df5ff','#ff9a3d'],speed:90,life:.35,size:2}); U.text(ctx,'eddy currents',cx-70,ty+30,{align:'center',size:12,color:'#3a6fd8'});
    }
    U.arrow(ctx,cx+4,ty-30,cx+4+Math.min(80,d.v*3),ty-30,'#2b2340',3);
    // speedo
    ctx.fillStyle='rgba(255,255,255,.92)'; U.rr(ctx,20,20,180,60,12); ctx.fill();
    U.text(ctx,U.f(d.v,1)+' m/s',36,62,{size:28,font:'Baloo 2'});
  }
});
