// Angles & Parallel Lines — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='angles', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const PAIRS=['vo','co','alt','ci'];   // highlighted in turn on the parallel-line scenes
TB.topic({
id:ID, subj:'math', ord:44, short:"a + b = 180°",
hint:["angle"],
// transversal / corresponding / alternate / vertically opposite / clock hands / scissors: this topic (not trig, proj or circle)
route:[{kw:'agw',s:8}],
formula:'θ + (180° − θ) = 180°',
params:{ th:{l:'p.th',u:'°',min:5,max:175,step:1,kind:'angle'} },
examples:[
  {id:'rail',set:{th:60},v:'par'},
  {id:'clock',set:{th:120},v:'clock'},
  {id:'ladder',set:{th:65},v:'par'},
  {id:'scissors',set:{th:40},v:'x'},
  {id:'protractor',set:{th:50},v:'basic'},
  {id:'corner',set:{th:35},v:'comp'},
  {id:'fence',set:{th:70},v:'np'}
],
calc(p){ const th=p.th; return {th,s:180-th,rf:360-th,w:90-th,kind:th<90?'acute':th===90?'right':'obtuse',th8:th+8}; },
vals(p,r,ex){ const d=v=>fmt(v)+'°'; const out=[[tx('v.th'),d(r.th)],[tx('v.vo'),d(r.th)],[tx('v.lp'),d(r.s)]];
  if(ex.v==='par') out.push([tx('v.co'),d(r.th)],[tx('v.alt'),d(r.th)],[tx('v.ci'),d(r.s)]);
  if(ex.v==='clock') out.push([tx('v.rf'),d(r.rf)]);
  if(ex.id==='ladder'&&r.th<90) out.push([tx('v.wall'),d(r.w)]);
  if(ex.v==='basic') out.push([tx('v.kind'),tx('k.'+r.kind)],[tx('v.rf'),d(r.rf)]);
  if(ex.v==='comp') out.push([tx('v.comp'),r.th<90?d(r.w):'—']);
  if(ex.v==='np') out.push([tx('v.co'),d(r.th)],[tx('v.co2'),d(r.th8)]);
  return out; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), d=v=>fmt(v)+'°', th=d(r.th), s=d(r.s), kind=S(r.kind==='acute'?'kAc':r.kind==='right'?'kRt':'kOb');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={a:fmt(r.th),b:fmt(r.s),th,s,w:d(r.w),rf:d(r.rf),kind,t8:d(r.th8),a8:fmt(r.th8)};
  if(ex.v==='par'){
    out.push(S(ex.id==='rail'?'rail0':'lad0',v));
    out.push(S('par1'));
    out.push(S('par2',v)+' '+(r.th===90?S('par2r'):S('par2g',v)));
    out.push(S(ex.id==='ladder'?'par3l':'par3',v));
    if(ex.id==='ladder') out.push(r.th<90?S('ladW',v):r.th===90?S('lad90'):S('ladO',v));
    out.push(S('parTry')); }
  else if(ex.v==='clock'){
    out.push(S('cl0',v)); out.push(S('cl1')); out.push(S('cl2',v)); out.push(S('cl3',v)); out.push(S('clTry')); }
  else if(ex.v==='x'){
    out.push(S('x0',v)); out.push(S('x1')); out.push(S('x2',v)); out.push(S('x3',v)); out.push(S('xTry')); }
  else if(ex.v==='basic'){
    out.push(S('b0',v)); out.push(S('b1')); out.push(S('b2',v)); out.push(S('b3',v)); out.push(S('bTry')); }
  else if(ex.v==='comp'){
    out.push(S('c0',v)); out.push(S('c1'));
    if(r.th<90) out.push(S('c2',v));
    else out.push(S(r.th===90?'c2r':'c2o',v));
    out.push(S('cTry')); }
  else {
    out.push(S('f0',v)); out.push(S('f1'));
    out.push(S('f2',v)+(r.th8>=180?' '+S('f2x'):''));
    out.push(S('f3')); out.push(S('fTry')); }
  return out; },
talk(p,r,ex){ const o={th:fmt(r.th),s:fmt(r.s),rf:fmt(r.rf),w:fmt(r.w),kind:tx('k.'+r.kind),th8:fmt(r.th8)};
  if(ex.v==='basic') return [tx('t1b',o),tx('t2b',o),tx('t3b',o),tx('t4.protractor',o)];
  if(ex.v==='comp') return [tx(r.th<90?'t1c':'t1cx',o),tx('t2c',o),tx('t3c',o),tx('t4.corner',o)];
  if(ex.v==='np') return [tx('t1n',o),tx('t2n',o),tx('t3n',o),tx('t4.fence',o)];
  return [tx(ex.v==='par'?'t1p':'t1x',o),tx('t2',o),tx(ex.v==='par'?'t3p':'t3x',o),tx('t4.'+ex.id+(ex.id==='ladder'&&r.th>=90?'2':''),o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const fin=t>=999, th=r.th*RAD, hl=fin?-1:Math.floor((t%8.8)/2.2), grow=fin?1:clamp((t%8.8)/1.2,0,1);
  c.save();
  const deg=v=>fmt(v)+'°';
  const wedge=(P,a0,a1,rad,col,on,txt)=>{ c.save(); if(on){ c.globalAlpha=0.45; c.fillStyle=col; c.beginPath(); c.moveTo(P.x,P.y); c.arc(P.x,P.y,rad*grow+8,a0,a1); c.closePath(); c.fill(); c.globalAlpha=1; }
    c.strokeStyle=on?col:THEME.muted; c.lineWidth=on?3:1.5; c.beginPath(); c.arc(P.x,P.y,rad,a0,a1); c.stroke(); c.restore();
    const m=(a0+a1)/2, d=rad+20+Math.max(0,22-Math.abs(a1-a0)*30); label(c,txt,P.x+Math.cos(m)*d,P.y+Math.sin(m)*d,on?THEME.gold:THEME.ink,15); };
  let lines=[], pairName='';
  if(ex.v==='par'){
    // two parallel lines (rails / ground + shelf) crossed by a transversal (road / ladder)
    const g=clamp(250*Math.abs(Math.tan(th)),40,150), yA=290-g/2, yB=290+g/2, sh=g*Math.cos(th)/Math.sin(th), P1={x:320+sh/2,y:yA}, P2={x:320-sh/2,y:yB};
    const dx=Math.cos(th), dy=-Math.sin(th), ext=110;
    if(ex.id==='rail'){ c.fillStyle='#6d4c41'; for(let x=40;x<=600;x+=22){ c.fillRect(x,yA-6,8,g+12); }
      c.strokeStyle='#90a4ae'; c.lineWidth=7; c.beginPath(); c.moveTo(30,yA); c.lineTo(610,yA); c.moveTo(30,yB); c.lineTo(610,yB); c.stroke();
      c.strokeStyle='rgba(120,120,120,0.75)'; c.lineWidth=44; c.beginPath(); c.moveTo(P2.x-dx*ext,P2.y-dy*ext); c.lineTo(P1.x+dx*ext,P1.y+dy*ext); c.stroke();
      c.strokeStyle='#fff'; c.lineWidth=3; c.setLineDash([14,12]); c.lineDashOffset=-t*30; c.beginPath(); c.moveTo(P2.x-dx*ext,P2.y-dy*ext); c.lineTo(P1.x+dx*ext,P1.y+dy*ext); c.stroke(); c.setLineDash([]);
      label(c,'🚗',P1.x+dx*(ext-30)*((t*0.3)%1),P1.y+dy*(ext-30)*((t*0.3)%1),THEME.ink,20); }
    else { c.fillStyle='#7cb342'; c.fillRect(0,yB,620,H-yB); c.fillStyle='#8d6e63'; c.fillRect(30,yA-5,580,10);
      const top={x:P1.x+dx*ext,y:P1.y+dy*ext}; if(r.th<90){ c.fillStyle='#bdbdbd'; c.fillRect(top.x,40,26,yB-40); }
      const nx=-dy*9, ny=dx*9, foot={x:P2.x,y:P2.y}; c.strokeStyle='#e0a050'; c.lineWidth=5; c.beginPath(); c.moveTo(foot.x+nx,foot.y+ny); c.lineTo(top.x+nx,top.y+ny); c.moveTo(foot.x-nx,foot.y-ny); c.lineTo(top.x-nx,top.y-ny); c.stroke();
      const L=Math.hypot(top.x-foot.x,top.y-foot.y); c.lineWidth=3; c.beginPath(); for(let s=18;s<L;s+=24){ const x=foot.x+dx*s, y=foot.y+dy*s; c.moveTo(x+nx,y+ny); c.lineTo(x-nx,y-ny); } c.stroke();
      if(r.th<90){ const q=top; c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.arc(q.x,q.y,30,Math.PI/2,Math.PI/2+(90-r.th)*RAD); c.stroke(); label(c,deg(r.w),q.x+62,q.y+24,THEME.vel,15); } }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(30,yA); c.lineTo(610,yA); c.moveTo(30,yB); c.lineTo(610,yB); c.moveTo(P2.x-dx*ext,P2.y-dy*ext); c.lineTo(P1.x+dx*ext,P1.y+dy*ext); c.stroke();
    // parallel marks
    [yA,yB].forEach(y=>{ c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(70,y-8); c.lineTo(80,y); c.lineTo(70,y+8); c.stroke(); });
    const up=-th, dn=Math.PI-th, on=(k)=>hl>=0&&[[1,3],[1,5],[3,5],[4,5]][hl].includes(k);
    [[P1,0],[P2,4]].forEach(([P,o])=>{ wedge(P,up,0,30,THEME.force,on(o+1),deg(r.th)); wedge(P,-Math.PI,up,30,THEME.vel,on(o+2),deg(r.s)); wedge(P,dn,Math.PI,30,THEME.force,on(o+3),deg(r.th)); wedge(P,0,dn,30,THEME.vel,on(o+4),deg(r.s)); });
    lines=[tx('c.vo')+': '+deg(r.th)+' = '+deg(r.th),tx('c.co')+': '+deg(r.th)+' = '+deg(r.th),tx('c.alt')+': '+deg(r.th)+' = '+deg(r.th),tx('c.ci')+': '+deg(r.th)+' + '+deg(r.s)+' = 180°'];
    pairName=hl>=0?tx('c.'+PAIRS[hl]):tx('c.all'); }
  else if(ex.v==='clock'){
    const O={x:320,y:290}, R=180; c.fillStyle='#fffdf5'; c.beginPath(); c.arc(O.x,O.y,R,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=8; c.stroke();
    c.fillStyle='#333'; c.font='800 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
    for(let h=1;h<=12;h++){ const a=h*30*RAD-Math.PI/2; c.fillText(String(h),O.x+Math.cos(a)*(R-28),O.y+Math.sin(a)*(R-28)); }
    const aM=-Math.PI/2, aH=-Math.PI/2+th, k=hl;   // minute hand on 12, hour hand θ clockwise from it
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([7,6]); c.beginPath(); c.moveTo(O.x,O.y); c.lineTo(O.x-Math.cos(aH)*(R-40),O.y-Math.sin(aH)*(R-40)); c.stroke(); c.setLineDash([]);
    const sel=fin?0:k%3;
    c.save(); c.globalAlpha=0.35; c.fillStyle=[THEME.force,THEME.vel,THEME.good][sel]; c.beginPath(); c.moveTo(O.x,O.y);
    if(sel===0) c.arc(O.x,O.y,60*grow+10,aM,aH); else if(sel===1) c.arc(O.x,O.y,60*grow+10,aH,aM+2*Math.PI); else c.arc(O.x,O.y,60*grow+10,aH-Math.PI,aM,true); c.closePath(); c.fill(); c.restore();
    c.strokeStyle='#222'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); c.moveTo(O.x,O.y); c.lineTo(O.x+Math.cos(aM)*(R-40),O.y+Math.sin(aM)*(R-40)); c.stroke();
    c.lineWidth=10; c.beginPath(); c.moveTo(O.x,O.y); c.lineTo(O.x+Math.cos(aH)*(R-80),O.y+Math.sin(aH)*(R-80)); c.stroke(); c.fillStyle='#222'; c.beginPath(); c.arc(O.x,O.y,9,0,7); c.fill();
    const m0=(aM+aH)/2; label(c,'θ = '+deg(r.th),O.x+Math.cos(m0)*95,O.y+Math.sin(m0)*95,THEME.force,16);
    label(c,deg(r.rf),O.x-Math.cos(m0)*100,O.y-Math.sin(m0)*100,THEME.vel,15);
    lines=['θ = '+deg(r.th),tx('c.rf')+': 360° − '+deg(r.th)+' = '+deg(r.rf),tx('c.lp')+': 180° − '+deg(r.th)+' = '+deg(r.s)];
    pairName=fin?tx('c.all'):tx(['c.th','c.rf','c.lp'][sel]); }
  else if(ex.v==='basic'){
    // the words of geometry: point, segment, ray, line
    const y0=84; c.strokeStyle=THEME.ink; c.lineWidth=3; c.fillStyle=THEME.gold;
    c.beginPath(); c.arc(70,y0,6,0,7); c.fill(); label(c,tx('c.point'),70,y0+30,THEME.muted,14);
    c.beginPath(); c.moveTo(140,y0); c.lineTo(250,y0); c.stroke(); [140,250].forEach(x=>{ c.beginPath(); c.arc(x,y0,5,0,7); c.fill(); }); label(c,tx('c.seg'),195,y0+30,THEME.muted,14);
    c.beginPath(); c.arc(300,y0,5,0,7); c.fill(); arrow(c,300,y0,420,y0,THEME.ink,'',3); label(c,tx('c.ray'),360,y0+30,THEME.muted,14);
    arrow(c,530,y0,470,y0,THEME.ink,'',3); arrow(c,530,y0,600,y0,THEME.ink,'',3); label(c,tx('c.line'),535,y0+30,THEME.muted,14);
    // a protractor on the vertex B; arm BC sweeps round from BA
    const B={x:300,y:440}, R=190, sw=fin?1:clamp((t%8)/3,0,1), a=-th*sw;
    c.fillStyle='rgba(255,235,150,0.22)'; c.beginPath(); c.arc(B.x,B.y,R,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
    c.lineWidth=1.5; c.beginPath(); for(let d=0;d<=180;d+=10){ const aa=-d*RAD, r0=d%30?R-12:R-22; c.moveTo(B.x+Math.cos(aa)*r0,B.y+Math.sin(aa)*r0); c.lineTo(B.x+Math.cos(aa)*R,B.y+Math.sin(aa)*R); } c.stroke();
    c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle';
    for(let d=0;d<=180;d+=30){ const aa=-d*RAD; c.fillStyle=THEME.ink; c.fillText(String(d),B.x+Math.cos(aa)*(R-36),B.y+Math.sin(aa)*(R-36)); c.fillStyle=THEME.muted; c.fillText(String(180-d),B.x+Math.cos(aa)*(R-56),B.y+Math.sin(aa)*(R-56)); }
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.arc(B.x,B.y,34,0,2*Math.PI-th*sw); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(B.x,B.y); c.lineTo(B.x+R+40,B.y); c.moveTo(B.x,B.y); c.lineTo(B.x+Math.cos(a)*(R+40),B.y+Math.sin(a)*(R+40)); c.stroke();
    c.fillStyle=THEME.force; c.globalAlpha=0.4; c.beginPath(); c.moveTo(B.x,B.y); c.arc(B.x,B.y,60,a,0); c.closePath(); c.fill(); c.globalAlpha=1;
    label(c,'B',B.x-16,B.y+16,THEME.gold,16); label(c,'A',B.x+R+52,B.y,THEME.gold,16); label(c,'C',B.x+Math.cos(a)*(R+56),B.y+Math.sin(a)*(R+56),THEME.gold,16);
    label(c,fmt(r.th*sw)+'°',B.x+Math.cos(a/2)*92,B.y+Math.sin(a/2)*92,THEME.force,16); label(c,tx('c.vertex'),B.x-70,B.y-14,THEME.muted,13);
    lines=['∠A⁠B⁠C = '+deg(r.th),tx('v.kind')+': '+tx('k.'+r.kind),tx('c.rf')+': 360° − '+deg(r.th)+' = '+deg(r.rf)];
    pairName=tx('k.'+r.kind); }
  else if(ex.v==='comp'){
    // wall and shelf are perpendicular; the bracket splits the right angle
    const O={x:200,y:440}; c.fillStyle='#8d6e63'; c.fillRect(O.x-22,70,22,O.y-60); c.fillStyle='#a1887f'; c.fillRect(O.x,O.y,420,14);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(O.x,70); c.lineTo(O.x,O.y); c.lineTo(620,O.y); c.stroke();
    c.strokeStyle=THEME.good; c.lineWidth=2; c.strokeRect(O.x,O.y-18,18,18); label(c,'90°',O.x+40,O.y-60,THEME.good,14);
    const L=330, a=-th*(fin?1:clamp((t%8.8)/1.5,0,1)); c.strokeStyle='#ef6c00'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(O.x,O.y); c.lineTo(O.x+Math.cos(a)*L,O.y+Math.sin(a)*L); c.stroke();
    const sel=fin?-1:hl%2;
    wedge(O,-th,0,70,THEME.force,sel===0,deg(r.th));
    if(r.th<90) wedge(O,-Math.PI/2,-th,52,THEME.vel,sel===1,deg(r.w)); else wedge(O,-Math.PI,-th,52,THEME.vel,sel===1,deg(r.s));
    lines=[tx('c.perp')+': 90°',r.th<90?deg(r.th)+' + '+deg(r.w)+' = 90°':deg(r.th)+' + '+deg(r.s)+' = 180°'];
    pairName=r.th<90?tx('c.comp'):tx('c.lp'); }
  else if(ex.v==='np'){
    // two fences that look parallel but are 8° apart: corresponding angles differ, so they meet
    const yA=190, d8=8*RAD, t8=Math.tan(d8), y2=x=>380+t8*(x-320);
    const post=(x,y)=>{ c.fillStyle='#795548'; c.fillRect(x-4,y-26,8,30); };
    for(let x=50;x<=600;x+=50){ post(x,yA); post(x,y2(x)); }
    c.strokeStyle='#a1887f'; c.lineWidth=4; c.beginPath(); c.moveTo(30,yA); c.lineTo(610,yA); c.moveTo(30,y2(30)); c.lineTo(610,y2(610)); c.stroke();
    const P1={x:330,y:yA}, dx=Math.cos(th), dy=-Math.sin(th), sLen=(y2(P1.x)-yA)/(Math.sin(th)+t8*Math.cos(th)), P2={x:P1.x-dx*sLen,y:P1.y-dy*sLen};
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(P2.x-dx*90,P2.y-dy*90); c.lineTo(P1.x+dx*110,P1.y+dy*110); c.stroke();
    const sel=fin?-1:hl%2;
    wedge(P1,-th,0,34,THEME.force,sel!==1,deg(r.th)); wedge(P2,-th,d8,34,THEME.vel,sel!==0,deg(r.th8));
    arrow(c,140,yA+70,50,yA+90,THEME.muted,'',3); label(c,tx('c.notpar'),150,yA+110,THEME.force,15);
    lines=[tx('c.co')+': '+deg(r.th)+' ≠ '+deg(r.th8),tx('c.notpar')];
    pairName=tx('c.notpar'); }
  else {
    // scissors: two blades crossing at the pivot
    const O={x:320,y:290}, a1=-th/2, a2=th/2, Lb=250, Lh=150;
    [[a1,'#b0bec5','#e53935'],[a2,'#cfd8dc','#1e88e5']].forEach(([a,bc,hc])=>{ const ux=Math.cos(a), uy=Math.sin(a), nx=-uy, ny=ux;
      c.fillStyle=bc; c.beginPath(); c.moveTo(O.x+nx*10,O.y+ny*10); c.lineTo(O.x+ux*Lb,O.y+uy*Lb); c.lineTo(O.x-nx*10,O.y-ny*10); c.closePath(); c.fill();
      c.strokeStyle=hc; c.lineWidth=10; c.beginPath(); c.moveTo(O.x,O.y); c.lineTo(O.x-ux*(Lh-40),O.y-uy*(Lh-40)); c.stroke(); c.beginPath(); c.ellipse(O.x-ux*Lh,O.y-uy*Lh,34,22,a,0,7); c.stroke(); });
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(O.x,O.y,7,0,7); c.fill();
    const sel=fin?-1:hl%2; // 0: vertically opposite pair, 1: angles on a straight line
    wedge(O,a1,a2,46,THEME.force,sel===0,deg(r.th)); wedge(O,Math.PI+a1,Math.PI+a2,46,THEME.force,sel===0,deg(r.th));
    wedge(O,a2,Math.PI+a1,46,THEME.vel,sel===1,deg(r.s)); wedge(O,Math.PI+a2,2*Math.PI+a1,46,THEME.vel,false,deg(r.s));
    lines=[tx('c.vo')+': '+deg(r.th)+' = '+deg(r.th),tx('c.lp')+': '+deg(r.th)+' + '+deg(r.s)+' = 180°',tx('c.pt')+': 2 × '+deg(r.th)+' + 2 × '+deg(r.s)+' = 360°'];
    pairName=sel<0?tx('c.all'):tx(sel===0?'c.vo':'c.lp'); }
  readout(c,lines,640,24);
  label(c,pairName,790,330,THEME.gold,20);
  label(c,exName(this,ex),790,400,THEME.muted,15);
  c.restore();
},
problems(p,r,ex){
  const o={th:fmt(r.th),s:fmt(r.s),rf:fmt(r.rf),w:fmt(r.w),kind:tx('k.'+r.kind),th8:fmt(r.th8)}, par=ex.v==='par';
  let cur={from:true,q:tx(par?'q1p':'q1x',o),steps:par?[tx('s1a',o),tx('s1b',o)]:[tx('s1c',o),tx('s1d',o)],ans:tx(par?'a1p':'a1x',o)};
  if(ex.v==='basic') cur={from:true,q:tx('q1b',o),steps:[tx('s1e'),tx('k.'+r.kind)+' ('+o.th+'°)',tx('s1f',o)],ans:tx('a1b',o)};
  else if(ex.v==='comp') cur=r.th<90?{from:true,q:tx('q1c',o),steps:[tx('s1g'),'90° − '+o.th+'° = '+o.w+'°'],ans:tx('a1c',o)}:{from:true,q:tx('q1cx',o),steps:[tx('s1h'),'180° − '+o.th+'° = '+o.s+'°'],ans:tx('a1cx',o)};
  else if(ex.v==='np') cur={from:true,q:tx('q1n',o),steps:[tx('s1i'),o.th+'° ≠ '+o.th8+'°'],ans:tx('a1n',o)};
  const a2=rint(25,155,5);
  const q2={q:tx('q2',{a:a2}),steps:[tx('s2a'),`180° − ${a2}° = ${180-a2}°`],ans:`${180-a2}°`};
  const x3=rint(30,50), r3=pick([-20,-15,-10,-5,5,10,15,20]), p3=180-3*x3-r3, e2=`2x ${r3<0?'−':'+'} ${Math.abs(r3)}`;
  const q3={q:tx('q3',{e1:`x + ${p3}`,e2}),steps:[`(x + ${p3}) + (${e2}) = 180`,`3x = ${180-p3-r3} → x = ${x3}`],ans:`x = ${x3}: ${x3+p3}° ${tx('and')} ${2*x3+r3}°`};
  const h4=pick([1,2,3,4,5,7,8,9,10,11]), a4=Math.min(30*h4,360-30*h4);
  const q4={q:tx('q4',{h:h4}),steps:[tx('s4a'),30*h4>180?`${h4} × 30° = ${30*h4}° → 360° − ${30*h4}° = ${a4}°`:`${h4} × 30° = ${a4}°`],ans:`${a4}°`};
  const a5=rint(10,80,5); const q5={q:tx('q5',{a:a5}),steps:[tx('s5a'),'90° − '+a5+'° = '+(90-a5)+'°'],ans:(90-a5)+'°'};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const raw=x.raw;
  const an=x.byKind('angle'); if(an[0]){ setP('th',an[0].v); an[0].kind='used'; return; }
  const m=raw.match(/(\d{1,2})\s*[:.]\s*(\d{2})(?!\d)/)||raw.match(/(\d{1,2})\s*(?:o'?\s?clock|baje|बजे|గంట|மணி|ಗಂಟೆ|en punto)/i);
  if(m){ const h=+m[1]%12, mi=m[2]&&/^\d{2}$/.test(m[2])?+m[2]:0; let a=Math.abs(30*h-5.5*mi)%360; if(a>180) a=360-a;
    nums.forEach(n=>{ if(n.at>=m.index&&n.at<m.index+m[0].length) n.kind='used'; });
    setP('th',a,tx('und.clock',{t:h+':'+String(mi).padStart(2,'0'),v:fmt(a)})); return; }
  const b=nums.find(n=>!n.kind&&n.v>=5&&n.v<=175); if(b){ setP('th',b.v); b.kind='used'; } },
tests:[
  ["en","a road crosses two parallel railway lines at 60°: corresponding and alternate angles","rail",{"th":60}],
  ["en","angle between the hands of a clock at 4:00","clock",{"th":120}],
  ["en","ladder crosses the ground and a parallel shelf at 65°: co-interior angles","ladder",{"th":65}],
  ["en","scissors open at 40°: vertically opposite angles","scissors",{"th":40}],
  ["en","transversal at 75 degrees to two parallel lines","scissors",{"th":75}],
  ["es","una carretera cruza dos vías de tren paralelas a 60°: ángulos correspondientes","rail",{"th":60}],
  ["es","ángulo entre las manecillas del reloj a las 4:00","clock",{"th":120}],
  ["hi","कैंची 40° पर खुली है: शीर्षाभिमुख कोण","scissors",{"th":40}],
  ["hi","दो समांतर रेल पटरियों को सड़क 60° पर काटती है: संगत कोण","rail",{"th":60}],
  ["te","4:00 కి గడియారం ముళ్ల మధ్య కోణం","clock",{"th":120}],
  ["ta","இணைகோடுகளான தரையையும் அலமாரியையும் ஏணி 65° இல் வெட்டுகிறது: ஒத்த கோணங்கள்","ladder",{"th":65}],
  ["kn","ಕತ್ತರಿಯ ಅಲಗುಗಳು 40° ತೆರೆದಿವೆ: ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು","scissors",{"th":40}],
  ["en", "name the angle on the protractor: 50°, acute or obtuse? vertex and arms", "protractor", {"th": 50}],
  ["en", "shelf bracket against a wall: perpendicular, one part is 35°, complementary angle", "corner", {"th": 35}],
  ["en", "are the lines parallel? two fences cut by a transversal at 70°", "fence", {"th": 70}],
  ["es", "transportador: un ángulo de 120°, ¿agudo u obtuso?", "protractor", {"th": 120}],
  ["es", "escuadra de estante: perpendicular, una parte mide 25°, complementarios", "corner", {"th": 25}],
  ["es", "dos vallas cortadas por una secante a 60°: ¿son paralelas?", "fence", {"th": 60}],
  ["hi", "चाँदा: 130° का कोण न्यून है या अधिक कोण?", "protractor", {"th": 130}],
  ["hi", "दीवार पर ताक का ब्रैकेट: लंब, एक भाग 40°, पूरक कोण", "corner", {"th": 40}],
  ["hi", "दो बाड़ 75° पर तिर्यक रेखा से कटती हैं: समांतर नहीं?", "fence", {"th": 75}],
  ["te", "కోణమానిని: 70° అల్ప కోణమా అధిక కోణమా?", "protractor", {"th": 70}],
  ["te", "గోడపై అలమర బ్రాకెట్: లంబ, ఒక భాగం 30°, పూరక కోణం", "corner", {"th": 30}],
  ["te", "రెండు కంచెలను తిర్యగ్రేఖ 65° వద్ద ఖండిస్తుంది", "fence", {"th": 65}],
  ["ta", "கோணமானி: 100° குறுங்கோணமா விரிகோணமா?", "protractor", {"th": 100}],
  ["ta", "சுவரில் அலமாரித் தாங்கி: செங்குத்து, ஒரு பகுதி 20°, நிரப்புக் கோணம்", "corner", {"th": 20}],
  ["ta", "இரு வேலிகளை 55° இல் குறுக்குவெட்டி வெட்டுகிறது: இணையல்லவா?", "fence", {"th": 55}],
  ["kn", "ಕೋನಮಾಪಕ: 150° ಲಘುಕೋನವೇ ವಿಶಾಲಕೋನವೇ?", "protractor", {"th": 150}],
  ["kn", "ಗೋಡೆಯ ಕಪಾಟಿನ ಆಧಾರ: ಲಂಬ, ಒಂದು ಭಾಗ 45°, ಪೂರಕ ಕೋನ", "corner", {"th": 45}],
  ["kn", "ಎರಡು ಬೇಲಿಗಳನ್ನು ಛೇದಕ 80° ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ", "fence", {"th": 80}]
],
i18n:{
 en:{
  "sw.kAc":"<b>acute</b> (less than a right angle, 90°)","sw.kRt":"a <b>right angle</b> (exactly 90°, like a book corner)","sw.kOb":"<b>obtuse</b> (between 90° and 180°)","sw.rail0":"A straight road crosses two railway rails, which are <b>parallel</b> (always the same distance apart, never meeting). It meets each rail at {a}° (degrees; a full turn is 360°).","sw.lad0":"A ladder leans across the ground and a shelf, which are <b>parallel</b> (always the same distance apart). It meets each at {a}° (degrees; a full turn is 360°).","sw.par1":"Two angles side by side on a straight line always add to <b>180°</b> (a half turn). And a line crossing parallel lines makes the <b>same angles</b> at both crossings.","sw.par2":"Next to the pink {th} is a blue angle: 180 − {a} = <b>{s}</b>.","sw.par2r":"So all 8 angles are right angles.","sw.par2g":"So all 8 angles are either {th} or {s}.","sw.par3l":"Matching corners at the two crossings (corresponding angles) are equal; so are the \"Z\" pair (alternate angles).","sw.par3":"Matching corners at the two crossings (corresponding angles) are equal, and so are the \"Z\" pair (alternate angles). The two inside angles on the same side add to 180°: {a} + {b} = 180.","sw.ladW":"With the upright wall the ladder makes 90 − {a} = <b>{w}</b>, because ground and wall meet at a right angle.","sw.lad90":"At 90° the ladder stands straight up, flat against the wall.","sw.ladO":"At {th} the ladder leans the other way, so the angle on its other side is {s}.","sw.parTry":"Try it: move the angle slider. Every pink angle changes together, and the blue ones change the other way.","sw.cl0":"The two hands of a clock open to {a}° (degrees; a full turn is 360°).","sw.cl1":"A full turn round a point is <b>360°</b>. So the angle between the hands one way plus the angle the other way always makes 360°.","sw.cl2":"The big angle the other way round (the <b>reflex</b> angle, more than 180°) is 360 − {a} = <b>{rf}</b>.","sw.cl3":"The small angle {th} is {kind}.","sw.clTry":"Try it: move the slider to 90 and see the hands make a right angle, like at 3 o'clock.","sw.x0":"The two blades of open scissors cross like an X, making a pink angle of {a}° (degrees; a full turn is 360°).","sw.x1":"Two angles side by side on a straight line add to <b>180°</b> (a half turn). The angle straight across the crossing point (vertically opposite) is always <b>equal</b>.","sw.x2":"Next to the pink {th}: 180 − {a} = <b>{s}</b> (blue). Across from it: another {th}.","sw.x3":"All four together: {a} + {b} + {a} + {b} = 360, a full turn.","sw.xTry":"Try it: open the scissors wider with the slider: the pink angle grows, the blue one shrinks, and they still add to 180°.","sw.b0":"Two arms (rays: straight lines going on from one point) start at corner B, the <b>vertex</b>. A protractor measures the angle between them: {a}° (degrees; a full turn is 360°).","sw.b1":"We name angles by size: under 90° is acute, exactly 90° is right, between 90° and 180° is obtuse, and more than 180° is reflex.","sw.b2":"This angle, {th}, is {kind}.","sw.b3":"Going the other way round the vertex gives the reflex angle: 360 − {a} = <b>{rf}</b>.","sw.bTry":"Try it: move the slider across 90 and watch the name of the pink angle change.","sw.c0":"A shelf meets a wall at a right angle (90°, like a book corner). A slanted bracket makes {a}° (degrees; a full turn is 360°) with the shelf.","sw.c1":"Lines that meet at 90° are <b>perpendicular</b>. Two angles that add to 90° are <b>complementary</b>; two that add to 180° are supplementary.","sw.c2":"The bracket splits the 90° corner, so the other part is 90 − {a} = <b>{w}</b>. {th} and {w} are complementary.","sw.c2r":"{th} is already the whole right angle, so it has <b>no complement</b> (nothing positive adds to make 90°). Its supplement is 180 − {a} = {s}.","sw.c2o":"{th} is more than 90°, so it has <b>no complement</b> (nothing positive adds to make 90°). Its supplement is 180 − {a} = {s}.","sw.cTry":"Try it: move the slider and watch the pink and blue parts of the corner share the green 90°.","sw.f0":"A straight line (a transversal) crosses two fences. It meets the first at {th} and the second at {t8}.","sw.f1":"Lines are <b>parallel</b> (never meet) only if a crossing line makes the <b>same angle</b> at both of them.","sw.f2":"Here {th} and {t8} are different ({a8} − {a} = 8), so the fences are <b>not parallel</b>: far enough along, they meet.","sw.f2x":"(Careful: an angle at a crossing must be under 180°, so the second angle here is not possible; use a smaller angle.)","sw.f3":"Builders check rails and fences this way: equal angles at both crossings mean truly parallel.","sw.fTry":"Try it: move the slider. The two angles always differ by 8°, so the fences never become parallel.",
  "name":"Angles & Parallel Lines",
  "fsub":"angles on a straight line add to 180°; vertically opposite angles are equal; with parallel lines, corresponding and alternate angles are equal and co-interior angles add to 180°",
  "idea":"A line crossing two parallel lines makes the same angles at both crossings, so 8 angles come in just two sizes: θ and 180° − θ.",
  "p.th":"angle θ",
  "ex.rail":"🛤️ Road across railway tracks","ex.clock":"🕓 Clock hands","ex.ladder":"🪜 Ladder across ground and shelf","ex.scissors":"✂️ Open scissors",
  "v.th":"θ","v.vo":"vertically opposite","v.lp":"on a straight line with θ","v.co":"corresponding","v.alt":"alternate","v.ci":"co-interior","v.rf":"reflex angle","v.wall":"angle with the wall",
  "t1p":"The transversal meets both parallel lines at {th}°. Corresponding angles ({th}° and {th}°) and alternate angles ({th}° and {th}°) are equal.",
  "t1x":"Two lines meet at {th}°. The angle facing it across the point (vertically opposite) is also {th}°.",
  "t2":"Angles on a straight line add to 180°: {th}° + {s}° = 180°. So only two sizes appear: {th}° and {s}°.",
  "t3p":"Co-interior angles (same side, between the lines) add to 180°: {th}° + {s}° = 180°. Ask: what changes if the lines are not parallel?",
  "t3x":"All the angles round a point add to 360°: {th}° + {s}° + {th}° + {s}° = 360°.",
  "t4.rail":"Real life: the rails are parallel, so a straight road meets both rails at the same angle, {th}°.",
  "t4.clock":"The hands make {th}°; the reflex angle the other way round is {rf}°. Ask: at what times do they make exactly 90°?",
  "t4.ladder":"The ladder makes {th}° with the ground, so it makes {w}° with the upright wall: the two add to 90° (complementary).",
  "t4.ladder2":"The ladder leans the other way: {th}° on one side of its foot and {s}° on the other.",
  "t4.scissors":"Opening the scissors makes {th}° bigger and {s}° smaller, but the two always add to 180°.",
  "q1p":"On the board: a transversal crosses two parallel lines at {th}°. Find the corresponding angle, the alternate angle and the co-interior angle.",
  "q1x":"On the board: two straight lines cross at {th}°. Find the other three angles round the crossing point.",
  "s1a":"Corresponding = alternate = {th}° (parallel lines)","s1b":"Co-interior = 180° − {th}° = {s}°","a1p":"{th}°, {th}° and {s}°",
  "s1c":"Vertically opposite angle = {th}°","s1d":"Each angle next to it = 180° − {th}° = {s}°","a1x":"{th}°, {s}° and {s}°",
  "q2":"Two angles lie on a straight line. One is {a}°. Find the other.","s2a":"Angles on a straight line add to 180°.",
  "q3":"Two co-interior angles between parallel lines are ({e1})° and ({e2})°. Find x and both angles.","and":"and",
  "q4":"What angle do the hands of a clock make at {h} o'clock?","s4a":"Each hour mark is 360° ÷ 12 = 30°.",
  "und.clock":"{t} → hands at {v}°",
  "c.vo":"vertically opposite","c.co":"corresponding","c.alt":"alternate","c.ci":"co-interior","c.lp":"straight line","c.rf":"reflex","c.pt":"round a point","c.th":"angle θ","c.all":"all the angles",
  "ex.protractor":"📐 Protractor and angle names",
  "ex.corner":"📚 Shelf bracket (perpendicular, complementary)",
  "ex.fence":"🚧 Two fences: parallel or not?",
  "v.kind":"type of angle",
  "v.comp":"complement (90° − θ)",
  "v.co2":"angle at the other line",
  "k.acute":"acute",
  "k.right":"right angle",
  "k.obtuse":"obtuse",
  "t1b":"∠A⁠B⁠C = {th}°: B is the vertex and BA, BC are the arms. It is {kind}; the reflex angle the other way round is {rf}°.",
  "t2b":"A point marks a place; a line segment has two end points; a ray starts at a point and goes on for ever; a line goes on for ever both ways. An angle is two rays from one point.",
  "t3b":"Ask: read the protractor starting from 0 on arm BA. Which scale shows {th}° and which shows {s}°?",
  "t4.protractor":"Types of angle: acute is less than 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°.",
  "t1c":"The wall and the shelf are perpendicular (90°). The bracket splits the right angle into {th}° and {w}°: complementary angles.",
  "t1cx":"The bracket leans past the wall line: {th}° is not less than 90°, so it has no complement; its supplement is {s}°.",
  "t2c":"Perpendicular lines meet at 90°. Complementary angles add to 90°; supplementary angles add to 180°.",
  "t3c":"Ask: can two acute angles be supplementary? (No: two angles under 90° add to less than 180°.)",
  "t4.corner":"Precise words: perpendicular lines meet at a right angle; parallel lines lie in one plane and never meet, however far they go.",
  "t1n":"The transversal meets one fence at {th}° and the other at {th8}°. The corresponding angles are not equal, so the fences are not parallel.",
  "t2n":"Test for parallel lines: if corresponding (or alternate) angles are equal, the lines are parallel; if not, they meet somewhere.",
  "t3n":"Ask: on which side will the fences meet: where the gap shrinks or where it grows?",
  "t4.fence":"Builders check rails and fences this way: equal angles at both crossings mean truly parallel.",
  "q1b":"On the board: ∠A⁠B⁠C = {th}°. Name its vertex and arms, say what type of angle it is, and find the reflex angle.",
  "s1e":"vertex B; arms BA and BC",
  "s1f":"reflex angle = 360° − {th}° = {rf}°",
  "a1b":"{kind}; reflex {rf}°",
  "q1c":"On the board: a bracket splits a right angle; one part is {th}°. Find the other part.",
  "s1g":"the two parts are complementary: they add to 90°",
  "a1c":"{w}°",
  "q1cx":"On the board: an angle of {th}° sits against a wall. Does it have a complement? Find its supplement.",
  "s1h":"only angles less than 90° have a complement",
  "a1cx":"no complement; supplement {s}°",
  "q1n":"On the board: a transversal makes {th}° with one fence and {th8}° with the other, in corresponding positions. Are the fences parallel?",
  "s1i":"parallel lines need equal corresponding angles",
  "a1n":"no: {th}° ≠ {th8}°, so the fences meet",
  "q5":"Two angles are complementary. One is {a}°. Find the other.",
  "s5a":"complementary angles add to 90°",
  "c.point":"point",
  "c.seg":"segment",
  "c.ray":"ray",
  "c.line":"line",
  "c.vertex":"vertex",
  "c.perp":"perpendicular",
  "c.comp":"complementary",
  "c.notpar":"not parallel: they meet"
 },
 es:{
  "sw.kAc":"<b>agudo</b> (menor que un ángulo recto, 90°)","sw.kRt":"un <b>ángulo recto</b> (exactamente 90°, como la esquina de un libro)","sw.kOb":"<b>obtuso</b> (entre 90° y 180°)","sw.rail0":"Una carretera recta cruza dos rieles de tren, que son <b>paralelos</b> (siempre a la misma distancia, nunca se juntan). Corta cada riel a {a}° (grados; una vuelta completa son 360°).","sw.lad0":"Una escalera se apoya cruzando el suelo y un estante, que son <b>paralelos</b> (siempre a la misma distancia). Corta a cada uno a {a}° (grados; una vuelta completa son 360°).","sw.par1":"Dos ángulos uno al lado del otro sobre una recta siempre suman <b>180°</b> (media vuelta). Y una recta que corta dos paralelas forma los <b>mismos ángulos</b> en los dos cruces.","sw.par2":"Junto al ángulo rosa de {th} hay un ángulo azul: 180 − {a} = <b>{s}</b>.","sw.par2r":"Así que los 8 ángulos son rectos.","sw.par2g":"Así que los 8 ángulos miden {th} o {s}.","sw.par3l":"Las esquinas que se corresponden en los dos cruces (ángulos correspondientes) son iguales; también lo es la pareja en \"Z\" (ángulos alternos).","sw.par3":"Las esquinas que se corresponden en los dos cruces (ángulos correspondientes) son iguales, y también la pareja en \"Z\" (ángulos alternos). Los dos ángulos de dentro del mismo lado suman 180°: {a} + {b} = 180.","sw.ladW":"Con la pared vertical, la escalera forma 90 − {a} = <b>{w}</b>, porque el suelo y la pared forman un ángulo recto.","sw.lad90":"A 90° la escalera queda derecha, pegada a la pared.","sw.ladO":"A {th} la escalera se inclina hacia el otro lado, así que el ángulo del otro lado mide {s}.","sw.parTry":"Pruébalo: mueve el control del ángulo. Todos los ángulos rosas cambian juntos y los azules cambian al revés.","sw.cl0":"Las dos agujas de un reloj se abren {a}° (grados; una vuelta completa son 360°).","sw.cl1":"Una vuelta completa alrededor de un punto es <b>360°</b>. Así que el ángulo entre las agujas por un lado más el ángulo por el otro lado siempre dan 360°.","sw.cl2":"El ángulo grande por el otro lado (el ángulo <b>cóncavo</b>, mayor que 180°) es 360 − {a} = <b>{rf}</b>.","sw.cl3":"El ángulo pequeño de {th} es {kind}.","sw.clTry":"Pruébalo: lleva el control a 90 y verás que las agujas forman un ángulo recto, como a las 3 en punto.","sw.x0":"Las dos hojas de unas tijeras abiertas se cruzan como una X y forman un ángulo rosa de {a}° (grados; una vuelta completa son 360°).","sw.x1":"Dos ángulos uno al lado del otro sobre una recta suman <b>180°</b> (media vuelta). El ángulo justo enfrente, al otro lado del cruce (opuesto por el vértice), siempre es <b>igual</b>.","sw.x2":"Junto al ángulo rosa de {th}: 180 − {a} = <b>{s}</b> (azul). Enfrente: otro de {th}.","sw.x3":"Los cuatro juntos: {a} + {b} + {a} + {b} = 360, una vuelta completa.","sw.xTry":"Pruébalo: abre más las tijeras con el control: el ángulo rosa crece, el azul se achica y siguen sumando 180°.","sw.b0":"Dos lados (rayos: rectas que salen de un punto y siguen) parten de la esquina B, el <b>vértice</b>. Un transportador mide el ángulo entre ellos: {a}° (grados; una vuelta completa son 360°).","sw.b1":"Nombramos los ángulos por su tamaño: menos de 90° es agudo, exactamente 90° es recto, entre 90° y 180° es obtuso, y más de 180° es cóncavo.","sw.b2":"Este ángulo, de {th}, es {kind}.","sw.b3":"Si damos la vuelta por el otro lado del vértice, obtenemos el ángulo cóncavo: 360 − {a} = <b>{rf}</b>.","sw.bTry":"Pruébalo: mueve el control pasando por 90 y mira cómo cambia el nombre del ángulo rosa.","sw.c0":"Un estante se une a una pared en ángulo recto (90°, como la esquina de un libro). Una escuadra inclinada forma {a}° (grados; una vuelta completa son 360°) con el estante.","sw.c1":"Las rectas que se cortan a 90° son <b>perpendiculares</b>. Dos ángulos que suman 90° son <b>complementarios</b>; dos que suman 180° son suplementarios.","sw.c2":"La escuadra divide la esquina de 90°, así que la otra parte mide 90 − {a} = <b>{w}</b>. {th} y {w} son complementarios.","sw.c2r":"{th} ya es todo el ángulo recto, así que <b>no tiene complemento</b> (no hay nada positivo que sume hasta 90°). Su suplemento es 180 − {a} = {s}.","sw.c2o":"{th} es más de 90°, así que <b>no tiene complemento</b> (no hay nada positivo que sume hasta 90°). Su suplemento es 180 − {a} = {s}.","sw.cTry":"Pruébalo: mueve el control y mira cómo las partes rosa y azul de la esquina se reparten los 90° verdes.","sw.f0":"Una recta (una transversal) cruza dos cercas. Corta la primera a {th} y la segunda a {t8}.","sw.f1":"Dos rectas son <b>paralelas</b> (nunca se juntan) solo si una recta que las cruza forma el <b>mismo ángulo</b> con las dos.","sw.f2":"Aquí {th} y {t8} son distintos ({a8} − {a} = 8), así que las cercas <b>no son paralelas</b>: si las alargas lo suficiente, se juntan.","sw.f2x":"(Cuidado: un ángulo en un cruce debe ser menor que 180°, así que el segundo ángulo aquí no es posible; usa un ángulo más pequeño.)","sw.f3":"Los constructores revisan así rieles y cercas: ángulos iguales en los dos cruces significan que de verdad son paralelos.","sw.fTry":"Pruébalo: mueve el control. Los dos ángulos siempre se diferencian en 8°, así que las cercas nunca se vuelven paralelas.",
  "name":"Ángulos y rectas paralelas",
  "fsub":"los ángulos sobre una recta suman 180°; los opuestos por el vértice son iguales; con paralelas, los correspondientes y los alternos son iguales y los conjugados internos suman 180°",
  "idea":"Una recta que corta dos paralelas forma los mismos ángulos en los dos cruces, así que los 8 ángulos tienen solo dos medidas: θ y 180° − θ.",
  "p.th":"ángulo θ",
  "ex.rail":"🛤️ Carretera que cruza la vía del tren","ex.clock":"🕓 Manecillas del reloj","ex.ladder":"🪜 Escalera entre el suelo y un estante","ex.scissors":"✂️ Tijeras abiertas",
  "v.th":"θ","v.vo":"opuesto por el vértice","v.lp":"en línea recta con θ","v.co":"correspondiente","v.alt":"alterno","v.ci":"conjugado interno","v.rf":"ángulo cóncavo","v.wall":"ángulo con la pared",
  "t1p":"La transversal corta las dos paralelas a {th}°. Los ángulos correspondientes ({th}° y {th}°) y los alternos ({th}° y {th}°) son iguales.",
  "t1x":"Dos rectas se cortan a {th}°. El ángulo de enfrente (opuesto por el vértice) también mide {th}°.",
  "t2":"Los ángulos sobre una recta suman 180°: {th}° + {s}° = 180°. Por eso solo hay dos medidas: {th}° y {s}°.",
  "t3p":"Los conjugados internos (del mismo lado, entre las paralelas) suman 180°: {th}° + {s}° = 180°. Pregunta: ¿qué cambia si las rectas no son paralelas?",
  "t3x":"Todos los ángulos alrededor de un punto suman 360°: {th}° + {s}° + {th}° + {s}° = 360°.",
  "t4.rail":"En la vida real: los rieles son paralelos, así que una carretera recta corta los dos con el mismo ángulo, {th}°.",
  "t4.clock":"Las manecillas forman {th}°; el ángulo cóncavo por el otro lado mide {rf}°. Pregunta: ¿a qué horas forman exactamente 90°?",
  "t4.ladder":"La escalera forma {th}° con el suelo, así que forma {w}° con la pared vertical: los dos suman 90° (complementarios).",
  "t4.ladder2":"La escalera se inclina hacia el otro lado: {th}° a un lado del pie y {s}° al otro.",
  "t4.scissors":"Al abrir las tijeras, {th}° crece y {s}° disminuye, pero los dos siempre suman 180°.",
  "q1p":"En la pizarra: una transversal corta dos paralelas a {th}°. Halla el ángulo correspondiente, el alterno y el conjugado interno.",
  "q1x":"En la pizarra: dos rectas se cortan a {th}°. Halla los otros tres ángulos alrededor del punto de corte.",
  "s1a":"Correspondiente = alterno = {th}° (rectas paralelas)","s1b":"Conjugado interno = 180° − {th}° = {s}°","a1p":"{th}°, {th}° y {s}°",
  "s1c":"Opuesto por el vértice = {th}°","s1d":"Cada ángulo contiguo = 180° − {th}° = {s}°","a1x":"{th}°, {s}° y {s}°",
  "q2":"Dos ángulos están sobre una recta. Uno mide {a}°. Halla el otro.","s2a":"Los ángulos sobre una recta suman 180°.",
  "q3":"Dos ángulos conjugados internos entre paralelas miden ({e1})° y ({e2})°. Halla x y los dos ángulos.","and":"y",
  "q4":"¿Qué ángulo forman las manecillas del reloj a las {h} en punto?","s4a":"Cada marca de hora es 360° ÷ 12 = 30°.",
  "und.clock":"{t} → manecillas a {v}°",
  "c.vo":"opuestos por el vértice","c.co":"correspondientes","c.alt":"alternos","c.ci":"conjugados internos","c.lp":"línea recta","c.rf":"cóncavo","c.pt":"alrededor de un punto","c.th":"ángulo θ","c.all":"todos los ángulos",
  "ex.protractor":"📐 Transportador y nombres de ángulos",
  "ex.corner":"📚 Escuadra de estante (perpendiculares, complementarios)",
  "ex.fence":"🚧 Dos vallas: ¿paralelas o no?",
  "v.kind":"tipo de ángulo",
  "v.comp":"complemento (90° − θ)",
  "v.co2":"ángulo en la otra recta",
  "k.acute":"agudo",
  "k.right":"recto",
  "k.obtuse":"obtuso",
  "t1b":"∠A⁠B⁠C = {th}°: B es el vértice y BA, BC son los lados. Es {kind}; el ángulo cóncavo del otro lado mide {rf}°.",
  "t2b":"Un punto marca un lugar; un segmento tiene dos extremos; una semirrecta empieza en un punto y sigue sin fin; una recta sigue sin fin en los dos sentidos. Un ángulo son dos semirrectas desde un mismo punto.",
  "t3b":"Pregunta: lee el transportador empezando en el 0 del lado BA. ¿Qué escala marca {th}° y cuál marca {s}°?",
  "t4.protractor":"Tipos de ángulo: agudo, menor que 90°; recto, 90°; obtuso, entre 90° y 180°; llano, 180°; cóncavo, entre 180° y 360°.",
  "t1c":"La pared y el estante son perpendiculares (90°). La escuadra parte el ángulo recto en {th}° y {w}°: ángulos complementarios.",
  "t1cx":"La escuadra pasa de la línea de la pared: {th}° no es menor que 90°, así que no tiene complemento; su suplemento es {s}°.",
  "t2c":"Las rectas perpendiculares se cortan a 90°. Los ángulos complementarios suman 90°; los suplementarios, 180°.",
  "t3c":"Pregunta: ¿pueden dos ángulos agudos ser suplementarios? (No: dos ángulos menores de 90° suman menos de 180°.)",
  "t4.corner":"Palabras precisas: las rectas perpendiculares se cortan en ángulo recto; las paralelas están en un plano y nunca se cortan, por lejos que vayan.",
  "t1n":"La secante corta una valla a {th}° y la otra a {th8}°. Los ángulos correspondientes no son iguales, así que las vallas no son paralelas.",
  "t2n":"Prueba de paralelas: si los ángulos correspondientes (o alternos) son iguales, las rectas son paralelas; si no, se cortan en algún punto.",
  "t3n":"Pregunta: ¿de qué lado se juntarán las vallas: donde el hueco se estrecha o donde se ensancha?",
  "t4.fence":"Los constructores comprueban así vías y vallas: ángulos iguales en los dos cruces significan paralelas de verdad.",
  "q1b":"En la pizarra: ∠A⁠B⁠C = {th}°. Nombra su vértice y sus lados, di de qué tipo es y halla el ángulo cóncavo.",
  "s1e":"vértice B; lados BA y BC",
  "s1f":"ángulo cóncavo = 360° − {th}° = {rf}°",
  "a1b":"{kind}; cóncavo {rf}°",
  "q1c":"En la pizarra: una escuadra parte un ángulo recto; una parte mide {th}°. Halla la otra parte.",
  "s1g":"las dos partes son complementarias: suman 90°",
  "a1c":"{w}°",
  "q1cx":"En la pizarra: un ángulo de {th}° está apoyado en una pared. ¿Tiene complemento? Halla su suplemento.",
  "s1h":"solo los ángulos menores de 90° tienen complemento",
  "a1cx":"sin complemento; suplemento {s}°",
  "q1n":"En la pizarra: una secante forma {th}° con una valla y {th8}° con la otra, en posiciones correspondientes. ¿Son paralelas las vallas?",
  "s1i":"las paralelas necesitan ángulos correspondientes iguales",
  "a1n":"no: {th}° ≠ {th8}°, así que las vallas se juntan",
  "q5":"Dos ángulos son complementarios. Uno mide {a}°. Halla el otro.",
  "s5a":"los ángulos complementarios suman 90°",
  "c.point":"punto",
  "c.seg":"segmento",
  "c.ray":"semirrecta",
  "c.line":"recta",
  "c.vertex":"vértice",
  "c.perp":"perpendiculares",
  "c.comp":"complementarios",
  "c.notpar":"no paralelas: se cortan"
 },
 hi:{
  "sw.kAc":"<b>न्यून कोण</b> (समकोण 90° से छोटा)","sw.kRt":"<b>समकोण</b> (ठीक 90°, किताब के कोने जैसा)","sw.kOb":"<b>अधिक कोण</b> (90° और 180° के बीच)","sw.rail0":"एक सीधी सड़क रेल की दो पटरियों को काटती है, जो <b>समांतर</b> हैं (हमेशा बराबर दूरी पर, कभी नहीं मिलतीं)। सड़क हर पटरी से {a}° (डिग्री; एक पूरा चक्कर 360° होता है) पर मिलती है।","sw.lad0":"एक सीढ़ी ज़मीन और एक ताक को पार करती हुई टिकी है, जो <b>समांतर</b> हैं (हमेशा बराबर दूरी पर)। सीढ़ी हर एक से {a}° (डिग्री; एक पूरा चक्कर 360° होता है) पर मिलती है।","sw.par1":"सरल रेखा पर साथ-साथ बने दो कोण हमेशा मिलकर <b>180°</b> (आधा चक्कर) होते हैं। और समांतर रेखाओं को काटने वाली रेखा दोनों कटानों पर <b>एक जैसे कोण</b> बनाती है।","sw.par2":"गुलाबी {th} के बगल में एक नीला कोण है: 180 − {a} = <b>{s}</b>।","sw.par2r":"इसलिए आठों कोण समकोण हैं।","sw.par2g":"इसलिए आठों कोण या तो {th} हैं या {s}।","sw.par3l":"दोनों कटानों पर मेल खाते कोने (संगत कोण) बराबर होते हैं; \"Z\" आकार वाली जोड़ी (एकांतर कोण) भी बराबर होती है।","sw.par3":"दोनों कटानों पर मेल खाते कोने (संगत कोण) बराबर होते हैं, और \"Z\" आकार वाली जोड़ी (एकांतर कोण) भी। एक ही ओर के दो अंदर वाले कोण मिलकर 180° होते हैं: {a} + {b} = 180।","sw.ladW":"खड़ी दीवार के साथ सीढ़ी 90 − {a} = <b>{w}</b> का कोण बनाती है, क्योंकि ज़मीन और दीवार समकोण पर मिलते हैं।","sw.lad90":"90° पर सीढ़ी बिल्कुल सीधी खड़ी होती है, दीवार से सटी हुई।","sw.ladO":"{th} पर सीढ़ी दूसरी ओर झुकती है, इसलिए उसकी दूसरी तरफ़ का कोण {s} है।","sw.parTry":"करके देखो: कोण वाला स्लाइडर खिसकाओ। सारे गुलाबी कोण एक साथ बदलते हैं, और नीले उलटी ओर बदलते हैं।","sw.cl0":"घड़ी की दोनों सुइयों के बीच का कोण {a}° (डिग्री; एक पूरा चक्कर 360° होता है) है।","sw.cl1":"किसी बिंदु के चारों ओर एक पूरा चक्कर <b>360°</b> होता है। इसलिए सुइयों के बीच एक ओर का कोण और दूसरी ओर का कोण मिलकर हमेशा 360° होते हैं।","sw.cl2":"दूसरी ओर का बड़ा कोण (<b>प्रतिवर्ती</b> कोण, 180° से बड़ा) 360 − {a} = <b>{rf}</b> है।","sw.cl3":"छोटा कोण {th} एक {kind} है।","sw.clTry":"करके देखो: स्लाइडर को 90 पर ले जाओ और देखो कि सुइयाँ समकोण बनाती हैं, जैसे 3 बजे।","sw.x0":"खुली कैंची के दोनों फल X की तरह एक-दूसरे को काटते हैं और {a}° (डिग्री; एक पूरा चक्कर 360° होता है) का गुलाबी कोण बनाते हैं।","sw.x1":"सरल रेखा पर साथ-साथ बने दो कोण मिलकर <b>180°</b> (आधा चक्कर) होते हैं। कटान बिंदु के ठीक सामने वाला कोण (शीर्षाभिमुख कोण) हमेशा <b>बराबर</b> होता है।","sw.x2":"गुलाबी {th} के बगल में: 180 − {a} = <b>{s}</b> (नीला)। उसके ठीक सामने: फिर से {th}।","sw.x3":"चारों मिलाकर: {a} + {b} + {a} + {b} = 360, एक पूरा चक्कर।","sw.xTry":"करके देखो: स्लाइडर से कैंची और खोलो: गुलाबी कोण बढ़ता है, नीला घटता है, और दोनों मिलकर फिर भी 180° रहते हैं।","sw.b0":"दो भुजाएँ (किरणें: एक बिंदु से निकलकर आगे बढ़ती सीधी रेखाएँ) कोने B से शुरू होती हैं, जिसे <b>शीर्ष</b> कहते हैं। चाँदा उनके बीच का कोण मापता है: {a}° (डिग्री; एक पूरा चक्कर 360° होता है)।","sw.b1":"कोणों के नाम उनके माप से रखते हैं: 90° से कम न्यून कोण, ठीक 90° समकोण, 90° और 180° के बीच अधिक कोण, और 180° से ज़्यादा प्रतिवर्ती कोण।","sw.b2":"यह कोण, {th}, एक {kind} है।","sw.b3":"शीर्ष के चारों ओर दूसरी तरफ़ से घूमने पर प्रतिवर्ती कोण मिलता है: 360 − {a} = <b>{rf}</b>।","sw.bTry":"करके देखो: स्लाइडर को 90 के पार ले जाओ और गुलाबी कोण का नाम बदलते देखो।","sw.c0":"एक ताक दीवार से समकोण (90°, किताब के कोने जैसा) पर मिलता है। एक तिरछा ब्रैकेट ताक के साथ {a}° (डिग्री; एक पूरा चक्कर 360° होता है) का कोण बनाता है।","sw.c1":"जो रेखाएँ 90° पर मिलती हैं वे <b>लंब</b> होती हैं। मिलकर 90° बनाने वाले दो कोण <b>पूरक</b> होते हैं; मिलकर 180° बनाने वाले दो कोण संपूरक होते हैं।","sw.c2":"ब्रैकेट 90° के कोने को बाँटता है, इसलिए दूसरा हिस्सा 90 − {a} = <b>{w}</b> है। {th} और {w} पूरक कोण हैं।","sw.c2r":"{th} पहले से ही पूरा समकोण है, इसलिए इसका <b>कोई पूरक नहीं</b> है (कोई धनात्मक कोण जोड़कर 90° नहीं बनता)। इसका संपूरक 180 − {a} = {s} है।","sw.c2o":"{th} 90° से ज़्यादा है, इसलिए इसका <b>कोई पूरक नहीं</b> है (कोई धनात्मक कोण जोड़कर 90° नहीं बनता)। इसका संपूरक 180 − {a} = {s} है।","sw.cTry":"करके देखो: स्लाइडर खिसकाओ और देखो कि कोने के गुलाबी और नीले हिस्से हरे 90° को आपस में बाँटते हैं।","sw.f0":"एक सीधी रेखा (तिर्यक रेखा) दो बाड़ों को काटती है। वह पहली बाड़ से {th} पर और दूसरी से {t8} पर मिलती है।","sw.f1":"रेखाएँ तभी <b>समांतर</b> (कभी न मिलने वाली) होती हैं जब काटने वाली रेखा दोनों पर <b>एक जैसा कोण</b> बनाए।","sw.f2":"यहाँ {th} और {t8} अलग हैं ({a8} − {a} = 8), इसलिए बाड़ें <b>समांतर नहीं</b> हैं: काफ़ी आगे जाकर वे मिल जाती हैं।","sw.f2x":"(ध्यान दो: कटान पर कोण 180° से कम होना चाहिए, इसलिए यहाँ दूसरा कोण संभव नहीं है; छोटा कोण लो।)","sw.f3":"मिस्त्री पटरियों और बाड़ों को ऐसे ही जाँचते हैं: दोनों कटानों पर बराबर कोण हों तो रेखाएँ सच में समांतर हैं।","sw.fTry":"करके देखो: स्लाइडर खिसकाओ। दोनों कोणों में हमेशा 8° का अंतर रहता है, इसलिए बाड़ें कभी समांतर नहीं होतीं।",
  "name":"कोण और समांतर रेखाएँ",
  "fsub":"एक सरल रेखा पर बने कोणों का योग 180°; शीर्षाभिमुख कोण बराबर; समांतर रेखाओं में संगत और एकांतर कोण बराबर, और एक ही ओर के अंतः कोणों का योग 180°",
  "idea":"दो समांतर रेखाओं को काटने वाली रेखा दोनों कटान बिंदुओं पर एक जैसे कोण बनाती है, इसलिए 8 कोणों के केवल दो माप होते हैं: θ और 180° − θ।",
  "p.th":"कोण θ",
  "ex.rail":"🛤️ रेल पटरियों को काटती सड़क","ex.clock":"🕓 घड़ी की सुइयाँ","ex.ladder":"🪜 ज़मीन और ताक को काटती सीढ़ी","ex.scissors":"✂️ खुली कैंची",
  "v.th":"θ","v.vo":"शीर्षाभिमुख","v.lp":"θ के साथ सरल रेखा पर","v.co":"संगत","v.alt":"एकांतर","v.ci":"एक ही ओर के अंतः कोण","v.rf":"प्रतिवर्ती कोण","v.wall":"दीवार से कोण",
  "t1p":"तिर्यक रेखा दोनों समांतर रेखाओं से {th}° पर मिलती है। संगत कोण ({th}° और {th}°) और एकांतर कोण ({th}° और {th}°) बराबर हैं।",
  "t1x":"दो रेखाएँ {th}° पर मिलती हैं। बिंदु के सामने वाला कोण (शीर्षाभिमुख) भी {th}° है।",
  "t2":"सरल रेखा पर बने कोणों का योग 180°: {th}° + {s}° = 180°। इसलिए केवल दो माप दिखते हैं: {th}° और {s}°।",
  "t3p":"एक ही ओर के अंतः कोणों का योग 180° होता है: {th}° + {s}° = 180°। पूछिए: रेखाएँ समांतर न हों तो क्या बदलेगा?",
  "t3x":"एक बिंदु के चारों ओर के सभी कोणों का योग 360°: {th}° + {s}° + {th}° + {s}° = 360°।",
  "t4.rail":"वास्तविक जीवन: पटरियाँ समांतर हैं, इसलिए सीधी सड़क दोनों पटरियों को एक ही कोण {th}° पर काटती है।",
  "t4.clock":"सुइयाँ {th}° बनाती हैं; दूसरी ओर का प्रतिवर्ती कोण {rf}° है। पूछिए: किस समय वे ठीक 90° बनाती हैं?",
  "t4.ladder":"सीढ़ी ज़मीन से {th}° बनाती है, इसलिए खड़ी दीवार से {w}° बनाती है: दोनों का योग 90° (पूरक कोण)।",
  "t4.ladder2":"सीढ़ी दूसरी ओर झुकी है: पैर के एक ओर {th}° और दूसरी ओर {s}°।",
  "t4.scissors":"कैंची और खोलने पर {th}° बढ़ता है और {s}° घटता है, पर दोनों का योग हमेशा 180° रहता है।",
  "q1p":"बोर्ड पर: एक तिर्यक रेखा दो समांतर रेखाओं को {th}° पर काटती है। संगत कोण, एकांतर कोण और एक ही ओर का अंतः कोण ज्ञात कीजिए।",
  "q1x":"बोर्ड पर: दो सरल रेखाएँ {th}° पर काटती हैं। कटान बिंदु के चारों ओर बाकी तीन कोण ज्ञात कीजिए।",
  "s1a":"संगत = एकांतर = {th}° (समांतर रेखाएँ)","s1b":"एक ही ओर का अंतः कोण = 180° − {th}° = {s}°","a1p":"{th}°, {th}° और {s}°",
  "s1c":"शीर्षाभिमुख कोण = {th}°","s1d":"उसके बगल का हर कोण = 180° − {th}° = {s}°","a1x":"{th}°, {s}° और {s}°",
  "q2":"दो कोण एक सरल रेखा पर हैं। एक {a}° है। दूसरा ज्ञात कीजिए।","s2a":"सरल रेखा पर बने कोणों का योग 180° होता है।",
  "q3":"समांतर रेखाओं के बीच एक ही ओर के दो अंतः कोण ({e1})° और ({e2})° हैं। x और दोनों कोण ज्ञात कीजिए।","and":"और",
  "q4":"{h} बजे घड़ी की सुइयाँ कितने अंश का कोण बनाती हैं?","s4a":"हर घंटे का निशान 360° ÷ 12 = 30° है।",
  "und.clock":"{t} → सुइयाँ {v}° पर",
  "c.vo":"शीर्षाभिमुख","c.co":"संगत","c.alt":"एकांतर","c.ci":"एक ओर के अंतः कोण","c.lp":"सरल रेखा","c.rf":"प्रतिवर्ती","c.pt":"बिंदु के चारों ओर","c.th":"कोण θ","c.all":"सभी कोण",
  "ex.protractor":"📐 चाँदा और कोणों के नाम",
  "ex.corner":"📚 ताक का ब्रैकेट (लंब, पूरक)",
  "ex.fence":"🚧 दो बाड़: समांतर हैं या नहीं?",
  "v.kind":"कोण का प्रकार",
  "v.comp":"पूरक (90° − θ)",
  "v.co2":"दूसरी रेखा पर कोण",
  "k.acute":"न्यून कोण",
  "k.right":"समकोण",
  "k.obtuse":"अधिक कोण",
  "t1b":"∠A⁠B⁠C = {th}°: B शीर्ष है और BA, BC भुजाएँ हैं। यह {kind} है; दूसरी ओर का प्रतिवर्ती कोण {rf}° है।",
  "t2b":"बिंदु एक स्थान बताता है; रेखाखंड के दो अंत बिंदु होते हैं; किरण एक बिंदु से शुरू होकर अनंत तक जाती है; रेखा दोनों ओर अनंत तक जाती है। कोण एक ही बिंदु से निकली दो किरणें है।",
  "t3b":"पूछिए: भुजा BA पर 0 से चाँदा पढ़िए। कौन सा पैमाना {th}° दिखाता है और कौन सा {s}°?",
  "t4.protractor":"कोणों के प्रकार: न्यून 90° से कम, समकोण 90°, अधिक कोण 90° और 180° के बीच, ऋजु कोण 180°, प्रतिवर्ती 180° और 360° के बीच।",
  "t1c":"दीवार और ताक लंब हैं (90°)। ब्रैकेट समकोण को {th}° और {w}° में बाँटता है: पूरक कोण।",
  "t1cx":"ब्रैकेट दीवार की रेखा से आगे झुका है: {th}°, 90° से कम नहीं, इसलिए इसका पूरक नहीं; इसका संपूरक {s}° है।",
  "t2c":"लंब रेखाएँ 90° पर मिलती हैं। पूरक कोणों का योग 90° और संपूरक कोणों का योग 180° होता है।",
  "t3c":"पूछिए: क्या दो न्यून कोण संपूरक हो सकते हैं? (नहीं: 90° से कम के दो कोणों का योग 180° से कम होता है।)",
  "t4.corner":"सटीक परिभाषा: लंब रेखाएँ समकोण पर मिलती हैं; समांतर रेखाएँ एक ही तल में होती हैं और कितनी भी बढ़ाएँ, कभी नहीं मिलतीं।",
  "t1n":"तिर्यक रेखा एक बाड़ को {th}° पर और दूसरी को {th8}° पर काटती है। संगत कोण बराबर नहीं, इसलिए बाड़ें समांतर नहीं हैं।",
  "t2n":"समांतर रेखाओं की जाँच: संगत (या एकांतर) कोण बराबर हों तो रेखाएँ समांतर हैं; नहीं तो वे कहीं मिलती हैं।",
  "t3n":"पूछिए: बाड़ें किस ओर मिलेंगी: जहाँ दूरी घटती है या जहाँ बढ़ती है?",
  "t4.fence":"कारीगर पटरियों और बाड़ों को ऐसे ही जाँचते हैं: दोनों कटानों पर बराबर कोण का अर्थ है सचमुच समांतर।",
  "q1b":"बोर्ड पर: ∠A⁠B⁠C = {th}°। इसका शीर्ष और भुजाएँ बताइए, कोण का प्रकार बताइए, और प्रतिवर्ती कोण ज्ञात कीजिए।",
  "s1e":"शीर्ष B; भुजाएँ BA और BC",
  "s1f":"प्रतिवर्ती कोण = 360° − {th}° = {rf}°",
  "a1b":"{kind}; प्रतिवर्ती {rf}°",
  "q1c":"बोर्ड पर: एक ब्रैकेट समकोण को दो भागों में बाँटता है; एक भाग {th}° है। दूसरा भाग ज्ञात कीजिए।",
  "s1g":"दोनों भाग पूरक हैं: उनका योग 90° है",
  "a1c":"{w}°",
  "q1cx":"बोर्ड पर: {th}° का कोण दीवार से सटा है। क्या इसका पूरक है? इसका संपूरक ज्ञात कीजिए।",
  "s1h":"केवल 90° से कम कोणों का पूरक होता है",
  "a1cx":"पूरक नहीं; संपूरक {s}°",
  "q1n":"बोर्ड पर: एक तिर्यक रेखा संगत स्थितियों में एक बाड़ से {th}° और दूसरी से {th8}° बनाती है। क्या बाड़ें समांतर हैं?",
  "s1i":"समांतर रेखाओं के संगत कोण बराबर होने चाहिए",
  "a1n":"नहीं: {th}° ≠ {th8}°, इसलिए बाड़ें मिलती हैं",
  "q5":"दो कोण पूरक हैं। एक {a}° है। दूसरा ज्ञात कीजिए।",
  "s5a":"पूरक कोणों का योग 90° होता है",
  "c.point":"बिंदु",
  "c.seg":"रेखाखंड",
  "c.ray":"किरण",
  "c.line":"रेखा",
  "c.vertex":"शीर्ष",
  "c.perp":"लंब",
  "c.comp":"पूरक",
  "c.notpar":"समांतर नहीं: मिलती हैं"
 },
 te:{
  "sw.kAc":"<b>అల్ప కోణం</b> (లంబ కోణం 90° కంటే చిన్నది)","sw.kRt":"<b>లంబ కోణం</b> (సరిగ్గా 90°, పుస్తకం మూలలా)","sw.kOb":"<b>అధిక కోణం</b> (90°, 180° మధ్య)","sw.rail0":"ఒక తిన్నని రోడ్డు రెండు రైలు పట్టాలను దాటుతుంది. పట్టాలు <b>సమాంతరం</b> (ఎప్పుడూ ఒకే దూరంలో ఉంటాయి, ఎప్పుడూ కలవవు). రోడ్డు ప్రతి పట్టాతో చేసే కోణం: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.lad0":"ఒక నిచ్చెన నేలనూ ఒక అలమరనూ దాటుతూ వాలి ఉంది. నేల, అలమర <b>సమాంతరం</b> (ఎప్పుడూ ఒకే దూరంలో ఉంటాయి). నిచ్చెన ప్రతిదానితో చేసే కోణం: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.par1":"సరళ రేఖపై పక్కపక్కన ఉన్న రెండు కోణాల మొత్తం ఎప్పుడూ <b>180°</b> (సగం భ్రమణం). సమాంతర రేఖలను దాటే రేఖ రెండు చోట్లా <b>ఒకే కోణాలు</b> చేస్తుంది.","sw.par2":"గులాబీ కోణం {th} పక్కన ఒక నీలి కోణం ఉంది: 180 − {a} = <b>{s}</b>.","sw.par2r":"కాబట్టి 8 కోణాలూ లంబ కోణాలే.","sw.par2g":"కాబట్టి 8 కోణాల్లో ప్రతి ఒక్కటీ {th} గానీ {s} గానీ.","sw.par3l":"రెండు ఖండన చోట్లలో సరిపోలే మూలలు (సదృశ కోణాలు) సమానం; \"Z\" ఆకారపు జత (ఏకాంతర కోణాలు) కూడా సమానం.","sw.par3":"రెండు ఖండన చోట్లలో సరిపోలే మూలలు (సదృశ కోణాలు) సమానం, \"Z\" ఆకారపు జత (ఏకాంతర కోణాలు) కూడా సమానం. ఒకే వైపు ఉన్న రెండు లోపలి కోణాల మొత్తం 180°: {a} + {b} = 180.","sw.ladW":"నిలువు గోడతో నిచ్చెన చేసే కోణం 90 − {a} = <b>{w}</b>, ఎందుకంటే నేల, గోడ లంబ కోణంలో కలుస్తాయి.","sw.lad90":"90° వద్ద నిచ్చెన గోడకు ఆనుకుని నిటారుగా నిలుస్తుంది.","sw.ladO":"కోణం {th} అయితే నిచ్చెన అవతలి వైపు వాలుతుంది, కాబట్టి దాని మరో వైపు కోణం {s}.","sw.parTry":"ప్రయత్నించండి: కోణం స్లైడర్‌ను కదిలించండి. గులాబీ కోణాలన్నీ కలిసి మారతాయి, నీలి కోణాలు వ్యతిరేకంగా మారతాయి.","sw.cl0":"గడియారం రెండు ముళ్ళ మధ్య కోణం: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.cl1":"ఒక బిందువు చుట్టూ పూర్తి భ్రమణం <b>360°</b>. కాబట్టి ముళ్ళ మధ్య ఒక వైపు కోణం, మరో వైపు కోణం కలిపితే ఎప్పుడూ 360°.","sw.cl2":"మరో వైపు ఉన్న పెద్ద కోణం (<b>పరావర్తన</b> కోణం, 180° కంటే పెద్దది) 360 − {a} = <b>{rf}</b>.","sw.cl3":"చిన్న కోణం {th}: ఇది {kind}.","sw.clTry":"ప్రయత్నించండి: స్లైడర్‌ను 90 కి తీసుకెళ్ళండి, 3 గంటలప్పుడులాగా ముళ్ళు లంబ కోణం చేయడం చూడండి.","sw.x0":"తెరిచిన కత్తెర రెండు అంచులు X లాగా ఖండించుకుంటాయి. అవి చేసే గులాబీ కోణం: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.x1":"సరళ రేఖపై పక్కపక్కన ఉన్న రెండు కోణాల మొత్తం <b>180°</b> (సగం భ్రమణం). ఖండన బిందువుకు సరిగ్గా ఎదురుగా ఉన్న కోణం (శీర్షాభిముఖ కోణం) ఎప్పుడూ <b>సమానం</b>.","sw.x2":"గులాబీ కోణం {th} పక్కన: 180 − {a} = <b>{s}</b> (నీలి). దానికి ఎదురుగా: మళ్ళీ {th}.","sw.x3":"నాలుగూ కలిపి: {a} + {b} + {a} + {b} = 360, ఒక పూర్తి భ్రమణం.","sw.xTry":"ప్రయత్నించండి: స్లైడర్‌తో కత్తెరను ఇంకా తెరవండి: గులాబీ కోణం పెరుగుతుంది, నీలి కోణం తగ్గుతుంది, అయినా రెండూ కలిపి 180°.","sw.b0":"రెండు భుజాలు (కిరణాలు: ఒక బిందువు నుంచి మొదలై ముందుకు సాగే సరళ రేఖలు) మూల B నుంచి మొదలవుతాయి, దాన్ని <b>శీర్షం</b> అంటారు. కోణమానిని వాటి మధ్య కోణాన్ని కొలుస్తుంది: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.b1":"కోణాలకు పరిమాణం బట్టి పేర్లు: 90° కంటే తక్కువ అల్ప కోణం, సరిగ్గా 90° లంబ కోణం, 90°, 180° మధ్య అధిక కోణం, 180° కంటే ఎక్కువ పరావర్తన కోణం.","sw.b2":"ఈ కోణం {th}: ఇది {kind}.","sw.b3":"శీర్షం చుట్టూ మరో వైపు తిరిగితే పరావర్తన కోణం వస్తుంది: 360 − {a} = <b>{rf}</b>.","sw.bTry":"ప్రయత్నించండి: స్లైడర్‌ను 90 దాటించి గులాబీ కోణం పేరు మారడం చూడండి.","sw.c0":"ఒక అలమర గోడను లంబ కోణంలో (90°, పుస్తకం మూలలా) కలుస్తుంది. వాలుగా ఉన్న బ్రాకెట్ అలమరతో చేసే కోణం: {a}° (డిగ్రీలు; ఒక పూర్తి భ్రమణం 360°).","sw.c1":"90° వద్ద కలిసే రేఖలు <b>లంబంగా</b> ఉంటాయి. మొత్తం 90° అయ్యే రెండు కోణాలు <b>పూరక కోణాలు</b>; మొత్తం 180° అయ్యే రెండు కోణాలు సంపూరక కోణాలు.","sw.c2":"బ్రాకెట్ 90° మూలను విభజిస్తుంది, కాబట్టి మిగతా భాగం 90 − {a} = <b>{w}</b>. {th}, {w} పూరక కోణాలు.","sw.c2r":"{th} ఇప్పటికే పూర్తి లంబ కోణం, కాబట్టి దీనికి <b>పూరక కోణం లేదు</b> (ఏ ధన కోణం కలిపినా 90° రాదు). దీని సంపూరక కోణం 180 − {a} = {s}.","sw.c2o":"{th} అనేది 90° కంటే ఎక్కువ, కాబట్టి దీనికి <b>పూరక కోణం లేదు</b> (ఏ ధన కోణం కలిపినా 90° రాదు). దీని సంపూరక కోణం 180 − {a} = {s}.","sw.cTry":"ప్రయత్నించండి: స్లైడర్‌ను కదిలించి, మూలలోని గులాబీ, నీలి భాగాలు ఆకుపచ్చ 90° ని పంచుకోవడం చూడండి.","sw.f0":"ఒక సరళ రేఖ (తిర్యగ్రేఖ) రెండు కంచెలను దాటుతుంది. మొదటి కంచెతో అది చేసే కోణం {th}, రెండో కంచెతో {t8}.","sw.f1":"దాటే రేఖ రెండింటితోనూ <b>ఒకే కోణం</b> చేస్తేనే ఆ రేఖలు <b>సమాంతరం</b> (ఎప్పుడూ కలవవు).","sw.f2":"ఇక్కడ {th}, {t8} వేర్వేరు ({a8} − {a} = 8), కాబట్టి కంచెలు <b>సమాంతరం కావు</b>: చాలా దూరం వెళ్తే అవి కలుస్తాయి.","sw.f2x":"(జాగ్రత్త: ఖండన వద్ద కోణం 180° కంటే తక్కువ ఉండాలి, కాబట్టి ఇక్కడ రెండో కోణం సాధ్యం కాదు; చిన్న కోణం తీసుకోండి.)","sw.f3":"మేస్త్రీలు పట్టాలనూ కంచెలనూ ఇలాగే తనిఖీ చేస్తారు: రెండు ఖండన చోట్లా కోణాలు సమానమైతే నిజంగా సమాంతరం.","sw.fTry":"ప్రయత్నించండి: స్లైడర్‌ను కదిలించండి. రెండు కోణాల మధ్య తేడా ఎప్పుడూ 8°, కాబట్టి కంచెలు ఎప్పటికీ సమాంతరం కావు.",
  "name":"కోణాలు, సమాంతర రేఖలు",
  "fsub":"సరళ రేఖపై కోణాల మొత్తం 180°; శీర్షాభిముఖ కోణాలు సమానం; సమాంతర రేఖలలో సదృశ కోణాలు, ఏకాంతర కోణాలు సమానం, తిర్యగ్రేఖకు ఒకే వైపు అంతర కోణాల మొత్తం 180°",
  "idea":"రెండు సమాంతర రేఖలను ఖండించే రేఖ రెండు ఖండన బిందువుల వద్ద ఒకే కోణాలు చేస్తుంది, కాబట్టి 8 కోణాలకు రెండే కొలతలు: θ, 180° − θ.",
  "p.th":"కోణం θ",
  "ex.rail":"🛤️ రైలు పట్టాలను దాటే రోడ్డు","ex.clock":"🕓 గడియారం ముళ్లు","ex.ladder":"🪜 నేల, అలమరను ఖండించే నిచ్చెన","ex.scissors":"✂️ తెరిచిన కత్తెర",
  "v.th":"θ","v.vo":"శీర్షాభిముఖ","v.lp":"θతో సరళ రేఖపై","v.co":"సదృశ","v.alt":"ఏకాంతర","v.ci":"ఒకే వైపు అంతర కోణం","v.rf":"పరావర్తన కోణం","v.wall":"గోడతో కోణం",
  "t1p":"తిర్యగ్రేఖ రెండు సమాంతర రేఖలను {th}° వద్ద కలుస్తుంది. సదృశ కోణాలు ({th}°, {th}°), ఏకాంతర కోణాలు ({th}°, {th}°) సమానం.",
  "t1x":"రెండు రేఖలు {th}° వద్ద కలుస్తాయి. బిందువుకు ఎదురుగా ఉన్న కోణం (శీర్షాభిముఖ) కూడా {th}°.",
  "t2":"సరళ రేఖపై కోణాల మొత్తం 180°: {th}° + {s}° = 180°. కాబట్టి రెండే కొలతలు కనిపిస్తాయి: {th}°, {s}°.",
  "t3p":"ఒకే వైపు అంతర కోణాల మొత్తం 180°: {th}° + {s}° = 180°. అడగండి: రేఖలు సమాంతరం కాకపోతే ఏం మారుతుంది?",
  "t3x":"ఒక బిందువు చుట్టూ ఉన్న అన్ని కోణాల మొత్తం 360°: {th}° + {s}° + {th}° + {s}° = 360°.",
  "t4.rail":"నిజ జీవితంలో: పట్టాలు సమాంతరం, కాబట్టి తిన్నని రోడ్డు రెండు పట్టాలనూ ఒకే కోణం {th}° వద్ద దాటుతుంది.",
  "t4.clock":"ముళ్లు {th}° కోణం చేస్తాయి; మరో వైపు పరావర్తన కోణం {rf}°. అడగండి: ఏ సమయాల్లో అవి సరిగ్గా 90° చేస్తాయి?",
  "t4.ladder":"నిచ్చెన నేలతో {th}° చేస్తుంది, కాబట్టి నిలువు గోడతో {w}° చేస్తుంది: రెండింటి మొత్తం 90° (పూరక కోణాలు).",
  "t4.ladder2":"నిచ్చెన మరో వైపు వాలి ఉంది: అడుగుకు ఒక వైపు {th}°, మరో వైపు {s}°.",
  "t4.scissors":"కత్తెరను ఇంకా తెరిస్తే {th}° పెరుగుతుంది, {s}° తగ్గుతుంది, కానీ రెండింటి మొత్తం ఎప్పుడూ 180°.",
  "q1p":"బోర్డుపై: ఒక తిర్యగ్రేఖ రెండు సమాంతర రేఖలను {th}° వద్ద ఖండిస్తుంది. సదృశ కోణం, ఏకాంతర కోణం, ఒకే వైపు అంతర కోణం కనుగొనండి.",
  "q1x":"బోర్డుపై: రెండు సరళ రేఖలు {th}° వద్ద ఖండించుకుంటాయి. ఖండన బిందువు చుట్టూ మిగిలిన మూడు కోణాలు కనుగొనండి.",
  "s1a":"సదృశ = ఏకాంతర = {th}° (సమాంతర రేఖలు)","s1b":"ఒకే వైపు అంతర కోణం = 180° − {th}° = {s}°","a1p":"{th}°, {th}°, {s}°",
  "s1c":"శీర్షాభిముఖ కోణం = {th}°","s1d":"పక్కన ఉన్న ప్రతి కోణం = 180° − {th}° = {s}°","a1x":"{th}°, {s}°, {s}°",
  "q2":"రెండు కోణాలు ఒక సరళ రేఖపై ఉన్నాయి. ఒకటి {a}°. రెండోది కనుగొనండి.","s2a":"సరళ రేఖపై కోణాల మొత్తం 180°.",
  "q3":"సమాంతర రేఖల మధ్య ఒకే వైపు రెండు అంతర కోణాలు ({e1})°, ({e2})°. x విలువ, రెండు కోణాలు కనుగొనండి.","and":"మరియు",
  "q4":"{h} గంటలకు గడియారం ముళ్లు ఎంత కోణం చేస్తాయి?","s4a":"ప్రతి గంట గుర్తు 360° ÷ 12 = 30°.",
  "und.clock":"{t} → ముళ్లు {v}° వద్ద",
  "c.vo":"శీర్షాభిముఖ","c.co":"సదృశ","c.alt":"ఏకాంతర","c.ci":"ఒకే వైపు అంతర","c.lp":"సరళ రేఖ","c.rf":"పరావర్తన","c.pt":"బిందువు చుట్టూ","c.th":"కోణం θ","c.all":"అన్ని కోణాలు",
  "ex.protractor":"📐 కోణమానిని, కోణాల పేర్లు",
  "ex.corner":"📚 అలమర బ్రాకెట్ (లంబం, పూరక)",
  "ex.fence":"🚧 రెండు కంచెలు: సమాంతరమా కాదా?",
  "v.kind":"కోణం రకం",
  "v.comp":"పూరకం (90° − θ)",
  "v.co2":"రెండో రేఖ వద్ద కోణం",
  "k.acute":"అల్ప కోణం",
  "k.right":"లంబకోణం",
  "k.obtuse":"అధిక కోణం",
  "t1b":"∠A⁠B⁠C = {th}°: B శీర్షం, BA, BC భుజాలు. ఇది {kind}; మరో వైపు పరావర్తన కోణం {rf}°.",
  "t2b":"బిందువు ఒక స్థానాన్ని సూచిస్తుంది; రేఖాఖండానికి రెండు అంత్య బిందువులు; కిరణం ఒక బిందువు నుంచి మొదలై అనంతంగా పోతుంది; రేఖ రెండు వైపులా అనంతం. ఒకే బిందువు నుంచి రెండు కిరణాలు కోణం.",
  "t3b":"అడగండి: భుజం BA పై 0 నుంచి కోణమానిని చదవండి. ఏ స్కేలు {th}°, ఏది {s}° చూపిస్తుంది?",
  "t4.protractor":"కోణాల రకాలు: అల్ప కోణం 90° కంటే తక్కువ, లంబకోణం 90°, అధిక కోణం 90°, 180° మధ్య, సరళ కోణం 180°, పరావర్తన కోణం 180°, 360° మధ్య.",
  "t1c":"గోడ, అలమర లంబంగా ఉన్నాయి (90°). బ్రాకెట్ లంబకోణాన్ని {th}°, {w}° గా విభజిస్తుంది: పూరక కోణాలు.",
  "t1cx":"బ్రాకెట్ గోడ రేఖను దాటి వాలింది: {th}°, 90° కంటే తక్కువ కాదు, కాబట్టి పూరకం లేదు; దాని సంపూరకం {s}°.",
  "t2c":"లంబ రేఖలు 90° వద్ద కలుస్తాయి. పూరక కోణాల మొత్తం 90°; సంపూరక కోణాల మొత్తం 180°.",
  "t3c":"అడగండి: రెండు అల్ప కోణాలు సంపూరకాలు కాగలవా? (కాదు: 90° లోపు రెండు కోణాల మొత్తం 180° కంటే తక్కువ.)",
  "t4.corner":"ఖచ్చితమైన నిర్వచనాలు: లంబ రేఖలు లంబకోణంలో కలుస్తాయి; సమాంతర రేఖలు ఒకే తలంలో ఉండి ఎంత పొడిగించినా కలవవు.",
  "t1n":"తిర్యగ్రేఖ ఒక కంచెను {th}° వద్ద, మరొకదాన్ని {th8}° వద్ద ఖండిస్తుంది. సదృశ కోణాలు సమానం కావు, కాబట్టి కంచెలు సమాంతరం కావు.",
  "t2n":"సమాంతర రేఖల పరీక్ష: సదృశ (లేదా ఏకాంతర) కోణాలు సమానమైతే రేఖలు సమాంతరం; లేకుంటే ఎక్కడో కలుస్తాయి.",
  "t3n":"అడగండి: కంచెలు ఏ వైపు కలుస్తాయి: దూరం తగ్గే వైపా, పెరిగే వైపా?",
  "t4.fence":"నిర్మాణ కార్మికులు పట్టాలు, కంచెలను ఇలాగే పరీక్షిస్తారు: రెండు ఖండనల వద్ద సమాన కోణాలు అంటే నిజంగా సమాంతరం.",
  "q1b":"బోర్డుపై: ∠A⁠B⁠C = {th}°. దాని శీర్షం, భుజాలు చెప్పండి, కోణం రకం చెప్పండి, పరావర్తన కోణం కనుగొనండి.",
  "s1e":"శీర్షం B; భుజాలు BA, BC",
  "s1f":"పరావర్తన కోణం = 360° − {th}° = {rf}°",
  "a1b":"{kind}; పరావర్తన {rf}°",
  "q1c":"బోర్డుపై: ఒక బ్రాకెట్ లంబకోణాన్ని రెండుగా విభజిస్తుంది; ఒక భాగం {th}°. రెండో భాగం కనుగొనండి.",
  "s1g":"రెండు భాగాలు పూరకాలు: వాటి మొత్తం 90°",
  "a1c":"{w}°",
  "q1cx":"బోర్డుపై: {th}° కోణం గోడకు ఆనుకుని ఉంది. దానికి పూరకం ఉందా? సంపూరకం కనుగొనండి.",
  "s1h":"90° కంటే తక్కువ కోణాలకే పూరకం ఉంటుంది",
  "a1cx":"పూరకం లేదు; సంపూరకం {s}°",
  "q1n":"బోర్డుపై: ఒక తిర్యగ్రేఖ సదృశ స్థానాల్లో ఒక కంచెతో {th}°, మరొకదానితో {th8}° చేస్తుంది. కంచెలు సమాంతరమా?",
  "s1i":"సమాంతర రేఖలకు సదృశ కోణాలు సమానం కావాలి",
  "a1n":"కాదు: {th}° ≠ {th8}°, కాబట్టి కంచెలు కలుస్తాయి",
  "q5":"రెండు కోణాలు పూరకాలు. ఒకటి {a}°. రెండోది కనుగొనండి.",
  "s5a":"పూరక కోణాల మొత్తం 90°",
  "c.point":"బిందువు",
  "c.seg":"రేఖాఖండం",
  "c.ray":"కిరణం",
  "c.line":"రేఖ",
  "c.vertex":"శీర్షం",
  "c.perp":"లంబం",
  "c.comp":"పూరక కోణాలు",
  "c.notpar":"సమాంతరం కాదు: కలుస్తాయి"
 },
 ta:{
  "sw.kAc":"<b>குறுங்கோணம்</b> (செங்கோணம் 90° ஐ விடச் சிறியது)","sw.kRt":"<b>செங்கோணம்</b> (சரியாக 90°, புத்தகத்தின் மூலை போல)","sw.kOb":"<b>விரிகோணம்</b> (90° க்கும் 180° க்கும் இடையே)","sw.rail0":"ஒரு நேரான சாலை இரண்டு இருப்புப்பாதைத் தண்டவாளங்களைக் கடக்கிறது. தண்டவாளங்கள் <b>இணையானவை</b> (எப்போதும் ஒரே இடைவெளி, ஒருபோதும் சந்திக்காது). சாலை ஒவ்வொரு தண்டவாளத்துடனும் உண்டாக்கும் கோணம்: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.lad0":"ஓர் ஏணி தரையையும் ஓர் அலமாரியையும் கடந்து சாய்ந்துள்ளது. தரையும் அலமாரியும் <b>இணையானவை</b> (எப்போதும் ஒரே இடைவெளி). ஏணி ஒவ்வொன்றுடனும் உண்டாக்கும் கோணம்: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.par1":"நேர்கோட்டில் அடுத்தடுத்த இரண்டு கோணங்களின் கூடுதல் எப்போதும் <b>180°</b> (அரைச் சுற்று). இணைகோடுகளைக் கடக்கும் கோடு இரண்டு இடங்களிலும் <b>அதே கோணங்களை</b> உண்டாக்குகிறது.","sw.par2":"இளஞ்சிவப்புக் கோணம் {th} அருகே ஒரு நீலக் கோணம் உள்ளது: 180 − {a} = <b>{s}</b>.","sw.par2r":"எனவே 8 கோணங்களும் செங்கோணங்கள்.","sw.par2g":"எனவே 8 கோணங்களில் ஒவ்வொன்றும் {th} அல்லது {s}.","sw.par3l":"இரண்டு வெட்டும் இடங்களிலும் பொருந்தும் மூலைகள் (ஒத்த கோணங்கள்) சமம்; \"Z\" வடிவ இணையும் (ஒன்றுவிட்ட கோணங்கள்) சமம்.","sw.par3":"இரண்டு வெட்டும் இடங்களிலும் பொருந்தும் மூலைகள் (ஒத்த கோணங்கள்) சமம், \"Z\" வடிவ இணையும் (ஒன்றுவிட்ட கோணங்கள்) சமம். ஒரே பக்கத்தில் உள்ள இரண்டு உள் கோணங்களின் கூடுதல் 180°: {a} + {b} = 180.","sw.ladW":"செங்குத்துச் சுவருடன் ஏணி உண்டாக்கும் கோணம் 90 − {a} = <b>{w}</b>, ஏனெனில் தரையும் சுவரும் செங்கோணத்தில் சந்திக்கின்றன.","sw.lad90":"90° இல் ஏணி சுவரோடு ஒட்டி நேராக நிற்கிறது.","sw.ladO":"கோணம் {th} எனில் ஏணி மறுபக்கம் சாய்கிறது, எனவே அதன் மறுபக்கக் கோணம் {s}.","sw.parTry":"முயன்று பாருங்கள்: கோண நகர்த்தியை நகர்த்துங்கள். இளஞ்சிவப்புக் கோணங்கள் எல்லாம் ஒன்றாக மாறுகின்றன, நீலக் கோணங்கள் எதிர்த் திசையில் மாறுகின்றன.","sw.cl0":"கடிகாரத்தின் இரண்டு முட்களுக்கு இடையிலான கோணம்: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.cl1":"ஒரு புள்ளியைச் சுற்றி ஒரு முழுச் சுற்று <b>360°</b>. எனவே முட்களுக்கு இடையே ஒரு பக்கக் கோணமும் மறுபக்கக் கோணமும் சேர்ந்து எப்போதும் 360°.","sw.cl2":"மறுபக்கம் உள்ள பெரிய கோணம் (<b>பின்வளை</b> கோணம், 180° ஐ விடப் பெரியது) 360 − {a} = <b>{rf}</b>.","sw.cl3":"சிறிய கோணம் {th}: இது {kind}.","sw.clTry":"முயன்று பாருங்கள்: நகர்த்தியை 90 க்குக் கொண்டு செல்லுங்கள், 3 மணி போல முட்கள் செங்கோணம் உண்டாக்குவதைப் பாருங்கள்.","sw.x0":"திறந்த கத்தரிக்கோலின் இரண்டு அலகுகளும் X போல வெட்டிக்கொள்கின்றன. அவை உண்டாக்கும் இளஞ்சிவப்புக் கோணம்: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.x1":"நேர்கோட்டில் அடுத்தடுத்த இரண்டு கோணங்களின் கூடுதல் <b>180°</b> (அரைச் சுற்று). வெட்டும் புள்ளிக்கு நேர் எதிரே உள்ள கோணம் (குத்தெதிர்க் கோணம்) எப்போதும் <b>சமம்</b>.","sw.x2":"இளஞ்சிவப்புக் கோணம் {th} அருகே: 180 − {a} = <b>{s}</b> (நீலம்). அதற்கு நேர் எதிரே: மீண்டும் {th}.","sw.x3":"நான்கும் சேர்ந்து: {a} + {b} + {a} + {b} = 360, ஒரு முழுச் சுற்று.","sw.xTry":"முயன்று பாருங்கள்: நகர்த்தியால் கத்தரிக்கோலை இன்னும் திறங்கள்: இளஞ்சிவப்புக் கோணம் பெரிதாகிறது, நீலம் சிறிதாகிறது, இருந்தும் இரண்டும் சேர்ந்து 180°.","sw.b0":"இரண்டு கரங்கள் (கதிர்கள்: ஒரு புள்ளியிலிருந்து தொடங்கி நீளும் நேர்கோடுகள்) மூலை B இலிருந்து தொடங்குகின்றன, அதுவே <b>உச்சி</b>. பாகைமானி அவற்றுக்கு இடையிலான கோணத்தை அளக்கிறது: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.b1":"கோணங்களுக்கு அளவைப் பொறுத்துப் பெயர்கள்: 90° க்குக் குறைவு குறுங்கோணம், சரியாக 90° செங்கோணம், 90° க்கும் 180° க்கும் இடையே விரிகோணம், 180° க்கு மேல் பின்வளை கோணம்.","sw.b2":"இந்தக் கோணம் {th}: இது {kind}.","sw.b3":"உச்சியைச் சுற்றி மறுபக்கமாகச் சென்றால் பின்வளை கோணம் கிடைக்கிறது: 360 − {a} = <b>{rf}</b>.","sw.bTry":"முயன்று பாருங்கள்: நகர்த்தியை 90 ஐத் தாண்டி நகர்த்தி, இளஞ்சிவப்புக் கோணத்தின் பெயர் மாறுவதைப் பாருங்கள்.","sw.c0":"ஓர் அலமாரி சுவரைச் செங்கோணத்தில் (90°, புத்தகத்தின் மூலை போல) சந்திக்கிறது. சாய்வான தாங்கி அலமாரியுடன் உண்டாக்கும் கோணம்: {a}° (பாகைகள்; ஒரு முழுச் சுற்று 360°).","sw.c1":"90° இல் சந்திக்கும் கோடுகள் <b>செங்குத்தானவை</b>. கூடுதல் 90° ஆகும் இரண்டு கோணங்கள் <b>நிரப்புக் கோணங்கள்</b>; கூடுதல் 180° ஆகும் இரண்டு கோணங்கள் மிகைநிரப்புக் கோணங்கள்.","sw.c2":"தாங்கி 90° மூலையைப் பிரிக்கிறது, எனவே மற்றப் பகுதி 90 − {a} = <b>{w}</b>. {th}, {w} இரண்டும் நிரப்புக் கோணங்கள்.","sw.c2r":"{th} ஏற்கெனவே முழுச் செங்கோணம், எனவே இதற்கு <b>நிரப்புக் கோணம் இல்லை</b> (எந்த நேர்மக் கோணத்தைக் கூட்டினாலும் 90° வராது). இதன் மிகைநிரப்புக் கோணம் 180 − {a} = {s}.","sw.c2o":"{th} என்பது 90° ஐ விட அதிகம், எனவே இதற்கு <b>நிரப்புக் கோணம் இல்லை</b> (எந்த நேர்மக் கோணத்தைக் கூட்டினாலும் 90° வராது). இதன் மிகைநிரப்புக் கோணம் 180 − {a} = {s}.","sw.cTry":"முயன்று பாருங்கள்: நகர்த்தியை நகர்த்தி, மூலையின் இளஞ்சிவப்பு, நீலப் பகுதிகள் பச்சை 90° ஐப் பகிர்வதைப் பாருங்கள்.","sw.f0":"ஒரு நேர்கோடு (குறுக்குவெட்டி) இரண்டு வேலிகளைக் கடக்கிறது. முதல் வேலியுடன் அது உண்டாக்கும் கோணம் {th}, இரண்டாவதுடன் {t8}.","sw.f1":"கடக்கும் கோடு இரண்டுடனும் <b>அதே கோணத்தை</b> உண்டாக்கினால் மட்டுமே அந்தக் கோடுகள் <b>இணையானவை</b> (ஒருபோதும் சந்திக்காது).","sw.f2":"இங்கே {th}, {t8} வேறுவேறு ({a8} − {a} = 8), எனவே வேலிகள் <b>இணையானவை அல்ல</b>: வெகுதூரம் சென்றால் அவை சந்திக்கும்.","sw.f2x":"(கவனம்: வெட்டும் இடத்தில் கோணம் 180° ஐ விடக் குறைவாக இருக்க வேண்டும், எனவே இங்கே இரண்டாவது கோணம் சாத்தியமில்லை; சிறிய கோணத்தை எடுங்கள்.)","sw.f3":"கட்டுநர்கள் தண்டவாளங்களையும் வேலிகளையும் இப்படித்தான் சோதிக்கிறார்கள்: இரண்டு வெட்டும் இடங்களிலும் கோணங்கள் சமமானால் உண்மையிலேயே இணை.","sw.fTry":"முயன்று பாருங்கள்: நகர்த்தியை நகர்த்துங்கள். இரண்டு கோணங்களுக்கும் இடையே எப்போதும் 8° வேறுபாடு, எனவே வேலிகள் ஒருபோதும் இணையாவதில்லை.",
  "name":"கோணங்களும் இணைகோடுகளும்",
  "fsub":"ஒரு நேர்கோட்டில் அமையும் கோணங்களின் கூடுதல் 180°; குத்தெதிர் கோணங்கள் சமம்; இணைகோடுகளில் ஒத்த கோணங்களும் ஒன்றுவிட்ட கோணங்களும் சமம், குறுக்குவெட்டியின் ஒரே பக்க உள் கோணங்களின் கூடுதல் 180°",
  "idea":"இரு இணைகோடுகளை வெட்டும் கோடு இரு வெட்டுப் புள்ளிகளிலும் ஒரே கோணங்களை உருவாக்குகிறது; எனவே 8 கோணங்களுக்கும் இரண்டே அளவுகள்: θ, 180° − θ.",
  "p.th":"கோணம் θ",
  "ex.rail":"🛤️ இருப்புப்பாதையைக் கடக்கும் சாலை","ex.clock":"🕓 கடிகார முட்கள்","ex.ladder":"🪜 தரையையும் அலமாரியையும் வெட்டும் ஏணி","ex.scissors":"✂️ திறந்த கத்தரிக்கோல்",
  "v.th":"θ","v.vo":"குத்தெதிர்","v.lp":"θ உடன் நேர்கோட்டில்","v.co":"ஒத்த","v.alt":"ஒன்றுவிட்ட","v.ci":"ஒரே பக்க உள் கோணம்","v.rf":"பின்வளை கோணம்","v.wall":"சுவருடன் கோணம்",
  "t1p":"குறுக்குவெட்டி இரு இணைகோடுகளையும் {th}°-இல் சந்திக்கிறது. ஒத்த கோணங்கள் ({th}°, {th}°), ஒன்றுவிட்ட கோணங்கள் ({th}°, {th}°) சமம்.",
  "t1x":"இரு கோடுகள் {th}°-இல் சந்திக்கின்றன. புள்ளிக்கு எதிரே உள்ள கோணமும் (குத்தெதிர்) {th}°.",
  "t2":"நேர்கோட்டில் அமையும் கோணங்களின் கூடுதல் 180°: {th}° + {s}° = 180°. எனவே இரண்டே அளவுகள்: {th}°, {s}°.",
  "t3p":"ஒரே பக்க உள் கோணங்களின் கூடுதல் 180°: {th}° + {s}° = 180°. கேளுங்கள்: கோடுகள் இணையாக இல்லையெனில் என்ன மாறும்?",
  "t3x":"ஒரு புள்ளியைச் சுற்றியுள்ள எல்லாக் கோணங்களின் கூடுதல் 360°: {th}° + {s}° + {th}° + {s}° = 360°.",
  "t4.rail":"நிஜ வாழ்வில்: தண்டவாளங்கள் இணையானவை, எனவே நேரான சாலை இரு தண்டவாளங்களையும் ஒரே கோணம் {th}°-இல் கடக்கிறது.",
  "t4.clock":"முட்கள் {th}° உருவாக்குகின்றன; மறுபக்கப் பின்வளை கோணம் {rf}°. கேளுங்கள்: எந்த நேரங்களில் அவை சரியாக 90° உருவாக்கும்?",
  "t4.ladder":"ஏணி தரையுடன் {th}° உருவாக்குகிறது, எனவே செங்குத்துச் சுவருடன் {w}° உருவாக்குகிறது: இரண்டின் கூடுதல் 90° (நிரப்புக் கோணங்கள்).",
  "t4.ladder2":"ஏணி மறுபக்கம் சாய்ந்துள்ளது: அடியின் ஒரு பக்கம் {th}°, மறுபக்கம் {s}°.",
  "t4.scissors":"கத்தரிக்கோலை மேலும் திறந்தால் {th}° பெரிதாகிறது, {s}° சிறிதாகிறது; ஆனால் இரண்டின் கூடுதல் எப்போதும் 180°.",
  "q1p":"பலகையில்: ஒரு குறுக்குவெட்டி இரு இணைகோடுகளை {th}°-இல் வெட்டுகிறது. ஒத்த கோணம், ஒன்றுவிட்ட கோணம், ஒரே பக்க உள் கோணம் காண்க.",
  "q1x":"பலகையில்: இரு நேர்கோடுகள் {th}°-இல் வெட்டிக்கொள்கின்றன. வெட்டுப் புள்ளியைச் சுற்றி மற்ற மூன்று கோணங்களைக் காண்க.",
  "s1a":"ஒத்த = ஒன்றுவிட்ட = {th}° (இணைகோடுகள்)","s1b":"ஒரே பக்க உள் கோணம் = 180° − {th}° = {s}°","a1p":"{th}°, {th}°, {s}°",
  "s1c":"குத்தெதிர் கோணம் = {th}°","s1d":"அடுத்துள்ள ஒவ்வொரு கோணமும் = 180° − {th}° = {s}°","a1x":"{th}°, {s}°, {s}°",
  "q2":"இரு கோணங்கள் ஒரு நேர்கோட்டில் உள்ளன. ஒன்று {a}°. மற்றதைக் காண்க.","s2a":"நேர்கோட்டில் அமையும் கோணங்களின் கூடுதல் 180°.",
  "q3":"இணைகோடுகளுக்கிடையே ஒரே பக்க இரு உள் கோணங்கள் ({e1})°, ({e2})°. x-ஐயும் இரு கோணங்களையும் காண்க.","and":"மற்றும்",
  "q4":"{h} மணிக்குக் கடிகார முட்கள் எவ்வளவு கோணம் உருவாக்கும்?","s4a":"ஒவ்வொரு மணிக் குறியும் 360° ÷ 12 = 30°.",
  "und.clock":"{t} → முட்கள் {v}°",
  "c.vo":"குத்தெதிர்","c.co":"ஒத்த","c.alt":"ஒன்றுவிட்ட","c.ci":"ஒரே பக்க உள்","c.lp":"நேர்கோடு","c.rf":"பின்வளை","c.pt":"புள்ளியைச் சுற்றி","c.th":"கோணம் θ","c.all":"எல்லாக் கோணங்களும்",
  "ex.protractor":"📐 கோணமானியும் கோணப் பெயர்களும்",
  "ex.corner":"📚 அலமாரித் தாங்கி (செங்குத்து, நிரப்புக் கோணம்)",
  "ex.fence":"🚧 இரு வேலிகள்: இணையா இல்லையா?",
  "v.kind":"கோண வகை",
  "v.comp":"நிரப்புக் கோணம் (90° − θ)",
  "v.co2":"மற்றக் கோட்டில் கோணம்",
  "k.acute":"குறுங்கோணம்",
  "k.right":"செங்கோணம்",
  "k.obtuse":"விரிகோணம்",
  "t1b":"∠A⁠B⁠C = {th}°: B உச்சி, BA, BC புயங்கள். இது {kind}; மறுபக்கப் பின்வளைகோணம் {rf}°.",
  "t2b":"புள்ளி ஓர் இடத்தைக் குறிக்கும்; கோட்டுத்துண்டுக்கு இரு முனைப்புள்ளிகள்; கதிர் ஒரு புள்ளியில் தொடங்கி முடிவின்றிச் செல்லும்; கோடு இரு பக்கமும் முடிவின்றிச் செல்லும். ஒரே புள்ளியிலிருந்து இரு கதிர்கள் ஒரு கோணம்.",
  "t3b":"கேளுங்கள்: புயம் BA இல் 0 இலிருந்து கோணமானியைப் படியுங்கள். எந்த அளவுகோல் {th}°, எது {s}° காட்டுகிறது?",
  "t4.protractor":"கோண வகைகள்: குறுங்கோணம் 90°-க்குக் குறைவு, செங்கோணம் 90°, விரிகோணம் 90°-க்கும் 180°-க்கும் இடையே, நேர்கோணம் 180°, பின்வளைகோணம் 180°-க்கும் 360°-க்கும் இடையே.",
  "t1c":"சுவரும் அலமாரியும் செங்குத்து (90°). தாங்கி செங்கோணத்தை {th}°, {w}° எனப் பிரிக்கிறது: நிரப்புக் கோணங்கள்.",
  "t1cx":"தாங்கி சுவர்க் கோட்டைத் தாண்டிச் சாய்ந்துள்ளது: {th}°, 90°-க்குக் குறைவல்ல; எனவே நிரப்புக் கோணம் இல்லை; மிகைநிரப்புக் கோணம் {s}°.",
  "t2c":"செங்குத்துக் கோடுகள் 90° இல் சந்திக்கின்றன. நிரப்புக் கோணங்களின் கூடுதல் 90°; மிகைநிரப்புக் கோணங்களின் கூடுதல் 180°.",
  "t3c":"கேளுங்கள்: இரு குறுங்கோணங்கள் மிகைநிரப்புக் கோணங்களாக இருக்க முடியுமா? (இல்லை: 90°-க்குக் குறைவான இரு கோணங்களின் கூடுதல் 180°-க்குக் குறைவு.)",
  "t4.corner":"துல்லியமான வரையறை: செங்குத்துக் கோடுகள் செங்கோணத்தில் சந்திக்கும்; இணைகோடுகள் ஒரே தளத்தில் இருந்து எவ்வளவு நீட்டினாலும் சந்திக்காது.",
  "t1n":"குறுக்குவெட்டி ஒரு வேலியை {th}° இலும் மற்றதை {th8}° இலும் வெட்டுகிறது. ஒத்த கோணங்கள் சமமல்ல; எனவே வேலிகள் இணையல்ல.",
  "t2n":"இணைகோடு சோதனை: ஒத்த (அல்லது ஒன்றுவிட்ட) கோணங்கள் சமமானால் கோடுகள் இணை; இல்லையேல் எங்காவது சந்திக்கும்.",
  "t3n":"கேளுங்கள்: வேலிகள் எந்தப் பக்கம் சந்திக்கும்: இடைவெளி குறையும் பக்கமா, கூடும் பக்கமா?",
  "t4.fence":"கட்டுநர்கள் தண்டவாளங்களையும் வேலிகளையும் இப்படிச் சோதிக்கின்றனர்: இரு வெட்டுகளிலும் சம கோணம் என்றால் உண்மையில் இணை.",
  "q1b":"பலகையில்: ∠A⁠B⁠C = {th}°. உச்சி, புயங்களைக் கூறி, கோண வகையைச் சொல்லி, பின்வளைகோணத்தைக் காண்க.",
  "s1e":"உச்சி B; புயங்கள் BA, BC",
  "s1f":"பின்வளைகோணம் = 360° − {th}° = {rf}°",
  "a1b":"{kind}; பின்வளை {rf}°",
  "q1c":"பலகையில்: ஒரு தாங்கி செங்கோணத்தை இரண்டாகப் பிரிக்கிறது; ஒரு பகுதி {th}°. மற்றப் பகுதியைக் காண்க.",
  "s1g":"இரு பகுதிகளும் நிரப்புக் கோணங்கள்: கூடுதல் 90°",
  "a1c":"{w}°",
  "q1cx":"பலகையில்: {th}° கோணம் சுவரை ஒட்டி உள்ளது. அதற்கு நிரப்புக் கோணம் உண்டா? மிகைநிரப்புக் கோணத்தைக் காண்க.",
  "s1h":"90°-க்குக் குறைவான கோணங்களுக்கே நிரப்புக் கோணம் உண்டு",
  "a1cx":"நிரப்புக் கோணம் இல்லை; மிகைநிரப்பு {s}°",
  "q1n":"பலகையில்: ஒரு குறுக்குவெட்டி ஒத்த நிலைகளில் ஒரு வேலியுடன் {th}°, மற்றதுடன் {th8}° உருவாக்குகிறது. வேலிகள் இணையா?",
  "s1i":"இணைகோடுகளுக்கு ஒத்த கோணங்கள் சமமாக இருக்க வேண்டும்",
  "a1n":"இல்லை: {th}° ≠ {th8}°, எனவே வேலிகள் சந்திக்கும்",
  "q5":"இரு கோணங்கள் நிரப்புக் கோணங்கள். ஒன்று {a}°. மற்றதைக் காண்க.",
  "s5a":"நிரப்புக் கோணங்களின் கூடுதல் 90°",
  "c.point":"புள்ளி",
  "c.seg":"கோட்டுத்துண்டு",
  "c.ray":"கதிர்",
  "c.line":"கோடு",
  "c.vertex":"உச்சி",
  "c.perp":"செங்குத்து",
  "c.comp":"நிரப்புக் கோணங்கள்",
  "c.notpar":"இணையல்ல: சந்திக்கும்"
 },
 kn:{
  "sw.kAc":"<b>ಲಘುಕೋನ</b> (ಲಂಬಕೋನ 90° ಗಿಂತ ಚಿಕ್ಕದು)","sw.kRt":"<b>ಲಂಬಕೋನ</b> (ಸರಿಯಾಗಿ 90°, ಪುಸ್ತಕದ ಮೂಲೆಯಂತೆ)","sw.kOb":"<b>ವಿಶಾಲಕೋನ</b> (90° ಮತ್ತು 180° ನಡುವೆ)","sw.rail0":"ಒಂದು ನೇರ ರಸ್ತೆ ಎರಡು ರೈಲು ಹಳಿಗಳನ್ನು ದಾಟುತ್ತದೆ. ಹಳಿಗಳು <b>ಸಮಾಂತರ</b> (ಯಾವಾಗಲೂ ಒಂದೇ ಅಂತರ, ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ). ರಸ್ತೆ ಪ್ರತಿ ಹಳಿಯೊಂದಿಗೆ ಮಾಡುವ ಕೋನ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.lad0":"ಒಂದು ಏಣಿ ನೆಲ ಮತ್ತು ಒಂದು ಕಪಾಟನ್ನು ದಾಟಿ ಒರಗಿದೆ. ನೆಲ ಮತ್ತು ಕಪಾಟು <b>ಸಮಾಂತರ</b> (ಯಾವಾಗಲೂ ಒಂದೇ ಅಂತರ). ಏಣಿ ಪ್ರತಿಯೊಂದರೊಂದಿಗೆ ಮಾಡುವ ಕೋನ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.par1":"ಸರಳ ರೇಖೆಯ ಮೇಲೆ ಪಕ್ಕಪಕ್ಕದ ಎರಡು ಕೋನಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ <b>180°</b> (ಅರ್ಧ ಸುತ್ತು). ಸಮಾಂತರ ರೇಖೆಗಳನ್ನು ದಾಟುವ ರೇಖೆ ಎರಡೂ ಕಡೆ <b>ಅದೇ ಕೋನಗಳನ್ನು</b> ಮಾಡುತ್ತದೆ.","sw.par2":"ಗುಲಾಬಿ ಕೋನ {th} ಪಕ್ಕದಲ್ಲಿ ಒಂದು ನೀಲಿ ಕೋನವಿದೆ: 180 − {a} = <b>{s}</b>.","sw.par2r":"ಆದ್ದರಿಂದ 8 ಕೋನಗಳೂ ಲಂಬಕೋನಗಳು.","sw.par2g":"ಆದ್ದರಿಂದ 8 ಕೋನಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {th} ಅಥವಾ {s}.","sw.par3l":"ಎರಡು ಛೇದನ ಸ್ಥಳಗಳಲ್ಲಿ ಹೊಂದುವ ಮೂಲೆಗಳು (ಅನುರೂಪ ಕೋನಗಳು) ಸಮ; \"Z\" ಆಕಾರದ ಜೋಡಿಯೂ (ಪರ್ಯಾಯ ಕೋನಗಳು) ಸಮ.","sw.par3":"ಎರಡು ಛೇದನ ಸ್ಥಳಗಳಲ್ಲಿ ಹೊಂದುವ ಮೂಲೆಗಳು (ಅನುರೂಪ ಕೋನಗಳು) ಸಮ, \"Z\" ಆಕಾರದ ಜೋಡಿಯೂ (ಪರ್ಯಾಯ ಕೋನಗಳು) ಸಮ. ಒಂದೇ ಬದಿಯ ಎರಡು ಒಳಕೋನಗಳ ಮೊತ್ತ 180°: {a} + {b} = 180.","sw.ladW":"ನೇರವಾಗಿ ನಿಂತ ಗೋಡೆಯೊಂದಿಗೆ ಏಣಿ ಮಾಡುವ ಕೋನ 90 − {a} = <b>{w}</b>, ಏಕೆಂದರೆ ನೆಲ ಮತ್ತು ಗೋಡೆ ಲಂಬಕೋನದಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ.","sw.lad90":"90° ನಲ್ಲಿ ಏಣಿ ಗೋಡೆಗೆ ಅಂಟಿಕೊಂಡು ನೇರವಾಗಿ ನಿಲ್ಲುತ್ತದೆ.","sw.ladO":"ಕೋನ {th} ಆದರೆ ಏಣಿ ಇನ್ನೊಂದು ಕಡೆ ಒರಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಇನ್ನೊಂದು ಬದಿಯ ಕೋನ {s}.","sw.parTry":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಎಲ್ಲ ಗುಲಾಬಿ ಕೋನಗಳು ಒಟ್ಟಿಗೆ ಬದಲಾಗುತ್ತವೆ, ನೀಲಿ ಕೋನಗಳು ವಿರುದ್ಧವಾಗಿ ಬದಲಾಗುತ್ತವೆ.","sw.cl0":"ಗಡಿಯಾರದ ಎರಡು ಮುಳ್ಳುಗಳ ನಡುವಿನ ಕೋನ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.cl1":"ಒಂದು ಬಿಂದುವಿನ ಸುತ್ತ ಒಂದು ಪೂರ್ಣ ಸುತ್ತು <b>360°</b>. ಆದ್ದರಿಂದ ಮುಳ್ಳುಗಳ ನಡುವೆ ಒಂದು ಕಡೆಯ ಕೋನ ಮತ್ತು ಇನ್ನೊಂದು ಕಡೆಯ ಕೋನ ಸೇರಿ ಯಾವಾಗಲೂ 360°.","sw.cl2":"ಇನ್ನೊಂದು ಕಡೆಯ ದೊಡ್ಡ ಕೋನ (<b>ಪ್ರತಿಬಿಂಬ</b> ಕೋನ, 180° ಗಿಂತ ದೊಡ್ಡದು) 360 − {a} = <b>{rf}</b>.","sw.cl3":"ಚಿಕ್ಕ ಕೋನ {th}: ಇದು {kind}.","sw.clTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್ ಅನ್ನು 90 ಕ್ಕೆ ತನ್ನಿ, 3 ಗಂಟೆಯಲ್ಲಿರುವಂತೆ ಮುಳ್ಳುಗಳು ಲಂಬಕೋನ ಮಾಡುವುದನ್ನು ನೋಡಿ.","sw.x0":"ತೆರೆದ ಕತ್ತರಿಯ ಎರಡು ಅಲಗುಗಳು X ನಂತೆ ಛೇದಿಸುತ್ತವೆ. ಅವು ಮಾಡುವ ಗುಲಾಬಿ ಕೋನ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.x1":"ಸರಳ ರೇಖೆಯ ಮೇಲೆ ಪಕ್ಕಪಕ್ಕದ ಎರಡು ಕೋನಗಳ ಮೊತ್ತ <b>180°</b> (ಅರ್ಧ ಸುತ್ತು). ಛೇದನ ಬಿಂದುವಿನ ನೇರ ಎದುರಿನ ಕೋನ (ಶೃಂಗಾಭಿಮುಖ ಕೋನ) ಯಾವಾಗಲೂ <b>ಸಮ</b>.","sw.x2":"ಗುಲಾಬಿ ಕೋನ {th} ಪಕ್ಕದಲ್ಲಿ: 180 − {a} = <b>{s}</b> (ನೀಲಿ). ಅದರ ನೇರ ಎದುರು: ಮತ್ತೆ {th}.","sw.x3":"ನಾಲ್ಕೂ ಸೇರಿ: {a} + {b} + {a} + {b} = 360, ಒಂದು ಪೂರ್ಣ ಸುತ್ತು.","sw.xTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್‌ನಿಂದ ಕತ್ತರಿಯನ್ನು ಇನ್ನಷ್ಟು ತೆರೆಯಿರಿ: ಗುಲಾಬಿ ಕೋನ ಬೆಳೆಯುತ್ತದೆ, ನೀಲಿ ಕುಗ್ಗುತ್ತದೆ, ಆದರೂ ಎರಡೂ ಸೇರಿ 180°.","sw.b0":"ಎರಡು ಬಾಹುಗಳು (ಕಿರಣಗಳು: ಒಂದು ಬಿಂದುವಿನಿಂದ ಹೊರಟು ಮುಂದುವರಿಯುವ ಸರಳ ರೇಖೆಗಳು) ಮೂಲೆ B ಯಿಂದ ಆರಂಭವಾಗುತ್ತವೆ, ಅದೇ <b>ಶೃಂಗ</b>. ಕೋನಮಾಪಕ ಅವುಗಳ ನಡುವಿನ ಕೋನವನ್ನು ಅಳೆಯುತ್ತದೆ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.b1":"ಕೋನಗಳಿಗೆ ಅಳತೆಯ ಪ್ರಕಾರ ಹೆಸರು: 90° ಗಿಂತ ಕಡಿಮೆ ಲಘುಕೋನ, ಸರಿಯಾಗಿ 90° ಲಂಬಕೋನ, 90° ಮತ್ತು 180° ನಡುವೆ ವಿಶಾಲಕೋನ, 180° ಗಿಂತ ಹೆಚ್ಚು ಪ್ರತಿಬಿಂಬ ಕೋನ.","sw.b2":"ಈ ಕೋನ {th}: ಇದು {kind}.","sw.b3":"ಶೃಂಗದ ಸುತ್ತ ಇನ್ನೊಂದು ಕಡೆಯಿಂದ ತಿರುಗಿದರೆ ಪ್ರತಿಬಿಂಬ ಕೋನ ಸಿಗುತ್ತದೆ: 360 − {a} = <b>{rf}</b>.","sw.bTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್ ಅನ್ನು 90 ದಾಟಿಸಿ ಗುಲಾಬಿ ಕೋನದ ಹೆಸರು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.c0":"ಒಂದು ಕಪಾಟು ಗೋಡೆಯನ್ನು ಲಂಬಕೋನದಲ್ಲಿ (90°, ಪುಸ್ತಕದ ಮೂಲೆಯಂತೆ) ಸಂಧಿಸುತ್ತದೆ. ಓರೆಯಾದ ಆಧಾರ ಕಪಾಟಿನೊಂದಿಗೆ ಮಾಡುವ ಕೋನ: {a}° (ಡಿಗ್ರಿ; ಒಂದು ಪೂರ್ಣ ಸುತ್ತು 360°).","sw.c1":"90° ನಲ್ಲಿ ಸಂಧಿಸುವ ರೇಖೆಗಳು <b>ಲಂಬ</b> ರೇಖೆಗಳು. ಮೊತ್ತ 90° ಆಗುವ ಎರಡು ಕೋನಗಳು <b>ಪೂರಕ ಕೋನಗಳು</b>; ಮೊತ್ತ 180° ಆಗುವ ಎರಡು ಕೋನಗಳು ಸಂಪೂರಕ ಕೋನಗಳು.","sw.c2":"ಆಧಾರ 90° ಮೂಲೆಯನ್ನು ವಿಭಜಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳಿದ ಭಾಗ 90 − {a} = <b>{w}</b>. {th} ಮತ್ತು {w} ಪೂರಕ ಕೋನಗಳು.","sw.c2r":"{th} ಈಗಾಗಲೇ ಪೂರ್ಣ ಲಂಬಕೋನ, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ <b>ಪೂರಕ ಕೋನ ಇಲ್ಲ</b> (ಯಾವ ಧನ ಕೋನ ಕೂಡಿಸಿದರೂ 90° ಆಗುವುದಿಲ್ಲ). ಇದರ ಸಂಪೂರಕ ಕೋನ 180 − {a} = {s}.","sw.c2o":"{th} ಎಂಬುದು 90° ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ <b>ಪೂರಕ ಕೋನ ಇಲ್ಲ</b> (ಯಾವ ಧನ ಕೋನ ಕೂಡಿಸಿದರೂ 90° ಆಗುವುದಿಲ್ಲ). ಇದರ ಸಂಪೂರಕ ಕೋನ 180 − {a} = {s}.","sw.cTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಮೂಲೆಯ ಗುಲಾಬಿ ಮತ್ತು ನೀಲಿ ಭಾಗಗಳು ಹಸಿರು 90° ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.f0":"ಒಂದು ಸರಳ ರೇಖೆ (ಛೇದಕ) ಎರಡು ಬೇಲಿಗಳನ್ನು ದಾಟುತ್ತದೆ. ಮೊದಲ ಬೇಲಿಯೊಂದಿಗೆ ಅದು ಮಾಡುವ ಕೋನ {th}, ಎರಡನೆಯದರೊಂದಿಗೆ {t8}.","sw.f1":"ದಾಟುವ ರೇಖೆ ಎರಡರೊಂದಿಗೂ <b>ಅದೇ ಕೋನ</b> ಮಾಡಿದರೆ ಮಾತ್ರ ಆ ರೇಖೆಗಳು <b>ಸಮಾಂತರ</b> (ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ).","sw.f2":"ಇಲ್ಲಿ {th} ಮತ್ತು {t8} ಬೇರೆಬೇರೆ ({a8} − {a} = 8), ಆದ್ದರಿಂದ ಬೇಲಿಗಳು <b>ಸಮಾಂತರವಲ್ಲ</b>: ಬಹಳ ದೂರ ಹೋದರೆ ಅವು ಸಂಧಿಸುತ್ತವೆ.","sw.f2x":"(ಎಚ್ಚರ: ಛೇದನದಲ್ಲಿ ಕೋನ 180° ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಎರಡನೇ ಕೋನ ಸಾಧ್ಯವಿಲ್ಲ; ಚಿಕ್ಕ ಕೋನ ತೆಗೆದುಕೊಳ್ಳಿ.)","sw.f3":"ಕಟ್ಟಡ ಕೆಲಸಗಾರರು ಹಳಿಗಳನ್ನೂ ಬೇಲಿಗಳನ್ನೂ ಹೀಗೆಯೇ ಪರಿಶೀಲಿಸುತ್ತಾರೆ: ಎರಡೂ ಛೇದನಗಳಲ್ಲಿ ಕೋನಗಳು ಸಮವಾಗಿದ್ದರೆ ನಿಜವಾಗಿ ಸಮಾಂತರ.","sw.fTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಎರಡು ಕೋನಗಳ ನಡುವೆ ಯಾವಾಗಲೂ 8° ವ್ಯತ್ಯಾಸ, ಆದ್ದರಿಂದ ಬೇಲಿಗಳು ಎಂದೂ ಸಮಾಂತರವಾಗುವುದಿಲ್ಲ.",
  "name":"ಕೋನಗಳು ಮತ್ತು ಸಮಾಂತರ ರೇಖೆಗಳು",
  "fsub":"ಸರಳ ರೇಖೆಯ ಮೇಲಿನ ಕೋನಗಳ ಮೊತ್ತ 180°; ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು ಸಮ; ಸಮಾಂತರ ರೇಖೆಗಳಲ್ಲಿ ಅನುರೂಪ ಮತ್ತು ಪರ್ಯಾಯ ಕೋನಗಳು ಸಮ, ಛೇದಕದ ಒಂದೇ ಬದಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ 180°",
  "idea":"ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳನ್ನು ಛೇದಿಸುವ ರೇಖೆ ಎರಡೂ ಛೇದನ ಬಿಂದುಗಳಲ್ಲಿ ಒಂದೇ ಕೋನಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಆದ್ದರಿಂದ 8 ಕೋನಗಳಿಗೆ ಎರಡೇ ಅಳತೆಗಳು: θ ಮತ್ತು 180° − θ.",
  "p.th":"ಕೋನ θ",
  "ex.rail":"🛤️ ರೈಲು ಹಳಿಗಳನ್ನು ದಾಟುವ ರಸ್ತೆ","ex.clock":"🕓 ಗಡಿಯಾರದ ಮುಳ್ಳುಗಳು","ex.ladder":"🪜 ನೆಲ ಮತ್ತು ಕಪಾಟನ್ನು ಛೇದಿಸುವ ಏಣಿ","ex.scissors":"✂️ ತೆರೆದ ಕತ್ತರಿ",
  "v.th":"θ","v.vo":"ಶೃಂಗಾಭಿಮುಖ","v.lp":"θ ಜೊತೆ ಸರಳ ರೇಖೆಯಲ್ಲಿ","v.co":"ಅನುರೂಪ","v.alt":"ಪರ್ಯಾಯ","v.ci":"ಒಂದೇ ಬದಿಯ ಒಳಕೋನ","v.rf":"ಪ್ರತಿಬಿಂಬ ಕೋನ","v.wall":"ಗೋಡೆಯೊಂದಿಗೆ ಕೋನ",
  "t1p":"ಛೇದಕವು ಎರಡೂ ಸಮಾಂತರ ರೇಖೆಗಳನ್ನು {th}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ. ಅನುರೂಪ ಕೋನಗಳು ({th}°, {th}°) ಮತ್ತು ಪರ್ಯಾಯ ಕೋನಗಳು ({th}°, {th}°) ಸಮ.",
  "t1x":"ಎರಡು ರೇಖೆಗಳು {th}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ. ಬಿಂದುವಿನ ಎದುರಿನ ಕೋನವೂ (ಶೃಂಗಾಭಿಮುಖ) {th}°.",
  "t2":"ಸರಳ ರೇಖೆಯ ಮೇಲಿನ ಕೋನಗಳ ಮೊತ್ತ 180°: {th}° + {s}° = 180°. ಆದ್ದರಿಂದ ಎರಡೇ ಅಳತೆಗಳು: {th}° ಮತ್ತು {s}°.",
  "t3p":"ಒಂದೇ ಬದಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ 180°: {th}° + {s}° = 180°. ಕೇಳಿ: ರೇಖೆಗಳು ಸಮಾಂತರವಾಗಿಲ್ಲದಿದ್ದರೆ ಏನು ಬದಲಾಗುತ್ತದೆ?",
  "t3x":"ಒಂದು ಬಿಂದುವಿನ ಸುತ್ತಲಿನ ಎಲ್ಲಾ ಕೋನಗಳ ಮೊತ್ತ 360°: {th}° + {s}° + {th}° + {s}° = 360°.",
  "t4.rail":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಹಳಿಗಳು ಸಮಾಂತರ, ಆದ್ದರಿಂದ ನೇರ ರಸ್ತೆ ಎರಡೂ ಹಳಿಗಳನ್ನು ಒಂದೇ ಕೋನ {th}° ನಲ್ಲಿ ದಾಟುತ್ತದೆ.",
  "t4.clock":"ಮುಳ್ಳುಗಳು {th}° ಮಾಡುತ್ತವೆ; ಇನ್ನೊಂದು ಬದಿಯ ಪ್ರತಿಬಿಂಬ ಕೋನ {rf}°. ಕೇಳಿ: ಯಾವ ಸಮಯದಲ್ಲಿ ಅವು ನಿಖರವಾಗಿ 90° ಮಾಡುತ್ತವೆ?",
  "t4.ladder":"ಏಣಿ ನೆಲದೊಂದಿಗೆ {th}° ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ನೇರ ಗೋಡೆಯೊಂದಿಗೆ {w}° ಮಾಡುತ್ತದೆ: ಎರಡರ ಮೊತ್ತ 90° (ಪೂರಕ ಕೋನಗಳು).",
  "t4.ladder2":"ಏಣಿ ಇನ್ನೊಂದು ಕಡೆ ವಾಲಿದೆ: ಬುಡದ ಒಂದು ಬದಿಯಲ್ಲಿ {th}°, ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ {s}°.",
  "t4.scissors":"ಕತ್ತರಿಯನ್ನು ಇನ್ನೂ ತೆರೆದರೆ {th}° ಹೆಚ್ಚುತ್ತದೆ, {s}° ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದರೆ ಎರಡರ ಮೊತ್ತ ಯಾವಾಗಲೂ 180°.",
  "q1p":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಛೇದಕ ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳನ್ನು {th}° ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ. ಅನುರೂಪ ಕೋನ, ಪರ್ಯಾಯ ಕೋನ ಮತ್ತು ಒಂದೇ ಬದಿಯ ಒಳಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1x":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಸರಳ ರೇಖೆಗಳು {th}° ನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ. ಛೇದನ ಬಿಂದುವಿನ ಸುತ್ತಲಿನ ಉಳಿದ ಮೂರು ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಅನುರೂಪ = ಪರ್ಯಾಯ = {th}° (ಸಮಾಂತರ ರೇಖೆಗಳು)","s1b":"ಒಂದೇ ಬದಿಯ ಒಳಕೋನ = 180° − {th}° = {s}°","a1p":"{th}°, {th}° ಮತ್ತು {s}°",
  "s1c":"ಶೃಂಗಾಭಿಮುಖ ಕೋನ = {th}°","s1d":"ಪಕ್ಕದ ಪ್ರತಿ ಕೋನ = 180° − {th}° = {s}°","a1x":"{th}°, {s}° ಮತ್ತು {s}°",
  "q2":"ಎರಡು ಕೋನಗಳು ಒಂದು ಸರಳ ರೇಖೆಯ ಮೇಲಿವೆ. ಒಂದು {a}°. ಇನ್ನೊಂದನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s2a":"ಸರಳ ರೇಖೆಯ ಮೇಲಿನ ಕೋನಗಳ ಮೊತ್ತ 180°.",
  "q3":"ಸಮಾಂತರ ರೇಖೆಗಳ ನಡುವೆ ಒಂದೇ ಬದಿಯ ಎರಡು ಒಳಕೋನಗಳು ({e1})° ಮತ್ತು ({e2})°. x ಮತ್ತು ಎರಡೂ ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","and":"ಮತ್ತು",
  "q4":"{h} ಗಂಟೆಗೆ ಗಡಿಯಾರದ ಮುಳ್ಳುಗಳು ಎಷ್ಟು ಕೋನ ಮಾಡುತ್ತವೆ?","s4a":"ಪ್ರತಿ ಗಂಟೆಯ ಗುರುತು 360° ÷ 12 = 30°.",
  "und.clock":"{t} → ಮುಳ್ಳುಗಳು {v}°",
  "c.vo":"ಶೃಂಗಾಭಿಮುಖ","c.co":"ಅನುರೂಪ","c.alt":"ಪರ್ಯಾಯ","c.ci":"ಒಂದೇ ಬದಿಯ ಒಳ","c.lp":"ಸರಳ ರೇಖೆ","c.rf":"ಪ್ರತಿಬಿಂಬ","c.pt":"ಬಿಂದುವಿನ ಸುತ್ತ","c.th":"ಕೋನ θ","c.all":"ಎಲ್ಲಾ ಕೋನಗಳು",
  "ex.protractor":"📐 ಕೋನಮಾಪಕ ಮತ್ತು ಕೋನಗಳ ಹೆಸರು",
  "ex.corner":"📚 ಕಪಾಟಿನ ಆಧಾರ (ಲಂಬ, ಪೂರಕ)",
  "ex.fence":"🚧 ಎರಡು ಬೇಲಿಗಳು: ಸಮಾಂತರವೇ ಅಲ್ಲವೇ?",
  "v.kind":"ಕೋನದ ಬಗೆ",
  "v.comp":"ಪೂರಕ (90° − θ)",
  "v.co2":"ಇನ್ನೊಂದು ರೇಖೆಯ ಕೋನ",
  "k.acute":"ಲಘುಕೋನ",
  "k.right":"ಲಂಬಕೋನ",
  "k.obtuse":"ವಿಶಾಲಕೋನ",
  "t1b":"∠A⁠B⁠C = {th}°: B ಶೃಂಗ, BA ಮತ್ತು BC ಬಾಹುಗಳು. ಇದು {kind}; ಇನ್ನೊಂದು ಬದಿಯ ಪ್ರತಿವರ್ತಿ ಕೋನ {rf}°.",
  "t2b":"ಬಿಂದು ಒಂದು ಸ್ಥಳವನ್ನು ಸೂಚಿಸುತ್ತದೆ; ರೇಖಾಖಂಡಕ್ಕೆ ಎರಡು ಅಂತ್ಯಬಿಂದುಗಳು; ಕಿರಣ ಒಂದು ಬಿಂದುವಿನಿಂದ ಆರಂಭವಾಗಿ ಅನಂತವಾಗಿ ಸಾಗುತ್ತದೆ; ರೇಖೆ ಎರಡೂ ಕಡೆ ಅನಂತ. ಒಂದೇ ಬಿಂದುವಿನಿಂದ ಎರಡು ಕಿರಣಗಳು ಒಂದು ಕೋನ.",
  "t3b":"ಕೇಳಿ: ಬಾಹು BA ಯ 0 ಇಂದ ಕೋನಮಾಪಕ ಓದಿ. ಯಾವ ಅಳತೆಪಟ್ಟಿ {th}°, ಯಾವುದು {s}° ತೋರಿಸುತ್ತದೆ?",
  "t4.protractor":"ಕೋನಗಳ ಬಗೆ: ಲಘುಕೋನ 90° ಕ್ಕಿಂತ ಕಡಿಮೆ, ಲಂಬಕೋನ 90°, ವಿಶಾಲಕೋನ 90° ಮತ್ತು 180° ನಡುವೆ, ಸರಳಕೋನ 180°, ಪ್ರತಿವರ್ತಿ ಕೋನ 180° ಮತ್ತು 360° ನಡುವೆ.",
  "t1c":"ಗೋಡೆ ಮತ್ತು ಕಪಾಟು ಲಂಬವಾಗಿವೆ (90°). ಆಧಾರ ಲಂಬಕೋನವನ್ನು {th}° ಮತ್ತು {w}° ಆಗಿ ವಿಭಜಿಸುತ್ತದೆ: ಪೂರಕ ಕೋನಗಳು.",
  "t1cx":"ಆಧಾರ ಗೋಡೆಯ ರೇಖೆಯನ್ನು ದಾಟಿ ವಾಲಿದೆ: {th}°, 90° ಕ್ಕಿಂತ ಕಡಿಮೆಯಿಲ್ಲ, ಆದ್ದರಿಂದ ಪೂರಕವಿಲ್ಲ; ಅದರ ಸಂಪೂರಕ {s}°.",
  "t2c":"ಲಂಬ ರೇಖೆಗಳು 90° ನಲ್ಲಿ ಸೇರುತ್ತವೆ. ಪೂರಕ ಕೋನಗಳ ಮೊತ್ತ 90°; ಸಂಪೂರಕ ಕೋನಗಳ ಮೊತ್ತ 180°.",
  "t3c":"ಕೇಳಿ: ಎರಡು ಲಘುಕೋನಗಳು ಸಂಪೂರಕವಾಗಬಹುದೇ? (ಇಲ್ಲ: 90° ಕ್ಕಿಂತ ಕಡಿಮೆಯ ಎರಡು ಕೋನಗಳ ಮೊತ್ತ 180° ಕ್ಕಿಂತ ಕಡಿಮೆ.)",
  "t4.corner":"ನಿಖರ ವ್ಯಾಖ್ಯೆ: ಲಂಬ ರೇಖೆಗಳು ಲಂಬಕೋನದಲ್ಲಿ ಸೇರುತ್ತವೆ; ಸಮಾಂತರ ರೇಖೆಗಳು ಒಂದೇ ಸಮತಲದಲ್ಲಿದ್ದು ಎಷ್ಟು ವಿಸ್ತರಿಸಿದರೂ ಸೇರುವುದಿಲ್ಲ.",
  "t1n":"ಛೇದಕ ಒಂದು ಬೇಲಿಯನ್ನು {th}° ನಲ್ಲಿ, ಇನ್ನೊಂದನ್ನು {th8}° ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ. ಅನುರೂಪ ಕೋನಗಳು ಸಮವಲ್ಲ, ಆದ್ದರಿಂದ ಬೇಲಿಗಳು ಸಮಾಂತರವಲ್ಲ.",
  "t2n":"ಸಮಾಂತರ ರೇಖೆಗಳ ಪರೀಕ್ಷೆ: ಅನುರೂಪ (ಅಥವಾ ಪರ್ಯಾಯ) ಕೋನಗಳು ಸಮವಾದರೆ ರೇಖೆಗಳು ಸಮಾಂತರ; ಇಲ್ಲದಿದ್ದರೆ ಎಲ್ಲೋ ಸೇರುತ್ತವೆ.",
  "t3n":"ಕೇಳಿ: ಬೇಲಿಗಳು ಯಾವ ಕಡೆ ಸೇರುತ್ತವೆ: ಅಂತರ ಕಡಿಮೆಯಾಗುವ ಕಡೆಯೋ ಹೆಚ್ಚಾಗುವ ಕಡೆಯೋ?",
  "t4.fence":"ಕೆಲಸಗಾರರು ಹಳಿ ಮತ್ತು ಬೇಲಿಗಳನ್ನು ಹೀಗೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ: ಎರಡೂ ಛೇದನಗಳಲ್ಲಿ ಸಮ ಕೋನ ಎಂದರೆ ನಿಜವಾಗಿ ಸಮಾಂತರ.",
  "q1b":"ಫಲಕದಲ್ಲಿ: ∠A⁠B⁠C = {th}°. ಅದರ ಶೃಂಗ ಮತ್ತು ಬಾಹುಗಳನ್ನು ಹೆಸರಿಸಿ, ಕೋನದ ಬಗೆ ತಿಳಿಸಿ, ಪ್ರತಿವರ್ತಿ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1e":"ಶೃಂಗ B; ಬಾಹುಗಳು BA ಮತ್ತು BC",
  "s1f":"ಪ್ರತಿವರ್ತಿ ಕೋನ = 360° − {th}° = {rf}°",
  "a1b":"{kind}; ಪ್ರತಿವರ್ತಿ {rf}°",
  "q1c":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಆಧಾರ ಲಂಬಕೋನವನ್ನು ಎರಡು ಭಾಗ ಮಾಡುತ್ತದೆ; ಒಂದು ಭಾಗ {th}°. ಇನ್ನೊಂದು ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1g":"ಎರಡೂ ಭಾಗಗಳು ಪೂರಕ: ಮೊತ್ತ 90°",
  "a1c":"{w}°",
  "q1cx":"ಫಲಕದಲ್ಲಿ: {th}° ಕೋನ ಗೋಡೆಗೆ ತಾಗಿದೆ. ಅದಕ್ಕೆ ಪೂರಕವಿದೆಯೇ? ಸಂಪೂರಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1h":"90° ಕ್ಕಿಂತ ಕಡಿಮೆಯ ಕೋನಗಳಿಗೆ ಮಾತ್ರ ಪೂರಕವಿರುತ್ತದೆ",
  "a1cx":"ಪೂರಕವಿಲ್ಲ; ಸಂಪೂರಕ {s}°",
  "q1n":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಛೇದಕ ಅನುರೂಪ ಸ್ಥಾನಗಳಲ್ಲಿ ಒಂದು ಬೇಲಿಯೊಂದಿಗೆ {th}°, ಇನ್ನೊಂದರೊಂದಿಗೆ {th8}° ಮಾಡುತ್ತದೆ. ಬೇಲಿಗಳು ಸಮಾಂತರವೇ?",
  "s1i":"ಸಮಾಂತರ ರೇಖೆಗಳಿಗೆ ಅನುರೂಪ ಕೋನಗಳು ಸಮವಾಗಿರಬೇಕು",
  "a1n":"ಇಲ್ಲ: {th}° ≠ {th8}°, ಆದ್ದರಿಂದ ಬೇಲಿಗಳು ಸೇರುತ್ತವೆ",
  "q5":"ಎರಡು ಕೋನಗಳು ಪೂರಕ. ಒಂದು {a}°. ಇನ್ನೊಂದನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಪೂರಕ ಕೋನಗಳ ಮೊತ್ತ 90°",
  "c.point":"ಬಿಂದು",
  "c.seg":"ರೇಖಾಖಂಡ",
  "c.ray":"ಕಿರಣ",
  "c.line":"ರೇಖೆ",
  "c.vertex":"ಶೃಂಗ",
  "c.perp":"ಲಂಬ",
  "c.comp":"ಪೂರಕ ಕೋನಗಳು",
  "c.notpar":"ಸಮಾಂತರವಲ್ಲ: ಸೇರುತ್ತವೆ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; agw = route boost (angle-pair words, clock hands, scissors)
kw:{
  en:{law:["parallel lines","transversal","corresponding angle","alternate angle","co-interior","vertically opposite","linear pair","supplementary","complementary angle","reflex angle"],
    ex:{rail:["railway","rail","level crossing","road crosses"],clock:["clock hands","hands of a clock","o'clock","between the hands"],ladder:["ladder","shelf"],scissors:["scissors","blades"],protractor:["protractor", "acute", "obtuse", "name the angle", "vertex", "ray"],corner:["bracket", "perpendicular", "complementary"],fence:["fence", "fences", "not parallel", "are the lines parallel"]},
    param:{th:["angle"]},
    agw:["parallel line", "parallel rail", "parallel track", "parallel shelf", "transversal", "corresponding angle", "alternate angle", "alternate interior", "co-interior", "cointerior", "vertically opposite", "linear pair", "supplementary", "complementary angle", "clock hands", "hands of a clock", "between the hands", "level crossing", "reflex angle", "protractor", "acute angle", "obtuse angle", "perpendicular lines", "fences"]},
  es:{law:["rectas paralelas","líneas paralelas","transversal","ángulos correspondientes","ángulos alternos","opuestos por el vértice","suplementari","complementari"],
    ex:{rail:["vía del tren","vías de tren","riel","carretera cruza","paso a nivel"],clock:["manecillas","en punto"],ladder:["escalera","estante"],scissors:["tijeras","hojas"],protractor:["transportador", "agudo", "obtuso", "vértice", "semirrecta"],corner:["escuadra de estante", "perpendicular", "complementarios"],fence:["valla", "vallas", "no son paralelas"]},
    param:{th:["ángulo"]},
    agw:["paralelas", "transversal", "correspondientes", "alternos", "opuestos por el vértice", "suplementari", "complementari", "manecillas", "paso a nivel", "conjugados", "transportador", "agudo", "obtuso"]},
  hi:{law:["समांतर रेखा","समानांतर रेखा","तिर्यक रेखा","संगत कोण","एकांतर कोण","शीर्षाभिमुख","रैखिक युग्म","संपूरक","पूरक कोण"],
    ex:{rail:["रेल पटरि","सड़क"],clock:["घड़ी की सुइयों","सुइयाँ","सुइयों"],ladder:["सीढ़ी","ताक"],scissors:["कैंची"],protractor:["चाँदा", "न्यून कोण", "अधिक कोण", "शीर्ष", "किरण"],corner:["ब्रैकेट", "लंब", "पूरक कोण"],fence:["बाड़", "समांतर नहीं"]},
    param:{th:["कोण"]},
    agw:["समांतर रेखा","समानांतर रेखा","समांतर रेल","तिर्यक रेखा","संगत कोण","एकांतर कोण","शीर्षाभिमुख","रैखिक युग्म","संपूरक","पूरक कोण","घड़ी की सुइयों","कैंची","चाँदा","न्यून कोण","अधिक कोण"]},
  te:{law:["సమాంతర రేఖ","తిర్యగ్రేఖ","సదృశ కోణ","ఏకాంతర కోణ","శీర్షాభిముఖ","రేఖీయ ద్వయ","సంపూరక","పూరక కోణ"],
    ex:{rail:["రైలు పట్టా","పట్టాల"],clock:["గడియారం ముళ్ల","ముళ్ల మధ్య"],ladder:["నిచ్చెన","అలమర"],scissors:["కత్తెర"],protractor:["కోణమానిని", "అల్ప కోణ", "అధిక కోణ", "శీర్ష", "కిరణ"],corner:["బ్రాకెట్", "లంబ", "పూరక కోణ"],fence:["కంచె", "సమాంతరం కాద"]},
    param:{th:["కోణం"]},
    agw:["సమాంతర రేఖ","సమాంతర పట్టా","తిర్యగ్రేఖ","సదృశ కోణ","ఏకాంతర కోణ","శీర్షాభిముఖ","రేఖీయ ద్వయ","సంపూరక","పూరక కోణ","ముళ్ల మధ్య","కత్తెర","కోణమానిని","అల్ప కోణ","అధిక కోణ"]},
  ta:{law:["இணைகோடு","இணை கோடு","குறுக்குவெட்டி","ஒத்த கோண","ஒன்றுவிட்ட கோண","குத்தெதிர் கோண","மிகைநிரப்பு","நிரப்புக் கோண"],
    ex:{rail:["இருப்புப்பாதை","தண்டவாள"],clock:["கடிகார முட்கள்","முட்களுக்கு இடையே"],ladder:["ஏணி","அலமாரி"],scissors:["கத்தரிக்கோல்"],protractor:["கோணமானி", "குறுங்கோண", "விரிகோண", "உச்சி", "கதிர்"],corner:["தாங்கி", "செங்குத்து", "நிரப்புக் கோண"],fence:["வேலி", "இணையல்ல"]},
    param:{th:["கோணம்"]},
    agw:["இணைகோடு","இணை கோடு","குறுக்குவெட்டி","ஒத்த கோண","ஒன்றுவிட்ட கோண","குத்தெதிர்","மிகைநிரப்பு","நிரப்புக் கோண","கடிகார முட்கள்","கத்தரிக்கோல்","கோணமானி","குறுங்கோண","விரிகோண"]},
  kn:{law:["ಸಮಾಂತರ ರೇಖೆ","ಛೇದಕ","ಅನುರೂಪ ಕೋನ","ಪರ್ಯಾಯ ಕೋನ","ಶೃಂಗಾಭಿಮುಖ","ರೇಖಾತ್ಮಕ ಜೋಡಿ","ಪೂರಕ ಕೋನ"],
    ex:{rail:["ರೈಲು ಹಳಿ","ಹಳಿಗಳ"],clock:["ಗಡಿಯಾರದ ಮುಳ್ಳುಗಳು","ಮುಳ್ಳುಗಳ ನಡುವೆ"],ladder:["ಏಣಿ","ಕಪಾಟು"],scissors:["ಕತ್ತರಿಯ","ಕತ್ತರಿ ತೆರೆ"],protractor:["ಕೋನಮಾಪಕ", "ಲಘುಕೋನ", "ವಿಶಾಲಕೋನ", "ಶೃಂಗ", "ಕಿರಣ"],corner:["ಆಧಾರ", "ಲಂಬ", "ಪೂರಕ ಕೋನ"],fence:["ಬೇಲಿ", "ಸಮಾಂತರವಲ್ಲ"]},
    param:{th:["ಕೋನ"]},
    agw:["ಸಮಾಂತರ ರೇಖೆ","ಸಮಾಂತರ ಹಳಿ","ಛೇದಕ","ಅನುರೂಪ ಕೋನ","ಪರ್ಯಾಯ ಕೋನ","ಶೃಂಗಾಭಿಮುಖ","ರೇಖಾತ್ಮಕ ಜೋಡಿ","ಪೂರಕ ಕೋನ","ಮುಳ್ಳುಗಳ ನಡುವೆ","ಕತ್ತರಿಯ","ಕತ್ತರಿ ತೆರೆ","ಕೋನಮಾಪಕ","ಲಘುಕೋನ","ವಿಶಾಲಕೋನ"]}
}
});
})(window.TB);
