// Measurement: Instruments, Errors & Significant Figures — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='measurement', tx=TB.tr(ID);
const IDS=['coin','wire','bangle','tablet'], VER={coin:true,bangle:true}, idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'coin';
// fixed decimals matter here (2.50 mm has 3 significant figures), so readings are written with their own decimals; non-finite → "—"
const fd=(v,d)=>{ if(!isFinite(v)) return '—'; const s=(Math.abs(v)<0.5*Math.pow(10,-d)?0:v).toFixed(d); return s.replace('-','−'); };
const sgn=(v,d)=>(v>0?'+':'')+fd(v,d);
const sigf=(v,d)=>{ const s=Math.abs(v).toFixed(d).replace('.','').replace(/^0+/,''); return Math.max(s.length,1); };
const PAT=[1,-1,2,0,-2], PATY=[0,1,-1,-2,2];
const MMRE=/(\d+(?:\.\d+)?)\s*(mm|cm|मिमी|सेमी|మి\.?మీ|సెం\.?మీ|மி\.?மீ|செ\.?மீ|ಮಿ\.?ಮೀ|ಸೆಂ\.?ಮೀ)(?![a-z])/;
const ease=u=>u*u*(3-2*u);
// split a reading into main-scale part and division number (vernier: 1 mm main scale, 10 divisions; screw gauge: 0.5 mm pitch, 50 divisions)
const split=(v,ver)=>{ const LC=ver?0.1:0.01, step=ver?1:0.5, N=ver?10:50; let m=Math.floor(v/step+1e-9)*step, n=Math.round((v-m)/LC); if(n>=N){ m+=step; n-=N; } return {m,n}; };
TB.topic({
id:ID, subj:'phy', ord:1.02, short:"x ± Δx",
hint:[],
route:[{kw:'mb', s:10}],   // instrument and error words beat Units & Dimensions and the circle topics
formula:'R = M + n·LC − e',
params:{ L:{l:'p.L',u:'mm',min:0.5,max:60,step:0.01}, z:{l:'p.z',u:'',min:-5,max:5,step:1}, sp:{l:'p.sp',u:'',min:0,max:5,step:1} },
examples:[
  {id:'coin',set:{L:24.3,z:0,sp:1}},
  {id:'wire',set:{L:0.52,z:2,sp:1}},
  {id:'bangle',set:{L:57.6,z:-1,sp:2}},
  {id:'tablet',set:{L:4.27,z:0,sp:1}},
  {id:'ruler',set:{L:46,z:2,sp:0}},
  {id:'thread',set:{L:42,z:0,sp:0}}
],
calc(p){ return {L:+p.L||0}; },   // the rest depends on the instrument of the example: see full()
full(p,ex){ const id=idOf(ex), ver=!!VER[id], LC=ver?0.1:0.01, d=ver?1:2, L=Math.max(+p.L||0,0.1), z=clamp(Math.round(+p.z||0),-5,5), sp=clamp(Math.round(+p.sp||0),0,5);
  const R=Math.round(L/LC)*LC, shown=Math.max(0,R+z*LC), s=split(shown,ver), ze=z*LC, cor=shown-ze;
  const reads=PAT.map(k=>Math.max(0,shown+k*sp*LC)), mean=reads.reduce((a,b)=>a+b,0)/5, dA=reads.reduce((a,b)=>a+Math.abs(b-mean),0)/5, rel=mean>0?dA/mean*100:0;
  return {id,ver,LC,d,L,z,sp,R,shown,msr:s.m,n:s.n,ze,cor,reads,mean,dA,rel,sf:sigf(cor,d)}; },
// grades 6–9: a cm ruler (L = length in mm, z = the mark the object starts at on a broken ruler, in cm; sp = how far the eye leans: parallax)
// and a thread laid along a curved road on a map (L = thread length in mm; map scale 1 cm = 2 km)
rul(p){ const L=clamp(+p.L||0,0.5,60), z=Math.abs(Math.round(+p.z||0)), sp=clamp(Math.round(+p.sp||0),0,5), par=sp*0.5;
  return {L,z,sp,par,end:z*10+L,cm:L/10,m:L/1000,km:L/10*2}; },
vals(p,r0,ex){ if(ex.id==='ruler'){ const u=this.rul(p); return [[tx('v.start'),fmt(u.z)+' cm'],[tx('v.end'),fmt(u.end/10,2)+' cm'],[tx('v.len'),fmt(u.cm,2)+' cm = '+fmt(u.L,1)+' mm = '+fmt(u.m,4)+' m'],[tx('v.eye'),u.sp?'+'+fmt(u.par,1)+' mm':tx('v.eyeok')]]; }
  if(ex.id==='thread'){ const u=this.rul(p); return [[tx('v.thr'),fmt(u.cm,2)+' cm'],[tx('v.scale'),'1 cm = 2 km'],[tx('v.road'),fmt(u.km,2)+' km']]; }
  const r=this.full(p,ex);
  return [[tx('v.lc'),fd(r.LC,r.d)+' mm'],[tx(r.ver?'v.msr':'v.psr'),fd(r.msr,r.ver?0:1)+' mm · n = '+r.n],[tx('v.read'),fd(r.shown,r.d)+' mm'],[tx('v.ze'),sgn(r.ze,r.d)+' mm'],
    [tx('v.cor'),fd(r.cor,r.d)+' mm'],[tx('v.mean'),fd(r.mean,r.d+1)+' ± '+fd(r.dA,r.d+1)+' mm'],[tx('v.rel'),fmt(r.rel,2)+' %'],[tx('v.sf'),String(r.sf)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,ex){ const out=[], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex.id==='ruler'||ex.id==='thread'){ const u=this.rul(p), cm=fmt(u.cm,2);
    if(ex.id==='ruler'){ const z=fmt(u.z), e=fmt(u.end/10,2);
      out.push(u.z?S('rul1z',{z,e}):S('rul1',{e}));
      out.push(S('rul2'));
      out.push(S('rul3',{e,z,cm,mm:fmt(u.L,1)}));
      out.push(u.sp?S('rulPar',{par:fmt(u.par,1)}):S('rulStraight'));
      out.push(S('tryRul',{cm})); }
    else { out.push(S('thr1',{cm}));
      out.push(S('thr2'));
      out.push(S('thr3',{cm,km:fmt(u.km,2)}));
      out.push(S('tryThr')); }
    return out; }
  const r=this.full(p,ex), L=v=>fd(v,r.d);
  out.push(S('inst1',{ins:S(r.ver?'insV':'insS'),what:S('w.'+r.id),lc:L(r.LC)}));
  out.push(S('read',{msr:fd(r.msr,r.ver?0:1),n:r.n,lc:L(r.LC),shown:L(r.shown)}));
  out.push(r.z?S('zero',{ze:sgn(r.ze,r.d),shown:L(r.shown),cor:L(r.cor)}):S('noZero',{cor:L(r.cor)}));
  out.push(r.sp?S('spread',{mean:fd(r.mean,r.d+1),dA:fd(r.dA,r.d+1)}):S('steady'));
  out.push(S('tryInst'));
  return out; },
talk(p,r0,ex){ if(ex.id==='ruler'||ex.id==='thread'){ const u=this.rul(p), o={z:fmt(u.z),e:fmt(u.end/10,2),cm:fmt(u.cm,2),mm:fmt(u.L,1),m:fmt(u.m,4),par:fmt(u.par,1),km:fmt(u.km,2)};
    return ex.id==='ruler'?[tx('r1',o),tx('r2'),tx(u.sp?'r3p':'r3',o),tx('r4'),tx('r5')]:[tx('h1',o),tx('h2'),tx('r2'),tx('r4')]; }
  const r=this.full(p,ex), o={msr:fd(r.msr,r.ver?0:1),n:r.n,obs:fd(r.shown,r.d),ze:sgn(r.ze,r.d),cor:fd(r.cor,r.d)};
  return [tx(r.ver?'t1.v':'t1.s',o), r.z?tx('t2',o):tx('t2z',o),
    tx('t3',{list:r.reads.map(v=>fd(v,r.d)).join(', '),mean:fd(r.mean,r.d+1),d:fd(r.dA,r.d+1),pc:fmt(r.rel,2),true:fd(r.L,r.d)}),
    tx('t4',{cor:fd(r.cor,r.d),sf:r.sf}), tx('t5.'+r.id), tx('t6'), tx('t7',{pc:fmt(r.rel,2),pc2:fmt(2*r.rel,2)})]; },
draw(c,W,H,p,r0,t,ex){
  if(ex.id==='ruler'||ex.id==='thread'){ const u=this.rul(p), done=t>=999, ink=THEME.ink, e=done?1:ease(clamp((t%7)/3,0,1)); sky(c,W,H);
    const ruler=(x0,y,cm0,cm1,pc,broken)=>{ c.fillStyle='#ffe082'; rr(c,x0-10,y,(cm1-cm0)*pc+20,64,6); c.fill(); c.strokeStyle='#bf9b30'; c.lineWidth=1.5; c.stroke();
      if(broken){ c.fillStyle=THEME.sky; c.beginPath(); c.moveTo(x0-11,y-1); c.lineTo(x0+2,y+16); c.lineTo(x0-6,y+32); c.lineTo(x0+4,y+48); c.lineTo(x0-11,y+65); c.closePath(); c.fill(); }
      c.save(); c.fillStyle='#4e342e'; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top';
      for(let mm=cm0*10;mm<=cm1*10;mm++){ const x=x0+(mm/10-cm0)*pc, big=mm%10===0; c.fillRect(x-0.6,y,1.2,big?22:mm%5===0?15:9); if(big) c.fillText(String(mm/10),x,y+26); } c.restore(); };
    if(ex.id==='ruler'){
      const pc=58, x0=80, y=300, cm0=Math.max(0,u.z-1)|0, xs=x0+(u.z-cm0)*pc, xe=xs+u.L/10*pc;
      ruler(x0,y,cm0,cm0+14,pc,u.z>0);
      const dx=(1-e)*-60, dyo=(1-e)*-80; c.fillStyle='#ef5350'; rr(c,xs+dx,y-46+dyo,u.L/10*pc,44,8); c.fill(); c.fillStyle='#e3f2fd'; rr(c,xs+dx+(u.L/10*pc)*0.55,y-46+dyo,(u.L/10*pc)*0.45,44,8); c.fill();
      c.strokeStyle=THEME.gold; c.setLineDash([5,4]); c.lineWidth=2; c.beginPath(); c.moveTo(xs,y-60); c.lineTo(xs,y+20); c.moveTo(xe,y-60); c.lineTo(xe,y+20); c.stroke(); c.setLineDash([]);
      label(c,tx('c.start')+' '+fmt(u.z)+' cm',xs,y-80,THEME.vel,14); label(c,tx('c.end')+' '+fmt(u.end/10,2)+' cm',xe,y-110,THEME.force,14);
      const lean=u.sp*28*e, ex0=xe+lean, ey=110; c.save(); c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('👁️',ex0,ey); c.restore();
      c.strokeStyle=u.sp?THEME.fric:THEME.good; c.lineWidth=2; c.setLineDash([3,5]); c.beginPath(); c.moveTo(ex0,ey+20); const hitX=xe+u.par/10*pc*(u.sp?1:0); c.lineTo(xe,y-46); c.lineTo(hitX+(xe-ex0)*0.25,y+4); c.stroke(); c.setLineDash([]);
      label(c,tx(u.sp?'c.slant':'c.above'),ex0+(lean>0?70:0),ey-36,u.sp?THEME.fric:THEME.good,13);
      if(u.z>0) label(c,tx('c.broken'),x0+40,y+108,THEME.muted,13);
      c.save(); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✋',700,450); c.restore(); label(c,tx('c.hand'),790,450,THEME.muted,12,'left');
      readout(c,[tx('c.len')+' = '+fmt(u.end/10,2)+' − '+fmt(u.z)+' = '+fmt(u.cm,2)+' cm','= '+fmt(u.L,1)+' mm = '+fmt(u.m,4)+' m'],14,12);
    } else {
      // a curved road on a map; the thread follows it, then is pulled straight along a ruler
      c.fillStyle='#e8f5e9'; rr(c,40,60,880,250,14); c.fill(); c.fillStyle='#a5d6a7'; [[180,120,50],[620,250,40],[760,110,30]].forEach(([x,y,R])=>{ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); });
      const pc=110, Lpx=u.L/10*pc, path=[]; let len=0, prev=null; const w=Math.max(120,Math.min(760,Lpx*0.75));
      for(let i=0;i<=120;i++){ const q=i/120, x=100+w*q, yv=185+55*Math.sin(q*Math.PI*2.4); if(prev) len+=Math.hypot(x-prev[0],yv-prev[1]); path.push([x,yv,len]); prev=[x,yv]; }
      c.strokeStyle='#8d6e63'; c.lineWidth=12; c.beginPath(); path.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
      const show=done?1:clamp((t%7)/2.5,0,1); c.strokeStyle='#d81b60'; c.lineWidth=3; c.beginPath(); path.filter(q=>q[2]<=len*show).forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
      label(c,'🏠',100,150,ink,18); label(c,'🏫',100+w,150,ink,18); label(c,tx('c.map'),820,80,THEME.muted,12);
      ruler(100,400,0,7,pc,false); const st=done?1:clamp(((t%7)-2.5)/2,0,1); c.strokeStyle='#d81b60'; c.lineWidth=4; c.beginPath(); c.moveTo(100,392); c.lineTo(100+Lpx*st,392); c.stroke();
      label(c,tx('c.thread')+' '+fmt(u.cm*st,2)+' cm',100+Lpx*st,370,'#d81b60',14);
      readout(c,[tx('c.thread')+' = '+fmt(u.cm,2)+' cm','1 cm = 2 km → '+fmt(u.km,2)+' km'],W-300,330);
    }
    return; }
  const r=this.full(p,ex), done=t>=999, ink=THEME.ink, e=done?1:ease(clamp((t%7)/2,0,1)), cur=r.shown+(1-e)*(r.ver?8:1.5), s=split(cur,r.ver);
  sky(c,W,H);
  // ---- the instrument on the object (schematic) ----
  if(r.ver){
    const Sx=clamp(420/Math.max(r.L,1),3,40), x0=70, gap=cur*Sx, xj=x0+gap;
    c.fillStyle='#b0bec5'; rr(c,40,160,590,26,4); c.fill(); c.fillStyle='#455a64';
    const st=Sx>=6?1:5; for(let mm=0;x0+mm*Sx<620;mm+=st) c.fillRect(x0+mm*Sx,160,1.5,mm%10===0?14:mm%5===0?10:6);
    c.fillStyle='#78909c'; c.fillRect(x0-14,160,14,120); c.fillRect(x0-14,120,14,40);
    c.fillStyle='#90a4ae'; rr(c,xj,150,90,46,6); c.fill(); c.fillStyle='#78909c'; c.fillRect(xj,186,14,94); c.fillRect(xj,120,14,40);
    const w=r.L*Sx;
    if(r.id==='coin'){ c.fillStyle='#d4a017'; c.beginPath(); c.ellipse(x0+w/2,236,w/2,40,0,0,7); c.fill(); c.strokeStyle='#8d6e00'; c.lineWidth=2; c.stroke(); }
    else { c.strokeStyle='#e91e63'; c.lineWidth=10; c.beginPath(); c.ellipse(x0+w/2,140,w/2+6,26,0,0,7); c.stroke(); }
    label(c,tx('c.ms'),560,140,ink,13);
  } else {
    const Sg=clamp(100/r.L,10,200), gap=clamp(cur*Sg,3,210), xa=150, xs=xa+gap;
    c.strokeStyle='#455a64'; c.lineWidth=14; c.beginPath(); c.moveTo(118,238); c.lineTo(118,296); c.lineTo(430,296); c.lineTo(430,240); c.stroke();
    c.fillStyle='#90a4ae'; c.fillRect(100,196,xa-100,44); c.fillStyle='#b0bec5'; c.fillRect(xs,204,380-xs,28);
    c.fillStyle='#cfd8dc'; c.fillRect(380,196,100,44); c.fillStyle=THEME.ink; c.fillRect(380,217,100,2);
    c.fillStyle='#607d8b'; rr(c,480,186,80,64,8); c.fill(); c.strokeStyle='#eceff1'; c.lineWidth=1.5;
    for(let k=-3;k<=3;k++){ const y=218+k*9-((cur*100)%1)*9; c.beginPath(); c.moveTo(480,y); c.lineTo(492,y); c.stroke(); }
    const w=r.L*Sg;
    if(r.id==='wire'){ c.fillStyle='#e67e22'; c.beginPath(); c.arc(xa+Math.min(w,gap)/2,218,Math.max(2,Math.min(w,gap)/2),0,7); c.fill(); }
    else { c.fillStyle='#f5f5f5'; rr(c,xa,218-Math.min(46,w*2)/2,Math.max(2,Math.min(w,gap)),Math.min(46,w*2),6); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=1; c.stroke(); }
    label(c,tx('c.cs'),520,172,ink,13);
  }
  // ---- zoomed scales ----
  c.fillStyle=THEME.panel; rr(c,20,310,610,215,12); c.fill();
  c.save(); c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.zoom'),32,318,560); c.restore();
  c.save(); c.font='600 11px '+CF; c.textAlign='center'; c.textBaseline='bottom';
  if(r.ver){
    const Z=26, X=mm=>120+(mm-s.m)*Z, y=400;
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(30,y); c.lineTo(620,y); c.stroke();
    for(let mm=Math.max(0,s.m-3);X(mm)<=616;mm++){ const hi=mm===s.m+s.n; c.strokeStyle=hi?THEME.gold:ink; c.lineWidth=hi?3:1.5; c.beginPath(); c.moveTo(X(mm),y); c.lineTo(X(mm),y-(mm%5===0?26:16)); c.stroke(); c.fillStyle=ink; c.fillText(String(mm),X(mm),y-28); }
    const v0=X(cur); c.fillStyle='rgba(144,164,174,0.35)'; c.fillRect(v0-8,y+2,9*Z*0.9+16,48);
    for(let i=0;i<=10;i++){ const x=X(cur+i*0.9), hi=i===s.n; c.strokeStyle=hi?THEME.gold:THEME.vel; c.lineWidth=hi?3:1.5; c.beginPath(); c.moveTo(x,y+2); c.lineTo(x,y+(i%5===0?26:18)); c.stroke(); if(i%5===0){ c.fillStyle=THEME.vel; c.textBaseline='top'; c.fillText(String(i),x,y+28); c.textBaseline='bottom'; } }
    c.restore();
    label(c,tx('c.ms')+' '+fd(s.m,0)+' mm',150,346,ink,13); label(c,tx('c.vs')+' n = '+s.n,clamp(v0+120,90,560),y+64,THEME.vel,13);
  } else {
    const Z=120, X=mm=>200+(mm-s.m)*Z, y=420, xT=X(cur);
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(36,y); c.lineTo(xT,y); c.stroke();
    for(let k=-2;X(s.m+k*0.5)<xT-2&&k<6;k++){ const mm=s.m+k*0.5; if(mm<0) continue; const whole=Math.abs(mm-Math.round(mm))<1e-6, x=X(mm);
      c.strokeStyle=ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.lineTo(x,whole?y-22:y+22); c.stroke(); if(whole){ c.fillStyle=ink; c.fillText(fd(mm,0),x,y-24); } }
    c.fillStyle='#607d8b'; rr(c,xT,342,180,160,10); c.fill();
    const cv=(cur-s.m)/0.01; c.strokeStyle='#eceff1'; c.fillStyle='#eceff1'; c.textAlign='left'; c.textBaseline='middle';
    for(let k=Math.ceil(cv-5);k<=Math.floor(cv+5);k++){ const yy=y-(k-cv)*14, kk=((k%50)+50)%50, hi=k===s.n; c.lineWidth=hi?3:1.5; c.strokeStyle=hi?THEME.gold:'#eceff1';
      c.beginPath(); c.moveTo(xT,yy); c.lineTo(xT+(kk%5===0?26:16),yy); c.stroke(); if(kk%5===0){ c.fillStyle='#eceff1'; c.fillText(String(kk),xT+30,yy); } }
    c.restore();
    label(c,tx('c.ms')+' '+fd(s.m,1)+' mm',150,346,ink,13); label(c,tx('c.cs')+' n = '+s.n,clamp(xT+90,90,560),512,THEME.gold,13);
  }
  // ---- accuracy and precision: five readings on a target ----
  c.fillStyle=THEME.panel; rr(c,645,12,300,262,12); c.fill(); label(c,tx('c.target'),795,28,ink,13);
  const cx=795, cy=150; [[100,'#ef9a9a'],[72,'#fff59d'],[44,'#a5d6a7'],[16,'#ffffff']].forEach(([R,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); });
  c.fillStyle='#212121'; c.beginPath(); c.arc(cx,cy,3,0,7); c.fill();
  const shots=done?5:clamp(Math.floor(((t%7)-1.8)/0.8),0,5), off=r.z*16;
  for(let i=0;i<shots;i++){ c.fillStyle='#1565c0'; c.beginPath(); c.arc(cx+off+PAT[i]*r.sp*5,cy+PATY[i]*r.sp*5,6,0,7); c.fill(); }
  label(c,tx(r.z?'c.nacc':'c.acc')+' · '+tx(r.sp>1?'c.nprec':'c.prec'),795,262,ink,13);
  // ---- the five readings ----
  c.fillStyle=THEME.panel; rr(c,645,284,300,241,12); c.fill();
  c.save(); c.font='700 14px '+CF; c.fillStyle=ink; c.textAlign='left'; c.textBaseline='top';
  c.fillText(tx('c.read'),660,296,270); c.font='600 14px '+CF;
  r.reads.forEach((v,i)=>{ c.fillStyle=i<shots?ink:THEME.muted; c.fillText((i+1)+'.  '+fd(v,r.d)+' mm',660+(i%2)*140,322+Math.floor(i/2)*22,130); });
  c.fillStyle=THEME.good; c.fillText(tx('c.mean')+' = '+fd(r.mean,r.d+1)+' ± '+fd(r.dA,r.d+1)+' mm',660,394,270);
  c.fillStyle=ink; c.fillText(tx('c.rel')+' = '+fmt(r.rel,2)+' %',660,420,270);
  c.fillText(tx('c.sf')+': '+fd(r.cor,r.d)+' mm → '+r.sf,660,446,270);
  c.fillStyle=THEME.muted; c.fillText('LC = '+fd(r.LC,r.d)+' mm',660,472,270); c.restore();
  readout(c,[tx('c.reading')+' = '+fd(s.m,r.ver?0:1)+' + '+s.n+' × '+fd(r.LC,r.d)+' = '+fd(cur,r.d)+' mm',tx('c.cor')+' = '+fd(cur,r.d)+' − ('+sgn(r.ze,r.d)+') = '+fd(cur-r.ze,r.d)+' mm'],14,12);
},
problems(p,r0,ex){
  if(ex.id==='ruler'||ex.id==='thread'){ const u=this.rul(p);
    const cur=ex.id==='ruler'?{from:true,q:tx('q1r',{a:fmt(u.z),b:fmt(u.end/10,2)}),steps:[tx('c.len')+' = '+fmt(u.end/10,2)+' − '+fmt(u.z)+' = '+fmt(u.cm,2)+' cm',`${fmt(u.cm,2)} cm × 10 = ${fmt(u.L,1)} mm`,`${fmt(u.cm,2)} cm ÷ 100 = ${fmt(u.m,4)} m`],ans:`${fmt(u.cm,2)} cm = ${fmt(u.L,1)} mm = ${fmt(u.m,4)} m`}
      :{from:true,q:tx('q1t',{cm:fmt(u.cm,2)}),steps:[tx('s1t'),`${fmt(u.cm,2)} × 2 km`],ans:fmt(u.km,2)+' km'};
    const k2=pick([1.5,2.5,3.2,0.75]), c2=pick([350,125,48,2600]);
    const q2={q:tx('q2r',{k:k2,c:c2}),steps:['1 km = 1000 m · 1 m = 100 cm',`${k2} × 1000 = ${fmt(k2*1000)} m · ${c2} ÷ 100 = ${fmt(c2/100,2)} m`],ans:`${fmt(k2*1000)} m · ${fmt(c2/100,2)} m`};
    const h3=pick([15,16,18]), n3=pick([6,7,8]), h3b=pick([20,21,22]);
    const q3={q:tx('q3r',{h:h3,n:n3,hb:h3b}),steps:[`${n3} × ${h3} cm = ${n3*h3} cm`,`${n3*h3} ÷ ${h3b} = ${fmt(n3*h3/h3b,1)}`],ans:tx('a3r',{L:n3*h3,n:fmt(n3*h3/h3b,1)})};
    const c4=pick([4.5,6.2,7.5,9.8]), s4=pick([2,4,5]);
    const q4={q:tx('q4r',{c:c4,s:s4}),steps:[tx('s1t'),`${c4} × ${s4} km`],ans:fmt(c4*s4,1)+' km'};
    return [cur,q2,q3,q4]; }
  const r=this.full(p,ex);
  const cur={from:true,q:tx('q1',{inst:tx(r.ver?'inst.v':'inst.s'),lc:fd(r.LC,r.d),msr:fd(r.msr,r.ver?0:1),n:r.n,ze:sgn(r.ze,r.d)}),
    steps:[`${fd(r.msr,r.ver?0:1)} + ${r.n} × ${fd(r.LC,r.d)} = ${fd(r.shown,r.d)} mm`,`${fd(r.shown,r.d)} − (${sgn(r.ze,r.d)}) = ${fd(r.cor,r.d)} mm`,tx('s3a')],ans:tx('a1',{cor:fd(r.cor,r.d),sf:r.sf})};
  const m2=pick([12,18,23,31,45]), n2=pick([2,4,6,7,9]), z2=pick([0,0.2,-0.1,-0.3]), rd2=m2+0.1*n2;
  const q2={q:tx('q2',{msr:m2,n:n2,ze:sgn(z2,1)}),steps:[`${m2} + ${n2} × 0.1 = ${fd(rd2,1)} mm`,`${fd(rd2,1)} − (${sgn(z2,1)}) = ${fd(rd2-z2,1)} mm`],ans:`${fd(rd2-z2,1)} mm`};
  const [x3,n3,d3]=pick([['0.00520',3,'5 2 0'],['2.300',4,'2 3 0 0'],['4500.0',5,'4 5 0 0 0'],['0.0809',3,'8 0 9'],['6.020 × 10²³',4,'6 0 2 0'],['100.40',5,'1 0 0 4 0']]);
  const q3={q:tx('q3',{x:x3}),steps:[tx('s3a'),`${x3} → ${d3}`],ans:String(n3)};
  const [e4,raw4,a4,k4]=pick([['4.237 × 2.51','10.63487','10.6','mul'],['12.6 × 3.1','39.06','39','mul'],['2.6 × 3.42','8.892','8.9','mul'],['0.0525 × 4.00','0.21','0.210','mul'],['12.11 + 18.0 + 1.012','31.122','31.1','add'],['436.32 − 227.2','209.12','209.1','add']]);
  const q4={q:tx('q4',{e:e4}),steps:[tx('s4a.'+k4),`${e4} = ${raw4} → ${a4}`],ans:a4};
  const [a5,da5,b5,db5]=pick([[5,0.1,2,0.1],[4,0.2,3,0.1],[10,0.2,5,0.1],[8,0.1,2.5,0.1]]), A5=a5*b5, rr5=da5/a5+db5/b5;
  const q5={q:tx('q5',{a:fd(a5,1),da:fd(da5,1),b:fd(b5,1),db:fd(db5,1)}),steps:[tx('s5a',{a:fd(a5,1),da:fd(da5,1),b:fd(b5,1),db:fd(db5,1),r:fmt(rr5,3)}),`ΔA = ${fmt(A5)} × ${fmt(rr5,3)} = ${fmt(A5*rr5,2)} cm²`],ans:`A = (${fmt(A5)} ± ${fmt(A5*rr5,2)}) cm²`};
  const [b6,th6]=pick([[4000,0.6],[3000,0.45],[5000,0.75],[2000,0.3]]), t6=th6*RAD;
  const q6={q:tx('q6',{b:b6,th:th6}),steps:[`θ = ${th6}° × π ÷ 180 = ${fmt(t6,5)} ${tx('u.rad')}`,`D = b ÷ θ = ${b6} ÷ ${fmt(t6,5)}`],ans:`D ≈ ${fmt(b6/t6)} km`};
  const b7=pick([2.6,1.8,3.2]), o7=pick([[0.03,-0.04,-0.18,0.11,0.2],[0.05,-0.05,0.1,-0.1,0],[0.02,0.04,-0.06,0.08,-0.08]]), rd7=o7.map(o=>b7+o), m7=rd7.reduce((a,b)=>a+b,0)/5, dm7=rd7.reduce((a,b)=>a+Math.abs(b-m7),0)/5;
  const q7={q:tx('q7',{list:rd7.map(v=>fd(v,2)).join(', ')}),steps:[`T̄ = (${rd7.map(v=>fd(v,2)).join(' + ')}) ÷ 5 = ${fd(m7,3)} s`,`|ΔT| = ${rd7.map(v=>fd(Math.abs(v-m7),3)).join(', ')} → ${fd(dm7,3)} s`,`${fd(dm7,3)} ÷ ${fd(m7,3)} × 100`],ans:`T = ${fd(m7,2)} ± ${fd(dm7,2)} s · ${fmt(dm7/m7*100,1)} %`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
pickEx(x){ const O=(this.KW||{}).obj||{}, q=x.q; const id=IDS.find(k=>(O[k]||[]).some(w=>q.includes(w))); return id?this.examples.find(e=>e.id===id):null; },   // bare object words choose the example only once the topic is chosen
parse(q,nums,setP,x){
  if(x.ex&&x.ex.id==='ruler'){ const MK=/(\d+(?:\.\d+)?)\s*(?:cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ)?\s*(?:mark|marca|के निशान|निशान|గుర్తు|குறி|ಗುರುತು)/.exec(q);
    if(MK){ setP('z',Math.round(+MK[1]),tx('und.start',{z:fmt(Math.round(+MK[1]))})); nums.filter(n=>n.v===+MK[1]).forEach(n=>n.kind='used'); q=q.replace(MK[0],' '); } }
  const m=MMRE.exec(q); if(m){ const v=+m[1]*(/^(cm|सेमी|సెం|செ|ಸೆಂ)/.test(m[2])?10:1); setP('L',v); nums.filter(n=>!n.kind&&n.v===+m[1]).forEach(n=>n.kind='used'); }
  else { const ls=x.byKind('length'); if(ls[0]) setP('L',ls[0].v*ls[0].f*1000); }
  const zw=(x.KW.zero||[]).find(w=>q.includes(w));
  if(zw){ const zm=/([+−-]?)\s*(\d+(?:\.\d+)?)/.exec(q.slice(q.indexOf(zw)+zw.length)); if(zm){ let v=+zm[2]*(zm[1]==='−'||zm[1]==='-'?-1:1); const ver=!!VER[(x.ex&&x.ex.id)||'coin'];
    if(Math.abs(v)<1&&v!==0) v=v/(ver?0.1:0.01); setP('z',Math.round(v)); nums.filter(n=>!n.kind&&Math.abs(n.v)===+zm[2]).forEach(n=>n.kind='used'); } }
},
tests:[
  ["en","vernier caliper: diameter of a coin 24.3 mm","coin",{"L":24.3}],
  ["en","screw gauge reading of a copper wire 0.52 mm, zero error +2 divisions","wire",{"L":0.52,"z":2}],
  ["en","least count and inside diameter of a bangle 5.76 cm with a vernier","bangle",{"L":57.6}],
  ["en","thickness of a medicine tablet 4.27 mm with a screw gauge","tablet",{"L":4.27}],
  ["en","eraser 4.6 cm long measured on a broken ruler starting at the 2 cm mark","ruler",{"L":46,"z":2}],
  ["en","measure a curved road on a map with a thread: 4.2 cm","thread",{"L":42}],
  ["es","goma de borrar de 4.6 cm medida con una regla rota","ruler",{"L":46}],
  ["es","medir un camino curvo en un mapa con un hilo: 4.2 cm","thread",{"L":42}],
  ["hi","टूटे पैमाने से 4.6 सेमी लंबी रबड़ नापना","ruler",{"L":46}],
  ["hi","नक्शे पर घुमावदार सड़क को धागे से नापना: 4.2 सेमी","thread",{"L":42}],
  ["te","విరిగిన స్కేలుతో 4.6 సెం.మీ పొడవు రబ్బరు కొలవడం","ruler",{"L":46}],
  ["te","పటంలో వంకర రోడ్డును దారంతో కొలవడం: 4.2 సెం.మీ","thread",{"L":42}],
  ["ta","உடைந்த அளவுகோலால் 4.6 செ.மீ நீள அழிப்பானை அளத்தல்","ruler",{"L":46}],
  ["ta","வரைபடத்தில் வளைந்த சாலையை நூலால் அளத்தல்: 4.2 செ.மீ","thread",{"L":42}],
  ["kn","ಮುರಿದ ಅಳತೆಪಟ್ಟಿಯಿಂದ 4.6 ಸೆಂ.ಮೀ ಉದ್ದದ ರಬ್ಬರ್ ಅಳೆಯುವುದು","ruler",{"L":46}],
  ["kn","ನಕ್ಷೆಯಲ್ಲಿ ಬಾಗಿದ ರಸ್ತೆಯನ್ನು ದಾರದಿಂದ ಅಳೆಯುವುದು: 4.2 ಸೆಂ.ಮೀ","thread",{"L":42}],
  ["es","calibre vernier: diámetro de una moneda de 24.3 mm","coin",{"L":24.3}],
  ["hi","पेंचमापी से तांबे के तार का व्यास 0.52 mm","wire",{"L":0.52}],
  ["te","వెర్నియర్ కాలిపర్‌తో కడియం లోపలి వ్యాసం 57.6 mm","bangle",{"L":57.6}],
  ["ta","திருகு அளவி: மாத்திரையின் தடிமன் 4.27 mm","tablet",{"L":4.27}],
  ["kn","ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್: ನಾಣ್ಯದ ವ್ಯಾಸ 24.3 mm","coin",{"L":24.3}]
],
i18n:{
 en:{
  "name":"Measurement: Instruments, Errors & Significant Figures",
  "ex.ruler":"📏 Ruler: standard units and reading it right","ex.thread":"🧵 Thread along a curved road on a map","v.start":"starts at the mark","v.end":"ends at the mark","v.len":"length = end − start","v.eye":"error from a slanted eye","v.eyeok":"none: eye straight above","v.thr":"thread length","v.scale":"map scale","v.road":"real road length","r1":"The eraser starts at the {z} cm mark and ends at {e} cm, so its length is {e} − {z} = {cm} cm = {mm} mm = {m} m.","r2":"Handspans, feet and cubits differ from person to person, so the same desk measures a different number of handspans. A standard unit, the metre (m), gives the same answer for everyone; it is the SI unit of length.","r3":"Read with your eye straight above the end of the object. If the ruler's zero end is broken or worn, start from a clear full mark, here {z} cm, and subtract it.","r3p":"The eye is leaning to one side, so the reading is off by about {par} mm (parallax). Read with your eye straight above the mark, and if the zero end is broken, start from a full mark such as {z} cm and subtract it.","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. To change to a smaller unit multiply; to a bigger unit divide.","r5":"SI units are used by scientists everywhere: metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount), candela (light). Prefixes: kilo = 1000, centi = 1/100, milli = 1/1000.","h1":"Lay a thread along the curved road, mark the ends, then straighten it on a ruler: {cm} cm. With the map scale 1 cm = 2 km, the road is {cm} × 2 = {km} km long.","h2":"A ruler can only measure straight lines. For curved lines (a road on a map, the edge of a bangle, a leaf's outline) use a thread or a measuring tape, then read it on a ruler.","q1r":"On the board: an eraser lies on a broken ruler from the {a} cm mark to the {b} cm mark. How long is it in cm, mm and m?","q1t":"On the board: a thread laid along a curved road on a map measures {cm} cm. The scale is 1 cm = 2 km. How long is the real road?","s1t":"real length = map length × scale","q2r":"Convert {k} km to metres and {c} cm to metres.","q3r":"A desk is {n} of Ravi's handspans long; his handspan is {h} cm. How long is the desk? How many handspans would Asha count, if her handspan is {hb} cm?","a3r":"{L} cm; Asha counts about {n}: handspans are not standard","q4r":"A river on a map measures {c} cm with a thread. The scale is 1 cm = {s} km. How long is the river?","und.start":"the object starts at the {z} cm mark","c.start":"starts","c.end":"ends","c.slant":"eye slanted: wrong reading","c.above":"eye straight above","c.broken":"broken end: start from a full mark","c.hand":"handspans differ","c.len":"length","c.map":"map","c.thread":"thread",
  "fsub":"least count: vernier = 1 MSD − 1 VSD, screw gauge = pitch ÷ divisions · mean ± mean absolute error · relative error = Δ ÷ mean",
  "idea":"Every measurement has an uncertainty set by the instrument's least count: a vernier caliper reads to 0.1 mm, a screw gauge to 0.01 mm. Repeating a reading shows the random error (precision); a zero error is a systematic error that spoils accuracy. Significant figures say how certain a number is.",
  "p.L":"true size of the object","p.z":"zero error (divisions)","p.sp":"spread of repeated readings (divisions)",
  "ex.coin":"🪙 Diameter of a coin (vernier caliper)","ex.wire":"🔌 Thickness of a copper wire (screw gauge)","ex.bangle":"💍 Inside diameter of a bangle (vernier)","ex.tablet":"💊 Thickness of a tablet (screw gauge)",
  "v.lc":"least count","v.msr":"main scale reading","v.psr":"pitch scale reading","v.read":"instrument reading","v.ze":"zero error","v.cor":"corrected reading","v.mean":"mean of 5 readings","v.rel":"relative error","v.sf":"significant figures",
  "t1.v":"Vernier caliper: least count = 1 MSD − 1 VSD = 1 mm − 0.9 mm = 0.1 mm. Reading = {msr} mm + {n} × 0.1 mm = {obs} mm.",
  "t1.s":"Screw gauge: least count = pitch ÷ divisions = 0.5 mm ÷ 50 = 0.01 mm. Reading = {msr} mm + {n} × 0.01 mm = {obs} mm.",
  "t2z":"No zero error: with the jaws closed the two zeros line up, so the reading {obs} mm needs no correction.",
  "t2":"Zero error {ze} mm: with the jaws closed it already reads {ze} mm. Corrected reading = {obs} − ({ze}) = {cor} mm. This is a systematic error: repeating the reading does not remove it.",
  "t3":"Five readings: {list} mm. Mean = {mean} mm, mean absolute error = ±{d} mm, relative error = {pc} %. Precision is how close the readings are to each other; accuracy is how close the mean is to the true value, {true} mm.",
  "t4":"{cor} mm has {sf} significant figures. The last digit is the uncertain one, fixed by the least count. Leading zeros (0.52) are not significant; zeros at the end after a decimal point (2.50) are.",
  "t5.coin":"Ask: why measure the coin across several diameters and take the mean? (It may not be perfectly round, and averaging reduces random error.)",
  "t5.wire":"Wire is sold by thickness: a screw gauge tells 0.50 mm wire from 0.52 mm wire, which a ruler with a 1 mm least count never could.",
  "t5.bangle":"The upper (inside) jaws of the vernier measure an inside diameter; this is how bangle sizes are checked in a shop.",
  "t5.tablet":"Medicine factories check tablet thickness to 0.01 mm so that every tablet fits its strip and carries the right dose.",
  "t6":"Other measurements: very large distances use parallax, D = b ÷ θ (b = baseline, θ in radians); time is kept by atomic clocks (1 s = 9 192 631 770 vibrations of a caesium atom) and measured with a stopwatch (0.01 s); mass with a common or electronic balance (0.01 g).",
  "t7":"Errors combine: in a sum or difference the absolute errors add; in a product or quotient the relative errors add; a power multiplies the relative error, so the area πd²/4 has 2 × {pc} % = {pc2} % error.",
  "inst.v":"vernier caliper","inst.s":"screw gauge",
  "q1":"On the board: a {inst} (least count {lc} mm) shows {msr} mm on the main scale with division {n} on the line; its zero error is {ze} mm. Find the corrected reading and its number of significant figures.",
  "a1":"{cor} mm, {sf} significant figures",
  "q2":"A vernier caliper (least count 0.1 mm) reads {msr} mm on the main scale and vernier division {n} lines up. Its zero error is {ze} mm. What is the corrected length?",
  "q3":"How many significant figures are there in {x}?",
  "s3a":"Count from the first non-zero digit; zeros between digits count; zeros at the end after a decimal point count",
  "q4":"Work out {e} and round the answer correctly.",
  "s4a.mul":"In × or ÷, keep as many significant figures as the least precise number",
  "s4a.add":"In + or −, keep as many decimal places as the least precise number",
  "q5":"A rectangle measures ({a} ± {da}) cm by ({b} ± {db}) cm. Find its area with its error.",
  "s5a":"Relative errors add: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"Two observatories {b} km apart see the Moon at a parallax angle of {th}°. Estimate the distance to the Moon.",
  "q7":"A student times one swing of a pendulum five times: {list} s. Find the mean, the mean absolute error and the relative error.",
  "u.rad":"rad",
  "c.zoom":"zoomed scales","c.ms":"main scale","c.vs":"vernier","c.cs":"circular scale","c.target":"accuracy and precision","c.acc":"accurate","c.nacc":"not accurate","c.prec":"precise","c.nprec":"not precise",
  "c.read":"5 readings","c.mean":"mean","c.rel":"relative error","c.sf":"significant figures","c.reading":"reading","c.cor":"corrected",
  "sw.rul1z":"An eraser lies on a ruler whose zero end is broken. It starts at the {z} cm mark and ends at the {e} cm mark (cm, centimetres).",
  "sw.rul1":"An eraser lies on a ruler. It starts at the 0 mark and ends at the {e} cm mark (cm, centimetres).",
  "sw.rul2":"<b>Length</b> = where it ends − where it starts. The tiny marks are mm (millimetres): 10 mm make 1 cm, and 100 cm make 1 m.",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, which is {mm} mm.",
  "sw.rulPar":"Your eye is leaning to one side, so you would read about {par} mm too much. This is called <b>parallax</b>: always look straight down at the mark.",
  "sw.rulStraight":"Your eye is straight above the mark, so there is no extra error from looking at a slant.",
  "sw.tryRul":"Try it: change the start mark with the second slider. The blue start label moves, but the length stays {cm} cm.",
  "sw.thr1":"A road on a map is curvy. A thread is laid along it, then pulled straight on a ruler: it is {cm} cm long.",
  "sw.thr2":"A ruler only measures straight lines, so the <b>thread</b> bends along the curves for us. The <b>map scale</b> \"1 cm = 2 km\" means every 1 cm on the map is 2 km of real road.",
  "sw.thr3":"{cm} × 2 = <b>{km} km</b> of real road.",
  "sw.tryThr":"Try it: move the first slider and watch the pink thread and the real road length change.",
  "sw.insV":"vernier caliper (a sliding ruler with a tiny extra scale)",
  "sw.insS":"screw gauge (a screw that closes on the object)",
  "sw.w.coin":"the width of a coin",
  "sw.w.wire":"the thickness of a copper wire",
  "sw.w.bangle":"the inside width of a bangle",
  "sw.w.tablet":"the thickness of a tablet",
  "sw.inst1":"A {ins} measures {what}. Its <b>least count</b>, the smallest step it can show, is {lc} mm (millimetres).",
  "sw.read":"Read the big scale first: {msr} mm. Then find the small-scale line that matches: number {n}. Add them: {msr} + {n} × {lc} = <b>{shown} mm</b>.",
  "sw.zero":"When closed, it already shows {ze} mm instead of 0. This <b>zero error</b> must be taken away: {shown} − ({ze}) = <b>{cor} mm</b>.",
  "sw.noZero":"When closed it shows exactly 0, so there is no zero error: the answer is <b>{cor} mm</b>.",
  "sw.spread":"Measuring 5 times gives slightly different numbers. Their average (before any zero-error fix) is {mean} mm, give or take {dA} mm.",
  "sw.steady":"Measuring 5 times gives the same number every time, so the readings are very steady.",
  "sw.tryInst":"Try it: move the zero error slider and watch the corrected reading at the bottom of the right panel change."
 },
 es:{
  "name":"Medición: instrumentos, errores y cifras significativas",
  "ex.ruler":"📏 Regla: unidades estándar y lectura correcta","ex.thread":"🧵 Hilo sobre un camino curvo en un mapa","v.start":"empieza en la marca","v.end":"termina en la marca","v.len":"largo = final − inicio","v.eye":"error por mirar de lado","v.eyeok":"ninguno: ojo justo encima","v.thr":"largo del hilo","v.scale":"escala del mapa","v.road":"largo real del camino","r1":"La goma empieza en la marca de {z} cm y termina en {e} cm, así que mide {e} − {z} = {cm} cm = {mm} mm = {m} m.","r2":"Los palmos, pies y codos cambian de una persona a otra, así que el mismo pupitre mide un número distinto de palmos. Una unidad estándar, el metro (m), da el mismo resultado para todos; es la unidad SI de longitud.","r3":"Lee con el ojo justo encima del extremo del objeto. Si el cero de la regla está roto o gastado, empieza en una marca entera clara, aquí {z} cm, y réstala.","r3p":"El ojo está inclinado, así que la lectura se desvía unos {par} mm (paralaje). Lee con el ojo justo encima de la marca y, si el cero está roto, empieza en una marca entera como {z} cm y réstala.","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. Para pasar a una unidad menor se multiplica; a una mayor se divide.","r5":"Las unidades SI se usan en todo el mundo: metro (longitud), kilogramo (masa), segundo (tiempo), amperio (corriente), kelvin (temperatura), mol (cantidad), candela (luz). Prefijos: kilo = 1000, centi = 1/100, mili = 1/1000.","h1":"Coloca un hilo sobre el camino curvo, marca los extremos y estíralo sobre una regla: {cm} cm. Con la escala 1 cm = 2 km, el camino mide {cm} × 2 = {km} km.","h2":"Una regla solo mide líneas rectas. Para líneas curvas (un camino en un mapa, el borde de una pulsera, el contorno de una hoja) usa un hilo o una cinta métrica y luego léelo en una regla.","q1r":"En la pizarra: una goma está sobre una regla rota desde la marca de {a} cm hasta la de {b} cm. ¿Cuánto mide en cm, mm y m?","q1t":"En la pizarra: un hilo colocado sobre un camino curvo de un mapa mide {cm} cm. La escala es 1 cm = 2 km. ¿Cuánto mide el camino real?","s1t":"largo real = largo en el mapa × escala","q2r":"Convierte {k} km a metros y {c} cm a metros.","q3r":"Un pupitre mide {n} palmos de Ravi; su palmo es de {h} cm. ¿Cuánto mide el pupitre? ¿Cuántos palmos contaría Asha, si su palmo es de {hb} cm?","a3r":"{L} cm; Asha cuenta unos {n}: los palmos no son estándar","q4r":"Un río en un mapa mide {c} cm con un hilo. La escala es 1 cm = {s} km. ¿Cuánto mide el río?","und.start":"el objeto empieza en la marca de {z} cm","c.start":"inicio","c.end":"final","c.slant":"ojo inclinado: lectura errónea","c.above":"ojo justo encima","c.broken":"extremo roto: empieza en una marca entera","c.hand":"los palmos varían","c.len":"largo","c.map":"mapa","c.thread":"hilo",
  "fsub":"mínima lectura: vernier = 1 DEP − 1 DV, tornillo micrométrico = paso ÷ divisiones · media ± error absoluto medio · error relativo = Δ ÷ media",
  "idea":"Toda medición tiene una incertidumbre fijada por la mínima lectura del instrumento: un calibre vernier mide hasta 0.1 mm y un tornillo micrométrico hasta 0.01 mm. Repetir la lectura revela el error aleatorio (precisión); un error de cero es sistemático y estropea la exactitud. Las cifras significativas dicen cuán seguro es un número.",
  "p.L":"tamaño real del objeto","p.z":"error de cero (divisiones)","p.sp":"dispersión de las lecturas (divisiones)",
  "ex.coin":"🪙 Diámetro de una moneda (calibre vernier)","ex.wire":"🔌 Grosor de un alambre de cobre (tornillo micrométrico)","ex.bangle":"💍 Diámetro interior de un brazalete (vernier)","ex.tablet":"💊 Grosor de una pastilla (tornillo micrométrico)",
  "v.lc":"mínima lectura","v.msr":"lectura de la escala principal","v.psr":"lectura de la escala de paso","v.read":"lectura del instrumento","v.ze":"error de cero","v.cor":"lectura corregida","v.mean":"media de 5 lecturas","v.rel":"error relativo","v.sf":"cifras significativas",
  "t1.v":"Calibre vernier: mínima lectura = 1 DEP − 1 DV = 1 mm − 0.9 mm = 0.1 mm. Lectura = {msr} mm + {n} × 0.1 mm = {obs} mm.",
  "t1.s":"Tornillo micrométrico: mínima lectura = paso ÷ divisiones = 0.5 mm ÷ 50 = 0.01 mm. Lectura = {msr} mm + {n} × 0.01 mm = {obs} mm.",
  "t2z":"Sin error de cero: con las mordazas cerradas los dos ceros coinciden, así que la lectura {obs} mm no necesita corrección.",
  "t2":"Error de cero {ze} mm: con las mordazas cerradas ya marca {ze} mm. Lectura corregida = {obs} − ({ze}) = {cor} mm. Es un error sistemático: repetir la lectura no lo elimina.",
  "t3":"Cinco lecturas: {list} mm. Media = {mean} mm, error absoluto medio = ±{d} mm, error relativo = {pc} %. La precisión es cuán cerca están las lecturas entre sí; la exactitud, cuán cerca está la media del valor real, {true} mm.",
  "t4":"{cor} mm tiene {sf} cifras significativas. El último dígito es el incierto, fijado por la mínima lectura. Los ceros a la izquierda (0.52) no son significativos; los ceros finales tras el punto decimal (2.50) sí.",
  "t5.coin":"Pregunta: ¿por qué medir la moneda por varios diámetros y promediar? (Puede no ser perfectamente redonda, y promediar reduce el error aleatorio.)",
  "t5.wire":"El alambre se vende por grosor: un tornillo micrométrico distingue 0.50 mm de 0.52 mm, algo imposible con una regla de mínima lectura 1 mm.",
  "t5.bangle":"Las mordazas superiores (interiores) del vernier miden un diámetro interior; así se comprueba la talla de un brazalete en la tienda.",
  "t5.tablet":"Las fábricas de medicamentos controlan el grosor de las pastillas hasta 0.01 mm para que cada una quepa en su blíster y lleve la dosis correcta.",
  "t6":"Otras mediciones: las distancias muy grandes usan paralaje, D = b ÷ θ (b = base, θ en radianes); el tiempo lo guardan relojes atómicos (1 s = 9 192 631 770 vibraciones de un átomo de cesio) y se mide con cronómetro (0.01 s); la masa con balanza común o electrónica (0.01 g).",
  "t7":"Los errores se combinan: en una suma o resta se suman los errores absolutos; en un producto o cociente se suman los errores relativos; una potencia multiplica el error relativo, así que el área πd²/4 tiene 2 × {pc} % = {pc2} % de error.",
  "inst.v":"calibre vernier","inst.s":"tornillo micrométrico",
  "q1":"En la pizarra: un {inst} (mínima lectura {lc} mm) marca {msr} mm en la escala principal con la división {n} alineada; su error de cero es {ze} mm. Halla la lectura corregida y su número de cifras significativas.",
  "a1":"{cor} mm, {sf} cifras significativas",
  "q2":"Un calibre vernier (mínima lectura 0.1 mm) marca {msr} mm en la escala principal y coincide la división {n} del vernier. Su error de cero es {ze} mm. ¿Cuál es la longitud corregida?",
  "q3":"¿Cuántas cifras significativas tiene {x}?",
  "s3a":"Cuenta desde el primer dígito distinto de cero; los ceros entre dígitos cuentan; los ceros finales tras el punto decimal cuentan",
  "q4":"Calcula {e} y redondea correctamente el resultado.",
  "s4a.mul":"En × o ÷, conserva tantas cifras significativas como el número menos preciso",
  "s4a.add":"En + o −, conserva tantos decimales como el número menos preciso",
  "q5":"Un rectángulo mide ({a} ± {da}) cm por ({b} ± {db}) cm. Halla su área con su error.",
  "s5a":"Los errores relativos se suman: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"Dos observatorios separados {b} km ven la Luna con un ángulo de paralaje de {th}°. Estima la distancia a la Luna.",
  "q7":"Un estudiante mide cinco veces una oscilación de un péndulo: {list} s. Halla la media, el error absoluto medio y el error relativo.",
  "u.rad":"radianes",
  "c.zoom":"escalas ampliadas","c.ms":"escala principal","c.vs":"nonio","c.cs":"escala circular","c.target":"exactitud y precisión","c.acc":"exacto","c.nacc":"no exacto","c.prec":"preciso","c.nprec":"no preciso",
  "c.read":"5 lecturas","c.mean":"media","c.rel":"error relativo","c.sf":"cifras significativas","c.reading":"lectura","c.cor":"corregida",
  "sw.rul1z":"Una goma está sobre una regla cuyo extremo del cero está roto. Empieza en la marca de {z} cm y termina en la de {e} cm (cm, centímetros).",
  "sw.rul1":"Una goma está sobre una regla. Empieza en la marca 0 y termina en la de {e} cm (cm, centímetros).",
  "sw.rul2":"<b>Largo</b> = donde termina − donde empieza. Las marcas pequeñitas son mm (milímetros): 10 mm forman 1 cm, y 100 cm forman 1 m.",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, que son {mm} mm.",
  "sw.rulPar":"Tu ojo está inclinado hacia un lado, así que leerías unos {par} mm de más. Esto se llama <b>paralaje</b>: mira siempre justo desde arriba de la marca.",
  "sw.rulStraight":"Tu ojo está justo encima de la marca, así que no hay error extra por mirar inclinado.",
  "sw.tryRul":"Pruébalo: cambia la marca de inicio con el segundo control. La etiqueta azul de inicio se mueve, pero el largo sigue siendo {cm} cm.",
  "sw.thr1":"Un camino en un mapa tiene curvas. Se coloca un hilo a lo largo de él y luego se estira sobre una regla: mide {cm} cm.",
  "sw.thr2":"Una regla solo mide líneas rectas, así que el <b>hilo</b> se dobla por las curvas por nosotros. La <b>escala del mapa</b> «1 cm = 2 km» significa que cada 1 cm del mapa son 2 km de camino real.",
  "sw.thr3":"{cm} × 2 = <b>{km} km</b> de camino real.",
  "sw.tryThr":"Pruébalo: mueve el primer control y mira cómo cambian el hilo rosa y el largo real del camino.",
  "sw.insV":"calibre vernier (una regla deslizante con una pequeña escala extra)",
  "sw.insS":"tornillo micrométrico (un tornillo que se cierra sobre el objeto)",
  "sw.w.coin":"el ancho de una moneda",
  "sw.w.wire":"el grosor de un alambre de cobre",
  "sw.w.bangle":"el ancho interior de un brazalete",
  "sw.w.tablet":"el grosor de una pastilla",
  "sw.inst1":"Un {ins} mide {what}. Su <b>mínima lectura</b>, el paso más pequeño que puede mostrar, es {lc} mm (milímetros).",
  "sw.read":"Lee primero la escala grande: {msr} mm. Luego busca la línea de la escala pequeña que coincide: la número {n}. Súmalas: {msr} + {n} × {lc} = <b>{shown} mm</b>.",
  "sw.zero":"Cerrado, ya marca {ze} mm en vez de 0. Este <b>error de cero</b> hay que restarlo: {shown} − ({ze}) = <b>{cor} mm</b>.",
  "sw.noZero":"Cerrado marca exactamente 0, así que no hay error de cero: el resultado es <b>{cor} mm</b>.",
  "sw.spread":"Medir 5 veces da números un poco distintos. Su promedio (antes de corregir el error de cero) es {mean} mm, más o menos {dA} mm.",
  "sw.steady":"Medir 5 veces da siempre el mismo número, así que las lecturas son muy estables.",
  "sw.tryInst":"Pruébalo: mueve el control del error de cero y mira cómo cambia la lectura corregida abajo en el panel derecho."
 },
 hi:{
  "name":"मापन: यंत्र, त्रुटियाँ और सार्थक अंक",
  "ex.ruler":"📏 पैमाना: मानक मात्रक और सही पठन","ex.thread":"🧵 नक्शे पर घुमावदार सड़क पर धागा","v.start":"इस निशान से शुरू","v.end":"इस निशान पर खत्म","v.len":"लंबाई = अंत − शुरुआत","v.eye":"तिरछी आँख से त्रुटि","v.eyeok":"कोई नहीं: आँख ठीक ऊपर","v.thr":"धागे की लंबाई","v.scale":"नक्शे का पैमाना","v.road":"सड़क की असली लंबाई","r1":"रबड़ {z} cm के निशान से शुरू होकर {e} cm पर खत्म होती है, इसलिए उसकी लंबाई {e} − {z} = {cm} cm = {mm} mm = {m} m है।","r2":"बित्ता, कदम और हाथ हर व्यक्ति के अलग होते हैं, इसलिए एक ही मेज़ अलग-अलग बित्तों में नपती है। मानक मात्रक मीटर (m) सबको एक जैसा उत्तर देता है; यह लंबाई का SI मात्रक है।","r3":"आँख को वस्तु के सिरे के ठीक ऊपर रखकर पढ़िए। यदि पैमाने का शून्य वाला सिरा टूटा या घिसा हो, तो किसी साफ़ पूरे निशान से, यहाँ {z} cm से, शुरू कीजिए और उसे घटाइए।","r3p":"आँख एक ओर झुकी है, इसलिए पठन लगभग {par} mm गलत है (लंबन)। आँख निशान के ठीक ऊपर रखकर पढ़िए, और शून्य वाला सिरा टूटा हो तो {z} cm जैसे पूरे निशान से शुरू करके उसे घटाइए।","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km। छोटे मात्रक में बदलने के लिए गुणा कीजिए; बड़े मात्रक में बदलने के लिए भाग।","r5":"SI मात्रक पूरी दुनिया में उपयोग होते हैं: मीटर (लंबाई), किलोग्राम (द्रव्यमान), सेकंड (समय), ऐम्पियर (धारा), केल्विन (ताप), मोल (पदार्थ की मात्रा), कैंडेला (प्रकाश)। उपसर्ग: किलो = 1000, सेंटी = 1/100, मिली = 1/1000।","h1":"घुमावदार सड़क पर धागा रखिए, दोनों सिरों पर निशान लगाइए, फिर उसे पैमाने पर सीधा कीजिए: {cm} cm। नक्शे का पैमाना 1 cm = 2 km है, इसलिए सड़क {cm} × 2 = {km} km लंबी है।","h2":"पैमाना केवल सीधी रेखाएँ नाप सकता है। घुमावदार रेखाओं (नक्शे पर सड़क, चूड़ी का किनारा, पत्ती की रूपरेखा) के लिए धागा या नापने का फीता लीजिए, फिर पैमाने पर पढ़िए।","q1r":"बोर्ड पर: एक रबड़ टूटे पैमाने पर {a} cm के निशान से {b} cm के निशान तक रखी है। उसकी लंबाई cm, mm और m में कितनी है?","q1t":"बोर्ड पर: नक्शे पर घुमावदार सड़क के साथ रखा धागा {cm} cm है। पैमाना 1 cm = 2 km है। असली सड़क कितनी लंबी है?","s1t":"असली लंबाई = नक्शे पर लंबाई × पैमाना","q2r":"{k} km को मीटर में और {c} cm को मीटर में बदलिए।","q3r":"एक मेज़ रवि के {n} बित्ते लंबी है; उसका बित्ता {h} cm है। मेज़ कितनी लंबी है? आशा का बित्ता {hb} cm है, तो वह कितने बित्ते गिनेगी?","a3r":"{L} cm; आशा लगभग {n} गिनेगी: बित्ता मानक नहीं है","q4r":"नक्शे पर एक नदी धागे से {c} cm नपती है। पैमाना 1 cm = {s} km है। नदी कितनी लंबी है?","und.start":"वस्तु {z} cm के निशान से शुरू होती है","c.start":"शुरुआत","c.end":"अंत","c.slant":"तिरछी आँख: गलत पठन","c.above":"आँख ठीक ऊपर","c.broken":"टूटा सिरा: पूरे निशान से शुरू","c.hand":"बित्ते अलग होते हैं","c.len":"लंबाई","c.map":"नक्शा","c.thread":"धागा",
  "fsub":"अल्पतमांक: वर्नियर = 1 मुख्य पैमाना भाग − 1 वर्नियर भाग, पेंचमापी = चूड़ी अंतराल ÷ भाग · माध्य ± माध्य निरपेक्ष त्रुटि · सापेक्ष त्रुटि = Δ ÷ माध्य",
  "idea":"हर माप में यंत्र के अल्पतमांक से तय एक अनिश्चितता होती है: वर्नियर कैलिपर 0.1 mm तक और पेंचमापी 0.01 mm तक पढ़ता है। पाठ्यांक दोहराने से यादृच्छिक त्रुटि (परिशुद्धता) दिखती है; शून्यांक त्रुटि एक क्रमबद्ध त्रुटि है जो यथार्थता बिगाड़ती है। सार्थक अंक बताते हैं कि संख्या कितनी निश्चित है।",
  "p.L":"वस्तु का वास्तविक माप","p.z":"शून्यांक त्रुटि (भाग)","p.sp":"दोहराए पाठ्यांकों का फैलाव (भाग)",
  "ex.coin":"🪙 सिक्के का व्यास (वर्नियर कैलिपर)","ex.wire":"🔌 तांबे के तार की मोटाई (पेंचमापी)","ex.bangle":"💍 चूड़ी का भीतरी व्यास (वर्नियर)","ex.tablet":"💊 दवा की गोली की मोटाई (पेंचमापी)",
  "v.lc":"अल्पतमांक","v.msr":"मुख्य पैमाने का पाठ्यांक","v.psr":"रेखीय पैमाने का पाठ्यांक","v.read":"यंत्र का पाठ्यांक","v.ze":"शून्यांक त्रुटि","v.cor":"संशोधित पाठ्यांक","v.mean":"5 पाठ्यांकों का माध्य","v.rel":"सापेक्ष त्रुटि","v.sf":"सार्थक अंक",
  "t1.v":"वर्नियर कैलिपर: अल्पतमांक = 1 मुख्य भाग − 1 वर्नियर भाग = 1 mm − 0.9 mm = 0.1 mm। पाठ्यांक = {msr} mm + {n} × 0.1 mm = {obs} mm।",
  "t1.s":"पेंचमापी: अल्पतमांक = चूड़ी अंतराल ÷ भाग = 0.5 mm ÷ 50 = 0.01 mm। पाठ्यांक = {msr} mm + {n} × 0.01 mm = {obs} mm।",
  "t2z":"कोई शून्यांक त्रुटि नहीं: जबड़े बंद होने पर दोनों शून्य मिल जाते हैं, इसलिए {obs} mm पाठ्यांक में संशोधन नहीं चाहिए।",
  "t2":"शून्यांक त्रुटि {ze} mm: जबड़े बंद होने पर भी यह {ze} mm पढ़ता है। संशोधित पाठ्यांक = {obs} − ({ze}) = {cor} mm। यह क्रमबद्ध त्रुटि है: पाठ्यांक दोहराने से नहीं हटती।",
  "t3":"पाँच पाठ्यांक: {list} mm। माध्य = {mean} mm, माध्य निरपेक्ष त्रुटि = ±{d} mm, सापेक्ष त्रुटि = {pc} %। परिशुद्धता बताती है कि पाठ्यांक आपस में कितने पास हैं; यथार्थता बताती है कि माध्य वास्तविक मान {true} mm के कितना पास है।",
  "t4":"{cor} mm में {sf} सार्थक अंक हैं। अंतिम अंक अनिश्चित होता है, जो अल्पतमांक से तय होता है। आगे के शून्य (0.52) सार्थक नहीं; दशमलव के बाद अंत के शून्य (2.50) सार्थक हैं।",
  "t5.coin":"पूछिए: सिक्के को कई व्यासों पर मापकर माध्य क्यों लेते हैं? (वह पूरी तरह गोल न हो, और माध्य लेने से यादृच्छिक त्रुटि घटती है।)",
  "t5.wire":"तार मोटाई से बिकता है: पेंचमापी 0.50 mm और 0.52 mm के तार में भेद कर लेता है, जो 1 mm अल्पतमांक वाला पैमाना कभी नहीं कर सकता।",
  "t5.bangle":"वर्नियर के ऊपरी (भीतरी) जबड़े भीतरी व्यास मापते हैं; दुकान में चूड़ी का नाप ऐसे ही जाँचा जाता है।",
  "t5.tablet":"दवा कारखाने गोलियों की मोटाई 0.01 mm तक जाँचते हैं ताकि हर गोली अपनी पट्टी में आए और सही खुराक दे।",
  "t6":"अन्य माप: बहुत बड़ी दूरियाँ लंबन विधि से, D = b ÷ θ (b = आधार रेखा, θ रेडियन में); समय परमाणु घड़ियों से रखा जाता है (1 s = सीज़ियम परमाणु के 9 192 631 770 कंपन) और विराम घड़ी (0.01 s) से मापा जाता है; द्रव्यमान साधारण या इलेक्ट्रॉनिक तुला (0.01 g) से।",
  "t7":"त्रुटियाँ जुड़ती हैं: योग या अंतर में निरपेक्ष त्रुटियाँ जुड़ती हैं; गुणन या भाग में सापेक्ष त्रुटियाँ जुड़ती हैं; घात सापेक्ष त्रुटि को गुणा कर देती है, इसलिए क्षेत्रफल πd²/4 में 2 × {pc} % = {pc2} % त्रुटि है।",
  "inst.v":"वर्नियर कैलिपर","inst.s":"पेंचमापी",
  "q1":"बोर्ड पर: एक {inst} (अल्पतमांक {lc} mm) मुख्य पैमाने पर {msr} mm और भाग {n} रेखा पर दिखाता है; शून्यांक त्रुटि {ze} mm है। संशोधित पाठ्यांक और उसके सार्थक अंक ज्ञात कीजिए।",
  "a1":"{cor} mm, {sf} सार्थक अंक",
  "q2":"वर्नियर कैलिपर (अल्पतमांक 0.1 mm) मुख्य पैमाने पर {msr} mm पढ़ता है और वर्नियर का भाग {n} मिलता है। शून्यांक त्रुटि {ze} mm है। संशोधित लंबाई क्या है?",
  "q3":"{x} में कितने सार्थक अंक हैं?",
  "s3a":"पहले अशून्य अंक से गिनें; अंकों के बीच के शून्य गिने जाते हैं; दशमलव के बाद अंत के शून्य गिने जाते हैं",
  "q4":"{e} का मान निकालकर उत्तर को सही ढंग से पूर्णांकित कीजिए।",
  "s4a.mul":"× या ÷ में उतने सार्थक अंक रखें जितने सबसे कम परिशुद्ध संख्या में हैं",
  "s4a.add":"+ या − में उतने दशमलव स्थान रखें जितने सबसे कम परिशुद्ध संख्या में हैं",
  "q5":"एक आयत ({a} ± {da}) cm × ({b} ± {db}) cm है। त्रुटि सहित उसका क्षेत्रफल ज्ञात कीजिए।",
  "s5a":"सापेक्ष त्रुटियाँ जुड़ती हैं: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"{b} km दूर स्थित दो वेधशालाएँ चंद्रमा को {th}° के लंबन कोण पर देखती हैं। चंद्रमा की दूरी का अनुमान लगाइए।",
  "q7":"एक छात्र लोलक के एक दोलन का समय पाँच बार मापता है: {list} s। माध्य, माध्य निरपेक्ष त्रुटि और सापेक्ष त्रुटि ज्ञात कीजिए।",
  "u.rad":"रेडियन",
  "c.zoom":"बड़े किए पैमाने","c.ms":"मुख्य पैमाना","c.vs":"वर्नियर","c.cs":"वृत्तीय पैमाना","c.target":"यथार्थता और परिशुद्धता","c.acc":"यथार्थ","c.nacc":"यथार्थ नहीं","c.prec":"परिशुद्ध","c.nprec":"परिशुद्ध नहीं",
  "c.read":"5 पाठ्यांक","c.mean":"माध्य","c.rel":"सापेक्ष त्रुटि","c.sf":"सार्थक अंक","c.reading":"पाठ्यांक","c.cor":"संशोधित",
  "sw.rul1z":"एक रबड़ ऐसे पैमाने पर रखी है जिसका शून्य वाला सिरा टूटा है। वह {z} cm के निशान से शुरू होकर {e} cm के निशान पर खत्म होती है (cm, सेंटीमीटर)।",
  "sw.rul1":"एक रबड़ पैमाने पर रखी है। वह 0 के निशान से शुरू होकर {e} cm के निशान पर खत्म होती है (cm, सेंटीमीटर)।",
  "sw.rul2":"<b>लंबाई</b> = जहाँ खत्म हो − जहाँ शुरू हो। छोटे निशान mm (मिलीमीटर) हैं: 10 mm = 1 cm, और 100 cm = 1 m।",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, यानी {mm} mm।",
  "sw.rulPar":"आपकी आँख एक ओर झुकी है, इसलिए आप लगभग {par} mm ज़्यादा पढ़ेंगे। इसे <b>लंबन</b> कहते हैं: निशान को हमेशा ठीक ऊपर से देखिए।",
  "sw.rulStraight":"आपकी आँख निशान के ठीक ऊपर है, इसलिए तिरछा देखने से कोई अतिरिक्त त्रुटि नहीं।",
  "sw.tryRul":"करके देखिए: दूसरे स्लाइडर से शुरुआती निशान बदलिए। नीला शुरुआती लेबल खिसकता है, पर लंबाई {cm} cm ही रहती है।",
  "sw.thr1":"नक्शे पर एक सड़क घुमावदार है। उस पर एक धागा रखकर फिर पैमाने पर सीधा खींचा जाता है: वह {cm} cm लंबा है।",
  "sw.thr2":"पैमाना सिर्फ़ सीधी रेखाएँ मापता है, इसलिए <b>धागा</b> हमारे लिए मोड़ों के साथ मुड़ता है। <b>नक्शे का पैमाना</b> \"1 cm = 2 km\" का मतलब है नक्शे का हर 1 cm असली सड़क के 2 km के बराबर है।",
  "sw.thr3":"{cm} × 2 = असली सड़क के <b>{km} km</b>।",
  "sw.tryThr":"करके देखिए: पहला स्लाइडर खिसकाइए और गुलाबी धागे तथा असली सड़क की लंबाई को बदलते देखिए।",
  "sw.insV":"वर्नियर कैलिपर (एक छोटे अतिरिक्त पैमाने वाला सरकने वाला पैमाना)",
  "sw.insS":"पेंचमापी (एक पेंच जो वस्तु पर बंद होता है)",
  "sw.w.coin":"एक सिक्के की चौड़ाई",
  "sw.w.wire":"तांबे के तार की मोटाई",
  "sw.w.bangle":"चूड़ी की भीतरी चौड़ाई",
  "sw.w.tablet":"दवा की गोली की मोटाई",
  "sw.inst1":"एक {ins} से {what} मापी जाती है। इसका <b>अल्पतमांक</b>, यानी सबसे छोटा कदम जो यह दिखा सकता है, {lc} mm (मिलीमीटर) है।",
  "sw.read":"पहले बड़ा पैमाना पढ़िए: {msr} mm। फिर छोटे पैमाने की वह रेखा ढूँढिए जो मेल खाती है: संख्या {n}। इन्हें जोड़िए: {msr} + {n} × {lc} = <b>{shown} mm</b>।",
  "sw.zero":"बंद करने पर यह 0 की जगह पहले से {ze} mm दिखाता है। यह <b>शून्यांक त्रुटि</b> घटानी होगी: {shown} − ({ze}) = <b>{cor} mm</b>।",
  "sw.noZero":"बंद करने पर यह ठीक 0 दिखाता है, इसलिए कोई शून्यांक त्रुटि नहीं: उत्तर <b>{cor} mm</b> है।",
  "sw.spread":"5 बार मापने पर थोड़ी अलग संख्याएँ मिलती हैं। उनका औसत (शून्यांक त्रुटि सुधारने से पहले) {mean} mm है, लगभग {dA} mm कम-ज़्यादा।",
  "sw.steady":"5 बार मापने पर हर बार वही संख्या मिलती है, इसलिए पाठ्यांक बहुत स्थिर हैं।",
  "sw.tryInst":"करके देखिए: शून्यांक त्रुटि वाला स्लाइडर खिसकाइए और दाएँ पैनल के नीचे सुधरे हुए पाठ्यांक को बदलते देखिए।"
 },
 te:{
  "name":"కొలత: పరికరాలు, దోషాలు, సార్థక అంకెలు",
  "ex.ruler":"📏 స్కేలు: ప్రామాణిక ప్రమాణాలు, సరిగ్గా చదవడం","ex.thread":"🧵 పటంలో వంకర రోడ్డు వెంట దారం","v.start":"ఈ గుర్తు వద్ద మొదలు","v.end":"ఈ గుర్తు వద్ద ముగింపు","v.len":"పొడవు = ముగింపు − మొదలు","v.eye":"వంకర కంటి వల్ల దోషం","v.eyeok":"లేదు: కన్ను నేరుగా పైన","v.thr":"దారం పొడవు","v.scale":"పటం స్కేలు","v.road":"రోడ్డు అసలు పొడవు","r1":"రబ్బరు {z} cm గుర్తు వద్ద మొదలై {e} cm వద్ద ముగుస్తుంది, కాబట్టి దాని పొడవు {e} − {z} = {cm} cm = {mm} mm = {m} m.","r2":"జాన, అడుగు, మూర వ్యక్తికి వ్యక్తికి మారుతాయి, కాబట్టి ఒకే బల్ల వేర్వేరు జానల సంఖ్యలో వస్తుంది. ప్రామాణిక ప్రమాణం మీటరు (m) అందరికీ ఒకే సమాధానం ఇస్తుంది; ఇది పొడవుకు SI ప్రమాణం.","r3":"కన్ను వస్తువు చివరకు నేరుగా పైన ఉంచి చదవండి. స్కేలు సున్నా చివర విరిగినా అరిగినా, స్పష్టమైన పూర్తి గుర్తు నుండి, ఇక్కడ {z} cm నుండి, మొదలుపెట్టి దాన్ని తీసివేయండి.","r3p":"కన్ను ఒక పక్కకు వంగి ఉంది, కాబట్టి రీడింగ్ సుమారు {par} mm తప్పుగా ఉంది (దృష్టి భ్రంశం). కన్ను గుర్తుకు నేరుగా పైన ఉంచి చదవండి; సున్నా చివర విరిగితే {z} cm వంటి పూర్తి గుర్తు నుండి మొదలుపెట్టి దాన్ని తీసివేయండి.","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. చిన్న ప్రమాణానికి మార్చడానికి గుణించండి; పెద్ద ప్రమాణానికి భాగించండి.","r5":"SI ప్రమాణాలను ప్రపంచమంతా వాడతారు: మీటరు (పొడవు), కిలోగ్రాము (ద్రవ్యరాశి), సెకను (కాలం), ఆంపియర్ (విద్యుత్), కెల్విన్ (ఉష్ణోగ్రత), మోల్ (పదార్థ పరిమాణం), కాండెలా (కాంతి). పూర్వపదాలు: కిలో = 1000, సెంటీ = 1/100, మిల్లీ = 1/1000.","h1":"వంకర రోడ్డు వెంట దారం ఉంచి, రెండు చివరలను గుర్తించి, దాన్ని స్కేలుపై నిటారుగా చేయండి: {cm} cm. పటం స్కేలు 1 cm = 2 km, కాబట్టి రోడ్డు {cm} × 2 = {km} km పొడవు.","h2":"స్కేలు సరళ రేఖలనే కొలవగలదు. వంకర రేఖలకు (పటంలో రోడ్డు, గాజు అంచు, ఆకు అంచు) దారం లేదా కొలత టేపు వాడి, తర్వాత స్కేలుపై చదవండి.","q1r":"బోర్డుపై: ఒక రబ్బరు విరిగిన స్కేలుపై {a} cm గుర్తు నుండి {b} cm గుర్తు వరకు ఉంది. దాని పొడవు cm, mm, m లలో ఎంత?","q1t":"బోర్డుపై: పటంలో వంకర రోడ్డు వెంట ఉంచిన దారం {cm} cm. స్కేలు 1 cm = 2 km. అసలు రోడ్డు ఎంత పొడవు?","s1t":"అసలు పొడవు = పటంలో పొడవు × స్కేలు","q2r":"{k} km ను మీటర్లలోకి, {c} cm ను మీటర్లలోకి మార్చండి.","q3r":"ఒక బల్ల రవి జానలతో {n} జానలు; అతని జాన {h} cm. బల్ల పొడవు ఎంత? ఆశ జాన {hb} cm అయితే ఆమె ఎన్ని జానలు లెక్కిస్తుంది?","a3r":"{L} cm; ఆశ సుమారు {n} లెక్కిస్తుంది: జాన ప్రామాణికం కాదు","q4r":"పటంలో ఒక నది దారంతో {c} cm వచ్చింది. స్కేలు 1 cm = {s} km. నది ఎంత పొడవు?","und.start":"వస్తువు {z} cm గుర్తు వద్ద మొదలవుతుంది","c.start":"మొదలు","c.end":"ముగింపు","c.slant":"వంకర కన్ను: తప్పు రీడింగ్","c.above":"కన్ను నేరుగా పైన","c.broken":"విరిగిన చివర: పూర్తి గుర్తు నుండి","c.hand":"జానలు వేరువేరు","c.len":"పొడవు","c.map":"పటం","c.thread":"దారం",
  "fsub":"కనీసపు కొలత: వెర్నియర్ = 1 ప్రధాన స్కేలు భాగం − 1 వెర్నియర్ భాగం, స్క్రూ గేజ్ = పిచ్ ÷ భాగాలు · సగటు ± సగటు పరమ దోషం · సాపేక్ష దోషం = Δ ÷ సగటు",
  "idea":"ప్రతి కొలతకు పరికరపు కనీసపు కొలత నిర్ణయించే అనిశ్చితి ఉంటుంది: వెర్నియర్ కాలిపర్ 0.1 mm వరకు, స్క్రూ గేజ్ 0.01 mm వరకు చదువుతాయి. రీడింగ్‌ను మళ్ళీ తీస్తే యాదృచ్ఛిక దోషం (నిర్దుష్టత) తెలుస్తుంది; శూన్య దోషం క్రమ దోషం, అది ఖచ్చితత్వాన్ని పాడుచేస్తుంది. సార్థక అంకెలు సంఖ్య ఎంత నిశ్చితమో చెబుతాయి.",
  "p.L":"వస్తువు నిజ పరిమాణం","p.z":"శూన్య దోషం (భాగాలు)","p.sp":"మళ్ళీ తీసిన రీడింగ్‌ల వ్యాప్తి (భాగాలు)",
  "ex.coin":"🪙 నాణెం వ్యాసం (వెర్నియర్ కాలిపర్)","ex.wire":"🔌 రాగి తీగ మందం (స్క్రూ గేజ్)","ex.bangle":"💍 కడియం లోపలి వ్యాసం (వెర్నియర్)","ex.tablet":"💊 మాత్ర మందం (స్క్రూ గేజ్)",
  "v.lc":"కనీసపు కొలత","v.msr":"ప్రధాన స్కేలు రీడింగ్","v.psr":"పిచ్ స్కేలు రీడింగ్","v.read":"పరికరం రీడింగ్","v.ze":"శూన్య దోషం","v.cor":"సవరించిన రీడింగ్","v.mean":"5 రీడింగ్‌ల సగటు","v.rel":"సాపేక్ష దోషం","v.sf":"సార్థక అంకెలు",
  "t1.v":"వెర్నియర్ కాలిపర్: కనీసపు కొలత = 1 ప్రధాన భాగం − 1 వెర్నియర్ భాగం = 1 mm − 0.9 mm = 0.1 mm. రీడింగ్ = {msr} mm + {n} × 0.1 mm = {obs} mm.",
  "t1.s":"స్క్రూ గేజ్: కనీసపు కొలత = పిచ్ ÷ భాగాలు = 0.5 mm ÷ 50 = 0.01 mm. రీడింగ్ = {msr} mm + {n} × 0.01 mm = {obs} mm.",
  "t2z":"శూన్య దోషం లేదు: దవడలు మూసినప్పుడు రెండు సున్నాలు కలుస్తాయి, కాబట్టి {obs} mm రీడింగ్‌కు సవరణ అక్కర్లేదు.",
  "t2":"శూన్య దోషం {ze} mm: దవడలు మూసినా ఇది {ze} mm చూపుతుంది. సవరించిన రీడింగ్ = {obs} − ({ze}) = {cor} mm. ఇది క్రమ దోషం: రీడింగ్‌ను మళ్ళీ తీసినా పోదు.",
  "t3":"ఐదు రీడింగ్‌లు: {list} mm. సగటు = {mean} mm, సగటు పరమ దోషం = ±{d} mm, సాపేక్ష దోషం = {pc} %. రీడింగ్‌లు ఒకదానికొకటి ఎంత దగ్గరగా ఉన్నాయో అది నిర్దుష్టత; సగటు నిజ విలువ {true} mm కు ఎంత దగ్గరో అది ఖచ్చితత్వం.",
  "t4":"{cor} mm లో {sf} సార్థక అంకెలు ఉన్నాయి. చివరి అంకె అనిశ్చితమైనది, అది కనీసపు కొలతతో నిర్ణయమవుతుంది. ముందున్న సున్నాలు (0.52) సార్థకం కావు; దశాంశ బిందువు తర్వాత చివరి సున్నాలు (2.50) సార్థకం.",
  "t5.coin":"అడగండి: నాణేన్ని చాలా వ్యాసాల వెంట కొలిచి సగటు ఎందుకు తీస్తాం? (అది పూర్తిగా గుండ్రంగా ఉండకపోవచ్చు, సగటు యాదృచ్ఛిక దోషాన్ని తగ్గిస్తుంది.)",
  "t5.wire":"తీగను మందం బట్టి అమ్ముతారు: స్క్రూ గేజ్ 0.50 mm, 0.52 mm తీగలను వేరు చేస్తుంది, 1 mm కనీసపు కొలత గల స్కేలు ఎప్పటికీ చేయలేదు.",
  "t5.bangle":"వెర్నియర్ పై (లోపలి) దవడలు లోపలి వ్యాసాన్ని కొలుస్తాయి; దుకాణంలో కడియం కొలతను ఇలాగే చూస్తారు.",
  "t5.tablet":"మందుల కర్మాగారాలు మాత్రల మందాన్ని 0.01 mm వరకు సరిచూస్తాయి, ప్రతి మాత్ర దాని పట్టీలో పట్టేలా, సరైన మోతాదు ఉండేలా.",
  "t6":"ఇతర కొలతలు: చాలా పెద్ద దూరాలకు దృష్టి విక్షేపం (లంబనం), D = b ÷ θ (b = ఆధార రేఖ, θ రేడియన్లలో); కాలాన్ని పరమాణు గడియారాలు నిలుపుతాయి (1 s = సీసియం పరమాణువు 9 192 631 770 కంపనాలు), ఆపు గడియారంతో (0.01 s) కొలుస్తాం; ద్రవ్యరాశిని సాధారణ లేదా ఎలక్ట్రానిక్ త్రాసుతో (0.01 g).",
  "t7":"దోషాలు కలుస్తాయి: కూడిక లేదా తీసివేతలో పరమ దోషాలు కలుస్తాయి; గుణకారం లేదా భాగహారంలో సాపేక్ష దోషాలు కలుస్తాయి; ఘాతం సాపేక్ష దోషాన్ని గుణిస్తుంది, కాబట్టి వైశాల్యం πd²/4 కు 2 × {pc} % = {pc2} % దోషం.",
  "inst.v":"వెర్నియర్ కాలిపర్","inst.s":"స్క్రూ గేజ్",
  "q1":"బోర్డుపై: ఒక {inst} (కనీసపు కొలత {lc} mm) ప్రధాన స్కేలుపై {msr} mm, రేఖపై భాగం {n} చూపుతుంది; దాని శూన్య దోషం {ze} mm. సవరించిన రీడింగ్, దానిలోని సార్థక అంకెల సంఖ్య కనుగొనండి.",
  "a1":"{cor} mm, {sf} సార్థక అంకెలు",
  "q2":"వెర్నియర్ కాలిపర్ (కనీసపు కొలత 0.1 mm) ప్రధాన స్కేలుపై {msr} mm చూపుతుంది, వెర్నియర్ భాగం {n} కలుస్తుంది. శూన్య దోషం {ze} mm. సవరించిన పొడవు ఎంత?",
  "q3":"{x} లో ఎన్ని సార్థక అంకెలు ఉన్నాయి?",
  "s3a":"మొదటి సున్నా కాని అంకె నుండి లెక్కించండి; అంకెల మధ్య సున్నాలు లెక్కలోకి వస్తాయి; దశాంశ బిందువు తర్వాత చివరి సున్నాలు లెక్కలోకి వస్తాయి",
  "q4":"{e} లెక్కించి జవాబును సరిగ్గా సవరించండి (రౌండ్ చేయండి).",
  "s4a.mul":"× లేదా ÷ లో అతి తక్కువ నిర్దుష్ట సంఖ్యలో ఉన్నన్ని సార్థక అంకెలు ఉంచండి",
  "s4a.add":"+ లేదా − లో అతి తక్కువ నిర్దుష్ట సంఖ్యలో ఉన్నన్ని దశాంశ స్థానాలు ఉంచండి",
  "q5":"ఒక దీర్ఘచతురస్రం ({a} ± {da}) cm × ({b} ± {db}) cm. దోషంతో సహా దాని వైశాల్యం కనుగొనండి.",
  "s5a":"సాపేక్ష దోషాలు కలుస్తాయి: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"{b} km దూరంలో ఉన్న రెండు వేధశాలలు చంద్రుణ్ణి {th}° లంబన కోణంలో చూస్తాయి. చంద్రుని దూరాన్ని అంచనా వేయండి.",
  "q7":"ఒక విద్యార్థి లోలకం ఒక డోలనం కాలాన్ని ఐదుసార్లు కొలిచాడు: {list} s. సగటు, సగటు పరమ దోషం, సాపేక్ష దోషం కనుగొనండి.",
  "u.rad":"రేడియన్",
  "c.zoom":"పెద్దవి చేసిన స్కేళ్ళు","c.ms":"ప్రధాన స్కేలు","c.vs":"వెర్నియర్","c.cs":"వృత్తాకార స్కేలు","c.target":"ఖచ్చితత్వం, నిర్దుష్టత","c.acc":"ఖచ్చితం","c.nacc":"ఖచ్చితం కాదు","c.prec":"నిర్దుష్టం","c.nprec":"నిర్దుష్టం కాదు",
  "c.read":"5 రీడింగ్‌లు","c.mean":"సగటు","c.rel":"సాపేక్ష దోషం","c.sf":"సార్థక అంకెలు","c.reading":"రీడింగ్","c.cor":"సవరించినది",
  "sw.rul1z":"సున్నా చివర విరిగిన స్కేలు మీద ఒక రబ్బరు ఉంది. అది {z} cm గుర్తు వద్ద మొదలై {e} cm గుర్తు వద్ద ముగుస్తుంది (cm, సెంటీమీటర్లు).",
  "sw.rul1":"స్కేలు మీద ఒక రబ్బరు ఉంది. అది 0 గుర్తు వద్ద మొదలై {e} cm గుర్తు వద్ద ముగుస్తుంది (cm, సెంటీమీటర్లు).",
  "sw.rul2":"<b>పొడవు</b> = ముగిసే చోటు − మొదలయ్యే చోటు. చిన్న గుర్తులు mm (మిల్లీమీటర్లు): 10 mm = 1 cm, 100 cm = 1 m.",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, అంటే {mm} mm.",
  "sw.rulPar":"మీ కన్ను ఒక వైపుకు వంగి ఉంది, కాబట్టి మీరు సుమారు {par} mm ఎక్కువ చదువుతారు. దీన్ని <b>దృష్టి భ్రంశం</b> (పారలాక్స్) అంటారు: ఎప్పుడూ గుర్తును నేరుగా పై నుంచి చూడండి.",
  "sw.rulStraight":"మీ కన్ను గుర్తుకు నేరుగా పైన ఉంది, కాబట్టి వంకరగా చూడటం వల్ల అదనపు దోషం లేదు.",
  "sw.tryRul":"ప్రయత్నించండి: రెండో స్లైడర్‌తో మొదలు గుర్తును మార్చండి. నీలి మొదలు లేబుల్ కదులుతుంది, కానీ పొడవు {cm} cm గానే ఉంటుంది.",
  "sw.thr1":"పటంలో ఒక రోడ్డు వంకరగా ఉంది. దాని వెంట ఒక దారం పెట్టి, తర్వాత స్కేలు మీద నేరుగా లాగుతారు: దాని పొడవు {cm} cm.",
  "sw.thr2":"స్కేలు నేరు గీతలను మాత్రమే కొలుస్తుంది, కాబట్టి <b>దారం</b> మన కోసం వంపుల వెంట వంగుతుంది. <b>పట స్కేలు</b> \"1 cm = 2 km\" అంటే పటంపై ప్రతి 1 cm నిజమైన రోడ్డులో 2 km.",
  "sw.thr3":"{cm} × 2 = నిజమైన రోడ్డు <b>{km} km</b>.",
  "sw.tryThr":"ప్రయత్నించండి: మొదటి స్లైడర్‌ను కదిలించి, గులాబీ దారం, నిజమైన రోడ్డు పొడవు మారడం చూడండి.",
  "sw.insV":"వెర్నియర్ కాలిపర్ (చిన్న అదనపు స్కేలు ఉన్న జారే స్కేలు)",
  "sw.insS":"స్క్రూ గేజ్ (వస్తువుపై మూసుకునే మర)",
  "sw.w.coin":"నాణెం వెడల్పు",
  "sw.w.wire":"రాగి తీగ మందం",
  "sw.w.bangle":"కడియం లోపలి వెడల్పు",
  "sw.w.tablet":"మాత్ర మందం",
  "sw.inst1":"కొలిచే పరికరం: {ins}. కొలిచేది: {what}. దాని <b>కనీసపు కొలత</b>, అంటే అది చూపగల అతి చిన్న అడుగు, {lc} mm (మిల్లీమీటర్లు).",
  "sw.read":"ముందు పెద్ద స్కేలు చదవండి: {msr} mm. తర్వాత సరిపోయే చిన్న స్కేలు గీతను కనుగొనండి: సంఖ్య {n}. వీటిని కలపండి: {msr} + {n} × {lc} = <b>{shown} mm</b>.",
  "sw.zero":"మూసినప్పుడే అది 0 బదులు {ze} mm చూపిస్తుంది. ఈ <b>శూన్య దోషాన్ని</b> తీసివేయాలి: {shown} − ({ze}) = <b>{cor} mm</b>.",
  "sw.noZero":"మూసినప్పుడు అది సరిగ్గా 0 చూపిస్తుంది, కాబట్టి శూన్య దోషం లేదు: జవాబు <b>{cor} mm</b>.",
  "sw.spread":"5 సార్లు కొలిస్తే కొంచెం వేర్వేరు సంఖ్యలు వస్తాయి. వాటి సగటు (శూన్య దోషం సరిచేయక ముందు) {mean} mm, సుమారు {dA} mm అటూ ఇటూ.",
  "sw.steady":"5 సార్లు కొలిచినా ప్రతిసారీ అదే సంఖ్య వస్తుంది, కాబట్టి రీడింగ్‌లు చాలా స్థిరంగా ఉన్నాయి.",
  "sw.tryInst":"ప్రయత్నించండి: శూన్య దోషం స్లైడర్‌ను కదిలించి, కుడి ప్యానెల్ కింద సరిచేసిన రీడింగ్ మారడం చూడండి."
 },
 ta:{
  "name":"அளவீடு: கருவிகள், பிழைகள், முக்கிய எண்ணுருக்கள்",
  "ex.ruler":"📏 அளவுகோல்: திட்ட அலகுகளும் சரியான அளவீடும்","ex.thread":"🧵 வரைபடத்தில் வளைந்த சாலையில் நூல்","v.start":"இந்தக் குறியில் தொடக்கம்","v.end":"இந்தக் குறியில் முடிவு","v.len":"நீளம் = முடிவு − தொடக்கம்","v.eye":"சாய்ந்த கண்ணால் பிழை","v.eyeok":"இல்லை: கண் நேர் மேலே","v.thr":"நூலின் நீளம்","v.scale":"வரைபட அளவுத்திட்டம்","v.road":"சாலையின் உண்மை நீளம்","r1":"அழிப்பான் {z} cm குறியில் தொடங்கி {e} cm இல் முடிகிறது, எனவே அதன் நீளம் {e} − {z} = {cm} cm = {mm} mm = {m} m.","r2":"சாண், அடி, முழம் ஆளுக்கு ஆள் மாறுபடும், எனவே ஒரே மேசை வெவ்வேறு எண்ணிக்கை சாண்களாக வரும். திட்ட அலகான மீட்டர் (m) எல்லோருக்கும் ஒரே விடை தரும்; இது நீளத்தின் SI அலகு.","r3":"கண்ணைப் பொருளின் முனைக்கு நேர் மேலே வைத்துப் படிக்கவும். அளவுகோலின் சுழி முனை உடைந்திருந்தால் அல்லது தேய்ந்திருந்தால், தெளிவான ஒரு முழுக் குறியிலிருந்து, இங்கே {z} cm இலிருந்து, தொடங்கி அதைக் கழிக்கவும்.","r3p":"கண் ஒரு பக்கம் சாய்ந்துள்ளது, எனவே அளவீடு சுமார் {par} mm தவறுகிறது (இடமாறு தோற்றப் பிழை). கண்ணைக் குறிக்கு நேர் மேலே வைத்துப் படிக்கவும்; சுழி முனை உடைந்திருந்தால் {z} cm போன்ற முழுக் குறியிலிருந்து தொடங்கி அதைக் கழிக்கவும்.","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. சிறிய அலகிற்கு மாற்றப் பெருக்கவும்; பெரிய அலகிற்கு மாற்ற வகுக்கவும்.","r5":"SI அலகுகள் உலகம் முழுவதும் பயன்படுகின்றன: மீட்டர் (நீளம்), கிலோகிராம் (நிறை), விநாடி (காலம்), ஆம்பியர் (மின்னோட்டம்), கெல்வின் (வெப்பநிலை), மோல் (பொருளின் அளவு), கேண்டெலா (ஒளி). முன்னொட்டுகள்: கிலோ = 1000, சென்டி = 1/100, மில்லி = 1/1000.","h1":"வளைந்த சாலையின் மேல் நூலை வைத்து, இரு முனைகளையும் குறித்து, அதை அளவுகோலில் நேராக்கவும்: {cm} cm. வரைபட அளவுத்திட்டம் 1 cm = 2 km, எனவே சாலை {cm} × 2 = {km} km நீளம்.","h2":"அளவுகோல் நேர்க்கோடுகளை மட்டுமே அளக்கும். வளைந்த கோடுகளுக்கு (வரைபடச் சாலை, வளையலின் விளிம்பு, இலையின் விளிம்பு) நூல் அல்லது அளவு நாடாவைப் பயன்படுத்தி, பிறகு அளவுகோலில் படிக்கவும்.","q1r":"பலகையில்: ஓர் அழிப்பான் உடைந்த அளவுகோலில் {a} cm குறியிலிருந்து {b} cm குறி வரை உள்ளது. அதன் நீளம் cm, mm, m இல் என்ன?","q1t":"பலகையில்: வரைபடத்தில் வளைந்த சாலையின் மேல் வைத்த நூல் {cm} cm. அளவுத்திட்டம் 1 cm = 2 km. உண்மைச் சாலை எவ்வளவு நீளம்?","s1t":"உண்மை நீளம் = வரைபட நீளம் × அளவுத்திட்டம்","q2r":"{k} km ஐ மீட்டராகவும் {c} cm ஐ மீட்டராகவும் மாற்றவும்.","q3r":"ஒரு மேசை ரவியின் {n} சாண் நீளம்; அவனது சாண் {h} cm. மேசையின் நீளம் என்ன? ஆஷாவின் சாண் {hb} cm எனில் அவள் எத்தனை சாண் எண்ணுவாள்?","a3r":"{L} cm; ஆஷா சுமார் {n} எண்ணுவாள்: சாண் திட்ட அலகு அல்ல","q4r":"வரைபடத்தில் ஓர் ஆறு நூலால் {c} cm வருகிறது. அளவுத்திட்டம் 1 cm = {s} km. ஆற்றின் நீளம் என்ன?","und.start":"பொருள் {z} cm குறியில் தொடங்குகிறது","c.start":"தொடக்கம்","c.end":"முடிவு","c.slant":"சாய்ந்த கண்: தவறான அளவீடு","c.above":"கண் நேர் மேலே","c.broken":"உடைந்த முனை: முழுக் குறியிலிருந்து","c.hand":"சாண்கள் மாறுபடும்","c.len":"நீளம்","c.map":"வரைபடம்","c.thread":"நூல்",
  "fsub":"மீச்சிற்றளவு: வெர்னியர் = 1 முதன்மைக்கோல் பிரிவு − 1 வெர்னியர் பிரிவு, திருகு அளவி = புரியிடைத் தூரம் ÷ பிரிவுகள் · சராசரி ± சராசரி தனிப் பிழை · ஒப்புப் பிழை = Δ ÷ சராசரி",
  "idea":"ஒவ்வொரு அளவீட்டுக்கும் கருவியின் மீச்சிற்றளவு தீர்மானிக்கும் நிச்சயமின்மை உண்டு: வெர்னியர் அளவி 0.1 mm வரை, திருகு அளவி 0.01 mm வரை படிக்கும். அளவீட்டை மீண்டும் எடுத்தால் சீரற்ற பிழை (நுட்பம்) தெரியும்; சுழிப் பிழை முறையான பிழை, அது துல்லியத்தைக் கெடுக்கும். முக்கிய எண்ணுருக்கள் ஓர் எண் எவ்வளவு உறுதியானது எனச் சொல்லும்.",
  "p.L":"பொருளின் உண்மை அளவு","p.z":"சுழிப் பிழை (பிரிவுகள்)","p.sp":"மீண்டும் எடுத்த அளவீடுகளின் பரவல் (பிரிவுகள்)",
  "ex.coin":"🪙 நாணயத்தின் விட்டம் (வெர்னியர் அளவி)","ex.wire":"🔌 செப்புக் கம்பியின் தடிமன் (திருகு அளவி)","ex.bangle":"💍 வளையலின் உள் விட்டம் (வெர்னியர்)","ex.tablet":"💊 மாத்திரையின் தடிமன் (திருகு அளவி)",
  "v.lc":"மீச்சிற்றளவு","v.msr":"முதன்மைக்கோல் அளவீடு","v.psr":"புரிக்கோல் அளவீடு","v.read":"கருவி அளவீடு","v.ze":"சுழிப் பிழை","v.cor":"திருத்திய அளவீடு","v.mean":"5 அளவீடுகளின் சராசரி","v.rel":"ஒப்புப் பிழை","v.sf":"முக்கிய எண்ணுருக்கள்",
  "t1.v":"வெர்னியர் அளவி: மீச்சிற்றளவு = 1 முதன்மைப் பிரிவு − 1 வெர்னியர் பிரிவு = 1 mm − 0.9 mm = 0.1 mm. அளவீடு = {msr} mm + {n} × 0.1 mm = {obs} mm.",
  "t1.s":"திருகு அளவி: மீச்சிற்றளவு = புரியிடைத் தூரம் ÷ பிரிவுகள் = 0.5 mm ÷ 50 = 0.01 mm. அளவீடு = {msr} mm + {n} × 0.01 mm = {obs} mm.",
  "t2z":"சுழிப் பிழை இல்லை: தாடைகள் மூடியிருக்கும்போது இரு சுழிகளும் ஒன்றுகின்றன, எனவே {obs} mm அளவீட்டுக்குத் திருத்தம் தேவையில்லை.",
  "t2":"சுழிப் பிழை {ze} mm: தாடைகள் மூடியிருக்கும்போதே இது {ze} mm காட்டுகிறது. திருத்திய அளவீடு = {obs} − ({ze}) = {cor} mm. இது முறையான பிழை: மீண்டும் அளந்தாலும் நீங்காது.",
  "t3":"ஐந்து அளவீடுகள்: {list} mm. சராசரி = {mean} mm, சராசரி தனிப் பிழை = ±{d} mm, ஒப்புப் பிழை = {pc} %. அளவீடுகள் ஒன்றுக்கொன்று எவ்வளவு அருகில் உள்ளன என்பது நுட்பம்; சராசரி உண்மை மதிப்பு {true} mm-க்கு எவ்வளவு அருகில் என்பது துல்லியம்.",
  "t4":"{cor} mm-இல் {sf} முக்கிய எண்ணுருக்கள் உள்ளன. கடைசி இலக்கம் நிச்சயமற்றது, அது மீச்சிற்றளவால் தீர்மானிக்கப்படும். முன்னால் உள்ள சுழிகள் (0.52) முக்கியமல்ல; தசமப் புள்ளிக்குப் பின் இறுதிச் சுழிகள் (2.50) முக்கியம்.",
  "t5.coin":"கேளுங்கள்: நாணயத்தைப் பல விட்டங்களில் அளந்து சராசரி ஏன் எடுக்கிறோம்? (அது முழு வட்டமாக இல்லாமல் இருக்கலாம்; சராசரி சீரற்ற பிழையைக் குறைக்கும்.)",
  "t5.wire":"கம்பி தடிமனைப் பொறுத்து விற்கப்படுகிறது: திருகு அளவி 0.50 mm, 0.52 mm கம்பிகளைப் பிரித்தறியும்; 1 mm மீச்சிற்றளவு கொண்ட அளவுகோலால் ஒருபோதும் முடியாது.",
  "t5.bangle":"வெர்னியரின் மேல் (உள்) தாடைகள் உள் விட்டத்தை அளக்கின்றன; கடையில் வளையல் அளவு இப்படித்தான் சரிபார்க்கப்படுகிறது.",
  "t5.tablet":"மருந்துத் தொழிற்சாலைகள் மாத்திரைத் தடிமனை 0.01 mm வரை சரிபார்க்கின்றன, ஒவ்வொரு மாத்திரையும் அதன் அட்டையில் பொருந்தவும் சரியான அளவு மருந்து இருக்கவும்.",
  "t6":"பிற அளவீடுகள்: மிகப் பெரிய தொலைவுகளுக்கு இடமாறு தோற்றம், D = b ÷ θ (b = அடிக்கோடு, θ ரேடியனில்); காலத்தை அணுக் கடிகாரங்கள் பேணுகின்றன (1 s = சீசியம் அணுவின் 9 192 631 770 அதிர்வுகள்), நிறுத்துக் கடிகாரத்தால் (0.01 s) அளக்கிறோம்; நிறையைச் சாதாரண அல்லது மின்னணுத் தராசால் (0.01 g).",
  "t7":"பிழைகள் சேரும்: கூட்டல் அல்லது கழித்தலில் தனிப் பிழைகள் கூடும்; பெருக்கல் அல்லது வகுத்தலில் ஒப்புப் பிழைகள் கூடும்; அடுக்கு ஒப்புப் பிழையைப் பெருக்கும், எனவே பரப்பு πd²/4-இன் பிழை 2 × {pc} % = {pc2} %.",
  "inst.v":"வெர்னியர் அளவி","inst.s":"திருகு அளவி",
  "q1":"பலகையில்: ஒரு {inst} (மீச்சிற்றளவு {lc} mm) முதன்மைக்கோலில் {msr} mm, கோட்டில் பிரிவு {n} காட்டுகிறது; அதன் சுழிப் பிழை {ze} mm. திருத்திய அளவீட்டையும் அதன் முக்கிய எண்ணுருக்களின் எண்ணிக்கையையும் காண்க.",
  "a1":"{cor} mm, {sf} முக்கிய எண்ணுருக்கள்",
  "q2":"வெர்னியர் அளவி (மீச்சிற்றளவு 0.1 mm) முதன்மைக்கோலில் {msr} mm காட்டுகிறது, வெர்னியர் பிரிவு {n} ஒன்றுகிறது. சுழிப் பிழை {ze} mm. திருத்திய நீளம் என்ன?",
  "q3":"{x}-இல் எத்தனை முக்கிய எண்ணுருக்கள் உள்ளன?",
  "s3a":"முதல் சுழியல்லாத இலக்கத்திலிருந்து எண்ணுக; இலக்கங்களுக்கு இடையிலான சுழிகள் எண்ணப்படும்; தசமப் புள்ளிக்குப் பின் இறுதிச் சுழிகள் எண்ணப்படும்",
  "q4":"{e}-ஐக் கணக்கிட்டு விடையைச் சரியாக முழுமையாக்குக.",
  "s4a.mul":"× அல்லது ÷-இல் மிகக் குறைந்த நுட்பமுள்ள எண்ணில் உள்ள அளவு முக்கிய எண்ணுருக்களை வைக்கவும்",
  "s4a.add":"+ அல்லது −-இல் மிகக் குறைந்த நுட்பமுள்ள எண்ணில் உள்ள அளவு தசம இடங்களை வைக்கவும்",
  "q5":"ஒரு செவ்வகம் ({a} ± {da}) cm × ({b} ± {db}) cm. பிழையுடன் அதன் பரப்பைக் காண்க.",
  "s5a":"ஒப்புப் பிழைகள் கூடும்: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"{b} km இடைவெளியில் உள்ள இரு வானாய்வகங்கள் நிலவை {th}° இடமாறு கோணத்தில் காண்கின்றன. நிலவின் தொலைவை மதிப்பிடுக.",
  "q7":"ஒரு மாணவர் ஊசலின் ஓர் அலைவு நேரத்தை ஐந்து முறை அளக்கிறார்: {list} s. சராசரி, சராசரி தனிப் பிழை, ஒப்புப் பிழை காண்க.",
  "u.rad":"ரேடியன்",
  "c.zoom":"பெரிதாக்கிய அளவுகோல்கள்","c.ms":"முதன்மைக்கோல்","c.vs":"வெர்னியர்","c.cs":"வட்டக்கோல்","c.target":"துல்லியமும் நுட்பமும்","c.acc":"துல்லியம்","c.nacc":"துல்லியமில்லை","c.prec":"நுட்பம்","c.nprec":"நுட்பமில்லை",
  "c.read":"5 அளவீடுகள்","c.mean":"சராசரி","c.rel":"ஒப்புப் பிழை","c.sf":"முக்கிய எண்ணுருக்கள்","c.reading":"அளவீடு","c.cor":"திருத்தியது",
  "sw.rul1z":"பூஜ்ஜிய முனை உடைந்த ஓர் அளவுகோலின் மேல் ஓர் அழிப்பான் உள்ளது. அது {z} cm குறியில் தொடங்கி {e} cm குறியில் முடிகிறது (cm, சென்டிமீட்டர்).",
  "sw.rul1":"ஓர் அளவுகோலின் மேல் ஓர் அழிப்பான் உள்ளது. அது 0 குறியில் தொடங்கி {e} cm குறியில் முடிகிறது (cm, சென்டிமீட்டர்).",
  "sw.rul2":"<b>நீளம்</b> = முடியும் இடம் − தொடங்கும் இடம். சிறிய குறிகள் mm (மில்லிமீட்டர்): 10 mm = 1 cm, 100 cm = 1 m.",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, அதாவது {mm} mm.",
  "sw.rulPar":"உங்கள் கண் ஒரு பக்கமாகச் சாய்ந்துள்ளது, எனவே சுமார் {par} mm அதிகமாகப் படிப்பீர்கள். இது <b>இடமாறு தோற்றம்</b> எனப்படும்: குறியை எப்போதும் நேராக மேலிருந்து பாருங்கள்.",
  "sw.rulStraight":"உங்கள் கண் குறிக்கு நேர் மேலே உள்ளது, எனவே சாய்வாகப் பார்ப்பதால் கூடுதல் பிழை இல்லை.",
  "sw.tryRul":"முயன்று பாருங்கள்: இரண்டாவது நகர்த்தியால் தொடக்கக் குறியை மாற்றுங்கள். நீலத் தொடக்கக் குறிப்பு நகர்கிறது, ஆனால் நீளம் {cm} cm ஆகவே இருக்கிறது.",
  "sw.thr1":"வரைபடத்தில் ஒரு சாலை வளைந்து செல்கிறது. அதன் மேல் ஒரு நூல் வைக்கப்பட்டு, பிறகு அளவுகோலில் நேராக இழுக்கப்படுகிறது: அதன் நீளம் {cm} cm.",
  "sw.thr2":"அளவுகோல் நேர்க்கோடுகளை மட்டுமே அளக்கும், எனவே <b>நூல்</b> நமக்காக வளைவுகளில் வளைகிறது. <b>வரைபட அளவு</b> \"1 cm = 2 km\" என்றால் வரைபடத்தின் ஒவ்வொரு 1 cm உம் உண்மைச் சாலையில் 2 km.",
  "sw.thr3":"{cm} × 2 = உண்மைச் சாலை <b>{km} km</b>.",
  "sw.tryThr":"முயன்று பாருங்கள்: முதல் நகர்த்தியை நகர்த்தி, இளஞ்சிவப்பு நூலும் உண்மைச் சாலையின் நீளமும் மாறுவதைப் பாருங்கள்.",
  "sw.insV":"வெர்னியர் அளவி (சிறிய கூடுதல் அளவுடன் நழுவும் அளவுகோல்)",
  "sw.insS":"திருகு அளவி (பொருளின் மேல் மூடும் திருகு)",
  "sw.w.coin":"நாணயத்தின் அகலம்",
  "sw.w.wire":"செப்புக் கம்பியின் தடிமன்",
  "sw.w.bangle":"வளையலின் உள் அகலம்",
  "sw.w.tablet":"மாத்திரையின் தடிமன்",
  "sw.inst1":"அளக்கும் கருவி: {ins}. அளப்பது: {what}. அதன் <b>மீச்சிற்றளவு</b>, அதாவது அது காட்டக்கூடிய மிகச் சிறிய படி, {lc} mm (மில்லிமீட்டர்).",
  "sw.read":"முதலில் பெரிய அளவைப் படியுங்கள்: {msr} mm. பிறகு பொருந்தும் சிறிய அளவுக் கோட்டைக் கண்டுபிடியுங்கள்: எண் {n}. இவற்றைக் கூட்டுங்கள்: {msr} + {n} × {lc} = <b>{shown} mm</b>.",
  "sw.zero":"மூடியிருக்கும்போதே அது 0 க்குப் பதில் {ze} mm காட்டுகிறது. இந்தச் <b>சுழிப் பிழையைக்</b> கழிக்க வேண்டும்: {shown} − ({ze}) = <b>{cor} mm</b>.",
  "sw.noZero":"மூடியிருக்கும்போது அது சரியாக 0 காட்டுகிறது, எனவே சுழிப் பிழை இல்லை: விடை <b>{cor} mm</b>.",
  "sw.spread":"5 முறை அளந்தால் சற்று வேறுபட்ட எண்கள் வருகின்றன. அவற்றின் சராசரி (சுழிப் பிழை திருத்தும் முன்) {mean} mm, சுமார் {dA} mm கூடக் குறைய.",
  "sw.steady":"5 முறை அளந்தாலும் ஒவ்வொரு முறையும் அதே எண் வருகிறது, எனவே அளவீடுகள் மிக நிலையாக உள்ளன.",
  "sw.tryInst":"முயன்று பாருங்கள்: சுழிப் பிழை நகர்த்தியை நகர்த்தி, வலப் பலகையின் கீழே திருத்திய அளவீடு மாறுவதைப் பாருங்கள்."
 },
 kn:{
  "name":"ಅಳತೆ: ಉಪಕರಣಗಳು, ದೋಷಗಳು ಮತ್ತು ಮಹತ್ವದ ಅಂಕಿಗಳು",
  "ex.ruler":"📏 ಅಳತೆಪಟ್ಟಿ: ಪ್ರಮಾಣಿತ ಏಕಮಾನಗಳು ಮತ್ತು ಸರಿಯಾದ ಓದು","ex.thread":"🧵 ನಕ್ಷೆಯಲ್ಲಿ ಬಾಗಿದ ರಸ್ತೆಯ ಮೇಲೆ ದಾರ","v.start":"ಈ ಗುರುತಿನಿಂದ ಆರಂಭ","v.end":"ಈ ಗುರುತಿನಲ್ಲಿ ಅಂತ್ಯ","v.len":"ಉದ್ದ = ಅಂತ್ಯ − ಆರಂಭ","v.eye":"ಓರೆ ಕಣ್ಣಿನಿಂದ ದೋಷ","v.eyeok":"ಇಲ್ಲ: ಕಣ್ಣು ನೇರ ಮೇಲೆ","v.thr":"ದಾರದ ಉದ್ದ","v.scale":"ನಕ್ಷೆಯ ಪ್ರಮಾಣ","v.road":"ರಸ್ತೆಯ ನಿಜವಾದ ಉದ್ದ","r1":"ರಬ್ಬರ್ {z} cm ಗುರುತಿನಲ್ಲಿ ಆರಂಭವಾಗಿ {e} cm ನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಉದ್ದ {e} − {z} = {cm} cm = {mm} mm = {m} m.","r2":"ಗೇಣು, ಅಡಿ, ಮೊಳ ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಮೇಜು ಬೇರೆ ಬೇರೆ ಸಂಖ್ಯೆಯ ಗೇಣುಗಳಾಗುತ್ತದೆ. ಪ್ರಮಾಣಿತ ಏಕಮಾನ ಮೀಟರ್ (m) ಎಲ್ಲರಿಗೂ ಒಂದೇ ಉತ್ತರ ಕೊಡುತ್ತದೆ; ಇದು ಉದ್ದದ SI ಏಕಮಾನ.","r3":"ಕಣ್ಣನ್ನು ವಸ್ತುವಿನ ತುದಿಯ ನೇರ ಮೇಲೆ ಇಟ್ಟು ಓದಿ. ಅಳತೆಪಟ್ಟಿಯ ಸೊನ್ನೆ ತುದಿ ಮುರಿದಿದ್ದರೆ ಅಥವಾ ಸವೆದಿದ್ದರೆ, ಸ್ಪಷ್ಟವಾದ ಪೂರ್ಣ ಗುರುತಿನಿಂದ, ಇಲ್ಲಿ {z} cm ಇಂದ, ಆರಂಭಿಸಿ ಅದನ್ನು ಕಳೆಯಿರಿ.","r3p":"ಕಣ್ಣು ಒಂದು ಬದಿಗೆ ಬಾಗಿದೆ, ಆದ್ದರಿಂದ ಓದು ಸುಮಾರು {par} mm ತಪ್ಪಾಗಿದೆ (ದೃಷ್ಟಿಭ್ರಂಶ). ಕಣ್ಣನ್ನು ಗುರುತಿನ ನೇರ ಮೇಲೆ ಇಟ್ಟು ಓದಿ; ಸೊನ್ನೆ ತುದಿ ಮುರಿದಿದ್ದರೆ {z} cm ನಂತಹ ಪೂರ್ಣ ಗುರುತಿನಿಂದ ಆರಂಭಿಸಿ ಅದನ್ನು ಕಳೆಯಿರಿ.","r4":"10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km. ಚಿಕ್ಕ ಏಕಮಾನಕ್ಕೆ ಬದಲಿಸಲು ಗುಣಿಸಿ; ದೊಡ್ಡ ಏಕಮಾನಕ್ಕೆ ಬದಲಿಸಲು ಭಾಗಿಸಿ.","r5":"SI ಏಕಮಾನಗಳನ್ನು ವಿಶ್ವದೆಲ್ಲೆಡೆ ಬಳಸುತ್ತಾರೆ: ಮೀಟರ್ (ಉದ್ದ), ಕಿಲೋಗ್ರಾಂ (ರಾಶಿ), ಸೆಕೆಂಡು (ಕಾಲ), ಆಂಪಿಯರ್ (ವಿದ್ಯುತ್), ಕೆಲ್ವಿನ್ (ತಾಪ), ಮೋಲ್ (ವಸ್ತುವಿನ ಪ್ರಮಾಣ), ಕ್ಯಾಂಡೆಲಾ (ಬೆಳಕು). ಪೂರ್ವಪ್ರತ್ಯಯಗಳು: ಕಿಲೋ = 1000, ಸೆಂಟಿ = 1/100, ಮಿಲಿ = 1/1000.","h1":"ಬಾಗಿದ ರಸ್ತೆಯ ಮೇಲೆ ದಾರವಿಟ್ಟು, ಎರಡೂ ತುದಿಗಳನ್ನು ಗುರುತಿಸಿ, ಅದನ್ನು ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ನೇರ ಮಾಡಿ: {cm} cm. ನಕ್ಷೆಯ ಪ್ರಮಾಣ 1 cm = 2 km, ಆದ್ದರಿಂದ ರಸ್ತೆ {cm} × 2 = {km} km ಉದ್ದ.","h2":"ಅಳತೆಪಟ್ಟಿ ನೇರ ರೇಖೆಗಳನ್ನು ಮಾತ್ರ ಅಳೆಯಬಲ್ಲದು. ಬಾಗಿದ ರೇಖೆಗಳಿಗೆ (ನಕ್ಷೆಯ ರಸ್ತೆ, ಬಳೆಯ ಅಂಚು, ಎಲೆಯ ಅಂಚು) ದಾರ ಅಥವಾ ಅಳತೆ ಟೇಪು ಬಳಸಿ, ನಂತರ ಅಳತೆಪಟ್ಟಿಯಲ್ಲಿ ಓದಿ.","q1r":"ಫಲಕದಲ್ಲಿ: ಒಂದು ರಬ್ಬರ್ ಮುರಿದ ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ {a} cm ಗುರುತಿನಿಂದ {b} cm ಗುರುತಿನವರೆಗೆ ಇದೆ. ಅದರ ಉದ್ದ cm, mm, m ನಲ್ಲಿ ಎಷ್ಟು?","q1t":"ಫಲಕದಲ್ಲಿ: ನಕ್ಷೆಯಲ್ಲಿ ಬಾಗಿದ ರಸ್ತೆಯ ಮೇಲೆ ಇಟ್ಟ ದಾರ {cm} cm. ಪ್ರಮಾಣ 1 cm = 2 km. ನಿಜವಾದ ರಸ್ತೆ ಎಷ್ಟು ಉದ್ದ?","s1t":"ನಿಜವಾದ ಉದ್ದ = ನಕ್ಷೆಯ ಉದ್ದ × ಪ್ರಮಾಣ","q2r":"{k} km ಅನ್ನು ಮೀಟರ್‌ಗೆ ಮತ್ತು {c} cm ಅನ್ನು ಮೀಟರ್‌ಗೆ ಬದಲಿಸಿ.","q3r":"ಒಂದು ಮೇಜು ರವಿಯ {n} ಗೇಣು ಉದ್ದ; ಅವನ ಗೇಣು {h} cm. ಮೇಜಿನ ಉದ್ದ ಎಷ್ಟು? ಆಶಾಳ ಗೇಣು {hb} cm ಆದರೆ ಅವಳು ಎಷ್ಟು ಗೇಣು ಎಣಿಸುತ್ತಾಳೆ?","a3r":"{L} cm; ಆಶಾ ಸುಮಾರು {n} ಎಣಿಸುತ್ತಾಳೆ: ಗೇಣು ಪ್ರಮಾಣಿತವಲ್ಲ","q4r":"ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ನದಿ ದಾರದಿಂದ {c} cm ಬರುತ್ತದೆ. ಪ್ರಮಾಣ 1 cm = {s} km. ನದಿ ಎಷ್ಟು ಉದ್ದ?","und.start":"ವಸ್ತು {z} cm ಗುರುತಿನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ","c.start":"ಆರಂಭ","c.end":"ಅಂತ್ಯ","c.slant":"ಓರೆ ಕಣ್ಣು: ತಪ್ಪು ಓದು","c.above":"ಕಣ್ಣು ನೇರ ಮೇಲೆ","c.broken":"ಮುರಿದ ತುದಿ: ಪೂರ್ಣ ಗುರುತಿನಿಂದ","c.hand":"ಗೇಣುಗಳು ಬೇರೆಬೇರೆ","c.len":"ಉದ್ದ","c.map":"ನಕ್ಷೆ","c.thread":"ದಾರ",
  "fsub":"ಕನಿಷ್ಠ ಎಣಿಕೆ: ವರ್ನಿಯರ್ = 1 ಮುಖ್ಯ ಅಳತೆಪಟ್ಟಿ ವಿಭಾಗ − 1 ವರ್ನಿಯರ್ ವಿಭಾಗ, ಸ್ಕ್ರೂ ಗೇಜ್ = ಪಿಚ್ ÷ ವಿಭಾಗಗಳು · ಸರಾಸರಿ ± ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ದೋಷ · ಸಾಪೇಕ್ಷ ದೋಷ = Δ ÷ ಸರಾಸರಿ",
  "idea":"ಪ್ರತಿ ಅಳತೆಗೂ ಉಪಕರಣದ ಕನಿಷ್ಠ ಎಣಿಕೆ ನಿರ್ಧರಿಸುವ ಅನಿಶ್ಚಿತತೆ ಇದೆ: ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್ 0.1 mm ವರೆಗೆ, ಸ್ಕ್ರೂ ಗೇಜ್ 0.01 mm ವರೆಗೆ ಓದುತ್ತವೆ. ಓದನ್ನು ಪುನರಾವರ್ತಿಸಿದರೆ ಯಾದೃಚ್ಛಿಕ ದೋಷ (ಸೂಕ್ಷ್ಮತೆ) ಕಾಣುತ್ತದೆ; ಶೂನ್ಯ ದೋಷ ವ್ಯವಸ್ಥಿತ ದೋಷ, ಅದು ನಿಖರತೆಯನ್ನು ಕೆಡಿಸುತ್ತದೆ. ಮಹತ್ವದ ಅಂಕಿಗಳು ಸಂಖ್ಯೆ ಎಷ್ಟು ಖಚಿತ ಎಂದು ಹೇಳುತ್ತವೆ.",
  "p.L":"ವಸ್ತುವಿನ ನಿಜ ಗಾತ್ರ","p.z":"ಶೂನ್ಯ ದೋಷ (ವಿಭಾಗಗಳು)","p.sp":"ಪುನರಾವರ್ತಿತ ಓದುಗಳ ಹರಡುವಿಕೆ (ವಿಭಾಗಗಳು)",
  "ex.coin":"🪙 ನಾಣ್ಯದ ವ್ಯಾಸ (ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್)","ex.wire":"🔌 ತಾಮ್ರದ ತಂತಿಯ ದಪ್ಪ (ಸ್ಕ್ರೂ ಗೇಜ್)","ex.bangle":"💍 ಬಳೆಯ ಒಳ ವ್ಯಾಸ (ವರ್ನಿಯರ್)","ex.tablet":"💊 ಮಾತ್ರೆಯ ದಪ್ಪ (ಸ್ಕ್ರೂ ಗೇಜ್)",
  "v.lc":"ಕನಿಷ್ಠ ಎಣಿಕೆ","v.msr":"ಮುಖ್ಯ ಅಳತೆಪಟ್ಟಿ ಓದು","v.psr":"ಪಿಚ್ ಅಳತೆಪಟ್ಟಿ ಓದು","v.read":"ಉಪಕರಣದ ಓದು","v.ze":"ಶೂನ್ಯ ದೋಷ","v.cor":"ಸರಿಪಡಿಸಿದ ಓದು","v.mean":"5 ಓದುಗಳ ಸರಾಸರಿ","v.rel":"ಸಾಪೇಕ್ಷ ದೋಷ","v.sf":"ಮಹತ್ವದ ಅಂಕಿಗಳು",
  "t1.v":"ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್: ಕನಿಷ್ಠ ಎಣಿಕೆ = 1 ಮುಖ್ಯ ವಿಭಾಗ − 1 ವರ್ನಿಯರ್ ವಿಭಾಗ = 1 mm − 0.9 mm = 0.1 mm. ಓದು = {msr} mm + {n} × 0.1 mm = {obs} mm.",
  "t1.s":"ಸ್ಕ್ರೂ ಗೇಜ್: ಕನಿಷ್ಠ ಎಣಿಕೆ = ಪಿಚ್ ÷ ವಿಭಾಗಗಳು = 0.5 mm ÷ 50 = 0.01 mm. ಓದು = {msr} mm + {n} × 0.01 mm = {obs} mm.",
  "t2z":"ಶೂನ್ಯ ದೋಷವಿಲ್ಲ: ದವಡೆಗಳನ್ನು ಮುಚ್ಚಿದಾಗ ಎರಡು ಸೊನ್ನೆಗಳು ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ {obs} mm ಓದಿಗೆ ತಿದ್ದುಪಡಿ ಬೇಡ.",
  "t2":"ಶೂನ್ಯ ದೋಷ {ze} mm: ದವಡೆಗಳನ್ನು ಮುಚ್ಚಿದಾಗಲೇ ಇದು {ze} mm ತೋರಿಸುತ್ತದೆ. ಸರಿಪಡಿಸಿದ ಓದು = {obs} − ({ze}) = {cor} mm. ಇದು ವ್ಯವಸ್ಥಿತ ದೋಷ: ಓದನ್ನು ಪುನರಾವರ್ತಿಸಿದರೂ ಹೋಗದು.",
  "t3":"ಐದು ಓದುಗಳು: {list} mm. ಸರಾಸರಿ = {mean} mm, ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ದೋಷ = ±{d} mm, ಸಾಪೇಕ್ಷ ದೋಷ = {pc} %. ಓದುಗಳು ಪರಸ್ಪರ ಎಷ್ಟು ಹತ್ತಿರ ಎಂಬುದು ಸೂಕ್ಷ್ಮತೆ; ಸರಾಸರಿ ನಿಜ ಮೌಲ್ಯ {true} mm ಗೆ ಎಷ್ಟು ಹತ್ತಿರ ಎಂಬುದು ನಿಖರತೆ.",
  "t4":"{cor} mm ನಲ್ಲಿ {sf} ಮಹತ್ವದ ಅಂಕಿಗಳಿವೆ. ಕೊನೆಯ ಅಂಕಿ ಅನಿಶ್ಚಿತ, ಅದನ್ನು ಕನಿಷ್ಠ ಎಣಿಕೆ ನಿರ್ಧರಿಸುತ್ತದೆ. ಮುಂದಿನ ಸೊನ್ನೆಗಳು (0.52) ಮಹತ್ವದವಲ್ಲ; ದಶಮಾಂಶ ಬಿಂದುವಿನ ನಂತರದ ಕೊನೆಯ ಸೊನ್ನೆಗಳು (2.50) ಮಹತ್ವದವು.",
  "t5.coin":"ಕೇಳಿ: ನಾಣ್ಯವನ್ನು ಹಲವು ವ್ಯಾಸಗಳಲ್ಲಿ ಅಳೆದು ಸರಾಸರಿ ಏಕೆ ತೆಗೆಯುತ್ತೇವೆ? (ಅದು ಸಂಪೂರ್ಣ ದುಂಡಾಗಿರದಿರಬಹುದು; ಸರಾಸರಿ ಯಾದೃಚ್ಛಿಕ ದೋಷವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.)",
  "t5.wire":"ತಂತಿಯನ್ನು ದಪ್ಪದ ಆಧಾರದಲ್ಲಿ ಮಾರುತ್ತಾರೆ: ಸ್ಕ್ರೂ ಗೇಜ್ 0.50 mm ಮತ್ತು 0.52 mm ತಂತಿಗಳನ್ನು ಬೇರ್ಪಡಿಸುತ್ತದೆ, 1 mm ಕನಿಷ್ಠ ಎಣಿಕೆಯ ಅಳತೆಪಟ್ಟಿ ಎಂದಿಗೂ ಆಗದು.",
  "t5.bangle":"ವರ್ನಿಯರ್‌ನ ಮೇಲಿನ (ಒಳಗಿನ) ದವಡೆಗಳು ಒಳ ವ್ಯಾಸವನ್ನು ಅಳೆಯುತ್ತವೆ; ಅಂಗಡಿಯಲ್ಲಿ ಬಳೆಯ ಅಳತೆಯನ್ನು ಹೀಗೆಯೇ ನೋಡುತ್ತಾರೆ.",
  "t5.tablet":"ಔಷಧ ಕಾರ್ಖಾನೆಗಳು ಮಾತ್ರೆಗಳ ದಪ್ಪವನ್ನು 0.01 mm ವರೆಗೆ ಪರಿಶೀಲಿಸುತ್ತವೆ, ಪ್ರತಿ ಮಾತ್ರೆ ತನ್ನ ಪಟ್ಟಿಯಲ್ಲಿ ಹಿಡಿಯುವಂತೆ ಮತ್ತು ಸರಿಯಾದ ಪ್ರಮಾಣ ಇರುವಂತೆ.",
  "t6":"ಇತರ ಅಳತೆಗಳು: ತುಂಬಾ ದೊಡ್ಡ ದೂರಗಳಿಗೆ ದೃಗ್ಭೇದ (ಪ್ಯಾರಲಾಕ್ಸ್ ವಿಧಾನ), D = b ÷ θ (b = ಆಧಾರ ರೇಖೆ, θ ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ); ಕಾಲವನ್ನು ಪರಮಾಣು ಗಡಿಯಾರಗಳು ಕಾಯುತ್ತವೆ (1 s = ಸೀಸಿಯಂ ಪರಮಾಣುವಿನ 9 192 631 770 ಕಂಪನಗಳು), ನಿಲುಗಡಿಯಾರದಿಂದ (0.01 s) ಅಳೆಯುತ್ತೇವೆ; ದ್ರವ್ಯರಾಶಿಯನ್ನು ಸಾಮಾನ್ಯ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ತಕ್ಕಡಿಯಿಂದ (0.01 g).",
  "t7":"ದೋಷಗಳು ಸೇರುತ್ತವೆ: ಮೊತ್ತ ಅಥವಾ ವ್ಯತ್ಯಾಸದಲ್ಲಿ ನಿರಪೇಕ್ಷ ದೋಷಗಳು ಕೂಡುತ್ತವೆ; ಗುಣಲಬ್ಧ ಅಥವಾ ಭಾಗಲಬ್ಧದಲ್ಲಿ ಸಾಪೇಕ್ಷ ದೋಷಗಳು ಕೂಡುತ್ತವೆ; ಘಾತ ಸಾಪೇಕ್ಷ ದೋಷವನ್ನು ಗುಣಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ πd²/4 ಗೆ 2 × {pc} % = {pc2} % ದೋಷ.",
  "inst.v":"ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್","inst.s":"ಸ್ಕ್ರೂ ಗೇಜ್",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು {inst} (ಕನಿಷ್ಠ ಎಣಿಕೆ {lc} mm) ಮುಖ್ಯ ಅಳತೆಪಟ್ಟಿಯಲ್ಲಿ {msr} mm ಮತ್ತು ರೇಖೆಯ ಮೇಲೆ ವಿಭಾಗ {n} ತೋರಿಸುತ್ತದೆ; ಅದರ ಶೂನ್ಯ ದೋಷ {ze} mm. ಸರಿಪಡಿಸಿದ ಓದು ಮತ್ತು ಅದರ ಮಹತ್ವದ ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"{cor} mm, {sf} ಮಹತ್ವದ ಅಂಕಿಗಳು",
  "q2":"ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್ (ಕನಿಷ್ಠ ಎಣಿಕೆ 0.1 mm) ಮುಖ್ಯ ಅಳತೆಪಟ್ಟಿಯಲ್ಲಿ {msr} mm ತೋರಿಸುತ್ತದೆ ಮತ್ತು ವರ್ನಿಯರ್ ವಿಭಾಗ {n} ಹೊಂದುತ್ತದೆ. ಶೂನ್ಯ ದೋಷ {ze} mm. ಸರಿಪಡಿಸಿದ ಉದ್ದ ಎಷ್ಟು?",
  "q3":"{x} ನಲ್ಲಿ ಎಷ್ಟು ಮಹತ್ವದ ಅಂಕಿಗಳಿವೆ?",
  "s3a":"ಮೊದಲ ಶೂನ್ಯವಲ್ಲದ ಅಂಕಿಯಿಂದ ಎಣಿಸಿ; ಅಂಕಿಗಳ ನಡುವಿನ ಸೊನ್ನೆಗಳು ಎಣಿಕೆಗೆ ಬರುತ್ತವೆ; ದಶಮಾಂಶ ಬಿಂದುವಿನ ನಂತರದ ಕೊನೆಯ ಸೊನ್ನೆಗಳು ಎಣಿಕೆಗೆ ಬರುತ್ತವೆ",
  "q4":"{e} ಲೆಕ್ಕ ಮಾಡಿ ಉತ್ತರವನ್ನು ಸರಿಯಾಗಿ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.",
  "s4a.mul":"× ಅಥವಾ ÷ ನಲ್ಲಿ ಅತ್ಯಂತ ಕಡಿಮೆ ಸೂಕ್ಷ್ಮ ಸಂಖ್ಯೆಯಲ್ಲಿರುವಷ್ಟು ಮಹತ್ವದ ಅಂಕಿಗಳನ್ನು ಇಡಿ",
  "s4a.add":"+ ಅಥವಾ − ನಲ್ಲಿ ಅತ್ಯಂತ ಕಡಿಮೆ ಸೂಕ್ಷ್ಮ ಸಂಖ್ಯೆಯಲ್ಲಿರುವಷ್ಟು ದಶಮಾಂಶ ಸ್ಥಾನಗಳನ್ನು ಇಡಿ",
  "q5":"ಒಂದು ಆಯತ ({a} ± {da}) cm × ({b} ± {db}) cm. ದೋಷದೊಂದಿಗೆ ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಸಾಪೇಕ್ಷ ದೋಷಗಳು ಕೂಡುತ್ತವೆ: ΔA ÷ A = {da} ÷ {a} + {db} ÷ {b} = {r}",
  "q6":"{b} km ಅಂತರದಲ್ಲಿರುವ ಎರಡು ವೀಕ್ಷಣಾಲಯಗಳು ಚಂದ್ರನನ್ನು {th}° ದೃಗ್ಭೇದ ಕೋನದಲ್ಲಿ ನೋಡುತ್ತವೆ. ಚಂದ್ರನ ದೂರವನ್ನು ಅಂದಾಜಿಸಿ.",
  "q7":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಲೋಲಕದ ಒಂದು ಆಂದೋಲನದ ಕಾಲವನ್ನು ಐದು ಬಾರಿ ಅಳೆಯುತ್ತಾನೆ: {list} s. ಸರಾಸರಿ, ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ದೋಷ ಮತ್ತು ಸಾಪೇಕ್ಷ ದೋಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "u.rad":"ರೇಡಿಯನ್",
  "c.zoom":"ದೊಡ್ಡದಾಗಿಸಿದ ಅಳತೆಪಟ್ಟಿಗಳು","c.ms":"ಮುಖ್ಯ ಅಳತೆಪಟ್ಟಿ","c.vs":"ವರ್ನಿಯರ್","c.cs":"ವೃತ್ತೀಯ ಅಳತೆಪಟ್ಟಿ","c.target":"ನಿಖರತೆ ಮತ್ತು ಸೂಕ್ಷ್ಮತೆ","c.acc":"ನಿಖರ","c.nacc":"ನಿಖರವಲ್ಲ","c.prec":"ಸೂಕ್ಷ್ಮ","c.nprec":"ಸೂಕ್ಷ್ಮವಲ್ಲ",
  "c.read":"5 ಓದುಗಳು","c.mean":"ಸರಾಸರಿ","c.rel":"ಸಾಪೇಕ್ಷ ದೋಷ","c.sf":"ಮಹತ್ವದ ಅಂಕಿಗಳು","c.reading":"ಓದು","c.cor":"ಸರಿಪಡಿಸಿದ್ದು",
  "sw.rul1z":"ಸೊನ್ನೆಯ ತುದಿ ಮುರಿದಿರುವ ಒಂದು ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ಒಂದು ರಬ್ಬರ್ ಇದೆ. ಅದು {z} cm ಗುರುತಿನಲ್ಲಿ ಆರಂಭವಾಗಿ {e} cm ಗುರುತಿನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ (cm, ಸೆಂಟಿಮೀಟರ್).",
  "sw.rul1":"ಒಂದು ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ಒಂದು ರಬ್ಬರ್ ಇದೆ. ಅದು 0 ಗುರುತಿನಲ್ಲಿ ಆರಂಭವಾಗಿ {e} cm ಗುರುತಿನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ (cm, ಸೆಂಟಿಮೀಟರ್).",
  "sw.rul2":"<b>ಉದ್ದ</b> = ಮುಗಿಯುವ ಜಾಗ − ಆರಂಭವಾಗುವ ಜಾಗ. ಸಣ್ಣ ಗುರುತುಗಳು mm (ಮಿಲಿಮೀಟರ್): 10 mm = 1 cm, 100 cm = 1 m.",
  "sw.rul3":"{e} − {z} = <b>{cm} cm</b>, ಅಂದರೆ {mm} mm.",
  "sw.rulPar":"ನಿಮ್ಮ ಕಣ್ಣು ಒಂದು ಕಡೆಗೆ ವಾಲಿದೆ, ಆದ್ದರಿಂದ ನೀವು ಸುಮಾರು {par} mm ಹೆಚ್ಚು ಓದುತ್ತೀರಿ. ಇದನ್ನು <b>ದೃಷ್ಟಿಭ್ರಂಶ</b> (ಪ್ಯಾರಲಾಕ್ಸ್) ಎನ್ನುತ್ತಾರೆ: ಯಾವಾಗಲೂ ಗುರುತನ್ನು ನೇರವಾಗಿ ಮೇಲಿನಿಂದ ನೋಡಿ.",
  "sw.rulStraight":"ನಿಮ್ಮ ಕಣ್ಣು ಗುರುತಿನ ನೇರ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಓರೆಯಾಗಿ ನೋಡುವುದರಿಂದ ಹೆಚ್ಚುವರಿ ದೋಷವಿಲ್ಲ.",
  "sw.tryRul":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡನೇ ಸ್ಲೈಡರ್‌ನಿಂದ ಆರಂಭದ ಗುರುತನ್ನು ಬದಲಿಸಿ. ನೀಲಿ ಆರಂಭದ ಲೇಬಲ್ ಸರಿಯುತ್ತದೆ, ಆದರೆ ಉದ್ದ {cm} cm ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆ.",
  "sw.thr1":"ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ರಸ್ತೆ ಅಂಕುಡೊಂಕಾಗಿದೆ. ಅದರ ಮೇಲೆ ಒಂದು ದಾರವನ್ನು ಇಟ್ಟು, ನಂತರ ಅಳತೆಪಟ್ಟಿಯ ಮೇಲೆ ನೇರವಾಗಿ ಎಳೆಯಲಾಗುತ್ತದೆ: ಅದರ ಉದ್ದ {cm} cm.",
  "sw.thr2":"ಅಳತೆಪಟ್ಟಿ ನೇರ ರೇಖೆಗಳನ್ನು ಮಾತ್ರ ಅಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ <b>ದಾರ</b> ನಮಗಾಗಿ ತಿರುವುಗಳಲ್ಲಿ ಬಾಗುತ್ತದೆ. <b>ನಕ್ಷೆಯ ಪ್ರಮಾಣ</b> \"1 cm = 2 km\" ಎಂದರೆ ನಕ್ಷೆಯ ಪ್ರತಿ 1 cm ನಿಜವಾದ ರಸ್ತೆಯ 2 km.",
  "sw.thr3":"{cm} × 2 = ನಿಜವಾದ ರಸ್ತೆ <b>{km} km</b>.",
  "sw.tryThr":"ಪ್ರಯತ್ನಿಸಿ: ಮೊದಲ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗುಲಾಬಿ ದಾರ ಮತ್ತು ನಿಜವಾದ ರಸ್ತೆಯ ಉದ್ದ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "sw.insV":"ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್ (ಸಣ್ಣ ಹೆಚ್ಚುವರಿ ಅಳತೆಯಿರುವ ಜಾರುವ ಅಳತೆಪಟ್ಟಿ)",
  "sw.insS":"ಸ್ಕ್ರೂ ಗೇಜ್ (ವಸ್ತುವಿನ ಮೇಲೆ ಮುಚ್ಚಿಕೊಳ್ಳುವ ತಿರುಪು)",
  "sw.w.coin":"ನಾಣ್ಯದ ಅಗಲ",
  "sw.w.wire":"ತಾಮ್ರದ ತಂತಿಯ ದಪ್ಪ",
  "sw.w.bangle":"ಬಳೆಯ ಒಳ ಅಗಲ",
  "sw.w.tablet":"ಮಾತ್ರೆಯ ದಪ್ಪ",
  "sw.inst1":"ಅಳೆಯುವ ಉಪಕರಣ: {ins}. ಅಳೆಯುವುದು: {what}. ಅದರ <b>ಕನಿಷ್ಠ ಎಣಿಕೆ</b>, ಅಂದರೆ ಅದು ತೋರಿಸಬಲ್ಲ ಅತಿ ಸಣ್ಣ ಹಂತ, {lc} mm (ಮಿಲಿಮೀಟರ್).",
  "sw.read":"ಮೊದಲು ದೊಡ್ಡ ಅಳತೆಯನ್ನು ಓದಿ: {msr} mm. ನಂತರ ಹೊಂದಿಕೆಯಾಗುವ ಸಣ್ಣ ಅಳತೆಯ ಗೆರೆಯನ್ನು ಹುಡುಕಿ: ಸಂಖ್ಯೆ {n}. ಇವನ್ನು ಕೂಡಿಸಿ: {msr} + {n} × {lc} = <b>{shown} mm</b>.",
  "sw.zero":"ಮುಚ್ಚಿದಾಗಲೇ ಅದು 0 ಬದಲು {ze} mm ತೋರಿಸುತ್ತದೆ. ಈ <b>ಶೂನ್ಯ ದೋಷವನ್ನು</b> ಕಳೆಯಬೇಕು: {shown} − ({ze}) = <b>{cor} mm</b>.",
  "sw.noZero":"ಮುಚ್ಚಿದಾಗ ಅದು ನಿಖರವಾಗಿ 0 ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಶೂನ್ಯ ದೋಷವಿಲ್ಲ: ಉತ್ತರ <b>{cor} mm</b>.",
  "sw.spread":"5 ಬಾರಿ ಅಳೆದರೆ ಸ್ವಲ್ಪ ಬೇರೆ ಬೇರೆ ಸಂಖ್ಯೆಗಳು ಬರುತ್ತವೆ. ಅವುಗಳ ಸರಾಸರಿ (ಶೂನ್ಯ ದೋಷ ಸರಿಪಡಿಸುವ ಮೊದಲು) {mean} mm, ಸುಮಾರು {dA} mm ಹೆಚ್ಚು ಕಡಿಮೆ.",
  "sw.steady":"5 ಬಾರಿ ಅಳೆದರೂ ಪ್ರತಿ ಬಾರಿ ಅದೇ ಸಂಖ್ಯೆ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಓದುಗಳು ತುಂಬಾ ಸ್ಥಿರವಾಗಿವೆ.",
  "sw.tryInst":"ಪ್ರಯತ್ನಿಸಿ: ಶೂನ್ಯ ದೋಷದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬಲ ಫಲಕದ ಕೆಳಗೆ ಸರಿಪಡಿಸಿದ ಓದು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ."
 }
},
kw:{
  en:{law:["broken ruler","handspan","hand span","standard unit","metre scale","meter stick","measuring tape","curved line","curved road","with a thread","base unit","vernier","caliper","calliper","screw gauge","micrometer","least count","zero error","significant figure","sig fig","accuracy and precision","relative error","absolute error","measurement error"],
    ex:{ruler:["ruler","eraser","broken ruler","handspan","eye position"],thread:["thread"],coin:["diameter of a coin","coin diameter"],wire:["wire thickness","thickness of a wire","diameter of a wire","wire diameter"],bangle:["bangle"],tablet:["tablet thickness","thickness of a tablet","medicine tablet"]},
    obj:{coin:["coin"],wire:["wire"],bangle:["bangle","bracelet"],tablet:["tablet","pill"]},
    param:{L:["size","diameter","thickness"]},
    mb:["broken ruler","handspan","hand span","standard unit","metre scale","meter stick","measuring tape","curved line","curved road","with a thread","base unit","vernier","caliper","calliper","screw gauge","micrometer","least count","zero error","significant figure","sig fig","accuracy and precision","relative error","absolute error"],zero:["zero error"]},
  es:{law:["regla rota","palmo","unidad estándar","cinta métrica","línea curva","camino curvo","con un hilo","unidades si","unidad básica","vernier","calibre","pie de rey","tornillo micrométrico","micrómetro","mínima lectura","error de cero","cifras significativas","exactitud","precisión","error relativo","error absoluto"],
    ex:{ruler:["regla","goma de borrar","palmo"],thread:["con un hilo","hilo"],coin:["diámetro de una moneda"],wire:["grosor de un alambre","diámetro del alambre"],bangle:["brazalete"],tablet:["grosor de una pastilla"]},
    obj:{coin:["moneda"],wire:["alambre"],bangle:["brazalete","pulsera"],tablet:["pastilla","tableta"]},
    param:{L:["diámetro","grosor","tamaño"]},
    mb:["regla rota","palmo","unidad estándar","cinta métrica","línea curva","camino curvo","con un hilo","unidades si","unidad básica","vernier","calibre","pie de rey","tornillo micrométrico","micrómetro","mínima lectura","error de cero","cifras significativas"],zero:["error de cero"]},
  hi:{law:["टूटे पैमाने","बित्ता","बालिश्त","मानक मात्रक","मीटर पैमाना","धागे से","मूल मात्रक","वर्नियर","पेंचमापी","स्क्रू गेज","अल्पतमांक","शून्यांक त्रुटि","शून्य त्रुटि","सार्थक अंक","यथार्थता","परिशुद्धता","सापेक्ष त्रुटि","निरपेक्ष त्रुटि"],
    ex:{ruler:["पैमाने","रबड़","बित्ता"],thread:["धागे से"],coin:["सिक्के का व्यास"],wire:["तार का व्यास","तार की मोटाई"],bangle:["चूड़ी"],tablet:["गोली की मोटाई"]},
    obj:{coin:["सिक्का","सिक्के"],wire:["तार"],bangle:["चूड़ी","कंगन"],tablet:["गोली","टैबलेट"]},
    param:{L:["व्यास","मोटाई"]},
    mb:["टूटे पैमाने","बित्ता","बालिश्त","मानक मात्रक","मीटर पैमाना","धागे से","मूल मात्रक","वर्नियर","पेंचमापी","स्क्रू गेज","अल्पतमांक","शून्यांक त्रुटि","शून्य त्रुटि","सार्थक अंक","परिशुद्धता"],zero:["शून्यांक त्रुटि","शून्य त्रुटि"]},
  te:{law:["విరిగిన స్కేలు","జాన","ప్రామాణిక ప్రమాణ","మీటరు స్కేలు","దారంతో","ప్రాథమిక ప్రమాణ","వెర్నియర్","స్క్రూ గేజ్","కనీసపు కొలత","శూన్య దోషం","సార్థక అంకె","ఖచ్చితత్వం","నిర్దుష్టత","సాపేక్ష దోషం","పరమ దోషం"],
    ex:{ruler:["స్కేలు","రబ్బరు","జాన"],thread:["దారంతో"],coin:["నాణెం వ్యాసం"],wire:["తీగ మందం","తీగ వ్యాసం"],bangle:["కడియం"],tablet:["మాత్ర మందం"]},
    obj:{coin:["నాణెం","నాణెపు","నాణేన్ని"],wire:["తీగ"],bangle:["కడియం","గాజుల"],tablet:["మాత్ర"]},
    param:{L:["వ్యాసం","మందం"]},
    mb:["విరిగిన స్కేలు","జాన","ప్రామాణిక ప్రమాణ","మీటరు స్కేలు","దారంతో","ప్రాథమిక ప్రమాణ","వెర్నియర్","స్క్రూ గేజ్","కనీసపు కొలత","శూన్య దోషం","సార్థక అంకె","నిర్దుష్టత"],zero:["శూన్య దోషం"]},
  ta:{law:["உடைந்த அளவுகோல","சாண்","திட்ட அலகு","மீட்டர் அளவுகோல","நூலால்","அடிப்படை அலகு","வெர்னியர்","திருகு அளவி","மீச்சிற்றளவு","சுழிப் பிழை","முக்கிய எண்ணுரு","துல்லியம்","நுட்பம்","ஒப்புப் பிழை","தனிப் பிழை"],
    ex:{ruler:["அளவுகோல","அழிப்பான","சாண்"],thread:["நூலால்"],coin:["நாணயத்தின் விட்டம்"],wire:["கம்பியின் தடிமன்","கம்பியின் விட்டம்"],bangle:["வளையல்"],tablet:["மாத்திரையின் தடிமன்"]},
    obj:{coin:["நாணய"],wire:["கம்பி"],bangle:["வளையல்"],tablet:["மாத்திரை"]},
    param:{L:["விட்டம்","தடிமன்"]},
    mb:["உடைந்த அளவுகோல","சாண்","திட்ட அலகு","மீட்டர் அளவுகோல","நூலால்","அடிப்படை அலகு","வெர்னியர்","திருகு அளவி","மீச்சிற்றளவு","சுழிப் பிழை","முக்கிய எண்ணுரு"],zero:["சுழிப் பிழை"]},
  kn:{law:["ಮುರಿದ ಅಳತೆಪಟ್ಟಿ","ಗೇಣು","ಪ್ರಮಾಣಿತ ಏಕಮಾನ","ಮೀಟರ್ ಪಟ್ಟಿ","ದಾರದಿಂದ","ಮೂಲ ಏಕಮಾನ","ವರ್ನಿಯರ್","ಸ್ಕ್ರೂ ಗೇಜ್","ಕನಿಷ್ಠ ಎಣಿಕೆ","ಶೂನ್ಯ ದೋಷ","ಮಹತ್ವದ ಅಂಕಿ","ನಿಖರತೆ","ಸೂಕ್ಷ್ಮತೆ","ಸಾಪೇಕ್ಷ ದೋಷ","ನಿರಪೇಕ್ಷ ದೋಷ"],
    ex:{ruler:["ಅಳತೆಪಟ್ಟಿ","ರಬ್ಬರ","ಗೇಣು"],thread:["ದಾರದಿಂದ"],coin:["ನಾಣ್ಯದ ವ್ಯಾಸ"],wire:["ತಂತಿಯ ದಪ್ಪ","ತಂತಿಯ ವ್ಯಾಸ"],bangle:["ಬಳೆ"],tablet:["ಮಾತ್ರೆಯ ದಪ್ಪ"]},
    obj:{coin:["ನಾಣ್ಯ"],wire:["ತಂತಿ"],bangle:["ಬಳೆ"],tablet:["ಮಾತ್ರೆ"]},
    param:{L:["ವ್ಯಾಸ","ದಪ್ಪ"]},
    mb:["ಮುರಿದ ಅಳತೆಪಟ್ಟಿ","ಗೇಣು","ಪ್ರಮಾಣಿತ ಏಕಮಾನ","ಮೀಟರ್ ಪಟ್ಟಿ","ದಾರದಿಂದ","ಮೂಲ ಏಕಮಾನ","ವರ್ನಿಯರ್","ಸ್ಕ್ರೂ ಗೇಜ್","ಕನಿಷ್ಠ ಎಣಿಕೆ","ಶೂನ್ಯ ದೋಷ","ಮಹತ್ವದ ಅಂಕಿ"],zero:["ಶೂನ್ಯ ದೋಷ"]}
}
});
})(window.TB);
