// Bearings, Navigation and Loci (three-figure bearings, back bearings, two-leg courses, scale drawings, loci) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
// Loci live here (with navigation) because t-constructions.js is already at 8 examples; the constructions themselves (bisectors) are taught there.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='bearings', tx=TB.tr(ID);
const M=['🧭 θ','↩ θ ± 180°','🗺 θ₁, θ₂','⊙ d','═ d','⟂ A B','∠ ÷ 2'], md=v=>Math.max(0,M.indexOf(v));
const b3=v=>{ const x=((Math.round(v)%360)+360)%360; return String(x).padStart(3,'0')+'°'; };
const P=(b,d)=>[d*Math.sin(b*RAD),d*Math.cos(b*RAD)];          // bearing + distance → [east, north]
const brg=(x,y)=>((Math.atan2(x,y)/RAD)+360)%360;
const CAB=10;                                                    // the cable in mode 4 is 10 km long, west–east through the origin
TB.topic({
id:ID, subj:'math', ord:180, short:"θ = 000°–359° ↻ N",
hint:["angle"],
route:[{re:'\\bloci\\b|\\bbearings?\\b|locus of points|equidistant from two',kw:'brw',s:20}],
formula:'back = θ ± 180° · x = d sin θ, y = d cos θ',
params:{ th:{l:'p.th',u:'°',min:0,max:359,step:1,kind:'angle'}, d:{l:'p.d',u:'km',min:0.5,max:20,step:0.5}, ph:{l:'p.ph',u:'°',min:0,max:359,step:1},
  e:{l:'p.e',u:'km',min:0.5,max:20,step:0.5}, m:{l:'p.m',choice:M} },
examples:[
  {id:'ship',set:{th:65,d:12,ph:150,e:8,m:M[0]},ic:'🚢',sc:200000},
  {id:'rescue',set:{th:230,d:9,ph:150,e:8,m:M[1]},ic:'🛟',sc:200000},
  {id:'hike',set:{th:40,d:5,ph:130,e:4,m:M[2]},ic:'🥾',sc:25000},
  {id:'light',set:{th:120,d:8,ph:150,e:6,m:M[3]},ic:'🗼',sc:200000},
  {id:'cable',set:{th:20,d:3,ph:150,e:5,m:M[4]},ic:'🔌',sc:200000},
  {id:'mast',set:{th:80,d:8,ph:150,e:10,m:M[5]},ic:'📡',sc:200000},
  {id:'harbour',set:{th:70,d:1.5,ph:150,e:4,m:M[6]},ic:'⚓',sc:50000}
],
calc(p){ const k=md(p.m), th=p.th, d=p.d, ph=p.ph, e=p.e, r={k,th,d,ph,e};
  r.B=P(th,d); r.back=(th+180)%360; r.pm=th<180?'+':'−';
  // two-leg course
  const C=P(ph,e); r.C=[r.B[0]+C[0],r.B[1]+C[1]]; r.R=Math.hypot(r.C[0],r.C[1]); r.bf=brg(r.C[0],r.C[1]); r.bh=(r.bf+180)%360;
  let turn=Math.abs(((ph-th)%360+360)%360); if(turn>180) turn=360-turn; r.angB=180-turn;    // interior angle ABC
  // loci: the boat sits at bearing th, distance e from the reference point
  r.boat=P(th,e); r.inC=e<=d+1e-9;
  const bx=clamp(r.boat[0],-CAB/2,CAB/2); r.sd=Math.hypot(r.boat[0]-bx,r.boat[1]); r.inS=r.sd<=d+1e-9;
  r.Bp=P(th,e); r.mid=[r.Bp[0]/2,r.Bp[1]/2]; r.hh=e/2; r.ok5=d>=e/2-1e-9; r.h5=r.ok5?Math.sqrt(Math.max(0,d*d-e*e/4)):NaN;
  const nx=Math.cos(th*RAD), ny=-Math.sin(th*RAD); r.Q1=[r.mid[0]+nx*(r.h5||0),r.mid[1]+ny*(r.h5||0)]; r.Q2=[r.mid[0]-nx*(r.h5||0),r.mid[1]-ny*(r.h5||0)];
  r.q1=brg(r.Q1[0],r.Q1[1]); r.q2=brg(r.Q2[0],r.Q2[1]); r.bis=(th+90)%360;
  r.al=clamp(th%180,15,165); r.half=r.al/2; r.OP=d/Math.sin(r.half*RAD);
  return r; },
cm(ex,km){ return km*100000/(ex.sc||200000); },
vals(p,r,ex){ const k=r.k, km=v=>fmt(v,2)+' km', yn=v=>tx(v?'c.in':'c.out');
  if(k===0) return [[tx('v.b'),b3(r.th)],[tx('v.dist'),km(r.d)],[tx('v.east'),km(r.B[0])],[tx('v.north'),km(r.B[1])],[tx('v.back'),b3(r.back)],[tx('v.map',{s:fmt(ex.sc||200000)}),fmt(this.cm(ex,r.d),2)+' cm']];
  if(k===1) return [[tx('v.out1'),b3(r.th)],[tx('v.back'),b3(r.back)],['θ '+r.pm+' 180°',b3(r.back)]];
  if(k===2) return [[tx('v.leg',{n:1}),b3(r.th)+', '+km(r.d)],[tx('v.leg',{n:2}),b3(r.ph)+', '+km(r.e)],[tx('v.angB'),fmt(r.angB,1)+'°'],['AC',km(r.R)],[tx('v.bf'),b3(r.bf)],[tx('v.bh'),b3(r.bh)],[tx('v.map',{s:fmt(ex.sc||200000)}),fmt(this.cm(ex,r.R),2)+' cm']];
  if(k===3) return [[tx('v.rad'),km(r.d)],[tx('v.boat'),b3(r.th)+', '+km(r.e)],[tx('v.inr'),yn(r.inC)]];
  if(k===4) return [[tx('v.rad'),km(r.d)],[tx('v.cable'),CAB+' km'],[tx('v.sd'),km(r.sd)],[tx('v.inr'),yn(r.inS)]];
  if(k===5) return [['AB',km(r.e)],[tx('v.bab'),b3(r.th)],[tx('v.bis'),b3(r.bis)+' / '+b3((r.bis+180)%360)],[tx('v.both',{d:fmt(r.d)}),r.ok5?b3(r.q1)+', '+b3(r.q2):tx('c.none')]];
  return [[tx('v.ang'),fmt(r.al)+'°'],[tx('v.half'),fmt(r.half,1)+'°'],[tx('v.wall'),km(r.d)],[tx('v.op'),km(r.OP)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), k=r.k, km=v=>fmt(v,2)+' km', wk=['ship','rescue','hike','light','cable','mast','harbour'].includes(ex.id)?ex.id:'other', who=S('who_'+wk), Who=who[0].toUpperCase()+who.slice(1);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}. {N3} is the note on what a bearing is.
  const N3=S('N3');
  if(k===0){
    out.push(S('k0a',{who,Who,d:km(r.d),b:b3(r.th),N3}));
    out.push(S('k0b',{t:fmt(r.th)}));
    out.push(S('k0c',{x:km(Math.abs(r.B[0])),ew:S(r.B[0]<-1e-9?'west':'east'),y:km(Math.abs(r.B[1])),ns:S(r.B[1]<-1e-9?'south':'north')}));
    out.push(S('k0d',{sc:fmt(ex.sc||200000),cm:fmt(this.cm(ex,r.d),2)}));
    out.push(S('k0Try')); }
  else if(k===1){
    out.push(S('k1a',{who,Who,b:b3(r.th),N3}));
    out.push(S('k1b'));
    out.push(S(r.th<180?'k1add':'k1sub',{t:fmt(r.th),s:fmt(r.th<180?r.th+180:r.th-180),bb:b3(r.back)}));
    out.push(S('k1Try')); }
  else if(k===2){
    out.push(S('k2a',{who,Who,d:km(r.d),b1:b3(r.th),e:km(r.e),b2:b3(r.ph),N3}));
    out.push(S('k2b'));
    out.push(S('k2c',{a:fmt(r.angB,1),R:km(r.R)}));
    out.push(S('k2d',{bf:b3(r.bf),bh:b3(r.bh)}));
    out.push(S('k2Try')); }
  else if(k===3){
    out.push(S('k3a',{d:km(r.d),e:km(r.e)}));
    out.push(S('k3b'));
    out.push(S(r.inC?'k3in':'k3out',{d:km(r.d),e:fmt(r.e),dn:fmt(r.d)}));
    out.push(S('k3Try')); }
  else if(k===4){
    out.push(S('k4a',{d:km(r.d),s:km(r.sd)}));
    out.push(S('k4b'));
    out.push(S(r.inS?'k4in':'k4out',{s:fmt(r.sd,2),dn:fmt(r.d)}));
    out.push(S('k4Try')); }
  else if(k===5){
    out.push(S('k5a',{e:km(r.e)}));
    out.push(S('k5b'));
    out.push(r.ok5?S('k5ok',{d:km(r.d),q1:b3(r.q1),q2:b3(r.q2)}):S('k5no',{d:km(r.d),h:km(r.e/2)}));
    out.push(S('k5Try')); }
  else {
    out.push(S('k6a',{al:fmt(r.al)}));
    out.push(S('k6b'));
    out.push(S('k6c',{al:fmt(r.al),h:fmt(r.half,1),d:km(r.d),op:km(r.OP)}));
    out.push(S('k6Try')); }
  return out; },
talk(p,r,ex){ const k=r.k, o={b:b3(r.th),t:fmt(r.th),d:fmt(r.d),e:fmt(r.e),k:b3(r.back),pm:r.pm,b1:b3(r.th),b2:b3(r.ph),R:fmt(r.R,2),bf:b3(r.bf),bh:b3(r.bh),B:fmt(r.angB,1),
    in:tx(k===4?(r.inS?'c.in':'c.out'):(r.inC?'c.in':'c.out')),s:fmt(k===4?r.sd:r.OP,2),p1:b3(r.q1),p2:b3(r.q2),h:fmt(k===6?r.half:r.e/2,1),a:fmt(r.al)};
  const t1=k===5&&!r.ok5?'t1.5x':'t1.'+k;
  return [tx(t1,o),tx('t2.'+k,o),tx('t3.'+k,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, ph=fin?1:(t%6)/6;
  label(c,(ex.ic||'')+' '+tx('m'+k),24,30,THEME.gold,19,'left');
  // points to fit on the map (km)
  let pts=[[0,0]];
  if(k===0||k===1) pts.push(r.B);
  else if(k===2) pts.push(r.B,r.C);
  else if(k===3) pts.push([-r.d,-r.d],[r.d,r.d],r.boat);
  else if(k===4) pts.push([-CAB/2-r.d,-r.d],[CAB/2+r.d,r.d],r.boat);
  else if(k===5){ pts.push(r.Bp); if(r.ok5) pts.push(r.Q1,r.Q2); else pts.push([r.mid[0]+r.e*0.4,r.mid[1]+r.e*0.4],[r.mid[0]-r.e*0.4,r.mid[1]-r.e*0.4]); }
  else { const P2=P(90-r.al,6); pts.push([6,0],P2,P(90-r.half,r.OP)); }
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; pts.forEach(([x,y])=>{ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); });
  const AX=40, AY=60, AW=560, AH=450, s=Math.min(AW/Math.max(x1-x0,1)*0.8,AH/Math.max(y1-y0,1)*0.8,60), cx=(x0+x1)/2, cy=(y0+y1)/2;
  const X=x=>AX+AW/2+(x-cx)*s, Y=y=>AY+AH/2-(y-cy)*s;
  // grid (1 km or 5 km squares) and scale bar
  const g=s*1>=18?1:5; c.strokeStyle=THEME.grid.replace('0.06','0.16'); c.lineWidth=1;
  for(let gx=Math.ceil((cx-AW/2/s)/g)*g;gx<=cx+AW/2/s;gx+=g){ c.beginPath(); c.moveTo(X(gx),AY); c.lineTo(X(gx),AY+AH); c.stroke(); }
  for(let gy=Math.ceil((cy-AH/2/s)/g)*g;gy<=cy+AH/2/s;gy+=g){ c.beginPath(); c.moveTo(AX,Y(gy)); c.lineTo(AX+AW,Y(gy)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(AX+10,AY+AH+12); c.lineTo(AX+10+g*s,AY+AH+12); c.stroke(); label(c,g+' km',AX+10+g*s+34,AY+AH+12,THEME.ink,13);
  const north=(x,y,L)=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-L); c.stroke(); c.setLineDash([]); c.fillStyle=THEME.muted; c.beginPath(); c.moveTo(x,y-L-10); c.lineTo(x-6,y-L+2); c.lineTo(x+6,y-L+2); c.fill(); label(c,'N',x,y-L-24,THEME.muted,13); };
  const arcB=(x,y,R,b,col,f)=>{ if(b<=0.5) return; c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,-Math.PI/2,-Math.PI/2+b*RAD*f); c.stroke(); };
  const dot=(x,y,s0,col)=>{ c.fillStyle=col||THEME.gold; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); if(s0) label(c,s0,x+16,y+16,col||THEME.ink,15); };
  const seg=(a,b,col,w,f)=>{ const ff=f==null?1:f; c.strokeStyle=col; c.lineWidth=w||4; c.beginPath(); c.moveTo(X(a[0]),Y(a[1])); c.lineTo(X(a[0]+(b[0]-a[0])*ff),Y(a[1]+(b[1]-a[1])*ff)); c.stroke(); };
  const O=[0,0];
  if(k===0||k===1){ north(X(0),Y(0),80); const f0=fin?1:clamp(ph*1.6,0,1); arcB(X(0),Y(0),46,r.th,THEME.gold,f0); seg(O,r.B,THEME.vel,4,fin?1:clamp(ph*1.6-0.2,0,1));
    label(c,b3(r.th),X(0)+60*Math.sin(r.th/2*RAD)+8,Y(0)-60*Math.cos(r.th/2*RAD),THEME.gold,15); dot(X(0),Y(0),'A',THEME.ink); dot(X(r.B[0]),Y(r.B[1]),'B',THEME.vel);
    label(c,fmt(r.d)+' km',(X(0)+X(r.B[0]))/2+18,(Y(0)+Y(r.B[1]))/2-14,THEME.vel,14);
    if(k===1||ph>0.6||fin){ const bx=X(r.B[0]), by=Y(r.B[1]); north(bx,by,80); arcB(bx,by,40,r.back,THEME.force,k===1?(fin?1:clamp((ph-0.3)*2,0,1)):1); if(k===1){ label(c,b3(r.back),bx+56*Math.sin(r.back/2*RAD)+8,by-56*Math.cos(r.back/2*RAD),THEME.force,15); } }
    const sx=X(r.B[0]*(k===1?1-ph:ph)), sy=Y(r.B[1]*(k===1?1-ph:ph)); if(!fin){ label(c,ex.ic||'•',sx,sy,THEME.ink,18); } }
  else if(k===2){ north(X(0),Y(0),70); north(X(r.B[0]),Y(r.B[1]),70); arcB(X(0),Y(0),40,r.th,THEME.gold,1); arcB(X(r.B[0]),Y(r.B[1]),34,r.ph,THEME.fric,1);
    const f1=fin?1:clamp(ph*2,0,1), f2=fin?1:clamp(ph*2-1,0,1); seg(O,r.B,THEME.vel,4,f1); if(f2>0) seg(r.B,r.C,THEME.fric,4,f2);
    if(fin||ph>0.95){ c.setLineDash([9,7]); seg(O,r.C,THEME.good,3,1); c.setLineDash([]); label(c,'AC = '+fmt(r.R,2)+' km',(X(0)+X(r.C[0]))/2-10,(Y(0)+Y(r.C[1]))/2+20,THEME.good,15); }
    dot(X(0),Y(0),'A',THEME.ink); dot(X(r.B[0]),Y(r.B[1]),'B',THEME.vel); dot(X(r.C[0]),Y(r.C[1]),'C',THEME.fric);
    label(c,b3(r.th)+' · '+fmt(r.d)+' km',(X(0)+X(r.B[0]))/2-40,(Y(0)+Y(r.B[1]))/2-16,THEME.vel,13); label(c,b3(r.ph)+' · '+fmt(r.e)+' km',(X(r.B[0])+X(r.C[0]))/2+40,(Y(r.B[1])+Y(r.C[1]))/2-16,THEME.fric,13);
    label(c,'∠B = '+fmt(r.angB,1)+'°',X(r.B[0])+(r.C[0]<r.B[0]?50:-50),Y(r.B[1])+(r.C[1]<r.B[1]?-34:34),THEME.gold,14); }
  else if(k===3){ const R=r.d*s; c.fillStyle='rgba(61,220,151,'+(fin?0.18:0.12+0.08*Math.sin(t*3))+')'; c.beginPath(); c.arc(X(0),Y(0),R,0,7); c.fill();
    c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([10,6]); c.beginPath(); c.arc(X(0),Y(0),R,0,7); c.stroke(); c.setLineDash([]);
    const a=fin?0.6:t*1.2; c.strokeStyle='rgba(255,201,77,0.8)'; c.lineWidth=5; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(0)+Math.cos(a)*R,Y(0)+Math.sin(a)*R); c.stroke();
    north(X(0),Y(0),70); dot(X(0),Y(0),'',THEME.gold); label(c,'🗼',X(0),Y(0)-18,THEME.ink,18); label(c,'r = '+fmt(r.d)+' km',X(0)+R*0.5,Y(0)+R*0.5+14,THEME.good,14);
    const bx=X(r.boat[0]), by=Y(r.boat[1]); label(c,r.inC?'⛵ ✔':'⛵ ✖',bx,by,r.inC?THEME.good:THEME.force,16); }
  else if(k===4){ const R=r.d*s, A=[X(-CAB/2),Y(0)], B=[X(CAB/2),Y(0)];
    c.fillStyle='rgba(61,220,151,'+(fin?0.18:0.12+0.08*Math.sin(t*3))+')'; c.beginPath(); c.moveTo(A[0],A[1]-R); c.lineTo(B[0],B[1]-R); c.arc(B[0],B[1],R,-Math.PI/2,Math.PI/2); c.lineTo(A[0],A[1]+R); c.arc(A[0],A[1],R,Math.PI/2,Math.PI*1.5); c.fill();
    c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([10,6]); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.fric; c.lineWidth=6; c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke();
    // a tracer runs round the locus
    const L=2*(B[0]-A[0])+2*Math.PI*R, u=(fin?0.1:(t*0.12)%1)*L; let tx0,ty0; const Lx=B[0]-A[0];
    if(u<Lx){ tx0=A[0]+u; ty0=A[1]-R; } else if(u<Lx+Math.PI*R){ const a=-Math.PI/2+(u-Lx)/R; tx0=B[0]+Math.cos(a)*R; ty0=B[1]+Math.sin(a)*R; } else if(u<2*Lx+Math.PI*R){ tx0=B[0]-(u-Lx-Math.PI*R); ty0=A[1]+R; } else { const a=Math.PI/2+(u-2*Lx-Math.PI*R)/R; tx0=A[0]+Math.cos(a)*R; ty0=A[1]+Math.sin(a)*R; }
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(tx0,ty0,7,0,7); c.fill();
    north(X(-CAB/2-r.d*0.6),Y(0)-10,60); label(c,'d = '+fmt(r.d)+' km',B[0]+R*0.7+30,B[1]-R*0.7,THEME.good,14); label(c,CAB+' km',(A[0]+B[0])/2,A[1]+18,THEME.fric,13);
    const bx=X(r.boat[0]), by=Y(r.boat[1]); c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(0),Y(0),4,0,7); c.fill(); label(c,r.inS?'⛵ ✖':'⛵ ✔',bx,by,r.inS?THEME.force:THEME.good,16); }
  else if(k===5){ const A=[X(0),Y(0)], B=[X(r.Bp[0]),Y(r.Bp[1])], Mx=X(r.mid[0]), My=Y(r.mid[1]);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke();
    const dx=Math.cos(r.th*RAD), dy=Math.sin(r.th*RAD), L=700; c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([10,6]); c.save(); c.beginPath(); c.rect(AX,AY,AW,AH); c.clip(); c.beginPath(); c.moveTo(Mx-dx*L,My-dy*L); c.lineTo(Mx+dx*L,My+dy*L); c.stroke(); c.setLineDash([]);
    const Rr=r.d*s; c.strokeStyle='rgba(255,201,77,0.55)'; c.lineWidth=2; const f=fin?1:clamp(ph*1.3,0,1); [A,B].forEach(Pq=>{ c.beginPath(); c.arc(Pq[0],Pq[1],Rr,0,Math.PI*2*f); c.stroke(); }); c.restore();
    north(A[0],A[1],60); dot(A[0],A[1],'A',THEME.ink); dot(B[0],B[1],'B',THEME.ink); c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(Mx-7,My-7,14,14);
    if(r.ok5&&f>=1){ [r.Q1,r.Q2].forEach((Q,i)=>{ dot(X(Q[0]),Y(Q[1]),'📡',THEME.gold); }); }
    label(c,'AB = '+fmt(r.e)+' km',(A[0]+B[0])/2-30,(A[1]+B[1])/2+22,THEME.ink,13); }
  else { const Oc=[X(0),Y(0)], L=Math.min(AW,AH)*1.2, w1=P(90,1), w2=P(90-r.al,1), bi=P(90-r.half,1);
    c.save(); c.beginPath(); c.rect(AX,AY,AW,AH); c.clip();
    c.strokeStyle=THEME.fric; c.lineWidth=7; [w1,w2].forEach(w=>{ c.beginPath(); c.moveTo(Oc[0],Oc[1]); c.lineTo(Oc[0]+w[0]*L,Oc[1]-w[1]*L); c.stroke(); });
    c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([10,6]); c.beginPath(); c.moveTo(Oc[0],Oc[1]); c.lineTo(Oc[0]+bi[0]*L,Oc[1]-bi[1]*L); c.stroke(); c.setLineDash([]); c.restore();
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.arc(Oc[0],Oc[1],50,-(r.al)*RAD,0); c.stroke(); label(c,fmt(r.al)+'°',Oc[0]+70*Math.cos(-r.half*RAD)+16,Oc[1]+70*Math.sin(-r.half*RAD)+14,THEME.gold,14);
    const u=fin?1:clamp(ph*1.3,0,1), Pp=[Oc[0]+bi[0]*r.OP*s*u,Oc[1]-bi[1]*r.OP*s*u];
    // perpendiculars from the point to both walls
    const foot=w=>{ const dd=(Pp[0]-Oc[0])*w[0]-(Pp[1]-Oc[1])*w[1]; return [Oc[0]+w[0]*dd,Oc[1]-w[1]*dd]; };
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; [w1,w2].forEach(w=>{ const F=foot(w); c.beginPath(); c.moveTo(Pp[0],Pp[1]); c.lineTo(F[0],F[1]); c.stroke(); });
    label(c,'⛵',Pp[0],Pp[1],THEME.ink,18); if(u>=1) label(c,'d = '+fmt(r.d)+' km',Pp[0]+60,Pp[1]+24,THEME.vel,14); dot(Oc[0],Oc[1],'',THEME.ink); }
  // readout
  const L=k===0?['x = d sin θ = '+fmt(r.B[0],2)+' km','y = d cos θ = '+fmt(r.B[1],2)+' km',tx('c.back')+' = '+b3(r.back)]:
    k===1?['θ = '+b3(r.th),'θ '+r.pm+' 180° = '+b3(r.back)]:
    k===2?['AC² = '+fmt(r.d)+'² + '+fmt(r.e)+'² − 2·'+fmt(r.d)+'·'+fmt(r.e)+'·cos '+fmt(r.angB,1)+'°','AC = '+fmt(r.R,2)+' km',tx('c.bf')+' = '+b3(r.bf)]:
    k===3?['r = '+fmt(r.d)+' km','⛵ '+fmt(r.e)+' km '+(r.inC?'≤':'>')+' '+fmt(r.d)]:
    k===4?['d = '+fmt(r.d)+' km','⛵ '+fmt(r.sd,2)+' km '+(r.inS?'≤':'>')+' '+fmt(r.d)]:
    k===5?['AB = '+fmt(r.e)+' km',r.ok5?'h = √('+fmt(r.d)+'² − '+fmt(r.e/2)+'²) = '+fmt(r.h5,2)+' km':fmt(r.d)+' < '+fmt(r.e/2)]:
    [fmt(r.al)+'° ÷ 2 = '+fmt(r.half,1)+'°','OP = d ÷ sin '+fmt(r.half,1)+'° = '+fmt(r.OP,2)+' km'];
  readout(c,L,W-340,60);
  // compass rose
  const rx=860, ry=440; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(rx,ry,46,0,7); c.stroke();
  [['N',0],['E',90],['S',180],['W',270]].forEach(([s0,a])=>{ const x=rx+Math.sin(a*RAD)*62, y=ry-Math.cos(a*RAD)*62; c.font='800 14px '+CF; c.fillStyle=a===0?THEME.force:THEME.muted; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s0,x,y); c.fillText(String(a).padStart(3,'0'),rx+Math.sin(a*RAD)*30,ry-Math.cos(a*RAD)*30); });
  c.restore(); },
problems(p,r,ex){ const k=r.k; let cur;
  if(k===0) cur={from:true,q:tx('q1.0',{b:b3(r.th),d:fmt(r.d)}),steps:[`x = ${fmt(r.d)} × sin ${fmt(r.th)}° = ${fmt(r.B[0],2)} km`,`y = ${fmt(r.d)} × cos ${fmt(r.th)}° = ${fmt(r.B[1],2)} km`,`${fmt(r.th)}° ${r.pm} 180° = ${b3(r.back)}`],ans:tx('a.0',{x:fmt(r.B[0],2),y:fmt(r.B[1],2),k:b3(r.back)})};
  else if(k===1) cur={from:true,q:tx('q1.1',{b:b3(r.th)}),steps:[tx('s.par'),`${fmt(r.th)}° ${r.pm} 180° = ${b3(r.back)}`],ans:b3(r.back)};
  else if(k===2) cur={from:true,q:tx('q1.2',{b1:b3(r.th),d:fmt(r.d),b2:b3(r.ph),e:fmt(r.e)}),steps:[`∠B = 180° − ${fmt(180-r.angB,1)}° = ${fmt(r.angB,1)}°`,`AC² = ${fmt(r.d)}² + ${fmt(r.e)}² − 2 × ${fmt(r.d)} × ${fmt(r.e)} × cos ${fmt(r.angB,1)}° = ${fmt(r.R*r.R,2)}`,`AC = ${fmt(r.R,2)} km;  ${tx('c.bf')} = ${b3(r.bf)}`],ans:`${fmt(r.R,2)} km, ${b3(r.bf)}`};
  else if(k===3) cur={from:true,q:tx('q1.3',{d:fmt(r.d),e:fmt(r.e)}),steps:[tx('s.circ',{d:fmt(r.d)}),`${fmt(r.e)} ${r.inC?'≤':'>'} ${fmt(r.d)}`],ans:tx(r.inC?'c.in':'c.out')};
  else if(k===4) cur={from:true,q:tx('q1.4',{d:fmt(r.d)}),steps:[tx('s.stad'),`${fmt(r.sd,2)} ${r.inS?'≤':'>'} ${fmt(r.d)}`],ans:tx(r.inS?'c.in':'c.out')};
  else if(k===5) cur={from:true,q:tx('q1.5',{e:fmt(r.e),d:fmt(r.d)}),steps:[tx('s.pb'),r.ok5?`h = √(${fmt(r.d)}² − ${fmt(r.e/2)}²) = ${fmt(r.h5,2)} km`:`${fmt(r.d)} < ${fmt(r.e/2)}`],ans:r.ok5?tx('a.5',{h:fmt(r.h5,2)}):tx('c.none')};
  else cur={from:true,q:tx('q1.6',{a:fmt(r.al),d:fmt(r.d)}),steps:[tx('s.ab',{h:fmt(r.half,1)}),`OP = ${fmt(r.d)} ÷ sin ${fmt(r.half,1)}° = ${fmt(r.OP,2)} km`],ans:fmt(r.OP,2)+' km'};
  const bb=pick([35,70,125,160,215,250,300,340]), kb=(bb+180)%360;
  const q2={q:tx('q2',{b:b3(bb)}),steps:[tx('s.par'),`${bb}° ${bb<180?'+':'−'} 180° = ${b3(kb)}`],ans:b3(kb)};
  const [n3,e3]=pick([[3,4],[6,8],[5,12],[8,6],[9,12],[12,5]]), R3=Math.hypot(n3,e3), t3=Math.atan2(e3,n3)/RAD;
  const q3={q:tx('q3',{n:n3,e:e3}),steps:[`d = √(${n3}² + ${e3}²) = ${fmt(R3,2)} km`,`θ = tan⁻¹(${e3} ÷ ${n3}) = ${fmt(t3,1)}°`],ans:`${fmt(R3,2)} km, ${b3(t3)}`};
  const rp=pick([3,4,5,6,8]);
  const q4={q:tx('q4',{r:rp}),steps:[tx('s.circ',{d:rp}),`A = π × ${rp}² = ${fmt(Math.PI*rp*rp,1)} m²`],ans:fmt(Math.PI*rp*rp,1)+' m²'};
  const [e5,d5]=pick([[8,5],[6,5],[10,13],[16,10],[24,13]]), h5=Math.sqrt(d5*d5-e5*e5/4);
  const q5={q:tx('q5',{e:e5,d:d5}),steps:[tx('s.pb'),`h = √(${d5}² − ${e5/2}²) = ${fmt(h5,2)} km`],ans:fmt(h5,2)+' km'};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase().replace(/−/g,'-'), starts=(t,l)=>(l||[]).some(w=>t.startsWith(w)), used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  const toks=[...low.matchAll(/\d+(?:\.\d+)?/g)], ang=[], km=[];
  toks.forEach(m=>{ const s=m[0], v=+s, aft=low.slice(m.index+s.length).replace(/^\s+/,'');
    if(aft.startsWith('°')||starts(aft,K.deg)||/^0\d\d$/.test(s)) ang.push(v); else if(aft.startsWith('km')||starts(aft,K.kmw)) km.push(v); });
  const k=md(x.p.m);
  if(ang.length){ setP('th',ang[0],tx('p.th')+' = '+(k===6?fmt(ang[0])+'°':b3(ang[0]))); used(ang[0]); }
  if(ang.length>1){ setP('ph',ang[1],tx('p.ph')+' = '+b3(ang[1])); used(ang[1]); }
  const kk=k===5?['e','d']:k===3||k===4?['d','e']:['d','e'];
  km.slice(0,2).forEach((v,i)=>{ setP(kk[i],v); used(v); }); },
tests:[
  ["en","three-figure bearing: a ship leaves port on a bearing of 065° and sails 12 km","ship",{"th":65,"d":12,"m":M[0]}],
  ["en","back bearing: a lifeboat goes out on a bearing of 230° for 9 km, what bearing brings it back?","rescue",{"th":230,"d":9,"m":M[1]}],
  ["en","orienteering navigation course: 040° for 5 km then 130° for 4 km, distance and bearing back to the start","hike",{"th":40,"d":5,"ph":130,"e":4,"m":M[2]}],
  ["en","locus of points: a lighthouse can be seen for 8 km, a boat is 6 km away on a bearing of 120°","light",{"d":8,"e":6,"th":120,"m":M[3]}],
  ["en","loci: ships must stay 3 km from an undersea cable, a boat is 5 km away on a bearing of 020°","cable",{"d":3,"e":5,"th":20,"m":M[4]}],
  ["en","phone mast equidistant from two villages 10 km apart on a bearing of 080°, 8 km from each","mast",{"e":10,"d":8,"th":80,"m":M[5]}],
  ["en","a boat stays equidistant from two harbour walls that meet at 70°, 1.5 km from each wall","harbour",{"th":70,"d":1.5,"m":M[6]}],
  ["es","rumbo de tres cifras: un barco sale del puerto con rumbo 045° y navega 10 km","ship",{"th":45,"d":10}],
  ["es","rumbo inverso: una lancha de rescate sale con rumbo 300° durante 6 km","rescue",{"th":300,"d":6}],
  ["es","lugar geométrico: un faro se ve a 10 km, un velero está a 7 km con rumbo 200°","light",{"d":10,"e":7,"th":200}],
  ["hi","दिक्कोण: जहाज़ बंदरगाह से 110° दिक्कोण पर 15 km चलता है","ship",{"th":110,"d":15}],
  ["hi","बिंदुपथ: दो गाँवों से समान दूरी पर मोबाइल टावर, गाँव 12 km दूर, 060° पर, हर गाँव से 9 km","mast",{"e":12,"d":9,"th":60}],
  ["te","దిక్కోణం: దిశానిర్దేశ మార్గం 030° లో 6 km తర్వాత 120° లో 8 km","hike",{"th":30,"d":6,"ph":120,"e":8}],
  ["te","బిందుపథం: ఓడరేవు గోడలు 80° వద్ద కలుస్తాయి, ప్రతి గోడ నుంచి 2 km","harbour",{"th":80,"d":2}],
  ["ta","திசைக்கோணம்: உயிர்காக்கும் படகு 150° திசைக்கோணத்தில் 7 km சென்று திரும்புகிறது","rescue",{"th":150,"d":7}],
  ["ta","நியமப்பாதை: கடலடிக் கம்பி வடத்திலிருந்து 2 km விலகி, படகு 4 km தொலைவில் 300°","cable",{"d":2,"e":4,"th":300}],
  ["kn","ದಿಕ್ಕೋನ: ಹಡಗು ಬಂದರಿನಿಂದ 250° ದಿಕ್ಕೋನದಲ್ಲಿ 14 km ಸಾಗುತ್ತದೆ","ship",{"th":250,"d":14}],
  ["kn","ಬಿಂದುಪಥ: ದೀಪಸ್ತಂಭ 9 km ವರೆಗೆ ಕಾಣುತ್ತದೆ, ದೋಣಿ 5 km ದೂರದಲ್ಲಿ 040°","light",{"d":9,"e":5,"th":40}]
],
i18n:{
 en:{
  "sw.who_ship":"a ship","sw.who_rescue":"a lifeboat","sw.who_hike":"a hiker","sw.who_light":"a boat","sw.who_cable":"a boat","sw.who_mast":"a planner","sw.who_harbour":"a boat","sw.who_other":"a traveller","sw.N3":"(a <b>bearing</b> is an angle measured from north, turning clockwise like clock hands, always written with 3 figures)","sw.east":"east","sw.west":"west","sw.north":"north","sw.south":"south","sw.k0a":"From A, {who} travels to B, {d} away on a bearing of {b} {N3}.","sw.k0b":"So face north, then turn {t}° clockwise and go. East is 090°, south 180°, west 270°.","sw.k0c":"On the map that puts B {x} {ew} and {y} {ns} of A.","sw.k0d":"On a 1 : {sc} map (1 cm on paper for every {sc} cm of real ground) the line AB is {cm} cm long.","sw.k0Try":"Try it: turn the bearing slider and watch the gold angle open clockwise from the north line.","sw.k1a":"{Who} went out from A on a bearing of {b} {N3}. Which way is home?","sw.k1b":"The way back points exactly the <b>opposite</b> way: half a turn, 180°, from the way out.","sw.k1add":"{t} is under 180, so add: {t} + 180 = {s}. The <b>back bearing</b> is <b>{bb}</b>.","sw.k1sub":"{t} is 180 or more, so subtract (adding would pass 360): {t} − 180 = {s}. The <b>back bearing</b> is <b>{bb}</b>.","sw.k1Try":"Try it: turn the bearing slider past 180° and see the pink back bearing switch from adding to subtracting.","sw.k2a":"{Who} travels two legs: {d} on a bearing of {b1}, then {e} on {b2} {N3}.","sw.k2b":"To find where you end up, draw each leg to scale with a ruler and protractor, one after the other, and measure from start to finish.","sw.k2c":"The turn at B makes an angle of {a}°. Measuring (or working it out exactly) gives the finish C <b>{R}</b> from the start A.","sw.k2d":"C is on a bearing of {bf} from A, so the way home is the opposite: {bh}.","sw.k2Try":"Try it: change the second bearing and watch the green line AC (start to finish) swing round.","sw.k3a":"A lighthouse can be seen up to {d} away. A boat is {e} from it.","sw.k3b":"A <b>locus</b> is all the points that follow one rule. All points the same distance from one point make a <b>circle</b>.","sw.k3in":"So the safe region is inside a circle of radius {d} (radius: centre to edge). {e} km is not more than {dn} km, so the boat is <b>inside</b>.","sw.k3out":"So the safe region is inside a circle of radius {d} (radius: centre to edge). {e} km is more than {dn} km, so the boat is <b>outside</b>.","sw.k3Try":"Try it: change distance e and watch the boat change between ✔ and ✖ as it crosses the green circle.","sw.k4a":"A 10 km undersea cable runs west to east. Boats must not anchor within {d} of it. A boat is {s} from the cable.","sw.k4b":"A <b>locus</b> is all the points that follow one rule. Points a fixed distance from a straight piece of line make <b>two parallel lines</b> with round ends, like a running track.","sw.k4in":"{s} km is not more than {dn} km, so the boat is <b>inside the no-anchor zone: it must move</b>.","sw.k4out":"{s} km is more than {dn} km, so the boat is <b>outside the zone: safe to anchor</b>.","sw.k4Try":"Try it: change the bearing or distance e to move the boat, and watch its ✔ or ✖ change at the edge of the zone.","sw.k5a":"Two villages, A and B, are {e} apart. A phone mast must be the same distance from both.","sw.k5b":"A <b>locus</b> is all the points that follow one rule. Points equally far from A and B lie on the line that cuts AB in half at a right angle (the <b>perpendicular bisector</b>).","sw.k5ok":"The mast should be {d} from each village. Two points on that line work, on bearings {q1} and {q2} from A.","sw.k5no":"<b>Impossible</b>: no point is {d} from both, because that is less than half of AB ({h}).","sw.k5Try":"Try it: shrink distance d below half of AB and watch the two possible mast spots disappear.","sw.k6a":"A boat sails in between two harbour walls that meet at {al}°. It must stay equally far from both walls.","sw.k6b":"A <b>locus</b> is all the points that follow one rule. Points equally far from two lines lie on the line that cuts the angle between them in half (the <b>angle bisector</b>).","sw.k6c":"Half of {al}° is {h}°. The point {d} from each wall is {op} from the corner.","sw.k6Try":"Try it: change the bearing slider to open the walls wider, and watch the boat's line stay in the middle.",
  "name":"Bearings, Navigation and Loci",
  "fsub":"a bearing is measured from north, clockwise, in three figures; the back bearing is θ ± 180°; a locus is the set of points that obey a rule",
  "idea":"A bearing gives a direction as an angle measured clockwise from north, always written with three figures: 065°, 180°, 300°. To go back the way you came, add or subtract 180° (the back bearing). Navigators join legs with scale drawings or with trigonometry. A locus is every point that follows one rule: a fixed distance from a point is a circle, from a line segment it is two parallel lines with round ends, equally far from two points it is the perpendicular bisector, and equally far from two lines it is the angle bisector.",
  "p.th":"bearing θ","p.d":"distance d","p.ph":"second bearing θ₂","p.e":"distance e","p.m":"task",
  "m0":"Three-figure bearing","m1":"Back bearing","m2":"Two-leg course","m3":"Locus: distance from a point","m4":"Locus: distance from a line","m5":"Locus: equidistant from two points","m6":"Locus: equidistant from two lines",
  "ex.ship":"🚢 Ship leaving port","ex.rescue":"🛟 Lifeboat coming back","ex.hike":"🥾 Orienteering course","ex.light":"🗼 Lighthouse range","ex.cable":"🔌 Keep clear of an undersea cable","ex.mast":"📡 Phone mast between two villages","ex.harbour":"⚓ Boat between two harbour walls",
  "v.b":"bearing of B from A","v.dist":"distance AB","v.east":"distance east","v.north":"distance north","v.back":"back bearing (A from B)","v.map":"length on a 1 : {s} map",
  "v.out1":"bearing out","v.leg":"leg {n}","v.angB":"angle at B","v.bf":"bearing of C from A","v.bh":"bearing home (A from C)",
  "v.rad":"distance d","v.boat":"boat: bearing, distance","v.inr":"boat inside the region?","v.cable":"cable length","v.sd":"boat to cable",
  "v.bab":"bearing of B from A","v.bis":"direction of the bisector","v.both":"points {d} km from A and B",
  "v.ang":"angle between the walls","v.half":"bisector angle","v.wall":"distance from each wall","v.op":"distance from the corner",
  "c.in":"inside","c.out":"outside","c.none":"no such point","c.back":"back bearing","c.bf":"bearing of C",
  "t1.0":"B is on a bearing of {b} from A, {d} km away: face north, then turn {t}° clockwise.",
  "t2.0":"Bearings are measured from north, clockwise, and always have three figures (065°, not 65°). East is 090°, south 180°, west 270°.",
  "t3.0":"Ask: what is the bearing of A from B? Draw a north line at B to see it.",
  "t1.1":"The trip out is on {b}; the trip back is on {k}, because the back bearing is {b} {pm} 180°.",
  "t2.1":"The north lines at A and B are parallel. The two bearing angles differ by exactly 180°, so add 180° to a bearing under 180°, or subtract 180° from one over 180°.",
  "t3.1":"Ask: why can a back bearing never be more than 359°?",
  "t1.2":"Leg 1 is {b1} for {d} km and leg 2 is {b2} for {e} km. The finish C is {R} km from the start on a bearing of {bf}; the way home is {bh}.",
  "t2.2":"The turn at B makes an angle of {B}°. The cosine rule AC² = AB² + BC² − 2·AB·BC·cos B gives {R} km. A scale drawing (measure with a ruler and protractor) should agree.",
  "t3.2":"Ask: make a scale drawing with 1 cm for 1 km. Measure AC and the bearing: how close is the drawing?",
  "t1.3":"Every point {d} km from the lighthouse is on a circle of radius {d} km. The boat is {e} km away, so it is {in}.",
  "t2.3":"The locus of points a fixed distance from one point is a circle; 'within {d} km' is the region inside the circle.",
  "t3.3":"Ask: where could a second lighthouse go so that the whole coast is covered?",
  "t1.4":"Points {d} km from the cable make two parallel lines joined by two semicircles. The boat is {s} km from the cable, so it is {in}.",
  "t2.4":"The locus of points a fixed distance from a line segment is two parallel lines with semicircles round the ends.",
  "t3.4":"Ask: why are the ends of the region round and not square?",
  "t1.5":"Points the same distance from A and B lie on the perpendicular bisector of AB ({e} km). The two points {d} km from both are on bearings {p1} and {p2} from A.",
  "t1.5x":"No point is {d} km from both A and B: {d} km is less than half of AB ({h} km).",
  "t2.5":"The locus of points equidistant from two points is the perpendicular bisector of the line joining them. Construct it with compasses: two equal arcs from A and from B.",
  "t3.5":"Ask: the mast must be at most {d} km from both villages. Which region of the map should you shade?",
  "t1.6":"The walls meet at {a}°. Points equally far from both walls lie on the angle bisector, {h}° from each wall. The point {d} km from both walls is {s} km from the corner.",
  "t2.6":"The locus of points equidistant from two lines is the bisector of the angle between them. Construct it with compasses from the corner.",
  "t3.6":"Ask: if the angle between the walls gets smaller, does the boat have to be nearer to or further from the corner?",
  "t4.ship":"Ship and aircraft navigators give every course as a three-figure bearing, and air traffic control uses the same system.",
  "t4.rescue":"Rescue teams radio a bearing; the back bearing tells the crew the course home.",
  "t4.hike":"In orienteering you walk legs on a compass bearing and use the map scale to measure each distance.",
  "t4.light":"A lighthouse can be seen up to a certain range; on a chart that range is drawn as a circle.",
  "t4.cable":"Charts mark undersea cables and pipelines with a no-anchoring zone of a fixed width on both sides.",
  "t4.mast":"Planners put masts, stations or wells at points equally far from the places they serve.",
  "t4.harbour":"A pilot steering into a narrow harbour keeps the boat in the middle, equally far from both walls.",
  "t5":"Bearings and loci are drawn with a ruler, a protractor and compasses; the bisector constructions are in the Constructions topic.",
  "q1.0":"On the board: B is {d} km from A on a bearing of {b}. How far east and north of A is B, and what is the bearing of A from B?",
  "q1.1":"On the board: a boat sails out on a bearing of {b}. On what bearing must it sail to come straight back?",
  "q1.2":"On the board: a walker goes {d} km on a bearing of {b1}, then {e} km on a bearing of {b2}. How far is she from the start, and on what bearing?",
  "q1.3":"On the board: a lighthouse can be seen up to {d} km away. A boat is {e} km from it. Can the boat see the light?",
  "q1.4":"On the board: boats must stay more than {d} km from a straight cable. Is the boat on the board inside the no-anchoring zone?",
  "q1.5":"On the board: two villages are {e} km apart. A mast must be {d} km from both. How far is it from the midpoint of the two villages?",
  "q1.6":"On the board: two walls meet at {a}°. A boat must be {d} km from both walls. How far is it from the corner?",
  "q2":"The bearing of Q from P is {b}. Find the bearing of P from Q.",
  "q3":"A boat sails {n} km due north and then {e} km due east. How far is it from the start, and on what bearing?",
  "q4":"A goat is tied to a post with a rope {r} m long. What area of grass can it reach?",
  "q5":"Two towns are {e} km apart. A mast must be {d} km from each town. How far is the mast from the midpoint between the towns?",
  "s.par":"north lines are parallel, so the back bearing differs by 180°","s.circ":"locus: circle of radius {d}","s.stad":"locus: parallel lines with semicircle ends","s.pb":"the mast is on the perpendicular bisector; use Pythagoras","s.ab":"the point is on the angle bisector: half angle = {h}°",
  "a.0":"{x} km east, {y} km north; back bearing {k}","a.5":"{h} km from the midpoint (two places, one each side)"
 },
 es:{
  "sw.who_ship":"un barco","sw.who_rescue":"una lancha de rescate","sw.who_hike":"una excursionista","sw.who_light":"una barca","sw.who_cable":"una barca","sw.who_mast":"una planificadora","sw.who_harbour":"una barca","sw.who_other":"una viajera","sw.N3":"(un <b>rumbo</b> es un ángulo medido desde el norte, girando en sentido horario como las agujas del reloj, siempre escrito con 3 cifras)","sw.east":"al este","sw.west":"al oeste","sw.north":"al norte","sw.south":"al sur","sw.k0a":"Desde A, {who} viaja hasta B, a {d}, con un rumbo de {b} {N3}.","sw.k0b":"Así que mira al norte, gira {t}° en sentido horario y avanza. El este es 090°, el sur 180°, el oeste 270°.","sw.k0c":"En el mapa, B queda {x} {ew} y {y} {ns} de A.","sw.k0d":"En un mapa 1 : {sc} (1 cm en el papel por cada {sc} cm de terreno real), la línea AB mide {cm} cm.","sw.k0Try":"Pruébalo: gira el control del rumbo y mira cómo el ángulo dorado se abre en sentido horario desde la línea norte.","sw.k1a":"{Who} salió de A con un rumbo de {b} {N3}. ¿Hacia dónde está la casa?","sw.k1b":"El camino de vuelta apunta exactamente en sentido <b>opuesto</b>: media vuelta, 180°, respecto al de ida.","sw.k1add":"{t} es menor que 180, así que suma: {t} + 180 = {s}. El <b>rumbo inverso</b> es <b>{bb}</b>.","sw.k1sub":"{t} es 180 o más, así que resta (sumar pasaría de 360): {t} − 180 = {s}. El <b>rumbo inverso</b> es <b>{bb}</b>.","sw.k1Try":"Pruébalo: gira el control del rumbo más allá de 180° y mira cómo el rumbo inverso rosa pasa de sumar a restar.","sw.k2a":"{Who} recorre dos tramos: {d} con rumbo {b1} y luego {e} con rumbo {b2} {N3}.","sw.k2b":"Para saber dónde terminas, dibuja cada tramo a escala con regla y transportador, uno tras otro, y mide del inicio al final.","sw.k2c":"El giro en B forma un ángulo de {a}°. Al medir (o calcularlo con exactitud), el final C queda a <b>{R}</b> del inicio A.","sw.k2d":"C está con rumbo {bf} desde A, así que el camino a casa es el opuesto: {bh}.","sw.k2Try":"Pruébalo: cambia el segundo rumbo y mira cómo gira la línea verde AC (del inicio al final).","sw.k3a":"Un faro se ve hasta a {d}. Una barca está a {e} de él.","sw.k3b":"Un <b>lugar geométrico</b> son todos los puntos que cumplen una regla. Todos los puntos a la misma distancia de un punto forman un <b>círculo</b>.","sw.k3in":"Así que la zona segura está dentro de un círculo de radio {d} (radio: del centro al borde). {e} km no es más que {dn} km, así que la barca está <b>dentro</b>.","sw.k3out":"Así que la zona segura está dentro de un círculo de radio {d} (radio: del centro al borde). {e} km es más que {dn} km, así que la barca está <b>fuera</b>.","sw.k3Try":"Pruébalo: cambia la distancia e y mira cómo la barca pasa de ✔ a ✖ al cruzar el círculo verde.","sw.k4a":"Un cable submarino de 10 km va de oeste a este. Las barcas no pueden anclar a menos de {d} de él. Una barca está a {s} del cable.","sw.k4b":"Un <b>lugar geométrico</b> son todos los puntos que cumplen una regla. Los puntos a una distancia fija de un trozo de recta forman <b>dos rectas paralelas</b> con extremos redondos, como una pista de atletismo.","sw.k4in":"{s} km no es más que {dn} km, así que la barca está <b>dentro de la zona prohibida para anclar: debe moverse</b>.","sw.k4out":"{s} km es más que {dn} km, así que la barca está <b>fuera de la zona: puede anclar sin peligro</b>.","sw.k4Try":"Pruébalo: cambia el rumbo o la distancia e para mover la barca, y mira cómo su ✔ o ✖ cambia en el borde de la zona.","sw.k5a":"Dos pueblos, A y B, están a {e} uno del otro. Una antena de telefonía debe estar a la misma distancia de los dos.","sw.k5b":"Un <b>lugar geométrico</b> son todos los puntos que cumplen una regla. Los puntos igual de lejos de A y de B están en la recta que corta AB por la mitad en ángulo recto (la <b>mediatriz</b>).","sw.k5ok":"La antena debe estar a {d} de cada pueblo. Sirven dos puntos de esa recta, con rumbos {q1} y {q2} desde A.","sw.k5no":"<b>Imposible</b>: ningún punto está a {d} de los dos, porque eso es menos que la mitad de AB ({h}).","sw.k5Try":"Pruébalo: reduce la distancia d por debajo de la mitad de AB y mira cómo desaparecen los dos sitios posibles para la antena.","sw.k6a":"Una barca navega entre dos muelles que se juntan formando {al}°. Debe mantenerse igual de lejos de los dos muelles.","sw.k6b":"Un <b>lugar geométrico</b> son todos los puntos que cumplen una regla. Los puntos igual de lejos de dos rectas están en la recta que corta por la mitad el ángulo entre ellas (la <b>bisectriz</b>).","sw.k6c":"La mitad de {al}° es {h}°. El punto a {d} de cada muelle está a {op} de la esquina.","sw.k6Try":"Pruébalo: cambia el control del rumbo para abrir más los muelles, y mira cómo la línea de la barca sigue en el medio.",
  "name":"Rumbos, navegación y lugares geométricos",
  "fsub":"un rumbo se mide desde el norte, en sentido horario, con tres cifras; el rumbo inverso es θ ± 180°; un lugar geométrico es el conjunto de puntos que cumplen una regla",
  "idea":"Un rumbo da una dirección como un ángulo medido en sentido horario desde el norte, siempre con tres cifras: 065°, 180°, 300°. Para volver por el mismo camino se suma o se resta 180° (rumbo inverso). Los navegantes unen tramos con dibujos a escala o con trigonometría. Un lugar geométrico son todos los puntos que cumplen una regla: a distancia fija de un punto es una circunferencia; de un segmento, dos paralelas con extremos redondos; a igual distancia de dos puntos, la mediatriz; y a igual distancia de dos rectas, la bisectriz.",
  "p.th":"rumbo θ","p.d":"distancia d","p.ph":"segundo rumbo θ₂","p.e":"distancia e","p.m":"tarea",
  "m0":"Rumbo de tres cifras","m1":"Rumbo inverso","m2":"Recorrido de dos tramos","m3":"Lugar: distancia a un punto","m4":"Lugar: distancia a una recta","m5":"Lugar: equidistante de dos puntos","m6":"Lugar: equidistante de dos rectas",
  "ex.ship":"🚢 Barco que sale del puerto","ex.rescue":"🛟 Lancha de rescate que vuelve","ex.hike":"🥾 Recorrido de orientación","ex.light":"🗼 Alcance de un faro","ex.cable":"🔌 Lejos de un cable submarino","ex.mast":"📡 Antena entre dos pueblos","ex.harbour":"⚓ Barco entre dos muelles",
  "v.b":"rumbo de B desde A","v.dist":"distancia AB","v.east":"distancia al este","v.north":"distancia al norte","v.back":"rumbo inverso (A desde B)","v.map":"longitud en un mapa 1 : {s}",
  "v.out1":"rumbo de ida","v.leg":"tramo {n}","v.angB":"ángulo en B","v.bf":"rumbo de C desde A","v.bh":"rumbo de vuelta (A desde C)",
  "v.rad":"distancia d","v.boat":"barco: rumbo, distancia","v.inr":"¿barco dentro de la zona?","v.cable":"longitud del cable","v.sd":"del barco al cable",
  "v.bab":"rumbo de B desde A","v.bis":"dirección de la mediatriz","v.both":"puntos a {d} km de A y de B",
  "v.ang":"ángulo entre los muelles","v.half":"ángulo de la bisectriz","v.wall":"distancia a cada muelle","v.op":"distancia a la esquina",
  "c.in":"dentro","c.out":"fuera","c.none":"no hay tal punto","c.back":"rumbo inverso","c.bf":"rumbo de C",
  "t1.0":"B está con rumbo {b} desde A, a {d} km: mira al norte y gira {t}° en sentido horario.",
  "t2.0":"Los rumbos se miden desde el norte, en sentido horario, y siempre con tres cifras (065°, no 65°). El este es 090°, el sur 180° y el oeste 270°.",
  "t3.0":"Pregunta: ¿cuál es el rumbo de A desde B? Dibuja una línea norte en B para verlo.",
  "t1.1":"La ida va con rumbo {b}; la vuelta con rumbo {k}, porque el rumbo inverso es {b} {pm} 180°.",
  "t2.1":"Las líneas norte en A y en B son paralelas. Los dos rumbos se diferencian en 180° justos: suma 180° si el rumbo es menor de 180° y resta 180° si es mayor.",
  "t3.1":"Pregunta: ¿por qué un rumbo inverso nunca pasa de 359°?",
  "t1.2":"El tramo 1 es {b1} durante {d} km y el tramo 2 es {b2} durante {e} km. La llegada C está a {R} km de la salida con rumbo {bf}; la vuelta es {bh}.",
  "t2.2":"El giro en B forma un ángulo de {B}°. El teorema del coseno AC² = AB² + BC² − 2·AB·BC·cos B da {R} km. Un dibujo a escala (con regla y transportador) debe coincidir.",
  "t3.2":"Pregunta: haz un dibujo a escala con 1 cm por 1 km. Mide AC y el rumbo: ¿cuánto se acerca el dibujo?",
  "t1.3":"Todo punto a {d} km del faro está en una circunferencia de radio {d} km. El barco está a {e} km, así que está {in}.",
  "t2.3":"El lugar geométrico de los puntos a distancia fija de un punto es una circunferencia; «a menos de {d} km» es la región interior.",
  "t3.3":"Pregunta: ¿dónde pondrías un segundo faro para cubrir toda la costa?",
  "t1.4":"Los puntos a {d} km del cable forman dos paralelas unidas por dos semicircunferencias. El barco está a {s} km del cable, así que está {in}.",
  "t2.4":"El lugar geométrico de los puntos a distancia fija de un segmento son dos paralelas con semicircunferencias en los extremos.",
  "t3.4":"Pregunta: ¿por qué los extremos de la zona son redondos y no cuadrados?",
  "t1.5":"Los puntos a igual distancia de A y de B están en la mediatriz de AB ({e} km). Los dos puntos a {d} km de ambos están con rumbos {p1} y {p2} desde A.",
  "t1.5x":"Ningún punto está a {d} km de A y de B: {d} km es menos que la mitad de AB ({h} km).",
  "t2.5":"El lugar geométrico de los puntos equidistantes de dos puntos es la mediatriz del segmento que los une. Se construye con compás: dos arcos iguales desde A y desde B.",
  "t3.5":"Pregunta: la antena debe estar a lo sumo a {d} km de los dos pueblos. ¿Qué zona del mapa sombreas?",
  "t1.6":"Los muelles se cortan a {a}°. Los puntos a igual distancia de los dos están en la bisectriz, a {h}° de cada muelle. El punto a {d} km de ambos está a {s} km de la esquina.",
  "t2.6":"El lugar geométrico de los puntos equidistantes de dos rectas es la bisectriz del ángulo que forman. Se construye con compás desde la esquina.",
  "t3.6":"Pregunta: si el ángulo entre los muelles se hace más pequeño, ¿el barco debe estar más cerca o más lejos de la esquina?",
  "t4.ship":"Los navegantes de barcos y aviones dan cada rumbo con tres cifras, y el control aéreo usa el mismo sistema.",
  "t4.rescue":"Los equipos de rescate comunican un rumbo por radio; el rumbo inverso indica a la tripulación el camino de vuelta.",
  "t4.hike":"En orientación se camina cada tramo con un rumbo de brújula y se mide cada distancia con la escala del mapa.",
  "t4.light":"Un faro se ve hasta cierto alcance; en la carta náutica ese alcance se dibuja como una circunferencia.",
  "t4.cable":"Las cartas marcan los cables y tuberías submarinos con una zona sin fondeo de ancho fijo a ambos lados.",
  "t4.mast":"Los planificadores colocan antenas, estaciones o pozos a igual distancia de los lugares a los que sirven.",
  "t4.harbour":"El práctico que entra en un puerto estrecho mantiene el barco en el centro, a igual distancia de los dos muelles.",
  "t5":"Los rumbos y los lugares geométricos se dibujan con regla, transportador y compás; las construcciones de mediatriz y bisectriz están en el tema Construcciones.",
  "q1.0":"En la pizarra: B está a {d} km de A con rumbo {b}. ¿Cuánto está B al este y al norte de A, y cuál es el rumbo de A desde B?",
  "q1.1":"En la pizarra: un barco sale con rumbo {b}. ¿Con qué rumbo debe navegar para volver en línea recta?",
  "q1.2":"En la pizarra: una caminante recorre {d} km con rumbo {b1} y luego {e} km con rumbo {b2}. ¿A qué distancia y con qué rumbo está de la salida?",
  "q1.3":"En la pizarra: un faro se ve hasta {d} km. Un barco está a {e} km de él. ¿Puede ver la luz?",
  "q1.4":"En la pizarra: los barcos deben estar a más de {d} km de un cable recto. ¿Está el barco de la pizarra dentro de la zona sin fondeo?",
  "q1.5":"En la pizarra: dos pueblos están a {e} km. Una antena debe estar a {d} km de ambos. ¿A qué distancia está del punto medio entre los pueblos?",
  "q1.6":"En la pizarra: dos muelles se cortan a {a}°. Un barco debe estar a {d} km de los dos. ¿A qué distancia está de la esquina?",
  "q2":"El rumbo de Q desde P es {b}. Halla el rumbo de P desde Q.",
  "q3":"Un barco navega {n} km hacia el norte y luego {e} km hacia el este. ¿A qué distancia y con qué rumbo está de la salida?",
  "q4":"Una cabra está atada a un poste con una cuerda de {r} m. ¿Qué área de hierba puede alcanzar?",
  "q5":"Dos ciudades están a {e} km. Una antena debe estar a {d} km de cada ciudad. ¿A qué distancia está la antena del punto medio entre ellas?",
  "s.par":"las líneas norte son paralelas, así que el rumbo inverso difiere en 180°","s.circ":"lugar: circunferencia de radio {d}","s.stad":"lugar: paralelas con extremos semicirculares","s.pb":"la antena está en la mediatriz; usa Pitágoras","s.ab":"el punto está en la bisectriz: medio ángulo = {h}°",
  "a.0":"{x} km al este, {y} km al norte; rumbo inverso {k}","a.5":"a {h} km del punto medio (dos lugares, uno a cada lado)"
 },
 hi:{
  "sw.who_ship":"एक जहाज़","sw.who_rescue":"एक बचाव नाव","sw.who_hike":"एक पैदल यात्री","sw.who_light":"एक नाव","sw.who_cable":"एक नाव","sw.who_mast":"एक योजनाकार","sw.who_harbour":"एक नाव","sw.who_other":"एक यात्री","sw.N3":"(<b>दिक्कोण</b> उत्तर से मापा गया कोण है, घड़ी की सुइयों की तरह दक्षिणावर्त घूमते हुए, हमेशा 3 अंकों में लिखा जाता है)","sw.east":"पूर्व की ओर","sw.west":"पश्चिम की ओर","sw.north":"उत्तर की ओर","sw.south":"दक्षिण की ओर","sw.k0a":"{who} की यात्रा: A से B तक, {d} दूर, {b} के दिक्कोण पर {N3}।","sw.k0b":"यानी उत्तर की ओर मुँह करो, फिर {t}° दक्षिणावर्त घूमो और चलो। पूर्व 090° है, दक्षिण 180°, पश्चिम 270°।","sw.k0c":"नक्शे पर B, A से {x} {ew} और {y} {ns} है।","sw.k0d":"1 : {sc} के नक्शे पर (असली ज़मीन के हर {sc} cm के लिए कागज़ पर 1 cm) रेखा AB {cm} cm लंबी है।","sw.k0Try":"करके देखो: दिक्कोण वाला स्लाइडर घुमाओ और देखो कि सुनहरा कोण उत्तर रेखा से दक्षिणावर्त खुलता है।","sw.k1a":"{Who} की यात्रा A से {b} के दिक्कोण पर शुरू हुई {N3}। घर किस ओर है?","sw.k1b":"वापसी का रास्ता ठीक <b>उलटी</b> दिशा में है: जाने वाले रास्ते से आधा चक्कर, 180°।","sw.k1add":"{t} 180 से कम है, इसलिए जोड़ो: {t} + 180 = {s}। <b>वापसी दिक्कोण</b> <b>{bb}</b> है।","sw.k1sub":"{t} 180 या उससे ज़्यादा है, इसलिए घटाओ (जोड़ने से 360 पार हो जाएगा): {t} − 180 = {s}। <b>वापसी दिक्कोण</b> <b>{bb}</b> है।","sw.k1Try":"करके देखो: दिक्कोण वाले स्लाइडर को 180° के पार घुमाओ और देखो कि गुलाबी वापसी दिक्कोण जोड़ने से घटाने पर बदल जाता है।","sw.k2a":"{Who} की यात्रा के दो चरण: {b1} के दिक्कोण पर {d}, फिर {b2} पर {e} {N3}।","sw.k2b":"आप कहाँ पहुँचते हो यह जानने के लिए हर चरण को पैमाने और चाँदे से माप के अनुसार एक के बाद एक बनाओ, और शुरू से अंत तक मापो।","sw.k2c":"B पर मुड़ने से {a}° का कोण बनता है। मापने पर (या ठीक-ठीक हिसाब लगाने पर) अंत बिंदु C शुरुआत A से <b>{R}</b> दूर मिलता है।","sw.k2d":"A से C {bf} के दिक्कोण पर है, इसलिए घर का रास्ता उलटा है: {bh}।","sw.k2Try":"करके देखो: दूसरा दिक्कोण बदलो और हरी रेखा AC (शुरू से अंत) को घूमते देखो।","sw.k3a":"एक प्रकाशस्तंभ {d} दूर तक दिखता है। एक नाव उससे {e} दूर है।","sw.k3b":"<b>बिंदुपथ</b> उन सभी बिंदुओं का समूह है जो एक नियम मानते हैं। एक बिंदु से बराबर दूरी वाले सभी बिंदु एक <b>वृत्त</b> बनाते हैं।","sw.k3in":"इसलिए सुरक्षित क्षेत्र {d} त्रिज्या (त्रिज्या: केंद्र से किनारे तक) वाले वृत्त के अंदर है। {e} km, {dn} km से ज़्यादा नहीं है, इसलिए नाव <b>अंदर</b> है।","sw.k3out":"इसलिए सुरक्षित क्षेत्र {d} त्रिज्या (त्रिज्या: केंद्र से किनारे तक) वाले वृत्त के अंदर है। {e} km, {dn} km से ज़्यादा है, इसलिए नाव <b>बाहर</b> है।","sw.k3Try":"करके देखो: दूरी e बदलो और देखो कि हरा वृत्त पार करते ही नाव ✔ और ✖ के बीच बदलती है।","sw.k4a":"समुद्र के नीचे 10 km लंबी एक केबल पश्चिम से पूर्व जाती है। नावें उससे {d} के अंदर लंगर नहीं डाल सकतीं। एक नाव केबल से {s} दूर है।","sw.k4b":"<b>बिंदुपथ</b> उन सभी बिंदुओं का समूह है जो एक नियम मानते हैं। किसी सीधे रेखाखंड से तय दूरी वाले बिंदु गोल सिरों वाली <b>दो समांतर रेखाएँ</b> बनाते हैं, दौड़ के ट्रैक जैसी।","sw.k4in":"{s} km, {dn} km से ज़्यादा नहीं है, इसलिए नाव <b>लंगर-निषेध क्षेत्र के अंदर है: उसे हटना होगा</b>।","sw.k4out":"{s} km, {dn} km से ज़्यादा है, इसलिए नाव <b>क्षेत्र के बाहर है: लंगर डालना सुरक्षित है</b>।","sw.k4Try":"करके देखो: नाव को हिलाने के लिए दिक्कोण या दूरी e बदलो, और क्षेत्र के किनारे पर उसका ✔ या ✖ बदलते देखो।","sw.k5a":"दो गाँव, A और B, {e} दूर हैं। एक मोबाइल टावर दोनों से बराबर दूरी पर होना चाहिए।","sw.k5b":"<b>बिंदुपथ</b> उन सभी बिंदुओं का समूह है जो एक नियम मानते हैं। A और B से बराबर दूर बिंदु उस रेखा पर होते हैं जो AB को समकोण पर आधा काटती है (<b>लंब समद्विभाजक</b>)।","sw.k5ok":"टावर हर गाँव से {d} दूर होना चाहिए। उस रेखा पर दो बिंदु काम करते हैं, A से {q1} और {q2} के दिक्कोण पर।","sw.k5no":"<b>असंभव</b>: कोई भी बिंदु दोनों से {d} दूर नहीं है, क्योंकि यह AB के आधे ({h}) से कम है।","sw.k5Try":"करके देखो: दूरी d को AB के आधे से कम करो और टावर की दोनों संभव जगहों को गायब होते देखो।","sw.k6a":"एक नाव बंदरगाह की दो दीवारों के बीच चलती है जो {al}° पर मिलती हैं। उसे दोनों दीवारों से बराबर दूरी पर रहना है।","sw.k6b":"<b>बिंदुपथ</b> उन सभी बिंदुओं का समूह है जो एक नियम मानते हैं। दो रेखाओं से बराबर दूर बिंदु उस रेखा पर होते हैं जो उनके बीच के कोण को आधा काटती है (<b>कोण समद्विभाजक</b>)।","sw.k6c":"{al}° का आधा {h}° है। हर दीवार से {d} दूर वाला बिंदु कोने से {op} दूर है।","sw.k6Try":"करके देखो: दीवारों को और खोलने के लिए दिक्कोण वाला स्लाइडर बदलो, और देखो कि नाव की रेखा बीच में ही रहती है।",
  "name":"दिक्कोण, नौवहन और बिंदुपथ",
  "fsub":"दिक्कोण उत्तर से, दक्षिणावर्त, तीन अंकों में मापा जाता है; वापसी दिक्कोण θ ± 180° है; बिंदुपथ किसी नियम को मानने वाले बिंदुओं का समुच्चय है",
  "idea":"दिक्कोण किसी दिशा को उत्तर से दक्षिणावर्त मापे गए कोण के रूप में बताता है, हमेशा तीन अंकों में: 065°, 180°, 300°। उसी रास्ते वापस जाने के लिए 180° जोड़ें या घटाएँ (वापसी दिक्कोण)। नाविक पैमाना आरेख या त्रिकोणमिति से चरण जोड़ते हैं। बिंदुपथ वे सभी बिंदु हैं जो एक नियम मानते हैं: एक बिंदु से निश्चित दूरी पर वृत्त, रेखाखंड से निश्चित दूरी पर गोल सिरों वाली दो समांतर रेखाएँ, दो बिंदुओं से समान दूरी पर लंब समद्विभाजक, और दो रेखाओं से समान दूरी पर कोण समद्विभाजक।",
  "p.th":"दिक्कोण θ","p.d":"दूरी d","p.ph":"दूसरा दिक्कोण θ₂","p.e":"दूरी e","p.m":"कार्य",
  "m0":"तीन अंकों का दिक्कोण","m1":"वापसी दिक्कोण","m2":"दो चरणों का मार्ग","m3":"बिंदुपथ: बिंदु से दूरी","m4":"बिंदुपथ: रेखा से दूरी","m5":"बिंदुपथ: दो बिंदुओं से समदूरस्थ","m6":"बिंदुपथ: दो रेखाओं से समदूरस्थ",
  "ex.ship":"🚢 बंदरगाह से निकलता जहाज़","ex.rescue":"🛟 लौटती बचाव नाव","ex.hike":"🥾 दिशा-खोज मार्ग","ex.light":"🗼 प्रकाशस्तंभ की पहुँच","ex.cable":"🔌 समुद्र तल की केबल से दूर","ex.mast":"📡 दो गाँवों के बीच मोबाइल टावर","ex.harbour":"⚓ बंदरगाह की दो दीवारों के बीच नाव",
  "v.b":"A से B का दिक्कोण","v.dist":"दूरी AB","v.east":"पूर्व की ओर दूरी","v.north":"उत्तर की ओर दूरी","v.back":"वापसी दिक्कोण (B से A)","v.map":"1 : {s} मानचित्र पर लंबाई",
  "v.out1":"जाने का दिक्कोण","v.leg":"चरण {n}","v.angB":"B पर कोण","v.bf":"A से C का दिक्कोण","v.bh":"घर का दिक्कोण (C से A)",
  "v.rad":"दूरी d","v.boat":"नाव: दिक्कोण, दूरी","v.inr":"क्या नाव क्षेत्र के भीतर है?","v.cable":"केबल की लंबाई","v.sd":"नाव से केबल तक",
  "v.bab":"A से B का दिक्कोण","v.bis":"समद्विभाजक की दिशा","v.both":"A और B दोनों से {d} km के बिंदु",
  "v.ang":"दीवारों के बीच कोण","v.half":"समद्विभाजक कोण","v.wall":"हर दीवार से दूरी","v.op":"कोने से दूरी",
  "c.in":"भीतर","c.out":"बाहर","c.none":"ऐसा कोई बिंदु नहीं","c.back":"वापसी दिक्कोण","c.bf":"C का दिक्कोण",
  "t1.0":"B, A से {b} दिक्कोण पर {d} km दूर है: उत्तर की ओर मुँह करें, फिर {t}° दक्षिणावर्त घूमें।",
  "t2.0":"दिक्कोण उत्तर से दक्षिणावर्त मापे जाते हैं और हमेशा तीन अंकों के होते हैं (065°, न कि 65°)। पूर्व 090°, दक्षिण 180°, पश्चिम 270° है।",
  "t3.0":"पूछें: B से A का दिक्कोण क्या है? देखने के लिए B पर उत्तर रेखा खींचें।",
  "t1.1":"जाना {b} पर है; लौटना {k} पर, क्योंकि वापसी दिक्कोण {b} {pm} 180° है।",
  "t2.1":"A और B पर उत्तर रेखाएँ समांतर हैं। दोनों दिक्कोणों में ठीक 180° का अंतर है: 180° से कम हो तो 180° जोड़ें, अधिक हो तो घटाएँ।",
  "t3.1":"पूछें: वापसी दिक्कोण कभी 359° से अधिक क्यों नहीं होता?",
  "t1.2":"चरण 1: {b1} पर {d} km, चरण 2: {b2} पर {e} km। अंत बिंदु C आरंभ से {R} km दूर {bf} दिक्कोण पर है; घर का रास्ता {bh} है।",
  "t2.2":"B पर मुड़ने से {B}° का कोण बनता है। कोज्या नियम AC² = AB² + BC² − 2·AB·BC·cos B से {R} km मिलता है। पैमाना आरेख (रूलर और चाँदा) भी यही दे।",
  "t3.2":"पूछें: 1 cm = 1 km लेकर पैमाना आरेख बनाएँ। AC और दिक्कोण मापें: आरेख कितना पास है?",
  "t1.3":"प्रकाशस्तंभ से {d} km दूर हर बिंदु {d} km त्रिज्या के वृत्त पर है। नाव {e} km दूर है, इसलिए वह {in} है।",
  "t2.3":"एक बिंदु से निश्चित दूरी वाले बिंदुओं का बिंदुपथ वृत्त है; '{d} km के भीतर' वृत्त के अंदर का क्षेत्र है।",
  "t3.3":"पूछें: पूरा तट ढकने के लिए दूसरा प्रकाशस्तंभ कहाँ लगाएँ?",
  "t1.4":"केबल से {d} km दूर के बिंदु दो समांतर रेखाएँ बनाते हैं जो दो अर्धवृत्तों से जुड़ी हैं। नाव केबल से {s} km दूर है, इसलिए वह {in} है।",
  "t2.4":"रेखाखंड से निश्चित दूरी वाले बिंदुओं का बिंदुपथ सिरों पर अर्धवृत्तों वाली दो समांतर रेखाएँ हैं।",
  "t3.4":"पूछें: क्षेत्र के सिरे गोल क्यों हैं, चौकोर क्यों नहीं?",
  "t1.5":"A और B से समान दूरी वाले बिंदु AB ({e} km) के लंब समद्विभाजक पर हैं। दोनों से {d} km वाले दो बिंदु A से {p1} और {p2} दिक्कोण पर हैं।",
  "t1.5x":"कोई बिंदु A और B दोनों से {d} km पर नहीं: {d} km, AB के आधे ({h} km) से कम है।",
  "t2.5":"दो बिंदुओं से समदूरस्थ बिंदुओं का बिंदुपथ उन्हें जोड़ने वाली रेखा का लंब समद्विभाजक है। परकार से बनाएँ: A और B से दो बराबर चाप।",
  "t3.5":"पूछें: टावर दोनों गाँवों से अधिकतम {d} km पर हो। मानचित्र का कौन-सा क्षेत्र छायांकित करेंगे?",
  "t1.6":"दीवारें {a}° पर मिलती हैं। दोनों दीवारों से समान दूरी वाले बिंदु कोण समद्विभाजक पर हैं, हर दीवार से {h}°। दोनों दीवारों से {d} km वाला बिंदु कोने से {s} km दूर है।",
  "t2.6":"दो रेखाओं से समदूरस्थ बिंदुओं का बिंदुपथ उनके बीच के कोण का समद्विभाजक है। इसे कोने से परकार द्वारा बनाएँ।",
  "t3.6":"पूछें: दीवारों के बीच का कोण छोटा हो तो नाव कोने के पास जाएगी या दूर?",
  "t4.ship":"जहाज़ और विमान के नाविक हर मार्ग तीन अंकों के दिक्कोण में बताते हैं, और हवाई यातायात नियंत्रण भी यही प्रणाली उपयोग करता है।",
  "t4.rescue":"बचाव दल रेडियो पर दिक्कोण बताते हैं; वापसी दिक्कोण दल को घर का रास्ता बताता है।",
  "t4.hike":"दिशा-खोज में हर चरण कंपास दिक्कोण पर चलते हैं और मानचित्र के पैमाने से दूरी मापते हैं।",
  "t4.light":"प्रकाशस्तंभ एक निश्चित दूरी तक दिखता है; समुद्री मानचित्र पर वह पहुँच वृत्त के रूप में खींची जाती है।",
  "t4.cable":"समुद्री मानचित्र समुद्र तल की केबल और पाइपलाइन के दोनों ओर निश्चित चौड़ाई का लंगर-निषेध क्षेत्र दिखाते हैं।",
  "t4.mast":"योजनाकार टावर, स्टेशन या कुएँ उन जगहों से समान दूरी पर लगाते हैं जिनकी वे सेवा करते हैं।",
  "t4.harbour":"सँकरे बंदरगाह में घुसता चालक नाव को बीच में, दोनों दीवारों से समान दूरी पर रखता है।",
  "t5":"दिक्कोण और बिंदुपथ रूलर, चाँदे और परकार से बनाए जाते हैं; समद्विभाजक की रचनाएँ 'रचनाएँ' विषय में हैं।",
  "q1.0":"बोर्ड पर: B, A से {b} दिक्कोण पर {d} km दूर है। B, A से कितना पूर्व और उत्तर में है, और B से A का दिक्कोण क्या है?",
  "q1.1":"बोर्ड पर: नाव {b} दिक्कोण पर निकलती है। सीधे लौटने के लिए किस दिक्कोण पर चले?",
  "q1.2":"बोर्ड पर: एक पैदल यात्री {b1} दिक्कोण पर {d} km, फिर {b2} दिक्कोण पर {e} km चलती है। वह आरंभ से कितनी दूर और किस दिक्कोण पर है?",
  "q1.3":"बोर्ड पर: प्रकाशस्तंभ {d} km तक दिखता है। नाव उससे {e} km दूर है। क्या नाव को रोशनी दिखेगी?",
  "q1.4":"बोर्ड पर: नावें सीधी केबल से {d} km से अधिक दूर रहें। क्या बोर्ड वाली नाव लंगर-निषेध क्षेत्र के भीतर है?",
  "q1.5":"बोर्ड पर: दो गाँव {e} km दूर हैं। टावर दोनों से {d} km पर हो। वह दोनों गाँवों के मध्य बिंदु से कितनी दूर है?",
  "q1.6":"बोर्ड पर: दो दीवारें {a}° पर मिलती हैं। नाव दोनों दीवारों से {d} km पर हो। वह कोने से कितनी दूर है?",
  "q2":"P से Q का दिक्कोण {b} है। Q से P का दिक्कोण ज्ञात करें।",
  "q3":"एक नाव ठीक उत्तर में {n} km, फिर ठीक पूर्व में {e} km चलती है। वह आरंभ से कितनी दूर और किस दिक्कोण पर है?",
  "q4":"एक बकरी {r} m लंबी रस्सी से खूँटे से बँधी है। वह कितने क्षेत्रफल की घास तक पहुँच सकती है?",
  "q5":"दो शहर {e} km दूर हैं। टावर हर शहर से {d} km पर हो। टावर दोनों शहरों के मध्य बिंदु से कितनी दूर है?",
  "s.par":"उत्तर रेखाएँ समांतर हैं, इसलिए वापसी दिक्कोण में 180° का अंतर है","s.circ":"बिंदुपथ: त्रिज्या {d} का वृत्त","s.stad":"बिंदुपथ: अर्धवृत्ताकार सिरों वाली समांतर रेखाएँ","s.pb":"टावर लंब समद्विभाजक पर है; पाइथागोरस लगाएँ","s.ab":"बिंदु कोण समद्विभाजक पर है: आधा कोण = {h}°",
  "a.0":"{x} km पूर्व, {y} km उत्तर; वापसी दिक्कोण {k}","a.5":"मध्य बिंदु से {h} km (दो स्थान, हर ओर एक)"
 },
 te:{
  "sw.who_ship":"ఓడ","sw.who_rescue":"రక్షణ పడవ","sw.who_hike":"పాదయాత్రికుడు","sw.who_light":"పడవ","sw.who_cable":"పడవ","sw.who_mast":"ప్రణాళికాకర్త","sw.who_harbour":"పడవ","sw.who_other":"ప్రయాణికుడు","sw.N3":"(<b>దిక్కోణం</b> అంటే ఉత్తరం నుంచి, గడియారం ముళ్ళలాగా సవ్యదిశలో తిరిగి కొలిచే కోణం, ఎప్పుడూ 3 అంకెలతో రాస్తారు)","sw.east":"తూర్పు వైపు","sw.west":"పడమర వైపు","sw.north":"ఉత్తరం వైపు","sw.south":"దక్షిణం వైపు","sw.k0a":"{Who}: A నుంచి B కి ప్రయాణం, దూరం {d}, దిక్కోణం {b} {N3}.","sw.k0b":"అంటే ఉత్తరం వైపు తిరిగి, తర్వాత సవ్యదిశలో {t}° తిరిగి ముందుకు వెళ్ళండి. తూర్పు 090°, దక్షిణం 180°, పడమర 270°.","sw.k0c":"పటంలో B స్థానం: A నుంచి {x} {ew}, {y} {ns}.","sw.k0d":"1 : {sc} పటంలో (నిజమైన నేలపై ప్రతి {sc} cm కి కాగితంపై 1 cm) రేఖ AB పొడవు {cm} cm.","sw.k0Try":"ప్రయత్నించండి: దిక్కోణం స్లైడర్‌ను తిప్పి, బంగారు రంగు కోణం ఉత్తర రేఖ నుంచి సవ్యదిశలో తెరుచుకోవడం చూడండి.","sw.k1a":"{Who}: A నుంచి దిక్కోణం {b} లో ప్రయాణం మొదలైంది {N3}. ఇల్లు ఏ వైపు?","sw.k1b":"తిరుగు దారి సరిగ్గా <b>వ్యతిరేక</b> దిశలో ఉంటుంది: వెళ్ళిన దారి నుంచి సగం భ్రమణం, 180°.","sw.k1add":"{t} అనేది 180 కంటే తక్కువ, కాబట్టి కలపండి: {t} + 180 = {s}. <b>తిరుగు దిక్కోణం</b> <b>{bb}</b>.","sw.k1sub":"{t} అనేది 180 లేదా ఎక్కువ, కాబట్టి తీసివేయండి (కలిపితే 360 దాటుతుంది): {t} − 180 = {s}. <b>తిరుగు దిక్కోణం</b> <b>{bb}</b>.","sw.k1Try":"ప్రయత్నించండి: దిక్కోణం స్లైడర్‌ను 180° దాటించి, గులాబీ తిరుగు దిక్కోణం కలపడం నుంచి తీసివేయడానికి మారడం చూడండి.","sw.k2a":"{Who}: రెండు దశల ప్రయాణం: దిక్కోణం {b1} లో {d}, తర్వాత దిక్కోణం {b2} లో {e} {N3}.","sw.k2b":"మీరు ఎక్కడ చేరతారో తెలుసుకోవడానికి, ప్రతి దశనూ స్కేలు, కోణమానినితో కొలత ప్రకారం ఒకదాని తర్వాత ఒకటి గీసి, మొదలు నుంచి చివరి వరకు కొలవండి.","sw.k2c":"B వద్ద మలుపు చేసే కోణం {a}°. కొలిస్తే (లేదా ఖచ్చితంగా లెక్కిస్తే) చివరి బిందువు C, మొదలు A నుంచి <b>{R}</b> దూరంలో ఉంటుంది.","sw.k2d":"A నుంచి C దిక్కోణం {bf}, కాబట్టి ఇంటికి దారి దానికి వ్యతిరేకం: {bh}.","sw.k2Try":"ప్రయత్నించండి: రెండో దిక్కోణాన్ని మార్చి, ఆకుపచ్చ రేఖ AC (మొదలు నుంచి చివరి వరకు) తిరగడం చూడండి.","sw.k3a":"ఒక దీపస్తంభం {d} దూరం వరకు కనిపిస్తుంది. ఒక పడవ దాని నుంచి {e} దూరంలో ఉంది.","sw.k3b":"<b>బిందుపథం</b> అంటే ఒక నియమాన్ని పాటించే అన్ని బిందువులు. ఒక బిందువు నుంచి సమాన దూరంలో ఉన్న అన్ని బిందువులు ఒక <b>వృత్తం</b> అవుతాయి.","sw.k3in":"కాబట్టి సురక్షిత ప్రాంతం వ్యాసార్థం {d} ఉన్న వృత్తం లోపల (వ్యాసార్థం: కేంద్రం నుంచి అంచు వరకు). {e} km అనేది {dn} km కంటే ఎక్కువ కాదు, కాబట్టి పడవ <b>లోపల</b> ఉంది.","sw.k3out":"కాబట్టి సురక్షిత ప్రాంతం వ్యాసార్థం {d} ఉన్న వృత్తం లోపల (వ్యాసార్థం: కేంద్రం నుంచి అంచు వరకు). {e} km అనేది {dn} km కంటే ఎక్కువ, కాబట్టి పడవ <b>బయట</b> ఉంది.","sw.k3Try":"ప్రయత్నించండి: దూరం e ని మార్చి, ఆకుపచ్చ వృత్తాన్ని దాటేటప్పుడు పడవ ✔, ✖ మధ్య మారడం చూడండి.","sw.k4a":"10 km పొడవైన సముద్రగర్భ కేబుల్ పడమర నుంచి తూర్పుకు వెళ్తుంది. దానికి {d} లోపల పడవలు లంగరు వేయకూడదు. ఒక పడవ కేబుల్ నుంచి {s} దూరంలో ఉంది.","sw.k4b":"<b>బిందుపథం</b> అంటే ఒక నియమాన్ని పాటించే అన్ని బిందువులు. ఒక తిన్నని రేఖాఖండం నుంచి నిర్ణీత దూరంలో ఉన్న బిందువులు గుండ్రటి చివరలున్న <b>రెండు సమాంతర రేఖలు</b> అవుతాయి, పరుగు ట్రాక్‌లాగా.","sw.k4in":"{s} km అనేది {dn} km కంటే ఎక్కువ కాదు, కాబట్టి పడవ <b>లంగరు నిషేధ ప్రాంతం లోపల ఉంది: అది కదలాలి</b>.","sw.k4out":"{s} km అనేది {dn} km కంటే ఎక్కువ, కాబట్టి పడవ <b>ప్రాంతం బయట ఉంది: లంగరు వేయడం సురక్షితం</b>.","sw.k4Try":"ప్రయత్నించండి: పడవను కదపడానికి దిక్కోణం లేదా దూరం e ని మార్చి, ప్రాంతం అంచు వద్ద దాని ✔ లేదా ✖ మారడం చూడండి.","sw.k5a":"A, B అనే రెండు గ్రామాల మధ్య దూరం {e}. ఒక సెల్ టవర్ రెండింటి నుంచీ సమాన దూరంలో ఉండాలి.","sw.k5b":"<b>బిందుపథం</b> అంటే ఒక నియమాన్ని పాటించే అన్ని బిందువులు. A, B ల నుంచి సమాన దూరంలో ఉన్న బిందువులు AB ని లంబ కోణంలో సగానికి కోసే రేఖపై ఉంటాయి (<b>లంబ సమద్విఖండన రేఖ</b>).","sw.k5ok":"టవర్ ప్రతి గ్రామం నుంచి {d} దూరంలో ఉండాలి. ఆ రేఖపై రెండు బిందువులు సరిపోతాయి, A నుంచి వాటి దిక్కోణాలు {q1}, {q2}.","sw.k5no":"<b>అసాధ్యం</b>: రెండింటి నుంచీ {d} దూరంలో ఏ బిందువూ లేదు, ఎందుకంటే అది AB లో సగం ({h}) కంటే తక్కువ.","sw.k5Try":"ప్రయత్నించండి: దూరం d ని AB లో సగం కంటే తగ్గించి, టవర్‌కు సాధ్యమైన రెండు చోట్లూ మాయమవడం చూడండి.","sw.k6a":"ఒక పడవ ఓడరేవులోని రెండు గోడల మధ్య ప్రయాణిస్తుంది, ఆ గోడలు కలిసే కోణం {al}°. అది రెండు గోడల నుంచీ సమాన దూరంలో ఉండాలి.","sw.k6b":"<b>బిందుపథం</b> అంటే ఒక నియమాన్ని పాటించే అన్ని బిందువులు. రెండు రేఖల నుంచి సమాన దూరంలో ఉన్న బిందువులు వాటి మధ్య కోణాన్ని సగానికి కోసే రేఖపై ఉంటాయి (<b>కోణ సమద్విఖండన రేఖ</b>).","sw.k6c":"{al}° లో సగం {h}°. ప్రతి గోడ నుంచి {d} దూరంలో ఉన్న బిందువు మూల నుంచి {op} దూరంలో ఉంటుంది.","sw.k6Try":"ప్రయత్నించండి: గోడలను ఇంకా తెరవడానికి దిక్కోణం స్లైడర్‌ను మార్చి, పడవ రేఖ మధ్యలోనే ఉండడం చూడండి.",
  "name":"దిక్కోణాలు, నావిగేషన్, బిందుపథాలు",
  "fsub":"దిక్కోణం ఉత్తరం నుంచి సవ్యదిశలో మూడు అంకెలలో కొలుస్తారు; తిరుగు దిక్కోణం θ ± 180°; బిందుపథం ఒక నియమాన్ని పాటించే బిందువుల సమితి",
  "idea":"దిక్కోణం ఒక దిశను ఉత్తరం నుంచి సవ్యదిశలో కొలిచిన కోణంగా, ఎప్పుడూ మూడు అంకెలలో ఇస్తుంది: 065°, 180°, 300°. అదే దారిలో వెనక్కి వెళ్లడానికి 180° కలపండి లేదా తీసివేయండి (తిరుగు దిక్కోణం). నావికులు స్కేలు చిత్రాలతో లేదా త్రికోణమితితో దశలను కలుపుతారు. బిందుపథం అంటే ఒక నియమాన్ని పాటించే అన్ని బిందువులు: ఒక బిందువు నుంచి స్థిర దూరం వృత్తం, రేఖాఖండం నుంచి స్థిర దూరం గుండ్రని చివరలతో రెండు సమాంతర రేఖలు, రెండు బిందువుల నుంచి సమాన దూరం లంబ సమద్విఖండన రేఖ, రెండు రేఖల నుంచి సమాన దూరం కోణ సమద్విఖండన రేఖ.",
  "p.th":"దిక్కోణం θ","p.d":"దూరం d","p.ph":"రెండో దిక్కోణం θ₂","p.e":"దూరం e","p.m":"పని",
  "m0":"మూడు అంకెల దిక్కోణం","m1":"తిరుగు దిక్కోణం","m2":"రెండు దశల మార్గం","m3":"బిందుపథం: బిందువు నుంచి దూరం","m4":"బిందుపథం: రేఖ నుంచి దూరం","m5":"బిందుపథం: రెండు బిందువులకు సమదూరం","m6":"బిందుపథం: రెండు రేఖలకు సమదూరం",
  "ex.ship":"🚢 ఓడరేవు నుంచి బయలుదేరే ఓడ","ex.rescue":"🛟 తిరిగి వచ్చే రక్షణ పడవ","ex.hike":"🥾 దిశానిర్దేశ మార్గం","ex.light":"🗼 దీపస్తంభం పరిధి","ex.cable":"🔌 సముద్రగర్భ కేబుల్‌కు దూరంగా","ex.mast":"📡 రెండు గ్రామాల మధ్య సెల్ టవర్","ex.harbour":"⚓ ఓడరేవు రెండు గోడల మధ్య పడవ",
  "v.b":"A నుంచి B దిక్కోణం","v.dist":"దూరం AB","v.east":"తూర్పు వైపు దూరం","v.north":"ఉత్తరం వైపు దూరం","v.back":"తిరుగు దిక్కోణం (B నుంచి A)","v.map":"1 : {s} పటంపై పొడవు",
  "v.out1":"వెళ్లే దిక్కోణం","v.leg":"దశ {n}","v.angB":"B వద్ద కోణం","v.bf":"A నుంచి C దిక్కోణం","v.bh":"ఇంటి దిక్కోణం (C నుంచి A)",
  "v.rad":"దూరం d","v.boat":"పడవ: దిక్కోణం, దూరం","v.inr":"పడవ ప్రాంతం లోపలా?","v.cable":"కేబుల్ పొడవు","v.sd":"పడవ నుంచి కేబుల్‌కు",
  "v.bab":"A నుంచి B దిక్కోణం","v.bis":"సమద్విఖండన రేఖ దిశ","v.both":"A, B రెండింటి నుంచి {d} km బిందువులు",
  "v.ang":"గోడల మధ్య కోణం","v.half":"సమద్విఖండన కోణం","v.wall":"ప్రతి గోడ నుంచి దూరం","v.op":"మూల నుంచి దూరం",
  "c.in":"లోపల","c.out":"బయట","c.none":"అలాంటి బిందువు లేదు","c.back":"తిరుగు దిక్కోణం","c.bf":"C దిక్కోణం",
  "t1.0":"B, A నుంచి {b} దిక్కోణంలో {d} km దూరంలో ఉంది: ఉత్తరం వైపు తిరిగి, తర్వాత {t}° సవ్యదిశలో తిరగండి.",
  "t2.0":"దిక్కోణాలు ఉత్తరం నుంచి సవ్యదిశలో కొలుస్తారు, ఎప్పుడూ మూడు అంకెలు (065°, 65° కాదు). తూర్పు 090°, దక్షిణం 180°, పడమర 270°.",
  "t3.0":"అడగండి: B నుంచి A దిక్కోణం ఎంత? చూడడానికి B వద్ద ఉత్తర రేఖ గీయండి.",
  "t1.1":"వెళ్లడం {b} లో; తిరిగి రావడం {k} లో, ఎందుకంటే తిరుగు దిక్కోణం {b} {pm} 180°.",
  "t2.1":"A, B వద్ద ఉత్తర రేఖలు సమాంతరం. రెండు దిక్కోణాల మధ్య సరిగ్గా 180° తేడా: 180° కంటే తక్కువ అయితే 180° కలపండి, ఎక్కువ అయితే తీసివేయండి.",
  "t3.1":"అడగండి: తిరుగు దిక్కోణం ఎప్పుడూ 359° మించదు ఎందుకు?",
  "t1.2":"దశ 1: {b1} లో {d} km, దశ 2: {b2} లో {e} km. ముగింపు C ప్రారంభం నుంచి {R} km దూరంలో {bf} దిక్కోణంలో ఉంది; ఇంటి దారి {bh}.",
  "t2.2":"B వద్ద తిరగడం వల్ల {B}° కోణం వస్తుంది. కొసైన్ సూత్రం AC² = AB² + BC² − 2·AB·BC·cos B తో {R} km వస్తుంది. స్కేలు చిత్రం (స్కేలు, కోణమానిని) కూడా ఇదే ఇవ్వాలి.",
  "t3.2":"అడగండి: 1 cm = 1 km తో స్కేలు చిత్రం గీయండి. AC, దిక్కోణం కొలవండి: చిత్రం ఎంత దగ్గరగా ఉంది?",
  "t1.3":"దీపస్తంభం నుంచి {d} km దూరంలోని ప్రతి బిందువు {d} km వ్యాసార్ధం గల వృత్తంపై ఉంది. పడవ {e} km దూరంలో ఉంది, కాబట్టి అది {in} ఉంది.",
  "t2.3":"ఒక బిందువు నుంచి స్థిర దూరంలోని బిందువుల బిందుపథం వృత్తం; '{d} km లోపు' అంటే వృత్తం లోపలి ప్రాంతం.",
  "t3.3":"అడగండి: తీరం మొత్తం కవర్ కావడానికి రెండో దీపస్తంభం ఎక్కడ పెట్టాలి?",
  "t1.4":"కేబుల్ నుంచి {d} km దూరంలోని బిందువులు రెండు అర్ధవృత్తాలతో కలిసిన రెండు సమాంతర రేఖలు. పడవ కేబుల్ నుంచి {s} km దూరంలో ఉంది, కాబట్టి అది {in} ఉంది.",
  "t2.4":"రేఖాఖండం నుంచి స్థిర దూరంలోని బిందువుల బిందుపథం చివరల్లో అర్ధవృత్తాలతో రెండు సమాంతర రేఖలు.",
  "t3.4":"అడగండి: ప్రాంతం చివరలు చతురస్రంగా కాకుండా గుండ్రంగా ఎందుకు ఉన్నాయి?",
  "t1.5":"A, B లకు సమాన దూరంలోని బిందువులు AB ({e} km) లంబ సమద్విఖండన రేఖపై ఉంటాయి. రెండింటి నుంచి {d} km దూరంలోని రెండు బిందువులు A నుంచి {p1}, {p2} దిక్కోణాల్లో ఉన్నాయి.",
  "t1.5x":"A, B రెండింటి నుంచి {d} km దూరంలో ఏ బిందువూ లేదు: {d} km అనేది AB లో సగం ({h} km) కంటే తక్కువ.",
  "t2.5":"రెండు బిందువులకు సమదూరంలోని బిందువుల బిందుపథం వాటిని కలిపే రేఖాఖండం లంబ సమద్విఖండన రేఖ. వృత్తలేఖినితో గీయండి: A, B నుంచి రెండు సమాన చాపాలు.",
  "t3.5":"అడగండి: టవర్ రెండు గ్రామాల నుంచి గరిష్ఠంగా {d} km లో ఉండాలి. పటంలో ఏ ప్రాంతాన్ని షేడ్ చేయాలి?",
  "t1.6":"గోడలు {a}° వద్ద కలుస్తాయి. రెండు గోడలకు సమాన దూరంలోని బిందువులు కోణ సమద్విఖండన రేఖపై, ప్రతి గోడ నుంచి {h}° వద్ద ఉంటాయి. రెండు గోడల నుంచి {d} km బిందువు మూల నుంచి {s} km దూరంలో ఉంది.",
  "t2.6":"రెండు రేఖలకు సమదూరంలోని బిందువుల బిందుపథం వాటి మధ్య కోణ సమద్విఖండన రేఖ. మూల నుంచి వృత్తలేఖినితో గీయండి.",
  "t3.6":"అడగండి: గోడల మధ్య కోణం తగ్గితే పడవ మూలకు దగ్గరగా ఉండాలా, దూరంగానా?",
  "t4.ship":"ఓడలు, విమానాల నావికులు ప్రతి మార్గాన్ని మూడు అంకెల దిక్కోణంగా చెబుతారు; వైమానిక రద్దీ నియంత్రణ కూడా ఇదే పద్ధతి వాడుతుంది.",
  "t4.rescue":"రక్షణ బృందాలు రేడియోలో దిక్కోణం చెబుతాయి; తిరుగు దిక్కోణం సిబ్బందికి ఇంటి దారి చూపుతుంది.",
  "t4.hike":"దిశానిర్దేశ పోటీలో ప్రతి దశను దిక్సూచి దిక్కోణంలో నడుస్తారు, పటం స్కేలుతో దూరం కొలుస్తారు.",
  "t4.light":"దీపస్తంభం ఒక నిర్దిష్ట దూరం వరకు కనిపిస్తుంది; సముద్ర పటంపై ఆ పరిధిని వృత్తంగా గీస్తారు.",
  "t4.cable":"సముద్ర పటాలు సముద్రగర్భ కేబుళ్లు, పైపులైన్లకు రెండు వైపులా స్థిర వెడల్పు గల లంగరు నిషేధ ప్రాంతం చూపుతాయి.",
  "t4.mast":"ప్రణాళికాకర్తలు టవర్లు, స్టేషన్లు, బావులను అవి సేవ చేసే ప్రదేశాలకు సమాన దూరంలో పెడతారు.",
  "t4.harbour":"ఇరుకైన ఓడరేవులోకి వచ్చే చోదకుడు పడవను మధ్యలో, రెండు గోడలకు సమాన దూరంలో ఉంచుతాడు.",
  "t5":"దిక్కోణాలు, బిందుపథాలు స్కేలు, కోణమానిని, వృత్తలేఖినితో గీస్తారు; సమద్విఖండన నిర్మాణాలు 'నిర్మాణాలు' అంశంలో ఉన్నాయి.",
  "q1.0":"బోర్డుపై: B, A నుంచి {b} దిక్కోణంలో {d} km దూరంలో ఉంది. B, A కి ఎంత తూర్పు, ఎంత ఉత్తరంలో ఉంది, B నుంచి A దిక్కోణం ఎంత?",
  "q1.1":"బోర్డుపై: పడవ {b} దిక్కోణంలో బయలుదేరుతుంది. నేరుగా తిరిగి రావడానికి ఏ దిక్కోణంలో వెళ్లాలి?",
  "q1.2":"బోర్డుపై: ఒక నడిచే వ్యక్తి {b1} దిక్కోణంలో {d} km, తర్వాత {b2} దిక్కోణంలో {e} km వెళ్తుంది. ప్రారంభం నుంచి ఎంత దూరం, ఏ దిక్కోణంలో ఉంది?",
  "q1.3":"బోర్డుపై: దీపస్తంభం {d} km వరకు కనిపిస్తుంది. పడవ దాని నుంచి {e} km దూరంలో ఉంది. పడవకు వెలుగు కనిపిస్తుందా?",
  "q1.4":"బోర్డుపై: పడవలు నేరైన కేబుల్ నుంచి {d} km కంటే ఎక్కువ దూరంలో ఉండాలి. బోర్డుపై పడవ లంగరు నిషేధ ప్రాంతం లోపల ఉందా?",
  "q1.5":"బోర్డుపై: రెండు గ్రామాలు {e} km దూరం. టవర్ రెండింటి నుంచి {d} km దూరంలో ఉండాలి. అది గ్రామాల మధ్య బిందువు నుంచి ఎంత దూరం?",
  "q1.6":"బోర్డుపై: రెండు గోడలు {a}° వద్ద కలుస్తాయి. పడవ రెండు గోడల నుంచి {d} km దూరంలో ఉండాలి. అది మూల నుంచి ఎంత దూరం?",
  "q2":"P నుంచి Q దిక్కోణం {b}. Q నుంచి P దిక్కోణం కనుగొనండి.",
  "q3":"ఒక పడవ సరిగ్గా ఉత్తరంగా {n} km, తర్వాత సరిగ్గా తూర్పుగా {e} km వెళ్తుంది. ప్రారంభం నుంచి ఎంత దూరం, ఏ దిక్కోణంలో ఉంది?",
  "q4":"ఒక మేక {r} m పొడవైన తాడుతో గుంజకు కట్టబడింది. అది ఎంత వైశాల్యం గడ్డిని చేరగలదు?",
  "q5":"రెండు పట్టణాలు {e} km దూరం. టవర్ ప్రతి పట్టణం నుంచి {d} km ఉండాలి. టవర్ పట్టణాల మధ్య బిందువు నుంచి ఎంత దూరం?",
  "s.par":"ఉత్తర రేఖలు సమాంతరం, కాబట్టి తిరుగు దిక్కోణంలో 180° తేడా","s.circ":"బిందుపథం: వ్యాసార్ధం {d} వృత్తం","s.stad":"బిందుపథం: అర్ధవృత్త చివరలతో సమాంతర రేఖలు","s.pb":"టవర్ లంబ సమద్విఖండన రేఖపై ఉంది; పైథాగరస్ వాడండి","s.ab":"బిందువు కోణ సమద్విఖండన రేఖపై ఉంది: సగం కోణం = {h}°",
  "a.0":"{x} km తూర్పు, {y} km ఉత్తరం; తిరుగు దిక్కోణం {k}","a.5":"మధ్య బిందువు నుంచి {h} km (రెండు చోట్లు, ఒక్కో వైపు ఒకటి)"
 },
 ta:{
  "sw.who_ship":"கப்பல்","sw.who_rescue":"உயிர்காக்கும் படகு","sw.who_hike":"நடைப்பயணி","sw.who_light":"படகு","sw.who_cable":"படகு","sw.who_mast":"திட்டமிடுபவர்","sw.who_harbour":"படகு","sw.who_other":"பயணி","sw.N3":"(<b>திசைக்கோணம்</b> என்பது வடக்கிலிருந்து, கடிகார முள் போலக் கடிகாரத் திசையில் சுற்றி அளக்கும் கோணம், எப்போதும் 3 இலக்கங்களில் எழுதப்படும்)","sw.east":"கிழக்கே","sw.west":"மேற்கே","sw.north":"வடக்கே","sw.south":"தெற்கே","sw.k0a":"{Who}: A இலிருந்து B க்குப் பயணம், தொலைவு {d}, திசைக்கோணம் {b} {N3}.","sw.k0b":"அதாவது வடக்கு நோக்கித் திரும்பி, பிறகு கடிகாரத் திசையில் {t}° திரும்பிச் செல்லுங்கள். கிழக்கு 090°, தெற்கு 180°, மேற்கு 270°.","sw.k0c":"வரைபடத்தில் B இன் இடம்: A இலிருந்து {x} {ew}, {y} {ns}.","sw.k0d":"1 : {sc} வரைபடத்தில் (உண்மையான நிலத்தின் ஒவ்வொரு {sc} cm க்கும் காகிதத்தில் 1 cm) கோடு AB இன் நீளம் {cm} cm.","sw.k0Try":"முயன்று பாருங்கள்: திசைக்கோண நகர்த்தியைச் சுழற்றி, பொன்னிறக் கோணம் வடக்குக் கோட்டிலிருந்து கடிகாரத் திசையில் திறப்பதைப் பாருங்கள்.","sw.k1a":"{Who}: A இலிருந்து திசைக்கோணம் {b} இல் பயணம் தொடங்கியது {N3}. வீடு எந்தப் பக்கம்?","sw.k1b":"திரும்பும் வழி சரியாக <b>எதிர்த்</b> திசையில் உள்ளது: சென்ற வழியிலிருந்து அரைச் சுற்று, 180°.","sw.k1add":"{t} என்பது 180 ஐ விடக் குறைவு, எனவே கூட்டுங்கள்: {t} + 180 = {s}. <b>திரும்பும் திசைக்கோணம்</b> <b>{bb}</b>.","sw.k1sub":"{t} என்பது 180 அல்லது அதிகம், எனவே கழியுங்கள் (கூட்டினால் 360 ஐத் தாண்டும்): {t} − 180 = {s}. <b>திரும்பும் திசைக்கோணம்</b> <b>{bb}</b>.","sw.k1Try":"முயன்று பாருங்கள்: திசைக்கோண நகர்த்தியை 180° ஐத் தாண்டிச் சுழற்றி, இளஞ்சிவப்புத் திரும்பும் திசைக்கோணம் கூட்டலிலிருந்து கழித்தலுக்கு மாறுவதைப் பாருங்கள்.","sw.k2a":"{Who}: இரண்டு கட்டப் பயணம்: திசைக்கோணம் {b1} இல் {d}, பிறகு திசைக்கோணம் {b2} இல் {e} {N3}.","sw.k2b":"நீங்கள் எங்கே சேர்கிறீர்கள் என்று அறிய, ஒவ்வொரு கட்டத்தையும் அளவுகோல், பாகைமானி கொண்டு அளவுப்படி ஒன்றன்பின் ஒன்றாக வரைந்து, தொடக்கத்திலிருந்து முடிவு வரை அளவுங்கள்.","sw.k2c":"B இல் திரும்புதல் உண்டாக்கும் கோணம் {a}°. அளந்தால் (அல்லது சரியாகக் கணக்கிட்டால்) முடிவுப் புள்ளி C, தொடக்கம் A இலிருந்து <b>{R}</b> தொலைவில் உள்ளது.","sw.k2d":"A இலிருந்து C இன் திசைக்கோணம் {bf}, எனவே வீட்டுக்கு வழி அதற்கு எதிர்: {bh}.","sw.k2Try":"முயன்று பாருங்கள்: இரண்டாவது திசைக்கோணத்தை மாற்றி, பச்சைக் கோடு AC (தொடக்கம் முதல் முடிவு வரை) சுழல்வதைப் பாருங்கள்.","sw.k3a":"ஒரு கலங்கரை விளக்கம் {d} தொலைவு வரை தெரியும். ஒரு படகு அதிலிருந்து {e} தொலைவில் உள்ளது.","sw.k3b":"<b>நியமப்பாதை</b> என்பது ஒரு விதியைப் பின்பற்றும் எல்லாப் புள்ளிகளும். ஒரு புள்ளியிலிருந்து சம தொலைவில் உள்ள எல்லாப் புள்ளிகளும் ஒரு <b>வட்டம்</b> ஆகின்றன.","sw.k3in":"எனவே பாதுகாப்பான பகுதி ஆரம் {d} உள்ள வட்டத்தின் உள்ளே (ஆரம்: மையத்திலிருந்து விளிம்பு வரை). {e} km என்பது {dn} km ஐ விட அதிகம் அல்ல, எனவே படகு <b>உள்ளே</b> உள்ளது.","sw.k3out":"எனவே பாதுகாப்பான பகுதி ஆரம் {d} உள்ள வட்டத்தின் உள்ளே (ஆரம்: மையத்திலிருந்து விளிம்பு வரை). {e} km என்பது {dn} km ஐ விட அதிகம், எனவே படகு <b>வெளியே</b> உள்ளது.","sw.k3Try":"முயன்று பாருங்கள்: தொலைவு e ஐ மாற்றி, பச்சை வட்டத்தைக் கடக்கும்போது படகு ✔, ✖ இடையே மாறுவதைப் பாருங்கள்.","sw.k4a":"10 km நீளக் கடலடிக் கம்பி வடம் மேற்கிலிருந்து கிழக்கே செல்கிறது. அதிலிருந்து {d} க்குள் படகுகள் நங்கூரம் இடக்கூடாது. ஒரு படகு வடத்திலிருந்து {s} தொலைவில் உள்ளது.","sw.k4b":"<b>நியமப்பாதை</b> என்பது ஒரு விதியைப் பின்பற்றும் எல்லாப் புள்ளிகளும். ஒரு நேர்கோட்டுத் துண்டிலிருந்து நிலையான தொலைவில் உள்ள புள்ளிகள் வட்ட முனைகள் கொண்ட <b>இரண்டு இணைகோடுகள்</b> ஆகின்றன, ஓட்டப் பாதை போல.","sw.k4in":"{s} km என்பது {dn} km ஐ விட அதிகம் அல்ல, எனவே படகு <b>நங்கூரத் தடைப் பகுதிக்குள் உள்ளது: அது நகர வேண்டும்</b>.","sw.k4out":"{s} km என்பது {dn} km ஐ விட அதிகம், எனவே படகு <b>பகுதிக்கு வெளியே உள்ளது: நங்கூரம் இடுவது பாதுகாப்பானது</b>.","sw.k4Try":"முயன்று பாருங்கள்: படகை நகர்த்தத் திசைக்கோணம் அல்லது தொலைவு e ஐ மாற்றி, பகுதியின் விளிம்பில் அதன் ✔ அல்லது ✖ மாறுவதைப் பாருங்கள்.","sw.k5a":"A, B என்ற இரண்டு கிராமங்களுக்கு இடையிலான தொலைவு {e}. ஒரு கைபேசிக் கோபுரம் இரண்டிலிருந்தும் சம தொலைவில் இருக்க வேண்டும்.","sw.k5b":"<b>நியமப்பாதை</b> என்பது ஒரு விதியைப் பின்பற்றும் எல்லாப் புள்ளிகளும். A, B இரண்டிலிருந்தும் சம தொலைவில் உள்ள புள்ளிகள் AB ஐச் செங்கோணத்தில் பாதியாக வெட்டும் கோட்டின் மேல் உள்ளன (<b>செங்குத்து இருசமவெட்டி</b>).","sw.k5ok":"கோபுரம் ஒவ்வொரு கிராமத்திலிருந்தும் {d} தொலைவில் இருக்க வேண்டும். அந்தக் கோட்டில் இரண்டு புள்ளிகள் பொருந்தும், A இலிருந்து அவற்றின் திசைக்கோணங்கள் {q1}, {q2}.","sw.k5no":"<b>சாத்தியமில்லை</b>: இரண்டிலிருந்தும் {d} தொலைவில் எந்தப் புள்ளியும் இல்லை, ஏனெனில் அது AB இன் பாதியை ({h}) விடக் குறைவு.","sw.k5Try":"முயன்று பாருங்கள்: தொலைவு d ஐ AB இன் பாதியை விடக் குறைத்து, கோபுரத்துக்கான இரண்டு இடங்களும் மறைவதைப் பாருங்கள்.","sw.k6a":"ஒரு படகு துறைமுகத்தின் இரண்டு சுவர்களுக்கு இடையே செல்கிறது, அவை சந்திக்கும் கோணம் {al}°. அது இரண்டு சுவர்களிலிருந்தும் சம தொலைவில் இருக்க வேண்டும்.","sw.k6b":"<b>நியமப்பாதை</b> என்பது ஒரு விதியைப் பின்பற்றும் எல்லாப் புள்ளிகளும். இரண்டு கோடுகளிலிருந்து சம தொலைவில் உள்ள புள்ளிகள் அவற்றுக்கு இடையிலான கோணத்தைப் பாதியாக வெட்டும் கோட்டின் மேல் உள்ளன (<b>கோண இருசமவெட்டி</b>).","sw.k6c":"{al}° இன் பாதி {h}°. ஒவ்வொரு சுவரிலிருந்தும் {d} தொலைவில் உள்ள புள்ளி மூலையிலிருந்து {op} தொலைவில் உள்ளது.","sw.k6Try":"முயன்று பாருங்கள்: சுவர்களை இன்னும் அகலமாகத் திறக்கத் திசைக்கோண நகர்த்தியை மாற்றி, படகின் கோடு நடுவிலேயே இருப்பதைப் பாருங்கள்.",
  "name":"திசைக்கோணங்கள், கடல்வழிச் செலுத்தல், நியமப்பாதைகள்",
  "fsub":"திசைக்கோணம் வடக்கிலிருந்து கடிகாரத் திசையில் மூன்று இலக்கங்களில் அளக்கப்படும்; திரும்பும் திசைக்கோணம் θ ± 180°; நியமப்பாதை என்பது ஒரு விதியைப் பின்பற்றும் புள்ளிகளின் கணம்",
  "idea":"திசைக்கோணம் ஒரு திசையை வடக்கிலிருந்து கடிகாரத் திசையில் அளந்த கோணமாக, எப்போதும் மூன்று இலக்கங்களில் தருகிறது: 065°, 180°, 300°. வந்த வழியே திரும்ப 180° கூட்டு அல்லது கழி (திரும்பும் திசைக்கோணம்). கடலோடிகள் அளவுப் படம் அல்லது முக்கோணவியல் மூலம் பகுதிகளை இணைக்கிறார்கள். நியமப்பாதை என்பது ஒரு விதியைப் பின்பற்றும் எல்லாப் புள்ளிகளும்: ஒரு புள்ளியிலிருந்து நிலையான தூரம் வட்டம், கோட்டுத்துண்டிலிருந்து நிலையான தூரம் வளைந்த முனைகளுடன் இரு இணைகோடுகள், இரு புள்ளிகளிலிருந்து சம தூரம் மையக்குத்துக்கோடு, இரு கோடுகளிலிருந்து சம தூரம் கோண இருசமவெட்டி.",
  "p.th":"திசைக்கோணம் θ","p.d":"தூரம் d","p.ph":"இரண்டாம் திசைக்கோணம் θ₂","p.e":"தூரம் e","p.m":"பணி",
  "m0":"மூன்று இலக்கத் திசைக்கோணம்","m1":"திரும்பும் திசைக்கோணம்","m2":"இரு பகுதிப் பயணம்","m3":"நியமப்பாதை: புள்ளியிலிருந்து தூரம்","m4":"நியமப்பாதை: கோட்டிலிருந்து தூரம்","m5":"நியமப்பாதை: இரு புள்ளிகளிலிருந்து சம தூரம்","m6":"நியமப்பாதை: இரு கோடுகளிலிருந்து சம தூரம்",
  "ex.ship":"🚢 துறைமுகத்திலிருந்து புறப்படும் கப்பல்","ex.rescue":"🛟 திரும்பும் உயிர்காக்கும் படகு","ex.hike":"🥾 திசையறி ஓட்டப் பாதை","ex.light":"🗼 கலங்கரை விளக்கத்தின் எல்லை","ex.cable":"🔌 கடலடிக் கம்பி வடத்திலிருந்து விலகி","ex.mast":"📡 இரு கிராமங்களுக்கு இடையே கைபேசிக் கோபுரம்","ex.harbour":"⚓ துறைமுகத்தின் இரு சுவர்களுக்கு இடையே படகு",
  "v.b":"A இலிருந்து B இன் திசைக்கோணம்","v.dist":"தூரம் AB","v.east":"கிழக்கே தூரம்","v.north":"வடக்கே தூரம்","v.back":"திரும்பும் திசைக்கோணம் (B இலிருந்து A)","v.map":"1 : {s} வரைபடத்தில் நீளம்",
  "v.out1":"செல்லும் திசைக்கோணம்","v.leg":"பகுதி {n}","v.angB":"B இல் கோணம்","v.bf":"A இலிருந்து C இன் திசைக்கோணம்","v.bh":"வீட்டுக்கு திசைக்கோணம் (C இலிருந்து A)",
  "v.rad":"தூரம் d","v.boat":"படகு: திசைக்கோணம், தூரம்","v.inr":"படகு பகுதிக்குள்ளா?","v.cable":"கம்பி வட நீளம்","v.sd":"படகிலிருந்து கம்பி வடம்",
  "v.bab":"A இலிருந்து B இன் திசைக்கோணம்","v.bis":"இருசமவெட்டியின் திசை","v.both":"A, B இரண்டிலிருந்தும் {d} km புள்ளிகள்",
  "v.ang":"சுவர்களுக்கு இடையே கோணம்","v.half":"இருசமவெட்டிக் கோணம்","v.wall":"ஒவ்வொரு சுவரிலிருந்தும் தூரம்","v.op":"மூலையிலிருந்து தூரம்",
  "c.in":"உள்ளே","c.out":"வெளியே","c.none":"அப்படி ஒரு புள்ளி இல்லை","c.back":"திரும்பும் திசைக்கோணம்","c.bf":"C இன் திசைக்கோணம்",
  "t1.0":"B, A இலிருந்து {b} திசைக்கோணத்தில் {d} km தொலைவில் உள்ளது: வடக்கு நோக்கி நின்று, பின் {t}° கடிகாரத் திசையில் திரும்புக.",
  "t2.0":"திசைக்கோணங்கள் வடக்கிலிருந்து கடிகாரத் திசையில் அளக்கப்படும், எப்போதும் மூன்று இலக்கங்கள் (065°, 65° அல்ல). கிழக்கு 090°, தெற்கு 180°, மேற்கு 270°.",
  "t3.0":"கேளுங்கள்: B இலிருந்து A இன் திசைக்கோணம் என்ன? காண B இல் வடக்குக் கோடு வரையுங்கள்.",
  "t1.1":"போவது {b} இல்; திரும்புவது {k} இல், ஏனெனில் திரும்பும் திசைக்கோணம் {b} {pm} 180°.",
  "t2.1":"A, B இல் உள்ள வடக்குக் கோடுகள் இணையானவை. இரு திசைக்கோணங்களுக்கும் சரியாக 180° வேறுபாடு: 180° க்குக் குறைவெனில் 180° கூட்டு, அதிகமெனில் கழி.",
  "t3.1":"கேளுங்கள்: திரும்பும் திசைக்கோணம் ஏன் ஒருபோதும் 359° ஐத் தாண்டாது?",
  "t1.2":"பகுதி 1: {b1} இல் {d} km, பகுதி 2: {b2} இல் {e} km. முடிவு C தொடக்கத்திலிருந்து {R} km தொலைவில் {bf} திசைக்கோணத்தில்; வீட்டுக்கு வழி {bh}.",
  "t2.2":"B இல் திரும்புவதால் {B}° கோணம் உருவாகிறது. கொசைன் விதி AC² = AB² + BC² − 2·AB·BC·cos B மூலம் {R} km கிடைக்கிறது. அளவுப் படமும் (அளவுகோல், கோணமானி) இதையே தர வேண்டும்.",
  "t3.2":"கேளுங்கள்: 1 cm = 1 km என அளவுப் படம் வரையுங்கள். AC யையும் திசைக்கோணத்தையும் அளவுங்கள்: படம் எவ்வளவு நெருக்கம்?",
  "t1.3":"கலங்கரை விளக்கத்திலிருந்து {d} km தொலைவில் உள்ள ஒவ்வொரு புள்ளியும் {d} km ஆரமுள்ள வட்டத்தின் மேல். படகு {e} km தொலைவில் உள்ளது, எனவே அது {in} உள்ளது.",
  "t2.3":"ஒரு புள்ளியிலிருந்து நிலையான தூரத்தில் உள்ள புள்ளிகளின் நியமப்பாதை வட்டம்; '{d} km க்குள்' என்பது வட்டத்தின் உள்பகுதி.",
  "t3.3":"கேளுங்கள்: முழுக் கடற்கரையும் அடங்க இரண்டாம் கலங்கரை விளக்கத்தை எங்கே வைக்கலாம்?",
  "t1.4":"கம்பி வடத்திலிருந்து {d} km தொலைவிலுள்ள புள்ளிகள் இரு அரைவட்டங்களால் இணைந்த இரு இணைகோடுகள். படகு கம்பி வடத்திலிருந்து {s} km தொலைவில், எனவே அது {in} உள்ளது.",
  "t2.4":"கோட்டுத்துண்டிலிருந்து நிலையான தூரத்தில் உள்ள புள்ளிகளின் நியமப்பாதை முனைகளில் அரைவட்டங்களுடன் இரு இணைகோடுகள்.",
  "t3.4":"கேளுங்கள்: பகுதியின் முனைகள் ஏன் சதுரமாக இல்லாமல் வட்டமாக உள்ளன?",
  "t1.5":"A, B இலிருந்து சம தூரத்தில் உள்ள புள்ளிகள் AB ({e} km) யின் மையக்குத்துக்கோட்டில் உள்ளன. இரண்டிலிருந்தும் {d} km தொலைவிலுள்ள இரு புள்ளிகள் A இலிருந்து {p1}, {p2} திசைக்கோணங்களில் உள்ளன.",
  "t1.5x":"A, B இரண்டிலிருந்தும் {d} km தொலைவில் எந்தப் புள்ளியும் இல்லை: {d} km என்பது AB யின் பாதியை ({h} km) விடக் குறைவு.",
  "t2.5":"இரு புள்ளிகளிலிருந்து சம தூரத்தில் உள்ள புள்ளிகளின் நியமப்பாதை அவற்றை இணைக்கும் கோட்டின் மையக்குத்துக்கோடு. கவராயத்தால் வரைக: A, B இலிருந்து இரு சம வில்கள்.",
  "t3.5":"கேளுங்கள்: கோபுரம் இரு கிராமங்களிலிருந்தும் அதிகபட்சம் {d} km இல் இருக்க வேண்டும். வரைபடத்தில் எந்தப் பகுதியை நிழலிடுவீர்கள்?",
  "t1.6":"சுவர்கள் {a}° இல் சந்திக்கின்றன. இரு சுவர்களிலிருந்தும் சம தூரப் புள்ளிகள் கோண இருசமவெட்டியில், ஒவ்வொரு சுவரிலிருந்தும் {h}° இல் உள்ளன. இரு சுவர்களிலிருந்தும் {d} km புள்ளி மூலையிலிருந்து {s} km தொலைவில் உள்ளது.",
  "t2.6":"இரு கோடுகளிலிருந்து சம தூரப் புள்ளிகளின் நியமப்பாதை அவற்றுக்கிடையேயான கோணத்தின் இருசமவெட்டி. மூலையிலிருந்து கவராயத்தால் வரைக.",
  "t3.6":"கேளுங்கள்: சுவர்களுக்கு இடையேயான கோணம் குறைந்தால் படகு மூலைக்கு அருகே செல்ல வேண்டுமா, தொலைவிலா?",
  "t4.ship":"கப்பல், விமானச் செலுத்துநர்கள் ஒவ்வொரு பாதையையும் மூன்று இலக்கத் திசைக்கோணமாகக் கூறுகின்றனர்; வான்போக்குவரத்துக் கட்டுப்பாடும் இதே முறையைப் பயன்படுத்துகிறது.",
  "t4.rescue":"மீட்புக் குழுக்கள் வானொலியில் திசைக்கோணம் கூறுகின்றன; திரும்பும் திசைக்கோணம் குழுவுக்கு வீட்டுக்கான வழியைக் காட்டுகிறது.",
  "t4.hike":"திசையறி ஓட்டத்தில் ஒவ்வொரு பகுதியையும் திசைகாட்டித் திசைக்கோணத்தில் நடந்து, வரைபட அளவுத்திட்டத்தால் தூரம் அளக்கிறீர்கள்.",
  "t4.light":"கலங்கரை விளக்கம் குறிப்பிட்ட தூரம் வரை தெரியும்; கடல் வரைபடத்தில் அந்த எல்லை வட்டமாக வரையப்படுகிறது.",
  "t4.cable":"கடல் வரைபடங்கள் கடலடிக் கம்பி வடங்களுக்கும் குழாய்களுக்கும் இருபுறமும் நிலையான அகலமுள்ள நங்கூரத் தடைப் பகுதியைக் குறிக்கின்றன.",
  "t4.mast":"திட்டமிடுபவர்கள் கோபுரங்கள், நிலையங்கள், கிணறுகளை அவை சேவை செய்யும் இடங்களிலிருந்து சம தூரத்தில் அமைக்கின்றனர்.",
  "t4.harbour":"குறுகிய துறைமுகத்துக்குள் நுழையும் வழிகாட்டி படகை நடுவில், இரு சுவர்களிலிருந்தும் சம தூரத்தில் வைக்கிறார்.",
  "t5":"திசைக்கோணங்களும் நியமப்பாதைகளும் அளவுகோல், கோணமானி, கவராயத்தால் வரையப்படுகின்றன; இருசமவெட்டி வரைதல்கள் 'வடிவியல் வரைதல்கள்' தலைப்பில் உள்ளன.",
  "q1.0":"பலகையில்: B, A இலிருந்து {b} திசைக்கோணத்தில் {d} km தொலைவில் உள்ளது. B, A க்கு எவ்வளவு கிழக்கிலும் வடக்கிலும் உள்ளது, B இலிருந்து A இன் திசைக்கோணம் என்ன?",
  "q1.1":"பலகையில்: படகு {b} திசைக்கோணத்தில் புறப்படுகிறது. நேராகத் திரும்ப எந்தத் திசைக்கோணத்தில் செல்ல வேண்டும்?",
  "q1.2":"பலகையில்: ஒரு நடைப்பயணி {b1} திசைக்கோணத்தில் {d} km, பின் {b2} திசைக்கோணத்தில் {e} km செல்கிறார். தொடக்கத்திலிருந்து எவ்வளவு தொலைவில், எந்தத் திசைக்கோணத்தில் உள்ளார்?",
  "q1.3":"பலகையில்: கலங்கரை விளக்கம் {d} km வரை தெரியும். படகு அதிலிருந்து {e} km தொலைவில் உள்ளது. படகுக்கு ஒளி தெரியுமா?",
  "q1.4":"பலகையில்: படகுகள் நேரான கம்பி வடத்திலிருந்து {d} km க்கு மேல் விலகி இருக்க வேண்டும். பலகையில் உள்ள படகு நங்கூரத் தடைப் பகுதிக்குள் உள்ளதா?",
  "q1.5":"பலகையில்: இரு கிராமங்கள் {e} km இடைவெளியில். கோபுரம் இரண்டிலிருந்தும் {d} km இல் இருக்க வேண்டும். அது கிராமங்களின் நடுப்புள்ளியிலிருந்து எவ்வளவு தொலைவு?",
  "q1.6":"பலகையில்: இரு சுவர்கள் {a}° இல் சந்திக்கின்றன. படகு இரு சுவர்களிலிருந்தும் {d} km இல் இருக்க வேண்டும். அது மூலையிலிருந்து எவ்வளவு தொலைவு?",
  "q2":"P இலிருந்து Q இன் திசைக்கோணம் {b}. Q இலிருந்து P இன் திசைக்கோணம் காண்க.",
  "q3":"ஒரு படகு நேர் வடக்கே {n} km, பின் நேர் கிழக்கே {e} km செல்கிறது. தொடக்கத்திலிருந்து எவ்வளவு தொலைவில், எந்தத் திசைக்கோணத்தில் உள்ளது?",
  "q4":"ஓர் ஆடு {r} m நீளக் கயிற்றால் முளையில் கட்டப்பட்டுள்ளது. அது எவ்வளவு பரப்புப் புல்லை எட்டும்?",
  "q5":"இரு நகரங்கள் {e} km இடைவெளியில். கோபுரம் ஒவ்வொரு நகரத்திலிருந்தும் {d} km இல் இருக்க வேண்டும். நகரங்களின் நடுப்புள்ளியிலிருந்து கோபுரம் எவ்வளவு தொலைவு?",
  "s.par":"வடக்குக் கோடுகள் இணையானவை, எனவே திரும்பும் திசைக்கோணம் 180° வேறுபடும்","s.circ":"நியமப்பாதை: ஆரம் {d} வட்டம்","s.stad":"நியமப்பாதை: அரைவட்ட முனைகளுடன் இணைகோடுகள்","s.pb":"கோபுரம் மையக்குத்துக்கோட்டில்; பித்தாகரஸ் பயன்படுத்துக","s.ab":"புள்ளி கோண இருசமவெட்டியில்: பாதிக் கோணம் = {h}°",
  "a.0":"{x} km கிழக்கு, {y} km வடக்கு; திரும்பும் திசைக்கோணம் {k}","a.5":"நடுப்புள்ளியிலிருந்து {h} km (இரு இடங்கள், ஒவ்வொரு பக்கமும் ஒன்று)"
 },
 kn:{
  "sw.who_ship":"ಹಡಗು","sw.who_rescue":"ರಕ್ಷಣಾ ದೋಣಿ","sw.who_hike":"ಚಾರಣಿಗ","sw.who_light":"ದೋಣಿ","sw.who_cable":"ದೋಣಿ","sw.who_mast":"ಯೋಜಕ","sw.who_harbour":"ದೋಣಿ","sw.who_other":"ಪ್ರಯಾಣಿಕ","sw.N3":"(<b>ದಿಕ್ಕೋನ</b> ಎಂದರೆ ಉತ್ತರದಿಂದ, ಗಡಿಯಾರದ ಮುಳ್ಳಿನಂತೆ ಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗಿ ಅಳೆಯುವ ಕೋನ, ಯಾವಾಗಲೂ 3 ಅಂಕಿಗಳಲ್ಲಿ ಬರೆಯುತ್ತಾರೆ)","sw.east":"ಪೂರ್ವಕ್ಕೆ","sw.west":"ಪಶ್ಚಿಮಕ್ಕೆ","sw.north":"ಉತ್ತರಕ್ಕೆ","sw.south":"ದಕ್ಷಿಣಕ್ಕೆ","sw.k0a":"{Who}: A ಯಿಂದ B ಗೆ ಪ್ರಯಾಣ, ದೂರ {d}, ದಿಕ್ಕೋನ {b} {N3}.","sw.k0b":"ಅಂದರೆ ಉತ್ತರಕ್ಕೆ ಮುಖ ಮಾಡಿ, ನಂತರ ಪ್ರದಕ್ಷಿಣವಾಗಿ {t}° ತಿರುಗಿ ಹೋಗಿ. ಪೂರ್ವ 090°, ದಕ್ಷಿಣ 180°, ಪಶ್ಚಿಮ 270°.","sw.k0c":"ನಕ್ಷೆಯಲ್ಲಿ B ಯ ಸ್ಥಾನ: A ಯಿಂದ {x} {ew}, {y} {ns}.","sw.k0d":"1 : {sc} ನಕ್ಷೆಯಲ್ಲಿ (ನಿಜವಾದ ನೆಲದ ಪ್ರತಿ {sc} cm ಗೆ ಕಾಗದದಲ್ಲಿ 1 cm) ರೇಖೆ AB ಯ ಉದ್ದ {cm} cm.","sw.k0Try":"ಪ್ರಯತ್ನಿಸಿ: ದಿಕ್ಕೋನದ ಸ್ಲೈಡರ್ ತಿರುಗಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಕೋನ ಉತ್ತರ ರೇಖೆಯಿಂದ ಪ್ರದಕ್ಷಿಣವಾಗಿ ತೆರೆಯುವುದನ್ನು ನೋಡಿ.","sw.k1a":"{Who}: A ಯಿಂದ ದಿಕ್ಕೋನ {b} ನಲ್ಲಿ ಪ್ರಯಾಣ ಆರಂಭವಾಯಿತು {N3}. ಮನೆ ಯಾವ ಕಡೆ?","sw.k1b":"ಹಿಂತಿರುಗುವ ದಾರಿ ಸರಿಯಾಗಿ <b>ವಿರುದ್ಧ</b> ದಿಕ್ಕಿನಲ್ಲಿದೆ: ಹೋದ ದಾರಿಯಿಂದ ಅರ್ಧ ಸುತ್ತು, 180°.","sw.k1add":"{t} ಎಂಬುದು 180 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಕೂಡಿಸಿ: {t} + 180 = {s}. <b>ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ</b> <b>{bb}</b>.","sw.k1sub":"{t} ಎಂಬುದು 180 ಅಥವಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಕಳೆಯಿರಿ (ಕೂಡಿಸಿದರೆ 360 ದಾಟುತ್ತದೆ): {t} − 180 = {s}. <b>ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ</b> <b>{bb}</b>.","sw.k1Try":"ಪ್ರಯತ್ನಿಸಿ: ದಿಕ್ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು 180° ದಾಟಿಸಿ, ಗುಲಾಬಿ ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ ಕೂಡಿಸುವುದರಿಂದ ಕಳೆಯುವುದಕ್ಕೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.k2a":"{Who}: ಎರಡು ಹಂತಗಳ ಪ್ರಯಾಣ: ದಿಕ್ಕೋನ {b1} ನಲ್ಲಿ {d}, ನಂತರ ದಿಕ್ಕೋನ {b2} ನಲ್ಲಿ {e} {N3}.","sw.k2b":"ನೀವು ಎಲ್ಲಿ ತಲುಪುತ್ತೀರಿ ಎಂದು ತಿಳಿಯಲು, ಪ್ರತಿ ಹಂತವನ್ನೂ ಅಳತೆಪಟ್ಟಿ ಮತ್ತು ಕೋನಮಾಪಕದಿಂದ ಅಳತೆಗೆ ತಕ್ಕಂತೆ ಒಂದರ ನಂತರ ಒಂದು ಎಳೆದು, ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗೆ ಅಳೆಯಿರಿ.","sw.k2c":"B ಯಲ್ಲಿ ತಿರುವು ಮಾಡುವ ಕೋನ {a}°. ಅಳೆದರೆ (ಅಥವಾ ನಿಖರವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿದರೆ) ಕೊನೆಯ ಬಿಂದು C, ಆರಂಭ A ಯಿಂದ <b>{R}</b> ದೂರದಲ್ಲಿದೆ.","sw.k2d":"A ಯಿಂದ C ಯ ದಿಕ್ಕೋನ {bf}, ಆದ್ದರಿಂದ ಮನೆಗೆ ದಾರಿ ಅದರ ವಿರುದ್ಧ: {bh}.","sw.k2Try":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡನೇ ದಿಕ್ಕೋನ ಬದಲಿಸಿ, ಹಸಿರು ರೇಖೆ AC (ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗೆ) ತಿರುಗುವುದನ್ನು ನೋಡಿ.","sw.k3a":"ಒಂದು ದೀಪಸ್ತಂಭ {d} ದೂರದವರೆಗೆ ಕಾಣುತ್ತದೆ. ಒಂದು ದೋಣಿ ಅದರಿಂದ {e} ದೂರದಲ್ಲಿದೆ.","sw.k3b":"<b>ಬಿಂದುಪಥ</b> ಎಂದರೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಎಲ್ಲ ಬಿಂದುಗಳು. ಒಂದು ಬಿಂದುವಿನಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿರುವ ಎಲ್ಲ ಬಿಂದುಗಳು ಒಂದು <b>ವೃತ್ತ</b> ಆಗುತ್ತವೆ.","sw.k3in":"ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಪ್ರದೇಶ ತ್ರಿಜ್ಯ {d} ಇರುವ ವೃತ್ತದ ಒಳಗೆ (ತ್ರಿಜ್ಯ: ಕೇಂದ್ರದಿಂದ ಅಂಚಿನವರೆಗೆ). {e} km ಎಂಬುದು {dn} km ಗಿಂತ ಹೆಚ್ಚಲ್ಲ, ಆದ್ದರಿಂದ ದೋಣಿ <b>ಒಳಗೆ</b> ಇದೆ.","sw.k3out":"ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಪ್ರದೇಶ ತ್ರಿಜ್ಯ {d} ಇರುವ ವೃತ್ತದ ಒಳಗೆ (ತ್ರಿಜ್ಯ: ಕೇಂದ್ರದಿಂದ ಅಂಚಿನವರೆಗೆ). {e} km ಎಂಬುದು {dn} km ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ದೋಣಿ <b>ಹೊರಗೆ</b> ಇದೆ.","sw.k3Try":"ಪ್ರಯತ್ನಿಸಿ: ದೂರ e ಬದಲಿಸಿ, ಹಸಿರು ವೃತ್ತ ದಾಟುವಾಗ ದೋಣಿ ✔ ಮತ್ತು ✖ ನಡುವೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.k4a":"10 km ಉದ್ದದ ಸಮುದ್ರತಳದ ಕೇಬಲ್ ಪಶ್ಚಿಮದಿಂದ ಪೂರ್ವಕ್ಕೆ ಹೋಗುತ್ತದೆ. ಅದರಿಂದ {d} ಒಳಗೆ ದೋಣಿಗಳು ಲಂಗರು ಹಾಕಬಾರದು. ಒಂದು ದೋಣಿ ಕೇಬಲ್‌ನಿಂದ {s} ದೂರದಲ್ಲಿದೆ.","sw.k4b":"<b>ಬಿಂದುಪಥ</b> ಎಂದರೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಎಲ್ಲ ಬಿಂದುಗಳು. ಒಂದು ನೇರ ರೇಖಾಖಂಡದಿಂದ ನಿಗದಿತ ದೂರದಲ್ಲಿರುವ ಬಿಂದುಗಳು ದುಂಡು ತುದಿಗಳಿರುವ <b>ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳು</b> ಆಗುತ್ತವೆ, ಓಟದ ಟ್ರ್ಯಾಕ್‌ನಂತೆ.","sw.k4in":"{s} km ಎಂಬುದು {dn} km ಗಿಂತ ಹೆಚ್ಚಲ್ಲ, ಆದ್ದರಿಂದ ದೋಣಿ <b>ಲಂಗರು ನಿಷೇಧ ವಲಯದ ಒಳಗಿದೆ: ಅದು ಸರಿಯಬೇಕು</b>.","sw.k4out":"{s} km ಎಂಬುದು {dn} km ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ದೋಣಿ <b>ವಲಯದ ಹೊರಗಿದೆ: ಲಂಗರು ಹಾಕುವುದು ಸುರಕ್ಷಿತ</b>.","sw.k4Try":"ಪ್ರಯತ್ನಿಸಿ: ದೋಣಿಯನ್ನು ಸರಿಸಲು ದಿಕ್ಕೋನ ಅಥವಾ ದೂರ e ಬದಲಿಸಿ, ವಲಯದ ಅಂಚಿನಲ್ಲಿ ಅದರ ✔ ಅಥವಾ ✖ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.k5a":"A ಮತ್ತು B ಎಂಬ ಎರಡು ಹಳ್ಳಿಗಳ ನಡುವಿನ ದೂರ {e}. ಒಂದು ಮೊಬೈಲ್ ಗೋಪುರ ಎರಡರಿಂದಲೂ ಸಮಾನ ದೂರದಲ್ಲಿರಬೇಕು.","sw.k5b":"<b>ಬಿಂದುಪಥ</b> ಎಂದರೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಎಲ್ಲ ಬಿಂದುಗಳು. A ಮತ್ತು B ಯಿಂದ ಸಮಾನ ದೂರದ ಬಿಂದುಗಳು AB ಯನ್ನು ಲಂಬಕೋನದಲ್ಲಿ ಅರ್ಧವಾಗಿ ಕತ್ತರಿಸುವ ರೇಖೆಯ ಮೇಲಿರುತ್ತವೆ (<b>ಲಂಬಾರ್ಧಕ</b>).","sw.k5ok":"ಗೋಪುರ ಪ್ರತಿ ಹಳ್ಳಿಯಿಂದ {d} ದೂರದಲ್ಲಿರಬೇಕು. ಆ ರೇಖೆಯ ಮೇಲೆ ಎರಡು ಬಿಂದುಗಳು ಸರಿಹೊಂದುತ್ತವೆ, A ಯಿಂದ ಅವುಗಳ ದಿಕ್ಕೋನಗಳು {q1} ಮತ್ತು {q2}.","sw.k5no":"<b>ಅಸಾಧ್ಯ</b>: ಎರಡರಿಂದಲೂ {d} ದೂರದಲ್ಲಿ ಯಾವ ಬಿಂದುವೂ ಇಲ್ಲ, ಏಕೆಂದರೆ ಅದು AB ಯ ಅರ್ಧಕ್ಕಿಂತ ({h}) ಕಡಿಮೆ.","sw.k5Try":"ಪ್ರಯತ್ನಿಸಿ: ದೂರ d ಅನ್ನು AB ಯ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಮಾಡಿ, ಗೋಪುರದ ಎರಡು ಸಂಭವನೀಯ ಸ್ಥಳಗಳು ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.","sw.k6a":"ಒಂದು ದೋಣಿ ಬಂದರಿನ ಎರಡು ಗೋಡೆಗಳ ನಡುವೆ ಸಾಗುತ್ತದೆ, ಆ ಗೋಡೆಗಳು ಸಂಧಿಸುವ ಕೋನ {al}°. ಅದು ಎರಡೂ ಗೋಡೆಗಳಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿರಬೇಕು.","sw.k6b":"<b>ಬಿಂದುಪಥ</b> ಎಂದರೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಎಲ್ಲ ಬಿಂದುಗಳು. ಎರಡು ರೇಖೆಗಳಿಂದ ಸಮಾನ ದೂರದ ಬಿಂದುಗಳು ಅವುಗಳ ನಡುವಿನ ಕೋನವನ್ನು ಅರ್ಧವಾಗಿ ಕತ್ತರಿಸುವ ರೇಖೆಯ ಮೇಲಿರುತ್ತವೆ (<b>ಕೋನಾರ್ಧಕ</b>).","sw.k6c":"{al}° ಯ ಅರ್ಧ {h}°. ಪ್ರತಿ ಗೋಡೆಯಿಂದ {d} ದೂರದಲ್ಲಿರುವ ಬಿಂದು ಮೂಲೆಯಿಂದ {op} ದೂರದಲ್ಲಿದೆ.","sw.k6Try":"ಪ್ರಯತ್ನಿಸಿ: ಗೋಡೆಗಳನ್ನು ಇನ್ನಷ್ಟು ತೆರೆಯಲು ದಿಕ್ಕೋನದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ದೋಣಿಯ ರೇಖೆ ಮಧ್ಯದಲ್ಲೇ ಇರುವುದನ್ನು ನೋಡಿ.",
  "name":"ದಿಕ್ಕೋನಗಳು, ನೌಕಾಯಾನ ಮತ್ತು ಬಿಂದುಪಥಗಳು",
  "fsub":"ದಿಕ್ಕೋನವನ್ನು ಉತ್ತರದಿಂದ ಪ್ರದಕ್ಷಿಣವಾಗಿ ಮೂರು ಅಂಕಿಗಳಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ; ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ θ ± 180°; ಬಿಂದುಪಥ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಬಿಂದುಗಳ ಗಣ",
  "idea":"ದಿಕ್ಕೋನ ಒಂದು ದಿಕ್ಕನ್ನು ಉತ್ತರದಿಂದ ಪ್ರದಕ್ಷಿಣವಾಗಿ ಅಳೆದ ಕೋನವಾಗಿ, ಯಾವಾಗಲೂ ಮೂರು ಅಂಕಿಗಳಲ್ಲಿ ಕೊಡುತ್ತದೆ: 065°, 180°, 300°. ಬಂದ ದಾರಿಯಲ್ಲೇ ಹಿಂತಿರುಗಲು 180° ಕೂಡಿಸಿ ಅಥವಾ ಕಳೆಯಿರಿ (ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ). ನಾವಿಕರು ಪ್ರಮಾಣ ಚಿತ್ರ ಅಥವಾ ತ್ರಿಕೋನಮಿತಿಯಿಂದ ಹಂತಗಳನ್ನು ಜೋಡಿಸುತ್ತಾರೆ. ಬಿಂದುಪಥ ಎಂದರೆ ಒಂದು ನಿಯಮ ಪಾಲಿಸುವ ಎಲ್ಲ ಬಿಂದುಗಳು: ಒಂದು ಬಿಂದುವಿನಿಂದ ಸ್ಥಿರ ದೂರ ವೃತ್ತ, ರೇಖಾಖಂಡದಿಂದ ಸ್ಥಿರ ದೂರ ದುಂಡು ತುದಿಗಳ ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳು, ಎರಡು ಬಿಂದುಗಳಿಂದ ಸಮ ದೂರ ಲಂಬಾರ್ಧಕ, ಎರಡು ರೇಖೆಗಳಿಂದ ಸಮ ದೂರ ಕೋನಾರ್ಧಕ.",
  "p.th":"ದಿಕ್ಕೋನ θ","p.d":"ದೂರ d","p.ph":"ಎರಡನೇ ದಿಕ್ಕೋನ θ₂","p.e":"ದೂರ e","p.m":"ಕಾರ್ಯ",
  "m0":"ಮೂರು ಅಂಕಿಯ ದಿಕ್ಕೋನ","m1":"ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ","m2":"ಎರಡು ಹಂತದ ಮಾರ್ಗ","m3":"ಬಿಂದುಪಥ: ಬಿಂದುವಿನಿಂದ ದೂರ","m4":"ಬಿಂದುಪಥ: ರೇಖೆಯಿಂದ ದೂರ","m5":"ಬಿಂದುಪಥ: ಎರಡು ಬಿಂದುಗಳಿಂದ ಸಮದೂರ","m6":"ಬಿಂದುಪಥ: ಎರಡು ರೇಖೆಗಳಿಂದ ಸಮದೂರ",
  "ex.ship":"🚢 ಬಂದರಿನಿಂದ ಹೊರಡುವ ಹಡಗು","ex.rescue":"🛟 ಹಿಂತಿರುಗುವ ರಕ್ಷಣಾ ದೋಣಿ","ex.hike":"🥾 ದಿಕ್ಕು ಹುಡುಕುವ ಮಾರ್ಗ","ex.light":"🗼 ದೀಪಸ್ತಂಭದ ವ್ಯಾಪ್ತಿ","ex.cable":"🔌 ಸಮುದ್ರತಳದ ಕೇಬಲ್‌ನಿಂದ ದೂರ","ex.mast":"📡 ಎರಡು ಹಳ್ಳಿಗಳ ನಡುವೆ ಮೊಬೈಲ್ ಗೋಪುರ","ex.harbour":"⚓ ಬಂದರಿನ ಎರಡು ಗೋಡೆಗಳ ನಡುವೆ ದೋಣಿ",
  "v.b":"A ಯಿಂದ B ಯ ದಿಕ್ಕೋನ","v.dist":"ದೂರ AB","v.east":"ಪೂರ್ವಕ್ಕೆ ದೂರ","v.north":"ಉತ್ತರಕ್ಕೆ ದೂರ","v.back":"ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ (B ಯಿಂದ A)","v.map":"1 : {s} ನಕ್ಷೆಯಲ್ಲಿ ಉದ್ದ",
  "v.out1":"ಹೋಗುವ ದಿಕ್ಕೋನ","v.leg":"ಹಂತ {n}","v.angB":"B ಯಲ್ಲಿ ಕೋನ","v.bf":"A ಯಿಂದ C ಯ ದಿಕ್ಕೋನ","v.bh":"ಮನೆಯ ದಿಕ್ಕೋನ (C ಯಿಂದ A)",
  "v.rad":"ದೂರ d","v.boat":"ದೋಣಿ: ದಿಕ್ಕೋನ, ದೂರ","v.inr":"ದೋಣಿ ಪ್ರದೇಶದ ಒಳಗಿದೆಯೇ?","v.cable":"ಕೇಬಲ್ ಉದ್ದ","v.sd":"ದೋಣಿಯಿಂದ ಕೇಬಲ್‌ಗೆ",
  "v.bab":"A ಯಿಂದ B ಯ ದಿಕ್ಕೋನ","v.bis":"ಅರ್ಧಕದ ದಿಕ್ಕು","v.both":"A ಮತ್ತು B ಎರಡರಿಂದಲೂ {d} km ಬಿಂದುಗಳು",
  "v.ang":"ಗೋಡೆಗಳ ನಡುವಿನ ಕೋನ","v.half":"ಕೋನಾರ್ಧಕ ಕೋನ","v.wall":"ಪ್ರತಿ ಗೋಡೆಯಿಂದ ದೂರ","v.op":"ಮೂಲೆಯಿಂದ ದೂರ",
  "c.in":"ಒಳಗೆ","c.out":"ಹೊರಗೆ","c.none":"ಅಂಥ ಬಿಂದು ಇಲ್ಲ","c.back":"ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ","c.bf":"C ಯ ದಿಕ್ಕೋನ",
  "t1.0":"B, A ಯಿಂದ {b} ದಿಕ್ಕೋನದಲ್ಲಿ {d} km ದೂರದಲ್ಲಿದೆ: ಉತ್ತರಕ್ಕೆ ಮುಖ ಮಾಡಿ, ನಂತರ {t}° ಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗಿ.",
  "t2.0":"ದಿಕ್ಕೋನಗಳನ್ನು ಉತ್ತರದಿಂದ ಪ್ರದಕ್ಷಿಣವಾಗಿ ಅಳೆಯುತ್ತಾರೆ, ಯಾವಾಗಲೂ ಮೂರು ಅಂಕಿಗಳು (065°, 65° ಅಲ್ಲ). ಪೂರ್ವ 090°, ದಕ್ಷಿಣ 180°, ಪಶ್ಚಿಮ 270°.",
  "t3.0":"ಕೇಳಿ: B ಯಿಂದ A ಯ ದಿಕ್ಕೋನ ಎಷ್ಟು? ನೋಡಲು B ಯಲ್ಲಿ ಉತ್ತರ ರೇಖೆ ಎಳೆಯಿರಿ.",
  "t1.1":"ಹೋಗುವುದು {b} ನಲ್ಲಿ; ಹಿಂತಿರುಗುವುದು {k} ನಲ್ಲಿ, ಏಕೆಂದರೆ ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ {b} {pm} 180°.",
  "t2.1":"A ಮತ್ತು B ಯಲ್ಲಿನ ಉತ್ತರ ರೇಖೆಗಳು ಸಮಾಂತರ. ಎರಡು ದಿಕ್ಕೋನಗಳ ನಡುವೆ ನಿಖರವಾಗಿ 180° ವ್ಯತ್ಯಾಸ: 180° ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ 180° ಕೂಡಿಸಿ, ಹೆಚ್ಚಾದರೆ ಕಳೆಯಿರಿ.",
  "t3.1":"ಕೇಳಿ: ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ ಎಂದಿಗೂ 359° ಮೀರುವುದಿಲ್ಲ ಏಕೆ?",
  "t1.2":"ಹಂತ 1: {b1} ನಲ್ಲಿ {d} km, ಹಂತ 2: {b2} ನಲ್ಲಿ {e} km. ಅಂತ್ಯ C ಆರಂಭದಿಂದ {R} km ದೂರದಲ್ಲಿ {bf} ದಿಕ್ಕೋನದಲ್ಲಿದೆ; ಮನೆಯ ದಾರಿ {bh}.",
  "t2.2":"B ಯಲ್ಲಿ ತಿರುಗುವುದರಿಂದ {B}° ಕೋನ ಆಗುತ್ತದೆ. ಕೊಸೈನ್ ನಿಯಮ AC² = AB² + BC² − 2·AB·BC·cos B ಯಿಂದ {R} km ಸಿಗುತ್ತದೆ. ಪ್ರಮಾಣ ಚಿತ್ರ (ಅಳತೆಪಟ್ಟಿ, ಕೋನಮಾಪಕ) ಕೂಡ ಇದನ್ನೇ ಕೊಡಬೇಕು.",
  "t3.2":"ಕೇಳಿ: 1 cm = 1 km ಎಂದು ಪ್ರಮಾಣ ಚಿತ್ರ ಬರೆಯಿರಿ. AC ಮತ್ತು ದಿಕ್ಕೋನ ಅಳೆಯಿರಿ: ಚಿತ್ರ ಎಷ್ಟು ಹತ್ತಿರ?",
  "t1.3":"ದೀಪಸ್ತಂಭದಿಂದ {d} km ದೂರದ ಪ್ರತಿ ಬಿಂದು {d} km ತ್ರಿಜ್ಯದ ವೃತ್ತದ ಮೇಲಿದೆ. ದೋಣಿ {e} km ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದು {in} ಇದೆ.",
  "t2.3":"ಒಂದು ಬಿಂದುವಿನಿಂದ ಸ್ಥಿರ ದೂರದ ಬಿಂದುಗಳ ಬಿಂದುಪಥ ವೃತ್ತ; '{d} km ಒಳಗೆ' ಎಂದರೆ ವೃತ್ತದ ಒಳಗಿನ ಪ್ರದೇಶ.",
  "t3.3":"ಕೇಳಿ: ಇಡೀ ಕರಾವಳಿ ಒಳಗೊಳ್ಳಲು ಎರಡನೇ ದೀಪಸ್ತಂಭ ಎಲ್ಲಿ ಇಡಬಹುದು?",
  "t1.4":"ಕೇಬಲ್‌ನಿಂದ {d} km ದೂರದ ಬಿಂದುಗಳು ಎರಡು ಅರ್ಧವೃತ್ತಗಳಿಂದ ಜೋಡಿಸಿದ ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳು. ದೋಣಿ ಕೇಬಲ್‌ನಿಂದ {s} km ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದು {in} ಇದೆ.",
  "t2.4":"ರೇಖಾಖಂಡದಿಂದ ಸ್ಥಿರ ದೂರದ ಬಿಂದುಗಳ ಬಿಂದುಪಥ ತುದಿಗಳಲ್ಲಿ ಅರ್ಧವೃತ್ತಗಳಿರುವ ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳು.",
  "t3.4":"ಕೇಳಿ: ಪ್ರದೇಶದ ತುದಿಗಳು ಚೌಕವಾಗಿರದೆ ದುಂಡಾಗಿ ಏಕೆ ಇವೆ?",
  "t1.5":"A ಮತ್ತು B ಯಿಂದ ಸಮ ದೂರದ ಬಿಂದುಗಳು AB ({e} km) ಯ ಲಂಬಾರ್ಧಕದ ಮೇಲಿವೆ. ಎರಡರಿಂದಲೂ {d} km ದೂರದ ಎರಡು ಬಿಂದುಗಳು A ಯಿಂದ {p1} ಮತ್ತು {p2} ದಿಕ್ಕೋನಗಳಲ್ಲಿವೆ.",
  "t1.5x":"A ಮತ್ತು B ಎರಡರಿಂದಲೂ {d} km ದೂರದಲ್ಲಿ ಯಾವ ಬಿಂದುವೂ ಇಲ್ಲ: {d} km, AB ಯ ಅರ್ಧಕ್ಕಿಂತ ({h} km) ಕಡಿಮೆ.",
  "t2.5":"ಎರಡು ಬಿಂದುಗಳಿಂದ ಸಮದೂರದ ಬಿಂದುಗಳ ಬಿಂದುಪಥ ಅವುಗಳನ್ನು ಜೋಡಿಸುವ ರೇಖೆಯ ಲಂಬಾರ್ಧಕ. ಕೈವಾರದಿಂದ ರಚಿಸಿ: A ಮತ್ತು B ಯಿಂದ ಎರಡು ಸಮ ಚಾಪಗಳು.",
  "t3.5":"ಕೇಳಿ: ಗೋಪುರ ಎರಡೂ ಹಳ್ಳಿಗಳಿಂದ ಗರಿಷ್ಠ {d} km ನಲ್ಲಿರಬೇಕು. ನಕ್ಷೆಯ ಯಾವ ಪ್ರದೇಶಕ್ಕೆ ಛಾಯೆ ಹಾಕುತ್ತೀರಿ?",
  "t1.6":"ಗೋಡೆಗಳು {a}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ. ಎರಡು ಗೋಡೆಗಳಿಂದ ಸಮ ದೂರದ ಬಿಂದುಗಳು ಕೋನಾರ್ಧಕದ ಮೇಲೆ, ಪ್ರತಿ ಗೋಡೆಯಿಂದ {h}° ನಲ್ಲಿವೆ. ಎರಡು ಗೋಡೆಗಳಿಂದ {d} km ಬಿಂದು ಮೂಲೆಯಿಂದ {s} km ದೂರದಲ್ಲಿದೆ.",
  "t2.6":"ಎರಡು ರೇಖೆಗಳಿಂದ ಸಮದೂರದ ಬಿಂದುಗಳ ಬಿಂದುಪಥ ಅವುಗಳ ನಡುವಿನ ಕೋನದ ಅರ್ಧಕ. ಮೂಲೆಯಿಂದ ಕೈವಾರದಿಂದ ರಚಿಸಿ.",
  "t3.6":"ಕೇಳಿ: ಗೋಡೆಗಳ ನಡುವಿನ ಕೋನ ಚಿಕ್ಕದಾದರೆ ದೋಣಿ ಮೂಲೆಗೆ ಹತ್ತಿರ ಇರಬೇಕೇ, ದೂರವೇ?",
  "t4.ship":"ಹಡಗು ಮತ್ತು ವಿಮಾನಗಳ ನಾವಿಕರು ಪ್ರತಿ ಮಾರ್ಗವನ್ನು ಮೂರು ಅಂಕಿಯ ದಿಕ್ಕೋನವಾಗಿ ಹೇಳುತ್ತಾರೆ; ವಾಯು ಸಂಚಾರ ನಿಯಂತ್ರಣವೂ ಇದೇ ಪದ್ಧತಿ ಬಳಸುತ್ತದೆ.",
  "t4.rescue":"ರಕ್ಷಣಾ ತಂಡಗಳು ರೇಡಿಯೋದಲ್ಲಿ ದಿಕ್ಕೋನ ಹೇಳುತ್ತವೆ; ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ ತಂಡಕ್ಕೆ ಮನೆಯ ದಾರಿ ತೋರಿಸುತ್ತದೆ.",
  "t4.hike":"ದಿಕ್ಕು ಹುಡುಕುವ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಪ್ರತಿ ಹಂತವನ್ನು ದಿಕ್ಸೂಚಿ ದಿಕ್ಕೋನದಲ್ಲಿ ನಡೆದು, ನಕ್ಷೆಯ ಪ್ರಮಾಣದಿಂದ ದೂರ ಅಳೆಯುತ್ತೀರಿ.",
  "t4.light":"ದೀಪಸ್ತಂಭ ಒಂದು ನಿರ್ದಿಷ್ಟ ದೂರದವರೆಗೆ ಕಾಣುತ್ತದೆ; ಸಮುದ್ರ ನಕ್ಷೆಯಲ್ಲಿ ಆ ವ್ಯಾಪ್ತಿಯನ್ನು ವೃತ್ತವಾಗಿ ಎಳೆಯುತ್ತಾರೆ.",
  "t4.cable":"ಸಮುದ್ರ ನಕ್ಷೆಗಳು ಸಮುದ್ರತಳದ ಕೇಬಲ್ ಮತ್ತು ಕೊಳವೆಗಳ ಎರಡೂ ಬದಿ ಸ್ಥಿರ ಅಗಲದ ಲಂಗರು ನಿಷೇಧ ಪ್ರದೇಶ ಗುರುತಿಸುತ್ತವೆ.",
  "t4.mast":"ಯೋಜಕರು ಗೋಪುರ, ನಿಲ್ದಾಣ ಅಥವಾ ಬಾವಿಗಳನ್ನು ಅವು ಸೇವೆ ನೀಡುವ ಸ್ಥಳಗಳಿಂದ ಸಮ ದೂರದಲ್ಲಿ ಇಡುತ್ತಾರೆ.",
  "t4.harbour":"ಕಿರಿದಾದ ಬಂದರಿಗೆ ಬರುವ ಚಾಲಕ ದೋಣಿಯನ್ನು ಮಧ್ಯದಲ್ಲಿ, ಎರಡೂ ಗೋಡೆಗಳಿಂದ ಸಮ ದೂರದಲ್ಲಿ ಇಡುತ್ತಾನೆ.",
  "t5":"ದಿಕ್ಕೋನ ಮತ್ತು ಬಿಂದುಪಥಗಳನ್ನು ಅಳತೆಪಟ್ಟಿ, ಕೋನಮಾಪಕ, ಕೈವಾರದಿಂದ ಎಳೆಯುತ್ತಾರೆ; ಅರ್ಧಕ ರಚನೆಗಳು 'ರಚನೆಗಳು' ವಿಷಯದಲ್ಲಿವೆ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: B, A ಯಿಂದ {b} ದಿಕ್ಕೋನದಲ್ಲಿ {d} km ದೂರದಲ್ಲಿದೆ. B, A ಗೆ ಎಷ್ಟು ಪೂರ್ವ ಮತ್ತು ಉತ್ತರದಲ್ಲಿದೆ, B ಯಿಂದ A ಯ ದಿಕ್ಕೋನ ಎಷ್ಟು?",
  "q1.1":"ಫಲಕದಲ್ಲಿ: ದೋಣಿ {b} ದಿಕ್ಕೋನದಲ್ಲಿ ಹೊರಡುತ್ತದೆ. ನೇರವಾಗಿ ಹಿಂತಿರುಗಲು ಯಾವ ದಿಕ್ಕೋನದಲ್ಲಿ ಸಾಗಬೇಕು?",
  "q1.2":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ನಡಿಗೆದಾರಳು {b1} ದಿಕ್ಕೋನದಲ್ಲಿ {d} km, ನಂತರ {b2} ದಿಕ್ಕೋನದಲ್ಲಿ {e} km ಹೋಗುತ್ತಾಳೆ. ಆರಂಭದಿಂದ ಎಷ್ಟು ದೂರ, ಯಾವ ದಿಕ್ಕೋನದಲ್ಲಿದ್ದಾಳೆ?",
  "q1.3":"ಫಲಕದಲ್ಲಿ: ದೀಪಸ್ತಂಭ {d} km ವರೆಗೆ ಕಾಣುತ್ತದೆ. ದೋಣಿ ಅದರಿಂದ {e} km ದೂರದಲ್ಲಿದೆ. ದೋಣಿಗೆ ಬೆಳಕು ಕಾಣುತ್ತದೆಯೇ?",
  "q1.4":"ಫಲಕದಲ್ಲಿ: ದೋಣಿಗಳು ನೇರ ಕೇಬಲ್‌ನಿಂದ {d} km ಗಿಂತ ಹೆಚ್ಚು ದೂರ ಇರಬೇಕು. ಫಲಕದ ದೋಣಿ ಲಂಗರು ನಿಷೇಧ ಪ್ರದೇಶದ ಒಳಗಿದೆಯೇ?",
  "q1.5":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಹಳ್ಳಿಗಳು {e} km ದೂರ. ಗೋಪುರ ಎರಡರಿಂದಲೂ {d} km ದೂರದಲ್ಲಿರಬೇಕು. ಅದು ಹಳ್ಳಿಗಳ ಮಧ್ಯಬಿಂದುವಿನಿಂದ ಎಷ್ಟು ದೂರ?",
  "q1.6":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಗೋಡೆಗಳು {a}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ. ದೋಣಿ ಎರಡೂ ಗೋಡೆಗಳಿಂದ {d} km ದೂರದಲ್ಲಿರಬೇಕು. ಅದು ಮೂಲೆಯಿಂದ ಎಷ್ಟು ದೂರ?",
  "q2":"P ಯಿಂದ Q ಯ ದಿಕ್ಕೋನ {b}. Q ಯಿಂದ P ಯ ದಿಕ್ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ದೋಣಿ ನೇರ ಉತ್ತರಕ್ಕೆ {n} km, ನಂತರ ನೇರ ಪೂರ್ವಕ್ಕೆ {e} km ಹೋಗುತ್ತದೆ. ಆರಂಭದಿಂದ ಎಷ್ಟು ದೂರ, ಯಾವ ದಿಕ್ಕೋನದಲ್ಲಿದೆ?",
  "q4":"ಒಂದು ಮೇಕೆಯನ್ನು {r} m ಉದ್ದದ ಹಗ್ಗದಿಂದ ಗೂಟಕ್ಕೆ ಕಟ್ಟಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ವಿಸ್ತೀರ್ಣದ ಹುಲ್ಲು ತಲುಪಬಹುದು?",
  "q5":"ಎರಡು ಪಟ್ಟಣಗಳು {e} km ದೂರ. ಗೋಪುರ ಪ್ರತಿ ಪಟ್ಟಣದಿಂದ {d} km ಇರಬೇಕು. ಗೋಪುರ ಪಟ್ಟಣಗಳ ಮಧ್ಯಬಿಂದುವಿನಿಂದ ಎಷ್ಟು ದೂರ?",
  "s.par":"ಉತ್ತರ ರೇಖೆಗಳು ಸಮಾಂತರ, ಆದ್ದರಿಂದ ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನದಲ್ಲಿ 180° ವ್ಯತ್ಯಾಸ","s.circ":"ಬಿಂದುಪಥ: ತ್ರಿಜ್ಯ {d} ವೃತ್ತ","s.stad":"ಬಿಂದುಪಥ: ಅರ್ಧವೃತ್ತ ತುದಿಗಳ ಸಮಾಂತರ ರೇಖೆಗಳು","s.pb":"ಗೋಪುರ ಲಂಬಾರ್ಧಕದ ಮೇಲಿದೆ; ಪೈಥಾಗೊರಸ್ ಬಳಸಿ","s.ab":"ಬಿಂದು ಕೋನಾರ್ಧಕದ ಮೇಲಿದೆ: ಅರ್ಧ ಕೋನ = {h}°",
  "a.0":"{x} km ಪೂರ್ವ, {y} km ಉತ್ತರ; ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ {k}","a.5":"ಮಧ್ಯಬಿಂದುವಿನಿಂದ {h} km (ಎರಡು ಸ್ಥಳಗಳು, ಪ್ರತಿ ಬದಿಗೆ ಒಂದು)"
 }
},
kw:{
  en:{law:["bearing","bearings","three-figure bearing","back bearing","navigation","loci","locus of points","equidistant"],
    ex:{ship:["ship leaves port","leaves port","sails"],rescue:["lifeboat","back bearing","come back"],hike:["orienteering","two legs","navigation course"],light:["lighthouse"],cable:["cable","pipeline"],mast:["phone mast","villages"],harbour:["harbour walls","harbor walls","two walls"]},
    brw:["three-figure bearing","back bearing"],deg:["deg"],kmw:["kilomet"]},
  es:{law:["rumbo","rumbos","rumbo inverso","navegación","lugar geométrico","lugares geométricos","equidistante"],
    ex:{ship:["barco","puerto"],rescue:["rumbo inverso","lancha de rescate"],hike:["orientación","dos tramos"],light:["faro"],cable:["cable submarino","tubería"],mast:["antena","pueblos"],harbour:["muelles"]},
    brw:["rumbo","lugar geométrico","lugares geométricos"],deg:["grado"],kmw:["kilómetro"]},
  hi:{law:["दिक्कोण","वापसी दिक्कोण","नौवहन","बिंदुपथ","समदूरस्थ"],
    ex:{ship:["जहाज़","बंदरगाह"],rescue:["बचाव नाव","वापसी"],hike:["दिशा-खोज","दो चरण"],light:["प्रकाशस्तंभ"],cable:["केबल","पाइपलाइन"],mast:["टावर","गाँवों"],harbour:["दीवारों","दो दीवार"]},
    brw:["दिक्कोण","बिंदुपथ"],deg:["डिग्री"],kmw:["किलोमीटर","कि.मी"]},
  te:{law:["దిక్కోణం","దిక్కోణ","తిరుగు దిక్కోణం","నావిగేషన్","బిందుపథం","సమదూరం"],
    ex:{ship:["ఓడ","ఓడరేవు నుంచి"],rescue:["రక్షణ పడవ","తిరిగి"],hike:["దిశానిర్దేశ","రెండు దశ"],light:["దీపస్తంభం"],cable:["కేబుల్","పైపులైన్"],mast:["టవర్","గ్రామాల"],harbour:["గోడలు","ఓడరేవు గోడ"]},
    brw:["దిక్కోణ","బిందుపథ"],deg:["డిగ్రీ"],kmw:["కిలోమీటర్","కి.మీ"]},
  ta:{law:["திசைக்கோணம்","திசைக்கோண","திரும்பும் திசைக்கோணம்","நியமப்பாதை","சம தூரம்"],
    ex:{ship:["கப்பல்","துறைமுகத்திலிருந்து"],rescue:["உயிர்காக்கும் படகு","திரும்பு"],hike:["திசையறி","இரு பகுதி"],light:["கலங்கரை விளக்க"],cable:["கம்பி வட","குழாய்"],mast:["கோபுர","கிராமங்க"],harbour:["சுவர்க"]},
    brw:["திசைக்கோண","நியமப்பாதை"],deg:["பாகை"],kmw:["கிலோமீட்டர்","கி.மீ"]},
  kn:{law:["ದಿಕ್ಕೋನ","ಹಿಂತಿರುಗುವ ದಿಕ್ಕೋನ","ನೌಕಾಯಾನ","ಬಿಂದುಪಥ","ಸಮದೂರ"],
    ex:{ship:["ಹಡಗು","ಬಂದರಿನಿಂದ"],rescue:["ರಕ್ಷಣಾ ದೋಣಿ","ಹಿಂತಿರುಗು"],hike:["ದಿಕ್ಕು ಹುಡುಕ","ಎರಡು ಹಂತ"],light:["ದೀಪಸ್ತಂಭ"],cable:["ಕೇಬಲ್","ಕೊಳವೆ"],mast:["ಗೋಪುರ","ಹಳ್ಳಿಗಳ"],harbour:["ಗೋಡೆಗಳ"]},
    brw:["ದಿಕ್ಕೋನ","ಬಿಂದುಪಥ"],deg:["ಡಿಗ್ರಿ"],kmw:["ಕಿಲೋಮೀಟರ್","ಕಿ.ಮೀ"]}
}
});
})(window.TB);
