// Related Rates — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick,exT}=TB;
const ID='relatedrates', tx=TB.tr(ID);
const PH=1.6, K=0.5;   // person height in the shadow story (m); cone: top radius = K × height
TB.topic({
id:ID, subj:'math', ord:141, short:"dy/dt = (dy/dx)(dx/dt)",
hint:["length","speed"],
route:[{re:'related rates?|razones? de cambio relacionadas|tasas? relacionadas',kw:'rrw',s:20}],
formula:'d/dt [F(x, y)] = 0 ⇒ dy/dt',
params:{ s:{l:'p.s',u:'m',min:2,max:20,step:0.1,kind:'length'}, x:{l:'p.x',u:'m',min:0.1,max:20,step:0.1,kind:'length'}, r:{l:'p.r',u:'',min:0.05,max:5,step:0.05} },
examples:[
  {id:'ladder',set:{s:5,x:3,r:0.5}},
  {id:'balloon',set:{s:5,x:1,r:0.5}},
  {id:'cone',set:{s:6,x:2,r:0.5}},
  {id:'shadow',set:{s:6,x:4,r:1.2}}
],
calc(p){ const s=p.s, x=p.x, r=p.r;
  const xe=Math.min(x,0.98*s), y=Math.sqrt(s*s-xe*xe), dy=-xe*r/y, dth=-r/y;                 // ladder: x² + y² = L²
  const V=4/3*Math.PI*x*x*x, dR=r/(4*Math.PI*x*x), dA=2*r/x;                                 // balloon: V = 4/3 π R³
  const h=Math.min(x,s), rho=K*h, Vc=Math.PI*K*K*h*h*h/3, dh=r/(Math.PI*rho*rho);            // cone: V = π K² h³ ÷ 3
  const S=PH*x/(s-PH), dS=PH*r/(s-PH), tip=s*r/(s-PH);                                       // shadow: S ÷ 1.6 = (x + S) ÷ H
  return {ld:{xe,y,dy,dth,ang:Math.acos(xe/s)*180/Math.PI},bl:{V,dR,dA},cn:{h,rho,Vc,dh},sh:{S,dS,tip}}; },
vals(p,r,ex){ const L=k=>exT(this,ex,k);
  if(ex.id==='ladder') return [[L('s')+' L',fmt(p.s)+' m'],[L('x')+' x',fmt(r.ld.xe)+' m'],[L('y')+' y',fmt(r.ld.y)+' m'],['dx/dt',fmt(p.r)+' m/s'],['dy/dt',fmt(r.ld.dy,3)+' m/s'],['dθ/dt',fmt(r.ld.dth*180/Math.PI,3)+' °/s']];
  if(ex.id==='balloon') return [[L('x')+' R',fmt(p.x)+' m'],['dV/dt',fmt(p.r)+' m³/s'],['V',fmt(r.bl.V)+' m³'],['dR/dt',fmt(r.bl.dR,4)+' m/s'],['dA/dt',fmt(r.bl.dA,3)+' m²/s']];
  if(ex.id==='cone') return [[L('s')+' H',fmt(p.s)+' m'],[L('x')+' h',fmt(r.cn.h)+' m'],[L('y')+' ρ',fmt(r.cn.rho)+' m'],['dV/dt',fmt(p.r)+' m³/s'],['dh/dt',fmt(r.cn.dh,4)+' m/s']];
  return [[L('s')+' H',fmt(p.s)+' m'],[L('y'),fmt(PH)+' m'],[L('x')+' x',fmt(p.x)+' m'],['dx/dt',fmt(p.r)+' m/s'],[L('S')+' S',fmt(r.sh.S)+' m'],['dS/dt',fmt(r.sh.dS,3)+' m/s'],[L('tip'),fmt(r.sh.tip,3)+' m/s']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, R=fmt(p.r), M=(v,d)=>fmt(v,d).replace(/^-/,'−'), out=[], S=(k,v)=>tx('sw.'+k,v), sm=v=>Math.abs(v)<0.001?S('lt'):fmt(v,3);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={R,s:fmt(p.s),x:fmt(p.x),PH,xe:fmt(r.ld.xe),y:fmt(r.ld.y),dy:M(r.ld.dy,3),h:fmt(r.cn.h),dR:sm(r.bl.dR),rho:fmt(r.cn.rho),dh:sm(r.cn.dh),S:fmt(r.sh.S),sp:fmt(p.s-PH),dS:fmt(r.sh.dS,3),tip:fmt(r.sh.tip,3)};
  out.push(S({ladder:'ladder',balloon:'balloon',cone:'cone',shadow:'shadow'}[id],v));
  out.push(S('idea'));
  if(id==='ladder'){ out.push(S('lad1',v)); out.push(S('lad2',v)); }
  else if(id==='balloon'){ out.push(S('bal1',v)); out.push(S('bal2',v)); }
  else if(id==='cone'){ out.push(S('cone1',v)); out.push(S('cone2',v)); }
  else { out.push(S('sh1',v)); out.push(S('sh2',v)); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={s:fmt(p.s),x:fmt(ex.id==='ladder'?r.ld.xe:ex.id==='cone'?r.cn.h:p.x),r:fmt(p.r),y:fmt(r.ld.y),dy:fmt(r.ld.dy,3),dR:fmt(r.bl.dR,4),dA:fmt(r.bl.dA,3),dh:fmt(r.cn.dh,4),rho:fmt(r.cn.rho),S:fmt(r.sh.S),dS:fmt(r.sh.dS,3),tip:fmt(r.sh.tip,3)};
  return [tx('t1.'+ex.id,o),tx('t2'),tx('t3.'+ex.id,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?0:(t%4)/4; sky(c,W,H); c.save();
  if(ex.id==='ladder'){ const L=p.s, sc=Math.min(320/L,420/L), wx=170, gy=440, xs=Math.min(r.ld.xe+p.r*ph*1.5,0.98*L), ys=Math.sqrt(L*L-xs*xs);
    c.fillStyle='#a1887f'; c.fillRect(wx-40,40,40,gy-40); c.fillStyle='#7cb342'; c.fillRect(0,gy,W,H-gy);
    const fx=wx+xs*sc, ty=gy-ys*sc; c.strokeStyle='#e0c068'; c.lineWidth=9; c.beginPath(); c.moveTo(fx,gy); c.lineTo(wx,ty); c.stroke();
    c.lineWidth=3; c.strokeStyle='#bfa047'; for(let k=1;k<8;k++){ const u=k/8, px=fx+(wx-fx)*u, py=gy+(ty-gy)*u; c.beginPath(); c.moveTo(px-6,py-6); c.lineTo(px+6,py+6); c.stroke(); }
    arrow(c,fx,gy+28,fx+70,gy+28,THEME.vel,'',4); arrow(c,wx+24,ty,wx+24,ty+Math.min(90,Math.max(25,-r.ld.dy*40)),THEME.force,'',4);
    label(c,'x = '+fmt(xs)+' m',(wx+fx)/2,gy+60,THEME.vel,15); label(c,'y = '+fmt(ys)+' m',wx+90,(gy+ty)/2,THEME.force,15); label(c,'L = '+fmt(L)+' m',(wx+fx)/2+30,(gy+ty)/2-30,THEME.gold,15);
    label(c,'dx/dt = '+fmt(p.r)+' m/s',fx+120,gy+28,THEME.vel,14); label(c,'dy/dt = '+fmt(r.ld.dy,3)+' m/s',wx+150,Math.max(ty+40,70),THEME.force,14);
    readout(c,['x² + y² = L²','2x·dx/dt + 2y·dy/dt = 0','dy/dt = −x·(dx/dt) ÷ y',`= −${fmt(r.ld.xe)} × ${fmt(p.r)} ÷ ${fmt(r.ld.y)} = ${fmt(r.ld.dy,3)} m/s`],W-420,20); }
  else if(ex.id==='balloon'){ const R=p.x, cx=330, cy=260, sc=150/Math.max(R*1.6,0.5), Rn=R*(1+(fin?0:0.25*ph)), rad=Math.min(Rn*sc,190);
    c.fillStyle='#ef5350'; c.beginPath(); c.ellipse(cx,cy,rad,rad*1.08,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(cx-rad*0.35,cy-rad*0.4,rad*0.18,rad*0.28,-0.5,0,7); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy+rad*1.08); c.lineTo(cx,500); c.stroke(); c.fillStyle='#78909c'; c.fillRect(cx-60,470,50,40); c.fillRect(cx-40,440,10,30);
    const ny=Math.min(cy+rad*1.08,430); for(let k=0;k<4;k++){ const u=fin?k/4:((t*0.8+k/4)%1); c.fillStyle='rgba(57,208,255,0.8)'; c.beginPath(); c.arc(cx,440-u*(440-ny),5,0,7); c.fill(); }
    c.setLineDash([6,5]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+rad,cy); c.stroke(); c.setLineDash([]);
    label(c,'R = '+fmt(R)+' m',cx+rad/2,cy-18,THEME.gold,15); arrow(c,cx+rad+8,cy,cx+rad+60,cy,THEME.force,'',4);
    label(c,'dR/dt = '+fmt(r.bl.dR,4)+' m/s',Math.min(cx+rad+130,830),cy+40,THEME.force,14); label(c,'dV/dt = '+fmt(p.r)+' m³/s',cx-35,410,THEME.vel,14);
    readout(c,['V = 4/3 πR³','dV/dt = 4πR²·dR/dt','dR/dt = (dV/dt) ÷ (4πR²)',`= ${fmt(p.r)} ÷ (4π × ${fmt(R)}²) = ${fmt(r.bl.dR,4)} m/s`],W-420,20); }
  else if(ex.id==='cone'){ const Hc=p.s, h=r.cn.h, sc=320/Hc, ax=330, ty=90, by=ty+Hc*sc, hw=K*Hc*sc;
    const hn=fin?h:Math.min(Hc,h*(1+0.15*ph)), wl=by-hn*sc, ww=K*hn*sc;
    c.fillStyle='rgba(57,160,255,0.55)'; c.beginPath(); c.moveTo(ax,by); c.lineTo(ax-ww,wl); c.lineTo(ax+ww,wl); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(ax-hw,ty); c.lineTo(ax,by); c.lineTo(ax+hw,ty); c.stroke(); c.beginPath(); c.ellipse(ax,ty,hw,10,0,0,7); c.stroke();
    c.fillStyle='#90a4ae'; c.fillRect(ax-hw-80,ty-50,90,14); for(let k=0;k<6;k++){ c.fillStyle='#4fc3f7'; c.fillRect(ax-hw+2,ty-36+((t*90+k*30)%Math.max(20,wl-ty+30)),5,10); }
    c.setLineDash([6,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(ax+hw+30,by); c.lineTo(ax+hw+30,wl); c.stroke(); c.beginPath(); c.moveTo(ax,wl); c.lineTo(ax+ww,wl); c.stroke(); c.setLineDash([]);
    label(c,'h = '+fmt(hn)+' m',ax+hw+80,(by+wl)/2,THEME.gold,15); label(c,'ρ = '+fmt(K*hn)+' m',ax+ww/2,wl-16,THEME.vel,14); label(c,'H = '+fmt(Hc)+' m',ax-hw-60,ty+40,THEME.muted,14);
    label(c,'dh/dt = '+fmt(r.cn.dh,4)+' m/s',ax+hw+90,by-10,THEME.force,14);
    readout(c,['ρ ÷ h = '+K+'  ⇒  V = π('+K+'h)²h ÷ 3','dV/dt = π('+K+')²h²·dh/dt','dh/dt = (dV/dt) ÷ (πρ²)',`= ${fmt(p.r)} ÷ (π × ${fmt(r.cn.rho)}²) = ${fmt(r.cn.dh,4)} m/s`],W-420,20); }
  else { const Hl=p.s, gy=450, lx=120, sc=Math.min(300/Hl,560/Math.max(p.x+r.sh.S,1)), xn=p.x+(fin?0:p.r*ph*1.2), Sn=PH*xn/(Hl-PH);
    c.fillStyle='#37474f'; c.fillRect(0,gy,W,H-gy); c.fillStyle='#ffee58'; c.fillRect(0,gy+40,W,4);
    c.fillStyle='#607d8b'; c.fillRect(lx-5,gy-Hl*sc,10,Hl*sc); c.fillStyle='#fff59d'; c.beginPath(); c.arc(lx,gy-Hl*sc,12,0,7); c.fill();
    const px=lx+xn*sc, tx2=px+Sn*sc; c.fillStyle='rgba(0,0,0,0.55)'; c.fillRect(px,gy-4,Math.min(tx2,950)-px,8);
    c.strokeStyle='rgba(255,241,118,0.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(lx,gy-Hl*sc); c.lineTo(Math.min(tx2,950),gy-(tx2>950?(tx2-950)/(tx2-lx)*Hl*sc:0)); c.stroke();
    person(c,px,gy,PH*sc/90,THEME.gold);
    label(c,'x = '+fmt(xn)+' m',(lx+px)/2,gy+24,THEME.vel,14); label(c,'S = '+fmt(Sn)+' m',Math.min((px+tx2)/2,880),gy+66,THEME.force,14); label(c,'H = '+fmt(Hl)+' m',lx+60,gy-Hl*sc/2,THEME.muted,14);
    arrow(c,px,gy-PH*sc-30,px+60,gy-PH*sc-30,THEME.vel,'',4); label(c,'dx/dt = '+fmt(p.r)+' m/s',px+40,gy-PH*sc-58,THEME.vel,14);
    readout(c,['S ÷ '+PH+' = (x + S) ÷ H','S = '+PH+'x ÷ (H − '+PH+')','dS/dt = '+PH+'·(dx/dt) ÷ (H − '+PH+')',`= ${fmt(r.sh.dS,3)} m/s;  d(x + S)/dt = ${fmt(r.sh.tip,3)} m/s`],W-420,20); }
  c.restore(); },
problems(p,r,ex){ let cur;
  if(ex.id==='ladder') cur={from:true,q:tx('q1.ladder',{s:fmt(p.s),x:fmt(r.ld.xe),r:fmt(p.r)}),steps:[`y = √(${fmt(p.s)}² − ${fmt(r.ld.xe)}²) = ${fmt(r.ld.y)} m`,'2x·dx/dt + 2y·dy/dt = 0',`dy/dt = −${fmt(r.ld.xe)} × ${fmt(p.r)} ÷ ${fmt(r.ld.y)}`],ans:`dy/dt = ${fmt(r.ld.dy,3)} m/s`};
  else if(ex.id==='balloon') cur={from:true,q:tx('q1.balloon',{x:fmt(p.x),r:fmt(p.r)}),steps:['dV/dt = 4πR²·dR/dt',`dR/dt = ${fmt(p.r)} ÷ (4π × ${fmt(p.x)}²)`],ans:`dR/dt = ${fmt(r.bl.dR,4)} m/s`};
  else if(ex.id==='cone') cur={from:true,q:tx('q1.cone',{s:fmt(p.s),t:fmt(K*p.s),x:fmt(r.cn.h),r:fmt(p.r)}),steps:[`ρ = ${K}h ⇒ V = π(${K})²h³ ÷ 3`,'dV/dt = π(0.5)²h²·dh/dt = πρ²·dh/dt',`dh/dt = ${fmt(p.r)} ÷ (π × ${fmt(r.cn.rho)}²)`],ans:`dh/dt = ${fmt(r.cn.dh,4)} m/s`};
  else cur={from:true,q:tx('q1.shadow',{s:fmt(p.s),x:fmt(p.x),r:fmt(p.r)}),steps:[`S ÷ ${PH} = (x + S) ÷ ${fmt(p.s)} ⇒ S = ${PH}x ÷ ${fmt(p.s-PH)}`,`dS/dt = ${PH} × ${fmt(p.r)} ÷ ${fmt(p.s-PH)}`],ans:`dS/dt = ${fmt(r.sh.dS,3)} m/s`};
  const [L2,x2,y2]=pick([[5,3,4],[10,6,8],[13,5,12],[25,7,24],[17,8,15]]), r2=pick([0.5,1,1.5,2]);
  const q2={q:tx('q2',{L:L2,x:x2,r:r2}),steps:[`y = √(${L2}² − ${x2}²) = ${y2} m`,`dy/dt = −x·(dx/dt) ÷ y = −${x2} × ${r2} ÷ ${y2}`],ans:`${fmt(-x2*r2/y2,3)} m/s`};
  const R3=pick([0.5,1,2,3]), v3=pick([0.2,0.5,1,2]);
  const q3={q:tx('q3',{R:R3,v:v3}),steps:['dV/dt = 4πR²·dR/dt',`dR/dt = ${v3} ÷ (4π × ${R3}²) = ${fmt(v3/(4*Math.PI*R3*R3),4)} m/s`,`dA/dt = 8πR·dR/dt = 2(dV/dt) ÷ R = ${fmt(2*v3/R3,3)} m²/s`],ans:`${fmt(v3/(4*Math.PI*R3*R3),4)} m/s; ${fmt(2*v3/R3,3)} m²/s`};
  const H4=pick([6,8,10]), h4=pick([1,2,3,4]), v4=pick([1,2,3,5]), rr4=h4*0.5;
  const q4={q:tx('q4',{H:H4,R:H4/2,h:h4,v:v4}),steps:[`ρ = h ÷ 2 = ${fmt(rr4)} m`,'dV/dt = πρ²·dh/dt',`dh/dt = ${v4} ÷ (π × ${fmt(rr4)}²)`],ans:`${fmt(v4/(Math.PI*rr4*rr4),4)} m/s`};
  const H5=pick([4.5,6,7.5]), v5=pick([0.9,1.2,1.5,1.8]);
  const q5={q:tx('q5',{H:H5,v:v5}),steps:[`S ÷ 1.5 = (x + S) ÷ ${H5} ⇒ S = 1.5x ÷ ${fmt(H5-1.5)}`,`dS/dt = 1.5 × ${v5} ÷ ${fmt(H5-1.5)}`,`d(x + S)/dt = ${v5} + ${fmt(1.5*v5/(H5-1.5),3)}`],ans:`${fmt(1.5*v5/(H5-1.5),3)} m/s; ${fmt(v5+1.5*v5/(H5-1.5),3)} m/s`};
  return [cur,q2,q3,q4,q5]; },
pickEx(x){ return null; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), ex=x.ex?x.ex.id:'ladder';
  const vol=low.match(/(\d+(?:\.\d+)?)\s*(?:m³|m\^?3|cubic met)/); if(vol){ setP('r',+vol[1],'dV/dt = '+vol[1]+(ex==='cone'?' m³/s':' m³/s')); nums.forEach(n=>{ if(n.v===+vol[1]) n.kind='used'; }); }
  const L=x.byKind('length').filter(n=>n.kind==='length');
  if(ex==='balloon'){ if(L[0]){ setP('x',L[0].v*L[0].f); L[0].kind='used'; } }
  else { if(L[0]){ setP('s',L[0].v*L[0].f); L[0].kind='used'; } if(L[1]){ setP('x',L[1].v*L[1].f); L[1].kind='used'; } }
  const sp=x.byKind('speed'); if(sp[0]&&!vol){ setP('r',sp[0].v*sp[0].f,'dx/dt = '+fmt(sp[0].v*sp[0].f)+' m/s'); sp[0].kind='used'; } },
tests:[
  ["en","related rates: a 5 m ladder slides down a wall, foot 3 m out moving at 0.5 m/s. How fast is the top sliding?","ladder",{"s":5,"x":3,"r":0.5}],
  ["en","related rates balloon: radius 2 m, air pumped in at 0.8 m³/s, how fast is the radius growing?","balloon",{"x":2,"r":0.8}],
  ["en","related rates: cone tank 8 m tall, water 3 m deep, filling at 2 m³/s, how fast is the water rising?","cone",{"s":8,"x":3,"r":2}],
  ["en","street lamp 6 m high, person walks away at 1.5 m/s, 4 m from the lamp: how fast is the shadow growing?","shadow",{"s":6,"x":4,"r":1.5}],
  ["es","razones de cambio relacionadas: escalera de 10 m que resbala, pie a 6 m, se aleja a 1 m/s","ladder",{"s":10,"x":6,"r":1}],
  ["es","tasas relacionadas: globo de radio 1 m, se infla a 0.5 m³/s","balloon",{"x":1,"r":0.5}],
  ["hi","संबंधित दरें: 13 मीटर की सीढ़ी फिसल रही है, नीचे का सिरा 5 मीटर दूर, 2 m/s से","ladder",{"s":13,"x":5,"r":2}],
  ["hi","संबंधित दरें: शंकु टंकी 6 मीटर ऊँची, पानी 2 मीटर गहरा, 3 m³/s से भर रही है","cone",{"s":6,"x":2,"r":3}],
  ["te","సంబంధిత రేట్లు: 5 మీటర్ల నిచ్చెన జారుతోంది, అడుగు 4 మీటర్ల దూరం, 1 m/s","ladder",{"s":5,"x":4,"r":1}],
  ["te","సంబంధిత రేట్లు: వీధి దీపం 5 మీటర్ల ఎత్తు, మనిషి 1 m/s తో నడుస్తున్నాడు, నీడ","shadow",{"s":5,"r":1}],
  ["ta","தொடர்புடைய மாறுவீதங்கள்: பலூன் ஆரம் 3 மீட்டர், 2 m³/s காற்று","balloon",{"x":3,"r":2}],
  ["ta","தொடர்புடைய மாறுவீதங்கள்: 10 மீட்டர் ஏணி சறுக்குகிறது, அடி 6 மீட்டர் தொலைவு","ladder",{"s":10,"x":6}],
  ["kn","ಸಂಬಂಧಿತ ದರಗಳು: ಶಂಕು ತೊಟ್ಟಿ 10 ಮೀಟರ್ ಎತ್ತರ, ನೀರು 4 ಮೀಟರ್ ಆಳ, 5 m³/s","cone",{"s":10,"x":4,"r":5}],
  ["kn","ಸಂಬಂಧಿತ ದರಗಳು: ಬೀದಿ ದೀಪ 6 ಮೀಟರ್, ವ್ಯಕ್ತಿಯ ನೆರಳು ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ","shadow",{"s":6}]
],
i18n:{
 en:{
   "sw.lt":"less than 0.001","sw.ladder":"A {s} m ladder leans on a wall. Its foot is {xe} m out and slides away at {R} m/s (metres each second).","sw.balloon":"Air is pumped into a round balloon at {R} m³ each second. Right now its radius is {x} m.","sw.cone":"Water pours into a cone-shaped tank at {R} m³ each second. The water is {h} m deep.","sw.shadow":"A {PH} m tall person walks away from a {s} m street lamp at {R} m/s. They are {x} m from the lamp.","sw.idea":"<b>Related rates</b>: when two things are tied together by a rule, if one changes, the other must change too. The rule tells us how fast.","sw.lad1":"Rule: foot² + top² = ladder². The top is at √({s}² − {xe}²) = {y} m.","sw.lad2":"Top's speed = −foot × foot speed ÷ top = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>. Minus means the top slides <b>down</b>, faster and faster as it gets low.","sw.bal1":"Rule: volume = 4/3 × π × radius³. The air spreads over the whole surface, 4 × π × {x}² m².","sw.bal2":"Radius grows at {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b>. A bigger balloon grows more slowly for the same air.","sw.cone1":"In this cone the water's top radius is half its depth: {rho} m. The new water spreads over that circle, π × {rho}² m².","sw.cone2":"Depth rises at {R} ÷ (π × {rho}²) = <b>{dh} m/s</b>. It rises slower as the cone gets wider.","sw.sh1":"Similar triangles: shadow = {PH} × distance ÷ ({s} − {PH}) = {S} m long.","sw.sh2":"Shadow grows at {PH} × {R} ÷ {sp} = <b>{dS} m/s</b>, the same wherever the person is. Its tip moves at {tip} m/s.","sw.try":"Try it: change the given rate and watch the red rate on the board change in step.",
  "name":"Related Rates",
  "fsub":"write one equation linking the quantities, differentiate both sides with respect to time (chain rule), then put in the numbers",
  "idea":"When two quantities are tied together by an equation and both change with time, their rates are tied too. Differentiate the equation with respect to t: every variable picks up its own rate, like 2x·dx/dt. Then substitute the numbers at that instant.",
  "p.s":"fixed size (L, H)","p.x":"changing length now","p.r":"given rate",
  "ex.ladder":"🪜 Ladder sliding down a wall","ex.balloon":"🎈 Balloon being inflated","ex.cone":"🍦 Filling a cone-shaped tank","ex.shadow":"🚶 Shadow under a street lamp",
  "ladder.s":"ladder","ladder.x":"foot from wall","ladder.y":"top height",
  "balloon.x":"radius",
  "cone.s":"tank height","cone.x":"water depth","cone.y":"water radius",
  "shadow.s":"lamp height","shadow.x":"distance from lamp","shadow.y":"person height","shadow.S":"shadow","shadow.tip":"shadow tip speed",
  "t1.ladder":"The foot is {x} m out and moving away at {r} m/s, so the top (y = {y} m) slides down at {dy} m/s. The negative sign means y is decreasing.",
  "t1.balloon":"Air goes in at {r} m³/s. With radius {x} m the radius grows at {dR} m/s and the surface area at {dA} m²/s. The same air makes a big balloon grow more slowly.",
  "t1.cone":"Water flows in at {r} m³/s. At depth {x} m the surface radius is {rho} m and the level rises at {dh} m/s. The cone gets wider, so the level slows down as it fills.",
  "t1.shadow":"Walking at {r} m/s, {x} m from a lamp {s} m high, the shadow is {S} m long and grows at {dS} m/s; its tip moves at {tip} m/s. Neither depends on how far away you are.",
  "t2":"Method: (1) draw and name what changes; (2) write one equation linking them; (3) differentiate with respect to t, using the chain rule: d/dt (y²) = 2y·dy/dt; (4) only then substitute the numbers for this instant.",
  "t3.ladder":"Ask: the foot moves at a steady speed, so why does the top speed up as it nears the ground? (dy/dt = −x·(dx/dt) ÷ y, and y → 0.)",
  "t3.balloon":"Ask: if the radius doubles, by what factor does dR/dt change for the same pump? (It divides by 4, because dR/dt = (dV/dt) ÷ 4πR².)",
  "t3.cone":"Ask: at which depth does the level rise fastest, near the tip or near the top? (Near the tip: ρ is small, so dh/dt = (dV/dt) ÷ πρ² is large.)",
  "t3.shadow":"Ask: why is the tip speed greater than your walking speed? (The tip moves at x + S, and S also grows.)",
  "t4.ladder":"Firefighters and painters know that a slipping ladder's top drops slowly at first, then suddenly very fast.",
  "t4.balloon":"Weather balloons are filled with a steady gas flow; as they get bigger, the radius grows more and more slowly.",
  "t4.cone":"Ice-cream cones, funnels and conical water tanks on farms all fill quickly at the bottom and slowly near the top.",
  "t4.shadow":"Street lights, stage lights and sundials all use similar triangles: the shadow grows at a steady rate as you walk away.",
  "t5":"Common mistake: putting the numbers in before differentiating. A quantity that changes (like x) must stay a letter until after d/dt.",
  "q1.ladder":"On the board: a {s} m ladder leans on a wall. The foot is {x} m from the wall and slides away at {r} m/s. How fast is the top sliding down?",
  "q1.balloon":"On the board: air is pumped into a spherical balloon at {r} m³/s. How fast is the radius increasing when it is {x} m?",
  "q1.cone":"On the board: a cone tank (point down) is {s} m tall with top radius {t} m. Water flows in at {r} m³/s. How fast is the level rising when the water is {x} m deep?",
  "q1.shadow":"On the board: a 1.6 m person walks away from a {s} m lamp post at {r} m/s. How fast is the shadow growing when the person is {x} m from the post?",
  "q2":"A {L} m ladder slides down a wall. When its foot is {x} m from the wall, the foot moves out at {r} m/s. How fast is the top moving?",
  "q3":"A spherical balloon is inflated at {v} m³/s. Find dR/dt and the rate of change of the surface area when R = {R} m.",
  "q4":"A conical tank (point down) is {H} m tall with top radius {R} m. Water enters at {v} m³/s. How fast does the level rise when the water is {h} m deep?",
  "q5":"A 1.5 m student walks away from a {H} m lamp post at {v} m/s. How fast does the shadow grow, and how fast does its tip move?"
 },
 es:{
   "sw.lt":"menos de 0.001","sw.ladder":"Una escalera de {s} m se apoya en una pared. Su pie está a {xe} m y se desliza alejándose a {R} m/s (metros cada segundo).","sw.balloon":"Se bombea aire a un globo redondo a {R} m³ cada segundo. Ahora mismo su radio es {x} m.","sw.cone":"El agua cae en un depósito con forma de cono a {R} m³ cada segundo. El agua tiene {h} m de profundidad.","sw.shadow":"Una persona de {PH} m de altura se aleja de una farola de {s} m a {R} m/s. Está a {x} m de la farola.","sw.idea":"<b>Razones de cambio relacionadas</b>: cuando dos cosas están unidas por una regla, si una cambia, la otra también tiene que cambiar. La regla nos dice qué tan rápido.","sw.lad1":"Regla: pie² + parte de arriba² = escalera². La parte de arriba está a √({s}² − {xe}²) = {y} m.","sw.lad2":"Velocidad de arriba = −pie × velocidad del pie ÷ altura = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>. El signo menos significa que la parte de arriba <b>baja</b>, cada vez más rápido al acercarse al suelo.","sw.bal1":"Regla: volumen = 4/3 × π × radio³. El aire se reparte por toda la superficie, 4 × π × {x}² m².","sw.bal2":"El radio crece a {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b>. Un globo más grande crece más despacio con el mismo aire.","sw.cone1":"En este cono, el radio de la superficie del agua es la mitad de su profundidad: {rho} m. El agua nueva se reparte por ese círculo, π × {rho}² m².","sw.cone2":"La profundidad sube a {R} ÷ (π × {rho}²) = <b>{dh} m/s</b>. Sube más despacio a medida que el cono se ensancha.","sw.sh1":"Triángulos semejantes: sombra = {PH} × distancia ÷ ({s} − {PH}) = {S} m de largo.","sw.sh2":"La sombra crece a {PH} × {R} ÷ {sp} = <b>{dS} m/s</b>, igual esté donde esté la persona. Su punta se mueve a {tip} m/s.","sw.try":"Pruébalo: cambia la razón dada y mira cómo la razón roja del tablero cambia a la vez.",
  "name":"Razones de cambio relacionadas",
  "fsub":"escribe una ecuación que relacione las cantidades, deriva ambos lados respecto del tiempo (regla de la cadena) y luego sustituye los números",
  "idea":"Si dos cantidades están unidas por una ecuación y ambas cambian con el tiempo, sus razones de cambio también están unidas. Deriva la ecuación respecto de t: cada variable trae su propia razón, como 2x·dx/dt. Después sustituye los números de ese instante.",
  "p.s":"tamaño fijo (L, H)","p.x":"longitud variable ahora","p.r":"razón dada",
  "ex.ladder":"🪜 Escalera que resbala por la pared","ex.balloon":"🎈 Globo que se infla","ex.cone":"🍦 Llenado de un tanque cónico","ex.shadow":"🚶 Sombra bajo una farola",
  "ladder.s":"escalera","ladder.x":"pie a la pared","ladder.y":"altura de la punta",
  "balloon.x":"radio",
  "cone.s":"altura del tanque","cone.x":"profundidad del agua","cone.y":"radio del agua",
  "shadow.s":"altura de la farola","shadow.x":"distancia a la farola","shadow.y":"altura de la persona","shadow.S":"sombra","shadow.tip":"rapidez de la punta",
  "t1.ladder":"El pie está a {x} m y se aleja a {r} m/s, así que la punta (y = {y} m) baja a {dy} m/s. El signo negativo indica que y disminuye.",
  "t1.balloon":"Entra aire a {r} m³/s. Con radio {x} m, el radio crece a {dR} m/s y el área a {dA} m²/s. El mismo aire hace crecer más despacio un globo grande.",
  "t1.cone":"Entra agua a {r} m³/s. A {x} m de profundidad el radio de la superficie es {rho} m y el nivel sube a {dh} m/s. El cono se ensancha, así que el nivel sube cada vez más lento.",
  "t1.shadow":"Caminando a {r} m/s, a {x} m de una farola de {s} m, la sombra mide {S} m y crece a {dS} m/s; su punta se mueve a {tip} m/s. Ninguna depende de lo lejos que estés.",
  "t2":"Método: (1) dibuja y nombra lo que cambia; (2) escribe una ecuación que lo relacione; (3) deriva respecto de t con la regla de la cadena: d/dt (y²) = 2y·dy/dt; (4) solo entonces sustituye los números de este instante.",
  "t3.ladder":"Pregunta: el pie se mueve con rapidez constante; ¿por qué la punta acelera al acercarse al suelo? (dy/dt = −x·(dx/dt) ÷ y, e y → 0.)",
  "t3.balloon":"Pregunta: si el radio se duplica, ¿por cuánto cambia dR/dt con la misma bomba? (Se divide entre 4, porque dR/dt = (dV/dt) ÷ 4πR².)",
  "t3.cone":"Pregunta: ¿a qué profundidad sube más rápido el nivel, cerca de la punta o arriba? (Cerca de la punta: ρ es pequeño, así que dh/dt = (dV/dt) ÷ πρ² es grande.)",
  "t3.shadow":"Pregunta: ¿por qué la punta de la sombra va más rápido que tú? (La punta está en x + S, y S también crece.)",
  "t4.ladder":"Bomberos y pintores saben que la punta de una escalera que resbala baja despacio al principio y de pronto muy rápido.",
  "t4.balloon":"Los globos meteorológicos se llenan con un flujo constante de gas; al crecer, su radio aumenta cada vez más despacio.",
  "t4.cone":"Conos de helado, embudos y tanques cónicos de granja se llenan rápido abajo y despacio cerca del borde.",
  "t4.shadow":"Farolas, luces de escenario y relojes de sol usan triángulos semejantes: la sombra crece a ritmo constante al alejarte.",
  "t5":"Error frecuente: poner los números antes de derivar. Una cantidad que cambia (como x) debe seguir siendo letra hasta después de d/dt.",
  "q1.ladder":"En la pizarra: una escalera de {s} m se apoya en una pared. El pie está a {x} m de la pared y se aleja a {r} m/s. ¿A qué velocidad baja la punta?",
  "q1.balloon":"En la pizarra: se bombea aire a un globo esférico a {r} m³/s. ¿A qué ritmo crece el radio cuando mide {x} m?",
  "q1.cone":"En la pizarra: un tanque cónico (punta abajo) mide {s} m de alto y {t} m de radio arriba. Entra agua a {r} m³/s. ¿A qué ritmo sube el nivel cuando el agua tiene {x} m de profundidad?",
  "q1.shadow":"En la pizarra: una persona de 1.6 m se aleja de una farola de {s} m a {r} m/s. ¿A qué ritmo crece la sombra cuando está a {x} m del poste?",
  "q2":"Una escalera de {L} m resbala por una pared. Cuando el pie está a {x} m de la pared, se aleja a {r} m/s. ¿A qué velocidad se mueve la punta?",
  "q3":"Un globo esférico se infla a {v} m³/s. Halla dR/dt y la razón de cambio del área de la superficie cuando R = {R} m.",
  "q4":"Un tanque cónico (punta abajo) mide {H} m de alto y {R} m de radio arriba. Entra agua a {v} m³/s. ¿A qué ritmo sube el nivel cuando el agua tiene {h} m de profundidad?",
  "q5":"Un estudiante de 1.5 m se aleja de una farola de {H} m a {v} m/s. ¿A qué ritmo crece su sombra y a qué velocidad se mueve la punta?"
 },
 hi:{
   "sw.lt":"0.001 से कम","sw.ladder":"{s} m की सीढ़ी दीवार से टिकी है। उसका पैर {xe} m बाहर है और {R} m/s (मीटर प्रति सेकंड) से दूर खिसक रहा है।","sw.balloon":"एक गोल गुब्बारे में हर सेकंड {R} m³ हवा भरी जाती है। अभी उसकी त्रिज्या {x} m है।","sw.cone":"शंकु के आकार की टंकी में हर सेकंड {R} m³ पानी गिरता है। पानी {h} m गहरा है।","sw.shadow":"{PH} m लंबा व्यक्ति {s} m ऊँचे स्ट्रीट लैंप से {R} m/s से दूर चलता है। वह लैंप से {x} m दूर है।","sw.idea":"<b>संबंधित दरें</b>: जब दो चीज़ें किसी नियम से जुड़ी हों, तो एक बदले तो दूसरी को भी बदलना पड़ता है। नियम बताता है कि कितनी तेज़ी से।","sw.lad1":"नियम: पैर² + ऊपरी सिरा² = सीढ़ी²। ऊपरी सिरा √({s}² − {xe}²) = {y} m पर है।","sw.lad2":"ऊपरी सिरे की चाल = −पैर × पैर की चाल ÷ ऊपरी सिरा = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>। ऋण का मतलब है ऊपरी सिरा <b>नीचे</b> खिसकता है, जितना नीचे उतना तेज़।","sw.bal1":"नियम: आयतन = 4/3 × π × त्रिज्या³। हवा पूरी सतह पर फैलती है, 4 × π × {x}² m²।","sw.bal2":"त्रिज्या {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b> से बढ़ती है। उतनी ही हवा से बड़ा गुब्बारा धीरे बढ़ता है।","sw.cone1":"इस शंकु में पानी की ऊपरी त्रिज्या उसकी गहराई की आधी है: {rho} m। नया पानी उस वृत्त पर फैलता है, π × {rho}² m²।","sw.cone2":"गहराई {R} ÷ (π × {rho}²) = <b>{dh} m/s</b> से बढ़ती है। शंकु जितना चौड़ा होता है, उतना धीरे बढ़ती है।","sw.sh1":"समरूप त्रिभुज: छाया = {PH} × दूरी ÷ ({s} − {PH}) = {S} m लंबी।","sw.sh2":"छाया {PH} × {R} ÷ {sp} = <b>{dS} m/s</b> से बढ़ती है, व्यक्ति कहीं भी हो, उतनी ही। उसका सिरा {tip} m/s से चलता है।","sw.try":"करके देखो: दी गई दर बदलो और बोर्ड पर लाल दर को साथ-साथ बदलता देखो।",
  "name":"संबंधित दरें",
  "fsub":"राशियों को जोड़ने वाला एक समीकरण लिखें, दोनों पक्षों का समय के सापेक्ष अवकलन करें (श्रृंखला नियम), फिर संख्याएँ रखें",
  "idea":"जब दो राशियाँ एक समीकरण से बंधी हों और दोनों समय के साथ बदलें, तो उनकी दरें भी बंधी होती हैं। समीकरण का t के सापेक्ष अवकलन करें: हर चर अपनी दर साथ लाता है, जैसे 2x·dx/dt। फिर उस क्षण की संख्याएँ रखें।",
  "p.s":"स्थिर माप (L, H)","p.x":"अभी बदलती लंबाई","p.r":"दी गई दर",
  "ex.ladder":"🪜 दीवार से फिसलती सीढ़ी","ex.balloon":"🎈 फुलाया जा रहा गुब्बारा","ex.cone":"🍦 शंकु आकार की टंकी भरना","ex.shadow":"🚶 स्ट्रीट लैंप के नीचे परछाई",
  "ladder.s":"सीढ़ी","ladder.x":"दीवार से पाद","ladder.y":"ऊपरी सिरे की ऊँचाई",
  "balloon.x":"त्रिज्या",
  "cone.s":"टंकी की ऊँचाई","cone.x":"पानी की गहराई","cone.y":"पानी की त्रिज्या",
  "shadow.s":"लैंप की ऊँचाई","shadow.x":"लैंप से दूरी","shadow.y":"व्यक्ति की ऊँचाई","shadow.S":"परछाई","shadow.tip":"परछाई के सिरे की चाल",
  "t1.ladder":"पाद {x} m दूर है और {r} m/s से दूर जा रहा है, इसलिए ऊपरी सिरा (y = {y} m) {dy} m/s से नीचे फिसलता है। ऋण चिह्न बताता है कि y घट रहा है।",
  "t1.balloon":"हवा {r} m³/s से भरती है। त्रिज्या {x} m पर त्रिज्या {dR} m/s से और पृष्ठ क्षेत्रफल {dA} m²/s से बढ़ता है। उतनी ही हवा से बड़ा गुब्बारा धीरे बढ़ता है।",
  "t1.cone":"पानी {r} m³/s से आता है। {x} m गहराई पर सतह की त्रिज्या {rho} m है और स्तर {dh} m/s से उठता है। शंकु चौड़ा होता जाता है, इसलिए स्तर धीमा होता जाता है।",
  "t1.shadow":"{s} m ऊँचे लैंप से {x} m दूर, {r} m/s से चलने पर परछाई {S} m लंबी है और {dS} m/s से बढ़ती है; उसका सिरा {tip} m/s से चलता है। दोनों दूरी पर निर्भर नहीं।",
  "t2":"विधि: (1) चित्र बनाएँ और बदलने वाली राशियों के नाम रखें; (2) उन्हें जोड़ने वाला एक समीकरण लिखें; (3) श्रृंखला नियम से t के सापेक्ष अवकलन करें: d/dt (y²) = 2y·dy/dt; (4) उसके बाद ही इस क्षण की संख्याएँ रखें।",
  "t3.ladder":"पूछें: पाद स्थिर चाल से चलता है, फिर ऊपरी सिरा ज़मीन के पास तेज़ क्यों हो जाता है? (dy/dt = −x·(dx/dt) ÷ y, और y → 0।)",
  "t3.balloon":"पूछें: त्रिज्या दोगुनी हो तो उसी पंप से dR/dt कितने गुना बदलता है? (4 से भाग, क्योंकि dR/dt = (dV/dt) ÷ 4πR²।)",
  "t3.cone":"पूछें: स्तर किस गहराई पर सबसे तेज़ उठता है, नोक के पास या ऊपर? (नोक के पास: ρ छोटा है, इसलिए dh/dt = (dV/dt) ÷ πρ² बड़ा है।)",
  "t3.shadow":"पूछें: परछाई का सिरा आपकी चाल से तेज़ क्यों चलता है? (सिरा x + S पर है, और S भी बढ़ता है।)",
  "t4.ladder":"अग्निशामक और पेंटर जानते हैं कि फिसलती सीढ़ी का ऊपरी सिरा पहले धीरे, फिर अचानक बहुत तेज़ गिरता है।",
  "t4.balloon":"मौसम गुब्बारे स्थिर गैस प्रवाह से भरे जाते हैं; बड़े होने पर उनकी त्रिज्या धीरे-धीरे बढ़ती है।",
  "t4.cone":"आइसक्रीम कोन, कीप और खेतों की शंक्वाकार टंकियाँ नीचे जल्दी और ऊपर धीरे भरती हैं।",
  "t4.shadow":"स्ट्रीट लाइट, मंच की रोशनी और धूपघड़ी समरूप त्रिभुजों का उपयोग करती हैं: दूर जाने पर परछाई स्थिर दर से बढ़ती है।",
  "t5":"आम गलती: अवकलन से पहले संख्याएँ रख देना। बदलने वाली राशि (जैसे x) को d/dt के बाद तक अक्षर ही रहने दें।",
  "q1.ladder":"बोर्ड पर: {s} m की सीढ़ी दीवार से टिकी है। पाद दीवार से {x} m दूर है और {r} m/s से दूर फिसल रहा है। ऊपरी सिरा कितनी तेज़ी से नीचे आ रहा है?",
  "q1.balloon":"बोर्ड पर: गोलाकार गुब्बारे में {r} m³/s से हवा भरी जा रही है। त्रिज्या {x} m होने पर वह कितनी तेज़ी से बढ़ रही है?",
  "q1.cone":"बोर्ड पर: शंकु टंकी (नोक नीचे) {s} m ऊँची है, ऊपरी त्रिज्या {t} m। पानी {r} m³/s से आता है। पानी {x} m गहरा होने पर स्तर कितनी तेज़ी से उठ रहा है?",
  "q1.shadow":"बोर्ड पर: 1.6 m का व्यक्ति {s} m ऊँचे लैंप खंभे से {r} m/s से दूर जाता है। खंभे से {x} m पर परछाई कितनी तेज़ी से बढ़ रही है?",
  "q2":"{L} m की सीढ़ी दीवार से फिसलती है। पाद दीवार से {x} m पर है और {r} m/s से बाहर जाता है। ऊपरी सिरा कितनी तेज़ी से चलता है?",
  "q3":"गोलाकार गुब्बारा {v} m³/s से फुलाया जाता है। R = {R} m पर dR/dt और पृष्ठ क्षेत्रफल के परिवर्तन की दर ज्ञात करें।",
  "q4":"शंक्वाकार टंकी (नोक नीचे) {H} m ऊँची, ऊपरी त्रिज्या {R} m है। पानी {v} m³/s से आता है। पानी {h} m गहरा होने पर स्तर कितनी तेज़ी से उठता है?",
  "q5":"1.5 m का विद्यार्थी {H} m ऊँचे लैंप खंभे से {v} m/s से दूर जाता है। परछाई कितनी तेज़ी से बढ़ती है और उसका सिरा कितनी तेज़ी से चलता है?"
 },
 te:{
   "sw.lt":"0.001 కంటే తక్కువ","sw.ladder":"{s} m నిచ్చెన గోడకు ఆనుకుని ఉంది. దాని అడుగు {xe} m బయట ఉంది, {R} m/s (సెకనుకు మీటర్లు) వేగంతో దూరంగా జారుతోంది.","sw.balloon":"ఒక గుండ్రని బెలూన్‌లోకి సెకనుకు {R} m³ గాలి నింపుతున్నారు. ఇప్పుడు దాని వ్యాసార్ధం {x} m.","sw.cone":"శంకువు ఆకారపు ట్యాంకులోకి సెకనుకు {R} m³ నీరు పడుతోంది. నీరు {h} m లోతు ఉంది.","sw.shadow":"{PH} m ఎత్తున్న వ్యక్తి {s} m వీధి దీపం నుంచి {R} m/s వేగంతో దూరంగా నడుస్తున్నాడు. అతను దీపం నుంచి {x} m దూరంలో ఉన్నాడు.","sw.idea":"<b>సంబంధిత మార్పు రేట్లు</b>: రెండు విషయాలు ఒక నియమంతో ముడిపడి ఉంటే, ఒకటి మారితే మరొకటీ మారాలి. ఎంత వేగంగా అనేది నియమం చెబుతుంది.","sw.lad1":"నియమం: అడుగు² + పై కొన² = నిచ్చెన². పై కొన √({s}² − {xe}²) = {y} m వద్ద ఉంది.","sw.lad2":"పై కొన వేగం = −అడుగు × అడుగు వేగం ÷ పై కొన = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>. రుణ గుర్తు అంటే పై కొన <b>కిందికి</b> జారుతుంది, కిందికి వచ్చేకొద్దీ ఇంకా వేగంగా.","sw.bal1":"నియమం: ఘనపరిమాణం = 4/3 × π × వ్యాసార్ధం³. గాలి మొత్తం ఉపరితలంపై పరచుకుంటుంది, 4 × π × {x}² m².","sw.bal2":"వ్యాసార్ధం {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b> వేగంతో పెరుగుతుంది. అంతే గాలికి పెద్ద బెలూన్ నెమ్మదిగా పెరుగుతుంది.","sw.cone1":"ఈ శంకువులో నీటి పై వ్యాసార్ధం దాని లోతులో సగం: {rho} m. కొత్త నీరు ఆ వృత్తంపై పరచుకుంటుంది, π × {rho}² m².","sw.cone2":"లోతు {R} ÷ (π × {rho}²) = <b>{dh} m/s</b> వేగంతో పెరుగుతుంది. శంకువు వెడల్పయ్యేకొద్దీ నెమ్మదిగా పెరుగుతుంది.","sw.sh1":"సరూప త్రిభుజాలు: నీడ = {PH} × దూరం ÷ ({s} − {PH}) = {S} m పొడవు.","sw.sh2":"నీడ {PH} × {R} ÷ {sp} = <b>{dS} m/s</b> వేగంతో పెరుగుతుంది, వ్యక్తి ఎక్కడ ఉన్నా అదే. దాని కొన {tip} m/s వేగంతో కదులుతుంది.","sw.try":"ప్రయత్నించు: ఇచ్చిన రేటును మార్చు, బోర్డుపై ఎర్ర రేటు దానితో పాటే మారడం చూడు.",
  "name":"సంబంధిత మార్పు రేట్లు",
  "fsub":"రాశులను కలిపే ఒక సమీకరణం రాయండి, రెండు వైపులా కాలం దృష్ట్యా అవకలనం చేయండి (గొలుసు సూత్రం), తర్వాత సంఖ్యలు ప్రతిక్షేపించండి",
  "idea":"రెండు రాశులు ఒక సమీకరణంతో కట్టుబడి, రెండూ కాలంతో మారితే, వాటి మార్పు రేట్లు కూడా కట్టుబడి ఉంటాయి. సమీకరణాన్ని t దృష్ట్యా అవకలనం చేయండి: ప్రతి చరరాశి తన రేటును తెస్తుంది, ఉదా. 2x·dx/dt. తర్వాత ఆ క్షణపు సంఖ్యలు ప్రతిక్షేపించండి.",
  "p.s":"స్థిర కొలత (L, H)","p.x":"ఇప్పుడు మారే పొడవు","p.r":"ఇచ్చిన రేటు",
  "ex.ladder":"🪜 గోడ నుంచి జారే నిచ్చెన","ex.balloon":"🎈 ఊదుతున్న బెలూన్","ex.cone":"🍦 శంకువు ఆకార ట్యాంకు నింపడం","ex.shadow":"🚶 వీధి దీపం కింద నీడ",
  "ladder.s":"నిచ్చెన","ladder.x":"గోడ నుంచి అడుగు","ladder.y":"పై చివర ఎత్తు",
  "balloon.x":"వ్యాసార్ధం",
  "cone.s":"ట్యాంకు ఎత్తు","cone.x":"నీటి లోతు","cone.y":"నీటి వ్యాసార్ధం",
  "shadow.s":"దీపం ఎత్తు","shadow.x":"దీపం నుంచి దూరం","shadow.y":"మనిషి ఎత్తు","shadow.S":"నీడ","shadow.tip":"నీడ చివర వేగం",
  "t1.ladder":"అడుగు {x} m దూరంలో ఉండి {r} m/s తో దూరం జరుగుతోంది, కాబట్టి పై చివర (y = {y} m) {dy} m/s తో కిందకు జారుతుంది. ఋణ గుర్తు y తగ్గుతోందని చెబుతుంది.",
  "t1.balloon":"గాలి {r} m³/s తో లోపలికి వెళ్తుంది. వ్యాసార్ధం {x} m వద్ద వ్యాసార్ధం {dR} m/s తో, ఉపరితల వైశాల్యం {dA} m²/s తో పెరుగుతాయి. అదే గాలితో పెద్ద బెలూన్ నెమ్మదిగా పెరుగుతుంది.",
  "t1.cone":"నీరు {r} m³/s తో వస్తుంది. {x} m లోతు వద్ద ఉపరితల వ్యాసార్ధం {rho} m, మట్టం {dh} m/s తో పెరుగుతుంది. శంకువు వెడల్పవుతుంది కాబట్టి మట్టం నెమ్మదిస్తుంది.",
  "t1.shadow":"{s} m ఎత్తైన దీపం నుంచి {x} m దూరంలో {r} m/s తో నడిస్తే నీడ {S} m పొడవు, {dS} m/s తో పెరుగుతుంది; దాని చివర {tip} m/s తో కదులుతుంది. రెండూ దూరంపై ఆధారపడవు.",
  "t2":"పద్ధతి: (1) బొమ్మ గీసి మారే రాశులకు పేర్లు పెట్టండి; (2) వాటిని కలిపే ఒక సమీకరణం రాయండి; (3) గొలుసు సూత్రంతో t దృష్ట్యా అవకలనం చేయండి: d/dt (y²) = 2y·dy/dt; (4) ఆ తర్వాతే ఈ క్షణపు సంఖ్యలు ప్రతిక్షేపించండి.",
  "t3.ladder":"అడగండి: అడుగు స్థిర వేగంతో కదులుతుంటే, పై చివర నేలకు దగ్గరయ్యేకొద్దీ ఎందుకు వేగమవుతుంది? (dy/dt = −x·(dx/dt) ÷ y, y → 0.)",
  "t3.balloon":"అడగండి: వ్యాసార్ధం రెట్టింపైతే అదే పంపుతో dR/dt ఎన్ని రెట్లు మారుతుంది? (4 తో భాగించబడుతుంది, ఎందుకంటే dR/dt = (dV/dt) ÷ 4πR².)",
  "t3.cone":"అడగండి: మట్టం ఏ లోతులో వేగంగా పెరుగుతుంది, మొన దగ్గరా పైనా? (మొన దగ్గర: ρ చిన్నది, కాబట్టి dh/dt = (dV/dt) ÷ πρ² పెద్దది.)",
  "t3.shadow":"అడగండి: నీడ చివర మీ నడక వేగం కంటే ఎందుకు వేగంగా కదులుతుంది? (చివర x + S వద్ద ఉంది, S కూడా పెరుగుతుంది.)",
  "t4.ladder":"జారే నిచ్చెన పై చివర మొదట నెమ్మదిగా, తర్వాత హఠాత్తుగా చాలా వేగంగా పడుతుందని అగ్నిమాపక సిబ్బంది, పెయింటర్లకు తెలుసు.",
  "t4.balloon":"వాతావరణ బెలూన్లను స్థిర వాయు ప్రవాహంతో నింపుతారు; పెద్దవయ్యేకొద్దీ వాటి వ్యాసార్ధం నెమ్మదిగా పెరుగుతుంది.",
  "t4.cone":"ఐస్‌క్రీమ్ కోన్లు, గరాటులు, పొలాల్లోని శంకువు ట్యాంకులు కింద త్వరగా, పైన నెమ్మదిగా నిండుతాయి.",
  "t4.shadow":"వీధి దీపాలు, వేదిక లైట్లు, సూర్య గడియారాలు సరూప త్రిభుజాలను వాడతాయి: దూరంగా నడిచేకొద్దీ నీడ స్థిర రేటుతో పెరుగుతుంది.",
  "t5":"సాధారణ తప్పు: అవకలనానికి ముందే సంఖ్యలు పెట్టడం. మారే రాశి (x లాంటిది) d/dt తర్వాత వరకు అక్షరంగానే ఉండాలి.",
  "q1.ladder":"బోర్డుపై: {s} m నిచ్చెన గోడకు ఆనింది. అడుగు గోడ నుంచి {x} m దూరంలో ఉండి {r} m/s తో దూరం జారుతోంది. పై చివర ఎంత వేగంగా కిందకు జారుతోంది?",
  "q1.balloon":"బోర్డుపై: గోళాకార బెలూన్‌లోకి {r} m³/s తో గాలి పంపుతున్నారు. వ్యాసార్ధం {x} m ఉన్నప్పుడు అది ఎంత వేగంగా పెరుగుతోంది?",
  "q1.cone":"బోర్డుపై: శంకువు ట్యాంకు (మొన కిందకు) {s} m ఎత్తు, పై వ్యాసార్ధం {t} m. నీరు {r} m³/s తో వస్తోంది. నీరు {x} m లోతు ఉన్నప్పుడు మట్టం ఎంత వేగంగా పెరుగుతోంది?",
  "q1.shadow":"బోర్డుపై: 1.6 m ఎత్తైన మనిషి {s} m దీప స్తంభం నుంచి {r} m/s తో దూరంగా నడుస్తాడు. స్తంభం నుంచి {x} m వద్ద నీడ ఎంత వేగంగా పెరుగుతోంది?",
  "q2":"{L} m నిచ్చెన గోడ నుంచి జారుతోంది. అడుగు గోడ నుంచి {x} m వద్ద ఉండి {r} m/s తో బయటికి కదులుతోంది. పై చివర ఎంత వేగంగా కదులుతోంది?",
  "q3":"గోళాకార బెలూన్ {v} m³/s తో ఊదబడుతోంది. R = {R} m వద్ద dR/dt, ఉపరితల వైశాల్య మార్పు రేటు కనుగొనండి.",
  "q4":"శంకువు ట్యాంకు (మొన కిందకు) {H} m ఎత్తు, పై వ్యాసార్ధం {R} m. నీరు {v} m³/s తో వస్తోంది. నీరు {h} m లోతులో ఉన్నప్పుడు మట్టం ఎంత వేగంగా పెరుగుతుంది?",
  "q5":"1.5 m విద్యార్థి {H} m దీప స్తంభం నుంచి {v} m/s తో దూరంగా నడుస్తాడు. నీడ ఎంత వేగంగా పెరుగుతుంది, దాని చివర ఎంత వేగంగా కదులుతుంది?"
 },
 ta:{
   "sw.lt":"0.001 ஐ விடக் குறைவு","sw.ladder":"{s} m ஏணி சுவரில் சாய்ந்துள்ளது. அதன் அடி {xe} m வெளியே உள்ளது, {R} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் விலகிச் சறுக்குகிறது.","sw.balloon":"ஒரு உருண்டை பலூனில் வினாடிக்கு {R} m³ காற்று செலுத்தப்படுகிறது. இப்போது அதன் ஆரம் {x} m.","sw.cone":"கூம்பு வடிவத் தொட்டியில் வினாடிக்கு {R} m³ நீர் ஊற்றப்படுகிறது. நீர் {h} m ஆழம் உள்ளது.","sw.shadow":"{PH} m உயர மனிதர் {s} m தெருவிளக்கிலிருந்து {R} m/s வேகத்தில் விலகி நடக்கிறார். அவர் விளக்கிலிருந்து {x} m தொலைவில் உள்ளார்.","sw.idea":"<b>தொடர்புடைய மாறுவீதங்கள்</b>: இரண்டு விஷயங்கள் ஒரு விதியால் பிணைக்கப்பட்டிருந்தால், ஒன்று மாறினால் மற்றதும் மாற வேண்டும். எவ்வளவு வேகமாக என்பதை விதி சொல்கிறது.","sw.lad1":"விதி: அடி² + உச்சி² = ஏணி². உச்சி √({s}² − {xe}²) = {y} m இல் உள்ளது.","sw.lad2":"உச்சியின் வேகம் = −அடி × அடியின் வேகம் ÷ உச்சி = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>. கழித்தல் குறி என்றால் உச்சி <b>கீழே</b> சறுக்குகிறது, தாழத் தாழ இன்னும் வேகமாக.","sw.bal1":"விதி: கனஅளவு = 4/3 × π × ஆரம்³. காற்று முழு மேற்பரப்பிலும் பரவுகிறது, 4 × π × {x}² m².","sw.bal2":"ஆரம் {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b> வேகத்தில் வளர்கிறது. அதே காற்றுக்குப் பெரிய பலூன் மெதுவாக வளர்கிறது.","sw.cone1":"இந்தக் கூம்பில் நீரின் மேல் ஆரம் அதன் ஆழத்தில் பாதி: {rho} m. புதிய நீர் அந்த வட்டத்தின் மேல் பரவுகிறது, π × {rho}² m².","sw.cone2":"ஆழம் {R} ÷ (π × {rho}²) = <b>{dh} m/s</b> வேகத்தில் உயர்கிறது. கூம்பு அகலமாக ஆக மெதுவாக உயர்கிறது.","sw.sh1":"வடிவொத்த முக்கோணங்கள்: நிழல் = {PH} × தொலைவு ÷ ({s} − {PH}) = {S} m நீளம்.","sw.sh2":"நிழல் {PH} × {R} ÷ {sp} = <b>{dS} m/s</b> வேகத்தில் வளர்கிறது, மனிதர் எங்கிருந்தாலும் அதே. அதன் நுனி {tip} m/s வேகத்தில் நகர்கிறது.","sw.try":"செய்து பார்: கொடுத்த வீதத்தை மாற்றி, பலகையில் சிவப்பு வீதம் உடனுக்குடன் மாறுவதைப் பார்.",
  "name":"தொடர்புடைய மாறுவீதங்கள்",
  "fsub":"அளவுகளை இணைக்கும் ஒரு சமன்பாட்டை எழுதி, இருபுறமும் நேரத்தைப் பொறுத்து வகையிட்டு (சங்கிலி விதி), பிறகு எண்களைப் பிரதியிடுக",
  "idea":"இரண்டு அளவுகள் ஒரு சமன்பாட்டால் இணைக்கப்பட்டு இரண்டும் நேரத்துடன் மாறினால், அவற்றின் மாறுவீதங்களும் இணைந்தவையே. சமன்பாட்டை t ஐப் பொறுத்து வகையிடுக: ஒவ்வொரு மாறியும் தன் மாறுவீதத்தைக் கொண்டுவரும், எ.கா. 2x·dx/dt. பிறகு அந்தக் கணத்தின் எண்களைப் பிரதியிடுக.",
  "p.s":"நிலையான அளவு (L, H)","p.x":"இப்போது மாறும் நீளம்","p.r":"கொடுக்கப்பட்ட மாறுவீதம்",
  "ex.ladder":"🪜 சுவரில் சறுக்கும் ஏணி","ex.balloon":"🎈 ஊதப்படும் பலூன்","ex.cone":"🍦 கூம்பு வடிவத் தொட்டியை நிரப்புதல்","ex.shadow":"🚶 தெரு விளக்கின் கீழ் நிழல்",
  "ladder.s":"ஏணி","ladder.x":"சுவரிலிருந்து அடி","ladder.y":"மேல் முனை உயரம்",
  "balloon.x":"ஆரம்",
  "cone.s":"தொட்டி உயரம்","cone.x":"நீர் ஆழம்","cone.y":"நீர் ஆரம்",
  "shadow.s":"விளக்கு உயரம்","shadow.x":"விளக்கிலிருந்து தொலைவு","shadow.y":"மனிதர் உயரம்","shadow.S":"நிழல்","shadow.tip":"நிழல் முனை வேகம்",
  "t1.ladder":"அடி {x} m தொலைவில் {r} m/s இல் விலகுகிறது, எனவே மேல் முனை (y = {y} m) {dy} m/s இல் கீழே சறுக்குகிறது. குறை குறி y குறைகிறது என்று காட்டுகிறது.",
  "t1.balloon":"காற்று {r} m³/s இல் உள்ளே செல்கிறது. ஆரம் {x} m இல் ஆரம் {dR} m/s இலும் மேற்பரப்பு {dA} m²/s இலும் வளர்கின்றன. அதே காற்றால் பெரிய பலூன் மெதுவாக வளர்கிறது.",
  "t1.cone":"நீர் {r} m³/s இல் வருகிறது. {x} m ஆழத்தில் மேற்பரப்பு ஆரம் {rho} m, மட்டம் {dh} m/s இல் உயர்கிறது. கூம்பு அகலமாவதால் மட்டம் மெதுவாகிறது.",
  "t1.shadow":"{s} m உயர விளக்கிலிருந்து {x} m தொலைவில் {r} m/s இல் நடந்தால் நிழல் {S} m நீளம், {dS} m/s இல் வளர்கிறது; அதன் முனை {tip} m/s இல் நகர்கிறது. இரண்டும் தொலைவைச் சார்ந்தவை அல்ல.",
  "t2":"முறை: (1) படம் வரைந்து மாறும் அளவுகளுக்குப் பெயரிடுக; (2) அவற்றை இணைக்கும் ஒரு சமன்பாட்டை எழுதுக; (3) சங்கிலி விதியுடன் t ஐப் பொறுத்து வகையிடுக: d/dt (y²) = 2y·dy/dt; (4) அதன் பிறகே இந்தக் கணத்தின் எண்களைப் பிரதியிடுக.",
  "t3.ladder":"கேளுங்கள்: அடி சீரான வேகத்தில் நகர்ந்தால், மேல் முனை தரையை நெருங்கும்போது ஏன் வேகமாகிறது? (dy/dt = −x·(dx/dt) ÷ y, y → 0.)",
  "t3.balloon":"கேளுங்கள்: ஆரம் இரட்டிப்பானால் அதே பம்புடன் dR/dt எத்தனை மடங்கு மாறும்? (4 ஆல் வகுபடும், ஏனெனில் dR/dt = (dV/dt) ÷ 4πR².)",
  "t3.cone":"கேளுங்கள்: மட்டம் எந்த ஆழத்தில் வேகமாக உயர்கிறது, முனை அருகிலா மேலேயா? (முனை அருகில்: ρ சிறியது, எனவே dh/dt = (dV/dt) ÷ πρ² பெரியது.)",
  "t3.shadow":"கேளுங்கள்: நிழலின் முனை உங்கள் நடை வேகத்தைவிட ஏன் வேகமாக நகர்கிறது? (முனை x + S இல் உள்ளது, S உம் வளர்கிறது.)",
  "t4.ladder":"சறுக்கும் ஏணியின் மேல் முனை முதலில் மெதுவாகவும் பிறகு திடீரென மிக வேகமாகவும் விழும் என்று தீயணைப்பு வீரர்களும் வண்ணம் பூசுபவர்களும் அறிவர்.",
  "t4.balloon":"வானிலை பலூன்கள் சீரான வாயு ஓட்டத்தால் நிரப்பப்படுகின்றன; பெரிதாகும்போது அவற்றின் ஆரம் மெதுவாக வளர்கிறது.",
  "t4.cone":"ஐஸ்கிரீம் கூம்புகள், புனல்கள், பண்ணைகளின் கூம்புத் தொட்டிகள் கீழே விரைவாகவும் மேலே மெதுவாகவும் நிரம்புகின்றன.",
  "t4.shadow":"தெரு விளக்குகள், மேடை விளக்குகள், சூரியக் கடிகாரங்கள் வடிவொத்த முக்கோணங்களைப் பயன்படுத்துகின்றன: விலகி நடக்கும்போது நிழல் சீரான வீதத்தில் வளர்கிறது.",
  "t5":"பொதுவான தவறு: வகையிடுவதற்கு முன் எண்களைப் போடுவது. மாறும் அளவு (x போன்றது) d/dt க்குப் பிறகு வரை எழுத்தாகவே இருக்க வேண்டும்.",
  "q1.ladder":"பலகையில்: {s} m ஏணி சுவரில் சாய்ந்துள்ளது. அடி சுவரிலிருந்து {x} m தொலைவில் {r} m/s இல் விலகிச் சறுக்குகிறது. மேல் முனை எவ்வளவு வேகமாக கீழிறங்குகிறது?",
  "q1.balloon":"பலகையில்: கோள வடிவ பலூனில் {r} m³/s இல் காற்று செலுத்தப்படுகிறது. ஆரம் {x} m ஆக இருக்கும்போது அது எவ்வளவு வேகமாக வளர்கிறது?",
  "q1.cone":"பலகையில்: கூம்புத் தொட்டி (முனை கீழே) {s} m உயரம், மேல் ஆரம் {t} m. நீர் {r} m³/s இல் வருகிறது. நீர் {x} m ஆழத்தில் இருக்கும்போது மட்டம் எவ்வளவு வேகமாக உயர்கிறது?",
  "q1.shadow":"பலகையில்: 1.6 m உயர மனிதர் {s} m விளக்குக் கம்பத்திலிருந்து {r} m/s இல் விலகி நடக்கிறார். கம்பத்திலிருந்து {x} m இல் நிழல் எவ்வளவு வேகமாக வளர்கிறது?",
  "q2":"{L} m ஏணி சுவரில் சறுக்குகிறது. அடி சுவரிலிருந்து {x} m இல் இருக்கும்போது {r} m/s இல் வெளியே நகர்கிறது. மேல் முனை எவ்வளவு வேகமாக நகர்கிறது?",
  "q3":"கோள பலூன் {v} m³/s இல் ஊதப்படுகிறது. R = {R} m இல் dR/dt மற்றும் மேற்பரப்பு மாறுவீதம் காண்க.",
  "q4":"கூம்புத் தொட்டி (முனை கீழே) {H} m உயரம், மேல் ஆரம் {R} m. நீர் {v} m³/s இல் நுழைகிறது. நீர் {h} m ஆழத்தில் மட்டம் எவ்வளவு வேகமாக உயர்கிறது?",
  "q5":"1.5 m மாணவர் {H} m விளக்குக் கம்பத்திலிருந்து {v} m/s இல் விலகி நடக்கிறார். நிழல் எவ்வளவு வேகமாக வளர்கிறது, அதன் முனை எவ்வளவு வேகமாக நகர்கிறது?"
 },
 kn:{
   "sw.lt":"0.001 ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.ladder":"{s} m ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿದೆ. ಅದರ ಪಾದ {xe} m ಹೊರಗಿದೆ ಮತ್ತು {R} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ದೂರ ಜಾರುತ್ತಿದೆ.","sw.balloon":"ಒಂದು ದುಂಡನೆಯ ಬಲೂನಿಗೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {R} m³ ಗಾಳಿ ತುಂಬಲಾಗುತ್ತಿದೆ. ಈಗ ಅದರ ತ್ರಿಜ್ಯ {x} m.","sw.cone":"ಶಂಕುವಿನ ಆಕಾರದ ತೊಟ್ಟಿಗೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {R} m³ ನೀರು ಸುರಿಯುತ್ತಿದೆ. ನೀರು {h} m ಆಳವಿದೆ.","sw.shadow":"{PH} m ಎತ್ತರದ ವ್ಯಕ್ತಿ {s} m ಬೀದಿದೀಪದಿಂದ {R} m/s ವೇಗದಲ್ಲಿ ದೂರ ನಡೆಯುತ್ತಾರೆ. ಅವರು ದೀಪದಿಂದ {x} m ದೂರದಲ್ಲಿದ್ದಾರೆ.","sw.idea":"<b>ಸಂಬಂಧಿತ ದರಗಳು</b>: ಎರಡು ವಿಷಯಗಳು ಒಂದು ನಿಯಮದಿಂದ ಬಂಧಿಸಲ್ಪಟ್ಟಿದ್ದರೆ, ಒಂದು ಬದಲಾದರೆ ಇನ್ನೊಂದೂ ಬದಲಾಗಬೇಕು. ಎಷ್ಟು ವೇಗವಾಗಿ ಎಂದು ನಿಯಮ ಹೇಳುತ್ತದೆ.","sw.lad1":"ನಿಯಮ: ಪಾದ² + ತುದಿ² = ಏಣಿ². ತುದಿ √({s}² − {xe}²) = {y} m ನಲ್ಲಿದೆ.","sw.lad2":"ತುದಿಯ ವೇಗ = −ಪಾದ × ಪಾದದ ವೇಗ ÷ ತುದಿ = −{xe} × {R} ÷ {y} = <b>{dy} m/s</b>. ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ತುದಿ <b>ಕೆಳಗೆ</b> ಜಾರುತ್ತದೆ, ಕೆಳಗೆ ಬಂದಂತೆ ಇನ್ನೂ ವೇಗವಾಗಿ.","sw.bal1":"ನಿಯಮ: ಘನಫಲ = 4/3 × π × ತ್ರಿಜ್ಯ³. ಗಾಳಿ ಇಡೀ ಮೇಲ್ಮೈ ಮೇಲೆ ಹರಡುತ್ತದೆ, 4 × π × {x}² m².","sw.bal2":"ತ್ರಿಜ್ಯ {R} ÷ (4 × π × {x}²) = <b>{dR} m/s</b> ವೇಗದಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ. ಅಷ್ಟೇ ಗಾಳಿಗೆ ದೊಡ್ಡ ಬಲೂನು ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.cone1":"ಈ ಶಂಕುವಿನಲ್ಲಿ ನೀರಿನ ಮೇಲಿನ ತ್ರಿಜ್ಯ ಅದರ ಆಳದ ಅರ್ಧ: {rho} m. ಹೊಸ ನೀರು ಆ ವೃತ್ತದ ಮೇಲೆ ಹರಡುತ್ತದೆ, π × {rho}² m².","sw.cone2":"ಆಳ {R} ÷ (π × {rho}²) = <b>{dh} m/s</b> ವೇಗದಲ್ಲಿ ಏರುತ್ತದೆ. ಶಂಕು ಅಗಲವಾದಂತೆ ನಿಧಾನವಾಗಿ ಏರುತ್ತದೆ.","sw.sh1":"ಸಮರೂಪ ತ್ರಿಭುಜಗಳು: ನೆರಳು = {PH} × ದೂರ ÷ ({s} − {PH}) = {S} m ಉದ್ದ.","sw.sh2":"ನೆರಳು {PH} × {R} ÷ {sp} = <b>{dS} m/s</b> ವೇಗದಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ, ವ್ಯಕ್ತಿ ಎಲ್ಲೇ ಇದ್ದರೂ ಅದೇ. ಅದರ ತುದಿ {tip} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಕೊಟ್ಟ ದರ ಬದಲಿಸು, ಫಲಕದ ಮೇಲಿನ ಕೆಂಪು ದರ ಜೊತೆಜೊತೆಗೇ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸಂಬಂಧಿತ ದರಗಳು",
  "fsub":"ಪರಿಮಾಣಗಳನ್ನು ಜೋಡಿಸುವ ಒಂದು ಸಮೀಕರಣ ಬರೆಯಿರಿ, ಎರಡೂ ಕಡೆ ಕಾಲಕ್ಕೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿ (ಸರಪಳಿ ನಿಯಮ), ನಂತರ ಸಂಖ್ಯೆಗಳನ್ನು ಆದೇಶಿಸಿ",
  "idea":"ಎರಡು ಪರಿಮಾಣಗಳು ಒಂದು ಸಮೀಕರಣದಿಂದ ಬಂಧಿತವಾಗಿದ್ದು ಎರಡೂ ಕಾಲದೊಂದಿಗೆ ಬದಲಾದರೆ, ಅವುಗಳ ದರಗಳೂ ಬಂಧಿತವಾಗಿರುತ್ತವೆ. ಸಮೀಕರಣವನ್ನು t ಗೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿ: ಪ್ರತಿ ಚರವೂ ತನ್ನ ದರವನ್ನು ತರುತ್ತದೆ, ಉದಾ. 2x·dx/dt. ನಂತರ ಆ ಕ್ಷಣದ ಸಂಖ್ಯೆಗಳನ್ನು ಆದೇಶಿಸಿ.",
  "p.s":"ಸ್ಥಿರ ಅಳತೆ (L, H)","p.x":"ಈಗ ಬದಲಾಗುವ ಉದ್ದ","p.r":"ಕೊಟ್ಟ ದರ",
  "ex.ladder":"🪜 ಗೋಡೆಯಿಂದ ಜಾರುವ ಏಣಿ","ex.balloon":"🎈 ಊದಲಾಗುತ್ತಿರುವ ಬಲೂನ್","ex.cone":"🍦 ಶಂಕು ಆಕಾರದ ತೊಟ್ಟಿ ತುಂಬುವುದು","ex.shadow":"🚶 ಬೀದಿ ದೀಪದ ಕೆಳಗೆ ನೆರಳು",
  "ladder.s":"ಏಣಿ","ladder.x":"ಗೋಡೆಯಿಂದ ಬುಡ","ladder.y":"ಮೇಲಿನ ತುದಿಯ ಎತ್ತರ",
  "balloon.x":"ತ್ರಿಜ್ಯ",
  "cone.s":"ತೊಟ್ಟಿಯ ಎತ್ತರ","cone.x":"ನೀರಿನ ಆಳ","cone.y":"ನೀರಿನ ತ್ರಿಜ್ಯ",
  "shadow.s":"ದೀಪದ ಎತ್ತರ","shadow.x":"ದೀಪದಿಂದ ದೂರ","shadow.y":"ವ್ಯಕ್ತಿಯ ಎತ್ತರ","shadow.S":"ನೆರಳು","shadow.tip":"ನೆರಳಿನ ತುದಿಯ ವೇಗ",
  "t1.ladder":"ಬುಡ {x} m ದೂರದಲ್ಲಿದ್ದು {r} m/s ವೇಗದಲ್ಲಿ ದೂರ ಸರಿಯುತ್ತಿದೆ, ಆದ್ದರಿಂದ ಮೇಲಿನ ತುದಿ (y = {y} m) {dy} m/s ವೇಗದಲ್ಲಿ ಕೆಳಗೆ ಜಾರುತ್ತದೆ. ಋಣ ಚಿಹ್ನೆ y ಕಡಿಮೆಯಾಗುತ್ತಿದೆ ಎನ್ನುತ್ತದೆ.",
  "t1.balloon":"ಗಾಳಿ {r} m³/s ದರದಲ್ಲಿ ಒಳಗೆ ಹೋಗುತ್ತದೆ. ತ್ರಿಜ್ಯ {x} m ಇದ್ದಾಗ ತ್ರಿಜ್ಯ {dR} m/s ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {dA} m²/s ದರದಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ. ಅದೇ ಗಾಳಿಯಿಂದ ದೊಡ್ಡ ಬಲೂನ್ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.",
  "t1.cone":"ನೀರು {r} m³/s ದರದಲ್ಲಿ ಬರುತ್ತದೆ. {x} m ಆಳದಲ್ಲಿ ಮೇಲ್ಮೈ ತ್ರಿಜ್ಯ {rho} m, ಮಟ್ಟ {dh} m/s ದರದಲ್ಲಿ ಏರುತ್ತದೆ. ಶಂಕು ಅಗಲವಾಗುವುದರಿಂದ ಮಟ್ಟ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t1.shadow":"{s} m ಎತ್ತರದ ದೀಪದಿಂದ {x} m ದೂರದಲ್ಲಿ {r} m/s ವೇಗದಲ್ಲಿ ನಡೆದರೆ ನೆರಳು {S} m ಉದ್ದ, {dS} m/s ದರದಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ; ಅದರ ತುದಿ {tip} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಎರಡೂ ದೂರವನ್ನು ಅವಲಂಬಿಸುವುದಿಲ್ಲ.",
  "t2":"ವಿಧಾನ: (1) ಚಿತ್ರ ಬರೆದು ಬದಲಾಗುವ ಪರಿಮಾಣಗಳಿಗೆ ಹೆಸರಿಡಿ; (2) ಅವುಗಳನ್ನು ಜೋಡಿಸುವ ಒಂದು ಸಮೀಕರಣ ಬರೆಯಿರಿ; (3) ಸರಪಳಿ ನಿಯಮದಿಂದ t ಗೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿ: d/dt (y²) = 2y·dy/dt; (4) ಅದರ ನಂತರವೇ ಈ ಕ್ಷಣದ ಸಂಖ್ಯೆಗಳನ್ನು ಆದೇಶಿಸಿ.",
  "t3.ladder":"ಕೇಳಿ: ಬುಡ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಚಲಿಸಿದರೆ, ಮೇಲಿನ ತುದಿ ನೆಲದ ಹತ್ತಿರ ಏಕೆ ವೇಗವಾಗುತ್ತದೆ? (dy/dt = −x·(dx/dt) ÷ y, ಮತ್ತು y → 0.)",
  "t3.balloon":"ಕೇಳಿ: ತ್ರಿಜ್ಯ ಎರಡರಷ್ಟಾದರೆ ಅದೇ ಪಂಪ್‌ನಿಂದ dR/dt ಎಷ್ಟು ಪಟ್ಟು ಬದಲಾಗುತ್ತದೆ? (4 ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ, ಏಕೆಂದರೆ dR/dt = (dV/dt) ÷ 4πR².)",
  "t3.cone":"ಕೇಳಿ: ಮಟ್ಟ ಯಾವ ಆಳದಲ್ಲಿ ಅತಿ ವೇಗವಾಗಿ ಏರುತ್ತದೆ, ತುದಿಯ ಹತ್ತಿರವೇ ಮೇಲೆಯೇ? (ತುದಿಯ ಹತ್ತಿರ: ρ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ dh/dt = (dV/dt) ÷ πρ² ದೊಡ್ಡದು.)",
  "t3.shadow":"ಕೇಳಿ: ನೆರಳಿನ ತುದಿ ನಿಮ್ಮ ನಡಿಗೆಯ ವೇಗಕ್ಕಿಂತ ಏಕೆ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ? (ತುದಿ x + S ನಲ್ಲಿದೆ, S ಕೂಡ ಬೆಳೆಯುತ್ತದೆ.)",
  "t4.ladder":"ಜಾರುವ ಏಣಿಯ ಮೇಲಿನ ತುದಿ ಮೊದಲು ನಿಧಾನವಾಗಿ, ನಂತರ ಥಟ್ಟನೆ ತುಂಬಾ ವೇಗವಾಗಿ ಬೀಳುತ್ತದೆ ಎಂದು ಅಗ್ನಿಶಾಮಕರು ಮತ್ತು ಬಣ್ಣ ಬಳಿಯುವವರು ಬಲ್ಲರು.",
  "t4.balloon":"ಹವಾಮಾನ ಬಲೂನ್‌ಗಳನ್ನು ಸ್ಥಿರ ಅನಿಲ ಹರಿವಿನಿಂದ ತುಂಬುತ್ತಾರೆ; ದೊಡ್ಡದಾದಂತೆ ಅವುಗಳ ತ್ರಿಜ್ಯ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.",
  "t4.cone":"ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್, ಆಲಿಕೆ ಮತ್ತು ಹೊಲಗಳ ಶಂಕು ತೊಟ್ಟಿಗಳು ಕೆಳಗೆ ಬೇಗ, ಮೇಲೆ ನಿಧಾನವಾಗಿ ತುಂಬುತ್ತವೆ.",
  "t4.shadow":"ಬೀದಿ ದೀಪ, ವೇದಿಕೆ ದೀಪ ಮತ್ತು ಸೂರ್ಯ ಗಡಿಯಾರಗಳು ಸಮರೂಪ ತ್ರಿಭುಜಗಳನ್ನು ಬಳಸುತ್ತವೆ: ದೂರ ನಡೆದಂತೆ ನೆರಳು ಸ್ಥಿರ ದರದಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ.",
  "t5":"ಸಾಮಾನ್ಯ ತಪ್ಪು: ಅವಕಲಿಸುವ ಮೊದಲೇ ಸಂಖ್ಯೆಗಳನ್ನು ಹಾಕುವುದು. ಬದಲಾಗುವ ಪರಿಮಾಣ (x ನಂತಹದು) d/dt ನಂತರದವರೆಗೆ ಅಕ್ಷರವಾಗಿಯೇ ಇರಬೇಕು.",
  "q1.ladder":"ಫಲಕದಲ್ಲಿ: {s} m ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿದೆ. ಬುಡ ಗೋಡೆಯಿಂದ {x} m ದೂರದಲ್ಲಿದ್ದು {r} m/s ವೇಗದಲ್ಲಿ ದೂರ ಜಾರುತ್ತಿದೆ. ಮೇಲಿನ ತುದಿ ಎಷ್ಟು ವೇಗವಾಗಿ ಕೆಳಗೆ ಜಾರುತ್ತಿದೆ?",
  "q1.balloon":"ಫಲಕದಲ್ಲಿ: ಗೋಳಾಕಾರದ ಬಲೂನ್‌ಗೆ {r} m³/s ದರದಲ್ಲಿ ಗಾಳಿ ತುಂಬಲಾಗುತ್ತಿದೆ. ತ್ರಿಜ್ಯ {x} m ಇದ್ದಾಗ ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತಿದೆ?",
  "q1.cone":"ಫಲಕದಲ್ಲಿ: ಶಂಕು ತೊಟ್ಟಿ (ತುದಿ ಕೆಳಗೆ) {s} m ಎತ್ತರ, ಮೇಲಿನ ತ್ರಿಜ್ಯ {t} m. ನೀರು {r} m³/s ದರದಲ್ಲಿ ಬರುತ್ತಿದೆ. ನೀರು {x} m ಆಳವಿದ್ದಾಗ ಮಟ್ಟ ಎಷ್ಟು ವೇಗವಾಗಿ ಏರುತ್ತಿದೆ?",
  "q1.shadow":"ಫಲಕದಲ್ಲಿ: 1.6 m ಎತ್ತರದ ವ್ಯಕ್ತಿ {s} m ದೀಪದ ಕಂಬದಿಂದ {r} m/s ವೇಗದಲ್ಲಿ ದೂರ ನಡೆಯುತ್ತಾರೆ. ಕಂಬದಿಂದ {x} m ನಲ್ಲಿ ನೆರಳು ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತಿದೆ?",
  "q2":"{L} m ಏಣಿ ಗೋಡೆಯಿಂದ ಜಾರುತ್ತಿದೆ. ಬುಡ ಗೋಡೆಯಿಂದ {x} m ನಲ್ಲಿದ್ದಾಗ {r} m/s ವೇಗದಲ್ಲಿ ಹೊರಗೆ ಸರಿಯುತ್ತದೆ. ಮೇಲಿನ ತುದಿ ಎಷ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ?",
  "q3":"ಗೋಳಾಕಾರದ ಬಲೂನ್ {v} m³/s ದರದಲ್ಲಿ ಊದಲಾಗುತ್ತಿದೆ. R = {R} m ಇದ್ದಾಗ dR/dt ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣದ ಬದಲಾವಣೆಯ ದರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಶಂಕು ತೊಟ್ಟಿ (ತುದಿ ಕೆಳಗೆ) {H} m ಎತ್ತರ, ಮೇಲಿನ ತ್ರಿಜ್ಯ {R} m. ನೀರು {v} m³/s ದರದಲ್ಲಿ ಬರುತ್ತದೆ. ನೀರು {h} m ಆಳವಿದ್ದಾಗ ಮಟ್ಟ ಎಷ್ಟು ವೇಗವಾಗಿ ಏರುತ್ತದೆ?",
  "q5":"1.5 m ಎತ್ತರದ ವಿದ್ಯಾರ್ಥಿ {H} m ದೀಪದ ಕಂಬದಿಂದ {v} m/s ವೇಗದಲ್ಲಿ ದೂರ ನಡೆಯುತ್ತಾರೆ. ನೆರಳು ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಅದರ ತುದಿ ಎಷ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ?"
 }
},
kw:{
  en:{law:["related rate","rates of change of related"],
    ex:{ladder:["ladder slid","sliding ladder","ladder slips","top sliding"],balloon:["balloon","inflat","radius growing"],cone:["cone tank","conical tank","water rising","level rising"],shadow:["shadow","street lamp","lamp post"]},
    rrw:["related rate"],param:{x:["distance"],r:["rate"]}},
  es:{law:["razones de cambio relacionadas","tasas relacionadas","razón de cambio relacionada"],
    ex:{ladder:["escalera que resbala","escalera de"],balloon:["globo","se infla"],cone:["tanque cónico","cono"],shadow:["sombra","farola"]},
    rrw:["razones de cambio relacionadas","tasas relacionadas"],param:{x:["distancia"],r:["razón"]}},
  hi:{law:["संबंधित दर","संबंधित दरें"],
    ex:{ladder:["सीढ़ी","फिसल"],balloon:["गुब्बारा","गुब्बारे"],cone:["शंकु टंकी","शंक्वाकार"],shadow:["परछाई","लैंप"]},
    rrw:["संबंधित दर"],param:{x:["दूरी"],r:["दर"]}},
  te:{law:["సంబంధిత రేట్లు","సంబంధిత మార్పు రేట్లు"],
    ex:{ladder:["నిచ్చెన","జారుతోంది"],balloon:["బెలూన్"],cone:["శంకువు ట్యాంకు","శంకువు"],shadow:["నీడ","వీధి దీపం"]},
    rrw:["సంబంధిత రేట్లు","సంబంధిత మార్పు రేట్లు"],param:{x:["దూరం"],r:["రేటు"]}},
  ta:{law:["தொடர்புடைய மாறுவீத"],
    ex:{ladder:["ஏணி","சறுக்கு"],balloon:["பலூன்"],cone:["கூம்புத் தொட்டி","கூம்பு"],shadow:["நிழல்","தெரு விளக்கு"]},
    rrw:["தொடர்புடைய மாறுவீத"],param:{x:["தொலைவு"],r:["மாறுவீதம்"]}},
  kn:{law:["ಸಂಬಂಧಿತ ದರ"],
    ex:{ladder:["ಏಣಿ","ಜಾರು"],balloon:["ಬಲೂನ್"],cone:["ಶಂಕು ತೊಟ್ಟಿ","ಶಂಕು"],shadow:["ನೆರಳು","ಬೀದಿ ದೀಪ"]},
    rrw:["ಸಂಬಂಧಿತ ದರ"],param:{x:["ದೂರ"],r:["ದರ"]}}
}
});
})(window.TB);
