// The Solar System & the Night Sky (planets to scale, orbits, Moon, small bodies, satellites, galaxy, light-years) — STEM Arcade Teacher Board
// topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='solarsystem', tx=TB.tr(ID);
// Planet data (NASA fact sheets, rounded): distance from the Sun in AU, diameter in km, year in Earth years. 1 AU = 149.6 million km; light needs 499 s for 1 AU.
const AU=[0.39,0.72,1,1.52,5.2,9.58,19.2,30.05], DI=[4879,12104,12742,6779,139820,116460,50724,49244], YR=[0.24,0.62,1,1.88,11.86,29.46,84,164.8];
const COL=['#b0a79c','#e8c48a','#3d8fd6','#d1603d','#d9a66b','#e3cf8f','#8fd3e0','#4c6fe0'], SUN=1391400, TAU=Math.PI*2;
const pn=n=>tx('pl').split(',')[n-1]||'';
function stars(c,n,w,h){ c.fillStyle='rgba(255,255,255,0.6)'; for(let i=0;i<n;i++){ c.beginPath(); c.arc((i*157)%w+4,(i*71)%h+6,1.2,0,7); c.fill(); } }
function sunAt(c,x,y,R,t){ const g=c.createRadialGradient(x,y,R*0.2,x,y,R*1.6); g.addColorStop(0,'#fff6b0'); g.addColorStop(0.6,'rgba(255,200,60,0.9)'); g.addColorStop(1,'rgba(255,170,40,0)');
  c.fillStyle=g; c.beginPath(); c.arc(x,y,R*1.6+Math.sin(t*2)*2,0,TAU); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill(); }
function ball(c,x,y,R,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,Math.max(R,1.5),0,TAU); c.fill(); }
function star(c,x,y,R,col){ c.fillStyle=col||'#fff'; c.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4, rr2=i%2?R*0.35:R; c.lineTo(x+rr2*Math.cos(a),y+rr2*Math.sin(a)); } c.closePath(); c.fill(); }
TB.topic({
id:ID, subj:'phy', tab:'earth', ord:18.2, short:'t = d ÷ c',
hint:[],
route:[{kw:'ss',s:10}],
formula:'light time = distance ÷ 300 000 km/s',
params:{ n:{l:'p.n',u:'',min:1,max:8,step:1}, D:{l:'p.D',u:'cm',min:5,max:200,step:1} },
examples:[
  {id:'scale',set:{n:3,D:22}},
  {id:'orbits',set:{n:5,D:22}},
  {id:'sky',set:{n:6,D:22}},
  {id:'moon',set:{n:3,D:22}},
  {id:'small',set:{n:4,D:22}},
  {id:'mission',set:{n:4,D:30}},
  {id:'galaxy',set:{n:8,D:22}}
],
calc(p){ const n=clamp(Math.round(+p.n||3),1,8), D=clamp(+p.D||22,1,1000), i=n-1, k=D/SUN; // cm of model per km
  const a=AU[i], km=a*149.6, lt=a*499/60, mDist=a*1.496e8*k/100, mSize=DI[i]*k*10; // model distance in m, model size in mm
  return {n,D,i,a,km,lt,T:YR[i],days:YR[i]*365.25,dia:DI[i],mDist,mSize,nep:30.05*1.496e8*k/100,prox:4.24*9.46e12*k/1e5}; },
vals(p,r,ex){ return [[tx('p.n'),fmt(r.n)+' · '+pn(r.n)],[tx('v.dist'),fmt(r.a,2)+' AU = '+fmt(r.km,0)+' '+tx('u.mkm')],[tx('v.dia'),fmt(r.dia)+' km'],[tx('v.year'),fmt(r.T,2)+' ('+fmt(r.days,0)+' '+tx('u.d')+')'],
  [tx('v.lt'),fmt(r.lt,1)+' '+tx('u.min')],[tx('v.mod',{D:fmt(r.D)}),fmt(r.mSize,1)+' mm · '+fmt(r.mDist,1)+' m'],[tx('v.prox'),fmt(r.prox,0)+' km']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P=pn(r.n), a=fmt(r.a,2), lt=fmt(r.lt,1), D=fmt(r.D), s=fmt(r.mSize,1), m=fmt(r.mDist,1), T=fmt(r.T,2), dd=fmt(r.days,0), id=ex.id, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const light=S('light',{P,a,lt});
  const model=S('model',{D,P,s,m});
  const year=S(r.T===1?'year1':'yearN',{P,T,dd}), k=fmt(r.prox,0);
  if(id==='scale'){ out.push(S('scale1',{D,n:r.n,P}));
    out.push(S('scale2')); out.push(model);
    out.push(S('scale3',{k})); }
  else if(id==='orbits'){ out.push(S('orb1',{P,n:r.n,a}));
    out.push(S('orb2'));
    out.push(year); out.push(S('orb3')); }
  else if(id==='sky'){ out.push(S('sky1',{P}));
    out.push(S('sky2'));
    out.push(S('sky3')+' '+light); }
  else if(id==='moon'){ out.push(S('moon1'));
    out.push(S('moon2'));
    out.push(S('moon3')+' '+light); }
  else if(id==='small'){ out.push(S('small1',{P,a}));
    out.push(S('small2'));
    out.push(year); }
  else if(id==='mission'){ out.push(S('mis1',{P,a}));
    out.push(S('mis2'));
    out.push(light); out.push(S('mis3')); }
  else { out.push(S('gal1'));
    out.push(S('gal2'));
    out.push(model); out.push(S('gal3',{k})); }
  out.push(S(id==='scale'||id==='galaxy'?'tryModel':'tryLight'));
  return out; },
talk(p,r,ex){ return [tx('t1',{p:pn(r.n),a:fmt(r.a,2),km:fmt(r.km,0),lt:fmt(r.lt,1),T:fmt(r.T,2),D:fmt(r.D),s:fmt(r.mSize,1),m:fmt(r.mDist,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  sky(c,W,H,'#050819','#10183c'); stars(c,50,620,520);
  const RO=[tx('p.n')+': '+fmt(r.n)+' · '+pn(r.n),tx('v.lt')+': '+fmt(r.lt,1)+' '+tx('u.min')];
  if(id==='scale'){
    const X0=60, X1=600, full=x=>X0+(X1-X0)*x/31, zoom=x=>X0+(X1-X0)*x/1.6;
    c.fillStyle='#2f7d32'; rr(c,20,70,600,110,10); c.fill(); c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=2; c.strokeRect(30,80,580,90); c.beginPath(); c.moveTo(320,80); c.lineTo(320,170); c.stroke();
    label(c,tx('c.full'),320,60,THEME.ink,13); sunAt(c,X0-14,125,9,T);
    AU.forEach((a,i)=>{ ball(c,full(a),125,i===r.i?6:3,COL[i]); }); const run=fin?1:clamp((T%6)/4,0,1);
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(X0+(full(r.a)-X0)*run,148,4,0,TAU); c.fill();
    label(c,pn(r.n)+': '+fmt(r.mDist,1)+' m',clamp(full(r.a),110,560),196,THEME.gold,14);
    label(c,tx('c.inner'),320,236,THEME.ink,13); c.strokeStyle='rgba(255,255,255,0.25)'; c.beginPath(); c.moveTo(X0,262); c.lineTo(X1,262); c.stroke(); sunAt(c,X0-14,262,9,T);
    AU.slice(0,4).forEach((a,i)=>{ ball(c,zoom(a),262,i===r.i?6:4,COL[i]); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(fmt(a*1.496e8*r.D/SUN/100,1)+' m',zoom(a),284); });
    label(c,tx('c.size'),320,320,THEME.ink,13); const s=150/139820*1; // Jupiter = 75 px radius
    c.save(); c.beginPath(); c.rect(20,336,600,180); c.clip(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(20-SUN*s/2+60,430,SUN*s/2,0,TAU); c.fill(); c.restore();
    let x=100; DI.forEach((d,i)=>{ const R=Math.max(1.5,d*s/2); x+=R; ball(c,x,430,R,COL[i]); if(i===r.i){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(x,430,R+5,0,TAU); c.stroke(); } x+=R+8; });
    RO.push(tx('c.model',{D:fmt(r.D)}),pn(r.n)+': '+fmt(r.mSize,1)+' mm · '+fmt(r.mDist,1)+' m');
  } else if(id==='orbits'){
    const cx=320,cy=290, R=a=>18+48*Math.sqrt(a);
    sunAt(c,cx,cy,14,T);
    AU.forEach((a,i)=>{ const rad=R(a); c.strokeStyle=i===r.i?THEME.gold:'rgba(255,255,255,0.2)'; c.lineWidth=i===r.i?2:1; c.beginPath(); c.ellipse(cx,cy,rad,rad*0.55,0,0,TAU); c.stroke();
      const ang=1+i*0.8+(fin?0:T*1.6/YR[i]); const x=cx+rad*Math.cos(ang), y=cy+rad*0.55*Math.sin(ang); ball(c,x,y,i===r.i?7:i>=4?5:3.5,COL[i]);
      if(i===r.i){ arrow(c,x,y,x+(cx-x)*0.35,y+(cy-y)*0.35,THEME.force,null,3); label(c,pn(r.n),x,y-22,THEME.gold,13); } });
    label(c,tx('c.comp'),110,505,THEME.muted,12); label(c,tx('c.grav'),cx,cy+40,THEME.force,12);
    RO.push(tx('v.year')+': '+fmt(r.T,2)+' ('+fmt(r.days,0)+' '+tx('u.d')+')');
  } else if(id==='sky'){
    const px=300, py=130, rot=(fin?0.6:0.6+T*0.25);
    c.fillStyle='rgba(255,255,255,0.08)'; for(let k=1;k<4;k++){ c.beginPath(); c.arc(px,py,k*90,0,TAU); c.strokeStyle='rgba(255,255,255,0.06)'; c.stroke(); }
    star(c,px,py,9,'#fffde7'); label(c,tx('c.pole'),px,py-26,THEME.gold,14);
    const D7=[[150,30],[175,50],[200,62],[230,70],[240,104],[284,100],[284,66]].map(([x,y])=>[x-300+30,y-30+90]); // Saptarishi, around the pole
    const P=D7.map(([x,y])=>{ const r0=Math.hypot(x,y), a0=Math.atan2(y,x)+rot; return [px+r0*Math.cos(a0),py+r0*Math.sin(a0)]; });
    c.strokeStyle='rgba(180,200,255,0.6)'; c.lineWidth=1.5; c.beginPath(); P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.lineTo(P[3][0],P[3][1]); c.stroke();
    P.forEach(q=>star(c,q[0],q[1],5,'#e3f2fd'));
    c.setLineDash([5,6]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(P[5][0],P[5][1]); c.lineTo(px,py); c.stroke(); c.setLineDash([]);
    label(c,tx('c.dipper'),P[1][0],P[1][1]+24,THEME.ink,13);
    const O=[[0,0],[40,6],[80,0],[30,60],[40,64],[50,68],[0,120],[80,118]].map(([x,y])=>{ const x0=x-40+190, y0=y-60+170, r0=Math.hypot(x0,y0), a0=Math.atan2(y0,x0)+rot*0.6; return [px+r0*Math.cos(a0),py+r0*Math.sin(a0)]; });
    O.forEach((q,i)=>star(c,q[0],q[1],i===0?6:4,i===0?'#ffab91':'#e3f2fd')); label(c,tx('c.orion'),O[3][0],O[3][1]+30,THEME.ink,13);
    const pxp=470+Math.sin(T*0.3)*10; c.fillStyle=COL[r.i]; c.beginPath(); c.arc(pxp,360,6,0,TAU); c.fill(); label(c,pn(r.n)+' ('+tx('c.wander')+')',pxp,384,THEME.gold,12);
    c.fillStyle='#14361c'; c.beginPath(); c.moveTo(0,470); c.quadraticCurveTo(320,440,640,470); c.lineTo(640,540); c.lineTo(0,540); c.fill();
    person(c,90,500,0.7,'#cfd8dc'); arrow(c,120,440,px-10,py+20,'rgba(255,224,130,0.6)',null,2); label(c,tx('c.north'),120,520,THEME.ink,13);
  } else if(id==='moon'){
    const mx=230,my=210; c.fillStyle='#cfcfc8'; c.beginPath(); c.arc(mx,my,110,0,TAU); c.fill();
    [[-40,-30,22],[30,20,16],[-10,50,12],[50,-40,10],[-60,30,9],[10,-60,14]].forEach(([x,y,R])=>{ c.fillStyle='rgba(90,90,90,0.45)'; c.beginPath(); c.arc(mx+x,my+y,R,0,TAU); c.fill(); });
    const sh=fin?0.5:(Math.sin(T*0.5)+1)/2; c.fillStyle='rgba(5,8,25,0.55)'; c.beginPath(); c.ellipse(mx,my,110*Math.abs(sh*2-1),110,0,-Math.PI/2,Math.PI/2); c.arc(mx,my,110,Math.PI/2,-Math.PI/2,true); c.fill();
    label(c,tx('c.moon2'),mx,my+130,THEME.ink,14);
    const ex0=40, ey=440, ed=16, md=ed*0.273, mxx=ex0+ed*30.2; ball(c,ex0,ey,ed/2,'#3d8fd6'); ball(c,mxx,ey,md/2,'#e0e0e0');
    c.strokeStyle='rgba(255,255,255,0.3)'; c.setLineDash([3,5]); c.beginPath(); c.moveTo(ex0,ey); c.lineTo(mxx,ey); c.stroke(); c.setLineDash([]);
    const f=fin?1:(T%2.56)/1.28; const lx=ex0+(mxx-ex0)*(f<=1?f:2-f); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(lx,ey,4,0,TAU); c.fill();
    label(c,tx('c.em'),300,ey+40,THEME.muted,12); label(c,'384 400 km · 1.28 s',300,ey-26,THEME.gold,13);
    RO.push(tx('c.moonfacts'));
  } else if(id==='small'){
    const cx=230,cy=280; sunAt(c,cx,cy,16,T);
    [[1.52,90],[5.2,190]].forEach(([a,R],j)=>{ c.strokeStyle='rgba(255,255,255,0.22)'; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke(); const ang=(fin?0:T*(j?0.15:0.8))+j*2; ball(c,cx+R*Math.cos(ang),cy+R*Math.sin(ang),j?9:4,COL[j?4:3]); });
    for(let i=0;i<90;i++){ const R=120+((i*37)%50), ang=i*0.7+(fin?0:T*0.35); c.fillStyle='rgba(200,190,170,0.75)'; c.fillRect(cx+R*Math.cos(ang),cy+R*Math.sin(ang),2,2); }
    label(c,tx('c.belt'),cx,cy-160,THEME.ink,13);
    const ca=fin?2.4:(T*0.5)%TAU, ea=260, eb=110, ccx=cx+150, qx=ccx+ea*Math.cos(ca), qy=cy+eb*Math.sin(ca);
    c.strokeStyle='rgba(144,202,249,0.35)'; c.setLineDash([4,6]); c.beginPath(); c.ellipse(ccx,cy,ea,eb,0,0,TAU); c.stroke(); c.setLineDash([]);
    const dx=qx-cx, dy=qy-cy, dd=Math.hypot(dx,dy)||1, tl=clamp(9000/dd,20,110), g=c.createLinearGradient(qx,qy,qx+dx/dd*tl,qy+dy/dd*tl); g.addColorStop(0,'rgba(178,235,242,0.9)'); g.addColorStop(1,'rgba(178,235,242,0)');
    c.fillStyle=g; c.beginPath(); c.moveTo(qx-dy/dd*6,qy+dx/dd*6); c.lineTo(qx+dx/dd*tl-dy/dd*16,qy+dy/dd*tl+dx/dd*16); c.lineTo(qx+dx/dd*tl+dy/dd*16,qy+dy/dd*tl-dx/dd*16); c.lineTo(qx+dy/dd*6,qy-dx/dd*6); c.fill();
    ball(c,qx,qy,5,'#e0f7fa'); label(c,tx('c.comet'),clamp(qx,60,580),qy+(qy>cy?24:-24),THEME.vel,13);
    for(let i=0;i<3;i++){ const f=fin?0.5:((T*0.7+i*0.37)%1), x=470+i*40-f*120, y=60+i*30+f*80; c.strokeStyle='rgba(255,241,118,'+(1-f)+')'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,y); c.lineTo(x+40,y-26); c.stroke(); }
    label(c,tx('c.meteor'),520,170,THEME.gold,12);
  } else if(id==='mission'){
    const cx=280,cy=290; ball(c,cx,cy,46,'#3d8fd6'); c.fillStyle='#4f9a4a'; c.beginPath(); c.ellipse(cx-10,cy-8,18,24,0.4,0,TAU); c.fill();
    c.strokeStyle='rgba(255,255,255,0.3)'; c.beginPath(); c.arc(cx,cy,72,0,TAU); c.stroke(); c.beginPath(); c.arc(cx,cy,170,0,TAU); c.stroke();
    const a1=fin?0.5:T*1.5, a2=fin?2:T*0.12; c.fillStyle='#fff'; c.fillRect(cx+72*Math.cos(a1)-4,cy+72*Math.sin(a1)-3,8,6); c.fillStyle='#ffd54f'; c.fillRect(cx+170*Math.cos(a2)-6,cy+170*Math.sin(a2)-4,12,8);
    label(c,tx('c.leo'),cx,cy+98,THEME.ink,12); label(c,tx('c.geo'),cx,cy-190,THEME.gold,12);
    c.strokeStyle='rgba(255,138,101,0.7)'; c.setLineDash([6,6]); c.beginPath(); for(let k=0;k<=60;k++){ const a=k/60*TAU*1.6, R=80+k*4.6; c.lineTo(cx+R*Math.cos(a),cy+R*0.7*Math.sin(a)); } c.stroke(); c.setLineDash([]);
    const pk=fin?60:Math.floor((T*10)%61), pa=pk/60*TAU*1.6, pR=80+pk*4.6; c.fillStyle='#ff8a65'; c.beginPath(); c.arc(cx+pR*Math.cos(pa),cy+pR*0.7*Math.sin(pa),5,0,TAU); c.fill();
    label(c,tx('c.probe'),540,470,'#ff8a65',12);
    RO.push(tx('c.signal',{p:pn(r.n),m:fmt(Math.abs(r.a-1)*499/60,1)}));
  } else { // galaxy
    const cx=300,cy=270, spin=fin?0:T*0.05;
    const gl=c.createRadialGradient(cx,cy,5,cx,cy,90); gl.addColorStop(0,'rgba(255,236,179,0.95)'); gl.addColorStop(1,'rgba(255,236,179,0)'); c.fillStyle=gl; c.beginPath(); c.arc(cx,cy,90,0,TAU); c.fill();
    for(let arm=0;arm<4;arm++) for(let i=0;i<70;i++){ const f=i/70, ang=arm*Math.PI/2+f*4.2+spin, R=20+f*230, j=((i*53+arm*17)%13-6)*1.6; c.fillStyle='rgba(200,220,255,'+(0.9-f*0.6)+')'; c.beginPath(); c.arc(cx+(R+j)*Math.cos(ang),cy+(R+j)*0.6*Math.sin(ang),1.6,0,TAU); c.fill(); }
    const sa=Math.PI/2*1+0.62*4.2+spin, sR=20+0.62*230, sx=cx+sR*Math.cos(sa), sy=cy+sR*0.6*Math.sin(sa); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(sx,sy,6,0,TAU); c.fill();
    label(c,tx('c.you'),clamp(sx,80,560),sy+(sy>cy?24:-24),THEME.gold,13);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(cx-250,500); c.lineTo(cx+250,500); c.stroke(); label(c,tx('c.ly'),cx,500,THEME.ink,12);
    RO.push(tx('c.milky'));
  }
  label(c,tx('c.scale'),90,20,THEME.muted,12);
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{p:pn(r.n),a:fmt(r.a,2),D:fmt(r.D)}),steps:[`t = ${fmt(r.a,2)} × 499 s = ${fmt(r.a*499,0)} s = ${fmt(r.lt,1)} ${tx('u.min')}`,
    tx('s1b',{a:fmt(r.a,2),D:fmt(r.D),m:fmt(r.mDist,1)}),tx('s1c',{d:fmt(r.dia),D:fmt(r.D),s:fmt(r.mSize,1)})],ans:tx('a1',{lt:fmt(r.lt,1),m:fmt(r.mDist,1),s:fmt(r.mSize,1)})};
  const L=pick([4.2,8.6,25,100]); const q2={q:tx('q2',{L}),steps:['1 ly ≈ 9.46 × 10¹² km',`${fmt(L)} × 9.46 × 10¹² = ${fmt(L*9.46,1)} × 10¹² km`],ans:fmt(L*9.46,1)+' × 10¹² km'};
  const k=pick([1,3,4,5]); const q3={q:tx('q3',{p:pn(k+1),T:fmt(YR[k],2)}),steps:[tx('s3a'),`${fmt(YR[k],2)} × 365.25 = ${fmt(YR[k]*365.25,0)}`],ans:tx('a3',{d:fmt(YR[k]*365.25,0)})};
  const Q=pick([['o.moon',384400],['o.geo',35786],['o.mars',54600000],['o.sun',149600000]]), s4=Q[1]/300000;
  const q4={q:tx('q4',{o:tx(Q[0]),d:fmt(Q[1])}),steps:['t = d ÷ c',`t = ${fmt(Q[1])} ÷ 300 000 = ${fmt(s4,2)} s`+(s4>120?` = ${fmt(s4/60,1)} min`:'')],ans:fmt(s4,2)+' s'};
  return [cur,q2,q3,q4];
},
// a planet name or "planet 4" → planet; "22 cm" ball / "sun is a 22 cm" → model Sun size
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), P=x.KW.pnames||{};
  const hit=Object.keys(P).filter(k=>x.has(q,P[k])); const pk=hit.find(k=>k!=='3')||hit[0]; if(pk) setP('n',+pk,tx('p.n')+' = '+pk+' · '+pn(+pk));
  nums.forEach(n=>{ if(n.kind) return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim(), b=raw.slice(Math.max(0,n.at-16),n.at);
    if(/^(cm|सेमी|సెం|செ\.மீ|செமீ|ಸೆಂ)/.test(a)){ setP('D',n.v); n.kind='used'; return; }
    if(!pk&&n.v>=1&&n.v<=8&&Number.isInteger(n.v)&&/(planet|planeta|ग्रह|గ్రహ|கோள்|ಗ್ರಹ)\S*\s*$/.test(b)){ setP('n',n.v,tx('p.n')+' = '+n.v+' · '+pn(n.v)); n.kind='used'; } }); },
tests:[
  ["en","scale model of the solar system on a football field: the sun is a 22 cm ball, where is mars?","scale",{"D":22,"n":4}],
  ["en","solar system: planets in orbit, how long is a year on jupiter?","orbits",{"n":5}],
  ["en","night sky: constellations and the pole star","sky",{}],
  ["en","facts about our moon, earth's natural satellite, and its craters","moon",{}],
  ["en","asteroids, comets and meteors","small",{"n":4}],
  ["en","isro satellites and space missions to mars, sun shrunk to 30 cm","mission",{"n":4,"D":30}],
  ["en","milky way galaxy and light-years","galaxy",{}],
  ["es","modelo a escala del sistema solar: el sol es una pelota de 22 cm, ¿dónde está saturno?","scale",{"D":22,"n":6}],
  ["hi","ध्रुव तारा और तारामंडल, रात का आकाश","sky",{}],
  ["hi","सौर मंडल में ग्रहों की कक्षाएँ: बृहस्पति का एक वर्ष","orbits",{"n":5}],
  ["te","సౌర కుటుంబం: గ్రహశకలాలు, తోకచుక్కలు, ఉల్కలు","small",{}],
  ["ta","சூரியக் குடும்பம்: இஸ்ரோ செயற்கைக்கோள்கள், செவ்வாய் பயணம்","mission",{"n":4}],
  ["kn","ಸೌರವ್ಯೂಹ: ಆಕಾಶಗಂಗೆ ನಕ್ಷತ್ರಪುಂಜ, ಜ್ಯೋತಿರ್ವರ್ಷ","galaxy",{}]
],
i18n:{
 en:{
   "sw.light":"Light covers 1 AU (the Sun–Earth distance, 149.6 million km) in about 8.3 minutes. {P} is {a} AU from the Sun, so sunlight takes {a} × 8.3 ≈ <b>{lt} min</b> to get there.","sw.model":"Shrink the Sun to a {D} cm ball (cm: centimetres). Then {P} is a tiny <b>{s} mm</b> bead (mm: millimetres) about <b>{m} m</b> away.","sw.year1":"One year on {P} (one trip round the Sun) lasts {T} Earth year, which is {dd} days.","sw.yearN":"One year on {P} (one trip round the Sun) lasts {T} Earth years, which is {dd} days.","sw.scale1":"You build a model of the solar system on a sports field. The Sun is a ball {D} cm wide, and you look at planet {n}: {P}.","sw.scale2":"Space is mostly <b>empty</b>: the planets are tiny, and the gaps between them are huge.","sw.scale3":"In this model, even the nearest star (after the Sun) would be about {k} km away!","sw.orb1":"{P} is planet number {n} from the Sun, {a} AU away (AU: the Sun–Earth distance, 149.6 million km).","sw.orb2":"The Sun's <b>gravity</b> (its pull) keeps bending each planet's path into a loop round the Sun, called an <b>orbit</b>.","sw.orb3":"Far planets have a longer loop and move more slowly, because the Sun's pull is weaker far away. So their years are longer.","sw.sky1":"On a dark night you see many stars. {P} looks like a steady bright star that slowly moves against them.","sw.sky2":"Stars are distant <b>suns</b>. They seem to turn across the sky because Earth spins. The <b>Pole Star</b> sits almost above Earth's axis, so it stays nearly still and shows north.","sw.sky3":"Planets do not make light: we see sunlight bouncing off them.","sw.moon1":"Our Moon goes round Earth, 384 400 km away. Light from the Moon reaches us in only about 1.3 seconds.","sw.moon2":"The Moon is Earth's only natural <b>satellite</b> (something that circles a planet). It has no air, no liquid water, and its pull is about 1/6 of Earth's.","sw.moon3":"Compare with the planets:","sw.small1":"Besides planets, the Sun has many <b>small bodies</b>. Here the board also shows {P}, {a} AU from the Sun.","sw.small2":"Asteroids are rocky pieces, most between Mars and Jupiter. Comets are icy balls that grow glowing tails near the Sun. A <b>meteor</b> (shooting star) is a speck burning up in our air.","sw.mis1":"Space agencies send satellites round Earth and probes to other worlds, such as {P}, {a} AU from the Sun.","sw.mis2":"Radio messages travel at the <b>speed of light</b> (300 000 km every second). Even so, space is so big that messages take minutes to reach the planets.","sw.mis3":"That is why a rover on another planet cannot be driven live with a joystick: each command arrives minutes late.","sw.gal1":"Our Sun is one star among a few hundred billion in the <b>Milky Way</b> galaxy (a huge group of stars).","sw.gal2":"A <b>light-year</b> is a distance: how far light goes in one year, 9.46 million million km. The nearest star is 4.2 light-years away.","sw.gal3":"In the same model, the nearest star would be about {k} km away.","sw.tryModel":"Try it: move the planet number slider and watch the model size and distance change in the right panel.","sw.tryLight":"Try it: move the planet number slider and watch the sunlight time and the year length change in the right panel.",
  "name":"The Solar System & the Night Sky",
  "fsub":"light covers 300 000 km every second: 1 AU (Sun to Earth, 149.6 million km) takes 499 s ≈ 8.3 min; a light-year is the distance light travels in a year, 9.46 × 10¹² km",
  "idea":"The Sun's gravity holds eight planets, their moons, dwarf planets, asteroids and comets in orbits. The planets are tiny compared with the gaps between them, and the stars are distant suns, so far away that we measure them in light-years. Our Sun is one star in the Milky Way galaxy.",
  "p.n":"planet number from the Sun","p.D":"model Sun ball size",
  "ex.scale":"🏟️ Scale model on a sports field","ex.orbits":"🪐 Planets in orbit","ex.sky":"✨ Night sky & the Pole Star","ex.moon":"🌙 Our Moon","ex.small":"☄️ Asteroids, comets & meteors","ex.mission":"🛰️ Satellites & space missions","ex.galaxy":"🌌 Milky Way & light-years",
  "pl":"Mercury,Venus,Earth,Mars,Jupiter,Saturn,Uranus,Neptune",
  "v.dist":"distance from the Sun","v.dia":"diameter","v.year":"one year there (Earth years)","v.lt":"sunlight takes","v.mod":"model (Sun = {D} cm): size · distance","v.prox":"nearest star in the model",
  "u.mkm":"million km","u.d":"days","u.min":"min",
  "t1":"{p} is {a} AU ({km} million km) from the Sun; sunlight takes {lt} min to get there, and one year there lasts {T} Earth years. If the Sun were a {D} cm ball, {p} would be a {s} mm bead {m} m away.",
  "t2.scale":"Why a scale model: space is mostly empty. With the Sun as a football (22 cm), Earth is a 2 mm peppercorn 24 m away and Neptune a small marble 710 m away.",
  "t3.scale":"Ask: in the same model, where is the nearest star, Proxima Centauri (4.2 light-years)? (About 6 300 km away, roughly the width of India or of the USA.)",
  "t4.scale":"Layers: the Sun has a hot core where fusion happens, a glowing surface and a thin outer corona. Rocky planets have a crust, a mantle and a metal core; the giants are mostly gas and ice.",
  "t2.orbits":"Why planets orbit: the Sun's gravity pulls each planet toward it, and the planet's sideways speed keeps it from falling in, so its path curves round. The same pull keeps moons round planets and holds galaxies together.",
  "t3.orbits":"Ask: why does Neptune take 165 years to go round once? (Its path is much longer and it moves more slowly, because the Sun's pull is weaker far away.)",
  "t4.orbits":"The four inner planets are small and rocky; the four outer ones are giants made of gas and ice. Pluto is a dwarf planet, beyond Neptune.",
  "t2.sky":"Stars are distant suns. They seem to wheel across the sky during the night because Earth rotates. The Pole Star (Dhruva tara, Polaris) lies almost above Earth's axis, so it stays nearly still and marks north.",
  "t3.sky":"Ask: how do the two end stars of the Saptarishi (Big Dipper) help you find north on a dark night?",
  "t4.sky":"Constellations are star patterns named by different cultures: Orion is Mriga in India; the 27 nakshatras were used for calendars. Planets look like steady bright stars that slowly move against these patterns.",
  "t2.moon":"The Moon is Earth's only natural satellite: 384 400 km away (light takes 1.3 s), about a quarter of Earth's width, with no air and no liquid water. Its gravity is about 1/6 of Earth's.",
  "t3.moon":"Ask: why do we always see the same face of the Moon? (It spins once in the same 27.3 days that it takes to go round Earth.)",
  "t4.moon":"Craters come from impacts; with no wind or rain they last billions of years. Apollo astronauts walked on the Moon in 1969–1972; India's Chandrayaan-3 landed near its south pole in 2023.",
  "t2.small":"Small bodies: asteroids are rocky pieces, most between Mars and Jupiter; comets are icy and grow glowing tails near the Sun; a meteor (shooting star) is a speck burning up in our air, and a piece that reaches the ground is a meteorite.",
  "t3.small":"Ask: why does a comet's tail always point away from the Sun, even when the comet is moving away? (Sunlight and the solar wind push its gas and dust.)",
  "t4.small":"Halley's comet returns about every 76 years (next in 2061). Meteor showers happen when Earth crosses a comet's dust trail. Space agencies track asteroids that come near Earth.",
  "t2.mission":"Artificial satellites orbit Earth for communication, TV, weather, navigation (NavIC, GPS) and mapping. Low ones circle in about 90 minutes; geostationary ones, 35 786 km up, take 24 hours and stay above one place.",
  "t3.mission":"Ask: why does a radio command to a Mars rover take minutes to arrive? Could you drive it with a joystick?",
  "t4.mission":"ISRO's Mangalyaan reached Mars on its first try (2014), Chandrayaan-3 landed on the Moon (2023) and Aditya-L1 watches the Sun. NASA's Voyager probes, launched in 1977, are now beyond the planets.",
  "t2.galaxy":"The Sun is one of a few hundred billion stars in the Milky Way, a spiral galaxy about 100 000 light-years across. The Sun is about 26 000 light-years from the centre and takes about 230 million years to go round it. Gravity holds the galaxy together.",
  "t3.galaxy":"Ask: is a light-year a time or a distance? How many km is it? (A distance: 9.46 × 10¹² km.)",
  "t4.galaxy":"On a dark night the Milky Way is a faint band across the sky: we are looking along its disc. There are billions of other galaxies; Andromeda, 2.5 million light-years away, can be seen with the naked eye.",
  "q1":"On the board: {p} is {a} AU from the Sun. How long does sunlight take to reach it? In a model where the Sun is a {D} cm ball, how far away and how big is {p}?",
  "s1b":"Model distance = {a} × 149.6 million km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"Model size = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} min; a {s} mm bead {m} m away",
  "q2":"A star is {L} light-years away. How far is that in km?",
  "q3":"One year on {p} lasts {T} Earth years. How many Earth days is that?",
  "s3a":"Days = years × 365.25","a3":"about {d} days",
  "q4":"Radio waves travel at 300 000 km/s. How long does a signal take to come from {o}, {d} km away?",
  "o.moon":"the Moon","o.geo":"a geostationary satellite","o.mars":"Mars at its closest","o.sun":"the Sun",
  "c.full":"whole system, distances to scale","c.inner":"inner planets (zoom)","c.size":"sizes to scale (Sun at the edge)","c.model":"Sun = {D} cm ball","c.comp":"distances squeezed to fit",
  "c.grav":"gravity","c.pole":"Pole Star","c.dipper":"Saptarishi","c.orion":"Orion","c.wander":"planet","c.north":"north","c.moon2":"craters, no air","c.em":"Earth and Moon to scale",
  "c.moonfacts":"27.3 days per orbit · gravity 1/6","c.belt":"asteroid belt","c.comet":"comet","c.meteor":"meteors","c.leo":"low orbit ~90 min","c.geo":"geostationary: 24 h",
  "c.probe":"probe to the Moon","c.signal":"signal Earth → {p}: ≥ {m} min","c.you":"the Sun is here","c.ly":"100 000 light-years","c.milky":"Milky Way: 100 000 light-years","c.scale":"not to scale"
 },
 es:{
   "sw.light":"La luz recorre 1 AU (la distancia Sol–Tierra, 149,6 millones de km) en unos 8,3 minutos. El planeta {P} está a {a} AU del Sol, así que la luz del Sol tarda {a} × 8,3 ≈ <b>{lt} min</b> en llegar allí.","sw.model":"Encoge el Sol hasta una pelota de {D} cm (cm: centímetros). Entonces el planeta {P} es una cuentita de <b>{s} mm</b> (mm: milímetros) a unos <b>{m} m</b>.","sw.year1":"Un año en el planeta {P} (una vuelta al Sol) dura {T} año terrestre, es decir, {dd} días.","sw.yearN":"Un año en el planeta {P} (una vuelta al Sol) dura {T} años terrestres, es decir, {dd} días.","sw.scale1":"Construyes una maqueta del sistema solar en un campo de deporte. El Sol es una pelota de {D} cm de ancho y miras el planeta número {n}: {P}.","sw.scale2":"El espacio está casi <b>vacío</b>: los planetas son diminutos y las distancias entre ellos son enormes.","sw.scale3":"En esta maqueta, ¡incluso la estrella más cercana (después del Sol) estaría a unos {k} km!","sw.orb1":"El planeta {P} es el número {n} desde el Sol, a {a} AU (AU: la distancia Sol–Tierra, 149,6 millones de km).","sw.orb2":"La <b>gravedad</b> del Sol (su atracción) curva sin parar el camino de cada planeta hasta formar una vuelta alrededor del Sol, llamada <b>órbita</b>.","sw.orb3":"Los planetas lejanos tienen una vuelta más larga y se mueven más despacio, porque lejos la atracción del Sol es más débil. Por eso sus años son más largos.","sw.sky1":"En una noche oscura ves muchas estrellas. El planeta {P} parece una estrella brillante que no titila y que se mueve despacio entre ellas.","sw.sky2":"Las estrellas son <b>soles</b> lejanos. Parecen girar por el cielo porque la Tierra gira. La <b>estrella Polar</b> está casi sobre el eje de la Tierra, así que casi no se mueve y marca el norte.","sw.sky3":"Los planetas no producen luz: vemos la luz del Sol que rebota en ellos.","sw.moon1":"Nuestra Luna gira alrededor de la Tierra, a 384 400 km. La luz de la Luna nos llega en solo unos 1,3 segundos.","sw.moon2":"La Luna es el único <b>satélite</b> natural de la Tierra (algo que gira alrededor de un planeta). No tiene aire ni agua líquida, y su atracción es más o menos 1/6 de la de la Tierra.","sw.moon3":"Compárala con los planetas:","sw.small1":"Además de los planetas, el Sol tiene muchos <b>cuerpos pequeños</b>. Aquí la pizarra también muestra el planeta {P}, a {a} AU del Sol.","sw.small2":"Los asteroides son trozos de roca, la mayoría entre Marte y Júpiter. Los cometas son bolas de hielo a las que les crecen colas brillantes cerca del Sol. Un <b>meteoro</b> (estrella fugaz) es una pizca que se quema en nuestro aire.","sw.mis1":"Las agencias espaciales envían satélites alrededor de la Tierra y sondas a otros mundos, como el planeta {P}, a {a} AU del Sol.","sw.mis2":"Los mensajes de radio viajan a la <b>velocidad de la luz</b> (300 000 km cada segundo). Aun así, el espacio es tan grande que los mensajes tardan minutos en llegar a los planetas.","sw.mis3":"Por eso un vehículo explorador en otro planeta no se puede manejar en directo con una palanca: cada orden llega minutos tarde.","sw.gal1":"Nuestro Sol es una estrella entre unos cientos de miles de millones de la galaxia <b>Vía Láctea</b> (un grupo enorme de estrellas).","sw.gal2":"Un <b>año luz</b> es una distancia: lo que recorre la luz en un año, 9,46 billones de km. La estrella más cercana está a 4,2 años luz.","sw.gal3":"En la misma maqueta, la estrella más cercana estaría a unos {k} km.","sw.tryModel":"Pruébalo: mueve el control del número de planeta y mira cómo cambian el tamaño y la distancia en la maqueta, en el panel de la derecha.","sw.tryLight":"Pruébalo: mueve el control del número de planeta y mira cómo cambian el tiempo de la luz del Sol y la duración del año, en el panel de la derecha.",
  "name":"El sistema solar y el cielo nocturno",
  "fsub":"la luz recorre 300 000 km cada segundo: 1 UA (Sol–Tierra, 149,6 millones de km) tarda 499 s ≈ 8,3 min; un año luz es la distancia que recorre la luz en un año, 9,46 × 10¹² km",
  "idea":"La gravedad del Sol mantiene en órbita ocho planetas, sus lunas, planetas enanos, asteroides y cometas. Los planetas son diminutos comparados con las distancias entre ellos, y las estrellas son soles lejanos, tan lejos que se miden en años luz. Nuestro Sol es una estrella de la Vía Láctea.",
  "p.n":"número del planeta desde el Sol","p.D":"tamaño del Sol en la maqueta",
  "ex.scale":"🏟️ Maqueta a escala en un campo de deporte","ex.orbits":"🪐 Planetas en órbita","ex.sky":"✨ Cielo nocturno y estrella Polar","ex.moon":"🌙 Nuestra Luna","ex.small":"☄️ Asteroides, cometas y meteoros","ex.mission":"🛰️ Satélites y misiones espaciales","ex.galaxy":"🌌 Vía Láctea y años luz",
  "pl":"Mercurio,Venus,Tierra,Marte,Júpiter,Saturno,Urano,Neptuno",
  "v.dist":"distancia al Sol","v.dia":"diámetro","v.year":"un año allí (años terrestres)","v.lt":"la luz del Sol tarda","v.mod":"maqueta (Sol = {D} cm): tamaño · distancia","v.prox":"estrella más cercana en la maqueta",
  "u.mkm":"millones de km","u.d":"días","u.min":"minutos",
  "t1":"{p} está a {a} UA ({km} millones de km) del Sol; la luz solar tarda {lt} min en llegar y un año allí dura {T} años terrestres. Si el Sol fuera una pelota de {D} cm, {p} sería una cuenta de {s} mm a {m} m.",
  "t2.scale":"Por qué una maqueta: el espacio está casi vacío. Con el Sol como un balón (22 cm), la Tierra es un grano de pimienta de 2 mm a 24 m y Neptuno una canica pequeña a 710 m.",
  "t3.scale":"Pregunta: en la misma maqueta, ¿dónde estaría la estrella más cercana, Próxima Centauri (4,2 años luz)? (A unos 6300 km: más o menos el ancho de la India o de EE. UU.)",
  "t4.scale":"Capas: el Sol tiene un núcleo caliente donde ocurre la fusión, una superficie brillante y una corona exterior. Los planetas rocosos tienen corteza, manto y núcleo metálico; los gigantes son sobre todo gas y hielo.",
  "t2.orbits":"Por qué orbitan: la gravedad del Sol atrae a cada planeta y su velocidad lateral impide que caiga, así que su camino se curva. La misma atracción mantiene las lunas alrededor de los planetas y une las galaxias.",
  "t3.orbits":"Pregunta: ¿por qué Neptuno tarda 165 años en dar una vuelta? (Su camino es mucho más largo y va más despacio, porque la atracción del Sol es más débil lejos.)",
  "t4.orbits":"Los cuatro planetas interiores son pequeños y rocosos; los cuatro exteriores son gigantes de gas y hielo. Plutón es un planeta enano, más allá de Neptuno.",
  "t2.sky":"Las estrellas son soles lejanos. Parecen girar por el cielo durante la noche porque la Tierra rota. La estrella Polar está casi sobre el eje de la Tierra, así que casi no se mueve y marca el norte.",
  "t3.sky":"Pregunta: ¿cómo te ayudan las dos estrellas del extremo de la Osa Mayor (Saptarishi) a encontrar el norte en una noche oscura?",
  "t4.sky":"Las constelaciones son figuras de estrellas con nombres distintos según la cultura: Orión es Mriga en la India; los 27 nakshatras servían para el calendario. Los planetas parecen estrellas brillantes que no titilan y se mueven despacio entre ellas.",
  "t2.moon":"La Luna es el único satélite natural de la Tierra: está a 384 400 km (la luz tarda 1,3 s), mide un cuarto del ancho de la Tierra y no tiene aire ni agua líquida. Su gravedad es 1/6 de la terrestre.",
  "t3.moon":"Pregunta: ¿por qué vemos siempre la misma cara de la Luna? (Gira sobre sí misma en los mismos 27,3 días que tarda en dar la vuelta a la Tierra.)",
  "t4.moon":"Los cráteres son impactos; sin viento ni lluvia duran miles de millones de años. Los astronautas del Apolo caminaron por la Luna en 1969–1972; la Chandrayaan-3 de la India aterrizó cerca de su polo sur en 2023.",
  "t2.small":"Cuerpos pequeños: los asteroides son rocas, casi todas entre Marte y Júpiter; los cometas son de hielo y forman colas brillantes cerca del Sol; un meteoro (estrella fugaz) es una partícula que arde en nuestro aire, y el trozo que llega al suelo es un meteorito.",
  "t3.small":"Pregunta: ¿por qué la cola de un cometa apunta siempre lejos del Sol, aunque el cometa se aleje? (La luz y el viento solar empujan su gas y su polvo.)",
  "t4.small":"El cometa Halley vuelve cada 76 años más o menos (próximo en 2061). Las lluvias de meteoros ocurren cuando la Tierra cruza el rastro de polvo de un cometa. Las agencias espaciales vigilan los asteroides que pasan cerca.",
  "t2.mission":"Los satélites artificiales orbitan la Tierra para comunicaciones, televisión, meteorología, navegación (NavIC, GPS) y mapas. Los bajos dan una vuelta en unos 90 minutos; los geoestacionarios, a 35 786 km, tardan 24 horas y se quedan sobre el mismo lugar.",
  "t3.mission":"Pregunta: ¿por qué una orden por radio a un vehículo en Marte tarda minutos en llegar? ¿Se podría conducir con un mando?",
  "t4.mission":"La Mangalyaan de la ISRO llegó a Marte al primer intento (2014), la Chandrayaan-3 aterrizó en la Luna (2023) y la Aditya-L1 observa el Sol. Las sondas Voyager de la NASA, lanzadas en 1977, ya están más allá de los planetas.",
  "t2.galaxy":"El Sol es una de unos cientos de miles de millones de estrellas de la Vía Láctea, una galaxia espiral de unos 100 000 años luz. El Sol está a unos 26 000 años luz del centro y tarda unos 230 millones de años en darle la vuelta. La gravedad mantiene unida la galaxia.",
  "t3.galaxy":"Pregunta: ¿un año luz es un tiempo o una distancia? ¿Cuántos km son? (Una distancia: 9,46 × 10¹² km.)",
  "t4.galaxy":"En una noche oscura la Vía Láctea es una franja tenue en el cielo: miramos a lo largo de su disco. Hay miles de millones de galaxias más; Andrómeda, a 2,5 millones de años luz, se ve a simple vista.",
  "q1":"En la pizarra: {p} está a {a} UA del Sol. ¿Cuánto tarda la luz del Sol en llegar? En una maqueta con el Sol como pelota de {D} cm, ¿a qué distancia está {p} y qué tamaño tiene?",
  "s1b":"Distancia en la maqueta = {a} × 149,6 millones de km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"Tamaño en la maqueta = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} min; una cuenta de {s} mm a {m} m",
  "q2":"Una estrella está a {L} años luz. ¿Cuántos km son?",
  "q3":"Un año en {p} dura {T} años terrestres. ¿Cuántos días terrestres son?",
  "s3a":"Días = años × 365,25","a3":"unos {d} días",
  "q4":"Las ondas de radio viajan a 300 000 km/s. ¿Cuánto tarda en llegar una señal desde {o}, a {d} km?",
  "o.moon":"la Luna","o.geo":"un satélite geoestacionario","o.mars":"Marte en su punto más cercano","o.sun":"el Sol",
  "c.full":"todo el sistema, distancias a escala","c.inner":"planetas interiores (ampliado)","c.size":"tamaños a escala (Sol en el borde)","c.model":"Sol = pelota de {D} cm","c.comp":"distancias comprimidas",
  "c.grav":"gravedad","c.pole":"estrella Polar","c.dipper":"Osa Mayor","c.orion":"Orión","c.wander":"planeta","c.north":"norte","c.moon2":"cráteres, sin aire","c.em":"Tierra y Luna a escala",
  "c.moonfacts":"27,3 días por órbita · gravedad 1/6","c.belt":"cinturón de asteroides","c.comet":"cometa","c.meteor":"meteoros","c.leo":"órbita baja ~90 min","c.geo":"geoestacionario: 24 h",
  "c.probe":"sonda a la Luna","c.signal":"señal Tierra → {p}: ≥ {m} min","c.you":"el Sol está aquí","c.ly":"100 000 años luz","c.milky":"Vía Láctea: 100 000 años luz","c.scale":"sin escala"
 },
 hi:{
   "sw.light":"प्रकाश 1 AU (सूर्य से पृथ्वी की दूरी, 14.96 करोड़ km) लगभग 8.3 मिनट में तय करता है। {P} सूर्य से {a} AU दूर है, इसलिए सूर्य के प्रकाश को वहाँ पहुँचने में {a} × 8.3 ≈ <b>{lt} मिनट</b> लगते हैं।","sw.model":"सूर्य को छोटा करके {D} cm की गेंद बना लीजिए (cm: सेंटीमीटर)। तब {P} लगभग <b>{m} m</b> दूर रखा एक नन्हा <b>{s} mm</b> का दाना है (mm: मिलीमीटर)।","sw.year1":"{P} पर एक साल (सूर्य का एक चक्कर) {T} पृथ्वी-वर्ष का होता है, यानी {dd} दिन।","sw.yearN":"{P} पर एक साल (सूर्य का एक चक्कर) {T} पृथ्वी-वर्षों का होता है, यानी {dd} दिन।","sw.scale1":"आप खेल के मैदान पर सौर मंडल का मॉडल बनाते हैं। सूर्य {D} cm चौड़ी गेंद है, और आप ग्रह क्रमांक {n} को देखते हैं: {P}।","sw.scale2":"अंतरिक्ष ज़्यादातर <b>खाली</b> है: ग्रह बहुत छोटे हैं, और उनके बीच की दूरियाँ बहुत बड़ी।","sw.scale3":"इस मॉडल में सबसे पास का तारा (सूर्य के बाद) भी लगभग {k} km दूर होगा!","sw.orb1":"{P} सूर्य से ग्रह क्रमांक {n} है, {a} AU दूर (AU: सूर्य से पृथ्वी की दूरी, 14.96 करोड़ km)।","sw.orb2":"सूर्य का <b>गुरुत्व</b> (उसका खिंचाव) हर ग्रह के रास्ते को लगातार मोड़कर सूर्य के चारों ओर एक घेरा बना देता है, जिसे <b>कक्षा</b> कहते हैं।","sw.orb3":"दूर के ग्रहों का घेरा लंबा होता है और वे धीरे चलते हैं, क्योंकि दूरी पर सूर्य का खिंचाव कमज़ोर होता है। इसलिए उनके साल लंबे होते हैं।","sw.sky1":"अँधेरी रात में आपको बहुत से तारे दिखते हैं। {P} एक स्थिर चमकीले तारे जैसा दिखता है जो उनके बीच धीरे-धीरे खिसकता है।","sw.sky2":"तारे दूर के <b>सूर्य</b> हैं। पृथ्वी के घूमने से वे आकाश में घूमते दिखते हैं। <b>ध्रुव तारा</b> लगभग पृथ्वी की धुरी के ऊपर है, इसलिए वह लगभग स्थिर रहता है और उत्तर दिशा बताता है।","sw.sky3":"ग्रह खुद प्रकाश नहीं बनाते: हम उनसे टकराकर लौटा सूर्य का प्रकाश देखते हैं।","sw.moon1":"हमारा चंद्रमा 384 400 km दूर पृथ्वी का चक्कर लगाता है। चंद्रमा का प्रकाश हम तक केवल लगभग 1.3 सेकंड में पहुँचता है।","sw.moon2":"चंद्रमा पृथ्वी का एकमात्र प्राकृतिक <b>उपग्रह</b> है (जो किसी ग्रह का चक्कर लगाए)। उस पर न हवा है, न बहता पानी, और उसका खिंचाव पृथ्वी का लगभग 1/6 है।","sw.moon3":"ग्रहों से तुलना कीजिए:","sw.small1":"ग्रहों के अलावा सूर्य के पास बहुत से <b>छोटे पिंड</b> हैं। यहाँ बोर्ड {P} को भी दिखाता है, जो सूर्य से {a} AU दूर है।","sw.small2":"क्षुद्रग्रह चट्टानी टुकड़े हैं, ज़्यादातर मंगल और बृहस्पति के बीच। धूमकेतु बर्फ़ीले गोले हैं जिनकी सूर्य के पास चमकती पूँछ निकल आती है। <b>उल्का</b> (टूटता तारा) हमारी हवा में जलता एक कण है।","sw.mis1":"अंतरिक्ष एजेंसियाँ पृथ्वी के चारों ओर उपग्रह और दूसरे संसारों तक यान भेजती हैं, जैसे {P}, जो सूर्य से {a} AU दूर है।","sw.mis2":"रेडियो संदेश <b>प्रकाश की चाल</b> (हर सेकंड 3 लाख km) से चलते हैं। फिर भी अंतरिक्ष इतना बड़ा है कि संदेशों को ग्रहों तक पहुँचने में कई मिनट लगते हैं।","sw.mis3":"इसीलिए दूसरे ग्रह पर चलने वाले रोवर को जॉयस्टिक से सीधे नहीं चलाया जा सकता: हर आदेश मिनटों देर से पहुँचता है।","sw.gal1":"हमारा सूर्य <b>आकाशगंगा</b> (तारों का एक विशाल समूह) के कुछ सौ अरब तारों में से एक है।","sw.gal2":"<b>प्रकाश वर्ष</b> एक दूरी है: प्रकाश एक साल में जितनी दूर जाता है, लगभग 94.6 लाख करोड़ km। सबसे पास का तारा 4.2 प्रकाश वर्ष दूर है।","sw.gal3":"उसी मॉडल में सबसे पास का तारा लगभग {k} km दूर होगा।","sw.tryModel":"करके देखिए: ग्रह क्रमांक वाला स्लाइडर खिसकाइए और दाईं ओर के पैनल में मॉडल का आकार और दूरी बदलते देखिए।","sw.tryLight":"करके देखिए: ग्रह क्रमांक वाला स्लाइडर खिसकाइए और दाईं ओर के पैनल में सूर्य के प्रकाश का समय और साल की लंबाई बदलते देखिए।",
  "name":"सौर मंडल और रात का आकाश",
  "fsub":"प्रकाश हर सेकंड 300 000 km चलता है: 1 खगोलीय इकाई (सूर्य से पृथ्वी, 14.96 करोड़ km) में 499 s ≈ 8.3 मिनट लगते हैं; प्रकाश वर्ष वह दूरी है जो प्रकाश एक वर्ष में चलता है, 9.46 × 10¹² km",
  "idea":"सूर्य का गुरुत्व आठ ग्रहों, उनके चंद्रमाओं, बौने ग्रहों, क्षुद्रग्रहों और धूमकेतुओं को कक्षाओं में बाँधे रखता है। ग्रह आपस की दूरियों की तुलना में बहुत छोटे हैं, और तारे दूर के सूर्य हैं, इतने दूर कि उन्हें प्रकाश वर्ष में मापते हैं। हमारा सूर्य आकाशगंगा का एक तारा है।",
  "p.n":"सूर्य से ग्रह का क्रमांक","p.D":"मॉडल में सूर्य की गेंद का आकार",
  "ex.scale":"🏟️ खेल के मैदान पर पैमाना मॉडल","ex.orbits":"🪐 कक्षा में ग्रह","ex.sky":"✨ रात का आकाश और ध्रुव तारा","ex.moon":"🌙 हमारा चंद्रमा","ex.small":"☄️ क्षुद्रग्रह, धूमकेतु और उल्काएँ","ex.mission":"🛰️ उपग्रह और अंतरिक्ष मिशन","ex.galaxy":"🌌 आकाशगंगा और प्रकाश वर्ष",
  "pl":"बुध,शुक्र,पृथ्वी,मंगल,बृहस्पति,शनि,अरुण (यूरेनस),वरुण (नेपच्यून)",
  "v.dist":"सूर्य से दूरी","v.dia":"व्यास","v.year":"वहाँ एक वर्ष (पृथ्वी वर्ष)","v.lt":"सूर्य का प्रकाश लेता है","v.mod":"मॉडल (सूर्य = {D} cm): आकार · दूरी","v.prox":"मॉडल में निकटतम तारा",
  "u.mkm":"दस लाख km","u.d":"दिन","u.min":"मिनट",
  "t1":"{p} सूर्य से {a} खगोलीय इकाई ({km} दस लाख km) दूर है; सूर्य के प्रकाश को वहाँ पहुँचने में {lt} मिनट लगते हैं, और वहाँ एक वर्ष {T} पृथ्वी वर्ष का होता है। अगर सूर्य {D} cm की गेंद होता, तो {p} {m} m दूर {s} mm का दाना होता।",
  "t2.scale":"पैमाना मॉडल क्यों: अंतरिक्ष लगभग खाली है। सूर्य को फ़ुटबॉल (22 cm) मानें तो पृथ्वी 24 m दूर 2 mm का काली मिर्च का दाना है और वरुण 710 m दूर एक छोटा कंचा।",
  "t3.scale":"पूछिए: इसी मॉडल में निकटतम तारा, प्रॉक्सिमा सेंटॉरी (4.2 प्रकाश वर्ष), कहाँ होगा? (लगभग 6 300 km दूर, मोटे तौर पर भारत या अमेरिका की चौड़ाई जितना।)",
  "t4.scale":"परतें: सूर्य में एक गर्म क्रोड है जहाँ संलयन होता है, एक चमकती सतह और पतला बाहरी कोरोना। चट्टानी ग्रहों में भूपर्पटी, प्रावार और धातु का क्रोड होता है; विशाल ग्रह अधिकतर गैस और बर्फ़ के हैं।",
  "t2.orbits":"ग्रह परिक्रमा क्यों करते हैं: सूर्य का गुरुत्व हर ग्रह को अपनी ओर खींचता है, और ग्रह की बगल की ओर चाल उसे गिरने नहीं देती, इसलिए उसका पथ मुड़ता रहता है। यही खिंचाव चंद्रमाओं को ग्रहों के चारों ओर और आकाशगंगाओं को एक साथ बाँधे रखता है।",
  "t3.orbits":"पूछिए: वरुण को एक चक्कर में 165 वर्ष क्यों लगते हैं? (उसका पथ बहुत लंबा है और वह धीरे चलता है, क्योंकि दूर सूर्य का खिंचाव कमज़ोर है।)",
  "t4.orbits":"भीतरी चार ग्रह छोटे और चट्टानी हैं; बाहरी चार गैस और बर्फ़ के विशाल ग्रह हैं। प्लूटो वरुण के आगे एक बौना ग्रह है।",
  "t2.sky":"तारे दूर के सूर्य हैं। रात भर वे आकाश में घूमते दिखते हैं क्योंकि पृथ्वी घूर्णन करती है। ध्रुव तारा लगभग पृथ्वी की धुरी के ऊपर है, इसलिए वह लगभग स्थिर रहता है और उत्तर दिशा बताता है।",
  "t3.sky":"पूछिए: सप्तर्षि के सिरे के दो तारे अँधेरी रात में उत्तर दिशा खोजने में कैसे मदद करते हैं?",
  "t4.sky":"तारामंडल तारों के पैटर्न हैं जिनके नाम अलग-अलग संस्कृतियों ने रखे: ओरायन को भारत में मृग (मृगशिरा) कहते हैं; 27 नक्षत्र पंचांग में काम आते थे। ग्रह स्थिर चमकते तारों जैसे दिखते हैं जो इन पैटर्नों के बीच धीरे-धीरे खिसकते हैं।",
  "t2.moon":"चंद्रमा पृथ्वी का एकमात्र प्राकृतिक उपग्रह है: 384 400 km दूर (प्रकाश को 1.3 s लगते हैं), पृथ्वी की चौड़ाई का लगभग चौथाई, न हवा न तरल पानी। उसका गुरुत्व पृथ्वी का लगभग 1/6 है।",
  "t3.moon":"पूछिए: हमें चंद्रमा का एक ही चेहरा क्यों दिखता है? (वह अपनी धुरी पर उतने ही 27.3 दिन में घूमता है जितने में पृथ्वी की परिक्रमा करता है।)",
  "t4.moon":"क्रेटर टक्करों से बने हैं; हवा और वर्षा न होने से वे अरबों वर्ष टिके रहते हैं। अपोलो के अंतरिक्ष यात्री 1969–1972 में चंद्रमा पर चले; भारत का चंद्रयान-3 2023 में उसके दक्षिणी ध्रुव के पास उतरा।",
  "t2.small":"छोटे पिंड: क्षुद्रग्रह चट्टानी टुकड़े हैं, अधिकतर मंगल और बृहस्पति के बीच; धूमकेतु बर्फ़ीले हैं और सूर्य के पास चमकती पूँछ बनाते हैं; उल्का (टूटता तारा) हमारी हवा में जलता कण है, और ज़मीन तक पहुँचा टुकड़ा उल्कापिंड कहलाता है।",
  "t3.small":"पूछिए: धूमकेतु की पूँछ हमेशा सूर्य से दूर की ओर क्यों होती है, तब भी जब धूमकेतु दूर जा रहा हो? (सूर्य का प्रकाश और सौर पवन उसकी गैस और धूल को धकेलते हैं।)",
  "t4.small":"हैली धूमकेतु लगभग हर 76 वर्ष में लौटता है (अगली बार 2061)। उल्का वर्षा तब होती है जब पृथ्वी किसी धूमकेतु की धूल-पथ से गुज़रती है। अंतरिक्ष संस्थाएँ पृथ्वी के पास आने वाले क्षुद्रग्रहों पर नज़र रखती हैं।",
  "t2.mission":"कृत्रिम उपग्रह संचार, टीवी, मौसम, दिशा-निर्देशन (नाविक, जीपीएस) और मानचित्रण के लिए पृथ्वी की परिक्रमा करते हैं। नीचे वाले लगभग 90 मिनट में चक्कर लगाते हैं; 35 786 km ऊँचे भूस्थिर उपग्रह 24 घंटे लेते हैं और एक ही जगह के ऊपर रहते हैं।",
  "t3.mission":"पूछिए: मंगल पर चल रहे रोवर तक रेडियो आदेश पहुँचने में कई मिनट क्यों लगते हैं? क्या उसे जॉयस्टिक से चला सकते हैं?",
  "t4.mission":"इसरो का मंगलयान पहले ही प्रयास में मंगल पहुँचा (2014), चंद्रयान-3 चंद्रमा पर उतरा (2023) और आदित्य-एल1 सूर्य का अध्ययन करता है। नासा के वॉयेजर यान, 1977 में छोड़े गए, अब ग्रहों से बहुत आगे हैं।",
  "t2.galaxy":"सूर्य आकाशगंगा के कुछ सौ अरब तारों में से एक है; यह लगभग 100 000 प्रकाश वर्ष चौड़ी सर्पिल मंदाकिनी है। सूर्य केंद्र से लगभग 26 000 प्रकाश वर्ष दूर है और उसका एक चक्कर लगभग 23 करोड़ वर्ष में पूरा करता है। गुरुत्व आकाशगंगा को बाँधे रखता है।",
  "t3.galaxy":"पूछिए: प्रकाश वर्ष समय है या दूरी? यह कितने km है? (दूरी: 9.46 × 10¹² km।)",
  "t4.galaxy":"अँधेरी रात में आकाशगंगा आकाश में एक धुंधली पट्टी दिखती है: हम उसकी तश्तरी के साथ-साथ देख रहे हैं। अरबों और मंदाकिनियाँ हैं; 25 लाख प्रकाश वर्ष दूर देवयानी (एंड्रोमेडा) नंगी आँखों से दिखती है।",
  "q1":"बोर्ड पर: {p} सूर्य से {a} खगोलीय इकाई दूर है। सूर्य के प्रकाश को वहाँ पहुँचने में कितना समय लगता है? अगर मॉडल में सूर्य {D} cm की गेंद है, तो {p} कितनी दूर और कितना बड़ा होगा?",
  "s1b":"मॉडल दूरी = {a} × 14.96 करोड़ km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"मॉडल आकार = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} मिनट; {m} m दूर {s} mm का दाना",
  "q2":"एक तारा {L} प्रकाश वर्ष दूर है। यह कितने km है?",
  "q3":"{p} पर एक वर्ष {T} पृथ्वी वर्ष का होता है। यह पृथ्वी के कितने दिन हैं?",
  "s3a":"दिन = वर्ष × 365.25","a3":"लगभग {d} दिन",
  "q4":"रेडियो तरंगें 300 000 km/s से चलती हैं। {d} km दूर {o} से संकेत आने में कितना समय लगेगा?",
  "o.moon":"चंद्रमा","o.geo":"एक भूस्थिर उपग्रह","o.mars":"सबसे पास के समय मंगल","o.sun":"सूर्य",
  "c.full":"पूरा मंडल, दूरियाँ पैमाने पर","c.inner":"भीतरी ग्रह (बड़ा करके)","c.size":"आकार पैमाने पर (सूर्य किनारे पर)","c.model":"सूर्य = {D} cm की गेंद","c.comp":"दूरियाँ सिकोड़ी गईं",
  "c.grav":"गुरुत्व","c.pole":"ध्रुव तारा","c.dipper":"सप्तर्षि","c.orion":"मृग (ओरायन)","c.wander":"ग्रह","c.north":"उत्तर","c.moon2":"क्रेटर, हवा नहीं","c.em":"पृथ्वी और चंद्रमा पैमाने पर",
  "c.moonfacts":"एक परिक्रमा 27.3 दिन · गुरुत्व 1/6","c.belt":"क्षुद्रग्रह पट्टी","c.comet":"धूमकेतु","c.meteor":"उल्काएँ","c.leo":"निचली कक्षा ~90 मिनट","c.geo":"भूस्थिर: 24 घंटे",
  "c.probe":"चंद्रमा की ओर यान","c.signal":"संकेत पृथ्वी → {p}: ≥ {m} मिनट","c.you":"सूर्य यहाँ है","c.ly":"100 000 प्रकाश वर्ष","c.milky":"आकाशगंगा: 100 000 प्रकाश वर्ष","c.scale":"पैमाने पर नहीं"
 },
 te:{
   "sw.light":"కాంతి 1 AU (సూర్యుని నుంచి భూమికి దూరం, 14.96 కోట్ల km) దూరాన్ని సుమారు 8.3 నిమిషాల్లో దాటుతుంది. {P} సూర్యుని నుంచి {a} AU దూరంలో ఉంది, కాబట్టి సూర్యకాంతి అక్కడికి చేరడానికి {a} × 8.3 ≈ <b>{lt} నిమిషాలు</b> పడుతుంది.","sw.model":"సూర్యుడిని {D} cm బంతిలా చిన్నది చేయండి (cm: సెంటీమీటర్లు). అప్పుడు {P} సుమారు <b>{m} m</b> దూరంలో ఉన్న <b>{s} mm</b> చిన్న పూస (mm: మిల్లీమీటర్లు).","sw.year1":"{P} గ్రహం మీద ఒక సంవత్సరం (సూర్యుని చుట్టూ ఒక ప్రదక్షిణ) {T} భూ సంవత్సరం ఉంటుంది, అంటే {dd} రోజులు.","sw.yearN":"{P} గ్రహం మీద ఒక సంవత్సరం (సూర్యుని చుట్టూ ఒక ప్రదక్షిణ) {T} భూ సంవత్సరాలు ఉంటుంది, అంటే {dd} రోజులు.","sw.scale1":"మీరు ఆట మైదానంలో సౌర కుటుంబం నమూనా తయారుచేస్తారు. సూర్యుడు {D} cm వెడల్పు ఉన్న బంతి; మీరు చూస్తున్నది గ్రహం సంఖ్య {n}: {P}.","sw.scale2":"అంతరిక్షం చాలావరకు <b>ఖాళీ</b>: గ్రహాలు చాలా చిన్నవి, వాటి మధ్య దూరాలు చాలా పెద్దవి.","sw.scale3":"ఈ నమూనాలో, (సూర్యుని తర్వాత) అతి దగ్గరి నక్షత్రం కూడా సుమారు {k} km దూరంలో ఉంటుంది!","sw.orb1":"{P} సూర్యుని నుంచి గ్రహం సంఖ్య {n}, {a} AU దూరంలో ఉంది (AU: సూర్యుని నుంచి భూమికి దూరం, 14.96 కోట్ల km).","sw.orb2":"సూర్యుని <b>గురుత్వం</b> (దాని ఆకర్షణ) ప్రతి గ్రహం మార్గాన్ని నిరంతరం వంచుతూ సూర్యుని చుట్టూ ఒక వలయంగా చేస్తుంది, దాన్నే <b>కక్ష్య</b> అంటారు.","sw.orb3":"దూరపు గ్రహాల వలయం పొడవైనది, అవి నెమ్మదిగా కదులుతాయి, ఎందుకంటే దూరంలో సూర్యుని ఆకర్షణ బలహీనం. కాబట్టి వాటి సంవత్సరాలు పొడవైనవి.","sw.sky1":"చీకటి రాత్రి మీకు చాలా నక్షత్రాలు కనిపిస్తాయి. {P} మిణుకుమనని ప్రకాశవంతమైన నక్షత్రంలా కనిపిస్తుంది, అది వాటి మధ్య నెమ్మదిగా కదులుతుంది.","sw.sky2":"నక్షత్రాలు దూరపు <b>సూర్యులు</b>. భూమి తిరగడం వల్ల అవి ఆకాశంలో తిరుగుతున్నట్టు కనిపిస్తాయి. <b>ధ్రువ నక్షత్రం</b> దాదాపు భూమి అక్షం పైన ఉంటుంది, కాబట్టి దాదాపు కదలకుండా ఉండి ఉత్తర దిశను చూపుతుంది.","sw.sky3":"గ్రహాలు సొంతంగా కాంతిని ఇవ్వవు: వాటిపై పడి తిరిగి వచ్చే సూర్యకాంతిని మనం చూస్తాం.","sw.moon1":"మన చంద్రుడు 384 400 km దూరంలో భూమి చుట్టూ తిరుగుతాడు. చంద్రుని నుంచి కాంతి మనకు సుమారు 1.3 సెకన్లలోనే చేరుతుంది.","sw.moon2":"చంద్రుడు భూమికి ఉన్న ఏకైక సహజ <b>ఉపగ్రహం</b> (ఒక గ్రహం చుట్టూ తిరిగేది). అక్కడ గాలి లేదు, ద్రవ నీరు లేదు, అతని ఆకర్షణ భూమి ఆకర్షణలో సుమారు 1/6.","sw.moon3":"గ్రహాలతో పోల్చండి:","sw.small1":"గ్రహాలతో పాటు సూర్యుని చుట్టూ చాలా <b>చిన్న వస్తువులు</b> ఉన్నాయి. ఇక్కడ బోర్డు {P} గ్రహాన్ని కూడా చూపుతోంది; అది సూర్యుని నుంచి {a} AU దూరంలో ఉంది.","sw.small2":"గ్రహశకలాలు రాతి ముక్కలు, చాలావరకు అంగారకుడు, బృహస్పతి మధ్య ఉంటాయి. తోకచుక్కలు మంచు బంతులు, సూర్యుని దగ్గర వాటికి మెరిసే తోకలు పెరుగుతాయి. <b>ఉల్క</b> (రాలే నక్షత్రం) మన గాలిలో మండిపోయే చిన్న కణం.","sw.mis1":"అంతరిక్ష సంస్థలు భూమి చుట్టూ ఉపగ్రహాలను, ఇతర లోకాలకు అన్వేషక నౌకలను పంపుతాయి; ఉదాహరణకు {P}, అది సూర్యుని నుంచి {a} AU దూరంలో ఉంది.","sw.mis2":"రేడియో సందేశాలు <b>కాంతి వేగంతో</b> (ప్రతి సెకనుకు 3 లక్షల km) ప్రయాణిస్తాయి. అయినా అంతరిక్షం ఎంత పెద్దదంటే సందేశాలు గ్రహాలను చేరడానికి నిమిషాలు పడతాయి.","sw.mis3":"అందుకే వేరే గ్రహంపై ఉన్న రోవర్‌ను జాయ్‌స్టిక్‌తో ప్రత్యక్షంగా నడపలేం: ప్రతి ఆదేశం నిమిషాలు ఆలస్యంగా చేరుతుంది.","sw.gal1":"మన సూర్యుడు <b>పాలపుంత</b> గెలాక్సీ (నక్షత్రాల భారీ గుంపు) లోని కొన్ని వందల బిలియన్ల నక్షత్రాల్లో ఒకటి.","sw.gal2":"<b>కాంతి సంవత్సరం</b> ఒక దూరం: కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరం, సుమారు 9.46 లక్షల కోట్ల km. అతి దగ్గరి నక్షత్రం 4.2 కాంతి సంవత్సరాల దూరంలో ఉంది.","sw.gal3":"అదే నమూనాలో అతి దగ్గరి నక్షత్రం సుమారు {k} km దూరంలో ఉంటుంది.","sw.tryModel":"ప్రయత్నించండి: గ్రహం సంఖ్య స్లైడర్‌ను కదిలించి, కుడి వైపు ప్యానెల్‌లో నమూనా పరిమాణం, దూరం మారడం చూడండి.","sw.tryLight":"ప్రయత్నించండి: గ్రహం సంఖ్య స్లైడర్‌ను కదిలించి, కుడి వైపు ప్యానెల్‌లో సూర్యకాంతి సమయం, సంవత్సరం నిడివి మారడం చూడండి.",
  "name":"సౌర కుటుంబం, రాత్రి ఆకాశం",
  "fsub":"కాంతి ప్రతి సెకనుకు 300 000 km ప్రయాణిస్తుంది: 1 ఖగోళ ప్రమాణం (సూర్యుని నుండి భూమి, 14.96 కోట్ల km) కు 499 s ≈ 8.3 నిమిషాలు; కాంతి సంవత్సరం అంటే కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరం, 9.46 × 10¹² km",
  "idea":"సూర్యుని గురుత్వం ఎనిమిది గ్రహాలను, వాటి ఉపగ్రహాలను, మరుగుజ్జు గ్రహాలను, గ్రహశకలాలను, తోకచుక్కలను కక్ష్యల్లో పట్టి ఉంచుతుంది. గ్రహాల మధ్య దూరాలతో పోలిస్తే గ్రహాలు చాలా చిన్నవి; నక్షత్రాలు దూరపు సూర్యులు, ఎంత దూరమంటే వాటిని కాంతి సంవత్సరాల్లో కొలుస్తాం. మన సూర్యుడు పాలపుంతలోని ఒక నక్షత్రం.",
  "p.n":"సూర్యుని నుండి గ్రహం సంఖ్య","p.D":"నమూనాలో సూర్యుని బంతి పరిమాణం",
  "ex.scale":"🏟️ ఆట మైదానంలో స్కేలు నమూనా","ex.orbits":"🪐 కక్ష్యల్లో గ్రహాలు","ex.sky":"✨ రాత్రి ఆకాశం, ధ్రువ నక్షత్రం","ex.moon":"🌙 మన చంద్రుడు","ex.small":"☄️ గ్రహశకలాలు, తోకచుక్కలు, ఉల్కలు","ex.mission":"🛰️ ఉపగ్రహాలు, అంతరిక్ష యాత్రలు","ex.galaxy":"🌌 పాలపుంత, కాంతి సంవత్సరాలు",
  "pl":"బుధుడు,శుక్రుడు,భూమి,అంగారకుడు,బృహస్పతి,శని,యురేనస్,నెప్ట్యూన్",
  "v.dist":"సూర్యుని నుండి దూరం","v.dia":"వ్యాసం","v.year":"అక్కడ ఒక సంవత్సరం (భూమి సంవత్సరాలు)","v.lt":"సూర్యకాంతికి పట్టే సమయం","v.mod":"నమూనా (సూర్యుడు = {D} cm): పరిమాణం · దూరం","v.prox":"నమూనాలో దగ్గరి నక్షత్రం",
  "u.mkm":"మిలియన్ km","u.d":"రోజులు","u.min":"నిమిషాలు",
  "t1":"{p} సూర్యుని నుండి {a} ఖగోళ ప్రమాణాలు ({km} మిలియన్ km) దూరం; సూర్యకాంతి అక్కడికి చేరడానికి {lt} నిమిషాలు, అక్కడ ఒక సంవత్సరం {T} భూమి సంవత్సరాలు. సూర్యుడు {D} cm బంతి అయితే, {p} {m} m దూరంలో {s} mm పూస.",
  "t2.scale":"స్కేలు నమూనా ఎందుకు: అంతరిక్షం దాదాపు ఖాళీ. సూర్యుడిని ఫుట్‌బాల్ (22 cm) అనుకుంటే భూమి 24 m దూరంలో 2 mm మిరియం గింజ, నెప్ట్యూన్ 710 m దూరంలో చిన్న గోళీ.",
  "t3.scale":"అడగండి: ఇదే నమూనాలో దగ్గరి నక్షత్రం ప్రాక్సిమా సెంటారీ (4.2 కాంతి సంవత్సరాలు) ఎక్కడ ఉంటుంది? (సుమారు 6 300 km దూరం, దాదాపు భారతదేశం లేదా అమెరికా వెడల్పు.)",
  "t4.scale":"పొరలు: సూర్యునిలో సంలీనం జరిగే వేడి కేంద్రకం, వెలిగే ఉపరితలం, పలుచని బయటి కరోనా ఉంటాయి. శిలా గ్రహాలకు భూపటలం, ప్రావారం, లోహపు కేంద్రకం; పెద్ద గ్రహాలు ఎక్కువగా వాయువు, మంచు.",
  "t2.orbits":"గ్రహాలు ఎందుకు తిరుగుతాయి: సూర్యుని గురుత్వం ప్రతి గ్రహాన్ని తన వైపు లాగుతుంది, గ్రహం పక్కకు కదిలే వేగం దాన్ని పడిపోనివ్వదు, కాబట్టి దాని మార్గం వంగుతూ ఉంటుంది. ఇదే ఆకర్షణ ఉపగ్రహాలను గ్రహాల చుట్టూ, గెలాక్సీలను ఒక్కటిగా ఉంచుతుంది.",
  "t3.orbits":"అడగండి: నెప్ట్యూన్ ఒక చుట్టుకు 165 ఏళ్లు ఎందుకు తీసుకుంటుంది? (దాని మార్గం చాలా పొడవు, అది నెమ్మదిగా కదులుతుంది, ఎందుకంటే దూరంలో సూర్యుని ఆకర్షణ బలహీనం.)",
  "t4.orbits":"లోపలి నాలుగు గ్రహాలు చిన్నవి, శిలామయం; బయటి నాలుగు వాయువు, మంచుతో చేసిన పెద్ద గ్రహాలు. ప్లూటో నెప్ట్యూన్ అవతల ఉన్న మరుగుజ్జు గ్రహం.",
  "t2.sky":"నక్షత్రాలు దూరపు సూర్యులు. భూమి తిరుగుతుండటం వల్ల రాత్రంతా అవి ఆకాశంలో తిరుగుతున్నట్లు కనిపిస్తాయి. ధ్రువ నక్షత్రం దాదాపు భూమి అక్షం పైనే ఉంటుంది, కాబట్టి దాదాపు కదలకుండా ఉత్తర దిక్కును చూపిస్తుంది.",
  "t3.sky":"అడగండి: సప్తర్షి మండలం చివరి రెండు నక్షత్రాలు చీకటి రాత్రిలో ఉత్తర దిక్కు కనుక్కోవడానికి ఎలా సహాయపడతాయి?",
  "t4.sky":"నక్షత్ర రాశులు వేర్వేరు సంస్కృతులు పేర్లు పెట్టిన నక్షత్ర ఆకృతులు: ఓరియన్‌ను భారతదేశంలో మృగశిర అంటారు; 27 నక్షత్రాలను పంచాంగానికి వాడేవారు. గ్రహాలు మిణుకుమనని ప్రకాశవంతమైన నక్షత్రాల్లా కనిపిస్తూ ఈ ఆకృతుల మధ్య నెమ్మదిగా కదులుతాయి.",
  "t2.moon":"చంద్రుడు భూమికి ఉన్న ఏకైక సహజ ఉపగ్రహం: 384 400 km దూరం (కాంతికి 1.3 s), భూమి వెడల్పులో సుమారు నాలుగో వంతు, గాలి, ద్రవ నీరు లేవు. అతని గురుత్వం భూమిలో సుమారు 1/6.",
  "t3.moon":"అడగండి: చంద్రుని ఒకే ముఖం మనకు ఎప్పుడూ ఎందుకు కనిపిస్తుంది? (భూమి చుట్టూ తిరగడానికి పట్టే 27.3 రోజుల్లోనే అతను తన చుట్టూ ఒకసారి తిరుగుతాడు.)",
  "t4.moon":"బిలాలు ఢీకొనడం వల్ల ఏర్పడ్డాయి; గాలి, వాన లేనందున అవి వందల కోట్ల ఏళ్లు ఉంటాయి. అపోలో వ్యోమగాములు 1969–1972లో చంద్రునిపై నడిచారు; భారతదేశ చంద్రయాన్-3 2023లో దక్షిణ ధ్రువం దగ్గర దిగింది.",
  "t2.small":"చిన్న వస్తువులు: గ్రహశకలాలు శిలా ముక్కలు, ఎక్కువగా అంగారకుడు, బృహస్పతి మధ్య; తోకచుక్కలు మంచుతో ఉండి సూర్యుని దగ్గర వెలిగే తోకలు పెంచుతాయి; ఉల్క (రాలే నక్షత్రం) మన గాలిలో మండే రేణువు, నేలను చేరిన ముక్క ఉల్కాశిల.",
  "t3.small":"అడగండి: తోకచుక్క దూరంగా వెళ్తున్నా దాని తోక ఎప్పుడూ సూర్యునికి వ్యతిరేక దిశలో ఎందుకు ఉంటుంది? (సూర్యకాంతి, సౌర పవనం దాని వాయువు, ధూళిని నెడతాయి.)",
  "t4.small":"హేలీ తోకచుక్క సుమారు 76 ఏళ్లకు ఒకసారి తిరిగి వస్తుంది (తర్వాత 2061లో). భూమి ఒక తోకచుక్క ధూళి దారిని దాటినప్పుడు ఉల్కాపాతం జరుగుతుంది. భూమికి దగ్గరగా వచ్చే గ్రహశకలాలను అంతరిక్ష సంస్థలు గమనిస్తాయి.",
  "t2.mission":"కృత్రిమ ఉపగ్రహాలు సమాచారం, టీవీ, వాతావరణం, దిశానిర్దేశం (నావిక్, జీపీఎస్), పటాల తయారీ కోసం భూమి చుట్టూ తిరుగుతాయి. తక్కువ ఎత్తులోవి సుమారు 90 నిమిషాల్లో ఒక చుట్టు; 35 786 km ఎత్తులోని భూస్థిర ఉపగ్రహాలు 24 గంటలు తీసుకుని ఒకే చోటు పైన ఉంటాయి.",
  "t3.mission":"అడగండి: అంగారకునిపై రోవర్‌కు రేడియో ఆదేశం చేరడానికి కొన్ని నిమిషాలు ఎందుకు? దాన్ని జాయ్‌స్టిక్‌తో నడపగలమా?",
  "t4.mission":"ఇస్రో మంగళయాన్ మొదటి ప్రయత్నంలోనే అంగారకుని చేరింది (2014), చంద్రయాన్-3 చంద్రునిపై దిగింది (2023), ఆదిత్య-ఎల్1 సూర్యుని అధ్యయనం చేస్తుంది. 1977లో ప్రయోగించిన నాసా వాయేజర్ నౌకలు ఇప్పుడు గ్రహాలకు చాలా అవతల ఉన్నాయి.",
  "t2.galaxy":"సూర్యుడు పాలపుంతలోని కొన్ని వందల బిలియన్ల నక్షత్రాల్లో ఒకటి; ఇది సుమారు 100 000 కాంతి సంవత్సరాల వెడల్పున్న సర్పిలాకార గెలాక్సీ. సూర్యుడు కేంద్రం నుండి సుమారు 26 000 కాంతి సంవత్సరాల దూరంలో ఉండి ఒక చుట్టుకు సుమారు 23 కోట్ల ఏళ్లు తీసుకుంటాడు. గురుత్వం గెలాక్సీని కలిపి ఉంచుతుంది.",
  "t3.galaxy":"అడగండి: కాంతి సంవత్సరం కాలమా, దూరమా? అది ఎన్ని km? (దూరం: 9.46 × 10¹² km.)",
  "t4.galaxy":"చీకటి రాత్రిలో పాలపుంత ఆకాశంలో మసక పట్టీలా కనిపిస్తుంది: మనం దాని పళ్లెం వెంబడి చూస్తున్నాం. ఇంకా వందల కోట్ల గెలాక్సీలు ఉన్నాయి; 25 లక్షల కాంతి సంవత్సరాల దూరంలోని ఆండ్రోమెడా కంటికే కనిపిస్తుంది.",
  "q1":"బోర్డుపై: {p} సూర్యుని నుండి {a} ఖగోళ ప్రమాణాల దూరం. సూర్యకాంతి అక్కడికి ఎంత సమయంలో చేరుతుంది? సూర్యుడు {D} cm బంతిగా ఉన్న నమూనాలో {p} ఎంత దూరం, ఎంత పెద్దది?",
  "s1b":"నమూనా దూరం = {a} × 14.96 కోట్ల km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"నమూనా పరిమాణం = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} నిమిషాలు; {m} m దూరంలో {s} mm పూస",
  "q2":"ఒక నక్షత్రం {L} కాంతి సంవత్సరాల దూరంలో ఉంది. అది ఎన్ని km?",
  "q3":"{p} పై ఒక సంవత్సరం {T} భూమి సంవత్సరాలు. అది ఎన్ని భూమి రోజులు?",
  "s3a":"రోజులు = సంవత్సరాలు × 365.25","a3":"సుమారు {d} రోజులు",
  "q4":"రేడియో తరంగాలు 300 000 km/s వేగంతో వెళ్తాయి. {d} km దూరంలోని {o} నుండి సంకేతం రావడానికి ఎంత సమయం?",
  "o.moon":"చంద్రుడు","o.geo":"భూస్థిర ఉపగ్రహం","o.mars":"అతి దగ్గరగా ఉన్నప్పుడు అంగారకుడు","o.sun":"సూర్యుడు",
  "c.full":"మొత్తం కుటుంబం, దూరాలు స్కేలు ప్రకారం","c.inner":"లోపలి గ్రహాలు (పెద్దగా)","c.size":"పరిమాణాలు స్కేలు ప్రకారం (అంచున సూర్యుడు)","c.model":"సూర్యుడు = {D} cm బంతి","c.comp":"దూరాలు కుదించబడ్డాయి",
  "c.grav":"గురుత్వం","c.pole":"ధ్రువ నక్షత్రం","c.dipper":"సప్తర్షి మండలం","c.orion":"మృగశిర","c.wander":"గ్రహం","c.north":"ఉత్తరం","c.moon2":"బిలాలు, గాలి లేదు","c.em":"భూమి, చంద్రుడు స్కేలు ప్రకారం",
  "c.moonfacts":"ఒక చుట్టు 27.3 రోజులు · గురుత్వం 1/6","c.belt":"గ్రహశకలాల పట్టీ","c.comet":"తోకచుక్క","c.meteor":"ఉల్కలు","c.leo":"తక్కువ కక్ష్య ~90 నిమిషాలు","c.geo":"భూస్థిర: 24 గంటలు",
  "c.probe":"చంద్రుని వైపు నౌక","c.signal":"సంకేతం భూమి → {p}: ≥ {m} నిమిషాలు","c.you":"సూర్యుడు ఇక్కడ","c.ly":"100 000 కాంతి సంవత్సరాలు","c.milky":"పాలపుంత: 100 000 కాంతి సంవత్సరాలు","c.scale":"స్కేలు ప్రకారం కాదు"
 },
 ta:{
   "sw.light":"ஒளி 1 AU (சூரியன்–பூமி தூரம், 14.96 கோடி km) தூரத்தைச் சுமார் 8.3 நிமிடங்களில் கடக்கிறது. {P} சூரியனிலிருந்து {a} AU தொலைவில் உள்ளது, எனவே சூரிய ஒளி அங்கே சென்றடைய {a} × 8.3 ≈ <b>{lt} நிமிடங்கள்</b> ஆகும்.","sw.model":"சூரியனை {D} cm பந்தாகச் சுருக்குங்கள் (cm: சென்டிமீட்டர்). அப்போது {P} சுமார் <b>{m} m</b> தொலைவில் உள்ள <b>{s} mm</b> சிறிய மணி (mm: மில்லிமீட்டர்).","sw.year1":"{P} கோளில் ஓர் ஆண்டு (சூரியனைச் சுற்றும் ஒரு சுற்று) {T} பூமி ஆண்டு நீடிக்கிறது, அதாவது {dd} நாட்கள்.","sw.yearN":"{P} கோளில் ஓர் ஆண்டு (சூரியனைச் சுற்றும் ஒரு சுற்று) {T} பூமி ஆண்டுகள் நீடிக்கிறது, அதாவது {dd} நாட்கள்.","sw.scale1":"விளையாட்டு மைதானத்தில் சூரியக் குடும்பத்தின் மாதிரியை உருவாக்குகிறீர்கள். சூரியன் {D} cm அகலமுள்ள பந்து; நீங்கள் பார்ப்பது கோள் எண் {n}: {P}.","sw.scale2":"விண்வெளி பெரும்பாலும் <b>வெறுமை</b>: கோள்கள் மிகச் சிறியவை, அவற்றுக்கு இடையிலான இடைவெளிகள் மிகப் பெரியவை.","sw.scale3":"இந்த மாதிரியில், (சூரியனுக்கு அடுத்த) மிக அருகிலுள்ள விண்மீன் கூடச் சுமார் {k} km தொலைவில் இருக்கும்!","sw.orb1":"{P} சூரியனிலிருந்து கோள் எண் {n}, {a} AU தொலைவில் உள்ளது (AU: சூரியன்–பூமி தூரம், 14.96 கோடி km).","sw.orb2":"சூரியனின் <b>ஈர்ப்பு</b> (அதன் இழுப்பு) ஒவ்வொரு கோளின் பாதையையும் தொடர்ந்து வளைத்துச் சூரியனைச் சுற்றும் வளையமாக்குகிறது; அதுவே <b>சுற்றுப்பாதை</b>.","sw.orb3":"தொலைவான கோள்களின் வளையம் நீளமானது, அவை மெதுவாக நகர்கின்றன, ஏனெனில் தொலைவில் சூரியனின் இழுப்பு பலவீனம். எனவே அவற்றின் ஆண்டுகள் நீளமானவை.","sw.sky1":"இருண்ட இரவில் பல விண்மீன்களைப் பார்க்கிறீர்கள். {P} மினுங்காத ஒளிரும் விண்மீன் போலத் தெரிகிறது, அது அவற்றுக்கு இடையே மெதுவாக நகர்கிறது.","sw.sky2":"விண்மீன்கள் தொலைதூரச் <b>சூரியன்கள்</b>. பூமி சுழல்வதால் அவை வானில் சுற்றுவது போலத் தெரிகின்றன. <b>துருவ விண்மீன்</b> ஏறக்குறையப் பூமியின் அச்சுக்கு மேலே உள்ளது, எனவே அது ஏறக்குறைய அசையாமல் இருந்து வடக்கைக் காட்டுகிறது.","sw.sky3":"கோள்கள் தாமாக ஒளி தருவதில்லை: அவற்றில் பட்டுத் திரும்பும் சூரிய ஒளியைத்தான் பார்க்கிறோம்.","sw.moon1":"நம் நிலா 384 400 km தொலைவில் பூமியைச் சுற்றுகிறது. நிலாவிலிருந்து ஒளி நம்மைச் சுமார் 1.3 விநாடிகளில் அடைகிறது.","sw.moon2":"நிலா பூமியின் ஒரே இயற்கைத் <b>துணைக்கோள்</b> (ஒரு கோளைச் சுற்றி வருவது). அதில் காற்று இல்லை, திரவ நீர் இல்லை, அதன் ஈர்ப்பு பூமியின் ஈர்ப்பில் சுமார் 1/6.","sw.moon3":"கோள்களோடு ஒப்பிடுங்கள்:","sw.small1":"கோள்களைத் தவிரச் சூரியனுக்குப் பல <b>சிறு பொருட்கள்</b> உள்ளன. இங்கே பலகை {P} கோளையும் காட்டுகிறது; அது சூரியனிலிருந்து {a} AU தொலைவில் உள்ளது.","sw.small2":"சிறுகோள்கள் பாறைத் துண்டுகள், பெரும்பாலானவை செவ்வாய்க்கும் வியாழனுக்கும் இடையே உள்ளன. வால்விண்மீன்கள் பனிப் பந்துகள், சூரியன் அருகே அவற்றுக்கு ஒளிரும் வால்கள் வளர்கின்றன. <b>எரிகல்</b> (விழும் நட்சத்திரம்) நம் காற்றில் எரிந்துபோகும் சிறு துகள்.","sw.mis1":"விண்வெளி நிறுவனங்கள் பூமியைச் சுற்றித் துணைக்கோள்களையும் பிற உலகங்களுக்கு ஆய்வுக் கலங்களையும் அனுப்புகின்றன; உதாரணமாக {P}, அது சூரியனிலிருந்து {a} AU தொலைவில் உள்ளது.","sw.mis2":"வானொலிச் செய்திகள் <b>ஒளியின் வேகத்தில்</b> (ஒவ்வொரு விநாடிக்கும் 3 லட்சம் km) பயணிக்கின்றன. இருந்தாலும் விண்வெளி மிகப் பெரியது, எனவே செய்திகள் கோள்களை அடையப் பல நிமிடங்கள் ஆகின்றன.","sw.mis3":"அதனால்தான் வேறு கோளில் உள்ள ஊர்தியை ஜாய்ஸ்டிக் மூலம் நேரடியாக ஓட்ட முடியாது: ஒவ்வொரு கட்டளையும் நிமிடங்கள் தாமதமாக வந்து சேர்கிறது.","sw.gal1":"நம் சூரியன் <b>பால்வழி</b> விண்மீன் திரளில் (விண்மீன்களின் பெரும் கூட்டம்) உள்ள சில நூறு பில்லியன் விண்மீன்களில் ஒன்று.","sw.gal2":"<b>ஒளியாண்டு</b> என்பது ஒரு தூரம்: ஒளி ஓர் ஆண்டில் செல்லும் தூரம், சுமார் 9.46 லட்சம் கோடி km. மிக அருகிலுள்ள விண்மீன் 4.2 ஒளியாண்டுகள் தொலைவில் உள்ளது.","sw.gal3":"அதே மாதிரியில், மிக அருகிலுள்ள விண்மீன் சுமார் {k} km தொலைவில் இருக்கும்.","sw.tryModel":"முயன்று பாருங்கள்: கோள் எண் நகர்த்தியை நகர்த்தி, வலப்பக்கப் பலகத்தில் மாதிரியின் அளவும் தூரமும் மாறுவதைப் பாருங்கள்.","sw.tryLight":"முயன்று பாருங்கள்: கோள் எண் நகர்த்தியை நகர்த்தி, வலப்பக்கப் பலகத்தில் சூரிய ஒளி நேரமும் ஆண்டின் நீளமும் மாறுவதைப் பாருங்கள்.",
  "name":"சூரியக் குடும்பமும் இரவு வானமும்",
  "fsub":"ஒளி ஒவ்வொரு வினாடியும் 300 000 km செல்கிறது: 1 வானியல் அலகு (சூரியன்–பூமி, 14.96 கோடி km) கடக்க 499 s ≈ 8.3 நிமிடம்; ஒளியாண்டு என்பது ஒளி ஓர் ஆண்டில் செல்லும் தொலைவு, 9.46 × 10¹² km",
  "idea":"சூரியனின் ஈர்ப்பு எட்டுக் கோள்கள், அவற்றின் நிலாக்கள், குறுங்கோள்கள், சிறுகோள்கள், வால்விண்மீன்கள் ஆகியவற்றைச் சுற்றுப்பாதைகளில் பிடித்து வைக்கிறது. கோள்களுக்கு இடையிலான இடைவெளியோடு ஒப்பிட்டால் கோள்கள் மிகச் சிறியவை; விண்மீன்கள் தொலைதூரச் சூரியன்கள், அவ்வளவு தொலைவு என்பதால் ஒளியாண்டுகளில் அளக்கிறோம். நம் சூரியன் பால்வழி விண்மீன் திரளில் ஒரு விண்மீன்.",
  "p.n":"சூரியனிலிருந்து கோளின் எண்","p.D":"மாதிரியில் சூரியப் பந்தின் அளவு",
  "ex.scale":"🏟️ விளையாட்டு மைதானத்தில் அளவு மாதிரி","ex.orbits":"🪐 சுற்றுப்பாதையில் கோள்கள்","ex.sky":"✨ இரவு வானம், துருவ விண்மீன்","ex.moon":"🌙 நம் நிலா","ex.small":"☄️ சிறுகோள்கள், வால்விண்மீன்கள், எரிகற்கள்","ex.mission":"🛰️ செயற்கைக்கோள்களும் விண்வெளிப் பயணங்களும்","ex.galaxy":"🌌 பால்வழியும் ஒளியாண்டுகளும்",
  "pl":"புதன்,வெள்ளி,பூமி,செவ்வாய்,வியாழன்,சனி,யுரேனஸ்,நெப்டியூன்",
  "v.dist":"சூரியனிலிருந்து தொலைவு","v.dia":"விட்டம்","v.year":"அங்கே ஓர் ஆண்டு (பூமி ஆண்டுகள்)","v.lt":"சூரிய ஒளிக்கு ஆகும் நேரம்","v.mod":"மாதிரி (சூரியன் = {D} cm): அளவு · தொலைவு","v.prox":"மாதிரியில் அருகிலுள்ள விண்மீன்",
  "u.mkm":"மில்லியன் km","u.d":"நாள்","u.min":"நிமிடம்",
  "t1":"{p} சூரியனிலிருந்து {a} வானியல் அலகு ({km} மில்லியன் km) தொலைவில் உள்ளது; சூரிய ஒளி அங்கே செல்ல {lt} நிமிடம், அங்கே ஓர் ஆண்டு {T} பூமி ஆண்டுகள். சூரியன் {D} cm பந்தாக இருந்தால், {p} {m} m தொலைவில் {s} mm மணி.",
  "t2.scale":"அளவு மாதிரி ஏன்: விண்வெளி பெரும்பாலும் வெறுமை. சூரியனைக் கால்பந்தாக (22 cm) எடுத்தால், பூமி 24 m தொலைவில் 2 mm மிளகு, நெப்டியூன் 710 m தொலைவில் சிறிய கோலி.",
  "t3.scale":"கேளுங்கள்: இதே மாதிரியில் அருகிலுள்ள விண்மீன் ப்ராக்சிமா சென்டாரி (4.2 ஒளியாண்டு) எங்கே இருக்கும்? (சுமார் 6 300 km தொலைவில், ஏறக்குறைய இந்தியா அல்லது அமெரிக்காவின் அகலம்.)",
  "t4.scale":"அடுக்குகள்: சூரியனில் அணுக்கரு இணைவு நடக்கும் சூடான உட்கரு, ஒளிரும் மேற்பரப்பு, மெல்லிய வெளிக் கொரோனா உள்ளன. பாறைக் கோள்களுக்கு மேலோடு, கவசம், உலோக உட்கரு; பெரும் கோள்கள் பெரும்பாலும் வாயுவும் பனியும்.",
  "t2.orbits":"கோள்கள் ஏன் சுற்றுகின்றன: சூரியனின் ஈர்ப்பு ஒவ்வொரு கோளையும் தன்னை நோக்கி இழுக்கிறது; கோளின் பக்கவாட்டு வேகம் அதை விழவிடாமல் தடுக்கிறது, அதனால் அதன் பாதை வளைகிறது. இதே ஈர்ப்பு நிலாக்களைக் கோள்களைச் சுற்றியும் விண்மீன் திரள்களை ஒன்றாகவும் வைக்கிறது.",
  "t3.orbits":"கேளுங்கள்: நெப்டியூன் ஒருமுறை சுற்ற ஏன் 165 ஆண்டுகள் ஆகிறது? (அதன் பாதை மிக நீளம், அது மெதுவாக நகர்கிறது, ஏனெனில் தொலைவில் சூரியனின் ஈர்ப்பு பலவீனம்.)",
  "t4.orbits":"உள் நான்கு கோள்கள் சிறியவை, பாறையானவை; வெளி நான்கும் வாயுவும் பனியும் கொண்ட பெரும் கோள்கள். புளூட்டோ நெப்டியூனுக்கு அப்பால் உள்ள குறுங்கோள்.",
  "t2.sky":"விண்மீன்கள் தொலைதூரச் சூரியன்கள். பூமி சுழல்வதால் இரவு முழுவதும் அவை வானில் சுற்றுவது போலத் தெரிகின்றன. துருவ விண்மீன் ஏறக்குறைய பூமியின் அச்சுக்கு மேலே இருப்பதால் கிட்டத்தட்ட அசையாமல் வடக்கைக் காட்டுகிறது.",
  "t3.sky":"கேளுங்கள்: சப்தரிஷி மண்டலத்தின் முனையிலுள்ள இரண்டு விண்மீன்கள் இருண்ட இரவில் வடக்கைக் கண்டுபிடிக்க எப்படி உதவுகின்றன?",
  "t4.sky":"விண்மீன் கூட்டங்கள் வெவ்வேறு பண்பாடுகள் பெயரிட்ட வடிவங்கள்: ஓரியனை இந்தியாவில் மிருகசீரிடம் என்கிறோம்; 27 நட்சத்திரங்கள் நாட்காட்டிக்குப் பயன்பட்டன. கோள்கள் மின்னாத ஒளிரும் விண்மீன்கள் போலத் தெரிந்து இவ்வடிவங்களிடையே மெதுவாக நகர்கின்றன.",
  "t2.moon":"நிலா பூமியின் ஒரே இயற்கைத் துணைக்கோள்: 384 400 km தொலைவு (ஒளிக்கு 1.3 s), பூமியின் அகலத்தில் சுமார் நான்கில் ஒரு பங்கு, காற்றோ திரவ நீரோ இல்லை. அதன் ஈர்ப்பு பூமியின் சுமார் 1/6.",
  "t3.moon":"கேளுங்கள்: நிலவின் ஒரே முகம் ஏன் எப்போதும் தெரிகிறது? (பூமியைச் சுற்ற ஆகும் அதே 27.3 நாளில் அது தன்னைத்தானே ஒருமுறை சுழல்கிறது.)",
  "t4.moon":"பள்ளங்கள் மோதல்களால் உருவானவை; காற்றும் மழையும் இல்லாததால் அவை பல நூறு கோடி ஆண்டுகள் நிலைக்கின்றன. அப்போலோ விண்வெளி வீரர்கள் 1969–1972 இல் நிலவில் நடந்தனர்; இந்தியாவின் சந்திரயான்-3 2023 இல் தென் துருவம் அருகே தரையிறங்கியது.",
  "t2.small":"சிறு பொருள்கள்: சிறுகோள்கள் பாறைத் துண்டுகள், பெரும்பாலும் செவ்வாய்க்கும் வியாழனுக்கும் இடையே; வால்விண்மீன்கள் பனியாலானவை, சூரியன் அருகே ஒளிரும் வால் வளர்க்கின்றன; எரிகல் (விழும் விண்மீன்) நம் காற்றில் எரியும் துகள், தரையை அடையும் துண்டு விண்கல்.",
  "t3.small":"கேளுங்கள்: வால்விண்மீன் விலகிச் சென்றாலும் அதன் வால் ஏன் எப்போதும் சூரியனுக்கு எதிர்த் திசையில் இருக்கிறது? (சூரிய ஒளியும் சூரியக் காற்றும் அதன் வாயுவையும் தூசியையும் தள்ளுகின்றன.)",
  "t4.small":"ஹாலி வால்விண்மீன் சுமார் 76 ஆண்டுக்கு ஒருமுறை திரும்புகிறது (அடுத்து 2061). பூமி ஒரு வால்விண்மீனின் தூசிப் பாதையைக் கடக்கும்போது எரிகல் மழை நிகழ்கிறது. பூமிக்கு அருகே வரும் சிறுகோள்களை விண்வெளி அமைப்புகள் கண்காணிக்கின்றன.",
  "t2.mission":"செயற்கைக்கோள்கள் தகவல் தொடர்பு, தொலைக்காட்சி, வானிலை, வழிகாட்டல் (நாவிக், ஜிபிஎஸ்), வரைபடம் ஆகியவற்றுக்காகப் பூமியைச் சுற்றுகின்றன. தாழ்வானவை சுமார் 90 நிமிடத்தில் ஒரு சுற்று; 35 786 km உயரத்திலுள்ள புவிநிலைச் செயற்கைக்கோள்கள் 24 மணி எடுத்து ஒரே இடத்துக்கு மேலே இருக்கின்றன.",
  "t3.mission":"கேளுங்கள்: செவ்வாயில் உள்ள ஊர்திக்கு வானொலிக் கட்டளை சென்றடைய ஏன் சில நிமிடங்கள் ஆகின்றன? அதைக் கைப்பிடியால் ஓட்ட முடியுமா?",
  "t4.mission":"இஸ்ரோவின் மங்கள்யான் முதல் முயற்சியிலேயே செவ்வாயை அடைந்தது (2014), சந்திரயான்-3 நிலவில் இறங்கியது (2023), ஆதித்யா-எல்1 சூரியனை ஆய்வு செய்கிறது. 1977 இல் ஏவப்பட்ட நாசாவின் வாயேஜர் கலங்கள் இப்போது கோள்களுக்கு வெகு அப்பால் உள்ளன.",
  "t2.galaxy":"சூரியன் பால்வழியிலுள்ள சில நூறு பில்லியன் விண்மீன்களில் ஒன்று; இது சுமார் 100 000 ஒளியாண்டு அகலமுள்ள சுருள் விண்மீன் திரள். சூரியன் மையத்திலிருந்து சுமார் 26 000 ஒளியாண்டு தொலைவில் இருந்து ஒரு சுற்றுக்குச் சுமார் 23 கோடி ஆண்டுகள் எடுக்கிறது. ஈர்ப்பு விண்மீன் திரளை ஒன்றாகப் பிடித்து வைக்கிறது.",
  "t3.galaxy":"கேளுங்கள்: ஒளியாண்டு என்பது நேரமா, தொலைவா? அது எத்தனை km? (தொலைவு: 9.46 × 10¹² km.)",
  "t4.galaxy":"இருண்ட இரவில் பால்வழி வானில் மங்கலான பட்டையாகத் தெரியும்: நாம் அதன் தட்டின் வழியே பார்க்கிறோம். இன்னும் பல நூறு கோடி விண்மீன் திரள்கள் உள்ளன; 25 லட்சம் ஒளியாண்டு தொலைவிலுள்ள ஆண்ட்ரோமெடா வெறும் கண்ணுக்கே தெரியும்.",
  "q1":"பலகையில்: {p} சூரியனிலிருந்து {a} வானியல் அலகு தொலைவில். சூரிய ஒளி அங்கே செல்ல எவ்வளவு நேரம்? சூரியன் {D} cm பந்தாக உள்ள மாதிரியில் {p} எவ்வளவு தொலைவில், எவ்வளவு பெரியது?",
  "s1b":"மாதிரித் தொலைவு = {a} × 14.96 கோடி km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"மாதிரி அளவு = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} நிமிடம்; {m} m தொலைவில் {s} mm மணி",
  "q2":"ஒரு விண்மீன் {L} ஒளியாண்டு தொலைவில் உள்ளது. அது எத்தனை km?",
  "q3":"{p} இல் ஓர் ஆண்டு {T} பூமி ஆண்டுகள். அது எத்தனை பூமி நாள்கள்?",
  "s3a":"நாள்கள் = ஆண்டுகள் × 365.25","a3":"சுமார் {d} நாள்",
  "q4":"வானொலி அலைகள் 300 000 km/s வேகத்தில் செல்கின்றன. {d} km தொலைவிலுள்ள {o} இலிருந்து சமிக்ஞை வர எவ்வளவு நேரம்?",
  "o.moon":"நிலா","o.geo":"புவிநிலைச் செயற்கைக்கோள்","o.mars":"மிக அருகில் உள்ளபோது செவ்வாய்","o.sun":"சூரியன்",
  "c.full":"முழுக் குடும்பம், தொலைவுகள் அளவுப்படி","c.inner":"உள் கோள்கள் (பெரிதாக்கி)","c.size":"அளவுகள் அளவுப்படி (விளிம்பில் சூரியன்)","c.model":"சூரியன் = {D} cm பந்து","c.comp":"தொலைவுகள் சுருக்கப்பட்டன",
  "c.grav":"ஈர்ப்பு","c.pole":"துருவ விண்மீன்","c.dipper":"சப்தரிஷி மண்டலம்","c.orion":"மிருகசீரிடம்","c.wander":"கோள்","c.north":"வடக்கு","c.moon2":"பள்ளங்கள், காற்று இல்லை","c.em":"பூமியும் நிலாவும் அளவுப்படி",
  "c.moonfacts":"ஒரு சுற்று 27.3 நாள் · ஈர்ப்பு 1/6","c.belt":"சிறுகோள் பட்டை","c.comet":"வால்விண்மீன்","c.meteor":"எரிகற்கள்","c.leo":"தாழ் சுற்றுப்பாதை ~90 நிமிடம்","c.geo":"புவிநிலை: 24 மணி",
  "c.probe":"நிலவுக்குக் கலம்","c.signal":"சமிக்ஞை பூமி → {p}: ≥ {m} நிமிடம்","c.you":"சூரியன் இங்கே","c.ly":"100 000 ஒளியாண்டு","c.milky":"பால்வழி: 100 000 ஒளியாண்டு","c.scale":"அளவுப்படி அல்ல"
 },
 kn:{
   "sw.light":"ಬೆಳಕು 1 AU (ಸೂರ್ಯನಿಂದ ಭೂಮಿಗೆ ದೂರ, 14.96 ಕೋಟಿ km) ದೂರವನ್ನು ಸುಮಾರು 8.3 ನಿಮಿಷಗಳಲ್ಲಿ ಕ್ರಮಿಸುತ್ತದೆ. {P} ಸೂರ್ಯನಿಂದ {a} AU ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಸೂರ್ಯನ ಬೆಳಕು ಅಲ್ಲಿಗೆ ತಲುಪಲು {a} × 8.3 ≈ <b>{lt} ನಿಮಿಷ</b> ಬೇಕು.","sw.model":"ಸೂರ್ಯನನ್ನು {D} cm ಚೆಂಡಿನಷ್ಟು ಚಿಕ್ಕದು ಮಾಡಿ (cm: ಸೆಂಟಿಮೀಟರ್). ಆಗ {P} ಸುಮಾರು <b>{m} m</b> ದೂರದಲ್ಲಿರುವ <b>{s} mm</b> ಪುಟ್ಟ ಮಣಿ (mm: ಮಿಲಿಮೀಟರ್).","sw.year1":"{P} ಗ್ರಹದಲ್ಲಿ ಒಂದು ವರ್ಷ (ಸೂರ್ಯನ ಸುತ್ತ ಒಂದು ಸುತ್ತು) {T} ಭೂ ವರ್ಷ ಇರುತ್ತದೆ, ಅಂದರೆ {dd} ದಿನಗಳು.","sw.yearN":"{P} ಗ್ರಹದಲ್ಲಿ ಒಂದು ವರ್ಷ (ಸೂರ್ಯನ ಸುತ್ತ ಒಂದು ಸುತ್ತು) {T} ಭೂ ವರ್ಷಗಳು ಇರುತ್ತದೆ, ಅಂದರೆ {dd} ದಿನಗಳು.","sw.scale1":"ನೀವು ಆಟದ ಮೈದಾನದಲ್ಲಿ ಸೌರವ್ಯೂಹದ ಮಾದರಿ ಮಾಡುತ್ತೀರಿ. ಸೂರ್ಯ {D} cm ಅಗಲದ ಚೆಂಡು; ನೀವು ನೋಡುತ್ತಿರುವುದು ಗ್ರಹ ಸಂಖ್ಯೆ {n}: {P}.","sw.scale2":"ಬಾಹ್ಯಾಕಾಶ ಬಹುಪಾಲು <b>ಖಾಲಿ</b>: ಗ್ರಹಗಳು ತುಂಬಾ ಚಿಕ್ಕವು, ಅವುಗಳ ನಡುವಿನ ಅಂತರ ತುಂಬಾ ದೊಡ್ಡದು.","sw.scale3":"ಈ ಮಾದರಿಯಲ್ಲಿ (ಸೂರ್ಯನ ನಂತರ) ಅತಿ ಹತ್ತಿರದ ನಕ್ಷತ್ರ ಕೂಡ ಸುಮಾರು {k} km ದೂರದಲ್ಲಿರುತ್ತದೆ!","sw.orb1":"{P} ಸೂರ್ಯನಿಂದ ಗ್ರಹ ಸಂಖ್ಯೆ {n}, {a} AU ದೂರದಲ್ಲಿದೆ (AU: ಸೂರ್ಯನಿಂದ ಭೂಮಿಗೆ ದೂರ, 14.96 ಕೋಟಿ km).","sw.orb2":"ಸೂರ್ಯನ <b>ಗುರುತ್ವ</b> (ಅದರ ಸೆಳೆತ) ಪ್ರತಿ ಗ್ರಹದ ದಾರಿಯನ್ನು ನಿರಂತರವಾಗಿ ಬಾಗಿಸಿ ಸೂರ್ಯನ ಸುತ್ತ ಒಂದು ಸುತ್ತಾಗಿಸುತ್ತದೆ; ಅದನ್ನೇ <b>ಕಕ್ಷೆ</b> ಎನ್ನುತ್ತಾರೆ.","sw.orb3":"ದೂರದ ಗ್ರಹಗಳ ಸುತ್ತು ಉದ್ದ, ಅವು ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತವೆ, ಏಕೆಂದರೆ ದೂರದಲ್ಲಿ ಸೂರ್ಯನ ಸೆಳೆತ ದುರ್ಬಲ. ಆದ್ದರಿಂದ ಅವುಗಳ ವರ್ಷಗಳು ದೀರ್ಘ.","sw.sky1":"ಕತ್ತಲೆಯ ರಾತ್ರಿಯಲ್ಲಿ ನಿಮಗೆ ಅನೇಕ ನಕ್ಷತ್ರಗಳು ಕಾಣುತ್ತವೆ. {P} ಮಿನುಗದ ಪ್ರಕಾಶಮಾನ ನಕ್ಷತ್ರದಂತೆ ಕಾಣುತ್ತದೆ, ಅದು ಅವುಗಳ ನಡುವೆ ನಿಧಾನವಾಗಿ ಸರಿಯುತ್ತದೆ.","sw.sky2":"ನಕ್ಷತ್ರಗಳು ದೂರದ <b>ಸೂರ್ಯರು</b>. ಭೂಮಿ ತಿರುಗುವುದರಿಂದ ಅವು ಆಕಾಶದಲ್ಲಿ ತಿರುಗುವಂತೆ ಕಾಣುತ್ತವೆ. <b>ಧ್ರುವ ನಕ್ಷತ್ರ</b> ಸುಮಾರು ಭೂಮಿಯ ಅಕ್ಷದ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಅದು ಬಹುತೇಕ ಸ್ಥಿರವಾಗಿದ್ದು ಉತ್ತರವನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.sky3":"ಗ್ರಹಗಳು ತಾವೇ ಬೆಳಕು ನೀಡುವುದಿಲ್ಲ: ಅವುಗಳಿಗೆ ತಾಗಿ ಹಿಂತಿರುಗುವ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ನಾವು ನೋಡುತ್ತೇವೆ.","sw.moon1":"ನಮ್ಮ ಚಂದ್ರ 384 400 km ದೂರದಲ್ಲಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತಾನೆ. ಚಂದ್ರನಿಂದ ಬೆಳಕು ನಮ್ಮನ್ನು ಸುಮಾರು 1.3 ಸೆಕೆಂಡುಗಳಲ್ಲೇ ತಲುಪುತ್ತದೆ.","sw.moon2":"ಚಂದ್ರ ಭೂಮಿಯ ಏಕೈಕ ನೈಸರ್ಗಿಕ <b>ಉಪಗ್ರಹ</b> (ಒಂದು ಗ್ರಹವನ್ನು ಸುತ್ತುವ ವಸ್ತು). ಅಲ್ಲಿ ಗಾಳಿ ಇಲ್ಲ, ದ್ರವ ನೀರು ಇಲ್ಲ, ಅವನ ಸೆಳೆತ ಭೂಮಿಯ ಸೆಳೆತದ ಸುಮಾರು 1/6.","sw.moon3":"ಗ್ರಹಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ:","sw.small1":"ಗ್ರಹಗಳಲ್ಲದೆ ಸೂರ್ಯನಿಗೆ ಅನೇಕ <b>ಸಣ್ಣ ಕಾಯಗಳು</b> ಇವೆ. ಇಲ್ಲಿ ಬೋರ್ಡ್ {P} ಗ್ರಹವನ್ನೂ ತೋರಿಸುತ್ತದೆ; ಅದು ಸೂರ್ಯನಿಂದ {a} AU ದೂರದಲ್ಲಿದೆ.","sw.small2":"ಕ್ಷುದ್ರಗ್ರಹಗಳು ಕಲ್ಲಿನ ತುಂಡುಗಳು, ಹೆಚ್ಚಿನವು ಮಂಗಳ ಮತ್ತು ಗುರುವಿನ ನಡುವೆ ಇವೆ. ಧೂಮಕೇತುಗಳು ಹಿಮದ ಚೆಂಡುಗಳು, ಸೂರ್ಯನ ಬಳಿ ಅವಕ್ಕೆ ಹೊಳೆಯುವ ಬಾಲಗಳು ಬೆಳೆಯುತ್ತವೆ. <b>ಉಲ್ಕೆ</b> (ಉದುರುವ ನಕ್ಷತ್ರ) ನಮ್ಮ ಗಾಳಿಯಲ್ಲಿ ಉರಿದುಹೋಗುವ ಸಣ್ಣ ಕಣ.","sw.mis1":"ಬಾಹ್ಯಾಕಾಶ ಸಂಸ್ಥೆಗಳು ಭೂಮಿಯ ಸುತ್ತ ಉಪಗ್ರಹಗಳನ್ನು ಮತ್ತು ಬೇರೆ ಲೋಕಗಳಿಗೆ ಶೋಧಕ ನೌಕೆಗಳನ್ನು ಕಳಿಸುತ್ತವೆ; ಉದಾಹರಣೆಗೆ {P}, ಅದು ಸೂರ್ಯನಿಂದ {a} AU ದೂರದಲ್ಲಿದೆ.","sw.mis2":"ರೇಡಿಯೋ ಸಂದೇಶಗಳು <b>ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 3 ಲಕ್ಷ km) ಸಾಗುತ್ತವೆ. ಆದರೂ ಬಾಹ್ಯಾಕಾಶ ಎಷ್ಟು ದೊಡ್ಡದೆಂದರೆ ಸಂದೇಶಗಳು ಗ್ರಹಗಳನ್ನು ತಲುಪಲು ನಿಮಿಷಗಳು ಬೇಕು.","sw.mis3":"ಅದಕ್ಕೇ ಬೇರೆ ಗ್ರಹದಲ್ಲಿರುವ ರೋವರ್ ಅನ್ನು ಜಾಯ್‌ಸ್ಟಿಕ್‌ನಿಂದ ನೇರವಾಗಿ ಓಡಿಸಲು ಆಗದು: ಪ್ರತಿ ಆಜ್ಞೆ ನಿಮಿಷಗಳ ತಡವಾಗಿ ತಲುಪುತ್ತದೆ.","sw.gal1":"ನಮ್ಮ ಸೂರ್ಯ <b>ಆಕಾಶಗಂಗೆ</b> ನಕ್ಷತ್ರಪುಂಜದ (ನಕ್ಷತ್ರಗಳ ಭಾರೀ ಗುಂಪು) ಕೆಲವು ನೂರು ಶತಕೋಟಿ ನಕ್ಷತ್ರಗಳಲ್ಲಿ ಒಂದು.","sw.gal2":"<b>ಜ್ಯೋತಿರ್ವರ್ಷ</b> ಒಂದು ದೂರ: ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಸಾಗುವ ದೂರ, ಸುಮಾರು 9.46 ಲಕ್ಷ ಕೋಟಿ km. ಅತಿ ಹತ್ತಿರದ ನಕ್ಷತ್ರ 4.2 ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಲ್ಲಿದೆ.","sw.gal3":"ಅದೇ ಮಾದರಿಯಲ್ಲಿ ಅತಿ ಹತ್ತಿರದ ನಕ್ಷತ್ರ ಸುಮಾರು {k} km ದೂರದಲ್ಲಿರುತ್ತದೆ.","sw.tryModel":"ಪ್ರಯತ್ನಿಸಿ: ಗ್ರಹ ಸಂಖ್ಯೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬಲಭಾಗದ ಫಲಕದಲ್ಲಿ ಮಾದರಿಯ ಗಾತ್ರ ಮತ್ತು ದೂರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryLight":"ಪ್ರಯತ್ನಿಸಿ: ಗ್ರಹ ಸಂಖ್ಯೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬಲಭಾಗದ ಫಲಕದಲ್ಲಿ ಸೂರ್ಯನ ಬೆಳಕಿನ ಸಮಯ ಮತ್ತು ವರ್ಷದ ಅವಧಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸೌರವ್ಯೂಹ ಮತ್ತು ರಾತ್ರಿಯ ಆಕಾಶ",
  "fsub":"ಬೆಳಕು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 300 000 km ಸಾಗುತ್ತದೆ: 1 ಖಗೋಳ ಮಾನ (ಸೂರ್ಯನಿಂದ ಭೂಮಿ, 14.96 ಕೋಟಿ km) ಕ್ಕೆ 499 s ≈ 8.3 ನಿಮಿಷ; ಜ್ಯೋತಿರ್ವರ್ಷ ಎಂದರೆ ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಸಾಗುವ ದೂರ, 9.46 × 10¹² km",
  "idea":"ಸೂರ್ಯನ ಗುರುತ್ವ ಎಂಟು ಗ್ರಹಗಳು, ಅವುಗಳ ಉಪಗ್ರಹಗಳು, ಕುಬ್ಜ ಗ್ರಹಗಳು, ಕ್ಷುದ್ರಗ್ರಹಗಳು ಮತ್ತು ಧೂಮಕೇತುಗಳನ್ನು ಕಕ್ಷೆಗಳಲ್ಲಿ ಹಿಡಿದಿಡುತ್ತದೆ. ಅವುಗಳ ನಡುವಿನ ಅಂತರಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಗ್ರಹಗಳು ತುಂಬಾ ಚಿಕ್ಕವು; ನಕ್ಷತ್ರಗಳು ದೂರದ ಸೂರ್ಯರು, ಎಷ್ಟು ದೂರವೆಂದರೆ ಅವನ್ನು ಜ್ಯೋತಿರ್ವರ್ಷಗಳಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ. ನಮ್ಮ ಸೂರ್ಯ ಆಕಾಶಗಂಗೆಯ ಒಂದು ನಕ್ಷತ್ರ.",
  "p.n":"ಸೂರ್ಯನಿಂದ ಗ್ರಹದ ಸಂಖ್ಯೆ","p.D":"ಮಾದರಿಯಲ್ಲಿ ಸೂರ್ಯನ ಚೆಂಡಿನ ಗಾತ್ರ",
  "ex.scale":"🏟️ ಆಟದ ಮೈದಾನದಲ್ಲಿ ಪ್ರಮಾಣ ಮಾದರಿ","ex.orbits":"🪐 ಕಕ್ಷೆಯಲ್ಲಿ ಗ್ರಹಗಳು","ex.sky":"✨ ರಾತ್ರಿಯ ಆಕಾಶ, ಧ್ರುವ ನಕ್ಷತ್ರ","ex.moon":"🌙 ನಮ್ಮ ಚಂದ್ರ","ex.small":"☄️ ಕ್ಷುದ್ರಗ್ರಹಗಳು, ಧೂಮಕೇತುಗಳು, ಉಲ್ಕೆಗಳು","ex.mission":"🛰️ ಉಪಗ್ರಹಗಳು ಮತ್ತು ಬಾಹ್ಯಾಕಾಶ ಯಾನಗಳು","ex.galaxy":"🌌 ಆಕಾಶಗಂಗೆ ಮತ್ತು ಜ್ಯೋತಿರ್ವರ್ಷ",
  "pl":"ಬುಧ,ಶುಕ್ರ,ಭೂಮಿ,ಮಂಗಳ,ಗುರು,ಶನಿ,ಯುರೇನಸ್,ನೆಪ್ಚೂನ್",
  "v.dist":"ಸೂರ್ಯನಿಂದ ದೂರ","v.dia":"ವ್ಯಾಸ","v.year":"ಅಲ್ಲಿ ಒಂದು ವರ್ಷ (ಭೂ ವರ್ಷಗಳು)","v.lt":"ಸೂರ್ಯನ ಬೆಳಕಿಗೆ ಬೇಕಾದ ಸಮಯ","v.mod":"ಮಾದರಿ (ಸೂರ್ಯ = {D} cm): ಗಾತ್ರ · ದೂರ","v.prox":"ಮಾದರಿಯಲ್ಲಿ ಸಮೀಪದ ನಕ್ಷತ್ರ",
  "u.mkm":"ಮಿಲಿಯನ್ km","u.d":"ದಿನ","u.min":"ನಿಮಿಷ",
  "t1":"{p} ಸೂರ್ಯನಿಂದ {a} ಖಗೋಳ ಮಾನ ({km} ಮಿಲಿಯನ್ km) ದೂರದಲ್ಲಿದೆ; ಸೂರ್ಯನ ಬೆಳಕು ಅಲ್ಲಿಗೆ ತಲುಪಲು {lt} ನಿಮಿಷ, ಅಲ್ಲಿ ಒಂದು ವರ್ಷ {T} ಭೂ ವರ್ಷಗಳು. ಸೂರ್ಯ {D} cm ಚೆಂಡಾದರೆ {p} {m} m ದೂರದಲ್ಲಿ {s} mm ಮಣಿ.",
  "t2.scale":"ಪ್ರಮಾಣ ಮಾದರಿ ಏಕೆ: ಬಾಹ್ಯಾಕಾಶ ಬಹುತೇಕ ಖಾಲಿ. ಸೂರ್ಯನನ್ನು ಫುಟ್‌ಬಾಲ್ (22 cm) ಎಂದುಕೊಂಡರೆ ಭೂಮಿ 24 m ದೂರದಲ್ಲಿ 2 mm ಮೆಣಸಿನ ಕಾಳು, ನೆಪ್ಚೂನ್ 710 m ದೂರದಲ್ಲಿ ಸಣ್ಣ ಗೋಲಿ.",
  "t3.scale":"ಕೇಳಿ: ಇದೇ ಮಾದರಿಯಲ್ಲಿ ಸಮೀಪದ ನಕ್ಷತ್ರ ಪ್ರಾಕ್ಸಿಮಾ ಸೆಂಟಾರಿ (4.2 ಜ್ಯೋತಿರ್ವರ್ಷ) ಎಲ್ಲಿರುತ್ತದೆ? (ಸುಮಾರು 6 300 km ದೂರ, ಸುಮಾರು ಭಾರತ ಅಥವಾ ಅಮೆರಿಕದ ಅಗಲದಷ್ಟು.)",
  "t4.scale":"ಪದರಗಳು: ಸೂರ್ಯನಲ್ಲಿ ಸಂಲಯನ ನಡೆಯುವ ಬಿಸಿ ಕೇಂದ್ರ, ಹೊಳೆಯುವ ಮೇಲ್ಮೈ ಮತ್ತು ತೆಳು ಹೊರ ಕರೋನಾ ಇವೆ. ಶಿಲಾ ಗ್ರಹಗಳಿಗೆ ಭೂಕವಚ, ಕವಚ ಮತ್ತು ಲೋಹದ ಕೇಂದ್ರ; ದೈತ್ಯ ಗ್ರಹಗಳು ಹೆಚ್ಚಾಗಿ ಅನಿಲ ಮತ್ತು ಮಂಜುಗಡ್ಡೆ.",
  "t2.orbits":"ಗ್ರಹಗಳು ಏಕೆ ಸುತ್ತುತ್ತವೆ: ಸೂರ್ಯನ ಗುರುತ್ವ ಪ್ರತಿ ಗ್ರಹವನ್ನು ತನ್ನತ್ತ ಎಳೆಯುತ್ತದೆ, ಗ್ರಹದ ಪಕ್ಕದ ವೇಗ ಅದು ಬೀಳದಂತೆ ತಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಪಥ ಬಾಗುತ್ತಾ ಇರುತ್ತದೆ. ಇದೇ ಆಕರ್ಷಣೆ ಉಪಗ್ರಹಗಳನ್ನು ಗ್ರಹಗಳ ಸುತ್ತ ಮತ್ತು ಗ್ಯಾಲಕ್ಸಿಗಳನ್ನು ಒಟ್ಟಿಗೆ ಹಿಡಿದಿಡುತ್ತದೆ.",
  "t3.orbits":"ಕೇಳಿ: ನೆಪ್ಚೂನ್ ಒಂದು ಸುತ್ತಿಗೆ 165 ವರ್ಷ ಏಕೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ? (ಅದರ ಪಥ ತುಂಬಾ ಉದ್ದ, ಅದು ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತದೆ, ಏಕೆಂದರೆ ದೂರದಲ್ಲಿ ಸೂರ್ಯನ ಆಕರ್ಷಣೆ ದುರ್ಬಲ.)",
  "t4.orbits":"ಒಳಗಿನ ನಾಲ್ಕು ಗ್ರಹಗಳು ಚಿಕ್ಕವು, ಶಿಲಾಮಯ; ಹೊರಗಿನ ನಾಲ್ಕು ಅನಿಲ ಮತ್ತು ಮಂಜುಗಡ್ಡೆಯ ದೈತ್ಯ ಗ್ರಹಗಳು. ಪ್ಲೂಟೊ ನೆಪ್ಚೂನ್‌ನ ಆಚೆಗಿನ ಕುಬ್ಜ ಗ್ರಹ.",
  "t2.sky":"ನಕ್ಷತ್ರಗಳು ದೂರದ ಸೂರ್ಯರು. ಭೂಮಿ ತಿರುಗುವುದರಿಂದ ರಾತ್ರಿಯಿಡೀ ಅವು ಆಕಾಶದಲ್ಲಿ ಸುತ್ತುವಂತೆ ಕಾಣುತ್ತವೆ. ಧ್ರುವ ನಕ್ಷತ್ರ ಬಹುತೇಕ ಭೂಮಿಯ ಅಕ್ಷದ ಮೇಲೆಯೇ ಇದೆ, ಆದ್ದರಿಂದ ಅದು ಬಹುತೇಕ ಸ್ಥಿರವಾಗಿದ್ದು ಉತ್ತರ ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "t3.sky":"ಕೇಳಿ: ಸಪ್ತರ್ಷಿ ಮಂಡಲದ ತುದಿಯ ಎರಡು ನಕ್ಷತ್ರಗಳು ಕತ್ತಲ ರಾತ್ರಿಯಲ್ಲಿ ಉತ್ತರ ದಿಕ್ಕು ಕಂಡುಹಿಡಿಯಲು ಹೇಗೆ ನೆರವಾಗುತ್ತವೆ?",
  "t4.sky":"ನಕ್ಷತ್ರಪುಂಜಗಳು ಬೇರೆ ಬೇರೆ ಸಂಸ್ಕೃತಿಗಳು ಹೆಸರಿಟ್ಟ ನಕ್ಷತ್ರ ವಿನ್ಯಾಸಗಳು: ಓರಿಯನ್ ಅನ್ನು ಭಾರತದಲ್ಲಿ ಮೃಗಶಿರ ಎನ್ನುತ್ತಾರೆ; 27 ನಕ್ಷತ್ರಗಳನ್ನು ಪಂಚಾಂಗಕ್ಕೆ ಬಳಸುತ್ತಿದ್ದರು. ಗ್ರಹಗಳು ಮಿನುಗದ ಪ್ರಕಾಶಮಾನ ನಕ್ಷತ್ರಗಳಂತೆ ಕಾಣುತ್ತಾ ಈ ವಿನ್ಯಾಸಗಳ ನಡುವೆ ನಿಧಾನವಾಗಿ ಸರಿಯುತ್ತವೆ.",
  "t2.moon":"ಚಂದ್ರ ಭೂಮಿಯ ಏಕೈಕ ನೈಸರ್ಗಿಕ ಉಪಗ್ರಹ: 384 400 km ದೂರ (ಬೆಳಕಿಗೆ 1.3 s), ಭೂಮಿಯ ಅಗಲದ ಸುಮಾರು ಕಾಲು ಭಾಗ, ಗಾಳಿಯಾಗಲಿ ದ್ರವ ನೀರಾಗಲಿ ಇಲ್ಲ. ಅವನ ಗುರುತ್ವ ಭೂಮಿಯ ಸುಮಾರು 1/6.",
  "t3.moon":"ಕೇಳಿ: ಚಂದ್ರನ ಒಂದೇ ಮುಖ ನಮಗೆ ಏಕೆ ಯಾವಾಗಲೂ ಕಾಣುತ್ತದೆ? (ಭೂಮಿಯನ್ನು ಸುತ್ತಲು ಬೇಕಾದ ಅದೇ 27.3 ದಿನಗಳಲ್ಲಿ ಅವನು ತನ್ನ ಸುತ್ತ ಒಮ್ಮೆ ತಿರುಗುತ್ತಾನೆ.)",
  "t4.moon":"ಕುಳಿಗಳು ಡಿಕ್ಕಿಗಳಿಂದ ಆದವು; ಗಾಳಿ, ಮಳೆ ಇಲ್ಲದ್ದರಿಂದ ಅವು ನೂರಾರು ಕೋಟಿ ವರ್ಷ ಉಳಿಯುತ್ತವೆ. ಅಪೊಲೊ ಗಗನಯಾತ್ರಿಗಳು 1969–1972ರಲ್ಲಿ ಚಂದ್ರನ ಮೇಲೆ ನಡೆದರು; ಭಾರತದ ಚಂದ್ರಯಾನ-3 2023ರಲ್ಲಿ ದಕ್ಷಿಣ ಧ್ರುವದ ಬಳಿ ಇಳಿಯಿತು.",
  "t2.small":"ಸಣ್ಣ ಕಾಯಗಳು: ಕ್ಷುದ್ರಗ್ರಹಗಳು ಶಿಲಾ ತುಂಡುಗಳು, ಹೆಚ್ಚಿನವು ಮಂಗಳ ಮತ್ತು ಗುರುವಿನ ನಡುವೆ; ಧೂಮಕೇತುಗಳು ಮಂಜುಗಡ್ಡೆಯವು, ಸೂರ್ಯನ ಬಳಿ ಹೊಳೆಯುವ ಬಾಲ ಬೆಳೆಸುತ್ತವೆ; ಉಲ್ಕೆ (ಬೀಳುವ ನಕ್ಷತ್ರ) ನಮ್ಮ ಗಾಳಿಯಲ್ಲಿ ಉರಿಯುವ ಕಣ, ನೆಲ ತಲುಪಿದ ತುಂಡು ಉಲ್ಕಾಶಿಲೆ.",
  "t3.small":"ಕೇಳಿ: ಧೂಮಕೇತು ದೂರ ಹೋಗುತ್ತಿದ್ದರೂ ಅದರ ಬಾಲ ಯಾವಾಗಲೂ ಸೂರ್ಯನಿಂದ ದೂರದ ಕಡೆಗೆ ಏಕೆ? (ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಸೌರ ಮಾರುತ ಅದರ ಅನಿಲ ಮತ್ತು ಧೂಳನ್ನು ತಳ್ಳುತ್ತವೆ.)",
  "t4.small":"ಹ್ಯಾಲಿ ಧೂಮಕೇತು ಸುಮಾರು 76 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಮರಳುತ್ತದೆ (ಮುಂದೆ 2061ರಲ್ಲಿ). ಭೂಮಿ ಧೂಮಕೇತುವಿನ ಧೂಳಿನ ಹಾದಿಯನ್ನು ದಾಟಿದಾಗ ಉಲ್ಕಾಪಾತ ಆಗುತ್ತದೆ. ಭೂಮಿಯ ಹತ್ತಿರ ಬರುವ ಕ್ಷುದ್ರಗ್ರಹಗಳನ್ನು ಬಾಹ್ಯಾಕಾಶ ಸಂಸ್ಥೆಗಳು ಗಮನಿಸುತ್ತವೆ.",
  "t2.mission":"ಕೃತಕ ಉಪಗ್ರಹಗಳು ಸಂವಹನ, ಟಿವಿ, ಹವಾಮಾನ, ದಿಕ್ಸೂಚನೆ (ನಾವಿಕ್, ಜಿಪಿಎಸ್) ಮತ್ತು ನಕ್ಷೆ ತಯಾರಿಕೆಗಾಗಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತವೆ. ಕೆಳಗಿನವು ಸುಮಾರು 90 ನಿಮಿಷದಲ್ಲಿ ಒಂದು ಸುತ್ತು; 35 786 km ಎತ್ತರದ ಭೂಸ್ಥಿರ ಉಪಗ್ರಹಗಳು 24 ಗಂಟೆ ತೆಗೆದುಕೊಂಡು ಒಂದೇ ಸ್ಥಳದ ಮೇಲೆ ಇರುತ್ತವೆ.",
  "t3.mission":"ಕೇಳಿ: ಮಂಗಳದ ರೋವರ್‌ಗೆ ರೇಡಿಯೊ ಆದೇಶ ತಲುಪಲು ಕೆಲವು ನಿಮಿಷ ಏಕೆ? ಅದನ್ನು ಜಾಯ್‌ಸ್ಟಿಕ್‌ನಿಂದ ಓಡಿಸಬಹುದೇ?",
  "t4.mission":"ಇಸ್ರೋದ ಮಂಗಳಯಾನ ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲೇ ಮಂಗಳ ತಲುಪಿತು (2014), ಚಂದ್ರಯಾನ-3 ಚಂದ್ರನ ಮೇಲೆ ಇಳಿಯಿತು (2023), ಆದಿತ್ಯ-ಎಲ್1 ಸೂರ್ಯನನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ. 1977ರಲ್ಲಿ ಉಡಾಯಿಸಿದ ನಾಸಾದ ವಾಯೇಜರ್ ನೌಕೆಗಳು ಈಗ ಗ್ರಹಗಳ ಆಚೆ ಬಹುದೂರ ಇವೆ.",
  "t2.galaxy":"ಸೂರ್ಯ ಆಕಾಶಗಂಗೆಯ ಕೆಲವು ನೂರು ಶತಕೋಟಿ ನಕ್ಷತ್ರಗಳಲ್ಲಿ ಒಂದು; ಇದು ಸುಮಾರು 100 000 ಜ್ಯೋತಿರ್ವರ್ಷ ಅಗಲದ ಸುರುಳಿ ಗ್ಯಾಲಕ್ಸಿ. ಸೂರ್ಯ ಕೇಂದ್ರದಿಂದ ಸುಮಾರು 26 000 ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಲ್ಲಿದ್ದು ಒಂದು ಸುತ್ತಿಗೆ ಸುಮಾರು 23 ಕೋಟಿ ವರ್ಷ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾನೆ. ಗುರುತ್ವ ಗ್ಯಾಲಕ್ಸಿಯನ್ನು ಒಟ್ಟಿಗೆ ಹಿಡಿದಿಡುತ್ತದೆ.",
  "t3.galaxy":"ಕೇಳಿ: ಜ್ಯೋತಿರ್ವರ್ಷ ಕಾಲವೇ, ದೂರವೇ? ಅದು ಎಷ್ಟು km? (ದೂರ: 9.46 × 10¹² km.)",
  "t4.galaxy":"ಕತ್ತಲ ರಾತ್ರಿಯಲ್ಲಿ ಆಕಾಶಗಂಗೆ ಆಕಾಶದಲ್ಲಿ ಮಸುಕಾದ ಪಟ್ಟಿಯಂತೆ ಕಾಣುತ್ತದೆ: ನಾವು ಅದರ ತಟ್ಟೆಯ ಉದ್ದಕ್ಕೂ ನೋಡುತ್ತಿದ್ದೇವೆ. ಇನ್ನೂ ನೂರಾರು ಕೋಟಿ ಗ್ಯಾಲಕ್ಸಿಗಳಿವೆ; 25 ಲಕ್ಷ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದ ಆಂಡ್ರೊಮೆಡಾ ಬರಿಗಣ್ಣಿಗೆ ಕಾಣುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {p} ಸೂರ್ಯನಿಂದ {a} ಖಗೋಳ ಮಾನ ದೂರದಲ್ಲಿದೆ. ಸೂರ್ಯನ ಬೆಳಕು ಅಲ್ಲಿಗೆ ತಲುಪಲು ಎಷ್ಟು ಸಮಯ? ಸೂರ್ಯ {D} cm ಚೆಂಡಾಗಿರುವ ಮಾದರಿಯಲ್ಲಿ {p} ಎಷ್ಟು ದೂರ, ಎಷ್ಟು ದೊಡ್ಡದು?",
  "s1b":"ಮಾದರಿ ದೂರ = {a} × 14.96 ಕೋಟಿ km × {D} cm ÷ 1 391 400 km = {m} m",
  "s1c":"ಮಾದರಿ ಗಾತ್ರ = {d} km × {D} cm ÷ 1 391 400 km = {s} mm",
  "a1":"{lt} ನಿಮಿಷ; {m} m ದೂರದಲ್ಲಿ {s} mm ಮಣಿ",
  "q2":"ಒಂದು ನಕ್ಷತ್ರ {L} ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಲ್ಲಿದೆ. ಅದು ಎಷ್ಟು km?",
  "q3":"{p} ನಲ್ಲಿ ಒಂದು ವರ್ಷ {T} ಭೂ ವರ್ಷಗಳು. ಅದು ಎಷ್ಟು ಭೂ ದಿನಗಳು?",
  "s3a":"ದಿನಗಳು = ವರ್ಷಗಳು × 365.25","a3":"ಸುಮಾರು {d} ದಿನ",
  "q4":"ರೇಡಿಯೊ ತರಂಗಗಳು 300 000 km/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತವೆ. {d} km ದೂರದ {o} ನಿಂದ ಸಂಕೇತ ಬರಲು ಎಷ್ಟು ಸಮಯ?",
  "o.moon":"ಚಂದ್ರ","o.geo":"ಭೂಸ್ಥಿರ ಉಪಗ್ರಹ","o.mars":"ಅತಿ ಸಮೀಪವಿರುವಾಗ ಮಂಗಳ","o.sun":"ಸೂರ್ಯ",
  "c.full":"ಇಡೀ ವ್ಯೂಹ, ದೂರಗಳು ಪ್ರಮಾಣದಲ್ಲಿ","c.inner":"ಒಳಗಿನ ಗ್ರಹಗಳು (ದೊಡ್ಡದಾಗಿ)","c.size":"ಗಾತ್ರಗಳು ಪ್ರಮಾಣದಲ್ಲಿ (ಅಂಚಿನಲ್ಲಿ ಸೂರ್ಯ)","c.model":"ಸೂರ್ಯ = {D} cm ಚೆಂಡು","c.comp":"ದೂರಗಳನ್ನು ಕುಗ್ಗಿಸಲಾಗಿದೆ",
  "c.grav":"ಗುರುತ್ವ","c.pole":"ಧ್ರುವ ನಕ್ಷತ್ರ","c.dipper":"ಸಪ್ತರ್ಷಿ ಮಂಡಲ","c.orion":"ಮೃಗಶಿರ","c.wander":"ಗ್ರಹ","c.north":"ಉತ್ತರ","c.moon2":"ಕುಳಿಗಳು, ಗಾಳಿ ಇಲ್ಲ","c.em":"ಭೂಮಿ ಮತ್ತು ಚಂದ್ರ ಪ್ರಮಾಣದಲ್ಲಿ",
  "c.moonfacts":"ಒಂದು ಸುತ್ತು 27.3 ದಿನ · ಗುರುತ್ವ 1/6","c.belt":"ಕ್ಷುದ್ರಗ್ರಹ ಪಟ್ಟಿ","c.comet":"ಧೂಮಕೇತು","c.meteor":"ಉಲ್ಕೆಗಳು","c.leo":"ಕೆಳ ಕಕ್ಷೆ ~90 ನಿಮಿಷ","c.geo":"ಭೂಸ್ಥಿರ: 24 ಗಂಟೆ",
  "c.probe":"ಚಂದ್ರನತ್ತ ನೌಕೆ","c.signal":"ಸಂಕೇತ ಭೂಮಿ → {p}: ≥ {m} ನಿಮಿಷ","c.you":"ಸೂರ್ಯ ಇಲ್ಲಿ","c.ly":"100 000 ಜ್ಯೋತಿರ್ವರ್ಷ","c.milky":"ಆಕಾಶಗಂಗೆ: 100 000 ಜ್ಯೋತಿರ್ವರ್ಷ","c.scale":"ಪ್ರಮಾಣದಲ್ಲಿಲ್ಲ"
 }
},
kw:{
  en:{law:["solar system", "planets", "planet", "night sky", "constellation", "pole star", "light-year", "light year", "asteroid", "comet", "meteors", "meteor shower", "milky way", "galaxy", "artificial satellite", "space mission", "isro", "dwarf planet"],
    ex:{scale:["scale model", "to scale", "football field", "sports field", "sizes and distances", "how big"],orbits:["orbit", "year on", "year length", "goes round the sun", "revolve"],
      sky:["night sky", "constellation", "pole star", "big dipper", "saptarishi", "orion", "stars at night"],moon:["our moon", "natural satellite", "crater", "moon facts", "same face"],
      small:["asteroid", "comet", "meteors", "meteor shower", "shooting star", "meteorite"],mission:["isro", "chandrayaan", "mangalyaan", "aditya", "artificial satellite", "space mission", "geostationary", "rover", "nasa"],galaxy:["milky way", "galaxy", "galaxies", "light-year", "light year", "andromeda"]},
    param:{n:["planet"]},ss:["solar system", "night sky", "constellation", "pole star", "asteroid", "comet", "meteors", "meteor shower", "milky way", "galaxy", "light-year", "light year", "isro"],
    pnames:{"1":["mercury"],"2":["venus"],"3":["earth"],"4":["mars"],"5":["jupiter"],"6":["saturn"],"7":["uranus"],"8":["neptune"]}},
  es:{law:["sistema solar", "planetas", "cielo nocturno", "constelación", "estrella polar", "año luz", "años luz", "asteroide", "cometas", "cola del cometa", "meteoros", "lluvia de meteoros", "vía láctea", "galaxia", "satélite artificial", "misión espacial", "planeta enano"],
    ex:{scale:["maqueta", "a escala", "campo de fútbol", "tamaños y distancias"],orbits:["órbita", "un año en", "gira alrededor del sol"],sky:["cielo nocturno", "constelación", "estrella polar", "osa mayor", "orión"],moon:["nuestra luna", "satélite natural", "cráter", "misma cara"],
      small:["asteroide", "cometas", "cola del cometa", "meteoros", "lluvia de meteoros", "estrella fugaz", "meteorito"],mission:["isro", "satélite artificial", "misión espacial", "geoestacionario", "nasa"],galaxy:["vía láctea", "galaxia", "año luz", "años luz", "andrómeda"]},
    ss:["sistema solar", "cielo nocturno", "constelación", "estrella polar", "asteroide", "cometas", "cola del cometa", "vía láctea", "galaxia", "año luz", "años luz"],
    pnames:{"1":["mercurio"],"2":["venus"],"3":["tierra"],"4":["marte"],"5":["júpiter","jupiter"],"6":["saturno"],"7":["urano"],"8":["neptuno"]}},
  hi:{law:["सौर मंडल", "सौरमंडल", "ग्रहों", "सौर मंडल के ग्रह", "रात का आकाश", "तारामंडल", "ध्रुव तारा", "प्रकाश वर्ष", "क्षुद्रग्रह", "धूमकेतु", "उल्का पिंड", "उल्कापिंड", "उल्का वर्षा", "आकाशगंगा", "कृत्रिम उपग्रह", "अंतरिक्ष मिशन", "इसरो"],
    ex:{scale:["पैमाना मॉडल", "पैमाने पर", "फ़ुटबॉल", "फुटबॉल मैदान"],orbits:["ग्रहों की कक्षा", "कक्षाएँ", "परिक्रमा", "एक वर्ष"],sky:["रात का आकाश", "तारामंडल", "ध्रुव तारा", "सप्तर्षि", "नक्षत्र"],moon:["हमारा चंद्रमा", "प्राकृतिक उपग्रह", "क्रेटर", "चंद्रमा के गड्ढे"],
      small:["क्षुद्रग्रह", "धूमकेतु", "उल्का पिंड", "उल्कापिंड", "उल्का वर्षा", "टूटता तारा"],mission:["इसरो", "चंद्रयान", "मंगलयान", "आदित्य", "कृत्रिम उपग्रह", "अंतरिक्ष मिशन"],galaxy:["आकाशगंगा", "मंदाकिनी", "प्रकाश वर्ष"]},
    ss:["सौर मंडल", "सौरमंडल", "तारामंडल", "ध्रुव तारा", "धूमकेतु", "क्षुद्रग्रह", "आकाशगंगा", "प्रकाश वर्ष", "इसरो"],
    pnames:{"1":["बुध"],"2":["शुक्र"],"3":["पृथ्वी"],"4":["मंगल"],"5":["बृहस्पति","गुरु ग्रह"],"6":["शनि"],"7":["अरुण","यूरेनस"],"8":["वरुण","नेपच्यून"]}},
  te:{law:["సౌర కుటుంబ", "సౌరకుటుంబ", "గ్రహాలు", "రాత్రి ఆకాశ", "నక్షత్ర రాశి", "ధ్రువ నక్షత్ర", "కాంతి సంవత్సర", "గ్రహశకల", "ఉల్కలు", "ఉల్కాపాతం", "పాలపుంత", "కృత్రిమ ఉపగ్రహ", "అంతరిక్ష యాత్ర", "ఇస్రో"],
    ex:{scale:["స్కేలు నమూనా", "ఫుట్‌బాల్", "ఆట మైదానంలో"],orbits:["కక్ష్య", "పరిభ్రమణ", "ఒక సంవత్సర"],sky:["రాత్రి ఆకాశ", "నక్షత్ర రాశి", "ధ్రువ నక్షత్ర", "సప్తర్షి"],moon:["మన చంద్రుడు", "సహజ ఉపగ్రహ", "బిలాలు"],
      small:["గ్రహశకల", "ఉల్కలు", "ఉల్కాపాతం", "రాలే నక్షత్ర"],mission:["ఇస్రో", "చంద్రయాన్", "మంగళయాన్", "ఆదిత్య", "కృత్రిమ ఉపగ్రహ", "అంతరిక్ష యాత్ర"],galaxy:["పాలపుంత", "గెలాక్సీ", "కాంతి సంవత్సర"]},
    ss:["సౌర కుటుంబ", "సౌరకుటుంబ", "నక్షత్ర రాశి", "ధ్రువ నక్షత్ర", "గ్రహశకల", "పాలపుంత", "కాంతి సంవత్సర", "ఇస్రో"],
    pnames:{"1":["బుధ"],"2":["శుక్ర"],"3":["భూమి"],"4":["అంగారక","కుజ"],"5":["బృహస్పతి","గురు గ్రహ"],"6":["శని"],"7":["యురేనస్"],"8":["నెప్ట్యూన్"]}},
  ta:{law:["சூரியக் குடும்ப", "சூரிய குடும்ப", "கோள்கள்", "இரவு வான", "விண்மீன் கூட்ட", "துருவ விண்மீன்", "ஒளியாண்டு", "சிறுகோள்", "வால்விண்மீன்", "எரிகல்", "பால்வழி", "செயற்கைக்கோள்", "விண்வெளிப் பயண", "இஸ்ரோ"],
    ex:{scale:["அளவு மாதிரி", "கால்பந்து", "கால்பந்து மைதான"],orbits:["சுற்றுப்பாதை", "ஓர் ஆண்டு"],sky:["இரவு வான", "விண்மீன் கூட்ட", "துருவ விண்மீன்", "சப்தரிஷி"],moon:["நம் நிலா", "இயற்கைத் துணைக்கோள்", "பள்ளங்க"],
      small:["சிறுகோள்", "வால்விண்மீன்", "எரிகல்", "விண்கல்"],mission:["இஸ்ரோ", "சந்திரயான்", "மங்கள்யான்", "ஆதித்யா", "செயற்கைக்கோள்", "விண்வெளிப் பயண"],galaxy:["பால்வழி", "விண்மீன் திரள்", "ஒளியாண்டு"]},
    ss:["சூரியக் குடும்ப", "சூரிய குடும்ப", "விண்மீன் கூட்ட", "துருவ விண்மீன்", "வால்விண்மீன்", "சிறுகோள்", "பால்வழி", "ஒளியாண்டு", "இஸ்ரோ"],
    pnames:{"1":["புதன்"],"2":["வெள்ளி"],"3":["பூமி"],"4":["செவ்வாய்"],"5":["வியாழன்"],"6":["சனி"],"7":["யுரேனஸ்"],"8":["நெப்டியூன்"]}},
  kn:{law:["ಸೌರವ್ಯೂಹ", "ಸೌರ ವ್ಯೂಹ", "ಗ್ರಹಗಳು", "ರಾತ್ರಿಯ ಆಕಾಶ", "ನಕ್ಷತ್ರಪುಂಜ", "ಧ್ರುವ ನಕ್ಷತ್ರ", "ಜ್ಯೋತಿರ್ವರ್ಷ", "ಕ್ಷುದ್ರಗ್ರಹ", "ಧೂಮಕೇತು", "ಉಲ್ಕೆಗಳು", "ಉಲ್ಕಾಪಾತ", "ಆಕಾಶಗಂಗೆ", "ಕೃತಕ ಉಪಗ್ರಹ", "ಬಾಹ್ಯಾಕಾಶ ಯಾನ", "ಇಸ್ರೋ"],
    ex:{scale:["ಪ್ರಮಾಣ ಮಾದರಿ", "ಫುಟ್‌ಬಾಲ್", "ಆಟದ ಮೈದಾನ"],orbits:["ಗ್ರಹಗಳ ಕಕ್ಷೆ", "ಕಕ್ಷೆಗಳು", "ಪರಿಭ್ರಮಣ", "ಒಂದು ವರ್ಷ"],sky:["ರಾತ್ರಿಯ ಆಕಾಶ", "ನಕ್ಷತ್ರಪುಂಜ", "ಧ್ರುವ ನಕ್ಷತ್ರ", "ಸಪ್ತರ್ಷಿ"],moon:["ನಮ್ಮ ಚಂದ್ರ", "ನೈಸರ್ಗಿಕ ಉಪಗ್ರಹ", "ಚಂದ್ರನ ಕುಳಿ"],
      small:["ಕ್ಷುದ್ರಗ್ರಹ", "ಧೂಮಕೇತು", "ಉಲ್ಕೆಗಳು", "ಉಲ್ಕಾಪಾತ", "ಉಲ್ಕಾಶಿಲೆ"],mission:["ಇಸ್ರೋ", "ಚಂದ್ರಯಾನ", "ಮಂಗಳಯಾನ", "ಆದಿತ್ಯ", "ಕೃತಕ ಉಪಗ್ರಹ", "ಬಾಹ್ಯಾಕಾಶ ಯಾನ"],galaxy:["ಆಕಾಶಗಂಗೆ", "ಗ್ಯಾಲಕ್ಸಿ", "ಜ್ಯೋತಿರ್ವರ್ಷ"]},
    ss:["ಸೌರವ್ಯೂಹ", "ಸೌರ ವ್ಯೂಹ", "ನಕ್ಷತ್ರಪುಂಜ", "ಧ್ರುವ ನಕ್ಷತ್ರ", "ಧೂಮಕೇತು", "ಕ್ಷುದ್ರಗ್ರಹ", "ಆಕಾಶಗಂಗೆ", "ಜ್ಯೋತಿರ್ವರ್ಷ", "ಇಸ್ರೋ"],
    pnames:{"1":["ಬುಧ"],"2":["ಶುಕ್ರ"],"3":["ಭೂಮಿ"],"4":["ಮಂಗಳ"],"5":["ಗುರು ಗ್ರಹ","ಬೃಹಸ್ಪತಿ"],"6":["ಶನಿ"],"7":["ಯುರೇನಸ್"],"8":["ನೆಪ್ಚೂನ್"]}}
}
});
})(window.TB);
